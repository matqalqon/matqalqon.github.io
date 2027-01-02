# Accounts on the website: Google sign-in (faked), profile, require-login gate, progress sync, admin panel, live locks.
# Serves dist/ over http, swaps config.js for test values and @supabase/supabase-js for tests/supabase_mock.js.
import asyncio, json, os, sys, threading, functools, http.server, base64, io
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

def fixtures():   # the files the reader is tested on, made here (Word, PowerPoint, PDF, a photo of printed text)
    import docx, pptx, zipfile
    from reportlab.pdfgen import canvas
    from PIL import Image, ImageDraw, ImageFont
    out = {}
    d = docx.Document(); d.add_paragraph('1. Find $x^{2}$ at $x=3$'); d.add_paragraph('2. Solve $2x+1=5$'); b = io.BytesIO(); d.save(b); out['docx'] = b.getvalue()
    pr = pptx.Presentation()
    for t in ('First slide', 'Second slide'):
        sl = pr.slides.add_slide(pr.slide_layouts[5]); sl.shapes.title.text = t
    b = io.BytesIO(); pr.save(b); out['pptx'] = b.getvalue()
    b = io.BytesIO(); c = canvas.Canvas(b); c.drawString(72, 760, 'Derivative of a function'); c.drawString(72, 740, '1. Find the derivative of x^2'); c.save(); out['pdf'] = b.getvalue()
    im = Image.new('RGB', (900, 220), 'white'); dr = ImageDraw.Draw(im)
    try: f = ImageFont.truetype('DejaVuSans.ttf', 56)
    except Exception: f = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 56)
    dr.text((40, 70), 'Homework number 1', fill='black', font=f); b = io.BytesIO(); im.save(b, 'PNG'); out['png'] = b.getvalue()
    return out
FIX = fixtures()

fails = []
def check(name, ok, extra=''):
    print(('PASS ' if ok else 'FAIL ') + name + (f'  [{extra}]' if extra else ''))
    if not ok: fails.append(name)

