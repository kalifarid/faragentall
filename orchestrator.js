const { askSmartAI } = require("./router");

async function runFarAgentAll(goal) {
  const logs = [];

  // 1. Planlayıcı Agent
  const planner = await askSmartAI(
    "Sən FARAGENTALL sisteminin Planlayıcı Agentisən. İstifadəçinin tapşırığını təhlil et, aydın icra planı və lazım olan komponentlərin/addımların siyahısını qur.",
    goal
  );
  logs.push({
    agent: "1. Planlayıcı Agent",
    model: planner.model,
    output: planner.text
  });

  // 2. İcraçı Agent (Kod / Mətn / Struktur / Ssenari)
  const executor = await askSmartAI(
    "Sən FARAGENTALL sisteminin əsas İcraçı Agentisən. Planlayıcının planına əsasən istifadəçinin istədiyi işi tam, praktiki və işlək şəkildə yerinə yetir (kod lazımdırsa tam kod, sayt/layihə lazımdırsa tam struktur və kod, video lazımdırsa tam ssenari/montaj/generasiya planı və kodu ver).",
    `Əsas Tapşırıq: ${goal}\n\nPlanlayıcının Planı:\n${planner.text}`
  );
  logs.push({
    agent: "2. İcraçı Agent",
    model: executor.model,
    output: executor.text
  });

  // 3. Yoxlayıcı & Təqdimatçı Agent
  const reviewer = await askSmartAI(
    "Sən Keyfiyyət Nəzarətçisi və Yekun Təqdimat Agentisən. İcraçı Agentin işində boşluq və ya səhv varsa düzəlt, onu ən aydın, səliqəli və istifadəyə hazır YEKUN nəticə kimi təqdim et.",
    `Əsas Tapşırıq: ${goal}\n\nİcraçı Agentin Nəticəsi:\n${executor.text}`
  );
  logs.push({
    agent: "3. Yoxlayıcı & Yekun Nəticə",
    model: reviewer.model,
    output: reviewer.text
  });

  return {
    finalAnswer: reviewer.text,
    logs
  };
}

module.exports = { runFarAgentAll };
