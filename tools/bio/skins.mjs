// The realistic outer bodies (owner, 2026-12-22: "I want exactly like this"): a sculpted male and a female base mesh from
// Sketchfab (CC BY 4.0), fitted onto the BodyParts3D anatomy: arms lowered to its pose, scaled to its height, centred.
//   node skins.mjs male.glb female.glb   ->  out/skinM.js, out/skinF.js (copy to app/bio/models/detail/)
import fs from 'fs'; import { execFileSync } from 'child_process';
import * as THREE from 'three'; import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { mergeVertices } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

// the anatomy (page units, feet at y = 0): height, and the right arm's shoulder joint and wrist (LM in app/bio/body.js)
const Y0 = -0.136, Y1 = 16.418, H = Y1 - Y0, S = [1.67, 13.29], W = [2.53, 8.23];
const ARM = Math.atan2(W[0] - S[0], S[1] - W[1]);   // the arm's angle out from vertical (about 9.6 degrees)

async function load(f) {
  const b = fs.readFileSync(f), ab = b.buffer.slice(b.byteOffset, b.byteOffset + b.length);
  const g = await new Promise((ok, no) => new GLTFLoader().parse(ab, '', ok, no)); g.scene.updateMatrixWorld(true);
  const parts = []; g.scene.traverse(m => { if (m.isMesh) { const q = m.geometry.clone(); q.applyMatrix4(m.matrixWorld); parts.push({ name: m.name, g: q }); } });
  return parts;
}
// fit: scale to the anatomy's height, centre, then turn each arm down about its shoulder to the anatomy's angle
// the cranium: top, and centre and width of the slice d units below the top
function crown(parts, d) { let top = -Infinity; for (const p of parts) { const P = p.g.attributes.position; for (let i = 0; i < P.count; i++) top = Math.max(top, P.getY(i)); }
  const b = new THREE.Box3(), v = new THREE.Vector3(); for (const p of parts) { const P = p.g.attributes.position; for (let i = 0; i < P.count; i++) if (P.getY(i) > top - d) b.expandByPoint(v.fromBufferAttribute(P, i)); }
  return { top, c: b.getCenter(new THREE.Vector3()), w: b.max.x - b.min.x }; }
