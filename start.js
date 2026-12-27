/* ---------- start screen: templates, open file, set up with ai ----------
   first visit (nothing saved) shows it. "+ new plan…" in the plan menu opens it again.
   starting over never deletes: every choice adds new plan(s) next to the old ones. */

const TEMPLATES={
  listing:{label:"1 bed / 1 bath",sub:"a furnished one bedroom",make:()=>fixPlan(clone(LISTING))},
  studio:{label:"studio",sub:"open room + bath + kitchen nook",make:()=>({
    rooms:[
      {n:"bath",x:0,y:0,w:8,d:8,f:"tile",c:"#eceef0"},
      {n:"kitchen",x:8,y:0,w:12,d:8,f:"wood",c:"#b07a52"},
      {n:"living",x:0,y:8,w:20,d:17,f:"wood",c:"#b07a52"}
    ],
    furn:[],art:[],ov:4,
    open:[
      {t:"door",o:"h",k:0,c:14,w:3,s:1,hg:-1,n:"front door"},
      {t:"door",o:"h",k:8,c:4,w:2.5,s:-1,hg:1,n:"bath door"},
      {t:"opening",o:"h",k:8,c:14,w:12,nowall:true,n:"kitchen to living (no wall)"}
    ]})},
  blank:{label:"blank room",sub:"one 12 × 12 ft room, set your own size",make:()=>({
    rooms:[{n:"room",x:0,y:0,w:12,d:12,f:"wood",c:"#b07a52"}],
    furn:[],art:[],ov:4,
    open:[{t:"door",o:"h",k:0,c:6,w:3,s:1,hg:-1,n:"front door"}]})}
};

/* templates are written as inside sizes: give the walls their thickness when one is made */
Object.values(TEMPLATES).forEach(t=>{const mk=t.make;t.make=()=>expandPlan(mk())});

/* ---------- import: one checker for files, pasted text and ai answers ---------- */
const num=(v,lo,hi,def)=>{v=parseFloat(v);return Number.isFinite(v)?Math.min(hi,Math.max(lo,v)):def};
const str=(v,def)=>String(v==null||v===""?def:v).slice(0,40);
const hex=v=>/^#[0-9a-f]{6}$/i.test(v||"")?v:null;
function cleanPlan(p){
  if(!p||typeof p!=="object"||!Array.isArray(p.rooms))return null;
  const rooms=p.rooms.filter(r=>r&&typeof r==="object").slice(0,60).map(r=>{
    const o={n:str(r.n||r.name,"room"),x:num(r.x,-200,200,0),y:num(r.y,-200,200,0),w:num(r.w||r.width,.3,200,10),d:num(r.d||r.depth,.3,200,10)};if(typeof r.j==="string"&&/^j[a-z0-9]{1,7}$/.test(r.j))o.j=r.j;   // j: boxes of one joined room
    const f=String(r.f||r.floor||"");if(FLOORS.includes(f))o.f=f;
    const c=hex(r.c);if(c)o.c=c;const wc=hex(r.wc);if(wc)o.wc=wc;if(r.aw&&typeof r.aw==="object"){const aw={};["N","E","S","W"].forEach(k=>{const v=hex(r.aw[k]);if(v)aw[k]=v});if(Object.keys(aw).length)o.aw=aw}if(r.lock!=null)o.lock=!!r.lock;if(r.u==="ft"||r.u==="in")o.u=r.u;
    return o});
  if(!rooms.length)return null;
  const furn=(Array.isArray(p.furn)?p.furn:[]).filter(f=>f&&typeof f==="object").slice(0,300).map(f=>{
    const o={n:str(f.n||f.name,"item"),x:num(f.x,-200,200,0),y:num(f.y,-200,200,0),w:num(f.w||f.width,.1,60,2),d:num(f.d||f.depth,.1,60,2),h:num(f.h||f.height,.02,12,2.5),c:hex(f.c)||"#8a8f96"};
    ["b","u"].forEach(k=>{if(typeof f[k]==="string")o[k]=f[k].slice(0,4)});if(typeof f.s==="string"&&/^[a-z0-9]{1,16}$/.test(f.s))o.s=f.s;
    if(f.e!=null)o.e=num(f.e,0,12,0);if(f.lock!=null)o.lock=!!f.lock;
    if(RUG_PATS.some(p=>p[0]===f.pat))o.pat=f.pat;const pc=hex(f.pc),th=hex(f.th);if(pc)o.pc=pc;if(th)o.th=th;if(f.pl===0)o.pl=0;if(/^[NESW]$/.test(f.ob))o.ob=f.ob;
    if(typeof f.a==="number"&&isFinite(f.a)){const t=Math.round(num(f.a,-45,45,0)*10)/10;if(t)o.a=t}
    return o});
  const open=(Array.isArray(p.open)?p.open:[]).filter(d=>d&&/^(door|window|opening)$/.test(d.t)&&/^(h|v)$/.test(d.o)).slice(0,80).map(d=>{
    const o={t:d.t,o:d.o,k:num(d.k,-200,200,0),c:num(d.c,-200,200,0),w:num(d.w,.5,40,3),n:str(d.n,d.t)};
    if(d.t==="door"){o.s=d.s<0?-1:1;o.hg=d.hg<0?-1:1;if(d.pair)o.pair=true}
    if(d.nowall||d.t==="opening")o.nowall=!!(d.nowall||/no wall/.test(o.n));
    if(d.lock!=null)o.lock=!!d.lock;if(d.jn&&o.nowall)o.jn=1;
    const cu=hex(d.cu);if(cu&&d.t==="window"){o.cu=cu;if(d.cc)o.cc=true}
    return o});
  const FR=FRAMES.map(f=>f[0]);
  const art=(Array.isArray(p.art)?p.art:[]).filter(a=>a&&typeof a==="object"&&/^(h|v)$/.test(a.o)).slice(0,80).map(a=>{
    const o={n:str(a.n,"art"),o:a.o,k:num(a.k,-200,200,0),c:num(a.c,-200,200,0),w:num(a.w,.2,20,2),h:num(a.h,.2,20,2),y:num(a.y,0,20,5),side:a.side<0?-1:1,frame:FR.includes(a.frame)?a.frame:FR[0]};
    if(a.v!=null)o.v=num(a.v,0,1e6,0);if(a.lock!=null)o.lock=!!a.lock;if(a.nomat===true)o.nomat=true;if(typeof a.mt==="number"&&isFinite(a.mt))o.mt=num(a.mt,1/24,5,.25);
    if(/^(shelf|clock|lights)$/.test(a.t))o.t=a.t;const col=hex(a.col);if(col)o.col=col;
    if(typeof a.img==="string"&&a.img.length<4e5&&/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(a.img))o.img=a.img;
    return o});
  const out={name:str(p.name,"Plan"),rooms,furn,open,art,ov:4,ch:num(p.ch,6,20,8)};if(p.iw)out.iw=1;{const n=Math.round(num(p.nor,0,359,0)/45)*45%360;if(n)out.nor=n}
  const pt=q=>{const o={x:num(q.x,-200,200,0),y:num(q.y,-200,200,0)};if(q.h!=null&&isFinite(q.h))o.h=num(q.h,0,30,0);if(q.snap)o.snap=true;return o};
  const face=w=>w&&typeof w==="object"&&(w.o==="h"||w.o==="v")&&(w.s===1||w.s===-1)?{o:w.o,k:num(w.k,-200,200,0),s:w.s}:null;   // wall tape: which wall face it lies on
  const tape=(Array.isArray(p.tape)?p.tape:[]).filter(L=>L&&L.a&&L.b&&typeof L.a==="object"&&typeof L.b==="object").slice(0,100).map(L=>{
    const o={a:pt(L.a),b:pt(L.b)};if(/^[rbg]$/.test(L.c))o.c=L.c;if(L.laser)o.laser=true;const w=face(L.w);if(w)o.w=w;if(typeof L.n==="string"&&L.n.trim())o.n=L.n.trim().slice(0,40);if(L.off)o.off=1;if(Number.isInteger(L.k)&&L.k>0&&L.k<1e6)o.k=L.k;return o}).filter(L=>Math.hypot(L.a.x-L.b.x,L.a.y-L.b.y,(L.a.h||0)-(L.b.h||0))>.05);
  if(tape.length)out.tape=tape;   // pinned tape lines
  return out;
}
/* accepts: a backup file {plans:{...}}, a plan list [..], or one plan {rooms:[..]}. returns clean plans.
   max: how much text to take. backup files hold wall-art photos, so they may be much bigger than a pasted answer */
