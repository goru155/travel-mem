import { motion, AnimatePresence } from "framer-motion";
import { Sun, Moon } from "lucide-react";

export default function ThemeToggle({ theme, toggleTheme }) {
  return (
    <motion.button
      onClick={toggleTheme}
      aria-label="Toggle theme"
      whileHover={{ boxShadow: "0 0 16px rgba(73,214,196,0.6)" }}
      whileTap={{ scale: 0.9 }}
      transition={{ type: "spring", stiffness: 260, damping: 18 }}
      style={{
        background: "var(--panel)",
        border: "1px solid var(--border)",
        borderRadius: "999px",
        width: 44,
        height: 44,
        display: "grid",
        placeItems: "center",
        cursor: "pointer",
        position: "relative",
        overflow: "hidden"
      }}
    >
      <AnimatePresence mode="wait" initial={false}>
        {theme === "dark" ? (
          /* 🌙 MOON */
          <motion.div
            key="moon"
            initial={{ rotate: -90, scale: 0.6, opacity: 0 }}
            animate={{ rotate: 0, scale: 1, opacity: 1 }}
            exit={{ rotate: 90, scale: 0.6, opacity: 0 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
          >
            <Moon size={18} />
          </motion.div>
        ) : (
          /* ☀️ SUN */
            <motion.div
                key="sun"
                initial={{ scale: 0.6, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.6, opacity: 0 }}
                transition={{ duration: 0.35 }}
                style={{ position: "relative" }}
            >
            <motion.div
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 10, ease: "linear" }}
                style={{ display: "grid", placeItems: "center" }}
            >
            <Sun size={18} />
            </motion.div>
            </motion.div>
        )}
      </AnimatePresence>
    </motion.button>
  );
}
