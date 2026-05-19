"use client";

import { motion } from "framer-motion";

// ─── Data ────────────────────────────────────────────────────────────────────

const TAG      = "03 — Skills";
const TITLE    = "Technical Toolkit";
const SUBTITLE = "Full-stack, and eager to build.";

const SKILL_ROWS = [
  {
    label: "Languages",
    blurb: "JavaScript, TypeScript, PHP, Ruby — comfortable across the stack, picking the right tool for the job.",
    tags:  ["JavaScript", "TypeScript", "PHP", "Ruby"],
    proficiency: [90, 85, 75, 70],
  },
  {
    label: "Frameworks",
    blurb: "Next.js, Node.js, Ruby on Rails — building fast, scalable web apps from frontend to backend.",
    tags:  ["Next.js", "Node.js", "Ruby on Rails"],
    proficiency: [85, 88, 72],
  },
  {
    label: "Database",
    blurb: "MySQL — designing clean schemas, writing efficient queries, and keeping data reliable.",
    tags:  ["MySQL"],
    proficiency: [80],
  },
  {
    label: "Strengths",
    blurb: "Passionate, adaptable, and proficient with AI tools — always learning and growing with every project.",
    tags:  ["Systems Thinking", "AI Tooling", "Adaptability", "Shipping Fast"],
    proficiency: [88, 82, 90, 85],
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

export function SkillsData() {
  return { tag: TAG, title: TITLE, subtitle: SUBTITLE, cardCount: SKILL_ROWS.length };
}

export default function SkillsSection() {
  return (
    <div style={{ display: "flex", flexDirection: "column" }}>
      {SKILL_ROWS.map((row, i) => (
        <motion.div
          key={row.label}
          variants={staggerItem.variants}
          style={{
            display: "grid",
            gridTemplateColumns: "200px 1fr",
            borderBottom:
              i < SKILL_ROWS.length - 1 ? "0.5px solid var(--border)" : "none",
            minHeight: "96px",
          }}
        >
          {/* Left label column */}
          <div
            style={{
              borderRight: "0.5px solid var(--border)",
              padding: "28px 32px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
            }}
          >
            <p
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "9px",
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                color: "var(--text-accent)",
                marginBottom: "6px",
              }}
            >
              {row.label}
            </p>
            <p
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "10px",
                color: "var(--text-secondary)",
                opacity: 0.45,
                letterSpacing: "0.06em",
              }}
            >
              {row.tags.length} items
            </p>
          </div>

          {/* Right tag + bar column */}
          <div
            style={{
              padding: "24px 40px",
              display: "flex",
              flexDirection: "column",
              gap: "14px",
              justifyContent: "center",
            }}
          >
            {/* Skill tags */}
            <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
              {row.tags.map((tag, ti) => (
                <motion.span
                  key={tag}
                  whileHover={{ scale: 1.05, y: -1 }}
                  title={`${row.proficiency[ti]}%`}
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "10px",
                    letterSpacing: "0.08em",
                    color: "var(--text-primary)",
                    border: "0.5px solid var(--border-hover)",
                    borderRadius: "5px",
                    padding: "5px 12px",
                    cursor: "default",
                    transition: "border-color 0.2s, color 0.2s",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.borderColor =
                      "var(--text-accent)";
                    (e.currentTarget as HTMLElement).style.color =
                      "var(--text-accent)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.borderColor =
                      "var(--border-hover)";
                    (e.currentTarget as HTMLElement).style.color =
                      "var(--text-primary)";
                  }}
                >
                  {tag}
                </motion.span>
              ))}
            </div>

            {/* Proficiency micro-bars */}
            <div style={{ display: "flex", flexDirection: "column", gap: "5px" }}>
              {row.tags.map((tag, ti) => (
                <div
                  key={tag}
                  style={{ display: "flex", alignItems: "center", gap: "8px" }}
                >
                  <span
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: "8px",
                      color: "var(--text-secondary)",
                      opacity: 0.5,
                      width: "80px",
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                    }}
                  >
                    {tag}
                  </span>
                  <div
                    style={{
                      flex: 1,
                      height: "2px",
                      background: "var(--border)",
                      borderRadius: "2px",
                      overflow: "hidden",
                    }}
                  >
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${row.proficiency[ti]}%` }}
                      transition={{ duration: 0.9, delay: 0.2 + ti * 0.08, ease: EASE }}
                      style={{
                        height: "100%",
                        background: "var(--text-accent)",
                        opacity: 0.65,
                        borderRadius: "2px",
                      }}
                    />
                  </div>
                  <span
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: "8px",
                      color: "var(--text-accent)",
                      opacity: 0.55,
                      width: "28px",
                      textAlign: "right",
                    }}
                  >
                    {row.proficiency[ti]}%
                  </span>
                </div>
              ))}
            </div>

            {/* Blurb */}
            <p
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "11px",
                color: "var(--text-secondary)",
                lineHeight: 1.72,
                letterSpacing: "0.02em",
                opacity: 0.65,
              }}
            >
              {row.blurb}
            </p>
          </div>
        </motion.div>
      ))}
    </div>
  );
}