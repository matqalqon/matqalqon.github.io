"""Real Tashkent for the History scenes (yot.5): the city from space and its buildings in 3D.

Sources (both free, with credit; app/history/models/LICENSE.md):
  - Copernicus Sentinel-2 L2A, 10 August 2025, tile 42TWL, true colour (TCI), read from the public COGs on AWS
    (sentinel-cogs.s3.us-west-2.amazonaws.com); the inner image is the city at 10 m a pixel, the outer one the whole tile.
  - Overture Maps buildings (release 2026-12-16.0, ODbL: OpenStreetMap contributors and others), downloaded to a parquet file
    first (tools/history/README.md), with height or floors where known.
Writes app/history/models/tashkent.js: window.MQHM.tashkent = base64 of a small binary (see pack() below).
Run: python3 tools/history/tashkent.py <buildings.parquet> <roads.parquet>     (needs rasterio, pyarrow, shapely, pyproj, pillow)
The roads are Overture transportation segments (same release and licence). Trees are placed where the image is green
(one 10 m pixel, one tree), near the scene's places only, never on a building or a road.
"""
import io, os, sys, json, math, struct, base64
import numpy as np, rasterio, pyarrow.parquet as pq, pyarrow.compute as pc
from rasterio.warp import transform_bounds
from rasterio.windows import from_bounds
from rasterio.enums import Resampling
from shapely import wkb, transform as stransform
from pyproj import Transformer
from PIL import Image, ImageEnhance, ImageDraw

os.environ.setdefault('CURL_CA_BUNDLE', '/root/.ccr/ca-bundle.crt'); os.environ['GDAL_DISABLE_READDIR_ON_OPEN'] = 'EMPTY_DIR'
TCI = '/vsicurl/https://sentinel-cogs.s3.us-west-2.amazonaws.com/sentinel-s2-l2a-cogs/42/T/WL/2025/8/S2A_42TWL_20250810_0_L2A/TCI.tif'
B = (69.13, 41.20, 69.42, 41.42)                       # the city, lon/lat
T = Transformer.from_crs('EPSG:4326', 'EPSG:32642', always_xy=True)
# the places the scene stands on (Overture places, checked against the building footprints)
PTS = {'om': (69.26544, 41.31455),    # Oliy Majlis: the 107 m square building, 5 floors
       'cec': (69.28845, 41.30582),   # Central Election Commission
       'tv': (69.28468, 41.34554),    # Tashkent Television Tower
       'pr': (69.2050, 41.2860)}      # a polling station: an illustration in Chilonzor, not a particular one
CLEAR = {'om': 190, 'tv': 40, 'pr': 50}  # real buildings under our own models are left out

def jpeg(a, size, q):
    im = Image.fromarray(np.moveaxis(a, 0, -1)).resize((size, size), Image.LANCZOS)
    im = ImageEnhance.Contrast(ImageEnhance.Brightness(im).enhance(1.12)).enhance(1.12)
    b = io.BytesIO(); im.save(b, 'JPEG', quality=q, optimize=True); return b.getvalue()

WID = {'trunk': 26, 'motorway': 28, 'primary': 20, 'secondary': 15, 'tertiary': 11, 'residential': 7, 'unclassified': 7, 'living_street': 6, 'service': 4, 'pedestrian': 5}

