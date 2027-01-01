# The CI gate: one strict check of the built site. Exits 1 on any failure (the scripts in tests/tools/ only print).
# Covers: every scene loads and every drag handle moves its value (all topics unlocked for the test),
# typed values, typed readouts (1.1), mission panes and side toggles in uz/ru/en without undefined/NaN, 5 examples per topic,
# glossary popovers, teacher locks (mocked claude.ai db), and no JavaScript errors anywhere.
import asyncio, json, os, re, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); from helpers import ROOT, route
from playwright.async_api import async_playwright

URL = 'file://' + ROOT + '/dist/index.html'
ARGS = ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist']
BAD = re.compile(r'(?<!is )(?<!are )\bundefined\b|\bNaN\b|\[object Object\]')   # "f(a) is undefined" is maths, not a bug
fails = []
def check(name, ok, extra=''):
    if not ok: fails.append(name); print('FAIL', name, extra)
    return ok

async def page(b, init=None, hash_='#1.1'):   # a bare URL opens the home page; most checks start in the explorer
    pg = await b.new_page(viewport={'width': 1440, 'height': 860}); errs = []
    pg.on('pageerror', lambda e: errs.append(str(e)))
    if init: await pg.add_init_script(init)
    await pg.route('**/*', route)
    await pg.goto(URL + hash_); await pg.wait_for_timeout(1500)
    return pg, errs

async def scenes_and_handles(b):
    # matqalqon-locks holds section ids, so open them all by id once MQ3 is up
    pg, errs = await page(b, "localStorage.setItem('matqalqon-lang','uz');")
    check('app starts (window.MQ3)', await pg.evaluate('!!window.MQ3'), str(errs[:2]))
    ids = await pg.evaluate('MQ3.TOPICS.map(t => t.id)')
    check('32 topics', len(ids) == 32, str(len(ids)))
    await pg.close()   # reopen with every topic unlocked before the app starts
    pg, errs = await page(b, "localStorage.setItem('matqalqon-lang','uz'); localStorage.setItem('matqalqon-locks', JSON.stringify({open: %s}));" % json.dumps(ids))
    handles = 0
    for i, tid in enumerate(ids):
        e0 = len(errs)
        await pg.evaluate(f"MQ3.select({i}); document.querySelector('.pane.on[data-m=\"why\"] .x2')?.click()"); await pg.wait_for_timeout(250)   # the drawing alone, full width
        check(f'{tid} is unlocked for the test', not await pg.evaluate("document.body.classList.contains('tlocked')"))
        txt = await pg.inner_text('#reads') + ' ' + await pg.inner_text('#params')
        check(f'{tid} readouts shown', len(txt.strip()) > 0)
        check(f'{tid} readouts have no undefined/NaN', not BAD.search(txt), txt[:120])
        hs = await pg.evaluate('MQ3.stage.handlePts()')
        check(f'{tid} has drag handles', len(hs) > 0)
        for j in range(len(hs)):
            moved = inside = False
            for attempt in range(3):      # the camera may still be settling: re-read positions and retry
                await pg.evaluate(f"MQ3.select({i}); document.querySelector('.pane.on[data-m=\"why\"] .x2')?.click()"); await pg.wait_for_timeout(300 + 300 * attempt)
                h = (await pg.evaluate('MQ3.stage.handlePts()'))[j]
                if not h['inside']: break
                inside = True
                before = json.dumps(await pg.evaluate('MQ3.stage.params'))
                await pg.mouse.move(h['x'], h['y']); await pg.wait_for_timeout(50); await pg.mouse.down()
                for s_ in range(1, 6): await pg.mouse.move(h['x'] + s_ * 9, h['y'] - s_ * 7); await pg.wait_for_timeout(16)
                await pg.mouse.up()
                for _ in range(10):
                    await pg.wait_for_timeout(50)
                    if json.dumps(await pg.evaluate('MQ3.stage.params')) != before: moved = True; break
                if moved: break
            if inside:
                handles += 1
                check(f'{tid} handle {j + 1} changes a value when dragged', moved)
        check(f'{tid} no JavaScript errors', len(errs) == e0, str(errs[e0:e0 + 2]))
    print(f'scenes: {len(ids)} topics, {handles} handles dragged')
    # typed values (section 2.4, parameter d)
    await pg.evaluate(f"MQ3.select({ids.index('2.4')})"); await pg.wait_for_timeout(300)
    num = pg.locator('.prm[data-k="d"] .num')
    for typed, want in (('0,25', 0.25), ('1/3', 1 / 3), ('pi/10', 3.14159265 / 10)):
        await num.fill(typed); await num.press('Enter'); await pg.wait_for_timeout(150)
        got = await pg.evaluate('MQ3.stage.params.d')
        check(f'typed value {typed}', abs(got - want) < 1e-3, str(got))
    await num.fill('abc'); await num.press('Enter'); await pg.wait_for_timeout(150)
    check('typed nonsense is rejected', abs(await pg.evaluate('MQ3.stage.params.d') - 3.14159265 / 10) < 1e-3)
    # glossary popover
    await pg.evaluate(f"MQ3.select({ids.index('2.5')})"); await pg.wait_for_timeout(300)
    check('glossary ? buttons exist', await pg.locator('.qm').count() > 0)
    await pg.hover('#reads .qm >> nth=0'); await pg.wait_for_timeout(150)
    check('glossary popover has text', len((await pg.inner_text('#gpop')).strip()) > 10)
    check('no JavaScript errors (scenes)', not errs, str(errs[:3]))
    await pg.close()
    return ids

async def sheets(b, ids):
    for lang in ('uz', 'ru', 'en'):
        pg, errs = await page(b, "localStorage.setItem('matqalqon-lang','%s'); localStorage.setItem('matqalqon-locks', JSON.stringify({open: %s}));" % (lang, json.dumps(ids)))
        for i, tid in enumerate(ids):
            await pg.evaluate(f'MQ3.select({i})'); await pg.wait_for_timeout(60)
            check(f'{lang} {tid} opens with "why" alone', await pg.evaluate("[...document.querySelectorAll('.pane.on')].map(p => p.dataset.m).sort().join()") == 'why' and await pg.locator('.ms.on').count() == 1)
            for m in ('why', 'th', 'ex', 'pr'):
                if not await pg.locator(f'.ms.on[data-m="{m}"]').count(): await pg.click(f'.ms[data-m="{m}"] .ch')
                if m == 'ex':
                    want = await pg.evaluate(f'MQ3.TOPICS[{i}].ex.length')
                    check(f'{lang} {tid} shows all {want} worked examples (at least 5)', want >= 5 and await pg.locator('.pane[data-m="ex"] .exc').count() == want)
                    await pg.evaluate("document.querySelectorAll('.exc .al').forEach(b => b.click())")
                check(f'{lang} {tid} {m} mission is highlighted', await pg.locator(f'.ms.on[data-m="{m}"]').count() == 1)
                txt = await pg.inner_text(f'.pane[data-m="{m}"]')
                check(f'{lang} {tid} {m} pane has text', len(txt.strip()) > 40)
                check(f'{lang} {tid} {m} pane has no undefined/NaN', not BAD.search(txt), (BAD.search(txt) or [''])[0])
                await pg.click(f'.pane[data-m="{m}"] .x2')
        check(f'no JavaScript errors (sheets, {lang})', not errs, str(errs[:3]))
        await pg.close()
    print('mission panes: 32 topics x 4 missions x 3 languages')

async def lessons(b, ids):
    # topics with a full lesson (content/topics/sections.py): each subsection's theory, its scene step, the ‹ › buttons,
    # the taught marks and the practice sheet that uses only taught subsections
    for lang in ('uz', 'ru', 'en'):
        pg, errs = await page(b, "localStorage.setItem('matqalqon-lang','%s'); localStorage.setItem('matqalqon-locks', JSON.stringify({open: %s}));" % (lang, json.dumps(ids)))
        for i, tid in enumerate(ids):
            S = await pg.evaluate(f'MQ3.TOPICS[{i}].sec')
            if not S: continue
            await pg.evaluate(f'MQ3.select({i})'); await pg.wait_for_timeout(80)
            check(f'{lang} {tid} lesson adds up to 80 minutes', sum(x['min'] for x in S) == 80)
            await pg.click(f'.tplan li[data-s="{len(S) - 1}"]'); await pg.wait_for_timeout(120)
            TH = '.pane[data-m="th"] .pb'
            check(f'{lang} {tid} a subsection in the list opens its theory', (await pg.inner_text(TH + ' .sth')).startswith(S[-1]['n']))
            # a subsection moves the scene to its step, or (a lesson without steps, 2.1) shows its own sequence or function
            async def scene_at(x):
                if x['st']: return await pg.evaluate('MQ3.stage.params.st') in x['st']
                if x.get('p'): return await pg.evaluate('p => Object.keys(p).every(k => Math.abs(MQ3.stage.params[k] - p[k]) < 1e-9)', x['p'])
                return bool(x.get('f')) and await pg.evaluate('f => MQ3.sc.ftext === MQ3.prettyF(f)', x['f'])
            check(f'{lang} {tid} a subsection in the list moves the scene', await scene_at(S[-1]))
            for j in range(len(S) - 1, -1, -1):
                txt = await pg.text_content(TH)   # every page of the subsection (the theory is cut into pages)
                check(f'{lang} {tid} {S[j]["n"]} theory has text', len(txt) > 400 and (await pg.inner_text(TH + ' .sth')).startswith(S[j]['n']), str(len(txt)))
                check(f'{lang} {tid} {S[j]["n"]} theory has no undefined/NaN', not BAD.search(txt), (BAD.search(txt) or [''])[0])
                check(f'{lang} {tid} {S[j]["n"]} scene step', await scene_at(S[j]))
                wide = await pg.evaluate("[...document.querySelectorAll('.pane[data-m=th] .pb .tf')].filter(e => e.offsetParent && e.scrollWidth > e.clientWidth + 2).map(e => e.textContent.slice(0, 40))")
                check(f'{lang} {tid} {S[j]["n"]} formulas fit the pane (no cut-off on a projector)', not wide, str(wide[:2]))
                if j: await pg.evaluate("(() => { const q = s => document.querySelector('.pane[data-m=th] .pb ' + s), n = q('.sth').textContent; for (let k = 0; k < 60 && q('.sth').textContent === n && !q('.sp').disabled; k++) q('.sp').click(); })()"); await pg.wait_for_timeout(80)   # back through its pages to the previous subsection
            await pg.click(TH + ' .tgb'); await pg.wait_for_timeout(80)   # mark the first subsection as taught
            await pg.click('.ms[data-m="pr"] .ch'); await pg.wait_for_timeout(80)
            PR = '.pane[data-m="pr"] .pb'
            check(f'{lang} {tid} practice uses only taught subsections', await pg.locator(PR + ' .prc .on').count() == 1 and await pg.locator(PR + ' .qa').count() == len(S[0]['q']) + await pg.evaluate(f"MQ3.TOPICS[{i}].ex.filter(e => e.sec === '{S[0]['n']}').length"))
            check(f'{lang} {tid} the taught subsection is marked in the list', await pg.locator('.tplan li.tg').count() == 1)
            await pg.click('.pane[data-m="pr"] .x2'); await pg.click('.pane[data-m="th"] .x2')
        check(f'no JavaScript errors (lessons, {lang})', not errs, str(errs[:3]))
        await pg.close()
    print('lessons: every subsection in 3 languages')

async def panes(b):
    # missions are toggles; one fills the center, two sit side by side, a third closes the oldest, none leaves the drawing
    pg, errs = await page(b, "localStorage.setItem('matqalqon-lang','uz');", '#1.1')
    on = lambda: pg.evaluate("[...document.querySelectorAll('.pane.on')].sort((a, b) => a.getBoundingClientRect().left - b.getBoundingClientRect().left).map(p => p.dataset.m)")
    wid = lambda: pg.evaluate("[...document.querySelectorAll('.pane.on')].map(p => Math.round(p.getBoundingClientRect().width / document.getElementById('panes').getBoundingClientRect().width * 100))")
    check('panes: a topic opens with "why" alone, one mission highlighted', await on() == ['why'] and await wid() == [100] and await pg.locator('.ms.on').count() == 1, str(await on()))
    check('panes: 2D/3D is hidden while the drawing is closed', not await pg.is_visible('#viewB') and not await pg.is_visible('#params .prm.vw'))
    await pg.click('.ms[data-m="why"] .ch'); await pg.wait_for_timeout(150)
    check('panes: 2D/3D shows under the drawing, not in the right panel', await pg.is_visible('#viewB') and not await pg.is_visible('#params .prm.vw'))
    check('panes: without "why" the drawing fills the center', await on() == ['dz'] and await wid() == [100], str(await on()))
    await pg.click('.ms[data-m="th"] .ch'); await pg.wait_for_timeout(150)
    check('panes: theory + drawing side by side, theory on the left', await on() == ['th', 'dz'] and all(45 <= w <= 55 for w in await wid()), str(await on()) + str(await wid()))
    check('panes: chosen missions are highlighted', await pg.locator('.ms.on').count() == 2)
    await pg.click('.ms[data-m="th"] .ch'); await pg.wait_for_timeout(150)
    check('panes: pressing theory again leaves the whole drawing', await on() == ['dz'])
    await pg.click('.ms[data-m="th"] .ch'); await pg.click('.ms[data-m="dz"] .ch'); await pg.wait_for_timeout(150)
    check('panes: theory alone covers the center', await on() == ['th'] and await wid() == [100], str(await on()))
    await pg.click('.ms[data-m="ex"] .ch'); await pg.click('.ms[data-m="pr"] .ch'); await pg.wait_for_timeout(150)
    check('panes: at most two (a third closes the oldest)', await on() == ['ex', 'pr'], str(await on()))
    await pg.click('.pane[data-m="ex"] .x2'); await pg.click('.ms[data-m="pr"] .ch'); await pg.wait_for_timeout(150)
    check('panes: with every mission off the drawing comes back', await on() == ['dz'], str(await on()))
    cols = lambda: pg.evaluate("getComputedStyle(document.getElementById('app')).gridTemplateColumns.split(' ').length")
    await pg.click('#tgL'); await pg.wait_for_timeout(150)
    check('side toggle: the topic list hides', not await pg.is_visible('#left') and await cols() == 2)
    await pg.click('#tgR'); await pg.wait_for_timeout(150)
    check('side toggle: the missions panel hides', not await pg.is_visible('#right') and await cols() == 1)
    await pg.click('#tgL'); await pg.click('#tgR'); await pg.wait_for_timeout(150)
    check('side toggles: both panels come back', await pg.is_visible('#left') and await pg.is_visible('#right') and await cols() == 3)
    check('no JavaScript errors (panes)', not errs, str(errs[:3])); await pg.close()
    # phones: landscape is one screen with the panes beside the panel; portrait is a scrolling page whose first screen holds
    # the panes (the missions panel follows below, owner 2026-12-20)
    for name, vp in (('portrait', {'width': 390, 'height': 844}), ('landscape', {'width': 844, 'height': 390})):
        ctx = await b.new_context(viewport=vp, is_mobile=True, has_touch=True); pg = await ctx.new_page(); errs = []
        pg.on('pageerror', lambda e: errs.append(str(e))); await pg.route('**/*', route); await pg.goto(URL + '#1.1'); await pg.wait_for_timeout(1800)
        if name == 'landscape': check('phone landscape: the page fits the screen', await pg.evaluate('document.scrollingElement.scrollHeight <= innerHeight + 1'))
        else: check('phone portrait: the panes fill the first screen, the page scrolls on', await pg.evaluate("document.getElementById('center').getBoundingClientRect().bottom <= innerHeight && document.scrollingElement.scrollHeight > innerHeight"))
        box = lambda sel: pg.evaluate(f"(() => {{ const r = document.querySelector('{sel}').getBoundingClientRect(); return [r.left, r.top, r.width, r.height]; }})()")
        check(f'phone {name}: "why" alone on start', await pg.is_visible('.pane[data-m="why"]') and not await pg.is_visible('#dz'))
        await pg.click('.ms[data-m="dz"] .ch'); await pg.wait_for_timeout(300)
        await pg.click('.ms[data-m="why"] .ch'); await pg.wait_for_timeout(300)   # the drawing alone: no step text over it (it is in the theory pane)
        check(f'phone {name}: no step text over the drawing', await pg.locator('#note .nt').count() == 0)
        await pg.click('.ms[data-m="why"] .ch'); await pg.wait_for_timeout(300)
        w, d = await box('.pane[data-m="why"]'), await box('#dz')
        check(f'phone {name}: "why" and the drawing are both on screen', w[3] > 80 and d[3] > 80 and (d[1] >= w[1] + w[3] - 1 if name == 'portrait' else d[0] >= w[0] + w[2] - 1), f'{w} {d}')
        check(f'phone {name}: the five missions fit in one row', len(set(round(t[1]) for t in [await box(f'.ms[data-m="{m}"]') for m in ('why', 'th', 'dz', 'ex', 'pr')])) == 1)
        if name == 'portrait': check('phone portrait: the landscape offer shows', await pg.is_visible('#rot'))
        else: check('phone landscape: the panel sits beside the panes', (await box('#right'))[0] > d[0] + d[2] - 1)
        check(f'no JavaScript errors (phone {name})', not errs, str(errs[:3])); await ctx.close()

async def theory_pages(b):
    # the theory as slides (owner, 2026-12-21): on a laptop-sized screen a subsection's sheet is cut into pages that fit the
    # pane, "Davomi" shows the next page, the last page's "Keyingi" goes to the next subsection; arrows and PageDown do the same
    pg = await b.new_page(viewport={'width': 1280, 'height': 720}); errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
    await pg.add_init_script("localStorage.setItem('matqalqon-lang','uz');"); await pg.route('**/*', route)
    await pg.goto(URL + '#1.1'); await pg.wait_for_timeout(1500)
    await pg.click('#toTh'); await pg.wait_for_timeout(600)
    TB = '.pane[data-m="th"] .pb'
    n = (await pg.evaluate('MQ3.pg'))['n']
    check('pages: 1.1.1 theory is cut into pages on a 1280x720 screen', n > 1, str(n))
    fit, lone = [], []
    for i in range(n):
        st = await pg.evaluate(f"""(() => {{ const b = document.querySelector('{TB}'), v = [...b.children].filter(e => !e.matches('.sch,.sth,.snav') && getComputedStyle(e).display !== 'none');
            return [b.scrollHeight - b.clientHeight, v.length, v.length ? v[v.length - 1].matches('h4,h5,.wh') : false, MQ3.pg.i, b.querySelector('.sx').getAttribute('aria-label') + ' ' + b.querySelector('.sx').textContent]; }})()""")
        if st[0] > 4: fit.append((i, st[0]))
        if st[2] and st[1] > 1: lone.append(i)
        check(f'pages: page {i + 1} is shown', st[3] == i and st[1] >= 1, str(st))
        check(f'pages: page {i + 1} button', ('Davomi' in st[4]) == (i < n - 1) and st[4].endswith('›'), st[4])
        if i < n - 1: await pg.click(TB + ' .sx'); await pg.wait_for_timeout(120)
    check('pages: every page fits without scrolling', not fit, str(fit))
    check('pages: no heading is left alone at the bottom of a page', not lone, str(lone))
    await pg.click(TB + ' .sx'); await pg.wait_for_timeout(300)
    check('pages: "Keyingi" on the last page opens 1.1.2 at its first page', (await pg.inner_text(TB + ' .sth')).startswith('1.1.2') and (await pg.evaluate('MQ3.pg'))['i'] == 0)
    await pg.keyboard.press('PageDown'); await pg.wait_for_timeout(120)
    check('pages: PageDown (a presentation clicker) shows the next page', (await pg.evaluate('MQ3.pg'))['i'] == 1)
    await pg.keyboard.press('ArrowLeft'); await pg.keyboard.press('ArrowLeft'); await pg.wait_for_timeout(300)
    check('pages: back from the first page goes to the previous subsection, at its last page', (await pg.inner_text(TB + ' .sth')).startswith('1.1.1') and (await pg.evaluate('MQ3.pg'))['i'] == n - 1)
    nav = await pg.evaluate(f"""(() => {{ const q = s => document.querySelector('{TB} .snav ' + s), r = s => q(s).getBoundingClientRect();
        return [q('.sp').textContent.trim(), q('.sx').textContent.trim(), Math.abs(r('.tgb').top + r('.tgb').height / 2 - r('.pgc').top - r('.pgc').height / 2) < 4, Math.abs(r('.sp').right - r('.sn').left) < 30 && Math.abs(r('.sx').left - r('.sn').right) < 30]; }})()""")
    check('pages: the arrows have no words and hold the page counter between them, "taught" on the same row (owner, 2026-12-21)', nav == ['‹', '›', True, True], str(nav))
    small = (await pg.evaluate('MQ3.pg'))['n']; fz0 = await pg.evaluate(f"+getComputedStyle(document.querySelector('{TB}')).getPropertyValue('--fz') || 1")
    await pg.set_viewport_size({'width': 1920, 'height': 1080}); await pg.wait_for_timeout(600)
    fz1 = await pg.evaluate(f"+getComputedStyle(document.querySelector('{TB}')).getPropertyValue('--fz')"); big = (await pg.evaluate('MQ3.pg'))['n']
    check('pages: on a big screen the theory text grows and a page holds more (fewer pages)', fz1 > fz0 + 0.15 and big < small, str([fz0, fz1, small, big]))
    check('no JavaScript errors (theory pages)', not errs, str(errs[:3]))
    await pg.close()
    print('theory pages: slides, ‹ page › arrows, PageDown, text that grows with the screen')

