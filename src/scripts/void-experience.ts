type Theme = "void" | "inferno" | "eclipse";
const storage = {
  get(key: string): string | null { try { return localStorage.getItem(key); } catch { return null; } },
  set(key: string, value: string): void { try { localStorage.setItem(key, value); } catch { /* storage is optional */ } }
};
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const coarsePointer = window.matchMedia("(pointer: coarse)").matches;
const root = document.documentElement;

const firstVisit = !storage.get("senju-visited");
storage.set("senju-visited", "1");
const visitLens = document.createElement("div");
visitLens.className = "visit-lens";
visitLens.textContent = firstVisit ? "FIRST VISIT / LOCAL SESSION" : "RETURN VISIT / LOCAL SESSION";
visitLens.setAttribute("aria-label", firstVisit ? "First visit, stored locally" : "Returning visit, stored locally");
document.body.append(visitLens);

const canvas = document.createElement("canvas");
canvas.className = "void-particles";
canvas.setAttribute("aria-hidden", "true");
document.body.prepend(canvas);
const ctx = canvas.getContext("2d", { alpha: true });
let particles: Array<{x:number;y:number;vx:number;vy:number;r:number}> = [];
let raf = 0;
let lastFrame = 0;
let frameSamples: number[] = [];
let adaptiveReduced = false;
let visible = true;
let width = 0;
let height = 0;
const particleCount = () => adaptiveReduced || coarsePointer ? 22 : 54;
const resize = () => {
  const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
  width = window.innerWidth;
  height = window.innerHeight;
  canvas.width = Math.floor(width * dpr);
  canvas.height = Math.floor(height * dpr);
  canvas.style.width = width + "px";
  canvas.style.height = height + "px";
  ctx?.setTransform(dpr, 0, 0, dpr, 0, 0);
  particles = Array.from({length:particleCount()},()=>({x:Math.random()*width,y:Math.random()*height,vx:(Math.random()-.5)*.16,vy:(Math.random()-.5)*.16,r:Math.random()*1.4+.35}));
};
const draw = (now: number) => {
  if (!visible || reducedMotion.matches || root.dataset.effects === "reduced" || root.dataset.ambient !== "on") { raf = 0; return; }
  if (now - lastFrame < 32) { raf = requestAnimationFrame(draw); return; }
  if (lastFrame) {
    frameSamples.push(now-lastFrame);
    if(frameSamples.length>45) frameSamples.shift();
    if(frameSamples.length===45){
      const avg=frameSamples.reduce((a,b)=>a+b,0)/frameSamples.length;
      const shouldReduce=avg>27;
      if(shouldReduce!==adaptiveReduced){adaptiveReduced=shouldReduce;resize();document.body.dataset.performance=shouldReduce?"conserving":"normal";}
    }
  }
  lastFrame=now;
  if(ctx){
    ctx.clearRect(0,0,width,height);
    ctx.fillStyle="rgba(205,205,220,.42)";
    for(const p of particles){
      p.x+=p.vx;p.y+=p.vy;
      if(p.x<0||p.x>width)p.vx*=-1;
      if(p.y<0||p.y>height)p.vy*=-1;
      ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,Math.PI*2);ctx.fill();
    }
  }
  raf=requestAnimationFrame(draw);
};
const startParticles=()=>{if(!raf&&!reducedMotion.matches&&root.dataset.effects!=="reduced"&&root.dataset.ambient==="on")raf=requestAnimationFrame(draw);};
const stopParticles=()=>{if(raf)cancelAnimationFrame(raf);raf=0;};
reducedMotion.addEventListener("change",event=>{
  if(event.matches){stopParticles();return;}
  lastFrame=0;
  frameSamples=[];
  startParticles();
});
const particleObserver=new IntersectionObserver(entries=>{visible=entries.some(e=>e.isIntersecting);if(visible)startParticles();else stopParticles();});
particleObserver.observe(document.body);
window.addEventListener("resize",resize,{passive:true});
resize();

const dock=document.createElement("aside");
dock.className="void-dock";
dock.setAttribute("aria-label","VOID experience controls");
dock.innerHTML='<button type="button" data-void-open="identity" aria-label="ID: identity scanner">ID</button><button type="button" data-void-open="world" aria-label="World map">◎</button><button type="button" data-void-open="museum" aria-label="Digital museum">▦</button><button type="button" data-void-open="demos" aria-label="Project demo gallery">◇</button><button type="button" data-void-open="settings" aria-label="Experience settings">⚙</button><button type="button" data-void-install aria-label="Install SENJU app" hidden>↓</button>';
document.body.append(dock);

