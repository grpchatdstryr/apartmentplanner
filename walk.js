// walk-through view: eye-height camera, drag to look, wasd / click floor to glide, esc to leave.
// loads after main.js and uses its globals (cam, ctl, plan, WALLS, BC, ...). main.js checks WALK in its handlers.
const EYE = 5.4, RAD = .5, SPEED = 4, FAST = 8, WALK_WH = 8.5, LOOK = .0022;
let wk = null; // walk state while walking

const wkDir = () => { const cp = Math.cos(wk.pitch); return new THREE.Vector3(-Math.sin(wk.yaw) * cp, Math.sin(wk.pitch), -Math.cos(wk.yaw) * cp) };

// solid wall pieces in plan feet: walls minus door and opening gaps (windows stay solid)
function wkSolids() {
  const out = [];
  WALLS.forEach(W => {
    const gaps = (plan().open || []).filter(d => d.t !== "window" && d.o === W.o && Math.abs(d.k - W.k) < .3 && d.c >= W.a - .01 && d.c <= W.b + .01)
      .map(d => [d.c - d.w / 2, d.c + d.w / 2]).sort((a, b) => a[0] - b[0]);
    let at = W.a - HT;
    gaps.forEach(([g0, g1]) => { if (g0 > at) out.push({ o: W.o, k: W.k, a: at, b: g0 }); at = Math.max(at, g1) });
    if (W.b + HT > at) out.push({ o: W.o, k: W.k, a: at, b: W.b + HT });
  });
  return out;
}
// can you stand at plan point x,y?
function wkFree(x, y, S = wk.solids) {
  if (!roomAt(x, y)) return false;
  for (const s of S) {
    const al = s.o === "h" ? x : y, pe = s.o === "h" ? y : x;
    if (al > s.a - RAD && al < s.b + RAD && Math.abs(pe - s.k) < HT + RAD) return false;
  }
  for (const f of plan().furn) {
    if (isRug(f) || isTop(f) || isMount(f)) continue;
    let px = x, py = y;
    if (f.a) { const t = -tilt(f), cx = f.x + f.w / 2, cy = f.y + f.d / 2, c = Math.cos(t), s = Math.sin(t); px = cx + (x - cx) * c - (y - cy) * s; py = cy + (x - cx) * s + (y - cy) * c }   // turned piece: check in its own frame
    if (px > f.x - RAD * .7 && px < f.x + f.w + RAD * .7 && py > f.y - RAD * .7 && py < f.y + f.d + RAD * .7) return false;
  }
  return true;
}
// move by dx,dy, sliding along walls. returns true if it moved
function wkMove(dx, dy) {
  const p = wk.p, stuck = !wkFree(p.x, p.y);
  if (stuck || wkFree(p.x + dx, p.y + dy)) { p.x += dx; p.y += dy; return true }
  if (dx && wkFree(p.x + dx, p.y)) { p.x += dx; return true }
  if (dy && wkFree(p.x, p.y + dy)) { p.y += dy; return true }
  return false;
}
// a free spot to start: the room you were looking at, nearest free point to its center
function wkStart() {
  const tx = ctl.target.x + BC.cx, ty = ctl.target.z + BC.cy;
  const rm = roomAt(tx, ty) || plan().rooms.find(r => /living/i.test(r.n)) || plan().rooms.slice().sort((a, b) => b.w * b.d - a.w * a.d)[0];
  if (!rm) return null;
  const cx = rm.x + rm.w / 2, cy = rm.y + rm.d / 2;
  for (let r = 0; r < 12; r += .5) for (let a = 0; a < 16; a++) {
    const x = cx + Math.cos(a / 16 * Math.PI * 2) * r, y = cy + Math.sin(a / 16 * Math.PI * 2) * r;
    if (inRoom(rm, x, y) && wkFree(x, y)) return { x, y };
    if (!r) break;
  }
  return { x: cx, y: cy };
}
function wkPlace() {
  const p = wk.p, pos = new THREE.Vector3(p.x - BC.cx, FLOOR + EYE, p.y - BC.cy);
  cam.position.copy(pos); ctl.target.copy(pos).add(wkDir()); cam.lookAt(ctl.target);
}

