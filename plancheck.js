/* ---------- floor plan helpers: plain math, no screen ----------
   starting shapes, dropping a room in, typed sizes, doors by themselves, and the finish check.
   uses the shape math in floor.js. everything here works on a plan object, so tests/ runs it in node.

   a size someone typed is remembered on the room as r.ms = {w, d} (inside, in feet). that's how typing one room's size
   can leave the others you already typed alone, and how the check can tell you when one changed anyway. */

const fpInch=()=>typeof MET!=="undefined"&&MET?1/CM:1/12;                 // the smallest step people read: an inch, or a cm
const fpRound=(v,st=fpInch())=>Math.round(v/st)*st;
const fpInside=(r,ax)=>+(r[ax]-T).toFixed(4);
const fpAt=(p,r)=>p.rooms.indexOf(r);
const fpSameLine=(a,b)=>Math.abs(a-b)<.012;

/* ---------- starting shapes ----------
   everyday layouts, close enough to start from. sizes are inside, rooms touch, expandPlan adds the walls */
const fpMk=(rooms,open)=>{const F={bath:["tile","#eceef0"],kitchen:["vinyl","#d9cfc0"],bed:["carpet","#d8d2c8"],closet:["carpet","#d8d2c8"]};
  return{rooms:rooms.map(([n,x,y,w,d,j])=>{const f=F[Object.keys(F).find(k=>n.startsWith(k))]||["wood","#b07a52"],r={n,x,y,w,d,f:f[0],c:f[1]};if(j)r.j=j;return r}),
    open:open.map(([t,o,k,c,w,n,s,hg])=>{const d={t:t==="nowall"?"opening":t,o,k,c,w,n};if(t==="door"){d.s=s||1;d.hg=hg||1}if(t==="nowall")d.nowall=true;return d}),furn:[],art:[],ov:4}};
const fpNeatly=q=>{const p=expandPlan(q);fpNeat(p);return p};
const FSHAPES=[
  {k:"one",n:"one room",make:()=>expandPlan(fpMk([["room",0,0,12,14]],[["door","h",14,10,3,"front door",-1,1]]))},
  {k:"studio",n:"studio",make:()=>expandPlan(fpMk([["bath",0,0,7,8],["kitchen",7,0,11,8],["living",0,8,18,15]],
    [["door","v",18,5,3,"front door",-1,1],["door","h",8,5,2.5,"bath door",-1,1],["nowall","h",8,12.5,11,"kitchen to living (no wall)"]]))},
  {k:"bed1",n:"1 bed",make:()=>expandPlan(fpMk([["living",0,0,14,15],["kitchen",14,0,9,15],["bedroom",0,15,14,12],["bath",14,15,9,6],["closet",14,21,9,6]],
    [["door","h",0,11,3,"front door",1,-1],["nowall","v",14,7.5,15,"living to kitchen (no wall)"],["door","h",15,11.5,2.67,"bedroom door",1,1],["door","h",15,16,2.5,"bath door",1,-1],["door","v",14,24,2.5,"closet door",1,1]]))},
  {k:"hall1",n:"1 bed + hall",make:()=>expandPlan(fpMk([["living",0,0,14,18],["kitchen",14,0,10,9],["hall",14,9,10,3.5],["bath",14,12.5,10,5.5],["bedroom",0,18,14,12],["closet",14,18,10,4]],
    [["door","v",24,10.75,3,"front door",-1,1],["door","v",14,4.5,3,"kitchen door",1,1],["nowall","v",14,10.75,3.5,"hall to living (no wall)"],["door","h",12.5,19,2.5,"bath door",1,1],["door","h",18,3,2.67,"bedroom door",1,-1],["door","v",14,20,2.5,"closet door",1,1]]))},
  {k:"bed2",n:"2 bed",make:()=>fpNeatly(fpMk([["bedroom",0,0,12,12],["living",12,0,15,18],["bedroom 2",27,0,12,12],["bath",0,12,12,6],["kitchen",12,18,15,9],["bath 2",27,12,12,6]],
    [["door","h",27,19.5,3,"front door",-1,1],["nowall","h",18,19.5,15,"living to kitchen (no wall)"],["door","v",12,10,2.67,"bedroom door",-1,1],["door","v",27,10,2.67,"bedroom 2 door",1,1],["door","v",12,14,2.5,"bath door",-1,-1],["door","v",27,14,2.5,"bath 2 door",1,-1]]))},
  /* an l can't go through expandPlan (it would put a wall's width inside the room), so its walls are already in the numbers */
  {k:"ell",n:"l-shaped",make:()=>Object.assign(fpMk([["living",0,0,14.2,24.2,"j1"],["living",14.2,0,11.2,10.2,"j1"],["bedroom",14.2,10.2,11.2,14]],
    [["door","h",24.2,4,3,"front door",-1,-1],["door","v",14.2,13,2.67,"bedroom door",1,-1]]),{iw:1})}];

