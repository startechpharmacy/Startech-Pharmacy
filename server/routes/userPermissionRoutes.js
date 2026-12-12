const express = require("express");
const router = express.Router();
const { getUserPermissions, saveUserPermissions } = require("../controllers/userPermissionController");

router.get("/:userId", getUserPermissions);
router.post("/", saveUserPermissions);

module.exports = router;