// src/App.jsx
import React from "react";
import { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route, Navigate, useNavigate } from "react-router-dom";
import Login from "./auth/Login.jsx";
import Signup from "./auth/Signup.jsx";
import CustomerDashboard from "./pages/customer/Dashboard.jsx";
import DealerDashboard from "./pages/dealer/Dashboard.jsx";
import DealerAnalytics from "./pages/dealer/analytics.jsx";
import MapView from "./pages/shared/MapView.jsx";
import Unauthorized from "./pages/shared/Unauthorized.jsx";
import ProtectedRoute from "./auth/ProtectedRoute.jsx";
import { auth } from "./firebase";
import { getIdTokenResult } from "firebase/auth";
import "./App.css";

function RedirectToRole() {
  const navigate = useNavigate();

  React.useEffect(() => {
    async function run() {

  if (!auth.currentUser) {
    navigate("/", { replace: true });
    return;
  }

  try {
    const idTokenResult = await getIdTokenResult(auth.currentUser, true);
    const role = idTokenResult?.claims?.role;

    if (role === "dealer") {
      navigate("/dealer", { replace: true });
    } else {
      navigate("/customer", { replace: true });
    }

  } catch (err) {
    console.error(err);
    navigate("/customer", { replace: true });
  }
}

    run();
  }, [navigate]);

  // while deciding, render null (or a spinner)
  return null;
}

export default function App() {
  const getInitialTheme = () => {
  const stored = localStorage.getItem("theme");
  if (stored) return stored;

  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
};

const [theme, setTheme] = useState(getInitialTheme);

const toggleTheme = () => {
  setTheme((prev) => (prev === "dark" ? "light" : "dark"));
};

/* APPLY THEME + PAGE FADE */
useEffect(() => {
  const root = document.documentElement;

  root.classList.add("theme-changing");
  root.setAttribute("data-theme", theme);
  localStorage.setItem("theme", theme);

  const t = setTimeout(() => {
    root.classList.remove("theme-changing");
  }, 350);

  return () => clearTimeout(t);
}, [theme]);

/* SYNC WITH SYSTEM CHANGES */
useEffect(() => {
  const mq = window.matchMedia("(prefers-color-scheme: dark)");
  const handler = (e) => setTheme(e.matches ? "dark" : "light");

  mq.addEventListener("change", handler);
  return () => mq.removeEventListener("change", handler);
}, []);

  return (
    <BrowserRouter>
      <Routes>
        {/* public routes */}
        <Route path="/" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* convenience dashboard redirect that resolves role and navigates */}
        <Route path="/dashboard" element={<RedirectToRole />} />

        {/* protected customer route */}
        <Route
          path="/customer"
          element={
            <ProtectedRoute allowed={["customer"]}>
              <CustomerDashboard theme={theme} toggleTheme={toggleTheme} />
            </ProtectedRoute>
          }
        />

        <Route path="/dealer" element={<DealerDashboard />} />

        {/* protected dealer route 
        <Route
          path="/dealer"
          element={
            <ProtectedRoute allowed={["dealer"]}>
              <DealerDashboard theme={theme} toggleTheme={toggleTheme} />
            </ProtectedRoute>
          }
        />*/}


        {/* map and other pages */}
        <Route path="/map" element={<MapView />} />
        <Route path="/unauthorized" element={<Unauthorized />} />
        <Route path="/customer/profile" element={<div>Profile page</div>} />
        <Route path="/customer/settings" element={<div>Settings page</div>} />

        <Route
          path="/dealer/analytics"
          element={
            <ProtectedRoute allowed={["dealer"]}>
              <DealerAnalytics />
            </ProtectedRoute>
          }
        />

        {/* fallback to login (or a 404 component if you prefer) */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
