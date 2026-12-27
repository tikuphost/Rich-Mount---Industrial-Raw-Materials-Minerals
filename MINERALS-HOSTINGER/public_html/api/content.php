<?php
/**
 * RICHMOUNT MINERALS - Content & CMS API
 * Production Domain: https://minerals.richexim.com/
 * PHP 8.1+ Products, Blogs, Logo & Settings Management
 */

declare(strict_types=1);

require_once __DIR__ . '/db.php';
require_once __DIR__ . '/auth.php';

$method = strtoupper($_SERVER['REQUEST_METHOD'] ?? 'GET');
$action = $_GET['action'] ?? '';

$pdo = requireDB();

// ---------------------------------------------------------------------
// 1. PUBLIC GET: Load website content (Settings, Logo, Products, Blogs)
// ---------------------------------------------------------------------
if ($method === 'GET' && empty($action)) {
    try {
        // Fetch Settings
        $stmtSettings = $pdo->query('SELECT * FROM site_settings WHERE id = 1 LIMIT 1');
        $rawSettings = $stmtSettings->fetch() ?: [];

        // Fetch Logo Config
        $stmtLogo = $pdo->query('SELECT * FROM logo_config WHERE id = 1 LIMIT 1');
        $rawLogo = $stmtLogo->fetch() ?: [];

        // Assemble CompanyInfo structure matching TypeScript interface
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
                'sourceType'   => $rawLogo['source_type'] ?? 'preset',
                'presetId'     => $rawLogo['preset_id'] ?? 'mountain',
                'imageUrl'     => $rawLogo['image_url'] ?? null,
                'darkImageUrl' => $rawLogo['dark_image_url'] ?? null,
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
                'isFeatured'     => (bool)$p['is_featured']
            ];
        }

        // Fetch Blog Posts (Only published for public, all if admin logged in)
        $isAdmin = !empty($_SESSION['admin_id']);
        if ($isAdmin) {
            $stmtBlogs = $pdo->query('SELECT * FROM blog_posts ORDER BY created_at DESC');
        } else {
            $stmtBlogs = $pdo->query('SELECT * FROM blog_posts WHERE is_published = 1 ORDER BY created_at DESC');
        }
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

        sendJsonResponse(true, [
            'companyInfo' => $companyInfo,
            'products'    => $products,
            'blogPosts'   => $blogPosts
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
            $companyName, $shortName, $customerCare, $whatsApp, $email, $gst,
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
        $sortOrder   = (int)($input['sortOrder'] ?? 0);

        if (empty($id) || empty($name)) {
            sendJsonResponse(false, 'Product ID and name are required.', 400);
        }

        $stmt = $pdo->prepare('
            INSERT INTO products (
                id, name, category, tagline, badge, image, standard_origin, min_order,
                packing_options, supplied_items, specs, applications, is_featured, sort_order
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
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
                sort_order = VALUES(sort_order)
        ');
        $stmt->execute([
            $id, $name, $category, $tagline, $badge, $image, $origin, $minOrder,
            $packing, $items, $specs, $apps, $isFeatured, $sortOrder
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
            'message' => 'Article published successfully.'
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

    default:
        sendJsonResponse(false, 'Unrecognized CMS action requested.', 400);
}
