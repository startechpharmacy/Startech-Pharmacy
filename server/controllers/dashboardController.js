const getDatabase = require("../config/databaseSelector");
exports.getMedicines = async(req,res)=>{

    const db = getDatabase(req);

    const [rows] = await db.query(

        "SELECT * FROM medicines"

    );

    res.json(rows);

};
exports.dashboardSummary = async (req, res) => {
    const db = getDatabase(req);
    try {

        const [[medicineCount]] = await db.query(
            "SELECT COUNT(*) AS total FROM medicines"
        );

        const [[userCount]] = await db.query(
            "SELECT COUNT(*) AS total FROM users"
        );

        const [[lowStock]] = await db.query(`
            SELECT COUNT(*) AS total
            FROM medicines
            WHERE stock_quantity <= reorder_level
        `);

        const [[expired]] = await db.query(`
            SELECT COUNT(*) AS total
            FROM medicines
            WHERE expiry_date <= CURDATE()
        `);

        res.json({
            success: true,
            data: {
                medicines: medicineCount.total,
                users: userCount.total,
                lowStock: lowStock.total,
                expired: expired.total
            }
        });

    } catch (err) {

        console.error(err);

        res.status(500).json({
            success: false,
            message: err.message
        });

    }
};