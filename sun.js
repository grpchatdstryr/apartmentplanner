// time of day (was "sun view"): pick which way the top of the plan faces, a season and a time, and watch daylight come in through the windows.
// cheap on purpose: it moves the one sun light the scene already has (no new lights), and the shadow map only redraws
// when the time or direction changes. while it's on, each room gets an invisible ceiling that only blocks light,
// so sun reaches the floor through windows and doors, not over the top of the walls.
// loads after main.js and walk.js and uses their globals (sun, hemi, plan, persist, build, ...).
const SUN_LAT = 38;                       // a middle-of-the-us latitude. close enough to show where light falls; not a survey
const SUN_DAYS = { summer: 172, spring: 80, winter: 355 };   // longest day, equinox, shortest day
const SUN_DIRS = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"];
const SUN_HOME = { pos: sun.position.clone(), col: sun.color.getHex(), int: sun.intensity, hemi: hemi.intensity, sky: hemi.color.getHex() };
const SUN_WHITE = new THREE.Color(0xffffff);
let SUN = null;   // {hour, season, wh} while the sun view is on
const CEILM = new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false }); CEILM.userData.shared = 1;   // draws nothing, still casts shadow

// where the sun is: elevation and compass bearing (both radians) for a day of the year and a local solar hour
function sunAt(day, hour, lat = SUN_LAT) {
  const r = Math.PI / 180, dec = 23.44 * r * Math.sin(2 * Math.PI * (284 + day) / 365), H = (hour - 12) * 15 * r, p = lat * r;
  const el = Math.asin(Math.sin(p) * Math.sin(dec) + Math.cos(p) * Math.cos(dec) * Math.cos(H));
  const az = Math.atan2(Math.sin(H), Math.cos(H) * Math.sin(p) - Math.tan(dec) * Math.cos(p)) + Math.PI;
  return { el, az };
}
// unit vector pointing at the sun in scene space. nor = compass bearing that the top of the plan faces (0 = north)
function sunDir(el, az, nor) {
  const a = az - nor * Math.PI / 180, c = Math.cos(el);
  return new THREE.Vector3(Math.sin(a) * c, Math.sin(el), -Math.cos(a) * c);
}
function sunApply() {
  if (!SUN) return;
  const p = plan(), { el, az } = sunAt(SUN.day || SUN_DAYS[SUN.season], SUN.hour), d = sunDir(el, az, p.nor || 0);
  const up = Math.max(0, Math.sin(el)), low = 1 - Math.min(1, up / .5);          // low: 1 near sunrise and sunset, 0 high in the sky
  // dusk: 0 a little after the sun sets, 1 just after it rises. everything fades through it, so sliding past sunrise
  // or sunset is a smooth fade, not a light switch (the old hard cut flickered when the slider sat right on it)
  const dusk = Math.max(0, Math.min(1, (Math.sin(el) + .05) / .09));
  sun.position.copy(d.multiplyScalar(70));
  sun.intensity = (.35 * Math.min(1, up / .04) + 1.35 * Math.min(1, up / .35));
  sun.color.setRGB(1, .96 - .16 * low, .9 - .32 * low);                          // warmer when low
  hemi.intensity = .26 + (.04 + .15 * Math.min(1, up / .5)) * dusk;
  hemi.color.setHex(0x8ea4c8).lerp(SUN_WHITE, dusk);                              // night: dim and blue
  DARK = 1 - Math.max(0, Math.min(1, (Math.sin(el) + .05) / .2)); lampLevel();    // lamps come up from late afternoon light to full at night
  const ch = SUN.live ? clockNow().h : SUN.hour, m = Math.round(ch * 60) % 1440, h2 = Math.floor(m / 60), m2 = m % 60;   // live: show the clock time, not sun time. rounded as whole minutes, so 2:59 goes to 3:00 and not 2:00
  $("stage").style.setProperty("--night", DARK.toFixed(3));                       // the page behind the room goes dark with it
  $("sunT").textContent = `${(h2 + 11) % 12 + 1}:${String(m2).padStart(2, "0")} ${h2 < 12 ? "am" : "pm"}${el <= 0 ? " · dark" : ""}`;
  reqS();
}
// called from build(): shadow-only ceilings over each room while the sun view is on
function sunCeil(p, cx, cy) {
  if (!SUN) return;
  const t = .15;
  p.rooms.forEach(r => {
    const me = new THREE.Mesh(new THREE.BoxGeometry(r.w + T, t, r.d + T), CEILM);
    me.position.set(r.x - cx + r.w / 2, FLOOR + CH + t / 2, r.y - cy + r.d / 2);
    me.castShadow = true; me.receiveShadow = false; me.raycast = () => { }; me.renderOrder = -1; group.add(me);
  });
  $("sunN").value = SUN_DIRS[Math.round(((p.nor || 0) % 360) / 45) % 8]; sunApply();   // another plan or an undo may face another way
}
function sunOn(on) {
  if (!!SUN === on) return;
  if (on) {
    if (MODE) setMode(MODE);                                                      // works while walking too: light through the windows at eye level
    let ss = "spring"; try { ss = localStorage.getItem("apt3d-season") || ss } catch (_) { }
    SUN = { hour: 15, season: ss, wh: $("wh").value };
    if (!SUN_DAYS[SUN.season]) SUN.season = "spring";
    $("wh").value = CH;                                                            // full walls, or light pours in over the top
    $("sunH").value = SUN.hour; $("sunS").value = SUN.season; $("sunN").value = SUN_DIRS[Math.round(((plan().nor || 0) % 360) / 45) % 8];
    $("sunbar").hidden = false; $("sunB").classList.add("on");
    build(); sunLive(true);                                                        // always opens at the time right now. the slider takes over until next open
    msg("time of day · showing right now · slide the time to try another hour");
  } else {
    sunLive(false); $("wh").value = WALK ? CH : SUN.wh; SUN = null; DARK = 0; $("stage").style.removeProperty("--night");
    sun.position.copy(SUN_HOME.pos); sun.color.setHex(SUN_HOME.col); sun.intensity = SUN_HOME.int;
    hemi.intensity = SUN_HOME.hemi; hemi.color.setHex(SUN_HOME.sky);
    $("sunbar").hidden = true; $("sunbar").classList.remove("more"); $("sunB").classList.remove("on");
    build();
  }
}
$("sunB").onclick = () => sunOn(!SUN);
$("sunX").onclick = () => sunOn(false);
$("sunM").onclick = () => { const b = $("sunbar"), on = !b.classList.contains("more"); b.classList.toggle("more", on); $("sunM").setAttribute("aria-expanded", on) };   // phones: season and direction live in this small menu
$("sunH").addEventListener("input", e => { if (!SUN) return; sunStop(); sunLive(false); SUN.hour = +e.target.value; sunApply() });   // grabbing the slider stops play
$("sunS").onchange = e => { if (!SUN) return; sunLive(false); SUN.season = e.target.value; try { localStorage.setItem("apt3d-season", SUN.season) } catch (_) { } sunApply() };
$("sunN").onchange = e => { const p = plan(), v = SUN_DIRS.indexOf(e.target.value) * 45; if (v < 0) return; snap(); p.nor = v || undefined; if (!v) delete p.nor; persist(); sunApply() };
// play: sweep sunrise to sunset in about 12 seconds, one frame of shadow work per step
let sunPlay = 0;
function sunStop() { if (!sunPlay) return; cancelAnimationFrame(sunPlay); sunPlay = 0; $("sunP").textContent = "▶" }
$("sunP").onclick = () => {
  if (sunPlay) { sunStop(); return }
  if (!SUN) return; sunLive(false); if (SUN.hour >= 19.9) SUN.hour = 6;
  let last = performance.now(); $("sunP").textContent = "❚❚";
  const step = now => {
    if (!SUN) { sunPlay = 0; $("sunP").textContent = "▶"; return }
    SUN.hour = Math.min(20, SUN.hour + (now - last) / 1000 * 14 / 12); last = now; $("sunH").value = SUN.hour; sunApply();
    if (SUN.hour >= 20) { sunPlay = 0; $("sunP").textContent = "▶"; return }
    sunPlay = requestAnimationFrame(step);
  };
  sunPlay = requestAnimationFrame(step);
};

