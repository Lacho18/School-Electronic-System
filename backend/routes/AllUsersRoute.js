const express = require("express");
const router = express.Router();
const allUsersFunctions = require('../controllers/allUsersController');

router.route('/')
    .get(allUsersFunctions.getAllUsersData);

module.exports = router;