// src/pages/shared/Profile.jsx
import React from "react";
import { useNavigate } from "react-router-dom";
import { auth } from "../../firebase"; // <-- fixed relative path (up two levels)

export default function Profile() {
  const navigate = useNavigate();
  const user = auth.currentUser;

  return (
    <div style={{ minHeight: "100vh", background: "var(--bg)", color: "var(--text)", padding: "30px 6vw" }}>
      <button className="btn ghost" onClick={() => navigate(-1)} style={{ marginBottom: 16 }}>
        ← Back
      </button>

      <div className="card" style={{ maxWidth: 680, margin: "0 auto", textAlign: "center" }}>
        <div
          style={{
            width: 110,
            height: 110,
            borderRadius: "50%",
            margin: "0 auto",
            background: "linear-gradient(135deg,var(--accent),#9333ea)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 36
          }}
        >
          👤
        </div>

        <h2 style={{ marginTop: 12 }}>{user?.email || "Your Profile"}</h2>
        <p className="muted">Personalize your account</p>

        <div style={{ display: "flex", justifyContent: "center", gap: 12, marginTop: 16 }}>
          <button className="btn">Edit Profile</button>
          <button
            className="btn ghost"
            onClick={() => {
              auth.signOut();
              navigate("/");
            }}
          >
            Logout
          </button>
        </div>
      </div>
    </div>
  );
}
