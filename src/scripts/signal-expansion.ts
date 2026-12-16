type Achievement = { id: string; title: string; detail: string };
const $ = <T extends Element>(selector: string, root: ParentNode = document) => root.querySelector<T>(selector);
const makeSection = (id: string, number: string, title: string, subtitle: string, body: string) => {
  const node = document.createElement("section");
  node.className = "signal-section section-shell content-section";
  node.id = id;
  const labels: Record<string, [string,string]> = {
    "living-identity":["هوية متغيّرة","الوقت المحلي / الحالة الحالية"],
    "engineering-decisions":["قرارات هندسية","الاختيارات / الأسباب / التنازلات"],
    "public-changelog":["سجل التغييرات العام","تحديثات الموقع / GitHub"],
    "hidden-layer":["الطبقة المخفية","ألغاز / اكتشاف / إشارات"],
    "achievement-system":["سجل الإنجازات","محلي فقط / دون تتبّع خارجي"],
    "performance-intelligence":["مؤشرات الأداء","قياسات محلية / لقطة لحظية"]
  };
  const [arTitle, arSubtitle] = labels[id] ?? [title, subtitle];
  node.innerHTML = '<div class="section-heading"><span><span data-en>' + number + ' — ' + title + '</span><span data-ar hidden>' + number + ' — ' + arTitle + '</span></span><span class="section-rule"></span><span class="section-aside"><span data-en>' + subtitle + '</span><span data-ar hidden>' + arSubtitle + '</span></span></div>' + body;
  return node;
};