const FILE_MAX=3e7;
function readPlans(text,max=1e6){
  text=String(text||"").trim();if(text.length>max)throw new Error(`too big (over ${Math.round(max/1e6)} MB)`);
  let v;try{v=JSON.parse(text)}catch(_){v=digJson(text)}   // plain json (a file, a share link) is read as it is, so no name in it gets changed
  const list=Array.isArray(v)?v:v&&v.plans&&typeof v.plans==="object"?Object.values(v.plans):[v];
  const out=list.map(cleanPlan).filter(Boolean);
  if(!out.length)throw new Error("no rooms found");
  return out;
}
/* json somewhere inside an ai's answer */
function digJson(text){
  /* the ai writes a short check list, then a code block: use the block that has rooms in it */
  const blocks=[...text.matchAll(/```[a-z]*\s*([\s\S]*?)```/gi)].map(m=>m[1]);
  const blk=blocks.find(b=>/"rooms"|"plans"/.test(b))||blocks.find(b=>/[{[]/.test(b));
  if(blk)text=blk.trim();else text=text.replace(/^```[a-z]*\s*/i,"").replace(/```\s*$/,"");
  const s=text.indexOf("{"),a=text.indexOf("[");
  if(s<0&&a<0)throw new Error("no json found");
  const st=Math.min(...[s,a].filter(i=>i>=0)),en=Math.max(text.lastIndexOf("}"),text.lastIndexOf("]"));
  return JSON.parse(text.slice(st,en+1).replace(/,\s*([}\]])/g,"$1"));
}
/* adds plans as new copies. on a fresh first visit it swaps out the untouched starter plan. */
function addPlans(list){
  if(PREVIEW){PREVIEW=null;cam.clearViewOffset();cam.updateProjectionMatrix();if(WH_SAVE!=null){$("wh").value=WH_SAVE;WH_SAVE=null}}
  if(FRESH){P={};FRESH=false}
  let first=null;
  list.forEach((p,i)=>{const id="p"+Date.now().toString(36)+i;P[id]=fixPlan(Object.assign(p,{name:bareName(p.name)}));first=first||id});
  cur=first;tidyPlans();sel=null;hist=[];redo=[];   // no "(file)" tags; a plan you already have isn't added twice
  planUI();persist();persistLocal();build();frame(false);renderCard();
  return list.length;
}

/* ---------- ai prompt the visitor copies into their own ai ---------- */
const AI_PROMPT=`You are turning an apartment floor plan into JSON for a 3D planner. The walls must be accurate to the inch, so work slowly and check your numbers.

ONLY THE FLOOR PLAN
- Draw only rooms (walls), doors, and open gaps between rooms.
- NO furniture, NO appliances, NO cabinets or counters, NO fixtures (tub, toilet, sink), NO windows, NO decor. I add those myself.
- Only this one unit and one floor. Skip the building hallway, stairs, elevator, parking and anything outside the unit. A private balcony or patio counts as a room.
- If the picture shows more than one floor or unit, do the one I name. If I name none, do the first one and say which in your check list.

UNITS AND COORDINATES
- Feet, as numbers with up to 2 decimals. Turn inches into decimals: 1″=.08 2″=.17 3″=.25 4″=.33 5″=.42 6″=.5 7″=.58 8″=.67 9″=.75 10″=.83 11″=.92. Example: 11'7" = 11.58.
- Metric sizes (like 3.53 m or 353 cm): feet = meters × 3.28084, with 4 decimals. Example: 3.53 m = 11.5814. Don't round them to inches.
- Origin (0,0) is the TOP-LEFT corner of the whole unit. x grows to the RIGHT, y grows DOWN.
- Keep the picture's orientation: top of the picture = small y. Do not rotate or mirror it.

ROOMS
- Each room is a rectangle: { "n": name, "x": left edge, "y": top edge, "w": width (left to right), "d": depth (top to bottom), "f": floor }
- Every walled space is a room: bedrooms, bathrooms, kitchen, living, dining, hallways, closets, walk-in closets, pantry, laundry, entry, balcony.
- An L-shaped or odd room: split it into 2+ rectangles with the same name plus " 2", and join them with a "nowall" opening along their whole shared edge.
- Rooms must NEVER overlap. Neighbor rooms must touch EXACTLY: if the bedroom's right edge is x = 11.58, the room next to it starts at x = 11.58.
- Ignore wall thickness: rooms touch with no gap, and the planner adds the walls itself. Use the sizes printed on the plan as they are (they are inside sizes, wall to wall).
- "f" is one of: ${FLOORS.join(", ")}. Typical: bath/laundry = tile, kitchen/entry = vinyl or wood, bedrooms = carpet.

READING SIZES (where most mistakes happen)
- A label like 11'7" x 13'2" is usually width x depth as drawn (left-right first). Check it against the drawing: the bigger number must go with the longer side you see. If it doesn't, swap them.
- Use every printed size exactly. Never round a printed size to a "nice" number.
- Rooms with no printed size (halls, closets, small baths): work them out from their neighbors so every row and column of rooms adds up.
- If the plan shows the unit's overall outside size, every full row and column must add up to it.
- No printed sizes: use the sizes I give. If I give one (example: "living room is 12 ft wide"), scale the WHOLE plan from it. With none at all, scale from a normal interior door = 2.67 ft (32″) wide, and say so in your check list.
- A hand sketch: trust the numbers written on it over how it looks. Only photos of rooms: use them to see which rooms connect and where the doors are, and my numbers for sizes.

DOORS AND OPEN GAPS ("open" list)
- { "t": "door", "o": "h" or "v", "k": wall position, "c": center of the door along the wall, "w": door width, "n": name }
- "o": "h" = the door sits in a HORIZONTAL wall (a wall running left-right). Then k = that wall's y, and c = the door's center x.
- "o": "v" = the door sits in a VERTICAL wall (a wall running top-bottom). Then k = that wall's x, and c = the door's center y.
- k MUST equal an edge of a room exactly (a room's y, y+d, x or x+w).
- The whole door must fit on that wall: c - w/2 and c + w/2 stay inside the wall. Place c where the picture shows the door, not just the middle of the wall.
- Door widths: use what is drawn. Normal interior door 2.5 to 2.83 (30″ to 34″). Front door 3. Closets 2 to 6 (double or sliding doors = one wide door).
- Where two rooms connect with NO wall (open kitchen, archway, hall opening), use { "t": "opening", "o": ..., "k": ..., "c": ..., "w": gap width, "nowall": true, "n": "kitchen to living (no wall)" }. If the whole shared wall is open, w = the full length of that shared wall.
- Every room needs at least one door or opening. The front door goes on an outside wall.

HOW TO WORK
1. List every room with its printed size (or "none").
2. Place the rooms row by row, left to right, top to bottom, adding up x and y as you go.
3. Work out the rooms with no size from their neighbors.
4. Place every door and opening.

CHECK BEFORE YOU ANSWER (fix anything that fails, then check again)
1. Each room's w and d match its printed size, the right way round.
2. No two rooms overlap, and every shared wall lines up exactly.
3. Each full row and column adds up (to the outside size, if shown).
4. Every door's k is a real room edge, and the whole door fits on that wall.
5. Every room has a door or opening, and the front door is on an outside wall.
6. The total area is close to the listing's square feet (if shown).

ANSWER FORMAT
1. A short check list: one line per room, "name: printed size -> w x d", then one line for any guess you made. Nothing else.
2. Then the JSON inside ONE code block marked json (start it with \`\`\`json and end it with \`\`\`), so I can copy it with the code block's copy button. No comments inside the JSON, no trailing commas.

EXAMPLE answer (a small 1 bed):
living: 14' x 12' -> 14 x 12
kitchen: 8'6" x 12' -> 8.5 x 12
bedroom: 11'7" x 11' -> 11.58 x 11
bath: none -> 10.92 x 6 (fills the row to 22.5)
closet: none -> 10.92 x 5
guesses: none
\`\`\`json
{
  "name": "my place",
  "rooms": [
    { "n": "living", "x": 0, "y": 0, "w": 14, "d": 12, "f": "wood" },
    { "n": "kitchen", "x": 14, "y": 0, "w": 8.5, "d": 12, "f": "vinyl" },
    { "n": "bedroom", "x": 0, "y": 12, "w": 11.58, "d": 11, "f": "carpet" },
    { "n": "bath", "x": 11.58, "y": 12, "w": 10.92, "d": 6, "f": "tile" },
    { "n": "closet", "x": 11.58, "y": 18, "w": 10.92, "d": 5, "f": "carpet" }
  ],
  "open": [
    { "t": "door", "o": "h", "k": 0, "c": 7, "w": 3, "n": "front door" },
    { "t": "opening", "o": "v", "k": 14, "c": 6, "w": 12, "nowall": true, "n": "living to kitchen (no wall)" },
    { "t": "door", "o": "h", "k": 12, "c": 6, "w": 2.67, "n": "bedroom door" },
    { "t": "door", "o": "h", "k": 12, "c": 17, "w": 2.5, "n": "bath door" },
    { "t": "door", "o": "v", "k": 11.58, "c": 20.5, "w": 2.5, "n": "closet door" }
  ]
}
\`\`\`

MY APARTMENT
[attach a screenshot of the floor plan (or a photo of a hand sketch with sizes written on it), and add any measurements you know]`;

