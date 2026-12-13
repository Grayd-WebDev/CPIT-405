let allTasks = [];

document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("taskForm");
    const titleInput = document.getElementById("taskTitle");
    const descInput = document.getElementById("taskDesc");
    const errorMsg = document.getElementById("errorMsg");
    const searchInput = document.getElementById("searchInput");

    loadTasks();

    titleInput.addEventListener("input", function () {
        if (titleInput.value.trim() !== "") {
            errorMsg.textContent = "";
        }
    });

    form.addEventListener("submit", function (e) {
        e.preventDefault();

        const title = titleInput.value.trim();
        const description = descInput.value.trim();

        if (title === "") {
            errorMsg.textContent = "Task title cannot be empty.";
            titleInput.focus();
            return;
        }

        errorMsg.textContent = "";

        const formData = new FormData();
        formData.append("action", "add_task");
        formData.append("title", title);
        formData.append("description", description);

        fetch("api.php", {
            method: "POST",
            body: formData
        })
        .then(function (response) {
            if (!response.ok) {
                throw new Error("Server error");
            }
            return response.json();
        })
        .then(function (data) {
            if (data.status === "success") {
                titleInput.value = "";
                descInput.value = "";
                loadTasks();
            } else {
                errorMsg.textContent = data.message || "Could not add task.";
            }
        })
        .catch(function () {
            errorMsg.textContent = "Could not connect to PHP backend. Run this app on a PHP server (e.g. XAMPP).";
        });
    });

    searchInput.addEventListener("input", function () {
        renderTasks();
    });
});

function loadTasks() {
    fetch("api.php?action=get_tasks")
        .then(function (response) {
            if (!response.ok) {
                throw new Error("Server error");
            }
            return response.json();
        })
        .then(function (data) {
            if (Array.isArray(data)) {
                allTasks = data;
                renderTasks();
            } else {
                showTableMessage(data.message || "Failed to load tasks.");
            }
        })
        .catch(function () {
            showTableMessage("Unable to load tasks. Make sure Apache and MariaDB are running.");
        });
}

function renderTasks() {
    const tbody = document.getElementById("taskBody");
    const query = document.getElementById("searchInput").value.trim().toLowerCase();

    const filtered = allTasks.filter(function (task) {
        return task.title.toLowerCase().includes(query);
    });

    tbody.innerHTML = "";

    if (allTasks.length === 0) {
        showTableMessage("No tasks yet. Add a task above.");
        return;
    }

    if (filtered.length === 0) {
        showTableMessage("No tasks match your search.");
        return;
    }

    filtered.forEach(function (task) {
        const tr = document.createElement("tr");
        const isCompleted = task.status === "Completed";

        if (isCompleted) {
            tr.classList.add("task-completed");
        }

        const idTd = document.createElement("td");
        idTd.textContent = task.id;

        const titleTd = document.createElement("td");
        titleTd.className = "task-title";
        titleTd.textContent = task.title;

        const descTd = document.createElement("td");
        descTd.textContent = task.description || "-";

        const statusTd = document.createElement("td");
        const badge = document.createElement("span");
        badge.className = "status-badge " + (isCompleted ? "status-completed" : "status-pending");
        badge.textContent = task.status;
        statusTd.appendChild(badge);

        const actionsTd = document.createElement("td");
        actionsTd.className = "actions-cell";

        const toggleBtn = document.createElement("button");
        toggleBtn.type = "button";
        toggleBtn.className = "btn-action btn-status";
        toggleBtn.textContent = isCompleted ? "Mark Pending" : "Mark Completed";
        toggleBtn.addEventListener("click", function () {
            updateTaskStatus(task.id, isCompleted ? "Pending" : "Completed");
        });

        const deleteBtn = document.createElement("button");
        deleteBtn.type = "button";
        deleteBtn.className = "btn-action btn-delete";
        deleteBtn.textContent = "Delete";
        deleteBtn.addEventListener("click", function () {
            deleteTask(task.id);
        });

        actionsTd.appendChild(toggleBtn);
        actionsTd.appendChild(deleteBtn);

        tr.appendChild(idTd);
        tr.appendChild(titleTd);
        tr.appendChild(descTd);
        tr.appendChild(statusTd);
        tr.appendChild(actionsTd);

        tbody.appendChild(tr);
    });
}

function showTableMessage(message) {
    const tbody = document.getElementById("taskBody");
    tbody.innerHTML = "";
    const tr = document.createElement("tr");
    const td = document.createElement("td");
    td.colSpan = 5;
    td.className = "empty-message";
    td.textContent = message;
    tr.appendChild(td);
    tbody.appendChild(tr);
}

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
        if (!response.ok) {
            throw new Error("Server error");
        }
        return response.json();
    })
    .then(function (data) {
        if (data.status === "success") {
            loadTasks();
        } else {
            alert(data.message || "Failed to update task status.");
        }
    })
    .catch(function () {
        alert("Could not connect to server.");
    });
}

function deleteTask(id) {
    if (!confirm("Are you sure you want to delete this task?")) {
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
        if (!response.ok) {
            throw new Error("Server error");
        }
        return response.json();
    })
    .then(function (data) {
        if (data.status === "success") {
            loadTasks();
        } else {
            alert(data.message || "Failed to delete task.");
        }
    })
    .catch(function () {
        alert("Could not connect to server.");
    });
}
