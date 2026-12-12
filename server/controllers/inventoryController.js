const XLSX = require("xlsx");
const getDatabase = require("../config/databaseSelector");

const {
    getOrCreateCategory,
    getOrCreateSupplier,
    medicineExists
} = require("../services/excelImportService");

function getCellValue(row, aliases) {
    const normalizedRow = {};

    for (const [key, value] of Object.entries(row || {})) {
        normalizedRow[String(key).trim().toLowerCase().replace(/[^a-z0-9]+/g, "")] = value;
    }

    for (const alias of aliases) {
        const normalizedAlias = String(alias).trim().toLowerCase().replace(/[^a-z0-9]+/g, "");

        if (normalizedRow[normalizedAlias] !== undefined) {
            return normalizedRow[normalizedAlias];
        }
    }

    return undefined;
}

function toMySqlDate(value) {
    if (!value) return null;

    if (value instanceof Date) {
        return value.toISOString().slice(0, 10);
    }

    if (typeof value === "number") {
        const date = new Date((value - 25569) * 86400 * 1000);
        return date.toISOString().slice(0, 10);
    }

    if (typeof value === "string") {
        const trimmed = value.trim();

        if (/^\d{4}-\d{2}-\d{2}$/.test(trimmed)) return trimmed;

        if (/^\d+$/.test(trimmed)) {
            const date = new Date((Number(trimmed) - 25569) * 86400 * 1000);
            return date.toISOString().slice(0, 10);
        }

        if (/^\d{1,2}\/\d{1,2}\/\d{4}$/.test(trimmed)) {
            const [day, month, year] = trimmed.split("/");
            return `${year}-${month.padStart(2, "0")}-${day.padStart(2, "0")}`;
        }
    }

    return value;
}
exports.getMedicines = async(req,res)=>{

    const db = getDatabase(req);

    const [rows] = await db.query(

        "SELECT * FROM medicines"

    );

    res.json(rows);

};
exports.uploadExcel = async (req, res) => {

    if (!req.file) {
        return res.status(400).json({
            success: false,
            message: "No Excel file uploaded."
        });
    }

    const connection = await db.getConnection();

    try {

        await connection.beginTransaction();

        const workbook = XLSX.readFile(req.file.path);

        const sheet = workbook.Sheets[workbook.SheetNames[0]];

        const data = XLSX.utils.sheet_to_json(sheet);

        let inserted = 0;
        let updated = 0;
        let newCategories = 0;
        let newSuppliers = 0;
        let failed = 0;

        const errors = [];

        for (const row of data) {

            try {

                const medicineName = getCellValue(row, [
                    "Medicine Name",
                    "MedicineName",
                    "MEDICINE TEMPLATE",
                    "medicine_name",
                    "Medicine"
                ]);

                if (!medicineName || String(medicineName).trim() === "" || /medicine name|generic name|brand|barcode|category|supplier|buying price|selling price|stock quantity|reorder level|expiry date/i.test(String(medicineName))) {
                    continue;
                }

                const categoryName = getCellValue(row, [
                    "Category",
                    "__EMPTY_3",
                    "category"
                ]);
                const categoryResult = await getOrCreateCategory(categoryName);
                const categoryId = categoryResult.id;

                if (categoryResult.created) {
                    newCategories++;
                }

                const supplierName = getCellValue(row, [
                    "Supplier",
                    "__EMPTY_4",
                    "supplier"
                ]);
                const supplierResult = await getOrCreateSupplier(supplierName);
                const supplierId = supplierResult.id;

                if (supplierResult.created) {
                    newSuppliers++;
                }

                const barcode = getCellValue(row, [
                    "Barcode",
                    "__EMPTY_2",
                    "barcode"
                ]);
                const medicine = await medicineExists(barcode, medicineName);

                let medicineId;

                const quantity = Number(
                    getCellValue(row, [
                        "Stock Quantity",
                        "Quantity",
                        "__EMPTY_7",
                        "stock_quantity",
                        "quantity"
                    ]) ?? 0
                );

                if (medicine) {

                    medicineId = medicine.id;

                    await connection.query(
                        `
                        UPDATE medicines
                        SET
                            stock_quantity = stock_quantity + ?,
                            buying_price = ?,
                            selling_price = ?,
                            expiry_date = ?,
                            reorder_level = ?,
                            category_id = ?,
                            supplier_id = ?
                        WHERE id = ?
                        `,
                        [
                            quantity,
                            Number(getCellValue(row, ["Buying Price", "__EMPTY_5", "buying_price"]) || 0),
                            Number(getCellValue(row, ["Selling Price", "__EMPTY_6", "selling_price"]) || 0),
                            toMySqlDate(getCellValue(row, ["Expiry Date", "__EMPTY_9", "expiry_date"])) || null,
                            Number(getCellValue(row, ["Reorder Level", "__EMPTY_8", "reorder_level"]) || 10),
                            categoryId,
                            supplierId,
                            medicineId
                        ]
                    );

                    updated++;

                } else {

                    const [result] = await connection.query(
                        `
                        INSERT INTO medicines
                        (
                            medicine_name,
                            generic_name,
                            category_id,
                            supplier_id,
                            barcode,
                            buying_price,
                            selling_price,
                            stock_quantity,
                            reorder_level,
                            expiry_date
                        )
                        VALUES
                        (?,?,?,?,?,?,?,?,?,?)
                        `,
                        [
                            medicineName,
                            getCellValue(row, ["Generic Name", "GenericName", "__EMPTY", "generic_name", "Generic"]) || "",
                            categoryId,
                            supplierId,
                            barcode || "",
                            Number(getCellValue(row, ["Buying Price", "__EMPTY_5", "buying_price"]) || 0),
                            Number(getCellValue(row, ["Selling Price", "__EMPTY_6", "selling_price"]) || 0),
                            quantity,
                            Number(getCellValue(row, ["Reorder Level", "__EMPTY_8", "reorder_level"]) || 10),
                            toMySqlDate(getCellValue(row, ["Expiry Date", "__EMPTY_9", "expiry_date"])) || null
                        ]
                    );

                    medicineId = result.insertId;

                    inserted++;

                }

                // Create inventory batch if the table exists
                try {
                    const [batch] = await connection.query(
                        `
                        INSERT INTO inventory_batches
                        (
                            medicine_id,
                            batch_number,
                            expiry_date,
                            buying_price,
                            selling_price,
                            quantity_received,
                            quantity_available,
                            supplier_id,
                            received_date
                        )
                        VALUES
                        (?,?,?,?,?,?,?,?,CURDATE())
                        `,
                        [
                            medicineId,
                            getCellValue(row, ["Batch Number", "batch_number"]) || "",
                            toMySqlDate(getCellValue(row, ["Expiry Date", "__EMPTY_9", "expiry_date"])) || null,
                            Number(getCellValue(row, ["Buying Price", "__EMPTY_5", "buying_price"]) || 0),
                            Number(getCellValue(row, ["Selling Price", "__EMPTY_6", "selling_price"]) || 0),
                            quantity,
                            quantity,
                            supplierId
                        ]
                    );

                    await connection.query(
                        `
                        INSERT INTO stock_movements
                        (
                            medicine_id,
                            batch_id,
                            movement_type,
                            quantity,
                            reference_no
                        )
                        VALUES
                        (?,?,?,?,?)
                        `,
                        [
                            medicineId,
                            batch.insertId,
                            "PURCHASE",
                            quantity,
                            "IMPORT-" + Date.now() + "-" + medicineId
                        ]
                    );
                } catch (batchError) {
                    if (!/doesn't exist|not exist|Table/.test(batchError.message)) {
                        throw batchError;
                    }
                }

            } catch (err) {

                failed++;

                errors.push({
                    medicine: row["Medicine Name"] || "",
                    error: err.message
                });

            }

        }

        await connection.commit();

        const summary = {
            inserted,
            updated,
            newCategories,
            newSuppliers,
            failed,
            totalRows: data.length
        };

        return res.status(200).json({

            success: true,
            message: "Import Completed Successfully",
            ...summary,
            summary,
            errors

        });

    } catch (error) {

        await connection.rollback();

        console.error(error);

        return res.status(500).json({

            success: false,

            message: error.message

        });

    } finally {

        connection.release();

    }

};