const getDatabase = require("../config/databaseSelector");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

exports.getUsers = async (req, res) => {
    const db = getDatabase(req);
    try {
        const [rows] = await db.query(
            "SELECT id, full_name, email, phone, role, status, created_at FROM users ORDER BY full_name ASC"
        );

        res.json({
            success: true,
            users: rows
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({
            success: false,
            message: err.message
        });
    }
};

exports.getMedicines = async(req,res)=>{

    const db = getDatabase(req);

    const [rows] = await db.query(

        "SELECT * FROM medicines"

    );

    res.json(rows);

};
exports.deleteUser = async (req, res) => {
    const db = getDatabase(req);
    try {
        const { id } = req.params;

        await db.query("DELETE FROM user_permissions WHERE user_id = ?", [id]);
        const [result] = await db.query("DELETE FROM users WHERE id = ?", [id]);

        if (result.affectedRows === 0) {
            return res.status(404).json({ success: false, message: "User not found." });
        }

        res.json({ success: true, message: "User deleted successfully." });
    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false, message: err.message });
    }
};

exports.register = async (req, res) => {
    const db = getDatabase(req);
    try {
        const {
            full_name,
            email,
            phone,
            password,
            role
        } = req.body;

        const normalizedRole = ["OWNER", "ADMIN", "PHARMACIST", "CASHIER"].includes(role) ? role : "CASHIER";

        if (!full_name || !email || !password) {
            return res.status(400).json({
                success: false,
                message: "Please fill all required fields."
            });
        }

        const [existing] = await db.query(
            "SELECT id FROM users WHERE email = ?",
            [email]
        );

        if (existing.length > 0) {
            return res.status(400).json({
                success: false,
                message: "Email already exists."
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        await db.query(
            `
            INSERT INTO users
            (
                full_name,
                email,
                phone,
                password,
                role
            )
            VALUES (?,?,?,?,?)
            `,
            [
                full_name,
                email,
                phone,
                hashedPassword,
                normalizedRole
            ]
        );

        res.status(201).json({
            success: true,
            message: "User registered successfully."
        });

    } catch (err) {

        console.error(err);

        res.status(500).json({
            success: false,
            message: err.message
        });

    }
};

exports.login = async (req, res) => {

    try {

        const { email, password } = req.body;

// Select the correct database before login
const reqDatabase = {
    database:
        email === "demo@startechmedia.co.ke"
            ? "demo"
            : "live"
};

const db = getDatabase(reqDatabase);
        const [users] = await db.query(
            "SELECT * FROM users WHERE email = ?",
            [email]
        );

        if (users.length === 0) {

            return res.status(401).json({
                success: false,
                message: "Invalid email or password."
            });

        }

        const user = users[0];

        const match = await bcrypt.compare(
            password,
            user.password
        );

        if (!match) {

            return res.status(401).json({
                success: false,
                message: "Invalid email or password."
            });

        }

       const database =
    email === "demo@startechmedia.co.ke"
        ? "demo"
        : "live";

const token = jwt.sign(
{
    id: user.id,
    role: user.role,
    database
},
process.env.JWT_SECRET,
{
    expiresIn:"7d"
}
);

        res.json({

            success: true,

            token,

            user: {

                id: user.id,

                full_name: user.full_name,

                email: user.email,

                role: user.role,

                database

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

exports.me = async (req, res) => {
    const db = getDatabase(req);

    try {

        const [rows] = await db.query(

            "SELECT id,full_name,email,phone,role,status FROM users WHERE id=?",

            [req.user.id]

        );

        res.json({
            ...rows[0],
            database: req.database
        });

    } catch (err) {

        res.status(500).json({

            success: false,

            message: err.message

        });

    }

};