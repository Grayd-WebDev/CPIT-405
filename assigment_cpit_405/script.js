// Wait for DOM to load
document.addEventListener("DOMContentLoaded", function () {
    loadTasks();

    const form = document.getElementById("taskForm");
    const searchInput = document.getElementById("searchInput");

    // Add new task
    form.addEventListener("submit", function (e) {
        e.preventDefault();

        const titleInput = document.getElementById("taskTitle");
        const descInput = document.getElementById("taskDesc");
        const titleValue = titleInput.value.trim();
        const descValue = descInput.value.trim();

        // Validation: title must not be empty
        if (titleValue === "") {
            alert("Please enter a task title.");
            titleInput.focus();
            return;
        }

        const formData = new FormData();
        formData.append("action", "add_task");
        formData.append("title", titleValue);
        formData.append("description", descValue);

        // Send AJAX request using Fetch API
        fetch("api.php", {
            method: "POST",
            body: formData
        })
        .then(function (response) {
            return response.json();
        })
        .then(function (data) {
            if (data.status === "success") {
                titleInput.value = "";
                descInput.value = "";
                loadTasks();
            } else {
                alert("Error: " + (data.message || "Failed to add task"));
            }
        })
        .catch(function (error) {
            console.error("Error adding task:", error);
            alert("Failed to connect to the server.");
        });
    });

    // Real-time search/filter tasks by title
    searchInput.addEventListener("input", function () {
        const query = searchInput.value.toLowerCase();
        const rows = document.querySelectorAll("#taskBody tr");

        rows.forEach(function (row) {
            const titleCell = row.querySelector(".task-title");
            if (titleCell) {
                const titleText = titleCell.textContent.toLowerCase();
                if (titleText.includes(query)) {
                    row.style.display = "";
                } else {
                    row.style.display = "none";
                }
            }
        });
    });
});

// Load tasks from backend and render into table
function loadTasks() {
    fetch("api.php?action=get_tasks")
        .then(function (response) {
            return response.json();
        })
        .then(function (tasks) {
            const tbody = document.getElementById("taskBody");
            tbody.innerHTML = "";

            if (!tasks || tasks.length === 0) {
                tbody.innerHTML = '<tr><td colspan="5" class="empty-message">No tasks found. Add a new task above!</td></tr>';
                return;
            }

            tasks.forEach(function (task) {
                const tr = document.createElement("tr");
                const isCompleted = task.status === "Completed";

                if (isCompleted) {
                    tr.classList.add("task-completed");
                }

                const statusClass = isCompleted ? "status-completed" : "status-pending";
                const toggleBtnText = isCompleted ? "Mark Pending" : "Mark Completed";
                const nextStatus = isCompleted ? "Pending" : "Completed";

                tr.innerHTML = `
                    <td>${task.id}</td>
                    <td class="task-title">${escapeHtml(task.title)}</td>
                    <td>${escapeHtml(task.description || "-")}</td>
                    <td><span class="status-badge ${statusClass}">${task.status}</span></td>
                    <td>
                        <button class="btn-action btn-status" onclick="updateTaskStatus(${task.id}, '${nextStatus}')">${toggleBtnText}</button>
                        <button class="btn-action btn-delete" onclick="deleteTask(${task.id})">Delete</button>
                    </td>
                `;

                tbody.appendChild(tr);
            });
        })
        .catch(function (error) {
            console.error("Error loading tasks:", error);
        });
}

// Update task status (Pending <-> Completed)
function updateTaskStatus(id, newStatus) {
    const formData = new FormData();
    formData.append("action", "update_status");
    formData.append("id", id);
    formData.append("status", newStatus);

    fetch("api.php", {
        method: "POST",
        body: formData
    })
    .then(function (response) {
        return response.json();
    })
    .then(function (data) {
        if (data.status === "success") {
            loadTasks();
        } else {
            alert("Error updating status: " + (data.message || "Failed"));
        }
    })
    .catch(function (error) {
        console.error("Error updating status:", error);
    });
}

// Delete task with confirmation dialog
function deleteTask(id) {
    const confirmed = confirm("Are you sure you want to delete this task?");
    if (!confirmed) {
        return;
    }

    const formData = new FormData();
    formData.append("action", "delete_task");
    formData.append("id", id);

    fetch("api.php", {
        method: "POST",
        body: formData
    })
    .then(function (response) {
        return response.json();
    })
    .then(function (data) {
        if (data.status === "success") {
            loadTasks();
        } else {
            alert("Error deleting task: " + (data.message || "Failed"));
        }
    })
    .catch(function (error) {
        console.error("Error deleting task:", error);
    });
}

// Helper function to prevent XSS in displayed text
function escapeHtml(text) {
    if (!text) return "";
    const div = document.createElement("div");
    div.textContent = text;
    return div.innerHTML;
}

