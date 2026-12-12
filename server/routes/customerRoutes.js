const express = require("express");
const router = express.Router();
const { getCustomers, createCustomer, updateCustomer, deleteCustomer, getCustomerNotifications, submitMpesaMessage } = require("../controllers/customerController");
const { verifyToken } = require("../middleware/authMiddleware");

router.get("/", verifyToken, getCustomers);
router.get("/notifications", verifyToken, getCustomerNotifications);
router.post("/:id/mpesa", verifyToken, submitMpesaMessage);
router.post("/", verifyToken, createCustomer);
router.put("/:id", verifyToken, updateCustomer);
router.delete("/:id", verifyToken, deleteCustomer);

module.exports = router;