# tests/ — the checks every change must pass

The CI gates (each exits 1 on failure):
- `check_maths.py` every worked example (160) and quiz question (225), with SymPy. Needs no build.
- `check_site.py` opens the built `dist/index.html` in headless Chromium: all 32 scenes, every drag handle, typed values, readouts (typed for 1.1), mission panes and side toggles in uz/ru/en, taught marks and ⚙ settings, 5 examples per topic, glossary, teacher locks, no JavaScript errors; and `dist/body.html` (the `body` test): every organ and specialist card in uz/ru/en, the tabs, search, hiding systems, male/female, picking the heart on the drawing, the heartbeat, a `#link`, a phone.
- `check_bio.py` the data of the 3D body (`content/bio/`): three languages everywhere, Uzbek in Latin script, every organ with a system, course topic, specialists and a shape in `app/bio/body.js`. Needs no build.
- `check_physics.py` the Physics lectures (`content/physics/`): every worked example's `chk()` is true, every text is in three languages, every `[unit]` is one the build knows, no code-style `^` or `_` in formulas, and each lecture has as many steps as its apparatus (`APP.<name>` in `app/physics/apps_*.js`). Needs no build. `check_site.py --only physics` runs one part of the browser check.
- `check_it.py` the IT courses (`content/it/`: System architecture, Cybersecurity): every worked example's `chk()` is true, every text is in three languages (Latin Uzbek), quiz answers are in range, each lesson has 5–8 steps, at least 3 examples and 4 quiz questions, each step's English text is 120–340 characters (short and plain, the owner's rule), and levels rise without a jump. Needs no build. In `check_site.py`, `it_courses` plays every lesson and step of `arch.html` and `security.html` in three languages and checks that no two labels cover each other.
- `check_accounts.py` the welcome card, sign-up, sign-in, the account in ⚙ settings, the sign-in gate, progress sync, the admin panel and live locks, and classes (create, join by link, class locks, live changes, the class page), against a fake Supabase (`supabase_mock.js`, which also has the class functions of `supabase/schema.sql`).
- `check_android.py` the Android offline copy (`android/app/src/main/assets/www/`) from `file://` with the network blocked: 1.1, 2.1 and 2.2 open with their drawing, theory, practice and formulas (Jira MAT-6; runs in the *Build APK* workflow).
- `check_offline.py` offline after one visit (Jira MAT-8): serves `dist/` over http, visits the maths page and a physics lecture once, turns the network off as flight mode does, and opens them again with their drawing (CI gate).

Shared: `helpers.py` (repository root, Chromium flags, and `route()`, which serves three.js and KaTeX from `node_modules` and blocks all other network).

`tools/` holds diagnostic scripts that only print or take screenshots into `.shots/`. Use them while working on a feature; they are not gates.

Build first (`python3 build/build_site.py`), then run the browser checks. Setup: `npm ci` and `pip install -r requirements.txt`.
