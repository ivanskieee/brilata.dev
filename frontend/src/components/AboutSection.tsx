"use client";

import { motion } from "framer-motion";

// ─── Data ────────────────────────────────────────────────────────────────────

const TAG  = "01 — About";
const TITLE    = "Who is Ivan?";
const SUBTITLE = "Builder at heart. Obsessed with craft.";

const CARDS = [
  {
    label: "Background",
    text: "Ivan is a BSIT graduate with 7 months of experience as a System Analyst, driven by growth and seeking opportunities to make a meaningful impact in the tech industry.",
  },
  {
    label: "Philosophy",
    text: "Great systems are invisible. The best technology fades into the background, empowering people without demanding their attention.",
  },
  {
    label: "Currently",
    text: "Building, shipping, and iterating. Always chasing the next hard problem worth solving — and finding elegant ways through it.",
  },
  {
    label: "Beyond Code",
    text: "When not coding, Ivan is deep in systems thinking, reading about architecture, or finding new ways to visualize complex ideas.",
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

// ─── Component ───────────────────────────────────────────────────────────────

export function AboutData() {
  return { tag: TAG, title: TITLE, subtitle: SUBTITLE, cardCount: CARDS.length };
}

export default function AboutSection() {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr" }}>
      {CARDS.map((card, i) => (
        <motion.div
          key={card.label}
          variants={staggerItem.variants}
          style={{
            padding: "40px 44px",
            borderRight: i % 2 === 0 ? "0.5px solid var(--border)" : "none",
            borderBottom: i < 2 ? "0.5px solid var(--border)" : "none",
            position: "relative",
            overflow: "hidden",
            transition: "background 0.22s",
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLElement).style.background =
              "var(--bg-hover, rgba(0,0,0,0.025))";
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLElement).style.background = "transparent";
          }}
        >
          {/* Ghost number */}
          <span
            style={{
              position: "absolute",
              bottom: "8px",
              right: "18px",
              fontFamily: "var(--font-display)",
              fontSize: "80px",
              fontWeight: 300,
              color: "var(--text-primary)",
              opacity: 0.03,
              lineHeight: 1,
              userSelect: "none",
              pointerEvents: "none",
            }}
          >
            {String(i + 1).padStart(2, "0")}
          </span>

          <p
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "9px",
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: "var(--text-accent)",
              marginBottom: "14px",
            }}
          >
            {card.label}
          </p>
          <p
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "12px",
              color: "var(--text-secondary)",
              lineHeight: 1.82,
              letterSpacing: "0.02em",
            }}
          >
            {card.text}
          </p>
        </motion.div>
      ))}
    </div>
  );
}