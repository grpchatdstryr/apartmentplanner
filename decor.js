/* decor: rug patterns, things that sit on tables and dressers, curtains, pillows and throws,
   wall shelves, wall clocks and string lights. loads after shapes.js, before main.js.
   everything is a few boxes plus small canvas textures that are made once and reused, so weak machines keep up */
const RUG_PATS=[["border","border"],["plain","plain"],["stripes","stripes"],["geo","geometric"],["vintage","vintage"],["shag","shag"]];
const DMAT=new THREE.MeshStandardMaterial({color:new THREE.Color("#f4f1ea").convertSRGBToLinear(),roughness:.9});   // picture mat. runs at load, before main.js, so no lin() here
const DECOR_RE=/vase|book stack|candle|bowl|picture frame|table lamp|small plant|\btray\b|speaker|\bmug\b|floor basket|blanket ladder/;
const isDecor=n=>DECOR_RE.test(String(n||"").toLowerCase());
/* pillows, throws and curtains pick from these */
const TEXTILE=[["cream","#ece5d8"],["oatmeal","#d8cfc0"],["mustard","#d9a84a"],["rust","#b8735a"],["blush","#e0b9ad"],["sage","#8fa58a"],["dusty blue","#8aa0b8"],["navy","#2f3e5c"],["charcoal","#4a4c52"]];
const CURTAIN=[["white linen","#f3efe7"]].concat(TEXTILE);
const PILLOW_MIX=["#d9b38c","#b8735a","#e9e4da","#7a8b99","#8fa58a"];

