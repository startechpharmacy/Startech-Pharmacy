const getDatabase = require("../config/databaseSelector");

/*
=========================================
GET ALL MEDICINES
=========================================
*/
exports.getMedicines = async(req,res)=>{

    const db = getDatabase(req);

    const [rows] = await db.query(

        "SELECT * FROM medicines"

    );

    res.json(rows);

};
exports.getMedicines = async (req, res) => {
    const db = getDatabase(req);
    try {

        const search = req.query.search || "";

        const [rows] = await db.query(
            `
            SELECT
                m.*,
                c.category_name,
                s.supplier_name
            FROM medicines m

            LEFT JOIN categories c
                ON m.category_id = c.id

            LEFT JOIN suppliers s
                ON m.supplier_id = s.id

            WHERE
                m.medicine_name LIKE ?
                OR m.generic_name LIKE ?
                OR m.barcode LIKE ?

            ORDER BY m.medicine_name ASC
            `,
            [
                `%${search}%`,
                `%${search}%`,
                `%${search}%`
            ]
        );

        res.status(200).json({
            success: true,
            total: rows.length,
            medicines: rows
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
CREATE MEDICINE
=========================================
*/

exports.createMedicine = async (req, res) => {

    try {
        const db = getDatabase(req);

        const {

            medicine_name,
            generic_name,
            brand,
            formulation,
            strength,
            barcode,
            category_id,
            supplier_id,
            buying_price,
            selling_price,
            stock_quantity,
            reorder_level,
            expiry_date

        } = req.body;

        const normalizedCategoryId =
            category_id ? Number(category_id) : null;

        const normalizedSupplierId =
            supplier_id ? Number(supplier_id) : null;

        const normalizedBuyingPrice =
            buying_price ? Number(buying_price) : 0;

        const normalizedSellingPrice =
            selling_price ? Number(selling_price) : 0;

        const normalizedStockQuantity =
            stock_quantity ? Number(stock_quantity) : 0;

        const normalizedReorderLevel =
            reorder_level ? Number(reorder_level) : 0;

        const normalizedExpiryDate =
            expiry_date || null;

        await db.query(

            `
            INSERT INTO medicines
            (
                category_id,
                supplier_id,
                medicine_name,
                generic_name,
                brand,
                formulation,
                strength,
                barcode,
                buying_price,
                selling_price,
                stock_quantity,
                reorder_level,
                expiry_date
            )
            VALUES
            (?,?,?,?,?,?,?,?,?,?,?,?,?)
            `,

            [

                normalizedCategoryId,
                normalizedSupplierId,
                medicine_name,
                generic_name,
                brand,
                formulation,
                strength,
                barcode,
                normalizedBuyingPrice,
                normalizedSellingPrice,
                normalizedStockQuantity,
                normalizedReorderLevel,
                normalizedExpiryDate

            ]

        );

        res.status(201).json({

            success: true,
            message: "Medicine added successfully."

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
GET ONE MEDICINE
=========================================
*/
exports.getMedicineById = async (req, res) => {
    const db = getDatabase(req);

    try {

        const { id } = req.params;

        const [rows] = await db.query(
            `
            SELECT
                m.*,
                c.category_name,
                s.supplier_name
            FROM medicines m

            LEFT JOIN categories c
                ON m.category_id = c.id

            LEFT JOIN suppliers s
                ON m.supplier_id = s.id

            WHERE m.id=?
            `,
            [id]
        );

        if (rows.length === 0) {

            return res.status(404).json({

                success: false,

                message: "Medicine not found."

            });

        }

        res.json({

            success: true,

            medicine: rows[0]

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
UPDATE MEDICINE
=========================================
*/

exports.updateMedicine = async (req, res) => {
    const db = getDatabase(req);

    try {

        const { id } = req.params;

        const {

            category_id,
            supplier_id,
            medicine_name,
            generic_name,
            brand,
            formulation,
            strength,
            barcode,
            buying_price,
            selling_price,
            stock_quantity,
            reorder_level,
            expiry_date

        } = req.body;

        const normalizedCategoryId =
            category_id ? Number(category_id) : null;

        const normalizedSupplierId =
            supplier_id ? Number(supplier_id) : null;

        const normalizedBuyingPrice =
            buying_price ? Number(buying_price) : 0;

        const normalizedSellingPrice =
            selling_price ? Number(selling_price) : 0;

        const normalizedStockQuantity =
            stock_quantity ? Number(stock_quantity) : 0;

        const normalizedReorderLevel =
            reorder_level ? Number(reorder_level) : 0;

        const normalizedExpiryDate =
            expiry_date || null;

        const [result] = await db.query(

            `
            UPDATE medicines
            SET

                category_id=?,
                supplier_id=?,
                medicine_name=?,
                generic_name=?,
                brand=?,
                formulation=?,
                strength=?,
                barcode=?,
                buying_price=?,
                selling_price=?,
                stock_quantity=?,
                reorder_level=?,
                expiry_date=?

            WHERE id=?
            `,

            [

                normalizedCategoryId,
                normalizedSupplierId,
                medicine_name,
                generic_name,
                brand,
                formulation,
                strength,
                barcode,
                normalizedBuyingPrice,
                normalizedSellingPrice,
                normalizedStockQuantity,
                normalizedReorderLevel,
                normalizedExpiryDate,
                id

            ]

        );

        if (result.affectedRows === 0) {

            return res.status(404).json({

                success: false,
                message: "Medicine not found."

            });

        }

        res.json({

            success: true,
            message: "Medicine updated successfully."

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
DELETE MEDICINE
=========================================
*/

exports.deleteMedicine = async (req, res) => {
    const db = getDatabase(req);

    try {

        const { id } = req.params;

        const [result] = await db.query(

            "DELETE FROM medicines WHERE id=?",

            [id]

        );

        if (result.affectedRows === 0) {

            return res.status(404).json({

                success: false,
                message: "Medicine not found."

            });

        }

        res.json({

            success: true,
            message: "Medicine deleted successfully."

        });

    } catch (error) {

        console.error(error);

        res.status(500).json({

            success: false,
            message: error.message

        });

    }

};