const overlay=document.createElement("div");
overlay.className="void-overlay";
overlay.setAttribute("aria-hidden","true");
overlay.innerHTML='<div class="void-backdrop" data-void-close></div><section class="void-dialog" role="dialog" aria-modal="true" aria-labelledby="void-title"><header><div><span class="micro-label">SENJU — VOID / Ω</span><h2 id="void-title">Identity scanner</h2></div><button type="button" data-void-close aria-label="Close panel">×</button></header><div class="void-content" id="void-content"></div><footer><span>LOCAL INTERACTION / NO EXTERNAL TRACKING</span><span>ESC TO CLOSE</span></footer></section>';
document.body.append(overlay);
const contentNode=overlay.querySelector<HTMLElement>("#void-content");
const titleNode=overlay.querySelector<HTMLElement>("#void-title");
let returnFocus:HTMLElement|null=null;
let cityClockTimer:ReturnType<typeof setInterval>|null=null;
const closeOverlay=()=>{
 if(!overlay.classList.contains("is-open"))return;
 if(cityClockTimer!==null){clearInterval(cityClockTimer);cityClockTimer=null;}
 overlay.classList.remove("is-open");
 overlay.setAttribute("aria-hidden","true");
 const target=returnFocus;
 returnFocus=null;
 if(target?.isConnected)target.focus();
};
overlay.addEventListener("keydown",event=>{
 if(event.key!=="Tab"||!overlay.classList.contains("is-open"))return;
 const focusable=Array.from(overlay.querySelectorAll<HTMLElement>('a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])')).filter(el=>!el.hasAttribute("hidden")&&el.getAttribute("aria-hidden")!=="true");
 if(!focusable.length){event.preventDefault();return;}
 const first=focusable[0],last=focusable[focusable.length-1];
 if(event.shiftKey&&document.activeElement===first){event.preventDefault();last.focus();}
 else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus();}
});
const cities=[
  ["Amman","Jordan","Asia/Amman","JO"],["Taipei","Taiwan","Asia/Taipei","TW"],
  ["Toronto","Canada","America/Toronto","CA"],["New York","United States","America/New_York","US"],
  ["London","United Kingdom","Europe/London","UK"],["Berlin","Germany","Europe/Berlin","DE"],
  ["Madrid","Spain","Europe/Madrid","ES"],["Paris","France","Europe/Paris","FR"]
];
const projectData=[
  {id:"sora",name:"SŌRA",status:"IN DEVELOPMENT",stack:"Web · Android · Firebase · Gemini",decision:"A unified workspace keeps study material and learning workflows together. A focused web-and-Android path avoids splitting the experience across unrelated tools.",scope:"AI learning environment"},
  {id:"lyrix",name:"LyrixBot",status:"PAUSED — HOSTING RESET",stack:"Node.js · discord.js · SQLite",decision:"The modular bot and dashboard approach keeps community tools cohesive. Public hosting is paused; no live endpoint is claimed.",scope:"Discord community ecosystem"},
  {id:"phantom",name:"Phantom Ignition",status:"SHIPPED / SOURCE AVAILABLE",stack:"CSS · Discord · Interface design",decision:"A CSS theme provides a lightweight, user-controlled visual layer without requiring a separate application runtime.",scope:"Discord interface theme"},
  {id:"font",name:"Senju Font",status:"PROJECT / SOURCE AVAILABLE",stack:"Python · FontTools · OpenType",decision:"Programmatic glyph construction makes repeatable font iteration possible while keeping shaping behavior explicit.",scope:"Arabic and Latin type design"}
];
const mapMarkup=()=>'<div class="void-map-note">SCHEMATIC CONNECTION MAP · CITY POSITIONS ARE APPROXIMATE</div><div class="void-map"><svg viewBox="0 0 720 330" role="img" aria-label="Schematic world map connecting eight city clocks"><path d="M45 92 L100 55 175 62 220 105 190 142 140 151 120 193 82 175 60 132Z M250 190 L285 205 300 260 278 302 255 270 240 225Z M330 65 L390 42 440 58 475 95 450 130 405 125 380 155 345 125Z M410 160 L455 148 500 170 515 220 485 255 450 235 430 200Z M520 65 L585 48 650 82 675 125 635 145 590 132 560 160 530 125Z" fill="rgba(180,180,195,.07)" stroke="rgba(210,210,225,.18)" stroke-width="1.2"/></svg>'+cities.map((c,i)=>'<button class="map-city map-city-'+i+'" data-city="'+i+'"><i></i><span>'+c[0]+'</span><small>'+c[3]+'</small></button>').join("")+'</div><p class="map-time" id="map-time" aria-live="polite">SELECT A CITY TO VIEW ITS LOCAL TIME.</p>';
const identityMarkup=()=>'<div class="identity-scan"><div class="scan-orbit"><div class="scan-mark">S<span>/</span>Ω</div><i></i></div><div><span class="micro-label">IDENTITY RECORD / 001</span><h3>SENJU</h3><p>Independent creator / developer</p><p class="muted-copy">Logic / Imagination / Creation</p><div class="scan-tags"><span>ANALYTICAL</span><span>EXPERIMENTAL</span><span>INDEPENDENT</span></div></div></div><p class="void-disclaimer">VISUAL IDENTITY INTERFACE · NOT A BIOMETRIC SCAN</p><div class="fingerprint-wrap"><svg viewBox="0 0 220 150" role="img" aria-label="Decorative digital fingerprint pattern"><g fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round">'+Array.from({length:12},(_,i)=>'<path d="M '+(22+i*7)+' 125 C '+(4+i*6)+' 45, '+(68+i*5)+' '+(4+i*3)+' '+(110+i*2)+' '+(14+i*2)+' S '+(207-i*4)+' '+(67+i*2)+' '+(198-i*5)+' 125"/>').join("")+'</g></svg><span>FINGERPRINT / DECORATIVE PATTERN</span></div>';
const museumMarkup=()=>'<div class="museum-grid"><article><span>01 / SYSTEMS</span><h3>SŌRA</h3><p>Learning systems and AI-assisted study workflows.</p><a href="https://sorahub.pages.dev/" target="_blank" rel="noreferrer">OPEN PROJECT ↗</a></article><article><span>02 / COMMUNITY</span><h3>LYRIXBOT</h3><p>Discord tools and community automation. Public hosting paused.</p><b>ARCHIVED STATE</b></article><article><span>03 / INTERFACE</span><h3>PHANTOM IGNITION</h3><p>Atmosphere shaped through CSS and interface detail.</p><a href="https://github.com/senju-isthebest/senju-discord-them" target="_blank" rel="noreferrer">VIEW SOURCE ↗</a></article><article><span>04 / TYPOGRAPHY</span><h3>SENJU FONT</h3><p>Arabic and Latin type engineering experiments.</p><a href="https://github.com/senju-isthebest/senju-font" target="_blank" rel="noreferrer">VIEW SOURCE ↗</a></article></div>';
const archiveMarkup=()=>'<div class="archive-intro"><span class="micro-label">VOID ARCHIVE / FIELD NOTES</span><h3>Ideas are allowed<br><em>to remain unfinished.</em></h3><p>A small index of the methods behind the work: observe the friction, model the system, test the smallest useful version, then refine.</p></div><div class="archive-list"><article><b>01</b><div><strong>Question first</strong><p>Start with the problem, not the framework.</p></div></article><article><b>02</b><div><strong>Prefer coherent systems</strong><p>Choose the simplest architecture that supports the actual scope.</p></div></article><article><b>03</b><div><strong>Keep the evidence visible</strong><p>Separate shipped work, experiments and paused services.</p></div></article></div>';
const transmissionMarkup=()=>'<div class="transmission"><span class="micro-label">OUTBOUND CHANNEL / EMAIL</span><div class="transmission-wave">SENJU <i>Ω</i></div><p>Have a thoughtful idea, a useful question, or a project worth exploring?</p><a class="transmission-link" href="mailto:senjuspace@gmail.com?subject=Transmission%20to%20SENJU">OPEN TRANSMISSION ↗</a><button type="button" id="copy-transmission">COPY EMAIL ADDRESS</button><p class="void-disclaimer">EMAIL OPENS IN YOUR DEFAULT MAIL APPLICATION.</p></div>';
const architectureMarkup=()=>'<div class="architecture"><div class="arch-node">SENJU / PROJECT LAYER</div><div class="arch-branches"><article><b>SŌRA</b><span>Web + Android</span><small>AI learning workspace</small></article><article><b>LYRIXBOT</b><span>Node.js + SQLite</span><small>Community ecosystem</small></article><article><b>PHANTOM</b><span>CSS</span><small>Interface theme</small></article><article><b>SENJU FONT</b><span>Python + FontTools</span><small>Type engineering</small></article></div><p class="void-disclaimer">HIGH-LEVEL PROJECT MAP · NOT A DEPLOYMENT OR LIVE INFRASTRUCTURE DIAGRAM.</p></div>';
const metricsMarkup=()=>'<div class="metric-grid"><article><strong>04</strong><span>DOCUMENTED PROJECTS</span></article><article><strong>08</strong><span>WORLD CLOCKS</span></article><article><strong>03</strong><span>PUBLIC PROJECT LINKS</span></article><article><strong>01</strong><span>PAUSED PUBLIC SERVICE</span></article></div><p class="void-disclaimer">COUNTS ARE DERIVED FROM THE PROJECTS LISTED ON THIS PAGE, NOT LIVE ANALYTICS.</p>';
const demosMarkup=()=>`<div class="demo-gallery">
 <p class="demo-intro">FOUR LOCAL INTERACTION SAMPLES · CONCEPTUAL PREVIEWS, NOT LIVE PROJECT CONNECTIONS.</p>
 <article class="demo-card"><div class="demo-card-head"><span>01 / SŌRA</span><small>STUDY FLOW</small></div><div class="demo-flashcard" aria-live="polite"><strong id="demo-flash-title">What is a feedback loop?</strong><p id="demo-flash-answer" hidden>A feedback loop uses the result of a process to adjust what happens next.</p></div><button type="button" id="demo-flip" aria-pressed="false">REVEAL ANSWER</button></article>
 <article class="demo-card"><div class="demo-card-head"><span>02 / LYRIXBOT</span><small>COMMAND PREVIEW</small></div><div class="demo-command-list"><button type="button" data-demo-command="help" aria-pressed="true">/help</button><button type="button" data-demo-command="profile" aria-pressed="false">/profile</button><button type="button" data-demo-command="server" aria-pressed="false">/server</button></div><p class="demo-output" id="demo-command-output" aria-live="polite">A local preview of the help command layout. No Discord request is sent.</p></article>
 <article class="demo-card"><div class="demo-card-head"><span>03 / PHANTOM IGNITION</span><small>THEME STUDY</small></div><div class="demo-theme-preview" id="demo-theme-preview" data-demo-theme="void"><b>PHANTOM / Ω</b><span>Interface atmosphere preview</span><i>LIGHT · DEPTH · CONTRAST</i></div><div class="demo-command-list"><button type="button" data-demo-theme-choice="void" aria-pressed="true">VOID</button><button type="button" data-demo-theme-choice="inferno" aria-pressed="false">INFERNO</button><button type="button" data-demo-theme-choice="eclipse" aria-pressed="false">ECLIPSE</button></div></article>
 <article class="demo-card"><div class="demo-card-head"><span>04 / SENJU FONT</span><small>TEXT SPECIMEN</small></div><label class="demo-specimen-label" for="demo-specimen-input">EDIT THE SPECIMEN</label><input id="demo-specimen-input" type="text" maxlength="80" value="SENJU Ω — Logic / Imagination / Creation"/><div class="demo-font-preview" id="demo-font-preview" aria-live="polite">SENJU Ω — Logic / Imagination / Creation</div><p class="demo-font-note">Browser text sample only; the custom font file is not loaded in this panel.</p></article>
 </div><p class="void-disclaimer">ALL FOUR SAMPLES RUN LOCALLY IN THIS PANEL. THEY DO NOT CHANGE PROJECT DATA OR CONTACT EXTERNAL SERVICES.</p>`;
