<?php
header("Content-Type: application/json");
require_once "db.php";

// Get all tasks
if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    $action = isset($_GET['action']) ? $_GET['action'] : '';

    if ($action === 'get_tasks') {
        $sql = "SELECT id, title, description, status FROM tasks ORDER BY id DESC";
        $result = $conn->query($sql);

        $tasks = [];
        if ($result) {
            while ($row = $result->fetch_assoc()) {
                $tasks[] = $row;
            }
        }
        echo json_encode($tasks);
        exit;
    }
}

// Handle POST operations
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $action = isset($_POST['action']) ? $_POST['action'] : '';

    // Add new task
    if ($action === 'add_task') {
        $title = trim($_POST['title'] ?? '');
        $description = trim($_POST['description'] ?? '');

        if ($title === '') {
            echo json_encode(["status" => "error", "message" => "Title is required"]);
            exit;
        }

        $stmt = $conn->prepare("INSERT INTO tasks (title, description, status) VALUES (?, ?, 'Pending')");
        $stmt->bind_param("ss", $title, $description);

        if ($stmt->execute()) {
            echo json_encode(["status" => "success"]);
        } else {
            echo json_encode(["status" => "error", "message" => $stmt->error]);
        }
        $stmt->close();
        exit;
    }

    // Update status (Pending / Completed)
    if ($action === 'update_status') {
        $id = intval($_POST['id'] ?? 0);
        $status = trim($_POST['status'] ?? 'Pending');

        if ($id > 0) {
            $stmt = $conn->prepare("UPDATE tasks SET status = ? WHERE id = ?");
            $stmt->bind_param("si", $status, $id);

            if ($stmt->execute()) {
                echo json_encode(["status" => "success"]);
            } else {
                echo json_encode(["status" => "error", "message" => $stmt->error]);
            }
            $stmt->close();
        } else {
            echo json_encode(["status" => "error", "message" => "Invalid task ID"]);
        }
        exit;
    }

    // Delete task
    if ($action === 'delete_task') {
        $id = intval($_POST['id'] ?? 0);

        if ($id > 0) {
            $stmt = $conn->prepare("DELETE FROM tasks WHERE id = ?");
            $stmt->bind_param("i", $id);

            if ($stmt->execute()) {
                echo json_encode(["status" => "success"]);
            } else {
                echo json_encode(["status" => "error", "message" => $stmt->error]);
            }
            $stmt->close();
        } else {
            echo json_encode(["status" => "error", "message" => "Invalid task ID"]);
        }
        exit;
    }
}

echo json_encode(["status" => "error", "message" => "Invalid action"]);
?>

