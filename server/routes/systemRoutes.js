const express = require("express");
const router = express.Router();

const resetDemoDatabase = require("../jobs/resetDemoDatabase");

router.post("/reset-demo", async (req, res) => {

    try {

        await resetDemoDatabase();

        res.json({
            success: true,
            message: "Demo database reset successfully."
        });

    } catch (err) {

        res.status(500).json({
            success: false,
            message: err.message
        });

    }

});

module.exports = router;