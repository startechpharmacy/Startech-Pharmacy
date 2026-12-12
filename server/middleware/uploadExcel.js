const multer = require("multer");
const path = require("path");

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, "uploads/excel");
    },

    filename: (req, file, cb) => {
        const uniqueName = Date.now() + path.extname(file.originalname);
        cb(null, uniqueName);
    }
});

const fileFilter = (req, file, cb) => {

    const allowed = [
        ".xlsx",
        ".xls"
    ];

    const extension = path.extname(file.originalname).toLowerCase();

    if (allowed.includes(extension)) {

        cb(null, true);

    } else {

        cb(new Error("Only Excel files are allowed"));

    }

};

module.exports = multer({

    storage,

    fileFilter

});