const bindDemos=()=>{
 const flip=contentNode?.querySelector<HTMLButtonElement>("#demo-flip");
 const answer=contentNode?.querySelector<HTMLElement>("#demo-flash-answer");
 const question=contentNode?.querySelector<HTMLElement>("#demo-flash-title");
 flip?.addEventListener("click",()=>{
  const shown=flip.getAttribute("aria-pressed")==="true";
  flip.setAttribute("aria-pressed",String(!shown));
  if(answer)answer.hidden=shown;
  if(question)question.textContent=shown?"What is a feedback loop?":"ANSWER / FEEDBACK LOOP";
  flip.textContent=shown?"REVEAL ANSWER":"HIDE ANSWER";
 });
 const commandCopy:Record<string,string>={
  help:"A local preview of the help command layout. No Discord request is sent.",
  profile:"A profile card could summarize public member details. This is a static concept, not a live account lookup.",
  server:"A server overview could show configuration and health. This is a static concept, not a live server query."
 };
 const commandButtons=Array.from(contentNode?.querySelectorAll<HTMLButtonElement>("[data-demo-command]")??[]);
 commandButtons.forEach(button=>button.addEventListener("click",()=>{
  commandButtons.forEach(item=>item.setAttribute("aria-pressed",String(item===button)));
  const output=contentNode?.querySelector<HTMLElement>("#demo-command-output");
  if(output)output.textContent=commandCopy[button.dataset.demoCommand??"help"]??commandCopy.help;
 }));
 const themeButtons=Array.from(contentNode?.querySelectorAll<HTMLButtonElement>("[data-demo-theme-choice]")??[]);
 themeButtons.forEach(button=>button.addEventListener("click",()=>{
  const theme=button.dataset.demoThemeChoice??"void";
  const preview=contentNode?.querySelector<HTMLElement>("#demo-theme-preview");
  if(preview)preview.dataset.demoTheme=theme;
  themeButtons.forEach(item=>item.setAttribute("aria-pressed",String(item===button)));
 }));
 const specimen=contentNode?.querySelector<HTMLInputElement>("#demo-specimen-input");
 const specimenPreview=contentNode?.querySelector<HTMLElement>("#demo-font-preview");
 specimen?.addEventListener("input",()=>{if(specimenPreview)specimenPreview.textContent=specimen.value||"SENJU Ω";});
};
const settingsMarkup=()=>'<div class="settings-list"><div><span><b>Visual theme</b><small>Switch the site atmosphere.</small></span><div class="theme-options"><button data-theme-choice="void">VOID</button><button data-theme-choice="inferno">INFERNO</button><button data-theme-choice="eclipse">ECLIPSE</button></div></div><div><span><b>Ambient field</b><small>Optional background particles.</small></span><button data-setting="ambient">TOGGLE</button></div><div><span><b>Reduced effects</b><small>Lower glow and background motion.</small></span><button data-setting="effects">TOGGLE</button></div><div><span><b>Reading mode</b><small>Hide decorative layers and improve focus.</small></span><button data-setting="reading">TOGGLE</button></div><div><span><b>Keyboard focus mode</b><small>Show stronger focus paths and shortcut hints.</small></span><button data-setting="keyboard">OFF</button></div><div><span><b>High contrast</b><small>Increase text and control contrast.</small></span><button data-setting="contrast">OFF</button></div><div><span><b>Larger text</b><small>Increase reading text size.</small></span><button data-setting="text">OFF</button></div><div><span><b>Interface sounds</b><small>Short sounds only after direct interaction.</small></span><button data-setting="sound">OFF BY DEFAULT</button></div><div><span><b>Install this experience</b><small>Add SENJU to your device when supported.</small></span><button data-install>INSTALL</button></div></div><p class="void-disclaimer">PREFERENCES ARE STORED LOCALLY IN THIS BROWSER.</p>';
const panels:Record<string,{title:string;html:()=>string}>={
 identity:{title:"Identity scanner",html:identityMarkup},
 world:{title:"World map",html:mapMarkup},
 museum:{title:"Digital museum",html:museumMarkup},
 demos:{title:"Project demo gallery",html:demosMarkup},
 archive:{title:"VOID archive",html:archiveMarkup},
 transmission:{title:"Transmission portal",html:transmissionMarkup},
 architecture:{title:"Architecture explorer",html:architectureMarkup},
 metrics:{title:"Developer metrics",html:metricsMarkup},
 settings:{title:"Experience settings",html:settingsMarkup}
};
const openPanel=(key:string)=>{
 if(cityClockTimer!==null){clearInterval(cityClockTimer);cityClockTimer=null;}
 if(!overlay.classList.contains("is-open"))returnFocus=document.activeElement instanceof HTMLElement?document.activeElement:null;
 const panel=panels[key]??panels.identity;
 if(titleNode)titleNode.textContent=panel.title;
 if(contentNode)contentNode.innerHTML=panel.html();
 overlay.classList.add("is-open");overlay.setAttribute("aria-hidden","false");
 overlay.querySelector<HTMLButtonElement>("button[data-void-close]")?.focus();
 if(key==="world") overlay.querySelectorAll<HTMLButtonElement>("[data-city]").forEach(button=>button.addEventListener("click",()=>{
   const city=cities[Number(button.dataset.city)];
   const output=overlay.querySelector<HTMLElement>("#map-time");
   if(!output||!city)return;
   if(cityClockTimer!==null){clearInterval(cityClockTimer);cityClockTimer=null;}
   const update=()=>{
     const locale=document.documentElement.lang==="ar"?"ar-JO":"en-GB";
     const now=new Intl.DateTimeFormat(locale,{timeZone:city[2],hour:"2-digit",minute:"2-digit",second:"2-digit",hour12:false}).format(new Date());
     output.textContent=city[0]+" / "+city[1]+" — "+now;
   };
   update();
   cityClockTimer=window.setInterval(update,1000);
 }));
 if(key==="settings") bindSettings();
 if(key==="demos") bindDemos();
 if(key==="transmission") contentNode?.querySelector("#copy-transmission")?.addEventListener("click",async()=>{
   try{await navigator.clipboard.writeText("senjuspace@gmail.com");const b=contentNode?.querySelector<HTMLButtonElement>("#copy-transmission");if(b)b.textContent="EMAIL COPIED ✓";}catch{const b=contentNode?.querySelector<HTMLButtonElement>("#copy-transmission");if(b)b.textContent="COPY UNAVAILABLE";}
 });
};
const settingActive=(k:string)=>{
 if(k==="ambient")return root.dataset.ambient==="on";
 if(k==="effects")return root.dataset.effects==="reduced";
 if(k==="reading")return root.dataset.reading==="on";
 if(k==="keyboard")return root.dataset.keyboard==="on";
 if(k==="contrast")return root.dataset.contrast==="on";
 if(k==="text")return root.dataset.text==="large";
 if(k==="sound")return root.dataset.sound==="on";
 return false;
};
const bindSettings=()=>{
 contentNode?.querySelector<HTMLButtonElement>("[data-install]")?.addEventListener("click",()=>{if(deferredInstallPrompt){deferredInstallPrompt.prompt().then(()=>deferredInstallPrompt?.userChoice).then(()=>{deferredInstallPrompt=null;});}else{const b=contentNode?.querySelector<HTMLButtonElement>("[data-install]");if(b)b.textContent="USE BROWSER MENU";}});
 contentNode?.querySelectorAll<HTMLButtonElement>("[data-theme-choice]").forEach(b=>b.addEventListener("click",()=>setTheme(b.dataset.themeChoice as Theme)));
 contentNode?.querySelectorAll<HTMLButtonElement>("[data-setting]").forEach(b=>{
  const k=b.dataset.setting??"";
  const active=settingActive(k);
  b.textContent=active?"ON":"OFF";
  b.setAttribute("aria-pressed",String(active));
  b.addEventListener("click",()=>{
   if(k==="ambient"){root.dataset.ambient=root.dataset.ambient==="on"?"off":"on";storage.set("senju-ambient",root.dataset.ambient);if(root.dataset.ambient==="on")startParticles();else stopParticles();}
   if(k==="effects"){root.dataset.effects=root.dataset.effects==="reduced"?"full":"reduced";storage.set("senju-effects",root.dataset.effects);if(root.dataset.effects==="full")startParticles();else stopParticles();}
   if(k==="reading"){root.dataset.reading=root.dataset.reading==="on"?"off":"on";storage.set("senju-reading",root.dataset.reading);}
   if(k==="keyboard"){root.dataset.keyboard=root.dataset.keyboard==="on"?"off":"on";storage.set("senju-keyboard",root.dataset.keyboard);}
   if(k==="contrast"){root.dataset.contrast=root.dataset.contrast==="on"?"off":"on";storage.set("senju-contrast",root.dataset.contrast);}
   if(k==="text"){root.dataset.text=root.dataset.text==="large"?"normal":"large";storage.set("senju-text",root.dataset.text);}
   if(k==="sound"){root.dataset.sound=root.dataset.sound==="on"?"off":"on";storage.set("senju-sound",root.dataset.sound);}
   const active=settingActive(k);
   b.textContent=active?"ON":"OFF";
   b.setAttribute("aria-pressed",String(active));
  });
 });
};
const setTheme=(theme:Theme)=>{root.dataset.theme=theme;storage.set("senju-theme",theme);};
setTheme((storage.get("senju-theme") as Theme)||"void");
root.dataset.ambient=storage.get("senju-ambient")||"on";
root.dataset.effects=storage.get("senju-effects")||"full";
root.dataset.reading=storage.get("senju-reading")||"off";
root.dataset.sound=storage.get("senju-sound")||"off";
root.dataset.keyboard=storage.get("senju-keyboard")||"off";
root.dataset.contrast=storage.get("senju-contrast")||"off";
root.dataset.text=storage.get("senju-text")||"normal";
if(root.dataset.ambient==="on")startParticles();
dock.querySelectorAll<HTMLButtonElement>("[data-void-open]").forEach(b=>b.addEventListener("click",()=>openPanel(b.dataset.voidOpen||"settings")));
overlay.querySelectorAll("[data-void-close]").forEach(el=>el.addEventListener("click",closeOverlay));
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeOverlay();if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="j"){e.preventDefault();openPanel("settings");}});
document.querySelectorAll<HTMLElement>("[data-constellation]").forEach(node=>{
 node.dataset.project=node.classList.contains("node-sora")?"sora":node.classList.contains("node-lyrix")?"lyrix":node.classList.contains("node-phantom")?"phantom":"font";
});
const constellation=document.querySelector<HTMLElement>(".constellation");
const constellationMap=constellation?.querySelector(".constellation-map");
if(constellationMap){
 const filter=document.createElement("div");filter.className="constellation-filters";
 filter.innerHTML='<span>TRACE A PROJECT</span>'+projectData.map(p=>'<button type="button" data-trace="'+p.id+'">'+p.name+'</button>').join("")+'<button type="button" data-trace="all" class="is-active">ALL</button>';
 constellationMap.before(filter);
 filter.querySelectorAll<HTMLButtonElement>("[data-trace]").forEach(b=>b.addEventListener("click",()=>{
   const id=b.dataset.trace||"all";
   filter.querySelectorAll("button").forEach(x=>x.classList.toggle("is-active",x===b));
   constellationMap.querySelectorAll<HTMLElement>("[data-constellation]").forEach(n=>{n.classList.toggle("is-muted",id!=="all"&&n.dataset.project!==id);n.classList.toggle("is-selected",id!=="all"&&n.dataset.project===id);});
   const out=document.querySelector<HTMLElement>("#constellation-output");
   const p=projectData.find(x=>x.id===id);
   if(out)out.textContent=p?p.name+" — "+p.stack:"ALL PROJECT CONNECTIONS VISIBLE.";
 }));
}
document.querySelectorAll<HTMLElement>(".case-file").forEach((file,i)=>{
 const project=projectData[i];if(!project)return;
 const body=file.querySelector<HTMLElement>(".case-body");if(!body)return;
 const decision=document.createElement("div");decision.className="decision-log";
 decision.innerHTML="<span>DECISION LOG / TRADE-OFF</span><p>"+project.decision+"</p>";
 body.append(decision);
 const status=document.createElement("span");status.className="case-status-badge";status.textContent=project.status;body.prepend(status);
 const share=document.createElement("button");share.className="case-share";share.type="button";share.textContent="COPY CASE LINK ↗";
 share.addEventListener("click",async()=>{const url=location.origin+location.pathname+"#case-"+project.id;try{await navigator.clipboard.writeText(url);share.textContent="LINK COPIED ✓";}catch{share.textContent="COPY UNAVAILABLE";}});
 body.append(share);
});
document.querySelectorAll<HTMLElement>(".project-card").forEach((card,i)=>{
 const project=projectData[i];if(!project)return;
 const status=card.querySelector<HTMLElement>(".project-topline span:last-child");
 if(status){status.classList.add("scope-badge");status.title=project.scope;}
});
const jumpItems=[
 ["Identity","#identity"],["Selected works","#work"],["Capabilities","#capabilities"],["Toolkit","#stack"],["World clocks","#status"],["Case files","#case-studies"],["Constellation","#constellation"],["Build history","#build-log"],["Digital identity","#identity-card"],["Contact","#contact"]
];
const paletteResults=document.querySelector<HTMLElement>("#palette-results");
if(paletteResults){
 const extra=document.createElement("div");extra.className="palette-extra";
 extra.innerHTML='<button type="button" data-jump="architecture">Architecture explorer</button><button type="button" data-jump="metrics">Developer metrics</button><button type="button" data-jump="museum">Digital museum</button><button type="button" data-jump="demos">Project demos</button><button type="button" data-jump="archive">VOID archive</button><button type="button" data-jump="transmission">Transmission portal</button><button type="button" data-copy="email">Copy email</button><button type="button" data-copy="url">Copy portfolio link</button>';
 paletteResults.after(extra);
 extra.querySelectorAll<HTMLButtonElement>("[data-jump]").forEach(b=>b.addEventListener("click",()=>openPanel(b.dataset.jump||"museum")));
 extra.querySelectorAll<HTMLButtonElement>("[data-copy]").forEach(b=>b.addEventListener("click",async()=>{const value=b.dataset.copy==="email"?"senjuspace@gmail.com":location.href.split("#")[0];try{await navigator.clipboard.writeText(value);b.textContent="COPIED ✓";}catch{b.textContent="COPY UNAVAILABLE";}}));
}
const addKeyboardHelp=()=>{
 const help=document.createElement("div");help.className="keyboard-hint";help.setAttribute("role","complementary");help.setAttribute("aria-label","Shortcuts");help.innerHTML='<span>SHORTCUTS</span><kbd>⌘ / CTRL K</kbd><small>COMMANDS</small><kbd>⌘ / CTRL J</kbd><small>SETTINGS</small><kbd>ESC</kbd><small>CLOSE</small>';
 document.body.append(help);
};
addKeyboardHelp();
const originalLanguage=storage.get("senju-language");
if(originalLanguage==="ar"||originalLanguage==="en"){
 const toggle=document.querySelector<HTMLButtonElement>("#lang-toggle");
 if(toggle&&document.documentElement.lang!==originalLanguage)toggle.click();
}
const langButton=document.querySelector<HTMLButtonElement>("#lang-toggle");
langButton?.addEventListener("click",()=>storage.set("senju-language",document.documentElement.lang));
document.querySelectorAll<HTMLElement>(".world-node").forEach(node=>{node.setAttribute("role","group");});
const soundClick=()=>{
 if(root.dataset.sound!=="on")return;
 try{const Audio=window.AudioContext|| (window as typeof window & {webkitAudioContext?:typeof AudioContext}).webkitAudioContext;if(!Audio)return;const audio=new Audio();const oscillator=audio.createOscillator();const gain=audio.createGain();oscillator.type="sine";oscillator.frequency.value=520;gain.gain.setValueAtTime(.025,audio.currentTime);gain.gain.exponentialRampToValueAtTime(.001,audio.currentTime+.07);oscillator.connect(gain);gain.connect(audio.destination);oscillator.start();oscillator.stop(audio.currentTime+.07);oscillator.onended=()=>audio.close();}catch{/* audio is optional */}
};
document.addEventListener("click",e=>{if((e.target as HTMLElement).closest("button,a"))soundClick();},{passive:true});
document.querySelectorAll<HTMLElement>("a[href^='#']").forEach(a=>a.addEventListener("click",()=>{const href=a.getAttribute("href");if(href&&href.length>1)history.replaceState(null,"",href);}));


