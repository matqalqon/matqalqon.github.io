"""Thumbnails of the organ library (app/bio/models/thumbs.js), rendered from the models themselves.

Run after `python3 build/build_site.py`:  python3 tools/bio/thumbs.py
Every organ of the library (ORGANS.LIB: the 15 realistic models and the anatomy pages) is drawn alone on dist/organs.html
(no shadow, no labels, see-through background), cropped to its outline and saved as a 96 px WebP inside a script:
window.MQTHUMB = {f: 'data:image/webp;base64,…'}.
"""
import asyncio, base64, io, json, os, sys
from PIL import Image
from playwright.async_api import async_playwright

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
sys.path.insert(0, os.path.join(ROOT, 'tests'))
from helpers import ARGS, route  # noqa: E402

HIDE = """document.body.style.background = 'transparent'; const st = document.getElementById('stage'); st.style.background = 'transparent'; st.style.border = 'none';
['tools', 'note', 'dots', 'credit', 'pop'].forEach(i => { const e = document.getElementById(i); if (e) e.style.display = 'none'; });
ORGANS.PED.visible = false; ORGANS.ST.rot = false; ORGANS.ST.labels = false;"""


async def main():
    out = {}
    async with async_playwright() as p:
        b = await p.chromium.launch(args=ARGS)
        pg = await b.new_page(viewport={'width': 1100, 'height': 760})
        await pg.route('**/*', route)
        await pg.goto('file://' + ROOT + '/dist/organs.html')
        await pg.wait_for_function("window.ORGANS && ORGANS.MODEL", timeout=120000)
        await pg.evaluate(HIDE)
        for f in await pg.evaluate("ORGANS.LIB.map(e => e.f)"):
            await pg.evaluate(f"ORGANS.show('{f}')")
            await pg.wait_for_function(f"ORGANS.MODEL && ORGANS.ST.f === '{f}' && document.getElementById('load').style.display === 'none'", timeout=120000)
            await pg.evaluate("ORGANS.PED.visible = false")
            await pg.evaluate("ORGANS.camera.position.set(0.9, 0.4, 6.2)")
            await pg.wait_for_timeout(1200)
            png = await pg.locator('#stage').screenshot(omit_background=True)
            im = Image.open(io.BytesIO(png)).convert('RGBA')
            box = im.getchannel('A').point(lambda a: 255 if a > 24 else 0).getbbox()
            if box:
                im = im.crop(box)
            side = max(im.size); sq = Image.new('RGBA', (side, side), (0, 0, 0, 0)); sq.paste(im, ((side - im.size[0]) // 2, (side - im.size[1]) // 2))
            sq = sq.resize((96, 96), Image.LANCZOS)
            buf = io.BytesIO(); sq.save(buf, 'WEBP', quality=82, method=6)
            out[f] = 'data:image/webp;base64,' + base64.b64encode(buf.getvalue()).decode()
            print(f, len(buf.getvalue()), 'bytes')
        await b.close()
    path = os.path.join(ROOT, 'app', 'bio', 'models', 'thumbs.js')
    open(path, 'w').write('window.MQTHUMB=' + json.dumps(out, separators=(',', ':')) + ';\n')
    print('wrote', path, os.path.getsize(path), 'bytes')


asyncio.run(main())
