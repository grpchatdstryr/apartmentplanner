/* wall math. run: node --test tests/
   sizes are inside sizes, in feet, wall face to wall face. "to the inch" here means off by less than a hundredth of an inch */
const test=require("node:test"),assert=require("node:assert/strict"),load=require("./load.js");
const A=load("ft"),M=load("m"),EPS=1/1200;
const copy=o=>JSON.parse(JSON.stringify(o)),near=(a,b,why,e=EPS)=>assert.ok(Math.abs(a-b)<e,`${why||""} got ${a}, want ${b}`);
const inside=(X,p,n,ax)=>X.fpInside(p.rooms.find(r=>r.n===n),ax);
const blank=()=>({rooms:[],open:[],furn:[],art:[],iw:1,ov:4});
/* same "random" every run, so a failure can be run again */
const dice=seed=>()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296};
const pick=(rnd,l)=>l[Math.floor(rnd()*l.length)];
/* no plan may ever hold a broken number, a paper-thin room, or a door off its wall */
function sound(X,p,why){p.rooms.forEach(r=>{["x","y","w","d"].forEach(k=>assert.ok(Number.isFinite(r[k]),`${why}: ${r.n}.${k}=${r[k]}`));assert.ok(r.w>.3&&r.d>.3,`${why}: ${r.n} is ${r.w} x ${r.d}`)});
  const E=X.fpEdges(p);(p.open||[]).filter(d=>!d.jn).forEach(d=>assert.ok(X.fpSpan(E,d.o,d.k,d.c),`${why}: ${d.n} hangs in the air`))}

test("typed lengths are read the way people write them",()=>{
  for(const[t,v]of[["12'3",12.25],["12' 3\"",12.25],["12′ 3″",12.25],["12 3",12.25],["12",12],["12.5",12.5],["147in",12.25],["12ft 3in",12.25],["12'3 1/2",12+3.5/12],["3.53 m",353/30.48],["353cm",353/30.48],["3,53 m",353/30.48]])near(A.parseLen(t,"ft"),v,t,1e-9);
  near(M.parseLen("3.53","ft"),353/30.48,"3.53",1e-9);near(M.parseLen("353","ft"),353/30.48,"353",1e-9);assert.equal(A.parseLen("big","ft"),null)});

test("what is shown reads back as the same size, feet and metric",()=>{for(let i=6;i<=600;i++){near(A.parseLen(A.fmtLen(i/12,"ft"),"ft"),i/12,`${i} in`,1e-9)}for(let c=20;c<=2000;c+=7){const v=c/30.48;near(M.parseLen(M.fmtLen(v,"ft"),"ft"),v,`${c} cm`,1e-6)}});

test("an l keeps its area and its outline, however it's cut into boxes",()=>{const p=blank();A.fpAdd(p,A.fpPoly([{x:0,y:0},{x:20,y:0},{x:20,y:8},{x:12,y:8},{x:12,y:18},{x:0,y:18}])[0],{n:"l"});
  assert.equal(p.rooms.length,2);assert.equal(p.rooms[0].j,p.rooms[1].j);near(A.fpArea(p.rooms),20*8+12*10);const S=A.fpShape(p.rooms);assert.equal(S.length,6);
  const top=S.find(e=>e.o==="h"&&e.s>0);near(A.fpLenIn(top),19.8,"long wall, inside");const notch=S.find(e=>e.o==="h"&&Math.abs(e.k-8)<.01);near(A.fpLenIn(notch),8,"wall at the notch: one normal corner, one inside-out one")});

test("a room drawn over another takes that space and nothing is counted twice",()=>{const p=blank();A.fpAdd(p,[{x:0,y:0,w:20,d:15}],{n:"living"});A.fpAdd(p,[{x:15,y:0,w:5,d:6}],{n:"closet"});assert.equal(A.fpRooms(p).length,2);near(A.fpArea(p.rooms),300);assert.equal(A.fpIssues(p).length,0)});

test("split then join gives the same room back",()=>{const p=blank();A.fpAdd(p,[{x:0,y:0,w:20,d:15}],{n:"living"});assert.ok(A.fpSplit(p,p.rooms[0],"v",8,5));assert.equal(p.rooms.length,2);assert.ok(A.fpJoin(p,p.rooms[0],p.rooms[1]));assert.equal(p.rooms.length,1);near(p.rooms[0].w,20);near(p.rooms[0].d,15)});

