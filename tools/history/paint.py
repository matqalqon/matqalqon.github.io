"""The pictures of the History gallery (the museum hall of yot10's timeline): real paintings and photos from Wikimedia Commons,
public domain or CC BY-SA 4.0 (each credited in app/history/models/LICENSE.md), packed as WebP into app/history/models/p_<key>.js
(window.MQHM['p_<key>'] = base64), so a scene loads a picture only when it shows it.

    python3 -I tools/history/paint.py <folder with key.jpg files>

Download the files first (the 960px thumbnails Commons serves: upload.wikimedia.org/wikipedia/commons/thumb/<a>/<ab>/<name>/960px-<name>;
the source pages are listed in LICENSE.md). Prints each key's aspect (width / height), which content/history/yot.py gives as img.a.
"""
import base64, io, os, sys
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
OUT = os.path.join(ROOT, 'app', 'history', 'models')
LONG = 900   # the long side in pixels: the frame is about a third of the screen when the camera stands in front of it

src = sys.argv[1]
for f in sorted(os.listdir(src)):
    if not f.endswith('.jpg'): continue
    k = f[:-4]
    im = Image.open(os.path.join(src, f)).convert('RGB')
    s = LONG / max(im.size)
    if s < 1: im = im.resize((round(im.width * s), round(im.height * s)), Image.LANCZOS)
    b = io.BytesIO(); im.save(b, 'WEBP', quality=80, method=6)
    js = '(window.MQHM=window.MQHM||{})["p_%s"]="%s";\n' % (k, base64.b64encode(b.getvalue()).decode())
    open(os.path.join(OUT, 'p_%s.js' % k), 'w').write(js)
    print(k, im.size, 'aspect %.3f' % (im.width / im.height), len(js) // 1024, 'KB')
