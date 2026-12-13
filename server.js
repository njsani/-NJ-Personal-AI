require("dotenv").config();
const express = require("express");
const path = require("path");
const OpenAI = require("openai");

const app = express();
app.use(express.json({ limit: "1mb" }));
app.use(express.static(path.join(__dirname, "public")));

const client = process.env.OPENAI_API_KEY
  ? new OpenAI({ apiKey: process.env.OPENAI_API_KEY })
  : null;

app.get("/health", (_req, res) => res.json({ ok: true, app: "NJ" }));

app.post("/api/chat", async (req, res) => {
  try {
    if (!client) {
      return res.status(503).json({
        error: "NJ is not connected yet. The owner must add OPENAI_API_KEY in the hosting service's secret environment settings."
      });
    }
    const messages = Array.isArray(req.body.messages) ? req.body.messages.slice(-12) : [];
    const input = messages
      .filter(m => m && ["user", "assistant"].includes(m.role) && typeof m.content === "string")
      .map(m => ({ role: m.role, content: m.content.slice(0, 5000) }));

    if (!input.length || input[input.length - 1].role !== "user") {
      return res.status(400).json({ error: "Please send a message first." });
    }

    const response = await client.responses.create({
      model: process.env.OPENAI_MODEL || "gpt-4.1-mini",
      instructions: "You are NJ, a helpful personal AI assistant. Speak naturally and warmly. Reply in the language the user uses, including Bengali, English, or Arabic. Never claim you can control the user's phone or access private data unless a separately authorized feature actually provides that capability. Ask for explicit permission before any device-related action. Be honest about limitations.",
      input
    });

    res.json({ reply: response.output_text || "I couldn't generate a response. Please try again." });
  } catch (err) {
    console.error("NJ API error:", err.message);
    res.status(500).json({ error: "NJ could not respond right now. Please try again." });
  }
});

const port = process.env.PORT || 10000;
app.listen(port, "0.0.0.0", () => console.log(`NJ listening on ${port}`));
