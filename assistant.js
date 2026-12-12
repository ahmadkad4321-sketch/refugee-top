(function () {
  "use strict";
  const API_URL = "https://YOUR-WORKER-NAME.YOUR-SUBDOMAIN.workers.dev/api/chat";
  const form = document.getElementById("rt-chat-form");
  if (!form) return;
  const log = document.getElementById("rt-chat-log");
  const question = document.getElementById("rt-question");
  const acknowledge = document.getElementById("rt-privacy-ack");
  const send = document.getElementById("rt-send");
  const status = document.getElementById("rt-chat-status");
  const clear = document.getElementById("rt-clear-chat");
  const languageSelect = document.getElementById("rt-language");
  const copy = {
    ar: {
      home:"الرئيسية",privacy:"الخصوصية",editorial:"سياسة التحرير",back:"← العودة إلى لاجئ توب",
      title:"المساعد الذكي من لاجئ توب",intro:"اسأل عن اللجوء والحماية الدولية وإعادة التوطين والإقامة والعمل والهجرة القانونية في دول العالم. يساعدك المساعد على فهم المعلومات العامة والوصول إلى الجهات الرسمية، ولا يمثل جهة حكومية أو يقدم استشارة قانونية.",
      privacyTitle:"حماية خصوصيتك أولاً:",privacyText:"لا تكتب اسمك الكامل أو رقم ملف المفوضية أو جواز السفر أو العنوان أو أي بيانات صحية حساسة. يُرسل السؤال إلى مزود الذكاء الاصطناعي لمعالجته. لا تُحفظ المحادثات على خوادم لاجئ توب في هذه النسخة التجريبية. راجع",privacyLink:"سياسة الخصوصية",
      chatLabel:"محادثة المساعد",chatTitle:"مستشار المعلومات – لاجئ توب",chatSub:"نسخة تجريبية · إجابات إرشادية مع مصادر عند توفرها",clear:"مسح المحادثة",
      welcome:"مرحباً بك!",welcomeText:"اكتب سؤالك مع تحديد الدولة والموضوع. مثال: ما شروط لمّ الشمل في ألمانيا لحامل إقامة الحماية؟",welcomeNote:"للحصول على إجابة أدق، اذكر الدولة ونوع الإجراء والسنة، من دون مشاركة معلومات تعريفية شخصية.",
      questionLabel:"اكتب سؤالك",placeholder:"اكتب سؤالك هنا… (حتى 4000 حرف)",ack:"أفهم أن سؤالي سيُرسل إلى مزود الذكاء الاصطناعي لمعالجته، ولن أدرج بيانات شخصية حساسة.",send:"إرسال السؤال",
      disclaimer:"المعلومات عامة وقد لا تعكس آخر تغيير قانوني في كل دولة. تحقق دائماً من المصدر الرسمي قبل اتخاذ قرار أو تقديم طلب. في الحالات العاجلة أو المواعيد القانونية القريبة، تواصل مع الجهة المختصة أو مستشار مؤهل.",
      ready:"المساعد قيد الإعداد ولم يتم ربط الخادم بعد. لم يتم إرسال سؤالك إلى أي خدمة.",working:"جارٍ إعداد الإجابة والتحقق من المصادر…",error:"تعذر الحصول على إجابة. حاول مجدداً لاحقاً.",done:"إجابة إرشادية. تحقق من المصادر الرسمية قبل اتخاذ أي إجراء.",cleared:"تم مسح سجل هذه الجلسة من نافذة المتصفح. لا تُحفظ المحادثات على خوادم لاجئ توب في هذه النسخة التجريبية.",sources:"مصادر وروابط للمراجعة:"
    },
    de: {
      home:"Startseite",privacy:"Datenschutz",editorial:"Redaktionsrichtlinie",back:"← Zurück zu Refugee Top",
      title:"Der intelligente Assistent von Refugee Top",intro:"Fragen Sie nach Asyl, internationalem Schutz, Resettlement, Aufenthalt, Arbeit und legaler Migration weltweit. Der Assistent bietet allgemeine Orientierung und verweist auf offizielle Stellen. Er ist keine Behörde und bietet keine Rechtsberatung.",
      privacyTitle:"Datenschutz zuerst:",privacyText:"Geben Sie nicht Ihren vollständigen Namen, Ihre UNHCR-Aktennummer, Passnummer, Adresse oder sensible Gesundheitsdaten ein. Ihre Frage wird zur Verarbeitung an den KI-Anbieter gesendet. In dieser Testversion werden Gespräche nicht auf Refugee-Top-Servern gespeichert. Lesen Sie die",privacyLink:"Datenschutzerklärung",
      chatLabel:"Assistenten-Chat",chatTitle:"Informationsassistent – Refugee Top",chatSub:"Testversion · Orientierung mit Quellen, sofern verfügbar",clear:"Chat löschen",
      welcome:"Willkommen!",welcomeText:"Nennen Sie in Ihrer Frage das Land und das Thema. Beispiel: Welche Voraussetzungen gelten für den Familiennachzug bei subsidiärem Schutz in Deutschland?",welcomeNote:"Für eine genauere Antwort nennen Sie bitte Land, Verfahren und Jahr, ohne persönliche Identifikationsdaten zu teilen.",
      questionLabel:"Ihre Frage",placeholder:"Schreiben Sie Ihre Frage… (max. 4000 Zeichen)",ack:"Ich verstehe, dass meine Frage zur Verarbeitung an den KI-Anbieter gesendet wird. Ich gebe keine sensiblen personenbezogenen Daten ein.",send:"Frage senden",
      disclaimer:"Die Informationen sind allgemein und spiegeln möglicherweise nicht die neuesten Rechtsänderungen in jedem Land wider. Prüfen Sie offizielle Quellen, bevor Sie handeln. Bei dringenden Fällen oder nahen Fristen wenden Sie sich an die zuständige Stelle oder qualifizierte Beratung.",
      ready:"Der Assistent wird noch eingerichtet. Der Server ist nicht verbunden. Ihre Frage wurde an keinen Dienst gesendet.",working:"Antwort und Quellen werden geprüft…",error:"Die Antwort konnte nicht abgerufen werden. Bitte versuchen Sie es später erneut.",done:"Allgemeine Orientierung. Prüfen Sie offizielle Quellen, bevor Sie handeln.",cleared:"Der Sitzungsverlauf wurde aus diesem Browserfenster entfernt. In dieser Testversion werden Gespräche nicht auf Refugee-Top-Servern gespeichert.",sources:"Quellen und Links zur Prüfung:"
    },
    en: {
      home:"Home",privacy:"Privacy",editorial:"Editorial policy",back:"← Back to Refugee Top",
      title:"The Refugee Top AI Assistant",intro:"Ask about asylum, international protection, resettlement, residence, work and lawful migration around the world. The assistant provides general guidance and points to official authorities. It is not a government agency and does not provide legal advice.",
      privacyTitle:"Your privacy comes first:",privacyText:"Do not enter your full name, UNHCR case number, passport number, address or sensitive health information. Your question is sent to the AI provider for processing. Conversations are not stored on Refugee Top servers in this test version. Read the",privacyLink:"Privacy Policy",
      chatLabel:"Assistant chat",chatTitle:"Information Assistant – Refugee Top",chatSub:"Test version · Guidance with sources when available",clear:"Clear chat",
      welcome:"Welcome!",welcomeText:"Include the country and topic in your question. Example: What are the family reunification requirements for a person with subsidiary protection in Germany?",welcomeNote:"For a more precise answer, mention the country, procedure and year without sharing identifying personal information.",
      questionLabel:"Your question",placeholder:"Type your question… (up to 4,000 characters)",ack:"I understand my question will be sent to the AI provider for processing, and I will not include sensitive personal information.",send:"Send question",
      disclaimer:"This is general information and may not reflect the latest legal changes in every country. Always verify official sources before making a decision or applying. For urgent situations or imminent deadlines, contact the relevant authority or a qualified adviser.",
      ready:"The assistant is still being configured. The server is not connected. Your question was not sent to any service.",working:"Preparing an answer and checking sources…",error:"The answer could not be retrieved. Please try again later.",done:"General guidance. Verify official sources before taking action.",cleared:"This session has been cleared from the browser window. Conversations are not stored on Refugee Top servers in this test version.",sources:"Sources and links for review:"
    }
  };
  let currentLanguage = "ar";
  function applyLanguage(language) {
    currentLanguage = copy[language] ? language : "ar";
    const t = copy[currentLanguage];
    document.documentElement.lang = currentLanguage;
    document.documentElement.dir = currentLanguage === "ar" ? "rtl" : "ltr";
    document.querySelectorAll("[data-i18n]").forEach(function (element) {
      const key = element.getAttribute("data-i18n");
      if (t[key]) element.textContent = t[key];
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach(function (element) {
      const key = element.getAttribute("data-i18n-placeholder");
      if (t[key]) element.placeholder = t[key];
    });
    document.querySelectorAll("[data-i18n-aria]").forEach(function (element) {
      const key = element.getAttribute("data-i18n-aria");
      if (t[key]) element.setAttribute("aria-label", t[key]);
    });
    status.textContent = "";
  }
  languageSelect.addEventListener("change", function () { applyLanguage(languageSelect.value); });
  applyLanguage(languageSelect.value || "ar");

  function addMessage(role, text, sources) {
    const article = document.createElement("article");
    article.className = "rt-message " + (role === "user" ? "rt-user-message" : "rt-assistant-message");
    const paragraph = document.createElement("p");
    paragraph.textContent = text;
    article.appendChild(paragraph);
    if (Array.isArray(sources) && sources.length) {
      const section = document.createElement("section");
      section.className = "rt-sources";
      const heading = document.createElement("strong");
      heading.textContent = copy[currentLanguage].sources;
      section.appendChild(heading);
      const list = document.createElement("ul");
      sources.forEach(function (source) {
        try {
          const url = new URL(source.url);
          if (url.protocol !== "https:") return;
          const item = document.createElement("li");
          const link = document.createElement("a");
          link.href = url.href;
          link.target = "_blank";
          link.rel = "noopener noreferrer";
          link.textContent = source.title || url.hostname;
          item.appendChild(link);
          list.appendChild(item);
        } catch (_) {}
      });
      if (list.children.length) section.appendChild(list);
      article.appendChild(section);
    }
    log.appendChild(article);
    log.scrollTop = log.scrollHeight;
  }

  clear.addEventListener("click", function () {
    log.replaceChildren();
    addMessage("assistant", copy[currentLanguage].cleared);
    status.textContent = "";
  });

  form.addEventListener("submit", async function (event) {
    event.preventDefault();
    const text = question.value.trim();
    if (!text || !acknowledge.checked) return;
    if (API_URL.indexOf("YOUR-WORKER-NAME") !== -1) {
      status.textContent = copy[currentLanguage].ready;
      return;
    }
    addMessage("user", text);
    question.value = "";
    send.disabled = true;
    status.textContent = copy[currentLanguage].working;
    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text, language: currentLanguage })
      });
      const data = await response.json().catch(function () { return {}; });
      if (!response.ok) throw new Error(data.error || copy[currentLanguage].error);
      addMessage("assistant", data.answer || copy[currentLanguage].error, data.sources || []);
      status.textContent = copy[currentLanguage].done;
    } catch (error) {
      status.textContent = error.message || copy[currentLanguage].error;
    } finally {
      send.disabled = false;
      question.focus();
    }
  });
})();