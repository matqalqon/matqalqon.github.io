# Accounts on the website: Google sign-in (faked), profile, require-login gate, progress sync, admin panel, live locks.
# Serves dist/ over http, swaps config.js for test values and @supabase/supabase-js for tests/supabase_mock.js.
import asyncio, os, sys, threading, functools, http.server
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); from helpers import ROOT, route as cdn
from playwright.async_api import async_playwright
PORT = 8765; BASE = f'http://127.0.0.1:{PORT}/'
MOCK = open(os.path.join(ROOT, 'tests', 'supabase_mock.js')).read()
CONF = "window.MQ_CONFIG={supabaseUrl:'https://test.supabase.co',supabaseAnonKey:'anon-test'};"

def serve():
    class Quiet(http.server.SimpleHTTPRequestHandler):
        def log_message(self, *a): pass
    h = functools.partial(Quiet, directory=os.path.join(ROOT, 'dist'))
    srv = http.server.ThreadingHTTPServer(('127.0.0.1', PORT), h); threading.Thread(target=srv.serve_forever, daemon=True).start(); return srv

async def route(r):
    u = r.request.url
    if '@supabase/supabase-js' in u: await r.fulfill(body=MOCK, content_type='application/javascript')
    elif (u.startswith(BASE) or u.startswith('file://')) and u.split('?')[0].endswith('/config.js'): await r.fulfill(body=CONF, content_type='application/javascript')
    elif u.startswith(BASE): await r.continue_()
    else: await cdn(r)

fails = []
def check(name, ok, extra=''):
    print(('PASS ' if ok else 'FAIL ') + name + (f'  [{extra}]' if extra else ''))
    if not ok: fails.append(name)

