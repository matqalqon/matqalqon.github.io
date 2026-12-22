# app/ — what runs in the browser

- `kit.js` the 3D stage (three.js): camera, auto-fit (again when the drawing pane changes shape), drawing helpers, drag handles, curve layers; `parseC` reads typed complex values for the readouts.
- `scenes.js` the 32 scenes, `SC.<key> = {params, play, init, update, read}`.
- `interact.js` adds drag handles and curve layers to each scene: `ext('<key>', {...})`.
- `glossary.js` the "?" next to each readout: symbol → name and meaning in uz/ru/en.
- `app.js` the explorer: topic list, sliders and typed values, typed readouts, missions as panes (one fills the center, two side by side), side-panel toggles, teacher locks, presenter mode.
- `account.js` website accounts (Supabase), only when `settings/config.js` is filled in: account chip, welcome sign-in card, the account part of ⚙ Settings, gate, progress sync, live locks, classes (*My classes* in Settings, the `#join` link and its code box, the active class's locks).
- `voice.js` voice questions, read-aloud, screenshot paste and drop.
- `shell.html` markup and CSS of the 3-column explorer; the center holds the mission panes (`#panes`, the drawing is `#dz`).
- `quiz/template.html` the first version (the quiz game). It is the base page that `build/build_site.py` builds on.
- `bio/` the 3D human body: `body.html` (layout and CSS) and `body.js` (the BodyParts3D anatomy models and the realistic close-ups in `models/`, picking, the organ and specialist cards, the tabs, heartbeat and breathing). Built into `dist/body.html` with `web/common.js`; its text comes from `content/bio/`. See `docs/BIOLOGY_PLAN.md`. `organs.html` + `organs.js`: the 3D organ library (every organ; realistic models with hotspots, facts, cross-section, *how it works*; anatomy pages; the 🩻 scan), text from `content/bio/library.py`. `dental.html`: the dentistry section (text from `content/bio/dental.py`); `dental_anim.js`: an animated SVG picture for each disease and treatment, and `dental_stage.js`: their 3D scenes on one shared canvas; both inlined by the build. `biology.html`: the biology course explorer (years 1–4 → courses → topics; why, theory slides and a drawing, as on the maths page), data from `content/bio/course.py`; `plant_stage.js`: its 17 Botanika 3D scenes (the animal cell, meiosis and DNA are kept for later topics), built in code with three.js, labels in three languages that can be pressed, 3D/2D and a ✂ cut (the ✏️ Sxema view), and the 📷 Haqiqiy view: real plant models (`models/detail/p_*.js`, `content/bio/plants3d.py`) with labels pinned to their parts.
- `history/` the History subject: `history.html` (the maths layout: two courses, Globallashuv and YOT; missions why, theory slides, animation, quiz) and `hist_stage.js` (its scenes on one WebGL canvas: maps, a globe, timelines, diagrams, bars, a parliament, four battles; each in 3D and 2D, played as steps with the caption under the picture). Data from `content/history/`, built into `dist/history.html`.
- `web/` the account pages `login.html` and `admin.html`, `common.js` which both include, and `privacy.html` (the privacy policy in three languages, linked from the sign-in page; Google asks for one), `check.html` (the screen check for classroom touch boards: browser, touch support and a test pad) and `guard.js` (put inline at the top of every page by the build: a bar when the browser is too old to run the pages).

**Why one folder:** everything here ends up in the built pages. The JS files are joined into one module by `build/build_site.py` (their `import`/`export` lines are removed), so they share one scope.

**Does not belong here:** content (topics, examples, quiz questions → `content/`), build scripts (→ `build/`), settings (→ `settings/`).

After any change here, run `python3 tests/check_site.py` (and `tests/check_accounts.py` for `account.js` or `web/`).
