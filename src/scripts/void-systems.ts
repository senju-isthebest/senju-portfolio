type Mode="reflect"|"compare"|"timeline"|"canvas"|"archive"|"challenge"|"matrix"|"preset"|"explore"|"graph"|"path"|"tour"|"command"|"decision"|"impact"|"context"|"memory"|"display"|"world";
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
["Personal Command Center","Control","One control surface for navigation, saved work and local tools.","command"],
["Context-Aware Interface","Control","Switch presentation based on an explicit user-selected focus.","context"],
["Dynamic Content Engine","Control","Recompose the workspace from selected project and focus.","explore"],
["Intelligent Search System","Control","Search this catalogue and jump to existing page features.","explore","#command-palette"],
["Universal Quick Actions","Control","Launch common actions from one keyboard- and touch-friendly surface.","command","#command-palette"],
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
["Code Philosophy Showcase","Projects","Record reasoning and trade-offs behind engineering choices.","decision"],
["System Architecture Simulator","Projects","Arrange illustrative architecture nodes, not live infrastructure.","canvas"],
["Technology Evolution Tracker","Projects","Record technology changes with dates and evidence.","timeline"],
["Interactive Knowledge Constellation","Knowledge","Explore existing project constellation and connections.","explore","#constellation"],
["Multi-Project Connection Engine","Knowledge","Create explicit links between projects, tools and concepts.","canvas"],
["Dynamic Experience Generator","Atmosphere","Generate a local composition from visual and interaction presets.","context"],
["Personal Digital Twin","Identity","A user-editable profile model, not an autonomous replica.","reflect"],
["Developer Signature Analyzer","Identity","Review a self-authored signature across logic, design and experimentation.","reflect"],
["Interactive Logic Challenges","Discovery","Solve reasoning puzzles with immediate local feedback.","challenge"],
["Hidden Intelligence Protocol","Discovery","Discover documented hidden interactions and activation hints.","challenge"],
["Temporal Identity Archive","Archive","Keep dated identity snapshots and compare descriptions.","memory"],
["Project Impact Visualizer","Projects","Map documented audiences and outcomes without invented metrics.","impact"],
["Live Ecosystem Monitor","Live Data","Review public repository signals through the existing GitHub explorer.","explore","#github-intelligence"],
["Adaptive Interface Intelligence","Control","Apply user-controlled density and motion preferences.","context"],
["Contextual Discovery Engine","Discovery","Reveal related systems through shared categories and explicit links.","explore"],
["Multi-Dimensional Project Explorer","Projects","Browse projects by purpose, stack, status and relationships.","matrix"],
["The VOID Core","Atmosphere","Unified launch point for experience layers and settings.","command"],
["Multiverse Interface","Universe","Switch between alternate views of the same documented universe.","preset"],
["Parallel Project Universes","Universe","Compare project-specific universes without duplicated source data.","compare"],
["Interactive Reality Layers","Universe","Toggle identity, project, technology and archive layers.","preset"],
["Infinite Canvas","Universe","A pannable, zoomable local canvas for ideas and connections.","canvas","#dependency-graph"],
["Holographic Project Display","Universe","Present project facts in layered views with text alternatives.","display"],
["Living Code Constellation","Universe","Visualize relationships between projects and technology strands.","explore","#constellation"],
["Temporal Navigation System","Archive","Navigate snapshots and dated milestones chronologically.","timeline"],
["Memory Reconstruction Engine","Archive","Rebuild a timeline from saved local notes and user-entered dates.","memory"],
["Interactive Signal Network","Knowledge","Create and inspect links between ideas, projects and signals.","canvas"],
["Dynamic Environment Composer","Atmosphere","Compose a reusable environment from theme and motion controls.","context"],
["Procedural Visual Worlds","Universe","Generate a decorative local visual field from a deterministic seed.","world"],
["Project Universe Generator","Universe","Create a project map from documented project records.","explore"],
["Cross-Project Intelligence","Knowledge","Surface shared technologies and relationships across projects.","matrix"],
["Digital Legacy System","Archive","Export a portable snapshot of saved notes and identity records.","archive"],
["Personal Universe Map","Universe","Navigate project and idea constellation from one map.","explore","#constellation"],
["Interactive Data Sculpture","Universe","Shape a local visual arrangement from user-created data points.","canvas"],
["Neural Navigation Paths","Control","Build a personal route through selected portfolio sections.","explore"],
["Autonomous Discovery Mode","Discovery","Offer a cancellable guided tour through existing features.","tour"],
["The Infinite Archive","Archive","Search, edit and export local notes with a visible storage limit.","archive","#time-capsule"],
["Ω — Singularity Experience","Atmosphere","Synthesize identity, projects, knowledge, archive and visual layers.","context"]
].map(([name,group,description,mode,existing])=>({name:String(name),group:String(group),description:String(description),mode:mode as Mode,existing:existing?String(existing):undefined}));
const projects=[
{name:"SŌRA",caseId:"sora",kind:"Learning platform",stack:"Web · Android · Firebase · Gemini",status:"In development",focus:"AI-assisted learning",url:"https://sorahub.pages.dev/"},
{name:"LyrixBot",caseId:"lyrix",kind:"Discord ecosystem",stack:"Node.js · discord.js · SQLite",status:"Paused — hosting reset",focus:"Community automation",url:"https://github.com/senju-isthebest/LyrixBot"},
{name:"Phantom Ignition",caseId:"phantom",kind:"Interface theme",stack:"CSS · Discord",status:"Shipped / source available",focus:"Interface design",url:"https://github.com/senju-isthebest/senju-discord-them"},
{name:"Senju Font",caseId:"font",kind:"Type design",stack:"Python · FontTools · OpenType",status:"Project / source available",focus:"Arabic and Latin typography",url:"https://github.com/senju-isthebest/senju-font"}
];
const key="senju-void-systems-v1",migrationKey="senju-void-archive-migrated-v1",reduced=matchMedia("(prefers-reduced-motion: reduce)").matches;
try{const layout=localStorage.getItem("senju-workspace-layout");if(layout==="compact"||layout==="focused"||layout==="expanded")document.documentElement.dataset.workspaceLayout=layout;}catch{}
try{const context=localStorage.getItem("senju-context-mode");if(context&&["overview","identity","projects","reading","focus"].includes(context))document.documentElement.dataset.contextMode=context;}catch{}
const ar=()=>document.documentElement.lang==="ar",t=(en:string,aa:string)=>ar()?aa:en;
const el=<K extends keyof HTMLElementTagNameMap>(tag:K,cls?:string)=>{const n=document.createElement(tag);if(cls)n.className=cls;return n;};
type RecordItem={title:string;body:string;at:string};
const read=():RecordItem[]=>{try{const raw=JSON.parse(localStorage.getItem(key)??"[]"),current:RecordItem[]=Array.isArray(raw)?raw.filter((r:any)=>r&&typeof r.title==="string"&&typeof r.body==="string"&&typeof r.at==="string"&&!Number.isNaN(Date.parse(r.at))).slice(0,80):[];if(localStorage.getItem(migrationKey)!=="1"){const legacy=JSON.parse(localStorage.getItem("senju-archive-v1")??"[]"),converted:RecordItem[]=Array.isArray(legacy)?legacy.filter((r:any)=>r&&typeof r.title==="string"&&typeof r.note==="string").map((r:any)=>{const parsed=typeof r.at==="number"?r.at:typeof r.at==="string"?Date.parse(r.at):NaN;const timestamp=Number.isFinite(parsed)&&Number.isFinite(new Date(parsed).getTime())?parsed:Date.now();return {title:r.title.slice(0,120),body:r.note.slice(0,5000),at:new Date(timestamp).toISOString()};}):[];const seen=new Set(current.map(r=>r.title+"|"+r.body+"|"+r.at)),merged=[...current,...converted.filter(r=>!seen.has(r.title+"|"+r.body+"|"+r.at))].sort((a,b)=>Date.parse(b.at)-Date.parse(a.at)).slice(0,80);localStorage.setItem(key,JSON.stringify(merged));localStorage.setItem(migrationKey,"1");return merged;}return current;}catch{return[];}};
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
    const label=el("label"),input=el("textarea"),choices=el("div","systems-choice-row"),prompts=el("div","systems-choice-row"),history=el("div","systems-archive-list"),compare=el("div","systems-compare"),left=el("select"),right=el("select"),note=el("p","systems-note");
    label.textContent=t("What would you like this identity layer to express?","ما الجانب الذي تريد إبرازه من هويتك؟");
    input.rows=4;input.maxLength=2000;input.placeholder=t("Write your own words. Nothing is inferred or sent anywhere.","اكتب كلماتك بنفسك. لا يتم استنتاج شيء أو إرسال البيانات.");
    for(const v of ["Logic","Imagination","Engineering","Design","Curiosity","Independence"])choices.append(button(v,()=>{input.value+=(input.value?" · ":"")+v;}));
    const questions=[t("What do I want to be known for?","بماذا أريد أن أُعرف؟"),t("Which problems do I naturally return to?","ما المشكلات التي أعود للتفكير فيها تلقائيًا؟"),t("What am I learning to do better?","ما الذي أتعلم إتقانه؟"),t("Which values shape my decisions?","ما القيم التي توجه قراراتي؟"),t("What have I built that I can point to?","ما الذي بنيته ويمكنني الاستشهاد به؟"),t("What do I want to explore next?","ما الذي أريد استكشافه لاحقًا؟")];
    for(const question of questions)prompts.append(button(question,()=>{input.value+=(input.value?"\n\n":"")+question+"\n";input.focus();}));

    const snapshots=()=>read().filter(r=>r.title===active.name);
    const draw=()=>{const items=snapshots(),previousLeft=left.value,previousRight=right.value;history.replaceChildren();left.replaceChildren();right.replaceChildren();for(const [i,r] of items.entries()){const option=el("option");option.value=String(i);option.textContent=new Date(r.at).toLocaleString(ar()?"ar-JO":"en-GB");left.append(option.cloneNode(true));right.append(option);}if(items.length){left.value=previousLeft!==""&&items[Number(previousLeft)]?previousLeft:"0";right.value=previousRight!==""&&items[Number(previousRight)]?previousRight:String(Math.min(1,items.length-1));}for(const [i,r] of items.entries()){const card=el("article"),h=el("strong"),p=el("p"),time=el("small");h.textContent=t("Snapshot ","لقطة ")+(i+1);p.textContent=r.body;time.textContent=new Date(r.at).toLocaleString(ar()?"ar-JO":"en-GB");card.append(h,p,time);history.append(card);}compare.replaceChildren();if(items.length>1){const x=items[Number(left.value)||0],y=items[Number(right.value)||0],row=el("div","systems-compare-row"),l=el("p"),r=el("p");l.textContent=x.body;r.textContent=y.body;row.append(l,r);compare.append(row);}else compare.textContent=t("Save at least two snapshots to compare your identity notes over time.","احفظ لقطتين على الأقل لمقارنة ملاحظات هويتك عبر الزمن.");};
    const save=button(t("SAVE IDENTITY SNAPSHOT","احفظ لقطة للهوية"),()=>{if(!input.value.trim()){status.textContent=t("Write a reflection before saving.","اكتب تأملًا قبل الحفظ.");return;}saveRecord(active.name,input.value.trim());input.value="";draw();});
    left.setAttribute("aria-label",t("Earlier snapshot","اللقطة السابقة"));right.setAttribute("aria-label",t("Later snapshot","اللقطة اللاحقة"));left.addEventListener("change",draw);right.addEventListener("change",draw);
    note.textContent=t("TRANSPARENCY: this is a user-authored reflection archive, not an AI model, psychological assessment or inferred profile.","الشفافية: هذا أرشيف تأملات تكتبها بنفسك، وليس نموذج ذكاء اصطناعي أو تقييمًا نفسيًا أو ملفًا مستنتجًا.");
    host.append(label,input,choices,prompts,save,note,el("h4"),history,left,right,compare);draw();
  }
  function renderCompare(host:HTMLElement){const a=el("select"),b=el("select"),table=el("div","systems-compare");for(const p of projects){const x=el("option"),y=el("option");x.value=y.value=p.name;x.textContent=y.textContent=p.name;a.append(x);b.append(y);}b.selectedIndex=1;const draw=()=>{table.replaceChildren();const left=projects.find(p=>p.name===a.value)!,right=projects.find(p=>p.name===b.value)!;for(const f of ["kind","stack","status","focus"] as const){const row=el("div","systems-compare-row"),k=el("b"),l=el("span"),r=el("span");k.textContent=f.toUpperCase();l.textContent=left[f];r.textContent=right[f];row.append(k,l,r);table.append(row);}};a.addEventListener("change",draw);b.addEventListener("change",draw);host.append(a,b,table);draw();const n=el("p","systems-note");n.textContent=t("Only documented project attributes are compared. No performance score is inferred.","تتم مقارنة خصائص المشاريع الموثقة فقط، دون استنتاج درجات أداء.");host.append(n);}