/* ---------- auto-fix for ai layouts: snap small gaps, move to 0,0, put doors on real walls ---------- */
function fixLayout(p){
  const R=p.rooms,fixed=[],q=v=>MET?Math.round(v*CM)/CM:Math.round(v*12)/12;   // to the inch, or the cm in metric
  R.forEach(r=>{r.x=q(r.x);r.y=q(r.y);r.w=Math.max(1,q(r.w));r.d=Math.max(1,q(r.d))});
  // line up edges that are almost touching: group nearby edge values, move every member onto one shared line
  const snap=axis=>{const a=axis?"y":"x",z=axis?"d":"w",E=[];
    R.forEach(r=>{E.push({r,lo:true,v:r[a]},{r,lo:false,v:r[a]+r[z]})});
    E.sort((p,q)=>p.v-q.v);
    const groups=[];E.forEach(e=>{const g=groups[groups.length-1];if(g&&e.v-g[0].v<.6)g.push(e);else groups.push([e])});
    groups.forEach(g=>{if(g.length<2)return;
      const cnt=new Map();g.forEach(e=>cnt.set(e.v,(cnt.get(e.v)||0)+1));          // most common value wins, ties go to the middle
      const vals=[...cnt.keys()].sort((p,q)=>cnt.get(q)-cnt.get(p)||p-q),best=cnt.get(vals[0]),top=vals.filter(v=>cnt.get(v)===best),line=top[Math.floor((top.length-1)/2)];
      g.forEach(e=>{if(e.v===line)return;const r=e.r,hi=r[a]+r[z];
        if(e.lo){if(hi-line>=1){r[a]=line;r[z]=hi-line;fixed.push(r.n)}}else{if(line-r[a]>=1){r[z]=line-r[a];fixed.push(r.n)}}})})};
  snap(0);snap(1);
  // top-left corner at 0,0
  const mx=Math.min(...R.map(r=>r.x)),my=Math.min(...R.map(r=>r.y));
  R.forEach(r=>{r.x-=mx;r.y-=my});p.open.forEach(d=>{if(d.o==="h"){d.k-=my;d.c-=mx}else{d.k-=mx;d.c-=my}});
  // doors: snap onto the nearest wall, keep inside it, drop if no wall is close
  const walls=[];R.forEach(r=>{walls.push({o:"h",k:r.y,a:r.x,b:r.x+r.w},{o:"h",k:r.y+r.d,a:r.x,b:r.x+r.w},{o:"v",k:r.x,a:r.y,b:r.y+r.d},{o:"v",k:r.x+r.w,a:r.y,b:r.y+r.d})});
  let dropped=0;
  p.open=p.open.filter(d=>{
    let best=null,bd=1.01;
    walls.forEach(w=>{if(w.o!==d.o)return;const dk=Math.abs(w.k-d.k),dc=d.c<w.a?w.a-d.c:d.c>w.b?d.c-w.b:0,t=dk+dc;if(t<bd){bd=t;best=w}});
    if(!best){dropped++;return false}
    d.k=best.k;d.w=Math.min(d.w,best.b-best.a);d.c=Math.min(best.b-d.w/2,Math.max(best.a+d.w/2,d.c));return true});
  return {fixed:[...new Set(fixed)].length,dropped};
}

/* ---------- mini floor plan: rooms + doors as a small svg ---------- */
function planSvg(p){
  const R=p.rooms||[];if(!R.length)return"";
  const x0=Math.min(...R.map(r=>r.x)),y0=Math.min(...R.map(r=>r.y)),x1=Math.max(...R.map(r=>r.x+r.w)),y1=Math.max(...R.map(r=>r.y+r.d));
  const W=120,H=84,pad=4,s=Math.min((W-2*pad)/(x1-x0),(H-2*pad)/(y1-y0)),ox=(W-(x1-x0)*s)/2,oy=(H-(y1-y0)*s)/2;
  const X=v=>(ox+(v-x0)*s).toFixed(1),Y=v=>(oy+(v-y0)*s).toFixed(1),L=v=>(v*s).toFixed(1);
  const rooms=R.map(r=>`<rect x="${X(r.x)}" y="${Y(r.y)}" width="${L(r.w)}" height="${L(r.d)}" fill="${hex(r.c)||"#d8d2c8"}"/>`).join("");
  const walls=R.map(r=>`<rect x="${X(r.x)}" y="${Y(r.y)}" width="${L(r.w)}" height="${L(r.d)}"/>`).join("");
  const doors=(p.open||[]).filter(d=>d.t!=="window").map(d=>d.o==="h"
    ?`<line x1="${X(d.c-d.w/2)}" y1="${Y(d.k)}" x2="${X(d.c+d.w/2)}" y2="${Y(d.k)}"/>`
    :`<line x1="${X(d.k)}" y1="${Y(d.c-d.w/2)}" x2="${X(d.k)}" y2="${Y(d.c+d.w/2)}"/>`).join("");
  return `<svg class="mini" viewBox="0 0 ${W} ${H}" aria-hidden="true"><g opacity=".85">${rooms}</g><g class="w">${walls}</g><g class="d">${doors}</g></svg>`;
}
const ICON={
  tpl:`<path d="M3.5 3.5h17v17h-17z"/><path d="M3.5 11h7v9.5M10.5 3.5V8M14 11h6.5M14 11v3"/>`,
  file:`<path d="M4 7.5V18a1.5 1.5 0 0 0 1.5 1.5h13A1.5 1.5 0 0 0 20 18V9.5A1.5 1.5 0 0 0 18.5 8H12l-2-2.5H5.5A1.5 1.5 0 0 0 4 7Z"/><path d="M12 11v5.5M9.5 14l2.5 2.5 2.5-2.5"/>`,
  ai:`<path d="M12 3.5l1.9 5.1 5.1 1.9-5.1 1.9L12 17.5l-1.9-5.1-5.1-1.9 5.1-1.9z"/><path d="M18.5 15.5l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z"/>`,
  home:`<path d="M4 10.5L12 4l8 6.5V19a1 1 0 0 1-1 1h-4.5v-5.5h-5V20H5a1 1 0 0 1-1-1z"/>`
};
const ico=k=>`<span class="sti" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${ICON[k]}</svg></span>`;

/* ---------- copy to clipboard: modern way first, old way as fallback (works on http too) ---------- */
async function copyText(t){
  try{if(navigator.clipboard&&window.isSecureContext){await navigator.clipboard.writeText(t);return true}}catch(_){}
  try{const ta=document.createElement("textarea");ta.value=t;ta.setAttribute("readonly","");ta.style.cssText="position:fixed;top:0;left:0;opacity:0";
    document.body.appendChild(ta);ta.select();const ok=document.execCommand("copy");ta.remove();return ok}catch(_){return false}
}
/* button says "copied ✓" for 2 seconds, so you can see it worked */
function flash(btn,ok){if(!btn)return;clearTimeout(btn._ft);btn._lbl=btn._lbl||btn.textContent;
  btn.textContent=ok?"copied ✓":"couldn't copy";btn.classList.toggle("ok",ok);btn._ft=setTimeout(()=>{btn.textContent=btn._lbl;btn.classList.remove("ok")},2000)}

/* start card pictures for "build walls with ai" and "open a saved plan": drawn like the template card's mini plan */
const PIC_AI=`<svg class="mini" viewBox="0 0 120 84" aria-hidden="true">
  <g opacity=".85"><rect x="14" y="12" width="40" height="60" fill="#b07a52"/><rect x="54" y="12" width="30" height="32" fill="#d9cfc0"/></g>
  <g class="w"><rect x="14" y="12" width="40" height="60"/><rect x="54" y="12" width="30" height="32"/></g>
  <rect x="54" y="44" width="30" height="28" fill="none" stroke="currentColor" stroke-width="1.6" stroke-dasharray="3.5 3"/>
  <path fill="currentColor" d="M101 14l2.6 6.9 6.9 2.6-6.9 2.6-2.6 6.9-2.6-6.9-6.9-2.6 6.9-2.6zM96.5 46l1.5 3.9 3.9 1.5-3.9 1.5-1.5 3.9-1.5-3.9-3.9-1.5 3.9-1.5z"/></svg>`;