/* grow or shrink a whole plan so that one room side is exactly len inside. walls keep their thickness, doors their width,
   and every other size lands on a whole inch (cm), so nobody sees 13′ 1.37″ */
function fpScaleTo(p,i,ax,len){const r=p.rooms[i];if(!r||!(len>0))return false;const f=(len+T)/r[ax],full=fpFull(p);if(!(f>.1&&f<10))return false;
  const line=(lo,sz)=>{const L=flines(p.rooms.flatMap(q=>[q[lo],q[lo]+q[sz]])),to=[L[0]];for(let k=1;k<L.length;k++){const g=L[k]-L[k-1];to.push(to[k-1]+(g>T*1.5?Math.max(.5,fpRound((g-T)*f))+T:g))}
    return v=>{let k=L.findIndex(q=>v<=q+.004);if(k<=0)return k?to[to.length-1]+(v-L[L.length-1])*f:to[0]+(v-L[0])*f;if(Math.abs(v-L[k])<=.004)return to[k];return to[k-1]+(v-L[k-1])/(L[k]-L[k-1])*(to[k]-to[k-1])}};
  const mx=line("x","w"),my=line("y","d");
  p.rooms.forEach(q=>{const x=mx(q.x),y=my(q.y),x1=mx(q.x+q.w),y1=my(q.y+q.d);q.x=fr4(x);q.y=fr4(y);q.w=fr4(x1-x);q.d=fr4(y1-y);delete q.ms});
  (p.open||[]).concat(p.art||[]).forEach(d=>{const h=d.o==="h";d.k=fr4(h?my(d.k):mx(d.k));d.c=fr4(h?mx(d.c):my(d.c))});
  fpSetSize(p,i,ax,len,{});fpTidyOpen(p,full);syncJoins(p);return true}

/* ---------- who touches whom ---------- */
/* the stretches two rooms share as a wall */
function fpShared(A,Z){const out=[];fpShape(A).forEach(e=>fpShape(Z).forEach(f=>{if(e.o!==f.o||e.s===f.s||!fpSameLine(e.k,f.k))return;const a=Math.max(e.a,f.a),b=Math.min(e.b,f.b);if(b-a>.05)out.push({o:e.o,k:e.k,a,b,s:e.s})}));return out.sort((x,y)=>(y.b-y.a)-(x.b-x.a))}
/* groups that hang together. near(i,j) says whether two of them do */
function fpGroups(n,near){const g=Array.from({length:n},(_,i)=>i),top=i=>g[i]===i?i:(g[i]=top(g[i]));for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(near(i,j))g[top(i)]=top(j);
  const m=new Map();for(let i=0;i<n;i++){const t=top(i);if(!m.has(t))m.set(t,[]);m.get(t).push(i)}return[...m.values()]}
/* empty spots with rooms all around them */
function fpHoles(p){if(p.rooms.length<3)return[];const B=p.rooms.map(fbox),x0=Math.min(...B.map(b=>b.x))-2,y0=Math.min(...B.map(b=>b.y))-2,x1=Math.max(...B.map(b=>b.x+b.w))+2,y1=Math.max(...B.map(b=>b.y+b.d))+2;
  return fpParts(fpMask([B,[{x:x0,y:y0,w:x1-x0,d:y1-y0}]],(x,y)=>!fin(B,x,y))).filter(H=>!H.some(b=>b.x<x0+.01)&&fpArea(H)>=1&&Math.min(...H.map(b=>Math.max(b.w,b.d)))>.9&&Math.max(...H.map(b=>Math.min(b.w,b.d)))>=.9)}
/* two walls that face each other with a narrow empty strip between them: almost always a room that was put down a bit off */
const FSTRIP=2.05;
function fpStrips(p){const R=fpRooms(p),E=R.map(q=>fpShape(q.B)),B=p.rooms.map(fbox),H=fpHoles(p),out=[];
  for(let a=0;a<R.length;a++)for(let b=0;b<R.length;b++){if(a===b)continue;E[a].forEach(e=>{if(e.s>0)return;E[b].forEach(f=>{if(f.o!==e.o||f.s<0)return;const g=f.k-e.k,lo=Math.max(e.a,f.a),hi=Math.min(e.b,f.b);if(g<.6||g>FSTRIP||hi-lo<1)return;
      const at=e.o==="v"?{x:e.k,y:lo,w:g,d:hi-lo}:{x:lo,y:e.k,w:hi-lo,d:g};if(fpShare(B,[at])>.05||fpShare(H.flat(),[at])>.05)return;out.push({t:"strip",A:R[a],Z:R[b],e,f,...at})})})}
  return out}
