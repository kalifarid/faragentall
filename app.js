const express = require("express");
const path = require("path");
const { runFarAgentAllStream } = require("./orchestrator");

const app = express();

app.use(express.json({ limit: "2mb" }));
app.use(express.static(path.join(__dirname, "public")));

app.post("/api/stream", async (req, res) => {
  const prompt = req.body && req.body.prompt ? String(req.body.prompt).trim() : "";
  if (!prompt) {
    return res.status(400).json({ error: "Zəhmət olmasa tapşırıq yazın." });
  }

  res.setHeader("Content-Type", "text/event-stream; charset=utf-8");
  res.setHeader("Cache-Control", "no-cache, no-transform");
  res.setHeader("Connection", "keep-alive");
  if (typeof res.flushHeaders === "function") res.flushHeaders();

  const sendEvent = (data) => {
    res.write(`data: ${JSON.stringify(data)}\n\n`);
  };

  try {
    await runFarAgentAllStream(prompt, sendEvent);
    res.write("event: done\ndata: {}\n\n");
    res.end();
  } catch (err) {
    sendEvent({
      type: "error",
      error: err && err.message ? err.message : "İcra zamanı xəta baş verdi."
    });
    res.write("event: done\ndata: {}\n\n");
    res.end();
  }
});

app.get("/{*splat}", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

module.exports = app;
