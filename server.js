
require("dotenv").config();
const express = require("express");
const path = require("path");

const app = express();

app.use(express.json({ limit: "1mb" }));
app.use(express.static(path.join(__dirname, "public")));

app.get("/health", (_req, res) => {
  res.json({ ok: true, app: "NJ", provider: "Gemini" });
});

app.post("/api/chat", async (req, res) => {
  try {
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      return res.status(503).json({
        error: "NJ is not connected. Please add GEMINI_API_KEY in Render environment settings."
      });
    }

    const messages = Array.isArray(req.body.messages)
      ? req.body.messages.slice(-12)
      : [];

    const input = messages
      .filter(m =>
        m &&
        ["user", "assistant"].includes(m.role) &&
        typeof m.content === "string"
      )
      .map(m => ({
        role: m.role === "assistant" ? "model" : "user",
        parts: [{ text: m.content.slice(0, 5000) }]
      }));

    if (!input.length || input[input.length - 1].role !== "user") {
      return res.status(400).json({
        error: "Please send a message first."
      });
    }

    const model = process.env.GEMINI_MODEL || "gemini-3.8-flash";

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": apiKey
        },
        body: JSON.stringify({
          systemInstruction: {
            parts: [{
              text: "You are NJ, a helpful personal AI assistant. Speak naturally and warmly. Reply in the language the user uses, including Bengali, English, or Arabic. Never claim you can control the user's phone or access private data unless a separately authorized feature actually provides that capability. Ask for explicit permission before any device-related action. Be honest about limitations."
            }]
          },
          contents: input,
          generationConfig: {
            temperature: 0.7,
            maxOutputTokens: 1024
          }
        })
      }
    );

    const data = await response.json();

    if (!response.ok) {
      console.error("Gemini API error:", response.status, data.error?.message);
      return res.status(response.status).json({
        error: "NJ could not respond right now. Please check Gemini API access and try again."
      });
    }

    const reply = data.candidates?.[0]?.content?.parts
      ?.map(part => part.text || "")
      .join("")
      .trim();

    res.json({
      reply: reply || "I couldn't generate a response. Please try again."
    });

  } catch (err) {
    console.error("NJ server error:", err.message);
    res.status(500).json({
      error: "NJ could not respond right now. Please try again."
    });
  }
});

const port = process.env.PORT || 10000;

app.listen(port, "0.0.0.0", () => {
  console.log(`NJ listening on ${port}`);
});
