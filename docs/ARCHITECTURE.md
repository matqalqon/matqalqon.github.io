# Architecture

Why each tool is used, and what else was considered, is in `docs/DECISIONS.md`. This file says how the pieces fit.

## Layout

| Folder | What it holds | Runs where |
|---|---|---|
| `app/` | Everything that runs in the browser: the 3D explorer (`*.js`, `shell.html`), the old quiz page it is built on (`quiz/template.html`), the account pages (`web/`) and the 3D human body (`bio/`) | Browser |
| `content/` | The textbook: 32 topics (`topics/ch1.py` … `ch7.py`) and the 25 quiz lessons (`quiz/`), Python data plus a SymPy check for every answer; and biology (`bio/`): the body's systems, organs and specialists | Build time only |
| `build/` | Scripts that turn `app/` + `content/` into the website (`dist/`) and the Android copy | Your computer / CI |
| `settings/` | The teacher's settings: `config.js` (Supabase) and `locks.json` (open topics) | Copied next to the pages |
| `tests/` | The CI gates (`check_*.py`), their shared `helpers.py`, and diagnostic scripts in `tests/tools/` | Your computer / CI |
| `supabase/` | `schema.sql`: tables, roles, row-level security for accounts | Run once in Supabase |
| `android/` | The Android Studio project: a WebView that shows the offline copy | Gradle / CI |
| `tools/icon/` | The app icon source (SVG) and its PNG sizes; `subjects.py` renders the subject icons into `app/subject_icons.js` | By hand; `python3 tools/icon/subjects.py` |
| `docs/` | These documents. Start with `PLAN.md` | — |

Generated, never committed: `dist/`, `android/app/src/main/assets/www/`, `.build/` (temporary files), `.shots/` (test screenshots), `node_modules/`.

## Build pipeline

```
content/topics/ch1..ch7.py ──► TOPICS, MORE, CH ─────────────────────────┐
content/quiz/*.py ──► build/quiz_data.py ──► DATA_ALL (uz/ru/en) ────────┤
                                                                         ▼
app/quiz/template.html  (old quiz app: CSS, lesson player, AI sheet,     build/build_site.py
                         I18N, one classic <script>)  ─────────────────►   1. replace the old home screen with app/shell.html
app/shell.html          (3-column explorer markup + CSS) ──────────────►   2. patch the old script (see below), add window.MQB
app/kit.js scenes.js interact.js glossary.js app.js account.js voice.js ►  3. join app/*.js into one <script type="module">,
                                                                              inject TOPICS / CHS / DEFAULT_OPEN as JSON
app/web/login.html admin.html + common.js ─────────────────────────────►   4. build the account pages
settings/config.js, settings/locks.json ───────────────────────────────►   5. copy them next to the pages
content/bio/*.py + app/bio/body.html, body.js + common.js ─────────────►   6. build body.html (the 3D human body)
content/bio/library.py + app/bio/organs.html, organs.js ───────────────►   7. build organs.html (the 3D organ library)
                                                                         │
                                                                         ▼
                                    dist/  index.html (one self-contained file), login.html, admin.html, privacy.html, body.html, organs.html, config.js, locks.json
                                         │                                    │
                                         │ CI: Browser tests, then            │ build/build_android.py: local fonts and KaTeX,
                                         ▼ Deploy to GitHub Pages             ▼ esbuild bundles three.js + the module (no ES modules on file://)
                         https://itsjamaspage.github.io/matqalqon/   android/app/src/main/assets/www/  ──► Gradle ──► APK
```

`build_site.py` patches the old quiz script with string replacements, and asserts each replacement matched exactly once. If an edit to `template.html` breaks one, the build stops and prints the snippet that failed. The patches:
- the AI opener becomes `openAI(prefill)`, using the topic as context outside lessons;
- `onPhoto` is split into `onPhotoFile(file)` for paste and drop;
- `home()` calls the explorer;
- the hover tips skip the old home screen;
- a bridge `window.MQB` is exposed (see the glossary).

## Runtime

