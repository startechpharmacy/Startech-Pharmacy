const express = require("express");
const router = express.Router();
const { createSale, listSales } = require("../controllers/saleController");

router.get("/", listSales);
router.post("/", createSale);

module.exports = router;