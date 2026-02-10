<?php
/**
 * Get All Visitors API
 * 
 * Endpoint: GET /api/visitors
 * Returns list of all visitors
 */

header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");

include_once __DIR__ '../config/database.php';
include_once __DIR__ '../models/Visitor.php';

// Get database connection
$database = new Database();
$db = $database->getConnection();

// Create visitor object
$visitor = new Visitor($db);

// Get all visitors
$result = $visitor->readAll();

// Check if any visitors found
if ($result->num_rows > 0) {
    // Create array to store visitors
    $visitors_arr = [];

    // Fetch all rows
    while ($row = $result->fetch_assoc()) {
        $visitors_arr[] = [
            'id' => $row['id'],
            'full_name' => $row['full_name'],
            'mobile' => $row['mobile'],
            'purpose' => $row['purpose'],
            'room_number' => $row['room_number'],
            'visiting_guest_name' => $row['visiting_guest_name'],
            'expected_duration' => $row['expected_duration'],
            'id_document_path' => $row['id_document_path'],
            'status' => $row['status'],
            'entry_time' => $row['entry_time'],
            'exit_time' => $row['exit_time'],
            'created_at' => $row['created_at']
        ];
    }

    // Return success response
    http_response_code(200);
    echo json_encode([
        "success" => true,
        "data" => $visitors_arr,
        "count" => count($visitors_arr)
    ]);
} else {
    // No visitors found
    http_response_code(200);
    echo json_encode([
        "success" => true,
        "data" => [],
        "count" => 0,
        "message" => "No visitors found"
    ]);
}
?>
