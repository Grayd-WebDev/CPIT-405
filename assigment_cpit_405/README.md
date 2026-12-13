# CPIT-405 Assignment - Task Management Web Application

A simple Task Management web application built using HTML, CSS, JavaScript (Fetch API), PHP, and MariaDB.

## Project Files

- `index.html` - Main page with task form, search bar, and tasks table
- `style.css` - External stylesheet with Pending/Completed styling and mobile responsiveness
- `script.js` - Form validation, live search filter, delete confirmation, and Fetch API requests
- `db.php` - PHP MariaDB connection file
- `api.php` - PHP backend for retrieving, adding, updating, and deleting tasks using prepared statements
- `database.sql` - SQL export creating the `task_db` database and `tasks` table

## Setup and Running Locally (XAMPP)

1. Install and open **XAMPP Control Panel**, then start **Apache** and **MySQL** (MariaDB).
2. Open `http://localhost/phpmyadmin` in your browser.
3. Go to the **Import** tab, select `database.sql`, and click **Import** to create `task_db` and the `tasks` table.
4. Copy the project folder into your XAMPP `htdocs` directory:
   - Windows: `C:\xampp\htdocs\CPIT405_Assignment_StudentID`
   - macOS: `/Applications/XAMPP/xamppfiles/htdocs/CPIT405_Assignment_StudentID`
5. Open your browser and visit:
   `http://localhost/CPIT405_Assignment_StudentID/index.html`

## Database Configuration

If your MariaDB credentials differ from the default XAMPP setup (`root` with an empty password), update `$servername`, `$username`, `$password`, and `$dbname` in `db.php`.
