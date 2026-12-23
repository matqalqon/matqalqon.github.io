// ===== 32 interactive scenes, one per textbook section =====
import { COL, fmtN as F, simpson, compileFn, parseC } from './kit.js';

const tr = o => typeof o === 'string' ? o : (o[(window.MQ && window.MQ.lang()) || 'uz'] || o.uz);
const W = (uz, ru, en) => ({ uz, ru, en });
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const deg = Math.PI / 180;
export const SC = {};

// ---------- 1.1 complex numbers: step by step along the textbook plan, 2D first, then 3D ----------
// Exact forms for readouts (teacher review #9): 3, 1/2, √13, 2√3/3 rather than long decimals.
const gcd = (a, b) => b ? gcd(b, a % b) : a;
const sqf = M => { let k = 1; for (let d = 2; d * d <= M; d++) while (M % (d * d) === 0) { M /= d * d; k *= d; } return [k, M]; };   // M = k²·m
function exactSqrt(x2) {   // x2 ≥ 0 → '√13', '2√3', '5/2' or null
  for (const q of [1, 2, 3, 4, 5, 10]) { const M = x2 * q * q, R = Math.round(M); if (Math.abs(M - R) > 1e-7 || R > 100000) continue;
    const [k, m] = sqf(R), g = gcd(k, q), kk = k / g, qq = q / g;
    if (m === 1) return qq === 1 ? String(kk) : `${kk}/${qq}`;
    return (kk === 1 ? '' : kk) + '√' + m + (qq === 1 ? '' : '/' + qq); }
  return null; }
function exactNum(v) {
  if (Math.abs(v) < 1e-9) return '0'; const sg = v < 0 ? '−' : '', a = Math.abs(v);
  for (const q of [1, 2, 3, 4, 5, 10]) { const P = Math.round(a * q); if (Math.abs(a * q - P) < 1e-7) { const g = gcd(P, q); return sg + (q / g === 1 ? P / g : `${P / g}/${q / g}`); } }
  const e = exactSqrt(a * a); return e ? sg + e : sg + F(a, 3); }
function exactAng(rad) {   // in [0, 2π): multiples of π/12 as π-fractions, else degrees
  let d = rad / deg; d = ((d % 360) + 360) % 360; const k = Math.round(d / 15);
  if (Math.abs(d - 15 * k) < 1e-6) { if (k === 0 || k === 24) return '0'; const g = gcd(k, 12), p = k / g, q = 12 / g; return (p === 1 ? '' : p) + 'π' + (q === 1 ? '' : '/' + q) + ` (${15 * k}°)`; }
  return F(d, 2) + '°'; }
// arg z as the textbook writes it: π/3 for special angles, arctg(b/a) in the first quadrant, else degrees
function argTxt(a, b) {   // textbook formula (1.2): φ = arctg(b/a), π + arctg(b/a) or 2π + arctg(b/a), principal value 0 ≤ φ < 2π
  const f = Math.atan2(b, a), fp = f < 0 ? f + 2 * Math.PI : f, e = exactAng(fp); if (/π|^0$/.test(e) || Math.abs(a) < 1e-9) return e;
  const q = exactNum(Math.abs(b / a)), at = (window.MQ && window.MQ.lang()) === 'en' ? 'arctan' : 'arctg';
  if (/[√.,]/.test(q) || q.length > 6) return e; const neg = (a < 0) !== (b < 0) && Math.abs(b) > 1e-9;
  const core = `${at}(${neg ? '−' : ''}${q})`; return (a > 0 ? (b >= 0 ? core : `2π + ${core}`) : `π + ${core}`) + ` ≈ ${e}`; }
