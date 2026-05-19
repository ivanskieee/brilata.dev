"use client";

import { motion } from "framer-motion";

// ─── Data ────────────────────────────────────────────────────────────────────

const TAG      = "04 — Projects";
const TITLE    = "Things I've Built";
const SUBTITLE = "Shipped solo and in teams.";

export type Project = {
  label:  string;
  desc:   string;
  stack:  string[];
  type:   "solo" | "team";
  status: "shipped" | "in-progress" | "archived";
};

const PROJECTS: Project[] = [
  {
    label:  "Records Management System",
    desc:   "A system to organize, store, and manage digital records efficiently across departments.",
    stack:  ["JavaScript", "Node.js", "MySQL"],
    type:   "team",
    status: "shipped",
  },
  {
    label:  "Business Permit System",
    desc:   "A system to process and manage business permit applications for local government.",
    stack:  ["TypeScript", "Node.js", "MySQL"],
    type:   "team",
    status: "shipped",
  },
  {
    label:  "CRM System",
    desc:   "A system to manage customer data, pipelines, and business relationships at scale.",
    stack:  ["TypeScript", "Next.js", "MySQL"],
    type:   "team",
    status: "shipped",
  },
  {
    label:  "Queueing System",
    desc:   "A real-time queuing system for MIS to track the progress of papers through stages.",
    stack:  ["PHP", "JavaScript", "MySQL"],
    type:   "solo",
    status: "shipped",
  },
  {
    label:  "IMS Cake Shop",
    desc:   "An inventory management system built for a cake shop to track stock and sales.",
    stack:  ["PHP", "JavaScript", "MySQL"],
    type:   "solo",
    status: "shipped",
  },
  {
    label:  "SPC Evaluation System",
    desc:   "A reimagined evaluation system for San Pablo Colleges with modern UX.",
    stack:  ["PHP", "JavaScript", "MySQL"],
    type:   "team",
    status: "shipped",
  },
  {
    label:  "Lantern",
    desc:   "A chatbot that lights the way to your thoughts — conversational journaling.",
    stack:  ["Ruby", "JavaScript", "MySQL"],
    type:   "solo",
    status: "shipped",
  },
  {
    label:  "Sales Dashboard",
    desc:   "A functional sales dashboard built for a real client with live data visualisation.",
    stack:  ["Ruby", "MySQL"],
    type:   "solo",
    status: "shipped",
  },
];

// ─── Status badge ─────────────────────────────────────────────────────────────

const STATUS_COLOR: Record<Project["status"], string> = {
  shipped:      "#28c840",
  "in-progress": "#febc2e",
  archived:     "#888",
};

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

export function ProjectsData() {
  return { tag: TAG, title: TITLE, subtitle: SUBTITLE, cardCount: PROJECTS.length };
}

export default function ProjectsSection() {
  return (
    <div style={{ display: "flex", flexDirection: "column" }}>
      {PROJECTS.map((project, i) => (
        <motion.div
          key={project.label}
          variants={staggerItem.variants}
          style={{
            display: "grid",
            gridTemplateColumns: "64px 1fr",
            borderBottom: "0.5px solid var(--border)",
            transition: "background 0.2s",
            cursor: "default",
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLElement).style.background =
              "var(--bg-hover, rgba(0,0,0,0.025))";
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLElement).style.background = "transparent";
          }}
        >
          {/* Index column */}
          <div
            style={{
              borderRight: "0.5px solid var(--border)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <span
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "18px",
                fontWeight: 300,
                color: "var(--text-primary)",
                opacity: 0.18,
                letterSpacing: "-0.02em",
              }}
            >
              {String(i + 1).padStart(2, "0")}
            </span>
          </div>

          {/* Content column */}
          <div
            style={{
              padding: "22px 36px",
              display: "flex",
              flexDirection: "column",
              gap: "10px",
            }}
          >
            {/* Title row */}
            <div
              style={{
                display: "flex",
                alignItems: "flex-start",
                justifyContent: "space-between",
                gap: "16px",
                flexWrap: "wrap",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                {/* Status dot */}
                <div
                  style={{
                    width: "6px",
                    height: "6px",
                    borderRadius: "50%",
                    background: STATUS_COLOR[project.status],
                    flexShrink: 0,
                  }}
                  title={project.status}
                />
                <h4
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "15px",
                    fontWeight: 400,
                    color: "var(--text-primary)",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {project.label}
                </h4>
                {/* Type badge */}
                <span
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "8px",
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    color: "var(--text-secondary)",
                    border: "0.5px solid var(--border)",
                    borderRadius: "3px",
                    padding: "2px 6px",
                    opacity: 0.6,
                  }}
                >
                  {project.type}
                </span>
              </div>

              {/* Stack tags */}
              <div
                style={{
                  display: "flex",
                  gap: "5px",
                  flexWrap: "wrap",
                  justifyContent: "flex-end",
                }}
              >
                {project.stack.map((t) => (
                  <span
                    key={t}
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: "9px",
                      letterSpacing: "0.08em",
                      color: "var(--text-accent)",
                      border: "0.5px solid var(--border)",
                      borderRadius: "3px",
                      padding: "2px 7px",
                    }}
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {/* Description */}
            <p
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "11px",
                color: "var(--text-secondary)",
                lineHeight: 1.75,
                letterSpacing: "0.02em",
              }}
            >
              {project.desc}
            </p>
          </div>
        </motion.div>
      ))}
    </div>
  );
}