function renderTimeline(host:HTMLElement){
    const range=el("input"),out=el("div","systems-timeline"),entry=el("input"),date=el("input"),evidence=el("input"),source=el("input"),kind=el("select"),kindFilter=el("select"),add=el("button"),note=el("p","systems-note");
    const types=[["portfolio",t("Portfolio","البورتفوليو")],["skill",t("Skill progression","تطور المهارات")],["technology",t("Technology evolution","تطور التقنيات")],["project",t("Project milestone","محطة مشروع")],["decision",t("Decision","قرار")]];
    for(const [value,label] of types)kind.append(new Option(label,value));
    kind.setAttribute("aria-label",t("Milestone category","تصنيف المحطة"));
    kindFilter.append(new Option(t("All milestone types","كل أنواع المحطات"),""),...types.map(([value,label])=>new Option(label,value)));
    kindFilter.setAttribute("aria-label",t("Filter timeline by type","تصفية الخط الزمني حسب النوع"));
    range.type="range";range.min="0";range.max="4";range.value="4";range.setAttribute("aria-label",t("Timeline focus","نطاق الخط الزمني"));
    entry.placeholder=t("Milestone / skill / technology","محطة / مهارة / تقنية");entry.setAttribute("aria-label",entry.placeholder);entry.maxLength=120;
    date.type="date";date.setAttribute("aria-label",t("Milestone date","تاريخ المحطة"));const today=new Date();date.value=[today.getFullYear(),String(today.getMonth()+1).padStart(2,"0"),String(today.getDate()).padStart(2,"0")].join("-");
    evidence.placeholder=t("Evidence: what changed or what did you build? (optional)","الدليل: ما الذي تغيّر أو أنجزته؟ (اختياري)");evidence.setAttribute("aria-label",evidence.placeholder);evidence.maxLength=500;
    source.type="url";source.placeholder=t("Evidence link (optional)","رابط الدليل (اختياري)");source.setAttribute("aria-label",source.placeholder);source.maxLength=500;
    add.type="button";add.textContent=t("ADD MILESTONE","أضف محطة");
    note.textContent=t("Progress is based only on dates and evidence you enter. No skill level, score or achievement is inferred.","يعتمد التقدم على التواريخ والأدلة التي تدخلها بنفسك. لا يتم استنتاج مستوى مهارة أو درجة أو إنجاز.");
    const milestones=[t("Foundation / identity and visual language","التأسيس / الهوية واللغة البصرية"),t("Projects / documented work and decisions","المشاريع / الأعمال والقرارات الموثقة"),t("Experience / interactive VOID layers","التجربة / طبقات VOID التفاعلية"),t("Systems / local archive, search and intelligence","الأنظمة / الأرشيف المحلي والبحث والذكاء")];
    const draw=()=>{
      out.replaceChildren();
      const saved=read().filter(r=>r.title.startsWith("Timeline · ")).map(r=>{const raw=r.title.slice(11),split=raw.indexOf(" · ");return {title:split>0?raw.slice(split+3):raw,kind:split>0?raw.slice(0,split):"portfolio",body:r.body,at:r.at,phase:0};}).filter(m=>!kindFilter.value||m.kind===kindFilter.value);
      const built=milestones.map((label,i)=>({title:label,body:t("Portfolio phase","مرحلة من البورتفوليو"),at:"",phase:i+1,kind:"portfolio"})).filter(m=>!kindFilter.value||m.kind===kindFilter.value);
      const all=[...built.slice(0,Number(range.value)),...saved].sort((a,b)=>a.phase&&b.phase?a.phase-b.phase:a.phase?-1:b.phase?1:Date.parse(a.at)-Date.parse(b.at));
      for(const m of all){const row=el("article"),h=el("b"),p=el("p"),small=el("small"),tag=el("small");h.textContent=m.title;p.textContent=m.body;tag.textContent=types.find(x=>x[0]===m.kind)?.[1]??t("Legacy entry","سجل قديم");small.textContent=m.phase?t("PHASE "+String(m.phase).padStart(2,"0"),"المرحلة "+String(m.phase).padStart(2,"0")):new Date(m.at).toLocaleDateString(ar()?"ar-JO":"en-GB");row.append(h,p,tag,small);const sourceMatch=m.body.match(/(?:^|\n)Source: (https?:\/\/[^\s]+)/);if(sourceMatch){const link=el("a");link.href=sourceMatch[1];link.target="_blank";link.rel="noopener noreferrer";link.textContent=t("OPEN EVIDENCE ↗","افتح الدليل ↗");row.append(link);}out.append(row);}
      if(!all.length){const empty=el("p","systems-note");empty.textContent=t("No timeline entries match this filter.","لا توجد محطات تطابق هذا المرشح.");out.append(empty);}
    };
    add.addEventListener("click",()=>{if(!entry.value.trim()){status.textContent=t("Enter a milestone title first.","اكتب عنوان المحطة أولًا.");return;}if(!date.value){status.textContent=t("Choose a milestone date first.","اختر تاريخ المحطة أولًا.");return;}let safeSource="";if(source.value.trim()){try{const parsed=new URL(source.value.trim());if(parsed.protocol!=="https:"&&parsed.protocol!=="http:")throw new Error("Unsupported protocol");safeSource=parsed.href;}catch{status.textContent=t("Enter a valid HTTP or HTTPS evidence link.","أدخل رابط دليل صالحًا يبدأ بـ HTTP أو HTTPS.");return;}}const details=[evidence.value.trim()?"Evidence: "+evidence.value.trim():"",safeSource?"Source: "+safeSource:""].filter(Boolean);saveRecord("Timeline · "+kind.value+" · "+entry.value.trim().slice(0,120),details.join("\n")||t("User-entered milestone","محطة أدخلها المستخدم"),new Date(date.value+"T12:00:00").toISOString());entry.value="";evidence.value="";source.value="";draw();});
    range.addEventListener("input",draw);kindFilter.addEventListener("change",draw);host.append(range,kind,entry,date,evidence,source,add,kindFilter,note,out);draw();
  }
  function renderCanvas(host:HTMLElement){
    const canvas=el("canvas","systems-canvas"),ctx=canvas.getContext("2d"),label=el("input"),tools=el("div","systems-choice-row"),hint=el("p","systems-note"),from=el("select"),to=el("select");
    const canvasKey="senju-void-canvas-v1",connectionsKey="senju-void-canvas-connections-v1";canvas.width=900;canvas.height=480;canvas.setAttribute("role","img");canvas.setAttribute("aria-label",t("Interactive local idea canvas. Add labelled nodes and connect them in order or choose explicit links below.","لوحة أفكار محلية تفاعلية. أضف عقدًا معنونة واربطها بالتتابع أو اختر الروابط يدويًا أدناه."));
    label.placeholder=t("Label for next node","عنوان العقدة التالية");label.setAttribute("aria-label",label.placeholder);from.setAttribute("aria-label",t("Connection start node","عقدة بداية الاتصال"));to.setAttribute("aria-label",t("Connection end node","عقدة نهاية الاتصال"));
    let connections:Array<[number,number]>=[],connectMode=false,selectedNode:number|null=null;
    try{const stored=JSON.parse(localStorage.getItem(canvasKey)??"[]");if(Array.isArray(stored))points=stored.filter((p:any)=>Number.isFinite(p?.x)&&Number.isFinite(p?.y)&&typeof p?.label==="string").slice(0,100);}catch{points=[];}
    try{const stored=JSON.parse(localStorage.getItem(connectionsKey)??"[]");if(Array.isArray(stored))connections=stored.filter((pair:any)=>Array.isArray(pair)&&Number.isInteger(pair[0])&&Number.isInteger(pair[1])&&pair[0]>=0&&pair[1]>=0&&pair[0]<points.length&&pair[1]<points.length&&pair[0]!==pair[1]).map((pair:any)=>[pair[0],pair[1]] as [number,number]);}catch{connections=[];}
    if(!connections.length&&points.length>1)connections=points.slice(1).map((_,i)=>[i,i+1] as [number,number]);
    const refreshSelects=()=>{const a=from.value,b=to.value;from.replaceChildren();to.replaceChildren();for(const [i,p] of points.entries()){const x=el("option"),y=el("option");x.value=y.value=String(i);x.textContent=y.textContent=p.label;from.append(x);to.append(y);}if(points[a?Number(a):-1])from.value=a;if(points[b?Number(b):-1])to.value=b;if(!from.value&&points.length)from.value="0";if(!to.value&&points.length>1)to.value="1";};
    const draw=()=>{if(!ctx)return;ctx.clearRect(0,0,canvas.width,canvas.height);ctx.strokeStyle="rgba(190,190,205,.18)";for(let x=0;x<canvas.width;x+=40){ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,canvas.height);ctx.stroke();}for(let y=0;y<canvas.height;y+=40){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(canvas.width,y);ctx.stroke();}for(const [a,b] of connections){const p=points[a],q=points[b];if(!p||!q)continue;ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(q.x,q.y);ctx.strokeStyle="rgba(124,92,255,.7)";ctx.lineWidth=2;ctx.stroke();}points.forEach((p,i)=>{ctx.beginPath();ctx.arc(p.x,p.y,i===selectedNode?12:8,0,Math.PI*2);ctx.fillStyle=i===selectedNode?"#8f7cff":"#c7c7ce";ctx.fill();ctx.fillStyle="#ededf0";ctx.font="14px sans-serif";ctx.fillText(p.label,p.x+14,p.y+5);});};
    const persist=()=>{try{localStorage.setItem(canvasKey,JSON.stringify(points.slice(0,100)));localStorage.setItem(connectionsKey,JSON.stringify(connections));hint.textContent=t("Canvas and connections saved locally.","حُفظت اللوحة وروابطها محليًا.");}catch{hint.textContent=t("Could not save: browser storage is unavailable.","تعذر الحفظ: تخزين المتصفح غير متاح.");}};
    const addPoint=(x:number,y:number)=>{if(points.length>=100){hint.textContent=t("Canvas limit reached (100 nodes).","وصلت اللوحة إلى الحد الأقصى (100 عقدة).");return;}const index=points.length;points.push({x:Math.max(12,Math.min(888,x)),y:Math.max(18,Math.min(462,y)),label:label.value.trim().slice(0,60)||"Node "+(index+1)});if(index>0)connections.push([index-1,index]);refreshSelects();draw();persist();};
    const connectNodes=(a:number,b:number)=>{if(!Number.isInteger(a)||!Number.isInteger(b)||a<0||b<0||a>=points.length||b>=points.length||a===b){hint.textContent=t("Choose two different existing nodes.","اختر عقدتين موجودتين ومختلفتين.");return;}if(connections.some(pair=>(pair[0]===a&&pair[1]===b)||(pair[0]===b&&pair[1]===a))){hint.textContent=t("Those nodes are already connected.","هاتان العقدتان مرتبطتان بالفعل.");return;}connections.push([a,b]);draw();persist();};
    const connectSelected=button(t("CONNECT SELECTED NODES","اربط العقد المحددة"),()=>connectNodes(Number(from.value),Number(to.value)));
    const connect=button(t("CONNECT ON CANVAS","اربط من اللوحة"),()=>{connectMode=!connectMode;selectedNode=null;hint.textContent=connectMode?t("Select two nodes on the canvas to connect them.","اختر عقدتين على اللوحة لربطهما."):t("Canvas connection mode closed.","تم إغلاق وضع ربط العقد.");draw();});
    canvas.addEventListener("pointerdown",e=>{const r=canvas.getBoundingClientRect(),x=(e.clientX-r.left)*canvas.width/r.width,y=(e.clientY-r.top)*canvas.height/r.height;if(!connectMode){addPoint(x,y);return;}let nearest=-1,distance=30;points.forEach((p,i)=>{const d=Math.hypot(p.x-x,p.y-y);if(d<distance){nearest=i;distance=d;}});if(nearest<0){hint.textContent=t("Select a node marker, not empty canvas.","اختر علامة عقدة وليس مساحة فارغة.");return;}if(selectedNode===null){selectedNode=nearest;hint.textContent=t("Selected "+points[nearest].label+". Choose a second node.","تم اختيار "+points[nearest].label+". اختر عقدة ثانية.");draw();return;}const first=selectedNode;selectedNode=null;connectMode=false;connectNodes(first,nearest);});
    const add=button(t("ADD NODE","أضف عقدة"),()=>{const i=points.length;addPoint(90+(i%6)*140,90+(Math.floor(i/6)%3)*120);});
    const architecture=button(t("ADD GENERIC ARCHITECTURE TEMPLATE","أضف قالب بنية توضيحي"),()=>{if(points.length){hint.textContent=t("Use an empty canvas for the starter template, or export your current work first.","استخدم لوحة فارغة للقالب، أو صدّر عملك الحالي أولًا.");return;}points=[{x:100,y:240,label:t("Client (example)","العميل (مثال)")},{x:330,y:240,label:t("Application (example)","التطبيق (مثال)")},{x:560,y:140,label:t("Data store (example)","مخزن البيانات (مثال)")},{x:560,y:340,label:t("External service (example)","خدمة خارجية (مثال)")}];connections=[[0,1],[1,2],[1,3]];refreshSelects();draw();persist();hint.textContent=t("Illustrative scaffold only — replace every node and link with verified architecture details.","قالب توضيحي فقط — استبدل كل عقدة ورابط بتفاصيل بنية مؤكدة.");});
    const undo=button(t("UNDO LAST NODE","تراجع عن آخر عقدة"),()=>{if(points.length){points.pop();connections=connections.filter(([a,b])=>a<points.length&&b<points.length);selectedNode=null;connectMode=false;refreshSelects();draw();persist();}});
    const clear=button(t("CLEAR CANVAS","امسح اللوحة"),()=>{if(!confirm(t("Clear all canvas nodes and connections?","مسح جميع عقد اللوحة وروابطها؟")))return;points=[];connections=[];selectedNode=null;connectMode=false;refreshSelects();draw();persist();});
    refreshSelects();tools.append(add,architecture,undo,clear,connect,from,to,connectSelected);host.append(label,canvas,tools,hint);draw();
  }
  function renderArchive(host:HTMLElement){const input=el("input"),items=el("div","systems-archive-list"),disclaimer=el("p","systems-note"),file=el("input");input.placeholder=t("Search local saved work…","ابحث في المحفوظات المحلية…");input.setAttribute("aria-label",input.placeholder);disclaimer.textContent=t("Local browser storage is not encrypted. Up to 80 entries are kept; export a copy before clearing site data.","تخزين المتصفح المحلي غير مشفّر. يُحتفظ بما يصل إلى 80 سجلًا؛ صدّر نسخة قبل مسح بيانات الموقع.");file.type="file";file.accept="application/json,.json";file.hidden=true;file.setAttribute("aria-label",t("Choose a VOID archive backup JSON file","اختر ملف نسخة VOID الاحتياطية"));const draw=()=>{items.replaceChildren();const all=read(),q=input.value.toLowerCase(),found=all.map((r,i)=>({r,i})).filter(x=>(x.r.title+" "+x.r.body).toLowerCase().includes(q));for(const item of found){const article=el("article"),h=el("strong"),p=el("p"),time=el("small"),edit=button(t("EDIT","تعديل"),()=>{const title=prompt(t("Edit note title","تعديل عنوان الملاحظة"),item.r.title);if(!title?.trim())return;const body=prompt(t("Edit note text","تعديل نص الملاحظة"),item.r.body);if(body===null)return;const next=read();if(!next[item.i])return;next[item.i]={title:title.trim().slice(0,120),body:body.slice(0,5000),at:next[item.i].at};if(!write(next)){status.textContent=t("Could not update this local record.","تعذر تحديث هذا السجل المحلي.");return;}draw();}),remove=button(t("DELETE","حذف"),()=>{if(!confirm(t("Delete this local record?","هل تريد حذف هذا السجل المحلي؟")))return;const next=read();next.splice(item.i,1);write(next);draw();});h.textContent=item.r.title;p.textContent=item.r.body;time.textContent=new Date(item.r.at).toLocaleString(ar()?"ar-JO":"en-GB");article.append(h,time,p,edit,remove);items.append(article);}if(!found.length){const p=el("p");p.textContent=t("No matching local records.","لا توجد سجلات محلية مطابقة.");items.append(p);}};input.addEventListener("input",draw);file.addEventListener("change",async()=>{
  const picked=file.files?.[0];if(!picked)return;
  try{
    const parsed=JSON.parse(await picked.text()),isFullBackup=!!parsed&&!Array.isArray(parsed)&&parsed.version===2,raw=Array.isArray(parsed)?parsed:parsed.records;
    if(!Array.isArray(raw))throw new Error(t("Missing records array","ملف النسخة الاحتياطية لا يحتوي على قائمة سجلات"));
    const valid=raw.filter((r:any)=>r&&typeof r.title==="string"&&typeof r.body==="string"&&typeof r.at==="string"&&!Number.isNaN(Date.parse(r.at))).slice(0,80).map((r:any)=>({title:r.title.slice(0,120),body:r.body.slice(0,5000),at:r.at}));
    if(!valid.length&&!isFullBackup)throw new Error(t("No valid records found","لم يتم العثور على سجلات صالحة"));
    let nodes:Array<{x:number;y:number;label:string}>|null=null,connections:Array<[number,number]>|null=null,preferences:{theme:string;experiencePreset:string;workspaceLayout:string}|null=null;
    if(isFullBackup){
      if(!Array.isArray(parsed.canvas?.nodes)||!Array.isArray(parsed.canvas?.connections))throw new Error(t("The full backup has invalid canvas data.","بيانات اللوحة في النسخة الاحتياطية غير صالحة."));
      nodes=parsed.canvas.nodes.filter((p:any)=>Number.isFinite(p?.x)&&Number.isFinite(p?.y)&&typeof p?.label==="string").slice(0,100).map((p:any)=>({x:Math.max(12,Math.min(888,p.x)),y:Math.max(18,Math.min(462,p.y)),label:p.label.slice(0,60)}));
      const seen=new Set<string>();
      connections=parsed.canvas.connections.filter((pair:any)=>Array.isArray(pair)&&Number.isInteger(pair[0])&&Number.isInteger(pair[1])&&pair[0]>=0&&pair[1]>=0&&pair[0]<nodes!.length&&pair[1]<nodes!.length&&pair[0]!==pair[1]).map((pair:any)=>[pair[0],pair[1]] as [number,number]).filter((pair:[number,number])=>{const key=[pair[0],pair[1]].sort((x,y)=>x-y).join(":");if(seen.has(key))return false;seen.add(key);return true;});
      const pref=parsed.preferences??{},themes=["void","inferno","eclipse"],presets=["void","inferno","eclipse","focus"],layouts=["compact","focused","expanded"];
      if(!themes.includes(pref.theme)||!presets.includes(pref.experiencePreset)||!layouts.includes(pref.workspaceLayout))throw new Error(t("The full backup has invalid workspace preferences.","تفضيلات مساحة العمل في النسخة الاحتياطية غير صالحة."));
      preferences={theme:pref.theme,experiencePreset:pref.experiencePreset,workspaceLayout:pref.workspaceLayout};
    }
    const description=isFullBackup?t(" records, canvas and preferences"," سجلًا واللوحة والتفضيلات"):t(" records"," سجلًا");
    if(!confirm(t("Replace current local data with "+valid.length+description+"? Export your current data first if you want to keep it.","استبدال البيانات المحلية الحالية بـ "+valid.length+description+"؟ صدّر بياناتك الحالية أولًا إذا أردت الاحتفاظ بها.")))return;
    if(!write(valid))throw new Error(t("Browser storage is unavailable or full","تخزين المتصفح غير متاح أو ممتلئ"));
    let extrasRestored=true;
    if(isFullBackup&&nodes&&connections&&preferences){
      try{
        localStorage.setItem("senju-void-canvas-v1",JSON.stringify(nodes));
        localStorage.setItem("senju-void-canvas-connections-v1",JSON.stringify(connections));
        localStorage.setItem("senju-theme",preferences.theme);
        localStorage.setItem("senju-preset-choice",preferences.experiencePreset);
        localStorage.setItem("senju-workspace-layout",preferences.workspaceLayout);
        points=nodes;
        document.documentElement.dataset.theme=preferences.theme;
        document.documentElement.dataset.preset=preferences.experiencePreset==="focus"?"focus":"default";
        document.documentElement.dataset.workspaceLayout=preferences.workspaceLayout;
      }catch{extrasRestored=false;}
    }
    status.textContent=extrasRestored?t("Restored "+valid.length+description+" from backup.","تمت استعادة "+valid.length+description+" من النسخة الاحتياطية."):t("Archive records restored, but some canvas or preference data could not be saved.","تمت استعادة الأرشيف، لكن تعذر حفظ بعض بيانات اللوحة أو التفضيلات.");
    draw();
  }catch(error){status.textContent=error instanceof Error?error.message:t("Could not restore this backup.","تعذرت استعادة هذه النسخة الاحتياطية.");}
  finally{file.value="";}
});host.append(input,items,button(t("SAVE A NEW NOTE","احفظ ملاحظة جديدة"),()=>{const title=prompt(t("Note title","عنوان الملاحظة"));if(!title?.trim())return;const body=prompt(t("Note text","نص الملاحظة"))??"";saveRecord(title.trim().slice(0,120),body.slice(0,5000));draw();}),button(t("IMPORT BACKUP","استيراد نسخة احتياطية"),()=>file.click()),button(t("EXPORT ARCHIVE","تصدير الأرشيف"),()=>{const blob=new Blob([JSON.stringify({version:1,exportedAt:new Date().toISOString(),records:read()},null,2)],{type:"application/json"}),url=URL.createObjectURL(blob),a=el("a");a.href=url;a.download="senju-void-archive.json";a.click();URL.revokeObjectURL(url);}),file,disclaimer);draw();}function renderChallenge(host:HTMLElement){
    if(active.name==="Hidden Intelligence Protocol"){
      const heading=el("h4"),copy=el("p"),list=el("ul");heading.textContent=t("Documented hidden interactions","التفاعلات المخفية الموثقة");
      const hints=[t("Ctrl / Cmd + K opens the command palette.","Ctrl / Cmd + K يفتح لوحة الأوامر."),t("Ctrl / Cmd + Shift + O opens the Ω Systems Hub.","Ctrl / Cmd + Shift + O يفتح مركز أنظمة Ω."),t("The terminal button opens a demo command interface; it does not execute shell commands.","زر الطرفية يفتح واجهة أوامر تجريبية ولا ينفذ أوامر النظام."),t("Reduced-motion preferences are respected by the page and the VOID hub.","تحترم الصفحة ومركز VOID إعداد تقليل الحركة.")];
      for(const hint of hints){const li=el("li");li.textContent=hint;list.append(li);}host.append(heading,list,button(t("OPEN DEMO TERMINAL","افتح الطرفية التجريبية"),()=>{dialog.close();document.querySelector<HTMLButtonElement>("#terminal-launch")?.click();}));return;
    }
    const q=el("p"),input=el("input"),result=el("p","systems-note"),progress=el("p","systems-note"),check=button(t("CHECK ANSWER","تحقق من الإجابة"),()=>evaluate());
    const challenges=[{q:t("A system has 4 independent modules. How many unique undirected connections can every pair form?","يتكوّن نظام من 4 وحدات مستقلة. كم اتصالًا غير موجّه يمكن تكوينه بين كل زوج؟"),a:6,why:t("4 × 3 ÷ 2 = 6.","4 × 3 ÷ 2 = 6.")},{q:t("A project uses 3 documented technologies. A second uses 4. Two technologies overlap. How many distinct technologies appear across both?","يستخدم مشروع 3 تقنيات موثقة، ويستخدم آخر 4 تقنيات، مع تقنيتين مشتركتين. كم تقنية مختلفة لديهما معًا؟"),a:5,why:t("3 + 4 − 2 = 5.","3 + 4 − 2 = 5.")},{q:t("A timeline has 8 dated events. You group them into pairs without reusing an event. How many complete pairs?","يحتوي خط زمني على 8 أحداث مؤرخة. إذا جمعتها في أزواج دون تكرار أي حدث، فكم زوجًا كاملًا ستحصل عليه؟"),a:4,why:t("8 ÷ 2 = 4.","8 ÷ 2 = 4.")}];
    let index=0,solved=0;const solvedIndexes=new Set<number>();const draw=()=>{q.textContent=challenges[index].q;input.value="";input.setAttribute("aria-label",t("Your numeric answer","إجابتك الرقمية"));progress.textContent=t("Challenge "+(index+1)+" of "+challenges.length+" · solved "+solved,"التحدي "+(index+1)+" من "+challenges.length+" · تم حل "+solved);result.textContent="";};
    function evaluate(){const value=Number(input.value);if(input.value.trim()===""||!Number.isFinite(value)){result.textContent=t("Enter a number to check.","أدخل رقمًا للتحقق.");return;}if(value===challenges[index].a){if(solvedIndexes.has(index)){result.textContent=t("Already counted. Move to the next challenge.","تم احتساب هذا التحدي مسبقًا. انتقل إلى التالي.");}else{solvedIndexes.add(index);solved++;result.textContent=t("Correct. "+challenges[index].why,"صحيح. "+challenges[index].why);}}else result.textContent=t("Not quite. Re-check the relationship and try again.","ليس تمامًا. راجع العلاقة وحاول مرة أخرى.");progress.textContent=t("Challenge "+(index+1)+" of "+challenges.length+" · solved "+solved,"التحدي "+(index+1)+" من "+challenges.length+" · تم حل "+solved);}
    const next=button(t("NEXT CHALLENGE","التحدي التالي"),()=>{index=(index+1)%challenges.length;draw();});input.type="number";input.inputMode="numeric";input.addEventListener("keydown",e=>{if(e.key==="Enter"){e.preventDefault();evaluate();}});host.append(q,input,check,next,progress,result);draw();
  }
  function renderMatrix(host:HTMLElement){
    const select=el("select"),out=el("div","systems-matrix"),filter=el("input");
    filter.type="search";filter.placeholder=t("Filter documented technologies…","تصفية التقنيات الموثقة…");filter.setAttribute("aria-label",filter.placeholder);
    for(const p of projects){const o=el("option");o.value=p.name;o.textContent=p.name;select.append(o);}
    const draw=()=>{out.replaceChildren();const p=projects.find(x=>x.name===select.value)!;const rows:[string,string][]=[[t("Project","المشروع"),p.name],[t("Category","الفئة"),p.kind],[t("Purpose","الهدف"),p.focus],[t("Status","الحالة"),p.status],[t("Technologies","التقنيات"),p.stack]];for(const [k,v] of rows){const row=el("div","systems-compare-row"),a=el("b"),b=el("span");a.textContent=k.toUpperCase();b.textContent=v;row.append(a,b);out.append(row);}const h=el("h4");h.textContent=t("Documented technology strands","التقنيات الموثقة");const ul=el("ul");p.stack.split(" · ").filter(x=>x.toLowerCase().includes(filter.value.toLowerCase())).forEach(x=>{const li=el("li");li.textContent=x;ul.append(li);});out.append(h,ul);};
    select.addEventListener("change",draw);filter.addEventListener("input",draw);host.append(select,filter,out);draw();
  }
  function renderPreset(host:HTMLElement){
    const intro=el("p"),choices=el("div","systems-choice-row"),current=el("p","systems-note"),key="senju-preset-choice";
    intro.textContent=t("Choose a deliberate workspace focus. This changes only local presentation.","اختر نمطًا مقصودًا لمساحة العمل. يغيّر ذلك العرض المحلي فقط.");
    const names=["VOID","INFERNO","ECLIPSE","FOCUS"];
    const apply=(name:string)=>{document.documentElement.dataset.theme=name==="FOCUS"?"void":name.toLowerCase();document.documentElement.dataset.preset=name==="FOCUS"?"focus":"default";try{localStorage.setItem(key,name.toLowerCase());}catch{}current.textContent=t("Active preset: ","النمط الحالي: ")+name;for(const b of Array.from(choices.querySelectorAll("button")))b.setAttribute("aria-pressed",String(b.textContent===name));};
    for(const name of names)choices.append(button(name,()=>apply(name)));
    const layoutHeading=el("h4"),layoutChoices=el("div","systems-choice-row"),layoutNote=el("p","systems-note"),layoutNames=["COMPACT","FOCUSED","EXPANDED"],layoutKey="senju-workspace-layout";
    layoutHeading.textContent=t("Workspace layout","تخطيط مساحة العمل");
    const applyLayout=(name:string)=>{document.documentElement.dataset.workspaceLayout=name.toLowerCase();try{localStorage.setItem(layoutKey,name.toLowerCase());}catch{}layoutNote.textContent=t("Active layout: ","التخطيط الحالي: ")+name;for(const b of Array.from(layoutChoices.querySelectorAll("button")))b.setAttribute("aria-pressed",String(b.textContent===name));};
    for(const name of layoutNames)layoutChoices.append(button(name,()=>applyLayout(name)));
    const reset=button(t("RESET PREFERENCES","إعادة ضبط التفضيلات"),()=>{document.documentElement.dataset.theme="void";document.documentElement.dataset.preset="default";document.documentElement.dataset.workspaceLayout="expanded";try{localStorage.removeItem(key);localStorage.removeItem(layoutKey);}catch{}current.textContent=t("Default presentation restored.","تمت استعادة العرض الافتراضي.");applyLayout("EXPANDED");});
    host.append(intro,choices,layoutHeading,layoutChoices,reset,current,layoutNote);
    let saved="";try{saved=localStorage.getItem(key)??"";}catch{}apply(names.includes(saved.toUpperCase())?saved.toUpperCase():"VOID");
    let savedLayout="expanded";try{savedLayout=localStorage.getItem(layoutKey)??"expanded";}catch{}applyLayout(layoutNames.includes(savedLayout.toUpperCase())?savedLayout.toUpperCase():"EXPANDED");
  }
  function renderExplore(host:HTMLElement){
    const intro=el("p"),grid=el("div","systems-project-grid"),search=el("input"),filter=el("select"),statusFilter=el("select"),count=el("p","systems-note"),statusSummary=el("div","systems-status-summary");
    intro.textContent=t("Explore documented project records. Search by name, purpose, technology or status. Status reflects the latest portfolio record, not live service health.","استكشف سجلات المشاريع الموثقة. ابحث بالاسم أو الهدف أو التقنية أو الحالة. تعكس الحالة آخر سجل في البورتفوليو وليست فحصًا مباشرًا للخدمات.");
    search.type="search";search.placeholder=t("Search projects and technologies…","ابحث في المشاريع والتقنيات…");search.setAttribute("aria-label",search.placeholder);
    const kinds=[...new Set(projects.map(p=>p.kind))],statuses=[...new Set(projects.map(p=>p.status))];
    filter.append(new Option(t("All project types","كل أنواع المشاريع"),""),...kinds.map(k=>new Option(k,k)));filter.setAttribute("aria-label",t("Filter by project type","تصفية حسب نوع المشروع"));
    statusFilter.append(new Option(t("All project statuses","كل حالات المشاريع"),""),...statuses.map(s=>new Option(s,s)));statusFilter.setAttribute("aria-label",t("Filter by documented project status","تصفية حسب حالة المشروع الموثقة"));
    const draw=()=>{const q=search.value.trim().toLowerCase(),found=projects.filter(p=>(!filter.value||p.kind===filter.value)&&(!statusFilter.value||p.status===statusFilter.value)&&(p.name+" "+p.kind+" "+p.stack+" "+p.status+" "+p.focus).toLowerCase().includes(q));grid.replaceChildren();for(const project of found){const card=el("article"),h=el("h4"),meta=el("small"),desc=el("p"),stack=el("p","systems-note"),actions=el("div","systems-choice-row"),link=el("a"),caseLink=el("a");h.textContent=project.name;meta.textContent=project.status;desc.textContent=project.focus;stack.textContent=project.stack;link.textContent=t("OPEN PROJECT ↗","افتح المشروع ↗");link.href=project.url;link.target="_blank";link.rel="noopener noreferrer";caseLink.textContent=t("VIEW CASE FILE","عرض ملف المشروع");caseLink.href="#case-"+project.caseId;actions.append(link,caseLink);card.append(h,meta,desc,stack,actions);grid.append(card);}count.textContent=t(found.length+" of "+projects.length+" documented projects","عرض "+found.length+" من "+projects.length+" مشاريع موثقة");if(!found.length){const p=el("p");p.textContent=t("No documented project matches this filter.","لا يوجد مشروع موثق يطابق هذا البحث.");grid.append(p);}};
    statusSummary.replaceChildren();for(const status of statuses){const item=el("span");item.textContent=status+" · "+projects.filter(p=>p.status===status).length;statusSummary.append(item);}
    search.addEventListener("input",draw);filter.addEventListener("change",draw);statusFilter.addEventListener("change",draw);host.append(intro,search,filter,statusFilter,count,statusSummary,grid);draw();
  }
  