const sections = [
  makeSection("living-identity","23","LIVING IDENTITY","LOCAL TIME / CURRENT STATE",`
    <div class="signal-intro"><h2 class="display-title">One identity.<br/><em>Different hours.</em></h2><p>A small ambient layer that follows the local clock. Choose a state manually or return to the automatic time-based mode. Nothing is sent to a server.</p></div>
    <div class="living-panel" id="living-panel" data-state="day"><div class="living-orbit"><span>Ω</span></div><div class="living-info"><span class="micro-label" id="living-state-label">DAYLIGHT / OPEN CYCLE</span><strong id="living-clock">--:--:--</strong><p id="living-description">A clear space for exploration and making.</p><small id="living-zone">LOCAL TIME ZONE</small></div></div>
    <div class="living-controls"><button type="button" data-living-state="auto" aria-pressed="true">AUTO</button><button type="button" data-living-state="day" aria-pressed="false">DAYLIGHT</button><button type="button" data-living-state="evening" aria-pressed="false">EVENING</button><button type="button" data-living-state="night" aria-pressed="false">NIGHT</button><button type="button" data-living-state="focus" aria-pressed="false">DEEP FOCUS</button></div>`),
  makeSection("engineering-decisions","24","ENGINEERING DECISIONS","CHOICES / REASONS / TRADE-OFFS",`
    <div class="signal-intro"><h2 class="display-title">The why<br/><em>behind the build.</em></h2><p>A short decision log grounded in the current implementation. These are design choices and trade-offs, not claims that every approach fits every project.</p></div>
    <div class="decision-list">
      <details><summary><span>01 / HONEST PRESENTATION</span><b>No invented skill scores</b><i>+</i></summary><div><p>Capabilities are described through projects and tools instead of arbitrary percentage bars.</p><small>TRADE-OFF / LESS VISUAL SCORING, MORE CONTEXT</small></div></details>
      <details><summary><span>02 / PRIVACY</span><b>Local-first personal features</b><i>+</i></summary><div><p>Time-capsule notes and local preferences stay in browser storage. They are not uploaded to a portfolio backend.</p><small>TRADE-OFF / DATA DOES NOT FOLLOW YOU TO ANOTHER DEVICE</small></div></details>
      <details><summary><span>03 / PUBLIC DATA</span><b>GitHub without account tokens</b><i>+</i></summary><div><p>Public repository panels use GitHub's public API without a private access token. This keeps the implementation simple, but public rate limits can apply.</p><small>TRADE-OFF / PUBLIC API AVAILABILITY AND RATE LIMITS</small></div></details>
      <details><summary><span>04 / ACCESSIBILITY</span><b>Respect reduced motion</b><i>+</i></summary><div><p>Motion-heavy effects are reduced or disabled when the visitor requests reduced motion.</p><small>TRADE-OFF / LESS MOTION, MORE CONTROL</small></div></details>
      <details><summary><span>05 / VISUAL ENGINEERING</span><b>CSS before heavyweight 3D</b><i>+</i></summary><div><p>The project explorer uses CSS transforms and layout modes rather than requiring a WebGL engine for a small portfolio interaction.</p><small>TRADE-OFF / LESS PHYSICAL REALISM, LOWER RUNTIME COMPLEXITY</small></div></details>
    </div>`),
  makeSection("public-changelog","25","PUBLIC CHANGELOG","PORTFOLIO REPOSITORY / PUBLIC COMMITS",`
    <div class="signal-intro"><h2 class="display-title">A visible<br/><em>trail of changes.</em></h2><p>Recent public commits from the portfolio repository. Each entry links to its original GitHub commit. This is repository history, not a promise of live production deployment.</p></div>
    <div class="changelog-toolbar"><span id="changelog-state" class="micro-label">WAITING FOR CHANGE HISTORY</span><button type="button" id="changelog-refresh">REFRESH ↻</button></div>
    <div id="changelog-feed" class="changelog-feed" aria-live="polite"><p>Change history will load when this section enters view.</p></div>`),
  makeSection("hidden-layer","26","THE HIDDEN LAYER","THREE SIGNALS / ONE SMALL TEST",`
    <div class="signal-intro"><h2 class="display-title">Not everything<br/><em>is on the surface.</em></h2><p>Three small riddles are hidden in plain sight across this portfolio. Solve them to reveal the archive signal. No external account or personal information is involved.</p></div>
    <div class="riddle-grid">
      <article data-riddle="0"><span>FILE 001 / SYMBOL</span><p>I sit beside the name SENJU and represent the mark of this space. What am I?</p><div><input aria-label="Answer to riddle one" autocomplete="off" placeholder="Your answer"/><button type="button" data-riddle-check>CHECK ↗</button></div><small aria-live="polite"></small></article>
      <article data-riddle="1"><span>FILE 002 / CONNECTION</span><p>I connect projects and ideas as points in a visual field. What am I?</p><div><input aria-label="Answer to riddle two" autocomplete="off" placeholder="Your answer"/><button type="button" data-riddle-check>CHECK ↗</button></div><small aria-live="polite"></small></article>
      <article data-riddle="2"><span>FILE 003 / LANGUAGE</span><p>I change the words you read, while the underlying work stays the same. What am I?</p><div><input aria-label="Answer to riddle three" autocomplete="off" placeholder="Your answer"/><button type="button" data-riddle-check>CHECK ↗</button></div><small aria-live="polite"></small></article>
    </div>
    <div class="hidden-reveal" id="hidden-reveal" hidden><span class="micro-label">ARCHIVE SIGNAL / DECODED</span><strong>THE VOID IS BUILT BY QUESTIONS.</strong><p>Curiosity is the key. Keep exploring.</p></div>`),
  makeSection("achievement-system","27","ACHIEVEMENT SYSTEM","LOCAL MILESTONES / NO EXTERNAL TRACKING",`
    <div class="signal-intro"><h2 class="display-title">Small signals.<br/><em>Earned, not assigned.</em></h2><p>Milestones unlock through interactions on this page. Progress stays in this browser only and can be reset at any time.</p></div>
    <div class="achievement-grid" id="achievement-grid" aria-live="polite"></div>
    <div class="achievement-footer"><span id="achievement-count">0 / 6 UNLOCKED</span><button type="button" id="achievement-reset">RESET LOCAL PROGRESS</button></div>`),
  makeSection("performance-intelligence","28","PERFORMANCE INTELLIGENCE","LOCAL DIAGNOSTICS / NO SCORES",`
    <div class="signal-intro"><h2 class="display-title">Inspect the<br/><em>experience itself.</em></h2><p>A lightweight snapshot of this browser session: timing, document size, viewport and motion preference. These are local measurements, not a synthetic benchmark or a server uptime check.</p></div>
    <div class="performance-grid" id="performance-grid"><article><span>DOM CONTENT LOADED</span><strong id="perf-dom">MEASURING</strong></article><article><span>DOCUMENT ELEMENTS</span><strong id="perf-elements">MEASURING</strong></article><article><span>VIEWPORT</span><strong id="perf-viewport">MEASURING</strong></article><article><span>MOTION PREFERENCE</span><strong id="perf-motion">MEASURING</strong></article><article><span>DEVICE PIXEL RATIO</span><strong id="perf-dpr">MEASURING</strong></article><article><span>LOCAL TIME ZONE</span><strong id="perf-zone">MEASURING</strong></article></div>
    <p class="performance-note">MEASUREMENTS ARE READ IN THIS TAB ONLY · NO ANALYTICS REQUEST IS SENT.</p>`)
];

