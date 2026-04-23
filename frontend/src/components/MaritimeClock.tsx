"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function MaritimeClock() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const tick = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(tick);
  }, []);

  const hh = String(time.getHours()).padStart(2, "0");
  const mm = String(time.getMinutes()).padStart(2, "0");
  const ss = String(time.getSeconds()).padStart(2, "0");

  // Maritime bell watch system
  const getWatch = (h: number, m: number) => {
    const total = h * 60 + m;
    if (total >= 0   && total < 240) return "Mid Watch";
    if (total >= 240 && total < 480) return "Morning Watch";
    if (total >= 480 && total < 720) return "Forenoon Watch";
    if (total >= 720 && total < 960) return "Afternoon Watch";
    if (total >= 960 && total < 1200) return "Dog Watch";
    return "First Watch";
  };

  // Maritime bells (every 30 min, 1–8 bells cycling)
  const getBells = (h: number, m: number) => {
    const slot = (h * 2 + (m >= 30 ? 1 : 0)) % 8 || 8;
    return "🔔".repeat(slot);
  };

  const watch = getWatch(time.getHours(), time.getMinutes());
  const bells = getBells(time.getHours(), time.getMinutes());

  return (
    <motion.div
      initial={{ opacity: 0, x: -12 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.2, duration: 0.5 }}
      style={{
        position: "fixed",
        top: "20px",
        left: "24px",
        zIndex: 80,
        display: "flex",
        flexDirection: "column",
        gap: "2px",
      }}
    >
      {/* Main time display */}
      <div style={{ display: "flex", alignItems: "baseline", gap: "2px" }}>
        <span
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "22px",
            fontWeight: 300,
            color: "var(--text-primary)",
            letterSpacing: "0.04em",
            lineHeight: 1,
          }}
        >
          {hh}
          <motion.span
            animate={{ opacity: [1, 0.2, 1] }}
            transition={{ repeat: Infinity, duration: 1, ease: "easeInOut" }}
            style={{ margin: "0 1px" }}
          >
            :
          </motion.span>
          {mm}
        </span>
        <span
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "12px",
            fontWeight: 300,
            color: "var(--text-secondary)",
            letterSpacing: "0.06em",
            marginLeft: "3px",
          }}
        >
          {ss}
        </span>
      </div>
    </motion.div>
  );
}