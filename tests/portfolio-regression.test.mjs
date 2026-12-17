import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const root = new URL("../", import.meta.url);
const read = (path) => readFileSync(new URL(path, root), "utf8");
const systems = read("src/scripts/void-systems.ts");
const voidExperience = read("src/scripts/void-experience.ts");
const globalCss = read("src/styles/global.css");
const systemsCss = read("src/styles/void-systems.css");
const index = read("src/pages/index.astro");
const pwa = read("src/scripts/pwa.ts");
const pwaCss = read("src/styles/pwa.css");
const expansionCss = read("src/styles/expansion.css");
const signalCss = read("src/styles/signal-expansion.css");
const atmosphereCss = read("src/styles/atmosphere-expansion.css");

function catalogueRows() {
  const block = systems.match(/const systems:System\[\]=\[([\s\S]*?)\]\.map\(/);
  assert.ok(block, "systems catalogue declaration should exist");
  const rows = [...block[1].matchAll(/\["([^"]+)",\s*"([^"]+)",\s*"([^"]+)",\s*"([^"]+)"(?:,\s*"([^"]+)")?\]/g)];
  return rows.map(([, name, group, description, mode, existing]) => ({ name, group, description, mode, existing }));
}

test("the Ω catalogue retains all 60 distinct, named systems", () => {
  const rows = catalogueRows();
  assert.equal(rows.length, 60);
  assert.equal(new Set(rows.map((row) => row.name)).size, 60);
  for (const row of rows) {
    assert.ok(row.name.trim(), "system name must not be empty");
    assert.ok(row.group.trim(), `${row.name}: group must not be empty`);
    assert.ok(row.description.trim(), `${row.name}: description must not be empty`);
    assert.match(row.mode, /^(reflect|compare|timeline|canvas|archive|challenge|matrix|preset|explore|graph|path|tour|command|decision|impact|context|memory|display|world)$/);
  }
});

test("catalogue project records remain complete and uniquely addressable", () => {
  const block = systems.match(/const projects=\[([\s\S]*?)\];/);
  assert.ok(block, "project records should exist");
  const rows = [...block[1].matchAll(/name:"([^"]+)",caseId:"([^"]+)",kind:"([^"]+)",stack:"([^"]+)",status:"([^"]+)",focus:"([^"]+)",url:"(https:\/\/[^"]+)"/g)];
  assert.equal(rows.length, 4);
  assert.equal(new Set(rows.map((row) => row[2])).size, 4);
  for (const row of rows) {
    for (const field of row.slice(1, 7)) assert.ok(field.trim());
  }
});

test("timeline milestones support user-entered evidence and safe external source links", () => {
  assert.match(systems, /Evidence: what changed or what did you build/);
  assert.match(systems, /Technology evolution/);
  assert.match(systems, /Filter timeline by type/);
  assert.match(systems, /"Timeline · "\+kind\.value\+" · "/);
  assert.match(systems, /r\.title\.slice\(11\)/);
  assert.match(systems, /new URL\(source\.value\.trim\(\)\)/);
  assert.match(systems, /parsed\.protocol!=="https:"&&parsed\.protocol!=="http:"/);
  assert.match(systems, /rel="noopener noreferrer"/);
  assert.match(systems, /No skill level, score or achievement is inferred/);
  assert.match(systems, /details\.join\("\\n"\)/);
});

test("idea canvas supports explicit pointer and select-based node connections", () => {
  assert.match(systems, /senju-void-canvas-connections-v1/);
  assert.match(systems, /CONNECT SELECTED NODES/);
  assert.match(systems, /CONNECT ON CANVAS/);
  assert.match(systems, /connectNodes\(Number\(from\.value\),Number\(to\.value\)\)/);
  assert.match(systems, /connections\.filter\(\(\[a,b\]\)=>a<points\.length&&b<points\.length\)/);
  assert.match(systems, /Choose two different existing nodes/);
});

test("local data export includes canvas connections and workspace preferences", () => {
  assert.match(systems, /version:2,exportedAt/);
  assert.match(systems, /canvas:\{nodes:readLocalJson\("senju-void-canvas-v1"\)/);
  assert.match(systems, /connections:readLocalJson\("senju-void-canvas-connections-v1"\)/);
  assert.match(systems, /experiencePreset:readLocalText\("senju-preset-choice"/);
  assert.match(systems, /workspaceLayout:readLocalText\("senju-workspace-layout"/);
});

test("local archive supports editing saved titles and bodies without changing their timestamps", () => {
  assert.match(systems, /EDIT/);
  assert.match(systems, /Edit note title/);
  assert.match(systems, /Edit note text/);
  assert.match(systems, /next\[item\.i\]=\{title:title\.trim\(\)\.slice\(0,120\),body:body\.slice\(0,5000\),at:next\[item\.i\]\.at\}/);
});

test("version 2 backup import restores validated canvas links and workspace preferences", () => {
  assert.match(systems, /isFullBackup=!!parsed&&!Array\.isArray\(parsed\)&&parsed\.version===2/);
  assert.match(systems, /parsed\.canvas\?\.nodes/);
  assert.match(systems, /parsed\.canvas\?\.connections/);
  assert.match(systems, /parsed\.preferences\?\?\{\}/);
  assert.match(systems, /localStorage\.setItem\("senju-void-canvas-connections-v1"/);
  assert.match(systems, /localStorage\.setItem\("senju-workspace-layout"/);
  assert.match(systems, /extrasRestored/);
  assert.match(systems, /filter\(\(pair:\[number,number\]\)=>\{const key=\[pair\[0\],pair\[1\]\]/);
});

test("local archive keeps a bounded record count and validates imported dates", () => {
  assert.match(systems, /\.slice\(0,80\)/);
  assert.match(systems, /!Number\.isNaN\(Date\.parse\(r\.at\)\)/);
  assert.match(systems, /senju-archive-v1/);
  assert.match(systems, /senju-void-archive-migrated-v1/);
  assert.match(systems, /Number\.isFinite\(new Date\(parsed\)\.getTime\(\)\)/);
  assert.doesNotMatch(systems, /Date\.UTC\(2026,0,i\+1\)/);
});

test("the systems workspace preserves keyboard, touch and reduced-motion safeguards", () => {
  assert.match(systems, /ctrlKey\|\|k\.metaKey/);
  assert.match(systems, /k\.shiftKey&&k\.key\.toLowerCase\(\)==="o"/);
  assert.match(systemsCss, /:focus-visible/);
  assert.match(systemsCss, /min-height:48px/);
  assert.match(systemsCss, /prefers-reduced-motion:reduce/);
});

test("skip navigation is the first keyboard-accessible control before the site header", () => {
  assert.ok(index.indexOf('<a class="skip-link"') >= 0);
  assert.ok(index.indexOf('<a class="skip-link"') < index.indexOf('<header class="site-header">'));
});

test("project explorer filters by documented status and labels it as non-live", () => {
  assert.match(systems, /Filter by documented project status/);
  assert.match(systems, /All project statuses/);
  assert.match(systems, /statusFilter\.addEventListener\("change",draw\)/);
  assert.match(systems, /not live service health/);
  assert.match(systemsCss, /systems-status-summary/);
});

test("custom workspace layouts persist and change the Ω hub column proportions", () => {
  assert.match(systems, /senju-workspace-layout/);
  assert.match(systems, /layoutNames=\["COMPACT","FOCUSED","EXPANDED"\]/);
  assert.match(systemsCss, /data-workspace-layout="compact"/);
  assert.match(systemsCss, /data-workspace-layout="focused"/);
  assert.match(systemsCss, /data-workspace-layout="expanded"/);
  assert.match(systemsCss, /@media\(max-width:700px\)\{html\[data-workspace-layout\]/);
});

test("the portfolio keeps its bilingual entry points and core identity sections", () => {
  for (const id of ["identity", "work", "capabilities", "stack", "contact", "constellation", "build-log"]) {
    assert.ok(index.includes(`id="${id}"`), `missing core section: ${id}`);
  }
  assert.match(index, /data-en/);
  assert.match(index, /data-ar/);
  assert.match(index, /lang="en"/);
});

test("the roadmap keeps the 74 original additions separate from the 60 recovered new systems and 20 QA checks", () => {
  const progress = read("PROGRESS.md");
  const original = progress.split("## Master matrix: 74 original features")[1]?.split("## 60 additional systems")[0] ?? "";
  const additional = progress.split("## 60 additional systems")[1]?.split("## 20 quality checks")[0] ?? "";
  const quality = progress.split("## 20 quality checks")[1]?.split("## Handoff")[0] ?? "";
  const numbered = (section) => [...section.matchAll(/^\|\s*(\d+)\s*\|/gm)].map((match) => Number(match[1]));
  assert.deepEqual(numbered(original), Array.from({ length: 74 }, (_, i) => i + 1));
  assert.deepEqual(numbered(additional), Array.from({ length: 60 }, (_, i) => i + 1));
  assert.deepEqual([...quality.matchAll(/^\|\s*Q(\d+)\s*\|/gm)].map((match) => Number(match[1])), Array.from({ length: 20 }, (_, i) => i + 1));
  assert.match(progress, /152 new additions/);
  assert.match(progress, /remaining 92/);
});

test("the dependency tree pins the audited Astro and patched CSS parser versions", () => {
  const packageJson = JSON.parse(read("package.json"));
  assert.equal(packageJson.dependencies.astro, "7.5.1");
  assert.equal(packageJson.overrides["css-what"], "8.1.0");
});

test("the project demo gallery provides four accessible local-only samples", () => {
  assert.match(voidExperience, /demosMarkup/);
  assert.match(voidExperience, /data-void-open="demos"/);
  assert.match(voidExperience, /data-demo-command/);
  assert.match(voidExperience, /data-demo-theme-choice/);
  assert.match(voidExperience, /demo-specimen-input/);
  assert.match(voidExperience, /No Discord request is sent/);
  assert.match(voidExperience, /DO NOT CHANGE PROJECT DATA OR CONTACT EXTERNAL SERVICES/i);
  assert.match(globalCss, /\.demo-gallery/);
  assert.match(globalCss, /prefers-reduced-motion:reduce/);
});

test("world clock updates once per second and clears its timer when the panel closes", () => {
  assert.match(voidExperience, /window\.setInterval\(update,1000\)/);
  assert.match(voidExperience, /clearInterval\(cityClockTimer\)/);
  assert.match(voidExperience, /if\(cityClockTimer!==null\)\{clearInterval\(cityClockTimer\);cityClockTimer=null;\}\s+const update/);
  assert.match(voidExperience, /document\.documentElement\.lang==="ar"\?"ar-JO":"en-GB"/);
});

test("VOID dialog moves focus into the dialog, traps Tab, and restores the opener", () => {
  assert.match(voidExperience, /let returnFocus:HTMLElement\|null=null/);
  assert.match(voidExperience, /button\[data-void-close\]/);
  assert.match(voidExperience, /overlay\.addEventListener\("keydown"/);
  assert.match(voidExperience, /event\.shiftKey&&document\.activeElement===first/);
  assert.match(voidExperience, /document\.activeElement===last/);
  assert.match(voidExperience, /if\(target\?\.isConnected\)target\.focus\(\)/);
});

test("accessibility preferences are user-controlled and persistent", () => {
  assert.match(voidExperience, /data-setting="keyboard"/);
  assert.match(voidExperience, /data-setting="contrast"/);
  assert.match(voidExperience, /data-setting="text"/);
  assert.match(voidExperience, /senju-keyboard/);
  assert.match(voidExperience, /senju-contrast/);
  assert.match(voidExperience, /senju-text/);
  assert.match(globalCss, /data-keyboard="on"/);
  assert.match(globalCss, /data-contrast="on"/);
  assert.match(globalCss, /data-text="large"/);
});


test("PWA registration, offline feedback and install prompting are capability-gated", () => {
  assert.match(voidExperience, /beforeinstallprompt/);
  assert.match(voidExperience, /data-void-install/);
  assert.match(voidExperience, /navigator\.serviceWorker\.register\("\/sw\.js"\)/);
  assert.match(index, /\.\.\/scripts\/pwa/);
  assert.match(index, /\.\.\/styles\/pwa\.css/);
  assert.match(pwa, /querySelector<HTMLElement>\("\.offline-note"\)/);
  assert.match(pwa, /setAttribute\("aria-live", "polite"\)/);
  assert.match(pwa, /window\.addEventListener\("offline"/);
  assert.match(pwa, /window\.addEventListener\("online"/);
  assert.match(pwa, /window\.addEventListener\("offline"/);
  assert.match(pwa, /window\.addEventListener\("online"/);
  assert.match(pwa, /Connection restored/);
  assert.match(pwaCss, /env\(safe-area-inset-bottom/);
  assert.match(pwaCss, /max-width:700px/);
  assert.match(pwaCss, /prefers-reduced-motion:reduce/);
});


test("mobile layouts include phone/tablet breakpoints and coarse-pointer adaptations", () => {
  assert.match(globalCss, /@media\(max-width:420px\)/);
  assert.match(globalCss, /@media\(max-width:520px\)/);
  assert.match(expansionCss, /@media\(max-width:650px\)/);
  assert.match(signalCss, /@media\(max-width:420px\)/);
  assert.match(atmosphereCss, /@media\(max-width:440px\)/);
  assert.match(globalCss, /@media\(hover:none\),\(pointer:coarse\)/);
  assert.match(globalCss, /touch-action/);
  assert.match(systemsCss, /@media\(max-width:700px\)\{html\[data-workspace-layout\]/);
});


test("knowledge graph derives project relationships from documented technology only", () => {
  assert.match(systems, /type Mode=.*"graph"/);
  assert.match(systems, /function renderKnowledgeGraph/);
  assert.match(systems, /projects\.flatMap\(p=>p\.stack\.split\(" · "\)/);
  assert.match(systems, /shared documented technologies/i);
  assert.match(systems, /else if\(active\.mode==="graph"\)renderKnowledgeGraph\(work\)/);
  for (const name of ["Personal Knowledge Graph","Technology Compatibility Matrix","Project DNA Analyzer","Cross-Project Intelligence","Personal Universe Map"]) {
    assert.ok(systems.includes('["' + name + '"'), name + " should use the evidence-derived graph catalogue");
  }
});


test("SEO metadata includes canonical social URL and truthful structured profile data", () => {
  assert.match(index, /name="author" content="Senju"/);
  assert.match(index, /name="robots" content="index,follow,max-image-preview:large"/);
  assert.match(index, /property="og:url" content="https:\/\/senju\.runs-on\.dev\//);
  assert.match(index, /name="twitter:title"/);
  assert.match(index, /application\/ld\+json/);
  assert.match(index, /"@type":"ProfilePage"/);
  assert.match(index, /"@type":"Person"/);
  assert.match(index, /https:\/\/github\.com\/senju-isthebest/);
});


test("offline fallback is bilingual, safe-area aware and keyboard accessible", () => {
  const offline = read("public/offline.html");
  assert.match(offline, /viewport-fit=cover/);
  assert.match(offline, /safe-area-inset-bottom/);
  assert.match(offline, /id="language"/);
  assert.match(offline, /aria-pressed/);
  assert.match(offline, /document\.documentElement\.dir=arabic\?"rtl":"ltr"/);
  assert.match(offline, /prefers-reduced-motion:reduce/);
  assert.match(offline, /:focus-visible/);
  assert.match(offline, /RETRY THE VOID/);
});


test("personal navigation routes validate, reorder and persist only known page anchors", () => {
  assert.match(systems, /function renderNavigationPath/);
  assert.match(systems, /senju-void-navigation-path-v1/);
  assert.match(systems, /destinations\.some\(d=>d\[0\]===x\.id\)/);
  assert.match(systems, /START ROUTE/);
  assert.match(systems, /route\[index-1\],route\[index\]/);
  assert.match(systems, /seen=new Set<string>\(\)/);
  assert.match(systems, /setAttribute\("aria-label",t\("Move /);
  assert.match(systems, /else if\(active\.mode==="path"\)renderNavigationPath\(work\)/);
  for (const name of ["Multi-Layer Navigation","Contextual Discovery Engine","Neural Navigation Paths","Interactive Reality Layers"]) {
    assert.ok(systems.includes('["' + name + '"'));
  }
});


test("discovery tour is user-initiated, cancellable and bounded to known sections", () => {
  assert.match(systems, /function renderDiscoveryTour/);
  assert.match(systems, /DISCOVERY /);
  assert.match(systems, /CANCEL TOUR/);
  assert.match(systems, /Tour complete\. Explore the portfolio/);
  assert.match(systems, /next.disabled=false/);
  assert.match(systems, /stops\.length-1/);
  assert.match(systems, /getElementById\(stops\[index\]\.id\)/);
  assert.match(systems, /else if\(active\.mode==="tour"\)renderDiscoveryTour\(work\)/);
});


test("command center actions connect only to existing site controls and sections", () => {
  assert.match(systems, /function renderCommandDeck/);
  assert.match(systems, /#command-palette/);
  assert.match(systems, /#terminal-launch/);
  assert.match(systems, /#lang-toggle/);
  assert.match(systems, /github-intelligence/);
  assert.match(systems, /time-capsule/);
  assert.match(systems, /else if\(active\.mode==="command"\)renderCommandDeck\(work\)/);
});


test("architecture canvas starter is generic, explicitly illustrative and non-destructive", () => {
  assert.match(systems, /ADD GENERIC ARCHITECTURE TEMPLATE/);
  assert.match(systems, /Client \(example\)/);
  assert.match(systems, /Application \(example\)/);
  assert.match(systems, /Illustrative scaffold only/);
  assert.match(systems, /if\(points\.length\)\{hint\.textContent=t\("Use an empty canvas/);
});


test("engineering decision journal records structured user-authored context locally", () => {
  assert.match(systems, /function renderDecisionJournal/);
  assert.match(systems, /Decision · /);
  assert.match(systems, /Trade-off:/);
  assert.match(systems, /Outcome or follow-up/);
  assert.match(systems, /user-authored engineering journal/i);
  assert.match(systems, /else if\(active\.mode==="decision"\)renderDecisionJournal\(work\)/);
});


test("project impact workspace requires user evidence and does not invent metrics", () => {
  assert.match(systems, /function renderImpactLog/);
  assert.match(systems, /Who benefits/);
  assert.match(systems, /Observed outcome/);
  assert.match(systems, /valid HTTP or HTTPS URL/);
  assert.match(systems, /does not invent audience sizes/);
  assert.match(systems, /else if\(active\.mode==="impact"\)renderImpactLog\(work\)/);
});


test("context workspace is user-selected, persistent and limited to verified sections", () => {
  assert.match(systems, /function renderContextWorkspace/);
  assert.match(systems, /senju-context-mode/);
  assert.match(systems, /dataset\.contextMode=context/);
  assert.match(systems, /dataset\.contextMode=mode\.id/);
  assert.match(systems, /modes\.some\(x=>x\.id===saved\)/);
  assert.match(systems, /reading|projects|identity|focus/);
  assert.match(systems, /else if\(active\.mode==="context"\)renderContextWorkspace\(work\)/);
});


test("memory reconstruction uses only dated local archive records and supports search/order", () => {
  assert.match(systems, /function renderMemoryTimeline/);
  assert.match(systems, /Search saved memories and records/);
  assert.match(systems, /Newest first/);
  assert.match(systems, /read\(\)\.map\(\(record,index\)=>\(\{\.\.\.record,index\}\)\)/);
  assert.match(systems, /does not infer missing events or personal history/);
  assert.match(systems, /else if\(active\.mode==="memory"\)renderMemoryTimeline\(work\)/);
});


test("identity reflection guide offers prompts without claiming remote AI or inferred profiling", () => {
  assert.match(systems, /const questions=\[/);
  assert.match(systems, /What do I want to be known for/);
  assert.match(systems, /Which problems do I naturally return to/);
  assert.match(systems, /not an AI model, psychological assessment or inferred profile/);
  assert.match(systems, /host\.append\(label,input,choices,prompts,save,note/);
});


test("logic challenges and hidden protocol expose bounded puzzles and documented shortcuts", () => {
  assert.match(systems, /function renderChallenge/);
  assert.match(systems, /Hidden Intelligence Protocol/);
  assert.match(systems, /Ctrl \/ Cmd \+ K opens the command palette/);
  assert.match(systems, /does not execute shell commands/);
  assert.match(systems, /CHECK ANSWER/);
  assert.match(systems, /evaluate\(\)/);
});


test("layered project display uses documented records and procedural world is deterministic", () => {
  assert.match(systems, /function renderHolographicDisplay/);
  assert.match(systems, /Technology layer/);
  assert.match(systems, /Portfolio-recorded status; not a live uptime probe/);
  assert.match(systems, /function renderProceduralWorld/);
  assert.match(systems, /2166136261/);
  assert.match(systems, /nearest-neighbour links/);
  assert.match(systems, /not a map of real infrastructure or project dependencies/);
  assert.match(systems, /else if\(active\.mode==="display"\)renderHolographicDisplay\(work\)/);
  assert.match(systems, /else if\(active\.mode==="world"\)renderProceduralWorld\(work\)/);
});


test("skip navigation is the first focusable control after body", () => {
  const body = index.indexOf("<body>");
  const skip = index.indexOf('<a class="skip-link"');
  const intro = index.indexOf('class="intro"', body);
  assert.ok(body >= 0 && skip > body && intro > skip, "skip link should precede the intro overlay and its Enter button");
  assert.match(globalCss, /\.skip-link:focus\{transform:translateY\(0\)\}/);
});


test("particle animation follows live OS reduced-motion changes and saved effects preference", () => {
  assert.match(voidExperience, /reducedMotion\.addEventListener\("change"/);
  assert.match(voidExperience, /if\(event\.matches\)\{stopParticles\(\);return;\}/);
  assert.match(voidExperience, /frameSamples=\[\];\s*startParticles\(\);/);
  assert.match(voidExperience, /root\.dataset\.effects!=="reduced"&&root\.dataset\.ambient==="on"/);
  assert.match(voidExperience, /storage\.set\("senju-effects",root\.dataset\.effects\)/);
  assert.match(globalCss, /:root\[data-effects="reduced"\] \.void-particles\{display:none\}/);
});
