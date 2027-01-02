# CLAUDE.md — Bilimify (formerly MatQalqon)

Read this first. It tells Claude Code what this project is, how it is built, and the rules for changing it.

**Then read `docs/PLAN.md`:** where the project stands, the owner's working rules, and the current priority. Work on that priority only, and update `docs/PLAN.md` in the same pull request.

## What this is

Bilimify (named MatQalqon until 2027-01-01; the repository, the website address and the `matqalqon-…` storage keys keep the old name) is an interactive 3D calculus explorer for first-year cybersecurity students at a university in Tashkent. It follows the Uzbek textbook *Hisob (Calculus)* by S. S. Sadaddinova (TATU, 2023) (32 sections, 7 chapters). The teacher projects it in class, and students use it on their phones.

- **Languages:** Uzbek (Latin, default), Russian, English. Every visible string must exist in all three.
- **Owner / teacher account:** Jamshid Khakimjonov ("Jama"), GitHub `itsjamaspage`.
- **Live today:** as a public Claude artifact, https://claude.ai/artifact/7dcYYpm7DRX2BmoeR3VCv8 (slug `35b3832d-7eae-4462-a691-e26e83ecc855`).
- **Biology:** three O'zMU programs (Botanika, Odam anatomiyasi, Metodika) and the plan for them: `docs/BIOLOGY_PLAN.md`. Live so far: the 3D human body, `body.html` (85 clickable organs in 13 systems, cards in three languages with the doctors, surgeons and scientists for each, a 🎬 tour, linked from the home page) and the 3D organ library, `organs.html` (every organ: 18 realistic models with hotspots, facts and *how it works*, the rest real anatomy; a 🩻 scan of each organ's inside) and the dentistry section, `dental.html` (the tooth and the 32 teeth in 3D, 13 diseases and 10 treatments each in 3D and 2D, diagnosis, emergencies, prevention, the profession, history, a quiz, sources; text in `content/bio/dental.py`, one section at a time) and the cell architecture section, `cells.html` (plant cell, animal cell, white blood cell, neuron, DNA: real Sketchfab models split into their structures by `tools/bio/cells_prep.py`, soft clay with ambient occlusion, leader-line labels, a card with structures, functions and details as in the owner's video; text in `content/bio/cells.py`) and the biology course explorer, `biology.html` (years 1–4: Botanika (both modules) with 3D scenes, anatomy, Metodika, dentistry; why, theory slides and a drawing as on the maths page; data in `content/bio/course.py`; real plant models with pinned labels, `content/bio/plants3d.py`, the animated diagrams beside them).
- **History:** `history.html` (home: *Fanlar → Tarix*): Globallashuv (15 topics) and Yangi O'zbekiston tarixi (12) in the maths layout, from the lectures the owner's father gave (`content/history/`); why, theory slides, a quiz, and 3D animations played as steps (no 2D view; the reader's zoom is kept between steps) (`app/history/hist_stage.js`: maps from Natural Earth, a globe, timelines, diagrams, four animated battles; `hist_styles.js`: the looks, with maps of Uzbekistan as a backlit wooden board and a bright political map).
- **Physics:** `physics.html` (home: *Fanlar → Fizika*): the Fizika programme, semester 1 (18 lectures: mechanics, heat, electricity and magnetism) and semester 2 (12 lectures: oscillations, waves, optics, quantum, solids, the nucleus); each lecture's apparatus is a cartoon model on a board on graph paper (toon shading, dark outlines, name tags), with a card beside it (overview with the question, components, maths), a toolbar and a strip of the lectures under it (`app/physics/phys_stage.js` + `apps_*.js`, one apparatus per lecture, none repeated); data in `content/physics/` (checked by `tests/check_physics.py`); the theory of eight lectures is written for 80-minute classes with the teacher's presentation pictures (`content/physics/th/`, `app/physics/theory_img/`).
- **Information technology** (home: *Fanlar → Axborot texnologiyalari*, a dropdown of three courses): **System architecture** `arch.html` (chapters 1–2 and the first half of chapter 3 so far, 14 lessons, in the topic order of the course the owner sent, facts from MIT 6.1800 Spring 2026; the performance numbers, which that course does not teach, from 6.033) and **Cybersecurity** `security.html` (16 lessons from MIT 6.566 Spring 2026, AI agents included), in the layout of the owner's reference video and the PC builder's datasheet look: a course tree, live numbers over an isometric 3D scene played step by step (hover or click any part), the step card with *good to know* and *what changed*, theory, practice and a lesson plan; levels rise gently from beginner to upper-intermediate, 80-minute lessons, a dark mode (`app/it/`, data in `content/it/`, checked by `tests/check_it.py`). **Computer literacy:** `pc.html` (home: *Axborot texnologiyalari → Kompyuter savodxonligi*): a 3D PC builder in the datasheet look of the owner's video (a white technical sheet, realistic parts, soft shadows, a framed figure): 18 drag-and-drop lesson steps from an empty board to the BIOS (opens at step 01, saved progress, required steps) ending with a show of how the PC works (power, data, airflow), *Ta'mirlash* (Repair: a built PC with one of 8 faults to find from its signs and fix), a test without hints checked on *Yakunlash*; parts with prices and what they do (`content/computer/pc.py`, checked by `tests/check_pc.py`; models in `app/computer/models/`).
- **Encyclopedia:** `encyclopedia.html` (home: pressing a subject card opens its volume; IT holds Computer literacy, System architecture and Cybersecurity): one 3D volume per subject, its topics inside as spreads (contents, thumb tabs per part, curling page turns, a list of all topics, each spread links to its lesson); clean pages, nothing floating (`app/encyclopedia/ency.js`, data built by `build/build_site.py`).
- **Website:** https://matqalqon.github.io/ (GitHub Pages, deployed by CI). Accounts run on Supabase once `settings/config.js` is filled in (`docs/ACCOUNTS.md`).

## Each topic has

- a 3D scene (three.js) you can rotate, with sliders, number inputs (type `0,8`, `1/3`, `pi/2`), draggable handles and curve layers you can focus, hide or drag aside;
- live readouts, each with a "?" that explains the symbol (`app/glossary.js`);
- four "missions": **why** (summary, history, real-life uses), **theory**, **worked examples** (at least 5; every answer verified with SymPy), **practice** (old quiz lessons and AI-generated problems);
- missions are panes in the center: why, theory, drawing (the scene), examples, practice; a card opens one mission alone (it fills the page), its "+" puts a second beside it; the side panels can be hidden; every topic opens with why alone (2D/3D shows only with the drawing); ⚙ settings (account, language, panels, text size); phones use one screen (portrait stacked, landscape like the desktop);
- topic 1.1 is a full 80-minute lesson (`content/topics/sections.py`): theory one subsection at a time, the left list driving the scene step, "taught" marks (only while its theory is on screen), practice from taught subsections only, 12 examples (two per subsection), every readout typeable (`parseC`);
- an AI helper (Claude inside claude.ai, deep links to ChatGPT, Gemini, Perplexity, DeepSeek and Grok elsewhere), photo/screenshot solving, voice questions and read-aloud;
- teacher locks: the teacher opens topics class by class (`docs/LOCKS.md`).

The website copy also has accounts (Supabase): a welcome card on the first visit, sign in with Google at `login.html` (no password sign-up; teachers on classroom boards sign in with email + a board code they make on their profile, for 85-minute sessions, `app/web/board.js`), an admin panel at `admin.html`, roles student / teacher / admin / blocked, progress synced per user, and live locks. Anyone signed in can create a class and teach it (students join with a code or `#join=` link; `admin.html?class=…`), so no teacher needs approval. See `docs/ACCOUNTS.md`.

## Commands

```bash
npm ci                                       # three, katex (pinned 0.16.9), esbuild, fonts (for the Android build and tests)
pip install -r requirements.txt && playwright install chromium
python3 tests/check_maths.py                 # all 167 worked examples + lesson checks + 225 quiz questions with SymPy (must print "0 failed", "FAILS: 0")
python3 build/build_site.py                  # -> dist/ (the website; index.html is one self-contained file)
python3 build/build_android.py               # -> android/app/src/main/assets/www/ (offline copy; needs dist/)
python3 tests/check_android.py               # the offline copy opens 1.1, 2.1, 2.2 from file:// with no network (runs in Build APK)
python3 tests/check_offline.py               # CI gate: a page seen once opens again with the network off (service worker app/web/sw.js)
python3 tests/check_physics.py               # Physics: every worked example, units, apparatus steps, three languages (must print "0 failed")
python3 tests/check_pc.py                    # Computer literacy: parts, prices, lessons, three languages (must print "0 failed")
python3 tests/check_it.py                    # IT courses: worked examples, quizzes, steps, three languages (must print "0 failed")
python3 tests/check_bio.py                   # the 3D body's data: organs, specialists, three languages (must print "0 failed")
python3 tests/check_site.py                  # CI gate: all scenes, every handle, typed values and readouts, mission panes x 3 languages, locks (exits 1 on failure)
python3 tests/check_accounts.py              # CI gate: Google sign-in (faked), profile, gate, progress sync, admin panel, live locks (fake Supabase)
python3 tests/tools/contact_sheets.py        # contact sheets of all 32 scenes to .shots/ (look at new scenes); other tools in tests/tools/
```

Tests run headless Chromium with SwiftShader WebGL. They route CDN requests to `node_modules`, so they need no network. Two console lines about fonts (`ERR_FAILED`) are expected. Build before running the browser checks: `dist/` is generated, not committed.

## Layout

Each folder has a README; the full picture, the build diagram and a glossary of code names (`MQB`, `MQ3`, `SC`, `K`, …) are in `docs/ARCHITECTURE.md`. Why each tool is used: `docs/DECISIONS.md`.

```
app/             runs in the browser
  kit.js         three.js stage: camera, auto-fit, helpers (tube, surf, arrow, label...), drag handles, curve layers, focus
  scenes.js      the 32 scenes (SC.<key> = {params, play, init, update, read})
  interact.js    adds handles and layers to every scene (ext('<key>', {...}))
  glossary.js    symbol names and meanings (regex → {uz,ru,en})
  app.js         the explorer UI: topic list, panels, number inputs, missions, teacher locks
  voice.js       voice questions (Web Speech API / Android bridge), read-aloud, screenshot paste/drop
  account.js     website accounts (Supabase): account chip, sign-in gate, teacher mode by role, live locks, progress sync
  shell.html     layout and CSS of the 3-column explorer (replaces the quiz page's home screen)
  quiz/template.html  the first version (quiz game): lesson player, AI sheet, I18N; the base page of the build
  web/           login.html (Google sign-in / profile), admin.html (students, topics, homework, settings), homework.html + hw.js + sw.js (homework), check.js (checks homework answers against the teacher's key), reader.js (reads homework files on the device: PDF, photos, Word, PowerPoint), common.js, loader.js (each subject's loading screen), nav3d.js (arrow keys + pad move every 3D view; every view keeps inside its border: near what the page showed, above the floor), still.js (a 3D view is drawn only when something changed), view.js (the clearest camera for a crowded step; labels never cover each other), chev.js (‹ › arrows drawn in the middle of their buttons), check.html (screen check for touch boards), guard.js (old-browser bar on every page), theme.js (light/dark theme on every page, ☾ / ☀ beside UZ RU EN), last.js (the last lesson opened on any subject: the home page's *Davom etish* tile)
  bio/           body.html + body.js: the 3D human body (BodyParts3D anatomy, realistic Sketchfab close-ups in models/detail/ with the chosen part lit, organ and specialist cards, 🎬 tour); organs.html + organs.js: the 3D organ library; dental.html: the dentistry section; biology.html + plant_stage.js: the course explorer
  encyclopedia/  encyclopedia.html + ency.js: one 3D volume per subject, the topics inside
  physics/       physics.html + phys_stage.js (the bench stage) + apps_mech/heat/elec/waves/quant.js (the apparatus, one per lecture)
  computer/      pc.html + pc.js: the 3D PC builder (Computer literacy); models/ (CC BY parts)
  it/            it.html + it.js: the IT courses (System architecture, Cybersecurity): the isometric step-by-step scene and its page
  history/       history.html + hist_stage.js + hist_styles.js + hist_styles2.js (the newer looks): the History explorer (Globallashuv, YOT), its 3D scenes (maps, timelines, battles) and their looks (no look more than twice a course)
content/         the textbook (Python data + SymPy checks)
  topics/        _base.py (symbols, CH, T(), M()) and ch1.py … ch7.py: each topic's T(...) then its M(...)
  physics/       base.py (T, PAGE, LAB, ST, EX, Q), sem1.py (+ mech.py, heat.py, elec.py), sem2.py (+ waves.py, quant.py): the Fizika lectures
  computer/      pc.py: the PC builder's parts, prices, lessons and checks (uz/ru/en)
  it/            arch.py (+ sd1–sd4), sec.py (+ sec26a–d), base.py: the IT courses' lessons (uz/ru/en)
  history/       glob.py, yot.py (the History topics), base.py (helpers), geo.json (maps, Natural Earth), geo_era.json (borders of past years, CShapes 2.0)
  bio/           plant_parts.py (Botanika drawing parts, overviews, stages), dental.py (the dentistry section, uz/ru/en, with sources), body.py (systems, specialists, the anatomy course) and organs.py (85 organs, uz/ru/en), library.py (the 3D organ library: 15 rich pages, the scan, models and neighbours for the anatomy pages), course.py (the biology courses, years 1–4), botany2.py (Botanika module 2), plants3d.py (the real plant models) and metodika.py (the Metodika theory slides), cells.py (the cell architecture section)
  quiz/          the 25 quiz lessons: lessons.py, lessons_extra.py, translations_sem1/2a/2b.py
build/           build_site.py (-> dist/), build_android.py (-> www/), quiz_data.py, extract_quiz_strings.py
settings/        the teacher's settings: config.js (Supabase URL + publishable key; empty = no accounts), locks.json (open topics)
tests/           check_maths.py, check_physics.py, check_site.py, check_accounts.py (CI gates), helpers.py, supabase_mock.js, tools/ (diagnostics)
supabase/        schema.sql: tables, roles, row-level security (run once in the Supabase SQL editor); functions/: hw-push (notifications); homework files are read on the device by app/web/reader.js
android/         Android Studio project (WebView wrapper, voice + clipboard bridge)
docs/            plan, architecture, decisions, CI, deployment, accounts, locks, content, AI/voice, Android, roadmap
tools/icon/      the app icon; subjects.py renders the home page subject icons (app/subject_icons.js)
tools/bio/       the anatomy models: mapping, packing (gltfpack/gltf-transform) and the library: drawn.py (the sketched organs) and thumbs.py (thumbnails)
tools/history/   geo.py: builds content/history/geo.json from Natural Earth; era.py: content/history/geo_era.json (borders of past years) from CShapes 2.0; iso2.py: content/history/iso2.json (two-letter country codes for the map labels); paint.py: the gallery pictures (Wikimedia Commons) for yot10
dist/, android/app/src/main/assets/www/   generated by build/, never committed (CI builds them)
```

## Rules

1. **Math must be correct.** Every new or changed worked example gets a `chk=lambda: ...` SymPy check. Run `python3 tests/check_maths.py` and keep `0 failed`. Never invent historical facts; mark anything uncertain for the teacher to check.
2. **Three languages, always.** Text is `(uz, ru, en)` tuples in Python, or `W(uz, ru, en)` / `{uz, ru, en}` in JS. Formula-only strings may be plain. Decimal comma in UZ/RU, dot in EN: write `0{,}5` inside LaTeX and `0,5` in labels; the build converts them for EN (`en_dec`, `fixDec`).
3. **Uzbek uses Latin script with `'` for oʻ/gʻ** (as in the rest of the app), not Cyrillic.
4. **Do not break the single-file build.** `dist/index.html` must stay one self-contained file. It loads only KaTeX (cdnjs), three.js and supabase-js (jsdelivr import map; supabase-js only when `settings/config.js` is filled in), `config.js` and Google Fonts.
5. **The Android copy cannot use ES modules** (WebView on `file://`). `build/build_android.py` bundles everything with esbuild. Keep it that way, or switch the app to `WebViewAssetLoader` first.
6. **Accounts are optional.** With `settings/config.js` empty, or inside claude.ai, the app must work as before. Permissions live in `supabase/schema.sql` (row-level security), never only in the page. Never commit a Supabase service-role or secret key.
7. **`window.claude.use(...)` exists only inside claude.ai.** It provides `sample` (Claude), `db` (shared + per-user storage) and `user`. Every use must handle `null` (website, APK, signed-out visitors). See `docs/AI_AND_VOICE.md` and `docs/LOCKS.md`.
8. **Values from AI, the database or files are never markup.** Use `textContent` or `B.esc()`.
9. **After any UI change, rebuild and run `tests/check_site.py` (and `tests/check_accounts.py` for account pages).** For new scenes, check them visually: `tests/tools/contact_sheets.py` writes contact sheets of all 32 scenes to `.shots/`.
10. **Changes reach `main` only through a pull request with green CI** (`docs/CI.md`). Work on a `claude/<topic>` branch, open a PR, fix it until Maths, Build and Browser tests pass. The website deploys only from a green `main`. Never disable or weaken a check to get green; fix the cause.
11. **Keep commits small and named by feature.** Never commit `node_modules`, `.build`, `.shots`, `dist/` or the Android `www/` (all in `.gitignore`).
12. **Every tool, library or service has an entry in `docs/DECISIONS.md`** (what, why, alternatives, expected result), and each top-level folder's README stays true. Update docs in the same change as the code.

## Known gaps / next work

See `docs/ROADMAP.md`. The most important:
- **Problem generator:** the teacher wants 10–20 *generated* practice problems per topic (randomised, verified), for students aiming at grades 4–5. Done for 1.1, 2.1 and 2.2 (`content/topics/gen.py`, Jira MAT-5); the other topics need their templates.
- **Accounts / live locks on the website:** done with Supabase (`docs/ACCOUNTS.md`); it needs the one-time setup there before it switches on.
- **APK:** builds in CI (`Build APK`); not yet tested on a real phone (voice, read-aloud, camera picker).
- **History texts (`M(...)` in `content/topics/ch*.py`):** written from general knowledge; the teacher should check them against the textbook.

## graphify

This project has a knowledge graph at graphify-out/ with god nodes, community structure, and cross-file relationships.

Rules:
- When graphify-out/graph.json exists, use the graph before your first grep, search or source-file read for a codebase question, and put this rule in every subagent prompt that explores code. For a precise structural lookup, run a terse `file:line` command — `graphify def NAME`, `graphify callers NAME` / `graphify callees NAME` (add `--depth 3` for callers of callers), `graphify chain FROM TO`, `graphify importers FILE`, `graphify tests NAME`, or `graphify outline FILE`; `callers` already cross-checks with rg, so do not grep again to confirm. Use `graphify query "<question>"` for a broad question about how a feature spans files. Read raw files only for the lines these commands point to. Use `graphify path "<A>" "<B>"` for relationships and `graphify explain "<concept>"` for focused concepts. When the answer is under a Markdown heading, `graphify section "<heading>"` prints that section's text, so the .md need not be opened. These return a scoped subgraph, usually much smaller than GRAPH_REPORT.md or raw grep output.
- If graphify-out/wiki/index.md exists, use it for broad navigation instead of raw source browsing.
- Read graphify-out/GRAPH_REPORT.md only for broad architecture review or when query/path/explain do not surface enough context.
- After modifying code, run `graphify update .` to keep the graph current (AST-only, no API cost).
- A committed graphify-out/graph.json is rewritten whole on every build, so a large diff to it in a pull request is expected. Do not flag it as churn or suggest skipping the graph rebuild or its hooks.
