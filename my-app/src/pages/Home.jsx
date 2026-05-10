import { Outlet } from "react-router-dom";
import HomeHeader from "../components/HomeHeader";
import CourseBoxView from "./CourseBoxView";
import { useUser } from "../context/UserContext";

export default function Home() {
  const { user } = useUser();

  if (user === null) {
    return (
      <div>
        <p>You should log in to your account in order to access this page!</p>
      </div>
    );
  }

  return (
    <div style={{ height: "100%" }}>
      <HomeHeader />
      <div style={{ height: "88%" }}>
        <Outlet />
      </div>
    </div>
  );
}
