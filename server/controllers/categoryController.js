const getDatabase = require("../config/databaseSelector");

exports.getMedicines = async(req,res)=>{

    const db = getDatabase(req);

    const [rows] = await db.query(

        "SELECT * FROM medicines"

    );

    res.json(rows);

};
exports.getCategories = async (req, res) => {
    const db = getDatabase(req);

    try {

        const [rows] = await db.query(`
            SELECT
                id,
                category_name,
                description
            FROM categories
            ORDER BY category_name ASC
        `);

        res.json(rows);

    } catch (err) {

        console.error(err);

        res.status(500).json({
            success: false,
            message: err.message
        });

    }

};