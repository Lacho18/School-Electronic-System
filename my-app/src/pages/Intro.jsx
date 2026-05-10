import { Link } from "react-router-dom";
import "../styles/intro.css";

export default function Intro() {
  return (
    <div className="intro-main-div">
      <p className="main-title">MindBoost</p>
      <nav className="nav-intro-page" style={{ marginBottom: "20px" }}>
        <Link to="/login" style={{ marginRight: "10px" }}>
          Login
        </Link>
        <Link to="/signup">Signup</Link>
      </nav>
    </div>
  );
}
