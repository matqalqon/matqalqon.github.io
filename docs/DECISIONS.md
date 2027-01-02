# Decisions: what we use and why

Every tool, library and service in MatQalqon, with what it is, why it is here, what else could have been used, and what we expect from it. If you add or replace one, add or update its entry in the same pull request.

The constraints behind most choices:
- Students open it on **phones**, often on slow mobile internet; the teacher **projects** it in class.
- It must also run **inside claude.ai** as an artifact (one HTML file, no server) and **offline on Android**.
- One teacher maintains it, with Claude's help. Fewer moving parts beat clever ones.
- **The maths must be right.** A wrong answer in a textbook tool is worse than a missing one.

---

## three.js (3D scenes)
- **What:** a JavaScript library that draws 3D graphics with WebGL.
- **Why:** each topic is a 3D scene you can rotate, with draggable points. three.js has orbit controls, HTML labels (`CSS2DRenderer`) and everything for curves and surfaces. It is the most widely used WebGL library, so answers and examples are easy to find.
- **Alternatives:** Babylon.js (larger, aimed at games); Plotly or JSXGraph (plotting, but no free 3D scene building or custom drag handles); raw WebGL (far more code).
- **Expected result:** 32 smooth scenes on a mid-range phone. Pinned to 0.187.0.

## KaTeX (formulas)
- **What:** renders LaTeX formulas (`$\int_a^b f(x)\,dx$`) in the browser.
- **Why:** it is fast and renders without layout jumps, which matters on phones. Content is written in LaTeX, the language the textbook's formulas are naturally written in.
- **Alternatives:** MathJax (more complete, but slower and heavier); images of formulas (cannot be translated or resized).
- **Expected result:** every formula sharp at any zoom, in all three languages. Pinned to 0.16.9 everywhere (web, APK, tests).

## SymPy (checking the maths)
- **What:** a Python library for symbolic maths (algebra, limits, derivatives, integrals).
- **Why:** every worked example carries `chk=lambda: ...`, and every quiz question a machine check, that SymPy evaluates. A typo in an answer fails CI instead of reaching students.
- **Alternatives:** checking by hand (does not scale, and misses mistakes); Mathematica or Maple (paid, not usable in CI); numeric checks only (miss sign and exact-value errors).
- **Expected result:** `tests/check_maths.py` prints `198 worked examples and lesson checks, 0 failed` and `FAILS: 0` for 225 quiz questions on every change.

## Python for content and build
- **What:** the textbook content (`content/`) is Python data, and the build scripts (`build/`) are Python.
- **Why:** SymPy is Python, so a topic's text and the check for its answers live side by side in one file. The build then needs no extra language: it imports the content and writes HTML.
- **Alternatives:** JSON or YAML content (cannot hold a SymPy check next to the answer); Markdown files (same); a JavaScript build (would need a second copy of the maths checks).
- **Expected result:** editing a topic means editing one chapter file; the build and the check read the same data.

## No framework, one self-contained HTML file
- **What:** the website is plain HTML, CSS and JavaScript, built into one file, `dist/index.html`. No React, Vue or bundler on the web.
- **Why:** a claude.ai artifact must be a single file. One file also loads in one request on slow mobile internet and is trivial to host. The app grew from a single-file quiz page; a framework would mean rewriting it with no gain for students.
- **Alternatives:** React/Vue/Svelte with Vite (better for large teams, but needs a toolchain and cannot be one artifact file without extra work).
- **Expected result:** `dist/index.html` loads only KaTeX, three.js and (with accounts) supabase-js from CDNs, plus `config.js` and Google Fonts.

## Playwright (browser tests)
- **What:** drives a real headless Chromium from Python.
- **Why:** the risk is in the browser: a scene that throws, a handle that does not drag, an `undefined` in Russian. Playwright clicks, drags and reads the page like a student. It runs WebGL without a GPU (SwiftShader), so it works in CI. Tests serve three.js and KaTeX from `node_modules`, so they need no network.
- **Alternatives:** Selenium (slower, more setup); Puppeteer (JavaScript only; our tests share Python with the build); unit tests only (would miss most real bugs here).
- **Expected result:** `tests/check_site.py` and `tests/check_accounts.py` fail CI on any broken scene, handle, sheet, lock or account flow.

## esbuild (Android bundle)
- **What:** a very fast JavaScript bundler.
- **Why:** the Android WebView loads files from `file://`, where ES modules (`import`) do not work. `build/build_android.py` uses esbuild to turn three.js and the app module into one classic script. It is used only for the APK.
- **Alternatives:** Rollup or webpack (slower, more configuration); a local web server inside the APK with `WebViewAssetLoader` (would remove the need for a bundle, but changes the app; see `docs/ANDROID.md`).
- **Expected result:** the APK runs fully offline, identical to the website.

## Android: a WebView wrapper
- **What:** a small Android app (`android/`) whose screen is a WebView showing the offline copy, plus a bridge for voice and the clipboard.
- **Why:** one codebase for web and phone. Students without stable internet still get every scene and example.
- **Alternatives:** a native app (would duplicate all 32 scenes); a PWA (offline caching is less reliable on cheap phones and cannot add the voice bridge); Capacitor or Cordova (more tooling for the same WebView).
- **Expected result:** a debug APK from the `Build APK` workflow. Still to be tested on a real phone (`docs/PLAN.md`).

## GitHub Pages (website hosting)
- **What:** free static hosting from the GitHub repository.
- **Why:** the site is static files, the code is already on GitHub, and CI can deploy only after every check passes.
- **Alternatives:** Netlify or Vercel (also free, but one more account and service); a VPS (costs money and needs upkeep).
- **Expected result:** https://matqalqon.github.io/ updates a few minutes after a green merge to `main`.

## CI builds the site; built files are not committed
- **What:** `dist/` and `android/app/src/main/assets/www/` are generated by CI, not stored in git.
- **Why:** committed build output shows every change twice in a pull request, and someone always forgets to rebuild. Now the `Build` job makes the site once, `Browser tests` checks those exact files, and `Deploy website` publishes them.
- **Alternatives:** commit the build and have CI check it matches (what we did before; noisy and easy to get wrong).
- **Expected result:** pull requests show only real source changes.

## Supabase, with row-level security (accounts)
- **What:** a hosted Postgres database with sign-up / sign-in, used directly from the browser.
- **Why:** the website needs accounts, saved progress and live teacher locks, but has no server of its own. Supabase gives auth and a database on a free plan. Permissions are enforced in the database with **row-level security** (`supabase/schema.sql`), so a student cannot read others' progress or unlock topics even by editing the page.
- **Alternatives:** Firebase (similar, but NoSQL rules and Google lock-in); our own server (needs hosting and maintenance); no accounts (progress stays on one device).
- **Expected result:** accounts are optional: with `settings/config.js` empty the site works as before. The `Keep Supabase awake` workflow stops the free project from pausing. Setup: `docs/ACCOUNTS.md`.

