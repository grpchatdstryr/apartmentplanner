/* ---------- data ---------- */
/* generic starter: a made-up 22 × 28 ft one bedroom (616 sq ft) */
const LISTING={
  rooms:[
    {n:"living / dining",x:0,y:0,w:14,d:16,f:"wood",c:"#b07a52"},
    {n:"kitchen",x:14,y:0,w:8,d:16,f:"vinyl",c:"#d9cfc0"},
    {n:"bedroom",x:0,y:16,w:14,d:12,f:"carpet",c:"#d8d2c8"},
    {n:"bath",x:14,y:16,w:8,d:7,f:"tile",c:"#eceef0"},
    {n:"closet",x:14,y:23,w:8,d:5,f:"carpet",c:"#d8d2c8"}
  ],
  furn:[
    {n:"rug",x:3.6,y:2.6,w:6.4,d:7,h:.05,c:"#b9a58c"},
    {n:"couch",x:.4,y:2.6,w:3,d:7,h:2.8,c:"#9aa3ad"},
    {n:"coffee table",x:5,y:4.1,w:2,d:4,h:1.5,c:"#2a2a2a"},
    {n:"tv stand",x:11.9,y:3.6,w:1.5,d:5,h:2,c:"#2a2a2a"},
    {n:"dining table",x:4.5,y:11.6,w:5,d:3,h:2.5,c:"#8a6a4a"},
    {n:"chair",x:2.7,y:12.3,w:1.6,d:1.7,h:3,c:"#8a6a4a"},
    {n:"chair",x:9.7,y:12.3,w:1.6,d:1.7,h:3,c:"#8a6a4a"},
    {n:"fridge",x:14.4,y:.3,w:3,d:2.8,h:5.8,c:"#d9dcdf"},
    {n:"counter top",x:17.4,y:.3,w:2.3,d:2.2,h:3,c:"#e9e6e0"},
    {n:"counter side + stove",x:19.7,y:.3,w:2.2,d:9,h:3,c:"#e9e6e0"},
    {n:"queen bed",x:4.5,y:21,w:5,d:6.67,h:2,c:"#6c7a8c"},
    {n:"nightstand",x:2.9,y:26.4,w:1.4,d:1.2,h:2,c:"#6b4a33"},
    {n:"nightstand",x:9.7,y:26.4,w:1.4,d:1.2,h:2,c:"#6b4a33"},
    {n:"dresser",x:1,y:16.4,w:5,d:1.6,h:3,c:"#6b4a33"},
    {n:"bathtub",x:19.2,y:16.3,w:2.6,d:5,h:1.8,c:"#ffffff"},
    {n:"vanity",x:14.3,y:19.2,w:1.8,d:3.6,h:2.8,c:"#f2f2f2"},
    {n:"toilet",x:16.8,y:20.5,w:1.6,d:2.4,h:2.5,c:"#ffffff"},
    {n:"stacked washer/dryer",x:19.4,y:25.4,w:2.3,d:2.3,h:6.2,c:"#f0f0f0"}
  ]
};
const OPEN_DEF=[
  {t:"door",o:"h",k:0,c:11,w:3,s:1,hg:-1,n:"front door"},
  {t:"opening",o:"v",k:14,c:8,w:16,nowall:true,n:"living to kitchen (no wall)"},
  {t:"door",o:"h",k:16,c:11.5,w:2.67,s:1,hg:1,n:"bedroom door"},
  {t:"door",o:"h",k:16,c:16,w:2.5,s:1,hg:-1,n:"bath door"},
  {t:"door",o:"v",k:14,c:25.5,w:2.5,s:1,hg:1,n:"closet door"},
  {t:"window",o:"v",k:0,c:11,w:4,n:"living window"},
  {t:"window",o:"h",k:28,c:7,w:5,n:"bedroom window"}
];
const CATALOG=[
  ["queen bed",5,6.67,2,"#6c7a8c"],["full bed",4.5,6.25,2,"#6c7a8c"],["twin bed",3.25,6.25,2,"#6c7a8c"],["king bed",6.33,6.67,2,"#6c7a8c"],
  ["couch",7,3,2.8,"#9aa3ad"],["loveseat",5,3,2.8,"#9aa3ad"],["armchair",2.8,2.8,2.8,"#cfcac2"],["bean bag",3,3,2.3,"#6c7a8c"],["coffee table",4,2,1.5,"#2a2a2a"],
  ["tv stand",5,1.5,2,"#2a2a2a"],["dining table",5,3,2.5,"#4a3a30"],["chair",1.6,1.7,3,"#8a6a4a"],["fridge",3,2.8,5.8,"#d9dcdf"],["bathtub",5,2.6,1.8,"#ffffff"],["toilet",1.6,2.4,2.5,"#ffffff"],["vanity",4,1.8,2.8,"#f2f2f2"],["washer/dryer",4.6,2.3,3,"#f0f0f0"],["stacked washer/dryer",2.3,2.3,6.2,"#f0f0f0"],["floor mirror",1.8,.6,5.5,"#2a2622"],["bar stool",1.4,1.4,2.5,"#3a2e26"],["desk",4.5,2,2.5,"#8a6a4a"],["desk chair",2,2,3,"#3a3c42"],["office chair",2.2,2.2,3.8,"#2f3034"],
  ["dresser",5,1.6,3,"#3a2e26"],["nightstand",1.6,1.4,2,"#3a2e26"],["bookshelf",3,1,6,"#8a6a4a"],["small bookshelf",2.5,1,3,"#8a6a4a"],["piano",4.5,1.3,2.6,"#1d1d1d"],
  ["3d printer",1.3,1.35,1.55,"#2f3034"],["rug",8,5,.05,"#b9a58c"],["plant",1.5,1.5,4,"#4d7a52"],
  ["monitor",2,.7,1.6,"#1f2023"],["laptop",1.1,.8,.75,"#b9bcc0"],["keyboard",1.5,.5,.06,"#2f3034"],["mouse",.22,.38,.13,"#2f3034"],["desk lamp",.6,.6,1.6,"#1f1f22"],
  ["desk plant",.5,.5,.9,"#4d7a52"],["floor lamp",1.2,1.2,5.5,"#1f1f22"],
  ["side table",1.6,1.6,2,"#b88a5a","round"],["ottoman",2,2,1.4,"#8fa58a"],["sideboard",5,1.5,2.8,"#6b4a33"],
  ["wardrobe",4,2,6.5,"#d9c3a0"],["bench",4,1.4,1.5,"#b88a5a"],["crib",4.5,2.5,3.3,"#f1efea"],
  ["kitchen island",6,3,3,"#36455c"],["trash can",1.1,1.1,2.1,"#b9bcc0"],["coat rack",1.6,1.6,5.8,"#3a2e26"],
  ["cat tree",2,2,4.5,"#d8cfc0"],["dog bed",3,2.4,.8,"#8a7a6a"],["treadmill",6,2.8,4.4,"#2f3034"],
  ["wall tv",4.6,.35,6.2,"#111114"],["bar cart",2.6,1.5,2.9,"#b89a5a"],["shoe rack",2.6,1.1,1.7,"#8a6a4a"],
  ["desk with hutch",4.5,2,2.5,"#b88a5a","hutch"],["bunk bed",3.4,6.6,5.6,"#6c7a8c","bunk"],["chaise sectional",8.5,5.5,2.8,"#9aa3ad","chaise"],
  ["round rug",6,6,.05,"#d8cfc0","round"],["runner rug",2.5,8,.05,"#8aa0b8","runner"],
  ["vase",.45,.45,1.5,"#e9e4da"],["book stack",.8,.6,.35,"#2f3e5c"],["candles",.6,.35,.55,"#efe8da"],["bowl",.9,.9,.3,"#b8735a"],
  ["picture frame",.6,.15,.75,"#1f1f22"],["table lamp",1.1,1.1,2.1,"#e9e4da"],["small plant",.6,.6,1.1,"#4d7a52","succulent"],
  ["tray",1.2,.7,.1,"#8a6a4a"],["speaker",.4,.4,.65,"#4a4c52"],["mug",.3,.3,.33,"#e9e4da"],["floor basket",1.4,1.4,1.4,"#c8a878"],["blanket ladder",1.7,.6,5.4,"#b88a5a"]
].map(([n,w,d,h,c,s])=>s?{n,w,d,h,c,s}:{n,w,d,h,c});
const SEAT=/chair|stool/i,SURF=/table|desk|counter|peninsula|island|bar(?! stool)/i;
const tuck=(a,b)=>(SEAT.test(a.n)&&SURF.test(b.n)&&!SEAT.test(b.n))||(SEAT.test(b.n)&&SURF.test(a.n)&&!SEAT.test(a.n));
/* hung on the wall above other things: never overlaps, blocks doors or walking, no floor shadow */
const isMount=f=>/wall tv/i.test(f.n||"");
const isTop=f=>/monitor|laptop|keyboard|\bmouse\b|desk lamp|desk plant|printer|vase|book stack|candle|bowl|picture frame|table lamp|small plant|\btray\b|speaker|\bmug\b/i.test(f.n||"");
function surfaceUnder(f){const cx=f.x+f.w/2,cy=f.y+f.d/2;let e=0;
  plan().furn.forEach(g=>{if(g===f||isTop(g)||isRug(g)||isMount(g)||/chair|stool|lamp|plant/i.test(g.n))return;
    let px=cx,py=cy;if(g.a){const t=-g.a*Math.PI/180,gx=g.x+g.w/2,gy=g.y+g.d/2,c=Math.cos(t),sn=Math.sin(t);px=gx+(cx-gx)*c-(cy-gy)*sn;py=gy+(cx-gx)*sn+(cy-gy)*c}   // turned desk: look in its own frame
    if(px>=g.x&&px<=g.x+g.w&&py>=g.y&&py<=g.y+g.d)e=Math.max(e,g.h||1)});return Math.max(e,shelfUnder(cx,cy))}
const ART_CAT=[{n:"mirror",w:2,h:3},{n:"small art",w:1.5,h:2},{n:"medium art",w:2.5,h:3},{n:"large art",w:4,h:3},{n:"wide art",w:5,h:2},
  {n:"wall shelf",t:"shelf",w:3,h:.3,y:4.5},{n:"wall clock",t:"clock",w:1.2,h:1.2,y:6.5},{n:"string lights",t:"lights",w:6,h:.8,y:7}];
const FRAMES=[["black","#1f1f22"],["white","#f2f0ec"],["oak","#b88a5a"],["walnut","#6b4a33"],["brass","#b89a5a"]];
const FLOORS=["wood","chevron","vinyl","carpet","tile","marble","concrete"],T=0.2,HT=T/2,FLOOR=.12;
const clone=o=>JSON.parse(JSON.stringify(o));
/* fill in missing parts of older saved plans (doors, art) and upgrade old door formats */
const fixPlan=p=>{p.rooms=p.rooms||[];p.furn=p.furn||[];if(!(p.ch>=6&&p.ch<=20))p.ch=8;
  if(!Array.isArray(p.open)){p.open=clone(OPEN_DEF);p.ov=4}
  if(!Array.isArray(p.art))p.art=[];
  p.art.forEach(a=>{if(!roomOnSide(p,a.o,a.k,a.c,a.side)&&roomOnSide(p,a.o,a.k,a.c,-a.side))a.side=-a.side});
  if((p.ov||1)<3){p.open=p.open.filter(d=>d.t!=="window");p.ov=3}
  if(p.ov<4){p.open.forEach(d=>{if(/no wall/.test(d.n||""))d.nowall=true});p.ov=4}
  {const n=Math.round(+p.nor/45)*45%360;if(n>0)p.nor=n;else delete p.nor}   // which way the top of the plan faces, for the time of day view
  {const ok=q=>q&&isFinite(q.x)&&isFinite(q.y);const t=Array.isArray(p.tape)?p.tape.filter(L=>L&&ok(L.a)&&ok(L.b)).slice(0,100):[];if(t.length)p.tape=t;else delete p.tape}   // pinned tape lines
  return p};
/* ---------- joined rooms ----------
   a room that isn't a plain box (an L, a U, a notch) is several boxes with the same id in r.j. the wall between two of them is
   opened by a no-wall opening marked jn. those are worked out again from the boxes on every build, so nothing can leave them stale */
const matesOf=(p,r)=>r&&r.j?p.rooms.filter(q=>q.j===r.j):[r];
const leadOf=(p,r)=>matesOf(p,r).reduce((a,b)=>b.w*b.d>a.w*a.d?b:a);          // the biggest box: it carries the name tag
const soloRooms=p=>p.rooms.filter(r=>!r.j||leadOf(p,r)===r);                   // each room once
function joints(p){const out=[],e=.012,R=p.rooms.filter(r=>r.j);
  R.forEach(a=>R.forEach(b=>{if(a===b||a.j!==b.j)return;
    if(Math.abs(a.x+a.w-b.x)<e){const lo=Math.max(a.y,b.y),hi=Math.min(a.y+a.d,b.y+b.d);if(hi-lo>.02)out.push({j:a.j,o:"v",k:b.x,a:lo,b:hi})}
    if(Math.abs(a.y+a.d-b.y)<e){const lo=Math.max(a.x,b.x),hi=Math.min(a.x+a.w,b.x+b.w);if(hi-lo>.02)out.push({j:a.j,o:"h",k:b.y,a:lo,b:hi})}}));return out}
function syncJoins(p){const had=(p.open||[]).some(d=>d.jn);if(!had&&!p.rooms.some(r=>r.j))return;
  const J=joints(p),was=sel&&sel.k==="open"&&p===plan()?p.open[sel.i]:null;
  p.open=(p.open||[]).filter(d=>!d.jn&&!(d.nowall&&J.some(q=>q.o===d.o&&Math.abs(q.k-d.k)<.05&&d.c-d.w/2>=q.a-.05&&d.c+d.w/2<=q.b+.05)));
  J.forEach(q=>p.open.push({t:"opening",o:q.o,k:q.k,c:+((q.a+q.b)/2).toFixed(4),w:+(q.b-q.a).toFixed(4),nowall:true,jn:1,n:"joined room (no wall)"}));
  if(was){const i=p.open.indexOf(was);sel=i<0?null:{k:"open",i}}}
/* does the opening d end (at e) in the middle of a joined room, away from every wall? */
function midRoom(p,d,e){const h=d.o==="h",q=.05;return[[-q,-q],[q,-q],[-q,q],[q,q]].every(([u,v])=>{const x=(h?e:d.k)+u,y=(h?d.k:e)+v;return p.rooms.some(r=>r.j&&x>r.x&&x<r.x+r.w&&y>r.y&&y<r.y+r.d)})}
/* inside area of a whole room: its boxes, plus the strip where the wall between them would be */
const roomArea=(p,r)=>matesOf(p,r).reduce((s,q)=>s+ISZ(q.w)*ISZ(q.d),0)+(r.j?joints(p).filter(q=>q.j===r.j).reduce((s,q)=>s+T*Math.max(0,q.b-q.a-T),0):0);
const planArea=p=>soloRooms(p).reduce((s,r)=>s+roomArea(p,r),0);
/* ---------- where the 1 ft grid goes ----------
   each room counts from its own inside walls (top left), so a room that is 12 ft inside shows 12 whole squares. one origin for the
   whole plan can't do that: every wall is T thick, so each next room would be off by a bit more. a joined room is one room with one
   grid. only math here, in plan feet, so tests can check it. gridBuild draws it */
const gridStep=()=>MET?50/CM:1;
const gridRooms=p=>soloRooms(p).map(r=>{const B=matesOf(p,r);return{r,B,x:Math.min(...B.map(q=>q.x))+HT,y:Math.min(...B.map(q=>q.y))+HT}});
const gridAt=(a,b,o,G=gridStep())=>{const out=[];for(let k=Math.ceil((a-o)/G-1e-3);k<=Math.floor((b-o)/G+1e-3);k++)out.push(o+k*G);return out};
/* the stretches of a line that are inside a room, wall face to wall face. o "h": the line runs along x, at y = k */
function gridRuns(B,o,k){const[a,w,c,d]=o==="h"?["x","w","y","d"]:["y","d","x","w"],e=.002,out=[];
  B.filter(q=>k>q[c]-e&&k<q[c]+q[d]+e).map(q=>[q[a],q[a]+q[w]]).sort((m,n)=>m[0]-n[0]).forEach(([s,t])=>{const l=out[out.length-1];if(l&&s<=l[1]+.012)l[1]=Math.max(l[1],t);else out.push([s,t])});
  return out.map(([s,t])=>[s+HT,t-HT])}
/* floor lines of one room. a line needs floor on both its sides, so it stops at the face of a wall that sticks into the room */
function gridFloor(R){const out=[];["v","h"].forEach(o=>{const[c,d]=o==="v"?["x","w"]:["y","d"];
    gridAt(R[c],Math.max(...R.B.map(q=>q[c]+q[d]))-HT,R[c]).forEach(k=>{const A=gridRuns(R.B,o,k-HT),Z=gridRuns(R.B,o,k+HT);
      A.forEach(m=>Z.forEach(n=>{const a=Math.max(m[0],n[0]),b=Math.min(m[1],n[1]);if(b-a>.02)out.push({o,k,a,b})}))})});return out}
/* side s of a wall piece: which stretch belongs to which room, and where that room's floor lines meet it */
const gridWall=(L,w,s)=>L.flatMap(R=>gridRuns(R.B,w.o,w.k+s*(HT+.01)).map(([a,b])=>[Math.max(a,w.a),Math.min(b,w.b)]).filter(([a,b])=>b-a>.02).map(([a,b])=>({a,b,at:gridAt(a,b,w.o==="h"?R.x:R.y)})));
/* ruler numbers: every foot (every meter), outside each room's top and left wall where no other room is in the way */
function gridNums(p,L){const out=[],RS=MET?100/CM:1,room=(x,y)=>p.rooms.some(q=>x>=q.x&&x<=q.x+q.w&&y>=q.y&&y<=q.y+q.d);
  L.forEach(R=>[["x","w","y","d"],["y","d","x","w"]].forEach(([a,w,c,d])=>gridAt(R[a]+RS,Math.max(...R.B.map(q=>q[a]+q[w]))-HT,R[a],RS).forEach(v=>{
    const q=R.B.filter(q=>v>=q[a]&&v<=q[a]+q[w]).sort((m,n)=>m[c]-n[c])[0];if(!q)return;
    const x=a==="x"?v:q.x-.45,y=a==="x"?q.y-.4:v;if(!room(x,y))out.push({n:Math.round((v-R[a])/RS),x,y,top:a==="x"})})));return out}
/* room sizes are INSIDE sizes, wall face to wall face. walls are T thick and sit centered on room edges,
   so a room's inside is w - T. ISZ = the inside size people see and type.
   expandPlan takes a layout typed as inside sizes (rooms touching, no space for walls) and makes every room
   T bigger. each room slides right by T for every room left of it in its row, and down by T for every room
   above it in its column, so neighbors still touch. furniture, doors and art keep their spot against the
   nearest wall of their room. plans made this way are marked iw:1. */
const ISZ=v=>+(v-T).toFixed(4);
/* ---------- units ----------
   plans always store feet, so switching units never changes a plan. metric only changes what you see
   and how a typed size is read. 1 ft is exactly 30.48 cm, so a size typed in cm comes back the same.
   the choice is per browser (apt3d-units), first set from the browser's language: us english gets feet. */
var MET=(()=>{try{const s=localStorage.getItem("apt3d-units");if(s==="m"||s==="ft")return s==="m"}catch(e){}
  const l=String(navigator.language||"en-US").toLowerCase();return!(l==="en"||/^(en-us|en-lr|my)(-|$)/.test(l))})();
const CM=30.48;
const trim0=t=>t.indexOf(".")<0?t:t.replace(/0+$/,"").replace(/\.$/,"");
/* metric text: under 1 m (or a cm field) in cm, else m. fine: to the mm (cards, labels). whole: to the cm (tape, pdf) */
function fmtMet(v,u,whole){const k=whole?1:10,cm=Math.round(Math.abs(v)*CM*k)/k,sg=v<0&&cm?"-":"";
  if(u==="in"||cm<100)return sg+trim0(cm.toFixed(whole?0:1))+" cm";return sg+trim0((cm/100).toFixed(whole?2:3))+" m"}
const fmtArea=(sf,dp)=>MET?trim0((sf*.09290304).toFixed(1))+" m²":(dp?Math.round(sf*10)/10:Math.round(sf).toLocaleString())+" sq ft";
/* metric steps land on whole cm: n steps of cm from the nearest grid line */
const mStep=(v,n,cm)=>(Math.round(v*CM/cm)+n)*cm/CM;
function expandPlan(p){
  const R=p.rooms,e=1e-3,r4=v=>+v.toFixed(4);
  const old=R.map(r=>({x:r.x,y:r.y,w:r.w,d:r.d}));
  const sh=old.map(r=>({x:T*old.filter(q=>q.x+q.w<=r.x+e&&q.y<r.y+r.d/2&&q.y+q.d>r.y+r.d/2).length,
                        y:T*old.filter(q=>q.y+q.d<=r.y+e&&q.x<r.x+r.w/2&&q.x+q.w>r.x+r.w/2).length}));
  const roomAt=(x,y)=>{let i=old.findIndex(r=>x>=r.x-e&&x<=r.x+r.w+e&&y>=r.y-e&&y<=r.y+r.d+e);return i};
  /* map a span [a,a+len] on axis "x" or "y" inside room i: ends on the room's walls stick to them, else it keeps its nearer wall */
  const span=(i,ax,a,len)=>{const r=old[i],lo=r[ax],hi=r[ax]+(ax==="x"?r.w:r.d),s=sh[i][ax],b=a+len;
    const na=Math.abs(a-lo)<e?lo+s:Math.abs(a-hi)<e?hi+s+T:null,nb=Math.abs(b-lo)<e?lo+s:Math.abs(b-hi)<e?hi+s+T:null;
    if(na!=null&&nb!=null)return [na,nb-na];
    if(nb!=null)return [nb-len,len];if(na!=null)return [na,len];
    const c=a+len/2;return [a+s+(c-lo>hi-c?T:0),len]};
  /* a wall line k on axis ax, seen from room i */
  const line=(i,ax,k)=>{const r=old[i],lo=r[ax],s=sh[i][ax];return Math.abs(k-lo)<e?lo+s:lo+(ax==="x"?r.w:r.d)+s+T};
  (p.furn||[]).forEach(f=>{const i=roomAt(f.x+f.w/2,f.y+f.d/2);if(i<0)return;f.x=r4(span(i,"x",f.x,f.w)[0]);f.y=r4(span(i,"y",f.y,f.d)[0])});
  (p.open||[]).forEach(d=>{const h=d.o==="h",i=[1,-1].map(sd=>h?roomAt(d.c,d.k+sd*.3):roomAt(d.k+sd*.3,d.c)).find(j=>j>=0);if(i==null)return;
    const along=h?"x":"y",[na,nw]=span(i,along,d.c-d.w/2,d.w);d.k=r4(line(i,h?"y":"x",d.k));d.c=r4(na+nw/2);d.w=r4(nw)});
  (p.art||[]).forEach(a=>{const h=a.o==="h",sd=a.side||1,i=h?roomAt(a.c,a.k+sd*.3):roomAt(a.k+sd*.3,a.c);if(i<0)return;
    const along=h?"x":"y";a.k=r4(line(i,h?"y":"x",a.k));a.c=r4(span(i,along,a.c-a.w/2,a.w)[0]+a.w/2)});
  R.forEach((r,i)=>{r.x=r4(r.x+sh[i].x);r.y=r4(r.y+sh[i].y);r.w=r4(r.w+T);r.d=r4(r.d+T)});
  p.iw=1;return p}

let FRESH=false;
let GRP=new Set();   // shift-click: more pieces picked together. sel stays the one the card shows; dragging any of them moves all
let P={},cur="",sel=null,hist=[],redo=[],redoBak=null,dirty=false,drag=null;
const planOk=p=>!!p&&["rooms","furn","open","art"].every(k=>p[k]==null?k!=="rooms":Array.isArray(p[k])&&p[k].every(o=>o&&typeof o==="object"));
let seenRaw=null;   // the saved text as this tab last read or wrote it
try{seenRaw=localStorage.getItem("apt3d-v3");const s=JSON.parse(seenRaw);if(s&&s.P){P=s.P;cur=s.cur}}catch(e){}
/* one damaged plan used to stop the whole page from opening. leave it out and put it aside, so nothing is lost for good.
   only the damaged part: a second copy of everything could fill the storage */
{const bad={};Object.keys(P).forEach(id=>{const was=JSON.stringify(P[id]);try{if(!planOk(P[id]))throw 0;fixPlan(P[id])}catch(e){bad[id]=was;delete P[id]}});
  const aside=Object.keys(bad).length?JSON.stringify(bad):seenRaw&&!Object.keys(P).length?seenRaw:"";
  if(aside)try{localStorage.setItem("apt3d-broken",aside)}catch(e){}}
if(!Object.keys(P).length){
  FRESH=true;
  let old=null;try{old=JSON.parse(localStorage.getItem("apt3d-v2"))}catch(e){}
  P={a:Object.assign({name:"Plan A"},fixPlan(old&&Array.isArray(old.rooms)?old:expandPlan(fixPlan(clone(LISTING)))))};cur="a";
}
/* plan names: no stacked "(file)" / "(shared)" tags, no two names the same, and no two plans with the same name and the exact same layout.
   the older plan wins, so a re-imported copy just points back at the one you have. returns the ids it dropped */
const bareName=n=>String(n||"plan").replace(/(\s*\((file|shared|ai|copy)\))+\s*$/i,"").trim().slice(0,40)||"plan";
const stab=v=>Array.isArray(v)?"["+v.map(stab).join()+"]":v&&typeof v==="object"?"{"+Object.keys(v).filter(k=>v[k]!==undefined&&k!=="name").sort().map(k=>JSON.stringify(k)+":"+stab(v[k])).join()+"}":JSON.stringify(v);
function tidyPlans(){const seen=new Map(),used=new Set(),gone=[];
  Object.keys(P).forEach(id=>{const p=P[id],sg=bareName(p.name)+"|"+stab(p);   // same name and same layout: a copy made by importing twice, not one you made with duplicate
    if(seen.has(sg)){gone.push(id);if(cur===id)cur=seen.get(sg);delete P[id];return}seen.set(sg,id);
    let n=bareName(p.name),k=2;const b=n.slice(0,36);while(used.has(n))n=b+" "+k++;p.name=n;used.add(n)});
  return gone}
tidyPlans();
if(!P[cur])cur=Object.keys(P)[0];
const planStrs=()=>Object.fromEntries(Object.keys(P).map(id=>[id,JSON.stringify(P[id])]));
let seenP=FRESH?{}:planStrs();   // each plan as it was then, to tell which side changed it
let PREVIEW=null;   // a scene shown behind the start screen, never saved
const plan=()=>PREVIEW||P[cur];

const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,m=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[m]));
/* two lines of text keep the box as wide as it can get, with empty sides. so measure the text and hug it */
const msgFit=m=>{m.style.width="";const g=document.createRange();g.selectNodeContents(m);const L=[...g.getClientRects()],c=getComputedStyle(m);
  if(L.some(b=>b.top>L[0].top+4))m.style.width=Math.ceil(Math.max(...L.map(b=>b.right))-Math.min(...L.map(b=>b.left))+parseFloat(c.paddingLeft)+parseFloat(c.paddingRight)+1)+"px"};
const msg=(t,ms)=>{const m=$("msg");m.textContent=String(t).replace(/ · /g,"\u00a0· ");   // a new line never starts with the dot
  m.classList.remove("act");msgFit(m);m.classList.add("on");clearTimeout(msg.t);msg.t=setTimeout(()=>m.classList.remove("on"),ms||2200)};
/* phones get no keyboard tip, so once: how to move around with fingers */
function touchTip(delay){if(!TOUCH)return;try{if(localStorage.getItem("apt3d-ttip2"))return}catch(e){return}
  setTimeout(()=>{if((window.FP&&FP.on)||WALK||sel||$("msg").matches(".on.act"))return;try{if(localStorage.getItem("apt3d-ttip2"))return;localStorage.setItem("apt3d-ttip2","1")}catch(e){return}   // drawing the floor plan: these are the 3d gestures, so wait
    msg("drag to turn · hold\u00a0a\u00a0piece\u00a0to\u00a0move\u00a0it · double\u00a0tap\u00a0a\u00a0room\u00a0to\u00a0fly\u00a0in",6000);
    addEventListener("click",()=>{if(/^drag to turn/.test($("msg").textContent))$("msg").classList.remove("on")},{once:true,capture:true})   /* first tap: the tip did its job, and it would sit on top of the panel that opens */},delay||0)}
const floorOf=r=>r.f||(/bath|laundry/i.test(r.n)?"tile":/kitchen|entry/i.test(r.n)?"wood":"carpet");
const isRug=f=>/rug/i.test(f.n);
// undo snapshots: photos are stored once in IMGR and referenced by id, so 80 snapshots don't copy every photo
const IMGI=new Map(),IMGR=[];
const histEnc=p=>JSON.stringify(p,(k,v)=>{if(k==="img"&&typeof v==="string"&&v.length>256){let i=IMGI.get(v);if(i===undefined){i=IMGR.push(v)-1;IMGI.set(v,i)}return"\u0001"+i}return v});
const histDec=s=>JSON.parse(s,(k,v)=>k==="img"&&typeof v==="string"&&v[0]==="\u0001"?IMGR[+v.slice(1)]:v);
function snap(){hist.push(histEnc(plan()));if(hist.length>80)hist.shift();redoBak=redo;redo=[]}
function updUR(){const u=$("undo"),r=$("redoB");if(u)u.classList.toggle("off",!hist.length&&!goneOk());if(r)r.classList.toggle("off",!redo.length);if(typeof renderHist==="function")renderHist()}

/* ---------- saving: this device + shared db ---------- */
let db=null,remoteReady=false,remoteEmpty=false,saveT=null;
function status(t,c){const s=$("status");s.textContent=t;s.className=c||""}
/* this device's copy. browsers cap this storage (~5 MB) and wall-art photos fill it fastest.
   a failed save has to say so: the status turns red, and a message explains (again every minute while it keeps failing; phones hide the status) */
let saveFail=0;
function saveLocal(){
  try{const now=localStorage.getItem("apt3d-v3");if(now&&now!==seenRaw)mergeSaved(now);
    const S=planStrs(),raw=`{"P":{${Object.keys(S).map(id=>JSON.stringify(id)+":"+S[id]).join()}},"cur":${JSON.stringify(cur)}}`;
    localStorage.setItem("apt3d-v3",raw);seenRaw=raw;seenP=S;
    if(saveFail){saveFail=0;status(db&&remoteReady?"saved · shareable":"saved on this device",db&&remoteReady?"ok":"");msg("saving works again")}
    return true}
  catch(e){status("not saved · storage full","bad");
    if(Date.now()-saveFail>60000)msg("couldn't save on this device · its storage is full. use backup → save file now, then remove some wall-art photos",9000);
    saveFail=saveFail&&Date.now()-saveFail<=60000?saveFail:Date.now();return false}}
/* two tabs open: each one used to save its own list over the other's, so plans went missing. now a tab takes in what the other saved.
   a plan changed only there: theirs. changed here too: ours. deleted on one side and not changed on the other: gone */
const midEdit=()=>busy()||cardTyping||!!(window.FP&&FP.drag);
function mergeSaved(raw){
  let d;try{d=JSON.parse(raw).P}catch(e){return}if(!d||typeof d!=="object")return;
  const next={},was={},mine=FRESH?{}:planStrs(),hold=midEdit();
  Object.keys(d).forEach(id=>{try{if(!planOk(d[id]))return;fixPlan(d[id])}catch(e){return}
    was[id]=JSON.stringify(d[id]);
    if(!mine[id]){if(!seenP[id]||FRESH||was[id]!==seenP[id])next[id]=d[id]}
    else next[id]=mine[id]!==seenP[id]||mine[id]===was[id]||(hold&&id===cur)?P[id]:d[id]});
  Object.keys(mine).forEach(id=>{if(!was[id]&&(mine[id]!==seenP[id]||(hold&&id===cur)))next[id]=P[id]});
  if(!Object.keys(next).length)return;
  const swap=next[cur]!==P[cur];
  if(swap){if(next[cur]&&!PREVIEW&&!FRESH)snap();else{hist=[];redo=[]}sel=null;GRP.clear()}   // undo still goes back to what was here
  P=next;seenRaw=raw;seenP=was;if(!P[cur])cur=Object.keys(P)[0];
  if(FRESH){FRESH=false;$("stX").hidden=false}   // not a first visit anymore: the start screen can close, and adding a plan keeps these
  setTimeout(()=>{planUI();if(swap&&!PREVIEW){if(window.FP)FP.sel=null;build();renderCard()}});
}
let pullT=null;
function pullSaved(){clearTimeout(pullT);if(midEdit()){pullT=setTimeout(pullSaved,800);return}   // not under someone's finger
  try{const now=localStorage.getItem("apt3d-v3");if(now&&now!==seenRaw)mergeSaved(now)}catch(e){}}
addEventListener("storage",e=>{if(e.key==="apt3d-v3")pullSaved();else if(e.key==="apt3d-home"&&e.newValue&&$("homeI").hidden){HOME=e.newValue;showHome()}});
addEventListener("pageshow",e=>{if(e.persisted)pullSaved()});   // back button: the page wakes up as it was left
// edits come in bursts (held arrow keys, typing sizes): write this device's copy once they settle, and always before the page goes away
let localT=null;
function flushLocal(){if(localT){clearTimeout(localT);localT=null;saveLocal()}}
addEventListener("pagehide",flushLocal);
document.addEventListener("visibilitychange",()=>{if(document.hidden)flushLocal();else pullSaved()});
const PEND=new Set();   // plans changed since the last online save (a file can add several at once)
function persist(){
  updUR();   // a step was just added: undo lights up, and an open history list shows it
  if(typeof afSoon==="function")afSoon();   // auto-save file, when one is linked
  clearTimeout(localT);localT=setTimeout(()=>{localT=null;saveLocal()},250);
  if(!db||!remoteReady)return;
  if(P[cur])PEND.add(cur);dirty=true;status("saving…","busy");clearTimeout(saveT);
  saveT=setTimeout(async()=>{
    const ids=remoteEmpty?Object.keys(P):[...PEND].filter(id=>P[id]);remoteEmpty=false;PEND.clear();
    try{
      for(const id of ids)await db.doc("plans/"+id).set(Object.assign({id},clone(P[id]),{t:Date.now()}));
      status("saved · shareable","ok");
    }catch(e){ids.forEach(id=>PEND.add(id));status("could not save online · kept on this device","")}
    dirty=false;
  },700);
}
(async()=>{
  if(!(window.claude&&claude.use))return;
  try{db=await claude.use("db")}catch(e){db=null}
  if(!db){status("saved on this device");return}
  status("connecting…","busy");
  try{db.doc("meta/home").get().then(sn=>{const v=sn&&sn.exists&&sn.data();if(v&&typeof v.name==="string"&&v.name.trim()){HOME=v.name.trim().slice(0,40);try{localStorage.setItem("apt3d-home",HOME)}catch(e){}showHome()}}).catch(()=>{})}catch(e){}
  const to=setTimeout(()=>status("offline · saving on this device"),10000);
  try{
    db.collection("plans").onSnapshot(sn=>{
      clearTimeout(to);
      const docs=sn.docs||[],cached=sn.metadata&&sn.metadata.fromCache;
      if(!docs.length){if(!cached){remoteReady=true;remoteEmpty=true;status("ready to share · make a change to save","ok")}return}
      remoteReady=true;remoteEmpty=false;
      const next={};
      docs.forEach(d=>{const v=d.data()||{},id=String(v.id||d.id||"");if(!id)return;
        next[id]=fixPlan({name:String(v.name||"plan"),rooms:clone(v.rooms||[]),furn:clone(v.furn||[]),open:Array.isArray(v.open)?clone(v.open):undefined,art:Array.isArray(v.art)?clone(v.art):undefined,ov:v.ov,ch:v.ch,iw:v.iw?1:undefined,nor:v.nor,tape:Array.isArray(v.tape)?clone(v.tape):undefined})});
      if((dirty||drag)&&P[cur])next[cur]=P[cur];
      Object.keys(P).forEach(id=>{if(!next[id]&&dirty&&id===cur)next[id]=P[id]});
      P=next;tidyPlans().forEach(id=>{if(!dirty)db.doc("plans/"+id).delete().catch(()=>{})});if(!P[cur]){cur=Object.keys(P)[0];sel=null}
      if(FRESH){FRESH=false;const st=$("start");if(st)st.hidden=true}
      if(!dirty)status("saved · shareable","ok");
      saveLocal();
      planUI();build();renderCard();
    },()=>{clearTimeout(to);status("saved on this device")});
  }catch(e){clearTimeout(to);status("saved on this device")}
})();

/* ---------- home name + stats ---------- */
const HOME_DEF="My Apartment";let HOME=HOME_DEF;try{HOME=localStorage.getItem("apt3d-home")||HOME}catch(e){}
const isDefHome=h=>/^my apartment$/i.test(String(h||"").trim());   // the old default was "My apartment"
function showHome(){if(isDefHome(HOME))HOME=HOME_DEF;$("homeN").textContent=HOME;setTitle()}
/* browser tab: place · open plan (falls back to the site name before a plan exists) */
function setTitle(){let n="";try{n=P&&P[cur]?bareName(plan().name):""}catch(e){}document.title=(HOME||HOME_DEF)+" · "+(n||"apartment planner")}
function editHome(){const i=$("homeI");i.value=HOME;i.hidden=false;$("homeN").hidden=true;i.focus();i.select()}
function endHome(ok){const i=$("homeI");if(i.hidden)return;if(ok&&i.value.trim()){HOME=i.value.trim().slice(0,40);try{localStorage.setItem("apt3d-home",HOME)}catch(e){}if(typeof afSoon==="function")afSoon();
  if(db&&remoteReady)db.doc("meta/home").set({name:HOME}).catch(()=>{})}i.hidden=true;$("homeN").hidden=false;showHome()}
$("homeN").onclick=editHome;$("homeN").onkeydown=e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();editHome()}};
$("homeI").addEventListener("keydown",e=>{if(e.key==="Enter")endHome(true);if(e.key==="Escape")endHome(false)});
$("homeI").addEventListener("blur",()=>endHome(true));
function statsLine(){const p=plan(),area=planArea(p),SR=soloRooms(p),beds=SR.filter(r=>/bed/i.test(r.n)).length,baths=SR.filter(r=>/bath/i.test(r.n)).length,items=p.furn.length+(p.art||[]).length;
  $("hstats").textContent=!p.rooms.length?"":`${fmtArea(area)} · ${beds} bed · ${baths} bath · ${items} item${items===1?"":"s"}`}
