const getDatabase = require("../config/databaseSelector");

async function ensureUserPermissionsTable(db) {
    await db.query(`
        CREATE TABLE IF NOT EXISTS user_permissions (
            id INT AUTO_INCREMENT PRIMARY KEY,
            user_id INT NOT NULL,
            pages JSON DEFAULT NULL,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
            UNIQUE KEY unique_user_permissions (user_id)
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4
    `);
}

exports.getUserPermissions = async (req, res) => {
    const db = getDatabase(req);
    try {
        await ensureUserPermissionsTable(db);
        const [rows] = await db.query("SELECT * FROM user_permissions WHERE user_id=?", [req.params.userId]);
        res.json({ success: true, permissions: rows[0] || null });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: error.message });
    }
};
exports.getMedicines = async(req,res)=>{

    const db = getDatabase(req);

    const [rows] = await db.query(

        "SELECT * FROM medicines"

    );

    res.json(rows);

};
exports.saveUserPermissions = async (req, res) => {
    const db = getDatabase(req);
    try {
        await ensureUserPermissionsTable(db);
        const { userId, pages } = req.body;
        const [existing] = await db.query("SELECT id FROM user_permissions WHERE user_id=?", [userId]);

        if (existing.length > 0) {
            await db.query("UPDATE user_permissions SET pages=? WHERE user_id=?", [JSON.stringify(pages || []), userId]);
        } else {
            await db.query("INSERT INTO user_permissions (user_id, pages) VALUES (?, ?)", [userId, JSON.stringify(pages || [])]);
        }

        res.json({ success: true, message: "Permissions saved successfully." });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: error.message });
    }
};
