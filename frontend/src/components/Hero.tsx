"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { SectionKey } from "../App";

const lines = [
  "Hi, it's Ivan.",
  "An Aspiring Software Engineer.",
  "I build systems that work.",
  "Ask me anything.",
];

const sections: SectionKey[] = ["About", "Education", "Skills", "Projects", "Contact"];

interface HeroProps {
  onSelect: (section: SectionKey) => void;
}

// ─── AI Background Canvas ────────────────────────────────────────────────────

function AIBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Detect dark mode
    const isDark = () =>
      window.matchMedia("(prefers-color-scheme: dark)").matches;

    // Sizing
    const resize = () => {
      canvas.width = canvas.offsetWidth * devicePixelRatio;
      canvas.height = canvas.offsetHeight * devicePixelRatio;
      ctx.scale(devicePixelRatio, devicePixelRatio);
    };
    resize();
    window.addEventListener("resize", resize);

    // ── Nodes (neural network style) ──
    const NODE_COUNT = 52;
    type Node = {
      x: number;
      y: number;
      vx: number;
      vy: number;
      r: number;
      pulse: number;
      pulseSpeed: number;
    };

    const nodes: Node[] = Array.from({ length: NODE_COUNT }, () => ({
      x: Math.random() * canvas.offsetWidth,
      y: Math.random() * canvas.offsetHeight,
      vx: (Math.random() - 0.5) * 0.28,
      vy: (Math.random() - 0.5) * 0.28,
      r: Math.random() * 1.8 + 1,
      pulse: Math.random() * Math.PI * 2,
      pulseSpeed: 0.012 + Math.random() * 0.018,
    }));

    // ── Floating data blocks ──
    type Block = {
      x: number;
      y: number;
      vy: number;
      w: number;
      h: number;
      opacity: number;
      speed: number;
    };

    const BLOCK_COUNT = 14;
    const blocks: Block[] = Array.from({ length: BLOCK_COUNT }, () => ({
      x: Math.random() * (canvas.offsetWidth - 80),
      y: Math.random() * canvas.offsetHeight,
      vy: -(0.18 + Math.random() * 0.22),
      w: 28 + Math.random() * 52,
      h: 4 + Math.random() * 4,
      opacity: 0.04 + Math.random() * 0.09,
      speed: 0.18 + Math.random() * 0.22,
    }));

    // ── Scanline state ──
    let scanY = 0;

    // ── Draw loop ──
    let t = 0;
    const draw = () => {
      const W = canvas.offsetWidth;
      const H = canvas.offsetHeight;
      const dark = isDark();

      ctx.clearRect(0, 0, W, H);

      // Palette
      const nodeColor = dark ? "rgba(120,180,255," : "rgba(40,100,200,";
      const edgeColor = dark ? "rgba(100,160,255," : "rgba(30,80,180,";
      const blockColor = dark ? "rgba(100,200,255," : "rgba(20,80,180,";
      const scanColor = dark
        ? "rgba(120,180,255,0.025)"
        : "rgba(30,80,200,0.018)";
      const gridColor = dark
        ? "rgba(180,200,255,0.04)"
        : "rgba(30,70,180,0.05)";

      // ── Grid ──
      const GRID = 48;
      ctx.strokeStyle = gridColor;
      ctx.lineWidth = 0.5;
      for (let gx = 0; gx < W; gx += GRID) {
        ctx.beginPath();
        ctx.moveTo(gx, 0);
        ctx.lineTo(gx, H);
        ctx.stroke();
      }
      for (let gy = 0; gy < H; gy += GRID) {
        ctx.beginPath();
        ctx.moveTo(0, gy);
        ctx.lineTo(W, gy);
        ctx.stroke();
      }

      // ── Scanline ──
      scanY = (scanY + 0.5) % H;
      ctx.fillStyle = scanColor;
      ctx.fillRect(0, scanY - 1, W, 2);

      // ── Move nodes ──
      for (const n of nodes) {
        n.x += n.vx;
        n.y += n.vy;
        n.pulse += n.pulseSpeed;
        if (n.x < 0 || n.x > W) n.vx *= -1;
        if (n.y < 0 || n.y > H) n.vy *= -1;
      }

      // ── Edges ──
      const EDGE_DIST = 130;
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < EDGE_DIST) {
            const alpha = (1 - dist / EDGE_DIST) * 0.22;
            ctx.beginPath();
            ctx.strokeStyle = `${edgeColor}${alpha})`;
            ctx.lineWidth = 0.6;
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.stroke();
          }
        }
      }

      // ── Nodes ──
      for (const n of nodes) {
        const pulseR = n.r + Math.sin(n.pulse) * 0.6;
        // outer glow ring
        ctx.beginPath();
        ctx.arc(n.x, n.y, pulseR * 3.2, 0, Math.PI * 2);
        ctx.fillStyle = `${nodeColor}0.04)`;
        ctx.fill();
        // core dot
        ctx.beginPath();
        ctx.arc(n.x, n.y, pulseR, 0, Math.PI * 2);
        ctx.fillStyle = `${nodeColor}0.55)`;
        ctx.fill();
      }

      // ── Floating blocks ──
      for (const b of blocks) {
        b.y += b.vy;
        if (b.y + b.h < 0) {
          b.y = H + 10;
          b.x = Math.random() * (W - 80);
          b.w = 28 + Math.random() * 52;
          b.opacity = 0.04 + Math.random() * 0.09;
        }
        ctx.fillStyle = `${blockColor}${b.opacity})`;
        ctx.beginPath();
        ctx.roundRect(b.x, b.y, b.w, b.h, 2);
        ctx.fill();
        // inner lighter strip
        ctx.fillStyle = `${blockColor}${b.opacity * 1.6})`;
        ctx.fillRect(b.x + 2, b.y + 1, b.w * 0.38, 1.5);
      }

      // ── Pulse rings on a few active nodes ──
      const activeIndices = [3, 11, 22, 37, 44];
      for (const idx of activeIndices) {
        const n = nodes[idx];
        if (!n) continue;
        const ringR = 8 + ((t * 0.6 + idx * 17) % 28);
        const ringA = 0.18 * (1 - ringR / 36);
        ctx.beginPath();
        ctx.arc(n.x, n.y, ringR, 0, Math.PI * 2);
        ctx.strokeStyle = `${nodeColor}${ringA})`;
        ctx.lineWidth = 0.8;
        ctx.stroke();
      }

      t++;
      rafRef.current = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
      }}
    />
  );
}