const cplx = (a, b) => { const A = exactNum(a), Bm = exactNum(Math.abs(b)); if (Math.abs(b) < 1e-9) return A; const bi = (Bm === '1' ? '' : /\//.test(Bm) ? `(${Bm})` : Bm) + 'i';   // (3/2)i, not 3/2i
  return Math.abs(a) < 1e-9 ? (b < 0 ? '−' : '') + bi : A + (b < 0 ? ' − ' : ' + ') + bi; };
// typed readouts: complex values, real values, angles (a bare number is degrees, as the readouts show angles)
const cIn = t => parseC(t), rIn = t => { const v = parseC(t); if (Math.abs(v.im) > 1e-9) throw 'real'; return v.re; };
const ANGX = /\s*\(\s*[-+−]?[\d.,]+\s*°\s*\)\s*$/;
const angIn = t => { const s = String(t).replace(/^[^=]*=/, '').replace(/≈.*$/, '').replace(ANGX, ''); return rIn(/π|pi|°|rad|arc|[a-z]\(/i.test(s) ? s : s + '°'); };
const hasI = t => /i/i.test(String(t).replace(/^[^=]*=/, '').replace(/arcsin|sin|pi/gi, ''));
const cl0 = v => Math.abs(v) < 1e-9 ? 0 : v, pol = (r, g) => ({ a: cl0(r * Math.cos(g)), b: cl0(r * Math.sin(g)) });
const near = (g, A) => g + 2 * Math.PI * Math.round((A - g) / (2 * Math.PI));   // the branch of an angle nearest to the current one
// 8 steps, one or more per textbook subsection (content/topics/sections.py 'st'): the left list and the theory sheet set 'st'
const CX_STEPS = ['1.1.1  z, z̄', '1.1.2  r, φ', '1.1.3  z₁ ± z₂', '1.1.4  z·w', '1.1.4  zⁿ', '1.1.4  ⁿ√z', '1.1.5  eⁱᵠ', '1.1.6  bⁱˣ'];
SC.complex = {
  cam: p => p.d ? [5.5, 6.5, 7.5] : [0, 14, 0.02], tgt: [0, 0, 0],
  params: [{ k: 'st', l: W("Qadam (reja)", 'Шаг (план)', 'Step (plan)'), min: 1, max: 8, step: 1, v: 1, opts: CX_STEPS },
           { k: 'd', l: W("Ko'rinish", 'Вид', 'View'), min: 0, max: 1, step: 1, v: 0, opts: ['2D', '3D'], view: true },
           { k: 'a', l: 'a = Re z', min: -4, max: 4, step: .1, v: 3, show: p => p.st !== 8 },
           { k: 'b', l: 'b = Im z', min: -4, max: 4, step: .1, v: 2, show: p => p.st !== 8 },
           { k: 'c', l: 'c = Re z₂', min: -4, max: 4, step: .1, v: -1, show: p => p.st === 3 },
           { k: 'dd', l: 'd = Im z₂', min: -4, max: 4, step: .1, v: 2, show: p => p.st === 3 },
           { k: 't', l: W('w ning burchagi θ, °', 'угол w: θ, °', 'angle of w: θ, °'), min: -180, max: 180, step: 1, v: 90, show: p => p.st === 4 },
           { k: 'n', l: 'n', min: 1, max: 8, step: 1, v: 3, show: p => p.st === 5 || p.st === 6 },
           { k: 'bb', l: W('asos b', 'основание b', 'base b'), min: .2, max: 5, step: .1, v: 2, show: p => p.st === 8 },
           { k: 'x', l: W('daraja x (bⁱˣ)', 'показатель x (bⁱˣ)', 'exponent x (bⁱˣ)'), min: -3, max: 3, step: .05, v: 1, show: p => p.st === 8 }],
  // what the play button animates depends on the step; with no k the stage spins
  get play() { return this._st === 4 ? { k: 't', from: -180, to: 180, dur: 10 } : this._st === 8 ? { k: 'x', from: -3, to: 3, dur: 9 } : this._st === 5 || this._st === 6 ? { k: 'n', from: 1, to: 8, dur: 8 } : {}; },
  // the textbook's explanation of each step, shown above the drawing (teacher review #5); keys = step
  notes: {
    1: { pg: 7, t: W("1.1.1 Kompleks sonning geometrik shakli", "1.1.1 Геометрическое изображение", "1.1.1 The geometric form"),
         d: W("$z=a+bi$ soni tekislikdagi $(a;\\,b)$ nuqta bilan tasvirlanadi: $Ox$ — haqiqiy o'q, $Oy$ — mavhum o'q. Qo'shma son $\\bar z=a-bi$ — $Ox$ ga nisbatan simmetrik nuqta, qarama-qarshi son $-z=-a-bi$.",
              "Число $z=a+bi$ изображается точкой $(a;\\,b)$ плоскости: $Ox$ — действительная ось, $Oy$ — мнимая. Сопряжённое $\\bar z=a-bi$ — точка, симметричная относительно $Ox$; противоположное $-z=-a-bi$.",
              "The number $z=a+bi$ is drawn as the point $(a,\\,b)$ of the plane: $Ox$ is the real axis, $Oy$ the imaginary axis. The conjugate $\\bar z=a-bi$ is the mirror point across $Ox$; the opposite number is $-z=-a-bi$.") },
    2: { pg: 9, t: W("1.1.2 Modul, argument, trigonometrik shakl", "1.1.2 Модуль, аргумент, тригонометрическая форма", "1.1.2 Modulus, argument, trigonometric form"),
         d: W("Modul $r=|z|=\\sqrt{a^2+b^2}$ — nuqtadan koordinata boshigacha masofa. Argument $\\varphi$ — $Ox$ dan vektorgacha burchak, $0\\le\\varphi<2\\pi$. $a=r\\cos\\varphi,\\ b=r\\sin\\varphi$, demak $z=r(\\cos\\varphi+i\\sin\\varphi)$.",
              "Модуль $r=|z|=\\sqrt{a^2+b^2}$ — расстояние от точки до начала координат. Аргумент $\\varphi$ — угол от $Ox$ до вектора, $0\\le\\varphi<2\\pi$. $a=r\\cos\\varphi,\\ b=r\\sin\\varphi$, значит $z=r(\\cos\\varphi+i\\sin\\varphi)$.",
              "The modulus $r=|z|=\\sqrt{a^2+b^2}$ is the distance from the point to the origin. The argument $\\varphi$ is the angle from $Ox$ to the vector, $0\\le\\varphi<2\\pi$. $a=r\\cos\\varphi,\\ b=r\\sin\\varphi$, so $z=r(\\cos\\varphi+i\\sin\\varphi)$.") },
    3: { pg: 11, t: W("1.1.3 Qo'shish va ayirish", "1.1.3 Сложение и вычитание", "1.1.3 Adding and subtracting"),
         d: W("$z_1+z_2=(a+c)+(b+d)i$ — vektorlar parallelogramm qoidasi bilan qo'shiladi. $z_1-z_2$ vektori $z_2$ dan $z_1$ ga boradi, uning uzunligi $|z_1-z_2|$ — ikki nuqta orasidagi masofa. Ikkala nuqtani suring.",
              "$z_1+z_2=(a+c)+(b+d)i$ — векторы складываются по правилу параллелограмма. Вектор $z_1-z_2$ идёт от $z_2$ к $z_1$, его длина $|z_1-z_2|$ — расстояние между точками. Потяните обе точки.",
              "$z_1+z_2=(a+c)+(b+d)i$: the vectors add by the parallelogram rule. The vector $z_1-z_2$ goes from $z_2$ to $z_1$; its length $|z_1-z_2|$ is the distance between the points. Drag both points.") },
    4: { pg: 13, t: W("1.1.4 Ko'paytirish — burish", "1.1.4 Умножение — поворот", "1.1.4 Multiplying is turning"),
         d: W("Trigonometrik shaklda ko'paytirishda modullar ko'paytiriladi, argumentlar qo'shiladi: $z_1z_2=r_1r_2\\big(\\cos(\\varphi_1+\\varphi_2)+i\\sin(\\varphi_1+\\varphi_2)\\big)$. $|w|=1$ bo'lsa, $z\\cdot w$ — $z$ ni $\\theta$ burchakka burish.",
              "При умножении в тригонометрической форме модули перемножаются, аргументы складываются: $z_1z_2=r_1r_2\\big(\\cos(\\varphi_1+\\varphi_2)+i\\sin(\\varphi_1+\\varphi_2)\\big)$. Если $|w|=1$, то $z\\cdot w$ — поворот $z$ на угол $\\theta$.",
              "In trigonometric form, moduli multiply and arguments add: $z_1z_2=r_1r_2\\big(\\cos(\\varphi_1+\\varphi_2)+i\\sin(\\varphi_1+\\varphi_2)\\big)$. If $|w|=1$, then $z\\cdot w$ turns $z$ by the angle $\\theta$.") },
    5: { pg: 14, t: W("1.1.4 Darajaga ko'tarish (Muavr)", "1.1.4 Возведение в степень (Муавр)", "1.1.4 Powers (De Moivre)"),
         d: W("Muavr formulasi: $z^n=r^n(\\cos n\\varphi+i\\sin n\\varphi)$ — modul $r^n$ ga, argument $n\\varphi$ ga teng. $r>1$ bo'lsa nuqtalar koordinata boshidan uzoqlashadi, $r<1$ bo'lsa yaqinlashadi, $r=1$ bo'lsa aylanada qoladi.",
              "Формула Муавра: $z^n=r^n(\\cos n\\varphi+i\\sin n\\varphi)$ — модуль $r^n$, аргумент $n\\varphi$. При $r>1$ точки удаляются от начала координат, при $r<1$ приближаются, при $r=1$ остаются на окружности.",
              "De Moivre's formula: $z^n=r^n(\\cos n\\varphi+i\\sin n\\varphi)$: the modulus is $r^n$, the argument $n\\varphi$. For $r>1$ the points move away from the origin, for $r<1$ they move in, for $r=1$ they stay on the circle.") },
    6: { pg: 15, t: W("1.1.4 Ildiz chiqarish", "1.1.4 Извлечение корня", "1.1.4 Roots"),
         d: W("$\\sqrt[n]{z}=\\sqrt[n]{r}\\left(\\cos\\frac{\\varphi+2k\\pi}{n}+i\\sin\\frac{\\varphi+2k\\pi}{n}\\right)$, $k=0,\\dots,n-1$: aniq $n$ ta ildiz, ular radiusi $\\sqrt[n]{r}$ bo'lgan aylanada muntazam $n$-burchak uchlarida yotadi.",
              "$\\sqrt[n]{z}=\\sqrt[n]{r}\\left(\\cos\\frac{\\varphi+2k\\pi}{n}+i\\sin\\frac{\\varphi+2k\\pi}{n}\\right)$, $k=0,\\dots,n-1$: ровно $n$ корней, они лежат в вершинах правильного $n$-угольника на окружности радиуса $\\sqrt[n]{r}$.",
              "$\\sqrt[n]{z}=\\sqrt[n]{r}\\left(\\cos\\frac{\\varphi+2k\\pi}{n}+i\\sin\\frac{\\varphi+2k\\pi}{n}\\right)$, $k=0,\\dots,n-1$: exactly $n$ roots, at the vertices of a regular $n$-gon on the circle of radius $\\sqrt[n]{r}$.") },
    7: { pg: 16, t: W("1.1.5 Ko'rsatkichli shakl. Eyler formulasi", "1.1.5 Показательная форма. Формула Эйлера", "1.1.5 Exponential form. Euler's formula"),
         d: W("Eyler formulasi: $e^{i\\varphi}=\\cos\\varphi+i\\sin\\varphi$, shuning uchun $z=re^{i\\varphi}$ — ko'rsatkichli shakl. 3D ko'rinishda balandlik $\\varphi$ ga teng: $\\varphi$ o'sganda nuqta birlik aylana ustida spiral bo'ylab ko'tariladi.",
              "Формула Эйлера: $e^{i\\varphi}=\\cos\\varphi+i\\sin\\varphi$, поэтому $z=re^{i\\varphi}$ — показательная форма. В 3D высота равна $\\varphi$: при росте $\\varphi$ точка поднимается по спирали над единичной окружностью.",
              "Euler's formula: $e^{i\\varphi}=\\cos\\varphi+i\\sin\\varphi$, so $z=re^{i\\varphi}$ is the exponential form. In 3D the height is $\\varphi$: as $\\varphi$ grows, the point climbs a helix above the unit circle.") },
    8: { pg: 17, t: W("1.1.6 Haqiqiy sonning kompleks darajasi", "1.1.6 Действительное число в комплексной степени", "1.1.6 A real number to a complex power"),
         d: W("$b^{ix}=e^{ix\\ln b}=\\cos(x\\ln b)+i\\sin(x\\ln b)$: nuqta birlik aylanada, burchagi $x\\ln b$. $b>1$ da $x$ o'sganda soat miliga teskari, $b<1$ da soat mili bo'yicha aylanadi; $b=1$ da joyida turadi. Ijro tugmasini bosing.",
              "$b^{ix}=e^{ix\\ln b}=\\cos(x\\ln b)+i\\sin(x\\ln b)$: точка на единичной окружности с углом $x\\ln b$. При $b>1$ с ростом $x$ она идёт против часовой стрелки, при $b<1$ — по часовой, при $b=1$ стоит на месте. Нажмите «Пуск».",
              "$b^{ix}=e^{ix\\ln b}=\\cos(x\\ln b)+i\\sin(x\\ln b)$: a point on the unit circle at the angle $x\\ln b$. For $b>1$ it turns anticlockwise as $x$ grows, for $b<1$ clockwise, and for $b=1$ it stays put. Press Play.") },
  },
  note(p) { return this.notes[p.st]; },
  init(K) {
    const { V } = K, u = this.u = .5, L = 4.6;
    K.floorGrid(-4 * u, 4 * u, -4 * u, 4 * u, u, -.002);
    const ax = (a, b, lab) => { const ar = K.arrow(COL.dark, .014); ar.userData.set(a, b); const l = K.label(lab, 'ax'); l.position.copy(b).add(b.clone().sub(a).normalize().multiplyScalar(.25)); };
    ax(V(-L * u, 0, 0), V(L * u, 0, 0), 'Re'); ax(V(0, -L * u, 0), V(0, L * u, 0), 'Im');
    for (let v = -4; v <= 4; v++) if (v) { K.label(String(v).replace('-', '−'), 'tk').position.copy(V(v * u, -.2, 0)); K.label(String(v).replace('-', '−') + 'i', 'tk').position.copy(V(-.25, v * u, 0)); }
    this.zAx = K.arrow(COL.dark, .012); this.zAx.userData.set(V(0, 0, 0), V(0, 0, 4.4)); this.zAxL = K.label('φ', 'ax'); this.zAxL.position.copy(V(0, 0, 4.7));
    // z itself
    this.zA = K.arrow(COL.pur, .035); this.zDot = K.sphere(.09, COL.pur); this.zl = K.label('z', 'pt pur');
    // 1.1.1 projections a, b and the conjugate
    this.pa = K.line(null, COL.pur, true); this.pb = K.line(null, COL.pur, true); this.la = K.label('a', 'pt pur'); this.lb = K.label('b', 'pt pur');
    this.cD = K.sphere(.07, COL.grey); this.cA = K.line(null, COL.grey, true); this.cl = K.label('z̄', 'pt');
    this.oD = K.sphere(.07, COL.grey); this.oA = K.line(null, COL.grey, true); this.ol = K.label('−z', 'pt');
    // 1.1.2 modulus circle and angle arc
    this.circ = K.line(null, COL.grey, true); this.arc = K.tube(null, COL.org, .022); this.lphi = K.label('φ', 'pt org'); this.lr = K.label('r', 'pt pur');
    // 1.1.3 a second number z₂, the sum (parallelogram) and the difference
    this.w2A = K.arrow(COL.teal, .03); this.w2D = K.sphere(.09, COL.teal); this.w2l = K.label('z₂', 'pt teal');
    this.sA = K.arrow(COL.org, .035); this.sD = K.sphere(.08, COL.org); this.sl = K.label('z₁+z₂', 'pt org');
    this.pg1 = K.line(null, COL.grey, true); this.pg2 = K.line(null, COL.grey, true);
    this.dfA = K.arrow(COL.pink, .025); this.dfl = K.label('', 'pt');
    // 1.1.4 multiplication: w on the unit circle, z·w
    this.unit = K.line(null, COL.teal, true); this.wA = K.arrow(COL.teal, .028); this.wl = K.label('w', 'pt teal');
    this.zwA = K.arrow(COL.org, .035); this.zwD = K.sphere(.08, COL.org); this.zwl = K.label('z·w', 'pt org'); this.arcT = K.tube(null, COL.teal, .02);
    // 1.1.4 powers
    this.spiral = K.tube(null, COL.org, .025); this.pw = []; for (let i = 0; i < 8; i++) { this.pw.push(K.sphere(.07, COL.org)); } this.pl = K.label('zⁿ', 'pt org'); this.far = K.label('', 'cap org');
    // 1.1.4 roots: n points on a circle, a regular n-gon
    this.rcirc = K.line(null, COL.grey, true); this.rpoly = K.line(null, COL.org); this.rt = []; this.rtl = [];
    for (let i = 0; i < 8; i++) { this.rt.push(K.sphere(.075, COL.org)); this.rtl.push(K.label('', 'pt org')); }
    // 1.1.5 Euler: e^{iφ} on the unit circle; in 3D it climbs a helix (height = φ)
    this.helix = K.tube(null, COL.teal, .03); this.hd = K.sphere(.08, COL.teal); this.drop = K.line(null, COL.teal, true); this.hl = K.label('eⁱᵠ', 'pt teal');
    this.cosL = K.line(null, COL.teal, true); this.sinL = K.line(null, COL.teal, true);
    // 1.1.6 b^{ix} on the unit circle, angle x·ln b
    this.bA = K.arrow(COL.org, .03); this.bD = K.sphere(.09, COL.org); this.bl = K.label('', 'pt org'); this.bArc = K.tube(null, COL.org, .02); this.bHx = K.tube(null, COL.org, .028); this.bDrop = K.line(null, COL.org, true);
  },
  update(K, p) {
    const { V } = K, u = this.u, st = this._st = p.st, a = p.a, b = p.b, r = Math.hypot(a, b), f = Math.atan2(b, a), fp = f < 0 ? f + 2 * Math.PI : f;
    const Z = V(a * u, b * u, 0), O = V(0, 0, 0), C = (R, A, h = 0) => V(R * u * Math.cos(A), R * u * Math.sin(A), h);
    const ring = (R, n = 120) => { const c = []; for (let i = 0; i <= n; i++) c.push(C(R, i / n * 2 * Math.PI)); return c; };
    const arcPts = (R, a0, a1, n = 48) => { const c = []; for (let i = 0; i <= n; i++) c.push(C(R, a0 + (a1 - a0) * i / n)); return c; };
    const vis = (on, ...o) => o.forEach(x => x.visible = on);
    this.zA.userData.set(O, Z); this.zDot.position.copy(Z); this.zl.position.copy(Z).add(V(.18, .18, .15));
    vis(st !== 8, this.zA, this.zDot, this.zl);   // after set(): an arrow's set() makes it visible again
    this.zl.userData.set((st === 3 ? 'z₁ = ' : 'z = ') + cplx(a, b));
    vis(!!p.d, this.zAx, this.zAxL); this.zAxL.userData.set(st === 8 ? 'x' : 'φ');
    // step 1
    vis(st === 1, this.pa, this.pb, this.la, this.lb, this.cD, this.cA, this.cl, this.oD, this.oA, this.ol);
    if (st === 1) { K.setLine(this.pa, [Z, V(a * u, 0, 0)]); K.setLine(this.pb, [Z, V(0, b * u, 0)]);
      this.la.position.copy(V(a * u, b >= 0 ? -.42 : .42, 0)); this.la.userData.set('a = ' + exactNum(a)); this.lb.position.copy(V(a >= 0 ? -.55 : .55, b * u, 0)); this.lb.userData.set('b = ' + exactNum(b));
      const Zc = V(a * u, -b * u, 0); this.cD.position.copy(Zc); K.setLine(this.cA, [O, Zc]); this.cl.position.copy(Zc).add(V(.18, -.18, .15)); this.cl.userData.set('z̄ = ' + cplx(a, -b));
      const Zo = V(-a * u, -b * u, 0); this.oD.position.copy(Zo); K.setLine(this.oA, [O, Zo]); this.ol.position.copy(Zo).add(V(-.2, -.2, .15)); this.ol.userData.set('−z = ' + cplx(-a, -b)); }
    // step 2
    vis(st === 2, this.circ, this.arc, this.lphi, this.lr);
    if (st === 2) { K.setLine(this.circ, ring(r)); const ra = Math.min(.9, r * .45);
      K.retube(this.arc, fp > .01 ? arcPts(ra, 0, fp) : null); this.lphi.position.copy(C(ra + .55, fp / 2)); this.lphi.userData.set('φ = ' + argTxt(a, b));
      this.lr.position.copy(V(a * u / 2, b * u / 2, 0).add(V(-.2 * Math.sin(f), .2 * Math.cos(f), .15))); this.lr.userData.set('r = ' + (exactSqrt(a * a + b * b) || F(r, 3))); }
    // step 3: z₂ = c + di, z₁ + z₂ (parallelogram), z₁ − z₂ drawn from z₂ to z₁
    vis(st === 3, this.w2A, this.w2D, this.w2l, this.sA, this.sD, this.sl, this.pg1, this.pg2, this.dfA, this.dfl);
    if (st === 3) { const c = p.c, d = p.dd, W2 = V(c * u, d * u, 0), S_ = V((a + c) * u, (b + d) * u, 0);
      this.w2A.userData.set(O, W2); this.w2D.position.copy(W2); this.w2l.position.copy(W2).add(V(.18, .18, .15)); this.w2l.userData.set('z₂ = ' + cplx(c, d));
      this.sA.userData.set(O, S_); this.sD.position.copy(S_); this.sl.position.copy(S_).add(V(.2, .2, .15)); this.sl.userData.set('z₁+z₂ = ' + cplx(a + c, b + d));
      K.setLine(this.pg1, [Z, S_]); K.setLine(this.pg2, [W2, S_]);
      const far = Math.hypot(a - c, b - d) > .05; this.dfA.visible = this.dfl.visible = far;
      if (far) { this.dfA.userData.set(W2, Z); this.dfl.position.copy(W2.clone().add(Z).multiplyScalar(.5)).add(V(.15, -.25, .15));
        this.dfl.userData.set('|z₁−z₂| = ' + (exactSqrt((a - c) ** 2 + (b - d) ** 2) || F(Math.hypot(a - c, b - d), 3))); } }
    // step 4: multiply by w = cos θ + i sin θ (|w| = 1): z turns by θ
    const th = p.t * deg; vis(st === 4, this.wA, this.wl, this.zwA, this.zwD, this.zwl, this.arcT); this.unit.visible = st === 4 || st === 7 || st === 8;
    if (this.unit.visible) K.setLine(this.unit, ring(1));
    if (st === 4) { const W_ = C(1, th), ZW = C(r, f + th);
      this.wA.userData.set(O, W_); this.wl.position.copy(W_).add(V(.15, .15, .15)); this.wl.userData.set('w = ' + cplx(Math.cos(th), Math.sin(th)));
      this.zwA.userData.set(O, ZW); this.zwD.position.copy(ZW); this.zwl.position.copy(ZW).add(V(.18, .18, .15)); this.zwl.userData.set('z·w = ' + cplx(r * Math.cos(f + th), r * Math.sin(f + th)));
      K.retube(this.arcT, Math.abs(th) > .01 && r > .05 ? arcPts(r * .7, f, f + th) : null); }
    // step 5: powers z, z², …, zⁿ (De Moivre); points outside the picture are hidden
    const lim = 4.6; vis(st === 5, this.spiral, this.pl, this.far);
    this.pw.forEach((m, i) => { const k = i + 1, R = Math.pow(r, k); m.visible = st === 5 && k <= p.n && R <= lim; if (m.visible) m.position.copy(C(R, k * f)); });
    if (st === 5) { const sp = []; for (let i = 0; i <= 80 * p.n; i++) { const t = 1 + (p.n - 1) * i / (80 * p.n), R = Math.pow(r, t); if (R > lim) break; sp.push(C(R, t * f)); }
      K.retube(this.spiral, p.n > 1 && sp.length > 1 ? sp : null); const Rn = Math.pow(r, p.n);
      this.pl.visible = Rn <= lim; this.pl.position.copy(C(Rn, p.n * f)).add(V(.18, -.18, .2)); this.pl.userData.set('z' + (p.n > 1 ? sup(p.n) : ''));
      this.far.position.copy(V(0, -4.4 * u, 0)); this.far.userData.set(Rn > lim ? tr(W(`|zⁿ| = ${F(Rn, 1)}: rasmdan tashqarida — |z| ni 1 ga yaqinroq qiling`, `|zⁿ| = ${F(Rn, 1)}: за рамкой рисунка — возьмите |z| ближе к 1`, `|zⁿ| = ${F(Rn, 1)}: outside the picture; make |z| closer to 1`)) : ''); }
    // step 6: the n roots of z, a regular n-gon on the circle of radius ⁿ√r
    vis(st === 6, this.rcirc, this.rpoly);
    const n = p.n, Rr = Math.pow(r, 1 / n), poly = [];
    this.rt.forEach((m, k) => { const on = st === 6 && k < n && r > 1e-9; m.visible = this.rtl[k].visible = on; if (!on) return; const A = (fp + 2 * k * Math.PI) / n, P_ = C(Rr, A);
      m.position.copy(P_); poly.push(P_); this.rtl[k].position.copy(C(Rr + .45, A)); this.rtl[k].userData.set('w' + '₀₁₂₃₄₅₆₇'[k]); });
    if (st === 6) { K.setLine(this.rcirc, ring(Rr)); K.setLine(this.rpoly, n > 1 && poly.length ? poly.concat([poly[0]]) : null); }
    // step 7: Euler, e^{iφ} = cos φ + i sin φ, with φ = arg z
    vis(st === 7, this.hd, this.hl, this.cosL, this.sinL); vis(st === 7 && !!p.d, this.helix, this.drop);
    if (st === 7) { const E = C(1, fp);
      K.setLine(this.cosL, [E, V(Math.cos(fp) * u, 0, 0)]); K.setLine(this.sinL, [E, V(0, Math.sin(fp) * u, 0)]);
      const hz = .65, top = C(1, fp, fp * hz);
      if (p.d) { const h = [], N = Math.max(2, Math.round(fp / deg / 4)); for (let i = 0; i <= N; i++) { const A = fp * i / N; h.push(C(1, A, A * hz)); }
        K.retube(this.helix, fp > .02 ? h : null); K.setLine(this.drop, [top, E]); }
      const P_ = p.d ? top : E; this.hd.position.copy(P_); this.hl.position.copy(P_).add(V(.2, .2, .2)); }
    // step 8: b^{ix} = cos(x ln b) + i sin(x ln b); in 3D the height is x
    vis(st === 8, this.bA, this.bD, this.bl, this.bArc); vis(st === 8 && !!p.d, this.bHx, this.bDrop);
    if (st === 8) { const A = p.x * Math.log(p.bb), hz = .7, E = C(1, A), top = C(1, A, p.x * hz);
      this.bA.userData.set(O, E); K.retube(this.bArc, Math.abs(A) > .01 ? arcPts(.55, 0, A, Math.max(8, Math.round(Math.abs(A) / deg / 4))) : null);
      if (p.d) { const h = [], N = 90; for (let i = 0; i <= N; i++) { const X = -3 + 6 * i / N; h.push(C(1, X * Math.log(p.bb), X * hz)); } K.retube(this.bHx, h); K.setLine(this.bDrop, [top, E]); }
      const P_ = p.d ? top : E; this.bD.position.copy(P_); this.bl.position.copy(P_).add(V(.2, .2, .2)); this.bl.userData.set(`bⁱˣ = ${F(p.bb, 1)}^(${F(p.x, 2)}i)`); }
  },
  // every readout can be typed (teacher review 2026-12-19): the 4th element turns the typed value back into the parameters
  read(p) { const a = p.a, b = p.b, r2 = a * a + b * b, r = Math.sqrt(r2), f = Math.atan2(b, a), fp = f < 0 ? f + 2 * Math.PI : f, R = exactSqrt(r2) || F(r, 3), FI = exactAng(fp), FS = FI.split(' ')[0];
    const keepR = v => { if (!(v >= 0)) throw 'neg'; return pol(v, r ? f : 0); }, keepF = g => pol(r || 1, g);   // a new modulus keeps the angle, a new angle keeps the modulus
    const zSet = t => { const z = cIn(t); return { a: z.re, b: z.im }; };
    if (p.st === 8) { const L = Math.log(p.bb), A = p.x * L, byL = () => { if (Math.abs(L) < 1e-9) throw 'b1'; return L; };
      return [['b', F(p.bb, 2), null, t => ({ bb: rIn(t) })], ['x', F(p.x, 2), null, t => ({ x: rIn(t) })], ['x·ln b', F(A, 3), null, t => ({ x: rIn(t) / byL() })],
        ['bⁱˣ = cos(x·ln b) + i·sin(x·ln b)', cplx(+Math.cos(A).toFixed(3), +Math.sin(A).toFixed(3)), null, t => { const w = cIn(t); return { x: near(Math.atan2(w.im, w.re), A) / byL() }; }], ['|bⁱˣ|', '1', null]]; }
    const rows = [[p.st === 3 ? 'z₁ = a + bi' : 'z = a + bi', cplx(a, b), null, zSet], ['a = Re z', exactNum(a), null, t => ({ a: rIn(t) })], ['b = Im z', exactNum(b), null, t => ({ b: rIn(t) })]];
    if (p.st === 1) rows.push(['z̄ = a − bi', cplx(a, -b), null, t => { const z = cIn(t); return { a: z.re, b: -z.im }; }], ['−z', cplx(-a, -b), null, t => { const z = cIn(t); return { a: -z.re, b: -z.im }; }]);
    if (p.st === 2) rows.push(['|z| = r = √(a² + b²)', R + (exactSqrt(r2) && !/^\d+$/.test(R) ? ' ≈ ' + F(r, 2) : ''), clamp(r / 5.7, 0, 1), t => keepR(rIn(t))], ['arg z = φ', argTxt(a, b), fp / (2 * Math.PI), t => keepF(angIn(t))],
      [W('trigonometrik shakl', 'тригонометрическая форма', 'trigonometric form'), `${R}(cos ${FS} + i sin ${FS})`, null, t => zSet(/π|pi|°|rad/i.test(t) ? t : String(t).replace(/(cos|sin)\s*(-?\d+(?:[.,]\d+)?)(?![\d.,])/g, '$1 $2°'))]);   // cos 60 means 60°
    if (p.st === 3) { const c = p.c, d = p.dd, D2 = (a - c) ** 2 + (b - d) ** 2;
      rows.push(['z₂ = c + di', cplx(c, d), null, t => { const z = cIn(t); return { c: z.re, dd: z.im }; }], ['z₁ + z₂', cplx(a + c, b + d), null, t => { const s = cIn(t); return { c: s.re - a, dd: s.im - b }; }],
        ['z₁ − z₂', cplx(a - c, b - d), null, t => { const s = cIn(t); return { c: a - s.re, dd: b - s.im }; }],
        ['|z₁ − z₂|', exactSqrt(D2) || F(Math.sqrt(D2), 3), null, t => { const L = rIn(t), D = Math.sqrt(D2); if (L < 0) throw 'neg'; const ux = D ? (a - c) / D : 1, uy = D ? (b - d) / D : 0; return { c: a - L * ux, dd: b - L * uy }; }],   // z₂ moves along the line through z₁
        ['z₁ · z₂', cplx(+(a * c - b * d).toFixed(4), +(a * d + b * c).toFixed(4)), null, t => { const q = cIn(t); if (!r2) throw 'z0'; return { c: (q.re * a + q.im * b) / r2, dd: (q.im * a - q.re * b) / r2 }; }]); }   // z₂ = (z₁z₂)/z₁
    if (p.st === 4) { const th = p.t * deg;
      rows.push(['w = cos θ + i sin θ', cplx(Math.cos(th), Math.sin(th)), null, t => { const w = hasI(t) ? cIn(t) : null; return { t: (w ? Math.atan2(w.im, w.re) : angIn(t)) / deg }; }], ['|z·w| = |z|·|w|', R, null, t => keepR(rIn(t))],
        ['arg(z·w) = φ + θ', exactAng(fp + th), null, t => ({ t: (((angIn(t) - fp) / deg + 180) % 360 + 360) % 360 - 180 })]); }
    if (p.st === 5) { const n = p.n;
      rows.push(['|zⁿ| = rⁿ', exactSqrt(Math.pow(r2, n)) || F(Math.pow(r, n), 3), clamp(Math.pow(r, n) / 4.6, 0, 1), t => keepR(Math.pow(rIn(t), 1 / n))], ['arg zⁿ = nφ', exactAng(n * fp), null, t => keepF(angIn(t) / n)],
        ['zⁿ', cplx(Math.pow(r, n) * Math.cos(n * f), Math.pow(r, n) * Math.sin(n * f)), null, t => { const q = cIn(t), g = Math.atan2(q.im, q.re); return pol(Math.pow(Math.hypot(q.re, q.im), 1 / n), (g < 0 ? g + 2 * Math.PI : g) / n); }]); }   // the principal root
    if (p.st === 6) { const n = p.n, Rr = Math.pow(r, 1 / n), Rt = exactSqrt(Math.pow(r2, 1 / n)) || F(Rr, 3);
      rows.push(['ⁿ√r', Rt, null, t => keepR(Math.pow(rIn(t), n))], ['(φ + 2kπ)/n, k = 0', exactAng(fp / n), null, t => keepF(angIn(t) * n)], [W('qadam 2π/n', 'шаг 2π/n', 'step 2π/n'), exactAng(2 * Math.PI / n), null, t => ({ n: 2 * Math.PI / angIn(t) })]);
      for (let k = 0; k < Math.min(n, 3); k++) { const A = (fp + 2 * k * Math.PI) / n; rows.push(['w' + '₀₁₂'[k], cplx(+(Rr * Math.cos(A)).toFixed(3), +(Rr * Math.sin(A)).toFixed(3)), null, t => { const q = cIn(t); return pol(Math.pow(Math.hypot(q.re, q.im), n), Math.atan2(q.im, q.re) * n); }]); } }   // z = wₖⁿ
    if (p.st === 7) rows.push(['eⁱᵠ = cos φ + i sin φ', cplx(Math.cos(fp), Math.sin(fp)), null, t => { const w = hasI(t) ? cIn(t) : null; return keepF(w ? Math.atan2(w.im, w.re) : angIn(t)); }], ['z = r·eⁱᵠ', `${R}·e^(i·${FS})`, null, zSet]);
    return rows; }
};
const sup = n => String(n).split('').map(d => '⁰¹²³⁴⁵⁶⁷⁸⁹'[d]).join('');

// ---------- 2.1 sequence limit with epsilon band; the sequence can be typed (teacher review #8) ----------
SC.seq = {
  cam: [0.5, 2.2, 10.5], tgt: [0, .9, 0],
  // formula: a text box above the sliders; presets are buttons. setFormula() is called by app.js with a checked function.
  formula: { v: '1 + 1,5*(-1)^n/n', l: 'aₙ =', presets: ['1 + 1,5*(-1)^n/n', '1/n', '(n+1)/n', 'n/(2n+1)', '(1+1/n)^n', 'sin(n)/n', '(-1)^n'] },
  params: [{ k: 'e', l: 'ε', min: .01, max: 1.2, step: .01, v: .4 }, { k: 'N', l: W('hadlar soni', 'число членов', 'terms shown'), min: 10, max: 60, step: 1, v: 40 }],
  play: { k: 'e', from: 1.2, to: .01, dur: 7, ease: 'exp' },
  setFormula(f, text) { this.f = f; this.ftext = text; this.study(); },
  study() {   // the limit, if there is one: a(10⁶) ≈ a(10⁶+1) ≈ a(10⁵)
    const f = this.f, A = f(1e6), B = f(1e6 + 1), C = f(1e5);
    this.conv = [A, B, C].every(isFinite) && Math.abs(A - B) < 1e-4 && Math.abs(A - C) < .01 * Math.max(1, Math.abs(A));
    let L = A; if (this.conv) { const R = Math.round(L * 1000) / 1000; if (Math.abs(L - Math.round(L)) < 2e-3) L = Math.round(L); else if (Math.abs(L - R) < 1e-4) L = R; }
    this.L = this.conv ? L : NaN;
  },
  Nof(e) {   // last n ≤ 20000 with |aₙ − L| ≥ ε
    if (!this.conv) return NaN; let last = 0; for (let n = 1; n <= 20000; n++) if (!(Math.abs(this.f(n) - this.L) < e)) last = n; return last; },
  init(K, P) {
    if (!this.f) this.setFormula(compileFn(this.formula.v), this.formula.v);
    this.sx = 8 / 60; this.x0 = -4;
    const vals = []; for (let n = 1; n <= 60; n++) { const v = this.f(n); if (isFinite(v)) vals.push(v); }
    if (this.conv) vals.push(this.L - .3, this.L + .3);
    let lo = Math.min(0, ...vals), hi = Math.max(0, ...vals); if (hi - lo < 1) hi = lo + 1; const pad = (hi - lo) * .12; lo -= pad; hi += pad;
    this.lo = lo; this.hi = hi; this.sy = 3.6 / (hi - lo);
    K.axes2({ x: [0, 8.4], y: [lo, hi], sx: 1, sy: this.sy, ticks: false, lx: 'n', ly: 'aₙ', ox: 0 }).position.x = this.x0;
    this.band = K.box(COL.teal, { transparent: true, opacity: .16, depthWrite: false });
    this.lim = K.line(null, COL.teal, true); this.ll = K.label('', 'pt teal');
    this.balls = [];
    for (let i = 0; i < 60; i++) { this.balls.push(K.sphere(.07, COL.org)); }
    this.stem = K.add(new K.THREE.LineSegments(new K.THREE.BufferGeometry(), new K.THREE.LineBasicMaterial({ color: 0x9aa3b5 }))); this.nl = K.line(null, COL.pur, true); this.nlab = K.label('N', 'pt pur');
  },
  update(K, p) {
    const { P } = K, X = n => this.x0 + n * this.sx, Y = v => v * this.sy, L = this.L, ok = this.conv;
    [this.band, this.lim, this.ll, this.nl, this.nlab].forEach(o => o.visible = ok);
    if (ok) { this.band.scale.set(8.2, Math.max(.002, Y(2 * p.e)), 1.2); this.band.position.set(this.x0 + 4.1, Y(L), 0);
      K.setLine(this.lim, [P(this.x0, Y(L)), P(this.x0 + 8.2, Y(L))]); this.ll.position.copy(P(this.x0 + 8.6, Y(L))); this.ll.userData.set('a = ' + F(L, 3)); }
    const Ne = this.Nof(p.e), seg = [];
    this.balls.forEach((b, i) => { const n = i + 1, v = this.f(n); b.visible = n <= p.N && isFinite(v) && v >= this.lo && v <= this.hi; if (!b.visible) return;
      b.position.copy(P(X(n), Y(v))); b.material = K.mat(ok && n > Ne ? COL.teal : COL.org); seg.push(P(X(n), Y(Math.max(this.lo, Math.min(this.hi, 0)))), P(X(n), Y(v))); });
    this.stem.geometry.dispose(); this.stem.geometry = new K.THREE.BufferGeometry().setFromPoints(seg);
    if (ok) { const xn = X(Math.min(Ne, 60) + .5); K.setLine(this.nl, [P(xn, Y(this.lo)), P(xn, Y(this.hi))]); this.nlab.position.copy(P(xn, Y(this.hi) + .2)); this.nlab.userData.set('N = ' + (Ne > 60 ? Ne + ' →' : Ne)); }
  },
  read(p) {
    const ft = 'aₙ = ' + this.ftext;
    if (!this.conv) return [[ft, '', null], [W('limit', 'предел', 'limit'), W("yo'q (yaqinlashmaydi)", 'нет (расходится)', 'none (diverges)'), null], ['ε', F(p.e), p.e / 1.2]];
    const Ne = this.Nof(p.e);
    return [[ft, '', null], ['lim aₙ = a', F(this.L, 4), null], ['ε', F(p.e), p.e / 1.2], ['N(ε)', Ne >= 20000 ? '> 20000' : String(Ne), clamp(Ne / 60, 0, 1)],
      [W('n > N da |aₙ − a| < ε', 'при n > N |aₙ − a| < ε', 'for n > N, |aₙ − a| < ε'), '✓', null]]; }
};

// ---------- 2.2 remarkable limits: sin x / x and (1+x)^(1/x) ----------
SC.remark = {
  cam: [1.5, 3.2, 11], tgt: [0, 1.2, -1.2],
  params: [{ k: 'x', l: 'x', min: .01, max: 3, step: .01, v: 1.5 }],
  play: { k: 'x', from: 3, to: .01, dur: 7, ease: 'exp' },
  init(K) {
    const { P } = K; this.sy = 1.6;
    K.axes2({ x: [-6.5, 6.8], y: [-.5, 1.6], sy: this.sy, ticks: false, lx: 'x', ly: 'y' });
    K.tube(K.sample(x => Math.sin(x) / x, -6.3, 6.3, 300, (x, y) => P(x, y * this.sy)).flat(), COL.teal, .035);
    this.h1 = K.hollow(.1, COL.teal); this.h1.position.copy(P(0, this.sy));
    this.a1 = K.sphere(.09, COL.org); this.a2 = K.sphere(.09, COL.org); this.l1 = K.label('', 'pt teal');
    K.label('y = sin x / x', 'cap teal').position.copy(P(4, 1.2 * this.sy));
    const d = -3.2; this.d = d;
    K.axes2({ x: [-1, 4], y: [0, 3.4], d, ticks: false, lx: 'x', ly: 'y' });
    K.tube(K.sample(x => Math.pow(1 + x, 1 / x), -.9, 3.8, 300, (x, y) => P(x, y, d), 3.3)[0], COL.pur, .035);
    K.line([P(-1, Math.E, d), P(4, Math.E, d)], COL.pur, true); K.label('e ≈ 2,718', 'pt pur').position.copy(P(4.4, Math.E, d));
    this.h2 = K.hollow(.1, COL.pur); this.h2.position.copy(P(0, Math.E, d));
    this.b1 = K.sphere(.09, COL.org); this.l2 = K.label('', 'pt pur');
    K.label('y = (1 + x)^(1/x)', 'cap pur').position.copy(P(2.6, 1.3, d));
  },
  update(K, p) {
    const { P } = K, x = p.x, v = Math.sin(x) / x, w = Math.pow(1 + x, 1 / x);
    this.a1.position.copy(P(x, v * this.sy)); this.a2.position.copy(P(-x, v * this.sy));
    this.l1.position.copy(P(x + .2, v * this.sy + .35)); this.l1.userData.set(F(v, 4));
    this.b1.position.copy(P(x, w, this.d)); this.l2.position.copy(P(x + .2, w + .35, this.d)); this.l2.userData.set(F(w, 4));
  },
  read(p) { const x = p.x, v = Math.sin(x) / x, w = Math.pow(1 + x, 1 / x);
    return [['x', F(x, 3), x / 3], ['sin x / x', F(v, 5), v], ['(1 + x)^(1/x)', F(w, 5), (w - 1) / 1.72], ['e', '2,71828', 1]]; }
};

// ---------- 2.3 infinitesimals: zoom into x = 0 ----------
SC.infsmall = {
  cam: [2.5, 2.5, 9.5], tgt: [0, 0, -.8],
  params: [{ k: 's', l: W('kattalashtirish', 'увеличение', 'zoom'), min: 0, max: 1, step: .01, v: .2 }],
  play: { k: 's', dur: 8 },
  init(K) {
    K.axes2({ x: [-3.4, 3.6], y: [-3.4, 3.6], ticks: false, lx: 'x', ly: 'y' });
    this.F = [[x => x, COL.dark, 'x'], [Math.sin, COL.teal, 'sin x'], [Math.tan, COL.org, W('tg x', 'tg x', 'tan x')], [x => Math.log(1 + x), COL.pur, 'ln(1+x)'],
              [x => Math.exp(x) - 1, COL.blue, 'eˣ − 1'], [x => 1 - Math.cos(x), COL.pink, '1 − cos x']];
    this.m = this.F.map(([, c], i) => K.multi(c, i ? .03 : .02)); this.lb = this.F.map(([, c, t]) => K.label(tr(t), 'pt'));
    this.wl = K.label('', 'cap');
  },
  w(p) { return 1.5 * Math.pow(.02, p.s); },
  update(K, p) {
    const w = this.w(p), sc = 3 / w;
    this.F.forEach(([f, c], i) => {
      const d = -i * .35;
      this.m[i].userData.set(K.sample(f, -w, w, 160, (x, y) => K.P(x * sc, y * sc, d), 1e3).map(s => s.filter(q => Math.abs(q.y) <= 3.4)));
      const y = f(w) * sc; this.lb[i].position.copy(K.P(3.15, clamp(y, -3.3, 3.3) + (i % 2 ? .18 : -.18), d)); this.lb[i].element.style.color = '#' + c.toString(16).padStart(6, '0');
    });
    this.wl.position.copy(K.P(-2.4, 3.3)); this.wl.userData.set('|x| ≤ ' + F(w, 3));
  },
  read(p) { const w = this.w(p);
    return [[W('oyna: |x| ≤', 'окно: |x| ≤', 'window: |x| ≤'), F(w, 3), 1 - p.s], ['sin x / x', F(Math.sin(w) / w, 4), Math.sin(w) / w], [W('tg x / x', 'tg x / x', 'tan x / x'), F(Math.tan(w) / w, 4), clamp(Math.tan(w) / w / 1.5, 0, 1)],
      ['ln(1+x) / x', F(Math.log(1 + w) / w, 4), Math.log(1 + w) / w], ['(1 − cos x) / x²', F((1 - Math.cos(w)) / (w * w), 4), (1 - Math.cos(w)) / (w * w) * 2]]; }
};

// ---------- 2.4 continuity and the three kinds of discontinuity ----------
SC.cont = {
  cam: [1.6, 1.8, 9.5], tgt: [1, .6, 0],
  params: [{ k: 't', l: W('uzilish turi', 'тип разрыва', 'kind'), min: 0, max: 2, step: 1, v: 1, opts: [W('bartaraf', 'устранимый', 'removable'), W('I tur', 'I рода', '1st kind'), W('II tur', 'II рода', '2nd kind')] },
           { k: 'd', l: W('x dan 1 gacha', 'от x до 1', 'distance to 1'), min: .01, max: 1.5, step: .01, v: .8 }],
  play: { k: 'd', from: 1.5, to: .01, dur: 6, ease: 'exp' },
  f(t, x) { if (t === 0) return x + 1; if (t === 1) return x < 1 ? .6 * x : .6 * x + 1.5; return 1 / (x - 1); },
  init(K) {
    K.axes2({ x: [-2, 4.2], y: [-3.4, 3.6], ticks: true, lx: 'x', ly: 'y' });
    this.c = K.multi(COL.teal, .04); this.h1 = K.hollow(.1, COL.teal); this.h2 = K.hollow(.1, COL.teal); this.s1 = K.sphere(.08, COL.teal);
    this.L = K.sphere(.1, COL.org); this.R = K.sphere(.1, COL.pur); this.lL = K.label('', 'pt org'); this.lR = K.label('', 'pt pur');
    this.v = K.line([K.P(1, -3.4), K.P(1, 3.6)], COL.grey, true); K.label('x = 1', 'tk').position.copy(K.P(1.2, -3.2));
  },
  update(K, p) {
    const { P } = K, t = p.t, f = x => this.f(t, x);
    const a = K.sample(f, -2, .9999, 120, (x, y) => P(x, y), 3.4), b = K.sample(f, 1.0001, 4, 120, (x, y) => P(x, y), 3.4);
    this.c.userData.set([...a, ...b]);
    this.h1.visible = t !== 2; this.h2.visible = t === 1; this.s1.visible = t === 1;
    if (t === 0) this.h1.position.copy(P(1, 2));
    if (t === 1) { this.h1.position.copy(P(1, .6)); this.s1.position.copy(P(1, 2.1)); this.h2.visible = false; }
    const xl = 1 - p.d, xr = 1 + p.d, yl = clamp(f(xl), -3.3, 3.5), yr = clamp(f(xr), -3.3, 3.5);
    this.L.position.copy(P(xl, yl)); this.R.position.copy(P(xr, yr));
    this.lL.position.copy(P(xl - .25, yl + .35)); this.lL.userData.set(F(f(xl), 2)); this.lR.position.copy(P(xr + .25, yr + .35)); this.lR.userData.set(F(f(xr), 2));
  },
  read(p) { const f = x => this.f(p.t, x), L = [[2, 2], [.6, 2.1], [-Infinity, Infinity]][p.t];
    return [['f(1 − d)', F(f(1 - p.d), 3), null], ['f(1 + d)', F(f(1 + p.d), 3), null], ['f(1 − 0)', F(L[0], 2), null], ['f(1 + 0)', F(L[1], 2), null],
      [W('xulosa', 'вывод', 'verdict'), tr([W('bartaraf qilinadigan', 'устранимый', 'removable'), W('I tur — sakrash', 'I рода — скачок', 'jump (1st kind)'), W('II tur — cheksiz', 'II рода — бесконечный', 'infinite (2nd kind)')][p.t]), null]]; }
};

// ---------- 2.5 derivative: secant -> tangent, slope graph behind ----------
const fd = x => .2 * x * x * x - x + 1, fd1 = x => .6 * x * x - 1;
SC.deriv = {
  cam: [3.5, 3.2, 10.5], tgt: [0, 1, -1.2],
  params: [{ k: 'x0', l: 'x₀', min: -2.5, max: 2.5, step: .01, v: 1.2 }, { k: 'h', l: 'Δx', min: .02, max: 2, step: .01, v: 1.5 }],
  play: { k: 'h', from: 2, to: .02, dur: 6, ease: 'exp' },
  init(K) {
    const { P } = K; this.d = -3;
    K.axes2({ x: [-3.2, 3.4], y: [-1.8, 4], ticks: true, lx: 'x', ly: 'y' });
    K.tube(K.sample(fd, -3, 3, 200, (x, y) => P(x, y))[0], COL.teal, .04); K.label('y = f(x)', 'cap teal').position.copy(P(-2.6, 3.4));
    this.sec = K.tube(null, COL.org, .022); this.tan = K.tube(null, COL.pur, .022);
    this.A = K.sphere(.09, COL.dark); this.B = K.sphere(.09, COL.org);
    this.dx = K.line(null, COL.org, true); this.dy = K.line(null, COL.org, true); this.ldx = K.label('Δx', 'pt org'); this.ldy = K.label('Δy', 'pt org');
    K.axes2({ x: [-3.2, 3.4], y: [-1.5, 4], d: this.d, ticks: false, lx: 'x', ly: "f′" });
    K.tube(K.sample(fd1, -3, 3, 200, (x, y) => P(x, y, this.d), 4)[0], COL.blue, .035); K.label("y = f′(x)", 'cap blue').position.copy(P(2.2, 3.6, this.d));
    this.D = K.sphere(.09, COL.blue); this.link = K.line(null, COL.blue, true);
  },
  update(K, p) {
    const { P } = K, x0 = p.x0, h = p.h, x1 = x0 + h, y0 = fd(x0), y1 = fd(x1), m = (y1 - y0) / h, k = fd1(x0);
    this.A.position.copy(P(x0, y0)); this.B.position.copy(P(x1, y1));
    const L = s => [P(x0 - 2.2, y0 - 2.2 * s), P(x0 + 2.2, y0 + 2.2 * s)];
    K.retube(this.sec, L(m)); K.retube(this.tan, L(k));
    K.setLine(this.dx, [P(x0, y0), P(x1, y0)]); K.setLine(this.dy, [P(x1, y0), P(x1, y1)]);
    this.ldx.position.copy(P(x0 + h / 2, y0 - .25)); this.ldy.position.copy(P(x1 + .3, (y0 + y1) / 2));
    this.D.position.copy(P(x0, clamp(k, -1.5, 4), this.d)); K.setLine(this.link, [P(x0, y0), P(x0, clamp(k, -1.5, 4), this.d)]);
  },
  read(p) { const y0 = fd(p.x0), m = (fd(p.x0 + p.h) - y0) / p.h, k = fd1(p.x0);
    return [['f(x) = 0,2x³ − x + 1', '', null], ['Δy / Δx', F(m, 4), null], ["f′(x₀)", F(k, 4), null], ['|Δy/Δx − f′|', F(Math.abs(m - k), 4), clamp(Math.abs(m - k) / 3, 0, 1)]]; }
};

// ---------- 2.6 Lagrange mean value theorem ----------
const fl = x => .25 * x * x * x - x, fl1 = x => .75 * x * x - 1;
SC.lagrange = {
  cam: [1, 1.5, 9.5], tgt: [0, 0, 0],
  params: [{ k: 'a', l: 'a', min: -3, max: -.2, step: .01, v: -2.6 }, { k: 'b', l: 'b', min: .3, max: 3, step: .01, v: 2.2 }],
  play: { k: 'b', dur: 7 },
  init(K) {
    const { P } = K; K.axes2({ x: [-3.4, 3.6], y: [-3.2, 3.4], ticks: true, lx: 'x', ly: 'y' });
    K.tube(K.sample(fl, -3.2, 3.2, 200, (x, y) => P(x, y), 3.3).flat(), COL.teal, .04);
    this.ch = K.tube(null, COL.org, .025); this.A = K.sphere(.09, COL.org); this.B = K.sphere(.09, COL.org);
    this.t = [K.tube(null, COL.pur, .025), K.tube(null, COL.pur, .025)]; this.c = [K.sphere(.09, COL.pur), K.sphere(.09, COL.pur)];
    this.cl = [K.label('c', 'pt pur'), K.label('c', 'pt pur')]; this.la = K.label('A', 'pt org'); this.lb = K.label('B', 'pt org');
  },
  cs(p) { const s = (fl(p.b) - fl(p.a)) / (p.b - p.a), r = Math.sqrt((s + 1) / .75); return { s, cs: [r, -r].filter(c => c > p.a && c < p.b) }; },
  update(K, p) {
    const { P } = K, { s, cs } = this.cs(p);
    this.A.position.copy(P(p.a, fl(p.a))); this.B.position.copy(P(p.b, fl(p.b))); this.la.position.copy(P(p.a - .2, fl(p.a) + .3)); this.lb.position.copy(P(p.b + .2, fl(p.b) + .3));
    K.retube(this.ch, [P(p.a, fl(p.a)), P(p.b, fl(p.b))]);
    [0, 1].forEach(i => { const c = cs[i]; const on = c !== undefined; this.t[i].visible = this.c[i].visible = on; this.cl[i].visible = on; if (!on) return;
      const y = fl(c); K.retube(this.t[i], [P(c - 1.4, y - 1.4 * s), P(c + 1.4, y + 1.4 * s)]); this.c[i].position.copy(P(c, y)); this.cl[i].position.copy(P(c, y - .35)); });
  },
  read(p) { const { s, cs } = this.cs(p);
    return [['f(x) = 0,25x³ − x', '', null], ['(f(b) − f(a)) / (b − a)', F(s, 3), null], ['c', cs.map(c => F(c, 3)).join('; ') || '—', null], ["f′(c)", cs.length ? F(fl1(cs[0]), 3) : '—', null]]; }
};

// ---------- 2.7 L'Hopital: chord slope f/g vs tangent slope f'/g' ----------
const lf = t => Math.exp(t) - 1, lg = t => Math.log(1 + 2 * t), lf1 = t => Math.exp(t), lg1 = t => 2 / (1 + 2 * t);
SC.lhopital = {
  cam: [5, 3.2, 8.5], tgt: [0.3, 1.2, -1.2],
  params: [{ k: 't', l: 't', min: .01, max: 1.4, step: .01, v: 1 }],
  play: { k: 't', from: 1.4, to: .01, dur: 6, ease: 'exp' },
  init(K) {
    const { P } = K;
    K.axes2({ x: [-.3, 1.8], y: [-.3, 3.4], sx: 1.6, ticks: false, lx: 'g(t)', ly: 'f(t)' });
    const pts = []; for (let i = 0; i <= 120; i++) { const t = 1.4 * i / 120; pts.push(P(lg(t) * 1.6, lf(t))); }
    K.tube(pts, COL.teal, .035); K.label('(g(t), f(t))', 'cap teal').position.copy(P(1.4, 3.3));
    this.ch = K.tube(null, COL.org, .022); this.tg = K.tube(null, COL.pur, .022); this.Q = K.sphere(.09, COL.dark);
    K.line([P(0, 0), P(2.8, 2.8 * .5 / 1.6)], COL.grey, true); K.label('k = 1/2', 'pt').position.copy(P(3, 2.8 * .5 / 1.6));
    const d = -3; this.d = d;
    K.axes2({ x: [-.2, 1.6], y: [-.3, 3.4], d, sx: 2, ticks: false, lx: 't', ly: 'y' });
    K.tube(K.sample(lf, 0, 1.4, 80, (t, y) => P(t * 2, y, d))[0], COL.org, .03); K.tube(K.sample(lg, 0, 1.4, 80, (t, y) => P(t * 2, y, d))[0], COL.blue, .03);
    K.label('f(t) = eᵗ − 1', 'cap org').position.copy(P(2.2, 3.2, d)); K.label('g(t) = ln(1 + 2t)', 'cap blue').position.copy(P(3.2, 1.3, d));
    this.v = K.line(null, COL.dark, true);
  },
  update(K, p) {
    const { P } = K, t = p.t, g = lg(t), f = lf(t), q = P(g * 1.6, f), k = lf1(t) / lg1(t) / 1.6;
    this.Q.position.copy(q); K.retube(this.ch, [P(0, 0), q.clone().multiplyScalar(1.25)]);
    K.retube(this.tg, [P(g * 1.6 - .9, f - .9 * k), P(g * 1.6 + .9, f + .9 * k)]);
    K.setLine(this.v, [P(t * 2, 0, this.d), P(t * 2, Math.max(f, g), this.d)]);
  },
  read(p) { const t = p.t;
    return [['t', F(t, 3), t / 1.4], ['f / g', F(lf(t) / lg(t), 4), null], ["f′ / g′", F(lf1(t) / lg1(t), 4), null], ['lim', '1/2', .5]]; }
};

// ---------- 2.8 studying a function: f, f', f'' as layers ----------
const s0 = x => x * x * x - 3 * x, s1 = x => 3 * x * x - 3, s2 = x => 6 * x;
SC.study = {
  cam: [7, 4.5, 7.5], tgt: [0, .3, -2.4],
  params: [{ k: 'x', l: 'x', min: -2.2, max: 2.2, step: .01, v: -.6 }],
  play: { k: 'x', dur: 8 },
  init(K) {
    const { P } = K; this.L = [[s0, .5, 0, 'f', COL.teal], [s1, .3, -2.4, "f′", COL.org], [s2, .22, -4.8, "f″", COL.pur]];
    this.L.forEach(([f, s, d, n, c]) => { K.axes2({ x: [-2.5, 2.6], y: [-3, 3], d, ticks: false, lx: 'x', ly: n });
      K.tube(K.sample(f, -2.3, 2.3, 200, (x, y) => P(x, y * s, d), 30)[0], c, .035); });
    [[-1, 2, 'max'], [1, -2, 'min']].forEach(([x, y, t]) => { K.sphere(.09, COL.red).position.copy(P(x, y * .5)); K.label(t, 'pt red').position.copy(P(x, y * .5 + (y > 0 ? .35 : -.35))); });
    K.sphere(.08, COL.gold).position.copy(P(0, 0)); K.label(tr(W('egilish', 'перегиб', 'inflection')), 'pt gold').position.copy(P(.55, -.25));
    [-1, 1].forEach(x => K.sphere(.07, COL.org).position.copy(P(x, 0, -2.4))); K.sphere(.07, COL.pur).position.copy(P(0, 0, -4.8));
    this.dots = this.L.map(([, , , , c]) => K.sphere(.1, c)); this.bar = K.tube(null, COL.dark, .012);
  },
  update(K, p) {
    const { P } = K, x = p.x; const ps = this.L.map(([f, s, d]) => P(x, f(x) * s, d));
    this.dots.forEach((m, i) => m.position.copy(ps[i])); K.retube(this.bar, [P(x, 0, .3), P(x, 0, -5.1)]);
  },
  read(p) { const x = p.x, a = s1(x), b = s2(x);
    return [['f(x) = x³ − 3x', F(s0(x), 3), null], ["f′(x)", F(a, 3), null], ["f″(x)", F(b, 3), null],
      [W('holat', 'состояние', 'state'), tr(a > 1e-9 ? W("o'sadi", 'растёт', 'increasing') : a < -1e-9 ? W('kamayadi', 'убывает', 'decreasing') : W('statsionar', 'стационарная', 'stationary')) + ', ' + tr(b > 0 ? W('botiq ∪', 'выпукла вниз ∪', 'concave up ∪') : b < 0 ? W('qavariq ∩', 'выпукла вверх ∩', 'concave down ∩') : W('egilish', 'перегиб', 'inflection')), null]]; }
};

// ---------- 2.9 Lagrange interpolation / Shamir secret sharing ----------
SC.interp = {
  cam: [3.5, 3.5, 10], tgt: [1.5, 1.4, -1.5],
  params: [{ k: 'np', l: W('tugunlar soni', 'число узлов', 'nodes'), min: 2, max: 4, step: 1, v: 4 }].concat([0, 1, 2, 3].map(i => ({ k: 'y' + i, l: 'y' + '₀₁₂₃'[i], min: -1, max: 3.5, step: .05, v: [1.2, 2.6, .8, 2.2][i] }))),
  play: { k: 'y1', from: -1, to: 3.5, dur: 6 },   // np nodes x = 0, 1, …: 2 a line (2.9.2), 3 a parabola (2.9.3), 4 a cubic
  init(K) {
    const { P } = K; this.xs = [0, 1, 2, 3]; this.s = 1.3;
    K.axes2({ x: [-.8, 4.3], y: [-2, 4.4], sx: this.s, ticks: false, lx: 'x', ly: 'y' });
    this.curve = K.multi(COL.teal, .045); this.pts = this.xs.map(() => K.sphere(.11, COL.dark));
    const cols = [COL.org, COL.pur, COL.blue, COL.pink]; this.bas = cols.map(c => K.multi(c, .022)); this.basL = cols.map((c, i) => K.label('y' + '₀₁₂₃'[i] + '·ℓ' + '₀₁₂₃'[i] + '(x)', 'pt'));
    this.sec = K.sphere(.13, COL.gold); this.secl = K.label('', 'pt gold');
  },
  ell(i, x, n = 4) { let r = 1; this.xs.slice(0, n).forEach((xj, j) => { if (j !== i) r *= (x - xj) / (this.xs[i] - xj); }); return r; },
  L(p, x) { const n = p.np || 4; return this.xs.slice(0, n).reduce((s, _, i) => s + p['y' + i] * this.ell(i, x, n), 0); },
  update(K, p) {
    const { P } = K, s = this.s;
    this.curve.userData.set(K.sample(x => this.L(p, x), -.6, 3.6, 160, (x, y) => P(x * s, y), 4.3));
    const n = p.np || 4;
    this.pts.forEach((m, i) => { m.position.copy(P(this.xs[i] * s, p['y' + i])); m.visible = i < n; });
    this.bas.forEach((m, i) => { const d = -1 - i * .9; m.visible = this.basL[i].visible = i < n; m.userData.set(K.sample(x => p['y' + i] * this.ell(i, x, n), -.6, 3.6, 120, (x, y) => P(x * s, y, d), 4.3));
      this.basL[i].position.copy(P(3.9 * s, clamp(p['y' + i] * this.ell(i, 3.6), -1.8, 4), d)); });
    const L0 = this.L(p, 0); this.sec.position.copy(P(0, clamp(L0, -2, 4.3))); this.secl.position.copy(P(-.7, clamp(L0, -2, 4.3))); this.secl.userData.set('L(0)');
  },
  read(p) { return [[W('sir = L(0)', 'секрет = L(0)', 'secret = L(0)'), F(this.L(p, 0), 3), null], ['L(1,5)', F(this.L(p, 1.5), 3), null], [W('daraja', 'степень', 'degree'), '≤ ' + ((p.np || 4) - 1), null]]; }
};

// ---------- 3.1 antiderivative family F(x)+C as a surface ----------
const af = x => x * x - 1, aF = x => x * x * x / 3 - x;
SC.antider = {
  cam: [7, 5.5, 7], tgt: [0, .2, -.8],
  params: [{ k: 'C', l: 'C', min: -2, max: 2, step: .05, v: .5 }, { k: 'x', l: 'x', min: -2.1, max: 2.1, step: .01, v: 1.4 }],
  play: { k: 'C', dur: 6 },
  init(K) {
    const { P, THREE } = K; this.zs = .9;
    K.axes2({ x: [-2.5, 2.6], y: [-3.2, 3.6], d: 2.2, ticks: false, lx: 'x', ly: 'y' });
    K.tube(K.sample(af, -2.2, 2.2, 120, (x, y) => P(x, y, 2.2))[0], COL.org, .04); K.label('f(x) = x² − 1', 'cap org').position.copy(P(-2.3, 3.6, 2.2));
    const S = K.surf(60, 24, { opacity: .55 });
    S.userData.set((u, v) => { const x = -2.2 + 4.4 * u, C = -2 + 4 * v; return P(x, aF(x) + C, -C * this.zs); }, (u, v, q, c) => K.heat(v, c, '#7c5cff', '#13a58a', '#dfe7ff'), 6);
    this.cur = K.tube(null, COL.teal, .045); this.lab = K.label('', 'cap teal');
    this.tans = []; for (let i = 0; i < 9; i++) this.tans.push(K.tube(null, COL.dark, .015));
    this.ft = K.tube(null, COL.dark, .02); this.fp = K.sphere(.08, COL.org);
  },
  update(K, p) {
    const { P } = K, C = p.C, d = -C * this.zs;
    K.retube(this.cur, K.sample(aF, -2.2, 2.2, 120, (x, y) => P(x, y + C, d))[0]); this.lab.position.copy(P(2.4, aF(2.2) + C + .3, d)); this.lab.userData.set('F(x) + C');
    const x = p.x, k = af(x);
    this.tans.forEach((m, i) => { const c = -2 + i * .5, y = aF(x) + c, dd = -c * this.zs; K.retube(m, [P(x - .45, y - .45 * k, dd), P(x + .45, y + .45 * k, dd)]); });
    this.fp.position.copy(P(x, k, 2.2)); K.retube(this.ft, [P(x, k, 2.2), P(x, aF(x) + C, d)]);
  },
  read(p) { return [['f(x) = F′(x)', F(af(p.x), 3), null], ['F(x) + C', F(aF(p.x) + p.C, 3), null], ['C', F(p.C, 2), (p.C + 2) / 4],
    [W('urinmalar parallel', 'касательные параллельны', 'tangents are parallel'), '✓', null]]; }
};

// ---------- 3.2 partial fractions: two simple pieces add up ----------
const pf1 = x => .5 / (x - 1), pf2 = x => -.5 / (x + 1), pfs = x => 1 / (x * x - 1);
SC.partial = {
  cam: [7, 3.5, 7.5], tgt: [0, 0, -1.6],
  params: [{ k: 'x', l: 'x₀', min: -3, max: 3, step: .01, v: 1.8 }],
  play: { k: 'x', dur: 9 },
  init(K) {
    const { P } = K; this.Ls = [[pfs, 0, COL.teal, '1 / (x² − 1)'], [pf1, -1.8, COL.org, '½ / (x − 1)'], [pf2, -3.6, COL.pur, '−½ / (x + 1)']];
    this.Ls.forEach(([f, d, c, t]) => { K.axes2({ x: [-3.2, 3.4], y: [-3, 3.2], d, ticks: false, lx: 'x', ly: 'y' });
      K.multi(c, .035).userData.set(K.sample(f, -3, 3, 400, (x, y) => P(x, y, d), 3)); K.label(t, 'cap').position.copy(P(-2.2, 2.9, d)); });
    this.b1 = K.box(COL.org); this.b2 = K.box(COL.pur); this.bo1 = K.box(COL.org, { transparent: true, opacity: .55 }); this.bo2 = K.box(COL.pur, { transparent: true, opacity: .55 });
    this.lab = K.label('', 'pt teal');
  },
  update(K, p) {
    const x = p.x, a = clamp(pf1(x), -3, 3), b = clamp(pf2(x), -3, 3), w = .14;
    const bar = (m, x0, y0, y1, d) => { m.scale.set(w, Math.abs(y1 - y0) || 1e-3, w); m.position.set(x0, (y0 + y1) / 2, d); };
    bar(this.bo1, x, 0, a, -1.8); bar(this.bo2, x, 0, b, -3.6);
    bar(this.b1, x - .09, 0, a, 0); bar(this.b2, x + .09, a, clamp(a + b, -3, 3), 0);
    this.lab.position.copy(K.P(x, clamp(a + b, -3, 3) + .35, 0)); this.lab.userData.set('Σ = ' + F(pfs(x), 3));
  },
  read(p) { const x = p.x; return [['½ / (x − 1)', F(pf1(x), 3), null], ['−½ / (x + 1)', F(pf2(x), 3), null], ['Σ', F(pf1(x) + pf2(x), 3), null], ['1 / (x² − 1)', F(pfs(x), 3), null]]; }
};

// ---------- 3.3 trigonometric: circle -> wave, sin² = (1 − cos2x)/2 ----------
SC.trig = {
  zoom: .78, cam: [2.5, 2.5, 10], tgt: [1.8, .4, -.9],
  params: [{ k: 'th', l: 'θ, rad', min: 0, max: 4 * Math.PI, step: .01, v: 2.2 }],
  play: { k: 'th', dur: 10 },
  init(K) {
    const { P } = K; this.sx = .55; this.cx = -2.2;
    K.axes2({ x: [-3.3, 7.4], y: [-1.4, 1.6], ticks: false, lx: 'x', ly: 'y' });
    const c = []; for (let i = 0; i <= 64; i++) { const a = i / 64 * 2 * Math.PI; c.push(P(this.cx + Math.cos(a), Math.sin(a))); } K.tube(c, COL.grey, .015);
    this.rad = K.tube(null, COL.pur, .025); this.pt = K.sphere(.08, COL.pur); this.hz = K.line(null, COL.pur, true);
    this.w = K.tube(null, COL.teal, .035); this.wp = K.sphere(.08, COL.teal); K.label('y = sin x', 'cap teal').position.copy(P(6.4, 1.3));
    const d = -1.8; this.d = d; K.axes2({ x: [0, 7.4], y: [-.2, 1.4], d, ticks: false, lx: 'x', ly: 'y' });
    K.line([P(0, .5, d), P(7, .5, d)], COL.gold, true); K.label('½', 'pt gold').position.copy(P(7.3, .5, d));
    this.s2 = K.tube(null, COL.org, .03); this.ar = K.add(new K.THREE.Mesh(new K.THREE.BufferGeometry(), K.mat(COL.org, { transparent: true, opacity: .25, side: 2, depthWrite: false })));
    K.label('y = sin²x = (1 − cos 2x)/2', 'cap org').position.copy(P(4.5, 1.35, d));
  },
  update(K, p) {
    const { P, THREE } = K, t = p.th, s = this.sx;
    const q = P(this.cx + Math.cos(t), Math.sin(t)); K.retube(this.rad, [P(this.cx, 0), q]); this.pt.position.copy(q);
    const w = K.sample(Math.sin, 0, Math.max(t, .02), 200, (x, y) => P(x * s, y))[0]; K.retube(this.w, w); this.wp.position.copy(P(t * s, Math.sin(t)));
    K.setLine(this.hz, [q, P(t * s, Math.sin(t))]);
    K.retube(this.s2, K.sample(x => Math.sin(x) ** 2, 0, Math.max(t, .02), 200, (x, y) => P(x * s, y, this.d))[0]);
    const sh = new THREE.Shape(); sh.moveTo(0, 0); for (let i = 0; i <= 120; i++) { const x = t * i / 120; sh.lineTo(x * s, Math.sin(x) ** 2); } sh.lineTo(t * s, 0);
    this.ar.geometry.dispose(); this.ar.geometry = t > .02 ? new THREE.ShapeGeometry(sh) : new THREE.BufferGeometry(); this.ar.position.z = this.d;
  },
  read(p) { const t = p.th; return [['sin θ', F(Math.sin(t), 3), null], ['sin²θ', F(Math.sin(t) ** 2, 3), Math.sin(t) ** 2],
    ['∫₀^θ sin²x dx = θ/2 − sin2θ/4', F(t / 2 - Math.sin(2 * t) / 4, 3), null], ['θ/2', F(t / 2, 3), null]]; }
};

// ---------- 3.4 Riemann sums with 3D bars ----------
const rf = x => 1 + .8 * Math.sin(x) + .15 * x, RF = 6 + .8 * (1 - Math.cos(6)) + .15 * 18;
SC.riemann = {
  cam: [5.5, 4.5, 9], tgt: [3, 1.2, 0],
  params: [{ k: 'n', l: 'n', min: 1, max: 60, step: 1, v: 6 }, { k: 'm', l: W('nuqta', 'точка', 'sample'), min: 0, max: 2, step: 1, v: 1, opts: [W('chap', 'левая', 'left'), W("o'rta", 'средняя', 'middle'), W("o'ng", 'правая', 'right')] }],
  play: { k: 'n', dur: 9 },
  init(K) {
    const { P } = K; K.axes2({ x: [-.3, 6.8], y: [-.2, 3.4], ticks: true, lx: 'x', ly: 'y', d: .6 });
    [.6, -.6].forEach(d => K.tube(K.sample(rf, 0, 6, 160, (x, y) => P(x, y, d))[0], COL.teal, .03));
    const S = K.surf(80, 1, { opacity: .35 }); S.userData.set((u, v) => P(6 * u, rf(6 * u), .6 - 1.2 * v), (u, v, q, c) => c.set('#13a58a'), 1000);
    this.bars = K.inst(60, 0xffffff, { roughness: .5 }); K.label('y = 1 + 0,8 sin x + 0,15x', 'cap teal').position.copy(P(1.2, 3.3, .6));
  },
  sum(p) { const h = 6 / p.n; let s = 0; for (let i = 0; i < p.n; i++) s += rf(h * (i + p.m / 2)) * h; return s; },
  update(K, p) {
    const h = 6 / p.n, L = []; for (let i = 0; i < p.n; i++) { const y = rf(h * (i + p.m / 2)); L.push([h * (i + .5), y / 2, 0, h * .96, y, 1.1, i % 2 ? '#ffb27a' : '#ff8a3d']); }
    K.setInst(this.bars, L);
  },
  read(p) { const s = this.sum(p); return [['n', String(p.n), p.n / 60], ['Σ f(ξᵢ)Δx', F(s, 4), null], ['∫₀⁶ f dx', F(RF, 4), null], [W('xato', 'ошибка', 'error'), F(Math.abs(s - RF), 4), clamp(Math.abs(s - RF) / 1.5, 0, 1)]]; }
};

// ---------- 3.5 improper integral of 1/x^p ----------
SC.improper = {
  cam: [4.8, 3.2, 9], tgt: [3.8, .9, 0],
  params: [{ k: 'p', l: 'p', min: .5, max: 2.5, step: .01, v: 2 }, { k: 'b', l: 'b', min: 1.2, max: 30, step: .1, v: 8 }],
  play: { k: 'b', from: 1.2, to: 30, dur: 8, ease: 'exp' },
  init(K) {
    const { P } = K; this.sx = .3; this.sy = 3;
    K.axes2({ x: [0, 31], y: [0, 1.25], sx: this.sx, sy: this.sy, step: 5, stepy: .5, ticks: true, lx: 'x', ly: 'y', d: .4 });
    this.c = K.tube(null, COL.teal, .035); this.slab = K.add(new K.THREE.Mesh(new K.THREE.BufferGeometry(), K.mat(COL.org, { transparent: true, opacity: .55 })));
    this.bl = K.line(null, COL.dark, true); this.lb = K.label('b', 'pt');
  },
  area(p) { return Math.abs(p.p - 1) < 1e-6 ? Math.log(p.b) : (Math.pow(p.b, 1 - p.p) - 1) / (1 - p.p); },
  update(K, p) {
    const { P, THREE } = K, f = x => Math.pow(x, -p.p), sx = this.sx, sy = this.sy;
    K.retube(this.c, K.sample(f, 1, 30, 240, (x, y) => P(x * sx, y * sy, .4))[0]);
    const sh = new THREE.Shape(); sh.moveTo(sx, 0); for (let i = 0; i <= 160; i++) { const x = 1 + (p.b - 1) * i / 160; sh.lineTo(x * sx, f(x) * sy); } sh.lineTo(p.b * sx, 0);
    this.slab.geometry.dispose(); this.slab.geometry = new THREE.ExtrudeGeometry(sh, { depth: .8, bevelEnabled: false, steps: 1 }); this.slab.position.z = -.4;
    K.setLine(this.bl, [P(p.b * sx, 0, .45), P(p.b * sx, 1.1 * sy, .45)]); this.lb.position.copy(P(p.b * sx, 1.2 * sy, .45));
  },
  read(p) { const a = this.area(p), lim = p.p > 1 ? 1 / (p.p - 1) : Infinity;
    return [['∫₁ᵇ dx / xᵖ', F(a, 4), isFinite(lim) ? a / lim : clamp(a / 6, 0, 1)], ['∫₁^∞ dx / xᵖ', isFinite(lim) ? F(lim, 4) : '∞', null],
      [W('xulosa', 'вывод', 'verdict'), tr(p.p > 1 ? W('yaqinlashadi (p > 1)', 'сходится (p > 1)', 'converges (p > 1)') : W('uzoqlashadi (p ≤ 1)', 'расходится (p ≤ 1)', 'diverges (p ≤ 1)')), null]]; }
};

// ---------- 3.6 solid of revolution ----------
const RV = [[x => Math.sqrt(x), 0, 4, '√x'], [x => 1 + .5 * Math.sin(1.5 * x), 0, 4, '1 + 0,5 sin 1,5x'], [x => x * x / 4, 0, 3, 'x²/4']];
SC.revolve = {
  cam: [3, 5.5, 8.5], tgt: [2, 0, 0],
  params: [{ k: 'k', l: 'f(x)', min: 0, max: 2, step: 1, v: 0, opts: RV.map(r => r[3]) }, { k: 'a', l: W('burilish, °', 'поворот, °', 'sweep, °'), min: 0, max: 360, step: 1, v: 250 }],
  play: { k: 'a', dur: 7 },
  init(K) {
    K.axes3({ x: [-.5, 5], y: [-2.6, 2.6], z: [-2.4, 2.8], lx: 'x', ly: 'y', lz: 'z' });
    this.S = K.surf(60, 72, { opacity: .82 }); this.g = K.tube(null, COL.org, .04); this.cap = K.tube(null, COL.org, .02); this.cap0 = K.tube(null, COL.grey, .012);
  },
  update(K, p) {
    const { V } = K, [f, a, b] = RV[p.k], A = p.a * deg;
    this.S.visible = A > .01;
    if (A > .01) this.S.userData.set((u, v) => { const x = a + (b - a) * u, r = f(x), t = A * v; return V(x, r * Math.cos(t), r * Math.sin(t)); }, (u, v, q, c) => K.heat(u, c, '#13a58a', '#7c5cff', '#d8f3ec'), 6);
    K.retube(this.g, K.sample(f, a, b, 100, (x, y) => V(x, y * Math.cos(A), y * Math.sin(A)))[0]);
    const r = f(b), cc = [], c0 = []; for (let i = 0; i <= 72; i++) { const t = A * i / 72; cc.push(V(b, r * Math.cos(t), r * Math.sin(t))); }
    for (let i = 0; i <= 72; i++) { const t = 2 * Math.PI * i / 72; c0.push(V(b, r * Math.cos(t), r * Math.sin(t))); }
    K.retube(this.cap, A > .01 ? cc : null); K.retube(this.cap0, c0);
  },
  read(p) { const [f, a, b] = RV[p.k], V = Math.PI * simpson(x => f(x) ** 2, a, b);
    return [['V = π∫f²dx', F(V, 3), null], [W('burilgan qism', 'повёрнутая часть', 'swept part'), F(V * p.a / 360, 3), p.a / 360], ['x ∈', '[' + a + '; ' + b + ']', null]]; }
};

// ---------- 4.1 number series as a staircase of blocks ----------
SC.series = {
  cam: [3.5, 3.5, 10], tgt: [3.8, 1.8, 0],
  params: [{ k: 't', l: W('qator', 'ряд', 'series'), min: 0, max: 2, step: 1, v: 0, opts: ['Σ qⁿ', 'Σ 1/nᵖ', 'Σ (−1)ⁿ⁺¹/n'] },
           { k: 'q', l: 'q', min: .1, max: .9, step: .01, v: .5, show: p => p.t === 0 }, { k: 'p', l: 'p', min: .6, max: 3, step: .05, v: 2, show: p => p.t === 1 },
           { k: 'N', l: 'N', min: 1, max: 40, step: 1, v: 20 }],
  play: { k: 'N', dur: 8 },
  init(K) { this.ax = K.axes2({ x: [0, 8.6], y: [-.2, 4.6], ticks: false, lx: 'n', ly: 'Sₙ' }); this.b = K.inst(40, 0xffffff); this.lim = K.line(null, COL.teal, true); this.ll = K.label('', 'pt teal'); this.top = K.label('', 'pt'); },
  a(p, n) { return p.t === 0 ? Math.pow(p.q, n - 1) : p.t === 1 ? 1 / Math.pow(n, p.p) : Math.pow(-1, n + 1) / n; },
  S(p) { if (p.t === 0) return 1 / (1 - p.q); if (p.t === 2) return Math.log(2); if (p.p <= 1) return Infinity; let s = 0; for (let n = 1; n <= 20000; n++) s += 1 / Math.pow(n, p.p); return s + Math.pow(20000, 1 - p.p) / (p.p - 1); },
  update(K, p) {
    const { P } = K, w = 8.4 / 40, Sinf = this.S(p); let s = 0, mx = isFinite(Sinf) ? Sinf : 0; const L = []; const sums = [];
    for (let n = 1; n <= p.N; n++) { s += this.a(p, n); sums.push(s); mx = Math.max(mx, s); }
    const sc = 4.2 / Math.max(mx, 1); s = 0;
    for (let n = 1; n <= p.N; n++) { const a = this.a(p, n), y0 = s * sc, y1 = (s + a) * sc; s += a;
      L.push([n * w, (y0 + y1) / 2, 0, w * .9, Math.abs(y1 - y0), .9, a >= 0 ? (n % 2 ? '#ff8a3d' : '#ffb27a') : '#7c5cff']); }
    K.setInst(this.b, L);
    this.lim.visible = this.ll.visible = isFinite(Sinf);
    if (isFinite(Sinf)) { K.setLine(this.lim, [P(0, Sinf * sc, .5), P(8.6, Sinf * sc, .5)]); this.ll.position.copy(P(9, Sinf * sc, .5)); this.ll.userData.set('S = ' + F(Sinf, 3)); }
    this.top.position.copy(P(p.N * w, s * sc + .35, .5)); this.top.userData.set('S' + subs(p.N) + ' = ' + F(s, 3));
  },
  read(p) { let s = 0; for (let n = 1; n <= p.N; n++) s += this.a(p, n); const S = this.S(p);
    return [['aₙ', F(this.a(p, p.N), 4), null], ['S_N', F(s, 4), isFinite(S) ? clamp(s / S, 0, 1) : null], ['S', isFinite(S) ? F(S, 4) : '∞', null],
      [W('xulosa', 'вывод', 'verdict'), tr(isFinite(S) ? W('yaqinlashadi', 'сходится', 'converges') : W('uzoqlashadi', 'расходится', 'diverges')), null]]; }
};
const subs = n => String(n).split('').map(d => '₀₁₂₃₄₅₆₇₈₉'[d]).join('');

// ---------- 4.2 Taylor polynomials as layers ----------
const fact = n => { let r = 1; for (let i = 2; i <= n; i++) r *= i; return r; };
const TY = [
  { n: 'sin x', f: Math.sin, c: k => k % 2 ? Math.pow(-1, (k - 1) / 2) / fact(k) : 0, a: -6, b: 6, R: Infinity },
  { n: 'eˣ', f: Math.exp, c: k => 1 / fact(k), a: -5, b: 2.2, R: Infinity },
  { n: 'ln(1+x)', f: x => Math.log(1 + x), c: k => k ? Math.pow(-1, k + 1) / k : 0, a: -.98, b: 3, R: 1 },
  { n: '1/(1−x)', f: x => 1 / (1 - x), c: () => 1, a: -3, b: .98, R: 1 }];
SC.taylor = {
  cam: [4, 3.5, 9.5], tgt: [0, .2, -1.5],
  params: [{ k: 'k', l: 'f(x)', min: 0, max: 3, step: 1, v: 0, opts: TY.map(t => t.n) }, { k: 'N', l: W('daraja N', 'степень N', 'degree N'), min: 1, max: 15, step: 1, v: 5 }, { k: 'x', l: 'x₀', min: -2.5, max: 2.5, step: .01, v: 1.5 }],
  play: { k: 'N', dur: 8 },
  init(K) {
    K.axes2({ x: [-6.3, 6.5], y: [-3.4, 3.6], ticks: false, lx: 'x', ly: 'y' });
    this.f = K.multi(COL.dark, .03); this.P = K.multi(COL.teal, .045); this.ghost = []; for (let i = 0; i < 6; i++) this.ghost.push(K.multi(COL.pur, .018, { transparent: true, opacity: .5 }));
    this.band = K.box(COL.gold, { transparent: true, opacity: .14, depthWrite: false }); this.dot = K.sphere(.09, COL.org); this.dl = K.label('', 'pt org');
  },
  poly(t, N, x) { let s = 0; for (let k = 0; k <= N; k++) s += t.c(k) * Math.pow(x, k); return s; },
  update(K, p) {
    const { P } = K, t = TY[p.k];
    this.f.userData.set(K.sample(t.f, t.a, t.b, 300, (x, y) => P(x, y), 3.4));
    this.P.userData.set(K.sample(x => this.poly(t, p.N, x), -6, 6, 400, (x, y) => P(x, y), 3.4));
    this.ghost.forEach((g, i) => { const n = p.N - 1 - i; g.visible = n >= 1; if (n >= 1) g.userData.set(K.sample(x => this.poly(t, n, x), -6, 6, 240, (x, y) => P(x, y, -.55 * (i + 1)), 3.4)); });
    this.band.visible = isFinite(t.R); if (isFinite(t.R)) { this.band.scale.set(2 * t.R, 7, 3.8); this.band.position.set(0, 0, -1.6); }
    const x = clamp(p.x, t.a + .01, t.b - .01), y = this.poly(t, p.N, x); this.dot.position.copy(P(x, clamp(y, -3.4, 3.4))); this.dl.position.copy(P(x + .2, clamp(y, -3.4, 3.4) + .35)); this.dl.userData.set('P' + subs(p.N));
  },
  read(p) { const t = TY[p.k], x = clamp(p.x, t.a + .01, t.b - .01), y = this.poly(t, p.N, x), f = t.f(x);
    return [['f(x₀)', F(f, 4), null], ['P_N(x₀)', F(y, 4), null], [W('xato', 'ошибка', 'error'), F(Math.abs(f - y), 4), clamp(Math.abs(f - y), 0, 1)], ['R', isFinite(t.R) ? '1' : '∞', null]]; }
};

// ---------- 4.3 Fourier series: harmonics in layers ----------
SC.fourier = {
  zoom: .66, cam: [5.5, 4, 8.5], tgt: [0, 0, -2],
  params: [{ k: 'N', l: W('garmonikalar', 'гармоник', 'harmonics'), min: 1, max: 25, step: 1, v: 4 }],
  play: { k: 'N', dur: 9 },
  init(K) {
    const { P } = K; this.sx = .55;
    K.axes2({ x: [-7.2, 7.4], y: [-1.7, 1.9], ticks: false, lx: 'x', ly: 'y' });
    const sq = []; [-2, -1, 0, 1].forEach(j => { const a = j * Math.PI, b = a + Math.PI, v = j % 2 ? -1 : 1; const vv = (j + 2) % 2 ? -1 : 1; sq.push([P(a * this.sx, vv), P(b * this.sx, vv)]); });
    sq.forEach(s => K.line(s, COL.dark, true));
    this.S = K.tube(null, COL.teal, .04); this.H = []; for (let i = 0; i < 8; i++) this.H.push(K.tube(null, COL.org, .02));
    this.HL = this.H.map(() => K.label('', 'tk'));
  },
  S_(N, x) { let s = 0; for (let j = 0; j < N; j++) { const k = 2 * j + 1; s += 4 / (Math.PI * k) * Math.sin(k * x); } return s; },
  update(K, p) {
    const { P } = K, sx = this.sx;
    K.retube(this.S, K.sample(x => this.S_(p.N, x), -2 * Math.PI, 2 * Math.PI, 700, (x, y) => P(x * sx, y))[0]);
    this.H.forEach((m, j) => { m.visible = this.HL[j].visible = j < Math.min(p.N, 8); if (!m.visible) return; const k = 2 * j + 1, d = -.7 * (j + 1);
      K.retube(m, K.sample(x => 4 / (Math.PI * k) * Math.sin(k * x), -2 * Math.PI, 2 * Math.PI, 300, (x, y) => P(x * sx, y, d))[0]);
      this.HL[j].position.copy(P(-2 * Math.PI * sx - .6, 0, d)); this.HL[j].userData.set('n = ' + k); });
  },
  read(p) { let mx = 0; for (let i = 1; i < 400; i++) mx = Math.max(mx, this.S_(p.N, Math.PI * i / 400));
    return [[W('hadlar', 'членов', 'terms'), String(p.N), p.N / 25], ['bₙ = 4/(πn)', tr(W('n toq', 'n нечётное', 'n odd')), null], ['max S_N', F(mx, 3), clamp((mx - 1) / .2, 0, 1)], [W('Gibbs sakrashi ≈ 9%', 'скачок Гиббса ≈ 9%', 'Gibbs overshoot ≈ 9%'), F((mx - 1) * 100, 1) + '%', null]]; }
};

// ---------- surfaces helper (chapter V–VI) ----------
function heightSurf(K, S, f, x0, x1, y0, y1, zs = 1, a = '#13a58a', b = '#f2b01e', lo = null, hi = null) {
  let mn = Infinity, mx = -Infinity; for (let i = 0; i <= 20; i++) for (let j = 0; j <= 20; j++) { const z = f(x0 + (x1 - x0) * i / 20, y0 + (y1 - y0) * j / 20); if (isFinite(z)) { mn = Math.min(mn, z); mx = Math.max(mx, z); } }
  if (lo !== null) mn = lo; if (hi !== null) mx = hi;
  S.userData.set((u, v) => { const x = x0 + (x1 - x0) * u, y = y0 + (y1 - y0) * v, z = f(x, y); return isFinite(z) ? K.V(x, y, z * zs) : null; },
    (u, v, q, c) => K.heat((q.y / zs - mn) / (mx - mn || 1), c, a, b), 5);
}

// ---------- 5.1 two-variable functions and limits along paths ----------
const S51 = [
  { n: 'x² + y²', f: (x, y) => .35 * (x * x + y * y) },
  { n: 'x² − y²', f: (x, y) => .35 * (x * x - y * y) },
  { n: '√(4 − x² − y²)', f: (x, y) => { const r = 4 - x * x - y * y; return r >= -1e-9 ? Math.sqrt(Math.max(0, r)) : NaN; } },
  { n: 'xy / (x² + y²)', f: (x, y) => (x * x + y * y) < .04 ? NaN : 2 * x * y / (x * x + y * y) }];
SC.surface2 = {
  cam: [6.5, 6, 6.5], tgt: [0, .6, 0],
  params: [{ k: 'k', l: 'z = f(x, y)', min: 0, max: 3, step: 1, v: 3, opts: S51.map(s => s.n) }, { k: 'm', l: W("yo'l: y = m·x", 'путь: y = m·x', 'path: y = m·x'), min: -2, max: 2, step: .05, v: .5 },
           { k: 'd', l: W('(0;0) gacha masofa', 'расстояние до (0;0)', 'distance to (0;0)'), min: .02, max: 2, step: .01, v: 1.6 }],
  play: { k: 'd', from: 2, to: .02, dur: 6, ease: 'exp' },
  init(K) { K.axes3({ x: [-2.8, 3], y: [-2.8, 3], z: [-2, 3], lx: 'x', ly: 'y', lz: 'z' }); this.S = K.surf(70, 70); this.fl = K.surf(50, 50, { opacity: .5 }); this.path = K.tube(null, COL.org, .03); this.fp = K.line(null, COL.org, true); this.b = K.sphere(.1, COL.pur); this.bl = K.label('', 'pt pur'); },
  update(K, p) {
    const { V } = K, s = S51[p.k], f = s.f, half = p.k === 3 ? 1 : 1;
    if (p.k === 2) this.S.userData.set((u, v) => { const r = 2 * u, t = 2 * Math.PI * v; return V(r * Math.cos(t), r * Math.sin(t), Math.sqrt(Math.max(0, 4 - r * r))); }, (u, v, q, c) => K.heat(q.y / 2, c), 5);
    else heightSurf(K, this.S, f, -2.5, 2.5, -2.5, 2.5, 1);
    this.fl.userData.set((u, v) => { const x = -2.5 + 5 * u, y = -2.5 + 5 * v; const z = f(x, y); return isFinite(z) ? V(x, y, -2.2) : null; },
      (u, v, q, c) => { const x = -2.5 + 5 * u, y = -2.5 + 5 * v, z = f(x, y); const band = Math.floor(z * 4) / 4; return K.heat(((band + 2.2) / 4.4) % 1, c, '#7c5cff', '#13a58a', '#ffffff'); }, 1000);
    const sgn = 1 / Math.sqrt(1 + p.m * p.m), pts = [], fpts = [];
    for (let i = 0; i <= 80; i++) { const t = .02 + (2.2 - .02) * i / 80, x = t * sgn, y = p.m * x, z = f(x, y); if (isFinite(z)) { pts.push(V(x, y, z)); } fpts.push(V(x, y, -2.2)); }
    K.retube(this.path, pts); K.setLine(this.fp, fpts);
    const x = p.d * sgn, y = p.m * x, z = f(x, y); this.b.visible = isFinite(z); if (isFinite(z)) { this.b.position.copy(V(x, y, z)); this.bl.position.copy(V(x, y, z + .4)); this.bl.userData.set(F(z, 3)); }
  },
  read(p) { const s = S51[p.k], x = p.d / Math.sqrt(1 + p.m * p.m), z = s.f(x, p.m * x);
    const lim = p.k === 3 ? 2 * p.m / (1 + p.m * p.m) : s.f(1e-6, 0);
    return [['f(x, mx)', F(z, 4), null], [W("yo'l bo'yicha limit", 'предел по пути', 'limit along path'), F(lim, 3), null],
      [W('xulosa', 'вывод', 'verdict'), tr(p.k === 3 ? W("m ga bog'liq → limit yo'q", 'зависит от m → предела нет', 'depends on m → no limit') : W('barcha yo\'llarda bir xil', 'по всем путям одинаково', 'same on every path')), null]]; }
};

// ---------- 5.2 partial derivatives: slices and tangent lines ----------
const f52 = (x, y) => 2.2 - .18 * x * x - .12 * y * y + .08 * x * y, f52x = (x, y) => -.36 * x + .08 * y, f52y = (x, y) => -.24 * y + .08 * x;
SC.partial2 = {
  cam: [7, 5.5, 6], tgt: [0, 1, 0],
  params: [{ k: 'x0', l: 'x₀', min: -2.5, max: 2.5, step: .01, v: 1.2 }, { k: 'y0', l: 'y₀', min: -2.5, max: 2.5, step: .01, v: -.8 }],
  play: { k: 'x0', dur: 7 },
  init(K) {
    K.axes3({ x: [-3.2, 3.4], y: [-3.2, 3.4], z: [0, 3.2] }); this.S = K.surf(60, 60, { opacity: .8 }); heightSurf(K, this.S, f52, -3, 3, -3, 3);
    this.px = K.plane(6, 3.4, COL.org, { opacity: .14 }); this.py = K.plane(6, 3.4, COL.pur, { opacity: .14 });
    this.cx = K.tube(null, COL.org, .035); this.cy = K.tube(null, COL.pur, .035); this.tx = K.arrow(COL.org, .025); this.ty = K.arrow(COL.pur, .025); this.P0 = K.sphere(.1, COL.dark);
    this.lx = K.label('∂z/∂x', 'pt org'); this.ly = K.label('∂z/∂y', 'pt pur');
  },
  update(K, p) {
    const { V } = K, x0 = p.x0, y0 = p.y0, z0 = f52(x0, y0);
    this.py.position.copy(V(0, y0, 1.6)); this.py.rotation.set(0, 0, 0);
    this.px.position.copy(V(x0, 0, 1.6)); this.px.rotation.set(0, Math.PI / 2, 0);
    const cx = [], cy = []; for (let i = 0; i <= 60; i++) { const t = -3 + 6 * i / 60; cx.push(V(t, y0, f52(t, y0))); cy.push(V(x0, t, f52(x0, t))); }
    K.retube(this.cx, cx); K.retube(this.cy, cy); const P0 = V(x0, y0, z0); this.P0.position.copy(P0);
    const a = f52x(x0, y0), b = f52y(x0, y0);
    this.tx.userData.set(P0, V(x0 + 1.3, y0, z0 + 1.3 * a)); this.ty.userData.set(P0, V(x0, y0 + 1.3, z0 + 1.3 * b));
    this.lx.position.copy(V(x0 + 1.6, y0, z0 + 1.6 * a)); this.ly.position.copy(V(x0, y0 + 1.6, z0 + 1.6 * b));
  },
  read(p) { return [['z = 2,2 − 0,18x² − 0,12y² + 0,08xy', '', null], ['z(x₀, y₀)', F(f52(p.x0, p.y0), 3), null], ['∂z/∂x', F(f52x(p.x0, p.y0), 3), null], ['∂z/∂y', F(f52y(p.x0, p.y0), 3), null]]; }
};

// ---------- 5.3 tangent plane: Δz vs dz ----------
const f53 = (x, y) => .2 * x * x + .12 * y * y - .08 * x * y + .3, f53x = (x, y) => .4 * x - .08 * y, f53y = (x, y) => .24 * y - .08 * x;
SC.tangentplane = {
  cam: [7, 5, 6.5], tgt: [0, 1, 0],
  params: [{ k: 'x0', l: 'x₀', min: -2, max: 2, step: .01, v: 1.1 }, { k: 'y0', l: 'y₀', min: -2, max: 2, step: .01, v: .8 }, { k: 'D', l: 'Δx = Δy', min: .05, max: 1.4, step: .01, v: 1 }],
  play: { k: 'D', from: 1.4, to: .05, dur: 6, ease: 'exp' },
  init(K) { K.axes3({ x: [-3.2, 3.4], y: [-3.2, 3.4], z: [0, 4] }); this.S = K.surf(60, 60, { opacity: .75 }); heightSurf(K, this.S, f53, -3, 3, -3, 3);
    this.T = K.surf(2, 2, { opacity: .45 }); this.P0 = K.sphere(.09, COL.dark); this.dz = K.tube(null, COL.pur, .03); this.Dz = K.tube(null, COL.org, .03); this.base = K.line(null, COL.dark, true);
    this.l1 = K.label('dz', 'pt pur'); this.l2 = K.label('Δz', 'pt org'); },
  update(K, p) {
    const { V } = K, x0 = p.x0, y0 = p.y0, z0 = f53(x0, y0), a = f53x(x0, y0), b = f53y(x0, y0), pl = (x, y) => z0 + a * (x - x0) + b * (y - y0);
    this.T.userData.set((u, v) => { const x = x0 - 1.6 + 3.2 * u, y = y0 - 1.6 + 3.2 * v; return V(x, y, pl(x, y)); }, (u, v, q, c) => c.set('#7c5cff'), 1);
    this.P0.position.copy(V(x0, y0, z0)); const x1 = x0 + p.D, y1 = y0 + p.D;
    K.retube(this.dz, [V(x1 + .06, y1, z0), V(x1 + .06, y1, pl(x1, y1))]); K.retube(this.Dz, [V(x1 - .06, y1, z0), V(x1 - .06, y1, f53(x1, y1))]);
    K.setLine(this.base, [V(x0, y0, z0), V(x1, y1, z0)]); this.l1.position.copy(V(x1 + .4, y1, pl(x1, y1))); this.l2.position.copy(V(x1 - .4, y1, f53(x1, y1) + .2));
  },
  read(p) { const z0 = f53(p.x0, p.y0), dz = (f53x(p.x0, p.y0) + f53y(p.x0, p.y0)) * p.D, Dz = f53(p.x0 + p.D, p.y0 + p.D) - z0;
    return [['dz = z′ₓdx + z′ᵧdy', F(dz, 4), null], ['Δz', F(Dz, 4), null], ['|Δz − dz|', F(Math.abs(Dz - dz), 4), clamp(Math.abs(Dz - dz) * 3, 0, 1)]]; }
};

// ---------- 5.4 extrema and constrained extremum ----------
const E54 = [
  { n: W('chuqurlik (min)', 'впадина (min)', 'pit (min)'), f: (x, y) => .3 * (x * x + y * y), c: [[0, 0, 'min']] },
  { n: W("cho'qqi (max)", 'вершина (max)', 'peak (max)'), f: (x, y) => 2.4 - .3 * (x * x + y * y), c: [[0, 0, 'max']] },
  { n: W('egar', 'седло', 'saddle'), f: (x, y) => .3 * (x * x - y * y), c: [[0, 0, W('egar', 'седло', 'saddle')]] },
  { n: 'x³ + y³ − 3xy', f: (x, y) => .3 * (x * x * x + y * y * y - 3 * x * y), c: [[0, 0, W('egar', 'седло', 'saddle')], [1, 1, 'min']], r: [-1, 1.8] },
  { n: W('xy, x + y = c', 'xy при x + y = c', 'xy with x + y = c'), f: (x, y) => .3 * x * y, c: [] }];
SC.extrema = {
  cam: [6.5, 5.5, 6.5], tgt: [0, .4, 0],
  params: [{ k: 'k', l: 'z', min: 0, max: 4, step: 1, v: 3, opts: E54.map(e => e.n) }, { k: 'c', l: 'c', min: -3, max: 3, step: .05, v: 2, show: p => p.k === 4 }],
  play: { k: 'c', dur: 6 },
  init(K) { K.axes3({ x: [-2.8, 3], y: [-2.8, 3], z: [-2, 3] }); this.S = K.surf(70, 70, { opacity: .85 }); this.m = []; this.ml = []; for (let i = 0; i < 2; i++) { this.m.push(K.sphere(.11, COL.red)); this.ml.push(K.label('', 'pt red')); }
    this.cv = K.tube(null, COL.org, .035); this.cl = K.line(null, COL.org, true); this.cm = K.sphere(.12, COL.pur); this.cml = K.label('max', 'pt pur'); },
  update(K, p) {
    const { V } = K, e = E54[p.k], r = e.r || [-2.5, 2.5];
    heightSurf(K, this.S, (x, y) => { const z = e.f(x, y); return z > 3.2 || z < -2.2 ? NaN : z; }, r[0], r[1], r[0], r[1]);
    this.m.forEach((m, i) => { const c = e.c[i]; m.visible = this.ml[i].visible = !!c; if (!c) return; m.position.copy(V(c[0], c[1], e.f(c[0], c[1]))); this.ml[i].position.copy(V(c[0], c[1], e.f(c[0], c[1]) + .4)); this.ml[i].userData.set(tr(c[2])); });
    const on = p.k === 4; this.cv.visible = this.cl.visible = this.cm.visible = this.cml.visible = on;
    if (on) { const pts = [], fl = []; for (let i = 0; i <= 80; i++) { const x = -2.5 + 5 * i / 80, y = p.c - x; if (Math.abs(y) <= 2.5) { pts.push(V(x, y, e.f(x, y))); fl.push(V(x, y, 0)); } }
      K.retube(this.cv, pts); K.setLine(this.cl, fl); const h = p.c / 2; this.cm.position.copy(V(h, h, e.f(h, h))); this.cml.position.copy(V(h, h, e.f(h, h) + .4)); }
  },
  read(p) {
    if (p.k === 4) return [[W('shart', 'условие', 'constraint'), 'x + y = ' + F(p.c, 2), null], ['L = xy + λ(x + y − c)', '', null], ['x = y = c/2', F(p.c / 2, 3), null], ['max xy = c²/4', F(p.c * p.c / 4, 3), null]];
    const D = [[.6, 0, .6], [-.6, 0, -.6], [.6, 0, -.6], [6, -3, 6]][p.k];
    return [['A = z″ₓₓ', F(D[0], 2), null], ['B = z″ₓᵧ', F(D[1], 2), null], ['C = z″ᵧᵧ', F(D[2], 2), null], ['Δ = AC − B²', F(D[0] * D[2] - D[1] * D[1], 2), null],
      [W('xulosa', 'вывод', 'verdict'), tr(E54[p.k].c.map(c => tr(c[2])).join(', ')), null]]; }
};

// ---------- 5.5 gradient descent and Newton ----------
const g55 = (x, y) => .15 * x * x + .6 * y * y, g55g = (x, y) => [.3 * x, 1.2 * y];
SC.gd = {
  cam: [6, 6, 7], tgt: [0, .8, 0],
  params: [{ k: 'm', l: W('usul', 'метод', 'method'), min: 0, max: 1, step: 1, v: 0, opts: [W('gradient', 'градиент', 'gradient'), W('Nyuton', 'Ньютон', 'Newton')] },
           { k: 'a', l: 'α', min: .05, max: 1.65, step: .01, v: .9, show: p => p.m === 0 }, { k: 'K', l: W('qadamlar', 'шагов', 'steps'), min: 0, max: 30, step: 1, v: 12 }],
  play: { k: 'K', dur: 8 },
  init(K) { K.axes3({ x: [-3.6, 3.8], y: [-3, 3.2], z: [0, 4] }); this.S = K.surf(70, 70, { opacity: .7 }); this.S.userData.set((u, v) => { const r = u, t = 2 * Math.PI * v, x = 3.4 * r * Math.cos(t), y = 2.4 * r * Math.sin(t); return K.V(x, y, g55(x, y)); }, (u, v, q, c) => K.heat(q.y / 3.5, c), 5);
    K.floorGrid(-3.4, 3.4, -2.4, 2.4, .4, 0); this.path = K.tube(null, COL.org, .03); this.fp = K.line(null, COL.org, true); this.b = K.inst(31, 0xffffff); this.cur = K.sphere(.13, COL.pur); },
  pts(p) { let x = p.sx !== undefined ? p.sx : -2.6, y = p.sy !== undefined ? p.sy : 1.4; const L = [[x, y]]; for (let k = 0; k < p.K; k++) { const [gx, gy] = g55g(x, y); if (p.m === 1) { x -= gx / .3; y -= gy / 1.2; } else { x -= p.a * gx; y -= p.a * gy; } L.push([x, y]); } return L; },
  update(K, p) {
    const { V } = K, L = this.pts(p), z = (x, y) => Math.min(g55(x, y), 6);
    K.retube(this.path, L.length > 1 ? L.map(([x, y]) => V(x, y, z(x, y) + .05)) : null); K.setLine(this.fp, L.map(([x, y]) => V(x, y, .01)));
    K.setInst(this.b, L.map(([x, y], i) => { const q = V(x, y, z(x, y) + .05); return [q.x, q.y, q.z, .12, .12, .12, i ? '#ff8a3d' : '#2b3345']; }));
    const [x, y] = L[L.length - 1]; this.cur.position.copy(V(x, y, z(x, y) + .08));
  },
  read(p) { const L = this.pts(p), [x, y] = L[L.length - 1], g = g55g(x, y);
    return [['f = 0,15x² + 0,6y²', '', null], ['k', String(p.K), p.K / 30], ['(xₖ; yₖ)', '(' + F(x, 3) + '; ' + F(y, 3) + ')', null], ['f(xₖ)', F(g55(x, y), 4), clamp(g55(x, y) / 4, 0, 1)], ['|∇f|', F(Math.hypot(g[0], g[1]), 4), null]]; }
};

// ---------- 6.1 double integral: prisms under a surface ----------
const f61 = (x, y) => 2 - .1 * x * x - .15 * y * y + .3 * Math.sin(1.3 * x);
let EX61 = null;
SC.double = {
  cam: [6.5, 5, 6.5], tgt: [0, .9, 0],
  params: [{ k: 'n', l: 'n × n', min: 1, max: 24, step: 1, v: 6 }],
  play: { k: 'n', dur: 9 },
  init(K) { K.axes3({ x: [-2.8, 3], y: [-2.3, 2.5], z: [0, 3] }); this.S = K.surf(50, 40, { opacity: .45 }); heightSurf(K, this.S, f61, -2, 2, -1.5, 1.5, 1, '#13a58a', '#f2b01e', 0, 2.3);
    this.b = K.inst(576, 0xffffff); if (EX61 === null) EX61 = simpson(x => simpson(y => f61(x, y), -1.5, 1.5, 120), -2, 2, 120); },
  sum(p) { const hx = 4 / p.n, hy = 3 / p.n; let s = 0; for (let i = 0; i < p.n; i++) for (let j = 0; j < p.n; j++) s += f61(-2 + hx * (i + .5), -1.5 + hy * (j + .5)) * hx * hy; return s; },
  update(K, p) { const { V } = K, hx = 4 / p.n, hy = 3 / p.n, L = [];
    for (let i = 0; i < p.n; i++) for (let j = 0; j < p.n; j++) { const x = -2 + hx * (i + .5), y = -1.5 + hy * (j + .5), z = f61(x, y), c = V(x, y, z / 2);
      L.push([c.x, c.y, c.z, hx * .94, z, hy * .94, (i + j) % 2 ? '#ffb27a' : '#ff8a3d']); }
    K.setInst(this.b, L); },
  read(p) { const s = this.sum(p); return [['n²', String(p.n * p.n), p.n / 24], ['Σ f ΔA', F(s, 4), null], ['∬ f dA', F(EX61, 4), null], [W('xato', 'ошибка', 'error'), F(Math.abs(s - EX61), 4), clamp(Math.abs(s - EX61) * 4, 0, 1)]]; }
};

// ---------- 6.2 polar coordinates: wedge prisms ----------
const P62 = [{ n: W('yarim shar', 'полушар', 'hemisphere'), f: r => Math.sqrt(Math.max(0, 4 - r * r)), ex: 2 * Math.PI * 8 / 3 },
             { n: '4 − r²', f: r => 4 - r * r, ex: 8 * Math.PI }, { n: W('konus', 'конус', 'cone'), f: r => 3 * (1 - r / 2), ex: 4 * Math.PI }];
SC.polar = {
  cam: [6, 6, 6.5], tgt: [0, 1.2, 0],
  params: [{ k: 'k', l: 'z = f(r)', min: 0, max: 2, step: 1, v: 0, opts: P62.map(q => q.n) }, { k: 'nr', l: 'n_r', min: 1, max: 10, step: 1, v: 4 }, { k: 'nf', l: 'n_φ', min: 3, max: 32, step: 1, v: 12 }],
  play: { k: 'nf', dur: 8 },
  init(K) { K.axes3({ x: [-2.8, 3], y: [-2.8, 3], z: [0, 4.4] }); this.S = K.surf(30, 64, { opacity: .35 }); this.G = K.add(new K.THREE.Group());
    const pts = []; for (let r = .5; r <= 2.01; r += .5) for (let i = 0; i < 64; i++) { const a = i / 64 * 2 * Math.PI, b = (i + 1) / 64 * 2 * Math.PI; pts.push(K.V(r * Math.cos(a), r * Math.sin(a), 0), K.V(r * Math.cos(b), r * Math.sin(b), 0)); }
    for (let i = 0; i < 12; i++) { const a = i / 12 * 2 * Math.PI; pts.push(K.V(0, 0, 0), K.V(2 * Math.cos(a), 2 * Math.sin(a), 0)); }
    K.add(new K.THREE.LineSegments(new K.THREE.BufferGeometry().setFromPoints(pts), new K.THREE.LineBasicMaterial({ color: 0x9aa3b5 }))); },
  sum(p) { const f = P62[p.k].f, dr = 2 / p.nr, df = 2 * Math.PI / p.nf; let s = 0; for (let i = 0; i < p.nr; i++) { const r = dr * (i + .5); s += f(r) * r * dr * df * p.nf; } return s; },
  update(K, p) {
    const { THREE, V } = K, f = P62[p.k].f;
    this.S.userData.set((u, v) => { const r = 2 * u, t = 2 * Math.PI * v; return V(r * Math.cos(t), r * Math.sin(t), f(r)); }, (u, v, q, c) => c.set('#13a58a'), 1000);
    this.G.children.forEach(c => c.geometry.dispose()); this.G.clear();
    const dr = 2 / p.nr, df = 2 * Math.PI / p.nf;
    for (let i = 0; i < p.nr; i++) for (let j = 0; j < p.nf; j++) {
      const r1 = dr * i, r2 = dr * (i + 1), a1 = df * j, a2 = df * (j + 1), h = f((r1 + r2) / 2);
      const sh = new THREE.Shape(); sh.moveTo(r1 * Math.cos(a1), r1 * Math.sin(a1)); sh.absarc(0, 0, r2, a1, a2, false); if (r1 > 0) sh.absarc(0, 0, r1, a2, a1, true); else sh.lineTo(0, 0);
      const g = new THREE.ExtrudeGeometry(sh, { depth: Math.max(h, .001), bevelEnabled: false, curveSegments: 6 });
      const m = new THREE.Mesh(g, K.mat((i + j) % 2 ? 0xffb27a : 0xff8a3d)); m.rotation.x = -Math.PI / 2; m.scale.set(.985, .985, 1); this.G.add(m);
    }
  },
  read(p) { const s = this.sum(p), ex = P62[p.k].ex; return [['dA = r dr dφ', '', null], ['Σ f·r·Δr·Δφ', F(s, 4), null], ['V', F(ex, 4), null], [W('xato', 'ошибка', 'error'), F(Math.abs(s - ex), 4), clamp(Math.abs(s - ex), 0, 1)]]; }
};

// ---------- 6.3 mass and centre of mass of a plate ----------
SC.mass = {
  cam: [5, 5.5, 6], tgt: [1, .5, -1],
  params: [{ k: 's', l: W('shakl', 'форма', 'shape'), min: 0, max: 1, step: 1, v: 0, opts: [W('kvadrat', 'квадрат', 'square'), W('uchburchak', 'треугольник', 'triangle')] },
           { k: 'a', l: 'ρ = 1 + a·x + b·y: a', min: -.45, max: 1.5, step: .01, v: .8 }, { k: 'b', l: 'b', min: -.45, max: 1.5, step: .01, v: 0 }],
  play: { k: 'a', dur: 6 },
  init(K) { K.axes3({ x: [-.3, 2.6], y: [-.3, 2.6], z: [0, 2.2] }); this.c = K.inst(400, 0xffffff); this.cm = K.sphere(.11, COL.pur); this.pin = K.tube(null, COL.pur, .02); this.g = K.sphere(.08, COL.dark); this.gl = K.label('', 'pt'); this.cl = K.label('', 'pt pur'); },
  in(p, x, y) { return p.s === 0 ? (x >= 0 && x <= 2 && y >= 0 && y <= 2) : (x >= 0 && y >= 0 && x + y <= 2); },
  calc(p) { let m = 0, mx = 0, my = 0, N = 160, h = 2 / N; for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) { const x = h * (i + .5), y = h * (j + .5); if (!this.in(p, x, y)) continue; const r = (1 + p.a * x + p.b * y) * h * h; m += r; mx += x * r; my += y * r; } return [m, mx / m, my / m]; },
  update(K, p) { const { V } = K, n = 20, h = 2 / n, L = [], c = new K.THREE.Color();
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const x = h * (i + .5), y = h * (j + .5); if (!this.in(p, x, y)) continue; const r = 1 + p.a * x + p.b * y, z = .35 * r, q = V(x, y, z / 2);
      L.push([q.x, q.y, q.z, h * .92, z, h * .92, '#' + K.heat(r / 4, c, '#d8f3ec', '#ff8a3d', '#13a58a').getHexString()]); }
    K.setInst(this.c, L); const [m, xb, yb] = this.calc(p), top = .35 * (1 + p.a * xb + p.b * yb);
    this.cm.position.copy(V(xb, yb, top + .7)); K.retube(this.pin, [V(xb, yb, 0), V(xb, yb, top + .7)]); this.cl.position.copy(V(xb, yb, top + 1.05)); this.cl.userData.set(tr(W("og'irlik markazi", 'центр масс', 'centre of mass')));
    const gx = p.s === 0 ? 1 : 2 / 3; this.g.position.copy(V(gx, gx, .02)); this.gl.position.copy(V(gx, gx, -.25)); this.gl.userData.set(tr(W('geometrik markaz', 'геом. центр', 'centroid')));
  },
  read(p) { const [m, xb, yb] = this.calc(p); return [['m = ∬ρ dA', F(m, 3), null], ['x̄', F(xb, 3), xb / 2], ['ȳ', F(yb, 3), yb / 2]]; }
};