const main = $("main");
if (main && !$("#living-identity")) {
  const before = $(".approach", main);
  sections.forEach(section => main.insertBefore(section, before ?? null));
}

const localTimeZone = Intl.DateTimeFormat().resolvedOptions().timeZone || "Local time";
const livingPanel = $("#living-panel");
const livingClock = $("#living-clock");
const livingLabel = $("#living-state-label");
const livingDescription = $("#living-description");
const livingZone = $("#living-zone");
const modeButtons = Array.from(document.querySelectorAll<HTMLButtonElement>("[data-living-state]"));
let selectedMode = "auto";
const modeCopy: Record<string, {label:string;description:string;arLabel:string;arDescription:string}> = {
  day:{label:"DAYLIGHT / OPEN CYCLE",description:"A clear space for exploration and making.",arLabel:"ضوء النهار / دورة مفتوحة",arDescription:"مساحة واضحة للاستكشاف وصناعة الأفكار."},
  evening:{label:"EVENING / SLOW TRANSITION",description:"A quieter pace for reflection and refinement.",arLabel:"المساء / انتقال هادئ",arDescription:"إيقاع أهدأ للتأمل وصقل التفاصيل."},
  night:{label:"NIGHT / QUIET SIGNAL",description:"Less noise. More room to think.",arLabel:"الليل / إشارة هادئة",arDescription:"ضجيج أقل ومساحة أكبر للتفكير."},
  focus:{label:"DEEP FOCUS / MANUAL MODE",description:"A deliberate focus state, selected by you.",arLabel:"تركيز عميق / وضع يدوي",arDescription:"حالة تركيز تختارها بنفسك."}
};
const clockText = () => new Intl.DateTimeFormat(document.documentElement.lang==="ar"?"ar-JO":"en-GB",{hour:"2-digit",minute:"2-digit",second:"2-digit",hour12:false}).format(new Date());
const updateLiving = () => {
  const now = new Date(), hour = now.getHours();
  const automatic = hour >= 6 && hour < 18 ? "day" : hour >= 18 && hour < 22 ? "evening" : "night";
  const mode = selectedMode === "auto" ? automatic : selectedMode;
  const copy = modeCopy[mode];
  if(livingPanel) livingPanel.dataset.state = mode;
  if(livingClock) livingClock.textContent = clockText();
  if(livingLabel) livingLabel.textContent = document.documentElement.lang==="ar"?copy.arLabel:copy.label;
  if(livingDescription) livingDescription.textContent = document.documentElement.lang==="ar"?copy.arDescription:copy.description;
  if(livingZone) livingZone.textContent = localTimeZone.toUpperCase();
  modeButtons.forEach(button=>button.setAttribute("aria-pressed",String(button.dataset.livingState===selectedMode)));
};
modeButtons.forEach(button=>button.addEventListener("click",()=>{
  selectedMode=button.dataset.livingState??"auto";
  updateLiving();
  if(selectedMode==="focus") unlock("focus");
  if(selectedMode!=="auto") unlock("timekeeper");
}));
updateLiving();
window.setInterval(updateLiving,1000);
new MutationObserver(updateLiving).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});

