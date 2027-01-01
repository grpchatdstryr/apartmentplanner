/* ---------- phone sheets ----------
   on an upright phone the item card and the floor plan panel are sheets at the bottom, like in a map app: small first, so
   you see the room. drag the handle (or tap it) for the rest, pull it down to put it away. the add drawer and the other panels pull down to close.
   computers, tablets and a phone on its side keep their panels as they were. */
const shMq=matchMedia("(max-width:700px)"),shSide=matchMedia("(max-height:500px) and (min-width:560px)");
const sheetsOn=()=>shMq.matches&&!shSide.matches;   // a narrow browser window too, the handle works with a mouse
const SHT=[];
function sheet(el,o){
  const s={el,big:false,key:null,h:0,drag:null,ate:-1e9},grab=document.createElement("button");SHT.push(s);
  grab.type="button";grab.className="shgrab";grab.setAttribute("aria-label",o.dismiss?"close":"show more or less");
  const stageH=()=>$("stage").clientHeight,kb=()=>parseFloat(document.documentElement.style.getPropertyValue("--kb"))||0;
  /* how tall it wants to be: all of it (up to most of the screen), and the small size */
  s.measure=()=>{const t=el.style.transition,h=el.style.height;el.style.transition="none";el.style.height="auto";const all=el.scrollHeight+2;el.style.height=h;void el.offsetHeight;el.style.transition=t;
    const full=Math.min(o.full?o.full(stageH()):all,Math.max(200,stageH()*(o.full?.92:.8)-kb()));return{full,small:Math.min(full,o.small(stageH(),all))}};
  s.set=(px,quick)=>{s.h=px;if(quick)el.style.transition="none";el.style.height=Math.round(px)+"px";if(quick){void el.offsetHeight;el.style.transition=""}};
  s.fit=quick=>{if(o.dismiss||el.hidden)return;if(!sheetsOn()){if(el.style.height){el.style.height="";el.classList.remove("small")}return}
    const m=s.measure();s.m=m;el.classList.toggle("small",!s.big&&m.full-m.small>4);s.set(s.big?m.full:m.small,quick)};
  s.go=big=>{s.big=big;if(!big)el.scrollTop=0;s.fit();if(o.moved)setTimeout(o.moved,300)};
  /* the panels write themselves again after each change: put the handle back on top and refit, before anything is drawn */
  const fresh=()=>{if(el.firstElementChild!==grab){el.prepend(grab);ob.takeRecords()}
    if(s.drag||o.dismiss)return;const k=o.key?o.key():"",quick=k!==s.key||s.shut;if(s.shut&&!el.hidden&&o.grip)s.big=false;if(k!==s.key){s.key=k;s.big=false;el.scrollTop=0}s.shut=el.hidden;s.fit(quick)};
  const ob=new MutationObserver(fresh);ob.observe(el,{childList:true,attributes:true,attributeFilter:["hidden"]});
  /* small sheet: drag it from anywhere. big one: only by the handle, the rest scrolls */
  el.addEventListener("pointerdown",e=>{if(!sheetsOn()||!e.isPrimary||e.button)return;const g=e.target===grab;
    if(!g&&(o.grip||!el.classList.contains("small")||e.target.closest("input,select,textarea,.cust")))return;
    s.drag={id:e.pointerId,y:e.clientY,h:el.offsetHeight,on:false,g,ly:e.clientY,lt:performance.now(),v:0};if(g)try{grab.setPointerCapture(e.pointerId)}catch(_){}});   // a quick mouse leaves the handle before the first move
  el.addEventListener("wheel",e=>{if(sheetsOn()&&!o.grip&&!o.dismiss&&el.classList.contains("small")&&e.deltaY>0)s.go(true)},{passive:true});
  el.addEventListener("pointermove",e=>{const d=s.drag;if(!d||e.pointerId!==d.id)return;const dy=e.clientY-d.y;
    if(!d.on){if(Math.abs(dy)<7)return;d.on=true;el.classList.add("dragging");try{el.setPointerCapture(e.pointerId)}catch(_){}}
    const n=performance.now();if(n-d.lt>8){d.v=d.v*.5+(e.clientY-d.ly)/(n-d.lt)*.5;d.ly=e.clientY;d.lt=n}
    if(o.dismiss){el.style.transform=`translateY(${Math.max(0,dy)}px)`;return}
    const max=(s.m||s.measure()).full;let h=d.h-dy;if(h>max)h=max+(h-max)*.2;el.style.height=Math.max(40,Math.round(h))+"px"});
  const end=(e,ok)=>{const d=s.drag;if(!d||e.pointerId!==d.id)return;s.drag=null;el.classList.remove("dragging");
    if(!d.on){if(ok&&d.g){s.ate=performance.now();if(o.dismiss)o.close();else s.go(!s.big)}return}
    s.ate=performance.now();if(performance.now()-d.lt>90)d.v=0;const dy=e.clientY-d.y;
    if(o.dismiss){el.style.transform="";if(ok&&(dy>el.offsetHeight*.28||d.v>.6&&dy>30))o.close();return}
    if(!ok){s.fit();return}
    const m=s.measure(),h=d.h-dy;
    if(o.close&&dy>0&&(h<m.small*.62||!s.big&&d.v>.6)){o.close();return}
    s.go(d.v<-.4?true:d.v>.4?false:h>(m.small+m.full)/2)};
  el.addEventListener("pointerup",e=>end(e,true));el.addEventListener("pointercancel",e=>end(e,false));
  /* letting go of a drag must not press the button under the finger. keyboard and voice-over presses still work the handle */
  el.addEventListener("click",e=>{if(performance.now()-s.ate<350&&e.detail){e.stopPropagation();e.preventDefault();return}
    if(e.target===grab){e.stopPropagation();if(o.dismiss)o.close();else s.go(!s.big)}},true);
  fresh();return s}
