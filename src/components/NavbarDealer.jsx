import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { auth } from "../firebase";
import ThemeToggle from "./ThemeToggle";
import "../styles/navbar.css";

export default function NavbarDealer({ theme, toggleTheme }) {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const logout = async () => {
    await auth.signOut();
    navigate("/");
  };

  return (
    <header className="nav-shell">
      <div className="nav-logo">
        ✈ <span>TravelSpace</span>
      </div>

      <nav className="nav-links">
        <button onClick={() => navigate("/dealer")}>Dashboard</button>
        <button onClick={() => navigate("/dealer/packages")}>Packages</button>
        <button onClick={() => navigate("/dealer/inquiries")}>Inquiries</button>
      </nav>

      <div className="nav-actions">
        <label className="switch">
          <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
          <span className="slider" />
        </label>

        <div
          className="profile-area"
          onMouseEnter={() => setOpen(true)}
          onMouseLeave={() => setOpen(false)}
        >
          <button className="profile-btn">
            👤 Profile ▾
          </button>

          {open && (
            <div className="profile-menu">
              <button onClick={() => navigate("/dealer/profile")}>
                My Profile
              </button>
              <button onClick={logout}>
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
