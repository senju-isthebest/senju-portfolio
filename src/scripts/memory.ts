// Local archive: saved sections and notes, newest first. Entries are articles, so palette search finds them.
type Item = { at: number; title: string; note: string; hash: string };
const KEY = "senju-archive-v1";
const host = document.querySelector("#time-capsule");
if (host) {
  const el = <K extends keyof HTMLElementTagNameMap>(tag: K, text = "") => { const n = document.createElement(tag); n.textContent = text; return n; };
  const ar = () => document.documentElement.lang === "ar";
  const t = (en: string, a: string) => (ar() ? a : en);
  const root = el("div"), title = el("h3"), help = el("p"), name = el("input"), note = el("textarea"), add = el("button"), here = el("button"), status = el("p"), list = el("div");
  root.className = "explorer archive"; status.setAttribute("role", "status"); add.type = here.type = "button"; name.maxLength = 80; note.maxLength = 500;
  const read = (): Item[] => { try { const v = JSON.parse(localStorage.getItem(KEY) ?? "[]"); return Array.isArray(v) ? v.filter(i => typeof i?.title === "string") : []; } catch { return []; } };
  const write = (items: Item[]) => { try { localStorage.setItem(KEY, JSON.stringify(items.slice(0, 100))); render(); return true; } catch { status.textContent = t("This browser blocked saving.", "منع المتصفح الحفظ."); return false; } };
  function render() {
    title.textContent = t("Your archive", "أرشيفك");
    help.textContent = t("Saved only in this browser. Export it from the command palette.", "يُحفظ في هذا المتصفح فقط. يمكنك تصديره من لوحة الأوامر.");
    for (const [field, text] of [[name, t("Title", "العنوان")], [note, t("Note", "ملاحظة")]] as const) { field.placeholder = text; field.setAttribute("aria-label", text); }
    add.textContent = t("Save note", "احفظ الملاحظة"); here.textContent = t("Save the section I was reading", "احفظ القسم الذي كنت أقرؤه");
    const items = read();
    list.replaceChildren(...items.map((item, i) => {
      const card = el("article"), remove = el("button", t("Delete", "احذف"));
      remove.type = "button"; remove.setAttribute("aria-label", `${remove.textContent}: ${item.title}`);
      remove.addEventListener("click", () => write(read().filter((_, n) => n !== i)));
      card.append(el("strong", item.title), el("small", new Date(item.at).toLocaleDateString(ar() ? "ar-JO" : "en-GB", { dateStyle: "medium" })), el("p", item.note));
      if (item.hash.startsWith("#")) { const link = el("a", t("Open section", "افتح القسم")); link.href = item.hash; card.append(link); }
      card.append(remove);
      return card;
    }));
    if (!items.length) list.append(el("p", t("Nothing saved yet.", "لا يوجد شيء محفوظ بعد.")));
  }
  const save = (heading: string, text: string, hash: string) => {
    if (write([{ at: Date.now(), title: heading, note: text, hash }, ...read()])) status.textContent = t("Saved.", "تم الحفظ.");
  };
  // Remember the last section (other than this one) that crossed the middle of the screen.
  let current: Element | undefined;
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting && e.target !== host) current = e.target; }), { rootMargin: "-50% 0px -50% 0px" });
  document.querySelectorAll("main section[id]").forEach(s => io.observe(s));
  add.addEventListener("click", () => {
    if (!name.value.trim()) { status.textContent = t("Add a title first.", "أضف عنوانًا أولًا."); name.focus(); return; }
    save(name.value.trim(), note.value.trim(), ""); name.value = note.value = "";
  });
  here.addEventListener("click", () => {
    if (current) save(current.querySelector<HTMLElement>("h1, h2, h3")?.innerText.replace(/\s+/g, " ") || current.id, "", `#${current.id}`);
    else status.textContent = t("Scroll through another section first.", "تصفح قسمًا آخر أولًا.");
  });
  root.append(title, help, name, note, add, here, status, list); host.append(root);
  new MutationObserver(render).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  render();
}
// Accessibility repairs for existing widgets, found by an axe audit.
document.querySelectorAll<HTMLElement>(".tech-lane-window").forEach(n => { n.tabIndex = 0; n.setAttribute("role", "group"); n.setAttribute("aria-label", n.closest(".tech-lane")?.querySelector("b, strong, span")?.textContent ?? "Technology list"); });
document.querySelectorAll(".card-qr[aria-label]").forEach(n => n.removeAttribute("aria-label"));
document.querySelector(".visit-lens")?.setAttribute("role", "complementary");
export {};
