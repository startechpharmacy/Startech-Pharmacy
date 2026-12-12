const mysql = require("mysql2/promise");
const cron = require("node-cron");

const demoDb = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: "pharmacy_db_demo"
});

const backupDb = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: "pharmacy_db_demo_backup"
});

async function resetDemoDatabase() {

    try {

        console.log("====================================");
        console.log("Starting Demo Database Reset...");
        console.log("====================================");

        await demoDb.query("SET FOREIGN_KEY_CHECKS=0");

        const tables = [
            "sale_items",
            "sales",
            "stock_history",
            "expenses",
            "medicines",
            "customers",
            "suppliers",
            "categories",
            "user_permissions",
            "users"
        ];

        for (const table of tables) {

            await demoDb.query(`TRUNCATE TABLE ${table}`);

        }

        await demoDb.query("SET FOREIGN_KEY_CHECKS=1");

        for (const table of tables) {

            const [rows] = await backupDb.query(`SELECT * FROM ${table}`);

            if (rows.length > 0) {

                for (const row of rows) {

                    const columns = Object.keys(row);
                    const values = Object.values(row);

                    const placeholders = columns.map(() => "?").join(",");

                    await demoDb.query(

                        `INSERT INTO ${table}
                        (${columns.join(",")})
                        VALUES (${placeholders})`,

                        values

                    );

                }

            }

        }

        console.log("====================================");
        console.log("Demo Database Reset Completed");
        console.log(new Date());
        console.log("====================================");

    }

    catch (err) {

        console.log(err);

    }

}

// Every day at midnight (00:00)
cron.schedule("0 0 * * *", () => {

    resetDemoDatabase();

});

module.exports = resetDemoDatabase;