async def taught_logic(b):
    # a subsection is marked taught only while its theory is on the screen (teacher review 2026-12-19, second round):
    # 2D/3D, sliders and the other missions mark nothing; 2 minutes of theory, or "Next" after 1 minute, mark it
    pg, errs = await page(b, "localStorage.setItem('matqalqon-lang','uz');", '#1.1')
    tg = lambda: pg.locator('.tplan li.tg').count()
    await pg.click('.ms[data-m="why"] .ch'); await pg.wait_for_timeout(150)   # drawing alone, no theory
    for _ in range(3):
        await pg.click('#viewB'); await pg.wait_for_timeout(100)
    await pg.evaluate('MQ3.taught.t = 119'); await pg.wait_for_timeout(2300)
    check('taught: 2D/3D and the drawing alone mark nothing', await tg() == 0 and await pg.evaluate('MQ3.taught.t') == 119, str(await pg.evaluate('MQ3.taught.t')))
    await pg.click('.ms[data-m="th"] .ch'); await pg.wait_for_timeout(1300)
    check('taught: the clock runs while the theory shows', await pg.evaluate('MQ3.taught.t') >= 120 and await tg() == 1)
    nextSec = lambda: pg.evaluate("""(() => { const q = s => document.querySelector('.pane[data-m=th] .pb ' + s), n = q('.sth').textContent; for (let k = 0; k < 60 && q('.sth').textContent === n; k++) q('.sx').click(); })()""")   # through the pages to the next subsection
    await nextSec(); await pg.wait_for_timeout(150)   # 1.1.2 right after opening: too soon
    await nextSec(); await pg.wait_for_timeout(150)
    check('taught: "Next" too soon marks nothing', await tg() == 1)
    await pg.evaluate('MQ3.taught.t = 61'); await nextSec(); await pg.wait_for_timeout(150)
    check('taught: "Next" after a minute marks the part', await tg() == 2, str(await tg()))
    await pg.click('#meB'); await pg.click('#setB'); await pg.wait_for_timeout(150)
    check('settings: the panel opens', await pg.is_visible('#setP .sc') and 'Sozlamalar' in await pg.inner_text('#setH'))
    pg.once('dialog', lambda d: asyncio.ensure_future(d.accept()))
    await pg.click('#setTg'); await pg.wait_for_timeout(200)
    check('settings: clearing the taught marks of the topic', await tg() == 0)
    await pg.click('#setBody .seg[data-g="lang"] button[data-v="en"]'); await pg.wait_for_timeout(300)
    check('settings: language switch', 'Settings' in await pg.inner_text('#setH') and 'Kompleks' not in await pg.inner_text('#tTitle'))
    await pg.click('#setBody .seg[data-g="txt"] button[data-v="l"]'); await pg.wait_for_timeout(100)
    check('settings: large text', await pg.evaluate("document.body.classList.contains('tx-l')"))
    await pg.click('#setBody input[data-p="L"]'); await pg.wait_for_timeout(150)
    check('settings: hide the topic list', not await pg.is_visible('#left'))
    await pg.click('#setBody input[data-p="L"]'); await pg.click('#setX'); await pg.wait_for_timeout(150)
    check('settings: closes, list back', not await pg.is_visible('#setP .sc') and await pg.is_visible('#left'))
    check('no JavaScript errors (taught, settings)', not errs, str(errs[:3])); await pg.close()

async def readouts(b):
    # 1.1: every readout can be typed. Typing back the value it shows keeps the drawing where it is; a new value moves it.
    for lang in ('uz', 'en'):
        pg, errs = await page(b, "localStorage.setItem('matqalqon-lang','%s');" % lang, '#1.1')
        P = "Object.fromEntries(['a','b','c','dd','t','n','bb','x'].map(k => [k, MQ3.stage.params[k]]))"
        for st in range(1, 9):
            await pg.evaluate("MQ3.setParam('st', %d)" % st)
            await pg.evaluate("new Promise(r => { let k = 0; const f = () => ++k > 4 ? r() : requestAnimationFrame(f); requestAnimationFrame(f); })")   # the scene updates on a frame, the readouts on the next
            await pg.wait_for_function("document.querySelectorAll('#reads .rd').length === MQ3.sc.read(MQ3.stage.params).length && MQ3.stage.params.st === %d" % st)
            n_rows, n_in = await pg.locator('#reads .rd').count(), await pg.locator('#reads .rv').count()
            check(f'{lang} 1.1 step {st}: every readout can be typed', n_in == n_rows - (1 if st == 8 else 0), f'{n_in}/{n_rows}')   # |bⁱˣ| = 1 is a constant
            for i in range(n_in):
                p0 = await pg.evaluate(P); inp = pg.locator('#reads .rv').nth(i); v = await inp.input_value()
                await inp.click(); await inp.fill(v); await inp.press('Enter'); await pg.wait_for_timeout(40)
                p1 = await pg.evaluate(P)
                check(f'{lang} 1.1 step {st} readout {i + 1} ({v}) typed back keeps the drawing', all(abs(p0[k] - p1[k]) < .05 for k in p0), f'{p0} -> {p1}')
        await pg.evaluate("MQ3.setParam('st', 2)"); await pg.wait_for_timeout(80)
        async def typ(i, v):
            inp = pg.locator('#reads .rv').nth(i); await inp.click(); await inp.fill(v); await inp.press('Enter'); await pg.wait_for_timeout(60)
            return await pg.evaluate("[MQ3.stage.params.a, MQ3.stage.params.b].map(x => Math.round(x * 1000) / 1000)")
        check(f'{lang} 1.1 typed z = 1 + i', await typ(0, '1 + i') == [1, 1])
        check(f'{lang} 1.1 typed |z| = 2 keeps the angle', await typ(3, '2') == [1.414, 1.414])
        check(f'{lang} 1.1 typed arg z = π/2 keeps the modulus', await typ(4, 'π/2') == [0, 2])
        check(f'{lang} 1.1 typed arg z = 60 (degrees)', await typ(4, '60') == [1, 1.732])
        check(f'{lang} 1.1 typed trigonometric form', await typ(5, '2(cos 30° + i sin 30°)') == [1.732, 1])
        check(f'{lang} 1.1 an unreadable value changes nothing', await typ(0, 'abc') == [1.732, 1])
        await pg.evaluate("MQ3.setParam('st', 3)"); await pg.wait_for_timeout(80)
        await typ(0, '1 + 2i'); await typ(4, '3 + 3i')   # z₁ + z₂ = 3 + 3i → z₂ = 2 + i
        check(f'{lang} 1.1 typed z₁ + z₂ moves z₂', await pg.evaluate("[MQ3.stage.params.c, MQ3.stage.params.dd]") == [2, 1])
        check(f'no JavaScript errors (readouts, {lang})', not errs, str(errs[:3])); await pg.close()
    print('readouts: 1.1, 8 steps, typed back and typed new values')

CLAUDE_DB = r"""(()=>{ window.__writes=[]; const subs={}, store={};
 const doc=p=>({ set: async d=>{ if(!%s && p.startsWith('config/')) throw {code:'permission-denied'}; store[p]=d; window.__writes.push(p); (subs[p]||[]).forEach(f=>f({exists:true,data:()=>d,metadata:{}})); },
   onSnapshot: f=>{ (subs[p]=subs[p]||[]).push(f); if(store[p]) f({exists:true,data:()=>store[p],metadata:{}}); return ()=>{}; }, get: async()=>({exists:!!store[p],data:()=>store[p],metadata:{}}) });
 window.__push=(open,taught)=>{ const d=taught?{open,taught}:{open}; store['config/locks']=d; (subs['config/locks']||[]).forEach(f=>f({exists:true,data:()=>d,metadata:{}})); };
 window.__store=store;
 window.claude={use:async n=>n==='db'?{doc}:(n==='user'?{id:async()=>'u1'}:null)}; })();"""

async def locks(b):
    pg, errs = await page(b, CLAUDE_DB % 'false', '#4.1')
    check('student: chapters IV-VII locked by default', await pg.locator('.ti.locked').count() == 16, str(await pg.locator('.ti.locked').count()))
    check('student: locked topic shows the lock card', await pg.evaluate("document.body.classList.contains('tlocked')"))
    await pg.click('#meB'); await pg.click('#keyB'); await pg.wait_for_timeout(300)
    check('student cannot turn on teacher mode', not await pg.evaluate("document.body.classList.contains('teacher')"))
    await pg.evaluate("__push(MQ3.TOPICS.map(t => t.id).slice(0, 17))"); await pg.wait_for_timeout(300)
    check('student receives a live unlock', not await pg.evaluate("document.body.classList.contains('tlocked')"))
    await pg.evaluate("__push(MQ3.TOPICS.map(t => t.id).slice(0, 17), ['1.1.3']); MQ3.select(0)"); await pg.wait_for_timeout(300)
    check('student receives the taught subsections', await pg.locator('.tplan li.tg').count() == 1 and '1.1.3' in await pg.inner_text('.tplan li.tg'))
    check('no JavaScript errors (student locks)', not errs, str(errs[:3])); await pg.close()
    pg, errs = await page(b, CLAUDE_DB % 'true', '#4.1')
    await pg.click('#meB'); await pg.click('#keyB'); await pg.wait_for_timeout(300)
    check('teacher mode turns on for the owner', await pg.evaluate("document.body.classList.contains('teacher')"))
    await pg.click('#nextB'); await pg.wait_for_timeout(300)
    check('"open next topic" saves the lock list', 'config/locks' in await pg.evaluate('__writes'))
    await pg.evaluate('MQ3.select(0)'); await pg.click('.tplan li[data-s="1"]'); await pg.wait_for_timeout(200); await pg.click('.pane[data-m="th"] .tgb'); await pg.wait_for_timeout(300)
    check('teacher: a taught mark is shared with students', '1.1.2' in (await pg.evaluate("(__store['config/locks'] || {}).taught || []")))
    check('no JavaScript errors (teacher locks)', not errs, str(errs[:3])); await pg.close()

async def composer(b):
    # the AI window: screenshots wait as thumbnails, Send opens the student's AI; the logo goes back to the start
    pg, errs = await page(b, "localStorage.setItem('matqalqon-lang','en');", '#2.3')
    p2, e2 = await page(b, "localStorage.setItem('matqalqon-lang','en');", '')
    check('a bare URL opens the home page (#home)', await p2.is_visible('#homeP') and await p2.evaluate("location.hash") == '#home', await p2.evaluate("location.hash"))
    check('no JavaScript errors (home first)', not e2, str(e2[:3])); await p2.close()
    await pg.click('.brand>svg'); await pg.wait_for_timeout(300)
    # owner, 2026-12-29 (MAT-20): the home page lists no topics; each subject's topics are in its encyclopedia volume
    NOLIST = "document.querySelectorAll('#homeP .chb, #homeP .hc').length"
    check('logo: opens the home page: tiles and subject cards, no topic list (the topics are in the encyclopedia)', await pg.is_visible('#homeP') and await pg.evaluate(NOLIST) == 0
          and 'Continue' in await pg.inner_text('#homeC') and await pg.is_visible('#homeS'))
    await pg.screenshot(path=ROOT + '/.shots/home.png')
    check('home: five subject cards (Mathematics, Biology, History, Physics, Computer literacy), Mathematics chosen', await pg.locator('#homeP .sjb').count() == 5 and await pg.locator('#homeP .sjb.math.on').count() == 1
          and await pg.locator('#homeP .sj.bio').count() == 0)
    # owner, 2026-12-29: a subject card opens that subject's encyclopedia volume, its topics inside; no separate encyclopedia tile
    hr = await pg.evaluate("[...document.querySelectorAll('#homeP .sjb')].map(a => a.getAttribute('href')).join()")
    check('home: each subject card opens its encyclopedia volume, and there is no separate encyclopedia tile',
          hr == 'encyclopedia.html#math,encyclopedia.html#bio,encyclopedia.html#hist,encyclopedia.html#phys,encyclopedia.html#it' and await pg.locator('#homeEnc').count() == 0, hr)
    async def subj(k):   # what the home page shows below the cards after that subject's card was pressed (the last one chosen)
        await pg.add_init_script("localStorage.setItem('matqalqon-subj','%s')" % k); await pg.reload(); await pg.wait_for_selector('#homeP .sjb', state='visible', timeout=20000); await pg.wait_for_timeout(300)
    for k in ('phys', 'hist'):
        await subj(k); check(f'home: the {k} card was chosen last: still no topic list below the cards', await pg.evaluate(NOLIST) == 0)
    await subj('bio')
    check('home: Biology lists no courses here (they are in its volume)', await pg.evaluate(NOLIST) == 0)
    check('home: Biology shows no page tiles here (they are in its volume)', await pg.locator('#homeBio, #homeLib, #homeDent, #homeP .sj.bio').count() == 0)
    ency = open(ROOT + '/dist/encyclopedia.html').read()
    check('encyclopedia: the biology volume opens the 3D body, organ library, dentistry and cells', all('"h":"%s"' % h in ency for h in ('body.html', 'organs.html', 'dental.html', 'cells.html')))
    await subj('math')
    check('home: Mathematics again: no chapter list, no biology tiles', await pg.evaluate(NOLIST) == 0 and await pg.locator('#homeP .sj.bio').count() == 0)
    async with pg.expect_navigation():
        await pg.click('#homeM')
    check('home: the Mathematics card opens the maths volume of the encyclopedia', pg.url.endswith('encyclopedia.html#math'), pg.url)
    await pg.go_back(); await pg.wait_for_selector('#homeP .sjb', state='visible', timeout=20000); await pg.wait_for_timeout(300)
    check('home: a full page (#home), not a popup', await pg.evaluate("location.hash === '#home' && (() => { const r = document.getElementById('homeP').getBoundingClientRect(); return r.width >= innerWidth - 1 && r.height >= innerHeight - 1; })()"))
    # the big tile: the last lesson of any subject (app/web/last.js); with none, "Start" and topic 1.1
    # a fresh page with nothing stored (this page was opened at § 2.3, and on a slow CI machine it could record 2.3 again)
    await pg.close(); pg, e3 = await page(b, "localStorage.setItem('matqalqon-lang','en');", '#home'); errs += e3; pg.on('pageerror', lambda e: errs.append(str(e)))
    await pg.wait_for_selector('#homeC', state='visible', timeout=20000)
    try: await pg.wait_for_function("(()=>{const c=document.getElementById('homeC'); if(!c) return false; const r=c.getBoundingClientRect(); const e=document.elementFromPoint(r.x+r.width/2,r.y+r.height/2); return !!e && c.contains(e)})() && /1\\.1/.test(document.getElementById('homeC').textContent)", timeout=15000)
    except Exception: pass
    await pg.wait_for_timeout(400)
    tt = await pg.evaluate("document.getElementById('homeC').textContent")
    check('home: with no lesson opened yet, the big tile says Start and § 1.1', any(w in tt for w in ('Boshlash', 'Начать', 'Start')) and '1.1' in tt, tt)
    await pg.click('#homeC'); await pg.wait_for_timeout(300)
    check('home: Start opens topic 1.1', not await pg.is_visible('#homeP') and await pg.evaluate('MQ3.cur') == 0)
    check('home: an opened maths topic is kept as the last lesson', await pg.evaluate("(MQLAST.get() || {}).id") == '1.1')
    await pg.evaluate("MQLAST.set({ s: 'phys', t: { uz: 'Sinov darsi', ru: 'Sinov darsi', en: 'Sinov darsi' }, c: { uz: 'Kurs', ru: 'Курс', en: 'Course' }, p: .5, h: 'physics.html#s1.3' }); location.hash = '#home'")
    await pg.wait_for_selector('#homeC', state='visible', timeout=20000)
    try: await pg.wait_for_function("(()=>{const c=document.getElementById('homeC'); if(!c) return false; const r=c.getBoundingClientRect(); const e=document.elementFromPoint(r.x+r.width/2,r.y+r.height/2); return !!e && c.contains(e)})() && /Sinov darsi/.test(document.getElementById('homeC').textContent)", timeout=15000)
    except Exception: pass
    tt = await pg.evaluate("document.getElementById('homeC').textContent")
    check('home: the big tile continues the last lesson of another subject', any(w in tt for w in ('Davom etish', 'Продолжить', 'Continue')) and any(w in tt for w in ('Fizika', 'Физика', 'Physics')) and 'Sinov darsi' in tt, tt)
    async with pg.expect_navigation():
        await pg.click('#homeC')
    check('home: Continue opens that lesson', pg.url.endswith('physics.html#s1.3'), pg.url)
    await pg.evaluate("localStorage.removeItem('matqalqon-last')")
    await pg.goto('file://' + ROOT + '/dist/index.html#home'); await pg.wait_for_selector('#homeC', state='visible', timeout=20000)
    try: await pg.wait_for_function("(()=>{const c=document.getElementById('homeC'); if(!c) return false; const r=c.getBoundingClientRect(); const e=document.elementFromPoint(r.x+r.width/2,r.y+r.height/2); return !!e && c.contains(e)})()", timeout=15000)
    except Exception: pass
    # the loading screen can still cover the tile on a slow CI machine: click again while the tile shows, until the topic opens
    for _ in range(20):
        if not await pg.is_visible('#homeP'): break   # the home page closed: the topic is open
        if await pg.is_visible('#homeC'):
            try: await pg.click('#homeC', timeout=3000)
            except Exception: pass
        await pg.wait_for_timeout(3000)
    await pg.wait_for_selector('#aiBtn2', state='visible', timeout=30000); await pg.wait_for_timeout(300)
    await pg.click('#aiBtn2'); await pg.wait_for_timeout(300)
    check('AI: a Send button', await pg.is_visible('#aiSend') and 'Send' in await pg.inner_text('#aiSend'))
    paste = """(async () => { const c = document.createElement('canvas'); c.width = 320; c.height = 200; const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, 320, 200);
      x.fillStyle = '#123'; x.font = '28px sans-serif'; x.fillText('z = 3 + 4i', 30, 100); const bl = await new Promise(r => c.toBlob(r, 'image/png'));
      const dt = new DataTransfer(); dt.items.add(new File([bl], 'shot.png', { type: 'image/png' })); document.dispatchEvent(new ClipboardEvent('paste', { clipboardData: dt, bubbles: true })); })()"""
    await pg.evaluate(paste); await pg.evaluate(paste); await pg.wait_for_timeout(300)
    check('AI: pasted screenshots show as thumbnails', await pg.locator('#aiAtt .th img').count() == 2)
    await pg.screenshot(path=ROOT + '/.shots/ai-composer.png')
    await pg.click('#aiAtt .th .x'); await pg.wait_for_timeout(100)
    check('AI: a thumbnail can be removed', await pg.locator('#aiAtt .th').count() == 1)
    await pg.fill('#aiQ', 'What is |z|?')
    reqs = []; pg.context.on('request', lambda r: reqs.append(r.url))
    async with pg.context.expect_page() as pop:
        await pg.click('#aiSend')
    np = await pop.value; await pg.wait_for_timeout(500); await np.close()
    url = next((u for u in reqs if 'chatgpt.com' in u), '')
    check('AI: Send opens the AI with the question', url.startswith('https://chatgpt.com/?q=') and 'z' in url, url[:60])
    check('AI: says what happened to the screenshot', 'ChatGPT' in await pg.inner_text('#aiMsg'), await pg.inner_text('#aiMsg'))
    check('no JavaScript errors (AI composer)', not errs, str(errs[:3])); await pg.close()

