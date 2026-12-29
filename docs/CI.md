# CI: checks before anything goes live

Every push and every pull request runs `.github/workflows/ci.yml`:

| Job | What it checks |
|---|---|
| **Maths** | `tests/check_maths.py`: all 167 worked examples and the lesson checks (`content/topics/`) and the 225 quiz questions (`content/quiz/`), with SymPy. |
| **Build** | Builds the website (`build/build_site.py`) and the Android copy (`build/build_android.py`). The built files are not committed: this job keeps `dist/` as the `site` artifact for Browser tests, and on `main` as the Pages artifact for Deploy. |
| **Browser tests** | `tests/check_site.py` opens the site from the Build job in headless Chromium. It checks that every one of the 32 scenes loads and that every drag handle changes its value. It also tests typed values (`0,25`, `1/3`, `pi/10`, nonsense rejected) and the readouts. Every mission pane is opened in uz/ru/en and must have 5 examples and no `undefined`/`NaN`. The mission panes (one, two side by side, a third closes the oldest, none leaves the drawing), the side-panel toggles and the typed 1.1 readouts (each value typed back keeps the drawing; new values move it) are tested. The glossary popovers and the teacher locks are tested too, and any JavaScript error fails the job. `tests/check_accounts.py` runs the account pages, the admin panel and live locks against a fake Supabase, and `tests/check_offline.py` opens pages again with the network off. The checks run as three jobs side by side (*Browser tests part 1*: `check_site.py --part 1`, maths and the app; *part 2*: `--part 2`, the other subjects' pages, then accounts and offline; *part 3*: `--part 3`, the IT courses and the encyclopedia, split off on 2026-12-29 when part 2 came near the limit), each within 25 minutes; the job *Browser tests* (the one the ruleset requires) passes only when all parts pass. |
| **Deploy website** | Only on `main`, and only after the three jobs above pass. It publishes the `dist/` that Build made and Browser tests checked (it already holds `config.js` and `locks.json` from `settings/`) to GitHub Pages. |

A red job shows the reason in *Actions*. Browser test screenshots are attached as the `shots` artifact.

`Build APK` (`build-apk.yml`) runs separately when `android/`, `app/`, `content/`, `build/` or `settings/` change. It builds the site and the offline copy first, opens three topics in the offline copy with the network blocked (`tests/check_android.py`), then builds the APK. `Keep Supabase awake` runs twice a week.

## The branch rule (set once, by the owner)

This makes the checks binding: nobody, Claude included, can put a change on `main` unless the checks pass.

Repository → *Settings* → *Rules* → *Rulesets* → *New ruleset* → *New branch ruleset*:

1. **Ruleset name:** `main`. **Enforcement status:** *Active*.
2. **Bypass list:** *Add bypass* → *Repository admin* (you). Choose **"For pull requests only"** to be strict, or **"Always"** if you still want to edit `settings/locks.json` or `settings/config.js` directly on github.com.
3. **Target branches:** *Add target* → *Include default branch*.
4. Tick:
   - **Restrict deletions** and **Block force pushes**.
   - **Require a pull request before merging.** Set *Required approvals* to `0`, so you can merge Claude's pull requests yourself without a second person. Tick *Require review from Code Owners* if pipeline and database changes should need your approval.
   - **Require status checks to pass.**
     - Tick *Require branches to be up to date before merging*.
     - *Add checks*: `Maths`, `Build` and `Browser tests`. They appear in the search after the workflow has run once.
5. *Create*.

## Working with it

- New work goes on a branch, for example `claude/<topic>`, and becomes a pull request to `main`.
- CI runs on the pull request.
- If anything fails, fix it on the same branch: the pull request updates and CI runs again.
- *Merge* only turns green when all checks pass. After the merge, the `main` run checks everything again and deploys the site, about 10 minutes in all.
- To check locally before pushing:
  ```bash
  python3 tests/check_maths.py
  python3 build/build_site.py && python3 build/build_android.py
  python3 tests/check_site.py && python3 tests/check_accounts.py
  ```

## A red ✕ on a green main commit

GitHub shows every run of a commit on it. If a work branch is pushed at exactly the commit just merged into `main`, a second CI run starts on the branch for that commit; the next push to the branch cancels it, and its cancelled *Browser tests* show as a red ✕ on the `main` commit, even though the run on `main` passed and deployed (2026-12-29, `ec66fa8`). To avoid it, after a merge push the branch only together with a new commit. To clear an existing one, re-run the cancelled run (`gh api -X POST repos/{owner}/{repo}/actions/runs/{run_id}/rerun`).
