const express = require("express");

const router = express.Router();

const {
    getUsers,
    register,
    login,
    me,
    deleteUser
} = require("../controllers/authController");

const {
    verifyToken
} = require("../middleware/authMiddleware");

// List users
router.get("/users", getUsers);

// Delete user
router.delete("/users/:id", deleteUser);

// Register user
router.post("/register", register);

// Login
router.post("/login", login);

// Logged-in user profile
router.get("/me", verifyToken, me);

module.exports = router;