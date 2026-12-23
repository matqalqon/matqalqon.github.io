# Fizika, semester 1, lectures M9-M12: molecular physics and thermodynamics. Text (uz, ru, en); [unit] marks a unit the
# build localises. Every worked example has chk() (tests/check_physics.py). Each LAB has as many steps as its APP.n.
from math import sqrt, pi, log
from content.physics.base import L, Q, ST, LAB, PAGE, EX, T, close

kB, NA, Rg = 1.380649e-23, 6.02214076e23, 8.314
TOPICS = []

# ------------------------------------------------------------------------------------------------- M9
TOPICS.append(T(
    'gas', '🎈',
    L("Ideal gaz. Molekulyar-kinetik nazariya. Maksvell taqsimoti", 'Идеальный газ. Молекулярно-кинетическая теория. Распределение Максвелла', 'The ideal gas. Kinetic theory. The Maxwell distribution'),
    L("Shina bosimi, havo shari, dvigatel silindri, kondisioner, ob-havo prognozi — bularning hammasi gaz qonunlariga tayanadi. Molekulyar-kinetik nazariya "
      "makroskopik kattaliklarni (bosim, harorat) ko'rinmas molekulalar harakati bilan bog'laydi: bosim — molekulalarning devorga urilishi, harorat — ularning o'rtacha "
      "kinetik energiyasi o'lchovi. Bu mavzuda ideal gaz modeli, MKN ning asosiy tenglamasi, Klapeyron–Mendeleyev tenglamasi va molekulalarning tezliklar bo'yicha "
      "Maksvell taqsimoti o'rganiladi.",
      'Давление в шинах, воздушный шар, цилиндр двигателя, кондиционер, прогноз погоды — всё опирается на газовые законы. Молекулярно-кинетическая теория '
      'связывает макроскопические величины (давление, температуру) с движением невидимых молекул: давление — удары молекул о стенку, температура — мера их средней '
      'кинетической энергии. В теме: модель идеального газа, основное уравнение МКТ, уравнение Клапейрона — Менделеева и распределение Максвелла молекул по скоростям.',
      'Tyre pressure, a hot-air balloon, an engine cylinder, an air conditioner, a weather forecast: all rest on the gas laws. Kinetic theory links large-scale quantities '
      '(pressure, temperature) to the motion of invisible molecules: pressure is molecules hitting the wall, temperature measures their mean kinetic energy. '
      'This topic covers the ideal-gas model, the basic equation of kinetic theory, the Clapeyron–Mendeleev equation and Maxwell’s distribution of molecular speeds.'),
    [
        (L("MKN ning asosiy qoidalari", 'Основные положения МКТ', 'The basic ideas of kinetic theory'),
         L("1) Modda molekula va atomlardan iborat; 2) ular tinimsiz, tartibsiz harakatlanadi; 3) ular bir-biri bilan o'zaro ta'sirlashadi. "
           "Tartibsiz harakatning isboti — broun harakati (R. Braun, 1827) va diffuziya. 1 mol moddada N_A = 6,022·10²³ ta zarra (Avogadro doimiysi). "
           "Modda miqdori ν = N/N_A = m/M, bunda M — molyar massa.",
           '1) Вещество состоит из молекул и атомов; 2) они непрерывно и хаотически движутся; 3) они взаимодействуют друг с другом. '
           'Доказательство хаотического движения — броуновское движение (Р. Броун, 1827) и диффузия. В 1 моле вещества N_A = 6,022·10²³ частиц (постоянная Авогадро). '
           'Количество вещества ν = N/N_A = m/M, где M — молярная масса.',
           '1) Matter consists of molecules and atoms; 2) they move ceaselessly and at random; 3) they interact with one another. '
           'The evidence for random motion is Brownian motion (R. Brown, 1827) and diffusion. One mole holds N_A = 6.022·10²³ particles (the Avogadro constant). '
           'The amount of substance is ν = N/N_A = m/M, where M is the molar mass.')),
        (L("Ideal gaz va bosim", 'Идеальный газ и давление', 'The ideal gas and pressure'),
         L("Ideal gaz — molekulalari moddiy nuqtalar, faqat urilishda o'zaro ta'sirlashadigan va devor bilan elastik to'qnashadigan gaz modeli. Siyrak gazlar unga yaqin. "
           "Bosim — molekulalar zarbalarining o'rtacha kuchi birlik yuzaga: MKN ning asosiy tenglamasi p = ⅓·n·m₀·⟨v²⟩ = ⅔·n·⟨E⟩, bunda n — konsentratsiya (1/m³), "
           "m₀ — molekula massasi, ⟨E⟩ — o'rtacha kinetik energiya.",
           'Идеальный газ — модель газа, молекулы которого — материальные точки, взаимодействуют только при ударах и упруго ударяются о стенки. Разреженные газы близки к нему. '
           'Давление — средняя сила ударов молекул на единицу площади: основное уравнение МКТ p = ⅓·n·m₀·⟨v²⟩ = ⅔·n·⟨E⟩, где n — концентрация (1/м³), '
           'm₀ — масса молекулы, ⟨E⟩ — средняя кинетическая энергия.',
           'An ideal gas is a model whose molecules are points that interact only in collisions and bounce elastically off the walls; thin gases come close to it. '
           'Pressure is the mean force of the molecular impacts per unit area. The basic equation of kinetic theory: p = ⅓·n·m₀·⟨v²⟩ = ⅔·n·⟨E⟩, where n is the number density (1/m³), '
           'm₀ the mass of a molecule and ⟨E⟩ the mean kinetic energy.')),
        (L("Harorat va o'rtacha energiya", 'Температура и средняя энергия', 'Temperature and mean energy'),
         L("Absolyut harorat molekulalarning o'rtacha kinetik energiyasi o'lchovi: ⟨E⟩ = 3/2·kT, Bolsman doimiysi k = 1,38·10⁻²³ J/K. Bundan p = nkT. "
           "Har bir erkinlik darajasiga o'rtacha kT/2 energiya to'g'ri keladi; bir atomli gazda i = 3, ikki atomlida i = 5. T = 0 K (−273,15 °C) — absolyut nol.",
           'Абсолютная температура — мера средней кинетической энергии молекул: ⟨E⟩ = 3/2·kT, постоянная Больцмана k = 1,38·10⁻²³ Дж/К. Отсюда p = nkT. '
           'На каждую степень свободы приходится в среднем энергия kT/2; у одноатомного газа i = 3, у двухатомного i = 5. T = 0 К (−273,15 °C) — абсолютный нуль.',
           'Absolute temperature measures the mean kinetic energy of the molecules: ⟨E⟩ = 3/2·kT, with the Boltzmann constant k = 1.38·10⁻²³ J/K. Hence p = nkT. '
           'Each degree of freedom gets kT/2 on average; a monatomic gas has i = 3, a diatomic one i = 5. T = 0 K (−273.15 °C) is absolute zero.')),
        (L("Klapeyron–Mendeleyev tenglamasi", 'Уравнение Клапейрона — Менделеева', 'The Clapeyron–Mendeleev equation'),
         L("p = nkT dan N = νN_A ni qo'yib: pV = νRT, R = kN_A = 8,31 J/(mol·K) — universal gaz doimiysi. Xususiy hollar: T = const da pV = const (Boyl–Mariott), "
           "p = const da V/T = const (Gey-Lyussak), V = const da p/T = const (Sharl). Normal sharoitda (0 °C, 101 325 Pa) 1 mol gaz 22,4 l hajmni egallaydi.",
           'Подставив N = νN_A в p = nkT, получаем pV = νRT, R = kN_A = 8,31 Дж/(моль·К) — универсальная газовая постоянная. Частные случаи: при T = const pV = const (Бойль — Мариотт), '
           'при p = const V/T = const (Гей-Люссак), при V = const p/T = const (Шарль). При нормальных условиях (0 °C, 101 325 Па) 1 моль газа занимает 22,4 л.',
           'Putting N = νN_A into p = nkT gives pV = νRT, where R = kN_A = 8.31 J/(mol·K) is the gas constant. Special cases: at constant T, pV = const (Boyle–Mariotte); '
           'at constant p, V/T = const (Gay-Lussac); at constant V, p/T = const (Charles). At standard conditions (0 °C, 101 325 Pa) one mole of gas fills 22.4 L.')),
        (L("Maksvell taqsimoti", 'Распределение Максвелла', 'The Maxwell distribution'),
         L("Gaz molekulalari har xil tezlikda harakatlanadi, lekin ularning tezliklar bo'yicha taqsimoti barqaror: f(v) ∝ v²·exp(−m₀v²/2kT) (Dj. K. Maksvell, 1860). "
           "Eng ehtimolli tezlik v_eh = √(2kT/m₀), o'rtacha ⟨v⟩ = √(8kT/πm₀), o'rtacha kvadratik v_kv = √(3kT/m₀). Harorat ortsa, egri chiziq o'ngga siljiydi va pasayadi, "
           "uning ostidagi yuza (molekulalar soni) esa o'zgarmaydi. Azot uchun 300 K da v_kv ≈ 517 m/s.",
           'Молекулы газа движутся с разными скоростями, но их распределение по скоростям устойчиво: f(v) ∝ v²·exp(−m₀v²/2kT) (Дж. К. Максвелл, 1860). '
           'Наиболее вероятная скорость v_в = √(2kT/m₀), средняя ⟨v⟩ = √(8kT/πm₀), среднеквадратичная v_кв = √(3kT/m₀). С ростом температуры кривая сдвигается вправо и опускается, '
           'а площадь под ней (число молекул) не меняется. Для азота при 300 К v_кв ≈ 517 м/с.',
           'Gas molecules move at different speeds, but their distribution of speeds is stable: f(v) ∝ v²·exp(−m₀v²/2kT) (J. C. Maxwell, 1860). '
           'The most probable speed is √(2kT/m₀), the mean ⟨v⟩ = √(8kT/πm₀), the root-mean-square √(3kT/m₀). As the temperature rises the curve shifts right and flattens, '
           'while the area under it (the number of molecules) stays the same. For nitrogen at 300 K the rms speed is ≈ 517 m/s.')),
    ],
    PAGE('pV = νRT',
         [('p', L('bosim, Pa', 'давление, Па', 'pressure, Pa')), ('V', L('hajm, m³', 'объём, м³', 'volume, m³')), ('ν', L('modda miqdori, mol', 'количество вещества, моль', 'amount, mol')),
          ('R', L('8,31 J/(mol·K)', '8,31 Дж/(моль·К)', '8.31 J/(mol·K)')), ('T', L('absolyut harorat, K', 'абсолютная температура, К', 'absolute temperature, K'))],
         L("Porshen qotirilgan (V = const). Gaz 300 K dan 600 K gacha isitildi. Bosim qanday o'zgaradi?",
           'Поршень закреплён (V = const). Газ нагрели от 300 К до 600 К. Как изменится давление?',
           'The piston is pinned (V = const). The gas is heated from 300 K to 600 K. How does the pressure change?'),
         [L("2 marta ortadi", 'Вырастет вдвое', 'It doubles'), L("O'zgarmaydi", 'Не изменится', 'It stays the same'), L("4 marta ortadi", 'Вырастет в 4 раза', 'It grows four times')], 0,
         L("V = const da p/T = const: T ikki marta ortdi — p ham ikki marta. Molekulalar tezroq va tez-tez uriladi: ⟨v²⟩ ∝ T.",
           'При V = const p/T = const: T выросла вдвое — p тоже вдвое. Молекулы ударяют быстрее и чаще: ⟨v²⟩ ∝ T.',
           'At constant V, p/T = const: T doubled, so p doubles too. The molecules hit faster and more often: ⟨v²⟩ ∝ T.')),
    LAB('piston', [
        ST(L('Molekulalar harakati', 'Движение молекул', 'Molecules in motion'),
           L("Shisha silindrda porshen ostida gaz. Har bir sharcha — molekula: ular tartibsiz, to'g'ri chiziq bo'ylab uchib, devorlardan qaytadi. Rangi — tezligi: ko'k sekin, qizil tez.",
             'В стеклянном цилиндре под поршнем — газ. Каждый шарик — молекула: они хаотически летят по прямым и отскакивают от стенок. Цвет — скорость: синий медленно, красный быстро.',
             'Gas sits under a piston in a glass cylinder. Each ball is a molecule flying in straight lines at random and bouncing off the walls. The colour is the speed: blue slow, red fast.'),
           f='pV = νRT'),
        ST(L('Bosim — zarbalar', 'Давление — это удары', 'Pressure is impacts'),
           L("Sariq chaqnashlar — molekulalarning devor va porshenga zarbalari. Millionlab zarbalarning o'rtacha kuchi birlik yuzaga — bosim; manometr uni ko'rsatadi.",
             'Жёлтые вспышки — удары молекул о стенки и поршень. Средняя сила миллионов ударов на единицу площади — давление; его показывает манометр.',
             'The yellow flashes are molecules hitting the walls and the piston. The mean force of millions of impacts per unit area is the pressure, shown by the gauge.'),
           f='p = ⅓·n·m₀·⟨v²⟩'),
        ST(L('Izoxorik isitish', 'Изохорный нагрев', 'Heating at constant volume'),
           L("Porshen qotirildi, gorelka yondi. Harorat ko'tariladi, molekulalar tezlashadi (qizaradi), zarbalar kuchayadi — manometr ko'rsatishi T ga proporsional ortadi.",
             'Поршень закреплён, горелка зажжена. Температура растёт, молекулы ускоряются (краснеют), удары сильнее — показание манометра растёт пропорционально T.',
             'The piston is pinned and the burner lit. The temperature rises, the molecules speed up (turn red) and hit harder: the pressure grows in proportion to T.'),
           f='V = const:  p / T = const'),
        ST(L('Izobarik kengayish', 'Изобарное расширение', 'Expansion at constant pressure'),
           L("Endi porshen erkin, ustida o'sha yuk: bosim o'zgarmaydi. Isitilgan gaz kengayadi — porshen harorat bilan birga ko'tariladi: V ∝ T.",
             'Теперь поршень свободен, на нём тот же груз: давление не меняется. Нагретый газ расширяется — поршень поднимается вместе с температурой: V ∝ T.',
             'Now the piston is free with the same weight on it, so the pressure stays the same. The heated gas expands and the piston rises with the temperature: V ∝ T.'),
           f='p = const:  V / T = const'),
        ST(L('Maksvell taqsimoti', 'Распределение Максвелла', 'Maxwell’s distribution'),
           L("Kartochkada — molekulalarning tezliklar bo'yicha gistogrammasi (ustunlar) va Maksvell egri chizig'i. Harorat ko'tarilganda cho'qqi o'ngga siljiydi va pasayadi; ko'k chiziq — boshlang'ich holat.",
             'На карточке — гистограмма молекул по скоростям (столбики) и кривая Максвелла. При нагреве пик сдвигается вправо и опускается; синяя линия — начальное состояние.',
             'The card shows the histogram of molecular speeds (bars) and Maxwell’s curve. As the gas warms the peak moves right and drops; the blue line is the starting state.'),
           f='f(v) ∝ v²·exp(−m₀v²/2kT)'),
        ST(L("O'rtacha energiya", 'Средняя энергия', 'Mean energy'),
           L("Harorat — molekulalar o'rtacha kinetik energiyasining o'lchovi. 300 K da bitta molekulaga o'rtacha 6,2·10⁻²¹ J to'g'ri keladi.",
             'Температура — мера средней кинетической энергии молекул. При 300 К на одну молекулу приходится в среднем 6,2·10⁻²¹ Дж.',
             'Temperature measures the mean kinetic energy of the molecules. At 300 K each molecule has 6.2·10⁻²¹ J on average.'),
           f='⟨E⟩ = 3/2·kT'),
    ]),
    [
        EX(L("Hajmi 40 l ballonda 27 °C haroratda 2 mol kislorod bor. Bosimni toping.",
             'В баллоне объёмом 40 л при 27 °C находится 2 моль кислорода. Найдите давление.',
             'A 40 L cylinder holds 2 mol of oxygen at 27 °C. Find the pressure.'),
           ['T = 27 + 273 = 300 [K],  V = 0,04 [m³]', 'p = νRT / V = 2 · 8,31 · 300 / 0,04 ≈ 1,25·10⁵ [Pa]'],
           L('p ≈ 125 kPa', 'p ≈ 125 кПа', 'p ≈ 125 kPa'), lambda: close(2 * Rg * 300 / 0.04, 1.247e5, 2e-3)),
        EX(L("Azot molekulasining (M = 0,028 kg/mol) 300 K dagi o'rtacha kvadratik tezligini toping.",
             'Найдите среднеквадратичную скорость молекулы азота (M = 0,028 кг/моль) при 300 К.',
             'Find the rms speed of a nitrogen molecule (M = 0.028 kg/mol) at 300 K.'),
           ['v_kv = √(3kT/m₀) = √(3RT/M)', 'v_kv = √(3 · 8,31 · 300 / 0,028) ≈ 517 [m/s]'],
           L('v_kv ≈ 517 m/s', 'v_кв ≈ 517 м/с', 'v_rms ≈ 517 m/s'), lambda: close(sqrt(3 * Rg * 300 / 0.028), 517, 2e-3)),
        EX(L("Xona havosi: p = 100 kPa, T = 290 K. 1 m³ dagi molekulalar sonini toping.",
             'Воздух в комнате: p = 100 кПа, T = 290 К. Найдите число молекул в 1 м³.',
             'Room air: p = 100 kPa, T = 290 K. Find the number of molecules in 1 m³.'),
           ['p = nkT  ⇒  n = p / (kT)', 'n = 10⁵ / (1,38·10⁻²³ · 290) ≈ 2,5·10²⁵ [1/m³]'],
           L('n ≈ 2,5·10²⁵ m⁻³', 'n ≈ 2,5·10²⁵ м⁻³', 'n ≈ 2.5·10²⁵ m⁻³'), lambda: close(1e5 / (kB * 290), 2.50e25, 1e-2)),
        EX(L("Shinadagi havo 7 °C da 200 kPa bosimda. Yo'lda shina 42 °C gacha qizidi (hajm o'zgarmas). Bosim qancha bo'ladi?",
             'Давление воздуха в шине при 7 °C 200 кПа. В пути шина нагрелась до 42 °C (объём постоянен). Каким станет давление?',
             'The air in a tyre is at 200 kPa at 7 °C. On the road the tyre warms to 42 °C (constant volume). What is the pressure now?'),
           ['p₂ = p₁ · T₂ / T₁ = 200 · 315 / 280', 'p₂ = 225 [kPa]'],
           L('p₂ = 225 kPa', 'p₂ = 225 кПа', 'p₂ = 225 kPa'), lambda: close(200 * 315 / 280, 225)),
    ],
    [
        Q(L("Bolsman doimiysi taxminan:", 'Постоянная Больцмана примерно:', 'The Boltzmann constant is about:'),
          [L('1,38·10⁻²³ J/K', '1,38·10⁻²³ Дж/К', '1.38·10⁻²³ J/K'), L('8,31 J/(mol·K)', '8,31 Дж/(моль·К)', '8.31 J/(mol·K)'), L('6,02·10²³ 1/mol', '6,02·10²³ 1/моль', '6.02·10²³ 1/mol'), L('6,67·10⁻¹¹', '6,67·10⁻¹¹', '6.67·10⁻¹¹')], 0,
          L("k = R/N_A = 1,38·10⁻²³ J/K.", 'k = R/N_A = 1,38·10⁻²³ Дж/К.', 'k = R/N_A = 1.38·10⁻²³ J/K.')),
        Q(L("Harorat 4 marta ortsa, molekulalarning o'rtacha kvadratik tezligi:", 'Если температура вырастет в 4 раза, среднеквадратичная скорость молекул:', 'If the temperature grows four times, the rms speed:'),
          [L('2 marta ortadi', 'вырастет вдвое', 'doubles'), L('4 marta ortadi', 'вырастет в 4 раза', 'grows four times'), L('16 marta ortadi', 'вырастет в 16 раз', 'grows 16 times'), L("o'zgarmaydi", 'не изменится', 'stays the same')], 0,
          L("v_kv = √(3kT/m₀) ∝ √T: √4 = 2.", 'v_кв = √(3kT/m₀) ∝ √T: √4 = 2.', 'v_rms = √(3kT/m₀) ∝ √T: √4 = 2.')),
        Q(L("T = const da qaysi qonun bajariladi?", 'Какой закон выполняется при T = const?', 'Which law holds at constant T?'),
          [L('Boyl–Mariott: pV = const', 'Бойля — Мариотта: pV = const', 'Boyle–Mariotte: pV = const'), L('Sharl: p/T = const', 'Шарля: p/T = const', 'Charles: p/T = const'), L('Gey-Lyussak: V/T = const', 'Гей-Люссака: V/T = const', 'Gay-Lussac: V/T = const'), L('Arximed', 'Архимеда', 'Archimedes')], 0,
          L("Izotermik jarayonda bosim hajmga teskari proporsional.", 'В изотермическом процессе давление обратно пропорционально объёму.', 'In an isothermal process the pressure is inversely proportional to the volume.')),
        Q(L("Gaz bosimining sababi:", 'Причина давления газа:', 'What causes the pressure of a gas?'),
          [L("Molekulalarning devorga zarbalari", 'Удары молекул о стенку', 'Molecules hitting the wall'), L('Gazning og\'irligi', 'Вес газа', 'The weight of the gas'), L("Molekulalarning tortishishi", 'Притяжение молекул', 'Attraction between molecules'), L('Havo oqimi', 'Поток воздуха', 'Air currents')], 0,
          L("MKN: bosim — birlik yuzaga zarbalarning o'rtacha kuchi.", 'МКТ: давление — средняя сила ударов на единицу площади.', 'Kinetic theory: pressure is the mean force of impacts per unit area.')),
        Q(L("Maksvell egri chizig'i harorat ortganda:", 'Кривая Максвелла при росте температуры:', 'When the temperature rises, Maxwell’s curve:'),
          [L("o'ngga siljiydi va pasayadi", 'сдвигается вправо и опускается', 'shifts right and flattens'), L('chapga siljiydi', 'сдвигается влево', 'shifts left'), L("o'zgarmaydi", 'не меняется', 'stays the same'), L('baland va tor bo\'ladi', 'становится выше и уже', 'gets taller and narrower')], 0,
          L("v_eh = √(2kT/m₀) ortadi, yuza (molekulalar soni) o'zgarmaydi — cho'qqi pasayadi.", 'v_в = √(2kT/m₀) растёт, площадь (число молекул) не меняется — пик опускается.', 'The most probable speed √(2kT/m₀) grows while the area (number of molecules) is fixed, so the peak drops.')),
    ]))

