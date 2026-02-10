# QR-Based Visitor Management System

A full-stack web application for managing hotel visitors with QR code registration, approval workflow, and digital visitor passes.

## 📋 Table of Contents
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Prerequisites](#prerequisites)
- [Installation Guide](#installation-guide)
- [Understanding PHP Basics](#understanding-php-basics)
- [Project Structure](#project-structure)
- [API Documentation](#api-documentation)
- [Usage Guide](#usage-guide)
- [Troubleshooting](#troubleshooting)

## ✨ Features

- **QR Code Registration**: Visitors scan QR code to access registration form
- **Visitor Registration**: Complete form with validation and file upload
- **Admin Dashboard**: View, approve, or reject visitor requests
- **Digital Visitor Pass**: Generate and display approved visitor passes
- **Entry/Exit Tracking**: Automatic timestamp tracking
- **Status Management**: Pending → Approved/Rejected → Checked Out

## 🛠️ Tech Stack

### Backend
- **PHP 7.4+** - Server-side scripting language
- **MySQL** - Database management system
- **Apache** - Web server with mod_rewrite enabled

### Frontend
- **React 18** - JavaScript library for building user interfaces
- **React Router** - Client-side routing
- **Axios** - HTTP client for API calls
- **qrcode.react** - QR code generation

## 📦 Prerequisites

Before starting, ensure you have:

1. **XAMPP/WAMP/MAMP** (includes Apache, MySQL, PHP)
   - Download: https://www.apachefriends.org/

2. **Node.js & npm** (for React)
   - Download: https://nodejs.org/
   - Check installation: `node --version` and `npm --version`

3. **Git** (for version control)
   - Download: https://git-scm.com/

4. **Code Editor** (VS Code recommended)
   - Download: https://code.visualstudio.com/

## 🚀 Installation Guide

### Step 1: Clone/Download the Project

```bash
git clone <your-repo-url>
cd visitor-management-system
```

### Step 2: Setup Database

1. **Start XAMPP/WAMP**
   - Start Apache and MySQL services

2. **Access phpMyAdmin**
   - Open browser: http://localhost/phpmyadmin

3. **Create Database**
   - Click "New" in left sidebar
   - Create database named: `visitor_mgmt`
   - Select collation: `utf8mb4_general_ci`

4. **Import Database Schema**
   - Select `visitor_mgmt` database
   - Click "Import" tab
   - Choose file: `backend/database/setup.sql`
   - Click "Go"

   **OR** run SQL manually:
   ```sql
   CREATE DATABASE IF NOT EXISTS visitor_mgmt;
   USE visitor_mgmt;
   
   CREATE TABLE IF NOT EXISTS visitors (
       id INT AUTO_INCREMENT PRIMARY KEY,
       full_name VARCHAR(255) NOT NULL,
       mobile VARCHAR(10) NOT NULL,
       purpose VARCHAR(500) NOT NULL,
       room_number VARCHAR(50) NOT NULL,
       visiting_guest_name VARCHAR(255) NOT NULL,
       expected_duration INT NOT NULL,
       id_document_path VARCHAR(500) NOT NULL,
       status ENUM('Pending', 'Approved', 'Rejected', 'Checked Out') DEFAULT 'Pending',
       entry_time DATETIME NULL,
       exit_time DATETIME NULL,
       created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
       updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
   );
   ```

### Step 3: Setup Backend (PHP)

1. **Copy Backend to htdocs**
   ```bash
   # Copy entire backend folder to XAMPP htdocs
   # Windows: C:\xampp\htdocs\visitor-management-system\backend
   # Mac: /Applications/XAMPP/htdocs/visitor-management-system/backend
   # Linux: /opt/lampp/htdocs/visitor-management-system/backend
   ```

2. **Configure Database Connection**
   - Open: `backend/config/database.php`
   - Update if needed (default settings usually work):
   ```php
   private $host = "localhost";
   private $db_name = "visitor_mgmt";
   private $username = "root";
   private $password = "";  // Empty for XAMPP default
   ```

3. **Create Uploads Directory**
   ```bash
   mkdir backend/uploads
   chmod 777 backend/uploads  # Linux/Mac only
   ```

4. **Test Backend**
   - Open browser: http://localhost/visitor-management-system/backend/api/visitors/index.php
   - Should see JSON response with empty visitors array

### Step 4: Setup Frontend (React)

1. **Navigate to Frontend Directory**
   ```bash
   cd frontend
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```
   This installs all required packages listed in package.json

3. **Configure API URL**
   - Open: `frontend/src/services/api.js`
   - Update API_BASE_URL if needed:
   ```javascript
   const API_BASE_URL = 'http://localhost/visitor-management-system/backend/api';
   ```

4. **Start Development Server**
   ```bash
   npm start
   ```
   - React app opens automatically at: http://localhost:3000
   - Keep this terminal running

### Step 5: Verify Installation

1. **Test QR Code Page**
   - Visit: http://localhost:3000
   - QR code should be displayed

2. **Test Registration**
   - Visit: http://localhost:3000/visitor/register
   - Fill form and submit
   - Check database in phpMyAdmin for new record

3. **Test Admin Dashboard**
   - Visit: http://localhost:3000/admin/visitors
   - Should see submitted visitors
   - Test approve/reject functionality

## 📚 Understanding PHP Basics

### What is PHP?

PHP (Hypertext Preprocessor) is a server-side scripting language designed for web development. Unlike JavaScript which runs in the browser (client-side), PHP runs on the server.

### How PHP Works

1. **Client makes request** → Browser sends HTTP request
2. **Server processes PHP** → PHP code executes on server
3. **Server sends response** → HTML/JSON sent back to browser
4. **Browser displays** → User sees the result

### PHP Syntax Basics

```php
<?php
// PHP code must be inside these tags

// Variables start with $
$name = "John";
$age = 25;

// Echo outputs data
echo "Hello " . $name;  // Concatenation with .

// Arrays
$fruits = ["apple", "banana", "orange"];
$person = [
    "name" => "John",
    "age" => 25
];

// Functions
function greet($name) {
    return "Hello, " . $name;
}

// Conditionals
if ($age > 18) {
    echo "Adult";
} else {
    echo "Minor";
}

// Loops
for ($i = 0; $i < 5; $i++) {
    echo $i;
}

foreach ($fruits as $fruit) {
    echo $fruit;
}
?>
```

### Database Operations in PHP (mysqli)

```php
<?php
// 1. Connect to database
$conn = new mysqli("localhost", "root", "", "visitor_mgmt");

// 2. Prepare SQL query
$sql = "SELECT * FROM visitors WHERE id = ?";
$stmt = $conn->prepare($sql);

// 3. Bind parameters (prevents SQL injection)
$stmt->bind_param("i", $id);  // "i" means integer

// 4. Execute query
$stmt->execute();

// 5. Get results
$result = $stmt->get_result();
$row = $result->fetch_assoc();  // Get single row as array

// 6. Close connection
$stmt->close();
$conn->close();
?>
```

### REST API Concepts

**REST** = Representational State Transfer

HTTP Methods:
- **GET** - Retrieve data (SELECT)
- **POST** - Create new data (INSERT)
- **PUT** - Update existing data (UPDATE)
- **DELETE** - Delete data (DELETE)

Example API Endpoints:
```
GET    /api/visitors         → Get all visitors
GET    /api/visitor/1        → Get visitor with ID 1
POST   /api/visitor/register → Create new visitor
POST   /api/visitor/approve/1 → Approve visitor with ID 1
```

### How Our PHP APIs Work

```php
<?php
// 1. Set headers (allow cross-origin, JSON format)
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json");

// 2. Include database connection
include_once __DIR__ '../config/database.php';

// 3. Get database connection
$database = new Database();
$db = $database->getConnection();

// 4. Get data from request
$data = json_decode(file_get_contents("php://input"));

// 5. Process data (validate, save to database, etc.)

// 6. Send JSON response
echo json_encode([
    "success" => true,
    "message" => "Operation successful"
]);
?>
```

## 📁 Project Structure

```
visitor-management-system/
├── backend/                    # PHP Backend
│   ├── api/                   # API Endpoints
│   │   ├── visitor/
│   │       ├── register.php   # POST - Register visitor
│   │       ├── show.php       # GET - Get single visitor
│   │       ├── approve.php    # POST - Approve visitor
│   │       ├── reject.php     # POST - Reject visitor
│   │       └── checkout.php   # POST - Checkout visitor
│   │       └── index.php      # GET - Get all visitors
│   │  
│   ├── config/
│   │   └── database.php       # Database connection
│   ├── models/
│   │   └── Visitor.php        # Visitor model (database operations)
│   ├── database/
│   │   └── setup.sql          # Database schema
│   ├── uploads/               # Uploaded ID documents
│   └── .htaccess              # Apache configuration
│
├── frontend/                   # React Frontend
│   ├── public/
│   │   └── index.html         # HTML template
│   ├── src/
│   │   ├── components/
│   │   │   ├── VisitorRegistration.js    # Registration form
│   │   │   ├── VisitorRegistration.css
│   │   │   ├── AdminDashboard.js         # Admin panel
│   │   │   ├── AdminDashboard.css
│   │   │   ├── VisitorPass.js            # Visitor pass display
│   │   │   ├── VisitorPass.css
│   │   │   ├── QRCodePage.js             # QR code generator
│   │   │   └── QRCodePage.css
│   │   ├── services/
│   │   │   └── api.js         # API service functions
│   │   ├── App.js             # Main app component with routing
│   │   ├── App.css            # App styles
│   │   ├── index.js           # Entry point
│   │   └── index.css          # Global styles
│   └── package.json           # Dependencies
│
└── README.md                  # This file
```

## 🔌 API Documentation

### Base URL
```
http://localhost/visitor-management-system/backend/api
```

### Endpoints

#### 1. Register Visitor
```http
POST /visitor/register.php
Content-Type: multipart/form-data

Body:
- full_name: string (required)
- mobile: string (10 digits, required)
- purpose: string (required)
- room_number: string (required)
- visiting_guest_name: string (required)
- expected_duration: integer (hours, required)
- id_document: file (JPG/PNG/PDF, required)

Response:
{
  "success": true,
  "message": "Visitor registered successfully",
  "data": {
    "id": 1,
    "status": "Pending"
  }
}
```

#### 2. Get All Visitors
```http
GET /visitors/index.php

Response:
{
  "success": true,
  "data": [
    {
      "id": 1,
      "full_name": "John Doe",
      "mobile": "9876543210",
      "purpose": "Business Meeting",
      "room_number": "101",
      "visiting_guest_name": "Alice Smith",
      "expected_duration": 2,
      "status": "Pending",
      "entry_time": null,
      "exit_time": null,
      "created_at": "2024-01-15 10:30:00"
    }
  ],
  "count": 1
}
```

#### 3. Get Single Visitor
```http
GET /visitor/show.php?id=1

Response:
{
  "success": true,
  "data": {
    "id": 1,
    "full_name": "John Doe",
    ...
  }
}
```

#### 4. Approve Visitor
```http
POST /visitor/approve.php?id=1

Response:
{
  "success": true,
  "message": "Visitor approved successfully",
  "data": {
    "id": 1,
    "status": "Approved"
  }
}
```

#### 5. Reject Visitor
```http
POST /visitor/reject.php?id=1

Response:
{
  "success": true,
  "message": "Visitor rejected successfully"
}
```

#### 6. Checkout Visitor
```http
POST /visitor/checkout.php?id=1

Response:
{
  "success": true,
  "message": "Visitor checked out successfully",
  "data": {
    "id": 1,
    "status": "Checked Out"
  }
}
```

### Error Responses

All endpoints return error responses in this format:
```json
{
  "success": false,
  "message": "Error description",
  "errors": ["Error 1", "Error 2"]  // Optional array of errors
}
```

## 📖 Usage Guide

### For Visitors

1. **Scan QR Code**
   - Use phone camera to scan the QR code
   - Opens registration form automatically

2. **Fill Registration Form**
   - Enter all required information
   - Upload a valid ID (JPG/PNG/PDF)
   - Submit form

3. **Wait for Approval**
   - Registration status: "Pending"
   - Hotel staff will review

4. **Receive Pass**
   - Once approved, access digital visitor pass
   - Show pass at entry

### For Admin/Hotel Staff

1. **Access Dashboard**
   - Go to: http://localhost:3000/admin/visitors

2. **Review Visitors**
   - See all pending registrations
   - View visitor details

3. **Approve/Reject**
   - Click "Approve" for valid visitors
   - Click "Reject" for invalid requests

4. **View Visitor Pass**
   - Click "View Pass" for approved visitors
   - Can be printed if needed

5. **Checkout Visitors**
   - When visitor leaves, open their pass
   - Click "Check Out" button

### Workflow

```
Visitor Scans QR Code
        ↓
Fills Registration Form
        ↓
Submits (Status: Pending)
        ↓
Admin Reviews in Dashboard
        ↓
    Approve / Reject
        ↓
If Approved → Digital Pass Generated
        ↓
Visitor Shows Pass at Entry
        ↓
Admin Checks Out Visitor on Exit
```

## 🐛 Troubleshooting

### Backend Issues

**Problem: "Connection failed" error**
- Solution: Check if MySQL is running in XAMPP
- Verify database name, username, password in `config/database.php`

**Problem: "404 Not Found" for API calls**
- Solution: Ensure .htaccess file exists and mod_rewrite is enabled
- Check Apache configuration

**Problem: File upload not working**
- Solution: Check `uploads/` directory exists and has write permissions
- Increase `upload_max_filesize` in php.ini if needed

**Problem: CORS errors**
- Solution: Headers are set in each API file
- Check if Apache is serving the PHP files correctly

### Frontend Issues

**Problem: "npm: command not found"**
- Solution: Install Node.js from https://nodejs.org/

**Problem: "Module not found" errors**
- Solution: Run `npm install` in frontend directory

**Problem: API calls failing**
- Solution: Check API_BASE_URL in `services/api.js`
- Verify backend is running and accessible

**Problem: QR code not displaying**
- Solution: Check if qrcode.react is installed: `npm install qrcode.react`

### Common PHP Errors

**Parse Error**
- Check for missing semicolons (;)
- Ensure all { } brackets are closed
- Verify <?php tags are present

**Undefined Variable**
- Initialize variables before using them
- Check variable names (PHP is case-sensitive)

**SQL Errors**
- Check table and column names
- Use prepared statements to prevent SQL injection
- Verify data types match database schema

## 🔐 Security Best Practices

1. **Never expose database credentials**
   - Use environment variables in production

2. **Validate all user input**
   - Frontend validation (user experience)
   - Backend validation (security)

3. **Use prepared statements**
   - Prevents SQL injection attacks
   - Already implemented in our code

4. **Sanitize data**
   - Remove HTML tags with strip_tags()
   - Escape special characters

5. **HTTPS in production**
   - Use SSL certificate
   - Encrypt data in transit

## 📝 Development Tips

### Testing APIs with Postman

1. Download Postman: https://www.postman.com/
2. Create new request
3. Set method (GET/POST)
4. Enter URL: http://localhost/visitor-management-system/backend/api/...
5. Add body data for POST requests
6. Send request and view response

### Debugging PHP

```php
<?php
// Print variables
var_dump($variable);
print_r($array);

// Log to file
error_log("Debug message", 3, "debug.log");

// Display errors (development only!)
ini_set('display_errors', 1);
error_reporting(E_ALL);
?>
```

### React DevTools

1. Install React DevTools extension in Chrome/Firefox
2. Inspect component state and props
3. Track component re-renders

## 🚀 Deployment

### For Production

1. **Backend**
   - Upload to web hosting with PHP & MySQL
   - Update database credentials
   - Set proper file permissions
   - Enable HTTPS

2. **Frontend**
   - Build production version: `npm run build`
   - Upload build/ folder to hosting
   - Update API URLs to production backend
   - Configure web server (Apache/Nginx)

3. **Database**
   - Export from phpMyAdmin
   - Import to production database
   - Update credentials in config

## 📄 License

This project is created for educational purposes.

## 👨‍💻 Author

Developed as a Full-Stack Developer Evaluation Task

## 🆘 Support

If you encounter issues:
1. Check this README thoroughly
2. Review error messages carefully
3. Test each component independently
4. Check browser console for frontend errors
5. Check Apache error logs for backend issues

---

**Happy Coding! 🎉**
