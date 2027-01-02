# Plan and current status

The single place for "where are we and what's next". Update it in the same pull request as the work it describes.

Last updated: 2027-01-02 (homework is checked against the teacher's answer key on the device, for every subject; homework files are read on the device: photos, PDFs, Word, PowerPoint, text, free and without limits; the Claude API reading is removed; the 3D body's bottom bar wraps; steadier CI)

## How we work (the owner's rules)

1. **One priority at a time.** Finish the current item before starting the next. Don't run several workstreams at once.
2. **Structure and the "why" come first.**
   - A new developer must not have to ask "why is this here?" or "why is it done this way?"
   - Every tool, library, service and plugin is documented: what it is, why we use it, the alternatives, and the expected result.
   - Docs are updated in the same change as the code.
3. **Every change goes through a pull request with green CI** (`docs/CI.md`). The website deploys only from a green `main`. Never weaken a check to get green.
4. **Explain each step simply.** When the owner has to click something (GitHub, Supabase), give exact click paths, one step at a time.

## Where things are today

| Thing | State |
|---|---|
| Repository | `matqalqon/matqalqon.github.io` (public), in the free GitHub organization `matqalqon`, so no personal name is in any link. Moved from `itsjamaspage/matqalqon` (GitHub redirects the old address). `main` holds everything merged so far. |
| Website | Live at https://matqalqon.github.io/ on GitHub Pages, with the privacy page at `/privacy.html`. The `CI` workflow deploys it after all checks pass. Accounts switch on when the PR that fills in `settings/config.js` is merged. |
| CI | `.github/workflows/ci.yml`: Maths, Build and Browser tests, then Deploy website (only on `main`). Build makes `dist/` once; Browser tests check that build; Deploy publishes it. |
| Branch rule on `main` | **On.** A pull request is required, and Maths, Build and Browser tests must pass with the branch up to date. The admin can bypass for pull requests only. |
| Android | The `Build APK` workflow builds the site and the offline copy, then the debug APK. Not yet tested on a real phone. |
| Supabase | Project **`matqalqon`** in the owner's "daromadchi org" (free plan), region Central EU (Frankfurt). URL: `https://zjykkrzcqdcxmgnocsfv.supabase.co`. `supabase/schema.sql` has been run there successfully (tables, roles, RLS). Google provider on, URL configuration set (see Priority 3). |
| claude.ai copy | The old artifact (`docs/DEPLOYMENT.md`) is unchanged. |

## Priorities

### Priority 1: CI pipeline. **DONE**
- [x] `ci.yml`, a strict gate, maths checkers that fail properly, and CODEOWNERS. Merged in PR #1.
- [x] The `main` ruleset (`docs/CI.md`): PR required; `Maths`, `Build` and `Browser tests` required; branches up to date; admin bypass for pull requests only.

### Priority 2: Clean structure and documentation. **DONE** (PR #3)
Goal: the layout and the docs answer every "why?" before anyone asks it. Nothing about what students see changes.

What was done:

| Before | Now |
|---|---|
| `src/` held browser JS, Python content and build scripts together | `app/` (browser), `content/` (the textbook), `build/` (scripts) |
| `src/topics1-3.py` → `more1-4.py`, a chain split by size | `content/topics/_base.py` + `ch1.py` … `ch7.py`; each topic's `T(...)` next to its `M(...)`. Split with Python's `ast`, so every call is copied exactly; a script compared old and new data and re-ran all 160 checks before the old files were removed. |
| `src/legacy/` with `content.py`, `content2.py`, `tr1.py`, `tr2a.py`, `tr2b.py` | `content/quiz/lessons.py`, `lessons_extra.py`, `translations_sem1.py`, `translations_sem2a.py`, `translations_sem2b.py`; `app/quiz/template.html`. `i18n_ui.js` was deleted: an outdated copy of the I18N table inside `template.html` that nothing read. |
| Three maths checkers (`topics3.py`, `more4.py`, `legacy/verify.py`) | `tests/check_maths.py` |
| `tests/t3.py` … `t12.py`, `ci_check.py` | `tests/check_site.py`, `check_accounts.py`, `check_maths.py`, `helpers.py`; diagnostics in `tests/tools/` with descriptive names |
| `dist/` and `android/.../www/` committed | Generated, in `.gitignore`. CI's Build job builds once; Browser tests check that build; Deploy publishes it. `Build APK` builds `www/` before Gradle. `build_android.py` copies KaTeX from `node_modules`, now pinned to exactly 0.16.9 (the website's version; npm had installed 0.16.47, so tests ran on a different KaTeX than students). |
| `config.js`, `locks.json` at the root | `settings/` with a README |
| Code names never explained | Glossary in `docs/ARCHITECTURE.md`, rewritten with a build diagram |
| No "why" document | `docs/DECISIONS.md` |
| — | A README in every top-level folder. Removed: `tools/icon/icon/` (an exact duplicate of `tools/icon/`) and a line in the build that never ran. |

**Proof that nothing changed:** built on `main` and on this branch, then compared. `dist/` and the Android `www/` are byte-for-byte identical, except four code comments that named old paths (`src/account.js`, `build3d.py`, `locks.json` in `config.js`). The minified Android pages are identical.

**What the owner does after merging:** nothing in the settings. To change open topics or Supabase keys, edit `settings/locks.json` or `settings/config.js` (they moved from the root).

### Priority 3: Accounts go live. **LIVE; owner checks left**
Already built and tested against a fake Supabase (`docs/ACCOUNTS.md`, `tests/check_accounts.py`).

**Decision (2026-12-18): Google sign-in only, no passwords.** The owner wanted confirmed email addresses. That needed a mail service with a domain of our own, and daromadchi.uz is not used for this project. Google sign-in gives confirmed addresses with no emails to send at all. Why, and the alternatives: `docs/DECISIONS.md`.

- [x] `login.html`: one **Continue with Google** button (uz/ru/en); the profile asks for the name check and the group; `?next=` survives the Google round trip; the Android copy links to the website instead (Google blocks sign-in in WebViews). Tested in `tests/check_accounts.py`.
- [x] `docs/ACCOUNTS.md`: setup rewritten for Google (step 3, a–g).
- [x] Privacy policy page `privacy.html` (uz/ru/en), linked from sign-in; Google's Branding page needs it.
- [x] Website address without a personal name: organization `matqalqon`, repo `matqalqon.github.io`, site https://matqalqon.github.io/.
- [x] **Owner:** Google Cloud project `MatQalqon`, Branding (home page, privacy link, authorized domains `matqalqon.github.io` and the Supabase domain), **published** (In production), web client with the Supabase callback URL (`docs/ACCOUNTS.md` 3a–3d).
- [x] **Owner:** Supabase → Google provider ON with the Client ID and secret; URL Configuration (3e, 3g). The secret went only into Supabase.
- [x] **Owner:** Supabase → **Email provider OFF** (3f). Later switched ON again for the classroom boards' email + board code sign-in (2026-12-25).
- [x] **Owner:** replaced the Supabase secret key (a screenshot had shown it). Nothing in MatQalqon uses it.
- [x] Put the Project URL and the **publishable** key into `settings/config.js`, through a PR.
- [x] The owner signs in on the live site with Google; then in the SQL Editor: `update public.profiles set role = 'admin' where email = '<owner email>';` (done 2026-12-20)
- [ ] End-to-end test on the live site: Google sign-in works on a phone, the profile saves the group, the admin panel lists the student, opening a topic reaches the student live.
- [ ] To test from a Claude session, the session's network must allow `zjykkrzcqdcxmgnocsfv.supabase.co` (environment settings).

### Priority 4: The teacher's review. **NOW**
The owner showed the live site to the teacher on 2026-12-18. What the teacher asked for, with times in the recording: `docs/TEACHER_REVIEW.md`. The owner asked for this before Priority 3's last checks, which are the owner's own clicks.

