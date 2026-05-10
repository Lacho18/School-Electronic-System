const asyncHandler = require('express-async-handler');
const db = require("../db.js");

const getMessages = asyncHandler(async (req, res) => {
    const { senderId, receiverId } = req.query;

    const query = `
        SELECT *
        FROM messages
        WHERE (sender_id = $1 AND receiver_id = $2)
        OR (sender_id = $2 AND receiver_id = $1)
        ORDER BY "sendDate" DESC;
    `;

    const result = await db.query(query, [senderId, receiverId]);

    return res.status(200).json({ messages: result.rows });
});

const postMessage = asyncHandler(async (req, res) => {
    const messageContext = req.body;

    if (messageContext.content === "") {
        return res.status(400).json({ error: "Empty message is not allowed!" });
    }

    const query = `
        INSERT INTO messages
        (content, "sendDate", sender_id, receiver_id)
        VALUES ($1, $2, $3, $4)
        RETURNING *;
    `;

    const result = await db.query(query, [messageContext.content, messageContext.sendDate, messageContext.sender_id, messageContext.receiver_id]);

    return res.status(200).json({ message: "Message uploaded!" });
});

module.exports = { getMessages, postMessage };