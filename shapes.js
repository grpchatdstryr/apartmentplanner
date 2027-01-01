/* lamps only mark where light goes; main.js lights the first few from a reused pool
   (new lights = every material recompiles = stutter, and each light costs every pixel) */
const glowing=m=>{m.userData.glow=m.emissiveIntensity;return m};   // lamp shades, bulbs, flames: brighter when the room is dark
/* every lamp also gets a soft warm pool of light on the surface under it: one flat see-through circle, one shared texture and material.
   it costs about nothing (no real light), so every lamp in the room looks on, not just the 4 that get a real light */
let POOLT=null;const POOLM=new THREE.MeshBasicMaterial({color:0xffc98a,transparent:true,opacity:.12,blending:THREE.AdditiveBlending,depthWrite:false,toneMapped:false,polygonOffset:true,polygonOffsetFactor:-2});
const POOLG=new THREE.CircleGeometry(1,32);POOLG.rotateX(-Math.PI/2);
function poolTex(){if(POOLT)return POOLT;const c=document.createElement("canvas");c.width=c.height=128;const x=c.getContext("2d"),gr=x.createRadialGradient(64,64,0,64,64,64);
  gr.addColorStop(0,"rgba(255,255,255,1)");gr.addColorStop(.35,"rgba(255,255,255,.55)");gr.addColorStop(1,"rgba(255,255,255,0)");x.fillStyle=gr;x.fillRect(0,0,128,128);
  POOLT=new THREE.CanvasTexture(c);POOLM.map=POOLT;POOLM.needsUpdate=true;return POOLT}
function lampMark(g,x,y,z){const m=new THREE.Object3D();m.position.set(x,y,z);m.userData.lamp=1;g.add(m);
  poolTex();const r=Math.min(3,Math.max(1,y*.7)),pl=new THREE.Mesh(POOLG,POOLM);pl.scale.set(r,1,r);pl.position.set(x,y>2.5?.06:.02,z);pl.renderOrder=4;pl.raycast=()=>{};pl.userData.pool=1;g.add(pl)}
/* candles glow too, without a real light: each flame gets a soft warm halo that always faces you (one shared sprite
   material, brighter at night) and the set gets a small warm spot on the surface under it */
const HALOM=new THREE.SpriteMaterial({color:0xffb45e,transparent:true,opacity:.3,blending:THREE.AdditiveBlending,depthWrite:false,toneMapped:false});
function candleGlow(g,pts,spot){poolTex();KEEP.add(POOLT);if(!HALOM.map){HALOM.map=POOLT;HALOM.needsUpdate=true}
  pts.forEach(([x,y,z])=>{const s=new THREE.Sprite(HALOM);KEEPG.add(s.geometry);s.scale.set(.42,.42,1);s.position.set(x,y,z);s.renderOrder=5;s.raycast=()=>{};g.add(s)});
  if(spot){const pl=new THREE.Mesh(POOLG,POOLM);pl.scale.set(spot,1,spot);pl.position.set(0,.02,0);pl.renderOrder=4;pl.raycast=()=>{};pl.userData.pool=1;g.add(pl)}}
/* string lights: one soft band of light on the wall along the whole string (one see-through strip, one draw call), no real light.
   it used to put a full lamp light a few inches from the wall at the middle: one hot spot instead of a glow along the string */
let STRIPT=null;const STRIPM=new THREE.MeshBasicMaterial({color:0xffc070,transparent:true,opacity:.3,blending:THREE.AdditiveBlending,depthWrite:false,toneMapped:false,side:THREE.DoubleSide});
function stripTex(){if(STRIPT)return STRIPT;const c=document.createElement("canvas");c.width=c.height=64;const x=c.getContext("2d"),gr=x.createLinearGradient(0,0,0,64);
  gr.addColorStop(0,"rgba(255,255,255,0)");gr.addColorStop(.6,"rgba(255,255,255,.75)");gr.addColorStop(.72,"rgba(255,255,255,.8)");gr.addColorStop(1,"rgba(255,255,255,0)");x.fillStyle=gr;x.fillRect(0,0,64,64);
  x.globalCompositeOperation="destination-in";const h=x.createLinearGradient(0,0,64,0);h.addColorStop(0,"rgba(0,0,0,0)");h.addColorStop(.12,"#000");h.addColorStop(.88,"#000");h.addColorStop(1,"rgba(0,0,0,0)");x.fillStyle=h;x.fillRect(0,0,64,64);   // soft ends too
  STRIPT=new THREE.CanvasTexture(c);KEEP.add(STRIPT);STRIPM.map=STRIPT;STRIPM.needsUpdate=true;return STRIPT}
function stringGlow(pv,pts){stripTex();const pos=[],uv=[],ix=[],up=.5,dn=.7,a0=pts[0],a1=pts[pts.length-1];
  pts=[new THREE.Vector3(a0.x-.5,a0.y,a0.z)].concat(pts,[new THREE.Vector3(a1.x+.5,a1.y,a1.z)]);   // reach a little past each end, where it fades out
  pts.forEach((p,k)=>{pos.push(p.x,p.y+up,.025,p.x,p.y-dn,.025);const u=k/(pts.length-1);uv.push(u,1,u,0);if(k){const a=2*k-2;ix.push(a,a+1,a+2,a+1,a+3,a+2)}});
  const g=new THREE.BufferGeometry();g.setAttribute("position",new THREE.Float32BufferAttribute(pos,3));g.setAttribute("uv",new THREE.Float32BufferAttribute(uv,2));g.setIndex(ix);
  const m=new THREE.Mesh(g,STRIPM);m.renderOrder=5;m.raycast=()=>{};m.castShadow=m.receiveShadow=false;pv.add(m)}
// furniture shapes, textures, materials, wall art. loads before main.js
const texCache={};
function baseTex(kind){
  if(texCache[kind])return texCache[kind];
  /* weak machines (2 GB or less, chrome tells us) get half-size textures: a quarter of the memory, same look from normal distance */
  const N=((navigator.deviceMemory||8)<=2?512:1024)/(kind==="plaster"?2:1),Q=N/512,c=document.createElement("canvas");c.width=c.height=N;const g=c.getContext("2d");
  /* everything here repeats across the floor, so anything that crosses an edge is drawn again on the other side (no seams) */
  const wrap=(x,y,s,fn)=>{for(const ox of[0,-N,N])for(const oy of[0,-N,N])if(x+ox<N&&x+ox+s>0&&y+oy<N&&y+oy+s>0)fn(x+ox,y+oy)};
  const noise=(n,a,s)=>{n*=Q*Q;s*=Q;for(let i=0;i<n;i++){g.fillStyle=`rgba(${Math.random()<.5?"0,0,0":"255,255,255"},${Math.random()*a})`;wrap(Math.random()*N,Math.random()*N,s,(x,y)=>g.fillRect(x,y,s,s))}};
  const blotch=(n,a,r0,r1)=>{for(let i=0;i<n;i++){const r=(r0+Math.random()*(r1-r0))*Q,col=Math.random()<.5?"0,0,0":"255,255,255";   /* soft-edged clouds */
    wrap(Math.random()*N-r,Math.random()*N-r,2*r,(x,y)=>{const rg=g.createRadialGradient(x+r,y+r,0,x+r,y+r,r);rg.addColorStop(0,`rgba(${col},${a})`);rg.addColorStop(1,`rgba(${col},0)`);g.fillStyle=rg;g.fillRect(x,y,2*r,2*r)})}};
  /* a board that crosses the edge is drawn on both sides, so both times with the same dice, or its grain breaks there */
  let D=Math.random;const dice=sd=>{D=()=>{sd=(sd*16807)%2147483647;return sd/2147483647}},seed=()=>1+Math.floor(Math.random()*2147483000);
  /* rows of boards: each row is cut into boards that add up to exactly one texture width, then shifted, so rows join up seamlessly */
  const boards=(rows,lo,hi,draw)=>{const h=N/rows;for(let r=0;r<rows;r++){const off=Math.random()*N;let x=0;
    while(x<N){let L=N*(lo+Math.random()*(hi-lo));if(N-x-L<N*lo*.6)L=N-x;const bx=(x+off)%N,sd=seed();
      for(const ox of[0,-N])if(bx+ox<N&&bx+ox+L>0){g.save();g.beginPath();g.rect(bx+ox,r*h,L,h);g.clip();dice(sd);draw(bx+ox,r*h,L,h);g.restore()}x+=L}}};
  const seams=(rows,a)=>{const h=N/rows;for(let r=0;r<rows;r++){g.fillStyle=`rgba(0,0,0,${a})`;g.fillRect(0,r*h,N,1.4*Q);g.fillStyle="rgba(255,255,255,.18)";g.fillRect(0,r*h+1.4*Q,N,Q)}};
  g.fillStyle="#fff";g.fillRect(0,0,N,N);
  if(kind==="wood"){
    boards(8,.55,1,(x,y,L,h)=>{const v=222+D()*26|0;g.fillStyle=`rgb(${v},${v},${v})`;g.fillRect(x,y,L,h);
      /* a soft light-to-dark sweep along each board, like real planks cut from different parts of the tree */
      const sw=g.createLinearGradient(x,0,x+L,0),sa=.03+D()*.05;sw.addColorStop(0,`rgba(0,0,0,${sa})`);sw.addColorStop(.5,"rgba(0,0,0,0)");sw.addColorStop(1,`rgba(255,255,255,${sa})`);g.fillStyle=sw;g.fillRect(x,y,L,h);
      /* grain: long wavy lines along the board, a few darker ones, and the odd knot with rings bent around it */
      for(let k=0;k<40;k++){const dark=D()<.2;g.strokeStyle=`rgba(${dark?"70,45,25":"0,0,0"},${dark?.06+D()*.08:.025+D()*.05})`;g.lineWidth=(.35+D()*(dark?1.3:.8))*Q;
        const yy=y+D()*h,w=(D()-.5)*h*.35;g.beginPath();g.moveTo(x,yy);g.bezierCurveTo(x+L*.33,yy+w,x+L*.66,yy-w,x+L,yy+w*.4);g.stroke()}
      if(D()<.14){const kx=x+L*(.15+D()*.7),ky=y+h*(.3+D()*.4);g.fillStyle="rgba(70,40,20,.22)";g.beginPath();g.ellipse(kx,ky,6*Q,2.6*Q,0,0,7);g.fill();
        g.strokeStyle="rgba(70,40,20,.08)";g.lineWidth=Q;for(let r=1;r<4;r++){g.beginPath();g.ellipse(kx,ky,(6+r*7)*Q,(2.6+r*2.2)*Q,0,0,7);g.stroke()}}
      g.fillStyle="rgba(0,0,0,.17)";g.fillRect(x,y,1.3*Q,h);g.fillStyle="rgba(255,255,255,.12)";g.fillRect(x+1.3*Q,y,Q,h)});   // end joints: a fine line, not a groove
    seams(8,.15);
  }else if(kind==="tile"){
    /* 4x4 tiles: each a slightly different shade, soft bevel on the edges, grout lines between */
    const T=N/4,gr=3*Q;for(let i=0;i<4;i++)for(let j=0;j<4;j++){const v=244+Math.random()*9|0,x=i*T,y=j*T;g.fillStyle=`rgb(${v},${v},${v})`;g.fillRect(x,y,T,T);
      g.fillStyle="rgba(255,255,255,.5)";g.fillRect(x+gr,y+gr,T-2*gr,1.5*Q);g.fillRect(x+gr,y+gr,1.5*Q,T-2*gr);
      g.fillStyle="rgba(0,0,0,.06)";g.fillRect(x+gr,y+T-gr-1.5*Q,T-2*gr,1.5*Q);g.fillRect(x+T-gr-1.5*Q,y+gr,1.5*Q,T-2*gr)}
    noise(2000,.035,1);g.fillStyle="rgba(0,0,0,.2)";for(let i=0;i<4;i++){g.fillRect(i*T-gr/2,0,gr,N);g.fillRect(0,i*T-gr/2,N,gr)}
    g.fillRect(N-gr/2,0,gr/2,N);g.fillRect(0,N-gr/2,N,gr/2);
  }else if(kind==="chevron"){
    const cw=N/4,ph=N/12,sd=Array.from({length:48},seed);
    for(let c=0;c<4;c++){const x0=c*cw,dy=(c%2?-1:1)*cw*.9;
      for(let j=-6;j<18;j++){const y=j*ph;dice(sd[c*12+(j+12)%12]);const v=222+D()*33|0;g.fillStyle=`rgb(${v},${v},${v})`;
        const bd=()=>{g.beginPath();g.moveTo(x0,y);g.lineTo(x0+cw,y+dy);g.lineTo(x0+cw,y+dy+ph);g.lineTo(x0,y+ph);g.closePath()};bd();g.fill();
        for(let k=0;k<6;k++){const o=ph*(.06+.88*D()),w=(D()-.5)*ph*.16;g.strokeStyle=`rgba(70,45,25,${.03+D()*.055})`;g.lineWidth=(.4+D()*.9)*Q;
          g.beginPath();g.moveTo(x0,y+o);g.quadraticCurveTo(x0+cw/2,y+dy/2+o+w,x0+cw,y+dy+o);g.stroke()}   // grain follows the board
        bd();g.strokeStyle="rgba(50,32,18,.2)";g.lineWidth=Q;g.stroke()}}
  }else if(kind==="vinyl"){
    boards(5,.6,1,(x,y,L,h)=>{const v=234+D()*18|0;g.fillStyle=`rgb(${v},${v},${v})`;g.fillRect(x,y,L,h);
      g.strokeStyle="rgba(0,0,0,.035)";g.lineWidth=Q;for(let k=0;k<12;k++){g.beginPath();const yy=y+D()*h;g.moveTo(x,yy);g.lineTo(x+L,yy+(D()-.5)*4*Q);g.stroke()}
      g.fillStyle="rgba(0,0,0,.2)";g.fillRect(x,y,1.5*Q,h)});
    seams(5,.15);
  }else if(kind==="marble"){
    /* veins: a wide soft haze with a thin line on top, all on the same slant. each one drifts exactly one copy over, so it runs on into the next */
    noise(2500,.025,1);blotch(30,.03,60,180);g.lineCap=g.lineJoin="round";
    for(let k=0;k<5;k++){const st=9+Math.random()*5|0,x0=Math.random()*N,pts=[[x0,0]];let x=x0;
      for(let i=1;i<=st;i++){x+=(Math.random()-.5)*70*Q;pts.push([x,N*i/st])}const drift=(x-x0-N)/st;pts.forEach((p,i)=>p[0]-=drift*i);
      const a=.05+Math.random()*.12;
      for(const ox of[0,-N,N]){const path=()=>{g.beginPath();g.moveTo(pts[0][0]+ox,0);for(let i=1;i<pts.length;i++){const p=pts[i-1],q=pts[i];g.quadraticCurveTo(p[0]+ox,p[1],(p[0]+q[0])/2+ox,(p[1]+q[1])/2)}g.lineTo(pts[pts.length-1][0]+ox,N)};
        path();g.strokeStyle=`rgba(80,80,90,${a*.35})`;g.lineWidth=(6+Math.random()*8)*Q;g.stroke();
        path();g.strokeStyle=`rgba(60,60,70,${a})`;g.lineWidth=(.6+Math.random()*1.4)*Q;g.stroke()}}
    g.strokeStyle="rgba(0,0,0,.16)";g.lineWidth=2*Q;for(let i=0;i<=2;i++){g.beginPath();g.moveTo(i*N/2,0);g.lineTo(i*N/2,N);g.moveTo(0,i*N/2);g.lineTo(N,i*N/2);g.stroke()}
  }else if(kind==="concrete"){   /* troweled: clouds in three sizes, a fine tooth, a few pinholes. no square specks, you could see them up close */
    blotch(26,.05,90,220);blotch(60,.035,30,90);blotch(160,.03,8,26);noise(5000,.06,1);
    for(let i=0;i<70;i++){const s=(1+Math.random()*1.6)*Q;g.fillStyle=`rgba(0,0,0,${.06+Math.random()*.1})`;wrap(Math.random()*N,Math.random()*N,2*s,(x,y)=>{g.beginPath();g.arc(x+s,y+s,s/2,0,7);g.fill()})}}
  else if(kind==="grain"){
    /* veneer: every line follows the same slow bend, like one slice of a tree. whole waves only, so it tiles */
    const P=Math.PI*2/N,rn=[1,2,3].map(()=>Math.random()*6.28),bend=(x,y)=>(Math.sin(x*P+rn[0]+y*P)*9+Math.sin(x*P*2+rn[1]+y*P*2)*4)*Q,
      ln=(y,a,w)=>{g.strokeStyle=`rgba(70,45,20,${a})`;g.lineWidth=w*Q;for(const o of[0,-N,N]){if(y+o<-20*Q||y+o>N+20*Q)continue;g.beginPath();for(let x=0;x<=N;x+=N/24)g[x?"lineTo":"moveTo"](x,y+o+bend(x,y));g.stroke()}};
    g.fillStyle="rgb(238,238,238)";g.fillRect(0,0,N,N);
    for(let k=0;k<26;k++)ln(Math.random()*N,.018+Math.random()*.022,10+Math.random()*26);      // wide soft bands
    for(let k=0;k<230;k++)ln(Math.random()*N,.03+Math.random()*.07,.4+Math.random()*1.1);      // fine lines
    g.lineCap="round";for(let k=0;k<900;k++){const x=Math.random()*N,y=Math.random()*N,l=(5+Math.random()*16)*Q;g.strokeStyle=`rgba(50,30,12,${.06+Math.random()*.1})`;g.lineWidth=.7*Q;g.beginPath();g.moveTo(x,y+bend(x,y));g.lineTo(x+l,y+bend(x+l,y));g.stroke()}   // pores
  }else if(kind==="mirror"){const gr=g.createLinearGradient(0,0,N*.4,N);gr.addColorStop(0,"#f1f5f8");gr.addColorStop(.55,"#c9d3db");gr.addColorStop(1,"#aab6c1");g.fillStyle=gr;g.fillRect(0,0,N,N);
    g.globalAlpha=.55;[[.18,.16],[.34,.06],[.62,.12]].forEach(([x,w])=>{const sg=g.createLinearGradient(0,0,N,0);sg.addColorStop(0,"rgba(255,255,255,0)");sg.addColorStop(.5,"rgba(255,255,255,.9)");sg.addColorStop(1,"rgba(255,255,255,0)");
      g.save();g.translate(N*x,0);g.transform(1,0,-.45,1,0,0);g.fillStyle="#fff";g.fillRect(0,0,N*w,N);g.restore()});g.globalAlpha=1;
  }else if(kind==="fabric"){
    /* linen, one foot across: single threads going over and under each other, each a touch lighter or darker than the next.
       a thread is darker at its edges and light along its middle, which the bump map reads as round. then slubs and a faint heather */
    const th=N/64,hv=[0,1].map(()=>Array.from({length:64},()=>228+Math.random()*20|0));g.fillStyle="rgb(200,200,200)";g.fillRect(0,0,N,N);
    for(let cy=0;cy<64;cy++)for(let cx=0;cx<64;cx++){const x=cx*th,y=cy*th,hz=(cx+cy)%2===0,v=hv[hz?0:1][hz?cy:cx];
      [[0,1,24],[.16,.68,9],[.34,.32,0]].forEach(([o,w,d])=>{const c=v-d;g.fillStyle=`rgb(${c},${c},${c})`;hz?g.fillRect(x,y+th*o,th,th*w):g.fillRect(x+th*o,y,th*w,th)})}
    for(let i=0;i<300*Q*Q;i++){const lt=Math.random()<.5,hz=Math.random()<.5,L=(10+Math.random()*44)*Q;g.fillStyle=`rgba(${lt?"255,255,255":"0,0,0"},${.04+Math.random()*.07})`;
      wrap(Math.random()*N,Math.random()*N,L,(x,y)=>hz?g.fillRect(x,y,L,1.6*Q):g.fillRect(x,y,1.6*Q,L))}
    blotch(18,.02,60,180);noise(2500,.04,1)}
  else if(kind==="wicker"){
    /* basket: little squares of three strands, turned every other square */
    const cs=16*Q,th=cs/3;g.fillStyle="rgb(196,196,196)";g.fillRect(0,0,N,N);
    for(let cy=0;cy<N/cs;cy++)for(let cx=0;cx<N/cs;cx++){const x=cx*cs,y=cy*cs,hz=(cx+cy)%2===0;
      for(let t=0;t<3;t++){const v=232+Math.random()*16|0,o=t*th;
        if(hz){g.fillStyle=`rgb(${v-30},${v-30},${v-30})`;g.fillRect(x,y+o,cs,th);g.fillStyle=`rgb(${v-12},${v-12},${v-12})`;g.fillRect(x,y+o+th*.18,cs,th*.64);g.fillStyle=`rgb(${v},${v},${v})`;g.fillRect(x,y+o+th*.36,cs,th*.28)}
        else{g.fillStyle=`rgb(${v-30},${v-30},${v-30})`;g.fillRect(x+o,y,th,cs);g.fillStyle=`rgb(${v-12},${v-12},${v-12})`;g.fillRect(x+o+th*.18,y,th*.64,cs);g.fillStyle=`rgb(${v},${v},${v})`;g.fillRect(x+o+th*.36,y,th*.28,cs)}}}
    g.fillStyle="rgba(0,0,0,.12)";for(let i=0;i<=N/cs;i++){g.fillRect(i*cs-.5*Q,0,Q,N);g.fillRect(0,i*cs-.5*Q,N,Q)}   // the gaps between squares
    for(let i=0;i<260*Q*Q;i++){const lt=Math.random()<.5,hz=Math.random()<.5,L=(10+Math.random()*30)*Q;g.fillStyle=`rgba(${lt?"255,255,255":"0,0,0"},${.05+Math.random()*.07})`;
      wrap(Math.random()*N,Math.random()*N,L,(x,y)=>hz?g.fillRect(x,y,L,1.6*Q):g.fillRect(x,y,1.6*Q,L))}
    blotch(18,.02,60,180);noise(2500,.04,1)}
  else if(kind==="plaster"){   /* painted wall: eggshell. faint clouds from the roller and a fine tooth. half size, 4 ft across */
    g.fillStyle="rgb(250,250,250)";g.fillRect(0,0,N,N);blotch(40,.016,30,110);noise(9000,.045,1);noise(1200,.03,2)}
  else if(kind==="drape"){   /* curtain folds: soft light and dark columns, whole waves so it tiles */
    for(let x=0;x<N;x+=Q){const v=224+Math.sin(x/N*Math.PI*8)*24+Math.sin(x/N*Math.PI*22)*5+Math.random()*4|0;g.fillStyle=`rgb(${v},${v},${v})`;g.fillRect(x,0,Q,N)}noise(1500,.04,2)}
  else{blotch(70,.035,40,160);
    /* carpet fibers: drawn once on a small seamless tile, then repeated. same density as 42,000 strokes across the
       whole texture, at 1/16 the work (that loop blocked phones for about half a second on first load) */
    const TS=N/4,tc=document.createElement("canvas");tc.width=tc.height=TS;const tg=tc.getContext("2d");tg.lineCap="round";tg.lineWidth=Q;
    for(let i=0;i<42000/16;i++){const x=Math.random()*TS,y=Math.random()*TS,a=Math.random()*6.28,l=(2+Math.random()*3)*Q,ex=Math.cos(a)*l,ey=Math.sin(a)*l;
      tg.strokeStyle=`rgba(${Math.random()<.55?"0,0,0":"255,255,255"},${.05+Math.random()*.1})`;tg.beginPath();
      for(const ox of[0,-TS,TS])for(const oy of[0,-TS,TS]){const X=x+ox,Y=y+oy;if(Math.max(X,X+ex)<-Q||Math.min(X,X+ex)>TS+Q||Math.max(Y,Y+ey)<-Q||Math.min(Y,Y+ey)>TS+Q)continue;tg.moveTo(X,Y);tg.lineTo(X+ex,Y+ey)}
      tg.stroke()}
    g.fillStyle=g.createPattern(tc,"repeat");g.fillRect(0,0,N,N)}
  const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.encoding=THREE.sRGBEncoding;t.anisotropy=ANISO;
  return texCache[kind]=t;
}
/* walls get the eggshell map too: UVs in feet/4 (set where each wall piece is made) so it never stretches.
   bump only a hair: you see it where light grazes the wall, not head on */
