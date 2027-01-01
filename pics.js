/* ---------- add panel pictures ----------
   each piece in the add panel shows its real 3d model, not a drawing. the pictures are made here in the browser from the same
   code that builds the room, one per frame and only for the tiles you scroll to, so opening the panel stays quick.
   they live in memory, nothing is saved or downloaded. until one is ready (or if it fails) the line drawing stays. */
const PICW=180,PICH=132,PICX=2;   // size on the tile, and how much bigger it's drawn for smooth edges
let picRT=null,picSc=null,picCam=null,picBusy=false;const picQ=new Set();
function picModel(key){
  const k=+key.slice(1);
  if(key[0]==="c")return piece({...clone(CATALOG[k]),x:0,y:0,b:"N"},0);
  const t=ART_CAT[k],keep=artGroup,g=artGroup=new THREE.Group();   // wall pieces draw themselves into the wall group, so lend them an empty one
  try{drawArt({n:t.n,t:t.t,w:t.w,h:t.h,y:4,o:"h",k:0,c:0,side:1,frame:"black",v:6+k},0,99)}finally{artGroup=keep}
  return g}
function picShoot(key){
  if(!picRT){picRT=new THREE.WebGLRenderTarget(PICW*PICX,PICH*PICX);picRT.texture.encoding=THREE.sRGBEncoding;picSc=new THREE.Scene();picCam=new THREE.PerspectiveCamera(22,PICW/PICH,.1,400);
    const a=new THREE.DirectionalLight(0xfff6e8,.85),b=new THREE.DirectionalLight(0xeef2ff,.3);a.position.set(3,7,6);b.position.set(-6,3,2);picSc.add(new THREE.HemisphereLight(0xffffff,0xc4beb4,.85),a,b)}
  const g=picModel(key);picSc.add(g);
  try{
    g.updateMatrixWorld(true);const bx=new THREE.Box3().setFromObject(g),c=bx.getCenter(new THREE.Vector3()),s=bx.getSize(new THREE.Vector3());
    /* from the front and a bit above. flat things (rugs, trays) from higher up, wall pieces almost straight on */
    const flat=s.y<Math.max(s.x,s.z)*.12,d=(key[0]==="a"?new THREE.Vector3(.35,.12,1):flat?new THREE.Vector3(.5,1.25,1):new THREE.Vector3(.72,.62,1.15)).normalize();
    picCam.position.copy(c).add(d);picCam.lookAt(c);picCam.updateMatrixWorld();
    const q=new THREE.Vector3(),inv=picCam.matrixWorldInverse.copy(picCam.matrixWorld).invert(),tv=Math.tan(11*Math.PI/180)*.9,th=tv*PICW/PICH;let D=1;
    for(const x of[bx.min.x,bx.max.x])for(const y of[bx.min.y,bx.max.y])for(const z of[bx.min.z,bx.max.z]){q.set(x,y,z).applyMatrix4(inv);const near=q.z+1;D=Math.max(D,near+Math.abs(q.x)/th,near+Math.abs(q.y)/tv)}
    picCam.position.copy(c).addScaledVector(d,D);
    const W=PICW*PICX,H=PICH*PICX,px=new Uint8Array(W*H*4);
    renderer.setRenderTarget(picRT);renderer.clear();renderer.render(picSc,picCam);renderer.readRenderTargetPixels(picRT,0,0,W,H,px);
    const big=document.createElement("canvas"),out=document.createElement("canvas");big.width=W;big.height=H;out.width=PICW;out.height=PICH;
    const im=new ImageData(W,H);for(let y=0;y<H;y++)im.data.set(px.subarray((H-1-y)*W*4,(H-y)*W*4),y*W*4);   // the graphics chip counts rows from the bottom
    big.getContext("2d").putImageData(im,0,0);const o=out.getContext("2d");o.imageSmoothingQuality="high";o.drawImage(big,0,0,PICW,PICH);
    return out.toDataURL("image/png")
  }finally{renderer.setRenderTarget(null);picSc.remove(g);toss(g)}}
const picKeyOf=t=>t.dataset.c!==undefined?"c"+t.dataset.c:t.dataset.art!==undefined?"a"+t.dataset.art:"";
function picNext(){
  if($("add").hidden||!picQ.size){picBusy=false;return}
  const key=picQ.values().next().value;picQ.delete(key);
  if(!PICS.has(key)){try{PICS.set(key,picShoot(key))}catch(e){PICS.set(key,"")}}
  if(PICS.get(key))document.querySelectorAll(`#items [data-${key[0]==="c"?"c":"art"}="${key.slice(1)}"] .pic`).forEach(p=>{if(!p.querySelector("img"))p.innerHTML=picOf(key)});else PICS.delete(key),picBad.add(key);
  requestAnimationFrame(picNext)}
const picBad=new Set();
const picSee=new IntersectionObserver(l=>{l.forEach(e=>{const k=picKeyOf(e.target);if(!k)return;if(e.isIntersecting&&!PICS.has(k)&&!picBad.has(k))picQ.add(k);else if(!e.isIntersecting)picQ.delete(k)});
  if(!picBusy&&picQ.size&&!$("add").hidden){picBusy=true;requestAnimationFrame(picNext)}},{root:$("items"),rootMargin:"160px 0px"});
const picWatch=()=>{picSee.disconnect();document.querySelectorAll("#items .it:not(.st)").forEach(t=>picSee.observe(t))};
new MutationObserver(picWatch).observe($("items"),{childList:true});picWatch();
