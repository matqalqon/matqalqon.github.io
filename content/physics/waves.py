# Fizika, semester 2, lectures M1-M6: oscillations, electromagnetic oscillations, waves, electromagnetic waves, interference,
# diffraction. Text (uz, ru, en); [unit] marks a unit the build localises. Every worked example has chk() (tests/check_physics.py).
# Each LAB has as many steps as its APP.n (app/physics/apps_waves.js).
from math import sqrt, pi, log, sin, asin, degrees, radians
from content.physics.base import L, Q, ST, LAB, PAGE, EX, T, close

c0, eps0, mu0 = 2.998e8, 8.854e-12, 4e-7 * pi
TOPICS = []

# ------------------------------------------------------------------------------------------------- M1
TOPICS.append(T(
    'osc', '🎵',
    L("Mexanik tebranishlar", 'Механические колебания', 'Mechanical oscillations'),
    L("Soat mayatnigi, avtomobil amortizatori, ko'prikning tebranishi, yurak urishi, kvars soatdagi kristall — hammasi tebranish. Tebranish takrorlanuvchi harakat "
      "bo'lib, uning eng sodda va eng muhim turi — garmonik tebranish: siljish vaqtga sinus qonuni bilan bog'liq. Bu mavzuda garmonik tebranish kinematikasi va "
      "dinamikasi, prujinali va matematik mayatniklar, tebranishlarni qo'shish, so'nuvchi va majburiy tebranishlar hamda rezonans o'rganiladi.",
      'Маятник часов, амортизатор автомобиля, колебания моста, биение сердца, кристалл кварцевых часов — всё это колебания. Колебание — повторяющееся движение, '
      'его простейший и важнейший вид — гармоническое колебание: смещение зависит от времени по закону синуса. В теме: кинематика и динамика гармонических '
      'колебаний, пружинный и математический маятники, сложение колебаний, затухающие и вынужденные колебания, резонанс.',
      'A clock pendulum, a car’s shock absorber, a swaying bridge, a heartbeat, the crystal in a quartz watch: all oscillate. An oscillation is a repeating motion, and '
      'its simplest and most important kind is harmonic: the displacement follows a sine of time. This topic covers the kinematics and dynamics of harmonic '
      'oscillations, the spring and simple pendulums, adding oscillations, damped and forced oscillations, and resonance.'),
    [
        (L("Garmonik tebranish", 'Гармоническое колебание', 'Harmonic oscillation'),
         L("Siljish x = A·cos(ωt + φ₀): A — amplituda (eng katta siljish), ω — siklik chastota, φ₀ — boshlang'ich faza. Davr T = 2π/ω, chastota ν = 1/T (Hz). "
           "Tezlik v = −Aω·sin(ωt + φ₀), tezlanish a = −Aω²·cos(ωt + φ₀) = −ω²x: tezlanish doim muvozanat holatiga yo'nalgan va siljishga proporsional.",
           'Смещение x = A·cos(ωt + φ₀): A — амплитуда (наибольшее смещение), ω — циклическая частота, φ₀ — начальная фаза. Период T = 2π/ω, частота ν = 1/T (Гц). '
           'Скорость v = −Aω·sin(ωt + φ₀), ускорение a = −Aω²·cos(ωt + φ₀) = −ω²x: ускорение всегда направлено к положению равновесия и пропорционально смещению.',
           'The displacement is x = A·cos(ωt + φ₀): A is the amplitude (the largest displacement), ω the angular frequency, φ₀ the initial phase. The period is T = 2π/ω and the '
           'frequency ν = 1/T (Hz). The velocity is v = −Aω·sin(ωt + φ₀) and the acceleration a = −Aω²·cos(ωt + φ₀) = −ω²x: it always points to equilibrium and is proportional to the displacement.')),
        (L("Tenglama va mayatniklar", 'Уравнение и маятники', 'The equation and the pendulums'),
         L("Qaytaruvchi kuch F = −kx bo'lsa, Nyuton qonunidan x'' + ω₀²x = 0 — garmonik tebranishlarning differensial tenglamasi. Prujinali mayatnik: ω₀ = √(k/m), "
           "T = 2π√(m/k). Matematik mayatnik (kichik burchaklarda): T = 2π√(l/g). Fizik mayatnik: T = 2π√(I/(m·g·d)), I — inersiya momenti, d — osilish nuqtasidan "
           "massa markazigacha masofa. Davr amplitudaga bog'liq emas (izoxronlik, G. Galiley kuzatgan).",
           'Если возвращающая сила F = −kx, из закона Ньютона x\'\' + ω₀²x = 0 — дифференциальное уравнение гармонических колебаний. Пружинный маятник: ω₀ = √(k/m), '
           'T = 2π√(m/k). Математический маятник (при малых углах): T = 2π√(l/g). Физический маятник: T = 2π√(I/(m·g·d)), I — момент инерции, d — расстояние от точки '
           'подвеса до центра масс. Период не зависит от амплитуды (изохронность, наблюдал Г. Галилей).',
           "If the restoring force is F = −kx, Newton’s law gives x'' + ω₀²x = 0, the differential equation of harmonic oscillation. A spring pendulum: ω₀ = √(k/m), "
           'T = 2π√(m/k). A simple pendulum (small angles): T = 2π√(l/g). A physical pendulum: T = 2π√(I/(m·g·d)), with I the moment of inertia and d the distance from the '
           'pivot to the centre of mass. The period does not depend on the amplitude (isochronism, noticed by G. Galilei).')),
        (L("Tebranishlarni qo'shish", 'Сложение колебаний', 'Adding oscillations'),
         L("Bir yo'nalishdagi, chastotasi bir xil ikki tebranish qo'shilsa, yana garmonik tebranish hosil bo'ladi: A² = A₁² + A₂² + 2A₁A₂·cos(φ₂ − φ₁). "
           "Chastotalari yaqin bo'lsa — tepkilar: amplituda Δω chastota bilan sekin o'zgaradi (gitara torlarini sozlashda eshitiladi). O'zaro tik tebranishlar "
           "qo'shilsa, nuqta Lissaju shakllarini chizadi.",
           'При сложении двух колебаний одного направления и одной частоты снова получается гармоническое колебание: A² = A₁² + A₂² + 2A₁A₂·cos(φ₂ − φ₁). '
           'При близких частотах — биения: амплитуда медленно меняется с частотой Δω (их слышно при настройке гитары). При сложении взаимно перпендикулярных '
           'колебаний точка рисует фигуры Лиссажу.',
           'Two oscillations along one line with the same frequency add up to another harmonic oscillation: A² = A₁² + A₂² + 2A₁A₂·cos(φ₂ − φ₁). '
           'With close frequencies you get beats: the amplitude swells and fades at the frequency Δω (you hear them when tuning a guitar). Perpendicular oscillations '
           'make the point draw Lissajous figures.')),
        (L("So'nuvchi tebranishlar", 'Затухающие колебания', 'Damped oscillations'),
         L("Ishqalanish yoki muhit qarshiligi (F = −r·v) energiyani issiqlikka aylantiradi: x = A₀·exp(−βt)·cos(ωt), β = r/(2m) — so'nish koeffitsienti, "
           "ω = √(ω₀² − β²). So'nishning logarifmik dekrementi δ = ln(A(t)/A(t + T)) = βT. Sistemaning aslligi Q = π/δ: Q qancha katta bo'lsa, tebranish shuncha uzoq davom etadi "
           "(kvars rezonatorida Q ~ 10⁴–10⁶).",
           'Трение или сопротивление среды (F = −r·v) переводит энергию в тепло: x = A₀·exp(−βt)·cos(ωt), β = r/(2m) — коэффициент затухания, '
           'ω = √(ω₀² − β²). Логарифмический декремент затухания δ = ln(A(t)/A(t + T)) = βT. Добротность системы Q = π/δ: чем больше Q, тем дольше длятся колебания '
           '(у кварцевого резонатора Q ~ 10⁴–10⁶).',
           'Friction or drag (F = −r·v) turns the energy into heat: x = A₀·exp(−βt)·cos(ωt), with the damping coefficient β = r/(2m) and ω = √(ω₀² − β²). '
           'The logarithmic decrement is δ = ln(A(t)/A(t + T)) = βT, and the quality factor Q = π/δ: the larger Q, the longer the ringing lasts '
           '(a quartz resonator has Q ~ 10⁴–10⁶).')),
        (L("Majburiy tebranishlar va rezonans", 'Вынужденные колебания и резонанс', 'Forced oscillations and resonance'),
         L("Tashqi davriy kuch F₀·cos(Ωt) ta'sirida sistema Ω chastota bilan tebranadi; amplituda A = (F₀/m)/√((ω₀² − Ω²)² + 4β²Ω²). Ω ≈ ω₀ bo'lganda amplituda keskin ortadi — "
           "rezonans. Rezonans foydali (radio priyomnik, musiqa asboblari) va xavfli (askarlar ko'prikdan qadam tashlab o'tmaydi; 1940 yil Takoma ko'prigi shamol "
           "ta'sirida tebranib qulagan).",
           'Под действием внешней периодической силы F₀·cos(Ωt) система колеблется с частотой Ω; амплитуда A = (F₀/m)/√((ω₀² − Ω²)² + 4β²Ω²). При Ω ≈ ω₀ амплитуда резко '
           'растёт — резонанс. Резонанс полезен (радиоприёмник, музыкальные инструменты) и опасен (солдаты не идут по мосту в ногу; в 1940 году Такомский мост '
           'раскачался ветром и рухнул).',
           'A periodic driving force F₀·cos(Ωt) makes the system oscillate at Ω, with the amplitude A = (F₀/m)/√((ω₀² − Ω²)² + 4β²Ω²). Near Ω ≈ ω₀ the amplitude shoots up: '
           'resonance. It is useful (a radio receiver, musical instruments) and dangerous (soldiers break step on a bridge; in 1940 the Tacoma Narrows bridge was set '
           'swinging by the wind and collapsed).')),
    ],
    PAGE('T = 2π√(m/k)',
         [('T', L('davr, s', 'период, с', 'period, s')), ('m', L('yuk massasi, kg', 'масса груза, кг', 'mass, kg')), ('k', L('prujina bikrligi, N/m', 'жёсткость пружины, Н/м', 'spring constant, N/m'))],
         L("Yuk massasi 4 marta oshirildi. Prujinali mayatnik davri qanday o'zgaradi?", 'Массу груза увеличили в 4 раза. Как изменится период пружинного маятника?',
           'The mass is made four times larger. How does the period of the spring pendulum change?'),
         [L("2 marta ortadi", 'Вырастет вдвое', 'It doubles'), L("4 marta ortadi", 'Вырастет в 4 раза', 'It grows four times'), L("O'zgarmaydi", 'Не изменится', 'It stays the same')], 0,
         L("T ∝ √m: √4 = 2. Og'ir yuk sekinroq tebranadi.", 'T ∝ √m: √4 = 2. Тяжёлый груз колеблется медленнее.', 'T ∝ √m: √4 = 2. A heavier mass swings more slowly.')),
    LAB('springpen', [
        ST(L('Yozib boruvchi pero', 'Самописец', 'A recording pen'),
           L("Prujinadagi yukka pero mahkamlangan; qog'oz tasma bir tekis harakatlanadi. Pero x(t) grafigini chizadi — sinusoida: bu garmonik tebranish.",
             'К грузу на пружине прикреплено перо; бумажная лента движется равномерно. Перо чертит график x(t) — синусоиду: это гармоническое колебание.',
             'A pen is fixed to the mass on the spring and a paper band runs past at a steady speed. The pen draws x(t), a sine curve: a harmonic oscillation.'),
           f='x = A·cos(ω₀t + φ₀)'),
        ST(L('Tezlik va tezlanish', 'Скорость и ускорение', 'Velocity and acceleration'),
           L("Yashil strelka — tezlik: muvozanat chizig'ida eng katta, chetlarda nol. Qizil — tezlanish: doim muvozanat tomonga, chetlarda eng katta (a = −ω²x).",
             'Зелёная стрелка — скорость: наибольшая на линии равновесия, ноль в крайних точках. Красная — ускорение: всегда к равновесию, наибольшее в крайних точках (a = −ω²x).',
             'The green arrow is the velocity: largest at the equilibrium line, zero at the turning points. The red one is the acceleration: always towards equilibrium, largest at the ends (a = −ω²x).'),
           f='a = −ω²x'),
        ST(L('Matematik mayatnik', 'Математический маятник', 'The simple pendulum'),
           L("Yonida ipga osilgan sharcha tebranadi. Kichik burchaklarda uning davri faqat ip uzunligi va g ga bog'liq, massaga va amplitudaga bog'liq emas.",
             'Рядом качается шарик на нити. При малых углах его период зависит только от длины нити и g, а не от массы и амплитуды.',
             'Beside it a ball on a string swings. For small angles its period depends only on the length and g, not on the mass or the amplitude.'),
           f='T = 2π√(l/g)'),
        ST(L("Tebranishlarni qo'shish", 'Сложение колебаний', 'Adding oscillations'),
           L("Yukka chastotalari yaqin ikki tebranish beriladi. Tasmada tepkilar chiziladi: amplituda sekin o'sib-kamayadi, chunki tebranishlar goh mos, goh qarama-qarshi fazada.",
             'Грузу сообщают два колебания с близкими частотами. На ленте — биения: амплитуда медленно растёт и спадает, так как колебания то в фазе, то в противофазе.',
             'The mass gets two oscillations of nearly equal frequency. The band shows beats: the amplitude swells and fades as the two fall in and out of step.'),
           f='x = x₁ + x₂'),
        ST(L("So'nish", 'Затухание', 'Damping'),
           L("Yuk ostidagi parrak suvli stakanda harakatlanadi. Suv qarshiligi energiyani oladi: amplituda eksponenta bo'yicha kamayadi (to'q sariq punktir — o'ram).",
             'Лопасть под грузом движется в стакане с водой. Сопротивление воды забирает энергию: амплитуда убывает по экспоненте (оранжевый пунктир — огибающая).',
             'A vane under the mass moves in a beaker of water. The drag takes energy away and the amplitude falls exponentially (the orange dashes are the envelope).'),
           f='A = A₀·exp(−βt)'),
        ST(L('Majburiy tebranish va rezonans', 'Вынужденные колебания и резонанс', 'Forced oscillation and resonance'),
           L("Motor prujina ilgagini tebratadi, uning chastotasi Ω asta o'zgaradi. Ω xususiy chastota ω₀ ga yaqinlashganda yuk juda katta amplituda bilan tebranadi — rezonans (kartochkadagi cho'qqi).",
             'Мотор раскачивает крючок пружины, его частота Ω медленно меняется. Когда Ω приближается к собственной частоте ω₀, груз раскачивается очень сильно — резонанс (пик на карточке).',
             'A motor shakes the hook of the spring while its frequency Ω slowly changes. As Ω nears the natural frequency ω₀ the mass swings hugely: resonance (the peak on the card).'),
           f='A = (F₀/m) / √((ω₀² − Ω²)² + 4β²Ω²)'),
    ]),
    [
        EX(L("Massasi 0,2 kg yuk bikrligi 80 N/m prujinada tebranadi. Davr va chastotani toping.", 'Груз массой 0,2 кг колеблется на пружине жёсткостью 80 Н/м. Найдите период и частоту.',
             'A 0.2 kg mass oscillates on a spring of 80 N/m. Find the period and the frequency.'),
           ['T = 2π√(m/k) = 2π√(0,2/80) = 2π · 0,05 ≈ 0,314 [s]', 'ν = 1/T ≈ 3,18 [Hz]'],
           L('T ≈ 0,314 s, ν ≈ 3,18 Hz', 'T ≈ 0,314 с, ν ≈ 3,18 Гц', 'T ≈ 0.314 s, ν ≈ 3.18 Hz'), lambda: close(2 * pi * sqrt(.2 / 80), .3142, 1e-3) and close(1 / (2 * pi * sqrt(.2 / 80)), 3.183, 1e-3)),
        EX(L("Uzunligi 1 m matematik mayatnik davrini toping (g = 9,81 m/s²).", 'Найдите период математического маятника длиной 1 м (g = 9,81 м/с²).', 'Find the period of a 1 m simple pendulum (g = 9.81 m/s²).'),
           ['T = 2π√(l/g) = 2π√(1/9,81)', 'T ≈ 2,01 [s]'],
           L('T ≈ 2,01 s', 'T ≈ 2,01 с', 'T ≈ 2.01 s'), lambda: close(2 * pi * sqrt(1 / 9.81), 2.006, 1e-3)),
        EX(L("Tebranish x = 0,05·cos(10t) (m). Eng katta tezlik va tezlanishni toping.", 'Колебание x = 0,05·cos(10t) (м). Найдите наибольшие скорость и ускорение.',
             'An oscillation is x = 0.05·cos(10t) (m). Find the largest velocity and acceleration.'),
           ['A = 0,05 [m],  ω = 10 [rad/s]', 'vₘₐₓ = Aω = 0,5 [m/s]', 'aₘₐₓ = Aω² = 5 [m/s²]'],
           L('vₘₐₓ = 0,5 m/s, aₘₐₓ = 5 m/s²', 'vₘₐₓ = 0,5 м/с, aₘₐₓ = 5 м/с²', 'vₘₐₓ = 0.5 m/s, aₘₐₓ = 5 m/s²'), lambda: close(.05 * 10, .5) and close(.05 * 100, 5)),
        EX(L("So'nuvchi tebranish amplitudasi 10 s da ikki marta kamaydi. So'nish koeffitsientini toping.", 'Амплитуда затухающих колебаний за 10 с уменьшилась вдвое. Найдите коэффициент затухания.',
             'The amplitude of a damped oscillation halves in 10 s. Find the damping coefficient.'),
           ['A₀·exp(−β · 10) = A₀/2', 'β = ln 2 / 10 ≈ 0,0693 [1/s]'],
           L('β ≈ 0,069 s⁻¹', 'β ≈ 0,069 с⁻¹', 'β ≈ 0.069 s⁻¹'), lambda: close(log(2) / 10, .0693, 1e-3)),
    ],
    [
        Q(L("Garmonik tebranishda tezlanish qayerda eng katta?", 'Где ускорение при гармоническом колебании наибольшее?', 'Where is the acceleration of a harmonic oscillation largest?'),
          [L('chetki nuqtalarda', 'в крайних точках', 'at the turning points'), L('muvozanat holatida', 'в положении равновесия', 'at equilibrium'), L('hamma joyda bir xil', 'везде одинаково', 'the same everywhere'), L('nolga teng', 'равно нулю', 'it is zero')], 0,
          L("a = −ω²x: |x| eng katta bo'lgan chetlarda.", 'a = −ω²x: в крайних точках, где |x| наибольший.', 'a = −ω²x: at the ends, where |x| is largest.')),
        Q(L("Matematik mayatnik davri nimaga bog'liq emas?", 'От чего не зависит период математического маятника?', 'What does the period of a simple pendulum not depend on?'),
          [L('yuk massasiga', 'от массы груза', 'the mass'), L('ip uzunligiga', 'от длины нити', 'the length'), L('g ga', 'от g', 'g'), L('hammasiga bog\'liq', 'зависит от всего', 'it depends on all of them')], 0,
          L("T = 2π√(l/g) — massa formulada yo'q.", 'T = 2π√(l/g) — массы в формуле нет.', 'T = 2π√(l/g): the mass is not in it.')),
        Q(L("Rezonans qachon kuzatiladi?", 'Когда наблюдается резонанс?', 'When does resonance occur?'),
          [L("majburlovchi chastota xususiy chastotaga yaqin bo'lganda", 'когда частота силы близка к собственной', 'when the driving frequency is near the natural one'), L("so'nish katta bo'lganda", 'при большом затухании', 'when the damping is large'),
           L('amplituda kichik bo\'lganda', 'при малой амплитуде', 'when the amplitude is small'), L('kuch o\'zgarmas bo\'lganda', 'при постоянной силе', 'when the force is constant')], 0,
          L("Ω ≈ ω₀ da sistema har siklda energiya to'playdi.", 'При Ω ≈ ω₀ система накапливает энергию каждый цикл.', 'At Ω ≈ ω₀ the system gains energy every cycle.')),
        Q(L("Prujina bikrligi 4 marta ortsa, chastota:", 'Если жёсткость пружины вырастет в 4 раза, частота:', 'If the spring constant grows four times, the frequency:'),
          [L('2 marta ortadi', 'вырастет вдвое', 'doubles'), L('4 marta ortadi', 'вырастет в 4 раза', 'grows four times'), L('2 marta kamayadi', 'уменьшится вдвое', 'halves'), L("o'zgarmaydi", 'не изменится', 'stays the same')], 0,
          L("ω₀ = √(k/m) ∝ √k.", 'ω₀ = √(k/m) ∝ √k.', 'ω₀ = √(k/m) ∝ √k.')),
        Q(L("Chastotalari yaqin ikki tebranish qo'shilganda nima hosil bo'ladi?", 'Что получается при сложении двух колебаний с близкими частотами?', 'What do two oscillations of close frequency make?'),
          [L('tepkilar', 'биения', 'beats'), L('rezonans', 'резонанс', 'resonance'), L("so'nish", 'затухание', 'damping'), L('turg\'un to\'lqin', 'стоячая волна', 'a standing wave')], 0,
          L("Amplituda Δω chastota bilan davriy o'zgaradi.", 'Амплитуда периодически меняется с частотой Δω.', 'The amplitude varies periodically at Δω.')),
    ]))

