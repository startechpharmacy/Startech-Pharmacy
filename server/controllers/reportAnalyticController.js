const getDatabase = require("../config/databaseSelector");

/*
=====================================
DOCTOR REPORTS ANALYTICS
=====================================
*/

exports.getAnalytics = async (req, res) => {

    try {

        const db = getDatabase(req);

        /*
        ============================
        PATIENTS BY SERVICE
        ============================
        */

        const [services] = await db.query(`

            SELECT
    current_service,
    COUNT(*) AS total
FROM patients
GROUP BY current_service

        `);

        /*
        ============================
        CONSULTATION STATUS
        ============================
        */

        const [consultations] = await db.query(`

          SELECT
    status,
    COUNT(*) AS total
FROM consultations
GROUP BY status

        `);

        /*
        ============================
        HOME VISIT STATUS
        ============================
        */

        const [homeVisits] = await db.query(`

           SELECT
    visit_status AS status,
    COUNT(*) AS total
FROM home_visits
GROUP BY visit_status
        `);

        /*
        ============================
        PRESCRIPTION STATUS
        ============================
        */

        const [prescriptions] = await db.query(`

           SELECT
    status,
    COUNT(*) AS total
FROM prescriptions
GROUP BY status

        `);

        /*
        ============================
        MONTHLY PATIENTS
        ============================
        */

      const [monthlyPatients] = await db.query(`
    SELECT
        DATE_FORMAT(created_at,'%b') AS month,
        COUNT(*) AS total
    FROM patients
    GROUP BY
        YEAR(created_at),
        MONTH(created_at),
        DATE_FORMAT(created_at,'%b')
    ORDER BY
        YEAR(created_at),
        MONTH(created_at)
`);
        /*
        ============================
        WEEKLY ACTIVITIES
        ============================
        */

       const [weekly] = await db.query(`
SELECT
    DAYNAME(dates.day) AS day,

    (
        SELECT COUNT(*)
        FROM appointments a
        WHERE DATE(a.appointment_date)=dates.day
    ) appointments,

    (
        SELECT COUNT(*)
        FROM consultations c
        WHERE DATE(c.created_at)=dates.day
    ) consultations,

    (
        SELECT COUNT(*)
        FROM home_visits h
        WHERE DATE(h.created_at)=dates.day
    ) home_visits

FROM
(
    SELECT CURDATE() day
    UNION SELECT DATE_SUB(CURDATE(),INTERVAL 1 DAY)
    UNION SELECT DATE_SUB(CURDATE(),INTERVAL 2 DAY)
    UNION SELECT DATE_SUB(CURDATE(),INTERVAL 3 DAY)
    UNION SELECT DATE_SUB(CURDATE(),INTERVAL 4 DAY)
    UNION SELECT DATE_SUB(CURDATE(),INTERVAL 5 DAY)
    UNION SELECT DATE_SUB(CURDATE(),INTERVAL 6 DAY)
) dates
ORDER BY dates.day;
`);
        /*
        ============================
        GENDER
        ============================
        */

        const [gender] = await db.query(`

           SELECT
    gender,
    COUNT(*) AS total
FROM patients
GROUP BY gender

        `);

        /*
        ============================
        AGE DISTRIBUTION
        ============================
        */

        const [age] = await db.query(`

           SELECT

CASE

WHEN age BETWEEN 0 AND 12 THEN 'Children'
WHEN age BETWEEN 13 AND 17 THEN 'Teens'
WHEN age BETWEEN 18 AND 59 THEN 'Adults'
ELSE 'Elderly'

END AS age_group,

COUNT(*) AS total

FROM patients

GROUP BY age_group

        `);

        res.json({

            success: true,

            analytics: {

                services,

                consultations,

                homeVisits,

                prescriptions,

                monthlyPatients,

                weekly,

                gender,

                age

            }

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