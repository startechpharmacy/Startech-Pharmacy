const getDatabase = require("../config/databaseSelector");

/*
=====================================
GET ALL EXPENSES
=====================================
*/
exports.getMedicines = async(req,res)=>{

    const db = getDatabase(req);

    const [rows] = await db.query(

        "SELECT * FROM medicines"

    );

    res.json(rows);

};
exports.getExpenses = async (req, res) => {
    const db = getDatabase(req);

    try {

        const from = req.query.from;
        const to = req.query.to;

        let sql = `
            SELECT *
            FROM expenses
        `;

        let values = [];

        if (from && to) {

            sql += `
                WHERE expense_date
                BETWEEN ? AND ?
            `;

            values.push(from, to);

        }

        sql += `
            ORDER BY created_at DESC
        `;

        const [rows] = await db.query(sql, values);

        res.json({

            success: true,

            expenses: rows

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};

/*
=====================================
ADD EXPENSE
=====================================
*/

exports.createExpense = async (req, res) => {
    const db = getDatabase(req);

    try {

        const {

            title,
            category,
            amount,
            description,
            expense_date

        } = req.body;

        await db.query(

            `
            INSERT INTO expenses
            (
                title,
                category,
                amount,
                description,
                expense_date
            )
            VALUES
            (?,?,?,?,?)
            `,

            [

                title,
                category,
                amount,
                description,
                expense_date

            ]

        );

        res.json({

            success: true,

            message: "Expense added successfully."

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};