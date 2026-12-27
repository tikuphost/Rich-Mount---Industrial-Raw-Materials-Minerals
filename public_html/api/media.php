<?php
/**
 * RICHMOUNT MINERALS - Media & Logo Upload API
 * Production Domain: https://minerals.richexim.com/
 * PHP 8.1+ Secure File Upload Handler
 */

declare(strict_types=1);

require_once __DIR__ . '/db.php';
require_once __DIR__ . '/auth.php';

// Only allow POST
if (strtoupper($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    sendJsonResponse(false, 'Method not allowed', 405);
}

// Require admin authentication & CSRF validation
$admin = requireAdminAuth();

if (empty($_FILES['file'])) {
    sendJsonResponse(false, 'No file provided in upload request.', 400);
}

$file = $_FILES['file'];

// Check upload error code
if ($file['error'] !== UPLOAD_ERR_OK) {
    $errorMessages = [
        UPLOAD_ERR_INI_SIZE   => 'The uploaded file exceeds upload_max_filesize directive in php.ini.',
        UPLOAD_ERR_FORM_SIZE  => 'The uploaded file exceeds MAX_FILE_SIZE directive.',
        UPLOAD_ERR_PARTIAL    => 'The uploaded file was only partially uploaded.',
        UPLOAD_ERR_NO_FILE    => 'No file was uploaded.',
        UPLOAD_ERR_NO_TMP_DIR => 'Missing a temporary folder on server.',
        UPLOAD_ERR_CANT_WRITE => 'Failed to write file to disk.',
        UPLOAD_ERR_EXTENSION  => 'A PHP extension stopped the file upload.'
    ];
    $msg = $errorMessages[$file['error']] ?? 'Upload error code: ' . $file['error'];
    sendJsonResponse(false, $msg, 400);
}

// Check size (Max 8MB)
$maxSizeBytes = 8 * 1024 * 1024;
if ($file['size'] > $maxSizeBytes) {
    sendJsonResponse(false, 'File exceeds the maximum allowable size of 8MB.', 400);
}

// Check extension
$originalName = (string)$file['name'];
$ext = strtolower(pathinfo($originalName, PATHINFO_EXTENSION));

$allowedExtensions = ['png', 'jpg', 'jpeg', 'svg', 'webp', 'gif', 'ico', 'avif'];
if (!in_array($ext, $allowedExtensions, true)) {
    sendJsonResponse(false, 'Invalid file format. Allowed formats: PNG, JPG, JPEG, SVG, WebP, GIF, ICO, AVIF.', 400);
}

// Dangerous extensions blacklist check (extra defense against double-extensions)
$lowercaseName = strtolower($originalName);
$dangerousPatterns = ['.php', '.phtml', '.php3', '.php4', '.php5', '.php7', '.phar', '.cgi', '.pl', '.py', '.sh', '.bash', '.exe'];
foreach ($dangerousPatterns as $danger) {
    if (str_contains($lowercaseName, $danger)) {
        sendJsonResponse(false, 'Executable or script files are strictly prohibited.', 403);
    }
}

// MIME type verification
$finfo = finfo_open(FILEINFO_MIME_TYPE);
$mimeType = finfo_file($finfo, $file['tmp_name']);
finfo_close($finfo);

$allowedMimeTypes = [
    'image/png',
    'image/jpeg',
    'image/svg+xml',
    'image/webp',
    'image/gif',
    'image/x-icon',
    'image/vnd.microsoft.icon',
    'image/avif',
    'text/xml', // Some SVG files report text/xml or text/plain
    'text/plain'
];

if (!in_array($mimeType, $allowedMimeTypes, true)) {
    sendJsonResponse(false, "Unacceptable MIME type detected ({$mimeType}).", 400);
}

// Ensure uploads directory exists
$uploadDir = dirname(__DIR__) . '/uploads';
if (!is_dir($uploadDir)) {
    if (!mkdir($uploadDir, 0755, true) && !is_dir($uploadDir)) {
        sendJsonResponse(false, 'Server uploads directory could not be created.', 500);
    }
}

if (!is_writable($uploadDir)) {
    sendJsonResponse(false, 'Server uploads directory is not writable. Please set 755/775 permissions.', 500);
}

// Generate unique safe filename
$cleanName = preg_replace('/[^a-z0-9_-]/i', '', pathinfo($originalName, PATHINFO_FILENAME));
$cleanName = substr($cleanName, 0, 30);
$uniqueSuffix = bin2hex(random_bytes(6));
$newFilename = "logo_{$cleanName}_{$uniqueSuffix}.{$ext}";
$targetPath = $uploadDir . '/' . $newFilename;

if (!move_uploaded_file($file['tmp_name'], $targetPath)) {
    sendJsonResponse(false, 'Failed to store uploaded file on server.', 500);
}

// Set standard file permissions (read-only for others, no execute)
chmod($targetPath, 0644);

$publicUrl = '/uploads/' . $newFilename;

sendJsonResponse(true, [
    'url'      => $publicUrl,
    'filename' => $newFilename,
    'size'     => $file['size'],
    'format'   => $ext
]);