/* ---------- rugs: one texture per pattern + color + shape, drawn with the real colors ---------- */
function rugCanvas(pat,hex,L,W,round,cw){
  const ch=round?cw:Math.max(cw/4,Math.min(cw,Math.round(cw*W/L/8)*8)),c=document.createElement("canvas");c.width=cw;c.height=ch;
  const g=c.getContext("2d"),ppf=cw/Math.max(L,.5),C=hex,DK=shade(hex,.4),LT=tint(hex,.5),CR=mix(hex,"#f3ede2",.7),AC=mix(hex,"#8a3b2e",.5);
  let sd=11;for(const k of pat+hex)sd=(sd*31+k.charCodeAt(0))%2147483647;const rnd=()=>{sd=(sd*16807)%2147483647;return sd/2147483647};
  const fill=(m,col)=>{g.fillStyle=col;if(round){g.beginPath();g.ellipse(cw/2,ch/2,Math.max(1,cw/2-m),Math.max(1,ch/2-m),0,0,7);g.fill()}else g.fillRect(m,m,cw-2*m,ch-2*m)};
  const ring=(m,w,col)=>{g.strokeStyle=col;g.lineWidth=w;if(round){g.beginPath();g.ellipse(cw/2,ch/2,Math.max(1,cw/2-m-w/2),Math.max(1,ch/2-m-w/2),0,0,7);g.stroke()}else g.strokeRect(m+w/2,m+w/2,cw-2*m-w,ch-2*m-w)};
  g.fillStyle=C;g.fillRect(0,0,cw,ch);
  if(pat==="plain"){ring(0,.12*ppf,DK)}
  else if(pat==="stripes"){                                   // bands across the rug, a dark edge all round
    const p=1.5*ppf;for(let x=(cw%p)/2-p;x<cw;x+=p){g.fillStyle=DK;g.fillRect(x+.95*ppf,0,.1*ppf,ch);g.fillStyle=LT;g.fillRect(x+1.05*ppf,0,.35*ppf,ch);g.fillStyle=DK;g.fillRect(x+1.4*ppf,0,.1*ppf,ch)}
    ring(0,.15*ppf,DK)}
  else if(pat==="geo"){                                       // diamond lattice with a dot in each diamond
    const s=1.2*ppf;g.strokeStyle=DK;g.lineWidth=Math.max(1,.06*ppf);
    for(let i=-Math.ceil(ch/s)-1;i<cw/s+ch/s+1;i++){g.beginPath();g.moveTo(i*s,0);g.lineTo(i*s+ch,ch);g.moveTo(i*s,0);g.lineTo(i*s-ch,ch);g.stroke()}
    g.fillStyle=LT;const r=s*.16;for(let m=-1;m<cw/(s/2)+1;m++)for(let n=-1;n<ch/(s/2)+1;n++){if((m+n)%2===0)continue;const x=m*s/2,y=n*s/2;g.beginPath();g.moveTo(x,y-r);g.lineTo(x+r,y);g.lineTo(x,y+r);g.lineTo(x-r,y);g.fill()}
    ring(0,.3*ppf,DK);ring(.3*ppf,Math.max(1,.05*ppf),CR)}
  else if(pat==="vintage"){                                   // worn medallion rug: wide border, center medallion, faded patches
    const b=Math.min(.5*ppf,Math.min(cw,ch)*.12);fill(0,DK);fill(b*.15,AC);fill(b*.3,DK);
    g.fillStyle=CR;const st=Math.max(4,b*.5);
    if(!round){for(let x=b*.7;x<cw-b*.7;x+=st){g.fillRect(x,b*.62,st*.35,st*.35);g.fillRect(x,ch-b*.62-st*.35,st*.35,st*.35)}
      for(let y=b*.7;y<ch-b*.7;y+=st){g.fillRect(b*.62,y,st*.35,st*.35);g.fillRect(cw-b*.62-st*.35,y,st*.35,st*.35)}}
    fill(b,C);ring(b,Math.max(1,b*.08),CR);
    const mx=cw/2,my=ch/2,rx=Math.min(cw*.2,ch*.3),ry=Math.min(ch*.3,rx);
    [[1,DK],[.78,AC],[.56,LT],[.3,DK]].forEach(([k,col])=>{g.fillStyle=col;g.beginPath();g.moveTo(mx-rx*k*1.5,my);g.lineTo(mx,my-ry*k);g.lineTo(mx+rx*k*1.5,my);g.lineTo(mx,my+ry*k);g.fill()});
    if(!round){g.fillStyle=DK;[[b,b],[cw-b,b],[b,ch-b],[cw-b,ch-b]].forEach(([x,y])=>{g.beginPath();g.arc(x,y,ry*.55,0,7);g.fill()})}
    for(let k=0;k<60;k++){g.fillStyle=`rgba(255,255,255,${.04+rnd()*.07})`;g.fillRect(rnd()*cw,rnd()*ch,(4+rnd()*30)*cw/512,(1+rnd()*2)*cw/512)}   // worn streaks
    for(let k=0;k<8;k++){const r=(30+rnd()*60)*cw/512,x=rnd()*cw,y=rnd()*ch,rg=g.createRadialGradient(x,y,0,x,y,r);rg.addColorStop(0,"rgba(255,255,255,.12)");rg.addColorStop(1,"rgba(255,255,255,0)");g.fillStyle=rg;g.fillRect(x-r,y-r,2*r,2*r)}}
  else if(pat==="shag"){                                      // long fuzzy pile: lots of short strokes, lighter and darker
    g.lineCap="round";const n=cw*ch/40;g.lineWidth=Math.max(1,cw/320);
    for(let i=0;i<n;i++){const x=rnd()*cw,y=rnd()*ch,a=rnd()*6.28,l=(2+rnd()*5)*cw/512;g.strokeStyle=`rgba(${rnd()<.5?"0,0,0":"255,255,255"},${.08+rnd()*.14})`;g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(a)*l,y+Math.sin(a)*l);g.stroke()}}
  else{fill(0,DK);fill(.25*ppf,C);if(L>3&&W>3)fill(.4*ppf,tint(hex,.14))}   // border: the classic look
  if(pat!=="shag"){g.fillStyle="rgba(0,0,0,.035)";for(let y=0;y<ch;y+=3)g.fillRect(0,y,cw,1)}   // fine weave
  return c;
}
const rugCache=new Map();
function rugTex(pat,hex,L,W,round){
  const cw=(navigator.deviceMemory||8)<=2?256:512,key=[pat,hex,cw,round?1:Math.round(L/W*8),round?0:Math.round(L*2)].join("|");
  let t=rugCache.get(key);if(t){rugCache.delete(key);rugCache.set(key,t);return t}   // most recent last
  t=new THREE.CanvasTexture(rugCanvas(pat,hex,L,W,round,cw));t.encoding=THREE.sRGBEncoding;t.anisotropy=ANISO;KEEP.add(t);
  rugCache.set(key,t);if(rugCache.size>24){const [k0,t0]=rugCache.entries().next().value;rugCache.delete(k0);t0.dispose()}
  return t;
}
const rugThumbs={};
function rugThumb(pat,hex){const k=pat+hex;if(rugThumbs[k])return rugThumbs[k];
  return rugThumbs[k]=rugCanvas(pat,hex,4,2.5,false,128).toDataURL("image/jpeg",.85)}