showHome();

/* ---------- plan picker ---------- */
function planUI(){
  $("plan").innerHTML=Object.entries(P).map(([id,p])=>`<option value="${esc(id)}"${id===cur?" selected":""}>${esc(p.name)}</option>`).join("");
  $("plan").title=`plan: ${plan().name}. pick another layout of this apartment`;setTitle();
}
$("plan").onchange=e=>{cur=e.target.value;sel=null;hist=[];redo=[];persistLocal();build();frame(false);renderCard()};
function persistLocal(){clearTimeout(localT);localT=null;saveLocal()}
$("newP").onclick=()=>{
  const id="p"+Date.now().toString(36),n=Object.keys(P).length;
  P[id]=clone(plan());P[id].name=plan().name+" copy";{const used=new Set(Object.values(P).filter(q=>q!==P[id]).map(q=>q.name));let k=2;while(used.has(P[id].name))P[id].name=plan().name.slice(0,30)+" copy "+k++}cur=id;sel=null;hist=[];redo=[];
  planUI();persist();build();renderCard();msg(`made "${P[id].name}" · a copy you can change`);
};
$("renP").onclick=()=>{const i=$("pname");i.value=plan().name;i.hidden=false;$("plan").hidden=true;i.focus();i.select()};
function endRename(ok){const i=$("pname");if(i.hidden)return;if(ok&&i.value.trim()){plan().name=i.value.trim().slice(0,40);tidyPlans();persist()}i.hidden=true;$("plan").hidden=false;planUI()}
$("pname").addEventListener("keydown",e=>{if(e.key==="Enter")endRename(true);if(e.key==="Escape")endRename(false)});
$("pname").addEventListener("blur",()=>endRename(true));
let delArm=0,delId=null;   // the second tap only counts for the plan the first tap named
$("delP").onclick=async()=>{
  if(Object.keys(P).length<2){msg("keep at least one plan");return}
  if(Date.now()-delArm>3000||delId!==cur){delArm=Date.now();delId=cur;$("delP").classList.add("arm");msg(`tap the trash again to delete "${plan().name}"`);setTimeout(()=>$("delP").classList.remove("arm"),3000);return}
  const id=cur;delArm=0;GONE={id,p:P[id],keys:Object.keys(P),hist,redo,t:Date.now()};delete P[id];cur=Object.keys(P)[0];sel=null;hist=[];redo=[];$("delP").classList.remove("arm");
  persistLocal();planUI();build();renderCard();
  msg(`"${GONE.p.name}" deleted`,GONE_MS);
  {const b=document.createElement("button");b.textContent="undo";b.onclick=unDelete;$("msg").style.width="";$("msg").append(b);$("msg").classList.add("act")}
  setTimeout(updUR,GONE_MS+50);
  if(db&&remoteReady){try{await db.doc("plans/"+id).delete()}catch(e){}}
};
/* a deleted plan can come back for 10 seconds: the button in the message, or undo. same spot in the menu, with its own undo steps */
const GONE_MS=10000;let GONE=null;
const goneOk=()=>!!GONE&&Date.now()-GONE.t<GONE_MS;
function unDelete(){if(!goneOk())return;const g=GONE;GONE=null;
  const all={...P,[g.id]:g.p},next={};g.keys.concat(Object.keys(all)).forEach(k=>{if(all[k])next[k]=all[k]});
  P=next;cur=g.id;sel=null;hist=g.hist;redo=g.redo;planUI();persist();persistLocal();build();if(!(window.FP&&FP.on))frame(false);renderCard();msg(`"${g.p.name}" is back`)}

/* ---------- 3d ---------- */
const view=$("view");
if(!window.THREE){$("load").textContent="3d engine did not load · check connection and reload";throw new Error("no three")}
const TOUCH=matchMedia("(hover:none) and (pointer:coarse)").matches,PHONE=TOUCH&&Math.min(screen.width,screen.height)<600;
let renderer;
/* the log depth buffer writes depth by hand for every dot, so a phone chip can't skip dots that end up hidden behind others: it paints
   them all. a plain 24 bit one is sharp enough here (about 1/100 in at 60 ft), so phones and tablets use that when they have it */
const newGL=log=>new THREE.WebGLRenderer({antialias:true,alpha:true,logarithmicDepthBuffer:log,powerPreference:"high-performance"});
try{renderer=newGL(!TOUCH);if(TOUCH){const g=renderer.getContext();if(g.getParameter(g.DEPTH_BITS)<24){renderer.dispose();renderer.forceContextLoss();renderer=newGL(true)}}}
catch(e){$("load").textContent="this browser can't show 3d (webgl is off or unsupported). try chrome, edge, firefox or safari, and turn on hardware acceleration.";throw e}
renderer.domElement.addEventListener("webglcontextlost",e=>{e.preventDefault();msg("graphics reset · redrawing…")});
renderer.domElement.addEventListener("webglcontextrestored",()=>{build()});
const FULL_DPR=Math.min(devicePixelRatio,2);
let lowRes=false,lastMove=0,MOVE_DPR=TOUCH?FULL_DPR:Math.min(1.25,FULL_DPR),emaDt=16,lastT=0;   // phones start sharp while moving too, and only go softer if this one can't keep up (tuneRes in fast.js)
renderer.setPixelRatio(FULL_DPR);
renderer.outputEncoding=THREE.sRGBEncoding;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.05;
renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.shadowMap.autoUpdate=false;
let GRID=false;try{GRID=localStorage.getItem("apt3d-grid")==="1"}catch(e){}
let HOVL=null,MSIG=null;   // measure list: hovered line, last drawn list
let VIEW=false,WALK=false,hov=null,hovSaved=[],hovPend=null;const showLabels=()=>WALK?false:$("lbl").checked;
let needs=true;const req=()=>{needs=true},reqS=()=>{needs=true;renderer.shadowMap.needsUpdate=true};
view.appendChild(renderer.domElement);$("load").remove();
/* sharper floors at low angles. 16x costs real time on weak graphics chips for a change you can barely see over 8x (4x on phones) */
const ANISO=Math.min(renderer.capabilities.getMaxAnisotropy(),PHONE?4:8);
const scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(38,1,1,400);
const ctl=new THREE.OrbitControls(cam,renderer.domElement);
/* no browser right-click menu over the 3d view (right-drag slides the camera); text boxes keep theirs */
view.addEventListener("contextmenu",e=>{if(!e.target.closest("input,textarea,[contenteditable]"))e.preventDefault()});
ctl.addEventListener("change",()=>{needs=true});ctl.autoRotateSpeed=.7;ctl.enableDamping=true;ctl.dampingFactor=.08;ctl.zoomSpeed=.3;   /* the wheel sets its own below. pinch gets 1, so the room follows your fingers */
ctl.rotateSpeed=.7;ctl.panSpeed=.7;ctl.maxPolarAngle=Math.PI/2.1;ctl.minDistance=3;ctl.maxDistance=160;
const hemi=new THREE.HemisphereLight(0xffffff,0xc4beb4,0.76);scene.add(hemi);
const sun=new THREE.DirectionalLight(0xfffaf3,.92);   // time of day off: even light from almost straight above, so every room looks the same
sun.position.set(-12,60,18);sun.castShadow=true;sun.shadow.mapSize.set(PHONE?1024:2048,PHONE?1024:2048);sun.shadow.bias=-0.0008;sun.shadow.normalBias=0.035;sun.shadow.radius=4;
Object.assign(sun.shadow.camera,{left:-40,right:40,top:40,bottom:-40,near:1,far:150});scene.add(sun);
const fill=new THREE.DirectionalLight(0xeef2ff,0.32);fill.position.set(30,25,-30);scene.add(fill);
let group=new THREE.Group();scene.add(group);
const lin=h=>new THREE.Color(h||"#cccccc").convertSRGBToLinear();
const ACC=lin("#7690b4"),BAD=lin("#e5484d");

let DOOR_HIT=new Set();
function swingRect(d){const a=d.c-d.w/2,b=d.c+d.w/2,s=d.s||1,r=(d.pair?d.w/2:d.w)*.85,n0=s>0?d.k:d.k-r,n1=s>0?d.k+r:d.k;
  return d.o==="h"?{x0:a,x1:b,y0:n0,y1:n1}:{x0:n0,x1:n1,y0:a,y1:b}}
/* free turn: f.a is an extra turn in degrees (-45 to 45, clockwise seen from above) on top of the quarter turn the back side f.b gives.
   f.x,f.y,f.w,f.d stay the piece's own box. ext(f) is the box a turned piece covers on the floor, which is exact against
   walls and safe for doors; two pieces with a turn are tested corner to corner (separating axes), so they can stand close */
const tilt=f=>f.a?f.a*Math.PI/180:0;
function ext(f){if(!f.a)return f;const t=tilt(f),c=Math.abs(Math.cos(t)),s=Math.abs(Math.sin(t)),w=f.w*c+f.d*s,d=f.w*s+f.d*c;return{...f,x:f.x+f.w/2-w/2,y:f.y+f.d/2-d/2,w,d,a:0}}   // same piece, as the straight box it covers
function corners(f){const t=tilt(f),c=Math.cos(t),s=Math.sin(t),cx=f.x+f.w/2,cy=f.y+f.d/2;
  return[[-1,-1],[1,-1],[1,1],[-1,1]].map(([a,b])=>{const x=a*f.w/2,y=b*f.d/2;return[cx+x*c-y*s,cy+x*s+y*c]})}
function overlapBy(f,g){   // how deep two pieces overlap (the smallest push that would part them); 0 or less = apart
  if(!f.a&&!g.a)return Math.min(Math.min(f.x+f.w,g.x+g.w)-Math.max(f.x,g.x),Math.min(f.y+f.d,g.y+g.d)-Math.max(f.y,g.y));
  const A=corners(f),B=corners(g);let m=Infinity;
  for(const P of[A,B])for(let i=0;i<2;i++){const ax=P[i+1][0]-P[i][0],ay=P[i+1][1]-P[i][1],l=Math.hypot(ax,ay)||1,nx=ax/l,ny=ay/l;
    const a=A.map(q=>q[0]*nx+q[1]*ny),b=B.map(q=>q[0]*nx+q[1]*ny);m=Math.min(m,Math.min(Math.max(...a),Math.max(...b))-Math.max(Math.min(...a),Math.min(...b)))}
  return m}
/* ---------- will it fit through the door ----------
   movers carry a piece so one side goes through last. it fits if the other two sides fit the door's clear opening:
   across the width and up the height. three ways, easiest first: as it sits, tipped on its back, stood on end.
   clear opening = door width minus the open door and its stops (2″, 3½″ for a pair) by 80″ tall (less under a low
   ceiling). checked against the widest door into its room and the widest door in from outside. hallway turns are not */
const BUILTIN=/tub|toilet|vanity|counter|peninsula|sink|stove|shower/i;
const fitsCheck=f=>!isRug(f)&&!isTop(f)&&!isMount(f)&&!BUILTIN.test(f.n||"")&&Math.max(f.w,f.d,f.h)>=2.5;
const doorClear=d=>({w:d.w-(d.pair?3.5:2)/12,h:Math.min(80/12,CH-.35)});
function doorRooms(d){const e=.3,[x,y]=d.o==="h"?[d.c,d.k]:[d.k,d.c];return d.o==="h"?[roomAt(x,y-e),roomAt(x,y+e)]:[roomAt(x-e,y),roomAt(x+e,y)]}
function fitThrough(f,d){const{w:W,h:H}=doorClear(d),s=Math.min(f.w,f.d),L=Math.max(f.w,f.d);
  const end=f.h<L?"stood on end":"on its side",ways=[["as it sits",s,f.h],["as it sits",L,f.h],["tipped on its back",f.h,s],["tipped on its back",L,s],[end,Math.min(f.h,s),L],[end,Math.max(f.h,s),L]];   // [how, across, up], easiest first
  let best=null;for(const[how,a,u]of ways){const room=Math.min(W-a,H-u);if(room>=0)return{ok:true,how,room,d};if(!best||room>best.room)best={ok:false,how,room,d}}
  return best}
function doorFit(f){if(!fitsCheck(f))return null;const p=plan(),rm=roomAt(f.x+f.w/2,f.y+f.d/2);if(!rm)return null;
  const doors=(p.open||[]).filter(d=>d.t==="door"),wid=(a,b)=>doorClear(b).w-doorClear(a).w;
  const own=doors.filter(d=>doorRooms(d).includes(rm)).sort(wid)[0],out=doors.filter(d=>doorRooms(d).includes(undefined)).sort(wid)[0];
  const res=[out&&{...fitThrough(f,out),where:"in from outside"},own&&own!==out&&{...fitThrough(f,own),where:"into this room"}].filter(Boolean);
  if(!res.length)return null;return res.sort((a,b)=>(a.ok-b.ok)||(a.room-b.room))[0]}   // the hardest door decides
const inchTxt=v=>{if(MET)return fmtMet(v,"in");const t=Math.round(v*24)/2;return(t%1?(Math.floor(t)||"")+"½":String(t))+"″"};
function fitBadge(f){const r=doorFit(f);if(!r)return"";const dw=inchTxt(r.d.w);
  if(!r.ok)return`<p class="fit no" title="checked against the clear opening of a ${dw} door: about ${inchTxt(doorClear(r.d).w)} wide by ${inchTxt(doorClear(r.d).h)} tall. corners in hallways are not checked">won't fit through the ${dw} door ${r.where}: ${inchTxt(-r.room)} too big any way you turn it</p>`;
  const tip=r.how==="as it sits"?"":` if it's ${r.how}`,tight=r.room<1/12;
  return`<p class="fit ${tight?"tight":"ok"}" title="checked against the clear opening of a ${dw} door: about ${inchTxt(doorClear(r.d).w)} wide by ${inchTxt(doorClear(r.d).h)} tall. corners in hallways are not checked">${tight?`tight: ${inchTxt(r.room)} to spare through the ${dw} door ${r.where}${tip}`:`fits through the doors${tip}`}</p>`}
function clashes(){
  DOOR_HIT=new Set();
  const p=plan(),bad=new Set(),pad=.3;
  p.furn.forEach((f,i)=>{
    if(isRug(f)||isTop(f)||isMount(f))return;
    const rm=roomAt(f.x+f.w/2,f.y+f.d/2),e=ext(f);
    /* past the room's edge only counts where there is a wall: a piece may stand across an open side (a joined room, no wall to the kitchen),
       as long as its corners are still inside some room */
    if(!rm||(e.x<rm.x+HT-pad&&solidWall("v",rm.x,e.y,e.y+e.d))||(e.y<rm.y+HT-pad&&solidWall("h",rm.y,e.x,e.x+e.w))||(e.x+e.w>rm.x+rm.w-HT+pad&&solidWall("v",rm.x+rm.w,e.y,e.y+e.d))||(e.y+e.d>rm.y+rm.d-HT+pad&&solidWall("h",rm.y+rm.d,e.x,e.x+e.w))
      ||[[e.x+pad,e.y+pad],[e.x+e.w-pad,e.y+pad],[e.x+pad,e.y+e.d-pad],[e.x+e.w-pad,e.y+e.d-pad]].some(([x,y])=>e.w>2*pad&&e.d>2*pad&&!roomAt(x,y)))bad.add(i);
    p.furn.forEach((g,j)=>{if(j<=i||isRug(g)||isTop(g)||isMount(g)||tuck(f,g))return;
      if(overlapBy(f,g)>.15){bad.add(i);bad.add(j)}});
    (p.open||[]).forEach(d=>{if(d.t!=="door")return;const sw=swingRect(d);
      const ox=Math.min(e.x+e.w,sw.x1)-Math.max(e.x,sw.x0),oy=Math.min(e.y+e.d,sw.y1)-Math.max(e.y,sw.y0);
      if(ox>.3&&oy>.3){bad.add(i);DOOR_HIT.add(i)}});
  });
  return bad;
}

let labels=[],BC={cx:0,cy:0},furnObjs=[],BAD_SET=new Set(),WALLS=[];
function doorSwing(d,i,on,wh){
  if(d.pair){doorSwing(Object.assign({},d,{pair:false,c:d.c-d.w/4,w:d.w/2,hg:-1}),i,on,wh);doorSwing(Object.assign({},d,{pair:false,c:d.c+d.w/4,w:d.w/2,hg:1}),i,on,wh);return}
  const {cx,cy}=BC,ud={k:"open",i},hg=d.hg||1,s=d.s||1;
  const ax=d.o==="h"?[1,0]:[0,1],nm=d.o==="h"?[0,1]:[1,0];
  const H=d.o==="h"?[d.c+hg*d.w/2,d.k]:[d.k,d.c+hg*d.w/2];
  const u=[-hg*ax[0],-hg*ax[1]],v=[s*nm[0],s*nm[1]],pts=[new THREE.Vector2(H[0]-cx,-(H[1]-cy))];
  for(let k=0;k<=20;k++){const t=k/20*Math.PI/2,dx=u[0]*Math.cos(t)+v[0]*Math.sin(t),dy=u[1]*Math.cos(t)+v[1]*Math.sin(t);
    pts.push(new THREE.Vector2(H[0]+dx*d.w-cx,-(H[1]+dy*d.w-cy)))}
  const col=swingBlocked(d)?0xe5484d:0x46607e;
  const fan=new THREE.Mesh(new THREE.ShapeGeometry(new THREE.Shape(pts)),new THREE.MeshBasicMaterial({color:col,transparent:true,opacity:.14,depthWrite:false,side:THREE.DoubleSide}));
  fan.rotation.x=-Math.PI/2;fan.position.y=FLOOR+.02;fan.userData=ud;group.add(fan);
  const arc=new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts.slice(1).map(p=>new THREE.Vector3(p.x,FLOOR+.03,-p.y))),new THREE.LineBasicMaterial({color:col,transparent:true,opacity:.8}));
  group.add(arc);
}
let cGroup=new THREE.Group(),gGroup=new THREE.Group(),fadeT=0;scene.add(cGroup);scene.add(gGroup);
const edgeTex=(()=>{const c=document.createElement("canvas");c.width=256;c.height=64;const g=c.getContext("2d");
  const a=g.createLinearGradient(0,0,256,0);a.addColorStop(0,"rgba(255,255,255,0)");a.addColorStop(.14,"#fff");a.addColorStop(.86,"#fff");a.addColorStop(1,"rgba(255,255,255,0)");
  g.fillStyle=a;g.fillRect(0,0,256,64);g.globalCompositeOperation="destination-in";
  const b=g.createLinearGradient(0,64,0,0);b.addColorStop(0,"#fff");b.addColorStop(.35,"rgba(255,255,255,.45)");b.addColorStop(1,"rgba(255,255,255,0)");
  g.fillStyle=b;g.fillRect(0,0,256,64);const t=new THREE.CanvasTexture(c);return t})();
KEEP.add(edgeTex);
function clearG(gr){gr.children.slice().forEach(o=>{gr.remove(o);toss(o)})}   // thrown away after the next picture is drawn (fast.js)
const ROT={B:0,T:Math.PI,L:-Math.PI/2,R:Math.PI/2};
function edges(f){
  if(f.a)return[];   // turned pieces don't sit flush on a wall, so no contact strip
  const rm=roomAt(f.x+f.w/2,f.y+f.d/2);if(!rm)return[];
  const L=rm.x+HT,R=rm.x+rm.w-HT,Tp=rm.y+HT,B=rm.y+rm.d-HT,E=.06,out=[];
  if(Math.abs(f.x-L)<E)out.push({s:"L",len:f.d,px:L,pz:f.y+f.d/2});
  if(Math.abs(f.x+f.w-R)<E)out.push({s:"R",len:f.d,px:R,pz:f.y+f.d/2});
  if(Math.abs(f.y-Tp)<E)out.push({s:"T",len:f.w,px:f.x+f.w/2,pz:Tp});
  if(Math.abs(f.y+f.d-B)<E)out.push({s:"B",len:f.w,px:f.x+f.w/2,pz:B});
  return out;
}
function floorStrip(gr,e,width,m){
  const {cx,cy}=BC,pivot=new THREE.Object3D();pivot.position.set(e.px-cx,FLOOR+.02,e.pz-cy);pivot.rotation.y=ROT[e.s];
  const pl=new THREE.Mesh(new THREE.PlaneGeometry(e.len+width*.6,width),m);pl.rotation.x=-Math.PI/2;pl.position.z=-width/2;pl.renderOrder=4;
  pivot.add(pl);gr.add(pivot);
}
function wallShade(gr,e,h,m){
  const {cx,cy}=BC,pivot=new THREE.Object3D();pivot.position.set(e.px-cx,FLOOR,e.pz-cy);pivot.rotation.y=ROT[e.s]+Math.PI;
  const pl=new THREE.Mesh(new THREE.PlaneGeometry(e.len+.3,h),m);pl.position.set(0,h/2,.012);pl.renderOrder=4;pivot.add(pl);gr.add(pivot);
}
function contacts(){
  clearG(cGroup);
  const wh=parseFloat($("wh").value),act=drag&&!drag.open&&!drag.art?drag.i:(sdrag&&sdrag.i>=0?sdrag.i:-1);
  if(act>=0||!fadeT){clearG(gGroup);fadeT=0}
  const dark=document.documentElement.dataset.theme==="dark"||(document.documentElement.dataset.theme!=="light"&&matchMedia("(prefers-color-scheme: dark)").matches);
  const fm=new THREE.MeshBasicMaterial({color:0x000000,map:edgeTex,transparent:true,opacity:dark?.55:.36,depthWrite:false}),
    wm=new THREE.MeshBasicMaterial({color:0x000000,map:edgeTex,transparent:true,opacity:dark?.45:.28,depthWrite:false});   // shared by every strip: fewer gpu state changes
  plan().furn.forEach((f,i)=>{
    if(isRug(f)||isMount(f)||(isTop(f)&&f.e>0))return;
    edges(f).forEach(e=>{
      floorStrip(cGroup,e,.55,fm);
      if(wh>0)wallShade(cGroup,e,Math.min(wh,(f.h||1)+.5),wm);
      if(i===act){const gm=new THREE.MeshBasicMaterial({color:0x8aa2c0,map:edgeTex,transparent:true,opacity:.9,depthWrite:false,blending:THREE.AdditiveBlending});gm.userData.base=.9;floorStrip(gGroup,e,.7,gm)}
    });
  });
}
function glowFadeOut(){if(gGroup.children.length)fadeT=performance.now()}
function swingBlocked(d){const sw=swingRect(d);return plan().furn.map(ext).some(f=>!isRug(f)&&!isMount(f)&&Math.min(f.x+f.w,sw.x1)-Math.max(f.x,sw.x0)>.3&&Math.min(f.y+f.d,sw.y1)-Math.max(f.y,sw.y0)>.3)}
/* ---------- door clearance + tight walkways ----------
   flat 2D checks, drawn only while a piece is being dragged:
   each door keeps its swing (a quarter circle) plus a 30″ strip on the other side clear,
   and any walkway between the dragged piece and a neighbor that's under 30″ gets shaded with its width */
const CLR_IN=2.5,CLR_MIN=.5;   // under 30″ is tight; under 6″ reads as pushed together, not a walkway
let clrGroup=new THREE.Group(),CLAB=[],clrKey="";scene.add(clrGroup);
const clrMat=k=>new THREE.MeshBasicMaterial({color:k,transparent:true,opacity:k===0xe5484d?.3:.12,depthWrite:false,side:THREE.DoubleSide});
const CLR_OK=clrMat(0x46607e),CLR_HIT=clrMat(0xe5484d),CLR_GAP=new THREE.MeshBasicMaterial({color:0xf0a030,transparent:true,opacity:.4,depthWrite:false,side:THREE.DoubleSide});
const blocks=f=>!isRug(f)&&!isTop(f)&&!isMount(f);
function doorZones(d){
  const s=d.s||1,h=d.o==="h",ax=h?[1,0]:[0,1],nm=h?[0,1]:[1,0],z=[];
  const leaves=d.pair?[{c:d.c-d.w/4,w:d.w/2,hg:-1},{c:d.c+d.w/4,w:d.w/2,hg:1}]:[{c:d.c,w:d.w,hg:d.hg||1}];
  leaves.forEach(L=>z.push({fan:true,H:h?[L.c+L.hg*L.w/2,d.k]:[d.k,L.c+L.hg*L.w/2],u:[-L.hg*ax[0],-L.hg*ax[1]],v:[s*nm[0],s*nm[1]],r:L.w}));
  const n0=d.k-s*HT,n1=d.k-s*(HT+CLR_IN),a=d.c-d.w/2,b=d.c+d.w/2,lo=Math.min(n0,n1),hi=Math.max(n0,n1);   // walk-in strip: the side the door doesn't swing to
  const r=h?{x0:a,x1:b,y0:lo,y1:hi}:{x0:lo,x1:hi,y0:a,y1:b};
  if(roomAt((r.x0+r.x1)/2,(r.y0+r.y1)/2))z.push({r});   // skip it when that side is outside the apartment
  return z}
function zoneHit(z,f,e=.1){
  f=ext(f);let q=z.r;
  if(z.fan){const p=[z.H[0]+(z.u[0]+z.v[0])*z.r,z.H[1]+(z.u[1]+z.v[1])*z.r];q={x0:Math.min(z.H[0],p[0]),x1:Math.max(z.H[0],p[0]),y0:Math.min(z.H[1],p[1]),y1:Math.max(z.H[1],p[1])}}
  const x0=Math.max(f.x,q.x0),x1=Math.min(f.x+f.w,q.x1),y0=Math.max(f.y,q.y0),y1=Math.min(f.y+f.d,q.y1);
  if(x1-x0<e||y1-y0<e)return false;
  if(!z.fan)return true;
  const dx=Math.max(x0-z.H[0],0,z.H[0]-x1),dy=Math.max(y0-z.H[1],0,z.H[1]-y1);   // nearest point of the overlap to the hinge
  return Math.hypot(dx,dy)<z.r-e}
function gapsFor(i){   // walkways under 30″ between piece i and its neighbors in the same room, with nothing else in between
  const p=plan(),f=p.furn[i],out=[];if(!f||!blocks(f)||f.a)return out;   // turned pieces: no straight walkway to measure
  const rm=roomAt(f.x+f.w/2,f.y+f.d/2);if(!rm)return out;
  p.furn.forEach((g,j)=>{if(j===i||!blocks(g)||g.a||tuck(f,g)||roomAt(g.x+g.w/2,g.y+g.d/2)!==rm)return;
    const oy0=Math.max(f.y,g.y),oy1=Math.min(f.y+f.d,g.y+g.d),ox0=Math.max(f.x,g.x),ox1=Math.min(f.x+f.w,g.x+g.w);
    let r=null;
    if(oy1-oy0>.3){const a=g.x>=f.x+f.w?f.x+f.w:g.x+g.w,b=g.x>=f.x+f.w?g.x:f.x;if(b-a>=CLR_MIN&&b-a<CLR_IN)r={x0:a,x1:b,y0:oy0,y1:oy1,gap:b-a}}
    else if(ox1-ox0>.3){const a=g.y>=f.y+f.d?f.y+f.d:g.y+g.d,b=g.y>=f.y+f.d?g.y:f.y;if(b-a>=CLR_MIN&&b-a<CLR_IN)r={x0:ox0,x1:ox1,y0:a,y1:b,gap:b-a}}
    if(!r)return;
    if(p.furn.map(ext).some((k,m)=>m!==i&&m!==j&&blocks(k)&&Math.min(k.x+k.w,r.x1)-Math.max(k.x,r.x0)>.05&&Math.min(k.y+k.d,r.y1)-Math.max(k.y,r.y0)>.05))return;
    out.push(r)});
  return out}
function clrClear(){clrGroup.children.slice().forEach(o=>{clrGroup.remove(o);o.geometry.dispose()});clrKey="";CLAB=[];$("clabels").innerHTML="";needs=true}
function clrDraw(i){
  const p=plan(),f=p.furn[i];if(!f||!blocks(f)){if(clrGroup.children.length)clrClear();return}
  const {cx,cy}=BC,key=cur+"|"+JSON.stringify(p.open||[]);
  if(key!==clrKey){clrClear();clrKey=key;   // door zones: built once per drag, then only their color changes
    (p.open||[]).forEach(d=>{if(d.t!=="door")return;doorZones(d).forEach(z=>{let geo;
      if(z.fan){const pts=[new THREE.Vector2(z.H[0]-cx,-(z.H[1]-cy))];
        for(let k=0;k<=16;k++){const t=k/16*Math.PI/2,dx=z.u[0]*Math.cos(t)+z.v[0]*Math.sin(t),dy=z.u[1]*Math.cos(t)+z.v[1]*Math.sin(t);pts.push(new THREE.Vector2(z.H[0]+dx*z.r-cx,-(z.H[1]+dy*z.r-cy)))}
        geo=new THREE.ShapeGeometry(new THREE.Shape(pts))}
      else{geo=new THREE.PlaneGeometry(z.r.x1-z.r.x0,z.r.y1-z.r.y0);geo.translate((z.r.x0+z.r.x1)/2-cx,-((z.r.y0+z.r.y1)/2-cy),0)}
      const m=new THREE.Mesh(geo,CLR_OK);m.rotation.x=-Math.PI/2;m.position.y=FLOOR+.025;m.renderOrder=3;m.userData.z=z;clrGroup.add(m)})})}
  clrGroup.children.slice().forEach(o=>{if(o.userData.z)o.material=zoneHit(o.userData.z,f)?CLR_HIT:CLR_OK;else{clrGroup.remove(o);o.geometry.dispose()}});
  CLAB=gapsFor(i).map(r=>{const geo=new THREE.PlaneGeometry(r.x1-r.x0,r.y1-r.y0),m=new THREE.Mesh(geo,CLR_GAP);
    m.rotation.x=-Math.PI/2;m.position.set((r.x0+r.x1)/2-cx,FLOOR+.03,(r.y0+r.y1)/2-cy);m.renderOrder=3;clrGroup.add(m);
    return{p:new THREE.Vector3((r.x0+r.x1)/2-cx,FLOOR+.05,(r.y0+r.y1)/2-cy),t:fmtLen(r.gap,"in")}});
  $("clabels").innerHTML=CLAB.map(l=>`<div class="ml cy">${esc(l.t)}</div>`).join("");CLAB.forEach((l,k)=>l.el=$("clabels").children[k]);
  needs=true}
function bounds(){
  let x0=Infinity,y0=Infinity,x1=-Infinity,y1=-Infinity;
  plan().rooms.forEach(r=>{x0=Math.min(x0,r.x);y0=Math.min(y0,r.y);x1=Math.max(x1,r.x+r.w);y1=Math.max(y1,r.y+r.d)});
  return isFinite(x0)?{x0,y0,x1,y1}:{x0:0,y0:0,x1:10,y1:10};
}
/* lamps: the first 4 light the room from a reused pool. DARK (0 day to 1 night, set by the time of day view) turns them
   and every shade, bulb and flame up at night. only numbers change: no new lights, no shader rebuilds */
const LAMPS=[];let GLOWS=[],DARK=0;
let LPTS=[];
function lightLamps(){group.updateMatrixWorld(true);const pts=[],gm=new Set();group.traverse(o=>{if(o.userData.lamp)pts.push(o.getWorldPosition(new THREE.Vector3()));if(o.material&&o.material.userData&&o.material.userData.glow!=null)gm.add(o.material)});
  while(LAMPS.length<Math.min(4,pts.length)){const l=new THREE.PointLight(0xffd39a,0,16,2);LAMPS.push(l);scene.add(l)}  // pool only grows: no recompiles after
  LPTS=pts;GLOWS=[...gm];pickLamps()}
/* more than 4 lamps: the 4 real lights go to the lamps nearest where you're looking (rechecked when the camera stops), the rest still glow */
function pickLamps(){const c=WALK?cam.position:ctl.target,o=LPTS.map((p,k)=>[p.distanceToSquared(c),k]).sort((a,b)=>a[0]-b[0]);
  LAMPS.forEach((l,i)=>{const h=o[i];if(h)l.position.copy(LPTS[h[1]]);l.userData.on=!!h});lampLevel()}
