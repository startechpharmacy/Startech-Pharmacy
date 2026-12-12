const db = require("../config/db");

async function getOrCreateCategory(name) {

    if (!name) return { id: null, created: false };

    const [rows] = await db.query(
        "SELECT id FROM categories WHERE category_name=?",
        [name]
    );

    if (rows.length > 0) return { id: rows[0].id, created: false };

    const [result] = await db.query(
        "INSERT INTO categories(category_name) VALUES(?)",
        [name]
    );

    return { id: result.insertId, created: true };

}

async function getOrCreateSupplier(name) {

    if (!name) return { id: null, created: false };

    const [rows] = await db.query(
        "SELECT id FROM suppliers WHERE supplier_name=?",
        [name]
    );

    if (rows.length > 0) return { id: rows[0].id, created: false };

    const [result] = await db.query(
        "INSERT INTO suppliers(supplier_name) VALUES(?)",
        [name]
    );

    return { id: result.insertId, created: true };

}

async function medicineExists(barcode, medicineName){

    const [rows] = await db.query(

        `SELECT id,stock_quantity
         FROM medicines
         WHERE barcode=?
         OR medicine_name=?`,

        [barcode,medicineName]

    );

    if(rows.length===0){

        return null;

    }

    return rows[0];

}

module.exports={

    getOrCreateCategory,

    getOrCreateSupplier,

    medicineExists

};