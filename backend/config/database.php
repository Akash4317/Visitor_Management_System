<?php
/**
 * Database Configuration File
 * 
 * This file handles the connection to MySQL database.
 * PHP uses mysqli (MySQL Improved) extension to connect to databases.
 */

class Database {
    // Database credentials
    private $host = "localhost";      // Where MySQL server is running
    private $db_name = "visitor_mgmt"; // Database name
    private $username = "root";        // MySQL username
    private $password = "";            // MySQL password (empty for local development)
    public $conn;                      // Connection object

    /**
     * Get database connection
     * 
     * This method creates and returns a database connection.
     * It's called whenever we need to interact with the database.
     */
    public function getConnection() {
        $this->conn = null;

        try {
            // Create new mysqli connection
            // mysqli is PHP's way to connect to MySQL databases
            $this->conn = new mysqli(
                $this->host, 
                $this->username, 
                $this->password, 
                $this->db_name
            );

            // Check if connection was successful
            if ($this->conn->connect_error) {
                throw new Exception("Connection failed: " . $this->conn->connect_error);
            }

            // Set charset to utf8mb4 for proper character encoding
            $this->conn->set_charset("utf8mb4");
            
        } catch(Exception $e) {
            echo "Connection Error: " . $e->getMessage();
        }

        return $this->conn;
    }
}
?>
