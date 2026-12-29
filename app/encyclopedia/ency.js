// ===== the 3D encyclopedia (encyclopedia.html; data from build/build_site.py: ENCY = [{id, ic, t, courses, books}]) =====
// Owner, 2026-12-29: "one encyclopedia and topics should be inside, and be creative and add some kind of animation there like in
// the video" (the video: vinyl records float, lift when pointed at, the page takes the colour of the one in front).
// Each subject is ONE volume. It floats in and its cover swings open on the contents; every topic is a spread inside it. Pages
// turn with a curl (several riffle past on a jump); a thumb index (a tab per part) sticks out of the fore-edge; every topic
// opens on its title spread: the topic's sign, its title, then what it is about and a link to the topic. Clean: nothing floats.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const W3 = (uz, ru, en) => ({ uz, ru, en });
const tx = v => { if (v == null) return ''; if (typeof v === 'string') return v; const t = v[LANG] || v.uz || v.en || ''; return Array.isArray(t) ? t[2] : t; };
// a count with its word: Russian has three forms (1 тема, 3 темы, 44 тем)
const plural = (v, n) => { const t = v[LANG] || v.uz; if (!Array.isArray(t)) return tx(v); const a = n % 10, h = n % 100; return t[a === 1 && h !== 11 ? 0 : a >= 2 && a <= 4 && (h < 12 || h > 14) ? 1 : 2]; };
const UI = {
  all: W3('Barcha mavzular', 'Все темы', 'All topics'), toc: W3('Mundarija', 'Оглавление', 'Contents'),
  play: W3('Varaqlash', 'Листать', 'Leaf through'), pause: W3("To'xtatish", 'Пауза', 'Pause'),
  go: W3('Mavzuni ochish →', 'Открыть тему →', 'Open the topic →'), close: W3('Yopish', 'Закрыть', 'Close'), open: W3('Kitobni ochish', 'Открыть книгу', 'Open the book'),
  ency: W3('Ensiklopediya', 'Энциклопедия', 'Encyclopedia'), topics: W3('mavzu', ['тема', 'темы', 'тем'], 'topics'), parts: W3("bo'lim", ['раздел', 'раздела', 'разделов'], 'parts'),
  page: W3('bet', 'стр.', 'p.'), read: W3('Bu mavzu nima haqida', 'О чём эта тема', 'What this topic is about'),
  hint: W3("Sahifani bosing yoki suring: varaq ochiladi · «Mavzuni ochish» — mavzu ochiladi", 'Нажмите на страницу или проведите — она перевернётся · «Открыть тему» — откроется тема', 'Click or swipe a page to turn it · “Open the topic” opens it'),
  hintC: W3('Kitobni bosing: u ochiladi', 'Нажмите на книгу — она откроется', 'Click the book to open it')
};
const CLOTH = ['#b3263e', '#1f5fa8', '#1d7a55', '#c4740f', '#6a3fa0', '#0e7c8c', '#9c3d1a', '#2d3a8c', '#7d8a1c', '#a8326e'];
const BOOKCOL = { math: '#1e3f7a', bio: '#1d6a47', hist: '#7a2430', phys: '#3b2e78', it: '#1f4f5c' };
const GOLD = '#e7c873';
const PW = 2.0, PH = 2.7, PT = .2, BD = .05;   // a page: width, height; the paper on each side; a board

const S = { subj: null, sj: null, spread: 0, n: 1, open: 0, wantOpen: false, flips: [], hover: null, play: false, list: false, fly: 0, flyOut: false, queue: null };
const ENC = window.ENCY || [];
const $$ = id => document.getElementById(id);
const host = $$('stage');

// ---------- stage ----------
const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
renderer.setPixelRatio(Math.min(1.5, window.devicePixelRatio || 1)); renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
host.appendChild(renderer.domElement);
const scene = new THREE.Scene();
const pm = new THREE.PMREMGenerator(renderer); scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture; scene.environmentIntensity = .55;
const cam = new THREE.PerspectiveCamera(30, 1, .1, 100); cam.position.set(0, 0, 13); cam.lookAt(0, 0, 0);
scene.add(new THREE.HemisphereLight(0xffffff, 0xd9d2c6, .5));
const sun = new THREE.DirectionalLight(0xffffff, 1.15); sun.position.set(-3, 6, 9); sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024);
Object.assign(sun.shadow.camera, { left: -6, right: 6, top: 6, bottom: -6, near: 1, far: 40 }); sun.shadow.bias = -.0008; scene.add(sun); scene.add(sun.target);
const MAXA = renderer.capabilities.getMaxAnisotropy();

// ---------- canvases ----------
function cv(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; }
function tex(c, mirror) { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = MAXA; if (mirror) { t.wrapS = THREE.RepeatWrapping; t.repeat.x = -1; t.offset.x = 1; } return t; }
const shade = (hex, f) => { const c = new THREE.Color(hex); const h = {}; c.getHSL(h); c.setHSL(h.h, h.s, Math.max(0, Math.min(1, h.l * f))); return '#' + c.getHexString(); };
const WEAVE = (() => { const c = cv(128, 128), g = c.getContext('2d'); for (let i = 0; i < 1400; i++) { g.fillStyle = Math.random() < .5 ? 'rgba(255,255,255,.07)' : 'rgba(0,0,0,.1)';
  const x = Math.random() * 128, y = Math.random() * 128; if (Math.random() < .5) g.fillRect(x, y, 3 + Math.random() * 6, .8); else g.fillRect(x, y, .8, 3 + Math.random() * 6); } return c; })();