# ------------------------------------------------------------------------------------------------- M2
TOPICS.append(T(
    'emosc', '📻',
    L("Elektromagnit tebranishlar. O'zgaruvchan tok", 'Электромагнитные колебания. Переменный ток', 'Electromagnetic oscillations. Alternating current'),
    L("Radio va televizor priyomnigi, mobil telefon, kompyuterning takt generatori, elektr tarmog'idagi 50 Hz kuchlanish — bularning hammasi elektromagnit tebranishlarga asoslangan. "
      "Kondensator va g'altakdan iborat tebranish konturida zaryad, tok va kuchlanish mexanik mayatnikdagidek davriy o'zgaradi; energiya elektr maydondan magnit maydonga "
      "o'tib turadi. Mavzuda erkin, so'nuvchi va majburiy elektromagnit tebranishlar, kuchlanish va tok rezonansi hamda sinusoidal tokning asosiy kattaliklari o'rganiladi.",
      'Радио- и телеприёмник, мобильный телефон, тактовый генератор компьютера, напряжение 50 Гц в сети — всё это основано на электромагнитных колебаниях. '
      'В колебательном контуре из конденсатора и катушки заряд, ток и напряжение меняются периодически, как у маятника; энергия переходит из электрического поля в '
      'магнитное и обратно. В теме: свободные, затухающие и вынужденные электромагнитные колебания, резонанс напряжений и токов, основные величины синусоидального тока.',
      'A radio or TV receiver, a mobile phone, a computer’s clock, the 50 Hz voltage in the mains: all rest on electromagnetic oscillations. In a circuit of a capacitor '
      'and a coil the charge, the current and the voltage change periodically, like a pendulum, while the energy passes from the electric field to the magnetic one and '
      'back. This topic covers free, damped and forced electromagnetic oscillations, voltage and current resonance and the main quantities of sinusoidal current.'),
    [
        (L("Tebranish konturi", 'Колебательный контур', 'The LC circuit'),
         L("Zaryadlangan kondensator g'altakka ulansa, u razryadlanadi; tok g'altakda magnit maydon hosil qiladi. Kondensator bo'shaganda tok to'xtamaydi — o'zinduksiya uni "
           "davom ettiradi va kondensator teskari zaryadlanadi. Kirxgof qonunidan q'' + q/(LC) = 0: q = q₀·cos(ω₀t), ω₀ = 1/√(LC), T = 2π√(LC) (Tomson formulasi, 1853).",
           'Заряженный конденсатор, подключённый к катушке, разряжается; ток создаёт в катушке магнитное поле. Когда конденсатор разряжен, ток не прекращается — '
           'самоиндукция поддерживает его, и конденсатор перезаряжается. Из закона Кирхгофа q\'\' + q/(LC) = 0: q = q₀·cos(ω₀t), ω₀ = 1/√(LC), T = 2π√(LC) (формула Томсона, 1853).',
           "A charged capacitor connected to a coil discharges, and the current builds a magnetic field in the coil. When the capacitor is empty the current does not stop: "
           "self-induction keeps it going and charges the capacitor the other way. Kirchhoff’s law gives q'' + q/(LC) = 0: q = q₀·cos(ω₀t), ω₀ = 1/√(LC), T = 2π√(LC) (Thomson’s formula, 1853).")),
        (L("Energiya almashinuvi", 'Обмен энергией', 'The exchange of energy'),
         L("Kondensator elektr maydon energiyasi Wₑ = q²/(2C), g'altak magnit maydon energiyasi Wₘ = LI²/2. Qarshilik bo'lmasa, Wₑ + Wₘ = q₀²/(2C) = const. "
           "Bu mexanik mayatnikka to'liq o'xshaydi: q ↔ x, L ↔ m, 1/C ↔ k, I ↔ v.",
           'Энергия электрического поля конденсатора Wₑ = q²/(2C), магнитного поля катушки Wₘ = LI²/2. Без сопротивления Wₑ + Wₘ = q₀²/(2C) = const. '
           'Полная аналогия с механическим маятником: q ↔ x, L ↔ m, 1/C ↔ k, I ↔ v.',
           'The electric energy of the capacitor is Wₑ = q²/(2C), the magnetic energy of the coil Wₘ = LI²/2. With no resistance Wₑ + Wₘ = q₀²/(2C) = const. '
           'It is exactly like a mechanical pendulum: q ↔ x, L ↔ m, 1/C ↔ k, I ↔ v.')),
        (L("So'nuvchi tebranishlar", 'Затухающие колебания', 'Damped oscillations'),
         L("Haqiqiy konturda qarshilik R bor: energiya issiqlikka aylanadi va q = q₀·exp(−βt)·cos(ωt), β = R/(2L), ω = √(ω₀² − β²). Kontur aslligi Q = (1/R)·√(L/C). "
           "R katta bo'lsa (R ≥ 2√(L/C)), tebranish bo'lmaydi — kondensator aperiodik razryadlanadi.",
           'В реальном контуре есть сопротивление R: энергия переходит в тепло, и q = q₀·exp(−βt)·cos(ωt), β = R/(2L), ω = √(ω₀² − β²). Добротность контура Q = (1/R)·√(L/C). '
           'При большом R (R ≥ 2√(L/C)) колебаний нет — конденсатор разряжается апериодически.',
           'A real circuit has resistance R: the energy turns into heat and q = q₀·exp(−βt)·cos(ωt), with β = R/(2L) and ω = √(ω₀² − β²). The quality factor is Q = (1/R)·√(L/C). '
           'If R is large (R ≥ 2√(L/C)) there is no oscillation: the capacitor discharges without swinging.')),
        (L("Majburiy tebranishlar va rezonans", 'Вынужденные колебания и резонанс', 'Forced oscillations and resonance'),
         L("Konturga o'zgaruvchan kuchlanish U₀·cos(Ωt) berilsa, tok amplitudasi I₀ = U₀/Z, Z = √(R² + (ΩL − 1/(ΩC))²) — impedans. ΩL = 1/(ΩC) bo'lganda (Ω = ω₀) Z = R minimal, tok "
           "eng katta: ketma-ket konturda kuchlanishlar rezonansi (C va L dagi kuchlanish U dan Q marta katta bo'lishi mumkin). Parallel konturda — toklar rezonansi. "
           "Radio priyomnik C ni o'zgartirib kerakli stansiya chastotasiga rezonansga sozlanadi.",
           'Если на контур подано переменное напряжение U₀·cos(Ωt), амплитуда тока I₀ = U₀/Z, Z = √(R² + (ΩL − 1/(ΩC))²) — импеданс. При ΩL = 1/(ΩC) (Ω = ω₀) Z = R минимален, ток '
           'наибольший: в последовательном контуре — резонанс напряжений (напряжение на C и L может быть в Q раз больше U). В параллельном контуре — резонанс токов. '
           'Радиоприёмник настраивают в резонанс на частоту станции, меняя C.',
           'With an AC voltage U₀·cos(Ωt) on the circuit the current amplitude is I₀ = U₀/Z, where Z = √(R² + (ΩL − 1/(ΩC))²) is the impedance. When ΩL = 1/(ΩC) (Ω = ω₀), Z = R is smallest and '
           'the current largest: in a series circuit this is voltage resonance (the voltage on C and L can be Q times U). A parallel circuit has current resonance. '
           'A radio is tuned to a station by changing C until it resonates.')),
        (L("Sinusoidal tok", 'Синусоидальный ток', 'Sinusoidal current'),
         L("O'zgaruvchan tok i = I₀·sin(ωt). Uning ta'sir etuvchi (effektiv) qiymati — shunday o'zgarmas tok, u rezistorda xuddi shuncha issiqlik chiqaradi: I = I₀/√2, U = U₀/√2. "
           "Tarmoqdagi 220 V — effektiv qiymat, amplituda 311 V; chastota 50 Hz. O'rtacha quvvat P = U·I·cosφ, φ — tok va kuchlanish orasidagi faza siljishi.",
           'Переменный ток i = I₀·sin(ωt). Его действующее (эффективное) значение — такой постоянный ток, который выделяет на резисторе столько же тепла: I = I₀/√2, U = U₀/√2. '
           '220 В в сети — действующее значение, амплитуда 311 В; частота 50 Гц. Средняя мощность P = U·I·cosφ, φ — сдвиг фаз между током и напряжением.',
           'An alternating current is i = I₀·sin(ωt). Its effective (rms) value is the steady current that heats a resistor just as much: I = I₀/√2, U = U₀/√2. '
           'The 220 V of the mains is an rms value; the amplitude is 311 V and the frequency 50 Hz. The mean power is P = U·I·cosφ, where φ is the phase shift between current and voltage.')),
    ],
    PAGE('T = 2π√(LC)',
         [('T', L('davr, s', 'период, с', 'period, s')), ('L', L('induktivlik, H', 'индуктивность, Гн', 'inductance, H')), ('C', L('sig\'im, F', 'ёмкость, Ф', 'capacitance, F'))],
         L("Kondensator sig'imi 4 marta kamaytirildi. Konturning xususiy chastotasi qanday o'zgaradi?", 'Ёмкость конденсатора уменьшили в 4 раза. Как изменится собственная частота контура?',
           'The capacitance is made four times smaller. How does the natural frequency change?'),
         [L("2 marta ortadi", 'Вырастет вдвое', 'It doubles'), L("4 marta ortadi", 'Вырастет в 4 раза', 'It grows four times'), L("2 marta kamayadi", 'Уменьшится вдвое', 'It halves')], 0,
         L("ν = 1/(2π√(LC)) ∝ 1/√C: C/4 ⇒ ν·2.", 'ν = 1/(2π√(LC)) ∝ 1/√C: C/4 ⇒ ν·2.', 'ν = 1/(2π√(LC)) ∝ 1/√C: C/4 gives 2ν.')),
    LAB('lc', [
        ST(L('Zaryadlangan kondensator', 'Заряженный конденсатор', 'A charged capacitor'),
           L("Kondensator qoplamalarida qarama-qarshi zaryadlar, orasida elektr maydon (binafsha strelkalar). Hali tok yo'q: butun energiya elektr maydonda (sariq naycha).",
             'На обкладках конденсатора — противоположные заряды, между ними электрическое поле (фиолетовые стрелки). Тока ещё нет: вся энергия в электрическом поле (жёлтая трубка).',
             'The plates carry opposite charges with an electric field between them (purple arrows). There is no current yet: all the energy is in the electric field (the yellow tube).'),
           f='Wₑ = q²/(2C)'),
        ST(L('Erkin tebranishlar', 'Свободные колебания', 'Free oscillations'),
           L("Kontur yopildi. Elektronlar g'altak orqali oqadi, unda magnit maydon (ko'k strelkalar) paydo bo'ladi. Zaryad va tok sinus bo'yicha o'zgaradi, energiya ikki naycha orasida ko'chadi; ossillograf q(t) va i(t) ni chizadi.",
             'Контур замкнут. Электроны текут через катушку, в ней появляется магнитное поле (синие стрелки). Заряд и ток меняются по синусу, энергия переходит между двумя трубками; осциллограф рисует q(t) и i(t).',
             'The circuit is closed. Electrons flow through the coil and a magnetic field (blue arrows) appears. Charge and current change as sines, the energy moves between the two tubes, and the scope draws q(t) and i(t).'),
           f='ω₀ = 1/√(LC)'),
        ST(L("Qarshilik: so'nish", 'Сопротивление: затухание', 'Resistance: damping'),
           L("Konturga rezistor qo'shildi. Har bir tebranishda energiyaning bir qismi issiqlikka aylanadi — amplituda eksponenta bo'yicha kamayadi.",
             'В контур добавлен резистор. За каждое колебание часть энергии уходит в тепло — амплитуда убывает по экспоненте.',
             'A resistor is added. Each swing turns some energy into heat and the amplitude falls exponentially.'),
           f='q = q₀·exp(−βt)·cos(ωt)'),
        ST(L('Majburiy tebranish va rezonans', 'Вынужденные колебания и резонанс', 'Forced oscillation and resonance'),
           L("Generator konturga o'zgaruvchan kuchlanish beradi, chastotasi Ω asta o'zgaradi. Ω = ω₀ da tok keskin ortadi — rezonans; kartochkada rezonans egri chizig'i.",
             'Генератор подаёт на контур переменное напряжение, его частота Ω медленно меняется. При Ω = ω₀ ток резко растёт — резонанс; на карточке резонансная кривая.',
             'A generator feeds the circuit an AC voltage whose frequency Ω slowly changes. At Ω = ω₀ the current shoots up: resonance; the card shows the resonance curve.'),
           f='I₀ = U₀ / √(R² + (ΩL − 1/(ΩC))²)'),
        ST(L("Ta'sir etuvchi qiymat", 'Действующее значение', 'The rms value'),
           L("Sinusoidal tok: sariq punktir — ta'sir etuvchi qiymat I₀/√2. Aynan shu qiymatni ampermetr ko'rsatadi; tarmoqdagi 220 V ham ta'sir etuvchi qiymat.",
             'Синусоидальный ток: жёлтый пунктир — действующее значение I₀/√2. Именно его показывает амперметр; 220 В в сети — тоже действующее значение.',
             'A sinusoidal current: the yellow dashes mark the rms value I₀/√2. This is what an ammeter shows; the 220 V of the mains is an rms value too.'),
           f='I = I₀/√2'),
    ]),
    [
        EX(L("L = 10 mH, C = 1 μF kontur. Xususiy chastotani toping.", 'Контур L = 10 мГн, C = 1 мкФ. Найдите собственную частоту.', 'A circuit has L = 10 mH and C = 1 μF. Find its natural frequency.'),
           ['ω₀ = 1/√(LC) = 1/√(10⁻² · 10⁻⁶) = 10⁴ [rad/s]', 'ν = ω₀/(2π) ≈ 1592 [Hz]'],
           L('ν ≈ 1,59 kHz', 'ν ≈ 1,59 кГц', 'ν ≈ 1.59 kHz'), lambda: close(1 / sqrt(1e-2 * 1e-6) / (2 * pi), 1591.5, 1e-3)),
        EX(L("Tarmoq kuchlanishi amplitudasi 311 V. Ta'sir etuvchi qiymatini toping.", 'Амплитуда напряжения сети 311 В. Найдите действующее значение.', 'The mains voltage has an amplitude of 311 V. Find its rms value.'),
           ['U = U₀/√2 = 311/1,414', 'U ≈ 220 [V]'],
           L('U ≈ 220 V', 'U ≈ 220 В', 'U ≈ 220 V'), lambda: close(311 / sqrt(2), 220, 2e-3)),
        EX(L("Induktivligi 1·10⁻⁶ H g'altakli priyomnikni 100 MHz chastotaga sozlash uchun qanday sig'im kerak?", 'Какая ёмкость нужна, чтобы приёмник с катушкой 1·10⁻⁶ Гн настроить на 100 МГц?',
             'What capacitance tunes a receiver with a 1·10⁻⁶ H coil to 100 MHz?'),
           ['C = 1 / (4π²ν²L)', 'C = 1 / (4π² · 10¹⁶ · 10⁻⁶) ≈ 2,53·10⁻¹² [F]'],
           L('C ≈ 2,5 pF', 'C ≈ 2,5 пФ', 'C ≈ 2.5 pF'), lambda: close(1 / (4 * pi ** 2 * 1e16 * 1e-6), 2.533e-12, 1e-3)),
        EX(L("Sig'imi 1 μF kondensatorda 1·10⁻⁶ C zaryad bor. Konturdagi to'liq energiyani toping.", 'На конденсаторе 1 мкФ заряд 1·10⁻⁶ Кл. Найдите полную энергию контура.',
             'A 1 μF capacitor holds 1·10⁻⁶ C. Find the total energy of the circuit.'),
           ['W = q₀²/(2C) = 10⁻¹² / (2 · 10⁻⁶)', 'W = 5·10⁻⁷ [J]'],
           L('W = 0,5 μJ', 'W = 0,5 мкДж', 'W = 0.5 μJ'), lambda: close(1e-12 / 2e-6, 5e-7)),
    ],
    [
        Q(L("Tebranish konturida g'altak mexanik mayatnikdagi nimaga o'xshaydi?", 'Чему в механическом маятнике соответствует катушка контура?', 'What does the coil correspond to in a mechanical pendulum?'),
          [L('massaga', 'массе', 'the mass'), L('prujina bikrligiga', 'жёсткости пружины', 'the spring constant'), L('siljishga', 'смещению', 'the displacement'), L('ishqalanishga', 'трению', 'friction')], 0,
          L("L ↔ m: ikkalasi ham o'zgarishga qarshilik (inersiya) ko'rsatadi.", 'L ↔ m: оба противятся изменению (инерция).', 'L ↔ m: both resist change (inertia).')),
        Q(L("Tok eng katta bo'lganda kondensator zaryadi:", 'Когда ток наибольший, заряд конденсатора:', 'When the current is largest, the capacitor charge is:'),
          [L('nolga teng', 'равен нулю', 'zero'), L('eng katta', 'наибольший', 'largest'), L('yarmiga teng', 'равен половине', 'half'), L('manfiy', 'отрицательный', 'negative')], 0,
          L("Energiya to'liq magnit maydonda: Wₑ = 0.", 'Вся энергия в магнитном поле: Wₑ = 0.', 'All the energy is magnetic: Wₑ = 0.')),
        Q(L("Ketma-ket konturda rezonansda impedans:", 'Импеданс последовательного контура при резонансе:', 'At resonance the impedance of a series circuit is:'),
          [L('R ga teng (eng kichik)', 'равен R (наименьший)', 'equal to R (smallest)'), L('cheksiz', 'бесконечен', 'infinite'), L('nolga teng', 'равен нулю', 'zero'), L('ωL ga teng', 'равен ωL', 'equal to ωL')], 0,
          L("ΩL − 1/(ΩC) = 0 ⇒ Z = R.", 'ΩL − 1/(ΩC) = 0 ⇒ Z = R.', 'ΩL − 1/(ΩC) = 0 gives Z = R.')),
        Q(L("Tarmoqdagi 220 V nima?", 'Что такое 220 В в сети?', 'What is the 220 V of the mains?'),
          [L("ta'sir etuvchi qiymat", 'действующее значение', 'the rms value'), L('amplituda', 'амплитуда', 'the amplitude'), L("o'rtacha qiymat", 'среднее значение', 'the mean value'), L('oniy qiymat', 'мгновенное значение', 'an instantaneous value')], 0,
          L("Amplituda 220·√2 ≈ 311 V.", 'Амплитуда 220·√2 ≈ 311 В.', 'The amplitude is 220·√2 ≈ 311 V.')),
        Q(L("Konturdagi so'nishga nima sabab bo'ladi?", 'Что вызывает затухание в контуре?', 'What causes damping in the circuit?'),
          [L('qarshilik R', 'сопротивление R', 'the resistance R'), L('sig\'im C', 'ёмкость C', 'the capacitance C'), L('induktivlik L', 'индуктивность L', 'the inductance L'), L('chastota', 'частота', 'the frequency')], 0,
          L("R da Joul issiqligi ajraladi: β = R/(2L).", 'На R выделяется джоулево тепло: β = R/(2L).', 'R dissipates Joule heat: β = R/(2L).')),
    ]))