# ------------------------------------------------------------------------------------------------- M10
TOPICS.append(T(
    'transp', '🌫️',
    L("Erkin yugurish yo'li. Ko'chish hodisalari", 'Длина свободного пробега. Явления переноса', 'Mean free path. Transport phenomena'),
    L("Xonaning bir burchagida atir ochilsa, hidi boshqa burchakka bir necha daqiqada yetadi, molekulalar esa sekundiga yuzlab metr uchadi. Nega shunday sekin? "
      "Chunki har bir molekula sekundiga milliardlab to'qnashadi va yo'nalishini o'zgartiradi. To'qnashuvlar gazda massa (diffuziya), energiya (issiqlik o'tkazuvchanlik) va "
      "impuls (qovushqoqlik) ko'chishini belgilaydi — bular termos, sovutish radiatori, gaz quvuri va hatto mikrochip sovutgichini hisoblashda kerak.",
      'Если открыть духи в одном углу комнаты, запах дойдёт до другого угла за несколько минут, а молекулы летят со скоростью сотни метров в секунду. Почему так медленно? '
      'Потому что каждая молекула испытывает миллиарды столкновений в секунду и меняет направление. Столкновения определяют перенос в газе массы (диффузия), энергии (теплопроводность) '
      'и импульса (вязкость) — это нужно при расчёте термоса, радиатора охлаждения, газопровода и даже кулера микросхемы.',
      'Open a perfume bottle in one corner of a room and the smell takes minutes to reach the other corner, though molecules fly at hundreds of metres per second. Why so slow? '
      'Because each molecule collides billions of times a second and keeps changing direction. Collisions govern how a gas carries mass (diffusion), energy (heat conduction) '
      'and momentum (viscosity); engineers need this for vacuum flasks, cooling radiators, gas pipelines and even chip coolers.'),
    [
        (L("Molekulalarning to'qnashuvlari", 'Столкновения молекул', 'Molecular collisions'),
         L("Molekulani diametri d bo'lgan shar deb olamiz. U uchganda radiusi d bo'lgan silindr ichidagi barcha molekulalarga uriladi. To'qnashuv kesimi σ = πd². "
           "Bir sekunddagi o'rtacha to'qnashuvlar soni ⟨z⟩ = √2·π·d²·n·⟨v⟩. Normal sharoitdagi havoda bu taxminan 10⁹–10¹⁰ s⁻¹.",
           'Будем считать молекулу шаром диаметром d. При полёте она сталкивается со всеми молекулами внутри цилиндра радиусом d. Сечение столкновения σ = πd². '
           'Среднее число столкновений за секунду ⟨z⟩ = √2·π·d²·n·⟨v⟩. В воздухе при нормальных условиях это примерно 10⁹–10¹⁰ с⁻¹.',
           'Take a molecule to be a ball of diameter d. As it flies it hits every molecule inside a cylinder of radius d; the collision cross-section is σ = πd². '
           'The mean number of collisions per second is ⟨z⟩ = √2·π·d²·n·⟨v⟩. In air at standard conditions this is about 10⁹–10¹⁰ s⁻¹.')),
        (L("O'rtacha erkin yugurish yo'li", 'Средняя длина свободного пробега', 'The mean free path'),
         L("Ikki to'qnashuv orasida molekula o'rtacha λ = ⟨v⟩/⟨z⟩ = 1/(√2·π·d²·n) masofani o'tadi. Normal sharoitdagi havoda λ ≈ 7·10⁻⁸ m (70 nm) — molekulalar orasidagi masofadan ancha katta. "
           "p = nkT bo'lgani uchun λ ∝ T/p: vakuumda λ metrlargacha yetadi.",
           'Между двумя столкновениями молекула проходит в среднем λ = ⟨v⟩/⟨z⟩ = 1/(√2·π·d²·n). В воздухе при нормальных условиях λ ≈ 7·10⁻⁸ м (70 нм) — намного больше расстояния между молекулами. '
           'Так как p = nkT, λ ∝ T/p: в вакууме λ достигает метров.',
           'Between collisions a molecule travels on average λ = ⟨v⟩/⟨z⟩ = 1/(√2·π·d²·n). In air at standard conditions λ ≈ 7·10⁻⁸ m (70 nm), much more than the spacing of the molecules. '
           'Since p = nkT, λ ∝ T/p: in a vacuum λ reaches metres.')),
        (L("Diffuziya", 'Диффузия', 'Diffusion'),
         L("Konsentratsiyalar farqi bo'lsa, modda ko'p joydan kam joyga o'tadi. Fik qonuni: oqim zichligi J = −D·dn/dx, diffuziya koeffitsiyenti D = ⅓·⟨v⟩·λ (m²/s). "
           "Gazlarda D ~ 10⁻⁵ m²/s, suyuqliklarda ~10⁻⁹ m²/s. Diffuziya kremniy plastinaga aralashma kiritib, yarimo'tkazgich asboblar yasashda ishlatiladi.",
           'При разности концентраций вещество переходит оттуда, где его много, туда, где мало. Закон Фика: плотность потока J = −D·dn/dx, коэффициент диффузии D = ⅓·⟨v⟩·λ (м²/с). '
           'В газах D ~ 10⁻⁵ м²/с, в жидкостях ~10⁻⁹ м²/с. Диффузией вводят примеси в кремниевую пластину при изготовлении полупроводниковых приборов.',
           'Where concentrations differ, matter moves from where there is more of it to where there is less. Fick’s law: the flux J = −D·dn/dx, with diffusion coefficient D = ⅓·⟨v⟩·λ (m²/s). '
           'In gases D ~ 10⁻⁵ m²/s, in liquids ~10⁻⁹ m²/s. Semiconductor devices are made by diffusing impurities into silicon wafers.')),
        (L("Issiqlik o'tkazuvchanlik", 'Теплопроводность', 'Heat conduction'),
         L("Harorat farqi bo'lsa, energiya issiqdan sovuqqa o'tadi: tez molekulalar to'qnashuvda sekinlariga energiya beradi. Furye qonuni: q = −κ·dT/dx (W/m²), κ — issiqlik o'tkazuvchanlik koeffitsiyenti. "
           "Gazlarda κ = ⅓·ρ·c_V·⟨v⟩·λ. Havo yomon o'tkazgich (κ ≈ 0,026 W/(m·K)) — shuning uchun ikki qavatli oyna va paxta issiqni saqlaydi.",
           'При разности температур энергия переходит от горячего к холодному: быстрые молекулы при столкновениях отдают энергию медленным. Закон Фурье: q = −κ·dT/dx (Вт/м²), κ — коэффициент теплопроводности. '
           'В газах κ = ⅓·ρ·c_V·⟨v⟩·λ. Воздух — плохой проводник (κ ≈ 0,026 Вт/(м·К)), поэтому двойное окно и вата сохраняют тепло.',
           'Where temperatures differ, energy flows from hot to cold as fast molecules give energy to slow ones in collisions. Fourier’s law: q = −κ·dT/dx (W/m²), κ being the thermal conductivity. '
           'In gases κ = ⅓·ρ·c_V·⟨v⟩·λ. Air conducts poorly (κ ≈ 0.026 W/(m·K)), which is why double glazing and cotton wool keep heat in.')),
        (L("Qovushqoqlik (ichki ishqalanish)", 'Вязкость (внутреннее трение)', 'Viscosity (internal friction)'),
         L("Gaz qatlamlari turli tezlikda oqsa, molekulalar qatlamlar orasida o'tib impuls tashiydi va tez qatlamni sekinlashtiradi. Nyuton qonuni: F = η·S·dv/dz, "
           "dinamik qovushqoqlik η = ⅓·ρ·⟨v⟩·λ (Pa·s). Havoda η ≈ 1,8·10⁻⁵ Pa·s. Qizig'i: gaz qovushqoqligi bosimga deyarli bog'liq emas, harorat bilan esa ortadi.",
           'Когда слои газа текут с разной скоростью, молекулы, переходя между слоями, переносят импульс и тормозят быстрый слой. Закон Ньютона: F = η·S·dv/dz, '
           'динамическая вязкость η = ⅓·ρ·⟨v⟩·λ (Па·с). В воздухе η ≈ 1,8·10⁻⁵ Па·с. Интересно: вязкость газа почти не зависит от давления, а с температурой растёт.',
           'When layers of gas flow at different speeds, molecules crossing between layers carry momentum and slow the fast layer. Newton’s law: F = η·S·dv/dz, '
           'with dynamic viscosity η = ⅓·ρ·⟨v⟩·λ (Pa·s). For air η ≈ 1.8·10⁻⁵ Pa·s. Curiously, a gas’s viscosity hardly depends on pressure but grows with temperature.')),
    ],
    PAGE('λ = 1 / (√2·π·d²·n)',
         [('λ', L("erkin yugurish yo'li, m", 'длина свободного пробега, м', 'mean free path, m')), ('d', L('molekula diametri, m', 'диаметр молекулы, м', 'molecule diameter, m')),
          ('n', L('konsentratsiya, 1/m³', 'концентрация, 1/м³', 'number density, 1/m³')), ('D', L('diffuziya koeffitsiyenti, m²/s', 'коэффициент диффузии, м²/с', 'diffusion coefficient, m²/s'))],
         L("Idishdagi gaz bosimi (o'sha haroratda) 2 marta kamaytirildi. Erkin yugurish yo'li qanday o'zgaradi?",
           'Давление газа в сосуде (при той же температуре) уменьшили вдвое. Как изменится длина свободного пробега?',
           'The pressure of the gas (at the same temperature) is halved. How does the mean free path change?'),
         [L('2 marta ortadi', 'Вырастет вдвое', 'It doubles'), L('2 marta kamayadi', 'Уменьшится вдвое', 'It halves'), L("O'zgarmaydi", 'Не изменится', 'It stays the same')], 0,
         L("n = p/kT ikki marta kamaydi, λ = 1/(√2·π·d²·n) esa n ga teskari proporsional — ikki marta ortadi.",
           'n = p/kT уменьшилась вдвое, а λ = 1/(√2·π·d²·n) обратно пропорциональна n — вырастет вдвое.',
           'n = p/kT halves, and λ = 1/(√2·π·d²·n) is inversely proportional to n, so it doubles.')),
    LAB('diffusion', [
        ST(L("Ikki gaz to'siq bilan ajratilgan", 'Два газа разделены перегородкой', 'Two gases behind a partition'),
           L("Uzun shisha idishning chap yarmida ko'k, o'ng yarmida to'q sariq gaz; o'rtada to'siq. Ikkalasining bosimi va harorati bir xil.",
             'В левой половине длинного стеклянного сосуда — синий газ, в правой — оранжевый; посередине перегородка. Давление и температура у них одинаковы.',
             'The left half of a long glass box holds a blue gas, the right half an orange one, with a partition between. Both have the same pressure and temperature.'),
           f='p = nkT'),
        ST(L("Erkin yugurish yo'li", 'Свободный пробег', 'The free path'),
           L("Qizil molekula kuzatilmoqda: u to'g'ri chiziq bo'ylab qisqa masofa uchadi, boshqa molekulaga uriladi va yo'nalishini o'zgartiradi. Siniq chiziq bo'laklarining o'rtacha uzunligi — λ.",
             'Следим за красной молекулой: она пролетает по прямой короткий путь, сталкивается с другой молекулой и меняет направление. Средняя длина звеньев ломаной — λ.',
             'We follow the red molecule: it flies a short straight run, hits another molecule and turns. The mean length of the zig-zag’s pieces is λ.'),
           f='λ = 1 / (√2·π·d²·n)'),
        ST(L('Diffuziya', 'Диффузия', 'Diffusion'),
           L("To'siq ko'tarildi. Gazlar asta-sekin aralashadi; kartochkada ko'k gaz konsentratsiyasi bo'ylab egri chiziq pog'onadan tekis chiziqqa aylanmoqda.",
             'Перегородку подняли. Газы постепенно перемешиваются; на карточке профиль концентрации синего газа превращается из ступеньки в ровную линию.',
             'The partition lifts. The gases slowly mix; on the card the concentration of the blue gas turns from a step into a flat line.'),
           f='J = −D·dn/dx'),
        ST(L("Issiqlik o'tkazuvchanlik", 'Теплопроводность', 'Heat conduction'),
           L("Chap devor issiq, o'ng devor sovuq. Issiq devordan qaytgan molekulalar tezlashadi (qizaradi) va to'qnashuvlarda energiyani o'ngga uzatadi: idish bo'ylab harorat gradiyenti hosil bo'ladi.",
             'Левая стенка горячая, правая холодная. Отскочившие от горячей стенки молекулы ускоряются (краснеют) и при столкновениях передают энергию вправо: вдоль сосуда устанавливается градиент температуры.',
             'The left wall is hot and the right one cold. Molecules bouncing off the hot wall speed up (turn red) and pass energy to the right in collisions, setting up a temperature gradient along the box.'),
           f='q = −κ·dT/dx'),
        ST(L('Qovushqoqlik', 'Вязкость', 'Viscosity'),
           L("Ustki qopqoq o'ngga siljiydi va gazni tortadi. Binafsha strelkalar — qatlamlar tezligi: tepada katta, pastda nol. Qatlamlar orasida o'tgan molekulalar impuls tashiydi.",
             'Верхняя крышка сдвигается вправо и тянет газ. Фиолетовые стрелки — скорость слоёв: вверху большая, внизу ноль. Молекулы, переходящие между слоями, переносят импульс.',
             'The top lid slides right and drags the gas. The purple arrows are the layer speeds: large at the top, zero at the bottom. Molecules crossing between layers carry momentum.'),
           f='F = η·S·dv/dz'),
    ]),
    [
        EX(L("Normal sharoitda (p = 101 kPa, T = 273 K) azot molekulasining diametri d = 3,7·10⁻¹⁰ m. Erkin yugurish yo'lini toping.",
             'При нормальных условиях (p = 101 кПа, T = 273 К) диаметр молекулы азота d = 3,7·10⁻¹⁰ м. Найдите длину свободного пробега.',
             'At standard conditions (p = 101 kPa, T = 273 K) a nitrogen molecule has diameter d = 3.7·10⁻¹⁰ m. Find the mean free path.'),
           ['n = p / kT = 1,01·10⁵ / (1,38·10⁻²³ · 273) ≈ 2,68·10²⁵ [1/m³]', 'λ = 1 / (√2·π·d²·n) ≈ 6,1·10⁻⁸ [m]'],
           L('λ ≈ 61 nm', 'λ ≈ 61 нм', 'λ ≈ 61 nm'), lambda: close(1 / (sqrt(2) * pi * (3.7e-10) ** 2 * (1.01e5 / (kB * 273))), 6.1e-8, 1e-2)),
        EX(L("Oynaning yuzasi 1,5 m², qalinligi 4 mm, issiqlik o'tkazuvchanligi 0,8 W/(m·K). Ichkari 20 °C, tashqari 0 °C. Har sekundda qancha issiqlik chiqib ketadi (oyna sirtlari havo haroratida deb hisoblang)?",
             'Стекло площадью 1,5 м² и толщиной 4 мм, теплопроводность 0,8 Вт/(м·К). Внутри 20 °C, снаружи 0 °C. Сколько тепла уходит каждую секунду (поверхности стекла при температуре воздуха)?',
             'A window pane has area 1.5 m², thickness 4 mm and conductivity 0.8 W/(m·K). Inside is 20 °C, outside 0 °C. How much heat leaks per second (take the glass surfaces at the air temperatures)?'),
           ['P = κ·S·ΔT / d = 0,8 · 1,5 · 20 / 0,004', 'P = 6000 [W]'],
           L("P = 6 kW (shuning uchun ikki qavatli oyna kerak)", 'P = 6 кВт (поэтому нужно двойное остекление)', 'P = 6 kW (which is why double glazing matters)'), lambda: close(0.8 * 1.5 * 20 / 0.004, 6000)),
        EX(L("Gazda λ = 10⁻⁷ m, ⟨v⟩ = 450 m/s. Diffuziya koeffitsiyentini va bir sekunddagi to'qnashuvlar sonini toping.",
             'В газе λ = 10⁻⁷ м, ⟨v⟩ = 450 м/с. Найдите коэффициент диффузии и число столкновений за секунду.',
             'In a gas λ = 10⁻⁷ m and ⟨v⟩ = 450 m/s. Find the diffusion coefficient and the number of collisions per second.'),
           ['D = ⅓·⟨v⟩·λ = 450 · 10⁻⁷ / 3 = 1,5·10⁻⁵ [m²/s]', '⟨z⟩ = ⟨v⟩ / λ = 450 / 10⁻⁷ = 4,5·10⁹ [1/s]'],
           L('D = 1,5·10⁻⁵ m²/s, ⟨z⟩ = 4,5·10⁹ s⁻¹', 'D = 1,5·10⁻⁵ м²/с, ⟨z⟩ = 4,5·10⁹ с⁻¹', 'D = 1.5·10⁻⁵ m²/s, ⟨z⟩ = 4.5·10⁹ s⁻¹'), lambda: close(450 * 1e-7 / 3, 1.5e-5) and close(450 / 1e-7, 4.5e9)),
    ],
    [
        Q(L("Diffuziya qaysi kattalikning ko'chishi?", 'Диффузия — это перенос чего?', 'Diffusion carries:'),
          [L('Massa (modda)', 'Массы (вещества)', 'Mass (matter)'), L('Energiya', 'Энергии', 'Energy'), L('Impuls', 'Импульса', 'Momentum'), L('Zaryad', 'Заряда', 'Charge')], 0,
          L("Diffuziya — massa, issiqlik o'tkazuvchanlik — energiya, qovushqoqlik — impuls ko'chishi.", 'Диффузия — перенос массы, теплопроводность — энергии, вязкость — импульса.', 'Diffusion carries mass, heat conduction energy, viscosity momentum.')),
        Q(L("Harorat o'zgarmasa, bosim ortishi bilan λ:", 'При постоянной температуре с ростом давления λ:', 'At constant temperature, as the pressure rises λ:'),
          [L('kamayadi', 'уменьшается', 'drops'), L('ortadi', 'растёт', 'grows'), L("o'zgarmaydi", 'не меняется', 'stays the same'), L('avval ortib, keyin kamayadi', 'сначала растёт, потом падает', 'first grows, then drops')], 0,
          L("λ ∝ 1/n = kT/p.", 'λ ∝ 1/n = kT/p.', 'λ ∝ 1/n = kT/p.')),
        Q(L("Furye qonuni:", 'Закон Фурье:', 'Fourier’s law:'),
          [L('q = −κ·dT/dx', 'q = −κ·dT/dx', 'q = −κ·dT/dx'), L('J = −D·dn/dx', 'J = −D·dn/dx', 'J = −D·dn/dx'), L('F = η·S·dv/dz', 'F = η·S·dv/dz', 'F = η·S·dv/dz'), L('pV = νRT', 'pV = νRT', 'pV = νRT')], 0,
          L("Issiqlik oqimi harorat gradiyentiga proporsional.", 'Тепловой поток пропорционален градиенту температуры.', 'The heat flux is proportional to the temperature gradient.')),
        Q(L("Normal sharoitdagi havoda λ taxminan:", 'В воздухе при нормальных условиях λ примерно:', 'In air at standard conditions λ is about:'),
          [L('70 nm', '70 нм', '70 nm'), L('1 mm', '1 мм', '1 mm'), L('1 m', '1 м', '1 m'), L('0,1 nm', '0,1 нм', '0.1 nm')], 0,
          L("λ ≈ 7·10⁻⁸ m; molekula diametri esa ≈ 0,3–0,4 nm.", 'λ ≈ 7·10⁻⁸ м, а диаметр молекулы ≈ 0,3–0,4 нм.', 'λ ≈ 7·10⁻⁸ m, while a molecule is ≈ 0.3–0.4 nm across.')),
        Q(L("Atir hidi nega sekin tarqaladi, molekulalar esa tez uchadi?", 'Почему запах духов распространяется медленно, хотя молекулы летят быстро?', 'Why does a smell spread slowly though the molecules fly fast?'),
          [L("Molekulalar tez-tez to'qnashib, yo'nalishini o'zgartiradi", 'Молекулы часто сталкиваются и меняют направление', 'The molecules collide often and keep changing direction'),
           L('Havo ularni tortadi', 'Воздух их притягивает', 'Air attracts them'), L("Ular og'ir", 'Они тяжёлые', 'They are heavy'), L('Ular sekin uchadi', 'Они летят медленно', 'They fly slowly')], 0,
          L("Har bir to'qnashuvdan keyin yangi yo'nalish: molekula tasodifiy yo'l bilan siljiydi, masofa vaqtning ildiziga proporsional ortadi.", 'После каждого столкновения — новое направление: молекула блуждает, и расстояние растёт как корень из времени.', 'Each collision gives a new direction: the molecule random-walks, and the distance grows as the square root of time.')),
    ]))

