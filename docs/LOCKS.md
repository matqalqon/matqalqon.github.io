# Teacher locks

The teacher asked that students must not see next week's topics in advance. Topics are therefore **locked by default** and the teacher opens them class by class.

## Data

One list of open section ids, for example `["1.1","2.1",…,"3.6","5.1"]`. Anything not in the list is locked. The default baked into the build is chapters I–III (semester 1 is finished); see `DEFAULT_OPEN` in `app/app.js`, filled in by `build/build_site.py`.

What students see on a locked topic:
- In the list: a grey item with 🔒 and "Hali ochilmagan / Ещё закрыта / Not open yet".
- On the stage: a blurred scene with a lock card. Sliders, readouts and missions for that topic are hidden; only the drawing pane (with the lock card) shows.

What the teacher sees: every topic as normal, a "Locked for students / Open to students" badge, a 🔒/🔓 button on each topic, a 🔒/🔓 per chapter, and **"Keyingi mavzuni ochish"**, which opens the next locked topic in book order.

## Where the list is stored (by copy)

1. **claude.ai artifact (works now).**
   - The list is in the artifact database, document `config/locks` = `{open: [...], ts}`.
   - Rule: `{path: "config", read: "view", write: "owner"}`, so every signed-in viewer can read it and only the owner (Jama) can write it.
   - Students receive changes live (`onSnapshot`).
   - The 🔑 button turns on teacher mode by trying a write to `config/teacher`. The database refuses it for anyone but the owner, so students get "only for the teacher".
2. **Website copy (works now, manual).**
   - At start the app fetches `locks.json` next to `index.html`.
   - The teacher edits `settings/locks.json` on github.com (pencil icon), adds or removes ids and commits. CI checks it and redeploys in about 10 minutes.
   - Teacher mode in the app shows "works on the claude.ai link".
3. **APK:** uses the list baked in at build time (and the last list cached on the device). See DEPLOYMENT §3 for an online option.

## Live locks on the website (Supabase): done

**Taught subsections** travel with the locks: in teacher mode the app writes `{open, taught}` (claude.ai db `config/locks`, or `site_config.taught` on the website), and students' practice then uses only those subsections. A subsection counts as taught after 45 s open, or when the teacher works with it after the first 6 s; ✓ in Theory marks or unmarks it.

This is built: see `docs/ACCOUNTS.md` for the setup. Besides the live channel, the page reads the open topics again every 6 s while it is shown, and when a phone wakes or comes back online (`pollLocks` in `app/account.js`), so a change shows within 10 s even if the live message was lost (Jira MAT-3). Once `settings/config.js` is filled in, the website reads `site_config.open` instead of `locks.json`. The teacher opens topics in `admin.html` or with 🔑 in the app (role teacher or admin), and students receive changes live. The notes below are the original design.

- Create a free Supabase project with the table `locks(id int primary key default 1, open text[] not null, updated_at timestamptz default now())` and one row.
- **Row-level security:**
  - `select` for `anon`, so everyone can read;
  - `update` only for the authenticated user whose email is Jama's: `auth.jwt()->>'email' = '<teacher email>'`.
- **Auth:** email magic link for the teacher only. Students never sign in.
- **Realtime:** subscribe to the row, so students see unlocks live like on claude.ai.
- **Code:** add a small adapter beside the claude.ai `db` branch in `app.js` (search "teacher locks"). The rest (`lockSet`, `saveLocks`, `toggleLock`) stays the same.
- The Supabase anon key is public by design. Never put the service-role key in the repo.

Firebase works the same way (Firestore with a rule `allow write: if request.auth.token.email == '…'`).

## Note

Locks hide content in the UI only. On the website the data is in the page source, so a determined student could read it. That is acceptable for this purpose (avoiding spoilers, not exam security). For real secrecy, content for locked topics would have to be served by the backend after unlock.
