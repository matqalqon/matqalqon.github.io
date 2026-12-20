# MatQalqon — Hisob (Calculus) 3D

An interactive 3D calculus explorer in Uzbek, Russian and English, made for first-year cybersecurity students. It covers all 32 sections of the textbook *Hisob (Calculus)*.

Each topic has:
- a rotatable 3D scene with draggable points, sliders and typed values;
- why it matters (history and real-life uses);
- theory;
- worked examples (at least 5; 12 in 1.1), checked with SymPy;
- quiz practice;
- an AI helper with photo solving and voice.

The teacher can lock and unlock topics class by class.

The website has accounts: students sign in with Google, and their progress follows them across devices. An admin panel lists every student's progress and opens topics live (Supabase, free; see `docs/ACCOUNTS.md`).

- **Live (claude.ai):** https://claude.ai/artifact/7dcYYpm7DRX2BmoeR3VCv8
- **Website:** GitHub Pages, `https://matqalqon.github.io/` (see `docs/DEPLOYMENT.md`)
- **Sign in (Google):** `login.html`; **admin panel:** `admin.html` (setup: `docs/ACCOUNTS.md`)
- **Android:** GitHub Actions → *Build APK*

## Quick start

```bash
npm ci
pip install -r requirements.txt && playwright install chromium
python3 tests/check_maths.py      # verify the maths (167 examples, lesson checks, 225 quiz questions)
python3 build/build_site.py       # build dist/ (the website)
python3 tests/check_site.py       # all scenes, handles, mission panes in 3 languages, typed readouts, locks
python3 tests/check_accounts.py   # accounts: Google sign-in, admin panel (fake Supabase)
```
Open `dist/index.html` in a browser. Use a local server (`python3 -m http.server -d dist`) so `locks.json`, `config.js` and the import map load.

## Layout

`app/` runs in the browser · `content/` the textbook (topics and quiz, with SymPy checks) · `build/` the build scripts · `settings/` the teacher's settings (`locks.json`, `config.js`) · `tests/` the CI checks · `supabase/` the accounts database · `android/` the Android app · `docs/` the documentation. Each folder has a short README; the full picture is in `docs/ARCHITECTURE.md`.

## Docs

- `docs/PLAN.md`: current status, priorities and the working rules (start here)
- `CLAUDE.md`: guide for Claude Code
- `docs/CI.md`: the checks every change must pass before it goes live, and the `main` branch rule
- `docs/DECISIONS.md`: every tool and service, why we use it, and the alternatives
- `docs/ACCOUNTS.md` (sign-up, sign-in, admin panel, Supabase setup), `docs/ARCHITECTURE.md`, `docs/DEPLOYMENT.md`, `docs/LOCKS.md`, `docs/CONTENT.md`, `docs/AI_AND_VOICE.md`, `docs/ANDROID.md`, `docs/ROADMAP.md`

Author: Jamshid Khakimjonov (`itsjamaspage`).