ctl.addEventListener("end",()=>{if(LPTS.length>4){pickLamps();needs=true}});setInterval(()=>{if(WALK&&LPTS.length>4){pickLamps();needs=true}},900);
function lampLevel(){LAMPS.forEach(l=>{l.intensity=l.userData.on?.55+.85*DARK:0;l.distance=16-4*DARK});GLOWS.forEach(m=>{m.emissiveIntensity=m.userData.glow*(1+.9*DARK)});POOLM.opacity=.1+.4*DARK;HALOM.opacity=.28+.5*DARK;STRIPM.opacity=.06+.3*DARK}
/* many edits a frame (typing a name, scrolling a size, dragging the color picker): rebuild once, on the next frame */
let buildRaf=0;
function buildSoon(){if(!buildRaf)buildRaf=requestAnimationFrame(()=>{buildRaf=0;build()})}
function build(){
  if(buildRaf){cancelAnimationFrame(buildRaf);buildRaf=0}
  syncCeil();miniCol=null;
  hov=null;hovSaved=[];lifts=[];
  scene.remove(group);toss(group);
  group=new THREE.Group();scene.add(group);WMESH=[];WPACK=[];const kept=new Map();
  const p=plan();syncJoins(p);const b=bounds(),cx=(b.x0+b.x1)/2,cy=(b.y0+b.y1)/2,wh=parseFloat($("wh").value);BC={cx,cy};
  const dark=document.documentElement.dataset.theme==="dark"||(document.documentElement.dataset.theme!=="light"&&matchMedia("(prefers-color-scheme: dark)").matches);
  const ground=new THREE.Mesh(new THREE.PlaneGeometry(600,600),new THREE.ShadowMaterial({opacity:dark?.45:.16}));
  ground.rotation.x=-Math.PI/2;ground.position.y=-.9;ground.receiveShadow=true;group.add(ground);
  ST={on:false,bad:false};
  const W0=b.x1-b.x0+2,D0=b.y1-b.y0+2;
  box(group,W0,.88,D0,0,-.46,0,mat(dark?"#3a3c42":"#f2f0ec",.9),null,true);
  const wallM=wallTex(mat("#fbfaf8",.92)),capM=mat("#3a3936",.65),baseM=mat("#ece8e0",.55);
  labels=[];
  p.rooms.forEach((r,i)=>{
    const on=sel&&sel.k==="rooms"&&(sel.i===i||(r.j&&p.rooms[sel.i]&&p.rooms[sel.i].j===r.j)),ud={k:"rooms",i},x=r.x-cx+r.w/2,z=r.y-cy+r.d/2;
    {const fm=box(group,r.w,FLOOR,r.d,x,FLOOR/2,z,floorMat(r,on),ud),uv=fm.geometry.attributes.uv;
      if(r.j)for(let k=0;k<uv.count;k++)uv.setXY(k,(r.x+uv.getX(k)*r.w)/4,(uv.getY(k)*r.d-r.y-r.d)/4);   // joined boxes: one floor pattern runs through all of them
      else for(let k=0;k<uv.count;k++)uv.setXY(k,uv.getX(k)*r.w/4,uv.getY(k)*r.d/4);}
    if(on&&!VIEW){const b=new THREE.Box3(new THREE.Vector3(-r.w/2+.12,0,-r.d/2+.12),new THREE.Vector3(r.w/2-.12,0,r.d/2-.12)),m=new THREE.Mesh(cageGeo(b,.06,true),SELM);
      m.position.set(x,FLOOR+.02,z);m.raycast=()=>{};group.add(m)}   // selected room: a blue line just inside its walls, floor keeps its real color
    if(!r.j||leadOf(p,r)===r)labels.push({html:`${esc(r.n)}<small>${r.j?esc(fmtArea(roomArea(p,r))):`${esc(fmtLen(ISZ(r.w),"ft"))} × ${esc(fmtLen(ISZ(r.d),"ft"))}`}</small>`,p:new THREE.Vector3(x,Math.max(wh,1)+1.2,z),a:r.w*r.d});
  });
  BAD_SET=clashes();
  const WR=[];/* solid wall pieces, for the wall grid */
  /* walls: merge shared edges so no two walls sit in the same spot (stops flicker), then cut doors and windows */
  {
    const hs={},vs={},add=(m,k,a,b)=>(m[k.toFixed(2)]=m[k.toFixed(2)]||[]).push([a,b]);
    p.rooms.forEach(r=>{add(hs,r.y,r.x,r.x+r.w);add(hs,r.y+r.d,r.x,r.x+r.w);add(vs,r.x,r.y,r.y+r.d);add(vs,r.x+r.w,r.y,r.y+r.d)});
    const merge=l=>{l.sort((a,b)=>a[0]-b[0]);const o=[];for(const [a,b] of l){const t=o[o.length-1];if(t&&a<=t[1]+.01)t[1]=Math.max(t[1],b);else o.push([a,b])}return o};
    WALLS=[];
    Object.entries(hs).forEach(([k,l])=>merge(l).forEach(([a,b])=>WALLS.push({o:"h",k:+k,a,b})));
    Object.entries(vs).forEach(([k,l])=>merge(l).forEach(([a,b])=>WALLS.push({o:"v",k:+k,a,b})));
    const glass=new THREE.MeshStandardMaterial({color:lin("#9fc4e8"),roughness:.1,metalness:.1,transparent:true,opacity:.45});
    const piece3=(o,k,a,b,y0,y1,m,ud)=>{if(b-a<.01||y1-y0<.01)return;if(m===wallM)WR.push({o,k,a,b,y0,y1});const len=b-a+(m.transparent?0:.006),mid=(a+b)/2,h=y1-y0;   // solid pieces overlap 1/28″ at each end: no hairline cracks where two pieces meet (above doors, beside windows)
      const me=o==="h"?box(group,len,h,T,mid-cx,FLOOR+y0+h/2,k-cy,m,ud):box(group,T,h,len,k-cx,FLOOR+y0+h/2,mid-cy,m,ud);if(m===wallM)feetUV(me,len,h);WMESH.push({me,y0,y1,h,cap:m===capM,tr:Math.abs(y1-wh)<.002});if(m===wallM)WR.at(-1).w=WMESH.at(-1)};
    const thin=(o,k,a,b,y0,y1,dep,m,ud)=>{if(b-a<.01||y1-y0<.01)return;const len=b-a,mid=(a+b)/2,h=y1-y0;
      const me=o==="h"?box(group,len,h,dep,mid-cx,FLOOR+y0+h/2,k-cy,m,ud):box(group,dep,h,len,k-cx,FLOOR+y0+h/2,mid-cy,m,ud);if(m.transparent)me.castShadow=false;WMESH.push({me,y0,y1,h,tr:Math.abs(y1-wh)<.002})};
    const frameLines=(o,k,a,b,y0,y1,on,mull)=>{
      const P=(al,y)=>o==="h"?new THREE.Vector3(al-cx,FLOOR+y,k-cy):new THREE.Vector3(k-cx,FLOOR+y,al-cy);
      const pts=[P(a,y0),P(b,y0),P(b,y0),P(b,y1),P(b,y1),P(a,y1),P(a,y1),P(a,y0)];
      if(mull){const m=(a+b)/2;pts.push(P(m,y0),P(m,y1))}
      const ln=new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(pts),new THREE.LineBasicMaterial({color:on?0x46607e:0x2a2b30,transparent:true,opacity:on?.8:.28}));group.add(ln)};
    WALLS.forEach(W=>{
      const a=W.a-HT,b=W.b+HT;
      const cuts=(p.open||[]).map((d,i)=>({d,i})).filter(({d})=>d.o===W.o&&Math.abs(d.k-W.k)<.3&&d.c>=W.a-.01&&d.c<=W.b+.01).sort((x,y)=>x.d.c-y.d.c);
      let at=a;
      const solid=(s0,s1)=>{if(wh>0){piece3(W.o,W.k,s0,s1,0,wh,wallM);const up=W.o==="v"?.002:0;piece3(W.o,W.k,s0,s1,wh,wh+.05+up,capM);if(s1-s0>.05)thin(W.o,W.k,s0,s1,0,Math.min(.33+up,wh),T+.05+up*2,baseM)}};   // baseboard, 4 in tall
      cuts.forEach(({d,i})=>{
        const e0=d.c-d.w/2,e1=d.c+d.w/2,c0=d.jn&&e0<W.a+.02?a:Math.max(a,e0),c1=d.jn&&e1>W.b-.02?b:Math.min(b,e1),on=sel&&sel.k==="open"&&sel.i===i,ud={k:"open",i};
        solid(at,c0);at=Math.max(at,c1);
        if(d.jn)return;   // inside one joined room: nothing there at all, not even a line on the floor or a post at the end
        {const pk=new THREE.MeshBasicMaterial({visible:false});
          if(W.o==="h")box(group,c1-c0,.08,1.1,(c0+c1)/2-cx,FLOOR+.04,W.k-cy,pk,ud,true);else box(group,1.1,.08,c1-c0,W.k-cx,FLOOR+.04,(c0+c1)/2-cy,pk,ud,true)}
        if(d.t==="window"){
          const S1=Math.min(6.5,CH-.5),S0=Math.min(3,S1-1);   // windows stay real size, capped under a low ceiling
          piece3(W.o,W.k,c0,c1,0,S0,wallM);WMESH.at(-1).tr=false;                       // wall under the window (fixed top)
          piece3(W.o,W.k,c0,c1,S1,CH,wallM);WMESH.at(-1).tr=true;                        // wall over the window (follows the slider)
          piece3(W.o,W.k,c0,c1,wh,wh+.05,capM);WMESH.at(-1).vis=nw=>nw<=S0||nw>=S1;
          const gl=on?0x46607e:0x9fc4e8;
          thin(W.o,W.k,c0,c1,S0,S1,.06,new THREE.MeshStandardMaterial({color:gl,roughness:.1,transparent:true,opacity:.5}),ud);WMESH.at(-1).tr=false;
          /* window trim: frame, center mullion, sill. depths differ from the wall so no faces overlap */
          {const fr=mat(on?"#46607e":"#f3f1ec",.5),fw=.13,tp=S1,wseg=(a0,a1,y0,y1,m,dep)=>{thin(W.o,W.k,a0,a1,y0,y1,dep,m,ud);WMESH.at(-1).tr=false};
            wseg(c0,c0+fw,S0,tp,fr,T*1.2);wseg(c1-fw,c1,S0,tp,fr,T*1.2);wseg((c0+c1)/2-.035,(c0+c1)/2+.035,S0+fw,tp,fr,T*.7);
            wseg(c0+fw,c1-fw,S0,S0+fw,fr,T*1.2);wseg(c0+fw,c1-fw,S1-fw,S1,fr,T*1.2);
            wseg(c0-.18,c1+.18,S0-.1,S0+.012,mat(on?"#46607e":"#ebe7e0",.45),T*2.6)}
          if(wh<S1)frameLines(W.o,W.k,c0,c1,S0,S1,on,true);
          if(d.cu)drawCurtains(group,W.o,W.k,c0,c1,S1,W.a,W.b,d,ud,cx,cy,(me,y0,y1)=>WMESH.push({me,y0,y1,h:y1-y0,tr:false}));
        }else if(d.t==="door"){
          const D1=Math.min(6.8,CH-.35),HC=.14;               // doors 6′ 8″, capped under a low ceiling
          piece3(W.o,W.k,c0,c1,D1+HC,CH,wallM);WMESH.at(-1).tr=true;
          piece3(W.o,W.k,c0,c1,wh,wh+.05,capM);WMESH.at(-1).vis=nw=>nw>D1+HC;
          const jw=.16,front=/front|entry|main/i.test(d.n||""),dc=front?"#46525f":"#dcd6cb",doorM=mat(on?"#46607e":dc,.45),trimM=mat("#fdfcfa",.45);   // white trim, soft white doors, a slate front door
          const sv=Math.min(D1,wh),seg=(a0,a1,y0,y1,m,depth,mx)=>{thin(W.o,W.k,a0,a1,y0,y1,depth,m,ud);const e=WMESH.at(-1);if(e&&e.y0===y0)e.max=mx??D1};   // door parts never grow past their real height
          if(sv>0){seg(c0,c0+jw,0,sv,trimM,T*1.5);seg(c1-jw,c1,0,sv,trimM,T*1.5);
            if(wh>D1)seg(c0,c1,D1,Math.min(wh,D1+HC),trimM,T*1.5,D1+HC);
            /* raised panels on each leaf + a lever handle pointing toward the hinge */
            const panM=mat(on?"#5a7596":front?"#4d5a68":"#e4dfd5",.5),metal=mat(front?"#c9a86a":"#25272a",.32);{const pt=panelTex();KEEP.add(pt);panM.map=pt}
            /* panels are flat faces just off each side of the door: a raised box's paper-thin edges flickered as dashed lines */
            const panels=(a0,a1)=>{const p=Math.min(.32,(a1-a0)*.16),A=a0+p,B=a1-p,mid=(A+B)/2;[[.5,2.75],[3.25,6.35]].forEach(([y0,y1])=>{const full=y1;y1=Math.min(y1,sv);if(y1-y0<=.2)return;const h=y1-y0,g=new THREE.PlaneGeometry(B-A,h);
              [1,-1].forEach(sd=>{const me=new THREE.Mesh(g,panM),off=sd*(.07+.004);
                if(W.o==="h"){me.position.set(mid-cx,FLOOR+y0+h/2,W.k+off-cy);if(sd<0)me.rotation.y=Math.PI}else{me.position.set(W.k+off-cx,FLOOR+y0+h/2,mid-cy);me.rotation.y=sd>0?Math.PI/2:-Math.PI/2}
                me.receiveShadow=true;me.userData=ud;group.add(me);WMESH.push({me,y0,y1,h,tr:Math.abs(y1-wh)<.002,max:full})})})};
            const lever=(kb,dir)=>{if(sv<=3.2)return;seg(kb-.085,kb+.085,2.99,3.16,metal,.18);seg(dir>0?kb-.03:kb-.38,dir>0?kb+.38:kb+.03,3.05,3.1,metal,.36)};
            if(d.pair){const m=(c0+c1)/2;seg(c0+jw,m-.015,0,sv,doorM,.14);seg(m+.015,c1-jw,0,sv,doorM,.14);
              panels(c0+jw,m-.015);panels(m+.015,c1-jw);lever(m-.18,-1);lever(m+.18,1)}
            else{seg(c0+jw,c1-jw,0,sv,doorM,.14);panels(c0+jw,c1-jw);const hgp=(d.hg||1)>0,kb=hgp?c0+jw+.3:c1-jw-.3;lever(kb,hgp?1:-1)}}
          if(sv<D1){const gm=new THREE.MeshBasicMaterial({color:on?0x46607e:0x9a958c,transparent:true,opacity:.18,depthWrite:false});seg(c0,c1,sv,D1,gm,.14)}
          if(wh<D1)frameLines(W.o,W.k,c0,c1,0,D1,on,false);
          const th=new THREE.MeshBasicMaterial({color:on?0x46607e:0x8f8a82,transparent:true,opacity:.9,depthWrite:false});
          piece3(W.o,W.k,c0,c1,-.1,.03,th,ud);
          if(!VIEW&&(on||swingBlocked(d)))doorSwing(d,i,on,wh);
        }else{
          if(wh>6.8&&!d.nowall){piece3(W.o,W.k,c0,c1,6.8,wh,wallM);piece3(W.o,W.k,c0,c1,wh,wh+.05,capM)}
          const th=new THREE.MeshBasicMaterial({color:on?0x46607e:d.t==="door"?0x8a8f96:0xc9c4bc,transparent:true,opacity:on?.9:d.t==="door"?.9:.3,depthWrite:false});
          piece3(W.o,W.k,c0,c1,-.1,.03,th,ud);
        }
      });
      solid(at,b);
    });
  }
  /* wall paint: a thin coat on a painted room's own side of each wall piece. rooms without paint add nothing.
     it copies how its wall piece rides the wall slider (and the cuts around doors and windows come for free) */
  if(p.rooms.some(r=>r.wc||r.aw)){const pm={};
    WR.forEach(r=>[1,-1].forEach(s=>p.rooms.forEach(q=>{
      const wc=wallPaint(q,r.o,s);if(!wc)return;
      const edge=r.o==="h"?(s>0?q.y:q.y+q.d):(s>0?q.x:q.x+q.w);if(Math.abs(edge-r.k)>.01)return;   // q sits on side s of this wall
      const a=Math.max(r.a,r.o==="h"?q.x:q.y),b=Math.min(r.b,r.o==="h"?q.x+q.w:q.y+q.d);if(b-a<.02)return;   // ends tuck into the side walls
      const h=r.y1-r.y0,m=pm[wc]||(pm[wc]=wallTex(mat(wc,.92))),me=new THREE.Mesh(new THREE.PlaneGeometry(b-a+.006,h),m),off=s*(HT+.004),mid=(a+b)/2;
      if(r.o==="h"){me.position.set(mid-cx,FLOOR+r.y0+h/2,r.k+off-cy);if(s<0)me.rotation.y=Math.PI}
      else{me.position.set(r.k+off-cx,FLOOR+r.y0+h/2,mid-cy);me.rotation.y=s>0?Math.PI/2:-Math.PI/2}
      feetUV(me,b-a,h);me.receiveShadow=true;group.add(me);
      const w=r.w||{};WMESH.push({me,y0:r.y0,y1:r.y1,h,tr:w.tr,max:w.max,vis:w.vis})})))}
  furnObjs=[];
  if(!sel||sel.k!=="furn")GRP.clear();else{GRP.forEach(j=>{if(!p.furn[j])GRP.delete(j)});if(GRP.size<2)GRP.clear()}
  p.furn.forEach((f,i)=>{
    ST={on:!VIEW&&(!!(sel&&sel.k==="furn"&&sel.i===i)||GRP.has(i)),bad:!VIEW&&BAD_SET.has(i)};
    if(isTop(f))f.e=surfaceUnder(f);
    const nn=String(f.n).toLowerCase();BOXR=/crib|coat rack|cat tree|treadmill|bar cart|shoe rack/.test(nn)?0:/bed|couch|sofa|loveseat|chair|bean|pillow|ottoman/.test(nn)?.11:/table|desk|counter|peninsula|vanity/.test(nn)?.03:/tub|toilet|fridge|washer|dryer/.test(nn)?.08:.05;
    const g=TOUCH?fastPiece(f,i,kept):piece(f,i);BOXR=0;if(ST.on)selCage(g,ST.bad);g.position.set(f.x-cx+f.w/2,FLOOR+(f.e||0),f.y-cy+f.d/2);if(f.a)g.rotation.y-=tilt(f);group.add(g);furnObjs[i]=g;
  });
  ST={on:false,bad:false};PIECES=kept;   // pieces nobody used again leave with the old group
  artGroup=new THREE.Group();group.add(artGroup);drawAllArt();
  labels.sort((a,b)=>b.a-a.a);   // big rooms first: they keep their tag when tags would overlap
  $("labels").innerHTML=showLabels()?labels.map(l=>`<div class="lb" style="display:none">${l.html}</div>`).join(""):"";
  labels.forEach((l,k)=>l.el=$("labels").children[k]);
  sizeLabels();
  const w=$("warn");w.hidden=!BAD_SET.size;
  w.textContent=BAD_SET.size?"▸ "+`${BAD_SET.size} item${BAD_SET.size>1?"s":""} overlap, poke through a wall${DOOR_HIT.size?", or block a door":""}`:"";
  if(GRID)gridBuild(p,b,cx,cy,WR,dark);
  if(typeof sunCeil==="function")sunCeil(p,cx,cy);
  applyWH(wh);lightLamps();contacts();if(WH_DRAG)req();else reqS();statsLine();updUR();if(WALK&&wk)wk.solids=wkSolids();
  if(typeof drawMeasures==="function")drawMeasures();
  return {w:b.x1-b.x0,d:b.y1-b.y0};
}

/* ---------- 1 ft grid ----------
   webgl lines are always 1 px, too faint, so each line is also a thin flat strip: 1 ft lines ½″ wide, 5 ft lines 1″.
   strips sit on each room's floor (not the ground around it) and on wall faces. where they go: gridRooms and friends, above.
   dark floors get light lines. ruler numbers run along each room's outside top and left wall, like a tape on the floor. */
const lum=h=>{const n=parseInt(String(h||"").replace("#",""),16);return isNaN(n)?.7:(.2126*((n>>16)&255)+.7152*((n>>8)&255)+.0722*(n&255))/255};
const RULER=new Map(),RULERG=new THREE.PlaneGeometry(.7,.35);RULERG.rotateX(-Math.PI/2);KEEPG.add(RULERG);
function rulerTex(t,light){const key=t+(light?"l":"d");if(RULER.has(key))return RULER.get(key);
  const c=document.createElement("canvas");c.width=128;c.height=64;const g=c.getContext("2d");
  g.font="600 38px Inter,system-ui,sans-serif";g.textAlign="center";g.textBaseline="middle";g.fillStyle=light?"rgba(230,231,234,.7)":"rgba(90,94,100,.75)";g.fillText(t,64,34);
  const tx=new THREE.CanvasTexture(c);tx.encoding=THREE.sRGBEncoding;tx.anisotropy=ANISO;KEEP.add(tx);RULER.set(key,tx);return tx}
function gridBuild(p,b,cx,cy,WR,dark){
  const B={d1:[],d5:[],l1:[],l5:[]},W1=.012,W5=.012,y=FLOOR+.025,V=(x,yy,z)=>new THREE.Vector3(x,yy,z);
  const seg=(k,A,Bp,N)=>B[k].push(A,Bp,N);
  const L=gridRooms(p);
  /* floor: lines every foot (every 50 cm in metric) from each room's inside corner */
  L.forEach(R=>{const r=R.r,k=(lum(r.c||(SWATCH[floorOf(r)]||[[0,"#bbbbbb"]])[0][1])<.42?"l":"d")+"1";
    gridFloor(R).forEach(l=>l.o==="v"?seg(k,V(l.k-cx,y,l.a-cy),V(l.k-cx,y,l.b-cy),V(W1,0,0)):seg(k,V(l.a-cx,y,l.k-cy),V(l.b-cx,y,l.k-cy),V(0,0,W1)))});
  /* wall faces: the same lines going up the wall, and 1 ft lines up from the floor. offset off the face so they don't flicker */
  WR.forEach(r=>[1,-1].forEach(s=>gridWall(L,r,s).forEach(g=>{
    const f=r.k+s*(HT+.012),P=(al,h)=>r.o==="h"?V(al-cx,FLOOR+h,f-cy):V(f-cx,FLOOR+h,al-cy),along=w=>r.o==="h"?V(w,0,0):V(0,0,w);
    g.at.forEach(i=>seg("d1",P(i,r.y0),P(i,r.y1),along(W1)));
    gridAt(Math.max(r.y0,gridStep()),r.y1,0).forEach(h=>seg("d1",P(g.a,h),P(g.b,h),V(0,W1,0)))})));
  const COL={d:0x5c6066,l:0xe6e7ea},OP={d1:.2,d5:.2,l1:.18,l5:.18};
  Object.keys(B).forEach(k=>{const a=B[k];if(!a.length)return;
    const pos=new Float32Array(a.length/3*18),lp=new Float32Array(a.length/3*6);let n=0,m=0;
    for(let i=0;i<a.length;i+=3){const A=a[i],Bp=a[i+1],N=a[i+2],q=[A.clone().sub(N),A.clone().add(N),Bp.clone().add(N),Bp.clone().sub(N)];
      [0,1,2,0,2,3].forEach(j=>{pos[n++]=q[j].x;pos[n++]=q[j].y;pos[n++]=q[j].z});
      lp[m++]=A.x;lp[m++]=A.y;lp[m++]=A.z;lp[m++]=Bp.x;lp[m++]=Bp.y;lp[m++]=Bp.z}
    const g=new THREE.BufferGeometry();g.setAttribute("position",new THREE.BufferAttribute(pos,3));
    const mt={color:COL[k[0]],transparent:true,opacity:OP[k],depthWrite:false,toneMapped:false};
    const sm=new THREE.Mesh(g,new THREE.MeshBasicMaterial({...mt,side:THREE.DoubleSide}));sm.renderOrder=3;sm.raycast=()=>{};group.add(sm);
    /* plus a 1 px line, so the grid never vanishes when strips get thinner than a pixel far away */
    const lg=new THREE.BufferGeometry();lg.setAttribute("position",new THREE.BufferAttribute(lp,3));
    const l=new THREE.LineSegments(lg,new THREE.LineBasicMaterial({...mt,opacity:OP[k]*.7}));l.renderOrder=3;l.raycast=()=>{};group.add(l)});
  /* ruler numbers on the ground just outside the plan */
  const light=dark,rm=t=>new THREE.MeshBasicMaterial({map:rulerTex(t,light),transparent:true,depthWrite:false,toneMapped:false});
  gridNums(p,L).forEach(q=>{const m=new THREE.Mesh(RULERG,rm(q.n+(MET?" m":"′")));m.position.set(q.x-cx,.012,q.y-cy);m.renderOrder=3;m.raycast=()=>{};group.add(m)});
}

/* camera */
let tween=null;
let DIVED=null;   // the room a double tap flew into (touch.js). here because frame() runs before that file loads
const easeIO=t=>t<.5?4*t*t*t:1-(-2*t+2)**3/2;
/* how far back the camera sits so every corner of the plan (floor and wall tops) lands on screen.
   exact per-corner math, so it works on any screen shape. a toolbar that spans the screen (phones) counts as covered.
   never closer than the old desktop distance, so big screens look the same as before. */
const _r=new THREE.Vector3(),_u=new THREE.Vector3(),_f=new THREE.Vector3(),_q=new THREE.Vector3(),UP=new THREE.Vector3(0,1,0);
function fitDist(dir,toT,minD,box){   // box: just this part of the plan (a room)
  const w=view.clientWidth,h=view.clientHeight;if(!w||!h)return minD;
  const tanV=Math.tan(cam.fov*Math.PI/360),tanH=tanV*w/h,PAD=.06;
  const tr=$("tools").getBoundingClientRect(),vr=view.getBoundingClientRect();
  const wide=tr.width>w*.6,low=wide&&tr.top-vr.top>h/2,top=wide&&!low?Math.min(.3,Math.max(0,tr.bottom-vr.top)/h):0,bot=low?Math.min(.3,(vr.bottom-tr.top)/h):0;   // phones have it at the bottom
  const xM=(1-2*PAD)*tanH,yT=(1-2*(top+PAD))*tanV,yB=(1-2*(bot+PAD))*tanV;
  _f.copy(dir).negate();_r.crossVectors(_f,UP);if(_r.lengthSq()<1e-9)_r.set(1,0,0);_r.normalize();_u.crossVectors(_r,_f);
  const b=box||bounds(),cx=box?BC.cx:(b.x0+b.x1)/2,cy=box?BC.cy:(b.y0+b.y1)/2,wh=Math.max(0,parseFloat($("wh").value)||0);let D=minD;
  for(const x of[b.x0-cx,b.x1-cx])for(const z of[b.y0-cy,b.y1-cy])for(const y of[0,wh]){
    _q.set(x,y,z).sub(toT);const px=_q.dot(_r),py=_q.dot(_u),pz=_q.dot(_f);
    D=Math.max(D,Math.abs(px)/xM-pz,py>0?py/yT-pz:-py/yB-pz)}
  return D;
}
/* intro: the first look at a plan. the camera is already at the right distance and swings round to its spot in about a second */
function frame(top,intro){DIVED=null;
  if(view.clientHeight&&Math.abs(view.clientWidth/view.clientHeight-cam.aspect)>1e-3)size();   // the view may have just changed shape (start screen closing): fit to its real shape
  const b=bounds(),m=Math.max(b.x1-b.x0,b.y1-b.y0,10);
  const low=view.clientHeight<460&&view.clientWidth>view.clientHeight;   // phone on its side: come as close as fits (the usual distance made the place tiny) and sit lower, clear of the toolbar
  const bar=$("tools").offsetTop>view.clientHeight/2;   // phones: the toolbar is at the bottom, so the place sits a little higher
  const toT=new THREE.Vector3(0,0,low?-3:(top?2:3)+(bar?1.5:0)),dir=top?new THREE.Vector3(0,2.3,.012).normalize():new THREE.Vector3(-.75,1.05,1.15).normalize();
  const D=fitDist(dir,toT,m*(top?2.3:Math.hypot(.75,1.05,1.15))*(low?.4:1));ctl.maxDistance=Math.max(160,D*1.5);   // big plans on tall phones need room to back off
  const toP=toT.clone().addScaledVector(dir,D);
  $("b3d").classList.toggle("on",!top);$("btop").classList.toggle("on",!!top);
  if(matchMedia("(prefers-reduced-motion: reduce)").matches||(!intro&&!cam.position.lengthSq())){ctl.target.copy(toT);cam.position.copy(toP);cam.lookAt(toT);tween=null;req();return}
  const tS=new THREE.Spherical().setFromVector3(toP.clone().sub(toT));
  if(intro){tween={intro:true,el:0,dur:1100,fT:toT.clone(),tT:toT,fS:new THREE.Spherical(tS.radius,tS.phi,tS.theta-1.15),tS,dTh:1.15};ctl.enableDamping=false;stepTween(performance.now());req();return}
  const fS=new THREE.Spherical().setFromVector3(cam.position.clone().sub(ctl.target));
  let dTh=tS.theta-fS.theta;dTh=Math.atan2(Math.sin(dTh),Math.cos(dTh));
  if(top)tS.theta=fS.theta+dTh;
  tween={t0:performance.now(),dur:720,fT:ctl.target.clone(),tT:toT,fS,tS,dTh};ctl.enableDamping=false;req();
}
const _sp=new THREE.Spherical(),_v=new THREE.Vector3();
function stepTween(now){
  /* the intro counts only time you could see: a slow first frame (a phone setting up its graphics) doesn't eat half of the swing */
  if(tween.intro){tween.el+=Math.min(50,now-(tween.at||now));tween.at=now}
  const k=Math.min(1,tween.intro?tween.el/tween.dur:(now-tween.t0)/tween.dur),e=tween.intro?1-(1-k)**3:easeIO(k),{fS,tS}=tween;
  ctl.target.lerpVectors(tween.fT,tween.tT,e);
  _sp.set(fS.radius+(tS.radius-fS.radius)*e,Math.max(1e-4,fS.phi+(tS.phi-fS.phi)*e),fS.theta+tween.dTh*e);
  cam.position.copy(ctl.target).add(_v.setFromSpherical(_sp));cam.lookAt(ctl.target);
  if(k>=1){tween=null;ctl.enableDamping=true}
}
/* resizing the canvas wipes it. so: skip when the size didn't change (the resize watcher always fires once on load,
   which used to blank the first frame = the flicker), and when it did change, draw again straight away */
let sizeW=0,sizeH=0;
function size(){const w=view.clientWidth,h=view.clientHeight;if(!w||!h)return;
  if(w!==sizeW||h!==sizeH){sizeW=w;sizeH=h;renderer.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();renderer.render(scene,cam)}
  req()}
const ro=new ResizeObserver(size);ro.observe(view);
/* phone turned on its side (or back): fit the plan to the new shape */
matchMedia("(orientation:portrait)").addEventListener("change",()=>{if(TOUCH)setTimeout(()=>{if(!WALK&&!PREVIEW&&!(window.FP&&FP.on))frame($("btop").classList.contains("on"))},250)});
/* phones: the item card covers part of the view, so the piece you just picked could sit behind it. slide the view until it's in the open part */
let peekK="";
function peek(){const c=$("card");
  if(!sel||c.hidden||WALK||VIEW||PREVIEW||MODE||drag||tween||!matchMedia("(max-width:700px),(max-height:500px) and (min-width:560px)").matches)return;
  const o=plan()[sel.k]&&plan()[sel.k][sel.i];if(!o)return;
  const box=sel.k==="furn"||sel.k==="rooms",X=box?o.x+o.w/2:o.o==="h"?o.c:o.k,Z=box?o.y+o.d/2:o.o==="h"?o.k:o.c,H=FLOOR+(sel.k==="art"?o.y:1.5);
  const r=cv.getBoundingClientRect(),k=c.getBoundingClientRect(),low=k.width>r.width*.7;
  const x0=r.left+50,x1=(low?r.right:k.left)-50,y0=$("tools").getBoundingClientRect().bottom+34,y1=(low?k.top:r.bottom)-34;if(x1<=x0)return;
  cam.updateMatrixWorld();const p=new THREE.Vector3(X-BC.cx,H,Z-BC.cy),q=p.clone().project(cam),x=r.left+(q.x+1)/2*r.width,y=r.top+(1-q.y)/2*r.height;
  if(x>=x0&&x<=x1&&y>=y0&&y<=y1)return;
  aim({clientX:Math.min(x1,Math.max(x0,x)),clientY:y>=y0&&y<=y1?y:(y0+y1)/2});
  const at=ray.ray.intersectPlane(new THREE.Plane(new THREE.Vector3(0,1,0),-H),new THREE.Vector3());if(!at)return;
  const d=p.sub(at);d.y=0;if(d.length()>60)return;
  if(CALM){ctl.target.add(d);cam.position.add(d);req();return}
  const s=new THREE.Spherical().setFromVector3(cam.position.clone().sub(ctl.target));
  tween={t0:performance.now(),dur:320,fT:ctl.target.clone(),tT:ctl.target.clone().add(d),fS:s,tS:s.clone(),dTh:0,peek:true};ctl.enableDamping=false;req()}
/* iphone lays the keyboard over the page: tell the card how much is covered, and put the page back when the keyboard goes */
if(TOUCH&&window.visualViewport){const vv=visualViewport,kb=()=>{const h=vv.scale>1.05?0:Math.max(0,Math.round(innerHeight-vv.height-vv.offsetTop));document.documentElement.style.setProperty("--kb",(h>80?h:0)+"px")};
  vv.addEventListener("resize",kb);vv.addEventListener("scroll",kb);
  addEventListener("focusout",()=>setTimeout(()=>{if(!/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName))scrollTo(0,0)},120))}
/* swipe rows: fade the right edge while there's more */
function moreHint(el){const f=()=>el.classList.toggle("more",el.scrollWidth-el.clientWidth-el.scrollLeft>6);el.addEventListener("scroll",f,{passive:true});new ResizeObserver(f).observe(el);f()}
moreHint($("tools"));
$("b3d").onclick=()=>{if(WALK)exitWalk();frame(false)};$("btop").onclick=()=>{if(WALK)exitWalk();frame(true)};
/* ---------- ceiling height: the real wall height. the slider shows 0 → ceiling ---------- */
let CH=8;
function syncCeil(){CH=plan().ch||8;const s=$("wh");if(+s.max!==CH){s.max=CH;s.step="any"}
  const v=parseFloat(s.value),tip=`walls · showing ${fmtLen(v)} of ${fmtLen(CH)} ceiling`,lb=s.closest("label");if(lb)lb.dataset.tip=tip;
  const cb=$("ceilB");if(cb&&!cb.querySelector("input"))cb.textContent=fmtLen(CH)}
function setCeil(t){const v=parseLen(t);
    if(v!=null&&!isNaN(v)){if(v<6||v>20)msg(`ceiling height should be between ${fmtLen(6)} and ${fmtLen(20)}`);
      else if(Math.abs(v-CH)>1e-3){snap();const full=parseFloat($("wh").value)>=CH-.01;plan().ch=+v.toFixed(4);persist();syncCeil();if(full)$("wh").value=plan().ch;msg(`ceiling set to ${fmtLen(plan().ch)}`)}}}
function editCeil(){const cb=$("ceilB");if(cb.querySelector("input"))return;
  cb.innerHTML=`<input value="${fmtLen(CH)}" aria-label="ceiling height" spellcheck="false">`;const i=cb.querySelector("input");i.focus();i.select();
  const done=ok=>{if(!cb.contains(i))return;if(ok)setCeil(i.value);cb.textContent=fmtLen(CH);build()};
  i.onkeydown=e=>{e.stopPropagation();if(e.key==="Enter")done(true);if(e.key==="Escape")done(false)};i.onblur=()=>done(true)}
/* wall slider: while dragging, stretch the walls already built (no rebuild); rebuild once on release.
   a piece whose top sat at the old height follows the slider; a piece with a fixed top (window sill, door head) is just cut off. */
let WH_DRAG=false,whPend=false,WMESH=[];
function applyWH(nw){
  for(const w of WMESH){
    if(w.cap){w.me.visible=nw>.02&&(!w.vis||w.vis(nw));w.me.position.y=FLOOR+nw+(w.y1-w.y0)/2;continue}
    const top=w.tr?Math.min(nw,w.max??Infinity):Math.min(w.y1,nw),hh=top-w.y0;
    if(hh<.01){w.me.visible=false;continue}w.me.visible=true;w.me.scale.y=hh/w.h;w.me.position.y=FLOOR+w.y0+hh/2}
  if(TOUCH)packWalls()}
/* room tags: measure each tag once per build (full, and name only) so the render loop can dodge overlaps without reading the page */
function sizeLabels(){const L=labels.filter(l=>l.el);if(!L.length)return;
  L.forEach(l=>{l.el.style.visibility="hidden";l.el.style.display=""});
  L.forEach(l=>{l.W=l.el.offsetWidth;l.H=l.el.offsetHeight});
  L.forEach(l=>l.el.classList.add("nm"));
  L.forEach(l=>{l.W2=l.el.offsetWidth;l.H2=l.el.offsetHeight});
  L.forEach(l=>{l.el.classList.remove("nm");l.el.style.display="none";l.el.style.visibility="";l.st=0;l.tf=""})}
addEventListener("resize",()=>{if(labels.length){sizeLabels();req()}});   // phone rotate: font size can change with the media rules
function stretchWalls(nw){applyWH(nw);labels.forEach(l=>{l.p.y=Math.max(nw,1)+1.2});syncCeil();req()}   // room names ride along
$("wh").oninput=()=>{WH_DRAG=true;if(whPend)return;whPend=true;requestAnimationFrame(()=>{whPend=false;if(WH_DRAG)stretchWalls(parseFloat($("wh").value))})};
$("wh").onchange=()=>{WH_DRAG=false;whPend=false;build()};
$("ceilB").onclick=editCeil;$("lbl").onchange=build;
matchMedia("(prefers-color-scheme: dark)").addEventListener("change",build);
const mo=new MutationObserver(build);mo.observe(document.documentElement,{attributes:true,attributeFilter:["data-theme"]});

