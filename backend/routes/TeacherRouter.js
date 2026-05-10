const express = require("express");
const router = express.Router();
const teacherFunctions = require('../controllers/teachersController');

router.route('/')
    .get(teacherFunctions.getTeacherData);

module.exports = router;