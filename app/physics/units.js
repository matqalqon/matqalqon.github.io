// The units in the Physics worked examples (owner, 2026-12-28: "for every unit add a ? sign, and when students hover on them show
// what it means"). unitMark(html) finds a unit right after a number (100 min, 2,2 mks, 0,8c, 9,8 m/s², 5 кДж, 3 μF) in already
// escaped text and wraps it: <span class="un" data-u="…">unit<sup>?</sup></span>. unitInfo(token) gives the card: the unit's
// name in words, what it measures and how it relates to the SI units. A token it cannot read whole is left as it is.
// Inlined into physics.html's module script (where W, tx and esc exist).
const UB = {   // base units: symbols in the three languages' spelling -> name, quantity, note
  m: { s: ['m', 'м'], n: W('metr', 'метр', 'metre'), q: W('uzunlik', 'длина', 'length'), si: 1 },
  s: { s: ['s', 'с'], n: W('sekund', 'секунда', 'second'), q: W('vaqt', 'время', 'time'), si: 1 },
  g: { s: ['g', 'г'], n: W('gramm', 'грамм', 'gram'), q: W('massa', 'масса', 'mass'), x: W('1 g = 10⁻³ kg', '1 г = 10⁻³ кг', '1 g = 10⁻³ kg') },
  K: { s: ['K', 'К'], n: W('kelvin', 'кельвин', 'kelvin'), q: W('mutlaq harorat', 'абсолютная температура', 'absolute temperature'), x: W('T(K) = t(°C) + 273', 'T(К) = t(°C) + 273', 'T(K) = t(°C) + 273'), si: 1 },
  degC: { s: ['°C'], n: W('Selsiy gradusi', 'градус Цельсия', 'degree Celsius'), q: W('harorat', 'температура', 'temperature'), x: W('0 °C — muz eriydi, 100 °C — suv qaynaydi', '0 °C — тает лёд, 100 °C — кипит вода', '0 °C ice melts, 100 °C water boils') },
  deg: { s: ['°'], n: W('gradus', 'градус', 'degree'), q: W('burchak', 'угол', 'angle'), x: W('360° = 2π rad', '360° = 2π рад', '360° = 2π rad') },
  A: { s: ['A', 'А'], n: W('amper', 'ампер', 'ampere'), q: W('tok kuchi', 'сила тока', 'electric current'), si: 1 },
  V: { s: ['V', 'В'], n: W('volt', 'вольт', 'volt'), q: W('kuchlanish (potensiallar farqi)', 'напряжение (разность потенциалов)', 'voltage (potential difference)'), x: W('1 V = 1 J/C', '1 В = 1 Дж/Кл', '1 V = 1 J/C') },
  J: { s: ['J', 'Дж'], n: W('joul', 'джоуль', 'joule'), q: W('energiya, ish, issiqlik miqdori', 'энергия, работа, количество теплоты', 'energy, work, heat'), x: W('1 J = 1 N·m', '1 Дж = 1 Н·м', '1 J = 1 N·m') },
  N: { s: ['N', 'Н'], n: W('nyuton', 'ньютон', 'newton'), q: W('kuch', 'сила', 'force'), x: W('1 N = 1 kg·m/s²', '1 Н = 1 кг·м/с²', '1 N = 1 kg·m/s²') },
  Pa: { s: ['Pa', 'Па'], n: W('paskal', 'паскаль', 'pascal'), q: W('bosim', 'давление', 'pressure'), x: W('1 Pa = 1 N/m²', '1 Па = 1 Н/м²', '1 Pa = 1 N/m²') },
  W: { s: ['W', 'Вт'], n: W('vatt', 'ватт', 'watt'), q: W('quvvat', 'мощность', 'power'), x: W('1 W = 1 J/s', '1 Вт = 1 Дж/с', '1 W = 1 J/s') },
  Hz: { s: ['Hz', 'Гц'], n: W('gers', 'герц', 'hertz'), q: W('chastota', 'частота', 'frequency'), x: W('1 Hz = 1 tebranish sekundiga (1/s)', '1 Гц = 1 колебание в секунду (1/с)', '1 Hz = one cycle per second (1/s)') },
  Ohm: { s: ['Ω', 'Ом'], n: W('om', 'ом', 'ohm'), q: W('elektr qarshilik', 'электрическое сопротивление', 'electrical resistance'), x: W('1 Ω = 1 V/A', '1 Ом = 1 В/А', '1 Ω = 1 V/A') },
  F: { s: ['F', 'Ф'], n: W('farad', 'фарад', 'farad'), q: W('elektr sig\'imi', 'электроёмкость', 'capacitance'), x: W('1 F = 1 C/V', '1 Ф = 1 Кл/В', '1 F = 1 C/V') },
  T: { s: ['T', 'Тл'], n: W('tesla', 'тесла', 'tesla'), q: W('magnit induksiyasi', 'магнитная индукция', 'magnetic field (induction)') },
  H: { s: ['H', 'Гн'], n: W('genri', 'генри', 'henry'), q: W('induktivlik', 'индуктивность', 'inductance') },
  Wb: { s: ['Wb', 'Вб'], n: W('veber', 'вебер', 'weber'), q: W('magnit oqimi', 'магнитный поток', 'magnetic flux'), x: W('1 Wb = 1 T·m²', '1 Вб = 1 Тл·м²', '1 Wb = 1 T·m²') },
  C: { s: ['C', 'Кл'], n: W('kulon', 'кулон', 'coulomb'), q: W('elektr zaryadi', 'электрический заряд', 'electric charge'), x: W('1 C = 1 A·s', '1 Кл = 1 А·с', '1 C = 1 A·s') },
  eV: { s: ['eV', 'эВ'], n: W('elektronvolt', 'электронвольт', 'electronvolt'), q: W('energiya (atom va yadro fizikasida)', 'энергия (в атомной и ядерной физике)', 'energy (in atomic and nuclear physics)'), x: W('1 eV = 1,6·10⁻¹⁹ J', '1 эВ = 1,6·10⁻¹⁹ Дж', '1 eV = 1.6·10⁻¹⁹ J') },
  mol: { s: ['mol', 'моль'], n: W('mol', 'моль', 'mole'), q: W('modda miqdori', 'количество вещества', 'amount of substance'), x: W('1 mol da 6,02·10²³ ta zarra', 'в 1 моль 6,02·10²³ частиц', '6.02·10²³ particles in 1 mol'), si: 1 },
  L: { s: ['l', 'L', 'л'], n: W('litr', 'литр', 'litre'), q: W('hajm', 'объём', 'volume'), x: W('1 l = 1 dm³ = 10⁻³ m³', '1 л = 1 дм³ = 10⁻³ м³', '1 L = 1 dm³ = 10⁻³ m³'), np: 1 },
  rad: { s: ['rad', 'рад'], n: W('radian', 'радиан', 'radian'), q: W('burchak', 'угол', 'angle'), x: W('2π rad = 360°', '2π рад = 360°', '2π rad = 360°'), np: 1 },
  min: { s: ['min', 'мин'], n: W('minut', 'минута', 'minute'), q: W('vaqt', 'время', 'time'), x: W('1 min = 60 s', '1 мин = 60 с', '1 min = 60 s'), np: 1 },
  h: { s: ['soat', 'h', 'ч', 'час'], n: W('soat', 'час', 'hour'), q: W('vaqt', 'время', 'time'), x: W('1 soat = 3600 s', '1 ч = 3600 с', '1 h = 3600 s'), np: 1 },
  d: { s: ['kun', 'суток', 'days'], n: W('sutka', 'сутки', 'day'), q: W('vaqt', 'время', 'time'), x: W('1 sutka = 24 soat', '1 сутки = 24 ч', '1 day = 24 h'), np: 1 },
  yr: { s: ['yil', 'yr', 'years', 'год', 'года', 'лет'], n: W('yil', 'год', 'year'), q: W('vaqt', 'время', 'time'), x: W('1 yil ≈ 3,16·10⁷ s', '1 год ≈ 3,16·10⁷ с', '1 yr ≈ 3.16·10⁷ s'), np: 1 },
  rev: { s: ['ayl', 'об', 'turns'], n: W('aylanish', 'оборот', 'revolution (turn)'), q: W('aylanishlar soni', 'число оборотов', 'number of turns'), x: W('1 aylanish = 2π rad', '1 оборот = 2π рад', '1 turn = 2π rad'), np: 1 },
  c: { s: ['c'], n: W('yorug\'lik tezligi', 'скорость света', 'the speed of light'), q: W('tezlik (nisbiylik nazariyasida tezlik c ning ulushi bilan yoziladi)', 'скорость (в теории относительности скорость пишут в долях c)', 'speed (in relativity speeds are written as fractions of c)'), x: W('c = 3·10⁸ m/s; 0,8c = 0,8 · 3·10⁸ m/s', 'c = 3·10⁸ м/с; 0,8c = 0,8 · 3·10⁸ м/с', 'c = 3·10⁸ m/s; 0.8c = 0.8 · 3·10⁸ m/s'), np: 1, glue: 1 },
  u: { s: ['u'], n: W('atom massa birligi', 'атомная единица массы', 'atomic mass unit'), q: W('atom va yadro massasi', 'масса атомов и ядер', 'mass of atoms and nuclei'), x: W('1 u = 1,66·10⁻²⁷ kg', '1 u = 1,66·10⁻²⁷ кг', '1 u = 1.66·10⁻²⁷ kg'), np: 1 },
  AU: { s: ['AU', 'a.b.'], n: W('astronomik birlik', 'астрономическая единица', 'astronomical unit'), q: W('masofa (Quyosh tizimida)', 'расстояние (в Солнечной системе)', 'distance (in the Solar System)'), x: W('1 AU ≈ 1,5·10¹¹ m (Yerdan Quyoshgacha)', '1 а.е. ≈ 1,5·10¹¹ м (от Земли до Солнца)', '1 AU ≈ 1.5·10¹¹ m (Earth to Sun)'), np: 1 },
  rpm: { s: ['rpm'], n: W('aylanish minutiga', 'оборотов в минуту', 'revolutions per minute'), q: W('aylanish chastotasi', 'частота вращения', 'rotation rate'), np: 1 },
};
const UP = [   // prefixes: spellings, name, power of ten
  [['k', 'к'], W('kilo', 'кило', 'kilo'), '10³'], [['M', 'М'], W('mega', 'мега', 'mega'), '10⁶'], [['G', 'Г'], W('giga', 'гига', 'giga'), '10⁹'],
  [['m', 'м'], W('milli', 'милли', 'milli'), '10⁻³'], [['μ', 'mk', 'мк'], W('mikro', 'микро', 'micro'), '10⁻⁶'], [['n', 'н'], W('nano', 'нано', 'nano'), '10⁻⁹'],
  [['p', 'п'], W('piko', 'пико', 'pico'), '10⁻¹²'], [['f', 'ф'], W('femto', 'фемто', 'femto'), '10⁻¹⁵'], [['c', 's', 'с'], W('santi', 'санти', 'centi'), '10⁻²']];
