import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./CreateAccount.css";

function CreateAccount() {
  const navigate = useNavigate();

  const [user, setUser] = useState({
    name: "",
    phone: "",
    email: "",
    password: "",
    company: "",
    agency: "Yes",
  });

  const handleChange = (e) => {
    setUser({
      ...user,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = () => {
    if (
      !user.name.trim() ||
      !user.phone.trim() ||
      !user.email.trim() ||
      !user.password.trim()
    ) {
      alert("Please fill all required fields.");
      return;
    }

    localStorage.setItem("user", JSON.stringify(user));
    navigate("/account-settings");
  };

  return (
    <div className="create-container">
      <h1 className="create-title">
        Create your <br /> PopX account
      </h1>

      <div className="input-group">
        <label>
          Full Name <span>*</span>
        </label>
        <input
          className="create-input"
          type="text"
          name="name"
          placeholder="Enter full name"
          value={user.name}
          onChange={handleChange}
        />
      </div>

      <div className="input-group">
        <label>
          Phone Number <span>*</span>
        </label>
        <input
          className="create-input"
          type="text"
          name="phone"
          placeholder="Enter phone number"
          value={user.phone}
          onChange={handleChange}
        />
      </div>

      <div className="input-group">
        <label>
          Email Address <span>*</span>
        </label>
        <input
          className="create-input"
          type="email"
          name="email"
          placeholder="Enter email address"
          value={user.email}
          onChange={handleChange}
        />
      </div>

      <div className="input-group">
        <label>
          Password <span>*</span>
        </label>
        <input
          className="create-input"
          type="password"
          name="password"
          placeholder="Enter password"
          value={user.password}
          onChange={handleChange}
        />
      </div>

      <div className="input-group">
        <label>Company Name</label>
        <input
          className="create-input"
          type="text"
          name="company"
          placeholder="Enter company name"
          value={user.company}
          onChange={handleChange}
        />
      </div>

      <p className="agency-text">
        Are you an Agency? <span>*</span>
      </p>

      <div className="radio-box">
        <label>
          <input
            type="radio"
            checked={user.agency === "Yes"}
            onChange={() => setUser({ ...user, agency: "Yes" })}
          />
          Yes
        </label>

        <label>
          <input
            type="radio"
            checked={user.agency === "No"}
            onChange={() => setUser({ ...user, agency: "No" })}
          />
          No
        </label>
      </div>

      <button className="create-button" onClick={handleSubmit}>
        Create Account
      </button>
    </div>
  );
}

export default CreateAccount;
