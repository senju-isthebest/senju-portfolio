// Unified search index, rebuilt each time the palette opens so it follows the current language and content.
import { commands } from "./void";
export type Entry = { label: string; detail: string; text?: string; href?: string; action?: () => void };
// Ignore case, accents (SŌRA = sora) and Arabic diacritics and letter variants.
export const fold = (v: string) => v.normalize("NFKD").replace(/[\p{M}\u0640]/gu, "").replace(/ى/g, "ي").replace(/ة/g, "ه").toLowerCase();
const clean = (n: Element | null | undefined) => ((n as HTMLElement | null)?.innerText ?? n?.textContent)?.replace(/\s+/g, " ").trim() ?? "";
const goTo = (n: Element) => () => {
  n.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  if (n instanceof HTMLElement) { n.tabIndex = -1; n.focus({ preventScroll: true }); }
};
export function buildIndex(): Entry[] {
  const entries: Entry[] = [];
  document.querySelectorAll("main section, main article").forEach(n => {
    if (n.closest("[hidden]")) return;
    const label = clean(n.querySelector("h1, h2, h3, h4, b, strong"));
    if (label) entries.push({ label, detail: n.tagName === "SECTION" ? "Section" : clean(n.closest("section")?.querySelector("h2")) || "Entry", text: clean(n), action: goTo(n) });
  });
  try {
    for (const r of JSON.parse(localStorage.getItem("senju-explorer-v1") ?? "{}").repos ?? [])
      entries.push({ label: r.name, detail: "Repository on GitHub", text: `${r.description ?? ""} ${r.language ?? ""}`, action: () => void window.open(r.html_url, "_blank", "noopener") });
  } catch { /* no saved repositories */ }
  const privacy = document.querySelector<HTMLButtonElement>(".privacy-trigger");
  if (privacy) entries.push({ label: clean(privacy), detail: "Privacy", text: "privacy clear storage خصوصية", action: () => privacy.click() });
  return entries.concat(commands());
}
export function search(items: Entry[], query: string, commands: number): Entry[] {
  const terms = fold(query).split(/\s+/).filter(Boolean);
  if (!terms.length) return items.slice(0, commands);
  const score = (i: Entry) => {
    const label = fold(`${i.label} ${i.detail}`), all = `${label} ${fold(i.text ?? "")}`;
    return terms.every(t => all.includes(t)) ? (terms.every(t => label.includes(t)) ? 2 : 1) : 0;
  };
  return items.map(i => [score(i), i] as const).filter(([s]) => s).sort((a, b) => b[0] - a[0]).slice(0, 20).map(([, i]) => i);
}
