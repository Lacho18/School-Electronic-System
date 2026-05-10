const express = require("express");
const router = express.Router();
const db = require("../db");

router.get("/", async (req, res) => {
    const { teacherID } = req.query;

    const queryForAllSubjects = `
        SELECT id FROM subjects WHERE teacher_id = $1
    `;

    const snapshot = await db.query(queryForAllSubjects, [teacherID]);

    if (snapshot.rowCount > 0) {
        const subjectIDs = snapshot.rows.map(row => row.id);
        const query = `
            SELECT DISTINCT c.*
            FROM courses c
            JOIN subjects_courses sc
            ON c.id = sc.course_id
            WHERE sc.subject_id = ANY($1);
        `;

        const { rows } = await db.query(query, [subjectIDs]);

        return res.status(200).json({ courses: rows });
    }
});

module.exports = router;