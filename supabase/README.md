# supabase/ — the accounts database

`schema.sql`: tables, roles (student / teacher / admin / blocked) and row-level security. Run it once in the Supabase SQL Editor. The permissions live here, in the database, never only in the page. Setup: `docs/ACCOUNTS.md`.

`functions/` (Supabase Edge Functions, Deno; deploy with `supabase functions deploy <name>`, steps in `docs/ACCOUNTS.md` → Homework):
- `hw-read`: reads uploaded homework pictures or a PDF with Claude and returns the tasks (for the teacher) or the answers (for a student) as text with LaTeX. Needs the secret `ANTHROPIC_API_KEY`. It downloads the files with the caller's own sign-in, so the storage rules in `schema.sql` decide what it may read.
- `hw-push`: sends a phone notification to every student of a class when the teacher posts homework (Web Push). Needs the secrets `VAPID_PUBLIC_KEY`, `VAPID_PRIVATE_KEY`, `VAPID_SUBJECT`; only a teacher of the class may call it.
