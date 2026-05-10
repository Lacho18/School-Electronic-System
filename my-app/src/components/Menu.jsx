import { Link, useNavigate } from "react-router-dom";

export default function Menu({ userRole, hideMenu, logOut }) {
  const navigate = useNavigate();

  function logOutHandler() {
    logOut();
    navigate("/");
  }

  return (
    <div className="menu-box">
      <button onClick={logOutHandler}>Log out</button>
      {userRole === "Student" && (
        <Link to="/home/activeCourses">
          <button onClick={hideMenu}>See active courses</button>
        </Link>
      )}
      {userRole === "Student" && (
        <Link to="/home">
          <button onClick={hideMenu}>Choose course</button>
        </Link>
      )}
      {userRole === "Teacher" && (
        <Link to="/home/teacherCourses">
          <button onClick={hideMenu}>Your courses</button>
        </Link>
      )}
      {userRole === "Administrator" && (
        <Link to="/home/createCourse">
          <button onClick={hideMenu}>Create course</button>
        </Link>
      )}
      {userRole === "Administrator" && (
        <Link to="/home/createSubject">
          <button onClick={hideMenu}>Create subject</button>
        </Link>
      )}
      {userRole === "Administrator" && (
        <Link to="/home/admin">
          <button onClick={hideMenu}>Admin</button>
        </Link>
      )}
      <Link to="/home/profile">
        <button onClick={hideMenu}>Profile</button>
      </Link>
    </div>
  );
}
