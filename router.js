const OPENROUTER_MODELS = [
  "openrouter/free",
  "meta-llama/llama-3.3-70b-instruct:free",
  "qwen/qwen-2.5-coder-32b-instruct:free",
  "google/gemma-3-27b-it:free"
];

async function callGemini(systemPrompt, userPrompt) {
  const key = process.env.GEMINI_API_KEY;
  if (!key) throw new Error("GEMINI_API_KEY yoxdur");

  const res = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${key}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [
          {
            parts: [{ text: `Sistem Rolu: ${systemPrompt}\n\nTapşırıq: ${userPrompt}` }]
          }
        ]
      })
    }
  );

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Gemini xətası (${res.status}): ${errText}`);
  }

  const data = await res.json();
  const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!text) throw new Error("Gemini boş cavab qaytardı");
  return { text, model: "Gemini 2.5 Flash" };
}

async function callGroq(systemPrompt, userPrompt) {
  const key = process.env.GROQ_API_KEY;
  if (!key) throw new Error("GROQ_API_KEY yoxdur");

  const models = ["llama-3.3-70b-versatile", "qwen/qwen3-32b", "llama-3.1-8b-instant"];
  let lastErr = "";

  for (const model of models) {
    const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${key}`
      },
      body: JSON.stringify({
        model,
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: userPrompt }
        ]
      })
    });

    if (res.ok) {
      const data = await res.json();
      const text = data.choices?.[0]?.message?.content;
      if (text) return { text, model: `Groq (${model})` };
    } else {
      lastErr = `${model} -> ${res.status}`;
    }
  }
  throw new Error(`Groq xətası: ${lastErr}`);
}

async function callOpenRouter(systemPrompt, userPrompt) {
  const key = process.env.OPENROUTER_API_KEY;
  if (!key) throw new Error("OPENROUTER_API_KEY yoxdur");

  let lastErr = "";
  for (const model of OPENROUTER_MODELS) {
    const res = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${key}`,
        "HTTP-Referer": "https://faragentall.onrender.com",
        "X-Title": "FARAGENTALL"
      },
      body: JSON.stringify({
        model,
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: userPrompt }
        ]
      })
    });

    if (res.ok) {
      const data = await res.json();
      const text = data.choices?.[0]?.message?.content;
      if (text) return { text, model: `OpenRouter (${model})` };
    } else {
      lastErr = `${model} -> ${res.status}`;
    }
  }
  throw new Error(`OpenRouter xətası: ${lastErr}`);
}

async function askSmartAI(systemPrompt, userPrompt) {
  const errors = [];

  try {
    return await callGemini(systemPrompt, userPrompt);
  } catch (e) {
    errors.push(e.message);
  }

  try {
    return await callGroq(systemPrompt, userPrompt);
  } catch (e) {
    errors.push(e.message);
  }

  try {
    return await callOpenRouter(systemPrompt, userPrompt);
  } catch (e) {
    errors.push(e.message);
  }

  throw new Error("Bütün provayderlərdə limit/xəta baş verdi: " + errors.join(" | "));
}

module.exports = { askSmartAI };
