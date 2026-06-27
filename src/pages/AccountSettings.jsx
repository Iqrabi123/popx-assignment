// import "./AccountSettings.css";
// function AccountSettings() {
//   const user = JSON.parse(localStorage.getItem("user")) || {};

//   return (
//     <div className="container">
//       <h2>Account Settings</h2>

//       <br />

//       <div
//         style={{
//           display: "flex",
//           gap: "15px",
//           alignItems: "center",
//         }}
//       >
//         <img
//           src="https://i.pravatar.cc/100"
//           alt=""
//           style={{
//             width: "70px",
//             height: "70px",
//             borderRadius: "50%",
//           }}
//         />

//         <div>
//           <h3>{user.name || "Marry Doe"}</h3>
//           <p>{user.email || "marry@gmail.com"}</p>
//         </div>
//       </div>

//       <br />

//       <p>
//         Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam Nonumy
//         Eirmod Tempor.
//       </p>
//     </div>
//   );
// }

// export default AccountSettings;

import "./AccountSettings.css";
import { FaCamera } from "react-icons/fa";

function AccountSettings() {
  const user = JSON.parse(localStorage.getItem("user")) || {};

  return (
    <div className="account-container">
      <div className="account-header">
        <h2>Account Settings</h2>
      </div>

      <div className="profile-box">
        <div className="profile-image-wrapper">
          <img
            src="https://i.pravatar.cc/100"
            alt="profile"
            className="profile-img"
          />

          <div className="camera-icon">
            <FaCamera />
          </div>
        </div>

        <div className="profile-text">
          <h3>{user.name || "Marry Doe"}</h3>
          <p>{user.email || "marry@gmail.com"}</p>
        </div>
      </div>

      <p className="description">
        Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam Nonumy
        Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam Erat.
      </p>

      <div className="line"></div>
    </div>
  );
}

export default AccountSettings;
