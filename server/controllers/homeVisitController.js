const getDatabase = require("../config/databaseSelector");
const { syncPatient } = require("./patientController");

/*
=====================================
GET ALL HOME VISITS
=====================================
*/

exports.getHomeVisits = async (req, res) => {

    try {

        const db = getDatabase(req);

        const [rows] = await db.query(

            `SELECT *
             FROM home_visits
             ORDER BY id DESC`

        );

        res.json({

            success: true,

            visits: rows

        });

    }

    catch (err) {

        console.log(err);

        res.status(500).json({

            success: false,

            message: err.message

        });

    }

};

/*
=====================================
GET SINGLE HOME VISIT
=====================================
*/

exports.getHomeVisit = async (req, res) => {

    try {

        const db = getDatabase(req);

        const [rows] = await db.query(

            "SELECT * FROM home_visits WHERE id=?",

            [req.params.id]

        );

        if(rows.length===0){

            return res.status(404).json({

                success:false,

                message:"Home visit not found."

            });

        }

        res.json(rows[0]);

    }

    catch(err){

        res.status(500).json({

            success:false,

            message:err.message

        });

    }

};

/*
=====================================
CREATE HOME VISIT
=====================================
*/

exports.createHomeVisit = async (req,res)=>{

    try{

        const db=getDatabase(req);

        const{

            patient_name,
            phone,
            email,
            gender,
            age,
            address,
            location_description,
            doctor_name,
            visit_date,
            visit_time,
            symptoms,
            consultation_fee,
            transport_fee,
            total_fee,
            payment_status

        }=req.body;

        const visitNo="HV-"+Date.now();

        await db.query(

            `INSERT INTO home_visits
            (
                visit_no,
                patient_name,
                phone,
                email,
                gender,
                age,
                address,
                location_description,
                doctor_name,
                visit_date,
                visit_time,
                symptoms,
                consultation_fee,
                transport_fee,
                total_fee,
                payment_status,
                visit_status
            )
            VALUES
            (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)`,

            [

                visitNo,
                patient_name,
                phone,
                email,
                gender,
                age,
                address,
                location_description,
                doctor_name,
                visit_date,
                visit_time,
                symptoms,
                consultation_fee,
                transport_fee,
                total_fee,
                payment_status,
                "Scheduled"

            ]

        );
await syncPatient(db, {

    full_name: patient_name,
    gender,
    age,
    phone,

    current_service: "Home Visit",

    status: "Waiting"

});
        res.json({

            success:true,

            message:"Home visit scheduled successfully."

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
UPDATE STATUS
=====================================
*/

exports.updateStatus=async(req,res)=>{

    try{

        const db=getDatabase(req);

        await db.query(

            `UPDATE home_visits
             SET visit_status=?
             WHERE id=?`,

            [

                req.body.visit_status,

                req.params.id

            ]

        );

        res.json({

            success:true,

            message:"Status updated."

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
=====================================
DELETE
=====================================
*/

exports.deleteHomeVisit=async(req,res)=>{

    try{

        const db=getDatabase(req);

        await db.query(

            "DELETE FROM home_visits WHERE id=?",

            [req.params.id]

        );

        res.json({

            success:true,

            message:"Home visit deleted."

        });

    }

    catch(err){

        res.status(500).json({

            success:false,

            message:err.message

        });

    }

};


exports.updateHomeVisit = async (req, res) => {

    try {

        const db = getDatabase(req);

        const {

            patient_name,
            phone,
            email,
            gender,
            age,
            address,
            location_description,
            doctor_name,
            visit_date,
            visit_time,
            symptoms,
            consultation_fee,
            transport_fee,
            total_fee,
            payment_status,
            visit_status

        } = req.body;

        await db.query(

            `UPDATE home_visits SET

                patient_name=?,
                phone=?,
                email=?,
                gender=?,
                age=?,
                address=?,
                location_description=?,
                doctor_name=?,
                visit_date=?,
                visit_time=?,
                symptoms=?,
                consultation_fee=?,
                transport_fee=?,
                total_fee=?,
                payment_status=?,
                visit_status=?

             WHERE id=?`,

            [

                patient_name,
                phone,
                email,
                gender,
                age,
                address,
                location_description,
                doctor_name,
                visit_date,
                visit_time,
                symptoms,
                consultation_fee,
                transport_fee,
                total_fee,
                payment_status,
                visit_status,
                req.params.id

            ]

        );

        res.json({

            success: true,
            message: "Home visit updated successfully."

        });

    }

    catch (err) {

        console.log(err);

        res.status(500).json({

            success: false,
            message: err.message

        });

    }

};