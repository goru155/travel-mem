// src/auth/Login.jsx
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  signInWithEmailAndPassword,
  signInWithPopup,
  sendPasswordResetEmail,
} from "firebase/auth";
import { auth, googleProvider } from "../firebase";
import "../styles/theme.css";

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [loading, setLoading] = useState(false);
  const [notice, setNotice] = useState("");

  const handleSubmit = async (e) => {
  e.preventDefault();
  setLoading(true);
  setNotice("");

  try {
    await signInWithEmailAndPassword(auth, email.trim(), pass);

    // 🔥 critical: refresh to receive custom claims
    await auth.currentUser.getIdToken(true);

    // 🔥 always go here
    navigate("/dashboard", { replace: true });

  } catch (err) {
    setNotice(err.message || "Login failed");
  } finally {
    setLoading(false);
  }
};


  const handleGoogle = async () => {
  setLoading(true);
  setNotice("");

  try {
    await signInWithPopup(auth, googleProvider);

    await auth.currentUser.getIdToken(true);

    navigate("/dashboard", { replace: true });

  } catch (err) {
    setNotice(err.message || "Google sign-in failed");
  } finally {
    setLoading(false);
  }
};


  const handleReset = async () => {
    if (!email) {
      setNotice("Enter email first");
      return;
    }
    setLoading(true);
    setNotice("");

    try {
      await sendPasswordResetEmail(auth, email.trim());
      setNotice("Password email sent");
    } catch (err) {
      setNotice(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-bg">

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="login-card"
      >

        {/* BRAND */}
        <div className="login-title">
          <span className="emoji">🌍</span>
          <h1>TravelSpace</h1>
        </div>

        <p className="subtitle">Welcome back</p>

        {/* FORM */}
        <form className="login-form" onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="Email"
            required
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            required
            autoComplete="current-password"
            value={pass}
            onChange={(e) => setPass(e.target.value)}
          />

          <div className="row">
            <label className="remember">
              <input type="checkbox" />
              Remember me
            </label>

            <button
              type="button"
              className="forgot"
              onClick={handleReset}
              disabled={loading}
            >
              Forgot password?
            </button>
          </div>

          <button type="submit" className="login-btn" disabled={loading}>
            {loading ? "Signing in..." : "Login"}
          </button>
        </form>

        {/* OR */}
        <div className="or-wrap">
          <div className="line" />
          <span>OR</span>
          <div className="line" />
        </div>

        <button
          onClick={handleGoogle}
          disabled={loading}
          className="google-btn"
        >
          Continue with Google
        </button>

        {notice && <p className="notice">{notice}</p>}

        <p className="signup-line">
          Don’t have an account? <Link to="/signup">Sign up</Link>
        </p>
      </motion.div>
    </div>
  );
}