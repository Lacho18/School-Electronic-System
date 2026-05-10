import Channels from "../assets/open-book.png";
import Calendar from "../assets/calendar.png";
import Chat from "../assets/bubble-chat.png";

export default function CourseNav({ viewChannel, viewChats }) {
  return (
    <div className="course-nav">
      <button className="course-nav-button" onClick={viewChannel}>
        <img src={Channels} />
        <p>Channels</p>
      </button>
      <button className="course-nav-button" onClick={viewChats}>
        <img src={Chat} />
        <p>Chats</p>
      </button>
      <button className="course-nav-button">
        <img src={Calendar} />
        <p>Calendar</p>
      </button>
    </div>
  );
}
