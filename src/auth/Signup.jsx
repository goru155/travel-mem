// src/auth/Signup.jsx
import React, { useState } from "react";
import { createUserWithEmailAndPassword, signInWithPopup } from "firebase/auth";
import { googleProvider, auth } from "../firebase";
import { useNavigate, Link } from "react-router-dom";
import { setDoc, doc, serverTimestamp } from "firebase/firestore";
import { db } from "../firebase";
import { motion } from "framer-motion";
import "../styles/theme.css";

export default function Signup() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);

  const signup = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErr("");

    try {
      const res = await createUserWithEmailAndPassword(auth, email, password);

      await setDoc(doc(db, "users", res.user.uid), {
        email,
        role: "customer",
        createdAt: serverTimestamp(),
      });

      navigate("/customer");
    } catch (error) {
      setErr(error.message);
    }
    setLoading(false);
  };

  const googleSignup = async () => {
  try {
    setLoading(true);

    googleProvider.setCustomParameters({ prompt: "select_account" });

    const res = await signInWithPopup(auth, googleProvider);

    await setDoc(doc(db, "users", res.user.uid), {
      email: res.user.email,
      role: "customer",
      createdAt: serverTimestamp(),
    });

    navigate("/customer");
  } catch (err) {
    setErr(err.message);
  }
  setLoading(false);
};

  return (
    <div className="login-bg no-top-padding">
      <motion.div
        initial={{ opacity: 0, y: 35 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: "easeOut" }}
        className="login-card"
      >
        <div className="login-title">
          <span className="emoji">🌍</span>
          <h1>TravelSpace</h1>
        </div>

        <p className="subtitle">Create your account</p>

        <form onSubmit={signup} className="login-form">
          <input
            type="email"
            required
            autoComplete="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            required
            autoComplete="new-password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button className="login-btn" disabled={loading}>
            {loading ? "Processing..." : "Create account"}
          </button>
        </form>

        <div className="or-wrap">
          <span className="line" />
          OR
          <span className="line" />
        </div>

        <button className="google-btn" onClick={googleSignup}>
          Continue with Google
        </button>

        {err && (
          <p className="notice" style={{ marginTop: 12 }}>
            {err}
          </p>
        )}

        <p className="signup-line" style={{ marginTop: 20 }}>
          Already have an account? <Link to="/">Sign in</Link>
        </p>
      </motion.div>
    </div>
  );
}