// the hair: its own dummy head is put on the body's head (same top, centre and cranium width), the dummy left out
// the female sculpt's skull is fuller than the hair model's dummy head: the hair is made this much larger, so it lies on
// the scalp instead of under it (checked in close-up renders of the head)
const HAIRK = 1.12;
function hair(body, hp) {
  const head = hp.filter(p => !/hair/i.test(p.name)), hs = hp.filter(p => /hair/i.test(p.name));
  const want = crown(body, 1.0), ratio = 1.0 / want.w;   // the slice as deep as it is wide x ratio, on both heads
  const hb = new THREE.Box3(); head.forEach(p => { p.g.computeBoundingBox(); hb.union(p.g.boundingBox); });
  let lo = 0, hi = hb.max.y - hb.min.y, got;
  for (let n = 0; n < 40; n++) { const d = (lo + hi) / 2; got = crown(head, d); if (d / got.w < ratio) lo = d; else hi = d; }
  const k = want.w / got.w * HAIRK;
  for (const p of hs) { const P = p.g.attributes.position;
    for (let i = 0; i < P.count; i++) P.setXYZ(i, want.c.x + (P.getX(i) - got.c.x) * k, want.top + (P.getY(i) - got.top) * k, want.c.z + (P.getZ(i) - got.c.z) * k); p.name = 'hair'; }
  console.log('hair scale', k.toFixed(5), 'cranium', want.w.toFixed(2)); return hs;
}
// the ankle of each leg, at a height read off each model's side profile (the hollow above the heel: about 0.9 dm on
// the male, 2.1 dm on the female, whose heel is lifted), centred in the leg there; and the angle from it to the toe
// tip in the side view (0 = straight down, growing toward the front, +z)
let FOOT = null;   // the male model's angle: the one the female's feet are turned to
function feet(parts, ankle) {
  const out = {}, angs = [];
  for (const side of ['r', 'l']) { const sg = side === 'r' ? 1 : -1, pts = [];
    for (const p of parts) { const P = p.g.attributes.position; for (let i = 0; i < P.count; i++) { const x = P.getX(i) * sg, y = P.getY(i) - Y0; if (x > 0.15 && y < 3.5) pts.push([y, P.getZ(i)]); } }
    const zs = pts.filter(([y]) => Math.abs(y - ankle) < 0.15).map(t => t[1]), A = { y: ankle + Y0, z: (Math.max(...zs) + Math.min(...zs)) / 2 };
    let tip = null, far = -1; for (const [py, pz] of pts) { const yy = py + Y0; if (yy > A.y) continue; const r = Math.hypot(pz - A.z, A.y - yy); if (r > far) { far = r; tip = [yy, pz]; } }
    out[side] = A; angs.push(Math.atan2(tip[1] - A.z, A.y - tip[0])); }
  out.ang = (angs[0] + angs[1]) / 2; return out;
}
function fit(parts, out, extra, ankle) {
  const bb = new THREE.Box3(); parts.forEach(p => { p.g.computeBoundingBox(); bb.union(p.g.boundingBox); });
  const k = H / (bb.max.y - bb.min.y), cx = (bb.min.x + bb.max.x) / 2, cz = (bb.min.z + bb.max.z) / 2;
  for (const p of parts) { const P = p.g.attributes.position; for (let i = 0; i < P.count; i++) P.setXYZ(i, (P.getX(i) - cx) * k, (P.getY(i) - bb.min.y) * k + Y0, (P.getZ(i) - cz) * k); }
  // the feet: the female model stands on her toes (owner, 2026-12-22: "make women to stand normally"); each foot is
  // turned about its ankle until it points like the male model's, then the body is scaled to the height again
  const ft = ankle ? feet(parts, ankle) : null;
  if (!ft) {}
  else if (FOOT === null) FOOT = ft.ang;
  else { const d = FOOT - ft.ang; console.log(out, 'feet', (ft.ang * 180 / Math.PI).toFixed(1), 'deg ->', (FOOT * 180 / Math.PI).toFixed(1));
    for (const p of parts) { const P = p.g.attributes.position;
      for (let i = 0; i < P.count; i++) { const x = P.getX(i), y = P.getY(i); if (y > 4) continue; const A = ft[x > 0 ? 'r' : 'l'];
        const w = 1 - THREE.MathUtils.smoothstep(y, A.y - 0.1, A.y + 0.35); if (w <= 0) continue;
        const a = d * w, u = P.getZ(i) - A.z, dd = A.y - y;
        P.setY(i, A.y - (dd * Math.cos(a) - u * Math.sin(a))); P.setZ(i, A.z + u * Math.cos(a) + dd * Math.sin(a)); } }
    const b2 = new THREE.Box3(); parts.forEach(p => { p.g.computeBoundingBox(); b2.union(p.g.boundingBox); }); const k2 = H / (b2.max.y - b2.min.y);
    for (const p of parts) { const P = p.g.attributes.position; for (let i = 0; i < P.count; i++) P.setXYZ(i, P.getX(i) * k2, (P.getY(i) - b2.min.y) * k2 + Y0, P.getZ(i) * k2); } }
  // the arm: right of a line from the armpit down and out; its angle measured from the points between elbow and wrist height
  const all = parts.flatMap(p => { const P = p.g.attributes.position, r = []; for (let i = 0; i < P.count; i++) r.push([P.getX(i), P.getY(i)]); return r; });
  const pit = [0.095 * H, 0.73 * H + Y0], slope = 0.27;   // x of the dividing line grows by `slope` per unit down
  const armSide = (x, y) => (Math.abs(x) - (pit[0] + Math.max(0, pit[1] - y) * slope)) / (0.02 * H);   // > 0: arm
  const piv = [S[0], S[1]];
  const sel = all.filter(([x, y]) => x > 0 && armSide(x, y) > 1 && y < 0.7 * H + Y0 && y > 0.5 * H + Y0);
  // the arm's axis: centroids of two height bands
  const band = (a, b) => { const q = sel.filter(([, y]) => y >= a && y < b); return [q.reduce((s, p) => s + p[0], 0) / q.length, q.reduce((s, p) => s + p[1], 0) / q.length]; };
  const hi = band(0.64 * H + Y0, 0.7 * H + Y0), lo = band(0.5 * H + Y0, 0.56 * H + Y0);
  const ang = Math.atan2(lo[0] - hi[0], hi[1] - lo[1]), turn = ang - ARM;
  console.log(out, 'scale', k.toFixed(4), 'arm', (ang * 180 / Math.PI).toFixed(1), 'deg ->', (ARM * 180 / Math.PI).toFixed(1));
  for (const p of parts) { const P = p.g.attributes.position;
    for (let i = 0; i < P.count; i++) { const x = P.getX(i), y = P.getY(i), s = Math.sign(x) || 1;
      // weight: 1 on the arm, 0 on the trunk, eased across the line and over the shoulder
      let w = THREE.MathUtils.smoothstep(armSide(x, y), -0.5, 1.5);
      if (y > pit[1]) w *= 1 - THREE.MathUtils.smoothstep(y, pit[1], piv[1] + 0.06 * H) * (1 - THREE.MathUtils.smoothstep(Math.abs(x), 0.1 * H, 0.15 * H));
      if (w <= 0) continue;
      // turn about the shoulder in the x-y plane, on the mirrored side (|x|): clockwise brings the arm down to the side
      const a = -turn * w, dx = Math.abs(x) - piv[0], dy = y - piv[1];
      P.setXY(i, s * (piv[0] + dx * Math.cos(a) - dy * Math.sin(a)), piv[1] + dx * Math.sin(a) + dy * Math.cos(a));
    } }
  if (extra) parts.push(...extra(parts));
  // a body sculpt split into pieces (the female one: 4, by the exporter's vertex limit) is joined into one mesh, so its
  // normals and shading run on across the cuts
  const big = parts.filter(p => p.name !== 'hair' && (p.g.computeBoundingBox(), p.g.boundingBox.max.y - p.g.boundingBox.min.y) > 8);
  if (big.length > 1) { const P = [], I = []; for (const p of big) { const g = p.g.index ? p.g : mergeVertices(p.g), o = P.length / 3;
      const pa = g.attributes.position.array; for (let k = 0; k < pa.length; k++) P.push(pa[k]); const ix = g.index.array; for (let k = 0; k < ix.length; k++) I.push(ix[k] + o); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setIndex(I);
    parts.splice(0, parts.length, { name: 'body', g: mergeVertices(g, 1e-4) }, ...parts.filter(p => !big.includes(p))); }
  for (const p of parts) { p.g.computeBoundingBox(); const b = p.g.boundingBox; console.log(' ', p.name, p.g.attributes.position.count, b.min.toArray().map(v => v.toFixed(2)).join(','), b.max.toArray().map(v => v.toFixed(2)).join(',')); }
  // one GLB, a mesh per part, positions and indices only (normals are made in the page)
  const meshes = parts.map(p => { let g = p.g; g.deleteAttribute('normal'); g.deleteAttribute('uv'); for (const k of Object.keys(g.attributes)) if (k !== 'position') g.deleteAttribute(k); g = mergeVertices(g);
    return { name: p.name, P: new Float32Array(g.attributes.position.array), I: new Uint32Array(g.index.array) }; });
  fs.mkdirSync('out', { recursive: true }); fs.writeFileSync(`out/${out}.raw.glb`, glb(meshes));
  execFileSync('../../node_modules/.bin/gltfpack', ['-i', `out/${out}.raw.glb`, '-o', `out/${out}.glb`, '-cc', '-kn', '-km', '-vp', '14'], { stdio: 'inherit' });
  const js = `// ${out}: see app/bio/models/LICENSE.md (CC BY 4.0), fitted to the BodyParts3D anatomy by tools/bio/skins.mjs\n(window.MQDETAIL=window.MQDETAIL||{})[${JSON.stringify(out)}]=${JSON.stringify(fs.readFileSync(`out/${out}.glb`).toString('base64'))};\n`;
  fs.writeFileSync(`out/${out}.js`, js); console.log(out, (js.length / 1e6).toFixed(2), 'MB');
}
function glb(meshes) {
  const bufs = [], json = { asset: { version: '2.0' }, scene: 0, scenes: [{ nodes: [] }], nodes: [], meshes: [], accessors: [], bufferViews: [], buffers: [] };
  let off = 0;
  meshes.forEach((m, i) => {
    const mn = [Infinity, Infinity, Infinity], mx = [-Infinity, -Infinity, -Infinity];
    for (let k = 0; k < m.P.length; k++) { mn[k % 3] = Math.min(mn[k % 3], m.P[k]); mx[k % 3] = Math.max(mx[k % 3], m.P[k]); }
    const pb = Buffer.from(m.P.buffer), ib = Buffer.from(m.I.buffer);
    json.bufferViews.push({ buffer: 0, byteOffset: off, byteLength: pb.length, target: 34962 }); bufs.push(pb); off += pb.length;
    json.bufferViews.push({ buffer: 0, byteOffset: off, byteLength: ib.length, target: 34963 }); bufs.push(ib); off += ib.length;
    json.accessors.push({ bufferView: 2 * i, componentType: 5126, count: m.P.length / 3, type: 'VEC3', min: mn, max: mx });
    json.accessors.push({ bufferView: 2 * i + 1, componentType: 5125, count: m.I.length, type: 'SCALAR' });
    json.meshes.push({ name: m.name, primitives: [{ attributes: { POSITION: 2 * i }, indices: 2 * i + 1 }] });
    json.nodes.push({ name: m.name, mesh: i }); json.scenes[0].nodes.push(i);
  });
  json.buffers.push({ byteLength: off });
  let js = Buffer.from(JSON.stringify(json)); js = Buffer.concat([js, Buffer.alloc((4 - js.length % 4) % 4, 32)]);
  const bin = Buffer.concat(bufs), h = Buffer.alloc(12), jh = Buffer.alloc(8), bh = Buffer.alloc(8);
  h.writeUInt32LE(0x46546C67, 0); h.writeUInt32LE(2, 4); h.writeUInt32LE(12 + 8 + js.length + 8 + bin.length, 8);
  jh.writeUInt32LE(js.length, 0); jh.writeUInt32LE(0x4E4F534A, 4); bh.writeUInt32LE(bin.length, 0); bh.writeUInt32LE(0x004E4942, 4);
  return Buffer.concat([h, jh, js, bh, bin]);
}
const [male, female, hairF] = process.argv.slice(2);
fit(await load(male), 'skinM', null, 0.9); const hp = await load(hairF); fit(await load(female), 'skinF', body => hair(body, hp));   // the female sculpt stands flat: no turn of the feet
