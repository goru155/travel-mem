import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { auth } from "../firebase";
import "../styles/navbar.css";

export default function NavbarCustomer({ theme, toggleTheme, scrollTo }) {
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
        <button onClick={() => scrollTo("recent-trips")}>Trips</button>
        <button onClick={() => scrollTo("services")}>Services</button>
        <button onClick={() => scrollTo("pricing")}>Pricing</button>
      </nav>

      <div className="nav-actions">
        <label className="switch">
          <input
            type="checkbox"
            checked={theme === "light"}
            onChange={toggleTheme}
          />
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
              <button onClick={() => navigate("/customer/profile")}>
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