test("a traced room reads exactly what the picture says",()=>{const p=blank();const q=A.fpTrace(p,[{x:1,y:1},{x:13,y:1},{x:13,y:11},{x:1,y:11}]);A.fpAdd(p,A.fpPoly(q.pts)[0],{n:"a"});near(A.fpInside(p.rooms[0],"w"),12);near(A.fpInside(p.rooms[0],"d"),10);
  const q2=A.fpTrace(p,[{x:13.4,y:1},{x:22.4,y:1},{x:22.4,y:11},{x:13.4,y:11}]);A.fpAdd(p,A.fpPoly(q2.pts)[0],{n:"b"});near(A.fpInside(p.rooms[1],"w"),9,"next room, thick wall between");assert.equal(A.fpFaults(p).length,0)});

for(const[X,u,step]of[[A,"feet",1/12],[M,"metric",1/30.48]]){
  test(`every starting shape is clean: ${u}`,()=>{for(const s of X.FSHAPES){const p=s.make();sound(X,p,s.n);assert.deepEqual(copy(X.fpCheck(p)).map(c=>c.say),[],s.n);p.rooms.filter(r=>!r.j&&s.k!=="ell").forEach(r=>["w","d"].forEach(ax=>{const v=X.fpInside(r,ax)*12;assert.ok([0,1,2].some(n=>Math.abs(v-n*2.4-Math.round(v-n*2.4))<.02),`${s.n} ${r.n} ${ax} ${v}`)}))}});

  test(`one real size makes the whole shape fit: ${u}`,()=>{const rnd=dice(7);for(const s of X.FSHAPES)for(let n=0;n<40;n++){const p=s.make(),R=p.rooms.map((r,i)=>i).filter(i=>!p.rooms[i].j),i=pick(rnd,R),ax=pick(rnd,["w","d"]),v=Math.round(X.fpInside(p.rooms[i],ax)*(.6+rnd()*1.1)/step)*step;
      assert.ok(X.fpScaleTo(p,i,ax,v));near(X.fpInside(p.rooms[i],ax),v,`${s.n} ${p.rooms[i].n} ${ax}`);sound(X,p,s.n);assert.deepEqual(copy(X.fpFaults(p)).length,0,`${s.n} lines up after scaling`);
      assert.deepEqual(copy(X.fpCheck(p)).filter(c=>c.hard).map(c=>c.say),[],`${s.n} ${ax} ${v}`)}});

  test(`a typed size comes out exact, any room, any order: ${u}`,()=>{const rnd=dice(42);let kept=0,all=0;for(let n=0;n<160;n++){const s=pick(rnd,X.FSHAPES.filter(q=>q.k!=="one")),p=s.make(),want=new Map();
      const jobs=p.rooms.flatMap((r,i)=>r.j?[]:[[i,"w"],[i,"d"]]).sort(()=>rnd()-.5);
      for(const[i,ax]of jobs){const v=Math.round(X.fpInside(p.rooms[i],ax)*(.75+rnd()*.5)/step)*step,q=X.fpSetSize(p,i,ax,v,{});assert.ok(q.ok);near(X.fpInside(p.rooms[i],ax),v,`${s.n} ${p.rooms[i].n} ${ax} (${q.how})`);want.set(i+ax,v);sound(X,p,s.n);assert.equal(X.fpIssues(p).filter(z=>z.t==="overlap").length,0,`${s.n}: typing a size never puts rooms on top of each other`)}
      /* a size that had to give way is always reported, never silent */
      const off=new Set(copy(X.fpBroken(p)).map(b=>b.i+b.ax));for(const[k,v]of want){all++;const i=+k.slice(0,-1),ax=k.slice(-1);if(Math.abs(X.fpInside(p.rooms[i],ax)-v)<.02)kept++;else assert.ok(off.has(k),`${s.n}: ${p.rooms[i].n} ${ax} changed and nobody said so`)}}
    assert.ok(kept/all>.8,`typed sizes that survived: ${kept} of ${all}`)})}

