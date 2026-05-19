"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Hero from "./components/Hero";
import SectionPage from "./components/SectionPage";
import ChatBox from "./components/ChatBox";
import ChatHead from "./components/ChatHead";
import ThemeToggle from "./components/ThemeToggle";
import MaritimeClock from "./components/MaritimeClock";
import "./index.css";

export type SectionKey = "About" | "Education" | "Skills" | "Projects" | "Contact";

function App() {
  const [topic, setTopic] = useState<SectionKey | "">("");
  const [chatOpen, setChatOpen] = useState(false);

  // Read from localStorage on first render, default to dark
  const [dark, setDark] = useState<boolean>(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("theme");
      return saved !== null ? saved === "dark" : true;
    }
    return true;
  });

  // Sync localStorage whenever dark changes
  const toggleDark = () => {
    setDark((prev) => {
      const next = !prev;
      localStorage.setItem("theme", next ? "dark" : "light");
      return next;
    });
  };

  // Navigate to section but do NOT auto-open chat
  const handleSelect = (section: SectionKey) => {
    setTopic(section);
    setChatOpen(false); // always close chat when switching sections
  };

  const handleBack = () => {
    setTopic("");
    setChatOpen(false);
  };

  // Toggle chat open/closed — works on both hero and section pages
  const handleChatToggle = () => {
    setChatOpen((prev) => !prev);
  };

  return (
    <div className={dark ? "dark" : ""}>
      <div style={{ background: "var(--bg)", minHeight: "100vh", transition: "background 0.35s" }}>
        <MaritimeClock />
        <ThemeToggle dark={dark} onToggle={toggleDark} />

        <AnimatePresence mode="wait">
          {!topic ? (
            <motion.div
              key="hero"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, y: -24, filter: "blur(4px)" }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
            >
              <Hero onSelect={handleSelect} />
            </motion.div>
          ) : (
            <motion.div
              key={`section-${topic}`}
              initial={{ opacity: 0, y: 32 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
              <SectionPage section={topic as SectionKey} onBack={handleBack} />
            </motion.div>
          )}
        </AnimatePresence>

        {/* ChatHead is always visible — on hero AND section pages */}
        <AnimatePresence>
          <motion.div
            key="chathead"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ duration: 0.3, delay: 0.8 }}
          >
            <ChatHead onClick={handleChatToggle} isOpen={chatOpen} />
          </motion.div>
        </AnimatePresence>

        {/* ChatBox only opens on section pages when explicitly toggled */}
        <AnimatePresence>
          {topic && chatOpen && (
            <ChatBox
              topic={topic as SectionKey}
              key={topic}
              onClose={() => setChatOpen(false)}
            />
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

export default App;