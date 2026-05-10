const express = require('express');
const app = express();
const cors = require('cors');
const bodyParser = require('body-parser');
const path = require('path');

const PORT = 8000;

app.use(cors());
app.use(bodyParser.json());
app.use(express.urlencoded({ extended: true }));
app.use("/public", express.static(path.join(process.cwd(), "public")));
app.use('/subjectFiles', express.static(path.join(__dirname, 'public/subjectFiles'), {
    setHeaders: (res, path) => {
        res.setHeader('Content-Disposition', 'attachment');
    },
}));

app.use("/user", require('./routes/UserRoute'));
app.use("/courses", require('./routes/CoursesRouter'));
app.use("/subCourse", require('./routes/SubscribeToCourse'));
app.use("/teacher", require('./routes/TeacherRouter'));
app.use("/subjects", require('./routes/SubjectRoute'));
app.use("/teacherCourses", require('./routes/TeacherCourses'));
app.use("/files", require('./routes/Files'));
app.use("/allUsers", require('./routes/AllUsersRoute'));
app.use("/messages", require('./routes/MessagesRoute'));

app.listen(PORT, () => {
    console.log("Server running on port: " + PORT);
})