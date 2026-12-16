// Local data controls. Only touches keys and caches this site created.
const copy = {
  en: { open: "Your local data", title: "Data stored in this browser", body: "Preferences, progress, time capsules and cached GitHub data stay in this browser. They are not encrypted. Clearing also removes the offline copy and cannot be undone.", clear: "Clear my data", close: "Close", fail: "Could not clear everything. Use your browser’s site data settings." },
  ar: { open: "بياناتك المحلية", title: "البيانات المخزنة في هذا المتصفح", body: "تبقى التفضيلات والتقدم والكبسولات الزمنية وبيانات GitHub المؤقتة في هذا المتصفح، وهي غير مشفرة. المسح يزيل أيضًا النسخة المتاحة دون اتصال ولا يمكن التراجع عنه.", clear: "امسح بياناتي", close: "إغلاق", fail: "تعذر مسح كل البيانات. استخدم إعدادات بيانات الموقع في متصفحك." },
};
const make = <K extends keyof HTMLElementTagNameMap>(tag: K) => document.createElement(tag);
const trigger = make("button"), dialog = make("dialog"), title = make("h2"), body = make("p"), clear = make("button"), close = make("button");
trigger.type = clear.type = close.type = "button";
trigger.className = "privacy-trigger";
dialog.className = "privacy-dialog";
title.id = "privacy-title";
dialog.setAttribute("aria-labelledby", title.id);
dialog.append(title, body, clear, close);
(document.querySelector(".site-footer") ?? document.body).append(trigger);
document.body.append(dialog);
const text = () => copy[document.documentElement.lang === "ar" ? "ar" : "en"];
function render() {
  const t = text();
  trigger.textContent = t.open; title.textContent = t.title; body.textContent = t.body;
  clear.textContent = t.clear; close.textContent = t.close;
}
render();
new MutationObserver(render).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
trigger.addEventListener("click", () => { render(); dialog.showModal(); });
close.addEventListener("click", () => dialog.close());
clear.addEventListener("click", async () => {
  try {
    for (const store of [localStorage, sessionStorage])
      Object.keys(store).filter(k => k.startsWith("senju-")).forEach(k => store.removeItem(k));
    if ("caches" in window)
      await Promise.all((await caches.keys()).filter(k => k.startsWith("senju-")).map(k => caches.delete(k)));
    location.reload();
  } catch { body.textContent = text().fail; }
});
export {};
