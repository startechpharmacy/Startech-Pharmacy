const getDatabase = require("../config/databaseSelector");
const { syncPatient } = require("./patientController");

/*
=============================
GET ALL PRESCRIPTIONS
=============================
*/

exports.getPrescriptions = async (req, res) => {

    try {

        const db = getDatabase(req);

        const [rows] = await db.query(

            `SELECT
                p.*,
                m.medicine_name
            FROM prescriptions p
            JOIN medicines m
                ON p.medicine_id = m.id
            ORDER BY p.id DESC`

        );

        res.json({

            success: true,

            prescriptions: rows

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
=============================
CREATE PRESCRIPTION
=============================
*/

exports.createPrescription = async (req, res) => {

    try {

        const db = getDatabase(req);

       const {

    consultation_id,
    medicine_id,
    dosage,
    route,
    frequency,
    duration,
    unit,
    quantity,
    instructions

} = req.body;

await db.query(

`INSERT INTO prescriptions(

    consultation_id,
    medicine_id,
    dosage,
    route,
    frequency,
    duration,
    unit,
    quantity,
    instructions

)

VALUES(?,?,?,?,?,?,?,?,?)`,

[
    consultation_id,
    medicine_id,
    dosage,
    route,
    frequency,
    duration,
    unit,
    quantity,
    instructions
]

);
        res.json({

            success: true,

            message: "Prescription saved successfully."

        });
await syncPatient(db, {

    full_name: patient_name,
    gender,
    age,
    phone,

    current_service: "Prescription",

    status: "Completed"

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
=============================
DELETE
=============================
*/

exports.deletePrescription = async(req,res)=>{

    try{

        const db=getDatabase(req);

        await db.query(

            "DELETE FROM prescriptions WHERE id=?",

            [req.params.id]

        );

        res.json({

            success:true

        });

    }

    catch(err){

        res.status(500).json({

            success:false,

            message:err.message

        });

    }

};

/*
=============================
DISPENSE
=============================
*/

exports.dispensePrescription=async(req,res)=>{

    try{

        const db=getDatabase(req);

        const [rows]=await db.query(

            "SELECT * FROM prescriptions WHERE id=?",

            [req.params.id]

        );

        if(rows.length===0){

            return res.status(404).json({

                success:false,

                message:"Prescription not found."

            });

        }

        const prescription=rows[0];

        await db.query(

            `UPDATE medicines
             SET stock_quantity =
             stock_quantity - ?
             WHERE id=?`,

            [

                prescription.quantity,

                prescription.medicine_id

            ]

        );

        await db.query(

            `UPDATE prescriptions
             SET status='Dispensed'
             WHERE id=?`,

            [req.params.id]

        );

        res.json({

            success:true,

            message:"Medicine dispensed."

        });

    }

    catch(err){

        res.status(500).json({

            success:false,

            message:err.message

        });

    }

};