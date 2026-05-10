const asyncHandler = require('express-async-handler');
const db = require("../db.js");


const getTeacherData = asyncHandler(async (req, res) => {
    const data = req.query;
    let selectingParams = "";

    if (data.selecting !== undefined && (data.selecting === "" || data.selecting === "*")) {
        selectingParams = "*";
    }
    else {
        selectingParams = data.selecting;
    }

    const query = `
        SELECT ${selectingParams} from teachers ${data.teacherID !== undefined ? "WHERE id = " + data.teacherID : ""}
    `;

    const result = await db.query(query);

    if (result.rowCount > 0) {
        return res.status(200).json({ teacherData: result.rows });
    }
    else {
        return res.status(404).json({ error: "Teacher not found!" });
    }
});


module.exports = { getTeacherData };