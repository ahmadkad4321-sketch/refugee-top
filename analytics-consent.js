(function () {
  "use strict";
  const measurementId = "G-L511B325LC";
  const key = "refugee-top-analytics-consent";
  const bannerId = "rt-analytics-consent";
  const settingsId = "rt-privacy-settings";
  function loadAnalytics() {
    // Re-enable this GA4 property only after the visitor explicitly accepts again.
    window["ga-disable-" + measurementId] = false;
    if (window.__refugeeTopAnalyticsLoaded) {
      if (typeof window.gtag === "function") {
        window.gtag("consent", "update", { analytics_storage: "granted", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" });
      }
      return;
    }
    window.__refugeeTopAnalyticsLoaded = true;
    window.dataLayer = window.dataLayer || [];
    function gtag(){ window.dataLayer.push(arguments); }
    window.gtag = gtag;
    gtag("consent", "default", {
      analytics_storage: "denied",
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied",
      functionality_storage: "denied",
      personalization_storage: "denied",
      security_storage: "granted"
    });
    gtag("consent", "update", {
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
  }
  function disableAnalytics() {
    // This blocks further GA collection even though gtag.js may already be loaded.
    window["ga-disable-" + measurementId] = true;
    if (typeof window.gtag === "function") {
      window.gtag("consent", "update", { analytics_storage: "denied", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" });
    }
    const names = document.cookie.split(";").map(function (item) { return item.trim().split("=")[0]; });
    names.forEach(function (name) {
      if (name === "_ga" || name.indexOf("_ga_") === 0 || name === "_gid" || name === "_gat" || name.indexOf("_gat_") === 0 || name.indexOf("_gac_") === 0) {
        document.cookie = name + "=; Max-Age=0; path=/; SameSite=Lax";
        document.cookie = name + "=; Max-Age=0; path=/; domain=" + location.hostname + "; SameSite=Lax";
      }
    });
  }
  function saveChoice(choice) {
    try { localStorage.setItem(key, choice); } catch (e) {}
  }
  function getChoice() {
    try { return localStorage.getItem(key); } catch (e) { return null; }
  }
  function openBanner() {
    if (document.getElementById(bannerId)) return;
    const banner = document.createElement("section");
    banner.id = bannerId;
    banner.setAttribute("role", "dialog");
    banner.setAttribute("aria-modal", "false");
    banner.setAttribute("aria-label", "إعدادات الخصوصية والتحليلات");
    banner.style.cssText = "position:fixed;z-index:99999;bottom:16px;left:16px;right:16px;max-width:760px;margin:auto;background:#102f46;color:#fff;padding:18px;border-radius:14px;box-shadow:0 8px 32px rgba(0,0,0,.28);font:15px/1.7 Arial,sans-serif;direction:rtl";
    banner.innerHTML = '<strong style="display:block;font-size:17px;margin-bottom:6px">إعدادات الخصوصية</strong><p style="margin:0 0 12px">يعمل Google Analytics 4 فقط عندما تكون موافقتك على التحليلات مفعّلة. يمكنك القبول أو الرفض أو تغيير اختيارك لاحقاً من إعدادات الخصوصية، وسيبقى الموقع متاحاً في الحالتين. سحب الموافقة يوقف قياسات Analytics اللاحقة في هذا المتصفح. لا تُفعّل هذه الأداة إعلانات Google. <a href="privacy.html" style="color:#9fe2c0;text-decoration:underline">اقرأ سياسة الخصوصية</a>.</p><div style="display:flex;gap:10px;flex-wrap:wrap"><button id="rt-analytics-accept" type="button" style="border:0;border-radius:8px;padding:10px 16px;background:#39b980;color:#082b20;font-weight:700;cursor:pointer">موافقة على التحليلات</button><button id="rt-analytics-reject" type="button" style="border:1px solid #d5e2e8;border-radius:8px;padding:10px 16px;background:transparent;color:#fff;font-weight:700;cursor:pointer">رفض التحليلات</button></div>';
    document.body.appendChild(banner);
    document.getElementById("rt-analytics-accept").addEventListener("click", function () {
      saveChoice("accepted");
      banner.remove();
      loadAnalytics();
    });
    document.getElementById("rt-analytics-reject").addEventListener("click", function () {
      saveChoice("rejected");
      banner.remove();
      disableAnalytics();
    });
  }
  function addSettingsButton() {
    if (document.getElementById(settingsId)) return;
    const button = document.createElement("button");
    button.id = settingsId;
    button.type = "button";
    button.textContent = "إعدادات الخصوصية";
    button.setAttribute("aria-label", "إعادة فتح إعدادات الخصوصية");
    button.style.cssText = "position:fixed;z-index:9998;bottom:12px;left:12px;border:1px solid #cbd5e1;border-radius:20px;padding:8px 12px;background:#fff;color:#102f46;font:13px Arial,sans-serif;box-shadow:0 2px 10px rgba(0,0,0,.14);cursor:pointer";
    button.addEventListener("click", openBanner);
    document.body.appendChild(button);
  }
  const choice = getChoice();
  if (choice === "accepted") loadAnalytics();
  if (choice !== "accepted" && choice !== "rejected") {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", openBanner, { once: true });
    } else {
      openBanner();
    }
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", addSettingsButton, { once: true });
  } else {
    addSettingsButton();
  }
})();