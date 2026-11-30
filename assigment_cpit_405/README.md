# CPIT-405: Simple Web Application
## Task Management Web Application

### Overview
This project is a web-based Task Management Application built for the **CPIT-405: Internet Applications** course. It allows users to create, view, update, delete, and search tasks. The application interacts with a MariaDB database via PHP using prepared statements, and communicates asynchronously using the JavaScript Fetch API without reloading the page.

---

### Technologies Used
- **Frontend:** HTML5, CSS3, JavaScript (Vanilla JS, Fetch API)
- **Backend:** PHP (with prepared statements)
- **Database:** MariaDB / MySQL
- **Environment:** XAMPP (Apache & MariaDB)

---

### Folder Structure
```text
CPIT405_Assignment_StudentID/
│
├── index.html        # Main HTML user interface
├── style.css         # External stylesheet for styling and responsiveness
├── script.js         # JavaScript for DOM, validation, search filter, and AJAX
├── db.php            # Database connection configuration
├── api.php           # PHP backend handling database CRUD operations
├── database.sql      # Database schema and initial sample data
└── README.md         # Instructions and documentation
```

---

### Setup and How to Run the Application

#### Step 1: Start XAMPP
1. Open the **XAMPP Control Panel**.
2. Start both **Apache** and **MySQL** modules.

#### Step 2: Import the Database
1. Open your browser and go to `http://localhost/phpmyadmin`.
2. Click on the **Import** tab.
3. Choose the `database.sql` file included in this project folder.
4. Click **Import** (or **Go**) at the bottom.
   *(This creates the `task_db` database and the `tasks` table with sample data).*

#### Step 3: Place Project in XAMPP `htdocs`
1. Copy the folder `CPIT405_Assignment_StudentID` into your XAMPP web root directory:
   - On Windows: `C:\xampp\htdocs\CPIT405_Assignment_StudentID`
   - On macOS: `/Applications/XAMPP/xamppfiles/htdocs/CPIT405_Assignment_StudentID`

#### Step 4: Run the Application
1. Open your browser and navigate to:
   ```text
   http://localhost/CPIT405_Assignment_StudentID/index.html
   ```
2. You can now add, search, mark status, and delete tasks.

---

### Features Implemented
- **HTML Form & Table:** Form for task title and description; clean table display for tasks.
- **CSS Styling & Responsiveness:** Clean layout with visual differentiation between *Pending* (yellow/orange badge) and *Completed* (green badge with strikethrough effect). Adapts to mobile screens.
- **JavaScript Validation:** Prevents submission if the task title is empty.
- **Search / Filter:** Live client-side filtering by task title as you type.
- **Confirmation Dialog:** Asks for confirmation (`confirm()`) before deleting any task.
- **AJAX & Fetch API:** All operations (load, add, toggle status, delete) update the table dynamically without any full page reload.
- **Secure Database Queries:** Uses prepared statements (`$conn->prepare()`) in PHP to prevent SQL injection.

