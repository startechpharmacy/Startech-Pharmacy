const getDatabase = require("../config/databaseSelector");
const { syncPatient } = require("./patientController");

function buildConsultationInsertPayload(existingColumns, payload) {

    const availableColumns = new Set(existingColumns || []);

    const getPayloadValue = (field) => {

        if (payload[field] !== undefined) {
            return payload[field];
        }

        const camelCaseField = field.replace(/_([a-z])/g, (_, char) => char.toUpperCase());

        if (payload[camelCaseField] !== undefined) {
            return payload[camelCaseField];
        }

        const compactField = field.replace(/_/g, "");

        return payload[compactField];

    };

    const orderedFields = [
        "consultation_no",
        "appointment_id",
        "patient_name",
        "phone",
        "age",
        "gender",
        "symptoms",
        "doctor_name",
        "blood_pressure",
        "pulse",
        "temperature",
        "weight",
        "height",
        "diagnosis",
        "treatment_plan",
        "doctor_notes",
        "follow_up_date",
        "consultation_date",
        "status"
    ];

    const columns = [];
    const placeholders = [];
    const values = [];

    orderedFields.forEach((field) => {

        if (!availableColumns.has(field)) {
            return;
        }

        columns.push(field);

        if (field === "consultation_date") {
            placeholders.push("CURDATE()");
            return;
        }

        if (field === "status") {
            placeholders.push("?");
            values.push("Completed");
            return;
        }

        placeholders.push("?");

        const value = getPayloadValue(field);

        values.push(value ?? null);

    });

    const query = `INSERT INTO consultations (${columns.join(", ")}) VALUES (${placeholders.join(", ")})`;

    return { query, values };

}

exports.buildConsultationInsertPayload = buildConsultationInsertPayload;

/*
====================================
GET ALL CONSULTATIONS
====================================
*/

exports.getConsultations = async (req, res) => {

    try {

        const db = getDatabase(req);

        const [rows] = await db.query(

            `SELECT *
             FROM consultations
             ORDER BY id DESC`

        );

        res.json({

            success: true,

            consultations: rows

        });

    } catch (err) {

        console.log(err);

        res.status(500).json({

            success: false,

            message: err.message

        });

    }

};

/*
====================================
GET ONE CONSULTATION
====================================
*/

exports.getConsultation = async (req, res) => {

    try {

        const db = getDatabase(req);

        const [rows] = await db.query(

            "SELECT * FROM consultations WHERE id=?",

            [req.params.id]

        );

        res.json(rows[0]);

    } catch (err) {

        res.status(500).json({

            success: false,

            message: err.message

        });

    }

};

/*
====================================
CREATE CONSULTATION
====================================
*/

exports.createConsultation = async (req, res) => {

    try {

        const db = getDatabase(req);

        const {

            appointment_id,

            patient_name,

            phone,

            age,

            gender,

            symptoms,

            doctor_name,

            blood_pressure,

            pulse,

            temperature,

            weight,

            height,

            diagnosis,

            treatment_plan,

            doctor_notes,

            follow_up_date

        } = req.body;

        const consultationNo =
            "CON-" + Date.now();

        const [columnsResult] = await db.query("SHOW COLUMNS FROM consultations");
        const existingColumns = columnsResult.map((column) => column.Field);

        const { query: insertQuery, values: insertValues } = buildConsultationInsertPayload(existingColumns, {
            consultation_no: consultationNo,
            appointment_id,
            patient_name,
            phone,
            age,
            gender,
            symptoms,
            doctor_name,
            blood_pressure,
            pulse,
            temperature,
            weight,
            height,
            diagnosis,
            treatment_plan,
            doctor_notes,
            follow_up_date,
            consultation_date: null,
            status: "Completed"
        });

        await db.query(insertQuery, insertValues);

        await db.query(

            `UPDATE appointments
             SET status='Completed'
             WHERE id=?`,

            [appointment_id]

        );
await syncPatient(db, {

    full_name: patient_name,
    gender,
    age,
    phone,

    current_service: "Consultation",

    status: "In Progress"

});
        res.json({

            success: true,

            message: "Consultation saved successfully."

        });

    } catch (err) {

        console.log(err);

        res.status(500).json({

            success: false,

            message: err.message

        });

    }

};

/*
====================================
UPDATE
====================================
*/

exports.updateConsultation = async (req, res) => {

    res.json({

        success: true,

        message: "Update consultation (coming next)"

    });

};

/*
====================================
DELETE
====================================
*/

exports.deleteConsultation = async (req, res) => {

    try {

        const db = getDatabase(req);

        await db.query(

            "DELETE FROM consultations WHERE id=?",

            [req.params.id]

        );

        res.json({

            success: true,

            message: "Consultation deleted."

        });

    } catch (err) {

        res.status(500).json({

            success: false,

            message: err.message

        });

    }

};