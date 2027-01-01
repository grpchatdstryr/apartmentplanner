/* fingers on the 3d view: two fingers zoom and slide right where they are, a double tap flies into a room.
   picking a piece up by holding it starts here too, the drag itself is the normal one in main.js.
   loads after main.js and uses its globals (cam, ctl, ray, aim, frame, fitDist, sel, ...) */

/* ---------- two fingers ---------- */
/* the floor under your fingers stays under your fingers. near the horizon there's no floor to hold on to, so null */
function floorPt(x,y){aim({clientX:x,clientY:y});if(ray.ray.direction.y>-.12)return null;
  const p=ray.ray.intersectPlane(floorPlane,new THREE.Vector3());return p&&p.distanceTo(cam.position)<400?p:null}
function twoStep(x0,y0,x1,y1,s){
  cam.updateMatrixWorld();const T=ctl.target,A=floorPt(x0,y0),R=cam.position.distanceTo(T),at=A||T.clone(),tx=T.x,tz=T.z;
  s=Math.min(ctl.maxDistance,Math.max(ctl.minDistance,R*s))/R;
  cam.position.sub(at).multiplyScalar(s).add(at);T.sub(at).multiplyScalar(s).add(at);cam.updateMatrixWorld();
  const B=A&&floorPt(x1,y1),d=new THREE.Vector3();
  if(B)d.subVectors(A,B);
  else{const k=2*R*s*Math.tan(cam.fov*Math.PI/360)/cv.clientHeight,r=new THREE.Vector3().setFromMatrixColumn(cam.matrixWorld,0),f=new THREE.Vector3().crossVectors(UP,r);
    d.addScaledVector(r,(x0-x1)*k).addScaledVector(f,(y1-y0)*k)}
  d.y=0;d.clampLength(0,R);T.add(d);cam.position.add(d);
  /* the place can't slide off the screen. already further out (a card moved the view)? then only no further */
  const b=bounds(),lim=(v,was,half)=>{const m=Math.max(half,Math.abs(was));return Math.min(m,Math.max(-m,v))},
    nx=lim(T.x,tx,(b.x1-b.x0)/2+3),nz=lim(T.z,tz,(b.y1-b.y0)/2+3);
  cam.position.x+=nx-T.x;cam.position.z+=nz-T.z;T.x=nx;T.z=nz;req()}
let two=null,coast=0;
const twoAt=e=>{const[a,b]=e.touches;return{x:(a.clientX+b.clientX)/2,y:(a.clientY+b.clientY)/2,d:Math.max(20,Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY)),t:performance.now()}};
const twoOk=e=>e.target===cv&&e.touches.length===2&&ctl.enabled&&!WALK&&!PREVIEW;
/* on the box around the canvas and first in line, so the camera library never sees the second finger */
view.addEventListener("touchstart",e=>{coast=0;if(!twoOk(e)){two=null;return}
  e.preventDefault();e.stopPropagation();holdOff();TAP=null;if(tween){tween=null;ctl.enableDamping=true}two=twoAt(e);two.v=null},{capture:true,passive:false});
view.addEventListener("touchmove",e=>{if(!two||!twoOk(e))return;e.preventDefault();e.stopPropagation();
  const n=twoAt(e),o=two,dt=Math.max(1,n.t-o.t),s=o.d/n.d;twoStep(o.x,o.y,n.x,n.y,s);
  const m=(a,b)=>a*.5+b*.5,v=o.v||{x:0,y:0,s:0};n.v={x:m(v.x,(n.x-o.x)/dt),y:m(v.y,(n.y-o.y)/dt),s:m(v.s,Math.log(s)/dt)};two=n},{capture:true,passive:false});
["touchend","touchcancel"].forEach(t=>view.addEventListener(t,()=>{const g=two;two=null;
  if(!g||!g.v||CALM||t==="touchcancel"||performance.now()-g.t>60)return;
  /* let go while moving: it rolls to a stop */
  const id=coast=performance.now();let last=id,{x,y}=g;const v=g.v;
  requestAnimationFrame(function roll(now){if(coast!==id||tween||drag||WALK||!ctl.enabled)return;const dt=Math.min(40,Math.max(0,now-last)),k=Math.exp(-dt/110);last=now;
    twoStep(x,y,x+v.x*dt,y+v.y*dt,Math.exp(v.s*dt));v.x*=k;v.y*=k;v.s*=k;
    if(Math.hypot(v.x,v.y)>.02||Math.abs(v.s)>2e-5)requestAnimationFrame(roll);else coast=0})},{capture:true}));

