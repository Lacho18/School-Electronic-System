import { useNavigate } from "react-router-dom";
import { useUser } from "../context/UserContext";

export default function Admin() {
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

  return (
    <div>
      <p>Admin</p>
    </div>
  );
}
