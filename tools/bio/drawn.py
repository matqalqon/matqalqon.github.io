# Export the body's drawn organs (the shapes app/bio/body.js makes in code: joints, glands, lymph nodes, the uterus, ...)
# and the look of every organ tissue, for the organ library (organs.html), into app/bio/models/drawn.js:
#   window.MQDRAWN = { style: { '<organ>[~tissue]': [colour, roughness, clearcoat] }, packed: [organs with meshes in the packs],
#                      org: { '<organ>': [[key, positions (int16, base64), index (uint16 below 65 536 points, else uint32; base64), min xyz, max xyz], ...] } }
# Run after `python3 build/build_site.py`, and again whenever a drawn shape or a colour in body.js changes.
import asyncio, os, sys
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
sys.path.insert(0, os.path.join(ROOT, 'tests'))
from helpers import ARGS, route
from playwright.async_api import async_playwright

JS = r"""() => {
  const b64 = a => { const u = new Uint8Array(a.buffer, a.byteOffset, a.byteLength); let s = ''; for (let i = 0; i < u.length; i += 0x8000) s += String.fromCharCode.apply(null, u.subarray(i, i + 0x8000)); return btoa(s); };
  const style = {}, org = {}, packed = new Set(), V = new BODY.camera.position.constructor();
  for (const id in BODY.G) BODY.G[id].traverse(m => {
    if (!m.isMesh || m.userData.real || m.material.colorWrite === false && !m.userData.ghost) return;
    const key = m.userData.t ? id + '~' + m.userData.t : id, mt = m.material;
    if (!style[key] && mt.color) style[key] = ['#' + mt.color.getHexString(), +(mt.roughness ?? 0.5).toFixed(2), +(mt.clearcoat ?? 0).toFixed(2)];
    if ('t' in m.userData) packed.add(id);
    if ('t' in m.userData || !mt.userData.U) return;   // from the anatomy packs (the library loads those itself), or an artist's model
    m.updateMatrixWorld(true); const P = m.geometry.attributes.position, n = P.count, w = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) { V.fromBufferAttribute(P, i).applyMatrix4(m.matrixWorld); w[i * 3] = V.x; w[i * 3 + 1] = V.y; w[i * 3 + 2] = V.z; }
    const mn = [1e9, 1e9, 1e9], mx = [-1e9, -1e9, -1e9]; for (let i = 0; i < n * 3; i++) { mn[i % 3] = Math.min(mn[i % 3], w[i]); mx[i % 3] = Math.max(mx[i % 3], w[i]); }
    const q = new Int16Array(n * 3); for (let i = 0; i < n * 3; i++) { const c = i % 3, r = mx[c] - mn[c] || 1; q[i] = Math.round((w[i] - mn[c]) / r * 65535 - 32768); }
    let I = m.geometry.index ? m.geometry.index.array : Uint32Array.from({ length: n }, (_, i) => i);
    if (m.matrixWorld.determinant() < 0) { I = Uint32Array.from(I); for (let i = 0; i < I.length; i += 3) { const t = I[i]; I[i] = I[i + 1]; I[i + 1] = t; } }
    (org[id] = org[id] || []).push([key, b64(q), b64(n < 65536 ? Uint16Array.from(I) : Uint32Array.from(I)), mn.map(v => +v.toFixed(4)), mx.map(v => +v.toFixed(4))]);
  });
  return { style, packed: [...packed], org };
}"""

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(args=ARGS); pg = await b.new_page()
        await pg.route('**/*', route); await pg.goto('file://' + ROOT + '/dist/body.html')
        await pg.wait_for_function("window.BODY && BODY.LOADED.has('core')", timeout=180000)
        await pg.evaluate("BODY.loadAll()"); await pg.wait_for_function("['core','musc','skin'].every(k => BODY.LOADED.has(k))", timeout=180000)
        await pg.wait_for_timeout(1500)
        d = await pg.evaluate(JS); await b.close()
    import json
    out = os.path.join(ROOT, 'app', 'bio', 'models', 'drawn.js')
    open(out, 'w').write('window.MQDRAWN=' + json.dumps(d, separators=(',', ':')) + ';\n')
    print('drawn.js', os.path.getsize(out), 'bytes,', len(d['org']), 'drawn organs,', len(d['style']), 'looks')
asyncio.run(main())