/* ---------- hold to pick up ---------- */
let holdT=0;
function holdOff(){clearTimeout(holdT);holdT=0}
/* called on every finger down: a piece you didn't pick yet lifts after a third of a second. a swipe before that turns the view */
function holdArm(e){holdOff();if(e.pointerType!=="touch"||WALK||MODE||VIEW||drag)return;
  const hit=pickHit();if(!hit)return;const{k,i}=hit.object.userData;if(!/^(furn|art|open)$/.test(k))return;
  const at={clientX:e.clientX,clientY:e.clientY,pointerId:e.pointerId,pointerType:"touch"};
  holdT=setTimeout(()=>{holdT=0;if(!down||drag||MODE||VIEW||WALK||touchN>1)return;
    if(locked(k,plan()[k][i])){msg("it's locked · tap it, then the lock, to move it");return}
    if(tween){tween=null;ctl.enableDamping=true}
    aim(at);grabAt(at,true);if(!drag)return;drag.held=true;TAP=null;if(k==="furn")moveObj(i);
    try{navigator.vibrate&&navigator.vibrate(12)}catch(_){}},330)}
cv.addEventListener("pointermove",e=>{if(holdT&&down&&Math.hypot(e.clientX-down.x,e.clientY-down.y)>slop(e))holdOff()});
["pointerup","pointercancel"].forEach(t=>addEventListener(t,holdOff,true));

/* ---------- double tap: into a room, and back out ---------- */
let TAP=null;
function tapRoom(x,y){return plan().rooms.findIndex(r=>x>=r.x&&x<=r.x+r.w&&y>=r.y&&y<=r.y+r.d)}
/* true when this was the second tap. the first one remembers the room, since the view may slide under your finger in between */
function tapTwice(e,hit){const now=performance.now(),t=TAP;
  if(t&&now-t.t<330&&Math.hypot(e.clientX-t.x,e.clientY-t.y)<30){TAP=null;dive(t.room);return true}
  const p=hit&&hit.point?{x:hit.point.x+BC.cx,y:hit.point.z+BC.cy}:floorAt(e);TAP={t:now,x:e.clientX,y:e.clientY,room:p?tapRoom(p.x,p.y):-1};return false}
function dive(i){const had=sel;sel=null;GRP.clear();if(had)build();renderCard();
  const top=$("btop").classList.contains("on"),r=plan().rooms[i],T=ctl.target,fS=new THREE.Spherical().setFromVector3(cam.position.clone().sub(T)),lead=r&&plan().rooms.indexOf(leadOf(plan(),r));
  if(!r||(DIVED&&DIVED.i===lead&&DIVED.p===cur&&fS.radius<DIVED.D*1.4)){frame(top);return}
  const L=matesOf(plan(),r),b={x0:Math.min(...L.map(q=>q.x)),x1:Math.max(...L.map(q=>q.x+q.w)),y0:Math.min(...L.map(q=>q.y)),y1:Math.max(...L.map(q=>q.y+q.d))};
  const phi=fS.phi<.2?fS.phi:Math.min(.8,Math.max(.5,fS.phi)),dir=new THREE.Vector3().setFromSpherical(new THREE.Spherical(1,phi,fS.theta)),
    tT=new THREE.Vector3((b.x0+b.x1)/2-BC.cx,FLOOR,(b.y0+b.y1)/2-BC.cy),D=fitDist(dir,tT,7,b);
  DIVED={i:lead,p:cur,D};
  if(CALM){T.copy(tT);cam.position.copy(tT).addScaledVector(dir,D);cam.lookAt(T);tween=null;req();return}
  tween={t0:performance.now(),dur:520,fT:T.clone(),tT,fS,tS:new THREE.Spherical(D,phi,fS.theta),dTh:0};ctl.enableDamping=false;req()}
/* phones: the first tap opens the card, and it can slide in right under your finger. that second tap still counts */
addEventListener("pointerdown",e=>{const t=TAP;if(!t||!e.isPrimary||!e.target.closest||!e.target.closest("#card")||performance.now()-t.t>330||Math.hypot(e.clientX-t.x,e.clientY-t.y)>=30)return;
  e.stopPropagation();e.preventDefault();TAP=null;dive(t.room);
  const eat=c=>{c.stopPropagation();c.preventDefault()};addEventListener("click",eat,{capture:true,once:true});setTimeout(()=>removeEventListener("click",eat,true),500)},true);
