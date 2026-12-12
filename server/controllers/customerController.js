const getDatabase = require("../config/databaseSelector");

async function ensureCustomersTable(db) {
    await db.query(`
        CREATE TABLE IF NOT EXISTS customers (
            id INT AUTO_INCREMENT PRIMARY KEY,
            customer_name VARCHAR(255) NOT NULL,
            contact_person VARCHAR(255) DEFAULT NULL,
            phone VARCHAR(50) DEFAULT NULL,
            email VARCHAR(255) DEFAULT NULL,
            address TEXT DEFAULT NULL,
            website_url VARCHAR(255) DEFAULT NULL,
            customer_type VARCHAR(100) DEFAULT 'WHOLESALE',
            credit_terms VARCHAR(100) DEFAULT NULL,
            pages TEXT DEFAULT NULL,
            payment_plan VARCHAR(30) DEFAULT 'FULL',
            deposit_amount DECIMAL(10,2) DEFAULT 0.00,
            monthly_fee DECIMAL(10,2) DEFAULT 2000.00,
            maintenance_fee DECIMAL(10,2) DEFAULT 500.00,
            total_amount DECIMAL(10,2) DEFAULT 15000.00,
            contract_period_months INT DEFAULT 12,
            start_date DATE DEFAULT NULL,
            next_payment_date DATE DEFAULT NULL,
            end_date DATE DEFAULT NULL,
            paid_amount DECIMAL(10,2) DEFAULT 0.00,
            paid_date DATE DEFAULT NULL,
            end_month_pay_date DATE DEFAULT NULL,
            status VARCHAR(30) DEFAULT 'ACTIVE',
            notes TEXT DEFAULT NULL,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4
    `);

    const columnsToAdd = [
        { name: "website_url", ddl: "ALTER TABLE customers ADD COLUMN website_url VARCHAR(255) DEFAULT NULL" },
        { name: "pages", ddl: "ALTER TABLE customers ADD COLUMN pages TEXT DEFAULT NULL" },
        { name: "payment_plan", ddl: "ALTER TABLE customers ADD COLUMN payment_plan VARCHAR(30) DEFAULT 'FULL'" },
        { name: "deposit_amount", ddl: "ALTER TABLE customers ADD COLUMN deposit_amount DECIMAL(10,2) DEFAULT 0.00" },
        { name: "monthly_fee", ddl: "ALTER TABLE customers ADD COLUMN monthly_fee DECIMAL(10,2) DEFAULT 2000.00" },
        { name: "maintenance_fee", ddl: "ALTER TABLE customers ADD COLUMN maintenance_fee DECIMAL(10,2) DEFAULT 500.00" },
        { name: "total_amount", ddl: "ALTER TABLE customers ADD COLUMN total_amount DECIMAL(10,2) DEFAULT 15000.00" },
        { name: "contract_period_months", ddl: "ALTER TABLE customers ADD COLUMN contract_period_months INT DEFAULT 12" },
        { name: "start_date", ddl: "ALTER TABLE customers ADD COLUMN start_date DATE DEFAULT NULL" },
        { name: "next_payment_date", ddl: "ALTER TABLE customers ADD COLUMN next_payment_date DATE DEFAULT NULL" },
        { name: "end_date", ddl: "ALTER TABLE customers ADD COLUMN end_date DATE DEFAULT NULL" },
        { name: "paid_amount", ddl: "ALTER TABLE customers ADD COLUMN paid_amount DECIMAL(10,2) DEFAULT 0.00" },
        { name: "paid_date", ddl: "ALTER TABLE customers ADD COLUMN paid_date DATE DEFAULT NULL" },
        { name: "end_month_pay_date", ddl: "ALTER TABLE customers ADD COLUMN end_month_pay_date DATE DEFAULT NULL" },
        { name: "status", ddl: "ALTER TABLE customers ADD COLUMN status VARCHAR(30) DEFAULT 'ACTIVE'" },
        { name: "notes", ddl: "ALTER TABLE customers ADD COLUMN notes TEXT DEFAULT NULL" }
    ];

    for (const column of columnsToAdd) {
        try {
            await db.query(column.ddl);
        } catch (error) {
            if (!/Duplicate column name|already exists/i.test(error.message)) {
                throw error;
            }
        }
    }
}