- **Stage (`app/kit.js` → `createStage(host)`):**
  - one WebGLRenderer + CSS2DRenderer for labels, OrbitControls, and auto-fit of the camera to the scene's bounding box;
  - `load(scene, params)`, `set(k, v)`, `play()`, `resetView()`, `layers()`, `focus(i)`, `hide(i)`, `resetLayers()`, `handlePts()` (for tests).
- **Scene contract (`app/scenes.js`):**
  ```js
  SC.key = {
    formula?: {v, l, presets[]}, setFormula?(f, text),   // a typed formula box above the sliders (2.1 aₙ = …); kit.js compileFn checks it
    note?(P) -> {t, d, pg},                             // the textbook's words for the current step: the theory pane's "On the drawing" box (.thNote)
    // a param 'st' (step) ties the scene to the lesson: each subsection in content/topics/sections.py lists its steps (st: [...]);
    // app.js moves the left list, the theory pane and the scene together (goSec, stepChanged), and tracks which subsections were taught
    params: [{k, l, min, max, step, v, opts?, show?(P), view?}],   // view: changing it re-aims the camera (2D/3D)
    play: {k, from?, to?, dur, ease?: 'exp'} | null,   // null or no k → Play rotates the camera; may be a getter that depends on the step (1.1)
    cam: [x,y,z] | P => [x,y,z], tgt: same, zoom?,     // camera direction (may depend on the params, e.g. 2D top view); distance is auto-fitted
    init(K, P), update(K, P), read(P) → [[label, value, fraction|null, set?(text) → {param: value}], ...],   // set: the readout can be typed (1.1; kit.js parseC reads complex values)
    tick?(K, P, dt, t), post?(K, P)                    // per-frame animation; after first update
  }
  ```
  - Coordinates: `K.P(x, y, d)` is a vertical plane at depth `d`; `K.V(x, y, z)` is maths 3D with z up.
  - **Handles** (`app/interact.js`, `ext('<key>', {...})`): `K.handle(obj, {plane(P) → THREE.Plane, map(point, P) → {k: v}})` or `{screen: [{k, axis, per}]}`. Values are clamped to the slider range and step.
  - **Layers:** `K.layer(name, color)` or `K.byDepth([{name, color, d}])` groups curves. A tap focuses a layer, a drag moves it aside, 👁 hides it.
