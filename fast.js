/* ---------- speed ----------
   a furnished home is ~700 small parts, and each part was its own draw for the phone. here the parts that never move on
   their own get packed into a few big ones, with the same look. every original part stays in the scene, just not drawn, so
   tapping, dragging, measuring and the selection outline still work on the real pieces.
   packing runs on phones and tablets only. computers draw the scene exactly as before. */

/* old scenes are thrown away after the new one is on screen, not before. the graphics chip keeps its compiled programs that
   way. throwing them out first made it compile all of them again on every single tap (about half a second of work) */
const TRASH=[];
[SELM,SELBAD,...HULLM,...HULLG,GLASSM,POOLM,HALOM,STRIPM,DMAT].forEach(m=>{m.userData.shared=1});   // made once, used by every scene: never thrown away
const toss=g=>{TRASH.push(g)};
function emptyTrash(){while(TRASH.length)TRASH.pop().traverse(o=>{
  if(o.geometry&&!KEEPG.has(o.geometry))o.geometry.dispose();
  const m=o.material;if(m&&!m.userData.shared){if(m.map&&!KEEP.has(m.map))m.map.dispose();m.dispose()}})}

/* color, roughness and metalness ride along in the points, so parts of any color share one material and one draw */
const PACKM=new Map();
function packMat(m){
  const key=[m.map?m.map.uuid:"",m.normalMap?m.normalMap.uuid:"",m.normalMap?m.normalScale.x:"",m.bumpMap?m.bumpMap.uuid:"",m.bumpMap?m.bumpScale:"",m.side,m.emissive.getHex(),m.emissive.getHex()?m.emissiveIntensity:""].join();
  let k=PACKM.get(key);if(k)return k;
  k=m.clone();k.color.setRGB(1,1,1);k.roughness=k.metalness=1;k.vertexColors=true;k.userData={shared:1};
  k.onBeforeCompile=s=>{
    s.vertexShader="attribute vec2 rm;varying vec2 vRm;\n"+s.vertexShader.replace("#include <begin_vertex>","#include <begin_vertex>\nvRm=rm;");
    s.fragmentShader="varying vec2 vRm;\n"+s.fragmentShader.replace("#include <roughnessmap_fragment>","#include <roughnessmap_fragment>\nroughnessFactor*=vRm.x;").replace("#include <metalnessmap_fragment>","#include <metalnessmap_fragment>\nmetalnessFactor*=vRm.y;")};
  k.customProgramCacheKey=()=>"pack";
  PACKM.set(key,k);return k}
/* only plain solid parts. see-through, glowing, picture and odd ones keep their own draw */
const packable=o=>{const m=o.material,g=o.geometry;return !!(o.isMesh&&o.visible&&!o.children.length&&m&&m.type==="MeshStandardMaterial"&&m.visible&&!m.transparent&&m.depthWrite&&m.depthTest&&m.toneMapped
  &&!m.vertexColors&&!m.flatShading&&!m.wireframe&&!m.alphaTest&&!m.alphaMap&&!m.emissiveMap&&!m.roughnessMap&&!m.metalnessMap&&!m.envMap&&!(m.userData&&m.userData.glow!=null)&&(!m.map||KEEP.has(m.map))
  &&m.normalScale.x===m.normalScale.y&&!o.userData.sel&&g&&g.attributes.position&&g.attributes.normal&&!g.attributes.position.isInterleavedBufferAttribute&&g.drawRange.count===Infinity)};
const _pm=new THREE.Matrix4(),_pi=new THREE.Matrix4(),_pn=new THREE.Matrix3();
/* pack these meshes into root. returns the packed meshes; the originals are switched off */
function pack(root,list){
  const sets=new Map(),out=[];root.updateMatrixWorld(true);_pi.copy(root.matrixWorld).invert();
  for(const o of list){if(!packable(o)||o.matrixWorld.determinant()<=0)continue;
    const m=packMat(o.material),k=m.uuid+(o.castShadow?1:0)+(o.receiveShadow?1:0)+"|"+o.renderOrder;let s=sets.get(k);if(!s)sets.set(k,s={m,l:[],nv:0,ni:0});
    const g=o.geometry;s.l.push(o);s.nv+=g.attributes.position.count;s.ni+=g.index?g.index.count:g.attributes.position.count}
  for(const{m,l,nv,ni}of sets.values()){
    const pos=new Float32Array(nv*3),nor=new Float32Array(nv*3),uv=new Float32Array(nv*2),col=new Float32Array(nv*3),rm=new Float32Array(nv*2),ix=nv>65535?new Uint32Array(ni):new Uint16Array(ni);let v=0,q=0;
    for(const o of l){
      const g=o.geometry,P=g.attributes.position.array,N=g.attributes.normal.array,U=g.attributes.uv&&g.attributes.uv.array,n=g.attributes.position.count,c=o.material.color,r=o.material.roughness,mt=o.material.metalness;
      _pm.multiplyMatrices(_pi,o.matrixWorld);const e=_pm.elements,w=_pn.getNormalMatrix(_pm).elements;
      for(let i=0;i<n;i++){const a=i*3,b=(v+i)*3,x=P[a],y=P[a+1],z=P[a+2],s=N[a],t=N[a+1],u=N[a+2];
        pos[b]=e[0]*x+e[4]*y+e[8]*z+e[12];pos[b+1]=e[1]*x+e[5]*y+e[9]*z+e[13];pos[b+2]=e[2]*x+e[6]*y+e[10]*z+e[14];
        const nx=w[0]*s+w[3]*t+w[6]*u,ny=w[1]*s+w[4]*t+w[7]*u,nz=w[2]*s+w[5]*t+w[8]*u,k=1/(Math.sqrt(nx*nx+ny*ny+nz*nz)||1);nor[b]=nx*k;nor[b+1]=ny*k;nor[b+2]=nz*k;
        col[b]=c.r;col[b+1]=c.g;col[b+2]=c.b;const d=(v+i)*2;rm[d]=r;rm[d+1]=mt;if(U){uv[d]=U[i*2];uv[d+1]=U[i*2+1]}}
      if(g.index){const I=g.index.array;for(let i=0;i<I.length;i++)ix[q++]=I[i]+v}else for(let i=0;i<n;i++)ix[q++]=v+i;
      v+=n;o.visible=false;o.packed=true}
    const g=new THREE.BufferGeometry(),A=(k,a,n)=>g.setAttribute(k,new THREE.BufferAttribute(a,n));A("position",pos,3);A("normal",nor,3);A("uv",uv,2);A("color",col,3);A("rm",rm,2);g.setIndex(new THREE.BufferAttribute(ix,1));
    const me=new THREE.Mesh(g,m);me.castShadow=l[0].castShadow;me.receiveShadow=l[0].receiveShadow;me.renderOrder=l[0].renderOrder;me.raycast=()=>{};me.isPack=true;me.matrixAutoUpdate=false;root.add(me);out.push(me)}
  return out}

