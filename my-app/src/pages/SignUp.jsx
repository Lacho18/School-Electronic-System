import { useState } from "react";
import "../styles/logIn.css";
import axios from "axios";
import { useUser } from "../context/UserContext";
import { useNavigate } from "react-router-dom";

export default function Signup() {
  const { logIn } = useUser();
  const navigate = useNavigate();
  const [signUpData, setSignUpData] = useState({
    email: "",
    firstName: "",
    lastName: "",
    password: "",
    confirmPassword: "",
    dateOfBirth: "",
    role: "Student",
    specialNumber: 0,
  });
  const [error, setError] = useState("");

  const handleChange = (field, value) => {
    setSignUpData((oldValue) => {
      return { ...oldValue, [field]: value };
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(
        "http://localhost:8000/user",
        signUpData
      );

      if (response.data.user) {
        logIn(response.data.user);
        navigate("/home");
      }
    } catch (err) {
      setError(err.response.data.error);
    }
  };

  return (
    <div className="main-logIn-div">
      <h2>Sign Up</h2>
      {error !== "" && <p className="error-message">{error}</p>}
      <form onSubmit={handleSubmit} className="form-container">
        <input
          type="email"
          placeholder="Email"
          value={signUpData.email}
          onChange={(e) => handleChange("email", e.target.value)}
        />
        <input
          type="password"
          placeholder="Password"
          value={signUpData.password}
          onChange={(e) => handleChange("password", e.target.value)}
        />
        <input
          type="password"
          placeholder="Confirm password"
          value={signUpData.confirmPassword}
          onChange={(e) => handleChange("confirmPassword", e.target.value)}
        />
        <input
          type="text"
          placeholder="First name"
          value={signUpData.firstName}
          onChange={(e) => handleChange("firstName", e.target.value)}
        />
        <input
          type="text"
          placeholder="Last name"
          value={signUpData.lastName}
          onChange={(e) => handleChange("lastName", e.target.value)}
        />
        <label style={{ marginBottom: "-18px" }}>Date of birth</label>
        <input
          type="date"
          placeholder="Date of birth"
          value={signUpData.dateOfBirth}
          onChange={(e) => handleChange("dateOfBirth", e.target.value)}
        />
        <label style={{ marginBottom: "-18px" }}>Select your role</label>
        <select
          className="select-field"
          onChange={(e) => handleChange("role", e.target.value)}
        >
          <option>Student</option>
          <option>Teacher</option>
          <option>Administrator</option>
        </select>

        {signUpData.role !== "Student" && (
          <>
            <label style={{ marginBottom: "-18px", width: "75%" }}>
              Enter {signUpData.role} ID number, that has been sent by email{" "}
              <span style={{ color: "red" }}>*</span>
            </label>
            <input
              type="text"
              name="specialNumber"
              placeholder=""
              onChange={(e) => handleChange("specialNumber", e.target.value)}
            />
          </>
        )}

        <button type="submit">Sign Up</button>
      </form>
    </div>
  );
}
