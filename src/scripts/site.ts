import { buildIndex, search } from "./search";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches || (() => { try { return localStorage.getItem("senju-effects") === "reduced" || localStorage.getItem("senju-reading") === "on"; } catch { return false; } })();
const intro = document.querySelector<HTMLElement>("#intro");
const signatureText = document.querySelector<SVGTextElement>(".signature-name");
const signatureFlourish = document.querySelector<SVGPathElement>(".signature-flourish");
const enterButton = document.querySelector<HTMLButtonElement>("#enter-site");
const progress = document.querySelector<HTMLElement>(".intro-progress span");

function enterSite() {
  if (!intro || intro.classList.contains("is-leaving")) return;
  intro.classList.add("is-leaving");
  window.setTimeout(() => intro.remove(), 1250);
  try { sessionStorage.setItem("senju-intro-seen", "1"); } catch { /* session storage is optional */ }
}

let introTimeline: gsap.core.Timeline | undefined;
let alreadySeen = false;
try { alreadySeen = sessionStorage.getItem("senju-intro-seen") === "1"; } catch { /* ignore unavailable storage */ }

if (intro && !reduceMotion && !alreadySeen) {
  if (signatureText) {
    signatureText.style.strokeDasharray = "10000";
    signatureText.style.strokeDashoffset = "10000";
  }
  if (signatureFlourish) {
    const length = signatureFlourish.getTotalLength();
    signatureFlourish.style.strokeDasharray = String(length);
    signatureFlourish.style.strokeDashoffset = String(length);
  }
  introTimeline = gsap.timeline({ defaults: { ease: "power2.out" } });
  introTimeline
    .fromTo(".signature-kicker", { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: .55 })
    .to(signatureText, { strokeDashoffset: 0, duration: 2.7, ease: "power1.inOut" }, .2)
    .to(signatureText, { fill: "#ededf0", duration: .35 }, "-=.15")
    .to(signatureFlourish, { strokeDashoffset: 0, duration: .9, ease: "power2.out" }, "-=.35")
    .fromTo(".signature-caption", { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: .55 }, "-=.2")
    .to(progress, { width: "100%", duration: .8, ease: "power2.inOut" }, "-=.35")
    .to({}, { duration: .35 })
    .call(enterSite);
  enterButton?.addEventListener("click", () => {
    introTimeline?.progress(1);
    enterSite();
  });
} else {
  intro?.remove();
}

if (!reduceMotion) {
  gsap.utils.toArray<HTMLElement>(".reveal").forEach((element) => {
    ScrollTrigger.create({
      trigger: element,
      start: "top 88%",
      once: true,
      onEnter: () => element.classList.add("is-visible")
    });
  });

  gsap.to(".hero-orbit", {
    yPercent: 18,
    rotate: 10,
    ease: "none",
    scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true }
  });

  gsap.to(".philosophy-mark", {
    rotate: 18,
    scale: 1.08,
    ease: "none",
    scrollTrigger: { trigger: ".philosophy", start: "top bottom", end: "bottom top", scrub: true }
  });
} else {
  document.querySelectorAll(".reveal").forEach((element) => element.classList.add("is-visible"));
}

const languageToggle = document.querySelector<HTMLButtonElement>("#lang-toggle");
let language: "en" | "ar" = (() => { try { return localStorage.getItem("senju-language") === "ar" ? "ar" : "en"; } catch { return "en"; } })();
const applyLanguage = () => { document.documentElement.lang = language; document.body.dir = language === "ar" ? "rtl" : "ltr"; document.querySelectorAll<HTMLElement>("[data-en], [data-ar]").forEach((element) => { element.hidden = !element.hasAttribute("data-" + language); }); if (languageToggle) languageToggle.textContent = language === "en" ? "عربي" : "EN"; };
applyLanguage();
languageToggle?.addEventListener("click", () => {
  language = language === "en" ? "ar" : "en";
  applyLanguage();
  try { localStorage.setItem("senju-language", language); } catch { /* storage is optional */ }
  ScrollTrigger.refresh();
});

window.addEventListener("load", () => ScrollTrigger.refresh(), { once: true });