test("typing one row, left to right, keeps every size",()=>{const p=A.FSHAPES.find(s=>s.k==="bed1").make(),set=(n,ax,v)=>{const q=A.fpSetSize(p,p.rooms.findIndex(r=>r.n===n),ax,v,{});assert.deepEqual(copy(q.hit),[],`${n} ${ax}`)};
  set("living","w",13.25);set("kitchen","w",8.5);set("living","d",15.5);set("kitchen","d",15.5);near(inside(A,p,"living","w"),13.25);near(inside(A,p,"kitchen","w"),8.5);near(inside(A,p,"living","d"),15.5);near(inside(A,p,"kitchen","d"),15.5)});

test("dragging a wall forgets the typed size, other typed sizes stay",()=>{const p=A.FSHAPES.find(s=>s.k==="bed1").make();A.fpSetSize(p,0,"w",13,{});A.fpSetSize(p,0,"d",16,{});const r=p.rooms[0];A.fpMoveWall(p,{o:"v",k:r.x+r.w,a:r.y,b:r.y+r.d},1);A.fpForget(p);assert.equal(p.rooms[0].ms.w,undefined);near(p.rooms[0].ms.d,16)});

test("a dropped room touches the others and never lands on one by accident",()=>{const rnd=dice(5),K=[[11,12],[13,16],[5,8],[6,2.5],[10,3.5],[3,6]];for(let n=0;n<400;n++){const p=pick(rnd,A.FSHAPES).make(),[w,d]=pick(rnd,K).map(v=>v+.2),pt={x:-15+rnd()*70,y:-15+rnd()*60},at=A.fpPlace(p,w,d,pt),B=p.rooms.map(A.fbox);
    assert.ok(Number.isFinite(at.x)&&Number.isFinite(at.y));const lap=A.fpShare(B,[{x:at.x,y:at.y,w,d}]);if(at.in==null)assert.ok(lap<.05,`outside, but ${lap} sq ft on top of a room`);else near(lap,w*d,"inside one room, all of it",.05);
    A.fpAdd(p,[{...copy(at),w,d}],{n:"new"});assert.equal(A.fpFaults(p).length,0,`touches, no gap (${n})`)}});

test("the check finds each kind of mistake and one tap fixes it",()=>{const box=(n,x,y,w,d)=>({n,x,y,w,d,f:"wood",c:"#b07a52"}),plan=(rooms,open=[])=>({...blank(),rooms,open});
  const types=p=>copy(A.fpCheck(p)).filter(c=>c.hard).map(c=>c.t).sort(),clean=(p,why)=>{A.fpFixAll(p);assert.deepEqual(types(p),[],why);sound(A,p,why)};
  let p=plan([box("living",0,0,14,14),box("bath",15.5,0,8,8)]);assert.ok(types(p).includes("gap"),"1.5 ft gap");const w=A.fpInside(p.rooms[1],"w");clean(p,"gap");near(A.fpInside(p.rooms[1],"w"),w,"closing a gap slides the room, its size stays");
  p=plan([box("living",0,0,14,14),box("bath",13.7,0,8,8)]);assert.ok(types(p).includes("overlap"));clean(p,"overlap");near(A.fpInside(p.rooms[1],"w"),7.8,"overlap: slides too");
  p=plan([box("living",0,0,14,14),box("bath",25,20,8,8)]);assert.ok(types(p).includes("island"));clean(p,"island");
  p=plan([box("living",0,0,14,14),box("bath",14,0,8,8)]);assert.deepEqual(types(p),["door","front"]);clean(p,"doors");assert.equal(p.open.length,2);
  p=plan([box("living",0,0,14,14),box("bedroom",14,0,12,14),box("closet",26,0,4,14)],[{t:"door",o:"h",k:0,c:3,w:3,n:"front door",s:1},{t:"door",o:"v",k:26,c:5,w:2.5,n:"closet door",s:1}]);assert.deepEqual(copy(A.fpCheck(p)).map(c=>c.say),["no way into bedroom and closet"]);clean(p,"cut off pair");
  p=plan([box("a",0,0,30,10),box("b",0,10,10,10),box("c",20,10,10,10),box("d",0,20,30,10)]);assert.ok(copy(A.fpCheck(p)).some(c=>c.t==="hole"),"hole in the middle");const h=A.fpCheck(p).find(c=>c.t==="hole");assert.ok(A.fpFix(p,h));assert.equal(A.fpHoles(p).length,0);
  p=plan([box("living",0,0,14,14)],[{t:"door",o:"h",k:0,c:4,w:3,n:"front door",s:1},{t:"door",o:"h",k:0,c:5,w:3,n:"door",s:1}]);assert.deepEqual(types(p),["double"]);clean(p,"two doors in one spot");
  p=plan([box("bath",0,0,1.5,8),box("living",1.5,0,14,8)]);assert.ok(copy(A.fpCheck(p)).some(c=>c.t==="size"),"a 1′ 3″ bath is a typo")});