function renderHolographicDisplay(host:HTMLElement){
  const projectSelect=el("select"),layerSelect=el("select"),card=el("article","systems-holo-card"),heading=el("h4"),eyebrow=el("small"),body=el("p"),facts=el("ul"),actions=el("div","systems-choice-row");
  for(const project of projects)projectSelect.append(new Option(project.name,project.name));
  for(const [value,label] of [["overview",t("Overview","نظرة عامة")],["technology",t("Technology layer","طبقة التقنيات")],["status",t("Status layer","طبقة الحالة")],["case",t("Case-file layer","طبقة ملف المشروع")]])layerSelect.append(new Option(label,value));
  projectSelect.setAttribute("aria-label",t("Choose a project","اختر مشروعًا"));layerSelect.setAttribute("aria-label",t("Choose a display layer","اختر طبقة العرض"));
  const draw=()=>{const project=projects.find(x=>x.name===projectSelect.value)??projects[0];card.dataset.layer=layerSelect.value;heading.textContent=project.name;eyebrow.textContent=project.kind.toUpperCase();facts.replaceChildren();actions.replaceChildren();if(layerSelect.value==="technology"){body.textContent=t("Documented technology stack","مجموعة التقنيات الموثقة");for(const item of project.stack.split(" · ")){const li=el("li");li.textContent=item;facts.append(li);}}else if(layerSelect.value==="status"){body.textContent=project.status;const li=el("li");li.textContent=t("Portfolio-recorded status; not a live uptime probe.","حالة مسجلة في البورتفوليو وليست فحص تشغيل مباشر.");facts.append(li);}else if(layerSelect.value==="case"){body.textContent=t("Open the documented case file or the project's public destination.","افتح ملف المشروع الموثق أو الوجهة العامة للمشروع.");const local=el("a"),external=el("a");local.href="#case-"+project.caseId;local.textContent=t("OPEN CASE FILE","افتح ملف المشروع");external.href=project.url;external.target="_blank";external.rel="noopener noreferrer";external.textContent=t("OPEN PROJECT ↗","افتح المشروع ↗");actions.append(local,external);}else{body.textContent=project.focus;for(const value of [project.kind,project.status,project.stack]){const li=el("li");li.textContent=value;facts.append(li);}}card.replaceChildren(eyebrow,heading,body,facts,actions);};
  projectSelect.addEventListener("change",draw);layerSelect.addEventListener("change",draw);host.append(projectSelect,layerSelect,card);draw();
}
function renderProceduralWorld(host:HTMLElement){
  const NS="http://www.w3.org/2000/svg",seed=el("input"),density=el("input"),generate=button(t("GENERATE WORLD","أنشئ العالم"),()=>draw()),summary=el("p","systems-note"),svg=document.createElementNS(NS,"svg") as SVGSVGElement,alternative=el("ol","systems-world-alt");
  seed.value="SENJU-VOID";seed.maxLength=48;seed.setAttribute("aria-label",t("Deterministic world seed","بذرة العالم الثابتة"));
  density.type="range";density.min="12";density.max="72";density.step="4";density.value="32";density.setAttribute("aria-label",t("World node density","كثافة عقد العالم"));
  svg.setAttribute("viewBox","0 0 800 480");svg.setAttribute("role","img");svg.setAttribute("class","systems-procedural-world");
  const draw=()=>{
    let state=2166136261;for(const char of seed.value||"VOID")state=Math.imul(state^char.charCodeAt(0),16777619)>>>0;
    const random=()=>{state=(Math.imul(state,1664525)+1013904223)>>>0;return state/4294967296;};
    const nodes=Array.from({length:Number(density.value)},()=>({x:24+random()*752,y:24+random()*432,r:1.5+random()*3}));
    svg.replaceChildren();const bg=document.createElementNS(NS,"rect");bg.setAttribute("width","800");bg.setAttribute("height","480");bg.setAttribute("class","world-background");svg.append(bg);
    const links:Array<[number,number]>=[];for(let i=1;i<nodes.length;i++){let nearest=0,distance=Infinity;for(let j=0;j<i;j++){const d=Math.hypot(nodes[i].x-nodes[j].x,nodes[i].y-nodes[j].y);if(d<distance){distance=d;nearest=j;}}links.push([i,nearest]);}
    for(const [a,b] of links){const line=document.createElementNS(NS,"line");line.setAttribute("x1",String(nodes[a].x));line.setAttribute("y1",String(nodes[a].y));line.setAttribute("x2",String(nodes[b].x));line.setAttribute("y2",String(nodes[b].y));line.setAttribute("class","world-connection");svg.append(line);}
    nodes.forEach((node,index)=>{const circle=document.createElementNS(NS,"circle");circle.setAttribute("cx",String(node.x));circle.setAttribute("cy",String(node.y));circle.setAttribute("r",String(node.r));circle.setAttribute("class","world-node-dot");svg.append(circle);});
    alternative.replaceChildren();nodes.slice(0,18).forEach((node,index)=>{const li=el("li");li.textContent=t("Node "+(index+1)+" at "+Math.round(node.x)+", "+Math.round(node.y),"العقدة "+(index+1)+" عند "+Math.round(node.x)+"، "+Math.round(node.y));alternative.append(li);});
    summary.textContent=t("Seed: "+(seed.value||"VOID")+" · "+nodes.length+" nodes · "+links.length+" nearest-neighbour links. Regenerating with the same seed and density reproduces the same field.","البذرة: "+(seed.value||"VOID")+" · "+nodes.length+" عقد · "+links.length+" رابطًا لأقرب جار. إعادة التوليد بالبذرة والكثافة نفسيهما تنتج الشكل نفسه.");
    svg.setAttribute("aria-label",summary.textContent);
  };
  generate.addEventListener("click",draw);density.addEventListener("change",draw);seed.addEventListener("keydown",event=>{if(event.key==="Enter")draw();});
  const note=el("p","systems-note");note.textContent=t("A deterministic decorative field generated locally from your seed. It is not a map of real infrastructure or project dependencies.","حقل بصري زخرفي ثابت يُنشأ محليًا من البذرة التي تختارها. ليس خريطة لبنية حقيقية أو لاعتماديات المشاريع.");
  host.append(seed,density,generate,summary,svg,note,alternative);draw();
}

