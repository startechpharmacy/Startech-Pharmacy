const express = require("express");

const router = express.Router();

const {

    getAnalytics

} = require("../controllers/reportAnalyticController");

/*
=========================================
REPORT ANALYTICS
=========================================
*/

router.get(

    "/analytics",

    getAnalytics

);

module.exports = router;