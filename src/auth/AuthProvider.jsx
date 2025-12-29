// src/auth/AuthProvider.jsx
import React, { createContext, useContext, useEffect, useState } from "react";
import { onIdTokenChanged } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { auth, db } from "../firebase";

const AuthContext = createContext();
export const useAuth = () => useContext(AuthContext);

export default function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [role, setRole] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fires when auth state or ID token changes (claims refresh)
    const unsub = onIdTokenChanged(auth, async (u) => {
      setLoading(true);
      setUser(u || null);
      setRole(null);

      if (!u) {
        // signed out
        setLoading(false);
        return;
      }

      try {
        // 1) Prefer custom claim on token (fast & secure)
        const idTokenResult = await u.getIdTokenResult();
        if (idTokenResult?.claims?.role) {
          setRole(idTokenResult.claims.role);
          setLoading(false);
          return;
        }

        // 2) Fallback: read users/{uid} document
        const snap = await getDoc(doc(db, "users", u.uid));
        if (snap.exists() && snap.data()?.role) {
          setRole(snap.data().role);
        } else {
          setRole(null);
        }
      } catch (err) {
        console.warn("AuthProvider error resolving role:", err);
        setRole(null);
      } finally {
        setLoading(false);
      }
    });

    return () => unsub();
  }, []);

  return (
    <AuthContext.Provider value={{ user, role, loading }}>
      {children}
    </AuthContext.Provider>
  );
}