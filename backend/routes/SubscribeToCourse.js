const express = require("express");
const router = express.Router();
const { getSubscribedCourse, subToCourseFunction } = require("../controllers/subscribeToCourse");

router.route("/")
    .get(getSubscribedCourse)
    .post(subToCourseFunction);

module.exports = router;