const decisions = $("#engineering-decisions");
const changelog = $("#public-changelog");
const riddles = $("#hidden-layer");
const achievementSection = $("#achievement-system");
const performanceSection = $("#performance-intelligence");
const achievementDefinitions: Achievement[] = [
  {id:"observer",title:"THE OBSERVER",detail:"Visited the Living Identity section."},
  {id:"architect",title:"THE ARCHITECT",detail:"Opened the Engineering Decisions log."},
  {id:"historian",title:"THE HISTORIAN",detail:"Loaded the public portfolio changelog."},
  {id:"signal",title:"SIGNAL FOUND",detail:"Solved all three hidden-layer riddles."},
  {id:"focus",title:"DEEP FOCUS",detail:"Selected the manual focus state."},
  {id:"timekeeper",title:"TIMEKEEPER",detail:"Changed the identity state manually."}
];
const achievementKey="senju-void-achievements-v1";
const readAchievements=():string[]=>{try{const v=JSON.parse(localStorage.getItem(achievementKey)??"[]");return Array.isArray(v)?v.filter((x):x is string=>typeof x==="string"):[];}catch{return[];}};
const unlock=(id:string)=>{
  const current=readAchievements();
  if(!achievementDefinitions.some(a=>a.id===id)||current.includes(id))return;
  current.push(id);
  try{localStorage.setItem(achievementKey,JSON.stringify(current));}catch{/* local storage is optional */}
  renderAchievements();
};
function renderAchievements(){
  const grid=$("#achievement-grid"),count=$("#achievement-count");
  if(!grid)return;
  const unlocked=readAchievements();
  grid.replaceChildren(...achievementDefinitions.map(item=>{
    const card=document.createElement("article"),mark=document.createElement("span"),title=document.createElement("b"),detail=document.createElement("p");
    card.className=unlocked.includes(item.id)?"is-unlocked":"is-locked";
    mark.textContent=unlocked.includes(item.id)?"Ω":"—";title.textContent=item.title;detail.textContent=item.detail;card.append(mark,title,detail);return card;
  }));
  if(count)count.textContent=unlocked.length+" / "+achievementDefinitions.length+" UNLOCKED";
}
renderAchievements();
$("#achievement-reset")?.addEventListener("click",()=>{
  try{localStorage.removeItem(achievementKey);localStorage.removeItem(solvedKey);}catch{/* ignore */}
  solved=[];
  document.querySelectorAll<HTMLElement>("[data-riddle] small").forEach(node=>node.textContent="");
  document.querySelectorAll<HTMLInputElement>("[data-riddle] input").forEach(input=>input.value="");
  const reveal=$("#hidden-reveal");if(reveal)reveal.hidden=true;
  renderAchievements();
});
const revealOnView=(element:Element|null,callback:()=>void)=>{
  if(!element)return;
  if(!("IntersectionObserver" in window)){callback();return;}
  const observer=new IntersectionObserver(entries=>{
    if(entries.some(entry=>entry.isIntersecting)){callback();observer.disconnect();}
  },{threshold:.18});
  observer.observe(element);
};
revealOnView($("#living-identity"),()=>unlock("observer"));
revealOnView(decisions,()=>unlock("architect"));