// nearest free spot to a clicked point, in the same room
function wkNear(pt) {
  const rm = roomAt(pt.x, pt.y); if (!rm) return null;
  for (let r = 0; r < 5; r += .25) for (let a = 0; a < 24; a++) {
    const x = pt.x + Math.cos(a / 24 * Math.PI * 2) * r, y = pt.y + Math.sin(a / 24 * Math.PI * 2) * r;
    if (inRoom(rm, x, y) && wkFree(x, y)) return { x, y };
    if (!r) break;
  }
  return null;
}
// walk button: a ring follows the cursor on the floor, click where you want to stand
let wpick = null;
function armWalk() {
  if (WALK || wpick) return;
  if (MODE) setMode(MODE); if (pickCancel) pickCancel(); openAdd(false);
  const ring = new THREE.Mesh(new THREE.RingGeometry(.32, .5, 40), new THREE.MeshBasicMaterial({ color: 0x46607e, transparent: true, opacity: .85, depthTest: false, side: THREE.DoubleSide }));
  ring.rotation.x = -Math.PI / 2; ring.renderOrder = 30; ring.visible = false; scene.add(ring);
  wpick = { ring, solids: wkSolids() }; view.className = "place"; $("walkB").classList.add("on");
  pickBar(TOUCH ? "tap the floor where you want to stand" : "click the floor where you want to stand · esc to cancel"); pickCancel = endPick;
}
function endPick() {
  if (!wpick) return;
  scene.remove(wpick.ring); wpick.ring.geometry.dispose(); wpick.ring.material.dispose();
  wpick = null; pickCancel = null; pickBar(null); view.className = "grab"; $("walkB").classList.remove("on"); req();
}
cv.addEventListener("pointermove", e => {
  if (!wpick) return;
  const fp = floorAt(e), r = wpick.ring;
  if (!fp || !roomAt(fp.x, fp.y)) { if (r.visible) { r.visible = false; req() } return }
  r.visible = true; r.position.set(fp.x - BC.cx, FLOOR + .03, fp.y - BC.cy);
  r.material.color.set(wkFree(fp.x, fp.y, wpick.solids) ? 0x46607e : 0xe5484d); req();
});
cv.addEventListener("pointerdown", e => {
  if (!wpick) return;
  e.stopImmediatePropagation(); e.preventDefault();
  if (e.button !== 0) { endPick(); return }
  const fp = floorAt(e);
  if (!fp || !roomAt(fp.x, fp.y)) { msg("click a floor inside the apartment"); return }
  endPick(); enterWalk(fp);
}, true);

// first look: if that way is a wall in your face, turn to the longest open view instead
function wkOpen(p, yaw) {
  const far = w => { let d = .25; while (d < 24 && wkFree(p.x - Math.sin(w) * d, p.y - Math.cos(w) * d)) d += .25; return d };
  // a tall phone screen only shows a narrow slice, so a wall 6 ft away fills it: look at the furniture in this room instead
  if (view.clientHeight > view.clientWidth) {
    const rm = roomAt(p.x, p.y), L = plan().furn.map(f => [f.x + f.w / 2, f.y + f.d / 2]).filter(([x, y]) => roomAt(x, y) === rm && Math.hypot(x - p.x, y - p.y) > 2.5);
    const score = w => Math.min(10, far(w)) / 2 + 3 * L.filter(([x, y]) => { const d = Math.atan2(p.x - x, p.y - y) - w; return Math.abs(Math.atan2(Math.sin(d), Math.cos(d))) < .4 }).length;
    let best = yaw; for (let i = 1; i < 16; i++) { const w = yaw + i * Math.PI / 8; if (score(w) > score(best) + .5) best = w } return best;
  }
  if (far(yaw) >= 6) return yaw;
  let best = yaw, bd = far(yaw);
  for (let i = 1; i < 16; i++) { const w = yaw + i * Math.PI / 8, d = far(w); if (d > bd + .5) { bd = d; best = w } }
  return best;
}