/* ---------- picking + dragging ---------- */
const ray=new THREE.Raycaster(),pt=new THREE.Vector2(),floorPlane=new THREE.Plane(new THREE.Vector3(0,1,0),-FLOOR),hitV=new THREE.Vector3();
function aim(e){const r=renderer.domElement.getBoundingClientRect();pt.set((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1);ray.setFromCamera(pt,cam)}
function floorAt(e){aim(e);return ray.ray.intersectPlane(floorPlane,hitV)?{x:hitV.x+BC.cx,y:hitV.z+BC.cy}:null}
function solidWall(o,k,a,b){return !(plan().open||[]).some(op=>op.t==="opening"&&op.o===o&&Math.abs(op.k-k)<.3&&op.c-op.w/2<=a+.05&&op.c+op.w/2>=b-.05)}
function wallClamp(f,x,y){
  if(f.a){const e=ext({...f,x,y}),c=ext(f),[nx,ny]=wallClamp({...c,a:0},e.x,e.y);return[x+nx-e.x,y+ny-e.y]}   // turned: keep the box it covers inside
  if(isTop(f)||isRug(f))return[x,y];const rm=roomAt(x+f.w/2,y+f.d/2)||roomAt(f.x+f.w/2,f.y+f.d/2);if(!rm)return[x,y];
  const out=!roomAt(x+f.w/2,y+f.d/2);
  const L=rm.x+HT,R=rm.x+rm.w-HT,Tp=rm.y+HT,B=rm.y+rm.d-HT;
  if(f.w<=R-L+.01){if(x<L&&(out||solidWall("v",rm.x,y,y+f.d)))x=L;if(x+f.w>R&&(out||solidWall("v",rm.x+rm.w,y,y+f.d)))x=R-f.w}
  if(f.d<=B-Tp+.01){if(y<Tp&&(out||solidWall("h",rm.y,x,x+f.w)))y=Tp;if(y+f.d>B&&(out||solidWall("h",rm.y+rm.d,x,x+f.w)))y=B-f.d}
  return[x,y];
}
function snapItem(f,x,y){
  const g=MET?5/CM:.25,R=MET?4:2;x=Math.round(x/g)*g;y=Math.round(y/g)*g;   // 3 in steps, or 5 cm in metric
  if(f.a){   /* turned piece: its covered box snaps to walls; it doesn't slide against neighbors (overlaps still get flagged) */
    const e=ext({...f,x,y}),rm=roomAt(x+f.w/2,y+f.d/2);
    if(rm&&!isTop(f)&&!isRug(f)){const L=rm.x+HT,R=rm.x+rm.w-HT,Tp=rm.y+HT,B=rm.y+rm.d-HT;
      if(Math.abs(e.x-L)<.6)x+=L-e.x;else if(Math.abs(e.x+e.w-R)<.6)x+=R-e.x-e.w;if(Math.abs(e.y-Tp)<.6)y+=Tp-e.y;else if(Math.abs(e.y+e.d-B)<.6)y+=B-e.y-e.d}
    [x,y]=wallClamp(f,x,y);f.x=+x.toFixed(R);f.y=+y.toFixed(R);return}
  const rm=roomAt(x+f.w/2,y+f.d/2);
  if(rm){const L=rm.x+HT,R=rm.x+rm.w-HT,Tp=rm.y+HT,B=rm.y+rm.d-HT;
    if(Math.abs(x-L)<.6)x=L;if(Math.abs(x+f.w-R)<.6)x=R-f.w;if(Math.abs(y-Tp)<.6)y=Tp;if(Math.abs(y+f.d-B)<.6)y=B-f.d}
  if(!isTop(f)&&!isRug(f)&&!isMount(f)){
    const others=plan().furn.filter(g=>g!==f&&!g.a&&!isTop(g)&&!isRug(g)&&!isMount(g)&&!tuck(f,g));
    const ov=g=>[Math.min(x+f.w,g.x+g.w)-Math.max(x,g.x),Math.min(y+f.d,g.y+g.d)-Math.max(y,g.y)];
    others.forEach(g=>{const [ox,oy]=ov(g);
      if(oy>.2){if(Math.abs(x+f.w-g.x)<.4)x=g.x-f.w;else if(Math.abs(x-(g.x+g.w))<.4)x=g.x+g.w}
      if(ox>.2){if(Math.abs(y+f.d-g.y)<.4)y=g.y-f.d;else if(Math.abs(y-(g.y+g.d))<.4)y=g.y+g.d}});
    others.forEach(g=>{const [ox,oy]=ov(g);if(ox>.05&&oy>.05){
      const all=[[g.x-f.w-x,0],[g.x+g.w-x,0],[0,g.y-f.d-y],[0,g.y+g.d-y]].sort((a,b)=>Math.abs(a[0]+a[1])-Math.abs(b[0]+b[1]));
      const ok=all.filter(([dx,dy])=>{const [cx2,cy2]=wallClamp(f,x+dx,y+dy);return Math.abs(cx2-x-dx)<.01&&Math.abs(cy2-y-dy)<.01});
      const mv=(ok[0]||all[0]);x+=mv[0];y+=mv[1]}});
  }
  [x,y]=wallClamp(f,x,y);
  f.x=+x.toFixed(R);f.y=+y.toFixed(R);
}
function moveObj(i){const f=plan().furn[i],o=furnObjs[i];if(isTop(f))f.e=surfaceUnder(f);if(o){o.position.y=FLOOR+(f.e||0)+(drag&&drag.held?.3:0);glideTo(o,f.x-BC.cx+f.w/2,f.y-BC.cy+f.d/2)}contacts();reqS()}
/* motion: furniture eases to where it's going (snaps stop looking like jumps) and turns when rotated.
   tiny cost: a few number updates per frame, only while something is still settling. nothing runs at rest.
   reduced-motion setting on the device = no easing at all */
const CALM=matchMedia("(prefers-reduced-motion: reduce)").matches;
let glides=[],spins=[];
function glideTo(o,x,z){if(CALM){o.position.x=x;o.position.z=z;return}
  const g=glides.find(m=>m.o===o);if(g){g.x=x;g.z=z}else glides.push({o,x,z});needs=true}
function spinIn(o,from,ms){if(CALM||!o)return;spins=spins.filter(m=>m.o!==o);spins.push({o,base:o.rotation.y,from,t0:performance.now(),ms});o.rotation.y+=from;needs=true}
function stepMotion(now,dt){const k=1-Math.exp(-Math.min(dt,50)/45);   // ~45 ms to close most of the gap, same feel at 30 or 120 fps
  glides=glides.filter(m=>{const o=m.o,dx=m.x-o.position.x,dz=m.z-o.position.z;
    if(!o.parent||Math.abs(dx)+Math.abs(dz)<.004){o.position.x=m.x;o.position.z=m.z;return false}
    o.position.x+=dx*k;o.position.z+=dz*k;return true});
  spins=spins.filter(m=>{const t=Math.min(1,(now-m.t0)/m.ms),e=1-Math.pow(1-t,3);m.o.rotation.y=m.base+m.from*(1-e);return t<1&&!!m.o.parent})}
/* what was clicked. walking: only the first thing you can actually see, so nothing gets grabbed through a wall */
function pickHit(){const hs=ray.intersectObjects(group.children,true);
  if(!WALK)return hs.find(h=>h.object.userData.k);
  const h=hs.find(h=>{const m=h.object.material;return h.object.isMesh&&m&&m.visible!==false&&m.type!=="ShadowMaterial"&&!(m.transparent&&m.opacity<.6)});
  return h&&h.object.userData.k?h:null}
let down=null;
const cv=renderer.domElement;
cv.tabIndex=-1;cv.style.outline="none";
cv.addEventListener("pointerdown",()=>{try{window.focus();cv.focus({preventScroll:true})}catch(_){}},true);
cv.addEventListener("pointerdown",e=>{ctl.zoomSpeed=e.pointerType==="touch"?1:.3;if(tween&&tween.peek){tween=null;ctl.enableDamping=true}else if(tween&&tween.intro){tween.el=tween.dur;stepTween(performance.now());req()}},true);   // a finger down stops the slide: the piece shouldn't move under it
cv.addEventListener("wheel",e=>{ctl.zoomSpeed=Math.min(4,Math.max(.5,Math.abs(e.deltaY)*(e.ctrlKey?.2:.03)*(e.deltaMode?20:1)))},{capture:true,passive:true});   // a bigger scroll zooms more. a fixed step crawled on a mouse wheel
/* touch: a finger needs more slack than a mouse before a tap counts as a drag */
const slop=e=>e.pointerType==="touch"?10:5;
/* a second finger means pinch / two-finger pan: drop any drag the first finger started and hand the gesture to the camera */
let touchN=0;
cv.addEventListener("pointerdown",e=>{if(e.pointerType!=="touch")return;touchN=e.isPrimary?1:touchN+1;
  if(touchN>1){down=null;if(drag)cancelDrag();if(wallDrag)cancelWall()}},true);
["pointerup","pointercancel"].forEach(t=>cv.addEventListener(t,e=>{if(e.pointerType==="touch")touchN=Math.max(0,touchN-1)}));
function cancelDrag(){const d=drag;drag=null;ctl.enabled=!WALK;view.className="grab";glowFadeOut();
  const s=hist.pop();if(d.moved&&s&&!PREVIEW)P[cur]=Object.assign(histDec(s),{name:plan().name});
  if(redoBak)redo=redoBak;updUR();build();renderCard()}
cv.addEventListener("pointerdown",e=>{
  if(e.button!==0||VIEW||!e.isPrimary)return;
  down={x:e.clientX,y:e.clientY};aim(e);
  if(MODE==="walls"&&wallDown(e))return;
  if(MODE)return;
  holdArm(e);grabAt(e);
});
/* start dragging what's under the pointer. held: a finger rested on it (touch.js), so its card waits until you let go */
function grabAt(e,held){
  const hit=pickHit(),card=()=>{if(held)$("card").hidden=true;else renderCard()};
  /* touch: on a phone furniture fills the screen, so a drag only moves the piece you already tapped or held. any other drag turns the camera */
  const grab=(k,i)=>held||e.pointerType!=="touch"||(sel&&sel.k===k&&sel.i===i);
  if(hit&&hit.object.userData.k==="art"&&grab("art",hit.object.userData.i)&&!locked("art",plan().art[hit.object.userData.i])){
    const i=hit.object.userData.i,a=plan().art[i],perp=a.k+a.side*(HT+.05);
    const pl=a.o==="h"?new THREE.Plane(new THREE.Vector3(0,0,1),-(perp-BC.cy)):new THREE.Plane(new THREE.Vector3(1,0,0),-(perp-BC.cx));
    if(!ray.ray.intersectPlane(pl,hitV))return;
    const al=a.o==="h"?hitV.x+BC.cx:hitV.z+BC.cy;
    snap();drag={art:true,i,pl,oa:al-a.c,oy:hitV.y-FLOOR-a.y,moved:false};ctl.enabled=false;cv.setPointerCapture(e.pointerId);view.className="drag";
    if(!(sel&&sel.k==="art"&&sel.i===i)){sel={k:"art",i};build();card()}
    return;
  }
  if(hit&&hit.object.userData.k==="open"&&grab("open",hit.object.userData.i)&&!locked("open",plan().open[hit.object.userData.i])){
    const i=hit.object.userData.i,fp=floorAt(e);if(!fp)return;
    snap();drag={open:true,i,moved:false};ctl.enabled=false;cv.setPointerCapture(e.pointerId);view.className="drag";
    if(!(sel&&sel.k==="open"&&sel.i===i)){sel={k:"open",i};build();card()}
    return;
  }
  if(e.shiftKey&&hit&&hit.object.userData.k==="furn"){const i=hit.object.userData.i;down=null;
    if(locked("furn",plan().furn[i])){msg("it's locked · unlock it to move it with others");return}
    if(sel&&sel.k==="furn"&&!GRP.size)GRP.add(sel.i);
    if(GRP.has(i)){GRP.delete(i);if(sel&&sel.i===i){const r=[...GRP];sel=r.length?{k:"furn",i:r[r.length-1]}:null}}else{GRP.add(i);sel={k:"furn",i}}
    if(GRP.size<2)GRP.clear();build();renderCard();msg(GRP.size?`${GRP.size} pieces picked · drag any one to move them all`:"one piece picked");return}
  if(hit&&hit.object.userData.k==="furn"&&grab("furn",hit.object.userData.i)&&!locked("furn",plan().furn[hit.object.userData.i])){
    const i=hit.object.userData.i,f=plan().furn[i],fp=floorAt(e);
    if(!fp)return;
    if(!GRP.has(i))GRP.clear();
    snap();drag={i,ox:fp.x-f.x,oy:fp.y-f.y,moved:false,x0:f.x,y0:f.y,grp:[...GRP].filter(j=>j!==i).map(j=>({j,x:plan().furn[j].x,y:plan().furn[j].y}))};
    ctl.enabled=false;cv.setPointerCapture(e.pointerId);view.className="drag";
    if(!(sel&&sel.k==="furn"&&sel.i===i)){sel={k:"furn",i};build();card()}
  }
}
cv.addEventListener("pointermove",e=>{
  if((WALK&&!drag)||!e.isPrimary)return;
  if(MODE){modeMove(e);return}
  if(drag&&!drag.moved&&down&&Math.hypot(e.clientX-down.x,e.clientY-down.y)<slop(e)+1)return;
  if(drag&&drag.art){aim(e);if(!ray.ray.intersectPlane(drag.pl,hitV))return;const a=plan().art[drag.i],c0=a.c,y0=a.y;
    placeArt(a,(a.o==="h"?hitV.x+BC.cx:hitV.z+BC.cy)-drag.oa);
    a.y=Math.min(CH-a.h/2-.1,Math.max(a.h/2+.25,Math.round((hitV.y-FLOOR-drag.oy)*4)/4));
    if(a.c!==c0||a.y!==y0){drag.moved=true;drawAllArt()}return}   // it snaps in 3 in steps: most moves change nothing, so skip the redraw
  if(drag&&drag.open){const fp=floorAt(e);if(!fp)return;const d=plan().open[drag.i],W=wallNear(fp,3,d.o,d.k);
    const along=d.o==="h"?fp.x:fp.y,c0=d.c;d.c=W?Math.min(W.b-d.w/2,Math.max(W.a+d.w/2,Math.round(along*4)/4)):Math.round(along*4)/4;
    if(d.c!==c0){drag.moved=true;build()}return}   // full rebuild only when the door really moved a step
  if(!drag)return;const fp=floorAt(e);if(!fp)return;
  const f=plan().furn[drag.i],x0=f.x,y0=f.y;
  if(e.altKey){const q=MET?CM:24,[ax,ay]=wallClamp(f,Math.round((fp.x-drag.ox)*q)/q,Math.round((fp.y-drag.oy)*q)/q);f.x=+ax.toFixed(MET?4:3);f.y=+ay.toFixed(MET?4:3)}
  else if(e.shiftKey){const [ax,ay]=wallClamp(f,Math.round(fp.x-drag.ox),Math.round(fp.y-drag.oy));f.x=+ax.toFixed(3);f.y=+ay.toFixed(3)}   // shift = whole feet
  else snapItem(f,fp.x-drag.ox,fp.y-drag.oy);
  if(f.x===x0&&f.y===y0)return;   // same snapped spot: no new contact shadows, no shadow map redraw
  drag.moved=true;
  if(drag.grp&&drag.grp.length){const dx=f.x-drag.x0,dy=f.y-drag.y0;   // the others keep their spacing: same step as the piece under the mouse
    drag.grp.forEach(m=>{const g=plan().furn[m.j],o=furnObjs[m.j];if(!g)return;const [ax,ay]=wallClamp(g,m.x+dx,m.y+dy);g.x=+ax.toFixed(3);g.y=+ay.toFixed(3);
      if(isTop(g))g.e=surfaceUnder(g);if(o){o.position.y=FLOOR+(g.e||0);glideTo(o,g.x-BC.cx+g.w/2,g.y-BC.cy+g.d/2)}})}
  moveObj(drag.i);clrDraw(drag.i);
});
cv.addEventListener("pointerup",e=>{
  if(!e.isPrimary)return;
  if(VIEW||(WALK&&!drag)){down=null;return}
  const moved=down&&Math.hypot(e.clientX-down.x,e.clientY-down.y)>slop(e);
  if(wallDrag){wallUp();down=null;return}
  if(MODE){if(down&&!moved)modeClick(e);down=null;return}
  if(drag){const d=drag;drag=null;ctl.enabled=!WALK;view.className="grab";glowFadeOut();
    if(d.moved){persist();build();renderCard()}else{hist.pop();if(redoBak)redo=redoBak;updUR();
      if(d.held){if(!d.art&&!d.open)moveObj(d.i);renderCard()}else if(!WALK){aim(e);tapTwice(e,pickHit())}}down=null;return}
  if(down&&!moved){aim(e);const hit=ray.intersectObjects(group.children,true).find(h=>h.object.userData.k);if(tapTwice(e,hit)){down=null;return}GRP.clear();
    sel=hit?{k:hit.object.userData.k,i:hit.object.userData.i}:null;build();renderCard()}
  down=null;
});

/* ---------- place doors/windows + measure ---------- */
function dropGhost(){if(!ghost)return;scene.remove(ghost);ghost.geometry.dispose();ghost.material.dispose();ghost=null;req()}
let MODE=null,ghost=null,mPts=[],mLines=[],mPend=null,mGroup=new THREE.Group();scene.add(mGroup);
function wallNear(p,maxD,o,k){let best=null,bd=maxD;
  WALLS.forEach(W=>{if(o&&(W.o!==o||Math.abs(W.k-k)>.3))return;const al=W.o==="h"?p.x:p.y,pe=W.o==="h"?p.y:p.x;
    if(al<W.a-.2||al>W.b+.2)return;const dd=Math.abs(pe-W.k);if(dd<bd){bd=dd;best=W}});return best}
function roomOnSide(p,o,k,c,s){const pt=o==="h"?[c,k+s*.5]:[k+s*.5,c];return p.rooms.some(q=>pt[0]>=q.x&&pt[0]<=q.x+q.w&&pt[1]>=q.y&&pt[1]<=q.y+q.d)}
function pickSide(o,k,c){
  const camP=o==="h"?cam.position.z+BC.cy:cam.position.x+BC.cx;let s=camP>=k?1:-1;
  if(!roomOnSide(plan(),o,k,c,s)&&roomOnSide(plan(),o,k,c,-s))s=-s;return s;
}
function placeArt(a,along){
  const W=wallNear(a.o==="h"?{x:along,y:a.k}:{x:a.k,y:along},.5,a.o,a.k);
  let c=Math.round(along*4)/4;
  const t=alignTargets(Object.assign({},a,{c:along})).sort((p,q)=>Math.abs(p.c-along)-Math.abs(q.c-along))[0];
  if(t&&Math.abs(t.c-along)<.35)c=t.c;
  if(W)c=Math.min(W.b-a.w/2-.05,Math.max(W.a+a.w/2+.05,c));
  (plan().open||[]).forEach(op=>{if(op.o!==a.o||Math.abs(op.k-a.k)>.3)return;const gap=op.w/2+a.w/2+.35;
    if(Math.abs(c-op.c)<gap)c=c<op.c?op.c-gap:op.c+gap});
  a.c=+c.toFixed(3);
}
function setMode(m,keep){
  closeBoxes();
  MODE=keep?m:MODE===m?null:m;mPend=null;mHover=null;mLaser=null;
  if(MODE!=="measure"){mLines=[];HOVL=null;tmClose()}
  $("mKind").hidden=MODE!=="measure";$("mKind").querySelectorAll("button").forEach(b=>b.classList.toggle("on",b.dataset.k===MKIND));
  $("mMeas").classList.toggle("on",MODE==="measure");
  $("mode").hidden=!MODE;view.className=MODE?"place":"grab";
  if(MODE!=="walls"){wallHL(null);wHover=null;cv.style.cursor=""}
  $("modeTxt").textContent=MODE==="walls"?`drag a wall to move it · rooms on both sides change together · ${MET?"5 cm":"3 in"} steps`:MODE==="measure"?(MKIND==="wall"?(TOUCH?"tap two spots on a wall · orange = snapped":"click two spots on a wall · orange = snapped to a corner, door, window or art edge · shift = level or plumb"):MKIND==="laser"?(TOUCH?"tap a spot to see the gap on 4 sides":"click a spot to see the gap to the nearest wall or item on 4 sides · hover to preview"):(TOUCH?"tap two spots · orange = snapped to an edge":"click two spots · orange = snapped to an edge · near-straight lines snap straight")):MODE?`${TOUCH?"tap":"click"} a wall to add a ${MODE}`:"";
  clearBtn();
  if(!MODE)dropGhost();
  drawMeasures();
}
$("mMeas").onclick=()=>setMode("measure");
$("mKind").onclick=e=>{const b=e.target.closest("button");if(b&&b.dataset.k!==MKIND)setMKind(b.dataset.k)};

/* ---------- move walls: drag a wall line, every room edge on it moves together ---------- */
let wallDrag=null,wHover=null,hlGroup=new THREE.Group();scene.add(hlGroup);
const WSTEP=.25,WMIN=1.5;
function wallUnder(e){const fp=hitAt(e);return fp?wallNear(fp,.6):null}
function wallHL(W,on){
  hlGroup.children.slice().forEach(o=>{hlGroup.remove(o);o.geometry&&o.geometry.dispose()});
  if(W){const wh=Math.max(.3,parseFloat($("wh").value)||8),len=W.b-W.a+T,mid=(W.a+W.b)/2,m=new THREE.MeshBasicMaterial({color:on?0xe08a3c:0x46607e,transparent:true,opacity:on?.55:.35,depthTest:false});
    const g=W.o==="h"?new THREE.BoxGeometry(len,wh+.1,T*1.6):new THREE.BoxGeometry(T*1.6,wh+.1,len),me=new THREE.Mesh(g,m);
    me.position.set((W.o==="h"?mid:W.k)-BC.cx,FLOOR+(wh+.1)/2,(W.o==="h"?W.k:mid)-BC.cy);me.renderOrder=19;hlGroup.add(me)}
  req();
}
function wallDown(e){
  const W=wallUnder(e);if(!W)return false;
  const p=plan(),on=(v,a,b)=>Math.abs(v-W.k)<.01&&Math.min(b,W.b)-Math.max(a,W.a)>.01;
  const rooms=[];p.rooms.forEach(r=>{
    if(W.o==="v"){if(on(r.x,r.y,r.y+r.d))rooms.push({r,lo:true,p:r.x,s:r.w});if(on(r.x+r.w,r.y,r.y+r.d))rooms.push({r,lo:false,p:r.x,s:r.w})}
    else{if(on(r.y,r.x,r.x+r.w))rooms.push({r,lo:true,p:r.y,s:r.d});if(on(r.y+r.d,r.x,r.x+r.w))rooms.push({r,lo:false,p:r.y,s:r.d})}});
  if(!rooms.length)return false;
  const inW=x=>x.o===W.o&&Math.abs(x.k-W.k)<.05&&x.c>=W.a-.01&&x.c<=W.b+.01;
  let lo=-Infinity,hi=Infinity;rooms.forEach(q=>{if(q.lo)hi=Math.min(hi,q.s-WMIN);else lo=Math.max(lo,WMIN-q.s)});
  const fp=floorAt(e);if(!fp)return false;
  snap();
  wallDrag={W,rooms,open:(p.open||[]).filter(inW).map(d=>({d,k:d.k})),art:(p.art||[]).filter(inW).map(a=>({a,k:a.k})),lo,hi,start:W.o==="v"?fp.x:fp.y,delta:0};
  ctl.enabled=false;cv.setPointerCapture(e.pointerId);sel=null;wallHL(W,true);
  return true;
}
function wallLabel(){const d=wallDrag;
  const sg=v=>(v>0?"+":"")+(v<0?"-":"")+fmtLen(Math.abs(v));
  $("modeTxt").textContent=d.rooms.map(q=>q.r.j?`${q.r.n} ${fmtArea(roomArea(plan(),q.r))}`:`${q.r.n} ${fmtLen(ISZ(q.r.w))} × ${fmtLen(ISZ(q.r.d))}`).filter((v,i,a)=>a.indexOf(v)===i).join(" · ")+(d.delta?`  (moved ${sg(d.delta)})`:"")}
function wallMove(e){
  if(!wallDrag){const W=wallUnder(e);if(W!==wHover){wHover=W;wallHL(W,false);cv.style.cursor=W?(W.o==="v"?"ew-resize":"ns-resize"):""}return}
  const fp=floorAt(e);if(!fp)return;const d=wallDrag;
  const ws=MET?5/CM:WSTEP,R=MET?4:3;let delta=Math.round(((d.W.o==="v"?fp.x:fp.y)-d.start)/ws)*ws;delta=Math.max(d.lo,Math.min(d.hi,delta));
  if(+delta.toFixed(R)===d.delta)return;d.delta=+delta.toFixed(R);
  const v=d.W.o==="v";
  d.rooms.forEach(q=>{if(q.lo){q.r[v?"x":"y"]=+(q.p+d.delta).toFixed(R);q.r[v?"w":"d"]=+(q.s-d.delta).toFixed(R)}else q.r[v?"w":"d"]=+(q.s+d.delta).toFixed(R)});
  d.open.forEach(o=>o.d.k=+(o.k+d.delta).toFixed(R));d.art.forEach(o=>o.a.k=+(o.k+d.delta).toFixed(R));
  build();wallHL(Object.assign({},d.W,{k:d.W.k+d.delta}),true);wallLabel();
}
function wallUp(){
  const d=wallDrag;wallDrag=null;ctl.enabled=!WALK;
  if(!d.delta){hist.pop();if(redoBak)redo=redoBak;updUR()}else{persist();msg(`wall moved ${d.delta>0?"+":"-"}${fmtLen(Math.abs(d.delta))} · undo puts it back`)}
  build();renderCard();wHover=null;wallHL(null);setTimeout(()=>{if(MODE==="walls")$("modeTxt").textContent=`drag a wall to move it · rooms on both sides change together · ${MET?"5 cm":"3 in"} steps`},1600);
}
/* the drag was cut off (a second finger, the system took the touch): the wall goes back */
function cancelWall(){wallDrag=null;ctl.enabled=!WALK;const s=hist.pop();if(s)P[cur]=Object.assign(histDec(s),{name:plan().name});if(redoBak)redo=redoBak;
  setMode("walls",true);wHover=null;wallHL(null);build();renderCard()}
$("mDone").onclick=()=>setMode(MODE);
$("mClear").onclick=()=>{if(pins().length){snap();delete plan().tape;persist()}const n=mLines.length+0;mLines=[];mPend=null;tmClose();drawMeasures();clearBtn();msg("all tape lines cleared"+(n||hist.length?" · undo brings pinned ones back":""))};
function placeAt(fp){const W=wallNear(fp,2);if(!W)return null;const w=MODE==="door"?2.67:MODE==="opening"?3:4,len=W.b-W.a;if(len<w+.2)return null;
  const al=W.o==="h"?fp.x:fp.y;return{t:MODE,o:W.o,k:W.k,c:Math.min(W.b-w/2-.1,Math.max(W.a+w/2+.1,Math.round(al*4)/4)),w,s:1,hg:1,lock:false,n:MODE}}
/* measure point: snap to wall faces and furniture edges (within 0.4 ft), shift locks straight */
const SNAP_R=.4;
/* which face of a wall: -1 = low side, +1 = high side. outside walls always use the inside face. */
function faceSide(o,k,along,toward){
  const inRoom=v=>plan().rooms.some(q=>{const px=o==="v"?v:along,py=o==="v"?along:v;return px>=q.x&&px<=q.x+q.w&&py>=q.y&&py<=q.y+q.d});
  const lo=inRoom(k-.5),hi=inRoom(k+.5);
  if(lo&&!hi)return -1;if(hi&&!lo)return 1;
  return toward<k?-1:1;
}
function measPt(fp,from,straight){
  let x=fp.x,y=fp.y,sx=false,sy=false;
  const cx=[],cy=[],near=(v,a,b)=>v>=a-.3&&v<=b+.3;
  WALLS.forEach(W=>{
    if(W.o==="v"&&near(fp.y,W.a,W.b)){
      if(Math.abs(fp.x-W.k)<=HT+.05){x=W.k+faceSide("v",W.k,fp.y,from?from.x:fp.x)*HT;sx=true}   // clicked the wall itself: use the face toward the room / start point
      cx.push(W.k-HT,W.k+HT)}
    if(W.o==="h"&&near(fp.x,W.a,W.b)){
      if(Math.abs(fp.y-W.k)<=HT+.05){y=W.k+faceSide("h",W.k,fp.x,from?from.y:fp.y)*HT;sy=true}
      cy.push(W.k-HT,W.k+HT)}});
  (plan().furn||[]).forEach(f=>{if(isRug(f))return;
    if(near(fp.y,f.y,f.y+f.d))cx.push(f.x,f.x+f.w);
    if(near(fp.x,f.x,f.x+f.w))cy.push(f.y,f.y+f.d)});
  const pick=(v,list)=>{let b=null,bd=SNAP_R;list.forEach(c=>{const d=Math.abs(c-v);if(d<bd){bd=d;b=c}});return b};
  if(!sx){const c=pick(fp.x,cx);if(c!=null){x=c;sx=true}}
  if(!sy){const c=pick(fp.y,cy);if(c!=null){y=c;sy=true}}
  const mq=MET?CM:12;if(!sx)x=Math.round(x*mq)/mq;if(!sy)y=Math.round(y*mq)/mq;
  if(straight&&from){if(Math.abs(x-from.x)>=Math.abs(y-from.y)){y=from.y;sy=false}else{x=from.x;sx=false}}
  else if(from){const dx=Math.abs(x-from.x),dy=Math.abs(y-from.y);   // within 5° of straight: snap straight, no shift key needed (phones have none)
    if(dy&&dy<=dx*.0875){y=from.y;sy=false}else if(dx&&dx<=dy*.0875){x=from.x;sx=false}}
  return{x,y,snap:sx||sy};
}
let mHover=null,mLastE=null,mLaser=null;
/* laser: from one spot, the gap to the nearest wall face or item on all 4 sides */
let MKIND="laser";try{MKIND=localStorage.getItem("apt3d-mkind")||"laser"}catch(e){}
function laserAt(fp){
  const p=plan(),P={x:fp.x,y:fp.y,snap:false};
  if(!p.rooms.some(q=>P.x>=q.x&&P.x<=q.x+q.w&&P.y>=q.y&&P.y<=q.y+q.d))return [];
  const gapOpen=(o,k,al)=>(p.open||[]).some(d=>d.nowall&&d.o===o&&Math.abs(d.k-k)<.05&&Math.abs(al-d.c)<=d.w/2);
  const furn=(p.furn||[]).filter(f=>!isRug(f)&&!isMount(f)&&!isTop(f)&&!(P.x>f.x&&P.x<f.x+f.w&&P.y>f.y&&P.y<f.y+f.d));
  const out=[];
  [[1,0],[-1,0],[0,1],[0,-1]].forEach(([dx,dy])=>{
    const ax=dx?"x":"y",cr=dx?"y":"x",o=dx?"v":"h",v0=P[ax];let best=Infinity;
    const tryC=c=>{const d=(c-v0)*(dx||dy);if(d>1e-3&&d<best)best=d};
    WALLS.forEach(W=>{if(W.o!==o||P[cr]<W.a-1e-3||P[cr]>W.b+1e-3||gapOpen(o,W.k,P[cr]))return;tryC(W.k-HT);tryC(W.k+HT)});
    furn.forEach(f=>{const lo=dx?f.y:f.x,hi=dx?f.y+f.d:f.x+f.w;if(P[cr]<=lo||P[cr]>=hi)return;const a=dx?f.x:f.y,b=dx?f.x+f.w:f.y+f.d;tryC(a);tryC(b)});
    if(best<200){const B={x:P.x+dx*best,y:P.y+dy*best,snap:true};out.push({a:P,b:B,laser:true})}});
  return out;
}
/* wall tape: measure on a wall face (heights, gaps between a door and a picture, sill to ceiling).
   a wall point keeps the plan spot on the face (x, y), its height off the floor (h), and the line keeps which face (w: o, k, s).
   the first click picks the face; the second point slides on that same face, so a line never jumps to another wall. */
const WSNAP=.25;
function wallFace(o,k,s){return k+s*HT}
function wallOf(o,k,s){let best=null,bd=.35;WALLS.forEach(W=>{if(W.o!==o)return;const d=Math.abs(W.k-k);if(d<bd){bd=d;best=W}});return best}
function wallSnaps(w,al,h){   // edges worth snapping to near the pointer: room corners, floor, ceiling, door and window sides and heights, art edges and center
  const p=plan(),A=[],H=[0,CH],D1=Math.min(6.8,CH-.35),S1=Math.min(6.5,CH-.5),S0=Math.min(3,S1-1),
    near=(lo,hi,y0,y1)=>{if(al>=lo-1&&al<=hi+1)H.push(y0,y1);if(h>=y0-1&&h<=y1+1)A.push(lo,hi)};   // an item's heights only count beside it, its sides only at its height
  WALLS.forEach(V=>{if(V.o!==w.o&&w.k>=V.a-HT-.01&&w.k<=V.b+HT+.01)A.push(V.k-HT,V.k+HT)});
  (p.open||[]).forEach(d=>{if(d.o!==w.o||Math.abs(d.k-w.k)>.3)return;const a=d.c-d.w/2,b=d.c+d.w/2;
    if(d.t==="door")near(a,b,0,D1);else if(d.t==="window")near(a,b,S0,S1);else A.push(a,b)});
  (p.art||[]).forEach(a=>{if(a.o!==w.o||Math.abs(a.k-w.k)>.3||(a.side||1)!==w.s)return;near(a.c-a.w/2,a.c+a.w/2,a.y-a.h/2,a.y+a.h/2);if(al>=a.c-a.w/2&&al<=a.c+a.w/2)H.push(a.y)});
  return{al:A,ht:H}}
function wallPt(e,from,straight){
  aim(e);const {cx,cy}=BC;let w,al,h;
  if(from){w=from.w;const f=wallFace(w.o,w.k,w.s),n=w.o==="h"?new THREE.Vector3(0,0,1):new THREE.Vector3(1,0,0),
      pl=new THREE.Plane(n,-(w.o==="h"?f-cy:f-cx)),q=new THREE.Vector3();
    if(!ray.ray.intersectPlane(pl,q))return null;al=w.o==="h"?q.x+cx:q.z+cy;h=q.y-FLOOR}
  else{
    const hit=ray.intersectObjects(group.children,true).find(x=>x.object.isMesh&&x.face&&x.object.material&&x.object.material.visible!==false);
    if(!hit)return null;const n=hit.face.normal.clone().transformDirection(hit.object.matrixWorld);
    if(Math.abs(n.y)>.3)return null;   // floor, ceiling or a tabletop
    const o=Math.abs(n.z)>=Math.abs(n.x)?"h":"v",s=(o==="h"?n.z:n.x)>0?1:-1,px=hit.point.x+cx,py=hit.point.z+cy,perp=o==="h"?py:px;al=o==="h"?px:py;
    let W=null,bd=.6;WALLS.forEach(V=>{if(V.o!==o||al<V.a-HT-.05||al>V.b+HT+.05)return;const d=(perp-wallFace(o,V.k,s))*s;if(d>-HT-.02&&Math.abs(d)<Math.abs(bd)){bd=d;W=V}});   // the face this hit sits on, set into (door, window glass) or just in front of (art, trim)
    if(!W)return null;w={o,k:W.k,s};h=hit.point.y-FLOOR}
  const W=wallOf(w.o,w.k,w.s),lo=W?W.a-HT:-1e4,hi=W?W.b+HT:1e4,S=wallSnaps(w,al,h);
  const pick=(v,list)=>{let b=null,bd=WSNAP;list.forEach(c=>{const d=Math.abs(c-v);if(d<bd){bd=d;b=c}});return b};
  let sa=pick(al,S.al),sh=pick(h,S.ht);
  const mq=MET?CM:12;al=sa!=null?sa:Math.round(al*mq)/mq;h=sh!=null?sh:Math.round(h*mq)/mq;
  if(from){const da=Math.abs(al-from.al),dh=Math.abs(h-from.h);   // within 5° of level or plumb snaps straight; shift forces it
    if(straight){if(da>=dh){h=from.h;sh=null}else{al=from.al;sa=null}}
    else if(dh&&dh<=da*.0875){h=from.h;sh=null}else if(da&&da<=dh*.0875){al=from.al;sa=null}}
  al=Math.min(hi,Math.max(lo,al));h=Math.min(CH,Math.max(0,h));
  const f=wallFace(w.o,w.k,w.s);
  return{x:w.o==="h"?al:f,y:w.o==="h"?f:al,h:+h.toFixed(4),al,snap:sa!=null||sh!=null,w}}
const wAl=(q,w)=>w.o==="h"?q.x:q.y;
function wallV(q,w,off=.015){const f=wallFace(w.o,w.k,w.s)+w.s*off,{cx,cy}=BC;
  return w.o==="h"?new THREE.Vector3(wAl(q,w)-cx,FLOOR+(q.h||0),f-cy):new THREE.Vector3(f-cx,FLOOR+(q.h||0),wAl(q,w)-cy)}
const wallN=w=>w.o==="h"?new THREE.Vector3(0,0,w.s):new THREE.Vector3(w.s,0,0);
const tLen=L=>L.w?Math.hypot(wAl(L.b,L.w)-wAl(L.a,L.w),(L.b.h||0)-(L.a.h||0)):Math.hypot(L.b.x-L.a.x,L.b.y-L.a.y);
const sameFace=(a,b)=>a&&b&&a.o===b.o&&Math.abs(a.k-b.k)<.01&&a.s===b.s;
function wallTapeHit(q){let best=null,bd=.16;   // a click on a wall tape's band, away from its ends
  pins().concat(mLines).forEach(L=>{if(L.off||!sameFace(L.w,q.w))return;const ax=wAl(L.a,L.w),ay=L.a.h||0,dx=wAl(L.b,L.w)-ax,dy=(L.b.h||0)-ay,l2=dx*dx+dy*dy;if(l2<.01)return;
    const t=((q.al-ax)*dx+(q.h-ay)*dy)/l2,len=Math.sqrt(l2);if(t*len<.3||(1-t)*len<.3)return;
    const d=Math.hypot(q.al-ax-t*dx,q.h-ay-t*dy);if(d<bd){bd=d;best=L}});return best}
const wPlain=q=>({x:q.x,y:q.y,h:q.h,snap:q.snap||undefined});
function setMKind(k){MKIND=k;try{localStorage.setItem("apt3d-mkind",k)}catch(e){}mPend=null;mHover=null;mLaser=null;if(MODE==="measure")setMode("measure",true)}
function hitAt(e){aim(e);
  const h=ray.intersectObjects(group.children,true).find(x=>x.object.isMesh&&x.object.material&&x.object.material.visible!==false&&x.object.material.type!=="ShadowMaterial");
  return h?{x:h.point.x+BC.cx,y:h.point.z+BC.cy}:floorAt(e)}
function modeMove(e){
  if(MODE==="walls"){wallMove(e);return}
  if(MODE==="measure"){mLastE=e;
    if(MKIND==="laser"){const fp=floorAt(e);mLaser=fp?laserAt(fp):null;drawMeasures();return}
    if(MKIND==="wall"){if(mPend){const q=wallPt(e,mPend.q,e.shiftKey);if(q){mPend.q2=q;mPend.b=wPlain(q)}}else mHover=wallPt(e);drawMeasures();return}
    const fp=hitAt(e);if(!fp)return;
    if(mPend)mPend.b=measPt(fp,mPend.a,e.shiftKey);else mHover=measPt(fp);
    drawMeasures();return}
  const fp=hitAt(e);if(!fp)return;
  const d=placeAt(fp);dropGhost();if(!d)return;
  const h=Math.max(parseFloat($("wh").value),2.5),l=d.w;
  ghost=new THREE.Mesh(new THREE.BoxGeometry(d.o==="h"?l:T*2,h,d.o==="h"?T*2:l),new THREE.MeshBasicMaterial({color:0x46607e,transparent:true,opacity:.35,depthWrite:false}));
  ghost.position.set((d.o==="h"?d.c:d.k)-BC.cx,FLOOR+h/2,(d.o==="h"?d.k:d.c)-BC.cy);scene.add(ghost);req();
}
function modeClick(e){
  if(MODE==="measure"&&MKIND==="laser"){const fp=floorAt(e),hit=fp&&tapeHit(fp);if(hit){tapeTap(hit);return}tmClose();const L=fp?laserAt(fp):[];
    if(!L.length){msg(TOUCH?"tap inside a room":"click inside a room");return}
    addLines(L,true);mLaser=null;return}
  if(MODE==="measure"&&MKIND==="wall"){
    if(!mPend){const q=wallPt(e);if(!q){tmClose();msg(TOUCH?"tap a wall":"point at a wall");return}const hit=wallTapeHit(q);if(hit){tapeTap(hit);return}tmClose();mPend={a:wPlain(q),b:wPlain(q),w:q.w,q:{...q},q2:q};mHover=null}
    else{const q=wallPt(e,mPend.q,e.shiftKey)||mPend.q2,L={a:mPend.a,b:wPlain(q),w:{...mPend.w}};mPend=null;if(tLen(L)>.05)addLines([L])}
    drawMeasures();return}
  const fp=hitAt(e);if(!fp)return;
  if(MODE==="measure"){
    if(!mPend){const hit=tapeHit(fp);if(hit){tapeTap(hit);return}tmClose();const p=measPt(fp);mPend={a:p,b:p};mHover=null}
    else{const p=measPt(fp,mPend.a,e.shiftKey);const a=mPend.a;mPend=null;if(Math.hypot(p.x-a.x,p.y-a.y)>.05)addLines([{a,b:p}])}
    drawMeasures();return}
  const d=placeAt(fp);if(!d){msg(TOUCH?"tap closer to a wall":"click closer to a wall");return}
  snap();plan().open.push(d);sel={k:"open",i:plan().open.length-1};persist();dropGhost();
  const m=MODE;setMode(MODE);build();renderCard();msg(`${m} added · drag it along the wall, flip it on its card`);
}
const fmtImp=v=>{const inch=Math.round(v*12),f=Math.floor(inch/12),i=inch%12;return f?`${f}′ ${i}″`:`${i}″`},fmtFt=v=>MET?fmtMet(v,"ft",true):fmtImp(v);
const MLINE=new THREE.LineBasicMaterial({color:0x5a4300,depthTest:false,toneMapped:false}),
  TAPEY=FLOOR+.03,BBP=.025;   // tape lies on the floor, just above the grid. BBP: how far the baseboard sticks out past the wall face
/* end dots are flat markers on the floor (a white rim, then the color), so nothing floats */
const MDOT=[[.1,0x2f4a6a],[.13,0xb8400a]].map(([r,c])=>{const g=new THREE.CircleGeometry(r,20),rg=new THREE.CircleGeometry(r+.035,20);g.rotateX(-Math.PI/2);rg.rotateX(-Math.PI/2);
  return{g,rg,m:new THREE.MeshBasicMaterial({color:c,depthTest:false,depthWrite:false,toneMapped:false})}}),
  MRIM=new THREE.MeshBasicMaterial({color:0xffffff,depthTest:false,depthWrite:false,toneMapped:false});
const MDOTW=[.1,.13].map(r=>({g:new THREE.CircleGeometry(r,20),rg:new THREE.CircleGeometry(r+.035,20)}));   // the same dots, standing up for wall tape
function mDot(P,sn,w){const k=MDOT[sn?1:0],G=w?MDOTW[sn?1:0]:k,d=new THREE.Group(),r=new THREE.Mesh(G.rg,MRIM),c=new THREE.Mesh(G.g,k.m);r.renderOrder=23;c.renderOrder=24;d.add(r,c);d.position.copy(P);
  if(w)d.rotation.y=w.o==="h"?(w.s>0?0:Math.PI):(w.s>0?Math.PI/2:-Math.PI/2);return d}
/* where a line ends on a wall face, the baseboard sits in the way: stop the drawn tape at the baseboard face.
   the number still reads wall face to wall face, so sizes stay true. */
function bbTrim(p,dx,dy){let t=0;
  WALLS.forEach(W=>{const v=W.o==="v",f=v?p.x:p.y,al=v?p.y:p.x,dn=v?dx:dy;if(al<W.a-.01||al>W.b+.01)return;
    [W.k-HT,W.k+HT].forEach(face=>{if(Math.abs(f-face)<.01&&(face-W.k)*dn>0&&Math.abs(dn)>.05)t=Math.max(t,BBP/Math.abs(dn))})});
  return Math.min(t,.3)}
/* measure lines look like a tape measure lying on the floor: a flat colored blade with a faint soft edge, a metal hook
   at the start, soft inch ticks on one edge (longer at 6 in), a full tick and a number at every foot.
   ticks are one merged mesh, numbers are tiny shared planes with cached textures, so it stays cheap. */
const MTICK=new THREE.MeshBasicMaterial({color:0x1d1a10,transparent:true,opacity:.72,depthTest:false,depthWrite:false,side:THREE.DoubleSide,toneMapped:false}),
  MHOOK=new THREE.MeshBasicMaterial({color:0x8d9198,depthTest:false,depthWrite:false,side:THREE.DoubleSide,toneMapped:false}),
  MEDGE=new THREE.MeshBasicMaterial({color:0x000000,transparent:true,opacity:.14,depthTest:false,depthWrite:false,side:THREE.DoubleSide,toneMapped:false}),
  MGLOW=new THREE.MeshBasicMaterial({color:0x7fa8d8,transparent:true,opacity:.55,depthTest:false,depthWrite:false,side:THREE.DoubleSide,toneMapped:false}),
  TAPEN=new Map(),TAPENG=new THREE.PlaneGeometry(.26,.13),TAPENGW=new THREE.PlaneGeometry(.26,.13);TAPENG.rotateX(-Math.PI/2);KEEPG.add(TAPENG);KEEPG.add(TAPENGW);
function tapeNum(t){let m=TAPEN.get(t);if(m)return m;
  const c=document.createElement("canvas");c.width=96;c.height=48;const g=c.getContext("2d");
  g.font="700 38px Inter,system-ui,sans-serif";g.textAlign="center";g.textBaseline="middle";g.fillStyle="#1d1a10";g.fillText(t,48,26);
  const tx=new THREE.CanvasTexture(c);tx.encoding=THREE.sRGBEncoding;tx.anisotropy=ANISO;KEEP.add(tx);
  m=new THREE.MeshBasicMaterial({map:tx,transparent:true,depthTest:false,depthWrite:false,toneMapped:false});TAPEN.set(t,m);return m}
/* t0, t1: how much of each end to leave undrawn (the baseboard). ticks still count from A, so inches stay true */
/* N: the surface the tape lies on (up for the floor, the wall's face direction for wall tape) */
function mTape(A,B,live,c,t0=0,t1=0,N=null,hi=false){
  const d=B.clone().sub(A),len=d.length();if(len<1e-4)return [];d.normalize();const n=N?d.clone().cross(N).normalize():new THREE.Vector3(-d.z,0,d.x),w=.13,band=[],edge=[],tick=[],hook=[],out=[];
  if(t0+t1>len-.02)t0=t1=0;const e0=t0,e1=len-t1;
  const quad=(arr,a,b,h0,h1)=>{const q=[a.clone().addScaledVector(n,h0),a.clone().addScaledVector(n,h1),b.clone().addScaledVector(n,h1),b.clone().addScaledVector(n,h0)];[0,1,2,0,2,3].forEach(j=>arr.push(q[j].x,q[j].y,q[j].z))};
  const at=t=>A.clone().addScaledVector(d,t);
  quad(band,at(e0),at(e1),-w,w);
  quad(edge,at(e0-.01),at(e1+.01),-w-(hi?.07:.012),w+(hi?.07:.012));            // faint soft edge, so the tape reads on light floors. hovered in the list: a wide glow
  quad(hook,at(e0),at(e0+.07),-w-.02,w+.02);                                    // metal hook at the start
  quad(tick,at(e1-.012),at(e1+.012),-w,w);                                      // end mark
  const inch=len<=40;                                                           // very long tapes skip inch ticks (too small to see anyway)
  /* feet: a tick each inch, longer at 6 in, full at each foot. metric: each 5 cm, longer at 10 cm, full at each 50 cm */
  const tf=MET?10:12,th=MET?2:6,tu=MET?5/CM:1/12;   // ticks per full mark, per full, per half, size of one
  for(let i=1;i<len/tu-.01;i++){const ft=!(i%tf),half=!(i%th),t=i*tu;if(!ft&&!inch)continue;if(t<e0+.04||t>e1-.04)continue;
    const hw=ft?.012:.006,h=ft?2*w:half?.12:.07;quad(tick,at(t-hw),at(t+hw),-w,-w+h)}
  const mk=(arr,m,ro)=>{if(!arr.length)return;const g=new THREE.BufferGeometry();g.setAttribute("position",new THREE.Float32BufferAttribute(arr,3));
    const me=new THREE.Mesh(g,m);me.renderOrder=ro;me.userData.own=true;out.push(me)};
  mk(band,tapeMat(c,live),20);mk(edge,hi?MGLOW:MEDGE,19);mk(hook,MHOOK,21);mk(tick,MTICK,21);
  /* foot numbers, read left to right, sitting beside the foot tick */
  const ang=Math.atan2(-d.z,d.x)+(d.x<-1e-6?Math.PI:0),step=MET?(len>60?200:50)/CM:len>60?5:1,nt=f=>MET?trim0((f*CM/100).toFixed(1)):Math.round(f)+"";
  let q=null,back=d.x<-1e-6;
  if(N){const rt=N.clone().negate().cross(new THREE.Vector3(0,1,0)),r=Math.abs(d.y)>.7?rt:(d.dot(rt)<0?d.clone().negate():d.clone());   // on a wall numbers read left to right, upright on a plumb tape
    back=d.dot(r)<0;q=new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(r,N.clone().cross(r),N))}
  for(let f=step;f<len-.15;f+=step){if(f>e1-.2)break;const me=new THREE.Mesh(N?TAPENGW:TAPENG,tapeNum(nt(f)));me.position.copy(at(f+(back?-.16:.16))).addScaledVector(n,w*.25);if(q)me.quaternion.copy(q);else me.rotation.y=ang;me.renderOrder=22;out.push(me)}
  return out}
