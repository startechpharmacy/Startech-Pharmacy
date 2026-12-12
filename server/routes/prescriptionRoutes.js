const express = require("express");

const router = express.Router();

const controller = require("../controllers/prescriptionController");

router.get(
    "/",
    controller.getPrescriptions
);

router.post(
    "/",
    controller.createPrescription
);

router.put(
    "/:id/dispense",
    controller.dispensePrescription
);

router.delete(
    "/:id",
    controller.deletePrescription
);

module.exports = router;