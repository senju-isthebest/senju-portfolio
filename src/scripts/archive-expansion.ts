type CapsuleEntry = { id: string; revealOn: string; message: string; createdAt: string };
const q = <T extends Element>(selector: string, root: ParentNode = document) => root.querySelector<T>(selector);
const section = (id: string, number: string, title: string, subtitle: string, body: string) => {
  const node = document.createElement("section");
  node.className = "archive-expansion section-shell content-section";
  node.id = id;
  const labels: Record<string, [string, string]> = {
    "personal-manifesto": ["بيان شخصي", "مبادئ / ممارسة / اتجاه"],
    "daily-transmission": ["رسالة اليوم", "إشارة يومية / كل يوم"],
    "time-capsule": ["كبسولة زمنية", "تخزين محلي / كشف مستقبلي"],
    "project-playground": ["مختبر المشاريع", "تفاعل / تكوين / تجربة"],
    "profile-export": ["تصدير الملف الشخصي", "ملف موجز / واقعي"]
  };
  const [titleAr, subtitleAr] = labels[id] ?? [title, subtitle];
  node.innerHTML = '<div class="section-heading"><span><span data-en>' + number + ' — ' + title + '</span><span data-ar hidden>' + number + ' — ' + titleAr + '</span></span><span class="section-rule"></span><span class="section-aside"><span data-en>' + subtitle + '</span><span data-ar hidden>' + subtitleAr + '</span></span></div>' + body;
  return node;
};
const sections = [
  section("personal-manifesto", "18", "PERSONAL MANIFESTO", "PRINCIPLES / PRACTICE / DIRECTION", `
    <div class="archive-intro"><h2 class="display-title">A few things<br/><em>I build by.</em></h2><p>Not rules for everyone. A working set of principles behind the way I explore, design and make things.</p></div>
    <div class="manifesto-grid">
      <article><span>01 / CLARITY</span><b>Understand before adding.</b><p>Complexity is sometimes necessary. Confusion rarely is. Find the real problem before reaching for another feature.</p></article>
      <article><span>02 / CURIOSITY</span><b>Keep asking why.</b><p>Tools change. The habit of questioning, testing and learning is what keeps the work moving.</p></article>
      <article><span>03 / OWNERSHIP</span><b>Make the details accountable.</b><p>A polished surface matters, but so do the systems, edge cases and decisions underneath it.</p></article>
      <article><span>04 / ITERATION</span><b>Working is a beginning.</b><p>Build, inspect, revise. Treat feedback and failure as information, not as the end of the process.</p></article>
    </div>`),
  section("daily-transmission", "19", "DAILY TRANSMISSION", "ONE NOTE / EVERY LOCAL DAY", `
    <div class="transmission-panel"><span class="micro-label">TRANSMISSION / <time id="transmission-date"></time></span><div class="transmission-symbol">Ω</div><blockquote id="transmission-message">A clear question is often the beginning of a better system.</blockquote><span class="transmission-foot">A SMALL SIGNAL FROM THE VOID · ROTATES DAILY</span></div>`),
  section("time-capsule", "20", "TIME CAPSULE", "LOCAL STORAGE / FUTURE REVEAL", `
    <div class="archive-intro"><h2 class="display-title">Leave a note<br/><em>for later.</em></h2><p>Create a small future-facing note. It stays in this browser only and appears here when its reveal date arrives.</p></div>
    <form class="capsule-form" id="capsule-form"><label for="capsule-message">YOUR NOTE</label><textarea id="capsule-message" maxlength="500" rows="3" required placeholder="A thought for a future visit..."></textarea><div class="capsule-form-bottom"><label for="capsule-date">REVEAL DATE</label><input id="capsule-date" type="date" required/><button type="submit">SEAL NOTE ↗</button></div></form>
    <p class="capsule-privacy">LOCAL ONLY · STORED IN THIS BROWSER · AVOID PASSWORDS OR SENSITIVE INFORMATION.</p><div id="capsule-list" class="capsule-list" aria-live="polite"><p>No notes have been sealed yet.</p></div>`),
  section("project-playground", "21", "PROJECT PLAYGROUND", "INTERACTION / FORM / EXPERIMENT", `
    <div class="archive-intro"><h2 class="display-title">Change the<br/><em>environment.</em></h2><p>A small visual sandbox. Adjust its density and layout to explore how one system can express different structures.</p></div>
    <div class="playground-layout"><div class="playground-controls"><label for="playground-density">FIELD DENSITY <output id="playground-density-value">12</output></label><input id="playground-density" type="range" min="4" max="28" value="12"/><span class="micro-label">COMPOSITION</span><div class="playground-modes"><button type="button" data-playground-mode="orbit" aria-pressed="true">ORBIT</button><button type="button" data-playground-mode="grid" aria-pressed="false">GRID</button><button type="button" data-playground-mode="scatter" aria-pressed="false">SCATTER</button></div><p>Controls change this local visual only. No data is sent anywhere.</p></div><div class="playground-stage" data-playground-mode="orbit" id="playground-stage" aria-label="Interactive visual composition"><div class="playground-core">Ω</div><div class="playground-points" id="playground-points"></div><span class="playground-caption">VOID / EXPERIMENT 001</span></div></div>`),
  section("profile-export", "22", "PROFILE EXPORT", "A PORTABLE / FACTUAL PROFILE", `
    <div class="archive-intro"><h2 class="display-title">A compact<br/><em>record of work.</em></h2><p>A print-friendly profile based on the projects and tools shown on this site. No invented employment history, qualifications or skill scores.</p></div>
    <article class="profile-sheet" id="profile-sheet"><header><div><span class="micro-label">INDEPENDENT CREATOR / DEVELOPER</span><h3>SENJU <em>Ω</em></h3><p>Logic / Imagination / Creation</p></div><div class="profile-contact">senjuspace@gmail.com<br/>senju.runs-on.dev<br/>github.com/senju-isthebest</div></header><div class="profile-rule"></div><h4>SELECTED PROJECTS</h4><div class="profile-project"><b>SŌRA</b><span>Learning platform · Web / Android · AI-assisted study workflows</span></div><div class="profile-project"><b>LyrixBot</b><span>Discord ecosystem · Music / moderation / community tools</span></div><div class="profile-project"><b>Phantom Ignition</b><span>Discord interface theme · CSS / visual design</span></div><div class="profile-project"><b>Senju Font</b><span>Arabic and Latin type project · Python / FontTools / OpenType</span></div><h4>TOOLS & TECHNOLOGIES</h4><p class="profile-tools">JavaScript · TypeScript · Python · Astro · GSAP · Node.js · discord.js · Firebase · Firestore · SQLite · Git · Cloudflare Pages · Android SDK · Gradle · FontTools</p><p class="profile-disclaimer">Project-based profile. Technologies listed reflect the work presented here, not a formal proficiency rating.</p></article>
    <button class="profile-print" id="profile-print" type="button">PRINT / SAVE AS PDF ↗</button>`)
];
const main = q<HTMLElement>("main");
if (main && !q("#personal-manifesto")) {
  const before = q(".approach", main);
  sections.forEach((node) => main.insertBefore(node, before ?? null));
}

