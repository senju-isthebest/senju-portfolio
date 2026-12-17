const $ = <T extends Element>(selector: string, root: ParentNode = document) => root.querySelector<T>(selector);
const section = (id: string, number: string, title: string, subtitle: string, titleAr: string, subtitleAr: string, body: string) => {
  const node = document.createElement("section");
  node.className = "atmosphere-section section-shell content-section";
  node.id = id;
  node.innerHTML = '<div class="section-heading"><span><span data-en>' + number + ' — ' + title + '</span><span data-ar hidden>' + number + ' — ' + titleAr + '</span></span><span class="section-rule"></span><span class="section-aside"><span data-en>' + subtitle + '</span><span data-ar hidden>' + subtitleAr + '</span></span></div>' + body;
  return node;
};

const sections = [
  section("digital-artifacts","29","DIGITAL ARTIFACTS","OBJECTS / NOTES / SMALL SYSTEMS","الآثار الرقمية","أشياء / ملاحظات / أنظمة صغيرة",`
    <div class="atmo-intro"><h2 class="display-title"><span data-en>Things that<br/><em>hold a trace.</em></span><span data-ar hidden>أشياءٌ تحمل<br/><em>أثرًا.</em></span></h2><p><span data-en>A small cabinet of digital objects: marks, interfaces and experiments that document the process rather than pretend to be finished products.</span><span data-ar hidden>خزانة صغيرة من الأشياء الرقمية: علامات وواجهات وتجارب توثّق رحلة العمل بدلًا من تقديمها كمنتجات مكتملة.</span></p></div>
    <div class="artifact-grid" id="artifact-grid">
      <button class="artifact-card" type="button" data-artifact="signature"><span>OBJECT / 001</span><b>THE MARK</b><i>Ω</i><small>IDENTITY / SYMBOL</small></button>
      <button class="artifact-card" type="button" data-artifact="interface"><span>OBJECT / 002</span><b>THE INTERFACE</b><i>▤</i><small>STRUCTURE / EXPERIENCE</small></button>
      <button class="artifact-card" type="button" data-artifact="type"><span>OBJECT / 003</span><b>THE LETTERFORM</b><i>Aa</i><small>TYPE / LANGUAGE</small></button>
      <button class="artifact-card" type="button" data-artifact="system"><span>OBJECT / 004</span><b>THE SYSTEM</b><i>⌘</i><small>LOGIC / CONNECTION</small></button>
    </div><div class="artifact-detail" id="artifact-detail" aria-live="polite">SELECT AN OBJECT TO INSPECT ITS NOTE.</div>`),
  section("ambient-visualizer","30","AMBIENT VISUALIZER","A QUIET VISUAL / NO AUDIO","المُصوِّر المحيطي","مشهد بصري هادئ / بلا صوت",`
    <div class="atmo-intro"><h2 class="display-title"><span data-en>Give the page<br/><em>a pulse.</em></span><span data-ar hidden>امنح الصفحة<br/><em>نبضًا.</em></span></h2><p><span data-en>An optional, silent visual atmosphere. Choose a field and intensity; it changes only this tab and respects reduced-motion preferences.</span><span data-ar hidden>أجواء بصرية صامتة اختيارية. اختر النمط وشدته؛ يتغير هذا التبويب فقط ويحترم تفضيلات تقليل الحركة.</span></p></div>
    <div class="ambient-console"><div class="ambient-field" id="ambient-field" data-field="embers" data-intensity="low" aria-label="Decorative ambient visual"><span>Ω</span><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div><div class="ambient-controls"><span class="micro-label">FIELD MODE</span><div><button type="button" data-ambient-field="embers" aria-pressed="true">EMBERS</button><button type="button" data-ambient-field="orbit" aria-pressed="false">ORBIT</button><button type="button" data-ambient-field="haze" aria-pressed="false">HAZE</button></div><label for="ambient-intensity">INTENSITY <output id="ambient-intensity-value">LOW</output></label><input id="ambient-intensity" type="range" min="1" max="3" value="1"/><button type="button" id="ambient-off">CLEAR FIELD</button></div></div>`),
  section("spatial-navigation","31","SPATIAL NAVIGATION","A MAP OF THIS SPACE","التنقّل المكاني","خريطة لهذه المساحة",`
    <div class="atmo-intro"><h2 class="display-title"><span data-en>Move by<br/><em>connection.</em></span><span data-ar hidden>تنقّل عبر<br/><em>الروابط.</em></span></h2><p><span data-en>Explore the portfolio as a small network. Each node leads to a real section; the lines are conceptual connections, not a geographic map.</span><span data-ar hidden>استكشف البورتفوليو كشبكة صغيرة. كل نقطة تقود إلى قسم حقيقي؛ والخطوط روابط مفاهيمية وليست خريطة جغرافية.</span></p></div>
    <nav class="spatial-map" aria-label="Portfolio section map"><svg viewBox="0 0 800 360" role="img" aria-label="Conceptual map connecting portfolio sections"><path d="M400 180L150 85M400 180L650 85M400 180L150 275M400 180L650 275M150 85L150 275M650 85L650 275" /></svg><a href="#identity" style="--x:18%;--y:24%">IDENTITY</a><a href="#work" style="--x:82%;--y:24%">WORKS</a><a href="#capabilities" style="--x:18%;--y:76%">CAPABILITIES</a><a href="#stack" style="--x:82%;--y:76%">TOOLKIT</a><a class="spatial-core" href="#home" style="--x:50%;--y:50%">SENJU / Ω</a></nav>`),
  section("lab-archive","32","LAB / ARCHIVE MODE","SEPARATE WORK FROM EXPERIMENTS","وضع المختبر والأرشيف","افصل المشاريع عن التجارب",`
    <div class="atmo-intro"><h2 class="display-title"><span data-en>Two ways<br/><em>to explore.</em></span><span data-ar hidden>طريقتان<br/><em>للاستكشاف.</em></span></h2><p><span data-en>Switch between the selected project collection and the experimental layer. This is a viewing filter; it does not hide or delete any content permanently.</span><span data-ar hidden>بدّل بين المشاريع المختارة وطبقة التجارب. هذا مرشح للعرض فقط، ولا يخفي المحتوى أو يحذفه نهائيًا.</span></p></div>
    <div class="archive-switch" role="group" aria-label="Choose portfolio view"><button type="button" data-archive-view="work" aria-pressed="true">SELECTED WORK</button><button type="button" data-archive-view="lab" aria-pressed="false">LAB / EXPERIMENTS</button><span id="archive-view-note">SHOWING SELECTED PROJECTS</span></div>
    <div class="archive-shelf" id="archive-shelf"><article data-shelf-kind="work"><b>01 / SŌRA</b><span>Learning environment · Web / Android</span><a href="https://sorahub.pages.dev/" target="_blank" rel="noreferrer">OPEN PROJECT ↗</a></article><article data-shelf-kind="work"><b>02 / PHANTOM IGNITION</b><span>Discord theme · CSS / interface design</span><a href="https://github.com/senju-isthebest/senju-discord-them" target="_blank" rel="noreferrer">VIEW SOURCE ↗</a></article><article data-shelf-kind="work"><b>03 / SENJU FONT</b><span>Arabic and Latin type design</span><a href="https://github.com/senju-isthebest/senju-font" target="_blank" rel="noreferrer">VIEW SOURCE ↗</a></article><article data-shelf-kind="lab"><b>LAB / CSS 3D EXPLORER</b><span>Stack, grid and orbit experiments</span><a href="#project-explorer">INSPECT ↗</a></article><article data-shelf-kind="lab"><b>LAB / VISUAL FIELD</b><span>Local interaction and motion studies</span><a href="#project-playground">INSPECT ↗</a></article><article data-shelf-kind="lab"><b>LAB / NEURAL PROFILE</b><span>Conceptual identity relationship map</span><a href="#neural-profile">INSPECT ↗</a></article></div>`),
  section("interface-observatory","33","INTERFACE OBSERVATORY","DETAILS / STATES / ACCESSIBILITY","مرصد الواجهات","تفاصيل / حالات / سهولة الوصول",`
    <div class="atmo-intro"><h2 class="display-title"><span data-en>Small details.<br/><em>Clear behaviour.</em></span><span data-ar hidden>تفاصيل صغيرة.<br/><em>وسلوك واضح.</em></span></h2><p><span data-en>Inspect a few interface states used throughout this portfolio: focus, hover, disabled and selected. The examples are illustrative and keyboard-accessible.</span><span data-ar hidden>استكشف بعض حالات الواجهة المستخدمة هنا: التركيز والتحويم والتعطيل والاختيار. الأمثلة توضيحية وتدعم لوحة المفاتيح.</span></p></div>
    <div class="state-lab"><button type="button" class="state-demo">DEFAULT / FOCUS ME</button><button type="button" class="state-demo" aria-pressed="true">SELECTED STATE</button><button type="button" class="state-demo" disabled>DISABLED STATE</button><p>Use Tab to inspect the focus ring. Select the first control to toggle its state.</p></div>`)
];
const main = $("main");
if (main && !$("#digital-artifacts")) {
  const before = $(".approach", main);
  sections.forEach((item) => main.insertBefore(item, before ?? null));
}

