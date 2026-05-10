import axios from "axios";
import { useState, useEffect } from "react";
import "../styles/coursesBoxView.css";
import { Link } from "react-router-dom";
import { useUser } from "../context/UserContext";

export default function CourseBoxView() {
  const { user } = useUser();
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    async function getCoursesData() {
      try {
        const response = await axios.get("http://localhost:8000/courses", {
          params: { userId: user.id },
        });

        const courses = response.data.courses.map((course) => {
          return {
            ...course,
            beginning: new Date(course.beginning),
            end: new Date(course.end),
          };
        });

        setCourses(courses);

        console.log(response.data.courses);
      } catch (err) {
        console.log(err);
      }
    }

    getCoursesData();
  }, []);

  async function subscribeToCourseHandler(courseId) {
    const response = await axios.post("http://localhost:8000/subCourse", {
      userId: user.id,
      courseId: courseId,
    });

    setCourses((oldValue) => {
      const newValue = oldValue.map((course) => {
        if (course.id === courseId) {
          return { ...course, isSubscribed: true };
        } else {
          return { ...course, isSubscribed: false };
        }
      });

      return newValue;
    });
  }

  return (
    <div>
      <p style={{ padding: "10px", boxSizing: "border-box" }}>
        You can choose your course here
      </p>
      <div className="main-courses-box">
        {courses.map((course) => {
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
                      ? `http://localhost:8000/${course.image}`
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
              {!course.isSubscribed ? (
                <button onClick={() => subscribeToCourseHandler(course.id)}>
                  Sign up now
                </button>
              ) : (
                <Link to={`/home/${course.id}`} className="subscribed-text">
                  Go to course
                </Link>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
