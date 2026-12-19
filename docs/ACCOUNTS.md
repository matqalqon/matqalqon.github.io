# Accounts: sign up, sign in and the admin panel

The website copy has accounts, run on a free Supabase project. Hosting stays free: GitHub Pages serves the pages, and Supabase keeps the accounts and data.

| Page | What it does |
|---|---|
| `index.html` | The app. The 👤 button in the left panel opens sign-in, or your profile once you're signed in. Teachers and admins also get ⚙ **Admin**. |
| `login.html` | **Continue with Google**: one button signs in, and the first time also creates the account, with the name from Google. There are no passwords. When you're signed in, it shows your profile: check your name, add your group, or sign out. In the Android app it links to the website instead, because Google does not allow sign-in inside apps. |
| `privacy.html` | The privacy policy (uz/ru/en): what is stored, why, who sees it, where it is kept, how to have it deleted. Linked from the sign-in page; Google's consent screen needs its address. |
| `admin.html` | Teachers and admins only. **Students:** every account with group, role, topics explored, quiz lessons done, XP, last visit and join date; search, filters, sorting, CSV download. **Topics:** open or lock each topic, a whole chapter, or the next one; students see it at once. **Settings:** "only signed-in users can use the site". |

Roles:
- **student:** the default for every new account;
- **teacher:** opens and locks topics, sees everyone's progress;
- **admin:** a teacher who can also change roles;
- **blocked:** keeps no progress, and is shut out while sign-in is required.

The database enforces all of this, not only the page (`supabase/schema.sql`, row-level security). A student cannot make themselves a teacher, even with the browser's developer tools.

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
   - **f. Turn email sign-up off.** Same page → **Email** → switch it off → **Save**. Otherwise anyone could still make a password account through the Supabase API, with any address.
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

## Keeping it online 24/7

- **GitHub Pages** is always on.
- A **free Supabase** project pauses after 7 days without any requests. The workflow `.github/workflows/keepalive.yml` reads one row every Monday and Thursday so this doesn't happen, even in holidays.
  - It starts working as soon as `config.js` is filled in.
  - GitHub stops scheduled workflows in a repository that has had no commits for 60 days. If that happens, GitHub emails you; open *Actions* → *Keep Supabase awake* → *Enable workflow*.
- If the project does pause, open it on supabase.com and click *Restore*. No data is lost.
- Free limits are far above one university course: 50,000 monthly active users and a 500 MB database.

## Everyday use

- **What a visitor sees:** a signed-out visitor first gets a welcome card: *Sign in / sign up with Google* or *Continue without an account* (asked once per browser session). With *require login* on, the gate replaces it and there is no way around. Signed in, the ⚙ *Settings* panel in the app shows the account (name, email, role), *My profile* (`login.html`), *Admin* for teachers and admins, and *Sign out*.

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
  - Helper functions `my_role()`, `is_staff()` and `is_admin()` are used by the policies.
  - A trigger blocks role changes by anyone but an admin, and nobody can change their own role.
- `tests/check_accounts.py` runs the whole flow against a fake Supabase (`tests/supabase_mock.js`): the Google round trip (faked), the profile, the Android-copy message, the gate, progress sync, the admin panel and live locks.
- The schema was tested on PostgreSQL with each role. Run it again after editing: it is safe to run more than once.