/* the bumpy look, cheaper: a normal map made once from each texture. a bump map reads its texture 3 times for every
   pixel on screen, a normal map once: same raised grain and seams, about a third less frame time in a test room.
   RS = how strong the bump was for that texture's main use (bump scale × feet per texture), so the look stays the same */
const RS={plaster:.001,fabric:.02,grain:.006,drape:.015},NTEX={};
function normTex(kind){
  if(NTEX[kind])return NTEX[kind];
  const src=baseTex(kind).image,W=src.width,H=src.height,d=src.getContext("2d").getImageData(0,0,W,H).data,G=RS[kind]*W/2;
  const od=new Uint8Array(W*H*4);
  for(let y=0;y<H;y++){const yu=((y+H-1)%H)*W,yd=((y+1)%H)*W,yc=y*W;
    for(let x=0;x<W;x++){const xl=(x+W-1)%W,xr=(x+1)%W;
      const nx=-(d[(yc+xr)*4]-d[(yc+xl)*4])/255*G,ny=(d[(yd+x)*4]-d[(yu+x)*4])/255*G,l=1/Math.sqrt(nx*nx+ny*ny+1),i=(yc+x)*4;
      od[i]=(nx*l*.5+.5)*255;od[i+1]=(ny*l*.5+.5)*255;od[i+2]=(l*.5+.5)*255;od[i+3]=255}}
  const t=new THREE.DataTexture(od,W,H,THREE.RGBAFormat);t.flipY=true;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=ANISO;   // straight from the numbers: no second canvas
  t.magFilter=THREE.LinearFilter;t.minFilter=THREE.LinearMipmapLinearFilter;t.generateMipmaps=true;t.needsUpdate=true;KEEP.add(t);
  return NTEX[kind]=t}
/* scale and feet-per-texture are what the bump map used, so a stronger bump on the same texture stays stronger */
function bumpy(m,kind,scale,uvPerFt=1){m.normalMap=normTex(kind);const k=scale*uvPerFt/RS[kind];m.normalScale.set(k,k);m.bumpMap=null;return m}
const wallTex=m=>{const t=baseTex("plaster");KEEP.add(t);m.map=t;return bumpy(m,"plaster",.004,.25)};
const feetUV=(me,u,v)=>{const uv=me.geometry.attributes.uv;for(let k=0;k<uv.count;k++)uv.setXY(k,uv.getX(k)*u/4,uv.getY(k)*v/4);return me};
function floorMat(r,on){
  const t=baseTex(floorOf(r));KEEP.add(t);const f=floorOf(r);
  /* floors keep a real bump map: its crisp board seams don't survive as a normal map, and the floor is the look */
  return new THREE.MeshStandardMaterial({map:t,bumpMap:t,bumpScale:f==="carpet"?.25:f==="concrete"?.15:f==="wood"?.22:.35,color:lin(r.c),roughness:f==="marble"?.22:f==="tile"?.35:/wood|chevron|vinyl/.test(f)?.55:f==="concrete"?.85:.95});
}
/* door panel: a flat field set back into its frame. light comes from above, so the top and one side are in shadow and the bottom edge catches it */
function panelTex(){
  if(texCache.panel)return texCache.panel;
  const c=document.createElement("canvas");c.width=128;c.height=192;const g=c.getContext("2d");g.fillStyle="#fff";g.fillRect(0,0,128,192);
  const ed=(x0,y0,x1,y1,w,h,x,y,a)=>{const q=g.createLinearGradient(x0,y0,x1,y1);q.addColorStop(0,`rgba(40,34,26,${a})`);q.addColorStop(.35,`rgba(40,34,26,${a*.35})`);q.addColorStop(1,"rgba(40,34,26,0)");g.fillStyle=q;g.fillRect(x,y,w,h)};
  ed(0,0,0,14,128,14,0,0,.5);ed(0,0,9,0,9,192,0,0,.38);ed(128,0,121,0,7,192,121,0,.24);ed(0,192,0,187,128,5,0,187,.16);
  const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;t.anisotropy=ANISO;KEEP.add(t);return texCache.panel=t}
function keysTex(){
  if(texCache.keys)return texCache.keys;
  const c=document.createElement("canvas");c.width=1024;c.height=128;const g=c.getContext("2d"),n=52,w=1024/n;
  g.fillStyle="#f7f6f2";g.fillRect(0,0,1024,128);g.fillStyle="rgba(0,0,0,.35)";for(let i=1;i<n;i++)g.fillRect(i*w-.6,0,1.2,128);
  g.fillStyle="#141416";for(let i=0;i<n-1;i++){const k=(i+5)%7;if(k===2||k===6)continue;g.fillRect(i*w+w*.68,0,w*.64,74)}
  const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;t.anisotropy=ANISO;KEEP.add(t);return texCache.keys=t;
}
let ST={on:false,bad:false};
const mirrorMat=()=>{const t=baseTex("mirror");KEEP.add(t);return new THREE.MeshStandardMaterial({map:t,emissiveMap:t,emissive:lin("#ffffff"),emissiveIntensity:.55,roughness:.06,metalness:.15})};
const mat=(hex,rough=.7)=>new THREE.MeshStandardMaterial({color:lin(hex),roughness:rough,emissive:ST.bad&&!ST.on?BAD:0,emissiveIntensity:ST.bad&&!ST.on?.5:0});
/* selection: a soft slate outline that hugs the piece (each part gets a slightly bigger shell, seen from inside, the classic
   cartoon-outline trick), so the card's colors show true. walls no longer chop it: where the outline sits behind a wall or
   another piece, a faint ghost of it shows through. all parts merge into one shell: two draw calls, only on what's selected. */
const SELC=0x6a8bb3,SELM=new THREE.MeshBasicMaterial({color:SELC,toneMapped:false}),SELBAD=new THREE.MeshBasicMaterial({color:0xdc2626,toneMapped:false}),
  HULLM=[SELC,0xdc2626].map(c=>new THREE.MeshBasicMaterial({color:c,side:THREE.BackSide,toneMapped:false})),
  HULLG=[SELC,0xdc2626].map(c=>new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:.16,depthWrite:false,depthFunc:THREE.GreaterDepth,toneMapped:false}));
function cageGeo(b,t,flat){
  const x0=b.min.x,x1=b.max.x,y0=b.min.y,y1=b.max.y,z0=b.min.z,z1=b.max.z,pos=[];
  const bar=(ax,ay,az,bx,by,bz)=>{const g=new THREE.BoxGeometry(Math.abs(bx-ax)+t,Math.abs(by-ay)+t,Math.abs(bz-az)+t).toNonIndexed();
    g.translate((ax+bx)/2,(ay+by)/2,(az+bz)/2);pos.push(...g.attributes.position.array);g.dispose()};
  [y0,flat?null:y1].forEach(y=>{if(y==null)return;bar(x0,y,z0,x1,y,z0);bar(x0,y,z1,x1,y,z1);bar(x0,y,z0,x0,y,z1);bar(x1,y,z0,x1,y,z1)});
  if(!flat)[[x0,z0],[x1,z0],[x0,z1],[x1,z1]].forEach(([x,z])=>bar(x,y0,z,x,y1,z));
  const g=new THREE.BufferGeometry();g.setAttribute("position",new THREE.Float32BufferAttribute(pos,3));return g}
/* the outline hugs what you see: every visible solid part, measured in the piece's own frame so it turns with it.
   each part grows by the same real width (about 3/8 in) on every side, whatever its size, so thin slats and big boxes get the same line */