/* everything that keeps rooms from fitting together, one per pair of rooms */
function fpFaults(p){const seen=new Map();fpIssues(p).concat(fpStrips(p)).forEach(q=>{const k=(q.t==="overlap"?"o":"g")+[q.A.i,q.Z.i].sort((a,b)=>a-b).join("_"),was=seen.get(k);if(!was||q.w*q.d>was.w*was.d)seen.set(k,q)});
  const R=fpRooms(p),L=[...seen.values()],G=fpGroups(R.length,(i,j)=>fpShared(R[i].B,R[j].B).some(s=>s.b-s.a>.4));
  if(G.length>1){G.sort((a,b)=>b.reduce((s,i)=>s+fpArea(R[i].B),0)-a.reduce((s,i)=>s+fpArea(R[i].B),0));
    G.slice(1).forEach(g=>{if(!L.some(q=>g.some(i=>R[i].i===q.A.i||R[i].i===q.Z.i)))L.push({t:"island",A:R[g[0]],Z:R[G[0][0]],g:g.map(i=>R[i].i)})})}
  return L}

/* ---------- try several ways, keep the best ----------
   each way is a function that changes a copy. lowest score wins: no broken plan first, then sizes that were typed, then doors */
const fpCopy=p=>({rooms:clone(p.rooms),open:clone(p.open||[]),art:(p.art||[]).map(a=>({...a})),iw:p.iw});
const fpBroken=p=>p.rooms.flatMap((r,i)=>r.j||!r.ms?[]:["w","d"].filter(ax=>r.ms[ax]!=null&&Math.abs(fpInside(r,ax)-r.ms[ax])>.02).map(ax=>({i,ax,was:r.ms[ax],now:fpInside(r,ax)})));
/* how many different wall lines a plan has. fewer = neater: walls that meet in one line */
const fpLines=p=>flines(p.rooms.flatMap(r=>[r.x,r.x+r.w])).length+flines(p.rooms.flatMap(r=>[r.y,r.y+r.d])).length;
function fpTouching(p){const R=fpRooms(p);let n=0;for(let a=0;a<R.length;a++)for(let b=a+1;b<R.length;b++)if(fpShared(R[a].B,R[b].B).some(s=>s.b-s.a>1.5))n++;return n}
function fpBest(p,ways,extra){const n0=fpTouching(p),had=new Set(fpBroken(p).map(b=>b.i+b.ax));let best=null;
  ways.forEach((w,n)=>{const q=fpCopy(p),full=fpFull(q);if(w.go(q)===false||q.rooms.some(r=>!(r.w>FMIN-.01&&r.d>FMIN-.01)))return;const lost=fpTidyOpen(q,full);
    const s=fpFaults(q).length*20+fpBroken(q).filter(b=>!had.has(b.i+b.ax)).length*50+lost*10+Math.max(0,n0-fpTouching(q))*8+(w.cost||0)+n*.01+(extra?extra(q):0);
    if(!best||s<best.s)best={s,q,w,lost}});return best}
const fpSwap=(p,q)=>{p.rooms=q.rooms;p.open=q.open;p.art=q.art};

/* ---------- typed sizes ----------
   which wall should move when someone types a width? the right one, unless that ruins something: a size typed before, a door, rooms
   that touch. then everything past the wall slides over instead, or the left wall moves. side: -1 / 1 = always that wall, 0 = pick */
function fpPush(p,o,k,delta){const v=o==="v",x=v?"x":"y",w=v?"w":"d",past=q=>q>k-.012;
  for(const r of p.rooms){const a=r[x],b=a+r[w];if(past(a))r[x]=fr4(a+delta);else if(past(b)){r[w]=fr4(r[w]+delta);if(r[w]<FMIN)return false}}
  (p.open||[]).concat(p.art||[]).forEach(d=>{if(d.o===o){if(past(d.k))d.k=fr4(d.k+delta)}else if(d.c>k)d.c=fr4(d.c+delta)});return true}
