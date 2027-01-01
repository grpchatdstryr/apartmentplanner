# apartment planner

a 3d apartment planner that runs in the browser. lay out rooms, drag furniture, hang art, walk through it in first person.

## run it

no build step. it's plain html, css and js.

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

## files

| file | what it does |
|---|---|
| `index.html` | page layout and link-preview tags |
| `main.js` | plans, rooms, furniture, saving, ui |
| `shapes.js` | 3d furniture models and the textures (drawn in code, no image files) |
| `decor.js` | tabletop decor, wall shelves, clocks, string lights |
| `fast.js` | phone and tablet speed: packs small parts into a few draws, sharpness that adapts |
| `sheet.js` | phones: every panel is a sheet at the bottom that you drag, plus the plan menu and the more menu |
| `pics.js` | the small 3d pictures in the add panel, made from the real models while you scroll |
| `walk.js` | first-person walk mode |
| `touch.js` | fingers: pinch and slide where you touch, hold a piece to pick it up, double tap a room to fly in |
| `sun.js` | time of day: light through the windows by time and season. it stays on until you turn it off |
| `floor.js` | floor plan section: four guided steps, draw rooms from above, trace a picture, fix an ai draft |
| `plancheck.js` | floor plan math with no screen: starting shapes, typed sizes, doors by themselves, the finish check |
| `tests/` | tests for the wall math. `node --test tests/*.test.js`, no install needed |
| `start.js` | start screen: templates, open file, set up with ai |
| `settings.js` | **the few things to fill in by hand**: the bug form link, the tip link, the version |
| `feedback.js` | "report a bug" panel, and the tip link when there is one |
| `fonts/` | inter + inter tight (variable woff2, sil open font license), hosted here so the page makes no google request |
| `vendor/` | three.js r128 + orbit controls, copied in so the site needs no cdn |
| `_headers` | security and cache headers, read by cloudflare |
| `og.png`, icons, `manifest.webmanifest` | link preview picture, app icons, add to home screen |
| `plans/` | **git-ignored.** personal plan backups. open one with export → open a backup |
| `styles.css` | look and feel |

## saving

plans save in the browser's `localStorage` (key `apt3d-v3`). the cloud-sync code only runs inside claude, so on a normal host it's skipped.

## start screen

first visit shows it. after that the page opens your last plan. to get back: plan menu → **+ new plan…**. starting over never deletes anything, it adds new plans.

## share links

the share button packs the current plan into the link after `#plan=` (json → deflate → base64url). nothing is lost and nothing goes to a server.

## deploy

cloudflare, connected to this repo: `main` deploys to apartmentplanner.org as a worker named `apartmentplanner` serving these files as static assets. no build step. nothing runs on a server.

## license

mit, see `LICENSE`. three.js (`vendor/`) is mit too, see `vendor/LICENSE-three.txt`. the fonts are sil open font license, see `fonts/`.
