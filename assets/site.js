/* Shared code for all three landing page options.
   Edit CONFIG below to change contact details everywhere at once. */
(function () {
  const CONFIG = {
    whatsapp: "18582437162",            // digits only, with country code (1 = US)
    whatsappDisplay: "+1 (858) 243-7162",
    email: "julian.edward.reyes@gmail.com",
    foundingSpots: 10,                  // founding-student spots left

    // Visitor stats. Paste your IDs here; leave "" to turn one off.
    analytics: {
      cloudflareToken: "b8fe93b67cb949f4a1108bf861b20516",              // Cloudflare Web Analytics token (no cookies, always on)
      ga4Id: "",                        // Google Analytics 4, e.g. "G-ABC123XYZ" (only after cookie consent)
      metaPixelId: "",                  // Meta Pixel, e.g. "123456789012345" (only after cookie consent)
    },
  };

  const WA_MSG = {
    pt: "Olá Julian! Vim pelo site e quero agendar minha aula experimental grátis.",
    en: "Hi Julian! I found your website and I'd like to book my free trial class.",
  };

  const root = document.documentElement;
  const lang = () => (root.dataset.lang === "en" ? "en" : "pt");
  // A page can set its own default message with data-wa-pt / data-wa-en on <html>
  const defaultMsg = () => (lang() === "en" ? root.dataset.waEn : root.dataset.waPt) || WA_MSG[lang()];
  const waLink = (text) => `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(text || defaultMsg())}`;

  /* ---------- Floating WhatsApp button ---------- */
  function addFloatingButton() {
    const a = document.createElement("a");
    a.className = "wa-float";
    a.setAttribute("data-wa", "");
    a.setAttribute("aria-label", "WhatsApp");
    a.innerHTML = `<span class="wa-tip"><span lang="pt">Fale comigo no WhatsApp</span><span lang="en">Message me on WhatsApp</span></span>
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>`;
    document.body.appendChild(a);
  }

  /* ---------- Level test ---------- */
  const QUESTIONS = [
    { s: "___ name is Ana.", o: ["My", "I", "Me"], a: 0 },
    { s: "She ___ to work every day.", o: ["go", "goes", "going"], a: 1 },
    { s: "There ___ two apples on the table.", o: ["is", "are", "be"], a: 1 },
    { s: "Yesterday I ___ to the beach.", o: ["go", "went", "gone"], a: 1 },
    { s: "I've lived in Brazil ___ 2019.", o: ["for", "since", "ago"], a: 1 },
    { s: "If it rains tomorrow, we ___ at home.", o: ["stay", "will stay", "would stay"], a: 1 },
    { s: "I'm really looking forward ___ you.", o: ["to see", "to seeing", "seeing"], a: 1 },
    { s: "She asked me where ___.", o: ["did I live", "I lived", "do I live"], a: 1 },
    { s: "The meeting was ___ until next week.", o: ["put off", "put out", "put up"], a: 0 },
    { s: "___ I known, I would have come earlier.", o: ["Had", "If", "Did"], a: 0 },
  ];
  const T = {
    pt: { label: "Complete a frase", of: "de", result: "Você acertou", estimated: "Seu nível estimado:", book: "Agendar aula grátis", redo: "Refazer o teste",
          levels: [["Iniciante", "A1–A2", "Ótimo ponto de partida! Vamos construir uma base sólida, com explicações em português quando precisar."],
                   ["Intermediário", "B1–B2", "Você já tem uma boa base. Agora é hora de destravar a fala com muita conversação."],
                   ["Avançado", "C1–C2", "Impressionante! Vamos refinar sua fluência para carreira, provas e situações reais."]],
          msg: (lvl, sc) => `Olá Julian! Fiz o teste de nível no site e acertei ${sc}/10 (${lvl}). Quero saber mais sobre as aulas!` },
    en: { label: "Complete the sentence", of: "of", result: "You got", estimated: "Your estimated level:", book: "Book a free class", redo: "Retake the test",
          levels: [["Beginner", "A1–A2", "Great starting point! We'll build a solid foundation, with explanations in Portuguese when you need them."],
                   ["Intermediate", "B1–B2", "You already have a good base. Now it's time to unlock your speaking with lots of conversation."],
                   ["Advanced", "C1–C2", "Impressive! Let's polish your fluency for your career, exams and real-life situations."]],
          msg: (lvl, sc) => `Hi Julian! I took the level test on your website and got ${sc}/10 (${lvl}). I'd like to know more about your classes!` },
  };

  function levelTest(el) {
    let step = 0, score = 0, locked = false;
    const btn = el.dataset.btn || "lt-btn", btn2 = el.dataset.btn2 || "lt-btn";
    function render() {
      const t = T[lang()];
      const prog = QUESTIONS.map((_, k) => `<i class="${k < step ? "on" : ""}"></i>`).join("");
      if (step < QUESTIONS.length) {
        const q = QUESTIONS[step];
        el.innerHTML = `<div class="lt-progress">${prog}</div>
          <div class="lt-label">${t.label} · ${step + 1} ${t.of} ${QUESTIONS.length}</div>
          <div class="lt-q">${q.s.replace("___", "<u>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</u>")}</div>
          <div class="lt-opts">${q.o.map((o, k) => `<button class="lt-opt" data-k="${k}">${o}</button>`).join("")}</div>`;
        el.querySelectorAll(".lt-opt").forEach((b) => (b.onclick = () => {
          if (locked) return; locked = true;
          if (step === 0) track("LevelTestStart");
          const ok = +b.dataset.k === q.a;
          if (ok) score++;
          b.classList.add(ok ? "correct" : "wrong");
          el.querySelectorAll(".lt-opt")[q.a].classList.add("correct");
          setTimeout(() => { step++; locked = false; render(); }, 700);
        }));
      } else {
        const idx = score <= 3 ? 0 : score <= 7 ? 1 : 2;
        const [name, cefr, desc] = t.levels[idx];
        if (!el.dataset.tracked) { el.dataset.tracked = "1"; track("LevelTestComplete", { level: T.en.levels[idx][0], score }); }
        el.innerHTML = `<div class="lt-progress">${prog}</div>
          <div class="lt-result lvl-${idx}">
            <div class="lt-label">${t.result} ${score} ${t.of} ${QUESTIONS.length}. ${t.estimated}</div>
            <div class="lt-badge">${name}</div>
            <div class="lt-cefr">${cefr}</div>
            <p class="lt-desc">${desc}</p>
            <div class="lt-actions">
              <a class="${btn}" data-lead href="${waLink(t.msg(name, score))}" target="_blank" rel="noopener">${t.book} →</a>
              <button class="${btn2}" data-redo>${t.redo}</button>
            </div>
          </div>`;
        el.querySelector("[data-redo]").onclick = () => { step = 0; score = 0; delete el.dataset.tracked; render(); };
      }
    }
    render();
    return { render };
  }

  /* ---------- Analytics + consent ---------- */
  const A = CONFIG.analytics;
  const needsConsent = () => !!(A.ga4Id || A.metaPixelId);
  const getConsent = () => { try { return localStorage.getItem("consent"); } catch (e) { return null; } };

  function loadScript(src, attrs) {
    const s = document.createElement("script");
    s.async = true; s.src = src;
    Object.entries(attrs || {}).forEach(([k, v]) => s.setAttribute(k, v));
    document.head.appendChild(s);
  }
  function loadCloudflare() {
    if (A.cloudflareToken) loadScript("https://static.cloudflareinsights.com/beacon.min.js", { "data-cf-beacon": JSON.stringify({ token: A.cloudflareToken }) });
  }
  function loadConsentedTrackers() {
    if (A.ga4Id && !window.gtag) {
      window.dataLayer = window.dataLayer || [];
      window.gtag = function () { dataLayer.push(arguments); };
      gtag("js", new Date()); gtag("config", A.ga4Id);
      loadScript("https://www.googletagmanager.com/gtag/js?id=" + A.ga4Id);
    }
    if (A.metaPixelId && !window.fbq) {
      const n = (window.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); });
      if (!window._fbq) window._fbq = n;
      n.push = n; n.loaded = true; n.version = "2.0"; n.queue = [];
      loadScript("https://connect.facebook.net/en_US/fbevents.js");
      fbq("init", A.metaPixelId); fbq("track", "PageView");
    }
  }

  // Event names: Meta standard event (or custom) + GA4 name
  const EVENTS = {
    Contact: { meta: "Contact", ga: "contact" },
    Lead: { meta: "Lead", ga: "generate_lead" },
    LevelTestStart: { meta: "LevelTestStart", custom: true, ga: "level_test_start" },
    LevelTestComplete: { meta: "LevelTestComplete", custom: true, ga: "level_test_complete" },
  };
  function track(name, params) {
    const e = EVENTS[name] || { meta: name, custom: true, ga: name };
    params = Object.assign({ page: location.pathname, lang: lang() }, params || {});
    try { if (window.fbq) fbq(e.custom ? "trackCustom" : "track", e.meta, params); } catch (err) {}
    try { if (window.gtag) gtag("event", e.ga, params); } catch (err) {}
  }

  function consentBanner() {
    if (!needsConsent()) return;
    const c = getConsent();
    if (c === "yes") { loadConsentedTrackers(); return; }
    if (c === "no") return;
    const privacy = new URL("../privacidade/", scriptSrc || location.href).href;
    const b = document.createElement("div");
    b.className = "consent";
    b.innerHTML = `<p><span lang="pt">Usamos cookies para medir visitas e melhorar nossos anúncios. </span><span lang="en">We use cookies to measure visits and improve our ads. </span><a href="${privacy}"><span lang="pt">Política de privacidade</span><span lang="en">Privacy policy</span></a></p>
      <div class="consent-actions"><button data-c="no"><span lang="pt">Recusar</span><span lang="en">Decline</span></button><button data-c="yes" class="yes"><span lang="pt">Aceitar</span><span lang="en">Accept</span></button></div>`;
    b.querySelectorAll("button").forEach((btn) => (btn.onclick = () => {
      try { localStorage.setItem("consent", btn.dataset.c); } catch (e) {}
      if (btn.dataset.c === "yes") loadConsentedTrackers();
      b.remove();
    }));
    document.body.appendChild(b);
  }

  // Track every WhatsApp / email click (links marked data-lead count as a Lead)
  document.addEventListener("click", (ev) => {
    const a = ev.target.closest && ev.target.closest("a[href]");
    if (!a) return;
    const href = a.getAttribute("href") || "";
    const method = href.indexOf("https://wa.me/") === 0 ? "whatsapp" : href.indexOf("mailto:") === 0 ? "email" : null;
    if (!method) return;
    const sec = a.closest("section, header, nav, footer, .wa-float, .fbar");
    const plan = a.closest(".plan");
    track(a.hasAttribute("data-lead") ? "Lead" : "Contact", {
      method,
      location: a.classList.contains("wa-float") ? "floating_button" : (sec && (sec.id || sec.tagName.toLowerCase())) || "page",
      plan: plan ? (plan.querySelector("h3") || {}).textContent : undefined,
    });
  }, true);

  /* ---------- Language + links ---------- */
  let tests = [];
  function apply() {
    const l = lang();
    root.lang = l === "en" ? "en" : "pt-BR";
    const title = l === "en" ? root.dataset.titleEn : root.dataset.titlePt;
    if (title) document.title = title;
    document.querySelectorAll("[data-wa]").forEach((a) => { a.href = waLink(); a.target = "_blank"; a.rel = "noopener"; });
    document.querySelectorAll("[data-email]").forEach((a) => { a.href = "mailto:" + CONFIG.email; if (a.dataset.email === "show") a.textContent = CONFIG.email; });
    document.querySelectorAll("[data-pt][data-en]").forEach((e) => (e.textContent = e.dataset[l]));
    document.querySelectorAll("[data-wa-display]").forEach((e) => (e.textContent = CONFIG.whatsappDisplay));
    document.querySelectorAll("[data-spots]").forEach((e) => (e.textContent = CONFIG.foundingSpots));
    document.querySelectorAll("[data-lang-toggle] button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.set === l)));
    tests.forEach((t) => t.render());
  }
  function setLang(l) {
    root.dataset.lang = l;
    try { localStorage.setItem("lang", l); } catch (e) {}
    apply();
  }

  window.EC = { waLink, lang, CONFIG, track,
    resetConsent() { try { localStorage.removeItem("consent"); } catch (e) {} location.reload(); } };
  const scriptSrc = document.currentScript && document.currentScript.src;

  document.addEventListener("DOMContentLoaded", () => {
    addFloatingButton();
    loadCloudflare();
    consentBanner();
    document.querySelectorAll("[data-lang-toggle] button").forEach((b) => (b.onclick = () => setLang(b.dataset.set)));
    tests = [...document.querySelectorAll("[data-level-test]")].map(levelTest);
    apply();
  });
})();