function fpSetSize(p,i,ax,v,{side=0,solo=false}={}){const r=p.rooms[i];if(!r||r.j)return{ok:false};v=fr4(v);const d=v-fpInside(r,ax),vv=ax==="w",o=vv?"v":"h",a=vv?r.y:r.x,b=a+(vv?r.d:r.w),lo=vv?r.x:r.y,hi=lo+r[ax];
  const know=q=>q.rooms[i].ms=Object.assign({},q.rooms[i].ms,{[ax]:v});if(Math.abs(d)<5e-4){know(p);return{ok:true,got:v,hit:[]}}
  const wall=(k,s)=>q=>{const r2=q.rooms[i],only=solo?[r2]:null;if(!fpMoveWall(q,{o,k,a,b},s*d,only))return false;if(solo)fpRooms(q).forEach(z=>{if(z.r!==r2&&fpShare(z.B,[r2])>.05)fpSetParts(q,z.r,fpCut(z.B.map(fbox),[fbox(r2)]))})};
  const ways=[];if(side>=0)ways.push({how:"hi",go:wall(hi,1)});if(!side&&!solo)ways.push({how:"push",cost:2,go:q=>fpPush(q,o,hi,d)});if(side<=0)ways.push({how:"lo",cost:4,go:wall(lo,-1)});
  const was=fpBroken(p).map(q=>q.i+q.ax),got=fpBest(p,ways.map(w=>({...w,go:q=>{q.rooms[i].ms=Object.assign({},q.rooms[i].ms,{[ax]:undefined});return w.go(q)}})),q=>Math.min(9e3,Math.abs(fpInside(q.rooms[i]||r,ax)-v)*1e3));
  if(!got)return{ok:false};const me=got.q.rooms[i];if(me)delete me.ms;fpSwap(p,got.q);if(me){me.ms=Object.assign({},r.ms);know(p);if(Math.abs(fpInside(me,ax)-v)>.02)delete me.ms[ax]}
  return{ok:true,got:me?fpInside(me,ax):0,lost:got.lost,how:got.w.how,hit:[...new Set(fpBroken(p).filter(q=>q.i!==i&&!was.includes(q.i+q.ax)).map(q=>p.rooms[q.i].n))]}}
/* walls that were dragged, drawn over or split are no longer the size someone typed. kept: the ones that were already off */
function fpForget(p,kept=[]){p.rooms.forEach((r,i)=>{if(!r.ms)return;if(r.j){delete r.ms;return}["w","d"].forEach(ax=>{if(r.ms[ax]!=null&&Math.abs(fpInside(r,ax)-r.ms[ax])>.005&&!kept.includes(r.n+ax))delete r.ms[ax]});if(r.ms.w==null&&r.ms.d==null)delete r.ms})}

/* ---------- dropping a room in ----------
   you tap about where it goes. inside a room it tucks against the nearest walls. outside, it sits flush against the nearest wall,
   lined up with a corner when one is close. it never lands on top of something by a few inches */
function fpPlace(p,w,d,pt){const free={x:fr4(fpRound(pt.x-w/2,.25)),y:fr4(fpRound(pt.y-d/2,.25))};if(!p.rooms.length)return free;
  const host=fpRooms(p).find(q=>fin(q.B,pt.x,pt.y));
  if(host){const b=host.B.filter(q=>pt.x>=q.x&&pt.x<=q.x+q.w&&pt.y>=q.y&&pt.y<=q.y+q.d)[0];
    if(w<=b.w+.01&&d<=b.d+.01&&w*d<b.w*b.d*.8){const one=(v,lo,sz,s)=>{const x=Math.max(lo,Math.min(lo+sz-s,v-s/2)),l=x-lo,h=lo+sz-s-x;return{x,l,h,m:Math.min(l,h)}},X=one(pt.x,b.x,b.w,w),Y=one(pt.y,b.y,b.d,d);
      const tuck=(A,lo,sz,s)=>A.l<=A.h?lo:lo+sz-s,ax=X.m<=Y.m;return{x:fr4(ax||X.m<2.5?tuck(X,b.x,b.w,w):b.x+T+fpRound(X.l-T,.25)),y:fr4(!ax||Y.m<2.5?tuck(Y,b.y,b.d,d):b.y+T+fpRound(Y.l-T,.25)),in:host.i}}
    }
  const B=p.rooms.map(fbox),L=[],n0=fpFaults(p).length;
  fpEdges(p).forEach(e=>{const h=e.o==="h",len=h?w:d,thick=h?d:w,al=h?pt.x:pt.y,k=e.s>0?e.k-thick:e.k,lap=Math.min(2,(e.b-e.a)*.8,len*.8),lo=e.a+lap-len,hi=e.b-lap,c=Math.max(lo,Math.min(hi,al-len/2)),near=[e.a,e.b-len,e.a-len,e.b].filter(q=>q>=lo-.01&&q<=hi+.01);
    const opts=near.map(q=>[q,Math.abs(q-c)<2?-1:0]).concat([[e.a+T+fpRound(c-e.a-T,.25),0]]);
    opts.forEach(([q,bonus])=>{const x=h?q:k,y=h?k:q;if(bonus===0&&near.includes(q))return;if(fpShare(B,[{x,y,w,d}])>.02)return;const s=Math.hypot(x+w/2-pt.x,y+d/2-pt.y)+bonus;L.push({s,x:fr4(x),y:fr4(y)})})});
  L.sort((a,b)=>a.s-b.s);const best=L.slice(0,16).find(q=>fpFaults({rooms:[...p.rooms,{n:"new",x:q.x,y:q.y,w,d}]}).length<=n0)||L[0];return best?{x:best.x,y:best.y}:free}   // not beside a third room with a sliver of space left