Step 1: the layout (this PR)
- [x] Each topic's plan (reja) from the textbook: 100 subsections with page numbers in `content/topics/plan.py`; shown at the top of Theory and under the selected topic in the list (review #1).
- [x] The four missions above the readouts (#2).
- [x] Theory and the other missions open beside the scene on screens wider than 980 px, so the drawing stays visible; phones keep the full-screen sheet (#3).
- [x] "Mashq" renamed "Amaliy mashq" (#4). Textbook author fixed to S. S. Sadaddinova.

Step 2: topic 1.1 as the model for all topics (this PR too)
- [x] Type z = a + bi, or drag z (it snaps to tenths); |z|, arg z, z̄, the trigonometric form follow as exact values: √13, π/3 (60°), arctg(2/3) ≈ 33,69° by the textbook's formula (1.2) (#6, #9).
- [x] 2D first (flat, with integer grid and ticks, like the textbook figure), then a 3D button; the camera moves with it (#7).
- [x] One step at a time along the plan: 1.1.1 z on the plane (a, b, z̄) → 1.1.2 r and φ → 1.1.4 z·w turns z by θ → 1.1.4 zⁿ (Muavr) → 1.1.5 e^{iφ} (the helix in 3D) (#5).
- [x] Textbook example 1.1.4 (z = √3 − i = 2(cos 11π/6 + i sin 11π/6)) in "5 examples", with a SymPy check.
- [x] Theory per step: each 1.1 step shows the textbook's explanation and page above the drawing (#5). (PR #7)
- [x] Typing the modulus and argument directly (#6): done in step 2c, every 1.1 readout can be typed.

Step 2b: Kompleks sonlar (1.1) as a full 80-minute lesson (the owner's feedback of 2026-12-19, after PR #6 went live; `docs/TEACHER_REVIEW.md`, second part). Only 1.1 for now, as the owner asked.
- [x] The whole lesson in `content/topics/sections.py`: 6 subsections from the textbook, each with a goal, definitions, the numbered formulas (1.1)–(1.23), remarks, the textbook's examples solved, and check questions with answers. Suggested minutes add up to 80 (10 + 15 + 20 + 15 + 10 + 10). Every number quoted there is re-checked by `check_maths.py` (`SECTION_CHECKS`).
- [x] Theory shows **one subsection at a time**, with ‹ › buttons (and the ← → keys), chips to jump, minutes and page.
- [x] **The left list drives the page:** a subsection there opens its theory and moves the scene to its step; the step buttons move the list too. The active subsection is highlighted.
- [x] The scene has 8 steps, one or more per subsection: z, z̄, −z → r, φ → z₁ ± z₂ (parallelogram, distance; drag z₂ too) → z·w → zⁿ → ⁿ√z (the regular n-gon) → e^{iφ} → b^{ix} (1.1.6). Play animates the step's own value.
- [x] The docked sheet now covers the topic list instead of the right panel, and the scene shrinks beside it; a **2D | 3D switch** sits in the bar under the scene.
- [x] Choosing 1.1 in the list opens **"Nima uchun kerak?"** first, with a "Nazariya ›" button. The text is general and mathematical; uses keep only concrete true ones (impedance, QAM in Wi-Fi/4G, the Falcon signature's FFT).
- [x] **12 worked examples**, two per subsection (first 21; the teacher then asked for 10–12 in the whole topic, step 2e), grouped by subsection with filter chips, each with a SymPy check. The mission title shows the count.
- [x] **Taught subsections are highlighted** in green. Since step 2e a subsection counts as taught only while its Nazariya is on the screen: after 2 minutes there, or when the teacher presses Keyingi › after at least 1 minute. Sliders, 2D/3D, Play or the other missions mark nothing. The ✓ button marks by hand; ⚙ Settings clears a topic's marks.
- [x] **Amaliy mashq uses only the taught subsections:** their check questions, their examples to solve alone, and an AI prompt that names the taught subsections and excludes the others. With nothing taught it uses all and says so.
- [ ] **Owner:** run `supabase/schema.sql` again in the Supabase SQL Editor. It adds the `taught` column to `site_config` (safe to re-run). Until then the website shares open topics but not the taught marks; everything else works.

Step 2c: missions as panes, typed readouts, side toggles (the owner's feedback of 2026-12-19 with a screenshot; `docs/TEACHER_REVIEW.md` #22–24)
- [x] **The drawing is a mission too: "Chizma (2D/3D)".** Missions are toggles and the chosen ones are highlighted in their colour. One chosen mission fills the center; two sit side by side (order: why, theory, drawing, examples, practice). Pressing a chosen mission again turns it off (theory off → the drawing fills the page). At most two: a third closes the oldest, with a note. With nothing chosen the drawing comes back. Each pane has Listen and ×. Phones stack the panes.
- [x] **Every Ko'rsatkichlar value of 1.1 can be typed** (all 8 steps): z, a, b, z̄, −z, |z|, arg z, the trigonometric form, z₂, z₁ ± z₂, |z₁ − z₂|, z₁·z₂, w, |z·w|, arg(z·w), |zⁿ|, arg zⁿ, zⁿ, ⁿ√r, the first root's angle, the step 2π/n, w₀…w₂, e^{iφ}, r·e^{iφ}, b, x, x·ln b, b^{ix}. The drawing follows. A new modulus keeps the angle and a new angle keeps the modulus; a bare angle number means degrees (π/3 or "rad" for radians). Values outside a slider's range are kept at its edge, with a note. |b^{ix}| = 1 stays read-only (it is always 1). The parser (`parseC` in `kit.js`) reads 3+2i, 2,5−i, √13, π/3, 60°, 2(cos 60° + i sin 60°), √13·e^(i·33,69°), (1+i)^4, and the value as shown ("π/3 (60°)", "arctg(2/3) ≈ 33,69°").
- [x] **Two buttons hide and show the side panels** (wide screens): ◧ left of the title hides the topic list, ◨ right of it hides the missions panel. The choice is remembered on the device.
- [ ] The other topics' readouts are still read-only (step 3).

Step 2d: "why" first, and phones (the owner's check on an iPhone, 2026-12-19; `docs/TEACHER_REVIEW.md` #25–26)
- [x] **Every topic opens with "Nima uchun kerak?" beside the drawing**: from the list, ‹ ›, the keys, a link or the first page load. The teacher reads it (or presses Listen), then Nazariya. A language change keeps the panes.
- [x] **Phones use one screen, no page scroll.** Portrait: a slim title, the panes (two stack top and bottom; the step note hides while a text pane is open), then a bottom panel with the five missions as one row of icons and the values below. ◨ hides the bottom panel for a full-screen pane.
- [x] **Landscape phones look like the desktop:** panes side by side, the panel on the right, ◧ opens the topic list.
- [x] **The landscape offer:** a portrait phone shows a card once per visit, and a ↻ button in the top bar. On Android browsers it switches to full screen and locks landscape; an iPhone does not let a web page turn the screen, so it asks to turn the phone by hand. The APK starts in landscape.
Step 2e: second iPhone/desktop check (2026-12-19; `docs/TEACHER_REVIEW.md` #27–31)
- [x] **A topic opens with "Nima uchun kerak?" alone**, one mission highlighted, the pane over the whole center. Then Nazariya (the button at the end, or the mission), and the drawing when the teacher wants it.
- [x] **The subsection list under the open topic is a compact timeline**: number column, the title in up to two lines, ✓ on the right, less indent.
- [x] **2D/3D (Ko'rinish) shows only while the Chizma pane is open.**
- [x] **"Taught" needs the theory**: see the line above (2 minutes of Nazariya, or Keyingi › after 1 minute).
- [x] **Sign in / sign up on the first visit** (website): a welcome card with "Google bilan kirish / ro'yxatdan o'tish" and "Hisobsiz davom etish", once per browser session; with *require login* the gate takes its place. The button goes to `login.html?go=google&next=home`, which goes straight on to Google and back to the lesson (or to the profile when the name or group is missing).
- [x] **1.1 has 12 worked examples, two per subsection** (the teacher: 10–12 for the whole topic; the Nazariya stays as it is). The 9 removed ones are already in the theory or its check questions.
- [x] **The theory ends with the subsection's worked examples** (step by step, as in the Misollar pane) instead of "O'zingizni tekshiring"; the check questions stay in Amaliy mashq.
- [x] **The step note on phones** is one title line over the drawing; a tap opens the full text as a card over it, so the text and formulas are no longer cut.
- [x] **⚙ Settings** (left footer, and the top bar on phones): the account (name, email, role, My profile, Admin for staff, Sign out; or Sign in), language, the two side panels, text size (small / medium / large for a projector), and clearing the taught marks of the topic.
Step 2f: classes, so teachers need no approval (the owner, 2026-12-20: "the app will be self sufficient")
- [x] **Anyone signed in creates a class and is its teacher**; students join with a 6-character code or a `#join=` link (signed-out visitors join right after signing in). A co-teacher code, new codes, leave (the class passes to another teacher, or goes with the last one), remove a student.
- [x] The active class's open topics and taught marks replace the site's for its members, live; 🔑 teacher mode works for the class's teachers; a non-teacher pressing 🔑 is sent to *Settings → Create a class*.
- [x] The class page `admin.html?class=…`: members with progress, the class's topics, remove; no roles or site settings.
- [x] Database: `classes`, `class_members`, `class_secrets`, `profiles.active_class`, six functions as the only way in, row-level security (a teacher reads only their students). Tested on PostgreSQL 16 with each user, and in `check_accounts.py` (section 11).
- [ ] **Owner:** run `supabase/schema.sql` again in the Supabase SQL Editor (safe to re-run). Until then the class section stays hidden and everything else works as before.
Step 2g: panels, logo, AI window (the owner's check as admin, 2026-12-20; `docs/TEACHER_REVIEW.md` #35–41)
- [x] **A panel for everyone signed in** (`admin.html`, *Panel* in the app): a student or class teacher sees their own progress by chapter and their classes (teachers: code, members, *Class panel ›*); staff see the admin panel; a class teacher's class page stays `admin.html?class=…`.
- [x] **The admin panel counts students, teachers (site teachers and class teachers), admins and classes apart**, and the Students table shows each account's classes.
- [x] **Topics sit under a "Matematika" card**, folded until pressed (admin and class pages), ready for more subjects later.
- [x] **The logo opens the home page** (`#homeP`, also `index.html#home` from the account pages): Continue (the current topic), Panel, Settings, Create or join a class, and all 32 topics as cards by chapter with explored ✓ and 🔒.
- [x] **Creating a class is in the panel too:** the admin panel's *Classes* tab (every class with its teachers, members and code, plus create and join), and *My classes* on everyone's panel. Before `supabase/schema.sql` is run again, these places and ⚙ Settings say so (to the admin: run it) instead of hiding the section.
- [x] **The account pages have the app's tab icon.**
- [x] **2D/3D left the right panel**; it stays as the switch under the drawing.
- [x] **The AI window has a Send button** (Enter on a computer). Screenshots (Ctrl+V, drop, the Photo button; up to 6) wait as thumbnails with ×. Inside claude.ai, Send asks Claude (text, or solves the screenshots); elsewhere it opens the AI marked under "My AI" (ChatGPT if none) with the question, and copies the first screenshot so Ctrl+V pastes it there (Gemini and DeepSeek: the request is copied, attach the screenshot by hand).
Step 2h: join by typed code, the class card, a structured home page (the owner, 2026-12-20; `docs/TEACHER_REVIEW.md` #42–44)
- [x] **The class link carries no code** (`…/index.html#join`): it opens a *Join a class* box where the student types the code the teacher tells them (signed out: sign in with Google first, then the box opens again).
- [x] **The class card** on `admin.html?class=…`: name, the big code, status, members, created; Rename, ❄ Freeze / Turn back on, Copy the link, New codes, Co-teacher code, Delete the class (the creator) or Leave, ＋ New class. A frozen class takes nobody new and its topics stay as they are (no teacher mode); students keep seeing its open topics.
- [x] **⚙ Settings → My classes is shorter:** the code, *Copy the link* and *Class panel ›*; the rest is on the class card.
- [x] **The home page is structured:** a row of tiles (Continue with progress, My class / Join a class, Panel / Sign in, Settings), then the 7 chapters as rows with progress that unfold their topics (the current chapter is open).
- [x] Database: `classes.frozen`, `join_class` refuses a frozen class, `delete_class` (creator only). Tested on PostgreSQL 16 and in `check_accounts.py`.
- [ ] **Owner:** run `supabase/schema.sql` again in the Supabase SQL Editor (safe to re-run). Until then Freeze and Delete fail with a message; everything else works.
- [x] **One account menu** (#46): the left panel's foot has a single button with the user's name (signed out: *Sign in*; no accounts: *Menu*). It opens a menu upward with the profile (name, email), Panel, Teacher and Settings; a click outside or Esc closes it.
- [x] **Teacher role in a class** (#47): on `admin.html?class=…` every class teacher can switch a member between Student and Teacher (the creator stays a teacher; nobody changes their own role). The creator can **👑 Hand over** the class to another member, who becomes its creator (freeze, delete) while the old creator stays a teacher. Database: `set_member_role`, `transfer_class` (tested on PostgreSQL 16 and in `check_accounts.py`).
- [ ] **Owner:** run `supabase/schema.sql` again (adds `set_member_role` and `transfer_class`).
- [x] **Phone fix** (#48): in portrait the top bar sat above a full-height app, so the drawing's bar and the end of the missions panel were cut off and nothing scrolled. The app now takes the screen minus the bar (`check_site.py`: `phone_fit`).
- [x] **Phone: scroll from the drawing** (#49): a portrait phone is one scrolling page: the drawing and its bar fill the first screen, the missions panel follows (the panel button jumps there and back). A finger on the drawing itself (the scene's outline on screen) works the scene; on the empty stage around it and along both side edges it scrolls the page (clear strips with `touch-action: pan-y`, `updPads` in `kit.js`). In 2D, also 1.1's own, one finger moves the picture instead of tilting it.
- [x] **2D for every topic** (#45): the 2D/3D switch under the drawing works on all 32 topics. 2D looks straight at the drawing (from the front; from above for chapters V–VII) through a narrow lens, without rotating or the floor ring; pan and zoom stay. The choice is kept for the next topics, and 1.1's own 2D/3D follows it.
Step 2i: the lesson's own "why" per subsection, the step note on short screens (the owner and the teacher, 2026-12-20; `docs/TEACHER_REVIEW.md` #50–58)
- [x] **A different "why" for each subsection** (#50): in 1.1 the *Nima uchun kerak?* pane shows a short why and 2–3 uses of the current subsection (`why=dict(t, uses)` in `content/topics/sections.py`; it follows the left list and the step). The topic's summary, history and uses fold away under *About the whole topic*. Two facts in it are SymPy-checked (`cos i = ch 1 ≈ 1,543`, `e^(i(a+b))` gives `cos(a+b)`).
- [x] **The step note no longer hides the drawing** (#51): on a screen up to 900 px high (a laptop or a projector) the note above the drawing is one title line; a click opens the full text as a card over the drawing, a second click closes it. Taller screens show it whole as before.
- [x] **No "Qadam (reja)" in Ko'rsatkichlar** (#52): a lesson's steps follow its subsections.  The theory pane no longer repeats the plan (*Reja*) either: it is the left list (#53). A subsection with several drawings (1.1.4: z·w, zⁿ, ⁿ√z) gets small buttons in the step note. `check_site.py`: `lesson_note`.
- [x] **Remember the Google account** (#54): each browser remembers the account it signed in with. The next sign-in goes straight to it with no account chooser, and a lost session signs back in by itself. A new device asks once. A sign-out by hand stops the automatic sign-in (`docs/ACCOUNTS.md`, *Staying signed in*; `check_accounts.py`).
- [x] **The step note over the drawing, out of its way** (#55): on a computer the note is a card over the top-left of the drawing, so the drawing gets the whole height. When the drawing reaches it (read from the canvas pixels: dark or strongly coloured ones, not the pale grid or disc), its text folds to the title line and fades (the step buttons stay solid); hover or a click brings it back. On short screens it is a title line by default (#51).
- [x] **Reset view** (#56): the dock's view button is now *Joyiga qaytarish / Вернуть вид / Reset view*. It lights up orange once the drawing was turned, panned, zoomed or a layer dragged aside, and puts it back.
- [x] **The step text leaves the drawing** (#57): the textbook's explanation of the current step is now the *Chizmada / На чертеже / On the drawing* box of the theory pane (Nazariya), with its page; it follows the step. Over the drawing only the step buttons of 1.1.4 stay (z·w, zⁿ, ⁿ√z, also in the box). This replaces the card that folded when the drawing reached it (#51, #55).
- [x] **One mission at a time** (#58): a mission card opens its mission alone; its small **+** (a corner badge on phones) puts it beside the open one, two at most. A subsection from the list or *Theory ›* takes the place of the open pane instead of adding one. A new topic still starts with *Nima uchun kerak?* alone. `check_site.py`: `one_mission`.
Step 2j: the classroom board (the teacher, 2026-12-21)
- [x] **Theory as slides:** on a screen where the sheet does not fit, a subsection's theory is cut into pages of whole blocks (a heading stays with its text); *Davomi ›* shows the next page, the last page's *Keyingi ›* opens the next subsection, *‹ Oldingi* goes back (to the previous subsection's last page). Dots and "2 / 7 sahifa" show where you are; arrows and a clicker's PageDown/PageUp work too. A phone in portrait keeps one scrolling page.
- [x] **No cut circle behind the 2D drawing:** the round stand (pedestal) behind the 3D drawings no longer shows in a topic's own 2D view (1.1), where it was cut off at the top.
- [x] **The site opens on the home page** (2026-12-21): a bare address shows the menu (`#home`), not the last topic. The subjects are two cards: *Matematika* shows its chapters and topics below, *Biologiya* shows the 3D body, the organ library and dentistry, and the 12 topics of the anatomy course (OAN1204); a topic opens `body.html#t<N>` with its organs picked out.
- [x] **Subjects switch on and off** (2026-12-21): pressing the open subject again hides its topics (▾ / ▸ on the card); the choice is remembered.
- [x] **The slide footer** (2026-12-21): ‹ and › are round buttons with no words, the page counter between them in the middle; *Darsda o'tildi* stands aside on the same row (a round ✓ on a narrow pane).
- [x] **Theory text fits the screen** (2026-12-21): the theory grows with its pane (up to 1.4×, never smaller than the chosen text size), so a projector or a big monitor shows bigger text and more of it per page; a short laptop screen keeps the slide header compact so a page holds more.
- [x] **The realistic heart stays in the chest** (2026-12-21): on a second visit (model already cached) it could be fitted before the heart's beating pivot had its place, and beat at the feet.
- [x] **Dentistry: a picture for each disease** (2026-12-21): 13 small animated cross-sections (`app/bio/dental_anim.js`), one per disease card, with a caption in three languages (`dental.py`, `anim=`) that says only what the card's text says. The closed cards show a still thumbnail; the open card's picture moves.
- [x] **The owner's six screenshots** (2026-12-21):
  - The admin and sign-in pages show a loading ring with study icons (📚 ∫ 🧬 ✏️ 🔬) while they connect, instead of a short "could not load" text.
  - The 3D tooth: every legend layer has its own colour in the 3D model too, the same as in the legend and the 2D drawing. Enamel (light blue-white) and cementum (brown-orange) are different layers: enamel covers the crown, cementum covers the root. A chosen layer glows; the root layers (cementum, periodontal ligament, canal, bone) show through a see-through gum.
  - **Diseases and treatments in 3D and 2D:** each of the 13 diseases and 10 treatments opens with an animated 3D scene (`app/bio/dental_stage.js`: one canvas that moves into the open card; it can be turned with a finger), and a **2D** tab shows the animated drawing. The 10 treatments got their own drawings and captions (`dental.py`, `TREAT_ANIM`).
  - Still to do from the same message: the biology pages in the maths layout (topics, theory slides, the 3D drawing; no practice), university topics for years 1–4 from the three programs, and Botanika with 2D/3D pictures. Maths is not touched.
Step 3: the same for the other topics, then
- [x] Type your own sequence in 2.1 (`aₙ = …` box with 7 presets). The limit is found numerically (a(10⁵), a(10⁶), a(10⁶+1) agree), so N(ε) and the ε band follow; a sequence without a limit says so. (PR #7)
- [ ] Your own function wherever another scene has a fixed one (#8).
- [ ] "Why do we need it?" rewritten short and mathematical, without unverified claims (#10). Done for 1.1.
- [ ] Practice by subsection at textbook level, with points (#11); this joins the problem generator below. 1.1 has practice by taught subsection (no points yet).
- [ ] A short bonus animation of a real use at the end of each topic (#12).

### Priority 6: Biology (the owner, 2026-12-20). **CURRENT: phase 1**
The owner sent three O'zMU programs of direction 60510100-Biologiya (Botanika, Odam anatomiyasi, Biologiya o'qitish metodikasi) and asked for them in the app, a plan by university year that schools can use too, and a 3D human body where every organ can be chosen, with the doctors and scientists who study it. The full plan: **`docs/BIOLOGY_PLAN.md`**.
- [x] **Phase 0:** the plan (what the three programs contain, the plan by year and by school grade, the 3D body in detail, the specialists, five phases).
- [x] **Phase 1: the 3D human body, `body.html`** (linked from the home page: *Fanlar → Biologiya*):
  - 85 organs in 13 systems: skeleton, joints, muscles, nerves, senses, heart and vessels, lymph, breathing, digestion, urinary, reproductive (♂/♀), endocrine, skin. The body is real anatomy (BodyParts3D meshes) with a tissue shader. A chosen organ is shown alone, and 17 main ones (heart, brain, lungs, liver, stomach, intestines, kidney, uterus, pancreas, eye, ear, mouth and teeth, diaphragm, skull, spine) become realistic textured models from Sketchfab, credited on the card (`docs/DECISIONS.md`).
  - Any organ can be pressed on the drawing or chosen from a list. Its card gives the name in three languages and Latin, where it is, what it does, a university layer with its OAN1204 topic, a fact, and the doctors, surgeons and scientists who treat or study it, plus the school and university labels.
  - Tabs: *Tizimlar* (👁 hides a system; pressing one highlights its organs), *Shifokorlar* (25 doctors and 8 kinds of surgeon), *Olimlar* (11 scientists), *Kurs* (the 12 OAN1204 topics). Search works in any language or Latin.
  - Each specialist card says what they do and how to become one, and lights up their organs.
  - The heart beats and the lungs and diaphragm breathe, with *Puls* and *Nafas* sliders.
  - One bar under the drawing: 🦴 bones, 💪 muscles, 🧍 skin (bones off shows the organs alone), front/back/side/reset, ♂/♀, and ❤ for the pulse and breathing sliders. On phones the bar shows icons and the card is a bottom sheet. A *∫ Matematika* button goes back to the maths explorer.
  - The owner's phone feedback (2026-12-21): the bones now have a real bone surface, the eyes are realistic, the outer ears, nose and gums no longer stick out of the bare skull, and the ear has a realistic close-up (outer, middle and inner ear).
  - The owner's next feedback ("the body looks like parts from different sources", "ayol should have breasts", "both skeletons look the same", "two types: skeleton and see-through"): the realistic organ models now sit inside the whole body; the female body has its own shape (pelvis, waist, shoulders, size) and breasts (organ 85); the dock has 🦴 *Skelet* / 🩻 *Shaffof* (see-through, the chosen organ highlighted in place). Blender could not run here, so gltf-transform does the model work (`docs/DECISIONS.md`).
  - Checks: `tests/check_bio.py` (CI, with Maths) and the `body` test in `tests/check_site.py`.
  - The owner's two reference videos (2026-12-21): **the organ atelier, `organs.html`** (now the 3D organ library; a light page, one realistic organ on a pedestal, hotspots on its parts, facts, cross-section, favourites, ▶ *how it works* with steps and animations, 15 organs) and on the body page a **🎬 tour** through the see-through body plus *🔬 Batafsil 3D* links from organ cards (`docs/DECISIONS.md`).
  - Checks for both: `tests/check_bio.py` (library data) and the `organs` test in `tests/check_site.py`.
  - The owner's 15 screenshots (2026-12-21): the atelier became the **3D organ library** (*Biologiya → 3D a'zolar kutubxonasi*): every organ (83 pages: 18 realistic models, the rest real BodyParts3D anatomy, small organs among their neighbours), a 🩻 **scan** of every organ's inside (tissue, arteries, veins, nerves), no sparks and no pedestal. The home page is a full page (`#home`); *Ask AI* on both biology pages opens the student's own AI as in the maths; whole-body specialists light up organs; the female breasts are drawn as muscle and the female groin is natural skin (the male parts cut out and covered by a smooth patch, no darkening); the skin is rebuilt at full detail with a realistic skin shader; the lungs stay inside the ribs (`docs/DECISIONS.md`).
  - The skull: the old scan (a real specimen that had lost its front teeth) is replaced by *Skull* by Diego Luján García (CC BY 4.0), textured, with a full set of teeth; the bone texture tile of the body page still comes from the old scan.
  - Smooth on any device (both biology pages): the drawing steps down its sharpness (pixel ratio, never below 0.75) while frames come slowly; hovering the body tests the models at most every 90 ms; antialiasing only on low-density screens; no kept drawing buffer. The organ list keeps its place when an organ is picked (only the highlight moves). The biology pages have no maths link (the logo opens the home page).
  - **Dentistry section** (`dental.html`, linked from the home page, the body's teeth and dentist cards and the library's mouth page): the tooth and the 32 permanent teeth in 3D (tap a layer or a tooth), 2D cross-section and FDI chart (also milk teeth), caries stage by stage, 13 diseases, 10 treatments, diagnosis, emergencies (IADT), prevention, the profession, history, a 10-question quiz and the sources. Teacher: check the texts against the course.
  - The female body (owner's screenshot): the breasts on the skin are a rounded, medium-small shape (about 6 cm forward, fuller below the nipple line), and the inner thigh muscles no longer show through the natural groin skin (they are drawn a little nearer the middle of each thigh in the female body).
  - Joints (owner: "they are showing circles"): a chosen joint is shown with the bones that meet in it (shoulder: humerus, scapula, clavicle; elbow: humerus, forearm; hip: pelvis, femur; knee: femur, leg bones, patella), its capsule see-through over the bone ends.
  - **The biology course explorer, `biology.html`** (owner, 2026-12-21: "apply the logic of the maths page", "university topics for years 1 to 4", "no amaliy ishlar, only nazariya", "add Botanika with 2D/3D"): the maths layout for biology. The left list holds years 1–4 → courses → topics (each course can be closed); each topic has the cards *Nima uchun kerak?*, *Nazariya* (slides with ‹ › around the text, sized to the screen, › past the last slide opens the next topic) and *Chizma*, one alone or two side by side. Courses (`content/bio/course.py`): Botanika 1 (12 topics) and 2 (12, one per lecture of module 2 with the orders and families the program names, `content/bio/botany2.py`) from BOT11210, Odam anatomiyasi (12, OAN1204, the drawing is the 3D body at that topic), Metodika 1–2 (24 lectures of BO'M16708, theory only), and Stomatologiya asoslari (24, the dental 3D/2D scenes). Botanika and cytology have 17 3D scenes built in code (`app/bio/plant_stage.js`: plant and animal cell, mitosis, meiosis, tissues, xylem/phloem, root, stem, leaf with photosynthesis, flower, seed, algae, fungi, fern, pine, monocot/dicot, DNA) with labels in three languages. Sitologiya and Genetika were taken out (owner, 2026-12-22: "no need").
  - **Dentistry page** (same feedback): one section at a time with ‹ › at the bottom instead of one long scroll; a *📚 Kurs (slaydlar)* link opens it as the course in `biology.html`. Admin and login pages show a loading ring instead of early error text; the tooth's layers have their own colours in 3D; every disease and treatment has a 3D scene and a 2D picture.
  - Checks: `check_bio.py` (course texts, scenes, labels) and the `biology` test in `check_site.py`.
- [ ] **Teacher:** check the Botanika theory texts (`content/bio/course.py`, `content/bio/botany2.py`): the family features and example plants are textbook knowledge, written by Claude, not copied from the program.
- [ ] **Teacher:** check the library's facts and step texts (`content/bio/library.py`).
- [ ] **Teacher:** check the organ cards (text and facts) and the Uzbek and Russian specialist names.
- [ ] Phase 2: the other animations and the 12 anatomy topics as lessons.
- [x] Phase 3 (first part): Botanika topics with 3D scenes in `biology.html`.
- [ ] Phase 4: Metodika (teacher tools). Phase 5: the other courses.
- [ ] **Teacher:** check the rows marked *(to check)* in the year plan and the school grades.

### Priority 7: History (the owner, 2026-12-22). **CURRENT**
The owner's father gave four files: the lectures and programs of *Globallashuv* (15 topics) and *Yangi O'zbekiston tarixi* (YOT, 12 topics). The owner: "Layout should be like the Math layout", "2D-3D animations, you can animated battles", "dont skip explanations", "I need a great quality result".
- [x] **The history explorer, `history.html`** (home page: *Fanlar → Tarix*; a third subject card): the maths layout. The left list holds the two courses and their topics. Each topic has the missions *Nima uchun*, *Nazariya* (the lecture as slides, ‹ ›), *Animatsiya* and *Test* (quiz with explanations, score kept on the device). A card opens one mission alone, and its "+" puts a second beside it. Text: `content/history/glob.py` and `yot.py` (uz/ru/en, from the lectures; facts beyond the lectures are marked for the teacher).
- [x] **Animations** (`app/history/hist_stage.js`, one WebGL canvas): every scene plays as numbered steps, with the caption under the picture (◀ ❚❚ ▶, dots, the steps in the right panel), and has a 3D view and a 2D view:
  - maps of Central Asia, Uzbekistan's 14 regions, the world and a globe (Natural Earth): countries rise and take colour, pins, routes drawn as arcs;
  - timelines as a road with flags;
  - diagrams of organisations;
  - bar charts;
  - a parliament hemicycle;
  - four battles (Polytimetus 329 BC, the Indus 1221, Shirak (legend), Ankara 1402), each with armies of riders and foot that move, circle, shoot volleys, fall and change sides step by step, and a staff map in 2D. Their positions are a schematic reading of the cited sources, and the page says so.
- [x] Checks: the `history` test in `tests/check_site.py` (every scene of all 27 topics plays to its last step).
- [x] **The teacher's history review (19 photos, 2026-12-22):**
  - quizzes ask about events, causes and people, not dates: 55 questions rewritten from the lectures' own facts;
  - no two topics look alike: every scene has a look (`style`), and no look is used more than twice in a course (`styles()` in `content/history/base.py` fails the build otherwise; a `check_site` test too). The looks are in `app/history/hist_styles.js`: timelines as a calendar, a gallery, a helix, a scroll, stones, a train, rock strata and pillars; diagrams as planets round a sun, a bridge, a tree, a temple, a path through stations, gears and rivers; charts as bubbles, a city at dusk, coins, jars, rings, medals and a mountain climb; maps as a museum table, an atlas, the Earth at night, a hologram, a parchment, hexagons and a globe with an atmosphere;
  - maps: an arc always ends at a named, coloured country (glob 7); flat maps fade at the edges and the camera stays inside them (glob 9);
  - YOT 5: a real chamber (tiers of desks, chairs in each group's colour, deputies taking their seats row by row, the presidium, the rostrum, the flag, a ballot box);
  - YOT 10 battles: 4.5-second steps; archers shoot only within bow range at the nearest enemy, never at the city; horse archers ride round the enemy at a distance, never through the river or through the enemy; Maracanda is a walled city held by Alexander's Macedonian garrison (Arrian IV.3), in the Macedonians' colour, and the caption says so; soldiers with helmets, shields, spears or bows, horses with legs, trees, grass; each army in the colours of its time (sources and the uncertain ones in `docs/CONTENT.md`).
- [x] **Battle colours from sources** (`docs/CONTENT.md`): Macedonians linen and red, Saka red (madder), Persians yellow and blue, Khwarazmians iron, Mongols lacquered leather, Temur's units each in its banner's colour, Ottomans with red Janissary flags.
- [x] **Theory for 80-minute classes, with the teacher's pictures (the owner, 2026-12-28: "Make the classes expanded and fit 80 min classes", "use the pptx photos they are my teachers pptx files, dont make just dry text nazariya"):** Globallashuv 1–6 rewritten from the lectures and the five presentations (`content/history/th/glob1.py` … `glob6.py`: 16–22 slides each, opening with the class plan in minutes and ending with review questions), with 16 pictures from the presentations beside the text (`app/history/theory_img/`, credited there). Each slide fits a 1280×720 projector in all three languages: the page shrinks the text, then the picture, until it does; on a phone the picture goes under the text; a click opens it full screen. The presentations' doubtful facts are marked for the teacher (the OSCE year, the Kosovo opinion, the WTO "protocol", the GSP+ year, the TRIPP figures, the Islamic Civilisation Centre).
- [x] **Globallashuv 7–15** the same way, from the lectures (`content/history/th/glob7.py` … `glob15.py`: 10–17 slides each, the class plan with minutes first, questions and tasks on most slides, the review last). No presentations exist for them, so each has a chart drawn from its lecture's own figures (`tools/history/charts.py`, one picture per language, laid across the slide). Topic 12 has no lecture: its text is built from the other lectures that speak of Russia (YOT 8, Globallashuv 1, 2, 6), and the 1992 treaty is now dated in Moscow, as YOT 8 says. Every slide fits 1280×720 in the three languages.
- [x] **YOT 1–12** the same way, from the lectures (`content/history/th/yot1.py` … `yot12.py`: 12–18 slides each, plan first, review last), with 44 charts drawn from the lectures' figures (timelines, bars, hubs, a map of the regions, and for YOT 9 rank tracks that show a place out of N without suggesting that more is better). YOT 10 and 11 show the gallery's portraits (the teacher's pictures and two public-domain paintings). Facts added from outside a lecture name their source (Herodotus, Arrian, Polyaenus, the World Bank reports, the official dates of the state symbols); the lectures' slips are marked for the teacher (Tomyris and "the Greeks", "all Jadids executed", who led the Turkestan Autonomy, the corruption index's country count, the Constitution's article number, award dates). Every slide fits 1366×768 in the three languages; bar charts now leave room for their longest value.
- [ ] **Teacher:** check the texts against the lectures, above all the lines marked *(Ma'ruzadan tashqari …)* or *(O'qituvchi: …)* and topic 12 of Globallashuv (its lecture file was empty, so the text follows the program and lecture 1).

### Priority 8: The teacher's review of 2026-12-22 (19 photos and a recorded talk). **CURRENT**
- [x] **Formulas in one line.** The function box shows the formula as maths (`fnTex` in `app/kit.js`: `(-1)^n` is written $(-1)^{n}$, fractions as fractions, never programmer signs); readouts keep `|z| = r = √(a²+b²)` on one line with the value below; KaTeX never breaks a formula after `+`.
- [x] **One design for every subject's topic list.** Biology and History on the home page use the maths chapter rows (course, year, progress, topics).
- [x] **Teacher locks that work.** A teacher of the active class is in teacher mode from the start; the lock card offers *Open for the students*; biology and history topics can be closed too (`x:bio:…`, `x:hist:…` in the same list), and a closed one shows the lock card on their pages.
- [x] **Admin panel.** No author name; *Topics* lists Mathematics, Biology and History (the build's current list, `SUBJC`); a 🗑 bin removes a student from a class, and for the admin deletes the account (`admin_delete_user`); a *Homework* tab before *Settings*.
- [x] **One settings page**, opened as a page of its own (`#settings`), drawn again once the account has loaded (the two home pages and two settings in the photos were the same page before and after the sign-in loaded). A class teacher renews the codes, renames or deletes the class there.
- [x] **Surname and name, once,** in the join box before the first class (`set_my_name`).
- [x] **Homework** (`app/web/hw.js`, `homework.html`, the panel's *Homework* tab; tables in `supabase/schema.sql`; `supabase/functions/hw-push`): the teacher uploads pictures or a PDF, the AI writes out the tasks (since 2027-01-02 the reader on the device, below), the teacher confirms or fixes them and writes what was wrong (saved in `hw_feedback`, and the AI reads again with it); topic, date, deadline, points; post; students are notified; they answer typed or by photo (read by the AI, checked by the student) and hand in; a missed deadline counts 0 until the teacher marks it.
- [ ] **Owner, once (docs/ACCOUNTS.md → Homework):** run `supabase/schema.sql` again; for phone notifications, make the VAPID keys, deploy `hw-push`, put the public key in `settings/config.js`. Until then homework works with typed tasks and notifications while the site is open.
- [x] **Student or teacher? (2026-12-23).** The first sign-in asks once; "teacher" makes the account a teacher at once (the owner chose no approval; the admin can turn one back into a student). Owner step: run `supabase/schema.sql` again (`docs/ACCOUNTS.md` → *Student or teacher?*).
- [x] **Classroom boards (2026-12-23).** Touch over HDMI needs a second USB cable, so teachers use each board's own browser. They sign in there with email + a **board code** made once on their profile (after a Google sign-in); the session lasts 85 minutes, with popups at 10, 5 and 1 minutes left, then signs out by itself; *Sign out* in the corner ends it at once (`app/web/board.js`, `docs/ACCOUNTS.md` → *Classroom boards*).
- [x] **Owner, once:** Supabase → *Authentication → Sign In / Providers → Email* → *Enable Email provider* → *Save*. Done 2026-12-25 (the live auth settings report `email: true` beside Google), so board sign-in is on.
- [ ] Sketchfab models are CC BY: their credits must stay visible on the pages that use them (they are).
- [x] **The teacher's second photo batch (2026-12-23).** History: the four battles with real soldiers and horses (Sketchfab, CC BY, baked into walk and gallop frames), flags, terrain and trees; the workshop gears and the mountain rebuilt; the solar system (textured planets, a sun, an asteroid belt), the rivers (valleys, flowing water), the scroll (paper, rollers, a cord), the growing tree and the spiral (real leafy trees, grassy hills, clouds) and the museum gallery (gilt frames, picture lights, wall cards); these looks are shared by Globallashuv. The Jadids' map shows the borders of 1914 (CShapes 2.0). Maths: lessons 2.1, 2.5, 2.6, 2.8, 2.9, 3.1, 3.2, 3.3, 3.4, 3.5 and 3.6 one subsection at a time (a lesson without scene steps gives each subsection its own formula, `f`, or its own scene values, `p`; the 2.9 scene got a node count, so 2.9.2 shows a line through 2 nodes and 2.9.3 a parabola through 3; a check fails when a lesson formula does not fit the pane). Lessons still to write: 2.3 (one subsection in the plan), 2.2, 2.4 and 2.7 (none in the plan) and chapters 4–7. Body: the see-through view uses the atlas's own skin (no more "four legs"); the overview draws light copies of the models (a third of the triangles) so it turns smoothly.
- [x] **Gallery portraits** (2026-12-25: now the teacher's pictures, see yot.10 gallery below): upload.wikimedia.org and commons.wikimedia.org are now allowed, but Wikimedia answers this environment with 429 (too many requests from its shared address); try again in a later session. Until then the paintings show each person's emblem (no invented faces).

### Priority 9: Physics theory for 80-minute classes, and touch on every page (the owner, 2026-12-28). **CURRENT**
The owner sent six Fizika presentations: "make them to be suitable for 80 mins classes and update theory with pictures. Make everything interactive in throughout the app. The whole and all subjects need to be able to be pressed on as a touchscreen, because it will be used on digital boards".
- [x] **Eight lectures rewritten for 80 minutes** from the presentations (`content/physics/th/kin.py`, `curv.py`, `rot.py`, `newt.py`, `energy.py`, `grav.py`, `gas.py`, `iso.py`): the class plan with minutes first, the review questions last, the short theory kept (`OLD(i)` reuses a block). 47 pictures cut from the presentations by `tools/physics/theory_img.py` (`app/physics/theory_img/`, captioned "From the teacher's presentation"). A wide slide with a long text gets a page of its own, so an infographic is readable on a 1920×1080 board; every page fits in uz, ru and en; a tap opens a picture full screen. Doubtful points are marked for the teacher (the naming of Charles's and Gay-Lussac's laws).
- [x] **Touch boards on every page** (`app/web/touch.js`, put inline on every page by the build): a tap that lands within 14 px of one small control (the "?", 👁, ♥, a dot) goes to it; a long press on a control or a 3D view no longer opens the browser's menu. The maths "?" now opens by tap (the browser's mouseover/mouseout after a tap used to shut it at once). The PC builder gets a "✕ Put it down" button while a part is in the hand (it was right-click only). `touch_board` in `tests/check_site.py` taps through maths, physics (pages, a picture full screen), history (steps) and the PC builder (take a part, put it down).
- [x] `check_accounts`: the board checks wait for the welcome card and the session pill instead of fixed sleeps (they failed once on a slow runner).
- [x] **The owner's photos of 2026-12-28:** (1) every 3D view turns a full 360°, over the top too (`app/web/turn360.js`: OrbitControls re-bases its "up" near a pole; the bounded zoom and pan stay; history maps and the physics desk turn round sideways only); (2) full-screen pictures zoom with the mouse wheel, Ctrl + wheel, Ctrl +/−/0 and a two-finger pinch, and drag to move (`app/web/zoomview.js`, one viewer for physics and history); (3) every unit in the physics examples has a small "?" that says what it is, what it measures and how it converts (`app/physics/units.js`); (4) the PC's mains cord goes into a power strip (Type F sockets, 220 V); (5) the cooler: no air or heat marks, only the fans turn.
- [x] **Jira MAT-9, a hint after a wrong answer:** in the generated practice (1.1, 2.1, 2.2) a wrong answer shows "💡 Maslahat" (the rule to use, never the answer) and allows another try (a wrong choice is greyed out; a typed answer stays open); a second wrong answer shows the full solution step by step and the answer; a right first answer shows no hint. Each of the 27 templates has its hint in three languages and its solution steps (`content/topics/gen.py`, `HINT`, `st()`); the bank build checks that every solution ends on the answer, and `check_site` tests both kinds of answers in three languages. **Teacher:** read the hints.
- [x] **Movement on the theory pictures** (the owner: "add some kind of animation and movement, so students understand what is going on; it can be stopped, by default non-stop"): `app/web/picmotion.js` lays a canvas over each theory picture, with a ⏸/▶ button on it. On 45 of the 47 physics pictures something moves where the picture shows it (`app/physics/pic_spec.js`): molecules fly in their vessels and the gauges swing, thermometers rise, graphs draw themselves from the start, balls and blocks move along their paths, bodies turn round their axis, a bar stretches and a block shears, forces march along their arrows, and the formula boxes light up in reading order. The two photographs, and all History pictures, pan and zoom slowly inside their frame. Only pictures on screen are drawn.
- [x] **Computer literacy in the datasheet look** (the owner's video, 2026-12-29: "more precise, looks more real and mature"): the PC builder is now a white technical sheet: Inter with small monospace labels, a thin red/black/green rule under the header, numbered mode tabs (01 O'rganish, 02 Dars, 03 Test) with a line over the active one, green accents. The 3D view is framed with corner marks on a dotted sheet, with a figure caption ("FIG. 05 · Kuler") at the top left and a camera readout ("AZ 22° EL 29° ZOOM 1.7x") at the bottom right. The parts are rendered for real: physically based materials (brushed metal, plastic, a green PCB), studio light and soft shadows, no toon shading or ink outlines. Nothing from the video's own header or footer is copied, and the layout and every function are unchanged. Round 2 (the owner: "parts still don't look like this, you just changed the colors"):
  - The printed circuit board is drawn in millimetres of the ATX board: copper buses and traces, vias, small surface-mount parts, the nine tinned mounting holes, and the white silkscreen (CPU1, DIMM_A1…, PCIEX16_1, ATX_PWR, U1…, L1…).
  - Each of the model's 38 chips and 10 chokes has gold pads, an outline with its designator, and its print (AUDIO CODEC, LAN, SUPER I/O, BIOS; R22 on the chokes). These are generic names, not real part numbers.
  - The heatsinks are brushed aluminium with milled grooves, and the graphics card is gunmetal.
  - Soft contact shading (ambient occlusion, GTAO) on a computer's real graphics chip.
  - Green callouts (U1, U2, U3) float clear of the object on thin leader lines: the socket, memory and graphics slots on the bench, or the cooler, graphics card and power supply in the built PC. A callout that has no free spot is left out.
  - **Owner:** look and say what to change.
- [ ] The other 22 physics lectures have no presentation: 80-minute theory with drawn pictures, next.
- [ ] **Teacher:** check the eight lectures against the presentations.

### Priority 5: Later
- **Problem generator** (the teacher's top request): 10–20 new, randomised, SymPy-verified practice problems per topic, mixing multiple choice and typed answers. Includes all 10 rows of the integral table (`docs/ROADMAP.md`).
- Test the APK on a real phone: voice dialog, read-aloud, camera/gallery picker.
- The teacher checks the history texts (`M(...)` in `content/topics/ch*.py`) against the textbook.
- Optional: a Telegram message on deploy success or failure (Daromadchi does this).

- [x] **The teacher's third photo batch (2026-12-23).** History: no 2D view (the owner: "remove 2D designs entirely from history"); every slide opens zoomed out and keeps the zoom the reader chose; a drag or click in a scene no longer jumps to another step (the pane's `data-m` was read as a mission card; a `check_site` test). yot.1: a Greek-like city on hills, mountains, the sea, birds, grass. yot.2: the book turns without a stall, a detailed desk, longer texts, the flag on the 1991 page. yot.3: starts with how I. Karimov became President, no Fergana events, a real mug, pen and desk. yot.4: Uzbekistan through the years (1924 with Tajikistan, 1929, 1936 with Karakalpakstan, 1991) on a backlit wooden board, Tashkent, Karakalpakstan, the Fergana valley, the oasis and every region with a fact; the referendum as glass columns with captions. yot.5: the classroom inside a drawn school (lawns, flowers, one flag), the voter walks in through the door, zoom limits inside, a pen that writes the tick, the ballot folded through the slot, counting into piles. yot.6: a bright political map.
- [ ] **Still in the queue (the teacher, 2026-12-23):** yot.4 again (brighter wood, no red tower, fewer dried-land basemaps, a new referendum chart); yot.5 the protocol's route and the CEC building, the city, the chamber (darker, real seats, seated deputies, a speaker), steps 7–10; yot.1 real historic places; yot.6 trees, trains, mirrored years, topic models; yot.2 the frame round the book; yot.3 stickers, texts, light; yot.7 medals; yot.8 a real Earth, space, flags, Africa and Oceania; yot.9 five initiatives, the mountain; battles: no zoom out of the field.


### Work queue (2026-12-24, the teacher's photo batch 4)
- [x] Maths topic list: the teacher's lock is a small padlock (shut and grey = closed to students, open and green = open; the words
  stay in its tooltip), so the titles fit again; the chapter lock the same.
- [x] Home: the biology courses (Botanika, anatomy, Metodika, dentistry) sit inside the biology box under its four tiles; the home page
  has its own UZ / RU / EN switch at the top.
- [x] Cell architecture: models like the teacher's photos (a 3D-printed plant cell, cut-open animal and human cells, a cut neutrophil,
  a teaching neuron, a glossy bead DNA built to B-DNA's measured size), and two new cells, a human cell and a cancer cell, with sourced
  facts (Sender 2016; Hanahan and Weinberg 2000/2011; WHO). For the teacher to check: the cancer cell's inside comes from the animal cell
  model, its nucleus made larger.
- [x] Botanika module 1 (three photos and nine videos): mitosis is now nine real teaching models, one per stage (interphase to
  cytokinesis), walked through as numbered slides with a text for each (the models show an animal cell; the text says how a plant cell
  differs). Fungi and lichens: two real lichens (cup lichen *Cladonia fimbriata*, orange lichen *Xanthoria parietina*) beside the porcini,
  and slides on what a fungus and a lichen are, how a lichen is built and what each does in nature. Ferns and mosses: a vintage botanical
  plate (parchment, engraved look) with both life cycles as rings of numbered stages and each of the 12 stages in 3D, the same 12 stages
  as theory slides, plus "what is it, what does it do" slides; a real fern sporophyte. New real models: a root section, a dicot stem,
  a chloroplast, Volvox and Chlamydomonas. For the teacher to check: the peat-bog carbon figure (IUCN), the species counts.
- [ ] Botanika module 1, from the videos: new animations for tissues and the epidermis, xylem and phloem flow, root growth, the
  vascular cambium, photosynthesis in the leaf, pollination and double fertilisation, a seed growing into a tree, Volvox.
- [ ] Botanika module 2: the teacher's next videos.

### Work queue (2026-12-24, the teacher's photo batch 5: 20 photos)
- [x] A topic's real models: no chips that switch between them; all of them shown together in one place (e.g. the pine and its cone).
- [~] (botany done; anatomy, Metodika, dentistry to come) Botany and every biology course (not History, Maths, Physics): the "why" mission becomes "what is it, what does it do in nature,
  why is it important", with the 3D designs.
- [~] (done: pine, cones on a branch, cycad, spruce, juniper, rose, sunflower head, tomato plants, lily, maize scan, date palm, saguaro; still poor: cotton, carnation; 2026-12-24 checked again: the cotton branch on Sketchfab has no textures and the only Dianthus scan is the wild Carthusian pink, not the carnation, so the current models stay; then searched Objaverse on Hugging Face, which holds Sketchfab's open-licence models plus the Smithsonian, GitHub and Thingiverse sets: the only CC BY cotton is a twiggy shrub with tiny white dots, not a cotton plant, and the GitHub ones are game props or carry no licence; the carnation already used is the best one there); 2026-12-24, after the owner sent reference pictures of the cotton they want: the cotton is now a whole branch built for the course by `tools/bio/cotton.py` (five open bolls with locks, bur walls and fringed bracts, a green boll, a flower, three leaves; six labels) Better models: the Bunya pine and the pine cone, the conifer tree, the flower used in every diagram (topics 3-11 all show the same
  flower), the cotton boll (see-through), the rose (looks dead, stem missing), the sunflower, the tomato, the tulip and lilies
  (a little bigger), maize, date palm, cattail.
- [~] (flower topics show their real plants only; monocot/dicot drawn in cut soil with a sky) Every diagram: either redraw it (real soil, a background, the plants planted in the soil, better models) or remove it; no
  topic may show another topic's flower.
- [x] Dentistry: the tooth must turn freely and be seen from every side (today the view is held to the sides), in every topic.
- [~] (named pins on bacteria, sugar, acid, white spot) Dentistry, caries: the green, purple, white and red circles (bacteria, acid, minerals) are unclear; use better models and name them.
- [x] One mouth and teeth design everywhere: the realistic mouth of the organ library (Human mouth detailed, Mince); drop the pink
  cartoon jaw of the dentistry scenes. Done 2026-12-25: the 3D scenes already use the real tooth, the real 32 teeth and the real
  mouth; now the closed cards' thumbnails are stills of each card's own 3D scene too (`snap` in `dental_stage.js`), and the pink
  2D drawing shows only where the browser has no WebGL.

### Work queue (2026-12-24, the teacher's photo batch 6: 20 photos)
- [~] Cells page (and the other biology pages): slow and lagging; make it smooth. Cells done 2026-12-24: the quality steps down
  while frames are slow (ambient occlusion off, then pixel ratio 1, then the shadow redrawn every third frame); a smaller shadow map on
  phones. The other biology pages still to do.
  2026-12-24 (2): every page's step-down skipped frames slower than 250 ms, so the slowest devices never stepped down (cells,
  organs, body); now frames up to 1.5 s count, and cells judge over 2 s. Cells gain a 4th step (no clearcoat or sheen). Under software
  WebGL: cells 2 → 6 frames/s; body 32 frames/s (12 draws, 60 000 triangles a frame); organs 12 (2 draws: the pixel shading).
- [x] Neuron: torn in the middle "like ripped jeans": the model's cell body had a ragged cut-open front and no back half; it is now
  one smooth dome of the same size cut by a clean plane through the nucleus (`open` in `app/bio/cells_stage.js`), the organelles in it.
- [x] yot.1: no pillars, no historic buildings, a new background; the texts do not fit; redo the design and animations. Done
  2026-12-24: a jigsaw puzzle (`STY.sch.puzzle`, see batch 10).
- [x] yot.2 book: real-looking models (not cartoon); turning a page must not reload, flash white or jump: one smooth page-turn; the book
  is the focus and its text bigger. Done 2026-12-24: the camera stands over the open book, title 58 px and story up to 48 px on the
  page, and the turning page has its texture from the start, so a turn swaps pictures without rebuilding a shader (the flash).
- [x] yot.3 desk: better lamp, cup, pen and notebook models; the lamp must light what it points at. Done 2026-12-24: a real banker's
  lamp, a real cup of coffee and real fountain pens (Sketchfab, CC BY) on a brighter desk; a spot under the green shade lights the
  desk. The light sits inside the shade and points straight down (the owner: "the lamp is not pointed there at all"), so its pool
  lies under the lamp.
- [x] yot.5 smoothness: the Tashkent city drew 35 000 trees (3.6 million triangles) every frame. Now the crowns are low-poly, trunks
  only near the school, and hidden trees are left out: 12.3 → 4–6 million triangles a frame (also faster in yot.8 and the summit).
- [x] (roots sunk into the ground, the person at the rostrum removed, the tally board moved to the side wall; smoothness done 2026-12-24: the city's trees) yot.5: tree roots stand outside the soil; loading and animation must be smooth; remove the person in the parliament; the dark box
  beside the flag goes or moves.
- [x] (one train timeline of 10 stops to the end, 36 m between stops, 2.3 s rides, a real station building, mountains behind the line, signs raised) yot.6 trains: stations further apart and bigger, dates readable, a background; 2-2.5 s smooth ride between stations; trains to the
  last step (no switch to a map after step 9).
- [x] (batch 8: one button per plant, shown one at a time) Botany: every topic shows its models separately side by side (as in topic 2.1).
- [x] yot.7: no magnifying glass; stickers appear and are glued into their empty places, for every place (`STY.tl.stamps`: glue shine, the sticker curls down, smooths, flashes).
- [~] yot.8: done: each lit country painted in its own flag (no poles), no blue ring, ESO's real Milky Way panorama behind. To do: every
  country that recognised Uzbekistan, Central Asia included (the MFA's list is on gov.uz, which this session cannot reach). Done
  2026-12-24: the organisations as a flag plaza in the real Tashkent (`STY.sch.flags`): one pole per organisation, its banner
  (name and date, no emblem drawn) hoisted with the Uzbek flag beneath it, step by step.
- [x] yot.9: no mountain and no two people: a building site (`STY.sch.build`): a real office tower rises one fifth per area, a real
  tower crane lowers a beam to the work band, in the real Tashkent with the TV Tower on the skyline (batch 9: "the building and background is bad": redone with real models).
- [ ] yot.10 gallery (Wikimedia Commons answers 429, too many requests, 2026-12-24; retry later): softer light; the Tumaris picture is not Tumaris; Spitamen shows a lake, Amir Temur shows Samarkand: only pictures
  that fit; step 27: the Shomaxmudovs picture is not that mother: check facts, drop what does not match.

### Work queue (2026-12-24, the teacher's Globallashuv batch: 20 photos, then 4 more)
- [x] No maps any more: glob2/glob8 flag cards on a table, glob5/glob6 a passport with visa stamps, glob7/glob12 a post office,
  glob9/glob13 a jigsaw of flags, glob14/glob15 a railway route with big flags (no gears), glob10 a cut-open Aral diorama
  (not "a swimming pool"); glob1 and glob9 lose their bubble charts.
- [x] glob1 globe without pinned flags and lag, a compass without letters; glob2 a paper calendar torn page by page; glob3 the
  airport off the road, its board with each step and "✓ done"; glob4 the UN flag unrolls on opening, no Uzbek flag over the hall,
  banners for the organisations, euro coins and the full sourced text; glob5 a real container port; glob6 the cash without a loop.
- [x] Body: the female brief high-waisted and full at the back, slate blue (no purple).
- [ ] glob11 heritage: a museum with real photos (Commons was rate-limited; try again).
- [ ] Next subject (the owner, 2026-12-24): *Kompyuter savodxonligi*, a 3D PC builder from the owner's specification and video:
  the latest parts with prices and what each does, a tutorial with hints, then a test without hints (build freely, used parts
  leave the list, a Complete button).

### Work queue (2026-12-24, the teacher's batch 11: YOT, the body, Globallashuv, Physics and three reference videos)
- [x] YOT 1–12: sky and stick, Russian words, the flag in its medallion, a sharp calendar torn page by page (no pens), the chosen
  region lit and the rest dimmed, a faster election, six more reforms (marked "beyond the lecture" for the teacher), a closer
  timeline, the partner countries on the globe (flags and territories, no names), the tower storey by storey with the rank board
  ("146-o'rin"), archers that shoot, chalk arrows that keep off the text, a seed planted that grows into a pomegranate tree.
- [x] Body: the briefs and the bra cover properly at the back and the front.
- [x] Physics: Play starts the step at once; the camera stands in front of the book like the reference videos, framed on the
  apparatus; hovering a numbered part shows what it is and does (57 parts, three languages); the energy ball finishes its run;
  results are printed in a NATIJA card, not over the apparatus; glowing current in clear wires, glowing liquids that tint the
  paper, each apparatus drawn first as a pencil outline then filled in; a green banker's lamp on the desk behind the book.
- [x] Physics, every lecture remade like the reference videos (bigger apparatus on the page, the result shown by an instrument,
  "Speed: N× slower" and an instruction line on the page). Done 2026-12-25: the speed button under Play (1×, ½×, ¼×; the
  apparatus and the autoplay slow down, the camera does not; "Tezlik: 4× sekinroq" on the stage, kept between visits) and an
  instruction line at the bottom of the stage. new3jcn.com and glowscript.org could not be opened from here (the
  network does not allow them); GlowScript's code is MIT, its ideas may be used.
- [x] Body: the stray part at the neck, lag, specialists shown without skin and each with its own organs, the male chest, the
  male genitals like the reference. Checked 2026-12-25: the neck is clean, a doctor shows the body without skin with only their
  organs lit, the briefs cover, and the body runs at 30–42 frames a second even in software rendering (a real GPU is faster).
  The genitals keep their drawn shape; the reference photo is not in the repository, so tell us if it should change.
- [ ] Globallashuv 1–15: the batch of 32 photos (neighbours load, compass, bubbles, views, airport and city, parliament with join
  years, port and map, money, flags, signs, castle, heritage one by one, soil strata, repeated designs).
  2026-12-24, the second queue (12 photos) done: yot8 has no country names on the globe; glob6 real $100 bundles on a table with a
  floor; glob7 a bright parchment map, closer (no flag plaza); glob8 a peace look, a white dove flying each route, wider views;
  glob9 the hexagon map (no plaza repeat); glob10 "change the idea of a castle": a council at a real round table, a leather chair,
  desk flag and nameplate for each organisation; glob11 one heritage site at a time in the middle; glob12 the treaties as a book
  (no soil strata); glob14 the museum table, closer; glob15 a railway look (each route laid sleeper by sleeper, a locomotive running
  on it, on the Central Asia map) and stone pillars for its events. No look is used more than twice in the course.

### Batch 11 (2026-12-24, the teacher's 19 photos): done, waiting for the owner's review
New looks live in `app/history/hist_styles2.js` (inlined after `hist_styles.js`); every new model is CC BY and credited in `app/history/models/LICENSE.md`.
Globallashuv:
- ✅ glob.1 (globe): smooth; the flags are one shader layer, not a canvas repainted each frame.
- ✅ glob.3 (airport board): smooth; the board redraws only when it changes.
- ✅ glob.5 (port) → `terminal`: a real container ship, two real port cranes (Sokol) that swing, dip and set down corrugated 40-ft boxes, one per 250 goods; a stack per bar with its sign.
- ✅ glob.8 (cards) → `loom`: a weaving loom; each country's warp threads are woven in step by step, the legend explains the colours.
- ✅ glob.9 (jigsaw) → `tea`: a choyxona; the teapot pours a bowl for each partner, the six priorities come as dishes.
- ✅ glob.9 (mountain walk) → `hglass`: madrasa niches with real hourglasses; sand runs for the years of each rule.
- ✅ glob.10 (round table) → `summit`: a summit hall (walnut slats, screen with the step's title); the five states at a round table with desk flags and real leather chairs; the organisations' desks rise in a horseshoe, each group tagged with its kind; light runs to them; for the Aral fund five drops fill its basin.
- ✅ glob.11 (heritage pedestal) → `tiles`: a tiled wall built one tile per item.
- ✅ glob.13 (jigsaw) → `yurt`: the yurt's lattice; each member raises a coloured roof sector, flags in a half ring behind.
- ✅ glob.14 (rail line) → `freight`: a landscape with the Caspian; a real electric locomotive and container wagons, a real truck, the ship crossing, dry ports; the risk branches and the planned line explained by colour.
- ✅ glob.15 → `amudarya`: the Amu Darya landscape; the old empire bands, the bridge at Termez–Hairatan, the train to Mazar, the planned line to Kabul, Peshawar and Gwadar with the days saved.
Physics (photos 13–19):
- ✅ Crisp text on every page (both semesters); the uniform field runs smoothly and shows the charge's path; the spectrometer shows the light path; the photoelectric effect has a colour legend and correct electron motion; the mass-defect board no longer hides the animation.

### PC builder round 2 (2026-12-25, the teacher's 15 photos): done
- [x] No default text on the board; hovering any major part or feature shows its name and what it does, each highlighted in its own colour; the board starts empty.
- [x] Choosing a part in the list highlights it (and where it goes) in the scene.
- [x] Hint callouts and info cards can be closed and brought back with a Hints button, everywhere.
- [x] Layout: lesson steps in the left sidebar, the parts list at the bottom; open/close toggles on the side panels (this page and every newer subject page).
- [x] Everything explained: the rear ports, slots and headers have hover info too.
- [x] The case stands further from the board and shows only when it is needed.
- [x] Fans spin about their own centres (now they wobble in and out); the CPU cooler fans spin correctly.
- [x] A see-through button to look inside the case.
- [x] The graphics card in plain dark grey, without the washed-out silver or any maker's lettering (no CC BY card model without real branding was found); more cables inside (front panel, USB 3, HD audio, case fans).
- [x] Info cards (name, Zoom) close; Zoom no longer leaves a stuck card.
- [x] Explore mode: interactive, hover anything for info, open the case to see inside.
- [x] The case gets its front I/O: USB, USB-C, audio, reset, power.
- [x] The PSU and the board's rear ports line up with the case back.
- [x] Lesson: the student drags each part to its place; nothing is placed for them.
- [x] Progress is kept when switching steps; any step can be chosen, except key steps that need earlier ones (a short popup says which).
- [x] More steps, as a real build takes (I/O, M.2 heatsink, cooler bracket, case fans, each front panel wire, cable management, BIOS).
- [x] The motherboard hint: boards come in sizes (ATX, micro-ATX, mini-ITX, E-ATX) that not every case fits; check every part's compatibility before buying.
- [x] Done as: 18 lesson steps, each with the steps it needs; progress and every action saved in the browser; 32 hover features (board, case front, rear I/O, card outputs, PSU inlet); see-through case in every mode.

### Next after the PC builder (2026-12-25)
- [x] Globallashuv 1, step 10 "Open diplomacy in numbers" (bar chart): the bars run past the 100 % scale into their percentage labels (130 %, 100 %); scale the bars so none reaches its label, keep the labels apart, and animate the bars growing one by one with the numbers counting up. Done: the board chart drew counts as percentages; counts now run on their own scale in four even steps, bars grow one after another, a light streak runs along them.

### Batch 12 (2026-12-25, the teacher's 19 photos): queued LAST, after all earlier requests
YOT:
- [x] yot.3 (calendar): tearing the pages off and laying them beside the calendar looks poor: a proper animation (the page tears, falls and lands in a neat row).
- [x] yot.9 (ratings chart, step 9): no overview of what the animation shows: a clear heading and legend for what the bars mean.
- yot.10 battles:
  - [x] Polytimetus, step 3: the horse archers shoot from too far away: they start shooting only once the two sides are closer.
  - [x] Polytimetus, step 5: "the cavalry commander": say which army's commander and which cavalry (Arrian IV.5.7–9).
  - [x] Indus, step 11: by this step almost all of Jaloliddin's army is already dead: show that.
  - [x] Shiroq, step 15: show the blue (Persian) army killing Shiroq; in the battle, Shiroq is an ordinary shepherd, not a soldier.
  - [x] Ankara, step 16: move the Tatar cavalry to the right, swapping places with the Serbian cavalry, and have them strike the Ottoman army from behind (they went over to Temur).
- Done 2026-12-25: the calendar page is pulled, tears along the perforation from left to right, flutters down and lands in a neat fanned row beside the calendar;
  the Doing Business board has a heading and a legend line (`title=`, `note=` on `BARS`); the horse archers shoot only when near (`NEAR`) and circle closer;
  step 5 names Caranus, the Macedonian hipparch (Arrian IV.5.7); unit cards count the living and grey out a unit all but wiped out; Shiroq is a plain
  horse-herd whom the Persian horse rides down; at Ankara the Tatars stand where the Serbs stood, wheel round and strike the Janissaries from behind.
- [x] yot.10 gallery (2026-12-25, the owner: "you havent changed pictures in the portraits to what i told you to change"): the
  frames now show the teacher's pictures: Tomiris (the *To'maris* book cover painting), Shiroq (the herdsman with a staff),
  Spitamen (on horseback with banners), Amir Temur (seated, crown and sword), the Jadids (the
  collage), the Shomahmudov family (their monument in Tashkent); Jaloliddin keeps the Chingiznama miniature. Overlaid text and
  black bars were cropped; the plaques say what each shows. **For the teacher:** these pictures came without an author or
  licence (`app/history/models/LICENSE.md`): confirm they may be shown on the public website.
- [x] Navoi (2026-12-25, the owner: "No fix it" on whether the turban-and-globe portrait is Navoi): it is not, so his frame shows
  the museum portrait of Navoi again (attributed to Mahmud Muzahhib, Mashhad; public domain).

### The encyclopedia (2026-12-29, the owner's floating-records video)
`encyclopedia.html` (home: the 📖 tile under the chosen subject; since MAT-15 the subject card itself): one 3D volume per subject (maths 32 topics, biology 82, history 27, physics 30, IT 20), the topics inside as spreads, contents with the parts and their pages, thumb tabs, curling page turns, a list of all topics, three languages, a phone layout, its own loader. After the owner's review: no disc on the pages, no floating signs, the closed volume of photo 6 for every subject. Checked by `tests/check_site.py` (`encyclopedia`). Next: the owner's look at it.

### Physics: the bench look (2026-12-29, the owner's three reference videos)
- ✅ Every apparatus is a cartoon model: toon shading in three tones, thick dark outlines, cream board on graph paper, seen three-quarter from the front right; parts named by tags on leader lines; hover cards unchanged (as the owner asked).
- ✅ The notebook's page text is now a card beside the scene: the step's result, then tabs *Umumiy* (the step, the question, *Javobni ko'rsatish*), *Qismlar* (each part with what it does, pointing at a row marks the part; the coloured marks) and *Formula* (the formula and its symbols); it folds away with ⟩ (folded by default on narrow screens).
- ✅ A toolbar under the scene (reset view, replay the step, zoom, labels on/off, save a picture) and a strip of the course's lectures (a small picture of each one already opened, ‹ › to move).
- ✅ Fixed: the outline shader of round parts never compiled (it used a value the basic material does not have), so balls and wires had no outline.
- Open: the owner looks at the new look on the classroom board.

### IT courses rebuilt from MIT (2026-12-29, owner: "Take free MIT courses … check facts from MIT … the design … for computer literacy … 3D and interactive")
- ✅ The look of the PC builder (`pc.html`) on both IT pages: white datasheet paper with a dot grid, soft shadows, room lighting and ambient occlusion (on a real GPU), a FIG. caption, corner marks, AZ/EL/ZOOM readout, view buttons (home, −, +), numbered green badges on the parts and numbered tabs.
- ✅ **Cybersecurity rebuilt on MIT 6.566, Spring 2026** (Jira MAT-28, owner: "same with cybersecurity it is even 2014, no it is not going to work"): 16 lessons in 5 chapters (basics and isolation: what security is, isolation, WebAssembly, TPM; security architecture: OpenSSH, Google, iOS, the web's same-origin policy; software security: Baggy bounds, symbolic execution and fuzzing (EXE), the 2024 xz backdoor; network and cryptography: TCP/IP attacks, TLS and certificates, passwords, TOTP, U2F and passkeys, Signal-style messaging; the AI era: prompt injection, the dual-LLM pattern and CaMeL), every fact from the 2026 lecture notes and guest lectures, simpler words, one new idea a step. Replaces the 6.858 (2014) lessons below.
- ✅ Step 1 of every IT lesson shows only the start (at most two parts, no attack) and each later step brings at most three new parts; `tests/check_it.py` fails otherwise (owner: "i am at 1st step and being shown step 3 in the animations already"). System design d1, d4, d5, d6, d7, d10, d11 trimmed; d1 and d5 got one more step each.
- ✅ **Homework read on the device, the Claude API removed** (owner 2027-01-02, MAT-48 step 1): photos, PDFs (scans too), Word, PowerPoint and text files are read in the browser of whoever uploads them (`app/web/reader.js`: pdf.js, Tesseract.js in Uzbek, Russian and English, mammoth, JSZip), free and without limits; the tasks and answers are split at their numbers; the paid `supabase/functions/hw-read` is gone. Next (MAT-48): the teacher's answer key as the checker for every subject, then SymPy in the browser for maths and physics.
- ✅ **Homework checked against the answer key** (owner 2027-01-02, MAT-48 step 2): the teacher writes the right answer under each task (or reads the key from a file by task number; several accepted answers with `|`); handed-in work is checked on the teacher's device (`app/web/check.js`): test letters and numbers exactly, written answers by their words, and on request answers in other words or another language are found by meaning and marked *partly* for the teacher to read (a sentence model in the browser; it never makes an answer right, since it cannot tell a wrong fact on the same topic); each answer is marked right / partly / wrong with the key beside it, and a grade is suggested that the teacher puts in with *Use*. The key is in `hw_keys`, which only the class's teachers can read. Owner, once: run `supabase/schema.sql` again. Next: step 3, SymPy in the browser for maths and physics.
- ✅ **3D body: the bottom bar fits** (owner 2027-01-01, MAT-47): its buttons wrap onto a second row instead of running off the screen (it scrolled sideways with a hidden scrollbar); phones keep one row that swipes and scrolls with the mouse wheel.
- ✅ **Steadier CI** (2027-01-01): the home tile check clicks the tile again only while the home page still shows (a second click on the hidden tile failed part 1 on a slow runner); the dentistry ▶ check waits for the next step instead of a fixed 0.3 s; the student chip check loads the page again once if the chip does not come, and says what the page showed; the AI window check opens topic 1.1 directly instead of going through the home tile again; the accounts check turns the service worker off (it fetched supabase-js and config.js past the test's fake server, the cause of the missing account chip and welcome card); the board sign-in check waits until the sign-out has reached the server before it opens the page again (it failed on slow runners, which held back the deploy of PR 128).
- ✅ **3D body fixes** (owner 2027-01-01, MAT-38/39): the painted nipples are gone from the atlas skin; the bald stand-in skin with white eyes no longer shows while the realistic bodies load (a *Loading the skin…* note instead; it stays only as the see-through shell, or if the realistic bodies fail); the heart and breathing start still and move only after ❤ (they redrew the body ~30 times a second and froze `biology.html#oan.12`); slow computers may draw at half resolution; the bodies are always in underwear when the page opens, with a *Kiyimni yechish* (Remove clothes) button to take it off. Next: a better-looking male model with modelled hair (MAT-45).
- ✅ **History maps: two-letter country codes** (owner 2027-01-01, MAT-40): UZ, KZ, KG, TJ, TM, AF … on every map (`content/history/iso2.json`, made by `tools/history/iso2.py`); disputed areas with no ISO code keep their names.
- ✅ **Play and Stop, physics fixes** (owner 2027-01-01; Jira MAT-41 … MAT-44):
  - Physics and History: the scene moves only while ▶ is on. ❚❚ freezes it. A step change still eases the parts into place (History: ~2.5 s to settle, then it stands still).
  - Physics: the x(t) board draws its line in the first two steps too (it was empty). The card's hide button has a drawn chevron, centred. The lecture strip under the scene is gone; the left list already navigates.
- ✅ **Renamed to Bilimify** (owner 2027-01-01; the name of the domain bilimify.uz, which the owner checked is free):
  - Every visible name is changed: page titles, the logo text, loading screens, sign-in and admin pages, notifications, and the Android app name.
  - Kept on purpose: the repository and the website address (matqalqon.github.io) until a new domain is set up; the `matqalqon-…` localStorage keys, so no one loses progress; the credits inside the model files.
- ✅ **The home page continues the real last lesson** (owner 2027-01-01: the big tile always said *Davom etish* with § 1.1):
  - `app/web/last.js`, inline on every page, keeps the last lesson opened on any subject (localStorage `matqalqon-last`). Maths, Physics, History, Biology, the IT courses and the PC builder write it when a lesson is on screen.
  - The tile shows *Davom etish · <subject>*, the lesson and how far into its course, and opens that lesson. With no lesson yet, it says *Boshlash* (Start) with § 1.1.
  - The maths page's own first topic, shown under the home page on load, does not count as opened.
- ✅ **PC: plugs in their sockets, clear hints, smoother** (owner 2026-12-31, six photos):
  - Every cable plug (24-pin, EPS 8-pin, video card 12V-2x6, CPU fan, system fan, front panel, front audio, USB 3, USB-C) now has the size of its socket and sits on it. The cable leaves the back of the plug. The sockets were measured from the motherboard model's own meshes (`SOCK` in `pc.js`), and the click boxes moved with them. The video card model has no power socket, so one is drawn on its top edge.
  - The PSU's rocker switch was never found (it was looked for after the PSU's meshes were merged), so it did not move and the hint pointed at the grille. It is found now, rocks between O and I, and Maslahat flies to it.
  - Fault 8: the toast said "open the heatsink cover", but the part is the *Disk vinti* (drive screw). The toast now names the screw, and Maslahat's arrow flies to it.
  - Smoother: the 79 see-through click and hover boxes were drawn every frame (156 draw calls for nothing); they are skipped until lit (599 → 435 draw calls). The video card model is simplified to about a third of its triangles (800k → 594k in the scene).
- ✅ **PC Repair you can solve; 3D views inside their border; a steady home page** (owner 2026-12-31, five photos):
  - Every fault has *Qanday tuzatiladi* (How to fix it): numbered steps in three languages. `check_pc` requires at least 3 steps per fault.
  - *Maslahat* flies the view to the place and pulses it with the orange arrow.
  - A click on the place, or within 36 px of it, counts. The PSU's small I/O switch sat inside the box of the PSU screws, which took the click ("Bu yerda hammasi joyida").
  - `app/web/nav3d.js` keeps every registered 3D view inside a border: the point looked at stays near what the page itself last showed (0.45 of the view distance), the zoom within 3 times it, and on pages with a floor the camera stays above it. The lowest turning angle is worked out from the camera's height, so the turning point does not move. A page can also give a box (the PC desk). The page's own camera moves (fly to a part, a step's view) set the new home; a drag, a wheel step, the arrows and the slowing down after a drag do not.
  - The home page draws the account tiles it had last time (kept on the device) until the account has loaded, so a reload no longer changes the tile sizes. `check_accounts` measures this.
- ✅ **PC builder: Repair texts, a dark case, smoother 3D** (owner 2026-12-30: "what tugma? no enough info"; "change the pc case's color to something more casual… Make it black or dark grey"; "the 3D is not smooth"): the first faults now name the button (the case's front power button ⏻, or the I/O switch on the back of the power supply) and say what is and is not working. The case is dark grey (`app/computer/pc.js`). Shadows are redrawn only when a part moves, not when the view turns, and the soft contact shading (GTAO) is skipped while the view moves and drawn once it stops.
- ✅ **Light and dark theme on every page** (owner 2026-12-30: "Where are dark and light theme toggles? I dont see them throughout the app"): a ☾ / ☀ button after EN in each page's UZ RU EN switch (`app/web/theme.js`, inline on every page). The choice is kept on the device and is light by default. Dark mode inverts the page's colours and turns pictures, videos and 3D views back to their real colours; the IT pages keep their own dark palette, which uses the same setting.
- ✅ **System architecture re-sourced on MIT 6.1800, Spring 2026** (Jira MAT-28b, owner: "why system architectyure is still 2018?"): the 14 lessons now cite the 2026 lecture slides (naming and DNS, networking, TCP, the application layer and CDNs, reliability and RAID, logging, distributed transactions, replication). Facts the 2026 slides state differently were corrected (DNS arrived in the early 1980s, not "1982"; the replica example is A=20 and A=30 as in lecture 20); claims no 2026 source makes (Moore's law, "MIT calls this fate-sharing") were removed or no longer credited to MIT. The 2026 course has no performance lecture (lecture 7 was cancelled), so latency, throughput, the disk example, the useful numbers and the cache formulas (d2, d3, d7) still cite MIT 6.033 (2018), lecture 7, and say so.
- ⛔ (replaced) **Cybersecurity**, 12 lessons in 6 chapters from the MIT 6.858 *Computer Systems Security* (Fall 2014) lecture notes: policy, threat model and mechanism; buffer overflows and their defences; privilege separation and sandboxes; the web's same-origin policy and its attacks; network attacks and TLS; people, side channels and leaks; and the AI era (OWASP Top 10 for LLM Applications 2025). Replaces the earlier 9 lessons.
- ✅ **System design** (was *System architecture*, same page `arch.html`): the 9-chapter, 40-lesson plan of the course the owner sent (designed-to-scale.vercel.app; only the order of topics is used, none of its text). Chapters 1–2 written, 8 lessons, every fact checked against MIT 6.033 *Computer System Engineering* (Spring 2018) lecture outlines: how a request travels (DNS, TCP, layers), latency and throughput (queues, p99, Little's law), napkin maths (MIT's numbers), vertical and horizontal scaling (availability), load balancing (nginx's methods), stateless services (fate-sharing, Twelve-Factor VI), caching (average access time, LRU) and content delivery (fibre speed, CDNs).
- ✅ Fixed (maths practice): a formula's invisible KaTeX struts covered the *Hint* button of the problem above it, so a click sometimes missed (found as a flaky browser check); formulas in problems now let clicks through, and the check tests that nothing covers the button.
- ✅ Fixed: English text showed "9,000" as "9.000" (the text was translated twice); memory cells taller with bigger text; servers spread so every badge shows.
- ✅ **Chapter 3, Data and storage, first six lessons** (Jira MAT-12): SQL and NoSQL, indexes (B+trees and the cost of a seek), storage engines (log, memtable, SSTables, compaction) from MIT 6.830 *Database Systems* (Fall 2010) lecture notes; replication (availability, primary/backup, split brain, GFS's three copies) from MIT 6.033 lectures 14 and 19; sharding (hash, range, round robin; MIT's auction example) from 6.830 lecture 17; consistent hashing (the ring, virtual nodes, copies on the next N servers) from Karger et al. (STOC 1997) and Amazon's Dynamo paper (SOSP 2007). Every moved-key count is computed by the checks. `tests/check_it.py` now also refuses a level the page cannot show.
- ✅ Encyclopedia loader cleaned (no seal, no flying symbols; a red ribbon bookmark), Jira MAT-10; History gallery plaques show under the frames again, MAT-14.
- ✅ Home (Jira MAT-15, owner: "When i press on any subject … the encyclopedia should open … I dont need other section called encyclopedia separately"): each subject card opens its encyclopedia volume; the separate tile is gone; the IT volume gained Computer literacy (the PC builder's 18 lesson steps), so its three courses are inside. Home still lists the topics of the subject last chosen, with Biology's 3D body and organ library and IT's three course tiles.
- ✅ IT pages smooth (Jira MAT-16, owner: "the page is laggy"): the scene is drawn only when something changes (at rest: no frames at all, checked), the sun's shadow map only when a part moves, ambient occlusion only on the still frame, pixel ratio at most 1.5, labels re-laid only when the view or a part moves. The course name under the logo follows the language (it stayed in Uzbek).
- ✅ Crowded views fixed by the page itself (Jira MAT-17, owner: "it starts becoming messy … change camera view, so the class will be visible from above"): each step is scored from up to 15 camera angles (the usual view, higher, up to about 75° from above, and turned a little either way): labels without a free place, labels on another arrow, arrows crossing, parts covering each other, leader lines. The camera moves smoothly to the clearest angle; a clear step keeps the usual view; steps with side-text tables stay lower so the text reads. Link labels also try spots along their link and keep off other arrows. The browser check fails if a step ever turns to a more crowded view. Cybersecurity: 27 of 72 steps turn.
- ✅ Home subject cards show only the subject's name (owner 2026-12-29: "just put the subjects name and no sub names there"); a long name hyphenates in its language.
- ✅ IT courses (MAT-18, owner 2026-12-29): the step line runs to the current dot; a ☾/☀ dark mode switch (its own palette in `app/it/it.html`, `html.dark`, chosen colour by colour, not flipped; floor, lights and platforms follow; kept on the device); the floor is the owner's reference: plain, with small "+" marks in a grid; the parts are remodelled: rounded glossy hexes on a plinth, servers with rack grooves, status lights and vents, database drums with seams, a laptop with keys, trackpad, hinge and a browser window, a rounded phone, disk and lock (three.js `RoundedBoxGeometry`, `LatheGeometry`, clear-coat material).
- ✅ IT scene (MAT-19, owner 2026-12-29): a part appears only at the first step that uses it (nothing waits ahead of *Next*); links are dark lines (light in dark mode) that touch both parts, with no extra link labels; a packet is a glowing comet with a trail, its colour fills the line behind it, and a ripple marks its arrival (`app/it/it.js`).
- ✅ 3D views (MAT-21, owner's video 2026-12-29): turning a model over the top again and again no longer moves the point it turns about. `app/web/nav3d.js` lifted the view whenever a turn took the camera under the floor, so the model drifted off and could not be turned; now a turn keeps only the point looked at above the floor (arrows and pans still stop at it). Checked by `turn_steady` in `tests/check_site.py` (fails on the old code).
- ✅ Home (MAT-20, owner 2026-12-29: "remove these topics, and move them inside of the dictionary"): the home page lists no chapters, courses or lectures any more. Each subject card opens its encyclopedia volume, which holds them all (`encyclopedia.html`). The page tiles stay: 3D body, organ library, dentistry, the IT courses. *Continue* opens the last topic. A copy without the other subjects (claude.ai) still lists the maths chapters.
- ✅ MAT-22 (owner 2026-12-29): the line through "Энциклопедия" on a volume's title page now sits under the word (it was drawn at a fixed height, so a two-line title pushed the word onto it), and counts take the Russian forms (1 тема, 3 раздела, 44 тем); *Проектирование систем* is now *Системная архитектура* (uz *Tizim arxitekturasi*, en *System architecture*); every ‹ › button on every page has its arrow drawn as a chevron in the exact middle (`app/web/chev.js`, inline on every page: the font's ‹ › sit low and to one side); the IT parts are numbered in the order they come onto the floor (01, 02, 03 …, not their place in the lesson's list); simpler words in the IT courses: хакер / xaker / hacker for противник, злоумышленник, враг, raqib, adversary, attacker; центр сертификатов, предположение.
- ✅ MAT-23 (owner 2026-12-29): the home page shows the subject names only: the IT course tiles (Computer literacy, System architecture, Cybersecurity) and the biology page tiles are gone; the IT card opens the IT volume, and the Biology volume now opens the 3D body, organ library, dentistry and cells (its first part, *3D sections*).
- ✅ MAT-24 (owner 2026-12-29): Physics speed: the speed is shown as a number (0,25× … 10×, decimal comma in uz/ru); **−** slows down to 0,25×, **+** speeds up to 10× (autoplay and apparatus follow, the camera does not); each button says what it does on hover, in three languages.
- ✅ MAT-25 (owner 2026-12-29): every physics apparatus step animates something related to the step; clear charge signs in lecture 13. Lecture 13: q₁ > 0 red, q₂ < 0 blue, bigger signs; like charges push apart in step 3; step 5 cleaned: exact equipotentials (contours of φ = Σq/r; the traced ones wound round many times), half the field lines and fainter, the test charge rides the real equipotential, one tag. The steps where nothing moved now move (found by comparing frames over 6 s): the cart rolls (1.2), the ball is lifted again and again (6.1), the cylinder replays all four processes (12.5), compasses carried round the magnet (16.1), Oersted's current on and off (17.1), current along the solenoid (17.3), the iron core in and out (17.4), the self-induction switch cycles (18.6), the capacitor's field shimmers (II 2.1), light pulses from the open Fresnel zones (II 6.2).
- ✅ MAT-26 (owner 2026-12-29): PC builder: the page no longer freezes while loading (textures sent to the graphics card one per frame and shaders compiled before the loading screen goes; models decoded by the browser); Dars always opens at step 01; *O'rganish* is replaced by **Ta'mirlash** (Repair: 8 faults, each with its signs at power-on, a hint and the reason); at the end of Dars a six-scene show of how the PC works (power, cables, data path, airflow, cooler). New browser check `pc_builder`.
- ⏳ MAT-27 (owner 2026-12-29): IT courses: hover cards stay while pointed at, else 6 s; ⏭ skip button (to the end of the step's animation, then the next step); level badges explain the level on hover; the red level is *Qiyin*. Step 1 showing later parts (DNS resolver, the hacker attack) is fixed with the MAT-28 rebuild, where every step 1 shows only the starting part (checked by check_it).
- ✅ Test: the crowded-step label check (History, Physics) measures once the step has settled (a slow runner could catch a label still moving).
- ✅ The same for every subject (owner: "why not to do those things now?"): Physics, History, the encyclopedia, the biology course, cells, the organ library and the dentistry cards draw only when something changed (`app/web/still.js`; 0 draws at rest measured on Physics, the encyclopedia, biology and dentistry); pixel ratio at most 1.5. Physics and History turn the camera to the clearest view of a crowded step and keep every label clear of the others (`app/web/view.js`): crowded steps 18 → 0 of 166 (Physics), 8 → 0 of 171 (History). CI's browser checks now run in three parts (part 2 had reached the 25-minute limit).
- [ ] Next PRs: the rest of chapter 3 (unique IDs, CAP, consensus, transactions, files), then chapters 4–9 (data and storage, communication, reliability, architecture, security, shipping, whole systems), 32 lessons, from MIT 6.033 lectures 14–25 and other MIT OCW courses.
- [ ] For the teacher: the Tashkent–Frankfurt distance (≈ 4670 km, great-circle) and the Frankfurt origin are examples; the CDN and load-balancer numbers marked "example" are made up for the sums.

### Information technology (2026-12-29, the owner's video): System architecture and Cybersecurity
- ✅ Home: *Kompyuter savodxonligi* became **Axborot texnologiyalari / Информационные технологии / Information technology**; pressing it opens three courses: Computer literacy (`pc.html`), System architecture (`arch.html`), Cybersecurity (`security.html`).
- ✅ The video's layout (`app/it/`): course tree with levels, live numbers, an isometric 3D scene played step by step (hover or click any part for what it is and why it matters), the step card (*good to know*, *what changed*, *you'll learn*), theory with formulas, practice (checked examples, quiz, task), lesson plan for 80 minutes.
- ✅ System architecture, 8 lessons (MIT 6.004, 6.1800): the CPU and memory, the cache, the bus and I/O, the operating system, the network and the web, queues and load, caching and replicas at scale, reliability.
- ✅ Cybersecurity, 9 lessons (MIT 6.1600, 6.5660), current practice: CIA and risk, NIST CSF 2.0, the law ZRU-764; passwords, Argon2, MFA and passkeys; social engineering, AI phishing and deepfakes; symmetric crypto and hashing; Diffie–Hellman, RSA, TLS 1.3; firewalls, DDoS, IDS, VPN and Zero Trust (SP 800-207); OWASP Top 10:2025, SQL injection, the XZ Utils backdoor; AI systems (OWASP LLM Top 10 2025: prompt injection, excessive agency); post-quantum (FIPS 203/204/205, Mosca's inequality) and incident response (SP 800-61r3).
- ✅ Owner's review (3 screenshots): parts placed further apart (1.3x), the right panel's texts shorter and plainer (average English step 305 → about 210 characters), applied to every IT lesson; a phone view with a taller scene.
- ✅ Loading screens of their own (`arch`: requests through a load balancer to servers and a database; `sec`: attack packets bounce off a shield, a padlock closes). Labels no longer flash in a corner when a lesson opens.
- ✅ Checks: `tests/check_it.py` in CI (59 examples recomputed, 85 quiz questions, 113 steps, three languages); `check_site.py` plays every lesson and step of both pages in three languages and checks that no two labels cover each other.
- [ ] For the teacher: check the OWASP rankings, the 2024 Hong Kong deepfake figure and the Mosca years against the current sources (marked in the lessons); map the lessons onto the faculty's own syllabus (no official TATU syllabus was found online).

### Computer literacy (2026-12-24): the 3D PC builder
- ✅ `pc.html`: a new subject on the home page (*Fanlar → Kompyuter savodxonligi*) from the owner's PDF spec and reference video.
- ✅ 17 parts with what they do, specs and prices (launch prices for the CPU and GPU, "≈" street prices for the rest, December 2026; the teacher should check them).
- ✅ Explore (the built PC, click any part), Lesson (10 steps, hints: where and how), Test (no hints; used parts leave the list; *Yakunlash* checks 18 points and boots the PC).
- ✅ Style like the reference (owner: "I want the style to be like in the 2nd photo"): toon colours, ink outlines, cream blueprint, a long lens.
- ✅ The motherboard is 1.9x on the bench and real size in the case (owner's request).
- ✅ Checked in the browser: all 10 lessons played through, the test built in full scores 18/18. `tests/check_pc.py` in CI.
- [ ] Next: the owner's review; phone layout check; smaller textures if loading is slow (about 9 MB of models).

### Work queue (2026-12-25, the teacher's batch 14: 8 photos of the PC builder, and the subject icons)
- [x] Lesson step 1 "too much info": every step's text and hints cut to the essentials, in everyday words (`content/computer/pc.py`).
- [x] Hover texts not understood ("PCIe x16 (pastki, x4)", "Sokket LGA 1851", "24-pin ATX kabel", "Ona plataning asosiy quvvati"):
  every name and text rewritten for beginners, without trade names; each says what the thing does ("Bu sim butun ona platani tok bilan
  ta'minlaydi"), in uz/ru/en; the checks and the system log too.
- [x] The things "hanging" on the case side: cables swung through the solid side panel between their points; the curve is now kept inside.
- [x] The rear ports: the Wi-Fi box was too big and three ports shared one box; now one box per port, measured on the model (2 gold
  Wi-Fi antenna sockets, USB-C, red USB, HDMI, DisplayPort, DVI, black USB x2, blue USB x2, the internet socket, optical out and the
  five audio jacks), each with its own text.
- [x] The case answers the pointer in the see-through view too (where nothing inside is under the pointer).
- [x] Home page subject icons: 3D renders of the project's own models (a z = sin x cos y surface, the DNA model, the Kalon minaret,
  the compass, the assembled PC) instead of emoji (`tools/icon/subjects.py` -> `app/subject_icons.js`, `app/icons/`).
- [x] PR #89 was red (a dental check expected the old drawn thumbnails): the check now accepts the 3D stills, which hold still too.
- [x] One of two CI runs on main failed "biology: no label runs past the drawing" (passed in the other run, same commit): the check
  now waits up to 5 s for the camera to settle, then measures as before.
- [x] graphify (owner: "it will help me to burn less tokens"): a local code map Claude queries before reading files
  (`.claude/`, `.graphifyignore`, `docs/DECISIONS.md`); built at session start by the environment's setup script.

### Jira (2026-12-27): the owner's backlog is now in Jira (matqalqon.atlassian.net, project MAT); work is taken from the tickets
- [x] MAT-1 Finish student accounts: every acceptance criterion checked. `tests/check_accounts.py` now also signs a student up,
  in, out and in again on a phone screen (section 9: through the welcome screen, Google, and the phone's own settings button).
- [x] MAT-3 Live teacher locks: besides the live channel (Supabase Realtime), every page reads its class's open topics again every 6 s while it is shown, and at once when the phone wakes, the tab comes back or the network returns, so a lock reaches a phone within 10 s even when the live message was lost. `tests/check_accounts.py` checks it with a change that sends no live message.
- [x] MAT-5 Problem generator for the first 3 topics (1.1, 2.1, 2.2): `content/topics/gen.py` has 27 templates (10, 8 and 9) and makes a bank of 162 problems at build time; *Amaliy mashq* shows 12 at a time (both choices and typed answers: fractions like 3/4 and complex numbers like 2-5i), marks each right or wrong with the answer, counts the score, and *Yangi to'plam* draws a new set. In 1.1 only taught subsections are used once any is marked. `tests/check_maths.py` evaluates each problem with SymPy (it prints "generated problems: 162"; any wrong answer counts in FAILS), and `tests/check_site.py` (`generated`) checks the pane in three languages.
- [ ] MAT-6 First Android app build: the APK builds in GitHub Actions (*Build APK*, green). Its offline copy is now checked before Gradle runs: `tests/check_android.py` opens `www/index.html` from `file://` with every network request blocked and opens 1.1, 2.1 and 2.2 (drawing, theory, practice, formulas), without a JavaScript error. **Owner:** install the APK from the run's *MatQalqon-apk* artifact on a phone and open three topics; then the ticket can close.
- [x] MAT-8 Works offline: `app/web/sw.js` now also serves the pages offline (pages from the network first, the cached copy without one; three.js, KaTeX and fonts from the cache), and every page (`app/web/offline.js`, inline beside the guard) saves itself and what it loaded after a visit. `tests/check_offline.py` (CI) visits the maths page and a physics lecture, turns the network off and opens them again with their drawings. Only pages seen once work offline; signing in, live locks and the AI need the network.
- [x] CI: the browser checks outgrew one 25-minute job (the job was cancelled at its limit with check_site still running), so `check_site.py --part 1|2` runs as two jobs side by side; the required check *Browser tests* is a small job that passes only when both parts pass.

### Work queue (2026-12-27, history views stay in their world; arrows on phones only)
- [x] "Don't show the edge and those white areas from the animation in all topics. It is too far away and those borders should not
  be crossed" (the yot10 battles): the land now goes on past the field to the haze (hills, then higher ground, coloured like the
  field's own edge), the field's rim meets it at one height, the view may zoom out to 175 at most and tilt to 70° at most, and the
  camera never goes under the hills (`SC.ground`, `app/history/hist_stage.js`). The painted ridge ring is gone.
- [x] "The animation shouldn't go to the top too, there should be a border there" (the yot10 gallery): a room scene names its box
  (`SC.room`); camera and target stay inside the hall, under the ceiling and between the walls.
- [x] "Remove those up, left, right, down buttons from the PC version. I told you to add it only for mobile resolutions": the
  arrow pad (`nav3d.js`) and the PC builder's own arrow buttons show only on phone screens (width up to 900 px, or height up to
  500 px); computers move the view with the arrow keys.
- [x] Old test screenshots that had been committed in the repository root are removed; `/*.png` is in `.gitignore`.
- [x] "Make it possible to remove [the glass] in O'rganish and in the test too": in O'rganish a click on the glass takes it off onto
  the desk and a click on it there puts it back (`glassBack`, `app/computer/pc.js`); the test already did it (click the glass, then
  pick it up from the desk or its card and click the open side). The O'rganish hint says so in three languages.
- [x] "Why is it so difficult to remove the glass? Hover the glass too on all 3 pages, and when pressed on the glass remove it": in
  O'rganish, Dars and Test the glass on the case lights up and names itself under the pointer ("Click: the glass comes off") and one
  click takes it off (`glassAt`, `glassHover`, `glassClick`); in the lesson that click also counts for "Open the case" while it is due.

### Work queue (2026-12-26, moving the view; PC builder: wires, holes, the glass)
- [x] "When I press up, left, down, right it moves by some pixels; it should move smoothly until the user stops pressing. Where there
  is no place to go down it goes under the surface. Apply this navigation and the buttons to all subjects and topics":
  `app/web/nav3d.js`, inlined on every page. Held arrow keys (over the view) and a four-arrow pad in the lower right of every 3D view
  (maths, history, physics, the body, organs, dentistry, cells, the biology course; the PC builder keeps its own buttons) move the
  view smoothly while held. It stops at the floor (the desk, the ground, the map board) and never goes so far that what it showed
  leaves the picture. Slide arrows still turn slides when the pointer is not over a 3D view.
- [x] "Can you move them lower like many mobile apps have them, in the lower right": the pad now sits in the lower right of every 3D
  view, lifted only as far as needed to clear what is already there (a credit line, a button bar), and it keeps off the scene's
  labels and drag handles (maths: the points you pull).
- [x] "What are these wires? They are not connected nor coming or going anywhere": the front-panel wires now leave from plugs under
  a front I/O board (a small green board on a steel bracket under the top ports), as in a real case.
- [x] "Why are holes not shown, for which and what wires are for?": seen from behind, each opening names what plugs into it (the
  graphics card's ports: the monitor cable; the board's ports: keyboard, mouse, network, Wi-Fi; the power supply socket; an empty
  card opening). A name that would cover something else stays hidden. Not in the test.
- [x] "I still can't move the window from the case" (step 16): the empty side, filled light blue as the target, looked like glass
  already on the case, and the glass card was off-screen in the parts list. Now the side is lit by its outline only, the glass lies
  on the desk beside the case (the view takes in both) and can be picked up there or from its card (the list scrolls to it), and it
  is held upright.

### Work queue (2026-12-26, PC builder: the part in the hand)
- [x] "When I have something in my hand I need to be able to cancel that by pressing the right mouse button; I chose the thermal
  paste and can't get rid of it, I press on anything and can't choose the next item": a right click (without dragging; a right
  drag still pans) puts the part back in the list, and the hint says so. A click on the scene's own controls (the socket lever,
  a lid) now works with a part in the hand, in the lesson when that click is due and in the test; the part stays in the hand.
- [x] "Moving around the 3D field is very hard: let me use the arrow keys, and on the phone too; I can't press on the motherboard
  and bring it to the case": the arrow keys move the view, and ◀ ▲ ▼ ▶ buttons in the view bar do the same on a phone (hold to keep
  moving). A part that lies in the scene and still has to be placed can be picked up by clicking it (in the lesson only the one the
  step asks for).
- [x] "When I press on items two times, take me to that thing": a double click on a card flies the view to the part, or to the place
  it goes when it is not in the scene yet, and keeps it in the hand.
- [x] "It is going through the fan": the loose power cables (before they are tied) now go in front of the cooler, the memory and the
  video card instead of through them; they are drawn again when the card goes in after them. Checked by sampling every cable.
- [x] "Why is the video card not out at the back?": the case model has its own plate over the two card slots, which stayed after the
  covers came off. It now goes with them, and the card has its metal bracket with its outputs (RTX 5090 FE: 3 DisplayPort, 1 HDMI).
- [x] "At step 15 I can't move it anyhow": a drag that started on a label over the scene (the yellow hint sits in the middle) did
  nothing; labels now let drags through, only their buttons take clicks. The new hint text and the test's intro tip no longer
  overlap (the tip hides while a message shows).
- [x] "The case was closed with the window somehow" (step 15): found with the next batch (below): the open side, lit as the place
  for the glass, was filled light blue and looked like the glass itself.

### Work queue (2026-12-25, phones: "smooth mobile resolutions too for everything")
Every page was checked at 390×844 (portrait) and 844×390 (landscape) with phone emulation (touch, mobile viewport).
- [x] Cells: the header (search box) and the menu row made the page 1274 px wide on a phone; now it fits, the search box
  shrinks and the title ellipsizes.
- [x] Physics, history, biology held sideways got the three desktop columns (a 200 px wide centre); phones in landscape now
  get the one-screen layout with the side list in the ☰ drawer, and the 3D stage nearly the screen height.
- [x] PC builder held sideways: the 3D view takes the screen height and the parts run down a column on its right (pick a
  part and place it without scrolling); portrait as before (parts under the stage).
- [x] Organs held sideways: the 3D view was taller than the screen (min 360 px); now it is 84% of the height with a slimmer
  organ strip.
- [x] Home: on narrow phones the language buttons covered "MatQalqon"; the header now shrinks to fit.
- [x] Maths drawings on a portrait phone were cut at the sides (1.1's plane, 2.1's sequence): a scene loaded while its pane
  was hidden was framed for a square and never framed again; the stage now frames it when it first gets its real size, and
  on a portrait view steps back until every corner of the drawing is on screen (`app/kit.js`, desktops unchanged).

### Work queue (2026-12-25, the teacher's batch 16: loaders, labels, cooler, RGB, test hover)
- [x] "All pages should get their unique loading depending on a subject, don't use simple animations": `app/web/loader.js`, inline on
  every page after the guard. Each subject draws its own animation: maths (a sine curve drawn, a point riding it with its tangent,
  the area filling), physics (pendulum, wave, atom over an open book), history (an hourglass that runs out and turns over, a
  timeline), biology (a seed roots and grows), body (a beating heart, ECG, circulating blood), organs (breathing lungs), dental (a
  toothbrush on a molar), cells (mitosis, a turning DNA helix), PC (a motherboard building itself, RGB), account pages (a pencil
  writing in a notebook). Full-page screen until the page has loaded; pc, body and organs draw it in their 3D stage.
- [x] Two texts in one place, again (the rear jack's tag over the toolbar): the hover point was overwritten with its screen
  position on each redraw (`project()` changes the vector), so tags drifted. Fixed, and labels now pick the nearest free spot
  around their point that covers no other label, the toolbar, the hint box or the panel buttons.
- [x] The memory sticks ran through the cooler's front fan: that fan slides up its clips (4.9 cm) and clears the sticks, as with
  tall memory in a real build.
- [x] "RGB lights suck": the three front fans are rebuilt as ARGB fans: rounded frame, nine curved frosted blades, two rings of
  addressable LEDs with a chasing rainbow, a halo and coloured light on the case and blades; milky white when off.
- [x] Test mode: nothing lights up or names itself under the pointer.

- [x] The loader ("Загрузка..." with a spinner): a little board assembles itself (processor, memory, graphics card with spinning fans)
  and a bar counts the 8 models as they arrive, in uz/ru/en.
- [x] The motherboard card and the "graphics card slot" tag sat on top of each other: a label that overlaps an earlier one moves below it
  (or above, when there is no room).
- [x] The rear I/O lit as one purple block: at the back panel only one port answers the pointer; between ports nothing lights.
- [x] The audio jacks hung below the case's I/O opening, and the power supply sat left of its opening: the board is 0.45 cm higher
  (standoffs, slot covers, screws moved with it) and the power supply is centred in its opening (measured from the rear).
- [x] The CPU cooler's fan turned inside the graphics card: the cooler model is scaled to its real 14 cm fans and sits 2 cm higher;
  measured, it now ends 0.8 cm above the card.
- [x] Three 12 cm RGB intake fans behind the front mesh; they spin and cycle colours when the PC is on.
- [x] The camera could not look up from below: the limit is lower (0.56 pi), zoom goes towards the pointer, the floor is two-sided.
- [x] The right panel is wider (380 px) and shows the chosen part in 3D (turn, zoom; slow auto-turn); ✕ hides it, remembered.
- [x] "$1 999": no space in four-digit prices (1999), a thin space from 10 000.
- [x] The test: opens on the motherboard; when the processor, memory, disk and cooler are on, the camera moves to the case.
  "How do I put parts here?": a click on a card takes the part into the hand (a tag follows the pointer), a click on its place puts it
  there (dragging still works; Esc or a second click cancels); the intro says so.
- [x] Test, "I need to see that I picked the processor; on its place it says Не сюда": the part in the hand is now its real 3D model
  (owner: "not a picture, a real 3D model"), turned as it will sit, hovering just above whatever the pointer is over, with a small
  "✋ In your hand" tag; the test's intro in the system log follows the language; a click on the right place that is not ready yet says what is
  missing (the socket: "first lift the processor lock lever"; the disk slot, the case, the cables likewise) instead of "Not here".
- [x] The 3D view showed flat parts edge-on (the processor as a thin line): it now looks across the part's thin side.
- [x] Physics s1.3, step 3 ("shouldn't the wheel turn the other way?"): the turning was right (ω points at the viewer, so seen from
  its tip the wheel turns counter-clockwise, the right-hand rule), but ω points into the camera and is hard to read; a curved red arrow
  round the hub now shows the turning, and the step text says so (`app/physics/apps_mech.js`, `content/physics/mech.py`).
- [x] The rear audio jacks all lit up green ("this hole is black but the highlight is green"), and each box sat 1.7 mm above its
  jack: every colour-coded port now lights up in its own colour (the five jacks, the optical out, the red, black and blue USB, the
  gold antenna sockets; dark ones with a white outline), and the jack boxes sit on the jacks (checked from the rear).
- [x] The shared loading card (sign-in, admin, homework): its five study icons sat in one clump in the middle (their spin replaced
  their placement); each is now placed around the ring and keeps orbiting it (`app/web/common.js`).

### Work queue (2026-12-24, the teacher's batch 10)
- [x] glob.1: "the globe model is bad": a Victorian floor globe with a brass meridian and turned legs (`vglobe.js`).
- [x] yot.1: the prism bench "won't work, very bad design and models": now a jigsaw on a real table in a real living room; each
  principle is a piece laid into the picture of Uzbekistan (`STY.sch.puzzle`).
- [x] yot.8: labels ran together: only the banner just hoisted has a label (already so since the flag plaza).

### Work queue (2026-12-24, the teacher's batch 9)
- [x] glob.1: the council and the compass "won't work, too simple": now a real antique floor globe in a sunlit study (its ball
  painted with Natural Earth countries, the lit ones in their flags, flag pins at the capitals, the dashed way to the Arabian Sea),
  and the events' dial inside a real Victorian brass compass, its lid open, the globe and books on the desk.
- [x] Physics, all 30 lectures, the shared look (`phys_stage.js`): pencil hatching in the shader (white lit faces, diagonal strokes on
  faces turned away, cross-hatched shadows), a white base board under each apparatus, each apparatus scaled up (to 2.2x) to fill the
  page, pencil numbers on leader lines with a printed legend, chamfered boxes, a closer camera on the right page.
- [x] Physics: a "why it happens" note under every step's caption, all 30 lectures (166 steps, uz/ru/en; `content/physics/why1.py`, `why2.py`):
  the law behind what the step shows, its discoverer and year, and the numbers to check (2026-12-24).
- [~] Physics: more detailed apparatus, lecture by lecture (screws, cut-away housings, cables), as in the reference. 2026-12-24: shared
  parts in `phys_stage.js` (`screw`, `screws4`, `post`, `foot`, `cable`, `knob`, `vents`); lecture 1 has levelling feet, end stops,
  rail screws, a timer housing with vents, a striker on a pivot, a carbon disc and a cabled power supply; lecture 15 has corner
  terminals, board screws and a cell holder; every ammeter, voltmeter and galvanometer (`meter`) has a plinth, a bezel, a zero screw,
  binding posts and case screws. Lecture 2.9 (crystal) fixed: the energy levels and band blocks no longer run off the page, the atoms
  stand on a rail, the band diagrams on a plate with an energy axis, and the board is sized from all its steps (`fitAll`). The other lectures still to do. (A closer camera was tried and dropped: it cut the left page.)

### Work queue (2026-12-24, the teacher's batch 8: 4 photos)
- [x] glob.1 timeline: pillars again; something else: a brass navigator's compass whose needle swings to each event's mark (`STY.tl.compass`).
- [x] glob.1 map: "don't use this kind of maps": a council hall instead (`STY.map.council`): Uzbekistan's flag over a round table, the
  five neighbours' real flags (flag-icons, MIT; every country now packed in `flags.js`) rising on the side where each lies; then the
  floor shows why the sea is far: the five have no coast, one more country, then the ocean.
- [x] yot.6: "nothing is fixed": the new version (above) replaces the 18-step one in the photo; plus the real station and the backdrop.
- [x] Poales and every botany topic: each plant its own button, shown one at a time (no row of three).

### Work queue (2026-12-24, the teacher's batch 7: "redo them all")
- [x] Every photo of batches 5 and 6 again: the same problems remain. (Checked 2026-12-25: every scene named here now shows a real
  CC BY model: the carnation, magnolia, Volvox, boletus, the birch cross-section, the cotton branch, the fern and moss plate.) Use real 3D models for all of them (Sketchfab, else other free
  sources), better design and animations: the monocot/dicot diagram, the carnation (the Dianthus scan has no transparency), dentistry
  caries and malocclusion, the fungi row, the cotton, the fern and moss plate.

### Work queue (2026-12-23)
Done in this change: the four battles of yot.10 rewritten step by step (armies keep ranks and meet front to front, losses stay, the fallen
lie where they fell, panels on their army's side, the Tatar card moves to Temur, Jaloliddin leaps into the Indus, Shirak in orange,
Temur on a long hill with the lake behind; sarissa phalanx, peltasts, xyston riders; texts follow the steps); yot.4 numbers in one column;
yot.5 commission members sit with their hands on the table, the woman's hair black.

History is finished (except the yot.10 gallery, waiting on Wikimedia). Physics is finished (both semesters); next: Botany and dentistry, then Cell architecture:
    # Owner's queue (2026-12-23)
    ## Battles (yot.10) - follow each step's text exactly
    - [x] zoom/pan limits all slides
    - [x] panels on the side of their army (all battles); swap card moves (Tatars -> Temur)
    - [x] Polytimetus: Macedonians left, Sogdians right; consistent names; castle on rocks, only big "Marokanda" label;
      better trees/grass/water; phalanx with sarissas, xyston riders, peltasts; Sogdian foot (no hoplites); strict formations;
      step3 circle not through blue; step4 red to river, blue follows; step5 red across river, ambush from all sides; step6 few blue run to city
    - [x] deaths: fall realistically, stay where they fell, no respawn, both sides lose
    - [x] Indus: no collisions; Mongols lose men; longer river; leap into water not ground; camera centred
    - [x] Shirak: Darius from left straight; Shirak orange; camera centred
    - [x] Ankara: Temur on a long hill, longer lake; Bayezid climbs; step18 title "Betrayal in Bayezid's army"; Tatar card to Temur;
      step19 fight + deaths then Serbs flee; Tatars attack; Bayezid army bigger
    - [x] gallery (yot.10 timeline): real pictures in all 8 frames (Wikimedia Commons, public domain or CC BY-SA 4.0, `tools/history/paint.py`,
      credited in `app/history/models/LICENSE.md`), each frame in its picture's shape with a plaque saying what it shows. Teacher to check: the Shomahmudov frame shows the
      Grieving Mother memorial, as their own monument has no free photo
    ## Other
    - [x] yot.4 board: % labels not aligned with bars
    - [x] yot.5: hands; woman's hair black
    - [x] yot.7 medals: year + competition shown, brighter gold/silver/bronze, count-up numbers
    - [x] yot.7 stamps: after the lens passes, remove it and move to the next stamp
    - [x] yot.11 map: Kokand khanate, Caspian sea name (and the desk no longer shows through the paper when zoomed in)
    - [x] yot.11 school: a real classroom (Sketchfab), chalk writes the Jadid ideas one by one on its board, arrows to the awakening and to independence; the last step says what kind (autonomy in 1917, full independence in 1991); longer, sourced step texts
    - [x] yot.11 texts longer: 1906 papers, 1913 Behbudiy, slide 17 Qodiriy/Cho'lpon/Fitrat (where/why killed); slide 18 emblem not "UZ", text "Yangi va Mustaqil davlat barpo etildi"
    - [x] yot.12: trees bad -> tall real tree (Sketchfab), remove back trees
    - [x] yot.9: the gears became a mountain climbed in five camps, two climbers, real oaks, clouds, the flag of Uzbekistan on the summit; long sourced texts
    - [x] yot.6: the real CHS2 locomotive and coaches (Sketchfab), real oaks behind the line only, signs never mirrored, dates written out
      ("18 noyabr 1991 yil") on signs and on every timeline card, big topic icons over the stations, bigger labels
    - [x] stage: a tween started inside another tween was dropped (the Afrosiyob train never appeared); now kept
    - [x] from earlier: yot.5 route (no yellow line or beams), the hall (seats rise to 120, then 150 split 135 + 15, lamps in each group's colour, a tally board, a speaker at the rostrum, darker); yot.1 places (the Kalon minaret of Bukhara, a Sketchfab scan, on an old-town hill with flat roofs and blue domes); every ball-and-stick tree is now the real oak
    - [x] from earlier: yot.10 gallery paintings (all 8)

    ## Botany and dentistry (owner 2026-12-23, 16 photos) — after History and Physics
    - Botany module 1 and 2: every topic gets real step animations, not only 3D views (cell, mitosis, tissues, xylem/phloem, root,
      leaf and photosynthesis, flower and double fertilisation, bean seed, algae, fungi and lichens, mosses and ferns); the root view is
      orange and empty; the course list's open dropdown must close on a second click.
    - Dentistry: replace the purple and yellow balls with proper things on every page; "next" must advance past slide 1.
    - A small Biology section "Cell architecture": plant cell, animal cell, white blood cell, neuron, DNA (the owner's video).
    - [x] The course dropdown closes on a second click (biology, physics, history).
    - [x] Dentistry: the balls are now bacteria (chains of cocci in slime, rods with a flagellum), H⁺ ions, teardrop drops, an
      anaesthetic haze, enamel dust; the masseter is a spindle. "Next" advanced on every page tested (could not reproduce slide 1 repeating).
    - [x] Root: a real root system (X-ray CT of a wheat seedling, CC BY, first chip) before the carrot.
    - [x] Step animations (STEPS in `content/bio/plant_parts.py`, the steps listed beside the drawing): cell (7: wall, nucleus → mRNA,
      ER → Golgi → vesicle, photosynthesis, respiration and ATP, vacuole turgor, streaming), root (6 zones), stem (5: bark, water up,
      sugar down, cambium, annual rings), leaf (5: light, CO₂ in, sugar to the vein, O₂ out, the stoma closes).
    - [x] Step animations for the rest of module 1: tissues (5), xylem/phloem (5), flower (5: parts, pollination, the pollen tube,
      double fertilisation, ovule → seed), seed germination (5), algae (4), fungi and lichens (4), ferns and mosses (4); module 2 uses
      the pine (4), monocot/dicot (3) and flower scenes, all with steps now. `tests/check_bio.py` checks each scene plays its STEPS.
    - [x] The Biology "Cell architecture" section, `cells.html` (home: Biologiya → 🧫). Round 2 (owner 2026-12-24: "these cells
      look very amateur… I want exactly like that cells", "all cells still dont look good enough"): the code-built cells are
      replaced by five real Sketchfab models (CC BY 4.0, credited under the stage and in `app/bio/models/LICENSE.md`), split into
      the card's structures by `tools/bio/cells_prep.py` + `cells_spec.mjs` (more chloroplasts and mitochondria copied in, the
      DNA's strands red and blue with its bases after the human insulin gene, checked by `check_bio.py`). The stage draws them as
      soft clay with a fine surface texture, ambient occlusion (GTAO) and soft shadows, the cell filling the stage, floating
      bubbles, 3–4 leader-line labels (others on hover or pick), tap a structure to light it; the page is the video's layout: top
      tabs and search, the cells as picture cards on the left with the motto, a bounded zoom bar with recentre and full screen,
      a right card (eyebrow, 0N / 05, big title, size, category, found in, Structures / Functions / Details, (+) opening the
      longer text). Checked by `check_bio.py` and `check_site.py`.
    ## Physics (owner 2026-12-23, two videos) — DONE (both semesters, 30 lectures)
    - The look of the videos: an open textbook on a desk, the formula and a lift-the-flap question on the left page, a pencil-sketch 3D
      apparatus rising from the right page that animates; a page turn between topics. Topics from the owner's docx.
    - [x] `physics.html`: the textbook stage (`app/physics/phys_stage.js`), missions why / theory / experiment / examples / quiz.
    - [x] Semester 1, all 18 lectures, each with its own apparatus (none repeated): mechanics 1–8 (`apps_mech.js`, `content/physics/mech.py`),
      heat 9–12 (`apps_heat.js`, `heat.py`: gas piston, diffusion box, Carnot engine, isoprocess cylinder), electricity and magnetism 13–18
      (`apps_elec.js`, `elec.py`: Coulomb and field lines, capacitor, DC circuit, Lorentz force and motor, Biot–Savart and solenoid, induction).
    - [x] Home card ⚛️, admin Topics (open/close each lecture), homework subject, Android copy; `tests/check_physics.py` (every example
      checked, units known to the build, apparatus steps = lecture steps) in the Maths job; `physics(b)` in `check_site.py`.
    - [x] Semester 2, all 12 lectures (`content/physics/sem2.py` = `waves.py` 1–6 + `quant.py` 7–12), each with its own apparatus on a light
      desk with a felt mat: spring pendulum, LC circuit, wave tank, dipole antenna, Young's slits, grating (`apps_waves.js`); prism and
      polariser, photocell and the Bohr atom, crystal energy bands, silicon lattice with donors and acceptors, p–n diode, nucleus and
      decays (`apps_quant.js`).
    - [x] Page turn between lectures: the old page lifts at the spine, curls over and lands; then the new apparatus is drawn upward
      out of the page (skipped with reduced motion).
    - **Teacher:** the theory and the dates of discoveries were written from standard textbooks (Savelyev, Trofimova, Halliday); please check.

    ## Batch 5 (16 photos, Globallashuv) — owner 2026-12-23
    Next task after the current queue: check every Globallashuv topic and slide one by one; no design or animation repeated; no 2D toggle left (2D button still shows on glob topics); zoom limits on every slide; not dark, not zoomed out; fewer maps (maps are used too often in Globallashuv).
    - ✅ glob.1: zoom bounded on every slide (camAt limits); the timeline is now a colonnade rising one column per event.
    - ✅ glob.3: Tashkent airport: a split-flap departures board names the partners, white airliners (Sketchfab, CC BY) take off west or east.
    - ✅ glob.4: a summit hall: horseshoe table, desk flags, and each organisation's banner unrolling on the wall (UN globe and olive branches, EU twelve stars; the others by name).
    - ✅ glob.5: GSP/GSP+ goods as shipping containers lowered by a gantry crane on a quay.
    - ✅ glob.6: banded bundles of dollar notes on a bright marble bank counter.
    - ✅ glob.7: a stone square of country banners round Uzbekistan; arcs fly as comets between them.
    - ✅ glob.8: railways laid across a green steppe between stations, trains running.
    - ✅ glob.9: banner square (as glob.7, a different course look count: 2).
    - ✅ glob.10: a fortress on the steppe: Central Asia the keep, each organisation a watchtower with banner and beacon, walls rising between allies.
    - ✅ glob.11: a brick courtyard by a pool under the Kalon minaret; a carved stele rises per UNESCO site, with longer texts. **Teacher:** the lecture gives Shahrisabz 2001 and Samarkand 2002; UNESCO's list gives 2000 and 2001 — the steps and quiz now use UNESCO's years and note the lecture's.
    - ✅ glob.12: timeline as rock strata; long texts for 1992 (relations, 20 March; friendship treaty, 30 May, Tashkent), 2004, 2005, 2012, 2020 (EAEU observer: teacher to check).
    - ✅ glob.13: the same NASA Earth as yot.8.
    - ✅ glob.14: railways and trains (Uzbekistan's links east and west).
    - ✅ glob.15: railways, the Amu Darya and the Friendship Bridge at Termez (1982).


## Notes for whoever continues (human or Claude)

- **Local setup:** `npm ci`, `pip install -r requirements.txt`. In a Claude cloud session, Playwright's Chromium is pre-installed for a specific version, so pin the Python package to match (for example `pip install "playwright==1.63.0"` with `PLAYWRIGHT_BROWSERS_PATH=/opt/pw-browsers`) instead of running `playwright install`.
- **The scripts in `tests/tools/` only print.** `drag_handles.py` / `typed_values_layers.py` also stall on topics that are locked by default. The real gates are `tests/check_maths.py`, `tests/check_site.py` and `tests/check_accounts.py`.
- **Each check is reproducible locally:**
  ```bash
  python3 tests/check_maths.py
  python3 build/build_site.py && python3 build/build_android.py
  python3 tests/check_site.py && python3 tests/check_accounts.py
  ```
- **What a Claude session can't do here:** create repos, change repo settings (Pages, rulesets), or re-run workflows. Ask the owner, with exact clicks.
- **Code review:** a Codex review bot comments on PRs. Treat its findings as input and verify them.

- 2026-12-22: Botanika drawings show **real plant models** (31, Sketchfab CC BY 4.0, `content/bio/plants3d.py`) with labels on their parts, chips per topic and credits; the animated diagrams stay under ✏️ Sxema. Labels never run past the drawing.
- 2026-12-22: owner's 20 photos (second batch): male genitals back (drawn), the woman stands flat (new model, credits updated), her hair covers her head, nipples on both bodies; see-through clearly visible; the body page's *Course* tab as lecture cards with their own organs; the organ library's breast page shows the real dissection model; 10 dental scenes rebuilt on the real teeth and mouth; `dental.html` and `organs.html` have ◧ ◨ panel buttons and their links in the right panel; the black-blob icon of *Tish turlari* replaced.
