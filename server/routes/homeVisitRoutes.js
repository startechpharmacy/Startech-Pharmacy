const express=require("express");

const router=express.Router();

const controller=require("../controllers/homeVisitController");

router.get(
    "/",
    controller.getHomeVisits
);

router.get(
    "/:id",
    controller.getHomeVisit
);

router.post(
    "/",
    controller.createHomeVisit
);

router.put(
    "/:id/status",
    controller.updateStatus
);

router.delete(
    "/:id",
    controller.deleteHomeVisit
);

router.put(
    "/:id",
    controller.updateHomeVisit
);
module.exports=router;