/* a box drawn by hand a bit short of a wall, or a bit past it, meant that wall. only the drawn side moves, nobody else's */
function fpHug(p,b,max){let x0=b.x,y0=b.y,x1=b.x+b.w,y1=b.y+b.d;const E=fpEdges(p),side=(o,s,k,a,z)=>{let m=null;E.forEach(e=>{if(e.o!==o||e.s!==s||Math.min(e.b,z)-Math.max(e.a,a)<Math.min(1,(z-a)*.5))return;const g=Math.abs(e.k-k);if(g<max&&(!m||g<m.g))m={g,k:e.k}});return m?m.k:k};
  /* the side that didn't find a wall gives the room a round size again */
  const one=(o,lo,hi,a,z)=>{const l=side(o,-1,lo,a,z),h=side(o,1,hi,a,z);if(h-l<1)return[lo,hi];const st=MET?10/CM:.25,len=T+Math.max(1,fpRound(h-l-T,st));return l!==lo&&h===hi?[l,l+len]:h!==hi&&l===lo?[h-len,h]:[l,h]};
  [x0,x1]=one("v",x0,x1,y0,y1);[y0,y1]=one("h",y0,y1,x0,x1);return{x:fr4(x0),y:fr4(y0),w:fr4(x1-x0),d:fr4(y1-y0)}}

/* ---------- doors by themselves ---------- */
const fpPublic=n=>/entry|foyer|hall|corridor/i.test(n)?3:/living|dining|kitchen|great|main|studio|family/i.test(n)?2:/bed|bath|closet|laundry|balcony|patio|pantry|toilet/i.test(n)?0:1;
/* rooms on either side of a door (one room: it leads outside) */
const fpSides=(E,d)=>[...new Set(E.filter(e=>e.o===d.o&&Math.abs(e.k-d.k)<.05&&d.c>e.a&&d.c<e.b).map(e=>e.i))];
const fpWays=(p,E)=>(p.open||[]).filter(d=>d.t!=="window"&&!d.jn).map(d=>({d,s:fpSides(E,d)}));
/* a door on a stretch of wall [a,b]: near a corner like real ones, clear of what's already on that wall. null when it won't fit */
function fpDoorIn(p,E,o,k,a,b,w,n,into){const len=b-a-T;w=Math.min(w,len);if(w<1.7)return null;const lo=a+HT+w/2,hi=b-HT-w/2,off=Math.min(.35,(hi-lo)/2),busy=c=>(p.open||[]).some(d=>!d.jn&&d.o===o&&Math.abs(d.k-k)<.05&&Math.abs(d.c-c)<(d.w+w)/2+.15);
  const c=[lo+off,hi-off,(lo+hi)/2,lo+(hi-lo)*.3,lo+(hi-lo)*.7].find(c=>!busy(c));if(c==null)return null;const s=E.filter(e=>e.o===o&&Math.abs(e.k-k)<.05&&c>e.a&&c<e.b),q=s.find(e=>e.i===into)||s[0];if(!q)return null;
  return{t:"door",o,k,c:fr4(c),w:fr4(w),lock:false,n,s:q.s,hg:c>(a+b)/2?1:-1}}
/* let room group g out: a door in the best wall it shares with a room that isn't in it */
function fpLetOut(p,g){const E=fpEdges(p),R=fpRooms(p),inG=R.filter(q=>g.includes(q.i)),out=R.filter(q=>!g.includes(q.i));let c=[];
  inG.forEach(A=>out.forEach(Z=>fpShared(A.B,Z.B).forEach(s=>{if(s.b-s.a>2)c.push({A,Z,s,v:fpPublic(Z.r.n)*4+fpPublic(A.r.n)+Math.min(4,s.b-s.a)*.5})})));
  c.sort((x,y)=>y.v-x.v);for(const{A,Z,s}of c){const sm=fpArea(A.B)<fpArea(Z.B)?A:Z,wide=/closet|laundry/i.test(sm.r.n)&&s.b-s.a>5.2,d=fpDoorIn(p,E,s.o,s.k,s.a,s.b,wide?4:/bath|closet|laundry/i.test(sm.r.n)?2.5:2.67,sm.r.n+" door",sm.i);
    if(d){if(wide){d.pair=true;d.c=fr4((s.a+s.b)/2);if((p.open||[]).some(q=>!q.jn&&q.o===d.o&&Math.abs(q.k-d.k)<.05&&Math.abs(q.c-d.c)<(q.w+d.w)/2)){d.pair=false;delete d.pair;d.w=2.5;const z=fpDoorIn(p,E,s.o,s.k,s.a,s.b,2.5,d.n,sm.i);if(!z)continue;Object.assign(d,z)}}
      p.open.push(d);return d}}return null}
