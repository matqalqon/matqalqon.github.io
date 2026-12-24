// The Physics subject's scenes (dist/physics.html): an open textbook on a desk (the owner's reference videos, 2026-12-23).
// The left page is a canvas: the topic's title, the formula of the step, its symbols and a question; the answer hides under a
// paper flap the reader lifts. On the right page a pencil-sketch apparatus (paper-white parts, ink outlines, colour only where
// something happens: current, liquid, light, vectors) rises and animates step by step, exactly as the caption says.
// Inlined into the page's module script, which imports THREE, OrbitControls, LineSegments2, LineSegmentsGeometry, LineMaterial.
// physStage(o): o.lang() -> 'uz'|'ru'|'en', o.onStep(i, n), o.course(), o.topic() (the page's data), o.pageNo().
function physStage(o) {
  let R;
  try { R = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' }); } catch (e) { return null; }
  if (!R.getContext()) return null;
  R.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2)); R.outputColorSpace = THREE.SRGBColorSpace;
  R.toneMapping = THREE.ACESFilmicToneMapping; R.toneMappingExposure = 1.08; R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFSoftShadowMap;
  const CV = R.domElement; CV.className = 'h3d';
  const tx = v => { if (v == null) return ''; if (typeof v === 'string') return v; const s = v[o.lang()] || v.uz || ''; if (v.en && typeof NAMES !== 'undefined') NAMES.set(s, v.en); return s; };
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const ease = k => k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2, clamp = (x, a, b) => Math.max(a, Math.min(b, x)), lerp = (a, b, k) => a + (b - a) * k;
  const col = c => new THREE.Color(c), V3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const W3 = (uz, ru, en) => ({ uz, ru, en });
  // owner 2026-12-24 ("when hovering it should show some kind of information about those things"): the role of each numbered part,
  // shown in a card when the pointer is over the part or its number. Keyed by the part's English name (as the apparatus tags it).
  const PART = {
    'AC source': W3("Tok yo'nalishi va kattaligi davriy o'zgaradigan manba (o'zgaruvchan tok).", 'Источник, у которого направление и величина тока периодически меняются (переменный ток).', 'A source whose current reverses direction and changes size periodically (alternating current).'),
    'Hall plate': W3("Yupqa yarimo'tkazgich plastinka: magnit maydonida tok o'tganda uning chetlari orasida Xoll kuchlanishi hosil bo'ladi.", 'Тонкая полупроводниковая пластинка: в магнитном поле с током между её краями возникает напряжение Холла.', 'A thin semiconductor plate: with a current in a magnetic field, a Hall voltage appears across its edges.'),
    'ammeter': W3("Zanjirdagi tok kuchini o'lchaydi; zanjirga ketma-ket ulanadi.", 'Измеряет силу тока; включается в цепь последовательно.', 'Measures the current; it is connected in series.'),
    'antenna': W3("O'zgaruvchan tok elektromagnit to'lqin nurlatadigan (yoki uni qabul qiladigan) o'tkazgich.", 'Проводник, в котором переменный ток излучает (или принимает) электромагнитную волну.', 'A conductor in which an alternating current radiates (or receives) an electromagnetic wave.'),
    'ball': W3("Tajriba jismi: uning tezligi va balandligi energiyani ko'rsatadi.", 'Тело опыта: его скорость и высота показывают энергию.', 'The test body: its speed and height show the energy.'),
    'battery': W3("Kimyoviy energiyani elektr energiyasiga aylantiradigan EYuK manbai.", 'Источник ЭДС: превращает химическую энергию в электрическую.', 'A source of EMF: turns chemical energy into electrical energy.'),
    'capacitor': W3("Ikki qoplama va dielektrikdan iborat: zaryad va elektr maydon energiyasini to'playdi.", 'Две обкладки и диэлектрик: накапливает заряд и энергию электрического поля.', 'Two plates and a dielectric: it stores charge and the energy of the electric field.'),
    'cart': W3("Relsda kam ishqalanish bilan harakatlanadigan jism (moddiy nuqta modeli).", 'Тело, которое движется по рельсу почти без трения (модель материальной точки).', 'A body moving on the rail with little friction (a model of a material point).'),
    'channel': W3("Yarimo'tkazgichdagi zaryad tashuvchilar oqadigan yo'l.", 'Путь, по которому в полупроводнике текут носители заряда.', 'The path along which charge carriers flow in the semiconductor.'),
    'clock at rest': W3("Kuzatuvchi bilan tinch turgan soat: xususiy vaqtni o'lchaydi.", 'Часы, покоящиеся относительно наблюдателя: отсчитывают его собственное время.', 'A clock at rest with the observer: it measures that observer\'s own time.'),
    'clock on the car': W3("Harakatlanayotgan vagondagi yorug'lik soati: tinch kuzatuvchiga sekinroq yurgandek ko'rinadi.", 'Световые часы в движущемся вагоне: покоящемуся наблюдателю кажется, что они идут медленнее.', 'A light clock on the moving car: to an observer at rest it seems to run slower.'),
    'coil': W3("Sim o'ramlari: tok o'tganda magnit maydon hosil qiladi, maydon o'zgarganda unda EYuK induksiyalanadi.", 'Витки провода: с током создают магнитное поле, при изменении поля в них наводится ЭДС.', 'Turns of wire: with a current they make a magnetic field; a changing field induces an EMF in them.'),
    'collimator': W3("Tirqish va linzadan iborat: yorug'likni parallel dasta qilib beradi.", 'Щель и линза: делает из света параллельный пучок.', 'A slit and a lens: it makes the light into a parallel beam.'),
    'compass': W3("Magnit strelka: magnit maydon yo'nalishini ko'rsatadi.", 'Магнитная стрелка: показывает направление магнитного поля.', 'A magnetic needle: it shows the direction of the magnetic field.'),
    'cooler': W3("Sovutgich: ishchi jism undan Q₂ issiqlikni beradi (past T₂ harorat).", 'Холодильник: рабочее тело отдаёт ему теплоту Q₂ (низкая температура T₂).', 'The cooler: the working body gives it the heat Q₂ (low temperature T₂).'),
    'cross': W3("Kristall panjaraning bir tuguni yoki kesishma belgisi: tuzilmani o'lchash uchun.", 'Узел кристаллической решётки или метка-перекрестие для отсчёта.', 'A node of the crystal lattice or a cross mark used as a reference.'),
    'dielectric': W3("Tok o'tkazmaydigan qatlam: qutblanadi va kondensator sig'imini ε marta oshiradi.", 'Непроводящий слой: поляризуется и увеличивает ёмкость конденсатора в ε раз.', 'A non-conducting layer: it polarises and raises the capacitance ε times.'),
    'electron beam': W3("Tez uchayotgan elektronlar dastasi: magnit maydonida Lorens kuchi uni buradi.", 'Пучок быстрых электронов: в магнитном поле его отклоняет сила Лоренца.', 'A beam of fast electrons: the Lorentz force bends it in a magnetic field.'),
    'falling load m': W3("Tushayotgan yuk: ip orqali shkivga kuch momenti beradi.", 'Падающий груз: через нить создаёт момент силы на шкиве.', 'The falling load: through the thread it gives the pulley a torque.'),
    'flywheel': W3("Maxovik: katta inersiya momenti tufayli aylanishni bir tekis saqlaydi.", 'Маховик: благодаря большому моменту инерции сохраняет равномерное вращение.', 'The flywheel: its large moment of inertia keeps the rotation steady.'),
    'galvanometer': W3("Juda kichik toklarni sezadigan asbob: strelka tok yo'nalishini ham ko'rsatadi.", 'Прибор для очень малых токов: стрелка показывает и направление тока.', 'An instrument for very small currents: its needle also shows the direction.'),
    'gas molecules': W3("Tartibsiz harakatlanayotgan gaz molekulalari: devorga urilib bosim hosil qiladi.", 'Хаотически движущиеся молекулы газа: ударяясь о стенки, создают давление.', 'Gas molecules in random motion: hitting the walls, they make the pressure.'),
    'heater': W3("Isitgich: ishchi jismga Q₁ issiqlik beradi (yuqori T₁ harorat).", 'Нагреватель: отдаёт рабочему телу теплоту Q₁ (высокая температура T₁).', 'The heater: it gives the working body the heat Q₁ (high temperature T₁).'),
    'horseshoe magnet': W3("Taqa shaklidagi doimiy magnit: qutblari orasida deyarli bir jinsli maydon.", 'Постоянный подковообразный магнит: между полюсами почти однородное поле.', 'A permanent horseshoe magnet: an almost uniform field between its poles.'),
    'insulating stand': W3("Izolyator ustun: zaryad yerga oqib ketmasligi uchun.", 'Изолирующая подставка: чтобы заряд не стекал в землю.', 'An insulating stand: it keeps the charge from leaking to the ground.'),
    'iron core': W3("Temir o'zak: magnit maydonni yuzlab marta kuchaytiradi.", 'Железный сердечник: усиливает магнитное поле в сотни раз.', 'An iron core: it makes the magnetic field hundreds of times stronger.'),
    'junction': W3("Tugun: uch yoki undan ko'p o'tkazgich tutashgan nuqta (Kirxgofning 1-qoidasi).", 'Узел: точка, где сходятся три и более проводника (1-е правило Кирхгофа).', 'A junction: a point where three or more wires meet (Kirchhoff\'s first rule).'),
    'lamp': W3("Lampa: tok o'tganda yonadi; yorqinligi quvvatni ko'rsatadi.", 'Лампа: светится при токе; яркость показывает мощность.', 'A lamp: it glows with a current; its brightness shows the power.'),
    'laser': W3("Lazer: bir rangli, kogerent va ingichka yorug'lik dastasi manbai.", 'Лазер: источник монохроматического, когерентного узкого пучка.', 'A laser: a source of a narrow, single-colour, coherent beam.'),
    'longitudinal': W3("Bo'ylama to'lqin: zarralar to'lqin yo'nalishi bo'ylab tebranadi (tovush).", 'Продольная волна: частицы колеблются вдоль направления волны (звук).', 'A longitudinal wave: the particles move along the direction of the wave (sound).'),
    'magnet': W3("Doimiy magnit: atrofida magnit maydon hosil qiladi.", 'Постоянный магнит: создаёт вокруг себя магнитное поле.', 'A permanent magnet: it makes a magnetic field around itself.'),
    'metal sphere': W3("Metall shar: zaryad uning sirtida tekis taqsimlanadi.", 'Металлический шар: заряд распределяется по его поверхности.', 'A metal sphere: the charge spreads evenly over its surface.'),
    'motor': W3("Elektr motor: magnit maydondagi tokli ramka aylanadi (elektr energiyasi → mexanik).", 'Электромотор: рамка с током в магнитном поле вращается (электрическая энергия → механическая).', 'An electric motor: a loop with current turns in a magnetic field (electrical energy → mechanical).'),
    'paper band': W3("Qog'oz lenta: taymer unga nuqtalar qo'yadi, oraliqlar ko'chishni ko'rsatadi.", 'Бумажная лента: таймер ставит на ней точки, промежутки показывают перемещения.', 'A paper band: the timer marks dots on it; the gaps show the displacements.'),
    'partition': W3("To'siq: ikki gazni ajratib turadi; olinganda diffuziya boshlanadi.", 'Перегородка: разделяет два газа; когда её убирают, начинается диффузия.', 'A partition: it keeps the two gases apart; when it is lifted, diffusion begins.'),
    'pendulum': W3("Mayatnik: muvozanat atrofida davriy tebranadi.", 'Маятник: периодически колеблется около положения равновесия.', 'A pendulum: it swings periodically about its equilibrium.'),
    'piston': W3("Porshen: gaz bosimi uni suradi, u gaz ustida ish bajaradi yoki gaz ish bajaradi.", 'Поршень: давление газа двигает его; газ совершает работу или работа совершается над газом.', 'A piston: the gas pressure moves it; the gas does work, or work is done on the gas.'),
    'plates': W3("Kondensator qoplamalari: teng va qarama-qarshi zaryadlarni oladi.", 'Обкладки конденсатора: получают равные противоположные заряды.', 'The capacitor plates: they take equal and opposite charges.'),
    'pressure gauge': W3("Manometr: gaz bosimini o'lchaydi.", 'Манометр: измеряет давление газа.', 'A pressure gauge: it measures the gas pressure.'),
    'prism': W3("Prizma: yorug'likni sindiradi; har xil rang turlicha sinadi (dispersiya).", 'Призма: преломляет свет; разные цвета преломляются по-разному (дисперсия).', 'A prism: it refracts light; each colour bends by a different amount (dispersion).'),
    'pulley': W3("Shkiv: ip unga o'ralgan, yuk tortganda kuch momenti hosil bo'ladi.", 'Шкив: на него намотана нить; груз создаёт момент силы.', 'A pulley: the thread is wound on it; the load makes a torque.'),
    'rheostat': W3("Reostat: surgich bilan qarshilikni va shu bilan tok kuchini o'zgartiradi.", 'Реостат: ползунком меняет сопротивление, а значит и силу тока.', 'A rheostat: its slider changes the resistance, and so the current.'),
    'screen': W3("Ekran: unda nurlar, yorug' va qorong'i polosalar ko'rinadi.", 'Экран: на нём видны лучи, светлые и тёмные полосы.', 'A screen: the beams and the bright and dark fringes show on it.'),
    'solenoid': W3("Solenoid: uzun g'altak; ichida bir jinsli magnit maydon B = μ₀nI.", 'Соленоид: длинная катушка; внутри однородное поле B = μ₀nI.', 'A solenoid: a long coil; inside it the field is uniform, B = μ₀nI.'),
    'spectrum': W3("Spektr: yorug'lik ranglarga (to'lqin uzunliklariga) ajralgan tasma.", 'Спектр: свет, разложенный на цвета (длины волн).', 'A spectrum: light spread out into its colours (wavelengths).'),
    'spring': W3("Prujina: cho'zilganda yoki siqilganda F = kx elastiklik kuchi beradi.", 'Пружина: при растяжении или сжатии даёт силу упругости F = kx.', 'A spring: stretched or squeezed, it gives the elastic force F = kx.'),
    'switch': W3("Kalit: zanjirni ulaydi yoki uzadi.", 'Ключ: замыкает или размыкает цепь.', 'A switch: it closes or opens the circuit.'),
    'tape': W3("Lenta: taymer qo'ygan nuqtalar harakatni yozib oladi.", 'Лента: точки таймера записывают движение.', 'A tape: the timer\'s dots record the motion.'),
    'telescope': W3("Ko'rish trubasi: spektr chiziqlari va ularning burchagini o'lchaydi.", 'Зрительная труба: наблюдает линии спектра и измеряет их углы.', 'A viewing telescope: it shows the spectral lines and measures their angles.'),
    'test charge': W3("Sinov zaryadi: kichik musbat zaryad; unga ta'sir etuvchi kuch maydonni ko'rsatadi.", 'Пробный заряд: малый положительный заряд; сила на него показывает поле.', 'A test charge: a small positive charge; the force on it shows the field.'),
    'thermometer': W3("Termometr: haroratni o'lchaydi.", 'Термометр: измеряет температуру.', 'A thermometer: it measures the temperature.'),
    'timer': W3("Taymer: teng vaqt oraliqlarida (masalan, har 0,1 s) belgi qo'yadi — soat vazifasini bajaradi.", 'Таймер: ставит метку через равные промежутки (например, каждые 0,1 с) — играет роль часов.', 'A timer: it makes a mark at equal intervals (e.g. every 0.1 s); it is the clock.'),
    'transverse': W3("Ko'ndalang to'lqin: zarralar to'lqin yo'nalishiga tik tebranadi.", 'Поперечная волна: частицы колеблются поперёк направления волны.', 'A transverse wave: the particles move across the direction of the wave.'),
    'two different gases': W3("Ikki xil gaz: molekulalari aralashib ketadi (diffuziya).", 'Два разных газа: их молекулы перемешиваются (диффузия).', 'Two different gases: their molecules mix (diffusion).'),
    'two slits': W3("Ikki tirqish: ikkita kogerent manba, ekranda interferensiya polosalari beradi.", 'Две щели: два когерентных источника; на экране интерференционные полосы.', 'Two slits: two coherent sources; they give interference fringes on the screen.'),
    'water': W3("Suv: issiqlik sig'imi katta, harorat o'zgarishini ko'rsatadi.", 'Вода: большая теплоёмкость, показывает изменение температуры.', 'Water: a large heat capacity; it shows the change of temperature.'),
    'weights m₀': W3("Sterjendagi yuklar m₀: ularni surib inersiya momenti I = I₀ + 4m₀r² o'zgartiriladi.", 'Грузы m₀ на стержнях: передвигая их, меняют момент инерции I = I₀ + 4m₀r².', 'The weights m₀ on the rods: moving them changes the moment of inertia I = I₀ + 4m₀r².'),
    'wire with current': W3("Tokli o'tkazgich: atrofida halqasimon magnit maydon hosil bo'ladi.", 'Проводник с током: вокруг него кольцевое магнитное поле.', 'A wire with current: a ring-shaped magnetic field forms around it.'),
    'working body': W3("Ishchi jism (gaz): isitgichdan issiqlik olib, porshenni surib ish bajaradi.", 'Рабочее тело (газ): получает теплоту от нагревателя и, толкая поршень, совершает работу.', 'The working body (a gas): it takes heat from the heater and does work by pushing the piston.') };
  const NAMES = new Map();   // a part's name in the reader's language -> its English key
  // numbers and units on the apparatus in the reader's language (decimal comma in uz/ru; the same unit names as the build's [unit])
  const UNIT = { m: ['m', 'м'], km: ['km', 'км'], cm: ['sm', 'см'], s: ['s', 'с'], kg: ['kg', 'кг'], g: ['g', 'г'], N: ['N', 'Н'], J: ['J', 'Дж'], W: ['Vt', 'Вт'], Pa: ['Pa', 'Па'], kPa: ['kPa', 'кПа'], K: ['K', 'К'],
    mol: ['mol', 'моль'], V: ['V', 'В'], A: ['A', 'А'], mA: ['mA', 'мА'], 'Ω': ['Om', 'Ом'], C: ['Kl', 'Кл'], F: ['F', 'Ф'], 'μF': ['mkF', 'мкФ'], T: ['Tl', 'Тл'], mT: ['mTl', 'мТл'], Wb: ['Vb', 'Вб'], H: ['Gn', 'Гн'], Hz: ['Gts', 'Гц'],
    eV: ['eV', 'эВ'], MeV: ['MeV', 'МэВ'], rad: ['rad', 'рад'], nm: ['nm', 'нм'], 'μm': ['mkm', 'мкм'], 'μA': ['mkA', 'мкА'], fm: ['fm', 'фм'], pm: ['pm', 'пм'], mm: ['mm', 'мм'], L: ['l', 'л'], h: ['soat', 'ч'], min: ['min', 'мин'], u: ['m.a.b.', 'а.е.м.'] };
  const un = s => { const li = o.lang() === 'uz' ? 0 : o.lang() === 'ru' ? 1 : 2; if (li === 2) return s; return s.replace(/[^/·()²³⁻¹\s]+/g, t => UNIT[t] ? UNIT[t][li] : t); };
  const num = (x, d = 2) => { const s = (+x).toFixed(d); return o.lang() === 'en' ? s : s.replace('.', ','); };
  // ---------------------------------------------------------------------------------------------------- the frame loop
  let box = null, ov = null, cam = null, ctl = null, scene = null, raf = 0, last = 0, tw = [], cost = 16, skip = 0, T0 = performance.now(), A = null, BK = null;
  const tween = (dur, fn, delay = 0, done) => { const t = { s: performance.now() + delay, d: Math.max(1, dur), fn, done }; tw.push(t); return t; };
  const INKS = [];
  function size() { if (!box) return; const w = box.clientWidth || 600, h = box.clientHeight || 400; R.setSize(w, h, false); if (cam) { cam.aspect = w / h; cam.updateProjectionMatrix(); fitCam(); } INKS.forEach(m => m.resolution.set(w, h)); }
  const RO = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(() => size()) : null;
  function frame(now) {
    raf = requestAnimationFrame(frame);
    if (!box || !box.isConnected) { stop(); return; }
    if (document.hidden) return;
    if (cost > 40 && (skip = (skip + 1) % Math.min(4, Math.ceil(cost / 33))) !== 0) return;
    const t0 = performance.now(), dt = Math.min(.05, (now - (last || now)) / 1000); last = now;
    { const run = tw; tw = []; const keep = run.filter(t => { if (now < t.s) return true; const k = clamp((now - t.s) / t.d, 0, 1); t.fn(ease(k), k); if (k >= 1) { if (t.done) t.done(); return false; } return true; }); tw = keep.concat(tw); }
    if (ctl) ctl.update();
    const T = (now - T0) / 1000;
    if (BK && BK.tick) BK.tick(T, dt);
    if (A && A.tick) A.tick(T, dt);
    R.render(scene, cam); labels();
    cost = cost * .9 + (performance.now() - t0) * .1;
  }
  function stop() { cancelAnimationFrame(raf); raf = 0; }
  // ---------------------------------------------------------------------------------------------------- labels (HTML, sharp, in the reader's language)
  let LB = [];
  // owner 2026-12-24 (reference photo): a part is named by a pencil number at the end of a leader line, the names are printed on the
  // page under the figure ("1 wall socket  2 plug ..."); so a tag "N name" shows N on a line from the part and goes to the legend
  let LK = null, RES = null;
  function lab(html, pos, cls = '') { const e = document.createElement('div'); e.className = 'pl ' + cls; const L = { e, p: pos, on: true, val: / val/.test(' ' + cls) };
    const m = / tag/.test(' ' + cls) && /^(\d+)\s+(.+)$/.exec(String(html)); if (m) { L.num = m[1]; L.leg = m[2]; L.key = NAMES.get(m[2]); e.className = 'pl num'; e.textContent = m[1];
      if (!LK) { LK = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); LK.setAttribute('class', 'plk'); ov.prepend(LK); }
      L.ln = document.createElementNS('http://www.w3.org/2000/svg', 'line'); L.dot = document.createElementNS('http://www.w3.org/2000/svg', 'circle'); L.dot.setAttribute('r', '2.2'); LK.append(L.ln, L.dot); }
    else e.innerHTML = html;
    // owner 2026-12-24 ("show what this thing is doing and what is the result"): values and results are printed in the result card
    if (L.val) { if (!RES || !RES.isConnected) { RES = document.createElement('div'); RES.className = 'pres'; RES.innerHTML = `<i>${esc(tx(W3('Natija', 'Результат', 'Result')))}</i>`; ov.appendChild(RES); }
      e.className = 'pl val rs'; RES.appendChild(e); LB.push(L); return L; }
    ov.appendChild(e); LB.push(L); return L; }
  const VV = new THREE.Vector3();
  function labels() {
    if (!ov) return; const w = box.clientWidth, h = box.clientHeight;
    const sh = [];
    for (const L of LB) {
      if (L.val) { const p = typeof L.p === 'function' ? L.p() : L.p; const on = !!p && L.on && !!L.e.textContent; L.e.style.display = on ? '' : 'none'; continue; }
      const p = typeof L.p === 'function' ? L.p() : L.p; if (!p || !L.on) { L.e.style.opacity = 0; L.vis = false; continue; }
      VV.copy(p).project(cam); L.vis = VV.z < 1 && VV.x > -1.1 && VV.x < 1.1 && VV.y > -1.1 && VV.y < 1.1;
      L.x = (VV.x + 1) / 2 * w; L.y = (1 - VV.y) / 2 * h; L.e.style.opacity = L.vis ? 1 : 0;
      if (L.ln) { const ax = L.x, ay = L.y, dx = (ax > w * .55 ? 1 : -1) * 46; L.x = ax + dx; L.y = ay - 40; L.ax = ax; L.ay = ay; L.ln.style.opacity = L.dot.style.opacity = L.vis ? 1 : 0; }
      if (L.vis) sh.push(L);
    }
    // owner 2026-12-24 (a formula written over the flywheel): a value or vector label that lands inside the apparatus's outline on
    // the screen goes above it (or below, if there is no room), so nothing is hidden under the text
    if (GB) { const r = gbRect(w, h); if (r) for (const L of sh) if (L.val && !L.ln) { const lw = L.w || 120, lh = L.h || 24;
      if (L.x + lw / 2 > r.x0 && L.x - lw / 2 < r.x1 && L.y > r.y0 && L.y - lh < r.y1) { const up = r.y0 - 6; L.y = up - lh > 4 ? up : Math.min(h - 4, r.y1 + lh + 6); } } }
    // labels never cover each other: a later one moves up past an earlier one
    sh.sort((a, b) => b.y - a.y); const done = [];
    for (const L of sh) { if (!L.w || (L.n = (L.n || 0) + 1) % 40 === 0) { L.w = L.e.offsetWidth || 60; L.h = L.e.offsetHeight || 20; }
      let y = L.y; for (let pass = 0; pass < 5; pass++) { let moved = false; for (const M of done) { if (Math.abs(M.x - L.x) < (M.w + L.w) / 2 + 4 && Math.abs(M.y2 - y) < (M.h + L.h) / 2 + 2) { y = M.y2 - (M.h + L.h) / 2 - 3; moved = true; } } if (!moved) break; }
      L.y2 = y; done.push(L); L.e.style.transform = `translate(${L.x.toFixed(1)}px,${y.toFixed(1)}px)`;
      if (L.ln) { const ux = L.x - L.ax, uy = y - L.ay, ul = Math.hypot(ux, uy) || 1; L.ln.setAttribute('x1', L.ax.toFixed(1)); L.ln.setAttribute('y1', L.ay.toFixed(1)); L.ln.setAttribute('x2', (L.x - ux / ul * 13).toFixed(1)); L.ln.setAttribute('y2', (y - uy / ul * 13).toFixed(1)); L.dot.setAttribute('cx', L.ax.toFixed(1)); L.dot.setAttribute('cy', L.ay.toFixed(1)); } }
  }
  // the apparatus's outline on the screen: its solid parts' box (GB, in world space, measured at each step), projected
  let GB = null, GG = null; const GC = [...Array(8)].map(() => new THREE.Vector3());
  function gbRect(w, h) { let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
    for (let k = 0; k < 8; k++) { const q = GC[k].set(k & 1 ? GB.max.x : GB.min.x, k & 2 ? GB.max.y : GB.min.y, k & 4 ? GB.max.z : GB.min.z).applyMatrix4(GG.matrixWorld).project(cam); if (q.z > 1) return null;
      const X = (q.x + 1) / 2 * w, Y = (1 - q.y) / 2 * h; x0 = Math.min(x0, X); x1 = Math.max(x1, X); y0 = Math.min(y0, Y); y1 = Math.max(y1, Y); }
    // the box's top corners overstate the outline; its upper fifth is usually open air between the parts
    return { x0: x0 + (x1 - x0) * .06, x1: x1 - (x1 - x0) * .06, y0: y0 + (y1 - y0) * .1, y1 }; }
  function measure(G, local) { const b = new THREE.Box3(), q = new THREE.Box3(); G.updateMatrixWorld(true); const inv = new THREE.Matrix4().copy(G.matrixWorld).invert(), M = new THREE.Matrix4();
    G.traverse(m => { if (!m.isMesh || !m.geometry || m.userData.board) return; for (let v = m; v && v !== G; v = v.parent) if (!v.visible) return; if (m.material && m.material.transparent && m.material.opacity < .5) return;
      m.geometry.computeBoundingBox(); q.copy(m.geometry.boundingBox).applyMatrix4(local ? M.multiplyMatrices(inv, m.matrixWorld) : m.matrixWorld); b.union(q); }); return b.isEmpty() ? null : b; }
  // ---------------------------------------------------------------------------------------------------- canvas textures
  function canvasTex(w, h, draw) { const c = document.createElement('canvas'); c.width = w; c.height = h; const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.userData.c = c; if (draw) draw(c.getContext('2d'), w, h); return t; }
  function redraw(t, draw) { const c = t.userData.c, g = c.getContext('2d'); g.clearRect(0, 0, c.width, c.height); draw(g, c.width, c.height); t.needsUpdate = true; }
  function wrap(g, s, x, y, maxW, lh, maxLines = 99) { const words = String(s).split(/\s+/); let line = '', n = 0;
    for (const w of words) { const t = line ? line + ' ' + w : w; if (g.measureText(t).width > maxW && line) { g.fillText(line, x, y); y += lh; line = w; if (++n >= maxLines) return y; } else line = t; }
    if (line) { g.fillText(line, x, y); y += lh; } return y; }
  // ---------------------------------------------------------------------------------------------------- the pencil-sketch look
  const PAPER = '#fbfaf5';
  function inkMat(c = 0x2b2b2b, w = 1.7, op = .92) { const m = new LineMaterial({ color: c, linewidth: w, transparent: op < 1, opacity: op, depthTest: true }); m.resolution.set(box ? box.clientWidth : 800, box ? box.clientHeight : 600); INKS.push(m); return m; }
  let INK = null, INKF = null;
  function inkOf(geom, thr = 28, m) { const e = new THREE.EdgesGeometry(geom, thr); const g = new LineSegmentsGeometry().fromEdgesGeometry(e); e.dispose(); const l = new LineSegments2(g, m || INK); l.renderOrder = 2; return l; }
  // an outline drawn behind a body (inverted hull): curved shapes get their silhouette like a pencil line
  const HULL = new Map();
  function hullMat(th) { if (HULL.has(th)) return HULL.get(th); const m = new THREE.MeshBasicMaterial({ color: 0x2b2b2b, side: THREE.BackSide });
    m.onBeforeCompile = s => { s.vertexShader = s.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>\n transformed += normalize(objectNormal) * ${th.toFixed(4)};`); }; HULL.set(th, m); return m; }
  // owner 2026-12-24 (reference photo: a white plaster-like apparatus drawn in pencil): every body is shaded by pencil hatching:
  // lit faces stay paper-white, faces turned from the light get diagonal strokes, the darkest and the shadows cross-hatching.
  // The strokes are in screen space (HS px apart, like a pencil on the screen's paper) and drawn in the fragment shader.
  function hatch(m, paperMix = .45) { const dpr = R ? R.getPixelRatio() : 1, HS = (5.5 * dpr).toFixed(2), PM = paperMix.toFixed(2);
    m.onBeforeCompile = sh => { sh.fragmentShader = sh.fragmentShader.replace('#include <dithering_fragment>', `#include <dithering_fragment>
      float lum = dot(gl_FragColor.rgb, vec3(.299, .587, .114));
      vec2 fc = gl_FragCoord.xy / ${HS};
      float w = .5 * fwidth(fc.x + fc.y) + .02;
      float d1 = abs(fract(fc.x + fc.y) - .5), d2 = abs(fract(fc.x - fc.y + .25) - .5), d3 = abs(fract((fc.x + fc.y) * 2. + .5) - .5);
      float l1 = 1. - smoothstep(.12, .12 + w, d1), l2 = 1. - smoothstep(.12, .12 + w, d2), l3 = 1. - smoothstep(.1, .1 + w * 2., d3);
      float ink = max(max(l1 * smoothstep(.9, .7, lum), l2 * smoothstep(.66, .46, lum)), l3 * smoothstep(.42, .25, lum));
      vec3 base = mix(gl_FragColor.rgb, vec3(.975, .97, .955), ${PM} * smoothstep(.2, .7, lum));
      gl_FragColor.rgb = mix(base, vec3(.2, .2, .22), ink * .7);`); };
    m.customProgramCacheKey = () => 'hatch' + HS + PM; return m; }
  // sk(geometry, {c: fill colour, op: opacity, ink: false, hull: thickness, thr: edge angle, e: emissive}) -> a group: the body, its ink lines
  function sk(geom, p = {}) {
    const mat = p.mat || new THREE.MeshStandardMaterial({ color: col(p.c || PAPER), roughness: p.r != null ? p.r : .82, metalness: p.m || 0, transparent: p.op != null && p.op < 1, opacity: p.op != null ? p.op : 1, emissive: col(p.e || '#000'), emissiveIntensity: p.ei || 1, side: p.ds ? THREE.DoubleSide : THREE.FrontSide, depthWrite: p.op == null || p.op >= .6 });
    if (!p.mat && p.hatch !== false && !(p.op != null && p.op < .6) && !p.e) hatch(mat, (p.c || PAPER) === PAPER ? .45 : .15);
    const m = new THREE.Mesh(geom, mat); m.castShadow = p.sh !== false; m.receiveShadow = true;
    const g = new THREE.Group(); g.add(m); g.userData.m = m;
    if (p.ink !== false) g.add(inkOf(geom, p.thr || 28, p.im));
    if (p.hull) { const h = new THREE.Mesh(geom, hullMat(p.hull)); h.castShadow = false; g.add(h); }
    return g;
  }
  const at = (obj, x, y, z) => { obj.position.set(x, y, z); return obj; };
  // boxes have a small chamfer, like the reference's plaster parts (its two edges drawn in ink); very thin plates stay sharp
  const box3 = (w, h, d, p = {}) => { const m = Math.min(w, h, d); return sk(m > .12 && p.sharp !== true && typeof RoundedBoxGeometry !== 'undefined' ? new RoundedBoxGeometry(w, h, d, 1, Math.min(.07, m * .16)) : new THREE.BoxGeometry(w, h, d), p); };
  const cyl = (rt, rb, h, p = {}) => sk(new THREE.CylinderGeometry(rt, rb, h, p.seg || 40, 1, !!p.open), p);
  const ball = (r, p = {}) => sk(new THREE.SphereGeometry(r, 32, 20), Object.assign({ ink: false, hull: Math.max(.012, r * .06) }, p));
  // a tube along points (wires, rods, tracks)
  function tube(pts, r, p = {}) { const c = pts.isCurve ? pts : new THREE.CatmullRomCurve3(pts, !!p.closed, 'catmullrom', p.ten != null ? p.ten : .1);
    const g = new THREE.TubeGeometry(c, p.seg || Math.max(24, (pts.length || 8) * 12), r, p.rs || 10, !!p.closed); const o = sk(g, Object.assign({ ink: false, hull: p.hull != null ? p.hull : Math.max(.01, r * .35) }, p)); o.userData.curve = c; return o; }
  // ---- small hardware, so an apparatus reads as a real instrument (owner 2026-12-24: "more detailed: screws, housings, cables")
  // a screw head seen from its axis (default up, y): a low dome with a slot; dir turns it to face +x / -x / +z / -z
  const STEEL = { c: '#d6d9de', m: .55, r: .35 };
  function screw(r = .06, dir = 'y', p = {}) { const g = new THREE.Group(); const hd = cyl(r, r * 1.05, r * .55, Object.assign({ seg: 16, ink: false, hull: .008 }, STEEL, p)); hd.position.y = r * .27; g.add(hd);
    const sl = new THREE.Mesh(new THREE.BoxGeometry(r * 1.7, r * .2, r * .22), new THREE.MeshBasicMaterial({ color: 0x3a3a3a })); sl.position.y = r * .56; sl.rotation.y = Math.random() * Math.PI; g.add(sl);
    if (dir === 'x') g.rotation.z = -Math.PI / 2; else if (dir === '-x') g.rotation.z = Math.PI / 2; else if (dir === 'z') g.rotation.x = Math.PI / 2; else if (dir === '-z') g.rotation.x = -Math.PI / 2; return g; }
  // screws at the corners of a w × d face lying at height y (inset k)
  function screws4(w, d, y, k = .12, r = .05, o = V3()) { const g = new THREE.Group(); for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) g.add(at(screw(r), o.x + sx * (w / 2 - k), o.y + y, o.z + sz * (d / 2 - k))); return g; }
  // a binding post (a terminal): a coloured knurled cap on a brass stud
  function post(c = '#c0392b', s = 1) { const g = new THREE.Group(); g.add(at(cyl(.05 * s, .05 * s, .12 * s, { c: '#c9a14a', m: .6, r: .3, seg: 12, ink: false, hull: .006 }), 0, .06 * s, 0));
    g.add(at(cyl(.1 * s, .11 * s, .18 * s, { c, r: .45, seg: 18, thr: 60 }), 0, .21 * s, 0)); g.add(at(cyl(.06 * s, .06 * s, .04 * s, { c: '#c9a14a', m: .6, r: .3, seg: 12, ink: false }), 0, .32 * s, 0)); return g; }
  // a levelling foot: a threaded stem and a knurled disc
  function foot(h = .25, r = .14) { const g = new THREE.Group(); g.add(at(cyl(r, r * 1.1, .07, { c: '#3d3f44', r: .5, seg: 20 }), 0, .035, 0)); g.add(at(cyl(.035, .035, h, Object.assign({ seg: 10, ink: false, hull: .006 }, STEEL)), 0, h / 2 + .07, 0));
    g.add(at(cyl(r * .75, r * .75, .06, { c: '#2f3135', r: .45, seg: 12, thr: 20 }), 0, h * .7, 0)); return g; }
  // a cable from a to b that sags by `sag` (in G's frame), with a plug at each end
  function cable(a, b, sag = .4, c = '#c0392b', r = .028) { const m = a.clone().lerp(b, .5); m.y -= sag; const q1 = a.clone().lerp(m, .5), q2 = b.clone().lerp(m, .5); q1.y -= sag * .45; q2.y -= sag * .45;
    const g = new THREE.Group(); g.add(tube([a, q1, m, q2, b], r, { c, r: .55, seg: 60, rs: 8, hull: .006 })); for (const e of [a, b]) g.add(at(cyl(r * 1.8, r * 1.8, r * 5, { c, seg: 12, ink: false, hull: .006 }), e.x, e.y + r * 2.2, e.z)); return g; }
  // a knurled knob on a short shaft, facing +z
  function knob(r = .16, c = '#2f3135') { const g = new THREE.Group(); const k = cyl(r, r, r * .7, { c, r: .45, seg: 24, thr: 20 }); k.rotation.x = Math.PI / 2; k.position.z = r * .35; g.add(k);
    const mk = new THREE.Mesh(new THREE.BoxGeometry(r * .14, r * .9, .01), new THREE.MeshBasicMaterial({ color: 0xffffff })); mk.position.set(0, r * .4, r * .71); g.add(mk); return g; }
  // vent slots cut in a housing face (w × h, n slots), facing +z
  function vents(w, h, n = 6) { const g = new THREE.Group(); for (let i = 0; i < n; i++) { const v = new THREE.Mesh(new THREE.BoxGeometry(w, h / (n * 2.2), .02), new THREE.MeshBasicMaterial({ color: 0x3a3a3a })); v.position.y = (i - (n - 1) / 2) * h / n; g.add(v); } return g; }
  // a spring along y from 0 to 1 (scale.y sets its length)
  function spring(R0, turns, wire, p = {}) { const pts = []; const N = turns * 24; for (let i = 0; i <= N; i++) { const a = i / 24 * Math.PI * 2; pts.push(V3(Math.cos(a) * R0, i / N, Math.sin(a) * R0)); }
    const c = new THREE.CatmullRomCurve3(pts); const g = new THREE.TubeGeometry(c, N * 2, wire, 6, false); return sk(g, Object.assign({ ink: false, c: '#d9dbe0', m: .3, r: .4, hull: wire * .4 }, p)); }
  // a solid coloured arrow (a vector): set(from, vec)
  function arrow(c, r = .07, p = {}) {
    const g = new THREE.Group(); const m = new THREE.MeshStandardMaterial({ color: col(c), roughness: .45, emissive: col(c), emissiveIntensity: .25 });
    const sh = new THREE.Mesh(new THREE.CylinderGeometry(r, r, 1, 14), m), hd = new THREE.Mesh(new THREE.ConeGeometry(r * 2.6, r * 7, 18), m);
    sh.castShadow = hd.castShadow = true; g.add(sh, hd); const ol = new THREE.Mesh(sh.geometry, hullMat(.015)), oh = new THREE.Mesh(hd.geometry, hullMat(.015)); sh.add(ol); hd.add(oh);
    const Y = V3(0, 1, 0);
    g.set = (from, v) => { const L = v.length(); g.visible = L > 1e-3; if (!g.visible) return g; const hl = Math.min(r * 7, L * .45);
      g.position.copy(from); g.quaternion.setFromUnitVectors(Y, v.clone().normalize()); sh.scale.y = Math.max(.001, L - hl); sh.position.y = (L - hl) / 2; hd.scale.setScalar(hl / (r * 7)); hd.position.y = L - hl / 2; return g; };
    g.mat = m; return g;
  }
  // a dashed ink line (guides, radii, orbits)
  function dashed(pts, c = 0x3b3b3b, w = 1.4, ds = .18) { const g = new LineGeometry(); g.setPositions(pts.flatMap(p => [p.x, p.y, p.z])); const m = new LineMaterial({ color: c, linewidth: w, dashed: true, dashSize: ds, gapSize: ds * .8, transparent: true, opacity: .85 }); m.resolution.set(box.clientWidth, box.clientHeight); INKS.push(m); const l = new Line2(g, m); l.computeLineDistances(); l.setPts = ps => { g.setPositions(ps.flatMap(p => [p.x, p.y, p.z])); l.computeLineDistances(); }; return l; }
  function line(pts, c = 0x2b2b2b, w = 1.8, op = .95) { const g = new LineGeometry(); g.setPositions(pts.flatMap(p => [p.x, p.y, p.z])); const m = new LineMaterial({ color: c, linewidth: w, transparent: op < 1, opacity: op }); m.resolution.set(box.clientWidth, box.clientHeight); INKS.push(m); const l = new Line2(g, m); l.setPts = ps => { g.setPositions(ps.flatMap(p => [p.x, p.y, p.z])); l.computeLineDistances(); }; return l; }
  // ---- light (owner 2026-12-24, reference videos: "eye-catching"): whatever carries energy glows: a soft halo, and its colour
  // spills on the paper around it. GLOWT: a radial falloff texture shared by every halo, pool and spark
  let GLOWT = null;
  const glowTex = () => GLOWT || (GLOWT = canvasTex(128, 128, (g, w, h) => { const r = g.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
    r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(.25, 'rgba(255,255,255,.55)'); r.addColorStop(.6, 'rgba(255,255,255,.14)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0, 0, w, h); }));
  // a halo: a camera-facing glow of colour c and size s (set its .k from 0 to 1 to dim or light it)
  function halo(c, s = 1, k = 1) { const m = new THREE.SpriteMaterial({ map: glowTex(), color: col(c), transparent: true, opacity: k, depthWrite: false });
    const sp = new THREE.Sprite(m); sp.scale.set(s, s, 1); sp.renderOrder = 5; Object.defineProperty(sp, 'k', { get: () => m.opacity, set: v => { m.opacity = clamp(v, 0, 1); sp.visible = m.opacity > .01; } }); return sp; }
  // a pool of coloured light lying on the paper (radius r, in G's frame at height y)
  function pool(c, r = 2, k = .6, y = .02) { const m = new THREE.MeshBasicMaterial({ map: glowTex(), color: col(c), transparent: true, opacity: k, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4 });
    const pl = new THREE.Mesh(new THREE.PlaneGeometry(2 * r, 2 * r), m); pl.rotation.x = -Math.PI / 2; pl.position.y = y; pl.renderOrder = 4; pl.userData.board = true;
    Object.defineProperty(pl, 'k', { get: () => m.opacity, set: v => { m.opacity = clamp(v, 0, 1); pl.visible = m.opacity > .01; } }); return pl; }
  // glowing dots running along a curve (electrons, current, a gas jet): speed in units/s; colour. Each dot is a bright bead in
  // a soft halo of its colour (the reference's blue electrons), the whole stream lighting the paper under it
  function flow(curve, n, c = '#3a7bd5', r = .07) {
    if (n >= 6) n = Math.min(600, Math.max(n, Math.round(curve.getLength() / (r * 3.4))));   // a wire full of electrons, a bead every ~1.7 diameters
    const cc = col(c === '#1f5fb5' || c === '#3a7bd5' ? '#2a6dff' : c), core = cc.clone().lerp(col('#ffffff'), .12);
    const im = new THREE.InstancedMesh(new THREE.SphereGeometry(r, 12, 8), new THREE.MeshStandardMaterial({ color: core, emissive: cc, emissiveIntensity: .8, roughness: .3, toneMapped: false }), n);
    const L = curve.getLength(), M = new THREE.Matrix4(); let s = 0; im.speed = 0; im.frustumCulled = false;
    const hp = new Float32Array(n * 3), hg = new THREE.BufferGeometry(); hg.setAttribute('position', new THREE.BufferAttribute(hp, 3));
    const hm = new THREE.PointsMaterial({ map: glowTex(), color: cc, size: r * 7.5, sizeAttenuation: true, transparent: true, opacity: .7, depthWrite: false });
    const hl = new THREE.Points(hg, hm); hl.frustumCulled = false; hl.renderOrder = 5; im.add(hl);
    const P = new THREE.Vector3();
    im.step = dt => { s = (s + im.speed * dt / L) % 1; if (s < 0) s += 1; for (let i = 0; i < n; i++) { const u = (s + i / n) % 1; curve.getPointAt(u, P); M.makeTranslation(P); im.setMatrixAt(i, M); hp[i * 3] = P.x; hp[i * 3 + 1] = P.y; hp[i * 3 + 2] = P.z; }
      im.instanceMatrix.needsUpdate = true; hg.attributes.position.needsUpdate = true; hl.visible = im.visible; };
    im.step(0); return im;
  }
  // a glass tube on a rack with coloured liquid (the videos' energy gauges): set(level 0..1)
  function gauge(c, h = 2.4, r = .34) {
    const g = new THREE.Group();
    const glass = new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, 32, 1, true), new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: .05, transmission: .0, transparent: true, opacity: .22, side: THREE.DoubleSide, depthWrite: false }));
    glass.position.y = h / 2; g.add(glass); const rim = inkOf(new THREE.CylinderGeometry(r, r, h, 32, 1, true), 28); rim.position.y = h / 2; g.add(rim);
    const bot = sk(new THREE.CylinderGeometry(r, r, .06, 32), {}); bot.position.y = .03; g.add(bot);
    const liq = new THREE.Mesh(new THREE.CylinderGeometry(r * .9, r * .9, 1, 32), new THREE.MeshStandardMaterial({ color: col(c), roughness: .3, emissive: col(c), emissiveIntensity: .18, transparent: true, opacity: .92 }));
    liq.material.emissiveIntensity = .55; liq.position.y = .06; g.add(liq); let lv = 0;
    // the liquid glows and tints the paper around the glass, brighter the fuller it is
    const hh = halo(c, r * 5, 0); g.add(hh); const pl = pool(c, r * 4.5, 0, .01); g.add(pl);
    g.set = v => { lv = clamp(v, 0, 1); liq.visible = lv > .005; liq.scale.y = Math.max(.001, lv * (h - .14)); liq.position.y = .06 + liq.scale.y / 2;
      hh.position.y = .06 + liq.scale.y * .6; hh.scale.setScalar(r * (3 + 4 * lv)); hh.k = .45 * Math.sqrt(lv); pl.k = .55 * Math.sqrt(lv); };
    g.get = () => lv; g.top = () => g.position.clone().add(V3(0, (h + .25) * g.scale.y, 0)); g.set(0); return g;
  }
  // a paper card on a little easel with a live drawing (graphs, spectra, scope traces): draw(g, w, h) then up()
  function card(w, h, draw, p = {}) {
    const g = new THREE.Group(); const t = canvasTex(Math.round(512 * w / h) | 0 || 512, 512);
    const face = sk(new THREE.BoxGeometry(w, h, .05), { c: '#ffffff' }); face.userData.m.material = [face.userData.m.material, face.userData.m.material, face.userData.m.material, face.userData.m.material, new THREE.MeshStandardMaterial({ map: t, roughness: .9 }), face.userData.m.material];
    face.position.y = h / 2 + .15; g.add(face);
    if (p.stand !== false) { const leg = box3(.08, h * .7, .08); leg.position.set(0, h * .35, -.45); leg.rotation.x = -.35; g.add(leg); }
    g.rotation.x = p.tilt != null ? p.tilt : -.12;
    g.draw = fn => { redraw(t, fn); }; if (draw) g.draw(draw); g.tex = t; return g;
  }
  // graph helpers for cards: axes in the card's pixel space
  function axes(g, w, h, xl, yl, pad = 70) { g.fillStyle = '#fff'; g.fillRect(0, 0, w, h); g.strokeStyle = '#2b2b2b'; g.lineWidth = 5; g.beginPath(); g.moveTo(pad, 18); g.lineTo(pad, h - pad); g.lineTo(w - 18, h - pad); g.stroke();
    g.fillStyle = '#2b2b2b'; g.font = 'italic bold 40px Georgia, serif'; g.fillText(yl, pad + 14, 52); g.textAlign = 'right'; g.fillText(xl, w - 22, h - pad + 50); g.textAlign = 'left';
    g.strokeStyle = 'rgba(0,0,0,.08)'; g.lineWidth = 1; for (let i = 1; i < 6; i++) { const x = pad + (w - pad - 18) * i / 6; g.beginPath(); g.moveTo(x, 18); g.lineTo(x, h - pad); g.stroke(); const y = 18 + (h - pad - 18) * i / 5; g.beginPath(); g.moveTo(pad, y); g.lineTo(w - 18, y); g.stroke(); }
    return { X: u => pad + (w - pad - 18) * u, Y: v => h - pad - (h - pad - 18) * v }; }
  function curveOn(g, A, fn, c, lw = 5, n = 160, u0 = 0, u1 = 1) { g.strokeStyle = c; g.lineWidth = lw; g.lineJoin = 'round'; g.beginPath(); for (let i = 0; i <= n; i++) { const u = u0 + (u1 - u0) * i / n, v = fn(u); if (v == null) continue; const x = A.X(u), y = A.Y(v); i ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); }
  // a meter with a round dial (A, V, G): set(value -1..1) swings the needle
  function meter(sym, p = {}) {
    const g = new THREE.Group(); const body = box3(1.5, 1.05, .9, { c: '#f4f1e8' }); body.position.y = .52; g.add(body);
    const t = canvasTex(256, 256, (c, w, h) => { c.fillStyle = '#fffdf6'; c.fillRect(0, 0, w, h); c.strokeStyle = '#2b2b2b'; c.lineWidth = 4; c.beginPath(); c.arc(128, 190, 110, Math.PI * 1.15, Math.PI * 1.85); c.stroke();
      for (let i = 0; i <= 10; i++) { const a = Math.PI * (1.15 + .7 * i / 10); c.lineWidth = i % 5 ? 2 : 4; c.beginPath(); c.moveTo(128 + Math.cos(a) * 110, 190 + Math.sin(a) * 110); c.lineTo(128 + Math.cos(a) * (i % 5 ? 96 : 88), 190 + Math.sin(a) * (i % 5 ? 96 : 88)); c.stroke(); }
      c.fillStyle = '#2b2b2b'; c.font = 'bold 64px Georgia, serif'; c.textAlign = 'center'; c.fillText(sym, 128, 238); });
    const face = new THREE.Mesh(new THREE.PlaneGeometry(1.25, 1.25 * .8), new THREE.MeshStandardMaterial({ map: t, roughness: .9 })); face.position.set(0, .55, .451); g.add(face);
    const nd = new THREE.Mesh(new THREE.BoxGeometry(.025, .42, .01), new THREE.MeshBasicMaterial({ color: 0xc0392b })); nd.geometry.translate(0, .21, 0); const piv = new THREE.Group(); piv.position.set(0, .22, .46); piv.add(nd); g.add(piv);
    let v = p.zero === 'mid' ? 0 : -1, tgt = v; g.set = x => { tgt = clamp(x, -1, 1); }; g.tick = dt => { v += (tgt - v) * Math.min(1, dt * 6); piv.rotation.z = -v * .62; };
    g.terms = [V3(-.55, .3, 0), V3(.55, .3, 0)]; [-.45, .45].forEach(x => g.add(at(post(x < 0 ? '#c0392b' : '#2b2b2b', .8), x, 1.05, -.1)));
    // a real instrument's parts: a dark plinth, a bezel round the dial, the zero-adjust screw under it, four screws holding the case
    g.add(at(box3(1.62, .08, 1.0, { c: '#3d3f44' }), 0, .04, 0));
    { const bz = new THREE.Mesh(new THREE.TorusGeometry(.6, .03, 8, 40, Math.PI), new THREE.MeshStandardMaterial({ color: 0x2f3135, roughness: .4 })); bz.position.set(0, .3, .46); g.add(bz);
      const bb = new THREE.Mesh(new THREE.BoxGeometry(1.26, .05, .05), bz.material); bb.position.set(0, .2, .46); g.add(bb); }
    g.add(at(screw(.05, 'z'), 0, .12, .46));
    for (const [x, y] of [[-.66, .14], [.66, .14], [-.66, .92], [.66, .92]]) g.add(at(screw(.035, 'z'), x, y, .455));
    return g;
  }
  // ---------------------------------------------------------------------------------------------------- the desk and the book
  function woodTex(base, dark, seed = 1) { const t = canvasTex(1024, 1024, (g, w, h) => { g.fillStyle = base; g.fillRect(0, 0, w, h); let s = seed;
    const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
    for (let i = 0; i < 420; i++) { g.strokeStyle = dark; g.globalAlpha = .05 + rnd() * .16; g.lineWidth = 1 + rnd() * 3; g.beginPath(); const y = rnd() * h, f = .002 + rnd() * .006, a = 3 + rnd() * 10; for (let x = 0; x <= w; x += 16) g.lineTo(x, y + Math.sin(x * f + i) * a); g.stroke(); }
    g.globalAlpha = .18; for (let i = 0; i < 6; i++) { g.fillStyle = dark; g.beginPath(); g.ellipse(rnd() * w, rnd() * h, 6 + rnd() * 14, 3 + rnd() * 6, 0, 0, 7); g.fill(); } g.globalAlpha = 1; });
    t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; }
  function feltTex(c) { const t = canvasTex(512, 512, (g, w, h) => { g.fillStyle = c; g.fillRect(0, 0, w, h); for (let i = 0; i < 9000; i++) { g.fillStyle = `rgba(${Math.random() < .5 ? '255,255,255' : '0,0,0'},${Math.random() * .05})`; g.fillRect(Math.random() * w, Math.random() * h, 2, 2); } }); t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; }
  const PW = 10.6, PD = 14.6, PY = .95;   // a page's width (x), depth (z) and the height of its flat part above the desk
  // the page surface height at distance d from the spine (pages rise from the spine and lie flat)
  const pageY = d => PY - .34 * Math.exp(-d * 1.7) - .012 * d;
  function pageGeom() { const g = new THREE.PlaneGeometry(PW, PD, 48, 2); g.rotateX(-Math.PI / 2); const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) { const x = p.getX(i) + PW / 2; p.setX(i, x); p.setY(i, pageY(x)); } g.computeVertexNormals(); return g; }
  function paperTex(w, h) { return canvasTex(w, h); }
  // the left page: title, formula of the step, symbols, the question (its answer under the flap)
  function drawLeft(g, w, h, d) {
    g.fillStyle = '#fbf8f0'; g.fillRect(0, 0, w, h);
    const gr = g.createLinearGradient(w - 90, 0, w, 0); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(60,40,10,.16)'); g.fillStyle = gr; g.fillRect(w - 90, 0, 90, h);
    const X = 80, MW = w - 2 * X - 10; let y = 84;
    g.fillStyle = '#9a8f7a'; g.font = '600 30px Outfit, Arial, sans-serif'; g.fillText(d.kicker.toUpperCase(), X, y); y += 26;
    g.strokeStyle = '#d9cfbd'; g.lineWidth = 3; g.beginPath(); g.moveTo(X, y); g.lineTo(w - X, y); g.stroke(); y += 78;
    g.fillStyle = '#2b2620'; g.font = 'bold 66px Georgia, "Times New Roman", serif'; y = wrap(g, d.title, X, y, MW, 72, 2) + 8;
    g.fillStyle = '#7b3a1e'; g.font = 'italic bold 44px Georgia, serif'; y = wrap(g, d.sub, X, y, MW, 50, 1) + 28;
    // the formula, in a ruled box
    let fs = 92; g.font = `italic ${fs}px "Cambria Math", Cambria, Georgia, serif`; while (g.measureText(d.f).width > MW - 60 && fs > 40) { fs -= 2; g.font = `italic ${fs}px "Cambria Math", Cambria, Georgia, serif`; }
    const fw = Math.min(MW, g.measureText(d.f).width + 64), fh = 150;
    g.fillStyle = '#fffdf6'; g.strokeStyle = '#3b352c'; g.lineWidth = 4; g.beginPath(); g.roundRect(X, y, fw, fh, 16); g.fill(); g.stroke();
    g.fillStyle = '#1f1b16'; g.fillText(d.f, X + 32, y + fh / 2 + fs * .34); y += fh + 58;
    // the symbols
    for (const [s, m] of d.terms.slice(0, 4)) { g.fillStyle = '#1f1b16'; g.font = 'italic bold 44px Georgia, serif'; g.fillText(s, X, y); const sw = Math.max(70, g.measureText(s).width + 20);
      g.fillStyle = '#3f392f'; g.font = '38px Georgia, serif'; y = wrap(g, '— ' + m, X + sw, y, MW - sw, 44, 1) + 10; }
    y += 26;
    // the question with its choices
    g.fillStyle = '#7a6f5c'; g.font = '700 30px Outfit, Arial, sans-serif'; g.fillText('? ' + d.ql.toUpperCase(), X, y); y += 50;
    g.fillStyle = '#2b2620'; g.font = 'bold 40px Georgia, serif'; y = wrap(g, d.q, X, y, MW, 48, 4) + 12;
    d.opts.forEach((op, i) => { g.strokeStyle = '#3b352c'; g.lineWidth = 3.5; g.strokeRect(X, y - 32, 34, 34); if (d.open && i === d.ok) { g.strokeStyle = '#1f8f68'; g.lineWidth = 7; g.beginPath(); g.moveTo(X + 5, y - 16); g.lineTo(X + 16, y - 2); g.lineTo(X + 40, y - 40); g.stroke(); }
      g.fillStyle = '#2b2620'; g.font = '38px Georgia, serif'; y = wrap(g, op, X + 56, y, MW - 56, 44, 1) + 12; });
    d.flapY = Math.max(y + 16, h - 330);
    // the answer, under the flap
    const ay = d.flapY; g.fillStyle = '#eef7f2'; g.strokeStyle = '#9fd3bd'; g.lineWidth = 3; g.beginPath(); g.roundRect(X - 10, ay, MW + 20, 262, 18); g.fill(); g.stroke();
    g.fillStyle = '#1f6f52'; g.font = 'bold 34px Outfit, Arial, sans-serif'; g.fillText('✓ ' + d.al, X + 12, ay + 48); g.fillStyle = '#24453a'; g.font = '32px Georgia, serif'; wrap(g, d.ans, X + 12, ay + 92, MW - 24, 38, 4);
    g.fillStyle = '#9a8f7a'; g.font = '30px Georgia, serif'; g.textAlign = 'center'; g.fillText(String(d.pg), w / 2, h - 36); g.textAlign = 'left';
  }
  // the right page: the figure's caption and a page number
  function drawRight(g, w, h, d) {
    g.fillStyle = '#fbf8f0'; g.fillRect(0, 0, w, h);
    const gr = g.createLinearGradient(0, 0, 90, 0); gr.addColorStop(0, 'rgba(60,40,10,.18)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(0, 0, 90, h);
    g.fillStyle = '#9a8f7a'; g.font = '600 30px Outfit, Arial, sans-serif'; g.textAlign = 'right'; g.fillText(d.kicker2.toUpperCase(), w - 80, 84); g.textAlign = 'left';
    g.strokeStyle = '#d9cfbd'; g.lineWidth = 3; g.beginPath(); g.moveTo(80, 110); g.lineTo(w - 80, 110); g.stroke();
    if (d.leg && d.leg.length) { const n = d.leg.length, cols = n > 3 ? 2 : 1, rows = Math.ceil(n / cols), cw = (w - 160) / cols, y0 = h - 190 - rows * 50;
      d.leg.forEach(([k, t], j) => { const x = 80 + Math.floor(j / rows) * cw, y = y0 + (j % rows) * 50; g.fillStyle = '#2b2b2b'; g.font = "700 46px Caveat, 'Segoe Print', cursive"; g.fillText(k, x, y);
        g.fillStyle = '#3b352c'; g.font = '34px Georgia, serif'; let tt = t; while (g.measureText(tt).width > cw - 70 && tt.length > 4) tt = tt.slice(0, -2); g.fillText(tt === t ? t : tt + '…', x + 36, y); }); }
    g.fillStyle = '#4b4438'; g.font = 'italic 38px Georgia, serif'; wrap(g, d.fig, 80, h - 150, w - 160, 46, 2);
    g.fillStyle = '#9a8f7a'; g.font = '30px Georgia, serif'; g.textAlign = 'center'; g.fillText(String(d.pg + 1), w / 2, h - 36); g.textAlign = 'left';
  }
  function book(sem) {
    const G = new THREE.Group();
    // the desk: semester 1 a dark oak desk, semester 2 a light desk with a felt mat (each course its own look)
    const deskT = sem === 2 ? woodTex('#e9e4da', '#b8ae9c', 7) : woodTex('#7a4f2c', '#3b2412', 3); deskT.repeat.set(3, 3);
    const desk = new THREE.Mesh(new THREE.PlaneGeometry(120, 90), new THREE.MeshStandardMaterial({ map: deskT, roughness: .62 })); desk.rotation.x = -Math.PI / 2; desk.receiveShadow = true; G.add(desk);
    if (sem === 2) { const ft = feltTex('#8fa79b'); ft.repeat.set(2, 2); const mat = new THREE.Mesh(new THREE.BoxGeometry(34, .06, 22), new THREE.MeshStandardMaterial({ map: ft, roughness: .95 })); mat.position.set(0, .03, .6); mat.receiveShadow = true; G.add(mat); }
    const coverC = sem === 2 ? '#e0a526' : '#7b2d26';
    const cover = new THREE.Mesh(new THREE.BoxGeometry(2 * PW + 1.2, .18, PD + .8), new THREE.MeshStandardMaterial({ color: col(coverC), roughness: .55 })); cover.position.set(0, .15, 0); cover.castShadow = cover.receiveShadow = true; G.add(cover);
    // the page blocks with their edges
    const edgeT = canvasTex(64, 512, (g, w, h) => { g.fillStyle = '#efe8d8'; g.fillRect(0, 0, w, h); for (let y = 0; y < h; y += 3) { g.fillStyle = `rgba(120,100,70,${.08 + Math.random() * .12})`; g.fillRect(0, y, w, 1); } }); edgeT.rotation = Math.PI / 2; edgeT.center.set(.5, .5);
    const BH = pageY(0) - .3, edgeM = new THREE.MeshStandardMaterial({ color: '#f3ecdc', map: edgeT, roughness: .9 }), topM = new THREE.MeshStandardMaterial({ color: '#f3ecdc', roughness: .9 });
    for (const s of [-1, 1]) { const blk = new THREE.Mesh(new THREE.BoxGeometry(PW - .25, BH, PD - .12), [edgeM, edgeM, topM, topM, edgeM, edgeM]); blk.position.set(s * (PW / 2 + .05), .24 + BH / 2, 0); blk.castShadow = blk.receiveShadow = true; G.add(blk);
      // the pages' thickness under the curve: a wedge from the block up to the page surface
      const wg = new THREE.Mesh(pageGeom(), edgeM); wg.scale.set(s, 1, 1); wg.position.y = -.12; G.add(wg); }
    const LT = canvasTex(1100, 1500), RT = canvasTex(1100, 1500);
    const lp = new THREE.Mesh(pageGeom(), new THREE.MeshStandardMaterial({ map: LT, roughness: .92 })); lp.scale.x = -1; lp.receiveShadow = true; G.add(lp);
    // the left page mirrored: its texture flipped back
    LT.wrapS = THREE.RepeatWrapping; LT.repeat.x = -1;
    const rp = new THREE.Mesh(pageGeom(), hatch(new THREE.MeshStandardMaterial({ map: RT, roughness: .92 }), 0)); rp.receiveShadow = true; G.add(rp);
    // a ribbon bookmark
    const rib = new THREE.Mesh(new THREE.PlaneGeometry(.45, 4), new THREE.MeshStandardMaterial({ color: sem === 2 ? '#2a5ea8' : '#b8892c', roughness: .6, side: THREE.DoubleSide })); rib.rotation.x = -Math.PI / 2; rib.position.set(.35, .27, PD / 2 + 1.4); rib.rotation.z = .12; G.add(rib);
    // the flap on the left page: a sticky paper hinged at its top edge
    const fl = new THREE.Group(); const flT = canvasTex(1024, 300);
    const flm = new THREE.Mesh(new THREE.BoxGeometry(PW - 2.0, .03, 2.6), [0, 0, 1, 0, 0, 0].map(i => i ? new THREE.MeshStandardMaterial({ map: flT, roughness: .85 }) : new THREE.MeshStandardMaterial({ color: '#f7e7a8', roughness: .85 })));
    flm.position.z = 1.3; flm.castShadow = true; fl.add(flm); { const fi = inkOf(flm.geometry, 28); fi.position.copy(flm.position); fl.add(fi); } G.add(fl);
    let flapOpen = false, flapK = 0;
    const api = { G, LT, RT, lp, rp, fl, flT, get open() { return flapOpen; },
      setFlap(open, dur = 600) { flapOpen = open; const k0 = flapK; tween(dur, k => { flapK = lerp(k0, open ? 1 : 0, k); fl.rotation.x = -flapK * 2.5; }); },
      tick() {} };
    return api;
  }
  // ---------------------------------------------------------------------------------------------------- the camera: bounded (owner: no zooming out or panning away)
  let HOME = null;
  function fitCam() { if (!HOME || !cam) return; const a = cam.aspect || 1.6; const k = a < 1.25 ? clamp(1.25 / a, 1, 1.9) : 1;
    ctl.minDistance = HOME.min; ctl.maxDistance = HOME.max * k; }
  function camTo(pos, tgt, dur = 1400) { const p0 = cam.position.clone(), t0 = ctl.target.clone(); const a = cam.aspect || 1.6, k = a < 1.25 ? clamp(1.25 / a, 1, 1.9) : 1;
    const P = tgt.clone().add(pos.clone().sub(tgt).multiplyScalar(k)); tween(dur, e => { cam.position.lerpVectors(p0, P, e); ctl.target.lerpVectors(t0, tgt, e); }); }
  // ---------------------------------------------------------------------------------------------------- the apparatus (APP[name](ctx) -> {go(i, dur), tick(t, dt)})
  const APP = {};
/*PAPPS*/
  // ---------------------------------------------------------------------------------------------------- mount and steps
  let SCN = null, cur = -1, flipT = 0;
  function pageData(i) {
    const tp = o.topic(), pg = tp.page, st = SCN.st[i] || {}, L = o.lang();
    return { kicker: o.course() + ' · ' + (o.lectureNo ? o.lectureNo() : ''), kicker2: tx(W3('Tajriba', 'Опыт', 'Experiment')) + ' ' + (i + 1) + ' / ' + SCN.st.length,
      title: tx(tp.t), sub: tx(st.t), f: tx(st.f || pg.f), fl: tx(W3('Formula', 'Формула', 'Formula')), terms: pg.terms.map(([s, m]) => [s, tx(m)]),
      ql: tx(W3('Savol', 'Вопрос', 'Question')), q: tx(pg.q), opts: pg.opts.map(tx), ok: pg.ok, ans: tx(pg.ans), al: tx(W3('Javob', 'Ответ', 'Answer')), open: BK && BK.open,
      fig: tx(W3('Rasm', 'Рис.', 'Fig.')) + ' ' + (i + 1) + '. ' + tx(st.t), pg: 2 * (o.pageNo ? o.pageNo() : 1) + 10,
      leg: LB.filter(L => L.num).map(L => [L.num, L.leg]).sort((a, b) => a[0] - b[0]).filter((x, j, A2) => !j || x[0] !== A2[j - 1][0]) };
  }
  function paint(i) { const d = pageData(i); redraw(BK.LT, (g, w, h) => drawLeft(g, w, h, d)); redraw(BK.RT, (g, w, h) => drawRight(g, w, h, d));
    redraw(BK.flT, (g, w, h) => { g.fillStyle = '#f7e7a8'; g.fillRect(0, 0, w, h); g.fillStyle = '#5a4510'; g.font = 'bold 54px Outfit, Arial, sans-serif'; g.fillText(tx(W3("Javobni ko'rish uchun", 'Поднимите листок,', 'Lift the flap')), 50, 110);
      g.font = '40px Georgia, serif'; g.fillText(tx(W3("varaqni ko'taring ↗", 'чтобы увидеть ответ ↗', 'to see the answer ↗')), 50, 180); g.font = 'italic 32px Georgia, serif'; g.fillStyle = '#8a7130'; g.fillText(tx(W3('…avval o\'zingiz javob bering', '…сначала ответьте сами', '…after you have made your prediction')), 50, 250); });
    // the flap sits over the answer box: the page's canvas y -> world z
    const z = -PD / 2 + (d.flapY - 10) / 1500 * PD; BK.fl.position.set(-PW / 2 - .1, pageY(PW / 2) + .02, z);
  }
  // the page turn between lectures: a sheet hinged at the spine curls over (owner: "a page turn between topics")
  const snap = t => { if (!t || !t.userData.c) return null; const s = t.userData.c, c = document.createElement('canvas'); c.width = s.width; c.height = s.height; c.getContext('2d').drawImage(s, 0, 0); return c; };
  function turnPage(dir, oldC, G) {
    const front = new THREE.CanvasTexture(dir > 0 ? oldC : BK.RT.userData.c), back = dir > 0 ? BK.LT : (() => { const t = new THREE.CanvasTexture(oldC); t.wrapS = THREE.RepeatWrapping; t.repeat.x = -1; return t; })();
    [front, back].forEach(t => { t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; });
    const g = new THREE.PlaneGeometry(PW, PD, 40, 1); g.rotateX(-Math.PI / 2); const P = g.attributes.position, D = []; for (let i = 0; i < P.count; i++) D.push(P.getX(i) + PW / 2);
    const sheet = new THREE.Group(), mF = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ map: front, roughness: .92, side: THREE.FrontSide })), mB = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ map: back, roughness: .92, side: THREE.BackSide }));
    mF.castShadow = true; sheet.add(mF, mB); scene.add(sheet);
    // the sheet's shape for a turn angle th (0 = on the right page, π = on the left): an arc that curls while it is up
    const shape = k => { const th = dir > 0 ? Math.PI * k : Math.PI * (1 - k), curl = -1.1 * Math.sin(Math.PI * k) * (dir > 0 ? 1 : -1), N = 40, xs = [0], ys = [0];
      for (let j = 1; j <= N; j++) { const d = PW * j / N, a = th + curl * (d / PW) * (d / PW); xs.push(xs[j - 1] + Math.cos(a) * PW / N); ys.push(ys[j - 1] + Math.sin(a) * PW / N); }
      for (let i = 0; i < P.count; i++) { const j = Math.round(D[i] / PW * N); P.setX(i, xs[j]); P.setY(i, PY + .03 + ys[j] + .02 * Math.sin(Math.PI * k)); } P.needsUpdate = true; g.computeVertexNormals(); };
    shape(0); G.visible = false; if (ov) ov.style.opacity = '0';
    tween(1100, k => shape(k), 0, () => { scene.remove(sheet); g.dispose(); front.dispose(); if (dir < 0) back.dispose(); [mF, mB].forEach(m => m.material.dispose());
      // the apparatus rises out of the right page as a sketch drawn upward
      const S0 = G.userData.S || 1; G.visible = true; G.scale.set(S0, .02 * S0, S0); reveal(G, 650); tween(700, e => { G.scale.y = Math.max(.02, e) * S0; if (ov) ov.style.opacity = String(e); }); });
  }
  // ---- real models (app/physics/models, CC BY; loaded once as phys/m/<name>.js, kept across lectures)
  const PM = {}, GLL = new GLTFLoader(); GLL.setMeshoptDecoder(MeshoptDecoder);
  function model(name) {
    if (!PM[name]) PM[name] = new Promise((ok, no) => { if (window.MQPM && window.MQPM[name]) return ok();
      const e = document.createElement('script'); e.src = `phys/m/${name}.js`; e.onload = ok; e.onerror = no; document.head.appendChild(e);
    }).then(async () => { await MeshoptDecoder.ready; const bin = Uint8Array.from(atob(window.MQPM[name]), c => c.charCodeAt(0)); delete window.MQPM[name];
      const g = await new Promise((r, j) => GLL.parse(bin.buffer, '', r, j)); g.scene.traverse(m => { m.userData.keep = true; if (m.isMesh) { m.castShadow = m.receiveShadow = true; } }); return g.scene; });
    return PM[name].then(sc => { const c = sc.clone(true); c.traverse(m => { m.userData.keep = true; }); return c; });
  }
  // the reference videos' green banker's lamp stands on the desk behind the book: its warm light falls on the pages (the
  // videos' "then look up": turn the view up to see it)
  function deskLamp(sc0) {
    model('lamp').then(L => { if (scene !== sc0) return; const b = new THREE.Box3().setFromObject(L), k = 7 / (b.max.y - b.min.y); L.scale.setScalar(k);
      // beside the book, at its far left corner, seen whole (owner 2026-12-24: the lamp's base poked in at the top edge)
      L.position.set(-PW - 4.2 - (b.min.x + b.max.x) / 2 * k, -b.min.y * k, -PD / 2 + 1.5 - (b.min.z + b.max.z) / 2 * k); L.rotation.y = .9;
      L.traverse(m => { if (m.isMesh && m.material && /green|shade|glass/i.test((m.material.name || '') + (m.name || ''))) { m.material = m.material.clone(); m.material.emissive = col('#1f8a3a'); m.material.emissiveIntensity = .55; m.material.userData.keep = true; } });
      sc0.add(L);
      const sp = new THREE.SpotLight(0xffe2b0, 60, 40, .75, .6, 1.4); sp.position.set(-PW - 3, 6, -PD / 2 + 2.5); sp.target.position.set(1, 0, 0); sp.castShadow = false; sc0.add(sp, sp.target);
      const gl = halo('#ffd98a', 5, .35); gl.position.set(-PW - 3.4, 5.3, -PD / 2 + 2); sc0.add(gl); }).catch(() => {});
  }
  // owner 2026-12-24 (reference videos): an apparatus first appears as a pencil drawing (its ink lines), then fills in
  function reveal(G, delay = 500) {
    const mats = new Map(); G.traverse(m => { if (!(m.isMesh || m.isPoints) || m.isLineSegments2 || m.isLine2) return; [].concat(m.material).forEach(x => { if (x && !mats.has(x) && x.map !== GLOWT) mats.set(x, [x.transparent, x.opacity]); }); });
    mats.forEach((v, x) => { x.transparent = true; x.opacity = 0; x.needsUpdate = true; });
    tween(1300, e => { mats.forEach((v, x) => { x.opacity = v[1] * e; }); }, delay, () => { mats.forEach((v, x) => { x.transparent = v[0]; x.opacity = v[1]; x.needsUpdate = true; }); });
  }
  let lastPg = null;
  function mount(el, sc) {
    const pg = o.order ? o.order() : 0, same = el.__sc === sc, oldC = BK && !same && lastPg != null ? snap(pg >= lastPg ? BK.RT : BK.LT) : null, dir = lastPg != null && pg < lastPg ? -1 : 1; lastPg = pg;
    box = el; box.__sc = sc; stop(); tw = []; LB = []; LK = null; RES = null; cur = -1; INKS.length = 0;
    if (scene) scene.traverse(m => { if (m.userData.keep) return; if (m.geometry) m.geometry.dispose(); if (m.material) [].concat(m.material).forEach(x => { if (!x || !x.dispose) return; if (x.map) x.map.dispose(); x.dispose(); }); });
    box.querySelectorAll('.h3d,.hls').forEach(e => e.remove());
    box.appendChild(CV); ov = document.createElement('div'); ov.className = 'hls'; box.appendChild(ov);
    INK = inkMat(); INKF = inkMat(0x2b2b2b, 1.1, .6);
    const w = box.clientWidth || 800, h = box.clientHeight || 600;
    cam = new THREE.PerspectiveCamera(34, w / h, .1, 400); if (ctl) ctl.dispose(); ctl = new OrbitControls(cam, CV); ctl.enableDamping = true; ctl.dampingFactor = .08;
    ctl.maxPolarAngle = Math.PI * .43; ctl.minPolarAngle = .12; ctl.minAzimuthAngle = -.9; ctl.maxAzimuthAngle = .9; ctl.screenSpacePanning = true;
    scene = new THREE.Scene(); scene.background = col(o.sem() === 2 ? '#e8e5de' : '#5a3a20'); scene.fog = new THREE.Fog(scene.background, 60, 120);
    scene.add(new THREE.HemisphereLight(0xffffff, 0x9a8a70, .95));   /* softer fill: shadows dark enough to be hatched */
    const sun = new THREE.DirectionalLight(0xfff4e2, 2.6); sun.position.set(-9, 26, 12); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048);
    const c = sun.shadow.camera; c.left = -16; c.right = 16; c.top = 14; c.bottom = -14; c.far = 80; sun.shadow.bias = -.0005; sun.shadow.radius = 4; scene.add(sun);
    const fill = new THREE.DirectionalLight(0xdfe8ff, .5); fill.position.set(14, 10, -8); scene.add(fill);
    BK = book(o.sem()); scene.add(BK.G); deskLamp(scene);
    SCN = sc; const G = GG = new THREE.Group(); G.position.set(PW / 2 + .1, PY - .02, -.2); scene.add(G);
    // apparatus code works in G's frame: labels given there are moved to the world here
    const labG = (h, p, c) => lab(h, typeof p === 'function' ? () => { const q = p(); return q ? G.localToWorld(q.clone()) : q; } : p && G.localToWorld(p.clone()), c);
    const lw = (obj, v) => G.worldToLocal(obj.localToWorld(v));
    const ctx = { G, THREE, V3, num, un, lw, col, sk, at, halo, pool, model, box3, cyl, ball, tube, screw, screws4, post, foot, cable, knob, vents, spring, arrow, dashed, line, flow, gauge, card, axes, curveOn, meter, lab: labG, tween, ease, clamp, lerp, tx, W3, esc, canvasTex, redraw, wrap, inkOf, inkMat, hullMat, camTo, sc, PAPER, get INK() { return INK; } };
    const mk = APP[sc.a]; A = mk ? mk(ctx) : { go() {} };
    // the apparatus stands on a white base board (owner's reference photo): sized to its parts at the first step, kept clear of the legend
    { const mn = V3(1e9, 1e9, 1e9), mx = V3(-1e9, -1e9, -1e9), bb = new THREE.Box3();
      // A.fitAll: an apparatus whose steps spread wider than its first one sizes the board from every step together
      for (const k of (A.fitAll ? [...Array(A.n || 1).keys()].reverse() : [0])) { api.go(k, 0); if (A.tick) A.tick(0, .5); G.updateMatrixWorld(true);
      G.traverse(q => { if (!q.isMesh || !q.geometry) return; for (let v = q; v && v !== G; v = v.parent) if (!v.visible) return; q.geometry.computeBoundingBox(); bb.copy(q.geometry.boundingBox).applyMatrix4(q.matrixWorld); bb.min.sub(G.position); bb.max.sub(G.position); mn.min(bb.min); mx.max(bb.max); }); }
      // owner 2026-12-24: "make those models bigger, the right side looks empty": each apparatus is scaled (up to 2.2 times) to fill the
      // page above the legend (x -5..5, z -6.6..3.6), centred there
      if (mx.x > mn.x && !(A.board === false)) { const S = clamp(Math.min(9.4 / (mx.x - mn.x + .4), 9.6 / (mx.z - mn.z + .4), 6.5 / Math.max(.5, mx.y)), 1, 3);
        const cx = (mn.x + mx.x) / 2, cz = (mn.z + mx.z) / 2, X0 = -5, X1 = 5, Z0 = -6.6, Z1 = 3.6;
        const ox = clamp(-cx * S, X0 - mn.x * S + .3, X1 - mx.x * S - .3), oz = clamp(-1.5 - cz * S, Z0 - mn.z * S + .3, Z1 - mx.z * S - .3);
        G.scale.setScalar(S); G.position.x += isFinite(ox) ? ox : 0; G.position.z += isFinite(oz) ? oz : 0; G.userData.S = S;
        const x0 = Math.max(X0, mn.x * S + ox - .6), x1 = Math.min(X1, mx.x * S + ox + .6), z0 = Math.max(Z0, mn.z * S + oz - .6), z1 = Math.min(Z1, mx.z * S + oz + .6);
        if (x1 - x0 > 1 && z1 - z0 > 1) { const TH = .3, bd = box3(x1 - x0, TH, z1 - z0, { thr: 10 }); bd.position.set(((x0 + x1) / 2 - ox) / S, (-TH / 2 + .01) / S, ((z0 + z1) / 2 - oz) / S); bd.scale.set(1 / S, 1 / S, 1 / S); G.add(bd); bd.traverse(q => { q.userData.board = true; });
          /* the board's four brass-headed screws and a small plate with the lecture number, as on a school demonstration board */
          const W2 = (x1 - x0) / 2 - .35, D2 = (z1 - z0) / 2 - .35; [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sz]) => { const sc2 = cyl(.13, .13, .05, { seg: 20, c: '#d9cfae' }); sc2.position.set(sx * W2, TH / 2 + .02, sz * D2); bd.add(sc2);
            const sl = box3(.2, .02, .03, { sharp: true, hatch: false, c: '#2b2b2b' }); sl.position.set(sx * W2, TH / 2 + .05, sz * D2); sl.rotation.y = (sx * sz) * .6; bd.add(sl); });
          const pl = new THREE.Mesh(new THREE.PlaneGeometry(2.4, .5), new THREE.MeshBasicMaterial({ map: canvasTex(480, 100, (g, w, h) => { g.fillStyle = '#efe7d2'; g.fillRect(0, 0, w, h); g.strokeStyle = '#2b2b2b'; g.lineWidth = 4; g.strokeRect(4, 4, w - 8, h - 8); g.fillStyle = '#2b2b2b'; g.font = '700 46px Georgia, serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(o.lectureNo ? o.lectureNo() : '№ ' + (o.pageNo ? o.pageNo() : ''), w / 2, h / 2 + 2); }), transparent: false }));
          pl.rotation.x = -Math.PI / 2; pl.position.set(W2 - 1.1, TH / 2 + .012, D2 + .05); bd.add(pl);
          G.position.y += TH; } } }
    // owner 2026-12-24 (three reference videos, "the same positioning of the camera"): straight in front of the book, about 55° above
    // it, the open book filling the width of the frame with a strip of desk above it
    HOME = Object.assign({ pos: V3(0, 20.6, 15.4), tgt: V3(0, .4, 1.2), min: 6, max: 34 }, A.home || {});   // min 6: the reader can come close to see the screws and cables
    cam.position.copy(HOME.pos); ctl.target.copy(HOME.tgt); fitCam(); const a = cam.aspect, k = a < 1.25 ? clamp(1.25 / a, 1, 1.9) : 1; cam.position.copy(HOME.tgt.clone().add(HOME.pos.clone().sub(HOME.tgt).multiplyScalar(k)));
    // owner 2026-12-24 ("by default show everything, don't cut anything"): the first view backs off until every step's apparatus
    // (and the room its labels need above it) is inside the frame
    { const all = new THREE.Box3(); for (let k = 0; k < (A.n || 1); k++) { api.go(k, 0); if (A.tick) A.tick(0, .5); const b = measure(G); if (b) all.union(b); }
      api.go(0, 0); cur = -1;
      if (!all.isEmpty()) { const c = all.getCenter(V3()), t = ctl.target.clone(); t.x = lerp(t.x, c.x, .6); t.z = lerp(t.z, c.z, .4); ctl.target.copy(t);
        const d0 = HOME.pos.clone().sub(HOME.tgt); let f = .72; cam.position.copy(t).add(d0.clone().multiplyScalar(f));
        const fits = () => { cam.lookAt(t); cam.updateMatrixWorld(true); for (let k = 0; k < 8; k++) { const q = GC[k].set(k & 1 ? all.max.x : all.min.x, k & 2 ? all.max.y : all.min.y, k & 4 ? all.max.z : all.min.z).project(cam); if (Math.abs(q.x) > 1 - 50 / (box.clientWidth || 800) || q.y > 1 - 80 / (box.clientHeight || 500) || q.y < -.98) return false; } return true; };
        while (f < 3 && !fits()) { f += .03; cam.position.copy(t).add(d0.clone().multiplyScalar(f)); }
        HOME.max = Math.max(HOME.max, d0.length() * f + 4); HOME.f = f; HOME.tgt = t.clone(); HOME.pos = cam.position.clone(); fitCam(); } }
    // hovering a numbered part (or its number) shows what it is and what it does
    const tip = document.createElement('div'); tip.className = 'ptip'; ov.appendChild(tip); let hovT = 0;
    const hover = e => { if (e.buttons) { tip.style.opacity = 0; return; } const r = CV.getBoundingClientRect(), mx = e.clientX - r.left, my = e.clientY - r.top;
      let best = null, bd2 = 34 * 34;
      for (const L of LB) if (L.ln && L.vis && L.on) for (const [qx, qy] of [[L.x, L.y2 != null ? L.y2 : L.y], [L.ax, L.ay]]) { const d = (qx - mx) ** 2 + (qy - my) ** 2; if (d < bd2) { bd2 = d; best = L; } }
      if (!best) { const m = new THREE.Vector2(mx / r.width * 2 - 1, -my / r.height * 2 + 1), rc = new THREE.Raycaster(); rc.setFromCamera(m, cam);
        const hit = rc.intersectObject(G, true).find(h => !h.object.userData.board && h.object.isMesh);
        if (hit) { let bw = 1e9; for (const L of LB) { if (!L.ln || !L.vis || !L.on) continue; const p = typeof L.p === 'function' ? L.p() : L.p; if (!p) continue; const d = p.distanceTo(hit.point); if (d < bw) { bw = d; best = L; } } if (bw > 3.2 * (G.userData.S || 1)) best = null; } }
      if (!best) { tip.style.opacity = 0; CV.style.cursor = ''; return; }
      const info = best.key && PART[best.key]; tip.innerHTML = `<b>${esc(best.num)}</b> ${esc(best.leg)}${info ? `<span>${esc(tx(info))}</span>` : ''}`; CV.style.cursor = 'help';
      tip.style.opacity = 1; const tw2 = tip.offsetWidth || 240, th2 = tip.offsetHeight || 60; tip.style.transform = `translate(${clamp(mx + 16, 4, r.width - tw2 - 4)}px,${clamp(my + 18, 4, r.height - th2 - 4)}px)`; };
    CV.onpointermove = e => { const now = performance.now(); if (now - hovT < 40) return; hovT = now; hover(e); };
    CV.onpointerleave = () => { tip.style.opacity = 0; };
    // panning stays over the book
    ctl.addEventListener('change', () => { const t = ctl.target, cx = clamp(t.x, -6, 9), cz = clamp(t.z, -5, 5), cy = clamp(t.y, 0, 5); if (cx !== t.x || cz !== t.z || cy !== t.y) { const d = V3(cx - t.x, cy - t.y, cz - t.z); t.add(d); cam.position.add(d); } });
    // a click on the flap lifts it (and lowers it again)
    let down = null; CV.onpointerdown = e => { down = [e.clientX, e.clientY]; };
    CV.onpointerup = e => { if (!down || Math.hypot(e.clientX - down[0], e.clientY - down[1]) > 6) return; const r = CV.getBoundingClientRect(), m = new THREE.Vector2((e.clientX - r.left) / r.width * 2 - 1, -(e.clientY - r.top) / r.height * 2 + 1);
      const rc = new THREE.Raycaster(); rc.setFromCamera(m, cam); const hit = rc.intersectObject(BK.fl, true)[0]; if (hit) { BK.setFlap(!BK.open); setTimeout(() => paint(Math.max(0, cur)), 300); }
      else if (A.click) A.click(rc); };
    size(); if (RO) { RO.disconnect(); RO.observe(box); }
    api.go(0, 0); last = 0; raf = requestAnimationFrame(frame);
    if (oldC && !(o.still && o.still())) turnPage(dir, oldC, G); else if (!same && !(o.still && o.still())) reveal(G, 300);
  }
  const api = {
    mount, get n() { return SCN ? SCN.st.length : 0; }, get an() { return A && A.n; }, get i() { return cur; },
    go(i, dur) { if (!SCN) return; i = clamp(i, 0, SCN.st.length - 1); const first = cur < 0; cur = i; paint(i); A.go(i, dur == null ? 1500 : dur, first); if (o.onStep) o.onStep(i, SCN.st.length);
      if (box) { if (A.tick) A.tick(0, 0); GB = GG && measure(GG, true); } },
    relabel() { if (SCN && box) { const i = cur; mount(box, box.__sc); api.go(i, 0); } },
    flap(open) { if (BK) { BK.setFlap(open == null ? !BK.open : open); setTimeout(() => paint(Math.max(0, cur)), 300); } },
    stop, apps: () => Object.keys(APP), nSteps: a => APP[a] && APP[a].n
  };
  api.dbg = () => ({ cam, ctl, scene, R, A, BK, G: GG, GB, HOME });
  return api;
}
