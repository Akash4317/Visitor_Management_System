-- QR-Based Visitor Management System Database Setup
-- This file creates the database and tables needed for the application

-- Create database if it doesn't exist
CREATE DATABASE IF NOT EXISTS visitor_mgmt;

-- Use the database
USE visitor_mgmt;

-- Create visitors table
-- This table stores all visitor information
CREATE TABLE IF NOT EXISTS visitors (
    id INT AUTO_INCREMENT PRIMARY KEY,
    full_name VARCHAR(255) NOT NULL,
    mobile VARCHAR(10) NOT NULL,
    purpose VARCHAR(500) NOT NULL,
    room_number VARCHAR(50) NOT NULL,
    visiting_guest_name VARCHAR(255) NOT NULL,
    expected_duration INT NOT NULL COMMENT 'Duration in hours',
    id_document_path VARCHAR(500) NOT NULL,
    status ENUM('Pending', 'Approved', 'Rejected', 'Checked Out') DEFAULT 'Pending',
    entry_time DATETIME NULL,
    exit_time DATETIME NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_status (status),
    INDEX idx_mobile (mobile),
    INDEX idx_created_at (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Insert some sample data for testing (optional)
INSERT INTO visitors (full_name, mobile, purpose, room_number, visiting_guest_name, expected_duration, id_document_path, status) 
VALUES 
('John Doe', '9876543210', 'Business Meeting', '101', 'Alice Smith', 2, 'uploads/sample_id.jpg', 'Pending'),
('Jane Wilson', '9876543211', 'Personal Visit', '205', 'Bob Johnson', 3, 'uploads/sample_id2.jpg', 'Approved');