const SELT=.032,SELV=new THREE.Matrix4(),SELR=new THREE.Matrix4(),SELS=new THREE.Matrix4(),SELX=new THREE.Vector3(),SELB=new THREE.Box3();
function selCage(g,bad){
  g.updateMatrixWorld(true);SELV.copy(g.matrixWorld).invert();const pos=[];let parts=[];
  g.traverse(o=>{const m=o.material;if(!o.isMesh||!o.geometry||o.isPack||!(o.visible||o.packed)||!o.geometry.attributes.position||(m&&(m.visible===false||m.transparent&&m.opacity<.6)))return;
    if(!o.geometry.boundingBox)o.geometry.computeBoundingBox();const bb=o.geometry.boundingBox,c=bb.getCenter(new THREE.Vector3()),sz=bb.getSize(new THREE.Vector3());
    SELR.multiplyMatrices(SELV,o.matrixWorld);const e=SELR.elements,ws=[Math.hypot(e[0],e[1],e[2]),Math.hypot(e[4],e[5],e[6]),Math.hypot(e[8],e[9],e[10])],k=[1,1,1];
    let flat=0,thin=0;["x","y","z"].forEach((ax,j)=>{const real=sz[ax]*ws[j];if(real<.004)flat++;else k[j]=(real+2*SELT)/real;if(real<.09)thin++});if(flat)return;   // flat cards and planes have no rim to outline
    parts.push({o,k,c,thin:thin>=2})});
  if(parts.filter(p=>!p.thin).length>=6)parts=parts.filter(p=>!p.thin);   // many-part pieces: skip slats, rods and wires, or a crib turns all blue
  parts.forEach(({o,k,c})=>{SELR.multiplyMatrices(SELV,o.matrixWorld);
    SELS.makeTranslation(c.x,c.y,c.z).multiply(new THREE.Matrix4().makeScale(k[0],k[1],k[2])).multiply(new THREE.Matrix4().makeTranslation(-c.x,-c.y,-c.z));
    SELR.multiply(SELS);const P=o.geometry.attributes.position,ix=o.geometry.index,n=ix?ix.count:P.count;
    for(let q=0;q<n;q++){SELX.fromBufferAttribute(P,ix?ix.getX(q):q).applyMatrix4(SELR);pos.push(SELX.x,SELX.y,SELX.z)}});
  if(!pos.length)return null;
  const geo=new THREE.BufferGeometry();geo.setAttribute("position",new THREE.Float32BufferAttribute(pos,3));
  const b=bad?1:0,hull=new THREE.Mesh(geo,HULLM[b]),ghost=new THREE.Mesh(geo,HULLG[b]);   // ghost: only where something stands in front of the outline
  [hull,ghost].forEach(m=>{m.castShadow=m.receiveShadow=false;m.userData={sel:1,own:1};m.raycast=()=>{};g.add(m)});ghost.renderOrder=18;
  return hull}
let BOXR=0;const RGEO=new Map(),KEEPG=new WeakSet();
function rgeo(w,h,d,r){
  const key=[w,h,d,r].map(v=>(+v).toFixed(3)).join("|");if(RGEO.has(key))return RGEO.get(key);
  const iw=w-2*r,id=d-2*r,rc=Math.min(r*.8,iw/2,id/2),sh=new THREE.Shape(),x0=-iw/2,y0=-id/2;
  if(rc>.005){sh.moveTo(x0+rc,y0);sh.lineTo(x0+iw-rc,y0);sh.quadraticCurveTo(x0+iw,y0,x0+iw,y0+rc);sh.lineTo(x0+iw,y0+id-rc);sh.quadraticCurveTo(x0+iw,y0+id,x0+iw-rc,y0+id);
    sh.lineTo(x0+rc,y0+id);sh.quadraticCurveTo(x0,y0+id,x0,y0+id-rc);sh.lineTo(x0,y0+rc);sh.quadraticCurveTo(x0,y0,x0+rc,y0)}
  else{sh.moveTo(x0,y0);sh.lineTo(x0+iw,y0);sh.lineTo(x0+iw,y0+id);sh.lineTo(x0,y0+id);sh.lineTo(x0,y0)}
  const dep=Math.max(.001,h-2*r),g=new THREE.ExtrudeGeometry(sh,{depth:dep,bevelEnabled:true,bevelThickness:r,bevelSize:r,bevelSegments:2,curveSegments:3});
  g.rotateX(-Math.PI/2);g.translate(0,-dep/2,0);
  /* texture laid on from the side each face looks at, in feet (the ready-made one smears on the round edges). wood grain runs along the longer side */
  const P=g.attributes.position,NN=g.attributes.normal,UV=g.attributes.uv,up=h>1.25*Math.max(w,d),o=(w*3.7+h*1.3+d*2.1)%1;
  for(let k=0;k<P.count;k+=3){let ax=0,ay=0,az=0;for(let q=k;q<k+3;q++){ax+=NN.getX(q);ay+=NN.getY(q);az+=NN.getZ(q)}ax=Math.abs(ax);ay=Math.abs(ay);az=Math.abs(az);
    for(let q=k;q<k+3;q++){const x=P.getX(q),y=P.getY(q),z=P.getZ(q);let a,b;
      if(ay>=ax&&ay>=az)[a,b]=d>w?[z,x]:[x,z];else{const s=ax>az?z:x;[a,b]=up?[y,s]:[s,y]}UV.setXY(q,a+o,b+o)}}
  KEEPG.add(g);RGEO.set(key,g);return g;
}
function box(parent,w,h,d,x,y,z,m,ud,noShadow){
  let geo=null;if(BOXR>0){const r=Math.min(BOXR,w/2-.005,h/2-.005,d/2-.005);if(r>=.015)geo=rgeo(w,h,d,r)}
  const me=new THREE.Mesh(geo||new THREE.BoxGeometry(w,h,d),m);me.position.set(x,y,z);me.castShadow=!noShadow;me.receiveShadow=true;if(ud)me.userData=ud;parent.add(me);return me;
}
/* upholstery: a box with round edges that bulges a little, like a stuffed cushion. made once per size and shared.
   corners get their own rows of points so the round stays smooth; normals are averaged across face seams (no hard lines).
   uv is in feet, the same as the rounded boxes, so the weave is the same size everywhere.
   r = edge radius, crown = how far the top rises in the middle, puff = how far the sides bulge (all in feet) */
const SGEO=new Map();
function softGeo(w,h,d,r,crown,puff){
  r=Math.max(.01,Math.min(r,w/2-.005,h/2-.005,d/2-.005));
  const key=[w,h,d,r,crown,puff].map(v=>(+v).toFixed(3)).join("|");if(SGEO.has(key))return SGEO.get(key);
  if(SGEO.size>400){SGEO.forEach(x=>x.dispose());SGEO.clear()}
  const K=(navigator.deviceMemory||8)<=2?2:3,mid=s=>s>2.5?3:2,   /* weak machines: fewer rows on the round edges */
  nx=2*K+mid(w),ny=2*K+mid(h),nz=2*K+mid(d),g=new THREE.BoxGeometry(w,h,d,nx,ny,nz),P=g.attributes.position;
  /* put K rows inside each rounded edge, the rest spread over the flat middle */
  const remap=(c,half,n)=>{const u=(c+half)/(2*half)*n,m=n-2*K;
    return u<=K?-half+r*(u/K):u>=n-K?half-r*((n-u)/K):-half+r+(u-K)/m*(2*half-2*r)};
  const hw=w/2,hh=h/2,hd=d/2,ix=hw-r,iy=hh-r,iz=hd-r,v=new THREE.Vector3(),q=new THREE.Vector3();
  for(let k=0;k<P.count;k++){
    v.set(remap(P.getX(k),hw,nx),remap(P.getY(k),hh,ny),remap(P.getZ(k),hd,nz));
    q.set(Math.max(-ix,Math.min(ix,v.x)),Math.max(-iy,Math.min(iy,v.y)),Math.max(-iz,Math.min(iz,v.z)));
    v.sub(q);const len=v.length();if(len>1e-6)v.multiplyScalar(r/len);v.add(q);
    const a=1-(v.x/hw)**2,b=1-(v.y/hh)**2,c=1-(v.z/hd)**2;          // 1 in the middle of a face, 0 at its edges
    if(v.y>0)v.y+=crown*a*c;v.x+=Math.sign(v.x)*puff*b*c;v.z+=Math.sign(v.z)*puff*a*b;
    P.setXYZ(k,v.x,v.y,v.z)}
  g.computeVertexNormals();
  const N=g.attributes.normal,UV=g.attributes.uv,acc=new Map(),id=k=>P.getX(k).toFixed(4)+","+P.getY(k).toFixed(4)+","+P.getZ(k).toFixed(4);
  for(let k=0;k<P.count;k++){const t=id(k),a=acc.get(t)||[0,0,0];a[0]+=N.getX(k);a[1]+=N.getY(k);a[2]+=N.getZ(k);acc.set(t,a)}
  for(let k=0;k<P.count;k++){const a=acc.get(id(k)),l=Math.hypot(a[0],a[1],a[2])||1;N.setXYZ(k,a[0]/l,a[1]/l,a[2]/l);
    const ax=Math.abs(N.getX(k)),ay=Math.abs(N.getY(k)),az=Math.abs(N.getZ(k));   // project the weave from the face it mostly faces
    if(ay>=ax&&ay>=az)UV.setXY(k,P.getX(k),P.getZ(k));else if(ax>=az)UV.setXY(k,P.getZ(k),P.getY(k));else UV.setXY(k,P.getX(k),P.getY(k))}
  KEEPG.add(g);SGEO.set(key,g);return g;
}
const fab=m=>{const t=baseTex("fabric");KEEP.add(t);m.map=t;return bumpy(m,"fabric",.012)};   // the upholstery weave on a fabric material
function plush(parent,w,h,d,x,y,z,m,ud,r=.13,crown=0,puff=0){
  const me=new THREE.Mesh(softGeo(w,h,d,r,crown,puff),m);me.position.set(x,y,z);me.castShadow=me.receiveShadow=true;if(ud)me.userData=ud;parent.add(me);return me}
// cylinders repeat a lot (legs, knobs, lamp parts) and rebuild on every change: share one geometry per size
const CGEO=new Map();
function cylGeo(rt,rb,h){const key=rt.toFixed(3)+"|"+rb.toFixed(3)+"|"+h.toFixed(3);let g=CGEO.get(key);
  if(!g){if(CGEO.size>600){CGEO.forEach(x=>x.dispose());CGEO.clear()}g=new THREE.CylinderGeometry(rt,rb,h,28);
    const UV=g.attributes.uv,R=Math.max(rt,rb),c=Math.max(1,Math.round(6.28*R)),up=h>2*R;for(let k=0;k<UV.count;k++){const u=UV.getX(k),v=UV.getY(k);if(k<58)up?UV.setXY(k,v*h,u*c):UV.setXY(k,u*c,v*h);else UV.setXY(k,u*2*R,v*2*R)}   // in feet too
    KEEPG.add(g);CGEO.set(key,g)}return g}
function cyl(parent,rt,rb,h,x,y,z,m,ud){const me=new THREE.Mesh(cylGeo(+rt,+rb,+h),m);me.position.set(x,y,z);me.castShadow=me.receiveShadow=true;me.userData=ud;parent.add(me);return me}
const inRoom=(q,x,y)=>x>=q.x&&x<=q.x+q.w&&y>=q.y&&y<=q.y+q.d;
const roomAt=(x,y)=>plan().rooms.find(q=>inRoom(q,x,y));

/* ---------- wall art ---------- */
const artCache={},KEEP=new WeakSet();
/* a photo someone put on wall art (already shrunk to ≤512 px on upload), cached by its data */
const photoCache=new Map();
function photoTex(src){if(photoCache.has(src))return photoCache.get(src);
  const img=new Image(),t=new THREE.Texture(img);t.encoding=THREE.sRGBEncoding;KEEP.add(t);
  img.onload=()=>{t.needsUpdate=true;req()};img.src=src;photoCache.set(src,t);return t}
/* keyboard keys: light keys on dark gaps, made once and shared. the deck color tints it */
let KEYT=null;
function keyTex(){if(KEYT)return KEYT;const c=document.createElement("canvas");c.width=256;c.height=84;const g=c.getContext("2d");
  g.fillStyle="#3c3c3c";g.fillRect(0,0,256,84);g.fillStyle="#f2f2f2";
  const row=(y,keys)=>{let x=4;keys.forEach(w=>{g.fillRect(x+1,y+1,w*14-3,13);x+=w*14})};
  row(3,Array(15).fill(1).map((v,k)=>k===14?1.6:1));row(19,[1.5].concat(Array(13).fill(1),[1.3]));row(35,[1.8].concat(Array(11).fill(1),[2.3]));
  row(51,[2.3].concat(Array(10).fill(1),[2.8]));row(67,[1.3,1.3,1.3,6.6,1.3,1.3,1.3,1.4]);
  KEYT=new THREE.CanvasTexture(c);KEYT.encoding=THREE.sRGBEncoding;KEYT.anisotropy=8;KEEP.add(KEYT);return KEYT}
