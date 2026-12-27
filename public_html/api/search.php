<?php
/**
 * RICHMOUNT MINERALS - Search API
 * Production Domain: https://minerals.richexim.com/
 * PHP 8.1+ MySQL Full Search Service
 */

declare(strict_types=1);

require_once __DIR__ . '/db.php';

$pdo = requireDB();
$query = trim($_GET['q'] ?? '');

if (empty($query) || strlen($query) < 2) {
    sendJsonResponse(true, [
        'query'    => $query,
        'products' => [],
        'articles' => []
    ]);
}

$searchTerm = "%{$query}%";

try {
    // 1. Search Products
    $stmtProd = $pdo->prepare('
        SELECT id, name, category, tagline, badge, image, standard_origin, min_order
        FROM products
        WHERE name LIKE ?
           OR tagline LIKE ?
           OR category LIKE ?
           OR standard_origin LIKE ?
           OR applications LIKE ?
           OR specs LIKE ?
           OR supplied_items LIKE ?
        ORDER BY is_featured DESC, name ASC
        LIMIT 20
    ');
    $stmtProd->execute([
        $searchTerm, $searchTerm, $searchTerm, $searchTerm,
        $searchTerm, $searchTerm, $searchTerm
    ]);
    $products = $stmtProd->fetchAll();

    // 2. Search Published Blog Articles
    $stmtBlog = $pdo->prepare('
        SELECT id, title, slug, category, published_date, read_time, image, excerpt, tags
        FROM blog_posts
        WHERE is_published = 1
          AND (title LIKE ? OR excerpt LIKE ? OR content LIKE ? OR category LIKE ? OR tags LIKE ?)
        ORDER BY created_at DESC
        LIMIT 10
    ');
    $stmtBlog->execute([$searchTerm, $searchTerm, $searchTerm, $searchTerm, $searchTerm]);
    $rawArticles = $stmtBlog->fetchAll();

    $articles = [];
    foreach ($rawArticles as $a) {
        $articles[] = [
            'id'            => $a['id'],
            'title'         => $a['title'],
            'slug'          => $a['slug'],
            'category'      => $a['category'],
            'publishedDate' => $a['published_date'],
            'readTime'      => $a['read_time'],
            'image'         => $a['image'],
            'excerpt'       => $a['excerpt'],
            'tags'          => json_decode($a['tags'] ?: '[]', true)
        ];
    }

    sendJsonResponse(true, [
        'query'    => $query,
        'products' => $products,
        'articles' => $articles
    ]);

} catch (Throwable $e) {
    error_log('Search query error: ' . $e->getMessage());
    sendJsonResponse(false, 'Search query processing failed.', 500);
}