# service_workers='block': the site's service worker (app/web/sw.js) fetches the CDN and same-origin files itself, past the
# test's routes, so once it controlled a page that page loaded the real supabase-js and the real config.js and showed no
# account chip (failed on slow runners, 2027-01-01). check_offline.py checks the service worker.
async def main():
    srv = serve()
    async with async_playwright() as p:
        b = await p.chromium.launch(args=['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
        ctx = await b.new_context(service_workers='block', viewport={'width': 1280, 'height': 820}); errs = []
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
        await pg.click('#meB'); await pg.click('#setB'); await pg.wait_for_timeout(200)
        check('settings: guest is offered sign-in', 'not signed in' in await pg.inner_text('#setAcc') and await pg.locator('#setAcc a[href="login.html?go=google&next=home"]').count() == 1)
        await pg.click('#setX')
        check('guest chip', 'Sign in' in await pg.inner_text('#acctB'), await pg.inner_text('#acctB'))
        check('locks from Supabase', await pg.locator('.ti.locked').count() == 29, str(await pg.locator('.ti.locked').count()))
        await pg.click('#meB'); await pg.click('#keyB'); await pg.wait_for_timeout(500)
        check('key button sends guest to sign in', 'login.html?next=teacher' in pg.url, pg.url)

        # 2. sign in with Google (faked) -> back on login.html, profile from the Google name
        await pg.goto(BASE + 'login.html'); await pg.wait_for_timeout(500)
        check('Google sign-in first (the board code form only on request)', await pg.locator('#bem').count() == 0 and 'Continue with Google' in await pg.inner_text('#go'))
        await pg.screenshot(path=ROOT + '/.shots/login-google.png')
        await pg.click('#go'); await pg.wait_for_timeout(1200)
        check('back from Google, URL cleaned', pg.url == BASE + 'login.html', pg.url)
        txt = await pg.inner_text('#card')
        check('first sign-in asks once: student or teacher', 'Who are you?' in txt and await pg.locator('#kS').count() == 1 and await pg.locator('#kT').count() == 1 and await pg.locator('#pf').count() == 0, txt[:120])
        await pg.screenshot(path=ROOT + '/.shots/login-kind.png')
        await pg.click('#kS'); await pg.wait_for_timeout(500)
        check('student chosen: saved, the profile follows', (await mock())['profiles'][0]['kind'] == 'student' and await pg.locator('#pf').count() == 1)
        txt = await pg.inner_text('#card'); check('profile after Google sign-in', 'Ali Valiyev' in txt and 'ali@gmail.com' in txt and 'Student' in txt, txt[:80])
        check('asks for the group', 'add your group' in txt)
        m0 = json.loads(await pg.evaluate("localStorage.getItem('__mock')"))
        check('first sign-in: Google lets you pick the account', any(c.startswith('oauth:google') and 'select_account' in c for c in m0['calls']), str(m0['calls'][-3:]))
        check('this browser remembers the Google account', await pg.evaluate("localStorage.getItem('matqalqon-gacct')") == 'ali@gmail.com')
        check('no admin link for a student', await pg.locator('a[href="admin.html"]').count() == 0)
        await pg.fill('#nm', 'A'); await pg.click('#sv'); await pg.wait_for_timeout(200)
        check('short name rejected', 'full name' in await pg.inner_text('#msg'))
        await pg.fill('#nm', 'Ali  Valiyev'); await pg.fill('#gr', 'KI-21'); await pg.click('#sv'); await pg.wait_for_timeout(400)
        pf = (await mock())['profiles'][0]; check('name and group saved', pf['full_name'] == 'Ali Valiyev' and pf['student_group'] == 'KI-21', str(pf))
        check('group hint gone', 'add your group' not in await pg.inner_text('#card'))
        await pg.screenshot(path=ROOT + '/.shots/login-profile.png')

        # 3. app as a student: name chip, progress saved to the account
        await pg.goto(BASE + 'index.html#2.1')
        for _ in range(2):   # a slow CI runner needed more than a fixed 2.5 s (2026-12-29); once (2027-01-01) the chip never came: load again
            try: await pg.wait_for_selector('#acctB:has-text("Ali")', timeout=30000); break
            except Exception: await pg.reload()
        await pg.wait_for_timeout(500)
        chip = await pg.inner_text('#acctB', timeout=5000) if await pg.locator('#acctB').count() else ''
        check('student chip', 'Ali' in chip, chip or await pg.evaluate("JSON.stringify({ url: location.href, body: document.body.className, ready: document.readyState, cfg: typeof window.MQCFG })"))
        if not chip: raise SystemExit('check_accounts: the app page never showed the account chip')
        check('account menu: the name is the only button, the menu is closed', await pg.inner_text('#meL') == 'Ali' and not await pg.is_visible('#meM') and not await pg.is_visible('#setB') and not await pg.is_visible('#keyB'))
        await pg.click('#meB'); await pg.wait_for_timeout(150)
        check('account menu: profile, panel, teacher and settings inside', await pg.is_visible('#meM') and await pg.is_visible('#acctB a[href="login.html"]') and await pg.is_visible('#acctB a[href="admin.html"]') and await pg.is_visible('#keyB') and await pg.is_visible('#setB') and 'ali@gmail.com' in await pg.inner_text('#meM'))
        await pg.screenshot(path=ROOT + '/.shots/account-menu.png')
        await pg.click('#tTitle'); await pg.wait_for_timeout(100)
        check('account menu: a click outside closes it', not await pg.is_visible('#meM'))
        check('signed-in student sees no welcome screen', await pg.locator('#acctWel').count() == 0)
        await pg.click('#meB'); await pg.click('#setB'); await pg.wait_for_timeout(200)
        st = await pg.inner_text('#setAcc'); check('settings: account shows name, email, role', 'Ali Valiyev' in st and 'ali@gmail.com' in st and 'Student' in st, st[:80])
        check('settings: profile link and sign-out', await pg.locator('#setAcc a[href="login.html"]').count() == 1 and await pg.locator('#setOut').count() == 1)
        await pg.click('#setX')
        m = await mock(); pr = m['progress']
        check('progress upserted', len(pr) == 1 and '2.1' in (pr[0]['data'].get('seen') or {}), str(pr)[:120])
        check('last_seen touched', any(c == 'rpc:touch_last_seen' for c in m['calls']))
        await pg.click('#meB'); await pg.click('#keyB'); await pg.wait_for_timeout(400)
        check('student cannot use teacher mode', not await pg.evaluate("document.body.classList.contains('teacher')"), await pg.inner_text('#toast'))

        # 4. admin page refuses a student
        await pg.goto(BASE + 'admin.html'); await pg.wait_for_timeout(700)
        txt = await pg.inner_text('#main')
        check('a student gets their own panel', 'My progress' in txt and 'My classes' in txt and 'Topics explored' in txt and await pg.locator('.tabs').count() == 0, txt[:80])
        check('own panel: no other accounts, no role changes', 'bob' not in txt.lower() and await pg.locator('select.rs').count() == 0)
        await pg.screenshot(path=ROOT + '/.shots/panel-student.png', full_page=True)

        # 5. sign out; a refused Google sign-in shows the reason; ?next=admin survives the round trip
        await pg.goto(BASE + 'login.html'); await pg.wait_for_timeout(500); await pg.click('#so'); await pg.wait_for_timeout(300)
        check('signed out clears local progress', await pg.evaluate("localStorage.getItem('matqalqon-v1')") is None)
        await pg.goto(BASE + 'login.html'); await pg.wait_for_timeout(800)
        check('after a sign-out by hand: no automatic sign-in, one button for the remembered account', 'login.html' in pg.url and await pg.locator('#so').count() == 0 and 'ali@gmail.com' in await pg.inner_text('#go') and await pg.locator('#other').count() == 1, await pg.inner_text('#card'))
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
        await pg.evaluate("(()=>{const s=JSON.parse(localStorage.getItem('__mock')); s.noClasses=true; localStorage.setItem('__mock', JSON.stringify(s));})()"); await pg.reload(); await pg.wait_for_timeout(800)
        await pg.click('.tabs button[data-t="classes"]'); await pg.wait_for_timeout(200)
        check('admin: without the class schema, the Classes tab says to run it', 'schema.sql' in await pg.inner_text('#pane') and await pg.locator('#cNB').count() == 0)
        await pg.evaluate("(()=>{const s=JSON.parse(localStorage.getItem('__mock')); delete s.noClasses; localStorage.setItem('__mock', JSON.stringify(s));})()"); await pg.reload(); await pg.wait_for_timeout(800)
        await pg.click('.tabs button[data-t="classes"]'); await pg.wait_for_timeout(200)
        check('admin: the Classes tab offers to create a class', await pg.is_visible('#cNB') and await pg.is_visible('#cJB'))
        await pg.click('.tabs button[data-t="students"]'); await pg.wait_for_timeout(200); body = await pg.inner_text('#main')
        check('admin: students, teachers and admins counted apart', all(w in body for w in ('Students', 'Teachers', 'Admins', 'Classes')), body[:200])
        check('names are escaped', await pg.evaluate("[...document.querySelectorAll('#main td b b')].length") == 0)
        await pg.screenshot(path=ROOT + '/.shots/admin-students.png', full_page=True)
        await pg.select_option('select.rs[data-id="u2"]', 'teacher'); await pg.wait_for_timeout(300)
        check('role changed', (await mock())['profiles'][1]['role'] == 'teacher')
        await pg.fill('#q', 'ki-22'); await pg.wait_for_timeout(200)
        check('search filters', await pg.locator('#pane tbody tr').count() == 1)
        await pg.click('.tabs button[data-t="topics"]'); await pg.wait_for_timeout(200)
        check('topics: folded under Mathematics until pressed', await pg.is_visible('#subj') and 'Mathematics' in await pg.inner_text('#subj') and not await pg.is_visible('.tp[data-id="4.1"]'))
        await pg.click('#subj'); await pg.wait_for_timeout(150)
        check('topics: pressing Mathematics shows them', await pg.is_visible('.tp[data-id="4.1"]'))
        await pg.screenshot(path=ROOT + '/.shots/admin-topics-open.png')
        await pg.click('.tp[data-id="4.1"]'); await pg.wait_for_timeout(300)
        check('topic opened from admin', '4.1' in (await mock())['cfg']['open'])
        await pg.click('#nx'); await pg.wait_for_timeout(300)
        check('open next topic', '2.3' in (await mock())['cfg']['open'], str((await mock())['cfg']['open']))
        await pg.screenshot(path=ROOT + '/.shots/admin-topics.png', full_page=True)
        await pg.click('.tabs button[data-t="settings"]'); await pg.wait_for_timeout(200); await pg.click('#rl'); await pg.wait_for_timeout(300)
        check('require login saved', (await mock())['cfg']['require_login'] is True)

        # 7. app as admin: teacher mode by role, saving locks goes to Supabase
        await pg.goto(BASE + 'index.html#1.1'); await pg.wait_for_timeout(2200)
        check('admin chip shows the panel link', 'Panel' in await pg.inner_text('#acctB') and await pg.locator('#acctB a[href="admin.html"]').count() == 1)
        check('teacher mode on by itself for an admin (teacher review 2026-12-22)', await pg.evaluate("document.body.classList.contains('teacher')"))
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
        # 8b. the session is gone (another day, cleared cookies) but this browser knows the account: it signs back in by itself, without the chooser
        await pg.evaluate("(()=>{const s=JSON.parse(localStorage.getItem('__mock')); s.session=null; s.calls=[]; localStorage.setItem('__mock', JSON.stringify(s)); sessionStorage.removeItem('matqalqon-auto');})()")
        await pg.goto(BASE + 'index.html'); await pg.wait_for_timeout(3500)
        m1 = json.loads(await pg.evaluate("localStorage.getItem('__mock')"))
        check('remembered account signs back in by itself', pg.url.startswith(BASE + 'index.html') and 'Ali' in await pg.inner_text('#acctB'), pg.url)
        check('the automatic sign-in names the account to Google (no chooser)', any('login_hint' in c and 'ali@gmail.com' in c and 'select_account' not in c for c in m1['calls']), str(m1['calls']))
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

        # 11. classes: anyone signed in creates a class and teaches it; students join with its code or link
        ctx2 = await b.new_context(service_workers='block', viewport={'width': 1280, 'height': 820}); errs2 = []
        await ctx2.route('**/*', route)
        q = await ctx2.new_page(); q.on('pageerror', lambda e: errs2.append(str(e)))
        st = lambda: q.evaluate("JSON.parse(localStorage.getItem('__mock')||'null')")
        who = lambda u: q.evaluate("u => { const s = JSON.parse(localStorage.getItem('__mock')); s.session = u ? { user: { id: u, email: s.users.find(x => x.id === u).email } } : null; localStorage.setItem('__mock', JSON.stringify(s)); }", u)
        await q.goto(BASE + 'index.html#1.1')
        await q.evaluate("""(()=>{ localStorage.setItem('matqalqon-lang','en'); sessionStorage.setItem('matqalqon-welcome','1'); const t = new Date().toISOString();
          localStorage.setItem('__mock', JSON.stringify({ users: [{id:'u1',email:'tom@gmail.com'},{id:'u2',email:'sara@gmail.com'}],
            profiles: [{id:'u1',email:'tom@gmail.com',full_name:'Tom Teacher',student_group:'',role:'student',created_at:t,last_seen:null},
                       {id:'u2',email:'sara@gmail.com',full_name:'Sara <i>S</i>',student_group:'KI-21',role:'student',created_at:t,last_seen:null}],
            progress: [{user_id:'u2',data:{seen:{'1.1':1},done:{},xp:12}}], cfg: {id:1,open:['1.1','2.1','2.2'],require_login:false},
            session: {user:{id:'u1',email:'tom@gmail.com'}}, calls: [] })); })()""")
        await q.reload(); await q.wait_for_timeout(1800)
        await q.click('#meB'); await q.click('#keyB'); await q.wait_for_timeout(400)
        check('class: teacher button opens settings for a non-teacher', not await q.is_hidden('#setP') and 'Create a class' in await q.inner_text('#setAcc'), await q.inner_text('#toast'))
        await q.fill('#clsN', 'Group 101'); await q.click('#clsNB'); await q.wait_for_timeout(600)
        m = await st(); code = m['classes'][0]['code'] if m['classes'] else ''
        check('class: created, creator is its teacher', len(m['classes']) == 1 and m['class_members'][0]['role'] == 'teacher' and m['profiles'][0]['active_class'] == 'c1', str(m['classes']))
        check('class: code shown in settings', code and await q.inner_text('#clsCode') == code)
        await q.screenshot(path=ROOT + '/.shots/class-settings.png')
        await q.click('#setX'); await q.wait_for_timeout(100)
        check('class: chip links to the class page', await q.locator('#acctB a[href="admin.html?class=c1"]').count() == 1)
        await q.click('#meB'); await q.click('#keyB'); await q.wait_for_timeout(400)
        check('class: teacher mode for the class teacher', await q.evaluate("document.body.classList.contains('teacher')"))
        await q.click('.lk[data-id="4.1"]'); await q.wait_for_timeout(400)
        m = await st(); check('class: lock goes to the class, not the site', '4.1' in m['classes'][0]['open'] and '4.1' not in m['cfg']['open'], str(m['classes'][0]['open']))
        # the shared link carries no code: the student opens it, signs in, then types the code the teacher says
        check('class: settings offer the link and the class tools (new codes, rename, delete), no teacher code inside', await q.locator('#clsT').count() == 0 and await q.locator('#clsNew').count() == 1 and await q.locator('#clsRen').count() == 1 and await q.locator('#clsDel').count() == 1)
        await who(None); await q.evaluate("localStorage.removeItem('matqalqon-gacct')")   # a student on a new device: nothing remembered
        await q.goto('about:blank'); await q.goto(BASE + 'index.html#join'); await q.wait_for_timeout(1500)
        check('class: signed-out link opens the join box with a sign-in button', await q.is_visible('#joinD') and await q.locator('#joinD a[href*="next=join"]').count() == 1 and '#join' not in q.url, q.url)
        await who('u2'); await q.goto('about:blank'); await q.goto(BASE + 'index.html#join'); await q.wait_for_timeout(1800)
        check('class: signed in, the link asks for the code', await q.is_visible('#joinC') and not any(x['user_id'] == 'u2' for x in (await st())['class_members']))
        check('class: the join box asks surname and name once, filled from the Google name', await q.is_visible('#joinL') and await q.input_value('#joinL') == '<i>S</i>' and await q.input_value('#joinF') == 'Sara')
        await q.fill('#joinC', 'WRONG1'); await q.click('#joinB'); await q.wait_for_timeout(500)
        check('class: a wrong code is refused', await q.is_visible('#joinD') and not any(x['user_id'] == 'u2' for x in (await st())['class_members']))
        await q.fill('#joinC', code.lower()); await q.click('#joinB'); await q.wait_for_timeout(1200)
        m = await st(); mem = [x for x in m['class_members'] if x['user_id'] == 'u2']
        check('class: joined with the typed code', len(mem) == 1 and mem[0]['role'] == 'student' and m['profiles'][1]['active_class'] == 'c1' and not await q.is_visible('#joinD'), str(mem))
        await q.click('.brand>svg'); await q.wait_for_timeout(300)
        check('home: the class tile names the class', 'Group 101' in await q.inner_text('#homeK') and 'Panel' in await q.inner_text('#homeP2'), await q.inner_text('#homeK'))
        await q.screenshot(path=ROOT + '/.shots/home-student.png')
        # a reload draws the same tiles at once (owner, 2026-12-31: the green tile was wide, then shrank once the account had loaded)
        await q.goto(BASE + 'index.html#home'); ws = []
        for _ in range(30):
            ws.append(await q.evaluate("(()=>{const e=document.getElementById('homeC'); return e && e.offsetParent ? e.offsetWidth : null})()")); await q.wait_for_timeout(60)
        seen = [w for w in ws if w]
        check('home: a reload does not change the tile sizes', len(seen) > 5 and len(set(seen)) == 1 and q.url.endswith('#home'), str(ws))
        await q.click('#homeX')
        check('class: student sees the class locks', await q.locator('.ti.locked').count() == 28, str(await q.locator('.ti.locked').count()))
        await q.click('#meB'); await q.click('#keyB'); await q.wait_for_timeout(400)
        check('class: student cannot use teacher mode', not await q.evaluate("document.body.classList.contains('teacher')"))
        check('class: student sees no code and no class page', await q.locator('#clsCode').count() == 0 and await q.locator('#acctB a[href^="admin.html?class"]').count() == 0 and await q.locator('#acctB a[href="admin.html"]').count() == 1)
        await q.click('#setX')
        await q.evaluate("__mockPushClass('c1', {open:['1.1','2.1','2.2','4.1','4.2']})"); await q.wait_for_timeout(300)
        check('class: the teacher\'s change reaches the student live', await q.locator('.ti.locked').count() == 27)
        await q.evaluate("__mockSetClass('c1', {open:['1.1','2.1','2.2','4.1','4.2','5.1']})"); await q.wait_for_timeout(9000)
        check('class: a change whose live message was lost shows within 10 s (MAT-3)', await q.locator('.ti.locked').count() == 26, str(await q.locator('.ti.locked').count()))
        await q.evaluate("__mockPushClass('c1', {open:['1.1','2.1','2.2','4.1','4.2']})"); await q.wait_for_timeout(300)
        await q.goto(BASE + 'admin.html?class=c1'); await q.wait_for_timeout(700)
        check('class page refuses a student', 'teachers of this class' in await q.inner_text('#main'))
        # the class page: the teacher sees only the class, opens topics for it, removes a student
        await who('u1'); await q.goto(BASE + 'admin.html?class=c1'); await q.wait_for_timeout(900)
        body = await q.inner_text('#main')
        check('class page lists its members', '<i>S</i> Sara' in body and 'Tom Teacher' in body and await q.locator('.tabs button').count() == 3, body[:120])   # students, topics, homework
        check('class page: no site role changes', await q.locator('select.rs').count() == 0)
        await q.goto(BASE + 'admin.html'); await q.wait_for_timeout(900)
        txt = await q.inner_text('#main')
        check("teacher's own panel lists the class with its code and a link", 'Group 101' in txt and 'teacher' in txt and await q.locator('a[href="admin.html?class=c1"]').count() == 1, txt[:160])
        await q.fill('#cN', 'Group 102'); await q.click('#cNB'); await q.wait_for_timeout(600)
        m = await st(); check('panel: a class created from the panel', len(m['classes']) == 2 and 'Group 102' in await q.inner_text('#main'))
        await q.screenshot(path=ROOT + '/.shots/panel-teacher.png', full_page=True)
        await q.goto(BASE + 'admin.html?class=c1'); await q.wait_for_timeout(900)
        await q.screenshot(path=ROOT + '/.shots/class-admin.png', full_page=True)
        card = await q.inner_text('.kc'); btns = [await q.locator(x).count() for x in ('#kRen', '#kFrz', '#kLink', '#kNew', '#kT', '#kDel')]
        check('class card: name, code, status and the actions', 'Group 101' in card and code in card and btns == [1] * 6, card[:160] + str(btns))
        q.once('dialog', lambda d: asyncio.ensure_future(d.accept('Group 101 A')))
        await q.click('#kRen'); await q.wait_for_timeout(600)
        check('class card: renamed', (await st())['classes'][0]['name'] == 'Group 101 A' and 'Group 101 A' in await q.inner_text('.kc'))
        q.once('dialog', lambda d: asyncio.ensure_future(d.accept()))
        await q.click('#kFrz'); await q.wait_for_timeout(600)
        check('class card: frozen', (await st())['classes'][0].get('frozen') is True and '❄' in await q.inner_text('.kc'))
        await q.screenshot(path=ROOT + '/.shots/class-card.png', full_page=True)
        await q.click('#kFrz'); await q.wait_for_timeout(600)
        check('class card: unfrozen', not (await st())['classes'][0].get('frozen'))
        await q.click('.tabs button[data-t="topics"]'); await q.wait_for_timeout(200); await q.click('#subj'); await q.wait_for_timeout(150); await q.click('.tp[data-id="5.1"]'); await q.wait_for_timeout(300)
        m = await st(); check('class page: topic opened for the class', '5.1' in m['classes'][0]['open'] and '5.1' not in m['cfg']['open'])
        await q.click('.tabs button[data-t="students"]'); await q.wait_for_timeout(200)
        # the teacher makes Sara a teacher of the class, then a student again; the creator's own role is a badge
        check('class page: the creator shows as a badge, others get a role menu', await q.locator('select.crs[data-id="u2"]').count() == 1 and await q.locator('select.crs[data-id="u1"]').count() == 0 and 'creator' in await q.inner_text('#main'))
        await q.select_option('select.crs[data-id="u2"]', 'teacher'); await q.wait_for_timeout(500)
        m = await st(); check('class page: a student made a teacher', [x['role'] for x in m['class_members'] if x['user_id'] == 'u2' and x['class_id'] == 'c1'] == ['teacher'])
        await q.screenshot(path=ROOT + '/.shots/class-roles.png', full_page=True)
        await q.select_option('select.crs[data-id="u2"]', 'student'); await q.wait_for_timeout(500)
        m = await st(); check('class page: and back to student', [x['role'] for x in m['class_members'] if x['user_id'] == 'u2' and x['class_id'] == 'c1'] == ['student'])
        q.once('dialog', lambda d: asyncio.ensure_future(d.accept()))
        await q.click('button.rm[data-id="u2"]'); await q.wait_for_timeout(400)
        m = await st(); check('class page: student removed', not any(x['user_id'] == 'u2' for x in m['class_members']) and m['profiles'][1]['active_class'] is None)
        # the creator hands Group 102 over to Sara (a member): she becomes its creator and a teacher, Tom stays a teacher
        await q.evaluate("(() => { const s = JSON.parse(localStorage.getItem('__mock')); s.class_members.push({class_id:'c2', user_id:'u2', role:'student', joined_at:new Date().toISOString()}); localStorage.setItem('__mock', JSON.stringify(s)); })()")
        await q.goto(BASE + 'admin.html?class=c2'); await q.wait_for_timeout(900)
        q.once('dialog', lambda d: asyncio.ensure_future(d.accept()))
        await q.click('button.hand[data-id="u2"]'); await q.wait_for_timeout(900)
        m = await st(); c2 = [c for c in m['classes'] if c['id'] == 'c2'][0]
        check('class page: handed over to another member', c2['owner'] == 'u2' and sorted((x['user_id'], x['role']) for x in m['class_members'] if x['class_id'] == 'c2') == [('u1', 'teacher'), ('u2', 'teacher')], str(c2))
        check('class card: after handing over, Leave instead of Delete', await q.locator('#kDel').count() == 0 and await q.locator('#kLv').count() == 1)
        # the new creator deletes the class from its card
        await who('u2'); await q.goto(BASE + 'admin.html?class=c2'); await q.wait_for_timeout(900)
        q.once('dialog', lambda d: asyncio.ensure_future(d.accept()))
        await q.click('#kDel'); await q.wait_for_timeout(900)
        m = await st(); check('class card: the creator deletes the class', [c['id'] for c in m['classes']] == ['c1'] and not any(x['class_id'] == 'c2' for x in m['class_members']), str([c['id'] for c in m['classes']]))
        # no class: back to the site's own topics
        await who('u1'); await q.goto(BASE + 'index.html#1.1'); await q.wait_for_timeout(1800); await q.click('#meB'); await q.click('#setB'); await q.wait_for_timeout(200)
        await q.click('input[name=clsA][value=""]'); await q.wait_for_timeout(500)
        check('class: "no class" brings back the site topics', await q.locator('.ti.locked').count() == 29 and (await st())['profiles'][0]['active_class'] is None)
        for lang in ('uz', 'ru'):
            await q.evaluate(f"localStorage.setItem('matqalqon-lang','{lang}')"); await q.goto(BASE + 'index.html#1.1'); await q.reload(); await q.wait_for_timeout(1500); await q.click('#meB'); await q.click('#setB'); await q.wait_for_timeout(200)
            txt = await q.inner_text('#setAcc'); check(f'class section in {lang}', ('Sinflarim' if lang == 'uz' else 'Мои классы').lower() in txt.lower() and 'undefined' not in txt, txt[-80:])
        check('class: no page errors', not errs2, str(errs2[:3]))

        # 12. homework (teacher review 2026-12-22): the teacher gives it in the class panel (read on the device, or typed), posts it;
        #     the student sees it, answers (typed, or a file the reader writes out and the student checks), hands it in; the teacher grades
        await q.evaluate("localStorage.setItem('matqalqon-lang','en')")
        await q.evaluate("(()=>{ const s = JSON.parse(localStorage.getItem('__mock')); if (!s.class_members.some(x => x.class_id === 'c1' && x.user_id === 'u2')) s.class_members.push({class_id:'c1', user_id:'u2', role:'student', joined_at: new Date().toISOString()}); localStorage.setItem('__mock', JSON.stringify(s)); })()")   # Sara was removed above: back in the class
        await who('u1'); await q.goto(BASE + 'admin.html?class=c1'); await q.wait_for_timeout(900)
        await q.click('.tabs button[data-t="homework"]'); await q.wait_for_timeout(400)
        check('homework: the tab is there, empty at first', 'No homework yet' in await q.inner_text('#pane'))
        await q.click('#hwN'); await q.wait_for_timeout(200)
        await q.set_input_files('#hwF', files=[{'name': 'tasks.jpg', 'mimeType': 'image/jpeg', 'buffer': b'\xff\xd8\xff\xd9'}])
        await q.click('#hwR')
        try: await q.wait_for_function("document.getElementById('toast') && /No text was found/.test(document.getElementById('toast').innerText)", timeout=90000)
        except Exception: pass
        m = await st(); check('homework: a picture with no text read: the teacher is told to upload a clearer one or type', 'No text was found' in await q.inner_text('#toast') and any(f.startswith('c1/') and '/src/' in f for f in m['files']), str(m['files']))
        await q.set_input_files('#hwF', files=[{'name': 'tasks.docx', 'mimeType': 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'buffer': FIX['docx']}])
        await q.click('#hwR')
        try: await q.wait_for_selector('#hwY', timeout=60000)
        except Exception: pass
        check('homework: a Word file is read on the device into the tasks, and the teacher is asked to check', await q.locator('.tk textarea').count() == 2 and await q.is_visible('#hwY') and await q.locator('.tk .pv .katex').count() >= 2 and await q.locator('.tk textarea').nth(1).input_value() == 'Solve $2x+1=5$', str([await q.locator('.tk textarea').nth(k).input_value() for k in range(await q.locator('.tk textarea').count())]))
        await q.click('#hwNo'); await q.fill('#hwRem', 'In task 2 it is 7, not 5'); await q.locator('.tk textarea').nth(1).fill('Solve $2x+1=7$')
        await q.click('#hwAg'); await q.wait_for_timeout(600)
        m = await st(); check('homework: the remark is saved for the project, and no paid AI is called', any(f['note'] == 'In task 2 it is 7, not 5' for f in m['hw_feedback']) and not any(c.startswith('fn:hw-read') for c in m['calls']))
        await q.fill('#hwT', 'Homework 1'); await q.fill('#hwTp', '§ 1.1 Complex numbers'); await q.locator('.tk textarea').nth(1).fill('Solve $2x+1=7$')
        # the answer key (MAT-48 step 2): typed under a task, or read from a file by task number; kept where only teachers read it
        await q.set_input_files('#hwKF', files=[{'name': 'key.txt', 'mimeType': 'text/plain', 'buffer': '1) 9 | nine\n2) x = 3\n'.encode()}]); await q.wait_for_timeout(1500)
        check('homework: the answer key is read from a file into the tasks by number', await q.locator('.kyi').nth(0).input_value() == '9 | nine' and await q.locator('.kyi').nth(1).input_value() == 'x = 3',
              str([await q.locator('.kyi').nth(i).input_value() for i in range(await q.locator('.kyi').count())]))
        q.once('dialog', lambda d: asyncio.ensure_future(d.accept())); await q.click('#hwPo'); await q.wait_for_timeout(700)
        m = await st(); h = m['homeworks'][0] if m['homeworks'] else {}
        check('homework: the key is kept apart from the homework, which students read', m.get('hw_keys') and m['hw_keys'][0]['keys'] == [{'n': 1, 'key': '9 | nine'}, {'n': 2, 'key': 'x = 3'}] and 'nine' not in json.dumps(h), str(m.get('hw_keys'))[:200])
        check('homework: posted with its tasks, topic and deadline', h.get('status') == 'posted' and h.get('topic') == '§ 1.1 Complex numbers' and len(h.get('tasks', [])) == 2 and h['tasks'][1]['text'] == 'Solve $2x+1=7$' and h.get('due_at'), str(h)[:200])
        check('homework: the students are notified (push function called)', any(c.startswith('fn:hw-push') for c in m['calls']))
        await who('u2'); await q.goto(BASE + 'homework.html'); await q.wait_for_timeout(900)
        check('homework: the student sees it', 'Homework 1' in await q.inner_text('#main'))
        await q.click('.hwi'); await q.wait_for_timeout(300)
        check('homework: tasks shown as maths', await q.locator('.tk .tx .katex').count() >= 2)
        check('homework: the student never gets the answer key', 'nine' not in await q.content() and await q.evaluate("import('@supabase/supabase-js').then(m => m.createClient('u', 'k').from('hw_keys').select('*')).then(r => (r.data || []).length)") == 0)
        await q.set_input_files('#hwF', files=[{'name': 'mine.txt', 'mimeType': 'text/plain', 'buffer': '1) $9$\n2) $x=3$\n'.encode()}])
        await q.click('#hwR')
        try: await q.wait_for_selector('#hwOk', timeout=30000)
        except Exception: pass
        check('homework: the file is read into the answers by task number and the student is asked to check', await q.locator('.tk textarea').nth(1).input_value() == '$x=3$' and await q.is_visible('#hwOk'))
        await q.click('#hwOk'); await q.wait_for_timeout(500)
        m = await st(); sub = m['hw_submissions'][0] if m['hw_submissions'] else {}
        check('homework: handed in, no name asked', sub.get('status') == 'submitted' and sub.get('student') == 'u2' and sub.get('answers', [{}])[1].get('text') == '$x=3$', str(sub)[:200])
        # the reader on its own (app/web/reader.js): PDF text, PowerPoint slides and a photo of printed text, all on the device
        for nm, key, mime, want in (('lecture.pdf', 'pdf', 'application/pdf', 'Derivative of a function'), ('slides.pptx', 'pptx', 'application/vnd.openxmlformats-officedocument.presentationml.presentation', 'Second slide'),
                                    ('page.png', 'png', 'image/png', 'Homework')):
            got = await q.evaluate('''async ([b64, nm, mime]) => { const u = Uint8Array.from(atob(b64), c => c.charCodeAt(0));
              const r = await MQREAD.read([new File([u], nm, { type: mime })]); return r.text; }''', [base64.b64encode(FIX[key]).decode(), nm, mime])
            check(f'reader: {nm} is read on the device', want.lower() in (got or '').lower(), (got or '')[:120])
        check('reader: tasks are split at their numbers in three languages', await q.evaluate("JSON.stringify(MQREAD.items('1-masala. Hisoblang $2+2$\\nЗадача 2: найдите x\\nTask 3. Solve it').map(x => x.n))") == '[1,2,3]')
        await who('u1'); await q.goto(BASE + 'admin.html?class=c1'); await q.wait_for_timeout(900); await q.click('.tabs button[data-t="homework"]'); await q.wait_for_timeout(400)
        await q.click('.hwi'); await q.wait_for_timeout(500)
        check('homework: the teacher sees who handed in', 'Handed in: 1 / 1' in await q.inner_text('#pane'))
        pane = await q.inner_text('#pane')
        check('homework: the auto-check suggests a grade from the key', 'Auto-check: 5 / 5' in pane, pane[:300])
        await q.click('.op'); await q.wait_for_timeout(300)
        check('homework: each answer is marked right, with the key beside it', await q.locator('.ax .kv .pill.ok').count() == 2 and 'Key' in await q.inner_text('.ax'))
        await q.fill('.gi', ''); await q.click('.use'); check('homework: Use puts the suggested grade in, the teacher saves it', await q.locator('.gi').input_value() == '5')
        r = await q.evaluate("""[['B', 'b)'], ['Javob: C', 'B'], ['0,5', '1/2'], ['$\\\\frac{1}{2}$', '0.5'], ['x=3', '4'], ['1991-yil 31-avgust', '1991'],
          ["Mustaqillik 1991-yil 31-avgustda e'lon qilindi", "1991-yil 31-avgust mustaqillik e'lon qilindi"], ['Oshqozon ovqatni hazm qiladi', 'Yurak qonni haydaydi'], ['', 'B']].map(([a, k]) => MQCHECK.compare(a, k).v)""")
        check('homework: the checker: test letters, numbers as written, words in any order', r == ['ok', 'no', 'ok', 'ok', 'no', 'ok', 'ok', 'no', 'no'], str(r))
        # by meaning: a stand-in model (the real one is 120 MB): the same sense is close, numbers and letters are never judged by it
        r = await q.evaluate("""(async () => { MQCHECK.emb = async l => l.map(t => /heart|yurak/i.test(t) ? [1, 0] : [0, 1]);   // the heart answers alike, the rest apart
          const per = [{ a: 'The heart pumps blood', k: 'Yurak qonni haydaydi', r: MQCHECK.compare('The heart pumps blood', 'Yurak qonni haydaydi') }, { a: '4', k: '3', r: MQCHECK.compare('4', '3') }];
          await MQCHECK.byMeaning(per); return per.map(p => p.r.v + ':' + p.r.how); })()""")
        check('homework: an answer in other words or another language is marked partly for the teacher to read, never right; numbers are never judged by meaning', r == ['part:meaning', 'no:number'], str(r))
        await q.fill('.gi', '5'); await q.click('.gs'); await q.wait_for_timeout(500)
        m = await st(); check('homework: graded', m['hw_submissions'][0].get('grade') == 5)
        g = await q.evaluate("[MQHW.grade({due_at: new Date(Date.now()-864e5).toISOString()}, null), MQHW.grade({due_at: new Date(Date.now()+864e5).toISOString()}, null), MQHW.grade({due_at: new Date(Date.now()-864e5).toISOString()}, {grade: 4, status: 'submitted'})]")
        check('homework: a missed deadline is 0 until the teacher marks it', g[0] == {'g': 0, 'auto': True} and g[1] is None and g[2] == {'g': 4, 'auto': False}, str(g))
        await q.screenshot(path=ROOT + '/.shots/homework-teacher.png', full_page=True)
        check('homework: no page errors', not errs2, str(errs2[:3]))
        # 13. classroom boards (owner, 2026-12-23): a teacher makes a board code once (signed in with Google), then on any board signs in with
        #     email + code; the session lasts 85 minutes, warns at 10, 5 and 1 minutes left, then signs out by itself; "Sign out" ends it at once
        await pg.goto(BASE + 'login.html'); await pg.wait_for_timeout(500)
        if await pg.locator('#so').count(): await pg.click('#so'); await pg.wait_for_timeout(400)
        await pg.evaluate("localStorage.setItem('__mockGoogle', JSON.stringify({email: 'nodira@uni.uz', name: 'Nodira Karimova'}))")
        await pg.goto(BASE + 'login.html'); await pg.wait_for_timeout(400)
        await pg.click('#other' if await pg.locator('#other').count() else '#go'); await pg.wait_for_timeout(1300)
        await pg.click('#kT'); await pg.wait_for_timeout(600)
        me8 = [x for x in (await mock())['profiles'] if x['email'] == 'nodira@uni.uz'][0]
        check('teacher chosen: a teacher at once, no approval (owner, 2026-12-23)', me8['kind'] == 'teacher' and me8['role'] == 'teacher' and 'Teacher' in await pg.inner_text('#card'), str([me8['kind'], me8['role']]))
        await pg.evaluate("(()=>{const s=JSON.parse(localStorage.getItem('__mock')); s.profiles.find(x=>x.email==='nodira@uni.uz').role='student'; localStorage.setItem('__mock', JSON.stringify(s));})()")
        await pg.reload(); await pg.wait_for_timeout(900)
        check('the choice is made once (an account the admin turns back into a student is not asked again)', await pg.locator('#kT').count() == 0 and await pg.locator('#pf').count() == 1)
        await pg.evaluate("(()=>{const s=JSON.parse(localStorage.getItem('__mock')); s.profiles.find(x=>x.email==='nodira@uni.uz').role='teacher'; localStorage.setItem('__mock', JSON.stringify(s));})()")
        await pg.reload(); await pg.wait_for_timeout(900)
        check('board: the profile offers a board code', await pg.locator('#mkc').count() == 1 and 'Board code' in await pg.inner_text('#card'))
        await pg.click('#mkc'); await pg.wait_for_timeout(400)
        code = (await pg.inner_text('#cval')).strip()
        check('board: a code is made once and shown (XXXX-XXXX, no look-alikes)', len(code) == 9 and code[4] == '-' and not any(ch in code for ch in '01IO') and 'setpw' in (await mock())['calls'], code)
        await pg.screenshot(path=ROOT + '/.shots/board-code.png')
        await pg.click('#so')
        try: await pg.wait_for_selector('#so', state='detached', timeout=10000)   # the sign-out is async: open the home page only once it is done
        except Exception: pass
        for _ in range(40):   # a slow runner: the sign-out must have reached the (fake) server before the page opens again
            if not ((await mock()) or {}).get('session'): break
            await pg.wait_for_timeout(250)
        await pg.evaluate("sessionStorage.removeItem('matqalqon-welcome')")   # a new day on the board: the welcome card again
        await pg.goto(BASE + 'index.html#1.1')
        try: await pg.wait_for_selector('#welB', timeout=40000)   # the maths page is 1.3 MB: on a slow runner 1.5 s was not always enough
        except Exception: pass
        diag = await pg.evaluate("""(() => { const m = JSON.parse(localStorage.getItem('__mock') || 'null') || {};
          return JSON.stringify({ url: location.href, wel: !!document.getElementById('acctWel'), welSeen: sessionStorage.getItem('matqalqon-welcome'),
            session: !!m.session, requireLogin: m.site_config && m.site_config[0] && m.site_config[0].require_login, board: !!(window.MQBoard && MQBoard.active()),
            gate: !!document.getElementById('acctGate'), chip: (document.getElementById('acct') || {}).textContent }); })()""")
        if not await pg.locator('#welB').count(): await pg.screenshot(path=ROOT + '/.shots/board-welcome-missing.png')
        check('board: the welcome screen links to the board sign-in', await pg.get_attribute('#welB', 'href') == 'login.html?board=1' if await pg.locator('#welB').count() else False, diag)
        await pg.goto(BASE + 'login.html?board=1'); await pg.wait_for_timeout(500)
        check('board: email and code form, the code hidden as it is typed', await pg.locator('#bem').count() == 1 and await pg.locator('#bcd').count() == 1 and await pg.locator('#go').count() == 0)
        await pg.screenshot(path=ROOT + '/.shots/board-signin.png')
        await pg.fill('#bem', 'nodira@uni.uz'); await pg.fill('#bcd', 'WRONG-CODE'); await pg.click('#bgo'); await pg.wait_for_timeout(400)
        check('board: a wrong code is refused', 'wrong' in await pg.inner_text('#msg') and not (await mock())['session'])
        await pg.evaluate("localStorage.setItem('__mockNoEmail', '1')"); await pg.fill('#bcd', code); await pg.click('#bgo'); await pg.wait_for_timeout(400)
        check('board: before the owner switches it on, the page says so', 'not switched on' in await pg.inner_text('#msg'))
        await pg.evaluate("localStorage.removeItem('__mockNoEmail')")
        await pg.fill('#bem', ' Nodira@uni.uz '); await pg.fill('#bcd', code.lower().replace('-', ' ')); await pg.click('#bgo'); await pg.wait_for_timeout(2500)
        try: await pg.wait_for_selector('#mqbPill', state='visible', timeout=20000)   # the app page after sign-in, on a slow runner
        except Exception: pass
        m = await mock()
        check('board: email + code sign in (case and spaces forgiven) and open the app', pg.url.startswith(BASE + 'index.html') and m['session'] and m['session']['user']['email'] == 'nodira@uni.uz', pg.url)
        check('board: an 85-minute session with the time and Sign out', await pg.is_visible('#mqbPill') and '85 min' in await pg.inner_text('#mqbPill') and 'Sign out' in await pg.inner_text('#mqbPill'), await pg.inner_text('#mqbPill') if await pg.locator('#mqbPill').count() else '')
        check('board: the board never remembers the account', await pg.evaluate("localStorage.getItem('matqalqon-gacct')") is None)
        await pg.screenshot(path=ROOT + '/.shots/board-session.png')
        await pg.goto(BASE + 'history.html'); await pg.wait_for_timeout(1500)
        check('board: the session shows on the other pages too', await pg.is_visible('#mqbPill'))
        setb = lambda ms, warned='[]': pg.evaluate(f"localStorage.setItem('matqalqon-board', JSON.stringify({{until: Date.now() + {ms}, warned: {warned}}}))")
        await setb(9.5 * 60000); await pg.goto(BASE + 'index.html#1.1'); await pg.wait_for_timeout(1800)
        check('board: a popup 10 minutes before the end', await pg.is_visible('#mqbPop') and '10 minutes left' in await pg.inner_text('#mqbPop'), await pg.inner_text('#mqbPop') if await pg.locator('#mqbPop').count() else '')
        await pg.screenshot(path=ROOT + '/.shots/board-warn.png')
        await pg.click('#mqbPop button.pri'); await pg.wait_for_timeout(200)
        check('board: the popup closes, the session goes on', await pg.locator('#mqbPop').count() == 0 and await pg.is_visible('#mqbPill'))
        await setb(4.5 * 60000, '[10]'); await pg.wait_for_timeout(5600)
        check('board: a popup 5 minutes before the end (while the page is open)', await pg.is_visible('#mqbPop') and '5 minutes left' in await pg.inner_text('#mqbPop'))
        await pg.click('#mqbPop button.pri')
        await setb(50000, '[10, 5]'); await pg.reload(); await pg.wait_for_timeout(1800)
        check('board: a popup 1 minute before the end', await pg.is_visible('#mqbPop') and '1 minute left' in await pg.inner_text('#mqbPop'))
        await pg.click('#mqbPop button.pri')
        await setb(-1000, '[10, 5, 1]'); await pg.reload(); await pg.wait_for_timeout(1800)
        m = await mock()
        check('board: at the end it signs out by itself and says so', await pg.is_visible('#mqbPop') and 'session has ended' in await pg.inner_text('#mqbPop') and not m['session'] and await pg.evaluate("localStorage.getItem('matqalqon-board')") is None)
        check("board: only this board's session ends (not the teacher's phone)", m['calls'][-1] == 'signout:local' or 'signout:local' in m['calls'][-3:], str(m['calls'][-3:]))
        await pg.screenshot(path=ROOT + '/.shots/board-ended.png')
        await pg.goto(BASE + 'login.html?board=1'); await pg.wait_for_timeout(500)
        await pg.fill('#bem', 'nodira@uni.uz'); await pg.fill('#bcd', code); await pg.click('#bgo'); await pg.wait_for_timeout(2500)
        await pg.click('#mqbPill button'); await pg.wait_for_timeout(1500)
        check('board: "Sign out" ends the session at once', not (await mock())['session'] and await pg.locator('#mqbPill').count() == 0 and await pg.evaluate("localStorage.getItem('matqalqon-board')") is None)
        check('board: no page errors', not errs, str(errs[-3:]))

        # 9. on a phone (Jira MAT-1: "a student can sign up, log in and log out on a phone"): a new student signs up with Google,
        # is signed in on the app, signs out from the phone's own settings button, and signs in again
        ph = await b.new_context(service_workers='block', viewport={'width': 390, 'height': 844}, is_mobile=True, has_touch=True); errs3 = []
        await ph.route('**/*', route); q = await ph.new_page(); q.on('pageerror', lambda e: errs3.append(str(e)))
        qmock = lambda: q.evaluate("JSON.parse(localStorage.getItem('__mock')||'null')")
        await q.goto(BASE + 'index.html#home'); await q.evaluate("localStorage.setItem('matqalqon-lang','en')"); await q.reload(); await q.wait_for_timeout(1800)
        check('phone: the welcome screen offers Google sign-up', await q.is_visible('#welG'))
        await q.tap('#welG'); await q.wait_for_timeout(1500)
        if await q.locator('#go').count(): await q.tap('#go'); await q.wait_for_timeout(1500)
        if await q.locator('#kS').count(): await q.tap('#kS'); await q.wait_for_timeout(600)
        m = await qmock(); check('phone: signed up, a student profile made', bool(m and m['session']) and any(p.get('kind') == 'student' for p in m['profiles']), str((m or {}).get('profiles'))[:120])
        await q.goto(BASE + 'index.html#2.1'); await q.wait_for_timeout(2200)
        check('phone: signed in on the app (the welcome screen is gone)', await q.locator('#acctWel').count() == 0 and bool((await qmock())['session']))
        await q.tap('#setB2'); await q.wait_for_timeout(400)
        st = await q.inner_text('#setAcc'); check('phone: settings show the account and a sign-out button', 'Student' in st and await q.is_visible('#setOut'), st[:80])
        await q.tap('#setOut'); await q.wait_for_timeout(1800)
        check('phone: signed out', not (await qmock())['session'])
        await q.goto(BASE + 'login.html'); await q.wait_for_timeout(600); await q.tap('#go'); await q.wait_for_timeout(1500)
        check('phone: signed in again, same profile', bool((await qmock())['session']) and len([p for p in (await qmock())['profiles'] if p.get('kind') == 'student']) >= 1)
        check('phone: no page errors', not errs3, str(errs3[-3:]))
        await ph.close()

        await b.close()
    srv.shutdown()
    print('done,', len(fails), 'failed')
    sys.exit(1 if fails else 0)
asyncio.run(main())