async def phone_fit(b):
    # a portrait phone is one scrolling page (owner, 2026-12-20): the drawing and its bar fill the first screen, the
    # missions panel follows (also with the panel "hidden"); a swipe on the empty edge of the drawing scrolls the page,
    # a swipe on the drawing itself does not; in a scene's own 2D a finger moves the picture instead of tilting it
    ctx = await b.new_context(viewport={'width': 390, 'height': 760}, is_mobile=True, has_touch=True, device_scale_factor=1)
    pg = await ctx.new_page(); errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
    await pg.add_init_script("localStorage.setItem('matqalqon-lang','en'); localStorage.removeItem('matqalqon-2d'); sessionStorage.setItem('matqalqon-rot','1');"); await pg.route('**/*', route)
    await pg.goto(URL + '#1.1'); await pg.wait_for_timeout(1500)
    await pg.evaluate("document.querySelector('.pane.on[data-m=\"why\"] .x2')?.click()"); await pg.wait_for_timeout(600)
    lay = "(() => { const H = innerHeight, r = e => document.querySelector(e).getBoundingClientRect(); return [r('.dock').bottom <= H, r('#right').top >= r('#center').bottom - 1, document.scrollingElement.scrollHeight > H + 100]; })()"
    r1 = await pg.evaluate(lay); await pg.click('#tgR')
    try: await pg.wait_for_function('scrollY > 200', timeout=4000)   # a smooth scroll: wait for it, slow CI machines start it late
    except Exception: pass
    top = await pg.evaluate('scrollY')
    await pg.evaluate("scrollTo(0, 0); document.body.classList.add('noR')"); await pg.wait_for_timeout(300); r2 = await pg.evaluate(lay); await pg.evaluate("document.body.classList.remove('noR')")
    check('phone: drawing and its bar fill the first screen, the panel follows and the page scrolls', all(r1) and all(r2), str(r1) + str(r2))
    check('phone: the panel button scrolls down to the panel', top > 200, str(top))
    check("phone: 1.1's own 2D does not tilt", await pg.evaluate('MQ3.stage.params.d') == 0 and await pg.evaluate("document.querySelector('#stage canvas') && true"))
    cdp = await ctx.new_cdp_session(pg); st = await pg.locator('#stage').bounding_box()
    async def swipe(x, y0, y1):
        await pg.evaluate('scrollTo(0, 0)'); await pg.wait_for_timeout(300)
        await cdp.send('Input.dispatchTouchEvent', {'type': 'touchStart', 'touchPoints': [{'x': x, 'y': y0}]})
        for i in range(1, 13):
            await cdp.send('Input.dispatchTouchEvent', {'type': 'touchMove', 'touchPoints': [{'x': x, 'y': y0 + (y1 - y0) * i / 12}]}); await asyncio.sleep(.016)
        await cdp.send('Input.dispatchTouchEvent', {'type': 'touchEnd', 'touchPoints': []}); await pg.wait_for_timeout(700)
        return await pg.evaluate('scrollY')
    ye = st['y'] + st['height'] * .7; xg = st['x'] + st['width'] / 2
    check('phone: a swipe on the empty edge of the drawing scrolls the page', await swipe(st['x'] + 8, ye, ye - 150) > 50)
    await pg.evaluate('scrollTo(0, 0)'); await pg.wait_for_timeout(300); oc = await pg.evaluate(f"MQ3.stage.overContent({xg}, {ye})"); sy = await swipe(xg, ye, ye - 150)
    check('phone: a swipe on the drawing itself works the scene, not the page', oc and sy == 0, f'{oc} {sy}')
    check('no JavaScript errors (phone)', not errs, str(errs[:3])); await ctx.close()

async def flat_view(b):
    # 2D for every topic (owner, 2026-12-20): the switch under the drawing looks straight at it and stops rotating;
    # the choice is kept for the next topics, and 1.1's own 2D/3D follows it
    pg, errs = await page(b, "localStorage.setItem('matqalqon-lang','en'); localStorage.removeItem('matqalqon-2d');", '#2.5')
    await pg.evaluate("document.querySelector('.pane.on[data-m=\"why\"] .x2')?.click()"); await pg.wait_for_timeout(300)
    check('2D: the switch shows on a topic without its own view', await pg.is_visible('#viewB') and not await pg.evaluate('MQ3.stage.flat'))
    await pg.click('#viewB'); await pg.wait_for_timeout(300)
    check('2D: flat view, 2D marked', await pg.evaluate('MQ3.stage.flat') and '2D' in await pg.inner_text('#viewB .on') and await pg.evaluate("localStorage.getItem('matqalqon-2d')") == '1')
    await pg.screenshot(path=ROOT + '/.shots/flat-2.5.png')
    i = await pg.evaluate("MQ3.TOPICS.findIndex(t => t.id === '3.1')"); await pg.evaluate(f'MQ3.select({i})'); await pg.wait_for_timeout(300)
    check('2D: kept on the next topic', await pg.evaluate('MQ3.stage.flat'))
    await pg.evaluate('MQ3.select(0)'); await pg.wait_for_timeout(300)
    check("2D: 1.1's own view follows the choice", await pg.evaluate("MQ3.stage.params.d") == 0 and not await pg.evaluate('MQ3.stage.flat'))
    await pg.evaluate("document.querySelector('.pane.on[data-m=\"why\"] .x2')?.click()"); await pg.wait_for_timeout(200)
    await pg.click('#viewB'); await pg.wait_for_timeout(300)
    check('3D: 1.1 back to 3D sets the choice', await pg.evaluate("MQ3.stage.params.d") == 1 and await pg.evaluate("localStorage.getItem('matqalqon-2d')") == '0')
    i = await pg.evaluate("MQ3.TOPICS.findIndex(t => t.id === '2.5')"); await pg.evaluate(f'MQ3.select({i})'); await pg.wait_for_timeout(300)
    check('3D: the other topics follow', not await pg.evaluate('MQ3.stage.flat'))
    check('no JavaScript errors (2D)', not errs, str(errs[:3])); await pg.close()

async def one_mission(b):
    # owner, 2026-12-20: a mission card opens its mission alone; its "+" puts it beside the open one; a new topic starts with "why" alone
    pg, errs = await page(b, None, '#1.1')
    V = "[...document.querySelectorAll('.pane.on')].map(p => p.dataset.m).sort().join()"
    check('a topic opens with why alone', await pg.evaluate(V) == 'why', await pg.evaluate(V))
    await pg.click('.ms[data-m="th"] b'); await pg.wait_for_timeout(300)
    check('a card opens its mission alone', await pg.evaluate(V) == 'th', await pg.evaluate(V))
    await pg.click('.ms[data-m="dz"] .ch'); await pg.wait_for_timeout(300)
    check('the "+" opens it beside', await pg.evaluate(V) == 'dz,th', await pg.evaluate(V))
    await pg.click('.ms[data-m="ex"] b'); await pg.wait_for_timeout(300)
    check('a card click with two open: only that one', await pg.evaluate(V) == 'ex', await pg.evaluate(V))
    await pg.click('.tplan li[data-s="2"]'); await pg.wait_for_timeout(400)
    check('a subsection from the list: the theory takes the place of the open pane', await pg.evaluate(V) == 'th', await pg.evaluate(V))
    await pg.click('.ms[data-m="dz"] .ch'); await pg.wait_for_timeout(200)
    await pg.evaluate("MQ3.select(1)"); await pg.wait_for_timeout(600)
    check('a new topic starts with why alone', await pg.evaluate(V) == 'why', await pg.evaluate(V))
    check('no JavaScript errors (one mission)', not errs, str(errs[:3])); await pg.close()
    print('missions: one at a time, + beside, new topic = why')

async def lesson_note(b):
    # teacher review 2026-12-20: each subsection has its own "why"; no step chips in the right panel; the step note
    # leaves the drawing its room on a short screen and opens over it on a click
    pg, errs = await page(b, None, '#1.1')
    check('1.1: no "Qadam (reja)" chips in the right panel', await pg.locator('#params .prm[data-k="st"]').count() == 0)
    w1 = await pg.inner_text('#w1')
    await pg.evaluate("MQ3.setParam('st', 2)"); await pg.wait_for_timeout(200)
    w2 = await pg.inner_text('#w1')
    check('1.1: the why pane follows the subsection (1.1.1 and 1.1.2 differ)', w1 and w2 and w1 != w2, f'{w1[:40]} | {w2[:40]}')
    check('1.1: the topic-wide why sits in a fold', await pg.locator('details.whyAll #w2').count() == 1 and not await pg.is_visible('#w2'))
    await pg.click('.ms[data-m="why"] .ch'); await pg.wait_for_timeout(300)   # the drawing alone
    check('1.1: no step text over the drawing', await pg.locator('#note .nt').count() == 0 and not (await pg.inner_text('#note')).strip())
    await pg.evaluate("MQ3.setParam('st', 4)"); await pg.wait_for_function("document.querySelectorAll('#note .ns button').length === 3", timeout=5000)
    check('1.1.4: only the step buttons z·w, zⁿ, ⁿ√z over the drawing', await pg.locator('#note .ns button').count() == 3 and await pg.locator('#note b, #note div').count() == 0)
    await pg.click('#note .ns button[data-st="6"]')
    try: await pg.wait_for_function("MQ3.stage.params.st === 6 && !!document.querySelector('#note .ns button.on[data-st=\"6\"]')", timeout=5000); moved = True
    except Exception: moved = False   # the buttons redraw on the scene's next frame: wait for it, slow machines included
    check('1.1.4: a step button moves the drawing', moved, str(await pg.evaluate("MQ3.stage.params.st")))
    # the step text is the theory pane's "On the drawing" box, and follows the step
    await pg.click('.ms[data-m="th"] .ch'); await pg.wait_for_timeout(500)
    t6 = await pg.inner_text('.pane[data-m="th"] .thNote')
    check('theory pane: "On the drawing" box with the step text and the step buttons', 'CHIZMADA' in t6.upper() and await pg.locator('.pane[data-m="th"] .thNote > div').count() == 1 and await pg.locator('.pane[data-m="th"] .thNote .ns button').count() == 3, t6[:80])
    await pg.click('.pane[data-m="th"] .thNote button[data-st="5"]')
    try: await pg.wait_for_function("MQ3.stage.params.st === 5 && document.querySelector('.pane[data-m=\"th\"] .thNote').innerText !== %s" % json.dumps(t6), timeout=5000); ok = True
    except Exception: ok = False
    check('theory pane: its step buttons move the drawing and the box follows', ok)
    await pg.evaluate("MQ3.setParam('st', 7)"); await pg.wait_for_timeout(500)
    check('1.1.5: one step, no step buttons', await pg.locator('#note .ns').count() == 0 and await pg.locator('.pane[data-m="th"] .thNote .ns').count() == 0)
    check('theory pane: 1.1.5 box shows its step', '1.1.5' in await pg.inner_text('.pane[data-m="th"] .thNote'))
    # Reset view lights up after a zoom and puts the drawing back
    await pg.click('.ms[data-m="th"] .ch'); await pg.wait_for_timeout(400)
    box = await pg.locator('#stage canvas').bounding_box()
    await pg.mouse.move(box['x'] + box['width'] / 2, box['y'] + box['height'] / 2)
    for _ in range(6): await pg.mouse.wheel(0, -400); await pg.wait_for_timeout(40)
    await pg.wait_for_timeout(600)
    check('Reset view lights up after a zoom', await pg.evaluate("document.getElementById('resetV').classList.contains('moved')"))
    await pg.click('#resetV'); await pg.wait_for_timeout(600)
    check('Reset view: the drawing goes back, the button goes quiet', not await pg.evaluate("document.getElementById('resetV').classList.contains('moved')") and not await pg.evaluate("MQ3.stage.moved"))
    check('no JavaScript errors (lesson note)', not errs, str(errs[:3])); await pg.close()
    print('lesson note: subsection why, step buttons, step text in the theory pane, reset view')

BODY_URL = 'file://' + ROOT + '/dist/body.html'
# the pages load their 3D models from scripts: 'load' waits for them all (slow on CI's software WebGL), so the tests
# open the HTML and then wait for the page's own ready check
READY = "window.BODY && BODY.LOADED.has('core')"