function renderMemoryTimeline(host:HTMLElement){
  const search=el("input"),order=el("select"),list=el("div","systems-memory-timeline"),count=el("p","systems-note"),note=el("p","systems-note");
  search.type="search";search.placeholder=t("Search saved memories and records…","ابحث في الذكريات والسجلات المحفوظة…");search.setAttribute("aria-label",search.placeholder);
  order.append(new Option(t("Newest first","الأحدث أولًا"),"newest"),new Option(t("Oldest first","الأقدم أولًا"),"oldest"));order.setAttribute("aria-label",t("Memory timeline order","ترتيب الخط الزمني للذاكرة"));
  note.textContent=t("This timeline reconstructs only the timestamps and text you saved in this browser. It does not infer missing events or personal history.","يعيد هذا الخط الزمني ترتيب التواريخ والنصوص التي حفظتها في هذا المتصفح فقط، ولا يستنتج أحداثًا أو تاريخًا شخصيًا غير موجود.");
  const draw=()=>{const q=search.value.trim().toLowerCase(),rows=read().map((record,index)=>({...record,index})).filter(x=>(x.title+" "+x.body).toLowerCase().includes(q));rows.sort((a,b)=>order.value==="oldest"?Date.parse(a.at)-Date.parse(b.at):Date.parse(b.at)-Date.parse(a.at));list.replaceChildren();count.textContent=t(rows.length+" saved records","عدد السجلات المحفوظة: "+rows.length);for(const record of rows){const card=el("article"),h=el("h4"),body=el("p"),time=el("small"),open=button(t("OPEN LOCAL ARCHIVE","افتح الأرشيف المحلي"),()=>{const archive=systems.find(x=>x.name==="The Infinite Archive");if(archive){active=archive;renderList();renderDetail();}});h.textContent=record.title;body.textContent=record.body;time.textContent=new Date(record.at).toLocaleString(ar()?"ar-JO":"en-GB");card.append(h,time,body,open);list.append(card);}if(!rows.length){const empty=el("p");empty.textContent=t("No saved records match this search.","لا توجد سجلات محفوظة تطابق هذا البحث.");list.append(empty);}};
  search.addEventListener("input",draw);order.addEventListener("change",draw);host.append(search,order,count,note,list);draw();
}