const PIC_DRAW=`<svg class="mini" viewBox="0 0 120 84" aria-hidden="true">
  <path d="M10 6v72M30 6v72M50 6v72M70 6v72M90 6v72M110 6v72M4 12h112M4 32h112M4 52h112M4 72h112" stroke="currentColor" stroke-width=".7" opacity=".3" fill="none"/>
  <rect x="30" y="12" width="40" height="40" fill="#b07a52" opacity=".85"/><rect class="w" x="30" y="12" width="40" height="40"/>
  <path d="M70 32h20v40H50V52" fill="none" stroke="currentColor" stroke-width="2.4" stroke-dasharray="4 3"/>
  <circle cx="90" cy="72" r="3.6" fill="currentColor"/><circle cx="90" cy="32" r="3.6" fill="currentColor"/><path d="M92 74l4.5 11 2-4.5 4.5-2z" fill="currentColor" stroke="var(--panel)" stroke-width="1"/></svg>`;
const PIC_FILE=`<svg class="mini" viewBox="0 0 120 84" aria-hidden="true">
  <path d="M36 8h30l14 14v52a2 2 0 0 1-2 2H36a2 2 0 0 1-2-2V10a2 2 0 0 1 2-2z" style="fill:var(--panel)"/>
  <g opacity=".85"><rect x="41" y="30" width="20" height="20" fill="#b07a52"/><rect x="61" y="30" width="13" height="20" fill="#d9cfc0"/><rect x="41" y="50" width="33" height="17" fill="#d8d2c8"/></g>
  <g class="w"><rect x="41" y="30" width="20" height="20"/><rect x="61" y="30" width="13" height="20"/><rect x="41" y="50" width="33" height="17"/>
    <path d="M36 8h30l14 14v52a2 2 0 0 1-2 2H36a2 2 0 0 1-2-2V10a2 2 0 0 1 2-2z"/><path d="M66 8v12a2 2 0 0 0 2 2h12"/></g>
  <circle cx="84" cy="66" r="11" fill="currentColor"/>
  <path d="M84 71.5v-11M79.5 65l4.5-4.5 4.5 4.5" fill="none" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" style="stroke:var(--panel)"/></svg>`;
/* ---------- ui ---------- */
const startEl=document.createElement("div");
startEl.id="start";startEl.hidden=true;
startEl.innerHTML=`
<div class="sc" role="dialog" aria-modal="true" aria-labelledby="stT">
  <button id="stX" class="stx" aria-label="close">×</button>
  <div id="stHome" class="stp">
    <h1 id="stT" class="sthook">plan your place in 3d.</h1>
    <p class="stsub">free. no sign up. right in your browser.</p>
    <div class="stcards">
      <button class="stcard main" data-go="tpl"><span class="stpic">${planSvg(TEMPLATES.listing.make())}</span><b>start from a template</b><span>1-bed, studio, or blank. reshape it after.</span></button>
      <button class="stcard" data-go="draw"><span class="stpic">${PIC_DRAW}</span><b>set up your own place</b><span>trace a picture, pick a shape or draw it. four short steps.</span></button>
      <button class="stcard" data-go="ai"><span class="stpic">${PIC_AI}</span><b>build walls with ai</b><span>ai makes a rough draft. you fix it after.</span></button>
      <button class="stcard" data-go="file"><span class="stpic">${PIC_FILE}</span><b>open a saved plan</b><span>load a backup file you saved before.</span></button>
    </div>
    <p class="stf">your plans stay on your device · <a href="https://github.com/grpchatdstryr/apartmentplanner" target="_blank" rel="noopener">code on github</a> · <a href="mailto:feedback@apartmentplanner.org?subject=apartment%20planner%20feedback">send feedback</a> · <a class="by" href="https://nathanpatrick.net" target="_blank" rel="noopener">made by nathan patrick</a></p>
  </div>
  <div class="stnote" aria-hidden="true">don't let your place <br>look like this.
    <svg viewBox="0 0 120 90" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M95 4C100 40 70 60 30 82"/><path d="M44 83.5 30 82 36 69.5"/></svg></div>
  <div id="stTpl" class="stp" hidden>
    <div class="sth"><button class="stb" data-go="home" aria-label="back">←</button><div><h2>pick a template</h2><p class="note">a starting shape. drag walls and change sizes after.</p></div></div>
    <div class="stg">${Object.entries(TEMPLATES).map(([k,t])=>{const p=t.make();const a=p.rooms.reduce((n,r)=>n+ISZ(r.w)*ISZ(r.d),0);
      return `<button class="stc tp" data-tpl="${k}"><span class="stm">${planSvg(p)}</span><b>${esc(t.label)}</b><span>${esc(t.sub)}</span><em>${fmtArea(a)} · ${p.rooms.length} room${p.rooms.length>1?"s":""}</em></button>`}).join("")}</div>
  </div>
  <div id="stAi" class="stp" hidden>
    <div class="sth"><button class="stb" data-go="home" aria-label="back">←</button><div><h2>set up with ai</h2><p class="note">your ai draws the walls and doors. you add the furniture.</p></div></div>
    <ol class="sts">
      <li><i>1</i><div><b>copy the prompt</b><span>paste it into chatgpt, claude, or any ai you use.</span><button id="stCopy" class="pri">copy prompt</button></div></li>
      <li><i>2</i><div><b>add your floor plan</b><span>a screenshot of the listing works best. one real measurement keeps the scale right, like "living room is 12 ft wide".</span><span class="tip"><b>no floor plan?</b> grab a tape measure, sketch the rooms on paper with the sizes written on, and send a photo of that. ai reads a sketch with numbers much better than room photos.</span></div></li>
      <li><i>3</i><div><b>paste the answer and build</b><span>the ai answers in a code block: hit its <b>copy</b> button, paste it below, then build. the draft opens in the floor plan editor, where you fix what the ai got wrong.</span></div></li>
    </ol>
    <textarea id="stAns" spellcheck="false" placeholder='paste the code block the ai gave you (it starts with \`\`\`json or {)'></textarea>
    <div class="row"><button id="stBuild" class="pri">build my walls</button><button data-go="draw">draw it myself instead</button></div>
    <p id="stErr" class="note err" hidden></p>
  </div>
</div>`;
document.getElementById("stage").appendChild(startEl);

const pane=id=>{["stHome","stTpl","stAi"].forEach(p=>$(p).hidden=p!==id);startEl.querySelector(".sc").classList.toggle("bare",id==="stHome");
  try{sessionStorage.setItem("apt3d-pane",id)}catch(_){}};   // phones often reload the tab while you're off in the ai app: come back to the same step
/* how to copy by hand, in words that fit the device */
const COPYK=TOUCH?"press and hold the text, then copy":/mac|iphone|ipad/i.test(navigator.platform||navigator.userAgent)?"press cmd+c":"press ctrl+c";

/* ---------- the joke, live: a sad waiting room slowly turning behind the start screen ---------- */
const WAITING={name:"waiting room",ov:4,art:[],
  rooms:[{n:"waiting room",x:0,y:0,w:16,d:13,f:"carpet",c:"#cbc6bd"}],
  open:[{t:"door",o:"h",k:0,c:4,w:3,s:1,hg:-1,n:"door"},{t:"window",o:"v",k:16,c:6.5,w:4,n:"window"}],
  furn:[{n:"couch",x:.4,y:3.5,w:3,d:7,h:2.8,c:"#8e9399"},{n:"tv",x:14.1,y:4.5,w:1.5,d:5,h:2.6,c:"#26272b"},   // tv on the floor. no stand. classic.
        {n:"rug",x:6.6,y:5.8,w:2,d:1.4,h:.05,c:"#b9a58c"},                     // a rug that's way too small
        {n:"plant",s:"succulent",x:7.3,y:9.2,w:.7,d:.7,h:.7,c:"#6d9a6a"},       // one sad succulent
        {n:"chair",x:14.2,y:11.1,w:1.6,d:1.7,h:3,c:"#7d6550",b:"E"}]};      // the lonely chair, in time-out facing the corner
let WH_SAVE=null;
function showWaiting(){if(PREVIEW)return;PREVIEW=fixPlan(clone(WAITING));sel=null;document.body.classList.add("starting");WH_SAVE=$("wh").value;$("wh").value=3;   // low walls so you can see in
  build();frame(false);ctl.autoRotate=true;ctl.autoRotateSpeed=.55;offsetScene()}
