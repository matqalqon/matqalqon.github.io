// One rule for every 3D page (owner 2026-12-29, Jira MAT-16: "all newly added pages should be smooth and do not lag"):
// a frame is drawn only when something on the screen can have changed. Each frame the page asks MQSTILL.need(key, scene, cam);
// it answers yes while the reader touches the page (and a moment after), while the camera moves, and while anything in the scene
// moves or changes (position, turn, size, visibility, colour, opacity, a texture or a geometry update). A still scene costs nothing.
(function () {
  if (window.MQSTILL) return;
  let act = performance.now() + 1500;
  const poke = () => { act = performance.now() + 700; };
  ['pointerdown', 'pointermove', 'pointerup', 'wheel', 'keydown', 'touchstart', 'touchmove', 'resize'].forEach(e => addEventListener(e, poke, { passive: true, capture: true }));
  document.addEventListener('visibilitychange', poke);
  const SIG = new Map();
  function sig(scene, cam) {
    let s = 0, i = 0;
    const add = v => { i++; const x = typeof v === 'number' ? (Number.isFinite(v) ? v * 1000 : 7) : v ? 1 : 0; s = (s * 31 + x * ((i % 97) + 1)) % 1e15; };   // (Infinity, as in a full draw range, counts as a constant)
    if (cam) { cam.updateMatrixWorld(); const m = cam.matrixWorld.elements, p = cam.projectionMatrix.elements; for (let k = 0; k < 16; k++) { add(m[k]); add(p[k]); } }
    scene.traverse(o => {
      add(o.visible); const p = o.position, q = o.quaternion, c = o.scale; add(p.x); add(p.y); add(p.z); add(q.x); add(q.y); add(q.z); add(q.w); add(c.x); add(c.y); add(c.z);
      if (o.isLight) { add(o.intensity); if (o.color) add(o.color.r + o.color.g * 2 + o.color.b * 3); }
      if (o.morphTargetInfluences) o.morphTargetInfluences.forEach(add);
      const g = o.geometry; if (g && g.attributes) { for (const k in g.attributes) add(g.attributes[k].version); if (g.drawRange) add(g.drawRange.count); }
      const ms = o.material ? (Array.isArray(o.material) ? o.material : [o.material]) : [];
      for (const m of ms) {
        add(m.opacity); add(m.visible); add(m.version); if (m.color) add(m.color.r + m.color.g * 2 + m.color.b * 3);
        if (m.emissive) add(m.emissive.r + m.emissive.g * 2 + m.emissive.b * 3 + (m.emissiveIntensity || 0));
        for (const t of [m.map, m.emissiveMap, m.alphaMap]) if (t) { add(t.version); add(t.offset.x); add(t.offset.y); add(t.rotation); }
        if (m.uniforms) for (const k in m.uniforms) { const v = m.uniforms[k] && m.uniforms[k].value; if (typeof v === 'number') add(v); }
      }
    });
    return s + i * 1e-3;
  }
  window.MQSTILL = {
    poke,
    // true: draw this frame. key: one per view on the page; force: the page knows it changed (a tween, a resize, a new step)
    need(key, scene, cam, force) {
      const now = performance.now(), s = sig(scene, cam), was = SIG.get(key);
      SIG.set(key, s);
      return !!force || now < act || was !== s;
    },
    get idle() { return performance.now() >= act; },
    sig
  };
})();