function drawMeasures(){
  mGroup.children.slice().forEach(o=>{mGroup.remove(o);if(o.isLine||o.userData.own)o.geometry.dispose()});   // dots share one geometry, lines and tape own theirs
  if(MODE==="measure"&&MKIND!=="laser"&&!mPend&&mHover)mGroup.add(MKIND==="wall"?(mHover.w?mDot(wallV(mHover,mHover.w),mHover.snap,mHover.w):new THREE.Group()):mDot(new THREE.Vector3(mHover.x-BC.cx,TAPEY,mHover.y-BC.cy),mHover.snap));
  const live=mLaser&&MODE==="measure"?mLaser:mPend?[mPend]:[],pin=pins().filter(L=>!L.off),all=pin.concat(mLines,live),html=[];MLAB=[];
  if(TM&&!pin.includes(TM)&&!mLines.includes(TM))tmClose();
  all.forEach(L=>{
    const isLive=live.includes(L);let A,B;
    if(L.w){A=wallV(L.a,L.w);B=wallV(L.b,L.w);mTape(A,B,isLive,L.c,0,0,wallN(L.w),L===HOVL).forEach(o=>mGroup.add(o))}
    else{A=new THREE.Vector3(L.a.x-BC.cx,TAPEY,L.a.y-BC.cy);B=new THREE.Vector3(L.b.x-BC.cx,TAPEY,L.b.y-BC.cy);
      const dl=Math.hypot(L.b.x-L.a.x,L.b.y-L.a.y)||1,ux=(L.b.x-L.a.x)/dl,uy=(L.b.y-L.a.y)/dl;
      mTape(A,B,isLive,L.c,bbTrim(L.a,ux,uy),bbTrim(L.b,-ux,-uy),null,L===HOVL).forEach(o=>mGroup.add(o))}
    [[A,L.a],[B,L.b]].forEach(([P,q])=>{if(!(L.laser&&P===B))mGroup.add(mDot(P,q.snap,L.w))});
    const len=tLen(L);if(len<.05)return;
    MLAB.push({p:A.clone().add(B).multiplyScalar(.5),L});
    html.push(`<div class="ml${isLive?" live":""}${L.c&&TCOL[L.c]?" c"+L.c:""}${L===TM||L===HOVL?" on":""}"${isLive?"":` data-i="${MLAB.length-1}" title="tap for color or delete"`}>${L.n&&!isLive?`<b>${esc(L.n)}</b>`:""}${fmtFt(len)}</div>`);
  });
  $("mlabels").innerHTML=html.join("");req();MLAB.forEach((l,k)=>l.el=$("mlabels").children[k]);
  mList();
}
let MLAB=[];
/* ---------- tape line menu: pin, color, delete ----------
   unpinned lines are scratch: they go when you leave measure mode. pinned lines are saved with the plan
   (plan.tape), so they come back on reopen, in backups and in share links. */
const TCOL={y:0xf5c518,r:0xe5484d,b:0x3e8ed0,g:0x30a46c},TMAT={},PINI='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M14 3l7 7-3 1-4 4 1 5-2 1-4-5-5 5-1-1 5-5-5-4 1-2 5 1 4-4z"/></svg>';
function tapeMat(c,live){c=TCOL[c]?c:"y";const k=c+(live?"l":"");return TMAT[k]||(TMAT[k]=new THREE.MeshBasicMaterial({color:TCOL[c],transparent:!!live,opacity:live?.8:1,depthTest:false,depthWrite:false,side:THREE.DoubleSide,toneMapped:false}))}
const pins=()=>plan().tape||[];
let TM=null,TIPPED=0;
function clearBtn(){$("mClear").hidden=true;$("mSave").hidden=true}
/* every line you draw saves itself into the list (plan.tape), named "line 1", "line 2"... until you give it a name.
   a new laser click replaces the last laser lines you didn't name, so the list doesn't fill up with them */
const lineName=L=>L.n||"line "+(L.k||"");
function addLines(ls,laser){if(!ls.length)return;snap();let t=pins();if(laser)t=t.filter(L=>!(L.laser&&!L.n));
  let k=t.reduce((m,L)=>Math.max(m,L.k||0),0);ls.forEach(L=>{delete L.live;L.k=++k});plan().tape=t.concat(ls).slice(-100);persist();drawMeasures()}
function tapeTap(L){tmOpen(L)}
function mList(force){const el=$("mlist"),show=MODE==="measure"&&!VIEW;el.hidden=!show;if(!show)return;
  const t=pins();let k=t.reduce((m,L)=>Math.max(m,L.k||0),0);t.forEach(L=>{if(!L.k)L.k=++k});   // older saved lines get a number too
  const sig=t.map(L=>[L.k,L.n,L.off,L.c,fmtFt(tLen(L))].join("|")).join(";");
  if(!force&&sig===MSIG)return;if(!force&&el.contains(document.activeElement))return;MSIG=sig;
  const un=t.filter(L=>!L.n).length;
  el.innerHTML=`<div class="hd"><b>tape lines</b>${un?`<button class="ab" data-x="un" title="remove every line you didn't name">clear unnamed</button>`:""}</div>`+
    (t.length?`<ul>${t.map((L,i)=>`<li data-i="${i}" class="${L.off?"off":""}${L===HOVL?" on":""}"><button class="eye" data-x="eye" aria-label="${L.off?"show":"hide"} ${esc(lineName(L))}" title="${L.off?"show it":"hide it"}">${L.off?EYE0:EYE1}</button><span class="dot${L.c&&TCOL[L.c]?" c"+L.c:""}"></span><input value="${esc(L.n||"")}" placeholder="${esc(lineName(L))}" maxlength="40" aria-label="name"><span class="len">${fmtFt(tLen(L))}</span><button class="del" data-x="del" aria-label="delete ${esc(lineName(L))}" title="delete">${DELI}</button></li>`).join("")}</ul>`
      :`<p class="tip">${TOUCH?"tap":"click"} two spots to measure. each line lands here · name it to keep it apart</p>`)}
const EYE1='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>',
  EYE0='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" aria-hidden="true"><path d="M3 3l18 18M10.6 5.1A10 10 0 0 1 12 5c6.4 0 10 7 10 7a17 17 0 0 1-3 3.8M6.6 6.6C3.7 8.4 2 12 2 12s3.6 7 10 7a9.6 9.6 0 0 0 5.4-1.6"/></svg>',
  DELI='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>';
const mRow=e=>{const li=e.target.closest("li[data-i]");return li?pins()[+li.dataset.i]:null};
function mHov(L){if(L===HOVL)return;HOVL=L;$("mlist").querySelectorAll("li").forEach(li=>li.classList.toggle("on",pins()[+li.dataset.i]===L));drawMeasures()}
$("mlist").addEventListener("pointerover",e=>{if(e.pointerType!=="touch")mHov(mRow(e))});
$("mlist").addEventListener("pointerleave",()=>{if(!$("mlist").contains(document.activeElement))mHov(null)});
$("mlist").addEventListener("focusin",e=>mHov(mRow(e)));
$("mlist").addEventListener("focusout",e=>{if(!$("mlist").contains(e.relatedTarget))mHov(null)});
$("mlist").addEventListener("pointerdown",e=>e.stopPropagation());
$("mlist").addEventListener("click",e=>{const b=e.target.closest("button[data-x]");if(!b)return;const x=b.dataset.x;
  if(x==="un"){const n=pins().filter(L=>!L.n).length;snap();plan().tape=pins().filter(L=>L.n);if(!plan().tape.length)delete plan().tape;persist();HOVL=null;tmClose();drawMeasures();msg(`${n} unnamed line${n>1?"s":""} cleared · undo brings them back`);return}
  const L=mRow(e);if(!L)return;
  if(x==="eye"){snap();if(L.off)delete L.off;else L.off=1;persist();if(TM===L)tmClose();drawMeasures();return}
  if(x==="del"){snap();plan().tape=pins().filter(q=>q!==L);if(!plan().tape.length)delete plan().tape;persist();if(HOVL===L)HOVL=null;if(TM===L)tmClose();drawMeasures();msg(`${lineName(L)} deleted · undo brings it back`)}});
$("mlist").addEventListener("keydown",e=>{if(e.target.tagName!=="INPUT")return;if(e.key==="Enter"||e.key==="Escape"){if(e.key==="Escape")e.target.value=(mRow(e)||{}).n||"";e.target.blur()}e.stopPropagation()});
$("mlist").addEventListener("change",e=>{if(e.target.tagName!=="INPUT")return;const L=mRow(e);if(!L)return;const v=e.target.value.trim().slice(0,40);if(v===(L.n||""))return;
  snap();if(v)L.n=v;else delete L.n;persist();drawMeasures();mList(true)});
/* a click on the tape band (not on its ends, so you can still start a line at an end) */
function tapeHit(fp){let best=null,bd=.16;
  pins().concat(mLines).forEach(L=>{if(L.w||L.off)return;const dx=L.b.x-L.a.x,dy=L.b.y-L.a.y,l2=dx*dx+dy*dy;if(l2<.01)return;
    const t=((fp.x-L.a.x)*dx+(fp.y-L.a.y)*dy)/l2,len=Math.sqrt(l2);if(t*len<.3||(1-t)*len<.3)return;
    const d=Math.hypot(fp.x-L.a.x-t*dx,fp.y-L.a.y-t*dy);if(d<bd){bd=d;best=L}});return best}
function tmOpen(L){TM=L;const m=$("tmenu");
  m.querySelectorAll("[data-c]").forEach(b=>b.classList.toggle("on",(L.c||"y")===b.dataset.c));
  m.hidden=false;mPend=null;drawMeasures()}
function tmClose(){if(!TM&&$("tmenu").hidden)return;TM=null;$("tmenu").hidden=true;if(MLAB.length)MLAB.forEach(l=>l.el&&l.el.classList.remove("on"));req()}
cv.addEventListener("pointerdown",()=>{if(TM&&MODE!=="measure")tmClose()});
$("mlabels").addEventListener("click",e=>{const el=e.target.closest(".ml[data-i]");if(!el)return;const l=MLAB[+el.dataset.i];if(!l)return;
  e.stopPropagation();if(TM===l.L){tmClose();return}tmOpen(l.L)});
$("tmenu").addEventListener("pointerdown",e=>e.stopPropagation());
$("tmenu").onclick=e=>{const b=e.target.closest("button");if(!b||!TM)return;const L=TM,pin=pins().includes(L);
  if(b.dataset.c){if(pin)snap();if(b.dataset.c==="y")delete L.c;else L.c=b.dataset.c;if(pin)persist();tmOpen(L);mList();return}
  if(b.dataset.t==="del"){if(pin){snap();plan().tape=pins().filter(x=>x!==L);if(!plan().tape.length)delete plan().tape;persist()}else mLines=mLines.filter(x=>x!==L);
    tmClose();drawMeasures();clearBtn();msg("tape line deleted"+(pin?" · undo brings it back":""))}
  if(b.dataset.t==="x")tmClose()};
addEventListener("keydown",e=>{if(e.key==="Shift"&&MODE==="measure"&&mPend&&mLastE)modeMove(new PointerEvent("pointermove",{clientX:mLastE.clientX,clientY:mLastE.clientY,shiftKey:true}))});
addEventListener("keyup",e=>{if(e.key==="Shift"&&MODE==="measure"&&mPend&&mLastE)modeMove(new PointerEvent("pointermove",{clientX:mLastE.clientX,clientY:mLastE.clientY,shiftKey:false}))});

$("warn").onclick=()=>{const list=[...BAD_SET].sort((a,b)=>a-b);if(!list.length)return;
  const cur_i=sel&&sel.k==="furn"?list.indexOf(sel.i):-1,i=list[(cur_i+1)%list.length];
  sel={k:"furn",i};build();renderCard();const f=plan().furn[i];msg(`${f.n}${DOOR_HIT.has(i)?" is in a door swing":" overlaps or pokes through a wall"}`)};
/* ---------- hover highlight ---------- */
cv.addEventListener("pointermove",e=>{if(drag||MODE||VIEW||sdrag||e.buttons)return;hovPend={clientX:e.clientX,clientY:e.clientY}});
cv.addEventListener("pointerleave",()=>{hovPend="leave"});
cv.addEventListener("pointerdown",()=>{setHover(null);lifts.forEach(L=>{L.o.position.y=L.base});lifts=[];cv.style.cursor=""},true);
const HOVC=new THREE.Color(0xffffff);let lifts=[];
function liftTo(o,t){if(!o)return;let L=lifts.find(x=>x.o===o);if(!L){L={o,base:o.position.y,cur:0,t:0};lifts.push(L)}L.t=t;needs=true}
function stepLifts(){let moving=false;
  lifts.forEach(L=>{const d=L.t-L.cur;L.cur=Math.abs(d)<.002?L.t:L.cur+d*.28;L.o.position.y=L.base+L.cur;if(L.cur!==L.t)moving=true});
  lifts=lifts.filter(L=>L.t!==0||L.cur!==0);return moving}
function setHover(h){
  hovSaved.forEach(({m,e,ei})=>{m.emissive.copy(e);m.emissiveIntensity=ei});hovSaved=[];
  lifts.forEach(L=>L.t=0);
  hov=h;
  if(h&&h.k!=="rooms"&&!(sel&&sel.k===h.k&&sel.i===h.i)){
    group.traverse(o=>{if(o.isMesh&&o.userData.k===h.k&&o.userData.i===h.i&&o.material&&o.material.emissive){
      const m=o.material;if(hovSaved.some(x=>x.m===m))return;hovSaved.push({m,e:m.emissive.clone(),ei:m.emissiveIntensity});
      m.emissive.copy(HOVC);m.emissiveIntensity=.13}});
    if(h.k==="furn"&&furnObjs[h.i]&&!(drag||sdrag)&&!locked("furn",plan().furn[h.i]))liftTo(furnObjs[h.i],.09);
  }
  const o=h&&plan()[h.k]&&plan()[h.k][h.i];
  cv.style.cursor=!h?"":(h.k!=="rooms"&&o&&!locked(h.k,o))?"move":"pointer";
  req();
}
function doHover(){
  const p=hovPend;hovPend=null;if(drag||MODE||VIEW||sdrag)return;
  if(p==="leave"){if(hov)setHover(null);return}
  aim(p);const hit=pickHit();
  const h=hit&&!(WALK&&hit.object.userData.k==="rooms")?{k:hit.object.userData.k,i:hit.object.userData.i}:null;
  if((h&&hov&&h.k===hov.k&&h.i===hov.i)||(!h&&!hov))return;setHover(h);
}

/* ---------- mini map ---------- */
const MINIV=new THREE.Vector3(),mini=$("mini"),mdock=$("mapdock"),mctx=mini.getContext("2d");let mGeo=null,miniCol=null;   // miniCol: theme colors, cleared on every build (theme changes rebuild)
function drawMini(){
  if(mdock.classList.contains("off")||VIEW||mini.offsetParent===null)return;
  const r=Math.min(devicePixelRatio,2),W=mini.clientWidth,H=mini.clientHeight;
  const cw=Math.round(W*r),ch=Math.round(H*r);if(mini.width!==cw||mini.height!==ch){mini.width=cw;mini.height=ch}   // whole dots: a canvas can't be 262.5 wide, so it was made again every frame on 125% screens
  const g=mctx,b=bounds(),pw=b.x1-b.x0,pd=b.y1-b.y0,pad=12,sc=Math.min((W-pad*2)/pw,(H-pad*2)/pd),ox=(W-pw*sc)/2-b.x0*sc,oy=(H-pd*sc)/2-b.y0*sc;
  mGeo={sc,ox,oy};const X=x=>ox+x*sc,Y=y=>oy+y*sc;if(!miniCol)miniCol={ink:getComputedStyle(document.body).color,bg:getComputedStyle(mini).backgroundColor};
  g.setTransform(r,0,0,r,0,0);g.clearRect(0,0,W,H);
  plan().rooms.forEach(q=>{g.fillStyle=q.c||"#ddd";g.globalAlpha=.55;g.fillRect(X(q.x),Y(q.y),q.w*sc,q.d*sc)});
  g.globalAlpha=1;
  plan().furn.forEach((f,i)=>{if(isTop(f))return;g.fillStyle=f.c||"#888";g.globalAlpha=isRug(f)?.35:.95;
    g.save();g.translate(X(f.x+f.w/2),Y(f.y+f.d/2));if(f.a)g.rotate(tilt(f));g.fillRect(-f.w*sc/2,-f.d*sc/2,f.w*sc,f.d*sc);   // turned pieces draw turned
    if(sel&&sel.k==="furn"&&sel.i===i){g.globalAlpha=1;g.strokeStyle="#46607e";g.lineWidth=2;g.strokeRect(-f.w*sc/2-1,-f.d*sc/2-1,f.w*sc+2,f.d*sc+2)}g.restore()});
  g.globalAlpha=1;g.strokeStyle=miniCol.ink;g.lineWidth=1.6;
  WALLS.forEach(w=>{g.beginPath();if(w.o==="h"){g.moveTo(X(w.a),Y(w.k));g.lineTo(X(w.b),Y(w.k))}else{g.moveTo(X(w.k),Y(w.a));g.lineTo(X(w.k),Y(w.b))}g.stroke()});
  g.strokeStyle=miniCol.bg;g.lineWidth=2.4;
  (plan().open||[]).forEach(d=>{if(d.t==="window")return;g.beginPath();if(d.o==="h"){g.moveTo(X(d.c-d.w/2),Y(d.k));g.lineTo(X(d.c+d.w/2),Y(d.k))}else{g.moveTo(X(d.k),Y(d.c-d.w/2));g.lineTo(X(d.k),Y(d.c+d.w/2))}g.stroke()});
  g.strokeStyle="#6fa8dc";g.lineWidth=2.4;
  (plan().open||[]).forEach(d=>{if(d.t!=="window")return;g.beginPath();if(d.o==="h"){g.moveTo(X(d.c-d.w/2),Y(d.k));g.lineTo(X(d.c+d.w/2),Y(d.k))}else{g.moveTo(X(d.k),Y(d.c-d.w/2));g.lineTo(X(d.k),Y(d.c+d.w/2))}g.stroke()});
  /* the dot: where the camera looks (orbit), or where you stand (walk), with a soft cone for the way you face */
  let tx=X(ctl.target.x+BC.cx),ty=Y(ctl.target.z+BC.cy),dx=ctl.target.x-cam.position.x,dz=ctl.target.z-cam.position.z,hl=Math.hypot(dx,dz);
  if(WALK&&wk&&wk.p){tx=X(wk.p.x);ty=Y(wk.p.y);cam.getWorldDirection(MINIV);dx=MINIV.x;dz=MINIV.z;hl=Math.hypot(dx,dz)>.05?1:0}
  if(hl>.5){const a=Math.atan2(dz,dx),R=44,sp=.52,gr=g.createRadialGradient(tx,ty,2,tx,ty,R);
    const dk=document.documentElement.dataset.theme==="dark"||(document.documentElement.dataset.theme!=="light"&&matchMedia("(prefers-color-scheme: dark)").matches),rgb=dk?"163,182,205":"70,96,126";
    gr.addColorStop(0,`rgba(${rgb},.6)`);gr.addColorStop(1,`rgba(${rgb},0)`);
    g.fillStyle=gr;g.beginPath();g.moveTo(tx,ty);g.arc(tx,ty,R,a-sp,a+sp);g.closePath();g.fill()}
  g.fillStyle="#fff";g.beginPath();g.arc(tx,ty,5.5,0,7);g.fill();
  g.fillStyle="#46607e";g.beginPath();g.arc(tx,ty,3.8,0,7);g.fill();
}
let mDown=false;
function miniJump(e){if(!mGeo)return;const rc=mini.getBoundingClientRect(),px=(e.clientX-rc.left-mGeo.ox)/mGeo.sc,py=(e.clientY-rc.top-mGeo.oy)/mGeo.sc;
  if(WALK&&wk){if(roomAt(px,py)&&wkFree(px,py)){wk.glide={x:px,y:py};req()}return}   // walking: a click on the mini map walks you there
  const nx=px-BC.cx,nz=py-BC.cy,d=new THREE.Vector3(nx-ctl.target.x,0,nz-ctl.target.z);ctl.target.add(d);cam.position.add(d);tween=null;req()}
mini.addEventListener("pointerdown",e=>{mDown=true;mini.setPointerCapture(e.pointerId);miniJump(e)});
mini.addEventListener("pointermove",e=>{if(mDown)miniJump(e)});
mini.addEventListener("pointerup",()=>{mDown=false});
$("mapB").onclick=()=>{const off=mdock.classList.toggle("off");   // the whole dock: mini map, compass, height bar
  $("mapB").classList.toggle("on",!off);req()};

/* ---------- shortcuts sheet ---------- */
function openHelp(on){const was=!$("help").hidden;$("help").hidden=!on;$("helpB").classList.toggle("on",on);if(on)$("helpX").focus({preventScroll:true});else if(was&&document.activeElement===document.body)$("helpB").focus({preventScroll:true})}
$("help").addEventListener("keydown",e=>{if(e.key!=="Tab")return;const f=[...$("help").querySelectorAll("button,a[href]")].filter(x=>x.offsetParent),i=f.indexOf(document.activeElement);if(e.shiftKey?i<=0:i===f.length-1){e.preventDefault();f[e.shiftKey?f.length-1:0].focus()}});   // tab stays inside while it's open
if(/mac|iphone|ipad/i.test(navigator.platform||navigator.userAgent)){document.querySelectorAll("kbd.cmd").forEach(k=>k.textContent="cmd");$("undo").dataset.tip="undo · cmd+z";$("redoB").dataset.tip="redo · cmd+shift+z"}
/* the panels that open from the top bar: one at a time. esc closes them, and the keyboard lands back on the button that opened it */
const BOXES={costBox:"costB",backupBox:"backupB",shareBox:"shareB",feedBox:"feedB",fixBox:"",planBox:"planB",moreBox:"moreB"};
function closeBoxes(but){Object.keys(BOXES).forEach(b=>{const el=$(b);if(el&&b!==but)el.hidden=true})}
Object.entries(BOXES).forEach(([b,from])=>{const el=$(b),btn=from&&$(from);el.tabIndex=-1;el.setAttribute("role","dialog");const h=el.querySelector("h3");if(h)el.setAttribute("aria-label",h.textContent);if(btn)btn.setAttribute("aria-expanded","false");
  let was=!el.hidden;new MutationObserver(()=>{const on=!el.hidden;if(on===was)return;was=on;if(btn){btn.setAttribute("aria-expanded",on);btn.classList.toggle("on",on)}
    if(on){if(!el.contains(document.activeElement))el.focus({preventScroll:true})}else if(btn&&btn.offsetParent&&document.activeElement===document.body)btn.focus({preventScroll:true})}).observe(el,{attributes:true,attributeFilter:["hidden"]})});
document.addEventListener("keydown",e=>{if(e.key!=="Escape"||pickCancel||!$("help").hidden||!Object.keys(BOXES).some(b=>!$(b).hidden))return;e.preventDefault();e.stopImmediatePropagation();closeBoxes()},true);
$("helpB").onclick=()=>openHelp($("help").hidden);$("helpX").onclick=()=>openHelp(false);
$("help").addEventListener("click",e=>{if(e.target.id==="help")openHelp(false)});

/* ---------- selection card ---------- */
const FIX=/tub|toilet|vanity|fridge|counter|peninsula|washer|dryer|stove|sink/i;
const locked=(k,o)=>o.lock!==undefined?!!o.lock:(k==="rooms"||(k==="open"&&!!o.nowall)||(k!=="open"&&FIX.test(o.n||"")));
const selLocked=()=>!!(sel&&plan()[sel.k]&&plan()[sel.k][sel.i]&&locked(sel.k,plan()[sel.k][sel.i]));
const SWATCH={
  wood:[["natural oak","#b07a52"],["light oak","#d9b38c"],["white oak","#e6d3b8"],["walnut","#6b4a33"],["gray wash","#a8a29a"],["ebony","#3a2e28"]],
  chevron:[["natural oak","#b07a52"],["light oak","#d9b38c"],["white oak","#e6d3b8"],["walnut","#6b4a33"],["gray wash","#a8a29a"]],
  vinyl:[["sand","#cdb59a"],["driftwood","#9c8b7a"],["greige","#b5ada2"],["ash gray","#8f8f8f"],["whitewash","#e3dccf"],["mocha","#6e5a48"]],
  carpet:[["oatmeal","#d8d2c8"],["warm beige","#d9c7ad"],["dove gray","#b4b3af"],["slate","#8e9aa6"],["charcoal","#5b5c60"]],
  tile:[["white","#eceef0"],["warm white","#e3dbd0"],["stone gray","#b9bcc0"],["sage","#b7c4b4"],["black","#3d3f44"]],
  marble:[["carrara","#f2f2f0"],["cloud gray","#c8c9cc"],["nero","#3a3b3f"],["cream","#ece3d3"]],
  concrete:[["light","#c9c7c2"],["medium","#9fa0a2"],["dark","#6f7175"]]
};
const FPAL={
  fabric:[["charcoal","#4a4c52"],["slate blue","#6c7a8c"],["navy","#2f3e5c"],["sage","#8fa58a"],["oatmeal","#d8cfc0"],["light gray","#bfc2c6"],["cream","#ece5d8"],["rust","#b8735a"]],
  wood:[["white oak","#d9c3a0"],["natural oak","#b88a5a"],["walnut","#6b4a33"],["espresso","#3a2e26"],["black","#222326"],["white","#f1efea"]],
  appliance:[["white","#f2f1ee"],["stainless","#b9bcc0"],["black","#2f3034"],["greige","#cfc9bf"]],
  plant:[["leafy","#4d7a52"],["fresh","#6f9a5c"],["deep","#2f5d3a"]],
  piano:[["black","#1d1d1d"],["white","#f1efea"],["rosewood","#5a3328"]],
  other:[["charcoal","#3a3c42"],["gray","#8a8f96"],["white","#f1efea"],["oak","#b88a5a"],["walnut","#6b4a33"],["navy","#2f3e5c"]]
};
FPAL.decor=[["white","#f1efea"],["sand","#d9c8ad"],["terracotta","#b8735a"],["sage","#8fa58a"],["blush","#e0b9ad"],["dusty blue","#8aa0b8"],["navy","#2f3e5c"],["black","#222326"]];
FPAL.lamp=[["black","#1f1f22"],["white","#f1efea"],["brass","#b89a5a"],["matte gray","#8a8f96"]];
/* wall paint. the first one = plain white walls (no paint stored) */
/* accent walls: a room can paint one or more of its own walls apart from the rest. aw = {N,E,S,W: color},
   named by where the wall sits on the plan (N = top). WSIDE = which wall the card's paint dots act on right now */
const SIDES=[["all","all"],["N","top"],["E","right"],["S","bottom"],["W","left"]];let WSIDE="all",WROOM=-1;
const wallSide=(o,s)=>o==="h"?(s>0?"N":"S"):(s>0?"W":"E");   // the wall of a room that sits on side s of a wall line
const wallPaint=(q,o,s)=>(q.aw&&q.aw[wallSide(o,s)])||q.wc||null;
const PAINT=[["white","#fbfaf8"],["warm white","#f3ece0"],["greige","#d8d1c4"],["sage","#b8c4ab"],["dusty blue","#a8b8c8"],["blush","#e6cfc7"],["terracotta","#c8896a"],["navy","#36455c"],["charcoal","#4b4e54"]];
const curWall=o=>(WSIDE!=="all"&&o.aw&&o.aw[WSIDE])||o.wc||PAINT[0][1];
function setAccent(o,k,v){v=String(v).toLowerCase();if(v===(o.wc||PAINT[0][1]).toLowerCase()){if(o.aw){delete o.aw[k];if(!Object.keys(o.aw).length)delete o.aw}}else(o.aw=o.aw||{})[k]=v}   // same as the room's walls = no accent
const FPAL_NAME={decor:"color",fabric:"fabric",lamp:"finish",wood:"wood & finish",appliance:"finish",plant:"leaves",piano:"finish",other:"color"};
const palOf=o=>{const n=String(o.n||"").toLowerCase();
  if(/^chair$|^chair \d|dining chair|kitchen chair|side chair/.test(n))return "wood";
  if(/vase|bowl|candle|picture frame|book stack|table lamp|\btray\b|speaker|\bmug\b|floor basket|blanket ladder/.test(n))return "decor";
  return /bed|couch|sofa|loveseat|sectional|chaise|armchair|chair|rug|bean|ottoman|cat tree/.test(n)?"fabric":/plant/.test(n)?"plant":/lamp/.test(n)?"lamp":/piano/.test(n)?"piano":
    /fridge|washer|dryer|counter|peninsula|vanity|tub|toilet|stove|printer|monitor|laptop|keyboard|mouse|island|trash|treadmill/.test(n)?"appliance":/table|desk|dresser|nightstand|shelf|book|tv|stand|stool|wardrobe|sideboard|bench|crib|rack/.test(n)?"wood":"other"};
const thumbs={};
function thumb(k){if(thumbs[k])return thumbs[k];const c=document.createElement("canvas");c.width=c.height=96;c.getContext("2d").drawImage(baseTex(k).image,0,0,96,96);return thumbs[k]=c.toDataURL("image/jpeg",.8)}
function setFloor(o,k){o.f=k;const ok=SWATCH[k].some(([,h])=>h===(o.c||"").toLowerCase());if(!ok)o.c=SWATCH[k][0][1]}
const WALLI=`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v18"/><path d="M7 8l-4 4 4 4M17 8l4 4-4 4"/><path d="M3 12h6M15 12h6"/></svg>`,
  SHAPEI=`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 4h16v9h-6v7H4z"/></svg>`;
/* the card shows one thing at a time: what you picked on top, then tabs. it remembers the tab, so going from couch to couch stays on the same one */
const CTAB={rooms:"floor",furn:"look",art:"look"};
/* the quiet line under the name: its size */
function cardSub(){const o=plan()[sel.k][sel.i],U=unitOf(o),t=f=>fmtLen(dv(o,f),U);
  if(sel.k==="rooms")return(o.j?"":`${t("w")} × ${t("d")} · `)+fmtArea(roomArea(plan(),o),1);
  return sel.k==="furn"?`${t("w")} × ${t("d")} × ${t("h")}`:sel.k==="open"?`${t("w")} wide`:o.t?`${t("w")} ${o.t==="clock"?"across":"wide"}`:`${t("w")} × ${t("h")}`}