# ------------------------------------------------------------------------------------------------- M3
TOPICS.append(T(
    'wave', '🌊',
    L("To'lqin hodisalari", 'Волновые явления', 'Wave phenomena'),
    L("Tovush, dengiz to'lqinlari, zilzila to'lqinlari, gitara toridagi tebranish — energiya modda ko'chmasdan, tebranish sifatida tarqaladi. To'lqinlarni tushunish "
      "akustika, seysmologiya, ultratovush diagnostikasi va aloqaning asosidir. Mavzuda ko'ndalang va bo'ylama to'lqinlar, to'lqin tenglamasi va uni tavsiflovchi "
      "kattaliklar, to'lqin energiyasi va Umov vektori, superpozitsiya, kogerentlik va interferensiya, turg'un to'lqinlar va Gyuygens prinsipi o'rganiladi.",
      'Звук, морские волны, сейсмические волны, колебания гитарной струны — энергия распространяется как колебание, без переноса вещества. Понимание волн — основа '
      'акустики, сейсмологии, ультразвуковой диагностики и связи. В теме: поперечные и продольные волны, уравнение волны и характеризующие её величины, энергия волны и '
      'вектор Умова, суперпозиция, когерентность и интерференция, стоячие волны и принцип Гюйгенса.',
      'Sound, sea waves, earthquake waves, a vibrating guitar string: energy travels as an oscillation while the matter stays put. Waves underlie acoustics, seismology, '
      'ultrasound imaging and communication. This topic covers transverse and longitudinal waves, the wave equation and the quantities that describe a wave, its energy and '
      'the Umov vector, superposition, coherence and interference, standing waves and Huygens’ principle.'),
    [
        (L("Ko'ndalang va bo'ylama to'lqinlar", 'Поперечные и продольные волны', 'Transverse and longitudinal waves'),
         L("To'lqin — tebranishning muhitda tarqalishi. Ko'ndalang to'lqinda zarralar tarqalish yo'nalishiga tik tebranadi (tor, suv yuzasi); u faqat siljishga qarshilik "
           "ko'rsatadigan qattiq muhitda tarqaladi. Bo'ylama to'lqinda zarralar tarqalish bo'ylab tebranadi — siqilish va siyraklanishlar (tovush); u har qanday muhitda tarqaladi. "
           "Zilzilada avval bo'ylama P-to'lqin, keyin sekinroq ko'ndalang S-to'lqin keladi.",
           'Волна — распространение колебаний в среде. В поперечной волне частицы колеблются перпендикулярно направлению распространения (струна, поверхность воды); она '
           'распространяется только в среде, сопротивляющейся сдвигу. В продольной волне частицы колеблются вдоль направления — сжатия и разрежения (звук); она идёт в любой среде. '
           'При землетрясении сначала приходит продольная P-волна, затем более медленная поперечная S-волна.',
           'A wave is an oscillation travelling through a medium. In a transverse wave the particles move across the direction of travel (a string, the surface of water); it needs a '
           'medium that resists shear. In a longitudinal wave they move along it, in compressions and rarefactions (sound), and it travels in any medium. '
           'In an earthquake the longitudinal P-wave arrives first, then the slower transverse S-wave.')),
        (L("To'lqin tenglamasi va kattaliklari", 'Уравнение волны и её величины', 'The wave equation and its quantities'),
         L("Yuguruvchi to'lqin: y = A·sin(ωt − kx), k = 2π/λ — to'lqin soni. To'lqin uzunligi λ — bir davrda to'lqin bosib o'tgan masofa; tezlik v = λ/T = λν. "
           "Differensial tenglama: ∂²y/∂t² = v²·∂²y/∂x². Torda v = √(F/μ) (F — taranglik, μ — uzunlik birligi massasi), havoda tovush tezligi 20 °C da ≈ 343 m/s.",
           'Бегущая волна: y = A·sin(ωt − kx), k = 2π/λ — волновое число. Длина волны λ — путь волны за один период; скорость v = λ/T = λν. '
           'Дифференциальное уравнение: ∂²y/∂t² = v²·∂²y/∂x². В струне v = √(F/μ) (F — натяжение, μ — масса единицы длины), скорость звука в воздухе при 20 °C ≈ 343 м/с.',
           'A travelling wave is y = A·sin(ωt − kx), with the wave number k = 2π/λ. The wavelength λ is the distance covered in one period, and the speed is v = λ/T = λν. '
           'The differential equation is ∂²y/∂t² = v²·∂²y/∂x². On a string v = √(F/μ) (F the tension, μ the mass per length); sound in air at 20 °C goes ≈ 343 m/s.')),
        (L("To'lqin energiyasi", 'Энергия волны', 'The energy of a wave'),
         L("To'lqin energiya tashiydi. Energiya zichligi w = ½·ρ·A²·ω², energiya oqimi zichligi — Umov vektori j = w·v (N. A. Umov, 1874): u energiya qayerga va qancha "
           "tez oqayotganini ko'rsatadi. Intensivlik I = ⟨j⟩ amplituda kvadratiga proporsional; nuqtaviy manbadan uzoqlashganda I ∝ 1/r².",
           'Волна переносит энергию. Плотность энергии w = ½·ρ·A²·ω², плотность потока энергии — вектор Умова j = w·v (Н. А. Умов, 1874): он показывает, куда и как быстро '
           'течёт энергия. Интенсивность I = ⟨j⟩ пропорциональна квадрату амплитуды; при удалении от точечного источника I ∝ 1/r².',
           'A wave carries energy. Its energy density is w = ½·ρ·A²·ω², and the energy flux density is the Umov vector j = w·v (N. A. Umov, 1874), which shows where the energy flows and how fast. '
           'The intensity I = ⟨j⟩ is proportional to the square of the amplitude; away from a point source I ∝ 1/r².')),
        (L("Superpozitsiya va interferensiya", 'Суперпозиция и интерференция', 'Superposition and interference'),
         L("Bir necha to'lqin uchrashsa, siljishlar qo'shiladi (superpozitsiya prinsipi), to'lqinlar bir-biridan o'tib ketadi. Kogerent to'lqinlar (chastotasi bir xil, faza "
           "farqi o'zgarmas) qo'shilsa, interferensiya bo'ladi: yo'l farqi Δ = mλ bo'lgan joylarda kuchayish (maksimum), Δ = (m + ½)λ da susayish (minimum). "
           "Chastotalari biroz farq qiluvchi to'lqinlar guruhining tezligi — guruh tezligi u = dω/dk.",
           'При встрече нескольких волн смещения складываются (принцип суперпозиции), волны проходят друг сквозь друга. При сложении когерентных волн (одна частота, постоянная '
           'разность фаз) — интерференция: там, где разность хода Δ = mλ, усиление (максимум), где Δ = (m + ½)λ — ослабление (минимум). '
           'Группа волн с близкими частотами движется с групповой скоростью u = dω/dk.',
           'When waves meet, their displacements add (the superposition principle) and they pass through each other. Coherent waves (the same frequency, a constant phase difference) '
           'interfere: where the path difference is Δ = mλ they reinforce (a maximum), where Δ = (m + ½)λ they cancel (a minimum). '
           'A group of waves with slightly different frequencies moves at the group velocity u = dω/dk.')),
        (L("Turg'un to'lqin va Gyuygens prinsipi", 'Стоячая волна и принцип Гюйгенса', 'Standing waves and Huygens’ principle'),
         L("Qarama-qarshi yo'nalishdagi ikki bir xil to'lqin qo'shilsa, turg'un to'lqin hosil bo'ladi: y = 2A·sin(kx)·cos(ωt). Tugunlarda zarralar qimirlamaydi, do'ngliklarda "
           "eng kuchli tebranadi; qo'shni tugunlar orasi λ/2. Ikki uchi mahkam tor uzunligi l = n·λ/2 bo'lganda tovush chiqaradi. Gyuygens prinsipi: to'lqin frontining har "
           "bir nuqtasi ikkilamchi to'lqinlar manbai; ularning o'ramasi — yangi front (X. Gyuygens, 1678).",
           'Две одинаковые встречные волны образуют стоячую волну: y = 2A·sin(kx)·cos(ωt). В узлах частицы неподвижны, в пучностях колеблются сильнее всего; расстояние '
           'между соседними узлами λ/2. Струна с закреплёнными концами звучит при l = n·λ/2. Принцип Гюйгенса: каждая точка фронта волны — источник вторичных волн; их '
           'огибающая — новый фронт (Х. Гюйгенс, 1678).',
           'Two equal waves running in opposite directions make a standing wave: y = 2A·sin(kx)·cos(ωt). At the nodes the particles stay still, at the antinodes they swing most; '
           'neighbouring nodes are λ/2 apart. A string fixed at both ends sounds when l = n·λ/2. Huygens’ principle: every point of a wavefront is a source of secondary wavelets, '
           'and their envelope is the new front (C. Huygens, 1678).')),
    ],
    PAGE('v = λ·ν',
         [('v', L('to\'lqin tezligi, m/s', 'скорость волны, м/с', 'wave speed, m/s')), ('λ', L('to\'lqin uzunligi, m', 'длина волны, м', 'wavelength, m')), ('ν', L('chastota, Hz', 'частота, Гц', 'frequency, Hz'))],
         L("Tovush havodan suvga o'tdi (tezligi 343 dan 1480 m/s gacha ortdi). Nima o'zgarmaydi?", 'Звук перешёл из воздуха в воду (скорость выросла с 343 до 1480 м/с). Что не меняется?',
           'Sound passes from air into water (its speed grows from 343 to 1480 m/s). What stays the same?'),
         [L('chastota', 'частота', 'the frequency'), L("to'lqin uzunligi", 'длина волны', 'the wavelength'), L('tezlik', 'скорость', 'the speed')], 0,
         L("Chastotani manba belgilaydi; λ = v/ν ortadi.", 'Частоту задаёт источник; λ = v/ν растёт.', 'The source sets the frequency; λ = v/ν grows.')),
    LAB('waves', [
        ST(L("Ko'ndalang to'lqin", 'Поперечная волна', 'A transverse wave'),
           L("Chap uchidagi plastina ipni yuqori-pastga tebratadi. To'lqin o'ngga yuguradi, lekin qizil sharcha faqat yuqori-pastga harakatlanadi: modda emas, tebranish ko'chadi.",
             'Пластина на левом конце качает нить вверх-вниз. Волна бежит вправо, а красный шарик движется только вверх-вниз: переносится колебание, а не вещество.',
             'The paddle at the left shakes the rope up and down. The wave runs to the right, but the red bead only moves up and down: the oscillation travels, not the matter.'),
           f='y = A·sin(ωt − kx)'),
        ST(L("Bo'ylama to'lqin", 'Продольная волна', 'A longitudinal wave'),
           L("Orqa qatordagi prujinali munchoqlar to'lqin bo'ylab oldinga-orqaga tebranadi: siqilish va siyraklanishlar yuguradi. Tovush havoda xuddi shunday tarqaladi.",
             'Бусины на пружинке в заднем ряду колеблются вдоль волны: бегут сжатия и разрежения. Так распространяется звук в воздухе.',
             'The beads on the spring in the back row move back and forth along the wave: compressions and rarefactions run along. Sound travels through air like this.'),
           f='ξ = A·sin(ωt − kx)'),
        ST(L("To'lqin uzunligi va tezligi", 'Длина волны и скорость', 'Wavelength and speed'),
           L("To'q sariq kesma — λ, qo'shni ikki cho'qqi orasi. Yashil strelka cho'qqi bilan birga v tezlikda yuguradi; bir davrda to'lqin λ masofani o'tadi.",
             'Оранжевый отрезок — λ, расстояние между соседними гребнями. Зелёная стрелка бежит с гребнем со скоростью v; за период волна проходит λ.',
             'The orange bar is λ, the distance between two neighbouring crests. The green arrow rides a crest at speed v; in one period the wave covers λ.'),
           f='v = λ/T = λ·ν'),
        ST(L('Superpozitsiya', 'Суперпозиция', 'Superposition'),
           L("Ikki uchidan ikki impuls yuboriladi. Uchrashganda siljishlar qo'shiladi (balandlik ikki barobar), keyin impulslar hech narsa bo'lmagandek bir-biridan o'tib ketadi.",
             'С двух концов пущены два импульса. При встрече смещения складываются (высота удваивается), затем импульсы проходят друг сквозь друга как ни в чём не бывало.',
             'Two pulses are sent from the two ends. Where they meet the displacements add (twice the height), then they pass through each other unchanged.'),
           f='y = y₁ + y₂'),
        ST(L("Turg'un to'lqin", 'Стоячая волна', 'A standing wave'),
           L("Qarama-qarshi yuguruvchi ikki to'lqin turg'un to'lqin hosil qiladi. Qora halqalar — tugunlar, ular qimirlamaydi; orasidagi do'ngliklar eng kuchli tebranadi.",
             'Две встречные волны образуют стоячую волну. Чёрные кольца — узлы, они неподвижны; между ними пучности колеблются сильнее всего.',
             'Two waves running opposite ways make a standing wave. The black rings are the nodes, which never move; the antinodes between them swing most.'),
           f='y = 2A·sin(kx)·cos(ωt)'),
        ST(L("Ikki manba interferensiyasi", 'Интерференция двух источников', 'Interference of two sources'),
           L("Suv vannasida ikki tayoqcha bir xil chastotada tebranadi — kogerent manbalar. Doiraviy to'lqinlar qo'shilib, suv tinch turadigan chiziqlar (minimumlar) va kuchli tebranish chiziqlarini (maksimumlar) hosil qiladi.",
             'В ванне с водой две палочки колеблются с одной частотой — когерентные источники. Круговые волны складываются, образуя линии покоя воды (минимумы) и сильных колебаний (максимумы).',
             'In a ripple tank two dippers vibrate at the same frequency: coherent sources. The circular waves add up into lines of still water (minima) and strong motion (maxima).'),
           f='Δ = r₂ − r₁ = m·λ'),
    ]),
    [
        EX(L("Kamerton 440 Hz chastotada tovush chiqaradi, havoda tezlik 340 m/s. To'lqin uzunligini toping.", 'Камертон звучит на 440 Гц, скорость звука 340 м/с. Найдите длину волны.',
             'A tuning fork sounds at 440 Hz; the speed of sound is 340 m/s. Find the wavelength.'),
           ['λ = v/ν = 340/440', 'λ ≈ 0,773 [m]'],
           L('λ ≈ 0,77 m', 'λ ≈ 0,77 м', 'λ ≈ 0.77 m'), lambda: close(340 / 440, .7727, 1e-3)),
        EX(L("To'lqin y = 0,02·sin(100πt − 2πx) (SI). Chastota, to'lqin uzunligi va tezlikni toping.", 'Волна y = 0,02·sin(100πt − 2πx) (СИ). Найдите частоту, длину волны и скорость.',
             'A wave is y = 0.02·sin(100πt − 2πx) (SI). Find the frequency, the wavelength and the speed.'),
           ['ω = 100π ⇒ ν = 50 [Hz]', 'k = 2π ⇒ λ = 1 [m]', 'v = λν = 50 [m/s]'],
           L('ν = 50 Hz, λ = 1 m, v = 50 m/s', 'ν = 50 Гц, λ = 1 м, v = 50 м/с', 'ν = 50 Hz, λ = 1 m, v = 50 m/s'), lambda: close(100 * pi / (2 * pi), 50) and close(2 * pi / (2 * pi), 1)),
        EX(L("Ikki kogerent manbadan to'lqin uzunligi 2 sm bo'lgan to'lqinlar nuqtaga 5 sm yo'l farqi bilan keladi. U yerda maksimummi yoki minimum?",
             'Волны длиной 2 см от двух когерентных источников приходят в точку с разностью хода 5 см. Там максимум или минимум?',
             'Waves of 2 cm from two coherent sources reach a point with a path difference of 5 cm. Is it a maximum or a minimum?'),
           ['Δ/λ = 5/2 = 2,5 = 2 + ½'],
           L("Minimum: Δ = (m + ½)λ, m = 2", 'Минимум: Δ = (m + ½)λ, m = 2', 'A minimum: Δ = (m + ½)λ with m = 2'), lambda: close(5 / 2, 2.5)),
        EX(L("Uzunligi 0,65 m gitara tori asosiy tonda 196 Hz chiqaradi. Tordagi to'lqin tezligini toping.", 'Гитарная струна длиной 0,65 м звучит основным тоном 196 Гц. Найдите скорость волны в струне.',
             'A 0.65 m guitar string sounds its fundamental at 196 Hz. Find the speed of the wave on the string.'),
           ['l = λ/2 ⇒ λ = 1,3 [m]', 'v = λν = 1,3 · 196 ≈ 255 [m/s]'],
           L('v ≈ 255 m/s', 'v ≈ 255 м/с', 'v ≈ 255 m/s'), lambda: close(1.3 * 196, 254.8)),
    ],
    [
        Q(L("Qaysi to'lqin gazda tarqala oladi?", 'Какая волна может распространяться в газе?', 'Which wave can travel in a gas?'),
          [L("bo'ylama", 'продольная', 'longitudinal'), L("ko'ndalang", 'поперечная', 'transverse'), L('ikkalasi ham', 'обе', 'both'), L('hech biri', 'никакая', 'neither')], 0,
          L("Gaz siljishga qarshilik ko'rsatmaydi, faqat siqilishga.", 'Газ не сопротивляется сдвигу, только сжатию.', 'A gas resists compression but not shear.')),
        Q(L("Turg'un to'lqinda qo'shni tugunlar orasidagi masofa:", 'Расстояние между соседними узлами стоячей волны:', 'The distance between neighbouring nodes of a standing wave:'),
          [L('λ/2', 'λ/2', 'λ/2'), L('λ', 'λ', 'λ'), L('λ/4', 'λ/4', 'λ/4'), L('2λ', '2λ', '2λ')], 0,
          L("sin(kx) = 0 ⇒ x = nλ/2.", 'sin(kx) = 0 ⇒ x = nλ/2.', 'sin(kx) = 0 gives x = nλ/2.')),
        Q(L("Interferensiya maksimumi sharti:", 'Условие интерференционного максимума:', 'The condition for an interference maximum:'),
          [L('Δ = mλ', 'Δ = mλ', 'Δ = mλ'), L('Δ = (m + ½)λ', 'Δ = (m + ½)λ', 'Δ = (m + ½)λ'), L('Δ = λ/4', 'Δ = λ/4', 'Δ = λ/4'), L('Δ = 0 faqat', 'только Δ = 0', 'only Δ = 0')], 0,
          L("To'lqinlar bir xil fazada keladi.", 'Волны приходят в одной фазе.', 'The waves arrive in phase.')),
        Q(L("Amplituda 2 marta ortsa, to'lqin intensivligi:", 'Если амплитуда вырастет вдвое, интенсивность волны:', 'If the amplitude doubles, the intensity:'),
          [L('4 marta ortadi', 'вырастет в 4 раза', 'grows four times'), L('2 marta ortadi', 'вырастет вдвое', 'doubles'), L("o'zgarmaydi", 'не изменится', 'stays the same'), L('kamayadi', 'уменьшится', 'falls')], 0,
          L("I ∝ A².", 'I ∝ A².', 'I ∝ A².')),
        Q(L("Gyuygens prinsipiga ko'ra to'lqin frontining har bir nuqtasi:", 'По принципу Гюйгенса каждая точка фронта волны:', "By Huygens' principle every point of a wavefront:"),
          [L("ikkilamchi to'lqinlar manbai", 'источник вторичных волн', 'is a source of secondary wavelets'), L('tugun', 'узел', 'is a node'), L('qo\'zg\'almas', 'неподвижна', 'stays still'), L("energiyani yutadi", 'поглощает энергию', 'absorbs energy')], 0,
          L("Ularning o'ramasi yangi frontni beradi.", 'Их огибающая даёт новый фронт.', 'Their envelope gives the new front.')),
    ]))

