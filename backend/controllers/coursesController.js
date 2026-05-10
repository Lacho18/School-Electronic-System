const asyncHandler = require('express-async-handler');
const db = require("../db.js");

const getCourses = asyncHandler(async (req, res) => {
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

const postController = asyncHandler(async (req, res) => {
  const createCourseData = req.body;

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
    return res.status(400).json({ error: "Too short description fot the course!" });
  }

  if (createCourseData.description.length > 200) {
    return res.status(400).json({ error: "Too long description fot the course!" });
  }

  createCourseData.duration = createCourseData.end - createCourseData.beginning;

  const query = `
    INSERT INTO courses
    (name, qualification, "numberOfHours", price, beginning, end, duration, description)
    VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
    RETURNING *;
  `;

  const values = [
    createCourseData.name,
    createCourseData.qualification,
    createCourseData.numberOfHours,
    createCourseData.price,
    createCourseData.beginning,
    createCourseData.end,
    createCourseData.duration,
    createCourseData.description
  ];

  const result = await db.query(query, values);

  if (result.rowCount > 0) {
    return res.status(200).json({ newCourse: result.rows[0] });
  }
  else {
    return res.status(400).json({ error: "Error in inserting the new course!" });
  }
});

module.exports = { getCourses, postController };