const dailyMessages: Array<[string, string]> = [
  ["A clear question is often the beginning of a better system.", "السؤال الواضح هو غالبًا بداية النظام الأفضل."],
  ["Do not confuse motion with progress. Give each change a reason.", "لا تخلط الحركة بالتقدّم؛ امنح كل تغيير سببًا."],
  ["The first version proves an idea. The next versions prove the care.", "الإصدار الأول يثبت الفكرة، وما بعده يثبت العناية بها."],
  ["Curiosity opens the door; patience helps you understand what is inside.", "يفتح الفضول الباب، ويمنحك الصبر فرصة فهم ما وراءه."],
  ["A useful detail is one that makes the whole experience clearer.", "التفصيل المفيد هو ما يجعل التجربة بأكملها أوضح."],
  ["Good systems leave room for people to think.", "الأنظمة الجيدة تترك للناس مساحة للتفكير."],
  ["Build the smallest thing that can teach you something real.", "ابنِ أصغر شيء يمكنه أن يعلّمك شيئًا حقيقيًا."],
  ["Precision is not the absence of imagination. It gives imagination a shape.", "الدقة لا تلغي الخيال؛ إنها تمنحه شكلًا."],
  ["When something breaks, follow the evidence before the assumption.", "حين يتعطّل شيء، اتبع الدليل قبل الافتراض."],
  ["A quiet improvement can matter more than a loud feature.", "قد يكون التحسين الهادئ أهم من ميزة صاخبة."],
  ["Keep the question alive, even after the answer starts working.", "أبقِ السؤال حيًا، حتى بعد أن يبدأ الجواب بالعمل."],
  ["Make the complicated understandable, not merely impressive.", "اجعل المعقّد مفهومًا، لا مثيرًا للإعجاب فحسب."],
  ["Every interface is a conversation between intention and attention.", "كل واجهة حوار بين القصد والانتباه."],
  ["Learn the tool, then remember that the tool is not the destination.", "تعلّم الأداة، ثم تذكّر أنها ليست الغاية."]
];
const today = new Date();
const dayKey = [today.getFullYear(), String(today.getMonth() + 1).padStart(2, "0"), String(today.getDate()).padStart(2, "0")].join("-");
const dayNumber = Math.floor(new Date(today.getFullYear(), today.getMonth(), today.getDate()).getTime() / 86400000);
const transmissionDate = q<HTMLElement>("#transmission-date");
const transmissionMessage = q<HTMLElement>("#transmission-message");
const updateTransmission = () => {
  const pair = dailyMessages[((dayNumber % dailyMessages.length) + dailyMessages.length) % dailyMessages.length];
  if (transmissionMessage) transmissionMessage.textContent = pair[document.documentElement.lang === "ar" ? 1 : 0];
};
if (transmissionDate) transmissionDate.textContent = dayKey;
updateTransmission();
new MutationObserver(updateTransmission).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });

