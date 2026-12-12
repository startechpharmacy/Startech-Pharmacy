const express = require("express");

const router = express.Router();

const {
    dashboardSummary
} = require("../controllers/dashboardController");

const {
    verifyToken
} = require("../middleware/authMiddleware");

// Diagnostic check to help identify undefined imports causing router errors
if (!dashboardSummary || !verifyToken) {
    console.error('dashboardRoutes import check:', {
        dashboardSummary: typeof dashboardSummary,
        verifyToken: typeof verifyToken
    });
}

router.get("/", verifyToken, dashboardSummary);

module.exports = router;