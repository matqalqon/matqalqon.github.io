# Shrink the textures inside a GLB before gltfpack (which keeps images as they are): every image is scaled to at most
# MAX pixels and saved as JPEG (PNG only when it really uses transparency); empty emissive maps are dropped.
# Usage: python3 tools/bio/glbimg.py in.glb out.glb [MAX=512]
import io, json, struct, sys
from PIL import Image

src, dst = sys.argv[1], sys.argv[2]
MAX = int(sys.argv[3]) if len(sys.argv) > 3 else 512
b = open(src, 'rb').read()
n = struct.unpack('<I', b[12:16])[0]; j = json.loads(b[20:20 + n])
bin0 = 20 + n + 8; blob = b[bin0:bin0 + struct.unpack('<I', b[20 + n:24 + n])[0]]
views = [blob[v.get('byteOffset', 0):v.get('byteOffset', 0) + v['byteLength']] for v in j['bufferViews']]
# emissive maps that are black everywhere add nothing: drop them
for m in j.get('materials', []):
    t = m.get('emissiveTexture')
    if t is not None:
        im = j['images'][j['textures'][t['index']]['source']]
        if Image.open(io.BytesIO(views[im['bufferView']])).convert('L').getextrema()[1] < 8:
            del m['emissiveTexture']; m.pop('emissiveFactor', None)
for im in j.get('images', []):
    I = Image.open(io.BytesIO(views[im['bufferView']]))
    alpha = I.mode in ('RGBA', 'LA') or (I.mode == 'P' and 'transparency' in I.info)
    if alpha: I = I.convert('RGBA'); alpha = I.getchannel('A').getextrema()[0] < 250
    I = I.convert('RGBA' if alpha else 'RGB')
    if max(I.size) > MAX: I.thumbnail((MAX, MAX), Image.LANCZOS)
    out = io.BytesIO(); I.save(out, 'PNG' if alpha else 'JPEG', quality=84, optimize=True)
    views[im['bufferView']] = out.getvalue(); im['mimeType'] = 'image/png' if alpha else 'image/jpeg'
# one buffer again, every view 4-byte aligned
data, off = bytearray(), 0
for v, d in zip(j['bufferViews'], views):
    data += b'\0' * (-len(data) % 4); v['byteOffset'] = len(data); v['byteLength'] = len(d); data += d
data += b'\0' * (-len(data) % 4)
j['buffers'] = [{'byteLength': len(data)}]
js = json.dumps(j, separators=(',', ':')).encode(); js += b' ' * (-len(js) % 4)
out = struct.pack('<III', 0x46546C67, 2, 12 + 8 + len(js) + 8 + len(data)) + struct.pack('<II', len(js), 0x4E4F534A) + js + struct.pack('<II', len(data), 0x004E4942) + bytes(data)
open(dst, 'wb').write(out)
print(dst, len(out))
