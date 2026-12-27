<?php
/**
 * RICHMOUNT MINERALS - Commercial RFQ Enquiries API
 * Production Domain: https://minerals.richexim.com/
 * PHP 8.1+ Enquiries Processing & Notification Service
 */

declare(strict_types=1);

require_once __DIR__ . '/db.php';
require_once __DIR__ . '/auth.php';

$method = strtoupper($_SERVER['REQUEST_METHOD'] ?? 'GET');
$pdo = requireDB();

// ---------------------------------------------------------------------
// 1. PUBLIC POST: Submit new RFQ Enquiry
// ---------------------------------------------------------------------
if ($method === 'POST' && (empty($_GET['action']) || $_GET['action'] === 'submit')) {
    $input = json_decode(file_get_contents('php://input'), true) ?? $_POST;

    $product       = trim($input['product'] ?? '');
    $requiredGrade = trim($input['requiredGrade'] ?? $input['required_grade'] ?? '');
    $chemicalSpec  = trim($input['chemicalSpec'] ?? $input['chemical_spec'] ?? '');
    $size          = trim($input['size'] ?? '');
    $quantity      = trim($input['quantity'] ?? '');
    $monthlyReq    = trim($input['monthlyRequirement'] ?? $input['monthly_requirement'] ?? '');
    $destPort      = trim($input['destinationPort'] ?? $input['destination_port'] ?? '');
    $shipmentTerms = in_array($input['shipmentTerms'] ?? '', ['FOB', 'CFR', 'CIF'], true) ? $input['shipmentTerms'] : 'CIF';
    $packingReq    = trim($input['packingRequirement'] ?? $input['packing_requirement'] ?? '');
    $inspReq       = trim($input['inspectionRequirement'] ?? $input['inspection_requirement'] ?? '');
    $paymentTerms  = trim($input['paymentTerms'] ?? $input['payment_terms'] ?? '');
    $buyerName     = trim($input['buyerName'] ?? $input['buyer_name'] ?? '');
    $companyName   = trim($input['companyName'] ?? $input['company_name'] ?? '');
    $email         = trim($input['email'] ?? '');
    $phone         = trim($input['phone'] ?? '');
    $notes         = trim($input['notes'] ?? '');

    // Validation
    if (empty($product)) {
        sendJsonResponse(false, 'Please select the commodity product.', 400);
    }
    if (empty($quantity)) {
        sendJsonResponse(false, 'Please provide the required quantity in Metric Tons.', 400);
    }
    if (empty($destPort)) {
        sendJsonResponse(false, 'Please provide the destination discharge port.', 400);
    }
    if (empty($buyerName)) {
        sendJsonResponse(false, 'Please provide the procurement officer / buyer name.', 400);
    }
    if (empty($companyName)) {
        sendJsonResponse(false, 'Please provide your registered company / buyer entity name.', 400);
    }
    if (empty($email) || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
        sendJsonResponse(false, 'Please provide a valid corporate email address.', 400);
    }
    if (empty($phone)) {
        sendJsonResponse(false, 'Please provide a phone / WhatsApp number for commercial dispatch.', 400);
    }

    // Generate unique official RFQ tracking ID (RFQ-YYYY-XXXX)
    $year = date('Y');
    $randNum = mt_rand(1000, 9999);
    $rfqId = "RFQ-{$year}-{$randNum}";

    // Ensure uniqueness
    $chk = $pdo->prepare('SELECT COUNT(*) FROM enquiries WHERE id = ?');
    $chk->execute([$rfqId]);
    if ($chk->fetchColumn() > 0) {
        $rfqId = "RFQ-{$year}-" . mt_rand(10000, 99999);
    }

    $ipAddress = $_SERVER['REMOTE_ADDR'] ?? null;
    $userAgent = substr($_SERVER['HTTP_USER_AGENT'] ?? '', 0, 500);

    try {
        $stmt = $pdo->prepare('
            INSERT INTO enquiries (
                id, product, required_grade, chemical_spec, size, quantity,
                monthly_requirement, destination_port, shipment_terms,
                packing_requirement, inspection_requirement, payment_terms,
                buyer_name, company_name, email, phone, notes, status,
                ip_address, user_agent, created_at
            ) VALUES (
                ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, "New",
                ?, ?, CURRENT_TIMESTAMP
            )
        ');
        $stmt->execute([
            $rfqId, $product, $requiredGrade, $chemicalSpec, $size, $quantity,
            $monthlyReq, $destPort, $shipmentTerms, $packingReq, $inspReq,
            $paymentTerms, $buyerName, $companyName, $email, $phone, $notes,
            $ipAddress, $userAgent
        ]);

        // Attempt notification email if SMTP configured (fail silently to avoid breaking client)
        try {
            $stmtSmtp = $pdo->query('SELECT * FROM smtp_config WHERE id = 1 LIMIT 1');
            $smtp = $stmtSmtp->fetch();
            if ($smtp && !empty($smtp['is_enabled']) && !empty($smtp['notification_email'])) {
                $subject = "New RFQ Received [{$rfqId}] - {$product} ({$quantity})";
                $message = "New commercial inquiry received on minerals.richexim.com:\n\n"
                         . "ID: {$rfqId}\n"
                         . "Product: {$product}\n"
                         . "Quantity: {$quantity}\n"
                         . "Port: {$destPort} ({$shipmentTerms})\n"
                         . "Buyer: {$buyerName}\n"
                         . "Company: {$companyName}\n"
                         . "Email: {$email}\n"
                         . "Phone: {$phone}\n"
                         . "Grade: {$requiredGrade}\n"
                         . "Specs: {$chemicalSpec}\n"
                         . "Notes: {$notes}\n";
                $headers = "From: " . ($smtp['from_email'] ?: 'info@richexim.com') . "\r\n"
                         . "Reply-To: {$email}\r\n"
                         . "X-Mailer: PHP/" . phpversion();
                @mail($smtp['notification_email'], $subject, $message, $headers);
            }
        } catch (Throwable $mailEx) {
            // Log without failing response
            error_log('Enquiry email notification failed: ' . $mailEx->getMessage());
        }

        sendJsonResponse(true, [
            'id'                  => $rfqId,
            'product'             => $product,
            'requiredGrade'       => $requiredGrade,
            'chemicalSpec'        => $chemicalSpec,
            'size'                => $size,
            'quantity'            => $quantity,
            'monthlyRequirement'  => $monthlyReq,
            'destinationPort'     => $destPort,
            'shipmentTerms'       => $shipmentTerms,
            'packingRequirement'  => $packingReq,
            'inspectionRequirement' => $inspReq,
            'paymentTerms'        => $paymentTerms,
            'buyerName'           => $buyerName,
            'companyName'         => $companyName,
            'email'               => $email,
            'phone'               => $phone,
            'notes'               => $notes,
            'createdAt'           => date('Y-m-d H:i:s'),
            'status'              => 'New'
        ]);

    } catch (Throwable $e) {
        error_log('Error saving RFQ enquiry: ' . $e->getMessage());
        sendJsonResponse(false, 'Failed to submit commercial offer request. Please try again or reach our WhatsApp trade desk directly.', 500);
    }
}

// ---------------------------------------------------------------------
// 2. ADMIN ENQUIRIES MANAGEMENT (Requires admin login & CSRF)
// ---------------------------------------------------------------------
$admin = requireAdminAuth();

if ($method === 'GET') {
    try {
        $status = $_GET['status'] ?? '';
        $search = trim($_GET['q'] ?? '');

        $sql = 'SELECT * FROM enquiries WHERE 1=1';
        $params = [];

        if (!empty($status) && in_array($status, ['New', 'Under Review', 'Commercial Offer Sent', 'Closed'], true)) {
            $sql .= ' AND status = ?';
            $params[] = $status;
        }

        if (!empty($search)) {
            $sql .= ' AND (id LIKE ? OR buyer_name LIKE ? OR company_name LIKE ? OR email LIKE ? OR product LIKE ?)';
            $searchTerm = "%{$search}%";
            $params = array_merge($params, [$searchTerm, $searchTerm, $searchTerm, $searchTerm, $searchTerm]);
        }

        $sql .= ' ORDER BY created_at DESC';

        $stmt = $pdo->prepare($sql);
        $stmt->execute($params);
        $rows = $stmt->fetchAll();

        $enquiries = [];
        foreach ($rows as $r) {
            $enquiries[] = [
                'id'                  => $r['id'],
                'product'             => $r['product'],
                'requiredGrade'       => $r['required_grade'] ?: '',
                'chemicalSpec'        => $r['chemical_spec'] ?: '',
                'size'                => $r['size'] ?: '',
                'quantity'            => $r['quantity'],
                'monthlyRequirement'  => $r['monthly_requirement'] ?: '',
                'destinationPort'     => $r['destination_port'],
                'shipmentTerms'       => $r['shipment_terms'],
                'packingRequirement'  => $r['packing_requirement'] ?: '',
                'inspectionRequirement' => $r['inspection_requirement'] ?: '',
                'paymentTerms'        => $r['payment_terms'] ?: '',
                'buyerName'           => $r['buyer_name'],
                'companyName'         => $r['company_name'],
                'email'               => $r['email'],
                'phone'               => $r['phone'],
                'notes'               => $r['notes'] ?: '',
                'createdAt'           => $r['created_at'],
                'status'              => $r['status']
            ];
        }

        sendJsonResponse(true, $enquiries);

    } catch (Throwable $e) {
        error_log('Error retrieving enquiries: ' . $e->getMessage());
        sendJsonResponse(false, 'Failed to fetch enquiries.', 500);
    }
}

if ($method === 'PATCH' || ($method === 'POST' && ($_GET['action'] ?? '') === 'update_status')) {
    $input = json_decode(file_get_contents('php://input'), true) ?? $_POST;
    $id = trim($input['id'] ?? '');
    $newStatus = trim($input['status'] ?? '');

    if (empty($id) || !in_array($newStatus, ['New', 'Under Review', 'Commercial Offer Sent', 'Closed'], true)) {
        sendJsonResponse(false, 'Valid inquiry ID and status are required.', 400);
    }

    $stmt = $pdo->prepare('UPDATE enquiries SET status = ? WHERE id = ?');
    $stmt->execute([$newStatus, $id]);

    sendJsonResponse(true, 'Enquiry status updated successfully.');
}

if ($method === 'DELETE' || ($method === 'POST' && ($_GET['action'] ?? '') === 'delete')) {
    $input = json_decode(file_get_contents('php://input'), true) ?? $_POST;
    $id = trim($input['id'] ?? $_GET['id'] ?? '');

    if (empty($id)) {
        sendJsonResponse(false, 'Enquiry ID is required.', 400);
    }

    $stmt = $pdo->prepare('DELETE FROM enquiries WHERE id = ?');
    $stmt->execute([$id]);

    sendJsonResponse(true, 'Enquiry deleted successfully.');
}