const capsuleKey = "senju-void-time-capsules-v1";
const readCapsules = (): CapsuleEntry[] => {
  try {
    const parsed: unknown = JSON.parse(localStorage.getItem(capsuleKey) ?? "[]");
    return Array.isArray(parsed) ? parsed.filter((item): item is CapsuleEntry =>
      !!item && typeof item.id === "string" && typeof item.revealOn === "string" &&
      typeof item.message === "string" && typeof item.createdAt === "string"
    ).slice(0, 12) : [];
  } catch { return []; }
};
const capsuleForm = q<HTMLFormElement>("#capsule-form");
const capsuleDate = q<HTMLInputElement>("#capsule-date");
const capsuleMessage = q<HTMLTextAreaElement>("#capsule-message");
const capsuleList = q<HTMLElement>("#capsule-list");
const localToday = () => {
  const d = new Date();
  return [d.getFullYear(), String(d.getMonth() + 1).padStart(2, "0"), String(d.getDate()).padStart(2, "0")].join("-");
};
if (capsuleDate) capsuleDate.min = localToday();
const renderCapsules = () => {
  if (!capsuleList) return;
  const entries = readCapsules().sort((a, b) => a.revealOn.localeCompare(b.revealOn));
  if (!entries.length) { capsuleList.textContent = "No notes have been sealed yet."; return; }
  capsuleList.replaceChildren(...entries.map((entry) => {
    const article = document.createElement("article");
    const meta = document.createElement("span");
    const message = document.createElement("p");
    const remove = document.createElement("button");
    const revealed = entry.revealOn <= localToday();
    meta.textContent = (revealed ? "REVEALED" : "SEALED UNTIL") + " / " + entry.revealOn;
    message.textContent = revealed ? entry.message : "This note is still sealed. Return on its reveal date.";
    remove.type = "button"; remove.textContent = "DELETE"; remove.setAttribute("aria-label", "Delete note");
    remove.addEventListener("click", () => {
      try { localStorage.setItem(capsuleKey, JSON.stringify(readCapsules().filter((item) => item.id !== entry.id))); } catch { /* storage may be unavailable */ }
      renderCapsules();
    });
    article.append(meta, message, remove);
    return article;
  }));
};
renderCapsules();
capsuleForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  const message = capsuleMessage?.value.trim() ?? "";
  const revealOn = capsuleDate?.value ?? "";
  if (!message || !revealOn || revealOn < localToday()) return;
  const entries = readCapsules();
  if (entries.length >= 12) { if (capsuleList) capsuleList.textContent = "The local capsule is full. Delete an older note before adding another."; return; }
  entries.push({ id: crypto.randomUUID?.() ?? String(Date.now()) + Math.random().toString(36).slice(2), revealOn, message, createdAt: new Date().toISOString() });
  try {
    localStorage.setItem(capsuleKey, JSON.stringify(entries));
    if (capsuleMessage) capsuleMessage.value = "";
    if (capsuleDate) capsuleDate.value = "";
    renderCapsules();
  } catch {
    if (capsuleList) capsuleList.textContent = "Browser storage is unavailable. The note was not saved.";
  }
});

const playgroundStage = q<HTMLElement>("#playground-stage");
const playgroundPoints = q<HTMLElement>("#playground-points");
const densityInput = q<HTMLInputElement>("#playground-density");
const densityValue = q<HTMLOutputElement>("#playground-density-value");
let playgroundMode = "orbit";
const renderPlayground = () => {
  if (!playgroundPoints || !densityInput) return;
  const count = Number(densityInput.value);
  if (densityValue) densityValue.value = String(count);
  playgroundPoints.replaceChildren(...Array.from({ length: count }, (_, index) => {
    const point = document.createElement("i");
    point.className = "playground-point";
    point.style.setProperty("--point-index", String(index));
    point.style.setProperty("--point-count", String(count));
    point.style.setProperty("--point-angle", (index * 360 / count) + "deg");
    if (playgroundMode === "grid") {
      point.style.left = (10 + (index % 7) * 13) + "%";
      point.style.top = (15 + Math.floor(index / 7) * 24) + "%";
    } else if (playgroundMode === "scatter") {
      point.style.left = (8 + ((index * 37) % 85)) + "%";
      point.style.top = (8 + ((index * 61) % 82)) + "%";
    } else {
      point.style.left = "50%"; point.style.top = "50%";
    }
    return point;
  }));
  if (playgroundStage) playgroundStage.dataset.playgroundMode = playgroundMode;
};
densityInput?.addEventListener("input", renderPlayground);
document.querySelectorAll<HTMLButtonElement>("[data-playground-mode]").forEach((button) => {
  button.addEventListener("click", () => {
    playgroundMode = button.dataset.playgroundMode ?? "orbit";
    document.querySelectorAll("[data-playground-mode]").forEach((item) => item.setAttribute("aria-pressed", String(item === button)));
    renderPlayground();
  });
});
renderPlayground();

q<HTMLButtonElement>("#profile-print")?.addEventListener("click", () => window.print());
export {};
