const asyncHandler = require('express-async-handler');
const db = require("../db.js");

const getSubjectData = asyncHandler(async (req, res) => {
    const query = `
        SELECT 
        s.*, 
        CONCAT(t."firstName", ' ', t."lastName") AS "teacherName"
        FROM subjects AS s
        LEFT JOIN teachers AS t
        ON s.teacher_id = t.id;
    `;

    const result = await db.query(query);

    if (result.rowCount > 0) {
        return res.status(200).json({ subjectsData: result.rows });
    }
    else {
        return res.status(404).json({ error: "No subjects found!" });
    }
});

const createSubject = asyncHandler(async (req, res) => {
    const newSubjectData = req.body;

    newSubjectData.credits = Number(newSubjectData.credits);
    newSubjectData.hours = Number(newSubjectData.hours);
    newSubjectData.teacher_id = Number(newSubjectData.teacher_id);

    const keys = Object.keys(newSubjectData);
    let emptyFields = false;

    //Checks if all fields are fulfilled
    keys.forEach(key => {
        if (newSubjectData[key] === "" || newSubjectData[key] == 0) {
            emptyFields = true;
            return;
        }
    });

    if (emptyFields) {
        return res.status(400).json({ error: "All fields are required!" });
    }

    if (newSubjectData.hours < 0) {
        return res.status(400).json({ error: "Negative number of hours is not allowed!" });
    }

    if (Math.floor(newSubjectData.hours) !== newSubjectData.hours) {
        return res.status(400).json({ error: "Please provide whole number for the number of hours!" });
    }

    if (newSubjectData.credits < 0) {
        return res.status(400).json({ error: "Negative number of credits is not allowed!" });
    }

    if (Math.floor(newSubjectData.credits) !== newSubjectData.credits) {
        return res.status(400).json({ error: "Please provide whole number for the number of credits!" });
    }

    const teacherExists = await db.query("SELECT id FROM teachers WHERE id = " + newSubjectData.teacher_id);

    if (teacherExists.rowCount == 0) {
        return res.status(404).json({ error: "Selected teacher is not recognized in the system. Please try again or select another one" });
    }

    const query = `
        INSERT INTO subjects
        (name, teacher_id, credits, hours, "wayToPass")
        VALUES ($1, $2, $3, $4, $5)
        RETURNING *;
    `;

    const values = [
        newSubjectData.name,
        newSubjectData.teacher_id,
        newSubjectData.credits,
        newSubjectData.hours,
        newSubjectData.wayToPass,
    ];

    const result = await db.query(query, values);

    if (result.rowCount > 0) {
        return res.status(200).json({ newSubject: result.rows[0] });
    }
    else {
        return res.status(400).json({ error: "Error in inserting the new subject!" });
    }
});

const updateSubject = asyncHandler(async (req, res) => {

});

const deleteSubject = asyncHandler(async (req, res) => {

});

module.exports = { getSubjectData, createSubject, updateSubject, deleteSubject };