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

    $query = "SELECT id, username, password, nickname, email, avatar, created_at FROM users WHERE username = :username";
    $stmt = $db->prepare($query);
    $stmt->bindParam(":username", $data->username);
    $stmt->execute();

    if ($stmt->rowCount() > 0) {
        $user = $stmt->fetch(PDO::FETCH_ASSOC);

        if (password_verify($data->password, $user['password'])) {
            // 生成简单的token（实际项目应使用JWT）
            $token = base64_encode($user['id'] . ':' . time());

            unset($user['password']);

            http_response_code(200);
            echo json_encode([
                "success" => true,
                "message" => "登录成功",
                "data" => [
                    "token" => $token,
                    "user" => $user
                ]
            ]);
        } else {
            http_response_code(401);
            echo json_encode(["success" => false, "message" => "密码错误"]);
        }
    } else {
        http_response_code(404);
        echo json_encode(["success" => false, "message" => "用户不存在"]);
    }

} catch (Exception $e) {
    error_log("Login error: " . $e->getMessage());
    http_response_code(500);
    echo json_encode(["success" => false, "message" => "服务器错误"]);
}