const artifactNotes: Record<string, string> = {
  signature: "THE MARK — A hand-drawn signature and Ω symbol create a recognisable identity without relying on a conventional logo system.",
  interface: "THE INTERFACE — Layout, hierarchy and motion are treated as one system. Each interaction should clarify what happens next.",
  type: "THE LETTERFORM — Arabic and Latin type design explores how language, shape and technical constraints meet.",
  system: "THE SYSTEM — A project becomes more useful when its parts, boundaries and decisions can be understood together."
};
document.querySelectorAll<HTMLButtonElement>("[data-artifact]").forEach((button) => button.addEventListener("click", () => {
  const note = artifactNotes[button.dataset.artifact ?? ""];
  const output = $("#artifact-detail");
  if (output && note) output.textContent = note;
  document.querySelectorAll("[data-artifact]").forEach((item) => item.setAttribute("aria-pressed", String(item === button)));
}));
const ambientField = $<HTMLElement>("#ambient-field");
const ambientButtons = Array.from(document.querySelectorAll<HTMLButtonElement>("[data-ambient-field]"));
const intensity = $("#ambient-intensity") as HTMLInputElement | null;
const intensityValue = $("#ambient-intensity-value");
const updateAmbient = () => {
  if (!ambientField || !intensity) return;
  ambientField.dataset.intensity = ["low","medium","high"][Number(intensity.value)-1] ?? "low";
  if (intensityValue) intensityValue.textContent = ambientField.dataset.intensity?.toUpperCase() ?? "LOW";
};
ambientButtons.forEach((button) => button.addEventListener("click", () => {
  if (!ambientField) return;
  ambientField.dataset.field = button.dataset.ambientField ?? "embers";
  ambientButtons.forEach((item) => item.setAttribute("aria-pressed", String(item === button)));
}));
intensity?.addEventListener("input", updateAmbient);
updateAmbient();
$("#ambient-off")?.addEventListener("click", () => {
  if (ambientField) ambientField.dataset.field = "off";
  ambientButtons.forEach((item) => item.setAttribute("aria-pressed","false"));
});
const archiveButtons = Array.from(document.querySelectorAll<HTMLButtonElement>("[data-archive-view]"));
const archiveItems = Array.from(document.querySelectorAll<HTMLElement>("[data-shelf-kind]"));
const archiveNote = $("#archive-view-note");
archiveItems.forEach((item) => { item.hidden = item.dataset.shelfKind !== "work"; });
archiveButtons.forEach((button) => button.addEventListener("click", () => {
  const mode = button.dataset.archiveView ?? "work";
  archiveButtons.forEach((item) => item.setAttribute("aria-pressed",String(item===button)));
  archiveItems.forEach((item) => { item.hidden = item.dataset.shelfKind !== mode; });
  if (archiveNote) archiveNote.textContent = mode === "work" ? "SHOWING SELECTED PROJECTS" : "SHOWING LAB EXPERIMENTS";
}));
const firstStateButton = $(".state-demo:not([disabled])") as HTMLButtonElement | null;
firstStateButton?.addEventListener("click", () => {
  const selected = firstStateButton.getAttribute("aria-pressed") === "true";
  firstStateButton.setAttribute("aria-pressed",String(!selected));
});
export {};