# ------------------------------------------------------------------------------------------------- M11
TOPICS.append(T(
    'thermo', '🔥',
    L("Termodinamika qonunlari. Siklik jarayonlar. Entropiya", 'Законы термодинамики. Циклические процессы. Энтропия', 'The laws of thermodynamics. Cycles. Entropy'),
    L("Issiqlik dvigatellari — avtomobil, IES turbinasi, reaktiv dvigatel — issiqlikni ishga aylantiradi, muzlatkich va issiqlik nasosi esa ish hisobiga issiqlikni sovuqdan issiqqa uzatadi. "
      "Termodinamika qonunlari ular nimaga qodirligini va nimaga qodir emasligini aytadi: energiya yo'qdan paydo bo'lmaydi, issiqlikning hammasini ishga aylantirib bo'lmaydi, "
      "FIK Karno chegarasidan oshmaydi. Kompyuter protsessorining qizishi va ma'lumotni o'chirishning minimal energiyasi ham shu qonunlar bilan bog'liq.",
      'Тепловые двигатели — автомобиль, турбина ТЭС, реактивный двигатель — превращают теплоту в работу, а холодильник и тепловой насос за счёт работы переносят теплоту от холодного к горячему. '
      'Законы термодинамики говорят, что они могут и чего не могут: энергия не берётся из ничего, всю теплоту превратить в работу нельзя, КПД не превышает предела Карно. '
      'Нагрев процессора и минимальная энергия стирания информации тоже связаны с этими законами.',
      'Heat engines (a car engine, a power-station turbine, a jet engine) turn heat into work, while a refrigerator or heat pump uses work to move heat from cold to hot. '
      'The laws of thermodynamics say what they can and cannot do: energy does not come from nothing, not all heat can become work, and no efficiency beats the Carnot limit. '
      'Even a processor heating up and the least energy needed to erase a bit of information are tied to these laws.'),
    [
        (L("Ichki energiya, ish va issiqlik", 'Внутренняя энергия, работа и теплота', 'Internal energy, work and heat'),
         L("Ichki energiya U — barcha molekulalar harakati va o'zaro ta'siri energiyasi; ideal gazda U = (i/2)·νRT. U ikki yo'l bilan o'zgaradi: ish bajarish (gaz kengayganda A = ∫p·dV) "
           "va issiqlik uzatish Q. Issiqlik va ish — energiya almashish usullari, tizimning holat funksiyasi emas: ular jarayonga bog'liq.",
           'Внутренняя энергия U — энергия движения и взаимодействия всех молекул; у идеального газа U = (i/2)·νRT. U меняется двумя путями: совершением работы (при расширении газа A = ∫p·dV) '
           'и теплопередачей Q. Теплота и работа — способы обмена энергией, а не функции состояния: они зависят от процесса.',
           'Internal energy U is the energy of the motion and interaction of all the molecules; for an ideal gas U = (i/2)·νRT. U changes in two ways: by work (an expanding gas does A = ∫p·dV) '
           'and by heat transfer Q. Heat and work are ways of exchanging energy, not properties of the state: they depend on the process.')),
        (L("Termodinamikaning birinchi qonuni", 'Первое начало термодинамики', 'The first law'),
         L("Tizimga berilgan issiqlik uning ichki energiyasini oshirishga va tashqi kuchlarga qarshi ish bajarishga sarflanadi: Q = ΔU + A. Bu energiyaning saqlanish qonuni. "
           "Natija: tashqaridan energiya olmay ishlaydigan dvigatel (birinchi tur abadiy dvigatel) bo'lishi mumkin emas.",
           'Переданная системе теплота идёт на увеличение её внутренней энергии и на работу против внешних сил: Q = ΔU + A. Это закон сохранения энергии. '
           'Следствие: невозможен двигатель, работающий без притока энергии извне (вечный двигатель первого рода).',
           'Heat given to a system goes into raising its internal energy and into work against outside forces: Q = ΔU + A. This is the conservation of energy. '
           'Consequently an engine that works without any energy from outside (a perpetual-motion machine of the first kind) is impossible.')),
        (L("Siklik jarayonlar va Karno sikli", 'Циклы и цикл Карно', 'Cycles and the Carnot cycle'),
         L("Dvigatel siklda ishlaydi: ishchi jism isitgichdan Q₁ oladi, A ish bajaradi va sovutgichga Q₂ beradi; siklda ΔU = 0, A = Q₁ − Q₂ — p–V diagrammadagi yopiq egri chiziq yuzasi. "
           "FIK η = A/Q₁ = 1 − Q₂/Q₁. S. Karno (1824) ko'rsatdiki, T₁ va T₂ haroratlar orasida eng yuqori FIK ikki izoterma va ikki adiabatadan iborat qaytar siklda: η = 1 − T₂/T₁.",
           'Двигатель работает циклически: рабочее тело получает от нагревателя Q₁, совершает работу A и отдаёт холодильнику Q₂; за цикл ΔU = 0, A = Q₁ − Q₂ — площадь замкнутой кривой на p–V диаграмме. '
           'КПД η = A/Q₁ = 1 − Q₂/Q₁. С. Карно (1824) показал, что между температурами T₁ и T₂ наибольший КПД у обратимого цикла из двух изотерм и двух адиабат: η = 1 − T₂/T₁.',
           'An engine works in a cycle: the working body takes Q₁ from the heater, does work A and gives Q₂ to the cooler; over a cycle ΔU = 0 and A = Q₁ − Q₂, the area inside the loop on the p–V diagram. '
           'The efficiency is η = A/Q₁ = 1 − Q₂/Q₁. S. Carnot (1824) showed that between temperatures T₁ and T₂ the highest efficiency belongs to a reversible cycle of two isotherms and two adiabats: η = 1 − T₂/T₁.')),
        (L("Termodinamikaning ikkinchi qonuni", 'Второе начало термодинамики', 'The second law'),
         L("Klauzius ta'rifi: issiqlik o'z-o'zidan sovuq jismdan issiq jismga o'tmaydi. Kelvin–Plank ta'rifi: birdan-bir natijasi isitgichdan olingan issiqlikning hammasini ishga aylantirish bo'lgan jarayon mumkin emas. "
           "Muzlatkich issiqlikni sovuqdan issiqqa uzatadi, lekin buning uchun tashqi ish sarflaydi: Q₁ = Q₂ + A.",
           'Формулировка Клаузиуса: теплота сама собой не переходит от холодного тела к горячему. Формулировка Кельвина — Планка: невозможен процесс, единственный результат которого — превращение всей полученной от нагревателя теплоты в работу. '
           'Холодильник переносит теплоту от холодного к горячему, но затрачивает на это внешнюю работу: Q₁ = Q₂ + A.',
           'Clausius: heat does not flow by itself from a cold body to a hot one. Kelvin–Planck: no process can have as its only result turning all the heat taken from a heater into work. '
           'A refrigerator moves heat from cold to hot, but only by spending outside work: Q₁ = Q₂ + A.')),
        (L("Entropiya", 'Энтропия', 'Entropy'),
         L("R. Klauzius (1865) entropiya S ni kiritdi: qaytar jarayonda dS = δQ/T (J/K). Yopiq tizimda entropiya kamaymaydi: ΔS ≥ 0 — qaytmas jarayonlarda ortadi. "
           "Bolsman talqini: S = k·ln W, W — holatning mikroholatlar soni (tartibsizlik o'lchovi). Uchinchi qonun (Nernst): T → 0 K da S → 0, absolyut nolga yetib bo'lmaydi.",
           'Р. Клаузиус (1865) ввёл энтропию S: в обратимом процессе dS = δQ/T (Дж/К). В замкнутой системе энтропия не убывает: ΔS ≥ 0 — в необратимых процессах растёт. '
           'Толкование Больцмана: S = k·ln W, W — число микросостояний (мера беспорядка). Третье начало (Нернст): при T → 0 К S → 0, абсолютный нуль недостижим.',
           'R. Clausius (1865) introduced entropy S: in a reversible process dS = δQ/T (J/K). In a closed system entropy never decreases: ΔS ≥ 0, and it grows in irreversible processes. '
           'Boltzmann’s reading: S = k·ln W, where W is the number of microstates (a measure of disorder). The third law (Nernst): as T → 0 K, S → 0, and absolute zero cannot be reached.')),
    ],
    PAGE('η = 1 − T₂ / T₁',
         [('η', L('foydali ish koeffitsiyenti', 'коэффициент полезного действия', 'efficiency')), ('T₁', L('isitgich harorati, K', 'температура нагревателя, К', 'heater temperature, K')),
          ('T₂', L('sovutgich harorati, K', 'температура холодильника, К', 'cooler temperature, K')), ('Q₁, Q₂', L('olingan va berilgan issiqlik, J', 'полученная и отданная теплота, Дж', 'heat taken and given, J'))],
         L("Isitgich 500 K, sovutgich 300 K. Ideal dvigatel isitgichdan 1000 J oldi. U eng ko'pi bilan qancha ish bajaradi?",
           'Нагреватель 500 К, холодильник 300 К. Идеальный двигатель получил от нагревателя 1000 Дж. Какую наибольшую работу он совершит?',
           'The heater is at 500 K and the cooler at 300 K. An ideal engine takes 1000 J from the heater. What is the most work it can do?'),
         [L('1000 J', '1000 Дж', '1000 J'), L('400 J', '400 Дж', '400 J'), L('600 J', '600 Дж', '600 J')], 1,
         L("η = 1 − 300/500 = 0,4: A = 0,4 · 1000 = 400 J; qolgan 600 J sovutgichga ketadi.",
           'η = 1 − 300/500 = 0,4: A = 0,4 · 1000 = 400 Дж; остальные 600 Дж уходят холодильнику.',
           'η = 1 − 300/500 = 0.4: A = 0.4 · 1000 = 400 J; the other 600 J goes to the cooler.')),
    LAB('engine', [
        ST(L('Birinchi qonun', 'Первое начало', 'The first law'),
           L("Silindr isitgichda turibdi. Unga Q issiqlik kirmoqda (qizil strelka): gaz qiziydi (ichki energiya ortadi) va kengayib, porshenni ko'taradi (ish bajaradi).",
             'Цилиндр стоит на нагревателе. В него входит теплота Q (красная стрелка): газ нагревается (растёт внутренняя энергия) и, расширяясь, поднимает поршень (совершает работу).',
             'The cylinder stands on the heater. Heat Q flows in (red arrow): the gas warms up (its internal energy grows) and, expanding, lifts the piston (it does work).'),
           f='Q = ΔU + A'),
        ST(L('Siklda ishlaydigan dvigatel', 'Двигатель работает циклом', 'An engine works in cycles'),
           L("Porshen shatun orqali maxovikni aylantiradi. Silindr navbatma-navbat isitgich va sovutgichga o'tadi. Kartochkada sikl: yopiq egri chiziq ichidagi yashil yuza — bir siklda bajarilgan ish.",
             'Поршень через шатун вращает маховик. Цилиндр поочерёдно переходит на нагреватель и холодильник. На карточке цикл: зелёная площадь внутри замкнутой кривой — работа за цикл.',
             'The piston turns the flywheel through a connecting rod. The cylinder moves in turn to the heater and to the cooler. On the card the green area inside the loop is the work per cycle.'),
           f='A = ∮ p·dV'),
        ST(L('Karno sikli', 'Цикл Карно', 'The Carnot cycle'),
           L("1→2: isitgichda izotermik kengayish (Q₁ olinadi); 2→3: izolyatsiyada adiabatik kengayish, gaz soviydi; 3→4: sovutgichda izotermik siqilish (Q₂ beriladi); 4→1: adiabatik siqilish.",
             '1→2: изотермическое расширение на нагревателе (получена Q₁); 2→3: адиабатное расширение на изоляторе, газ остывает; 3→4: изотермическое сжатие на холодильнике (отдана Q₂); 4→1: адиабатное сжатие.',
             '1→2: isothermal expansion on the heater (Q₁ taken in); 2→3: adiabatic expansion on the insulator as the gas cools; 3→4: isothermal compression on the cooler (Q₂ given out); 4→1: adiabatic compression.'),
           f='T₁ → T₂ → T₁'),
        ST(L('Foydali ish koeffitsiyenti', 'КПД', 'Efficiency'),
           L("Strelkalar issiqlik oqimini ko'rsatadi: Q₁ kiradi, uning bir qismi ish A ga aylanadi, qolgani Q₂ sovutgichga ketadi. T₁ = 500 K, T₂ = 300 K da η = 40 %.",
             'Стрелки показывают поток энергии: входит Q₁, часть превращается в работу A, остаток Q₂ уходит холодильнику. При T₁ = 500 К, T₂ = 300 К η = 40 %.',
             'The arrows show the energy flow: Q₁ comes in, part becomes work A, and the rest, Q₂, goes to the cooler. With T₁ = 500 K and T₂ = 300 K, η = 40 %.'),
           f='η = A / Q₁ = 1 − T₂ / T₁'),
        ST(L('Muzlatkich', 'Холодильник', 'A refrigerator'),
           L("Sikl teskari yo'nalishda: maxovik tashqaridan aylantiriladi (ish sarflanadi), issiqlik sovutgichdan olinib, isitgichga beriladi. O'z-o'zidan bunday bo'lmaydi — ikkinchi qonun.",
             'Цикл в обратную сторону: маховик вращают извне (затрачивается работа), теплота отбирается у холодного тела и отдаётся горячему. Сама собой так не бывает — второе начало.',
             'The cycle runs backwards: the flywheel is driven from outside (work is spent), and heat is taken from the cold body and given to the hot one. This never happens by itself: the second law.'),
           f='Q₁ = Q₂ + A'),
        ST(L('Entropiya', 'Энтропия', 'Entropy'),
           L("T–S diagrammada Karno sikli to'g'ri to'rtburchak: izotermalar — gorizontal, adiabatalar (S = const) — vertikal chiziqlar. To'rtburchak yuzasi — siklning ishi.",
             'На T–S диаграмме цикл Карно — прямоугольник: изотермы горизонтальны, адиабаты (S = const) вертикальны. Площадь прямоугольника — работа цикла.',
             'On the T–S diagram the Carnot cycle is a rectangle: the isotherms are horizontal and the adiabats (S = const) vertical. Its area is the work of the cycle.'),
           f='ΔS = Q / T'),
    ]),
    [
        EX(L("Avtomobil dvigateli bir siklda 2,5 kJ issiqlik olib, 1,75 kJ ni chiqarib yuboradi. Siklning ishi va FIK ni toping.",
             'Двигатель автомобиля за цикл получает 2,5 кДж теплоты и отдаёт 1,75 кДж. Найдите работу за цикл и КПД.',
             'A car engine takes in 2.5 kJ of heat per cycle and gives out 1.75 kJ. Find the work per cycle and the efficiency.'),
           ['A = Q₁ − Q₂ = 2,5 − 1,75 = 0,75 [kJ]', 'η = A / Q₁ = 0,75 / 2,5 = 0,3'],
           L('A = 750 J, η = 30 %', 'A = 750 Дж, η = 30 %', 'A = 750 J, η = 30 %'), lambda: close(2.5 - 1.75, 0.75) and close(0.75 / 2.5, 0.3)),
        EX(L("IES bug' turbinasi: bug' 540 °C, kondensator 30 °C. Karno bo'yicha eng yuqori FIK qancha?",
             'Паровая турбина ТЭС: пар 540 °C, конденсатор 30 °C. Каков наибольший КПД по Карно?',
             'A power-station steam turbine: steam at 540 °C, condenser at 30 °C. What is the highest Carnot efficiency?'),
           ['T₁ = 813 [K],  T₂ = 303 [K]', 'η = 1 − 303 / 813 ≈ 0,627'],
           L("η ≈ 63 % (amalda ≈ 40 %)", 'η ≈ 63 % (на практике ≈ 40 %)', 'η ≈ 63 % (in practice ≈ 40 %)'), lambda: close(1 - 303 / 813, 0.627, 1e-3)),
        EX(L("0 °C dagi 1 kg muz eritildi (erish issiqligi 334 kJ/kg). Muz entropiyasi qanchaga ortadi?",
             'Расплавили 1 кг льда при 0 °C (теплота плавления 334 кДж/кг). На сколько выросла энтропия?',
             'One kilogram of ice at 0 °C melts (latent heat 334 kJ/kg). By how much does its entropy grow?'),
           ['T = 273 [K] = const', 'ΔS = Q / T = 334 000 / 273 ≈ 1223 [J/K]'],
           L('ΔS ≈ 1,22 kJ/K', 'ΔS ≈ 1,22 кДж/К', 'ΔS ≈ 1.22 kJ/K'), lambda: close(334000 / 273, 1223, 1e-3)),
    ],
    [
        Q(L("Termodinamikaning birinchi qonuni:", 'Первое начало термодинамики:', 'The first law of thermodynamics:'),
          [L('Q = ΔU + A', 'Q = ΔU + A', 'Q = ΔU + A'), L('η = 1 − T₂/T₁', 'η = 1 − T₂/T₁', 'η = 1 − T₂/T₁'), L('ΔS ≥ 0', 'ΔS ≥ 0', 'ΔS ≥ 0'), L('pV = νRT', 'pV = νRT', 'pV = νRT')], 0,
          L("Issiqlik ichki energiya o'zgarishi va ishga sarflanadi.", 'Теплота идёт на изменение внутренней энергии и на работу.', 'Heat goes into the change of internal energy and into work.')),
        Q(L("Karno siklida qanday jarayonlar bor?", 'Из каких процессов состоит цикл Карно?', 'What processes make up the Carnot cycle?'),
          [L('Ikki izoterma, ikki adiabata', 'Две изотермы и две адиабаты', 'Two isotherms and two adiabats'), L('Ikki izoxora, ikki izobara', 'Две изохоры и две изобары', 'Two isochores and two isobars'),
           L('To\'rtta izoterma', 'Четыре изотермы', 'Four isotherms'), L('Izobara va izoxora', 'Изобара и изохора', 'An isobar and an isochore')], 0,
          L("Issiqlik faqat T₁ va T₂ da almashiladi, oraliqda — adiabatalar.", 'Теплообмен только при T₁ и T₂, между ними — адиабаты.', 'Heat is exchanged only at T₁ and T₂; in between are adiabats.')),
        Q(L("FIK 100 % bo'lgan issiqlik dvigateli:", 'Тепловой двигатель с КПД 100 %:', 'A heat engine with 100 % efficiency:'),
          [L("mumkin emas (ikkinchi qonun)", 'невозможен (второе начало)', 'is impossible (the second law)'), L('Karno sikli bilan mumkin', 'возможен с циклом Карно', 'is possible with a Carnot cycle'),
           L('yaxshi moylansa mumkin', 'возможен при хорошей смазке', 'is possible with good lubrication'), L('faqat vakuumda mumkin', 'возможен только в вакууме', 'only works in a vacuum')], 0,
          L("η = 1 − T₂/T₁ < 1, chunki T₂ > 0 K.", 'η = 1 − T₂/T₁ < 1, так как T₂ > 0 К.', 'η = 1 − T₂/T₁ < 1 because T₂ > 0 K.')),
        Q(L("Yopiq tizimda qaytmas jarayonda entropiya:", 'В замкнутой системе при необратимом процессе энтропия:', 'In a closed system, in an irreversible process the entropy:'),
          [L('ortadi', 'растёт', 'grows'), L('kamayadi', 'убывает', 'drops'), L("o'zgarmaydi", 'не меняется', 'stays the same'), L('nolga tushadi', 'становится нулём', 'goes to zero')], 0,
          L("Ikkinchi qonun: ΔS > 0 qaytmas, ΔS = 0 qaytar jarayonlarda.", 'Второе начало: ΔS > 0 в необратимых, ΔS = 0 в обратимых процессах.', 'The second law: ΔS > 0 for irreversible and ΔS = 0 for reversible processes.')),
        Q(L("Entropiyaning birligi:", 'Единица энтропии:', 'The unit of entropy is:'),
          [L('J/K', 'Дж/К', 'J/K'), L('J', 'Дж', 'J'), L('K', 'К', 'K'), L('W/K', 'Вт/К', 'W/K')], 0,
          L("dS = δQ/T: joul kelvinga.", 'dS = δQ/T: джоуль на кельвин.', 'dS = δQ/T: joules per kelvin.')),
    ]))