async def body(b):
    # the 3D human body (dist/body.html): every organ's card in three languages, every specialist, the tabs,
    # search, hiding systems, male/female, picking on the drawing, the heartbeat, a link, and a phone
    # every visit opens a fresh tab (same storage) and closes the old one: leaving a busy 3D page in the same tab can
    # take longer than a navigation may on CI's software WebGL
    ctx = await b.new_context(viewport={'width': 1440, 'height': 860}); errs = []
    await ctx.add_init_script("localStorage.removeItem('matqalqon-body2');")
    await ctx.route('**/*', route)
    pg = None
    async def visit(url):
        nonlocal pg
        old, pg = pg, await ctx.new_page(); pg.on('pageerror', lambda e: errs.append(str(e)))
        if old: await old.close()
        await pg.goto(url, wait_until='domcontentloaded', timeout=90000); await pg.wait_for_function(READY, timeout=90000)
    for lang in ('uz', 'ru', 'en'):
        await pg.evaluate(f"localStorage.setItem('matqalqon-lang', '{lang}')") if pg and lang != 'uz' else None
        await visit(BODY_URL); await pg.wait_for_timeout(300)
        if lang == 'uz':
            n = await pg.evaluate('BODY.D.org.length')
            sc = await pg.evaluate('BODY.loadAll().then(() => BODY.shapeCheck())')
            check('body: 80+ organs, every one drawn from the models or shapes (and no shape without data)', n >= 80 and not sc['missing'] and not sc['extra'], str(sc))
        res = await pg.evaluate("""() => { const out = []; const L = document.documentElement.lang;
          for (const o of BODY.D.org) { BODY.openOrgan(o.id); const c = document.getElementById('card'), t = c.innerText;
            if (!c.classList.contains('open') || !t.includes(o.t[L]) || !t.includes('OAN1204') || !c.querySelector('.chip.doc, .chip.surg')) out.push('organ ' + o.id);
            if (/(?<!is )\\bundefined\\b|\\bNaN\\b|\\[object Object\\]/.test(t)) out.push('bad text ' + o.id); }
          for (const s of BODY.D.spec) { BODY.openSpec(s.id); const t = document.getElementById('card').innerText;
            if (!t.includes(s.t[L]) || ((!s.all || s.show) && !document.querySelector('#card .chip[data-org]'))) out.push('spec ' + s.id);
            if ((!s.all || s.show) && (!BODY.ST.focus || !BODY.ST.focus.ids.size)) out.push('spec focus ' + s.id); }
          return out; }""")
        check(f'body ({lang}): every organ card and specialist card is complete', not res, str(res[:5]))
        for tab in ('sys', 'doc', 'sci', 'course'):
            await pg.click(f'#tabs [data-tab="{tab}"]'); await pg.wait_for_timeout(50)
            check(f'body ({lang}): tab {tab} lists rows', await pg.locator('#list .row, #list .lec').count() >= 4)
    await visit(BODY_URL + '#t3'); await pg.wait_for_timeout(300)
    check('body: #t3 (from the home page) opens course topic 3 with its organs picked out', await pg.evaluate("BODY.ST.tab === 'course' && BODY.ST.focus && BODY.ST.focus.kind === 'topic' && BODY.ST.focus.id === 3 && BODY.ST.focus.ids.size > 0"))
    # back to Uzbek for the rest
    await pg.evaluate("localStorage.setItem('matqalqon-lang', 'uz')"); await visit(BODY_URL); await pg.wait_for_timeout(500)
    if await pg.evaluate('document.documentElement.lang') != 'uz': await pg.click('#langs [data-l="uz"]'); await pg.wait_for_timeout(200)   # as a user would
    await pg.fill('#q', 'сердце'); await pg.wait_for_timeout(50)
    check('body: search finds an organ in another language', await pg.locator('#list [data-org="heart"]').count() == 1)
    await pg.fill('#q', 'kardiolog'); await pg.wait_for_timeout(50)
    check('body: search finds a specialist', await pg.locator('#list [data-sp="kardiolog"]').count() == 1)
    await pg.fill('#q', ''); await pg.click('#tabs [data-tab="sys"]')
    await pg.click('[data-eye="skel"]'); await pg.wait_for_timeout(50)
    check('body: the eye hides a system', not await pg.evaluate('BODY.G.femur.visible'))
    await pg.click('[data-eye="skel"]'); await pg.click('[data-eye="musc"]')
    await pg.wait_for_function("BODY.LOADED.has('musc')", timeout=60000); await pg.wait_for_timeout(100)
    check('body: the eye shows a system (muscles start hidden, their models load then)', await pg.evaluate('BODY.G.femur.visible && BODY.G.biceps.visible && BODY.G.biceps.children.length > 0'))
    await pg.click('[data-eye="musc"]')
    # the layer buttons under the drawing: bones off leaves the organs alone; the outer ear only shows with the skin
    await pg.click('#dock [data-layer="skel"]'); await pg.wait_for_timeout(50)
    check('body: the bones button shows the organs without the skeleton', await pg.evaluate("!BODY.G.femur.visible && !BODY.G.skull.visible && BODY.G.heart.visible && BODY.G.liver.visible"))
    await pg.click('#dock [data-layer="skel"]'); await pg.wait_for_timeout(50)
    check('body: the outer ear and the gums are not stuck on the bare skeleton', await pg.evaluate("BODY.G.ear.children.every(m => !m.isMesh || !m.visible) && BODY.G.femur.visible"))
    await pg.click('#dock [data-life]'); await pg.wait_for_timeout(50)
    check('body: the heart button opens the pulse and breathing sliders', await pg.is_visible('#life #bpm') and await pg.is_visible('#life #rr'))
    await pg.click('#dock [data-life]')
    check('body: no maths link on the biology page; the logo opens the home page', await pg.evaluate("!document.getElementById('mathA')"))
    await pg.click('[data-sex="f"]'); await pg.wait_for_timeout(50)
    check('body: female shows the uterus and hides the testes', await pg.evaluate('BODY.G.uterus.visible && !BODY.G.testes.visible'))
    try: await pg.wait_for_function('BODY.FEM.value === 1', timeout=60000)
    except Exception: pass
    check('body: the female body has its own shape (smaller, reshaped) and breasts drawn as muscle', await pg.evaluate(
        "BODY.FEM.value === 1 && BODY.G.femur.parent.scale.x < 0.95 && BODY.G.breasts.children.length >= 1 && !BODY.G.prostate.visible"))
    # the realistic outer bodies (tools/bio/skins.mjs) replace the atlas skin: hers shown (with her hair), his and the atlas skin hidden
    fem = await pg.evaluate("BODY.loadAll().then(() => [BODY.REALSK.f.length, BODY.REALSK.f.every(x => x.visible), BODY.REALSK.m.every(x => !x.visible), BODY.SKF.every(([m, f, p]) => !m.visible && !f.visible && !p.visible), BODY.REALSK.f.some(x => x.geometry.boundingBox.min.y > 14.5 && x.material.userData.realSkin)])")
    check(f'body: the female is the realistic female body with hair (his and the atlas skin hidden) {fem}', fem[0] >= 3 and all(fem[1:]))
    await pg.click('[data-sex="m"]')
    try: await pg.wait_for_function('BODY.FEM.value === 0', timeout=60000)
    except Exception: pass
    check('body: the male body is back (his realistic skin shown, under his underwear by default, hers hidden)', await pg.evaluate("BODY.REALSK.m.every(x => x.visible === (!x.userData.gen || x.userData.gen === 3)) && BODY.REALSK.f.every(x => !x.visible)"))
    try: await pg.wait_for_function("BODY.REALDONE.has('heart') && BODY.G.heart.getObjectsByProperty('isMesh', true).some(m => m.userData.real)", timeout=60000); real = True
    except Exception: real = False
    check('body: the realistic heart model sits inside the whole body (the anatomy mesh stays as a pointer target)', real and await pg.evaluate(
        "BODY.G.heart.getObjectsByProperty('isMesh', true).some(m => m.userData.ghost)"))
    hy = await pg.evaluate("(() => { const b = new BODY.camera.position.constructor(); const m = BODY.G.heart.getObjectsByProperty('isMesh', true).find(m => m.userData.real); m.updateWorldMatrix(true, false); m.geometry.computeBoundingBox(); const c = m.geometry.boundingBox.getCenter(b).applyMatrix4(m.matrixWorld); const g = BODY.G.heart.getObjectsByProperty('isMesh', true).find(m => m.userData.ghost); g.updateWorldMatrix(true, false); g.geometry.computeBoundingBox(); const d = g.geometry.boundingBox.getCenter(new b.constructor()).applyMatrix4(g.matrixWorld); return [c.y, d.y]; })()")
    check('body: the realistic heart sits in the chest, not at the feet (owner, 2026-12-21)', abs(hy[0] - hy[1]) < 0.6, str(hy))
    # the see-through view: a glass body, every organ a faint glow, the chosen organ solid in its place with its card
    await pg.click('#dock [data-mode="glass"]'); await pg.wait_for_timeout(100)
    # (owner, 2026-12-22: "i cant see see-through body") the organs half see-through in their own colours;
    # (owner, 2026-12-22) the skin as faint glass; (owner, 2026-12-23: "it looks like this person has 4 legs") the atlas skin, which fits the skeleton, not the realistic shell
    check('body: the see-through view shows the organs half see-through in their colours inside the same body as faint glass', await pg.evaluate(
        "BODY.ST.mode === 'glass' && BODY.G.femur.visible && BODY.G.skin.visible && BODY.G.femur.children.some(m => m.isMesh && m.material.opacity <= 0.35 && m.material.opacity >= 0.2 && m.material.blending === 1) && BODY.G.skin.children.some(x => !x.userData.realSkin && x.visible && x.material.transparent && x.material.opacity <= 0.25) && BODY.REALSK.m.every(x => !x.visible)"))
    await pg.evaluate("BODY.openOrgan('liver')"); await pg.wait_for_timeout(300)
    check('body: see-through: the chosen organ is solid and lit in its place, the rest stays around it', await pg.evaluate(
        "BODY.ST.sel === 'liver' && BODY.G.liver.visible && BODY.G.femur.visible && !BODY.DET.visible && BODY.G.liver.getObjectsByProperty('isMesh', true).filter(m => m.material.colorWrite !== false).every(m => m.material.opacity >= 0.9 && m.material.blending === 1)")
        and await pg.is_visible('#card'))
    await pg.click('#card .x'); await pg.click('#dock [data-mode="skel"]'); await pg.wait_for_timeout(100)
    check('body: back to the skeleton view', await pg.evaluate("BODY.ST.mode === 'skel' && BODY.G.femur.children.some(m => m.isMesh && m.material.opacity === 1)"))
    # picking: focus the heart's system, then press the heart on the drawing
    await pg.click('[data-sys="cardio"]'); await pg.wait_for_timeout(1500)
    xy = await pg.evaluate("""() => { const B = BODY, v = new B.G.heart.parent.position.constructor(); B.ANIM.heart.getWorldPosition(v);
      v.project(B.camera); const r = B.renderer.domElement.getBoundingClientRect(); return [r.left + (v.x + 1) / 2 * r.width, r.top + (1 - v.y) / 2 * r.height]; }""")
    await pg.mouse.click(xy[0], xy[1]); await pg.wait_for_timeout(300)
    check('body: pressing the heart on the drawing opens its card', await pg.evaluate("BODY.ST.sel") == 'heart', str(await pg.evaluate('BODY.ST.sel')))
    check('body: the chosen organ is shown alone (every other organ switched off)', await pg.evaluate("(BODY.G.heart.visible || BODY.DET.visible) && !BODY.G.femur.visible && !BODY.G.liver.visible && !BODY.G.aorta.visible"))
    try: await pg.wait_for_function("BODY.DET.visible && BODY.DET.userData.id === 'heart'", timeout=60000); det = True
    except Exception: det = False
    check('body: the chosen heart is shown as the realistic textured model, credited on its card', det and not await pg.evaluate('BODY.G.heart.visible')
          and 'CC BY 4.0' in await pg.inner_text('#card .mc'))
    await pg.click('#card [data-act="ai"]'); await pg.wait_for_timeout(200)
    check('body: Ask AI opens the student\'s AI chooser, as in the maths', await pg.is_visible('#aiSheet') and await pg.locator('#aiSP a').count() >= 5)
    await pg.keyboard.press('Escape'); await pg.wait_for_timeout(100)
    check('body: Escape closes the AI chooser', not await pg.is_visible('#aiSheet'))
    # the beat: its phase moves on frame by frame, and the heart's size follows the lub-dub curve of that phase
    # (sampling the size alone misses the short squeezes when software WebGL in CI draws few frames)
    check('body: the heart and breathing start still (they move only after ❤)', await pg.evaluate("BODY.beat()") == 0)
    await pg.evaluate("document.querySelector('[data-anim]').click()"); await pg.wait_for_timeout(200)
    b1 = await pg.evaluate('BODY.beat()')
    try: await pg.wait_for_function(f'BODY.beat() !== {b1!r}', timeout=30000)
    except Exception: pass
    b2 = await pg.evaluate('BODY.beat()')
    curve = await pg.evaluate('[0.1, 0.32, 0.7].map(BODY.heartScale)')
    hs = await pg.evaluate('Math.abs(BODY.ANIM.heart.scale.x - BODY.heartScale(BODY.beat()))')
    check('body: the heart beats', b1 != b2 and curve[0] < 0.95 and curve[1] < 0.98 and curve[2] > 0.999 and hs < 0.03, str([b1, b2, curve, hs]))
    await pg.screenshot(path=ROOT + '/.shots/body-heart.png')
    await pg.click('#card .x'); await pg.wait_for_timeout(50)
    check('body: ✕ closes the card and brings the whole body back', not await pg.is_visible('#card') and await pg.evaluate('BODY.G.femur.visible && BODY.G.liver.visible'))
    await visit(BODY_URL + '#nevrolog'); await pg.wait_for_timeout(300)
    check('body: a #specialist link opens its card and lights up its organs', 'Nevrolog' in await pg.inner_text('#card') and await pg.evaluate("BODY.ST.focus && BODY.ST.focus.ids.has('cerebrum')"))
    check('body: the logo goes to the home page', (await pg.get_attribute('#homeA', 'href')).endswith('index.html#home'))
    # 🎬 the tour: the see-through body, the camera flies organ to organ (pelvis -> head) with a caption
    await pg.evaluate("BODY.openOrgan('heart')"); await pg.wait_for_timeout(200)
    check('body: an organ with a 3D page links to the organ atelier', await pg.get_attribute('#card a.lib', 'href') == 'organs.html#heart')
    await pg.click('#card .x'); await pg.click('#dock [data-tour]'); await pg.wait_for_timeout(300)
    check('body: the tour starts in the see-through view at the first organ, with its caption', await pg.evaluate(
        "BODY.TOUR.on && BODY.ST.mode === 'glass' && BODY.ST.sel === BODY.D.tour[0]") and await pg.is_visible('#tour') and len(await pg.inner_text('#tour b')) > 2)
    await pg.click('#tour [data-tstep="1"]'); await pg.wait_for_timeout(200)
    check('body: ▶ moves the tour to the next organ', await pg.evaluate("BODY.TOUR.i === 1 && BODY.ST.sel === BODY.D.tour[1]"))
    await pg.click('#tour [data-tstop]'); await pg.wait_for_timeout(200)
    check('body: ✕ ends the tour and brings back the skeleton view', await pg.evaluate("!BODY.TOUR.on && BODY.ST.mode === 'skel' && !BODY.ST.sel") and not await pg.is_visible('#tour'))
    dk = await pg.evaluate("(() => { const s = document.getElementById('stage').getBoundingClientRect(); return [...document.querySelectorAll('#dock button')].filter(b => { const r = b.getBoundingClientRect(); return r.left < s.left - 1 || r.right > s.right + 1; }).length; })()")
    check('body: every button of the bottom bar is on screen (the bar wraps, owner 2027-01-01)', dk == 0, str(dk))
    check('no JavaScript errors (body)', not errs, str(errs[:3])); await ctx.close()
    ph = await b.new_page(viewport={'width': 390, 'height': 844}, is_mobile=True, has_touch=True); errs = []
    ph.on('pageerror', lambda e: errs.append(str(e))); await ph.route('**/*', route)
    await ph.goto(BODY_URL + '#liver', wait_until='domcontentloaded'); await ph.wait_for_function(READY, timeout=90000); await ph.wait_for_timeout(800)
    box = await ph.evaluate("(() => { const c = document.getElementById('card').getBoundingClientRect(), s = document.getElementById('stage').getBoundingClientRect(); return [c.top, c.bottom, s.height, innerHeight]; })()")
    check('body (phone): the card is a bottom sheet and the drawing fills the space above it', box[1] <= box[3] + 1 and box[0] > box[3] * 0.4 and box[2] > 300 and abs(box[0] - (54 + box[2])) < 60, str(box))
    check('body (phone): nothing of the lists shows between the drawing and the sheet', not await ph.is_visible('#side'))
    await ph.screenshot(path=ROOT + '/.shots/body-phone.png')
    check('no JavaScript errors (body, phone)', not errs, str(errs[:3])); await ph.close()

ORGANS_URL = 'file://' + ROOT + '/dist/organs.html'
DENTAL_URL = 'file://' + ROOT + '/dist/dental.html'
async def organs(b):
    # the organ atelier (dist/organs.html): a library of 15 realistic organs, hotspots, facts, the cross-section and the guided "how it works"
    pg = await b.new_page(viewport={'width': 1440, 'height': 860}); errs = []
    pg.on('pageerror', lambda e: errs.append(str(e))); await pg.route('**/*', route)
    rd = lambda f: f"window.ORGANS && ORGANS.MODEL && ORGANS.ST.f === '{f}' && document.getElementById('load').style.display === 'none'"
    await pg.goto(ORGANS_URL + '#heart', wait_until='domcontentloaded'); await pg.wait_for_function(rd('heart'), timeout=120000); await pg.wait_for_timeout(500)
    await pg.wait_for_function("window.MQTHUMB && document.querySelectorAll('#list .row img').length > 0", timeout=60000)
    n = await pg.evaluate('ORGANS.LIB.length')
    check('organs: the library lists every organ, with thumbnails', n >= 80 and await pg.locator('#list .row').count() == n and await pg.evaluate("[...document.querySelectorAll('#list .row img')].length") == n)
    check('organs: the heart has a hotspot for every part, each on its surface', await pg.evaluate(
        "ORGANS.PARTS.length === ORGANS.D.lib.find(e => e.f === 'heart').parts.length && ORGANS.PARTS.every(p => p.hit)") and await pg.locator('#dots .dot').count() == await pg.evaluate('ORGANS.PARTS.length'))
    await pg.click('#info [data-p="aorta"]'); await pg.wait_for_timeout(400)
    check('organs: a part opens its label on the drawing', await pg.evaluate("ORGANS.ST.part") == 'aorta' and await pg.is_visible('#pop') and len(await pg.inner_text('#pop')) > 10)
    await pg.click('[data-tool=cut]'); await pg.wait_for_timeout(200)
    check('organs: the cross-section cuts the model', await pg.evaluate("ORGANS.ST.cut && ORGANS.renderer.localClippingEnabled") and await pg.is_visible('#cutR'))
    await pg.click('[data-tool=cut]')
    await pg.click('#playB'); await pg.wait_for_timeout(300)
    s0 = await pg.evaluate('ORGANS.ST.step')
    check('organs: "how it works" plays its steps with a caption', await pg.evaluate('ORGANS.ST.play') and s0 == 0 and await pg.is_visible('#steps') and len(await pg.inner_text('#stepP')) > 10)
    await pg.click('#stepF'); await pg.wait_for_timeout(200)
    check('organs: the next step moves on', await pg.evaluate('ORGANS.ST.step') == 1)
    await pg.click('#stepX')
    await pg.click('#scanB'); await pg.wait_for_function("ORGANS.SCAN && ORGANS.ST.scan", timeout=120000)
    check('organs: the scan shows the inside (tissue and vessels in X-ray) with a legend', await pg.evaluate("ORGANS.SCAN.children[0].children.length > 0 && ORGANS.SCAN.children[1].children.length > 0 && !ORGANS.MODEL.visible")
          and await pg.is_visible('#scanL') and 'arter' in (await pg.inner_text('#scanL')).lower())
    await pg.click('#scanB'); await pg.wait_for_timeout(200)
    check('organs: the scan closes', not await pg.evaluate('ORGANS.ST.scan') and await pg.evaluate('ORGANS.MODEL.visible'))
    check('organs: no pedestal disc, no sparks', await pg.evaluate("!ORGANS.PED.geometry || ORGANS.PED.geometry.type === 'PlaneGeometry'") and 'SPARK' not in await pg.evaluate("Object.keys(ORGANS).join()"))
    # every organ of the body has a page: an anatomy mesh, a realistic model, or the organ among real neighbours
    check('organs: every organ of the body has a page', await pg.evaluate("Object.keys(ORGANS.D.org).every(id => ORGANS.D.skip.includes(id) || ORGANS.LIB.some(e => e.org === id))"))
    for f, kind in (('femur', 'mesh'), ('thyroid', 'model'), ('kneej', 'ctx')):
        await pg.evaluate(f"location.hash = '{f}'"); await pg.wait_for_function(rd(f), timeout=120000)
        ok = await pg.evaluate("(() => { const b = ORGANS.MODEL && new ORGANS.MODEL.constructor(); let n = 0; ORGANS.MODEL.traverse(o => { if (o.isMesh) n++; }); return n; })()")
        check(f'organs: the anatomy page {f} ({kind}) shows its 3D model and credit', ok > 0 and len(await pg.inner_text('#credit')) > 5 and len(await pg.inner_text('#info')) > 60)
    await pg.click('#scanB'); await pg.wait_for_function("ORGANS.SCAN && ORGANS.ST.scan", timeout=120000)
    check('organs: an anatomy page has the scan too', await pg.evaluate("ORGANS.SCAN.children[0].children.length > 0")); await pg.click('#scanB')
    bad = []
    for f in await pg.evaluate('ORGANS.LIB.filter(e => !e.gen).map(e => e.f)'):
        await pg.evaluate(f"location.hash = '{f}'"); await pg.wait_for_function(rd(f), timeout=120000)
        miss = await pg.evaluate("ORGANS.PARTS.filter(p => !p.hit).map(p => p.key)")
        if miss or await pg.locator('#dots .dot').count() != await pg.evaluate('ORGANS.PARTS.length'): bad.append((f, miss))
    check('organs: every realistic organ loads and every hotspot finds its surface', not bad, str(bad))
    for lang, word in (('ru', 'Сердце'), ('en', 'Heart'), ('uz', 'Yurak')):
        await pg.click(f'#langs [data-l={lang}]'); await pg.wait_for_timeout(100)
        check(f'organs ({lang}): the list and card are translated', word in await pg.inner_text('#list') and len(await pg.inner_text('#info')) > 200)
    # picking an organ far down the list keeps the list where it is (it must not jump to the top or blink)
    await pg.evaluate("document.getElementById('list').scrollTop = 900"); await pg.wait_for_timeout(100)
    top0 = await pg.evaluate("document.getElementById('list').scrollTop")
    await pg.evaluate("""() => { const L = document.getElementById('list'), r = [...L.querySelectorAll('.row')].find(r => r.offsetTop >= L.scrollTop + 40 && !r.classList.contains('on')); window._row = r; r.click(); }""")
    await pg.wait_for_timeout(300)
    check('organs: picking an organ keeps the list in place (no jump, no redraw)', await pg.evaluate("document.getElementById('list').scrollTop") == top0 and await pg.evaluate("window._row.isConnected && window._row.classList.contains('on')"), str(top0))
    check('organs: links to the 3D body, no maths link; the logo opens the home page', await pg.get_attribute('#bodyA', 'href') == 'body.html' and await pg.evaluate("!document.getElementById('mathA')")
          and await pg.get_attribute('#homeA', 'href') == 'index.html#home')
    await pg.evaluate("location.hash = 'heart'"); await pg.wait_for_function(rd('heart'), timeout=120000)
    await pg.click('#aiB'); await pg.wait_for_timeout(200)
    check('organs: Ask AI opens the student\'s AI chooser (not one site)', await pg.is_visible('#aiSheet') and await pg.locator('#aiSP a').count() >= 5 and len(await pg.input_value('#aiSQ')) > 10)
    check('no JavaScript errors (organs)', not errs, str(errs[:3])); await pg.close()
    ph = await b.new_page(viewport={'width': 390, 'height': 844}, is_mobile=True, has_touch=True); errs = []
    ph.on('pageerror', lambda e: errs.append(str(e))); await ph.route('**/*', route)
    await ph.goto(ORGANS_URL + '#lungs', wait_until='domcontentloaded'); await ph.wait_for_function(rd('lungs'), timeout=120000); await ph.wait_for_timeout(500)
    over = await ph.evaluate("document.documentElement.scrollWidth - innerWidth")
    st = await ph.evaluate("(() => { const r = document.getElementById('stage').getBoundingClientRect(); return [r.width, r.height]; })()")
    check('organs (phone): no sideways scrolling, the drawing fills the width', over <= 1 and st[0] > 360 and st[1] > 380, str([over, st]))
    await ph.screenshot(path=ROOT + '/.shots/organs-phone.png')
    check('no JavaScript errors (organs, phone)', not errs, str(errs[:3])); await ph.close()

