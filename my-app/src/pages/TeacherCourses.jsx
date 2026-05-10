import axios from "axios";
import { useEffect } from "react";
import { useState } from "react";
import { useUser } from "../context/UserContext";
import { Link } from "react-router-dom";

export default function TeacherCourses() {
  const { user } = useUser();
  const [teacherCourses, setTeacherCourses] = useState([]);

  useEffect(() => {
    async function getTeacherCourses() {
      const response = await axios.get("http://localhost:8000/teacherCourses", {
        params: { teacherID: user.id },
      });

      console.log(response);

      const courses = response.data.courses.map((course) => {
        return {
          ...course,
          beginning: new Date(course.beginning),
          end: new Date(course.end),
        };
      });

      setTeacherCourses(courses);
    }
    getTeacherCourses();
  }, []);

  return (
    <div className="main-courses-box" style={{ marginTop: "20px" }}>
      {teacherCourses.map((course) => {
        return (
          <div className="course-box">
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <img
                className="course-box-image"
                src={
                  course.image !== ""
                    ? "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRuHnJDLOcdm_0b6N6kNj-1OvO9KhKYgqIy0w&s"
                    : "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRuHnJDLOcdm_0b6N6kNj-1OvO9KhKYgqIy0w&s"
                }
              />
              <p className="title-text-for-course-box">{course.name}</p>
            </div>
            <div></div>
            <p>Start date: {course.beginning.transferToText()}</p>
            <p>End date: {course.end.transferToText()}</p>
            <p>Hours: {course.duration}</p>
            <p>Price: {course.price} BGN</p>

            <Link to={`/home/${course.id}`} className="subscribed-text">
              Go to course
            </Link>
          </div>
        );
      })}
    </div>
  );
}