function enterWalk(pt) {
  if (WALK) return;
  if (MODE) setMode(MODE);
  openAdd(false); openHelp(false); $("msg").classList.remove("on");   // walking has its own hint in the same spot
  const back = { wh: SUN ? SUN.wh : $("wh").value, fov: cam.fov, near: cam.near };
  WALK = true; sel = null; renderCard(); tween = null;
  $("wh").value = Math.max(plan().ch || WALK_WH, +back.wh); build();
  wk = { back, solids: wkSolids(), keys: new Set(), yaw: 0, pitch: -.08, glide: null, t: performance.now(), fly: null, look: null, vx: 0, vy: 0 };
  const s = (pt && wkNear(pt)) || wkStart(); if (!s) { WALK = false; wk = null; $("wh").value = SUN ? CH : back.wh; build(); return }
  wk.p = s;
  // face the middle of the apartment (or the long way of the room)
  const b = bounds(), mx = (b.x0 + b.x1) / 2 - s.x, my = (b.y0 + b.y1) / 2 - s.y;
  const fx = ctl.target.x - cam.position.x, fz = ctl.target.z - cam.position.z;
  wk.yaw = pt && Math.hypot(fx, fz) > .005 ? Math.atan2(-fx, -fz) : Math.hypot(mx, my) > 1 ? Math.atan2(-mx, -my) : 0; wk.yaw = wkOpen(s, wk.yaw); wk.tyaw = wk.yaw; wk.tpitch = wk.pitch;
  const toP = new THREE.Vector3(s.x - BC.cx, FLOOR + EYE, s.y - BC.cy);
  wk.fly = { t0: performance.now(), fP: cam.position.clone(), fT: ctl.target.clone(), tP: toP, tT: toP.clone().add(wkDir()), fFov: cam.fov };
  ctl.enabled = false; ctl.autoRotate = false; cam.near = .1; cam.updateProjectionMatrix();
  document.body.classList.add("walking"); $("walkB").classList.add("on"); $("b3d").classList.remove("on"); $("btop").classList.remove("on"); $("walkbar").hidden = false; view.className = "grab";
  setHover(null); req();
  try { cv.focus({ preventScroll: true }) } catch (_) { }
}
function exitWalk() {
  if (!WALK) return;
  const b = wk.back; WALK = false; wk = null;
  if (MODE) setMode(MODE);
  if (SUN) { SUN.wh = b.wh; b.wh = CH }                                  // time of day still on: keep full walls, restore the old height when it closes
  document.body.classList.remove("walking"); $("walkB").classList.remove("on"); openAdd(false); $("walkbar").hidden = true; view.className = "grab";
  cam.fov = b.fov; cam.near = b.near; cam.updateProjectionMatrix();
  $("wh").value = b.wh; ctl.enabled = true; build(); frame(false);
}

