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
      heading.textContent = "مصادر وروابط للمراجعة:";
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
    addMessage("assistant", "تم مسح سجل هذه الجلسة من نافذة المتصفح. لا تُحفظ المحادثات على خوادم لاجئ توب في هذه النسخة التجريبية.");
    status.textContent = "";
  });

  form.addEventListener("submit", async function (event) {
    event.preventDefault();
    const text = question.value.trim();
    if (!text || !acknowledge.checked) return;
    if (API_URL.indexOf("YOUR-WORKER-NAME") !== -1) {
      status.textContent = "المساعد قيد الإعداد ولم يتم ربط الخادم بعد. هذه النسخة لا ترسل سؤالك إلى أي خدمة.";
      return;
    }
    addMessage("user", text);
    question.value = "";
    send.disabled = true;
    status.textContent = "جارٍ إعداد الإجابة والتحقق من المصادر…";
    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text, language: document.documentElement.lang || "ar" })
      });
      const data = await response.json().catch(function () { return {}; });
      if (!response.ok) throw new Error(data.error || "تعذر الحصول على إجابة. حاول مجدداً لاحقاً.");
      addMessage("assistant", data.answer || "لم تصل إجابة قابلة للعرض.", data.sources || []);
      status.textContent = "إجابة إرشادية. تحقق من المصادر الرسمية قبل اتخاذ أي إجراء.";
    } catch (error) {
      status.textContent = error.message || "حدث خطأ في الاتصال.";
    } finally {
      send.disabled = false;
      question.focus();
    }
  });
})();