async def cells(b):
    # the cell architecture section (dist/cells.html): five real cell models in 3D, a label for every structure, a card in three languages
    pg = await b.new_page(viewport={'width': 1400, 'height': 860}); errs = []
    pg.on('pageerror', lambda e: errs.append(str(e))); await pg.route('**/*', route)
    await pg.goto('file://' + ROOT + '/dist/cells.html#neuron', wait_until='domcontentloaded')
    await pg.wait_for_function("window.CELL3D && CELL3D.v.ready === 'neuron'", timeout=300000)
    check('cells: the hash opens its cell', await pg.evaluate("CELLX.ST.cell") == 'neuron')
    check('cells: every cell of the list has its picture', await pg.evaluate("document.querySelectorAll('#menu button img').length") == 7)
    for c in ['plant', 'animal', 'wbc', 'neuron', 'dna']:
        await pg.evaluate(f"CELLX.set('{c}')"); await pg.wait_for_function(f"CELL3D.v.ready === '{c}'", timeout=300000); await pg.wait_for_timeout(400)
        r = await pg.evaluate("[CELL3D.v.parts.slice().sort().join(), CELLX.D.cells.find(c => c.id === CELLX.ST.cell).parts.map(p => p.k).sort().join(), document.querySelectorAll('#stage .lb').length, document.querySelectorAll('#side .pt').length, document.querySelectorAll('#side .pt img.th').length]")
        check(f'cells: {c} has a 3D part, a label and a picture for every structure on its card', r[0] == r[1] and r[2] == r[3] == r[4] == len(r[1].split(',')), str(r))
        lab = await pg.evaluate("[...document.querySelectorAll('#stage .lb')].filter(e => getComputedStyle(e).visibility === 'visible').map(e => [e.getBoundingClientRect().x, e.getBoundingClientRect().y, e.offsetWidth, e.offsetHeight])")
        sb = await (await pg.query_selector('#stage')).bounding_box()
        check(f'cells: {c} shows a few labels, all inside the stage', 2 <= len(lab) <= 5 and all(x >= sb['x'] - 1 and y >= sb['y'] - 1 and x + w <= sb['x'] + sb['width'] + 1 and y + h <= sb['y'] + sb['height'] + 1 for x, y, w, h in lab), str(lab[:3]))
        cr = await pg.inner_text('#credit')   # a downloaded model is credited; the DNA, built from measured data, says so
        check(f'cells: {c} names its model and author' if c != 'dna' else 'cells: dna says it is built from the measured size of B-DNA', ('CC BY 4.0' in cr) if c != 'dna' else ('B-DNK' in cr or 'B-DNA' in cr or 'B-ДНК' in cr), cr[:80])
    z = await pg.evaluate("(() => { CELL3D.v.zoom(1); const a = +document.getElementById('zm').value; CELL3D.v.zoom(0); return [a, +document.getElementById('zm').value]; })()")
    check('cells: the zoom bar follows the zoom, within its bounds', z == [100, 0], str(z))
    await pg.click('#menu [data-c="neuron"]'); await pg.wait_for_function("CELL3D.v.ready === 'neuron'", timeout=300000)
    await pg.click('#side .pt[data-p="term"] .hd'); await pg.wait_for_timeout(300)
    check('cells: (+) on the card opens its text and lights its 3D label', await pg.evaluate("[document.querySelector('#stage .lb.on')?.dataset.k, document.querySelector('#side .pt.open')?.dataset.p]") == ['term', 'term'])
    await pg.evaluate("document.querySelector('#stage .lb[data-k=\"axon\"]').click()"); await pg.wait_for_timeout(300)
    check('cells: a 3D label marks its structure on the card', await pg.evaluate("document.querySelector('#side .pt.on')?.dataset.p") == 'axon')
    await pg.click('#ctabs [data-ct="fn"]'); check('cells: the Functions tab lists what the cell does', await pg.evaluate("document.querySelectorAll('#cbody .fn').length") >= 3)
    await pg.fill('#q', 'mito'); check('cells: search finds structures in every cell', await pg.evaluate("document.querySelectorAll('#res [data-rc]').length") >= 3)
    await pg.fill('#q', ''); await pg.click('#ctabs [data-ct="str"]')
    for l, w in [('ru', 'Нейрон'), ('en', 'Neuron'), ('uz', 'Neyron')]:
        await pg.click(f'#langs [data-l="{l}"]'); await pg.wait_for_timeout(200)
        check(f'cells: the card and labels in {l}', await pg.inner_text('#side h2') == w and await pg.evaluate("document.querySelector('#stage .lb[data-k=\"axon\"] span').textContent") == {'ru': 'Аксон', 'en': 'Axon', 'uz': 'Akson'}[l])
    await pg.screenshot(path=ROOT + '/.shots/cells.png')
    check('no JavaScript errors (cells)', not errs, str(errs[:3])); await pg.close()

async def dental(b):
    # the dentistry section (dist/dental.html): text in three languages, the 3D tooth and jaw, the 2D diagrams, caries, quiz
    pg = await b.new_page(viewport={'width': 1440, 'height': 900}); errs = []
    pg.on('pageerror', lambda e: errs.append(str(e))); await pg.route('**/*', route)
    await pg.goto(DENTAL_URL + '#anat', wait_until='domcontentloaded')
    await pg.wait_for_function('window.MQ3D && MQ3D.V.tooth && MQ3D.V.tooth.ready', timeout=120000)
    n = await pg.evaluate("[DENTAL.D.diseases.length, DENTAL.D.treats.length, DENTAL.D.quiz.length, DENTAL.D.sections.length]")
    check('dental: 13 diseases, 10 treatments, a 10-question quiz, 12 sections in the menu', n == [13, 10, 10, 12] and await pg.locator('#menu a').count() == 12, str(n))
    await pg.evaluate("MQ3D.V.tooth.ctl.autoRotate = false"); await pg.wait_for_timeout(300)
    bb = await (await pg.query_selector('#v3-tooth')).bounding_box()
    await pg.mouse.click(bb['x'] + bb['width'] * 0.5, bb['y'] + bb['height'] * 0.35); await pg.wait_for_timeout(300)
    check('dental: the 3D tooth opens the layer that is tapped', await pg.evaluate("['enamel','dentin','pulp','gum','cementum'].includes(DENTAL.ST.lay)"), str(await pg.evaluate('DENTAL.ST.lay')))
    await pg.click('.legend [data-lay="pulp"]'); await pg.wait_for_timeout(100)
    check('dental: the legend opens a layer', 'Pulpa' in await pg.inner_text('#layInfo'))
    await pg.click('[data-d3="anat:0"]'); await pg.wait_for_timeout(100)
    check('dental: the 2D cross-section has every layer', await pg.locator('#toothBox [data-lay]').count() == 8)
    await pg.click('[data-s="types"]'); await pg.wait_for_function('MQ3D.V.dent && MQ3D.V.dent.ready', timeout=120000)
    fd = await pg.evaluate("MQ3D.V.dent.fdis.join(',')")
    check('dental: the 3D jaw names all 32 teeth by FDI number', fd == ','.join(str(q * 10 + i) for q in (1, 2, 3, 4) for i in range(1, 9)), fd)
    await pg.evaluate("DENTAL.pickTooth(36)"); await pg.wait_for_timeout(100)
    check('dental: a tooth opens its card (36 = lower left first molar)', 'Pastki chap birinchi molyar' in await pg.inner_text('#toothInfo'))
    await pg.click('[data-d3="types:0"]'); await pg.click('[data-set="milk"]'); await pg.wait_for_timeout(100)
    check('dental: the 2D chart shows 20 milk teeth', await pg.locator('#chartBox [data-t]').count() == 20)
    await pg.click('[data-t="74"]'); await pg.wait_for_timeout(100)
    check('dental: a milk tooth opens its card', 'sut molyari' in await pg.inner_text('#toothInfo'))
    await pg.click('[data-s="dis"]'); await pg.fill('#carR', '4'); await pg.dispatch_event('#carR', 'input'); await pg.wait_for_timeout(100)
    check('dental: the caries slider reaches pulpitis', 'Pulpit' in await pg.inner_text('#carT'))
    check('dental: the caries box draws the chosen stage in 3D (owner photo 10)', await pg.evaluate("(() => { const b = document.querySelector('#carBox .car3d'); return !!(b && b.dataset.id === 'car4' && b.querySelector('canvas') && MQSTAGE.stage.ids.includes('car4')); })()"))
    await pg.click('#d-perio summary'); await pg.wait_for_timeout(100)
    an = await pg.evaluate("""[...document.querySelectorAll('details.dz')].map(d => { const f = d.querySelector('figure.anim'), t = d.querySelector('summary .th svg'), im = d.querySelector('summary .th img.snp');
      // the closed card's thumbnail holds still: a paused drawing, or (once drawn) a still of the 3D scene (2026-12-25)
      return !!(f && f.querySelector('svg animate, svg animateTransform, svg animateMotion') && f.querySelector('figcaption').textContent.trim().length > 20 && ((t && t.animationsPaused()) || (im && im.src.startsWith('data:image/')))); })""")
    check('dental: every disease and treatment has its own animated picture with a caption; the closed cards hold still (owner, 2026-12-21)', len(an) == 23 and all(an), str(an))
    check('dental: a disease card opens with its treatment', await pg.evaluate("document.getElementById('d-perio').open") and 'skeyling' in (await pg.inner_text('#d-perio')).lower())
    st = await pg.evaluate("""(() => { const S = window.MQSTAGE && MQSTAGE.stage, ids = [...document.querySelectorAll('details.dz')].map(d => d.id.slice(2));
      return S ? { all: ids.every(i => S.ids.includes(i)), cur: S.cur, inCard: !!document.querySelector('#d-perio .st3 canvas'), cap: (document.querySelector('#d-perio .dcap .dtx') || {}).textContent || '' } : null; })()""")
    check('dental: the open disease card shows its 3D scene; every disease and treatment has one', st and st['all'] and st['cur'] == 'perio' and st['inCard'], str(st))
    await pg.wait_for_function("(() => { const t = document.querySelector('#d-perio .dcap .dtx'); return t && t.textContent.length > 20; })()", timeout=60000)
    check('dental: a disease plays in steps, each explained under the picture, not over it (owner photos 11-12)', await pg.evaluate("""(() => { const c = document.querySelector('#d-perio .dcap'), b = document.querySelector('#d-perio .st3');
      return !!c && !c.hidden && c.previousElementSibling === b && c.querySelector('.dno').textContent === '1 / 4' && c.querySelectorAll('.dbar i').length === 4; })()"""))
    await pg.click('#d-perio .dcap .dnx')
    try: await pg.wait_for_function("document.querySelector('#d-perio .dno').textContent.startsWith('2 /')", timeout=8000)   # a slow runner draws the step late
    except Exception: pass
    check('dental: ▶ goes to the next step and its text', await pg.evaluate("document.querySelector('#d-perio .dno').textContent.startsWith('2 /')"))
    await pg.click('[data-s="treat"]'); await pg.click('#t-implant summary'); await pg.wait_for_timeout(300)
    check('dental: the treatment that is opened gets its own 3D view', await pg.evaluate("MQSTAGE.stage.cur === 'implant' && !!document.querySelector('#t-implant .st3 canvas')"))
    await pg.click('#t-filling summary'); await pg.wait_for_function("(() => { const t = document.querySelector('#t-filling .dcap .dno'); return t && t.textContent === '1 / 5'; })()", timeout=60000)
    check('dental: several open cards all stay drawn (owner photos 8, 15)', await pg.evaluate("MQSTAGE.stage.views.filter(v => v.root && v.box.isConnected).length >= 2"))
    fs = await pg.evaluate("(() => { const li = document.querySelector('#t-filling ol.st li.now'); return [document.querySelector('#t-filling .dcap .dtx').textContent, li ? li.textContent : '']; })()")
    check('dental: the filling plays in numbered steps, its line of the list lit (owner photo 12)', len(fs[0]) > 20 and fs[1], str(fs))
    nm = await pg.evaluate("""(() => { const v = MQSTAGE.stage.views.find(x => x.id === 'filling'), b = v.box.getBoundingClientRect(), out = new Set();
      for (let y = 0.15; y < 0.95; y += 0.06) for (let x = 0.15; x < 0.9; x += 0.08) { v.cv.dispatchEvent(new PointerEvent('pointerdown', { clientX: b.left + b.width * x, clientY: b.top + b.height * y, bubbles: true }));
        v.cv.dispatchEvent(new PointerEvent('pointerup', { clientX: b.left + b.width * x, clientY: b.top + b.height * y, bubbles: true })); const t = v.tip; if (!t.hidden) out.add(t.querySelector('b').textContent); }
      return [...out]; })()""")
    check('dental: touching a part of the 3D tooth names it (owner photo 10)', 'Dentin' in nm and any(x in nm for x in ('Milk (gingiva)', 'Alveolyar suyak')), str(nm))
    await pg.click('#t-implant [data-vt="2"]'); await pg.wait_for_timeout(100)
    check('dental: the 2D tab shows the drawing in every card', await pg.evaluate("[...document.querySelectorAll('figure.anim')].every(f => f.dataset.v === '2') && getComputedStyle(document.querySelector('#t-implant figure.anim > svg')).display !== 'none'"))
    t1 = await pg.evaluate("document.querySelector('#t-implant figure.anim > svg').getCurrentTime()")
    try: await pg.wait_for_function(f"document.querySelector('#t-implant figure.anim > svg').getCurrentTime() > {t1}", timeout=10000)
    except Exception: pass
    check('dental: the open card\'s 2D picture moves', await pg.evaluate("document.querySelector('#t-implant figure.anim > svg').getCurrentTime()") > t1)
    await pg.click('#t-implant [data-vt="3"]'); await pg.click('[data-s="dis"]'); await pg.click('#d-perio summary'); await pg.click('#d-perio summary'); await pg.wait_for_timeout(200)
    check('dental: one section at a time, ‹ › go through them (owner: no long scrolling page)', await pg.evaluate("document.querySelectorAll('#main section.on').length === 1 && document.querySelector('#main section.on').id === 'dis'"))
    await pg.click('[data-sn="1"]'); await pg.wait_for_timeout(100)
    check('dental: › opens the next section', await pg.evaluate("document.querySelector('#main section.on').id === 'treat' && location.hash === '#treat'"))
    await pg.click('[data-s="quiz"]'); await pg.click('#quizB [data-o="1"]'); await pg.wait_for_timeout(100)
    check('dental: the quiz marks the answer', await pg.locator('#quizB .ok').count() == 1)
    for lang, word in (('ru', 'Пульпит'), ('en', 'Pulpitis')):
        await pg.click(f'#langs [data-l={lang}]'); await pg.wait_for_timeout(200)
        check(f'dental ({lang}): the page is translated', word in await pg.text_content('#main'))
    await pg.click('#langs [data-l=uz]')
    check('dental: links to the 3D organ library and the body; no maths link', await pg.get_attribute('#libA', 'href') == 'organs.html#mouth' and await pg.evaluate("!document.getElementById('mathA')"))
    check('no JavaScript errors (dental)', not errs, str(errs[:3])); await pg.close()
    ph = await b.new_page(viewport={'width': 390, 'height': 844}, device_scale_factor=1); await ph.route('**/*', route)
    await ph.goto(DENTAL_URL, wait_until='domcontentloaded'); await ph.wait_for_timeout(500)
    check('dental (phone): no sideways scrolling', await ph.evaluate("document.documentElement.scrollWidth - innerWidth") <= 1)
    await ph.close()

