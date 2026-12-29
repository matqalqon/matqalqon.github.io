// The dentistry page's 3D stage (owner, 2026-12-21: "3D designs with proper animations" for every disease and treatment;
// 2026-12-22: "they should look like real models ... the text is not explaining step by step ... if I hover on the tooth I want
// to see the information about its parts").
// - Every scene is built on a real model: the cut molar ("Inside my Tooth", tooth3d.js) for one tooth, the 32-tooth scan
//   (dentition.js) or the open mouth (mouth.js). Diseases and treatments are painted on the tooth by shaders in the tooth's
//   own frame (decay, a white spot, an inflamed or dead pulp, cleaned and filled canals, a shaped crown...), so they follow its
//   real cut face; the instruments are modelled here.
// - Each scene plays in steps (S.userData.T: seconds per step); the panel under the picture shows the step's text
//   (content/bio/dental_steps.py) with ◀ ⏸ ▶. Resting the pointer on a part (or tapping it) names it.
// - One WebGL renderer draws every open card into that card's own canvas, so all open cards stay alive.
// The build inlines this file into dental.html and biology.html (/*DSTAGE*/), where THREE, OrbitControls and RoomEnvironment
// are imported.
// a pointer that is already gone (a fast tap, a pen lifted, an event sent by a script) makes set/releasePointerCapture throw: the
// controls then simply go on without the capture
const safeCap = cv => ['setPointerCapture', 'releasePointerCapture'].forEach(k => { const f = cv[k].bind(cv); cv[k] = id => { try { f(id); } catch (e) { /* no active pointer */ } }; });
function dentalStage(COL, opt = {}) {
  const LANG = () => (opt.lang ? opt.lang() : 'uz');
  const num = x => LANG() === 'en' ? String(x) : String(x).replace('.', ',');
  // ---------- small helpers ----------
  const M = (c, o = {}) => new THREE.MeshPhysicalMaterial(Object.assign({ color: c, roughness: 0.5, metalness: 0, clearcoat: 0.25, clearcoatRoughness: 0.35 }, o));
  const mat = (c, o) => (typeof c === 'string' ? M(c, o) : c);
  const sph = (r, c, o) => new THREE.Mesh(new THREE.SphereGeometry(r, 20, 14), mat(c, o));
  const cyl = (r1, r2, h, c, o, n = 20) => new THREE.Mesh(new THREE.CylinderGeometry(r1, r2, h, n), mat(c, o));
  const loop = (t, T) => ((t % T) + T) % T / T;
  const ease = x => x < 0 ? 0 : x > 1 ? 1 : x * x * (3 - 2 * x);
  const seg = (u, a, b) => ease((u - a) / (b - a));   // 0 before a, 1 after b
  const lerp = (a, b, k) => a + (b - a) * k;
  const tag = (o, k) => { o.traverse(m => { m.userData.part = k; }); return o; };
  const steel = () => M('#c9d0da', { metalness: 0.92, roughness: 0.2, clearcoat: 0.6 });
  const glowDot = (c, r = 0.035) => sph(r, c, { emissive: c, emissiveIntensity: 1.2, transparent: true });
  const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const NOISE = `float h3(vec3 p){ p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
    float vn(vec3 x){ vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
      return mix(mix(mix(h3(i), h3(i + vec3(1,0,0)), f.x), mix(h3(i + vec3(0,1,0)), h3(i + vec3(1,1,0)), f.x), f.y),
                 mix(mix(h3(i + vec3(0,0,1)), h3(i + vec3(1,0,1)), f.x), mix(h3(i + vec3(0,1,1)), h3(i + vec3(1,1,1)), f.x), f.y), f.z); }
    float fbm(vec3 p){ return 0.55 * vn(p) + 0.3 * vn(p * 2.1) + 0.15 * vn(p * 4.3); }`;
  const utype = v => typeof v === 'number' ? 'float' : v.isMatrix4 ? 'mat4' : 'vec3';
  // a shader hook on a copied material: uniforms U, GLSL `vert` (after begin_vertex: transformed, objectNormal) and `frag`
  // (after the colour and texture: diffuseColor; vL: the local position, vW: the world position, plus the `vary` varyings)
  function hook(m, U, frag, vert = '', key = 'h', vary = '') {
    m.onBeforeCompile = sh => { Object.assign(sh.uniforms, U); const un = Object.keys(U).map(k => `uniform ${utype(U[k].value)} ${k};`).join('\n');
      sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vL; varying vec3 vW;\n' + vary + un)
        .replace('#include <begin_vertex>', '#include <begin_vertex>\nvL = transformed;\n' + vert + '\nvW = (modelMatrix * vec4(transformed, 1.0)).xyz;');
      sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vL; varying vec3 vW;\n' + vary + un + '\n' + NOISE)
        .replace('#include <alphamap_fragment>', '#include <alphamap_fragment>\n' + frag); };
    m.customProgramCacheKey = () => key + frag.length + vert.length; m.needsUpdate = true; return m;
  }

  // ======================================================================================================================
  // One tooth in its jaw: the real molar, cut lengthwise through its middle; the cut face looks at the viewer (+z).
  // The tooth frame (measured on the model): the cusps at y 0.57, the central groove (fissure) at (0, 0.47), the pulp horns
  // at y 0.26, the chamber floor at -0.05, the gum line at 0.08, the root tips at (-0.33, -0.97) and (0.30, -0.97), the
  // crown ±0.42 wide; the cut face, which is also the tooth's middle, at z = FZ.
  // ======================================================================================================================
  let REAL = null, FZ = 0.3715; const RS = 0.75, RY = -0.225;
  const GUM = 0.08, BONE = -0.1, APEX = [V3(-0.33, -0.97, 0), V3(0.3, -0.97, 0)];
  const TU = () => ({ uCar: { value: 0 }, uSpot: { value: 0 }, uCav: { value: 0 }, uClean: { value: 0 }, uFill: { value: 0 }, uGel: { value: 0 }, uPulp: { value: 0 }, uPulse: { value: 0 },
    uDead: { value: 0 }, uGrey: { value: 0 }, uCanal: { value: 0 }, uGP: { value: 0 }, uErode: { value: 0 }, uExp: { value: 0 }, uPlug: { value: 0 }, uGumL: { value: GUM }, uTub: { value: 0 }, uWave: { value: 0 },
    uPrep: { value: 0 }, uFis: { value: 0 }, uSeal: { value: 0 }, uEtch: { value: 0 }, uMark: { value: 0 }, uPlq: { value: 0 }, uPlqN: { value: 0 }, uFZ: { value: FZ } });
  const VARY_T = 'varying vec3 vT; varying vec3 vNT;\n';
  // the tooth's shape: a crown preparation (uPrep) shrinks the crown 20 % and lowers it; erosion (uErode) wears the cusps
  const TVERT = `{ vec3 q = (uRest * vec4(transformed, 1.0)).xyz;
      float k = smoothstep(0.08, 0.22, q.y) * uPrep; float sh = 1.0 - 0.2 * k; q.x *= sh; q.z = uFZ + (q.z - uFZ) * sh; q.y = mix(q.y, 0.08 + (q.y - 0.08) * 0.62, k);
      float e = smoothstep(0.3, 0.57, q.y) * uErode; q.y -= 0.03 * e; q.x *= 1.0 - 0.025 * e;
      vT = q; vNT = vec3(0.0); transformed = (uRestI * vec4(q, 1.0)).xyz; }`;
  const TFRAG = `{ vec3 c = diffuseColor.rgb, p = vT; float nz = fbm(p * 16.0), wob = 0.035 * (nz - 0.5);
      float dy = 0.49 - p.y, r = length(vec2(p.x, p.z - uFZ)), lum = dot(c, vec3(0.333));
      float ys = 0.49 + 0.1 * sin(3.14159 * min(abs(p.x), 0.5) / 0.5), d = ys - p.y;   // the chewing surface over this point (measured), and the depth below it
      float pulp = uInner * (1.0 - smoothstep(0.16, 0.3, c.g / max(c.r, 0.01))) * step(0.12, c.r), dent = uInner * (1.0 - pulp) * step(lum, 0.8);
      // decay: a cone from the fissure down into the dentin; its dark core breaks open into a hole (the cavity)
      float Dc = 0.02 + 0.5 * uCar, hw = (0.05 + 0.6 * clamp(dy, 0.0, 0.3)) * (0.35 + 0.65 * smoothstep(0.0, 0.35, uCar));
      float les = (1.0 - smoothstep(hw * 0.8, hw, r + wob)) * (1.0 - smoothstep(Dc - 0.03, Dc, dy + wob)) * step(-0.06, dy) * step(0.001, uCar) * (1.0 - pulp * step(uCar, 0.45));
      float core = (1.0 - smoothstep(hw * 0.45, hw * 0.62, r + wob)) * (1.0 - smoothstep(Dc * 0.72 - 0.03, Dc * 0.72, dy + wob)) * les;
      c = mix(c, vec3(0.42, 0.2, 0.06), les * 0.8); c = mix(c, vec3(0.1, 0.045, 0.015), core);
      c = mix(c, vec3(0.025, 0.012, 0.006), core * uCav * (1.0 - smoothstep(Dc * 0.45, Dc * 0.62, dy)));
      // drilled out (a clean, empty cavity), etched (blue gel), then filled from the bottom with composite
      float cl = les * step(dy, uClean * (Dc + 0.06) - 0.01), fl = les * step(Dc + 0.05 - uFill * (Dc + 0.12), dy);
      c = mix(c, mix(vec3(0.42, 0.3, 0.24), vec3(0.13, 0.08, 0.06), clamp(dy / max(Dc, 0.05), 0.0, 1.0)), cl);
      c = mix(c, vec3(0.32, 0.58, 0.98), cl * (1.0 - fl) * uGel * 0.75);
      c = mix(c, vec3(0.96, 0.93, 0.86) * (0.92 + 0.1 * nz), fl);
      // early decay: a chalky white spot in the enamel
      float ws = (1.0 - smoothstep(0.15, 0.22, r + wob)) * (1.0 - smoothstep(0.06, 0.1, d + wob * 0.5)) * (1.0 - pulp);
      c = mix(c, vec3(1.0, 0.99, 0.95), ws * uSpot * 0.92);
      // plaque on the chewing surface and along the neck
      float pq = (1.0 - smoothstep(0.26, 0.36, r + wob)) * (1.0 - smoothstep(0.018, 0.032, d + 0.012 * nz)) * step(0.36, p.y) * smoothstep(0.3, 0.55, fbm(p * 30.0) + 0.2);
      float pn = smoothstep(0.02, 0.06, p.y) * (1.0 - smoothstep(0.15, 0.22, p.y + 0.05 * nz)) * (1.0 - uInner);
      c = mix(c, vec3(0.9, 0.8, 0.42), max(pq * uPlq, pn * uPlqN) * 0.8);
      // the pulp: inflamed (bright red, throbbing), dead (grey-brown), cleaned out, filled with gutta-percha
      c = mix(c, vec3(1.0, 0.1, 0.1) * (0.75 + 0.4 * uPulse), pulp * uPulp); c += pulp * uPulp * uPulse * vec3(0.25, 0.0, 0.0);
      c = mix(c, vec3(0.36, 0.29, 0.26), pulp * uDead);
      c = mix(c, c * vec3(0.78, 0.79, 0.83) + vec3(0.03), uGrey * (1.0 - uInner) * smoothstep(0.04, 0.14, p.y));
      c = mix(c, vec3(0.1, 0.05, 0.04), pulp * step(mix(0.4, -1.06, uCanal), p.y) * step(0.001, uCanal));
      c = mix(c, vec3(0.93, 0.46, 0.33), pulp * step(p.y, mix(-1.06, 0.06, uGP)) * step(0.001, uGP));
      // erosion: the crown thin, yellow, glassy at the edges
      float crown = smoothstep(0.06, 0.14, p.y) * (1.0 - uInner);
      c = mix(c, mix(c, vec3(0.9, 0.78, 0.52), 0.75), uErode * crown); c = mix(c, vec3(0.74, 0.8, 0.87), uErode * smoothstep(0.42, 0.56, p.y) * (1.0 - uInner) * 0.55);
      // a bare root (sensitivity), sealed by toothpaste; the fluid in the tubules moving toward the pulp
      float bare = (1.0 - uInner) * step(p.y, 0.08) * step(uGumL, p.y);
      c = mix(c, vec3(0.9, 0.76, 0.5), uExp * bare); c = mix(c, vec3(0.86, 0.92, 0.97), uPlug * bare);
      float dw = distance(p.xy, vec2(-0.37, -0.02)), band = exp(-pow((dw - uWave * 0.34) / 0.035, 2.0)) * step(0.001, uWave) * step(p.x, 0.05);
      c = mix(c, c * vec3(0.8, 0.85, 1.25), uTub * dent * 0.7); c += vec3(0.25, 0.55, 1.0) * band * dent * 1.4;
      // a crown preparation: the outer surface becomes bare dentin
      c = mix(c, vec3(0.93, 0.8, 0.56), uPrep * smoothstep(0.08, 0.2, p.y) * (1.0 - uInner));
      // the fissure: stained; etched (blue), sealed (white, glossy)
      float fz = (1.0 - smoothstep(0.04, 0.09, r + wob * 0.5)) * (1.0 - smoothstep(0.03, 0.06, d));
      float sz = (1.0 - smoothstep(0.19, 0.23, r)) * (1.0 - smoothstep(0.035, 0.055, d));
      c = mix(c, vec3(0.3, 0.18, 0.08), fz * uFis); c = mix(c, vec3(0.3, 0.55, 1.0), sz * uEtch * 0.7); c = mix(c, vec3(0.97, 0.97, 0.94), sz * uSeal * 0.88);
      // the bite's high spots, marked by articulating paper
      c = mix(c, vec3(0.15, 0.25, 0.85), uMark * smoothstep(0.5, 0.55, p.y) * smoothstep(0.52, 0.6, fbm(p * 40.0)) * (1.0 - uInner));
      diffuseColor.rgb = c; }`;
  // the gum and bone block: on the cut face the gum (pink) lies over the bone (cream trabeculae, red marrow, a dense top plate)
  const GU = () => ({ uRedG: { value: 0 }, uSwell: { value: 0 }, uLc: { value: V3(-0.33, -0.97, FZ) }, uLr: { value: 0 }, uHx: { value: 0 }, uHr: { value: 0 }, uHy: { value: 1 }, uOss: { value: 0 }, uBone: { value: BONE } });
  const GVERT = `{ vec3 q = (uRest * vec4(transformed, 1.0)).xyz; vT = q; vNT = normalize(mat3(uRest) * objectNormal);
      transformed += objectNormal * 0.035 * uSwell * smoothstep(-0.15, 0.06, q.y) * (1.0 - smoothstep(0.75, 1.1, abs(q.x))); }`;
  const GFRAG = `{ vec3 c = diffuseColor.rgb, p = vT; float cut = smoothstep(0.6, 0.9, vNT.z);
      float bone = 1.0 - smoothstep(uBone - 0.01, uBone + 0.01, p.y), tr = fbm(p * 26.0), holes = smoothstep(0.52, 0.6, tr);
      vec3 bc = mix(vec3(0.94, 0.89, 0.76), vec3(0.8, 0.46, 0.38), holes * 0.85); bc = mix(bc, vec3(0.97, 0.95, 0.9), 1.0 - smoothstep(0.0, 0.05, uBone - p.y));
      float red = uRedG * smoothstep(-0.27, 0.08, p.y);
      vec3 gc = mix(vec3(0.93, 0.56, 0.6), vec3(0.86, 0.44, 0.52), fbm(p * 8.0) * 0.6); gc = mix(gc, vec3(0.8, 0.12, 0.18), red);
      c = mix(mix(c, c * vec3(1.05, 0.5, 0.55), red), mix(gc, bc, bone), cut);
      float dl = distance(p, uLc), lz = (1.0 - smoothstep(uLr * 0.75, uLr, dl + 0.05 * (tr - 0.5))) * step(0.001, uLr);
      c = mix(c, vec3(0.32, 0.12, 0.08), cut * lz); c = mix(c, vec3(0.75, 0.55, 0.2), cut * lz * (1.0 - smoothstep(0.0, uLr * 0.45, dl)));
      float rh = abs(p.x - uHx), inH = step(rh, uHr) * step(uHy, p.y) * cut;
      c = mix(c, vec3(1.0, 0.97, 0.84), cut * bone * uOss * (1.0 - smoothstep(uHr, uHr + 0.08, rh)) * step(uHy - 0.05, p.y) * (1.0 - inH));
      c = mix(c, vec3(0.2, 0.09, 0.07), inH); diffuseColor.rgb = c; }`;
  const restM = (m, tf) => { tf.updateMatrixWorld(true); m.updateMatrixWorld(true); return new THREE.Matrix4().copy(tf.matrixWorld).invert().multiply(m.matrixWorld); };
  const restOf = (m, tf) => { const R = restM(m, tf); return { uRest: { value: R }, uRestI: { value: R.clone().invert() } }; };
  // the tooth, its gum and bone, its nerve: { tf, U (tooth uniforms), G (gum uniforms), tooth: [outer, inner], gums, veins, setGum }
  function one(S) {
    const tf = new THREE.Group(); S.add(tf); const m = REAL.clone(true); m.rotation.y = Math.PI / 2; m.scale.setScalar(RS); m.position.y = RY; tf.add(m); S.updateMatrixWorld(true);
    const U = TU(), G = GU(), T = { tf, U, G, tooth: [], gums: null, veins: null, vlist: [] }; let vm = null;
    const top = new THREE.Plane(V3(0, -1, 0), GUM + 0.1), sides = () => [new THREE.Plane(V3(1, 0, 0), 1.25), new THREE.Plane(V3(-1, 0, 0), 1.25)];
    m.traverse(x => { if (!x.isMesh) return; const n = x.material.name; x.material = x.material.clone(); x.castShadow = true; if (x.material.emissiveMap) x.material.emissiveMap = null;
      if (n === 'Gums') { x.material.clippingPlanes = [...sides(), top]; x.material.side = THREE.DoubleSide;
        hook(x.material, Object.assign({}, G, restOf(x, tf)), GFRAG, GVERT, 'gums', VARY_T); x.userData.partAt = h => (tf.worldToLocal(h.point.clone()).y > G.uBone.value ? 'gum' : 'bone'); T.gums = x; }
      else if (n === 'Veins') { if (!vm) { vm = x.material; vm.clippingPlanes = sides(); } else x.material = vm; x.userData.part = 'nerve'; T.veins = x; T.vlist.push(x); }   // one material for all the nerve and vessel meshes
      else { const inner = n !== 'Tooth' ? 1 : 0; x.material.side = THREE.DoubleSide;
        if (!inner) { x.material.roughness = 0.2; if ('clearcoat' in x.material) x.material.clearcoat = 0.8; }
        const R = restOf(x, tf); x.userData.R = R.uRest.value;
        hook(x.material, Object.assign({ uInner: { value: inner } }, U, R), TFRAG, TVERT, 'tooth' + inner, VARY_T);
        x.userData.partAt = h => toothPart(T, h, inner); T.tooth.push(x); } });
    const cs = new THREE.Shape(); cs.moveTo(-1.25, -0.45); cs.lineTo(1.25, -0.45); cs.lineTo(1.25, FZ); cs.lineTo(-1.25, FZ); cs.closePath();
    const hl = new THREE.Path(); hl.absellipse(0, 0, 0.4, 0.36, 0, Math.PI * 2, true); cs.holes.push(hl);
    const capG = new THREE.ShapeGeometry(cs, 40); capG.rotateX(Math.PI / 2); const cap = new THREE.Mesh(capG, M('#e48b97', { roughness: 0.45, clearcoat: 0.4, side: THREE.DoubleSide })); cap.visible = false; cap.userData.part = 'gum'; tf.add(cap);
    T.setGum = y => { top.constant = y + 0.1; U.uGumL.value = y; cap.visible = y < GUM - 0.02; cap.position.y = Math.min(y + 0.1, 0.114) - 0.002; };   // the gum's edge (recession lowers it)
    return T;
  }
  // which part a point on the tooth is: the shader's rules, without its noise
  function toothPart(T, h, inner) { const U = T.U, q = h.object.worldToLocal(h.point.clone()).applyMatrix4(h.object.userData.R);
    const dy = 0.49 - q.y, ys = 0.49 + 0.1 * Math.sin(Math.PI * Math.min(Math.abs(q.x), 0.5) / 0.5), dd = ys - q.y, r = Math.hypot(q.x, q.z - FZ), car = U.uCar.value, Dc = 0.02 + 0.5 * car, hw = (0.05 + 0.6 * Math.min(0.3, Math.max(0, dy))) * (0.35 + 0.65 * ease(car / 0.35));
    const les = car > 0.001 && dy > -0.06 && dy < Dc && r < hw;
    if (les && U.uFill.value > 0.02 && dy > Dc + 0.05 - U.uFill.value * (Dc + 0.12)) return 'composite';
    if (les && U.uClean.value > 0.5) return 'cavity';
    if (les) return 'caries';
    if (U.uSpot.value > 0.3 && r < 0.2 && dd < 0.09) return 'spot';
    if (U.uSeal.value > 0.3 && r < 0.22 && dd < 0.05) return 'sealant';
    if (U.uFis.value > 0.3 && r < 0.08 && dd < 0.05) return 'fissure';
    if ((U.uPlq.value > 0.3 && r < 0.34 && dd < 0.03 && q.y > 0.36) || (U.uPlqN.value > 0.3 && !inner && q.y > 0.02 && q.y < 0.2)) return 'plaque';
    if (!inner) { if (U.uPrep.value > 0.5 && q.y > 0.1) return 'stump'; if (U.uErode.value > 0.5 && q.y > 0.1) return 'wear'; return q.y > GUM ? 'enamel' : 'cementum'; }
    const px = texAt(h); if (px) { const [R, Gc, B] = px; if (R > Gc * 1.45 && R > 110) { if (U.uGP.value > 0.02 && q.y < -1.06 + 1.12 * U.uGP.value) return 'gp'; return q.y > GUM + 0.05 ? 'pulp' : 'canal'; } if ((R + Gc + B) / 3 > 215) return 'enamel'; }
    return 'dentin'; }
  const texCv = {};
  function texAt(h) { const map = h.object.material.map; if (!map || !map.image || !h.uv) return null; let cv = texCv[map.uuid];
    if (!cv) { const im = map.image; cv = texCv[map.uuid] = document.createElement('canvas'); cv.width = im.width; cv.height = im.height; cv.getContext('2d', { willReadFrequently: true }).drawImage(im, 0, 0); }
    const x = Math.min(cv.width - 1, Math.max(0, Math.floor(h.uv.x * cv.width))), y = Math.min(cv.height - 1, Math.max(0, Math.floor((map.flipY ? 1 - h.uv.y : h.uv.y) * cv.height)));
    return cv.getContext('2d').getImageData(x, y, 1, 1).data; }
  // a copy of the tooth above (keep = 1) or below (-1) a height in another material; cut(y) moves that height (world y)
  function shellCopy(T, m, keep, y0) { const g = new THREE.Group(), pl = new THREE.Plane(V3(0, keep, 0), -keep * y0); m.clippingPlanes = [pl]; m.side = THREE.DoubleSide;
    T.tooth.forEach(x => { const c = new THREE.Mesh(x.geometry, m); c.applyMatrix4(restM(x, T.tf)); g.add(c); });
    T.tf.add(g); g.userData.cut = y => { pl.constant = -keep * y; }; return g; }
  const tissue = (c, o) => hook(M(c, Object.assign({ roughness: 0.6, clearcoat: 0.3 }, o)), {}, `diffuseColor.rgb *= 0.82 + 0.3 * fbm(vW * 30.0);`, '', 'tissue');

  // ---------- the instruments (each points down -y, its working tip at the group's origin) ----------
  function syringe() { const g = new THREE.Group(), st = steel();
    const ndl = cyl(0.005, 0.005, 0.5, st, 0, 8); ndl.position.y = 0.25; const hub = cyl(0.03, 0.03, 0.06, st); hub.position.y = 0.53;
    const car = cyl(0.038, 0.038, 0.5, M('#d7ecff', { transparent: true, opacity: 0.55, roughness: 0.05, clearcoat: 1 })); car.position.y = 0.82;
    const liq = cyl(0.033, 0.033, 0.36, M('#9fd0ff', { transparent: true, opacity: 0.6 })); liq.position.y = 0.76;
    const rails = [-1, 1].map(s => { const b = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.52, 0.03), st); b.position.set(s * 0.045, 0.82, 0); return b; });
    const rod = cyl(0.012, 0.012, 0.42, st); rod.position.y = 1.25; const ring = new THREE.Mesh(new THREE.TorusGeometry(0.06, 0.016, 10, 28), st); ring.position.y = 1.5;
    const fl = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.02, 0.05), st); fl.position.y = 1.08;
    g.add(ndl, hub, car, liq, ...rails, rod, ring, fl); g.userData.push = k => { rod.position.y = 1.25 - 0.18 * k; ring.position.y = 1.5 - 0.18 * k; liq.scale.y = 1 - 0.7 * k; liq.position.y = 0.76 - 0.126 * k; };
    return tag(g, 'syringe'); }
  function handpiece(tip = 'bur') { const g = new THREE.Group(), st = steel(), dark = M('#3d4652', { metalness: 0.6, roughness: 0.35 }), up = new THREE.Group();
    const head = cyl(0.055, 0.055, 0.08, st), neck = cyl(0.035, 0.045, 0.32, st); neck.position.set(0.15, 0.11, 0); neck.rotation.z = -1.2;
    const body = cyl(0.05, 0.06, 0.8, st); body.position.set(0.55, 0.46, 0); body.rotation.z = -0.62; const grip = cyl(0.062, 0.062, 0.25, dark); grip.position.set(0.42, 0.36, 0); grip.rotation.z = -0.62;
    up.add(head, neck, body, grip); g.add(up); const bit = new THREE.Group();
    if (tip === 'bur') { const sh = cyl(0.009, 0.009, 0.12, st, 0, 10); sh.position.y = 0.06; const hd = sph(0.024, M('#d8b04a', { metalness: 0.9, roughness: 0.45 })); bit.add(sh, hd); up.position.y = 0.16; }
    else if (tip === 'cup') { const pts = [[0.0, 0], [0.05, 0], [0.06, 0.05], [0.045, 0.06], [0.03, 0.02], [0.0, 0.02]].map(([x, y]) => new THREE.Vector2(x, y));
      const cup = new THREE.Mesh(new THREE.LatheGeometry(pts, 20), M('#7ec8b8', { roughness: 0.8 })); cup.rotation.x = Math.PI; cup.position.y = 0.06; const sh = cyl(0.009, 0.009, 0.05, st); sh.position.y = 0.09; bit.add(cup, sh); up.position.y = 0.14; }
    else { const L = 0.85, sh = cyl(0.03, 0.03, L, st, 0, 14); sh.position.y = L / 2; const tp = new THREE.Mesh(new THREE.ConeGeometry(0.03, 0.05, 14), st); tp.rotation.x = Math.PI; tp.position.y = -0.0;
      bit.add(sh, tp); for (let i = 0; i < 4; i++) { const b = cyl(0.032, 0.032, 0.008, M('#222'), 0, 14); b.position.y = 0.2 + i * 0.13; bit.add(b); } up.position.y = L + 0.04; }
    g.add(bit); g.userData.bit = bit; return tag(g, tip === 'cup' ? 'polish' : 'drill'); }
  function curingLamp() { const g = new THREE.Group(), body = cyl(0.07, 0.06, 0.9, M('#eef1f5', { roughness: 0.3 })); body.position.set(0.55, 0.62, 0); body.rotation.z = -0.7;
    const guide = cyl(0.03, 0.03, 0.28, M('#ffbf47', { transparent: true, opacity: 0.85, roughness: 0.1 })); guide.position.set(0.1, 0.14, 0); guide.rotation.z = -0.25;
    const win = cyl(0.032, 0.032, 0.01, M('#5b8cff', { emissive: '#6d9bff', emissiveIntensity: 2 })); win.position.set(0.06, 0.0, 0);
    const cone = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.3, 24, 1, true), new THREE.MeshBasicMaterial({ color: '#5b8cff', transparent: true, opacity: 0.25, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
    cone.position.set(0.05, -0.15, 0); g.add(body, guide, win, cone);
    g.userData.on = k => { cone.visible = k > 0.01; cone.material.opacity = 0.28 * k; win.material.emissiveIntensity = 0.3 + 2 * k; }; g.userData.on(0); return tag(g, 'lamp'); }
  function file(col = '#e0c040', len = 0.62) { const g = new THREE.Group(), st = steel();
    const geo = new THREE.BoxGeometry(0.024, len, 0.024, 1, 48, 1), pa = geo.attributes.position;
    for (let i = 0; i < pa.count; i++) { const y = pa.getY(i), a = (y + len / 2) * 60, x = pa.getX(i), z = pa.getZ(i), k = 0.5 + 0.5 * (y + len / 2) / len; pa.setXYZ(i, (x * Math.cos(a) - z * Math.sin(a)) * k, y, (x * Math.sin(a) + z * Math.cos(a)) * k); }
    geo.computeVertexNormals(); const sh = new THREE.Mesh(geo, st); sh.position.y = len / 2; const stop = cyl(0.03, 0.03, 0.012, M('#ff7a3d')); stop.position.y = len * 0.82;
    const hd = cyl(0.05, 0.045, 0.2, M(col, { roughness: 0.45 })); hd.position.y = len + 0.1; g.add(sh, stop, hd); return tag(g, 'file'); }
  function irrigator() { const g = new THREE.Group(), st = steel(), n = cyl(0.006, 0.006, 0.4, st, 0, 8); n.position.y = 0.2;
    const b = cyl(0.045, 0.045, 0.45, M('#f2f6fa', { transparent: true, opacity: 0.5, roughness: 0.05 })), lq = cyl(0.04, 0.04, 0.3, M('#f1f4c8', { transparent: true, opacity: 0.7 })); b.position.y = 0.65; lq.position.y = 0.6;
    const pl = cyl(0.012, 0.012, 0.35, M('#ffffff')); pl.position.y = 1.0; g.add(n, b, lq, pl); return tag(g, 'irrig'); }
  // the rubber dam: a green sheet with a hole for the tooth and a clamp around its neck; only its back half, so the cut stays open
  function rubberDam() { const g = new THREE.Group(), s = new THREE.Shape(); s.moveTo(-0.95, -0.7); s.lineTo(0.95, -0.7); s.lineTo(0.95, 0.7); s.lineTo(-0.95, 0.7); s.closePath();
    const hole = new THREE.Path(); hole.absellipse(0, 0, 0.46, 0.4, 0, Math.PI * 2, true); s.holes.push(hole);
    const geo = new THREE.ShapeGeometry(s, 32); geo.rotateX(-Math.PI / 2); const pa = geo.attributes.position; for (let i = 0; i < pa.count; i++) { const x = pa.getX(i), z = pa.getZ(i); pa.setY(i, -0.05 * (x * x + z * z)); } geo.computeVertexNormals();
    const cut = [new THREE.Plane(V3(0, 0, -1), FZ)], sheet = new THREE.Mesh(geo, M('#3fbf7f', { roughness: 0.55, side: THREE.DoubleSide, clippingPlanes: cut }));
    const clamp = new THREE.Mesh(new THREE.TorusGeometry(0.44, 0.014, 8, 40), M('#c9d0da', { metalness: 0.92, roughness: 0.2, clippingPlanes: cut })); clamp.rotation.x = Math.PI / 2; clamp.position.y = 0.01;
    g.add(sheet, clamp); g.position.set(0, 0.16, FZ); return tag(g, 'dam'); }
  function elevator() { const g = new THREE.Group(), st = steel(), bl = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.03, 0.12, 16, 1, true, 0, Math.PI), st); st.side = THREE.DoubleSide; bl.position.y = 0.06;
    const sh = cyl(0.014, 0.018, 0.4, st); sh.position.y = 0.32; const hd = cyl(0.05, 0.045, 0.45, M('#8d99a6', { metalness: 0.8, roughness: 0.5 })); hd.position.y = 0.74; g.add(bl, sh, hd); return tag(g, 'elevator'); }
  function forceps() { const g = new THREE.Group(), st = steel(), arms = [];
    [-1, 1].forEach(s => { const a = new THREE.Group(), cv = new THREE.CatmullRomCurve3([V3(0, 0, 0), V3(s * 0.03, 0.12, 0), V3(s * 0.08, 0.3, 0), V3(s * 0.05, 0.5, 0), V3(s * 0.09, 1.2, 0)]);
      const tb = new THREE.Mesh(new THREE.TubeGeometry(cv, 40, 0.022, 8), st), tipm = new THREE.Mesh(new THREE.SphereGeometry(0.035, 12, 8, 0, Math.PI), st); tipm.rotation.y = s > 0 ? -Math.PI / 2 : Math.PI / 2;
      a.add(tb, tipm); arms.push(a); g.add(a); });
    g.userData.open = k => arms.forEach((a, i) => { a.position.x = (i ? 1 : -1) * (0.36 + 0.16 * k); }); g.userData.open(1); return tag(g, 'forceps'); }
  function gauze() { const geo = new THREE.BoxGeometry(0.75, 0.22, 0.5, 12, 4, 8), pa = geo.attributes.position;
    for (let i = 0; i < pa.count; i++) { const x = pa.getX(i), y = pa.getY(i), z = pa.getZ(i); pa.setY(i, y * (1 - 0.35 * (x * x / 0.14 + z * z / 0.06))); }
    geo.computeVertexNormals(); return tag(new THREE.Mesh(geo, hook(M('#fbfbf7', { roughness: 0.95, clearcoat: 0 }), {}, `diffuseColor.rgb *= 0.86 + 0.14 * step(0.5, fract(vL.x * 70.0)) * step(0.5, fract(vL.z * 70.0));`, '', 'gauze')), 'gauze'); }
  function scalerTip() { const g = new THREE.Group(), st = steel(), cv = new THREE.CatmullRomCurve3([V3(0, 0, 0), V3(0.02, 0.1, 0), V3(0.09, 0.2, 0), V3(0.12, 0.3, 0)]);
    g.add(new THREE.Mesh(new THREE.TubeGeometry(cv, 24, 0.012, 8), st)); const b = cyl(0.045, 0.05, 0.7, M('#eef3f7', { roughness: 0.3 })); b.position.set(0.32, 0.6, 0); b.rotation.z = -0.55;
    const ring = cyl(0.05, 0.05, 0.05, M('#3a8fd8')); ring.position.set(0.17, 0.33, 0); ring.rotation.z = -0.55; g.add(b, ring); return tag(g, 'scaler'); }
  function curette() { const g = new THREE.Group(), st = steel(), cv = new THREE.CatmullRomCurve3([V3(0, 0, 0), V3(-0.03, 0.06, 0), V3(-0.01, 0.14, 0), V3(0.05, 0.3, 0)]);
    g.add(new THREE.Mesh(new THREE.TubeGeometry(cv, 20, 0.01, 8), st)); const h = cyl(0.035, 0.035, 0.7, M('#8d99a6', { metalness: 0.8, roughness: 0.45 })); h.position.set(0.08, 0.64, 0); g.add(h); return tag(g, 'curette'); }
  function scanner() { const g = new THREE.Group(), b = new THREE.Mesh(new THREE.CapsuleGeometry(0.08, 0.9, 8, 16), M('#f4f6f8', { roughness: 0.3 })); b.rotation.z = Math.PI / 2; b.position.set(0.45, 0.12, 0);
    const w = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.01, 0.09), M('#1c2430', { emissive: '#3a7bff', emissiveIntensity: 0.6 })); w.position.set(0.0, 0.04, 0);
    const beam = new THREE.Mesh(new THREE.ConeGeometry(0.2, 0.2, 4, 1, true), new THREE.MeshBasicMaterial({ color: '#3a9bff', transparent: true, opacity: 0.25, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, depthWrite: false }));
    beam.position.set(0, -0.06, 0); g.add(b, w, beam); g.userData.beam = beam; return tag(g, 'scanner'); }
  function toothbrush() { const g = new THREE.Group(), h = new THREE.Mesh(new THREE.CapsuleGeometry(0.04, 1.0, 6, 12), M('#3a8fd8', { roughness: 0.35 })); h.rotation.z = Math.PI / 2; h.position.set(0.75, 0.1, 0);
    const hd = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.05, 0.12), M('#3a8fd8', { roughness: 0.35 })); hd.position.set(0.1, 0.1, 0); g.add(h, hd);
    const bm = M('#f8fbff', { roughness: 0.6 }), bm2 = M('#7fd0ff', { roughness: 0.6 });
    for (let i = 0; i < 8; i++) for (let j = 0; j < 3; j++) { const t = cyl(0.012, 0.012, 0.1, (i + j) % 3 ? bm : bm2, 0, 6); t.position.set(-0.04 + i * 0.038, 0.03, -0.035 + j * 0.035); g.add(t); }
    return tag(g, 'brush'); }
  function iceCube() { const m = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.2, 0.2, 3, 3, 3), M('#dff4ff', { transparent: true, opacity: 0.75, roughness: 0.05, clearcoat: 1 })); return tag(m, 'ice'); }
  // bacteria as micrographs show them (owner: "not purple balls"): streptococci are chains of slightly oval cocci, each pair
  // pinched where it divides, inside a thin slime layer (the plaque matrix); the anaerobes of pulp and gum infections are rods
  // with a flagellum. Coloured like stained bacteria in a textbook (green-teal), with a bumpy cell wall.
  const BACT = M('#4fae7e', { roughness: 0.55, clearcoat: 0.6, clearcoatRoughness: 0.25, sheen: 1, sheenColor: '#bff5d6', sheenRoughness: 0.5 });
  const SLIME = M('#d9f2e6', { transparent: true, opacity: 0.28, roughness: 0.15, depthWrite: false });
  const cellGeo = (() => { const g = new THREE.SphereGeometry(0.019, 24, 16), pa = g.attributes.position, v = new THREE.Vector3();
    for (let i = 0; i < pa.count; i++) { v.fromBufferAttribute(pa, i); const k = 1 + 0.045 * Math.sin(v.x * 900) * Math.sin(v.y * 820) * Math.sin(v.z * 760); v.multiplyScalar(k); v.y *= 0.9; v.x *= 1.12; pa.setXYZ(i, v.x, v.y, v.z); }
    g.computeVertexNormals(); return g; })();
  function bacteria(n = 5) { const g = new THREE.Group(), pts = [];
    for (let i = 0; i < n; i++) { const c = new THREE.Mesh(cellGeo, BACT), x = i * 0.036, y = 0.008 * Math.sin(i * 1.7), z = 0.006 * Math.cos(i * 2.3); c.position.set(x, y, z); c.rotation.z = 0.25 * Math.sin(i * 2.1); g.add(c); pts.push(new THREE.Vector3(x, y, z)); }
    if (n > 1) { const sl = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 8 * n, 0.03, 12, false), SLIME); g.add(sl); }
    return tag(g, 'bacteria'); }
  const rodGeo = new THREE.CapsuleGeometry(0.011, 0.04, 6, 14); rodGeo.rotateZ(Math.PI / 2);
  function rod() { const g = new THREE.Group(), b = new THREE.Mesh(rodGeo, BACT); g.add(b);
    const fl = []; for (let i = 0; i <= 16; i++) fl.push(new THREE.Vector3(-0.03 - i * 0.005, 0.006 * Math.sin(i * 0.9), 0.004 * Math.cos(i * 0.9)));
    g.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(fl), 24, 0.0018, 5, false), M('#2e6b4c', { roughness: 0.6 })));
    g.rotation.z = Math.random() * 6.28; return tag(g, 'bacteria'); }
  // a liquid drop: a real teardrop (lathe), not a ball
  const dropGeo = (() => { const p = []; for (let i = 0; i <= 16; i++) { const t = i / 16, a = t * Math.PI; p.push(new THREE.Vector2(Math.max(0.0001, Math.sin(a) * (1 - 0.55 * t) * Math.pow(Math.sin(a / 2), 0.6)), 1.25 * Math.cos(a) - 0.2)); } return new THREE.LatheGeometry(p, 20); })();
  function drop(c, r = 0.025) { const m = new THREE.Mesh(dropGeo, mat(c, { transparent: true, opacity: 0.85, roughness: 0.04, clearcoat: 1, ior: 1.33 })); m.scale.setScalar(r); m.rotation.x = Math.PI; return m; }
  // ions and hazes are drawn as sprites: an acid is its H⁺ ions, an anaesthetic a soft cloud in the tissue
  const sprTex = {};
  function spriteTex(key, draw) { if (sprTex[key]) return sprTex[key]; const c = document.createElement('canvas'); c.width = c.height = 128; draw(c.getContext('2d')); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return (sprTex[key] = t); }
  function ion(txt = 'H⁺', col = '#e63946', size = 0.075) { const t = spriteTex('ion' + txt + col, g => { const gr = g.createRadialGradient(54, 50, 6, 64, 64, 60); gr.addColorStop(0, '#ffffff'); gr.addColorStop(0.35, col); gr.addColorStop(1, col + '00');
      g.fillStyle = gr; g.beginPath(); g.arc(64, 64, 60, 0, 7); g.fill(); g.fillStyle = '#fff'; g.font = 'bold 54px Arial, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineWidth = 6; g.strokeStyle = 'rgba(80,0,10,.55)'; g.strokeText(txt, 64, 68); g.fillText(txt, 64, 68); });
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, transparent: true, depthWrite: false })); s.scale.setScalar(size); return s; }
  function haze(col, size) { const t = spriteTex('haze' + col, g => { const gr = g.createRadialGradient(64, 64, 2, 64, 64, 64); gr.addColorStop(0, col + 'aa'); gr.addColorStop(0.5, col + '55'); gr.addColorStop(1, col + '00'); g.fillStyle = gr; g.fillRect(0, 0, 128, 128); });
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, transparent: true, depthWrite: false })); s.userData.base = size; s.scale.setScalar(size); return s; }
  // the implant: a threaded titanium screw (origin at its top), an abutment on it
  function implantScrew() { const g = new THREE.Group(), ti = M('#a7b1bd', { metalness: 0.95, roughness: 0.32 }), pts = [[0, -0.66], [0.04, -0.66], [0.062, -0.6], [0.07, -0.1], [0.08, 0], [0, 0]].map(([x, y]) => new THREE.Vector2(x, y));
    g.add(new THREE.Mesh(new THREE.LatheGeometry(pts, 28), ti)); const hp = []; for (let i = 0; i <= 260; i++) { const a = i / 260 * Math.PI * 2 * 10, y = -0.06 - i / 260 * 0.56; hp.push(V3(Math.cos(a) * 0.078, y, Math.sin(a) * 0.078)); }
    g.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(hp), 520, 0.012, 6), ti)); return tag(g, 'implant'); }
  function abutment() { const pts = [[0, 0], [0.075, 0], [0.085, 0.04], [0.055, 0.08], [0.045, 0.26], [0, 0.27]].map(([x, y]) => new THREE.Vector2(x, y));
    return tag(new THREE.Mesh(new THREE.LatheGeometry(pts, 24), M('#d3c28f', { metalness: 0.9, roughness: 0.28 })), 'abutment'); }
  function blob(r, c, o) { const g = new THREE.IcosahedronGeometry(r, 2), pa = g.attributes.position;
    for (let i = 0; i < pa.count; i++) { const v = V3(pa.getX(i), pa.getY(i), pa.getZ(i)); v.multiplyScalar(0.8 + 0.35 * Math.abs(Math.sin(v.x * 37 / r * 0.05 + v.y * 23 / r * 0.05 + v.z * 51 / r * 0.05))); pa.setXYZ(i, v.x, v.y, v.z); }
    g.computeVertexNormals(); return new THREE.Mesh(g, M(c, Object.assign({ roughness: 0.9, clearcoat: 0 }, o))); }
  const ringM = c => new THREE.Mesh(new THREE.TorusGeometry(1, 0.012, 8, 48), M(c, { transparent: true, emissive: c, emissiveIntensity: 0.6 }));
  const near = S => { S.userData.cam = [0.45, 0.65, 2.75]; S.userData.tgt = [0, 0.22, 0]; };   // the crown, close
  const SYR = (sy, f) => { sy.position.set(-0.6, 0.2 + 0.3 * (1 - seg(f, 0, 0.35)), FZ - 0.15); sy.rotation.z = 0.45; sy.userData.push(seg(f, 0.4, 0.9)); };

  // ======================================================================================================================
  // The 32 teeth (dentition.js) and the open mouth (mouth.js)
  // ======================================================================================================================
  let DENT = null, MOUTH = null;
  function teeth() {
    const root = new THREE.Group(), U = new THREE.Group(), L = new THREE.Group(), hinge = new THREE.Group(); root.add(U, hinge); hinge.add(L);
    const g = DENT.clone(true); root.add(g); root.updateMatrixWorld(true); const T = [], ms = []; g.traverse(m => { if (m.isMesh) ms.push(m); });
    ms.forEach(m => { if (m.geometry.attributes.position.count < 50) { m.visible = false; return; }
      m.material = m.material.clone(); if (m.material.color) { m.material.color.multiply(new THREE.Color('#fff4e2')); m.material.roughness = 0.22; } m.userData.part = 'tooth'; const b = new THREE.Box3().setFromObject(m), c = b.getCenter(new THREE.Vector3()), s = b.getSize(new THREE.Vector3());
      const up = c.y > DENT.userData.ymid, p = new THREE.Group(); p.position.copy(c); (up ? U : L).add(p); root.updateMatrixWorld(true); p.attach(m);
      // the tooth's outline where the gum meets it (34 % of its height from the biting edge): its centre and widest reach
      const h = s.y, ny = up ? b.min.y + 0.34 * h : b.max.y - 0.34 * h, pa = m.geometry.attributes.position, v = new THREE.Vector3(), ring = [];
      for (let i = 0; i < pa.count; i++) { v.fromBufferAttribute(pa, i).applyMatrix4(m.matrixWorld); if (Math.abs(v.y - ny) < 0.05 * h) ring.push(v.clone()); }
      const nc = ring.reduce((a, q) => a.add(q), new THREE.Vector3()).multiplyScalar(1 / Math.max(1, ring.length)); nc.y = ny;
      const nr = ring.reduce((a, q) => Math.max(a, Math.hypot(q.x - nc.x, q.z - nc.z)), 0) || Math.max(s.x, s.z) * 0.4;
      T.push({ p, m, c, s, b, up, nc, nr, a: Math.atan2(c.x, c.z - DENT.userData.z0) }); });
    root.remove(g);
    hinge.position.set(0, 0.55, -1.9); L.position.set(0, -0.55, 1.9);   // the jaw's hinge (the condyles): behind and above the teeth
    const arch = up => T.filter(t => t.up === up).sort((x, y) => x.a - y.a);
    return { root, U, L, hinge, T, up: arch(true), lo: arch(false), front: up => T.filter(t => t.up === up).sort((x, y) => Math.abs(x.a) - Math.abs(y.a)) };
  }
  // gum (or bone) along one arch: a rounded wall swept along the teeth, hugging each neck, scalloped between the teeth (the
  // papillae); set(d) lowers its edge by d (recession, bone loss)
  function archWall(list, up, o = {}) {
    const n = list.length, pts = list.map(t => new THREE.Vector3(t.nc.x, 0, t.nc.z)), first = pts[0].clone().sub(pts[1]).setLength(0.12).add(pts[0]), last = pts[n - 1].clone().sub(pts[n - 2]).setLength(0.12).add(pts[n - 1]);
    const cv = new THREE.CatmullRomCurve3([first, ...pts, last]), N = 160, R = 28, pos = new Float32Array((N + 1) * (R + 1) * 3), idx = [];
    const per = list.map(t => ({ neck: t.nc.y, end: up ? t.b.max.y + 0.06 : t.b.min.y - 0.06, w: t.nr + 0.02 + (o.dw || 0) }));
    const at = (u, k) => { const f = u * (n + 1) - 1, i = Math.max(0, Math.min(n - 1, Math.floor(f))), j = Math.min(n - 1, i + 1), q = Math.max(0, Math.min(1, f - i)); return per[i][k] * (1 - q) + per[j][k] * q; };
    for (let i = 0; i < N; i++) for (let r = 0; r < R; r++) { const a = i * (R + 1) + r, b = a + R + 1; idx.push(a, a + 1, b, b, a + 1, b + 1); }
    const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(pos, 3)); geo.setIndex(idx);
    const uv = new Float32Array((N + 1) * (R + 1) * 2); for (let i = 0; i <= N; i++) for (let r = 0; r <= R; r++) { const k = (i * (R + 1) + r) * 2; uv[k] = i / N * 6; uv[k + 1] = r / R; } geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
    const mesh = new THREE.Mesh(geo, o.mat); mesh.userData.part = o.part || 'gum'; const sgn = up ? -1 : 1, P = new THREE.Vector3(), Tn = new THREE.Vector3(), Nn = new THREE.Vector3();
    mesh.userData.set = (d = 0) => { for (let i = 0; i <= N; i++) { const u = i / N; cv.getPointAt(u, P); cv.getTangentAt(u, Tn); Nn.set(Tn.z, 0, -Tn.x).normalize();
        const f = u * (n + 1) - 1, pap = 0.07 * (1 - Math.abs(Math.cos(Math.PI * f)));
        const edge = at(u, 'neck') + sgn * (pap + (o.drop || 0)) - sgn * d, end = at(u, 'end'), w = at(u, 'w'), cy = (edge + end) / 2, hh = Math.abs(edge - end) / 2;
        for (let r = 0; r <= R; r++) { const th = r / R * Math.PI * 2, c = Math.cos(th), s = Math.sin(th), x = Math.sign(c) * Math.pow(Math.abs(c), 0.28) * w, y = Math.sign(s) * Math.pow(Math.abs(s), 0.5) * hh;
          const k = (i * (R + 1) + r) * 3; pos[k] = P.x + Nn.x * x; pos[k + 1] = cy + y; pos[k + 2] = P.z + Nn.z * x; } }
      geo.attributes.position.needsUpdate = true; geo.computeVertexNormals(); };
    mesh.userData.set(0); return mesh;
  }
  // the gum as in the realistic mouth model (organ library, Mince): coral, stippled attached gingiva near the teeth, redder
  // and smoother mucosa further away, fine vessels, a wet surface; one canvas texture (u along the arch, v around the wall)
  let GUMTEX = null;
  const gumTex = () => { if (GUMTEX) return GUMTEX; const W = 1024, H = 256, c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d');
    const gr = g.createLinearGradient(0, 0, 0, H); [[0, '#9e3442'], [0.2, '#bf525d'], [0.4, '#d97a7c'], [0.5, '#e08c88'], [0.6, '#d97a7c'], [0.8, '#bf525d'], [1, '#9e3442']].forEach(([k, col]) => gr.addColorStop(k, col));
    g.fillStyle = gr; g.fillRect(0, 0, W, H); let sd = 7; const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
    for (let i = 0; i < 26000; i++) { const x = rnd() * W, y = rnd() * H, near = 1 - Math.abs(y / H - 0.5) * 2; g.fillStyle = rnd() < 0.5 ? `rgba(255,215,205,${0.22 * near})` : `rgba(120,25,40,${0.16 + 0.1 * (1 - near)})`; g.beginPath(); g.arc(x, y, 0.8 + rnd() * 1.6, 0, 7); g.fill(); }
    g.lineCap = 'round'; for (let i = 0; i < 70; i++) { let x = rnd() * W, y = rnd() < 0.5 ? rnd() * H * 0.25 : H - rnd() * H * 0.25; g.strokeStyle = `rgba(140,20,40,${0.18 + 0.2 * rnd()})`; g.lineWidth = 0.6 + rnd() * 1.1; g.beginPath(); g.moveTo(x, y);
      for (let k = 0; k < 7; k++) { x += (rnd() - 0.5) * 34; y += (rnd() - 0.5) * 16; g.lineTo(x, y); } g.stroke(); }
    GUMTEX = new THREE.CanvasTexture(c); GUMTEX.colorSpace = THREE.SRGBColorSpace; GUMTEX.wrapS = THREE.RepeatWrapping; GUMTEX.anisotropy = 4; return GUMTEX; };
  const gumMat = o => M(o && o.c || '#ffffff', Object.assign({ map: gumTex(), bumpMap: gumTex(), bumpScale: 0.6, roughness: 0.34, clearcoat: 0.85, clearcoatRoughness: 0.18, sheen: 0.25, sheenRoughness: 0.5, sheenColor: new THREE.Color('#ff9f9f') }, o && o.m));
  const boneMat = o => M('#e9dcc0', Object.assign({ roughness: 0.85, clearcoat: 0 }, o));
  const withGums = (D, o = {}) => { const gU = archWall(D.up, true, { mat: gumMat(o) }), gL = archWall(D.lo, false, { mat: gumMat(o) }); D.U.add(gU); D.L.add(gL); return { gU, gL }; };
  // crooked teeth: each front tooth moved [x, y, z] and turned about its long axis; k from 0 (straight) to 1 (crowded)
  const CROWD = { u: [[0, 0, 0.02, 0.15], [0, 0, 0, -0.1], [0.02, 0.02, -0.13, 0.7], [-0.03, 0.06, 0.11, -0.5], [0, 0.1, 0.12, 0.3], [-0.02, 0, -0.05, 0.4]],
    l: [[0.02, 0, 0.06, 0.45], [0, 0, -0.05, -0.3], [-0.02, 0, 0.09, -0.6], [0.02, 0, -0.07, 0.5], [0, 0, 0.05, 0.2], [0, 0, -0.03, -0.25]] };
  function crowd(D) { const sets = [];
    [[D.front(true), CROWD.u], [D.front(false), CROWD.l]].forEach(([list, off]) => off.forEach((o, i) => { const t = list[i]; if (!t) return; const p0 = t.p.position.clone(); sets.push(k => { t.p.position.set(p0.x + o[0] * k, p0.y + o[1] * k, p0.z + o[2] * k); t.p.rotation.y = o[3] * k; }); }));
    return k => sets.forEach(f => f(k)); }
  const outward = t => new THREE.Vector3(t.c.x, 0, t.c.z - DENT.userData.z0).normalize();
  // the open mouth: its tongue is part of the mouth mesh; points on it are found by rays from the scene's camera through fixed
  // spots of the view (the tongue's side, its back and its tip), in the mesh's own units
  function mouth(S) { const g = MOUTH.clone(true); S.add(g); let tongue = null;
    g.traverse(m => { if (!m.isMesh) return; m.material = m.material.clone(); if (m.material.name === 'mouth') { tongue = m; m.userData.part = 'tongue'; } });
    const o = { tongue }; S.userData.cam = [0.5, 0.9, 4.6]; if (!tongue) return o; S.updateMatrixWorld(true);
    const c = new THREE.PerspectiveCamera(32, 4 / 3, 0.05, 50); c.position.fromArray(S.userData.cam); c.lookAt(0, -0.1, 0); c.updateMatrixWorld(true);
    const rc = new THREE.Raycaster(), sd = tongue.material.side; tongue.material.side = THREE.DoubleSide;
    const at = (x, y) => { rc.setFromCamera(new THREE.Vector2(x, y), c); const h = rc.intersectObject(tongue)[0]; return h ? tongue.worldToLocal(h.point.clone()) : null; };
    o.side = at(0.2, 0.1) || new THREE.Vector3(); o.back = at(0.0, 0.22) || o.side; o.tip = at(0.0, 0.0) || o.side; tongue.material.side = sd;
    o.k = 1 / tongue.matrixWorld.getMaxScaleOnAxis(); return o; }

  // ======================================================================================================================
  // The scenes. Each sets S.userData.T (seconds per step; the texts are in content/bio/dental_steps.py, in the same order)
  // and returns update(tt, i, f): tt the running time, i the step, f how far through it (0..1).
  // S.userData.badge: a short note (a time, a pH, a count) shown beside the step number.
  // ======================================================================================================================
  const SC = {
    // ---------------- decay, in five steps ----------------
    caries(S) { S.userData.T = [4, 4.5, 4, 4.5, 4.5]; const T = one(S), U = T.U; near(S);
      const chains = [[-0.2, 0.5, 0.2], [0.15, 0.52, 0.5], [-0.05, 0.49, -0.3], [0.25, 0.48, 0.1], [-0.28, 0.46, -0.1], [0.05, 0.5, 0.6]].map(([x, y, a]) => { const b = bacteria(4 + (x > 0 ? 1 : 0)); b.position.set(x, y + 0.05, FZ - 0.06 - 0.1 * Math.abs(a)); b.rotation.y = a; T.tf.add(b); b.userData.x0 = x; return b; });
      const sugar = [0, 1, 2].map(i => { const c = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.08, 0.08), M('#ffffff', { roughness: 0.4, clearcoat: 0.6 })); tag(c, 'sugar'); c.position.set(-0.15 + i * 0.15, 1.2, FZ - 0.1); T.tf.add(c); return c; });
      const acid = [0, 1, 2, 3, 4].map(() => { const d = ion('H⁺', '#e63946', 0.07); tag(d, 'acid'); T.tf.add(d); return d; });
      const spotAt = new THREE.Object3D(); spotAt.position.set(0.05, 0.42, FZ + 0.02); T.tf.add(spotAt);
      S.userData.pins = [[chains[1], 'bacteria'], [sugar[2], 'sugar'], [acid[3], 'acid'], [spotAt, 'spot']];
      return (tt, i, f) => { U.uPlq.value = i === 0 ? ease(f) : 1; spotAt.visible = i === 2 || i === 3;
        chains.forEach((b, k) => { b.scale.setScalar(Math.max(0.001, i === 0 ? ease(f * 1.6 - k * 0.1) : 1)); b.position.x = b.userData.x0 + 0.01 * Math.sin(tt * 1.5 + k); b.rotation.z = 0.15 * Math.sin(tt * 2 + k); });
        sugar.forEach((c, k) => { const q = i === 1 ? f : 0; c.visible = i === 1 && q < 0.7; c.position.y = Math.max(0.62, 1.2 - 1.4 * q); c.scale.setScalar(Math.max(0.001, 1 - seg(q, 0.35, 0.7))); c.rotation.set(tt + k, tt * 0.7, 0); });
        acid.forEach((d, k) => { const q = loop(tt + k * 0.37, 1.8); d.visible = i >= 1 && i <= 3 && !(i === 1 && f < 0.4); d.position.set(-0.2 + k * 0.1, 0.64 - 0.15 * q, FZ - 0.02 - 0.04 * (k % 2)); d.material.opacity = 0.85 * (1 - q); });
        U.uSpot.value = i === 2 ? ease(f) : i === 3 ? 1 - ease(f) : 0; U.uCar.value = i === 3 ? 0.36 * ease(f) : i === 4 ? 0.36 + 0.2 * ease(f) : 0; U.uCav.value = i === 3 ? seg(f, 0.4, 1) : i === 4 ? 1 : 0;
        U.uPulse.value = 0.5 + 0.5 * Math.sin(tt * 6); U.uPulp.value = i === 4 ? 0.6 * ease(f) : 0; T.veins.material.emissive.set('#ff3030'); T.veins.material.emissiveIntensity = i === 4 ? 0.6 * U.uPulse.value * f : 0;
        S.userData.badge = i === 1 ? 'pH ' + num((7 - 2 * ease(f)).toFixed(1)) : i === 2 || i === 3 ? 'pH < ' + num('5.5') : ''; }; },
    // ---------------- pulpitis ----------------
    pulpitis(S) { S.userData.T = [4, 4.5, 4.5, 5]; const T = one(S), U = T.U; U.uCar.value = 0.47; U.uCav.value = 1;
      const tox = [0, 1, 2, 3, 4, 5].map(() => { const d = rod(); T.tf.add(d); return d; });
      const ice = iceCube(); T.tf.add(ice); const rings = [0, 1, 2].map(() => { const r = ringM('#ff3b3b'); T.tf.add(r); return r; });
      return (tt, i, f) => { tox.forEach((d, k) => { const q = loop(tt * 0.6 + k / 6, 1); d.visible = i <= 1; d.position.set(-0.08 + 0.032 * k + 0.02 * Math.sin(tt + k), 0.33 - 0.12 * q, FZ + 0.01); });
        U.uPulse.value = 0.5 + 0.5 * Math.sin(tt * (i === 3 ? 9 : 5)); U.uPulp.value = i === 0 ? 0 : i === 1 ? ease(f) : 1; U.uDead.value = i === 3 ? 0.3 * ease(f) : 0;
        const touch = i === 2 && f > 0.25 && f < 0.6; ice.visible = i === 2; ice.position.set(0.12, 0.72 - 0.08 * seg(f, 0, 0.25) + 0.3 * seg(f, 0.6, 0.85), FZ - 0.12); ice.rotation.set(0.4, tt * 0.3, 0.2);
        T.veins.material.emissive.set(i === 2 ? '#ffe14d' : '#ff2020'); T.veins.material.emissiveIntensity = i === 2 ? (touch ? 1 : 0) : i === 3 ? 0.6 + 0.4 * U.uPulse.value : 0;
        rings.forEach((r, k) => { const q = loop(tt * 0.8 + k / 3, 1); r.visible = i === 3 || touch; r.position.set(0.02, 0.1 - (i === 3 ? 0.9 * q : 0.2 * q), FZ + 0.02); r.scale.setScalar(0.08 + 0.25 * q); r.material.opacity = 1 - q; });
        S.userData.badge = i === 2 ? (touch ? '⚡ 1–2 s' : '❄️') : i === 3 ? '🌙 ⚡⚡⚡' : ''; }; },
    // ---------------- an abscess at the root tip ----------------
    abscess(S) { S.userData.T = [3.5, 4, 4.5, 4.5, 4.5]; const T = one(S), U = T.U, G = T.G; U.uCar.value = 0.55; U.uCav.value = 1; const ap = APEX[0];
      const bugs = [0, 1, 2, 3, 4].map(() => { const d = rod(); T.tf.add(d); return d; });
      const pus = blob(0.09, '#efd36a', { emissive: '#c9a227', emissiveIntensity: 0.25 }); tag(pus, 'pus'); pus.position.set(ap.x, ap.y - 0.04, FZ - 0.02); pus.scale.z = 0.4; T.tf.add(pus);
      const path = new THREE.CatmullRomCurve3([V3(ap.x - 0.02, ap.y, FZ + 0.01), V3(-0.55, -0.6, FZ + 0.01), V3(-0.66, -0.25, FZ + 0.01), V3(-0.62, 0.02, FZ - 0.02)]);
      const tract = new THREE.Mesh(new THREE.TubeGeometry(path, 40, 0.018, 8), M('#e7c25a')); tag(tract, 'fistula'); T.tf.add(tract);
      const bump = sph(0.11, tissue('#d4566b')); bump.scale.set(1, 0.45, 0.8); bump.position.set(-0.62, 0.04, FZ - 0.12); tag(bump, 'fistula'); T.tf.add(bump); const dr = drop('#f2d36b', 0.022); tag(dr, 'pus'); T.tf.add(dr);
      return (tt, i, f) => { U.uDead.value = i === 0 ? ease(f) : 1; U.uGrey.value = U.uDead.value;
        bugs.forEach((d, k) => { const q = loop(tt * 0.5 + k / 5, 1); d.visible = i === 1 || i === 2;
          if (q < 0.85) d.position.set(lerp(-0.15, ap.x + 0.02, q / 0.85), lerp(0.0, ap.y + 0.05, q / 0.85), FZ + 0.012); else d.position.set(ap.x + 0.05 * Math.sin(k * 2), ap.y - 0.08 * (q - 0.85) / 0.15, FZ + 0.012); });
        const g = i < 2 ? 0 : i === 2 ? ease(f) : 1; pus.visible = g > 0.01; pus.scale.set(0.3 + 0.7 * g + 0.06 * Math.sin(tt * 3), 0.3 + 0.7 * g, 0.4); G.uLc.value.set(ap.x, ap.y - 0.03, FZ); G.uLr.value = 0.3 * g;
        const t2 = i < 3 ? 0 : i === 3 ? ease(f) : 1; tract.visible = t2 > 0.01; tract.geometry.setDrawRange(0, Math.floor(t2 * tract.geometry.index.count / 3) * 3);
        bump.visible = t2 > 0.3; bump.scale.set(1, 0.3 + 0.3 * t2 + 0.04 * Math.sin(tt * 3), 0.8); dr.visible = i >= 3 && t2 > 0.8; dr.position.set(-0.6, 0.11 + 0.1 * loop(tt, 1.5), FZ - 0.1);
        G.uSwell.value = 0.6 * t2; S.userData.badge = i === 4 ? '🚑' : ''; }; },
    // ---------------- gingivitis ----------------
    gingivitis(S) { S.userData.T = [4, 4, 4.5, 4.5]; const T = one(S), U = T.U, G = T.G; const br = toothbrush(); T.tf.add(br);
      const blood = [0, 1, 2].map(() => { const d = drop('#b3121f', 0.022); tag(d, 'blood'); T.tf.add(d); return d; });
      return (tt, i, f) => { U.uPlqN.value = i === 0 ? ease(f) : i === 3 ? 1 - ease(f * 1.5) : 1; G.uRedG.value = i === 0 ? 0 : i === 1 ? ease(f) : i === 2 ? 1 : 1 - ease(f); G.uSwell.value = G.uRedG.value;
        br.visible = i >= 2; br.position.set(0.47 + 0.05 * Math.sin(tt * 14), 0.2, FZ - 0.12); br.rotation.set(0, 0, 0.9);
        blood.forEach((d, k) => { const q = loop(tt * 0.7 + k / 3, 1); d.visible = i === 2 && f > 0.2; d.position.set(-0.42 + k * 0.38, 0.08 - 0.25 * q, FZ + 0.02); d.material.opacity = 0.95 * (1 - q * 0.6); });
        S.userData.badge = i === 3 ? '🗓 7–14' : ''; }; },
    // ---------------- sensitive teeth ----------------
    sens(S) { S.userData.T = [4, 4, 5, 4.5]; const T = one(S), U = T.U; const ice = iceCube(); T.tf.add(ice); S.userData.cam = [0.2, 0.2, 4.3];
      return (tt, i, f) => { const g = i === 0 ? ease(f) : 1; T.setGum(GUM - 0.24 * g); U.uExp.value = g; T.G.uBone.value = BONE - 0.24 * g;
        U.uTub.value = i === 1 ? ease(f) : i >= 2 ? 1 : 0; const w = i === 2 ? loop(tt, 1.4) : i === 3 ? loop(tt, 1.4) * (1 - f) : 0; U.uWave.value = i >= 2 ? w : 0; U.uPlug.value = i === 3 ? ease(f) : 0;
        ice.visible = i === 2 || (i === 3 && f < 0.5); ice.position.set(-0.6, -0.06, FZ - 0.05); ice.rotation.set(0.3, tt * 0.4, 0.1);
        const hit = i === 2 && w > 0.85; U.uPulp.value = hit ? 1 : 0; U.uPulse.value = 1; T.veins.material.emissive.set('#ffe14d'); T.veins.material.emissiveIntensity = hit ? 1 : 0;
        S.userData.badge = i === 2 ? (hit ? '⚡' : '❄️') : i === 3 ? '🪥' : ''; }; },
    // ---------------- erosion ----------------
    erosion(S) { S.userData.T = [4, 4, 4.5, 4.5]; const T = one(S), U = T.U; near(S);
      const can = new THREE.Group(), body = cyl(0.17, 0.17, 0.5, M('#d7263d', { metalness: 0.6, roughness: 0.3 })), lid = cyl(0.16, 0.17, 0.04, steel()); lid.position.y = 0.27; can.add(body, lid); tag(can, 'drink');
      can.position.set(0.85, 1.05, FZ - 0.2); can.rotation.z = 1.9; T.tf.add(can);
      const acid = [0, 1, 2, 3, 4, 5].map(() => { const d = ion('H⁺', '#f07a1a', 0.075); tag(d, 'acid'); T.tf.add(d); return d; });
      const fizz = [0, 1, 2, 3, 4, 5, 6, 7].map(() => { const b = sph(0.012, '#ffffff', { transparent: true, opacity: 0.8 }); T.tf.add(b); return b; });
      const straw = cyl(0.025, 0.025, 0.9, M('#ffffff', { roughness: 0.3 })); straw.position.set(0.7, 0.9, FZ - 0.1); straw.rotation.z = 0.9; T.tf.add(straw);
      const water = [0, 1, 2].map(() => { const d = drop('#8ecae6', 0.024); T.tf.add(d); return d; });
      return (tt, i, f) => { can.visible = i <= 1; acid.forEach((d, k) => { const q = loop(tt * 0.9 + k / 6, 1); d.visible = i <= 1; d.position.set(0.55 - 0.6 * q - 0.04 * k, 0.9 - 0.4 * q + 0.1 * Math.sin(k), FZ - 0.05 - 0.04 * (k % 3)); d.material.opacity = q > 0.85 ? 0.2 : 0.8; });
        U.uErode.value = i === 1 ? 0.5 * ease(f) : i === 2 ? 0.5 + 0.5 * ease(f) : i === 3 ? 1 : 0;
        fizz.forEach((b, k) => { const q = loop(tt * 1.3 + k / 8, 1); b.visible = i === 1 || i === 2; b.position.set(-0.32 + k * 0.09, 0.5 + 0.1 * q + 0.04 * Math.sin(k * 3), FZ - 0.03); b.material.opacity = 1 - q; });
        straw.visible = i === 3; water.forEach((d, k) => { const q = loop(tt + k / 3, 1); d.visible = i === 3 && f > 0.35; d.position.set(0.4 - 0.5 * q, 0.75 - 0.2 * q, FZ - 0.05); });
        S.userData.badge = i <= 1 ? 'pH ≈ ' + num('2.5') : i === 3 ? '⏱ 30–60 min' : ''; }; },
    // ---------------- a filling, in the five steps of the card ----------------
    filling(S) { S.userData.T = [3.5, 5, 4.5, 5.5, 4.5]; const T = one(S), U = T.U; near(S); U.uCar.value = 0.36; U.uCav.value = 1;
      const sy = syringe(), hp = handpiece('bur'), lamp = curingLamp(), dam = rubberDam(), pol = handpiece('cup'), paper = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.006, 0.22), M('#2b54d6', { roughness: 0.7 }));
      tag(paper, 'paper'); T.tf.add(sy, hp, lamp, dam, pol, paper); const numb = haze('#9b8cff', 0.26); T.tf.add(numb);
      const spray = [0, 1, 2, 3, 4, 5].map(() => { const d = sph(0.01, '#cfeaff', { transparent: true }); T.tf.add(d); return d; }), chips = [0, 1, 2, 3].map(() => { const d = sph(0.014, '#4a2e17'); T.tf.add(d); return d; });
      return (tt, i, f) => { sy.visible = i === 0; SYR(sy, f); numb.visible = i === 0 && f > 0.45; numb.position.set(-0.5, -0.05, FZ - 0.1); numb.scale.setScalar(0.26 * (0.5 + 1.2 * seg(f, 0.45, 1)));
        hp.visible = i === 1; const dep = 0.5 - 0.32 * ease(f); hp.position.set(0.02 * Math.sin(tt * 9), dep, FZ - 0.05); hp.userData.bit.rotation.y = tt * 60; U.uClean.value = i === 1 ? ease(f) : i > 1 ? 1 : 0;
        spray.forEach((d, k) => { const q = loop(tt * 2 + k / 6, 1); d.visible = i === 1; d.position.set(0.05 + 0.25 * q, dep + 0.1 + 0.1 * q, FZ - 0.05 + 0.1 * (k % 2)); d.material.opacity = 1 - q; });
        chips.forEach((d, k) => { const q = loop(tt * 1.5 + k / 4, 1); d.visible = i === 1; d.position.set(-0.05 - 0.4 * q * (k % 2 ? 1 : -1), dep + 0.05 + 0.3 * q - 0.4 * q * q, FZ); });
        dam.visible = i >= 2 && !(i === 4 && f > 0.4); dam.position.y = 0.16 + 0.6 * (i === 2 ? 1 - seg(f, 0, 0.3) : 0); U.uGel.value = i === 2 ? seg(f, 0.35, 0.6) * (1 - seg(f, 0.75, 1) * 0.6) : 0;
        const layer = i === 3 ? Math.min(2, Math.floor(f * 3)) : 0, lf = f * 3 - layer; U.uFill.value = i === 3 ? (layer + seg(lf, 0, 0.45)) / 3 : i > 3 ? 1 : 0;
        lamp.visible = i === 3 && lf > 0.5; lamp.position.set(0.0, 0.8, FZ - 0.05); lamp.userData.on(i === 3 && lf > 0.55 ? 1 : 0);
        pol.visible = i === 4 && f < 0.5; pol.position.set(0, 0.58, FZ - 0.1); pol.userData.bit.rotation.y = tt * 40; paper.visible = i === 4 && f > 0.5 && f < 0.85; paper.position.set(0, 0.6, FZ - 0.15); U.uMark.value = i === 4 ? seg(f, 0.65, 0.8) : 0;
        S.userData.badge = i === 3 ? '💡 20 s · ' + (layer + 1) + '/3' : ''; }; },
    // ---------------- root canal treatment, six steps ----------------
    rct(S) { S.userData.T = [3.5, 4.5, 4, 5.5, 4.5, 4.5]; const T = one(S), U = T.U; U.uCar.value = 0.55; U.uCav.value = 1; U.uPulp.value = 1;
      const sy = syringe(), dam = rubberDam(), hp = handpiece('bur'), f1 = file('#e0c040'), f2 = file('#e63946'), irr = irrigator(), gp = cyl(0.014, 0.005, 0.95, M('#e9765a', { roughness: 0.6 })); tag(gp, 'gp');
      T.tf.add(sy, dam, hp, f1, f2, irr, gp); const crown = shellCopy(T, M('#f6f2ea', { roughness: 0.2, clearcoat: 1 }), 1, GUM); tag(crown, 'composite');
      const dropsI = [0, 1, 2].map(() => { const d = drop('#f1f4c8', 0.018); tag(d, 'irrig'); T.tf.add(d); return d; });
      const ap = APEX[0], top = V3(-0.14, 0.4, FZ + 0.005), tilt = -Math.atan2(top.x - ap.x, top.y - ap.y);
      const fl = (fi, q, on) => { fi.visible = on; fi.position.set(lerp(top.x, ap.x + 0.02, q), lerp(top.y, ap.y + 0.03, q), FZ + 0.015); fi.rotation.z = tilt; };
      return (tt, i, f) => { U.uPulse.value = 0.5 + 0.5 * Math.sin(tt * 6);
        sy.visible = i === 0 && f < 0.6; SYR(sy, f / 0.6); dam.visible = (i === 0 && f > 0.6) || (i >= 1 && i <= 4); dam.position.y = 0.16 + (i === 0 ? 0.6 * (1 - seg(f, 0.6, 0.9)) : 0);
        hp.visible = i === 1 && f < 0.6; hp.position.set(0, 0.66 - 0.3 * seg(f, 0, 0.5), FZ - 0.05); hp.userData.bit.rotation.y = tt * 60;
        U.uClean.value = i === 1 ? seg(f, 0, 0.5) : i > 1 ? 1 : 0; U.uCanal.value = i === 1 ? 0.3 * seg(f, 0.5, 1) : i === 2 ? 0.3 : i === 3 ? 0.3 + 0.7 * ease(f) : i > 3 ? 1 : 0; U.uPulp.value = i < 1 || (i === 1 && f < 0.5) ? 1 : 0;
        fl(f1, i === 2 ? ease(f * 1.4) : 0, i === 2); fl(f2, i === 3 ? 0.55 + 0.45 * Math.abs(Math.sin(tt * 2.2)) : 0, i === 3 && f < 0.75); f2.rotation.y = tt * 4;
        irr.visible = i === 3 && f > 0.7; irr.position.set(-0.1, 0.45, FZ + 0.015); irr.rotation.z = tilt;
        dropsI.forEach((d, k) => { const q = loop(tt * 1.2 + k / 3, 1); d.visible = irr.visible; d.position.set(lerp(top.x, ap.x, q), lerp(top.y, ap.y, q), FZ + 0.02); });
        U.uGP.value = i === 4 ? ease(f) : i > 4 ? 1 : 0; gp.visible = i === 4 && f < 0.5; gp.position.set(lerp(top.x, ap.x, 0.5), lerp(top.y, ap.y, 0.5) + 0.25 * (1 - seg(f, 0, 0.4)), FZ + 0.015); gp.rotation.z = tilt;
        U.uFill.value = i === 5 ? seg(f, 0, 0.4) : 0; crown.visible = i === 5 && f > 0.45; crown.position.y = 0.6 * (1 - seg(f, 0.45, 0.9)); crown.userData.cut(GUM + crown.position.y);
        S.userData.badge = i === 2 ? (f > 0.7 ? '📏 ✓' : '📏') : i === 3 ? '🧪 NaOCl' : i === 4 ? '🌡' : ''; }; },
    // ---------------- taking a tooth out: only the tooth moves ----------------
    extract(S) { S.userData.T = [3.5, 4.5, 5.5, 5]; const T = one(S); const sy = syringe(), el = elevator(), fc = forceps(), gz = gauze(); T.tf.add(sy, el, fc, gz);
      // the tooth and the pulp inside it come out; the nerve in the bone stays
      const mv = new THREE.Group(); T.tf.add(mv); T.tooth.forEach(x => mv.attach(x)); const inCut = new THREE.Plane(V3(0, 1, 0), 0.92), vInM = T.veins.material.clone(); vInM.clippingPlanes = [inCut];
      T.vlist.forEach(x => { const c = x.clone(); c.material = vInM; x.parent.add(c); mv.attach(c); }); T.veins.material.clippingPlanes = T.veins.material.clippingPlanes.concat([new THREE.Plane(V3(0, -1, 0), -0.92)]);
      const clotM = tissue('#7a0d18', { roughness: 0.35, clearcoat: 0.8, transparent: true }), clot = shellCopy(T, clotM, -1, GUM - 0.01); tag(clot, 'clot');
      return (tt, i, f) => { sy.visible = i === 0; SYR(sy, f);
        el.visible = i === 1; el.position.set(-0.44, 0.1 + 0.25 * (1 - seg(f, 0, 0.3)), FZ - 0.05); el.rotation.z = 0.3 + 0.15 * Math.sin(tt * 4) * seg(f, 0.3, 0.4);
        const rock = i === 1 ? 0.02 * Math.sin(tt * 5) * seg(f, 0.4, 0.6) : i === 2 ? 0.06 * Math.sin(tt * 4) * (1 - seg(f, 0.55, 0.7)) : 0, lift = i === 2 ? 0.9 * seg(f, 0.5, 1) : i === 3 ? 0.9 : 0;
        mv.rotation.z = rock; mv.position.y = lift; mv.visible = !(i === 3 && f > 0.15); inCut.constant = 0.92 - lift;
        fc.visible = i === 2 || (i === 3 && f < 0.15); fc.userData.open(i === 2 ? 1 - seg(f, 0.05, 0.25) : 0); fc.position.set(0, 0.25 + lift, FZ - 0.2); fc.rotation.z = rock;
        clot.visible = i === 3 || (i === 2 && f > 0.75); clotM.opacity = i === 3 ? seg(f, 0, 0.4) : 0.15;
        gz.visible = i === 3 && f > 0.3; gz.position.set(0, GUM + 0.12 + 0.6 * (1 - seg(f, 0.3, 0.6)), FZ - 0.3);
        S.userData.badge = i === 3 ? '⏱ 30–45 min' : ''; }; },
    // ---------------- professional cleaning ----------------
    scaling(S) { S.userData.T = [3.5, 5, 4.5, 4.5]; const T = one(S), G = T.G; G.uRedG.value = 1; G.uSwell.value = 0.6;
      const tar = [[-0.42, 0.12], [0.41, 0.14], [-0.39, 0.0], [0.38, -0.02], [-0.35, -0.12], [0.35, -0.14]].map(([x, y], k) => { const b = blob(0.05 + 0.01 * (k % 2), '#c8a26a'); b.scale.set(0.7, 1.4, 0.7); b.position.set(x, y, FZ - 0.03); tag(b, 'tartar'); T.tf.add(b); return { b, sub: y < GUM - 0.02 }; });
      const sc = scalerTip(), cu = curette(), pol = handpiece('cup'); T.tf.add(sc, cu, pol); const mist = [0, 1, 2, 3, 4, 5, 6].map(() => { const d = sph(0.012, '#d8f0ff', { transparent: true }); T.tf.add(d); return d; });
      return (tt, i, f) => { tar.forEach(({ b, sub }, k) => { const gone = sub ? (i === 2 ? ease(f * 1.3 - (k % 2) * 0.3) : i > 2 ? 1 : 0) : (i === 1 ? ease(f * 1.3 - (k % 2) * 0.3) : i > 1 ? 1 : 0); const s = Math.max(0.001, 1 - gone); b.scale.set(0.7 * s, 1.4 * s, 0.7 * s); b.visible = gone < 0.98; });
        G.uSwell.value = 0.6 * G.uRedG.value; G.uRedG.value = i === 3 ? 1 - ease(f) : 1;
        sc.visible = i === 1; const side = f < 0.5 ? -1 : 1; sc.position.set(side * 0.45 + 0.006 * Math.sin(tt * 80), 0.14 - 0.06 * loop(tt, 0.8), FZ - 0.02); sc.scale.x = side;
        mist.forEach((d, k) => { const q = loop(tt * 2.5 + k / 7, 1); d.visible = i === 1; d.position.set(side * (0.45 + 0.3 * q), 0.16 + 0.25 * q, FZ + 0.03 * (k % 3)); d.material.opacity = 0.9 * (1 - q); });
        cu.visible = i === 2; const cs = f < 0.5 ? -1 : 1; cu.position.set(cs * 0.43, -0.02 - 0.12 * Math.abs(Math.sin(tt * 2.5)), FZ - 0.02); cu.scale.x = cs;
        pol.visible = i === 3 && f < 0.6; pol.position.set(0.05, 0.6, FZ - 0.1); pol.userData.bit.rotation.y = tt * 40;
        S.userData.badge = i === 3 ? '✨' : ''; }; },
    // ---------------- a crown ----------------
    crown(S) { S.userData.T = [5, 4, 4, 4.5]; const T = one(S), U = T.U; near(S); U.uCar.value = 0.4; U.uClean.value = 1; U.uFill.value = 1;
      const hp = handpiece('bur'), scn = scanner(); T.tf.add(hp, scn); const crown = shellCopy(T, M('#f8f4ec', { roughness: 0.18, clearcoat: 1, sheen: 0.3 }), 1, GUM); tag(crown, 'crownP');
      const ghost = shellCopy(T, new THREE.MeshBasicMaterial({ color: '#3a9bff', wireframe: true, transparent: true, opacity: 0.35 }), 1, -10); tag(ghost, 'scanner');
      const cem = [0, 1].map(s => { const b = blob(0.025, '#f2e3a0'); b.position.set(s ? 0.36 : -0.36, GUM + 0.02, FZ - 0.02); tag(b, 'cement'); T.tf.add(b); return b; });
      return (tt, i, f) => { U.uPrep.value = i === 0 ? ease(f) : 1;
        hp.visible = i === 0; const a = Math.PI * (0.5 + 0.45 * Math.sin(tt * 1.2)); hp.position.set(0.44 * Math.cos(a) * (1 - 0.15 * U.uPrep.value), 0.22, -0.4 * Math.sin(a)); hp.userData.bit.rotation.y = tt * 60;
        scn.visible = i === 1; scn.position.set(-0.4 + 0.8 * f, 0.75, FZ - 0.15); scn.userData.beam.material.opacity = 0.18 + 0.1 * Math.sin(tt * 10);
        ghost.visible = i === 1 && f > 0.3; ghost.position.set(1.25, 0.25, -0.2); ghost.scale.setScalar(0.6);
        crown.visible = i >= 2; const hov = i === 2 ? 1 : i === 3 ? 1 - seg(f, 0.2, 0.75) : 0; crown.position.set(0, 0.45 * hov, 0); crown.rotation.y = i === 2 ? 0.6 * Math.sin(tt * 0.8) : 0; crown.userData.cut(GUM + crown.position.y);
        cem.forEach(b => { b.visible = i === 3 && f > 0.72; b.scale.setScalar(Math.max(0.001, seg(f, 0.72, 0.9))); });
        S.userData.badge = i === 0 ? '−1–2 mm' : i === 1 ? '📡' : i === 2 ? '🏭 CAD/CAM' : ''; }; },
    // ---------------- an implant ----------------
    implant(S) { S.userData.T = [3, 5, 4.5, 4.5, 5]; const T = one(S), G = T.G; T.tooth.forEach(x => { x.visible = false; }); T.veins.material.clippingPlanes.push(new THREE.Plane(V3(0, -1, 0), -0.92));
      // the healed socket: where the tooth was, bone and gum (the tooth's own shape, painted like the jaw)
      const fillM = M('#e8d8bc', { roughness: 0.8, side: THREE.DoubleSide, clippingPlanes: [new THREE.Plane(V3(0, -1, 0), GUM - 0.005)] });
      hook(fillM, Object.assign({}, G, { uRest: { value: new THREE.Matrix4() } }), GFRAG, `{ vT = transformed; vNT = normalize(objectNormal); }`, 'gfill', VARY_T);
      const heal = new THREE.Group(); T.tooth.forEach(x => { const c = new THREE.Mesh(x.geometry, fillM); c.applyMatrix4(restM(x, T.tf)); c.userData.partAt = h => (T.tf.worldToLocal(h.point.clone()).y > G.uBone.value ? 'gum' : 'bone'); heal.add(c); }); T.tf.add(heal);
      // the copies keep their own local frame: give the shader the tooth frame through each copy's matrix
      heal.children.forEach(c => { c.material = fillM.clone(); c.material.clippingPlanes = fillM.clippingPlanes; hook(c.material, Object.assign({}, G, { uRest: { value: c.matrix.clone() } }), GFRAG, `{ vT = (uRest * vec4(transformed, 1.0)).xyz; vNT = normalize(mat3(uRest) * objectNormal); }`, 'gfill2', VARY_T); });
      const hp = handpiece('drill'), scr = implantScrew(), ab = abutment(), crown = shellCopy(T, M('#f8f4ec', { roughness: 0.18, clearcoat: 1 }), 1, GUM); tag(crown, 'crownP');
      T.tf.add(hp, scr, ab); const mist = [0, 1, 2, 3, 4].map(() => { const d = sph(0.012, '#d8f0ff', { transparent: true }); T.tf.add(d); return d; });
      return (tt, i, f) => { const depth = i === 1 ? ease(f) : i > 1 ? 1 : 0, hy = GUM - 0.72 * depth; G.uHx.value = 0; G.uHy.value = i >= 1 ? hy : 1;
        G.uHr.value = i === 1 ? 0.04 + 0.02 * Math.min(2, Math.floor(f * 3)) : i === 2 ? 0.08 * (1 - 0.6 * ease(f)) : i > 2 ? 0.032 : 0;
        hp.visible = i === 1; hp.position.set(0, hy, FZ + 0.004); hp.userData.bit.rotation.y = tt * 40;
        mist.forEach((d, k) => { const q = loop(tt * 2 + k / 5, 1); d.visible = i === 1; d.position.set(0.12 + 0.3 * q, GUM + 0.1 + 0.2 * q, FZ + 0.02); d.material.opacity = 1 - q; });
        scr.visible = i >= 2; const sd = i === 2 ? ease(f) : 1; scr.position.set(0, GUM + 0.6 * (1 - sd) - 0.02, FZ - 0.01); scr.rotation.y = i === 2 ? -sd * 18 : 0;
        G.uOss.value = i === 3 ? ease(f) : i > 3 ? 1 : 0; ab.visible = i === 4; ab.position.set(0, GUM - 0.02 + 0.4 * (1 - seg(f, 0, 0.35)), FZ - 0.02); ab.rotation.y = -tt * 2 * (1 - seg(f, 0.3, 0.35));
        crown.visible = i === 4 && f > 0.4; crown.position.y = 0.7 * (1 - seg(f, 0.4, 0.9)) + 0.02; crown.userData.cut(GUM + crown.position.y);
        S.userData.badge = i === 1 ? '⌀ ' + num(['2', '2.8', '3.5'][Math.min(2, Math.floor(f * 3))]) + ' mm' : i === 3 ? '🗓 ' + (2 + Math.floor(4 * ease(f))) + ' / 3–6' : ''; }; },
    // ---------------- sealing the fissures ----------------
    sealant(S) { S.userData.T = [4, 4.5, 5, 4]; const T = one(S), U = T.U; near(S); S.userData.cam = [0.4, 1.5, 2.6];
      const food = [0, 1, 2].map(k => { const b = blob(0.03, '#8a5a2b'); b.position.set(-0.05 + 0.05 * k, 0.5, FZ - 0.04 - 0.08 * k); tag(b, 'fissure'); T.tf.add(b); return b; });
      const gel = sph(0.2, '#4d86ff', { transparent: true, opacity: 0.55, roughness: 0.05, clearcoat: 1 }); gel.position.set(0, 0.52, FZ - 0.1); tag(gel, 'gel'); T.tf.add(gel);
      const water = [0, 1, 2, 3].map(() => { const d = drop('#8ecae6', 0.022); T.tf.add(d); return d; }), lamp = curingLamp(); T.tf.add(lamp); const crumb = blob(0.035, '#c08a3e'); T.tf.add(crumb);
      return (tt, i, f) => { U.uFis.value = i === 0 ? ease(f) : i === 1 ? 1 - seg(f, 0, 0.3) : 0; food.forEach((b, k) => { b.visible = i === 0 || (i === 1 && f < 0.2); b.scale.setScalar(Math.max(0.001, i === 0 ? ease(f * 1.5 - k * 0.2) : 1)); });
        gel.visible = i === 1 && f > 0.25 && f < 0.65; gel.scale.set(1.1, Math.max(0.001, 0.3 * seg(f, 0.25, 0.4)), 1.1); U.uEtch.value = i === 1 ? seg(f, 0.3, 0.45) * (1 - seg(f, 0.6, 0.7)) : 0;
        water.forEach((d, k) => { const q = loop(tt * 1.6 + k / 4, 1); d.visible = i === 1 && f > 0.65; d.position.set(-0.2 + 0.13 * k, 0.9 - 0.35 * q, FZ - 0.08); });
        U.uSeal.value = i === 2 ? seg(f, 0, 0.5) : i > 2 ? 1 : 0; lamp.visible = i === 2 && f > 0.5; lamp.position.set(0, 0.8, FZ - 0.1); lamp.userData.on(i === 2 && f > 0.55 ? 1 : 0);
        crumb.visible = i === 3; const q = loop(tt, 2.2); crumb.position.set(-0.1 + 0.6 * seg(q, 0.4, 1), 0.95 - 0.38 * seg(q, 0, 0.4) - 0.6 * seg(q, 0.5, 1) * seg(q, 0.5, 1), FZ - 0.1);
        S.userData.badge = i === 1 ? '⏱ 15–30 s' : i === 2 && f > 0.5 ? '💡 20 s' : i === 3 ? '🛡' : ''; }; },
    // ---------------- the caries box: one stage, held ----------------
    tooth(S) { one(S); return () => {}; },
    car0(S) { return carAt(S, 0); }, car1(S) { return carAt(S, 1); }, car2(S) { return carAt(S, 2); }, car3(S) { return carAt(S, 3); }, car4(S) { return carAt(S, 4); }, car5(S) { return carAt(S, 5); },

    // ---------------- periodontitis (the lower teeth) ----------------
    perio(S) { S.userData.T = [3.5, 4.5, 5, 4.5]; const D = teeth(); S.add(D.root); D.U.visible = false; D.root.scale.setScalar(1.6); D.root.position.set(0, -0.3, -1.4);
      const gm = gumMat({ m: { transparent: true, opacity: 0.62, depthWrite: false } }), gum = archWall(D.lo, false, { mat: gm }), bone = archWall(D.lo, false, { mat: boneMat(), drop: 0.06, dw: -0.02, part: 'bone' });
      D.L.add(bone, gum); const fr = D.front(false).slice(0, 6);
      const tart = fr.map(t => { const n = outward(t), m = blob(0.07, '#b8955f'); m.scale.set(1.6, 0.6, 0.6); const r = Math.max(t.s.x, t.s.z) * 0.34, h = t.b.max.y - t.b.min.y;
        m.position.set(n.x * r, t.b.max.y - 0.43 * h - t.c.y, n.z * r); m.lookAt(m.position.clone().add(n)); tag(m, 'tartar'); t.p.add(m); return m; });
      const probe = new THREE.Group(), tip = cyl(0.008, 0.012, 0.6, steel(), 0, 10); probe.add(tip);
      [0.03, 0.09, 0.15].forEach(y => { const b = cyl(0.014, 0.014, 0.025, '#222', 0, 10); b.position.y = -0.3 + y; probe.add(b); });
      const hdl = cyl(0.035, 0.035, 0.5, steel(), 0, 14); hdl.position.set(0.12, 0.5, 0); hdl.rotation.z = 0.5; probe.add(hdl); tag(probe, 'probe'); S.add(probe);
      const t0 = fr[0];
      return (tt, i, f) => { const d = i < 1 ? 0 : i === 1 ? 0.3 * ease(f) : i === 2 ? 0.3 + 0.7 * ease(f) : 1;
        gum.userData.set(0.22 * d); bone.userData.set(0.42 * d); gm.color.set('#d97782').lerp(new THREE.Color('#c42d43'), Math.min(1, (i === 0 ? f * 0.3 : 0.3) + d));
        tart.forEach(m => m.scale.set(1.6 * (0.3 + 0.7 * (i === 0 ? ease(f) : 1)), 0.6, 0.6)); const wob = i === 3 ? Math.sin(tt * 14) * 0.05 * seg(f, 0.1, 0.3) : 0; fr.slice(0, 2).forEach(t => { t.p.rotation.x = wob; });
        D.root.updateMatrixWorld(true); const pr = t0.p.localToWorld(outward(t0).multiplyScalar(Math.max(t0.s.x, t0.s.z) * 0.38).add(V3(0, t0.b.max.y - 0.4 * (t0.b.max.y - t0.b.min.y) - t0.c.y, 0)));
        const dip = (0.08 + 0.3 * d) * seg(loop(tt, 3), 0.1, 0.4) * (1 - seg(loop(tt, 3), 0.75, 0.95)); probe.visible = i === 1 || i === 2; probe.position.copy(S.worldToLocal(pr)); probe.position.y += 0.28 - dip;
        S.userData.badge = i === 1 || i === 2 ? '📏 ' + Math.round(2 + 6 * d) + ' mm' : i === 3 ? '🦷↔' : ''; }; },
    // ---------------- malocclusion ----------------
    malocc(S) { S.userData.T = [4, 4, 4, 6]; const D = teeth(); S.add(D.root); withGums(D); const cr = crowd(D);
      const hits = [D.front(true)[2], D.front(true)[3], D.front(false)[0], D.front(false)[2]].map(t => { const d = glowDot('#ff2d2d', 0.05); tag(d, 'hit'); S.add(d); return { d, t }; });
      S.userData.cam = [0.6, 0.2, 5.2];
      return (tt, i, f) => { const k = i === 0 ? 0 : i === 1 ? ease(f) : 1; cr(k); D.U.position.z = i < 2 ? 0 : i === 2 ? 0.08 * ease(f) : 0.08;
        const cyc = loop(tt, 3), o = i === 1 || i === 2 ? 0.5 : 1 - seg(cyc, 0.05, 0.4) + seg(cyc, 0.65, 0.95); D.hinge.rotation.x = 0.2 * o; D.root.updateMatrixWorld(true);
        hits.forEach(({ d, t }) => { const e = V3(0, (t.up ? t.b.min.y + 0.05 : t.b.max.y - 0.05) - t.c.y, 0).add(outward(t).multiplyScalar(Math.max(t.s.x, t.s.z) * 0.4));
          d.position.copy(S.worldToLocal(t.p.localToWorld(e))); d.visible = i === 3 && o < 0.08; d.scale.setScalar(0.8 + 0.5 * Math.sin(tt * 14)); });
        S.userData.badge = i === 0 ? '✓' : ''; }; },
    // ---------------- braces ----------------
    ortho(S) { S.userData.T = [4, 3.5, 8, 4.5]; const D = teeth(); S.add(D.root); withGums(D); const cr = crowd(D); D.hinge.rotation.x = 0.16; const sm = steel(), wm = M('#aeb6c2', { metalness: 0.95, roughness: 0.18 });
      const ties = ['#4ea8de', '#e63946'];
      const br = up => D.front(up).slice(0, 10).map((t, i) => { const n = outward(t), h = t.b.max.y - t.b.min.y, y = (up ? t.b.min.y + 0.24 * h : t.b.max.y - 0.24 * h) - t.c.y;
          const g = new THREE.Group(), base = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.09, 0.025), sm), wing = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.13, 0.03), sm), tie = new THREE.Mesh(new THREE.TorusGeometry(0.035, 0.011, 8, 20), M(ties[i % 2], { roughness: 0.4 }));
          wing.position.z = 0.02; tie.position.z = 0.03; g.add(base, wing, tie); const r = Math.max(t.s.x, t.s.z) * 0.36; g.position.set(n.x * r, y, n.z * r); g.lookAt(g.position.clone().add(n)); tag(g, 'bracket'); t.p.add(g); return { g, t, k: i }; })
        .sort((x, y) => x.t.a - y.t.a);
      const B = [br(true), br(false)], wires = [null, null];
      const lowF = D.front(false).slice(0, 6).sort((x, y) => x.a - y.a), ret = (() => { D.root.updateMatrixWorld(true); const pts = lowF.map(t => { const n = outward(t), r = Math.max(t.s.x, t.s.z) * 0.4, h = t.b.max.y - t.b.min.y;
        return S.worldToLocal(t.p.localToWorld(V3(-n.x * r, t.b.max.y - 0.45 * h - t.c.y, -n.z * r))); }); return pts.length > 1 ? tag(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 40, 0.012, 6), wm), 'retainer') : new THREE.Group(); })(); S.add(ret);
      return (tt, i, f) => { const k = i < 2 ? 1 : i === 2 ? 1 - ease(f) : 0; cr(k); D.root.updateMatrixWorld(true);
        B.forEach(list => list.forEach(({ g, k: j }) => { const s = i === 0 ? seg(f * 1.4 - j * 0.04, 0, 0.3) : i === 3 ? 1 - seg(f, 0.1, 0.4) : 1; g.scale.setScalar(Math.max(0.001, s)); g.visible = s > 0.01; }));
        B.forEach((list, j) => { if (wires[j]) { S.remove(wires[j]); wires[j].geometry.dispose(); wires[j] = null; } if (i === 0 || (i === 1 && f < 0.3) || (i === 3 && f > 0.1)) return;
          const pts = list.map(({ g }) => S.worldToLocal(g.localToWorld(V3(0, 0, 0.035)))); wires[j] = tag(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 60, 0.011, 6), wm), 'wire'); S.add(wires[j]); });
        ret.visible = i === 3 && f > 0.45; S.userData.badge = i === 1 ? '🗓 4–6 ' : i === 2 ? '🗓 ' + Math.round(18 * ease(f)) + ' / 18–24' : ''; }; },
    // ---------------- grinding at night ----------------
    brux(S) { S.userData.T = [4, 5, 4, 5]; S.userData.bg = '#1d2740'; const D = teeth(); S.add(D.root); withGums(D, { m: { roughness: 0.55 } });
      const W = { uW: { value: 0 } };
      D.T.forEach(t => { const cut = { uC: { value: t.up ? t.b.min.y : t.b.max.y }, uD: { value: t.up ? 1 : -1 } }; t.m.material.side = THREE.DoubleSide; t.m.userData.part = 'wear';
        hook(t.m.material, Object.assign(cut, W), `if ((vW.y - (uC + uD * uW)) * uD < 0.0 && uW > 0.0) discard; if (!gl_FrontFacing) diffuseColor.rgb = vec3(0.84, 0.68, 0.4);`, '', 'brux'); });
      const sp = [0, 1, 2, 3, 4, 5].map(() => { const d = blob(0.012, '#f3eee0', { transparent: true, roughness: 0.7 }); tag(d, 'wear'); S.add(d); return d; });   // ground-off enamel dust (no sparks: teeth do not spark)
      const musGeo = new THREE.LatheGeometry([...Array(13)].map((_, i) => new THREE.Vector2(0.0001 + 0.3 * Math.pow(Math.sin(i / 12 * Math.PI), 1.3), -0.42 + 0.84 * i / 12)), 24);
      const musc = [-1, 1].map(s => { const m = new THREE.Mesh(musGeo, M('#c8434b', { transparent: true, opacity: 0.55, emissive: '#ff2020', emissiveIntensity: 0.5, depthWrite: false, roughness: 0.6 })); m.scale.set(0.5, 1, 0.8); m.rotation.z = s * 0.25; m.position.set(s * 1.55, 0.0, -1.0); S.add(m); return m; });
      const guard = tag(archWall(D.up, true, { mat: M('#bfe6ff', { transparent: true, opacity: 0.35, roughness: 0.05, clearcoat: 1, depthWrite: false }), dw: 0.05, drop: -0.25 }), 'tray'); D.U.add(guard);
      return (tt, i, f) => { const w = i === 0 ? 0 : i === 1 ? ease(f) : 1; W.uW.value = 0.11 * w; const x = Math.sin(tt * 5);
        D.L.position.x = 0.05 * x; D.L.position.z = 1.9 + 0.015 * Math.cos(tt * 5); D.L.position.y = -0.55 + 1.6 * W.uW.value;
        sp.forEach((s, k) => { const q = loop(tt * 1.3 + k * 0.25, 1); s.position.set((k % 2 ? 1 : -1) * (0.55 + 0.35 * q), 0.02 + 0.15 * q, 0.75 - 0.1 * k); s.material.opacity = i < 3 && Math.abs(x) > 0.6 ? 1 - q : 0; });
        musc.forEach(m => { m.visible = i === 2; m.material.opacity = 0.2 + 0.2 * Math.abs(Math.sin(tt * 3)); }); guard.visible = i === 3; S.userData.badge = i < 3 ? '🌙' : '🛡'; }; },
    // ---------------- a wisdom tooth ----------------
    wisdom(S) { S.userData.T = [4, 4, 4.5, 4]; const D = teeth(); S.add(D.root); D.U.visible = false;
      const side = D.lo.filter(t => t.c.x > 0).sort((x, y) => y.a - x.a), w = side[0], m2 = side[1];
      const gum = archWall(D.lo, false, { mat: gumMat({ m: { transparent: true, opacity: 0.55, depthWrite: false } }) }), bone = archWall(D.lo, false, { mat: boneMat({ transparent: true, opacity: 0.45, depthWrite: false }), drop: 0.1, dw: 0.05, part: 'bone' });
      D.L.add(bone, gum); const n = outward(w), ax = V3(n.z, 0, -n.x); const p0 = w.p.position.clone().add(n.clone().multiplyScalar(-0.04));
      const ring0 = ringM('#c1121f'), hood = sph(0.16, '#d9475b', { transparent: true, opacity: 0.8 }); hood.scale.set(1, 0.35, 0.8); tag(hood, 'hood');
      S.add(ring0, hood); D.root.rotation.y = -1.25; D.root.scale.setScalar(1.75); D.root.updateMatrixWorld(true);
      const wc = m2.p.getWorldPosition(V3()).lerp(w.p.getWorldPosition(V3()), 0.4); D.root.position.set(-wc.x, -wc.y - 0.1, -wc.z);
      return (tt, i, f) => { D.root.updateMatrixWorld(true); const rise = i === 0 ? ease(f) : 1, push = 0.5 + 0.5 * Math.sin(tt * 2.5), out = i === 3 ? seg(f, 0.2, 1) : 0;
        w.p.position.copy(p0); w.p.position.y += -0.55 + 0.29 * rise + 1.2 * out; w.p.quaternion.setFromAxisAngle(ax, (-0.8 - (i === 1 ? 0.06 * push : 0)) * (1 - out)); w.p.visible = out < 0.95;
        const a = w.p.getWorldPosition(V3()), b = m2.p.getWorldPosition(V3()), mid = a.lerp(b, 0.55); mid.y -= 0.05; const v = loop(tt, 1.25);
        ring0.visible = i === 1; ring0.position.copy(S.worldToLocal(mid)); ring0.lookAt(ring0.position.clone().add(V3(1, 0, 0.3))); ring0.scale.setScalar(0.05 + 0.18 * v); ring0.material.opacity = 1 - v;
        hood.visible = i === 2 || (i === 3 && f < 0.2); hood.position.copy(S.worldToLocal(D.L.localToWorld(V3(w.c.x, m2.b.max.y - 0.3 * (m2.b.max.y - m2.b.min.y), w.c.z)))); hood.scale.set(1 + 0.15 * push, 0.35 + 0.1 * push, 0.8);
        hood.material.color.set(i === 2 ? '#c8283f' : '#d9475b'); S.userData.badge = i === 0 ? '17–25' : ''; }; },
    // ---------------- fluorosis ----------------
    fluorosis(S) { S.userData.T = [3.5, 4.5, 5]; const D = teeth(); S.add(D.root); withGums(D); D.root.scale.setScalar(1.2); D.root.position.set(0, 0.05, -0.95); S.userData.cam = [0.5, 0.35, 5.3]; const F = { uF: { value: 0 } }; D.root.updateMatrixWorld(true);
      const wy = y => D.root.localToWorld(V3(0, y, 0)).y;
      D.T.forEach(t => { const h = t.b.max.y - t.b.min.y, neck = { uN: { value: wy(t.up ? t.b.min.y + 0.45 * h : t.b.max.y - 0.45 * h) }, uS: { value: t.up ? 1 : -1 } }; t.m.userData.part = 'stain';
        hook(t.m.material, Object.assign(neck, F), `{ float crown = smoothstep(0.0, 0.05, (uN - vW.y) * uS); vec3 q = vW * 9.0; float n = fbm(q);
          float line = smoothstep(0.55, 0.85, sin(vW.y * 120.0 + n * 6.0)) * smoothstep(0.35, 0.6, n);
          float fleck = smoothstep(0.5, 0.56, fbm(q * 2.3 + 7.0));
          float brown = smoothstep(0.6 - 0.06 * smoothstep(0.55, 1.0, uF), 0.63, fbm(q * 1.2 + 3.0)) * smoothstep(0.5, 0.9, uF);
          vec3 c = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(0.86, 0.82, 0.72), crown * smoothstep(0.0, 0.3, uF));
          c = mix(c, vec3(1.08, 1.08, 1.1), crown * smoothstep(0.0, 0.45, uF) * max(line, fleck));
          c = mix(c, vec3(0.42, 0.25, 0.11), crown * brown * 0.92); diffuseColor.rgb = c; }`, '', 'fluo'); });
      const dr = sph(0.12, '#8ecae6', { transparent: true, opacity: 0.85, roughness: 0.05 }); dr.scale.y = 1.3; dr.position.set(1.35, 0.85, 0.4); S.add(dr);
      return (tt, i, f) => { F.uF.value = i === 0 ? 0 : i === 1 ? 0.5 * ease(f) : 0.5 + 0.5 * ease(f); dr.visible = i === 0; dr.position.y = 0.85 + 0.05 * Math.sin(tt * 3);
        S.userData.badge = i === 0 ? 'F⁻ > ' + num('1.5') + ' mg/l' : F.uF.value < 0.5 ? '⚪' : '🟤'; }; },
    // ---------------- mouth cancer ----------------
    cancer(S) { S.userData.T = [3.5, 4, 5, 4.5]; const m = mouth(S), tg = m.tongue; if (!tg) return () => {}; const k = m.k, L = { uR: { value: 0 }, uC: { value: m.side } };
      hook(tg.material, L, `{ float d = distance(vL, uC); float n = fbm(vL * ${(9 / k).toFixed(3)}); float r = uR * (0.75 + 0.5 * n); float inP = (1.0 - smoothstep(r * 0.85, r, d)) * step(0.0001, uR);
        float wht = smoothstep(0.5, 0.56, fbm(vL * ${(22 / k).toFixed(3)} + 4.0)); vec3 red = vec3(0.62, 0.06, 0.1), wh = vec3(0.93, 0.92, 0.86);
        diffuseColor.rgb = mix(diffuseColor.rgb, mix(red, wh, wht), inP); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.75, 0.2, 0.25), (1.0 - smoothstep(r, r * 1.5, d)) * (1.0 - inP) * 0.6 * step(0.0001, uR)); }`,
        `{ float d = distance(position, uC); transformed += objectNormal * ${(0.02 * k).toFixed(5)} * (1.0 - smoothstep(uR * 0.6, uR * 1.1, d)) * step(0.0001, uR); }`, 'cancer');
      tg.userData.partAt = h => { const q = tg.worldToLocal(h.point.clone()); return L.uR.value > 0 && q.distanceTo(m.side) < L.uR.value * 1.3 ? 'patch' : 'tongue'; };
      const r0 = ringM('#ffb703'); S.add(r0); const smoke = [0, 1, 2, 3, 4].map(() => { const p = sph(0.12, '#9aa1a9', { transparent: true, roughness: 1, depthWrite: false }); tag(p, 'smoke'); S.add(p); return p; });
      return (tt, i, f) => { const g = i === 0 ? 0 : i === 1 ? 0.07 : i === 2 ? 0.07 + 0.06 * ease(f) : 0.13; L.uR.value = g ? k * (g + 0.005 * Math.sin(tt * 2)) : 0;
        smoke.forEach((p, j) => { const q = loop(tt * 0.6 + j / 5, 1); p.visible = i === 0; p.position.set(-0.4 + 0.2 * j + 0.15 * Math.sin(tt + j), 0.3 + 1.2 * q, 1.0 + 0.5 * q); p.scale.setScalar(0.6 + 1.5 * q); p.material.opacity = 0.5 * Math.sin(q * Math.PI); });
        const day = i === 1 ? 7 : i === 2 ? (f < 0.5 ? 14 : 21) : 21; S.userData.badge = i === 0 ? '🚬 🍷' : i === 3 ? '👩‍⚕️ > 14' : '📅 ' + day;
        const p = tg.localToWorld(m.side.clone()); r0.visible = i === 3; r0.position.copy(S.worldToLocal(p)); r0.lookAt(r0.position.clone().add(V3(1, 0.4, 1))); const v = loop(tt, 1.6); r0.scale.setScalar(0.12 + 0.3 * v); r0.material.opacity = 1 - v; }; },
    // ---------------- bad breath ----------------
    halitosis(S) { S.userData.T = [3.5, 4.5, 4.5, 4]; const m = mouth(S), tg = m.tongue; if (!tg) return () => {}; const C = { uB: { value: m.back }, uT: { value: m.tip }, uS: { value: -1 }, uA: { value: 0 } };
      hook(tg.material, C, `{ vec3 ax = uT - uB; float L2 = dot(ax, ax), s = dot(vL - uB, ax) / L2; float r = length(ax);
        float coat = (1.0 - smoothstep(0.35, 0.9, length(vL - uB - ax * clamp(s, -0.1, 0.6)) / r)) * smoothstep(0.38, 0.55, fbm(vL * ${(14 / m.k).toFixed(3)})) * step(uS, s);
        diffuseColor.rgb = mix(diffuseColor.rgb, mix(vec3(0.93, 0.9, 0.8), vec3(0.84, 0.78, 0.52), fbm(vL * ${(30 / m.k).toFixed(3)})), coat * 0.92 * uA); }`, '', 'hal');
      tg.userData.partAt = h => { const q = tg.worldToLocal(h.point.clone()), ax = m.tip.clone().sub(m.back), s = q.clone().sub(m.back).dot(ax) / ax.lengthSq(); return C.uA.value > 0.5 && s > C.uS.value && s < 0.6 ? 'coating' : 'tongue'; };
      const puffs = [0, 1, 2, 3, 4].map(() => { const p = sph(0.09, '#8fbf3f', { transparent: true, roughness: 1, depthWrite: false }); tag(p, 'gas'); S.add(p); return p; });
      const scr = new THREE.Group(), loopM = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.022, 8, 28, Math.PI), M('#2fb5a3', { roughness: 0.3 })), hd = cyl(0.03, 0.03, 0.9, M('#2fb5a3', { roughness: 0.3 }), 0, 12);
      loopM.rotation.x = Math.PI / 2; loopM.rotation.z = Math.PI; hd.rotation.x = Math.PI / 2; hd.position.z = 0.45; scr.add(loopM, hd); tag(scr, 'scraper'); S.add(scr);
      return (tt, i, f) => { C.uA.value = i === 0 ? ease(f) : 1; const sc = i === 2 ? ease(f) : 0; C.uS.value = i < 2 ? -1 : i === 2 ? -0.3 + 1.6 * sc : 2;
        scr.visible = i === 2; const zw = S.worldToLocal(tg.localToWorld(m.back.clone().lerp(m.tip, -0.2 + 1.4 * sc))); scr.position.set(zw.x, zw.y + 0.04, zw.z);
        puffs.forEach((p, j) => { const q = loop(tt * 0.36 + j / 5, 1); p.visible = i === 1 || (i === 2 && f < 0.6); p.position.set(-0.3 + 0.15 * j + 0.1 * Math.sin(tt + j), 0.1 + q * 1.3, 0.6 + 0.6 * q); p.scale.setScalar(0.6 + 1.4 * q); p.material.opacity = 0.5 * Math.sin(q * Math.PI); });
        S.userData.badge = i === 0 ? '👃' : i === 1 ? 'H₂S' : i === 2 ? '🧽' : '✨'; }; },
    // ---------------- whitening ----------------
    whiten(S) { S.userData.T = [3.5, 4.5, 7, 5]; const D = teeth(); S.add(D.root); const gm = withGums(D); D.root.scale.setScalar(1.45); D.root.position.set(0, 0.05, -0.95); D.hinge.rotation.x = 0.03; D.root.updateMatrixWorld(true);
      const Y = { uY: { value: 1 }, uG: { value: 0 } }, wy = y => D.root.localToWorld(V3(0, y, 0)).y;
      D.T.forEach(t => { const h = t.b.max.y - t.b.min.y, nk = { uN: { value: wy(t.up ? t.b.min.y + 0.4 * h : t.b.max.y - 0.4 * h) }, uS: { value: t.up ? 1 : -1 } };
        hook(t.m.material, Object.assign(nk, Y), `{ float crown = smoothstep(0.0, 0.05, (uN - vW.y) * uS); diffuseColor.rgb *= mix(vec3(1.0), vec3(0.9, 0.76, 0.48), crown * uY * (0.85 + 0.3 * fbm(vW * 6.0)));
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.55, 0.78, 1.0), crown * uG * 0.45); }`, '', 'white'); t.m.userData.partAt = () => (Y.uG.value > 0.5 ? 'peroxide' : 'stain'); });
      [gm.gU, gm.gL].forEach(g => { g.userData.partAt = () => (Y.uG.value > 0.3 ? 'barrier' : 'gum'); });
      const lamp = new THREE.Group(), head = cyl(0.16, 0.16, 0.5, M('#e9edf2', { roughness: 0.3 }), 0, 24), win = new THREE.Mesh(new THREE.CircleGeometry(0.14, 24), M('#4d7cff', { emissive: '#5b8cff', emissiveIntensity: 2 }));
      head.rotation.z = Math.PI / 2; win.position.x = -0.26; win.rotation.y = -Math.PI / 2; lamp.add(head, win); tag(lamp, 'lamp'); S.add(lamp);
      const glow = new THREE.Mesh(new THREE.ConeGeometry(0.9, 1.6, 32, 1, true), new THREE.MeshBasicMaterial({ color: '#5b8cff', transparent: true, opacity: 0.12, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
      glow.rotation.z = -Math.PI / 2; glow.position.x = -0.95; lamp.add(glow);
      const shades = ['A3,5', 'A3', 'A2', 'B2', 'B1'];
      return (tt, i, f) => { Y.uY.value = i < 2 ? 1 : i === 2 ? 1 - 0.85 * ease(f) : 0.15; Y.uG.value = i === 1 ? seg(f, 0.4, 0.8) : i === 2 ? 1 : i === 3 ? 1 - seg(f, 0, 0.3) : 0;
        const bar = i === 1 ? seg(f, 0, 0.35) : i === 2 ? 1 : i === 3 ? 1 - seg(f, 0, 0.3) : 0; [gm.gU, gm.gL].forEach(g => g.material.color.set('#d97782').lerp(new THREE.Color('#3fb5a0'), bar * 0.75));
        lamp.visible = i === 2 && f > 0.1; lamp.position.set(1.7, 0.45, 1.2); lamp.rotation.y = -0.5; glow.material.opacity = 0.1 + 0.04 * Math.sin(tt * 12);
        const sh = shades[Math.min(4, Math.floor((1 - (Y.uY.value - 0.15) / 0.85) * 4.999))], shown = LANG() === 'en' ? sh.replace(',', '.') : sh;
        const mins = Math.round(15 + 45 * ease(f)), round = Math.min(3, 1 + Math.floor(f * 3));
        S.userData.badge = i === 2 ? '⏱ ' + mins + ' min · ' + round + '/3 · 🎨 ' + shown : '🎨 ' + shown; }; },
    // ---------------- a bridge ----------------
    bridge(S) { S.userData.T = [3.5, 4.5, 4, 4.5]; const D = teeth(); S.add(D.root); D.U.visible = false; D.L.add(archWall(D.lo, false, { mat: gumMat() }));
      const side = D.lo.filter(t => t.c.x > 0).sort((x, y) => y.a - x.a), gap = side[2], abut = [side[1], side[3]]; gap.p.visible = false;
      const por = M('#f7f3ea', { roughness: 0.18, clearcoat: 1 });
      D.root.rotation.y = -1.15; D.root.scale.setScalar(1.15); D.root.updateMatrixWorld(true); S.userData.cam = [0.35, 2.9, 4.9];
      const gc = gap.p.getWorldPosition(V3()); D.root.position.set(-gc.x, -gc.y - 0.1, -gc.z); D.root.updateMatrixWorld(true);
      const cut = new THREE.Plane(V3(0, 1, 0), 0); por.clippingPlanes = [cut];
      const hold = [gap, ...abut].map(t => { const h = new THREE.Group(), m = t.m.clone(); m.material = por; m.userData.part = 'crownP'; m.scale.multiplyScalar(1.03); h.position.copy(t.p.position); h.add(m); D.L.add(h); return { h, y: h.position.y }; });
      const neckW = D.root.localToWorld(gap.nc.clone()).y; cut.constant = -(neckW - 0.02);
      const prep = abut.map(t => t.m.material.color.clone()); abut.forEach(t => { t.m.userData.partAt = () => 'stump'; });
      return (tt, i, f) => { const p = i === 0 ? 0 : i === 1 ? ease(f) : 1; abut.forEach((t, k) => { t.m.material.color.copy(prep[k]).lerp(new THREE.Color('#e5c98f'), p); t.p.scale.set(1 - 0.1 * p, 1 - 0.06 * p, 1 - 0.1 * p); });
        const d = i === 3 ? seg(f, 0.1, 0.8) : 0, lift = 0.9 * (1 - d); hold.forEach(o => { o.h.visible = i >= 2; o.h.position.y = o.y + lift; }); cut.constant = -(neckW - 0.02) - lift * 1.3;
        S.userData.badge = i === 0 ? '🦷 ⬜ 🦷' : i === 3 ? '🦷🦷🦷' : ''; }; },
  };
  // the caries box: stage k of the slider (healthy, white spot, enamel cavity, dentin, pulp, abscess), held, with a little life
  function carAt(S, k) { const T = one(S), U = T.U, G = T.G; U.uPlq.value = k === 0 ? 0.7 : 0.4; U.uSpot.value = k === 1 ? 1 : 0; U.uCar.value = [0, 0, 0.16, 0.36, 0.52, 0.55][k]; U.uCav.value = k >= 2 ? 1 : 0;
    U.uDead.value = k === 5 ? 1 : 0; U.uGrey.value = k === 5 ? 0.7 : 0;
    const ch = [-0.15, 0.12, 0.28].map((x, j) => { const b = bacteria(4); b.position.set(x, 0.53, FZ - 0.08 - 0.1 * j); T.tf.add(b); return b; });
    const pus = blob(0.09, '#efd36a'); tag(pus, 'pus'); pus.position.set(APEX[0].x, APEX[0].y - 0.04, FZ + 0.005); pus.visible = k === 5; T.tf.add(pus);
    if (k === 5) { G.uLc.value.set(APEX[0].x, APEX[0].y - 0.03, FZ); G.uLr.value = 0.22; G.uSwell.value = 0.4; }
    return tt => { U.uPulse.value = 0.5 + 0.5 * Math.sin(tt * 6); U.uPulp.value = k === 4 ? 1 : 0; T.veins.material.emissive.set('#ff3030'); T.veins.material.emissiveIntensity = k === 4 ? 0.5 * U.uPulse.value : 0;
      ch.forEach((b, j) => { b.visible = k <= 3; b.rotation.z = 0.2 * Math.sin(tt * 2 + j); }); pus.scale.setScalar(1 + 0.06 * Math.sin(tt * 3)); }; }
  // which model each scene needs: t = the cut tooth, d = the 32 teeth, m = the mouth
  const NEED = { malocc: 'd', ortho: 'd', brux: 'd', wisdom: 'd', fluorosis: 'd', perio: 'd', whiten: 'd', bridge: 'd', cancer: 'm', halitosis: 'm' };
  const need = id => NEED[id] || 't';
  const have = k => (k === 't' ? !!REAL : k === 'd' ? !!DENT : !!MOUTH);

  // ======================================================================================================================
  // The renderer and the views: one hidden WebGL canvas draws each visible card's scene and copies it into that card's canvas
  // ======================================================================================================================
  let r; try { r = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' }); } catch (e) { return null; }
  const PR = Math.min(devicePixelRatio || 1, 1.75); r.setPixelRatio(PR); r.outputColorSpace = THREE.SRGBColorSpace; r.localClippingEnabled = true; r.setClearColor(0x000000, 0);
  const scene = new THREE.Scene(); if (typeof RoomEnvironment !== 'undefined') { scene.environment = new THREE.PMREMGenerator(r).fromScene(new RoomEnvironment(), 0.04).texture; scene.environmentIntensity = 0.6; }
  scene.add(new THREE.HemisphereLight(0xffffff, 0xd8c4b0, 0.9)); const key = new THREE.DirectionalLight(0xfff4e8, 1.8); key.position.set(-2, 3, 4); scene.add(key);
  const fill2 = new THREE.DirectionalLight(0xffe6d6, 0.6); fill2.position.set(3, 1, 2); scene.add(fill2);
  if (!document.getElementById('dstage-css')) { const st = document.createElement('style'); st.id = 'dstage-css'; st.textContent = `
.dcv{position:absolute;inset:0;width:100%;height:100%;display:block;cursor:grab;touch-action:pan-y}.dcv:active{cursor:grabbing}
.dtip{position:absolute;z-index:4;max-width:250px;pointer-events:none;background:rgba(255,255,255,.97);color:#3b2418;border-radius:10px;padding:7px 10px;font-size:12px;line-height:1.4;box-shadow:0 4px 14px rgba(60,30,20,.2)}
.dtip b{display:block;font-size:13px;color:#8a3b22;margin-bottom:2px}.dwait{position:absolute;inset:0;display:grid;place-items:center;color:#8a6a58;font-weight:600;font-size:13px;pointer-events:none}
.dcap{margin:8px 0 0;background:#fff;border:1px solid #f0e2d6;border-radius:12px;padding:8px 10px;color:#3b2418}.dcap[hidden]{display:none}
.dcap .drow{display:flex;align-items:center;gap:6px;flex-wrap:wrap}.dcap button{border:1px solid #ecdcd0;background:#fdf7f2;border-radius:8px;min-width:32px;height:30px;cursor:pointer;font-weight:700;font-size:13px;color:#8a3b22}
.dcap button:hover{background:#f8e6da}.dcap .dno{font-weight:800;color:#c0563a;font-size:13px;margin-left:4px}.dcap .dbg{margin-left:auto;background:#fff3e8;border-radius:999px;padding:3px 10px;font-weight:700;font-size:12.5px;color:#8a3b22}
.dcap .dbg:empty{display:none}.dcap .dtx{margin:7px 0 0;font-size:14px;line-height:1.5}.dcap .dbar{display:flex;gap:4px;margin-bottom:8px}.dcap .dbar i{flex:1;height:4px;border-radius:3px;background:#f3e6dc;overflow:hidden;position:relative}
.dcap .dbar i b{position:absolute;inset:0;width:0;background:#e07a5f}.dpin{position:absolute;left:0;top:0;pointer-events:none;background:#fff;border:1.5px solid #e07a5f;border-radius:999px;padding:3px 10px 3px 8px;font:700 13px/1.25 system-ui,sans-serif;color:#5b2615;white-space:nowrap;box-shadow:0 2px 8px rgba(0,0,0,.12);transform:translate(10px,-50%)}.dpin::before{content:'';position:absolute;left:-12px;top:50%;width:8px;height:8px;margin-top:-4px;border-radius:50%;background:#e07a5f;box-shadow:0 0 0 2px #fff}.dpin[hidden]{display:none}.dwait[hidden],.dtip[hidden]{display:none}`;
    document.head.appendChild(st); }
  const VIEWS = []; let cur = '', RW = 1, RH = 1;
  const io = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(e => { const v = VIEWS.find(x => x.box === e.target); if (v) v.vis = e.isIntersecting; })) : null;
  const rc = new THREE.Raycaster(), ndc = new THREE.Vector2();
  function view(box) { let v = VIEWS.find(x => x.box === box); if (v) return v;
    const old = box.querySelector(':scope > canvas'); if (old) old.remove(); if (getComputedStyle(box).position === 'static') box.style.position = 'relative';
    const cv = document.createElement('canvas'); cv.className = 'dcv'; box.insertBefore(cv, box.firstChild);
    const cam = new THREE.PerspectiveCamera(32, 4 / 3, 0.05, 50), ctl = (safeCap(cv), new OrbitControls(cam, cv)); ctl.enableDamping = true; ctl.enablePan = false; ctl.minDistance = 1.4; ctl.maxDistance = 9;
    if (window.MQ360) MQ360(ctl);   // owner, 2026-12-24: the tooth turns freely, seen from every side; 2026-12-28: over the top too
    if (window.MQNAV) MQNAV.add(ctl);   // arrows move the view (app/web/nav3d.js)
    const tip = document.createElement('div'); tip.className = 'dtip'; tip.hidden = true; box.appendChild(tip);
    const wait = document.createElement('div'); wait.className = 'dwait'; wait.hidden = true; box.appendChild(wait);
    const pinBox = document.createElement('div'); pinBox.style.cssText = 'position:absolute;inset:0;pointer-events:none;overflow:hidden'; box.appendChild(pinBox);
    let cap = box.nextElementSibling; if (!cap || !cap.classList.contains('dcap')) { cap = document.createElement('div'); cap.className = 'dcap'; cap.hidden = true;
      cap.innerHTML = '<div class="dbar"></div><div class="drow"><button class="dpv" type="button">◀</button><button class="dpl" type="button">❚❚</button><button class="dnx" type="button">▶</button><span class="dno"></span><span class="dbg"></span></div><p class="dtx"></p>'; box.after(cap); }
    v = { box, cv, ctx: cv.getContext('2d'), cam, ctl, tip, wait, cap, pinBox, pins: [], id: '', root: null, upd: null, T: null, t: 0, play: true, held: 0, vis: !io, shown: -2, badge: null, down: null, steps: null };
    ctl.addEventListener('start', () => { v.held = 1; }); ctl.addEventListener('end', () => { v.held = performance.now(); });
    const go = d => { if (!v.T) return; const P = v.T.reduce((a, b) => a + b, 0), n = v.T.length, u = ((v.t % P) + P) % P; let i = 0, s = 0; while (i < n - 1 && u >= s + v.T[i]) { s += v.T[i]; i++; }
      const j = (i + d + n) % n; let s2 = 0; for (let k = 0; k < j; k++) s2 += v.T[k]; v.t = Math.floor(v.t / P) * P + s2 + 0.001; };
    cap.querySelector('.dpv').onclick = () => go(-1); cap.querySelector('.dnx').onclick = () => go(1);
    cap.querySelector('.dpl').onclick = e => { v.play = !v.play; e.currentTarget.textContent = v.play ? '❚❚' : '▶'; };
    // the name of the part under the pointer
    const pick = e => { if (!v.root) return; const b = cv.getBoundingClientRect(); ndc.set((e.clientX - b.left) / b.width * 2 - 1, -((e.clientY - b.top) / b.height) * 2 + 1);
      v.root.updateMatrixWorld(true); rc.setFromCamera(ndc, cam);
      const shown = o => { for (let x = o; x; x = x.parent) if (!x.visible) return false; return true; };
      const hs = rc.intersectObject(v.root, true).filter(h => shown(h.object) && !(h.object.material.wireframe) && (h.object.material.opacity == null || h.object.material.opacity > 0.12) && (!h.object.material.clippingPlanes || h.object.material.clippingPlanes.every(p => p.distanceToPoint(h.point) >= -1e-3)));
      let k = ''; for (const h of hs) { for (let o = h.object; o && !k; o = o.parent) k = o.userData.partAt ? o.userData.partAt(h) : (o.userData.part || ''); if (k) break; }
      const nm = k && opt.name ? opt.name(k) : null; if (!nm) { tip.hidden = true; return; }
      tip.textContent = ''; const bb = document.createElement('b'); bb.textContent = nm.t; tip.appendChild(bb); if (nm.d) tip.appendChild(document.createTextNode(nm.d)); tip.hidden = false;
      const bx = box.getBoundingClientRect(), x = e.clientX - bx.left, y = e.clientY - bx.top;
      tip.style.left = Math.max(4, Math.min(bx.width - tip.offsetWidth - 4, x + 14)) + 'px'; tip.style.top = (y - tip.offsetHeight - 12 < 4 ? y + 18 : y - tip.offsetHeight - 12) + 'px'; };
    let pend = null; cv.addEventListener('pointermove', e => { if (e.pointerType !== 'mouse' || e.buttons) return; if (!pend) requestAnimationFrame(() => { pick(pend); pend = null; }); pend = e; });
    cv.addEventListener('pointerleave', () => { tip.hidden = true; });
    cv.addEventListener('pointerdown', e => { v.down = [e.clientX, e.clientY]; if (e.pointerType === 'mouse') tip.hidden = true; });
    cv.addEventListener('pointerup', e => { if (v.down && Math.hypot(e.clientX - v.down[0], e.clientY - v.down[1]) < 6) { pick(e); clearTimeout(v.tt); v.tt = setTimeout(() => { tip.hidden = true; }, 4000); } v.down = null; });
    if (io) io.observe(box); VIEWS.push(v); return v; }
  function build(v, id) { if (v.root) v.root.traverse(o => { if (o.geometry && o.geometry.userData.own) o.geometry.dispose(); });
    v.pinBox.textContent = ''; v.pins = [];
    v.id = id; v.root = new THREE.Group(); v.upd = null; v.T = null; v.t = 0; v.shown = -2; v.badge = null; v.tip.hidden = true;
    const k = need(id); if (!have(k)) { v.wait.hidden = false; v.wait.textContent = opt.wait ? opt.wait() : '…'; v.cap.hidden = true; v.root = null; load(k); return; } v.wait.hidden = true;
    try { v.upd = SC[id] ? SC[id](v.root) : null; } catch (e) { console.warn('dental stage:', id, e); }
    v.T = v.root.userData.T || null; if (window.MQ360) MQ360.level(v.ctl); if (k === 't') { v.cam.position.set(0.8, 0.25, 4.5); v.ctl.target.set(0, -0.32, 0); } else { v.cam.position.set(1.2, 0.6, 4.7); v.ctl.target.set(0, -0.1, 0); } if (v.root.userData.cam) v.cam.position.fromArray(v.root.userData.cam); if (v.root.userData.tgt) v.ctl.target.fromArray(v.root.userData.tgt); v.ctl.update();
    v.pins = (v.root.userData.pins || []).map(([o, k]) => { const d = document.createElement('div'); d.className = 'dpin'; d.hidden = true; const nm = opt.name ? opt.name(k) : null; d.textContent = nm && nm.t || nm || k; v.pinBox.appendChild(d); return { o, d, s0: Math.abs(o.scale.x) || 1 }; });
    v.steps = v.T && opt.steps ? opt.steps(id) : null; v.cap.hidden = !v.T; v.box.style.background = v.root.userData.bg || '';
    const bar = v.cap.querySelector('.dbar'); bar.textContent = ''; (v.T || []).forEach(() => { const i = document.createElement('i'); i.appendChild(document.createElement('b')); bar.appendChild(i); }); }
  // the models load on first use; the views waiting for one are built again when it comes
  const asked = {};
  function load(k) { if (asked[k]) return; const f = k === 't' ? opt.load : k === 'd' ? opt.loadDent : opt.loadMouth; if (!f) return; asked[k] = 1;
    f().then(sc => { sc.updateMatrixWorld(true);
      if (k === 't') { const tb = new THREE.Box3(); sc.traverse(m => { if (m.isMesh && m.material.name === 'Tooth') tb.expandByObject(m); });
        const s = 2.2 / tb.getSize(V3()).y, c = tb.getCenter(V3()); sc.scale.setScalar(s); sc.position.copy(c).multiplyScalar(-s); REAL = new THREE.Group(); REAL.add(sc); REAL.updateMatrixWorld(true); FZ = 0.49 * RS + 0.004; }
      else { const b = new THREE.Box3().setFromObject(sc), s = b.getSize(V3()), c = b.getCenter(V3()), k2 = k === 'd' ? 3 / s.x : 2.6 / s.y; sc.scale.setScalar(k2); sc.position.copy(c).multiplyScalar(-k2); const g = new THREE.Group(); g.add(sc); g.updateMatrixWorld(true);
        if (k === 'd') { const ys = []; g.traverse(m => { if (m.isMesh && m.geometry.attributes.position.count >= 50) ys.push(new THREE.Box3().setFromObject(m).getCenter(V3()).y); }); ys.sort((a, b) => a - b);
          g.userData.ymid = (ys[(ys.length >> 1) - 1] + ys[ys.length >> 1]) / 2; g.userData.z0 = -1.1; DENT = g; } else MOUTH = g; }
      VIEWS.forEach(v => { if (v.id && need(v.id) === k) build(v, v.id); }); })
      .catch(e => { console.warn('dental stage: model', k, e); VIEWS.forEach(v => { if (v.id && need(v.id) === k) v.wait.textContent = '⚠'; }); }); }
  function mountIn(box, id) { const v = view(box); cur = id; if (v.id !== id || !v.root) build(v, id); return v; }
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches; let last = performance.now();
  // a still of a scene for the closed cards' thumbnails (owner: one mouth and teeth design everywhere, no pink cartoon jaw):
  // the scene is built once off screen, stopped at 60% of its story, drawn and copied into a picture; one per frame
  const SNAPQ = [], SNAPC = {};
  function snap(id, w = 128, h = 96) { if (!SC[id]) return Promise.resolve(null); if (SNAPC[id]) return SNAPC[id];
    return (SNAPC[id] = new Promise(res => { SNAPQ.push({ id, w, h, res }); load(need(id)); })); }
  function snapOne() { const j = SNAPQ.findIndex(q => have(need(q.id))); if (j < 0) return; const { id, w, h, res } = SNAPQ.splice(j, 1)[0];
    try { const root = new THREE.Group(), upd = SC[id](root), T = root.userData.T, cam = new THREE.PerspectiveCamera(32, w / h, 0.05, 50), tgt = V3();
      if (need(id) === 't') { cam.position.set(0.8, 0.25, 4.5); tgt.set(0, -0.32, 0); } else { cam.position.set(1.2, 0.6, 4.7); tgt.set(0, -0.1, 0); }
      if (root.userData.cam) cam.position.fromArray(root.userData.cam); if (root.userData.tgt) tgt.fromArray(root.userData.tgt); cam.position.sub(tgt).multiplyScalar(0.62).add(tgt); cam.lookAt(tgt);   // closer than the card's view: the thumbnail is small
      if (upd && T) { const P = T.reduce((a, b) => a + b, 0), u = 0.6 * P; let i = 0, s0 = 0; while (i < T.length - 1 && u >= s0 + T[i]) { s0 += T[i]; i++; } upd(u, i, Math.min(1, (u - s0) / T[i])); } else if (upd) upd(1.5, 0, 0.5);
      root.updateMatrixWorld(true); const pw = Math.round(w * PR), ph = Math.round(h * PR);
      if (w > RW || h > RH) { RW = Math.max(RW, w); RH = Math.max(RH, h); r.setSize(RW, RH, false); }
      r.setViewport(0, 0, w, h); scene.add(root); r.render(scene, cam); scene.remove(root);
      const c = document.createElement('canvas'); c.width = pw; c.height = ph; const H = r.domElement.height, g2 = c.getContext('2d'); g2.fillStyle = '#fbf1ea'; g2.fillRect(0, 0, pw, ph); g2.drawImage(r.domElement, 0, H - ph, pw, ph, 0, 0, pw, ph);
      root.traverse(o => { if (o.geometry && o.geometry.userData.own) o.geometry.dispose(); }); res(c.toDataURL('image/jpeg', 0.86));
    } catch (e) { console.warn('dental snap:', id, e); res(null); } }
  function frame(now) { requestAnimationFrame(frame); const dt = Math.min(0.05, (now - last) / 1000); last = now;
    if (SNAPQ.length) snapOne();
    for (let k = VIEWS.length - 1; k >= 0; k--) if (!VIEWS[k].box.isConnected) { if (io) io.unobserve(VIEWS[k].box); VIEWS.splice(k, 1); }   // cards drawn again (a new language)
    const on = VIEWS.filter(v => v.vis && v.root && v.box.isConnected && v.box.getClientRects().length); if (!on.length) return;
    on.forEach(v => { const w = v.cv.clientWidth, h = v.cv.clientHeight; if (!w || !h) return;
      if (v.play && !calm) v.t += dt; let i = 0, f = 0;
      if (v.T) { const P = v.T.reduce((a, b) => a + b, 0), u = ((v.t % P) + P) % P; let s = 0; while (i < v.T.length - 1 && u >= s + v.T[i]) { s += v.T[i]; i++; } f = Math.min(1, (u - s) / v.T[i]);
        if (calm) f = 0.85;
        if (i !== v.shown) { v.shown = i; v.cap.querySelector('.dno').textContent = (i + 1) + ' / ' + v.T.length; v.cap.querySelector('.dtx').textContent = v.steps && v.steps[i] ? v.steps[i] : ''; if (opt.onStep) opt.onStep(v.id, i, v.box); }
        v.cap.querySelectorAll('.dbar i b').forEach((b, k) => { b.style.width = (k < i ? 100 : k === i ? f * 100 : 0).toFixed(1) + '%'; }); }
      if (v.upd) { try { v.upd(v.t, i, f); } catch (e) { console.warn('dental stage:', v.id, e); v.upd = null; } }
      const bd = v.root.userData.badge || ''; if (bd !== v.badge) { v.badge = bd; v.cap.querySelector('.dbg').textContent = bd; }
      if (!v.held || (v.held > 1 && now - v.held > 4000)) { v.held = 0; v.root.rotation.y = 0.3 * Math.sin(v.t * 0.35); }
      v.ctl.update();
      const cw = Math.round(w * PR), ch = Math.round(h * PR); if (v.cv.width !== cw || v.cv.height !== ch) { v.cv.width = cw; v.cv.height = ch; v.cam.aspect = w / h; v.cam.updateProjectionMatrix(); }
      if (w > RW || h > RH) { RW = Math.max(RW, w); RH = Math.max(RH, h); r.setSize(RW, RH, false); }
      if (window.MQSTILL && !MQSTILL.need(v, v.root, v.cam)) return;   // this card's view did not change: its picture stays (app/web/still.js)
      r.setViewport(0, 0, w, h); scene.add(v.root); r.render(scene, v.cam); scene.remove(v.root);
      v.pins.forEach(({ o, d, s0 }) => { let on = true; for (let x = o; x; x = x.parent) if (!x.visible) { on = false; break; } if (on && Math.abs(o.scale.x) < 0.2 * s0) on = false;
        if (on) { const q = o.getWorldPosition(V3()).project(v.cam); on = q.z < 1 && Math.abs(q.x) < 1.05 && Math.abs(q.y) < 1.05; if (on) { d.style.left = ((q.x + 1) / 2 * w).toFixed(0) + 'px'; d.style.top = ((1 - q.y) / 2 * h).toFixed(0) + 'px'; } }
        d.hidden = !on; });
      const H = r.domElement.height; v.ctx.clearRect(0, 0, cw, ch); v.ctx.drawImage(r.domElement, 0, H - ch, cw, ch, 0, 0, cw, ch); }); }
  requestAnimationFrame(frame);
  load('t');   // the cut tooth is in most scenes: load it at once
  return { mountIn, snap, resize: () => {}, set: id => { const v = VIEWS[VIEWS.length - 1]; if (v) build(v, id); }, ids: Object.keys(SC), get cur() { return cur; }, views: VIEWS, canvas: r.domElement,
    relabel: () => VIEWS.forEach(v => { (v.root && v.root.userData.pins || []).forEach(([o, k], j) => { if (v.pins[j] && opt.name) { const nm = opt.name(k); v.pins[j].d.textContent = nm && nm.t || nm || k; } }); v.shown = -2; v.badge = null; if (v.T && opt.steps) v.steps = opt.steps(v.id); }) };
}