/* stretches of wall with nothing on the other side */
function fpOutside(p){const E=fpEdges(p),H=fpHoles(p).flat(),B=p.rooms.map(fbox),out=[];E.forEach(e=>{let L=[[e.a,e.b]];E.forEach(f=>{if(f.o!==e.o||f.s===e.s||!fpSameLine(f.k,e.k))return;L=L.flatMap(([a,b])=>[[a,Math.min(b,f.a)],[Math.max(a,f.b),b]]).filter(([a,b])=>b-a>.05)});
    L.forEach(([a,b])=>{const m=(a+b)/2,k=e.k-e.s*.5,x=e.o==="h"?m:k,y=e.o==="h"?k:m;if(!fin(H,x,y)&&!fin(B,x,y))out.push({o:e.o,k:e.k,a,b,s:e.s,i:e.i,r:e.r})})});return out}
function fpFrontDoor(p){const E=fpEdges(p),L=fpOutside(p).filter(q=>q.b-q.a>2.4&&!/balcony|patio/i.test(q.r.n)).map(q=>({q,v:fpPublic(q.r.n)*10+Math.min(8,q.b-q.a)})).sort((a,b)=>b.v-a.v);
  for(const{q}of L){const d=fpDoorIn(p,E,q.o,q.k,q.a,q.b,3,"front door",q.i);if(d){p.open.push(d);return d}}return null}
/* which rooms can be walked to from each other, and is there a way in */
function fpReach(p){const E=fpEdges(p),R=fpRooms(p),W=fpWays(p,E),at=new Map(R.map((q,n)=>[q.i,n])),G=fpGroups(R.length,(a,b)=>W.some(w=>w.s.length>1&&w.s.some(i=>at.get(i)===a)&&w.s.some(i=>at.get(i)===b))).map(g=>g.map(n=>R[n].i));
  const front=W.filter(w=>w.s.length===1&&!w.d.nowall||w.s.length===1&&w.d.w<6).filter(w=>!/balcony|patio/i.test(p.rooms[w.s[0]].n)),home=G.find(g=>front.some(w=>g.includes(w.s[0])))||null;
  const area=g=>g.reduce((s,i)=>s+fpArea(fpMates(p,p.rooms[i])),0),main=home&&(G.length<2||area(home)>40)?home:G.slice().sort((a,b)=>area(b)-area(a))[0];
  return{G,main,front}}
/* every door a plan still needs. gives back how many went in */
function fpAutoDoors(p){p.open=p.open||[];let n=0;for(let t=0;t<80;t++){const{G,main}=fpReach(p),L=G.filter(g=>g!==main);let did=false;for(const g of L)if(fpLetOut(p,g)){n++;did=true;break}if(!did)break}
  if(p.rooms.length&&!fpReach(p).front.length&&fpFrontDoor(p))n++;return n}

/* ---------- the finish check ----------
   what a person would trip over in 3d, each with a fix when there is one. hard = really wrong. soft = maybe fine, so it can be waved off.
   guess: also list rooms whose size was never typed */