// ─── Hero ────────────────────────────────────────────────────────────────────

export default function Hero({ onSelect }: HeroProps) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % lines.length);
    }, 3200);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        padding: "40px 24px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* AI animated background */}
      <AIBackground />

      {/* Subtle radial vignette to keep center readable */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse 70% 60% at 50% 50%, transparent 40%, var(--bg, rgba(0,0,0,0.06)) 100%)",
          pointerEvents: "none",
        }}
      />

      {/* Eyebrow */}
      <motion.p
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1, duration: 0.5 }}
        style={{
          fontFamily: "var(--font-mono)",
          fontSize: "10px",
          letterSpacing: "0.22em",
          textTransform: "uppercase",
          color: "var(--text-accent)",
          marginBottom: "20px",
          position: "relative",
        }}
      >
        Portfolio · 2026
      </motion.p>

      {/* Rotating headline */}
      <div style={{ height: "72px", overflow: "hidden", marginBottom: "16px", position: "relative" }}>
        <AnimatePresence mode="wait">
          <motion.h1
            key={index}
            initial={{ opacity: 0, y: 20, filter: "blur(8px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -20, filter: "blur(8px)" }}
            transition={{ duration: 0.4 }}
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(32px, 5.5vw, 56px)",
              fontWeight: 400,
              color: "var(--text-primary)",
              lineHeight: 1.15,
              position: "relative",
            }}
          >
            {lines[index]}
          </motion.h1>
        </AnimatePresence>
      </div>

      {/* Sub */}
      <motion.p
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.5 }}
        style={{
          fontFamily: "var(--font-mono)",
          fontSize: "11px",
          letterSpacing: "0.08em",
          color: "var(--text-secondary)",
          marginBottom: "40px",
          position: "relative",
        }}
      >
        Builder · Systems Thinker · Problem Solver
      </motion.p>

      {/* Animated bar */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        style={{
          width: "160px",
          height: "1px",
          background: "var(--border-hover)",
          margin: "0 auto 40px",
          overflow: "hidden",
          position: "relative",
        }}
      >
        <motion.div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            height: "100%",
            width: "60px",
            background: "var(--bar-inner)",
          }}
          animate={{ x: ["-60px", "220px"] }}
          transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
        />
      </motion.div>

      {/* Buttons */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.5 }}
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "10px",
          justifyContent: "center",
          position: "relative",
        }}
      >
        {sections.map((item, i) => (
          <motion.button
            key={item}
            onClick={() => onSelect(item)}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55 + i * 0.06 }}
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.96 }}
            style={{
              padding: "10px 24px",
              borderRadius: "32px",
              border: "0.5px solid var(--border-hover)",
              background: "transparent",
              color: "var(--text-primary)",
              fontFamily: "var(--font-mono)",
              fontSize: "11px",
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              cursor: "pointer",
              transition: "border-color 0.25s, color 0.25s, box-shadow 0.25s",
              position: "relative",
              overflow: "hidden",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLButtonElement).style.borderColor = "var(--text-accent)";
              (e.currentTarget as HTMLButtonElement).style.color = "var(--text-accent)";
              (e.currentTarget as HTMLButtonElement).style.boxShadow = "var(--shadow-btn)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.borderColor = "var(--border-hover)";
              (e.currentTarget as HTMLButtonElement).style.color = "var(--text-primary)";
              (e.currentTarget as HTMLButtonElement).style.boxShadow = "none";
            }}
          >
            {item}
            <span style={{ marginLeft: "6px", opacity: 0.5 }}>→</span>
          </motion.button>
        ))}
      </motion.div>

      {/* Bottom hint */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        style={{
          position: "absolute",
          bottom: "32px",
          fontFamily: "var(--font-mono)",
          fontSize: "10px",
          color: "var(--text-secondary)",
          letterSpacing: "0.12em",
        }}
      >
        click a section to explore | built with React, Framer Motion, and a sprinkle of TypeScript | vansrzb 2026
      </motion.p>
    </section>
  );
}