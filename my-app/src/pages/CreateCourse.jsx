import { useNavigate } from "react-router-dom";
import { useUser } from "../context/UserContext";
import "../styles/createCourse.css";
import { useState } from "react";
import axios from "axios";
import SubjectSelection from "../components/SubjectSelection";

export default function CreateCourse() {
  const { user } = useUser();
  const navigate = useNavigate();

  if (user.role !== "Administrator") {
    setTimeout(() => {
      navigate(-1);
    }, 3000);
    return (
      <div>
        <p>You do not have access to this page</p>
      </div>
    );
  }

  const [createCourseData, setCreateCourseData] = useState({
    name: "",
    qualification: "Technical specialist",
    numberOfHours: 1,
    price: 0,
    beginning: new Date(),
    end: new Date(),
    duration: 1,
    description: "",
    credits: 1,
  });

  const [error, setError] = useState("");
  const [courseImage, setCourseImage] = useState(null);
  const [subjects, setSubjects] = useState([]);

  function changeHandler(field, value) {
    setCreateCourseData((oldValue) => {
      return { ...oldValue, [field]: value };
    });
  }

  function addSubject(subjectID) {
    setSubjects((oldValue) => {
      const newValue = [...oldValue, subjectID];

      return newValue;
    });
  }

  function removeSubject(indexID) {
    setSubjects((oldValue) => {
      const newValue = oldValue.filter((_, index) => index !== indexID);
      return newValue;
    });
  }

  async function submitHandler() {
    try {
      const formData = new FormData();
      const keys = Object.keys(createCourseData);

      keys.forEach((key) => {
        formData.append("" + key, createCourseData[key]);
      });

      formData.append("subjects", subjects);
      formData.append("file", courseImage);

      console.log(createCourseData);

      const response = await axios.post(
        "http://localhost:8000/courses",
        formData,
      );

      navigate("/home/admin");
    } catch (err) {
      console.error("❌ Error creating course:", err);
      setError(err.response.data.error);
    }
  }

  return (
    <div className="main-create-course-div">
      <p className="create-course-title">Create Course</p>

      {error !== "" && <p className="error-message">{error}</p>}

      <label>Enter course name</label>
      <input
        type="text"
        name="name"
        placeholder="Course name"
        onChange={(e) => changeHandler("name", e.target.value)}
      />

      <label>Enter course start date</label>
      <input
        type="date"
        onChange={(e) => changeHandler("beginning", e.target.value)}
      />

      <label>Enter course end date</label>
      <input
        type="date"
        onChange={(e) => changeHandler("end", e.target.value)}
      />

      <label>Select course qualification</label>
      <select onChange={(e) => changeHandler("qualification", e.target.value)}>
        <option>Technical specialist</option>
        <option>Front end programmer specialist</option>
        <option>Back end programmer specialist</option>
        <option>AI specialist</option>
      </select>

      <label>Enter course price</label>
      <input
        type="number"
        onChange={(e) => changeHandler("price", e.target.value)}
      />

      <label>Insert image for the course</label>
      <input
        type="file"
        onChange={(e) => {
          setCourseImage(e.target.files[0]);
        }}
      />

      <label>Enter short description about the course</label>
      <textarea
        onChange={(e) => changeHandler("description", e.target.value)}
      ></textarea>

      <label>Select courses subjects</label>
      <p className="note-text">
        Note: the minimum of subject for a course is 3 and maximum is 6
      </p>
      <SubjectSelection addSubject={addSubject} removeSubject={removeSubject} />

      <button style={{ marginBottom: "100px" }} onClick={submitHandler}>
        Submit
      </button>
    </div>
  );
}
