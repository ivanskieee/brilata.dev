"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { SectionKey } from "../App";

const lines = [
  "Hi, it's Ivan.",
  "An Aspiring Software Engineer.",
  "I build systems that work.",
  "Ask me anything.",
];

const sections: SectionKey[] = ["About", "Education", "Skills", "Projects", "Contact"];

interface HeroProps {
  onSelect: (section: SectionKey) => void;
}

export default function Hero({ onSelect }: HeroProps) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % lines.length);
    }, 3200);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        padding: "40px 24px",
        position: "relative",
      }}
    >
      {/* Subtle grid bg texture */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "radial-gradient(circle at 1px 1px, var(--border) 1px, transparent 0)",
          backgroundSize: "40px 40px",
          opacity: 0.6,
          pointerEvents: "none",
        }}
      />

      {/* Eyebrow */}
      <motion.p
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1, duration: 0.5 }}
        style={{
          fontFamily: "var(--font-mono)",
          fontSize: "10px",
          letterSpacing: "0.22em",
          textTransform: "uppercase",
          color: "var(--text-accent)",
          marginBottom: "20px",
          position: "relative",
        }}
      >
        Portfolio · 2026
      </motion.p>

      {/* Rotating headline */}
      <div style={{ height: "72px", overflow: "hidden", marginBottom: "16px", position: "relative" }}>
        <AnimatePresence mode="wait">
          <motion.h1
            key={index}
            initial={{ opacity: 0, y: 20, filter: "blur(8px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -20, filter: "blur(8px)" }}
            transition={{ duration: 0.4 }}
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(32px, 5.5vw, 56px)",
              fontWeight: 400,
              color: "var(--text-primary)",
              lineHeight: 1.15,
              position: "relative",
            }}
          >
            {lines[index]}
          </motion.h1>
        </AnimatePresence>
      </div>

      {/* Sub */}
      <motion.p
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.5 }}
        style={{
          fontFamily: "var(--font-mono)",
          fontSize: "11px",
          letterSpacing: "0.08em",
          color: "var(--text-secondary)",
          marginBottom: "40px",
        }}
      >
        Builder · Systems Thinker · Problem Solver
      </motion.p>

      {/* Animated bar */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        style={{
          width: "160px",
          height: "1px",
          background: "var(--border-hover)",
          margin: "0 auto 40px",
          overflow: "hidden",
          position: "relative",
        }}
      >
        <motion.div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            height: "100%",
            width: "60px",
            background: "var(--bar-inner)",
          }}
          animate={{ x: ["-60px", "220px"] }}
          transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
        />
      </motion.div>

      {/* Buttons */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.5 }}
        style={{ display: "flex", flexWrap: "wrap", gap: "10px", justifyContent: "center" }}
      >
        {sections.map((item, i) => (
          <motion.button
            key={item}
            onClick={() => onSelect(item)}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55 + i * 0.06 }}
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.96 }}
            style={{
              padding: "10px 24px",
              borderRadius: "32px",
              border: "0.5px solid var(--border-hover)",
              background: "transparent",
              color: "var(--text-primary)",
              fontFamily: "var(--font-mono)",
              fontSize: "11px",
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              cursor: "pointer",
              transition: "border-color 0.25s, color 0.25s, box-shadow 0.25s",
              position: "relative",
              overflow: "hidden",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLButtonElement).style.borderColor = "var(--text-accent)";
              (e.currentTarget as HTMLButtonElement).style.color = "var(--text-accent)";
              (e.currentTarget as HTMLButtonElement).style.boxShadow = "var(--shadow-btn)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.borderColor = "var(--border-hover)";
              (e.currentTarget as HTMLButtonElement).style.color = "var(--text-primary)";
              (e.currentTarget as HTMLButtonElement).style.boxShadow = "none";
            }}
          >
            {item}
            <span style={{ marginLeft: "6px", opacity: 0.5 }}>→</span>
          </motion.button>
        ))}
      </motion.div>

      {/* Bottom hint */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        style={{
          position: "absolute",
          bottom: "32px",
          fontFamily: "var(--font-mono)",
          fontSize: "10px",
          color: "var(--text-secondary)",
          letterSpacing: "0.12em",
        }}
      >
        click a section to explore
      </motion.p>
    </section>
  );
}