## Classes instead of approving teachers
- **What:** anyone signed in can create a class and becomes its teacher; students join with a code or link. A class teacher controls only their class: open topics, taught marks, their students' progress (`supabase/schema.sql`, `app/account.js`, `admin.html?class=…`).
- **Why:** the owner wants the app to run itself, even with many teachers, without approving anyone. Tying teacher powers to a class removes the risk of a student "choosing teacher": a student who makes a class only teaches an empty class of their own. Content stays shared and fixed (one textbook), so nobody uploads material that would need checking.
- **Alternatives:** a role dropdown at sign-up (anyone could pick teacher and lock topics for everyone); the admin approves teacher requests (the owner would have to decide each one; built, then parked); verified school emails (Uzbek universities don't all have Google Workspace domains).
- **Expected result:** a teacher starts in a minute: sign in, create a class, share the code. The admin role only sets the site's default topics and blocks abuse. Limits: 5 new classes a day, 30 per account.

## Google sign-in for everyone (no password sign-up)
- **What:** students sign in with **Continue with Google** (Supabase's Google provider). There is no email + password sign-up.
- **Why:** with passwords, Supabase must send emails (to confirm the address, and to reset a forgotten password). Its built-in sender allows only about 2 emails an hour, and our own sender would need a mail service plus a domain set up just for this. Google has already confirmed each address, and nobody has a MatQalqon password to forget. Students sign in on their phones, which already have a Google account.
- **Alternatives:** email + password with a mail service such as Resend (needs a domain we control) or a Gmail app password (sends from a personal address); email + password without confirmation (fake addresses, and no password reset); magic links (still need emails).
- **Expected result:** a class can sign in at the same time, with no emails sent. The Android app cannot use it, because Google blocks sign-in inside app WebViews. Its sign-in page links to the website instead, and progress in the app stays on the phone. Setup: `docs/ACCOUNTS.md`, step 3.

## Board codes: email + code on classroom boards, 85-minute sessions
- **What:** a teacher who is signed in with Google makes a **board code** (8 random letters and digits) on his profile; on a classroom board he signs in with his email and that code. The session lasts 85 minutes, warns at 10, 5 and 1 minutes left, then signs out by itself (`app/web/board.js`).
- **Why:** the owner (2026-12-23): teachers move from room to room and teach on each room's touch board; typing a Google login on every board is slow, and a forgotten sign-in leaves an account open for the next class. A laptop over HDMI does not help, because touch needs a second (USB) cable. The code is Supabase's own email + password sign-in, so it needs no new service: Supabase stores it hashed and limits wrong tries, and the code is made only after a Google sign-in, so the email is already confirmed and no emails are sent. 85 minutes is one lesson pair.
- **Alternatives:** a QR code scanned with the teacher's signed-in phone (the owner: the board must work by touch alone); a short PIN (easier to guess or to read over a shoulder); remembering the board or detecting the laptop over HDMI (a web page cannot see cables or devices, and boards are shared).
- **Expected result:** a teacher signs in on any board in under half a minute, and no account stays open after the lesson. Setup: `docs/ACCOUNTS.md`, *Classroom boards*.

## The `claude.ai` copy
- **What:** the same single file, published as a Claude artifact.
- **Why:** inside claude.ai the app can use `window.claude.use(...)`: Claude for the AI helper, and a shared database for teacher locks, with no setup.
- **Alternatives:** none needed; it is the same build.
- **Expected result:** every use of `window.claude` handles `null`, so the website and the APK work without it (`docs/AI_AND_VOICE.md`, `docs/LOCKS.md`).

## GitHub organization `matqalqon` (repo `matqalqon.github.io`)
- **What:** the repository lives in a free GitHub organization named `matqalqon`, under the name `matqalqon.github.io`.
- **Why:** the website address then carries the project's name, not the owner's: `https://matqalqon.github.io/`. The owner did not want a personal name or account in any public link (the website, the privacy page, Google's sign-in screen).
- **Alternatives:** keep `itsjamaspage.github.io/matqalqon/` (shows the personal account); buy a domain such as `matqalqon.uz` (yearly fee, DNS setup). A domain can still be added later on top of the organization.
- **Expected result:** the site, the privacy page and the Google sign-in all use `matqalqon.github.io`. The owner's account stays the organization's owner, so nothing about permissions changes. GitHub redirects the old repository address.

## Our own parser for typed complex values (`parseC` in `app/kit.js`)
- **What:** about 70 lines that read what a teacher types into a 1.1 readout: 3+2i, 2,5−i, √13, π/3, 60°, 2(cos 60° + i sin 60°), √13·e^(i·33,69°), (1+i)^4, and the values exactly as the readouts show them ("π/3 (60°)", "arctg(2/3) ≈ 33,69°").
- **Why:** the textbook's notation (decimal comma, √, °, `cos π/3` without brackets, i written after the number) is not what general maths libraries read, and the single-file build should not grow by a library for one panel. It never runs `eval`.
- **Alternatives:** math.js (about 170 kB minified, needs its own rewriting of the notation); `Function(...)` like `parseNum` (no complex numbers, and it would run typed text as code).
- **Expected result:** `tests/check_site.py` types every 1.1 readout back as shown (the drawing must stay) and some new values (it must move).


## The 3D body: real anatomy meshes, and realistic close-ups of the main organs (`body.html`)
- **What:** the human body of the biology part (`docs/BIOLOGY_PLAN.md`) is a page of its own, `dist/body.html`, built from `app/bio/body.js`. It has 85 organs in 13 systems, each its own clickable object. Its text lives in `content/bio/` as `(uz, ru, en)` tuples. Two kinds of 3D model are used:
  - **The whole body: BodyParts3D** (DBCLS, CC BY-SA), the anatomy meshes of a real body, regrouped into the app's organs by `tools/bio/` and packed with gltfpack (meshopt) into `app/bio/models/{core,musc,skin}.js` (about 5 MB). A tissue shader (mottled colour, bumps, darkened creases) makes them look less like plastic. Small organs the data lacks (nerves, glands, lymph nodes, the uterus…) are drawn from three.js shapes.
  - **The chosen organ: a textured model by an artist** from Sketchfab, CC BY 4.0 (heart, brain, lungs, liver, stomach, intestines, kidney, uterus, pancreas, eye, ear, mouth and teeth, diaphragm, skull, spine), compressed with gltf-transform (meshopt + WebP) into `app/bio/models/detail/<name>.js`. It loads only when that organ is chosen, takes the place and size of the anatomy mesh, and its author and licence are on the organ's card.
  - The realistic eye model also replaces the plain eyeballs on the whole body, and a real bone surface (a tile from the scanned skull, `bone.js`) is projected onto every bone. No free textured full skeleton was better than BodyParts3D with this texture.
  - Models are base64 inside `.js` files so that the Android copy can load them from `file://`.
  - **The realistic organs also sit inside the whole body** (heart, lungs, liver, stomach, intestines, brain, uterus): each artist model is fitted to the box of its anatomy meshes (stretched at most ±20 % per axis) and its transform is baked into the geometry, so the body looks like one body, not a mix of sources. The anatomy meshes stay as invisible targets for the pointer. The diaphragm, kidney and pancreas models did not fit the anatomy (a cross-section, a wrong orientation, unnamed parts) and stay BodyParts3D in the body.
  - **The female body:** BodyParts3D is one male body, so a vertex-shader step reshapes it when ♀ is chosen: wider hips and pelvis, a narrower waist, ribcage and shoulders, the arms out past the hips, breasts (a new organ, drawn, with the skin shaped over them), a short urethra (clipped under the pubic bone) and the whole body about 6 % smaller. Picking still uses the unshaped meshes, a few millimetres off at most, except the overall size, which is a scale on the scene so picking follows it.
  - **Two views of the body:** 🦴 *Skelet* (the layers: bones, muscles, skin; a chosen organ is shown alone) and 🩻 *Shaffof* (see-through: a glass skin and every bone and organ a faint X-ray glow, while the chosen organ or system stays solid and glowing in its place).
  - **Blender was not used:** it does not run in the build environment (its Python module needs another Python version). The models are cleaned, simplified and compressed with gltf-transform (prune, simplify, meshopt, WebP, smaller textures) instead.
- **Why:**
  - The owner found drawn shapes "very poor" and then "plastic toys", and asked for organs that look like the realistic Sketchfab ones. BodyParts3D is free, accurate and split into named structures, so each organ can be lit, hidden or animated on its own. No free model of a whole body has photographic textures, so the realistic models are used one organ at a time, where they matter: alone on the stage.
  - Loading close-ups on demand keeps the first load small for phones (about 3.5 MB; the close-ups are 0.3–4.5 MB each).
  - **A page of its own:** the calculus explorer's layout does not fit a body with system and doctor lists and an organ card. Both pages use the same three.js version and `common.js`.
- **Alternatives:**
  - three.js shapes only (the first version, about 30 kB): light, but the owner rejected the look;
  - Z-Anatomy (CC BY-SA, Blender): the same BodyParts3D data, harder to convert;
  - paid or non-CC-BY Sketchfab models: not allowed to be redistributed in the app;
  - one realistic model per organ for all 84: free CC BY models exist only for the main soft organs, the skull and the spine. The rest (most bones, joints, glands, single muscles) stay BodyParts3D anatomy.
- **Expected result:** the whole body loads on a phone in a few seconds, a chosen organ shows alone as a realistic model, every model is credited (`app/bio/models/LICENSE.md`, the card, the line under the drawing), and `tests/check_bio.py` plus the `body` test in `tests/check_site.py` keep the data and the page in step.

## The 3D organ library: every organ, the scan, no pedestal (2026-12-21)
- **What:** the owner's 15 screenshots (2026-12-21) turned the atelier into the **3D organ library** (*3D a'zolar kutubxonasi*), inside *Biologiya* on the home page. Every organ of the body (83 of 85; the whole skin and the breasts are only on the body page) has a page:
  - the 15 realistic Sketchfab models as before (hotspots, facts, ▶ how it works);
  - 3 more Sketchfab models (CC BY 4.0) for organs whose atlas mesh is only a sketch: the thyroid with the larynx (also the parathyroids, from the side), the female pelvis with the uterus, ovaries and tubes, the shoulder joint with its muscles; the tongue uses the mouth model (`GEN_MODEL`);
  - every other organ as its BodyParts3D mesh in the body's tissue colours (with a fine mottling); small or hidden organs among their real neighbours, bones solid or soft organs as glass, cut to a box around the organ, the organ itself in its system's colour (`CONTEXT`: the elbow, hip and knee joints in their bones, the spinal cord in the spine, the pituitary in the skull, …);
  - a 🩻 **scan** (*Ichini skanerlash*) on every page: the organ's anatomy (`SCAN`) as X-ray glass on a dark screen with a sweeping scan line, plus the arteries, veins and (for the brain, spine, senses, bones and muscles) nerves that run through it, cut to the organ's box, with a legend. Tissue layers blend towards their colour (normal blending) so dense organs like the brain do not burn to white; vessels glow (additive).
  - No yellow sparks and no white pedestal disc: a soft shadow only. *Ask AI* opens the same AI chooser as the maths (the student's own AI first; `aiSheet` in `app/web/common.js`).
  - The organs the body page draws itself are exported once by `tools/bio/drawn.py` into `app/bio/models/drawn.js` (1.4 MB), so the library needs no body page.
- **Why:** the owner: "biblioteka organov is very limited, there should be more organs or all organs"; "show the veins and other things that cannot be seen … like MRT, for every organ"; "remove those yellow circles", "remove this white circle"; and, on the first anatomy pages, "this won't work, I need better and higher quality".
- **Alternatives:** a Sketchfab model for every organ (most small organs have no usable CC BY model: we rendered and rejected the tongue, larynx, salivary-gland, spinal-cord and knee candidates); real MRI volumes (not open for every organ, far too heavy for phones).
- **Expected result:** every page loads in seconds on a phone, the scan reads as a medical scan, and nothing looks like a toy; `tests/check_bio.py` checks the data (models, neighbours, thumbnails) and the `organs` test in `tests/check_site.py` the page.

## The home page is a page (2026-12-21)
- **What:** the logo opens the home page as a full page (`index.html#home`, the back button closes it), not a popup over the maths. Its *Fanlar* (subjects) holds **∫ Matematika** and **🧬 Biologiya**, which holds *Odam tanasi 3D* and *3D a'zolar kutubxonasi*. The body and library pages' logos lead there.
- **Why:** the owner: "a normal different page when pressed on the logo, with all topics and subjects", and "move the atelier inside biology and rename it".
- **Alternatives:** a separate `home.html` (would duplicate the account, class and progress logic that lives in the maths page).

## Specialists light up their organs; female body (2026-12-21)
- Whole-body specialists (anatomist, physiologist, pathologist, radiologist, …) now light up a set of organs on the body (`SHOW` in `content/bio/body.py`) instead of nothing.
- The female breasts are drawn as muscle (no skin shape, no nipples), shown with the muscles; the female groin is natural skin: when the body loads, the male parts are found once on the CPU (the skin a Laplacian smoothing has to move far), cut out of a female copy of the skin mesh and covered by a smooth patch of the same skin (rings smoothed with the edge fixed, a slight dome, the skin's own normals on the seam), with no darkening; the male body is unchanged. Darkening and an earlier reshaping in the shader were tried and dropped (a dark patch, then a box-like plateau, then folds); the realistic lungs are fitted a little smaller so they stay inside the ribs. The owner's wish (2026-12-21).
- **A better skin** ("skin is very bad quality … replace it with better quality skin which is more real", the owner): the skin mesh is now packed at the atlas's full detail (`tools/bio/pack.mjs`, `RATIO.skin = 1`, 0.64 MB instead of 0.2 MB) and drawn with a skin shader: warm mottled colour, fine pores, rosier face, hands, knees and feet, a rosy tint in creases, and light scattered under the skin (a warm wrap into the shadow side). While the skin is on, the thin structures and realistic models that poke through it (vessels, windpipe, larynx, thyroid, …) are hidden. We rendered realistic Sketchfab bodies first: the scans are of clothed people and the bare base meshes are untextured and in an A-pose, so they would not fit the skeleton.

## The organ atelier (`organs.html`) and the body tour
- **What:** a second biology page, `dist/organs.html`, after the owner's two reference videos (2026-12-21): a light "atelier" where one realistic organ stands on a pedestal (the same 15 Sketchfab models as the body's close-ups), with numbered hotspots on its parts, a facts card, a cross-section slider, favourites and search, and a ▶ *how it works* tour (steps with captions, the organ's own animation: the heart beats, the lungs and diaphragm breathe, the stomach and intestines move in a peristaltic wave, the eye looks around, signals spark over the brain, liver, kidney and pancreas). Its text is `content/bio/library.py` (`LIB`, `(uz, ru, en)`). On the body page a 🎬 *Sayohat* tour flies the camera up the see-through body (`TOUR`, pelvis → head) with a caption per organ, and organs with a 3D page get a *🔬 Batafsil 3D* link (`ALSO`).
  - Hotspots are placed by the build's data as a side (`f`/`b`/`l`/`r`) and a point in the organ's box; the page casts a ray onto the model, or takes the closest surface point when a thin part (a vein, the appendix) is missed, so they stay on the surface when a model is replaced.
  - The list thumbnails are rendered from the page itself by `tools/bio/thumbs.py` (112 px WebP in `app/bio/models/thumbs.js`, 85 kB), so they match the models.
  - The animations are done in three.js (scale, a vertex-shader wave, sampled glowing points) because none of the CC BY models has its own animation.
- **Why:** the owner wants organs to look and move like the first video ("cool designs and animations") and to see how they work, as in the second. A separate page keeps the body page fast and lets a phone show one organ large.
- **Alternatives:** animated paid models (not redistributable); a video per organ (heavy, not interactive, one language); putting the atelier inside `body.html` (too crowded, especially on phones).
- **Expected result:** every organ page loads in a few seconds, every hotspot sits on its part, the tour reads in three languages; `tests/check_bio.py` checks the data and the `organs` test in `tests/check_site.py` the page.

## Smooth 3D on slow devices: adaptive pixel ratio, throttled hover (2026-12-21)

- **What:** `body.js` and `organs.js` lower `renderer.setPixelRatio` in 0.25 steps (to 0.75 at least) after about 24 slow frames (over 26 ms), and the body's hover raycast runs from the frame loop at most every 90 ms on the latest pointer position. Antialiasing is on only when `devicePixelRatio < 1.5`; `preserveDrawingBuffer` is off.
- **Why:** the teacher found the body page laggy. A hover raycast against every model cost about 20 ms per mouse move, and the see-through mode is fill-rate bound (many transparent layers at 2x resolution).
- **Alternatives:** three-mesh-bvh for fast raycasts (a new dependency; throttling was enough); a fixed low resolution (blurry on fast machines).
- **Expected result:** smooth frames on school laptops and phones; full sharpness where the GPU can afford it.

## Theory as slides, not a scrolling sheet (2026-12-21)

- **What:** `app.js` (`thPaginate`, `thShow`, `thStep`) measures the theory sheet after it is drawn and cuts it into pages of whole blocks that fit the pane; only one page shows, with the buttons pinned to the bottom. It cuts again when the pane changes size, the fonts arrive, the "On the drawing" box changes, or an example's step outgrows its page.
- **Why:** the teacher works on an interactive board, where scrolling down is awkward; a slide-like page with *Davomi ›* is how lessons are shown there.
- **Alternatives:** fixed pages written into `sections.py` (breaks on every screen size and text size); CSS columns with horizontal scroll (no control over where a thought is cut).
- **Expected result:** each page holds finished thoughts and fits the screen; nothing changes where everything fits at once (phones scroll as before).

## Theory text that grows with its pane: CSS zoom from the pane's size (2026-12-21)

- **What:** `thFit` in `app.js` sets `--fz` on the theory pane from the pane's width and height (base 620 × 540 px, 1 to 1.4); the CSS multiplies it by the chosen text size (`--txz`) into `zoom`. The pages are cut after it (`thPaginate`).
- **Why:** on the classroom board and big monitors the theory stayed at laptop size, small and with few lines per slide; the teacher asked for text that fits the screen.
- **Alternatives:** `vw`-based font sizes (follow the window, not the pane, which shrinks when side panels open); fitting the font to fill each page exactly (text size would jump from page to page).
- **Expected result:** the same slide looks alike on a laptop and a projector; never smaller than before.

## Disease pictures as animated SVG (SMIL), not video or 3D (2026-12-21)

- **What:** `app/bio/dental_anim.js` draws each dental disease as a small SVG cross-section (enamel, dentin, pulp, gum, bone) with SMIL `<animate>` elements; the build inlines it into `dental.html`.
- **Why:** the teacher asked for an animation and a design for each disease. SVG is a few kB per picture, sharp on a projector, works offline in the APK, and needs no script to play. The closed cards pause theirs (`pauseAnimations`), and so does a reduced-motion setting.
- **Alternatives:** videos or GIFs (heavy, can't be translated, licences); a 3D scene per disease (too heavy for 13 cards on a phone); CSS animation of HTML shapes (harder to draw a tooth).
- **Expected result:** each card shows at a glance what the disease does to the tooth; the caption says what moves, in three languages.

## Dental diseases and treatments in 3D: one shared canvas, scenes built in code (2026-12-21)

- **What:** `app/bio/dental_stage.js` builds a small 3D scene for each disease and treatment from the same tooth outline as the 2D pictures (three.js `SVGLoader` shapes, extruded; the cut face shows enamel, dentin and pulp in the legend's colours) in its gum and bone, and animates it in a loop. One WebGL canvas serves all 23 cards: it moves into the card that is opened. The build inlines the file into `dental.html`'s module script (`/*DSTAGE*/`). The 2D tab keeps the SVG pictures.
- **Why:** the owner asked for 3D designs with proper animations for the diseases and the treatments. Building from the 2D outline keeps both views telling the same story; no model files to download or license. One canvas because browsers limit WebGL contexts (about 16) and a phone could not run 23.
- **Alternatives:** a downloaded model per scene (licences, megabytes, no control over the story); one canvas per card (context limit, battery); video (cannot turn, cannot translate).
- **Expected result:** each card opens on a moving 3D tooth that the student can turn; without WebGL the cards show the 2D pictures.

## The dentistry section (`dental.html`, 2026-12-21)

- **What:** a page of its own, text in `content/bio/dental.py` (uz/ru/en), built like the other biology pages. Two 3D models from Sketchfab (CC BY 4.0): *Inside my Tooth* by R-LAB (a molar cut open: tapping a part opens its layer; on the cut face the texture's colour tells enamel, dentin and pulp apart) and *Permanent Dentition* by the University of Dundee School of Dentistry (32 teeth from CT data: each tooth is named by its FDI number, found from where it sits in the arch). 2D diagrams stay as a second view (and the milk-teeth chart, which has no 3D model).
- **Why:** the teacher asked for a detailed, fact-based dentistry section, and then for 3D.
- **Facts:** every number comes from the sources listed on the page (WHO 2022 and 2015, IADT 2020, ISO 3950/FDI, Ten Cate's Oral Histology, the 2017 periodontal classification, the original papers for the history). Where sources differ the text gives a range or says "about".
- **Alternatives:** the BodyParts3D teeth of the body page (no layers inside, no single teeth); drawing a tooth by hand in three.js (less real).
- **Expected result:** a lesson-ready page; the viewers draw only while on screen, so the page stays smooth.

## Biology courses in their own page, built from data (2026-12-21)

- **What:** `biology.html` shows the biology courses of years 1–4 with the layout of the maths page (list, mission cards, theory slides, a drawing pane). Its data is `content/bio/course.py`; the build adds the anatomy topics (from `organs.py`) and the dentistry topics (from `dental.py`).
- **Why:** the owner asked for "the logic of the maths page" for biology, with university topics, theory only. A separate page keeps the maths explorer untouched ("don't touch Math yet") and reuses the biology data that already exists instead of copying it.
- **Alternatives:** adding biology topics to `app.js` (would change the maths page and its tests); one long page per course (the owner rejected scrolling).
- **Expected result:** every biology course can be taught like a maths topic, slide by slide, with a drawing beside it.

## Botanika scenes built in code, not downloaded models (2026-12-21)

- **What:** `app/bio/plant_stage.js` builds 17 scenes (cells, division, tissues, organs of the plant, plant groups, DNA) from three.js shapes, animated, with labels anchored to the parts.
- **Why:** these are textbook diagrams (a leaf section, a dividing cell), not photographs: few free realistic models exist, they would be heavy, and diagrams built in code can show exactly the parts the program names and animate the process (mitosis phases, water in the xylem).
- **Alternatives:** Sketchfab models (licences, size, wrong parts), 2D pictures only (the owner asked for 3D).
- **Expected result:** a light page (about 340 kB) where each topic's parts are labelled in three languages and move.

## Real plant models in the Botanika drawings (Sketchfab, CC BY 4.0)

- **What:** 31 real plant models (scans and careful models: lily, tulip, sunflower, maize, pine cone, carrot, a plant cell, …) shown as the "📷 Real" view of each Botanika topic's drawing; the animated code-built scene stays as "✏️ Diagram". Catalogue: `content/bio/plants3d.py`; files `app/bio/models/detail/p_*.js`.
- **Why:** the owner (2026-12-22): "I need real flowers here … plants that look like real, not generated flowers. And I want to continue creativity as well."
- **Alternatives:** only code-built plants (look generated, the complaint); AI image or 3D generation (not real, cannot be checked); photos (no 3D).
- **Expected result:** each topic opens on a real plant with labels pinned to its parts (by node name, extreme point or box fraction), chips to switch plants, the author and licence under it; the same pipeline as the organ models (gltf-transform metalrough for spec-gloss files, `tools/bio/glbimg.py`, gltfpack).

## Botanika drawings: a cut-away view, a 2D view and clickable parts (2026-12-22)

- **What:** `plant_stage.js` renders with physical materials, an environment map, soft shadows and neutral tone mapping. Every drawing has a ✂ cut (a clipping plane; real models get solid caps drawn with the stencil buffer, so the cut face looks filled, like an MRI slice) and a 2D view (an orthographic camera, toon colours and ink outlines). Labels are buttons: a part pressed in the drawing or in the right panel is lit and described (`content/bio/plant_parts.py`: a text for each part, a "what is happening" for each scene, the stages of mitosis and meiosis). The cell, mitosis, meiosis, stem, leaf and flower were rebuilt (`RoundedBoxGeometry` and canvas textures from three.js, nothing new to install).
- **Why:** the owner (photos, 2026-12-22): the scheme looked "like some 5th grader did this"; wanted 2D and 3D, an overview of what happens, parts you can press, and an MRI-like view of the inside of every plant.
- **Alternatives:** clipping without caps (the cut models look hollow); a second renderer for 2D (more code, two canvases); pre-rendered videos (cannot be turned or pressed).
- **Expected result:** a teacher can open a topic, press a part or a stage, cut the plant open and switch to a flat drawing for the board.

## Body page: the chosen part is lit inside a shared model (2026-12-22)

- **What:** when one realistic model stands for several organs (the windpipe, bronchi and both lungs in one model), the chosen part is lit and the rest becomes a faint ghost: by mesh name, and where one mesh holds two organs, by a clipping plane (left/right lung, windpipe/bronchi). Organs without their own close-up (lower jaw, ovaries, tubes, thyroid, parathyroids, nose) are shown lit inside the faint anatomy of their neighbours (`NEAR` in `body.js`). An organ in two systems (the diaphragm) keeps the list of the system it was chosen from. New close-ups (Sketchfab, CC BY 4.0): *Human Kidney* by neshallads (both kidneys with their vessels) and *Human Female Breast Anatomy* by docjana (lobes, ducts, fat, chest muscle). The thyroid is redrawn as two lobulated lobes and a curved isthmus; the pancreas close-up is glossier.
- **Why:** the owner (photos, 2026-12-22): the trachea, bronchi and lungs "show the same thing"; the kidneys and breasts looked wrong; the thyroid looked "like sausages" and the parathyroids like "4 balls" with no context; the app jumped from Muscles to Breathing.
- **Alternatives:** separate models for every organ (not available under a free licence); splitting meshes offline (a lot of manual work per model).
- **Expected result:** pressing any organ shows where exactly it is, inside what.

## Dentistry scenes on the realistic tooth (2026-12-22)

- **What:** the disease and treatment scenes of `app/bio/dental_stage.js` load the same *Inside my Tooth* model (R-LAB, CC BY 4.0) as the tooth viewer and show its cut face in its gum; the disease is drawn on that face (decay, a sick pulp, worn enamel). Scenes with several teeth in one jaw (bruxism, wisdom tooth, bridge) keep the drawn tooth. Caries has five 3D stages under the slider (its own canvas). The filling plays in five steps, one per line of *How it is done*: the badge shows the line and the line is lit in the card. The tooth viewer's layer colours are brighter, the layer under the mouse lights up, and a tap shows its name (phones have no hover). Scenes keep natural colours; the bright ones are for telling the layers apart.
- **Why:** the owner (photos, 2026-12-22): the scenes should look like the realistic tooth; the highlights were too faint; tooth parts needed names on hover; caries had no 3D; after the filling animation "I don't understand what happened".
- **Alternatives:** a separate model per disease (none free and consistent); video clips (not interactive, heavy).
- **Expected result:** one realistic tooth across the section, and each treatment readable step by step.
- **Botanika flower (same day):** the ✏️ Sxema flower is rebuilt as a lily cut lengthwise: the back half solid and the front half a faint ghost, six cupped petals with nectar spots, the ovary's cut face with ovules on the central line, a see-through style with the pollen tube growing inside it, and every label anchored in the flower's own frame (before, two labels floated above it). The owner: "3D designs in both photos still bad especially in the 1st photo".
- **Botanika root and tissues (same day):** the root is one tapered root tip with a cell texture (small dividing cells in the meristem, longer cells up the elongation zone), a translucent cap that sheds cells, root hairs that lengthen up the absorption zone, a side root breaking out, and the central cylinder that ✂ cut reveals with water rising in it. Tissues are one block, each tissue where it lies: skin with a stoma on top, collenchyma and parenchyma inside, a fibre bundle cut across, dividing meristem cells below. In 2D, see-through parts get no ink outline.

## Body page: realistic outer bodies (2026-12-22)

- **What:** the skin layer shows a sculpted male body and a female base mesh with her hair in a bun (Sketchfab, CC BY 4.0, credits in `app/bio/models/LICENSE.md`), fitted onto the BodyParts3D anatomy by `tools/bio/skins.mjs` (same height, centred, arms turned down about the shoulder to the anatomy's pose). The atlas skin stays as the fallback until they load.
- **Why:** the owner asked for the bodies to look exactly like their reference photos (a tanned, defined male base mesh; a slim female base mesh with nipples, and hair). Reshaping the male atlas skin in the shader could not reach that.
- **Update (2026-12-22, owner's photos):** the female is now "Study Human Female Sculpt" (Uladzislau), who stands flat; the first female model stood on tiptoe and bending her feet in `skins.mjs` deformed them. Her hair is scaled up 12 % so it covers the fuller head, and her scalp under it is painted hair-coloured. The male has genitals again: no downloadable CC BY male base mesh has them, so `maleGenitals()` in `body.js` draws them (adult proportions: ~9 cm, ~3 cm across) on the male skin material. Nipples are painted on both bodies at each chest's front-most point (`uNip`).
- **How:** their own material (the skin look, the female morph off, `REAL_SKIN`). Their shape is not the atlas's, so while the skin is opaque and nothing is chosen, the layers inside are hidden (they could not be seen anyway); choosing an organ, see-through or hiding the skin shows them as before.
- **Alternatives:** a stronger shader morph of the atlas skin (tried; the owner rejected it); MakeHuman bodies (CC0, but a heavy export step and no hair).


## Classroom touch boards: an old-browser guard and a screen check (2026-12-22)

- **What:** `app/web/guard.js`, a small plain script that the build puts inline at the top of every page, and `check.html` (`app/web/check.html`), a screen check page. The guard shows a bar in three languages when the browser lacks ES modules or import maps, or when a page script fails to parse or link. The bar links to the screen check. The screen check lists the browser, its version, touch points, pointer/hover media queries, WebGL, modules and import maps, and logs the events a finger sends on a test pad, a button and a slider, with a report to copy.
- **Why:** the owner's tutor said the university's big touch screens do not answer touches. In Chromium with real touch events at 1920 x 1080 everything works: taps on buttons, the topic list and mission cards, sliders, turning the 3D drawing, dragging handles, tapping and turning the body. The tests now cover that (`touch_board` in `tests/check_site.py`). Board browsers are often old built-in Android browsers. Those draw the page but run none of the modules, so every button looks dead. That fits "not working" better than a touch problem. The guard says so on the board, and the screen check tells us what the board runs.
- **Alternatives:** an import-map polyfill (es-module-shims). It would not help on its own, because three.js r187 also needs a recent browser. A classic-script build for old browsers like the Android one (esbuild, `--target=chrome80`) is the next step if the screen check shows an old browser that cannot be updated.
- **Expected result:** a board either works or tells the class to use current Chrome or Edge, and the report shows the cause.


## Dentistry scenes on the real teeth and mouth (2026-12-22)

- **What:** the 3D scenes of malocclusion, bruxism, wisdom tooth, fluorosis, periodontitis, oral cancer, halitosis, orthodontics, whitening and the bridge now use the real models already on the page: the 32-tooth scan (`dentition.js`) and the open mouth with tongue (`mouth.js`). Gums and bone are swept along the arch from each tooth's outline at gum height (`archWall` in `app/bio/dental_stage.js`); every tooth hangs on its own pivot, so it can be crowded, straightened, worn, tilted or replaced. Surface changes are shader hooks on copies of the materials: worn cusps (the cut shows yellow dentin), fluorosis flecks and brown stains, a red-and-white patch on the side of the tongue, a coat on the back of the tongue that the scraper clears.
- **Why:** the owner: "the animations suck and 3D models are very simple … they should look like real models with related animations." The old scenes used capsules and boxes.
- **How:** the models load on first use of such a scene (`opt.loadDent`, `opt.loadMouth`); until then, and if they fail, the drawn scenes stay. The others (caries, pulpitis, filling, root canal, crown, …) already used the real cut tooth.
- **Alternatives:** new Sketchfab models per disease (few are downloadable under CC BY, and each adds ~1 MB); sculpting meshes in code (what the owner rejected).

## Side panels that open and close; links out of the top bar (2026-12-22)

- **What:** `dental.html` and `organs.html` get ◧ ◨ buttons in the header that hide or show the left list and the right panel (kept in `localStorage`), as on the maths page. Their links (*Mouth and teeth 3D*, *Course (slides)*, *Body*, *Body 3D*) moved from the top bar into the right panel.
- **Why:** the owner asked for the maths page's layout on these pages (photos 17–20).

## Body page: the course tab as lectures (2026-12-22)

- **What:** the *Course* tab shows each of the 12 OAN1204 lectures as a card (number, title, what the lecture is for, a link to its slides in `biology.html`, its own organs). Lecture 1 (bone tissue) shows two long bones, lecture 2 (the skeleton) the whole skeleton; before, both listed the same 15 bones and the tab looked like *Systems*.
- **See-through:** the organs inside are drawn in their own colours at 30 % (before: 8 %, added light), so the mode is clearly visible on a projector.


## History: Natural Earth maps and one scene engine for maps, timelines and battles (2026-12-22)

- **What:** `content/history/geo.json`, made once by `tools/history/geo.py` from **Natural Earth** (public domain): country outlines (110m for the world, 50m cut to Central Asia), the region's rivers and lakes, and Uzbekistan's 14 regions (ISO 3166-2). `app/history/hist_stage.js` draws every History scene on one WebGL canvas with three.js. The scene kinds are a map (regional, Uzbekistan, world, globe), a timeline road, a diagram, bars, a hemicycle and battles. Each also has an SVG 2D view.
- **Why:** the owner asked for the maths layout with 2D/3D animations and animated battles, "realistic or close to it" from the start. Natural Earth is free to use with no credit required, but the page still names it. The map is drawn from data, not from images, so countries can rise and change colour one by one in both views.
- **Battles:** the units are instanced meshes: a few draw calls for hundreds of riders and foot soldiers. Each unit has a position per step and a mode (circle, rout, thin, leap, swap, fall), so the choreography is data, not code. The positions follow the sources named in the step captions (Arrian, Juvaini, Herodotus/Polyaenus, the lectures). They are schematic, and the page says so.
- **Alternatives:** Leaflet or MapLibre maps (tiles need a network and a key, and are 2D only); videos or GIFs (not translatable, not steppable, heavy); Cesium (far too heavy for phones).
- **Expected result:** every topic's lecture can be followed step by step on a projector or a phone, in three languages, offline in the APK like the rest.

## Homework: Supabase tables and storage, Claude reading pictures, Web Push (2026-12-22; the Claude reading was replaced on 2027-01-02, see the next entry)
- **What:** homework is stored in Supabase (tables and a private storage bucket, with row-level security in `supabase/schema.sql`); a Supabase Edge Function (`hw-read`) sends the uploaded pictures or PDF to Claude (the Anthropic API, model `claude-opus-5-6`, structured JSON output) and returns the tasks or the answers as text with LaTeX; another (`hw-push`) sends Web Push notifications.
- **Why:** the accounts already live in Supabase, so homework needs no second service. The API key must stay on a server: an Edge Function keeps it as a Supabase secret, and it downloads the files with the caller's own sign-in, so the same storage rules decide what each person may have read. Claude reads handwriting, printed tasks and PDFs in Uzbek, Russian and English and writes formulas as LaTeX, which the pages show with KaTeX. Web Push is the only way a website can notify a phone while it is closed.
- **Alternatives:** OCR (Tesseract) cannot read handwritten maths or write LaTeX; Mathpix reads maths but not the Uzbek text around it and costs per page; Firebase Cloud Messaging would add a second backend for notifications.
- **Expected result:** the teacher checks and corrects the reading before posting; corrections and remarks are kept in `hw_feedback` and sent with the next reading. Without the functions deployed, homework still works with typed tasks and answers.

## Homework read on the device: pdf.js, Tesseract.js, mammoth, JSZip (2027-01-02, MAT-48)
- **What:** `app/web/reader.js` reads homework files in the browser of whoever uploads them: PDF text with pdf.js (Mozilla), scanned pages and photos with Tesseract.js (Uzbek Latin, Russian and English language files), Word with mammoth, PowerPoint slides with JSZip, text files as they are. It splits the text at the task numbers (`1.`, `2)`, `3-masala`, `Задача 4`, `Task 5`). Each library loads from jsdelivr only when a file of its kind is read; the tests serve them from `node_modules`. The Claude API function `hw-read` was removed.
- **Why:** the owner's API credit ran out, and a free cloud tier (Gemini) has daily limits that many teachers would reach. Reading on the device costs nothing, has no limit, and the homework never leaves the device for reading.
- **Alternatives:** the Claude API (paid per page; removed at the owner's request); Gemini's free tier (daily limits, and free-tier uploads may be used by Google); a server running OCR (a server to pay for and keep up); Florence-2 or TrOCR in the browser (larger downloads, weaker on Uzbek and Russian).
- **Expected result:** printed pages, PDFs, Word and PowerPoint files read well; handwriting less so, which is why the teacher and the student always check and correct the text before it is saved. The next steps of MAT-48 add checking: the teacher's answer key for every subject, SymPy in the browser for maths and physics.

## Homework checked against the teacher's answer key, on the device (2027-01-02, MAT-48 step 2)
- **What:** `app/web/check.js` compares each handed-in answer with the key the teacher writes under each task (or reads from a file) and suggests a grade; the teacher confirms it. Test letters and numbers are compared exactly (decimal comma or dot, fractions, `\frac`, `2·10^3`), written answers by their words (apostrophes, case and word endings ignored), and, when the teacher asks, by meaning with a sentence model through Transformers.js (`@huggingface/transformers` 4.4.0, model `Xenova/paraphrase-multilingual-MiniLM-L12-v2` from Hugging Face, about 120 MB, kept by the browser). Measured on Uzbek, Russian and English pairs in the browser (2027-01-02), it separated the same sense (0.33–0.76) from other topics (0.19–0.33): an answer at 0.45 or more is marked *partly* (no unrelated pair reached it; a few same-sense pairs stay below and are left to the teacher), where multilingual-e5-small (same sense 0.80–0.97, other topics 0.81–0.88) and LaBSE (0.81–0.95 against 0.71–0.80) did not. It cannot tell a wrong fact on the same topic from the right one ("the lungs pump blood" against "the heart pumps blood": 0.85), so it only marks close answers *partly* for the teacher to read and never makes an answer right. The key is in its own table `hw_keys`, readable only by the class's teachers (row-level security), because students read the `homeworks` row.
- **Why:** the owner wants checking for every subject, free and without limits; the key is the reference, so nothing decides a right answer by itself. Numbers and letters are never judged by meaning, so the model cannot turn a wrong number right.
- **Alternatives:** a paid AI (removed at the owner's request); a cloud free tier (daily limits); a large model in the browser (gigabytes, slow on phones; step 5 keeps it optional for explanations only); words alone (misses answers written in another language or other words); multilingual-e5-small and LaBSE (measured above: they scored unrelated answers as high as the right ones).
- **Expected result:** tests, numbers and short answers are checked at once on any device; longer written answers get right / partly / wrong by their words, answers in other words are found by meaning and marked partly, and the teacher confirms every grade. Step 3 adds SymPy in the browser for maths and physics.

## "Student or teacher?" asked once, no approval (2026-12-23)

- **What:** the first sign-in asks once whether the person is a student or a teacher (`profiles.kind`); "teacher" makes the account a teacher at once, through the database function `choose_kind()`, which works only while the question is unanswered.
- **Why:** teachers signed up as students and the admin had to find and change them by hand. The owner chose trust over approving each teacher. Once only, so an account the admin turns back into a student cannot make itself a teacher again.
- **Alternatives:** the admin approves each request (built first, PR 59; the owner did not want to approve everyone); a teacher invite code (one more secret to hand out); teachers by e-mail domain (teachers use personal Gmail).
- **Risk, accepted by the owner:** a student who picks "teacher" sees every student's name, email and progress until the admin demotes them.
- **Expected result:** teachers are teachers from their first sign-in, without the admin.

## History: real 3D models and the real Tashkent (2026-12-23)

- **What:** the yot.5 scene (a voter on election day) uses real 3D models from Sketchfab under CC BY 4.0 (a classroom, scanned people by Renderpeople, a desk, curtains, the Oliy Majlis building and the Tashkent TV Tower), compressed with gltf-transform (meshopt + WebP) and packed as `app/history/models/<name>.js`, loaded on demand with three.js's GLTFLoader and MeshoptDecoder. The school is drawn in code (2026-12-23): the scanned school looked burnt, and drawing it lets the classroom stand inside it, so the voter walks in through the door. The city is the real Tashkent: a Copernicus Sentinel-2 image (10 August 2025, 10 m a pixel) as the ground and the view from space, the Overture Maps buildings (40 866, with their heights or floors) and streets (OpenStreetMap data, ODbL), and trees placed where the image is green. The camera comes down from space to the school; the CEC, the TV Tower and the Oliy Majlis stand at their real places. The parliament's steps happen in a drawn hall of the Legislative Chamber, 150 chairs taking the factions' colours.
- **Why:** the owner rejected drawn boxes ("too simple"), foreign buildings ("use buildings built in Uzbekistan") and asked for "real Tashkent from the map and from the space". Sentinel-2 is the sharpest free imagery; up close it blurs, so streets and trees are drawn on it from the map data.
- **Alternatives:** Google/Mapbox 3D tiles (need a key and a network, not usable offline or in the APK, terms forbid caching); OSM tiles (2D only); drawing the city by hand (not real).
- **Licences:** CC BY credits in `app/history/models/LICENSE.md` and a credit line in the scene; Copernicus credit; ODbL for the derived buildings and streets. The polling station's number and the district commission's place are illustrations.
- **Expected result:** a scene of about 11 MB (the city 3.6 MB) loaded only when yot.5 opens, offline in the APK; students see their own city.

## History battles: real soldiers and horses, baked into frames (2026-12-23)

- **What:** the four battles of yot.10 use two Sketchfab models under CC BY 4.0, a low-poly soldier with a walk cycle (Creative Mango) and a horse with walk, gallop and rest cycles (flairetic), packed as `app/history/models/soldier.js` and `horse.js` (meshopt, about 0.45 MB together). In the browser each kind of man (foot or riding; spearman, archer, hero; pointed helmet or not) is baked once into 11–13 frames of plain meshes (`troopKit` in `hist_stage.js`): weapons, shield, saddle cloth and the seated rider are added where the bones stand in each frame. A unit is then one instanced mesh per frame, and each man shows the frame of his own step, so hundreds of men cost a few draws. The tunic takes the side's colour, the shield and saddle cloth the flag's. The drawn figures stay if the models cannot load. Metal in the machine scene (yot.9) reflects a soft room (three.js `RoomEnvironment`), as brass and steel are black with nothing to reflect.
- **Why:** the owner found the drawn soldiers "too simple" and asked for Sketchfab models. Skinned meshes per man (a skeleton each) would be far too slow for 300 men on a phone; baked frames keep the real shapes and the walk.
- **Alternatives:** GPU skinning per instance (needs a custom shader and bone textures; more code for the same look); morph-target animation (needs the frames at build time, larger files).
- **Expected result:** armies of real-looking men and horses that walk and gallop when the battle moves, at the same frame rate as before.

## History maps: the borders of past years from CShapes 2.0 (2026-12-23)

- **What:** `content/history/geo_era.json`, made once by `tools/history/era.py` from CShapes 2.0 (Schvitz, Girardin, Rüegger, Weidmann, Cederman, Gleditsch; ETH Zürich and University of Konstanz, 2022), taken from the R package `cshapes` 2.0 (GPL >= 2). A map scene with `era='1914'` draws that year's states over today's map, each tinted and named, with today's borders faint. The Jadids' map (yot.11) shows 1914: Russian Turkestan, the Emirate of Bukhara and the Khanate of Khiva.
- **Why:** the owner asked for borders that change with time, from real data. CShapes is a peer-reviewed dataset of every state and dependency from 1886, with the dates each border held; it has the Bukhara and Khiva protectorates.
- **Alternatives:** aourednik/historical-basemaps (GPL-3.0) was tried first and rejected: its 1914 map has no Bukhara or Khiva at all, and its 1880 polygon of Bukhara leaves out the city of Bukhara. Drawing the borders by hand (not fact-checked). Before 1886 no such dataset is known; maps of earlier periods keep today's borders.
- **Licence:** the derived file stays a separate data file under the package's GPL (>= 2), with the source named in the file and on the map.
- **Expected result:** a student sees Uzbekistan's land as it was divided in the Jadids' time, not today's borders.

## Body: light copies of the models while the whole body is in view (2026-12-23)

- **What:** every large model of the 3D body (over 3000 triangles) gets a second index made by meshoptimizer's simplifier (`three/addons/libs/meshopt_simplifier.module.js`, shipped with three.js): about a third of the triangles, the shape within 0.5 % of its size, the same vertex buffers. It is built a few models at a time in idle time. The light copies are drawn while the whole body is in view or being turned; the full models when the camera comes close or an organ is chosen.
- **Why:** the owner found the overview "very laggy". The overview drew about 725 000 vertices in 179 models every frame, although at that distance the details are smaller than a pixel.
- **Alternatives:** simplified models made at build time (larger downloads: two copies of every model); a lower pixel ratio alone (already done, blurs the picture without cutting the geometry cost).
- **Expected result:** turning the whole body is smooth on school laptops and phones; close-ups keep every detail.

## Body: the see-through view uses the atlas's own skin (2026-12-23)

- **What:** in the see-through (glass) view the shell is the BodyParts3D skin, modelled around the same skeleton, instead of the realistic body used in the skeleton view.
- **Why:** the realistic body is another model whose legs and arms stand wider than the atlas skeleton's; through the glass both pairs of legs showed ("it looks like this person has 4 legs").
- **Alternatives:** bending the realistic body onto the skeleton (needs rigging, and its proportions still differ).
- **Expected result:** the glass shell holds the bones exactly.

## The globe's real Earth and the flags (2026-12-23)

- **What:** the yot.8 globe uses NASA's Blue Marble (day) and Earth at night (city lights on the dark side), both public domain, taken from the npm package three-globe (MIT) because Wikimedia answers this environment with 429; the flags pinned at the capitals are the SVGs of flag-icons (MIT). `tools/history/earth.py` packs them into `app/history/models/` (about 0.8 MB, loaded only by that scene).
- **Why:** the owner asked for the Earth "as it looks here" (a photo of the real Earth) and for the countries to be shown by their flags; a drawn Earth looked flat, and flag emoji show as two letters on Windows.
- **Alternatives:** our procedural relief (kept as the fallback while the picture loads); Sentinel-2 cloudless (licence forbids commercial use); drawing each flag in canvas (slow to get right for 36 flags).
- **Expected result:** a realistic Earth in a starry sky with the Milky Way, twinkling and shooting stars; each step raises the flags of the countries it names.

## The gallery's real pictures (2026-12-24)

- **What:** the museum hall of yot10's timeline hangs real paintings and photos from Wikimedia Commons (public domain or CC BY-SA 4.0), resized to 900 px WebP by `tools/history/paint.py` into `app/history/models/p_<key>.js`, loaded only when the hall is shown; `EV(..., img=PIC(key, aspect, caption))` in `content/history/` says which picture an event gets.
- **Why:** the owner asked for realistic pictures in the frames instead of the painted emblems; Commons has period art (Castagno's Tomyris, the Chingiznama, a portrait of Navoi) and free photos of the places.
- **Alternatives:** Sketchfab scans (none of these monuments); drawn portraits (the owner does not want drawn faces shown as real ones).
- **Expected result:** each frame takes its picture's shape with a plaque saying what it shows; credits are in `app/history/models/LICENSE.md`; an event without a picture keeps the painted emblem.

## The cells: real models, split into structures, drawn as soft clay (2026-12-24)

- **What:** `cells.html` shows five Sketchfab models (CC BY 4.0) instead of cells built from three.js shapes. `tools/bio/cells_prep.py` runs `cells_prep.html` in headless Chromium: it sorts each model's triangles into the structures of `content/bio/cells.py` by rules in `cells_spec.mjs`, removes duplicates, welds, then gltfpack (meshopt) packs one named mesh per structure. `app/bio/cells_stage.js` draws them with physical materials, a fine noise bent into the normals (a clay texture), three.js's GTAOPass (ambient occlusion) and soft shadows.
- **Why:** the owner found the code-built cells "very amateur" and asked for the cells of their reference video (realistic, dense, clay-like, deep soft shadows between the organelles). Real models carry that detail; naming the meshes after the structures keeps labels, picking and the card's thumbnails exact, and lets `check_bio.py` prove every structure on the card exists in the model.
- **Alternatives:** more detailed code-built cells (still far from the video); showing the models as they come (their parts are not named, and annotation pins and duplicated layers are in them); a full path tracer (too slow on phones).
- **Expected result:** five cells 400 KB–1 MB each that load in a second or two and look like the video; ambient occlusion is skipped where post-processing is not available.
- **Update (2026-12-24, the teacher's photos):** models chosen to look like the photos: a 3D-printed hexagonal plant cell, a cut-open animal cell and a human cell, the neutrophil with three colours of granule, and the neuron recoloured as a teaching model. A **cancer cell** is added: the blebbing surface of one model with the inside of the animal cell set into it by the new `mix` rule (nucleus enlarged, nucleoli added; marked for the teacher). The **DNA** is no longer a downloaded model. `cells_spec.mjs` builds it (`gen`) as the glossy bead model of the teacher's photo, to the measured size of B-DNA (2 nm across, 0.34 nm between pairs, 10.5 pairs per turn, backbones about 150° apart for the two grooves), with the bases of the insulin gene. Looks per cell: `shiny` (the DNA), `plastic` (plant, neuron) and `gloss` (cut cells).

## Botanika: processes as series of real models, life cycles as a botanical plate (2026-12-24)

- **What:** a topic whose real models are the stages of one process (each model in `content/bio/plants3d.py` has a stage text `d`) is
  shown as numbered slides with ‹ › and the stage texts in the side panel (`biology.html`, `isSer`); mitosis uses nine Sketchfab teaching
  models (jkane326, CC BY 4.0). The fern and moss life cycles are one scene (`plant_stage.js`, `fernCycle`): a parchment plate drawn
  on a canvas (rings of stages coloured by generation, meiosis and fertilisation marked) and, in front of it, each stage built in 3D
  with hatched "engraved" materials. The stage texts live once in `content/bio/cycles.py` and feed the stage list, the part
  descriptions and the theory slides.
- **Why:** the owner found the code-built mitosis "too simple" and asked for "better models"; a published series of stage models is far
  more detailed than anything built from primitives, and real models of each life-cycle stage (prothallus, sporangium, protonema) do not
  exist. For ferns and mosses the owner sent a vintage botanical illustration and asked for that design with the cycle "step by step in slides".
- **Alternatives:** one animated mitosis built from shapes (rejected twice); one model per topic (cannot show a process); a flat picture
  of the cycle (no 3D, no labels to tap).
- **Expected result:** each mitosis stage loads alone (about 650 KB); the plate is light (no files) and shows all 12 stages with labels.

## Botany: one plant at a time, "what / nature / importance", cut-away soil (2026-12-24)
- **What:** a topic with several real models shows one button per plant and one model at a time (the owner preferred that to a row
  of three); the "why" pane of Botanika is *what it is, its place in nature, why it matters* (`content/bio/about.py`); the monocot/dicot
  diagram stands in a cut-away block of soil under a painted sky (`soilCut`, `skyBack`, left out of the camera fit by `userData.nofit`);
  every model material is double-sided (`solid()`), so thin leaves are not see-through from behind; point-cloud scans (the maize) carry
  labels too.
- **Why:** the owner's photo batches 5–8. **Alternatives:** a row of all models (tried; refused), one combined scene (too small).
- **Expected result:** each plant large and clear, its own credit under it.

## History: the council of neighbours, the compass, every flag (2026-12-24)
- **What:** glob.1 no longer uses an extruded map or pillars: `STY.map.council` (a round hall, Uzbekistan's flag over the table, the
  neighbours' flags on the side where each lies; then the zones out to the ocean) and `STY.tl.compass` (a brass compass, the needle
  swings to each event). `flags.js` now holds every country's flag from flag-icons (MIT), keyed by ISO alpha-3 through `pycountry`
  (`tools/history/earth.py - <flag-icons>`). yot.6's stations are a real station building (Sketchfab, CC BY).
- **Why:** the owner (2026-12-24): "something else than pillars", "don't use this kind of maps"; the flags are also needed for yot.8
  (every recognising country). **Alternatives:** drawn flags (wrong details), a globe (used twice already in the course).
- **Expected result:** a scene that tells the same facts without a map, with true flags.

## History: yot.9 as a building site; real sky round the globe (2026-12-24)
- **What:** yot.9's Action Strategy is a building going up: a real office tower (Sketchfab, CC BY) revealed one fifth per area by a
  rising clipping plane, a real tower crane (KB-674, CC BY), in the real Tashkent (Sentinel-2, Overture) with the real TV Tower. yot.8's globe paints each lit country with
  its own flag (flag-icons, MIT) and uses ESO's Milky Way panorama (CC BY 4.0) as the sky.
- **Why:** the teacher rejected the mountain with two climbers, then the box building ("models, design and background are bad"),
  and asked for countries painted in their flags rather than flags on poles, without the blue ring, with a real space background.
- **Alternatives:** stacking separate storey boxes (looked like toys); a drawn starfield (rejected as not real).
- **Expected:** a realistic, readable scene; about 7 MB of models, loaded only when the topic opens.

## Physics: a pencil-hatched look for every apparatus (2026-12-24)
- **What:** a fragment-shader hatching (`hatch()` in `app/physics/phys_stage.js`): strokes in screen space whose density follows the lit
  brightness; a base board sized to the apparatus; automatic scaling (up to 2.2x) to fill the page; numbered tags drawn as pencil numbers
  (Caveat, Google Fonts) on SVG leader lines, their names printed as the figure's legend; boxes chamfered (RoundedBoxGeometry).
- **Why:** the teacher's reference (a white plaster-like apparatus drawn in pencil on an open book) and "too simple, too small,
  the right page is empty".
- **Alternatives:** a post-processing sketch filter (costlier on phones, blurs the text); hand-drawn textures per part (no shading).
- **Expected:** all 30 apparatus share the look at once; per-lecture detail is added next.

## History glob.1: a real globe and a real compass (2026-12-24)
- **What:** `STY.map.study` (an antique floor globe, Sketchfab CC BY, whose ball is replaced by a sphere painted from Natural Earth, with
  flags clipped to each lit country) and the compass timeline inside a real Victorian brass compass (Sketchfab CC BY).
- **Why:** the owner rejected the round council table and the lathe-made compass as too simple.
- **Alternatives:** a conference-room model (the CC BY ones found were a medieval hall or a plain box); another flat map (too many maps).
- **Expected:** glob.1 opens on a real object that turns to Central Asia, then the timeline on a real instrument.

- **Update (2026-12-24, batch 10):** the owner found the first globe model bad; it is now a Victorian floor globe (Rylae Shylna,
  CC BY, `vglobe.js`, 0.9 MB) with turned legs, a brass meridian and a horizon ring. Its ball is part of one mesh, so the painted
  ball is laid 0.8 % over it (centre and radius measured from the model's vertices).
## History yot.8: the organisations as a flag plaza (2026-12-24)
- **What:** `STY.sch.flags`: a granite plaza in the real Tashkent (Sentinel-2, Overture/OpenStreetMap), the Uzbek flag on a central pole,
  one pole per organisation; each step hoists that organisation's banner (its name and the date of joining, in text; no emblem is drawn)
  with the Uzbek flag beneath it.
- **Why:** the owner asked for the organisations "without maps or planets" (the solar-system scheme was rejected).
- **Alternatives:** drawn emblems (would be imitations of real logos); a conference table (rejected for glob.1 as too simple).
- **Expected:** the order of joining reads as a row of flags going up one by one.

## History yot.1: a jigsaw puzzle on a real table (2026-12-24)
- **What:** `STY.sch.puzzle`: a real wooden table (FlukierJupiter) in a real vintage living room (Oxygen3D), both Sketchfab CC BY;
  on it a 3 × 3 jigsaw with real cut knobs and sockets. The picture is the outline of Uzbekistan (Natural Earth) in the stripes of its
  flag; each piece is printed with its name. The title and "Xolis tarix" lie in place at the start; each step lifts one principle's
  piece from the table and lays it in; the last step shows the whole picture from above.
- **Why:** the owner rejected the temple of pillars and then a prism bench ("very bad design and models"); a puzzle reads at once as
  "the true picture is whole only when every principle is in", and it is in no other topic.
- **Alternatives:** the prism bench (built and rejected the same day); a library with books (books are already yot.2).
- **Expected:** one label at a time (the piece in flight), names printed large on the pieces, a bright room with real furniture.

## History yot.3: real desk objects (2026-12-24)
- **What:** in `STY.tl.calendar` the lamp, the cup and the pens are now Sketchfab models (CC BY): "vintage desk lamp" (Noah),
  "Cup of Coffee" (JoeDev) and "Fountain Pens" (Kai Xiang, its backing card hidden). They are packed with gltfpack like the other models.
  A spot light under the lamp's shade lights the calendar and the notepaper.
- **Why:** the owner asked for better lamp, cup and pen models, and said the lamp must light what it points at. The ones built from
  cylinders and lathes looked crude.
- **Alternatives:** keep the built ones and add detail (still crude); a whole office model (too heavy, and the calendar is the subject).
- **Expected:** a warm, bright desk where every object is a real model, at about 2.5 MB more for the page.

## Botany: a cotton branch built for the course (2026-12-24)
- **What:** `tools/bio/cotton.html` + `cotton.py` build the cotton of Botanika module 2, lecture 7 in three.js and export it as a GLB
  (gltfpack, 1.3 MB as base64): a woody branch with five open bolls, a green boll, a flower and three leaves, each part named for
  its label. The page credits it as built for the course, not as a Sketchfab model.
- **Why:** the owner sent pictures of the cotton they want (several open bolls on a branch, brown bur walls, a green boll, lobed
  leaves). The one CC BY cotton found, a single boll scan, is not that, and no openly licensed branch exists: Sketchfab, Objaverse
  (which holds Sketchfab's open models, the Smithsonian, GitHub and Thingiverse) were searched; the GitHub files are game props or
  have no licence, and the owner's pictures come from paid stores.
- **Alternatives:** keep the single boll (not what was asked); buy a store model (its licence does not allow republishing it in an
  open web page); a photo cut-out on a card (flat, and the owner dislikes 2D).
- **Expected:** the branch looks like the reference pictures: soft white locks with loose fibres at their edges, golden-brown walls
  between them, the parts a student must name (lock, bur, bracts, green boll, flower, leaf) labelled on it.

## Physics: glow, a result card and real desk models (2026-12-24)
- **What:** light where energy is (`halo()`, `pool()` and the glowing `flow()` in `app/physics/phys_stage.js`: a shared radial
  texture, normal blending so the colour tints the white paper), clear wire sheaths with the current inside, a NATIJA (result)
  card for every value, a pencil-outline-first reveal, and a real banker's lamp (Sketchfab, CC BY 4.0, `app/physics/models/`,
  credited in its LICENSE.md, loaded as `phys/m/lamp.js` with the same meshopt loader as History).
- **Why:** the owner's three reference videos: glowing current and liquids, the apparatus sketched then filled, the result shown.
- **Alternatives:** a bloom post-process (UnrealBloomPass): the white page is near the bloom threshold and would glow too, and it
  costs a full-screen pass on phones; additive sprites: invisible on white paper.
- **Expected result:** the same scenes, but the moving charge, heat and light read at a glance, and the result is always visible.

## Globallashuv: new looks and real models for the second queue (2026-12-24)
- **What:** real CC BY models from Sketchfab (credited in `app/history/models/LICENSE.md`): a $100 cash bundle (glob6), a round
  conference table and a leather office chair (glob10), a rigged dove (glob8, its pose baked into a plain white mesh). Three new map
  looks in `LOOK` (`hist_styles.js`): `peace` (doves fly the routes), `rail` (routes laid as track with the CHS2 locomotive on them),
  and the `parch` look made brighter. A new diagram style, `STY.sch.council`.
- **Why:** the teacher rejected the money, the flag plazas, the signposts, the castle and the repeated designs. Each scene now
  shows its subject (peace as doves, corridors as railways, organisations as seats at one table) and no look appears more than
  twice in the course.
- **Alternatives:** a real mud-brick fort for glob10 (tried; "this won't work, change the idea of a castle"); the dove's own
  animation clip (the skinned mesh did not draw reliably on the map, so the pose is baked); a cartoon conference-room model (too
  toy-like).
- **Expected result:** scenes that read at a glance, with no repeats, light and close enough to see the routes and labels.

## Globallashuv without maps: six new designs and four more models (2026-12-24)
- **What:** the map scenes of Globallashuv are replaced (`hist_styles.js`): `cards` (flag cards dealt on a round baize table,
  glob2 and glob8), `passport` (visa stamps pressed into an open passport, glob5 and glob6), `post` (letters flown into the
  pigeonholes of a post office, glob7 and glob12), `jigsaw` (flag pieces clicked into a tray, glob9 and glob13), `route` (one
  railway west to east, a station with a big flag for each country, the CHS2 locomotive and passenger cars running the step's
  stretch, glob14 and glob15) and `aral` (a cut-open diorama of the Aral basin: the rivers feed it, then turn into cotton fields,
  the water drops and the fishing boat is left on the dry seabed, glob10). glob1 and glob9 swap their bubble charts for `board`
  and `rank`. The port of glob5 is rebuilt with real CC BY models from Sketchfab: a ship-to-shore crane, a container ship and
  sea containers; the Aral uses a rusty fishing boat (all credited in `app/history/models/LICENSE.md`).
- **Why:** the teacher: "stop using maps... NO MAPS EVER AGAIN"; the gears were "not needed, make some kind of route"; the first
  Aral shore looked like "a swimming pool"; the port was "too simple".
- **Alternatives:** more map looks (rejected by the teacher); gears for the corridors (rejected); a flat shore for the Aral (looked
  like a pool).
- **Expected result:** no scene of the course is a map, and no design appears more than twice (`styles()` checks it).

## Computer literacy: a 3D PC builder in an illustrated style (2026-12-24)

- **What:** `pc.html` (home: *Fanlar → Kompyuter savodxonligi*): explore a built PC, 10 lessons with hints (where and how), then a
  test without hints, checked on *Yakunlash*. three.js with `OutlineEffect` and `MeshToonMaterial` (three tones) for the look;
  real Sketchfab CC BY models (`app/computer/models/LICENSE.md`), packed with gltfpack as in the other subjects.
- **Why:** the owner's PDF spec and reference video ("LEARN ARDUINO": cream blueprint, isometric parts, lessons strip, inspector).
  The first, realistic render was "not good enough, I want the style to be like" the reference, so the parts are drawn flat with
  ink outlines and a long lens. The owner asked for a bigger motherboard: on the bench it is 1.9x and it shrinks to real size in the case.
  Current parts (Intel Core Ultra 9 285K on Z890, DDR5-6000, PCIe 5.0 SSD, RTX 5090, 1000 W PSU) as the owner asked for the latest ones.
  Prices: launch prices from Intel and NVIDIA; the rest approximate December 2026 street prices (DDR5 is high because of the memory
  shortage, Tom's Hardware); marked "≈" on the page, for the teacher to check.
- **Changed 2026-12-29:** the owner sent a video of a technical-datasheet page and asked for that look: "more precise, looks more real and mature"; the toon look "was looking a little bit off". `OutlineEffect` and `MeshToonMaterial` are gone. Every part uses `MeshStandardMaterial` (metal or plastic chosen from its colour, the models' own maps kept) under a RoomEnvironment map, a key light with soft shadows and a fill light, on a white dotted sheet. The page is styled as a datasheet with a figure caption and a camera readout, in our own branding. Round 2: a canvas PCB texture in board millimetres (UVs projected from the board), printed decals on the model's chips (captured before the static merge), and three.js `GTAOPass` + `OutputPass` (EffectComposer, in three's examples) for ambient occlusion. AO is used only on a real GPU of a non-touch computer (phones and the tests' SwiftShader draw without it; `?ao=1`/`?ao=0` forces it). Alternative: baking AO in Blender, but the parts move between the bench and the case, so a screen-space pass fits.
- **Alternatives:** photoreal PBR (rejected by the owner); hand-modelled primitives (crude); a 2D drag-and-drop picture (no 3D).
- **Expected result:** students learn where each part goes and why, then build one alone; any order is allowed in the test, and
  mistakes are only shown at the end.


## Home page subject icons rendered from the project's 3D models (2026-12-25)
- **What:** `tools/icon/subjects.py` renders the five subject icons with three.js in headless Chromium (the same models the pages use:
  a formula surface for maths, the DNA model, the Kalon minaret, the compass, the PC builder's assembled computer) and writes
  `app/subject_icons.js` (WebP data URLs, about 55 KB in all) and `app/icons/*.png`.
- **Why:** the owner found the emoji icons "very simple and amateur" and asked for 3D models. Rendering our own CC BY models keeps the
  credits already in place and the home page one file (the icons are inlined by `build/build_site.py`).
- **Alternatives:** icon fonts or stock icon packs (not 3D, and licences to check); live three.js scenes in each card (five WebGL
  contexts on the home page, slow on phones).
- **Expected result:** sharp 3D icons on 2x and 3x screens with no extra request; re-run the tool when a model changes.

## graphify: a code map for Claude, to read fewer files (2026-12-25)
- **What:** graphify (Graphify-Labs/graphify, PyPI `graphifyy`) parses the code with tree-sitter into a graph
  (`graphify-out/graph.json`): functions, files, imports, calls, Markdown headings. Claude asks it (`graphify query`, `def`,
  `callers`, `section`) before opening files. Installed for this project only: `.claude/skills/graphify/`, `.claude/settings.json`
  (hooks that point Claude to the graph before a search or a file read), a section at the end of `CLAUDE.md`, and `.graphifyignore`
  (leaves out the 3D models, maps and pictures).
- **Why:** the owner asked for it to spend fewer tokens; the project is large (356 files, models of several MB each).
- **How it runs:** code only, locally, no AI calls and no key. `graphify-out/` is not committed (3 MB, rewritten whole on each
  build); the cloud environment's setup script installs graphify and builds the map at each session start (about 7 seconds).
  CI and the website do not use it.
- **Alternatives:** grep and reading files (what we did; costs more tokens); committing the graph (large diffs on every change).
- **Expected result:** answers to "where is X / what calls Y" from a few hundred tokens of graph output instead of whole files.

## One way to move every 3D view: arrow keys and an arrow pad (`app/web/nav3d.js`, 2026-12-26)
- **What:** a small classic script, inlined by `build/build_site.py` into every page after the loader. Each page hands it its three.js
  OrbitControls (`MQNAV.add(controls, {floor, keys, pad, THREE, scene})`). Held arrow keys (while the pointer is over the view or it was
  clicked last) and, on phone screens only (owner 2026-12-27; width up to 900 px or height up to 500 px), a pad of four buttons in the lower right of the view (as in phone apps; lifted, or moved to another corner, only to clear what is there) move the camera and its target together, smoothly, for as long as
  they are held (it starts gently and speeds up). The view stops at its floor (a fixed height, or `'auto'`: the wide surface under it
  found by a ray, else the bottom of the scene) and never moves so far that what it showed leaves the picture.
- **Why:** the owner found moving around hard ("it is moving by some pixels, it should move smoothly until user stops pressing";
  "no need to go under the surface"; "apply these navigation and buttons to all subjects and topics"). One script keeps every page the same.
- **Alternatives:** OrbitControls' own `listenToKeyEvents` (moves a fixed step per key repeat, the jerky movement the owner disliked, no
  floor, no pad); a copy in each page (eight copies to keep in step).
- **Expected result:** the same smooth movement on maths, history, physics, the biology pages and the PC builder, by keyboard, mouse or
  finger; slide arrows still turn slides when the pointer is not over a 3D view.

## History theory pictures: WebP files read by the build itself (2026-12-28)
- **What:** the theory slides of History show pictures from the teacher's presentations (`app/history/theory_img/*.webp`). The build reads each one's width and height from its WebP header (`_webp_size` in `build/build_site.py`, about ten lines), puts the aspect ratio on the `<img>`, and copies the folder to `dist/hist/th/`.
- **Why:** with the size known in advance the page can tell, before the picture loads, whether a slide fits the projector screen, and shrink the text or the picture until it does. Reading the header needs no library, so CI installs nothing new.
- **Alternatives:** Pillow in the build (it is not in `requirements.txt`, and adding it only for a size would be a heavier dependency); sizes typed by hand into `IMG(...)` (they would drift when a picture is replaced); no sizes (the slides would jump and overflow while pictures load).
- **Expected result:** every theory page of Globallashuv 1–5 fits a 1280×720 projector in uz, ru and en, with its picture beside the text (under it on a phone), and the build fails if a picture is missing or a block lacks a language.

## History theory charts: drawn once with Pillow, one picture per language (2026-12-28)
- **What:** `tools/history/charts.py` draws the charts of Globallashuv 8–15 and YOT 1–12 (trade lines, timelines, bars, tables of marks, hubs, a regions map, rank tracks) from the figures in the lectures, with Pillow and the Inter font, and saves one WebP per language (`g8_savdo_uz.webp`, `_ru`, `_en`). `IMG(k, cap, per_lang=True)` makes the page load the one for its language and lay it across the slide, the text under it. The method follows the dataviz rules: one hue per series in fixed order, thin marks, direct labels, a recessive grid, the source on the chart; the palette passed the validator.
- **Why:** the owner wants pictures, not dry text, and topics 7–15 have no presentations; a chart of the lecture's own numbers is a picture that is true. Words on a chart must be in the reader's language, so each language gets its own file. Pillow runs only in the tool, on the developer's machine; the build only copies the files, so CI installs nothing.
- **Alternatives:** charts drawn live in the page (SVG or the 3D stage: the theory slides measure their pictures before they load, and the animations already have their own charts); one picture with three languages on it (cramped and hard to read on a projector); photographs from the web (licences to check, and they would not show the figures).
- **Expected result:** every chart reads at 1280×720 in uz, ru and en without labels touching, and each theory page with a chart still fits the screen.

## Live locks: the live channel plus a 6-second check (2026-12-28, Jira MAT-3)
- **What:** `app/account.js` keeps the Supabase Realtime subscription to the class (or `site_config`) and also reads the row again every 6 s while the page is visible, and at once on `visibilitychange`, `focus` and `online`.
- **Why:** the ticket asks that a lock reaches a student's phone within 10 s without a reload. A phone that sleeps or changes networks can drop the websocket without an error, and then no live message arrives; the check needs no new service.
- **Alternatives:** Realtime alone (fails silently on phones); re-subscribing on channel errors only (does not catch a socket that looks open); a push notification (needs permission and is slower).
- **Expected result:** one small query per student every 6 s during a class (a few hundred a minute for a full group, far under the free plan's limits), and every phone shows the teacher's lock within 10 s.

## Generated practice problems: templates in Python, a checked bank in the page (2026-12-28, Jira MAT-5)
- **What:** `content/topics/gen.py` holds templates for 1.1, 2.1 and 2.2 that make problems from small random numbers. The build draws a bank (6 per template, fixed seeds) into the page; the page shows 12 at a time and draws a new set on request. Each problem keeps the problem itself as a SymPy expression (`val`), and `tests/check_maths.py` checks the stored answer, or that exactly one choice is right, against it.
- **Why:** the ticket asks for 10-20 problems per topic, mixed choices and typed answers, each answer checked by SymPy with 0 failed. Generating in the page could not be checked by SymPy; a checked bank keeps that guarantee and still gives a new set each time.
- **Alternatives:** a JavaScript generator (no SymPy check); problems written by hand (not new each time); AI-made problems (the existing button stays, but they are not checked).
- **Expected result:** 162 checked problems now; more topics add their own templates to `TEMPLATES`.

## Offline after one visit: a service worker and a page that saves itself (2026-12-28, Jira MAT-8)
- **What:** `app/web/sw.js` answers from a cache when there is no network (pages: network first; the pinned CDN files and the site's own files: cache first, the site's refreshed in the background; Supabase never cached). `app/web/offline.js`, inline on every page, registers it and, after the page has loaded, saves the page and every file it loaded (from the browser's resource list) into that cache.
- **Why:** the ticket asks that the site opens in flight mode after one visit. A service worker does not see the requests of the first visit (it starts during it), so the page saves its own files; the pages are single files, so a short list covers them, and no precache list has to be kept by hand.
- **Alternatives:** a build-time precache list (Workbox: a new tool and a list of every model, megabytes the student may never open); caching only in the service worker (the first visit would not be saved); the Android app (already offline, but not every student installs it).
- **Expected result:** a page and its drawings open offline after one visit; a deploy still shows at once online, because pages come from the network first. Only what was seen is saved.

## Physics theory pictures: cut from the teacher's presentations once, by a tool (2026-12-28)
- **What:** `tools/physics/theory_img.py` cuts the pictures of the Physics theory slides (`app/physics/theory_img/*.webp`) out of the six presentations. Their figures are mostly drawn shapes, so each presentation is rendered to pages (LibreOffice to PDF, `pdftoppm`) and the figure is cut by a box written in the tool; photos inside a slide are taken from the `.pptx` itself. The build reads each picture's size from its WebP header (as for History) and puts a wide picture with a long text on a page of its own.
- **Why:** the owner wants the teacher's own pictures in the theory, and a rendered page is the only way to get the drawn figures. The cut boxes live in the tool, so a picture can be cut again the same way; LibreOffice and Pillow run only on the developer's machine, and CI installs nothing new. The presentations are the teacher's files and are not committed.
- **Alternatives:** screenshots by hand (cannot be repeated or checked); redrawing the figures (slower, and not the teacher's); the whole slides as pictures (their text would repeat the theory, too small on a board).
- **Expected result:** every picture is sharp on a 1920×1080 board, each theory page fits the screen in three languages, and a tap shows a picture full screen.

## Touch boards: one small script on every page instead of restyling every control (2026-12-28)
- **What:** `app/web/touch.js`, put inline on every page by the build (like `guard.js`, plain old JavaScript). With a finger, a tap that lands on nothing clickable but within 14 px of exactly one control is sent to that control; two equally near controls get nothing, and a tap on a 3D view is left to the view. A long press on a control or a 3D view no longer opens the browser's menu (text and pictures keep it).
- **Why:** the pages already use pointer events, so taps and drags work; what fails on a board is hitting a 17–24 px control with a finger. One script covers every subject, now and later, without changing how the pages look with a mouse.
- **Alternatives:** larger controls on every page under `(pointer: coarse)` (many separate styles to change, and layouts tuned for the projector would move); a touch library such as Hammer.js (gestures the pages already handle with pointer events).
- **Expected result:** `touch_board` in `tests/check_site.py` passes with real touch events at 1920×1080: a tap beside the maths "?" opens it, and physics, history and the PC builder work without a mouse.


## Turning all the way round: OrbitControls with a moving "up" (2026-12-28)
- **What:** `app/web/turn360.js` (`MQ360(controls, {sides})`), put inline on every page. It removes the azimuth limits, opens the polar angle to 0…π and, when the view comes within about 25° of a pole, re-bases the controls' "up" to the camera's own screen-up, so the drag carries on over the top instead of stopping. `MQ360.level()` sets "up" back when a view is reset. Pages whose world must stay level (history maps, the physics desk) only lose their side limits.
- **Why:** the owner: "I can't turn around in 360 degrees … make it possible to see all 3D views in 360 degrees". OrbitControls clamps the polar angle to stop the view flipping at the poles; moving "up" with the camera removes the flip without losing the bounded zoom and pan the owner asked for earlier.
- **Alternatives:** TrackballControls (turns freely, but rolls the horizon and has no damping or bounds like the pages' OrbitControls set-up); ArcballControls (a new control on every page, with its own gestures for teachers to learn).
- **Expected result:** every 3D view (maths, body, organs, dental, cells, plants, physics, history globe, PC builder) can be turned all the way round with the same mouse and touch gestures as before.

## Full-screen pictures: one viewer with wheel, Ctrl and pinch zoom (2026-12-28)
- **What:** `app/web/zoomview.js` (`MQZOOM`), inline on every page: any `img[data-zoom]` opens full screen; the wheel and Ctrl + wheel zoom at the cursor, Ctrl +/−/0 and the − 100% + buttons too, two fingers pinch, one finger or the mouse drags, a double tap gives 2.5×, a tap beside the picture or Esc closes it.
- **Why:** the owner could not zoom the teacher's presentation pictures with the mouse, Ctrl or a touch screen; the physics and history pages each had a simpler copy of the viewer.
- **Alternatives:** the browser's own zoom (zooms the whole page, and Ctrl + wheel is taken by the page); a library such as PhotoSwipe or Panzoom (a dependency for 200 lines of code).
- **Expected result:** `touch_board` checks wheel, Ctrl + wheel and a two-finger pinch on a physics picture.

## Units in the physics examples: a "?" made from a table, not written by hand (2026-12-28)
- **What:** `app/physics/units.js` finds a number followed by a unit in the examples' questions, solutions and answers (`unitMark`) and adds a "?" that shows the unit's name, the quantity it measures and its value in SI units, in the reader's language; it is built from base units, SI prefixes and a table of compound units.
- **Why:** the owner asked for a "?" on every unit with its meaning on hover. A table covers every example now and later, and its conversions are exact by construction.
- **Alternatives:** marking units by hand in `content/physics/` (hundreds of edits, easy to miss one); the glossary's symbol regexes (they explain symbols, not units with prefixes).
- **Expected result:** about 80 kinds of units are explained in each language; text that only looks like a unit (a lone letter) is left alone.

## Movement on the theory pictures: a canvas over the picture, driven by a small spec (2026-12-28)
- **What:** `app/web/picmotion.js` (`MQPM`) on the physics and history pages lays a canvas over every theory picture and draws, each frame, the parts its spec lists (`app/physics/pic_spec.js`: gas molecules, a gauge needle, a body on a path, a pendulum, a point going round, a graph drawn from its start, a bar that stretches, arrows marching along a force, formula boxes lit in turn), placed in % of the picture. A picture without a spec (the photographs) pans and zooms slowly inside its frame. A ⏸/▶ button stops and starts each picture; only pictures on screen are drawn.
- **Why:** the owner wants the presentation pictures to move so students see what happens, playing by default and stoppable by a student or the teacher. The pictures are the teacher's own, so the movement is laid on top of them instead of redrawing them; a spec of numbers keeps 47 pictures in one short file.
- **Alternatives:** animated GIF or video files made from each slide (heavy, no stop button per picture, and no picture-specific motion without redrawing); CSS animations on HTML overlays (no clipping to the vessel, no particles); Lottie (a dependency and an authoring tool).
- **Expected result:** every theory picture moves until its ⏸ is pressed; `check_site` checks the canvas, the button and that pressing it stops the drawing.

## The IT courses: one data-driven isometric engine instead of a scene per lesson (2026-12-29)
- **What:** `app/it/it.js` draws every lesson of System design and Cybersecurity from data (`content/it/`): parts (`N`), steps (`ST`) with animated links, badges and labels, on an orthographic three.js camera over a paper grid; `it.html` is the layout of the owner's reference video.
- **Why:** the video's lessons are all "parts and the messages between them" (CPU and memory, servers and queues, attacker and firewall), so one engine fits all 17 lessons, and a new lesson is text only. The owner asked for hover and click on everything, short plain texts, and no overlapping labels: the engine places each label in the first free spot and the browser check proves it on every step.
- **Alternatives:** a hand-built scene per lesson, as in History and Physics (richer, but 17 scenes would take weeks and drift in style); 2D SVG diagrams (lighter, but the owner asked for interactive 3D); a diagram library such as Mermaid (no 3D, no animation per step).
- **Expected result:** a lesson is added by writing `content/it/*.py`; `tests/check_it.py` recomputes its examples and checks its texts; `check_site.py` plays it.


## The IT courses' facts: MIT OpenCourseWare lecture notes (2026-12-29)
- **What:** Cybersecurity follows the lecture notes of MIT 6.858 *Computer Systems Security* (Fall 2014); System design takes every fact from the lecture outlines of MIT 6.033 *Computer System Engineering* (Spring 2018), plus a few named primary sources (the nginx load-balancing documentation, The Twelve-Factor App, Little 1961, the OWASP Top 10 for LLM Applications 2025). Each lesson lists its sources with links; the course lists the MIT course and its licence.
- **Why:** the owner asked for free MIT courses and "all should be fact proven, nothing created out of nowhere". MIT OCW is free, stable and licensed CC BY-NC-SA 4.0, which allows a non-commercial, attributed adaptation like ours. The lessons are written in our own words, fitted to students in Tashkent (examples with sums, names and places from here), and every number is recomputed by `tests/check_it.py`.
- **Alternatives:** newer MIT terms (6.1600, 6.5660, 6.1800) publish fewer notes on OCW; textbooks (not free to adapt); general web articles (not reliable enough to cite).
- **Expected result:** every claim in a lesson can be traced to a linked lecture; anything not in a source is marked as an example or for the teacher to check.
- **Added for chapter 3 (2026-12-29):** the lecture notes of MIT 6.830 *Database Systems* (Fall 2010, OCW, CC BY-NC-SA) for databases, indexes, storage engines and partitioning, because 6.033 covers them only briefly; and two primary papers for consistent hashing, Karger et al., STOC 1997 (where the idea comes from, MIT) and DeCandia et al., *Dynamo*, SOSP 2007 (virtual nodes and copies on the ring), cited by DOI.

## Cybersecurity: MIT 6.566, Spring 2026, in place of 6.858 Fall 2014 (2026-12-29)
- **What:** the 16 Cybersecurity lessons follow the lecture notes of MIT 6.566 *Computer Systems Security*, Spring 2026 (css.csail.mit.edu/6.5660/2026/: introduction, isolation, WebAssembly, TPM, OpenSSH, Google's security architecture, iOS, web security, Baggy bounds, EXE, TCP/IP, TLS, certificates, user authentication, messaging), its April 2026 guest lectures (Russ Cox on open-source supply chains and the xz backdoor; Anish Athalye on AI agent security, notes on GitHub) and the readings those link (CaMeL, Debenedetti et al. 2025; Simon Willison's dual-LLM pattern, 2023; A. Langley, *From U2F to passkeys*, 2023; Google's BeyondProd). The 6.858 Fall 2014 lessons (`sec_mit1–3.py`, `sec_ai.py`) are removed.
- **Why:** the owner found 2014 "very old informations" and asked for the newest free MIT course. 6.566's 2026 notes are public on the course site; numbers dated in a lecture (2^56 keys, 2^17 RST guesses, 20% of accounts in 5,000 passwords) are kept as the lecture states them, and every example is recomputed by `tests/check_it.py`.
- **Alternatives:** 6.858 on OCW (licensed but 12 years old); 6.1600 *Foundations of Computer Security* (cryptography first, less systems); vendor blogs (not reliable enough).
- **Expected result:** each lesson links its 2026 lecture; the course lists the 6.566 site and the two guest lectures. Also from this change: `check_it.py` fails a lesson whose step 1 shows more than two parts or an attack, or whose later step brings more than three new parts (the owner: "i am at 1st step and being shown step 3 in the animations already"); System design's lessons were trimmed to pass it.

## System design: the topic order of the course the owner sent, not its text (2026-12-29)
- **What:** `arch.html` became *System design*, with the 9 chapters and 40 lessons of the interactive course the owner sent (designed-to-scale.vercel.app) as its plan. Only the order and grouping of topics are used.
- **Why:** the owner asked to "use this course's topic plans". That site states no licence, so none of its text, pictures or examples is copied; each lesson is written from MIT 6.033 and the sources it names. Chapters are shipped a few at a time (chapters 1–2 first) so each batch is checked and reviewed.
- **Alternatives:** copying its lessons (not allowed without a licence); keeping the old 8-lesson *System architecture* (the owner asked for the new plan).
- **Expected result:** the same chapter order students see in that course, with MIT-checked content and our 3D scenes; 32 lessons still to write.

## Light and dark theme on every page: one inline script that inverts colours (2026-12-30)
- **What:** `app/web/theme.js`, inline on every page like `chev.js`, adds a ☾ / ☀ button after EN in the page's UZ RU EN switch and keeps the choice in `localStorage` (`matqalqon-theme`, light by default). In dark mode the page gets `html.mq-dark`: `filter: invert(1) hue-rotate(180deg)` on the whole page, and the same filter again on `img`, `video`, `canvas`, `picture` and `iframe`, so photos, models and 3D scenes keep their real colours while hues stay about the same. The IT pages (`arch.html`, `security.html`) keep their hand-made dark palette (`app/it/it.js`), which now reads and writes the same key.
- **Why:** the owner found no theme switch outside the IT courses. There are 17 pages, each with its own CSS; writing a dark palette for each would take weeks and drift as pages change. One script covers every page now and every page added later. A filter on the root element does not move fixed-position panels (the spec makes an exception for the root).
- **Alternatives:** a dark palette per page with CSS variables (best looking, but every page's colours must be rewritten and kept in step); `color-scheme` / `light-dark()` only (works where a page already uses variables, as the old quiz page does, nowhere else); a floating button (could cover a control, which the owner does not allow).
- **Expected result:** a readable dark version of every page in one click, on every page, with 3D scenes and photos unchanged. Shadows become faint glows in dark mode, which is acceptable.

## System architecture: MIT 6.1800, Spring 2026, in place of 6.033 Spring 2018 (2026-12-30)
- **What:** the 14 System architecture lessons cite the lecture slides and outlines of MIT 6.1800 *Computer Systems Engineering*, Spring 2026 (web.mit.edu/6.1800, the successor of 6.033): lectures 1, 2, 8, 11, 13, 15, 17, 19 and 20. Only lecture 7 of 6.033 (Spring 2018, OCW) stays, for d2, d3 and the cache formulas of d7, because the 2026 course has no performance lecture.
- **Why:** the owner asked why the course was "still 2018". The 2026 slides are public on the course site; where they state a fact differently (DNS in the early 1980s, the replica example A=20 / A=30), the lesson follows them, and claims that no 2026 slide makes were removed or no longer credited to MIT.
- **Alternatives:** keeping 6.033 2018 (old); 6.172 *Performance Engineering* for the performance numbers (also 2018 on OCW, and about code speed, not system design); dropping the performance numbers (the lessons would lose their worked examples).
- **Expected result:** every lesson but d2, d3 and part of d7 links a 2026 lecture; the course's sources box names MIT 6.1800 Spring 2026.

## The datasheet look on the IT pages: the PC builder's renderer reused (2026-12-29)
- **What:** `app/it/it.js` now renders like `app/computer/pc.js`: three.js `RoomEnvironment` lighting, soft PCF shadows on a white dot-grid floor, and ambient occlusion (`GTAOPass` through `EffectComposer`, only on a real GPU, as in the PC builder), with the same FIG. caption, corner marks, AZ/EL/ZOOM readout and view buttons.
- **Why:** the owner asked to use "the design … for computer literacy … more clear and more precise" on these courses. Reusing the same three.js add-ons (already in `node_modules/three/examples`) adds no new library and keeps one look across the IT subject.
- **Alternatives:** a perspective lens like the PC builder's (would break the isometric fit and zoom of the step scenes; kept orthographic); no ambient occlusion (flatter); baked lighting (the scenes change every step).
- **Expected result:** brighter, more readable scenes with soft contact shadows; the browser check runs without the occlusion pass (SwiftShader) and still plays every step.

## Physics: the bench look in place of the notebook (2026-12-29)
- **What:** `app/physics/phys_stage.js` draws every apparatus with three.js `MeshToonMaterial` (three tones of light) and thick dark outlines (edge lines and an inverted hull) on a cream board over graph paper, seen three-quarter from the front right. The notebook is gone: the formula, symbols, question and answer, and the parts with what each one does move to an HTML card beside the scene with three tabs; a toolbar (reset view, replay, zoom, labels, save a picture) and a strip of the course's lectures sit under it.
- **Why:** the owner sent three videos of toy-like electronics benches and asked for the physics animations to look like them, keeping the hover explanations. Toon shading is built into three.js (no new library). The hover cards, part descriptions and colour keys are unchanged.
- **Alternatives:** keeping the notebook and only restyling the parts (the owner asked for the videos' layout); a post-processing outline pass (costs a render pass on every frame on school computers; the edge lines and hull were already there); rendered thumbnails for every lecture at build time (the strip uses a small picture taken in the browser after a lecture is opened, kept in localStorage).
- **Expected result:** brighter, clearer apparatus with readable name tags; the page text in sharp HTML instead of a canvas texture; the browser checks still play every step of every lecture.

## The encyclopedia: one 3D volume per subject (2026-12-29)
- **What:** `encyclopedia.html` (`app/encyclopedia/ency.js`, three.js, no new library): each subject is one cloth-bound volume (cover with a gold frame and the subject's sign, a round spine, a thumb tab per part on the fore-edge). It floats closed, then its cover swings open on the title page and the contents; every topic is one spread (its sign, number, title and part on the left; the first sentences of its *why* and "Open the topic →" on the right). Pages turn with a curling leaf bent on the CPU (28 columns); a jump riffles up to six leaves past; switching subject closes the volume, flies it out and brings the next one in. The pages are canvases drawn from the build's data (`build/build_site.py` → `window.ENCY`), unlit so the print stays sharp.
- **Why:** the owner sent a video of floating records and asked for the subjects' topics to open "like this, but as an encyclopedia", then corrected the first try: "one encyclopedia and topics should be inside", no disc on the page, nothing flying around, "it should be clean", and chose the closed volume (photo 6) for every subject.
- **Alternatives:** one book per topic floating or piled (rejected by the owner); a page-flip library (none is in the project; a 3D leaf bent in a few lines of code is enough); DOM pages over the canvas (they cannot curl with the leaf).
- **Expected result:** one clean book per subject; every topic two clicks away from its lesson; browser checks (`tests/check_site.py`, part 2, `encyclopedia`) open every volume, turn pages by click, keys, tabs and the list, follow a topic's link, in three languages and on a phone.

## A 3D view is drawn only when something on it changed (`app/web/still.js`, 2026-12-29, Jira MAT-16)
- **What:** a small classic script inlined into every page (like `nav3d.js`). Each frame a page asks `MQSTILL.need(key, scene, camera, force)`:
  yes while the reader touches the page and 0.7 s after, while the camera moves, and while anything in the scene changes (position, turn,
  size, visibility, colour, opacity, light, a texture or geometry update, a shader's number); `force` for what the page knows (a tween,
  a label added or rewritten). Physics, History, the encyclopedia, the biology course, cells, the organ library and the dentistry
  cards use it; the IT pages and the PC builder keep their own rule; the 3D body its own. Pixel ratio at most 1.5 on these pages.
- **Why:** the owner: "the page is laggy, all newly added pages should be smooth and do not lag". The pages drew every frame with soft
  shadows even when nothing moved, which keeps a classroom board's GPU busy and makes the rest of the page slow.
- **Alternatives:** a "dirty" flag set by hand at every change in every page (hundreds of places in the apparatus and scene code, easy to
  miss one and leave a stale picture); a lower frame rate (still busy, and motion turns choppy).
- **Expected result:** a still scene costs nothing (measured: 0 draw calls in 2 s on Physics, the encyclopedia, biology and dentistry);
  scenes with motion on purpose (a pulsing highlight, a turning cell) draw as before.

## The clearest view of a crowded step (`app/web/view.js`, 2026-12-29, Jira MAT-17)
- **What:** `MQVIEW.best({cam, ctl, labels, els, box})` measures the labels as the reader sees them (two covering each other, one
  leaving the picture, one disappearing), tries the camera higher (up to a view from above) and turned a little either way at the same
  distance, and returns the clearest. Physics and History call it once a step has settled and move the camera there in 0.9 s (the IT
  pages have their own, `chooseView` in `app/it/it.js`). `MQVIEW.declutter(list, box)` then moves any label that still covers another
  a line up or down, keeps labels inside the picture, or hides one with no free place.
- **Why:** the owner: "it starts becoming messy … teach our app to understand that and change the camera view, so the class will be
  visible from above". A label hidden at once (not fading) is part of it: a fading label was covered by the next one.
- **Alternatives:** hand-set cameras per step (hundreds of steps, and it breaks when a language makes labels longer); always from above
  (loses the 3D the owner likes).
- **Expected result:** no step of Physics (166) or History (171) has labels covering each other (measured after each step settles).


## Country codes on the history maps (`pycountry`, once, 2027-01-01, Jira MAT-40)

- **What:** the history maps label each country with its two-letter ISO 3166-1 code (UZ, KZ, AF …). The owner asked for this on 2027-01-01.
- **How:** `tools/history/iso2.py` uses `pycountry` once to turn the maps' three-letter ids into `content/history/iso2.json`. It runs only when `geo.json` changes, so the build and the site do not need it.
- **Alternatives:**
  - A hand-written table: easy to get wrong.
  - Codes from Natural Earth: `geo.json` keeps only the three-letter id.
- **Expected:** every country on the maps shows its code. Four disputed areas have no ISO code (Kashmir, Northern Cyprus, Kosovo, Somaliland); they keep their names.
