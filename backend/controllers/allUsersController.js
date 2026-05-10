const asyncHandler = require('express-async-handler');
const db = require("../db.js");

const getAllUsersData = asyncHandler(async (req, res) => {
    try {
        // Run queries in parallel for better performance
        const [students, teachers, administrators] = await Promise.all([
            db.query(`SELECT id, "firstName", "lastName", image FROM students`),
            db.query(`SELECT id, "firstName", "lastName", image FROM teachers`),
            db.query(`SELECT id, "firstName", "lastName", image FROM administrators`),
        ]);

        // Flatten results into one array with role info
        const allUsers = [
            ...students.rows.map(user => ({ ...user, role: 'student' })),
            ...teachers.rows.map(user => ({ ...user, role: 'teacher' })),
            ...administrators.rows.map(user => ({ ...user, role: 'administrator' })),
        ];

        return res.status(200).json({ allUsers });
    } catch (error) {
        console.error("Error fetching all users:", error);
        return res.status(500).json({ message: "Server error fetching users" });
    }
});

module.exports = { getAllUsersData };