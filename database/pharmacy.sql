ALTER TABLE medicines

ADD COLUMN sku VARCHAR(100) UNIQUE AFTER id,

ADD COLUMN strength VARCHAR(100) AFTER medicine_name,

ADD COLUMN dosage_form VARCHAR(100) AFTER strength,

ADD COLUMN manufacturer VARCHAR(150) AFTER brand,

ADD COLUMN description TEXT AFTER manufacturer,

ADD COLUMN prescription_required BOOLEAN DEFAULT FALSE,

ADD COLUMN image_url VARCHAR(255),

ADD COLUMN barcode VARCHAR(100),

ADD COLUMN location VARCHAR(100),

ADD COLUMN updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
ON UPDATE CURRENT_TIMESTAMP;
CREATE TABLE inventory_batches (

    id INT AUTO_INCREMENT PRIMARY KEY,

    medicine_id INT NOT NULL,

    batch_number VARCHAR(100),

    expiry_date DATE,

    buying_price DECIMAL(12,2),

    selling_price DECIMAL(12,2),

    quantity_received INT,

    quantity_available INT,

    supplier_id INT,

    received_date DATE,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY(medicine_id)
    REFERENCES medicines(id),

    FOREIGN KEY(supplier_id)
    REFERENCES suppliers(id)

);
CREATE TABLE stock_movements (

    id INT AUTO_INCREMENT PRIMARY KEY,

    medicine_id INT,

    batch_id INT,

    movement_type ENUM(
        'PURCHASE',
        'SALE',
        'RETURN',
        'ADJUSTMENT'
    ),

    quantity INT,

    reference_no VARCHAR(100),

    created_by INT,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY(medicine_id)
    REFERENCES medicines(id),

    FOREIGN KEY(batch_id)
    REFERENCES inventory_batches(id),

    FOREIGN KEY(created_by)
    REFERENCES users(id)

);