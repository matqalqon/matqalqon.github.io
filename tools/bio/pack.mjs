// Pack the matched BodyParts3D parts into three meshopt-compressed GLBs (core, musc, skin), one node per organ.
import fs from 'fs'; import { execFileSync } from 'child_process';
const B = JSON.parse(fs.readFileSync('boxes.json')), M = JSON.parse(fs.readFileSync('map.json'));
const K = 10, Z0 = 0.1;   // metres -> page units (decimetres), body centred on z = 0
const RATIO = { skel: 0.45, cerebrum: 0.4, musc: 0.25, skin: 1, def: 0.8 };   // the skin at the atlas's full detail (owner, 2026-12-21)
const ONLY = process.env.ONLY;   // e.g. ONLY=skin: repack one pack
const SKEL = new Set(['skull','mandible','spine','ribs','sternum','clavicle','scapula','humerus','forearm','hand','pelvis','femur','patella','leg','foot']);
const MUSC = new Set(['masseter','trapezius','deltoid','pectoralis','biceps','triceps','rectus','obliques','latissimus','gluteus','quadriceps','calf','ctx:musc']);
const packOf = o => MUSC.has(o) ? 'musc' : o === 'skin' ? 'skin' : 'core';
// the tissue inside an organ (its own colour and surface in the page): node name '<organ>~<tissue>'
function tissue(o, en) {
  if (o === 'heart') return /wall of heart/.test(en) ? 'myo' : /valve|papillary/.test(en) ? 'valve' : /vein|sinus/.test(en) ? 'vein' : 'art';
  if (o === 'cerebrum') return /white matter|corpus callosum/.test(en) ? 'white' : 'cortex';
  if (o === 'spine') return /intervertebral/.test(en) ? 'disc' : '';
  if (o === 'ribs') return /cartilage/.test(en) ? 'cart' : '';
  if (o === 'teeth') return /gingiva/.test(en) ? 'gum' : '';
  if (o === 'eye') return /optic/.test(en) ? 'nerve' : '';
  if (o === 'largeint') return /taenia/.test(en) ? 'taenia' : '';
  if (o === 'pancreas') return /duct/.test(en) ? 'duct' : '';
  if (o === 'testes') return /deferent/.test(en) ? 'duct' : /epididymis/.test(en) ? 'epi' : '';
  if (o === 'prostate') return /seminal/.test(en) ? 'ves' : '';
  if (o === 'ctx:musc') return /tendon|aponeurosis|linea alba|ligament|tract|retinaculum|membrane|tendinous arch/.test(en) ? 'tendon' : '';
  return '';
}
const groups = {};
for (const [pid, o] of Object.entries(M)) { if (!o || o === 'spinalcord') continue; const t = tissue(o, B[pid].en), k = t ? o + '~' + t : o; (groups[k] = groups[k] || []).push(pid); }
function read(pid) { const b = fs.readFileSync('raw/' + pid + '.bin'); const [n, m] = new Uint32Array(b.buffer.slice(b.byteOffset, b.byteOffset + 8));
  return { P: new Float32Array(b.buffer.slice(b.byteOffset + 8, b.byteOffset + 8 + n * 12)), I: new Uint32Array(b.buffer.slice(b.byteOffset + 8 + n * 12, b.byteOffset + 8 + n * 12 + m * 4)) }; }
function glb(meshes) {   // meshes: [{name, P, I}] -> GLB buffer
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
const packs = { core: {}, musc: {}, skin: {} };
for (const [key, pids] of Object.entries(groups)) {
  const o = key.split('~')[0];
  // one mesh per organ and simplification ratio
  const r = SKEL.has(o) ? RATIO.skel : o === 'cerebrum' ? RATIO.cerebrum : MUSC.has(o) ? RATIO.musc : o === 'skin' ? RATIO.skin : RATIO.def;
  const parts = pids.map(read); let n = 0, m = 0; parts.forEach(p => { n += p.P.length; m += p.I.length; });
  const P = new Float32Array(n), I = new Uint32Array(m); let a = 0, b = 0;
  for (const p of parts) { for (let k = 0; k < p.P.length; k += 3) { P[a + k] = p.P[k] * K; P[a + k + 1] = p.P[k + 1] * K; P[a + k + 2] = (p.P[k + 2] - Z0) * K; }
    for (let k = 0; k < p.I.length; k++) I[b + k] = p.I[k] + a / 3; a += p.P.length; b += p.I.length; }
  (packs[packOf(o)][r] = packs[packOf(o)][r] || []).push({ name: key.replace(':', '_'), P, I });
}
fs.mkdirSync('out', { recursive: true });
for (const [pk, byR] of Object.entries(packs)) {
  if (ONLY && pk !== ONLY) continue;
  // gltfpack has one ratio per call: pack each ratio group, then join the GLBs' nodes in the browser (several files per pack)
  let i = 0; const outs = [];
  for (const [r, meshes] of Object.entries(byR)) {
    fs.writeFileSync(`out/${pk}${i}.raw.glb`, glb(meshes));
    execFileSync('node_modules/.bin/gltfpack', ['-i', `out/${pk}${i}.raw.glb`, '-o', `out/${pk}${i}.glb`, '-cc', '-kn', '-km', '-si', r, '-vp', '14'], { stdio: 'inherit' });
    outs.push(`out/${pk}${i}.glb`); i++;
  }
  const parts = outs.map(f => fs.readFileSync(f).toString('base64'));
  const js = `// ${pk}: BodyParts3D (c) DBCLS, CC BY-SA 2.1 JP, via the atlas of A. Parron (CC BY-SA 4.0); simplified and regrouped for MatQalqon (CC BY-SA 4.0). See LICENSE.md.\n(window.MQBODY=window.MQBODY||{})[${JSON.stringify(pk)}]=${JSON.stringify(parts)};\n`;
  fs.writeFileSync(`out/${pk}.js`, js);
  console.log(pk, Object.values(byR).flat().length, 'organs', (js.length / 1e6).toFixed(2), 'MB');
}
