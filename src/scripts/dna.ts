// Developer DNA, skill tree and capability radar. Every value is a count of documented project evidence.
import { projects } from "./expansion";
const host = document.querySelector("#dependency-graph");
if (host) {
  const el = <K extends keyof HTMLElementTagNameMap>(tag: K, text = "") => { const n = document.createElement(tag); n.textContent = text; return n; };
  const NS = "http://www.w3.org/2000/svg";
  const svg = (tag: string, a: Record<string, string | number>, text = "") => { const n = document.createElementNS(NS, tag); Object.entries(a).forEach(([k, v]) => n.setAttribute(k, String(v))); n.textContent = text; return n; };
  const root = el("div"); root.className = "explorer dna";
  const cats = [...new Set(projects.map(p => p.category))];
  const techs = (c: string) => [...new Set(projects.filter(p => p.category === c).flatMap(p => p.stack))];
  const all = [...new Set(projects.flatMap(p => p.stack))];
  function draw() {
    const ar = document.documentElement.lang === "ar", t = (e: string, a: string) => (ar ? a : e);
    const max = Math.max(...cats.map(c => techs(c).length), 1);
    const point = (i: number, r: number) => [Math.cos((i / cats.length) * 2 * Math.PI - Math.PI / 2) * r, Math.sin((i / cats.length) * 2 * Math.PI - Math.PI / 2) * r];
    const radar = svg("svg", { viewBox: "-200 -140 400 280", role: "img", "aria-label": cats.map(c => `${c}: ${techs(c).length}`).join(", ") });
    radar.append(
      svg("polygon", { class: "grid", points: cats.map((_, i) => point(i, 100).join()).join(" ") }),
      svg("polygon", { class: "value", points: cats.map((c, i) => point(i, (techs(c).length / max) * 100).join()).join(" ") }),
      ...cats.map((c, i) => { const [x, y] = point(i, 120); return svg("text", { x, y, "text-anchor": "middle" }, `${i + 1}`); }),
    );
    const key = el("ol"); key.append(...cats.map(c => el("li", `${c}: ${techs(c).length}`)));
    const tree = el("div");
    tree.append(...cats.map(c => {
      const branch = el("details"); branch.append(el("summary", c));
      const leaves = el("ul");
      leaves.append(...techs(c).map(s => el("li", `${s}: ${projects.filter(p => p.category === c && p.stack.includes(s)).map(p => p.name).join(", ")}`)));
      branch.append(leaves); return branch;
    }));
    const strands = el("div");
    strands.append(...projects.map(p => {
      const row = el("div"), strip = el("span"); row.className = "strand"; strip.setAttribute("aria-hidden", "true");
      strip.append(...all.map(s => { const cell = el("i"); if (p.stack.includes(s)) cell.className = "on"; cell.title = s; return cell; }));
      row.append(el("b", p.name), strip, el("small", p.stack.join(", ")));
      return row;
    }));
    root.replaceChildren(
      el("h3", t("Developer DNA", "الحمض البرمجي")), strands,
      el("h3", t("Capability radar", "رادار القدرات")), el("p", t("Documented technologies per project area. A count, not a skill level.", "التقنيات الموثقة لكل مجال. عدد وليس مستوى مهارة.")), radar, key,
      el("h3", t("Skill tree", "شجرة المهارات")), tree,
    );
  }
  new MutationObserver(draw).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  host.append(root); draw();
}
