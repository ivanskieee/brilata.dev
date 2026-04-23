const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

app.post("/api/chat", async (req, res) => {
  const { message, systemPrompt, topic } = req.body;

  // Fallback system prompt if none sent
  const system = systemPrompt || "You are Ivan's AI assistant. Answer professionally and concisely.";

  try {
    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "llama-3.3-70b-versatile",
        messages: [
          { role: "system", content: system },
          { role: "user", content: message },
        ],
        temperature: 0.7,
        max_tokens: 256,
      }),
    });

    const data = await response.json();

    console.log(`[${topic ?? "?"}] STATUS:`, response.status);
    console.log(`[${topic ?? "?"}] USER:`, message);

    if (!data.choices) {
      console.error("GROQ ERROR:", data);
      return res.json({ reply: "AI error. Check backend logs." });
    }

    const reply = data.choices[0].message.content;
    console.log(`[${topic ?? "?"}] REPLY:`, reply);

    res.json({ reply });

  } catch (error) {
    console.error("SERVER ERROR:", error);
    res.status(500).json({ reply: "Server error. Please try again." });
  }
});

app.listen(3001, () => console.log("Backend running on http://localhost:3001"));