// ---------- 6.4 triple integral: voxel ball and spherical coordinates ----------
SC.triple = {
  cam: [5.5, 4.5, 6.5], tgt: [0, 0, 0],
  params: [{ k: 'm', l: W("ko'rinish", 'вид', 'view'), min: 0, max: 1, step: 1, v: 0, opts: [W('kubiklar', 'кубики', 'voxels'), W('sferik koord.', 'сферич. коорд.', 'spherical coords')] },
           { k: 'n', l: W('bo\'linish n', 'разбиение n', 'grid n'), min: 3, max: 18, step: 1, v: 8, show: p => p.m === 0 },
           { k: 'rho', l: 'ρ', min: .3, max: 2, step: .01, v: 1.6, show: p => p.m === 1 }, { k: 'th', l: 'θ, °', min: 0, max: 180, step: 1, v: 50, show: p => p.m === 1 }, { k: 'ph', l: 'φ, °', min: 0, max: 360, step: 1, v: 40, show: p => p.m === 1 }],
  play: { k: 'n', dur: 7 },
  init(K) { K.axes3({ x: [-2.4, 2.6], y: [-2.4, 2.6], z: [-2.2, 2.6] }); this.v = K.inst(6000, 0xffffff); this.ball = K.sphere(1.6, COL.sky, { transparent: true, opacity: .12, depthWrite: false });
    this.sp = K.sphere(1, COL.teal, { transparent: true, opacity: .14, depthWrite: false }); this.pt = K.sphere(.1, COL.pur); this.r = K.tube(null, COL.pur, .025); this.drop = K.line(null, COL.pur, true); this.pr = K.line(null, COL.grey, true);
    this.arcT = K.tube(null, COL.org, .02); this.arcF = K.tube(null, COL.gold, .02); this.lt = K.label('θ', 'pt org'); this.lf = K.label('φ', 'pt gold'); this.lr = K.label('ρ', 'pt pur'); },
  count(p) { const R = 1.6, h = 2 * R / p.n; let c = 0; for (let i = 0; i < p.n; i++) for (let j = 0; j < p.n; j++) for (let k = 0; k < p.n; k++) { const x = -R + h * (i + .5), y = -R + h * (j + .5), z = -R + h * (k + .5); if (x * x + y * y + z * z <= R * R) c++; } return [c, h]; },
  update(K, p) {
    const { V } = K, m0 = p.m === 0; this.v.visible = this.ball.visible = m0; [this.sp, this.pt, this.r, this.drop, this.pr, this.arcT, this.arcF, this.lt, this.lf, this.lr].forEach(o => o.visible = !m0);
    if (m0) { const R = 1.6, h = 2 * R / p.n, L = []; for (let i = 0; i < p.n; i++) for (let j = 0; j < p.n; j++) for (let k = 0; k < p.n; k++) { const x = -R + h * (i + .5), y = -R + h * (j + .5), z = -R + h * (k + .5); if (x * x + y * y + z * z <= R * R) { const q = V(x, y, z); L.push([q.x, q.y, q.z, h * .9, h * .9, h * .9, k % 2 ? '#ffb27a' : '#ff8a3d']); } } K.setInst(this.v, L); return; }
    const r = p.rho, t = p.th * deg, f = p.ph * deg, P = V(r * Math.sin(t) * Math.cos(f), r * Math.sin(t) * Math.sin(f), r * Math.cos(t));
    this.sp.scale.setScalar(r); this.pt.position.copy(P); K.retube(this.r, [V(0, 0, 0), P]); this.lr.position.copy(P.clone().multiplyScalar(.55).add(V(0, 0, .2)));
    const Q = V(r * Math.sin(t) * Math.cos(f), r * Math.sin(t) * Math.sin(f), 0); K.setLine(this.drop, [P, Q]); K.setLine(this.pr, [V(0, 0, 0), Q]);
    const at = [], af = []; for (let i = 0; i <= 30; i++) { const a = t * i / 30; at.push(V(.6 * Math.sin(a) * Math.cos(f), .6 * Math.sin(a) * Math.sin(f), .6 * Math.cos(a))); const b = f * i / 30; af.push(V(.5 * Math.cos(b), .5 * Math.sin(b), 0)); }
    K.retube(this.arcT, t > .02 ? at : null); K.retube(this.arcF, f > .02 ? af : null); this.lt.position.copy(at[15].clone().multiplyScalar(1.4)); this.lf.position.copy(af[15].clone().multiplyScalar(1.5));
  },
  read(p) { if (p.m === 0) { const [c, h] = this.count(p), V = 4 / 3 * Math.PI * 1.6 ** 3; return [[W('kubiklar', 'кубиков', 'cubes'), String(c), null], ['Σ ΔV', F(c * h ** 3, 3), null], ['4/3·πR³', F(V, 3), null], [W('xato', 'ошибка', 'error'), F(Math.abs(c * h ** 3 - V), 3), clamp(Math.abs(c * h ** 3 - V) / 4, 0, 1)]]; }
    const r = p.rho, t = p.th * deg, f = p.ph * deg; return [['x = ρ sinθ cosφ', F(r * Math.sin(t) * Math.cos(f), 3), null], ['y = ρ sinθ sinφ', F(r * Math.sin(t) * Math.sin(f), 3), null], ['z = ρ cosθ', F(r * Math.cos(t), 3), null], ['dV = ρ² sinθ dρ dθ dφ', '', null]]; }
};