function artTex(v){
  v=v|0;if(artCache[v])return artCache[v];
  let sd=v*9973+7;const rnd=()=>{sd|=0;sd=sd+0x6D2B79F5|0;let t=Math.imul(sd^sd>>>15,1|sd);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
  const PALS=[["#e9e4da","#d9774b","#2f4858","#f2c14e","#86a397"],["#f3efe6","#1d3557","#e63946","#a8dadc","#457b9d"],["#efe9e1","#6b705c","#cb997e","#ddbea9","#3f4238"],
    ["#f5f0e8","#264653","#2a9d8f","#e9c46a","#e76f51"],["#ece8e1","#5f0f40","#9a031e","#fb8b24","#0f4c5c"],["#f1ede4","#22223b","#4a4e69","#9a8c98","#c9ada7"]];
  const P=PALS[Math.floor(rnd()*PALS.length)],N=256,c=document.createElement("canvas");c.width=c.height=N;const g=c.getContext("2d");
  g.fillStyle=P[0];g.fillRect(0,0,N,N);const style=v%4;
  if(style===0){for(let k=0;k<7;k++){g.fillStyle=P[1+Math.floor(rnd()*4)];g.globalAlpha=.9;g.fillRect(rnd()*N*.8,rnd()*N*.8,30+rnd()*120,30+rnd()*120)}}
  else if(style===1){const gr=g.createLinearGradient(0,0,0,N);gr.addColorStop(0,P[4]);gr.addColorStop(1,P[3]);g.fillStyle=gr;g.fillRect(0,0,N,N);
    g.fillStyle=P[1];g.beginPath();g.arc(N*(.3+rnd()*.4),N*.45,N*.14,0,7);g.fill();
    for(let k=0;k<3;k++){g.fillStyle=P[2];g.globalAlpha=.5+k*.25;g.beginPath();g.moveTo(0,N);let x=0;g.lineTo(0,N*(.62+k*.1));while(x<=N){x+=N/6;g.lineTo(x,N*(.6+k*.1)+(rnd()-.5)*40)}g.lineTo(N,N);g.fill()}}
  else if(style===2){for(let k=0;k<9;k++){g.fillStyle=P[1+Math.floor(rnd()*4)];g.globalAlpha=.55;g.beginPath();g.arc(rnd()*N,rnd()*N,20+rnd()*70,0,7);g.fill()}}
  else{g.lineCap="round";for(let k=0;k<5;k++){g.strokeStyle=P[1+k%4];g.globalAlpha=.85;g.lineWidth=14+rnd()*16;g.beginPath();g.arc(N/2,N*1.05,N*(.2+k*.14),Math.PI*1.05,Math.PI*1.95);g.stroke()}}
  g.globalAlpha=1;const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;KEEP.add(t);return artCache[v]=t;
}
function alignTargets(a){
  const face=a.k+a.side*HT,out=[];
  plan().furn.forEach(f=>{if(isRug(f))return;let dist,c;
    if(a.o==="h"){dist=a.side>0?f.y-face:face-(f.y+f.d);c=f.x+f.w/2}else{dist=a.side>0?f.x-face:face-(f.x+f.w);c=f.y+f.d/2}
    if(dist>-.15&&dist<4)out.push({c,label:f.n})});
  const pt=a.o==="h"?[a.c,face+a.side*.5]:[face+a.side*.5,a.c],rm=roomAt(pt[0],pt[1]);
  if(rm)out.push({c:a.o==="h"?rm.x+rm.w/2:rm.y+rm.d/2,label:"the wall"});
  return out;
}
const alignedTo=a=>alignTargets(a).filter(t=>Math.abs(t.c-a.c)<.04).map(t=>t.label);
let artGroup=null;
function drawAllArt(){
  if(!artGroup)return;
  clearG(artGroup);const wh=parseFloat($("wh").value);
  (plan().art||[]).forEach((a,i)=>drawArt(a,i,wh));reqS();
}
/* white border width in ft: off, the width typed on the card, or a size that fits the picture. never so wide the picture vanishes */
function matW(a){if(a.nomat)return 0;const auto=Math.min(.42,Math.max(.12,Math.min(a.w,a.h)*.14));return Math.max(0,Math.min(a.mt!=null?a.mt:auto,(Math.min(a.w,a.h)-.2)/2))}
const GLASSM=new THREE.MeshStandardMaterial({color:0xffffff,roughness:.08,metalness:.1,transparent:true,opacity:.07,depthWrite:false});   // faint picture glass
function drawArt(a,i,wh){
  const {cx,cy}=BC,ud={k:"art",i},on=!VIEW&&!!(sel&&sel.k==="art"&&sel.i===i),ghost=wh<a.y+a.h/2;
  const pv=new THREE.Group(),perp=a.k+a.side*HT;
  if(a.o==="h"){pv.position.set(a.c-cx,FLOOR+a.y,perp-cy);pv.rotation.y=a.side>0?0:Math.PI}
  else{pv.position.set(perp-cx,FLOOR+a.y,a.c-cy);pv.rotation.y=a.side>0?Math.PI/2:-Math.PI/2}
  if(a.t)wallThing(pv,a,ud,on);else{
  ST={on,bad:false};
  const fc=(FRAMES.find(x=>x[0]===a.frame)||FRAMES[0])[1],fm=mat(fc,a.frame==="brass"?.32:a.frame==="white"?.55:.6),fw=.055,dep=.075;
  if(a.frame==="brass")fm.metalness=.6;
  ST={on:false,bad:false};
  const bar=(w,h,x,y)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,dep),fm);m.position.set(x,y,dep/2+.004);m.castShadow=true;m.userData=ud;m.renderOrder=3;pv.add(m)};
  bar(a.w+fw*2,fw,0,a.h/2+fw/2);bar(a.w+fw*2,fw,0,-a.h/2-fw/2);bar(fw,a.h,-a.w/2-fw/2,0);bar(fw,a.h,a.w/2+fw/2,0);
  const back=new THREE.Mesh(new THREE.PlaneGeometry(a.w,a.h),new THREE.MeshStandardMaterial({color:lin("#f4f1ea"),roughness:.9}));back.position.z=.03;back.userData=ud;back.renderOrder=1;pv.add(back);
  const isMir=/mirror/.test(a.n||"");
  /* gallery mat (white border, on unless the card turns it off): the picture sits inset on a wide off-white mat, with a thin dark line where the mat is cut */
  const mt=isMir?0:matW(a),pw=Math.max(.2,a.w-mt*2),ph=Math.max(.2,a.h-mt*2);
  if(!isMir&&mt){const cut=new THREE.Mesh(new THREE.PlaneGeometry(pw+.035,ph+.035),new THREE.MeshStandardMaterial({color:lin("#cfc9bd"),roughness:.9}));cut.position.z=.035;cut.userData=ud;cut.renderOrder=2;pv.add(cut)}
  const pic=isMir?new THREE.Mesh(new THREE.PlaneGeometry(a.w,a.h),mirrorMat()):new THREE.Mesh(new THREE.PlaneGeometry(pw,ph),new THREE.MeshStandardMaterial({map:a.img?photoTex(a.img):artTex(a.v),roughness:.8}));pic.position.z=.05;pic.userData=ud;pic.renderOrder=2;
  if(!isMir){const gl=new THREE.Mesh(new THREE.PlaneGeometry(a.w,a.h),GLASSM);gl.position.z=dep-.012;gl.userData=ud;gl.renderOrder=4;gl.castShadow=false;pv.add(gl)}pv.add(pic);}
  if(ghost)pv.traverse(o=>{if(o.material){o.material=o.material.clone();o.material.transparent=true;o.material.opacity=.35;o.material.depthWrite=false;o.castShadow=false}});
  artGroup.add(pv);if(on)selCage(pv,false);
  if(on||(drag&&drag.art&&drag.i===i)){
    const al=alignedTo(a);
    if(al.length){const P=y=>a.o==="h"?new THREE.Vector3(a.c-cx,FLOOR+y,perp-cy+a.side*.08):new THREE.Vector3(perp-cx+a.side*.08,FLOOR+y,a.c-cy);
      const ln=new THREE.Line(new THREE.BufferGeometry().setFromPoints([P(a.y-a.h/2-.12),P(.05)]),new THREE.LineDashedMaterial({color:0x46607e,dashSize:.25,gapSize:.15,depthTest:false}));
      ln.computeLineDistances();ln.renderOrder=20;artGroup.add(ln)}
  }
}
const mix=(hex,to,k)=>{const a=new THREE.Color(hex||"#888888"),b=new THREE.Color(to);a.lerp(b,k);return "#"+a.getHexString()};
const shade=(h,k)=>mix(h,"#000000",k),tint=(h,k)=>mix(h,"#ffffff",k);
/* facing: b = side the back / headboard points to (N,E,S,W in plan) */
const longKind=n=>/bed|toilet/.test(n);
/* furniture styles: one tile in the add menu, swap the style in the card. h/w/d = the size a style switches to */
const STYLES={
  bed:[{k:"platform",n:"platform"},{k:"upholstered",n:"padded"},{k:"wood",n:"wood"},{k:"bunk",n:"bunk",h:5.6}],
  desk:[{k:"writing",n:"writing"},{k:"drawers",n:"drawers"},{k:"hutch",n:"hutch"},{k:"standing",n:"standing",h:3.6},{k:"lshape",n:"L-shape",w:5,d:5}],
  dresser:[{k:"six",n:"6 drawer"},{k:"tall",n:"tall",h:4.2,w:2.8},{k:"low",n:"low",h:2.3}],
  plant:[{k:"fiddle",n:"fiddle",h:5},{k:"snake",n:"snake",h:2.8},{k:"monstera",n:"monstera",h:3},{k:"succulent",n:"succulent",h:.7,w:.7,d:.7}],
  shelf:[{k:"tall",n:"bookshelf"},{k:"cube",n:"cube"},{k:"ladder",n:"ladder"}],
  couch:[{k:"sofa",n:"sofa",w:7,d:3},{k:"loveseat",n:"loveseat",w:5,d:3},{k:"sectional",n:"sectional",w:8,d:6},{k:"chaise",n:"chaise",w:8.5,d:5.5},{k:"armchair",n:"armchair",w:3,d:3}],
  table:[{k:"rect",n:"rect"},{k:"round",n:"round"},{k:"glass",n:"glass"}],
  lamp:[{k:"column",n:"column"},{k:"arc",n:"arc"},{k:"tripod",n:"tripod"}],
  tv:[{k:"console",n:"console"},{k:"cabinet",n:"cabinet"}],
  rug:[{k:"rect",n:"rect",w:8,d:5},{k:"round",n:"round"},{k:"runner",n:"runner",w:2.5,d:8}]};
/* little line drawings for the style tiles (32×20) */
const STYLE_ICON={platform:"M3 11h26v4H3zM4 7h6v4H4z",upholstered:"M3 11h26v4H3zM3 4h5v7H3z",wood:"M3 11h26v4H3zM3 4h2v11M3 4h5M27 8v7",
  writing:"M3 8h26v2H3zM5 10v7M27 10v7",drawers:"M3 8h26v2H3zM19 10h8v7h-8zM19 13h8M5 10v7",standing:"M5 5h22v2H5zM10 7v9M22 7v9M7 16h6M19 16h6",lshape:"M3 5h26v4H3zM21 9h8v8h-8z",
  six:"M5 4h22v12H5zM16 4v12M5 8h22M5 12h22",tall:"M10 2h12v15H10zM10 5h12M10 8h12M10 11h12M10 14h12",low:"M3 8h26v8H3zM12 8v8M20 8v8M3 12h26",
  fiddle:"M16 18V6M16 6c-3-3-6 0-4 2M16 9c3-3 6 0 4 2M12 18h8",snake:"M12 14h8v4h-8zM13 14l1-11M16 14V2M19 14l-1-10",monstera:"M10 14h12v4H10zM16 14c-8-2-8-9-2-9M16 14c8-2 8-9 2-9",succulent:"M12 13h8v4h-8zM16 13l-3-4M16 13l3-4M16 13V8",
  cube:"M6 4h20v13H6zM12.6 4v13M19.3 4v13M6 10.5h20",ladder:"M9 2l3 16M23 2l-3 16M10 6h12M11 11h11M12 16h9",
  sofa:"M3 9h26v7H3zM5 5h22v4H5z",loveseat:"M8 9h16v7H8zM10 5h12v4H10z",sectional:"M3 9h18v7H3zM21 4h8v12h-8zM5 5h16v4H5z",armchair:"M11 9h10v7H11zM12 5h8v4h-8z",
  rect:"M4 7h24v2H4zM6 9v8M26 9v8",round:"M6 7a10 2.5 0 1 0 20 0a10 2.5 0 1 0-20 0M16 9.5V17M11 17h10",glass:"M4 8h24M6 8v9M26 8v9M6 13h20",
  column:"M12 3h8l2 6H10zM16 9v8M12 17h8",arc:"M8 17h6M11 17V8q0-6 10-5M18 3h7l1 4h-9z",tripod:"M12 3h8l1 5h-10zM16 8l-4 9M16 8l4 9M16 8v9",
  console:"M3 11h26v6H3zM3 14h26M9 3h14v6H9z",bunk:"M4 2v16M28 2v16M4 8h24M4 15h24M6 6h8M6 13h8M22 8v10M25 8v10",
  hutch:"M3 11h26v2H3zM5 13v5M27 13v5M5 2h22v9M5 6h22M16 6v5",chaise:"M3 6h26v5H3zM21 11h8v7h-8zM5 3h22v3H5z",cabinet:"M3 11h26v6H3zM16 11v6M9 3h14v6H9z"};
STYLE_ICON["rug:rect"]="M3 4h26v12H3zM6 7h20v6H6z";STYLE_ICON["rug:round"]="M6 10a10 6 0 1 0 20 0a10 6 0 1 0-20 0M10 10a6 3 0 1 0 12 0a6 3 0 1 0-12 0";STYLE_ICON["rug:runner"]="M1 7h30v6H1zM4 9h24v2H4z";
STYLE_ICON["shelf:tall"]="M9 2h14v16H9zM9 6h14M9 10h14M9 14h14M12 6v4M14 6v4M17 10v4";
const famOf=n=>{n=String(n||"").toLowerCase();
  if(/desk plant|small plant/.test(n))return "plant";if(/bean|desk lamp/.test(n)||isDecor(n))return null;if(/\brug\b|rug$/.test(n))return "rug";
  if(/dog bed|pet bed|wall tv/.test(n))return null;
  if(/couch|sofa|loveseat|sectional|armchair/.test(n))return "couch";if(/chair/.test(n))return null;
  if(/\bbed\b|bed$|^bed/.test(n))return "bed";if(/desk/.test(n))return "desk";if(/dresser|nightstand|chest|sideboard/.test(n))return "dresser";
  if(/floor lamp|^lamp/.test(n))return "lamp";if(/\btv\b/.test(n))return "tv";if(/table/.test(n))return "table";
  if(/plant/.test(n))return "plant";if(/shelf|book/.test(n))return "shelf";return null};
const styleOf=(f,fam)=>{const L=STYLES[fam]||[],n=String(f.n||"").toLowerCase();
  if(!f.s&&fam==="couch"){if(/chaise/.test(n))return "chaise";if(/loveseat/.test(n))return "loveseat";if(/armchair/.test(n))return "armchair";if(/sectional/.test(n))return "sectional";return "sofa"}
  return (L.find(s=>s.k===f.s)||L[0]||{}).k};
function autoB(f){
  const n=String(f.n).toLowerCase(),rot0=f.d>f.w,fx=f.x+f.w/2,fy=f.y+f.d/2,rm=roomAt(fx,fy);
  const xs=rm?(fx-rm.x<rm.x+rm.w-fx?-1:1):-1,zs=rm?(fy-rm.y<rm.y+rm.d-fy?-1:1):-1;
  const alongX=longKind(n)?!rot0:rot0;
  return alongX?(xs<0?"W":"E"):(zs<0?"N":"S");
}
/* bean bag shape, unit size (1 x 1 x 1, sitting on y=0), back toward +z*ss. built once per facing and shared */
const BEANG={};
function beanGeo(ss){if(BEANG[ss])return BEANG[ss];
  const g=new THREE.SphereGeometry(.5,30,18),p=g.attributes.position,sm=(a,b,x)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t)};
  for(let k=0;k<p.count;k++){let x=p.getX(k),y=p.getY(k),z=p.getZ(k);const bk=z*ss;
    if(y<-.3){const s=1+.5*(-.3-y);x*=s;z*=s;y=-.3-(-.3-y)*.25}                              // settles flat and spreads at the bottom
    if(y>0)y*=.5+.95*sm(-.25,.45,bk);                                                        // low in front, tall at the back
    y-=.09*Math.exp(-((x/.26)**2+((bk+.02)/.24)**2))*(y>-.1?1:0);                            // where you sit
    if(y>-.28)y+=.012*Math.sin(x*26+z*7)*Math.sin(z*21-x*5);                                 // soft wrinkles
    p.setXYZ(k,x,y,z)}
  g.computeBoundingBox();const bb=g.boundingBox,sx=1/(bb.max.x-bb.min.x),sy=1/(bb.max.y-bb.min.y),sz=1/(bb.max.z-bb.min.z);
  g.translate(0,-bb.min.y,0);g.scale(sx,sy,sz);g.computeVertexNormals();{const u=g.attributes.uv;for(let k=0;k<u.count;k++)u.setXY(k,u.getX(k)*9,u.getY(k)*4)}KEEPG.add(g);return BEANG[ss]=g}
/* which way a piece's parts point. ss: the side its back is on. sl: its one-sided parts (for beds and toilets the head end) */
function sides(f,n){const b=f.b||autoB(f),sq=Math.abs(f.w-f.d)<1e-6,ew=b==="E"||b==="W",rot=sq?(longKind(n)?!ew:ew):f.d>f.w;
  let ss,sl;if(!rot){ss=b==="S"?1:-1;sl=b==="E"?1:-1}else{ss=b==="E"?1:-1;sl=b==="N"?1:-1}return{b,rot,ss,sl}}
/* a turned piece keeps the build it had before the turn (f.ob: the back side it was built for), turned by the quarters since.
   building it fresh from its new back side gave a different look for many pieces (a mirror image: books, plant leaves,
   a chaise or desk return on the other side), so it jumped the moment you let go of the turn slider */
