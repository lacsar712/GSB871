<?php
require_once '../../config/cors.php';
require_once '../../config/database.php';

try {
    $database = new Database();
    $db = $database->getConnection();

    $data = json_decode(file_get_contents("php://input"));

    $auth_header = $_SERVER['HTTP_AUTHORIZATION'] ?? '';
    if (empty($auth_header)) {
        http_response_code(401);
        echo json_encode(["success" => false, "message" => "请先登录"]);
        exit();
    }

    $token = str_replace('Bearer ', '', $auth_header);
    $decoded = base64_decode($token);
    $user_id = (int)explode(':', $decoded)[0];

    if (empty($data->title) || empty($data->content)) {
        http_response_code(400);
        echo json_encode(["success" => false, "message" => "标题和内容不能为空"]);
        exit();
    }

    $query = "INSERT INTO guides (user_id, title, content, cover_image, attraction_id, status) 
              VALUES (:user_id, :title, :content, :cover_image, :attraction_id, 'published')";
    
    $stmt = $db->prepare($query);

    $cover_image = $data->cover_image ?? null;
    $attraction_id = $data->attraction_id ?? null;

    $stmt->bindParam(':user_id', $user_id, PDO::PARAM_INT);
    $stmt->bindParam(':title', $data->title);
    $stmt->bindParam(':content', $data->content);
    $stmt->bindParam(':cover_image', $cover_image);
    $stmt->bindParam(':attraction_id', $attraction_id);

    if ($stmt->execute()) {
        $guide_id = $db->lastInsertId();

        http_response_code(201);
        echo json_encode([
            "success" => true,
            "message" => "发布成功",
            "data" => ["id" => $guide_id]
        ]);
    } else {
        http_response_code(500);
        echo json_encode(["success" => false, "message" => "发布失败"]);
    }

} catch (Exception $e) {
    error_log("Create guide error: " . $e->getMessage());
    http_response_code(500);
    echo json_encode(["success" => false, "message" => "服务器错误"]);
}
