<?php
/**
 * RICHMOUNT MINERALS - Admin Authentication & CSRF API
 * Production Domain: https://minerals.richexim.com/
 * PHP 8.1+ Secure Session & Token Management
 */

declare(strict_types=1);

require_once __DIR__ . '/db.php';

// Configure session security parameters
if (session_status() === PHP_SESSION_NONE) {
    $isHttps = (
        (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off') ||
        (!empty($_SERVER['HTTP_X_FORWARDED_PROTO']) && $_SERVER['HTTP_X_FORWARDED_PROTO'] === 'https') ||
        (!empty($_SERVER['SERVER_PORT']) && (int)$_SERVER['SERVER_PORT'] === 443)
    );

    session_set_cookie_params([
        'lifetime' => 0,
        'path'     => '/',
        'domain'   => '',
        'secure'   => $isHttps,
        'httponly' => true,
        'samesite' => 'Lax'
    ]);

    session_name('RM_ADMIN_SESS');
    session_start();
}

/**
 * Generate or get existing CSRF token
 */
function getCsrfToken(): string {
    if (empty($_SESSION['csrf_token'])) {
        $_SESSION['csrf_token'] = bin2hex(random_bytes(32));
    }
    return $_SESSION['csrf_token'];
}

/**
 * Validate CSRF token from header or post body
 */
function validateCsrfToken(): bool {
    $sessionToken = $_SESSION['csrf_token'] ?? '';
    if (empty($sessionToken)) {
        return false;
    }

    $requestToken = $_SERVER['HTTP_X_CSRF_TOKEN'] ?? '';
    if (empty($requestToken)) {
        $input = json_decode(file_get_contents('php://input'), true);
        $requestToken = $input['csrf_token'] ?? ($_POST['csrf_token'] ?? '');
    }

    return hash_equals($sessionToken, (string)$requestToken);
}

/**
 * Require valid Admin session and CSRF for state-changing requests
 */
function requireAdminAuth(): array {
    if (empty($_SESSION['admin_id']) || empty($_SESSION['admin_user'])) {
        sendJsonResponse(false, 'Unauthorized. Please sign in to the Rich-Mount admin portal.', 401);
    }

    $method = strtoupper($_SERVER['REQUEST_METHOD'] ?? 'GET');
    if (in_array($method, ['POST', 'PUT', 'PATCH', 'DELETE'], true)) {
        if (!validateCsrfToken()) {
            sendJsonResponse(false, 'Security token validation failed (CSRF mismatch). Please refresh and try again.', 403);
        }
    }

    return [
        'id'       => $_SESSION['admin_id'],
        'username' => $_SESSION['admin_user'],
        'email'    => $_SESSION['admin_email'] ?? '',
        'role'     => $_SESSION['admin_role'] ?? 'admin'
    ];
}

// Only handle direct endpoint requests if this file is called directly
if (basename($_SERVER['SCRIPT_FILENAME'] ?? '') === 'auth.php') {
    $action = $_GET['action'] ?? 'check';

    switch ($action) {
        case 'check':
            if (!empty($_SESSION['admin_id'])) {
                sendJsonResponse(true, [
                    'authenticated' => true,
                    'user' => [
                        'id'       => $_SESSION['admin_id'],
                        'username' => $_SESSION['admin_user'],
                        'email'    => $_SESSION['admin_email'] ?? '',
                        'role'     => $_SESSION['admin_role'] ?? 'admin'
                    ],
                    'csrf_token' => getCsrfToken()
                ]);
            } else {
                sendJsonResponse(true, [
                    'authenticated' => false,
                    'csrf_token'    => getCsrfToken()
                ]);
            }
            break;

        case 'csrf':
            sendJsonResponse(true, [
                'csrf_token' => getCsrfToken()
            ]);
            break;

        case 'login':
            if (strtoupper($_SERVER['REQUEST_METHOD']) !== 'POST') {
                sendJsonResponse(false, 'Method not allowed', 405);
            }

            $input = json_decode(file_get_contents('php://input'), true) ?? $_POST;
            $username = trim($input['username'] ?? '');
            $password = (string)($input['password'] ?? '');

            if (empty($username) || empty($password)) {
                sendJsonResponse(false, 'Please provide both username and password.', 400);
            }

            $pdo = requireDB();
            $stmt = $pdo->prepare('SELECT id, username, email, password_hash, role FROM admins WHERE username = ? OR email = ? LIMIT 1');
            $stmt->execute([$username, $username]);
            $admin = $stmt->fetch();

            $passwordValid = false;
            $needsRehashToBcrypt = false;

            if ($admin) {
                $storedHash = (string)$admin['password_hash'];
                if (str_starts_with($storedHash, 'sha256$')) {
                    $parts = explode('$', $storedHash, 3);
                    if (count($parts) === 3) {
                        $computed = hash('sha256', $parts[1] . $password);
                        if (hash_equals($parts[2], $computed)) {
                            $passwordValid = true;
                            $needsRehashToBcrypt = true;
                        }
                    }
                } elseif (password_verify($password, $storedHash)) {
                    $passwordValid = true;
                }
            }

            if (!$admin || !$passwordValid) {
                // Mitigate timing attacks with slight pause
                usleep(200000);
                sendJsonResponse(false, 'Invalid credentials. Access denied.', 401);
            }

            if ($needsRehashToBcrypt) {
                $bcryptHash = password_hash($password, PASSWORD_BCRYPT, ['cost' => 12]);
                $rehashStmt = $pdo->prepare('UPDATE admins SET password_hash = ? WHERE id = ?');
                $rehashStmt->execute([$bcryptHash, $admin['id']]);
            }

            // Regenerate session ID to prevent session fixation
            session_regenerate_id(true);

            $_SESSION['admin_id']    = (int)$admin['id'];
            $_SESSION['admin_user']  = $admin['username'];
            $_SESSION['admin_email'] = $admin['email'];
            $_SESSION['admin_role']  = $admin['role'];
            $_SESSION['csrf_token'] = bin2hex(random_bytes(32));

            // Update last login timestamp
            $upd = $pdo->prepare('UPDATE admins SET last_login = CURRENT_TIMESTAMP WHERE id = ?');
            $upd->execute([$admin['id']]);

            sendJsonResponse(true, [
                'authenticated' => true,
                'user' => [
                    'id'       => $admin['id'],
                    'username' => $admin['username'],
                    'email'    => $admin['email'],
                    'role'     => $admin['role']
                ],
                'csrf_token' => $_SESSION['csrf_token']
            ]);
            break;

        case 'logout':
            $_SESSION = [];
            if (ini_get('session.use_cookies')) {
                $params = session_get_cookie_params();
                setcookie(session_name(), '', time() - 42000,
                    $params['path'], $params['domain'],
                    $params['secure'], $params['httponly']
                );
            }
            session_destroy();
            sendJsonResponse(true, 'Signed out successfully.');
            break;

        case 'change_password':
            $admin = requireAdminAuth();
            $input = json_decode(file_get_contents('php://input'), true) ?? $_POST;
            $currentPassword = (string)($input['current_password'] ?? '');
            $newPassword = (string)($input['new_password'] ?? '');

            if (strlen($newPassword) < 8) {
                sendJsonResponse(false, 'New password must be at least 8 characters long.', 400);
            }

            $pdo = requireDB();
            $stmt = $pdo->prepare('SELECT password_hash FROM admins WHERE id = ? LIMIT 1');
            $stmt->execute([$admin['id']]);
            $row = $stmt->fetch();

            if (!$row || !password_verify($currentPassword, $row['password_hash'])) {
                sendJsonResponse(false, 'Current password is incorrect.', 400);
            }

            $newHash = password_hash($newPassword, PASSWORD_BCRYPT, ['cost' => 12]);
            $upd = $pdo->prepare('UPDATE admins SET password_hash = ? WHERE id = ?');
            $upd->execute([$newHash, $admin['id']]);

            sendJsonResponse(true, 'Password changed successfully.');
            break;

        default:
            sendJsonResponse(false, 'Invalid action specified.', 400);
    }
}
