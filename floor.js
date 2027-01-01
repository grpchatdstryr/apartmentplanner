/* ---------- floor plan section: draw the walls from above ----------
   its own screen, apart from furniture. three ways in, one set of tools: start on an empty grid, trace a picture, or fix a plan
   (yours, or an ai draft). nothing here needs a server: the picture stays in this browser (indexeddb), never in links or backups.

   how rooms are kept: a room is a box, or several boxes that share an id (r.j) when its shape is an L, a U, a notch. the drawing
   side works on the whole outline; regions are cut into boxes when saved, so 3d, walking, printing and old plans keep working.
   box edges sit on the middle of the walls, like everywhere in the app. sizes shown and typed are inside, wall face to wall face.

   angled walls would need outlines (a list of corners) stored on the room instead of boxes. everything that reads shapes in this
   file goes through fpShape / fpSetRoom, so that is where a slanted edge would go in. 3d (build in main.js) is the bigger part. */

/* ---------- shapes: plain math on boxes {x,y,w,d}, no screen ---------- */
const FMIN=.35;                                       // thinnest box a wall drag may leave, in feet
const fr4=v=>+v.toFixed(4);
const fbox=r=>({x:r.x,y:r.y,w:r.w,d:r.d});
const flines=(l)=>{l=l.slice().sort((a,b)=>a-b);const o=[];l.forEach(v=>{if(!o.length||v-o[o.length-1]>.004)o.push(v)});return o};
const fin=(B,x,y)=>B.some(b=>x>b.x&&x<b.x+b.w&&y>b.y&&y<b.y+b.d);
/* any mix of box lists on one grid: keep(x,y) says whether that spot is part of the result */
function fpMask(lists,keep){const all=lists.flat(),xs=flines(all.flatMap(b=>[b.x,b.x+b.w])),ys=flines(all.flatMap(b=>[b.y,b.y+b.d]));
  const m=[];for(let j=0;j<ys.length-1;j++){m.push([]);for(let i=0;i<xs.length-1;i++)m[j].push(!!keep((xs[i]+xs[i+1])/2,(ys[j]+ys[j+1])/2))}
  return{xs,ys,m}}
/* cells -> as few boxes as we can: runs along rows or along columns, whichever needs fewer */
function fpBoxes(g){const{xs,ys,m}=g,H=ys.length-1,W=xs.length-1;
  const run=(n1,n2,at)=>{const done=[],open=new Map();for(let j=0;j<n1;j++){const now=new Map();let i=0;while(i<n2){if(!at(j,i)){i++;continue}let e=i;while(e<n2&&at(j,e))e++;now.set(i+"_"+e,1);i=e}
      for(const[k,s]of[...open])if(!now.has(k)){done.push([k,s,j]);open.delete(k)}
      for(const k of now.keys())if(!open.has(k))open.set(k,j)}
    for(const[k,s]of open)done.push([k,s,n1]);return done.map(([k,s,e])=>{const[a,b]=k.split("_").map(Number);return[a,b,s,e]})};
  const mk=(x0,x1,y0,y1)=>({x:fr4(xs[x0]),y:fr4(ys[y0]),w:fr4(xs[x1]-xs[x0]),d:fr4(ys[y1]-ys[y0])});
  const R=run(H,W,(j,i)=>m[j][i]).map(q=>mk(q[0],q[1],q[2],q[3])),C=run(W,H,(i,j)=>m[j][i]).map(q=>mk(q[2],q[3],q[0],q[1]));
  const big=l=>Math.max(0,...l.map(b=>b.w*b.d));
  return(R.length<C.length||(R.length===C.length&&big(R)>=big(C))?R:C).sort((a,b)=>b.w*b.d-a.w*a.d)}
/* separate pieces of a mask. cut(j,i,dir) true = a wall there, don't walk through it */
function fpParts(g,cut){const{xs,ys,m}=g,H=ys.length-1,W=xs.length-1,id=m.map(r=>r.map(()=>-1));let n=0;
  for(let j=0;j<H;j++)for(let i=0;i<W;i++){if(!m[j][i]||id[j][i]>=0)continue;const st=[[j,i]];id[j][i]=n;
    while(st.length){const[y,x]=st.pop();[[0,1,"r"],[1,0,"d"],[0,-1,"l"],[-1,0,"u"]].forEach(([dy,dx,k])=>{const Y=y+dy,X=x+dx;
      if(Y<0||X<0||Y>=H||X>=W||!m[Y][X]||id[Y][X]>=0||(cut&&cut(y,x,k)))return;id[Y][X]=n;st.push([Y,X])})}n++}
  return Array.from({length:n},(_,k)=>fpBoxes({xs,ys,m:id.map(r=>r.map(v=>v===k))}))}
const fpArea=B=>B.reduce((s,b)=>s+b.w*b.d,0);
const fpCut=(A,B)=>fpParts(fpMask([A,B],(x,y)=>fin(A,x,y)&&!fin(B,x,y)));                  // A without B, as separate pieces
const fpShare=(A,B)=>{let s=0;A.forEach(a=>B.forEach(b=>{const x=Math.min(a.x+a.w,b.x+b.w)-Math.max(a.x,b.x),y=Math.min(a.y+a.d,b.y+b.d)-Math.max(a.y,b.y);if(x>.02&&y>.02)s+=x*y}));return s};
/* the outline of a region: every straight stretch of wall. s = which side the room is on (+1 below / right of the line).
   ia, ib: -1 the wall ends in a normal corner, +1 in an inside-out one. that is what turns middle-of-wall lengths into inside lengths */
function fpShape(B){const g=fpMask([B],(x,y)=>fin(B,x,y)),{xs,ys,m}=g,H=ys.length-1,W=xs.length-1,at=(j,i)=>j>=0&&i>=0&&j<H&&i<W&&m[j][i],E=[];
  const scan=(o,n1,n2,cell,L1,L2)=>{for(let k=0;k<=n1;k++)for(const s of[1,-1]){let i=0;while(i<n2){const on=q=>q>=0&&q<n2&&(s>0?cell(k,q)&&!cell(k-1,q):cell(k-1,q)&&!cell(k,q));if(!on(i)){i++;continue}
      let e=i;while(on(e))e++;const inn=s>0?k:k-1;E.push({o,k:L1[k],a:L2[i],b:L2[e],s,ia:cell(inn,i-1)?1:-1,ib:cell(inn,e)?1:-1});i=e}}};
  scan("h",H,W,(j,i)=>at(j,i),ys,xs);scan("v",W,H,(i,j)=>at(j,i),xs,ys);return E}
const fpLenIn=e=>e.b-e.a+HT*(e.ia+e.ib);
/* a polygon of square corners -> boxes */
function fpPoly(pts){const V=[];pts.forEach((p,i)=>{const q=pts[(i+1)%pts.length];if(Math.abs(p.x-q.x)<.004)V.push({x:p.x,a:Math.min(p.y,q.y),b:Math.max(p.y,q.y)})});
  const x0=Math.min(...pts.map(p=>p.x)),x1=Math.max(...pts.map(p=>p.x)),y0=Math.min(...pts.map(p=>p.y)),y1=Math.max(...pts.map(p=>p.y));
  const strips=pts.map(p=>({x:p.x,y:p.y,w:Math.max(0,x1-p.x),d:Math.max(0,y1-p.y)}));
  const g=fpMask([strips,[{x:x0,y:y0,w:x1-x0,d:y1-y0}]],(x,y)=>V.filter(v=>v.x<x&&y>v.a&&y<v.b).length%2===1);
  return fpParts(g).sort((a,b)=>fpArea(b)-fpArea(a))}

/* ---------- rooms of a plan as whole shapes ---------- */
const fpMates=(p,r)=>r.j?p.rooms.filter(q=>q.j===r.j):[r];
function fpRooms(p){const seen=new Set(),out=[];p.rooms.forEach((r,i)=>{if(r.j){if(seen.has(r.j))return;seen.add(r.j)}const B=fpMates(p,r);out.push({i,r,B})});return out}
const fpNewId=p=>{let k=1;const u=new Set(p.rooms.map(r=>r.j));while(u.has("j"+k))k++;return"j"+k};
/* give room r (and its joined boxes) a new shape. r itself stays the first box, so whoever holds it still points at the room */
function fpSetRoom(p,r,boxes){const old=fpMates(p,r),at=p.rooms.indexOf(r);boxes=boxes.filter(b=>b.w>.02&&b.d>.02);
  p.rooms=p.rooms.filter(q=>q===r||!old.includes(q));if(!boxes.length){p.rooms=p.rooms.filter(q=>q!==r);return null}
  const j=boxes.length>1?(r.j||fpNewId(p)):null;Object.assign(r,boxes[0]);if(j)r.j=j;else delete r.j;
  p.rooms.splice(Math.min(at,p.rooms.indexOf(r))+1,0,...boxes.slice(1).map(b=>Object.assign(clone(r),b)));return r}
const fpLike=(r,extra)=>{const o=clone(r);["x","y","w","d","j"].forEach(k=>delete o[k]);return Object.assign(o,extra)};
function fpName(p,base){const u=new Set(p.rooms.map(r=>String(r.n).toLowerCase()));if(!u.has(base.toLowerCase()))return base;let k=2;while(u.has((base+" "+k).toLowerCase()))k++;return base+" "+k}
/* a leftover sliver thinner than its own walls is not a room */
const fpRoomy=B=>fpArea(B)>.6&&B.some(b=>Math.min(b.w,b.d)>FMIN);
/* several separate pieces for one room: the biggest keeps the room, the others become rooms of their own */
function fpSetParts(p,r,parts){parts=parts.filter(fpRoomy).sort((a,b)=>fpArea(b)-fpArea(a));if(!parts.length){fpSetRoom(p,r,[]);return}
  fpSetRoom(p,r,parts[0]);parts.slice(1).forEach(B=>{const q=fpLike(r,{n:fpName(p,r.n)});Object.assign(q,B[0]);p.rooms.push(q);fpSetRoom(p,q,B)})}
/* a new shape lands on the plan. drawn on top of a room it takes that space (a closet, a chimney). drawn around rooms, it gets
   what is left over (a hall around everything) */
function fpAdd(p,boxes,meta){let mine=[boxes];const cutBy=[];
  fpRooms(p).forEach(({r,B})=>{const sh=fpShare(B,boxes);if(sh<.05)return;
    if(sh>=fpArea(B)*.97)mine=mine.flatMap(M=>fpCut(M,B));else{fpSetParts(p,r,fpCut(B,boxes));cutBy.push(r)}});
  mine=mine.filter(fpRoomy).sort((a,b)=>fpArea(b)-fpArea(a));if(!mine.length)return null;
  const r=Object.assign({n:"room"},meta,mine[0][0]);r.n=fpName(p,r.n);p.rooms.push(r);fpSetRoom(p,r,mine[0]);
  mine.slice(1).forEach(B=>{const q=fpLike(r,{n:fpName(p,r.n)});Object.assign(q,B[0]);p.rooms.push(q);fpSetRoom(p,q,B)});
  return{r,cutBy}}
/* cut a room in two along a line at k, through the stretch that holds the point c */
function fpSplit(p,r,o,k,c){const B=fpMates(p,r).map(fbox),v=o==="v",g0=fpMask([B],(x,y)=>fin(B,x,y)),ls=flines([...(v?g0.xs:g0.ys),k]);
  const g=v?{xs:ls,ys:g0.ys}:{xs:g0.xs,ys:ls};g.m=g.ys.slice(1).map((_,j)=>g.xs.slice(1).map((_,i)=>fin(B,(g.xs[i]+g.xs[i+1])/2,(g.ys[j]+g.ys[j+1])/2)));
  const n=ls.findIndex(q=>Math.abs(q-k)<.005);if(n<=0||n>=ls.length-1)return null;const L=v?g.ys:g.xs,cell=(t,q)=>v?g.m[q]&&g.m[q][t]:g.m[t]&&g.m[t][q];
  let s=L.findIndex((q,i)=>i<L.length-1&&c>=q&&c<L[i+1]);if(s<0||!cell(n-1,s)||!cell(n,s))return null;let e=s;while(s>0&&cell(n-1,s-1)&&cell(n,s-1))s--;while(cell(n-1,e+1)&&cell(n,e+1))e++;
  const parts=fpParts(g,(j,i,d)=>v?j>=s&&j<=e&&((d==="r"&&i===n-1)||(d==="l"&&i===n)):i>=s&&i<=e&&((d==="d"&&j===n-1)||(d==="u"&&j===n)));
  if(parts.length<2)return null;fpSetParts(p,r,parts);return{a:L[s],b:L[e+1]}}
function fpJoin(p,r,q){const A=fpMates(p,r).map(fbox),B=fpMates(p,q).map(fbox),parts=fpParts(fpMask([A,B],(x,y)=>fin(A,x,y)||fin(B,x,y)));if(parts.length!==1)return false;
  const mates=fpMates(p,q);p.rooms=p.rooms.filter(z=>!mates.includes(z));fpSetRoom(p,r,parts[0]);return true}

/* ---------- tracing: the corners you click are the INSIDE corners ----------
   printed sizes run from wall face to wall face, and that is what people click along. walls here are T thick and centered on box edges,
   so each side of the outline moves half a wall out, and the room reads exactly what was traced.
   a side that runs along a wall already on the plan takes that wall. pictures draw walls thicker (or thinner) than T, so "along" means:
   facing the same way and right on it, or back to back with it within a wall's thickness.
   the other sides keep their traced distance from it, so the size stays what the picture says.
   refs: where a wall was traced on the picture, for walls that ended up a little off it that way.
   pts: corners {x,y}, len on a corner = the side before it was typed, so nothing may pull on it */
function fpTrace(p,pts,{tol=.35,free=false,refs=[]}={}){const n=pts.length,E=free?[]:fpEdges(p);let A=0;pts.forEach((a,i)=>{const b=pts[(i+1)%n];A+=a.x*b.y-b.x*a.y});const w=Math.sign(A)||1;
  const S=pts.map((a,i)=>{const b=pts[(i+1)%n],h=Math.abs(a.y-b.y)<.004;return{o:h?"h":"v",r:h?a.y:a.x,a:h?Math.min(a.x,b.x):Math.min(a.y,b.y),b:h?Math.max(a.x,b.x):Math.max(a.y,b.y),s:h?Math.sign(b.x-a.x)*w:-Math.sign(b.y-a.y)*w,fix:a.len!=null,k:null,d:1e9}});
  S.forEach(q=>{if(q.fix)return;E.forEach(e=>{if(e.o!==q.o)return;const adj=Math.min(q.b,e.b)-Math.max(q.a,e.a)>.3;
    [e.k+e.s*HT,...refs.filter(f=>f.o===e.o&&f.s===e.s&&Math.abs(f.k-e.k)<.003).map(f=>f.r)].forEach(f=>{let d;
      if(e.s===q.s){d=Math.abs(q.r-f);if(d>=tol)return}
      else{const g=(q.r-f)*q.s;if(g<=-tol||g>=(adj?Math.max(.85,tol+T):tol+T))return;d=adj?Math.abs(g)*.2:Math.abs(g-T)}
      if(d<q.d){q.d=d;q.k=e.k}})})});
  /* two sides of the room can't sit on one wall: the worse match lets go */
  S.forEach((q,i)=>{const z=S[(i+2)%n];if(n<4||q.k==null||z.k==null||q.o!==z.o||Math.abs(q.r-z.r)<.004)return;if((z.k-q.k)*Math.sign(z.r-q.r)<FMIN){if(q.d>z.d)q.k=null;else z.k=null}});
  const out=q=>q.r-q.s*HT,off=S.map(q=>q.k==null?null:q.k-out(q));let go=true;
  while(go){go=false;for(let i=0;i<n;i++)if(off[i]==null&&S[i].fix&&off[(i-2+n)%n]!=null){off[i]=off[(i-2+n)%n];go=true}
    if(!go)for(let i=0;i<n&&!go;i++)if(off[i]==null){const o=[(i-2+n)%n,(i+2)%n].map(j=>off[j]).find(v=>v!=null);if(o!=null){off[i]=o;go=true}}}
  S.forEach((q,i)=>q.k=fr4(q.k!=null?q.k:out(q)+(off[i]||0)));
  /* a side squeezed between two walls that were already there: want = traced, got = what fits */
  let miss=null;S.forEach((q,i)=>{const a=(i-1+n)%n,b=(i+1)%n,want=q.b-q.a,got=want+(q.o==="h"?1:1)*((S[b].k-out(S[b]))-(S[a].k-out(S[a])))*Math.sign(S[b].r-S[a].r);if(Math.abs(got-want)>.08&&(!miss||Math.abs(got-want)>Math.abs(miss.got-miss.want)))miss={o:q.o,want,got}});
  return{pts:S.map((q,i)=>{const z=S[(i-1+n)%n];return q.o==="h"?{x:z.k,y:q.k}:{x:q.k,y:z.k}}),refs:S.map(q=>({o:q.o,k:q.k,s:q.s,r:fr4(q.r)})),miss}}

/* ---------- moving walls ----------
   a wall is one line that several rooms can share. start from the stretch that was grabbed, then take every box edge on the same
   line that overlaps what is already moving, so shared walls stay shared. only = move just this room's own edges */
function fpWallSet(p,W,only){const v=W.o==="v",E=[];p.rooms.forEach(r=>{if(only&&!only.includes(r))return;const a=v?r.y:r.x,b=a+(v?r.d:r.w);
    [[v?r.x:r.y,true],[v?r.x+r.w:r.y+r.d,false]].forEach(([k,lo])=>{if(Math.abs(k-W.k)<.012)E.push({r,lo,a,b})})});
  const span=[[W.a,W.b]],got=[];let more=true;while(more){more=false;E.forEach(e=>{if(got.includes(e)||!span.some(s=>Math.min(s[1],e.b)-Math.max(s[0],e.a)>.01))return;got.push(e);span.push([e.a,e.b]);more=true})}
  let lo=-Infinity,hi=Infinity;got.forEach(e=>{const s=v?e.r.w:e.r.d;if(e.lo)hi=Math.min(hi,s-FMIN);else lo=Math.max(lo,FMIN-s)});
  return{got,span,lo:Math.min(0,lo),hi:Math.max(0,hi)}}
function fpMoveWall(p,W,delta,only){const S=fpWallSet(p,W,only),v=W.o==="v",x=v?"x":"y",w=v?"w":"d";delta=Math.max(S.lo,Math.min(S.hi,delta));if(!S.got.length||Math.abs(delta)<1e-6)return 0;
  const on=d=>d.o===W.o&&Math.abs(d.k-W.k)<.05&&S.span.some(s=>d.c>=s[0]-.01&&d.c<=s[1]+.01);
  const stays=only?d=>p.rooms.some(r=>!only.includes(r)&&[v?r.x:r.y,v?r.x+r.w:r.y+r.d].some(k=>Math.abs(k-W.k)<.012)&&d.c>=(v?r.y:r.x)&&d.c<=(v?r.y+r.d:r.x+r.w)):()=>false;   // the neighbor keeps its wall, so its door stays on it
  [...(p.open||[]),...(p.art||[])].filter(d=>on(d)&&!stays(d)).forEach(d=>d.k=fr4(d.k+delta));
  S.got.forEach(({r,lo})=>{if(lo){r[x]=fr4(r[x]+delta);r[w]=fr4(r[w]-delta)}else r[w]=fr4(r[w]+delta)});return delta}
/* slide a whole room. its own doors go along, doors on a wall it shares stay with the neighbor */
function fpMoveRoom(p,r,dx,dy){const M=fpMates(p,r),E=fpShape(M),oth=p.rooms.filter(q=>!M.includes(q)),near=(a,b)=>Math.abs(a-b)<.05;
  const mine=d=>E.some(e=>e.o===d.o&&near(e.k,d.k)&&d.c>e.a&&d.c<e.b)&&!oth.some(q=>d.o==="h"?(near(q.y,d.k)||near(q.y+q.d,d.k))&&d.c>q.x&&d.c<q.x+q.w:(near(q.x,d.k)||near(q.x+q.w,d.k))&&d.c>q.y&&d.c<q.y+q.d);
  [...(p.open||[]),...(p.art||[])].filter(mine).forEach(d=>{if(d.o==="h"){d.k=fr4(d.k+dy);d.c=fr4(d.c+dx)}else{d.k=fr4(d.k+dx);d.c=fr4(d.c+dy)}});
  M.forEach(q=>{q.x=fr4(q.x+dx);q.y=fr4(q.y+dy)})}

