/* ---------- report a bug + the tip link ----------
   nothing here loads or sends anything by itself. the form is a plain link that opens in a new tab when it's tapped, with four facts
   about the device in the address (browser, device, screen, version). no plan, no name, no page address. the panel shows them first.
   the links live in settings.js. only https links are used, anything else counts as empty */
const httpsOnly=u=>{try{const x=new URL(String(u||"").trim());return x.protocol==="https:"?x:null}catch(_){return null}};
function deviceFacts(){
  const u=navigator.userAgent,m=r=>(u.match(r)||[])[1],v=(n,r)=>{const x=m(r);return x?n+" "+x:""};
  const pad=/ipad/i.test(u)||(/macintosh/i.test(u)&&navigator.maxTouchPoints>1);   // an ipad says it's a mac
  return{
    browser:v("edge",/Edg(?:e|A|iOS)?\/(\d+)/)||v("opera",/(?:OPR|OPiOS)\/(\d+)/)||v("samsung internet",/SamsungBrowser\/(\d+)/)||v("firefox",/(?:Firefox|FxiOS)\/(\d+)/)||v("chrome",/(?:Chrome|CriOS)\/(\d+)/)||v("safari",/Version\/(\d+(?:\.\d+)?)/)||"other",
    device:pad?"ipad":/iphone|ipod/i.test(u)?"iphone":/android/i.test(u)?(/mobile/i.test(u)?"android phone":"android tablet"):/cros/i.test(u)?"chromebook":/windows/i.test(u)?"windows":/mac/i.test(u)?"mac":/linux/i.test(u)?"linux":"other",
    screen:`${innerWidth}x${innerHeight} at ${+devicePixelRatio.toFixed(2)}x`,
    version:SITE.version}}
function bugLink(f){const form=httpsOnly(SITE.bugForm);
  if(form){Object.keys(f).forEach(k=>form.searchParams.set(k,f[k]));return form.href}
  return`mailto:${SITE.email}?subject=${encodeURIComponent("apartment planner: bug or idea")}&body=${encodeURIComponent(`what were you doing?\n\n\nwhat happened?\n\n\nwhat did you expect?\n\n\n${Object.keys(f).map(k=>k+": "+f[k]).join("\n")}`)}`}
function fillFeed(){const f=deviceFacts(),form=!!httpsOnly(SITE.bugForm),a=$("feedGo");
  $("feedL").innerHTML=Object.keys(f).map(k=>`<li><span>${k}</span><b>${esc(f[k])}</b></li>`).join("");
  a.href=bugLink(f);a.textContent=form?"open the form":"write an email";
  if(form){a.target="_blank";a.rel="noopener noreferrer"}else{a.removeAttribute("target");a.removeAttribute("rel")}
  $("feedN").textContent=form?"the form opens in a new tab, on tally.so. nothing loads from there until you tap.":"this opens your own mail app. you can read it all before you send it."}
function openFeed(){if($("feedBox").hidden){openHelp(false);oneBox("feedBox");fillFeed();$("feedBox").hidden=false}else $("feedBox").hidden=true}
document.addEventListener("click",e=>{const b=e.target.closest("[data-fb]");if(b){e.preventDefault();openFeed()}});
$("feedX").onclick=$("feedGo").onclick=()=>setTimeout(()=>{$("feedBox").hidden=true});   // after the click, so the link still opens
/* the tip link: only made when settings.js has a link for it */
{const c=httpsOnly(SITE.coffee);if(c)document.querySelectorAll("[data-tip-jar]").forEach(s=>{const a=document.createElement("a");a.href=c.href;a.target="_blank";a.rel="noopener noreferrer";a.textContent="buy me a coffee";s.append(a);s.hidden=false})}
