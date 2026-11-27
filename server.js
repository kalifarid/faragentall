const express = require("express");
const path = require("path");
const { runFarAgentAll } = require("./orchestrator");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json({ limit: "2mb" }));
app.use(express.static(path.join(__dirname, "public")));

app.post("/api/run", async (req, res) => {
  try {
    const { prompt } = req.body;
    if (!prompt || !prompt.trim()) {
      return res.status(400).json({ error: "Zəhmət olmasa tapşırıq (prompt) yazın." });
    }
    const result = await runFarAgentAll(prompt.trim());
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message || "Naməlum xəta baş verdi." });
  }
});

app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.listen(PORT, () => {
  console.log(`FARAGENTALL işləyir: http://localhost:${PORT}`);
});
