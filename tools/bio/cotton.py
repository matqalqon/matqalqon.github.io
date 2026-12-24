"""Build the cotton branch of Botanika module 2, lecture 7 (cotton.html), and pack it as app/bio/models/detail/p_cotton.js.

No openly licensed 3D model of a whole cotton branch exists (searched Sketchfab, Objaverse and the Smithsonian, 2026-12-24), so
cotton.html builds one part by part in headless Chromium: open bolls with their locks of fibre and dry bur walls, fringed bracts,
a green boll, a flower and lobed leaves. This script exports it, shrinks its textures (glbimg.py) and compresses it (gltfpack).

    python3 tools/bio/cotton.py              # build and pack
    python3 tools/bio/cotton.py --preview    # only the preview pictures, to tools/bio/out/cotton_<i>.png
"""
import asyncio, base64, os, subprocess, sys
from playwright.async_api import async_playwright

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(os.path.dirname(HERE))
NM = os.path.join(ROOT, 'node_modules')
OUT = os.path.join(ROOT, 'app', 'bio', 'models', 'detail')
VIEWS = '0.3,0.55,2.7;1,0.4,0.2;0.2,1.6,0.6,1.6;-0.4,0.3,1,1.3'


async def run(preview):
    async with async_playwright() as p:
        b = await p.chromium.launch(args=['--use-gl=swiftshader', '--enable-unsafe-swiftshader'])
        pg = await b.new_page()

        async def rt(r):
            u = r.request.url
            if u.startswith('http://local/'):
                await r.fulfill(path=os.path.join(NM, u[13:]), content_type='application/javascript', headers={'Access-Control-Allow-Origin': '*'})
            else:
                await r.continue_()
        await pg.route('**/*', rt)
        pg.on('console', lambda m: print('  console:', m.text) if m.type == 'error' else None)
        await pg.goto('file://' + os.path.join(HERE, 'cotton.html') + '#views=' + VIEWS + ('&export=0' if preview else ''))
        await pg.wait_for_function('window.DONE', timeout=600000)
        err = await pg.evaluate('window.ERR')
        if err:
            sys.exit(err)
        prev = await pg.evaluate('window.PREV')
        out = None if preview else await pg.evaluate('window.OUT')
        await b.close()
    os.makedirs(os.path.join(HERE, 'out'), exist_ok=True)
    for i, d in enumerate(prev):
        open(os.path.join(HERE, 'out', f'cotton_{i}.png'), 'wb').write(base64.b64decode(d.split(',', 1)[1]))
    if preview:
        return
    raw, small, packed = (os.path.join(HERE, 'out', n) for n in ('cotton_raw.glb', 'cotton_small.glb', 'cotton.glb'))
    open(raw, 'wb').write(base64.b64decode(out))
    subprocess.run([sys.executable, os.path.join(HERE, 'glbimg.py'), raw, small, '512'], check=True)
    # -kn keeps the named parts (the labels find them by name), -km the materials
    subprocess.run([os.path.join(NM, '.bin', 'gltfpack'), '-i', small, '-o', packed, '-cc', '-kn', '-km', '-vpf', '-si', '0.45'], check=True, capture_output=True)
    data = base64.b64encode(open(packed, 'rb').read()).decode()
    open(os.path.join(OUT, 'p_cotton.js'), 'w').write(f'(window.MQDETAIL=window.MQDETAIL||{{}})["p_cotton"]="{data}";\n')
    print('  -> app/bio/models/detail/p_cotton.js', len(data) // 1024, 'KB')


if __name__ == '__main__':
    asyncio.run(run('--preview' in sys.argv))
