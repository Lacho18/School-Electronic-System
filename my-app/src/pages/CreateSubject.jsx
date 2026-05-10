import { useEffect, useState } from "react";
import "../styles/createCourse.css";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useUser } from "../context/UserContext";

export default function CreateSubject() {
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

  const [newSubjectData, setNewSubjectData] = useState({
    name: "",
    teacher_id: 0,
    credits: 0,
    hours: 0,
    wayToPass: "Exam",
  });
  const [allTeachers, setAllTeachers] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    async function getNamesOfAllTeachers() {
      try {
        const response = await axios.get("http://localhost:8000/teacher", {
          params: { selecting: 'id, "firstName", "lastName"' },
        });

        setAllTeachers(response.data.teacherData);
      } catch (err) {
        console.error("❌ Error creating course:", err);
        setError(err.response.data.error);
      }
    }

    getNamesOfAllTeachers();
  }, []);

  function changeHandler(field, value) {
    setNewSubjectData((oldValue) => {
      return { ...oldValue, [field]: value };
    });
  }

  async function submitHandler() {
    console.log(newSubjectData);

    try {
      const response = await axios.post(
        "http://localhost:8000/subjects",
        newSubjectData
      );

      navigate("/home/admin");
    } catch (err) {
      console.error("❌ Error creating course:", err);
      setError(err.response.data.error);
    }
  }

  return (
    <div className="main-create-course-div">
      <p>Create Subject</p>

      {error !== "" && <p className="error-message">{error}</p>}
      <label>Enter subject name</label>
      <input
        type="text"
        onChange={(e) => changeHandler("name", e.target.value)}
      />
      <label>Select subject teacher</label>
      <select onChange={(e) => changeHandler("teacher_id", e.target.value)}>
        {allTeachers.length > 0 &&
          allTeachers.map((teacher) => (
            <option key={teacher.id} value={teacher.id}>
              {teacher.firstName} {teacher.lastName}
            </option>
          ))}
      </select>
      <label>Enter subject credits</label>
      <input
        type="number"
        onChange={(e) => changeHandler("credits", e.target.value)}
      />
      <label>Enter subject hours</label>
      <input
        type="number"
        onChange={(e) => changeHandler("hours", e.target.value)}
      />
      <label>Select way of passing this subject</label>
      <select onChange={(e) => changeHandler("wayToPass", e.target.value)}>
        <option>Exam</option>
        <option>Project</option>
        <option>Essay</option>
      </select>
      <button style={{ marginTop: 10 }} onClick={submitHandler}>
        Submit
      </button>
    </div>
  );
}
