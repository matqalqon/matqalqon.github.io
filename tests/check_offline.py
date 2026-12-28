# Offline after one visit (Jira MAT-8): serves dist/ over http (a service worker needs http, not file://), visits pages once
# with the network, turns the network off as flight mode does, and opens them again. The CDNs (three.js, KaTeX) are answered
# from node_modules with the CORS header the real CDNs send; every other host is blocked. Run after build/build_site.py.
import asyncio, functools, http.server, os, sys, threading
from playwright.async_api import async_playwright
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); from helpers import ROOT, ARGS, NM

DIST = os.path.join(ROOT, 'dist')
fails = []
def check(name, ok, extra=''):
    print('PASS' if ok else 'FAIL', name, extra if not ok else '')
    if not ok: fails.append(name)

class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass

async def cdn(r):
    u = r.request.url; p = None
    if 'cdn.jsdelivr.net/npm/three@0.187.0/' in u: p = NM + 'three/' + u.split('three@0.187.0/')[1]
    elif '/KaTeX/0.16.9/' in u: p = NM + 'katex/dist/' + u.split('/KaTeX/0.16.9/')[1]
    if p:
        if not os.path.exists(p): return await r.abort()
        ct = 'application/javascript' if p.endswith('.js') else 'text/css' if p.endswith('.css') else None
        return await r.fulfill(path=p, headers={'access-control-allow-origin': '*', **({'content-type': ct} if ct else {})})
    if u.startswith('http://127.0.0.1:'): return await r.continue_()
    await r.abort()

async def main():
    srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(Quiet, directory=DIST))
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    base = f'http://127.0.0.1:{srv.server_address[1]}/'
    async with async_playwright() as p:
        b = await p.chromium.launch(args=ARGS)
        ctx = await b.new_context(viewport={'width': 1280, 'height': 760})
        await ctx.route('**/*', cdn)
        pg = await ctx.new_page(); errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
        pages = [('index.html#2.2', "() => !!window.MQ3 && MQ3.TOPICS[MQ3.cur].id === '2.2' && document.querySelectorAll('.katex').length > 0 && !!document.querySelector('canvas')"),
                 ('physics.html#s1.1', "() => !!window.PHYS && PHYS.courses.length === 2 && document.body.innerText.length > 200")]
    async def drawing(path):   # a physics lecture opens with "why"; its apparatus comes with the drawing mission
        if path.startswith('physics'):
            await pg.click('#missions [data-m="dr"]'); await pg.wait_for_function("PHYSX.stage && PHYSX.stage.n > 0", timeout=60000)
            return await pg.evaluate("!!document.querySelector('canvas')")
        return True
        for path, ok in pages:   # the one visit
            await pg.goto(base + path); await pg.wait_for_timeout(1500); d = await drawing(path)
            await pg.evaluate('window.MQOFF = 0'); await pg.wait_for_function('() => window.MQOFF > 0', timeout=60000)
            check(f'{path}: works online and saves itself for offline', await pg.evaluate(ok) and d)
        check('the service worker is active', await pg.evaluate("navigator.serviceWorker.getRegistration().then(r => !!(r && r.active))"))
        await ctx.set_offline(True)   # flight mode
        for path, ok in pages:
            errs.clear()
            await pg.goto(base + path); await pg.wait_for_timeout(4000)
            check(f'{path}: opens with no network', await pg.evaluate(ok))
            check(f'{path}: its drawing works with no network', await drawing(path))
            check(f'{path}: no JavaScript errors offline', not errs, str(errs[:2]))
        await pg.goto(base + 'index.html#1.1'); await pg.wait_for_timeout(3000)
        check('another topic of a visited page opens offline', await pg.evaluate("() => !!window.MQ3 && MQ3.TOPICS[MQ3.cur].id === '1.1'"))
        await pg.screenshot(path=os.path.join(ROOT, '.shots', 'offline.png'))
        await ctx.set_offline(False); await b.close()
    srv.shutdown()
    print('check_offline:', 'all passed' if not fails else f'{len(fails)} failed'); sys.exit(1 if fails else 0)

asyncio.run(main())
