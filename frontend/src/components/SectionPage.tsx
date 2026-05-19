"use client";

import { motion, AnimatePresence } from "framer-motion";
import type { SectionKey } from "../App";

// ─── Section component imports ────────────────────────────────────────────────
import AboutSection,    { AboutData }    from "./AboutSection";
import EducationSection,{ EducationData } from "./EducationSection";
import SkillsSection,   { SkillsData }   from "./SkillsSection";
import ProjectSection, { ProjectsData } from "./ProjectSection";
import ContactSection,  { ContactData }  from "./ContactSection";

// ─── Section meta (sourced from each section's own data export) ───────────────

type SectionMeta = { tag: string; title: string; subtitle: string; cardCount: number };

const SECTION_META: Record<SectionKey, SectionMeta> = {
  About:     AboutData(),
  Education: EducationData(),
  Skills:    SkillsData(),
  Projects:  ProjectsData(),
  Contact:   ContactData(),
};

const SECTION_KEYS: SectionKey[] = ["About", "Education", "Skills", "Projects", "Contact"];

// ─── Animation helpers ────────────────────────────────────────────────────────

type Ease = [number, number, number, number];
const EASE: Ease = [0.22, 1, 0.36, 1];

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.48, delay, ease: EASE },
});

const staggerContainer = {
  initial: "hidden",
  animate: "show",
  variants: {
    hidden: {},
    show: { transition: { staggerChildren: 0.07, delayChildren: 0.12 } },
  },
};

const staggerItem = {
  variants: {
    hidden: { opacity: 0, y: 18 },
    show:   { opacity: 1, y: 0, transition: { duration: 0.42, ease: EASE } },
  },
};

// ─── Section renderer ─────────────────────────────────────────────────────────

function SectionContent({ section }: { section: SectionKey }) {
  switch (section) {
    case "About":     return <AboutSection />;
    case "Education": return <EducationSection />;
    case "Skills":    return <SkillsSection />;
    case "Projects":  return <ProjectSection />;
    case "Contact":   return <ContactSection />;
  }
}

// ─── Props ────────────────────────────────────────────────────────────────────

interface SectionPageProps {
  section: SectionKey;
  onBack: () => void;
}

// ─── Main ─────────────────────────────────────────────────────────────────────