function rugPiece(g,f,L,W,ud){
  const pat=f.pat||"border",round=f.s==="round",sh=pat==="shag",th=sh?.07:.03,m=mat("#ffffff",.98);
  m.map=rugTex(pat,f.c||"#b9a58c",L,W,round);if(sh){m.bumpMap=m.map;m.bumpScale=.04}
  if(round){const me=cyl(g,.5,.5,th,0,th/2,0,m,ud);me.scale.set(L,1,W);me.castShadow=false}
  else box(g,L,th,W,0,th/2,0,m,ud,true);
}

/* ---------- things that sit on tables, dressers and shelves ---------- */
const glowMat=()=>glowing(new THREE.MeshStandardMaterial({color:lin("#fff4dc"),emissive:lin("#ffd9a0"),emissiveIntensity:.8,side:THREE.DoubleSide}));
const SPH=new Map();function sphGeo(r){let s=SPH.get(r);if(!s){s=r>.05?new THREE.SphereGeometry(r,22,14):new THREE.SphereGeometry(r,10,8);KEEPG.add(s);SPH.set(r,s)}return s}
function ball(par,r,x,y,z,m,ud){const me=new THREE.Mesh(sphGeo(r),m);me.position.set(x,y,z);me.castShadow=true;if(ud)me.userData=ud;par.add(me);return me}
function decorPiece(g,f,n,L,W,H,ss,ud,i){
  const C=f.c||"#e9e4da",M=mat(C,.4);
  if(/vase/.test(n)){
    const r=Math.min(L,W)/2,vh=Math.min(H*.55,1);
    cyl(g,r*.55,r*.45,vh*.65,0,vh*.325,0,M,ud);cyl(g,r*.3,r*.55,vh*.35,0,vh*.825,0,M,ud);
    const stem=mat("#4d7a52",.8),FL=[["#f3c4cf","#ffffff","#f2c14e"],["#e76f51","#f4a261","#ffffff"],["#c9b6e4","#ffffff","#f3c4cf"]][i%3];
    for(let k=0;k<5;k++){const a=k*1.26+i,tilt=.18+.08*(k%2),len=Math.max(.2,H-vh-.08)*(.8+.2*((k*7+i)%3)/2);
      const s=new THREE.Mesh(cylGeo(.012,.012,len),stem);s.position.set(Math.sin(a)*Math.sin(tilt)*len/2,vh+Math.cos(tilt)*len/2,Math.cos(a)*Math.sin(tilt)*len/2);
      s.rotation.set(Math.cos(a)*tilt,0,-Math.sin(a)*tilt);s.userData=ud;g.add(s);
      ball(g,.07,Math.sin(a)*Math.sin(tilt)*len,vh+Math.cos(tilt)*len,Math.cos(a)*Math.sin(tilt)*len,mat(FL[k%3],.8),ud)}
  }else if(/book stack/.test(n)){
    const BK=[C,"#b8735a","#e9e4da","#6c7a8c","#8fa58a"],nb=Math.max(2,Math.min(5,Math.round(H/.09))),bh=H/nb;
    for(let k=0;k<nb;k++){const b=box(g,L*(1-k*.08),bh-.004,W*(1-k*.06),(k%2?.03:-.03),bh*(k+.5),0,mat(BK[(k+i)%BK.length],.7),ud);b.rotation.y=(k%3-1)*.12;
      box(g,L*(1-k*.08)-.04,bh*.7,.01,(k%2?.03:-.03),bh*(k+.5),-ss*(W*(1-k*.06)/2-.002),mat("#f3efe4",.9),ud,true).rotation.y=b.rotation.y}   // page edges
  }else if(/candle/.test(n)){
    const fl=glowing(new THREE.MeshStandardMaterial({color:lin("#ffd27a"),emissive:lin("#ffb347"),emissiveIntensity:1.4}));
    const fp=[];[[-1,1],[0,.72],[1,.5]].forEach(([q,k])=>{const r=Math.min(W*.42,.1),h=Math.max(.08,(H-.08)*k);cyl(g,r,r,h,q*L/3,h/2,0,M,ud);
      const fm=new THREE.Mesh(sphGeo(.03),fl);fm.scale.set(1,2,1);fm.position.set(q*L/3,h+.05,0);g.add(fm);fp.push([q*L/3,h+.06,0])});
    candleGlow(g,fp,Math.max(.6,L*.9));
  }else if(/bowl/.test(n)){
    const r=Math.min(L,W)/2,bw=new THREE.Mesh(new THREE.SphereGeometry(r,40,12,0,Math.PI*2,Math.PI/2,Math.PI/2),M);bw.material.side=THREE.DoubleSide;
    bw.scale.y=H/r;bw.position.y=H;bw.castShadow=true;bw.userData=ud;g.add(bw);
    [["#e9883a",0,0],["#9cbf4a",.6,.4],["#c8423a",-.5,.5]].forEach(([c,a,b])=>ball(g,r*.28,a*r*.45,H*.55+r*.15,b*r*.45,mat(c,.5),ud));
  }else if(/picture frame/.test(n)){
    const fh=H*.95,pv=new THREE.Group();pv.position.set(0,0,0);pv.rotation.x=ss*.16;g.add(pv);
    box(pv,L,fh,.035,0,fh/2,0,M,ud);                                                         // slim frame
    const face=(w,h,m,z)=>{const q=new THREE.Mesh(new THREE.PlaneGeometry(w,h),m);q.position.set(0,fh/2,-ss*z);if(ss>0)q.rotation.y=Math.PI;q.userData=ud;pv.add(q)};
    face(L*.84,fh*.86,DMAT,.019);                                                              // white mat
    face(L*.56,fh*.6,new THREE.MeshStandardMaterial({map:artTex(i*37+5),roughness:.6}),.021);  // photo
    box(g,.05,fh*.8,.05,0,fh*.4,ss*.12,M,ud,true).rotation.x=-ss*.3;                        // easel leg
  }else if(/table lamp/.test(n)){
    const base=new THREE.Mesh(sphGeo(.5),M);base.scale.set(W*.42,H*.42,W*.42);base.position.y=H*.24;base.castShadow=true;base.userData=ud;g.add(base);
    cyl(g,W*.12,W*.16,.06,0,.03,0,M,ud);cyl(g,.03,.03,H*.25,0,H*.5,0,mat("#b89a5a",.3),ud);
    const sh=new THREE.Mesh(new THREE.CylinderGeometry(W*.3,W*.45,H*.36,24,1,true),glowMat());sh.position.y=H-H*.18;sh.userData=ud;g.add(sh);
    lampMark(g,0,H-.35,0);
  }else if(/\btray\b/.test(n)){   // wood tray with a low rim and a small candle on it
    const t=.03,rh=Math.max(.06,H);box(g,L,t,W,0,t/2,0,M,ud);
    [[0,W/2-.015,L,.03],[0,-W/2+.015,L,.03]].forEach(([x,z,l,d])=>box(g,l,rh,d,x,rh/2,z,M,ud));[[L/2-.015],[-L/2+.015]].forEach(([x])=>box(g,.03,rh,W-.06,x,rh/2,0,M,ud));
    const r=Math.min(W*.22,.08);cyl(g,r,r,.12,L*.2,t+.06,0,mat("#efe8da",.8),ud);
    const fm=new THREE.Mesh(sphGeo(.025),glowing(new THREE.MeshStandardMaterial({color:lin("#ffd27a"),emissive:lin("#ffb347"),emissiveIntensity:1.4})));fm.scale.set(1,2,1);fm.position.set(L*.2,t+.17,0);g.add(fm);candleGlow(g,[[L*.2,t+.18,0]],0);
  }else if(/speaker/.test(n)){      // round smart speaker: fabric body, darker top
    const r=Math.min(L,W)*.45;cyl(g,r*.92,r,H*.94,0,H*.47,0,mat(C,.95),ud);cyl(g,r*.9,r*.92,H*.06,0,H*.97,0,mat(shade(C,.35),.5),ud);
  }else if(/\bmug\b/.test(n)){        // coffee mug with a handle
    const r=Math.min(L,W)*.36;const wl=(a,b,m)=>{const q=new THREE.Mesh(new THREE.CylinderGeometry(a,b,H,32,1,true),m);q.position.y=H/2;q.castShadow=true;q.userData=ud;g.add(q)},inn=mat(C,.5);inn.side=THREE.BackSide;
    wl(r,r*.92,M);wl(r*.88,r*.82,inn);const rim=new THREE.Mesh(new THREE.RingGeometry(r*.88,r,32),M);rim.rotation.x=-Math.PI/2;rim.position.y=H;rim.userData=ud;g.add(rim);
    cyl(g,r*.86,r*.86,.01,0,H*.8,0,mat("#3b2a20",.25),ud);   // open at the top, coffee inside
    const hd=new THREE.Mesh(new THREE.TorusGeometry(H*.22,.022,6,12,Math.PI),M);hd.rotation.z=-Math.PI/2;hd.position.set(r,H*.5,0);hd.userData=ud;g.add(hd);
  }else if(/floor basket/.test(n)){ // woven basket with a rolled blanket in it
    const r=Math.min(L,W)/2,bm=mat(C,.95),bt=baseTex("wicker");KEEP.add(bt);bm.map=bt;
    const bg=new THREE.CylinderGeometry(r,r*.82,H*.8,36,1,true),bu=bg.attributes.uv;for(let k=0;k<bu.count;k++)bu.setXY(k,bu.getX(k)*3,bu.getY(k)*.6);
    const b=new THREE.Mesh(bg,bm);b.material.side=THREE.DoubleSide;b.position.y=H*.4;b.castShadow=true;b.userData=ud;g.add(b);
    cyl(g,r*.82,r*.82,.03,0,.015,0,bm,ud);
    const tm=throwMat({th:f.th||TEXTILE[(i||0)%TEXTILE.length][1]});[[-.3,.1],[.25,-.15]].forEach(([x,z],k)=>{const roll=cyl(g,r*.28,r*.28,H*.9,x*r,H*.62+k*.05,z*r,tm,ud);roll.rotation.z=(k?-.25:.3)});
  }else if(/blanket ladder/.test(n)){ // leans on the wall, a throw over one rung
    const pv=new THREE.Group();pv.rotation.x=ss*.16;g.add(pv);const rail=.07,hh=H/Math.cos(.16);
    [-1,1].forEach(s=>box(pv,rail,hh,rail,s*(L/2-rail/2),hh/2,0,M,ud));
    for(let k=1;k<=4;k++)cyl(pv,.025,.025,L-rail*2,0,hh*k/5,0,M,ud).rotation.z=Math.PI/2;
    const tm=throwMat({th:f.th||"#d8cfc0"}),y=hh*3/5;box(pv,L*.6,.04,.1,0,y+.03,0,tm,ud);[-1,1].forEach(s=>box(pv,L*.6,.9,.03,0,y-.42,s*.06,tm,ud));
  }
}