// now: follow this device's clock and today's date, so the light matches the real time. it checks once a minute
// (one sun move and one shadow redraw a minute, nothing in between). grabbing the slider, season or play stops it.
// clock time is turned into sun time roughly: an hour back in daylight saving time. close enough to see where light falls
function clockNow() {
  const d = new Date(), jan = new Date(d.getFullYear(), 0, 1), jul = new Date(d.getFullYear(), 6, 1);
  const dst = d.getTimezoneOffset() < Math.max(jan.getTimezoneOffset(), jul.getTimezoneOffset());
  const h = d.getHours() + d.getMinutes() / 60, day = Math.floor((d - new Date(d.getFullYear(), 0, 0)) / 864e5);
  return { h, sh: (h - (dst ? 1 : 0) + 24) % 24, day };
}
let sunTick = 0;
function sunLive(on) {
  if (!SUN) return;
  clearInterval(sunTick); sunTick = 0; $("sunNow").classList.toggle("on", !!on);
  if (!on) { if (SUN.live) { SUN.live = false; delete SUN.day; sunApply() } return }
  sunStop(); SUN.live = true;
  const tick = () => { if (!SUN || !SUN.live) return; const n = clockNow(); SUN.hour = n.sh; SUN.day = n.day;
    $("sunH").value = Math.max(+$("sunH").min, Math.min(+$("sunH").max, n.sh));
    $("sunS").value = n.day > 120 && n.day < 244 ? "summer" : n.day < 60 || n.day > 304 ? "winter" : "spring"; sunApply() };
  tick(); sunTick = setInterval(tick, 60000);
}
$("sunNow").onclick = () => { if (!SUN) return; const on = !SUN.live; sunLive(on); if (on) msg("following your clock · the light matches the time right now") };