- **Explorer (`app/app.js`):** topic list, head, params (range + typed input with `parseNum`: `0,8`, `1/3`, `pi/2`, `sqrt(2)`), readouts with glossary "?" (typed when the scene gives a setter), curve-layer chips, missions as panes in the center (why / theory / drawing / examples / practice: toggles, one fills the center, at most two side by side; `showM`, `toggleM`, `layout`, `renderPane`), side-panel toggles (`body.noL` / `body.noR`; on phones ◧ opens the topic drawer), every topic opening with why + drawing, the phone layouts (one screen; portrait stacked, landscape side by side) and the landscape offer (`goLandscape`), teacher locks, keyboard shortcuts (← → topic, Space play, F present), presentation mode.
- **Settings (`app/app.js`, ⚙):** a dialog `#setP` (`renderSettings`): account (filled by `B.accPanel` from `account.js` on the website), language, side panels, text size (`body.tx-s/tx-l`, localStorage `matqalqon-text`), clearing the topic's taught marks. Taught marks: the clock `TG` runs only while the theory pane shows the subsection (`TG_AUTO` 120 s; `leaveSec` marks on Next after `TG_NEXT` 60 s).
- **Account menu (`#meW` in `shell.html`, `meMenu` in `app.js`):** `#meB` shows the name (`account.js` sets `#meL`) and opens `#meM`, which holds `#acctB` (profile, Panel), `#keyB` and `#setB`.
- **Phone scrolling (`kit.js`: `contentBox`, `overContent`, `updPads`; `stage.scrollMode` from `app.js`):** on a portrait phone four clear `.scrollPad` strips (touch-action pan-y) cover the stage outside the drawing's on-screen outline and both side edges, so a finger there scrolls the page; the canvas keeps touch-action none. `stage.lock2D` stops tilting in a scene's own 2D.
- **2D view (`stage.flatMode` in `kit.js`, `viewBtn` in `app.js`):** every scene can be seen flat: the camera looks along `flatDir()` (front, or from above for chapters V–VII) with a 9° lens, rotation off and no pedestal. A scene with its own `view` param (1.1) switches that instead. The choice is localStorage `matqalqon-2d`.
- **Accounts (`app/account.js`, `app/web/`):** only when `config.js` is filled in and the page is not inside claude.ai. A signed-out visitor sees the welcome card `#acctWel` once per session (sessionStorage `matqalqon-welcome`). Classes: `loadClasses` reads the memberships, `ACC.cls` is the active class, `applyLocks` takes its `open`/`taught` (else `site_config`), `canTeach()` decides teacher mode, `SBDB` writes locks to the class, `classPanel` is the *My classes* part of Settings, `pendingJoin` handles `#join` and opens `joinBox` (`#joinD`, the code is typed; sessionStorage `matqalqon-join` across sign-in). The home page (`renderHome` in `app.js`, `#homeP`) is tiles plus chapter rows. On `?class=` `admin.html` starts with the class card (`classCard`/`wireClassCard`: rename, freeze, codes, delete). `admin.html` has three modes: the admin panel (staff), `?class=` (a class's teachers) and *my panel* (`paneMine`, everyone else).
- **AI window composer (`app/voice.js`):** the question box holds thumbnails of screenshots (`ATT`, up to 6) and a Send button (`#aiSend`). Send asks Claude inside claude.ai (`B.onPhotoFile` per screenshot, or `#aiAsk`), else opens the marked AI's link and copies the first screenshot as PNG. `MQB.setPhoto` switches the links to the photo request. See `docs/ACCOUNTS.md`.
- **Voice (`app/voice.js`):** voice questions, read-aloud, screenshot paste and drop. See `docs/AI_AND_VOICE.md`.
- **Quiz engine (inside `app/quiz/template.html`):**
  - lesson player: parts 1, 2 and practical;
  - AI sheet: Claude via `claude.use('sample')`, provider deep links, photo solve with "answers only / with explanation";
  - progress (localStorage + `db` per user at `data/users/<id>/progress`);
  - tooltips, I18N.

## The 3D body (`body.html`)

- **Data:** `content/bio/body.py` holds the systems (`SYS`), the specialists (`SPEC`, kind `doc` / `surg` / `sci`, `all` for whole-body ones), `PATH` (how to become one), the 12 topics of the anatomy course (`COURSE`), and the school and university labels. `content/bio/organs.py` holds `ORG`, one `O(...)` per organ: id, system, course topic, specialists, name, Latin name, where, what it does, the university layer, a fact, and other systems (`also`). The build puts it all into `body.js` as `/*BODY*/` JSON, with the EN decimal point (`ml`).
- **Models (`app/bio/models/`):** `core.js` (organs and bones), `musc.js` (muscles) and `skin.js`, loaded as needed by `loadPack()`. Each is meshopt-compressed glTF as base64; a mesh is named `<organ>` or `<organ>~<tissue>` (a tissue with its own look, e.g. the heart's fat), `ctx_*` meshes are context only. `addModel()` puts each into the organ's group `G[id]`. Built by `tools/bio/`.
- **Drawing (`app/bio/body.js`):** units are decimetres, the feet are at y = 0, and the body faces +z (the person's right side is −x). `LM(s)` gives the joints of one side, measured from the meshes. Organs missing from the data are drawn in code with `put(id, geometry, material)`. Materials come from `mat()`: a physical material with a tissue shader (mottled colour, bumps, darker creases from the `cav` vertex value, and a glow for the chosen organ). `realOrgans()` puts the artists' models of the main organs inside the body (`REAL`, fitted to the anatomy boxes, baked with `bakeInto`); the anatomy meshes become invisible pointer targets (`ghost`). The female body is the same meshes reshaped in the vertex shader (`FEMV`, `femP`; `FEM` eases 0 → 1, `ROOT` scales by 0.94) plus the drawn breasts. `ST.mode` is `skel` (layers, a chosen organ shown alone) or `glass` (see-through: additive X-ray glow, the chosen organ solid in place).
- **Close-ups (`DETAIL`, `showDetail()`):** when an organ is chosen it is shown alone; if `DETAIL[id]` names a file, `bio/detail/<f>.js` is loaded once, the parts matching `only` are kept, and the model is scaled to the organ's anatomy mesh (or the organs in `ref`) and put in its place, in the group `DET`, while the organ's own mesh is hidden. The camera turns slowly around it. `CREDIT[f]` gives the model's name, author and Sketchfab page for the card (`modelCredit()`).
- **Realism on the whole body:** the plain white eyeballs are replaced by two copies of the realistic eye model (`realEyes()`; the plain balls stay as invisible picking targets); the bones get a real bone surface, a tile from the scanned skull (`bone.js`) projected from three sides in the shader (`BONE_TEX`); the outer ear, the nose cartilage and the gums (`SOFT`) show only with the skin, so they never look stuck on the bare skeleton.
- **Controls (`renderDock()`):** one bar under the drawing: layer buttons (🦴 bones and joints, 💪 muscles, 🧍 skin; bones off = the organs alone), views, ♂/♀ (one toggle), and ❤ which opens the pulse and breathing panel (`#life`). On phones the bar shows icons only, the card is a bottom sheet, and the lists are hidden while it is open (`body.sheet`). The header links back to the maths explorer (`#mathA`).
- **Looks:** `applyLook()` sets every organ from the state `ST`:
  - hidden systems (👁) are hidden (muscles and skin start hidden);
  - with a focus (a system, a doctor, a course topic), the rest fades;
  - with an organ chosen, every other organ is switched off.
- **Picking:** `pick()` casts a ray and prefers the deepest layer under the pointer (organs, then bones, then muscles, then skin).
- **Animation:** the heart's pivot scales with a lub-dub pattern at the *Puls* rate (the heart close-up too); the lungs and the diaphragm follow the *Nafas* rate; blood drops move along the vessels and signals along the nerves.
- **Card:** `openOrgan(id)` and `openSpec(id)`. A `#id` link opens either one (`body.html#heart`, `body.html#kardiolog`). On wide screens the camera is panned so the drawing stays centred beside the card; on phones the card is a bottom sheet and the stage shrinks above it.
- **For tests:** `window.BODY`.
- **Tour (🎬):** `startTour()` switches to the see-through view and steps through `D.tour` (from `content/bio/library.py` `TOUR`), each a slow flight (`fly.sp`) with a caption (`#tour`); `D.lib` maps organs to their atelier page.

## The 3D organ library (`organs.html`)

- **Pages:** the 15 `LIB` entries (realistic models) plus one generated page per other organ of `content/bio/organs.py` (`GEN` in `organs.js`), grouped by system in the list. A generated page shows the organ's anatomy mesh (`anatGroup`: from `drawn.js` or the packs `core.js`/`musc.js`), or a realistic model (`GEN_MODEL`), or the organ among its neighbours (`CONTEXT`: `ctxMat` solid or glass, clipped to the organ's box grown by `k`).
- **Scan (🩻):** `startScan()` loads the organ's anatomy (`SCAN[f]`) and the vessels (`SCAN_VESSELS`) as `xrayMat` (ShaderMaterial: fresnel, scan band), fits them into the model's box, clips the vessels to it (planes kept on the scan each frame) and hides the model.
- **Data:** `content/bio/library.py`: `LIB`, one `E(...)` per page: the model file `f`, the organ, a title and tagline, the animation (`beat`, `breath`, `wave`, `look`, `none`), a turn to face the front, the parts to keep (`only`), facts, parts (`P(key, u, v, side, name, what)`) and the tour steps (`S(part, text)`). The build injects it into `organs.js` as `/*LIB*/` with the organ, system and specialist names from `content/bio/`.
- **Page (`app/bio/organs.js`):** `show(f)` loads `bio/detail/<f>.js`, scales the model to 2.4 units over a soft shadow (`HOLD > PIV > MODEL`), places the hotspots (`placeParts`: a ray from the side, else `snap()` to the closest surface point), and the animation. Tools: rotate, zoom, cross-section (`CUT`, a clipping plane), labels, how it works (`startTour`, `goStep`), reset. Favourites are kept in `localStorage`. On phones the list is a strip of thumbnails above the drawing.
- **For tests:** `window.ORGANS`.

## Data

- `TOPICS[i] = {id, ch, pg, les:[quiz lesson ids], sc, col, plan:[{n, pg, t}], t, sub, why, hist, uses[4], th[4], ex[5]:{q, s[], a}}`, where every text field is `{uz, ru, en}`. `t … th` and examples 1–3 come from `T(...)`; `hist`, `uses` and examples 4–5 from `M(...)`, both in `content/topics/chN.py`; `plan` (the subsections) from `content/topics/plan.py`.
- `TOPICS[i].sec` (topic 1.1 only, from `content/topics/sections.py`): the lesson's subsections `{n, st[], min, goal, body, q, why:{t, uses[]}}`. `st` are the scene steps it drives; `why` is that subsection's own short "why", shown in the why pane while it is active. A topic with `sec` hides the scene's `st` chips; a subsection with several steps shows them as buttons in the step note (`subSteps()`).
- `les` links a textbook section to the syllabus quiz lessons (`S1-A12` … `S2-A18`) used by Practice.

## Glossary of code names

| Name | What it is | Where |
|---|---|---|
| **quiz engine** (was "legacy") | The first version of MatQalqon: a Duolingo-style lesson game. The 3D explorer is built on top of its page, and its lessons are still the Practice mission | `app/quiz/template.html`, `content/quiz/` |
| `MQB` | *MatQalqon bridge*: `window.MQB`, the object the quiz page gives the 3D module (language, translations, progress, `save`, `openAI`, `toast`, …), and hooks the module fills in (`onHome`, `topicCtx`, `onSave`) | added by `build_site.py`; used in `app/app.js` as `B` |
| `MQ3` | *MatQalqon 3D*: `window.MQ3 = {stage, select, cur, TOPICS}`, a handle for tests and the console | end of `app/app.js` |
| `SC` | The scene registry: `SC.<key>` is one 3D scene; a topic names its scene with `sc='<key>'` | `app/scenes.js` |
| `K` | The stage's helper kit, passed to every scene: drawing helpers (`tube`, `surf`, `arrow`, `label`, …), `handle`, `layer` | `app/kit.js` |
| `ext` | Adds drag handles and curve layers to a scene after it is defined | `app/interact.js` |
| `W(uz, ru, en)` | Makes a three-language text in JS | `app/scenes.js` and others |
| `T(...)`, `M(...)` | Register a topic, and its history / uses / extra examples | `content/topics/_base.py` |
| `CH` | Chapter number → name in three languages | `content/topics/_base.py` |
| `DATA_ALL` | The quiz lessons in uz/ru/en, embedded in the page | `build/quiz_data.py` |
| `MQ_CONFIG` | The Supabase URL and key, from `config.js` | `settings/config.js` |
| `matqalqon-locks`, `-lang`, `-teacher`, `-vauto` | localStorage keys: open topics, language, teacher mode, auto read-aloud | `app/` |

## External dependencies (pinned)

- three.js 0.187.0: jsdelivr import map on the web, `node_modules` for the APK and tests.
- KaTeX 0.16.9: cdnjs on the web; `node_modules` (pinned to exactly 0.16.9 in `package.json`) for the APK and tests, so all three use the same version.
- supabase-js 2.120.1: jsdelivr import map, only when `config.js` is filled in. The URL is in `build/build_site.py`; keep it in step with `package.json`.
- Fonts: Outfit (headings/UI) and Nunito (quiz screens, Cyrillic); Google Fonts on the web, @fontsource files in the APK.