/* push the scene to the right half so the hook text sits on empty floor */
function offsetScene(){const r=cv.getBoundingClientRect(),W=r.width,H=r.height;
  if(PREVIEW&&W>760)cam.setViewOffset(W,H,-W*.2,-H*.07,W,H);
  else if(PREVIEW&&H>W){const k=.78;cam.setViewOffset(W,H,W*(1-k)/2,H*.5-H*k*.27,W*k,H*k)}   // tall phone: zoom in a little and lift the room into the top third, above the choices
  else cam.clearViewOffset();cam.updateProjectionMatrix();req()}
addEventListener("resize",()=>{if(PREVIEW)setTimeout(offsetScene,50)});
function hideWaiting(){document.body.classList.remove("starting");if(!PREVIEW&&!ctl.autoRotate)return;
  const was=PREVIEW;PREVIEW=null;ctl.autoRotate=false;ctl.autoRotateSpeed=.7;touchTip(2600);if(WH_SAVE!=null){$("wh").value=WH_SAVE;WH_SAVE=null}cam.clearViewOffset();cam.updateProjectionMatrix();if(was){build();renderCard()}frame(false)}   // frame() = the camera flies to the real plan
new MutationObserver(()=>{if(startEl.hidden){hideWaiting();try{sessionStorage.removeItem("apt3d-pane")}catch(_){}}}).observe(startEl,{attributes:true,attributeFilter:["hidden"]});
/* the start screen is see-through, so close every panel and box first or they show behind it */
function closeAll(){if(SUN)sunOn(false);if(VIEW)setView(false);if(WALK)exitWalk();if(MODE)setMode(MODE);if(pickCancel)pickCancel();openAdd(false);openHelp(false);
  ["shareBox","backupBox","costBox","fixBox"].forEach(id=>{const el=$(id);if(el)el.hidden=true});openHist(false);if(FP.on)fpClose(true);sel=null;renderCard()}
function openStart(){closeAll();showWaiting();let back=null;try{back=sessionStorage.getItem("apt3d-pane")}catch(_){}pane(back==="stAi"?"stAi":"stHome");$("stErr").hidden=true;$("stX").hidden=FRESH;startEl.hidden=false;
  const b=startEl.querySelector(".stcard");if(b&&!TOUCH)b.focus()}
function closeStart(){if(FRESH)return;startEl.hidden=true;if(P[cur]&&!P[cur].rooms.length)setTimeout(()=>fpOpen(),30)}
function done(n,how){startEl.hidden=true;msg(`${how} — ${n} plan${n>1?"s":""} added to the plan menu`)}

startEl.addEventListener("click",async e=>{
  const go=e.target.closest("[data-go]"),tp=e.target.closest("[data-tpl]");if(go&&go.tagName==="A")e.preventDefault();
  if(tp){const t=TEMPLATES[tp.dataset.tpl];done(addPlans([Object.assign({name:t.label[0].toUpperCase()+t.label.slice(1)},t.make())]),"started from "+t.label);return}
  if(!go)return;
  const g=go.dataset.go;
  if(g==="home")pane("stHome");
  else if(g==="tpl")pane("stTpl");
  else if(g==="ai")pane("stAi");
  else if(g==="draw")fpFresh();
  else if(g==="file")$("fileI").click();
});
$("stX").onclick=closeStart;
startEl.addEventListener("keydown",e=>{if(e.key==="Escape")closeStart()});
$("stCopy").onclick=async e=>{const b=e.currentTarget,ok=await copyText(AI_PROMPT);flash(b,ok);
  if(ok)msg("prompt copied — paste it into your ai");
  else{$("stAns").value=AI_PROMPT;$("stAns").select();msg(COPYK+" to copy, then clear the box")}};
$("stBuild").onclick=()=>{
  try{let note={fixed:0,dropped:0};
    const list=readPlans($("stAns").value).map(p=>{Object.assign(p,{furn:[],art:[],open:p.open.filter(d=>d.t!=="window")});
      const r=fixLayout(p);note.fixed+=r.fixed;note.dropped+=r.dropped;if(!p.iw)expandPlan(p);fpAdopt(p);return p});
    const n=fpDraft(list);$("stAns").value="";
    msg(`draft built${note.fixed?` · lined up ${note.fixed} room${note.fixed>1?"s":""}`:""}${note.dropped?` · removed ${note.dropped} door${note.dropped>1?"s":""} not on a wall`:""} · click a wall that's off and type its size`,5000)}
  catch(err){$("stErr").textContent="that didn't load: "+(err.message||"not valid json")+". ask the ai for json only, then paste again.";$("stErr").hidden=false}
};


/* plan menu: "+ new plan…" at the top opens the start screen */
const _planUI=planUI;
planUI=function(){_planUI();$("plan").insertAdjacentHTML("afterbegin",`<option value="__new">+ new plan…</option>`);$("plan").value=cur};
$("plan").onchange=e=>{
  if(e.target.value==="__new"){e.target.value=cur;openStart();return}
  cur=e.target.value;sel=null;hist=[];redo=[];persistLocal();build();frame(false);renderCard()};

/* the apartment name rides along in backups and share links. it's taken only when yours is still the default
   (or you have no plans yet), so opening a friend's link never renames your apartment */
const homeOf=txt=>{try{return String(JSON.parse(txt).home||"")}catch(_){return ""}};
function takeHome(h){h=String(h||"").trim().slice(0,40);if(!h||h===HOME||!(FRESH||isDefHome(HOME)))return false;
  HOME=h;try{localStorage.setItem("apt3d-home",HOME)}catch(e){}if(db&&remoteReady)db.doc("meta/home").set({name:HOME}).catch(()=>{});showHome();return true}

/* open file: goes through the same checker, adds copies */
$("fileI").onchange=async e=>{const f=e.target.files[0];e.target.value="";if(!f)return;
  try{if(f.size>FILE_MAX){msg("that file is too big (over 30 MB)");return}const txt=await f.text(),list=readPlans(txt,FILE_MAX);takeHome(homeOf(txt));done(addPlans(list),"file opened")}catch(_){msg("that file did not load")}};

/* export → copy: same helper */
$("copy").onclick=async e=>{const b=e.currentTarget,ok=await copyText($("js").value);flash(b,ok);if(ok)msg("copied");else{$("js").select();msg(COPYK+" to copy")}};

/* export → load pasted: also takes a whole backup file now (uses its first plan) */
$("loadJ").onclick=()=>{try{const p=readPlans($("js").value,FILE_MAX)[0];snap();P[cur]=fixPlan(Object.assign(p,{name:plan().name}));sel=null;persist();build();renderCard();msg("loaded")}catch(e){msg("that text did not load")}};

/* ---------- share link: the whole plan packed into the link, no server ----------
   plan → json → deflate (lossless, like zip) → base64url → after the #.
   the part after # never goes to the server. opening the link adds the plan as a new copy. */
