// A tiny in-browser stand-in for @supabase/supabase-js, used by tests/check_accounts.py.
// State lives in localStorage ('__mock') so it survives page loads; role rules follow supabase/schema.sql loosely.
const K = '__mock';
const load = () => { const s = JSON.parse(localStorage.getItem(K) || 'null') || { users: [], profiles: [], progress: [], cfg: { id: 1, open: ['1.1', '2.1', '2.2'], require_login: false }, session: null, calls: [] };
  if (!s.classes) Object.assign(s, { classes: [], class_members: [], class_secrets: [], n: 0 });
  if (!s.homeworks) Object.assign(s, { homeworks: [], hw_submissions: [], hw_feedback: [], push_subs: [], files: [] });
  if (!s.hw_keys) s.hw_keys = []; return s; };
const store = f => { const s = load(); const r = f(s); localStorage.setItem(K, JSON.stringify(s)); return r; };
const chans = [];   // [table, callback]
const notify = (table, row) => setTimeout(() => chans.forEach(([t, c]) => t === table && c({ new: JSON.parse(JSON.stringify(row)) })), 0);
window.__mockPush = row => { store(s => Object.assign(s.cfg, row)); notify('site_config', load().cfg); };
// pages can't share in-memory channels: a test calls __mockPushClass(id, patch) to stand in for another browser's change
window.__mockPushClass = (id, row) => { let c; store(s => { c = s.classes.find(x => x.id === id); Object.assign(c, row); }); notify('classes', c); };
// a change whose live message never arrives (a phone that lost the channel): only the 6-second check can bring it
window.__mockSetClass = (id, row) => store(s => Object.assign(s.classes.find(x => x.id === id), row));
const me = s => s.session && s.profiles.find(p => p.id === s.session.user.id);
const staff = s => { const p = me(s); return p && (p.role === 'teacher' || p.role === 'admin'); };
const rows = (s, table) => table === 'site_config' ? [s.cfg] : s[table];
// the class rules of supabase/schema.sql (class_role, teaches)
const crole = (s, c, u) => { const m = s.class_members.find(x => x.class_id === c && x.user_id === u); return m ? m.role : null; };
const teaches = (s, u) => { const p = me(s); return !!p && s.class_members.some(t => t.user_id === p.id && t.role === 'teacher' && crole(s, t.class_id, u)); };
const code = s => { s.n += 1; return ('K' + (100000 + s.n * 7919)).slice(0, 6).replace(/[01IO]/g, 'Z') + ''; };
function query(table) {
  const q = { filters: [], op: 'select', patch: null, one: null };
  const run = () => store(s => {
    s.calls.push(table + ':' + q.op);
    if (s.noClasses && /^class/.test(table)) return { data: null, error: { message: 'relation does not exist' } };   // before supabase/schema.sql is run again
    let list = rows(s, table).filter(r => q.filters.every(([k, v, op]) => op === 'in' ? v.map(String).includes(String(r[k])) : String(r[k]) === String(v)));
    const p = me(s);
    if (table === 'profiles' && q.op === 'select') list = list.filter(r => p && (r.id === p.id || staff(s) || teaches(s, r.id)));
    if (table === 'progress' && q.op === 'select') list = list.filter(r => p && (r.user_id === p.id || staff(s) || teaches(s, r.user_id)));
    if (table === 'classes' && q.op === 'select') list = list.filter(r => p && (crole(s, r.id, p.id) || p.role === 'admin'));
    if (table === 'class_members' && q.op === 'select') list = list.filter(r => p && (r.user_id === p.id || crole(s, r.class_id, p.id) === 'teacher' || p.role === 'admin'));
    if (table === 'class_secrets' && q.op === 'select') list = list.filter(r => p && crole(s, r.class_id, p.id) === 'teacher');
    // homework (supabase/schema.sql): a class's teachers see all of it, its students only what is posted; answers: one's own or the class teacher's
    const hwc = h => (s.homeworks.find(x => x.id === h) || {}).class_id;
    if (table === 'homeworks' && q.op === 'select') list = list.filter(r => p && (crole(s, r.class_id, p.id) === 'teacher' || (crole(s, r.class_id, p.id) === 'student' && r.status === 'posted')));
    if (table === 'hw_keys' && q.op === 'select') list = list.filter(r => p && crole(s, hwc(r.homework_id), p.id) === 'teacher');   // the answer key: teachers only
    if (table === 'hw_submissions' && q.op === 'select') list = list.filter(r => p && (r.student === p.id || crole(s, hwc(r.homework_id), p.id) === 'teacher'));
    if (q.op === 'insert' || (q.op === 'upsert' && table !== 'progress')) {
      if (!p) return { data: null, error: { message: 'rls' } };
      const rowsIn = (Array.isArray(q.patch) ? q.patch : [q.patch]).map(x => JSON.parse(JSON.stringify(x))), out = [];
      for (const r of rowsIn) {
        if (table === 'homeworks' && crole(s, r.class_id, p.id) !== 'teacher') return { data: null, error: { message: 'rls homeworks' } };
        if (table === 'hw_keys' && crole(s, hwc(r.homework_id), p.id) !== 'teacher') return { data: null, error: { message: 'rls hw_keys' } };
        if (table === 'hw_submissions') { const tch = crole(s, hwc(r.homework_id), p.id) === 'teacher';
          if (!tch && r.student !== p.id) return { data: null, error: { message: 'rls hw_submissions' } };
          const ex = s.hw_submissions.find(x => x.homework_id === r.homework_id && x.student === r.student);
          if (!tch) { delete r.grade; delete r.teacher_note; if (r.status === 'submitted' && (!ex || ex.status !== 'submitted')) r.submitted_at = new Date().toISOString(); }
          if (ex) { Object.assign(ex, r); out.push(ex); } else { const n = Object.assign({ answers: [], files: [], status: 'draft', grade: null, teacher_note: '', submitted_at: null }, r); s.hw_submissions.push(n); out.push(n); }
          continue; }
        const key = { homeworks: 'id', push_subs: 'endpoint', hw_keys: 'homework_id' }[table], ex = key && s[table].find(x => x[key] === r[key]);
        if (ex) { Object.assign(ex, r); out.push(ex); } else { if (table === 'homeworks') r.created_at = new Date().toISOString(); s[table].push(r); out.push(r); }
      }
      if (table === 'homeworks') out.forEach(r => notify('homeworks', r));
      list = out;
    }
    if (q.op === 'delete') { const gone = new Set(list.filter(r => table !== 'homeworks' || (p && crole(s, r.class_id, p.id) === 'teacher')));
      s[table] = s[table].filter(r => !gone.has(r)); if (table === 'homeworks') s.hw_submissions = s.hw_submissions.filter(x => s.homeworks.some(h => h.id === x.homework_id)); list = [...gone]; }
    if (table === 'hw_submissions' && q.op === 'update') list = list.filter(r => p && (r.student === p.id || crole(s, hwc(r.homework_id), p.id) === 'teacher'));
    if (q.op === 'update') {
      if (table === 'site_config' && !staff(s)) list = [];
      if (table === 'classes') { list = list.filter(r => p && crole(s, r.id, p.id) === 'teacher'); list.forEach(r => notify('classes', Object.assign({}, r, q.patch))); }
      if (table === 'profiles') { list = list.filter(r => p && (r.id === p.id || p.role === 'admin'));
        if ('role' in q.patch && list.some(r => r.id === p.id)) return { data: null, error: { message: 'you cannot change your own role' } }; }
      list.forEach(r => Object.assign(r, q.patch));
      if (table === 'site_config') notify('site_config', s.cfg);
    }
    if (q.op === 'upsert' && table === 'progress') { if (!p) return { data: null, error: { message: 'rls' } };
      const ex = s.progress.find(r => r.user_id === q.patch.user_id); if (ex) Object.assign(ex, q.patch); else s.progress.push(q.patch); list = [q.patch]; }
    const data = JSON.parse(JSON.stringify(list));
    if (q.one === 'single') return data.length === 1 ? { data: data[0], error: null } : { data: null, error: { message: 'not one row' } };
    if (q.one === 'maybe') return { data: data[0] || null, error: null };
    return { data, error: null };
  });
  const b = {
    select() { return b; }, eq(k, v) { q.filters.push([k, v]); return b; }, in(k, v) { q.filters.push([k, v, 'in']); return b; }, order() { return b; },
    insert(p) { q.op = 'insert'; q.patch = p; return b; }, delete() { q.op = 'delete'; return b; },
    update(p) { q.op = 'update'; q.patch = p; return b; }, upsert(p) { q.op = 'upsert'; q.patch = p; return b; },
    single() { q.one = 'single'; return b; }, maybeSingle() { q.one = 'maybe'; return b; },
    then(res, rej) { return Promise.resolve().then(run).then(res, rej); } };
  return b;
}
// returning from Google is a full page load, even when only the #fragment differs
const back = url => setTimeout(() => { history.replaceState(null, '', url); location.reload(); }, 0);
export function createClient() {
  const listeners = [];
  return {
    from: query,
    rpc: async (n, a) => store(s => { s.calls.push('rpc:' + n); const p = me(s);
      const err = m => ({ data: null, error: { message: m } }), ok = d => ({ data: d == null ? null : JSON.parse(JSON.stringify(d)), error: null });
      if (n === 'choose_kind') { if (!p) return err('not signed in'); if (p.kind !== '') return err('already chosen');
        p.kind = a.k; if (a.k === 'teacher' && p.role === 'student') p.role = 'teacher'; return ok(p.role); }
      if (n === 'touch_last_seen') { if (p) p.last_seen = new Date().toISOString(); return ok(null); }
      if (!p || p.role === 'blocked') return err('not allowed');
      if (n === 'create_class') { const nm = String(a.p_name || '').trim().slice(0, 60); if (!nm) return err('a class needs a name');
        if (s.classes.filter(c => c.owner === p.id).length >= 5) return err('too many new classes today');
        const c = { id: 'c' + (s.classes.length + 1), name: nm, owner: p.id, code: code(s), open: [...s.cfg.open], taught: [] };
        s.classes.push(c); s.class_secrets.push({ class_id: c.id, teacher_code: code(s) }); s.class_members.push({ class_id: c.id, user_id: p.id, role: 'teacher', joined_at: new Date().toISOString() });
        p.active_class = c.id; return ok(c); }
      if (n === 'join_class') { const k = String(a.p_code || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
        let c = s.classes.find(x => x.code === k), rl = 'student';
        if (!c) { const t = s.class_secrets.find(x => x.teacher_code === k); c = t && s.classes.find(x => x.id === t.class_id); rl = 'teacher'; }
        if (!c) return err('no class with this code');
        if (c.frozen) return err('this class is frozen');
        const m = s.class_members.find(x => x.class_id === c.id && x.user_id === p.id);
        if (m) { if (rl === 'teacher') m.role = 'teacher'; } else s.class_members.push({ class_id: c.id, user_id: p.id, role: rl, joined_at: new Date().toISOString() });
        p.active_class = c.id; return ok(c); }
      if (n === 'set_active_class') { if (a.c && !crole(s, a.c, p.id)) return err('not in this class'); p.active_class = a.c || null; return ok(null); }
      if (n === 'leave_class') { s.class_members = s.class_members.filter(x => !(x.class_id === a.c && x.user_id === p.id)); if (p.active_class === a.c) p.active_class = null;
        const c = s.classes.find(x => x.id === a.c);
        if (c && c.owner === p.id) { const nx = s.class_members.find(x => x.class_id === c.id && x.role === 'teacher'); if (nx) c.owner = nx.user_id; else s.classes = s.classes.filter(x => x !== c); }
        return ok(null); }
      if (n === 'new_codes') { if (crole(s, a.c, p.id) !== 'teacher') return err('only a teacher of this class');
        s.classes.find(x => x.id === a.c).code = code(s); s.class_secrets.find(x => x.class_id === a.c).teacher_code = code(s); return ok(null); }
      if (n === 'delete_class') { const c = s.classes.find(x => x.id === a.c); if (!c || c.owner !== p.id) return err('only the creator can delete the class');
        s.classes = s.classes.filter(x => x !== c); s.class_members = s.class_members.filter(x => x.class_id !== c.id); s.class_secrets = s.class_secrets.filter(x => x.class_id !== c.id);
        s.profiles.forEach(x => { if (x.active_class === c.id) x.active_class = null; }); return ok(null); }
      if (n === 'set_member_role') { if (crole(s, a.c, p.id) !== 'teacher') return err('only a teacher of this class');
        if (!['teacher', 'student'].includes(a.r)) return err('unknown role'); if (a.u === p.id) return err('you cannot change your own role');
        if (s.classes.find(x => x.id === a.c).owner === a.u) return err('the creator stays a teacher');
        const m = s.class_members.find(x => x.class_id === a.c && x.user_id === a.u); if (!m) return err('not a member of this class'); m.role = a.r; return ok(null); }
      if (n === 'transfer_class') { const c = s.classes.find(x => x.id === a.c); if (!c || c.owner !== p.id) return err('only the creator can hand over the class');
        const m = s.class_members.find(x => x.class_id === a.c && x.user_id === a.u); if (!m) return err('not a member of this class'); m.role = 'teacher'; c.owner = a.u; return ok(null); }
      if (n === 'remove_member') { if (crole(s, a.c, p.id) !== 'teacher') return err('only a teacher of this class');
        if (s.classes.find(x => x.id === a.c).owner === a.u) return err('the owner cannot be removed');
        s.class_members = s.class_members.filter(x => !(x.class_id === a.c && x.user_id === a.u)); const q2 = s.profiles.find(x => x.id === a.u); if (q2 && q2.active_class === a.c) q2.active_class = null; return ok(null); }
      if (n === 'set_my_name') { const l = String(a.p_last || '').trim(), f = String(a.p_first || '').trim(); if (!l || !f) return err('surname and name are both needed');
        Object.assign(p, { last_name: l, first_name: f, full_name: l + ' ' + f, name_ok: true }); return ok(null); }
      if (n === 'admin_delete_user') { if (p.role !== 'admin') return err('only an admin'); if (a.u === p.id) return err('you cannot delete your own account');
        s.users = s.users.filter(x => x.id !== a.u); s.profiles = s.profiles.filter(x => x.id !== a.u); s.progress = s.progress.filter(x => x.user_id !== a.u); s.class_members = s.class_members.filter(x => x.user_id !== a.u); return ok(null); }
      if (n === 'class_role') return ok(crole(s, a.c, p.id));
      return err('unknown function ' + n); }),
    // storage: the paths are recorded (the files themselves only for this page, for download); a signed URL is a data: URL.
    // functions: recorded (hw-push); none is deployed
    storage: { from: () => ({ upload: async (path, f) => { store(s => s.files.push(path)); (window.__mockFiles = window.__mockFiles || {})[path] = f; return { data: { path }, error: null }; },
      download: async path => { const f = (window.__mockFiles || {})[path]; return f ? { data: f, error: null } : { data: null, error: { message: 'not found' } }; },
      createSignedUrl: async path => ({ data: { signedUrl: 'data:text/plain,' + encodeURIComponent(path) }, error: null }) }) },
    functions: { invoke: async (name, { body }) => { store(s => s.calls.push('fn:' + name + ':' + JSON.stringify(body || {})));
      return { data: null, error: { message: 'Function not found (404)' } }; } },
    channel: () => { let tb = ''; const c = { on(_e, f, cb) { tb = f.table; chans.push([tb, cb]); return c; }, subscribe() { return c; } }; return c; },
    auth: {
      getSession: async () => ({ data: { session: load().session } }),
      onAuthStateChange: cb => { listeners.push(cb); return { data: { subscription: { unsubscribe() {} } } }; },
      // Stand-in for the Google round trip: the account to "choose" is localStorage '__mockGoogle'
      // ({email, name} or {error}). Like the real thing, a first sign-in creates the profile from the
      // Google name (supabase/schema.sql, handle_new_user), then the browser returns to redirectTo.
      signInWithOAuth: async ({ provider, options }) => {
        const g = JSON.parse(localStorage.getItem('__mockGoogle') || 'null') || { email: 'ali@gmail.com', name: 'Ali Valiyev' };
        const to = (options && options.redirectTo) || location.href.split('#')[0];
        if (g.error) { back(to + '?error=access_denied&error_description=' + encodeURIComponent(g.error)); return { data: { provider }, error: null }; }
        store(s => {
          s.calls.push('oauth:' + provider + ':' + JSON.stringify((options && options.queryParams) || {}));
          let u = s.users.find(x => x.email === g.email);
          if (!u) { u = { id: 'u' + (s.users.length + 1), email: g.email }; s.users.push(u);
            s.profiles.push({ id: u.id, email: g.email, full_name: g.name || '', student_group: '', role: 'student', kind: '', created_at: new Date().toISOString(), last_seen: null }); }
          s.session = { user: { id: u.id, email: g.email } }; });
        back(to + '#access_token=mock&token_type=bearer');
        return { data: { provider, url: 'https://accounts.google.com/mock' }, error: null }; },
      // the board code is the account's password (login.html): updateUser sets it for the signed-in account, signInWithPassword checks it;
      // localStorage '__mockNoEmail' stands for a project where the Email provider is still off
      signInWithPassword: async ({ email, password }) => store(s => { s.calls.push('pw:' + email);
        if (localStorage.getItem('__mockNoEmail')) return { data: { user: null, session: null }, error: { message: 'Email logins are disabled', status: 400 } };
        const u = s.users.find(x => x.email === email);
        if (!u || !s.pw || s.pw[u.id] !== password) return { data: { user: null, session: null }, error: { message: 'Invalid login credentials', status: 400 } };
        s.session = { user: { id: u.id, email } }; return { data: { user: s.session.user, session: s.session }, error: null }; }),
      updateUser: async ({ password }) => store(s => { if (!s.session) return { data: { user: null }, error: { message: 'Auth session missing!' } };
        s.pw = s.pw || {}; s.pw[s.session.user.id] = password; s.calls.push('setpw'); return { data: { user: s.session.user }, error: null }; }),
      signOut: async o => { store(s => { s.session = null; s.calls.push('signout:' + ((o && o.scope) || 'global')); }); return { error: null }; } } };
}
