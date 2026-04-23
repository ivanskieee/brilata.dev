"use client";

import { motion } from "framer-motion";

interface ThemeToggleProps {
  dark: boolean;
  onToggle: () => void;
}

export default function ThemeToggle({ dark, onToggle }: ThemeToggleProps) {
  return (
    <motion.button
      onClick={onToggle}
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.6, duration: 0.4 }}
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.96 }}
      style={{
        position: "fixed",
        top: "24px",
        right: "24px",
        zIndex: 200,
        background: "var(--bg-card)",
        border: "0.5px solid var(--border-hover)",
        color: "var(--text-secondary)",
        fontFamily: "var(--font-mono)",
        fontSize: "10px",
        letterSpacing: "0.14em",
        textTransform: "uppercase",
        padding: "7px 16px",
        borderRadius: "20px",
        cursor: "pointer",
        display: "flex",
        alignItems: "center",
        gap: "7px",
        transition: "color 0.2s, border-color 0.2s",
        boxShadow: "0 2px 12px rgba(0,0,0,0.08)",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.color = "var(--text-primary)";
        e.currentTarget.style.borderColor = "var(--text-accent)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.color = "var(--text-secondary)";
        e.currentTarget.style.borderColor = "var(--border-hover)";
      }}
    >
      {/* Sun / Moon icon */}
      <span style={{ fontSize: "11px" }}>{dark ? "☀" : "◑"}</span>
      {dark ? "Light" : "Dark"}
    </motion.button>
  );
}