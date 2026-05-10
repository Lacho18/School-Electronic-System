import { useState } from "react";
import "../styles/logIn.css";
import axios from "axios";
import { useUser } from "../context/UserContext";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const { logIn } = useUser();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log("Logging in with:", email, password);

    const response = await axios.get("http://localhost:8000/user", {
      params: { email, password },
    });

    if (response.data.error !== undefined) {
      setError(response.data.error);

      return;
    }

    logIn(response.data.user);
    navigate("/home");
  };

  return (
    <div className="main-logIn-div">
      <h2>Log in to your account</h2>
      {error !== "" && <p className="error-message">{error}</p>}
      <form onSubmit={handleSubmit} className="form-container">
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button type="submit">Log In</button>
      </form>
    </div>
  );
}