export default function SectionPage({ section, onBack }: SectionPageProps) {
  const meta = SECTION_META[section];
  const idx  = SECTION_KEYS.indexOf(section) + 1;

  return (
    <div style={{ minHeight: "100vh", position: "relative", overflow: "hidden" }}>

      {/* Grid texture */}
      <div style={{
        position: "fixed", inset: 0,
        backgroundImage: "radial-gradient(circle at 1px 1px, var(--border) 1px, transparent 0)",
        backgroundSize: "40px 40px",
        opacity: 0.4, pointerEvents: "none", zIndex: 0,
      }} />

      {/* ── Top nav ───────────────────────────────────────────────────── */}
      <motion.nav
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        style={{
          position: "sticky", top: 0, zIndex: 40,
          display: "flex", alignItems: "center",
          height: "52px",
          borderBottom: "0.5px solid var(--border)",
          background: "var(--bg)",
          backdropFilter: "blur(12px)",
        }}
      >
        {/* Back button */}
        <motion.button
          onClick={onBack}
          whileHover={{ x: -2 }}
          whileTap={{ scale: 0.95 }}
          style={{
            height: "100%", padding: "0 24px",
            display: "flex", alignItems: "center", gap: "10px",
            background: "transparent", border: "none",
            borderRight: "0.5px solid var(--border)",
            cursor: "pointer",
            fontFamily: "var(--font-mono)", fontSize: "10px",
            letterSpacing: "0.14em", textTransform: "uppercase",
            color: "var(--text-secondary)", transition: "color 0.2s",
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLButtonElement).style.color = "var(--text-primary)";
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLButtonElement).style.color = "var(--text-secondary)";
          }}
        >
          <svg width="12" height="10" viewBox="0 0 12 10" fill="none">
            <path
              d="M5 1L1 5M1 5L5 9M1 5H11"
              stroke="currentColor" strokeWidth="1"
              strokeLinecap="round" strokeLinejoin="round"
            />
          </svg>
          back
        </motion.button>

        {/* Breadcrumb */}
        <div style={{ padding: "0 20px", flex: 1, display: "flex", alignItems: "center", gap: "8px" }}>
          <span style={{
            fontFamily: "var(--font-mono)", fontSize: "9px",
            color: "var(--text-secondary)", letterSpacing: "0.12em", opacity: 0.45,
          }}>
            ivan.dev
          </span>
          <span style={{ fontFamily: "var(--font-mono)", fontSize: "9px", color: "var(--text-secondary)", opacity: 0.3 }}>
            /
          </span>
          <AnimatePresence mode="wait">
            <motion.span
              key={section}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.2 }}
              style={{
                fontFamily: "var(--font-mono)", fontSize: "10px",
                color: "var(--text-accent)", letterSpacing: "0.12em",
              }}
            >
              {section.toLowerCase()}
            </motion.span>
          </AnimatePresence>
        </div>

        {/* Progress pills + index */}
        <div style={{ display: "flex", alignItems: "center", gap: "4px", paddingRight: "24px" }}>
          {SECTION_KEYS.map((k) => (
            <div
              key={k}
              title={k}
              style={{
                height: "3px", borderRadius: "2px",
                width: k === section ? "22px" : "6px",
                background:
                  k === section ? "var(--text-accent)" : "var(--border-hover)",
                transition: "width 0.35s ease, background 0.25s",
              }}
            />
          ))}
          <span style={{
            fontFamily: "var(--font-mono)", fontSize: "9px",
            color: "var(--text-secondary)", letterSpacing: "0.12em",
            marginLeft: "10px", opacity: 0.45,
          }}>
            {String(idx).padStart(2, "0")} / 05
          </span>
        </div>
      </motion.nav>

      {/* ── Split layout ───────────────────────────────────────────────── */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "280px 1fr",
        minHeight: "calc(100vh - 52px)",
        position: "relative", zIndex: 1,
      }}>

        {/* ── LEFT sidebar ──────────────────────────────────────────────── */}
        <div style={{
          borderRight: "0.5px solid var(--border)",
          position: "sticky", top: "52px",
          height: "calc(100vh - 52px)",
          padding: "40px 32px",
          display: "flex", flexDirection: "column",
          overflow: "hidden",
        }}>

          {/* Rotated marker */}
          <div style={{
            position: "absolute", top: "56px", left: "-28px",
            transform: "rotate(-90deg)", transformOrigin: "right center",
          }}>
            <span style={{
              fontFamily: "var(--font-mono)", fontSize: "9px",
              letterSpacing: "0.26em", textTransform: "uppercase",
              color: "var(--text-secondary)", opacity: 0.35,
            }}>
              § section · {String(idx).padStart(2, "0")}
            </span>
          </div>

          {/* Tag */}
          <motion.p {...fadeUp(0.05)} style={{
            fontFamily: "var(--font-mono)", fontSize: "9px",
            letterSpacing: "0.22em", textTransform: "uppercase",
            color: "var(--text-accent)", marginBottom: "14px",
          }}>
            {meta.tag}
          </motion.p>

          {/* Title */}
          <AnimatePresence mode="wait">
            <motion.h2
              key={section + "-title"}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35, ease: EASE }}
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(22px, 2.4vw, 34px)", fontWeight: 300,
                color: "var(--text-primary)", lineHeight: 1.1,
                letterSpacing: "-0.025em", marginBottom: "16px",
              }}
            >
              {meta.title}
            </motion.h2>
          </AnimatePresence>

          {/* Subtitle */}
          <motion.p {...fadeUp(0.14)} style={{
            fontFamily: "var(--font-mono)", fontSize: "11px",
            color: "var(--text-secondary)", lineHeight: 1.65,
            letterSpacing: "0.02em", marginBottom: "32px",
          }}>
            {meta.subtitle}
          </motion.p>

          {/* Divider */}
          <motion.div
            initial={{ scaleX: 0, originX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.2, duration: 0.45, ease: EASE }}
            style={{ height: "0.5px", background: "var(--border)", marginBottom: "28px" }}
          />

          {/* Entry count */}
          <motion.p {...fadeUp(0.24)} style={{
            fontFamily: "var(--font-mono)", fontSize: "9px",
            color: "var(--text-secondary)", letterSpacing: "0.16em",
            textTransform: "uppercase", opacity: 0.45, marginBottom: "6px",
          }}>
            entries
          </motion.p>
          <motion.span {...fadeUp(0.27)} style={{
            fontFamily: "var(--font-display)", fontSize: "54px",
            fontWeight: 300, color: "var(--text-primary)",
            letterSpacing: "-0.04em", lineHeight: 1, opacity: 0.1,
          }}>
            {String(meta.cardCount).padStart(2, "0")}
          </motion.span>

          {/* Spacer + animated scan bar */}
          <div style={{ flex: 1 }} />
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            style={{
              width: "100%", height: "1px",
              background: "var(--border)", overflow: "hidden", position: "relative",
            }}
          >
            <motion.div
              style={{
                position: "absolute", top: 0, left: 0,
                height: "100%", width: "40px",
                background: "var(--text-accent)", opacity: 0.55,
              }}
              animate={{ x: ["-40px", "320px"] }}
              transition={{ repeat: Infinity, duration: 2.4, ease: "linear" }}
            />
          </motion.div>
        </div>

        {/* ── RIGHT content ─────────────────────────────────────────────── */}
        <AnimatePresence mode="wait">
          <motion.div
            key={section}
            {...staggerContainer}
            style={{ display: "flex", flexDirection: "column" }}
          >
            <SectionContent section={section} />

            {/* Footer */}
            <motion.div
              variants={staggerItem.variants}
              style={{
                marginTop: "auto",
                borderTop: "0.5px solid var(--border)",
                padding: "16px 40px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <span style={{
                fontFamily: "var(--font-mono)", fontSize: "9px",
                color: "var(--text-secondary)", letterSpacing: "0.12em",
                textTransform: "uppercase", opacity: 0.38,
              }}>
                ivan · portfolio · 2026
              </span>
              <span style={{
                fontFamily: "var(--font-mono)", fontSize: "9px",
                color: "var(--text-accent)", letterSpacing: "0.12em", opacity: 0.55,
              }}>
                {section.toLowerCase()}.tsx
              </span>
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}