function normalizeCustomerRow(row) {
    return {
        ...row,
        pages: row.pages ? String(row.pages).split(",").filter(Boolean) : []
    };
}

async function ensureMpesaMessagesTable(db) {
    await db.query(`
        CREATE TABLE IF NOT EXISTS mpesa_messages (
            id INT AUTO_INCREMENT PRIMARY KEY,
            customer_id INT NOT NULL,
            mpesa_code VARCHAR(255) NOT NULL,
            amount DECIMAL(10,2) DEFAULT NULL,
            note TEXT DEFAULT NULL,
            status VARCHAR(50) DEFAULT 'PENDING',
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (customer_id) REFERENCES customers(id) ON DELETE CASCADE
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4
    `);
}

function calculateNextPaymentDate() {
    const date = new Date();
    date.setMonth(date.getMonth() + 1);
    return date.toISOString().slice(0, 10);
}

exports.getMedicines = async(req,res)=>{

    const db = getDatabase(req);

    const [rows] = await db.query(

        "SELECT * FROM medicines"

    );

    res.json(rows);

};
exports.getCustomers = async (req, res) => {
    if (req.database === "demo") {
        return res.status(403).json({ success: false, message: "Demo accounts cannot access customers." });
    }
    const db = getDatabase(req);
    try {
        await ensureCustomersTable(db);
        const [rows] = await db.query("SELECT * FROM customers ORDER BY customer_name ASC");

        res.json({ success: true, customers: rows.map(normalizeCustomerRow) });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: error.message });
    }
};

