const asyncHandler = require('express-async-handler');
const db = require("../db.js");

const getSubscribedCourse = asyncHandler(async (req, res) => {
    const { userId, courseId, getSubCourses } = req.query;

    if (getSubCourses === "true") {
        const query = `
            SELECT c.*
            FROM courses c
            JOIN student_course sc ON sc.course_id = c.id 
            WHERE sc.student_id = $1
        `;

        try {
            const result = await db.query(query, [userId]);
            console.log(result.rows);
            if (result.rowCount > 0) {
                return res.status(201).json({ coursesData: result.rows });
            }
            else {
                return res.status(404).json({ message: "Courses not found!" });
            }
        } catch (err) {
            console.error('Error executing query', err);
        }
    }
    else {
        const query = `
            SELECT * FROM courses
            WHERE id = $1;
        `;

        const result = await db.query(query, [courseId]);

        if (result.rowCount > 0) {
            const sql = `
             SELECT s.*
             FROM subjects s
             JOIN subjects_courses sc
             ON s.id = sc.subject_id
             WHERE sc.course_id = $1
            `;

            const subjects = await db.query(sql, [courseId]);
            return res.status(200).json({ courseData: result.rows[0], subjects: subjects.rows });
        }
        else {
            return res.status(404).json({ message: "Course not found!" });
        }
    }
});

const subToCourseFunction = asyncHandler(async (req, res) => {
    const { userId, courseId } = req.body;

    const query = `
    INSERT INTO student_course (student_id, course_id)
    VALUES ($1, $2)
    ON CONFLICT (student_id, course_id) DO NOTHING
    RETURNING *;
  `;

    const result = await db.query(query, [userId, courseId]);

    if (result.rowCount > 0) {
        return res.status(201).json({ message: "Subscribed to the course!" });
    }
    else {
        return res.status(404).json({ message: "Error while subscribing!" });
    }
});

module.exports = { getSubscribedCourse, subToCourseFunction };