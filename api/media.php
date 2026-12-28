<?php
/**
 * RICHMOUNT MINERALS - Media & Logo Upload API
 * Production Domain: https://minerals.richexim.com/
 * PHP 8.1+ Fast & Secure File Upload Handler for Hostinger Shared Hosting
 */

declare(strict_types=1);

require_once __DIR__ . '/db.php';
require_once __DIR__ . '/auth.php';

if (strtoupper($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    sendJsonResponse(false, 'Method not allowed', 405);
}

// Require admin authentication & CSRF token validation
$admin = requireAdminAuth();

if (empty($_FILES['file'])) {
    sendJsonResponse(false, 'No image file received. The file may exceed the server upload_max_filesize or post_max_size limit.', 400);
}

$file = $_FILES['file'];

// Check PHP upload error code
if ((int)$file['error'] !== UPLOAD_ERR_OK) {
    $errorMessages = [
        UPLOAD_ERR_INI_SIZE   => 'Image exceeds server upload_max_filesize limit. Try a smaller image or let the uploader compress it.',
        UPLOAD_ERR_FORM_SIZE  => 'Image exceeds maximum form size limit.',
        UPLOAD_ERR_PARTIAL    => 'Image upload was interrupted. Please try again.',
        UPLOAD_ERR_NO_FILE    => 'No image file was uploaded.',
        UPLOAD_ERR_NO_TMP_DIR => 'Server temporary upload folder is missing.',
        UPLOAD_ERR_CANT_WRITE => 'Server could not write the uploaded file to disk.',
        UPLOAD_ERR_EXTENSION  => 'A server PHP extension blocked the upload.'
    ];
    $msg = $errorMessages[(int)$file['error']] ?? 'Upload failed with error code ' . (int)$file['error'];
    sendJsonResponse(false, $msg, 400);
}

if (empty($file['tmp_name']) || !is_uploaded_file((string)$file['tmp_name'])) {
    sendJsonResponse(false, 'Invalid upload payload.', 400);
}

// Check file size (Max 12 MB)
$maxSizeBytes = 12 * 1024 * 1024;
if ((int)$file['size'] <= 0 || (int)$file['size'] > $maxSizeBytes) {
    sendJsonResponse(false, 'Image must be between 1 byte and 12 MB.', 400);
}

// Validate file extension
$originalName = (string)($file['name'] ?? 'image');
$ext = strtolower(pathinfo($originalName, PATHINFO_EXTENSION));

$allowedExtensions = ['png', 'jpg', 'jpeg', 'webp', 'gif', 'svg', 'ico', 'avif'];
if (!in_array($ext, $allowedExtensions, true)) {
    sendJsonResponse(false, 'Unsupported image format. Allowed: PNG, JPG, JPEG, WebP, GIF, SVG, ICO, AVIF.', 400);
}

// Block double-extension or executable filenames
$lowercaseName = strtolower($originalName);
$dangerousPatterns = ['.php', '.phtml', '.php3', '.php4', '.php5', '.php7', '.php8', '.phar', '.cgi', '.pl', '.py', '.sh', '.bash', '.exe', '.js', '.html', '.htm'];
foreach ($dangerousPatterns as $danger) {
    if (str_contains($lowercaseName, $danger)) {
        sendJsonResponse(false, 'Executable or script filenames are prohibited.', 403);
    }
}

// Detect real MIME type safely (with fallback if fileinfo is unavailable)
$mimeType = '';
if (function_exists('finfo_open')) {
    $finfo = finfo_open(FILEINFO_MIME_TYPE);
    if ($finfo !== false) {
        $detected = finfo_file($finfo, (string)$file['tmp_name']);
        if (is_string($detected)) {
            $mimeType = strtolower(trim($detected));
        }
        finfo_close($finfo);
    }
}
if ($mimeType === '' && function_exists('mime_content_type')) {
    $detected = mime_content_type((string)$file['tmp_name']);
    if (is_string($detected)) {
        $mimeType = strtolower(trim($detected));
    }
}

$allowedMimeByExt = [
    'png'  => ['image/png'],
    'jpg'  => ['image/jpeg', 'image/pjpeg'],
    'jpeg' => ['image/jpeg', 'image/pjpeg'],
    'webp' => ['image/webp'],
    'gif'  => ['image/gif'],
    'avif' => ['image/avif', 'application/octet-stream'],
    'ico'  => ['image/x-icon', 'image/vnd.microsoft.icon', 'image/ico', 'image/png', 'application/octet-stream'],
    'svg'  => ['image/svg+xml', 'image/svg', 'text/xml', 'application/xml', 'text/plain']
];

$validMimesForExt = $allowedMimeByExt[$ext] ?? [];
if ($mimeType !== '' && !in_array($mimeType, $validMimesForExt, true)) {
    // Double-check raster formats via getimagesize in case libmagic returns a generic type
    $imgInfo = @getimagesize((string)$file['tmp_name']);
    $imgMime = is_array($imgInfo) && !empty($imgInfo['mime']) ? strtolower((string)$imgInfo['mime']) : '';
    if ($imgMime === '' || !in_array($imgMime, $validMimesForExt, true)) {
        sendJsonResponse(false, "File content does not match the .{$ext} image format.", 400);
    }
    $mimeType = $imgMime;
}

// Extra verification for raster images & strict XSS sanitization check for SVG files
if (in_array($ext, ['png', 'jpg', 'jpeg', 'webp', 'gif'], true)) {
    if (@getimagesize((string)$file['tmp_name']) === false) {
        sendJsonResponse(false, 'The uploaded file is not a valid image.', 400);
    }
} elseif ($ext === 'svg') {
    $svgRaw = (string)file_get_contents((string)$file['tmp_name']);
    if (!preg_match('/<svg[\s>]/i', $svgRaw)) {
        sendJsonResponse(false, 'The uploaded SVG file is not valid XML/SVG markup.', 400);
    }
    if (preg_match('/<\s*(script|iframe|object|embed|foreignObject)\b|on[a-z]+\s*=|javascript\s*:/i', $svgRaw)) {
        sendJsonResponse(false, 'SVG files containing scripts or event handlers are blocked for security.', 403);
    }
    $mimeType = 'image/svg+xml';
}

// Ensure uploads directory exists and is writable
$uploadDir = dirname(__DIR__) . '/uploads';
if (!is_dir($uploadDir)) {
    if (!mkdir($uploadDir, 0755, true) && !is_dir($uploadDir)) {
        sendJsonResponse(false, 'Could not create /uploads directory on server.', 500);
    }
}

if (!is_writable($uploadDir)) {
    @chmod($uploadDir, 0755);
    if (!is_writable($uploadDir)) {
        sendJsonResponse(false, 'Server /uploads directory is not writable. Please set permissions to 755 in Hostinger File Manager.', 500);
    }
}

// Generate safe, unique filename
$cleanName = preg_replace('/[^a-z0-9_-]/i', '', pathinfo($originalName, PATHINFO_FILENAME)) ?? '';
$cleanName = trim(substr($cleanName, 0, 32), '_-');
if ($cleanName === '') {
    $cleanName = 'image';
}
$uniqueSuffix = bin2hex(random_bytes(6));
$newFilename = "media_{$cleanName}_{$uniqueSuffix}.{$ext}";
$targetPath = $uploadDir . '/' . $newFilename;

if (!move_uploaded_file((string)$file['tmp_name'], $targetPath)) {
    sendJsonResponse(false, 'Failed to move uploaded file into /uploads directory.', 500);
}

@chmod($targetPath, 0644);

$publicUrl = '/uploads/' . $newFilename;
$finalSize = (int)(@filesize($targetPath) ?: $file['size']);

// Persist uploaded media record into MySQL media_assets table
try {
    $pdo = requireDB();
    $pdo->exec("
        CREATE TABLE IF NOT EXISTS `media_assets` (
          `id` VARCHAR(100) NOT NULL,
          `title` VARCHAR(150) NOT NULL,
          `url` TEXT NOT NULL,
          `category` VARCHAR(80) NOT NULL DEFAULT 'Uploads',
          `mime_type` VARCHAR(80) NULL,
          `file_size` INT UNSIGNED NULL,
          `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
          PRIMARY KEY (`id`)
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
    ");

    $assetId = 'upload-' . $uniqueSuffix;
    $title = ucwords(str_replace(['-', '_'], ' ', $cleanName));
    $stmt = $pdo->prepare('
        INSERT INTO media_assets (id, title, url, category, mime_type, file_size)
        VALUES (?, ?, ?, ?, ?, ?)
    ');
    $stmt->execute([$assetId, $title, $publicUrl, 'Uploaded Media', $mimeType ?: "image/{$ext}", $finalSize]);
} catch (Throwable $e) {
    error_log('Media asset DB insert warning: ' . $e->getMessage());
}

sendJsonResponse(true, [
    'url'      => $publicUrl,
    'filename' => $newFilename,
    'size'     => $finalSize,
    'format'   => $ext,
    'mimeType' => $mimeType ?: "image/{$ext}"
]);
