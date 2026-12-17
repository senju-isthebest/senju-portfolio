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
{name:"SŌRA",caseId:"sora",kind:"Learning platform",stack:"Web · Android · Firebase · Gemini",status:"In development",focus:"AI-assisted learning",url:"https://sorahub.pages.dev/"},
{name:"LyrixBot",caseId:"lyrix",kind:"Discord ecosystem",stack:"Node.js · discord.js · SQLite",status:"Paused — hosting reset",focus:"Community automation",url:"https://github.com/senju-isthebest/LyrixBot"},
{name:"Phantom Ignition",caseId:"phantom",kind:"Interface theme",stack:"CSS · Discord",status:"Shipped / source available",focus:"Interface design",url:"https://github.com/senju-isthebest/senju-discord-them"},
{name:"Senju Font",caseId:"font",kind:"Type design",stack:"Python · FontTools · OpenType",status:"Project / source available",focus:"Arabic and Latin typography",url:"https://github.com/senju-isthebest/senju-font"}
];
const key="senju-void-systems-v1",migrationKey="senju-void-archive-migrated-v1",reduced=matchMedia("(prefers-reduced-motion: reduce)").matches;
const ar=()=>document.documentElement.lang==="ar",t=(en:string,aa:string)=>ar()?aa:en;
const el=<K extends keyof HTMLElementTagNameMap>(tag:K,cls?:string)=>{const n=document.createElement(tag);if(cls)n.className=cls;return n;};
type RecordItem={title:string;body:string;at:string};
const read=():RecordItem[]=>{try{const raw=JSON.parse(localStorage.getItem(key)??"[]"),current:RecordItem[]=Array.isArray(raw)?raw.filter((r:any)=>r&&typeof r.title==="string"&&typeof r.body==="string"&&typeof r.at==="string"&&!Number.isNaN(Date.parse(r.at))).slice(0,80):[];if(localStorage.getItem(migrationKey)!=="1"){const legacy=JSON.parse(localStorage.getItem("senju-archive-v1")??"[]"),converted:RecordItem[]=Array.isArray(legacy)?legacy.filter((r:any)=>r&&typeof r.title==="string"&&typeof r.note==="string").map((r:any)=>({title:r.title.slice(0,120),body:r.note.slice(0,5000),at:new Date(typeof r.at==="number"?r.at:Date.now()).toISOString()})):[];const seen=new Set(current.map(r=>r.title+"|"+r.body+"|"+r.at)),merged=[...current,...converted.filter(r=>!seen.has(r.title+"|"+r.body+"|"+r.at))].sort((a,b)=>Date.parse(b.at)-Date.parse(a.at)).slice(0,80);localStorage.setItem(key,JSON.stringify(merged));localStorage.setItem(migrationKey,"1");return merged;}return current;}catch{return[];}};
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
function saveRecord(title:string,body:string,at=new Date().toISOString()){const items=read();items.unshift({title,body,at});status.textContent=write(items)?t("Saved locally in this browser.","تم الحفظ محليًا في هذا المتصفح."):t("Storage is full or unavailable.","التخزين ممتلئ أو غير متاح.");}
function renderFilters(){filters.replaceChildren();for(const g of groups){const b=el("button");b.type="button";b.textContent=g;b.classList.toggle("active",g===activeGroup);b.addEventListener("click",()=>{activeGroup=g;renderFilters();renderList();});filters.append(b);}}
function renderList(){list.replaceChildren();const q=search.value.trim().toLowerCase(),found=systems.filter(s=>(activeGroup==="All"||s.group===activeGroup)&&(s.name+" "+s.group+" "+s.description).toLowerCase().includes(q));for(const s of found){const b=el("button","systems-item"),name=el("strong"),meta=el("small");b.type="button";b.classList.toggle("active",s===active);name.textContent=s.name;meta.textContent=s.group+(s.existing?" · linked feature":" · system");b.append(name,meta);b.addEventListener("click",()=>{active=s;renderList();renderDetail();});list.append(b);}if(!found.length){const p=el("p");p.textContent=t("No systems match this search.","لا توجد أنظمة تطابق البحث.");list.append(p);}}
function renderReflect(host:HTMLElement){
    const label=el("label"),input=el("textarea"),choices=el("div","systems-choice-row"),history=el("div","systems-archive-list"),compare=el("div","systems-compare"),left=el("select"),right=el("select"),note=el("p","systems-note");
    label.textContent=t("What would you like this identity layer to express?","ما الجانب الذي تريد إبرازه من هويتك؟");
    input.rows=4;input.maxLength=2000;input.placeholder=t("Write your own words. Nothing is inferred or sent anywhere.","اكتب كلماتك بنفسك. لا يتم استنتاج شيء أو إرسال البيانات.");
    for(const v of ["Logic","Imagination","Engineering","Design","Curiosity","Independence"])choices.append(button(v,()=>{input.value+=(input.value?" · ":"")+v;}));
    const snapshots=()=>read().filter(r=>r.title===active.name);
    const draw=()=>{const items=snapshots(),previousLeft=left.value,previousRight=right.value;history.replaceChildren();left.replaceChildren();right.replaceChildren();for(const [i,r] of items.entries()){const option=el("option");option.value=String(i);option.textContent=new Date(r.at).toLocaleString(ar()?"ar-JO":"en-GB");left.append(option.cloneNode(true));right.append(option);}if(items.length){left.value=previousLeft!==""&&items[Number(previousLeft)]?previousLeft:"0";right.value=previousRight!==""&&items[Number(previousRight)]?previousRight:String(Math.min(1,items.length-1));}for(const [i,r] of items.entries()){const card=el("article"),h=el("strong"),p=el("p"),time=el("small");h.textContent=t("Snapshot ","لقطة ")+(i+1);p.textContent=r.body;time.textContent=new Date(r.at).toLocaleString(ar()?"ar-JO":"en-GB");card.append(h,p,time);history.append(card);}compare.replaceChildren();if(items.length>1){const x=items[Number(left.value)||0],y=items[Number(right.value)||0],row=el("div","systems-compare-row"),l=el("p"),r=el("p");l.textContent=x.body;r.textContent=y.body;row.append(l,r);compare.append(row);}else compare.textContent=t("Save at least two snapshots to compare your identity notes over time.","احفظ لقطتين على الأقل لمقارنة ملاحظات هويتك عبر الزمن.");};
    const save=button(t("SAVE IDENTITY SNAPSHOT","احفظ لقطة للهوية"),()=>{if(!input.value.trim()){status.textContent=t("Write a reflection before saving.","اكتب تأملًا قبل الحفظ.");return;}saveRecord(active.name,input.value.trim());input.value="";draw();});
    left.setAttribute("aria-label",t("Earlier snapshot","اللقطة السابقة"));right.setAttribute("aria-label",t("Later snapshot","اللقطة اللاحقة"));left.addEventListener("change",draw);right.addEventListener("change",draw);
    note.textContent=t("TRANSPARENCY: this is a user-authored reflection archive, not an AI model, psychological assessment or inferred profile.","الشفافية: هذا أرشيف تأملات تكتبها بنفسك، وليس نموذج ذكاء اصطناعي أو تقييمًا نفسيًا أو ملفًا مستنتجًا.");
    host.append(label,input,choices,save,note,el("h4"),history,left,right,compare);draw();
  }
  function renderCompare(host:HTMLElement){const a=el("select"),b=el("select"),table=el("div","systems-compare");for(const p of projects){const x=el("option"),y=el("option");x.value=y.value=p.name;x.textContent=y.textContent=p.name;a.append(x);b.append(y);}b.selectedIndex=1;const draw=()=>{table.replaceChildren();const left=projects.find(p=>p.name===a.value)!,right=projects.find(p=>p.name===b.value)!;for(const f of ["kind","stack","status","focus"] as const){const row=el("div","systems-compare-row"),k=el("b"),l=el("span"),r=el("span");k.textContent=f.toUpperCase();l.textContent=left[f];r.textContent=right[f];row.append(k,l,r);table.append(row);}};a.addEventListener("change",draw);b.addEventListener("change",draw);host.append(a,b,table);draw();const n=el("p","systems-note");n.textContent="Only documented project attributes are compared. No performance score is inferred.";host.append(n);}
