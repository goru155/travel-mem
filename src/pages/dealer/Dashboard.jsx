// src/pages/dealer/Dashboard.jsx
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import NavbarDealer from "../../components/NavbarDealer";
import { auth } from "../../firebase";
import "../../styles/dealer-dashboard.css";
import DealerAnalytics from "./analytics";
import { getDealerStats } from "./analytics";
import {motion} from "framer-motion";

export default function DealerDashboard() {
  const navigate = useNavigate();

  const getInitialTheme = () => {
    const stored = localStorage.getItem("theme");
    if (stored) return stored;

    return window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  };

  const [theme, setTheme] = useState(getInitialTheme);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  // 🔁 Sync when system theme changes (only if user didn't override)
  useEffect(() => {
    const media = window.matchMedia("(prefers-color-scheme: dark)");

    const handler = (e) => {
      if (!localStorage.getItem("theme")) {
        setTheme(e.matches ? "dark" : "light");
      }
    };

    media.addEventListener("change", handler);
    return () => media.removeEventListener("change", handler);
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  const [packages] = useState([
    { id: "p1", title: "Sample Package 1", price: "₹9,999" },
    { id: "p2", title: "Sample Package 2", price: "₹19,999" },
  ]);

  const [stats, setStats] = useState(null);

  useEffect(() => {
    getDealerStats().then(setStats);
  }, []);

  if (!stats) return <div>Loading stats...</div>;

  const bookings = [
    { date: "2024-01-01", fare: 12000 },
    { date: "2024-01-03", fare: 8000 },
    { date: "2024-01-07", fare: 15000 }
  ];

  return (
    <div className="dealer-dashboard-wrapper">
      <NavbarDealer theme={theme} toggleTheme={toggleTheme} />
      <motion.main
        key={theme}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.35 }}
      >
    {/* dashboard sections */}
    <div className="dealer-content">
        <section>
          <div className="analytics">
            <DealerAnalytics bookings={bookings} stats={stats} />
            <div className="stats-grid" style={{ marginTop: 20 }}>
            <div className="stat-box">
              <span>Total Bookings</span>
              <span>{stats.total}</span>
            </div>
            <div className="stat-box">
              <span>Approved</span>
              <span>{stats.approved}</span>
            </div>
            <div className="stat-box">
              <span>Pending</span>
              <span>{stats.pending}</span>
            </div>
            <div className="stat-box">
              <span>Cancelled</span>
              <span>{stats.cancelled}</span>
            </div>
            <div className="stat-box">
              <span>Total Revenue</span>
              <span>₹{stats.revenue}</span>
            </div>
          </div>
          </div>
        </section>

        <section className="packages-section">
          <div className="packages-heading">
            <h2>Packages</h2>

            <button
              className="btn primary"
              onClick={() => navigate("/dealer/packages/new")}
            >
              + Add Package
            </button>
          </div>

          <div className="package-grid">
            {packages.map((p) => (
              <div key={p.id} className="package-card">
                <h3>{p.title}</h3>
                <p className="price">{p.price}</p>

                <div className="actions">
                  <button className="btn ghost">Edit</button>
                  <button className="btn ghost">Delete</button>
                </div>
              </div>
            ))}
          </div>
        </section>

      </div>
  </motion.main>

      
    </div>
  );
}
