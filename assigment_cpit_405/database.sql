CREATE DATABASE IF NOT EXISTS task_db;
USE task_db;

CREATE TABLE IF NOT EXISTS tasks (
    id INT PRIMARY KEY AUTO_INCREMENT,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    status VARCHAR(20) NOT NULL DEFAULT 'Pending'
);

INSERT INTO tasks (title, description, status) VALUES
('Setup XAMPP Server', 'Install and start Apache and MySQL services', 'Completed'),
('Complete CPIT-405 Assignment', 'Build task management web app using HTML, CSS, JS, PHP, and MariaDB', 'Pending'),
('Review Prepared Statements', 'Verify all user input queries use prepared statements', 'Pending');
