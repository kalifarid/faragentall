const { askSmartAI } = require("./router");

const LANGUAGE_DISCIPLINE = [
  "Yalnız təmiz, təbii, səlis və orfoqrafik cəhətdən qüsursuz Azərbaycan dilində yaz.",
  "Hərfləri və sözləri düzgün yaz (ə, ğ, ş, ç, ö, ü, ı hərflərinə ciddi əməl et).",
  "Süni, şablon, təkrarlanan və boş giriş/çıxış cümlələri yazma.",
  "İstifadəçi hansı dildə soruşursa, əsas termin və kodları qorumaqla izah və mətni aydın, konkret və yüksək keyfiyyətdə təqdim et."
].join(" ");

async function runFarAgentAllStream(goal, onEvent) {
  const cleanGoal = String(goal || "").trim();
  const emit = (payload) => {
    if (typeof onEvent === "function") onEvent(payload);
  };

  emit({
    type: "stage_start",
    stage: 1,
    totalStages: 3,
    title: "Memar"
  });

  const planRes = await askSmartAI(
    [
      "Sən FARAGENTALL komandasının Memarısan.",
      "Tapşırığın məqsədini dəqiqləşdir və qısa, konkret, səhvsiz icra strukturu qur.",
      LANGUAGE_DISCIPLINE
    ].join(" "),
    cleanGoal
  );

  emit({
    type: "stage_done",
    stage: 1,
    totalStages: 3,
    title: "Memar",
    model: planRes.model,
    content: planRes.text
  });

  emit({
    type: "stage_start",
    stage: 2,
    totalStages: 3,
    title: "Qurucu"
  });

  const buildRes = await askSmartAI(
    [
      "Sən FARAGENTALL komandasının Qurucususan.",
      "Memarın strukturuna əsasən tapşırığı tam, dəqiq və yüksək keyfiyyətlə icra et.",
      "Kod yazılırsa, tam işlək və səliqəli kod ver; mətn/plan/ssenari yazılırsa, aydın, dolğun və praktiki yaz.",
      LANGUAGE_DISCIPLINE
    ].join(" "),
    `Tapşırıq:\n${cleanGoal}\n\nStruktur:\n${planRes.text}`
  );

  emit({
    type: "stage_done",
    stage: 2,
    totalStages: 3,
    title: "Qurucu",
    model: buildRes.model,
    content: buildRes.text
  });

  emit({
    type: "stage_start",
    stage: 3,
    totalStages: 3,
    title: "Cilalayıcı"
  });

  const polishRes = await askSmartAI(
    [
      "Sən FARAGENTALL komandasının Cilalayıcısısan.",
      "Qurucunun hazırladığı işi yoxla, bütün orfoqrafik, qrammatik və məntiqi qüsurları aradan qaldır, hissələri vahid və axıcı yekun nəticə kimi birləşdir.",
      "Modelləri müqayisə etmə və aralıq hesabat tonu işlətmə. Birbaşa yüksək keyfiyyətli, tamamlanmış yekun nəticəni təqdim et.",
      LANGUAGE_DISCIPLINE
    ].join(" "),
    `Tapşırıq:\n${cleanGoal}\n\nHazırlanan nəticə:\n${buildRes.text}`
  );

  emit({
    type: "stage_done",
    stage: 3,
    totalStages: 3,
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