/* item card. it shows one tab at a time, so most of them fit whole. a long one starts at a bit over half the screen, and picking a tab opens it */
sheet($("card"),{key:()=>sel?cur+sel.k+sel.i:"",moved:()=>peek(),close:()=>{const b=$("card").querySelector('[data-a="close"]');if(b)b.click()},small:(H,all)=>Math.min(all,H*.62)});
$("card").addEventListener("click",e=>{if(e.target.closest('[data-a="tab"]')&&$("card").classList.contains("small"))SHT[0].go(true)});
sheet($("fpSide"),{key:()=>window.FP?String(FP.g||"")+(/box|sel|door/.test(FP.tool)?"":FP.tool)+(FP.sel?FP.sel.t+(FP.sel.i??FP.sel.k):""):"",small:(H,all)=>Math.min(all,H*(window.FP?FP.sh():.36))});   // the steps carry their back / next row along
/* add: half the screen, so you still see the room. only the handle moves it, the list scrolls by itself */
sheet($("add"),{grip:true,full:H=>H*.92,small:H=>H*.56,close:()=>openAdd(false)});
$("q").addEventListener("focus",()=>{const a=SHT.find(s=>s.el===$("add"));if(sheetsOn()&&!a.big)a.go(true)});   // typing: the keyboard needs the lower half
/* share, export, cost, fix walls, report a bug, undo history: same place, same handle */
Object.keys(BOXES).forEach(b=>sheet($(b),{dismiss:true,close:()=>{$(b).hidden=true}}));
sheet($("histBox"),{dismiss:true,close:()=>openHist(false)});
const shAll=()=>{document.body.classList.toggle("sheets",sheetsOn());SHT.forEach(s=>s.fit(true))};
[shMq,shSide].forEach(m=>m.addEventListener("change",shAll));addEventListener("resize",shAll);shAll();

/* ---------- phones: plan menu and more menu ----------
   the top bar is one row: your plan's name, floor or 3d, share. tap the name for every plan and what you can do with it.
   the bar at the bottom has what you use most, everything else is under more. the buttons here press the real ones, so
   each thing still has one place in the code. */
const phIc=p=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
let phEdit="";
function renderPlans(){
  const row=(k,v,label)=>phEdit===k?`<label class="phe">${label}<input data-e="${k}" value="${esc(v)}" maxlength="40" enterkeyhint="done" autocomplete="off"></label>`:"";
  const one=Object.keys(P).length<2,arm=Date.now()-delArm<3000&&delId===cur;
  $("planL").innerHTML=`<div class="phl">${Object.entries(P).map(([id,p])=>`<button data-p="${esc(id)}" class="${id===cur?"on":""}"${id===cur?' aria-current="true"':""}><i>${planSvg(p)}</i><span><b>${esc(p.name)}</b><small>${esc(fmtArea(planArea(p)))} · ${p.furn.length} piece${p.furn.length===1?"":"s"}</small></span>${id===cur?phIc('<path d="M5 12.5l4.5 4.5L19 7.5"/>'):""}</button>`).join("")}</div>
    ${row("plan",plan().name,"plan name")||`<div class="pha"><button data-d="ren">${phIc('<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13.5 6.5l4 4"/>')}<span>rename</span></button><button data-d="dup">${phIc('<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/>')}<span>copy</span></button><button data-d="del" class="bad"${one?" disabled":""}>${phIc('<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>')}<span>${arm?"tap again":"delete"}</span></button></div>`}
    <button class="pri phn" data-d="new">+ new plan</button>
    ${row("home",HOME,"apartment name")||`<button class="phh" data-d="home"><span>apartment name</span><b>${esc(HOME)}</b></button>`}`;
  const i=$("planL").querySelector("input");if(i){i.focus();i.select()}}