/* ---------- pillows and a throw on couches and beds ---------- */
function pillowMat(f,i){const m=mat(f.pc||PILLOW_MIX[i%PILLOW_MIX.length],.95),t=baseTex("fabric");KEEP.add(t);m.map=t;return m}
function throwMat(f){const m=mat(f.th,.97),t=baseTex("fabric");KEEP.add(t);m.map=t;return bumpy(m,"fabric",.015)}
/* blanket laid over one end of the seat, hanging down the front */
function couchThrow(g,f,L,W,sl,ss,ud,wide){
  const D=wide?3:W,zc=wide?ss*(W/2-1.5):0,m=throwMat(f),tw=Math.min(1.3,L*.32),x=-sl*(L/2-.5-tw/2-.1),front=zc-ss*(D/2-.01);
  const back=zc+ss*(D/2-.62),y=1.235;
  box(g,tw,.05,Math.abs(back-front),x,y,(back+front)/2,m,ud);box(g,tw,.75,.05,x,y-.37,front-ss*.02,m,ud);
}
/* folded across the foot of the bed, hanging down both sides */
function bedThrow(g,f,L,W,sl,top,ud){
  const m=throwMat(f),tw=Math.min(1.5,L*.24),x=-sl*(L/2-.25-tw/2);
  box(g,tw,.05,W+.06,x,top+.025,0,m,ud);[-1,1].forEach(s=>box(g,tw,.8,.05,x,top-.38,s*(W/2+.04),m,ud));
}

