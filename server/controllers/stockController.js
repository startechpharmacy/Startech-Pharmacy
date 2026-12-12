const getDatabase = require("../config/databaseSelector");

/*
=========================================
STOCK IN
=========================================
*/
exports.getMedicines = async(req,res)=>{

    const db = getDatabase(req);

    const [rows] = await db.query(

        "SELECT * FROM medicines"

    );

    res.json(rows);

};
exports.stockIn = async (req, res) => {
    const db = getDatabase(req);

    try {

        const { id } = req.params;

        const {

            quantity,
            reason

        } = req.body;

        const qty = Number(quantity);

        if (!Number.isFinite(qty) || qty <= 0) {
            return res.status(400).json({
                success: false,
                message: "Quantity must be a positive number."
            });
        }

        await db.query(

            `
            UPDATE medicines
            SET stock_quantity = stock_quantity + ?
            WHERE id = ?
            `,

            [

                qty,

                id

            ]

        );
        try {
            await db.query(

`
INSERT INTO stock_movements
(
medicine_id,
movement_type,
quantity,
reference_no
)
VALUES(?,?,?,?)
`,

[
id,
"PURCHASE",
qty,
reason || `STOCK-IN-${Date.now()}`
]

);
        } catch (historyError) {
            if (!/doesn't exist|not exist|Table/.test(historyError.message)) {
                throw historyError;
            }
        }

        res.json({

            success: true,

            message: "Stock added successfully."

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
STOCK OUT
=========================================
*/

exports.stockOut = async (req, res) => {
    const db = getDatabase(req);

    try {

        const { id } = req.params;

        const {

            quantity,
            reason

        } = req.body;

        const [[medicine]] = await db.query(

            "SELECT stock_quantity FROM medicines WHERE id=?",

            [id]

        );

        if (!medicine) {

            return res.status(404).json({

                success: false,

                message: "Medicine not found."

            });

        }

        const qty = Number(quantity);

        if (!Number.isFinite(qty) || qty <= 0) {
            return res.status(400).json({
                success: false,
                message: "Quantity must be a positive number."
            });
        }

        if (

            qty >

            Number(medicine.stock_quantity)

        ) {

            return res.status(400).json({

                success: false,

                message: "Insufficient stock."

            });

        }

        await db.query(

            `
            UPDATE medicines
            SET stock_quantity = stock_quantity - ?
            WHERE id = ?
            `,

            [

                qty,

                id

            ]

        );
try {
    await db.query(

`
INSERT INTO stock_movements
(
medicine_id,
movement_type,
quantity,
reference_no
)
VALUES(?,?,?,?)
`,

[
id,
"SALE",
qty,
reason || `STOCK-OUT-${Date.now()}`
]

);
} catch (historyError) {
    if (!/doesn't exist|not exist|Table/.test(historyError.message)) {
        throw historyError;
    }
}
        res.json({

            success: true,

            message: "Stock removed successfully."

        });

    } catch (error) {

        console.error(error);

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};
exports.getStockHistory = async (req,res)=>{
    const db = getDatabase(req);

    try{

        const [rows]=await db.query(

        `
        SELECT

            sm.*,

            m.medicine_name

        FROM stock_movements sm

        LEFT JOIN medicines m

        ON sm.medicine_id=m.id

        ORDER BY movement_date DESC

        `

        );

        res.json({

            success:true,

            history:rows

        });

    }

    catch(error){

        res.status(500).json({

            success:false,

            message:error.message

        });

    }

}