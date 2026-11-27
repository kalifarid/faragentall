const express = require("express");
const path = require("path");
const { runFarAgentAll } = require("./orchestrator");

const app = express();

app.use(express.json({ limit: "2mb" }));
app.use(express.static(path.join(__dirname, "public")));

app.post("/api/run", async (req, res) => {
  try {
    const { prompt } = req.body || {};
    if (!prompt || !String(prompt).trim()) {
      return res.status(400).json({ error: "Zəhmət olmasa tapşırıq (prompt) yazın." });
    }
    const result = await runFarAgentAll(String(prompt).trim());
    return res.status(200).json(result);
  } catch (err) {
    return res.status(500).json({ error: err.message || "Naməlum xəta baş verdi." });
  }
});

app.get("/{*splat}", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

module.exports = app;
