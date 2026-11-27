const { runFarAgentAll } = require("../orchestrator");

module.exports = async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Yalnız POST sorğusu qəbul edilir." });
  }

  try {
    const body = typeof req.body === "string" ? JSON.parse(req.body) : req.body;
    const prompt = body && body.prompt ? String(body.prompt).trim() : "";

    if (!prompt) {
      return res.status(400).json({ error: "Zəhmət olmasa tapşırıq (prompt) yazın." });
    }

    const result = await runFarAgentAll(prompt);
    return res.status(200).json(result);
  } catch (err) {
    return res.status(500).json({ error: err.message || "Naməlum xəta baş verdi." });
  }
};
