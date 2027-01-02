/* the 1 ft grid tells the truth: run node --test tests/
   every room counts from its own inside walls, so the squares on the floor add up to the size on its name tag */
const test=require("node:test"),assert=require("node:assert/strict"),load=require("./load.js");
const A=load("ft"),M=load("m"),EPS=1/1200,T=.2,HT=.1;
const near=(a,b,why,e=EPS)=>assert.ok(Math.abs(a-b)<e,`${why||""} got ${a}, want ${b}`);
const box=(n,x,y,w,d,o)=>({n,x,y,w:w+T,d:d+T,f:"wood",...o}),plan=rooms=>({rooms,open:[],furn:[],art:[],iw:1,ov:4});   // w and d are inside sizes here
const dice=seed=>()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296},pick=(rnd,l)=>l[Math.floor(rnd()*l.length)];
const of=(X,p,n)=>X.gridRooms(p).find(R=>R.r.n===n),lines=(X,R,o)=>[...X.gridFloor(R)].filter(l=>l.o===o),ks=(X,R,o)=>[...new Set(lines(X,R,o).map(l=>l.k))].sort((a,b)=>a-b);
/* floor a room really has: its boxes, minus half a wall along the outline */
const floorAt=(B,x,y)=>[[-1,-1],[1,-1],[-1,1],[1,1]].every(([i,j])=>B.some(q=>{const u=x+i*(HT-.003),v=y+j*(HT-.003);return u>=q.x-1e-6&&u<=q.x+q.w+1e-6&&v>=q.y-1e-6&&v<=q.y+q.d+1e-6}));

test("a room 12 by 10 inside shows 12 by 10 whole squares, wherever it sits",()=>{for(const[x,y]of[[0,0],[.37,-4.81],[14.2,7.9]]){const p=plan([box("a",x,y,12,10)]),R=of(A,p,"a"),v=ks(A,R,"v"),h=ks(A,R,"h");
  assert.equal(v.length,13);assert.equal(h.length,11);near(v[0],x+HT,"first line is the left wall");near(v[12],x+12+HT,"last line is the right wall");near(h[0],y+HT,"top wall");near(h[10],y+10+HT,"bottom wall");
  lines(A,R,"v").forEach(l=>{near(l.a,y+HT,"starts at the wall");near(l.b,y+10+HT,"ends at the wall")})}});

test("the next room starts at its own wall, not a wall's thickness off",()=>{const p=plan([box("a",0,0,12,10),box("b",12.2,0,9,10),box("c",21.4,0,7.5,10)]);
  for(const[n,x,w]of[["a",0,12],["b",12.2,9],["c",21.4,7.5]]){const v=ks(A,of(A,p,n),"v");near(v[0],x+HT,n);assert.equal(v.length-1,Math.floor(w),`${n}: whole squares`);v.slice(1).forEach((k,i)=>near(k-v[i],1,n,1e-9))}});

for(const[X,u,G]of[[A,"feet",1],[M,"metric",50/30.48]])test(`squares add up to the room's size in every shape, any sizes: ${u}`,()=>{const rnd=dice(17);for(const s of X.FSHAPES)for(let n=0;n<40;n++){const p=s.make();
    if(n)p.rooms.forEach((r,i)=>{if(!r.j&&rnd()<.6)X.fpSetSize(p,i,pick(rnd,["w","d"]),X.fpInside(r,"w")*(.7+rnd()*.7),{})});
    for(const R of X.gridRooms(p)){if(R.B.length>1)continue;for(const[o,c,w]of[["v","x","w"],["h","y","d"]]){const k=ks(X,R,o),size=X.fpInside(R.r,w),why=`${s.n} ${R.r.n} ${w}`;
      near(k[0],R.r[c]+HT,why);k.slice(1).forEach((q,i)=>near(q-k[i],G,why,1e-9));const rest=size-(k.length-1)*G;assert.ok(rest>-.002&&rest<G,`${why}: ${k.length-1} squares and ${rest} left over in ${size}`)}}}});

