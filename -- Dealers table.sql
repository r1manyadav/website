-- Dealers table
CREATE TABLE dealers (
    dealer_id INT PRIMARY KEY AUTO_INCREMENT,
    email VARCHAR(255) UNIQUE NOT NULL,
    business_name VARCHAR(255) NOT NULL,
    owner_name VARCHAR(255) NOT NULL,
    status ENUM('pending', 'approved', 'rejected', 'suspended'),
    registration_date TIMESTAMP,
    approval_date TIMESTAMP NULL,
    approved_by INT NULL,
    tax_id VARCHAR(50),
    bank_account VARCHAR(20),
    FOREIGN KEY (approved_by) REFERENCES admins(admin_id)
);

-- Admin actions log
CREATE TABLE admin_actions (
    action_id INT PRIMARY KEY AUTO_INCREMENT,
    admin_id INT NOT NULL,
    dealer_id INT NOT NULL,
    action_type ENUM('approved', 'rejected'),
    notes TEXT,
    action_date TIMESTAMP,
    FOREIGN KEY (admin_id) REFERENCES admins(admin_id),
    FOREIGN KEY (dealer_id) REFERENCES dealers(dealer_id)
);