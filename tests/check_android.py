# The Android offline copy (android/app/src/main/assets/www/, made by build/build_android.py) opened as the APK's WebView
# opens it: from file://, with every network request blocked. It must open three maths topics (Jira MAT-6), each with its
# drawing and its mission panes, without a JavaScript error. Run after build/build_site.py and build/build_android.py.
import asyncio, os, sys
from playwright.async_api import async_playwright
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); from helpers import ROOT, ARGS

WWW = os.path.join(ROOT, 'android', 'app', 'src', 'main', 'assets', 'www')
fails = []
def check(name, ok, extra=''):
    print('PASS' if ok else 'FAIL', name, extra if not ok else '')
    if not ok: fails.append(name)

async def offline(r):   # the phone may have no network at all: only the copy's own files load
    await (r.continue_() if r.request.url.startswith('file://') else r.abort())

async def main():
    if not os.path.exists(os.path.join(WWW, 'index.html')): print('run build/build_android.py first'); sys.exit(1)
    async with async_playwright() as p:
        b = await p.chromium.launch(args=ARGS + ['--allow-file-access-from-files'])
        pg = await b.new_page(viewport={'width': 915, 'height': 412}, is_mobile=True, has_touch=True)   # a phone held sideways, as the APK starts
        errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
        await pg.route('**/*', offline)
        for tid in ('1.1', '2.1', '2.2'):
            await pg.goto('file://' + WWW + '/index.html#' + tid); await pg.wait_for_timeout(2500)
            ok = await pg.evaluate("() => !!window.MQ3 && MQ3.TOPICS[MQ3.cur].id")
            check(f'{tid}: the topic opens offline', ok == tid, str(ok))
            check(f'{tid}: its drawing is a WebGL canvas', await pg.locator('canvas').count() > 0)
            for m in ('th', 'pr'):
                await pg.evaluate(f"document.querySelector('.ms[data-m=\"{m}\"] .ch')?.click()"); await pg.wait_for_timeout(500)
                txt = await pg.evaluate(f"(document.querySelector('.pane[data-m=\"{m}\"]')||{{}}).innerText||''")
                check(f'{tid}: the {m} pane has text', len(txt.strip()) > 40, str(len(txt)))
            check(f'{tid}: formulas are typeset (KaTeX bundled)', await pg.locator('.katex').count() > 0)
        await pg.screenshot(path=os.path.join(ROOT, '.shots', 'android-offline.png'))
        check('no JavaScript errors offline', not errs, str(errs[:3]))
        await b.close()
    print('check_android:', 'all passed' if not fails else f'{len(fails)} failed'); sys.exit(1 if fails else 0)

asyncio.run(main())
