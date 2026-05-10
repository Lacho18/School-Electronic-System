const express = require("express");
const router = express.Router();
const messagesFunctions = require('../controllers/messagesController');

router.route('/')
    .get(messagesFunctions.getMessages)
    .post(messagesFunctions.postMessage)

module.exports = router;