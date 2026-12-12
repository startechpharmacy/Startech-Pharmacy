const express = require("express");

const router = express.Router();

const appointmentController =
require("../controllers/appointmentController");

/*
=========================================
GET ALL
=========================================
*/

router.get(

    "/",

    appointmentController.getAppointments

);

/*
=========================================
SAVE
=========================================
*/
router.get(

    "/:id",

    appointmentController.getAppointment

);
router.post(

    "/",

    appointmentController.createAppointment

);

module.exports = router;