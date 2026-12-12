const mysql = require("mysql2/promise");

const demoDb = mysql.createPool({

    host: process.env.DEMO_DB_HOST,

    user: process.env.DEMO_DB_USER,

    password: process.env.DEMO_DB_PASSWORD,

    database: process.env.DEMO_DB_NAME,

    waitForConnections: true,

    connectionLimit: 10,

    queueLimit: 0

});

module.exports = demoDb;