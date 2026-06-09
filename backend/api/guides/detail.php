<?php
require_once '../../config/cors.php';
require_once '../../config/database.php';

try {
    $database = new Database();
    $db = $database->getConnection();

    $id = isset($_GET['id']) ? (int)$_GET['id'] : 0;

    if ($id <= 0) {
        http_response_code(400);
        echo json_encode(["success" => false, "message" => "无效的攻略ID"]);
        exit();
    }

    $query = "SELECT g.*, u.username, u.nickname, u.avatar 
              FROM guides g 
              LEFT JOIN users u ON g.user_id = u.id 
              WHERE g.id = :id";
    
    $stmt = $db->prepare($query);
    $stmt->bindParam(':id', $id, PDO::PARAM_INT);
    $stmt->execute();

    if ($stmt->rowCount() > 0) {
        $guide = $stmt->fetch(PDO::FETCH_ASSOC);

        // 更新浏览次数
        $update_query = "UPDATE guides SET view_count = view_count + 1 WHERE id = :id";
        $update_stmt = $db->prepare($update_query);
        $update_stmt->bindParam(':id', $id, PDO::PARAM_INT);
        $update_stmt->execute();

        // 获取评论
        $comments_query = "SELECT c.*, u.username, u.nickname, u.avatar 
                          FROM comments c 
                          LEFT JOIN users u ON c.user_id = u.id 
                          WHERE c.guide_id = :id 
                          ORDER BY c.created_at DESC";
        $comments_stmt = $db->prepare($comments_query);
        $comments_stmt->bindParam(':id', $id, PDO::PARAM_INT);
        $comments_stmt->execute();
        $guide['comments'] = $comments_stmt->fetchAll(PDO::FETCH_ASSOC);

        http_response_code(200);
        echo json_encode([
            "success" => true,
            "data" => $guide
        ]);
    } else {
        http_response_code(404);
        echo json_encode(["success" => false, "message" => "攻略不存在"]);
    }

} catch (Exception $e) {
    error_log("Get guide detail error: " . $e->getMessage());
    http_response_code(500);
    echo json_encode(["success" => false, "message" => "服务器错误"]);
}