def main(parq, rparq):
    with rasterio.open(TCI) as r:
        bb = transform_bounds('EPSG:4326', r.crs, *B); bb = (bb[0], bb[1], bb[0] + 24400, bb[1] + 24400)   # square, metres
        inner = r.read(window=from_bounds(*bb, transform=r.transform), out_shape=(3, 2440, 2440), resampling=Resampling.bilinear)
        outer = r.read(out_shape=(3, 1536, 1536), resampling=Resampling.average); ob = r.bounds
    cx, cy = (bb[0] + bb[2]) / 2, (bb[1] + bb[3]) / 2
    loc = lambda e, n: (e - cx, -(n - cy))                     # scene x east, z south, metres
    pts = {k: loc(*T.transform(*v)) for k, v in PTS.items()}
    tb = pq.read_table(parq); rows = tb.to_pylist(); print('buildings in', len(rows))
    keep = []
    for r in rows:
        g = wkb.loads(r['geometry']); g = stransform(g, lambda c: np.column_stack(T.transform(c[:, 0], c[:, 1])))
        if g.geom_type == 'MultiPolygon': g = max(g.geoms, key=lambda p: p.area)
        if g.area < 60: continue
        c = g.centroid; x, z = loc(c.x, c.y); d0 = math.hypot(x, z)
        near = min(math.hypot(x - px, z - pz) for px, pz in pts.values())
        if d0 > 4200 and near > 1300: continue
        if any(math.hypot(x - pts[k][0], z - pts[k][1]) < rr for k, rr in CLEAR.items()): continue
        h = r['height'] or (r['num_floors'] * 3.2 if r['num_floors'] else (4.5 if g.area < 250 else 8 if g.area < 900 else 13))
        p = g.simplify(1.2, preserve_topology=True).exterior; cs = list(p.coords)[:-1]
        if len(cs) < 3 or len(cs) > 40: continue
        keep.append((h, [loc(e, n) for e, n in cs]))
    print('kept', len(keep))
    near = lambda x, z, d0, d1: math.hypot(x, z) < d0 or min(math.hypot(x - px, z - pz) for px, pz in pts.values()) < d1
    roads = []
    for r in pq.read_table(rparq).to_pylist():
        if r['subtype'] != 'road' or r['class'] not in WID: continue
        g = wkb.loads(r['geometry']); g = stransform(g, lambda c: np.column_stack(T.transform(c[:, 0], c[:, 1]))).simplify(1.5)
        cs = [loc(e, n) for e, n in g.coords]; m = cs[len(cs) // 2]
        if not near(m[0], m[1], 4200, 1300) or len(cs) < 2: continue
        from shapely.geometry import LineString, Point
        if LineString(cs).distance(Point(pts['pr'])) < 55: continue   # the school's grounds
        roads.append((WID[r['class']], cs))
    print('roads', len(roads))
    # trees: green pixels of the image near the places, off buildings and roads (a 10 m grid, as the image)
    N = inner.shape[1]; px = lambda x, z: ((x + 12200) / 24400 * N, (z + 12200) / 24400 * N)
    mask = Image.new('L', (N, N), 0); dr = ImageDraw.Draw(mask)
    for h, cs in keep: dr.polygon([px(x, z) for x, z in cs], fill=255)
    for w, cs in roads: dr.line([px(x, z) for x, z in cs], fill=255, width=max(1, int(w / 10 + .5)))
    mk = np.array(mask); R_, G_, B_ = [inner[i].astype(float) for i in range(3)]
    green = (G_ > R_ * 1.04) & (G_ > B_ * 1.12) & (G_ < 150) & (mk == 0)
    rng = np.random.default_rng(7); trees = []
    for j, i in zip(*np.nonzero(green)):
        x = (i + .5) / N * 24400 - 12200; z = (j + .5) / N * 24400 - 12200
        if not near(x, z, 0, 1250): continue
        if any(math.hypot(x - pts[k][0], z - pts[k][1]) < rr + 15 for k, rr in CLEAR.items()): continue
        trees.append((x + rng.uniform(-4, 4), z + rng.uniform(-4, 4), int(min(255, 40 + (150 - G_[j, i]) * 2))))
    print('trees', len(trees))
    # binary: 'MQT1', inner/outer JPEG sizes, the outer image's bounds (scene metres), the points, then the buildings:
    # count, then per building: n (u8), height in 0.25 m (u16), n x (x, z) int16 in 0.5 m
    out = io.BytesIO(); J1, J2 = jpeg(inner, 2048, 82), jpeg(outer, 1536, 74)
    ox0, oz0 = loc(ob.left, ob.top); ox1, oz1 = loc(ob.right, ob.bottom)
    out.write(b'MQT1'); out.write(struct.pack('<II', len(J1), len(J2))); out.write(struct.pack('<5f', 24400, ox0, oz0, ox1, oz1))
    out.write(struct.pack('<I', len(pts)))
    for k, (x, z) in pts.items(): out.write(k.encode().ljust(4, b' ')); out.write(struct.pack('<2f', x, z))
    out.write(J1); out.write(J2); out.write(struct.pack('<I', len(keep)))
    for h, cs in keep:
        out.write(struct.pack('<BH', len(cs), min(65535, int(h * 4))))
        out.write(np.array([[round(x * 2), round(z * 2)] for x, z in cs], dtype='<i2').tobytes())
    out.write(struct.pack('<I', len(roads)))
    for w, cs in roads:
        out.write(struct.pack('<BH', w, len(cs))); out.write(np.array([[round(x * 2), round(z * 2)] for x, z in cs], dtype='<i2').tobytes())
    out.write(struct.pack('<I', len(trees))); out.write(np.array([[round(x * 2), round(z * 2)] for x, z, _ in trees], dtype='<i2').tobytes()); out.write(bytes(t for _, _, t in trees))
    data = out.getvalue(); print('bytes', len(data), 'images', len(J1), len(J2))
    dst = os.path.join(os.path.dirname(__file__), '..', '..', 'app', 'history', 'models', 'tashkent.js')
    open(dst, 'w').write('(window.MQHM=window.MQHM||{})["tashkent"]="%s";\n' % base64.b64encode(data).decode())
    json.dump({k: [round(v[0], 1), round(v[1], 1)] for k, v in pts.items()}, sys.stdout); print()

if __name__ == '__main__':
    main(sys.argv[1], sys.argv[2])
