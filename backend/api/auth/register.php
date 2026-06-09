<?php
require_once '../../config/cors.php';
require_once '../../config/database.php';

try {
    $database = new Database();
    $db = $database->getConnection();

    $data = json_decode(file_get_contents("php://input"));

    if (empty($data->username) || empty($data->password)) {
        http_response_code(400);
        echo json_encode(["success" => false, "message" => "用户名和密码不能为空"]);
        exit();
    }

    // 检查用户名是否已存在
    $check_query = "SELECT id FROM users WHERE username = :username";
    $check_stmt = $db->prepare($check_query);
    $check_stmt->bindParam(":username", $data->username);
    $check_stmt->execute();

    if ($check_stmt->rowCount() > 0) {
        http_response_code(400);
        echo json_encode(["success" => false, "message" => "用户名已存在"]);
        exit();
    }

    // 创建新用户
    $query = "INSERT INTO users (username, password, email, nickname) VALUES (:username, :password, :email, :nickname)";
    $stmt = $db->prepare($query);

    $hashed_password = password_hash($data->password, PASSWORD_BCRYPT);
    $nickname = $data->nickname ?? $data->username;
    $email = $data->email ?? '';

    $stmt->bindParam(":username", $data->username);
    $stmt->bindParam(":password", $hashed_password);
    $stmt->bindParam(":email", $email);
    $stmt->bindParam(":nickname", $nickname);

    if ($stmt->execute()) {
        $user_id = $db->lastInsertId();
        
        http_response_code(201);
        echo json_encode([
            "success" => true,
            "message" => "注册成功",
            "data" => [
                "id" => $user_id,
                "username" => $data->username,
                "nickname" => $nickname
            ]
        ]);
    } else {
        http_response_code(500);
        echo json_encode(["success" => false, "message" => "注册失败"]);
    }

} catch (Exception $e) {
    error_log("Register error: " . $e->getMessage());
    http_response_code(500);
    echo json_encode(["success" => false, "message" => "服务器错误"]);
}
