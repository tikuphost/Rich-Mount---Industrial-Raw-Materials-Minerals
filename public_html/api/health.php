<?php
/**
 * RICHMOUNT MINERALS - Production Environment Health Check API
 * Production Domain: https://minerals.richexim.com/
 * Tests PHP 8.1+, MySQL connection, required tables, uploads directory, and lock status
 */

declare(strict_types=1);

require_once __DIR__ . '/db.php';

$checks = [];
$allHealthy = true;

// 1. PHP Version Check
$phpVersion = PHP_VERSION;
$phpOk = version_compare($phpVersion, '8.1.0', '>=');
$checks['php'] = [
    'status'  => $phpOk ? 'PASS' : 'FAIL',
    'version' => $phpVersion,
    'detail'  => $phpOk ? 'PHP 8.1+ verified' : 'Requires PHP 8.1 or higher'
];
if (!$phpOk) $allHealthy = false;

// 2. PDO MySQL Extension Check
$pdoExtensionLoaded = extension_loaded('pdo_mysql');
$checks['pdo_mysql'] = [
    'status' => $pdoExtensionLoaded ? 'PASS' : 'FAIL',
    'detail' => $pdoExtensionLoaded ? 'PDO MySQL extension loaded' : 'Missing pdo_mysql extension'
];
if (!$pdoExtensionLoaded) $allHealthy = false;

// 3. Configuration Check
$configFile = __DIR__ . '/db_config.php';
$configExists = file_exists($configFile);
$checks['config'] = [
    'status' => $configExists ? 'PASS' : 'FAIL',
    'detail' => $configExists ? 'Database config file present' : 'db_config.php missing (run install.php)'
];
if (!$configExists) $allHealthy = false;

// 4. MySQL Database Connection Check
$pdo = getDBConnection();
if ($pdo) {
    $checks['database'] = [
        'status' => 'PASS',
        'detail' => 'Successfully connected to MySQL database'
    ];

    // 5. Verify Required Tables
    $requiredTables = ['site_settings', 'logo_config', 'products', 'blog_posts', 'enquiries', 'admins', 'smtp_config'];
    $missingTables = [];

    foreach ($requiredTables as $tbl) {
        try {
            $stmt = $pdo->query("SELECT 1 FROM `{$tbl}` LIMIT 1");
        } catch (Throwable) {
            $missingTables[] = $tbl;
        }
    }

    if (empty($missingTables)) {
        $checks['tables'] = [
            'status' => 'PASS',
            'detail' => 'All required production tables exist'
        ];
    } else {
        $checks['tables'] = [
            'status'  => 'FAIL',
            'missing' => $missingTables,
            'detail'  => 'Missing tables: ' . implode(', ', $missingTables) . ' (import database.sql)'
        ];
        $allHealthy = false;
    }

} else {
    $checks['database'] = [
        'status' => 'FAIL',
        'detail' => 'Cannot connect to MySQL database. Verify credentials in api/db_config.php.'
    ];
    $allHealthy = false;
}

// 6. Uploads Directory Writable Check
$uploadDir = dirname(__DIR__) . '/uploads';
$uploadsWritable = is_dir($uploadDir) && is_writable($uploadDir);
$checks['uploads_directory'] = [
    'status' => $uploadsWritable ? 'PASS' : 'WARN',
    'path'   => '/uploads',
    'detail' => $uploadsWritable ? 'Uploads directory is writable' : 'Uploads directory needs write permissions (755/775)'
];

// 7. Installation Lock Status
$lockFile = __DIR__ . '/installed.lock';
$isLocked = file_exists($lockFile);
$checks['installer_lock'] = [
    'status' => $isLocked ? 'LOCKED' : 'UNLOCKED',
    'detail' => $isLocked ? 'Production installer locked' : 'Installer unlocked (recommended to run install.php and lock)'
];

$statusCode = $allHealthy ? 200 : 503;

sendJsonResponse($allHealthy, [
    'status'     => $allHealthy ? 'HEALTHY' : 'UNHEALTHY',
    'domain'     => 'https://minerals.richexim.com/',
    'timestamp'  => gmdate('Y-m-d\TH:i:s\Z'),
    'checks'     => $checks
], $statusCode);