const fpSay=(...n)=>n.length<3?n.join(" and "):n.slice(0,2).join(", ")+` and ${n.length-2} more`;
function fpCheck(p,{guess=false}={}){const out=[],R=fpRooms(p),E=fpEdges(p),box=i=>fpMates(p,p.rooms[i]).map(fbox),nm=i=>p.rooms[i].n,len=v=>fmtLen(v,"ft");if(!R.length)return out;
  const F=fpFaults(p);F.forEach(q=>{const a=q.A.r.n,z=q.Z.r.n,k=q.t+":"+[a,z].sort().join("|");
    if(q.t==="overlap")out.push({id:k,t:q.t,hard:1,q,say:`${a} and ${z} sit on top of each other`,fix:"fix it",at:[fbox(q)],rooms:[q.A.i,q.Z.i]});
    else if(q.t==="island")out.push({id:"island:"+q.g.map(nm).join("|"),t:q.t,hard:1,q,say:`${fpSay(...q.g.map(nm))} ${q.g.length>1?"don't":"doesn't"} touch the other rooms`,fix:"move it over",at:q.g.flatMap(box),rooms:q.g});
    else out.push({id:k,t:"gap",hard:1,q,say:`${len(Math.min(q.w,q.d))} gap between ${a} and ${z}`,fix:"close it",at:[fbox(q)],rooms:[q.A.i,q.Z.i]})});
  fpBroken(p).forEach(b=>out.push({id:`typed:${nm(b.i)}:${b.ax}`,t:"typed",hard:1,b,say:`${nm(b.i)} was ${len(b.was)} ${b.ax==="w"?"wide":"deep"}, now it's ${len(b.now)}`,fix:"put it back",at:box(b.i),rooms:[b.i]}));
  const D=(p.open||[]).filter(d=>!d.jn);for(let a=0;a<D.length;a++)for(let b=a+1;b<D.length;b++){const x=D[a],y=D[b];if(x.o===y.o&&Math.abs(x.k-y.k)<.05&&(x.w+y.w)/2-Math.abs(x.c-y.c)>.3){const d=x.nowall?y:y.nowall?x:y;
      if(!(x.nowall&&y.nowall))out.push({id:`double:${x.o}${x.k}:${x.c}:${y.c}`,t:"double",hard:1,d,say:x.nowall||y.nowall?`${d.n||d.t} sits where there's no wall`:`${x.n||x.t} and ${y.n||y.t} overlap`,fix:"take one out",at:[d.o==="h"?{x:d.c-d.w/2,y:d.k-.4,w:d.w,d:.8}:{x:d.k-.4,y:d.c-d.w/2,w:.8,d:d.w}],rooms:[]})}}
  if(R.length){const{G,main,front}=fpReach(p),off=new Set(F.filter(q=>q.t==="island").flatMap(q=>q.g));
    G.filter(g=>g!==main&&!g.every(i=>off.has(i))).forEach(g=>{const can=!!fpLetOut(fpCopy(p),g);out.push({id:"door:"+g.map(nm).join("|"),t:"door",hard:1,g,say:g.length>1?`no way into ${fpSay(...g.map(nm))}`:`${nm(g[0])} has no door`,fix:can?"add a door":null,at:g.flatMap(box),rooms:g})});
    if(!front.length)out.push({id:"front",t:"front",hard:1,say:"no front door yet",fix:fpFrontDoor(fpCopy(p))?"add one":null,at:[],rooms:[]})}
  R.forEach(({r,i,B})=>{if(B.length>1)return;const w=fpInside(r,"w"),d=fpInside(r,"d"),s=Math.min(w,d),big=Math.max(w,d),min=/bed|living|kitchen|dining/i.test(r.n)?4:/bath/i.test(r.n)?2.4:1.2;
    if(s<min||big>70){const bad=s<min?s:big;out.push({id:`size:${r.n}:${bad.toFixed(2)}`,t:"size",i,say:`${r.n} is ${s<min?"only ":""}${len(bad)} ${bad===w?"wide":"deep"}. typo?`,look:"check it",at:box(i),rooms:[i]})}});
  fpHoles(p).forEach(H=>{const a=fpArea(H),b=H[0];out.push({id:`hole:${b.x.toFixed(1)}:${b.y.toFixed(1)}`,t:"hole",H,say:`empty spot in the middle, about ${len(fpRound(b.w-T))} × ${len(fpRound(b.d-T))}`,fix:a<45?"make it a closet":"make it a room",at:H,rooms:[]})});
  if(guess){const g=R.filter(q=>q.B.length===1&&!(q.r.ms&&q.r.ms.w!=null&&q.r.ms.d!=null));if(g.length)out.push({id:"guess",t:"guess",say:!R.some(q=>q.r.ms)?"no real sizes typed yet":`still a guess: ${fpSay(...g.map(q=>q.r.n))}`,look:"type sizes",at:[],rooms:g.map(q=>q.i)})}
  return out}