BIOLOGY_URL = 'file://' + ROOT + '/dist/biology.html'
async def biology(b):
    # the biology explorer (dist/biology.html, owner 2026-12-21): courses by year in the maths layout, theory as slides, 3D drawings
    pg = await b.new_page(viewport={'width': 1366, 'height': 800}); errs = []
    pg.on('pageerror', lambda e: errs.append(str(e))); await pg.route('**/*', route)
    await pg.goto(BIOLOGY_URL + '#bot1.1', wait_until='domcontentloaded'); await pg.wait_for_timeout(500)
    n = await pg.evaluate("BIO.courses.map(c => c.id + ':' + c.topics.length).join(' ')")
    check('biology: 6 courses (Botanika 12 + 12, anatomy 12, teaching 10 + 12, dentistry 24; owner: no cytology or genetics, no general history of education)', n == 'bot1:12 bot2:12 oan:12 met1:10 met2:12 dent:24', n)
    check('biology: the list groups the courses by year', await pg.locator('#list .yr').count() == 4 and await pg.locator('#list .ti').count() == 12)
    check('biology: a topic opens with "why" alone; no practice mission', await pg.evaluate("[...document.querySelectorAll('#panes .pane')].map(p => p.dataset.m).join() === 'why' && [...document.querySelectorAll('#missions .ms')].map(b => b.dataset.m).join() === 'why,th,dr'"))
    await pg.click('#missions [data-plus="th"]'); await pg.wait_for_timeout(300)
    check('biology: "+" puts theory beside it', await pg.evaluate("[...document.querySelectorAll('#panes .pane')].map(p => p.dataset.m).join()") == 'why,th')
    await pg.set_viewport_size({'width': 1366, 'height': 560}); await pg.wait_for_timeout(400)
    pages = await pg.evaluate("BIOX.PG.n")
    check('biology: the theory is cut into pages on a short screen, with ‹ ›', pages > 1 and await pg.locator('#panes .snav .sx').count() == 1, str(pages))
    for _ in range(pages): await pg.click('#panes .sx'); await pg.wait_for_timeout(150)
    check('biology: › past the last page opens the next topic', await pg.evaluate("BIOX.ST.k === 1 && location.hash === '#bot1.2'"))
    await pg.set_viewport_size({'width': 1366, 'height': 800})
    await pg.click('#list .ti >> nth=0'); await pg.click('#missions [data-m="dr"]')
    await pg.wait_for_function("window.MQDRAW && MQDRAW.plant && MQDRAW.plant.cur === 'real:cell' && document.querySelectorAll('#stg .pl').length >= 6", timeout=90000)
    rl = await pg.evaluate("[...document.querySelectorAll('#stg .pl')].map(e => e.textContent)")
    check('biology: the drawing opens on the real 3D plant cell, its labels pinned to its parts (owner: "real plants, not generated")', 'Xloroplast' in rl and 'Yadrocha' in rl and 'Oliver' in await pg.inner_text('#stg .crd'), str(rl))
    # the labels follow the camera while it settles on the model: wait (up to 5 s) until every label is inside, then measure
    try: await pg.wait_for_function("(() => { const s = document.querySelector('#stg').getBoundingClientRect(); return [...document.querySelectorAll('#stg .pl')].every(e => { const r = e.getBoundingClientRect(); return r.left >= s.left - 1 && r.right <= s.right + 1 && r.top >= s.top - 1 && r.bottom <= s.bottom + 1; }); })()", timeout=5000)
    except Exception: pass
    w = await pg.evaluate("(() => { const s = document.querySelector('#stg').getBoundingClientRect(); return [...document.querySelectorAll('#stg .pl')].every(e => { const r = e.getBoundingClientRect(); return r.left >= s.left - 1 && r.right <= s.right + 1 && r.top >= s.top - 1 && r.bottom <= s.bottom + 1; }); })()")
    check('biology: no label runs past the drawing (owner photo, 2026-12-22)', w)
    await pg.click('#stg [data-pv="sx"]'); await pg.wait_for_function("MQDRAW.plant.cur === 'cell'", timeout=60000); await pg.wait_for_timeout(400)
    lb = await pg.evaluate("[...document.querySelectorAll('#stg .pl')].map(e => e.textContent)")
    check('biology: the 3D plant cell is drawn with its 11 labels', len(lb) == 11 and 'Yadro' in lb and 'Xloroplast' in lb, str(lb))
    # the right panel (owner photos 2026-12-22): what happens, the parts list; a part pressed is described and lit
    check('biology: the right panel says what is happening and lists the parts', len(await pg.inner_text('#dsec .ovw')) > 40 and await pg.locator('#dsec [data-pt]').count() == 11)
    await pg.click('#dsec [data-pt="chl"]'); await pg.wait_for_timeout(300)
    check('biology: a part pressed in the list is described and its label lit', 'fotosintez' in (await pg.inner_text('#dsec .pinfo')).lower() and await pg.locator('#stg .pl.on').count() == 1)
    await pg.click('#stg [data-fl="2"]'); await pg.wait_for_timeout(500)
    check('biology: the drawing has a 2D view', await pg.evaluate("MQDRAW.plant.flat") is True)
    await pg.click('#stg [data-fl="3"]'); await pg.wait_for_timeout(300)
    ids = await pg.evaluate("MQDRAW.plant.ids"); sc = await pg.evaluate("[...new Set(BIO.courses.flatMap(c => c.topics).map(t => t.scene).filter(Boolean))]")
    check('biology: every 3D scene of a topic exists', all(x in ids for x in sc) and len(sc) >= 14, str([x for x in sc if x not in ids]))
    await pg.click('#langs [data-l=ru]'); await pg.wait_for_timeout(300)
    check('biology (ru): the page and the labels are translated', 'Ядро' in await pg.evaluate("[...document.querySelectorAll('#stg .pl')].map(e => e.textContent).join()") and 'Растительная клетка' in await pg.inner_text('#hd'))
    await pg.click('#langs [data-l=uz]'); await pg.click('#stg [data-pv="real"]')
    await pg.evaluate("location.hash = '#bot2.12'"); await pg.wait_for_timeout(200); await pg.click('#missions [data-m="dr"]')
    await pg.wait_for_function("MQDRAW.plant.cur === 'real:maizescan' && document.querySelectorAll('#stg .pl').length >= 1", timeout=120000)
    check('biology: a family topic has one button per real plant, shown one at a time (Poales: maize, date palm, cattail)', await pg.locator('#stg .rch button').count() == 3 and 'Zea' in await pg.inner_text('#stg .crd') and 'Typha' not in await pg.inner_text('#stg .crd'))
    await pg.click('#stg .rch [data-rm="2"]'); await pg.wait_for_function("MQDRAW.plant.cur === 'real:cattail'", timeout=120000)
    check('biology: the plant button shows that plant and its credit', 'Typha' in await pg.inner_text('#stg .crd') and await pg.locator('#stg .rch button.on').count() == 1)
    await pg.click('#stg .rch [data-rm="0"]')
    await pg.evaluate("location.hash = '#bot1.2'"); await pg.wait_for_timeout(200); await pg.click('#missions [data-m="dr"]'); await pg.wait_for_timeout(300)
    await pg.wait_for_function("MQDRAW.plant.cur === 'real:mit1'", timeout=90000)
    check('biology: mitosis shows its 9 stage models as numbered slides with their texts', await pg.locator('#stg .rch button:not(.nv)').count() == 9 and await pg.locator('#dsec .stp [data-rm]').count() == 9)
    await pg.click('#dsec .stp [data-rm="4"]')
    await pg.wait_for_function("MQDRAW.plant.cur === 'real:mit5' && document.querySelectorAll('#stg .pl').length > 0", timeout=90000)
    check('biology: a stage pressed shows its model (metaphase)', 'Metafaza' in await pg.inner_text('#stg .rch .snm'))
    await pg.evaluate("location.hash = '#bot1.12'"); await pg.wait_for_timeout(200); await pg.click('#missions [data-m="dr"]'); await pg.wait_for_timeout(300)
    await pg.click('#stg [data-pv="sx"]'); await pg.wait_for_function("MQDRAW.plant.cur === 'fern'", timeout=30000)
    check('biology: the fern and moss plate lists its 12 life-cycle stages', await pg.locator('#dsec [data-st]').count() == 12)
    await pg.click('#dsec [data-st="3"]')
    # the step is set by the next frame drawn, which a slow runner can take more than a few hundred ms to draw
    try: await pg.wait_for_function("MQDRAW.plant.step === 3", timeout=10000)
    except Exception: pass
    check('biology: a stage pressed jumps the animation there', await pg.evaluate("MQDRAW.plant.step") == 3, str(await pg.evaluate("MQDRAW.plant.step")))
    await pg.evaluate("location.hash = '#bot2.8'"); await pg.wait_for_timeout(200); await pg.click('#missions [data-m="th"]'); await pg.wait_for_timeout(200)
    check('biology: Botanika module 2 follows the program (lecture 8: Rosidae, its families first)', 'Rosidae' in await pg.inner_text('#hd') and 'Rosaceae' in await pg.inner_text('#panes'), await pg.inner_text('#hd'))
    await pg.evaluate("location.hash = '#oan.3'"); await pg.wait_for_timeout(200); await pg.click('#missions [data-m="dr"]')
    check('biology: an anatomy topic draws the 3D body with its organs', await pg.get_attribute('#panes iframe', 'src') == 'body.html#t3')
    await pg.evaluate("location.hash = '#dent.2'"); await pg.wait_for_timeout(200); await pg.click('#missions [data-m="dr"]')
    await pg.wait_for_function("MQDRAW.dent && MQDRAW.dent.cur === 'caries'", timeout=60000)
    check('biology: dentistry is a course; a disease draws its 3D scene, 2D on a tab', await pg.locator('#stg [data-vt="2"]').count() == 1)
    await pg.evaluate("location.hash = '#met1.1'"); await pg.wait_for_timeout(200)
    check('biology: a teaching-methods topic has why and theory only', await pg.evaluate("[...document.querySelectorAll('#missions .ms')].map(b => b.dataset.m).join()") == 'why,th')
    check('no JavaScript errors (biology)', not errs, str(errs[:3])); await pg.close()
    ph = await b.new_page(viewport={'width': 390, 'height': 844}, device_scale_factor=1); await ph.route('**/*', route)
    await ph.goto(BIOLOGY_URL + '#bot1.5', wait_until='domcontentloaded'); await ph.wait_for_timeout(500)
    check('biology (phone): no sideways scrolling; the list opens from ☰', await ph.evaluate("document.documentElement.scrollWidth - innerWidth") <= 1
          and await ph.evaluate("getComputedStyle(document.getElementById('side')).transform") != 'none')
    await ph.click('#tog'); await ph.wait_for_timeout(400)
    check('biology (phone): ☰ shows the topic list', await ph.evaluate("document.body.classList.contains('side')"))
    await ph.close()

HISTORY_URL = 'file://' + ROOT + '/dist/history.html'
async def history(b):
    # the History subject (dist/history.html, owner 2026-12-22): Globallashuv and YOT in the maths layout; every scene plays as
    # steps with the caption under the picture, in 3D (2D only when WebGL is missing); battles are animated
    pg = await b.new_page(viewport={'width': 1366, 'height': 800}); errs = []
    pg.on('pageerror', lambda e: errs.append(str(e))); await pg.route('**/*', route)
    await pg.goto(HISTORY_URL + '#glob.1', wait_until='domcontentloaded'); await pg.wait_for_timeout(500)
    n = await pg.evaluate("HIST.courses.map(c => c.id + ':' + c.topics.length).join(' ')")
    check('history: two courses, Globallashuv 15 topics and YOT 12', n == 'glob:15 yot:12', n)
    bad = await pg.evaluate("HIST.courses.flatMap(c => c.topics).filter(t => !(t.th.length >= 3 && t.quiz.length >= 4 && t.sc.length >= 1 && t.why.uz && t.why.ru && t.why.en)).map(t => t.id)")
    check('history: every topic has a why, at least 3 theory slides, a scene and 4 quiz questions, in three languages', not bad, str(bad))
    rep = await pg.evaluate("HIST.courses.map(c => { const u = {}; c.topics.forEach(t => t.sc.forEach(s => { if (s.style) { const k = s.k + ':' + s.style; u[k] = (u[k] || 0) + 1; } })); return Object.entries(u).filter(([k, v]) => v > 2).map(([k]) => c.id + ' ' + k); }).flat()")
    nst = await pg.evaluate("HIST.courses.flatMap(c => c.topics.flatMap(t => t.sc)).filter(s => s.k !== 'bat' && s.k !== 'parl' && !s.style).length")
    check('history: every scene has its own look, none used more than twice in a course (owner: no repeating designs)', not rep and nst == 0, f'{rep} unstyled={nst}')
    check('history: a topic opens with "why" alone; missions why, theory, animation, quiz', await pg.evaluate("[...document.querySelectorAll('#panes .pane')].map(p => p.dataset.m).join() === 'why' && [...document.querySelectorAll('#missions .ms')].map(b => b.dataset.m).join() === 'why,th,dr,qz'"))
    await pg.click('#missions [data-plus="th"]'); await pg.wait_for_timeout(300)
    check('history: "+" puts theory beside it', await pg.evaluate("[...document.querySelectorAll('#panes .pane')].map(p => p.dataset.m).join()") == 'why,th')
    await pg.set_viewport_size({'width': 1366, 'height': 560}); await pg.wait_for_timeout(400)
    pages = await pg.evaluate("HISTX.PG.n")
    check('history: the theory is cut into pages on a short screen, with ‹ ›', pages > 1, str(pages))
    for _ in range(pages): await pg.click('#panes .sx'); await pg.wait_for_timeout(150)
    check('history: › past the last page opens the next topic', await pg.evaluate("HISTX.ST.k === 1 && location.hash === '#glob.2'"))
    await pg.set_viewport_size({'width': 1366, 'height': 800})
    await pg.click('#missions [data-m="dr"]')
    await pg.wait_for_function("HISTX.stage && HISTX.stage.n > 0", timeout=60000); await pg.wait_for_timeout(600)
    cap = await pg.evaluate("(() => { const s = document.querySelector('#stg').getBoundingClientRect(), c = document.querySelector('#cap').getBoundingClientRect(); return c.top >= s.bottom - 1; })()")
    check('history: the caption sits under the picture, never over it (owner: text hid the animation)', cap)
    t1 = await pg.inner_text('#cap .ttl'); await pg.click('#cap .fw'); await pg.wait_for_timeout(500)
    check('history: ▶▶ moves to the next step and its caption', await pg.evaluate("HISTX.stage.i") == 1 and await pg.inner_text('#cap .ttl') != t1)
    check('history: the right panel lists all the steps of the topic, one animation (owner: one animation per topic, as slides)', await pg.locator('#dsec [data-st]').count() == await pg.evaluate("HISTX.ALL().length"))
    check('history: 3D only, no 2D switch (owner 2026-12-23: "remove 2D designs entirely from history")', await pg.locator('#stg [data-vt]').count() == 0 and await pg.evaluate("document.querySelector('#stg').dataset.v === '3'"))
    bx = await pg.evaluate("(()=>{const r=document.querySelector('#stg').getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2]})()")
    i0 = await pg.evaluate("HISTX.stage.i"); await pg.mouse.move(*bx); await pg.mouse.down(); await pg.mouse.move(bx[0] + 200, bx[1] + 30, steps=6); await pg.mouse.up(); await pg.wait_for_timeout(400)
    check('history: dragging the scene keeps the step (owner 2026-12-23: zooming sent the slide back)', await pg.evaluate("HISTX.stage.i") == i0)
    # the battles (YOT 10): four choreographies, each with its steps
    await pg.evaluate("location.hash = '#yot.10'"); await pg.wait_for_timeout(200); await pg.click('#missions [data-m="dr"]')
    await pg.wait_for_function("HISTX.stage && HISTX.stage.n > 0", timeout=60000)
    check('history: YOT 10 has four battles (Polytimetus, the Indus, Shirak, Ankara) and a timeline, in one list of steps', await pg.locator('#dsec .scg').count() == 5
          and 'politimet' in (await pg.inner_text('#dsec')).lower())
    for i, nst in enumerate([6, 5, 4, 4]):
        k = await pg.evaluate(f"HISTX.OFF({i})") + nst - 1
        await pg.click(f'#dsec [data-st="{k}"]'); await pg.wait_for_timeout(300); await pg.wait_for_function("HISTX.stage && HISTX.stage.n > 0", timeout=60000); await pg.wait_for_timeout(1900)
        check(f'history: battle {i + 1} plays all {nst} steps', await pg.evaluate("HISTX.stage.n") == nst and await pg.evaluate("HISTX.stage.i") == nst - 1)
        if i == 0: await pg.screenshot(path=ROOT + '/.shots/history_battle.png')
    # the quiz
    await pg.click('#missions [data-m="qz"]'); await pg.wait_for_timeout(200)
    nq = await pg.locator('#panes .qq').count()
    for i in range(nq): await pg.click(f'#panes .qq >> nth={i} >> button >> nth=0'); await pg.wait_for_timeout(60)
    check('history: the quiz explains each answer and gives a score', await pg.locator('#panes .qq.done').count() == nq and 'To\'g\'ri' in await pg.inner_text('#panes .score'))
    await pg.click('#langs [data-l=ru]'); await pg.wait_for_timeout(300)
    check('history (ru): the page is translated', 'История' in await pg.inner_text('#side') and 'герои' in (await pg.inner_text('#hd')).lower(), await pg.inner_text('#hd'))
    await pg.click('#langs [data-l=uz]')
    # every scene of every topic mounts and plays its last step without errors
    scs = await pg.evaluate("HIST.courses.flatMap(c => c.topics.map((t, k) => [c.id, k, t.sc.length]))")
    await pg.click('#missions [data-m="dr"]')
    for cid, k, ns in scs:
        await pg.evaluate(f"location.hash = '#{cid}.{k + 1}'"); await pg.wait_for_timeout(80)
        for si in range(ns):
            await pg.evaluate(f"HISTX.ST.sc = {si}; HISTX.openM('dr')"); await pg.wait_for_function("HISTX.stage && HISTX.stage.n > 0", timeout=60000)
            await pg.evaluate("HISTX.goStep(HISTX.stage.n - 1)"); await pg.wait_for_timeout(120)
    check('history: all scenes of all 27 topics play to their last step', not errs, str(errs[:3]))
    check('no JavaScript errors (history)', not errs, str(errs[:3])); await pg.close()
    ph = await b.new_page(viewport={'width': 390, 'height': 844}, device_scale_factor=1); await ph.route('**/*', route)
    await ph.goto(HISTORY_URL + '#yot.4', wait_until='domcontentloaded'); await ph.wait_for_timeout(500)
    check('history (phone): no sideways scrolling', await ph.evaluate("document.documentElement.scrollWidth - innerWidth") <= 1)
    await ph.close()

