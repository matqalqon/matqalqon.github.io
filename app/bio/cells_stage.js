// The 3D cells of the "Cell architecture" section (app/bio/cells.html; text in content/bio/cells.py). Real models (Sketchfab,
// CC BY 4.0) split into named structures by tools/bio/cells_prep.py, shipped as app/bio/models/detail/c_<cell>.js. The owner's
// video, then the owner's photos of teaching models (2026-12-24): glossy plastic or polished clay, deep contact shadows (ambient occlusion), a fine texture on every surface (fibrous
// chromatin, bumpy membranes), the cell filling the stage, a few labels with long leader lines, white bubbles floating behind.
// window.MQCELLS(THREE, {OrbitControls, RoomEnvironment, GLTFLoader, MeshoptDecoder, EffectComposer, RenderPass, GTAOPass, OutputPass})
//   -> mount(el, {lab, keys, onPick, onThumbs, onReady, onZoom, base}) -> {show, pick, reset, zoom, snap, resize, relabel, cur, ready, parts, canvas}
window.MQCELLS = function (THREE, X) {
  const V3 = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
  // per cell: camera direction, how much of the stage it fills, labels always shown, surface texture per structure [amp, freq]
  // look: 'plastic' (a glossy printed or moulded teaching model: the plant tray, the neuron on its board, the bead DNA) or 'gloss'
  // (a polished cut-open cell); the owner's photos of 2026-12-24
  const VIEW = {
    plant: { dir: [0.22, 1.05, 0.78], fit: 0.9, look: 'plastic', feat: ['wall', 'nuc', 'vac', 'chl'], tex: { def: [0.12, 5] } },
    animal: { dir: [0.66, 0.64, -0.38], fit: 0.86, look: 'gloss', feat: ['nuc', 'rer', 'mito', 'golgi'], tex: { memb: [0.35, 2.6], nuc: [0.3, 5], def: [0.18, 5] } },
    human: { dir: [0.09, 0.87, 0.49], fit: 0.84, look: 'gloss', feat: ['nuc', 'rer', 'mito', 'golgi'], tex: { memb: [0.3, 3], def: [0.15, 5] } },
    wbc: { dir: [0.62, 0.38, 0.82], fit: 0.9, look: 'gloss', cut: true, feat: ['memb', 'lobes', 'gran'], tex: { memb: [0.7, 3.4], lobes: [1.0, 9], def: [0.3, 6] } },
    neuron: { dir: [0.18, 0.1, 1], fit: 0.95, look: 'plastic', pulse: true, open: ['soma', 'nuc', -0.05], feat: ['dend', 'nuc', 'myel', 'term'], tex: { soma: [0.25, 3.5], def: [0.12, 5] } },
    dna: { dir: [0.0, 0.12, 1], fit: 0.95, look: 'shiny', up: true, feat: ['back', 'at', 'gc', 'turn'], tex: { def: [0, 1] } },
    cancer: { dir: [0.62, 0.42, 0.82], fit: 0.9, look: 'gloss', cut: true, feat: ['memb', 'nuc', 'nucl', 'mito'], tex: { memb: [0.9, 2.4], nuc: [0.4, 5], def: [0.2, 6] } },
  };
  const LOOK = { shiny: { roughness: 0.16, clearcoat: 1, clearcoatRoughness: 0.06, sheen: 0, sheenRoughness: 0.4 },   // the glossy bead DNA of the photo
    plastic: { roughness: 0.34, clearcoat: 0.7, clearcoatRoughness: 0.22, sheen: 0.25, sheenRoughness: 0.4 },
    gloss: { roughness: 0.44, clearcoat: 0.45, clearcoatRoughness: 0.3, sheen: 0.6, sheenRoughness: 0.45 } };
  // a quarter of the white blood cell's membrane is cut away, the side that faces the camera (world space)
  const CUT = [new THREE.Plane(V3(-1, 0, 0), 0), new THREE.Plane(V3(0, 0, -1), 0)];
  // the clay surface: a fine 3D noise bends the normals (object space, so it stays put when the cell turns)
  const NOISE = `uniform float uAmp, uFreq; uniform mat3 normalMatrix; varying vec3 vObjP;
float h3(vec3 p){ p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float vn(vec3 x){ vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(h3(i), h3(i + vec3(1,0,0)), f.x), mix(h3(i + vec3(0,1,0)), h3(i + vec3(1,1,0)), f.x), f.y),
             mix(mix(h3(i + vec3(0,0,1)), h3(i + vec3(1,0,1)), f.x), mix(h3(i + vec3(0,1,1)), h3(i + vec3(1,1,1)), f.x), f.y), f.z); }
float fbm(vec3 p){ return 0.55 * vn(p) + 0.3 * vn(p * 2.03 + 7.1) + 0.15 * vn(p * 4.1 + 3.3); }`;
  function clay(m, amp, freq) {
    m.onBeforeCompile = sh => { sh.uniforms.uAmp = { value: amp }; sh.uniforms.uFreq = { value: freq };
      sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vObjP;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvObjP = position;');
      sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\n' + NOISE).replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
  { vec3 p = vObjP * uFreq; float e = 0.05, n0 = fbm(p); vec3 g = vec3(fbm(p + vec3(e,0,0)), fbm(p + vec3(0,e,0)), fbm(p + vec3(0,0,e))) - n0;
    normal = normalize(normal - uAmp * (normalMatrix * g) / e * 0.18); }`); };
    m.customProgramCacheKey = () => 'clay' + amp + '_' + freq; return m; }

  return function mount(el, opt = {}) {
    let r; try { r = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true }); } catch (e) { return null; }
    const small = Math.min(innerWidth, innerHeight) < 600;
    r.setPixelRatio(Math.min(devicePixelRatio || 1, small ? 1.5 : 2)); r.outputColorSpace = THREE.SRGBColorSpace; r.toneMapping = THREE.NeutralToneMapping; r.toneMappingExposure = 1.05;
    r.localClippingEnabled = true; r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFSoftShadowMap;
    const scene = new THREE.Scene();
    // the page's light pink-cream, drawn in the scene (the composer has no alpha)
    { const c = document.createElement('canvas'); c.width = c.height = 512; const g = c.getContext('2d'), gr = g.createRadialGradient(256, 230, 20, 256, 256, 380);
      gr.addColorStop(0, '#fffaf8'); gr.addColorStop(0.55, '#fbeff0'); gr.addColorStop(1, '#f3e3e8'); g.fillStyle = gr; g.fillRect(0, 0, 512, 512);
      const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; scene.background = t; }
    scene.environment = new THREE.PMREMGenerator(r).fromScene(new X.RoomEnvironment(), 0.04).texture; scene.environmentIntensity = 0.7;
    scene.add(new THREE.HemisphereLight(0xfff8f4, 0xe9d4dc, 0.85));
    const key = new THREE.DirectionalLight(0xffffff, 1.7); key.castShadow = true; key.shadow.mapSize.set(small ? 1024 : 2048, small ? 1024 : 2048); key.shadow.bias = -0.0004; key.shadow.normalBias = 0.02; scene.add(key, key.target);
    const rim = new THREE.DirectionalLight(0xffe2ee, 0.7); scene.add(rim);
    const floor = new THREE.Mesh(new THREE.CircleGeometry(30, 64), new THREE.ShadowMaterial({ opacity: 0.14 })); floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; scene.add(floor);
    // white bubbles floating behind the cell
    const bubbles = new THREE.Group(); scene.add(bubbles);
    { const bm = new THREE.MeshPhysicalMaterial({ color: '#ffffff', roughness: 0.15, sheen: 1, sheenColor: new THREE.Color('#ffe9ef'), transparent: true, opacity: 0.85 });
      for (let i = 0; i < 18; i++) { const s = new THREE.Mesh(new THREE.SphereGeometry(1, 20, 14), bm); s.userData.p = [Math.sin(i * 2.4) * 7, Math.cos(i * 1.7) * 3.6, -4 - (i % 5) * 1.6, i]; bubbles.add(s); } }
    const cam = new THREE.PerspectiveCamera(30, 1, 0.05, 120), ctl = new X.OrbitControls(cam, r.domElement);
    ctl.enableDamping = true; ctl.enablePan = false; ctl.rotateSpeed = 0.7; if (window.MQ360) MQ360(ctl);   // every side, over the top too
    if (window.MQNAV) MQNAV.add(ctl);   // arrows move the view (app/web/nav3d.js)
    el.appendChild(r.domElement); r.domElement.className = 'c3';
    // ambient occlusion: the deep soft shadows between organelles that make the video's cells look solid
    let comp = null, ao = null;
    if (X.EffectComposer) { try { comp = new X.EffectComposer(r); comp.addPass(new X.RenderPass(scene, cam)); ao = new X.GTAOPass(scene, cam, 2, 2); ao.blendIntensity = 1; ao.normalMaterial.side = THREE.DoubleSide; comp.addPass(ao); comp.addPass(new X.OutputPass()); } catch (e) { comp = null; } }
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); svg.setAttribute('class', 'lead'); el.appendChild(svg);
    const box = document.createElement('div'); box.className = 'labs'; el.appendChild(box);
    const spin = document.createElement('div'); spin.className = 'spin'; el.appendChild(spin);
    const cache = {}; let C = null, cur = '', ready = '', sel = '', hov = '', t0 = performance.now(), d0 = 6, dirV = V3(0, 0, 1), tween = null;

    // ---- loading: the model's script, then GLTF (meshopt) ----
    function load(id) { const k = 'c_' + id;
      return new Promise((ok, no) => { if (window.MQDETAIL && window.MQDETAIL[k]) return ok(); const s = document.createElement('script'); s.src = (opt.base || 'bio/detail/') + k + '.js'; s.onload = ok; s.onerror = no; document.head.appendChild(s); })
        .then(async () => { await X.MeshoptDecoder.ready; const bin = Uint8Array.from(atob(window.MQDETAIL[k]), c => c.charCodeAt(0)); return (await new X.GLTFLoader().setMeshoptDecoder(X.MeshoptDecoder).parseAsync(bin.buffer, '')).scene; }); }
    function build(id, gl) {
      const V = VIEW[id], root = new THREE.Group(), parts = new Map(), all = [];
      if (V.up) gl.rotation.z = Math.PI / 2;   // the DNA stands up (its axis is x in the model)
      root.add(gl); gl.updateMatrixWorld(true);
      gl.traverse(o => { if (!o.isMesh) return; const name = o.material.name || o.name, k = /^rest/.test(name) ? '' : name.split('~')[0], tx = V.tex[name] || V.tex[k] || V.tex.def, base = o.material.color.clone();
        const m = clay(new THREE.MeshPhysicalMaterial({ color: base, metalness: 0, ...LOOK[V.look || 'gloss'], ...(LOOK.plain ? { clearcoat: 0, sheen: 0 } : {}), sheenColor: base.clone().lerp(new THREE.Color('#ffffff'), 0.7), side: THREE.DoubleSide }), tx[0], tx[1]);
        if (/~in$/.test(name)) { m.polygonOffset = true; m.polygonOffsetFactor = -2; m.polygonOffsetUnits = -4; }   // cut faces drawn over the shell they cap
        if (V.cut && k === 'memb') { m.clippingPlanes = CUT; m.clipIntersection = true; m.clipShadows = true; }
        o.material = m; o.castShadow = o.receiveShadow = true; o.userData.base = base; o.userData.k = k; all.push(o);
        if (k) { if (!parts.has(k)) parts.set(k, []); parts.get(k).push(o); } });
      const b = new THREE.Box3().setFromObject(gl), c = b.getCenter(V3()); gl.position.sub(c); gl.updateMatrixWorld(true);
      const R = b.getSize(V3()).length() / 2;
      // owner 2026-12-24: the neuron was "torn in the middle like ripped jeans": the model's cell body is cut open with a ragged edge.
      // Its shell is cut here by one clean plane through the nucleus, facing the viewer (kept in the model's frame as it turns)
      let open = null; if (V.open && parts.has(V.open[0]) && parts.has(V.open[1])) { const d = V3(...V.dir).normalize(), bb = new THREE.Box3(); parts.get(V.open[1]).forEach(o => bb.expandByObject(o));
        const local = new THREE.Plane(d.clone().negate(), d.dot(bb.getCenter(V3())) + V.open[2] * R), wp = local.clone();
        const sb = new THREE.Box3(); parts.get(V.open[0]).forEach(o => sb.expandByObject(o)); const sc = sb.getCenter(V3()), sz = sb.getSize(V3()), src = parts.get(V.open[0])[0].material;
        // the model's shell has no back half: a smooth dome of the same size and material stands behind the organelles, cut by the plane
        const dome = new THREE.Mesh(new THREE.SphereGeometry(0.5, 96, 64), src.clone()); dome.material.clippingPlanes = [wp]; dome.material.clipShadows = true;
        dome.material.color.set('#efd9a8'); dome.material.sheenColor && dome.material.sheenColor.set('#fff3d6'); dome.scale.set(sz.x * 1.02, sz.y * 1.02, sz.z * 1.02); dome.position.copy(gl.worldToLocal(sc.clone())); dome.castShadow = dome.receiveShadow = true; dome.userData.base = dome.material.color.clone(); dome.userData.k = V.open[0]; gl.add(dome);
        parts.get(V.open[0]).forEach(o => { o.visible = false; }); parts.set(V.open[0], [dome]); all.push(dome); open = { local, wp }; }
      // where each label's leader line ends: the point of the structure that lies furthest out from the cell's centre
      // (a structure centred on the cell, a shell or the DNA's rungs, gets its point nearest the upper left of the middle, each
      // next one a little lower)
      const anchors = {}, v = V3(), pc = V3(); let nc = 0;
      parts.forEach((ms, k) => { const pts = []; ms.forEach(o => { const p = o.geometry.attributes.position, st = Math.max(1, Math.floor(p.count / 3000)); for (let i = 0; i < p.count; i += st) pts.push(v.fromBufferAttribute(p, i).applyMatrix4(o.matrixWorld).clone()); });
        pc.set(0, 0, 0); pts.forEach(p => pc.add(p)); pc.divideScalar(pts.length || 1);
        let best = pts[0], bd = -1e9;
        if (pc.length() < 0.22 * R) { const aim = V3(-0.55, 0.75 - 0.45 * nc++, 0.35).normalize().multiplyScalar(0.3 * R); pts.forEach(p => { const s = -p.distanceTo(aim); if (s > bd) { bd = s; best = p; } }); }
        else { const dir = pc.clone().normalize(), aim = pc.clone().add(dir.clone().multiplyScalar(R)); pts.forEach(p => { const s = p.clone().sub(pc).dot(dir) - 0.35 * p.distanceTo(aim); if (s > bd) { bd = s; best = p; } }); }
        anchors[k] = best ? best.clone() : pc.clone(); });
      let pulse = null;
      if (V.pulse && parts.has('soma') && parts.has('term')) { const box3 = k => { const bb = new THREE.Box3(); parts.get(k).forEach(o => bb.expandByObject(o)); return bb; };
        const a = box3('soma').getCenter(V3()), z = box3('term').getCenter(V3()); let s = a;
        if (parts.has('myel')) { const bb = box3('myel'), p1 = V3(bb.min.x, bb.max.y, bb.min.z), p2 = V3(bb.max.x, bb.min.y, bb.max.z); s = p1.distanceTo(a) < p2.distanceTo(a) ? p1 : p2; }
        const g = new THREE.Group(), core = new THREE.Mesh(new THREE.SphereGeometry(R * 0.018, 16, 12), new THREE.MeshBasicMaterial({ color: '#ffe066' })), halo = new THREE.Mesh(new THREE.SphereGeometry(R * 0.045, 16, 12), new THREE.MeshBasicMaterial({ color: '#ffb347', transparent: true, opacity: 0.35, depthWrite: false }));
        g.add(core, halo); root.add(g); pulse = { g, a: s, z, halo }; }
      return { id, root, parts, all, anchors, R, pulse, open };
    }
    function show(id) { cur = id; ready = ''; sel = ''; hov = ''; spin.style.display = 'block';
      (cache[id] ? Promise.resolve(cache[id]) : load(id).then(gl => (cache[id] = build(id, gl)))).then(c => { if (cur !== id) return; place(c, true); }).catch(e => { spin.style.display = 'none'; console.error(e); }); }
    function frameCam(c) { const V = VIEW[c.id], vfov = cam.fov * Math.PI / 360, hfov = Math.atan(Math.tan(vfov) * cam.aspect);
      d0 = c.R * V.fit / Math.sin(Math.min(vfov, hfov)); ctl.minDistance = d0 * 0.42; ctl.maxDistance = d0 * 1.12; cam.near = d0 / 60; cam.far = d0 * 20; cam.updateProjectionMatrix(); }
    function place(c, fresh) { if (C) scene.remove(C.root); C = c; scene.add(c.root); spin.style.display = 'none';
      const V = VIEW[c.id]; dirV = V3(...V.dir).normalize(); c.root.rotation.set(0, 0, 0); c.root.updateMatrixWorld(true);
      const s = new THREE.Box3().setFromObject(c.root).getSize(V3());
      frameCam(c); if (window.MQ360) MQ360.level(ctl); cam.position.copy(dirV).multiplyScalar(d0); ctl.target.set(0, 0, 0); ctl.update();
      floor.position.y = -s.y / 2 - c.R * 0.04; key.position.set(-c.R * 1.6, c.R * 3, c.R * 2.2); rim.position.set(c.R * 2.5, c.R * 0.6, -c.R * 2.5);
      const sc = key.shadow.camera; sc.left = sc.bottom = -c.R * 1.6; sc.right = sc.top = c.R * 1.6; sc.near = 0.1; sc.far = c.R * 10; sc.updateProjectionMatrix(); key.shadow.normalBias = c.R * 0.012; key.shadow.bias = -0.0008;
      bubbles.children.forEach(m => m.scale.setScalar(c.R * (0.03 + (m.userData.p[3] % 4) * 0.018)));
      if (ao) ao.updateGtaoMaterial({ radius: c.R * 0.09, distanceExponent: 1.4, thickness: c.R * 0.06, scale: 1.25, samples: small ? 8 : 16 });
      const keys = (opt.keys ? opt.keys(c.id) : [...c.parts.keys()]).filter(k => c.parts.has(k));
      box.innerHTML = keys.map(k => `<button class="lb${V.feat.includes(k) ? '' : ' off'}" data-k="${k}"><i></i><span></span></button>`).join('');
      relabel(); paint(); t0 = performance.now(); ready = c.id;
      if (fresh && opt.onThumbs) opt.onThumbs(c.id, thumbs(keys)); if (opt.onReady) opt.onReady(c.id); if (opt.onZoom) opt.onZoom(zoomOf()); }
    // highlighting: the chosen structure glows in its own colour, everything else turns pale
    const pale = new THREE.Color('#f7f1f6'), black = new THREE.Color(0);
    function paint() { if (!C) return; C.all.forEach(o => { const on = sel && o.userData.k === sel; o.material.color.copy(o.userData.base); if (sel && !on) o.material.color.lerp(pale, 0.62);
        o.material.emissive.copy(on ? o.userData.base : black); o.material.emissiveIntensity = on ? 0.3 : 0; });
      box.querySelectorAll('.lb').forEach(b => b.classList.toggle('on', b.dataset.k === sel)); }
    function pick(k) { sel = sel === k ? '' : k; paint(); }
    function relabel() { box.querySelectorAll('.lb').forEach(b => b.querySelector('span').textContent = opt.lab ? opt.lab(cur, b.dataset.k) : b.dataset.k); }
    box.addEventListener('click', e => { const b = e.target.closest('.lb'); if (!b) return; pick(b.dataset.k); if (opt.onPick) opt.onPick(sel); });
    // tap a structure on the model itself (a drag turns the cell instead); a mouse hover shows its label
    const ray = new THREE.Raycaster(), ndc = new THREE.Vector2(); let down = null;
    const hit = e => { if (!C || !ready) return ''; const rc = r.domElement.getBoundingClientRect(); ndc.set((e.clientX - rc.left) / rc.width * 2 - 1, -(e.clientY - rc.top) / rc.height * 2 + 1); ray.setFromCamera(ndc, cam);
      const hs = ray.intersectObjects(C.all, false).filter(h => !(VIEW[C.id].cut && h.object.userData.k === 'memb' && h.point.x > 0 && h.point.z > 0)); const h = hs.find(q => q.object.userData.k); return h ? h.object.userData.k : ''; };
    r.domElement.addEventListener('pointerdown', e => { down = [e.clientX, e.clientY]; });
    r.domElement.addEventListener('pointerup', e => { if (!down || Math.hypot(e.clientX - down[0], e.clientY - down[1]) > 6) return; const k = hit(e); if (k) { pick(k); if (opt.onPick) opt.onPick(sel); } });
    r.domElement.addEventListener('pointermove', e => { if (e.buttons || e.pointerType !== 'mouse') return; const k = hit(e); if (k !== hov) { hov = k; r.domElement.style.cursor = k ? 'pointer' : ''; } });
    // the zoom slider and the recentre button (the distance is bounded: the cell never gets lost)
    const zoomOf = () => 1 - (cam.position.length() - ctl.minDistance) / (ctl.maxDistance - ctl.minDistance);
    function zoom(u) { u = Math.max(0, Math.min(1, u)); cam.position.setLength(ctl.maxDistance - u * (ctl.maxDistance - ctl.minDistance)); ctl.update(); if (opt.onZoom) opt.onZoom(zoomOf()); }
    function reset() { tween = { a: cam.position.clone(), b: dirV.clone().multiplyScalar(d0), t: performance.now() }; }
    ctl.addEventListener('change', () => { if (opt.onZoom) opt.onZoom(zoomOf()); });
    // small pictures: each structure alone (the card's list), and the whole cell (the list of cells)
    function shot(size, objs, dir) { const tc = new THREE.PerspectiveCamera(30, 1, 0.01, 200), sz = new THREE.Vector2(); r.getSize(sz); r.setSize(size, size, false); floor.visible = bubbles.visible = false; const bg = scene.background; scene.background = null; r.setClearColor(0, 0);
      const vis = C.all.map(o => [o, o.visible]); C.all.forEach(o => o.visible = objs.includes(o)); if (C.pulse) C.pulse.g.visible = false; C.root.updateMatrixWorld(true);
      const b = new THREE.Box3(); objs.forEach(o => b.expandByObject(o)); const c = b.getCenter(V3()), rad = Math.max(1e-3, b.getSize(V3()).length() / 2);
      tc.position.copy(c).add(dir.clone().multiplyScalar(rad / Math.tan(15 * Math.PI / 180) * 0.95)); tc.near = rad * 0.05; tc.far = rad * 12; tc.lookAt(c); tc.updateProjectionMatrix();
      let url = ''; try { r.render(scene, tc); url = r.domElement.toDataURL('image/webp', 0.85); } catch (e) {}
      vis.forEach(([o, v]) => o.visible = v); floor.visible = bubbles.visible = true; scene.background = bg; r.setSize(sz.x, sz.y, false); return url; }
    function thumbs(keys) { const out = {}; keys.forEach(k => { out[k] = shot(112, C.parts.get(k), dirV); }); return out; }
    const snap = (size = 192) => (C ? shot(size, C.all, dirV) : '');
    function resize() { const w = el.clientWidth || 1, h = el.clientHeight || 1; r.setSize(w, h, false); r.domElement.style.width = w + 'px'; r.domElement.style.height = h + 'px'; cam.aspect = w / h; cam.updateProjectionMatrix();
      if (comp) { comp.setPixelRatio(r.getPixelRatio()); comp.setSize(w, h); } svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
      if (C) { const p = cam.position.length() / d0; frameCam(C); cam.position.setLength(d0 * p); ctl.update(); } }
    new ResizeObserver(() => resize()).observe(el); resize();
    // leader lines: the shown labels sit in a column on the side of their structure, above it, spread so none overlap
    const pv = V3();
    function lead() { const w = el.clientWidth, h = el.clientHeight, L = [], R = [], narrow = w < 560;
      box.querySelectorAll('.lb').forEach(e => { const k = e.dataset.k, show = !e.classList.contains('off') || k === sel || k === hov; e.style.visibility = show ? 'visible' : 'hidden'; if (!show || !C.anchors[k]) return;
        pv.copy(C.anchors[k]).applyMatrix4(C.root.matrixWorld).project(cam); const x = (pv.x * 0.5 + 0.5) * w, y = (-pv.y * 0.5 + 0.5) * h; (x < w / 2 ? L : R).push({ x, y, e }); });
      let path = '', dots = '';
      [[L, 0], [R, 1]].forEach(([arr, side]) => { arr.sort((a, b) => a.y - b.y); const gapY = narrow ? 34 : 46; let yy = narrow ? 26 : 44;
        arr.forEach(o => { o.ly = Math.max(Math.min(o.y - (narrow ? 40 : 70), h * 0.7), yy); yy = o.ly + gapY; }); const over = yy - gapY - (h - 70); if (over > 0) arr.forEach(o => o.ly -= over);
        arr.forEach(o => { const e = o.e, ew = e.offsetWidth, eh = e.offsetHeight, lx = side ? w - ew - (narrow ? 6 : 26) : (narrow ? 6 : 26);
          e.style.transform = `translate(${lx}px,${o.ly - eh / 2}px)`; const ax = side ? lx : lx + ew, bx = side ? Math.min(ax - 18, o.x + 40) : Math.max(ax + 18, o.x - 40);
          path += `M${ax},${o.ly}L${bx},${o.ly}L${o.x},${o.y}`; dots += `<circle cx="${o.x}" cy="${o.y}" r="3.5"/>`; }); });
      svg.innerHTML = `<path d="${path}"/>` + dots; }
    const still = matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    const Q = { ao: true, lv: 0, acc: 0, n: 0, last: 0, sh: 0 };
    (function frame() { requestAnimationFrame(frame); if (!el.isConnected) return; const t = (performance.now() - t0) / 1000, T = performance.now() / 1000;
      bubbles.children.forEach(m => { const [x, y, z, i] = m.userData.p, s = C ? C.R : 2; m.position.set(x * s * 0.32 + Math.sin(T * 0.13 + i) * s * 0.05, y * s * 0.32 + Math.sin(T * 0.21 + i * 1.3) * s * 0.06, z * s * 0.3); });
      if (C) { const V = VIEW[C.id];
        if (!still) C.root.rotation.y = V.up ? t * 0.28 : 0.22 * Math.sin(t * 0.16);
        if (C.open) { C.root.updateMatrixWorld(true); C.open.wp.copy(C.open.local).applyMatrix4(C.root.matrixWorld); }
        if (C.pulse) { const u = still ? 0.5 : (t * 0.45) % 1.25, p = C.pulse; p.g.visible = u < 1; p.g.position.copy(p.a).lerp(p.z, Math.min(1, u)); p.halo.scale.setScalar(1 + 0.25 * Math.sin(t * 9)); }
        if (sel && C.parts.get(sel)) { const e = 0.22 + 0.12 * Math.sin(t * 3.2); C.parts.get(sel).forEach(o => o.material.emissiveIntensity = e); } }
      if (tween) { const u = Math.min(1, (performance.now() - tween.t) / 650), k = u * u * (3 - 2 * u); cam.position.lerpVectors(tween.a, tween.b, k); if (u >= 1) tween = null; }
      ctl.update(); if (!window.MQSTILL || MQSTILL.need(el, scene, cam, !!tween)) { if (comp && C && Q.ao) comp.render(); else r.render(scene, cam); } if (C && ready) lead(); perf(); })();
    // owner 2026-12-24: "the cells page lags": the quality steps down while frames are slow (the ambient occlusion first, then the
    // pixel ratio, then the shadow redrawn every third frame), measured over two seconds once a cell is on screen
    // judged over 2 s or 120 frames, whichever comes first; a very slow frame counts too (before, frames over 250 ms were skipped,
    // so the slowest devices never stepped down); a pause longer than 1.5 s (tab hidden, a model loading) is not counted
    function perf() { const now = performance.now(), dt = now - (Q.last || now); Q.last = now; if (!C || !ready || dt > 1500) return; Q.acc += dt; Q.n++;
      if (Q.n < 120 && Q.acc < 2000) return; const avg = Q.acc / Q.n; Q.acc = 0; Q.n = 0; if (avg < 24 || Q.lv >= 4) return; Q.lv++;
      if (Q.lv === 1) Q.ao = false;
      else if (Q.lv === 2) { r.setPixelRatio(1); resize(); }
      else if (Q.lv === 3) { r.shadowMap.autoUpdate = false; Q.sh = setInterval(() => { r.shadowMap.needsUpdate = true; }, 50); }
      // still slow: the gloss goes (clearcoat and sheen are the costliest part of each pixel); the colours and shapes stay
      else { LOOK.plain = true; scene.traverse(o => { const m = o.material; if (m && m.isMeshPhysicalMaterial && (m.clearcoat || m.sheen)) { m.clearcoat = 0; m.sheen = 0; m.needsUpdate = true; } }); } }
    return { show, pick, reset, zoom, snap, resize, relabel, get C() { return C; }, get cur() { return cur; }, get ready() { return ready; }, get parts() { return C && ready ? [...box.querySelectorAll('.lb')].map(b => b.dataset.k) : []; }, canvas: r.domElement };
  };
};