function cloth(g, w, h, col) { g.fillStyle = col; g.fillRect(0, 0, w, h); g.fillStyle = g.createPattern(WEAVE, 'repeat'); g.fillRect(0, 0, w, h);
  const gr = g.createLinearGradient(0, 0, w, h); gr.addColorStop(0, 'rgba(255,255,255,.12)'); gr.addColorStop(.5, 'rgba(255,255,255,0)'); gr.addColorStop(1, 'rgba(0,0,0,.18)'); g.fillStyle = gr; g.fillRect(0, 0, w, h); }
function wrap(g, text, maxW) { const out = []; let line = ''; for (const w of String(text).split(/\s+/)) { const t = line ? line + ' ' + w : w; if (g.measureText(t).width > maxW && line) { out.push(line); line = w; } else line = t; } if (line) out.push(line); return out; }
function fitText(g, text, maxW, maxLines, size, weight, fam) { let s = size, L; do { g.font = `${weight} ${s}px ${fam}`; L = wrap(g, text, maxW); s -= 2; } while ((L.length > maxLines || L.some(l => g.measureText(l).width > maxW)) && s > 14); return [L, s + 2]; }
const SERIF = 'Lora, Georgia, serif', SANS = 'Outfit, system-ui, sans-serif', EMO = 'Outfit, "Segoe UI Emoji", "Noto Color Emoji", sans-serif';
function frameGold(g, w, h) { g.strokeStyle = GOLD; g.lineWidth = 4; g.strokeRect(34, 34, w - 68, h - 68); g.lineWidth = 1.5; g.strokeRect(48, 48, w - 96, h - 96);
  for (const [x, y] of [[48, 48], [w - 48, 48], [48, h - 48], [w - 48, h - 48]]) { g.save(); g.translate(x, y); g.rotate(Math.PI / 4); g.fillStyle = GOLD; g.fillRect(-7, -7, 14, 14); g.restore(); } }
function coverTex(sj, col) {   // the front cover: the subject, a medallion, how many topics
  const w = 760, h = 1026, c = cv(w, h), g = c.getContext('2d'); cloth(g, w, h, col); frameGold(g, w, h);
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = GOLD; g.font = `600 26px ${SANS}`; g.fillText('MATQALQON', w / 2, 120);
  g.strokeStyle = GOLD; g.lineWidth = 4; g.beginPath(); g.arc(w / 2, 330, 120, 0, 7); g.stroke(); g.lineWidth = 1.5; g.beginPath(); g.arc(w / 2, 330, 104, 0, 7); g.stroke();
  for (let k = 0; k < 36; k++) { const a = k / 36 * Math.PI * 2; g.beginPath(); g.moveTo(w / 2 + Math.cos(a) * 128, 330 + Math.sin(a) * 128); g.lineTo(w / 2 + Math.cos(a) * 142, 330 + Math.sin(a) * 142); g.stroke(); }
  g.font = `110px ${EMO}`; g.fillText(sj.ic, w / 2, 338);
  g.fillStyle = '#fbf4e2'; const [L, s] = fitText(g, tx(sj.t).toUpperCase(), w - 160, 2, 74, 700, SERIF); L.forEach((l, k) => g.fillText(l, w / 2, 560 + k * s * 1.12));
  g.fillStyle = GOLD; g.font = `italic 500 42px ${SERIF}`; g.fillText(tx(UI.ency), w / 2, 580 + L.length * s * 1.12);
  g.fillRect(w / 2 - 90, 740, 180, 2.5); g.font = `500 28px ${SANS}`; g.fillText(`${sj.books.length} ${plural(UI.topics, sj.books.length)} · ${sj.courses.length} ${plural(UI.parts, sj.courses.length)}`, w / 2, 790);
  return tex(c);
}
function spineTex(sj, col) { const w = 200, h = 1026, c = cv(w, h), g = c.getContext('2d'); cloth(g, w, h, shade(col, .9));
  g.fillStyle = GOLD; for (const y of [60, 78, 200, h - 200, h - 78, h - 60]) g.fillRect(18, y, w - 36, y === 78 || y === h - 78 ? 3 : 7);
  g.save(); g.translate(w / 2, h / 2); g.rotate(Math.PI / 2); g.fillStyle = '#fbf4e2'; g.textAlign = 'center'; g.textBaseline = 'middle'; const [L] = fitText(g, tx(sj.t).toUpperCase(), h - 460, 1, 50, 700, SERIF); g.fillText(L[0], 0, 0); g.restore();
  g.fillStyle = GOLD; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `80px ${EMO}`; g.fillText(sj.ic, w / 2, 138); return tex(c); }
