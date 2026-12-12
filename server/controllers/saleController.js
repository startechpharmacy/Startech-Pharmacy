const getDatabase = require("../config/databaseSelector");

async function ensureSaleTables(db) {
    await db.query(`
        CREATE TABLE IF NOT EXISTS sales (
            id INT AUTO_INCREMENT PRIMARY KEY,
            customer_name VARCHAR(255) DEFAULT NULL,
            phone VARCHAR(50) DEFAULT NULL,
            payment_method VARCHAR(50) DEFAULT 'CASH',
            mpesa_code VARCHAR(100) DEFAULT NULL,
            total_amount DECIMAL(10,2) DEFAULT 0.00,
            notes TEXT DEFAULT NULL,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4
    `);

    await db.query(`
        CREATE TABLE IF NOT EXISTS sale_items (
            id INT AUTO_INCREMENT PRIMARY KEY,
            sale_id INT NOT NULL,
            medicine_id INT NOT NULL,
            quantity INT NOT NULL,
            unit_price DECIMAL(10,2) DEFAULT 0.00,
            subtotal DECIMAL(10,2) DEFAULT 0.00,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4
    `);
}
exports.getMedicines = async(req,res)=>{

    const db = getDatabase(req);

    const [rows] = await db.query(

        "SELECT * FROM medicines"

    );

    res.json(rows);

};
exports.listSales = async (req, res) => {
    const db = getDatabase(req);

    try {
        await ensureSaleTables(db);

        const { date } = req.query;
        let query = `
            SELECT id, customer_name, phone, payment_method, mpesa_code, total_amount, notes, created_at
            FROM sales
        `;
        const params = [];

        if (date) {
            query += ` WHERE DATE(created_at) = ?`;
            params.push(date);
        }

        query += ` ORDER BY created_at DESC`;

        const [sales] = await db.query(query, params);

        res.json({
            success: true,
            sales
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

exports.createSale = async (req, res) => {
    const db = getDatabase(req);

    try {
        const {
            customerName,
            phone,
            paymentMethod,
            mpesaCode,
            items,
            notes,
            totalAmount
        } = req.body;

        if (!Array.isArray(items) || items.length === 0) {
            return res.status(400).json({
                success: false,
                message: "At least one medicine is required."
            });
        }

        await ensureSaleTables(db);

        const connection = await db.getConnection();

        try {
            await connection.beginTransaction();

            const saleResult = await connection.query(
                `
                INSERT INTO sales
                (
                    customer_name,
                    phone,
                    payment_method,
                    mpesa_code,
                    total_amount,
                    notes,
                    created_at
                )
                VALUES (?, ?, ?, ?, ?, ?, NOW())
                `,
                [
                    customerName || "Walk-in Customer",
                    phone || null,
                    paymentMethod || "CASH",
                    mpesaCode || null,
                    Number(totalAmount || 0),
                    notes || null
                ]
            );

            const saleId = saleResult[0].insertId;

            for (const item of items) {
                const qty = Number(item.quantity || 0);
                const unitPrice = Number(item.price || 0);

                if (!item.medicineId || qty <= 0) {
                    continue;
                }

                const [[medicine]] = await connection.query(
                    "SELECT id, stock_quantity FROM medicines WHERE id = ?",
                    [item.medicineId]
                );

                if (!medicine) {
                    throw new Error(`Medicine not found: ${item.medicineId}`);
                }

                if (qty > Number(medicine.stock_quantity)) {
                    throw new Error(`Insufficient stock for ${item.medicineName}`);
                }

                await connection.query(
                    `
                    UPDATE medicines
                    SET stock_quantity = stock_quantity - ?
                    WHERE id = ?
                    `,
                    [qty, item.medicineId]
                );

                await connection.query(
                    `
                    INSERT INTO sale_items
                    (
                        sale_id,
                        medicine_id,
                        quantity,
                        unit_price,
                        subtotal
                    )
                    VALUES (?, ?, ?, ?, ?)
                    `,
                    [saleId, item.medicineId, qty, unitPrice, qty * unitPrice]
                );
            }

            await connection.commit();

            res.status(201).json({
                success: true,
                message: "Sale completed successfully.",
                saleId
            });
        } catch (error) {
            await connection.rollback();
            throw error;
        } finally {
            connection.release();
        }
    } catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};
