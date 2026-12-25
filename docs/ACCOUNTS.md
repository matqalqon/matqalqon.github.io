# Accounts: sign up, sign in and the admin panel

The website copy has accounts, run on a free Supabase project. Hosting stays free: GitHub Pages serves the pages, and Supabase keeps the accounts and data.

| Page | What it does |
|---|---|
| `index.html` | The app. The 👤 button in the left panel opens sign-in, or your profile once you're signed in. Teachers and admins also get ⚙ **Admin**. |
| `login.html` | **Continue with Google**: one button signs in, and the first time also creates the account, with the name from Google. Teachers on classroom boards can also sign in with **email + board code** (below). When you're signed in, it shows your profile: check your name, add your group, or sign out. In the Android app it links to the website instead, because Google does not allow sign-in inside apps. |
| `privacy.html` | The privacy policy (uz/ru/en): what is stored, why, who sees it, where it is kept, how to have it deleted. Linked from the sign-in page; Google's consent screen needs its address. |
| `admin.html` for everyone else | **My panel:** your progress by chapter (topics explored, quiz lessons, XP) and your classes; a class teacher also sees each class's code and members, with *Class panel ›*. The app's *Panel* button opens it. |
| `admin.html?class=…` | A class's own page, for that class's teachers only (⚙ **Admin** in the app, or *Students and results* in Settings): its members with their progress, the class's open topics, and **Remove** for a student. No roles, no site settings. |
| `admin.html` | For teachers and admins, the admin panel. Counts: accounts, students, teachers (site teachers and class teachers), admins, classes, active, open topics. **Students:** every account, with their classes, with group, role, topics explored, quiz lessons done, XP, last visit and join date; search, filters, sorting, CSV download. **Topics:** under the *Matematika* card (press it to unfold): open or lock each topic, a whole chapter, or the next one; students see it at once. **Settings:** "only signed-in users can use the site". |

Roles:
- **student:** the default for every new account;
- **teacher:** opens and locks topics, sees everyone's progress;
- **admin:** a teacher who can also change roles;
- **blocked:** keeps no progress, and is shut out while sign-in is required.

The database enforces all of this, not only the page (`supabase/schema.sql`, row-level security). A student cannot make themselves a teacher, even with the browser's developer tools.

## Classes: teachers without anyone's approval

Nobody has to hand out the teacher role. **Anyone signed in can create a class and is its teacher**; students join it with its code. This works the same for one university group or for thousands of teachers, and the admin decides nothing.

