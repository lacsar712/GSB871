<?php
require_once '../../config/cors.php';
require_once '../../config/database.php';

try {
    $database = new Database();
    $db = $database->getConnection();

    $page = isset($_GET['page']) ? (int)$_GET['page'] : 1;
    $limit = isset($_GET['limit']) ? (int)$_GET['limit'] : 10;
    $offset = ($page - 1) * $limit;

    $query = "SELECT g.*, u.username, u.nickname, u.avatar 
              FROM guides g 
              LEFT JOIN users u ON g.user_id = u.id 
              WHERE g.status = 'published' 
              ORDER BY g.created_at DESC 
              LIMIT :limit OFFSET :offset";
    
    $stmt = $db->prepare($query);
    $stmt->bindParam(':limit', $limit, PDO::PARAM_INT);
    $stmt->bindParam(':offset', $offset, PDO::PARAM_INT);
    $stmt->execute();

    $guides = $stmt->fetchAll(PDO::FETCH_ASSOC);

    $count_query = "SELECT COUNT(*) as total FROM guides WHERE status = 'published'";
    $count_stmt = $db->prepare($count_query);
    $count_stmt->execute();
    $total = $count_stmt->fetch(PDO::FETCH_ASSOC)['total'];

    http_response_code(200);
    echo json_encode([
        "success" => true,
        "data" => $guides,
        "pagination" => [
            "page" => $page,
            "limit" => $limit,
            "total" => (int)$total
        ]
    ]);

} catch (Exception $e) {
    error_log("Get guides error: " . $e->getMessage());
    http_response_code(500);
    echo json_encode(["success" => false, "message" => "服务器错误"]);
}