test("a size that got changed by another one can be put back",()=>{const p={...blank(),rooms:[{n:"a",x:0,y:0,w:10,d:10},{n:"b",x:10,y:0,w:10,d:10},{n:"c",x:0,y:10,w:20,d:10}]};A.fpSetSize(p,0,"w",9.8,{});A.fpSetSize(p,1,"w",9.8,{});A.fpSetSize(p,2,"w",19.8,{});
  A.fpSetSize(p,0,"w",12,{side:1});const c=A.fpCheck(p).filter(c=>c.t==="typed");assert.equal(c.length,1);assert.match(c[0].say,/^b was 9′ 9½″ wide, now it's 7′ 7″$/)});

test("fix all cleans up messy plans, feet and metric",()=>{for(const X of[A,M]){const rnd=dice(99);let left=0,seen=0;for(let n=0;n<150;n++){const p=pick(rnd,X.FSHAPES.filter(s=>s.k!=="one")).make();p.rooms.forEach(r=>{if(r.j||rnd()<.5)return;const k=pick(rnd,["x","y"]);r[k]=+(r[k]+(rnd()-.5)*2.4).toFixed(2)});if(rnd()<.5)p.open=[];X.fpTidyOpen(p);
      const a=X.fpCheck(p).filter(c=>c.hard).length;if(!a)continue;seen++;X.fpFixAll(p);sound(X,p,"after fix all");const b=X.fpCheck(p).filter(c=>c.hard);if(b.length)left++}
    assert.ok(left/seen<.08,`${left} of ${seen} messy plans still had a mistake after fix all`)}});

test("a door put in by itself fits its wall and doesn't sit on another",()=>{const rnd=dice(3);for(let n=0;n<150;n++){const p=pick(rnd,A.FSHAPES).make();p.open=[];p.rooms.forEach((r,i)=>{if(!r.j&&rnd()<.5)A.fpSetSize(p,i,pick(rnd,["w","d"]),A.fpInside(r,"w")*(.8+rnd()*.4),{})});A.fpAutoDoors(p);sound(A,p,"auto doors");assert.ok(!A.fpCheck(p).some(c=>["door","front","double"].includes(c.t)),copy(A.fpCheck(p)).map(c=>c.say).join())}});

test("moving a wall there and back changes nothing",()=>{const rnd=dice(11);for(let n=0;n<200;n++){const p=pick(rnd,A.FSHAPES).make(),was=copy(p.rooms),E=copy(A.fpEdges(p)),e=pick(rnd,E),d=(rnd()-.5)*4,got=A.fpMoveWall(p,{o:e.o,k:e.k,a:e.a,b:e.b},d);if(got)A.fpMoveWall(p,{o:e.o,k:e.k+got,a:e.a,b:e.b},-got);
    p.rooms.forEach((r,i)=>["x","y","w","d"].forEach(k=>near(r[k],was[i][k],`${r.n}.${k}`,.002)))}});

test("a room drawn a bit off a wall takes that wall",()=>{const p=blank();A.fpAdd(p,[{x:0,y:0,w:14,d:15}],{n:"living"});let b=A.fpHug(p,{x:15.2,y:0,w:9,d:9},1.6);near(b.x,14);near(b.w,10.2,"and keeps a round size");b=A.fpHug(p,{x:12.9,y:0,w:9,d:9},1.6);near(b.x,14,"drawn a bit over it");
  b=A.fpHug(p,{x:17,y:0,w:9,d:9},1.6);near(b.x,17,"too far to be the same wall");b=A.fpHug(p,{x:0,y:16,w:12,d:9},1.6);near(b.y,15)});