test("an l shaped room has one grid: no jump where its boxes meet, no line through a wall",()=>{const rnd=dice(23);for(let n=0;n<60;n++){const w=8+rnd()*14,d=8+rnd()*12,a=2+rnd()*(w-4),b=2+rnd()*(d-4),x=rnd()*9-4,y=rnd()*9-4,p=plan([]);
    const L=pick(rnd,[[[0,0],[w,0],[w,b],[a,b],[a,d],[0,d]],[[a,0],[w,0],[w,d],[0,d],[0,b],[a,b]],[[0,0],[a,0],[a,b],[w,b],[w,d],[0,d]]]);
    A.fpAdd(p,A.fpPoly(L.map(([u,v])=>({x:x+u,y:y+v})))[0],{n:"l"});const R=of(A,p,"l");assert.ok(R.B.length>1);near(R.x,x+HT);near(R.y,y+HT);
    for(const l of A.gridFloor(R)){const P=t=>l.o==="v"?[l.k,t]:[t,l.k],c=l.k-(l.o==="v"?R.x:R.y);near(c,Math.round(c),"on the room's one grid",1e-6);
      for(let t=l.a+.01;t<l.b;t+=.05)assert.ok(floorAt(R.B,...P(t)),`line ${l.o} ${l.k} runs into a wall at ${t}`);
      for(const[t,why]of[[l.a-.02,"starts late"],[l.b+.02,"stops early"]])assert.ok(!floorAt(R.B,...P(t)),`line ${l.o} ${l.k} ${why}`)}
    for(let i=0;i<40;i++){const gx=R.x+Math.round(rnd()*w),gy=y+rnd()*d;if(floorAt(R.B,gx,gy)&&floorAt(R.B,gx,gy-.01)&&floorAt(R.B,gx,gy+.01))assert.ok(lines(A,R,"v").some(l=>Math.abs(l.k-gx)<1e-6&&gy>l.a-.01&&gy<l.b+.01),"a line is missing")}}});

test("lines on a wall meet the floor lines of the room they stand in",()=>{const p=plan([box("a",0,0,12,10),box("b",12.2,0,8.3,10),box("c",0,10.2,20.5,9)]),L=A.gridRooms(p),W={o:"h",k:10.2,a:-HT,b:20.8};
  const up=[...A.gridWall(L,W,-1)],down=[...A.gridWall(L,W,1)];assert.equal(up.length,2,"two rooms above this wall");assert.equal(down.length,1,"one below");
  const same=(g,R)=>{const f=ks(A,R,"v");assert.equal(g.at.length,f.length);g.at.forEach((k,i)=>near(k,f[i]))};same(up[0],of(A,p,"a"));same(up[1],of(A,p,"b"));same(down[0],of(A,p,"c"));
  assert.equal([...A.gridWall(L,{o:"h",k:0,a:-HT,b:20.8},-1)].length,0,"nothing on the outside of the house")});

test("ruler numbers end on the room's real size and stay outside",()=>{const p=plan([box("a",0,0,12,10),box("b",12.2,0,9,10),box("c",0,10.2,21.2,7)]),N=[...A.gridNums(p,A.gridRooms(p))],top=N.filter(q=>q.top).map(q=>q.n),left=N.filter(q=>!q.top).map(q=>q.n);
  assert.deepEqual(top,[1,2,3,4,5,6,7,8,9,10,11,12,1,2,3,4,5,6,7,8,9]);assert.deepEqual(left,[1,2,3,4,5,6,7,8,9,10,1,2,3,4,5,6,7]);N.filter(q=>q.top).forEach(q=>near(q.x-(q.x>12.2?12.3:HT),q.n));
  N.forEach(q=>assert.ok(!p.rooms.some(r=>q.x>r.x&&q.x<r.x+r.w&&q.y>r.y&&q.y<r.y+r.d)));
  const m=plan([box("a",0,0,400/30.48,10)]);assert.deepEqual([...M.gridNums(m,M.gridRooms(m))].filter(q=>q.top).map(q=>q.n),[1,2,3,4])});
