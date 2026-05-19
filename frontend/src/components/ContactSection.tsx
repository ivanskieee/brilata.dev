"use client";

import { motion } from "framer-motion";

// ─── Data ────────────────────────────────────────────────────────────────────

const TAG      = "05 — Contact";
const TITLE    = "Let's Work Together";
const SUBTITLE = "Open to the right opportunity.";

const EMAIL = "ibrilata.dev@gmail.com";

const INFO_CARDS = [
  {
    label: "Availability",
    text:  "Open to freelance projects, consulting engagements, and the right full-time opportunity. Serious inquiries only.",
    icon:  "⊙",
  },
  {
    label: "Response Time",
    text:  "Typically responds within 24 hours on weekdays. Clear, direct inquiries get the fastest replies.",
    icon:  "◷",
  },
  {
    label: "Socials",
    text:  "Find Ivan on GitHub, LinkedIn, and Twitter. Links available on request — drop an email first.",
    icon:  "⊞",
  },
];

const SOCIAL_LINKS = [
  { label: "GitHub",   href: "https://github.com",   handle: "@ibrilata" },
  { label: "LinkedIn", href: "https://linkedin.com",  handle: "in/ibrilata" },
  { label: "Twitter",  href: "https://twitter.com",   handle: "@ibrilata" },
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

export function ContactData() {
  return { tag: TAG, title: TITLE, subtitle: SUBTITLE, cardCount: INFO_CARDS.length + 1 };
}

export default function ContactSection() {
  return (
    <div style={{ display: "flex", flexDirection: "column" }}>

      {/* ── Featured email block ─────────────────────────────────────── */}
      <motion.div
        variants={staggerItem.variants}
        style={{
          padding: "52px 56px",
          borderBottom: "0.5px solid var(--border)",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Soft glow accent */}
        <div
          style={{
            position: "absolute",
            top: "-60px",
            right: "-60px",
            width: "240px",
            height: "240px",
            borderRadius: "50%",
            background: "var(--text-accent)",
            opacity: 0.04,
            filter: "blur(70px)",
            pointerEvents: "none",
          }}
        />

        <p
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "9px",
            letterSpacing: "0.22em",
            textTransform: "uppercase",
            color: "var(--text-accent)",
            marginBottom: "18px",
          }}
        >
          Email
        </p>

        <motion.a
          href={`mailto:${EMAIL}`}
          whileHover={{ x: 4 }}
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(18px, 2.6vw, 32px)",
            fontWeight: 300,
            color: "var(--text-primary)",
            letterSpacing: "-0.02em",
            textDecoration: "none",
            display: "block",
            marginBottom: "16px",
            transition: "color 0.2s",
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLElement).style.color = "var(--text-accent)";
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLElement).style.color = "var(--text-primary)";
          }}
        >
          {EMAIL} →
        </motion.a>

        <p
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "11px",
            color: "var(--text-secondary)",
            lineHeight: 1.72,
            maxWidth: "460px",
            letterSpacing: "0.02em",
          }}
        >
          The best way to reach Ivan for project inquiries, collaboration proposals,
          or just to say hello.
        </p>
      </motion.div>

      {/* ── Info trio ─────────────────────────────────────────────────── */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)" }}>
        {INFO_CARDS.map((card, i) => (
          <motion.div
            key={card.label}
            variants={staggerItem.variants}
            style={{
              padding: "32px 36px",
              borderRight:
                i < INFO_CARDS.length - 1 ? "0.5px solid var(--border)" : "none",
              transition: "background 0.2s",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.background =
                "var(--bg-hover, rgba(0,0,0,0.025))";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.background = "transparent";
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                marginBottom: "12px",
              }}
            >
              <span
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "14px",
                  color: "var(--text-accent)",
                  opacity: 0.7,
                }}
              >
                {card.icon}
              </span>
              <p
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "9px",
                  letterSpacing: "0.2em",
                  textTransform: "uppercase",
                  color: "var(--text-accent)",
                }}
              >
                {card.label}
              </p>
            </div>
            <p
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "11px",
                color: "var(--text-secondary)",
                lineHeight: 1.75,
                letterSpacing: "0.02em",
              }}
            >
              {card.text}
            </p>
          </motion.div>
        ))}
      </div>

      {/* ── Social links row ──────────────────────────────────────────── */}
      <motion.div
        variants={staggerItem.variants}
        style={{
          borderTop: "0.5px solid var(--border)",
          padding: "24px 56px",
          display: "flex",
          alignItems: "center",
          gap: "32px",
          flexWrap: "wrap",
        }}
      >
        {SOCIAL_LINKS.map((s) => (
          <motion.a
            key={s.label}
            href={s.href}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ y: -2 }}
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "3px",
              textDecoration: "none",
            }}
          >
            <span
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "9px",
                letterSpacing: "0.16em",
                textTransform: "uppercase",
                color: "var(--text-secondary)",
                opacity: 0.5,
              }}
            >
              {s.label}
            </span>
            <span
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "11px",
                color: "var(--text-accent)",
                letterSpacing: "0.06em",
                transition: "opacity 0.2s",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.opacity = "0.7";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.opacity = "1";
              }}
            >
              {s.handle}
            </span>
          </motion.a>
        ))}

        {/* Status pill pushed to the right */}
        <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: "10px" }}>
          <motion.div
            animate={{ opacity: [1, 0.3, 1] }}
            transition={{ repeat: Infinity, duration: 1.8 }}
            style={{
              width: 7,
              height: 7,
              borderRadius: "50%",
              background: "#28c840",
            }}
          />
          <span
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "10px",
              color: "var(--text-secondary)",
              letterSpacing: "0.12em",
            }}
          >
            OPEN TO OPPORTUNITIES · 2026
          </span>
        </div>
      </motion.div>
    </div>
  );
}