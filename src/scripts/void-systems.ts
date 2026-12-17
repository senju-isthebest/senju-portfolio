type Mode="reflect"|"compare"|"timeline"|"canvas"|"archive"|"challenge"|"matrix"|"preset"|"explore";
type System={name:string;group:string;description:string;mode:Mode;existing?:string};
const systems:System[]=[
["AI Identity Assistant","Identity","A transparent local reflection guide; no AI service or invented facts.","reflect"],
["Interactive Developer DNA","Identity","Explore documented technology strands and project evidence.","explore","#dependency-graph"],
["Personal Knowledge Graph","Knowledge","Connect projects, technologies, decisions and ideas.","explore","#dependency-graph"],
["Dynamic Project Storytelling","Projects","Sequence project context, decisions, trade-offs and outcomes.","timeline"],
["Project Comparison Engine","Projects","Compare documented attributes; unknown values remain unknown.","compare"],
["Technology Compatibility Matrix","Projects","Inspect technology overlap and separate observed use from unknown compatibility.","matrix"],
["Interactive Skill Tree","Identity","Browse evidence-backed skills without invented proficiency scores.","explore","#dependency-graph"],
["Skill Progression Timeline","Identity","Build a dated, evidence-backed learning record.","timeline"],
["Personal Command Center","Control","One control surface for navigation, saved work and local tools.","preset"],
["Context-Aware Interface","Control","Switch presentation based on an explicit user-selected focus.","preset"],
["Dynamic Content Engine","Control","Recompose the workspace from selected project and focus.","explore"],
["Intelligent Search System","Control","Search this catalogue and jump to existing page features.","explore","#command-palette"],
["Universal Quick Actions","Control","Launch common actions from one keyboard- and touch-friendly surface.","preset","#command-palette"],
["Custom Workspace Layouts","Control","Save and restore compact, focused and exploratory layouts.","preset"],
["Multi-Layer Navigation","Control","Move between identity, project, archive and experimental layers.","explore"],
["Interactive Timeline Explorer","Projects","Explore build history and add dated milestones.","timeline","#build-log"],
["Digital Memory Gallery","Archive","Search and revisit saved memories in this browser.","archive","#time-capsule"],
["Personal Archive Search","Archive","Search local notes without sending them to a server.","archive","#time-capsule"],
["Dynamic Status Console","Control","Show enabled interface modes and known project states.","explore"],
["VOID Experience Presets","Atmosphere","Save and apply coherent atmosphere presets.","preset"],
["Adaptive Identity Engine","Identity","Choose which documented identity facets are foregrounded.","reflect"],
["Interactive Thought Map","Knowledge","Capture ideas as local nodes and connect them.","canvas"],
["Project DNA Analyzer","Projects","Inspect documented purpose, stack, status and architecture traits.","matrix"],
["Code Philosophy Showcase","Projects","Record reasoning and trade-offs behind engineering choices.","archive"],
["System Architecture Simulator","Projects","Arrange illustrative architecture nodes, not live infrastructure.","canvas"],
["Technology Evolution Tracker","Projects","Record technology changes with dates and evidence.","timeline"],
["Interactive Knowledge Constellation","Knowledge","Explore existing project constellation and connections.","explore","#constellation"],
["Multi-Project Connection Engine","Knowledge","Create explicit links between projects, tools and concepts.","canvas"],
["Dynamic Experience Generator","Atmosphere","Generate a local composition from visual and interaction presets.","preset"],
["Personal Digital Twin","Identity","A user-editable profile model, not an autonomous replica.","reflect"],
["Developer Signature Analyzer","Identity","Review a self-authored signature across logic, design and experimentation.","reflect"],
["Interactive Logic Challenges","Discovery","Solve reasoning puzzles with immediate local feedback.","challenge"],
["Hidden Intelligence Protocol","Discovery","Discover documented hidden interactions and activation hints.","challenge"],
["Temporal Identity Archive","Archive","Keep dated identity snapshots and compare descriptions.","archive"],
["Project Impact Visualizer","Projects","Map documented audiences and outcomes without invented metrics.","matrix"],
["Live Ecosystem Monitor","Live Data","Review public repository signals through the existing GitHub explorer.","explore","#github-intelligence"],
["Adaptive Interface Intelligence","Control","Apply user-controlled density and motion preferences.","preset"],
["Contextual Discovery Engine","Discovery","Reveal related systems through shared categories and explicit links.","explore"],
["Multi-Dimensional Project Explorer","Projects","Browse projects by purpose, stack, status and relationships.","matrix"],
["The VOID Core","Atmosphere","Unified launch point for experience layers and settings.","preset"],
["Multiverse Interface","Universe","Switch between alternate views of the same documented universe.","preset"],
["Parallel Project Universes","Universe","Compare project-specific universes without duplicated source data.","compare"],
["Interactive Reality Layers","Universe","Toggle identity, project, technology and archive layers.","preset"],
["Infinite Canvas","Universe","A pannable, zoomable local canvas for ideas and connections.","canvas","#dependency-graph"],
["Holographic Project Display","Universe","Present project facts in layered views with text alternatives.","explore"],
["Living Code Constellation","Universe","Visualize relationships between projects and technology strands.","explore","#constellation"],
["Temporal Navigation System","Archive","Navigate snapshots and dated milestones chronologically.","timeline"],
["Memory Reconstruction Engine","Archive","Rebuild a timeline from saved local notes and user-entered dates.","archive"],
["Interactive Signal Network","Knowledge","Create and inspect links between ideas, projects and signals.","canvas"],
["Dynamic Environment Composer","Atmosphere","Compose a reusable environment from theme and motion controls.","preset"],
["Procedural Visual Worlds","Universe","Generate a decorative local visual field from a deterministic seed.","canvas"],
["Project Universe Generator","Universe","Create a project map from documented project records.","explore"],
["Cross-Project Intelligence","Knowledge","Surface shared technologies and relationships across projects.","matrix"],
["Digital Legacy System","Archive","Export a portable snapshot of saved notes and identity records.","archive"],
["Personal Universe Map","Universe","Navigate project and idea constellation from one map.","explore","#constellation"],
["Interactive Data Sculpture","Universe","Shape a local visual arrangement from user-created data points.","canvas"],
["Neural Navigation Paths","Control","Build a personal route through selected portfolio sections.","explore"],
["Autonomous Discovery Mode","Discovery","Offer a cancellable guided tour through existing features.","challenge"],
["The Infinite Archive","Archive","Search, edit and export local notes with a visible storage limit.","archive","#time-capsule"],
["Ω — Singularity Experience","Atmosphere","Synthesize identity, projects, knowledge, archive and visual layers.","preset"]
].map(([name,group,description,mode,existing])=>({name:String(name),group:String(group),description:String(description),mode:mode as Mode,existing:existing?String(existing):undefined}));
const projects=[
{name:"SŌRA",kind:"Learning platform",stack:"Web · Android · Firebase · Gemini",status:"In development",focus:"AI-assisted learning",url:"https://sorahub.pages.dev/"},
{name:"LyrixBot",kind:"Discord ecosystem",stack:"Node.js · discord.js · SQLite",status:"Paused — hosting reset",focus:"Community automation",url:"https://github.com/senju-isthebest/LyrixBot"},
{name:"Phantom Ignition",kind:"Interface theme",stack:"CSS · Discord",status:"Shipped / source available",focus:"Interface design",url:"https://github.com/senju-isthebest/senju-discord-them"},
{name:"Senju Font",kind:"Type design",stack:"Python · FontTools · OpenType",status:"Project / source available",focus:"Arabic and Latin typography",url:"https://github.com/senju-isthebest/senju-font"}
];
const key="senju-void-systems-v1",reduced=matchMedia("(prefers-reduced-motion: reduce)").matches;
const ar=()=>document.documentElement.lang==="ar",t=(en:string,aa:string)=>ar()?aa:en;
const el=<K extends keyof HTMLElementTagNameMap>(tag:K,cls?:string)=>{const n=document.createElement(tag);if(cls)n.className=cls;return n;};
type RecordItem={title:string;body:string;at:string};
const read=():RecordItem[]=>{try{const v=JSON.parse(localStorage.getItem(key)??"[]");return Array.isArray(v)?v.slice(0,80):[];}catch{return[];}};
const write=(v:RecordItem[])=>{try{localStorage.setItem(key,JSON.stringify(v.slice(0,80)));return true;}catch{return false;}};
const launch=el("button","systems-launch");launch.type="button";launch.textContent="Ω";launch.setAttribute("aria-label","Open VOID systems hub");launch.title="VOID Systems / Ω";
const dialog=el("dialog","systems-dialog");dialog.setAttribute("aria-labelledby","systems-title");
const shell=el("div","systems-shell"),head=el("header","systems-head"),heading=el("div"),kicker=el("span","systems-kicker"),title=el("h2"),close=el("button","systems-close");
kicker.textContent="SENJU / VOID SYSTEMS";title.id="systems-title";title.textContent="The Ω systems";
const subtitle=el("p","systems-subtitle");subtitle.textContent="A unified control room for identity, projects, knowledge, archive and the VOID environment.";
heading.append(kicker,title,subtitle);close.type="button";close.textContent="×";close.setAttribute("aria-label","Close systems hub");head.append(heading,close);
const body=el("div","systems-body"),sidebar=el("aside","systems-sidebar"),main=el("section","systems-main"),search=el("input","systems-search");
search.type="search";search.placeholder="Search all systems…";search.setAttribute("aria-label","Search systems");
const filters=el("div","systems-filters"),list=el("div","systems-list"),detail=el("div","systems-detail"),status=el("p","systems-status");
sidebar.append(search,filters,list);main.append(detail,status);body.append(sidebar,main);
const foot=el("footer","systems-foot"),hint=el("span"),savedButton=el("button"),exportButton=el("button");
savedButton.type=exportButton.type="button";savedButton.textContent="SAVED WORK";exportButton.textContent="EXPORT LOCAL DATA";hint.textContent="LOCAL-FIRST · NO ACCOUNT · NO REMOTE AI";foot.append(hint,savedButton,exportButton);
shell.append(head,body,foot);dialog.append(shell);document.body.append(launch,dialog);
let activeGroup="All",active=systems[0],points:Array<{x:number;y:number;label:string}>=[];
const groups=["All",...Array.from(new Set(systems.map(s=>s.group)))];
function button(label:string,fn:()=>void){const b=el("button","systems-action");b.type="button";b.textContent=label;b.addEventListener("click",fn);return b;}
function saveRecord(title:string,body:string){const items=read();items.unshift({title,body,at:new Date().toISOString()});status.textContent=write(items)?t("Saved locally in this browser.","تم الحفظ محليًا في هذا المتصفح."):t("Storage is full or unavailable.","التخزين ممتلئ أو غير متاح.");}
function renderFilters(){filters.replaceChildren();for(const g of groups){const b=el("button");b.type="button";b.textContent=g;b.classList.toggle("active",g===activeGroup);b.addEventListener("click",()=>{activeGroup=g;renderFilters();renderList();});filters.append(b);}}
function renderList(){list.replaceChildren();const q=search.value.trim().toLowerCase(),found=systems.filter(s=>(activeGroup==="All"||s.group===activeGroup)&&(s.name+" "+s.group+" "+s.description).toLowerCase().includes(q));for(const s of found){const b=el("button","systems-item"),name=el("strong"),meta=el("small");b.type="button";b.classList.toggle("active",s===active);name.textContent=s.name;meta.textContent=s.group+(s.existing?" · linked feature":" · system");b.append(name,meta);b.addEventListener("click",()=>{active=s;renderList();renderDetail();});list.append(b);}if(!found.length){const p=el("p");p.textContent=t("No systems match this search.","لا توجد أنظمة تطابق البحث.");list.append(p);}}
function renderReflect(host:HTMLElement){const label=el("label"),input=el("textarea"),choices=el("div","systems-choice-row");label.textContent=t("What would you like this identity layer to express?","ما الجانب الذي تريد إبرازه من هويتك؟");input.rows=4;input.placeholder=t("Write your own words. Nothing is inferred or sent anywhere.","اكتب كلماتك بنفسك. لا يتم استنتاج شيء أو إرسال البيانات.");for(const v of ["Logic","Imagination","Engineering","Design","Curiosity","Independence"])choices.append(button(v,()=>{input.value+=(input.value?" · ":"")+v;}));host.append(label,input,choices,button("SAVE IDENTITY SNAPSHOT",()=>saveRecord(active.name,input.value.trim()||"No statement entered.")));const note=el("p","systems-note");note.textContent="TRANSPARENCY: local reflection workspace, not an AI model or psychological assessment.";host.append(note);}
function renderCompare(host:HTMLElement){const a=el("select"),b=el("select"),table=el("div","systems-compare");for(const p of projects){const x=el("option"),y=el("option");x.value=y.value=p.name;x.textContent=y.textContent=p.name;a.append(x);b.append(y);}b.selectedIndex=1;const draw=()=>{table.replaceChildren();const left=projects.find(p=>p.name===a.value)!,right=projects.find(p=>p.name===b.value)!;for(const f of ["kind","stack","status","focus"] as const){const row=el("div","systems-compare-row"),k=el("b"),l=el("span"),r=el("span");k.textContent=f.toUpperCase();l.textContent=left[f];r.textContent=right[f];row.append(k,l,r);table.append(row);}};a.addEventListener("change",draw);b.addEventListener("change",draw);host.append(a,b,table);draw();const n=el("p","systems-note");n.textContent="Only documented project attributes are compared. No performance score is inferred.";host.append(n);}
function renderTimeline(host:HTMLElement){const range=el("input"),out=el("div","systems-timeline");range.type="range";range.min="0";range.max="3";range.value="3";range.setAttribute("aria-label","Timeline focus");const milestones=["Foundation / identity and visual language","Projects / documented work and decisions","Experience / interactive VOID layers","Systems / local archive, search and intelligence"];const draw=()=>{out.replaceChildren();for(let i=0;i<=Number(range.value);i++){const row=el("article"),b=el("b"),p=el("p");b.textContent="0"+(i+1);p.textContent=milestones[i];row.append(b,p);out.append(row);}};range.addEventListener("input",draw);host.append(range,out,button("ADD A DATED MILESTONE",()=>{const v=prompt("Milestone description");if(v?.trim())saveRecord("Timeline · "+new Date().toLocaleDateString(),v.trim());}));draw();}
function renderCanvas(host:HTMLElement){const canvas=el("canvas","systems-canvas"),ctx=canvas.getContext("2d"),label=el("input");canvas.width=900;canvas.height=480;canvas.setAttribute("role","img");canvas.setAttribute("aria-label","Interactive local idea canvas. Click or tap to add a node.");label.placeholder="Label for next node";label.setAttribute("aria-label","New canvas node label");const draw=()=>{if(!ctx)return;ctx.clearRect(0,0,canvas.width,canvas.height);ctx.strokeStyle="rgba(190,190,205,.18)";for(let x=0;x<canvas.width;x+=40){ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,canvas.height);ctx.stroke();}for(let y=0;y<canvas.height;y+=40){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(canvas.width,y);ctx.stroke();}points.forEach((p,i)=>{if(i){ctx.beginPath();ctx.moveTo(points[i-1].x,points[i-1].y);ctx.lineTo(p.x,p.y);ctx.strokeStyle="rgba(124,92,255,.65)";ctx.stroke();}ctx.beginPath();ctx.arc(p.x,p.y,8,0,Math.PI*2);ctx.fillStyle="#c7c7ce";ctx.fill();ctx.fillStyle="#ededf0";ctx.font="14px sans-serif";ctx.fillText(p.label,p.x+14,p.y+5);});};canvas.addEventListener("pointerdown",e=>{const r=canvas.getBoundingClientRect();points.push({x:(e.clientX-r.left)*canvas.width/r.width,y:(e.clientY-r.top)*canvas.height/r.height,label:label.value.trim()||"Node "+(points.length+1)});draw();});host.append(label,canvas,button("UNDO LAST NODE",()=>{points.pop();draw();}),button("SAVE CANVAS",()=>saveRecord(active.name,JSON.stringify(points))));draw();}
function renderArchive(host:HTMLElement){const input=el("input"),items=el("div","systems-archive-list");input.placeholder="Search local saved work…";const draw=()=>{items.replaceChildren();const q=input.value.toLowerCase(),found=read().filter(r=>(r.title+" "+r.body).toLowerCase().includes(q));for(const r of found){const article=el("article"),h=el("strong"),p=el("p"),time=el("small");h.textContent=r.title;p.textContent=r.body;time.textContent=new Date(r.at).toLocaleString();article.append(h,time,p);items.append(article);}if(!found.length){const p=el("p");p.textContent="No matching local records.";items.append(p);}};input.addEventListener("input",draw);host.append(input,items,button("SAVE A NEW NOTE",()=>{const title=prompt("Note title");if(!title?.trim())return;saveRecord(title.trim(),prompt("Note text")??"");draw();}));draw();}
function renderChallenge(host:HTMLElement){const q=el("p"),input=el("input"),result=el("p","systems-note");q.textContent="A system has 4 independent modules. Each module can connect to 2 others. How many unique undirected connections are possible if every pair connects at most once?";input.type="number";input.placeholder="Your answer";host.append(q,input,button("CHECK ANSWER",()=>{result.textContent=Number(input.value)===6?"Correct. There are 4 × 3 ÷ 2 = 6 unique pairs.":"Not quite. Count each unordered pair once."; }),result);}
function renderMatrix(host:HTMLElement){const select=el("select"),out=el("div","systems-matrix");for(const p of projects){const o=el("option");o.value=p.name;o.textContent=p.name;select.append(o);}const draw=()=>{out.replaceChildren();const p=projects.find(x=>x.name===select.value)!;for(const [k,v] of Object.entries(p)){const row=el("div","systems-compare-row"),a=el("b"),b=el("span");a.textContent=k.toUpperCase();b.textContent=v;row.append(a,b);out.append(row);}};select.addEventListener("change",draw);host.append(select,out);draw();}
function renderPreset(host:HTMLElement){const intro=el("p"),choices=el("div","systems-choice-row");intro.textContent="Choose a deliberate workspace focus. This changes only local presentation.";for(const name of ["VOID","INFERNO","ECLIPSE","FOCUS"])choices.append(button(name,()=>{if(name!=="FOCUS")document.documentElement.dataset.theme=name.toLowerCase();document.documentElement.dataset.preset=name==="FOCUS"?"focus":"default";try{localStorage.setItem("senju-preset-choice",name.toLowerCase());}catch{}status.textContent=name+" preset selected."; }));host.append(intro,choices);}
function renderExplore(host:HTMLElement){const p=el("p"),grid=el("div","systems-project-grid");p.textContent="Connected to existing portfolio data and controls. Use the linked implementation above or explore these documented project records.";for(const project of projects){const card=el("article"),h=el("h4"),meta=el("small"),desc=el("p"),link=el("a");h.textContent=project.name;meta.textContent=project.status;desc.textContent=project.stack;link.textContent="OPEN PROJECT ↗";link.href=project.url;link.target="_blank";link.rel="noopener noreferrer";card.append(h,meta,desc,link);grid.append(card);}host.append(p,grid);}
function renderDetail(){detail.replaceChildren();status.textContent="";const tag=el("span","systems-kicker"),h=el("h3"),p=el("p","systems-description");tag.textContent=active.group.toUpperCase();h.textContent=active.name;p.textContent=active.description;detail.append(tag,h,p);if(active.existing)detail.append(button("OPEN EXISTING IMPLEMENTATION ↗",()=>{dialog.close();document.querySelector(active.existing!)?.scrollIntoView({behavior:reduced?"auto":"smooth",block:"start"});}));const work=el("div","systems-workspace");detail.append(work);if(active.mode==="reflect")renderReflect(work);else if(active.mode==="compare")renderCompare(work);else if(active.mode==="timeline")renderTimeline(work);else if(active.mode==="canvas")renderCanvas(work);else if(active.mode==="archive")renderArchive(work);else if(active.mode==="challenge")renderChallenge(work);else if(active.mode==="matrix")renderMatrix(work);else if(active.mode==="preset")renderPreset(work);else renderExplore(work);detail.append(button("SAVE THIS SYSTEM NOTE",()=>saveRecord(active.name,active.description)));}
launch.addEventListener("click",()=>{dialog.showModal();search.focus();});close.addEventListener("click",()=>dialog.close());dialog.addEventListener("click",e=>{if(e.target===dialog)dialog.close();});search.addEventListener("input",renderList);
savedButton.addEventListener("click",()=>{active={name:"Local Archive",group:"Archive",description:"Search saved records stored in this browser.",mode:"archive"};renderList();renderDetail();});
exportButton.addEventListener("click",()=>{const data={version:1,exportedAt:new Date().toISOString(),records:read(),systems:systems.map(s=>({name:s.name,group:s.group}))};const blob=new Blob([JSON.stringify(data,null,2)],{type:"application/json"}),url=URL.createObjectURL(blob),a=el("a");a.href=url;a.download="senju-void-systems.json";a.click();URL.revokeObjectURL(url);});
renderFilters();renderList();renderDetail();
new MutationObserver(()=>{subtitle.textContent=ar()?"مساحة موحدة للهوية والمشاريع والمعرفة والأرشيف وتجربة VOID.":"A unified control room for identity, projects, knowledge, archive and the VOID environment.";}).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});

export {};