function planBar(){const b=$("planB");b.querySelector("b").textContent=plan().name;b.querySelector("small").textContent=HOME}
{const was=planUI;planUI=function(){was();planBar();if(!$("planBox").hidden)renderPlans()};const wasH=showHome;showHome=function(){wasH();planBar()}}
planBar();
$("planB").onclick=()=>{const on=$("planBox").hidden;closeBoxes("planBox");openAdd(false);openHist(false);phEdit="";if(on)renderPlans();$("planBox").hidden=!on};
$("planX").onclick=()=>$("planBox").hidden=true;
function phSave(i,ok){if(!phEdit||i.done)return;i.done=true;const k=phEdit,v=i.value.trim().slice(0,40);phEdit="";
  if(ok&&v&&k==="plan"&&v!==plan().name){plan().name=v;tidyPlans();persist();planUI()}
  else if(ok&&v&&k==="home"&&v!==HOME){$("homeI").value=v;$("homeI").hidden=false;endHome(true)}
  if(!$("planBox").hidden)renderPlans()}
$("planL").addEventListener("keydown",e=>{if(e.target.dataset.e&&(e.key==="Enter"||e.key==="Escape")){e.stopPropagation();phSave(e.target,e.key==="Enter")}});
$("planL").addEventListener("focusout",e=>{if(e.target.dataset.e)phSave(e.target,true)});
$("planL").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;const d=b.dataset.d;
  if(b.dataset.p){$("planBox").hidden=true;if(b.dataset.p!==cur){$("plan").value=b.dataset.p;$("plan").onchange({target:$("plan")});planBar()}return}
  if(d==="ren"||d==="home"){phEdit=d==="ren"?"plan":"home";renderPlans();return}
  if(d==="dup"){$("planBox").hidden=true;$("newP").onclick();return}
  if(d==="new"){$("planBox").hidden=true;openStart();return}
  if(d==="del"){const n=Object.keys(P).length;$("delP").onclick();if(Object.keys(P).length<n)$("planBox").hidden=true;else{$("msg").classList.remove("on");renderPlans();setTimeout(()=>{if(!$("planBox").hidden&&!phEdit)renderPlans()},3050)}}});

const PHT=[["btop","top view"],["sunB","time of day"],["lbl","labels",1],["gridB","grid",1],["histB","history"],["viewB","just look"],["photoB","picture"],["helpB","help"]];
const phWalk=new Set(["btop","sunB","gridB","photoB","helpB"]);   // the rest doesn't work while you walk
function renderMore(){const ic=id=>(id==="lbl"?$("lbl").parentElement:$(id)).querySelector("svg").outerHTML,on=id=>id==="lbl"?$("lbl").checked:$(id).classList.contains("on");
  $("moreL").innerHTML=`<div class="pht">${PHT.filter(t=>!WALK||phWalk.has(t[0])).map(([id,n,tog])=>`<button data-b="${id}" class="${on(id)?"on":""}"${tog?` aria-pressed="${on(id)}"`:""}>${ic(id)}<span>${n}</span></button>`).join("")}</div>
    ${WALK?"":`<div class="phw"><label><span>wall height</span><input type="range" min="0" max="${CH}" step="any" value="${$("wh").value}" data-w="wh"></label><label class="phc"><span>ceiling</span><input data-w="ch" value="${esc(fmtLen(CH))}" inputmode="decimal" autocomplete="off" enterkeyhint="done"></label></div>`}
    <div class="phr">${[["costB","rough cost"],["backupB","backup and pdf"],["feedB","report a bug"],["ghB","code on github"]].map(([id,n])=>`<button data-b="${id}">${ic(id)}<span>${n}</span>${phIc('<path d="M10 7l5 5-5 5"/>')}</button>`).join("")}</div>`}
$("moreB").onclick=()=>{const on=$("moreBox").hidden;closeBoxes("moreBox");openAdd(false);openHist(false);if(on)renderMore();$("moreBox").hidden=!on};
$("moreX").onclick=()=>$("moreBox").hidden=true;
$("moreL").addEventListener("click",e=>{const b=e.target.closest("[data-b]");if(!b)return;const id=b.dataset.b;
  if(id==="lbl"||id==="gridB"){$(id).click();renderMore();return}
  $("moreBox").hidden=true;$(id).click()});
$("moreL").addEventListener("input",e=>{if(e.target.dataset.w==="wh"){$("wh").value=e.target.value;$("wh").oninput()}});
$("moreL").addEventListener("change",e=>{const w=e.target.dataset.w;if(w==="wh"){$("wh").value=e.target.value;$("wh").onchange()}else if(w==="ch"){setCeil(e.target.value);build();renderMore()}});
$("moreL").addEventListener("keydown",e=>{if(e.target.dataset.w==="ch"&&e.key==="Enter")e.target.blur()});