const SUP = { '²': 2, '³': 3, '⁻¹': -1, '⁻²': -2, '⁻³': -3 };
// one factor such as km, μF, s², см⁻³: [base key, prefix or null, power]
function uFactor(f) {
  const m = /^(.*?)(⁻?[¹²³])?$/.exec(f); let b = m[1], pw = m[2] ? SUP[m[2]] : 1; if (!b) return null;
  if (b === 'kg' || b === 'кг') return ['g', UP[0], pw];
  for (const k in UB) if (UB[k].s.includes(b)) return [k, null, pw];
  if (b === 'sm') return ['m', UP[8], pw];                          // Uzbek "sm" = santimetr
  for (const p of UP) for (const ps of p[0]) if (b.startsWith(ps) && b.length > ps.length) {
    const r = b.slice(ps.length); for (const k in UB) if (!UB[k].np && UB[k].s.includes(r) && !(p[0][0] === 'c' && k !== 'm')) return [k, p, pw]; }
  return null;
}
// quantities of the common compound units, by their base form
const UQ = { 'm/s': W('tezlik', 'скорость', 'speed'), 'm/h': W('tezlik', 'скорость', 'speed'), 'm/s²': W('tezlanish', 'ускорение', 'acceleration'),
  'rad/s': W('burchak tezlik', 'угловая скорость', 'angular velocity'), 'rad/s²': W('burchak tezlanish', 'угловое ускорение', 'angular acceleration'),
  'rev/s': W('aylanish chastotasi', 'частота вращения', 'rotation rate'), 'rev/min': W('aylanish chastotasi', 'частота вращения', 'rotation rate'),
  'N/m': W('bikrlik (prujina)', 'жёсткость (пружины)', 'stiffness (of a spring)'), 'g·m²': W('inersiya momenti', 'момент инерции', 'moment of inertia'),
  'V/m': W('elektr maydon kuchlanganligi', 'напряжённость электрического поля', 'electric field strength'), 'Ohm·m': W('solishtirma qarshilik', 'удельное сопротивление', 'resistivity'),
  'J/g': W('solishtirma issiqlik (1 kg uchun)', 'удельная теплота (на 1 кг)', 'specific heat (per kg)'), 'J/K': W('issiqlik sig\'imi yoki entropiya o\'zgarishi', 'теплоёмкость или изменение энтропии', 'heat capacity or change of entropy'),
  'g/mol': W('molyar massa', 'молярная масса', 'molar mass'), 'F/m': W('elektr doimiysi birligi', 'единица электрической постоянной', 'unit of the electric constant'),
  'm⁻³': W('konsentratsiya (1 m³ dagi zarralar)', 'концентрация (частиц в 1 м³)', 'concentration (particles per m³)'), 'm²/s': W('diffuziya koeffitsiyenti', 'коэффициент диффузии', 'diffusion coefficient'),
  's⁻¹': W('chastota yoki yemirilish doimiysi (1/s)', 'частота или постоянная распада (1/с)', 'frequency or decay constant (1/s)'), 'm²': W('yuza', 'площадь', 'area'), 'm³': W('hajm', 'объём', 'volume') };