const changelogFeed=$("#changelog-feed"),changelogState=$("#changelog-state");
let changelogLoaded=false;
const changelogCacheKey="senju-portfolio-changelog-v1";
const loadChangelog=async(force=false)=>{
  if(!changelogFeed)return;
  if(changelogState)changelogState.textContent="FETCHING PUBLIC COMMIT HISTORY…";
  try{
    let commits:any=null;
    if(!force){try{const cached=JSON.parse(localStorage.getItem(changelogCacheKey)??"null");if(cached&&Date.now()-cached.at<900000)commits=cached.data;}catch{/* ignore cache */}}
    if(!commits){
      const response=await fetch("https://api.github.com/repos/senju-isthebest/senju-portfolio/commits?per_page=8",{headers:{Accept:"application/vnd.github+json"},credentials:"omit"});
      if(!response.ok)throw new Error(response.status===403?"GitHub API rate limit reached":"GitHub API returned "+response.status);
      commits=await response.json();
      try{localStorage.setItem(changelogCacheKey,JSON.stringify({at:Date.now(),data:commits}));}catch{/* cache is optional */}
    }
    if(!Array.isArray(commits)||!commits.length)throw new Error("No public commits are available.");
    changelogFeed.replaceChildren(...commits.slice(0,8).map((commit:any)=>{
      const article=document.createElement("article"),time=document.createElement("time"),meta=document.createElement("span"),title=document.createElement("strong"),link=document.createElement("a");
      time.textContent=commit.commit?.author?.date?new Date(commit.commit.author.date).toLocaleDateString(document.documentElement.lang==="ar"?"ar-JO":"en-US"):"DATE UNAVAILABLE";
      meta.textContent=String(commit.sha??"").slice(0,7);
      title.textContent=String(commit.commit?.message??"Commit").split("\n")[0];
      link.href=commit.html_url;link.target="_blank";link.rel="noreferrer";link.textContent="VIEW COMMIT ↗";
      article.append(time,meta,title,link);return article;
    }));
    if(changelogState)changelogState.textContent="PUBLIC HISTORY LOADED · "+commits.length+" RECORDS";
    changelogLoaded=true;unlock("historian");
  }catch(error){
    if(changelogState)changelogState.textContent=(error as Error).message;
    changelogFeed.textContent="The public commit feed is temporarily unavailable. The rest of the portfolio remains usable.";
  }
};
revealOnView(changelog,()=>{if(!changelogLoaded)void loadChangelog();});
$("#changelog-refresh")?.addEventListener("click",()=>void loadChangelog(true));

const answers=["omega","constellation","language"];
const normalise=(value:string)=>value.toLowerCase().trim().replace(/[Ωω]/g,"omega").normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]/g,"");
let solved:string[]=[];
const solvedKey="senju-void-riddles-v1";
try{const stored=JSON.parse(localStorage.getItem(solvedKey)??"[]");if(Array.isArray(stored))solved=stored.filter((v):v is string=>typeof v==="string");}catch{/* ignore */}
document.querySelectorAll<HTMLElement>("[data-riddle]").forEach(card=>{
  const index=Number(card.dataset.riddle);
  const input=$<HTMLInputElement>("input",card),feedback=$<HTMLElement>("small",card),button=$<HTMLButtonElement>("[data-riddle-check]",card);
  if(solved.includes(String(index))&&feedback)feedback.textContent="SIGNAL ACCEPTED ✓";
  button?.addEventListener("click",()=>{
    const correct=normalise(input?.value??"")===answers[index];
    if(!feedback)return;
    if(correct){
      if(!solved.includes(String(index)))solved.push(String(index));
      try{localStorage.setItem(solvedKey,JSON.stringify(solved));}catch{/* ignore */}
      feedback.textContent="SIGNAL ACCEPTED ✓";
      if(solved.length===3){const reveal=$("#hidden-reveal");if(reveal)reveal.hidden=false;unlock("signal");}
    }else feedback.textContent="NOT THIS SIGNAL. TRY AGAIN.";
  });
});
if(solved.length===3){const reveal=$("#hidden-reveal");if(reveal)reveal.hidden=false;unlock("signal");}

const perf = () => {
  const nav=performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming|undefined;
  const values:Record<string,string>={
    "#perf-dom":nav?Math.round(nav.domContentLoadedEventEnd)+" ms":"Unavailable",
    "#perf-elements":document.querySelectorAll("*").length.toLocaleString(),
    "#perf-viewport":window.innerWidth+" × "+window.innerHeight,
    "#perf-motion":window.matchMedia("(prefers-reduced-motion: reduce)").matches?"REDUCED":"STANDARD",
    "#perf-dpr":String(window.devicePixelRatio||1)+"×",
    "#perf-zone":localTimeZone
  };
  Object.entries(values).forEach(([selector,value])=>{const node=$(selector);if(node)node.textContent=value;});
};
perf();
window.addEventListener("resize",perf,{passive:true});
revealOnView(performanceSection,perf);