- **Create:** ⚙ Settings → *My classes* → a name → *Create a class*; or on the panel (`admin.html`: *My classes*, or the admin's *Classes* tab); or the home page (logo) → *Create or join a class*. The class gets a 6-character code (no look-alike characters such as 0/O, 1/I) and starts with the site's open topics.
- **Join:** the teacher shares the link *Copy the link* gives (`…/index.html#join`, the same for every class) and says the code aloud or on the board. The link opens a *Join a class* box; the student types the code (signed out: they sign in with Google first and the box opens again). The code can also be typed in ⚙ Settings → *My classes*, or from the home page's *Join a class* tile.
- **The class card** (top of `admin.html?class=…`): name, code, status, members; Rename, ❄ Freeze / Turn back on, Copy the link, New codes, Co-teacher code, Delete the class (only its creator; members and the class's topics go with it) or Leave, ＋ New class. **Frozen:** nobody new can join and teacher mode is off for it, so its topics stay as they are; students still see them.
- **What a class teacher controls**, for that class only: 🔑 teacher mode in the app (open and lock topics, taught marks), the class page `admin.html?class=…` (members, their progress, topics, removing a student), new codes (the old ones stop working). Students in the class see the class's open topics and taught marks, live.
- **Roles in a class:** on the class page every teacher of the class switches a member between Student and Teacher. The creator (👑) stays a teacher and can **Hand over** the class to another member, who then becomes its creator (only the creator freezes or deletes); the old creator stays a teacher and can then leave.
- **A co-teacher:** *Code for a co-teacher* gives a second code; whoever joins with it is a teacher of the class. When the creator leaves, the class passes to another teacher; the last teacher leaving deletes it.
- **Several classes:** each member picks the active one in Settings; *No class* shows the site's own open topics (the ones the admin sets in `admin.html`).
- **What a class is not:** content. The textbook, its 32 topics, examples and practice are the same for everyone; only the admin changes them, in the repository. A class is a group of people plus its pace through that shared material. Progress belongs to the student, not to a class.
- **Limits against spam:** at most 5 new classes a day and 30 in all per account. Blocked accounts cannot create or join.
- **Where it doesn't apply:** the claude.ai copy and the Android app have no classes (they work as before).

The rules live in the database: the functions `create_class`, `join_class`, `set_active_class`, `leave_class`, `new_codes`, `remove_member`, `delete_class`, `set_member_role` and `transfer_class` are the only ways in, and row-level security lets a class teacher read only their own students' profiles and progress.

Guests can still use every open topic unless you turn on "only signed-in users". A signed-in student's progress is merged across devices.

## One-time setup (about 15 minutes)

1. **Create the Supabase project.** Sign up at supabase.com (free plan), then *New project*. Pick any name (for example `matqalqon`), a strong database password you keep somewhere safe, and the region closest to Tashkent (for example Frankfurt).
2. **Create the tables.**
   - Open *SQL Editor* → *New query*.
   - Paste all of `supabase/schema.sql` and click *Run*. It should say "Success. No rows returned".
3. **Sign in with Google** (why Google only: `docs/DECISIONS.md`). This needs a free Google Cloud project, then two values pasted into Supabase.
   - **a. Create the Google project.** Open https://console.cloud.google.com and sign in. Top bar → project picker → **New project** → name `MatQalqon` → **Create**, then select it.
   - **b. The sign-in screen students see.** Menu ☰ → **Google Auth Platform** (or *APIs & Services → OAuth consent screen*) → **Get started**:
     - *App name* `MatQalqon`, *User support email* your email → **Next**;
     - *Audience* **External** → **Next**; *Contact information* your email → **Next**; agree → **Create**.
   - **c. Let everyone in.** **Audience** → **Publish app** → **Confirm**. Until you do this, only "test users" you list can sign in. MatQalqon asks only for name and email, so Google does not need to review it.
   - **d. The client.** **Clients** → **Create client** → *Application type* **Web application**, *Name* `MatQalqon website`:
     - *Authorized JavaScript origins*: `https://matqalqon.github.io`
     - *Authorized redirect URIs*: `https://zjykkrzcqdcxmgnocsfv.supabase.co/auth/v1/callback` (Supabase shows this exact address on its Google page, step e)
     - **Create**. Google shows a **Client ID** and a **Client secret**. Keep the window open.
   - **e. Supabase.** *Authentication* → *Sign In / Providers* → **Google** → switch it on, paste the Client ID and the Client secret → **Save**. The secret goes only here: never into chat or the repository.
   - **f. Email provider.** At first it was switched off, so no one could make a password account through the Supabase API. The classroom boards' email + board code sign-in (below) needs it **on** again, with *Confirm email* kept on, so a password account only works for an address its owner confirms, and it starts as an ordinary student (row-level security decides the rest). Switched on 2026-12-25.
   - **g. Where students come back to.** *Authentication* → *URL Configuration*:
     - **Site URL:** `https://matqalqon.github.io/`
     - **Redirect URLs:** add `https://matqalqon.github.io/login.html`. After Google, students land on this page.
     - If you later use your own domain, add it here and in step d.
4. **Connect the website.**
   - In Supabase, open *Project Settings* → *API Keys*.
   - Copy the **Project URL** (also under *Data API*) and the **publishable** key. The older "anon public" key works too.
   - On github.com, open `settings/config.js` in the repository, click the pencil icon, paste both values between the quotes, and commit.
   - CI checks the change and republishes the site in about 10 minutes (`docs/CI.md`).
   - Both values are public by design. **Never** paste the `service_role` or secret key anywhere in the repository.
5. **Make yourself admin.**
   - Open `https://matqalqon.github.io/login.html` and click **Continue with Google** with your own Google account.
   - In Supabase *SQL Editor*, run this with your email:
     ```sql
     update public.profiles set role = 'admin' where email = 'you@gmail.com';
     ```
   - Reload: the ⚙ **Admin** button appears. Every later role change can be made in the admin panel.
6. **Tell students:** "open the site → 👤 Kirish → Google bilan kirish, then write your group". Watch them appear under *Admin → Students*.

## Classroom boards: email + board code (2026-12-23)

Teachers move between rooms, and typing a Google login on every board is slow and leaves accounts behind. So:

1. **Once, on his own phone or computer:** the teacher signs in with Google, opens *👤 My details* (`login.html`) and taps **Make a board code**. The page shows an 8-character code such as `K7M4-Q9TX`, only once; he saves it. *Make a new code* replaces it (the old one stops working).
2. **On any board:** open the site and tap *🖥 Teacher at a board: sign in with email and code* on the welcome card (or `login.html?board=1`). Type the email and the code (the code is hidden as it is typed, so the class cannot read it on the big screen).
3. **The session lasts 85 minutes** (`app/web/board.js`): a pill in the corner shows the minutes left and **Sign out**; a popup warns when **10, 5 and 1 minutes** are left; at the end the board signs out by itself and says so. Only that board's session ends (scope `local`); the teacher stays signed in on his phone. The board never remembers the account, so it never signs anyone in by itself.

**Owner, once (Supabase):** *Authentication → Sign In / Providers → Email* → turn **Enable Email provider** on → *Save*. Keep *Confirm email* on, and leave *Password requirements* at none or *letters and digits* (a code is uppercase letters and digits). Until this is switched on, the board form says that board sign-in is not switched on yet; everything else works as before.

How it works: the board code is the account's Supabase password, set by `supabase.auth.updateUser` from the signed-in profile and checked by `signInWithPassword`. Supabase stores it hashed and limits wrong tries. Why a code rather than passwords for everyone: `docs/DECISIONS.md`.

## Student or teacher? Asked once (2026-12-23)

The first sign-in asks once: **🎓 I'm a student / 👩‍🏫 I'm a teacher** (column `profiles.kind`). The owner's decision: no approval, we trust people to answer honestly.

- *Student:* the profile follows as before (name and group).
- *Teacher:* the account becomes a teacher at once (teacher mode, the panel).
- The answer is given once, through `choose_kind()` in `supabase/schema.sql`. If someone who is not a teacher chose it, the admin turns them back into a student in the panel's role menu, and they are not asked again.
- What a teacher can see: every student's name, email, group and progress (the same as before). That is the trust being given.
- Accounts made before this are asked on their next visit to the profile.

**Owner, once (Supabase):** *SQL Editor → New query*, paste all of `supabase/schema.sql` again, *Run*. It adds the `kind` column and `choose_kind()` (safe to run again). Until then nothing is asked and everything works as before.

## Homework (2026-12-22)

Homework lives in the same Supabase project. Three steps, once:

1. **Tables and file storage.** *SQL Editor* → paste all of `supabase/schema.sql` again → *Run*. It adds the tables `homeworks`, `hw_submissions`, `hw_feedback`, `push_subs`, the private storage bucket `homework`, and the functions `set_my_name` and `admin_delete_user`. It is safe to run again.
2. **The AI that reads pictures and PDFs** (`supabase/functions/hw-read`). It needs an Anthropic API key, kept only in Supabase:
   - install the Supabase command line (`npm i -g supabase`), then `supabase login` and `supabase link --project-ref zjykkrzcqdcxmgnocsfv`;
   - `supabase secrets set ANTHROPIC_API_KEY=…` (the key from console.anthropic.com; never in the repository or a chat);
   - `supabase functions deploy hw-read`.
   Until this is done the teacher types the tasks and students type their answers; everything else works.
3. **Phone notifications when the site is closed** (`supabase/functions/hw-push`, Web Push, optional):
   - `npx web-push generate-vapid-keys` prints a public and a private key;
   - `supabase secrets set VAPID_PUBLIC_KEY=… VAPID_PRIVATE_KEY=… VAPID_SUBJECT=mailto:<your address>`;
   - `supabase functions deploy hw-push`;
   - put the **public** key into `settings/config.js` as `vapidPublicKey` (it is public by design).
   Students then press *🔔 Turn on notifications* once on the homework page. Without this step, students still see a notification while the site is open.

How it works: the teacher gives homework in the panel (*Homework* tab of a class), students open *📚 Homework* on the home page (`homework.html`). Files are stored under `<class>/<homework>/src/…` (the teacher's) and `<class>/<homework>/<student>/…` (a student's); the storage rules let a class's teachers read all of them and a student only the tasks and their own. A missed deadline shows 0 until the teacher gives a mark; nothing is locked, so a student can still hand in late.

## Keeping it online 24/7

- **GitHub Pages** is always on.
- A **free Supabase** project pauses after 7 days without any requests. The workflow `.github/workflows/keepalive.yml` reads one row every Monday and Thursday so this doesn't happen, even in holidays.
  - It starts working as soon as `config.js` is filled in.
  - GitHub stops scheduled workflows in a repository that has had no commits for 60 days. If that happens, GitHub emails you; open *Actions* → *Keep Supabase awake* → *Enable workflow*.
- If the project does pause, open it on supabase.com and click *Restore*. No data is lost.
- Free limits are far above one university course: 50,000 monthly active users and a 500 MB database.

## Everyday use

- **What a visitor sees:** a signed-out visitor first gets a welcome card: *Sign in / sign up with Google* or *Continue without an account* (asked once per browser session). With *require login* on, the gate replaces it and there is no way around. Signed in, the ⚙ *Settings* panel in the app shows the account (name, email, role), *My profile* (`login.html`), *Admin* for teachers and admins, and *Sign out*.
- **Staying signed in (owner, 2026-12-20):** each browser keeps its own session (Supabase, in `localStorage`, refreshed by itself), so the same device stays signed in. The browser also remembers which Google account it last used (`matqalqon-gacct`, the email only). The sign-in page then offers *Continue as name@gmail.com*, and Google gets that address as a hint (`login_hint`), so it does not show its account chooser. If the session is lost, the site signs that account back in by itself, once per tab. A new browser or device asks once; Google itself lets the person pick the account (`prompt=select_account`), and from then on that device is remembered too. One email can be used on any number of devices. *Sign out* by hand stops the automatic sign-in on that browser (`matqalqon-gout`) until the next sign-in; *Another Google account* picks a different one.

- **Teach your own class:** ⚙ Settings → *My classes* → *Create a class*, then give the students the code or the link (above).
- **Open a topic before class:** go to *Admin → Topics* and click the topic, or "Open the next topic". You can also switch on 🔑 teacher mode in the app and tap the lock icons.
- **A student lost access to their Google account:** delete their MatQalqon account (below); they sign in again with another Google account. Their old progress does not move over.
- **No emails are sent** by MatQalqon, so there is no email service (SMTP) to set up.
- **Delete an account:** go to Supabase → *Authentication* → *Users* → ⋯ → *Delete user*. Their profile and progress are deleted with it.
- **Block someone without deleting them:** set their role to **Blocked** in the admin panel.

## How it fits together

- `config.js` (`window.MQ_CONFIG`) is loaded by every page.
  - When it is empty, the website works exactly as before: no accounts, and locks come from `settings/locks.json`.
  - Inside claude.ai the artifact keeps using `claude.use('db')`, and accounts are skipped.
- `app/account.js` is built into `index.html`.
  - It loads `@supabase/supabase-js` (jsdelivr, pinned in `build/build_site.py`) only when `config.js` is filled in.
  - It reads `site_config`, signs the 🔑 button in by role, subscribes to live changes, and syncs `progress` (the same object the app keeps in localStorage).
- `app/web/login.html`, `app/web/admin.html` and `app/web/privacy.html`, plus `app/web/common.js`, are written to `dist/` by `python3 build/build_site.py`.
- **Database** (`supabase/schema.sql`):
  - Tables: `profiles` (one per account, made by a trigger at the first sign-in, with `full_name` from Google), `site_config` (one row: open topics, the sign-in requirement and `taught`, the subsections the teacher has taught; the app keeps working without that column until the schema is re-run) and `progress` (one row per user).
  - Classes: `classes` (name, owner, code, `open`, `taught`), `class_members` (class, user, `teacher` or `student`), `class_secrets` (the co-teacher code, readable by the class's teachers only) and `profiles.active_class`. Students in a class get its `open` and `taught` live (realtime on `classes`).
  - Helper functions `my_role()`, `is_staff()`, `is_admin()`, `class_role(c)` and `teaches(u)` are used by the policies.
  - A trigger blocks role changes by anyone but an admin, and nobody can change their own role.
- `tests/check_accounts.py` runs the whole flow against a fake Supabase (`tests/supabase_mock.js`): the Google round trip (faked), the profile, the Android-copy message, the gate, progress sync, the admin panel and live locks; then in a second browser a class: created by one account, joined by link by another, its locks, live changes, the class page and removing a student.
- The schema was tested on PostgreSQL with each role. Run it again after editing: it is safe to run more than once.