/* ---------- curtains on a window: a rod above it and two panels, on each side that has a room ---------- */
function drawCurtains(par,o,k,c0,c1,S1,lo,hi,d,ud,cx,cy,addW){
  const rodY=Math.min(S1+.35,CH-.15),top=rodY-.06,len=top-.04,ext=.4,off=HT+.15,cm=mat(d.cu,.95),rm=mat("#2a2b30",.35);rm.metalness=.4;
  const ft=baseTex("drape");KEEP.add(ft);cm.map=ft;bumpy(cm,"drape",.03,.5);
  const a0=Math.max(lo+.1,c0-ext),a1=Math.min(hi-.1,c1+ext),span=a1-a0,pw=d.cc?span/2+.04:Math.max(.5,Math.min(1.1,span*.17));
  [1,-1].forEach(s=>{if(!roomOnSide(plan(),o,k,(c0+c1)/2,s))return;const pz=k+s*off;
    const put=(a,w,h,y,dep,m)=>{const me=o==="h"?box(par,w,h,dep,a-cx,FLOOR+y,pz-cy,m,ud):box(par,dep,h,w,pz-cx,FLOOR+y,a-cy,m,ud);
      if(m===cm){const uv=me.geometry.attributes.uv;for(let q=0;q<uv.count;q++)uv.setX(q,uv.getX(q)*w/2)}   // one tile = 2 ft of folds
      addW(me,y-h/2,y+h/2);return me};
    put((a0+a1)/2,span+.2,.05,rodY,.05,rm);
    put(a0+pw/2,pw,len,.04+len/2,.1,cm);put(a1-pw/2,pw,len,.04+len/2,.1,cm)});
}

