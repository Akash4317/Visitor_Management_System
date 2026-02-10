<?php
/**
 * Visitor Registration API
 * 
 * Endpoint: POST /api/visitor/register
 * This file handles creating new visitor registrations
 */

// Set headers to allow cross-origin requests (CORS)
// This is needed because React (frontend) and PHP (backend) run on different ports
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Methods: POST");
header("Access-Control-Allow-Headers: Content-Type, Access-Control-Allow-Headers, Authorization, X-Requested-With");

// Include required files
include_once __DIR__ '../config/database.php';
include_once __DIR__ '../models/Visitor.php';

// Get database connection
$database = new Database();
$db = $database->getConnection();

// Create visitor object
$visitor = new Visitor($db);

// Get posted data (sent from React form)
// php://input contains the raw POST data
$data = json_decode(file_get_contents("php://input"));

// Handle file upload separately if it's a multipart form
if (isset($_FILES['id_document'])) {
    // File upload handling
    $file = $_FILES['id_document'];
    $allowed_types = ['image/jpeg', 'image/jpg', 'image/png', 'application/pdf'];
    
    // Validate file type
    if (!in_array($file['type'], $allowed_types)) {
        http_response_code(400);
        echo json_encode([
            "success" => false,
            "message" => "Invalid file type. Only JPG, PNG, and PDF are allowed."
        ]);
        exit();
    }

    // Create uploads directory if it doesn't exist
    $upload_dir = "../uploads/";
    if (!is_dir($upload_dir)) {
        mkdir($upload_dir, 0777, true);
    }

    // Generate unique filename
    $file_extension = pathinfo($file['name'], PATHINFO_EXTENSION);
    $file_name = uniqid() . '_' . time() . '.' . $file_extension;
    $file_path = $upload_dir . $file_name;

    // Move uploaded file
    if (move_uploaded_file($file['tmp_name'], $file_path)) {
        $visitor->id_document_path = $file_path;
    } else {
        http_response_code(500);
        echo json_encode([
            "success" => false,
            "message" => "Failed to upload file."
        ]);
        exit();
    }

    // Get other form data
    $visitor->full_name = $_POST['full_name'] ?? '';
    $visitor->mobile = $_POST['mobile'] ?? '';
    $visitor->purpose = $_POST['purpose'] ?? '';
    $visitor->room_number = $_POST['room_number'] ?? '';
    $visitor->visiting_guest_name = $_POST['visiting_guest_name'] ?? '';
    $visitor->expected_duration = $_POST['expected_duration'] ?? 0;

} else if ($data) {
    // JSON data (for testing without file upload)
    $visitor->full_name = $data->full_name ?? '';
    $visitor->mobile = $data->mobile ?? '';
    $visitor->purpose = $data->purpose ?? '';
    $visitor->room_number = $data->room_number ?? '';
    $visitor->visiting_guest_name = $data->visiting_guest_name ?? '';
    $visitor->expected_duration = $data->expected_duration ?? 0;
    $visitor->id_document_path = $data->id_document_path ?? 'uploads/default.jpg';
} else {
    http_response_code(400);
    echo json_encode([
        "success" => false,
        "message" => "No data received."
    ]);
    exit();
}

// Validate data
$errors = $visitor->validate();

if (!empty($errors)) {
    // Return validation errors
    http_response_code(400);
    echo json_encode([
        "success" => false,
        "message" => "Validation failed",
        "errors" => $errors
    ]);
    exit();
}

// Create the visitor
if ($visitor->create()) {
    // Success response
    http_response_code(201); // 201 = Created
    echo json_encode([
        "success" => true,
        "message" => "Visitor registered successfully",
        "data" => [
            "id" => $visitor->id,
            "status" => "Pending"
        ]
    ]);
} else {
    // Error response
    http_response_code(500); // 500 = Internal Server Error
    echo json_encode([
        "success" => false,
        "message" => "Unable to register visitor"
    ]);
}
?>