async def main():
    srv = serve()
    async with async_playwright() as p:
        b = await p.chromium.launch(args=['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
        ctx = await b.new_context(viewport={'width': 1280, 'height': 820}); errs = []
        await ctx.route('**/*', route)
        pg = await ctx.new_page(); pg.on('pageerror', lambda e: errs.append(str(e)))
        mock = lambda: pg.evaluate("JSON.parse(localStorage.getItem('__mock')||'null')")

        # 1. guest on the app: chip says sign in, locks come from Supabase (3 open)
        await pg.goto(BASE + 'index.html#1.1'); await pg.evaluate("localStorage.setItem('matqalqon-lang','en')"); await pg.reload(); await pg.wait_for_timeout(1800)
        check('guest sees the welcome screen', await pg.is_visible('#acctWel') and 'Sign in / sign up with Google' in await pg.inner_text('#acctWel'))
        check('welcome: Google button goes to sign-in', await pg.get_attribute('#welG', 'href') == 'login.html?go=google&next=home')
        await pg.screenshot(path=ROOT + '/.shots/welcome.png')
        await pg.click('#welS'); await pg.wait_for_timeout(200)
        check('welcome: continue without an account', await pg.locator('#acctWel').count() == 0)
        await pg.reload(); await pg.wait_for_timeout(1500)
        check('welcome: asked once per session', await pg.locator('#acctWel').count() == 0)
        await pg.click('#setB'); await pg.wait_for_timeout(200)
        check('settings: guest is offered sign-in', 'not signed in' in await pg.inner_text('#setAcc') and await pg.locator('#setAcc a[href="login.html?go=google&next=home"]').count() == 1)
        await pg.click('#setX')
        check('guest chip', 'Sign in' in await pg.inner_text('#acctB'), await pg.inner_text('#acctB'))
        check('locks from Supabase', await pg.locator('.ti.locked').count() == 29, str(await pg.locator('.ti.locked').count()))
        await pg.click('#keyB'); await pg.wait_for_timeout(500)
        check('key button sends guest to sign in', 'login.html?next=teacher' in pg.url, pg.url)

        # 2. sign in with Google (faked) -> back on login.html, profile from the Google name
        await pg.goto(BASE + 'login.html'); await pg.wait_for_timeout(500)
        check('only Google sign-in offered', await pg.locator('input[type=password]').count() == 0 and 'Continue with Google' in await pg.inner_text('#go'))
        await pg.screenshot(path=ROOT + '/.shots/login-google.png')
        await pg.click('#go'); await pg.wait_for_timeout(1200)
        check('back from Google, URL cleaned', pg.url == BASE + 'login.html', pg.url)
        txt = await pg.inner_text('#card'); check('profile after Google sign-in', 'Ali Valiyev' in txt and 'ali@gmail.com' in txt and 'Student' in txt, txt[:80])
        check('asks for the group', 'add your group' in txt)
        check('no admin link for a student', await pg.locator('a[href="admin.html"]').count() == 0)
        await pg.fill('#nm', 'A'); await pg.click('#sv'); await pg.wait_for_timeout(200)
        check('short name rejected', 'full name' in await pg.inner_text('#msg'))
        await pg.fill('#nm', 'Ali  Valiyev'); await pg.fill('#gr', 'KI-21'); await pg.click('#sv'); await pg.wait_for_timeout(400)
        pf = (await mock())['profiles'][0]; check('name and group saved', pf['full_name'] == 'Ali Valiyev' and pf['student_group'] == 'KI-21', str(pf))
        check('group hint gone', 'add your group' not in await pg.inner_text('#card'))
        await pg.screenshot(path=ROOT + '/.shots/login-profile.png')

        # 3. app as a student: name chip, progress saved to the account
        await pg.goto(BASE + 'index.html#2.1'); await pg.wait_for_timeout(2500)
        check('student chip', 'Ali' in await pg.inner_text('#acctB'))
        check('signed-in student sees no welcome screen', await pg.locator('#acctWel').count() == 0)
        await pg.click('#setB'); await pg.wait_for_timeout(200)
        st = await pg.inner_text('#setAcc'); check('settings: account shows name, email, role', 'Ali Valiyev' in st and 'ali@gmail.com' in st and 'Student' in st, st[:80])
        check('settings: profile link and sign-out', await pg.locator('#setAcc a[href="login.html"]').count() == 1 and await pg.locator('#setOut').count() == 1)
        await pg.click('#setX')
        m = await mock(); pr = m['progress']
        check('progress upserted', len(pr) == 1 and '2.1' in (pr[0]['data'].get('seen') or {}), str(pr)[:120])
        check('last_seen touched', any(c == 'rpc:touch_last_seen' for c in m['calls']))
        await pg.click('#keyB'); await pg.wait_for_timeout(400)
        check('student cannot use teacher mode', not await pg.evaluate("document.body.classList.contains('teacher')"), await pg.inner_text('#toast'))

        # 4. admin page refuses a student
        await pg.goto(BASE + 'admin.html'); await pg.wait_for_timeout(700)
        check('admin page refuses student', 'teacher and admins only' in await pg.inner_text('#main'))

        # 5. sign out; a refused Google sign-in shows the reason; ?next=admin survives the round trip
        await pg.goto(BASE + 'login.html'); await pg.wait_for_timeout(500); await pg.click('#so'); await pg.wait_for_timeout(300)
        check('signed out clears local progress', await pg.evaluate("localStorage.getItem('matqalqon-v1')") is None)
        await pg.evaluate("localStorage.setItem('__mockGoogle', JSON.stringify({error:'Access denied by the user'}))")
        await pg.click('#go'); await pg.wait_for_timeout(1200)
        check('Google error shown', 'Access denied' in await pg.inner_text('#msg') and 'error' not in pg.url, pg.url)
        await pg.evaluate("(()=>{localStorage.removeItem('__mockGoogle'); const s=JSON.parse(localStorage.getItem('__mock')); s.profiles[0].role='admin'; localStorage.setItem('__mock', JSON.stringify(s));})()")
        await pg.goto(BASE + 'login.html?next=admin'); await pg.wait_for_timeout(500)
        await pg.click('#go'); await pg.wait_for_timeout(1500)
        check('same Google account, same profile', len((await mock())['profiles']) == 1)
        check('?next=admin returns to the admin panel', pg.url.startswith(BASE + 'admin.html'), pg.url)
        await pg.goto(BASE + 'login.html'); await pg.wait_for_timeout(500)
        check('admin sees admin link', await pg.locator('a[href="admin.html"]').count() == 1)

        # 6. admin panel: users, role change, topic toggle, require login
        await pg.evaluate("(()=>{const s=JSON.parse(localStorage.getItem('__mock')); s.users.push({id:'u2',email:'bob@example.com'}); s.profiles.push({id:'u2',email:'bob@example.com',full_name:'Bob <b>Bold</b>',student_group:'KI-22',role:'student',created_at:new Date().toISOString(),last_seen:null}); s.progress.push({user_id:'u2',data:{seen:{'1.1':1,'2.1':1},done:{'x':1},xp:30}}); localStorage.setItem('__mock', JSON.stringify(s));})()")
        await pg.goto(BASE + 'admin.html'); await pg.wait_for_timeout(800)
        body = await pg.inner_text('#main')
        check('admin lists users', 'Bob <b>Bold</b>' in body and 'ali@gmail.com' in body, body[:120])
        check('names are escaped', await pg.evaluate("[...document.querySelectorAll('#main td b b')].length") == 0)
        await pg.screenshot(path=ROOT + '/.shots/admin-students.png', full_page=True)
        await pg.select_option('select.rs[data-id="u2"]', 'teacher'); await pg.wait_for_timeout(300)
        check('role changed', (await mock())['profiles'][1]['role'] == 'teacher')
        await pg.fill('#q', 'ki-22'); await pg.wait_for_timeout(200)
        check('search filters', await pg.locator('#pane tbody tr').count() == 1)
        await pg.click('.tabs button[data-t="topics"]'); await pg.wait_for_timeout(200)
        await pg.click('.tp[data-id="4.1"]'); await pg.wait_for_timeout(300)
        check('topic opened from admin', '4.1' in (await mock())['cfg']['open'])
        await pg.click('#nx'); await pg.wait_for_timeout(300)
        check('open next topic', '2.3' in (await mock())['cfg']['open'], str((await mock())['cfg']['open']))
        await pg.screenshot(path=ROOT + '/.shots/admin-topics.png', full_page=True)
        await pg.click('.tabs button[data-t="settings"]'); await pg.wait_for_timeout(200); await pg.click('#rl'); await pg.wait_for_timeout(300)
        check('require login saved', (await mock())['cfg']['require_login'] is True)

        # 7. app as admin: teacher mode by role, saving locks goes to Supabase
        await pg.goto(BASE + 'index.html#1.1'); await pg.wait_for_timeout(2200)
        check('admin chip shows admin link', 'Admin' in await pg.inner_text('#acctB'))
        await pg.click('#keyB'); await pg.wait_for_timeout(400)
        check('teacher mode on for admin', await pg.evaluate("document.body.classList.contains('teacher')"))
        await pg.click('.lk[data-id="2.2"]')
        await pg.wait_for_timeout(400)
        check('lock saved to Supabase', '2.2' not in (await mock())['cfg']['open'], str((await mock())['cfg']['open']))

        # 8. signed out with require_login: gate; live unlock reaches an open page
        await pg.goto(BASE + 'login.html'); await pg.wait_for_timeout(400); await pg.click('#so'); await pg.wait_for_timeout(300)
        await pg.goto(BASE + 'index.html#1.1'); await pg.wait_for_timeout(1800)
        check('gate shown when sign-in required', await pg.locator('#acctGate').count() == 1)
        await pg.screenshot(path=ROOT + '/.shots/gate.png')
        await pg.evaluate("__mockPush({require_login:false, open:['1.1','2.1','2.2','2.3','2.4']})"); await pg.wait_for_timeout(300)
        check('live update removes gate and applies locks', await pg.locator('#acctGate').count() == 0 and await pg.locator('.ti.locked').count() == 27)
        # the welcome screen's Google button: straight on to Google, then back to the lesson (name and group are filled in)
        await pg.goto(BASE + 'login.html?go=google&next=home'); await pg.wait_for_timeout(2000)
        check('welcome sign-in returns to the app', pg.url.startswith(BASE + 'index.html'), pg.url)
        check('signed in after the welcome sign-in', 'Ali' in await pg.inner_text('#acctB'))
        # 9. the Android copy (file://): Google refuses sign-in in app WebViews, so the page links to the website
        await pg.goto('file://' + ROOT + '/dist/login.html'); await pg.wait_for_timeout(600)
        txt = await pg.inner_text('#card')
        check('app copy: no Google button, link to the website', await pg.locator('#go').count() == 0 and await pg.locator('a[href="https://matqalqon.github.io/login.html"]').count() == 1, txt[:80])
        # 10. privacy policy (Google needs its link): three languages, linked from the sign-in page
        await pg.goto(BASE + 'login.html'); await pg.wait_for_timeout(400)
        check('privacy link on sign-in page', await pg.locator('a[href="privacy.html"]').count() == 1)
        for lang, word in (('uz', 'Maxfiylik siyosati'), ('ru', 'Политика конфиденциальности'), ('en', 'Privacy policy')):
            await pg.evaluate(f"localStorage.setItem('matqalqon-lang','{lang}')"); await pg.goto(BASE + 'privacy.html'); await pg.wait_for_timeout(300)
            txt = await pg.inner_text('#doc'); check(f'privacy page in {lang}', word in txt and txt.count('\n') > 15 and 'undefined' not in txt, txt[:40])
        check('no page errors', not errs, str(errs[:3]))
        await b.close()
    srv.shutdown()
    print('done,', len(fails), 'failed')
    sys.exit(1 if fails else 0)
asyncio.run(main())