# ------------------------------------------------------------------------------------------------- M4
TOPICS.append(T(
    'emw', '📡',
    L("Elektromagnit to'lqinlar", 'Электромагнитные волны', 'Electromagnetic waves'),
    L("Radio, televideniye, Wi-Fi, mobil aloqa, mikroto'lqinli pech, rentgen apparati va ko'zimiz ko'radigan yorug'lik — barchasi elektromagnit to'lqinlar. Ular muhitsiz, "
      "vakuumda ham 300 000 km/s tezlikda tarqaladi. J. K. Maksvell 1864 yilda ularni nazariy bashorat qildi, G. Gers 1887–1888 yillarda tajribada hosil qildi, A. S. Popov va "
      "G. Markoni radioaloqani yaratdi. Mavzuda EM to'lqin tenglamasi, siljish toki, energiya va Umov–Poynting vektori, to'lqinlar shkalasi va yorug'likning tabiati o'rganiladi.",
      'Радио, телевидение, Wi-Fi, мобильная связь, микроволновая печь, рентгеновский аппарат и видимый свет — всё это электромагнитные волны. Они распространяются без среды, '
      'в вакууме, со скоростью 300 000 км/с. Дж. К. Максвелл предсказал их теоретически в 1864 году, Г. Герц получил на опыте в 1887–1888 годах, А. С. Попов и Г. Маркони '
      'создали радиосвязь. В теме: уравнение ЭМ волны, ток смещения, энергия и вектор Умова — Пойнтинга, шкала электромагнитных волн и природа света.',
      'Radio, television, Wi-Fi, mobile networks, a microwave oven, an X-ray machine and the light we see are all electromagnetic waves. They need no medium and travel through '
      'vacuum at 300 000 km/s. J. C. Maxwell predicted them in 1864, H. Hertz produced them in experiments in 1887–1888, and A. S. Popov and G. Marconi built radio. '
      'This topic covers the wave equation, the displacement current, energy and the Umov–Poynting vector, the electromagnetic spectrum and the nature of light.'),
    [
        (L("Siljish toki", 'Ток смещения', 'The displacement current'),
         L("Maksvell: o'zgaruvchan elektr maydon ham, tok kabi, magnit maydon hosil qiladi. Kondensator qoplamalari orasida o'tkazgich yo'q, lekin E o'zgarganda magnit maydon "
           "paydo bo'ladi — buni siljish toki deyiladi, uning zichligi j = ε₀·∂E/∂t. Shunday qilib o'zgaruvchan E maydon B ni, o'zgaruvchan B esa (Faradey) E ni hosil qiladi: "
           "maydonlar bir-birini qo'llab, fazoda tarqaladi.",
           'Максвелл: переменное электрическое поле, как и ток, создаёт магнитное поле. Между обкладками конденсатора проводника нет, но при изменении E возникает магнитное поле — '
           'это называют током смещения, его плотность j = ε₀·∂E/∂t. Так переменное E порождает B, а переменное B (Фарадей) порождает E: поля поддерживают друг друга и '
           'распространяются в пространстве.',
           'Maxwell: a changing electric field, like a current, makes a magnetic field. There is no conductor between the plates of a capacitor, yet a changing E gives a magnetic field; '
           'this is the displacement current, of density j = ε₀·∂E/∂t. So a changing E makes B and a changing B (Faraday) makes E: the fields sustain each other and travel through space.')),
        (L("EM to'lqin tenglamasi", 'Уравнение ЭМ волны', 'The wave equation'),
         L("Maksvell tenglamalaridan ∂²E/∂t² = c²·∂²E/∂x², c = 1/√(ε₀μ₀) ≈ 3·10⁸ m/s. E va B bir xil fazada tebranadi, bir-biriga va tarqalish yo'nalishiga tik — EM to'lqin "
           "ko'ndalang. Vakuumda E = c·B. Muhitda tezlik v = c/n, n = √(εμ) — sindirish ko'rsatkichi.",
           'Из уравнений Максвелла ∂²E/∂t² = c²·∂²E/∂x², c = 1/√(ε₀μ₀) ≈ 3·10⁸ м/с. E и B колеблются в одной фазе, перпендикулярно друг другу и направлению распространения — '
           'ЭМ волна поперечна. В вакууме E = c·B. В среде скорость v = c/n, n = √(εμ) — показатель преломления.',
           'Maxwell’s equations give ∂²E/∂t² = c²·∂²E/∂x² with c = 1/√(ε₀μ₀) ≈ 3·10⁸ m/s. E and B oscillate in phase, at right angles to each other and to the direction of travel: '
           'the wave is transverse. In vacuum E = c·B. In a medium the speed is v = c/n, where n = √(εμ) is the refractive index.')),
        (L("Energiya va Umov–Poynting vektori", 'Энергия и вектор Умова — Пойнтинга', 'Energy and the Umov–Poynting vector'),
         L("EM maydon energiya zichligi w = ε₀E²/2 + B²/(2μ₀); to'lqinda ikki qism teng. Energiya oqimi zichligi — Umov–Poynting vektori S = E × H (J. G. Poynting, 1884), "
           "u tarqalish yo'nalishida. Quyosh nuri Yer orbitasida ≈ 1361 W/m² olib keladi (quyosh doimiysi). EM to'lqin impuls ham tashiydi — yorug'lik bosimi (P. N. Lebedev, 1899).",
           'Плотность энергии ЭМ поля w = ε₀E²/2 + B²/(2μ₀); в волне обе части равны. Плотность потока энергии — вектор Умова — Пойнтинга S = E × H (Дж. Г. Пойнтинг, 1884), '
           'он направлен вдоль распространения. Солнечный свет у орбиты Земли приносит ≈ 1361 Вт/м² (солнечная постоянная). ЭМ волна переносит и импульс — давление света (П. Н. Лебедев, 1899).',
           'The energy density of the field is w = ε₀E²/2 + B²/(2μ₀), and in a wave the two parts are equal. The energy flux density is the Umov–Poynting vector S = E × H (J. H. Poynting, 1884), '
           'pointing along the direction of travel. Sunlight brings ≈ 1361 W/m² at Earth’s orbit (the solar constant). The wave also carries momentum: light pressure (P. N. Lebedev, 1899).')),
        (L("Nurlanish va EM to'lqinlar shkalasi", 'Излучение и шкала ЭМ волн', 'Radiation and the spectrum'),
         L("EM to'lqinni tezlanish bilan harakatlanuvchi zaryad nurlaydi; antennadagi tebranuvchi elektronlar — dipol. Shkala (λ kamayishi bo'yicha): radioto'lqinlar (km–mm), "
           "mikroto'lqinlar, infraqizil, ko'rinadigan yorug'lik (0,38–0,76 μm), ultrabinafsha, rentgen, gamma-nurlar (< 10⁻¹¹ m). Hammasining tabiati bir, farqi — λ va energiya.",
           'ЭМ волну излучает заряд, движущийся с ускорением; колеблющиеся электроны антенны — диполь. Шкала (по убыванию λ): радиоволны (км–мм), микроволны, инфракрасное, '
           'видимый свет (0,38–0,76 мкм), ультрафиолет, рентген, гамма-лучи (< 10⁻¹¹ м). Природа у всех одна, различаются λ и энергия.',
           'An EM wave is radiated by an accelerating charge; the oscillating electrons of an antenna form a dipole. The spectrum, by falling λ: radio (km to mm), microwaves, infrared, '
           'visible light (0.38–0.76 μm), ultraviolet, X-rays, gamma rays (< 10⁻¹¹ m). All have the same nature; they differ in λ and energy.')),
        (L("Yorug'likning tabiati", 'Природа света', 'The nature of light'),
         L("Yorug'lik — EM to'lqin; ko'z faqat 380–760 nm oralig'ini ko'radi. Oddiy manbalar (lampa, Quyosh) ko'plab atomlardan tasodifiy fazali to'lqin poyezdlari chiqaradi — "
           "ular kogerent emas va oq rangli (polixromatik). Lazer nuri monoxromatik (bir to'lqin uzunlikli) va yuqori kogerentlikka ega; kogerentlik uzunligi lazerda metrlargacha yetadi.",
           'Свет — ЭМ волна; глаз видит только диапазон 380–760 нм. Обычные источники (лампа, Солнце) испускают цуги волн от множества атомов со случайными фазами — '
           'они некогерентны и белые (полихроматичны). Лазерный свет монохроматичен (одна длина волны) и высококогерентен; длина когерентности у лазера достигает метров.',
           'Light is an EM wave; the eye sees only 380–760 nm. Ordinary sources (a lamp, the Sun) send wave trains from countless atoms with random phases: '
           'they are incoherent and white (polychromatic). Laser light is monochromatic (one wavelength) and highly coherent; its coherence length reaches metres.')),
    ],
    PAGE('c = 1/√(ε₀μ₀)',
         [('c', L('yorug\'lik tezligi, m/s', 'скорость света, м/с', 'speed of light, m/s')), ('ε₀', L('elektr doimiy', 'электрическая постоянная', 'electric constant')), ('μ₀', L('magnit doimiy', 'магнитная постоянная', 'magnetic constant'))],
         L("Radio va rentgen nurlari vakuumda qaysi biri tezroq tarqaladi?", 'Что быстрее распространяется в вакууме: радиоволны или рентген?', 'Which travels faster in vacuum: radio waves or X-rays?'),
         [L('bir xil tezlikda', 'с одинаковой скоростью', 'the same speed'), L('rentgen', 'рентген', 'X-rays'), L('radio', 'радио', 'radio')], 0,
         L("Vakuumda barcha EM to'lqinlar c tezlikda tarqaladi.", 'В вакууме все ЭМ волны идут со скоростью c.', 'In vacuum every EM wave travels at c.')),
    LAB('antenna', [
        ST(L('Tebranuvchi dipol', 'Колеблющийся диполь', 'An oscillating dipole'),
           L("Generator antenna bo'ylab zaryadlarni yuqori-pastga haydaydi (qizil +, ko'k −). Tezlanuvchi zaryadlar elektr maydon to'lqinini chiqaradi, u antennadan uzoqlashadi.",
             'Генератор гоняет заряды вдоль антенны вверх-вниз (красный +, синий −). Ускоренные заряды излучают волну электрического поля, она уходит от антенны.',
             'The generator drives the charges up and down the antenna (red +, blue −). Accelerating charges radiate a wave of electric field that moves away from the antenna.'),
           f='E ∝ a·sin(ωt − kx)'),
        ST(L("EM to'lqin", 'ЭМ волна', 'The EM wave'),
           L("To'lqinda E (qizil) va B (ko'k) bir xil fazada, bir-biriga va tarqalish yo'nalishiga tik tebranadi. Butun manzara c tezlikda o'ngga yuguradi.",
             'В волне E (красный) и B (синий) колеблются в одной фазе, перпендикулярно друг другу и направлению распространения. Вся картина бежит вправо со скоростью c.',
             'In the wave E (red) and B (blue) oscillate in phase, at right angles to each other and to the direction of travel. The whole pattern runs right at speed c.'),
           f='c = 1/√(ε₀μ₀)'),
        ST(L('Siljish toki', 'Ток смещения', 'The displacement current'),
           L("O'zgaruvchan tok kondensatorni qayta zaryadlaydi. Qoplamalar orasida o'tkazgich yo'q, ammo E o'zgaradi va uning atrofida B halqasi paydo bo'ladi — xuddi sim atrofidagidek.",
             'Переменный ток перезаряжает конденсатор. Между обкладками проводника нет, но E меняется, и вокруг появляется кольцо B — как вокруг провода.',
             'An alternating current recharges the capacitor. There is no wire between the plates, yet E changes and a ring of B appears around it, just as around a wire.'),
           f='j = ε₀·∂E/∂t'),
        ST(L('Energiya oqimi', 'Поток энергии', 'The energy flow'),
           L("Yashil strelkalar — Umov–Poynting vektori S = E × H: energiya to'lqin bilan tarqalish yo'nalishida oqadi, uning kattaligi E² ga proporsional.",
             'Зелёные стрелки — вектор Умова — Пойнтинга S = E × H: энергия течёт с волной в направлении распространения, её величина пропорциональна E².',
             'The green arrows are the Umov–Poynting vector S = E × H: energy flows with the wave along its direction of travel, in proportion to E².'),
           f='S = E × H'),
        ST(L("To'lqinlar shkalasi", 'Шкала волн', 'The spectrum'),
           L("Kursor shkala bo'ylab radiodan gamma-nurgacha yuradi, to'lqin uzunligi qisqaradi. Ko'rinadigan qismda E strelkalari yorug'lik rangini oladi.",
             'Курсор идёт по шкале от радио до гамма-лучей, длина волны укорачивается. В видимой части стрелки E принимают цвет света.',
             'The cursor moves along the spectrum from radio to gamma rays and the wavelength shrinks. In the visible part the E arrows take on the colour of the light.'),
           f='λ = c/ν'),
    ]),
    [
        EX(L("FM radiostansiya 100 MHz chastotada ishlaydi. To'lqin uzunligini toping.", 'FM-станция работает на 100 МГц. Найдите длину волны.', 'An FM station broadcasts at 100 MHz. Find the wavelength.'),
           ['λ = c/ν = 3·10⁸ / 10⁸', 'λ = 3 [m]'],
           L('λ = 3 m', 'λ = 3 м', 'λ = 3 m'), lambda: close(3e8 / 1e8, 3)),
        EX(L("ε₀ = 8,85·10⁻¹² F/m va μ₀ = 4π·10⁻⁷ H/m dan yorug'lik tezligini hisoblang.", 'Вычислите скорость света по ε₀ = 8,85·10⁻¹² Ф/м и μ₀ = 4π·10⁻⁷ Гн/м.',
             'Compute the speed of light from ε₀ = 8.85·10⁻¹² F/m and μ₀ = 4π·10⁻⁷ H/m.'),
           ['c = 1/√(ε₀μ₀) = 1/√(8,85·10⁻¹² · 1,257·10⁻⁶)', 'c ≈ 3,00·10⁸ [m/s]'],
           L('c ≈ 3·10⁸ m/s', 'c ≈ 3·10⁸ м/с', 'c ≈ 3·10⁸ m/s'), lambda: close(1 / sqrt(eps0 * mu0), 2.998e8, 1e-3)),
        EX(L("Quyoshdan Yergacha 1,496·10¹¹ m. Yorug'lik bu masofani qancha vaqtda o'tadi?", 'От Солнца до Земли 1,496·10¹¹ м. За какое время свет проходит это расстояние?',
             'The Sun is 1.496·10¹¹ m from Earth. How long does light take to cross it?'),
           ['t = s/c = 1,496·10¹¹ / 3·10⁸', 't ≈ 499 [s] ≈ 8,3 [min]'],
           L('t ≈ 8,3 min', 't ≈ 8,3 мин', 't ≈ 8.3 min'), lambda: close(1.496e11 / 3e8, 498.7, 1e-3)),
        EX(L("Mikroto'lqinli pech 2,45 GHz chastotada ishlaydi. To'lqin uzunligini toping.", 'Микроволновая печь работает на 2,45 ГГц. Найдите длину волны.', 'A microwave oven runs at 2.45 GHz. Find the wavelength.'),
           ['λ = c/ν = 3·10⁸ / 2,45·10⁹', 'λ ≈ 0,122 [m]'],
           L('λ ≈ 12 sm', 'λ ≈ 12 см', 'λ ≈ 12 cm'), lambda: close(3e8 / 2.45e9, .1224, 1e-3)),
    ],
    [
        Q(L("EM to'lqinda E va B vektorlari:", 'В ЭМ волне векторы E и B:', 'In an EM wave the vectors E and B are:'),
          [L("o'zaro tik va bir fazada", 'взаимно перпендикулярны и в одной фазе', 'perpendicular and in phase'), L('parallel', 'параллельны', 'parallel'), L('qarama-qarshi fazada', 'в противофазе', 'in antiphase'), L("tarqalish bo'ylab", 'вдоль распространения', 'along the direction of travel')], 0,
          L("EM to'lqin ko'ndalang, E ⊥ B ⊥ c.", 'ЭМ волна поперечна, E ⊥ B ⊥ c.', 'The wave is transverse: E ⊥ B ⊥ c.')),
        Q(L("Siljish tokini kim kiritgan?", 'Кто ввёл ток смещения?', 'Who introduced the displacement current?'),
          [L('Maksvell', 'Максвелл', 'Maxwell'), L('Gers', 'Герц', 'Hertz'), L('Faradey', 'Фарадей', 'Faraday'), L('Popov', 'Попов', 'Popov')], 0,
          L("J. K. Maksvell, 1860-yillar.", 'Дж. К. Максвелл, 1860-е годы.', 'J. C. Maxwell, in the 1860s.')),
        Q(L("Qaysi nurlanish to'lqin uzunligi eng qisqa?", 'У какого излучения длина волны наименьшая?', 'Which radiation has the shortest wavelength?'),
          [L('gamma', 'гамма', 'gamma'), L('radio', 'радио', 'radio'), L('infraqizil', 'инфракрасное', 'infrared'), L("ko'rinadigan", 'видимое', 'visible')], 0,
          L("Gamma-nurlar λ < 10⁻¹¹ m.", 'У гамма-лучей λ < 10⁻¹¹ м.', 'Gamma rays have λ < 10⁻¹¹ m.')),
        Q(L("EM to'lqinni nima nurlaydi?", 'Что излучает ЭМ волну?', 'What radiates an EM wave?'),
          [L("tezlanish bilan harakatlanuvchi zaryad", 'заряд, движущийся с ускорением', 'an accelerating charge'), L('tinch zaryad', 'покоящийся заряд', 'a charge at rest'), L("o'zgarmas tok", 'постоянный ток', 'a steady current'), L('neytron', 'нейтрон', 'a neutron')], 0,
          L("Tinch zaryad yoki o'zgarmas tok to'lqin chiqarmaydi.", 'Покоящийся заряд или постоянный ток волн не излучают.', 'A charge at rest or a steady current radiates nothing.')),
        Q(L("Umov–Poynting vektori nimani ko'rsatadi?", 'Что показывает вектор Умова — Пойнтинга?', 'What does the Umov–Poynting vector show?'),
          [L('energiya oqimini', 'поток энергии', 'the energy flow'), L('zaryadni', 'заряд', 'the charge'), L('chastotani', 'частоту', 'the frequency'), L('qarshilikni', 'сопротивление', 'the resistance')], 0,
          L("S = E × H, W/m².", 'S = E × H, Вт/м².', 'S = E × H, in W/m².')),
    ]))