function plainTex(col) { const c = cv(128, 128), g = c.getContext('2d'); cloth(g, 128, 128, col); const t = tex(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(3, 4); return t; }
const EDGE = vert => { const c = cv(vert ? 128 : 8, vert ? 8 : 128), g = c.getContext('2d'); g.fillStyle = '#f6efdf'; g.fillRect(0, 0, c.width, c.height);
  for (let i = 0; i < 128; i++) { g.fillStyle = `rgba(120,100,70,${.05 + Math.random() * .12})`; if (vert) g.fillRect(i, 0, .6, 8); else g.fillRect(0, i, 8, .6); }
  const t = tex(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; };
// the pages: 1000 × 1350 canvases; side 0 is a left page, 1 a right page
const PX = 1000, PY = 1350;
function paper(g, side) { g.fillStyle = '#fbf6ea'; g.fillRect(0, 0, PX, PY);
  const gr = g.createLinearGradient(side ? 0 : PX, 0, side ? 120 : PX - 120, 0); gr.addColorStop(0, 'rgba(90,70,40,.22)'); gr.addColorStop(1, 'rgba(90,70,40,0)'); g.fillStyle = gr; g.fillRect(0, 0, PX, PY); }
function folio(g, side, num, label) { g.fillStyle = '#a99c82'; g.font = `500 28px ${SANS}`; g.textBaseline = 'alphabetic'; g.textAlign = side ? 'right' : 'left';
  g.fillText(String(num), side ? PX - 90 : 90, PY - 70); g.textAlign = side ? 'left' : 'right'; g.font = `italic 500 26px ${SERIF}`; let l = label; while (g.measureText(l).width > PX - 340 && l.length > 4) l = l.slice(0, -2).trim() + '…'; g.fillText(l, side ? 90 : PX - 90, PY - 70); g.textAlign = 'left'; }
let BLANK = null;
function blankTex() { const c = cv(PX / 2, PY / 2), g = c.getContext('2d'); g.scale(.5, .5); paper(g, 1); g.fillStyle = 'rgba(60,50,40,.13)';
  for (let y = 220; y < PY - 180; y += 46) g.fillRect(90, y, (y / 46) % 7 === 0 ? 300 : 560 + ((y * 7) % 240), 12); return tex(c); }
function pageCanvas(k, side) {   // spread k: 0 = the title page and the contents, then one spread per topic
  const sj = S.sj, c = cv(PX, PY), g = c.getContext('2d'); paper(g, side); g.textAlign = 'left'; g.textBaseline = 'alphabetic';
  if (k === 0 && !side) {   // the title page
    socket(g, sj.ic, S.col);
    g.textAlign = 'center'; g.fillStyle = '#1d1d22'; const [L, s] = fitText(g, tx(sj.t), PX - 200, 2, 96, 700, SERIF); L.forEach((l, i) => g.fillText(l, PX / 2, 740 + i * s * 1.1));
    // the rule sits under the word, wherever a one- or two-line title puts it (owner, 2026-12-29: a line ran through "Энциклопедия", MAT-22)
    const ey = 750 + L.length * s * 1.1; g.fillStyle = '#7a6f5c'; g.font = `italic 500 52px ${SERIF}`; g.fillText(tx(UI.ency), PX / 2, ey);
    g.fillStyle = S.col; g.fillRect(PX / 2 - 80, ey + 38, 160, 5);
    g.fillStyle = '#7a6f5c'; g.font = `500 34px ${SANS}`; g.fillText(`${sj.books.length} ${plural(UI.topics, sj.books.length)} · ${sj.courses.length} ${plural(UI.parts, sj.courses.length)}`, PX / 2, ey + 105);
    g.font = `600 28px ${SANS}`; g.fillStyle = '#a99c82'; g.fillText('MATQALQON', PX / 2, Math.max(1120, ey + 250));
    g.textAlign = 'left'; folio(g, 0, 'i', tx(UI.ency));
  } else if (k === 0) {   // the contents: each part with the pages of its topics (and their titles, when they fit)
    g.fillStyle = '#7a6f5c'; g.font = `600 32px ${SANS}`; g.fillText(tx(UI.toc).toUpperCase(), 90, 170); g.fillStyle = S.col; g.fillRect(90, 192, 90, 6);
    const many = sj.books.length > 20; let y = 270; const lh = many ? Math.min(54, (PY - 440) / (S.courses.length * 1.4)) : Math.min(38, (PY - 440) / (sj.books.length + S.courses.length * 1.9));
    for (const co of S.courses) { const bs = S.books.filter(b => b.course.id === co.id); if (!bs.length) continue;
      g.fillStyle = co.col; g.fillRect(90, y - lh * .66, 10, lh * .76); g.fillStyle = '#1d1d22'; g.font = `700 ${Math.round(lh * .8)}px ${SERIF}`;
      let ct = tx(co.t); while (g.measureText(ct).width > PX - 340 && ct.length > 4) ct = ct.slice(0, -2).trim() + '…'; g.fillText(ct, 118, y);
      g.textAlign = 'right'; g.fillStyle = '#7a6f5c'; g.font = `500 ${Math.round(lh * .66)}px ${SANS}`; const p0 = 2 * (bs[0].i + 1) + 1, p1 = 2 * (bs[bs.length - 1].i + 1) + 1;
      g.fillText(p0 === p1 ? String(p0) : `${p0}–${p1}`, PX - 90, y); g.textAlign = 'left'; y += lh * 1.32;
      if (many) { g.fillStyle = '#7a6f5c'; g.font = `400 ${Math.round(lh * .5)}px ${SERIF}`; let t = `${bs.length} ${plural(UI.topics, bs.length)} · ` + bs.map(x => tx(x.t)).join(' · ');
        while (g.measureText(t).width > PX - 250 && t.length > 4) t = t.slice(0, -2).trim() + '…'; g.fillText(t, 118, y - lh * .38); y += lh * .5; }
      if (!many) for (const b of bs) { g.fillStyle = '#3a3a42'; g.font = `400 ${Math.round(lh * .64)}px ${SERIF}`; let t = tx(b.t); while (g.measureText(t).width > PX - 340 && t.length > 4) t = t.slice(0, -2).trim() + '…';
        g.fillText(t, 136, y); g.textAlign = 'right'; g.fillStyle = '#a99c82'; g.fillText(String(2 * (b.i + 1) + 1), PX - 90, y); g.textAlign = 'left'; y += lh; }
      y += lh * .55; }
    folio(g, 1, 'ii', tx(UI.toc));
  } else {
    const b = S.books[k - 1];
    if (!side) {   // the topic's title page: the topic's sign, then the number, the title and the part
      socket(g, b.ic, b.course.col);
      g.fillStyle = b.course.col; g.font = `700 38px ${SANS}`; g.fillText(b.no, 110, 690);
      g.fillStyle = '#1d1d22'; const [L, s] = fitText(g, tx(b.t), PX - 220, 4, 74, 700, SERIF); L.forEach((l, i) => g.fillText(l, 110, 780 + i * s * 1.12));
      g.fillStyle = '#7a6f5c'; g.font = `500 34px ${SANS}`; wrap(g, tx(b.course.t), PX - 220).slice(0, 2).forEach((l, i) => g.fillText(l, 110, 800 + L.length * s * 1.12 + i * 42));
      folio(g, 0, 2 * k + 1, tx(sj.t));
    } else {       // what it is about, and where it is taught
      g.fillStyle = '#7a6f5c'; g.font = `600 30px ${SANS}`; g.fillText(tx(UI.read).toUpperCase(), 90, 170); g.fillStyle = b.course.col; g.fillRect(90, 192, 90, 6);
      g.fillStyle = '#26262c'; const [L, s] = fitText(g, tx(b.p), PX - 180, 16, 44, 400, SERIF); L.slice(0, 16).forEach((l, i) => g.fillText(l, 90, 290 + i * s * 1.42));
      g.fillStyle = b.course.col; g.font = `700 40px ${SANS}`; g.fillText(tx(UI.go), 90, PY - 170);
      folio(g, 1, 2 * k + 2, tx(b.course.t));
    }
  }
  return c;
}
function socket(g, ic, col) {   // the head of a title page: the sign printed large, a thin rule under it (owner, 2026-12-29: no disc on the page)
  g.save(); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = col; g.font = `220px ${EMO}`; g.fillText(ic, PX / 2, 360); g.fillRect(PX / 2 - 60, 540, 120, 4); g.restore(); }
const CACHE = new Map();   // "spread:side" -> {c, t, m}: the canvas, its texture, a mirrored one for the back of a turning leaf
function page(k, side, mirror) { const key = k + ':' + side; let e = CACHE.get(key);
  if (!e) { e = { c: pageCanvas(k, side) }; CACHE.set(key, e);
    if (CACHE.size > 16) for (const [kk, v] of CACHE) { if (Math.abs(+kk.split(':')[0] - S.spread) > 3 && !S.flips.length) { v.t && v.t.dispose(); v.m && v.m.dispose(); CACHE.delete(kk); if (CACHE.size <= 10) break; } } }
  if (mirror) return e.m || (e.m = tex(e.c, true)); return e.t || (e.t = tex(e.c)); }
// ---------- the volume ----------
const book = new THREE.Group(); scene.add(book);
let B = null;
const PAPER = new THREE.MeshStandardMaterial({ color: 0xfbf6ea, roughness: .92 });
function pageMat(side) { const m = new THREE.MeshBasicMaterial({ color: 0xf4f1ea, side: side || THREE.FrontSide }); m.toneMapped = false; return m; }   // pages show their print as printed: unlit, never washed out
function build() {
  if (B) { book.remove(B.root); B.root.traverse(o => { if (o.geometry) o.geometry.dispose(); }); }
  const col = S.col, root = new THREE.Group(); book.add(root);
  const cl = new THREE.MeshStandardMaterial({ map: plainTex(col), roughness: .6, metalness: .03 }), edge = new THREE.MeshStandardMaterial({ color: shade(col, .75), roughness: .6 });
  const cover = new THREE.MeshStandardMaterial({ map: coverTex(S.sj, col), roughness: .55, metalness: .04 });
  const ev = new THREE.MeshStandardMaterial({ map: EDGE(true), roughness: .95 }), eh = new THREE.MeshStandardMaterial({ map: EDGE(false), roughness: .95 });
  const board = new RoundedBoxGeometry(PW + .1, PH + .12, BD, 3, .02), stack = new THREE.BoxGeometry(PW - .03, PH - .03, PT);
  const half = (left) => { const g = new THREE.Group(), s = left ? -1 : 1;
    const bd = new THREE.Mesh(board, [edge, edge, edge, edge, cl, left ? cover : cl]); bd.position.set(s * (PW / 2 + .02), 0, -BD / 2); bd.castShadow = bd.receiveShadow = true; g.add(bd);
    const st = new THREE.Mesh(stack, left ? [PAPER, ev, eh, eh, PAPER, PAPER] : [ev, PAPER, eh, eh, PAPER, PAPER]); st.position.set(s * (PW / 2 + .005), 0, PT / 2); st.castShadow = true; g.add(st);
    const pg = new THREE.Mesh(new THREE.PlaneGeometry(PW - .04, PH - .04), pageMat()); pg.position.set(s * (PW / 2), 0, PT + .002); pg.receiveShadow = true; g.add(pg); g.userData.page = pg; return g; };
  // the left half turns on a hinge at the top of the paper: closed it lies on the right half, its board the front cover
  const right = half(false), lpiv = new THREE.Group(); lpiv.position.z = PT; root.add(right, lpiv); const left = half(true); left.position.z = -PT; lpiv.add(left);
  const spine = new THREE.Mesh(new THREE.CylinderGeometry(PT + BD, PT + BD, PH + .12, 24, 1, true, Math.PI, Math.PI), new THREE.MeshStandardMaterial({ map: spineTex(S.sj, col), roughness: .58, side: THREE.DoubleSide }));
  spine.position.z = PT; root.add(spine);
  // the thumb index: a tab per part on the fore-edge of the right half
  const tabs = [], nC = S.courses.length, step = Math.min(.42, (PH - .5) / nC);
  S.courses.forEach((co, j) => { const c = cv(160, 96), g = c.getContext('2d'); g.fillStyle = co.col; g.fillRect(0, 0, 160, 96); g.fillStyle = '#fbf4e2'; g.font = `700 46px ${SANS}`; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillText(/^[IVX]+$/.test(co.ic || '') ? co.ic : String(j + 1), 104, 50);
    const m = new THREE.Mesh(new RoundedBoxGeometry(.34, step - .05, .04, 2, .015), [edge, edge, edge, edge, new THREE.MeshStandardMaterial({ map: tex(c), roughness: .5 }), edge]);
    const y = PH / 2 - .28 - j * step; m.position.set(PW + .05, y, PT * .6); m.userData = { tab: j, x: PW + .05 }; m.castShadow = true; right.add(m); tabs.push(m); });
  // six leaves for turning pages (a jump riffles several past)
  const leaves = []; for (let q = 0; q < 6; q++) { const geo = new THREE.PlaneGeometry(PW - .04, PH - .04, 28, 1); geo.translate((PW - .04) / 2, 0, 0);
    const fr = new THREE.Mesh(geo, pageMat(THREE.FrontSide)), bk = new THREE.Mesh(geo, pageMat(THREE.BackSide)); fr.castShadow = true;
    const g = new THREE.Group(); g.add(fr, bk); g.position.set(0, 0, PT + .006 + q * .003); g.visible = false; root.add(g); g.userData = { fr, bk, base: geo.attributes.position.array.slice() }; leaves.push(g); }
  B = { root, right, left, lpiv, spine, tabs, leaves };
}
function bendLeaf(L, th, dir) {   // a turning leaf: a strip of columns, each a little behind the one before, so the free edge curls
  const pos = L.userData.fr.geometry.attributes.position, base = L.userData.base, dx = (PW - .04) / 28, cur = Math.sin(th) * .9 * (dir > 0 ? -1 : 1);
  const X = [0], Z = [0]; let x = 0, z = 0;
  for (let i = 1; i <= 28; i++) { const a = th + cur * Math.pow((i - .5) / 28, 1.6); x += Math.cos(a) * dx; z += Math.sin(a) * dx; X.push(x); Z.push(z); }
  for (let v = 0; v < pos.count; v++) { const i = Math.round(base[v * 3] / dx); pos.setXYZ(v, X[i], base[v * 3 + 1], Z[i]); }
  pos.needsUpdate = true; L.userData.fr.geometry.computeVertexNormals(); L.userData.fr.geometry.computeBoundingSphere();
}

// ---------- the subject ----------
function load(id) {
  const sj = ENC.find(s => s.id === id) || ENC[0]; if (!sj) return;
  for (const v of CACHE.values()) { v.t && v.t.dispose(); v.m && v.m.dispose(); } CACHE.clear();
  S.sj = sj; S.subj = sj.id; S.col = BOOKCOL[sj.id] || CLOTH[0];
  S.courses = sj.courses.map((c, k) => ({ ...c, col: CLOTH[k % CLOTH.length], k }));
  S.books = sj.books.map((b, i) => { const course = S.courses.find(c => c.id === b.c) || S.courses[0]; return { ...b, i, course, no: /^[\d.]+$/.test(b.id) ? '§ ' + b.id : String(i + 1) }; });
  S.n = S.books.length + 1; S.spread = Math.max(0, Math.min(S.spread, S.n - 1)); S.flips = []; build(); showSpread(); ui(true);
}
function setMap(m, t) { m.map = t; m.needsUpdate = true; }
function showSpread() { if (!B) return; const k = S.spread; setMap(B.left.userData.page.material, page(k, 0)); setMap(B.right.userData.page.material, page(k, 1)); }

// ---------- turning pages ----------
function turnTo(j) {
  if (!B) return; j = Math.max(0, Math.min(S.n - 1, j));
  if (S.open < .98) { S.queue = j; openBook(); return; }
  if (j === S.spread || S.flips.length) return;
  const k = S.spread, dir = j > k ? 1 : -1, cnt = Math.min(6, Math.abs(j - k)); BLANK = BLANK || blankTex();
  // under the leaves the pages already show where the turn ends; the leaves carry the old and the new faces
  if (dir > 0) setMap(B.right.userData.page.material, page(j, 1)); else setMap(B.left.userData.page.material, page(j, 0));
  for (let q = 0; q < cnt; q++) { const L = B.leaves[q], first = q === 0, last = q === cnt - 1;
    const fr = dir > 0 ? (first ? page(k, 1) : BLANK) : (last ? page(j, 1) : BLANK), bk = dir > 0 ? (last ? page(j, 0, true) : BLANK) : (first ? page(k, 0, true) : BLANK);
    setMap(L.userData.fr.material, fr); setMap(L.userData.bk.material, bk); L.position.z = PT + .006 + (dir > 0 ? q : cnt - 1 - q) * .003; bendLeaf(L, dir > 0 ? .001 : Math.PI - .001, dir);
    S.flips.push({ L, t: -q * .1, dur: cnt > 1 ? .6 : .9, dir, q, last, first }); }
  S.target = j;
}
function stepFlips(dt) {
  for (const f of S.flips) { f.t += dt; const a = Math.max(0, Math.min(1, f.t / f.dur)), e = a < .5 ? 2 * a * a : 1 - Math.pow(-2 * a + 2, 2) / 2, th = f.dir > 0 ? e * Math.PI : (1 - e) * Math.PI;
    f.L.visible = a < 1 && f.t > 0; if (f.t > 0 && a < 1) { bendLeaf(f.L, Math.min(Math.PI - .001, Math.max(.001, th)), f.dir); const sh = 1 - .22 * Math.sin(th); f.L.userData.fr.material.color.setRGB(.957 * sh, .945 * sh, .918 * sh); f.L.userData.bk.material.color.setRGB(.957 * sh, .945 * sh, .918 * sh); }
    // once the last leaf is past the middle, the page it uncovers on its far side shows the new spread
    if (f.last && a > .5 && !f.swapped) { f.swapped = true; if (f.dir > 0) setMap(B.left.userData.page.material, page(S.target, 0)); else setMap(B.right.userData.page.material, page(S.target, 1)); }
    f.done = a >= 1; }
  if (S.flips.length && S.flips.every(f => f.done)) { S.flips.forEach(f => { f.L.visible = false; }); S.flips = []; S.spread = S.target; showSpread(); ui(true); hash(); }
}

// ---------- open, close, switch ----------
function openBook() { S.wantOpen = true; bar(); ui(false); }
function closeBook() { S.wantOpen = false; stopPlay(); bar(); ui(false); }
function switchTo(id) { if (S.sj && id === S.sj.id) return; S.next = id; S.wantOpen = false; S.flyOut = true; S.queue = null; stopPlay(); }
const ease = x => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;

// ---------- the loop ----------
let last = performance.now(), T = 0; const Qt = new THREE.Quaternion(), E = new THREE.Euler();
function fit() {   // where the open book sits: as big as fits, right of the title column on wide screens
  const f = Math.tan(THREE.MathUtils.degToRad(cam.fov / 2)), wideS = cam.aspect > 1.15, room = wideS ? .54 : .97;
  const wW = 2 * PW + .7, hH = PH * Math.cos(.5) + 1.5, d = Math.max(hH / (2 * f) / (wideS ? .8 : .62), wW / (room * 2 * f * cam.aspect));
  const vw = 2 * d * f * cam.aspect, vh = 2 * d * f;
  return { x: wideS ? -.5 * vw + .355 * vw + wW / 2 : -.02 * vw, y: wideS ? -.06 * vh : -.04 * vh, z: cam.position.z - d, vw };
}
function loop(now) {
  const dt = Math.min(.05, (now - last) / 1000); last = now; T += dt;
  if (B) {
    // switching subject: the book closes, flies off to the left; the next one flies in from the right and opens
    if (S.flyOut && S.open < .02) { S.fly += dt / .55; if (S.fly >= 1) { S.flyOut = false; S.spread = 0; load(S.next); S.fly = -1; S.wantOpen = true; hash(); bar(); } }
    else if (S.fly < 0) S.fly = Math.min(0, S.fly + dt / .9);
    const want = S.wantOpen ? 1 : 0; S.open += Math.sign(want - S.open) * Math.min(Math.abs(want - S.open), dt / 1.3);
    if (S.open >= 1 && S.queue != null && S.fly === 0) { const q = S.queue; S.queue = null; turnTo(q); }
    const o = ease(S.open), P = fit(), fl = S.fly, c = 1 - o;
    B.lpiv.rotation.y = Math.PI * c; B.spine.scale.x = Math.max(.02, c); B.spine.visible = c > .02;
    const bob = Math.sin(T * .9) * .1 * c;   // closed it floats; open it lies still, so a page at rest is not redrawn
    // closed it floats upright, turning slowly, like the reference's records; open it lies back to show its pages
    const fx = fl > 0 ? -fl * fl * P.vw * .9 : fl < 0 ? fl * fl * P.vw * .9 * -1 : 0;
    book.position.set(P.x + c * (-PW / 2) + fx, P.y + bob - (fl > 0 ? fl * 1.2 : 0), P.z - c * .3);
    E.set(-.5 * o + c * (Math.sin(T * .5) * .07 - .04), c * (Math.sin(T * .4) * .32 - .22) + fl * 1.1, c * Math.sin(T * .6) * .04 - (fl > 0 ? fl * .4 : 0));
    Qt.setFromEuler(E); if (book.quaternion.angleTo(Qt) < 1e-4) book.quaternion.copy(Qt); else book.quaternion.slerp(Qt, 1 - Math.exp(-dt * 7));
    sun.target.position.copy(book.position); sun.position.set(book.position.x - 3, book.position.y + 6, book.position.z + 9);
    stepFlips(dt);
    B.tabs.forEach(m => { const on = S.hover && S.hover.tab === m.userData.tab; { const d = m.userData.x + (on ? .14 : 0) - m.position.x; m.position.x = Math.abs(d) < 1e-4 ? m.position.x + d : m.position.x + d * (1 - Math.exp(-dt * 12)); } });
  }
  if (!window.MQSTILL || MQSTILL.need('ency', scene, cam)) renderer.render(scene, cam);   // drawn only when something changed (app/web/still.js)
  requestAnimationFrame(loop);
}
function size() { const w = host.clientWidth || innerWidth, h = host.clientHeight || innerHeight; renderer.setSize(w, h, false); cam.aspect = w / h; cam.fov = cam.aspect < .8 ? 40 : 30; cam.updateProjectionMatrix(); }
addEventListener('resize', size);

// ---------- pointing ----------
const ray = new THREE.Raycaster(), ptr = new THREE.Vector2(); let drag = null;
function pick(e) { if (!B) return null; const r = cvs.getBoundingClientRect(); ptr.set((e.clientX - r.left) / r.width * 2 - 1, -(e.clientY - r.top) / r.height * 2 + 1); ray.setFromCamera(ptr, cam);
  const objs = [...B.tabs, B.left, B.right, B.spine]; const h = ray.intersectObjects(objs, true).find(x => x.object.visible); if (!h) return null; const o = h.object;
  if (o.userData.tab != null) return { tab: o.userData.tab };
  if (S.open < .9) return { cover: true }; const lp = B.root.worldToLocal(h.point.clone());
  const py = (PH / 2 - lp.y) / PH * PY, px = (lp.x - .02) / PW * PX;   // where on the page, in the page's own pixels
  if (lp.x > 0 && S.spread && py > PY - 240 && py < PY - 130 && px < 700) return { go: true };   // "Open the topic →"
  return { side: lp.x < 0 ? -1 : 1 }; }
const cvs = renderer.domElement;
cvs.addEventListener('pointermove', e => { if (drag) { drag.dx = e.clientX - drag.x; return; } if (e.pointerType === 'touch') return;
  const h = pick(e), key = h ? JSON.stringify(h) : '', was = S.hover ? JSON.stringify(S.hover) : ''; if (key !== was) { S.hover = h; cvs.style.cursor = h ? 'pointer' : 'default'; ui(false); } });
cvs.addEventListener('pointerdown', e => { drag = { x: e.clientX, dx: 0 }; try { cvs.setPointerCapture(e.pointerId); } catch (_) {} });
cvs.addEventListener('pointerup', e => { const d = drag; drag = null; if (!d) return;
  if (Math.abs(d.dx) > 40 && S.open > .9) { turnTo(S.spread + (d.dx < 0 ? 1 : -1)); return; }
  const h = pick(e); if (!h) return; if (h.cover) { openBook(); return; }
  if (h.go) { location.href = S.books[S.spread - 1].h; return; }
  if (h.tab != null) { const b = S.books.find(x => x.course.k === h.tab); if (b) turnTo(b.i + 1); return; } if (h.side) turnTo(S.spread + h.side); });
cvs.addEventListener('pointerleave', () => { if (S.hover) { S.hover = null; ui(false); } });
cvs.addEventListener('wheel', e => { e.preventDefault(); if (cvs._w) return; const d = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY; if (Math.abs(d) < 4) return;
  cvs._w = setTimeout(() => { cvs._w = 0; }, 450); turnTo(S.spread + (d > 0 ? 1 : -1)); }, { passive: false });
addEventListener('keydown', e => { if (S.list && e.key === 'Escape') { list(false); return; } if (e.target.closest && e.target.closest('input,textarea')) return;
  if (e.key === 'ArrowRight' || e.key === 'PageDown') turnTo(S.spread + 1); else if (e.key === 'ArrowLeft' || e.key === 'PageUp') turnTo(S.spread - 1);
  else if (e.key === 'Home') turnTo(0); else if (e.key === 'Escape') closeBook(); else if (e.key === 'Enter') { if (S.open < .5) openBook(); else if (S.spread) location.href = S.books[S.spread - 1].h; } });
function hash() { try { history.replaceState(null, '', '#' + S.subj + (S.spread ? '/' + S.books[S.spread - 1].id : '')); } catch (e) {} }
let playT = 0;
function stopPlay() { S.play = false; clearInterval(playT); paintCtl(); }
$$('play').onclick = () => { if (S.play) { stopPlay(); return; } S.play = true; paintCtl(); if (S.open < .5) openBook(); clearInterval(playT); playT = setInterval(() => turnTo(S.spread >= S.n - 1 ? 0 : S.spread + 1), 3800); };
$$('prev').onclick = () => turnTo(S.spread - 1); $$('next').onclick = () => turnTo(S.spread + 1);

// ---------- the page around the book ----------
function paintCtl() { $$('play').textContent = (S.play ? '❚❚ ' : '▶ ') + tx(S.play ? UI.pause : UI.play); }
function tint(col) { const c = new THREE.Color(col); const h = {}; c.getHSL(h); c.setHSL(h.h, Math.min(.5, h.s * .5), .87); document.body.style.backgroundColor = '#' + c.getHexString(); }
let lastInfo = '';
function ui(full) {
  if (!S.sj) return; const k = S.spread, tab = S.hover && S.hover.tab != null ? S.courses[S.hover.tab] : null, b = k ? S.books[k - 1] : null;
  const key = (tab ? 't' + tab.id : 'p' + k) + LANG; if (key !== lastInfo) { lastInfo = key; const inf = $$('info'); inf.classList.remove('swap'); void inf.offsetWidth; inf.classList.add('swap'); }
  if (tab) { const bs = S.books.filter(x => x.course.id === tab.id); $$('kick').textContent = `${tx(UI.toc)} · ${bs.length} ${plural(UI.topics, bs.length)}`; $$('tt').textContent = tx(tab.t); $$('cs').textContent = tx(S.sj.t); $$('sx').textContent = bs.slice(0, 4).map(x => tx(x.t)).join(' · ') + (bs.length > 4 ? ' …' : ''); tint(tab.col); }
  else if (b) { $$('kick').textContent = `${tx(S.sj.t)} · ${tx(UI.ency)} · ${b.no}`; $$('tt').textContent = tx(b.t); $$('cs').textContent = tx(b.course.t); $$('sx').textContent = tx(b.s); tint(b.course.col); }
  else { $$('kick').textContent = `MatQalqon · ${tx(UI.ency)}`; $$('tt').textContent = tx(S.sj.t); $$('cs').textContent = `${S.books.length} ${plural(UI.topics, S.books.length)} · ${S.courses.length} ${plural(UI.parts, S.courses.length)}`; $$('sx').textContent = S.courses.map(c => tx(c.t)).join(' · '); tint(S.col); }
  const m = $$('mini'); m.querySelector('.cv').style.background = b ? b.course.col : S.col; m.querySelector('.cv').textContent = b ? b.ic : S.sj.ic;
  m.querySelector('b').textContent = b ? tx(b.t) : tx(S.sj.t) + ' · ' + tx(UI.ency); m.querySelector('small').textContent = b ? tx(b.course.t) + ' · ' + b.no : tx(UI.toc);
  const go = $$('miniGo'); go.textContent = !S.wantOpen ? tx(UI.open) : b ? tx(UI.go) : tx(UI.all); go.dataset.h = S.wantOpen && b ? b.h : '';
  $$('hint').textContent = tx(S.wantOpen ? UI.hint : UI.hintC); paintCtl();
  const R = $$('rule'); if (full || R.childElementCount !== S.n + 1) R.innerHTML = Array.from({ length: S.n }, (_, i) => { const x = i ? S.books[i - 1] : null, c = !x || i === 1 || S.books[i - 2].course.id !== x.course.id;
    return `<button data-k="${i}" class="${i === k ? 'on' : ''}${c ? ' c' : ''}" title="${esc(x ? tx(x.t) : tx(UI.toc))}"><i></i></button>`; }).join('') + '<em></em>';
  else R.querySelectorAll('button').forEach((x, i) => x.classList.toggle('on', i === k));
  const on = R.querySelector('button.on'), em = R.querySelector('em'); if (on && em) { em.textContent = b ? b.no : tx(UI.toc); em.style.top = (on.offsetTop + on.offsetHeight / 2) + 'px'; }
  document.title = 'MatQalqon — ' + tx(UI.ency) + ' · ' + tx(S.sj.t);
}
$$('miniGo').onclick = () => { const h = $$('miniGo').dataset.h; if (!S.wantOpen) openBook(); else if (h) location.href = h; else list(true); };
$$('rule').addEventListener('click', e => { const x = e.target.closest('button'); if (x) turnTo(+x.dataset.k); });
function bar() {
  $$('modes').innerHTML = [['list', '☰', UI.all], ['toc', '§', UI.toc], ['shut', S.wantOpen ? '✕' : '📖', S.wantOpen ? UI.close : UI.open]].map(([k, ic, t]) => `<button data-m="${k}" class="${k === 'list' && S.list ? 'on' : ''}">${ic}<span class="lbl">${esc(tx(t))}</span></button>`).join('');
  $$('subs').innerHTML = ENC.map(s => `<button data-s="${s.id}" class="${(S.flyOut ? S.next : S.subj) === s.id ? 'on' : ''}">${s.ic} ${esc(tx(s.t))}</button>`).join('');
  $$('langs').innerHTML = ['uz', 'ru', 'en'].map(l => `<button data-l="${l}" class="${l === LANG ? 'on' : ''}">${l.toUpperCase()}</button>`).join('');
}
document.getElementById('top').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.m === 'list') list(!S.list); else if (b.dataset.m === 'toc') { list(false); turnTo(0); } else if (b.dataset.m === 'shut') { list(false); S.wantOpen ? closeBook() : openBook(); }
  if (b.dataset.s) { list(false); switchTo(b.dataset.s); bar(); }
  if (b.dataset.l) { LANG = b.dataset.l; try { localStorage.setItem('matqalqon-lang', LANG); } catch (_) {} document.documentElement.lang = LANG; relabel(); }
});
function relabel() { for (const v of CACHE.values()) { v.t && v.t.dispose(); v.m && v.m.dispose(); } CACHE.clear(); const sp = S.spread; build(); S.spread = sp; showSpread(); bar(); ui(true); if (S.list) list(true); }
function list(on) {
  S.list = on; const L = $$('list'); L.classList.toggle('on', on); bar(); if (!on) return; let prev = null;
  L.innerHTML = `<button class="x" aria-label="✕">✕</button><header><b>${esc(tx(UI.all))}</b><span>${esc(tx(S.sj.t))} · ${esc(tx(UI.ency))} · ${S.books.length} ${esc(plural(UI.topics, S.books.length))}</span></header>`
    + S.books.map(b => { const h = b.course.id !== prev ? `<h4>${esc(b.course.ic || '')} ${esc(tx(b.course.t))}</h4>` : ''; prev = b.course.id;
      return h + `<button class="row${b.i + 1 === S.spread ? ' on' : ''}" data-k="${b.i + 1}"><b>${esc(b.no)}</b><span><i style="background:${b.course.col}"></i>${esc(tx(b.t))}</span><small>${esc(tx(UI.page))} ${2 * (b.i + 1) + 1}</small></button>`; }).join('');
  const r = L.querySelector('.row.on'); if (r) r.scrollIntoView({ block: 'center' });
}
$$('list').addEventListener('click', e => { if (e.target.closest('.x')) { list(false); return; } const r = e.target.closest('.row'); if (!r) return; list(false); turnTo(+r.dataset.k); });

