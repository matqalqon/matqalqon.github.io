"""Build content/history/geo.json: the maps of the History subject, from Natural Earth (public domain).

Run once (the output is committed):  python3 tools/history/geo.py <folder with the Natural Earth geojson files>
  ne_110m_admin_0_countries.geojson -> 'world' (every country, for the globe and the world map)
  ne_50m_admin_0_countries.geojson  -> 'ca'    (Central Asia and its neighbours, finer, cut to the frame)
  ne_10m_rivers_lake_centerlines    -> rivers of the region (Amu, Syr, Zarafshon, Panj, Naryn, Indus...)
  ne_50m_lakes                      -> Aral Sea, Issyk-Kul, Balkhash
  ne_10m_admin_1_states_provinces   -> 'uzr' (the regions of Uzbekistan, ISO 3166-2 codes)
Coordinates are [lon, lat] in degrees, rounded; lines are thinned with Douglas-Peucker.
"""
import json, math, os, sys

SRC = sys.argv[1] if len(sys.argv) > 1 else '.'
OUT = os.path.join(os.path.dirname(__file__), '..', '..', 'content', 'history', 'geo.json')
FRAME = (44.0, 24.0, 92.0, 56.0)   # lon0, lat0, lon1, lat1 of the regional map


def dp(pts, tol):
    if len(pts) < 3: return pts
    keep = [False] * len(pts); keep[0] = keep[-1] = True; st = [(0, len(pts) - 1)]
    while st:
        a, b = st.pop(); (x1, y1), (x2, y2) = pts[a], pts[b]; dx, dy = x2 - x1, y2 - y1; L = math.hypot(dx, dy) or 1e-12
        best, bi = -1, -1
        for i in range(a + 1, b):
            x, y = pts[i]; d = abs(dy * (x - x1) - dx * (y - y1)) / L if L > 1e-12 else math.hypot(x - x1, y - y1)
            if d > best: best, bi = d, i
        if best > tol: keep[bi] = True; st += [(a, bi), (bi, b)]
    return [p for p, k in zip(pts, keep) if k]


def clip(ring, box):
    """Sutherland-Hodgman: a ring cut to a rectangle."""
    x0, y0, x1, y1 = box
    def cut(pts, inside, inter):
        out = []
        for i in range(len(pts)):
            p, q = pts[i - 1], pts[i]
            if inside(q):
                if not inside(p): out.append(inter(p, q))
                out.append(q)
            elif inside(p): out.append(inter(p, q))
        return out
    def ix(xc):
        return lambda p, q: (xc, p[1] + (q[1] - p[1]) * (xc - p[0]) / ((q[0] - p[0]) or 1e-12))
    def iy(yc):
        return lambda p, q: (p[0] + (q[0] - p[0]) * (yc - p[1]) / ((q[1] - p[1]) or 1e-12), yc)
    pts = ring
    for inside, inter in ((lambda p: p[0] >= x0, ix(x0)), (lambda p: p[0] <= x1, ix(x1)), (lambda p: p[1] >= y0, iy(y0)), (lambda p: p[1] <= y1, iy(y1))):
        if not pts: break
        pts = cut(pts, inside, inter)
    return pts


def rnd(pts, d):
    out = []
    for x, y in pts:
        q = [round(x, d), round(y, d)]
        if not out or out[-1] != q: out.append(q)
    return out


def polys(g):
    return [g['coordinates']] if g['type'] == 'Polygon' else g['coordinates']


def code(p):
    c = p.get('ISO_A3') or '-99'
    return p.get('ADM0_A3') if c == '-99' else c


def area(r):
    return abs(sum(r[i - 1][0] * r[i][1] - r[i][0] * r[i - 1][1] for i in range(len(r)))) / 2


def countries(path, tol, d, box=None, minA=0.0):
    out = []
    for f in json.load(open(path))['features']:
        p = f['properties']; rings = []
        for poly in polys(f['geometry']):
            r = [tuple(x) for x in poly[0]]   # outer rings only (holes are lakes, drawn separately)
            if box: r = clip(r, box)
            if len(r) < 3 or area(r) < minA: continue
            r = rnd(dp(r + [r[0]], tol), d)
            if len(r) >= 4: rings.append(r[:-1] if r[0] == r[-1] else r)
        if rings:
            out.append({'id': code(p), 'en': p['NAME_EN'], 'ru': p['NAME_RU'], 'lx': round(p['LABEL_X'], 2), 'ly': round(p['LABEL_Y'], 2), 'r': rings})
    return out


def main():
    world = countries(os.path.join(SRC, 'ne_110m_admin_0_countries.geojson'), 0.25, 1, minA=0.3)
    ca = countries(os.path.join(SRC, 'ne_50m_admin_0_countries.geojson'), 0.04, 2, FRAME, 0.02)
    want = {'Amu  Darya': 'amu', 'Syr  Darya': 'syr', 'Zarafshon': 'zar', 'Panj': 'panj', 'Naryn': 'naryn', 'Indus': 'indus', 'Ile': 'ili',
            'Harirud': 'harirud', 'Helmand': 'helmand', 'Kura': 'kura', 'Atrek': 'atrek', 'Tarim': 'tarim', 'Chenab': 'chenab', 'Jhelum': 'jhelum', 'Pamir': 'pamir', 'Vakhsh': 'vakhsh', 'Chirchiq': 'chirchiq'}
    rivers = {}
    for f in json.load(open(os.path.join(SRC, 'ne_10m_rivers_lake_centerlines.geojson')))['features']:
        k = want.get(f['properties'].get('name') or '')
        if not k: continue
        g = f['geometry']; lines = [g['coordinates']] if g['type'] == 'LineString' else g['coordinates']
        for ln in lines:
            ln = [p for p in ln if FRAME[0] <= p[0] <= FRAME[2] and FRAME[1] <= p[1] <= FRAME[3]]
            if len(ln) > 1: rivers.setdefault(k, []).append(rnd(dp([tuple(p) for p in ln], 0.02), 2))
    lakes = []
    for f in json.load(open(os.path.join(SRC, 'ne_50m_lakes.geojson')))['features']:
        n = f['properties'].get('name') or ''
        if n in ('Issyk-Kul', 'South Aral Sea', 'North Aral Sea', 'Lake Balkhash'):
            for poly in polys(f['geometry']):
                lakes.append({'n': n, 'r': rnd(dp([tuple(x) for x in poly[0]], 0.02), 2)})
    uzr = []
    for f in json.load(open(os.path.join(SRC, 'ne_10m_admin_1_states_provinces.geojson')))['features']:
        p = f['properties']
        if p.get('adm0_a3') != 'UZB': continue
        rings = [rnd(dp([tuple(x) for x in poly[0]], 0.012), 2) for poly in polys(f['geometry'])]
        rings = [r for r in rings if len(r) >= 4 and area(r) > 0.002]
        uzr.append({'id': p['iso_3166_2'], 'en': p['name_en'], 'ru': p['name_ru'], 'lx': round(p['longitude'], 2), 'ly': round(p['latitude'], 2), 'r': rings})
    json.dump({'src': 'Natural Earth (public domain), naturalearthdata.com', 'frame': FRAME, 'world': world, 'ca': ca, 'rivers': rivers, 'lakes': lakes, 'uzr': uzr},
              open(OUT, 'w'), separators=(',', ':'), ensure_ascii=False)
    print('geo.json', os.path.getsize(OUT), 'bytes; world', len(world), 'ca', len(ca), 'rivers', sorted(rivers), 'lakes', len(lakes), 'uz regions', len(uzr))


if __name__ == '__main__':
    main()
