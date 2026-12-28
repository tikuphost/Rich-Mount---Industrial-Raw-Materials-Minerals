<?php
/**
 * RICHMOUNT MINERALS - Live Trade Desk Chat API
 * Production Domain: https://minerals.richexim.com/
 * PHP 8.1+ / MySQL 8.0+ PDO Two-Way Visitor & Admin Chat Service
 */

declare(strict_types=1);

require_once __DIR__ . '/db.php';
require_once __DIR__ . '/auth.php';

$method = strtoupper($_SERVER['REQUEST_METHOD'] ?? 'GET');
$action = trim((string)($_GET['action'] ?? ''));
$pdo = requireDB();

/**
 * Auto-ensure chat tables exist on existing Hostinger deployments
 */
function ensureChatTables(PDO $pdo): void {
    static $checked = false;
    if ($checked) {
        return;
    }
    $checked = true;

    try {
        $pdo->exec("
            CREATE TABLE IF NOT EXISTS `chat_sessions` (
              `id` VARCHAR(64) NOT NULL,
              `session_token` VARCHAR(64) NOT NULL,
              `visitor_name` VARCHAR(120) NOT NULL DEFAULT 'Website Visitor',
              `visitor_company` VARCHAR(160) NOT NULL DEFAULT '',
              `visitor_email` VARCHAR(180) NOT NULL DEFAULT '',
              `visitor_phone` VARCHAR(50) NOT NULL DEFAULT '',
              `page_url` VARCHAR(255) NOT NULL DEFAULT '/',
              `status` ENUM('open', 'resolved') NOT NULL DEFAULT 'open',
              `unread_for_admin` INT UNSIGNED NOT NULL DEFAULT 0,
              `unread_for_visitor` INT UNSIGNED NOT NULL DEFAULT 0,
              `last_message` VARCHAR(500) NOT NULL DEFAULT '',
              `last_sender` ENUM('user', 'bot', 'agent') NOT NULL DEFAULT 'user',
              `last_message_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
              `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
              `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
              PRIMARY KEY (`id`),
              UNIQUE KEY `idx_chat_session_token` (`session_token`),
              INDEX `idx_chat_status` (`status`),
              INDEX `idx_chat_last_message_at` (`last_message_at`),
              INDEX `idx_chat_unread_admin` (`unread_for_admin`)
            ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
        ");

        $pdo->exec("
            CREATE TABLE IF NOT EXISTS `chat_messages` (
              `id` VARCHAR(64) NOT NULL,
              `session_id` VARCHAR(64) NOT NULL,
              `sender` ENUM('user', 'bot', 'agent') NOT NULL DEFAULT 'user',
              `sender_name` VARCHAR(120) NULL,
              `message` TEXT NOT NULL,
              `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
              PRIMARY KEY (`id`),
              INDEX `idx_chat_msg_session_created` (`session_id`, `created_at`),
              CONSTRAINT `fk_chat_messages_session`
                FOREIGN KEY (`session_id`) REFERENCES `chat_sessions` (`id`)
                ON DELETE CASCADE
            ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
        ");
    } catch (Throwable $e) {
        error_log('Chat table auto-check warning: ' . $e->getMessage());
    }
}

function formatSessionRow(array $r, bool $includeToken = false): array {
    $data = [
        'id'               => (string)$r['id'],
        'visitorName'      => (string)($r['visitor_name'] ?: 'Website Visitor'),
        'visitorCompany'   => (string)($r['visitor_company'] ?? ''),
        'visitorEmail'     => (string)($r['visitor_email'] ?? ''),
        'visitorPhone'     => (string)($r['visitor_phone'] ?? ''),
        'pageUrl'          => (string)($r['page_url'] ?? '/'),
        'status'           => ($r['status'] === 'resolved') ? 'resolved' : 'open',
        'unreadForAdmin'   => (int)($r['unread_for_admin'] ?? 0),
        'unreadForVisitor' => (int)($r['unread_for_visitor'] ?? 0),
        'lastMessage'      => (string)($r['last_message'] ?? ''),
        'lastSender'       => (string)($r['last_sender'] ?? 'user'),
        'lastMessageAt'    => (string)($r['last_message_at'] ?? ''),
        'createdAt'        => (string)($r['created_at'] ?? '')
    ];

    if ($includeToken) {
        $data['sessionToken'] = (string)($r['session_token'] ?? '');
    }

    return $data;
}

function formatMessageRow(array $r): array {
    return [
        'id'         => (string)$r['id'],
        'sessionId'  => (string)$r['session_id'],
        'sender'     => (string)$r['sender'],
        'senderName' => $r['sender_name'] !== null ? (string)$r['sender_name'] : null,
        'text'       => (string)$r['message'],
        'timestamp'  => (string)$r['created_at']
    ];
}

function fetchOrderedMessages(PDO $pdo, string $sessionId): array {
    $stmt = $pdo->prepare('
        SELECT id, session_id, sender, sender_name, message, created_at
        FROM chat_messages
        WHERE session_id = ?
        ORDER BY created_at ASC, id ASC
        LIMIT 250
    ');
    $stmt->execute([$sessionId]);
    $rows = $stmt->fetchAll();

    $out = [];
    foreach ($rows as $row) {
        $out[] = formatMessageRow($row);
    }
    return $out;
}

function cleanShortText(mixed $val, int $maxLen): string {
    $str = trim((string)($val ?? ''));
    if (function_exists('mb_substr')) {
        return mb_substr($str, 0, $maxLen, 'UTF-8');
    }
    return substr($str, 0, $maxLen);
}

ensureChatTables($pdo);

// =====================================================================
// 1. VISITOR PUBLIC ENDPOINTS (Scoped strictly by session_id + token)
// =====================================================================

if ($method === 'POST' && $action === 'send') {
    $input = json_decode((string)file_get_contents('php://input'), true) ?? $_POST;

    $message = cleanShortText($input['message'] ?? '', 2000);
    if ($message === '') {
        sendJsonResponse(false, 'Please enter a message before sending.', 400);
    }

    $sessionId      = cleanShortText($input['sessionId'] ?? '', 64);
    $sessionToken   = cleanShortText($input['sessionToken'] ?? '', 64);
    $visitorName    = cleanShortText($input['visitorName'] ?? '', 120);
    $visitorCompany = cleanShortText($input['visitorCompany'] ?? '', 160);
    $visitorEmail   = cleanShortText($input['visitorEmail'] ?? '', 180);
    $visitorPhone   = cleanShortText($input['visitorPhone'] ?? '', 50);
    $pageUrl        = cleanShortText($input['pageUrl'] ?? '/', 255);
    $botReply       = cleanShortText($input['botReply'] ?? '', 2000);

    if ($visitorEmail !== '' && !filter_var($visitorEmail, FILTER_VALIDATE_EMAIL)) {
        $visitorEmail = '';
    }

    try {
        $pdo->beginTransaction();

        $existing = null;
        if ($sessionId !== '' && $sessionToken !== '') {
            $chk = $pdo->prepare('SELECT * FROM chat_sessions WHERE id = ? AND session_token = ? LIMIT 1');
            $chk->execute([$sessionId, $sessionToken]);
            $existing = $chk->fetch() ?: null;
        }

        if (!$existing) {
            $sessionId = 'CHAT-' . date('Y') . '-' . strtoupper(bin2hex(random_bytes(3)));
            $sessionToken = bin2hex(random_bytes(24));
            $displayName = $visitorName !== '' ? $visitorName : 'Website Visitor';

            $insSession = $pdo->prepare('
                INSERT INTO chat_sessions (
                    id, session_token, visitor_name, visitor_company, visitor_email, visitor_phone,
                    page_url, status, unread_for_admin, unread_for_visitor,
                    last_message, last_sender, last_message_at, created_at
                ) VALUES (
                    ?, ?, ?, ?, ?, ?, ?, "open", 1, 0, ?, "user", CURRENT_TIMESTAMP, CURRENT_TIMESTAMP
                )
            ');
            $insSession->execute([
                $sessionId,
                $sessionToken,
                $displayName,
                $visitorCompany,
                $visitorEmail,
                $visitorPhone,
                $pageUrl ?: '/',
                cleanShortText($message, 500)
            ]);
        } else {
            // Update optional visitor identity fields if newly provided
            $updName    = $visitorName !== '' ? $visitorName : $existing['visitor_name'];
            $updCompany = $visitorCompany !== '' ? $visitorCompany : $existing['visitor_company'];
            $updEmail   = $visitorEmail !== '' ? $visitorEmail : $existing['visitor_email'];
            $updPhone   = $visitorPhone !== '' ? $visitorPhone : $existing['visitor_phone'];

            $updSession = $pdo->prepare('
                UPDATE chat_sessions
                SET visitor_name = ?,
                    visitor_company = ?,
                    visitor_email = ?,
                    visitor_phone = ?,
                    status = "open",
                    unread_for_admin = unread_for_admin + 1,
                    unread_for_visitor = 0,
                    last_message = ?,
                    last_sender = "user",
                    last_message_at = CURRENT_TIMESTAMP
                WHERE id = ? AND session_token = ?
            ');
            $updSession->execute([
                $updName,
                $updCompany,
                $updEmail,
                $updPhone,
                cleanShortText($message, 500),
                $sessionId,
                $sessionToken
            ]);
        }

        // Insert visitor message
        $userMsgId = 'MSG-' . date('YmdHis') . '-' . bin2hex(random_bytes(4));
        $insUserMsg = $pdo->prepare('
            INSERT INTO chat_messages (id, session_id, sender, sender_name, message, created_at)
            VALUES (?, ?, "user", ?, ?, CURRENT_TIMESTAMP)
        ');
        $insUserMsg->execute([
            $userMsgId,
            $sessionId,
            $visitorName !== '' ? $visitorName : ($existing['visitor_name'] ?? 'Website Visitor'),
            $message
        ]);

        // Optionally record auto-assistant reply only if no human agent has replied yet
        if ($botReply !== '') {
            $agentChk = $pdo->prepare('SELECT COUNT(*) FROM chat_messages WHERE session_id = ? AND sender = "agent"');
            $agentChk->execute([$sessionId]);
            $hasAgentReplied = ((int)$agentChk->fetchColumn()) > 0;

            if (!$hasAgentReplied) {
                $botMsgId = 'MSG-' . date('YmdHis') . '-' . bin2hex(random_bytes(4));
                $insBotMsg = $pdo->prepare('
                    INSERT INTO chat_messages (id, session_id, sender, sender_name, message, created_at)
                    VALUES (?, ?, "bot", "Export Advisor", ?, CURRENT_TIMESTAMP)
                ');
                $insBotMsg->execute([$botMsgId, $sessionId, $botReply]);
            }
        }

        $pdo->commit();

        $sessStmt = $pdo->prepare('SELECT * FROM chat_sessions WHERE id = ? LIMIT 1');
        $sessStmt->execute([$sessionId]);
        $sessionRow = $sessStmt->fetch();

        sendJsonResponse(true, [
            'session'  => formatSessionRow($sessionRow, true),
            'messages' => fetchOrderedMessages($pdo, $sessionId)
        ]);
    } catch (Throwable $e) {
        if ($pdo->inTransaction()) {
            $pdo->rollBack();
        }
        error_log('Chat visitor send failed: ' . $e->getMessage());
        sendJsonResponse(false, 'Unable to send chat message right now. Please try again.', 500);
    }
}

if ($method === 'GET' && $action === 'poll') {
    $sessionId = cleanShortText($_GET['session_id'] ?? '', 64);
    $token     = cleanShortText($_GET['token'] ?? '', 64);
    $markRead  = ($_GET['mark_read'] ?? '0') === '1';

    if ($sessionId === '' || $token === '') {
        sendJsonResponse(false, 'Valid chat session credentials are required.', 400);
    }

    try {
        $stmt = $pdo->prepare('SELECT * FROM chat_sessions WHERE id = ? AND session_token = ? LIMIT 1');
        $stmt->execute([$sessionId, $token]);
        $sessionRow = $stmt->fetch();

        if (!$sessionRow) {
            sendJsonResponse(false, 'Chat session not found.', 404);
        }

        if ($markRead && (int)$sessionRow['unread_for_visitor'] > 0) {
            $upd = $pdo->prepare('UPDATE chat_sessions SET unread_for_visitor = 0 WHERE id = ? AND session_token = ?');
            $upd->execute([$sessionId, $token]);
            $sessionRow['unread_for_visitor'] = 0;
        }

        sendJsonResponse(true, [
            'session'  => formatSessionRow($sessionRow, true),
            'messages' => fetchOrderedMessages($pdo, $sessionId)
        ]);
    } catch (Throwable $e) {
        error_log('Chat poll failed: ' . $e->getMessage());
        sendJsonResponse(false, 'Unable to sync chat conversation.', 500);
    }
}

if ($method === 'POST' && $action === 'update_visitor') {
    $input = json_decode((string)file_get_contents('php://input'), true) ?? $_POST;

    $sessionId      = cleanShortText($input['sessionId'] ?? '', 64);
    $sessionToken   = cleanShortText($input['sessionToken'] ?? '', 64);
    $visitorName    = cleanShortText($input['visitorName'] ?? '', 120);
    $visitorCompany = cleanShortText($input['visitorCompany'] ?? '', 160);
    $visitorEmail   = cleanShortText($input['visitorEmail'] ?? '', 180);
    $visitorPhone   = cleanShortText($input['visitorPhone'] ?? '', 50);

    if ($sessionId === '' || $sessionToken === '') {
        sendJsonResponse(false, 'Valid chat session credentials are required.', 400);
    }
    if ($visitorEmail !== '' && !filter_var($visitorEmail, FILTER_VALIDATE_EMAIL)) {
        sendJsonResponse(false, 'Please enter a valid email address.', 400);
    }

    try {
        $chk = $pdo->prepare('SELECT * FROM chat_sessions WHERE id = ? AND session_token = ? LIMIT 1');
        $chk->execute([$sessionId, $sessionToken]);
        $existing = $chk->fetch();

        if (!$existing) {
            sendJsonResponse(false, 'Chat session not found.', 404);
        }

        $finalName = $visitorName !== '' ? $visitorName : $existing['visitor_name'];
        $upd = $pdo->prepare('
            UPDATE chat_sessions
            SET visitor_name = ?, visitor_company = ?, visitor_email = ?, visitor_phone = ?
            WHERE id = ? AND session_token = ?
        ');
        $upd->execute([
            $finalName,
            $visitorCompany,
            $visitorEmail,
            $visitorPhone,
            $sessionId,
            $sessionToken
        ]);

        $sessStmt = $pdo->prepare('SELECT * FROM chat_sessions WHERE id = ? LIMIT 1');
        $sessStmt->execute([$sessionId]);
        $updatedRow = $sessStmt->fetch();

        sendJsonResponse(true, [
            'session' => formatSessionRow($updatedRow, true)
        ]);
    } catch (Throwable $e) {
        error_log('Chat visitor update failed: ' . $e->getMessage());
        sendJsonResponse(false, 'Unable to update contact details.', 500);
    }
}

// =====================================================================
// 2. ADMIN PROTECTED ENDPOINTS (Requires Admin Session + CSRF Token)
// =====================================================================
$admin = requireAdminAuth();

if ($method === 'GET' && ($action === '' || $action === 'list')) {
    try {
        $status = trim((string)($_GET['status'] ?? ''));
        $search = trim((string)($_GET['q'] ?? ''));

        $sql = 'SELECT * FROM chat_sessions WHERE 1=1';
        $params = [];

        if (in_array($status, ['open', 'resolved'], true)) {
            $sql .= ' AND status = ?';
            $params[] = $status;
        }

        if ($search !== '') {
            $sql .= ' AND (id LIKE ? OR visitor_name LIKE ? OR visitor_company LIKE ? OR visitor_email LIKE ? OR visitor_phone LIKE ? OR last_message LIKE ?)';
            $term = "%{$search}%";
            $params = array_merge($params, [$term, $term, $term, $term, $term, $term]);
        }

        $sql .= ' ORDER BY FIELD(status, "open", "resolved"), last_message_at DESC LIMIT 200';

        $stmt = $pdo->prepare($sql);
        $stmt->execute($params);
        $rows = $stmt->fetchAll();

        $sessions = [];
        $unreadTotal = 0;
        $openCount = 0;

        foreach ($rows as $row) {
            $formatted = formatSessionRow($row, false);
            $sessions[] = $formatted;
            $unreadTotal += $formatted['unreadForAdmin'];
            if ($formatted['status'] === 'open') {
                $openCount++;
            }
        }

        sendJsonResponse(true, [
            'sessions'    => $sessions,
            'unreadTotal' => $unreadTotal,
            'openCount'   => $openCount
        ]);
    } catch (Throwable $e) {
        error_log('Chat admin list failed: ' . $e->getMessage());
        sendJsonResponse(false, 'Unable to load chat conversations.', 500);
    }
}

if ($method === 'GET' && $action === 'messages') {
    $sessionId = cleanShortText($_GET['session_id'] ?? '', 64);
    if ($sessionId === '') {
        sendJsonResponse(false, 'Session ID is required.', 400);
    }

    try {
        $stmt = $pdo->prepare('SELECT * FROM chat_sessions WHERE id = ? LIMIT 1');
        $stmt->execute([$sessionId]);
        $sessionRow = $stmt->fetch();

        if (!$sessionRow) {
            sendJsonResponse(false, 'Chat session not found.', 404);
        }

        sendJsonResponse(true, [
            'session'  => formatSessionRow($sessionRow, false),
            'messages' => fetchOrderedMessages($pdo, $sessionId)
        ]);
    } catch (Throwable $e) {
        error_log('Chat admin messages failed: ' . $e->getMessage());
        sendJsonResponse(false, 'Unable to load chat messages.', 500);
    }
}

if ($method === 'POST' && $action === 'reply') {
    $input = json_decode((string)file_get_contents('php://input'), true) ?? $_POST;
    $sessionId = cleanShortText($input['sessionId'] ?? '', 64);
    $message   = cleanShortText($input['message'] ?? '', 2000);

    if ($sessionId === '' || $message === '') {
        sendJsonResponse(false, 'Session ID and reply message are required.', 400);
    }

    try {
        $chk = $pdo->prepare('SELECT * FROM chat_sessions WHERE id = ? LIMIT 1');
        $chk->execute([$sessionId]);
        if (!$chk->fetch()) {
            sendJsonResponse(false, 'Chat session not found.', 404);
        }

        $pdo->beginTransaction();

        $msgId = 'MSG-' . date('YmdHis') . '-' . bin2hex(random_bytes(4));
        $agentName = cleanShortText($admin['username'] ?: 'Export Desk', 120);

        $ins = $pdo->prepare('
            INSERT INTO chat_messages (id, session_id, sender, sender_name, message, created_at)
            VALUES (?, ?, "agent", ?, ?, CURRENT_TIMESTAMP)
        ');
        $ins->execute([$msgId, $sessionId, $agentName, $message]);

        $upd = $pdo->prepare('
            UPDATE chat_sessions
            SET status = "open",
                unread_for_admin = 0,
                unread_for_visitor = unread_for_visitor + 1,
                last_message = ?,
                last_sender = "agent",
                last_message_at = CURRENT_TIMESTAMP
            WHERE id = ?
        ');
        $upd->execute([cleanShortText($message, 500), $sessionId]);

        $pdo->commit();

        $sessStmt = $pdo->prepare('SELECT * FROM chat_sessions WHERE id = ? LIMIT 1');
        $sessStmt->execute([$sessionId]);
        $updatedSession = $sessStmt->fetch();

        sendJsonResponse(true, [
            'session'  => formatSessionRow($updatedSession, false),
            'messages' => fetchOrderedMessages($pdo, $sessionId)
        ]);
    } catch (Throwable $e) {
        if ($pdo->inTransaction()) {
            $pdo->rollBack();
        }
        error_log('Chat admin reply failed: ' . $e->getMessage());
        sendJsonResponse(false, 'Failed to send reply. Please try again.', 500);
    }
}

if ($method === 'POST' && $action === 'mark_read') {
    $input = json_decode((string)file_get_contents('php://input'), true) ?? $_POST;
    $sessionId = cleanShortText($input['sessionId'] ?? '', 64);

    if ($sessionId === '') {
        sendJsonResponse(false, 'Session ID is required.', 400);
    }

    try {
        $stmt = $pdo->prepare('UPDATE chat_sessions SET unread_for_admin = 0 WHERE id = ?');
        $stmt->execute([$sessionId]);
        sendJsonResponse(true, 'Marked conversation as read.');
    } catch (Throwable $e) {
        error_log('Chat mark_read failed: ' . $e->getMessage());
        sendJsonResponse(false, 'Unable to update read status.', 500);
    }
}

if (($method === 'PATCH' || $method === 'POST') && $action === 'status') {
    $input = json_decode((string)file_get_contents('php://input'), true) ?? $_POST;
    $sessionId = cleanShortText($input['sessionId'] ?? '', 64);
    $status    = trim((string)($input['status'] ?? ''));

    if ($sessionId === '' || !in_array($status, ['open', 'resolved'], true)) {
        sendJsonResponse(false, 'Valid session ID and status (open/resolved) are required.', 400);
    }

    try {
        $stmt = $pdo->prepare('UPDATE chat_sessions SET status = ?, unread_for_admin = 0 WHERE id = ?');
        $stmt->execute([$status, $sessionId]);
        sendJsonResponse(true, 'Conversation status updated.');
    } catch (Throwable $e) {
        error_log('Chat status update failed: ' . $e->getMessage());
        sendJsonResponse(false, 'Unable to update conversation status.', 500);
    }
}

if (($method === 'DELETE' || $method === 'POST') && $action === 'delete') {
    $input = json_decode((string)file_get_contents('php://input'), true) ?? $_POST;
    $sessionId = cleanShortText($input['sessionId'] ?? ($_GET['session_id'] ?? ''), 64);

    if ($sessionId === '') {
        sendJsonResponse(false, 'Session ID is required.', 400);
    }

    try {
        $stmt = $pdo->prepare('DELETE FROM chat_sessions WHERE id = ?');
        $stmt->execute([$sessionId]);
        sendJsonResponse(true, 'Chat conversation deleted.');
    } catch (Throwable $e) {
        error_log('Chat delete failed: ' . $e->getMessage());
        sendJsonResponse(false, 'Unable to delete conversation.', 500);
    }
}

sendJsonResponse(false, 'Invalid chat API action or method.', 400);
