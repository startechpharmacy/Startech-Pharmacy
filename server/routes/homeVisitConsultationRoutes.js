const express = require("express");

const router = express.Router();

const controller = require("../controllers/homeVisitConsultationController");

router.post(
    "/",
    controller.createConsultation
);

router.get(
    "/",
    controller.getConsultations
);

module.exports = router;