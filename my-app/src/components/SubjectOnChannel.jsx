import axios from "axios";
import { useEffect } from "react";
import { useState } from "react";
import { useUser } from "../context/UserContext";
import FileUploader from "./FileUploader";
import FilesView from "./FilesView";

export default function SubjectOnChannel({ subject }) {
  const { user } = useUser();
  const [teacher, setTeacher] = useState(null);
  const [activities, setActivities] = useState(true);

  useEffect(() => {
    async function getSubjectTeacherData() {
      const response = await axios.get("http://localhost:8000/teacher", {
        params: { selecting: "", teacherID: subject.teacher_id },
      });

      setTeacher(response.data.teacherData[0]);
    }

    getSubjectTeacherData();
  }, [subject]);

  if (teacher === null) return;

  return (
    <div className="subject-on-channel-main-div">
      <div className="subject-channel-header">
        <p>{subject.name}</p>
        <div style={{ display: "flex", alignItems: "center" }}>
          <img src="https://static.vecteezy.com/system/resources/previews/019/879/186/non_2x/user-icon-on-transparent-background-free-png.png" />
          <p style={{ fontSize: "1.25em" }}>
            {teacher.firstName} {teacher.lastName}
          </p>
        </div>
      </div>
      <div style={{ display: "flex", alignItems: "center", height: "5%" }}>
        <button onClick={() => setActivities(true)}>Activities</button>
        <button onClick={() => setActivities(false)}>Files</button>
        {user.role === "Teacher" && <FileUploader subjectName={subject.name} />}
      </div>
      {activities ? (
        <div className="channel-view-box">
          <p>messages for the course</p>
        </div>
      ) : (
        <div className="channel-view-box">
          <FilesView subjectName={subject.name} />
        </div>
      )}
      {user.role === "Teacher" && (
        <div className="input-channel-box">
          <input type="text" />
          <button>Post</button>
        </div>
      )}
    </div>
  );
}