// Install prompt and local offline disclosure.
type InstallPromptEvent = Event & { prompt: () => Promise<void>; userChoice: Promise<{ outcome: string }> };
let deferredInstallPrompt: InstallPromptEvent | null = null;
const installButton = dock.querySelector<HTMLButtonElement>("[data-void-install]");
window.addEventListener("beforeinstallprompt", event => {
  event.preventDefault();
  deferredInstallPrompt = event as InstallPromptEvent;
  if (installButton) installButton.hidden = false;
});
installButton?.addEventListener("click", async () => {
  if (!deferredInstallPrompt) {
    installButton.textContent = "SHARE";
    installButton.title = "On iOS, use the browser Share menu and choose Add to Home Screen.";
    return;
  }
  await deferredInstallPrompt.prompt();
  await deferredInstallPrompt.userChoice;
  deferredInstallPrompt = null;
  installButton.hidden = true;
});
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => { navigator.serviceWorker.register("/sw.js").catch(() => undefined); }, { once: true });
}
const offlineNote=document.createElement("div");
offlineNote.className="offline-note";
offlineNote.textContent="OFFLINE SNAPSHOT · EXTERNAL LINKS REQUIRE A NETWORK";
offlineNote.hidden=navigator.onLine;
document.body.append(offlineNote);
window.addEventListener("offline",()=>{offlineNote.hidden=false;});
window.addEventListener("online",()=>{offlineNote.hidden=true;});


// Magnetic response is limited to precise pointers and never attached to scrolling.
if (window.matchMedia("(hover: hover) and (pointer: fine)").matches && !reducedMotion.matches) {
  document.querySelectorAll<HTMLElement>(".enter-button,.text-link,.contact-email,.terminal-launch,.void-dock button").forEach(el => {
    el.addEventListener("pointermove", event => {
      const rect=el.getBoundingClientRect();
      const dx=event.clientX-(rect.left+rect.width/2);
      const dy=event.clientY-(rect.top+rect.height/2);
      el.style.transform="translate("+Math.max(-5,Math.min(5,dx*.08))+"px,"+Math.max(-5,Math.min(5,dy*.08))+"px)";
    },{passive:true});
    el.addEventListener("pointerleave",()=>{el.style.transform="";},{passive:true});
  });
}
// A small, local-only easter egg: seven taps on the hero mark reveal the archive.
let markTaps=0;
document.querySelector(".hero-symbol")?.addEventListener("click",()=>{
  markTaps++;
  if(markTaps>=7){markTaps=0;openPanel("archive");}
});