function renderTimeline(host:HTMLElement){
    const range=el("input"),out=el("div","systems-timeline"),entry=el("input"),date=el("input"),add=el("button");
    range.type="range";range.min="0";range.max="3";range.value="3";range.setAttribute("aria-label",t("Timeline focus","نطاق الخط الزمني"));
    entry.placeholder=t("Milestone title","عنوان المحطة");entry.maxLength=120;date.type="date";date.value=new Date().toISOString().slice(0,10);
    add.type="button";add.textContent=t("ADD MILESTONE","أضف محطة");
    const milestones=["Foundation / identity and visual language","Projects / documented work and decisions","Experience / interactive VOID layers","Systems / local archive, search and intelligence"];
    const draw=()=>{out.replaceChildren();const saved=read().filter(r=>r.title.startsWith("Timeline · ")).map(r=>({title:r.title.slice(10),body:r.body,at:r.at}));const built=milestones.map((label,i)=>({title:label,body:t("Portfolio phase","مرحلة من البورتفوليو"),at:new Date(Date.UTC(2026,0,i+1)).toISOString(),fixed:true}));const all=[...built,...saved].sort((a,b)=>Date.parse(a.at)-Date.parse(b.at)).slice(0,Number(range.value)+saved.length+1);for(const m of all){const row=el("article"),h=el("b"),p=el("p"),small=el("small");h.textContent=m.title;p.textContent=m.body;small.textContent=new Date(m.at).toLocaleDateString(ar()?"ar-JO":"en-GB");row.append(h,p,small);out.append(row);}};
    add.addEventListener("click",()=>{if(!entry.value.trim()){status.textContent=t("Enter a milestone title first.","اكتب عنوان المحطة أولًا.");return;}if(!date.value){status.textContent=t("Choose a milestone date first.","اختر تاريخ المحطة أولًا.");return;}const when=new Date(date.value+"T12:00:00").toISOString();saveRecord("Timeline · "+entry.value.trim().slice(0,120),"User-entered milestone",when);entry.value="";draw();});
    range.addEventListener("input",draw);host.append(range,entry,date,add,out);draw();
  }
  function renderCanvas(host:HTMLElement){
    const canvas=el("canvas","systems-canvas"),ctx=canvas.getContext("2d"),label=el("input"),tools=el("div","systems-choice-row"),hint=el("p","systems-note");
    const canvasKey="senju-void-canvas-v1";canvas.width=900;canvas.height=480;canvas.setAttribute("role","img");canvas.setAttribute("aria-label",t("Interactive local idea canvas. Add labelled nodes and connect them in order.","لوحة أفكار محلية تفاعلية. أضف عقدًا معنونة واربطها بالتتابع."));
    label.placeholder=t("Label for next node","عنوان العقدة التالية");label.setAttribute("aria-label",label.placeholder);
    try{const stored=JSON.parse(localStorage.getItem(canvasKey)??"[]");if(Array.isArray(stored))points=stored.filter((p:any)=>Number.isFinite(p?.x)&&Number.isFinite(p?.y)&&typeof p?.label==="string").slice(0,100);}catch{points=[];}
    const draw=()=>{if(!ctx)return;ctx.clearRect(0,0,canvas.width,canvas.height);ctx.strokeStyle="rgba(190,190,205,.18)";for(let x=0;x<canvas.width;x+=40){ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,canvas.height);ctx.stroke();}for(let y=0;y<canvas.height;y+=40){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(canvas.width,y);ctx.stroke();}points.forEach((p,i)=>{if(i){ctx.beginPath();ctx.moveTo(points[i-1].x,points[i-1].y);ctx.lineTo(p.x,p.y);ctx.strokeStyle="rgba(124,92,255,.65)";ctx.stroke();}ctx.beginPath();ctx.arc(p.x,p.y,8,0,Math.PI*2);ctx.fillStyle="#c7c7ce";ctx.fill();ctx.fillStyle="#ededf0";ctx.font="14px sans-serif";ctx.fillText(p.label,p.x+14,p.y+5);});};
    const persist=()=>{try{localStorage.setItem(canvasKey,JSON.stringify(points.slice(0,100)));hint.textContent=t("Canvas saved locally.","حُفظت اللوحة محليًا.");}catch{hint.textContent=t("Could not save: browser storage is unavailable.","تعذر الحفظ: تخزين المتصفح غير متاح.");}};
    const addPoint=(x:number,y:number)=>{if(points.length>=100){hint.textContent=t("Canvas limit reached (100 nodes).","وصلت اللوحة إلى الحد الأقصى (100 عقدة).");return;}points.push({x:Math.max(12,Math.min(888,x)),y:Math.max(18,Math.min(462,y)),label:label.value.trim().slice(0,60)||"Node "+(points.length+1)});draw();persist();};
    canvas.addEventListener("pointerdown",e=>{const r=canvas.getBoundingClientRect();addPoint((e.clientX-r.left)*canvas.width/r.width,(e.clientY-r.top)*canvas.height/r.height);});
    const add=button(t("ADD NODE","أضف عقدة"),()=>{const i=points.length;addPoint(90+(i%6)*140,90+(Math.floor(i/6)%3)*120);});
    const undo=button(t("UNDO LAST NODE","تراجع عن آخر عقدة"),()=>{points.pop();draw();persist();}),clear=button(t("CLEAR CANVAS","امسح اللوحة"),()=>{if(!confirm(t("Clear all canvas nodes?","مسح كل عقد اللوحة؟")))return;points=[];draw();persist();});
    tools.append(add,undo,clear);host.append(label,canvas,tools,hint);draw();
  }
  function renderArchive(host:HTMLElement){const input=el("input"),items=el("div","systems-archive-list"),disclaimer=el("p","systems-note"),file=el("input");input.placeholder="Search local saved work…";disclaimer.textContent="Local browser storage is not encrypted. Up to 80 entries are kept; export a copy before clearing site data.";file.type="file";file.accept="application/json,.json";file.hidden=true;file.setAttribute("aria-label","Choose a VOID archive backup JSON file");const draw=()=>{items.replaceChildren();const all=read(),q=input.value.toLowerCase(),found=all.map((r,i)=>({r,i})).filter(x=>(x.r.title+" "+x.r.body).toLowerCase().includes(q));for(const item of found){const article=el("article"),h=el("strong"),p=el("p"),time=el("small"),remove=button("DELETE",()=>{if(!confirm("Delete this local record?"))return;const next=read();next.splice(item.i,1);write(next);draw();});h.textContent=item.r.title;p.textContent=item.r.body;time.textContent=new Date(item.r.at).toLocaleString();article.append(h,time,p,remove);items.append(article);}if(!found.length){const p=el("p");p.textContent="No matching local records.";items.append(p);}};input.addEventListener("input",draw);file.addEventListener("change",async()=>{const picked=file.files?.[0];if(!picked)return;try{const parsed=JSON.parse(await picked.text()),raw=Array.isArray(parsed)?parsed:parsed.records;if(!Array.isArray(raw))throw new Error("Missing records array");const valid=raw.filter((r:any)=>r&&typeof r.title==="string"&&typeof r.body==="string"&&typeof r.at==="string"&&!Number.isNaN(Date.parse(r.at))).slice(0,80).map((r:any)=>({title:r.title.slice(0,120),body:r.body.slice(0,5000),at:r.at}));if(!valid.length)throw new Error("No valid records found");if(!confirm("Replace the current local archive with "+valid.length+" imported records? Export your current archive first if you want to keep it."))return;if(!write(valid))throw new Error("Browser storage is unavailable or full");status.textContent="Restored "+valid.length+" records from backup.";draw();}catch(error){status.textContent=error instanceof Error?error.message:"Could not restore this backup.";}finally{file.value="";}});host.append(input,items,button("SAVE A NEW NOTE",()=>{const title=prompt("Note title");if(!title?.trim())return;const body=prompt("Note text")??"";saveRecord(title.trim().slice(0,120),body.slice(0,5000));draw();}),button("IMPORT BACKUP",()=>file.click()),button("EXPORT ARCHIVE",()=>{const blob=new Blob([JSON.stringify({version:1,exportedAt:new Date().toISOString(),records:read()},null,2)],{type:"application/json"}),url=URL.createObjectURL(blob),a=el("a");a.href=url;a.download="senju-void-archive.json";a.click();URL.revokeObjectURL(url);}),file,disclaimer);draw();}function renderChallenge(host:HTMLElement){
    if(active.name==="Autonomous Discovery Mode"){
      const steps=[["Identity","#neural-profile","Explore the documented identity profile."],["Projects","#work","Open the selected project case files."],["Connections","#constellation","Trace how projects and technologies connect."],["Build history","#build-log","Review the visible project evolution timeline."],["Contact","#contact","Find the public contact channel."]];
      let index=0;const title=el("h4"),copy=el("p"),progress=el("p","systems-note"),next=button(t("NEXT STOP","المحطة التالية"),()=>{index++;if(index>=steps.length){index=0;progress.textContent=t("Tour complete. You can restart or close the guide.","اكتملت الجولة. يمكنك إعادة البدء أو إغلاق الدليل.");}draw();}),visit=button(t("VISIT THIS SECTION","افتح هذا القسم"),()=>{const target=document.querySelector(steps[index][1]);dialog.close();target?.scrollIntoView({behavior:reduced?"auto":"smooth",block:"start"});}),cancel=button(t("CANCEL TOUR","إلغاء الجولة"),()=>{index=0;dialog.close();});
      const draw=()=>{title.textContent=steps[index][0];copy.textContent=steps[index][2];progress.textContent=t("Guided route · ","مسار إرشادي · ")+(index+1)+" / "+steps.length;next.textContent=index===steps.length-1?t("RESTART TOUR","أعد الجولة"):t("NEXT STOP","المحطة التالية");};host.append(title,copy,progress,visit,next,cancel);draw();return;
    }
    if(active.name==="Hidden Intelligence Protocol"){
      const heading=el("h4"),copy=el("p"),list=el("ul");heading.textContent=t("Documented hidden interactions","التفاعلات المخفية الموثقة");
      const hints=[t("Ctrl / Cmd + K opens the command palette.","Ctrl / Cmd + K يفتح لوحة الأوامر."),t("Ctrl / Cmd + Shift + O opens the Ω Systems Hub.","Ctrl / Cmd + Shift + O يفتح مركز أنظمة Ω."),t("The terminal button opens a demo command interface; it does not execute shell commands.","زر الطرفية يفتح واجهة أوامر تجريبية ولا ينفذ أوامر النظام."),t("Reduced-motion preferences are respected by the page and the VOID hub.","تحترم الصفحة ومركز VOID إعداد تقليل الحركة.")];
      for(const hint of hints){const li=el("li");li.textContent=hint;list.append(li);}host.append(heading,list,button(t("OPEN DEMO TERMINAL","افتح الطرفية التجريبية"),()=>{dialog.close();document.querySelector<HTMLButtonElement>("#terminal-launch")?.click();}));return;
    }
    const q=el("p"),input=el("input"),result=el("p","systems-note"),progress=el("p","systems-note"),check=button(t("CHECK ANSWER","تحقق من الإجابة"),()=>evaluate());
    const challenges=[{q:"A system has 4 independent modules. How many unique undirected connections can every pair form?",a:6,why:"4 × 3 ÷ 2 = 6."},{q:"A project uses 3 documented technologies. A second uses 4. Two technologies overlap. How many distinct technologies appear across both?",a:5,why:"3 + 4 − 2 = 5."},{q:"A timeline has 8 dated events. You group them into pairs without reusing an event. How many complete pairs?",a:4,why:"8 ÷ 2 = 4."}];
    let index=0,solved=0;const solvedIndexes=new Set<number>();const draw=()=>{q.textContent=challenges[index].q;input.value="";input.setAttribute("aria-label",t("Your numeric answer","إجابتك الرقمية"));progress.textContent=t("Challenge "+(index+1)+" of "+challenges.length+" · solved "+solved,"التحدي "+(index+1)+" من "+challenges.length+" · تم حل "+solved);result.textContent="";};
    function evaluate(){const value=Number(input.value);if(input.value.trim()===""||!Number.isFinite(value)){result.textContent=t("Enter a number to check.","أدخل رقمًا للتحقق.");return;}if(value===challenges[index].a){if(solvedIndexes.has(index)){result.textContent=t("Already counted. Move to the next challenge.","تم احتساب هذا التحدي مسبقًا. انتقل إلى التالي.");}else{solvedIndexes.add(index);solved++;result.textContent=t("Correct. "+challenges[index].why,"صحيح. "+challenges[index].why);}}else result.textContent=t("Not quite. Re-check the relationship and try again.","ليس تمامًا. راجع العلاقة وحاول مرة أخرى.");progress.textContent=t("Challenge "+(index+1)+" of "+challenges.length+" · solved "+solved,"التحدي "+(index+1)+" من "+challenges.length+" · تم حل "+solved);}
    const next=button(t("NEXT CHALLENGE","التحدي التالي"),()=>{index=(index+1)%challenges.length;draw();});input.type="number";input.inputMode="numeric";host.append(q,input,check,next,progress,result);draw();
  }
  function renderMatrix(host:HTMLElement){
    const select=el("select"),out=el("div","systems-matrix"),filter=el("input");
    filter.type="search";filter.placeholder=t("Filter documented technologies…","تصفية التقنيات الموثقة…");filter.setAttribute("aria-label",filter.placeholder);
    for(const p of projects){const o=el("option");o.value=p.name;o.textContent=p.name;select.append(o);}
    const draw=()=>{out.replaceChildren();const p=projects.find(x=>x.name===select.value)!;const rows:[string,string][]=[["Project",p.name],["Category",p.kind],["Purpose",p.focus],["Status",p.status],["Technologies",p.stack]];for(const [k,v] of rows){const row=el("div","systems-compare-row"),a=el("b"),b=el("span");a.textContent=k.toUpperCase();b.textContent=v;row.append(a,b);out.append(row);}const h=el("h4");h.textContent=t("Documented technology strands","التقنيات الموثقة");const ul=el("ul");p.stack.split(" · ").filter(x=>x.toLowerCase().includes(filter.value.toLowerCase())).forEach(x=>{const li=el("li");li.textContent=x;ul.append(li);});out.append(h,ul);};
    select.addEventListener("change",draw);filter.addEventListener("input",draw);host.append(select,filter,out);draw();
  }
  function renderPreset(host:HTMLElement){
    const intro=el("p"),choices=el("div","systems-choice-row"),current=el("p","systems-note"),key="senju-preset-choice";
    intro.textContent=t("Choose a deliberate workspace focus. This changes only local presentation.","اختر نمطًا مقصودًا لمساحة العمل. يغيّر ذلك العرض المحلي فقط.");
    const names=["VOID","INFERNO","ECLIPSE","FOCUS"];
    const apply=(name:string)=>{document.documentElement.dataset.theme=name==="FOCUS"?"void":name.toLowerCase();document.documentElement.dataset.preset=name==="FOCUS"?"focus":"default";try{localStorage.setItem(key,name.toLowerCase());}catch{}current.textContent=t("Active preset: ","النمط الحالي: ")+name;for(const b of Array.from(choices.querySelectorAll("button")))b.setAttribute("aria-pressed",String(b.textContent===name));};
    for(const name of names)choices.append(button(name,()=>apply(name)));
    const reset=button(t("RESET PREFERENCES","إعادة ضبط التفضيلات"),()=>{document.documentElement.dataset.theme="void";document.documentElement.dataset.preset="default";try{localStorage.removeItem(key);}catch{}current.textContent=t("Default presentation restored.","تمت استعادة العرض الافتراضي.");});
    host.append(intro,choices,reset,current);
    let saved="";try{saved=localStorage.getItem(key)??"";}catch{}apply(names.includes(saved.toUpperCase())?saved.toUpperCase():"VOID");
  }
  function renderExplore(host:HTMLElement){
    const intro=el("p"),grid=el("div","systems-project-grid"),search=el("input"),filter=el("select"),count=el("p","systems-note");
    intro.textContent=t("Explore the documented project records. Search by name, purpose, technology or current status; unknown facts are not inferred.","استكشف سجلات المشاريع الموثقة. ابحث بالاسم أو الهدف أو التقنية أو الحالة الحالية؛ لا تُستنتج معلومات غير موثقة.");
    search.type="search";search.placeholder=t("Search projects and technologies…","ابحث في المشاريع والتقنيات…");search.setAttribute("aria-label",search.placeholder);
    const kinds=[...new Set(projects.map(p=>p.kind))];filter.append(new Option(t("All project types","كل أنواع المشاريع"),""),...kinds.map(k=>new Option(k,k)));filter.setAttribute("aria-label",t("Filter by project type","تصفية حسب نوع المشروع"));
    const draw=()=>{const q=search.value.trim().toLowerCase(),found=projects.filter(p=>(!filter.value||p.kind===filter.value)&&(p.name+" "+p.kind+" "+p.stack+" "+p.status+" "+p.focus).toLowerCase().includes(q));grid.replaceChildren();for(const project of found){const card=el("article"),h=el("h4"),meta=el("small"),desc=el("p"),stack=el("p","systems-note"),actions=el("div","systems-choice-row"),link=el("a"),caseLink=el("a");h.textContent=project.name;meta.textContent=project.status;desc.textContent=project.focus;stack.textContent=project.stack;link.textContent=t("OPEN PROJECT ↗","افتح المشروع ↗");link.href=project.url;link.target="_blank";link.rel="noopener noreferrer";caseLink.textContent=t("VIEW CASE FILE","عرض ملف المشروع");caseLink.href="#case-"+project.caseId;actions.append(link,caseLink);card.append(h,meta,desc,stack,actions);grid.append(card);}count.textContent=t(found.length+" of "+projects.length+" documented projects","عرض "+found.length+" من "+projects.length+" مشاريع موثقة");if(!found.length){const p=el("p");p.textContent=t("No documented project matches this filter.","لا يوجد مشروع موثق يطابق هذا البحث.");grid.append(p);}};
    search.addEventListener("input",draw);filter.addEventListener("change",draw);host.append(intro,search,filter,count,grid);draw();
  }
  function renderDetail(){detail.replaceChildren();status.textContent="";const tag=el("span","systems-kicker"),h=el("h3"),p=el("p","systems-description");tag.textContent=active.group.toUpperCase();h.textContent=active.name;p.textContent=active.description;detail.append(tag,h,p);if(active.existing)detail.append(button("OPEN EXISTING IMPLEMENTATION ↗",()=>{dialog.close();document.querySelector(active.existing!)?.scrollIntoView({behavior:reduced?"auto":"smooth",block:"start"});}));const work=el("div","systems-workspace");detail.append(work);if(active.mode==="reflect")renderReflect(work);else if(active.mode==="compare")renderCompare(work);else if(active.mode==="timeline")renderTimeline(work);else if(active.mode==="canvas")renderCanvas(work);else if(active.mode==="archive")renderArchive(work);else if(active.mode==="challenge")renderChallenge(work);else if(active.mode==="matrix")renderMatrix(work);else if(active.mode==="preset")renderPreset(work);else renderExplore(work);detail.append(button("SAVE THIS SYSTEM NOTE",()=>saveRecord(active.name,active.description)));}