# ------------------------------------------------------------------------------------------------- M12
TOPICS.append(T(
    'iso', '🧪',
    L("Termodinamikaning birinchi qonunini izojarayonlarga qo'llash", 'Применение первого начала термодинамики к изопроцессам', 'The first law applied to isoprocesses'),
    L("Dizel dvigatelida havo shunchalik tez siqiladiki, u qizib ketadi va yoqilg'i o'zi alangalanadi; velosiped nasosining qizishi, purkagich (aerozol) baloni sovushi — "
      "bularning hammasi adiabatik jarayonlar. Izoxorik, izobarik, izotermik va adiabatik jarayonlarda birinchi qonun Q = ΔU + A turli ko'rinish oladi; "
      "bu mavzuda ularning har birida issiqlik, ichki energiya va ish qanday taqsimlanishi, gaz issiqlik sig'imi va Puasson tenglamasi o'rganiladi.",
      'В дизеле воздух сжимают так быстро, что он раскаляется и топливо воспламеняется само; нагрев велосипедного насоса, охлаждение баллончика аэрозоля — '
      'всё это адиабатные процессы. В изохорном, изобарном, изотермическом и адиабатном процессах первое начало Q = ΔU + A принимает разный вид; '
      'в теме: как в каждом из них делятся теплота, внутренняя энергия и работа, теплоёмкость газа и уравнение Пуассона.',
      'In a diesel engine air is squeezed so fast that it gets hot enough to ignite the fuel; a bicycle pump warming up and an aerosol can cooling are adiabatic processes too. '
      'In isochoric, isobaric, isothermal and adiabatic processes the first law Q = ΔU + A takes different forms; this topic shows how heat, internal energy and work are shared '
      'in each, the heat capacities of a gas and Poisson’s equation.'),
    [
        (L("Gazning issiqlik sig'imi", 'Теплоёмкость газа', 'Heat capacity of a gas'),
         L("Molyar issiqlik sig'imi C = δQ/(ν·dT) jarayonga bog'liq. O'zgarmas hajmda C_V = (i/2)·R, o'zgarmas bosimda C_p = C_V + R (Mayer tenglamasi). "
           "Nisbat γ = C_p/C_V = (i + 2)/i: bir atomli gazda 5/3, ikki atomlida (havo) 7/5 = 1,4.",
           'Молярная теплоёмкость C = δQ/(ν·dT) зависит от процесса. При постоянном объёме C_V = (i/2)·R, при постоянном давлении C_p = C_V + R (уравнение Майера). '
           'Отношение γ = C_p/C_V = (i + 2)/i: у одноатомного газа 5/3, у двухатомного (воздух) 7/5 = 1,4.',
           'The molar heat capacity C = δQ/(ν·dT) depends on the process. At constant volume C_V = (i/2)·R; at constant pressure C_p = C_V + R (Mayer’s relation). '
           'The ratio γ = C_p/C_V = (i + 2)/i: 5/3 for a monatomic gas, 7/5 = 1.4 for a diatomic one such as air.')),
        (L("Izoxorik jarayon (V = const)", 'Изохорный процесс (V = const)', 'Isochoric process (V = const)'),
         L("Hajm o'zgarmaydi — ish bajarilmaydi: A = 0. Hamma issiqlik ichki energiyaga ketadi: Q = ΔU = ν·C_V·ΔT. Bosim haroratga proporsional: p/T = const. "
           "p–V diagrammada — vertikal chiziq.",
           'Объём не меняется — работа не совершается: A = 0. Вся теплота идёт на внутреннюю энергию: Q = ΔU = ν·C_V·ΔT. Давление пропорционально температуре: p/T = const. '
           'На p–V диаграмме — вертикальная прямая.',
           'The volume does not change, so no work is done: A = 0. All the heat goes into internal energy: Q = ΔU = ν·C_V·ΔT. The pressure is proportional to the temperature: p/T = const. '
           'On the p–V diagram it is a vertical line.')),
        (L("Izobarik jarayon (p = const)", 'Изобарный процесс (p = const)', 'Isobaric process (p = const)'),
         L("Gaz kengayib ish bajaradi: A = p·ΔV = ν·R·ΔT. Issiqlik Q = ν·C_p·ΔT ichki energiyaga va ishga bo'linadi: Q = ΔU + pΔV. "
           "Shuning uchun gazni o'zgarmas bosimda isitish uchun o'zgarmas hajmdagidan ko'proq issiqlik kerak. p–V diagrammada — gorizontal chiziq.",
           'Газ расширяется и совершает работу: A = p·ΔV = ν·R·ΔT. Теплота Q = ν·C_p·ΔT делится между внутренней энергией и работой: Q = ΔU + pΔV. '
           'Поэтому для нагрева газа при постоянном давлении нужно больше теплоты, чем при постоянном объёме. На p–V диаграмме — горизонтальная прямая.',
           'The gas expands and does work: A = p·ΔV = ν·R·ΔT. The heat Q = ν·C_p·ΔT is split between internal energy and work: Q = ΔU + pΔV. '
           'That is why heating a gas at constant pressure takes more heat than at constant volume. On the p–V diagram it is a horizontal line.')),
        (L("Izotermik jarayon (T = const)", 'Изотермический процесс (T = const)', 'Isothermal process (T = const)'),
         L("Harorat o'zgarmaydi — ideal gazning ichki energiyasi ham: ΔU = 0. Olingan hamma issiqlik ishga aylanadi: Q = A = ν·R·T·ln(V₂/V₁). "
           "pV = const — p–V diagrammada giperbola. Amalda sekin jarayon, gaz termostat (suv vannasi) bilan issiqlik almashib turadi.",
           'Температура не меняется — внутренняя энергия идеального газа тоже: ΔU = 0. Вся полученная теплота превращается в работу: Q = A = ν·R·T·ln(V₂/V₁). '
           'pV = const — на p–V диаграмме гипербола. На практике это медленный процесс, газ обменивается теплом с термостатом (водяной баней).',
           'The temperature, and so the ideal gas’s internal energy, does not change: ΔU = 0. All the heat taken in becomes work: Q = A = ν·R·T·ln(V₂/V₁). '
           'pV = const, a hyperbola on the p–V diagram. In practice it is a slow process in which the gas exchanges heat with a thermostat (a water bath).')),
        (L("Adiabatik jarayon (Q = 0)", 'Адиабатный процесс (Q = 0)', 'Adiabatic process (Q = 0)'),
         L("Issiqlik almashinmaydi (yaxshi izolyatsiya yoki juda tez jarayon): Q = 0, A = −ΔU. Siqilganda gaz qiziydi, kengayganda soviydi. "
           "Puasson tenglamasi: pV^γ = const, TV^(γ−1) = const. Adiabata izotermadan tikroq. Dizel dvigatelida havo ~16–20 marta siqilib, 500–700 °C gacha qiziydi.",
           'Теплообмена нет (хорошая изоляция или очень быстрый процесс): Q = 0, A = −ΔU. При сжатии газ нагревается, при расширении охлаждается. '
           'Уравнение Пуассона: pV^γ = const, TV^(γ−1) = const. Адиабата круче изотермы. В дизеле воздух сжимают в ~16–20 раз, и он нагревается до 500–700 °C.',
           'No heat is exchanged (good insulation or a very fast process): Q = 0 and A = −ΔU. Compressed, the gas heats up; expanding, it cools. '
           'Poisson’s equation: pV^γ = const, TV^(γ−1) = const. An adiabat is steeper than an isotherm. In a diesel engine air is compressed ~16–20 times and reaches 500–700 °C.')),
    ],
    PAGE('Q = ΔU + A',
         [('Q', L('olingan issiqlik, J', 'полученная теплота, Дж', 'heat taken in, J')), ('ΔU', L("ichki energiya o'zgarishi, J", 'изменение внутренней энергии, Дж', 'change of internal energy, J')),
          ('A', L('gaz bajargan ish, J', 'работа газа, Дж', 'work done by the gas, J')), ('γ', L('C_p / C_V (havo 1,4)', 'C_p / C_V (воздух 1,4)', 'C_p / C_V (air 1.4)'))],
         L("Qaysi jarayonda gazga berilgan hamma issiqlik ishga aylanadi?",
           'В каком процессе вся переданная газу теплота превращается в работу?',
           'In which process does all the heat given to the gas become work?'),
         [L('Izoxorik', 'Изохорном', 'Isochoric'), L('Izotermik', 'Изотермическом', 'Isothermal'), L('Adiabatik', 'Адиабатном', 'Adiabatic')], 1,
         L("T = const ⇒ ΔU = 0 ⇒ Q = A. Izoxorikda A = 0, adiabatikda Q = 0.",
           'T = const ⇒ ΔU = 0 ⇒ Q = A. В изохорном A = 0, в адиабатном Q = 0.',
           'T = const ⇒ ΔU = 0 ⇒ Q = A. In the isochoric process A = 0; in the adiabatic one Q = 0.')),
    LAB('isoproc', [
        ST(L('Izoxorik', 'Изохорный', 'Isochoric'),
           L("Porshen shtiftlar bilan qotirilgan, pastda gorelka. Gaz qiziydi (rangi qizaradi), bosim ortadi, porshen joyida: ish nolga teng, ustunlarda Q = ΔU.",
             'Поршень закреплён штифтами, снизу горелка. Газ нагревается (краснеет), давление растёт, поршень на месте: работа равна нулю, на столбиках Q = ΔU.',
             'Pins hold the piston and the burner is below. The gas warms (turns red) and its pressure rises while the piston stays put: the work is zero, and the bars show Q = ΔU.'),
           f='A = 0,  Q = ΔU'),
        ST(L('Izobarik', 'Изобарный', 'Isobaric'),
           L("Porshen erkin, ustida yuk — bosim o'zgarmas. Isitilgan gaz kengayadi, porshen ko'tariladi: issiqlik ichki energiyaga ham, ishga ham ketadi.",
             'Поршень свободен, на нём груз — давление постоянно. Нагретый газ расширяется, поршень поднимается: теплота идёт и на внутреннюю энергию, и на работу.',
             'The piston is free with a weight on it, so the pressure is constant. The heated gas expands and lifts the piston: the heat goes both into internal energy and into work.'),
           f='Q = ΔU + p·ΔV'),
        ST(L('Izotermik', 'Изотермический', 'Isothermal'),
           L("Silindr suv vannasida, harorat o'zgarmaydi. Porshen sekin tortiladi: gaz kengayadi, bosim kamayadi (giperbola), ΔU = 0, vannadan olingan issiqlik to'liq ishga aylanadi.",
             'Цилиндр в водяной бане, температура постоянна. Поршень медленно вытягивают: газ расширяется, давление падает (гипербола), ΔU = 0, теплота из бани целиком превращается в работу.',
             'The cylinder is in a water bath at constant temperature. The piston is pulled out slowly: the gas expands, the pressure falls along a hyperbola, ΔU = 0, and the heat from the bath all becomes work.'),
           f='ΔU = 0,  Q = A'),
        ST(L('Adiabatik', 'Адиабатный', 'Adiabatic'),
           L("Silindr ko'pik bilan o'ralgan — issiqlik almashinmaydi. Porshen tez bosiladi: tashqi ish gaz ichki energiyasiga aylanadi, gaz qiziydi. Egri chiziq izotermadan tik.",
             'Цилиндр обмотан пеной — теплообмена нет. Поршень быстро вдавливают: внешняя работа переходит во внутреннюю энергию, газ нагревается. Кривая круче изотермы.',
             'The cylinder is wrapped in foam, so no heat is exchanged. The piston is pushed in fast: the outside work becomes internal energy and the gas heats up. The curve is steeper than an isotherm.'),
           f='Q = 0,  p·Vᵞ = const'),
        ST(L('Taqqoslash', 'Сравнение', 'Comparison'),
           L("To'rt jarayon bir p–V diagrammada bitta boshlang'ich holatdan: vertikal izoxora, gorizontal izobara, giperbola izoterma va undan tikroq adiabata.",
             'Четыре процесса на одной p–V диаграмме из одного начального состояния: вертикальная изохора, горизонтальная изобара, гипербола-изотерма и более крутая адиабата.',
             'The four processes on one p–V diagram from the same start: a vertical isochore, a horizontal isobar, an isotherm hyperbola and the steeper adiabat.'),
           f='Q = ΔU + A'),
    ]),
    [
        EX(L("2 mol bir atomli gaz o'zgarmas hajmda 100 K ga isitildi. Qancha issiqlik kerak?",
             '2 моль одноатомного газа нагрели при постоянном объёме на 100 К. Сколько нужно теплоты?',
             'Two moles of a monatomic gas are heated by 100 K at constant volume. How much heat is needed?'),
           ['A = 0,  Q = ΔU = ν·(3/2)·R·ΔT', 'Q = 2 · 1,5 · 8,31 · 100 ≈ 2493 [J]'],
           L('Q ≈ 2,5 kJ', 'Q ≈ 2,5 кДж', 'Q ≈ 2.5 kJ'), lambda: close(2 * 1.5 * Rg * 100, 2494, 1e-3)),
        EX(L("Xuddi shu gazni o'zgarmas bosimda 100 K ga isitsak, qancha issiqlik kerak va gaz qancha ish bajaradi?",
             'Сколько теплоты нужно, чтобы нагреть тот же газ на 100 К при постоянном давлении, и какую работу он совершит?',
             'If the same gas is heated by 100 K at constant pressure, how much heat is needed and how much work does the gas do?'),
           ['A = ν·R·ΔT = 2 · 8,31 · 100 ≈ 1662 [J]', 'Q = ν·(5/2)·R·ΔT ≈ 4155 [J]'],
           L('A ≈ 1,66 kJ, Q ≈ 4,16 kJ', 'A ≈ 1,66 кДж, Q ≈ 4,16 кДж', 'A ≈ 1.66 kJ, Q ≈ 4.16 kJ'), lambda: close(2 * Rg * 100, 1663, 1e-3) and close(2 * 2.5 * Rg * 100, 4157, 1e-3)),
        EX(L("Dizel silindrida havo (γ = 1,4) 27 °C dan adiabatik ravishda 16 marta siqildi. Oxirgi harorat qancha?",
             'В цилиндре дизеля воздух (γ = 1,4) при 27 °C адиабатно сжали в 16 раз. Какой стала температура?',
             'In a diesel cylinder air (γ = 1.4) at 27 °C is compressed adiabatically 16 times. What is its final temperature?'),
           ['T₁V₁^(γ−1) = T₂V₂^(γ−1)  ⇒  T₂ = T₁ · 16^0,4', 'T₂ = 300 · 3,03 ≈ 909 [K] ≈ 636 [°C]'],
           L('T₂ ≈ 909 K (636 °C)', 'T₂ ≈ 909 К (636 °C)', 'T₂ ≈ 909 K (636 °C)'), lambda: close(300 * 16 ** 0.4, 909, 1e-3)),
        EX(L("1 mol gaz 300 K da izotermik ravishda ikki marta kengaydi. Gaz bajargan ish va olingan issiqlikni toping.",
             '1 моль газа при 300 К изотермически расширился вдвое. Найдите работу газа и полученную теплоту.',
             'One mole of gas at 300 K expands isothermally to twice its volume. Find the work done and the heat taken in.'),
           ['A = ν·R·T·ln(V₂/V₁) = 8,31 · 300 · ln 2 ≈ 1728 [J]', 'ΔU = 0  ⇒  Q = A'],
           L('A = Q ≈ 1,73 kJ', 'A = Q ≈ 1,73 кДж', 'A = Q ≈ 1.73 kJ'), lambda: close(Rg * 300 * log(2), 1729, 1e-3)),
    ],
    [
        Q(L("Izoxorik jarayonda gaz bajargan ish:", 'Работа газа в изохорном процессе:', 'The work done by the gas in an isochoric process is:'),
          [L('Nolga teng', 'Равна нулю', 'Zero'), L('p·ΔV', 'p·ΔV', 'p·ΔV'), L('Q', 'Q', 'Q'), L('−ΔU', '−ΔU', '−ΔU')], 0,
          L("A = p·ΔV, ΔV = 0.", 'A = p·ΔV, ΔV = 0.', 'A = p·ΔV and ΔV = 0.')),
        Q(L("Adiabatik siqilishda gaz harorati:", 'Температура газа при адиабатном сжатии:', 'In an adiabatic compression the gas temperature:'),
          [L('ortadi', 'растёт', 'rises'), L('kamayadi', 'падает', 'falls'), L("o'zgarmaydi", 'не меняется', 'stays the same'), L('nolga tushadi', 'падает до нуля', 'drops to zero')], 0,
          L("Q = 0, tashqi ish ΔU ga ketadi: ichki energiya va harorat ortadi.", 'Q = 0, внешняя работа идёт на ΔU: внутренняя энергия и температура растут.', 'Q = 0, the outside work goes into ΔU, so the internal energy and temperature rise.')),
        Q(L("Havo uchun γ = C_p/C_V:", 'Для воздуха γ = C_p/C_V:', 'For air γ = C_p/C_V is:'),
          [L('1,4', '1,4', '1.4'), L('1,67', '1,67', '1.67'), L('1', '1', '1'), L('2', '2', '2')], 0,
          L("Ikki atomli gaz: i = 5, γ = 7/5.", 'Двухатомный газ: i = 5, γ = 7/5.', 'A diatomic gas: i = 5, γ = 7/5.')),
        Q(L("Mayer tenglamasi:", 'Уравнение Майера:', 'Mayer’s relation:'),
          [L('C_p = C_V + R', 'C_p = C_V + R', 'C_p = C_V + R'), L('C_p = C_V', 'C_p = C_V', 'C_p = C_V'), L('C_p = γR', 'C_p = γR', 'C_p = γR'), L('C_V = C_p + R', 'C_V = C_p + R', 'C_V = C_p + R')], 0,
          L("O'zgarmas bosimda qo'shimcha R·ΔT ish bajariladi.", 'При постоянном давлении совершается дополнительная работа R·ΔT.', 'At constant pressure an extra R·ΔT of work is done.')),
        Q(L("p–V diagrammada izobara:", 'Изобара на p–V диаграмме:', 'On the p–V diagram an isobar is:'),
          [L('gorizontal chiziq', 'горизонтальная прямая', 'a horizontal line'), L('vertikal chiziq', 'вертикальная прямая', 'a vertical line'), L('giperbola', 'гипербола', 'a hyperbola'), L('parabola', 'парабола', 'a parabola')], 0,
          L("p = const — gorizontal.", 'p = const — горизонтальная.', 'p = const is horizontal.')),
    ]))
