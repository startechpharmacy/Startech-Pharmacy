const express = require("express");
const multer = require("multer");
const inventoryController = require("../controllers/inventoryController");

const router = express.Router();

const upload = multer({
    dest: "uploads/"
});

router.post(
    "/upload",
    upload.single("file"),
    inventoryController.uploadExcel
);

module.exports = router;