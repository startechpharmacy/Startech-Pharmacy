const getDatabase = require("../config/databaseSelector");
const { syncPatient } = require("./patientController");

/*
=========================================
GET ALL APPOINTMENTS
=========================================
*/

exports.getAppointments = async (req, res) => {

    try {

        const db = getDatabase(req);

        const [rows] = await db.query(

            `
            SELECT *
            FROM appointments
            ORDER BY appointment_date DESC,
                     appointment_time DESC
            `

        );

        res.json({

            success: true,

            total: rows.length,

            appointments: rows

        });

    } catch (err) {

        console.log(err);

        res.status(500).json({

            success: false,

            message: err.message

        });

    }

};
exports.getAppointment = async (req, res) => {

    try {

        const db = getDatabase(req);

        const [rows] = await db.query(

            `
            SELECT *
            FROM appointments
            WHERE id = ?
            `,

            [req.params.id]

        );

        if (rows.length === 0) {

            return res.status(404).json({

                success: false,

                message: "Appointment not found."

            });

        }

        res.json(rows[0]);

    } catch (err) {

        console.log(err);

        res.status(500).json({

            success: false,

            message: err.message

        });

    }

};
/*
=========================================
CREATE APPOINTMENT
=========================================
*/

exports.createAppointment = async (req, res) => {

    try {

        const db = getDatabase(req);

        const {

            patient_name,
            phone,
            email,
            gender,
            age,
            service_type,
            doctor_id,
            appointment_date,
            appointment_time,
            symptoms,
            consultation_fee,
            payment_status

        } = req.body;

        const appointmentNo = "APT-" + Date.now();

        const [result] = await db.query(

            `INSERT INTO appointments
            (
                appointment_no,
                patient_name,
                phone,
                email,
                gender,
                age,
                service_type,
                doctor_id,
                appointment_date,
                appointment_time,
                symptoms,
                consultation_fee,
                payment_status,
                status
            )
            VALUES
            (?,?,?,?,?,?,?,?,?,?,?,?,?,'Waiting')`,

            [

                appointmentNo,
                patient_name,
                phone,
                email,
                gender,
                age,
                service_type,
                doctor_id || null,
                appointment_date,
                appointment_time,
                symptoms,
                consultation_fee || 0,
                payment_status

            ]

        );

        await syncPatient(db, {

            full_name: patient_name,
            gender,
            age,
            phone,
            current_service: "Appointment",
            status: "Waiting"

        });

        return res.status(201).json({

            success: true,
            message: "Appointment created successfully.",
            appointment_id: result.insertId,
            appointment_no: appointmentNo

        });

    } catch (err) {

        console.log(err);

        return res.status(500).json({

            success: false,
            message: err.message

        });

    }

};