const asyncHandler = require('express-async-handler');
const db = require("../db.js");

const TEACHER_ID_NUMBER = 158123;
const ADMINISTRATOR_ID_NUMBER = 3127854320;

const logIn = asyncHandler(async (req, res) => {
    const { email, password } = req.query;

    if (email === "" || password === "") {
        return res.json({ error: "All fields are required!" });
    }

    const { rows } = await db.query('SELECT * FROM students WHERE email = $1 AND password = $2 LIMIT 1', [email, password]);

    if (rows.length == 0) {
        const teachersTableResult = await db.query('SELECT * FROM teachers WHERE email = $1 AND password = $2 LIMIT 1', [email, password]);
        if (teachersTableResult.rows.length == 0) {
            const administratorsTableResult = await db.query('SELECT * FROM administrators WHERE email = $1 AND password = $2 LIMIT 1', [email, password]);

            if (administratorsTableResult.rows.length == 0) {
                return res.json({ error: "Wrong email or password" });
            }

            return res.json({ user: administratorsTableResult.rows[0] });
        }

        return res.json({ user: teachersTableResult.rows[0] });
    }

    return res.json({ user: rows[0] });
});

const signUp = asyncHandler(async (req, res) => {
    const data = req.body;

    const keys = Object.keys(data);

    //Checks if all fields are fulfilled
    keys.forEach(key => {
        if (data[key] === "") {
            return res.status(400).json({ error: "All fields are required!" });
        }
    });

    //Checks if the given email is unique
    let sameEmail = await db.query('SELECT * FROM students WHERE email = $1', [data.email]);

    if (sameEmail.rows.length !== 0) {
        return res.status(400).json({ error: "User with this email already exists!" });
    }

    //Checks for correct email
    if (!data.email.includes('@')) {
        return res.status(400).json({ error: "Incorrect email!" });
    }

    //Checks if the password is confirmed correct
    if (data.password !== data.confirmPassword) {
        return res.status(400).json({ error: "You should confirm your password correct!" });
    }

    //Checks if the password is at least 8 symbols
    if (data.password.length < 8) {
        return res.status(400).json({ error: "Password should be at least 8 symbols!" });
    }

    //Checks if the password contains only numbers
    if (/^[0-9]+$/.test(data.password)) {
        return res.status(400).json({ error: "Password should not include only numbers!" });
    }

    let currentTime = new Date();
    let givenDate = new Date(data.dateOfBirth);

    //Checks if the given date is next to the current date
    if (givenDate > currentTime) {
        return res.status(400).json({ error: "Feature date is given for date of birth!" });
    }

    let sixteenYearsAgo = new Date();
    sixteenYearsAgo.setFullYear(currentTime.getFullYear() - 16);

    //Checks if the user is at least 16 years old
    if (givenDate > sixteenYearsAgo) {
        return res.status(400).json({ error: "You should be at least 16 years old!" });
    }

    const yearsOld = Math.floor((Date.now() - givenDate) / (1000 * 60 * 60 * 24 * 365.25));

    if (data.role !== "Student") {
        if (data.role === "Teacher") {
            if (Number(data.specialNumber) !== TEACHER_ID_NUMBER) {
                return res.status(400).json({ error: "Wrong ID number for teacher role!" });
            }
        }
        else if (data.role === "Administrator") {
            if (Number(data.specialNumber) !== ADMINISTRATOR_ID_NUMBER) {
                return res.status(400).json({ error: "Wrong ID number for administrator role!" });
            }
        }
    }

    try {
        const tableName = data.role.toLowerCase();
        const query = `
            INSERT INTO ${tableName}s
            (email, password, "firstName", "lastName", "yearsOld", "dateOfBirth", "colorTheme", role, created_at)
            VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
            RETURNING *;
        `;

        let values = [
            data.email,
            data.password,
            data.firstName,
            data.lastName,
            yearsOld,
            data.dateOfBirth,
            "",
            data.role,
            currentTime,
        ];

        let result = await db.query(query, values);
        console.log('User created:', result.rows[0]);

        return res.status(200).json({ user: result.rows[0] });
    }
    catch (error) {
        console.error('Error creating user:', error);
        throw error;
    }
});

const deleteUser = asyncHandler(async (req, res) => {
    console.log("Delete user");
});

module.exports = { logIn, signUp, deleteUser };