async def touch_board(b):
    """Classroom touch boards (owner's tutor, 2026-12-22): a 1920 x 1080 touch screen, real touch events, no mouse."""
    async def drag(cdp, x0, y0, x1, y1, n=12):
        await cdp.send('Input.dispatchTouchEvent', {'type': 'touchStart', 'touchPoints': [{'x': x0, 'y': y0}]})
        for i in range(1, n + 1):
            await cdp.send('Input.dispatchTouchEvent', {'type': 'touchMove', 'touchPoints': [{'x': x0 + (x1 - x0) * i / n, 'y': y0 + (y1 - y0) * i / n}]}); await asyncio.sleep(0.02)
        await cdp.send('Input.dispatchTouchEvent', {'type': 'touchEnd', 'touchPoints': []})
    ctx = await b.new_context(viewport={'width': 1920, 'height': 1080}, has_touch=True)
    pg = await ctx.new_page(); errs = []; pg.on('pageerror', lambda e: errs.append(str(e))); await pg.route('**/*', route)
    await pg.goto(URL + '#1.1'); await pg.wait_for_timeout(2500); cdp = await ctx.new_cdp_session(pg)
    check('board: the page sees a touch screen (coarse pointer, no hover)', await pg.evaluate("matchMedia('(pointer:coarse)').matches && !matchMedia('(hover:hover)').matches"))
    check('board: no old-browser bar in a current browser', await pg.locator('#mqOld').count() == 0)
    await pg.tap('.ms[data-m="why"] .ch'); await pg.wait_for_timeout(600)
    check('board: a tap on a mission card opens it', await pg.evaluate("[...document.querySelectorAll('.pane.on')].map(p => p.dataset.m).join()") == 'dz')
    r = await pg.evaluate("(() => { const c = document.querySelector('#stage canvas').getBoundingClientRect(); return [c.x, c.y, c.width, c.height]; })()")
    s0 = await pg.evaluate("MQ3.stage.snapshot()"); x, y = r[0] + r[2] * .2, r[1] + r[3] * .5
    await drag(cdp, x, y, x + 300, y + 60); await pg.wait_for_timeout(400)
    check('board: a finger drag turns the 3D drawing', s0 != await pg.evaluate("MQ3.stage.snapshot()"))
    h = (await pg.evaluate("MQ3.stage.handlePts().filter(h => h.inside)") or [None])[0]; p0 = await pg.evaluate("JSON.stringify(MQ3.stage.params)")
    if check('board: the drawing has a handle on screen', h):
        await drag(cdp, h['x'], h['y'], h['x'] + 120, h['y'] - 80); await pg.wait_for_timeout(400)
        check('board: a finger drags a handle', p0 != await pg.evaluate("JSON.stringify(MQ3.stage.params)"))
    sl = await pg.evaluate("(() => { const e = document.querySelector('#params input[type=range]'); const r = e.getBoundingClientRect(); return [r.x, r.y, r.width, r.height, e.value]; })()")
    await drag(cdp, sl[0] + sl[2] * .2, sl[1] + sl[3] / 2, sl[0] + sl[2] * .85, sl[1] + sl[3] / 2); await pg.wait_for_timeout(300)
    check('board: a finger moves a slider', await pg.evaluate("document.querySelector('#params input[type=range]').value") != sl[4])
    await pg.tap('#list .ti >> nth=3'); await pg.wait_for_timeout(800)
    check('board: a tap in the topic list opens the topic', await pg.evaluate("location.hash") != '#1.1')
    check('board: no page errors', not errs, errs)
    # the body page with a finger: a tap chooses an organ, a drag turns the body
    await pg.goto(BODY_URL); await pg.wait_for_function("window.BODY", timeout=60000); await pg.wait_for_timeout(8000)
    r = await pg.evaluate("(() => { const c = document.querySelector('canvas').getBoundingClientRect(); return [c.x, c.y, c.width, c.height]; })()")
    cx, cy = r[0] + r[2] / 2, r[1] + r[3] * .42
    await pg.touchscreen.tap(cx, cy); await pg.wait_for_timeout(800)
    check('board: a tap on the body chooses a part', await pg.evaluate("!!BODY.ST.sel"))
    az = await pg.evaluate("BODY.controls.getAzimuthalAngle()"); await drag(cdp, cx - 200, cy, cx + 150, cy); await pg.wait_for_timeout(500)
    check('board: a finger drag turns the body', abs(az - await pg.evaluate("BODY.controls.getAzimuthalAngle()")) > .05)
    # owner, 2026-12-28: every subject must work by touch on the digital boards
    # the maths "?" beside a readout: a tap opens its explanation (the browser's mouseover/mouseout after a tap must not shut it),
    # and so does a tap just beside it (app/web/touch.js: small controls take taps that land within 14 px)
    await pg.goto(URL + '#1.1'); await pg.wait_for_timeout(2500)
    q = await pg.evaluate("(() => { const e = [...document.querySelectorAll('button.qm')].find(e => e.getBoundingClientRect().width); const r = e.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2, r.right]; })()")
    gp = "(() => { const g = document.getElementById('gpop'); return !!g && g.style.display === 'block'; })()"
    await pg.touchscreen.tap(q[0], q[1]); await pg.wait_for_timeout(500)
    check('board: a tap on "?" opens the explanation of the symbol', await pg.evaluate(gp))
    await pg.touchscreen.tap(12, 1068); await pg.wait_for_timeout(400)
    check('board: a tap elsewhere closes it', not await pg.evaluate(gp))
    await pg.touchscreen.tap(q[2] + 9, q[1]); await pg.wait_for_timeout(500)
    check('board: a tap 9 px beside the small "?" still opens it', await pg.evaluate(gp))
    # Physics: the theory slides by touch, a tap on a picture of the teacher's presentation opens it full screen, a tap closes it
    await pg.goto(PHYSICS_URL + '#s1.1'); await pg.wait_for_timeout(2500)
    await pg.tap('#missions [data-m="th"]'); await pg.wait_for_timeout(800)
    for _ in range(8):
        if await pg.locator('#panes .pb.th .blk:not(.pgh) img[data-zoom]').count(): break
        await pg.tap('#panes .pb.th .sx'); await pg.wait_for_timeout(300)
    if check('physics board: the theory pages turn by touch to a picture', await pg.locator('#panes .pb.th .blk:not(.pgh) img[data-zoom]').count() > 0):
        await pg.locator('#panes .pb.th .blk:not(.pgh) img[data-zoom]').first.tap(); await pg.wait_for_timeout(500)
        check('physics board: a tap on the picture opens it full screen', await pg.locator('#zoomV').count() == 1)
        sc = "(() => { const m = /scale\\(([\\d.]+)\\)/.exec(document.querySelector('#zoomV img').style.transform); return m ? +m[1] : 0; })()"
        await pg.mouse.move(960, 480); await pg.mouse.wheel(0, -400); await pg.wait_for_timeout(200); s1 = await pg.evaluate(sc)
        check('full-screen picture: the mouse wheel zooms it in', s1 > 1.2, s1)
        await pg.keyboard.down('Control'); await pg.mouse.wheel(0, -100); await pg.keyboard.up('Control'); await pg.wait_for_timeout(200); s2 = await pg.evaluate(sc)
        check('full-screen picture: Ctrl + wheel zooms the picture (not the page)', s2 > s1, (s1, s2))
        await pg.locator('#zoomV .zf').click(); await pg.wait_for_timeout(150)
        check('full-screen picture: 100% puts it back', await pg.evaluate(sc) == 1)
        cdp = await pg.context.new_cdp_session(pg)   # a two-finger pinch on the board
        tp = lambda pts: [{'x': x, 'y': y, 'id': i} for i, (x, y) in enumerate(pts)]
        await cdp.send('Input.dispatchTouchEvent', {'type': 'touchStart', 'touchPoints': tp([(900, 480), (1020, 480)])})
        for k in range(1, 9): await cdp.send('Input.dispatchTouchEvent', {'type': 'touchMove', 'touchPoints': tp([(900 - 22 * k, 480), (1020 + 22 * k, 480)])})
        await cdp.send('Input.dispatchTouchEvent', {'type': 'touchEnd', 'touchPoints': []}); await pg.wait_for_timeout(200)
        check('full-screen picture: two fingers pinch it bigger', await pg.evaluate(sc) > 1.5, await pg.evaluate(sc))
        await pg.locator('#zoomV .zf').click(); await pg.wait_for_timeout(450)
        await pg.touchscreen.tap(960, 1060); await pg.wait_for_timeout(400)
        check('physics board: a tap closes the full-screen picture', await pg.locator('#zoomV').count() == 0)
    # History: the steps of the animation move with a tap
    await pg.goto(HISTORY_URL + '#glob.1'); await pg.wait_for_timeout(2000)
    await pg.tap('#missions [data-m="dr"]'); await pg.wait_for_function("HISTX.stage && HISTX.stage.n > 0", timeout=90000); await pg.wait_for_timeout(1200)
    i0 = await pg.evaluate("HISTX.stage.i"); await pg.tap('#cap .fw'); await pg.wait_for_timeout(800)
    check('history board: a tap on ▶▶ moves to the next step', await pg.evaluate("HISTX.stage.i") == i0 + 1)
    # the PC builder: in the test a tap on a part card takes it into the hand; with no right button, a button puts it down
    await pg.goto(PC_URL); await pg.wait_for_timeout(9000)
    await pg.tap('#modes button[data-m="test"]'); await pg.wait_for_timeout(1500)
    await pg.locator('#plist .pt[data-p="ram"]').tap(); await pg.wait_for_timeout(600)
    if check('pc board: a tap on a part card takes it into the hand, with a "put it down" button', await pg.evaluate("document.body.classList.contains('holding')") and await pg.locator('#putdown').count() == 1):
        await pg.tap('#putdown'); await pg.wait_for_timeout(500)
        check('pc board: the button puts the part down', not await pg.evaluate("document.body.classList.contains('holding')") and await pg.locator('#putdown').count() == 0)
    check('board: no page errors on the subject pages', not errs, errs)
    await ctx.close()
    # an old browser (no import maps): the page says so instead of looking dead
    pg = await b.new_page(viewport={'width': 1280, 'height': 800}); await pg.route('**/*', route)
    await pg.add_init_script("HTMLScriptElement.supports = () => false")
    await pg.goto(URL + '#1.1'); await pg.wait_for_timeout(800)
    check('old browser: a bar says the browser cannot run the page, with the screen check', await pg.locator('#mqOld a[href="check.html"]').count() == 1)
    await pg.close()
    pg = await b.new_page(viewport={'width': 1280, 'height': 800}); errs = []; pg.on('pageerror', lambda e: errs.append(str(e))); await pg.route('**/*', route)
    await pg.goto('file://' + ROOT + '/dist/check.html'); await pg.wait_for_timeout(500)
    check('screen check page: browser table and the touch pad', await pg.locator('#tab tr').count() > 10 and await pg.locator('#pad').count() == 1 and not errs, errs)
    await pg.close()


PHYSICS_URL = 'file://' + ROOT + '/dist/physics.html'
PC_URL = 'file://' + ROOT + '/dist/pc.html'
async def physics(b):
    # the Physics subject (dist/physics.html): each lecture is an open textbook on a desk; the left page holds the formula of the
    # step and a question under a flap, a pencil-sketch apparatus animates on the right page, step by step
    pg = await b.new_page(viewport={'width': 1366, 'height': 800}); errs = []
    pg.on('pageerror', lambda e: errs.append(str(e))); await pg.route('**/*', route)
    await pg.goto(PHYSICS_URL + '#s1.1', wait_until='domcontentloaded'); await pg.wait_for_timeout(500)
    n = await pg.evaluate("PHYS.courses.map(c => c.id + ':' + c.topics.length).join(' ')")
    check('physics: semester 1 has its 18 lectures and semester 2 its 12', n == 's1:18 s2:12', n)
    bad = await pg.evaluate("PHYS.courses.flatMap(c => c.topics).filter(t => !(t.th.length >= 4 && t.ex.length >= 3 && t.quiz.length >= 5 && t.why.uz && t.why.ru && t.why.en && t.sc && t.sc.st.length)).map(t => t.id)")
    check('physics: every lecture has a why, theory slides, worked examples, a quiz and an apparatus, in three languages', not bad, str(bad))
    check('physics: a lecture opens with "why" alone; missions why, theory, drawing, examples, quiz', await pg.evaluate("[...document.querySelectorAll('#panes .pane')].map(p => p.dataset.m).join() === 'why'")
          and await pg.evaluate("[...document.querySelectorAll('#missions .ms')].length") >= 4)
    await pg.click('#missions [data-m="dr"]')
    await pg.wait_for_function("PHYSX.stage && PHYSX.stage.n > 0", timeout=90000); await pg.wait_for_timeout(800)
    # every apparatus mounts, has as many steps as its lecture, and plays its last step without an error
    res = []
    for ci, k in await pg.evaluate("PHYS.courses.flatMap((c, ci) => c.topics.map((t, k) => [ci, k]))"):
        await pg.evaluate(f"PHYSX.go({ci}, {k}, true)"); await pg.wait_for_function("PHYSX.stage && PHYSX.stage.n > 0", timeout=60000)
        await pg.wait_for_timeout(300); r = await pg.evaluate("[PHYSX.stage.n, PHYSX.stage.an]")
        await pg.evaluate("PHYSX.goG(PHYSX.stage.n - 1)"); await pg.wait_for_timeout(500)
        if r[0] != r[1]: res.append(f'{ci}.{k + 1}:{r}')
    check('physics: every apparatus has as many steps as its lecture and plays them all', not res, str(res))
    check('physics: no page errors in any apparatus', not errs, str(errs[:3]))
    await pg.evaluate("PHYSX.go(0, 0, true)"); await pg.wait_for_function("PHYSX.stage && PHYSX.stage.n > 0", timeout=60000)
    t1 = await pg.inner_text('#cap .ttl'); await pg.click('#cap .fw'); await pg.wait_for_timeout(500)
    check('physics: ▶▶ moves to the next step and its caption', await pg.evaluate("PHYSX.stage.i") == 1 and await pg.inner_text('#cap .ttl') != t1)
    for i, w in ((1, 'Зачем'), (2, 'Why'), (0, 'Nima uchun')):
        await pg.locator('#langs button').nth(i).click(); await pg.wait_for_timeout(400)
        check(f'physics: the language bar switches the page ({w})', w.lower() in (await pg.inner_text('#missions')).lower())
    await pg.close()

async def pc_builder(b):
    # the PC builder (owner 2026-12-29, MAT-26): Dars opens at step 01, Ta'mirlash (Repair) is a built PC with one fault to find
    # and fix, and the end of the lesson shows how the PC works (power, data, the air through the case)
    pg = await b.new_page(viewport={'width': 1600, 'height': 950}); errs = []; pg.on('pageerror', lambda e: errs.append(str(e))); await pg.route('**/*', route)
    await pg.goto(PC_URL); await pg.wait_for_function("document.getElementById('load').style.display === 'none'", timeout=120000); await pg.wait_for_timeout(800)
    st = await pg.evaluate("[MQPCX.S.mode, MQPCX.S.step, [...document.querySelectorAll('#modes button')].map(b => b.dataset.m)]")
    check('pc: the page opens on Dars at step 01; the modes are Dars, Repair, Test', st[0] == 'learn' and st[1] == 0 and st[2] == ['learn', 'fix', 'test'], st)
    await pg.click('#modes [data-m="fix"]')
    # the POST log is written line by line; a slow runner needs longer than a fast one, so wait for the line itself
    try: await pg.wait_for_function("MQPCX.S.log.some(l => /ERROR/.test(l[0]))", timeout=30000)
    except Exception: pass
    log = await pg.evaluate("MQPCX.S.log.map(l => l[0]).join(' | ')")
    check('pc repair: the built PC with a fault shows its signs in the log at power-on', 'ERROR' in log and await pg.locator('#slist .si.on').count() == 1, log[:200])
    lever = await pg.evaluate("MQPCX.ST.lever")
    await pg.evaluate("MQPCX.fixTry('click:lever')"); await pg.wait_for_timeout(300)
    check('pc repair: a part that is fine is left alone', await pg.evaluate("MQPCX.ST.lever") == lever and not await pg.evaluate("MQPCX.RP.ok"))
    for a in await pg.evaluate("MQPCX.PC.faults[MQPCX.RP.i].acts"): await pg.evaluate(f"MQPCX.fixTry({a!r})"); await pg.wait_for_timeout(700)
    try: await pg.wait_for_function("MQPCX.RP.ok && MQPCX.ST.booted", timeout=30000)
    except Exception: pass
    check('pc repair: fixing the fault starts the computer and marks it fixed', await pg.evaluate("MQPCX.RP.ok && MQPCX.ST.booted && MQPCX.RP.fixed.size >= 1"))
    await pg.click('#modes [data-m="learn"]'); await pg.wait_for_timeout(800)
    await pg.evaluate("MQPCX.startShow()")
    # a scene lasts 6,5 s of the show's own clock; on a slow runner that is longer on the wall clock
    try: await pg.wait_for_function("MQPCX.SHOW && MQPCX.SHOW.k >= 1", timeout=40000)
    except Exception: pass
    sh = await pg.evaluate("[MQPCX.SHOW && MQPCX.SHOW.k, document.querySelector('.shcap') && document.querySelector('.shcap').textContent]")
    check('pc: the show of how the PC works plays scene by scene with a caption', sh[0] == 1 and sh[1] and '2/6' in sh[1], sh)
    await pg.evaluate("MQPCX.stopShow()")
    check('pc: no page errors', not errs, errs)
    await pg.close()


async def it_courses(b):
    # the IT courses (dist/arch.html, dist/security.html; Home: Information technology -> three courses): every lesson and step plays
    # without an error, the labels of each step do not cover each other, the home dropdown opens all three courses
    pg = await b.new_page(viewport={'width': 1280, 'height': 900}); errs = []
    pg.on('pageerror', lambda e: errs.append(str(e))); await pg.route('**/*', route)
    await pg.add_init_script("localStorage.setItem('matqalqon-subj','comp')")
    await pg.goto('file://' + ROOT + '/dist/index.html'); await pg.wait_for_timeout(1500)
    check('home: Information technology shows no course tiles; its card opens the IT volume', await pg.locator('#homePC, #homeArch, #homeSec').count() == 0
          and await pg.get_attribute('#homeCT', 'href') == 'encyclopedia.html#it')
    ency = open(ROOT + '/dist/encyclopedia.html').read()
    check('encyclopedia: the IT volume opens Computer literacy, System architecture and Cybersecurity', all(h in ency for h in ('"h":"pc.html#learn"', '"h":"arch.html#', '"h":"security.html#')))
    await pg.close()
    for page, n in (('arch.html', 14), ('security.html', 16)):
        for lang in ('uz', 'ru', 'en'):
            pg = await b.new_page(viewport={'width': 1440, 'height': 900}); errs = []
            pg.on('pageerror', lambda e: errs.append(str(e))); await pg.route('**/*', route)
            await pg.add_init_script("localStorage.setItem('matqalqon-lang','%s')" % lang)
            await pg.goto('file://' + ROOT + '/dist/' + page); await pg.wait_for_function('window.MQITX', timeout=60000); await pg.wait_for_timeout(800)
            ls = await pg.evaluate('MQITX.LESSONS.map(l => [l.id, l.steps.length])')
            check(f'{page} ({lang}): {n} lessons', len(ls) == n, ls)
            over = []; bad = []; worse = []; turned = 0; steps = 0
            for lid, ns in ls:
                for k in range(ns):
                    await pg.evaluate(f"MQITX.setLesson('{lid}', {k})"); await pg.wait_for_timeout(450 if lang == 'uz' else 120)
                    if lang != 'uz': continue
                    # MAT-17: a crowded step turns the camera to the clearest angle, never to a more crowded one
                    v = await pg.evaluate('MQITX.view()'); steps += 1; turned += bool(v['auto'])
                    if v['score'] > v['base']: worse.append(f'{lid}/{k + 1}')
                    r = await pg.evaluate("""() => { const R = [...document.querySelectorAll('#stage .lb')].filter(e => e.offsetParent && getComputedStyle(e).opacity > .5)
                        .map(e => e.getBoundingClientRect()); let o = 0;
                        for (let i = 0; i < R.length; i++) for (let j = i + 1; j < R.length; j++) { const a = R[i], c = R[j];
                          const w = Math.min(a.right, c.right) - Math.max(a.left, c.left), h = Math.min(a.bottom, c.bottom) - Math.max(a.top, c.top);
                          if (w > 6 && h > 6) o++; } return o; }""")
                    if r: over.append(f'{lid}/{k + 1}')
                    t = await pg.inner_text('body')
                    if BAD.search(t): bad.append(f'{lid}/{k + 1}')
            if lang == 'uz':
                check(f'{page}: no two labels cover each other on any step', not over, str(over))
                check(f'{page}: no undefined/NaN on any step', not bad, str(bad))
                check(f'{page}: the camera never turns to a more crowded view, and turns on crowded steps ({turned} of {steps})', not worse and turned > 0, str(worse))
            if lang == 'en':   # MAT-16: at rest (paused, no pointer) the page draws nothing, so it never lags the board
                await pg.click('#pause'); await pg.mouse.move(3, 3); await pg.wait_for_timeout(2600)
                d = await pg.evaluate("""() => new Promise(r => { const c = document.querySelector('#cv canvas'), gl = c.getContext('webgl2') || c.getContext('webgl'); let n = 0;
                  const o = gl.drawElements.bind(gl); gl.drawElements = (...a) => { n++; return o(...a); }; setTimeout(() => r(n), 1500); })""")
                check(f'{page}: at rest the scene is not redrawn (smooth on classroom boards)', d == 0, str(d))
                sub = await pg.inner_text('#brand small'); check(f'{page}: the course name under the logo is in English', sub.lower() in ('system architecture', 'cybersecurity'), sub)
            check(f'{page} ({lang}): no page errors on any lesson or step', not errs, str(errs[:3]))
            await pg.close()

