const express = require("express");
const router = express.Router();
const userFunctions = require('../controllers/userController');

router.route('/')
    .get(userFunctions.logIn)
    .post(userFunctions.signUp)
    .delete(userFunctions.deleteUser);

module.exports = router;