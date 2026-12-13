<?php
header("Content-Type: application/json");
require_once "db.php";

$method = $_SERVER["REQUEST_METHOD"];

if ($method === "GET") {
    $action = $_GET["action"] ?? "";

    if ($action === "get_tasks") {
        $search = trim($_GET["search"] ?? "");
        $tasks = [];

        if ($search !== "") {
            $like = "%" . $search . "%";
            $stmt = $conn->prepare("SELECT id, title, description, status FROM tasks WHERE title LIKE ? ORDER BY id DESC");
            $stmt->bind_param("s", $like);
            $stmt->execute();
            $result = $stmt->get_result();
            while ($row = $result->fetch_assoc()) {
                $tasks[] = $row;
            }
            $stmt->close();
        } else {
            $result = $conn->query("SELECT id, title, description, status FROM tasks ORDER BY id DESC");
            if ($result) {
                while ($row = $result->fetch_assoc()) {
                    $tasks[] = $row;
                }
            }
        }

        echo json_encode($tasks);
        $conn->close();
        exit;
    }
}

if ($method === "POST") {
    $action = $_POST["action"] ?? "";

    if ($action === "add_task") {
        $title = trim($_POST["title"] ?? "");
        $description = trim($_POST["description"] ?? "");

        if ($title === "") {
            echo json_encode(["status" => "error", "message" => "Task title is required."]);
            $conn->close();
            exit;
        }

        $stmt = $conn->prepare("INSERT INTO tasks (title, description, status) VALUES (?, ?, 'Pending')");
        $stmt->bind_param("ss", $title, $description);

        if ($stmt->execute()) {
            echo json_encode(["status" => "success", "id" => $conn->insert_id]);
        } else {
            echo json_encode(["status" => "error", "message" => $stmt->error]);
        }
        $stmt->close();
        $conn->close();
        exit;
    }

    if ($action === "update_status") {
        $id = intval($_POST["id"] ?? 0);
        $status = trim($_POST["status"] ?? "");

        if ($id <= 0 || ($status !== "Pending" && $status !== "Completed")) {
            echo json_encode(["status" => "error", "message" => "Invalid task ID or status."]);
            $conn->close();
            exit;
        }

        $stmt = $conn->prepare("UPDATE tasks SET status = ? WHERE id = ?");
        $stmt->bind_param("si", $status, $id);

        if ($stmt->execute()) {
            echo json_encode(["status" => "success"]);
        } else {
            echo json_encode(["status" => "error", "message" => $stmt->error]);
        }
        $stmt->close();
        $conn->close();
        exit;
    }

    if ($action === "delete_task") {
        $id = intval($_POST["id"] ?? 0);

        if ($id <= 0) {
            echo json_encode(["status" => "error", "message" => "Invalid task ID."]);
            $conn->close();
            exit;
        }

        $stmt = $conn->prepare("DELETE FROM tasks WHERE id = ?");
        $stmt->bind_param("i", $id);

        if ($stmt->execute()) {
            echo json_encode(["status" => "success"]);
        } else {
            echo json_encode(["status" => "error", "message" => $stmt->error]);
        }
        $stmt->close();
        $conn->close();
        exit;
    }
}

echo json_encode(["status" => "error", "message" => "Invalid action."]);
$conn->close();
?>
