const express = require("express");

const router = express.Router();

const {

    stockIn,

    stockOut,

    getStockHistory

} = require("../controllers/stockController");

router.get("/history", getStockHistory);

router.put("/in/:id", stockIn);

router.put("/out/:id", stockOut);

module.exports = router;