<?php
/**
 * Get Single Visitor API
 * 
 * Endpoint: GET /api/visitor/{id}
 * Returns details of a specific visitor
 */

header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");

include_once __DIR__ '../../config/database.php';
include_once __DIR__ '../../models/Visitor.php';

// Get database connection
$database = new Database();
$db = $database->getConnection();

// Create visitor object
$visitor = new Visitor($db);

// Get ID from URL
// Example: /api/visitor/show.php?id=1
$visitor->id = isset($_GET['id']) ? $_GET['id'] : die();

// Read visitor data
if ($visitor->readOne()) {
    // Create response array
    $visitor_arr = [
        'id' => $visitor->id,
        'full_name' => $visitor->full_name,
        'mobile' => $visitor->mobile,
        'purpose' => $visitor->purpose,
        'room_number' => $visitor->room_number,
        'visiting_guest_name' => $visitor->visiting_guest_name,
        'expected_duration' => $visitor->expected_duration,
        'id_document_path' => $visitor->id_document_path,
        'status' => $visitor->status,
        'entry_time' => $visitor->entry_time,
        'exit_time' => $visitor->exit_time,
        'created_at' => $visitor->created_at
    ];

    http_response_code(200);
    echo json_encode([
        "success" => true,
        "data" => $visitor_arr
    ]);
} else {
    http_response_code(404);
    echo json_encode([
        "success" => false,
        "message" => "Visitor not found"
    ]);
}
?>