// ---------- 7.1 line integrals: fence (1st kind) and work (2nd kind) ----------
const L71 = t => [-2.4 + 4.8 * t, 1.1 * Math.sin(2.2 * Math.PI * t)], h71 = (x, y) => 1 + .25 * x + .3 * Math.cos(y);
SC.line = {
  cam: [5.5, 5, 7], tgt: [0, .7, 0],
  params: [{ k: 'm', l: W('tur', 'род', 'kind'), min: 0, max: 1, step: 1, v: 0, opts: [W('I tur: devor', 'I рода: забор', '1st: fence'), W('II tur: ish', 'II рода: работа', '2nd: work')] },
           { k: 's', l: W('yo\'l qismi', 'часть пути', 'progress'), min: 0, max: 1, step: .005, v: .7 }, { k: 'R', l: 'R', min: .6, max: 2.2, step: .01, v: 1.6, show: p => p.m === 1 }],
  play: { k: 's', dur: 7 },
  init(K) { K.axes3({ x: [-3, 3.2], y: [-2.6, 2.8], z: [0, 2.4] }); K.floorGrid(-2.8, 2.8, -2.4, 2.4, .4, 0);
    this.path = K.tube(null, COL.dark, .025); this.fence = K.surf(160, 1, { opacity: .6 }); this.top = K.tube(null, COL.teal, .03); this.dot = K.sphere(.1, COL.org);
    this.arr = []; for (let i = 0; i < 81; i++) this.arr.push(K.arrow(COL.blue, .012)); this.F = K.arrow(COL.org, .03); },
  fenceArea(s) { return simpson(t => { const [x, y] = L71(t), dx = 4.8, dy = 1.1 * 2.2 * Math.PI * Math.cos(2.2 * Math.PI * t); return h71(x, y) * Math.hypot(dx, dy); }, 0, Math.max(s, 1e-6), 400); },
  update(K, p) {
    const { V } = K, m1 = p.m === 1; this.fence.visible = this.top.visible = !m1; this.arr.forEach(a => a.visible = m1); this.F.visible = m1;
    if (!m1) { const pts = []; for (let i = 0; i <= 160; i++) { const [x, y] = L71(i / 160); pts.push(V(x, y, .01)); } K.retube(this.path, pts);
      this.fence.userData.set((u, v) => { const [x, y] = L71(u * p.s); return V(x, y, v * h71(x, y)); }, (u, v, q, c) => K.heat(v, c, '#d8f3ec', '#13a58a', '#a7e3d4'), 1000);
      K.retube(this.top, p.s > .01 ? K.sample(t => 0, 0, p.s, 100, t => { const [x, y] = L71(t); return V(x, y, h71(x, y)); })[0] : null);
      const [x, y] = L71(p.s); this.dot.position.copy(V(x, y, h71(x, y))); return; }
    const R = p.R, pts = []; for (let i = 0; i <= 96; i++) { const a = 2 * Math.PI * i / 96; pts.push(V(R * Math.cos(a), R * Math.sin(a), .01)); } K.retube(this.path, pts);
    let k = 0; for (let i = -4; i <= 4; i++) for (let j = -4; j <= 4; j++) { const x = i * .6, y = j * .6, a = this.arr[k++]; a.userData.set(V(x, y, .02), V(x - .18 * y, y + .18 * x, .02)); }
    const a = 2 * Math.PI * p.s, x = R * Math.cos(a), y = R * Math.sin(a); this.dot.position.copy(V(x, y, .05)); this.F.userData.set(V(x, y, .05), V(x - .35 * y, y + .35 * x, .05));
  },
  read(p) { if (p.m === 0) return [['z = 1 + 0,25x + 0,3 cos y', '', null], ['∫ f ds', F(this.fenceArea(p.s), 3), p.s], [W('to\'liq', 'полный', 'full'), F(this.fenceArea(1), 3), null]];
    const W_ = p.R * p.R * 2 * Math.PI * p.s; return [['F = (−y; x)', '', null], [W('ish ∫ F·dr', 'работа ∫ F·dr', 'work ∫ F·dr'), F(W_, 3), p.s], ['∮ = ∬ 2 dA = 2πR²', F(2 * Math.PI * p.R ** 2, 3), null]]; }
};