const signalArabic:Record<string,string>={
"One identity.":"هوية واحدة.","Different hours.":"وساعات مختلفة.",
"A small ambient layer that follows the local clock. Choose a state manually or return to the automatic time-based mode. Nothing is sent to a server.":"طبقة بصرية بسيطة تتبع الساعة المحلية. اختر حالة يدويًا أو عُد إلى الوضع التلقائي. لا تُرسل أي بيانات إلى خادم.",
"A clear space for exploration and making.":"مساحة واضحة للاستكشاف وصناعة الأفكار.",
"A quieter pace for reflection and refinement.":"إيقاع أهدأ للتأمل وصقل التفاصيل.",
"Less noise. More room to think.":"ضجيج أقل، ومساحة أكبر للتفكير.",
"A deliberate focus state, selected by you.":"حالة تركيز تختارها بنفسك.",
"The why":"ما وراء","behind the build.":"عملية البناء.",
"A short decision log grounded in the current implementation. These are design choices and trade-offs, not claims that every approach fits every project.":"سجل موجز لقرارات موجودة في التنفيذ الحالي. هذه اختيارات وموازنات تصميمية، وليست قواعد تصلح لكل مشروع.",
"No invented skill scores":"لا نسب مهارات مختلقة","Local-first personal features":"ميزات شخصية محلية أولًا","GitHub without account tokens":"GitHub دون رموز دخول","Respect reduced motion":"احترام تقليل الحركة","CSS before heavyweight 3D":"CSS قبل تقنيات 3D الثقيلة",
"Capabilities are described through projects and tools instead of arbitrary percentage bars.":"نصف القدرات من خلال المشاريع والأدوات بدلًا من أشرطة نسبية اعتباطية.",
"Time-capsule notes and local preferences stay in browser storage. They are not uploaded to a portfolio backend.":"تبقى ملاحظات الكبسولة الزمنية والتفضيلات في تخزين المتصفح، ولا تُرفع إلى خادم الموقع.",
"Public repository panels use GitHub's public API without a private access token. This keeps the implementation simple, but public rate limits can apply.":"تستخدم أقسام المستودعات واجهة GitHub العامة دون رمز وصول خاص. هذا يبقي التنفيذ بسيطًا، لكن قد تنطبق حدود الطلبات العامة.",
"Motion-heavy effects are reduced or disabled when the visitor requests reduced motion.":"تُخفّض المؤثرات الحركية أو تُعطّل عندما يطلب الزائر تقليل الحركة.",
"The project explorer uses CSS transforms and layout modes rather than requiring a WebGL engine for a small portfolio interaction.":"يستخدم مستكشف المشاريع تحويلات CSS وأنماط تخطيط بدلًا من فرض محرك WebGL لتفاعل صغير في الموقع.",
"A visible":"أثر","trail of changes.":"مرئي للتغييرات.",
"Recent public commits from the portfolio repository. Each entry links to its original GitHub commit. This is repository history, not a promise of live production deployment.":"آخر التحديثات العامة في مستودع الموقع. يرتبط كل إدخال بتحديثه الأصلي على GitHub. هذا سجل للمستودع وليس تأكيدًا على نشر الإنتاج.",
"Change history will load when this section enters view.":"سيُحمّل سجل التغييرات عند ظهور هذا القسم.",
"Not everything":"ليس كل شيء","is on the surface.":"على السطح.",
"Three small riddles are hidden in plain sight across this portfolio. Solve them to reveal the archive signal. No external account or personal information is involved.":"ثلاثة ألغاز صغيرة موزعة في أرجاء الموقع. حلّها لكشف إشارة الأرشيف. لا تحتاج إلى حساب خارجي أو معلومات شخصية.",
"I sit beside the name SENJU and represent the mark of this space. What am I?":"أقف بجانب اسم SENJU وأمثّل علامة هذه المساحة. ما أنا؟",
"I connect projects and ideas as points in a visual field. What am I?":"أربط المشاريع والأفكار كنقاط في فضاء بصري. ما أنا؟",
"I change the words you read, while the underlying work stays the same. What am I?":"أغيّر الكلمات التي تقرؤها بينما يبقى العمل نفسه. ما أنا؟",
"Your answer":"إجابتك","CHECK ↗":"تحقّق ↗","SIGNAL ACCEPTED ✓":"تم قبول الإشارة ✓","NOT THIS SIGNAL. TRY AGAIN.":"ليست هذه الإشارة. حاول مجددًا.",
"Curiosity is the key. Keep exploring.":"الفضول هو المفتاح. واصل الاستكشاف.",
"Small signals.":"إشارات صغيرة.","Earned, not assigned.":"تُكتسب ولا تُمنح.",
"Milestones unlock through interactions on this page. Progress stays in this browser only and can be reset at any time.":"تُفتح الإنجازات عبر التفاعل مع الموقع. يبقى التقدم في هذا المتصفح فقط ويمكن إعادة ضبطه.",
"RESET LOCAL PROGRESS":"إعادة ضبط التقدم المحلي",
"Inspect the":"افحص","experience itself.":"التجربة نفسها.",
"A lightweight snapshot of this browser session: timing, document size, viewport and motion preference. These are local measurements, not a synthetic benchmark or a server uptime check.":"لقطة خفيفة لهذه الجلسة: التوقيت وحجم المستند وأبعاد الشاشة وتفضيل الحركة. هذه قياسات محلية وليست اختبار أداء اصطناعيًا أو فحصًا لتشغيل الخادم.",
"WAITING FOR CHANGE HISTORY":"بانتظار سجل التغييرات","FETCHING PUBLIC COMMIT HISTORY…":"جارٍ جلب سجل التحديثات العامة…","REFRESH ↻":"تحديث ↻","PUBLIC HISTORY LOADED ·":"تم تحميل السجل العام ·","The public commit feed is temporarily unavailable. The rest of the portfolio remains usable.":"سجل التحديثات العامة غير متاح مؤقتًا. بقية الموقع تعمل بشكل طبيعي.",
"VIEW COMMIT ↗":"عرض التحديث ↗","DATE UNAVAILABLE":"التاريخ غير متاح","LOCAL TIME ZONE":"المنطقة الزمنية المحلية","DAYLIGHT":"ضوء النهار","EVENING":"المساء","NIGHT":"الليل","DEEP FOCUS":"تركيز عميق","AUTO":"تلقائي",
"THE OBSERVER":"المراقب","THE ARCHITECT":"المهندس","THE HISTORIAN":"المؤرّخ","SIGNAL FOUND":"تم العثور على الإشارة","TIMEKEEPER":"ضابط الوقت",
"Visited the Living Identity section.":"زار قسم الهوية المتغيّرة.","Opened the Engineering Decisions log.":"فتح سجل القرارات الهندسية.","Loaded the public portfolio changelog.":"حمّل سجل تغييرات الموقع العام.","Solved all three hidden-layer riddles.":"حلّ ألغاز الطبقة المخفية الثلاثة.","Selected the manual focus state.":"اختار وضع التركيز اليدوي.","Changed the identity state manually.":"غيّر حالة الهوية يدويًا.",
"DOM CONTENT LOADED":"اكتمل تحميل DOM","DOCUMENT ELEMENTS":"عناصر المستند","VIEWPORT":"أبعاد العرض","MOTION PREFERENCE":"تفضيل الحركة","DEVICE PIXEL RATIO":"كثافة البكسل","LOCAL TIME ZONE":"المنطقة الزمنية المحلية",
"MEASUREMENTS ARE READ IN THIS TAB ONLY · NO ANALYTICS REQUEST IS SENT.":"تُقرأ القياسات في علامة التبويب هذه فقط · لا تُرسل طلبات تحليلات."
};
const applySignalLanguage=()=>{
 const isArabic=document.documentElement.lang==="ar";
 document.querySelectorAll<HTMLElement>(".signal-section").forEach(section=>{
  const walker=document.createTreeWalker(section,NodeFilter.SHOW_TEXT);
  let node:Node|null;
  while((node=walker.nextNode())){
   const textNode=node as Text;
   if(!textNode.dataset)continue;
   const original=(textNode as any).__signalOriginal??textNode.nodeValue??"";
   (textNode as any).__signalOriginal=original;
   const trimmed=original.trim(),translated=signalArabic[trimmed];
   if(translated){const leading=original.match(/^\\s*/)?.[0]??"",trailing=original.match(/\\s*$/)?.[0]??"";const next=isArabic?leading+translated+trailing:original;if(textNode.nodeValue!==next)textNode.nodeValue=next;}
   else if(!isArabic&&textNode.nodeValue!==original)textNode.nodeValue=original;
  }
 });
};
applySignalLanguage();
new MutationObserver(applySignalLanguage).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});
