const getDatabase = require("../config/databaseSelector");

async function ensureSuppliersTable(db) {
    await db.query(`
        CREATE TABLE IF NOT EXISTS suppliers (
            id INT AUTO_INCREMENT PRIMARY KEY,
            supplier_name VARCHAR(255) NOT NULL,
            contact_person VARCHAR(255) DEFAULT NULL,
            phone VARCHAR(50) DEFAULT NULL,
            email VARCHAR(255) DEFAULT NULL,
            address TEXT DEFAULT NULL,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4
    `);

    try {
        await db.query(`ALTER TABLE suppliers ADD COLUMN contact_person VARCHAR(255) DEFAULT NULL`);
    } catch (error) {
        if (!/Duplicate column name|already exists/i.test(error.message)) {
            throw error;
        }
    }
}

/*
=========================================
GET ALL SUPPLIERS
=========================================
*/
exports.getMedicines = async(req,res)=>{

    const db = getDatabase(req);

    const [rows] = await db.query(

        "SELECT * FROM medicines"

    );

    res.json(rows);

};
exports.getSuppliers = async (req, res) => {
    const db = getDatabase(req);

    try {

        await ensureSuppliersTable(db);

        const [rows] = await db.query(
            "SELECT * FROM suppliers ORDER BY supplier_name ASC"
        );

        res.json({
            success: true,
            suppliers: rows
        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};

/*
=========================================
CREATE SUPPLIER
=========================================
*/

exports.createSupplier = async (req, res) => {
    const db = getDatabase(req);

    try {

        const {
            supplier_name,
            contact_person,
            phone,
            email,
            address
        } = req.body;

        if (!supplier_name || !String(supplier_name).trim()) {
            return res.status(400).json({
                success: false,
                message: "Supplier name is required."
            });
        }

        await ensureSuppliersTable(db);

        const [result] = await db.query(
            `INSERT INTO suppliers
            (supplier_name, phone, email, address, contact_person)
            VALUES (?,?,?,?,?)`,
            [
                supplier_name,
                phone,
                email,
                address,
                contact_person
            ]
        );

        res.status(201).json({
            success: true,
            message: "Supplier added successfully.",
            supplierId: result.insertId
        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};

/*
=========================================
UPDATE SUPPLIER
=========================================
*/

exports.updateSupplier = async (req, res) => {
    const db = getDatabase(req);

    try {

        await ensureSuppliersTable(db);

        const { id } = req.params;

        const {
            supplier_name,
            contact_person,
            phone,
            email,
            address
        } = req.body;

        await db.query(
            `UPDATE suppliers
             SET supplier_name=?,
                 contact_person=?,
                 phone=?,
                 email=?,
                 address=?
             WHERE id=?`,
            [
                supplier_name,
                contact_person,
                phone,
                email,
                address,
                id
            ]
        );

        res.json({
            success: true,
            message: "Supplier updated successfully."
        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};

/*
=========================================
DELETE SUPPLIER
=========================================
*/

exports.deleteSupplier = async (req, res) => {
    const db = getDatabase(req);

    try {

        await ensureSuppliersTable(db);

        await db.query(
            "DELETE FROM suppliers WHERE id=?",
            [req.params.id]
        );

        res.json({
            success: true,
            message: "Supplier deleted successfully."
        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};