// ---------- 7.2 surface integrals: normals and flux ----------
SC.surfint = {
  cam: [5.5, 4.5, 6], tgt: [0, .6, 0],
  params: [{ k: 'k', l: W('maydon', 'поле', 'field'), min: 0, max: 1, step: 1, v: 0, opts: ['F = (x; y; z)', 'F = (0; 0; 1)'] }, { k: 'R', l: 'R', min: .6, max: 2, step: .01, v: 1.4 }],
  play: { k: 'R', dur: 6 },
  init(K) { K.axes3({ x: [-2.6, 2.8], y: [-2.6, 2.8], z: [-2.2, 2.8] }); this.S = K.surf(40, 60, { opacity: .55 }); this.n = []; for (let i = 0; i < 60; i++) this.n.push(K.arrow(COL.pur, .014)); this.f = []; for (let i = 0; i < 60; i++) this.f.push(K.arrow(COL.org, .014)); },
  update(K, p) {
    const { V } = K, R = p.R, half = p.k === 1;
    this.S.userData.set((u, v) => { const t = (half ? Math.PI / 2 : Math.PI) * u, f = 2 * Math.PI * v; return V(R * Math.sin(t) * Math.cos(f), R * Math.sin(t) * Math.sin(f), R * Math.cos(t)); },
      (u, v, q, c) => { const t = (half ? Math.PI / 2 : Math.PI) * u, fn = p.k === 0 ? R : Math.cos(t); return K.heat(p.k === 0 ? .9 : (fn + 1) / 2, c, '#7c5cff', '#ff8a3d', '#ffe9d6'); }, 5);
    let i = 0; for (let a = 0; a < 6; a++) for (let b = 0; b < 10; b++) { const t = (half ? Math.PI / 2 : Math.PI) * (a + .5) / 6, f = 2 * Math.PI * b / 10, nx = Math.sin(t) * Math.cos(f), ny = Math.sin(t) * Math.sin(f), nz = Math.cos(t), P = V(R * nx, R * ny, R * nz);
      this.n[i].userData.set(P, V(R * nx + .35 * nx, R * ny + .35 * ny, R * nz + .35 * nz)); const F_ = p.k === 0 ? [nx * R * .35, ny * R * .35, nz * R * .35] : [0, 0, .45]; this.f[i].userData.set(P, V(R * nx + F_[0], R * ny + F_[1], R * nz + F_[2])); i++; }
  },
  read(p) { const R = p.R; return p.k === 0 ? [['S = 4πR²', F(4 * Math.PI * R * R, 3), null], ['F·n = R', F(R, 3), null], ['Π = ∯ F·n dS = 4πR³', F(4 * Math.PI * R ** 3, 3), null]]
    : [[W('yarim sfera: S = 2πR²', 'полусфера: S = 2πR²', 'hemisphere: S = 2πR²'), F(2 * Math.PI * R * R, 3), null], ['F·n = cos θ', '', null], ['Π = πR²', F(Math.PI * R * R, 3), null]]; }
};

