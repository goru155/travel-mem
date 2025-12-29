// src/auth/ProtectedRoute.jsx
import React from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "./AuthProvider";

function Spinner() {
  return (
    <div style={{ minHeight: "60vh", display: "grid", placeItems: "center" }}>
      <div style={{
        width: 44, height: 44, borderRadius: 22,
        border: "4px solid rgba(255,255,255,0.08)",
        borderTop: "4px solid var(--accent)",
        animation: "spin 1s linear infinite"
      }} />
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}

export default function ProtectedRoute({ children, allowed = [] }) {
  const { user, role, loading } = useAuth();

  // Wait until we know user's auth + role status
  if (loading) return <Spinner />;

  // Not authenticated
  if (!user) return <Navigate to="/" replace />;

  // If allowed list is provided and user's role is known but not allowed
  if (allowed.length > 0 && (!role || !allowed.includes(role))) {
    return <Navigate to="/unauthorized" replace />;
  }

  // All good
  return children;
}