function renderContextWorkspace(host:HTMLElement){
  const key="senju-context-mode",select=el("select"),description=el("p","systems-note"),sections=el("div","systems-context-sections");
  const modes=[
    {id:"overview",label:t("Overview","نظرة عامة"),copy:t("Keep the full portfolio presentation unchanged.","اعرض البورتفوليو كاملًا دون تغيير."),targets:["home","identity","work","capabilities","stack","constellation","build-log","contact"]},
    {id:"identity",label:t("Identity focus","تركيز الهوية"),copy:t("Emphasize identity, manifesto and profile sections.","أبرز أقسام الهوية والبيان والملف الشخصي."),targets:["identity","personal-manifesto","identity-card"]},
    {id:"projects",label:t("Project focus","تركيز المشاريع"),copy:t("Emphasize selected work, case files and project connections.","أبرز الأعمال وملفات المشاريع وروابطها."),targets:["work","case-studies","constellation","build-log"]},
    {id:"reading",label:t("Reading focus","تركيز القراءة"),copy:t("Use a calmer, narrower reading presentation with less ambient decoration.","استخدم عرضًا أهدأ وأضيق للقراءة مع تقليل الزخرفة المحيطة."),targets:["identity","capabilities","build-log"]},
    {id:"focus",label:t("Quiet focus","تركيز هادئ"),copy:t("Reduce decorative atmosphere while keeping the same content and navigation.","قلّل الزخارف البصرية مع إبقاء المحتوى والتنقل كما هما."),targets:["home","work","contact"]}
  ];
  for(const mode of modes)select.append(new Option(mode.label,mode.id));
  select.setAttribute("aria-label",t("Choose a user-controlled context","اختر سياق العرض"));
  const draw=()=>{const mode=modes.find(x=>x.id===select.value)??modes[0];document.documentElement.dataset.contextMode=mode.id;description.textContent=mode.copy;sections.replaceChildren();for(const id of mode.targets){const target=document.getElementById(id);if(!target)continue;const item=el("button","systems-action");item.type="button";item.textContent=target.querySelector("h1,h2,h3")?.textContent?.trim()||id;item.addEventListener("click",()=>{dialog.close();target.scrollIntoView({behavior:reduced?"auto":"smooth",block:"start"});});sections.append(item);}try{localStorage.setItem(key,mode.id);}catch{status.textContent=t("Context applies for this session; local storage is unavailable.","تم تطبيق السياق لهذه الجلسة؛ التخزين المحلي غير متاح.");}};
  let saved="overview";try{saved=localStorage.getItem(key)??"overview";}catch{}select.value=modes.some(x=>x.id===saved)?saved:"overview";
  select.addEventListener("change",draw);host.append(select,description,sections);draw();
}