// ---------- 7.3 scalar and vector fields ----------
const u73 = (x, y) => .18 * (x * x + 2 * y * y);
SC.fields = {
  cam: [6, 6, 6.5], tgt: [0, .5, 0],
  params: [{ k: 'm', l: W('maydon', 'поле', 'field'), min: 0, max: 1, step: 1, v: 0, opts: [W('skalyar: grad', 'скалярное: grad', 'scalar: grad'), W('vektor: div', 'векторное: div', 'vector: div')] },
           { k: 'b', l: W('yo\'nalish l, °', 'направление l, °', 'direction l, °'), min: 0, max: 360, step: 1, v: 60, show: p => p.m === 0 }, { k: 's', l: W('manba kuchi s', 'мощность источника s', 'source strength s'), min: -1, max: 1, step: .01, v: .6, show: p => p.m === 1 }],
  play: { k: 'b', dur: 8 },
  init(K) { K.axes3({ x: [-3, 3.2], y: [-3, 3.2], z: [-2.4, 3] }); this.S = K.surf(60, 60, { opacity: .6 }); this.fl = K.surf(60, 60, { opacity: .55 });
    this.g = K.arrow(COL.red, .03); this.l = K.arrow(COL.blue, .03); this.P = K.sphere(.09, COL.dark); this.gl = K.label('∇u', 'pt red'); this.ll = K.label('l', 'pt blue');
    this.va = []; for (let i = 0; i < 125; i++) this.va.push(K.arrow(COL.org, .012)); this.sph = K.sphere(1.3, COL.sky, { transparent: true, opacity: .15, depthWrite: false }); },
  update(K, p) {
    const { V } = K, m0 = p.m === 0; [this.S, this.fl, this.g, this.l, this.P, this.gl, this.ll].forEach(o => o.visible = m0); this.va.forEach(a => a.visible = !m0); this.sph.visible = !m0;
    if (m0) { heightSurf(K, this.S, u73, -2.6, 2.6, -2.6, 2.6, 1, '#13a58a', '#f2b01e', 0, 3.6);
      this.fl.userData.set((u, v) => V(-2.6 + 5.2 * u, -2.6 + 5.2 * v, -2), (u, v, q, c) => { const z = u73(-2.6 + 5.2 * u, -2.6 + 5.2 * v); return K.heat((Math.floor(z * 5) / 5) / 3.6, c, '#ffffff', '#7c5cff', '#d9d2ff'); }, 1000);
      const x = 1.2, y = .9, P = V(x, y, -2); this.P.position.copy(P); const gx = .36 * x, gy = .72 * y; this.g.userData.set(P, V(x + 1.4 * gx, y + 1.4 * gy, -2)); const b = p.b * deg;
      this.l.userData.set(P, V(x + Math.cos(b), y + Math.sin(b), -2)); this.gl.position.copy(V(x + 1.6 * gx, y + 1.6 * gy, -1.8)); this.ll.position.copy(V(x + 1.2 * Math.cos(b), y + 1.2 * Math.sin(b), -1.8)); return; }
    let i = 0; for (let a = -2; a <= 2; a++) for (let b = -2; b <= 2; b++) for (let c = -2; c <= 2; c++) { const x = a * .9, y = b * .9, z = c * .9; this.va[i++].userData.set(V(x, y, z), V(x + .3 * p.s * x, y + .3 * p.s * y, z + .3 * p.s * z)); }
  },
  read(p) { if (p.m === 0) { const x = 1.2, y = .9, gx = .36 * x, gy = .72 * y, b = p.b * deg, d = gx * Math.cos(b) + gy * Math.sin(b);
      return [['u = 0,18(x² + 2y²)', '', null], ['∇u(1,2; 0,9)', '(' + F(gx, 3) + '; ' + F(gy, 3) + ')', null], ['|∇u|', F(Math.hypot(gx, gy), 3), null], ['∂u/∂l = ∇u·l₀', F(d, 3), clamp((d / Math.hypot(gx, gy) + 1) / 2, 0, 1)]]; }
    return [['F = s·(x; y; z)', '', null], ['div F = 3s', F(3 * p.s, 3), (p.s + 1) / 2], [W('shar orqali oqim', 'поток через шар', 'flux out of ball'), F(3 * p.s * 4 / 3 * Math.PI * 1.3 ** 3, 3), null],
      [W('nuqta', 'точка', 'point'), tr(p.s > .01 ? W('manba', 'источник', 'source') : p.s < -.01 ? W('quyilish', 'сток', 'sink') : W('neytral', 'нейтр.', 'neutral')), null]]; }
};