/* ---------- wall shelves, clocks and string lights: wall items like art, drawn in the art's own frame ---------- */
const SHELF_D=.75;   // 9 in deep
function wallThing(pv,a,ud,on){
  ST={on,bad:false};
  if(a.t==="shelf"){
    const wm=mat(a.col||"#b88a5a",.5),wt=baseTex("grain");KEEP.add(wt);wm.map=wt;
    box(pv,a.w,.08,SHELF_D,0,-.04,SHELF_D/2+.005,wm,ud);
    const dk=mat("#2a2b30",.4);[-1,1].forEach(q=>{const x=q*Math.max(.15,a.w/2-.35);box(pv,.05,.4,.05,x,-.28,.03,dk,ud,true);box(pv,.05,.05,SHELF_D*.7,x,-.105,SHELF_D*.35,dk,ud,true)});
  }else if(a.t==="clock"){
    a.h=a.w;const r=a.w/2,fc=(FRAMES.find(x=>x[0]===a.frame)||FRAMES[0])[1];
    const face=new THREE.Mesh(cylGeo(r,r,.06),mat("#f6f3ec",.6));face.rotation.x=Math.PI/2;face.position.z=.05;face.userData=ud;face.castShadow=true;pv.add(face);
    const rim=new THREE.Mesh(new THREE.TorusGeometry(r,.045,8,40),mat(fc,.4));rim.position.z=.08;rim.userData=ud;pv.add(rim);
    const ink=mat("#26272b",.5);
    for(let k=0;k<12;k++){const an=k/12*Math.PI*2,t=box(pv,k%3?.02:.035,k%3?.06:.1,.01,Math.sin(an)*r*.82,Math.cos(an)*r*.82,.085,ink,ud,true);t.rotation.z=-an}
    const hand=(len,w,an)=>{const h=new THREE.Group();h.position.z=.095;h.rotation.z=-an;pv.add(h);box(h,w,len,.01,0,len/2-.04,0,ink,ud,true)};
    hand(r*.5,.045,(10+10/60)/12*Math.PI*2);hand(r*.75,.03,10/60*Math.PI*2);ball(pv,.035,0,0,.1,ink,ud);
  }else if(a.t==="lights"){
    const sag=Math.min(.9,a.w*.1),y=x=>-sag*(1-(2*x/a.w)**2),pts=[];
    for(let k=0;k<=24;k++){const x=-a.w/2+a.w*k/24;pts.push(new THREE.Vector3(x,y(x),.06))}
    const wire=new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts),new THREE.LineBasicMaterial({color:on?0x46607e:0x2a2b30}));pv.add(wire);
    const bm=glowing(new THREE.MeshStandardMaterial({color:lin("#fff2cc"),emissive:lin("#ffc864"),emissiveIntensity:1.5})),nb=Math.max(4,Math.round(a.w*2.2));
    for(let k=0;k<nb;k++){const x=-a.w/2+a.w*(k+.5)/nb;const b=new THREE.Mesh(sphGeo(.06),bm);b.position.set(x,y(x)-.08,.07);b.userData=ud;pv.add(b)}
    const pk=new THREE.Mesh(new THREE.BoxGeometry(a.w,sag+.3,.15),new THREE.MeshBasicMaterial({visible:false}));pk.position.set(0,-sag/2-.05,.08);pk.userData=ud;pv.add(pk);   // easy to tap
    stringGlow(pv,pts);
  }
  ST={on:false,bad:false};
}
/* a wall shelf under the middle of a tabletop item: how high its top is, else 0 */
function shelfUnder(cx,cy){let e=0;
  (plan().art||[]).forEach(a=>{if(a.t!=="shelf")return;const f0=a.k+a.side*HT,f1=f0+a.side*SHELF_D,al=a.o==="h"?cx:cy,pe=a.o==="h"?cy:cx;
    if(Math.abs(al-a.c)<=a.w/2&&pe>=Math.min(f0,f1)&&pe<=Math.max(f0,f1))e=Math.max(e,a.y)});return e}