function renderCard(){
  const c=$("card");
  if(!sel||!plan()[sel.k]||!plan()[sel.k][sel.i]){c.hidden=true;sel=null;peekK="";return}
  const pk=cur+sel.k+sel.i;if(pk!==peekK){peekK=pk;closeBoxes();requestAnimationFrame(peek)}
  if($("hint").hidden)showHint();
  const o=plan()[sel.k][sel.i],lk=locked(sel.k,o),dis=lk?" disabled":"";
  const U=unitOf(o),num=(f,l)=>`<label>${l}<input class="dim" inputmode="decimal" autocomplete="off" data-d="${f}" value="${esc(fmtLen(dv(o,f),U))}"${dis} title="${MET?"type 2.03 m, 203 cm or 6'8":"type 6'8, 80in or 6.5"} · scroll to nudge · shift-drag to scrub"></label>`;
  const seg=(a,cur,L,label,cls)=>`<div class="useg ${cls||""}" role="group" aria-label="${label}">${L.map(([v,t,x])=>`<button data-a="${a}" data-v="${v}" class="${v===cur?"on":""}${x?" acc":""}" aria-pressed="${v===cur}">${t}</button>`).join("")}</div>`;
  const units=seg("unit",MET?(U==="in"?"cm":"m"):U,[["ft","ft · in"],["in","in"],["m","m"],["cm","cm"]],"units");
  const sizes=(...L)=>`<div class="szs${L.length<2?" line":""}"><div class="grid n${L.length}">${L.join("")}</div>${units}</div>${lk&&sel.k==="rooms"?`<p class="tip">sizes are locked <button class="lnk" data-a="lock">unlock</button></p>`:""}`;
  const tabs=L=>{const on=L.some(([k])=>k===CTAB[sel.k])?CTAB[sel.k]:L[0][0];return seg("tab",on,L.map(t=>t.slice(0,2)),"what to change","tabs")+`<div class="cb">${L.find(([k])=>k===on)[2]}</div>`};
  const cHead=(t,v)=>`<h4 class="ch">${t}${v?`<b>${esc(v)}</b>`:""}</h4>`,nm=(L,v)=>(L.find(x=>x[1]===String(v||"").toLowerCase())||["custom"])[0];   // what it is on the left, the picked one's name on the right
  const dots=(a,L,v,say,key)=>L.map(([n,hx])=>`<button data-a="${a}" data-v="${key?n:hx}" title="${n}" aria-label="${n}${say||""}" aria-pressed="${(key?n:hx)===v}" class="dot${(key?n:hx)===v?" on":""}" style="--c:${hx}"></button>`).join("");
  const own=(f,v,L,label)=>`<label class="dot cust${L.some(x=>x[1]===v)?"":" on"}" title="${label}"><input type="color" data-f="${f}" value="${esc(v)}" aria-label="${label}"></label>`;
  const KEYS={rot:"R",dup:"D",del:"⌫"};
  const B=(a,icon,label,cls,tip)=>{tip=tip||(KEYS[a]?`${label} · key ${KEYS[a]}`:"");return `<button data-a="${a}" class="ab ${cls||""}"${tip?` title="${tip}"`:""}>${icon}<span>${label}</span></button>`};   // key hint lives in the tooltip, not crammed in a corner
  const I={rot:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 12a8 8 0 1 1-2.3-5.7"/><path d="M20 4v5h-5"/></svg>`,dup:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/></svg>`,del:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/></svg>`,
    newp:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 11a8 8 0 0 0-14.3-4.3L4 9"/><path d="M4 4v5h5"/><path d="M4 13a8 8 0 0 0 14.3 4.3L20 15"/><path d="M20 20v-5h-5"/></svg>`,
    up:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 15V4M7 9l5-5 5 5"/><path d="M4 15v4a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-4"/></svg>`,
    flip:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v18"/><path d="M8 7l-5 5 5 5z"/><path d="M16 7l5 5-5 5z"/></svg>`,
    x:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>`,
    swing:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12h16"/><path d="M8 7.5l4-4 4 4M8 16.5l4 4 4-4"/></svg>`,
    hinge:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v16"/><path d="M7.5 8l-4 4 4 4M16.5 8l4 4-4 4"/></svg>`,
    pair:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20V4.5h8V20M12 4.5h8V20M9.3 12.5v.01M14.7 12.5v.01"/></svg>`};   // card action icons: short label + icon, like rotate / duplicate / delete
  const LOCKI=lk?`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>`:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 7.5-2"/></svg>`;
  const top=`<div class="top"><div class="nm"><input data-f="n" value="${esc(o.n||o.t||"")}" aria-label="name" autocomplete="off"${dis}><p class="sub">${esc(cardSub())}</p></div><button class="lk${lk?" on":""}" data-a="lock" aria-pressed="${lk}" aria-label="${lk?"unlock":"lock"}" title="${lk?"locked · tap to unlock (L)":"lock in place (L)"}">${LOCKI}</button><button class="x" data-a="close" aria-label="close">${I.x}</button></div>`;
  let solo="";   // delete on its own doesn't get a whole row, it sits up by the lock
  const acts=(...L)=>{L=L.filter(Boolean);if(L.length===1&&/data-a="del"/.test(L[0])){solo=`<button class="x del" data-a="del" aria-label="delete" title="delete">${I.del}</button>`;return""}return L.length?`<div class="acts">${L.join("")}</div>`:""};
  let h="";
  if(sel.k==="art"&&o.t){
    h=acts(!lk&&B("aflip",I.flip,"flip","","hang it on the other side of the wall"),!lk&&B("del",I.del,"delete","bad"))
      +(o.t==="shelf"?cHead("wood & finish",nm(FPAL.wood,o.col||"#b88a5a"))+`<div class="dots">${dots("scol",FPAL.wood,o.col||"#b88a5a")}</div>`:"")
      +(o.t==="clock"?cHead("rim",o.frame||"black")+`<div class="dots">${dots("frame",FRAMES,o.frame||"black","",1)}</div>`:"")
      +sizes(num("w",o.t==="clock"?"size":"width"),num("y",o.t==="clock"?"center height":"height"))
      +`<p class="tip">${o.t==="shelf"?"vases, books, candles and the rest sit on it · drag to slide or raise it":o.t==="lights"?"drag to slide or raise them · they glow softly along the wall":"drag to slide or raise it"}</p>`}
  else if(sel.k==="art"){
    const al=alignedTo(o);
    h=acts(B("artv",I.newp,"new art","","show a different picture"),B("artimg",I.up,o.img?"replace":"upload","","use my own photo"),o.img&&B("artimgx",I.x,"remove","","remove my photo"),!lk&&B("aflip",I.flip,"flip","","hang it on the other side of the wall"),!lk&&B("del",I.del,"delete","bad"))
      +tabs([["look","look",cHead("frame",o.frame||"black")+`<div class="dots">${dots("frame",FRAMES,o.frame||"black"," frame",1)}</div>`
        +(/mirror/.test(o.n||"")?"":cHead("white border")+seg("mat",o.nomat?"0":"1",[["1","border"],["0","no border"]],"white border between frame and picture"))],
      ["size","size",sizes(num("w","width"),num("h","height"),num("y","to center"))+(/mirror/.test(o.n||"")||o.nomat?"":`<div class="szs one"><div class="grid n1">${num("mt","border width")}</div></div>`)+`<p class="tip">eye level is about ${MET?"1.5 m":"5 ft"} to the center</p>`]])
      +`<p class="tip${al.length?" hit":""}">${al.length?"centered on "+esc(al.join(" and ")):"slide it along the wall · it snaps to the center of furniture or the wall"}</p>`}
  else if(sel.k==="open"){
    h=(o.t==="door"&&swingBlocked(o)?'<p class="bad">furniture is in the door swing</p>':"")
      +(lk?"":acts(o.t==="door"&&B("swing",I.swing,"flip swing"),o.t==="door"&&!o.pair&&B("hinge",I.hinge,"flip hinge"),o.t==="door"&&B("pair",I.pair,o.pair?"single":"double","",o.pair?"make it a single door":"make it a double door"),B("del",I.del,"delete","bad"))
        +cHead("type")+seg("otype",o.t,["door","window","opening"].map(v=>[v,v]),"type"))
      +(o.t==="window"?cHead("curtains",o.cu?nm(CURTAIN,o.cu):"none")+`<div class="dots"><button data-a="cur" data-v="none" title="no curtains" aria-label="no curtains" class="dot none${o.cu?"":" on"}"></button>${dots("cur",CURTAIN,o.cu," curtains")}</div>${o.cu?seg("curc",o.cc?"1":"0",[["0","open"],["1","closed"]],"curtains open or closed"):""}`:"")
      +sizes(num("w","width"))
      +(lk?"":`<p class="tip">drag it along the wall${TOUCH?" to slide it":" · arrows nudge"}</p>`)}
  else if(sel.k==="furn"){
    const pal=FPAL[palOf(o)],cc=(o.c||"").toLowerCase(),fit=fitBadge(o),badFit=/class="fit no"/.test(fit),deco=decorRows(o),lamp=/lamp/i.test(o.n||"");
    h=(GRP.size>1?`<p class="tip grp">${GRP.size} pieces picked · drag any one to move them all · delete removes all · shift-click one to drop it</p>`:"")
      +(BAD_SET.has(sel.i)?'<p class="bad">overlaps something or pokes through a wall</p>':"")+(badFit?fit:"")
      +(lk?"":acts(B("rot",I.rot,"rotate"),B("dup",I.dup,"copy","","duplicate · key D"),B("del",I.del,"delete","bad")))
      +tabs([["look","look",styleRow(o)+cHead(FPAL_NAME[palOf(o)],nm(pal,cc))+`<div class="dots">${dots("ftint",pal,cc)}${own("c",cc||"#888888",pal,"custom color")}</div>`+(lamp?'<p class="tip">up to 4 lamps light up the room, brighter at night in time of day. the rest still glow</p>':"")],
        ...(deco?[["soft","pillows",deco]]:[]),
        ["size","size & turn",bedSizes(o)+sizes(num("w","width"),num("d","depth"),num("h","height"))+(lk?"":`<div class="turn" title="${TOUCH?"slide to turn it, or type an exact angle":"drag to turn it · hold shift for 15° steps · or type an exact angle"}"><span>turn</span><input type="range" min="0" max="359" step="1" data-t="turn" value="${turnOf(o)}" aria-label="turn"><label class="deg"><input type="number" min="0" max="359" step="1" inputmode="numeric" data-t="turnN" value="${turnOf(o)}" aria-label="angle in degrees">°</label></div>`)+(badFit?"":fit)+(lk?"":`<p class="tip">${TOUCH?"drag to move it":`drag to move · arrows nudge ${MET?"1 cm":"1″"} · alt-drag skips snapping`}</p>`)]])}
  else{
    if(WROOM!==sel.i){WROOM=sel.i;WSIDE="all"}   // another room: paint dots start on all its walls again
    const fk=SWATCH[floorOf(o)]?floorOf(o):"carpet",fc=(o.c||"#d8d2c8").toLowerCase(),wc=curWall(o);
    h=tabs([["floor","floor",cHead("material",fk)+`<div class="sw">${FLOORS.map(k=>`<button data-a="floor" data-v="${k}" title="${k}" aria-label="${k}" aria-pressed="${k===fk}" class="${k===fk?"on":""}" style="background-image:url(${thumb(k)});background-color:${esc(k===fk?o.c:SWATCH[k][0][1])}"></button>`).join("")}</div>`
        +cHead("color",nm(SWATCH[fk],fc))+`<div class="dots">${dots("tint",SWATCH[fk],fc)}${own("c",fc,SWATCH[fk],"custom color")}</div><button class="wide" data-a="allfloor">use this floor everywhere</button>`],
      ["walls","walls",cHead("which wall")+`<div title="pick one wall to give it its own color (an accent wall). top, right, bottom and left are as seen on the plan">${seg("wside",WSIDE,SIDES.map(([k,t])=>[k,t,k!=="all"&&o.aw&&o.aw[k]]),"which wall to paint")}</div>`
        +cHead("paint",nm(PAINT,wc))+`<div class="dots">${dots("paint",PAINT,wc,WSIDE==="all"?" walls":" accent wall")}${own("wc",wc,PAINT,"custom wall color")}</div><button class="wide" data-a="allpaint">paint every room this color</button>`],
      ["size","size",(o.j?units:sizes(num("w","width"),num("d","depth")))+acts(B("mwalls",WALLI,"drag its walls","",TOUCH?"":"move a wall right here in 3d · key E"),B("fplan",SHAPEI,"change shape","","opens this room in floor plan"))]])}
  c.innerHTML=top.replace('<button class="lk',()=>solo+'<button class="lk')+(lk&&sel.k!=="rooms"?'<p class="tip">locked in place <button class="lnk" data-a="lock">unlock</button></p>':"")+h;c.hidden=false;
}
function rotateSel(){if(!sel||sel.k!=="furn"||selLocked()){if(selLocked())msg("it's locked");return}const f=plan().furn[sel.i];snap();const cx=f.x+f.w/2,cy=f.y+f.d/2;
  const NX={N:"E",E:"S",S:"W",W:"N"},was={...f};f.b=NX[f.b||autoB(f)];[f.w,f.d]=[f.d,f.w];keepHand(f,was);snapItem(f,cx-f.w/2,cy-f.d/2);persist();build();renderCard();
  /* the new piece starts where the old one stood, a quarter turn back, then turns into place (n→e→s→w is clockwise from above) */
  const o=furnObjs[sel.i];if(o&&!CALM){const nx=o.position.x,nz=o.position.z;o.position.x=cx-BC.cx;o.position.z=cy-BC.cy;glideTo(o,nx,nz);spinIn(o,Math.PI/2,220)}}
/* ---------- turn to any angle ----------
   the angle you see (0-359, clockwise from above) = the quarter turn from the back side (f.b) + the extra turn f.a (-45 to 45).
   while the slider moves only the 3d piece turns (no rebuild); letting go saves it, snaps it to the walls and rechecks overlaps */
const QDEG={N:0,E:90,S:180,W:270},QB=["N","E","S","W"];
const turnOf=f=>Math.round(((QDEG[f.b||autoB(f)]||0)+(f.a||0)+360)%360);
let SHIFT=false;addEventListener("keydown",e=>{if(e.key==="Shift")SHIFT=true});addEventListener("keyup",e=>{if(e.key==="Shift")SHIFT=false});addEventListener("blur",()=>{SHIFT=false});
/* where a piece ends up at angle T: same center, no grid or wall magnet (those made it jump on release), only kept inside the walls.
   the slider preview uses this too, so what you see while dragging is exactly where it lands */
/* after a turn: remember the back side the piece was first built for, so it keeps its look (see piece()) */
function keepHand(n,f){const ob=f.ob||f.b||autoB(f);if(n.b!==ob)n.ob=ob;else delete n.ob}
function turnPlace(f,T){T=((Math.round(T)%360)+360)%360;
  const q0=QB.indexOf(f.b||autoB(f)),q=Math.round(T/90)%4,a=T-q*90>180?T-q*90-360:T-q*90,cx=f.x+f.w/2,cy=f.y+f.d/2,sw=(q-q0+4)%2;
  const n={...f,b:QB[q],w:sw?f.d:f.w,d:sw?f.w:f.d};if(Math.abs(a)>.01)n.a=a;else delete n.a;keepHand(n,f);
  const [x,y]=wallClamp(n,cx-n.w/2,cy-n.d/2);n.x=+x.toFixed(3);n.y=+y.toFixed(3);return n}
function setTurn(i,T){const f=plan().furn[i];if(!f)return;const n=turnPlace(f,T);
  ["b","w","d","x","y"].forEach(k=>f[k]=n[k]);["a","ob"].forEach(k=>{if(n[k]!=null)f[k]=n[k];else delete f[k]});persist();build();renderCard()}
let turnLive=null;
$("card").addEventListener("input",e=>{const t=e.target.dataset.t;if(t!=="turn"||!sel||sel.k!=="furn"||selLocked())return;const f=plan().furn[sel.i],o=furnObjs[sel.i];
  let T=+e.target.value;if(SHIFT)T=Math.round(T/15)*15%360;e.target.value=T;
  if(!turnLive||turnLive.i!==sel.i||turnLive.o!==o){snap();turnLive={i:sel.i,o,T0:turnOf(f),r0:o?o.rotation.y:0}}   // a rebuild or another piece starts fresh
  if(o){o.rotation.y=turnLive.r0-(T-turnLive.T0)*Math.PI/180;const n=turnPlace(f,T);o.position.x=n.x+n.w/2-BC.cx;o.position.z=n.y+n.d/2-BC.cy;glides=glides.filter(m=>m.o!==o);spins=spins.filter(m=>m.o!==o);reqS()}
  const n=$("card").querySelector('[data-t="turnN"]');if(n)n.value=T});
$("card").addEventListener("change",e=>{const t=e.target.dataset.t;if(!t||!sel||sel.k!=="furn"||selLocked())return;
  if(t==="turnN"){const v=parseFloat(e.target.value);if(!isFinite(v)){renderCard();return}snap()}
  turnLive=null;setTurn(sel.i,parseFloat(e.target.value)||0)});
function deleteSel(){if(!sel)return;if(selLocked()){msg("it's locked · unlock it first");return}
  if(sel.k==="furn"&&GRP.size>1){const ids=[...GRP].sort((a,b)=>b-a),n=ids.length;snap();ids.forEach(j=>plan().furn.splice(j,1));GRP.clear();sel=null;persist();build();renderCard();msg(`${n} pieces deleted · undo brings them back`);return}
  snap();plan()[sel.k].splice(sel.i,1);sel=null;persist();build();renderCard()}
let cardTyping=false;
$("card").addEventListener("focusin",e=>{if(e.target.dataset.f&&!cardTyping){snap();cardTyping=true}});
$("card").addEventListener("focusin",e=>{const inp=e.target.closest&&e.target.closest(".dim");if(inp&&TOUCH)setTimeout(()=>{try{inp.select()}catch(_){}},0)});   // phones: tap a size, type the new one (no fighting the old 6′ 8″)
/* clicked into the name and out again: nothing changed, so no undo step, and redo stays */
$("card").addEventListener("focusout",()=>{if(cardTyping&&hist.length&&hist[hist.length-1]===histEnc(plan())){hist.pop();if(redoBak)redo=redoBak;updUR()}cardTyping=false});
/* ---------- tape-measure sizes ---------- */
function unitOf(o){if(o.u==="in"||o.u==="ft")return o.u;const m=Math.max(o.w||0,o.d||0,o.h||0);return m&&m<3?"in":"ft"}
function fmtLen(v,u){if(MET)return fmtMet(v,u);const t=Math.round(v*24)/2,q=x=>(x%1?(Math.floor(x)||"")+"½":String(x));
  if(u==="in")return q(t)+"″";const f=Math.floor(t/12),i=Math.round((t-f*12)*2)/2;return f?(i?`${f}′ ${q(i)}″`:`${f}′`):`${q(i)}″`}
function parseLen(str,u){
  let s=String(str).toLowerCase().trim().replace(/(\d),(\d)/g,"$1.$2").replace(/½/g,".5").replace(/¼/g,".25").replace(/¾/g,".75").replace(/[″”"]|inches|inch/g,"in").replace(/[′’']|feet|foot/g,"ft").replace(/ft\s*-\s*(?=\d)/,"ft ").replace(/\.$/,"");
  s=s.replace(/millimet(?:er|re)s?/g,"mm").replace(/centimet(?:er|re)s?/g,"cm").replace(/met(?:er|re)s?/g,"m").replace(/\b(mm|cm|m)\.$/,"$1");
  s=s.replace(/(\d+)\s+(\d+)\/(\d+)/g,(m,a,b,c)=>String(+a+ +b/ +c)).replace(/(\d+)\/(\d+)/g,(m,b,c)=>String(+b/ +c));
  /* metric, any time it's typed with a unit: 353 cm, 3.53 m, 3,53 m, 3530 mm, 3 m 53 */
  let m=s.match(/^(\d*\.?\d+)\s*(mm|cm|m)$/);if(m)return +m[1]*({mm:.1,cm:1,m:100})[m[2]]/CM;
  m=s.match(/^(\d*\.?\d+)\s*m\s*(\d*\.?\d+)\s*(?:cm)?$/);if(m)return(+m[1]*100+ +m[2])/CM;
  m=s.match(/^(\d*\.?\d+)\s*ft\s*(?:(\d*\.?\d+)\s*(?:in)?)?$/);if(m)return +m[1]+(m[2]?+m[2]/12:0);
  m=s.match(/^(\d*\.?\d+)\s*in$/);if(m)return +m[1]/12;
  /* a bare number uses the field's unit. metric: cm in a cm field, else m, but 25 or more can't be meters here, so it's cm */
  if(MET){m=s.match(/^(\d*\.?\d+)$/);if(!m)return null;const n=+m[1];return u==="in"||n>=25?n/CM:n*100/CM}
  m=s.match(/^(\d+)\s+(\d*\.?\d+)$/);if(m)return +m[1]+ +m[2]/12;
  m=s.match(/^(\d*\.?\d+)$/);if(m)return u==="in"?+m[1]/12:+m[1];
  return null;
}
/* room width/depth on the card are inside sizes: stored value = shown + T */
const dOff=f=>sel&&sel.k==="rooms"&&(f==="w"||f==="d")?T:0,dv=(o,f)=>f==="mt"?+matW(o).toFixed(4):+((o[f]||0)-dOff(f)).toFixed(4);
function setDim(inp,v,undo){if(!sel||selLocked())return;const o=plan()[sel.k][sel.i],f=inp.dataset.d;
  v=Math.max(sel.k==="rooms"?1:1/24,Math.min(60,v));if(undo)snap();o[f]=+(v+dOff(f)).toFixed(4);
  if(sel.k==="furn"&&(f==="w"||f==="d"))snapItem(o,o.x,o.y);
  if(sel.k==="art")o.y=Math.max(o.h/2+.25,Math.min(CH-o.h/2-.1,o.y));
  if(f==="mt")o.mt=+Math.min(o.mt,Math.max(1/24,(Math.min(o.w,o.h)-.2)/2)).toFixed(4);   // border leaves room for the picture
  inp.value=fmtLen(dv(o,f),unitOf(o));const sb=$("card").querySelector(".sub");if(sb)sb.textContent=cardSub();persist();buildSoon()}
$("card").addEventListener("keydown",e=>{const inp=e.target.closest&&e.target.closest(".dim");if(!inp)return;
  if(e.key==="Enter"){e.preventDefault();inp.blur()}
  if(e.key==="Escape"){const o=plan()[sel.k][sel.i];inp.value=fmtLen(dv(o,inp.dataset.d),unitOf(o));inp.blur()}
  if(e.key==="ArrowUp"||e.key==="ArrowDown"){e.preventDefault();const o=plan()[sel.k][sel.i];const n=e.key==="ArrowUp"?1:-1,v0=dv(o,inp.dataset.d);setDim(inp,MET?mStep(v0,n,e.shiftKey?10:1):v0+n*(e.shiftKey?1:1/24),true)}});
$("card").addEventListener("focusout",e=>{const inp=e.target.closest&&e.target.closest(".dim");if(!inp||!sel)return;const o=plan()[sel.k]&&plan()[sel.k][sel.i];if(!o)return;
  const v=parseLen(inp.value,unitOf(o));if(v===null||v<=0){inp.value=fmtLen(dv(o,inp.dataset.d),unitOf(o));msg(MET?"didn't get that · try 2.03 m, 203 cm or 6'8":"didn't get that · try 6'8, 80in or 6.5");return}
  if(Math.abs(v-dv(o,inp.dataset.d))>1e-4)setDim(inp,v,true);else inp.value=fmtLen(dv(o,inp.dataset.d),unitOf(o))});
let wheelT=0;
$("card").addEventListener("wheel",e=>{const inp=e.target.closest&&e.target.closest(".dim");if(!inp||inp.disabled)return;e.preventDefault();
  const o=plan()[sel.k][sel.i],now=performance.now(),st=e.shiftKey?1/12:1/24,n=e.deltaY<0?1:-1,v0=dv(o,inp.dataset.d);setDim(inp,MET?mStep(v0,n,e.shiftKey?5:1):v0+n*st,now-wheelT>800);wheelT=now},{passive:false});
let scrub=null;
$("card").addEventListener("pointerdown",e=>{const inp=e.target.closest&&e.target.closest(".dim");if(!inp||!e.shiftKey||inp.disabled)return;e.preventDefault();
  scrub={inp,x:e.clientX,v:dv(plan()[sel.k][sel.i],inp.dataset.d),first:true};inp.setPointerCapture(e.pointerId);document.body.style.cursor="ew-resize"});
$("card").addEventListener("pointermove",e=>{if(!scrub)return;const steps=Math.round((e.clientX-scrub.x)/4);setDim(scrub.inp,MET?mStep(scrub.v,steps,1):scrub.v+steps/24,scrub.first);scrub.first=false});
$("card").addEventListener("pointerup",()=>{if(scrub){scrub=null;document.body.style.cursor="";renderCard()}});
function cardEdit(e){const f=e.target.dataset.f;if(!f||!sel||(selLocked()&&f!=="c"&&f!=="f"&&f!=="wc"))return;const o=plan()[sel.k][sel.i];
  if(f==="wc"){matesOf(plan(),o).forEach(o=>{if(WSIDE!=="all")setAccent(o,WSIDE,e.target.value);else if(e.target.value.toLowerCase()===PAINT[0][1])delete o.wc;else o.wc=e.target.value});persist();buildSoon();return}
  if(f==="n"&&o.lock===undefined)o.lock=locked(sel.k,o);   // renaming to "sink" or away from it must not flip the lock
  o[f]=(f==="n"||f==="c"||f==="f"||f==="t")?e.target.value:Math.max(0,parseFloat(e.target.value)||0);if(sel.k==="rooms"&&o.j)matesOf(plan(),o).forEach(q=>{if(f==="n"||f==="c"||f==="f")q[f]=o[f]});persist();if(f==="t"){build();renderCard()}else{buildSoon()}}
$("card").addEventListener("input",cardEdit);
$("card").addEventListener("change",e=>{if(e.target.tagName==="SELECT")cardEdit(e);else if(e.target.type==="number"||e.target.type==="color")renderCard()});
$("card").addEventListener("click",e=>{const a=e.target.closest("[data-a]");if(a)act(a.dataset.a,a)});
function act(k,a){
  if(k==="close"){sel=null;build();renderCard()}
  if(k==="lock"){snap();const o=plan()[sel.k][sel.i];o.lock=!locked(sel.k,o);if(sel.k==="rooms")matesOf(plan(),o).forEach(q=>q.lock=o.lock);persist();build();renderCard();msg(o.lock?"locked":"unlocked");return}
  if(k==="bsize"){const f=plan().furn[sel.i],z=BED_SIZES.find(x=>x[0]===a.dataset.v);if(!z)return;snap();const cx=f.x+f.w/2,cy=f.y+f.d/2,long=f.d>=f.w;
    f.n=`${z[0]} bed`;f.w=long?z[1]:z[2];f.d=long?z[2]:z[1];snapItem(f,cx-f.w/2,cy-f.d/2);persist();build();renderCard();return}
  if(k==="style"){const f=plan().furn[sel.i],fam=famOf(f.n),s=(STYLES[fam]||[]).find(x=>x.k===a.dataset.v);if(!s)return;
    if(fam==="rug"&&styleOf(f,fam)===s.k)return;   // tapping the rug's own shape again keeps its size
    snap();const cx=f.x+f.w/2,cy=f.y+f.d/2;f.s=s.k;if(s.h)f.h=s.h;
    if(s.w&&s.d){const long=f.w>=f.d;f.w=long?Math.max(s.w,s.d):Math.min(s.w,s.d);f.d=long?Math.min(s.w,s.d):Math.max(s.w,s.d)}
    if(fam==="table"&&s.k==="round"){const r=Math.min(4.5,Math.max(f.w,f.d));f.w=f.d=r}
    if(fam==="rug"&&s.k==="round"){const r=Math.round(Math.min(10,(f.w+f.d)/2)*2)/2;f.w=f.d=r}
    snapItem(f,cx-f.w/2,cy-f.d/2);persist();build();renderCard();return}
  if(k==="floor"){snap();matesOf(plan(),plan().rooms[sel.i]).forEach(r=>setFloor(r,a.dataset.v));persist();build();renderCard();return}
  if(k==="rpat"){snap();const f=plan().furn[sel.i];if(a.dataset.v==="border")delete f.pat;else f.pat=a.dataset.v;persist();build();renderCard();return}
  if(k==="pcol"){snap();const f=plan().furn[sel.i],v=a.dataset.v;delete f.pl;delete f.pc;if(v==="none")f.pl=0;else if(v!=="mix")f.pc=v;persist();build();renderCard();return}
  if(k==="thr"){snap();const f=plan().furn[sel.i];if(a.dataset.v==="none")delete f.th;else f.th=a.dataset.v;persist();build();renderCard();return}
  if(k==="cur"){snap();const d=plan().open[sel.i];if(a.dataset.v==="none"){delete d.cu;delete d.cc}else d.cu=a.dataset.v;persist();build();renderCard();return}
  if(k==="curc"){const d=plan().open[sel.i];if(!!d.cc===(a.dataset.v==="1"))return;snap();if(d.cc)delete d.cc;else d.cc=true;persist();build();renderCard();return}
  if(k==="scol"){snap();plan().art[sel.i].col=a.dataset.v;persist();build();renderCard();return}
  if(k==="frame"){snap();plan().art[sel.i].frame=a.dataset.v;persist();build();renderCard();return}
  if(k==="mat"){const ar=plan().art[sel.i],off=a.dataset.v==="0";if(!!ar.nomat===off)return;snap();if(off)ar.nomat=true;else delete ar.nomat;persist();build();renderCard();return}   // white border on or off (only "off" is saved)
  if(k==="aflip"){const a=plan().art[sel.i];if(!roomOnSide(plan(),a.o,a.k,a.c,-a.side)){msg("no room on the other side · that's outside");return}
    snap();a.side=-a.side;persist();build();renderCard();return}
  if(k==="artimg"){pickPhoto(sel.i);return}
  if(k==="artimgx"){snap();delete plan().art[sel.i].img;persist();build();renderCard();return}
  if(k==="artv"){snap();delete plan().art[sel.i].img;plan().art[sel.i].v=Math.floor(Math.random()*1000);persist();build();renderCard();return}
  if(k==="ftint"){snap();plan().furn[sel.i].c=a.dataset.v;persist();build();renderCard();return}
  if(k==="tint"){snap();matesOf(plan(),plan().rooms[sel.i]).forEach(r=>r.c=a.dataset.v);persist();build();renderCard();return}
  if(k==="wside"){WSIDE=a.dataset.v;renderCard();return}
  if(k==="paint"&&WSIDE!=="all"){snap();matesOf(plan(),plan().rooms[sel.i]).forEach(r=>setAccent(r,WSIDE,a.dataset.v));persist();build();renderCard();return}
  if(k==="paint"||k==="allpaint"){snap();const o=plan().rooms[sel.i],v=k==="paint"?a.dataset.v:o.wc;
    (k==="paint"?matesOf(plan(),o):plan().rooms).forEach(r=>{if(!v||v===PAINT[0][1])delete r.wc;else r.wc=v});persist();build();renderCard();if(k==="allpaint")msg("every room painted · undo to go back");return}
  if(k==="allfloor"){snap();const o=plan().rooms[sel.i];plan().rooms.forEach(r=>{r.f=floorOf(o);r.c=o.c});persist();build();renderCard();msg("whole apartment changed · undo to go back");return}
  if(k==="pair"){snap();const d=plan().open[sel.i];d.pair=!d.pair;persist();build();renderCard();return}
  if(k==="swing"||k==="hinge"){snap();const d=plan().open[sel.i];if(k==="swing")d.s=-(d.s||1);else d.hg=-(d.hg||1);persist();build();renderCard();return}
  if(k==="rot")rotateSel();
  if(k==="del")deleteSel();
  if(k==="dup"){snap();const f=clone(plan().furn[sel.i]);snapItem(f,f.x+1,f.y+1);plan().furn.push(f);sel={k:"furn",i:plan().furn.length-1};persist();build();renderCard();msg("copied · drag it where you want")}
  if(k==="fplan"){fpOpen(sel.i);return}
  if(k==="mwalls"){sel=null;renderCard();build();setMode("walls",true);return}
  /* ft, in, m, cm in one row: the system is for the whole app, big or small unit is for this piece */
  if(k==="unit"){const v=a.dataset.v;plan()[sel.k][sel.i].u=v==="in"||v==="cm"?"in":"ft";persist();setUnits(v==="m"||v==="cm");renderCard();return}
  if(k==="tab"){if(CTAB[sel.k]===a.dataset.v)return;CTAB[sel.k]=a.dataset.v;renderCard();const c=$("card"),b=c.querySelector(".tabs .on");c.scrollTop=0;c.querySelector(".cb").classList.add("in");if(b)b.focus({preventScroll:true});return}
  if(k==="otype"){const d=plan().open[sel.i];if(d.t===a.dataset.v)return;snap();d.t=a.dataset.v;persist();build();renderCard();return}
}

function setView(on){
  VIEW=on;
  if(on){if(MODE)setMode(MODE);openAdd(false);openHist(false);sel=null;renderCard()}
  else ctl.autoRotate=false;
  document.body.classList.toggle("viewing",on);$("viewB").classList.toggle("on",on);mGroup.visible=!on;
  try{if(on){if(location.hash!=="#view")location.hash="view"}else if(location.hash==="#view")history.replaceState(null,"",location.pathname+location.search)}catch(_){}
  build();size();
}
$("viewB").onclick=()=>setView(!VIEW);   // view mode has no side buttons: the same button (or v, or esc) leaves it, the camera button saves a picture
window.addEventListener("hashchange",()=>{const want=location.hash==="#view";if(want!==VIEW)setView(want)});
document.addEventListener("keydown",e=>{
  if(/INPUT|SELECT|TEXTAREA/.test(e.target.tagName)||PREVIEW)return;   // PREVIEW = start screen is up
  if(WALK&&(/^(w|a|s|d|k|v|m|\?|shift|escape)$/i.test(e.key)||(!sel&&/^arrow/i.test(e.key))))return;
  if(!$("help").hidden){if(e.key==="Escape"||e.key==="?")openHelp(false);return}
  if(e.key==="?"&&!VIEW){openHelp(true);return}
  const mod=e.ctrlKey||e.metaKey||e.altKey;
  if((e.key==="p"||e.key==="P")&&!mod){savePhoto();return}
  if(VIEW){if(e.key==="Escape"||((e.key==="v"||e.key==="V")&&!mod))setView(false);return}
  if(busy()&&!/^(r|escape)$/i.test(e.key))return;   // a piece or wall is in your hand: keys that change the plan wait until it's down
  if((e.key==="v"||e.key==="V")&&!mod){setView(true);return}
  if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="z"){e.preventDefault();if(e.shiftKey)redoAct();else undo();return}
  if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="y"){e.preventDefault();redoAct();return}
  if(mod&&e.key!=="Escape")return;   // cmd+r, ctrl+a, ctrl+h… belong to the browser, they are not our letter keys
  if(e.key==="Tab"&&(document.activeElement===document.body||document.activeElement===cv)){e.preventDefault();cycleSel(e.shiftKey?-1:1);return}
  if(sel){const k=e.key.toLowerCase();
    if(k==="l"){act("lock");return}
    if(k==="d"&&sel.k==="furn"){if(selLocked()){msg("it's locked");return}act("dup");return}
    if(k==="c"){cycleColor();return}}
  if(sel&&/^Arrow(Up|Down|Left|Right)$/.test(e.key)){e.preventDefault();nudge(e.key,MET?(e.shiftKey?10:1)/CM:e.shiftKey?.5:1/12);return}
  if(e.key==="m"||e.key==="M")setMode("measure");
  if(e.key==="e"||e.key==="E")setMode("walls");
  if(e.key==="g"||e.key==="G")toggleGrid();
  if(e.key==="u"||e.key==="U")setUnits(!MET);
  if(e.key==="a"||e.key==="A")openAdd($("add").hidden);
  if(e.key==="r"||e.key==="R")rotateSel();
  if((e.key==="Delete"||e.key==="Backspace")&&sel&&sel.k!=="rooms"){e.preventDefault();deleteSel()}
  if(e.key==="Escape"&&TM){tmClose();return}
  if(e.key==="Escape"&&MODE==="measure"&&mPend){mPend=null;drawMeasures();return}
  if(e.key==="Escape"&&MODE){setMode(MODE);return}
  if(e.key==="h"||e.key==="H")openHist($("histBox").hidden);
  if(e.key==="Escape"&&!$("histBox").hidden){openHist(false);return}
  if(e.key==="Escape"&&!$("add").hidden){openAdd(false);return}
  if(e.key==="Escape"){sel=null;build();renderCard();$("shareBox").hidden=true}
});
function cycleSel(dir){const n=plan().furn.length;if(!n)return;let i=sel&&sel.k==="furn"?sel.i:(dir>0?-1:0);i=(i+dir+n)%n;sel={k:"furn",i};build();renderCard();msg(plan().furn[i].n)}
function cycleColor(){const o=plan()[sel.k]&&plan()[sel.k][sel.i];if(!o)return;let list,field="c";
  if(sel.k==="furn")list=FPAL[palOf(o)].map(x=>x[1]);else if(sel.k==="rooms")list=SWATCH[SWATCH[floorOf(o)]?floorOf(o):"carpet"].map(x=>x[1]);
  else if(sel.k==="art"){list=FRAMES.map(x=>x[0]);field="frame"}else return;
  const cur=String(o[field]||"").toLowerCase(),nx=list[(list.indexOf(cur)+1)%list.length];snap();o[field]=nx;persist();build();renderCard()}
function showHint(){let seen=false;try{seen=localStorage.getItem("apt3d-hint")==="1"}catch(e){}if(seen||VIEW)return;
  $("hint").hidden=false;clearTimeout(showHint.t);showHint.t=setTimeout(hideHint,9000)}
function hideHint(){$("hint").hidden=true;try{localStorage.setItem("apt3d-hint","1")}catch(e){}}
$("hintX").onclick=hideHint;
let nudgeT=0,nudgeO=null;
function nudge(key,step){
  const o=plan()[sel.k]&&plan()[sel.k][sel.i];if(!o||sel.k==="rooms")return;
  if(locked(sel.k,o)){msg("it's locked · unlock it to move it");return}
  let fx=ctl.target.x-cam.position.x,fz=ctl.target.z-cam.position.z;if(Math.hypot(fx,fz)<.5){fx=0;fz=-1}
  const up=Math.abs(fx)>Math.abs(fz)?[Math.sign(fx),0]:[0,Math.sign(fz)],right=[-up[1],up[0]];
  const v=key==="ArrowUp"?up:key==="ArrowDown"?[-up[0],-up[1]]:key==="ArrowRight"?right:[-right[0],-right[1]];
  const now=performance.now(),mark=()=>{if(now-nudgeT>800||nudgeO!==o)snap();nudgeT=now;nudgeO=o};   // held keys are one undo step, another piece (or an undo) starts a new one
  const W=sel.k==="furn"?null:wallNear(o.o==="h"?{x:o.c,y:o.k}:{x:o.k,y:o.c},3,o.o,o.k),slide=(c,m)=>+(W?Math.min(W.b-o.w/2-m,Math.max(W.a+o.w/2+m,c)):c).toFixed(3);   // doors and art stay on their wall
  if(sel.k==="furn"){const [nx,ny]=wallClamp(o,o.x+v[0]*step,o.y+v[1]*step);if(Math.abs(nx-o.x)<1e-4&&Math.abs(ny-o.y)<1e-4){msg("against the wall");return}mark();o.x=+nx.toFixed(MET?4:3);o.y=+ny.toFixed(MET?4:3)}
  else if(sel.k==="art"){mark();if(key==="ArrowUp"||key==="ArrowDown")o.y=+Math.min(CH-o.h/2-.1,Math.max(o.h/2+.25,o.y+(key==="ArrowUp"?step:-step))).toFixed(3);
    else o.c=slide(o.c+(o.o==="h"?v[0]:v[1])*step,.05)}
  else if(sel.k==="open"){const d=(o.o==="h"?v[0]:v[1])||(o.o==="h"?v[1]:v[0]);mark();o.c=slide(o.c+d*step,0)}
  persist();build();renderCard();
}
/* something is being dragged or placed right now. undo would swap the plan out from under it */
const busy=()=>!!(drag||wallDrag||(sdrag&&sdrag.i>=0));
function undo(){if(busy())return;if(!hist.length&&goneOk()){unDelete();return}if(!hist.length){msg("nothing to undo");return}redo.push(histEnc(plan()));P[cur]=Object.assign(histDec(hist.pop()),{name:plan().name});sel=null;persist();build();renderCard();msg("undone")}
function redoAct(){if(busy())return;if(!redo.length){msg("nothing to redo");return}hist.push(histEnc(plan()));P[cur]=Object.assign(histDec(redo.pop()),{name:plan().name});sel=null;persist();build();renderCard();msg("redone")}
$("undo").onclick=undo;
/* ---------- undo history you can see ----------
   every undo step already holds the whole plan. the list says what each step changed by comparing it with the one before,
   so furniture, art, walls and floor plan edits all get a line without each of them having to write one */
function histSay(p,n){
  const J=JSON.stringify,q=s=>String(s||"").trim()||"item",own=l=>(l||[]).filter(d=>!d.jn),many=(l,one,all)=>l.length===1?q(l[0].n||l[0].t||one):`${l.length} ${all}`;
  const grp=x=>{const m=new Map();x.rooms.forEach(r=>{const k=r.j||r;if(!m.has(k))m.set(k,{n:r.n,a:0,s:[],k:[]});const g=m.get(k);g.a+=r.w*r.d;g.s.push([r.x,r.y,r.w,r.d]);g.k.push([r.f,r.c]);g.wp=(g.wp||"")+J([r.wc,r.aw])});return[...m.values()].map(g=>({...g,s:J(g.s.sort((a,b)=>a[0]-b[0]||a[1]-b[1])),k:J(g.k)}))};
  const A=grp(p),B=grp(n),sum=l=>l.reduce((s,g)=>s+g.a,0),left=(a,b)=>{const r=b.slice();return a.filter(x=>{const i=r.findIndex(y=>y.n===x.n&&y.s===x.s);if(i<0)return true;r.splice(i,1);return false})};
  const gone=left(A,B),neu=left(B,A),kept=A.length-gone.length;
  if(gone.length||neu.length){
    if(gone.length===neu.length&&gone.every((g,i)=>g.s===neu[i].s))return gone.length===1?`renamed ${q(gone[0].n)} to ${q(neu[0].n)}`:"renamed rooms";
    if(A.length&&!kept&&A.length>2&&!neu.some(g=>gone.some(h=>h.n===g.n)))return"swapped in another layout";
    const same=Math.abs(sum(A)-sum(B))<.02*Math.max(1,sum(A)),nn=neu.filter(g=>!gone.some(h=>h.n===g.n)),gg=gone.filter(g=>!neu.some(h=>h.n===g.n));
    if(B.length>A.length)return same&&gone.length===1&&neu.length===2?`split ${q(gone[0].n)}`:nn.length<2?`drew ${q((nn[0]||neu[0]).n)}`:`drew ${nn.length} rooms`;
    if(B.length<A.length)return same&&neu.length===1?`joined ${gone.map(g=>q(g.n)).slice(0,2).join(" + ")}`:gg.length<2?`deleted ${q((gg[0]||gone[0]).n)}`:`deleted ${gg.length} rooms`;
    if(gone.length===1)return`${gone[0].a===neu[0].a?"moved":"resized"} ${q(neu[0].n)}`;
    return`moved a wall: ${neu.map(g=>q(g.n)).slice(0,2).join(", ")}${neu.length>2?" +"+(neu.length-2):""}`}
  const kc=B.filter((g,i)=>A[i]&&A[i].k!==g.k),wc=B.filter((g,i)=>A[i]&&A[i].wp!==g.wp);
  if(kc.length)return`new floor: ${many(kc,"room","rooms")}`;if(wc.length)return`painted ${many(wc,"room","rooms")}`;
  const diff=(a,b,one,all,say)=>{a=own(a);b=own(b);if(b.length>a.length){const o=new Set(a.map(x=>J(x)));const l=b.filter(x=>!o.has(J(x)));return`added ${many(l.length?l.slice(-(b.length-a.length)):b.slice(-1),one,all)}`}
    if(b.length<a.length){const o=new Set(b.map(x=>J(x)));return`deleted ${many(a.filter(x=>!o.has(J(x))).slice(0,a.length-b.length),one,all)}`}
    const c=b.map((x,i)=>[a[i],x]).filter(([x,y])=>J(x)!==J(y));if(!c.length)return"";return`${c.length===1?say(c[0][0],c[0][1]):"changed"} ${many(c.map(x=>x[1]),one,all)}`};
  const ch=(x,y,ks)=>ks.some(k=>J(x[k])!==J(y[k]));
  return diff(p.open,n.open,"door","doors",(x,y)=>ch(x,y,["n"])?"renamed":ch(x,y,["w"])?"resized":ch(x,y,["k","c"])?"moved":ch(x,y,["s","hg"])?"flipped":ch(x,y,["cu","cc"])?"curtains:":"changed")
    ||diff(p.furn,n.furn,"piece","pieces",(x,y)=>ch(x,y,["lock"])?(y.lock?"locked":"unlocked"):ch(x,y,["b","a"])?"turned":ch(x,y,["s"])?"new style:":ch(x,y,["w","d","h"])?"resized":ch(x,y,["x","y"])?"moved":ch(x,y,["n"])?"renamed":ch(x,y,["c","pat","pc","th","pl"])?"recolored":"changed")
    ||diff(p.art,n.art,"art","wall pieces",(x,y)=>ch(x,y,["img","v"])?"new picture:":ch(x,y,["w","h"])?"resized":ch(x,y,["c","k","y","side"])?"moved":"changed")
    ||diff(p.tape,n.tape,"tape line","tape lines",()=>"changed")
    ||(p.ch!==n.ch?"changed ceiling height":J(p.nor)!==J(n.nor)?"turned the plan's north":J(p.rooms)!==J(n.rooms)?"changed a room":p.name!==n.name?"":"")}
const HSAY=new Map();   // step text, kept per pair of neighbors so opening the list again is instant
function histRows(){const all=[...hist,histEnc(plan()),...redo.slice().reverse()],now=hist.length,out=[],bare=s=>s.replace(/"name":"(?:[^"\\]|\\.)*",?/,"");let prev=null,ps=null;
  all.forEach((s,i)=>{let t="";if(i){const k=all[i-1].length+"|"+s.length+"|"+all[i-1]+"\u0002"+s;t=HSAY.get(k);if(t===undefined){t=bare(all[i-1])===bare(s)?"":histSay(ps||(ps=histDec(all[i-1])),prev=histDec(s))||"small change";if(HSAY.size>160)HSAY.clear();HSAY.set(k,t)}}
    ps=prev;prev=null;if(!i)t=hist.length>=80?"oldest step kept":"where you started";
    if(t)out.push({i,t,now:i===now,ahead:i>now});else if(i===now&&out.length)out[out.length-1].now=true});   // a step that changed nothing isn't worth a line
  return out}