/* ---------- doors follow the walls ---------- */
const fpEdges=p=>fpRooms(p).flatMap(({r,i,B})=>fpShape(B).map(e=>Object.assign(e,{r,i})));
/* the stretch of wall around a spot: between the nearest corners on either side of it */
function fpSpan(E,o,k,c,tol=.05){const L=E.filter(e=>e.o===o&&Math.abs(e.k-k)<tol&&c>=e.a-.01&&c<=e.b+.01);if(!L.length)return null;
  return{o,k:L[0].k,a:Math.max(...L.map(e=>e.a)),b:Math.min(...L.map(e=>e.b)),sides:L}}
/* no-wall openings that run the whole shared wall: remembered before an edit, so they still do after it */
function fpFull(p){const E=fpEdges(p);return(p.open||[]).filter(d=>d.nowall&&!d.jn).filter(d=>{const s=fpSpan(E,d.o,d.k,d.c);return s&&d.w>=s.b-s.a-.3})}
function fpTidyOpen(p,full){const E=fpEdges(p);let lost=0;
  p.open=(p.open||[]).filter(d=>{if(d.jn)return true;let s=fpSpan(E,d.o,d.k,d.c);
    if(!s){const n=E.filter(e=>e.o===d.o&&Math.abs(e.k-d.k)<.6&&d.c>e.a&&d.c<e.b).sort((a,b)=>Math.abs(a.k-d.k)-Math.abs(b.k-d.k))[0];if(n)s=fpSpan(E,n.o,n.k,d.c)}
    if(!s){lost++;return false}
    if(Math.abs(d.k-s.k)>1e-6)d.k=fr4(s.k);
    if(full&&full.includes(d)){d.w=fr4(s.b-s.a);d.c=fr4((s.a+s.b)/2);return true}
    const room=s.b-s.a-(d.nowall?0:T);if(room<1){lost++;return false}
    if(d.w>room+.02)d.w=fr4(room);const m=d.nowall?0:HT,lo=s.a+m+d.w/2,hi=s.b-m-d.w/2;if(d.c<lo-.02)d.c=fr4(lo);if(d.c>hi+.02)d.c=fr4(hi);return true});
  p.art=(p.art||[]).filter(a=>{if(E.some(e=>e.o===a.o&&Math.abs(e.k-a.k)<.3&&a.c>=e.a&&a.c<=e.b))return true;lost++;return false});return lost}

/* ---------- do the rooms line up? ---------- */
function fpIssues(p){const R=fpRooms(p),out=[];
  for(let a=0;a<R.length;a++)for(let b=a+1;b<R.length;b++){const A=R[a],Z=R[b];
    A.B.forEach(q=>Z.B.forEach(z=>{const x0=Math.max(q.x,z.x),x1=Math.min(q.x+q.w,z.x+z.w),y0=Math.max(q.y,z.y),y1=Math.min(q.y+q.d,z.y+z.d);
      if(x1-x0>.02&&y1-y0>.02)out.push({t:"overlap",A,Z,x:x0,y:y0,w:x1-x0,d:y1-y0,small:Math.min(x1-x0,y1-y0)<.6})}))}
  const E=R.map(q=>fpShape(q.B));
  for(let a=0;a<R.length;a++)for(let b=0;b<R.length;b++){if(a===b)continue;E[a].forEach(e=>{if(e.s>0)return;E[b].forEach(f=>{if(f.o!==e.o||f.s<0)return;const g=f.k-e.k,lo=Math.max(e.a,f.a),hi=Math.min(e.b,f.b);
      if(g>.012&&g<.6&&hi-lo>.3)out.push(Object.assign({t:"gap",A:R[a],Z:R[b],small:true,e,f},e.o==="v"?{x:e.k,y:lo,w:g,d:hi-lo}:{x:lo,y:e.k,w:hi-lo,d:g}))})})}
  return out}
/* an ai draft writes an L as "living" + "living 2" with no wall between: make that one real room */
function fpAdopt(p){const base=n=>String(n).replace(/\s+\d+$/,"").toLowerCase();let hit=true;
  while(hit){hit=false;for(const d of p.open||[]){if(!d.nowall||d.jn)continue;const v=d.o==="v",at=s=>p.rooms.find(r=>v?d.k+s*.3>r.x&&d.k+s*.3<r.x+r.w&&d.c>r.y&&d.c<r.y+r.d:d.c>r.x&&d.c<r.x+r.w&&d.k+s*.3>r.y&&d.k+s*.3<r.y+r.d),a=at(-1),b=at(1);
      if(!a||!b||a===b||(a.j&&a.j===b.j)||base(a.n)!==base(b.n))continue;const len=v?Math.min(a.y+a.d,b.y+b.d)-Math.max(a.y,b.y):Math.min(a.x+a.w,b.x+b.w)-Math.max(a.x,b.x);
      if(d.w<len-.6)continue;const keep=a.w*a.d>=b.w*b.d?a:b,n=String(a.n).length<=String(b.n).length?a.n:b.n;
      if(fpJoin(p,keep,keep===a?b:a)){fpMates(p,keep).forEach(r=>r.n=n);p.open=p.open.filter(q=>q!==d);hit=true;break}}}
  return p}

