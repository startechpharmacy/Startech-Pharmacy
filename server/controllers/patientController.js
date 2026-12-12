const getDatabase = require("../config/databaseSelector");
const { syncPatient } = require("./patientController");

/*
=====================================
GET ALL PATIENTS
=====================================
*/

exports.getPatients = async (req, res) => {
    try {

        const db = getDatabase(req);

        const [patients] = await db.query(`
            SELECT *
            FROM patients
            ORDER BY updated_at DESC
        `);

        res.json({
            success: true,
            patients
        });

    } catch (err) {

        console.error(err);

        res.status(500).json({
            success: false,
            message: err.message
        });

    }
};


/*
=====================================
GET SINGLE PATIENT
=====================================
*/

exports.getPatient = async (req, res) => {

    try {

        const db = getDatabase(req);

        const [rows] = await db.query(
            "SELECT * FROM patients WHERE id=?",
            [req.params.id]
        );

        if (rows.length === 0) {

            return res.status(404).json({
                success: false,
                message: "Patient not found."
            });

        }

        res.json({
            success: true,
            patient: rows[0]
        });

    } catch (err) {

        console.error(err);

        res.status(500).json({
            success: false,
            message: err.message
        });

    }

};


/*
=====================================
CREATE PATIENT
=====================================
*/

exports.createPatient = async (req, res) => {

    try {

        const db = getDatabase(req);

        const {

            patient_number,
            full_name,
            gender,
            age,
            date_of_birth,
            phone,
            email,
            national_id,
            address,
            next_of_kin,
            next_of_kin_phone,
            blood_group,
            allergies,
            medical_history,
            current_service,
            status

        } = req.body;

        await db.query(

            `INSERT INTO patients(

                patient_number,
                full_name,
                gender,
                age,
                date_of_birth,
                phone,
                email,
                national_id,
                address,
                next_of_kin,
                next_of_kin_phone,
                blood_group,
                allergies,
                medical_history,
                current_service,
                status

            )

            VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)`,

            [

                patient_number,
                full_name,
                gender,
                age,
                date_of_birth,
                phone,
                email,
                national_id,
                address,
                next_of_kin,
                next_of_kin_phone,
                blood_group,
                allergies,
                medical_history,
                current_service,
                status

            ]

        );

        res.json({

            success: true,
            message: "Patient registered successfully."

        });

    } catch (err) {

        console.error(err);

        res.status(500).json({

            success: false,
            message: err.message

        });

    }

};


/*
=====================================
UPDATE PATIENT
=====================================
*/

exports.updatePatient = async (req, res) => {

    try {

        const db = getDatabase(req);

        await db.query(

            `UPDATE patients SET

                full_name=?,
                gender=?,
                age=?,
                date_of_birth=?,
                phone=?,
                email=?,
                national_id=?,
                address=?,
                next_of_kin=?,
                next_of_kin_phone=?,
                blood_group=?,
                allergies=?,
                medical_history=?,
                current_service=?,
                status=?

            WHERE id=?`,

            [

                req.body.full_name,
                req.body.gender,
                req.body.age,
                req.body.date_of_birth,
                req.body.phone,
                req.body.email,
                req.body.national_id,
                req.body.address,
                req.body.next_of_kin,
                req.body.next_of_kin_phone,
                req.body.blood_group,
                req.body.allergies,
                req.body.medical_history,
                req.body.current_service,
                req.body.status,
                req.params.id

            ]

        );

        res.json({

            success: true,
            message: "Patient updated successfully."

        });

    } catch (err) {

        console.error(err);

        res.status(500).json({

            success: false,
            message: err.message

        });

    }

};


/*
=====================================
DELETE PATIENT
=====================================
*/

exports.deletePatient = async (req, res) => {

    try {

        const db = getDatabase(req);

        await db.query(
            "DELETE FROM patients WHERE id=?",
            [req.params.id]
        );

        res.json({

            success: true,
            message: "Patient deleted successfully."

        });

    } catch (err) {

        console.error(err);

        res.status(500).json({

            success: false,
            message: err.message

        });

    }

};
/*
=====================================
AUTO REGISTER / UPDATE PATIENT
=====================================
*/

exports.syncPatient = async (db, patient) => {

    const {

        full_name,
        gender,
        age,
        phone,
        current_service,
        status

    } = patient;

    const [existing] = await db.query(

        "SELECT id FROM patients WHERE phone=?",

        [phone]

    );

    if (existing.length > 0) {

        await db.query(

            `UPDATE patients

             SET
                full_name=?,
                gender=?,
                age=?,
                current_service=?,
                status=?,
                updated_at=NOW()

             WHERE phone=?`,

            [

                full_name,
                gender,
                age,
                current_service,
                status,
                phone

            ]

        );

    } else {

        const patientNumber =
            "PAT-" + Date.now();

        await db.query(

            `INSERT INTO patients(

                patient_number,
                full_name,
                gender,
                age,
                phone,
                current_service,
                status

            )

            VALUES(?,?,?,?,?,?,?)`,

            [

                patientNumber,
                full_name,
                gender,
                age,
                phone,
                current_service,
                status

            ]

        );

    }

};