"""Prepare the real cell models of the Cell architecture section (app/bio/cells.html).

The raw models (Sketchfab, CC BY 4.0; sources in tools/bio/cells_spec.mjs and app/bio/models/LICENSE.md) go in
tools/bio/raw/cells/<cell>.glb (not committed). For each cell this splits the model into its named structures
(cells_prep.html + cells_spec.mjs), compresses it with gltfpack and writes app/bio/models/detail/c_<cell>.js.

    python3 tools/bio/cells_prep.py                  # all five cells
    python3 tools/bio/cells_prep.py animal            # one
    python3 tools/bio/cells_prep.py animal --dump [material]   # list the connected pieces (to write the spec)
    python3 tools/bio/cells_prep.py --thumbs          # the cell pictures of the page's list (needs dist/: build first)
"""
import asyncio, base64, os, subprocess, sys, json
from playwright.async_api import async_playwright

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(os.path.dirname(HERE))
NM = os.path.join(ROOT, 'node_modules')
OUT = os.path.join(ROOT, 'app', 'bio', 'models', 'detail')
CELLS = ['plant', 'animal', 'human', 'wbc', 'neuron', 'dna', 'cancer']
# gltfpack: -si share of triangles kept, -se error limit (share of the mesh size); the animal's 2000 ribosomes and the plant's
# finely made Golgi and ER need a looser limit to come down to a few hundred KB
PACK = {'plant': ['-si', '0.9'], 'animal': ['-si', '0.1', '-sa'], 'human': ['-si', '0.16', '-sa'], 'cancer': ['-si', '0.08', '-sa'], 'wbc': ['-si', '0.3'], 'neuron': ['-si', '0.8'], 'dna': ['-si', '1']}


async def run(cell, dump=None):
    async with async_playwright() as p:
        b = await p.chromium.launch(args=['--use-gl=swiftshader', '--enable-unsafe-swiftshader'])
        pg = await b.new_page()

        async def rt(r):
            u = r.request.url
            if u.startswith('http://local/raw/'):
                await r.fulfill(path=os.path.join(HERE, 'raw', 'cells', u[17:]), content_type='model/gltf-binary', headers={'Access-Control-Allow-Origin': '*'})
            elif u == 'http://local/spec.mjs':
                await r.fulfill(path=os.path.join(HERE, 'cells_spec.mjs'), content_type='application/javascript', headers={'Access-Control-Allow-Origin': '*'})
            elif u.startswith('http://local/'):
                await r.fulfill(path=os.path.join(NM, u[13:]), content_type='application/javascript', headers={'Access-Control-Allow-Origin': '*'})
            else:
                await r.continue_()
        await pg.route('**/*', rt)
        pg.on('console', lambda m: print('  console:', m.text) if m.type in ('error', 'warning') else None)
        h = f'id={cell}' + (f'&mode=dump&mat={dump}' if dump is not None else '')
        await pg.goto('file://' + os.path.join(HERE, 'cells_prep.html') + '#' + h)
        await pg.wait_for_function('window.DONE', timeout=600000)
        err = await pg.evaluate('window.ERR')
        if err:
            sys.exit(cell + ': ' + err)
        out = await pg.evaluate('window.OUT')
        names = await pg.evaluate('window.NAMES')
        await b.close()
    if dump is not None:
        print(out)
        return
    print(cell, json.dumps(names))
    os.makedirs(os.path.join(HERE, 'out'), exist_ok=True)
    raw, packed = os.path.join(HERE, 'out', f'c_{cell}_raw.glb'), os.path.join(HERE, 'out', f'c_{cell}.glb')
    open(raw, 'wb').write(base64.b64decode(out))
    # -kn keeps one node per structure, -km keeps the materials (their names are the structure keys)
    subprocess.run([os.path.join(NM, '.bin', 'gltfpack'), '-i', raw, '-o', packed, '-cc', '-kn', '-km', '-vpf', *PACK[cell]], check=True, capture_output=True)
    data = base64.b64encode(open(packed, 'rb').read()).decode()
    open(os.path.join(OUT, f'c_{cell}.js'), 'w').write(f'(window.MQDETAIL=window.MQDETAIL||{{}})["c_{cell}"]="{data}";\n')
    print(f'  -> app/bio/models/detail/c_{cell}.js', len(data) // 1024, 'KB')


async def thumbs():
    # each cell drawn whole by the page itself (dist/cells.html), 96 px, into app/bio/models/detail/c_thumbs.js, so the list
    # shows every cell before it has been opened
    sys.path.insert(0, os.path.join(ROOT, 'tests')); from helpers import route
    async with async_playwright() as p:
        b = await p.chromium.launch(args=['--use-angle=swiftshader', '--enable-unsafe-swiftshader'])
        pg = await b.new_page(viewport={'width': 1400, 'height': 820}); await pg.route('**/*', route)
        pg.on('pageerror', lambda e: print('  page error:', e))
        await pg.goto('file://' + os.path.join(ROOT, 'dist', 'cells.html'), wait_until='domcontentloaded'); out = {}
        await pg.wait_for_function("window.CELL3D && CELL3D.v.ready", timeout=300000)
        for c in CELLS:
            await pg.evaluate(f"CELLX.set('{c}')"); await pg.wait_for_function(f"window.CELL3D && CELL3D.v.ready === '{c}'", timeout=300000)
            out[c] = await pg.evaluate('CELL3D.v.snap(96)')
        await b.close()
    open(os.path.join(OUT, 'c_thumbs.js'), 'w').write('window.MQCELLTH=' + json.dumps(out) + ';\n')
    print('  -> app/bio/models/detail/c_thumbs.js', sum(len(v) for v in out.values()) // 1024, 'KB')


if __name__ == '__main__':
    a = sys.argv[1:]
    if '--thumbs' in a:
        asyncio.run(thumbs())
    elif '--dump' in a:
        i = a.index('--dump')
        asyncio.run(run(a[0], a[i + 1] if len(a) > i + 1 else ''))
    else:
        for c in (a or CELLS):
            asyncio.run(run(c))