// ---------- start: the subject and the page from the address (#bio or #bio/bot1.3) ----------
function fromHash() { const [sid, bid] = decodeURIComponent((location.hash || '').slice(1)).split('/'); const sj = ENC.find(s => s.id === sid) || ENC[0];
  S.spread = 0; load(sj.id); bar(); const k = bid ? sj.books.findIndex(b => b.id === bid) : -1; if (k >= 0) S.queue = k + 1;
  S.fly = -1; setTimeout(openBook, 650); }
addEventListener('hashchange', () => { const [sid] = (location.hash || '').slice(1).split('/'); if (sid && sid !== S.subj && !S.flyOut) switchTo(sid); });
size(); document.documentElement.lang = LANG;
(document.fonts && document.fonts.load ? Promise.all([document.fonts.load('700 40px Lora'), document.fonts.load('italic 500 40px Lora'), document.fonts.load('600 20px Outfit')]).catch(() => {}) : Promise.resolve()).then(() => {
  fromHash(); requestAnimationFrame(loop); if (window.MQLOAD) MQLOAD.done();
});
// for the browser checks
window.ENCYX = { S, ENC, turnTo, openBook, closeBook, switchTo, list,
  state: () => ({ subj: S.subj, n: S.n, spread: S.spread, open: +S.open.toFixed(2), flips: S.flips.length, tabs: B ? B.tabs.length : 0, fly: S.fly }),
  screen: (what) => { if (what === 'go') { const v = new THREE.Vector3(.02 + PW * .25, PH / 2 - (PY - 185) / PY * PH, PT).applyMatrix4(B.root.matrixWorld).project(cam), r = cvs.getBoundingClientRect(); return [r.left + (v.x + 1) / 2 * r.width, r.top + (1 - v.y) / 2 * r.height]; }
    const o = what === 'right' ? B.right.userData.page : what === 'left' ? B.left.userData.page : B.tabs[what]; scene.updateMatrixWorld();
    const v = new THREE.Vector3().setFromMatrixPosition(o.matrixWorld).project(cam), r = cvs.getBoundingClientRect(); return [r.left + (v.x + 1) / 2 * r.width, r.top + (1 - v.y) / 2 * r.height]; } };