// Live local clocks for the selected world cities. No network status is implied.
const worldClockNodes = Array.from(document.querySelectorAll<HTMLElement>(".world-node"));
const updateWorldClocks = () => {
  const now = new Date();
  worldClockNodes.forEach((node) => {
    const zone = node.dataset.zone;
    const time = node.querySelector("time");
    if (!zone || !time) return;
    try {
      time.textContent = new Intl.DateTimeFormat("en-GB", {
        timeZone: zone, hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false
      }).format(now);
      time.dateTime = now.toISOString();
    } catch { time.textContent = "--:--:--"; }
  });
  const updated = document.querySelector<HTMLElement>("#status-updated");
  if (updated) updated.textContent = "UPDATED " + new Intl.DateTimeFormat("en-GB", {hour:"2-digit",minute:"2-digit",second:"2-digit"}).format(now);
};
updateWorldClocks();
window.setInterval(updateWorldClocks, 1000);

// Reading progress.
const progressBar = document.querySelector<HTMLElement>("#reading-progress");
const updateProgress = () => {
  if (!progressBar) return;
  const max = document.documentElement.scrollHeight - window.innerHeight;
  progressBar.style.width = (max > 0 ? Math.min(100, window.scrollY / max * 100) : 0) + "%";
};
window.addEventListener("scroll", updateProgress, { passive: true });
updateProgress();

// Constellation node descriptions.
document.querySelectorAll<HTMLButtonElement>("[data-constellation]").forEach((node) => {
  node.addEventListener("click", () => {
    const output = document.querySelector<HTMLElement>("#constellation-output");
    if (output) output.textContent = node.dataset.constellation ?? "";
  });
});

// Copyable identity card.
document.querySelector<HTMLButtonElement>("#copy-profile")?.addEventListener("click", async (event) => {
  const button = event.currentTarget as HTMLButtonElement;
  try {
    await navigator.clipboard.writeText("https://senju.runs-on.dev/");
    button.textContent = "PROFILE LINK COPIED ✓";
  } catch {
    button.textContent = "COPY UNAVAILABLE";
  }
});

// Interactive terminal.
const terminal = document.querySelector<HTMLElement>("#terminal-panel");
const terminalOutput = document.querySelector<HTMLElement>("#terminal-output");
const terminalInput = document.querySelector<HTMLInputElement>("#terminal-input");
const appendTerminal = (message: string, kind = "") => {
  if (!terminalOutput) return;
  const line = document.createElement("p");
  if (kind) line.className = kind;
  line.textContent = message;
  terminalOutput.append(line);
  terminalOutput.scrollTop = terminalOutput.scrollHeight;
};
const terminalCommands: Record<string, () => void> = {
  help: () => appendTerminal("COMMANDS: help · about · whoami · projects · stack · status · map · identity · archive · matrix · contact · clear. Demo interface; no shell access.", "terminal-success"),
  about: () => appendTerminal("SENJU — independent creator / developer. Logic / Imagination / Creation."),
  projects: () => appendTerminal("PROJECTS: SŌRA · LyrixBot · Phantom Ignition · Senju Font"),
  stack: () => appendTerminal("STACK: JavaScript · TypeScript · Python · Astro · GSAP · Node.js · Firebase · SQLite"),
  status: () => appendTerminal("LOCAL CLOCKS: Amman · Taipei · Toronto · New York · London · Berlin · Madrid · Paris. No network uptime is implied."),
  whoami: () => appendTerminal("SENJU — VOID / Ω. Independent creator / developer."),
  matrix: () => appendTerminal("THE VOID IS A PERSONAL INTERFACE. No hidden data collection is active."),
  archive: () => appendTerminal("ARCHIVE: SŌRA · LyrixBot · Phantom Ignition · Senju Font."),
  map: () => document.querySelector<HTMLButtonElement>("[data-void-open=world]")?.click(),
  identity: () => document.querySelector<HTMLButtonElement>("[data-void-open=identity]")?.click(),
  contact: () => { appendTerminal("Opening contact channel..."); window.location.href = "mailto:senjuspace@gmail.com"; },
  clear: () => { if (terminalOutput) terminalOutput.innerHTML = ""; }
};
const openTerminal = () => { terminal?.classList.add("is-open"); terminal?.setAttribute("aria-hidden","false"); terminalInput?.focus(); };
const closeTerminal = () => { terminal?.classList.remove("is-open"); terminal?.setAttribute("aria-hidden","true"); };
document.querySelector("#terminal-launch")?.addEventListener("click", openTerminal);
document.querySelector("#terminal-close")?.addEventListener("click", closeTerminal);
document.querySelector<HTMLFormElement>("#terminal-form")?.addEventListener("submit", (event) => {
  event.preventDefault();
  const command = terminalInput?.value.trim().toLowerCase() ?? "";
  if (!command) return;
  appendTerminal("visitor@senju:~$ " + command);
  if (terminalCommands[command]) terminalCommands[command]();
  else appendTerminal("Command not found. Type 'help' for the available commands.", "terminal-error");
  if (terminalInput) terminalInput.value = "";
});

