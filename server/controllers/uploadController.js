const XLSX = require("xlsx");
const getDatabase = require("../config/databaseSelector");
const fs = require("fs");

exports.getMedicines = async(req,res)=>{

    const db = getDatabase(req);

    const [rows] = await db.query(

        "SELECT * FROM medicines"

    );

    res.json(rows);

};
exports.uploadExcel = async (req, res) => {

    try {

        if (!req.file) {

            return res.status(400).json({

                success: false,

                message: "Please upload an Excel file."

            });

        }

        const workbook = XLSX.readFile(req.file.path);

        const sheetName = workbook.SheetNames[0];

        const worksheet = workbook.Sheets[sheetName];

        const rows = XLSX.utils.sheet_to_json(worksheet);

        let inserted = 0;
        let updated = 0;
        let newCategories = 0;
        let newSuppliers = 0;
        let failed = 0;

        for (const row of rows) {

            try {

                //----------------------------------------
                // CATEGORY
                //----------------------------------------

                let categoryId = null;

                if (row["Category"]) {

                    const [category] = await db.query(

                        "SELECT id FROM categories WHERE category_name=?",

                        [row["Category"]]

                    );

                    if (category.length > 0) {

                        categoryId = category[0].id;

                    } else {

                        const [newCategory] = await db.query(

                            "INSERT INTO categories(category_name) VALUES(?)",

                            [row["Category"]]

                        );

                        categoryId = newCategory.insertId;

                        newCategories++;

                    }

                }

                //----------------------------------------
                // SUPPLIER
                //----------------------------------------

                let supplierId = null;

                if (row["Supplier"]) {

                    const [supplier] = await db.query(

                        "SELECT id FROM suppliers WHERE supplier_name=?",

                        [row["Supplier"]]

                    );

                    if (supplier.length > 0) {

                        supplierId = supplier[0].id;

                    } else {

                        const [newSupplier] = await db.query(

                            "INSERT INTO suppliers(supplier_name) VALUES(?)",

                            [row["Supplier"]]

                        );

                        supplierId = newSupplier.insertId;

                        newSuppliers++;

                    }

                }

                //----------------------------------------
                // CHECK BARCODE
                //----------------------------------------

                const [medicine] = await db.query(

                    "SELECT id FROM medicines WHERE barcode=?",

                    [row["Barcode"]]

                );

                if (medicine.length > 0) {

                    //----------------------------------------
                    // UPDATE
                    //----------------------------------------

                    await db.query(

                        `
                        UPDATE medicines
                        SET
                            medicine_name=?,
                            generic_name=?,
                            brand=?,
                            category_id=?,
                            supplier_id=?,
                            buying_price=?,
                            selling_price=?,
                            stock_quantity=?,
                            reorder_level=?,
                            expiry_date=?
                        WHERE barcode=?
                        `,

                        [

                            row["Medicine Name"],

                            row["Generic Name"],

                            row["Brand"],

                            categoryId,

                            supplierId,

                            row["Buying Price"],

                            row["Selling Price"],

                            row["Stock Quantity"],

                            row["Reorder Level"],

                            row["Expiry Date"],

                            row["Barcode"]

                        ]

                    );

                    updated++;

                } else {

                    //----------------------------------------
                    // INSERT
                    //----------------------------------------

                    await db.query(

                        `
                        INSERT INTO medicines
                        (
                            medicine_name,
                            generic_name,
                            brand,
                            barcode,
                            category_id,
                            supplier_id,
                            buying_price,
                            selling_price,
                            stock_quantity,
                            reorder_level,
                            expiry_date
                        )
                        VALUES
                        (?,?,?,?,?,?,?,?,?,?,?)
                        `,

                        [

                            row["Medicine Name"],

                            row["Generic Name"],

                            row["Brand"],

                            row["Barcode"],

                            categoryId,

                            supplierId,

                            row["Buying Price"],

                            row["Selling Price"],

                            row["Stock Quantity"],

                            row["Reorder Level"],

                            row["Expiry Date"]

                        ]

                    );

                    inserted++;

                }

            } catch (err) {

                console.log(err);

                failed++;

            }

        }

        fs.unlinkSync(req.file.path);
console.log({

    inserted,

    updated,

    newCategories,

    newSuppliers,

    failed,

    totalRows: rows.length

});
       res.json({

    success: true,

    message: "Import Completed Successfully",

    inserted,

    updated,

    newCategories,

    newSuppliers,

    failed,

    totalRows: rows.length

});

    } catch (error) {

        console.log(error);

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};
