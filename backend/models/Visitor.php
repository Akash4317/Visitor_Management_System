<?php
/**
 * Visitor Model
 * 
 * This class handles all database operations related to visitors.
 * In MVC (Model-View-Controller) architecture, this is the MODEL.
 * It contains methods to Create, Read, Update visitor records.
 */

class Visitor {
    // Database connection
    private $conn;
    private $table_name = "visitors";

    // Visitor properties (matching database columns)
    public $id;
    public $full_name;
    public $mobile;
    public $purpose;
    public $room_number;
    public $visiting_guest_name;
    public $expected_duration;
    public $id_document_path;
    public $status;
    public $entry_time;
    public $exit_time;
    public $created_at;

    /**
     * Constructor - runs when we create a new Visitor object
     * @param $db - database connection
     */
    public function __construct($db) {
        $this->conn = $db;
    }

    /**
     * Create a new visitor record
     * 
     * This method inserts a new visitor into the database.
     * It uses prepared statements to prevent SQL injection attacks.
     */
    public function create() {
        // SQL query with placeholders (?)
        // Placeholders prevent SQL injection
        $query = "INSERT INTO " . $this->table_name . " 
                  (full_name, mobile, purpose, room_number, visiting_guest_name, 
                   expected_duration, id_document_path, status) 
                  VALUES (?, ?, ?, ?, ?, ?, ?, ?)";

        // Prepare statement
        $stmt = $this->conn->prepare($query);

        // Clean the data (remove HTML tags, trim spaces)
        $this->full_name = htmlspecialchars(strip_tags($this->full_name));
        $this->mobile = htmlspecialchars(strip_tags($this->mobile));
        $this->purpose = htmlspecialchars(strip_tags($this->purpose));
        $this->room_number = htmlspecialchars(strip_tags($this->room_number));
        $this->visiting_guest_name = htmlspecialchars(strip_tags($this->visiting_guest_name));
        $this->status = 'Pending'; // Default status

        // Bind parameters to the query
        // "sssssiss" means: string, string, string, string, integer, string, string, string
        $stmt->bind_param(
            "sssssiss",
            $this->full_name,
            $this->mobile,
            $this->purpose,
            $this->room_number,
            $this->visiting_guest_name,
            $this->expected_duration,
            $this->id_document_path,
            $this->status
        );

        // Execute the query
        if ($stmt->execute()) {
            // Get the ID of the newly created record
            $this->id = $this->conn->insert_id;
            return true;
        }

        return false;
    }

    /**
     * Get all visitors
     * 
     * Returns all visitor records from the database
     */
    public function readAll() {
        $query = "SELECT * FROM " . $this->table_name . " ORDER BY created_at DESC";
        $result = $this->conn->query($query);
        return $result;
    }

    /**
     * Get a single visitor by ID
     */
    public function readOne() {
        $query = "SELECT * FROM " . $this->table_name . " WHERE id = ? LIMIT 1";
        $stmt = $this->conn->prepare($query);
        $stmt->bind_param("i", $this->id);
        $stmt->execute();
        
        $result = $stmt->get_result();
        $row = $result->fetch_assoc();

        if ($row) {
            // Set object properties
            $this->full_name = $row['full_name'];
            $this->mobile = $row['mobile'];
            $this->purpose = $row['purpose'];
            $this->room_number = $row['room_number'];
            $this->visiting_guest_name = $row['visiting_guest_name'];
            $this->expected_duration = $row['expected_duration'];
            $this->id_document_path = $row['id_document_path'];
            $this->status = $row['status'];
            $this->entry_time = $row['entry_time'];
            $this->exit_time = $row['exit_time'];
            $this->created_at = $row['created_at'];
            return true;
        }

        return false;
    }

    /**
     * Update visitor status
     */
    public function updateStatus($new_status) {
        $query = "UPDATE " . $this->table_name . " SET status = ?";
        
        // If approving, set entry_time
        if ($new_status === 'Approved') {
            $query .= ", entry_time = NOW()";
        }
        
        // If checking out, set exit_time
        if ($new_status === 'Checked Out') {
            $query .= ", exit_time = NOW()";
        }
        
        $query .= " WHERE id = ?";
        
        $stmt = $this->conn->prepare($query);
        $stmt->bind_param("si", $new_status, $this->id);
        
        return $stmt->execute();
    }

    /**
     * Validate visitor data
     * 
     * Returns array of errors if validation fails
     */
    public function validate() {
        $errors = [];

        // Check required fields
        if (empty($this->full_name)) {
            $errors[] = "Full name is required";
        }

        // Validate mobile number (must be exactly 10 digits)
        if (empty($this->mobile)) {
            $errors[] = "Mobile number is required";
        } elseif (!preg_match('/^[0-9]{10}$/', $this->mobile)) {
            $errors[] = "Mobile number must be exactly 10 digits";
        }

        if (empty($this->purpose)) {
            $errors[] = "Purpose of visit is required";
        }

        if (empty($this->room_number)) {
            $errors[] = "Room number is required";
        }

        if (empty($this->visiting_guest_name)) {
            $errors[] = "Visiting guest name is required";
        }

        if (empty($this->expected_duration) || $this->expected_duration <= 0) {
            $errors[] = "Expected duration must be greater than 0";
        }

        return $errors;
    }
}
?>
