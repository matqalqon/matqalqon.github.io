-- MatQalqon accounts, roles, teacher locks and progress (Supabase).
-- Run this whole file once in Supabase: SQL Editor -> New query -> paste -> Run.
-- It is safe to run again: it only creates what is missing and replaces functions and policies.
--
-- Roles:  student (default for every new account)
--         teacher (opens and closes topics, sees students' progress)
--         admin   (everything a teacher can do, plus changing roles and blocking accounts)
--         blocked (can sign in but sees nothing beyond the open topics; progress is not saved)
-- After you sign up on the website, make yourself admin (put your own email in):
--   update public.profiles set role = 'admin' where email = 'you@example.com';
-- Classes (December 2026): anyone signed in can create a class and is its teacher; students join with the
-- class code. A class teacher controls only that class: open topics, taught subsections, its students' progress.
-- The content (the textbook, 32 topics) is the same for everyone; only the admin changes it (in the repository).

-- ---------- tables ----------
create table if not exists public.profiles (
  id          uuid primary key references auth.users (id) on delete cascade,
  email       text not null,
  full_name   text not null default '',
  student_group text not null default '',
  role        text not null default 'student' check (role in ('student', 'teacher', 'admin', 'blocked')),
  created_at  timestamptz not null default now(),
  last_seen   timestamptz
);

create table if not exists public.site_config (
  id            int primary key default 1 check (id = 1),
  open          text[] not null default '{}',
  require_login boolean not null default false,
  updated_at    timestamptz not null default now(),
  updated_by    uuid references auth.users (id) on delete set null
);
-- default: chapters I-III open (the same as the website build)
-- subsections the teacher has taught (e.g. '1.1.2'); students' practice uses only these (added December 2026, safe to re-run)
alter table public.site_config add column if not exists taught text[] not null default '{}';

insert into public.site_config (id, open) values (1, array[
  '1.1','2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8','2.9','3.1','3.2','3.3','3.4','3.5','3.6'])
on conflict (id) do nothing;

create table if not exists public.progress (
  user_id    uuid primary key references auth.users (id) on delete cascade,
  data       jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

-- a class: one teacher's group on the shared textbook, with its own open topics and taught subsections
create table if not exists public.classes (
  id         uuid primary key default gen_random_uuid(),
  name       text not null check (char_length(name) between 1 and 60),
  owner      uuid not null references auth.users (id) on delete cascade,
  code       text not null unique,                 -- students join with it
  open       text[] not null default '{}',
  taught     text[] not null default '{}',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create table if not exists public.class_members (
  class_id  uuid not null references public.classes (id) on delete cascade,
  user_id   uuid not null references auth.users (id) on delete cascade,
  role      text not null default 'student' check (role in ('teacher', 'student')),
  joined_at timestamptz not null default now(),
  primary key (class_id, user_id)
);
create index if not exists class_members_user on public.class_members (user_id);
create table if not exists public.class_secrets (   -- the co-teacher code, readable by the class's teachers only
  class_id     uuid primary key references public.classes (id) on delete cascade,
  teacher_code text not null unique
);
alter table public.classes add column if not exists frozen boolean not null default false;   -- frozen: nobody joins, topics stay as they are
alter table public.profiles add column if not exists active_class uuid references public.classes (id) on delete set null;

-- ---------- helpers (security definer, so policies can read roles without recursion) ----------
create or replace function public.my_role() returns text
language sql stable security definer set search_path = public as $$
  select coalesce((select role from public.profiles where id = auth.uid()), 'anon')
$$;
create or replace function public.is_staff() returns boolean
language sql stable security definer set search_path = public as $$
  select public.my_role() in ('teacher', 'admin')
$$;
create or replace function public.is_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select public.my_role() = 'admin'
$$;

-- a profile row for every new account (name and group come from the sign-up form)
create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, email, full_name, student_group)
  values (new.id, coalesce(new.email, ''),
          left(coalesce(new.raw_user_meta_data ->> 'full_name', ''), 80),
          left(coalesce(new.raw_user_meta_data ->> 'student_group', ''), 40))
  on conflict (id) do nothing;
  return new;
end $$;
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();

-- only an admin may change role or email; nobody may change id or created_at
create or replace function public.guard_profile() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if new.id <> old.id or new.created_at <> old.created_at then
    raise exception 'id and created_at cannot change';
  end if;
  if (new.role <> old.role or new.email <> old.email) and not public.is_admin()
     and auth.uid() is not null and coalesce(current_setting('matqalqon.choose_kind', true), '') <> '1' then   -- choose_kind() below          -- auth.uid() is null in the SQL editor (service role)
    raise exception 'only an admin can change role or email';
  end if;
  if new.role <> old.role and new.id = auth.uid() and coalesce(current_setting('matqalqon.choose_kind', true), '') <> '1' then
    raise exception 'you cannot change your own role';
  end if;
  new.full_name := left(new.full_name, 80);
  new.student_group := left(new.student_group, 40);
  return new;
end $$;
drop trigger if exists profiles_guard on public.profiles;
create trigger profiles_guard before update on public.profiles
  for each row execute function public.guard_profile();

-- stamp who changed the locks and when
create or replace function public.stamp_config() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  new.updated_at := now();
  new.updated_by := auth.uid();
  return new;
end $$;
drop trigger if exists site_config_stamp on public.site_config;
create trigger site_config_stamp before update on public.site_config
  for each row execute function public.stamp_config();

-- record when a signed-in user last opened the app
create or replace function public.touch_last_seen() returns void
language sql security definer set search_path = public as $$
  update public.profiles set last_seen = now() where id = auth.uid()
$$;

-- ---------- classes: helpers and the only ways to create, join or leave one ----------
create or replace function public.class_role(c uuid) returns text   -- 'teacher', 'student' or null for the caller
language sql stable security definer set search_path = public as $$
  select role from public.class_members where class_id = c and user_id = auth.uid()
$$;
create or replace function public.teaches(u uuid) returns boolean   -- the caller teaches a class that u is in
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.class_members t join public.class_members m on m.class_id = t.class_id
                 where t.user_id = auth.uid() and t.role = 'teacher' and m.user_id = u)
$$;
create or replace function public.new_class_code() returns text   -- 6 characters without look-alikes (no 0/O, 1/I)
language plpgsql security definer set search_path = public as $$
declare a text := 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; c text;
begin
  loop
    c := ''; for i in 1..6 loop c := c || substr(a, 1 + floor(random() * length(a))::int, 1); end loop;
    exit when not exists (select 1 from public.classes where code = c)
          and not exists (select 1 from public.class_secrets where teacher_code = c);
  end loop;
  return c;
end $$;
create or replace function public.create_class(p_name text) returns public.classes
language plpgsql security definer set search_path = public as $$
declare me uuid := auth.uid(); r public.classes;
begin
  if me is null or public.my_role() = 'blocked' then raise exception 'not allowed'; end if;
  p_name := btrim(left(coalesce(p_name, ''), 60));
  if p_name = '' then raise exception 'a class needs a name'; end if;
  if (select count(*) from public.classes where owner = me and created_at > now() - interval '1 day') >= 5 then
    raise exception 'too many new classes today'; end if;
  if (select count(*) from public.classes where owner = me) >= 30 then raise exception 'too many classes'; end if;
  insert into public.classes (name, owner, code, open)
    values (p_name, me, public.new_class_code(), coalesce((select open from public.site_config where id = 1), '{}'))
    returning * into r;
  insert into public.class_secrets (class_id, teacher_code) values (r.id, public.new_class_code());
  insert into public.class_members (class_id, user_id, role) values (r.id, me, 'teacher');
  update public.profiles set active_class = r.id where id = me;
  return r;
end $$;
create or replace function public.join_class(p_code text) returns public.classes   -- the class code: student; the teacher code: co-teacher
language plpgsql security definer set search_path = public as $$
declare me uuid := auth.uid(); r public.classes; rl text := 'student';
begin
  if me is null or public.my_role() = 'blocked' then raise exception 'not allowed'; end if;
  p_code := upper(regexp_replace(coalesce(p_code, ''), '[^A-Za-z0-9]', '', 'g'));
  select * into r from public.classes where code = p_code;
  if r.id is null then
    select c.* into r from public.classes c join public.class_secrets k on k.class_id = c.id where k.teacher_code = p_code;
    rl := 'teacher';
  end if;
  if r.id is null then raise exception 'no class with this code'; end if;
  if r.frozen then raise exception 'this class is frozen'; end if;
  insert into public.class_members (class_id, user_id, role) values (r.id, me, rl)
    on conflict (class_id, user_id) do update set role = case when excluded.role = 'teacher' then 'teacher' else public.class_members.role end;
  update public.profiles set active_class = r.id where id = me;
  return r;
end $$;
create or replace function public.set_active_class(c uuid) returns void   -- null: no class (the site's default topics)
language plpgsql security definer set search_path = public as $$
begin
  if c is not null and public.class_role(c) is null then raise exception 'not in this class'; end if;
  update public.profiles set active_class = c where id = auth.uid();
end $$;
create or replace function public.leave_class(c uuid) returns void   -- the last teacher leaving deletes the class
language plpgsql security definer set search_path = public as $$
declare me uuid := auth.uid(); nxt uuid;
begin
  delete from public.class_members where class_id = c and user_id = me;
  update public.profiles set active_class = null where id = me and active_class = c;
  if (select owner from public.classes where id = c) = me then
    select user_id into nxt from public.class_members where class_id = c and role = 'teacher' order by joined_at limit 1;
    if nxt is null then delete from public.classes where id = c; else update public.classes set owner = nxt where id = c; end if;
  end if;
end $$;
create or replace function public.new_codes(c uuid) returns void   -- a teacher gives the class new codes (the old ones stop working)
language plpgsql security definer set search_path = public as $$
begin
  if public.class_role(c) is distinct from 'teacher' then raise exception 'only a teacher of this class'; end if;
  update public.classes set code = public.new_class_code() where id = c;
  update public.class_secrets set teacher_code = public.new_class_code() where class_id = c;
end $$;
create or replace function public.remove_member(c uuid, u uuid) returns void   -- a teacher removes a student (never the owner)
language plpgsql security definer set search_path = public as $$
begin
  if public.class_role(c) is distinct from 'teacher' then raise exception 'only a teacher of this class'; end if;
  if u = (select owner from public.classes where id = c) then raise exception 'the owner cannot be removed'; end if;
  delete from public.class_members where class_id = c and user_id = u;
  update public.profiles set active_class = null where id = u and active_class = c;
end $$;
create or replace function public.set_member_role(c uuid, u uuid, r text) returns void   -- a teacher makes a member a teacher or a student
language plpgsql security definer set search_path = public as $$
begin
  if public.class_role(c) is distinct from 'teacher' then raise exception 'only a teacher of this class'; end if;
  if r not in ('teacher', 'student') then raise exception 'unknown role'; end if;
  if u = auth.uid() then raise exception 'you cannot change your own role'; end if;
  if u = (select owner from public.classes where id = c) then raise exception 'the creator stays a teacher'; end if;
  update public.class_members set role = r where class_id = c and user_id = u;
  if not found then raise exception 'not a member of this class'; end if;
end $$;
create or replace function public.transfer_class(c uuid, u uuid) returns void   -- the creator hands the class to another member (who becomes a teacher)
language plpgsql security definer set search_path = public as $$
begin
  if (select owner from public.classes where id = c) is distinct from auth.uid() then raise exception 'only the creator can hand over the class'; end if;
  update public.class_members set role = 'teacher' where class_id = c and user_id = u;
  if not found then raise exception 'not a member of this class'; end if;
  update public.classes set owner = u where id = c;
end $$;
create or replace function public.delete_class(c uuid) returns void   -- only the class's creator deletes it; its members stay, without the class
language plpgsql security definer set search_path = public as $$
begin
  if (select owner from public.classes where id = c) is distinct from auth.uid() then raise exception 'only the creator can delete the class'; end if;
  delete from public.classes where id = c;
end $$;
create or replace function public.stamp_class() returns trigger
language plpgsql as $$ begin new.updated_at := now(); return new; end $$;
drop trigger if exists classes_stamp on public.classes;
create trigger classes_stamp before update on public.classes for each row execute function public.stamp_class();

-- ---------- row-level security ----------
alter table public.profiles    enable row level security;
alter table public.site_config enable row level security;
alter table public.progress    enable row level security;
alter table public.classes       enable row level security;
alter table public.class_members enable row level security;
alter table public.class_secrets enable row level security;

drop policy if exists "profiles: read own or staff" on public.profiles;
create policy "profiles: read own or staff" on public.profiles
  for select to authenticated using (id = auth.uid() or public.is_staff() or public.teaches(id));
drop policy if exists "profiles: update own or admin" on public.profiles;
create policy "profiles: update own or admin" on public.profiles
  for update to authenticated using (id = auth.uid() or public.is_admin())
  with check (id = auth.uid() or public.is_admin());

drop policy if exists "config: everyone reads" on public.site_config;
create policy "config: everyone reads" on public.site_config
  for select to anon, authenticated using (true);
drop policy if exists "config: staff writes" on public.site_config;
create policy "config: staff writes" on public.site_config
  for update to authenticated using (public.is_staff()) with check (public.is_staff());

drop policy if exists "progress: read own or staff" on public.progress;
create policy "progress: read own or staff" on public.progress
  for select to authenticated using (user_id = auth.uid() or public.is_staff() or public.teaches(user_id));
drop policy if exists "progress: insert own" on public.progress;
create policy "progress: insert own" on public.progress
  for insert to authenticated with check (user_id = auth.uid() and public.my_role() <> 'blocked');
drop policy if exists "progress: update own" on public.progress;
create policy "progress: update own" on public.progress
  for update to authenticated using (user_id = auth.uid() and public.my_role() <> 'blocked')
  with check (user_id = auth.uid());

drop policy if exists "classes: members read" on public.classes;
create policy "classes: members read" on public.classes
  for select to authenticated using (public.class_role(id) is not null or public.is_admin());
drop policy if exists "classes: teachers write" on public.classes;
create policy "classes: teachers write" on public.classes
  for update to authenticated using (public.class_role(id) = 'teacher') with check (public.class_role(id) = 'teacher');
drop policy if exists "class_members: own or the class's teachers" on public.class_members;
create policy "class_members: own or the class's teachers" on public.class_members
  for select to authenticated using (user_id = auth.uid() or public.class_role(class_id) = 'teacher' or public.is_admin());
drop policy if exists "class_secrets: the class's teachers" on public.class_secrets;
create policy "class_secrets: the class's teachers" on public.class_secrets
  for select to authenticated using (public.class_role(class_id) = 'teacher');

-- ---------- grants ----------
grant usage on schema public to anon, authenticated;
grant select on public.site_config to anon, authenticated;
grant update (open, require_login, taught) on public.site_config to authenticated;
grant select on public.profiles to authenticated;
grant update (full_name, student_group, role) on public.profiles to authenticated;
grant select, insert, update on public.progress to authenticated;
grant execute on function public.my_role(), public.is_staff(), public.is_admin(), public.touch_last_seen() to authenticated;
revoke execute on function public.touch_last_seen() from anon;
grant select on public.classes, public.class_members, public.class_secrets to authenticated;
grant update (name, open, taught, frozen) on public.classes to authenticated;
revoke execute on function public.new_class_code() from public, anon, authenticated;
revoke execute on function public.create_class(text), public.join_class(text), public.set_active_class(uuid),
  public.leave_class(uuid), public.new_codes(uuid), public.remove_member(uuid, uuid), public.delete_class(uuid), public.set_member_role(uuid, uuid, text), public.transfer_class(uuid, uuid) from public, anon;
grant execute on function public.class_role(uuid), public.teaches(uuid), public.create_class(text), public.join_class(text),
  public.set_active_class(uuid), public.leave_class(uuid), public.new_codes(uuid), public.remove_member(uuid, uuid), public.delete_class(uuid), public.set_member_role(uuid, uuid, text), public.transfer_class(uuid, uuid) to authenticated;

-- ---------- live updates of the lock list ----------
do $$ begin
  if exists (select 1 from pg_publication where pubname = 'supabase_realtime')
     and not exists (select 1 from pg_publication_tables
                     where pubname = 'supabase_realtime' and schemaname = 'public' and tablename = 'site_config') then
    execute 'alter publication supabase_realtime add table public.site_config';
  end if;
  if exists (select 1 from pg_publication where pubname = 'supabase_realtime')
     and not exists (select 1 from pg_publication_tables
                     where pubname = 'supabase_realtime' and schemaname = 'public' and tablename = 'classes') then
    execute 'alter publication supabase_realtime add table public.classes';   -- students see their teacher's locks live
  end if;
end $$;

-- =====================================================================================================
-- December 22, 2026 (teacher review): surname and name, deleting accounts, homework, notifications.
-- Safe to run again, like the rest of this file.
-- =====================================================================================================
-- surname and name, asked once (before a student joins a class); full_name stays "Surname Name" for the lists
alter table public.profiles add column if not exists last_name  text not null default '';
alter table public.profiles add column if not exists first_name text not null default '';
alter table public.profiles add column if not exists name_ok    boolean not null default false;
grant update (last_name, first_name, name_ok) on public.profiles to authenticated;
create or replace function public.set_my_name(p_last text, p_first text) returns void
language plpgsql security definer set search_path = public as $$
begin
  p_last := btrim(left(coalesce(p_last, ''), 40)); p_first := btrim(left(coalesce(p_first, ''), 40));
  if p_last = '' or p_first = '' then raise exception 'surname and name are both needed'; end if;
  update public.profiles set last_name = p_last, first_name = p_first, full_name = p_last || ' ' || p_first, name_ok = true where id = auth.uid();
end $$;

-- the admin deletes an account (its profile, progress, class places and homework go with it); never one's own
create or replace function public.admin_delete_user(u uuid) returns void
language plpgsql security definer set search_path = public, auth as $$
begin
  if not public.is_admin() then raise exception 'only an admin'; end if;
  if u = auth.uid() then raise exception 'you cannot delete your own account'; end if;
  delete from auth.users where id = u;
end $$;

-- ---------- homework ----------
-- a homework belongs to one class: the teacher uploads pictures or a PDF, checks the tasks the AI read from it, sets the
-- topic and the deadline and posts it; students answer typed or on paper (a photo, read the same way) and hand it in.
-- A missed deadline counts as 0 until the teacher marks a late answer.
create table if not exists public.homeworks (
  id          uuid primary key default gen_random_uuid(),
  class_id    uuid not null references public.classes (id) on delete cascade,
  author      uuid references auth.users (id) on delete set null,
  title       text not null default '' check (char_length(title) <= 120),
  subject     text not null default 'math' check (subject in ('math', 'bio', 'hist', 'other')),
  topic       text not null default '' check (char_length(topic) <= 160),
  assigned_on date not null default current_date,
  due_at      timestamptz not null,
  tasks       jsonb not null default '[]'::jsonb,      -- [{ "n": 1, "text": "… $x^2$ …" }]
  source      text[] not null default '{}',           -- storage paths of the uploaded pictures or PDF
  max_points  int not null default 5 check (max_points between 1 and 100),
  status      text not null default 'draft' check (status in ('draft', 'posted')),
  created_at  timestamptz not null default now(),
  posted_at   timestamptz
);
create index if not exists homeworks_class on public.homeworks (class_id, due_at desc);
create table if not exists public.hw_submissions (
  homework_id  uuid not null references public.homeworks (id) on delete cascade,
  student      uuid not null references auth.users (id) on delete cascade,
  answers      jsonb not null default '[]'::jsonb,    -- [{ "n": 1, "text": "…" }]
  files        text[] not null default '{}',          -- photos of the answers on paper
  status       text not null default 'draft' check (status in ('draft', 'submitted')),
  submitted_at timestamptz,
  grade        numeric,
  teacher_note text not null default '',
  graded_by    uuid references auth.users (id) on delete set null,
  graded_at    timestamptz,
  updated_at   timestamptz not null default now(),
  primary key (homework_id, student)
);
-- what the teacher (or a student) corrected in the AI's reading, so the reading can be improved
create table if not exists public.hw_feedback (
  id          bigserial primary key,
  homework_id uuid references public.homeworks (id) on delete set null,
  author      uuid references auth.users (id) on delete set null default auth.uid(),
  kind        text not null default 'teacher' check (kind in ('teacher', 'student')),
  note        text not null default '' check (char_length(note) <= 2000),
  ai_text     jsonb,
  fixed_text  jsonb,
  created_at  timestamptz not null default now()
);
-- the teacher's answer key (MAT-48): apart from homeworks, because the class's students read those; only its teachers read this
create table if not exists public.hw_keys (
  homework_id uuid primary key references public.homeworks (id) on delete cascade,
  keys        jsonb not null default '[]'::jsonb,      -- [{ "n": 1, "key": "B | b" }]
  updated_at  timestamptz not null default now()
);
-- phones that asked for notifications (Web Push); the hw-push function sends to them
create table if not exists public.push_subs (
  endpoint   text primary key,
  user_id    uuid not null references auth.users (id) on delete cascade default auth.uid(),
  sub        jsonb not null,
  created_at timestamptz not null default now()
);

create or replace function public.hw_class(h uuid) returns uuid
language sql stable security definer set search_path = public as $$ select class_id from public.homeworks where id = h $$;
-- a student may change only their own answers; the grade and the note are the teacher's
create or replace function public.guard_submission() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  new.updated_at := now();
  if public.class_role(public.hw_class(new.homework_id)) = 'teacher' then
    if tg_op = 'INSERT' or new.grade is distinct from old.grade then new.graded_by := auth.uid(); new.graded_at := now(); end if;
    return new;
  end if;
  if new.student <> auth.uid() then raise exception 'not your answer'; end if;
  if tg_op = 'UPDATE' then new.grade := old.grade; new.teacher_note := old.teacher_note; new.graded_by := old.graded_by; new.graded_at := old.graded_at;
  else new.grade := null; new.teacher_note := ''; new.graded_by := null; new.graded_at := null; end if;
  if new.status = 'submitted' and (tg_op = 'INSERT' or old.status <> 'submitted') then new.submitted_at := now(); end if;
  return new;
end $$;
drop trigger if exists hw_submissions_guard on public.hw_submissions;
create trigger hw_submissions_guard before insert or update on public.hw_submissions for each row execute function public.guard_submission();

alter table public.homeworks      enable row level security;
alter table public.hw_submissions enable row level security;
alter table public.hw_feedback    enable row level security;
alter table public.push_subs      enable row level security;
alter table public.hw_keys        enable row level security;
drop policy if exists "hw_keys: the class's teachers" on public.hw_keys;
create policy "hw_keys: the class's teachers" on public.hw_keys
  for all to authenticated using (public.class_role(public.hw_class(homework_id)) = 'teacher') with check (public.class_role(public.hw_class(homework_id)) = 'teacher');
drop policy if exists "homeworks: teachers all, students posted" on public.homeworks;
create policy "homeworks: teachers all, students posted" on public.homeworks
  for select to authenticated using (public.class_role(class_id) = 'teacher' or (public.class_role(class_id) = 'student' and status = 'posted') or public.is_admin());
drop policy if exists "homeworks: teachers write" on public.homeworks;
create policy "homeworks: teachers write" on public.homeworks
  for all to authenticated using (public.class_role(class_id) = 'teacher') with check (public.class_role(class_id) = 'teacher');
drop policy if exists "hw_submissions: own or the class's teachers" on public.hw_submissions;
create policy "hw_submissions: own or the class's teachers" on public.hw_submissions
  for select to authenticated using (student = auth.uid() or public.class_role(public.hw_class(homework_id)) = 'teacher');
drop policy if exists "hw_submissions: write own or teacher" on public.hw_submissions;
create policy "hw_submissions: write own or teacher" on public.hw_submissions
  for insert to authenticated with check ((student = auth.uid() and public.class_role(public.hw_class(homework_id)) is not null)
    or public.class_role(public.hw_class(homework_id)) = 'teacher');
drop policy if exists "hw_submissions: update own or teacher" on public.hw_submissions;
create policy "hw_submissions: update own or teacher" on public.hw_submissions
  for update to authenticated using (student = auth.uid() or public.class_role(public.hw_class(homework_id)) = 'teacher')
  with check (student = auth.uid() or public.class_role(public.hw_class(homework_id)) = 'teacher');
drop policy if exists "hw_feedback: write own, admin reads" on public.hw_feedback;
create policy "hw_feedback: write own, admin reads" on public.hw_feedback
  for insert to authenticated with check (author = auth.uid());
drop policy if exists "hw_feedback: read own or admin" on public.hw_feedback;
create policy "hw_feedback: read own or admin" on public.hw_feedback
  for select to authenticated using (author = auth.uid() or public.is_admin());
drop policy if exists "push_subs: own" on public.push_subs;
create policy "push_subs: own" on public.push_subs
  for all to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());

grant select, insert, update, delete on public.homeworks to authenticated;
grant select, insert, update on public.hw_submissions to authenticated;
grant select, insert, update, delete on public.hw_keys to authenticated;
grant select, insert on public.hw_feedback to authenticated;
grant usage on sequence public.hw_feedback_id_seq to authenticated;
grant select, insert, update, delete on public.push_subs to authenticated;
revoke execute on function public.set_my_name(text, text), public.admin_delete_user(uuid) from public, anon;
grant execute on function public.set_my_name(text, text), public.admin_delete_user(uuid), public.hw_class(uuid) to authenticated;

-- the files: a private bucket; <class>/<homework>/src/… are the teacher's, <class>/<homework>/<student id>/… a student's
insert into storage.buckets (id, name, public, file_size_limit) values ('homework', 'homework', false, 15728640)
  on conflict (id) do nothing;
create or replace function public.hw_file_ok(p text, w boolean) returns boolean
language plpgsql stable security definer set search_path = public as $$
declare f text[] := string_to_array(p, '/'); c uuid; r text;
begin
  if array_length(f, 1) < 4 then return false; end if;
  begin c := f[1]::uuid; exception when others then return false; end;
  r := public.class_role(c);
  if r = 'teacher' then return true; end if;
  if r is null then return false; end if;
  return f[3] = auth.uid()::text or (not w and f[3] = 'src');
end $$;
grant execute on function public.hw_file_ok(text, boolean) to authenticated;
drop policy if exists "homework files: read" on storage.objects;
create policy "homework files: read" on storage.objects for select to authenticated using (bucket_id = 'homework' and public.hw_file_ok(name, false));
drop policy if exists "homework files: upload" on storage.objects;
create policy "homework files: upload" on storage.objects for insert to authenticated with check (bucket_id = 'homework' and public.hw_file_ok(name, true));
drop policy if exists "homework files: delete" on storage.objects;
create policy "homework files: delete" on storage.objects for delete to authenticated using (bucket_id = 'homework' and public.hw_file_ok(name, true));

-- students see a new homework at once (in the app, and as a notification while it is open)
do $$ begin
  if exists (select 1 from pg_publication where pubname = 'supabase_realtime')
     and not exists (select 1 from pg_publication_tables where pubname = 'supabase_realtime' and schemaname = 'public' and tablename = 'homeworks') then
    execute 'alter publication supabase_realtime add table public.homeworks';
  end if;
end $$;

-- "Who are you?" asked once on the first sign-in: kind = '' (not asked yet), 'student' or 'teacher'.
-- The owner's decision (2026-12-23): no approval, "teacher" makes the account a teacher at once.
-- Only through choose_kind(), and only once (kind = ''), so an account an admin turns back into a
-- student cannot make itself a teacher again. Safe to run again.
-- =====================================================================================================
alter table public.profiles add column if not exists kind text not null default '';
do $$ begin
  alter table public.profiles add constraint profiles_kind_check check (kind in ('', 'student', 'teacher'));
exception when duplicate_object then null; end $$;
update public.profiles set kind = 'teacher' where role in ('teacher', 'admin') and kind = '';   -- staff already chosen
revoke update (kind) on public.profiles from authenticated;   -- only choose_kind() sets it
create or replace function public.choose_kind(k text) returns text
language plpgsql security definer set search_path = public as $$
declare r text;
begin
  if auth.uid() is null then raise exception 'not signed in'; end if;
  if k not in ('student', 'teacher') then raise exception 'unknown choice'; end if;
  perform set_config('matqalqon.choose_kind', '1', true);   -- lets guard_profile accept this one role change
  update public.profiles set kind = k, role = case when k = 'teacher' and role = 'student' then 'teacher' else role end
    where id = auth.uid() and kind = '' returning role into r;
  perform set_config('matqalqon.choose_kind', '', true);
  if r is null then raise exception 'already chosen'; end if;
  return r;
end $$;
revoke execute on function public.choose_kind(text) from public, anon;
grant execute on function public.choose_kind(text) to authenticated;
