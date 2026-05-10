import axios from "axios";
import { useEffect } from "react";
import { useState } from "react";
import { useParams } from "react-router-dom";
import { useUser } from "../context/UserContext";
import CourseNav from "../components/CourseNav";
import "../styles/coursePage.css";
import ChannelsView from "../components/ChannelsView";
import ChatsView from "../components/ChatsView";

export default function CoursePage() {
  const { courseId } = useParams();
  const { user } = useUser();
  const [course, setCourse] = useState(null);
  const [subjects, setSubjects] = useState([]);

  //menus---------------------------------------------------------
  const [channels, setChannels] = useState(false);
  const [chat, setChat] = useState(false);
  //---------------------------------------------------------------

  useEffect(() => {
    async function getCourseUser() {
      const response = await axios.get("http://localhost:8000/subCourse", {
        params: { userId: user.id, courseId: courseId, getSubCourses: false },
      });

      setCourse(response.data.courseData);
      setSubjects(response.data.subjects);
    }

    getCourseUser();
  }, []);

  return (
    <div className="main-course-page">
      <CourseNav
        viewChannel={() => {
          setChannels(true);
          setChat(false);
        }}
        viewChats={() => {
          setChannels(false);
          setChat(true);
        }}
      />
      {channels && <ChannelsView subjects={subjects} />}
      {chat && <ChatsView />}
    </div>
  );
}