function renderImpactLog(host:HTMLElement){
  const project=el("select"),audience=el("input"),need=el("textarea"),outcome=el("textarea"),evidence=el("input"),date=el("input"),list=el("div","systems-decision-list");
  for(const p of projects)project.append(new Option(p.name,p.name));project.setAttribute("aria-label",t("Project","المشروع"));
  audience.placeholder=t("Who benefits? (your documented audience)","من المستفيد؟ (الجمهور الذي توثقه)");audience.setAttribute("aria-label",audience.placeholder);audience.maxLength=120;
  need.placeholder=t("Need or problem addressed","الحاجة أو المشكلة التي يعالجها المشروع");need.setAttribute("aria-label",need.placeholder);need.maxLength=1000;need.rows=3;
  outcome.placeholder=t("Observed outcome (describe only what you can support)","النتيجة الملحوظة (اكتب ما تستطيع إثباته فقط)");outcome.setAttribute("aria-label",outcome.placeholder);outcome.maxLength=1000;outcome.rows=3;
  evidence.type="url";evidence.placeholder=t("Evidence URL (optional, HTTP/HTTPS)","رابط الدليل (اختياري، HTTP/HTTPS)");evidence.setAttribute("aria-label",evidence.placeholder);evidence.maxLength=500;
  date.type="date";date.setAttribute("aria-label",t("Evidence date","تاريخ الدليل"));const now=new Date();date.value=[now.getFullYear(),String(now.getMonth()+1).padStart(2,"0"),String(now.getDate()).padStart(2,"0")].join("-");
  const note=el("p","systems-note");note.textContent=t("Only user-entered outcomes are shown. This workspace does not invent audience sizes, reach, impact scores or metrics.","تُعرض النتائج التي تدخلها بنفسك فقط. لا تنشئ هذه المساحة أحجام جمهور أو مدى وصول أو درجات تأثير أو مقاييس من تلقاء نفسها.");
  const draw=()=>{list.replaceChildren();const rows=read().filter(r=>r.title.startsWith("Impact · "));for(const item of rows){const card=el("article"),h=el("h4"),body=el("p"),small=el("small");h.textContent=item.title.slice(9);body.textContent=item.body;small.textContent=new Date(item.at).toLocaleDateString(ar()?"ar-JO":"en-GB");card.append(h,body,small);list.append(card);}if(!rows.length){const empty=el("p","systems-note");empty.textContent=t("No impact evidence recorded yet.","لا توجد أدلة تأثير مسجلة بعد.");list.append(empty);}};
  const save=button(t("SAVE IMPACT RECORD","احفظ سجل الأثر"),()=>{if(!audience.value.trim()||!need.value.trim()||!outcome.value.trim()||!date.value){status.textContent=t("Project, audience, need, outcome and date are required.","المشروع والجمهور والحاجة والنتيجة والتاريخ مطلوبة.");return;}let source="";if(evidence.value.trim()){try{const u=new URL(evidence.value.trim());if(!["http:","https:"].includes(u.protocol))throw new Error();source=u.href;}catch{status.textContent=t("Evidence must be a valid HTTP or HTTPS URL.","يجب أن يكون رابط الدليل صالحًا ويبدأ بـ HTTP أو HTTPS.");return;}}const body=["Audience: "+audience.value.trim(),"Need: "+need.value.trim(),"Outcome: "+outcome.value.trim(),source?"Evidence: "+source:""].filter(Boolean).join("\n");saveRecord("Impact · "+project.value+" · "+date.value,body,new Date(date.value+"T12:00:00").toISOString());audience.value="";need.value="";outcome.value="";evidence.value="";draw();});
  host.append(project,audience,need,outcome,evidence,date,save,note,list);draw();
}

