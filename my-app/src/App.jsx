import { Routes, Route, Link } from "react-router-dom";
import Login from "./pages/LogIn";
import Signup from "./pages/SignUp";
import Home from "./pages/Home";
import Intro from "./pages/Intro";
import CourseBoxView from "./pages/CourseBoxView";
import CoursePage from "./pages/CoursePage";
import ActiveCourses from "./pages/ActiveCourses";
import CreateCourse from "./pages/CreateCourse";
import Profile from "./pages/Profile";
import Admin from "./pages/Admin";
import CreateSubject from "./pages/CreateSubject";
import TeacherCourses from "./pages/TeacherCourses";

function App() {
  return (
    <div style={{ width: "100vw", height: "100vh" }}>
      <Routes>
        <Route path="/" element={<Intro />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/home" element={<Home />}>
          <Route index element={<CourseBoxView />} />
          <Route path=":courseId" element={<CoursePage />} />
          <Route path="activeCourses" element={<ActiveCourses />} />
          <Route path="createCourse" element={<CreateCourse />} />
          <Route path="createSubject" element={<CreateSubject />} />
          <Route path="teacherCourses" element={<TeacherCourses />} />
          <Route path="profile" element={<Profile />} />
          <Route path="admin" element={<Admin />} />
        </Route>
      </Routes>
    </div>
  );
}

export default App;