launch.addEventListener("click",()=>{dialog.showModal();search.focus();});document.addEventListener("keydown",e=>{const k=e as KeyboardEvent;if((k.ctrlKey||k.metaKey)&&k.shiftKey&&k.key.toLowerCase()==="o"){k.preventDefault();dialog.showModal();search.focus();}});close.addEventListener("click",()=>dialog.close());dialog.addEventListener("click",e=>{if(e.target===dialog)dialog.close();});search.addEventListener("input",renderList);
savedButton.addEventListener("click",()=>{active={name:"Local Archive",group:"Archive",description:"Search saved records stored in this browser.",mode:"archive"};renderList();renderDetail();});
exportButton.addEventListener("click",()=>{const data={version:1,exportedAt:new Date().toISOString(),records:read(),systems:systems.map(s=>({name:s.name,group:s.group}))};const blob=new Blob([JSON.stringify(data,null,2)],{type:"application/json"}),url=URL.createObjectURL(blob),a=el("a");a.href=url;a.download="senju-void-systems.json";a.click();URL.revokeObjectURL(url);});
renderFilters();renderList();renderDetail();
new MutationObserver(()=>{subtitle.textContent=ar()?"مساحة موحدة للهوية والمشاريع والمعرفة والأرشيف وتجربة VOID.":"A unified control room for identity, projects, knowledge, archive and the VOID environment.";}).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});

export {};
