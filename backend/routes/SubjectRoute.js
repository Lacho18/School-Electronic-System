const express = require("express");
const router = express.Router();
const subjectFunctions = require('../controllers/subjectsController');

router.route('/')
    .get(subjectFunctions.getSubjectData)
    .post(subjectFunctions.createSubject)
    .put(subjectFunctions.updateSubject)
    .delete(subjectFunctions.deleteSubject);

module.exports = router;