"use client";

import { motion } from "framer-motion";
import type { SectionKey } from "../App";

interface SectionPageProps {
  section: SectionKey;
  onBack: () => void;
}

const SECTION_DATA: Record<
  SectionKey,
  {
    tag: string;
    title: string;
    subtitle: string;
    cards: { label: string; text: string }[];
  }
> = {
  About: {
    tag: "01 — About",
    title: "Who is Ivan?",
    subtitle: "Builder at heart. Obsessed with craft.",
    cards: [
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
    ],
  },
  Education: {
    tag: "02 — Education",
    title: "Academic Journey",
    subtitle: "Formal foundations, self-taught depth.",
    cards: [
      {
        label: "Degree",
        text: "Bachelor of Science in Information Technology — focused on software engineering, algorithms, data structures, and system design.",
      },
      {
        label: "Certifications",
        text: "Continuously expanding through certifications in machine learning, cloud architecture and modern web frameworks.",
      },
      {
        label: "Self-Taught",
        text: "A significant portion of Ivan's expertise comes from building real projects — shipping, breaking, fixing, and iterating in production.",
      },
      {
        label: "Learning Style",
        text: "Hands-on by nature. Ivan believes the deepest understanding comes from doing, not just reading or watching.",
      },
    ],
  },
  Skills: {
    tag: "03 — Skills",
    title: "Technical Toolkit",
    subtitle: "Full-stack, and eager to build.",
    cards: [
      {
        label: "Languages",
        text: "JavaScript, TypeScript, PHP, Ruby — comfortable across the stack, picking the right tool for the job.",
      },
      {
        label: "Frameworks",
        text: "Next.js, Node.js, Ruby on Rails — building fast, scalable web apps from frontend to backend.",
      },
      {
        label: "Database",
        text: "MySQL — designing clean schemas, writing efficient queries, and keeping data reliable.",
      },
      {
        label: "Strengths",
        text: "Passionate, adaptable, and proficient with AI tools — always learning and growing with every project.",
      },
    ],
  },
  Projects: {
    tag: "04 — Projects",
    title: "Things I've Built",
    subtitle: "Shipped solo and in teams.",
    cards: [
      {
        label: "Records Management System",
        text: "A system to organize, store, and manage digital records. Built with JavaScript, Node.js, and MySQL.",
      },
      {
        label: "Business Permit System",
        text: "A system to process and manage business permit applications. Built with TypeScript, Node.js, and MySQL.",
      },
      {
        label: "CRM System",
        text: "A system to manage customer data and business relationships. Built with TypeScript, Next.js, and MySQL.",
      },
      {
        label: "Queueing System",
        text: "A real-time queuing system for MIS to track the progress of papers. Built with PHP, JavaScript, and MySQL.",
      },
      {
        label: "IMS Cake Shop",
        text: "An inventory management system built for a cake shop. Built with PHP, JavaScript, and MySQL.",
      },
      {
        label: "SPC Evaluation System",
        text: "A reimagined evaluation system for San Pablo Colleges. Built with PHP, JavaScript, and MySQL.",
      },
      {
        label: "Lantern",
        text: "A chatbot that lights the way to your thoughts. Built with Ruby, JavaScript, and MySQL.",
      },
      {
        label: "Sales Dashboard",
        text: "A functional sales dashboard built for a real client. Built with Ruby and MySQL.",
      },
    ],
  },
  Contact: {
    tag: "05 — Contact",
    title: "Let's Work Together",
    subtitle: "Open to the right opportunity.",
    cards: [
      {
        label: "Email",
        text: "ibrilata.dev@gmail.com — the best way to reach Ivan for project inquiries, collaboration proposals, or just to say hello.",
      },
      {
        label: "Availability",
        text: "Open to freelance projects, consulting engagements, and the right full-time opportunity. Serious inquiries only.",
      },
      {
        label: "Response Time",
        text: "Typically responds within 24 hours on weekdays. Clear, direct inquiries get the fastest replies.",
      },
      {
        label: "Socials",
        text: "Find Ivan on GitHub, LinkedIn, and Twitter. Links available on request — drop an email first.",
      },
    ],
  },
};

const containerVariants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.08, delayChildren: 0.1 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function SectionPage({ section, onBack }: SectionPageProps) {
  const data = SECTION_DATA[section];

  return (
    <div
      style={{
        minHeight: "100vh",
        padding: "80px 24px 180px",
        maxWidth: "780px",
        margin: "0 auto",
        width: "100%",
      }}
    >
      {/* Back button */}
      <motion.button
        initial={{ opacity: 0, x: -8 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.35 }}
        onClick={onBack}
        style={{
          background: "none",
          border: "0.5px solid var(--border-hover)",
          color: "var(--text-secondary)",
          fontFamily: "var(--font-mono)",
          fontSize: "10px",
          letterSpacing: "0.12em",
          textTransform: "uppercase",
          padding: "8px 18px",
          borderRadius: "24px",
          cursor: "pointer",
          marginBottom: "48px",
          display: "inline-block",
          transition: "color 0.2s, border-color 0.2s",
        }}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.97 }}
        onMouseEnter={(e) => {
          e.currentTarget.style.color = "var(--text-primary)";
          e.currentTarget.style.borderColor = "var(--text-accent)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.color = "var(--text-secondary)";
          e.currentTarget.style.borderColor = "var(--border-hover)";
        }}
      >
        ← Home
      </motion.button>

      {/* Section tag */}
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.05, duration: 0.4 }}
        style={{
          fontFamily: "var(--font-mono)",
          fontSize: "10px",
          letterSpacing: "0.2em",
          textTransform: "uppercase",
          color: "var(--text-accent2)",
          marginBottom: "10px",
        }}
      >
        {data.tag}
      </motion.p>

      {/* Title */}
      <motion.h2
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        style={{
          fontFamily: "var(--font-display)",
          fontSize: "clamp(28px, 4.5vw, 46px)",
          fontWeight: 400,
          color: "var(--text-primary)",
          lineHeight: 1.15,
          marginBottom: "6px",
        }}
      >
        {data.title}
      </motion.h2>

      {/* Subtitle */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.18, duration: 0.4 }}
        style={{
          fontFamily: "var(--font-mono)",
          fontSize: "12px",
          color: "var(--text-secondary)",
          marginBottom: "40px",
          letterSpacing: "0.04em",
        }}
      >
        {data.subtitle}
      </motion.p>

      {/* Divider */}
      <motion.div
        initial={{ scaleX: 0, originX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ delay: 0.2, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        style={{
          height: "0.5px",
          background: "var(--border)",
          marginBottom: "36px",
        }}
      />

      {/* Cards */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="show"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: "12px",
        }}
      >
        {data.cards.map((card) => (
          <motion.div
            key={card.label}
            variants={cardVariants}
            style={{
              background: "var(--bg-card)",
              border: "0.5px solid var(--border)",
              borderRadius: "12px",
              padding: "22px 24px",
              transition: "border-color 0.22s",
            }}
            whileHover={{ scale: 1.01 }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = "var(--border-hover)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = "var(--border)";
            }}
          >
            <p
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "9px",
                letterSpacing: "0.18em",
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
                lineHeight: 1.7,
                fontWeight: 300,
              }}
            >
              {card.text}
            </p>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
