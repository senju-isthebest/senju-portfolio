// Final Sequence, Secret Files, presets, data export, anchor transitions and responsive headings.
import type { Entry } from "./search";
const ar = () => document.documentElement.lang === "ar";
const t = (en: string, arabic: string) => (ar() ? arabic : en);
const still = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
const el = <K extends keyof HTMLElementTagNameMap>(tag: K, text = "") => { const n = document.createElement(tag); n.textContent = text; return n; };
const button = (text: string, run: () => void) => { const b = el("button", text); b.type = "button"; b.addEventListener("click", run); return b; };
const save = (k: string, v: string) => { try { localStorage.setItem(k, v); } catch { /* storage blocked */ } };
const load = (k: string) => { try { return localStorage.getItem(k); } catch { return null; } };

function open(title: string, lines: string[], actions: HTMLButtonElement[] = []) {
  const d = el("dialog"), h = el("h2", title);
  d.className = "privacy-dialog void-modal";
  d.setAttribute("aria-label", title);
  d.append(h, ...lines.map((l, i) => { const p = el("p", l); p.style.animationDelay = `${i * 0.6}s`; return p; }), ...actions, button(t("Close", "إغلاق"), () => d.close()));
  d.addEventListener("close", () => d.remove());
  document.body.append(d);
  d.showModal();
  return d;
}
function secrets() {
  save("senju-secret", "1");
  open(t("Secret files", "الملفات السرية"), [
    t("File 1: this site is static. It has no server of its own to store what you type.", "الملف ١: هذا الموقع ثابت، وليس له خادم خاص يخزن ما تكتبه."),
    t("File 2: your progress lives in this browser, unencrypted. You can export or clear it.", "الملف ٢: تقدمك محفوظ في هذا المتصفح دون تشفير. يمكنك تصديره أو مسحه."),
    t("File 3: the offline copy is kept by a service worker after your first visit.", "الملف ٣: يحتفظ عامل الخدمة بنسخة للعمل دون اتصال بعد زيارتك الأولى."),
  ]);
}
function finale() {
  const d = open("Ω", [
    t("Logic builds the structure.", "المنطق يبني الهيكل."),
    t("Imagination decides what it is for.", "الخيال يقرر غايته."),
    t("Creation is the part you can open and use.", "الإبداع هو ما يمكنك فتحه واستخدامه."),
  ], [button(t("Open the secret files", "افتح الملفات السرية"), () => { d.close(); secrets(); })]);
}
function exportData() {
  const data: Record<string, string> = {};
  try { Object.keys(localStorage).filter(k => k.startsWith("senju-")).forEach(k => { data[k] = localStorage.getItem(k)!; }); } catch { /* nothing readable */ }
  const a = el("a");
  a.href = URL.createObjectURL(new Blob([JSON.stringify({ exportedAt: new Date().toISOString(), data }, null, 2)], { type: "application/json" }));
  a.download = "senju-void-data.json";
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}
function importData() {
  const input = el("input");
  input.type = "file"; input.accept = "application/json";
  input.addEventListener("change", async () => {
    try {
      const file = input.files![0];
      if (file.size > 1_000_000) throw new Error("too large");
      const entries = Object.entries(JSON.parse(await file.text()).data as Record<string, unknown>)
        .filter((e): e is [string, string] => e[0].startsWith("senju-") && typeof e[1] === "string");
      if (!entries.length) throw new Error("empty");
      entries.forEach(([k, v]) => localStorage.setItem(k, v));
      location.reload();
    } catch { open(t("Import failed", "تعذر الاستيراد"), [t("Choose a file exported from this site.", "اختر ملفًا صدّرته من هذا الموقع.")]); }
  });
  input.click();
}
function preset(name: string) { document.documentElement.dataset.preset = name; save("senju-preset", name); }
preset(load("senju-preset") ?? "cinematic");

export const commands = (): Entry[] => [
  { label: t("Final sequence", "المشهد الختامي"), detail: "Ω finale", action: finale },
  { label: t("Focus preset", "وضع التركيز"), detail: "Preset: no grain, custom cursor or animation", action: () => preset("focus") },
  { label: t("Cinematic preset", "الوضع السينمائي"), detail: "Preset: default atmosphere", action: () => preset("cinematic") },
  { label: t("Import my local data", "استورد بياناتي المحلية"), detail: "Restore an exported JSON file", action: importData },
  { label: t("Export my local data", "صدّر بياناتي المحلية"), detail: "Download JSON", action: exportData },
  ...(load("senju-secret") ? [{ label: t("Secret files", "الملفات السرية"), detail: "Unlocked", action: secrets }] : []),
];

// Typing "void" outside a field opens the files.
let typed = "";
addEventListener("keydown", e => {
  if (e.ctrlKey || e.metaKey || e.altKey || e.key.length !== 1 || (e.target as Element).closest("input, textarea, select, dialog, [contenteditable]")) return;
  typed = (typed + e.key.toLowerCase()).slice(-4);
  if (typed === "void") { typed = ""; secrets(); }
});
const trigger = button("Ω", finale);
trigger.className = "privacy-trigger";
trigger.setAttribute("aria-label", "Final sequence");
document.querySelector(".site-footer")?.append(trigger);
// Cross-fade for in-page links. History, hash and focus behave as with a normal link.
document.addEventListener("click", e => {
  const link = (e.target as Element).closest<HTMLAnchorElement>('a[href^="#"]');
  const vt = (document as Document & { startViewTransition?: (f: () => void) => void }).startViewTransition;
  if (!link || !vt || still() || e.defaultPrevented || e.button || e.ctrlKey || e.metaKey || e.shiftKey || document.documentElement.dataset.preset === "focus") return;
  const hash = link.getAttribute("href")!;
  if (hash.length < 2 || !document.getElementById(hash.slice(1))) return;
  e.preventDefault();
  vt.call(document, () => {
    document.documentElement.style.scrollBehavior = "auto";
    location.hash = hash;
    document.documentElement.style.scrollBehavior = "";
  });
});
// Headings lean toward a mouse pointer. Letters are never split, so Arabic shaping stays intact.
document.addEventListener("pointermove", e => {
  if (e.pointerType !== "mouse" || still()) return;
  const h = (e.target as Element).closest<HTMLElement>(".display-title");
  if (!h) return;
  const box = h.getBoundingClientRect();
  h.style.setProperty("--lean", ((e.clientX - box.left) / box.width - 0.5).toFixed(2));
});
