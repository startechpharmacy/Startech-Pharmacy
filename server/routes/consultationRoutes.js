const express = require("express");

const router = express.Router();

const consultationController = require("../controllers/consultationController");

router.get(
    "/",
    consultationController.getConsultations
);

router.get(
    "/:id",
    consultationController.getConsultation
);

router.post(
    "/",
    consultationController.createConsultation
);

router.put(
    "/:id",
    consultationController.updateConsultation
);

router.delete(
    "/:id",
    consultationController.deleteConsultation
);

module.exports = router;