function renderDecisionJournal(host:HTMLElement){
  const title=el("input"),project=el("select"),date=el("input"),context=el("textarea"),tradeoff=el("textarea"),outcome=el("textarea"),save=button(t("SAVE DECISION","احفظ القرار"),()=>{if(!title.value.trim()||!context.value.trim()){status.textContent=t("A decision title and context are required.","عنوان القرار وسياقه مطلوبان.");return;}if(!date.value){status.textContent=t("Choose the decision date.","اختر تاريخ القرار.");return;}const body=["Project: "+project.value,"Context: "+context.value.trim(),"Trade-off: "+(tradeoff.value.trim()||t("Not recorded","لم يُسجل")),"Outcome: "+(outcome.value.trim()||t("Not recorded yet","لم يُسجل بعد"))].join("\n");saveRecord("Decision · "+title.value.trim().slice(0,120),body,new Date(date.value+"T12:00:00").toISOString());title.value="";context.value="";tradeoff.value="";outcome.value="";draw();});
  title.placeholder=t("Decision title","عنوان القرار");title.setAttribute("aria-label",title.placeholder);title.maxLength=120;
  for(const p of projects)project.append(new Option(p.name,p.name));project.setAttribute("aria-label",t("Related project","المشروع المرتبط"));
  date.type="date";date.setAttribute("aria-label",t("Decision date","تاريخ القرار"));const today=new Date();date.value=[today.getFullYear(),String(today.getMonth()+1).padStart(2,"0"),String(today.getDate()).padStart(2,"0")].join("-");
  for(const [field,placeholder] of [[context,t("Context and constraints","السياق والقيود")],[tradeoff,t("Trade-offs considered (optional)","التنازلات التي دُرست (اختياري)")],[outcome,t("Outcome or follow-up (optional)","النتيجة أو المتابعة (اختياري)")]] as Array<[HTMLTextAreaElement,string]>){field.placeholder=placeholder;field.setAttribute("aria-label",placeholder);field.maxLength=1200;field.rows=3;}
  const list=el("div","systems-decision-list"),draw=()=>{list.replaceChildren();const records=read().filter(r=>r.title.startsWith("Decision · "));for(const item of records){const card=el("article"),h=el("h4"),p=el("p"),small=el("small");h.textContent=item.title.slice(11);p.textContent=item.body;small.textContent=new Date(item.at).toLocaleDateString(ar()?"ar-JO":"en-GB");card.append(h,p,small);list.append(card);}if(!records.length){const empty=el("p","systems-note");empty.textContent=t("No decisions recorded yet.","لا توجد قرارات مسجلة بعد.");list.append(empty);}};
  const note=el("p","systems-note");note.textContent=t("This is a user-authored engineering journal. It does not infer correctness or measure project quality.","هذه يوميات هندسية يكتبها المستخدم. لا تستنتج صحة القرار ولا تقيس جودة المشروع.");
  host.append(title,project,date,context,tradeoff,outcome,save,note,list);draw();
}

function renderCommandDeck(host:HTMLElement){
  const actions=[
    {label:t("Open command palette","افتح لوحة الأوامر"),detail:t("Search sections, projects and actions.","ابحث في الأقسام والمشاريع والإجراءات."),run:()=>{dialog.close();document.dispatchEvent(new KeyboardEvent("keydown",{key:"k",ctrlKey:true,bubbles:true}));}},
    {label:t("Open interactive terminal","افتح الطرفية التفاعلية"),detail:t("Launch the documented local command demo.","افتح تجربة الأوامر المحلية الموثقة."),run:()=>{dialog.close();document.querySelector<HTMLButtonElement>("#terminal-launch")?.click();}},
    {label:t("Switch language","غيّر اللغة"),detail:t("Toggle the existing Arabic / English interface.","بدّل الواجهة بين العربية والإنجليزية."),run:()=>{dialog.close();document.querySelector<HTMLButtonElement>("#lang-toggle")?.click();}},
    {label:t("Open project constellation","افتح كوكبة المشاريع"),detail:t("Jump to the project relationship section.","انتقل إلى قسم روابط المشاريع."),run:()=>jump("constellation")},
    {label:t("Open GitHub intelligence","افتح ذكاء GitHub"),detail:t("Inspect the existing public repository explorer.","افحص مستكشف المستودعات العامة الموجود."),run:()=>jump("github-intelligence")},
    {label:t("Open local time capsule","افتح الكبسولة الزمنية"),detail:t("Go to locally stored future notes.","انتقل إلى الملاحظات المستقبلية المخزنة محليًا."),run:()=>jump("time-capsule")},
    {label:t("Open contact section","افتح قسم التواصل"),detail:t("Navigate to the existing contact options.","انتقل إلى خيارات التواصل الموجودة."),run:()=>jump("contact")}
  ];
  const search=el("input"),list=el("div","systems-command-list"),count=el("p","systems-note");
  search.type="search";search.placeholder=t("Filter quick actions…","تصفية الإجراءات السريعة…");search.setAttribute("aria-label",search.placeholder);
  const jump=(id:string)=>{dialog.close();document.getElementById(id)?.scrollIntoView({behavior:reduced?"auto":"smooth",block:"start"});};
  const draw=()=>{const q=search.value.trim().toLowerCase(),found=actions.filter(a=>(a.label+" "+a.detail).toLowerCase().includes(q));list.replaceChildren();for(const action of found){const card=el("article","systems-command-item"),h=el("h4"),p=el("p"),run=button(t("EXECUTE ↗","تنفيذ ↗"),action.run);h.textContent=action.label;p.textContent=action.detail;card.append(h,p,run);list.append(card);}count.textContent=t(found.length+" available actions","عدد الإجراءات المتاحة: "+found.length);if(!found.length){const empty=el("p");empty.textContent=t("No matching action.","لا يوجد إجراء مطابق.");list.append(empty);}};
  search.addEventListener("input",draw);host.append(search,count,list);draw();
}

function renderDiscoveryTour(host:HTMLElement){
  const stops=[
    {id:"identity",title:t("Identity / the signal","الهوية / الإشارة"),body:t("Begin with the personal identity, manifesto and the ideas behind this space.","ابدأ بالهوية الشخصية والبيان والأفكار التي تقف خلف هذه المساحة.")},
    {id:"work",title:t("Selected work / the builds","الأعمال / المشاريع"),body:t("Explore the documented projects and their case files.","استكشف المشاريع الموثقة وملفاتها التفصيلية.")},
    {id:"capabilities",title:t("Capabilities / the craft","القدرات / المهارات"),body:t("Review the documented capabilities and evidence without inferred proficiency scores.","راجع القدرات والأدلة الموثقة دون درجات مهارة مستنتجة.")},
    {id:"stack",title:t("Technology / the tools","التقنيات / الأدوات"),body:t("See the technologies recorded across the portfolio.","اطّلع على التقنيات المسجلة في البورتفوليو.")},
    {id:"constellation",title:t("Constellation / connections","الكوكبة / الروابط"),body:t("Explore the relationships between the featured projects.","استكشف الروابط بين المشاريع المعروضة.")},
    {id:"build-log",title:t("Build log / the evolution","سجل البناء / التطور"),body:t("Follow the documented decisions and changes over time.","تابع القرارات والتغييرات الموثقة عبر الزمن.")},
    {id:"contact",title:t("Contact / the signal out","التواصل / الإشارة للخارج"),body:t("Reach the contact section when you are ready.","انتقل إلى قسم التواصل عندما تكون مستعدًا.")}
  ];
  let index=0;
  const count=el("p","systems-note"),title=el("h4"),body=el("p"),actions=el("div","systems-choice-row"),back=button(t("BACK","السابق"),()=>{index=Math.max(0,index-1);draw();}),next=button(t("NEXT","التالي"),()=>{if(index===stops.length-1){host.replaceChildren();const done=el("p","systems-note");done.textContent=t("Tour complete. Explore the portfolio at your own pace.","اكتملت الجولة. استكشف البورتفوليو بالوتيرة التي تناسبك.");host.append(done);return;}index++;draw();}),open=button(t("OPEN THIS SECTION","افتح هذا القسم"),()=>{const target=document.getElementById(stops[index].id);dialog.close();target?.scrollIntoView({behavior:reduced?"auto":"smooth",block:"start"});}),cancel=button(t("CANCEL TOUR","إلغاء الجولة"),()=>{host.replaceChildren();const note=el("p","systems-note");note.textContent=t("Tour cancelled. Your saved data was not changed.","تم إلغاء الجولة. لم تتغير بياناتك المحفوظة.");host.append(note);});
  const draw=()=>{const stop=stops[index];count.textContent=t("DISCOVERY "+(index+1)+" / "+stops.length,"الاكتشاف "+(index+1)+" / "+stops.length);title.textContent=stop.title;body.textContent=stop.body;back.disabled=index===0;next.disabled=false;next.textContent=index===stops.length-1?t("FINISH","إنهاء"):t("NEXT","التالي");};
  back.setAttribute("aria-label",t("Previous discovery step","خطوة الاكتشاف السابقة"));next.setAttribute("aria-label",t("Next discovery step","خطوة الاكتشاف التالية"));
  actions.append(back,next,open,cancel);host.append(count,title,body,actions);draw();
}