const sp = x => ({ 2: '²', 3: '³', '-1': '⁻¹', '-2': '⁻²', '-3': '⁻³' }[x] || '');
function unitInfo(tok) {
  if (/^kT(\/|$)/.test(tok)) return null;   // kT is Boltzmann's constant times the temperature in the formulas, not kilotesla
  const parts = tok.split('/'); if (parts.length > 2) return null; const fs = [];
  for (let i = 0; i < parts.length; i++) for (const f of parts[i].split('·')) { const r = uFactor(f); if (!r) return null; fs.push([...r, i]); }
  if (!fs.length) return null;
  const word = ([k, p, pw]) => (p ? tx(p[1]) : '') + (k === 'g' && p ? tx(UB.g.n) : tx(UB[k].n)) + (pw !== 1 ? sp(pw) : '');
  const name = parts.length === 2 ? fs.filter(f => !f[3]).map(word).join(' · ') + ' / ' + fs.filter(f => f[3]).map(word).join(' · ') : fs.map(word).join(' · ');
  let q, x;
  if (fs.length === 1) { const [k, p, pw] = fs[0]; q = pw === 1 ? (k === 'g' && p ? W('massa (SI asosiy birligi)', 'масса (основная единица СИ)', 'mass (an SI base unit)') : UB[k].q) : UQ[k + sp(pw)] || UB[k].q;
    const b0 = tok.replace(/⁻?[¹²³]$/, '');   // the prefix as a power of ten, said of the plain unit (1 sm = 10⁻² m, also for sm⁻³)
    x = p ? W(`1 ${b0} = ${p[2]} ${UB[k].s[0]}`, `1 ${b0} = ${p[2]} ${UB[k].s[1] || UB[k].s[0]}`, `1 ${b0} = ${p[2]} ${UB[k].s[0]}`) : UB[k].x;
    if (pw < 0 && !UQ[k + sp(pw)]) q = null;   // an inverse unit without a known quantity: the name alone
    if (k === 'g' && p) x = null; }
  else { const key = (i) => fs.filter(f => f[3] === i).map(f => f[0] + (f[2] !== 1 ? sp(f[2]) : '')).join('·'); q = UQ[parts.length === 2 ? key(0) + '/' + key(1) : key(0)] || null; }
  return { name, q: q && tx(q), x: x && tx(x) };
}
// wrap the units of escaped text: a number, an optional space, then a unit token (letters, μ Ω °, powers, / and ·)
function unitMark(h) {
  return h.replace(/(\d(?:[.,]\d+)?(?:·10[⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+)?)(\s?)((?:°C|°|[A-Za-zА-Яа-яμΩ])(?:[A-Za-zА-Яа-яμΩ²³⁻¹·]|\/(?=[A-Za-zА-Яа-яμΩ]))*)(?![A-Za-zА-Яа-я'ʼ])/g, (all, n, s, t) => {
    t = t.replace(/[·]+$/, ''); const i = unitInfo(t); if (!i) return all; if (t === 'c' && s) return all;   // "0,8c": c is glued to its number
    if (t.length === 1 && !s && !/[°ΩμAVJNKWFHTC]/.test(t) && t !== 'c') return all;
    return `${n}${s}<span class="un" data-u="${esc(t)}" tabindex="0">${esc(t)}<sup>?</sup></span>`; });
}
// the card: on hover (mouse) or a tap (touch boards), fades out 2.2 s after the pointer leaves
let UPOP = null;
function unitShow(el) {
  const i = unitInfo(el.dataset.u); if (!i) return; if (!UPOP) { UPOP = document.createElement('div'); UPOP.id = 'unpop'; document.body.append(UPOP); }
  UPOP.replaceChildren(); const b = document.createElement('b'); b.textContent = el.dataset.u + ' — ' + i.name; UPOP.append(b);
  if (i.q) { const d = document.createElement('div'); d.textContent = U_Q() + ': ' + i.q; UPOP.append(d); }
  if (i.x) { const d = document.createElement('div'); d.className = 'ux'; d.textContent = i.x; UPOP.append(d); }
  const r = el.getBoundingClientRect(); UPOP.style.display = 'block'; const w = UPOP.offsetWidth, h = UPOP.offsetHeight;
  UPOP.style.left = Math.max(8, Math.min(innerWidth - w - 8, r.left + r.width / 2 - w / 2)) + 'px'; UPOP.style.top = (r.top - h - 8 < 8 ? r.bottom + 8 : r.top - h - 8) + 'px';
  UPOP.classList.add('on'); clearTimeout(UPOP._t); UPOP._k = el;
}
const U_Q = () => tx(W('O\'lchaydi', 'Измеряет', 'Measures'));
function unitHide(ms) { if (!UPOP) return; clearTimeout(UPOP._t); UPOP._t = setTimeout(() => { UPOP.classList.remove('on'); UPOP.style.display = 'none'; UPOP._k = null; }, ms); }
document.addEventListener('pointerover', e => { const el = e.target.closest && e.target.closest('.un'); if (el && e.pointerType === 'mouse') unitShow(el); });
document.addEventListener('pointerout', e => { const el = e.target.closest && e.target.closest('.un'); if (el && e.pointerType === 'mouse' && !el.contains(e.relatedTarget)) unitHide(2200); });
document.addEventListener('click', e => { const el = e.target.closest && e.target.closest('.un'); if (el) { e.stopPropagation(); if (UPOP && UPOP._k === el && UPOP.classList.contains('on')) unitHide(0); else { unitShow(el); unitHide(6000); } } else if (UPOP && UPOP._k) unitHide(0); }, true);
document.addEventListener('focusin', e => { const el = e.target.closest && e.target.closest('.un'); if (el) unitShow(el); });
document.addEventListener('focusout', e => { if (e.target.closest && e.target.closest('.un')) unitHide(600); });
