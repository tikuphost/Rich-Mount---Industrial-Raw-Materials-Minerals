<?php
/**
 * RICHMOUNT MINERALS - Content & CMS API
 * Production Domain: https://minerals.richexim.com/
 * PHP 8.1+ Complete MySQL Management for Settings, Logo, Sections, Social Links, Products, Blogs & Media
 */

declare(strict_types=1);

require_once __DIR__ . '/db.php';
require_once __DIR__ . '/auth.php';

$method = strtoupper($_SERVER['REQUEST_METHOD'] ?? 'GET');
$action = $_GET['action'] ?? '';

$pdo = requireDB();

/**
 * Ensure newer CMS tables & columns exist safely on upgraded Hostinger databases
 */
function ensureExtendedSchema(PDO $pdo): void {
    static $checked = false;
    if ($checked) return;
    $checked = true;

    try {
        $pdo->exec("
            CREATE TABLE IF NOT EXISTS `social_links` (
              `id` VARCHAR(100) NOT NULL,
              `platform` VARCHAR(50) NOT NULL DEFAULT 'linkedin',
              `label` VARCHAR(100) NOT NULL,
              `url` TEXT NOT NULL,
              `is_enabled` TINYINT(1) NOT NULL DEFAULT 1,
              `sort_order` INT NOT NULL DEFAULT 0,
              `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
              PRIMARY KEY (`id`),
              INDEX `idx_social_sort` (`sort_order`)
            ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
        ");

        $pdo->exec("
            CREATE TABLE IF NOT EXISTS `site_sections` (
              `section_key` VARCHAR(64) NOT NULL,
              `section_name` VARCHAR(120) NOT NULL,
              `is_enabled` TINYINT(1) NOT NULL DEFAULT 1,
              `content_json` LONGTEXT NOT NULL,
              `sort_order` INT NOT NULL DEFAULT 0,
              `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
              PRIMARY KEY (`section_key`),
              INDEX `idx_section_sort` (`sort_order`)
            ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
        ");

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

        // Ensure products.is_enabled exists on older installations
        $colCheck = $pdo->query("SHOW COLUMNS FROM `products` LIKE 'is_enabled'");
        if ($colCheck && $colCheck->rowCount() === 0) {
            $pdo->exec("ALTER TABLE `products` ADD COLUMN `is_enabled` TINYINT(1) NOT NULL DEFAULT 1 AFTER `is_featured`");
        }
    } catch (Throwable $e) {
        error_log('Extended schema check warning: ' . $e->getMessage());
    }
}

ensureExtendedSchema($pdo);

// ---------------------------------------------------------------------
// 1. PUBLIC GET: Load all website content from MySQL
// ---------------------------------------------------------------------
if ($method === 'GET' && empty($action)) {
    try {
        // Fetch Settings
        $stmtSettings = $pdo->query('SELECT * FROM site_settings WHERE id = 1 LIMIT 1');
        $rawSettings = $stmtSettings->fetch() ?: [];

        // Fetch Logo Config
        $stmtLogo = $pdo->query('SELECT * FROM logo_config WHERE id = 1 LIMIT 1');
        $rawLogo = $stmtLogo->fetch() ?: [];

        $companyInfo = [
            'name'             => $rawSettings['company_name'] ?? 'RICH-MOUNT METALLIC & ALLIED EXPORTERS PRIVATE LIMITED',
            'shortName'        => $rawSettings['short_name'] ?? 'Rich-Mount Metallic & Allied',
            'license'          => $rawSettings['license'] ?? 'Government of India–Licensed Manufacturer and Trader',
            'yearEstablished'  => (string)($rawSettings['year_established'] ?? '2020'),
            'gst'              => $rawSettings['gst'] ?? '32AAKCR5112R1Z2',
            'website'          => $rawSettings['website'] ?? 'minerals.richexim.com',
            'email'            => $rawSettings['email'] ?? 'info@richexim.com',
            'customerCare'     => $rawSettings['customer_care'] ?? '+91 8105233700',
            'whatsApp'         => $rawSettings['whats_app'] ?? '+91 8105233700',
            'emergencyContact' => $rawSettings['emergency_contact'] ?? '+91 8971482255',
            'registeredOffice' => [
                'address' => $rawSettings['registered_office_address'] ?? 'Richmount House, House No. 4/36, Thankipally Road, Kadakarapally PO, Alleppey District – 688529, Kerala, India',
                'mapUrl'  => $rawSettings['registered_office_map_url'] ?? 'https://maps.google.com/?q=9.709812,76.297684'
            ],
            'biomassFacility'  => [
                'address' => $rawSettings['biomass_facility_address'] ?? 'Survey 90, Plot 30, Hanganwadi Industrial Area, Hanganwadi Village, Harihar Taluk, Davenagere District – 577601, Karnataka, India',
                'mapUrl'  => $rawSettings['biomass_facility_map_url'] ?? 'https://maps.google.com/?q=4%C2%B029%2722.6%22N+75%C2%B047%2709.6%22E'
            ],
            'businessHours'    => $rawSettings['business_hours'] ?? 'Monday to Saturday, 8:00 AM – 5:00 PM',
            'weeklyHoliday'    => $rawSettings['weekly_holiday'] ?? 'Sunday',
            'logo'             => [
                'sourceType'   => (!empty($rawLogo['source_type']) && !($rawLogo['source_type'] === 'preset' && empty($rawLogo['image_url'])))
                    ? $rawLogo['source_type']
                    : 'upload',
                'presetId'     => $rawLogo['preset_id'] ?? 'mountain',
                'imageUrl'     => !empty($rawLogo['image_url']) ? $rawLogo['image_url'] : '/assets/aistudio/Ornate_Golden_Baroque_Letter_R_6a88bb08.png',
                'darkImageUrl' => !empty($rawLogo['dark_image_url']) ? $rawLogo['dark_image_url'] : (!empty($rawLogo['image_url']) ? $rawLogo['image_url'] : '/assets/aistudio/Ornate_Golden_Baroque_Letter_R_6a88bb08.png'),
                'svgCode'      => $rawLogo['svg_code'] ?? null,
                'height'       => (int)($rawLogo['height'] ?? 48),
                'brandName'    => $rawLogo['brand_name'] ?? 'RICH-MOUNT',
                'brandSubline' => $rawLogo['brand_subline'] ?? 'METALLIC & ALLIED EXPORTERS',
                'showText'     => (bool)($rawLogo['show_text'] ?? 1)
            ]
        ];

        // Fetch Products
        $stmtProducts = $pdo->query('SELECT * FROM products ORDER BY sort_order ASC, name ASC');
        $rawProducts = $stmtProducts->fetchAll();
        $products = [];

        foreach ($rawProducts as $p) {
            $products[] = [
                'id'             => $p['id'],
                'name'           => $p['name'],
                'category'       => $p['category'],
                'tagline'        => $p['tagline'],
                'badge'          => $p['badge'] ?: null,
                'image'          => $p['image'],
                'standardOrigin' => $p['standard_origin'] ?: null,
                'minOrder'       => $p['min_order'] ?: null,
                'packingOptions' => json_decode($p['packing_options'] ?: '[]', true),
                'suppliedItems'  => json_decode($p['supplied_items'] ?: '[]', true),
                'specs'          => json_decode($p['specs'] ?: '[]', true),
                'applications'   => json_decode($p['applications'] ?: '[]', true),
                'isFeatured'     => (bool)$p['is_featured'],
                'isEnabled'      => isset($p['is_enabled']) ? (bool)$p['is_enabled'] : true
            ];
        }

        // Fetch Blog Posts
        $isAdmin = !empty($_SESSION['admin_id']);
        $stmtBlogs = $isAdmin
            ? $pdo->query('SELECT * FROM blog_posts ORDER BY created_at DESC')
            : $pdo->query('SELECT * FROM blog_posts WHERE is_published = 1 ORDER BY created_at DESC');
        $rawBlogs = $stmtBlogs->fetchAll();
        $blogPosts = [];

        foreach ($rawBlogs as $b) {
            $blogPosts[] = [
                'id'            => $b['id'],
                'title'         => $b['title'],
                'slug'          => $b['slug'],
                'category'      => $b['category'],
                'author'        => $b['author'],
                'authorRole'    => $b['author_role'],
                'publishedDate' => $b['published_date'],
                'readTime'      => $b['read_time'],
                'image'         => $b['image'],
                'excerpt'       => $b['excerpt'],
                'content'       => $b['content'],
                'isPublished'   => (bool)$b['is_published'],
                'tags'          => json_decode($b['tags'] ?: '[]', true)
            ];
        }

        // Fetch Social Links
        $stmtSocial = $pdo->query('SELECT * FROM social_links ORDER BY sort_order ASC, id ASC');
        $rawSocial = $stmtSocial->fetchAll();
        $socialLinks = [];
        foreach ($rawSocial as $s) {
            $socialLinks[] = [
                'id'        => $s['id'],
                'platform'  => $s['platform'],
                'label'     => $s['label'],
                'url'       => $s['url'],
                'isEnabled' => (bool)$s['is_enabled'],
                'sortOrder' => (int)$s['sort_order']
            ];
        }

        // Fetch Site Sections (Visibility + Full JSON Content)
        $stmtSections = $pdo->query('SELECT * FROM site_sections ORDER BY sort_order ASC');
        $rawSections = $stmtSections->fetchAll();
        $sections = [];
        foreach ($rawSections as $sec) {
            $decoded = json_decode($sec['content_json'] ?: '{}', true);
            if (!is_array($decoded)) {
                $decoded = [];
            }
            $decoded['isEnabled'] = (bool)$sec['is_enabled'];
            $sections[$sec['section_key']] = $decoded;
        }

        // Fetch Media Library Assets
        $stmtMedia = $pdo->query('SELECT id, title, url, category FROM media_assets ORDER BY created_at DESC');
        $mediaAssets = $stmtMedia->fetchAll() ?: [];

        sendJsonResponse(true, [
            'companyInfo' => $companyInfo,
            'products'    => $products,
            'blogPosts'   => $blogPosts,
            'socialLinks' => $socialLinks,
            'sections'    => $sections,
            'mediaAssets' => $mediaAssets
        ]);

    } catch (Throwable $e) {
        error_log('Content API read error: ' . $e->getMessage());
        sendJsonResponse(false, 'Failed to retrieve website content.', 500);
    }
}

// ---------------------------------------------------------------------
// 2. ADMIN CMS ACTIONS (Require admin login & CSRF token)
// ---------------------------------------------------------------------
$admin = requireAdminAuth();
$input = json_decode(file_get_contents('php://input'), true) ?? $_POST;

switch ($action) {
    case 'update_settings':
        $companyName    = trim($input['name'] ?? $input['company_name'] ?? '');
        $shortName      = trim($input['shortName'] ?? $input['short_name'] ?? '');
        $yearEst        = trim($input['yearEstablished'] ?? $input['year_established'] ?? '2020');
        $website        = trim($input['website'] ?? 'minerals.richexim.com');
        $customerCare   = trim($input['customerCare'] ?? $input['customer_care'] ?? '');
        $whatsApp       = trim($input['whatsApp'] ?? $input['whats_app'] ?? '');
        $email          = trim($input['email'] ?? '');
        $gst            = trim($input['gst'] ?? '');
        $emergency      = trim($input['emergencyContact'] ?? $input['emergency_contact'] ?? '');
        $regAddress     = trim($input['registeredOffice']['address'] ?? $input['registered_office_address'] ?? '');
        $regMapUrl      = trim($input['registeredOffice']['mapUrl'] ?? $input['registered_office_map_url'] ?? '');
        $bioAddress     = trim($input['biomassFacility']['address'] ?? $input['biomass_facility_address'] ?? '');
        $bioMapUrl      = trim($input['biomassFacility']['mapUrl'] ?? $input['biomass_facility_map_url'] ?? '');
        $businessHours  = trim($input['businessHours'] ?? $input['business_hours'] ?? 'Monday to Saturday, 8:00 AM – 5:00 PM');
        $weeklyHoliday  = trim($input['weeklyHoliday'] ?? $input['weekly_holiday'] ?? 'Sunday');

        $stmt = $pdo->prepare('
            UPDATE site_settings SET
                company_name = ?,
                short_name = ?,
                year_established = ?,
                website = ?,
                customer_care = ?,
                whats_app = ?,
                email = ?,
                gst = ?,
                emergency_contact = ?,
                registered_office_address = ?,
                registered_office_map_url = ?,
                biomass_facility_address = ?,
                biomass_facility_map_url = ?,
                business_hours = ?,
                weekly_holiday = ?
            WHERE id = 1
        ');
        $stmt->execute([
            $companyName, $shortName, $yearEst, $website, $customerCare, $whatsApp, $email, $gst,
            $emergency, $regAddress, $regMapUrl, $bioAddress, $bioMapUrl,
            $businessHours, $weeklyHoliday
        ]);

        sendJsonResponse(true, 'Corporate settings updated successfully.');
        break;

    case 'update_logo':
        $logo = $input['logo'] ?? $input;
        $sourceType   = in_array($logo['sourceType'] ?? '', ['preset', 'upload', 'url', 'svg'], true) ? $logo['sourceType'] : 'preset';
        $presetId     = trim($logo['presetId'] ?? 'mountain');
        $imageUrl     = !empty($logo['imageUrl']) ? $logo['imageUrl'] : null;
        $darkImageUrl = !empty($logo['darkImageUrl']) ? $logo['darkImageUrl'] : null;
        $svgCode      = !empty($logo['svgCode']) ? $logo['svgCode'] : null;
        $height       = max(20, min(120, (int)($logo['height'] ?? 48)));
        $brandName    = trim($logo['brandName'] ?? 'RICH-MOUNT');
        $brandSubline = trim($logo['brandSubline'] ?? 'METALLIC & ALLIED EXPORTERS');
        $showText     = isset($logo['showText']) ? ($logo['showText'] ? 1 : 0) : 1;

        $stmt = $pdo->prepare('
            UPDATE logo_config SET
                source_type = ?,
                preset_id = ?,
                image_url = ?,
                dark_image_url = ?,
                svg_code = ?,
                height = ?,
                brand_name = ?,
                brand_subline = ?,
                show_text = ?
            WHERE id = 1
        ');
        $stmt->execute([
            $sourceType, $presetId, $imageUrl, $darkImageUrl, $svgCode,
            $height, $brandName, $brandSubline, $showText
        ]);

        sendJsonResponse(true, 'Logo and brand styling updated successfully.');
        break;

    case 'save_product':
        $id          = trim($input['id'] ?? '');
        $name        = trim($input['name'] ?? '');
        $category    = in_array($input['category'] ?? '', ['ores', 'minerals', 'scrap', 'allied'], true) ? $input['category'] : 'ores';
        $tagline     = trim($input['tagline'] ?? '');
        $badge       = trim($input['badge'] ?? '') ?: null;
        $image       = trim($input['image'] ?? '');
        $origin      = trim($input['standardOrigin'] ?? '') ?: null;
        $minOrder    = trim($input['minOrder'] ?? '') ?: null;
        $packing     = json_encode($input['packingOptions'] ?? [], JSON_UNESCAPED_UNICODE);
        $items       = json_encode($input['suppliedItems'] ?? [], JSON_UNESCAPED_UNICODE);
        $specs       = json_encode($input['specs'] ?? [], JSON_UNESCAPED_UNICODE);
        $apps        = json_encode($input['applications'] ?? [], JSON_UNESCAPED_UNICODE);
        $isFeatured  = !empty($input['isFeatured']) ? 1 : 0;
        $isEnabled   = array_key_exists('isEnabled', $input) ? ($input['isEnabled'] ? 1 : 0) : 1;
        $sortOrder   = (int)($input['sortOrder'] ?? 0);

        if (empty($id) || empty($name)) {
            sendJsonResponse(false, 'Product ID and name are required.', 400);
        }

        $stmt = $pdo->prepare('
            INSERT INTO products (
                id, name, category, tagline, badge, image, standard_origin, min_order,
                packing_options, supplied_items, specs, applications, is_featured, is_enabled, sort_order
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            ON DUPLICATE KEY UPDATE
                name = VALUES(name),
                category = VALUES(category),
                tagline = VALUES(tagline),
                badge = VALUES(badge),
                image = VALUES(image),
                standard_origin = VALUES(standard_origin),
                min_order = VALUES(min_order),
                packing_options = VALUES(packing_options),
                supplied_items = VALUES(supplied_items),
                specs = VALUES(specs),
                applications = VALUES(applications),
                is_featured = VALUES(is_featured),
                is_enabled = VALUES(is_enabled),
                sort_order = VALUES(sort_order)
        ');
        $stmt->execute([
            $id, $name, $category, $tagline, $badge, $image, $origin, $minOrder,
            $packing, $items, $specs, $apps, $isFeatured, $isEnabled, $sortOrder
        ]);

        sendJsonResponse(true, 'Product saved successfully.');
        break;

    case 'delete_product':
        $id = trim($input['id'] ?? $_GET['id'] ?? '');
        if (empty($id)) {
            sendJsonResponse(false, 'Product ID is required.', 400);
        }

        $stmt = $pdo->prepare('DELETE FROM products WHERE id = ?');
        $stmt->execute([$id]);

        sendJsonResponse(true, 'Product deleted successfully.');
        break;

    case 'save_blog':
        $id            = trim($input['id'] ?? '');
        $title         = trim($input['title'] ?? '');
        $slug          = trim($input['slug'] ?? '') ?: preg_replace('/[^a-z0-9]+/i', '-', strtolower($title));
        $category      = trim($input['category'] ?? 'Ores & Metallurgy');
        $author        = trim($input['author'] ?? 'Rich-Mount Technical Desk');
        $authorRole    = trim($input['authorRole'] ?? 'Senior Metallurgist');
        $publishedDate = trim($input['publishedDate'] ?? date('M j, Y'));
        $readTime      = trim($input['readTime'] ?? '5 min read');
        $image         = trim($input['image'] ?? '');
        $excerpt       = trim($input['excerpt'] ?? '');
        $content       = trim($input['content'] ?? '');
        $isPublished   = !empty($input['isPublished']) ? 1 : 0;
        $tags          = json_encode($input['tags'] ?? [], JSON_UNESCAPED_UNICODE);

        if (empty($title) || empty($content)) {
            sendJsonResponse(false, 'Article title and content are required.', 400);
        }

        if (empty($id)) {
            $id = 'blog-' . time();
        }

        $stmt = $pdo->prepare('
            INSERT INTO blog_posts (
                id, title, slug, category, author, author_role, published_date,
                read_time, image, excerpt, content, is_published, tags
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            ON DUPLICATE KEY UPDATE
                title = VALUES(title),
                slug = VALUES(slug),
                category = VALUES(category),
                author = VALUES(author),
                author_role = VALUES(author_role),
                published_date = VALUES(published_date),
                read_time = VALUES(read_time),
                image = VALUES(image),
                excerpt = VALUES(excerpt),
                content = VALUES(content),
                is_published = VALUES(is_published),
                tags = VALUES(tags)
        ');
        $stmt->execute([
            $id, $title, $slug, $category, $author, $authorRole, $publishedDate,
            $readTime, $image, $excerpt, $content, $isPublished, $tags
        ]);

        sendJsonResponse(true, [
            'id'      => $id,
            'message' => 'Article saved successfully.'
        ]);
        break;

    case 'delete_blog':
        $id = trim($input['id'] ?? $_GET['id'] ?? '');
        if (empty($id)) {
            sendJsonResponse(false, 'Article ID is required.', 400);
        }

        $stmt = $pdo->prepare('DELETE FROM blog_posts WHERE id = ?');
        $stmt->execute([$id]);

        sendJsonResponse(true, 'Article deleted successfully.');
        break;

    case 'save_social_link':
        $id        = trim($input['id'] ?? '') ?: ('social-' . time());
        $platform  = trim($input['platform'] ?? 'linkedin');
        $label     = trim($input['label'] ?? ucfirst($platform));
        $url       = trim($input['url'] ?? '');
        $isEnabled = array_key_exists('isEnabled', $input) ? ($input['isEnabled'] ? 1 : 0) : 1;
        $sortOrder = (int)($input['sortOrder'] ?? 0);

        if (empty($url)) {
            sendJsonResponse(false, 'Social media URL is required.', 400);
        }

        $stmt = $pdo->prepare('
            INSERT INTO social_links (id, platform, label, url, is_enabled, sort_order)
            VALUES (?, ?, ?, ?, ?, ?)
            ON DUPLICATE KEY UPDATE
                platform = VALUES(platform),
                label = VALUES(label),
                url = VALUES(url),
                is_enabled = VALUES(is_enabled),
                sort_order = VALUES(sort_order)
        ');
        $stmt->execute([$id, $platform, $label, $url, $isEnabled, $sortOrder]);

        sendJsonResponse(true, ['id' => $id, 'message' => 'Social media link saved successfully.']);
        break;

    case 'delete_social_link':
        $id = trim($input['id'] ?? $_GET['id'] ?? '');
        if (empty($id)) {
            sendJsonResponse(false, 'Social link ID is required.', 400);
        }

        $stmt = $pdo->prepare('DELETE FROM social_links WHERE id = ?');
        $stmt->execute([$id]);

        sendJsonResponse(true, 'Social media link deleted successfully.');
        break;

    case 'save_section':
        $sectionKey  = preg_replace('/[^a-zA-Z0-9_-]/', '', (string)($input['sectionKey'] ?? ''));
        $sectionName = trim($input['sectionName'] ?? $sectionKey);
        $data        = $input['data'] ?? [];

        if (empty($sectionKey) || !is_array($data)) {
            sendJsonResponse(false, 'Valid section key and data payload are required.', 400);
        }

        $isEnabled   = array_key_exists('isEnabled', $data) ? ($data['isEnabled'] ? 1 : 0) : 1;
        $contentJson = json_encode($data, JSON_UNESCAPED_UNICODE);

        $stmt = $pdo->prepare('
            INSERT INTO site_sections (section_key, section_name, is_enabled, content_json)
            VALUES (?, ?, ?, ?)
            ON DUPLICATE KEY UPDATE
                section_name = VALUES(section_name),
                is_enabled = VALUES(is_enabled),
                content_json = VALUES(content_json)
        ');
        $stmt->execute([$sectionKey, $sectionName, $isEnabled, $contentJson]);

        sendJsonResponse(true, 'Section updated in MySQL successfully.');
        break;

    case 'save_all_sections':
        $sectionsPayload = $input['sections'] ?? null;
        if (!is_array($sectionsPayload)) {
            sendJsonResponse(false, 'Sections payload is required.', 400);
        }

        $order = 1;
        $stmt = $pdo->prepare('
            INSERT INTO site_sections (section_key, section_name, is_enabled, content_json, sort_order)
            VALUES (?, ?, ?, ?, ?)
            ON DUPLICATE KEY UPDATE
                is_enabled = VALUES(is_enabled),
                content_json = VALUES(content_json),
                sort_order = VALUES(sort_order)
        ');

        foreach ($sectionsPayload as $key => $secData) {
            if (!is_array($secData)) continue;
            $cleanKey = preg_replace('/[^a-zA-Z0-9_-]/', '', (string)$key);
            if (empty($cleanKey)) continue;
            $isEnabled = array_key_exists('isEnabled', $secData) ? ($secData['isEnabled'] ? 1 : 0) : 1;
            $stmt->execute([
                $cleanKey,
                $cleanKey,
                $isEnabled,
                json_encode($secData, JSON_UNESCAPED_UNICODE),
                $order++
            ]);
        }

        sendJsonResponse(true, 'All website sections synced to MySQL successfully.');
        break;

    default:
        sendJsonResponse(false, 'Unrecognized CMS action requested.', 400);
}