// Command palette: Ctrl/Cmd + K, arrows, Enter and Escape.
const palette = document.querySelector<HTMLElement>("#command-palette");
const paletteInput = document.querySelector<HTMLInputElement>("#palette-input");
const paletteResults = document.querySelector<HTMLElement>("#palette-results");
const paletteItems = [
  {label:"Home", detail:"Navigate / top", href:"#home"},
  {label:"Identity", detail:"About Senju", href:"#identity"},
  {label:"Selected works", detail:"Projects", href:"#work"},
  {label:"Capabilities", detail:"What I build", href:"#capabilities"},
  {label:"Technology stack", detail:"Tools and platforms", href:"#stack"},
  {label:"Live system status", detail:"Seven world clocks", href:"#status"},
  {label:"Case files", detail:"Project deep dives", href:"#case-studies"},
  {label:"Case file: SŌRA", detail:"Learning system / project details", href:"#case-sora"},
  {label:"Case file: LyrixBot", detail:"Community ecosystem / paused hosting", href:"#case-lyrix"},
  {label:"Case file: Phantom Ignition", detail:"Discord interface theme", href:"#case-phantom"},
  {label:"Case file: Senju Font", detail:"Arabic and Latin type design", href:"#case-font"},
  {label:"Digital constellation", detail:"Projects and connections", href:"#constellation"},
  {label:"Behind the build", detail:"Timeline", href:"#build-log"},
  {label:"Digital identity card", detail:"Share profile", href:"#identity-card"},
  {label:"Contact", detail:"Email Senju", href:"#contact"},
  {label:"Neural profile", detail:"Identity and connections", href:"#neural-profile"},
  {label:"Project dependency graph", detail:"Technology relationships", href:"#dependency-graph"},
  {label:"3D project explorer", detail:"Stack / Grid / Orbit", href:"#project-explorer"},
  {label:"VOID room", detail:"Spatial project index", href:"#void-room"},
  {label:"Live GitHub intelligence", detail:"Public repositories and activity", href:"#github-intelligence"},
  {label:"Project evolution", detail:"Verified repository commits", href:"#project-evolution"},
  {label:"Personal manifesto", detail:"Principles and direction", href:"#personal-manifesto"},
  {label:"Daily transmission", detail:"One note each local day", href:"#daily-transmission"},
  {label:"Time capsule", detail:"Local future notes", href:"#time-capsule"},
  {label:"Project playground", detail:"Interactive visual sandbox", href:"#project-playground"},
  {label:"Profile export", detail:"Print-friendly profile sheet", href:"#profile-export"},
  {label:"Living identity", detail:"Local time and ambient states", href:"#living-identity"},
  {label:"Engineering decisions", detail:"Design choices and trade-offs", href:"#engineering-decisions"},
  {label:"Public changelog", detail:"Portfolio repository commits", href:"#public-changelog"},
  {label:"The hidden layer", detail:"Three small portfolio riddles", href:"#hidden-layer"},
  {label:"Achievement system", detail:"Local interaction milestones", href:"#achievement-system"},
  {label:"Performance intelligence", detail:"Local browser diagnostics", href:"#performance-intelligence"},
  {label:"Digital artifacts", detail:"Inspect identity and project objects", href:"#digital-artifacts"},
  {label:"Ambient visualizer", detail:"Silent local visual atmosphere", href:"#ambient-visualizer"},
  {label:"Spatial navigation", detail:"Explore the portfolio network", href:"#spatial-navigation"},
  {label:"Lab / archive mode", detail:"Switch selected work and experiments", href:"#lab-archive"},
  {label:"Interface observatory", detail:"Inspect accessible interface states", href:"#interface-observatory"},
  {label:"Open terminal", detail:"Interactive commands", action:openTerminal},
  {label:"Copy email", detail:"senjuspace@gmail.com", action:() => navigator.clipboard?.writeText("senjuspace@gmail.com")},
  {label:"Copy portfolio link", detail:"Share SENJU — VOID / Ω", action:() => navigator.clipboard?.writeText("https://senju.runs-on.dev/")}
];
let paletteIndex = 0;
const commandCount = paletteItems.length;
const closePalette = () => { palette?.classList.remove("is-open"); palette?.setAttribute("aria-hidden","true"); };
const selectPaletteItem = (index: number) => {
  const item = paletteItems[index];
  if (!item) return;
  closePalette();
  if (item.action) item.action();
  else if (item.href) document.querySelector(item.href)?.scrollIntoView({behavior: reduceMotion ? "auto" : "smooth"});
};
const renderPalette = () => {
  if (!paletteResults) return;
  const query = paletteInput?.value.trim().toLowerCase() ?? "";
  const filtered = search(paletteItems, query, commandCount) as typeof paletteItems;
  paletteIndex = Math.min(paletteIndex, Math.max(0, filtered.length - 1));
  paletteResults.innerHTML = "";
  filtered.forEach((item, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "palette-result";
    button.setAttribute("aria-selected", String(index === paletteIndex));
    const label = document.createElement("span"); label.textContent = item.label;
    const detail = document.createElement("small"); detail.textContent = item.detail;
    button.append(label, detail);
    button.addEventListener("click", () => selectPaletteItem(paletteItems.indexOf(item)));
    paletteResults.append(button);
  });
  if (!filtered.length) {
    const empty = document.createElement("p"); empty.className = "palette-result"; empty.textContent = "No results."; paletteResults.append(empty);
  }
  paletteResults.dataset.filtered = filtered.map((item) => paletteItems.indexOf(item)).join(",");
};
const openPalette = () => {
  palette?.classList.add("is-open"); palette?.setAttribute("aria-hidden","false");
  paletteItems.splice(commandCount, Infinity, ...(buildIndex() as typeof paletteItems));
  if (paletteInput) paletteInput.value = "";
  paletteIndex = 0; renderPalette(); paletteInput?.focus();
};
paletteInput?.addEventListener("input", () => { paletteIndex = 0; renderPalette(); });
palette?.querySelectorAll("[data-palette-close]").forEach((el) => el.addEventListener("click", closePalette));
document.addEventListener("keydown", (event) => {
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") { event.preventDefault(); palette?.classList.contains("is-open") ? closePalette() : openPalette(); }
  if (event.key === "Escape") { closePalette(); closeTerminal(); }
  if (!palette?.classList.contains("is-open")) return;
  const indexes = (paletteResults?.dataset.filtered ?? "").split(",").filter(Boolean).map(Number);
  if (event.key === "ArrowDown") { event.preventDefault(); paletteIndex = Math.min(indexes.length - 1, paletteIndex + 1); renderPalette(); }
  if (event.key === "ArrowUp") { event.preventDefault(); paletteIndex = Math.max(0, paletteIndex - 1); renderPalette(); }
  if (event.key === "Enter") { event.preventDefault(); if (indexes.length) selectPaletteItem(indexes[paletteIndex] ?? indexes[0]); }
});


// Subtle custom cursor on precise pointer devices only.
const cursor = document.querySelector<HTMLElement>("#custom-cursor");
if (cursor && window.matchMedia("(hover: hover) and (pointer: fine)").matches && !reduceMotion) {
  window.addEventListener("pointermove", (event) => {
    cursor.style.left = event.clientX + "px";
    cursor.style.top = event.clientY + "px";
    cursor.classList.add("is-visible");
  }, { passive: true });
  document.addEventListener("pointerover", (event) => {
    const target = event.target as HTMLElement | null;
    cursor.classList.toggle("is-hover", !!target?.closest("a,button,summary"));
  });
  document.addEventListener("pointerleave", () => cursor.classList.remove("is-visible"));
}
