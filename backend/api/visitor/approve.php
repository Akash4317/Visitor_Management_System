<?php
/**
 * Approve Visitor API
 * 
 * Endpoint: POST /api/visitor/approve/{id}
 * Changes visitor status to 'Approved' and sets entry_time
 */

header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Methods: POST");
header("Access-Control-Allow-Headers: Content-Type, Access-Control-Allow-Headers, Authorization, X-Requested-With");

include_once __DIR__ '../../config/database.php';
include_once __DIR__ '../../models/Visitor.php';

// Get database connection
$database = new Database();
$db = $database->getConnection();

// Create visitor object
$visitor = new Visitor($db);

// Get ID from URL or POST data
if (isset($_GET['id'])) {
    $visitor->id = $_GET['id'];
} else {
    $data = json_decode(file_get_contents("php://input"));
    $visitor->id = $data->id ?? null;
}

if (!$visitor->id) {
    http_response_code(400);
    echo json_encode([
        "success" => false,
        "message" => "Visitor ID is required"
    ]);
    exit();
}

// Check if visitor exists
if (!$visitor->readOne()) {
    http_response_code(404);
    echo json_encode([
        "success" => false,
        "message" => "Visitor not found"
    ]);
    exit();
}

// Update status to Approved
if ($visitor->updateStatus('Approved')) {
    http_response_code(200);
    echo json_encode([
        "success" => true,
        "message" => "Visitor approved successfully",
        "data" => [
            "id" => $visitor->id,
            "status" => "Approved"
        ]
    ]);
} else {
    http_response_code(500);
    echo json_encode([
        "success" => false,
        "message" => "Unable to approve visitor"
    ]);
}
?>
