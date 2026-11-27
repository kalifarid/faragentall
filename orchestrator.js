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

  // Mərhələ 1: Memar — strukturu və icra xəttini qurur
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

  // Mərhələ 2: Qurucu — əsas işi və kodu/məzmunu yaradır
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

  // Mərhələ 3: Cilalayıcı — nəticəni yoxlayır, orfoqrafiyanı düzəldir və yekunlaşdırır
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

module.exports = { runFarAgentAllStream };const { askSmartAI } = require("./router");

async function runFarAgentAllStream(goal, onEvent) {
  const cleanGoal = String(goal || "").trim();
  const emit = (payload) => {
    if (typeof onEvent === "function") onEvent(payload);
  };

  emit({
    type: "stage_start",
    stage: 1,
    totalStages: 3,
    title: "Memar & Planlayıcı",
    why: "Tapşırığın məqsədini dəqiqləşdirmək, artıq sözləri atmaq və icra ardıcıllığını qurmaq üçün."
  });

  const planRes = await askSmartAI(
    [
      "Sən FARAGENTALL komandasının Memar və Planlayıcı rolundasan.",
      "İstifadəçinin tapşırığını təhlil et və İcraçıya qısa, aydın, birbaşa işə yarayan icra planı ver.",
      "Təbii, səlis və düzgün Azərbaycan dilində yaz. Boş şablon cümlələr yazma."
    ].join(" "),
    cleanGoal
  );

  emit({
    type: "stage_done",
    stage: 1,
    totalStages: 3,
    title: "Memar & Planlayıcı",
    model: planRes.model,
    why: "İcraçı komandanın çaşmadan birbaşa hədəfə işləməsi üçün plan hazırlandı.",
    content: planRes.text
  });

  emit({
    type: "stage_start",
    stage: 2,
    totalStages: 3,
    title: "Qurucu & İcraçı",
    why: "Plan əsasında real nəticəni (kod, sayt strukturu, ssenari, plan və ya mətn) qurmaq üçün."
  });

  const buildRes = await askSmartAI(
    [
      "Sən FARAGENTALL komandasının Qurucu və İcraçı rolundasan.",
      "Memarın planına əsaslanaraq istifadəçinin istədiyi nəticəni sıfırdan, tam və praktik şəkildə yarat.",
      "Əgər kod/sayt istənilibsə, təmiz, işlək kod yaz və nəyi niyə yazdığını qısa izah et.",
      "Düzgün orfoqrafiya və səlis Azərbaycan dili ilə yaz."
    ].join(" "),
    `İstifadəçi tapşırığı:\n${cleanGoal}\n\nMemarın planı:\n${planRes.text}`
  );

  emit({
    type: "stage_done",
    stage: 2,
    totalStages: 3,
    title: "Qurucu & İcraçı",
    model: buildRes.model,
    why: "İlkin işlək versiya quruldu; indi keyfiyyət, orfoqrafiya və tamlıq yoxlanışı aparılacaq.",
    content: buildRes.text
  });

  emit({
    type: "stage_start",
    stage: 3,
    totalStages: 3,
    title: "Cilalayıcı & Yekunlaşdırıcı",
    why: "Qurucunun çıxardığı nəticədə boşluq, səhv və ya üslub qüsuru varsa aradan qaldırıb tək yekun nəticə vermək üçün."
  });

  const polishRes = await askSmartAI(
    [
      "Sən FARAGENTALL komandasının Cilalayıcı və Yekunlaşdırıcı rolundasan.",
      "Qurucunun hazırladığı işi götür, səhvləri və qeyri-dəqiqlikləri düzəlt, təmiz və səliqəli Azərbaycan dilində cilala.",
      "Müqayisə aparma, 'model 1 belə dedi, model 2 elə dedi' kimi ifadələr işlətmə. Sadəcə birləşdirilmiş, tamamlanmış və istifadəyə hazır yekun nəticəni təqdim et."
    ].join(" "),
    `İstifadəçi tapşırığı:\n${cleanGoal}\n\nQurucunun nəticəsi:\n${buildRes.text}`
  );

  emit({
    type: "stage_done",
    stage: 3,
    totalStages: 3,
    title: "Cilalayıcı & Yekunlaşdırıcı",
    model: polishRes.model,
    why: "Nəticə yoxlanıldı, səliqəyə salındı və istifadəyə hazır yekun forma verildi.",
    content: polishRes.text
  });

  emit({
    type: "final",
    finalAnswer: polishRes.text
  });

  return polishRes.text;
}

module.exports = { runFarAgentAllStream };
