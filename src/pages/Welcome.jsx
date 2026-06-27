// import { useNavigate } from "react-router-dom";
// import "./Welcome.css";

// function Welcome() {
//   const navigate = useNavigate();

//   return (
//     <div className="container">
//       <div className="bottom">
//         <h1 className="title">Welcome to PopX</h1>

//         <p className="subtitle">
//           Lorem ipsum dolor sit amet, consectetur adipiscing elit.
//         </p>

//         <button className="primary" onClick={() => navigate("/create-account")}>
//           Create Account
//         </button>

//         <br />
//         <br />

//         <button className="secondary" onClick={() => navigate("/login")}>
//           Already Registered? Login
//         </button>
//       </div>
//     </div>
//   );
// }

// export default Welcome;

import { useNavigate } from "react-router-dom";
import "./Welcome.css";

function Welcome() {
  const navigate = useNavigate();

  return (
    <div className="welcome-container">
      <div className="welcome-content">
        <h1 className="welcome-title">Welcome to PopX</h1>

        <p className="welcome-text">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit.
        </p>

        <button
          className="create-btn"
          onClick={() => navigate("/create-account")}
        >
          Create Account
        </button>

        <button className="login-btn" onClick={() => navigate("/login")}>
          Already Registered? Login
        </button>
      </div>
    </div>
  );
}

export default Welcome;