function renderNavigationPath(host:HTMLElement){
  const key="senju-void-navigation-path-v1";
  const destinations=[["identity",t("Identity","الهوية")],["work",t("Selected work","الأعمال")],["capabilities",t("Capabilities","المهارات")],["stack",t("Technology stack","التقنيات")],["status",t("Live status","الحالة")],["case-studies",t("Case studies","دراسات المشاريع")],["constellation",t("Project constellation","كوكبة المشاريع")],["build-log",t("Build log","سجل البناء")],["contact",t("Contact","التواصل")]];
  const select=el("select"),list=el("ol","systems-route-list"),actions=el("div","systems-choice-row"),add=button(t("ADD STOP","أضف محطة"),()=>{const item=destinations.find(x=>x[0]===select.value);if(!item||route.some(x=>x.id===item[0]))return;route.push({id:item[0],label:item[1]});save();draw();}),start=button(t("START ROUTE","ابدأ المسار"),()=>{if(!route.length){status.textContent=t("Add at least one stop first.","أضف محطة واحدة على الأقل أولًا.");return;}const target=document.getElementById(route[0].id);dialog.close();target?.scrollIntoView({behavior:reduced?"auto":"smooth",block:"start"});});
  select.setAttribute("aria-label",t("Choose a portfolio destination","اختر وجهة في البورتفوليو"));
  for(const [id,label] of destinations)select.append(new Option(label,id));
  let route:Array<{id:string;label:string}>=[];
  try{const raw=JSON.parse(localStorage.getItem(key)??"[]");if(Array.isArray(raw)){const seen=new Set<string>();route=raw.filter((x:any)=>x&&destinations.some(d=>d[0]===x.id)&&!seen.has(x.id)&&seen.add(x.id)).slice(0,9).map((x:any)=>({id:x.id,label:destinations.find(d=>d[0]===x.id)![1]}));}}catch{route=[];}
  const save=()=>{try{localStorage.setItem(key,JSON.stringify(route));status.textContent=t("Route saved locally.","تم حفظ المسار محليًا.");}catch{status.textContent=t("Local storage is unavailable.","التخزين المحلي غير متاح.");}};
  const draw=()=>{
    list.replaceChildren();
    route.forEach((stop,index)=>{
      const row=el("li"),label=el("span"),controls=el("div","systems-choice-row"),up=button("↑",()=>{if(index===0)return;[route[index-1],route[index]]=[route[index],route[index-1]];save();draw();}),down=button("↓",()=>{if(index===route.length-1)return;[route[index+1],route[index]]=[route[index],route[index+1]];save();draw();}),remove=button(t("REMOVE","حذف"),()=>{route.splice(index,1);save();draw();}),open=button(t("OPEN","افتح"),()=>{const target=document.getElementById(stop.id);dialog.close();target?.scrollIntoView({behavior:reduced?"auto":"smooth",block:"start"});});
      label.textContent=stop.label;up.setAttribute("aria-label",t("Move "+stop.label+" up","انقل "+stop.label+" للأعلى"));down.setAttribute("aria-label",t("Move "+stop.label+" down","انقل "+stop.label+" للأسفل"));remove.setAttribute("aria-label",t("Remove "+stop.label,"احذف "+stop.label));open.setAttribute("aria-label",t("Open "+stop.label,"افتح "+stop.label));up.disabled=index===0;down.disabled=index===route.length-1;controls.append(up,down,remove,open);row.append(label,controls);list.append(row);
    });
    if(!route.length){const empty=el("li");empty.textContent=t("Your route is empty. Add portfolio destinations to build a personal path.","مسارك فارغ. أضف وجهات من البورتفوليو لبناء مسارك الخاص.");list.append(empty);}
    start.disabled=!route.length;
  };
  actions.append(add,start);
  const note=el("p","systems-note");note.textContent=t("Your route is saved only in this browser. Stops use existing page sections; no external navigation is added.","يُحفظ مسارك في هذا المتصفح فقط. تستخدم المحطات أقسام الصفحة الموجودة دون إضافة تنقل خارجي.");
  host.append(select,actions,list,note);draw();
}

function renderKnowledgeGraph(host:HTMLElement){
  const intro=el("p","systems-note"),search=el("input"),techFilter=el("select"),summary=el("p","systems-note"),grid=el("div","systems-project-grid"),detail=el("section","systems-graph-detail");
  intro.textContent=t("Relationships below are derived only from the documented project technology lists. A shared label means overlap, not verified compatibility or dependency.","العلاقات هنا مستنتجة فقط من قوائم التقنيات الموثقة للمشاريع. تشابه التقنية لا يعني توافقًا أو اعتمادًا مؤكدًا.");
  search.type="search";search.placeholder=t("Search projects or technologies…","ابحث عن المشاريع أو التقنيات…");search.setAttribute("aria-label",search.placeholder);
  const technologies=[...new Set(projects.flatMap(p=>p.stack.split(" · ").map(x=>x.trim())))].sort((a,b)=>a.localeCompare(b));
  techFilter.append(new Option(t("All technologies","كل التقنيات"),""),...technologies.map(x=>new Option(x,x)));
  techFilter.setAttribute("aria-label",t("Filter by documented technology","تصفية حسب التقنية الموثقة"));
  const draw=()=>{
    const q=search.value.trim().toLowerCase(),tech=techFilter.value;
    const found=projects.filter(p=>(!tech||p.stack.split(" · ").includes(tech))&&(p.name+" "+p.kind+" "+p.stack+" "+p.focus).toLowerCase().includes(q));
    grid.replaceChildren();detail.replaceChildren();
    for(const project of found){
      const card=el("article","systems-graph-node"),title=el("h4"),meta=el("p"),chips=el("p","systems-note"),open=button(t("INSPECT PROJECT","افحص المشروع"),()=>{
        detail.replaceChildren();const h=el("h4"),body=el("p"),list=el("ul"),related=projects.filter(other=>other.name!==project.name&&other.stack.split(" · ").some(token=>project.stack.split(" · ").includes(token)));
        h.textContent=project.name;body.textContent=project.focus+" · "+project.status;
        for(const token of project.stack.split(" · ")){const li=el("li");li.textContent=token;list.append(li);}
        const relation=el("p","systems-note");relation.textContent=related.length?t("Shared documented technologies with: ","تقنيات موثقة مشتركة مع: ")+related.map(x=>x.name).join(", "):t("No shared technology labels found in the current records.","لا توجد تقنيات مشتركة في السجلات الحالية.");
        detail.append(h,body,list,relation);
      });
      title.textContent=project.name;meta.textContent=project.kind+" · "+project.status;chips.textContent=project.stack;card.append(title,meta,chips,open);grid.append(card);
    }
    summary.textContent=t(found.length+" of "+projects.length+" documented projects · "+technologies.length+" distinct technology labels","عرض "+found.length+" من "+projects.length+" مشاريع موثقة · "+technologies.length+" مسميات تقنية مختلفة");
    if(!found.length){const empty=el("p");empty.textContent=t("No matching project or technology.","لا يوجد مشروع أو تقنية مطابقة.");grid.append(empty);}
  };
  search.addEventListener("input",draw);techFilter.addEventListener("change",draw);
  host.append(intro,search,techFilter,summary,grid,detail);draw();
}

function renderDetail(){detail.replaceChildren();status.textContent="";const tag=el("span","systems-kicker"),h=el("h3"),p=el("p","systems-description");tag.textContent=active.group.toUpperCase();h.textContent=active.name;p.textContent=active.description;detail.append(tag,h,p);if(active.existing)detail.append(button("OPEN EXISTING IMPLEMENTATION ↗",()=>{dialog.close();document.querySelector(active.existing!)?.scrollIntoView({behavior:reduced?"auto":"smooth",block:"start"});}));const work=el("div","systems-workspace");detail.append(work);if(active.mode==="reflect")renderReflect(work);else if(active.mode==="compare")renderCompare(work);else if(active.mode==="timeline")renderTimeline(work);else if(active.mode==="canvas")renderCanvas(work);else if(active.mode==="archive")renderArchive(work);else if(active.mode==="challenge")renderChallenge(work);else if(active.mode==="matrix")renderMatrix(work);else if(active.mode==="graph")renderKnowledgeGraph(work);else if(active.mode==="path")renderNavigationPath(work);else if(active.mode==="tour")renderDiscoveryTour(work);else if(active.mode==="command")renderCommandDeck(work);else if(active.mode==="decision")renderDecisionJournal(work);else if(active.mode==="impact")renderImpactLog(work);else if(active.mode==="context")renderContextWorkspace(work);else if(active.mode==="memory")renderMemoryTimeline(work);else if(active.mode==="display")renderHolographicDisplay(work);else if(active.mode==="world")renderProceduralWorld(work);else if(active.mode==="preset")renderPreset(work);else renderExplore(work);detail.append(button("SAVE THIS SYSTEM NOTE",()=>saveRecord(active.name,active.description)));}
launch.addEventListener("click",()=>{dialog.showModal();search.focus();});document.addEventListener("keydown",e=>{const k=e as KeyboardEvent;if((k.ctrlKey||k.metaKey)&&k.shiftKey&&k.key.toLowerCase()==="o"){k.preventDefault();dialog.showModal();search.focus();}});close.addEventListener("click",()=>dialog.close());dialog.addEventListener("click",e=>{if(e.target===dialog)dialog.close();});search.addEventListener("input",renderList);
savedButton.addEventListener("click",()=>{active={name:"Local Archive",group:"Archive",description:"Search saved records stored in this browser.",mode:"archive"};renderList();renderDetail();});
exportButton.addEventListener("click",()=>{const readLocalJson=(key:string)=>{try{return JSON.parse(localStorage.getItem(key)??"null");}catch{return null;}},readLocalText=(key:string,fallback:string)=>{try{return localStorage.getItem(key)??fallback;}catch{return fallback;}};const data={version:2,exportedAt:new Date().toISOString(),records:read(),systems:systems.map(s=>({name:s.name,group:s.group})),canvas:{nodes:readLocalJson("senju-void-canvas-v1")??[],connections:readLocalJson("senju-void-canvas-connections-v1")??[]},preferences:{theme:readLocalText("senju-theme","void"),experiencePreset:readLocalText("senju-preset-choice","void"),workspaceLayout:readLocalText("senju-workspace-layout","expanded")}};const blob=new Blob([JSON.stringify(data,null,2)],{type:"application/json"}),url=URL.createObjectURL(blob),a=el("a");a.href=url;a.download="senju-void-systems.json";a.click();URL.revokeObjectURL(url);});
renderFilters();renderList();renderDetail();
new MutationObserver(()=>{subtitle.textContent=ar()?"مساحة موحدة للهوية والمشاريع والمعرفة والأرشيف وتجربة VOID.":"A unified control room for identity, projects, knowledge, archive and the VOID environment.";}).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});

export {};
