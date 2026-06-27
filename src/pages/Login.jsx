import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const isFormFilled = email.trim() !== "" && password.trim() !== "";

  const handleLogin = () => {
    if (!isFormFilled) {
      alert("Please fill all required fields.");
      return;
    }

    navigate("/account-settings");
  };

  return (
    <div className="login-container">
      <h1 className="login-title">
        Signin to your <br /> PopX account
      </h1>

      <p className="login-text">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit.
      </p>

      <div className="input-group">
        <label>
          Email Address <span>*</span>
        </label>

        <input
          className="login-input"
          type="email"
          placeholder="Enter email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>

      <div className="input-group">
        <label>
          Password <span>*</span>
        </label>

        <input
          className="login-input"
          type="password"
          placeholder="Enter password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      </div>

      <button
        className={`login-button ${isFormFilled ? "active-btn" : ""}`}
        disabled={!isFormFilled}
        onClick={handleLogin}
      >
        Login
      </button>
    </div>
  );
}

export default Login;