async def generated(b):
    # Jira MAT-5: 1.1, 2.1 and 2.2 show 12 generated problems in practice (choices and typed answers, new on every press)
    for lang in ('uz', 'ru', 'en'):
        for tid in ('1.1', '2.1', '2.2'):
            pg, errs = await page(b, "localStorage.setItem('matqalqon-lang','%s');" % lang, '#' + tid)
            await pg.click('.ms[data-m="pr"] .ch'); await pg.wait_for_timeout(600)
            n = await pg.locator('.gq').count(); mcq = await pg.locator('.gq:has([data-o])').count()
            check(f'{lang} {tid}: 10-20 generated problems, both kinds', 10 <= n <= 20 and 0 < mcq < n, f'{n} {mcq}')
            txt = await pg.inner_text('#genL')
            check(f'{lang} {tid}: generated problems have no undefined/NaN', not BAD.search(txt), (BAD.search(txt) or [''])[0])
            # a choice ends right, or wrong twice with the solution (Jira MAT-9: a wrong first choice is greyed out, another try is allowed)
            r = await pg.evaluate("""() => { const el = document.querySelector('.gq:has([data-o])'); let n = 0;
                for (const b of el.querySelectorAll('[data-o]')) { if (el.classList.contains('ok') || el.classList.contains('no')) break; b.click(); n++; }
                return [el.classList.contains('ok') || el.classList.contains('no'), n, el.classList.contains('no') ? el.querySelectorAll('.gsol > div').length : -1]; }""")
            check(f'{lang} {tid}: a choice ends right, or with the solution after two wrong tries', r[0] and r[1] <= 3 and r[2] != 0, r)
            # MAT-9 with a typed answer: wrong -> "Hint" and another try; the hint names a rule; wrong again -> the full solution
            el = pg.locator('.gq:has(.gin)').first; inp = el.locator('.gin')
            await inp.fill('123456'); await inp.press('Enter'); await pg.wait_for_timeout(250)
            cls = await el.get_attribute('class')
            check(f'{lang} {tid}: a first wrong answer gives a hint button and another try', 'try' in cls and 'no' not in cls and await el.locator('.ghb').count() == 1 and await inp.is_enabled(), cls)
            # nothing may cover the hint button (KaTeX's invisible struts in the next problem did, so a click missed it)
            free = await el.locator('.ghb').evaluate("b => { b.scrollIntoView({block: 'center'}); const r = b.getBoundingClientRect(), t = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2); return t === b || b.contains(t); }")
            check(f'{lang} {tid}: the hint button is not covered by anything', free)
            await el.locator('.ghb').click(); await pg.wait_for_timeout(200)
            ht = await el.locator('.ght').inner_text()
            check(f'{lang} {tid}: the hint shows the rule, not the answer', len(ht) > 12 and not BAD.search(ht), ht[:80])
            await inp.fill('654321'); await inp.press('Enter'); await pg.wait_for_timeout(250)
            check(f'{lang} {tid}: after two wrong answers the full solution shows, step by step', 'no' in (await el.get_attribute('class')) and await el.locator('.gsol > div').count() >= 1
                  and await el.locator('.gsol .katex').count() >= 1 and not await inp.is_enabled())
            # a right typed answer on the first try: no hint button (the test reads the set from #genL._P, a JS property, not markup)
            i1 = await pg.evaluate("""() => { const P = document.getElementById('genL')._P; for (const el of document.querySelectorAll('.gq:has(.gin)')) { const g = P[+el.dataset.i];
                if (!el.classList.contains('no') && !el.classList.contains('try') && !el.classList.contains('ok') && !g.v[1] && Number.isInteger(g.v[0])) return [+el.dataset.i, String(g.v[0])]; } return null; }""")
            if i1:
                el = pg.locator(f'.gq[data-i="{i1[0]}"]'); await el.locator('.gin').fill(i1[1]); await el.locator('.gin').press('Enter'); await pg.wait_for_timeout(200)
                check(f'{lang} {tid}: a right answer on the first try shows no hint', 'ok' in (await el.get_attribute('class')) and await el.locator('.ghb').count() == 0)
            check(f'{lang} {tid}: the score counts', re.search(r'\d+\D+12', await pg.inner_text('.gsc')) is not None, await pg.inner_text('.gsc'))
            before = await pg.inner_text('#genL'); await pg.click('#genN'); await pg.wait_for_timeout(500)
            check(f'{lang} {tid}: "New set" makes new problems', await pg.inner_text('#genL') != before and await pg.locator('.gq').count() == n)
            if lang == 'uz' and tid == '2.2': await pg.screenshot(path=ROOT + '/.shots/generated.png')
            check(f'{lang} {tid}: no JavaScript errors (generated)', not errs, str(errs[:2]))
            await pg.close()
    # a typed right answer: take one from the page data and type it as a student would
    pg, errs = await page(b, "localStorage.setItem('matqalqon-lang','en');", '#2.2')
    await pg.click('.ms[data-m="pr"] .ch'); await pg.wait_for_timeout(600)
    ok = await pg.evaluate("""() => { const t = MQ3.TOPICS.find(x => x.id === '2.2'); return t.gen.filter(g => g.k === 'num').length; }""")
    check('2.2 has typed problems in its data', ok > 10, str(ok))
    print('generated problems: 1.1, 2.1, 2.2 x 3 languages')

async def picture_motion(b):
    # the theory pictures move (app/web/picmotion.js): a canvas over each picture draws, and its button stops and starts it
    for url, tid in ((PHYSICS_URL, '#s1.1'), (HISTORY_URL, '#glob.1')):
        name = url.rsplit('/', 1)[1]
        pg = await b.new_page(viewport={'width': 1440, 'height': 900}); errs = []
        pg.on('pageerror', lambda e: errs.append(str(e)))
        await pg.add_init_script("localStorage.setItem('matqalqon-lang','uz')"); await pg.route('**/*', route)
        await pg.goto(url + tid, wait_until='domcontentloaded'); await pg.wait_for_timeout(2500)
        await pg.click('#missions [data-m="th"]'); await pg.wait_for_timeout(700)
        found = False
        for _ in range(24):
            if await pg.evaluate("[...document.querySelectorAll('#panes figure[data-pm]')].some(f => f.offsetParent && f.querySelector('.pmc'))"): found = True; break
            await pg.click('#panes .sx'); await pg.wait_for_timeout(350)
        if not check(f'{name}: a theory picture gets the motion canvas and its button', found): await pg.close(); continue
        await pg.wait_for_timeout(900)
        await pg.evaluate("[...document.querySelectorAll('#panes figure[data-pm]')].find(f => f.offsetParent).id = 'pmT'"); fig = pg.locator('#pmT')
        clk = "f => MQPM.items().find(i => i.fg === f).t"
        t0 = await fig.evaluate(clk); await pg.wait_for_timeout(500); t1 = await fig.evaluate(clk)
        check(f'{name}: it moves by default (the canvas draws)', await fig.get_attribute('data-pm') == 'on' and t1 > t0, str((t0, t1)))
        bt = fig.locator('.pmb'); t = await bt.get_attribute('title')
        check(f'{name}: the button says what it does in Uzbek', bool(t) and 'to\'xtatish' in t, t)
        bb, ib = await bt.bounding_box(), await fig.locator('img').bounding_box()
        check(f'{name}: the button sits under the picture, not on it', bb['y'] >= ib['y'] + ib['height'] - 1, str((bb, ib)))
        await bt.click(); await pg.wait_for_timeout(300)
        a = await fig.evaluate(clk)
        await pg.wait_for_timeout(700)
        b2 = await fig.evaluate(clk)
        check(f'{name}: the button stops it (state off, nothing moves)', await fig.get_attribute('data-pm') == 'off' and await bt.get_attribute('aria-pressed') == 'true' and a == b2)
        await bt.click(); await pg.wait_for_timeout(300)
        check(f'{name}: a second press starts it again', await fig.get_attribute('data-pm') == 'on')
        check(f'{name}: no script errors', not errs, str(errs[:2]))
        await pg.close()
    print('picture motion: physics and history theory pictures')

async def encyclopedia(b):
    # the encyclopedia (dist/encyclopedia.html; owner, 2026-12-29: one book per subject, the topics inside): every subject's volume
    # opens, pages turn (click, keys, a jump riffles), the thumb tabs go to their part, the page's link opens its topic, three languages,
    # the home page links to it, a phone fits it, no page errors
    pg = await b.new_page(viewport={'width': 1280, 'height': 900}); await pg.route('**/*', route)
    await pg.goto('file://' + ROOT + '/dist/encyclopedia.html#it'); await pg.wait_for_function('window.ENCYX && ENCYX.state().open >= 1', timeout=60000)
    st = await pg.evaluate("({s: ENCYX.state(), pc: ENCYX.S.books.filter(b => b.h === 'pc.html#learn').length})")
    check('encyclopedia: the IT volume holds its three courses, Computer literacy first (18 lesson steps of the PC builder)', st['s']['subj'] == 'it' and st['s']['tabs'] == 3 and st['pc'] == 18, str(st))
    await pg.close()
    for lang in ('uz', 'ru', 'en'):
        pg = await b.new_page(viewport={'width': 1440, 'height': 900}); errs = []
        pg.on('pageerror', lambda e: errs.append(str(e))); await pg.route('**/*', route)
        await pg.add_init_script("localStorage.setItem('matqalqon-lang','%s')" % lang)
        await pg.goto('file://' + ROOT + '/dist/encyclopedia.html#math'); await pg.wait_for_function('window.ENCYX && ENCYX.state().open >= 1', timeout=60000)
        st = await pg.evaluate('ENCYX.state()')
        check(f'encyclopedia ({lang}): the maths volume opens on its contents, a tab per part', st['subj'] == 'math' and st['spread'] == 0 and st['n'] == 33 and st['tabs'] == 7, str(st))
        t = await pg.inner_text('#info'); check(f'encyclopedia ({lang}): the title column names the subject', {'uz': 'Matematika', 'ru': 'Математика', 'en': 'Mathematics'}[lang] in t, t[:80])
        if lang == 'uz':
            x, y = await pg.evaluate("ENCYX.screen('right')"); await pg.mouse.click(x, y)
            await pg.wait_for_function('ENCYX.state().flips > 0', timeout=3000); await pg.wait_for_function('ENCYX.state().flips == 0 && ENCYX.state().spread == 1', timeout=8000)
            check('encyclopedia: a click on the right page turns it (spread 1: topic 1.1)', True)
            await pg.keyboard.press('ArrowRight'); await pg.wait_for_function('ENCYX.state().spread == 2 && ENCYX.state().flips == 0', timeout=8000)
            await pg.keyboard.press('ArrowLeft'); await pg.wait_for_function('ENCYX.state().spread == 1 && ENCYX.state().flips == 0', timeout=8000)
            check('encyclopedia: the arrow keys turn pages both ways', True)
            await pg.evaluate('ENCYX.turnTo(20)'); await pg.wait_for_timeout(150); n = (await pg.evaluate('ENCYX.state()'))['flips']
            await pg.wait_for_function('ENCYX.state().spread == 20 && ENCYX.state().flips == 0', timeout=8000)
            check('encyclopedia: a jump riffles several leaves past', n > 2, str(n))
            x, y = await pg.evaluate('ENCYX.screen(3)'); await pg.mouse.click(x, y)
            await pg.wait_for_function('ENCYX.state().flips == 0 && ENCYX.state().spread != 20', timeout=8000)
            k = await pg.evaluate('ENCYX.S.books[ENCYX.state().spread - 1].course.k'); check('encyclopedia: a thumb tab turns to the first topic of its part', k == 3, str(k))
            href = await pg.evaluate('ENCYX.S.books[ENCYX.state().spread - 1].h')
            x, y = await pg.evaluate("ENCYX.screen('go')"); await pg.mouse.move(x, y); await pg.wait_for_timeout(300)
            async with pg.expect_navigation(timeout=8000): await pg.mouse.click(x, y)
            check('encyclopedia: "Open the topic" on the page opens its topic', pg.url.endswith(href) and href.startswith('index.html#'), pg.url + ' ' + href)
            for sid, page_ in (('bio', '.html'),   # biology topics and its 3D pages (body, organs, dental, cells)
                              ('hist', 'history.html#'), ('phys', 'physics.html#'), ('it', '.html#')):
                await pg.goto('file://' + ROOT + '/dist/encyclopedia.html#' + sid)   # the same page: the address change swaps the volume
                await pg.wait_for_function("window.ENCYX && ENCYX.state().subj == '%s' && ENCYX.state().open >= 1" % sid, timeout=60000)
                st = await pg.evaluate('[ENCYX.state(), ENCYX.S.books.every(b => b.h.includes("' + page_ + '") && b.t.uz && b.t.ru && b.t.en && b.p.uz)]')
                check(f'encyclopedia: the {sid} volume opens, every topic has its link and its text in three languages', st[0]['subj'] == sid and st[0]['n'] > 10 and st[1], str(st[0]))
            await pg.evaluate("ENCYX.switchTo('math')"); await pg.wait_for_function("ENCYX.state().subj == 'math' && ENCYX.state().open >= 1", timeout=15000)
            check('encyclopedia: switching subject closes one volume and opens the other', True)
            await pg.click('#modes [data-m=list]'); await pg.wait_for_timeout(300)
            rows = await pg.locator('#list .row').count(); check('encyclopedia: All topics lists every topic', rows == 32, str(rows))
            await pg.locator('#list .row').nth(5).click(); await pg.wait_for_function('ENCYX.state().spread == 6 && ENCYX.state().flips == 0', timeout=8000)
            check('encyclopedia: a row of the list turns to its topic', True)
        check(f'encyclopedia ({lang}): no page errors', not errs, str(errs[:3]))
        await pg.close()
    pg = await b.new_page(viewport={'width': 390, 'height': 844}, device_scale_factor=1, is_mobile=True, has_touch=True); errs = []
    pg.on('pageerror', lambda e: errs.append(str(e))); await pg.route('**/*', route)
    await pg.goto('file://' + ROOT + '/dist/encyclopedia.html#bio'); await pg.wait_for_function('window.ENCYX && ENCYX.state().open >= 1', timeout=60000)
    sw = await pg.evaluate('document.documentElement.scrollWidth'); check('encyclopedia (phone): nothing wider than the screen', sw <= 391, str(sw))
    check('encyclopedia (phone): no page errors', not errs, str(errs[:3]))
    await pg.close()

async def clear_and_still(b):
    # MAT-17 on the other subjects: the steps that were crowded (labels on labels) are clear once they settle (app/web/view.js);
    # MAT-16: a scene at rest is not redrawn (app/web/still.js)
    OVER = """sel => { const R = [...document.querySelectorAll(sel)].filter(e => { const s = getComputedStyle(e); return e.offsetParent && s.display !== 'none' && +(e.style.opacity || s.opacity) > .5 && e.textContent.trim(); }).map(e => e.getBoundingClientRect());
      let o = 0; for (let i = 0; i < R.length; i++) for (let j = i + 1; j < R.length; j++) { const a = R[i], c = R[j]; if (Math.min(a.right, c.right) - Math.max(a.left, c.left) > 6 && Math.min(a.bottom, c.bottom) - Math.max(a.top, c.top) > 6) o++; } return o; }"""
    DRAWS = """() => { window.__d = 0; for (const P of [WebGLRenderingContext.prototype, WebGL2RenderingContext.prototype]) for (const f of ['drawElements', 'drawArrays']) { const o = P[f]; if (o && !o.__w) { P[f] = function (...a) { window.__d++; return o.apply(this, a); }; P[f].__w = 1; } } }"""
    async def quiet(pg):   # a 1.5 s window with no draw call, within 12 s (a slow machine may still be opening the scene); the count of the last window
        n = -1
        for _ in range(8):
            await pg.evaluate('window.__d = 0'); await pg.wait_for_timeout(1500); n = await pg.evaluate('__d')
            if n == 0: break
        return n
    for page, X, sel, steps in (('history.html', 'HISTX', '.hl', [(0, 9, 3), (0, 9, 4), (0, 0, 2), (1, 3, 3), (1, 7, 6)]),
                                ('physics.html', 'PHYSX', '.pl', [(0, 0, 1), (0, 7, 1), (0, 11, 0), (0, 14, 3), (1, 1, 3)])):
        pg = await b.new_page(viewport={'width': 1440, 'height': 900}); errs = []
        pg.on('pageerror', lambda e: errs.append(str(e))); await pg.route('**/*', route)
        await pg.goto('file://' + ROOT + '/dist/' + page, wait_until='domcontentloaded'); await pg.wait_for_function('window.' + X, timeout=60000); await pg.wait_for_timeout(1500)
        bad = []
        for c, k, i in steps:
            await pg.evaluate(f"{X}.go({c}, {k}, true); {X}.openM('dr')"); await pg.wait_for_function(f"{X}.stage && {X}.stage.n > {i}", timeout=60000)
            await pg.evaluate(f"{X}.stage.go({i}, 0)"); await pg.wait_for_timeout(2400)
            await pg.evaluate(DRAWS); await pg.mouse.move(2, 2); await quiet(pg)   # measured once the step has settled: on a slow runner a label can still be moving at 2.4 s
            o = await pg.evaluate(OVER, sel)
            if o: bad.append(f'{c + 1}.{k + 1}/{i + 1}: {o}')
        check(f'{page}: the steps that were crowded have no label over another (the camera turns, labels make room)', not bad, str(bad))
        await pg.evaluate(f"{X}.go(0, 0, true); {X}.openM('dr')"); await pg.wait_for_function(f"{X}.stage && {X}.stage.n > 0", timeout=60000); await pg.evaluate(f"{X}.stage.go(0, 0)")   # a still step (some steps move on purpose)
        await pg.evaluate(DRAWS); await pg.mouse.move(2, 2); await pg.wait_for_timeout(1000)   # (after 3.6 s Physics draws the lecture once for its picture in the strip)
        if page == 'physics.html': n = await quiet(pg); check('physics.html: at rest the bench is not redrawn (smooth on classroom boards)', n == 0, str(n))
        check(f'{page}: no page errors (crowded steps, rest)', not errs, str(errs[:3])); await pg.close()
    pg = await b.new_page(viewport={'width': 1440, 'height': 900}); await pg.route('**/*', route)
    await pg.goto('file://' + ROOT + '/dist/encyclopedia.html#math', wait_until='domcontentloaded'); await pg.wait_for_timeout(6000)
    await pg.evaluate(DRAWS); await pg.mouse.move(2, 2); n = await quiet(pg)
    check('encyclopedia: an open volume at rest is not redrawn', n == 0, str(n)); await pg.close()

async def turn_steady(b):
    # owner's video, 2026-12-29 (MAT-21): turning a model over the top again and again moved the point the view turns about,
    # until the model left the picture and could no longer be turned. Drag the real root system over the top four times: the
    # point looked at must stay where it was
    pg = await b.new_page(viewport={'width': 1366, 'height': 800}); await pg.route('**/*', route)
    await pg.goto(BIOLOGY_URL + '#bot1.5', wait_until='domcontentloaded'); await pg.wait_for_function('window.BIOX', timeout=90000)
    await pg.click('#missions [data-m="dr"]')
    await pg.wait_for_function("window.MQDRAW && MQDRAW.plant && MQDRAW.plant.cur.startsWith('real:')", timeout=120000); await pg.wait_for_timeout(2500)
    T = "(() => { const e = MQNAV.views.find(v => v.ctl.domElement === MQDRAW.plant.canvas); return e.ctl.target.toArray(); })()"
    t0 = await pg.evaluate(T); x, y = await pg.evaluate("(() => { const r = MQDRAW.plant.canvas.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; })()")
    for _ in range(4):
        await pg.mouse.move(x, y); await pg.mouse.down()
        for k in range(30): await pg.mouse.move(x + k * 4, y - k * 9); await pg.wait_for_timeout(16)
        await pg.mouse.up(); await pg.wait_for_timeout(400)
    t1 = await pg.evaluate(T)
    check('3D views: turning a model over the top again and again keeps the point it turns about (no jump, MAT-21)', max(abs(a - c) for a, c in zip(t0, t1)) < 1e-3, f'{t0} -> {t1}')
    await pg.close()


async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(args=ARGS)
        if '--only' in sys.argv:   # run one part while working on it: check_site.py --only physics
            await globals()[sys.argv[sys.argv.index('--only') + 1]](b); await b.close()
            print('check_site:', 'all passed' if not fails else f'{len(fails)} failed'); sys.exit(1 if fails else 0)
        part = sys.argv[sys.argv.index('--part') + 1] if '--part' in sys.argv else 'all'   # CI runs the three parts side by side
        if part in ('all', '1'):
            ids = await scenes_and_handles(b)
            await sheets(b, ids)
            await lessons(b, ids)
            await panes(b)
            await taught_logic(b)
            await theory_pages(b)
            await readouts(b)
            await lesson_note(b)
            await one_mission(b)
            await generated(b)
            await locks(b)
            await composer(b)
            await flat_view(b)
            await phone_fit(b)
        if part in ('all', '2'):
            await body(b)
            await organs(b)
            await dental(b)
            await cells(b)
            await biology(b)
            await turn_steady(b)
            await history(b)
            await physics(b)
            await picture_motion(b)
            await touch_board(b)
        if part in ('all', '3'):   # (its own CI job: part 2 came near the 25-minute limit)
            await it_courses(b)
            await pc_builder(b)
            await encyclopedia(b)
            await clear_and_still(b)
        await b.close()
    print('check_site:', 'all passed' if not fails else f'{len(fails)} failed')
    sys.exit(1 if fails else 0)
asyncio.run(main())
