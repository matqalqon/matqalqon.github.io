"""content/history/iso2.json: the ISO 3166-1 alpha-2 code for every country id (alpha-3) on the history maps.

Owner 2027-01-01: "rename countries to their 2 letter names, Uzbekistan to UZ". The maps label countries with these codes.
Run once after geo.json or geo_era.json changes: pip install pycountry && python3 tools/history/iso2.py
Areas with no ISO code (disputed: Kashmir, Northern Cyprus, Kosovo, Somaliland) are left out and keep their names.
"""
import json, os
import pycountry

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
H = os.path.join(ROOT, 'content', 'history')
ids = set()
g = json.load(open(os.path.join(H, 'geo.json')))
for k in ('world', 'ca'):
    ids.update(c['id'] for c in g[k])
out = {}
for i in sorted(ids):
    c = pycountry.countries.get(alpha_3=i)
    if c:
        out[i] = c.alpha_2
json.dump(out, open(os.path.join(H, 'iso2.json'), 'w'), separators=(',', ':'), sort_keys=True)
print(len(out), 'codes;', 'no code:', sorted(i for i in ids if i not in out and not i.startswith('UZ-')))