function renderHist(){const b=$("histBox");if(!b||b.hidden)return;const L=histRows();
  $("histL").innerHTML=L.slice().reverse().map(r=>`<li><button data-h="${r.i}" class="${r.now?"on":r.ahead?"ahead":""}"${r.now?' aria-current="step"':""}><i></i><span>${esc(r.t)}</span>${r.now?"<em>now</em>":""}</button></li>`).join("");
  $("histN").textContent=L.length<2?"nothing changed yet. every step you make shows up here.":"tap a step to go back to it. nothing is lost: the newer steps stay here until you change something."}
function jumpHist(i){const all=[...hist,histEnc(plan()),...redo.slice().reverse()],c=hist.length;if(busy()||i===c||!all[i])return;
  hist=all.slice(0,i);redo=all.slice(i+1).reverse();P[cur]=Object.assign(histDec(all[i]),{name:plan().name});sel=null;persist();build();renderCard();
  msg(i<c?`went back ${c-i} step${c-i>1?"s":""}`:`went forward ${i-c} step${i-c>1?"s":""}`)}
function openHist(on){const b=$("histBox");if(on===!b.hidden)return;if(on){if(!$("add").hidden)openAdd(false);const st=$("stage").getBoundingClientRect(),tb=(typeof FP!=="undefined"&&FP.on?$("fpTools"):$("tools")).getBoundingClientRect();b.style.setProperty("--ht",Math.round(tb.bottom-st.top+8)+"px")}
  b.hidden=!on;document.querySelectorAll(".histB").forEach(x=>x.classList.toggle("on",on));renderHist()}
$("histB").onclick=()=>openHist($("histBox").hidden);$("histX").onclick=()=>openHist(false);
$("histL").addEventListener("click",e=>{const b=e.target.closest("[data-h]");if(b)jumpHist(+b.dataset.h)});
/* feet or metric for every size in the app. plans don't change: only what's shown and how typing is read */
function setUnits(m){if(m===MET)return;MET=m;try{localStorage.setItem("apt3d-units",m?"m":"ft")}catch(e){}
  document.querySelectorAll("#items .it[data-c]").forEach(b=>{const t=CATALOG[+b.dataset.c],sp=b.querySelector("span");if(t&&sp)sp.textContent=tSz(t.w,t.d)});
  document.querySelectorAll("#items .it[data-art]").forEach(b=>{const t=ART_CAT[+b.dataset.art],sp=b.querySelector("span");if(t&&sp)sp.textContent=tSz(t.w,t.h)});
  $("gridB").dataset.tip=`${MET?"50 cm":"1 ft"} grid · g`;
  build();syncCeil();renderCard();if(typeof mList==="function")mList(true);
  msg(m?"metric on · same plan, sizes in cm and m":"feet on · same plan, sizes in feet and inches")}
function toggleGrid(){GRID=!GRID;$("gridB").classList.toggle("on",GRID);try{localStorage.setItem("apt3d-grid",GRID?"1":"0")}catch(e){}build();msg(GRID?`grid on · each square is ${MET?"50 cm":"1 ft"}`:"grid off")}
$("gridB").onclick=toggleGrid;$("gridB").dataset.tip=`${MET?"50 cm":"1 ft"} grid · g`;$("gridB").classList.toggle("on",GRID);$("redoB").onclick=redoAct;

/* ---------- furniture shelf ---------- */
function icon(t){
  const s=Math.min(50/t.w,34/t.d),w=t.w*s,d=t.d*s,x=(60-w)/2,y=(44-d)/2,n=t.n;
  let in_="";
  if(/dog bed/.test(n))return `<svg viewBox="0 0 60 44" fill="none" stroke="currentColor" stroke-width="1.4"><rect x="${x}" y="${y}" width="${w}" height="${d}" rx="${Math.min(w,d)*.4}" fill="${esc(t.c)}" fill-opacity=".22"/><rect x="${x+w*.18}" y="${y+d*.2}" width="${w*.64}" height="${d*.62}" rx="${Math.min(w,d)*.25}"/></svg>`;
  if(/trash|cat tree|coat rack/.test(n))return `<svg viewBox="0 0 60 44" fill="none" stroke="currentColor" stroke-width="1.4"><circle cx="30" cy="22" r="${d*.48}" fill="${esc(t.c)}" fill-opacity=".22"/>${/coat/.test(n)?'<path d="M30 22l-8-6M30 22l8-6M30 22l-8 6M30 22l8 6"/>':/cat/.test(n)?'<circle cx="25" cy="18" r="4"/><circle cx="35" cy="26" r="5"/>':'<circle cx="30" cy="22" r="'+(d*.34)+'"/>'}</svg>`;
  if(/wardrobe|sideboard/.test(n))in_=`<path d="M${x+w/2} ${y}V${y+d}"/><circle cx="${x+w/2-3}" cy="${y+d-3}" r="1"/><circle cx="${x+w/2+3}" cy="${y+d-3}" r="1"/>`;
  else if(/crib/.test(n))in_=Array.from({length:9},(_,k)=>`<path d="M${x+w*(k+1)/10} ${y}v3M${x+w*(k+1)/10} ${y+d}v-3"/>`).join("");
  else if(/treadmill/.test(n))in_=`<rect x="${x+4}" y="${y+d*.22}" width="${w*.72}" height="${d*.56}"/><path d="M${x+w-4} ${y}V${y+d}"/>`;
  else if(/bed/.test(n))in_=`<rect x="${x+3}" y="${y+3}" width="${w/2-4.5}" height="${d*.18}" rx="2"/><rect x="${x+w/2+1.5}" y="${y+3}" width="${w/2-4.5}" height="${d*.18}" rx="2"/><path d="M${x} ${y+d*.45}H${x+w}"/>`;
  else if(/couch|loveseat|chair/.test(n))in_=`<path d="M${x} ${y+d*.32}H${x+w}M${x+w*.12} ${y+d*.32}V${y+d}M${x+w*.88} ${y+d*.32}V${y+d}"/>`;
  else if(/plant/.test(n))in_=`<circle cx="30" cy="22" r="${d*.28}"/>`;
  else if(/bean/.test(n))return `<svg viewBox="0 0 60 44" fill="none" stroke="currentColor" stroke-width="1.4"><ellipse cx="30" cy="23" rx="16" ry="15" fill="${esc(t.c)}" fill-opacity=".22"/><path d="M18 16q12-9 24 0"/></svg>`;
  else if(/vase/.test(n))return `<svg viewBox="0 0 60 44" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M26 40h8l2-9-3-5v-4h-6v4l-3 5z" fill="${esc(t.c)}" fill-opacity=".4"/><path d="M30 22l-4-11M30 22l1-13M30 22l5-10"/><circle cx="25" cy="10" r="3" fill="#f3c4cf"/><circle cx="31" cy="7" r="3" fill="#f2c14e"/><circle cx="36" cy="11" r="3" fill="#fff"/></svg>`;
  else if(/book stack/.test(n))return `<svg viewBox="0 0 60 44" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="14" y="30" width="32" height="7" fill="${esc(t.c)}" fill-opacity=".4"/><rect x="17" y="23" width="27" height="7" fill="#b8735a" fill-opacity=".4"/><rect x="15" y="16" width="29" height="7"/></svg>`;
  else if(/candle/.test(n))return `<svg viewBox="0 0 60 44" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="15" y="16" width="8" height="22"/><rect x="26" y="22" width="8" height="16"/><rect x="37" y="28" width="8" height="10"/><path d="M19 9q-2 3 0 5q2-2 0-5M30 15q-2 3 0 5q2-2 0-5M41 21q-2 3 0 5q2-2 0-5" fill="#ffd27a"/></svg>`;
  else if(/bowl/.test(n))return `<svg viewBox="0 0 60 44" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="25" cy="21" r="5" fill="#e9883a" fill-opacity=".6"/><circle cx="34" cy="20" r="5" fill="#9cbf4a" fill-opacity=".6"/><path d="M12 24h36a18 13 0 0 1-36 0z" fill="${esc(t.c)}" fill-opacity=".35"/></svg>`;
  else if(/picture frame/.test(n))return `<svg viewBox="0 0 60 44" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="19" y="7" width="22" height="28" rx="1.5"/><rect x="23" y="11" width="14" height="20" fill="#86a397" fill-opacity=".5"/><path d="M30 35l6 5"/></svg>`;
  else if(/\btray\b/.test(n))return `<svg viewBox="0 0 60 44" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="9" y="14" width="42" height="18" rx="3" fill="${esc(t.c)}" fill-opacity=".35"/><rect x="13" y="18" width="34" height="10" rx="1.5"/><circle cx="38" cy="23" r="3" fill="#ffd9a0"/></svg>`;
  else if(/speaker/.test(n))return `<svg viewBox="0 0 60 44" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="21" y="6" width="18" height="32" rx="7" fill="${esc(t.c)}" fill-opacity=".3"/><path d="M24 12h12" stroke-width="2.4"/></svg>`;
  else if(/\bmug\b/.test(n))return `<svg viewBox="0 0 60 44" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M18 12h20v20a4 4 0 0 1-4 4H22a4 4 0 0 1-4-4z" fill="${esc(t.c)}" fill-opacity=".35"/><path d="M38 16h3a5 5 0 0 1 0 10h-3M24 4q-2 3 0 5M30 4q-2 3 0 5"/></svg>`;
  else if(/floor basket/.test(n))return `<svg viewBox="0 0 60 44" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M14 16h32l-4 22H18z" fill="${esc(t.c)}" fill-opacity=".35"/><path d="M16 24h28M17 31h26"/><ellipse cx="25" cy="13" rx="4" ry="6" fill="#d8cfc0"/><ellipse cx="34" cy="13" rx="4" ry="6" fill="#b8735a" fill-opacity=".7"/></svg>`;
  else if(/blanket ladder/.test(n))return `<svg viewBox="0 0 60 44" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M20 40l3-36M40 40l-3-36M22 30h16M22.6 22h14.8M23.3 14h13.4"/><path d="M23 22h14v12H23z" fill="#d8cfc0" fill-opacity=".7"/></svg>`;
  else if(/keyboard/.test(n))return `<svg viewBox="0 0 60 44" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="8" y="14" width="44" height="16" rx="2" fill="${esc(t.c)}" fill-opacity=".22"/><path d="M13 19h2M19 19h2M25 19h2M31 19h2M37 19h2M43 19h2M13 24h2M43 24h2M19 24h20" stroke-linecap="round"/></svg>`;
  else if(/\bmouse\b/.test(n))return `<svg viewBox="0 0 60 44" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="22" y="7" width="16" height="30" rx="8" fill="${esc(t.c)}" fill-opacity=".22"/><path d="M30 7v10M30 11v3" stroke-linecap="round"/></svg>`;
  else if(/monitor/.test(n))return `<svg viewBox="0 0 60 44" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="12" y="8" width="36" height="22" rx="2" fill="${esc(t.c)}" fill-opacity=".22"/><path d="M30 30v6M22 37h16"/></svg>`;
  else if(/laptop/.test(n))return `<svg viewBox="0 0 60 44" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="16" y="10" width="28" height="18" rx="2" fill="${esc(t.c)}" fill-opacity=".22"/><path d="M10 32h40l-3 4H13z"/></svg>`;
  else if(/lamp/.test(n))return `<svg viewBox="0 0 60 44" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M22 16l4-10h8l4 10z" fill="#ffd9a0" fill-opacity=".6"/><path d="M30 16v20M22 38h16"/></svg>`;
  else if(/stool/.test(n))return `<svg viewBox="0 0 60 44" fill="none" stroke="currentColor" stroke-width="1.4"><circle cx="30" cy="22" r="15" fill="${esc(t.c)}" fill-opacity=".22"/><circle cx="30" cy="22" r="10"/></svg>`;
  else if(/piano/.test(n))in_=Array.from({length:9},(_,k)=>`<path d="M${x+w*(k+1)/10} ${y+d*.55}V${y+d}"/>`).join("");
  else if(/rug/.test(n)&&t.s==="round")return `<svg viewBox="0 0 60 44" fill="none" stroke="currentColor" stroke-width="1.4"><circle cx="30" cy="22" r="17" fill="${esc(t.c)}" fill-opacity=".22"/><circle cx="30" cy="22" r="13" stroke-dasharray="2 2"/></svg>`;
  else if(/rug/.test(n))in_=`<rect x="${x+3}" y="${y+3}" width="${w-6}" height="${d-6}" rx="1" stroke-dasharray="2 2"/>`;
  else if(/tv/.test(n))in_=`<path d="M${x+w*.1} ${y-2}H${x+w*.9}" stroke-width="2.5"/>`;
  else if(/shelf/.test(n))in_=`<path d="M${x+w/3} ${y}V${y+d}M${x+w*2/3} ${y}V${y+d}"/>`;
  else if(/printer/.test(n))in_=`<rect x="${x+w*.2}" y="${y+d*.2}" width="${w*.6}" height="${d*.6}"/>`;
  else if(/table|desk/.test(n))in_=`<circle cx="${x+3}" cy="${y+3}" r="1"/><circle cx="${x+w-3}" cy="${y+3}" r="1"/><circle cx="${x+3}" cy="${y+d-3}" r="1"/><circle cx="${x+w-3}" cy="${y+d-3}" r="1"/>`;
  return `<svg viewBox="0 0 60 44" fill="none" stroke="currentColor" stroke-width="1.4"><rect x="${x}" y="${y}" width="${w}" height="${d}" rx="2.5" fill="${esc(t.c)}" fill-opacity=".22"/>${in_}</svg>`;
}
const artIcon=t=>{const s=Math.min(46/t.w,32/t.h),w=t.w*s,h=t.h*s,x=(60-w)/2,y=(44-h)/2;
  return `<svg viewBox="0 0 60 44" fill="none" stroke="currentColor" stroke-width="2"><rect x="${x}" y="${y}" width="${w}" height="${h}"/><path d="M${x+4} ${y+h-4}l${w*.3} ${-h*.4}l${w*.2} ${h*.2}l${w*.15} ${-h*.15}l${w*.2} ${h*.35}" stroke-width="1.3"/><circle cx="${x+w*.72}" cy="${y+h*.3}" r="2.2" stroke-width="1.3"/></svg>`};
const wallIcon=k=>`<svg viewBox="0 0 60 44" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">${k==="shelf"?'<path d="M10 24h40" stroke-width="4"/><path d="M16 24v8M44 24v8"/><rect x="18" y="12" width="6" height="12" fill="#e9e4da" fill-opacity=".6"/><path d="M28 24v-9h4v9M34 24v-7h3v7"/>':k==="clock"?'<circle cx="30" cy="22" r="15" fill="#f6f3ec" fill-opacity=".6"/><path d="M30 22v-9M30 22l6 4"/>':'<path d="M6 12q24 18 48 0" stroke-width="1.4"/>'+[12,20,30,40,48].map((x,k)=>`<circle cx="${x}" cy="${[16,20,21,20,16][k]+3}" r="2.6" fill="#ffd9a0"/>`).join("")}</svg>`;
const mirIcon=t=>{const s=Math.min(46/t.w,32/t.h),w=t.w*s,h=t.h*s,x=(60-w)/2,y=(44-h)/2;
  return `<svg viewBox="0 0 60 44" fill="none" stroke="currentColor" stroke-width="2"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="#cfdbe4" fill-opacity=".5"/><path d="M${x+w*.25} ${y+h*.55}l${w*.3} ${-h*.3}M${x+w*.35} ${y+h*.75}l${w*.35} ${-h*.35}" stroke-width="1.3"/></svg>`};
const stIcon=m=>m==="window"?'<svg viewBox="0 0 60 44" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 22h12M44 22h12" stroke-width="4"/><rect x="16" y="19" width="28" height="6" fill="#9fc4e8" fill-opacity=".5"/><path d="M30 19v6"/></svg>'
  :m==="door"?'<svg viewBox="0 0 60 44" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 34h14M42 34h14" stroke-width="4"/><path d="M18 34V10M18 10a24 24 0 0 1 24 24" stroke-dasharray="3 3"/><path d="M18 34V10" stroke-width="3"/></svg>'
  :'<svg viewBox="0 0 60 44" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 22h14M42 22h14" stroke-width="4"/><path d="M22 22h16" stroke-dasharray="2 3"/></svg>';
const GROUPS=[
  ["living room","",["couch","chaise sectional","coffee table","side table","ottoman","tv stand","wall tv","sideboard","bar cart","bookshelf","floor lamp","bean bag"]],
  ["bedroom","",["queen bed","bunk bed","dresser","nightstand","wardrobe","bench","crib"]],
  ["dining & office","",["dining table","chair","bar stool","desk","desk with hutch","office chair"]],
  ["kitchen, bath & laundry","",["fridge","kitchen island","trash can","bathtub","toilet","vanity","washer/dryer","stacked washer/dryer"]],
  ["doors & windows","",[["door","door"],["window","window"],["opening","opening"]]],
  ["decor","walls & floor",["small art","medium art","large art","wide art","mirror","wall shelf","wall clock","string lights","floor mirror","rug","round rug","runner rug","plant","floor basket","blanket ladder","coat rack","shoe rack"]],
  ["tabletop","on surfaces",["vase","book stack","candles","bowl","picture frame","table lamp","small plant","tray","speaker","mug"]],
  ["desk setup","on desks",["monitor","laptop","keyboard","mouse","desk lamp","desk plant","3d printer"]],
  ["tech & hobby","",["piano","treadmill"]],
  ["pets","",["cat tree","dog bed"]]
];
/* short tile names so labels stay on one line; the full name stays in the tooltip, search and the item itself */
const TSHORT={"chaise sectional":"chaise","desk with hutch":"hutch desk","kitchen island":"island","stacked washer/dryer":"stacked w/d","washer/dryer":"washer"},tName=n=>TSHORT[n]||n;
const tSz=(w,d)=>MET?`${Math.round(w*CM)}×${Math.round(d*CM)} cm`:`${w}×${d} ft`;   // catalog sizes are rounded to the cm: they're starting sizes, you type the real one
const tile=n=>{const ci=CATALOG.findIndex(t=>t.n===n);if(ci>=0){const t=CATALOG[ci];return `<button class="it" data-c="${ci}" data-q="${esc(n)}" title="${esc(n)} · ${TOUCH?"tap":"click, or drag it into a room"}"><i class="pic">${picOf("c"+ci)||icon(t)}</i><b>${esc(tName(n))}</b><span>${tSz(t.w,t.d)}</span></button>`}
  const ai=ART_CAT.findIndex(t=>t.n===n);if(ai>=0){const t=ART_CAT[ai];return `<button class="it" data-art="${ai}" data-q="${esc(n)} ${t.t?"wall decor "+t.t:/mirror/.test(n)?"wall mirror bathroom":"painting picture wall"}" title="${esc(n)} · ${TOUCH?"tap":"click, or drag it into a room"}"><i class="pic">${picOf("a"+ai)||(t.t?wallIcon(t.t):/mirror/.test(n)?mirIcon(t):artIcon(t))}</i><b>${esc(tName(n))}</b><span>${tSz(t.w,t.h)}</span></button>`}return ""};
/* one long list with a row of names on top: tap a name to jump there, and it follows along while you scroll */
const PICS=new Map(),picOf=k=>PICS.has(k)?`<img src="${PICS.get(k)}" alt="" draggable="false">`:"";   // filled by pics.js
const CATN={"dining & office":"dining & office","kitchen, bath & laundry":"kitchen & bath","tech & hobby":"hobby"};
let RECENT=[];try{const l=JSON.parse(localStorage.getItem("apt3d-recent"));if(Array.isArray(l))RECENT=l.filter(n=>typeof n==="string"&&tile(n)).slice(0,6)}catch(e){}
const stTile=x=>`<button class="it st" data-mode="${x[0]}" data-q="${x[1]} structure"><i class="pic">${stIcon(x[0])}</i><b>${x[1]}</b><span>${TOUCH?"tap":"click"} a wall</span></button>`;
const addSec=([g,sub,list])=>`<section data-g="${esc(g)}"><h3>${esc(g)}${sub?`<small>${esc(sub)}</small>`:""}</h3><div class="tiles">${list.map(x=>Array.isArray(x)?stTile(x):tile(x)).join("")}</div></section>`;
function renderAdd(){const L=(RECENT.length?[["recent","",RECENT]]:[]).concat(GROUPS);
  $("items").innerHTML=L.map(addSec).join("")+'<p id="noHit" class="note" hidden></p>';$("cats").innerHTML=L.map(([g],i)=>`<button data-g="${esc(g)}"${i?"":' class="on"'}>${esc(CATN[g]||g)}</button>`).join("")}
function addRecent(n){RECENT=[n,...RECENT.filter(x=>x!==n)].slice(0,6);try{localStorage.setItem("apt3d-recent",JSON.stringify(RECENT))}catch(e){}RECENT.fresh=true}
renderAdd();
let catHold=0;
function catOn(g){const c=$("cats");c.querySelectorAll("button").forEach(b=>{const on=b.dataset.g===g;if(on&&!b.classList.contains("on"))c.scrollTo({left:b.offsetLeft-(c.clientWidth-b.offsetWidth)/2,behavior:CALM?"auto":"smooth"});b.classList.toggle("on",on)})}
$("cats").onclick=e=>{const b=e.target.closest("button");if(!b)return;if($("q").value){$("q").value="";addFind()}
  const s=[...$("items").children].find(x=>x.dataset.g===b.dataset.g);if(!s)return;catHold=performance.now()+700;catOn(b.dataset.g);$("items").scrollTo({top:s.offsetTop,behavior:CALM?"auto":"smooth"})};
$("cats").addEventListener("wheel",e=>{if(e.deltaX||e.shiftKey)return;e.preventDefault();$("cats").scrollLeft+=e.deltaY},{passive:false});
$("items").addEventListener("scroll",()=>{if(performance.now()<catHold)return;const y=$("items").scrollTop+24;let g="";$("items").querySelectorAll("section:not([hidden])").forEach(s=>{if(!g||s.offsetTop<=y)g=s.dataset.g});if(g)catOn(g)},{passive:true});
function addFind(){const q=$("q").value.trim().toLowerCase();let n=0;
  document.querySelectorAll("#items section").forEach(d=>{let any=false;
    d.querySelectorAll(".it").forEach(t=>{const hit=!q||t.dataset.q.includes(q);t.hidden=!hit;any=any||hit});
    d.hidden=!any||!!q&&d.dataset.g==="recent";if(!d.hidden)n++});
  $("cats").hidden=!!q;$("items").classList.toggle("find",!!q);$("noHit").hidden=!!n;$("noHit").textContent=n?"":`nothing called "${$("q").value.trim()}". try bed, table or art`;$("items").scrollTop=0}
$("q").addEventListener("input",addFind);
/* the add panel floats just under the toolbar (which can wrap to two rows), so nothing else moves */
function addTop(){const st=$("stage").getBoundingClientRect(),tb=$("tools").getBoundingClientRect();$("stage").style.setProperty("--addtop",Math.round(tb.bottom-st.top+8)+"px")}
addEventListener("resize",()=>{if(!$("add").hidden)addTop()});
/* pressing a toolbar button hides its tooltip until the pointer leaves it */
["tools","secs","plans","costB","backupB","shareB","feedB"].forEach(id=>$(id).addEventListener("pointerdown",e=>{const b=e.target.closest("[data-tip]");if(!b||b.classList.contains("nt"))return;b.classList.add("nt");b.addEventListener("pointerleave",()=>b.classList.remove("nt"),{once:true})}));
function openAdd(on){if(on){if(RECENT.fresh){renderAdd();addFind()}closeBoxes();addTop();openHist(false)}$("add").hidden=!on;$("stage").classList.toggle("adding",on);$("addB").classList.toggle("on",on);if(on)setTimeout(()=>{if(innerWidth>760&&!TOUCH)$("q").focus()},50)}
$("addB").onclick=()=>{if(VIEW){setView(false);openAdd(true);msg("back to editing · drag things in")}else openAdd($("add").hidden)};$("addX").onclick=()=>openAdd(false);
$("items").addEventListener("click",e=>{const st=e.target.closest(".it.st");if(!st)return;openAdd(false);if(MODE!==st.dataset.mode)setMode(st.dataset.mode)});
/* photo for wall art: crop to the frame's shape, shrink to 512 px, store as a small jpeg */
function pickPhoto(i){const inp=document.createElement("input");inp.type="file";inp.accept="image/*";
  inp.hidden=true;document.body.appendChild(inp);inp.oncancel=()=>inp.remove();   // on the page, not loose: safari can forget a loose one before the photo comes back
  inp.onchange=()=>{const f=inp.files[0];inp.remove();if(!f)return;if(f.size>25e6){msg("that photo is too big (over 25 MB)");return}
    const url=URL.createObjectURL(f),img=new Image();
    img.onload=()=>{URL.revokeObjectURL(url);const a=plan().art[i];if(!a)return;
      const r=a.w/a.h,M=512,cw=r>=1?M:Math.round(M*r),ch=r>=1?Math.round(M/r):M,c=document.createElement("canvas");c.width=cw;c.height=ch;
      let sw=img.width,sh=img.height;if(sw/sh>r)sw=sh*r;else sh=sw/r;
      c.getContext("2d").drawImage(img,(img.width-sw)/2,(img.height-sh)/2,sw,sh,0,0,cw,ch);
      snap();a.img=c.toDataURL("image/jpeg",.82);persist();build();renderCard();msg(`photo added (${Math.round(a.img.length/1024)} KB)`)};
    img.onerror=()=>{URL.revokeObjectURL(url);msg("couldn't read that image")};img.src=url};
  inp.click()}
/* style chips on the furniture card (desk, bed, dresser, plant, shelf) */
function styleRow(o){const fam=famOf(o.n),L=STYLES[fam];if(!L)return "";const cur=styleOf(o,fam),auto=fam==="plant"&&!o.s;
  const ic=k=>(k=STYLE_ICON[fam+":"+k]?fam+":"+k:k,STYLE_ICON[k])?`<svg viewBox="0 0 32 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="${STYLE_ICON[k]}"/></svg>`:"";
  let h=`<h4 class="ch">style</h4><div class="sty">${L.map(s=>`<button data-a="style" data-v="${s.k}" class="${!auto&&cur===s.k?"on":""}" title="${esc(s.n)}">${ic(s.k)}<span>${esc(s.n)}</span></button>`).join("")}</div>`;
  if(fam==="rug"){const cur=o.pat||"border";
    h+=`<h4 class="ch">pattern<b>${esc((RUG_PATS.find(x=>x[0]===cur)||[0,""])[1])}</b></h4><div class="sw">${RUG_PATS.map(([k,nm])=>`<button data-a="rpat" data-v="${k}" class="${k===cur?"on":""}" style="background-image:url(${rugThumb(k,o.c||"#b9a58c")});background-color:#fff" title="${nm}" aria-label="${nm}"></button>`).join("")}</div>`}
  return h}
function bedSizes(o){if(famOf(o.n)!=="bed")return"";const cs=(String(o.n).match(/^(twin|full|queen|king)/i)||[])[1];
  return `<div class="sty sz">${BED_SIZES.map(([k,w,d])=>`<button data-a="bsize" data-v="${k}" class="${(cs||"").toLowerCase()===k?"on":""}"><span>${k}</span><small>${fmtLen(w)} × ${fmtLen(d)}</small></button>`).join("")}</div>`}
/* pillows + throw on couches and beds */
function decorRows(o){const fam=famOf(o.n);if(fam!=="couch"&&!(fam==="bed"&&styleOf(o,"bed")!=="bunk"))return "";
  const dots=(a,cur)=>TEXTILE.map(([nm,hx])=>`<button data-a="${a}" data-v="${hx}" title="${nm}" aria-label="${nm}" class="dot${hx===cur?" on":""}" style="--c:${hx}"></button>`).join(""),
    say=v=>(TEXTILE.find(x=>x[1]===v)||["none"])[0],none=(a,on)=>`<button data-a="${a}" data-v="none" title="none" aria-label="none" class="dot none${on?" on":""}"></button>`,bed=fam==="bed";
  return `<h4 class="ch">pillows<b>${o.pl===0?"none":o.pc?say(o.pc):bed?"just white":"mixed"}</b></h4><div class="dots">${none("pcol",o.pl===0)}<button data-a="pcol" data-v="mix" title="${bed?"just white":"mixed"}" aria-label="${bed?"just white":"mixed"}" class="dot${bed?"":" mix"}${o.pl!==0&&!o.pc?" on":""}"${bed?' style="--c:#fbfaf7"':""}></button>${dots("pcol",o.pl===0?null:o.pc)}</div>
    <h4 class="ch">throw blanket<b>${say(o.th)}</b></h4><div class="dots">${none("thr",!o.th)}${dots("thr",o.th)}</div>`}
const BED_SIZES=[["twin",3.25,6.25],["full",4.5,6.25],["queen",5,6.67],["king",6.33,6.67]];
let sdrag=null;
$("items").addEventListener("pointerdown",e=>{
  const it=e.target.closest(".it");if(!it||e.button!==0||it.dataset.mode)return;
  sdrag={k:+it.dataset.c,art:it.dataset.art!==undefined?+it.dataset.art:null,x:e.clientX,y:e.clientY,i:-1,el:it,id:e.pointerId};
});
function sdMove(e){
  if(!sdrag.sticky&&sdrag.i<0&&Math.hypot(e.clientX-sdrag.x,e.clientY-sdrag.y)<8)return;
  const r=cv.getBoundingClientRect(),ar=$("add").getBoundingClientRect();
  const over=e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top&&e.clientY<=r.bottom&&($("add").hidden||e.clientX>ar.right||e.clientX<ar.left||e.clientY>ar.bottom||e.clientY<ar.top);   // anywhere on the floor that the floating panel doesn't cover
  if(!over)return;
  const fp=floorAt(e);
  if(sdrag.art!==null){
    const hp=hitAt(e)||fp;if(!hp)return;const W=wallNear(hp,2.5);if(!W)return;
    const along=W.o==="h"?hp.x:hp.y,side=pickSide(W.o,W.k,along);
    if(sdrag.i<0){try{sdrag.el.releasePointerCapture(e.pointerId)}catch(_){}
      snap();const t=ART_CAT[sdrag.art],na={n:t.n,w:t.w,h:t.h,y:t.y||5,o:W.o,k:W.k,side,c:along,frame:"black",v:Math.floor(Math.random()*1000),lock:false};if(t.t)na.t=t.t;plan().art.push(na);addRecent(t.n);
      sdrag.i=plan().art.length-1;sel={k:"art",i:sdrag.i};view.className="drag"}
    const a=plan().art[sdrag.i],fresh=!sdrag.built;a.o=W.o;a.k=W.k;a.side=side;placeArt(a,along);if(fresh){sdrag.built=true;build()}else drawAllArt();return;
  }
  if(!fp)return;
  if(sdrag.i<0){
    try{sdrag.el.releasePointerCapture(e.pointerId)}catch(_){}
    snap();const f=clone(CATALOG[sdrag.k]);f.lock=false;plan().furn.push(f);addRecent(f.n);   // a fridge or tub you add yourself starts unlocked; only the starting layout's fixtures come locked
    sdrag.i=plan().furn.length-1;
    snapItem(f,fp.x-f.w/2,fp.y-f.d/2);sel={k:"furn",i:sdrag.i};build();view.className="drag";clrDraw(sdrag.i);
  }else{const f=plan().furn[sdrag.i],x0=f.x,y0=f.y;snapItem(f,fp.x-f.w/2,fp.y-f.d/2);if(f.x!==x0||f.y!==y0){moveObj(sdrag.i);clrDraw(sdrag.i)}}
}
window.addEventListener("pointermove",e=>{if(!sdrag||(!sdrag.sticky&&e.pointerId!==sdrag.id))return;sdMove(e)},{passive:true});
window.addEventListener("pointerup",e=>{
  if(!sdrag||sdrag.sticky||e.pointerId!==sdrag.id)return;const d=sdrag;sdrag=null;view.className="grab";glowFadeOut();
  if(d.art!==null){
    if(d.i>=0){persist();build();renderCard();msg(`${ART_CAT[d.art].t?ART_CAT[d.art].n:"art"} hung · drag it to slide or raise it`);return}
    if(Math.hypot(e.clientX-d.x,e.clientY-d.y)<8)armPlace(d);
    return;
  }
  if(d.i>=0){persist();build();renderCard();msg(`${CATALOG[d.k].n} placed`);return}
  if(Math.hypot(e.clientX-d.x,e.clientY-d.y)<8)armPlace(d);
});
/* a new piece that never got put down: take it out again, and its undo step with it */
function dropNew(s){view.className="grab";if(s.i<0)return;plan()[s.art!==null?"art":"furn"].splice(s.i,1);hist.pop();if(redoBak)redo=redoBak;sel=null;build();renderCard()}
window.addEventListener("pointercancel",()=>{if(sdrag&&!sdrag.sticky){const s=sdrag;sdrag=null;dropNew(s)}if(drag)cancelDrag();if(wallDrag)cancelWall()});   // put a half-dragged piece back, keep the undo list tidy

/* tap a tile = it follows your cursor, click to put it down, esc or right-click to cancel */
let pickCancel=null;
function pickBar(t){$("pickbar").hidden=!t;if(t)$("pickTxt").textContent=t}
$("pickX").onclick=()=>{if(pickCancel)pickCancel()};
function armPlace(d){
  openAdd(false);if(MODE)setMode(MODE);if(pickCancel)pickCancel();
  const art=d.art!==null,name=art?ART_CAT[d.art].n:CATALOG[d.k].n;
  sdrag={k:d.k,art:d.art,x:-1e4,y:-1e4,i:-1,el:d.el,id:-1,sticky:true};view.className="place";
  pickBar(TOUCH?`tap where the ${name} goes${art?" · tap a wall":""}`:`click where the ${name} goes${art?" · point at a wall":""} · esc to cancel`);
  pickCancel=()=>{const s=sdrag;sdrag=null;pickCancel=null;pickBar(null);view.className="grab";if(s)dropNew(s)};
}
cv.addEventListener("pointerdown",e=>{
  if(!sdrag||!sdrag.sticky)return;
  if(e.button!==0)return;   // right/middle drag moves the camera; the piece keeps following the cursor until a left click drops it
  e.stopImmediatePropagation();e.preventDefault();
  sdMove(e);const s=sdrag;
  if(s.i<0){msg(s.art!==null?"point at a wall to hang it":"point at a floor inside the apartment");return}
  sdrag=null;pickCancel=null;pickBar(null);view.className="grab";glowFadeOut();persist();build();renderCard();
  msg(s.art!==null?"hung · drag it to slide or raise it":`${CATALOG[s.k].n} placed · drag to adjust`);
},true);
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&pickCancel){e.stopImmediatePropagation();e.preventDefault();pickCancel()}},true);

