<?php
/**
 * RICHMOUNT MINERALS - Database Connection & Helper Functions
 * Production Domain: https://minerals.richexim.com/
 * PHP 8.1+ / MySQL 8.0+ PDO Connection Handler
 */

declare(strict_types=1);

// Disable error display in production to prevent leaking sensitive info
ini_set('display_errors', '0');
ini_set('display_startup_errors', '0');
error_reporting(E_ALL);

// Set default timezone
date_default_timezone_set('UTC');

/**
 * Send standard JSON API response
 */
function sendJsonResponse(bool $success, mixed $data_or_message, int $statusCode = 200, array $extra = []): void {
    if (!headers_sent()) {
        http_response_code($statusCode);
        header('Content-Type: application/json; charset=utf-8');
        header('X-Content-Type-Options: nosniff');
        header('Cache-Control: no-store, no-cache, must-revalidate, max-age=0');
        header('Pragma: no-cache');
    }

    $response = ['success' => $success];

    if ($success) {
        $response['data'] = $data_or_message;
    } else {
        $response['message'] = is_string($data_or_message) ? $data_or_message : 'An unexpected error occurred.';
    }

    if (!empty($extra)) {
        $response = array_merge($response, $extra);
    }

    echo json_encode($response, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE);
    exit;
}

/**
 * Get active PDO database connection
 */
function getDBConnection(): ?PDO {
    static $pdo = null;

    if ($pdo !== null) {
        return $pdo;
    }

    $configFile = __DIR__ . '/db_config.php';
    if (!file_exists($configFile)) {
        return null;
    }

    $config = require $configFile;
    if (!is_array($config) || empty($config['db_name'])) {
        return null;
    }

    $host = $config['db_host'] ?? 'localhost';
    $port = (int)($config['db_port'] ?? 3306);
    $dbname = $config['db_name'] ?? '';
    $user = $config['db_user'] ?? '';
    $pass = $config['db_pass'] ?? '';
    $charset = $config['db_charset'] ?? 'utf8mb4';

    $dsn = "mysql:host={$host};port={$port};dbname={$dbname};charset={$charset}";

    $options = [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
        PDO::ATTR_EMULATE_PREPARES => false,
        PDO::MYSQL_ATTR_INIT_COMMAND => "SET NAMES {$charset} COLLATE utf8mb4_unicode_ci"
    ];

    try {
        $pdo = new PDO($dsn, $user, $pass, $options);
        return $pdo;
    } catch (PDOException $e) {
        error_log("Database connection error: " . $e->getMessage());
        return null;
    }
}

/**
 * Require valid database connection or return 503 JSON
 */
function requireDB(): PDO {
    $pdo = getDBConnection();
    if (!$pdo) {
        sendJsonResponse(false, 'Database service is currently unavailable. Please run install.php or check database configuration.', 503);
    }
    return $pdo;
}
