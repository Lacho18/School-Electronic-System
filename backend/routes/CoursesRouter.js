const express = require("express");
const router = express.Router();
const coursesFunctions = require('../controllers/coursesController');
const multer = require('multer');
const db = require("../db.js");

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        return cb(null, "./public/courseImages");
    },
    filename: function (req, file, cb) {
        return cb(null, `${Date.now()}_${file.originalname}`)
    }
});

const upload = multer({ storage });

router.get("/", async (req, res) => {
    const { userId } = req.query;

    if (!userId) {
        return res.status(400).json({ message: 'Missing userId parameter' });
    }

    const query = `
        SELECT 
          c.*,
          CASE WHEN sc.student_id IS NOT NULL THEN true ELSE false END AS "isSubscribed"
        FROM courses c
        LEFT JOIN student_course sc 
          ON sc.course_id = c.id AND sc.student_id = $1
        ORDER BY c.id;
      `;

    const { rows } = await db.query(query, [userId]);

    // Optionally convert beginning/end to JS Dates
    const courses = rows.map(course => ({
        ...course,
        beginning: new Date(course.beginning),
        end: new Date(course.end),
    }));

    return res.status(200).json({ courses });
});

router.post('/', upload.single('file'), async (req, res) => {
    const createCourseData = req.body;

    createCourseData.price = Number(createCourseData.price);
    createCourseData.numberOfHours = Number(createCourseData.numberOfHours);
    createCourseData.duration = Number(createCourseData.duration);
    createCourseData.credits = Number(createCourseData.credits);

    console.log(createCourseData);

    const keys = Object.keys(createCourseData);
    let emptyFields = false;

    //Checks if all fields are fulfilled
    keys.forEach(key => {
        if (createCourseData[key] === "" || createCourseData[key] == 0) {
            emptyFields = true;
            return;
        }
    });

    if (emptyFields) {
        return res.status(400).json({ error: "All fields are required!" });
    }

    const currentTime = new Date();

    if (currentTime > createCourseData.beginning) {
        return res.status(400).json({ error: "The beginning of the course can not be in the past!" });
    }

    if (currentTime > createCourseData.end) {
        return res.status(400).json({ error: "The end of the course can not be in the past!" });
    }

    if (createCourseData.beginning > createCourseData.end) {
        return res.status(400).json({ error: "The beginning of the course can not be after the end!" });
    }

    if (createCourseData.price < 0) {
        return res.status(400).json({ error: "Negative price is not allowed!" });
    }

    if (Math.floor(createCourseData.price) !== createCourseData.price) {
        return res.status(400).json({ error: "Please provide whole number for the price!" });
    }

    if (createCourseData.numberOfHours < 0) {
        return res.status(400).json({ error: "Negative number of hours is not allowed!" });
    }

    if (Math.floor(createCourseData.numberOfHours) !== createCourseData.numberOfHours) {
        return res.status(400).json({ error: "Please provide whole number for the number of hours!" });
    }

    if (createCourseData.description.length < 20) {
        return res.status(400).json({ error: "Too short description for the course!" });
    }

    if (createCourseData.description.length > 200) {
        return res.status(400).json({ error: "Too long description for the course!" });
    }

    const diffMs = new Date(createCourseData.end) - new Date(createCourseData.beginning);
    createCourseData.duration = Math.floor(diffMs / (1000 * 60 * 60 * 24));
    createCourseData.image = req.file.path;

    //Section for getting the subjects, calculating the course hours and credits and inserting to M:N connection
    const allSubjects = await db.query(`SELECT * FROM subjects WHERE id IN (${createCourseData.subjects})`);

    createCourseData.numberOfHours = 0;
    createCourseData.credits = 0;

    allSubjects.rows.forEach(subject => {
        createCourseData.numberOfHours += subject.hours;
        createCourseData.credits += subject.credits;
    })

    //----------------------------------------------------------------------------------------------------------

    const query = `
        INSERT INTO courses
        (name, qualification, "numberOfHours", price, credits, beginning, "end", duration, description, image)
        VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)
        RETURNING *;
      `;

    const values = [
        createCourseData.name,
        createCourseData.qualification,
        createCourseData.numberOfHours,
        createCourseData.price,
        createCourseData.credits,
        createCourseData.beginning,
        createCourseData.end,
        createCourseData.duration,
        createCourseData.description,
        createCourseData.image,
    ];

    const result = await db.query(query, values);

    if (result.rowCount > 0) {
        const subjectIDs = createCourseData.subjects.split(",");
        const values = subjectIDs.map((id, index) => `($1, $${index + 2})`).join(", ");

        // Create the array of parameters
        const params = [result.rows[0].id, ...subjectIDs];

        const sql = `INSERT INTO subjects_courses (course_id, subject_id) VALUES ${values}`;

        await db.query(sql, params);

        return res.status(200).json({ newCourse: result.rows[0] });
    }
    else {
        return res.status(400).json({ error: "Error in inserting the new course!" });
    }
});

module.exports = router;