/* furniture: a piece that didn't change since the last build is reused as it is, not made again.
   the key holds everything its look depends on (not where it stands) */
let PIECES=new Map();
function pieceKey(f,i){const{x,y,a,e,lock,...q}=f,n=String(f.n);return i+(ST.bad&&!ST.on?"!":"")+(f.b||autoB(f))+(/tub|shower/i.test(n)?"|"+$("wh").value+"|"+(plan().ch||8):"")+JSON.stringify(q)}
function fastPiece(f,i,next){
  const k=pieceKey(f,i);let g=PIECES.get(k);
  if(g){g.children.slice().forEach(o=>{if(o.userData.sel){g.remove(o);const t=new THREE.Group();t.add(o);toss(t)}});g.rotation.set(0,g.turn0,0);g.position.set(0,0,0)}   // drop the old selection outline
  else{g=piece(f,i);g.turn0=g.rotation.y;const l=[];g.traverse(o=>{if(o.isMesh)l.push(o)});pack(g,l);l.forEach(o=>{if(o.packed)o.matrixAutoUpdate=false})}
  next.set(k,g);return g}

/* walls, doors and windows: packed again whenever the wall slider moves (small boxes, well under a millisecond) */
let WPACK=[];
function packWalls(){
  WPACK.forEach(m=>{if(m.parent)m.parent.remove(m);m.geometry.dispose()});WPACK=pack(group,WMESH.map(w=>w.me))}

/* too slow while things move? draw fewer dots, and check that it helped. if it didn't (low power mode caps every page at 30
   frames a second), put the dots back. the picture is always full sharp again when it stops */
const TUNE={n:0,buf:[],trial:0,stuck:false};
function tuneSet(v){MOVE_DPR=v;if(lowRes||FULL_DPR>v){lowRes=true;lastMove=performance.now();renderer.setPixelRatio(v);size()}}
function tuneRes(dt){
  if(++TUNE.n<5||dt>250)return;TUNE.buf.push(dt);if(TUNE.buf.length<24)return;
  const med=TUNE.buf.sort((a,b)=>a-b)[12];TUNE.buf=[];
  if(TUNE.trial){if(med>TUNE.trial*.93){TUNE.stuck=true;TUNE.trial=0;tuneSet(Math.min(FULL_DPR,MOVE_DPR/.8));return}TUNE.trial=0}
  if(med<20||TUNE.stuck||MOVE_DPR*.8<.95)return;
  TUNE.trial=med;tuneSet(MOVE_DPR*.8)}
function tuneRest(){if(TUNE.n){TUNE.n=0;TUNE.buf=[]}}

/* a plain depth buffer is most exact when nothing is drawn right in front of the lens: start seeing halfway to the home */
function nearPlane(){
  if(WALK)return;const p=cam.position,b=bounds(),hw=(b.x1-b.x0)/2+2,hd=(b.y1-b.y0)/2+2;
  const d=Math.hypot(Math.max(0,Math.abs(p.x)-hw),Math.max(0,p.y-CH-2),Math.max(0,Math.abs(p.z)-hd)),n=Math.max(1,Math.min(40,d*.5));
  if(Math.abs(n-cam.near)>cam.near*.1){cam.near=n;cam.updateProjectionMatrix()}}

/* the slow spin on the start screen draws forever. nobody touched it for a minute: rest, save the battery. any touch wakes it */
let POKE=performance.now();
["pointerdown","keydown","scroll"].forEach(t=>addEventListener(t,()=>{POKE=performance.now()},{passive:true,capture:true}));
const dozing=()=>TOUCH&&ctl.autoRotate&&performance.now()-POKE>6e4;