exports.createCustomer = async (req, res) => {
    if (req.database === "demo") {
        return res.status(403).json({ success: false, message: "Demo accounts cannot access customers." });
    }
    const db = getDatabase(req);
    try {
        const {
            customer_name,
            contact_person,
            phone,
            email,
            address,
            website_url,
            customer_type,
            credit_terms,
            pages,
            payment_plan,
            deposit_amount,
            monthly_fee,
            maintenance_fee,
            total_amount,
            contract_period_months,
            start_date,
            next_payment_date,
            end_date,
            paid_amount,
            paid_date,
            end_month_pay_date,
            status,
            notes
        } = req.body;

        if (!customer_name || !String(customer_name).trim()) {
            return res.status(400).json({ success: false, message: "Client name is required." });
        }

        await ensureCustomersTable(db);

        const pagesText = Array.isArray(pages)
            ? pages.join(",")
            : (pages ? String(pages) : "");

        const [result] = await db.query(
            `INSERT INTO customers (
                customer_name,
                contact_person,
                phone,
                email,
                address,
                website_url,
                customer_type,
                credit_terms,
                pages,
                payment_plan,
                deposit_amount,
                monthly_fee,
                maintenance_fee,
                total_amount,
                contract_period_months,
                start_date,
                next_payment_date,
                end_date,
                paid_amount,
                paid_date,
                end_month_pay_date,
                status,
                notes
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
            [
                customer_name,
                contact_person || null,
                phone || null,
                email || null,
                address || null,
                website_url || null,
                customer_type || "WHOLESALE",
                credit_terms || null,
                pagesText,
                payment_plan || "FULL",
                Number(deposit_amount || 0),
                Number(monthly_fee || 2000),
                Number(maintenance_fee || 500),
                Number(total_amount || 15000),
                Number(contract_period_months || 12),
                start_date || null,
                next_payment_date || null,
                end_date || null,
                Number(paid_amount || 0),
                paid_date || null,
                end_month_pay_date || null,
                status || "ACTIVE",
                notes || null
            ]
        );

        res.status(201).json({ success: true, message: "Client saved successfully.", customerId: result.insertId });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: error.message });
    }
};

exports.getCustomerNotifications = async (req, res) => {
    if (req.database === "demo") {
        return res.status(403).json({ success: false, message: "Demo accounts cannot access customer notifications." });
    }
    const db = getDatabase(req);
    try {
        await ensureCustomersTable(db);
        await ensureMpesaMessagesTable(db);

        const [[expiredSubscriptions]] = await db.query(
            `SELECT COUNT(*) AS total
             FROM customers
             WHERE payment_plan = 'SUBSCRIPTION'
               AND (status <> 'ACTIVE' OR next_payment_date <= CURDATE())`
        );

        const [mpesaMessages] = await db.query(
            `SELECT id, customer_id, mpesa_code, amount, note, status, created_at
             FROM mpesa_messages
             ORDER BY created_at DESC
             LIMIT 10`
        );

        res.json({
            success: true,
            expiredSubscriptions: expiredSubscriptions.total,
            mpesaMessages
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: error.message });
    }
};

exports.submitMpesaMessage = async (req, res) => {
    if (req.database === "demo") {
        return res.status(403).json({ success: false, message: "Demo accounts cannot submit MPESA payments." });
    }
    const db = getDatabase(req);
    try {
        const { id } = req.params;
        const { mpesa_code, amount, note } = req.body;

        if (!mpesa_code || !mpesa_code.trim()) {
            return res.status(400).json({ success: false, message: "MPESA transaction code is required." });
        }

        await ensureCustomersTable(db);
        await ensureMpesaMessagesTable(db);

        const [customerRows] = await db.query(
            "SELECT id, payment_plan FROM customers WHERE id = ?",
            [id]
        );

        if (customerRows.length === 0) {
            return res.status(404).json({ success: false, message: "Customer not found." });
        }

        const nextPaymentDate = calculateNextPaymentDate();

        await db.query(
            `INSERT INTO mpesa_messages (customer_id, mpesa_code, amount, note)
             VALUES (?, ?, ?, ?)`,
            [id, mpesa_code.trim(), amount ? Number(amount) : null, note || null]
        );

        await db.query(
            `UPDATE customers
             SET status = 'ACTIVE', next_payment_date = ?, end_month_pay_date = ?
             WHERE id = ?`,
            [nextPaymentDate, nextPaymentDate, id]
        );

        res.json({
            success: true,
            message: "Payment forwarded to admin successfully.",
            next_payment_date: nextPaymentDate
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: error.message });
    }
};

exports.updateCustomer = async (req, res) => {
    if (req.database === "demo") {
        return res.status(403).json({ success: false, message: "Demo accounts cannot access customers." });
    }
    const db = getDatabase(req);
    try {
        await ensureCustomersTable(db);
        const { id } = req.params;
        const {
            customer_name,
            contact_person,
            phone,
            email,
            address,
            website_url,
            customer_type,
            credit_terms,
            pages,
            payment_plan,
            deposit_amount,
            monthly_fee,
            maintenance_fee,
            total_amount,
            contract_period_months,
            start_date,
            next_payment_date,
            end_date,
            paid_amount,
            paid_date,
            end_month_pay_date,
            status,
            notes
        } = req.body;

        const pagesText = Array.isArray(pages)
            ? pages.join(",")
            : (pages ? String(pages) : "");

        const [result] = await db.query(
            `UPDATE customers SET
                customer_name=?, contact_person=?, phone=?, email=?, address=?, website_url=?, customer_type=?, credit_terms=?, pages=?, payment_plan=?, deposit_amount=?, monthly_fee=?, maintenance_fee=?, total_amount=?, contract_period_months=?, start_date=?, next_payment_date=?, end_date=?, paid_amount=?, paid_date=?, end_month_pay_date=?, status=?, notes=?
             WHERE id=?`,
            [
                customer_name,
                contact_person || null,
                phone || null,
                email || null,
                address || null,
                website_url || null,
                customer_type || "WHOLESALE",
                credit_terms || null,
                pagesText,
                payment_plan || "FULL",
                Number(deposit_amount || 0),
                Number(monthly_fee || 2000),
                Number(maintenance_fee || 500),
                Number(total_amount || 15000),
                Number(contract_period_months || 12),
                start_date || null,
                next_payment_date || null,
                end_date || null,
                Number(paid_amount || 0),
                paid_date || null,
                end_month_pay_date || null,
                status || "ACTIVE",
                notes || null,
                id
            ]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({ success: false, message: "Client not found." });
        }

        res.json({ success: true, message: "Client updated successfully." });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: error.message });
    }
};

exports.deleteCustomer = async (req, res) => {
    if (req.database === "demo") {
        return res.status(403).json({ success: false, message: "Demo accounts cannot access customers." });
    }
    const db = getDatabase(req);
    try {
        await ensureCustomersTable(db);
        const [result] = await db.query("DELETE FROM customers WHERE id=?", [req.params.id]);

        if (result.affectedRows === 0) {
            return res.status(404).json({ success: false, message: "Client not found." });
        }

        res.json({ success: true, message: "Client deleted successfully." });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: error.message });
    }
};
