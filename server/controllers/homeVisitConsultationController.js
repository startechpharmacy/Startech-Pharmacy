const getDatabase = require("../config/databaseSelector");

/*
=====================================
SAVE CONSULTATION
=====================================
*/

exports.createConsultation = async (req, res) => {

    try {

        const db = getDatabase(req);

        const {

            home_visit_id,
            temperature,
            blood_pressure,
            pulse_rate,
            weight,
            diagnosis,
            treatment,
            prescription,
            laboratory_tests,
            doctor_notes,
            follow_up_date

        } = req.body;

        await db.query(

            `INSERT INTO home_visit_consultations
            (
                home_visit_id,
                temperature,
                blood_pressure,
                pulse_rate,
                weight,
                diagnosis,
                treatment,
                prescription,
                laboratory_tests,
                doctor_notes,
                follow_up_date
            )
            VALUES (?,?,?,?,?,?,?,?,?,?,?)`,

            [

                home_visit_id,
                temperature,
                blood_pressure,
                pulse_rate,
                weight,
                diagnosis,
                treatment,
                prescription,
                laboratory_tests,
                doctor_notes,
                follow_up_date

            ]

        );

        await db.query(

            `UPDATE home_visits
             SET visit_status='Completed'
             WHERE id=?`,

            [home_visit_id]

        );

        res.json({

            success: true,

            message: "Consultation saved successfully."

        });

    }

    catch(err){

        console.log(err);

        res.status(500).json({

            success:false,

            message:err.message

        });

    }

};

/*
=====================================
GET ALL CONSULTATIONS
=====================================
*/

exports.getConsultations = async(req,res)=>{

    try{

        const db=getDatabase(req);

        const [rows]=await db.query(

            `SELECT
                c.*,
                h.patient_name,
                h.doctor_name
            FROM home_visit_consultations c
            JOIN home_visits h
            ON c.home_visit_id=h.id
            ORDER BY c.id DESC`

        );

        res.json({

            success:true,

            consultations:rows

        });

    }

    catch(err){

        res.status(500).json({

            success:false,

            message:err.message

        });

    }

};