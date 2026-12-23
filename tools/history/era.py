"""Build content/history/geo_era.json: the borders of past years for the History maps, from CShapes 2.0.

CShapes 2.0 (Schvitz, Girardin, Rüegger, Weidmann, Cederman, Gleditsch; ETH Zürich and Konstanz, 2022) maps every state and
dependency (protectorates such as the Emirate of Bukhara and the Khanate of Khiva) from 1886 to 2019, with the dates each
border held. It is taken from the R package `cshapes` 2.0 (GPL >= 2), file inst/extdata/cshapes_2_gw.topojson.xz.

Run once (the output is committed):  python3 tools/history/era.py <cshapes_2_gw.topojson>
Each date below becomes a list of the units that held on that day inside the regional frame, cut to it and thinned.
"""
import json, os, sys
sys.path.insert(0, os.path.dirname(__file__))
from geo import dp, clip, rnd, FRAME

SRC = sys.argv[1]
OUT = os.path.join(os.path.dirname(__file__), '..', '..', 'content', 'history', 'geo_era.json')
DATES = {'1914': '1914-01-01'}
# the names on the map in three languages (CShapes names are English)
NAMES = {
    'Russia (Soviet Union)': ('Rossiya imperiyasi (Turkiston)', 'Российская империя (Туркестан)', 'Russian Empire (Turkestan)'),
    'Bokhara': ('Buxoro amirligi', 'Бухарский эмират', 'Emirate of Bukhara'),
    'Khiva': ('Xiva xonligi', 'Хивинское ханство', 'Khanate of Khiva'),
    'Afghanistan': ('Afg\'oniston', 'Афганистан', 'Afghanistan'),
    'Iran (Persia)': ('Eron (Fors)', 'Иран (Персия)', 'Iran (Persia)'),
    'China': ('Xitoy', 'Китай', 'China'),
    'India': ('Britaniya Hindistoni', 'Британская Индия', 'British India'),
    'Turkey (Ottoman Empire)': ('Usmonli imperiyasi', 'Османская империя', 'Ottoman Empire'),
    'United Arab Emirates': ('Shartnomaviy amirliklar', 'Договорный Оман', 'Trucial States'),
    'Oman': ('Ummon', 'Оман', 'Oman'), 'Tibet': ('Tibet', 'Тибет', 'Tibet'), 'Bhutan': ('Butan', 'Бутан', 'Bhutan'), 'Nepal': ('Nepal', 'Непал', 'Nepal'),
}

topo = json.load(open(SRC))
tr = topo.get('transform')
def arc(i):
    a = topo['arcs'][i if i >= 0 else ~i]; pts, x, y = [], 0, 0
    for p in a:
        if tr: x += p[0]; y += p[1]; pts.append((x * tr['scale'][0] + tr['translate'][0], y * tr['scale'][1] + tr['translate'][1]))
        else: pts.append(tuple(p))
    return pts if i >= 0 else pts[::-1]
def ring(ids):
    out = []
    for i in ids: pts = arc(i); out += pts if not out else pts[1:]
    return out
def rings(g):
    if g['type'] == 'Polygon': return [ring(r) for r in g['arcs']]
    if g['type'] == 'MultiPolygon': return [ring(r) for poly in g['arcs'] for r in poly]
    return []

geoms = list(topo['objects'].values())[0]['geometries']
out = {'src': 'CShapes 2.0 (ETH Zürich / Univ. Konstanz), via the R package cshapes 2.0, GPL >= 2', 'eras': {}}
for key, day in DATES.items():
    units = []
    for g in geoms:
        p = g.get('properties', {})
        if not (p['start'] <= day <= p['end']): continue
        rr = []
        for r in rings(g):
            c = clip(r, FRAME)
            if len(c) < 4: continue
            c = rnd(dp(c, .03), 2)
            if len(c) >= 4: rr.append(c)
        if not rr: continue
        n = NAMES.get(p['country_name'])
        if not n: print('no name for', p['country_name']); n = (p['country_name'],) * 3
        units.append({'id': str(p['gwcode']), 'n': n, 'st': p['status'], 'cap': [round(p['caplong'], 2), round(p['caplat'], 2)], 'r': rr})
    out['eras'][key] = units
    print(key, [(u['n'][2], sum(len(r) for r in u['r'])) for u in units])
json.dump(out, open(OUT, 'w'), ensure_ascii=False, separators=(',', ':'))
print('wrote', OUT, os.path.getsize(OUT))