// runs every frame from main.js loop while walking. returns true when the camera moved
function stepWalk() {
  const now = performance.now(), dt = Math.min(.1, (now - wk.t) / 1000); wk.t = now;
  if (wk.fly) {
    const f = wk.fly, k = Math.min(1, (now - f.t0) / 900), e = easeIO(k);
    cam.position.lerpVectors(f.fP, f.tP, e); ctl.target.lerpVectors(f.fT, f.tT, e);
    cam.fov = f.fFov + (70 - f.fFov) * e; cam.updateProjectionMatrix(); cam.lookAt(ctl.target);
    if (k >= 1) wk.fly = null;
    return true;
  }
  // look eases toward where you dragged
  const lk = 1 - Math.exp(-dt * 10), dyaw = wk.tyaw - wk.yaw, dp = wk.tpitch - wk.pitch;
  const turned = Math.abs(dyaw) > 1e-4 || Math.abs(dp) > 1e-4;
  if (turned) { wk.yaw += dyaw * lk; wk.pitch += dp * lk } else { wk.yaw = wk.tyaw; wk.pitch = wk.tpitch }
  const K = wk.keys, fw = (K.has("w") || K.has("arrowup") ? 1 : 0) - (K.has("s") || K.has("arrowdown") ? 1 : 0),
    st = (K.has("d") || K.has("arrowright") ? 1 : 0) - (K.has("a") || K.has("arrowleft") ? 1 : 0);
  let tx = 0, ty = 0;
  if (fw || st) {
    wk.glide = null;
    const sp = K.has("shift") ? FAST : SPEED, n = Math.hypot(fw, st), sy = Math.sin(wk.yaw), cy = Math.cos(wk.yaw);
    // forward = (-sin yaw, -cos yaw), right = (cos yaw, -sin yaw) in plan x,y
    tx = (-sy * fw + cy * st) / n * sp; ty = (-cy * fw - sy * st) / n * sp;
  } else if (wk.glide) {
    const g = wk.glide, dx = g.x - wk.p.x, dy = g.y - wk.p.y, d = Math.hypot(dx, dy);
    if (d < .04) wk.glide = null;
    else { const sp = Math.min(SPEED * 1.2, d * 1.8); tx = dx / d * sp; ty = dy / d * sp }
  }
  // ease the real velocity toward the wanted one: gentle start and stop
  const ak = 1 - Math.exp(-dt * ((tx || ty) ? 6 : 9));
  wk.vx += (tx - wk.vx) * ak; wk.vy += (ty - wk.vy) * ak;
  let moved = false;
  if (Math.hypot(wk.vx, wk.vy) > .01) {
    moved = wkMove(wk.vx * dt, wk.vy * dt);
    if (!moved) { wk.vx = wk.vy = 0; if (wk.glide) { wk.glide = null; msg("can't walk through there") } }
  } else { wk.vx = wk.vy = 0 }
  if (moved || turned) { wkPlace(); return true }
  return false;
}

// look by dragging, click the floor to glide there
cv.addEventListener("pointerdown", e => {
  if (!WALK || e.button !== 0 || drag || !e.isPrimary) return;
  wk.look = { x: e.clientX, y: e.clientY, sx: e.clientX, sy: e.clientY, moved: false };
  try { cv.setPointerCapture(e.pointerId) } catch (_) { }
});
cv.addEventListener("pointermove", e => {
  if (WALK && MODE && !wk.look && e.isPrimary) { modeMove(e); return }   // measuring while walking: preview the next point
  if (!WALK || !wk.look || !e.isPrimary) return;
  const L = wk.look;
  if (!L.moved && Math.hypot(e.clientX - L.sx, e.clientY - L.sy) < slop(e)) return;
  if (!L.moved) { L.moved = true; view.className = "drag" }
  wk.tyaw += (e.clientX - L.x) * LOOK; wk.tpitch = Math.max(-1.2, Math.min(1.2, wk.tpitch + (e.clientY - L.y) * LOOK));
  L.x = e.clientX; L.y = e.clientY; req();
});
cv.addEventListener("pointerup", e => {
  if (!WALK || !wk.look || !e.isPrimary) return;
  const L = wk.look; wk.look = null; view.className = "grab";
  if (L.moved || wk.fly) return;
  if (MODE) { modeClick(e); return }   // measuring while walking: a click places a tape point, it never walks or picks
  aim(e); const hit = pickHit();
  if (hit && hit.object.userData.k !== "rooms") { sel = { k: hit.object.userData.k, i: hit.object.userData.i }; build(); renderCard(); return }
  if (sel) { sel = null; build(); renderCard(); if (e.pointerType === "touch") return }
  // mouse: walking to a spot takes a double-click, so a stray click never moves you. touch: one tap (no keys to walk with)
  if (e.pointerType !== "touch") {
    const now = performance.now(), lc = wk.lastClick; wk.lastClick = { t: now, x: e.clientX, y: e.clientY };
    if (!lc || now - lc.t > 450 || Math.hypot(e.clientX - lc.x, e.clientY - lc.y) > 14) return;
    wk.lastClick = null;
  }
  if (!hit) return; // a wall, a lamp, glass… only real floor walks you
  const fp = { x: hit.point.x + BC.cx, y: hit.point.z + BC.cy };
  if (!roomAt(fp.x, fp.y)) return;
  wk.glide = { x: fp.x, y: fp.y }; req();
});
cv.addEventListener("wheel", e => { if (WALK) { e.preventDefault(); e.stopImmediatePropagation() } }, { capture: true, passive: false });