# ------------------------------------------------------------------------------------------------- M5
TOPICS.append(T(
    'interf', '🌈',
    L("Yorug'lik interferensiyasi", 'Интерференция света', 'Interference of light'),
    L("Sovun pufagi va asfaltdagi moy dog'idagi kamalak ranglar, ko'zoynak linzalarining ko'kish yaltirashi (nur qaytarmaydigan qoplama), lazer bilan o'lchash, LIGO gravitatsion "
      "to'lqin detektori — barchasi interferensiya. Ikki kogerent yorug'lik to'lqini qo'shilganda yorug' va qorong'i yo'llar hosil bo'ladi. T. Yung 1801 yilda ikki tirqishli tajriba "
      "bilan yorug'likning to'lqin tabiatini isbotladi. Mavzuda interferensiya sharti, kuzatish usullari, teng og'ishli va teng qalinlikli yo'llar o'rganiladi.",
      'Радужные цвета мыльного пузыря и масляного пятна на асфальте, голубоватый отблеск очков (просветляющее покрытие), лазерные измерения, детектор гравитационных волн '
      'LIGO — всё это интерференция. При сложении двух когерентных световых волн возникают светлые и тёмные полосы. Т. Юнг в 1801 году опытом с двумя щелями доказал '
      'волновую природу света. В теме: условие интерференции, способы наблюдения, полосы равного наклона и равной толщины.',
      'The rainbow colours of a soap bubble or an oil patch on asphalt, the bluish glint of coated glasses, laser measurement, the LIGO gravitational-wave detector: all are '
      'interference. Two coherent light waves add up into bright and dark fringes. In 1801 T. Young proved with his two-slit experiment that light is a wave. This topic covers '
      'the condition for interference, ways to observe it, and fringes of equal inclination and of equal thickness.'),
    [
        (L("Interferensiya sharti", 'Условие интерференции', 'The condition for interference'),
         L("Kogerent to'lqinlar qo'shilganda intensivlik I = I₁ + I₂ + 2√(I₁I₂)·cosδ. Optik yo'l farqi Δ = n₂l₂ − n₁l₁ va faza farqi δ = 2πΔ/λ. Maksimum: Δ = mλ; minimum: "
           "Δ = (m + ½)λ. Ikki mustaqil lampa kogerent emas — interferensiya uchun bitta manba nurini ikkiga bo'lish kerak.",
           'При сложении когерентных волн интенсивность I = I₁ + I₂ + 2√(I₁I₂)·cosδ. Оптическая разность хода Δ = n₂l₂ − n₁l₁, разность фаз δ = 2πΔ/λ. Максимум: Δ = mλ; минимум: '
           'Δ = (m + ½)λ. Две независимые лампы некогерентны — для интерференции свет одного источника нужно разделить на два.',
           'Adding coherent waves gives the intensity I = I₁ + I₂ + 2√(I₁I₂)·cosδ. The optical path difference is Δ = n₂l₂ − n₁l₁ and the phase difference δ = 2πΔ/λ. A maximum: Δ = mλ; a minimum: '
           'Δ = (m + ½)λ. Two separate lamps are not coherent: for interference the light of one source must be split in two.')),
        (L("Yung tajribasi", 'Опыт Юнга', "Young's experiment"),
         L("Bir manba nuri ikki tor tirqishdan o'tadi; ular ikki kogerent manba bo'ladi. Ekranda yo'llar: maksimumlar holati x = m·L·λ/d, qo'shni yo'llar orasi Δx = L·λ/d "
           "(d — tirqishlar orasi, L — ekrangacha masofa). Yo'llar orasini o'lchab, λ ni topish mumkin: qizil nurda yo'llar kengroq, ko'k nurda zichroq.",
           'Свет одного источника проходит через две узкие щели; они становятся двумя когерентными источниками. На экране полосы: максимумы при x = m·L·λ/d, расстояние между '
           'соседними полосами Δx = L·λ/d (d — расстояние между щелями, L — до экрана). Измерив ширину полос, находят λ: в красном свете полосы шире, в синем — уже.',
           'The light of one source passes two narrow slits, which become two coherent sources. Fringes appear on the screen: maxima at x = m·L·λ/d and a spacing Δx = L·λ/d '
           '(d the slit separation, L the distance to the screen). Measuring the spacing gives λ: red light makes wider fringes, blue light narrower ones.')),
        (L("Boshqa kuzatish usullari", 'Другие способы наблюдения', 'Other ways to observe it'),
         L("Frenel ko'zgulari va biprizmasi, Llloyd ko'zgusi nurni ikkiga bo'ladi. Maykelson interferometri yo'l farqini to'lqin uzunligining ulushigacha o'lchaydi "
           "(1887 yilda efir yo'qligini ko'rsatdi; LIGO uning 4 km yelkali turi, 2015 yilda gravitatsion to'lqinni qayd etdi).",
           'Свет делят на два зеркала и бипризма Френеля, зеркало Ллойда. Интерферометр Майкельсона измеряет разность хода до долей длины волны '
           '(в 1887 году показал отсутствие эфира; LIGO — его вариант с плечами 4 км, в 2015 году зарегистрировал гравитационную волну).',
           'Fresnel’s mirrors and biprism and Lloyd’s mirror split the light in two. The Michelson interferometer measures path differences to a fraction of a wavelength '
           '(in 1887 it showed there is no ether; LIGO is a version with 4 km arms and recorded a gravitational wave in 2015).')),
        (L("Yupqa pardalarda interferensiya", 'Интерференция в тонких плёнках', 'Interference in thin films'),
         L("Qalinligi d bo'lgan parda sirtlaridan qaytgan ikki nur yo'l farqi Δ = 2d·√(n² − sin²i) + λ/2 (yuqori sirtda qaytishda yarim to'lqin yo'qoladi). Har bir to'lqin uzunligi "
           "o'z qalinligida kuchayadi — sovun pardasi rang-barang. Teng qalinlikli yo'llar: qalinlik bir xil joylar bir rangda (pona, sovun pardasi). Teng og'ishli yo'llar: "
           "bir xil burchak ostidagi nurlar (yassi parallel plastinka). Nur qaytarmaydigan qoplama: d = λ/(4n).",
           'Два луча, отражённые от поверхностей плёнки толщиной d, имеют разность хода Δ = 2d·√(n² − sin²i) + λ/2 (при отражении от верхней поверхности теряется полволны). '
           'Каждая длина волны усиливается при своей толщине — мыльная плёнка радужная. Полосы равной толщины: места одинаковой толщины одного цвета (клин, мыльная плёнка). '
           'Полосы равного наклона: лучи под одним углом (плоскопараллельная пластинка). Просветляющее покрытие: d = λ/(4n).',
           'Two rays reflected from the surfaces of a film of thickness d have the path difference Δ = 2d·√(n² − sin²i) + λ/2 (half a wave is lost at the top surface). '
           'Each wavelength is reinforced at its own thickness, so a soap film is rainbow-coloured. Fringes of equal thickness: places of equal thickness share a colour (a wedge, a soap film). '
           'Fringes of equal inclination: rays at the same angle (a flat parallel plate). An anti-reflection coating has d = λ/(4n).')),
        (L("Nyuton halqalari", 'Кольца Ньютона', "Newton's rings"),
         L("Yassi-qavariq linza shisha plastinkada yotadi; ular orasidagi havo qatlami markazdan uzoqlashgan sari qalinlashadi. Qaytgan nurda markaz qorong'i, atrofida konsentrik "
           "halqalar: qorong'i halqa radiusi r = √(m·R·λ), R — linza egrilik radiusi. Halqalar sanoati linzalar sifatini tekshiradi.",
           'Плосковыпуклая линза лежит на стеклянной пластинке; воздушный зазор между ними утолщается от центра. В отражённом свете центр тёмный, вокруг концентрические '
           'кольца: радиус тёмного кольца r = √(m·R·λ), R — радиус кривизны линзы. По кольцам на производстве проверяют качество линз.',
           'A plano-convex lens lies on a glass plate, and the air gap between them thickens away from the centre. In reflected light the centre is dark with concentric rings around it: '
           'the dark ring has radius r = √(m·R·λ), where R is the radius of curvature of the lens. Factories check lenses with these rings.')),
    ],
    PAGE('Δx = L·λ/d',
         [('Δx', L("yo'llar orasidagi masofa", 'ширина полосы', 'fringe spacing')), ('L', L('ekrangacha masofa', 'расстояние до экрана', 'distance to the screen')), ('d', L('tirqishlar orasidagi masofa', 'расстояние между щелями', 'slit separation')), ('λ', L("to'lqin uzunligi", 'длина волны', 'wavelength'))],
         L("Qizil lazer yashil lazerga almashtirildi. Yo'llar orasidagi masofa qanday o'zgaradi?", 'Красный лазер заменили зелёным. Как изменится ширина полос?', 'The red laser is replaced by a green one. How does the fringe spacing change?'),
         [L('kamayadi', 'уменьшится', 'it shrinks'), L('ortadi', 'увеличится', 'it grows'), L("o'zgarmaydi", 'не изменится', 'it stays the same')], 0,
         L("Δx ∝ λ, yashil nurning λ si qizilnikidan qisqa.", 'Δx ∝ λ, у зелёного света λ меньше, чем у красного.', 'Δx ∝ λ, and green light has a shorter λ than red.')),
    LAB('young', [
        ST(L('Ikki tirqish', 'Две щели', 'Two slits'),
           L("Lazer nuri ikki tor tirqishga tushadi. Har bir tirqishdan doiraviy to'lqinlar tarqaladi (yoylar); ular qo'shilib, ekranda yorug' va qorong'i yo'llar hosil qiladi.",
             'Луч лазера падает на две узкие щели. От каждой щели расходятся круговые волны (дуги); складываясь, они дают на экране светлые и тёмные полосы.',
             'The laser beam falls on two narrow slits. Circular waves spread from each (the arcs) and add up into bright and dark fringes on the screen.'),
           f='Δ = d·sinθ = m·λ'),
        ST(L("Yo'l farqi", 'Разность хода', 'The path difference'),
           L("P nuqta ekran bo'ylab yuradi. Tirqishlardan unga ikki nur keladi (to'q sariq r₁, yashil r₂). Farqi butun λ ga teng joyda — yorug', yarim λ qolganda — qorong'i.",
             'Точка P движется по экрану. К ней приходят два луча от щелей (оранжевый r₁, зелёный r₂). Где разность — целое число λ, светло, где остаётся половина λ — темно.',
             'Point P moves along the screen. Two rays reach it from the slits (orange r₁, green r₂). Where they differ by a whole number of λ it is bright; by half a λ, dark.'),
           f='Δ = r₂ − r₁'),
        ST(L("Rang va yo'llar kengligi", 'Цвет и ширина полос', 'Colour and fringe spacing'),
           L("Nur rangi qizildan yashil va ko'kka o'zgaradi. To'lqin uzunligi qisqarishi bilan yo'llar zichlashadi: Δx = Lλ/d.",
             'Цвет луча меняется с красного на зелёный и синий. С уменьшением длины волны полосы сгущаются: Δx = Lλ/d.',
             'The light changes from red to green to blue. As the wavelength shrinks the fringes crowd together: Δx = Lλ/d.'),
           f='Δx = L·λ/d'),
        ST(L('Sovun pardasi', 'Мыльная плёнка', 'A soap film'),
           L("Sim halqadagi sovun pardasi pastga qarab qalinlashadi. Har bir rang o'z qalinligida kuchayadi — rangli gorizontal yo'llar (teng qalinlikli yo'llar) oqib turadi.",
             'Мыльная плёнка в проволочном кольце утолщается книзу. Каждый цвет усиливается при своей толщине — текут цветные горизонтальные полосы (полосы равной толщины).',
             'The soap film in the wire loop thickens towards the bottom. Each colour is reinforced at its own thickness, giving drifting coloured bands (fringes of equal thickness).'),
           f='2d·n = (m + ½)·λ'),
        ST(L('Nyuton halqalari', 'Кольца Ньютона', "Newton's rings"),
           L("Qavariq linza shisha plastinkada yotibdi; orasidagi havo qatlami markazdan chetga qalinlashadi. Sariq nurda markaz qorong'i, atrofida halqalar, chetga qarab zichlashadi.",
             'Выпуклая линза лежит на стеклянной пластинке; воздушный слой между ними утолщается от центра. В жёлтом свете центр тёмный, вокруг кольца, к краю они сгущаются.',
             'A convex lens rests on a glass plate and the air layer between them thickens outwards. In yellow light the centre is dark and rings surround it, closer together towards the edge.'),
           f='r = √(m·R·λ)'),
    ]),
    [
        EX(L("Yung tajribasi: d = 0,5 mm, L = 2 m, λ = 600 nm. Yo'llar orasidagi masofani toping.", 'Опыт Юнга: d = 0,5 мм, L = 2 м, λ = 600 нм. Найдите ширину полосы.',
             "Young's experiment: d = 0.5 mm, L = 2 m, λ = 600 nm. Find the fringe spacing."),
           ['Δx = L·λ/d = 2 · 6·10⁻⁷ / 5·10⁻⁴', 'Δx = 2,4·10⁻³ [m]'],
           L('Δx = 2,4 mm', 'Δx = 2,4 мм', 'Δx = 2.4 mm'), lambda: close(2 * 6e-7 / 5e-4, 2.4e-3)),
        EX(L("Sovun pardasi (n = 1,33) 600 nm nurni qaytarishda kuchaytiradi. Eng kichik qalinlikni toping (tik tushish).", 'Мыльная плёнка (n = 1,33) усиливает в отражении свет 600 нм. Найдите наименьшую толщину (нормальное падение).',
             'A soap film (n = 1.33) reinforces reflected 600 nm light. Find the smallest thickness (normal incidence).'),
           ['2dn = (m + ½)λ,  m = 0', 'd = λ/(4n) = 600/(4 · 1,33) ≈ 113 [nm]'],
           L('d ≈ 113 nm', 'd ≈ 113 нм', 'd ≈ 113 nm'), lambda: close(600 / (4 * 1.33), 112.8, 1e-3)),
        EX(L("Nyuton halqalari: R = 1 m, λ = 589 nm. To'rtinchi qorong'i halqa radiusini toping.", 'Кольца Ньютона: R = 1 м, λ = 589 нм. Найдите радиус четвёртого тёмного кольца.',
             "Newton's rings: R = 1 m, λ = 589 nm. Find the radius of the fourth dark ring."),
           ['r = √(m·R·λ) = √(4 · 1 · 5,89·10⁻⁷)', 'r ≈ 1,53·10⁻³ [m]'],
           L('r ≈ 1,53 mm', 'r ≈ 1,53 мм', 'r ≈ 1.53 mm'), lambda: close(sqrt(4 * 5.89e-7), 1.535e-3, 1e-3)),
        EX(L("Ko'zoynak linzasiga (n = 1,38 qoplama) 550 nm nur qaytmasligi uchun qoplama qalinligi qancha bo'lishi kerak?", 'Какой толщины должно быть покрытие (n = 1,38), чтобы линза не отражала свет 550 нм?',
             'How thick must a coating (n = 1.38) be so that a lens does not reflect 550 nm light?'),
           ['d = λ/(4n) = 550/(4 · 1,38)', 'd ≈ 99,6 [nm]'],
           L('d ≈ 100 nm', 'd ≈ 100 нм', 'd ≈ 100 nm'), lambda: close(550 / (4 * 1.38), 99.64, 1e-3)),
    ],
    [
        Q(L("Interferensiya uchun to'lqinlar qanday bo'lishi kerak?", 'Какими должны быть волны для интерференции?', 'What must the waves be for interference?'),
          [L('kogerent', 'когерентными', 'coherent'), L('har xil chastotali', 'разной частоты', 'of different frequencies'), L('qutblanmagan', 'неполяризованными', 'unpolarized'), L('kuchli', 'сильными', 'strong')], 0,
          L("Chastota bir xil, faza farqi o'zgarmas.", 'Одна частота, постоянная разность фаз.', 'The same frequency, a constant phase difference.')),
        Q(L("Yung tajribasida tirqishlar orasini kamaytirsak, yo'llar:", 'Если в опыте Юнга уменьшить расстояние между щелями, полосы:', 'If the slit separation is reduced, the fringes:'),
          [L('kengayadi', 'расширятся', 'widen'), L('torayadi', 'сузятся', 'narrow'), L("o'zgarmaydi", 'не изменятся', 'stay the same'), L("yo'qoladi", 'исчезнут', 'vanish')], 0,
          L("Δx = Lλ/d ∝ 1/d.", 'Δx = Lλ/d ∝ 1/d.', 'Δx = Lλ/d ∝ 1/d.')),
        Q(L("Sovun pardasi nega rangli?", 'Почему мыльная плёнка цветная?', 'Why is a soap film coloured?'),
          [L("har xil qalinlikda har xil rang kuchayadi", 'при разной толщине усиливаются разные цвета', 'different thicknesses reinforce different colours'), L('sovunda bo\'yoq bor', 'в мыле краситель', 'soap contains dye'),
           L('dispersiya', 'дисперсия', 'dispersion'), L("yorug'lik yutiladi", 'свет поглощается', 'light is absorbed')], 0,
          L("Yupqa pardada interferensiya: 2dn = (m + ½)λ.", 'Интерференция в тонкой плёнке: 2dn = (m + ½)λ.', 'Thin-film interference: 2dn = (m + ½)λ.')),
        Q(L("Yorug'likning to'lqin tabiatini 1801 yilda kim isbotladi?", 'Кто в 1801 году доказал волновую природу света?', 'Who proved in 1801 that light is a wave?'),
          [L('T. Yung', 'Т. Юнг', 'T. Young'), L('I. Nyuton', 'И. Ньютон', 'I. Newton'), L('A. Eynshteyn', 'А. Эйнштейн', 'A. Einstein'), L('M. Plank', 'М. Планк', 'M. Planck')], 0,
          L("Ikki tirqishli tajriba.", 'Опыт с двумя щелями.', 'The two-slit experiment.')),
        Q(L("Nyuton halqalarida qorong'i halqa radiusi:", 'Радиус тёмного кольца Ньютона:', "The radius of a dark Newton's ring:"),
          [L('√(m·R·λ)', '√(m·R·λ)', '√(m·R·λ)'), L('m·R·λ', 'm·R·λ', 'm·R·λ'), L('R/λ', 'R/λ', 'R/λ'), L('λ/(2n)', 'λ/(2n)', 'λ/(2n)')], 0,
          L("Halqalar chetga qarab zichlashadi: r ∝ √m.", 'Кольца сгущаются к краю: r ∝ √m.', 'The rings crowd outwards: r ∝ √m.')),
    ]))