// ---------- 7.4 circulation and curl: paddle wheel in a vortex ----------
SC.curl = {
  cam: [4.5, 6.5, 6.5], tgt: [0, 0, 0],
  params: [{ k: 'w', l: W('aylanish ω', 'вращение ω', 'rotation ω'), min: -1.5, max: 1.5, step: .01, v: 1 }, { k: 's', l: W('manba s', 'источник s', 'source s'), min: -1, max: 1, step: .01, v: 0 }, { k: 'R', l: 'R', min: .5, max: 2.4, step: .01, v: 1.5 }],
  play: null,
  init(K) { K.floorGrid(-3, 3, -3, 3, .5, 0); K.axes3({ x: [-3.2, 3.4], y: [-3.2, 3.4], z: [0, 1.6] }); this.arr = []; for (let i = 0; i < 169; i++) this.arr.push(K.arrow(COL.blue, .011));
    this.c = K.tube(null, COL.org, .03); this.wheel = K.add(new K.THREE.Group()); for (let i = 0; i < 4; i++) { const b = new K.THREE.Mesh(new K.THREE.BoxGeometry(.9, .25, .04), K.mat(i % 2 ? COL.pur : COL.gold)); b.rotation.y = i * Math.PI / 4; this.wheel.add(b); }
    this.wheel.position.copy(K.V(0, 0, .2)); this.parts = []; for (let i = 0; i < 70; i++) { const m = K.sphere(.045, COL.teal); m.userData.p = [Math.random() * 6 - 3, Math.random() * 6 - 3]; this.parts.push(m); } },
  update(K, p) { const { V } = K; let k = 0; for (let i = -6; i <= 6; i++) for (let j = -6; j <= 6; j++) { const x = i * .5, y = j * .5, fx = -p.w * y + p.s * x, fy = p.w * x + p.s * y; this.arr[k++].userData.set(V(x, y, .02), V(x + .16 * fx, y + .16 * fy, .02)); }
    const pts = []; for (let i = 0; i <= 96; i++) { const a = 2 * Math.PI * i / 96; pts.push(V(p.R * Math.cos(a), p.R * Math.sin(a), .03)); } K.retube(this.c, pts); },
  tick(K, p, dt) { this.wheel.rotation.y += p.w * dt; this.parts.forEach(m => { let [x, y] = m.userData.p; const fx = -p.w * y + p.s * x, fy = p.w * x + p.s * y; x += fx * dt * .6; y += fy * dt * .6;
      if (Math.abs(x) > 3 || Math.abs(y) > 3 || Math.hypot(x, y) < .08 || Math.random() < .002) { x = Math.random() * 6 - 3; y = Math.random() * 6 - 3; } m.userData.p = [x, y]; m.position.copy(K.V(x, y, .06)); }); },
  read(p) { return [['F = ω(−y; x) + s(x; y)', '', null], ['rot F = 2ω', F(2 * p.w, 3), (p.w + 1.5) / 3], ['Γ = ∮F·dr = 2ω·πR²', F(2 * p.w * Math.PI * p.R ** 2, 3), null], ['div F = 2s', F(2 * p.s, 3), (p.s + 1) / 2]]; }
};