document.addEventListener("keydown", e => {
  if (/INPUT|SELECT|TEXTAREA/.test(e.target.tagName) || PREVIEW) return;
  const k = e.key.toLowerCase();
  if (!WALK) {
    if (k === "k" && !e.ctrlKey && !e.metaKey && !e.altKey && $("help").hidden) { e.preventDefault(); if (wpick) { endPick(); enterWalk() } else armWalk() }
    return;
  }
  if (k === "escape" && !$("help").hidden) { openHelp(false); return }
  if (k === "escape" && !$("add").hidden) { openAdd(false); return }
  if (k === "escape" && !$("tmenu").hidden) { tmClose(); return }
  if (k === "escape" && MODE) { setMode(MODE); return }                  // esc leaves the tape first, then the walk
  if (k === "escape" && sel) { sel = null; build(); renderCard(); return }
  if (k === "escape" || k === "k") { e.preventDefault(); exitWalk(); return }
  if (k === "m" && !e.ctrlKey && !e.metaKey && !e.altKey) { e.preventDefault(); setMode("measure"); return }   // tape works while walking
  if (sel && k.startsWith("arrow")) { wk.keys.clear(); return } // arrows nudge the selected item (main.js)
  if (e.ctrlKey || e.metaKey || e.altKey) return;   // cmd+s, cmd+d: the browser's. the mac never says when that letter is let go, so you'd keep walking
  if (/^(w|a|s|d|shift|arrow(up|down|left|right))$/.test(k)) { e.preventDefault(); wk.keys.add(k); req() }
});
document.addEventListener("keyup", e => { if (WALK) wk.keys.delete(e.key.toLowerCase()) });
window.addEventListener("blur", () => { if (WALK) wk.keys.clear() });

$("walkB").onclick = () => { if (performance.now() - wdropT < 400) return; WALK ? exitWalk() : wpick ? endPick() : armWalk() };

// drag the walk button onto the floor, like the little person in google maps
let wdrag = null, wdropT = 0;
const overFloor = e => { const r = cv.getBoundingClientRect(); if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) return null; const fp = floorAt(e); return fp && roomAt(fp.x, fp.y) ? fp : null };
$("walkB").addEventListener("pointerdown", e => { if (!WALK && e.button === 0) wdrag = { x: e.clientX, y: e.clientY, on: false } });
window.addEventListener("pointermove", e => {
  if (!wdrag) return;
  if (!wdrag.on) {
    if (Math.hypot(e.clientX - wdrag.x, e.clientY - wdrag.y) < (e.pointerType === "touch" ? 12 : 6)) return;
    if (e.pointerType === "touch" && Math.abs(e.clientX - wdrag.x) > Math.abs(e.clientY - wdrag.y)) { wdrag = null; return }   // sideways = swiping the toolbar
    wdrag.on = true; if (!wpick) armWalk(); pickBar("drop the person on the floor where you want to stand");
    const g = document.createElement("div"); g.id = "wghost"; g.innerHTML = $("walkB").innerHTML; document.body.appendChild(g); wdrag.g = g;
  }
  if (!wpick) { wdrag.g.remove(); wdrag = null; wdropT = performance.now(); return }   // esc while dragging the person
  wdrag.g.style.transform = `translate(${e.clientX}px,${e.clientY}px)`;
  const fp = overFloor(e), r = wpick.ring;
  if (!fp) { if (r.visible) { r.visible = false; req() } return }
  r.visible = true; r.position.set(fp.x - BC.cx, FLOOR + .03, fp.y - BC.cy);
  r.material.color.set(wkFree(fp.x, fp.y, wpick.solids) ? 0x46607e : 0xe5484d); req();
});
window.addEventListener("pointerup", e => {
  if (!wdrag) return; const d = wdrag; wdrag = null; if (!d.on) return;
  d.g.remove(); wdropT = performance.now();
  const fp = overFloor(e); endPick(); if (fp) enterWalk(fp);
});
window.addEventListener("pointercancel", () => { if (wdrag && wdrag.on) { wdrag.g.remove(); endPick() } wdrag = null });
$("walkX").onclick = exitWalk;
