"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";

interface ChatHeadProps {
  onClick: () => void;
  isOpen: boolean;
}

const SPEECH = "Hi, Let's connect!";

export default function ChatHead({ onClick, isOpen }: ChatHeadProps) {
  const [showBubble, setShowBubble] = useState(false);
  const [displayed, setDisplayed] = useState("");
  const [charIndex, setCharIndex] = useState(0);

  // Cycle: wait 4s → show bubble → type letters → hold → fade out → repeat
  // Only show speech bubble when chat is closed
  useEffect(() => {
    if (isOpen) {
      setShowBubble(false);
      return;
    }
    const startCycle = () => {
      setDisplayed("");
      setCharIndex(0);
      setShowBubble(true);
    };

    const initialDelay = setTimeout(startCycle, 4000);
    return () => clearTimeout(initialDelay);
  }, [isOpen]);

  // Re-trigger after bubble disappears
  useEffect(() => {
    if (isOpen) return;
    if (!showBubble && displayed !== "") {
      const restart = setTimeout(() => {
        setDisplayed("");
        setCharIndex(0);
        setShowBubble(true);
      }, 4000);
      return () => clearTimeout(restart);
    }
  }, [showBubble, isOpen]);

  // Letter-by-letter typing
  useEffect(() => {
    if (!showBubble) return;
    if (charIndex < SPEECH.length) {
      const delay = charIndex === 0 ? 200 : 80 + Math.random() * 60;
      const t = setTimeout(() => {
        setDisplayed(SPEECH.slice(0, charIndex + 1));
        setCharIndex((i) => i + 1);
      }, delay);
      return () => clearTimeout(t);
    } else {
      // Full text shown — hold 10s then hide
      const hide = setTimeout(() => setShowBubble(false), 10000);
      return () => clearTimeout(hide);
    }
  }, [showBubble, charIndex]);

  return (
    <div style={{ position: "fixed", bottom: "24px", right: "24px", zIndex: 90, display: "flex", flexDirection: "column", alignItems: "flex-end", gap: "8px" }}>

      {/* Speech Bubble — only when chat is closed */}
      <AnimatePresence>
        {showBubble && !isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 6, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.92 }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
            style={{
              background: "var(--bg-card)",
              border: "0.5px solid var(--border-hover)",
              borderRadius: "14px 14px 4px 14px",
              padding: "8px 13px",
              maxWidth: "200px",
              boxShadow: "0 4px 18px rgba(0,0,0,0.12)",
              position: "relative",
            }}
          >
            <span style={{
              fontFamily: "var(--font-mono)",
              fontSize: "12px",
              fontWeight: 500,
              color: "var(--text-accent)",
              letterSpacing: "0.04em",
              whiteSpace: "nowrap",
            }}>
              {displayed}
              {/* Blinking cursor while typing */}
              {charIndex < SPEECH.length && (
                <motion.span
                  animate={{ opacity: [1, 0, 1] }}
                  transition={{ repeat: Infinity, duration: 0.6 }}
                  style={{ display: "inline-block", marginLeft: "1px" }}
                >
                  |
                </motion.span>
              )}
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Chat Head Button — shows X icon when open, avatar when closed */}
      <motion.button
        onClick={onClick}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0, opacity: 0 }}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.94 }}
        transition={{ type: "spring", stiffness: 260, damping: 20 }}
        style={{
          width: "52px",
          height: "52px",
          borderRadius: "50%",
          border: "0.5px solid var(--border-hover)",
          background: "var(--bg-card)",
          cursor: "pointer",
          padding: 0,
          overflow: "hidden",
          boxShadow: "0 4px 24px rgba(0,0,0,0.14)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
        }}
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            // Close (X) icon when chat is open
            <motion.span
              key="close"
              initial={{ opacity: 0, rotate: -90, scale: 0.6 }}
              animate={{ opacity: 1, rotate: 0, scale: 1 }}
              exit={{ opacity: 0, rotate: 90, scale: 0.6 }}
              transition={{ duration: 0.2 }}
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "18px",
                fontWeight: 300,
                color: "var(--text-accent)",
                lineHeight: 1,
                userSelect: "none",
              }}
            >
              ✕
            </motion.span>
          ) : (
            // Avatar when chat is closed
            <motion.div
              key="avatar"
              initial={{ opacity: 0, rotate: 90, scale: 0.6 }}
              animate={{ opacity: 1, rotate: 0, scale: 1 }}
              exit={{ opacity: 0, rotate: -90, scale: 0.6 }}
              transition={{ duration: 0.2 }}
              style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}
            >
              <img
                src="/profile-2.png"
                alt="Ivan"
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                  if (e.currentTarget.parentElement) {
                    e.currentTarget.parentElement.innerHTML =
                      `<span style="font-family:var(--font-mono);font-size:14px;font-weight:500;color:var(--text-accent)">I</span>`;
                  }
                }}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>
    </div>
  );
}