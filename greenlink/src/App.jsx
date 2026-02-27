import { useState } from "react";
import "./App.css";

function App() {
  const [role, setRole] = useState("student");

  return (
    <div className="container">

      {/* NAVBAR */}
      <nav className="navbar">
        <h2 className="logo">GreenLink</h2>

        <div className="nav-links">
          <button>Home</button>
          <button>Profile</button>
          <button>Campus Profile</button>
        </div>
      </nav>


      {/* MAIN LOGIN CARD */}
      <div className="main">

        {/* LEFT SECTION */}
        <div className="login-box">

          <h1>Welcome to GreenLink</h1>
          <p className="subtitle">
            Build a greener campus together 🌱
          </p>

          {/* ROLE SELECT */}
          <label>Select Role</label>
          <div className="role-buttons">
            <button
              className={role === "student" ? "active" : ""}
              onClick={() => setRole("student")}
            >
              Student
            </button>

            <button
              className={role === "authority" ? "active" : ""}
              onClick={() => setRole("authority")}
            >
              Authority
            </button>
          </div>

          {/* EMAIL */}
          <input type="email" placeholder="Email" />

          {/* PASSWORD */}
          <input type="password" placeholder="Password" />

          <button className="login-btn">Login</button>

        </div>


        {/* RIGHT SECTION */}
        <div className="illustration">
          <h2>GreenLink #Human</h2>

          <p>
            Connecting students and institutions to create sustainable campuses.
          </p>

          <img
            src="https://cdn-icons-png.flaticon.com/512/427/427735.png"
            alt="eco"
          />
        </div>

      </div>
    </div>
  );
}

export default App;