"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useRef, useEffect } from "react";
import type { SectionKey } from "../App";
import { SYSTEM_PROMPTS, WELCOME_MESSAGES, QUICK_ASKS } from "../data/ivanData";

type Message = {
  role: "user" | "assistant";
  content: string;
};

interface ChatBoxProps {
  topic: SectionKey;
  onClose: () => void;
}

export default function ChatBox({ topic, onClose }: ChatBoxProps) {
  const [messages, setMessages] = useState<Message[]>([
    { role: "assistant", content: WELCOME_MESSAGES[topic] },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const sendMessage = async (overrideText?: string) => {
    const text = overrideText ?? input;
    if (!text.trim()) return;

    const userMsg: Message = { role: "user", content: text };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("http://localhost:3001/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: userMsg.content,
          systemPrompt: SYSTEM_PROMPTS[topic],
          topic,
        }),
      });

      const data = await res.json();
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: data.reply || "No response received." },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: "Something went wrong. Please try again." },
      ]);
    }

    setLoading(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 48, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 32, scale: 0.96 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      style={{
        position: "fixed",
        bottom: "88px", // sits above the ChatHead button
        right: "24px",
        width: "320px",
        background: "var(--bg-card)",
        border: "0.5px solid var(--border-hover)",
        borderRadius: "16px",
        boxShadow: "0 8px 40px rgba(0,0,0,0.18)",
        overflow: "hidden",
        zIndex: 100,
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Header */}
      <div
        style={{
          padding: "12px 16px",
          borderBottom: "0.5px solid var(--border)",
          display: "flex",
          alignItems: "center",
          gap: "8px",
        }}
      >
        <div
          style={{
            width: "6px",
            height: "6px",
            borderRadius: "50%",
            background: "var(--text-accent2)",
            animation: "pulse 2s infinite",
            flexShrink: 0,
          }}
        />
        <style>{`@keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.3} }`}</style>
        <span
          style={{
            flex: 1,
            fontFamily: "var(--font-mono)",
            fontSize: "10px",
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            color: "var(--text-secondary)",
          }}
        >
          Ivan AI · {topic}
        </span>

        {/* Close button in header */}
        <button
          onClick={onClose}
          style={{
            background: "none",
            border: "none",
            cursor: "pointer",
            padding: "2px 4px",
            color: "var(--text-secondary)",
            fontFamily: "var(--font-mono)",
            fontSize: "14px",
            lineHeight: 1,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            borderRadius: "4px",
            transition: "color 0.2s",
          }}
          onMouseEnter={(e) => { e.currentTarget.style.color = "var(--text-accent)"; }}
          onMouseLeave={(e) => { e.currentTarget.style.color = "var(--text-secondary)"; }}
          title="Close chat"
        >
          ✕
        </button>
      </div>

      {/* Quick asks */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "6px",
          padding: "10px 14px",
          borderBottom: "0.5px solid var(--border)",
        }}
      >
        {QUICK_ASKS[topic].map((q) => (
          <button
            key={q}
            onClick={() => sendMessage(q)}
            style={{
              background: "none",
              border: "0.5px solid var(--border)",
              color: "var(--text-secondary)",
              fontFamily: "var(--font-mono)",
              fontSize: "9px",
              letterSpacing: "0.06em",
              padding: "4px 10px",
              borderRadius: "12px",
              cursor: "pointer",
              transition: "all 0.2s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = "var(--text-accent2)";
              e.currentTarget.style.color = "var(--text-accent2)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = "var(--border)";
              e.currentTarget.style.color = "var(--text-secondary)";
            }}
          >
            {q}
          </button>
        ))}
      </div>

      {/* Messages */}
      <div
        style={{
          height: "220px",
          overflowY: "auto",
          padding: "14px",
          display: "flex",
          flexDirection: "column",
          gap: "10px",
        }}
      >
        <AnimatePresence initial={false}>
          {messages.map((msg, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              style={{
                maxWidth: "85%",
                padding: "9px 13px",
                borderRadius: "10px",
                fontFamily: "var(--font-mono)",
                fontSize: "11.5px",
                lineHeight: 1.6,
                fontWeight: 300,
                alignSelf: msg.role === "user" ? "flex-end" : "flex-start",
                background:
                  msg.role === "user" ? "var(--chat-user-bg)" : "var(--chat-ai-bg)",
                color:
                  msg.role === "user" ? "var(--chat-user-text)" : "var(--chat-ai-text)",
                border: "0.5px solid var(--border)",
                borderBottomRightRadius: msg.role === "user" ? "3px" : "10px",
                borderBottomLeftRadius: msg.role === "assistant" ? "3px" : "10px",
              }}
            >
              {msg.content}
            </motion.div>
          ))}
        </AnimatePresence>

        {loading && (
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            style={{
              alignSelf: "flex-start",
              background: "var(--chat-ai-bg)",
              border: "0.5px solid var(--border)",
              borderRadius: "10px",
              borderBottomLeftRadius: "3px",
              padding: "10px 14px",
              display: "flex",
              gap: "4px",
              alignItems: "center",
            }}
          >
            {[0, 1, 2].map((j) => (
              <motion.span
                key={j}
                animate={{ y: [0, -4, 0] }}
                transition={{ repeat: Infinity, duration: 1.1, delay: j * 0.18 }}
                style={{
                  width: "5px",
                  height: "5px",
                  borderRadius: "50%",
                  background: "var(--text-secondary)",
                  display: "block",
                }}
              />
            ))}
          </motion.div>
        )}

        <div ref={endRef} />
      </div>

      {/* Input */}
      <div style={{ display: "flex", borderTop: "0.5px solid var(--border)" }}>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
          placeholder="Ask anything..."
          style={{
            flex: 1,
            background: "none",
            border: "none",
            outline: "none",
            padding: "12px 14px",
            fontFamily: "var(--font-mono)",
            fontSize: "11.5px",
            color: "var(--text-primary)",
          }}
        />
        <button
          onClick={() => sendMessage()}
          style={{
            padding: "0 16px",
            background: "none",
            border: "none",
            borderLeft: "0.5px solid var(--border)",
            color: "var(--text-accent)",
            fontFamily: "var(--font-mono)",
            fontSize: "10px",
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            cursor: "pointer",
            transition: "background 0.2s",
          }}
          onMouseEnter={(e) => { e.currentTarget.style.background = "var(--bg-surface)"; }}
          onMouseLeave={(e) => { e.currentTarget.style.background = "none"; }}
        >
          Send
        </button>
      </div>
    </motion.div>
  );
}