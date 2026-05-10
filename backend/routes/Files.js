const express = require("express");
const router = express.Router();
const multer = require('multer');
const fs = require('fs');
const path = require('path');
const db = require('../db.js');

// Configure storage
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        // Get the subject name from the request body
        const subject = req.body.subject;

        if (!subject) {
            return cb(new Error('Subject name is required'), null);
        }

        // Create folder path dynamically
        const folderPath = path.join(__dirname, '../public/subjectFiles', subject);

        // Check if folder exists, create if not
        fs.mkdir(folderPath, { recursive: true }, (err) => {
            if (err) return cb(err, null);
            cb(null, folderPath);
        });
    },

    filename: function (req, file, cb) {
        const uniqueName = `${Date.now()}_${file.originalname}`;
        cb(null, uniqueName);
    }
});

// Initialize upload middleware
const upload = multer({ storage });

router.get('/', (req, res) => {
    const { subject } = req.query;
    const folderPath = path.join(__dirname, '../public/subjectFiles', subject);

    // Check if folder exists
    if (!fs.existsSync(folderPath)) {
        return res.status(404).json({ error: 'Subject folder not found' });
    }

    // Read all files inside the folder
    fs.readdir(folderPath, (err, files) => {
        if (err) return res.status(500).json({ error: 'Failed to read files' });

        // Build URLs for each file so frontend can download them directly
        const fileData = files.map(file => ({
            name: file,
            url: `http://localhost:8000/subjectFiles/${subject}/${file}`
        }));

        res.json(fileData);
    });
});

router.post("/", upload.single('file'), (req, res) => {
    try {
        const { subject } = req.body;

        // File info
        const filePath = `/public/subjectFiles/${subject}/${req.file.filename}`;

        res.json({
            message: 'File uploaded successfully!',
            subject,
            file: req.file.filename,
            path: filePath
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'File upload failed' });
    }
});

module.exports = router;