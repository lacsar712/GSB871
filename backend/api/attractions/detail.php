<?php
require_once '../../config/cors.php';
require_once '../../config/database.php';

try {
    $database = new Database();
    $db = $database->getConnection();

    $id = isset($_GET['id']) ? (int)$_GET['id'] : 0;

    if ($id <= 0) {
        http_response_code(400);
        echo json_encode(["success" => false, "message" => "无效的景点ID"]);
        exit();
    }

    $query = "SELECT * FROM attractions WHERE id = :id";
    $stmt = $db->prepare($query);
    $stmt->bindParam(':id', $id, PDO::PARAM_INT);
    $stmt->execute();

    if ($stmt->rowCount() > 0) {
        $attraction = $stmt->fetch(PDO::FETCH_ASSOC);

        // 更新访问次数
        $update_query = "UPDATE attractions SET visit_count = visit_count + 1 WHERE id = :id";
        $update_stmt = $db->prepare($update_query);
        $update_stmt->bindParam(':id', $id, PDO::PARAM_INT);
        $update_stmt->execute();

        http_response_code(200);
        echo json_encode([
            "success" => true,
            "data" => $attraction
        ]);
    } else {
        http_response_code(404);
        echo json_encode(["success" => false, "message" => "景点不存在"]);
    }

} catch (Exception $e) {
    error_log("Get attraction detail error: " . $e->getMessage());
    http_response_code(500);
    echo json_encode(["success" => false, "message" => "服务器错误"]);
}