const QD={N:0,E:90,S:180,W:270};
function piece(f,i){
  if(f.ob&&QD[f.ob]!=null&&f.ob!==(f.b||autoB(f))){const q=((QD[f.b]-QD[f.ob])%360+360)%360,c={...f,b:f.ob};delete c.ob;if(q%180){c.w=f.d;c.d=f.w}
    const g=piece(c,i);g.rotation.y-=q*Math.PI/180;return g}
  const g=new THREE.Group(),ud={k:"furn",i},n=String(f.n).toLowerCase(),H=f.h||1;
  let {b,rot,ss,sl}=sides(f,n);const L=Math.max(f.w,f.d),W=Math.min(f.w,f.d);
  const pk=palOf(f),M=mat(f.c,pk==="fabric"?.95:pk==="wood"?.5:pk==="appliance"?.35:.7),soft=mat(tint(f.c,.82),.95);
  if(pk==="fabric"&&!/rug/.test(n)){const ft=baseTex("fabric");KEEP.add(ft);M.map=ft;soft.map=ft;bumpy(M,"fabric",.012);bumpy(soft,"fabric",.012)}
  if(pk==="wood"){const wt=baseTex("grain");KEEP.add(wt);M.map=wt;bumpy(M,"grain",.006)}
  if(pk==="appliance"){M.roughness=.28;M.metalness=.08}
  if(/rug/.test(n))rugPiece(g,f,L,W,ud);
  else if(isDecor(n)&&!/plant/.test(n))decorPiece(g,f,n,L,W,H,ss,ud,i);
  else if(/wall tv/.test(n)){
    /* flat panel on a wall bracket. hangs at the top of its height, screen faces the room */
    const tw=L,th=Math.min(Math.max(.6,H-1),tw*.58),y0=H-th,bez=mat(f.c,.35);
    box(g,Math.min(1,tw*.3),Math.min(.8,th*.4),.1,0,y0+th/2,ss*(W/2-.05),mat("#2a2b30",.4),ud,true);   // bracket
    box(g,tw,th,.08,0,y0+th/2,ss*(W/2-.14),bez,ud);
    const scr=new THREE.MeshStandardMaterial({color:lin("#141b26"),roughness:.12,metalness:.3,emissive:lin("#1c2a3d"),emissiveIntensity:.35});
    box(g,tw-.1,th-.1,.01,0,y0+th/2,ss*(W/2-.185),scr,ud,true);
  }
  else if(/bar cart/.test(n)){
    const metal=mat(f.c,.22),shelf=mat("#3a2e26",.5),dk=mat("#26272b",.6);metal.metalness=.55;
    {const wt=baseTex("grain");KEEP.add(wt);shelf.map=wt}
    const px=L/2-.08,pz=W/2-.08,wr=.1;
    [[-1,-1],[-1,1],[1,-1],[1,1]].forEach(([a,c])=>{cyl(g,.03,.03,H-wr*2,a*px,wr*2+(H-wr*2)/2,c*pz,metal,ud);
      const wh=cyl(g,wr,wr,.06,a*px,wr,c*pz,dk,ud);wh.rotation.x=Math.PI/2});
    box(g,L-.08,.05,W-.08,0,.55,0,shelf,ud);box(g,L-.08,.05,W-.08,0,H-.35,0,shelf,ud);
    [-1,1].forEach(c=>box(g,L-.1,.035,.035,0,H-.2,c*pz,metal,ud,true));
    box(g,.04,.04,W-.3,sl*(L/2+.12),H-.15,0,metal,ud,true);[-1,1].forEach(c=>box(g,.24,.035,.035,sl*(L/2+.02),H-.15,c*(W/2-.18),metal,ud,true));   // push handle
    const BOT=["#2f5d3a","#8a5a2b","#cfd9dc"],by=H-.325;
    BOT.forEach((c,k)=>{const x=-L/2+.45+k*.42,bm=mat(c,.12);cyl(g,.09,.09,.55,x,by+.275,-.1,bm,ud);cyl(g,.03,.04,.22,x,by+.66,-.1,bm,ud)});   // bottles
    [0,1].forEach(k=>cyl(g,.07,.06,.18,L/2-.45-k*.2,by+.09,.2,mat("#dfe8ec",.08),ud));                                                        // glasses
  }
  else if(/shoe rack/.test(n)){
    const t=.06,fr=-ss;let sd=(i+7)*7919;const rnd=()=>{sd=(sd*16807)%2147483647;return sd/2147483647};
    [-1,1].forEach(q=>box(g,t,H,W,q*(L/2-t/2),H/2,0,M,ud));box(g,L,t,W,0,H-t/2,0,M,ud);
    const lv=[.14,H*.48];
    lv.forEach(y=>[-1,1].forEach(c=>box(g,L-2*t,.05,.12,0,y,c*(W/2-.12),M,ud)));                                  // two slats per shelf
    const SH=["#2a2b30","#f1efea","#8a5a3b","#6c7a8c","#b8735a"],pw=.72,np=Math.max(1,Math.floor((L-.2)/pw));
    lv.forEach(y=>{for(let k=0;k<np;k++){if(rnd()<.2)continue;const cm=mat(SH[Math.floor(rnd()*SH.length)],.8),x=-L/2+.1+pw*(k+.5);
      [-1,1].forEach(q=>box(g,.26,.28,Math.min(.85,W-.15),x+q*.16,y+.165,fr*.03,cm,ud))}});
  }
  else if(/bed/.test(n)&&styleOf(f,"bed")==="bunk"){
    /* two beds stacked: tall posts, rails, slat decks, a guard rail up top and a ladder at the foot */
    const fr=-ss,wood=mat("#8a6a4a",.55),sheet=mat("#f3f1ec",.95),pil=mat("#fbfaf7",.95),Hh=Math.max(H,4.5),lo=.9,hi=Math.min(Hh-1.6,3.6),mt=.55;
    {const wt=baseTex("grain");KEEP.add(wt);wood.map=wt}
    [[-1,-1],[-1,1],[1,-1],[1,1]].forEach(([a,c])=>box(g,.22,Hh,.22,a*(L/2-.11),Hh/2,c*(W/2-.11),wood,ud));
    [lo,hi].forEach(y=>{
      [-1,1].forEach(c=>box(g,L-.3,.3,.12,0,y,c*(W/2-.06),wood,ud));[-1,1].forEach(q=>box(g,.12,.3,W-.3,q*(L/2-.06),y,0,wood,ud));
      box(g,L-.3,.06,W-.3,0,y+.1,0,wood,ud,true);
      box(g,L-.35,mt,W-.35,0,y+.13+mt/2,0,sheet,ud);
      box(g,L*.62,mt+.06,W-.28,-sl*(L*.18),y+.13+mt/2+.03,0,M,ud);                        // duvet
      box(g,1,.32,W*.62,sl*(L/2-.8),y+.13+mt+.14,0,pil,ud);                                   // pillow
      [-1,1].forEach(q=>box(g,.1,.8,W-.3,q*(L/2-.06),y+.55,0,wood,ud))});                     // head + foot boards
    box(g,L-.3,.12,.1,0,hi+1,ss*(W/2-.06),wood,ud);                                           // guard rail, wall side
    box(g,L*.55,.12,.1,sl*(L/2-.15-L*.275),hi+1,fr*(W/2-.06),wood,ud);                        // guard rail, room side (gap for the ladder)
    const lx=-sl*(L/2-.8),lz=fr*(W/2+.07);
    [-1,1].forEach(q=>box(g,.08,hi+1.05,.08,lx+q*.45,(hi+1.05)/2,lz,wood,ud));
    for(let y=.5;y<hi+.9;y+=.75)box(g,.98,.07,.07,lx,y,lz,wood,ud,true);
  }
  else if(/dog bed|pet bed/.test(n)){
    /* round-cornered bolster, high at the back and sides, low lip in front, soft cushion inside */
    const fr=-ss,cush=mat(tint(f.c,.55),.97);{const ft=baseTex("fabric");KEEP.add(ft);cush.map=ft}
    box(g,L,H,.45,0,H/2,ss*(W/2-.225),M,ud);
    [-1,1].forEach(q=>box(g,.45,H*.85,W-.3,q*(L/2-.225),H*.425,-ss*.15,M,ud));
    box(g,L-.9,H*.45,.4,0,H*.225,fr*(W/2-.2),M,ud);
    box(g,L-.85,.28,W-.8,0,.16,fr*.04,cush,ud);
  }
  else if(/wardrobe/.test(n)){
    const fr=-ss,legH=.25,dk=mat(shade(f.c,.35),.6),door=mat(tint(f.c,.05),.5),metal=mat("#a9adb3",.25);
    box(g,L,H-legH,W,0,legH+(H-legH)/2,0,M,ud);
    box(g,L+.08,.1,W+.06,0,H-.05,0,mat(shade(f.c,.12),.45),ud);                      // top trim
    [[-1,-1],[-1,1],[1,-1],[1,1]].forEach(([a,c])=>box(g,.12,legH,.12,a*(L/2-.12),legH/2,c*(W/2-.12),dk,ud));
    const zf=fr*(W/2+.01),dr=Math.min(.7,(H-legH)*.15),dy0=legH+.06,top=H-.14,d0=dy0+dr+.06,dh=Math.max(.2,top-d0);
    box(g,L-.15,dr,.04,0,dy0+dr/2,zf,door,ud,true);box(g,Math.min(.9,L*.3),.05,.06,0,dy0+dr/2,fr*(W/2+.05),metal,ud,true);   // bottom drawer
    const nd=Math.max(1,Math.min(3,Math.round(L/1.7))),dw=(L-.1)/nd;
    for(let k=0;k<nd;k++){const x=-L/2+.05+dw*(k+.5);box(g,dw-.05,dh,.04,x,d0+dh/2,zf,door,ud,true);
      const hx=nd===1?x+dw/2-.2:x+(k<nd/2?1:-1)*(dw/2-.18);box(g,.05,Math.min(.9,dh*.25),.06,hx,d0+dh*.5,fr*(W/2+.05),metal,ud,true)}
  }
  else if(/bench/.test(n)){
    const lm=mat(shade(f.c,.2),.5),cu=mat("#d8cfc0",.95),tt=.14,lh=Math.max(.2,H-.2-tt);{const ft=baseTex("fabric");KEEP.add(ft);cu.map=ft}
    box(g,L,tt,W,0,lh+tt/2,0,M,ud);box(g,L-.1,.2,W-.1,0,H-.1,0,cu,ud);
    [[-1,-1],[-1,1],[1,-1],[1,1]].forEach(([a,c])=>cyl(g,.06,.045,lh,a*(L/2-.2),lh/2,c*(W/2-.2),lm,ud));
    [-1,1].forEach(c=>box(g,L-.5,.06,.06,0,lh*.3,c*(W/2-.2),lm,ud,true));
  }
  else if(/ottoman/.test(n)){
    const ftH=.14,dk=mat("#5a4636",.55),btn=mat(shade(f.c,.35),.9);
    box(g,L,H-ftH,W,0,ftH+(H-ftH)/2,0,M,ud);
    [[-1,-1],[-1,1],[1,-1],[1,1]].forEach(([a,c])=>cyl(g,.06,.045,ftH+.04,a*(L/2-.22),(ftH+.04)/2,c*(W/2-.22),dk,ud));
    [[-1,-1],[-1,1],[1,-1],[1,1],[0,0]].forEach(([a,c])=>{const b=new THREE.Mesh(new THREE.SphereGeometry(.05,8,6),btn);b.scale.y=.5;b.position.set(a*L/4,H+.005,c*W/4);b.userData=ud;g.add(b)});
  }
  else if(/crib/.test(n)){
    /* corner posts, slatted long sides, solid ends, mattress with a pale sheet */
    const by=Math.min(1.1,H*.33),rt=.12,sh=mat("#dfe8ee",.95);
    [[-1,-1],[-1,1],[1,-1],[1,1]].forEach(([a,c])=>box(g,.14,H,.14,a*(L/2-.07),H/2,c*(W/2-.07),M,ud));
    box(g,L-.1,.12,W-.1,0,by,0,M,ud);box(g,L-.3,.42,W-.3,0,by+.27,0,sh,ud);
    [-1,1].forEach(c=>{box(g,L,rt,.1,0,H-rt/2,c*(W/2-.05),M,ud);box(g,L,.1,.1,0,by,c*(W/2-.05),M,ud)});
    [-1,1].forEach(q=>{box(g,.1,rt,W,q*(L/2-.05),H-rt/2,0,M,ud);box(g,.08,H-by-rt,W-.2,q*(L/2-.05),by+(H-by-rt)/2,0,M,ud)});
    const sy=by+.05,sH=H-rt-sy,nS=Math.max(3,Math.floor((L-.3)/.26));
    for(let k=1;k<nS;k++)[-1,1].forEach(c=>box(g,.06,sH,.06,-L/2+.15+(L-.3)*k/nS,sy+sH/2,c*(W/2-.05),M,ud,true));
  }
  else if(/trash/.test(n)){
    const r=Math.min(L,W)*.45,lid=mat(shade(f.c,.18),.25);lid.metalness=.3;
    cyl(g,r,r*.88,H-.12,0,(H-.12)/2,0,M,ud);cyl(g,r*1.02,r*1.02,.12,0,H-.06,0,lid,ud);
    box(g,.4,.06,.22,0,.06,-ss*(r*.88+.1),mat("#2a2b30",.5),ud,true);                    // foot pedal
  }
  else if(/coat rack/.test(n)){
    const r=Math.min(L,W)/2;cyl(g,.06,.07,H-.1,0,(H-.1)/2+.05,0,M,ud);
    const knob=new THREE.Mesh(new THREE.SphereGeometry(.09,12,8),M);knob.position.y=H;knob.userData=ud;g.add(knob);
    for(let k=0;k<4;k++){const a=k/4*Math.PI*2+.4;
      const leg=new THREE.Mesh(new THREE.BoxGeometry(r*.95,.07,.1),M);leg.position.set(Math.cos(a)*r*.45,.04,Math.sin(a)*r*.45);leg.rotation.y=-a;leg.castShadow=true;leg.userData=ud;g.add(leg);
      const hk=new THREE.Mesh(new THREE.BoxGeometry(.4,.04,.04),M);hk.position.set(Math.cos(a)*.2,H-.45,Math.sin(a)*.2);hk.rotation.set(0,-a,.5);hk.userData=ud;g.add(hk)}
    if(H>4){const coat=box(g,.3,1.9,.6,.32,H-1.45,0,mat("#6c7a8c",.95),ud);coat.rotation.z=-.06}       // one jacket hanging on a hook
  }
  else if(/cat tree/.test(n)){
    const sis=mat("#c9b28c",.95),fr=-ss;{const ft=baseTex("fabric");KEEP.add(ft);sis.map=ft}
    box(g,L,.22,W,0,.11,0,M,ud);
    const p1=[-L*.22,-W*.2],p2=[L*.22,W*.2],h1=H*.55,h2=H-.15;
    cyl(g,.16,.16,h1-.22,p1[0],.22+(h1-.22)/2,p1[1],sis,ud);cyl(g,.16,.16,h2-.22,p2[0],.22+(h2-.22)/2,p2[1],sis,ud);
    box(g,L*.62,.14,W*.62,-L*.12,h1,-W*.12,M,ud);
    cyl(g,Math.min(L,W)*.3,Math.min(L,W)*.3,.14,p2[0],H-.07,p2[1],M,ud);
    const hz=Math.min(.95,L*.45),hx=L*.22,hzz=-W*.22;box(g,hz,hz,hz,hx,.22+hz/2,hzz,M,ud);                 // little house
    const hole=new THREE.Mesh(new THREE.CircleGeometry(hz*.3,24),new THREE.MeshBasicMaterial({color:0x2a2522}));
    hole.position.set(hx,.22+hz*.45,hzz+fr*(hz/2+.006));if(fr<0)hole.rotation.y=Math.PI;hole.userData=ud;g.add(hole);
  }
  else if(/treadmill/.test(n)){
    const metal=mat("#9aa0a6",.3),belt=mat("#1b1c1f",.85),ce=sl*(L/2-.35);
    box(g,L,.32,W*.78,0,.28,0,M,ud);box(g,L-.6,.03,W*.56,-sl*.15,.455,0,belt,ud,true);
    [-1,1].forEach(c=>{box(g,.12,H-.6,.12,ce,.44+(H-.6)/2,c*W*.33,M,ud);
      box(g,1.5,.07,.07,ce-sl*.75,H-1,c*W*.33,metal,ud,true)});
    const pv=new THREE.Group();pv.position.set(ce+sl*.05,H-.18,0);pv.rotation.z=-sl*.55;g.add(pv);   // console tilts its face up toward the runner
    box(pv,.45,.32,W*.74,0,0,0,M,ud);
    const scr=new THREE.MeshStandardMaterial({color:lin("#0d1117"),emissive:lin("#1c3a4f"),emissiveIntensity:.5,roughness:.2});
    box(pv,.02,.22,W*.4,-sl*.236,0,0,scr,ud,true);
  }
  else if(/mirror/.test(n)){
    /* floor mirror: frame + glass, leaning back a little */
    const fr=-ss,pv=new THREE.Group();pv.position.set(0,0,ss*(W/2-.12));pv.rotation.x=ss*-.09;g.add(pv);
    const t=.14,fm=mat(f.c,.45);
    box(pv,L,t,.12,0,t/2,0,fm,ud);box(pv,L,t,.12,0,H-t/2,0,fm,ud);
    [-1,1].forEach(q=>box(pv,t,H,.12,q*(L/2-t/2),H/2,0,fm,ud));
    const gl=box(pv,L-2*t,H-2*t,.03,0,H/2,fr*.03,mirrorMat(),ud);gl.castShadow=false;
  }
  else if(/washer|dryer|laundry/.test(n)){
    /* front-load units: side by side if wide, stacked if tall */
    const fr=-ss,zf=fr*(W/2),chrome=mat("#c9ced4",.2),panel=mat(shade(f.c,.06),.35),dark=mat("#2a2f36",.25);
    const stacked=/stack/.test(n)||(H>=4.5&&L<3.4),cnt=stacked?2:Math.max(1,Math.min(2,Math.round(L/2.3)));
    const uw=stacked?L:L/cnt,uh=stacked?H/2:H;
    box(g,L,.12,W-.1,0,.06,0,mat(shade(f.c,.55),.8),ud,true);
    for(let k=0;k<cnt;k++){
      const cx=stacked?0:-L/2+uw*(k+.5),y0=stacked?uh*k:0,dryer=stacked?k===1:k===1;
      box(g,uw-.05,uh-.14,W,cx,y0+.12+(uh-.14)/2,0,M,ud);
      const top=y0+uh;
      box(g,uw-.12,.34,.05,cx,top-.27,zf+fr*.02,panel,ud,true);
      box(g,uw*.22,.13,.02,cx+uw*.12,top-.27,zf+fr*.05,dark,ud,true);
      const kb=cyl(g,.1,.1,.08,cx-uw*.28,top-.27,zf+fr*.07,chrome,ud);kb.rotation.x=Math.PI/2;
      const r=Math.min(uw*.3,(uh-.6)*.36),dy=y0+.12+(uh-.6)*.48;
      const ring=new THREE.Mesh(new THREE.TorusGeometry(r,.07,12,40),chrome);ring.position.set(cx,dy,zf+fr*.04);ring.userData=ud;g.add(ring);
      const glass=new THREE.Mesh(new THREE.CircleGeometry(r*.88,40),new THREE.MeshStandardMaterial({color:lin(dryer?"#3b434c":"#26303a"),roughness:.08,metalness:.3}));
      glass.position.set(cx,dy,zf+fr*.035);if(fr<0)glass.rotation.y=Math.PI;glass.userData=ud;g.add(glass);
      box(g,.08,r*.9,.06,cx+r+.12,dy,zf+fr*.05,chrome,ud,true);
      if(stacked&&k===0)box(g,uw-.04,.05,W+.02,cx,top+.005,0,mat(shade(f.c,.25),.5),ud,true);
    }
  }
  else if(/bed/.test(n)&&!/bean/.test(n)){
    /* frame + legs, mattress, duvet folded at the foot, pillows, headboard by style */
    const st=styleOf(f,"bed"),wood=mat("#8a6a4a",.55),fab=mat(shade(f.c,.25),.95),sheet=mat("#f3f1ec",.95),pil=mat("#fbfaf7",.95);
    {const wt=baseTex("grain");KEEP.add(wt);wood.map=wt}
    const fm=st==="upholstered"?fab:wood,base=st==="platform"?.55:.75,legH=st==="platform"?.12:.35,mt=.75,hb=sl*(L/2);
    box(g,L,base-legH,W,0,legH+(base-legH)/2,0,fm,ud);
    if(legH>.2)[[-1,-1],[-1,1],[1,-1],[1,1]].forEach(([a,c])=>box(g,.16,legH,.16,a*(L/2-.15),legH/2,c*(W/2-.15),fm,ud));
    const mx=-sl*.06;box(g,L-.35,mt,W-.2,mx,base+mt/2,0,sheet,ud);
    box(g,L*.66,mt+.08,W-.12,-sl*(L*.17)+mx,base+mt/2+.04,0,M,ud);                         // duvet over the lower 2/3
    box(g,L*.1,mt+.12,W-.1,-sl*(L*.17-L*.33-L*.05)+mx,base+mt/2+.06,0,mat(tint(f.c,.2),.95),ud);   // fold
    if(f.pl!==0){[-1,1].forEach(s=>box(g,1.15,.4,W/2-.35,sl*(L/2-.95),base+mt+.18,s*W/4,pil,ud));
      if(f.pc){const am=pillowMat(f,i);[-1,1].forEach(s=>{const p=box(g,.25,.75,Math.min(1.5,W/2-.5),sl*(L/2-1.75),base+mt+.42,s*W/4,am,ud);p.rotation.z=-sl*.3})}}   // accent pillows lean on the sleeping ones
    if(f.th)bedThrow(g,f,L,W,sl,base+mt+.08,ud);
    const hh=st==="upholstered"?3.9:st==="platform"?2.8:3.4;
    if(st==="upholstered"){box(g,.45,hh,W+.3,hb-sl*.22,hh/2,0,fab,ud);for(let r=1;r<=2;r++)for(let c=-2;c<=2;c++)
      cyl(g,.04,.04,.06,hb-sl*.46,hh*(.45+r*.17),c*W/5.5,mat(shade(f.c,.45),.9),ud).rotation.z=Math.PI/2}
    else if(st==="wood"){box(g,.18,hh,.18,hb-sl*.09,hh/2,W/2-.05,wood,ud);box(g,.18,hh,.18,hb-sl*.09,hh/2,-W/2+.05,wood,ud);
      box(g,.12,.22,W,hb-sl*.09,hh-.15,0,wood,ud);for(let c=-3;c<=3;c++)box(g,.08,hh-1.4,.26,hb-sl*.09,1.2+(hh-1.4)/2-.1,c*W/8,wood,ud);
      box(g,.15,1.6,W+.05,-hb+sl*.08,.8,0,wood,ud)}
    else box(g,.2,hh,W+.1,hb-sl*.1,hh/2,0,wood,ud);
  }else if(/bean/.test(n)){
    /* one soft slumped body: flat bottom, low seat dip in front, raised back, a few fabric wrinkles. one mesh, geometry shared */
    const me=new THREE.Mesh(beanGeo(ss),M);me.scale.set(L,H,W);me.castShadow=true;me.receiveShadow=true;me.userData=ud;g.add(me);
  }else if(/monitor/.test(n)){
    const mt=mat(shade(f.c,.2),.4);
    box(g,Math.min(.7,L*.35),.04,W*.6,0,.02,ss*.05,mt,ud);box(g,.09,.6,.09,0,.32,ss*.12,mt,ud);
    const sh=Math.max(.3,H-.5);box(g,L,sh,.08,0,.5+sh/2,ss*.06,M,ud);
    const scr=new THREE.MeshStandardMaterial({color:lin("#0d1117"),roughness:.15,emissive:lin("#1c2b45"),emissiveIntensity:.6});
    box(g,L-.12,sh-.12,.01,0,.5+sh/2,ss*.06-ss*.045,scr,ud,true);
  }else if(/laptop/.test(n)){
    box(g,L,.05,W,0,.025,0,M,ud);box(g,L*.8,.01,W*.4,0,.055,-ss*W*.12,mat(shade(f.c,.5),.5),ud,true);
    const pv=new THREE.Group();pv.position.set(0,.05,ss*W/2);pv.rotation.x=ss*.28;g.add(pv);
    const lh=Math.max(.3,Math.min(W*.95,H));box(pv,L,lh,.04,0,lh/2,-ss*.02,M,ud);
    box(pv,L-.1,lh-.1,.01,0,lh/2,-ss*.045,new THREE.MeshStandardMaterial({color:lin("#0d1117"),emissive:lin("#1c2b45"),emissiveIntensity:.6,roughness:.2}),ud,true);
  }else if(/keyboard/.test(n)){
    /* slim case, a slightly raised key deck with every key drawn in one small shared texture (no per-key meshes) */
    const kh=Math.max(.04,H);box(g,L,kh,W,0,kh/2,0,M,ud);
    const km=mat(tint(f.c,.35),.7);km.map=keyTex();const deck=box(g,L-.06,.012,W-.06,0,kh+.006,0,km,ud,true);
    if(ss<0)deck.rotation.y=Math.PI;
  }else if(/\bmouse\b/.test(n)){
    /* one smooth shell and a scroll wheel, two meshes */
    const sh=new THREE.Mesh(sphGeo(.5),M);sh.scale.set(L,H*2,W);sh.castShadow=true;sh.userData=ud;g.add(sh);
    box(g,.025,.03,W*.16,0,H*.96,-ss*W*.2,mat("#15161a",.5),ud,true);
  }else if(/desk lamp/.test(n)){
    const glow=glowing(new THREE.MeshStandardMaterial({color:lin("#fff4dc"),emissive:lin("#ffd9a0"),emissiveIntensity:.9}));
    cyl(g,W*.38,W*.42,.06,0,.03,0,M,ud);
    const arm=new THREE.Mesh(new THREE.CylinderGeometry(.03,.03,H*.8,8),M);arm.position.set(0,H*.4,ss*.12);arm.rotation.x=ss*.3;arm.userData=ud;arm.castShadow=true;g.add(arm);
    const head=new THREE.Mesh(new THREE.CylinderGeometry(.05,.18,.24,16,1,true),M);head.material.side=THREE.DoubleSide;head.position.set(0,H*.78,-ss*.05);head.userData=ud;g.add(head);
    const bulb=new THREE.Mesh(new THREE.SphereGeometry(.06,10,8),glow);bulb.position.set(0,H*.72,-ss*.05);g.add(bulb);lampMark(g,0,H*.68,-ss*.05);
  }else if(/floor lamp|lamp/.test(n)&&(f.s==="arc"||f.s==="tripod")){
    const glow=glowing(new THREE.MeshStandardMaterial({color:lin("#fff4dc"),emissive:lin("#ffd9a0"),emissiveIntensity:.75,side:THREE.DoubleSide})),metal=mat(f.c,.3);
    if(f.s==="arc"){const R=Math.min(2.4,H*.45);cyl(g,.45,.5,.12,-sl*.0,.06,0,mat("#2a2b30",.4),ud);cyl(g,.035,.035,H-R,0,(H-R)/2,0,metal,ud);
      const cv=new THREE.QuadraticBezierCurve3(new THREE.Vector3(0,H-R,0),new THREE.Vector3(0,H+.15,0),new THREE.Vector3(sl*R,H,0)),arc=new THREE.Mesh(new THREE.TubeGeometry(cv,24,.035,8,false),metal);arc.userData=ud;arc.castShadow=true;g.add(arc);
      const sh=new THREE.Mesh(new THREE.SphereGeometry(.45,20,10,0,Math.PI*2,0,Math.PI/2),glow);sh.position.set(sl*R,H-.3,0);sh.userData=ud;g.add(sh);
      lampMark(g,sl*R,H-.6,0)}
    else{const lg=H-1.1;[0,2.1,4.2].forEach(a=>{const l=new THREE.Mesh(new THREE.CylinderGeometry(.03,.03,lg/Math.cos(.2),8),mat("#8a6a4a",.5));
        l.position.set(Math.sin(a)*.32,lg/2,Math.cos(a)*.32);l.rotation.set(Math.cos(a)*-.2,0,Math.sin(a)*.2);l.userData=ud;l.castShadow=true;g.add(l)});
      const sh=new THREE.Mesh(new THREE.CylinderGeometry(W*.4,W*.4,.9,24,1,true),glow);sh.position.y=H-.5;sh.userData=ud;g.add(sh);
      lampMark(g,0,H-.6,0)}
  }else if(/floor lamp|lamp/.test(n)){
    const glow=glowing(new THREE.MeshStandardMaterial({color:lin("#fff4dc"),emissive:lin("#ffd9a0"),emissiveIntensity:.75,side:THREE.DoubleSide}));
    cyl(g,W*.35,W*.38,.08,0,.04,0,M,ud);cyl(g,.04,.04,H-1,0,(H-1)/2+.08,0,M,ud);
    const sh=new THREE.Mesh(new THREE.CylinderGeometry(W*.3,W*.42,1,24,1,true),glow);sh.position.y=H-.55;sh.userData=ud;g.add(sh);
    lampMark(g,0,H-.6,0);
  }else if(/printer/.test(n)){
    box(g,L,H*.9,W,0,H*.45,0,M,ud);box(g,L+.02,H*.1,W+.02,0,H*.95,0,mat(shade(f.c,.35),.5),ud);
    const gl=new THREE.MeshStandardMaterial({color:lin("#9fb3c8"),roughness:.05,transparent:true,opacity:.55});
    box(g,L*.84,H*.66,.02,0,H*.48,-ss*(W/2+.012),gl,ud,true);
    box(g,L*.5,.03,W*.6,0,H*.16,0,mat("#d9d3c8",.6),ud,true);
  }else if(/office/.test(n)){
    const mt=mat(shade(f.c,.45),.35),sy=1.6;
    for(let k=0;k<5;k++){const a=k/5*Math.PI*2,leg=new THREE.Mesh(new THREE.BoxGeometry(W*.42,.08,.14),mt);
      leg.position.set(Math.cos(a)*W*.21,.16,Math.sin(a)*W*.21);leg.rotation.y=-a;leg.castShadow=true;leg.userData=ud;g.add(leg);
      const wh=new THREE.Mesh(new THREE.SphereGeometry(.08,10,8),mt);wh.position.set(Math.cos(a)*W*.4,.08,Math.sin(a)*W*.4);wh.userData=ud;g.add(wh)}
    cyl(g,.08,.08,sy-.35,0,.2+(sy-.35)/2,0,mt,ud);
    box(g,L*.86,.28,W*.8,0,sy,-ss*.05,M,ud);
    box(g,L*.78,H-sy-.2,.22,0,(H+sy+.2)/2,ss*(W/2-.2),M,ud);
    [-1,1].forEach(q=>{box(g,.12,.55,.12,q*L*.4,sy+.4,0,mt,ud);box(g,.2,.08,W*.45,q*L*.4,sy+.7,-ss*.05,mt,ud)});
  }else if(/stool/.test(n)){
    const r=W*.42,mt=mat(shade(f.c,.5),.35);
    cyl(g,r,r,.18,0,H-.09,0,M,ud);cyl(g,.07,.07,H-.25,0,(H-.25)/2+.05,0,mt,ud);
    const ring=new THREE.Mesh(new THREE.TorusGeometry(r*.75,.035,8,28),mt);ring.rotation.x=Math.PI/2;ring.position.y=H*.35;ring.userData=ud;ring.castShadow=true;g.add(ring);
    cyl(g,r*.85,r*.9,.08,0,.04,0,mt,ud);
  }else if(/^chair$|^chair \d|dining chair|kitchen chair|side chair/.test(n)){
    const lm=mat(shade(f.c,.12),.6),sy=Math.min(1.55,H*.52),bz=ss*(W/2-.08);
    box(g,L,.12,W,0,sy-.06,0,M,ud);
    [[-1,-1],[-1,1],[1,-1],[1,1]].forEach(([a,b])=>box(g,.11,sy-.12,.11,a*(L/2-.09),(sy-.12)/2,b*(W/2-.09),lm,ud));
    [-1,1].forEach(q=>box(g,.11,H-sy,.11,q*(L/2-.09),sy+(H-sy)/2,bz,lm,ud));
    box(g,L-.06,.32,.09,0,H-.2,bz,M,ud);box(g,L-.2,.09,.07,0,sy+(H-sy)*.42,bz,M,ud);
  }else if(famOf(n)==="couch"&&styleOf(f,"couch")==="chaise"&&W>4){
    const D=3,z0=ss*(W/2-D/2),cm=fab(mat(tint(f.c,.06),.97)),bs=fab(mat(shade(f.c,.12),.95)),ft=.16,fm=mat("#5a4636",.55),bh=Math.max(.4,H-1.45);
    plush(g,L-.5,.75-ft,D-.08,sl*.25,(ft+.85)/2,z0,bs,ud,.1);                                       // seat base along the back
    plush(g,D-.08,.75-ft,W-D+.04,sl*(L/2-D/2),(ft+.85)/2,-ss*(D/2-.02),bs,ud,.1);                  // chaise base, reaching into the room
    plush(g,L-.04,H-.05-ft,.32,0,(H+ft+.05)/2,ss*(W/2-.16),M,ud,.1);                               // back
    plush(g,.5,1.9-ft,D,-sl*(L/2-.25),(1.94+ft)/2,z0,M,ud,.2);                                      // the one arm
    [[-sl*(L/2-.25),ss*(W/2-.25)],[-sl*(L/2-.25),ss*(W/2-D+.25)],[sl*(L/2-.25),ss*(W/2-.25)],[sl*(L/2-.25),-ss*(W/2-.25)],[sl*(L/2-D+.25),-ss*(W/2-.25)]]
      .forEach(([x,z])=>cyl(g,.06,.045,ft+.06,x,(ft+.06)/2,z,fm,ud));
    const mw=L-.5-D,cn=Math.max(1,Math.round(mw/2.4)),cw=mw/cn;
    for(let k=0;k<cn;k++){const x=-sl*(L/2-.5-cw*(k+.5));plush(g,cw-.05,.42,D-.72,x,1.0,z0-ss*.26,cm,ud,.13,.05,.015);if(H>1.9)plush(g,cw-.05,bh,.34,x,1.2+bh/2,ss*(W/2-.5),cm,ud,.12,.03,.035)}
    box(g,D-.2,.42,W-.72,sl*(L/2-D/2),1.0,-ss*.31,cm,ud,.13,.05,.015);                                     // long chaise cushion
    if(H>1.9)plush(g,D-.2,bh,.34,sl*(L/2-D/2),1.2+bh/2,ss*(W/2-.5),cm,ud,.12,.03,.035);
    if(H>1.9&&f.pl!==0){const pm=pillowMat(f,i);
      [[-sl*(L/2-1.15),.1],[sl*(L/2-.75),-.1]].forEach(([x,rz])=>{const p=plush(g,.9,.85,.2,x,1.58,ss*(W/2-.8),pm,ud,.09,.02,.06);p.rotation.x=ss*.3;p.rotation.z=rz})}
  }else if(famOf(n)==="couch"&&styleOf(f,"couch")==="sectional"&&W>4){
    const D=3,z0=ss*(W/2-D/2),cm=fab(mat(tint(f.c,.06),.97)),bs=fab(mat(shade(f.c,.12),.95));
    plush(g,L-.5,.75,D-.08,-sl*.25,.425,z0,bs,ud,.1);plush(g,L-.04,H-.05,.32,0,(H-.05)/2+.05,ss*(W/2-.16),M,ud,.1);
    plush(g,D-.5,.75,W-D,sl*(L/2-D/2-.25),.425,-ss*D/2,bs,ud,.1);
    plush(g,.5,1.9,D,-sl*(L/2-.25),.97,z0,M,ud,.2);plush(g,.5,1.9,W,sl*(L/2-.25),.97,0,M,ud,.2);
    const iL=L-1,cn=3,cw=(iL-D+.5)/cn;for(let k=0;k<cn;k++){const x=-sl*(L/2-.5-cw*(k+.5));plush(g,cw-.05,.42,D-.72,x,1.0,z0-ss*.26,cm,ud,.13,.05,.015);plush(g,cw-.05,Math.max(.4,H-1.45),.34,x,1.2+Math.max(.4,H-1.45)/2,ss*(W/2-.5),cm,ud)}
    box(g,D-.6,.42,W-.5,sl*(L/2-D/2-.25),1.0,-ss*.1,cm,ud,.13,.05,.015);
  }else if(/couch|sofa|loveseat|chair/.test(n)){
    const arm=/arm|couch|sofa|loveseat/.test(n)?.5:0,iL=arm?L-arm*2+.02:L,cn=iL>4.2?3:iL>2.8?2:1,cw=(iL-.06)/cn,cm=fab(mat(tint(f.c,.06),.97));
    const ft=H>2.2&&W>1.8?.18:0;                                                           // short wooden feet lift the body
    plush(g,iL,.75-ft,W-.08,0,(ft+.05+.8)/2,0,fab(mat(shade(f.c,.12),.95)),ud,.1);
    plush(g,arm?iL:L-.04,H-.05-ft,.32,0,(H+ft+.05)/2,ss*(W/2-.16),M,ud,.1);
    if(ft){const fm=mat("#5a4636",.55);[[-1,-1],[-1,1],[1,-1],[1,1]].forEach(([a,c])=>cyl(g,.06,.045,ft+.06,a*(L/2-.25),(ft+.06)/2,c*(W/2-.25),fm,ud))}
    if(arm&&H>1.9&&f.pl!==0){const pm=pillowMat(f,i);
      (iL>2.6?[-1,1]:[0]).forEach(q=>{const p=plush(g,.9,.85,.2,q*(iL/2-.6),1.58,ss*(W/2-.8),pm,ud,.09,.02,.06);p.rotation.x=ss*.3;p.rotation.z=-q*.1})}   // throw pillows leaning on the back
    for(let k=0;k<cn;k++){const cx0=-iL/2+.03+cw*(k+.5);
      plush(g,cw-.05,.42,W-.72,cx0,1.0,-ss*.26,cm,ud,.13,.05,.015);
      if(H>1.9)plush(g,cw-.05,Math.max(.4,H-1.45),.34,cx0,1.2+Math.max(.4,H-1.45)/2,ss*(W/2-.5),cm,ud,.12,.03,.035)}
    if(arm)[-1,1].forEach(s=>plush(g,arm,1.9-ft,W,s*(L/2-arm/2),(1.94+ft)/2,0,M,ud,.2));
  }else if(famOf(n)==="desk"){
    const st=styleOf(f,"desk"),metal=mat("#2b2d31",.35),lm=mat(shade(f.c,.18),.45),tt=.12,fr=-ss;
    if(st==="standing"){box(g,L,tt,W,0,H-tt/2,0,M,ud);[-1,1].forEach(q=>{box(g,.16,H-tt-.1,.16,q*(L/2-.45),(H-tt)/2,0,metal,ud);box(g,.2,.08,W-.1,q*(L/2-.45),.04,0,metal,ud)});
      box(g,L-.9,.12,.1,0,H-.45,ss*(W/2-.3),metal,ud)}
    else if(st==="lshape"){const dd=2.2;box(g,L,tt,dd,0,H-tt/2,ss*(W/2-dd/2),M,ud);box(g,dd,tt,W-dd,sl*(L/2-dd/2),H-tt/2,-ss*dd/2,M,ud);
      [[-L/2+.15,ss*(W/2-.15)],[-L/2+.15,ss*(W/2-dd+.15)],[sl*(L/2-.15),-ss*(W/2-.15)],[sl*(L/2-dd+.15),-ss*(W/2-.15)],[sl*(L/2-.15),ss*(W/2-.15)]].forEach(([x,z])=>box(g,.12,H-tt,.12,x,(H-tt)/2,z,lm,ud))}
    else{box(g,L,tt,W,0,H-tt/2,0,M,ud);box(g,L-.3,.22,W-.3,0,H-tt-.11,0,lm,ud);            // top + apron
      const legs=st==="drawers"?[[-1,-1],[-1,1]]:[[-1,-1],[-1,1],[1,-1],[1,1]];
      legs.forEach(([a,b])=>{const lg=new THREE.Mesh(new THREE.CylinderGeometry(.06,.035,H-tt,10),lm);lg.position.set(a*sl*(L/2-.15),(H-tt)/2,b*(W/2-.15));lg.castShadow=true;lg.userData=ud;g.add(lg)});
      if(st==="hutch"){const hh=Math.min(2.6,Math.max(1.2,H)),hd=Math.min(1.1,W*.5),hz=ss*(W/2-hd/2),t=.07;
        box(g,L,hh,.06,0,H+hh/2,ss*(W/2-.03),M,ud);[-1,1].forEach(q=>box(g,t,hh,hd,q*(L/2-t/2),H+hh/2,hz,M,ud));
        box(g,L,t,hd,0,H+hh-t/2,hz,M,ud);box(g,L-2*t,.06,hd-.06,0,H+hh*.55,hz-ss*.03,M,ud);box(g,.06,hh*.55,hd-.06,-sl*L*.18,H+hh*.275,hz-ss*.03,M,ud);
        const BK=["#7a8b99","#b5835a","#4d6a5a","#c9b79c","#8c4f4f"];let x=-L/2+t+.08;for(let k=0;k<8&&x<L*.1;k++){const bw=.11+(k%3)*.02,bhh=.55+(k%2)*.12;
          box(g,bw,bhh,hd*.6,x+bw/2,H+hh*.55+.03+bhh/2,hz,mat(BK[k%BK.length],.9),ud);x+=bw+.015}}
      if(st==="drawers"){const pw=Math.min(1.5,L*.35),px=sl*(L/2-pw/2);box(g,pw,H-tt,W-.05,px,(H-tt)/2,0,M,ud);
        for(let r=0;r<3;r++){const dh=(H-tt-.15)/3,y=.08+dh*(r+.5);box(g,pw-.12,dh-.06,.03,px,y,fr*(W/2-.01),mat(tint(f.c,.08),.5),ud,true);box(g,.35,.04,.05,px,y,fr*(W/2+.03),metal,ud,true)}}}
  }else if(famOf(n)==="table"&&f.s==="round"){
    const r=Math.min(L,W)/2,lm=mat(shade(f.c,.18),.45);cyl(g,r,r,.1,0,H-.05,0,M,ud);cyl(g,.12,.16,H-.1,0,(H-.1)/2,0,lm,ud);cyl(g,r*.45,r*.5,.08,0,.04,0,lm,ud);
  }else if(famOf(n)==="table"&&f.s==="glass"){
    const glassM=new THREE.MeshStandardMaterial({color:lin("#cfe3ea"),roughness:.05,metalness:.1,transparent:true,opacity:.35}),metal=mat("#2b2d31",.35);
    box(g,L,.05,W,0,H-.025,0,glassM,ud,true);[[-1,-1],[-1,1],[1,-1],[1,1]].forEach(([a,b])=>box(g,.06,H-.05,.06,a*(L/2-.1),(H-.05)/2,b*(W/2-.1),metal,ud));
    [-1,1].forEach(q=>box(g,L-.2,.05,.05,0,H*.35,q*(W/2-.1),metal,ud));box(g,L-.25,.04,W-.25,0,H*.35,0,glassM,ud,true);
  }else if(/table|desk(?! (lamp|plant))/.test(n)){
    box(g,L,.1,W,0,H-.05,0,M,ud);const lm=mat(shade(f.c,.15),.45),lh=H-.1;
    if(lh>.6&&L>1.2&&W>1.2)box(g,L-.5,.16,W-.5,0,lh-.08,0,lm,ud);                                    // apron under the top
    [[-1,-1],[-1,1],[1,-1],[1,1]].forEach(([a,b])=>cyl(g,.055,.035,lh,a*(L/2-.2),lh/2,b*(W/2-.2),lm,ud));   // tapered legs
    if(/coffee/.test(n)&&L>2.4&&W>1.2){box(g,.85,.1,.6,L*.18,H+.05,0,mat("#46607e",.8),ud,true);
      const bk=box(g,.72,.09,.52,L*.18+.03,H+.145,.02,mat("#d8cfc0",.85),ud,true);bk.rotation.y=.18;
      cyl(g,.26,.16,.14,-L*.22,H+.07,W*.1,mat("#c9b79c",.45),ud)}
  }else if(/fridge/.test(n)){
    const fr=-ss,metal=mat("#b9bec4",.18),zf=fr*(W/2),seam=mat(shade(f.c,.55),.6),split=H*.36;
    M.metalness=.35;M.roughness=.25;
    box(g,L,H-.15,W,0,.15+(H-.15)/2,0,M,ud);box(g,L-.1,.15,W-.2,0,.075,ss*.1,mat("#1e2024",.8),ud,true);
    box(g,L-.04,.04,.03,0,split,zf+fr*.004,seam,ud,true);                       // freezer seam
    box(g,.035,H-split-.05,.03,0,split+(H-split)/2,zf+fr*.004,seam,ud,true);    // french door seam
    [-1,1].forEach(q=>box(g,.07,(H-split)*.55,.1,q*.22,split+(H-split)*.5,zf+fr*.07,metal,ud,true)); // door handles
    box(g,L*.55,.07,.1,0,split-.28,zf+fr*.07,metal,ud,true);                     // drawer handle
    box(g,L*.18,.35,.02,-L*.25,H*.72,zf+fr*.01,mat("#2a2f36",.2),ud,true);       // water/ice panel
  }else if(/toilet/.test(n)){
    box(g,.6,H,W,sl*(L/2-.3),H/2,0,M,ud);cyl(g,W*.42,W*.32,1.4,-sl*.25,.7,0,M,ud);
  }else if(/tub|bath/.test(n)){
    const fr=-ss,rh=Math.max(1,Math.min(H,2)),t=.24,chrome=mat("#c9ced4",.18),inner=mat(tint(f.c,.15),.18);
    box(g,L,.3,W,0,.15,0,M,ud);                                                  // base
    box(g,L,rh,t,0,rh/2,fr*(W/2-t/2),M,ud);box(g,L,rh,t,0,rh/2,ss*(W/2-t/2),M,ud); // long sides
    [-1,1].forEach(q=>box(g,t,rh,W-2*t,q*(L/2-t/2),rh/2,0,M,ud));                 // ends
    box(g,L-2*t,.04,W-2*t,0,.32,0,inner,ud,true);                                // basin floor
    box(g,L+.06,.06,t+.06,0,rh+.03,fr*(W/2-t/2),mat(tint(f.c,.3),.2),ud,true);   // front rim lip
    const fx=sl*(L/2-t-.05);                                                     // faucet end
    const sp=box(g,.35,.09,.12,fx-sl*.12,rh+.35,0,chrome,ud,true);
    [-.35,.35].forEach(z=>{const h=cyl(g,.06,.06,.1,sl*(L/2-.02),rh+.55,z,chrome,ud);h.rotation.z=Math.PI/2});
    const wh=parseFloat(($("wh")||{}).value)||8,rodY=Math.min(6.4,(plan().ch||8)-.3),cut=wh<rodY-.3,sg=new THREE.Group();g.add(sg);   // above the wall cut = faded, like wall art
    {const g=sg;
      cyl(g,.035,.035,rodY-rh-.4,sl*(L/2-.06),rh+.4+(rodY-rh-.4)/2-.3,ss*.2,chrome,ud);                 // shower pipe
      const hd=cyl(g,.2,.12,.12,sl*(L/2-.28),rodY-.4,ss*.2,chrome,ud);hd.rotation.z=sl*1.1;                // shower head
      const rod=cyl(g,.035,.035,L,0,rodY,fr*(W/2-.05),chrome,ud);rod.rotation.z=Math.PI/2;               // curtain rod
      const cw=L*.62,ch=rodY-rh-.3,geo=new THREE.PlaneGeometry(cw,ch,48,1),pa=geo.attributes.position;
      for(let k=0;k<pa.count;k++)pa.setZ(k,Math.sin(pa.getX(k)*9)*.07);geo.computeVertexNormals();
      const ft=baseTex("fabric");KEEP.add(ft);
      const cm=new THREE.MeshStandardMaterial({color:lin("#e4ebef"),map:ft,roughness:.92,side:THREE.DoubleSide});
      const cu=new THREE.Mesh(geo,cm),cx=sl*(L/2-cw/2-.05);cu.position.set(cx,rodY-.12-ch/2,fr*(W/2-.05));cu.castShadow=true;cu.userData=ud;g.add(cu);
      for(let k=0;k<=Math.floor(cw/.45);k++){const ri=new THREE.Mesh(new THREE.TorusGeometry(.07,.015,6,14),chrome);ri.position.set(cx-cw/2+k*.45,rodY-.05,fr*(W/2-.05));ri.rotation.y=Math.PI/2;g.add(ri)}
    }
    if(cut)sg.traverse(o=>{if(o.material){o.material=o.material.clone();o.material.transparent=true;o.material.opacity=.3;o.material.depthWrite=false;o.castShadow=false}});
  }else if(/counter|peninsula|vanity|island/.test(n)){
    const fr=-ss,bh=H-.12,kick=.33,cab=mat(f.c,.6),seamM=mat(shade(f.c,.35),.7),metal=mat("#a9adb3",.25);
    box(g,L,bh-kick,W-.08,0,kick+(bh-kick)/2,ss*.04,cab,ud);
    box(g,L-.06,kick,W-.36,0,kick/2,ss*.18,mat(shade(f.c,.6),.8),ud,true);
    box(g,L+.04,.12,W+.04,0,H-.06,fr*.02,/island/.test(n)?mat("#ece9e3",.22):mat(shade(f.c,.25),.3),ud);   // islands: light stone top over painted cabinets
    const zf=fr*(W/2-.08),nd=Math.max(1,Math.round(L/1.6)),dw=L/nd;
    for(let k=1;k<nd;k++)box(g,.035,bh-kick-.08,.03,-L/2+dw*k,kick+(bh-kick)/2,zf+fr*.006,seamM,ud,true);
    box(g,L-.08,.035,.03,0,bh-.62,zf+fr*.006,seamM,ud,true);
    for(let k=0;k<nd;k++){const x=-L/2+dw*(k+.5);box(g,Math.min(.5,dw*.4),.045,.06,x,bh-.38,zf+fr*.03,metal,ud,true);box(g,.045,.35,.06,x+dw*.32*(k%2?-1:1),bh-.95,zf+fr*.03,metal,ud,true)}
    if(/sink|vanity/.test(n)){const bw=Math.min(2.2,L*.42),bd=Math.min(1.4,W*.6),sx=/vanity/.test(n)?0:L*.12;
      box(g,bw,.03,bd,sx,H+.003,fr*.05,mat("#c4c8cd",.18),ud,true);box(g,bw-.16,.02,bd-.16,sx,H+.012,fr*.05,mat("#7d8187",.3),ud,true);
      cyl(g,.04,.04,.55,sx,H+.27,ss*(bd/2+.03),metal,ud);box(g,.06,.06,.45,sx,H+.52,ss*(bd/2-.15),metal,ud)}
    if(/stove/.test(n)){const sx=0,dk=mat("#1e1f22",.4);box(g,Math.min(2.5,L*.8),.02,W-.3,sx,H+.005,fr*.04,dk,ud,true);
      [[-.5,-.35],[.5,-.35],[-.5,.4],[.5,.4]].forEach(([a,b])=>{const r=new THREE.Mesh(new THREE.TorusGeometry(.22,.025,6,24),metal);r.rotation.x=Math.PI/2;r.position.set(sx+a,H+.03,fr*.04+b);r.userData=ud;g.add(r)});
      box(g,Math.min(2.5,L*.8)-.1,bh-kick-.7,.04,sx,kick+(bh-kick-.7)/2+.08,zf+fr*.02,dk,ud,true)}
  }else if(/plant/.test(n)){
    const st=f.s?styleOf(f,"plant"):(H>3.4?"fiddle":H<1.2?"succulent":"monstera"),lf=mat(f.c,.75),lf2=mat(shade(f.c,.25),.75);lf.side=lf2.side=THREE.DoubleSide;
    const pr=Math.min(W*.32,st==="succulent"?.3:.75),ph=st==="succulent"?Math.min(.35,H*.5):Math.min(1.3,H*.3);
    cyl(g,pr,pr*.78,ph,0,ph/2,0,mat("#d8cfc2",.75),ud);cyl(g,pr*.9,pr*.9,.02,0,ph+.001,0,mat("#4a3a2c",1),ud);
    let sd=(i+3)*48271;const rnd=()=>{sd=(sd*16807)%2147483647;return sd/2147483647};
    const leaf=(x,y,z,sx,sy,ry,rx,m)=>{const me=new THREE.Mesh(new THREE.SphereGeometry(.5,12,8),m);me.scale.set(sx,sy,sx*.18);me.position.set(x,y,z);me.rotation.set(rx,ry,0);me.castShadow=true;me.userData=ud;g.add(me)};
    if(st==="fiddle"){cyl(g,.05,.07,H-ph,0,ph+(H-ph)/2,0,mat("#6b5340",.9),ud);
      for(let k=0;k<16;k++){const t=.25+.75*k/15,a=k*2.4,r=.25+.35*rnd();leaf(Math.cos(a)*r,ph+(H-ph)*t,Math.sin(a)*r,.55,.75,a,.5,k%3?lf:lf2)}}
    else if(st==="snake"){for(let k=0;k<9;k++){const a=k*.7,r=.12*rnd(),h=(H-ph)*(.6+.4*rnd()),bl=new THREE.Mesh(new THREE.ConeGeometry(.11,h,4),k%2?lf:lf2);
      bl.scale.z=.35;bl.position.set(Math.cos(a)*r,ph+h/2,Math.sin(a)*r);bl.rotation.set((rnd()-.5)*.25,a,(rnd()-.5)*.25);bl.castShadow=true;bl.userData=ud;g.add(bl)}}
    else if(st==="succulent"){for(let k=0;k<12;k++){const a=k*2.4,r=k<4?.05:.15,bl=new THREE.Mesh(new THREE.ConeGeometry(.07,.3,5),lf);
      bl.position.set(Math.cos(a)*r,ph+.1,Math.sin(a)*r);bl.rotation.set(Math.sin(a)*(k<4?.3:1.1),0,-Math.cos(a)*(k<4?.3:1.1));bl.userData=ud;g.add(bl)}}
    else{for(let k=0;k<11;k++){const a=k*2.4,t=k/10,y=ph+(H-ph)*(.3+.55*rnd()),r=(W*.25)*(.4+t*.6);
      cyl(g,.02,.02,y-ph,Math.cos(a)*r*.4,ph+(y-ph)/2,Math.sin(a)*r*.4,mat("#4f6b3c",.9),ud);
      leaf(Math.cos(a)*r,y,Math.sin(a)*r,Math.min(1.1,W*.4),Math.min(.9,W*.33),a+1.57,1.1,k%3?lf:lf2)}}
  }else if(/piano/.test(n)){
    const bh=.42,by=H-.55,legH=by-bh/2;
    [-1,1].forEach(q=>box(g,.13,legH,W*.78,q*(L/2-.2),legH/2,ss*W*.08,M,ud));
    box(g,L-.5,legH*.55,.06,0,legH*.5,ss*W*.36,M,ud);
    box(g,L*.18,.05,.5,0,.03,-ss*W*.05,mat(shade(f.c,.3),.4),ud);
    box(g,L,bh,W*.9,0,by,ss*W*.05,M,ud);
    const km=new THREE.MeshStandardMaterial({map:keysTex(),roughness:.35}),keys=new THREE.Mesh(new THREE.BoxGeometry(L-.42,.04,W*.42),km);
    keys.position.set(0,by+bh/2+.02,-ss*W*.2);if(ss>0)keys.rotation.y=Math.PI;keys.castShadow=keys.receiveShadow=true;keys.userData=ud;g.add(keys);
    box(g,L-.42,.06,.08,0,by+bh/2+.03,-ss*(W*.41+.04),M,ud);
    const rest=box(g,L*.48,.55,.04,0,by+bh/2+.3,ss*W*.22,M,ud);rest.rotation.x=ss*.18;
  }else if(/\btv\b/.test(n)&&!/stand/.test(n)){
    /* just a tv, on the floor, leaning on the wall. the classic first apartment. */
    const tw=Math.min(L*.85,4.6),th=tw*.58,y0=.28,z=0,fr=-ss,bez=mat("#111114",.35),feet=mat("#2a2b30",.3);
    box(g,tw,th,.12,0,y0+th/2,z,bez,ud);                                                         // thin body
    const scr=new THREE.MeshStandardMaterial({color:lin(f.on?"#6fa8e8":"#141b26"),roughness:.12,metalness:.3,emissive:lin(f.on?"#7fb6f2":"#1c2a3d"),emissiveIntensity:f.on?1.1:.35});
    box(g,tw-.12,th-.12,.01,0,y0+th/2,fr*.065,scr,ud,true);                                      // glossy screen, faint blue glow
    const glare=new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.07,depthWrite:false});
    const gl=new THREE.Mesh(new THREE.PlaneGeometry(tw*.35,th*.9),glare);gl.position.set(-tw*.18,y0+th/2,fr*.072);gl.rotation.set(0,fr<0?Math.PI:0,.35);gl.userData=ud;g.add(gl);  // light streak
    box(g,.06,.03,.01,tw/2-.25,y0+.035,fr*.066,new THREE.MeshBasicMaterial({color:0xff4a3a}),ud,true);   // standby light
    [-1,1].forEach(q=>{const x=q*(tw/2-.45);[-1,1].forEach(d=>{const leg=box(g,.06,.36,.06,x,.15,d*.17,feet,ud);leg.rotation.x=-d*.75})});  // little splayed feet
  }else if(/tv/.test(n)){
    if(f.s==="cabinet"){const fr=-ss,legH=.35,knob=mat("#c9a66b",.3);box(g,L,H-legH,W,0,legH+(H-legH)/2,0,M,ud);
      [[-1,-1],[-1,1],[1,-1],[1,1]].forEach(([a,c])=>box(g,.1,legH,.1,a*(L/2-.15),legH/2,c*(W/2-.15),mat(shade(f.c,.3),.5),ud));
      const nd=L>4?4:2,dw=(L-.1)/nd;for(let k=0;k<nd;k++){const x=-L/2+.05+dw*(k+.5);box(g,dw-.05,H-legH-.12,.04,x,legH+(H-legH)/2,fr*(W/2+.01),mat(tint(f.c,.06),.5),ud,true);
        const kb=new THREE.Mesh(new THREE.SphereGeometry(.045,8,6),knob);kb.position.set(x+(k%2?-1:1)*(dw/2-.15),legH+(H-legH)/2,fr*(W/2+.06));kb.userData=ud;g.add(kb)}}
    else{box(g,L,H,W,0,H/2,0,M,ud);box(g,L-.3,.06,W-.1,0,H*.45,-ss*.05,mat(shade(f.c,.35),.6),ud,true)}box(g,L*.85,2.4,.15,0,H+1.25,ss*(W/2-.3),mat("#0d0d0f",.2),ud);
  }else if(/shelf|book/.test(n)&&f.s==="cube"){
    const t=.07,cols=Math.max(1,Math.round(L/1.15)),rows=Math.max(1,Math.round(H/1.15)),cw=(L-t)/cols,rh=(H-t)/rows;
    box(g,L,H,t,0,H/2,ss*(W/2-t/2),M,ud);
    for(let c=0;c<=cols;c++)box(g,t,H,W,-L/2+t/2+c*cw,H/2,0,M,ud);for(let r=0;r<=rows;r++)box(g,L,t,W,0,t/2+r*rh,0,M,ud);
    const BIN=["#c9b79c","#7a8b99","#d8cfc0","#8c6f5a"];let sd=(i+5)*7919;const rnd=()=>{sd=(sd*16807)%2147483647;return sd/2147483647};
    for(let c=0;c<cols;c++)for(let r=0;r<rows;r++){if(rnd()<.45)box(g,cw-t-.1,rh-t-.12,W-.18,-L/2+t+c*cw+(cw-t)/2,t+r*rh+(rh-t-.12)/2,-ss*.04,mat(BIN[Math.floor(rnd()*4)],.95),ud)}
  }else if(/shelf|book/.test(n)&&f.s==="ladder"){
    const rail=mat(shade(f.c,.1),.5),n2=Math.max(3,Math.round(H/1.25));
    [-1,1].forEach(q=>{box(g,.1,H,.1,q*(L/2-.05),H/2,ss*(W/2-.05),rail,ud);box(g,.08,.08,W,q*(L/2-.05),.04,0,rail,ud)});   // back posts + floor feet
    for(let k=0;k<n2;k++){const y=.35+k*(H-.5)/(n2-1),dep=Math.max(.45,W*(1-k/n2*.7));
      box(g,L-.2,.06,dep,0,y,ss*(W/2-dep/2),M,ud);box(g,.06,.06,dep,-(L/2-.1),y-.08,ss*(W/2-dep/2),rail,ud,true);box(g,.06,.06,dep,L/2-.1,y-.08,ss*(W/2-dep/2),rail,ud,true)}
  }else if(/shelf|book/.test(n)){
    const t=.07,n=Math.max(1,Math.round(H/1.3)),bz=ss*(W/2-t/2);
    box(g,L,H,t,0,H/2,bz,M,ud);[-1,1].forEach(q=>box(g,t,H,W,q*(L/2-t/2),H/2,0,M,ud));
    box(g,L-2*t,t,W-t,0,H-t/2,-ss*t/2,M,ud);box(g,L-2*t,t*1.6,W-t,0,t*.8,-ss*t/2,M,ud);
    const BK=["#7a8b99","#b5835a","#4d6a5a","#c9b79c","#8c4f4f","#3e4a5c","#d8cfc0"],cell=(H-t*2.6)/n;let sd=(i+1)*7919;const rnd=()=>{sd=(sd*16807)%2147483647;return sd/2147483647};
    for(let k=0;k<n;k++){const y0=t*1.6+k*cell;if(k>0)box(g,L-2*t,t*.8,W-t,0,y0,-ss*t/2,M,ud);
      let x=-L/2+t+.08;const xe=L/2-t-.1-(L-2*t)*.25*rnd();
      while(x<xe){const bw=[.1,.12,.14][Math.floor(rnd()*3)],bh=Math.min(cell-.12,[.7,.8,.9][Math.floor(rnd()*3)]*Math.min(1.05,cell));
        if(x+bw>xe)break;box(g,bw,bh,W*.62,x+bw/2,y0+t*.4+bh/2,ss*(W/2-t-W*.31),mat(BK[Math.floor(rnd()*BK.length)],.9),ud);x+=bw+.012}}
  }else{
    if(/dresser|nightstand|chest|sideboard/.test(n)){
      const st=/nightstand/.test(n)?"night":/sideboard/.test(n)&&!f.s?"low":styleOf(f,"dresser"),fr=-ss,legH=.3,knob=mat("#c9a66b",.3);
      /* body stops just under the top board's surface. both used to end at exactly H, and two surfaces in one spot flicker */
      box(g,L,H-legH-.06,W,0,legH+(H-legH-.06)/2,0,M,ud);box(g,L+.06,.08,W+.06,0,H-.04,0,mat(shade(f.c,.12),.45),ud);
      [[-1,-1],[-1,1],[1,-1],[1,1]].forEach(([a,c])=>box(g,.12,legH,.12,a*(L/2-.12),legH/2,c*(W/2-.12),mat(shade(f.c,.3),.5),ud));
      const rows=st==="tall"?5:st==="low"?2:st==="night"?2:3,cols=st==="tall"||st==="night"?1:st==="low"?3:2,gap=.06,fh=(H-legH-.16-gap)/rows,fw=(L-.12-gap)/cols;
      for(let r=0;r<rows;r++)for(let c=0;c<cols;c++){const x=-L/2+.06+gap/2+fw*(c+.5),y=legH+.04+gap/2+fh*(r+.5);
        box(g,fw-gap,fh-gap,.04,x,y,fr*(W/2+.01),mat(tint(f.c,.06),.5),ud,true);
        const kb=new THREE.Mesh(new THREE.SphereGeometry(.05,10,8),knob);kb.position.set(x,y,fr*(W/2+.07));kb.userData=ud;g.add(kb)}
    }else box(g,L,H,W,0,H/2,0,M,ud);
  }
  if(f.th&&famOf(n)==="couch")couchThrow(g,f,L,W,sl,ss,ud,W>4&&/chaise|sectional/.test(styleOf(f,"couch")));
  if(rot)g.rotation.y=Math.PI/2;
  return g;
}

