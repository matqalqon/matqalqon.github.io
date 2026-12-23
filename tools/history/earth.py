"""Packs the real Earth and the flags for the History globe (yot.8) into app/history/models/.

  earth.js       NASA Visible Earth "Blue Marble" (land, ocean, ice), public domain, 2048 x 1024 JPEG
  earthnight.js  NASA "Earth at night" (city lights), public domain, 2048 x 1024 JPEG
  flags.js       country flags (flag-icons, MIT), SVG text for the countries the globe pins, keyed by ISO 3166 alpha-3

The two NASA pictures are taken from the npm package three-globe (MIT; example/img/earth-blue-marble.jpg and earth-night.jpg),
because Wikimedia answers this environment with 429. Usage:

  npm pack three-globe flag-icons            # in an empty folder, then untar both
  python3 -I tools/history/earth.py <three-globe package dir> <flag-icons package dir>
"""
import base64, io, json, os, sys
from PIL import Image

OUT = os.path.join(os.path.dirname(__file__), '..', '..', 'app', 'history', 'models')
# alpha-3 -> alpha-2 for every country the globe can pin a flag on (content/history/yot.py, yot8)
A2 = dict(UZB='uz', TUR='tr', CHN='cn', KOR='kr', USA='us', DEU='de', FRA='fr', GBR='gb', JPN='jp', ITA='it', RUS='ru', IND='in', PAK='pk', IRN='ir',
          AUT='at', BEL='be', DNK='dk', FIN='fi', GRC='gr', IRL='ie', LUX='lu', NLD='nl', PRT='pt', ESP='es', SWE='se',
          EGY='eg', DZA='dz', MAR='ma', TUN='tn', LBY='ly', ZAF='za', NGA='ng', AUS='au', NZL='nz', BRA='br', CAN='ca')


def pack(name, data):
    with open(os.path.join(OUT, name + '.js'), 'w') as f:
        f.write('(window.MQHM=window.MQHM||{})["%s"]="%s";\n' % (name, base64.b64encode(data).decode()))


def jpeg(path, q):
    im = Image.open(path).convert('RGB').resize((2048, 1024), Image.LANCZOS); b = io.BytesIO(); im.save(b, 'JPEG', quality=q, optimize=True, progressive=True); return b.getvalue()


tg, fi = sys.argv[1], sys.argv[2]
pack('earth', jpeg(os.path.join(tg, 'example', 'img', 'earth-blue-marble.jpg'), 84))
pack('earthnight', jpeg(os.path.join(tg, 'example', 'img', 'earth-night.jpg'), 80))
pack('flags', json.dumps({k: open(os.path.join(fi, 'flags', '4x3', v + '.svg')).read() for k, v in A2.items()}, separators=(',', ':')).encode())
print('ok')
