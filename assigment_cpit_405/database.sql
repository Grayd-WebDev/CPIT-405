-- Database creation and setup script for CPIT-405 Assignment
CREATE DATABASE IF NOT EXISTS task_db;
USE task_db;

-- Tasks table structure
CREATE TABLE IF NOT EXISTS tasks (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    status VARCHAR(20) NOT NULL DEFAULT 'Pending'
);

-- Sample initial tasks
INSERT INTO tasks (title, description, status) VALUES 
('Setup XAMPP Server', 'Install and start Apache and MySQL services', 'Completed'),
('Complete CPIT-405 Assignment', 'Build task management web app using PHP, JS, and MariaDB', 'Pending'),
('Review Web Security', 'Learn about SQL injection and prepared statements', 'Pending');

