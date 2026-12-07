(function () {
  const measurementId = "G-L511B325LC";
  const key = "refugee-top-analytics-consent";
  const loadAnalytics = () => {
    if (window.__refugeeTopAnalyticsLoaded) return;
    window.__refugeeTopAnalyticsLoaded = true;
    window.dataLayer = window.dataLayer || [];
    function gtag(){ dataLayer.push(arguments); }
    window.gtag = gtag;
    gtag("consent", "default", {
      analytics_storage: "granted",
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied"
    });
    gtag("js", new Date());
    gtag("config", measurementId);
    const script = document.createElement("script");
    script.async = true;
    script.src = "https://www.googletagmanager.com/gtag/js?id=" + measurementId;
    document.head.appendChild(script);
  };
  const saved = localStorage.getItem(key);
  if (saved === "accepted") {
    loadAnalytics();
    return;
  }
  if (saved === "rejected") return;
  if (document.getElementById("rt-analytics-consent")) return;
  const banner = document.createElement("section");
  banner.id = "rt-analytics-consent";
  banner.setAttribute("role", "dialog");
  banner.setAttribute("aria-live", "polite");
  banner.setAttribute("aria-label", "إعدادات ملفات تعريف الارتباط");
  banner.style.cssText = "position:fixed;z-index:99999;bottom:16px;left:16px;right:16px;max-width:760px;margin:auto;background:#102f46;color:#fff;padding:18px;border-radius:14px;box-shadow:0 8px 32px rgba(0,0,0,.28);font:15px/1.7 Arial,sans-serif;direction:rtl";
  banner.innerHTML = '<strong style="display:block;font-size:17px;margin-bottom:6px">إعدادات الخصوصية</strong><p style="margin:0 0 12px">نستخدم Google Analytics لفهم زيارات موقع لاجئ توب وتحسين المحتوى. لن يتم تشغيل التحليلات إلا بعد موافقتك. يمكنك القبول أو الرفض، وسيظل الموقع قابلاً للاستخدام في الحالتين. <a href="privacy.html" style="color:#9fe2c0;text-decoration:underline">سياسة الخصوصية</a>.</p><div style="display:flex;gap:10px;flex-wrap:wrap"><button id="rt-analytics-accept" type="button" style="border:0;border-radius:8px;padding:10px 16px;background:#39b980;color:#082b20;font-weight:700;cursor:pointer">موافقة</button><button id="rt-analytics-reject" type="button" style="border:1px solid #d5e2e8;border-radius:8px;padding:10px 16px;background:transparent;color:#fff;font-weight:700;cursor:pointer">رفض</button></div>';
  document.body.appendChild(banner);
  document.getElementById("rt-analytics-accept").addEventListener("click", function () {
    localStorage.setItem(key, "accepted");
    banner.remove();
    loadAnalytics();
  });
  document.getElementById("rt-analytics-reject").addEventListener("click", function () {
    localStorage.setItem(key, "rejected");
    banner.remove();
  });
})();