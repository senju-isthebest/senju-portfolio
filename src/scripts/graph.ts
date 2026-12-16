// Project knowledge graph: which documented technologies each project uses, with a link per project.
import { projects } from "./expansion";
const host = document.querySelector("#dependency-graph");
if (host) {
  const el = <K extends keyof HTMLElementTagNameMap>(tag: K, text = "") => { const n = document.createElement(tag); n.textContent = text; return n; };
  const root = el("div"), title = el("h3"), filter = el("select"), list = el("ul"), caption = el("h4"), matrix = el("table");
  root.className = "explorer";
  const ar = () => document.documentElement.lang === "ar";
  const stacks = [...new Set(projects.flatMap(p => p.stack))].sort();
  const draw = () => {
    title.textContent = ar() ? "المشاريع والتقنيات" : "Projects and technologies";
    filter.setAttribute("aria-label", title.textContent);
    const chosen = filter.value;
    filter.replaceChildren(new Option(ar() ? "كل التقنيات" : "All technologies", ""), ...stacks.map(s => new Option(s, s)));
    filter.value = chosen;
    caption.textContent = ar() ? "مصفوفة التقنيات: ● موثقة، — غير موثقة" : "Technology matrix: ● documented, — not documented";
    matrix.replaceChildren();
    [["", ...projects.map(p => p.name)], ...stacks.map(s => [s, ...projects.map(p => (p.stack.includes(s) ? "●" : "—"))])].forEach((row, r) => {
      const tr = matrix.insertRow();
      row.forEach((v, c) => { const cell = el(r === 0 || c === 0 ? "th" : "td", v); if (r === 0 && c === 0) cell.textContent = ar() ? "التقنية" : "Technology"; tr.append(cell); });
    });
    list.replaceChildren(...projects.filter(p => !chosen || p.stack.includes(chosen)).map(p => {
      const li = el("li"), name = el("a", p.name), copy = el("button", ar() ? "انسخ رابط المشروع" : "Copy project link");
      li.id = `project-${p.id}`; li.tabIndex = -1;
      name.href = p.url; name.target = "_blank"; name.rel = "noreferrer";
      copy.type = "button";
      copy.addEventListener("click", async () => {
        const url = `${location.origin}${location.pathname}#${li.id}`;
        try { await navigator.clipboard.writeText(url); copy.textContent = ar() ? "تم النسخ" : "Copied"; }
        catch { location.hash = li.id; copy.textContent = ar() ? "انسخ من شريط العنوان" : "Copy it from the address bar"; }
      });
      li.append(name, el("span", p.stack.join(", ")), copy);
      return li;
    }));
  };
  // Shared links land here even though this list is built after page load.
  const follow = () => {
    if (!location.hash.startsWith("#project-")) return;
    const target = document.getElementById(location.hash.slice(1));
    target?.scrollIntoView(); target?.focus({ preventScroll: true });
  };
  root.append(title, filter, list, caption, matrix); host.append(root);
  filter.addEventListener("change", draw);
  new MutationObserver(draw).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  addEventListener("hashchange", follow);
  draw(); follow();
}