const b64u={enc:b=>{let s="";const u=new Uint8Array(b);for(let i=0;i<u.length;i+=32768)s+=String.fromCharCode.apply(null,u.subarray(i,i+32768));return btoa(s).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")},
  dec:s=>{s=s.replace(/-/g,"+").replace(/_/g,"/");const b=atob(s+"===".slice((s.length+3)%4)),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return u}};
const pipe=async(bytes,stream)=>new Uint8Array(await new Response(new Blob([bytes]).stream().pipeThrough(stream)).arrayBuffer());
async function packPlan(p){
  const o=clone(p);delete o.id;delete o.t;o.home=HOME;(o.art||[]).forEach(a=>delete a.img);
  const z=await pipe(new TextEncoder().encode(JSON.stringify(o)),new CompressionStream("deflate-raw"));
  return "1."+b64u.enc(z);                       // "1." = format version, so old links keep working later
}
async function unpackPlan(code){
  const m=/^1\.([A-Za-z0-9_-]+)$/.exec(code);if(!m)throw new Error("not a plan link");
  const z=b64u.dec(m[1]);if(z.length>4e5)throw new Error("too big");
  /* count while it unpacks and stop early: a small link made on purpose could unpack to hundreds of MB and freeze the tab */
  const rd=new Blob([z]).stream().pipeThrough(new DecompressionStream("deflate-raw")).getReader(),parts=[];let n=0;
  for(;;){const r=await rd.read();if(r.done)break;n+=r.value.length;if(n>2e6){rd.cancel().catch(()=>{});throw new Error("too big")}parts.push(r.value)}
  return new Blob(parts).text();
}
const shareURL=code=>location.origin+location.pathname+"#plan="+code;
async function openFromHash(){
  const h=location.hash.match(/^#plan=(.+)$/);if(!h)return false;
  history.replaceState(null,"",location.pathname+location.search);   // so a reload doesn't add it twice
  try{const txt=await unpackPlan(decodeURIComponent(h[1]));let home="";try{home=String(JSON.parse(txt).home||"").trim().slice(0,40)}catch(_){}
    const list=readPlans(txt,2e6),pn=list[0].name;
    takeHome(home);addPlans(list);startEl.hidden=true;
    msg(`opened "${pn}"${home?` from "${home}"`:""} — your own copy, changes won't affect theirs`);return true}
  catch(e){msg("that share link didn't open — it may be cut off. ask for a fresh link or the backup file.");return false}
}
addEventListener("hashchange",openFromHash);

if(!window.claude){
  /* on the real website the share box becomes "copy a link" (inside claude it keeps claude's own sharing) */
  $("shareBox").innerHTML=`<h3>share this plan</h3>
    <p style="margin:0">the link holds a full copy of <b id="shName"></b>. whoever opens it gets their own copy to change. yours stays the same.</p>
    <div class="row shl"><input id="shLink" readonly aria-label="share link"><button id="shCopy" class="pri">copy link</button><button id="shSend" hidden>send…</button></div>
    <p class="note" id="shInfo" style="margin:0"></p>
    <p class="note" style="margin:0">it's a snapshot: move something later and send a fresh link.</p>
    <div class="row shbk"><button id="shBk">backup file or pdf…</button><button id="shareX">done</button></div>`;
  $("shareX").onclick=()=>$("shareBox").hidden=true;
  $("shBk").onclick=()=>{$("shareBox").hidden=true;$("backupB").onclick()};   // phones: export folds into share (one button up top)
  const copy=async auto=>{const ok=await copyText($("shLink").value);if(auto===true&&!ok)return;   // the copy-on-open can be blocked (iphone): stay quiet, the button still works
    flash($("shCopy"),ok);if(ok)msg("link copied — paste it anywhere");else{$("shLink").select();msg(COPYK+" to copy")}};
  $("shCopy").onclick=()=>copy();
  /* phones: the system share sheet (messages, whatsapp, mail…) */
  $("shSend").onclick=()=>{const url=$("shLink").value;if(!/^https?:/.test(url))return;navigator.share({title:plan().name,url}).catch(()=>{})};
  $("shareB").onclick=async()=>{
    if(!$("shareBox").hidden){$("shareBox").hidden=true;return}
    $("backupBox").hidden=true;$("shName").textContent=plan().name;$("shLink").value="making link…";$("shareBox").hidden=false;
    try{const code=await packPlan(plan()),url=shareURL(code);$("shLink").value=url;
      $("shSend").hidden=!(navigator.share&&TOUCH);
      const ph=(plan().art||[]).some(a=>a.img);
      $("shInfo").textContent=`${url.length.toLocaleString()} characters · `+(ph?"photos stay out of links (too big) — send the backup file to share them":"nothing left out")+(url.length>8000?" · long link: if an app cuts it off, send the backup file":"");
      copy(true)}
    catch(e){$("shLink").value="";$("shInfo").textContent="this browser can't make share links. use backup → save file instead."}
  };
}

/* ---------- #19 a floating icon follows the cursor when you drag a tile out of the add drawer ---------- */
addEventListener("pointermove",e=>{const s=sdrag;let g=$("ighost");
  if(s&&!s.sticky&&s.i<0&&s.el&&Math.hypot(e.clientX-s.x,e.clientY-s.y)>=8){
    if(!g){g=document.createElement("div");g.id="ighost";const sv=s.el.querySelector("svg");g.innerHTML=sv?sv.outerHTML:"";document.body.appendChild(g)}
    g.style.transform=`translate(${e.clientX}px,${e.clientY}px)`}
  else if(g)g.remove()});
["pointerup","pointercancel"].forEach(t=>addEventListener(t,()=>{const g=$("ighost");if(g)g.remove()},true));

/* ---------- #20 mouse controls: a small button with a hover card ---------- */
const mh=document.createElement("div");mh.id="mouseHelp";mh.tabIndex=0;mh.setAttribute("aria-label","mouse controls");
mh.innerHTML=`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><rect x="6" y="3" width="12" height="18" rx="6"/><path d="M12 7v3"/></svg>
<div class="mhc"><b>mouse</b><div><kbd>left drag</kbd> turn the view</div><div><kbd>right drag</kbd> slide the view</div><div><kbd>scroll</kbd> zoom</div><div><kbd>click</kbd> pick something · <kbd>drag</kbd> move it</div><div><kbd>shift</kbd> + drag furniture = whole feet</div><div><kbd>shift</kbd> + tape = straight line</div></div>`;
document.getElementById("stage").appendChild(mh);

/* ---------- #21 orientation: compass needle + height bar beside the mini map ---------- */
const og=document.createElement("div");og.id="orient";og.setAttribute("aria-hidden","true");
og.innerHTML=`<div class="cmp"><svg viewBox="-20 -20 40 40"><circle r="18" class="rim"/><g id="needle"><path d="M0-14 4 0H-4Z" class="n"/><path d="M0 14 4 0H-4Z" class="s"/></g><text id="nlab" y="-6" text-anchor="middle">N</text></svg></div>
<div class="hb2"><svg viewBox="0 0 24 24" class="top" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 6l5-2 6 2 5-2v14l-5 2-6-2-5 2z"/></svg><div class="rail"><i id="hdot"></i></div><svg viewBox="0 0 24 24" class="bot" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="5" r="2.5"/><path d="M12 8v7m-4-4h8m-6 10 2-6 2 6"/></svg></div>`;
document.getElementById("mapdock").prepend(og);   // same dock as the mini map: shows, hides and moves with it
{const d=new THREE.Vector3(),ogOff=matchMedia("(max-width:700px)");let last="";
 (function tick(){requestAnimationFrame(tick);
  if(ogOff.matches||og.offsetParent===null)return;   // hidden (phones, mini map off): skip the per-frame work
  cam.getWorldDirection(d);const head=Math.atan2(d.x,-d.z)+((plan().nor||0)*Math.PI/180),tilt=Math.asin(Math.max(-1,Math.min(1,-d.y)));
  const key=head.toFixed(3)+tilt.toFixed(3);if(key===last)return;last=key;
  $("needle").setAttribute("transform",`rotate(${(-head*180/Math.PI).toFixed(1)})`);
  const nx=Math.sin(-head)*-10.5,ny=Math.cos(-head)*-10.5;$("nlab").setAttribute("x",(-nx).toFixed(1));$("nlab").setAttribute("y",(ny+3.5).toFixed(1));
  $("hdot").style.top=`${(100-Math.max(0,Math.min(1,tilt/(Math.PI/2)))*100).toFixed(1)}%`})()}

/* no browser autofill or spelling suggestions in the app's text boxes: old searches from other sites were showing up under
   the add panel search. boxes made later (the item card) get the same when they're first focused */
{const noAuto=el=>{if(el.dataset.na||/^(range|checkbox|radio|file|color)$/.test(el.type))return;el.dataset.na=1;
   el.setAttribute("autocomplete","off");el.setAttribute("autocorrect","off");el.setAttribute("autocapitalize","off");el.spellcheck=false;
   if(!el.name)el.name="apt-"+(el.id||el.dataset.f||el.dataset.d||"field")};   // a name of our own, so the browser has no saved history for it
 document.querySelectorAll("input,textarea").forEach(noAuto);
 addEventListener("focusin",e=>{const t=e.target;if(t&&t.matches&&t.matches("input,textarea"))noAuto(t)},true)}
planUI();
if(!location.hash.startsWith("#plan=")){if(FRESH)openStart()}else openFromHash();
if(startEl.hidden){touchTip(2600);try{sessionStorage.removeItem("apt3d-pane")}catch(_){}}   // no start screen (returning visit, share link): still show the finger tip once

/* ---------- rough cost per room (top bar) ----------
   ballpark new prices for a mid-range US store, before tax and delivery. made-up precision would mislead,
   so numbers are round and the panel says so. built-ins that come with an apartment are not counted.
   "find" is a plain web search for the item and its size: no store deals, no affiliate links. */
const PRICE=[["chaise sectional",1600],["desk with hutch",450],["stacked washer",0],["washer",0],["fridge",0],["bathtub",0],["toilet",0],["vanity",0],["kitchen island",0],["counter top",0],["stove",0],["sink",0],
  ["king bed",1400],["queen bed",1100],["full bed",850],["twin bed",550],["bunk bed",900],["crib",300],["sectional",1600],["loveseat",750],["couch",1100],["sofa",1100],
  ["armchair",400],["bean bag",150],["coffee table",200],["tv stand",250],["dining table",450],["bar stool",90],["office chair",300],["desk chair",150],["chair",90],
  ["floor mirror",150],["desk lamp",40],["desk plant",25],["desk",250],["dresser",450],["nightstand",120],["small bookshelf",80],["bookshelf",150],["piano",800],
  ["3d printer",900],["small plant",25],["plant",60],["monitor",250],["laptop",1000],["keyboard",80],["mouse",40],["floor lamp",80],["table lamp",50],["side table",80],["ottoman",120],
  ["sideboard",450],["wardrobe",400],["bench",150],["trash can",40],["coat rack",60],["cat tree",120],["dog bed",70],["treadmill",900],["wall tv",500],["tv",500],
  ["bar cart",150],["shoe rack",50],["vase",30],["book stack",40],["candle",25],["bowl",25],["picture frame",25],["tray",30],["speaker",100],["mug",12],
  ["floor basket",50],["blanket ladder",60]];
const isRugN=n=>/\brug\b/i.test(n);
function priceOf(f){const n=String(f.n||"").toLowerCase();
  if(isRugN(n))return Math.max(40,Math.round(f.w*f.d*4/10)*10);          // about $4 a square foot
  const hit=PRICE.find(p=>n.includes(p[0]));return hit?hit[1]:null}       // null = not priced (custom name)
/* what the piece looks like, in shopping words: its color by name (the app's own swatch names, else the nearest one),
   the style picked on its card, and a rug's pattern. "walnut wood", "padded style", "geometric pattern" */
const hexRGB=h=>[1,3,5].map(i=>parseInt(String(h).slice(i,i+2),16));
function colorName(h,fam,mine){if(!/^#[0-9a-f]{6}$/i.test(h||""))return"";h=h.toLowerCase();
  const own=(FPAL[fam]||[]).find(p=>p[1].toLowerCase()===h);if(own){if(mine)mine.own=1;return own[0]}
  const all=[...Object.values(FPAL).flat(),...PAINT],c=hexRGB(h);let best="",bd=1e9;
  all.forEach(p=>{const q=hexRGB(p[1]),d=(c[0]-q[0])**2+(c[1]-q[1])**2+(c[2]-q[2])**2;if(d<bd){bd=d;best=p[0]}});return best}
const STYLE_SHOP={upholstered:"upholstered",rect:"rectangular",six:"6-drawer",tall:"tall",low:"low",writing:"writing",lshape:"L-shaped"};
function looksOf(f){const n=String(f.n||"").toLowerCase(),fam=palOf(f),out=[];
  const rug=isRugN(n),m={},col=colorName(f.c,fam,m);   // "fabric" / "wood" only when the color came from that family's own swatches
  if(col)out.push(rug||!m.own?col:fam==="fabric"?col+" fabric":fam==="wood"?(/wood|oak|walnut|espresso/.test(col)?col+" wood":col+" finish"):col);
  const sf=famOf(n);if(sf&&STYLES[sf]){const k=styleOf(f,sf),st=STYLES[sf].find(x=>x.k===k);
    if(st&&!n.includes(st.n)&&!(sf==="couch"&&k==="sofa"))out.push(rug?(STYLE_SHOP[k]||st.n):(STYLE_SHOP[k]||st.n)+" style")}
  if(isRugN(n)){const p=RUG_PATS.find(x=>x[0]===(f.pat||"border"));if(p)out.push(p[1]+" pattern"+(f.pc?" in "+colorName(f.pc,"decor"):""))}
  return out.join(", ")}
const ART_PRICE=a=>a.t==="shelf"?40:a.t==="clock"?30:a.t==="lights"?25:40;
const inch=v=>Math.round(v*12);
const cmR=v=>Math.round(v*CM),sizeIn=f=>MET?`${cmR(f.w)}×${cmR(f.d)}${cmR(f.h||0)>=1?`×${cmR(f.h)}`:""} cm`:`${inch(f.w)}×${inch(f.d)}${inch(f.h||0)>=1?`×${inch(f.h)}`:""} in`;   // a rug has no height worth naming
const usd=v=>"$"+Math.round(v).toLocaleString("en-US");
function costRooms(){const p=plan(),R=p.rooms.map((r,i)=>({n:r.n,ri:i,list:new Map(),tot:0,unk:0})),rest={n:"not in a room",list:new Map(),tot:0,unk:0};
  const add=(i,key,label,size,pr,lk)=>{const g=i<0?rest:R[i],e=g.list.get(key)||{label,size,pr,lk:lk||"",cnt:0};e.cnt++;g.list.set(key,e);if(pr==null)g.unk++;else g.tot+=pr};
  const ri=(x,y)=>{const q=p.rooms.find(q=>inRoom(q,x,y));return q?p.rooms.indexOf(leadOf(p,q)):-1};   // a joined room is one room
  (p.furn||[]).forEach(f=>{const pr=priceOf(f);if(pr===0)return;const label=bareName(f.n).toLowerCase(),size=sizeIn(f),lk=looksOf(f);
    add(ri(f.x+f.w/2,f.y+f.d/2),label+"|"+size+"|"+lk+"|"+pr,label,size,pr,lk)});
  (p.art||[]).forEach(a=>{const h=a.o==="h",sd=a.side||1,i=h?ri(a.c,a.k+sd*.3):ri(a.k+sd*.3,a.c),lab=a.t?(a.t==="lights"?"string lights":a.t):"framed art",
      lk=a.t?"":(a.frame||"")+" frame";
    add(i,"art|"+lab+"|"+lk,lab,a.t?"":MET?`${cmR(a.w)}×${cmR(a.h)} cm`:`${inch(a.w)}×${inch(a.h)} in`,ART_PRICE(a),lk)});
  return [...R,rest].filter(g=>g.list.size)}
function costTag(){const t=$("costT");if(!t)return;const tot=costRooms().reduce((s,g)=>s+g.tot,0);t.textContent=tot?"~"+usd(tot):"cost"}
function renderCost(){const G=costRooms(),tot=G.reduce((s,g)=>s+g.tot,0),unk=G.reduce((s,g)=>s+g.unk,0);
  const q=s=>"https://www.google.com/search?tbm=shop&q="+encodeURIComponent(s);
  $("costL").innerHTML=(G.length?`<p class="ctot">about <b>${usd(tot)}</b> for everything${unk?` · ${unk} piece${unk>1?"s":""} with a name I don't know, not counted`:""}</p>`:`<p class="note">add some furniture and its cost shows here.</p>`)+
    G.map(g=>`<details${G.length<4?" open":""}><summary><span>${esc(g.n)}</span><b>${g.tot?"~"+usd(g.tot):"—"}</b></summary>`+
      [...g.list.values()].map(e=>`<div class="ci"><span>${esc(e.label)}${e.cnt>1?` ×${e.cnt}`:""}${e.size||e.lk?` <i>${[e.lk,e.size].filter(Boolean).join(" · ")}</i>`:""}</span><b>${e.pr==null?"?":"~"+usd(e.pr*e.cnt)}</b><a href="${q([e.lk.replace(/ style|, /g," "),e.label,e.size.replace(/×/g," x ")].filter(Boolean).join(" "))}" target="_blank" rel="noopener noreferrer">find</a></div>`).join("")+`</details>`).join("");
  costTag()}
/* a prompt for any chat ai: the sizes are exact, so it can look for pieces that actually fit */
/* only what the app knows about each piece: name, exact size, color, style, rug pattern, its room (and that room's size), and the
   app's own rough price. no budget, taste or "renter friendly" words: the app has no setting for those */
function shopPrompt(){const G=costRooms(),IN=insideOf(plan()).rooms;
  const room=g=>g.ri!=null&&plan().rooms[g.ri]&&plan().rooms[g.ri].j?`${g.n} (${fmtArea(roomArea(plan(),plan().rooms[g.ri]))}, not a plain rectangle)`:g.ri!=null&&IN[g.ri]?`${g.n} (room is ${fmtFt(IN[g.ri].w)} × ${fmtFt(IN[g.ri].d)})`:g.n;
  return `Help me shop for the furniture in my apartment plan. Each line is one piece: its size (width × depth × height, ${MET?"cm":"inches"}), then the color and style I picked, then the app's rough price guess for one.

- The size matters most: stay within about ${MET?"2 cm":"1 inch"}, never bigger.
- Match the color and style as closely as you can, and say when a pick only comes close.
- For each piece, give 2 real products you are confident are sold now: name, store, price, and a link to the product page.
- If you can't check current prices or links, say so and give search terms instead. Don't make up products or links.

`+G.map(g=>`${room(g)}:\n`+[...g.list.values()].map(e=>`- ${e.label}${e.cnt>1?` (×${e.cnt})`:""}${e.size?`, ${e.size}`:""}${e.lk?`, ${e.lk}`:""}${e.pr!=null?`, ~${usd(e.pr)}${e.cnt>1?" each":""}`:""}`).join("\n")).join("\n\n")}
function oneBox(id){["shareBox","backupBox","costBox","fixBox"].forEach(b=>{const el=$(b);if(el&&b!==id)el.hidden=true})}
$("costB").onclick=()=>{const on=$("costBox").hidden;oneBox("costBox");$("costBox").hidden=!on;if(on)renderCost()};
$("costX").onclick=()=>$("costBox").hidden=true;
/* copy, and if the browser won't, show the text selected so it can be copied by hand */
async function copyOr(btn,txt,box,okMsg){const ok=await copyText(txt);flash(btn,ok);const ta=$(box);ta.hidden=ok;
  if(ok){msg(okMsg)}else{ta.value=txt;ta.focus();ta.select();msg(COPYK+" to copy")}}
$("costAI").onclick=e=>copyOr(e.currentTarget,shopPrompt(),"costP","shopping prompt copied · paste it into claude or chatgpt");
const _build=build;build=function(){_build.apply(this,arguments);costTag();if(!$("costBox").hidden)renderCost()};

/* ---------- walls look wrong? ask any chat ai, paste the answer back ----------
   walls, doors and windows only. the plan goes out in the same inside-size format the start screen's
   "build walls with ai" uses (rooms touching, no wall thickness), so the ai sees the sizes you typed.
   the answer comes back through the same checker (readPlans) and lining-up (fixLayout), and undo brings the old walls back.
   nothing is sent anywhere: copy, paste. */
/* the inside-size layout of a plan: undoes expandPlan (each room T smaller, slid back by T per room before it) */
function insideOf(p){const e=1e-3,r4=v=>+v.toFixed(4),R=p.rooms;
  if(!p.iw)return {rooms:R.map(r=>({...r})),open:(p.open||[]).map(d=>({...d}))};
  const sh=R.map(r=>({x:T*R.filter(q=>q.x+q.w<=r.x+e&&q.y<r.y+r.d/2&&q.y+q.d>r.y+r.d/2).length,
                      y:T*R.filter(q=>q.y+q.d<=r.y+e&&q.x<r.x+r.w/2&&q.x+q.w>r.x+r.w/2).length}));
  const at=(x,y)=>R.findIndex(r=>x>=r.x-e&&x<=r.x+r.w+e&&y>=r.y-e&&y<=r.y+r.d+e);
  const back=(i,ax,v)=>{const r=R[i],lo=r[ax],hi=lo+(ax==="x"?r.w:r.d),s=sh[i][ax];return Math.abs(v-lo)<e?lo-s:Math.abs(v-hi)<e?hi-s-T:null};
  const open=(p.open||[]).map(d0=>{const d={...d0},h=d.o==="h",i=[1,-1].map(sd=>h?at(d.c,d.k+sd*.3):at(d.k+sd*.3,d.c)).find(j=>j>=0);if(i==null)return d;
    const al=h?"x":"y",r=R[i],lo=r[al],hi=lo+(h?r.w:r.d),s=sh[i][al],a=d.c-d.w/2,b=d.c+d.w/2;
    let na=back(i,al,a),nb=back(i,al,b);
    if(na!=null&&nb!=null){}else if(nb!=null)na=nb-d.w;else if(na!=null)nb=na+d.w;else{na=a-s-(d.c-lo>hi-d.c?T:0);nb=na+d.w}
    const k=back(i,h?"y":"x",d.k);if(k!=null)d.k=r4(k);d.c=r4((na+nb)/2);d.w=r4(nb-na);return d});
  return {rooms:R.map((r,i)=>({...r,x:r4(r.x-sh[i].x),y:r4(r.y-sh[i].y),w:r4(r.w-T),d:r4(r.d-T)})),open}}
function wallJson(p){const L=insideOf(p);
  const rooms=L.rooms.map(r=>{const o={n:r.n,x:r.x,y:r.y,w:r.w,d:r.d};if(r.f)o.f=r.f;return o});
  const open=L.open.map(d=>{const o={t:d.t,o:d.o,k:d.k,c:d.c,w:d.w,n:d.n};if(d.t==="door"){o.s=d.s||1;o.hg=d.hg||1;if(d.pair)o.pair=true}if(d.nowall)o.nowall=true;return o});
  return JSON.stringify({rooms,open},null,1).replace(/\n\s+(?=[^{\[\s])/g," ").replace(/\n\s+}/g," }")}
function fixPrompt(note){const p=plan(),L=insideOf(p),rules=AI_PROMPT.slice(AI_PROMPT.indexOf("UNITS AND COORDINATES"),AI_PROMPT.indexOf("HOW TO WORK")).trim();
  return `The walls of my apartment floor plan look wrong in a 3D planner. Please fix them.

WHAT LOOKS WRONG (my words)
${note.trim()||"(I didn't say. Check that every row and column of rooms adds up and the sizes are believable, and fix only clear mistakes.)"}

If I attached a picture of the floor plan, trust its printed sizes over the JSON below.

ROOM SIZES NOW (inside, wall to wall)
${L.rooms.map(r=>`- ${r.n}: ${fmtImp(r.w)} wide × ${fmtImp(r.d)} deep`).join("\n")}

Change ONLY what my note is about, plus anything that must move with it so rooms still touch and never overlap. Keep every other number exactly as it is. Keep every name the same. Keep the windows ("t": "window", same fields as doors) on their walls, and move one only if its wall moves.

${rules}

ANSWER
1. A short list: what you changed and why, in feet and inches.
2. The whole corrected JSON in ONE code block: { "rooms": [...], "open": [...] }, every room and every door, window and opening, not only the changed ones. Nothing after the code block.

CURRENT LAYOUT
\`\`\`json
${wallJson(p)}
\`\`\``}
function applyWallFix(text){
  const n=readPlans(text)[0],old=plan(),L=insideOf(old);
  const np={rooms:n.rooms,open:n.open,furn:[],art:[]};
  const mx=Math.min(...L.rooms.map(r=>r.x)),my=Math.min(...L.rooms.map(r=>r.y));
  const r=fixLayout(np);
  np.rooms.forEach(q=>{q.x+=mx;q.y+=my});np.open.forEach(d=>{if(d.o==="h"){d.k+=my;d.c+=mx}else{d.k+=mx;d.c+=my}});   // fixLayout moves the corner to 0,0: put it back where the furniture expects it
  if(old.iw)expandPlan(np);
  const used=new Set();np.rooms.forEach(q=>{const o=old.rooms.find((x,i)=>!used.has(i)&&x.n===q.n&&used.add(i));
    if(o)["c","wc","aw","u","lock","j"].forEach(k=>{if(o[k]!=null&&q[k]==null)q[k]=o[k]})});              // colors, wall colors, units come along by room name
  np.open.forEach(d=>{const o=(old.open||[]).find(x=>x.t===d.t&&x.n===d.n);if(o)["cu","cc","lock"].forEach(k=>{if(o[k]!=null&&d[k]==null)d[k]=o[k]})});
  snap();old.rooms=np.rooms;old.open=np.open;P[cur]=fixPlan(old);sel=null;persist();build();renderCard();
  return {rooms:np.rooms.length,...r}}
function openFix(){oneBox("fixBox");$("fixBox").hidden=false;$("fixErr").hidden=true;$("fixN").focus()}
$("fixX").onclick=()=>$("fixBox").hidden=true;
$("fixC").onclick=e=>copyOr(e.currentTarget,fixPrompt($("fixN").value),"fixP","prompt copied · paste it into claude or chatgpt, with your floor plan picture if you have one");
$("fixGo").onclick=()=>{try{const r=applyWallFix($("fixA").value);$("fixA").value="";$("fixBox").hidden=true;
    msg(`walls updated · ${r.rooms} rooms${r.fixed?` · lined up ${r.fixed}`:""}${r.dropped?` · removed ${r.dropped} door${r.dropped>1?"s":""} not on a wall`:""} · undo puts the old walls back`)}
  catch(err){$("fixErr").textContent="that didn't load: "+(err.message||"not valid json")+". ask the ai for the whole json in one code block, then paste again.";$("fixErr").hidden=false}};
costTag();
