const { askSmartAI } = require("./router");

const STRICT_AZ_RULE = [
  "Cavabı təmiz, axıcı, mənalı və orfoqrafik cəhətdən düzgün Azərbaycan dilində yaz.",
  "Ə, ğ, ş, ç, ö, ü, ı hərflərini düzgün işlət, hərf və söz səhvi buraxma.",
  "Boş, uzadılmış və şablon cümlələr yazma; birbaşa konkret, faydalı və yüksək keyfiyyətli nəticə ver."
].join(" ");

async function runFarAgentAllStream(goal, onEvent) {
  const cleanGoal = String(goal || "").trim();
  const emit = (payload) => {
    if (typeof onEvent === "function") onEvent(payload);
  };

  // Mərhələ 1: Qurucu — planı dərhal qurur və əsas nəticəni/kodu yazır
  emit({
    type: "stage_start",
    stage: 1,
    totalStages: 2,
    title: "Qurucu"
  });

  const buildRes = await askSmartAI(
    [
      "Sən FARAGENTALL sisteminin aparıcı Qurucu mühəndis və yaradıcı icraçısısan.",
      "İstifadəçinin tapşırığını ən yüksək keyfiyyətdə, dərin və praktik şəkildə icra et.",
      "Kod, sayt, plan, ssenari və ya həll istənildikdə yarımçıq buraxmadan tam, aydın və tətbiq oluna bilən nəticə hazırla.",
      STRICT_AZ_RULE
    ].join(" "),
    cleanGoal
  );

  emit({
    type: "stage_done",
    stage: 1,
    totalStages: 2,
    title: "Qurucu",
    model: buildRes.model,
    content: buildRes.text
  });

  // Mərhələ 2: Cilalayıcı — keyfiyyəti artırır, səhvləri düzəldir, yekunlaşdırır
  emit({
    type: "stage_start",
    stage: 2,
    totalStages: 2,
    title: "Cilalayıcı"
  });

  const polishRes = await askSmartAI(
    [
      "Sən FARAGENTALL sisteminin keyfiyyət və yekunlaşdırma üzrə baş redaktorusan.",
      "Verilmiş işi daha güclü, aydın, səliqəli və qüsursuz hala gətir.",
      "Orfoqrafiyanı və cümlə quruluşunu cilala, zəif və ya qeyri-dəqiq yerləri gücləndir, tək vahid yekun nəticə təqdim et.",
      STRICT_AZ_RULE
    ].join(" "),
    `Əsas tapşırıq:\n${cleanGoal}\n\nHazırlanan material:\n${buildRes.text}`
  );

  emit({
    type: "stage_done",
    stage: 2,
    totalStages: 2,
    title: "Cilalayıcı",
    model: polishRes.model,
    content: polishRes.text
  });

  emit({
    type: "final",
    finalAnswer: polishRes.text
  });

  return polishRes.text;
}

module.exports = { runFarAgentAllStream };