/* one tap: fix this one thing. changes p, true when it worked */
function fpFix(p,c){p.open=p.open||[];
  if(c.t==="door")return!!fpLetOut(p,c.g);if(c.t==="front")return!!fpFrontDoor(p);
  if(c.t==="double"){const s=JSON.stringify(c.d),i=p.open.findIndex(d=>JSON.stringify(d)===s);if(i<0)return false;p.open.splice(i,1);return true}
  if(c.t==="typed"){const s=fpSetSize(p,c.b.i,c.b.ax,c.b.was,{});return s.ok&&Math.abs(s.got-c.b.was)<.02}
  if(c.t==="hole"){const n=fpArea(c.H)<45?"closet":"room",r=Object.assign({n:fpName(p,n),f:n==="closet"?"carpet":"wood",c:n==="closet"?"#d8d2c8":"#b07a52"},c.H[0]);p.rooms.push(r);fpSetRoom(p,r,c.H.map(fbox));syncJoins(p);const i=fpAt(p,r),g=fpReach(p).G.find(g=>g.includes(fpRooms(p).find(q=>q.B.includes(r)).i));if(i>=0&&g)fpLetOut(p,g);return true}
  if(!c.q)return false;const q=c.q,n0=fpFaults(p).length;let ways=[];
  const slide=(ids,dx,dy)=>z=>{ids.forEach(i=>fpMoveRoom(z,z.rooms[i],dx,dy))},wall=(e,to)=>z=>fpMoveWall(z,{o:e.o,k:e.k,a:e.a,b:e.b},to-e.k)?true:false;
  if(q.t==="island"){const R=fpRooms(p),mine=R.filter(z=>q.g.includes(z.i)),rest=R.filter(z=>!q.g.includes(z.i)),E1=mine.flatMap(z=>fpShape(z.B)),E2=rest.flatMap(z=>fpShape(z.B)),M=mine.flatMap(z=>z.B.map(fbox)),O=rest.flatMap(z=>z.B.map(fbox)),c2=[];
    E1.forEach(e=>E2.forEach(f=>{if(e.o!==f.o||e.s===f.s)return;const g=f.k-e.k,over=Math.min(e.b,f.b)-Math.max(e.a,f.a),need=Math.min(3,e.b-e.a,f.b-f.a);[...(over>=need-.01?[0]:[]),f.a-e.a,f.b-e.b].forEach(s=>{const dx=e.o==="v"?g:s,dy=e.o==="v"?s:g;if(Math.min(e.b+s,f.b)-Math.max(e.a+s,f.a)<need-.01)return;c2.push([Math.hypot(dx,dy),dx,dy])})}));
    c2.sort((a,b)=>a[0]-b[0]);const hit=c2.find(([,dx,dy])=>fpShare(M.map(b=>({...b,x:b.x+dx,y:b.y+dy})),O)<.02);if(!hit)return false;ways=[{go:slide(q.g,hit[1],hit[2])}]}
  else{const v=q.t==="overlap"?q.w<=q.d:q.e.o==="v",g=v?q.w:q.d,ed=(G,k)=>fpShape(G.B).find(e=>e.o===(v?"v":"h")&&fpSameLine(e.k,k)&&Math.min(e.b,v?q.y+q.d:q.x+q.w)-Math.max(e.a,v?q.y:q.x)>.01),k0=v?q.x:q.y,k1=k0+g,A=q.A.i,Z=q.Z.i;
    const sl=(i,s)=>({cost:1,go:slide([i],v?s*g:0,v?0:s*g)}),sz=g*3;
    if(q.t==="overlap"){ways=[sl(A,1),sl(A,-1),sl(Z,1),sl(Z,-1)];[[q.A,q.Z],[q.Z,q.A]].forEach(([x,y])=>ways.push({cost:4+Math.min(12,sz)+(fpArea(x.B)<fpArea(y.B)?3:0),go:z=>{fpSetParts(z,z.rooms[x.i],fpCut(fpMates(z,z.rooms[x.i]).map(fbox),fpMates(z,z.rooms[y.i]).map(fbox)))}}))}
    else ways=[sl(A,1),sl(Z,-1),{cost:1.5,go:z=>fpPush(z,v?"v":"h",k1,-g)}];
    [[q.A,q.Z],[q.Z,q.A]].forEach(([x,y])=>{const c0=3+Math.min(12,sz)+(fpArea(x.B)<fpArea(y.B)?0:1);[[k0,k1],[k1,k0]].forEach(([a,b])=>{const e=ed(x,a);if(e)ways.push({cost:c0,go:wall(e,b)})})})}
  const L0=fpLines(p),b=fpBest(p,ways,z=>(fpLines(z)-L0)*1.5+(z.rooms.length===p.rooms.length?z.rooms.reduce((s,r,i)=>s+Math.abs(r.w-p.rooms[i].w)+Math.abs(r.d-p.rooms[i].d),0)*4:0));if(!b||fpFaults(b.q).length>=n0)return false;fpSwap(p,b.q);syncJoins(p);return true}
/* all of the hard ones, in an order that makes sense: walls first, then doors. gives back how many are gone */
const FORDER=["overlap","gap","island","typed","double","door","front"];
function fpFixAll(p,skip=[]){let n=0;const tried=new Set(skip);for(let t=0;t<120;t++){const L=fpCheck(p).filter(c=>c.hard&&c.fix&&!tried.has(c.id)).sort((a,b)=>FORDER.indexOf(a.t)-FORDER.indexOf(b.t));if(!L.length)break;
    const c=L[0];tried.add(c.id);if(c.t==="typed"&&n>40)continue;if(fpFix(p,c))n++}
  fpForget(p,fpBroken(p).map(b=>p.rooms[b.i].n+b.ax));return n}
/* turning printed sizes into walls can leave neighbors a wall's width off each other, where one long room meets two short ones. close those */
function fpNeat(p){let n=0;for(let t=0;t<30;t++){const q=fpCheck(p).find(c=>(c.t==="gap"||c.t==="overlap")&&Math.min(c.q.w,c.q.d)<=T*2.1);if(!q||!fpFix(p,q))break;n++}return n}
if(typeof module!=="undefined")module.exports={FSHAPES,fpScaleTo,fpSetSize,fpPush,fpPlace,fpAutoDoors,fpCheck,fpFix,fpFixAll,fpFaults,fpHoles,fpStrips,fpReach,fpForget,fpBroken,fpNeat,fpHug};
