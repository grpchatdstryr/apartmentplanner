/* ---------- phone sheets ----------
   on an upright phone the item card and the floor plan panel are sheets at the bottom, like in a map app: small first, so
   you see the room. drag the handle (or tap it) for the rest, pull it down to put it away. the add drawer pulls down to close.
   computers, tablets and a phone on its side keep their panels as they were. */
const shMq=matchMedia("(max-width:700px)"),shSide=matchMedia("(max-height:500px) and (min-width:560px)");
const sheetsOn=()=>TOUCH&&shMq.matches&&!shSide.matches;
const SHT=[];
function sheet(el,o){
  const s={el,big:false,key:null,h:0,drag:null,ate:-1e9},grab=document.createElement("button");SHT.push(s);
  grab.type="button";grab.className="shgrab";grab.setAttribute("aria-label",o.dismiss?"close":"show more or less");
  const stageH=()=>$("stage").clientHeight,kb=()=>parseFloat(document.documentElement.style.getPropertyValue("--kb"))||0;
  /* how tall it wants to be: all of it (up to most of the screen), and the small size */
  s.measure=()=>{const t=el.style.transition,h=el.style.height;el.style.transition="none";el.style.height="auto";const all=el.scrollHeight+2;el.style.height=h;void el.offsetHeight;el.style.transition=t;
    const full=Math.min(all,Math.max(200,stageH()*.8-kb()));return{full,small:Math.min(full,o.small(stageH(),all))}};
  s.set=(px,quick)=>{s.h=px;if(quick)el.style.transition="none";el.style.height=Math.round(px)+"px";if(quick){void el.offsetHeight;el.style.transition=""}};
  s.fit=quick=>{if(o.dismiss||el.hidden)return;if(!sheetsOn()){if(el.style.height){el.style.height="";el.classList.remove("small")}return}
    const m=s.measure();s.m=m;el.classList.toggle("small",!s.big&&m.full-m.small>4);s.set(s.big?m.full:m.small,quick)};
  s.go=big=>{s.big=big;if(!big)el.scrollTop=0;s.fit();if(o.moved)setTimeout(o.moved,300)};
  /* the panels write themselves again after each change: put the handle back on top and refit, before anything is drawn */
  const fresh=()=>{if(el.firstElementChild!==grab){el.prepend(grab);if(o.tidy&&sheetsOn())o.tidy();ob.takeRecords()}
    if(s.drag||o.dismiss)return;const k=o.key?o.key():"",quick=k!==s.key||s.shut;if(k!==s.key){s.key=k;s.big=false;el.scrollTop=0}s.shut=el.hidden;s.fit(quick)};
  const ob=new MutationObserver(fresh);ob.observe(el,{childList:true,attributes:true,attributeFilter:["hidden"]});
  /* small sheet: drag it from anywhere. big one: only by the handle, the rest scrolls */
  el.addEventListener("pointerdown",e=>{if(!sheetsOn()||!e.isPrimary||e.button)return;const g=e.target===grab;
    if(!g&&(!el.classList.contains("small")||e.target.closest("input,select,textarea,.cust")))return;
    s.drag={id:e.pointerId,y:e.clientY,h:el.offsetHeight,on:false,g,ly:e.clientY,lt:performance.now(),v:0}});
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
    if(o.close&&!s.big&&dy>0&&(h<m.small*.62||d.v>.6)){o.close();return}
    s.go(d.v<-.4?true:d.v>.4?false:h>(m.small+m.full)/2)};
  el.addEventListener("pointerup",e=>end(e,true));el.addEventListener("pointercancel",e=>end(e,false));
  /* letting go of a drag must not press the button under the finger. keyboard and voice-over presses still work the handle */
  el.addEventListener("click",e=>{if(performance.now()-s.ate<350&&e.detail){e.stopPropagation();e.preventDefault();return}
    if(e.target===grab){e.stopPropagation();if(o.dismiss)o.close();else s.go(!s.big)}},true);
  fresh();return s}
/* item card. furniture: name, rotate, copy, delete and turn show first. everything else: about a third of the screen */
sheet($("card"),{
  tidy:()=>{const c=$("card"),r=c.querySelector('.acts [data-a="rot"]'),t=c.querySelector(".turn");let at=c.querySelector(".lkn")||c.querySelector(".top");if(!r||!at)return;
    [r.parentElement,t].forEach(x=>{if(x){x.classList.add("up");at.after(x);at=x}})},
  key:()=>sel?cur+sel.k+sel.i:"",moved:()=>peek(),close:()=>{const b=$("card").querySelector('[data-a="close"]');if(b)b.click()},
  small:(H,all)=>{const t=sel&&sel.k==="furn"&&($("card").querySelector(".turn")||$("card").querySelector(".top"));return t?t.offsetTop+t.offsetHeight+(t.classList.contains("turn")?14:Math.min(120,H*.2)):Math.min(all,H*.4)}});
sheet($("fpSide"),{key:()=>window.FP?String(FP.g||"")+(/box|sel|door/.test(FP.tool)?"":FP.tool)+(FP.sel?FP.sel.t+(FP.sel.i??FP.sel.k):""):"",small:(H,all)=>Math.min(all,H*(window.FP&&FP.g?.44:.36))});   // the steps carry their back / next row along
sheet($("add"),{dismiss:true,close:()=>openAdd(false)});
const shAll=()=>{document.body.classList.toggle("sheets",sheetsOn());SHT.forEach(s=>s.fit(true))};
[shMq,shSide].forEach(m=>m.addEventListener("change",shAll));addEventListener("resize",shAll);shAll();
