# Shared by every browser test: the repository root, Chromium flags for WebGL without a GPU,
# and route(), which serves three.js and KaTeX from node_modules instead of the CDN and blocks
# every other network request, so the tests need no network and never touch a real server.
import os
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.makedirs(os.path.join(ROOT, '.shots'), exist_ok=True)
ARGS = ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist']   # SwiftShader: software WebGL
NM = os.path.join(ROOT, 'node_modules') + '/'
LIBS = {'cdn.jsdelivr.net/npm/pdfjs-dist@6.5.438/': 'pdfjs-dist/', 'cdn.jsdelivr.net/npm/tesseract.js@7.0.0/': 'tesseract.js/',
        'cdn.jsdelivr.net/npm/tesseract.js-core@7.0.0/': 'tesseract.js-core/', 'cdn.jsdelivr.net/npm/mammoth@1.13.1/': 'mammoth/',
        'cdn.jsdelivr.net/npm/jszip@3.10.2/': 'jszip/', 'cdn.jsdelivr.net/npm/@tesseract.js-data/': '@tesseract.js-data/'}
async def route(r):
    u=r.request.url
    if 'cdn.jsdelivr.net/npm/three@0.187.0/' in u:
        p=NM+'three/'+u.split('three@0.187.0/')[1]
        await (r.fulfill(path=p, content_type='application/javascript') if os.path.exists(p) else r.abort())
    elif '/KaTeX/0.16.9/' in u:
        p=NM+'katex/dist/'+u.split('/KaTeX/0.16.9/')[1]
        await (r.fulfill(path=p) if os.path.exists(p) else r.abort())
    elif any(k in u for k in LIBS):   # the homework reader's libraries (app/web/reader.js)
        k = next(k for k in LIBS if k in u); p = NM + LIBS[k] + u.split(k, 1)[1].split('?')[0]
        ct = 'application/javascript' if p.endswith(('.js', '.mjs')) else 'application/wasm' if p.endswith('.wasm') else 'application/octet-stream'
        await (r.fulfill(path=p, headers={'content-type': ct, 'access-control-allow-origin': '*'}) if os.path.isfile(p) else r.abort())
    elif u.startswith('file://'): await r.continue_()
    else: await r.abort()