/* ---------- the screen ---------- */
if(typeof document!=="undefined"){
const FP=window.FP={on:false,id:null,tool:"sel",kind:"door",z:20,ox:0,oy:0,sel:null,h:null,box:null,pts:[],trH:[],trR:[],hot:null,skip:false,one:false,drop:null,horiz:true,solo:false,side:{w:0,d:0},tr:null,drag:null,lens:null,E:null,g:null,path:"",more:false,ok:[],mark:null,pane:""};
FP.sh=()=>FP.g==="size"?.55:FP.g?.44:.36;   // phones: how much of the screen the panel takes. the one-size step is taller, so its box is never below the fold
const fI=d=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const FTOOLS=[
  ["sel","move","v",fI('<path d="M5 3l14 8-6 1.8L10 19z"/>'),"pick and move walls, rooms and doors · v"],
  ["box","draw","b",fI('<rect x="4" y="5" width="16" height="14" rx="1"/><path d="M12 9v6M9 12h6"/>'),"drag out a room · b"],
  ["split","split","s",fI('<rect x="4" y="5" width="16" height="14" rx="1"/><path d="M12 3v18" stroke-dasharray="2.5 2.5"/>'),"cut a room in two · s"],
  ["door","doors","d",fI('<path d="M4 20h3M17 20h3M7 20V7"/><path d="M7 7a13 13 0 0 1 10 13"/>'),"doors, openings and windows · d"]];
const FKEYS={v:"sel",b:"box",c:"poly",s:"split",d:"door"};
const FIC={poly:fI('<path d="M4 4h16v9h-7v7H4z"/><circle cx="4" cy="4" r="1.6" fill="currentColor"/><circle cx="20" cy="13" r="1.6" fill="currentColor"/>'),split:FTOOLS[2][3],
  pic:fI('<rect x="3.5" y="5" width="17" height="14" rx="1.5"/><path d="M4 16l5-5 4 4 2.5-2.5L20 17"/><circle cx="15.5" cy="9" r="1.3"/>'),hist:fI('<path d="M4.5 9A8 8 0 1 1 4 13"/><path d="M4 4.5V9h4.5"/><path d="M12 8v4.5l3 2"/>'),
  fit:fI('<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>'),unit:fI('<path d="M3 17L17 3l4 4L7 21z"/><path d="M7 13l2 2M10 10l2 2M13 7l2 2"/>'),ai:fI('<path d="M12 3.5l1.9 5.1 5.1 1.9-5.1 1.9L12 17.5l-1.9-5.1-5.1-1.9 5.1-1.9z"/>'),
  guide:fI('<circle cx="5" cy="6" r="1.6"/><circle cx="5" cy="12" r="1.6"/><circle cx="5" cy="18" r="1.6"/><path d="M10 6h10M10 12h10M10 18h10"/>'),more:fI('<circle cx="5" cy="12" r="1.5" fill="currentColor"/><circle cx="12" cy="12" r="1.5" fill="currentColor"/><circle cx="19" cy="12" r="1.5" fill="currentColor"/>')};
const fpEl=document.createElement("section");fpEl.id="fp";fpEl.hidden=true;fpEl.setAttribute("aria-label","floor plan editor");
const fMi=(id,i,t,k,x)=>`<button id="${id}" ${x||""}>${i}<span>${t}</span>${k?`<kbd>${k}</kbd>`:""}</button>`;
fpEl.innerHTML=`<svg id="fpS" role="application" aria-label="floor plan drawing"><g id="fpG"></g><g id="fpA"><image id="fpI" preserveAspectRatio="none"/><g id="fpR"></g></g><g id="fpO"></g></svg>
  <div id="fpTools" role="toolbar" aria-label="floor plan tools">${FTOOLS.map(([k,n,,i,t])=>`<button class="tb" data-tool="${k}" data-tip="${t}" aria-label="${n}">${i}<span>${n}</span></button>`).join("")}
    <i class="sep"></i><button class="tb" id="fpU" data-tip="undo · ctrl+z" aria-label="undo">${fI('<path d="M9 14L4 9l5-5"/><path d="M4 9h10a6 6 0 0 1 0 12h-3"/>')}</button><button class="tb" id="fpRe" data-tip="redo · ctrl+shift+z" aria-label="redo">${fI('<path d="M15 14l5-5-5-5"/><path d="M20 9H10a6 6 0 0 0 0 12h3"/>')}</button>
    <i class="sep"></i><button class="tb" id="fpMoreB" data-tip="more tools" aria-label="more tools" aria-expanded="false" aria-controls="fpMore">${FIC.more}</button></div>
  <div id="fpMore" hidden role="group" aria-label="more tools">${fMi("fpPoly",FIC.poly,"draw an odd shape","c",'data-tool="poly"')}${fMi("fpSplitB",FIC.split,"split a room","s",'data-tool="split"')}${fMi("fpPicB",FIC.pic,"trace a picture","")}<i></i>${fMi("fpF",FIC.fit,"fit on screen","f")}${fMi("fpH",FIC.hist,"undo history","h",'class="histB"')}${fMi("fpUn",FIC.unit,"show meters","u")}${fMi("fpAi",FIC.ai,"walls look wrong? ask an ai","")}<i></i>${fMi("fpGu",FIC.guide,"skip the steps","")}</div>
  <aside id="fpSide" aria-label="floor plan panel"></aside>
  <div id="fpGo" hidden></div>
  <div id="fpHint" aria-live="polite"></div>
  <form id="fpLen" hidden><label id="fpLenL" for="fpLenI"></label><input id="fpLenI" autocomplete="off" enterkeyhint="done"><button class="pri">ok</button></form>
  <input id="fpFile" type="file" accept="image/*" hidden>`;
$("stage").appendChild(fpEl);
const fS=$("fpS"),X=x=>x*FP.z+FP.ox,Y=y=>y*FP.z+FP.oy,n1=v=>+v.toFixed(1);
const fWH=()=>{const r=fS.getBoundingClientRect();return[r.width||800,r.height||600]};
const fTxt=v=>fmtLen(v,"ft"),fRoom=()=>FP.sel&&FP.sel.t==="room"?plan().rooms[FP.sel.i]:null;
const fE=()=>FP.E||(FP.E=fpEdges(plan()));
const fAcross=(B,e)=>{const m=(e.a+e.b)/2,f=fpShape(B).filter(f=>f.o===e.o&&f.s===-e.s&&(f.k-e.k)*e.s>.01&&m>f.a&&m<f.b).sort((a,b)=>Math.abs(a.k-e.k)-Math.abs(b.k-e.k))[0];return f?Math.abs(f.k-e.k)-T:null};

/* ---------- the four steps: start, rooms, doors, check ----------
   a new plan walks through these. FP.g is the step you're on, null = all tools, no steps. "size" sits between start and rooms: one
   real length, so the whole shape or picture has the right scale. FP.path is how the plan was started: shape, draw, pic or ai.
   kept per browser for one plan at a time, so a reload or a look at the 3d brings you back to the same step */
const FGS=[["start","start"],["rooms","rooms"],["doors","doors"],["check","check"]],FGKEY="apt3d-fpstep",FOKEY="apt3d-fpok";
const fgSaved=()=>{try{const g=JSON.parse(localStorage.getItem(FGKEY)||"null");return g&&P[g.id]?g:null}catch(e){return null}};
const fgKeep=(id,step,path)=>{try{if(step)localStorage.setItem(FGKEY,JSON.stringify({id,step,path}));else localStorage.removeItem(FGKEY)}catch(e){}};
const fgTool=()=>FP.g==="doors"?"door":FP.g==="rooms"&&(!plan().rooms.length||fPic()||FP.path==="draw")?"box":"sel";
function fgGo(step){FP.back=null;fpLenClose();fpMenu(false);FP.g=step;FP.sel=null;FP.mark=null;FP.pane="";fgKeep(FP.id,step,FP.path);if(step==="size"&&FP.path!=="pic"){const R=fpRooms(plan()).filter(q=>q.B.length===1).sort((a,b)=>fpArea(b.B)-fpArea(a.B));if(R.length)FP.sel={t:"room",i:R[0].i}}
  const s=FP.sel;fpTool(step==="size"&&FP.path==="pic"?"pic":fgTool());FP.sel=s;if(step!=="start")fpFit();fpAll();$("fpSide").scrollTop=0;if(step==="size"&&s&&!TOUCH&&!FP.touch){const i=$("fpSide").querySelector('[data-l="sz"]');if(i){i.focus();i.select()}}}
function fgNext(){const i=$("fpSide").querySelector('[data-l]:focus');if(i)fpCommit(i);const g=FP.g;
  if(g==="size"){const q=$("fpSide").querySelector('[data-l="sz"]');if(q&&q.value!==q.defaultValue&&!fpCommit(q))return;fgGo("rooms")}else if(g==="rooms"){if(!plan().rooms.length){msg("draw a room first");return}fgGo("doors")}else if(g==="doors")fgGo("check")}
function fgBack(){const g=FP.g;fgGo(g==="check"?"doors":g==="doors"?"rooms":g==="rooms"&&FP.path==="shape"&&plan().rooms.length&&fpRooms(plan()).some(q=>q.B.length===1)&&plan().rooms.length>1?"size":"start")}
function fgOff(){FP.g=null;fgKeep();fpMenu(false);FP.pane="";fpTool(plan().rooms.length?"sel":"box");fpFit();fpAll()}
/* a shape was picked: it becomes the plan in one undo step */
function fgShape(k){const S=FSHAPES.find(q=>q.k===k);if(!S)return;FP.path="shape";fpEdit(p=>{const q=S.make();p.rooms=q.rooms;p.open=q.open;p.iw=1;syncJoins(p);return true},true,true);
  if(S.k==="one"){fgGo("rooms");FP.sel={t:"room",i:0};fpAll();fpFocus()}else fgGo("size")}
const fgPic=n=>n==="pic"?`<svg class="mini" viewBox="0 0 120 84" aria-hidden="true"><rect x="16" y="8" width="88" height="68" rx="4" fill="none" stroke="currentColor" stroke-width="2.4"/><g opacity=".35" fill="none" stroke="currentColor" stroke-width="2"><path d="M26 18h40v48H26zM66 18h28v22H66zM66 40h28v26H66z"/></g><rect x="26" y="18" width="40" height="48" fill="#b07a52" opacity=".8"/><path d="M26 72h40" stroke="#e0662b" stroke-width="2.6"/><circle cx="26" cy="72" r="3.4" fill="#e0662b"/><circle cx="66" cy="72" r="3.4" fill="#e0662b"/></svg>`:n==="shape"?planSvg(FSHAPES[2].make()):PIC_DRAW;
/* the first card, in the middle of the empty grid */
function fgCard(){const el=$("fpGo"),on=FP.g==="start";el.hidden=!on;if(!on){el.innerHTML="";return}const p=plan(),has=p.rooms.length,full=(p.furn||[]).length,shapes=FP.pane==="shapes";
  const html=shapes?`<div class="fgc"><div class="fgh"><button data-a="gpane" data-v="" class="fgb" aria-label="back">←</button><div><h2>pick the closest shape</h2><p class="note">it doesn't have to match. you type your real sizes next.</p></div></div>
      <div class="fgs">${FSHAPES.map(S=>`<button data-a="gshape" data-v="${S.k}"><span class="stm">${planSvg(S.make())}</span><b>${S.n}</b></button>`).join("")}</div></div>`
    :`<div class="fgc"><h2>${has?"start another way":"set up your place"}</h2><p class="note">${has?"your rooms stay unless you pick a shape. undo brings them back.":"four short steps: start, rooms, doors, check. nothing here is final."}</p>
      <div class="fgo"><button data-a="gpic">${`<span class="fgp">${fgPic("pic")}</span>`}<span class="fgt"><b>trace a picture</b><span>got a floor plan or a screenshot of one? this is the most exact.</span></span></button>
      ${full?"":`<button data-a="gpane" data-v="shapes"><span class="fgp">${fgPic("shape")}</span><span class="fgt"><b>pick a shape</b><span>choose one close to yours, then type your sizes.</span></span></button>`}
      <button data-a="gdraw"><span class="fgp">${fgPic("draw")}</span><span class="fgt"><b>${has?"keep going with my rooms":"draw it"}</b><span>${has?"add rooms and type sizes.":"drag rooms onto a grid, one by one."}</span></span></button></div>
      <p class="fgl">${has?"":'<button data-a="ai">let ai make a rough draft</button>'}<button data-a="goff">skip the steps</button></p></div>`;
  if(el.dataset.k!==html.length+(shapes?"s":"h")+has||!el.firstChild){el.innerHTML=html;el.dataset.k=html.length+(shapes?"s":"h")+has}}
$("fpGo").addEventListener("click",e=>{const b=e.target.closest("[data-a]");if(b)fpAct(b.dataset.a,b.dataset.v)});
function fpMenu(on){const m=$("fpMore"),b=$("fpMoreB");m.hidden=!on;b.classList.toggle("on",on);b.setAttribute("aria-expanded",on);if(on){openHist(false);const t=$("fpTools").getBoundingClientRect(),e=fpEl.getBoundingClientRect(),r=b.getBoundingClientRect();m.style.top=Math.round(t.bottom-e.top+6)+"px";m.style.left=Math.round(Math.max(6,Math.min(e.width-262,r.right-e.left-256)))+"px";
  $("fpUn").querySelector("span").textContent=MET?"show feet":"show meters";$("fpGu").querySelector("span").textContent=FP.g?"skip the steps":"guide me step by step";$("fpPicB").querySelector("span").textContent=FP.tr?"picture under the plan":"trace a picture";$("fpAi").hidden=!plan().rooms.length}}
/* what the check found, without the ones you said are fine. worked out once per change */
const fCheck=()=>{const E=fE(),g=!!FP.g&&FP.path!=="pic";return(E.chk||(E.chk=fpCheck(plan(),{guess:g}))).filter(c=>!FP.ok.includes(c.id))};
const fOkAll=()=>{try{return JSON.parse(localStorage.getItem(FOKEY)||"{}")||{}}catch(e){return{}}};
function fOkAdd(id){FP.ok.push(id);const o=fOkAll();Object.keys(o).forEach(k=>{if(!P[k])delete o[k]});o[FP.id]=FP.ok.slice(-40);try{localStorage.setItem(FOKEY,JSON.stringify(o))}catch(e){}}

/* ---------- opening and leaving ---------- */
function fpOpen(i){if(PREVIEW||FP.on)return;if(SUN)sunOn(false,true);if(WALK)exitWalk();if(VIEW)setView(false);if(MODE)setMode(MODE);if(pickCancel)pickCancel();
  openAdd(false);openHist(false);["shareBox","backupBox","costBox","fixBox"].forEach(id=>{const el=$(id);if(el)el.hidden=true});
  const r=i!=null?plan().rooms[i]:null;sel=null;renderCard();GRP.clear();
  FP.on=true;fpEl.hidden=false;document.body.classList.add("flooring");$("secF").classList.add("on");$("sec3").classList.remove("on");fpLoad();
  if(r&&FP.g!=="start")FP.sel={t:"room",i:plan().rooms.indexOf(r)};fpAll()}
function fpLoad(){FP.id=cur;FP.sel=null;FP.hot=null;FP.tr=null;FP.trH=[];FP.trR=[];FP.gone=null;FP.skip=false;fpDrop();FP.E=null;FP.mark=null;FP.pane="";fpMenu(false);
  {const g=fgSaved(),mine=g&&g.id===cur;FP.path=mine?g.path||"":"";FP.g=mine&&FGS.concat([["size"]]).some(q=>q[0]===g.step)?g.step:plan().rooms.length?null:"start";const o=fOkAll()[cur];FP.ok=Array.isArray(o)?o.slice():[];
   if(!mine)fpForget(plan())}   // walls can be moved in 3d too: a typed size that isn't true any more is forgotten
  FP.tool=FP.g?fgTool():plan().rooms.length?"sel":"box";if(FP.g==="size"&&FP.path==="pic"){FP.g=plan().rooms.length?"rooms":"start"}fpFit();
  const id=cur;fpDB("readonly",st=>st.get(id)).then(t=>{if(t&&t.gone){fpDB("readwrite",st=>st.delete(id)).catch(()=>{});return}if(t&&t.blob&&FP.id===id&&!FP.tr){fpUse(t);if(FP.g==="start"){FP.path="pic";FP.g=t.scaled?"rooms":"size";fgKeep(id,FP.g,"pic")}if(!t.scaled&&/box|sel/.test(FP.tool)&&!plan().rooms.length)FP.tool="pic";else if(FP.g)FP.tool=fgTool();fpFit();fpAll()}}).catch(()=>{})}
/* quiet: another screen is taking over, so don't draw 3d for nothing */
function fpClose(quiet){if(!FP.on)return;fpDrop();const p=plan(),bare=!p.rooms.length;openHist(false);fpMenu(false);
  $("fixBox").hidden=true;FP.on=false;fpEl.hidden=true;document.body.classList.remove("flooring");$("secF").classList.remove("on");$("sec3").classList.add("on");
  if(bare){const others=Object.keys(P).filter(k=>k!==cur);
    if(quiet){if(!FP.tr&&others.length){delete P[cur];cur=others[others.length-1];hist=[];redo=[];planUI();persistLocal()}}
    else{Object.assign(p,TEMPLATES.blank.make());persist();msg("nothing drawn yet, so here's a blank 12 × 12 room",3500)}}
  if(quiet)return;if(!sunBack())build();frame(false);renderCard();touchTip(1500)}
$("secF").onclick=()=>fpOpen();$("sec3").onclick=()=>fpClose();
/* while this screen is up, "rebuild the 3d" means "redraw the plan". 3d is built once, on the way out */
const _build3=build;build=function(){if(!FP.on||PREVIEW)return _build3.apply(this,arguments);syncJoins(plan());if(FP.id!==cur)fpLoad();statsLine();updUR();FP.E=null;fpAll()};
/* an empty plan, straight into drawing */
function fpNew(name){return{name,rooms:[],open:[],furn:[],art:[],ov:4,iw:1}}
function fpFresh(){FP.on=true;addPlans([fpNew("My floor plan")]);FP.on=false;startEl.hidden=true;fpOpen()}
/* ai drafts land here too. a picture you had on an empty drawing comes along */
function fpDraft(list){list.forEach(p=>fpNeat(p));const from=cur,had=P[from]&&!P[from].rooms.length&&!PREVIEW0();FP.on=true;const n=addPlans(list);FP.on=false;const to=cur;startEl.hidden=true;fgKeep(to,"rooms","ai");
  const go=()=>{fpOpen()};if(had&&from!==to)fpDB("readonly",st=>st.get(from)).then(t=>{if(t)return fpDB("readwrite",st=>st.put(Object.assign(t,{id:to}))).then(()=>fpDB("readwrite",st=>st.delete(from)))}).catch(()=>{}).then(()=>{if(P[from]&&!P[from].rooms.length){delete P[from];planUI();persistLocal()}if(FP.on&&FP.id===to&&!FP.tr)fpLoad(),fpAll()});
  go();return n}
const PREVIEW0=()=>FRESH;

/* ---------- edits: one undo step each ---------- */
/* typed: the edit is a size someone typed (or a fix), so sizes typed before stay remembered even if this one bumped them */
function fpEdit(fn,quiet,typed){const p=plan(),full=fpFull(p),kept=fpBroken(p).map(b=>p.rooms[b.i].n+b.ax);snap();const r=fn(p);
  if(r===false||r===null){hist.pop();if(redoBak)redo=redoBak;updUR();fpAll();return false}
  const lost=fpTidyOpen(p,full);if(!typed)fpForget(p,kept);fpDid();if(lost&&!quiet)msg(`${lost} door${lost>1?"s or wall pieces":" or wall piece"} lost its wall and went away · undo brings it back`,4000);return r||true}
function fpDid(){syncJoins(plan());FP.E=null;persist();statsLine();updUR();fpAll()}
const fMeta=n=>{const k=String(n).toLowerCase(),q=/bath|laundry/.test(k)?["tile","#eceef0"]:/kitchen|entry/.test(k)?["vinyl","#d9cfc0"]:/bed|closet/.test(k)?["carpet","#d8d2c8"]:/balcony|patio/.test(k)?["concrete","#b9b8b4"]:["wood","#b07a52"];return{n,f:q[0],c:FLOORS.includes(q[0])?q[1]:"#d8d2c8"}};
/* a room was drawn or grown over its neighbors: they give up that space */
function fpTake(p,r){const mine=fpMates(p,r).map(fbox);fpRooms(p).forEach(q=>{if(fpMates(p,r).includes(q.r))return;if(fpShare(q.B,mine)>.05)fpSetParts(p,q.r,fpCut(q.B.map(fbox),mine))})}
function fpPut(boxes,meta){let R=null;if(fpEdit(p=>{R=fpAdd(p,boxes,Object.assign({},meta||fMeta("room")));return R?true:false})===false){msg("no space left there");return null}
  FP.sel={t:"room",i:plan().rooms.indexOf(R.r)};fpShow(fpMates(plan(),R.r));if(R.cutBy.length)msg(`took its space out of ${R.cutBy.map(r=>r.n).join(", ")}`);return R.r}

/* ---------- snapping ---------- */
const fTol=()=>(FP.touch?15:9)/FP.z;
/* the draw tool with the steps on also picks and moves: a press inside a room is that room, a press anywhere else draws. doors can be
   picked with the door tool in hand */
const fPicks=()=>FP.tool==="sel"||FP.tool==="door"||(FP.tool==="box"&&!!FP.g);
const fGrab=h=>!!h&&(FP.tool==="sel"||h.t==="open"||(FP.tool==="box"&&!!FP.g&&!FP.box&&h.t==="room"));
/* round to 3 inches (5 cm) on an empty grid. over a picture, or zoomed in, to the inch (1 cm), since you're following real lines */
const fPic=()=>!!(FP.tr&&!FP.tr.hide);   // a picture is showing: corners are traced, see fpTrace
const fStep=()=>{const fine=FP.z>55||fPic();return MET?(fine?1:5)/CM:fine?1/12:FP.z>14?.25:.5};
const fNear=(L,v,tol)=>{let b=null,bd=tol;L.forEach(k=>{const d=Math.abs(k-v);if(d<bd){bd=d;b=k}});return b};
function fLines(o,skip){const L=fE().filter(e=>e.o===o&&!(skip&&skip(e))).map(e=>e.k);return L}
/* from: a corner this one is measured from. sizes then land on whole steps inside the walls, not between wall middles */
function fSnap(w,from,free,wall=T){if(fPic())return fSnapPic(w,from,free);const one=(o,ax)=>{const v=w[ax];if(free)return[fr4(v),false];const L=fLines(o==="x"?"v":"h").concat(FP.pts.map(p=>p[ax]));
    const k=fNear(L,v,fTol());if(k!=null)return[k,true];const st=fStep();if(from){const W=(ax==="x"?from.gx:from.gy)===false?0:wall,d=v-from[ax],s=Math.sign(d)||1,n=Math.max(0,Math.round((Math.abs(d)-W)/st)*st);return[fr4(n?from[ax]+s*(n+W):from[ax]),false]}
    return[fr4(Math.round(v/st)*st),false]};
  const[x,gx]=one("x","x"),[y,gy]=one("y","y");return{x,y,gx,gy}}
/* over a picture the pointer stays where the lines are: only its own corners pull, and lengths land on whole inches (cm) */
function fSnapPic(w,from,free){const st=MET?1/CM:1/12,one=ax=>{const v=w[ax];if(free)return fr4(v);const k=fNear(FP.pts.map(p=>p[ax]),v,Math.min(.5,fTol()));if(k!=null)return k;return fr4(from?from[ax]+Math.round((v-from[ax])/st)*st:v)};
  const x=one("x"),y=one("y"),near=(o,v)=>!free&&fE().some(e=>e.o===o&&Math.abs(v-e.k)<HT+Math.min(.3,fTol()));return{x,y,gx:near("v",x),gy:near("h",y)}}
const fTraceNow=(pts,free)=>fpTrace(plan(),pts,{tol:Math.min(.6,fTol()),free,refs:FP.tr&&FP.tr.refs||[]});
const fBoxPts=(a,b)=>{const x0=Math.min(a.x,b.x),x1=Math.max(a.x,b.x),y0=Math.min(a.y,b.y),y1=Math.max(a.y,b.y);return[{x:x0,y:y0},{x:x1,y:y0},{x:x1,y:y1},{x:x0,y:y1}]};
/* a drawn box -> walls. on the empty grid both corners sit on grid lines, inside the walls, so 12 squares is 12 ft */
function fBoxWalls(a,h){const one=(k,g)=>{const lo=Math.min(a[k],h[k]),len=Math.abs(a[k]-h[k]),grid=!a[g]&&!h[g];return grid?[fr4(lo-HT),fr4(len+T)]:[fr4(lo),fr4(len)]},[x,w]=one("x","gx"),[y,d]=one("y","gy");return{x,y,w,d}}
function fpPutTraced(raw,free){const q=fTraceNow(raw,free),B=fpPoly(q.pts);if(!B.length)return null;const r=fpPut(B[0]);if(!r)return null;
  if(FP.tr){FP.tr.refs=(FP.tr.refs||[]).concat(q.refs).slice(-400);fpKeep()}
  if(q.miss)msg(`it sits between walls you already drew, so it's ${fTxt(q.miss.got)} here. the picture says ${fTxt(q.miss.want)}. type a size to change it`,6500);return r}
/* a box of a set size: whichever edge is closest to a line pulls it there */
function fSnapBox(x,y,w,d,skip){const one=(o,v,s)=>{const L=fLines(o,skip);let b=null,bd=fTol();[0,s].forEach(q=>L.forEach(k=>{const e=k-(v+q);if(Math.abs(e)<bd){bd=Math.abs(e);b=e}}));const st=fStep();return b!=null?fr4(v+b):fr4(Math.round(v/st)*st)};return{x:one("v",x,w),y:one("h",y,d)}}
/* next corner of an odd shape: always straight across or straight down from the last one */
function fCorner(w,free){const l=FP.pts[FP.pts.length-1];if(!l)return fSnap(w,null,free);const hz=Math.abs(w.x-l.x)>=Math.abs(w.y-l.y);if(fPic()){const s=fSnapPic(w,l,free);return hz?{x:s.x,y:l.y,gx:s.gx,gy:false,hz}:{x:l.x,y:s.y,gx:false,gy:s.gy,hz}}const P=FP.pts,n=P.length;
  let way=0;for(let i=2;i<n;i++)way+=fTurn(P[i-2],P[i-1],P[i]);const back=n>1&&way&&fTurn(P[n-2],l,hz?{x:w.x,y:l.y}:{x:l.x,y:w.y})*way<0;   // turning the other way: an inside-out corner, so the inside runs half a wall longer there
  const s=fSnap(w,l,free,back?0:T);return hz?{x:s.x,y:l.y,gx:s.gx,gy:false,hz}:{x:l.x,y:s.y,gx:false,gy:s.gy,hz}}
const fTurn=(a,b,c)=>Math.sign((b.x-a.x)*(c.y-b.y)-(b.y-a.y)*(c.x-b.x));
/* inside length of side i (pts[i-1] to pts[i]) of a closed shape: normal corners take half a wall off, inside-out corners add it */
function fSideCorr(pts,i){const n=pts.length,at=k=>pts[(k+n)%n];let A=0;for(let k=0;k<n;k++){const p=at(k),q=at(k+1);A+=p.x*q.y-q.x*p.y}const w=Math.sign(A)||1;
  const c=k=>{const t=fTurn(at(k-1),at(k),at(k+1));return t===0?0:t===w?-HT:HT};return c(i-1)+c(i)}
/* drop points that don't turn, and close the loop with a corner if the ends don't line up */
function fClosed(pts){let q=pts.map(p=>({...p}));const a=q[0],z=q[q.length-1];if(Math.abs(a.x-z.x)>.004&&Math.abs(a.y-z.y)>.004){const y=q[q.length-2],hz=Math.abs(z.y-y.y)<.004;q.push(hz?{x:z.x,y:a.y}:{x:a.x,y:z.y})}
  for(let t=true;t;){t=false;for(let i=0;i<q.length&&q.length>3;i++){const p=q[(i-1+q.length)%q.length],b=q[i],c=q[(i+1)%q.length];if(fTurn(p,b,c)===0){if(c.len&&b.len)c.len=null;q.splice(i,1);t=true;break}}}
  return q}
/* typed side lengths were placed before the shape was known. now it is, so set each typed side to exactly that, inside */
function fExact(pts){const q=pts.map(p=>({...p})),C=q.map((p,i)=>i?fSideCorr(q,i):0);for(let i=1;i<q.length;i++){if(q[i].len==null)continue;const a=q[i-1],b=q[i],hz=Math.abs(b.y-a.y)<.004,ax=hz?"x":"y",s=Math.sign(b[ax]-a[ax])||1,to=fr4(a[ax]+s*(q[i].len-C[i])),old=b[ax];
    if(Math.abs(to-old)<1e-6)continue;b[ax]=to;const nx=q[(i+1)%q.length];if(i+1<q.length)nx[ax]=to}
  return q}
function fpFinish(){const pts=FP.pts;if(pts.length<3){msg("click at least 3 corners first");return}
  if(fPic()){const q=fClosed(pts),A=q.length>=4?fpArea(fpPoly(q)[0]||[]):0;FP.pts=[];fpLenClose();if(A<1){msg("that shape has no inside. try again, going around the room");fpAll();return}FP.tool=FP.g?fgTool():"sel";fpPutTraced(q);fpFocus();return}
  const q=fExact(fClosed(pts)),B=q.length>=4?fpPoly(q):[];FP.pts=[];fpLenClose();
  if(!B.length||fpArea(B[0])<1){msg("that shape has no inside. try again, going around the room");fpAll();return}FP.tool=FP.g?fgTool():"sel";fpPut(B[0]);fpFocus()}

/* ---------- picture underneath: kept in this browser only ---------- */
const fpDB=(mode,fn)=>new Promise((ok,no)=>{try{const r=indexedDB.open("apt3d-trace",1);r.onupgradeneeded=()=>r.result.createObjectStore("t",{keyPath:"id"});
  r.onsuccess=()=>{const db=r.result,tx=db.transaction("t",mode),q=fn(tx.objectStore("t"));tx.oncomplete=()=>{db.close();ok(q&&q.result)};tx.onerror=tx.onabort=()=>{db.close();no(tx.error)}};r.onerror=()=>no(r.error)}catch(e){no(e)}});
let fpSaveT=null;
function fpKeep(){clearTimeout(fpSaveT);const t=FP.tr,id=FP.id;if(!t)return;fpSaveT=setTimeout(()=>{const o=Object.assign({},t,{id,at:Date.now()});delete o.url;fpDB("readwrite",st=>st.put(o)).catch(()=>msg("couldn't keep the picture in this browser. it works until you close the page",4000))},300)}
function fpUse(t){if(FP.tr&&FP.tr.url)URL.revokeObjectURL(FP.tr.url);t.url=URL.createObjectURL(t.blob);FP.tr=t;$("fpI").setAttribute("href",t.url)}
function fpPic(file){if(!file)return;if(/pdf/i.test(file.type)||/\.pdf$/i.test(file.name||"")){msg("pdfs don't open here. take a screenshot of the plan and add that",5000);return}
  if(file.size>40e6){msg("that picture is too big (over 40 MB)");return}
  const url=URL.createObjectURL(file),img=new Image();img.onerror=()=>{URL.revokeObjectURL(url);msg("couldn't read that picture. try a jpg, a png or a screenshot",4000)};
  img.onload=()=>{const W0=img.naturalWidth||img.width,H0=img.naturalHeight||img.height,k=Math.min(1,2600/Math.max(W0,H0)),c=document.createElement("canvas");c.width=Math.max(1,Math.round(W0*k));c.height=Math.max(1,Math.round(H0*k));
    const g=c.getContext("2d");g.fillStyle="#fff";g.fillRect(0,0,c.width,c.height);g.drawImage(img,0,0,c.width,c.height);URL.revokeObjectURL(url);
    c.toBlob(b=>{if(!b){msg("couldn't read that picture");return}const p=plan(),q=p.rooms.length?bounds():null,s=q?Math.max((q.x1-q.x0)/c.width,(q.y1-q.y0)/c.height):36/Math.max(c.width,c.height);
      FP.gone=null;fpUse({blob:b,W:c.width,H:c.height,s,rot:0,op:.6,cx:q?(q.x0+q.x1)/2:c.width*s/2,cy:q?(q.y0+q.y1)/2:c.height*s/2,scaled:false});FP.trH=[];FP.trR=[];FP.skip=false;fpKeep();if(FP.g){FP.path="pic";FP.g="size";fgKeep(FP.id,"size","pic");fgCard()}fpFit();fpTool("pic")},"image/jpeg",.9)};
  img.src=url}
/* off it goes, but undo brings it back. the saved copy is only marked, and cleared for good the next time this plan is opened here */
function fpNoPic(){const t=FP.tr;if(!t)return;FP.gone={t,H:FP.trH,at:hist.length};FP.tr=null;FP.trH=[];FP.trR=[];clearTimeout(fpSaveT);const o=Object.assign({},t,{id:FP.id,at:Date.now(),gone:1});delete o.url;fpDB("readwrite",st=>st.put(o)).catch(()=>{});
  if(FP.tool==="pic")FP.tool="sel";fpLenClose();FP.rule=false;fpAll();msg("picture removed, your rooms stay · undo brings it back",3500)}
const fGone=()=>!FP.tr&&FP.gone&&FP.gone.at===hist.length;
function fpPicReturn(){const g=FP.gone;FP.gone=null;g.t.url=null;fpUse(g.t);FP.trH=g.H;fpKeep();fpTool("pic");msg("picture is back")}
/* the picture: center cx,cy, turned by rot, s feet per dot across and sy down (older saved ones only have s).
   spots on it (the ruler's ends) are kept in dots from its middle, so they stay on the same line whatever its size */
const fSy=t=>t.sy||t.s;
const fRot=(t,x,y)=>{const a=t.rot*Math.PI/180,c=Math.cos(a),s=Math.sin(a);return{x:x*c-y*s,y:x*s+y*c}};
const fPw=(t,u,v)=>{const q=fRot(t,u*t.s,v*fSy(t));return{x:t.cx+q.x,y:t.cy+q.y}};
const fPu=(t,w)=>{const q=fRot({rot:-t.rot},w.x-t.cx,w.y-t.cy);return{u:q.x/t.s,v:q.y/fSy(t)}};
const fRule=t=>t.rl||(t.rl={a:{u:-t.W*.25,v:0},b:{u:t.W*.25,v:0}});
const fRuleW=t=>{const r=fRule(t);return[fPw(t,r.a.u,r.a.v),fPw(t,r.b.u,r.b.v)]};
const fOnPic=(t,w)=>{const q=fPu(t,w);return Math.abs(q.u)<=t.W/2&&Math.abs(q.v)<=t.H/2};
const fPicState=t=>({cx:t.cx,cy:t.cy,s:t.s,sy:t.sy,rot:t.rot,scaled:t.scaled,rl:clone(fRule(t)),refs:t.refs});
const fpPicMark=()=>{FP.trH.push(fPicState(FP.tr));if(FP.trH.length>60)FP.trH.shift();FP.trR=[]};
function fpPicBack(from,to){if(!FP.tr||!from.length)return false;to.push(fPicState(FP.tr));Object.assign(FP.tr,from.pop());fpKeep();fpLenClose();fpAll();return true}
/* the ruler sits on a wall and its real length was typed: size the picture to that, and level a photo that was a little crooked.
   one: only stretch it the way the ruler runs */
function fpScale(L){const t=FP.tr;if(!t||!(L>0))return;const[a,b]=fRuleW(t),dx=b.x-a.x,dy=b.y-a.y,len=Math.hypot(dx,dy);if(len<1e-6)return;const f=L/len,had=t.scaled,r=fRule(t),px=len*FP.z;if(had&&Math.abs(f-1)<1e-5)return;
  if(!had){const n=(r.moved||"").length;if(!n||(n<2&&Math.min(Math.abs(dx),Math.abs(dy))>len*.021)){msg(n?"drag the other orange end onto the wall too":"drag both orange ends onto a wall first");fpAll();return}}   // typed too early: the picture would come out the wrong size, or tilted
  fpPicMark();
  let off=0;if(FP.one&&had){if(Math.abs(r.b.u-r.a.u)*t.s>=Math.abs(r.b.v-r.a.v)*fSy(t)){t.sy=fSy(t);t.s*=f}else t.sy=fSy(t)*f}
  else{const ang=Math.atan2(dy,dx)*180/Math.PI;off=ang-Math.round(ang/90)*90;if(Math.abs(off)<1.2||Math.abs(off)>12)off=0;if(t.sy)t.sy*=f;t.s*=f;t.rot=fr4(t.rot-off)}
  const q=fRot(t,r.a.u*t.s,r.a.v*fSy(t));t.cx=a.x-q.x;t.cy=a.y-q.y;t.scaled=true;t.refs=[];fpKeep();const has=plan().rooms.length;
  const slip=2/px*Math.max(t.W*t.s,t.H*fSy(t));   // two dots off on screen, across the whole picture
  if(FP.g==="size"){FP.g="rooms";fgKeep(FP.id,"rooms","pic");FP.tool="box"}if(!had)fpFit();if(!has)FP.tool="box";fpAll();
  msg(`picture sized${off?" and straightened":""}. ${has?"now drag it so it lines up with your rooms":had?"keep drawing on top":"now draw rooms on top of it"}${slip>.6?". that was a short wall, so check it on a longer one":""}`,4500)}
function fpSpin(deg){const t=FP.tr;fpPicMark();t.rot=((t.rot+deg)%360+360)%360;t.refs=[];fpKeep();fpAll()}
/* pull a corner: bigger or smaller, the opposite corner stays put. pull a side: only that way */
function fpPicSize(D,w){const t=FP.tr,o=D.t0,W0=t.W*o.s,H0=t.H*(o.sy||o.s),l=fRot({rot:-o.rot},w.x-D.opp.x+D.gx,w.y-D.opp.y+D.gy);let fx=1,fy=1;
  if(D.hx&&D.hy){const cx=D.hx*W0,cy=D.hy*H0;fx=fy=Math.max(.04,(l.x*cx+l.y*cy)/(cx*cx+cy*cy))}else if(D.hx)fx=Math.max(.04,l.x*D.hx/W0);else fy=Math.max(.04,l.y*D.hy/H0);
  t.s=o.s*fx;if(o.sy||fx!==fy)t.sy=(o.sy||o.s)*fy;else delete t.sy;const q=fRot(t,-D.hx*t.W/2*t.s,-D.hy*t.H/2*fSy(t));t.cx=D.opp.x-q.x;t.cy=D.opp.y-q.y}
/* the x sits just past the corner that is top right on screen, and stays in view when you zoom in */
const fXAt=()=>{const t=FP.tr,[W,H]=fWH(),c=FHS.slice(0,4).map(([a,b])=>fPw(t,a*t.W/2,b*t.H/2)).sort((a,b)=>(b.x-b.y)-(a.x-a.y))[0],o=FP.touch||TOUCH?26:22;return[Math.max(24,Math.min(W-(W>700?340:24),X(c.x)+o)),Math.max(W>700?88:112,Math.min(H-40,Y(c.y)-o))]};
const FHS=[[-1,-1],[1,-1],[1,1],[-1,1],[0,-1],[1,0],[0,1],[-1,0]];
/* what's under the pointer on the picture: a ruler end, a handle, the picture, or nothing */
function fPicHit(w){const t=FP.tr,R=FP.touch?26:14,far=q=>Math.hypot(X(q.x)-w.px,Y(q.y)-w.py),[xx,xy]=fXAt();if(Math.hypot(xx-w.px,xy-w.py)<(FP.touch?22:14))return{k:"x"};const e=fRuleW(t).map(far);if(Math.min(...e)<R)return{k:"rl",end:e[0]<=e[1]?"a":"b"};
  let b=null,bd=R;FHS.forEach(([hx,hy])=>{const d=far(fPw(t,hx*t.W/2,hy*t.H/2));if(d<bd){bd=d;b={k:"size",hx,hy}}});return b||(fOnPic(t,w)?{k:"pic"}:null)}
/* the length box rides along under the ruler */
function fpRuleBox(){const f=$("fpLen"),t=FP.tr,i=$("fpLenI");if(FP.tool!=="pic"||!t||t.hide){if(FP.rule){FP.rule=false;fpLenClose()}return}
  const[a,b]=fRuleW(t),[W,H]=fWH(),v=t.scaled?fTxt(Math.hypot(a.x-b.x,a.y-b.y)):"",clean=!FP.rule||i.value===FP.ask;
  if(!FP.rule||f.hidden){FP.rule=true;f.hidden=false;$("fpLenL").textContent="how long is it for real?";i.placeholder=MET?"3.53 m":"12' 3";i.value="";FP.ask=""}
  if(clean&&i.value!==v){i.value=v;if(document.activeElement===i)i.select()}if(clean)FP.ask=v;fpAskFn=fpScale;
  const vert=Math.abs(a.y-b.y)>Math.abs(a.x-b.x),mx=(X(a.x)+X(b.x))/2,my=(Y(a.y)+Y(b.y))/2,low=W<=700?H*.62:H-20;f.style.left=n1(Math.max(116,Math.min(W-116,mx+(vert?128:0))))+"px";f.style.top=n1(Math.max(W<=700?100:70,Math.min(low-92,my+(vert?-40:22))))+"px"}

/* ---------- view ---------- */
function fpFit(){const[W,H]=fWH(),p=plan();let b=p.rooms.length?bounds():null;const t=FP.tr;
  if(t&&!t.hide){const a=t.rot*Math.PI/180,c=Math.abs(Math.cos(a)),s=Math.abs(Math.sin(a)),iw=t.W*t.s,ih=t.H*fSy(t),w=(iw*c+ih*s)/2,h=(iw*s+ih*c)/2,q={x0:t.cx-w,y0:t.cy-h,x1:t.cx+w,y1:t.cy+h};b=b?{x0:Math.min(b.x0,q.x0),y0:Math.min(b.y0,q.y0),x1:Math.max(b.x1,q.x1),y1:Math.max(b.y1,q.y1)}:q}
  if(!b)b={x0:-2,y0:-2,x1:28,y1:20};
  const side=matchMedia("(max-height:500px) and (min-width:560px)").matches,phone=W<=700&&!side,L=phone||side?16:40,Rr=phone?16:side?326:TOUCH?370:350,Tp=phone?(FP.g?96:60):side?60:76,B=phone?H*FP.sh()+18:side?14:64;FP.z=Math.max(4,Math.min(120,Math.min((W-L-Rr)/(b.x1-b.x0+1),(H-Tp-B)/(b.y1-b.y0+1))));
  FP.ox=L+(W-L-Rr)/2-(b.x0+b.x1)/2*FP.z;FP.oy=Tp+(H-Tp-B)/2-(b.y0+b.y1)/2*FP.z}
function fpZoom(f,px,py){const z=Math.max(4,Math.min(260,FP.z*f));f=z/FP.z;FP.ox=px-(px-FP.ox)*f;FP.oy=py-(py-FP.oy)*f;FP.z=z;fpSoon()}
/* bring a spot into view if it isn't already */
function fpShow(at){if(!at.length)return;const[W,H]=fWH(),phone=W<=700,x0=X(Math.min(...at.map(b=>b.x))),x1=X(Math.max(...at.map(b=>b.x+b.w))),y0=Y(Math.min(...at.map(b=>b.y))),y1=Y(Math.max(...at.map(b=>b.y+b.d)));if(x0<10||y0<70||x1>W-(phone?10:350)||y1>H*(phone?.54:1)-10)fpFit()}
let fpRaf=0;const fpSoon=()=>{if(!fpRaf)fpRaf=requestAnimationFrame(()=>{fpRaf=0;if(FP.on)fpDraw()})};
const fpAll=()=>{if(!FP.on)return;fpValid();fpEl.dataset.g=FP.g||"";fgCard();fpDraw();fpSide()};
function fpValid(){const s=FP.sel,p=plan();if(FP.g==="start"&&FP.back&&p.rooms.length){FP.g=FP.back;FP.back=null;FP.tool=fgTool();fgKeep(FP.id,FP.g,FP.path)}   // undo emptied the plan, then redo filled it again
  if(!p.rooms.length&&(FP.g==="doors"||FP.g==="check"||(FP.g==="size"&&FP.path!=="pic"))){{const was=FP.g;FP.g=FP.path==="shape"?"start":"rooms";FP.back=FP.g==="start"?was:null}FP.tool=fgTool();FP.sel=null;fgKeep(FP.id,FP.g,FP.path);return}if(!s)return;if(s.t==="room"&&!p.rooms[s.i])FP.sel=null;if(s.t==="open"&&(!p.open[s.i]||p.open[s.i].jn))FP.sel=null;if(s.t==="wall"&&!fpSpan(fE(),s.o,s.k,s.c,.02))FP.sel=null}

/* ---------- drawing ---------- */
const fRect=(x,y,w,d)=>`M${n1(X(x))} ${n1(Y(y))}h${n1(w*FP.z)}v${n1(d*FP.z)}h${n1(-w*FP.z)}z`;
const fTag=(x,y,t,sz,cls)=>`<text x="${n1(x)}" y="${n1(y)}" font-size="${sz}" class="${cls||""}">${esc(t)}</text>`;
const fChip=(x,y,t,cls,attr)=>{const w=t.length*6.7+16;return`<g class="fpc ${cls||""}" ${attr||""}><rect x="${n1(x-w/2)}" y="${n1(y-11)}" width="${n1(w)}" height="22" rx="11"/>${fTag(x,y,t,12)}</g>`};
function fWalls(p){const hs={},vs={},add=(m,k,a,b)=>(m[k.toFixed(2)]=m[k.toFixed(2)]||[]).push([a,b]),out=[];
  p.rooms.forEach(r=>{add(hs,r.y,r.x,r.x+r.w);add(hs,r.y+r.d,r.x,r.x+r.w);add(vs,r.x,r.y,r.y+r.d);add(vs,r.x+r.w,r.y,r.y+r.d)});
  [["h",hs],["v",vs]].forEach(([o,m])=>Object.entries(m).forEach(([k,l])=>{l.sort((a,b)=>a[0]-b[0]);const g=[];l.forEach(([a,b])=>{const t=g[g.length-1];if(t&&a<=t[1]+.01)t[1]=Math.max(t[1],b);else g.push([a,b])});g.forEach(([a,b])=>out.push({o,k:+k,a,b}))}));return out}
function fOpenSvg(d,ghost){const h=d.o==="h",z=FP.z,th=Math.max(3,T*z),a=d.c-d.w/2,b=d.c+d.w/2,P=(al,off)=>h?`${n1(X(al))} ${n1(Y(d.k)+off)}`:`${n1(X(d.k)+off)} ${n1(Y(al))}`;
  if(d.t==="window")return`<path class="fpw" d="M${P(a,-th/2)}L${P(b,-th/2)}L${P(b,th/2)}L${P(a,th/2)}Z"/><path class="fpwl" d="M${P(a,0)}L${P(b,0)}"/>`;
  if(d.t!=="door")return`<path class="fpn" d="M${P(a,0)}L${P(b,0)}"/>`;
  const leaf=(c,w,hg)=>{const s=(d.s||1),H=c+hg*w/2,E=c-hg*w/2,q=h?(s*-hg>0?0:1):(s*-hg>0?1:0);return`<path class="fpd" d="M${P(H,0)}L${P(H,s*w*z)}A${n1(w*z)} ${n1(w*z)} 0 0 ${q} ${P(E,0)}"/>`};
  return d.pair?leaf(d.c-d.w/4,d.w/2,-1)+leaf(d.c+d.w/4,d.w/2,1):leaf(d.c,d.w,d.hg||1)}
function fpDraw(){const p=plan(),[W,H]=fWH(),z=FP.z,t=FP.tr;
  {const g=MET?.5/.3048:1,st=z*g>=9?g:g*(MET?2:5);let d="";for(let x=Math.ceil(-FP.ox/z/st)*st;X(x)<W;x+=st)d+=`M${Math.round(X(x))+.5} 0V${n1(H)}`;for(let y=Math.ceil(-FP.oy/z/st)*st;Y(y)<H;y+=st)d+=`M0 ${Math.round(Y(y))+.5}H${n1(W)}`;$("fpG").innerHTML=`<path d="${d}"/>`}
  const im=$("fpI");im.style.display=t&&!t.hide?"":"none";
  if(t){im.setAttribute("x",-t.W/2);im.setAttribute("y",-t.H/2);im.setAttribute("width",t.W);im.setAttribute("height",t.H);im.setAttribute("opacity",FP.tool==="pic"&&!t.scaled?1:t.op);im.setAttribute("transform",`translate(${X(t.cx).toFixed(2)} ${Y(t.cy).toFixed(2)}) rotate(${t.rot}) scale(${(t.s*z).toFixed(6)} ${(fSy(t)*z).toFixed(6)})`)}
  const R=fpRooms(p),pic=t&&!t.hide,dim=FP.tool==="pic"&&pic,out=[`<g class="${dim?"matchd":""}">`];   // matching the picture: only the walls show, so its lines stay readable
  if(!dim)R.forEach(({r,B})=>out.push(`<path d="${B.map(b=>fRect(b.x,b.y,b.w,b.d)).join("")}" fill="${hex(r.c)||"#d8d2c8"}" fill-opacity="${pic?.3:.5}"/>`));
  const cuts=(p.open||[]),pc=[];
  fWalls(p).forEach(L=>{let at=L.a-HT;const e=L.b+HT,seg=(a,b)=>{if(b-a>.004){const th=Math.max(3/z,T);pc.push(L.o==="h"?fRect(a,L.k-th/2,b-a,th):fRect(L.k-th/2,a,th,b-a))}};
    cuts.filter(d=>d.o===L.o&&Math.abs(d.k-L.k)<.3&&d.c>=L.a-.01&&d.c<=L.b+.01).sort((a,b)=>a.c-b.c).forEach(d=>{const a=d.c-d.w/2,b=d.c+d.w/2;if(!(d.jn&&a<L.a+.02))seg(at,Math.max(at,a));at=d.jn&&b>L.b-.02?e:Math.max(at,Math.min(e,b))});seg(at,e)});
  out.push(`<path class="fpwall" d="${pc.join("")}"/>`);
  if(!dim)cuts.forEach(d=>{if(!d.jn)out.push(fOpenSvg(d))});
  const sr=fPicks()?fRoom():null;
  if(!dim)R.forEach(({r,B})=>{const b=B.reduce((a,q)=>q.w*q.d>a.w*a.d?q:a),nm=String(r.n||"room"),w=(b.w-T)*z-6,h=(b.d-T)*z-4,s=B.length>1?fmtArea(roomArea(p,r)):`${fTxt(ISZ(b.w))} × ${fTxt(ISZ(b.d))}`,cx=X(b.x+b.w/2),cy=Y(b.y+b.d/2);if(sr===r&&(w<190||h<110))return;   // picked and small: its size tags need the space, and the panel shows its name
    const fs=[14,12,10].find(q=>nm.length*q*.58<w&&q*1.2<h);if(!fs)return;const two=s.length*(fs-2)*.55<w&&fs*2.5<h;out.push(fTag(cx,two?cy-fs*.55:cy,nm,fs,"nm"));if(two)out.push(fTag(cx,cy+fs*.75,s,Math.max(10,fs-2),"sz"))});
  out.push("</g>");$("fpR").innerHTML=out.join("");fpOver()}
/* what changes while the pointer moves: selection, sizes, the shape being drawn */
function fpOver(){const p=plan(),z=FP.z,o=[],s=FP.sel,E=fE(),tool=FP.tool;
  const wallPath=(e,th)=>e.o==="h"?fRect(e.a,e.k-th/2,e.b-e.a,th):fRect(e.k-th/2,e.a,th,e.b-e.a);
  /* mistakes. on the check step all of them, otherwise only rooms that don't fit together */
  if(tool!=="pic"&&!FP.drag&&FP.g!=="start"&&FP.g!=="size")fCheck().forEach(c=>{const wall=/gap|overlap|double|hole/.test(c.t);if(!(c.hard||c.t==="hole"||FP.mark===c.id)||(FP.g!=="check"&&!/gap|overlap/.test(c.t)))return;
    c.at.forEach(q=>{const m=5/z;o.push(`<path class="${wall?"fpbad":"fpmay"}${FP.mark===c.id?" on":""}" d="${fRect(q.x-(q.w<m?m/2:0),q.y-(q.d<m?m/2:0),Math.max(q.w,m),Math.max(q.d,m))}"/>`)})});
  FP.dims=[];
  const dims=B=>fpShape(B).forEach(e=>{const L=fpLenIn(e),px=(e.b-e.a)*z,t=fTxt(L),need=e.o==="h"?t.length*6.7+18:26;if(px<need)return;const op=e.o==="v"&&e.s<0&&FP.dims.find(q=>q.o==="v"&&q.s>0&&q.k<e.k&&Math.abs(fpLenIn(q)-L)<.01);if(op&&(e.k-op.k)*z<t.length*13.4+30)return;   // same size on both sides and no space for two tags: one is enough
    const m=(e.a+e.b)/2,off=e.s*16;
    const i=FP.dims.push(e)-1;o.push(fChip(e.o==="h"?X(m):X(e.k)+(e.s>0?1:-1)*(t.length*3.35+12),e.o==="h"?Y(e.k)+off:Y(m),t,"dim",`data-dim="${i}"`))});
  if(!s&&FP.hot!=null&&fPicks()&&p.rooms[FP.hot])o.push(`<path class="fpsel" d="${fpShape(fpMates(p,p.rooms[FP.hot])).map(e=>wallPath({...e,a:e.a-HT,b:e.b+HT},Math.max(5/z,T))).join("")}"/>`);
  if(s&&s.t==="room"){const r=p.rooms[s.i];if(r){const B=fpMates(p,r);o.push(`<path class="fpsel" d="${fpShape(B).map(e=>wallPath({...e,a:e.a-HT,b:e.b+HT},Math.max(4/z,T))).join("")}"/>`);if(fPicks()&&!FP.box&&!(FP.drag&&FP.drag.k==="room"))dims(B)}}
  if(s&&s.t==="wall"){const w=fpSpan(E,s.o,s.k,s.c,.02);if(w){o.push(`<path class="fpsel" d="${wallPath(w,Math.max(7/z,T*1.3))}"/>`);w.sides.forEach(e=>{const v=fAcross(fpMates(p,e.r),e);if(v==null)return;const t=fTxt(v),mid=(w.a+w.b)/2,d=e.s*Math.min(Math.max(30,v*z/2),90);
      o.push(fChip(e.o==="h"?X(mid):X(e.k)+d,e.o==="h"?Y(e.k)+d:Y(mid),t,"live"))})}}
  if(s&&s.t==="open"){const d=p.open[s.i];if(d){const a=d.c-d.w/2,m=Math.max(9/z,T*1.6);o.push(`<path class="fpselo" d="${d.o==="h"?fRect(a,d.k-m/2,d.w,m):fRect(d.k-m/2,a,m,d.w)}"/>`);const w=fpSpan(E,d.o,d.k,d.c);
      if(w&&!d.nowall)[[w.a+HT,a],[d.c+d.w/2,w.b-HT]].forEach(([q,r2])=>{if((r2-q)*z<34)return;const m2=(q+r2)/2;o.push(fChip(d.o==="h"?X(m2):X(d.k),d.o==="h"?Y(d.k):Y(m2),fTxt(r2-q),"live"))})}}
  const h=FP.h,guide=q=>{if(!q)return;const[W,H]=fWH();if(q.gx)o.push(`<path class="fpgd" d="M${n1(X(q.x))} 0V${n1(H)}"/>`);if(q.gy)o.push(`<path class="fpgd" d="M0 ${n1(Y(q.y))}H${n1(W)}"/>`)};
  const dot=(q,c,R)=>o.push(`<circle class="fpdot ${c||""}" cx="${n1(X(q.x))}" cy="${n1(Y(q.y))}" r="${R||5}"/>`);
  if(tool==="box"){guide(h);if(FP.box&&h){const b=FP.box,pc=fPic(),q=pc?{x:Math.min(b.x,h.x),y:Math.min(b.y,h.y),w:Math.abs(b.x-h.x),d:Math.abs(b.y-h.y)}:fBoxWalls(b,h);let w=q.w-T,d=q.d-T;
      if(pc){w=q.w;d=q.d;if(w>.8&&d>.8){const e=fTraceNow(fBoxPts(b,h),FP.free).pts;w=Math.abs(e[1].x-e[0].x)-T;d=Math.abs(e[2].y-e[1].y)-T}}
      o.push(`<path class="fpnew" d="${fRect(q.x,q.y,q.w,q.d)}"/>`);if(w>0&&d>0)o.push(fChip(X(q.x+q.w/2),Y(q.y)-16,fTxt(w),"live"),fChip(X(q.x+q.w)+38,Y(q.y+q.d/2),fTxt(d),"live"))}if(h)dot(h)}
  if(tool==="poly"){const q=FP.pts.concat(h&&!FP.near&&FP.pts.length?[h]:[]);guide(h);if(FP.pts.length){const L=q.concat(FP.near?[FP.pts[0]]:[]);o.push(`<path class="fpnew ln" d="M${L.map(v=>`${n1(X(v.x))} ${n1(Y(v.y))}`).join("L")}"/>`);
      const C=q.length>=3?q:null;q.forEach((b,i)=>{if(!i)return;const a=q[i-1],len=Math.abs(b.x-a.x)+Math.abs(b.y-a.y);if(len*z<44)return;let v=b.len;if(v==null)v=fPic()?len:Math.max(0,len+(C?fSideCorr(fClosed(q),Math.min(i,fClosed(q).length-1)):-T));const hz=Math.abs(a.y-b.y)<.004;o.push(fChip(X((a.x+b.x)/2)+(hz?0:36),Y((a.y+b.y)/2)-(hz?16:0),fTxt(v),"live"))});
      FP.pts.forEach((v,i)=>dot(v,i?"":"first"+(FP.near?" hot":""),i?4:FP.near?11:8))}else if(h)dot(h)}
  if(tool==="split"&&FP.cut){const c=FP.cut;o.push(`<path class="fpcut" d="${c.o==="v"?`M${n1(X(c.k))} ${n1(Y(c.a))}V${n1(Y(c.b))}`:`M${n1(X(c.a))} ${n1(Y(c.k))}H${n1(X(c.b))}`}"/>`);c.l.forEach(q=>o.push(fChip(X(q.x),Y(q.y),fTxt(q.v),"live")))}
  if(tool==="door"&&FP.ghost)o.push(`<g class="fpgh"><path class="fpselo" d="${FP.ghost.o==="h"?fRect(FP.ghost.c-FP.ghost.w/2,FP.ghost.k-HT,FP.ghost.w,T):fRect(FP.ghost.k-HT,FP.ghost.c-FP.ghost.w/2,T,FP.ghost.w)}"/>${fOpenSvg(FP.ghost)}</g>`);
  if(tool==="drop"&&FP.drop&&h){const d=FP.drop;o.push(`<path class="fpnew" d="${fRect(h.x,h.y,d.w,d.d)}"/>`,fChip(X(h.x+d.w/2),Y(h.y+d.d/2),d.n,"live"))}
  if(tool==="pic"&&FP.tr&&!FP.tr.hide){const t=FP.tr,c=FHS.map(([a,b])=>fPw(t,a*t.W/2,b*t.H/2)),[a,b]=fRuleW(t),ax=X(a.x),ay=Y(a.y),bx=X(b.x),by=Y(b.y),L=Math.hypot(bx-ax,by-ay)||1,ux=(bx-ax)/L,uy=(by-ay)/L,R=FP.touch||TOUCH?10:8;
    o.push(`<path class="fpfr" d="M${c.slice(0,4).map(q=>`${n1(X(q.x))} ${n1(Y(q.y))}`).join("L")}Z"/>`);
    c.forEach((q,i)=>o.push(i<4?`<rect class="fph" x="${n1(X(q.x)-R*.8)}" y="${n1(Y(q.y)-R*.8)}" width="${n1(R*1.6)}" height="${n1(R*1.6)}" rx="3"/>`:`<rect class="fph sd" x="${n1(X(q.x)-(i%2?R*.45:R*1.3))}" y="${n1(Y(q.y)-(i%2?R*1.3:R*.45))}" width="${n1(i%2?R*.9:R*2.6)}" height="${n1(i%2?R*2.6:R*.9)}" rx="3"/>`));
    let tk="";const nT=Math.max(2,Math.min(40,Math.round(L/14)));for(let i=1;i<nT;i++){const m=i%5?5:9,x=ax+(bx-ax)*i/nT,y=ay+(by-ay)*i/nT;tk+=`M${n1(x)} ${n1(y)}l${n1(uy*m)} ${n1(-ux*m)}`}
    o.push(`<path class="fpcal bg" d="M${n1(ax)} ${n1(ay)}L${n1(bx)} ${n1(by)}"/><path class="fpcal" d="M${n1(ax)} ${n1(ay)}L${n1(bx)} ${n1(by)}"/><path class="fpcal tk" d="${tk}"/>`);
    [[ax,ay],[bx,by]].forEach(([x,y])=>o.push(`<circle class="fpend" cx="${n1(x)}" cy="${n1(y)}" r="${R+4}"/><path class="fpend x" d="M${n1(x-uy*(R+9))} ${n1(y+ux*(R+9))}L${n1(x+uy*(R+9))} ${n1(y-ux*(R+9))}"/>`));
    const[x,y]=fXAt(),r=FP.touch||TOUCH?15:12;o.push(`<g class="fpxb"><title>remove the picture · delete</title><circle cx="${n1(x)}" cy="${n1(y)}" r="${r}"/><path d="M${n1(x-4.5)} ${n1(y-4.5)}l9 9M${n1(x+4.5)} ${n1(y-4.5)}l-9 9"/></g>`)}
  if(tool==="join"&&s)fpRooms(p).forEach(q=>{if(fpMates(p,p.rooms[s.i]).includes(q.r))return;if(fTouch(p,p.rooms[s.i],q.r))o.push(`<path class="fpcan" d="${q.B.map(b=>fRect(b.x,b.y,b.w,b.d)).join("")}"/>`)});
  fpEl.classList.toggle("lens",!!FP.lens);if(FP.lens){const L=FP.lens,R=58,[W]=fWH(),cx=Math.max(R+6,Math.min(W-R-6,L.x)),cy=L.y-108<R+4?L.y+108:L.y-108;o.push(`<clipPath id="fpLc"><circle cx="${n1(cx)}" cy="${n1(cy)}" r="${R}"/></clipPath><circle class="fplz" cx="${n1(cx)}" cy="${n1(cy)}" r="${R}"/><g clip-path="url(#fpLc)"><g transform="translate(${n1(cx)} ${n1(cy)}) scale(2.4) translate(${n1(-L.x)} ${n1(-L.y)})"><use href="#fpA"/></g><path class="fpx" d="M${n1(cx-R)} ${n1(cy)}h${2*R}M${n1(cx)} ${n1(cy-R)}v${2*R}"/></g><circle class="fplr" cx="${n1(cx)}" cy="${n1(cy)}" r="${R}"/>`)}
  $("fpO").innerHTML=o.join("");fpRuleBox()}
const fTouch=(p,r,q)=>{const A=fpMates(p,r).map(fbox),B=fpMates(p,q).map(fbox);return fpParts(fpMask([A,B],(x,y)=>fin(A,x,y)||fin(B,x,y))).length===1};

/* ---------- side panel ---------- */
const FNAMES=["living","kitchen","bedroom","bath","closet","hall","dining","laundry","entry","balcony"];
/* rooms to drop in, at an everyday size (inside, feet) */
const FDROP=[["bedroom",12,11],["bath",8,5],["kitchen",10,9],["living",16,13],["closet",6,2.5],["hall",10,3.5],["laundry",6,3],["entry",6,5],["dining",11,10],["balcony",10,5]];
const fDropSz=v=>T+(MET?Math.round(v*CM/10)*10/CM:v);
const fDim=(f,l,v,inl)=>`<div class="fdim${inl?" in":""}"><label for="fd-${f}">${l}</label><div class="fst"><button data-n="${f}" data-v="-1" aria-label="${l} smaller">−</button><input id="fd-${f}" data-l="${f}" value="${esc(fTxt(v))}" autocomplete="off" enterkeyhint="done"><button data-n="${f}" data-v="1" aria-label="${l} bigger">+</button></div></div>`;
/* floor and color of a room */
const fLook=(r,i)=>`<div class="flook"><select data-rf="${i}" aria-label="floor of ${esc(r.n)}">${FLOORS.map(v=>`<option${floorOf(r)===v?" selected":""}>${v}</option>`).join("")}</select><input type="color" data-rc="${i}" value="${hex(r.c)||"#d8d2c8"}" aria-label="floor color of ${esc(r.n)}" title="floor color"></div>`;
const fSeg=(a,cur2,L)=>`<div class="useg" role="group">${L.map(([v,t])=>`<button data-a="${a}" data-v="${v}" class="${String(cur2)===String(v)?"on":""}" aria-pressed="${String(cur2)===String(v)}">${t}</button>`).join("")}</div>`;
const fMoreB=t=>`<button data-a="more" class="fmo${FP.more?" on":""}" aria-expanded="${FP.more}">${t}</button>`;
const fHead=(ti,x)=>`<div class="fh"><h2>${ti}</h2>${x?'<button data-a="none" aria-label="close" class="fx">✕</button>':""}</div>`;
const fUnits=()=>fSeg("unit",MET?"m":"ft",[["ft","ft"],["m","m"]]);
const fUn=n=>/^room( \d+)?$/i.test(n||"");   // still has no real name
/* gray sizes in the steps: nobody typed them yet. a traced picture has real sizes already */
const fGuess=(r,ax)=>!!FP.g&&FP.path!=="pic"&&!r.j&&!(r.ms&&r.ms[ax]!=null);
/* every room on one line: name, width × depth, more */
const fRows=(p,R)=>`<ul class="flist">${R.map(q=>{const r=q.r,i=q.i,sz=(f,ax,l)=>`<input data-l="r${f}:${i}" value="${esc(fTxt(fpInside(r,ax)))}" autocomplete="off" enterkeyhint="next"${fGuess(r,ax)?' class="gs"':""} aria-label="${l} of ${esc(r.n)}${fGuess(r,ax)?", a guess":""}" title="${l}">`;
  return`<li data-row="${i}"${FP.hot===i?' class="on"':""}><input class="frn" data-l="rn:${i}" value="${esc(r.n)}" maxlength="40" aria-label="room name">${q.B.length>1?`<span class="fodd">${esc(fmtArea(roomArea(p,r)))}</span>`:`${sz("w","w","width")}<i>×</i>${sz("d","d","depth")}`}<button data-a="pick" data-v="${i}" aria-label="more for ${esc(r.n)}" title="name, shape, split, join, delete">${fI('<path d="M9 5l7 7-7 7"/>')}</button></li>`}).join("")}</ul>`;
const fDrops=()=>`<h4>add a room</h4><div class="fchips scr">${FDROP.map((d,i)=>`<button data-a="drop" data-v="${i}">${d[0]}</button>`).join("")}</div>`;
const fKinds=()=>fSeg("kind",FP.kind,[["door","door"],["window","window"],["opening","opening"],["nowall","no wall"]])+`<p class="note">${FP.kind==="nowall"?"tap a wall between two rooms to take it out, like an open kitchen.":`tap a wall to put ${FP.kind==="opening"?"an opening":"a "+FP.kind} there. drag it to move it, tap it to change it.`}</p>`;
/* one line per thing the check found */
const fFound=L=>`<ul class="fck">${L.map(c=>`<li class="${c.hard?"hard":""}${FP.mark===c.id?" on":""}"><button class="fcw" data-a="look" data-v="${esc(c.id)}">${esc(c.say)}</button>${c.fix?`<button data-a="fix" data-v="${esc(c.id)}" class="${c.hard?"go":""}">${c.fix}</button>`:""}${c.look?`<button data-a="see" data-v="${esc(c.id)}">${c.look}</button>`:""}${c.t==="overlap"||c.t==="typed"?"":`<button class="fok" data-a="fine" data-v="${esc(c.id)}" aria-label="it's fine, hide this" title="it's fine, hide this">✕</button>`}</li>`).join("")}</ul>`;
const fStat=(p,R)=>`${R.length} room${R.length>1?"s":""} · ${esc(fmtArea(planArea(p)))}`;
function fpSide(){const el=$("fpSide");if(!FP.on)return;const p=plan(),s=FP.sel,t=FP.tr,tool=FP.tool,g=FP.g,A=document.activeElement,keep=A&&el.contains(A)&&A.dataset.l?[A.dataset.l,A.selectionStart]:null,R=fpRooms(p);let h="",foot="";
  const nav=(back,next,a="gnext")=>`<button data-a="gback">${back}</button><button data-a="${a}" class="pri">${next}</button>`;
  if(tool==="pic"&&t){const size=g==="size";h=size?fHead("one real size"):fHead("picture",1);
    if(t.hide)h+='<p>the picture is hidden.</p>';
    else if(!t.scaled)h+=`<ol class="fsteps"><li>drag the <b>orange ends</b> onto a wall you know</li><li>type how long it is, then <b>ok</b></li></ol><p class="note">aim at the inside corners, where the printed size starts and stops. a long wall is best.</p>`;
    else h+=`<ul class="fsteps"><li><b>corners</b> make it bigger or smaller</li><li><b>sides</b> stretch it one way</li><li><b>orange ruler</b> on a wall, type its length: exact</li></ul><label class="fchk"><input type="checkbox" data-one${FP.one?" checked":""}> typed length stretches it only that way</label>`;
    h+=`${FP.trH.length&&!size?'<button data-a="picback" class="wide">undo last picture change</button>':""}`;
    const ex=`<label class="frange">how strong it shows<input type="range" min=".1" max="1" step=".05" value="${t.op}" data-op aria-label="picture strength"></label>
      <div class="frow three"><button data-a="spin" data-v="90">turn 90°</button><button data-a="spin" data-v="-.5">−½°</button><button data-a="spin" data-v=".5">+½°</button></div>
      <div class="frow three"><button data-a="hide">${t.hide?"show":"hide"}</button><button data-a="file">replace</button><button data-a="nopic" class="bad">remove</button></div><p class="note">it stays in this browser. share links and backup files leave it out. your rooms don't move when the picture does.</p>`;
    if(size){h+=fMoreB("turn, replace or remove it")+(FP.more?ex:"");foot=nav("back","no size, just draw","skip").replace('class="pri"','class=""')}
    else h+=ex+(t.scaled||t.hide?'<button data-a="none" class="pri wide">done</button>':'<button data-a="skip" class="wide">draw without a scale</button>')}
  else if(s&&s.t==="open"&&p.open[s.i]&&fPicks()){const d=p.open[s.i],w=fpSpan(fE(),d.o,d.k,d.c),full=d.nowall&&w&&d.w>w.b-w.a-.3;h=fHead(d.t==="door"?"door":d.t==="window"?"window":full?"no wall here":"opening",1)+(full?"<p>these two rooms are open to each other.</p>":fDim("ow","width",d.w)+(w?fDim("oa",`from the ${d.o==="h"?"left":"top"} corner`,Math.max(0,d.c-d.w/2-w.a-(d.nowall?0:HT))):""))
      +`<div class="frow${d.t==="door"?" two":""}">${d.t==="door"?`<button data-a="osw">flip swing</button>${d.pair?"":'<button data-a="ohg">flip hinge</button>'}<button data-a="opr">${d.pair?"make single":"make double"}</button>`:""}<button data-a="del" class="bad">${full?"put wall back":"delete"}</button></div>`}
  else if(tool==="door"&&g!=="doors")h=fHead("doors and windows",1)+fKinds();
  else if(tool==="split")h=fHead("split a room",1)+fSeg("horiz",FP.horiz?1:0,[["1","across"],["0","up and down"]])+`<p class="note">tap inside a room where the new wall goes. to open it up again, use doors → no wall.</p>`;
  else if(tool==="join")h=fHead("join rooms",1)+`<p>tap a room next to it. the two become one room, with no wall between.</p>`;
  else if(tool==="poly")h=fHead("odd shape",1)+`<p>go around the room, corner to corner. square corners only.</p>${FP.pts.length>2?'<button data-a="finish" class="pri wide">finish the shape</button>':""}`;
  else if(tool==="drop"&&FP.drop)h=fHead(esc(FP.drop.n),1)+`<p>${FP.touch||TOUCH?"tap":"click"} about where it goes. it snaps against the nearest wall. you type its real size after.</p><div class="frow"><button data-a="turn">turn it</button></div>`;
  else if(g==="size"){const L=R.filter(q=>q.B.length===1),r=s&&s.t==="room"&&p.rooms[s.i]&&!p.rooms[s.i].j?p.rooms[s.i]:L[0]&&L[0].r;
    h=fHead("one real size").replace("</h2>","</h2>"+fUnits())+`<p>pick a room you know a size of. the whole shape grows or shrinks to match.</p>`;
    if(r)h+=`<div class="fone"><select data-sr aria-label="room">${L.map(q=>`<option value="${q.i}"${q.r===r?" selected":""}>${esc(q.r.n)}</option>`).join("")}</select>${fSeg("sax",FP.sax||"w",[["w","width ↔"],["d","depth ↕"]])}</div>${fDim("sz",`${esc(r.n)}, ${FP.sax==="d"?"top to bottom":"left to right"}`,fpInside(r,FP.sax||"w"))}<p class="note">measure inside, wall to wall. don't know any? go on, you can type them all next.</p>`;
    foot=nav("back","next: rooms")}
  else if(s&&s.t==="room"&&p.rooms[s.i]){const r=p.rooms[s.i],B=fpMates(p,r),one=B.length===1,un=fUn(r.n);
    h=fHead(un?"what room is this?":"room",1)+(un||FP.more?`<div class="fchips scr">${FNAMES.map(n=>`<button data-a="name" data-v="${n}">${n}</button>`).join("")}</div>`:"")+`<input class="fname" data-l="name" value="${esc(r.n)}" aria-label="room name" maxlength="40">`
      +(one?fDim("w","width",fpInside(r,"w"),1)+fDim("d","depth",fpInside(r,"d"),1):`<p>${esc(fmtArea(roomArea(p,r)))}, made of ${fpShape(B).length} walls. tap a size on the drawing to type it.</p>`)
      +`<div class="frow">${fMoreB("more options")}<button data-a="del" class="bad">delete</button></div>`
      +(FP.more?`<div class="fxt"><div class="frow"><button data-a="split">split in two</button><button data-a="join">join to another</button></div><h4>floor</h4>${fLook(r,s.i)}${one?`<h4>when you type a size, move</h4><div class="fmv">${fSeg("sw",FP.side.w,[[0,"best wall"],[-1,"left"],[1,"right"]])}</div><div class="fmv">${fSeg("sd",FP.side.d,[[0,"best wall"],[-1,"top"],[1,"bottom"]])}</div>`:""}
      <label class="fchk"><input type="checkbox" data-solo${FP.solo?" checked":""}> leave the rooms next to it alone</label></div>`:"");
    if(g==="rooms")foot='<button data-a="none">all rooms</button><button data-a="gnext" class="pri">next: doors</button>'}
  else if(s&&s.t==="wall"){const w=fpSpan(fE(),s.o,s.k,s.c,.02);h=fHead("wall",1)+`<p>drag it, or type the size it should give a room.</p>`+w.sides.map((e,i)=>{const v=fAcross(fpMates(p,e.r),e);return v==null?"":fDim("x"+i,`${esc(e.r.n)} ${s.o==="v"?"width":"depth"}`,v)}).join("")+`<div class="frow"><button data-a="wdoor">add a door</button>${w.sides.length>1?'<button data-a="wopen">take it out</button>':""}</div>`}
  else if(g==="rooms"){const plain=R.filter(q=>q.B.length===1),real=plain.filter(q=>!fGuess(q.r,"w")&&!fGuess(q.r,"d")).length,gu=plain.length&&FP.path!=="pic";
    h=fHead(R.length?"your rooms":"your first room").replace("</h2>","</h2>"+fUnits())
      +(!R.length?`<p>${fPic()?"drag a box over a room on the picture, corner to corner.":"drag a box on the grid, about the right size. you type the real size after."}</p>`
        :FP.path==="pic"?`<p>${fStat(p,R)}. drag a box over each room. odd one? <button data-tool2="poly" class="lk">go corner to corner</button></p>`
        :real===plain.length&&gu?`<p class="fgood">every size is real. ${fStat(p,R)}</p>`:`<p>${FP.path==="ai"?"check the ai's work: type each size from your plan.":"type each real size, inside, wall to wall."} <span class="gs">gray</span> is still a guess${real?`: ${real} of ${plain.length} done`:""}.</p>`)
      +(R.length?fRows(p,R):"")+fDrops();foot=nav("back","next: doors");if(!R.length)foot=foot.replace('class="pri"',"disabled")}
  else if(g==="doors"){const need=fCheck().filter(c=>c.t==="door"||c.t==="front"),win=(p.open||[]).some(d=>d.t==="window");
    h=fHead("doors and windows")+(need.length?`<p>${need.length===1?esc(need[0].say):need.every(c=>c.t==="door")?`${need.length} spots have no door`:"rooms still need doors"}. the app can guess them, then you drag them to the right spot.</p>${need.some(c=>c.fix)?'<button data-a="autodoor" class="pri wide">add doors for me</button>':""}`
      :`<p class="fgood">every room has a way in.</p>${win?"":`<p class="note">windows let light in and show in 3d. pick window, then tap a wall.</p>`}`)+fKinds();foot=nav("back","next: check")}
  else if(g==="check"){const L=fCheck(),hard=L.filter(c=>c.hard);h=fHead(hard.length?`${hard.length} thing${hard.length>1?"s":""} to fix`:"looks good")+(hard.length?"":`<p class="fgood">${fStat(p,R)}. rooms line up and every room has a way in.</p>`)
      +(hard.filter(c=>c.fix).length>1?'<button data-a="fixall" class="pri wide">fix them for me</button>':"")+(L.length?fFound(L):"")+(hard.length?'<p class="note">tap one to see where it is. undo takes a fix back.</p>':'<p class="note">next you walk around in it and add furniture. you can come back to the walls any time.</p>');
    foot=nav("back","furnish it in 3d","done")}
  else{const L=R.length?fCheck():[],hard=L.filter(c=>c.hard);
    h=R.length?`<div class="fh"><h2>rooms</h2>${fUnits()}</div>`:fHead("draw your floor plan");
    if(!R.length)h+=`<p>drag a box on the grid. that's your first room. then type its size.</p>`;
    else h+=`<p>${fStat(p,R)}, inside the walls. type a size and its walls move.</p>`;
    if(R.length&&!p.iw&&!p.rooms.some(r=>r.j))h+=`<p class="fwarn">this plan is from before sizes meant inside the room, so each room is ${esc(fTxt(T))} small.</p><button data-a="toin" class="pri wide">make sizes wall to wall</button>`;
    if(t&&!t.scaled)h+=`<p class="fwarn">your picture has no size yet, so traced rooms will be off.</p><button data-a="pic" class="pri wide">size the picture</button>`;
    if(hard.length)h+=`<button data-a="opencheck" class="wide fwb" aria-expanded="${FP.pane==="check"}">${hard.length} thing${hard.length>1?"s":""} to fix</button>${FP.pane==="check"?(hard.filter(c=>c.fix).length>1?'<button data-a="fixall" class="pri wide">fix them for me</button>':"")+fFound(L):""}`;
    if(R.length)h+=fRows(p,R);
    h+=fDrops();
    if(!R.length&&!t)h+=`<button data-a="file" class="wide">${FIC.pic}trace a picture</button>`;
    if(!R.length)h+=`<button data-a="gon" class="wide">${FIC.guide}guide me step by step</button>`;
    else h+='<button data-a="done" class="pri wide">furnish it in 3d</button>'}
  if(g&&g!=="start"){const at=g==="size"?0:FGS.findIndex(q=>q[0]===g);h=`<nav class="fgn" aria-label="steps">${FGS.map(([k,n],i)=>`<button data-a="gstep" data-v="${k}" class="${i<at?"was":i===at?"on":""}"${i===at?' aria-current="step"':""}><i></i>${n}</button>`).join("")}</nav>`+h;if(foot)h+=`<div class="fgf">${foot}</div>`}
  FP.busy=true;el.innerHTML=h;FP.busy=false;if(keep){const q=el.querySelector(`[data-l="${keep[0]}"]`);if(q)q.focus()}
  fpEl.querySelectorAll("[data-tool]").forEach(b=>{b.classList.toggle("on",b.dataset.tool===tool);b.setAttribute("aria-pressed",b.dataset.tool===tool)});$("fpPicB").classList.toggle("on",tool==="pic");$("fpU").classList.toggle("off",!hist.length&&!FP.pts.length&&!(tool==="pic"&&FP.trH.length)&&!fGone());$("fpRe").classList.toggle("off",!redo.length&&!(tool==="pic"&&FP.trR.length));fS.dataset.tool=tool;
  const tch=FP.touch||TOUCH,tap=tch?"tap":"click",hint=tool==="box"?(FP.box?"now the opposite corner":R.length&&g?(fPic()?"drag over the next room":s?"":`drag out the next room, or ${tap} one to change it`):tch?"drag to draw a room":"drag to draw a room, or click two corners"):tool==="poly"?(FP.pts.length<1?`${tap} a corner of the room`:FP.pts.length<3?(tch?"tap the next corner":"next corner. or type a length and press enter"):tch?"keep going around":"keep going around. click the first dot to finish")
    :tool==="pic"&&t&&!t.hide?(t.scaled?"drag a corner to resize, drag the middle to move":"put the orange ends on a wall, then type its length"):tool==="drop"&&FP.drop?`${tap} where the ${FP.drop.n} goes`:tool==="split"?`${tap} where the new wall goes`:tool==="join"?`${tap} the room to join`:"";
  const he=$("fpHint");he.innerHTML=hint?`<span>${esc(hint)}</span>${tool==="poly"&&FP.pts.length>2?'<button data-a="finish">finish</button>':""}${tool==="poly"&&tch&&FP.pts.length>1?'<button data-a="plen">type length</button>':""}`:"";he.hidden=!hint||g==="start"}
const fpFocus=()=>{fpAll();if(TOUCH||FP.touch)return;const q=$("fpSide").querySelector('[data-l="w"]');if(q){q.focus({preventScroll:true});q.select()}};
function fpDrop(){FP.box=null;FP.pts=[];FP.h=null;FP.near=false;FP.cut=null;FP.ghost=null;FP.lens=null;FP.drag=null;FP.drop=null;fpLenClose()}
function fpTool(k){if((k==="box"||k==="poly")&&fPic()&&!FP.tr.scaled&&!FP.skip){k="pic";msg("first the picture's size, so your rooms come out right",3500)}
  if(k==="pic"&&FP.tr&&FP.tr.hide){FP.tr.hide=false;fpKeep()}FP.rule=false;FP.hot=null;fpMenu(false);fpDrop();if(k!=="join")FP.sel=k==="sel"?FP.sel:null;FP.tool=k;fpAll()}

/* ---------- typed sizes ---------- */
const fBad=()=>msg(MET?"didn't get that. try 3.53 m or 353 cm":"didn't get that. try 12'3 or 147in",3000);
const fShort=(want,got)=>{if(Math.abs(want-got)>.01)msg("that's as far as it goes: the room next to it would vanish",3500)};
const fHit2=q=>q&&q.hit&&q.hit.length&&msg(`${fpSay(...q.hit)} had to change too. ${FP.g?"the check will show it":"undo takes it back"}`,4500);
function fpSize(ax,v,row){const r=row||fRoom();if(!r||r.j)return;const i=plan().rooms.indexOf(r);v=Math.max(.5,Math.min(150,v));let q=null;
  if(Math.abs(v-fpInside(r,ax))<5e-4){if(FP.g&&fGuess(r,ax)){fpSetSize(plan(),i,ax,v,{});persist();FP.E=null;fpAll()}return}   // typed the size it already has: now it's a real one
  fpEdit(p=>{q=fpSetSize(p,i,ax,v,{side:FP.side[ax],solo:FP.solo});return q.ok&&Math.abs(q.got-fpInside(r,ax))>5e-4?true:false},true,true);
  if(row)FP.hot=i;else FP.sel={t:"room",i};if(q&&q.ok){fShort(v,q.got);if(Math.abs(v-q.got)<.01&&!fHit2(q)&&q.lost)msg(`${q.lost} door${q.lost>1?"s":""} lost its wall and went away · undo brings it back`,4000)}else fShort(v,0);fpAll()}
/* one side of an odd shape: a wall at one of its ends moves. of a plain room: its width or depth */
function fpSideLen(e,v){const r=fRoom();if(!r)return;const vv=e.o==="h",ax=vv?"w":"d";if(!r.j){fpSize(ax,v);return}const p0=plan(),i=p0.rooms.indexOf(r),d=v-fpLenIn(e),S=fpShape(fpMates(p0,r)),sd=FP.side[ax];if(Math.abs(d)<5e-4)return;
  const end=k=>S.find(f=>f.o!==e.o&&Math.abs(f.k-k)<.01&&(Math.abs(f.a-e.k)<.01||Math.abs(f.b-e.k)<.01)),way=(k,s,cost)=>{const W=end(k);return W&&{cost,go:p=>{const me=FP.solo?fpMates(p,p.rooms[i]):null;const got=fpMoveWall(p,W,s*d,me);if(!got)return false;if(me)fpTake(p,p.rooms[i]);p.off=Math.abs(Math.abs(got)-Math.abs(d))}}};
  const L=[sd>=0&&way(e.b,1,0),sd<=0&&way(e.a,-1,1)].filter(Boolean),b=L.length?fpBest(p0,L,q=>(q.off||0)*100):null;if(!b){fShort(v,0);return}fpEdit(p=>{fpSwap(p,b.q);return true},false,true);FP.sel={t:"room",i};fShort(b.q.off||0,0);fpAll()}
function fpWallSize(i,v){const s=FP.sel,w=fpSpan(fE(),s.o,s.k,s.c,.02),e=w&&w.sides[i];if(!e)return;const v0=fAcross(fpMates(plan(),e.r),e),d=v-v0;if(v0==null||Math.abs(d)<5e-4)return;let got=0;
  fpEdit(p=>{got=fpMoveWall(p,{o:w.o,k:w.k,a:w.a,b:w.b},-e.s*d);if(got&&Math.abs(Math.abs(got)-Math.abs(d))<.01&&!e.r.j){const ax=w.o==="v"?"w":"d";e.r.ms=Object.assign({},e.r.ms,{[ax]:fpInside(e.r,ax)})}return got?true:false},false,true);s.k=fr4(s.k+got);FP.sel=s;fShort(Math.abs(d),Math.abs(got));fpAll()}
function fpOpenDim(f,v){const d=plan().open[FP.sel.i],w=fpSpan(fE(),d.o,d.k,d.c);if(!w)return;const m=d.nowall?0:HT,lo=w.a+m,hi=w.b-m;fpEdit(()=>{if(f==="ow"){const a=d.c-d.w/2;d.w=fr4(Math.max(.5,Math.min(hi-lo,v)));d.c=fr4(Math.min(hi-d.w/2,Math.max(lo+d.w/2,a+d.w/2)))}else d.c=fr4(Math.min(hi-d.w/2,Math.max(lo+d.w/2,lo+v+d.w/2)));return true})}
function fpCommit(inp){const f=inp.dataset.l;if(!f||!FP.on)return true;
  if(f==="sz"){const v=parseLen(inp.value,"ft"),s=FP.sel,i=s&&s.t==="room"?s.i:fpRooms(plan()).filter(q=>q.B.length===1).map(q=>q.i)[0],ax=FP.sax||"w";if(!(v>=1&&v<=150)){fBad();fpSide();return false}
    if(fTxt(v)===inp.defaultValue&&inp.value===inp.defaultValue)return true;let ok=false;fpEdit(p=>ok=fpScaleTo(p,i,ax,v),true,true);if(!ok){msg("that's too far from this shape. pick another shape, or type the rooms one by one",4000);return false}
    FP.sel={t:"room",i};fpFit();fpAll();msg(`${plan().rooms[i].n} is ${fTxt(v)} now, and the rest follows`,2500);return true}
  const m=/^r([nwd]):(\d+)$/.exec(f);if(m){const r=plan().rooms[+m[2]],v=m[1]==="n"?inp.value.trim().slice(0,40):parseLen(inp.value,"ft");if(!r||inp.value===inp.defaultValue)return;
    if(m[1]==="n"){if(v)fpEdit(p=>{fpMates(p,r).forEach(q=>q.n=v);return true},true,true);else inp.value=inp.defaultValue;return}
    if(!(v>0)){fBad();fpSide();return}fpSize(m[1],v,r);return}
  if(!FP.sel)return;
  if(f==="name"){const r=fRoom(),v=inp.value.trim().slice(0,40);if(r&&v&&v!==r.n)fpEdit(p=>{fpMates(p,r).forEach(q=>q.n=v);return true},true,true);return}
  const v=parseLen(inp.value,"ft");if(v===null||v<0||(v===0&&f!=="oa")){fBad();fpSide();return}
  if(fTxt(v)===inp.defaultValue&&inp.value===inp.defaultValue)return;
  if(f==="w"||f==="d")fpSize(f,v);else if(f[0]==="x")fpWallSize(+f.slice(1),v);else fpOpenDim(f,v)}
const fSd=$("fpSide");
fSd.addEventListener("change",e=>{if(FP.busy)return;if(e.target.dataset.sr!==undefined){FP.sel={t:"room",i:+e.target.value};fpAll();return}if(e.target.dataset.l)fpCommit(e.target);else if(e.target.dataset.solo!==undefined)FP.solo=e.target.checked;else if(e.target.dataset.one!==undefined)FP.one=e.target.checked;
  else if(e.target.dataset.rf!==undefined||e.target.dataset.rc!==undefined){const k=e.target.dataset.rf!==undefined,r=plan().rooms[+(k?e.target.dataset.rf:e.target.dataset.rc)],v=e.target.value;if(r)fpEdit(p=>{fpMates(p,r).forEach(q=>k?setFloor(q,v):q.c=v);return true},true,true)}});
/* the row you're on lights up its room on the drawing */
const fHot=i=>{if(FP.hot===i||FP.sel)return;FP.hot=i;if(FP.on)fpOver();fSd.querySelectorAll("[data-row]").forEach(l=>l.classList.toggle("on",+l.dataset.row===i))};
const fRowOf=e=>{const l=e&&e.closest&&e.closest("[data-row]");return l?+l.dataset.row:null};
fSd.addEventListener("pointerover",e=>fHot(fRowOf(e.target)??fRowOf(document.activeElement)));fSd.addEventListener("pointerleave",()=>fHot(fRowOf(document.activeElement)));
fSd.addEventListener("focusin",e=>{const i=fRowOf(e.target);if(i!=null)fHot(i)});
fSd.addEventListener("input",e=>{if(e.target.dataset.op!==undefined&&FP.tr){FP.tr.op=+e.target.value;$("fpI").setAttribute("opacity",FP.tr.op);fpKeep()}});
fSd.addEventListener("focusin",e=>{if(e.target.dataset.l&&!/^(name|rn)/.test(e.target.dataset.l))e.target.select()});
fSd.addEventListener("keydown",e=>{const i=e.target;if(!i.dataset.l)return;e.stopPropagation();
  if(e.key==="Enter"){e.preventDefault();const f=i.dataset.l;fpCommit(i);const rows=[...fSd.querySelectorAll('[data-l^="rw"],[data-l^="rd"]')],nx=f==="w"?fSd.querySelector('[data-l="d"]'):/^r[wd]/.test(f)?rows[rows.findIndex(q=>q.dataset.l===f)+1]:null;if(nx){nx.focus();nx.select()}else if(document.activeElement)document.activeElement.blur()}
  if(e.key==="Escape"){i.value=i.defaultValue;i.blur()}
  if((e.key==="ArrowUp"||e.key==="ArrowDown")&&!/^(name|rn)/.test(i.dataset.l)){e.preventDefault();fpNudge(i.dataset.l,e.key==="ArrowUp"?1:-1)}});
function fpNudge(f,n){const i=fSd.querySelector(`[data-l="${f}"]`),v=i&&parseLen(i.value,"ft");if(v==null)return;const st=MET?1/CM:1/12,to=Math.max(0,(Math.round(v/st)+n)*st);if(f==="sz"){i.value=fTxt(to);fpCommit(i)}else if(f==="w"||f==="d")fpSize(f,to);else if(f[0]==="r")fpSize(f[1],to,plan().rooms[+f.slice(3)]);else if(f[0]==="x")fpWallSize(+f.slice(1),to);else fpOpenDim(f,to)}
/* a button pressed while a typed size is still waiting: take the size first, then do what the button says. (if the box lost focus on the
   way down, the panel would redraw under the finger and the press would be lost) */
fSd.addEventListener("mousedown",e=>{if(e.target.closest("button"))e.preventDefault()});
fSd.addEventListener("click",e=>{const n=e.target.closest("[data-n]"),b=e.target.closest("[data-a]"),i=document.activeElement;if((n||b)&&i&&fSd.contains(i)&&i.dataset.l&&i.value!==i.defaultValue&&fpCommit(i)===false)return;if(n){fpNudge(n.dataset.n,+n.dataset.v);return}if(b)fpAct(b.dataset.a,b.dataset.v);const t2=e.target.closest("[data-tool2]");if(t2)fpTool(t2.dataset.tool2)});
$("fpHint").addEventListener("click",e=>{const b=e.target.closest("[data-a]");if(b)fpAct(b.dataset.a)});
function fpAct(a,v){const p=plan(),s=FP.sel;
  const li=$("fpLenI");if(FP.rule&&/^(none|skip)$/.test(a)&&li.value!==FP.ask){const v=parseLen(li.value,"ft");if(v>0){fpLenClose();fpScale(v);if(a==="skip")return}}   // a length was typed but not sent: use it
  if(a==="none"){FP.sel=null;fpTool(FP.g&&!(FP.tool==="sel"&&FP.g==="rooms")?fgTool():"sel")}else if(a==="skip"){FP.skip=true;if(FP.g==="size"){fgGo("rooms");return}fpTool(p.rooms.length?"sel":"box")}
  else if(a==="gnext")fgNext();else if(a==="gback"){if(FP.g==="size"&&FP.path==="pic"){FP.sel=null;fpTool("sel")}fgBack()}else if(a==="goff")fgOff();else if(a==="gon"){fgGo(p.rooms.length?"rooms":"start")}
  else if(a==="gstep"){if(v==="start"||p.rooms.length)fgGo(v);else msg("draw a room first")}
  else if(a==="gpane"){FP.pane=v||"";fgCard();const b=$("fpGo").querySelector("button");if(b&&!TOUCH)b.focus()}else if(a==="gshape")fgShape(v)
  else if(a==="gdraw"){if(!FP.path||!p.rooms.length)FP.path="draw";fgGo("rooms")}else if(a==="gpic"){if(FP.tr){FP.path="pic";FP.g=FP.tr.scaled?"rooms":"size";fgKeep(FP.id,FP.g,"pic");fpTool(FP.tr.scaled?"box":"pic")}else $("fpFile").click()}
  else if(a==="sax"){FP.sax=v;fpAll();const i=$("fpSide").querySelector('[data-l="sz"]');if(i&&!TOUCH){i.focus();i.select()}}
  else if(a==="more"){FP.more=!FP.more;fpSide()}
  else if(a==="opencheck"){FP.pane=FP.pane==="check"?"":"check";FP.mark=null;fpAll()}
  else if(a==="look"||a==="see"){const c=fCheck().find(c=>c.id===v);if(!c)return;if(a==="see"&&c.t==="guess"){fgGo("rooms");return}if(a==="see"){FP.sel={t:"room",i:c.rooms[0]};FP.tool="sel";fpAll();fpFocus();return}FP.mark=FP.mark===v?null:v;if(FP.mark)fpShow(c.at);fpAll()}
  else if(a==="fine"){fOkAdd(v);FP.mark=null;fpAll()}
  else if(a==="fix"){const c=fCheck().find(c=>c.id===v);if(!c)return;FP.mark=null;FP.sel=null;let ok=false;fpEdit(q=>ok=fpFix(q,c),true,true);msg(ok?"fixed · undo takes it back":"that one needs a hand: drag the walls, or type a size",3000)}
  else if(a==="fixall"){let n=0;FP.mark=null;FP.sel=null;fpEdit(q=>(n=fpFixAll(q,FP.ok))?true:false,true,true);const left=fCheck().filter(c=>c.hard).length;msg(n?`fixed ${n}${left?`, ${left} left for you`:""} · undo takes it back`:"those need a hand: drag the walls, or type a size",3500)}
  else if(a==="autodoor"){let n=0;fpEdit(q=>(n=fpAutoDoors(q))?true:false,true,true);msg(n?`added ${n} door${n>1?"s":""}. drag each one to its real spot`:"no wall is long enough for a door there",3500)}else if(a==="picback")fpPicBack(FP.trH,FP.trR);else if(a==="unit")setUnits(v==="m");else if(a==="addroom")fpTool("box");
  else if(a==="fixai"){fpMenu(false);openFix()}else if(a==="toin"){fpEdit(q=>{expandPlan(q);return true});msg(`every room grew ${fTxt(T)}, so sizes are now wall to wall · undo to go back`,4000)}else if(a==="done"){if(FP.g==="check")fgKeep();fpClose()}else if(a==="file")$("fpFile").click();else if(a==="pic")fpTool("pic");
  else if(a==="spin")fpSpin(+v);else if(a==="hide"){FP.tr.hide=!FP.tr.hide;fpKeep();fpAll()}else if(a==="nopic")fpNoPic();
  else if(a==="ai"){const b=startEl;openStart();pane("stAi");b.hidden=false}
  else if(a==="kind"){FP.kind=v;FP.ghost=null;fpAll()}else if(a==="horiz"){FP.horiz=v==="1";fpAll()}
  else if(a==="sw"||a==="sd"){FP.side[a[1]]=+v;fpSide()}
  else if(a==="split"){fpTool("split")}else if(a==="join"){fpTool("join")}
  else if(a==="name"){const r=fRoom();if(r)fpEdit(p=>{const B=fpMates(p,r);const o=B.map(q=>q.n);B.forEach(q=>q.n="");const m=fMeta(v);m.n=fpName(p,v);B.forEach(q=>Object.assign(q,m));return true},true,true)}
  else if(a==="del")fpDel();
  else if(a==="drop"){const d=FDROP[+v],o={n:d[0],w:fr4(fDropSz(d[1])),d:fr4(fDropSz(d[2]))};if(!p.rooms.length&&!fPic()){fpDropIn(o,{x:-HT,y:-HT});fpFit();fpFocus();return}fpTool("drop");FP.drop=o;fpAll()}else if(a==="turn"){const d=FP.drop;[d.w,d.d]=[d.d,d.w];fpAll()}
  else if(a==="pick"){FP.sel={t:"room",i:+v};if(!fPicks()||FP.tool==="door")FP.tool="sel";fpAll()}
  else if(a==="finish")fpFinish();else if(a==="plen"){const l=FP.pts[FP.pts.length-1];fpAsk("how long was that wall?",X(l.x),Y(l.y),"",t=>fpSeg(t,true))}
  else if(a==="wdoor"){const w=fpSpan(fE(),s.o,s.k,s.c,.02);FP.kind="door";const g=fDoor(w,(w.a+w.b)/2);if(g)fpDoorPut(g);else msg("that wall is too short for a door")}
  else if(a==="wopen"){const w=fpSpan(fE(),s.o,s.k,s.c,.02),k=FP.kind;FP.kind="nowall";const g=fDoor(w,(w.a+w.b)/2);FP.kind=k;if(g)fpDoorPut(g)}
  else if(s&&s.t==="open"){const d=p.open[s.i];fpEdit(()=>{if(a==="osw")d.s=-(d.s||1);if(a==="ohg")d.hg=-(d.hg||1);if(a==="opr")d.pair?delete d.pair:d.pair=true;return true})}}
function fpDel(){const s=FP.sel;if(!s)return;if(s.t==="room"){const r=fRoom(),n=r.n;FP.sel=null;fpEdit(p=>{fpSetRoom(p,r,[]);return true},true);msg(`${n} deleted · undo brings it back`)}
  else if(s.t==="open"){const d=plan().open[s.i];FP.sel=null;fpEdit(p=>{p.open=p.open.filter(q=>q!==d);return true})}
  else if(s.t==="wall"){const w=fpSpan(fE(),s.o,s.k,s.c,.02);if(w&&w.sides.length>1)fpAct("wopen");else msg("an outside wall can't go away. delete the room, or drag the wall")}}
/* the small box that asks for one length, right where you're drawing */
let fpAskFn=null;
function fpAsk(label,x,y,val,fn){const f=$("fpLen"),[W,H]=fWH();fpAskFn=fn;f.hidden=false;$("fpLenL").textContent=label;const i=$("fpLenI");FP.ask=val;i.value=val;i.placeholder=MET?"3.53 m":"12' 3";f.style.left=n1(Math.max(120,Math.min(W-120,x)))+"px";f.style.top=n1(Math.max(70,Math.min(H-120,y+18)))+"px";i.focus();if(val.length>1)i.select()}
function fpLenClose(){const f=$("fpLen");if(f&&!f.hidden){f.hidden=true;fpAskFn=null;$("fpLenI").blur()}}
$("fpLen").addEventListener("submit",e=>{e.preventDefault();const v=parseLen($("fpLenI").value,"ft");if(!(v>0)){fBad();return}const fn=fpAskFn;fpLenClose();if(fn)fn(v)});
$("fpLen").addEventListener("keydown",e=>{e.stopPropagation();if(e.key==="Escape"){if(FP.rule){$("fpLenI").value=FP.ask;$("fpLenI").blur()}else fpLenClose()}});
/* typed length for the side being drawn (or, on a phone, the side just drawn) */
function fpSeg(v,last){const P2=FP.pts,n=P2.length;if(!n)return;const a=last?P2[n-2]:P2[n-1],b=last?P2[n-1]:FP.h;if(!a||!b)return;const hz=Math.abs(b.x-a.x)>=Math.abs(b.y-a.y),ax=hz?"x":"y",s=Math.sign(b[ax]-a[ax])||1,q={x:a.x,y:a.y,len:v};q[ax]=fr4(a[ax]+s*(v+(fPic()?0:T)));
  if(last)P2[n-1]=q;else P2.push(q);FP.h=null;fpAll()}

/* ---------- doors ---------- */
function fDoor(w,c){const k=FP.kind,len=w.b-w.a-T;if(k==="nowall"){if(w.sides.length<2)return null;return{t:"opening",o:w.o,k:w.k,c:fr4((w.a+w.b)/2),w:fr4(w.b-w.a),nowall:true,n:w.sides.map(e=>e.r.n).join(" to ")+" (no wall)"}}
  const W=Math.min(k==="door"?2.67:k==="opening"?3:4,len);if(W<1.5)return null;const lo=w.a+HT+W/2,hi=w.b-HT-W/2,mid=(w.a+w.b)/2,st=fStep();let x=Math.abs(c-mid)<fTol()?mid:lo+Math.round((c-lo)/st)*st;x=fr4(Math.max(lo,Math.min(hi,x)));
  const q=w.sides.slice().sort((a,b)=>roomArea(plan(),a.r)-roomArea(plan(),b.r))[0],out=w.sides.length<2,d={t:k,o:w.o,k:w.k,c:x,w:fr4(W),lock:false,n:k==="door"?(out?((plan().open||[]).some(z=>/front/i.test(z.n))?"outside door":"front door"):q.r.n+" door"):k};
  if(k==="door"){d.s=q.s;d.hg=c>mid?1:-1}if(k==="opening")d.nowall=true;return d}
function fpDoorPut(d){fpEdit(p=>{p.open=p.open||[];if(d.t==="opening"&&d.w>3.01)p.open=p.open.filter(q=>q.jn||q.o!==d.o||Math.abs(q.k-d.k)>.05||Math.abs(q.c-d.c)>d.w/2);p.open.push(d);return true});
  const i=plan().open.indexOf(d);if(FP.tool==="sel"&&i>=0){FP.sel={t:"open",i};fpAll()}}

/* ---------- pointer ---------- */
const fW=e=>{const r=fS.getBoundingClientRect(),px=e.clientX-r.left,py=e.clientY-r.top;return{px,py,x:(px-FP.ox)/FP.z,y:(py-FP.oy)/FP.z}};
function fHit(w){const p=plan(),tol=(FP.touch?16:8)/FP.z;let best=null,bd=1e9;
  (p.open||[]).forEach((d,i)=>{if(d.jn)return;const al=d.o==="h"?w.x:w.y,pe=d.o==="h"?w.y:w.x,q=Math.abs(pe-d.k);if(q<tol*1.2&&Math.abs(al-d.c)<d.w/2+.05&&q<bd){bd=q;best={t:"open",i}}});if(best)return best;
  fE().forEach(e=>{const al=e.o==="h"?w.x:w.y,pe=e.o==="h"?w.y:w.x,q=Math.abs(pe-e.k);if(q<tol&&al>e.a+.02&&al<e.b-.02&&q<bd){bd=q;best={t:"wall",o:e.o,k:e.k,c:al}}});if(best)return best;
  const r=p.rooms.findIndex(r=>w.x>r.x&&w.x<r.x+r.w&&w.y>r.y&&w.y<r.y+r.d);if(r<0)return null;return{t:"room",i:fpRooms(p).find(q=>q.B.includes(p.rooms[r])).i}}
function fpCutAt(w){const p=plan(),r=p.rooms.find(r=>w.x>r.x&&w.x<r.x+r.w&&w.y>r.y&&w.y<r.y+r.d);FP.cut=null;if(!r)return;const o=FP.horiz?"h":"v",ax=FP.horiz?"y":"x",al=FP.horiz?w.x:w.y,B=fpMates(p,r),S=fpShape(B),E=S.filter(e=>e.o===o&&al>e.a&&al<e.b),lo=E.filter(e=>e.s>0&&e.k<w[ax]).map(e=>e.k),hi=E.filter(e=>e.s<0&&e.k>w[ax]).map(e=>e.k);if(!lo.length||!hi.length)return;
  const a=Math.max(...lo),b=Math.min(...hi),st=fStep(),L=fLines(o,e=>B.includes(e.r)).concat((a+b)/2);let k=fNear(L,w[ax],fTol());if(k==null)k=a+T+Math.round((w[ax]-a-T)/st)*st;k=fr4(Math.max(a+.6,Math.min(b-.6,k)));if(k<=a+.3||k>=b-.3)return;
  const V=S.filter(e=>e.o!==o&&k>e.a&&k<e.b),l2=Math.max(...V.filter(e=>e.s>0&&e.k<al).map(e=>e.k)),h2=Math.min(...V.filter(e=>e.s<0&&e.k>al).map(e=>e.k));if(!isFinite(l2)||!isFinite(h2))return;
  const m=(l2+h2)/2;FP.cut={r,o,k,c:al,a:l2,b:h2,l:[{v:k-a-T,...(o==="h"?{x:m,y:(a+k)/2}:{x:(a+k)/2,y:m})},{v:b-k-T,...(o==="h"?{x:m,y:(b+k)/2}:{x:(b+k)/2,y:m})}]}}
function fpGhost(w){FP.ghost=null;const tol=Math.max(1,(FP.touch?28:20)/FP.z);let b=null,bd=tol;fE().forEach(e=>{const al=e.o==="h"?w.x:w.y,pe=e.o==="h"?w.y:w.x,q=Math.abs(pe-e.k);if(al>e.a&&al<e.b&&q<bd){bd=q;b={o:e.o,k:e.k,al}}});if(!b)return;const s=fpSpan(fE(),b.o,b.k,b.al);if(s)FP.ghost=fDoor(s,b.al)}
/* where the pointer is, for the tool in hand */
function fpHover(w,e){const free=e&&e.altKey,t=FP.tool;FP.free=!!free;
  if(t==="box")FP.h=fSnap(w,FP.box,free);
  else if(t==="poly"){const f=FP.pts[0];FP.near=!!f&&FP.pts.length>2&&Math.hypot(X(f.x)-w.px,Y(f.y)-w.py)<(FP.touch?24:14);FP.h=fCorner(w,free)}
  else if(t==="split")fpCutAt(w);else if(t==="door")fpGhost(w);
  else if(t==="drop"&&FP.drop)FP.h=free?{x:fr4(w.x-FP.drop.w/2),y:fr4(w.y-FP.drop.d/2)}:fpPlace(plan(),FP.drop.w,FP.drop.d,w)}
/* a room from the list lands on the plan */
function fpDropIn(d,h){FP.drop=null;FP.tool=FP.g?fgTool():"sel";const r=fpPut([{x:h.x,y:h.y,w:fr4(d.w),d:fr4(d.d)}],fMeta(d.n));if(r&&!FP.g)fpAutoDoor(r);return r}
/* the click itself */
function fpTap(w,e){const t=FP.tool;fpHover(w,e);
  if(t==="poly"){if(FP.near){fpFinish();return}const h=FP.h,l=FP.pts[FP.pts.length-1],k=FP.pts[FP.pts.length-2];if(l&&Math.abs(h.x-l.x)+Math.abs(h.y-l.y)<.3)return;
    const q={x:h.x,y:h.y};if(k&&fTurn(k,l,q)===0)FP.pts[FP.pts.length-1]=q;else FP.pts.push(q);fpLenClose()}
  else if(t==="split"){const c=FP.cut;if(!c){msg("tap inside a room");return}let ok=null;fpEdit(p=>(ok=fpSplit(p,c.r,c.o,c.k,c.c))?true:false);FP.cut=null;if(!ok)msg("that line doesn't cut the room in two");else{FP.tool="sel";FP.sel={t:"room",i:plan().rooms.indexOf(c.r)};msg("split in two. name each one, or type its size")}}
  else if(t==="door"){if(FP.ghost)fpDoorPut(FP.ghost);else msg(FP.kind==="nowall"?"tap a wall between two rooms":"tap closer to a wall that has space");FP.ghost=null}
  else if(t==="join"){const h=fHit(w),r=fRoom(),q=h&&h.t==="room"?plan().rooms[h.i]:plan().rooms.find(q=>w.x>q.x&&w.x<q.x+q.w&&w.y>q.y&&w.y<q.y+q.d);if(!r||!q||fpMates(plan(),r).includes(q))return;let ok=false;fpEdit(p=>(ok=fpJoin(p,r,q))?true:false);FP.tool="sel";if(ok)FP.sel={t:"room",i:plan().rooms.indexOf(r)};else msg("those two don't touch. drag them together first")}
  else if(t==="drop"&&FP.drop){fpDropIn(FP.drop,FP.h);fpFocus();return}
  fpAll()}
/* a dropped-in closet or bath opens to the room it shares the longest wall with. part of the same undo step */
function fpAutoDoor(r){const E=fE(),M=fpMates(plan(),r);let b=null;E.filter(e=>M.includes(e.r)).forEach(e=>{E.forEach(f=>{if(M.includes(f.r)||f.o!==e.o||f.s===e.s||Math.abs(f.k-e.k)>.012)return;const lo=Math.max(e.a,f.a),hi=Math.min(e.b,f.b);if(hi-lo>1.9&&(!b||hi-lo>b.hi-b.lo))b={e,lo,hi}})});if(!b)return;
  const c=(b.lo+b.hi)/2,k=FP.kind;FP.kind="door";const s=fpSpan(E,b.e.o,b.e.k,c),d=s&&fDoor(s,c);FP.kind=k;if(d){d.s=-b.e.s;if(/closet|laundry/.test(r.n)&&b.hi-b.lo>5){d.w=4;d.c=fr4(c);d.pair=true}plan().open.push(d);fpDid()}}
/* a drag that starts here: what was grabbed, and the plan as it was */
function fGrip(k,h,w){const p=plan(),D={k,w,h,ox:FP.ox,oy:FP.oy,base:null};if(k==="pan")return D;D.base={rooms:clone(p.rooms),open:clone(p.open||[]),art:(p.art||[]).map(a=>({...a}))};
  D.full=fpFull(p).map(d=>p.open.indexOf(d));D.kept=fpBroken(p).map(b=>p.rooms[b.i].n+b.ax);return D}
const fPt=new Map();let fPin=null;
fS.addEventListener("mousedown",e=>e.preventDefault());   // phones send this after a tap: without it the length box would lose its keyboard again
fS.addEventListener("pointerdown",e=>{if(e.button===2)return;if(FP.tool==="sel"&&!$("fpLen").hidden){const i=$("fpLenI"),v=i.value===FP.ask?null:parseLen(i.value,"ft"),fn=fpAskFn;fpLenClose();if(v>0&&fn)fn(v)}FP.touch=e.pointerType==="touch";const w=fW(e);fPt.set(e.pointerId,w);try{fS.setPointerCapture(e.pointerId)}catch(_){}
  if(document.activeElement&&fSd.contains(document.activeElement))document.activeElement.blur();
  if(fPt.size===2){const[a,b]=[...fPt.values()];if(FP.drag&&FP.drag.live)fpCancel();if(FP.drag&&FP.drag.t0&&FP.tr)Object.assign(FP.tr,FP.drag.t0);FP.drag=null;FP.lens=null;if(FP.tool==="box"&&FP.boxNew)FP.box=null;fPin={d:Math.hypot(a.px-b.px,a.py-b.py),mx:(a.px+b.px)/2,my:(a.py+b.py)/2};return}
  if(fPt.size>2)return;
  const D=e.target.closest&&e.target.closest("[data-dim]");if(D&&fPicks()&&!FP.box){FP.drag={k:"dim",i:+D.dataset.dim,w};return}
  if(e.button===1||FP.space){FP.drag={k:"pan",w,ox:FP.ox,oy:FP.oy};return}
  fpMenu(false);const pick=fPicks()?fHit(w):null,t=fGrab(pick)?"sel":FP.tool;if(t==="box"&&FP.g&&FP.sel&&!FP.box)FP.drop0=true;else FP.drop0=false;fpHover(w,e);if(t==="sel"){FP.h=null;FP.ghost=null}if(FP.touch&&t!=="sel"&&t!=="pic")FP.lens={x:w.px,y:w.py};
  if(t==="box"){if(!FP.box){FP.box=FP.h;FP.boxNew=true}else FP.boxNew=false;FP.drag={k:"box",w}}
  else if(t==="pic"&&fPic()){const h=fPicHit(w),q=FP.tr;FP.lens=null;if(!h)FP.drag={k:"pan",w,ox:FP.ox,oy:FP.oy};else{FP.drag=Object.assign(h,{w,t0:fPicState(q),cx:q.cx,cy:q.cy});
      if(h.k==="x")h.t0=null;if(h.k==="size"){h.opp=fPw(q,-h.hx*q.W/2,-h.hy*q.H/2);const c=fPw(q,h.hx*q.W/2,h.hy*q.H/2);h.gx=c.x-w.x;h.gy=c.y-w.y}
      if(h.k==="rl"){const c=fRuleW(q)[h.end==="a"?0:1];h.gx=c.x-w.x;h.gy=c.y-w.y;if(FP.touch)FP.lens={x:X(c.x),y:Y(c.y)}}}}
  else if(t!=="sel")FP.drag={k:"tap",w,ox:FP.ox,oy:FP.oy};
  else{const h=pick,s=FP.sel,p=plan();let k="pan";if(h){if(h.t==="wall")k="wall";else if(h.t==="open")k="open";else if(s&&s.t==="room"&&s.i===h.i)k="room"}
    FP.drag=fGrip(k,h,w)}
  fpSoon()});
fS.addEventListener("pointermove",e=>{const w=fW(e);if(fPt.has(e.pointerId))fPt.set(e.pointerId,w);
  if(fPin&&fPt.size>=2){const[a,b]=[...fPt.values()],d=Math.hypot(a.px-b.px,a.py-b.py),mx=(a.px+b.px)/2,my=(a.py+b.py)/2;FP.ox+=mx-fPin.mx;FP.oy+=my-fPin.my;if(fPin.d>8)fpZoom(d/fPin.d,mx,my);fPin={d,mx,my};fpSoon();return}
  const D=FP.drag;if(!D){if(e.pointerType==="touch")return;FP.touch=false;fpHover(w,e);const gr=FP.tool!=="sel"&&fPicks()&&fHit(w);if(gr&&fGrab(gr)){FP.h=null;FP.ghost=null}if(FP.tool==="sel"||(gr&&fGrab(gr))){if(FP.tool!=="sel"&&!fpRaf)fpRaf=requestAnimationFrame(()=>{fpRaf=0;if(FP.on)fpOver()});const h=gr||fHit(w),c=e.target.closest&&e.target.closest("[data-dim]");fS.style.cursor=c?"text":!h?"":h.t==="wall"?(h.o==="v"?"ew-resize":"ns-resize"):h.t==="open"?"grab":FP.sel&&FP.sel.t==="room"&&FP.sel.i===h.i?"move":"pointer"}else{fS.style.cursor="";if(FP.tool==="pic"&&fPic()){const h=fPicHit(w);fS.style.cursor=!h?"grab":h.k==="x"?"pointer":h.k==="rl"?"crosshair":h.k==="pic"?"move":h.hx&&h.hy?(h.hx*h.hy>0?"nwse-resize":"nesw-resize"):h.hx?"ew-resize":"ns-resize";return}if(!fpRaf)fpRaf=requestAnimationFrame(()=>{fpRaf=0;if(FP.on)fpOver()})}return}
  const far=Math.hypot(w.px-D.w.px,w.py-D.w.py),slop=FP.touch?9:4;if(far>slop)D.moved=true;
  if(D.k==="tap"){if(FP.touch){fpHover(w,e);FP.lens={x:w.px,y:w.py};fpSoon()}else if(D.moved){FP.ox=D.ox+w.px-D.w.px;FP.oy=D.oy+w.py-D.w.py;fpSoon()}return}
  if(D.k==="box"){fpHover(w,e);if(FP.touch)FP.lens={x:w.px,y:w.py};fpSoon();return}
  if(!D.moved)return;
  if(D.k==="dim"&&FP.tool==="sel"&&FP.g!=="size"&&FP.dims[D.i]){const q=FP.dims[D.i],c=q.o==="h"?D.w.x:D.w.y;FP.drag=Object.assign(fGrip("wall",{t:"wall",o:q.o,k:q.k,c:Math.max(q.a+.1,Math.min(q.b-.1,c))},D.w),{moved:true});fpDragTo(FP.drag,w,e);return}   // the size tag sits right where you'd grab the wall: a tap types, a drag moves the wall
  if(D.k==="pan"){FP.ox=D.ox+w.px-D.w.px;FP.oy=D.oy+w.py-D.w.py;fpSoon();return}
  if(D.k==="rl"){const t=FP.tr,r=fRule(t),oth=fRuleW(t)[D.end==="a"?1:0],q={x:w.x+D.gx,y:w.y+D.gy};if(!e.altKey){const dx=Math.abs(q.x-oth.x),dy=Math.abs(q.y-oth.y);if(dy<dx*.021)q.y=oth.y;else if(dx<dy*.021)q.x=oth.x}
    r[D.end]=fPu(t,q);r.moved=(r.moved||"").replace(D.end,"")+D.end;if(FP.touch)FP.lens={x:X(q.x),y:Y(q.y)};if(!fpRaf)fpRaf=requestAnimationFrame(()=>{fpRaf=0;if(FP.on)fpOver()});return}
  if(D.k==="size"){fpPicSize(D,w);fpSoon();return}
  if(D.k==="pic"){FP.tr.cx=D.cx+w.x-D.w.x;FP.tr.cy=D.cy+w.y-D.w.y;fpSoon();return}
  if(D.k==="wall"||D.k==="room"||D.k==="open")fpDragTo(D,w,e)});
/* every move starts again from the plan as it was, so a drag there and back changes nothing */
function fpDragTo(D,w,e){const p=plan();if(!D.live){snap();D.live=true;D.E=fpEdges({rooms:D.base.rooms,open:[]})}
  p.rooms=clone(D.base.rooms);p.open=clone(D.base.open);p.art=D.base.art.map(a=>({...a}));const full=D.full.map(i=>p.open[i]),free=e.altKey,tol=fTol();let ch=false;
  if(D.k==="wall"){const v=D.h.o==="v",W=fpSpan(D.E,D.h.o,D.h.k,D.h.c,.02),raw=D.h.k+(v?w.x-D.w.x:w.y-D.w.y);let k=free?raw:fNear(D.E.filter(q=>q.o===D.h.o&&Math.abs(q.k-D.h.k)>.02).map(q=>q.k),raw,tol);D.snapped=k!=null&&!free;
    if(k==null){const S=fpWallSet(p,W).got[0],st=fStep();if(S){const a=S.lo?(v?S.r.x+S.r.w:S.r.y+S.r.d):(v?S.r.x:S.r.y),s=S.lo?-1:1;k=a+s*(T+Math.round((Math.abs(raw-a)-T)/st)*st)}else k=raw}
    const got=fpMoveWall(p,W,k-W.k);ch=Math.abs(got)>1e-4;FP.sel={t:"wall",o:D.h.o,k:fr4(W.k+got),c:D.h.c}}
  else if(D.k==="room"){const r=p.rooms[D.h.i],B=fpMates(p,r),x0=Math.min(...B.map(b=>b.x)),y0=Math.min(...B.map(b=>b.y)),x1=Math.max(...B.map(b=>b.x+b.w)),y1=Math.max(...B.map(b=>b.y+b.d)),nx=x0+w.x-D.w.x,ny=y0+w.y-D.w.y;
    FP.E=D.E;const ids=new Set(B.map(b=>p.rooms.indexOf(b))),own=q=>ids.has(D.base.rooms.indexOf(q.r)),q=free?{x:nx,y:ny}:fSnapBox(nx,ny,x1-x0,y1-y0,own);fpMoveRoom(p,r,fr4(q.x-x0),fr4(q.y-y0));ch=Math.abs(q.x-x0)+Math.abs(q.y-y0)>1e-4}
  else{const d=p.open[D.h.i],E=D.E;let b=null,bd=Math.max(1.2,26/FP.z);E.forEach(q=>{const al=q.o==="h"?w.x:w.y,pe=q.o==="h"?w.y:w.x,z=Math.abs(pe-q.k);if(al>q.a&&al<q.b&&z<bd){bd=z;b={o:q.o,k:q.k,al}}});
    if(b){const s=fpSpan(E,b.o,b.k,b.al),m=d.nowall?0:HT;if(s&&s.b-s.a-2*m>=Math.min(d.w,1.5)){const wd=Math.min(d.w,s.b-s.a-2*m),lo=s.a+m+wd/2,hi=s.b-m-wd/2,mid=(s.a+s.b)/2,st=fStep(),c=b.al-(b.o===D.base.open[D.h.i].o&&Math.abs(b.k-D.base.open[D.h.i].k)<.05?(b.o==="h"?D.w.x:D.w.y)-D.base.open[D.h.i].c:0);
        d.o=b.o;d.k=s.k;d.w=fr4(wd);d.c=fr4(Math.max(lo,Math.min(hi,free?c:Math.abs(c-mid)<tol?mid:lo+Math.round((c-lo)/st)*st)));ch=true}}FP.sel={t:"open",i:D.h.i}}
  D.ch=ch;FP.E=null;D.lost=D.k==="open"?0:fpTidyOpen(p,full);if(D.k==="open"){}syncJoins(p);FP.E=null;fpSoon()}
function fpCancel(){const D=FP.drag,p=plan();if(D&&D.live){p.rooms=D.base.rooms;p.open=D.base.open;p.art=D.base.art;hist.pop();if(redoBak)redo=redoBak}FP.drag=null;FP.E=null}
const fEnd=(e,ok)=>{const w=fW(e);fPt.delete(e.pointerId);const D=FP.drag;FP.lens=null;
  if(fPin){if(fPt.size<2)fPin=null;if(!fPt.size)fpAll();return}
  FP.drag=null;if(!D)return;if(!ok){if(D.t0&&FP.tr)Object.assign(FP.tr,D.t0);FP.drag=D;fpCancel();fpDrop();fpAll();return}
  if(D.k==="dim"){if(!D.moved){const q=FP.dims[D.i],r=e;if(q)fpAsk("this wall, inside",w.px,w.py,fTxt(fpLenIn(q)),v=>{const r=fRoom();if(FP.g==="size"&&r&&!r.j){FP.sax=q.o==="h"?"w":"d";fpAll();const i=$("fpSide").querySelector('[data-l="sz"]');if(i){i.value=fTxt(v);if(fpCommit(i)!==false)fpAll()}}else fpSideLen(q,v)})}return}
  if(D.k==="box"){fpHover(w,e);const a=FP.box,h=FP.h,wd=Math.abs(a.x-h.x),dp=Math.abs(a.y-h.y);if(FP.boxNew&&!D.moved){if(FP.drop0){FP.box=null;FP.h=null;FP.sel=null}fpAll();return}   // a click, not a drag: the next click is the other corner
    FP.box=null;if(wd<.8||dp<.8){if(D.moved||!FP.boxNew)msg("that's too small for a room");fpAll();return}
    FP.tool=FP.g?fgTool():"sel";if(fPic())fpPutTraced(fBoxPts(a,h),FP.free);else{const b=fBoxWalls(a,h);fpPut([FP.free?b:fpHug(plan(),b,FP.g?1.6:.55)])}if(FP.touch)FP.h=null;fpFocus();return}
  if(D.k==="tap"){if(!FP.touch&&D.moved){fpAll();return}fpTap(w,e);if(FP.touch){FP.h=null;fpAll()}return}
  if(D.k==="x"){if(!D.moved)fpNoPic();return}
  if(D.k==="pic"||D.k==="size"||D.k==="rl"){const t=FP.tr;if(D.moved&&t){if(D.k!=="rl"){t.refs=[];if(D.k==="size"&&plan().rooms.length)t.scaled=true}   // sized by eye, against rooms that have sizes
      FP.trH.push(D.t0);FP.trR=[];fpKeep()}fpAll();if(D.k==="rl"&&D.moved&&!FP.touch&&!TOUCH){const i=$("fpLenI");i.focus();i.select()}return}
  if(D.live){if(!D.ch){FP.drag=D;fpCancel();fpAll();return}FP.E=null;if(D.k==="room"){const s=FP.sel;FP.sel=s}fpForget(plan(),D.kept);fpDid();if(D.lost)msg(`${D.lost} door${D.lost>1?"s":""} lost its wall · undo brings it back`,3500);return}
  if(D.k==="pan"&&D.moved)return;
  if(FP.tool==="pic"){if(FP.tr&&FP.tr.scaled)fpTool("sel");return}   // a click next to the picture lets go of it
  if(!D.h&&fPic()&&fOnPic(FP.tr,w)){fpTool("pic");return}            // a click on the picture picks it up
  FP.sel=D.h||null;fpAll()};
fS.addEventListener("pointerup",e=>fEnd(e,true));fS.addEventListener("pointercancel",e=>fEnd(e,false));
fS.addEventListener("pointerleave",()=>{if(!FP.drag&&FP.h&&FP.tool!=="poly"){FP.h=null;FP.ghost=null;FP.cut=null;fpSoon()}});
fS.addEventListener("wheel",e=>{e.preventDefault();const w=fW(e);if(!e.ctrlKey&&Math.abs(e.deltaX)>Math.abs(e.deltaY)*1.2){FP.ox-=e.deltaX;fpSoon();return}fpZoom(Math.exp(-e.deltaY*(e.ctrlKey?.01:.0016)*(e.deltaMode?20:1)),w.px,w.py)},{passive:false});
fS.addEventListener("contextmenu",e=>e.preventDefault());

/* ---------- buttons, keys, files ---------- */
[$("fpTools"),$("fpMore")].forEach(x=>x.addEventListener("click",e=>{const b=e.target.closest("[data-tool]");if(b)fpTool(b.dataset.tool)}));
$("fpMoreB").onclick=()=>fpMenu($("fpMore").hidden);$("fpUn").onclick=()=>{fpMenu(false);setUnits(!MET)};$("fpAi").onclick=()=>fpAct("fixai");$("fpGu").onclick=()=>fpAct(FP.g?"goff":"gon");
$("fpPicB").onclick=()=>{fpMenu(false);if(!FP.tr)$("fpFile").click();else fpTool(FP.tool==="pic"?"sel":"pic")};
$("fpFile").onchange=e=>{fpPic(e.target.files[0]);e.target.value=""};
const fpUndo=()=>{if(FP.drag&&FP.drag.live)return;if(FP.tool==="poly"&&FP.pts.length){FP.pts.pop();fpLenClose();fpAll()}else if(FP.tool==="pic"&&FP.trH.length)fpPicBack(FP.trH,FP.trR);else if(fGone())fpPicReturn();else undo()},fpRedo=()=>{if(!(FP.drag&&FP.drag.live)&&!(FP.tool==="pic"&&fpPicBack(FP.trR,FP.trH)))redoAct()};
$("fpU").onclick=fpUndo;$("fpRe").onclick=fpRedo;$("fpH").onclick=()=>{fpMenu(false);openHist($("histBox").hidden)};$("fpF").onclick=()=>{fpMenu(false);fpFit();fpDraw()};
document.addEventListener("keyup",e=>{if(e.key===" ")FP.space=false});
document.addEventListener("keydown",e=>{if(!FP.on||PREVIEW||/INPUT|SELECT|TEXTAREA/.test(e.target.tagName))return;const k=e.key,m=e.ctrlKey||e.metaKey;
  if(m&&/^[zy]$/i.test(k)){e.preventDefault();e.stopPropagation();if(e.shiftKey||/y/i.test(k))fpRedo();else fpUndo();return}
  if(m||e.altKey)return;if(k==="Tab"){e.stopPropagation();return}   // tab moves between buttons here
  if((k==="Enter"||k===" ")&&e.target.closest&&e.target.closest("button")){e.stopPropagation();return}
  e.stopPropagation();if(FP.g==="start"){if(k==="Escape"&&FP.pane)fpAct("gpane","");return}const q=FP.g==="size"?null:FKEYS[k.toLowerCase()];
  if(FP.tool==="poly"&&FP.pts.length&&FP.h&&/^[\d.]$/.test(k)){e.preventDefault();const l=FP.h;fpAsk("length of this wall",X(l.x),Y(l.y),k,v=>fpSeg(v));return}
  if(q)fpTool(q);else if(/^f$/i.test(k)){fpFit();fpDraw()}else if(/^h$/i.test(k))openHist($("histBox").hidden);else if(/^u$/i.test(k))setUnits(!MET);
  else if(k===" "){FP.space=true;e.preventDefault()}
  else if(/^r$/i.test(k)){if(FP.drop)fpAct("turn");else if(FP.tool==="split"){FP.horiz=!FP.horiz;FP.cut=null;fpAll()}}
  else if(k==="Enter"&&FP.tool==="poly")fpFinish();
  else if(k==="Delete"||k==="Backspace"){e.preventDefault();if(FP.tool==="poly"&&FP.pts.length)fpUndo();else if(FP.tool==="pic"&&fPic())fpNoPic();else fpDel()}
  else if(k==="Escape"){if(FP.drag&&FP.drag.live){fpCancel();fpAll()}else if(!$("fpMore").hidden)fpMenu(false);else if(!$("histBox").hidden)openHist(false);else if(FP.box||FP.pts.length){const t=FP.tool;fpDrop();FP.tool=t;fpAll()}else if(FP.sel){FP.sel=null;fpAll()}else if(FP.tool!==(FP.g?fgTool():"sel"))fpAct("none");else if(FP.mark){FP.mark=null;fpAll()}}},true);
/* drop a file on it, or paste a screenshot */
fpEl.addEventListener("dragover",e=>{e.preventDefault();fpEl.classList.add("over")});fpEl.addEventListener("dragleave",()=>fpEl.classList.remove("over"));
fpEl.addEventListener("drop",e=>{e.preventDefault();fpEl.classList.remove("over");fpPic([...e.dataTransfer.files].find(f=>/image|pdf/i.test(f.type)))});
document.addEventListener("paste",e=>{if(!FP.on||PREVIEW||/INPUT|TEXTAREA/.test(e.target.tagName))return;const f=[...(e.clipboardData&&e.clipboardData.items||[])].find(i=>/^image\//.test(i.type));if(f){e.preventDefault();fpPic(f.getAsFile())}});
addEventListener("resize",()=>{if(FP.on){fpDraw()}});
matchMedia("(orientation:portrait)").addEventListener("change",()=>setTimeout(()=>{if(FP.on&&TOUCH){fpFit();fpDraw()}},250));
moreHint($("fpTools"));
/* a plan with nothing in it yet belongs here, not in an empty 3d scene */
addEventListener("load",()=>{if(startEl.hidden&&!PREVIEW&&P[cur]&&!P[cur].rooms.length)fpOpen()});   // load, not a timer: safari could run that before start.js was there
Object.assign(window,{fpOpen,fpClose,fpFresh,fpDraft});Object.assign(FP,{go:fgGo,check:fCheck,pw:fPw,ruler:fRuleW,xAt:fXAt,sy:fSy,keep:fpKeep});
/* pictures of plans that were deleted a while ago */
setTimeout(()=>fpDB("readonly",st=>st.getAll()).then(l=>(l||[]).forEach(t=>{if(!P[t.id]&&Date.now()-(t.at||0)>14*864e5)fpDB("readwrite",st=>st.delete(t.id)).catch(()=>{})})).catch(()=>{}),8000);
}
if(typeof module!=="undefined")module.exports={fpTrace,fpMask,fpBoxes,fpParts,fpShape,fpLenIn,fpPoly,fpAdd,fpSplit,fpJoin,fpMoveWall,fpWallSet,fpMoveRoom,fpTidyOpen,fpFull,fpIssues,fpAdopt,fpRooms,fpEdges,fpSpan,fpArea,fpSetRoom,fpCut};
