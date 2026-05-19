"use client";

import { motion } from "framer-motion";

// ─── Data ────────────────────────────────────────────────────────────────────

const TAG      = "02 — Education";
const TITLE    = "Academic Journey";
const SUBTITLE = "Formal foundations, self-taught depth.";

const CARDS = [
  {
    label: "Degree",
    year:  "2020–2024",
    text:  "Bachelor of Science in Information Technology — focused on software engineering, algorithms, data structures, and system design.",
  },
  {
    label: "Certifications",
    year:  "Ongoing",
    text:  "Continuously expanding through certifications in machine learning, cloud architecture and modern web frameworks.",
  },
  {
    label: "Self-Taught",
    year:  "Always",
    text:  "A significant portion of Ivan's expertise comes from building real projects — shipping, breaking, fixing, and iterating in production.",
  },
  {
    label: "Learning Style",
    year:  "Daily",
    text:  "Hands-on by nature. Ivan believes the deepest understanding comes from doing, not just reading or watching.",
  },
];

// ─── Animation helpers ────────────────────────────────────────────────────────

type Ease = [number, number, number, number];
const EASE: Ease = [0.22, 1, 0.36, 1];

const staggerItem = {
  variants: {
    hidden: { opacity: 0, y: 18 },
    show:   { opacity: 1, y: 0, transition: { duration: 0.42, ease: EASE } },
  },
};

// ─── Exports ─────────────────────────────────────────────────────────────────

export function EducationData() {
  return { tag: TAG, title: TITLE, subtitle: SUBTITLE, cardCount: CARDS.length };
}

export default function EducationSection() {
  return (
    <div style={{ padding: "40px 52px 48px", position: "relative" }}>
      {/* Vertical timeline rail */}
      <div
        style={{
          position: "absolute",
          left: "75px",
          top: "40px",
          bottom: "48px",
          width: "0.5px",
          background: "var(--border)",
        }}
      />

      <div style={{ display: "flex", flexDirection: "column" }}>
        {CARDS.map((card, i) => (
          <motion.div
            key={card.label}
            variants={staggerItem.variants}
            style={{
              display: "grid",
              gridTemplateColumns: "52px 1fr",
              gap: "28px",
              position: "relative",
            }}
          >
            {/* Timeline dot + year */}
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                paddingTop: "5px",
                gap: "6px",
              }}
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.18 + i * 0.1, duration: 0.28, ease: EASE }}
                style={{
                  width: "9px",
                  height: "9px",
                  borderRadius: "50%",
                  border: "1.5px solid var(--text-accent)",
                  background: "var(--bg)",
                  flexShrink: 0,
                  position: "relative",
                  zIndex: 1,
                }}
              />
              <span
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "8px",
                  color: "var(--text-accent)",
                  letterSpacing: "0.06em",
                  opacity: 0.6,
                  writingMode: "vertical-rl",
                  textOrientation: "mixed",
                  transform: "rotate(180deg)",
                  whiteSpace: "nowrap",
                }}
              >
                {card.year}
              </span>
            </div>

            {/* Card body */}
            <div
              style={{
                paddingBottom: i < CARDS.length - 1 ? "36px" : "0",
                borderBottom:
                  i < CARDS.length - 1 ? "0.5px solid var(--border)" : "none",
              }}
            >
              <p
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "9px",
                  letterSpacing: "0.2em",
                  textTransform: "uppercase",
                  color: "var(--text-accent)",
                  marginBottom: "10px",
                }}
              >
                {card.label}
              </p>
              <p
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "12px",
                  color: "var(--text-secondary)",
                  lineHeight: 1.8,
                  letterSpacing: "0.02em",
                  maxWidth: "540px",
                }}
              >
                {card.text}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}