// One pan-and-zoom canvas with parallel views of the same documented project data.
import { projects } from "./expansion";
const host = document.querySelector("#dependency-graph");
if (host) {
  const NS = "http://www.w3.org/2000/svg";
  const el = <K extends keyof HTMLElementTagNameMap>(tag: K, text = "") => { const n = document.createElement(tag); n.textContent = text; return n; };
  const svgEl = (tag: string, attrs: Record<string, string | number>) => { const n = document.createElementNS(NS, tag); for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, String(v)); return n; };
  const ar = () => document.documentElement.lang === "ar";
  const root = el("div"), title = el("h3"), views = el("select"), tools = el("div"), info = el("p"), textTitle = el("summary"), textList = el("ul"), details = el("details");
  const svg = svgEl("svg", { tabindex: 0, role: "group" }) as SVGSVGElement;
  root.className = "explorer universe"; info.setAttribute("role", "status");
  details.append(textTitle, textList);
  let x = -400, y = -300, w = 800;
  const frame = () => svg.setAttribute("viewBox", `${x} ${y} ${w} ${w * 0.75}`);
  const zoom = (f: number) => { const next = Math.min(1600, Math.max(250, w * f)); x += (w - next) / 2; y += ((w - next) * 0.75) / 2; w = next; frame(); };
  const pan = (dx: number, dy: number) => { x += dx; y += dy; frame(); };
  const reset = () => { x = -400; y = -300; w = 800; frame(); };
  for (const [label, run] of [["+", () => zoom(0.8)], ["−", () => zoom(1.25)], ["⟲", reset]] as const) {
    const b = el("button", label); b.type = "button"; b.setAttribute("aria-label", label === "+" ? "Zoom in" : label === "−" ? "Zoom out" : "Reset view"); b.addEventListener("click", run); tools.append(b);
  }
  // Each view is a set of hubs; a project links to every hub it belongs to.
  const hubsFor: Record<string, (p: (typeof projects)[number]) => string[]> = { technology: p => p.stack, category: p => [p.category] };
  function draw() {
    const names: Record<string, string> = ar() ? { technology: "عالم التقنيات", category: "عالم المجالات" } : { technology: "Technology universe", category: "Category universe" };
    title.textContent = ar() ? "خريطة الكون" : "Universe map";
    textTitle.textContent = ar() ? "الروابط كنص" : "Connections as text";
    svg.setAttribute("aria-label", ar() ? "استخدم الأسهم للتحريك و + و - للتكبير" : "Arrow keys pan, plus and minus zoom");
    views.setAttribute("aria-label", title.textContent);
    const view = views.value || "technology";
    views.replaceChildren(...Object.entries(names).map(([v, n]) => new Option(n, v))); views.value = view;
    const of = hubsFor[view];
    const hubs = [...new Set(projects.flatMap(of))];
    const ring = (i: number, n: number, r: number) => [Math.cos((i / n) * 2 * Math.PI - Math.PI / 2) * r, Math.sin((i / n) * 2 * Math.PI - Math.PI / 2) * r];
    const at = new Map<string, number[]>();
    projects.forEach((p, i) => at.set("p:" + p.name, ring(i, projects.length, 110)));
    hubs.forEach((h, i) => at.set("h:" + h, ring(i, hubs.length, 250)));
    svg.replaceChildren();
    for (const p of projects) for (const h of of(p)) {
      const [x1, y1] = at.get("p:" + p.name)!, [x2, y2] = at.get("h:" + h)!;
      svg.append(svgEl("line", { x1, y1, x2, y2 }));
    }
    for (const [key, [cx, cy]] of at) {
      const name = key.slice(2), isProject = key.startsWith("p:");
      const links = isProject ? of(projects.find(p => p.name === name)!) : projects.filter(p => of(p).includes(name)).map(p => p.name);
      const g = svgEl("g", { tabindex: 0, role: "button", "aria-label": name });
      const label = svgEl("text", { x: cx, y: cy - (isProject ? 18 : 11), "text-anchor": "middle" }); label.textContent = name;
      g.append(svgEl("circle", { cx, cy, r: isProject ? 12 : 6, class: isProject ? "project" : "hub" }), label);
      const pick = () => { info.textContent = `${name}: ${links.join(", ")}`; };
      g.addEventListener("click", pick);
      g.addEventListener("keydown", e => { const k = (e as KeyboardEvent).key; if (k === "Enter" || k === " ") { e.preventDefault(); pick(); } });
      svg.append(g);
    }
    textList.replaceChildren(...projects.map(p => el("li", `${p.name}: ${of(p).join(", ")}`)));
    info.textContent = "";
    frame();
  }
  svg.addEventListener("keydown", e => {
    const step = w / 10, moves: Record<string, () => void> = { ArrowLeft: () => pan(-step, 0), ArrowRight: () => pan(step, 0), ArrowUp: () => pan(0, -step), ArrowDown: () => pan(0, step), "+": () => zoom(0.8), "=": () => zoom(0.8), "-": () => zoom(1.25) };
    if (moves[e.key]) { e.preventDefault(); moves[e.key](); }
  });
  // Drag to pan. Plain wheel still scrolls the page; Ctrl + wheel zooms.
  svg.addEventListener("pointermove", e => { if (e.buttons & 1) { const s = w / svg.clientWidth; pan(-e.movementX * s, -e.movementY * s); } });
  svg.addEventListener("wheel", e => { if (e.ctrlKey) { e.preventDefault(); zoom(e.deltaY > 0 ? 1.1 : 0.9); } }, { passive: false });
  views.addEventListener("change", draw);
  new MutationObserver(draw).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  root.append(title, views, tools, svg, info, details); host.append(root);
  draw();
}