/* ---------- the plan as text (export box) ---------- */
const jsText=()=>{$("js").value=JSON.stringify(plan(),null,1)};
$("bkText").addEventListener("toggle",()=>{if($("bkText").open)jsText()});
/* copy, load pasted and open file are wired in start.js, where everything read goes through one checker */

/* ---------- backup file: all plans + home name ---------- */
/* file name: apartment - layout - MM-DD-YYYY.json, e.g. "Single Bedroom Apartment - Current Layout - 12-15-2026.json".
   characters no file system allows are dropped. (.gitignore keeps these out of the repo) */
function backupName(home,layout,d,ext=".json"){const clean=t=>String(t||"").replace(/[\\/:*?"<>|\x00-\x1f]/g," ").replace(/\s+/g," ").trim().replace(/^\.+|\.+$/g,"").slice(0,60).trim(),
  p=n=>String(n).padStart(2,"0"),date=`${p(d.getMonth()+1)}-${p(d.getDate())}-${d.getFullYear()}`;
  return [clean(home)||"apartment",clean(bareName(layout||""))||"",date].filter(Boolean).join(" - ")+ext}
$("saveF").onclick=()=>{try{
  const blob=new Blob([JSON.stringify({app:"apt3d",v:1,home:HOME,plans:P},null,1)],{type:"application/json"}),a=document.createElement("a");
  a.href=URL.createObjectURL(blob);a.download=backupName(HOME,plan().name,new Date());
  document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),4000);msg("backup file saved");afMark()}catch(e){msg("could not save a file here · use copy instead")}};
/* ---------- auto-save to a file you pick. apartment planner has no servers: the browser writes straight into your own file.
   put it in your google drive, onedrive or icloud folder and their sync carries it to your cloud, or on a usb drive, nas or network share.
   only chrome and edge on a computer can keep writing to a file; everywhere else the backup file and a reminder do the job ---------- */
var AF_OK=typeof window.showSaveFilePicker==="function"&&!TOUCH;
var afH=null,afOn=false,afT=null,afAt=0,afBad="";   // var, not let: persist() can run before this line on start
const afDB=(mode,fn)=>new Promise((ok,no)=>{try{const r=indexedDB.open("apt3d-file",1);r.onupgradeneeded=()=>r.result.createObjectStore("h");
  r.onsuccess=()=>{const t=r.result.transaction("h",mode),q=fn(t.objectStore("h"));t.oncomplete=()=>{ok(q&&q.result);r.result.close()};t.onerror=()=>no(t.error)};r.onerror=()=>no(r.error)}catch(e){no(e)}});
function afMark(){try{localStorage.setItem("apt3d-lastbak",String(Date.now()))}catch(e){}afUI()}
const ago=t=>{const s=(Date.now()-t)/1000;return s<10?"just now":s<60?Math.round(s)+"s ago":s<3600?Math.round(s/60)+" min ago":s<86400?Math.round(s/3600)+" h ago":Math.round(s/86400)+" days ago"};
async function afWrite(){clearTimeout(afT);afT=null;if(!afH||!afOn)return;
  try{const w=await afH.createWritable();await w.write(JSON.stringify({app:"apt3d",v:1,home:HOME,plans:P},null,1));await w.close();afAt=Date.now();afBad="";afMark()}
  catch(e){afOn=false;afBad=e&&e.name==="NotAllowedError"?"paused":"couldn't write";msg(`auto-save stopped: couldn't write to ${afH.name}. click it at the top to try again`,8000);afUI()}}
function afSoon(){if(afOn){clearTimeout(afT);afT=setTimeout(afWrite,1200)}}
document.addEventListener("visibilitychange",()=>{if(document.hidden&&afT)afWrite()});
async function afLink(){try{
  const h=await showSaveFilePicker({suggestedName:backupName(HOME,"",new Date(),"").replace(/ - \d\d-\d\d-\d{4}/,"")+" auto-save.json",types:[{description:"apartment planner plans",accept:{"application/json":[".json"]}}]});
  afH=h;afOn=true;await afDB("readwrite",st=>st.put(h,"file"));await afWrite();if(afOn)msg(`auto-saving to ${h.name}. every change goes into that file`)}catch(e){if(e&&e.name!=="AbortError")msg("couldn't link that file")}afUI()}
async function afResume(){if(!afH)return;try{if(await afH.requestPermission({mode:"readwrite"})==="granted"){afOn=true;await afWrite()}}catch(e){}afUI()}
async function afStop(){afOn=false;afH=null;afAsk=false;clearTimeout(afT);try{await afDB("readwrite",st=>st.delete("file"))}catch(e){}afUI();msg("auto-save stopped. your file stays where it is")}
let afAsk=false;
function afUI(){const box=$("afBox"),b=$("afB");if(!box)return;
  let last=0;try{last=+localStorage.getItem("apt3d-lastbak")||0}catch(e){}
  $("bkWhen").textContent="all your plans in one file"+(last?" · last: "+ago(last):"");
  $("bkNote").textContent="no servers here: your plans live in this browser and in files you save."+(AF_OK?"":" auto-save needs chrome or edge on a computer.");
  if(!AF_OK){box.innerHTML="";b.hidden=true;return}
  /* one row with a switch. the explaining part only opens when you turn it on */
  const say=!afH?"saves every change to a file":afOn?`${afAt?ago(afAt)+" · ":""}${esc(afH.name)}`:"paused · tap to resume";
  box.innerHTML=`<button id="afSw" role="switch" aria-checked="${!!afOn}"${afH?"":` aria-expanded="${afAsk}"`}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 11a8 8 0 0 0-14.3-4L4 9M4 4v5h5M4 13a8 8 0 0 0 14.3 4L20 15M20 20v-5h-5"/></svg><span><b>auto-save</b><small${afH&&!afOn?' class="warn"':""}>${say}</small></span><i class="swt"></i></button>`
    +(afH?`<p class="xa"><button id="afL" class="lnk">use another file</button>${afOn?"":'<button id="afS" class="lnk">turn off</button>'}</p>`
      :afAsk?`<div class="xa"><p>pick it once. in your google drive, onedrive or icloud folder it syncs to your own cloud. a usb drive or network folder works too.</p><button id="afL" class="pri">pick a file…</button></div>`:"");
  const on=(id,f)=>{const e=$(id);if(e)e.onclick=f};on("afL",afLink);on("afS",afStop);on("afSw",()=>{if(!afH){afAsk=!afAsk;afUI();$("afSw").focus()}else if(afOn)afStop();else afResume()});
  b.hidden=!afH;if(afH){b.textContent=afOn?(afAt?"auto-saved "+ago(afAt):"auto-saving"):"auto-save paused · resume";b.className="afb"+(afOn?"":" warn");
    b.title=afOn?`every change saves to ${afH.name} (a file you picked)`:`click to keep saving to ${afH.name}`}}
$("afB").onclick=()=>{if(afH&&!afOn)afResume();else $("backupB").onclick()};
setInterval(()=>{if(afH&&afOn&&afAt)afUI()},15000);
(async()=>{if(AF_OK){try{const h=await afDB("readonly",st=>st.get("file"));
    if(h){afH=h;afOn=await h.queryPermission({mode:"readwrite"})==="granted"}}catch(e){}}
  afUI();
  /* no auto-save: a nudge, at most once a week, once you've had plans here a while without a backup */
  try{const now=Date.now(),first=+localStorage.getItem("apt3d-first")||now,last=+localStorage.getItem("apt3d-lastbak")||0,nud=+localStorage.getItem("apt3d-nudge")||0;
    if(!localStorage.getItem("apt3d-first"))localStorage.setItem("apt3d-first",String(now));
    if(!afOn&&now-Math.max(last,first)>14*864e5&&now-nud>7*864e5&&plan().rooms.length){localStorage.setItem("apt3d-nudge",String(now));
      setTimeout(()=>msg(`last backup: ${last?ago(last):"never"}. export → save a backup keeps a copy outside this browser`,7000),4000)}}catch(e){}})();
/* ---------- save picture: a clean png of the 3d view, named like the backups ----------
   drawn once at up to 4k with the same camera. tape lines, door warnings, hover and the selection tint are left out,
   and the page color goes behind it (the 3d canvas itself is see-through) */
function savePhoto(){
  const w=view.clientWidth,h=view.clientHeight;if(!w||!h)return;
  const keepSel=sel,keepHov=hov,vis=[mGroup.visible,clrGroup.visible];
  if(keepHov)setHover(null);if(keepSel){sel=null;build()}
  mGroup.visible=clrGroup.visible=false;
  const gl=renderer.getContext(),maxS=Math.min(gl.getParameter(gl.MAX_RENDERBUFFER_SIZE)||4096,4096);
  const pr=Math.max(1,Math.min(3,3840/Math.max(w,h),maxS/Math.max(w,h)));
  let out=null;
  try{renderer.setPixelRatio(pr);renderer.shadowMap.needsUpdate=true;renderer.render(scene,cam);
    const src=renderer.domElement;out=document.createElement("canvas");out.width=src.width;out.height=src.height;
    const g=out.getContext("2d");g.fillStyle=getComputedStyle(document.body).backgroundColor||"#f3f1ec";g.fillRect(0,0,out.width,out.height);
    if(DARK){g.globalAlpha=DARK;g.fillStyle="#1a202b";g.fillRect(0,0,out.width,out.height);g.globalAlpha=1}g.drawImage(src,0,0)}
  catch(e){out=null}
  renderer.setPixelRatio(lowRes?MOVE_DPR:FULL_DPR);mGroup.visible=vis[0]&&!(VIEW||PREVIEW);clrGroup.visible=vis[1];
  if(keepSel){sel=keepSel;build()}if(keepHov)setHover(keepHov);try{renderer.render(scene,cam)}catch(e){}reqS();   // draw now: resizing cleared the canvas
  if(!out){msg("could not save a picture here");return}
  out.toBlob(b=>{if(!b){msg("could not save a picture here");return}
    const a=document.createElement("a");a.href=URL.createObjectURL(b);a.download=backupName(HOME,plan().name,new Date(),".png");
    document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),4000);msg("picture saved")},"image/png");
}
$("photoB").onclick=savePhoto;
$("openF").onclick=()=>$("fileI").click();

$("backupB").onclick=()=>{closeBoxes("backupBox");$("backupBox").hidden=!$("backupBox").hidden;if(!$("backupBox").hidden&&$("bkText").open)jsText()};
/* ---------- export: printable floor plan. one landscape page, drawn as plain svg, then the browser's own print dialog
   saves it as a pdf (phones too: share → print, or "save as pdf"). nothing to download, no library, nothing leaves the device */
const PR_KEY=50,PR_M=13;   // mm: key column on the right, margin round the plan for the outside wall lengths
/* page layout: whichever of four (landscape or portrait, key beside or under) draws the plan biggest.
   sizes are mm of printable area that fit both letter and a4 after 8mm margins */
function prLayout(){const b=bounds(),W=b.x1-b.x0,H=b.y1-b.y0,p=plan();
  const lines=p.rooms.length+4+p.furn.filter(f=>!isTop(f)&&!isRug(f)&&f.w*f.d<6).length,under=Math.ceil(lines/3)*3.7+10;   // key height when it runs in 3 columns under the plan
  const opts=[];[["landscape",263,194],["portrait",194,263]].forEach(([o,pw,ph])=>{
    [["side",pw-PR_KEY-5,ph-17],["under",pw,ph-17-under]].forEach(([k,aw,ah])=>opts.push({o,k,pw,ph,aw,ah,s:Math.min((aw-2*PR_M)/W,(ah-2*PR_M)/H)}))});
  return opts.sort((a,b)=>b.s-a.s)[0]}
/* the floor plan from above as svg, in feet. words never sit on each other: anything that doesn't fit gets a number, listed in the key */
function planSVG(L=prLayout()){
  const p=plan(),b=bounds(),s=L.s,u=v=>v/s,n=v=>+v.toFixed(3),out=[],keyR=[],keyF=[],placed=[];
  const vx=b.x0-u(PR_M),vy=b.y0-u(PR_M),vw=b.x1-b.x0+u(2*PR_M),vh=b.y1-b.y0+u(2*PR_M);
  const tw=(t,sz,bold)=>String(t).length*sz*(bold?.6:.56);   // close enough for Inter / Helvetica
  const hit=(q,list=placed)=>list.some(z=>q[0]<z[2]&&q[2]>z[0]&&q[1]<z[3]&&q[3]>z[1]);
  const ov=(q,f)=>{const x=Math.max(0,Math.min(q[2],f.x+f.w)-Math.max(q[0],f.x)),y=Math.max(0,Math.min(q[3],f.y+f.d)-Math.max(q[1],f.y));return x*y};
  const T=(x,y,t,sz,o="")=>`<text x="${n(x)}" y="${n(y)}" font-size="${n(sz)}" ${o}>${esc(t)}</text>`;
  const halo=t=>`<g fill="#fff" stroke="#fff" stroke-width="${n(u(.9))}" stroke-linejoin="round">${t}</g>${t}`;
  const FU=p.furn.filter(f=>!isTop(f)),solid=FU.filter(f=>!isRug(f));
  out.push(`<svg xmlns="http://www.w3.org/2000/svg" width="${n(vw*s)}mm" height="${n(vh*s)}mm" viewBox="${n(vx)} ${n(vy)} ${n(vw)} ${n(vh)}" font-family="Inter,Helvetica,Arial,sans-serif" text-anchor="middle" dominant-baseline="central">`);
  p.rooms.forEach(r=>out.push(`<rect x="${n(r.x)}" y="${n(r.y)}" width="${n(r.w)}" height="${n(r.d)}" fill="${esc(r.c||"#ddd")}" fill-opacity=".12"/>`));
  FU.forEach(f=>{const c=corners(f).map(q=>n(q[0])+","+n(q[1])).join(" "),rug=isRug(f);
    out.push(`<polygon points="${c}" fill="${esc(f.c||"#999")}" fill-opacity="${rug?.06:.2}" stroke="#444" stroke-width="${n(u(.22))}"${rug?` stroke-dasharray="${n(u(1))} ${n(u(.7))}"`:""}/>`)});
  WALLS.forEach(w=>out.push((w.o==="h"?`<line x1="${n(w.a)}" y1="${n(w.k)}" x2="${n(w.b)}" y2="${n(w.k)}"`:`<line x1="${n(w.k)}" y1="${n(w.a)}" x2="${n(w.k)}" y2="${n(w.b)}"`)+` stroke="#1d1d1f" stroke-width=".34" stroke-linecap="square"/>`));
  (p.open||[]).forEach(d=>{const a=d.c-d.w/2,z=d.c+d.w/2,x0=d.jn?(midRoom(p,d,a)?.2:-.17):0,x1=d.jn?(midRoom(p,d,z)?.2:-.17):0,Ln=(c,wd)=>out.push((d.o==="h"?`<line x1="${n(a-x0)}" y1="${n(d.k)}" x2="${n(z+x1)}" y2="${n(d.k)}"`:`<line x1="${n(d.k)}" y1="${n(a-x0)}" x2="${n(d.k)}" y2="${n(z+x1)}"`)+` stroke="${c}" stroke-width="${wd}"/>`);
    Ln("#fff",.4);if(d.t==="window"){Ln("#1d1d1f",.03);Ln("#5b8fc4",.14)}});   // doors and openings: a gap in the wall. windows: a thin blue line
  /* room names: biggest room first. try name + size, then smaller, then name alone, anywhere in the room, keeping off furniture.
     a room with no room for words gets a letter, and its name and size go in the key */
  const RL=soloRooms(p).map((r,i)=>({r,i})).sort((a,b)=>b.r.w*b.r.d-a.r.w*a.r.d),wallIn=.17+u(.6);let letter=0;
  RL.forEach(({r})=>{const nm=String(r.n||"room"),sz=r.j?fmtArea(roomArea(p,r)):`${fmtFt(ISZ(r.w))} × ${fmtFt(ISZ(r.d))}`,ix0=r.x+wallIn,iy0=r.y+wallIn,ix1=r.x+r.w-wallIn,iy1=r.y+r.d-wallIn;
    const tries=[[3.2,2.3,1],[2.6,2,1],[3.2,0,1],[2.4,0,1],[2,0,1]];let done=null;
    for(const [bm,sm] of tries){const B=u(bm),S=u(sm),wd=Math.max(tw(nm,B,1),sm?tw(sz,S):0),ht=B*1.2+(sm?S*1.25:0);
      if(wd>ix1-ix0||ht>iy1-iy0)continue;
      let best=null;
      for(let gy=0;gy<=6;gy++)for(let gx=0;gx<=6;gx++){const cx=ix0+wd/2+(ix1-ix0-wd)*gx/6,cy=iy0+ht/2+(iy1-iy0-ht)*gy/6,q=[cx-wd/2,cy-ht/2,cx+wd/2,cy+ht/2];
        if(hit(q))continue;const cover=solid.reduce((a,f)=>a+ov(q,f),0)+FU.filter(isRug).reduce((a,f)=>a+ov(q,f)*.35,0);
        const sc=cover/(wd*ht)*100+Math.hypot(cx-(r.x+r.w/2),cy-(r.y+r.d/2))/Math.max(r.w,r.d)*8;if(!best||sc<best.sc)best={sc,cx,cy,q}}
      if(best&&best.sc<60){done={...best,B,S,ht};break}}
    if(done){const {cx,cy,B,S,ht}=done,top=cy-ht/2;placed.push(done.q);
      let t=T(cx,top+B*.6,nm,B,'font-weight="700"');if(S)t+=T(cx,top+B*1.2+S*.62,sz,S,'fill="#444"');out.push(halo(`<g fill="#111">${t}</g>`));keyR.push({r,mark:""})}
    else{const m=String.fromCharCode(65+letter++),R=u(1.7),cx=r.x+r.w/2,cy=r.y+r.d/2;placed.push([cx-R,cy-R,cx+R,cy+R]);
      out.push(`<rect x="${n(cx-R)}" y="${n(cy-R)}" width="${n(2*R)}" height="${n(2*R)}" rx="${n(R*.35)}" fill="#111"/>`+T(cx,cy,m,u(2.2),'fill="#fff" font-weight="700"'));keyR.push({r,mark:m})}});
  /* furniture names: on the piece, turned with long thin ones. anything too small or crowded gets a number for the key */
  const marks=[];
  FU.slice().sort((a,b)=>b.w*b.d-a.w*a.d).forEach(f=>{const nm=String(f.n||"").trim();if(!nm)return;
    const up=f.d>f.w*1.15,len=up?f.d:f.w,thk=up?f.w:f.d,deg=(f.a||0)+(up?90:0),cx=f.x+f.w/2,rug=isRug(f);
    for(const mm of [2.2,1.9,1.6]){const z=u(mm),tl=tw(nm,z);if(tl>len*.9||z*1.3>thk*.8)continue;
      const cy=rug&&!up&&!f.a?f.y+f.d-z*1.2:f.y+f.d/2,t=Math.abs(Math.sin(deg*Math.PI/180)),c=Math.abs(Math.cos(deg*Math.PI/180)),hw=(tl*c+z*1.2*t)/2,hh=(tl*t+z*1.2*c)/2,q=[cx-hw,cy-hh,cx+hw,cy+hh];
      if(hit(q))continue;placed.push(q);out.push(T(cx,cy,nm,z,`fill="#222"${deg?` transform="rotate(${n(deg)} ${n(cx)} ${n(cy)})"`:""}`));return}
    if(rug)return;   // a rug too small for its name is just a rug
    marks.push(f)});
  // numbers go top to bottom, left to right, so the key reads like the plan
  marks.sort((a,b)=>(a.y+a.d/2)-(b.y+b.d/2)||(a.x+a.w/2)-(b.x+b.w/2)).forEach((f,k)=>{const R=u(1.55),cx=f.x+f.w/2,cy=f.y+f.d/2,no=String(k+1);
    let at=null;for(const [dx,dy] of [[0,0],[0,-1],[1,0],[0,1],[-1,0],[1,-1],[1,1],[-1,1],[-1,-1]]){const x=cx+dx*(f.w/2+R*1.1),y=cy+dy*(f.d/2+R*1.1);if(!hit([x-R,y-R,x+R,y+R])){at=[x,y];break}}
    at=at||[cx,cy];placed.push([at[0]-R,at[1]-R,at[0]+R,at[1]+R]);
    out.push(`<circle cx="${n(at[0])}" cy="${n(at[1])}" r="${n(R)}" fill="#fff" stroke="#111" stroke-width="${n(u(.25))}"/>`+T(at[0],at[1],no,u(no.length>1?1.75:2.05),'fill="#111" font-weight="700"'));
    keyF.push({no,f})});
  /* wall lengths outside the walls, like an architect's drawing: each room along the outside gets a line with ticks and its length, just past its own wall.
     a room's width shows once (top, else bottom), its depth once (left, else right). the whole plan's size runs along the outer row */
  const near=(a,b)=>Math.abs(a-b)<.05,olap=(a0,a1,b0,b1)=>Math.min(a1,b1)-Math.max(a0,b0)>.05,R=p.rooms,dimG=[],tick=u(1.1),dz=u(2.1),row1=u(5),row2=u(10);
  const dim=(o,a,c,k,out1,label)=>{   // o "h": a..c along x at y=k; "v": along y at x=k. out1: which way is outside (-1 up/left, 1 down/right)
    const ln=(x1,y1,x2,y2,w=.18,col="#333")=>dimG.push(`<line x1="${n(x1)}" y1="${n(y1)}" x2="${n(x2)}" y2="${n(y2)}" stroke="${col}" stroke-width="${n(u(w))}"/>`);
    const tl=tw(label,dz);
    if(o==="h"){ln(a,k,c,k);ln(a,k-tick,a,k+tick);ln(c,k-tick,c,k+tick);dimG.push(T((a+c)/2,k+out1*dz*.75,label,dz,'fill="#222"'));}
    else{ln(k,a,k,c);ln(k-tick,a,k+tick,a);ln(k-tick,c,k+tick,c);const x=k+out1*dz*.75,y=(a+c)/2;dimG.push(T(x,y,label,dz,`fill="#222" transform="rotate(-90 ${n(x)} ${n(y)})"`))}
    return tl};
  const wDone=new Set(),dDone=new Set();
  [["top",-1],["bottom",1]].forEach(([side,o])=>{
    R.forEach((r,i)=>{if(r.j||wDone.has(i))return;const e=side==="top"?r.y:r.y+r.d;
      if(R.some((q,j)=>j!==i&&near(side==="top"?q.y+q.d:q.y,e)&&olap(q.x,q.x+q.w,r.x,r.x+r.w)))return;   // something on the other side of that wall
      wDone.add(i);const t=fmtFt(ISZ(r.w));if(tw(t,dz)>r.w+u(4))return;dim("h",r.x+HT,r.x+r.w-HT,e+o*row1,o,t)})});   // inside face to inside face
  [["left",-1],["right",1]].forEach(([side,o])=>{
    R.forEach((r,i)=>{if(r.j||dDone.has(i))return;const e=side==="left"?r.x:r.x+r.w;
      if(R.some((q,j)=>j!==i&&near(side==="left"?q.x+q.w:q.x,e)&&olap(q.y,q.y+q.d,r.y,r.y+r.d)))return;
      dDone.add(i);const t=fmtFt(ISZ(r.d));if(tw(t,dz)>r.d+u(4))return;dim("v",r.y+HT,r.y+r.d-HT,e+o*row1,o,t)})});
  /* an odd shape: every wall of its outline with nothing beyond it, each length once */
  {const seen=new Set();soloRooms(p).filter(r=>r.j).forEach(r=>fpShape(matesOf(p,r)).sort((a,c)=>c.s-a.s).forEach(e=>{const h=e.o==="h",t=fmtFt(fpLenIn(e)),id=r.j+e.o+e.a.toFixed(2)+"_"+e.b.toFixed(2);if(seen.has(id)||tw(t,dz)>e.b-e.a+u(2))return;
    if(R.some(q=>{const lo=h?q.x:q.y,hi=lo+(h?q.w:q.d),k0=h?q.y:q.x,k1=k0+(h?q.d:q.w);return olap(lo,hi,e.a,e.b)&&(e.s>0?k0<e.k-.05:k1>e.k+.05)}))return;
    seen.add(id);dim(e.o,e.a-HT*e.ia,e.b+HT*e.ib,e.k-e.s*row1,-e.s,t)}))}
  dim("h",b.x0-HT,b.x1+HT,b.y0-row2,-1,fmtFt(b.x1-b.x0+2*HT));dim("v",b.y0-HT,b.y1+HT,b.x0-row2,-1,fmtFt(b.y1-b.y0+2*HT));   // T is the text helper in here   // the whole place, outside of the outer walls
  out.push(`<g font-size="${n(dz)}">${dimG.join("")}</g>`);
  // north arrow, only when the plan's direction was set (time of day view)
  if(typeof p.nor==="number"){const ax=vx+vw-u(5),ay=vy+u(8),A=u(3.2);out.push(`<g transform="rotate(${n(-p.nor)} ${n(ax)} ${n(ay)})"><path d="M${n(ax)} ${n(ay-A)}L${n(ax+A*.45)} ${n(ay+A*.6)}L${n(ax)} ${n(ay+A*.25)}L${n(ax-A*.45)} ${n(ay+A*.6)}Z" fill="#111"/>${T(ax,ay-A-u(2),"N",u(2.4),'font-weight="700" fill="#111"')}</g>`)}
  out.push("</svg>");
  return{svg:out.join(""),keyR:keyR.sort((a,b)=>b.r.w*b.r.d-a.r.w*a.r.d),keyF}}
function printPlan(){
  const p=plan(),L=prLayout(),el=$("printSheet"),area=planArea(p),nR=soloRooms(p).length,day=new Date().toLocaleDateString(undefined,{year:"numeric",month:"long",day:"numeric"});
  const {svg,keyR,keyF}=planSVG(L),bu=MET?1/.3048:1,bl=[1,2,5,10,20,25].find(v=>v*bu*L.s>=18)||25;   // scale bar: a round length (ft or m) about 2 cm long or more
  const aNum=sf=>MET?trim0((sf*.09290304).toFixed(1)):Math.round(sf),aU=MET?"m²":"sq ft";
  const rows=keyR.map(({r,mark})=>`<tr><td>${mark?`<i class="km">${mark}</i>`:""}${esc(r.n||"room")}</td><td>${r.j?"odd shape":`${esc(fmtFt(ISZ(r.w)))} × ${esc(fmtFt(ISZ(r.d)))}`}</td><td>${aNum(roomArea(p,r))}</td></tr>`).join("");
  const items=keyF.map(({no,f})=>`<li><i class="kn">${no}</i><span>${esc(f.n)}</span><em>${esc(fmtFt(f.w))} × ${esc(fmtFt(f.d))}</em></li>`).join("");
  el.innerHTML=`<style>@page{size:${L.o};margin:8mm}#printSheet{width:${L.pw}mm;height:${L.ph-1}mm}</style>
    <header><b>${esc(p.name||"floor plan")}</b><span>${nR} room${nR===1?"":"s"} · ${aNum(area)} ${aU} · ${esc(day)}</span></header>
    <div class="pb ${L.k}"><div class="pp">${svg}</div><aside class="key"><h4>rooms</h4><table><thead><tr><th></th><th>size</th><th>${aU}</th></tr></thead><tbody>${rows}</tbody><tfoot><tr><td>total</td><td></td><td>${aNum(area)}</td></tr></tfoot></table>
    ${items?`<h4>pieces</h4><ol>${items}</ol>`:""}<div class="sbar"><i style="width:${(bl*bu*L.s).toFixed(2)}mm"></i><span>${bl} ${MET?"m":"ft"}</span></div><p>sizes are inside, wall to wall. the outer line is the whole place, outside walls included.</p></aside></div>
    <footer>apartmentplanner.org</footer>`;
  const was=document.title;document.title=(p.name||"floor plan")+" floor plan";   // the browser names the pdf after the page title
  const back=()=>{document.title=was;removeEventListener("afterprint",back)};addEventListener("afterprint",back);setTimeout(back,60000);
  $("backupBox").hidden=true;setTimeout(()=>print(),30)}
$("printF").onclick=printPlan;
$("backupX").onclick=()=>$("backupBox").hidden=true;
/* ---------- share ---------- */
$("shareB").onclick=()=>{
  $("shareTxt").textContent=db&&remoteReady?"your plans save to this page by themselves, so anyone you share it with sees your latest layouts.":(window.claude?"right now plans save only on this device. open this page from its claude link to save them for sharing.":"plans save in this browser only. to move a layout to another device, open export, save a file, and open that file there.");
  closeBoxes("shareBox");$("shareBox").hidden=!$("shareBox").hidden;
};
$("shareX").onclick=()=>$("shareBox").hidden=true;

/* ---------- go ---------- */
/* first visit: the start screen builds its own scene. drawing the starter plan first made it flash in, then swap */
const FIRST_START=FRESH&&!location.hash.startsWith("#plan=");
if(FIRST_START)document.body.classList.add("starting");   // hide the toolbar etc. now, not a moment later when the start screen opens
planUI();size();if(!FIRST_START){build();frame(false,true)}renderCard();
if(FIRST_START)setTimeout(()=>{if(!group.children.length){document.body.classList.remove("starting");build();frame(false)}},2000);   // safety net if the start screen never loads
if(location.hash==="#view")setView(true);
const v=new THREE.Vector3();
/* ?fps in the address: a small readout of real frame rate while you move (frames drawn per second, ms between them, pixel ratio, draw calls) */
const FPSM=/[?&]fps\b/.test(location.search)?Object.assign(document.createElement("div"),{id:"fpsm"}):null;
if(FPSM){FPSM.style.cssText="position:absolute;right:8px;bottom:8px;z-index:30;font:12px/1.3 ui-monospace,Menlo,monospace;background:rgba(0,0,0,.7);color:#fff;padding:4px 8px;border-radius:6px;pointer-events:none;white-space:pre";$("stage").appendChild(FPSM)}
let fpsN=0,fpsT0=0,fpsLast=0,fpsSum=0,fpsMax=0;
function fpsTick(now){if(fpsLast&&now-fpsLast<250){const d=now-fpsLast;fpsN++;fpsSum+=d;fpsMax=Math.max(fpsMax,d)}fpsLast=now;
  if(now-fpsT0>1000){FPSM.textContent=fpsN?`${Math.round(1000*fpsN/fpsSum)} fps · avg ${(fpsSum/fpsN).toFixed(1)} ms · worst ${fpsMax.toFixed(0)} ms\n${renderer.getPixelRatio()}x · ${renderer.info.render.calls} draws · ${PHONE?"phone":"desktop"}`:"still (move the camera)";fpsN=0;fpsSum=0;fpsMax=0;fpsT0=now}}
(function loop(){
  requestAnimationFrame(loop);
  if(tween)stepTween(performance.now());
  if(ctl.autoRotate)ctl.autoRotateSpeed=.55*Math.min(100,performance.now()-lastT)/(1000/60);   // the library turns a fixed step per frame, so a 120 hz screen span twice as fast as a phone. now it goes by time
  const camMoved=WALK?stepWalk():dozing()?false:ctl.update(),now=performance.now();
  const moving=(camMoved&&!tween)||drag||sdrag||WH_DRAG,dt=now-lastT;lastT=now;
  /* slow machine? while moving, step resolution down until it keeps up (~25fps+) */
  if(TOUCH){if(moving)tuneRes(dt);else tuneRest()}
  else if(moving&&dt<250){emaDt=emaDt*.9+dt*.1;if(emaDt>40&&MOVE_DPR>.75){MOVE_DPR=Math.max(.75,MOVE_DPR-.25);emaDt=24;if(lowRes){renderer.setPixelRatio(MOVE_DPR);size()}}}
  if(FULL_DPR>MOVE_DPR){
    if(moving){lastMove=now;if(!lowRes){lowRes=true;renderer.setPixelRatio(MOVE_DPR);size()}}
    else if(lowRes&&now-lastMove>220){lowRes=false;renderer.setPixelRatio(FULL_DPR);size()}
  }
  if(hovPend)doHover();
  if(lifts.length&&stepLifts())needs=true;
  if(glides.length||spins.length){stepMotion(now,dt);needs=true;renderer.shadowMap.needsUpdate=true}
  if(clrGroup.children.length&&!(drag&&!drag.open&&!drag.art)&&!(sdrag&&sdrag.i>=0&&sdrag.art===null))clrClear();   // drag over: warnings go away
  if(!(camMoved||needs||tween||fadeT))return;
  needs=false;if(TOUCH)nearPlane();
  if(fadeT){const k=1-(performance.now()-fadeT)/450;
    if(k<=0){fadeT=0;clearG(gGroup)}else gGroup.traverse(o=>{if(o.material)o.material.opacity=(o.material.userData.base||.9)*k})}
  mGroup.visible=!(VIEW||PREVIEW);renderer.render(scene,cam);emptyTrash();drawMini();
  if(FPSM)fpsTick(now);
  const w=view.clientWidth,h=view.clientHeight;   // read once, before any label writes (a read after a write forces layout)
  if(labels.length&&showLabels()){
    /* room tags: biggest room first. a tag that would cover one already placed drops its size line, then hides.
       tags slide in from the screen edge instead of hanging off it, and stay out from under the toolbar */
    const M=6,T=$("tools"),placed=T&&T.offsetWidth?[[T.offsetLeft-4,T.offsetTop-4,T.offsetLeft+T.offsetWidth+4,T.offsetTop+T.offsetHeight+4]]:[];
    for(const l of labels){if(!l.el)continue;v.copy(l.p).project(cam);
      let st=0,x=(v.x+1)/2*w,y=(1-v.y)/2*h;
      if(v.z<=1&&x>=0&&x<=w&&y>=0&&y<=h)for(const m of [1,2]){
        const bw=(m===1?l.W:l.W2)||0,bh=(m===1?l.H:l.H2)||0;if(bw>w-2*M)continue;
        const cx=Math.min(w-M-bw/2,Math.max(M+bw/2,x)),cy=Math.min(h-M-bh/2,Math.max(M+bh/2,y)),b=[cx-bw/2-3,cy-bh/2-3,cx+bw/2+3,cy+bh/2+3];
        if(placed.some(q=>b[0]<q[2]&&b[2]>q[0]&&b[1]<q[3]&&b[3]>q[1]))continue;
        placed.push(b);st=m;x=cx;y=cy;break}
      if(st!==l.st){l.st=st;l.el.classList.toggle("nm",st===2);l.el.style.display=st?"":"none";if(!st)l.tf=""}
      if(!st)continue;
      const tf=`translate(${x.toFixed(1)}px,${y.toFixed(1)}px) translate(-50%,-50%)`;
      if(tf!==l.tf){l.tf=tf;l.el.style.transform=tf}}}   // camera still (dragging furniture etc.): no style writes
  for(const l of CLAB){if(!l.el)continue;v.copy(l.p).project(cam);l.el.style.display=v.z>1?"none":"";l.el.style.transform=`translate(${(v.x+1)/2*w}px,${(1-v.y)/2*h}px) translate(-50%,-50%)`}
  if(MLAB.length){
    MLAB.forEach(l=>{if(l.el&&!l.W){l.W=l.el.offsetWidth;l.H=l.el.offsetHeight}});const put=[];   // sizes read once, before any writes
    for(const l of MLAB){if(!l.el)continue;v.copy(l.p).project(cam);l.el.style.display=v.z>1?"none":"";
      const x=(v.x+1)/2*w,y=(1-v.y)/2*h-l.H*.9,st=l.H+4;let dy=0;   // a label that would sit on another one steps up or down
      for(const k of [0,-1,1,-2,2,-3]){const c=y+k*st;if(!put.some(q=>Math.abs(q[0]-x)<(q[2]+l.W)/2+2&&Math.abs(q[1]-c)<st-1)){dy=k*st;break}}
      if(v.z<=1)put.push([x,y+dy,l.W]);
      l.el.style.transform=`translate(${x}px,${y+dy}px) translate(-50%,-50%)`;
      if(l.L===TM){l.el.classList.add("on");const ml=$("mlist"),my=!ml.hidden&&ml.offsetWidth>w*.7?ml.offsetTop-70:h;$("tmenu").style.transform=`translate(${Math.min(w-120,Math.max(120,(v.x+1)/2*w))}px,${Math.min(my,(1-v.y)/2*h)}px) translate(-50%,14px)`}}}
})();