# ------------------------------------------------------------------------------------------------- M6
TOPICS.append(T(
    'diffr', '✨',
    L("Yorug'lik difraksiyasi", 'Дифракция света', 'Diffraction of light'),
    L("CD va DVD diskdagi kamalak, spektrometr, rentgen-struktura tahlili (DNK tuzilishi shu bilan aniqlangan), teleskop va mikroskopning ajratish chegarasi — barchasi "
      "difraksiya: to'lqinning to'siqni aylanib o'tishi. To'siq yoki tirqish o'lchami to'lqin uzunligiga yaqin bo'lsa, yorug'lik to'g'ri chiziqdan chetga chiqadi. "
      "Mavzuda Gyuygens–Frenel prinsipi, Frenel zonalari, bitta tirqish va difraksion panjaradagi difraksiya hamda rentgen nurlari difraksiyasi o'rganiladi.",
      'Радуга на CD и DVD, спектрометр, рентгеноструктурный анализ (так установили строение ДНК), предел разрешения телескопа и микроскопа — всё это дифракция: огибание '
      'волной препятствия. Если размер препятствия или щели близок к длине волны, свет отклоняется от прямолинейного пути. В теме: принцип Гюйгенса — Френеля, зоны Френеля, '
      'дифракция на одной щели и на дифракционной решётке, дифракция рентгеновских лучей.',
      'The rainbow on a CD or DVD, a spectrometer, X-ray crystallography (which revealed the structure of DNA), the resolving limit of telescopes and microscopes: all are '
      'diffraction, a wave bending round an obstacle. When an obstacle or slit is comparable to the wavelength, light leaves its straight path. This topic covers the '
      'Huygens–Fresnel principle, Fresnel zones, diffraction by one slit and by a grating, and X-ray diffraction.'),
    [
        (L("Gyuygens–Frenel prinsipi", 'Принцип Гюйгенса — Френеля', 'The Huygens–Fresnel principle'),
         L("Frenel (1818) Gyuygens prinsipini to'ldirdi: front nuqtalaridan chiqqan ikkilamchi to'lqinlar kogerent va kuzatish nuqtasida interferensiyalashadi. Difraksiya sezilarli bo'lishi "
           "uchun to'siq o'lchami a ≲ √(L·λ) bo'lishi kerak. Yorug'likda λ ~ 0,5 μm juda kichik, shuning uchun kundalik hayotda yorug'lik deyarli to'g'ri chiziqli tarqaladi, tovush esa burchakdan o'tadi.",
           'Френель (1818) дополнил принцип Гюйгенса: вторичные волны от точек фронта когерентны и интерферируют в точке наблюдения. Дифракция заметна, если размер препятствия '
           'a ≲ √(L·λ). У света λ ~ 0,5 мкм очень мала, поэтому в быту свет идёт почти прямолинейно, а звук огибает углы.',
           'Fresnel (1818) completed Huygens’ principle: the secondary wavelets from the front are coherent and interfere at the point of observation. Diffraction is noticeable when the obstacle '
           'is a ≲ √(L·λ). Light has a tiny λ ~ 0.5 μm, so in everyday life it travels almost in straight lines, while sound bends round corners.')),
        (L("Frenel zonalari", 'Зоны Френеля', 'Fresnel zones'),
         L("To'lqin frontini halqasimon zonalarga bo'lamiz: qo'shni zonalardan P nuqtaga yo'l farqi λ/2, ular bir-birini so'ndiradi. m-zona radiusi rₘ = √(m·b·λ) (yassi to'lqinda). "
           "Agar teshik toq sonli zonani ochsa, markazda yorug', juft sonda — qorong'i. Juft zonalarni yopuvchi zona plastinka linzaga o'xshab yorug'likni to'playdi.",
           'Делим фронт волны на кольцевые зоны: от соседних зон до точки P разность хода λ/2, они гасят друг друга. Радиус m-й зоны rₘ = √(m·b·λ) (для плоской волны). '
           'Если отверстие открывает нечётное число зон — в центре светло, чётное — темно. Зонная пластинка, закрывающая чётные зоны, собирает свет, как линза.',
           'Divide the wavefront into ring-shaped zones: neighbouring zones reach P half a wavelength apart and cancel. The m-th zone has radius rₘ = √(m·b·λ) (for a plane wave). '
           'A hole that opens an odd number of zones leaves the centre bright, an even number dark. A zone plate that blocks the even zones focuses light like a lens.')),
        (L("Bitta tirqishdagi difraksiya", 'Дифракция на одной щели', 'Diffraction by one slit'),
         L("Kengligi a tirqishdan o'tgan yassi to'lqin ekranda markaziy keng maksimum va susayib boruvchi yon maksimumlar beradi. Minimumlar sharti: a·sinθ = mλ (m = ±1, ±2, …). "
           "Intensivlik I = I₀·(sin u/u)², u = πa·sinθ/λ. Tirqish torayishi bilan markaziy maksimum kengayadi.",
           'Плоская волна, прошедшая щель шириной a, даёт на экране широкий центральный максимум и слабеющие боковые. Условие минимумов: a·sinθ = mλ (m = ±1, ±2, …). '
           'Интенсивность I = I₀·(sin u/u)², u = πa·sinθ/λ. Чем уже щель, тем шире центральный максимум.',
           'A plane wave through a slit of width a gives a broad central maximum and fading side maxima. The minima are at a·sinθ = mλ (m = ±1, ±2, …). '
           'The intensity is I = I₀·(sin u/u)² with u = πa·sinθ/λ. The narrower the slit, the wider the central maximum.')),
        (L("Difraksion panjara", 'Дифракционная решётка', 'The diffraction grating'),
         L("Panjara — davri d bo'lgan ko'plab parallel tirqishlar (1 mm da yuzlab–minglab chiziq). Bosh maksimumlar: d·sinθ = mλ; ular juda o'tkir va yorqin. Har xil λ turli burchakka "
           "og'adi — oq nur spektrga ajraladi, m-tartib spektri. Ajratish kuchi R = λ/Δλ = m·N (N — yoritilgan chiziqlar soni). Eng katta tartib m ≤ d/λ.",
           'Решётка — множество параллельных щелей с периодом d (сотни–тысячи штрихов на 1 мм). Главные максимумы: d·sinθ = mλ; они очень узкие и яркие. Разные λ отклоняются на '
           'разные углы — белый свет разлагается в спектр m-го порядка. Разрешающая способность R = λ/Δλ = m·N (N — число освещённых штрихов). Наибольший порядок m ≤ d/λ.',
           'A grating is many parallel slits with period d (hundreds to thousands of lines per mm). The principal maxima are at d·sinθ = mλ and are very sharp and bright. Each λ is bent through its own '
           'angle, so white light spreads into an m-th order spectrum. The resolving power is R = λ/Δλ = m·N (N the number of lit lines). The highest order is m ≤ d/λ.')),
        (L("Rentgen nurlari difraksiyasi", 'Дифракция рентгеновских лучей', 'X-ray diffraction'),
         L("Kristallda atomlar tekisliklari orasi d ~ 0,1–0,5 nm, rentgen nurlari λ ham shunday — kristall uch o'lchamli panjara bo'ladi (M. Laue, 1912). Vulf–Bregg sharti: 2d·sinθ = mλ, "
           "θ — nur va tekislik orasidagi sirpanish burchagi. Bu bilan kristall tuzilishi aniqlanadi; R. Franklin rentgenogrammalari asosida 1953 yilda DNK qo'sh spirali topilgan.",
           'Расстояние между атомными плоскостями в кристалле d ~ 0,1–0,5 нм, такова же λ рентгена — кристалл служит трёхмерной решёткой (М. Лауэ, 1912). Условие Вульфа — Брэгга: 2d·sinθ = mλ, '
           'θ — угол скольжения между лучом и плоскостью. Так определяют строение кристаллов; по рентгенограммам Р. Франклин в 1953 году была открыта двойная спираль ДНК.',
           'Atomic planes in a crystal are d ~ 0.1–0.5 nm apart, like the λ of X-rays, so a crystal acts as a 3-D grating (M. Laue, 1912). The Wulff–Bragg condition is 2d·sinθ = mλ, '
           'with θ the glancing angle between ray and plane. This reveals crystal structures; R. Franklin’s X-ray photographs led to the double helix of DNA in 1953.')),
    ],
    PAGE('d·sinθ = m·λ',
         [('d', L('panjara davri', 'период решётки', 'grating period')), ('θ', L('og\'ish burchagi', 'угол отклонения', 'angle of deflection')), ('m', L('spektr tartibi', 'порядок спектра', 'order')), ('λ', L("to'lqin uzunligi", 'длина волны', 'wavelength'))],
         L("Oq nur panjaradan o'tdi. Birinchi tartib spektrida qaysi rang ko'proq og'adi?", 'Белый свет прошёл через решётку. Какой цвет в спектре первого порядка отклоняется сильнее?',
           'White light passes a grating. Which colour is bent most in the first-order spectrum?'),
         [L('qizil', 'красный', 'red'), L('binafsha', 'фиолетовый', 'violet'), L('hammasi bir xil', 'все одинаково', 'all the same')], 0,
         L("sinθ = λ/d: λ katta bo'lgan qizil nur ko'proq og'adi (prizmada esa aksincha).", 'sinθ = λ/d: красный с большей λ отклоняется сильнее (в призме — наоборот).', 'sinθ = λ/d: red, with the larger λ, is bent most (a prism does the opposite).')),
    LAB('grating', [
        ST(L('Bitta tirqish', 'Одна щель', 'One slit'),
           L("Kollimator yashil nurni tirqishga yuboradi. Yoysimon ekranda keng markaziy dog' va kuchsiz yon dog'lar; kartochkada (sin u/u)² taqsimoti.",
             'Коллиматор направляет зелёный свет на щель. На дугообразном экране — широкое центральное пятно и слабые боковые; на карточке распределение (sin u/u)².',
             'The collimator sends green light onto a slit. The curved screen shows a broad central spot and faint side spots; the card shows the (sin u/u)² pattern.'),
           f='a·sinθ = m·λ'),
        ST(L('Frenel zonalari', 'Зоны Френеля', 'Fresnel zones'),
           L("Zona plastinka: oq va qora halqalar Frenel zonalari radiuslarida. Qora (juft) zonalar yopilgan, toq zonalardan keladigan nurlar P nuqtaga bir fazada yetadi — u yorqin.",
             'Зонная пластинка: белые и чёрные кольца по радиусам зон Френеля. Чётные (чёрные) зоны закрыты, лучи от нечётных приходят в P в одной фазе — она яркая.',
             'A zone plate: white and black rings at the radii of the Fresnel zones. The even (black) zones are blocked, and the rays from the odd ones reach P in step, so it is bright.'),
           f='rₘ = √(m·b·λ)'),
        ST(L('Difraksion panjara', 'Дифракционная решётка', 'A grating'),
           L("Tirqish o'rniga 600 chiziq/mm panjara. Yashil nur o'tkir dog'larga bo'linadi: m = 0, ±1, ±2. Teleskop ularni birma-bir topadi, burchaklar shkalada o'qiladi.",
             'Вместо щели — решётка 600 штрихов/мм. Зелёный свет даёт острые пятна: m = 0, ±1, ±2. Зрительная труба находит их по очереди, углы читаются по шкале.',
             'A 600 lines/mm grating replaces the slit. Green light splits into sharp spots: m = 0, ±1, ±2. The telescope finds them one by one and the angles are read off the scale.'),
           f='d·sinθ = m·λ'),
        ST(L('Oq nur spektrlari', 'Спектры белого света', 'Spectra of white light'),
           L("Lampaning oq nuri: markazda oq dog', har bir tartibda binafshadan qizilgacha spektr. Ikkinchi tartib kengroq; qizil nur ko'proq og'adi.",
             'Белый свет лампы: в центре белое пятно, в каждом порядке спектр от фиолетового до красного. Второй порядок шире; красный отклоняется сильнее.',
             'White lamp light: a white spot in the centre and in each order a spectrum from violet to red. The second order is wider; red is bent most.'),
           f='θ(λ): sinθ = m·λ/d'),
        ST(L('Rentgen va kristall', 'Рентген и кристалл', 'X-rays and a crystal'),
           L("Rentgen nurlari atom tekisliklaridan qaytadi. Pastki tekislikdan qaytgan nur 2d·sinθ ko'proq yo'l bosadi (to'q sariq). Burchak o'zgaradi; yo'l farqi λ ga karrali bo'lganda detektor yonadi.",
             'Рентгеновские лучи отражаются от атомных плоскостей. Луч от нижней плоскости проходит лишние 2d·sinθ (оранжевый). Угол меняется; когда разность кратна λ, детектор вспыхивает.',
             'X-rays reflect from planes of atoms. The ray from the lower plane travels an extra 2d·sinθ (orange). The angle sweeps; when the difference is a whole number of λ the detector lights up.'),
           f='2d·sinθ = m·λ'),
    ]),
    [
        EX(L("Panjarada 1 mm ga 600 chiziq. 550 nm nur uchun birinchi tartib burchagini toping.", 'У решётки 600 штрихов на 1 мм. Найдите угол первого порядка для света 550 нм.',
             'A grating has 600 lines per mm. Find the first-order angle for 550 nm light.'),
           ['d = 1/600 [mm] ≈ 1,667·10⁻⁶ [m]', 'sinθ = λ/d = 5,5·10⁻⁷ / 1,667·10⁻⁶ = 0,33', 'θ ≈ 19,3°'],
           L('θ ≈ 19,3°', 'θ ≈ 19,3°', 'θ ≈ 19.3°'), lambda: close(degrees(asin(5.5e-7 / (1e-3 / 600))), 19.27, 2e-3)),
        EX(L("Shu panjarada 550 nm nur uchun eng katta tartib qancha?", 'Какой наибольший порядок даёт эта решётка для 550 нм?', 'What is the highest order this grating gives for 550 nm?'),
           ['m ≤ d/λ = 1,667·10⁻⁶ / 5,5·10⁻⁷ ≈ 3,03', 'm = 3'],
           L('m = 3', 'm = 3', 'm = 3'), lambda: int((1e-3 / 600) / 5.5e-7) == 3),
        EX(L("NaCl kristallida d = 0,282 nm. Birinchi tartib qaytish θ = 15,8° da kuzatildi. Rentgen nuri to'lqin uzunligini toping.", 'В кристалле NaCl d = 0,282 нм. Отражение первого порядка при θ = 15,8°. Найдите длину волны рентгена.',
             'In NaCl d = 0.282 nm. The first-order reflection is at θ = 15.8°. Find the X-ray wavelength.'),
           ['λ = 2d·sinθ = 2 · 0,282 · sin 15,8°', 'λ ≈ 0,154 [nm]'],
           L('λ ≈ 0,154 nm', 'λ ≈ 0,154 нм', 'λ ≈ 0.154 nm'), lambda: close(2 * .282 * sin(radians(15.8)), .1536, 2e-3)),
        EX(L("Kengligi 0,1 mm tirqish, λ = 500 nm. Birinchi minimum burchagi sinusini toping.", 'Щель шириной 0,1 мм, λ = 500 нм. Найдите синус угла первого минимума.', 'A 0.1 mm slit and λ = 500 nm. Find the sine of the first-minimum angle.'),
           ['a·sinθ = λ', 'sinθ = 5·10⁻⁷ / 10⁻⁴ = 0,005'],
           L('sinθ = 0,005 (θ ≈ 0,29°)', 'sinθ = 0,005 (θ ≈ 0,29°)', 'sinθ = 0.005 (θ ≈ 0.29°)'), lambda: close(5e-7 / 1e-4, .005)),
    ],
    [
        Q(L("Difraksiya qachon yaxshi seziladi?", 'Когда дифракция хорошо заметна?', 'When is diffraction noticeable?'),
          [L("to'siq o'lchami λ ga yaqin bo'lganda", 'когда размер препятствия близок к λ', 'when the obstacle is comparable to λ'), L("to'siq juda katta bo'lganda", 'когда препятствие очень большое', 'when the obstacle is huge'),
           L("yorug'lik kuchli bo'lganda", 'при ярком свете', 'when the light is bright'), L('hech qachon', 'никогда', 'never')], 0,
          L("Shart: a ≲ √(Lλ).", 'Условие: a ≲ √(Lλ).', 'The condition is a ≲ √(Lλ).')),
        Q(L("Panjarada tartiblar sharti:", 'Условие главных максимумов решётки:', 'The condition for grating maxima:'),
          [L('d·sinθ = mλ', 'd·sinθ = mλ', 'd·sinθ = mλ'), L('a·sinθ = mλ', 'a·sinθ = mλ', 'a·sinθ = mλ'), L('2d·n = mλ', '2d·n = mλ', '2d·n = mλ'), L('r = √(mRλ)', 'r = √(mRλ)', 'r = √(mRλ)')], 0,
          L("a·sinθ = mλ — bitta tirqish minimumlari.", 'a·sinθ = mλ — минимумы одной щели.', 'a·sinθ = mλ gives the minima of one slit.')),
        Q(L("Tirqish torayganda markaziy maksimum:", 'Если щель сузить, центральный максимум:', 'If the slit is made narrower, the central maximum:'),
          [L('kengayadi', 'расширится', 'widens'), L('torayadi', 'сузится', 'narrows'), L("o'zgarmaydi", 'не изменится', 'stays the same'), L("yo'qoladi", 'исчезнет', 'vanishes')], 0,
          L("sinθ₁ = λ/a ∝ 1/a.", 'sinθ₁ = λ/a ∝ 1/a.', 'sinθ₁ = λ/a ∝ 1/a.')),
        Q(L("Rentgen nurlari difraksiyasini 1912 yilda kim kashf etgan?", 'Кто открыл дифракцию рентгеновских лучей в 1912 году?', 'Who discovered X-ray diffraction in 1912?'),
          [L('M. Laue', 'М. Лауэ', 'M. Laue'), L('O. Frenel', 'О. Френель', 'A. Fresnel'), L('V. Rentgen', 'В. Рентген', 'W. Röntgen'), L('T. Yung', 'Т. Юнг', 'T. Young')], 0,
          L("Laue kristallni panjara sifatida ishlatdi.", 'Лауэ использовал кристалл как решётку.', 'Laue used a crystal as a grating.')),
        Q(L("Zona plastinka nima qiladi?", 'Что делает зонная пластинка?', 'What does a zone plate do?'),
          [L("yorug'likni linzadek to'playdi", 'собирает свет, как линза', 'focuses light like a lens'), L('nurni qutblaydi', 'поляризует свет', 'polarizes light'), L("rangga ajratmaydi", 'ничего не делает', 'nothing'), L("nurni yutadi", 'поглощает весь свет', 'absorbs all light')], 0,
          L("Juft zonalar yopiq — toq zonalar bir fazada qo'shiladi.", 'Чётные зоны закрыты — нечётные складываются в фазе.', 'With the even zones blocked, the odd ones add in step.')),
    ]))
