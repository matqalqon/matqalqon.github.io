# Fizika, semester 2, lectures M7-M12: dispersion and polarization, quantum optics, solids, semiconductors, contacts, the nucleus.
# Text (uz, ru, en); [unit] marks a unit the build localises. Every worked example has chk() (tests/check_physics.py).
# Each LAB has as many steps as its APP.n (app/physics/apps_quant.js).
from math import sqrt, pi, log, exp, cos, atan, degrees, radians
from content.physics.base import L, Q, ST, LAB, PAGE, EX, T, close

h, c0, e0, me, kB = 6.626e-34, 2.998e8, 1.602e-19, 9.109e-31, 1.381e-23
TOPICS = []

# ------------------------------------------------------------------------------------------------- M7
TOPICS.append(T(
    'disp', '🔺',
    L("Yorug'lik dispersiyasi, yutilishi va qutblanishi", 'Дисперсия, поглощение и поляризация света', 'Dispersion, absorption and polarization of light'),
    L("Kamalak, osmonning ko'kligi va quyosh botishining qizilligi, fotoapparatdagi qutblovchi filtr, 3D kino ko'zoynaklari, LCD ekranlar va optik tolada signal tarqalishi — "
      "bularning hammasi yorug'likning modda bilan o'zaro ta'siri. Sindirish ko'rsatkichi to'lqin uzunligiga bog'liq (dispersiya), modda yorug'likni yutadi va sochadi, "
      "ko'ndalang EM to'lqin esa qutblangan bo'lishi mumkin. Mavzuda normal va anomal dispersiya, yutilish va sochilish, qutblanish, Malyus va Bryuster qonunlari, "
      "ikki karra nur sindirish va qutblanish tekisligining burilishi o'rganiladi.",
      'Радуга, голубое небо и красный закат, поляризационный фильтр фотоаппарата, очки для 3D-кино, ЖК-экраны и распространение сигнала в оптоволокне — всё это '
      'взаимодействие света с веществом. Показатель преломления зависит от длины волны (дисперсия), вещество поглощает и рассеивает свет, а поперечная ЭМ волна может быть '
      'поляризована. В теме: нормальная и аномальная дисперсия, поглощение и рассеяние, поляризация, законы Малюса и Брюстера, двойное лучепреломление и вращение плоскости поляризации.',
      'A rainbow, the blue sky and the red sunset, a camera’s polarizing filter, 3D cinema glasses, LCD screens and signals in an optical fibre: all come from light meeting matter. '
      'The refractive index depends on the wavelength (dispersion), matter absorbs and scatters light, and a transverse EM wave can be polarized. This topic covers normal and anomalous '
      'dispersion, absorption and scattering, polarization, the laws of Malus and Brewster, double refraction and the rotation of the plane of polarization.'),
    [
        (L("Dispersiya", 'Дисперсия', 'Dispersion'),
         L("Dispersiya — sindirish ko'rsatkichining to'lqin uzunligiga bog'liqligi n = f(λ). I. Nyuton (1666) oq nurni prizmada spektrga ajratdi: binafsha nur ko'proq, qizil "
           "kamroq sinadi. Shaffof moddalarda λ kamayishi bilan n ortadi — normal dispersiya (Koshi formulasi n ≈ A + B/λ²). Yutilish chizig'i yaqinida n λ bilan ortishi mumkin — "
           "anomal dispersiya. Dispersiyani elektron nazariya tushuntiradi: atomdagi elektronlar EM to'lqin ta'sirida majburiy tebranadi.",
           'Дисперсия — зависимость показателя преломления от длины волны n = f(λ). И. Ньютон (1666) разложил белый свет призмой в спектр: фиолетовый преломляется сильнее, красный '
           'слабее. В прозрачных веществах с уменьшением λ n растёт — нормальная дисперсия (формула Коши n ≈ A + B/λ²). Вблизи линии поглощения n может расти с λ — '
           'аномальная дисперсия. Дисперсию объясняет электронная теория: электроны атомов совершают вынужденные колебания под действием ЭМ волны.',
           'Dispersion is the dependence of the refractive index on the wavelength, n = f(λ). I. Newton (1666) split white light with a prism: violet is bent more, red less. '
           'In transparent matter n grows as λ falls: normal dispersion (Cauchy’s formula n ≈ A + B/λ²). Near an absorption line n can grow with λ: anomalous dispersion. '
           'The electron theory explains it: the electrons of the atoms are driven into forced oscillation by the EM wave.')),
        (L("Yutilish va sochilish", 'Поглощение и рассеяние', 'Absorption and scattering'),
         L("Moddada yorug'lik intensivligi qalinlik bilan eksponenta bo'yicha kamayadi: I = I₀·exp(−αx) (Buger–Lambert–Ber qonuni), α — yutilish koeffitsienti. Mayda zarralar "
           "(molekulalar) yorug'likni sochadi; zarra λ dan ancha kichik bo'lsa, sochilgan intensivlik I ∝ 1/λ⁴ (Reley qonuni). Shu sababli osmon ko'k (ko'k nur 5–6 marta kuchliroq "
           "sochiladi), quyosh botayotganda esa qalin havo qatlamidan qizil-to'q sariq nur o'tadi.",
           'В веществе интенсивность света убывает с толщиной по экспоненте: I = I₀·exp(−αx) (закон Бугера — Ламберта — Бера), α — коэффициент поглощения. Мелкие частицы '
           '(молекулы) рассеивают свет; если частица намного меньше λ, интенсивность рассеянного света I ∝ 1/λ⁴ (закон Рэлея). Поэтому небо голубое (синий рассеивается в 5–6 раз '
           'сильнее), а на закате сквозь толстый слой воздуха проходит красно-оранжевый свет.',
           'In matter the intensity falls exponentially with thickness: I = I₀·exp(−αx) (the Bouguer–Lambert–Beer law), with α the absorption coefficient. Small particles (molecules) '
           'scatter light; for particles much smaller than λ the scattered intensity is I ∝ 1/λ⁴ (Rayleigh’s law). That is why the sky is blue (blue is scattered 5–6 times more) and '
           'why at sunset the long path through air lets the red-orange light through.')),
        (L("Qutblanish va Malyus qonuni", 'Поляризация и закон Малюса', 'Polarization and Malus’s law'),
         L("Tabiiy yorug'likda E vektori barcha yo'nalishlarda tebranadi. Polyarizator faqat bitta tekislikdagi tebranishni o'tkazadi — chiziqli qutblangan yorug'lik. Ikkinchi "
           "polyarizator (analizator) φ burchakka burilsa, o'tgan intensivlik I = I₀·cos²φ (E. Malyus, 1809); φ = 90° da yorug'lik o'tmaydi. Polyarizatordan tabiiy yorug'likning "
           "yarmi o'tadi. Qutblanish yorug'lik ko'ndalang to'lqin ekanini isbotlaydi.",
           'В естественном свете вектор E колеблется во всех направлениях. Поляризатор пропускает колебания только одной плоскости — линейно поляризованный свет. Если второй '
           'поляризатор (анализатор) повернуть на угол φ, прошедшая интенсивность I = I₀·cos²φ (Э. Малюс, 1809); при φ = 90° свет не проходит. Через поляризатор проходит половина '
           'естественного света. Поляризация доказывает, что свет — поперечная волна.',
           'In natural light the E vector swings in every direction. A polarizer passes the oscillation of one plane only: linearly polarized light. If a second polarizer (the analyzer) '
           'is turned through φ, the transmitted intensity is I = I₀·cos²φ (É. Malus, 1809); at φ = 90° no light passes. A polarizer passes half of natural light. '
           'Polarization proves that light is a transverse wave.')),
        (L("Bryuster qonuni", 'Закон Брюстера', 'Brewster’s law'),
         L("Dielektrik sirtidan qaytgan yorug'lik qisman qutblangan. tgθʙ = n₂/n₁ shartini qanoatlantiruvchi burchakda qaytgan nur to'liq qutblangan, qaytgan va singan nurlar "
           "o'zaro tik (D. Bryuster, 1815). Shisha (n = 1,5) uchun θʙ ≈ 56°, suv uchun ≈ 53°. Baliqchilar va haydovchilarning qutblovchi ko'zoynaklari suv va yo'ldan qaytgan "
           "yaltirashni shu tufayli so'ndiradi.",
           'Свет, отражённый от поверхности диэлектрика, частично поляризован. При угле, для которого tgθʙ = n₂/n₁, отражённый луч поляризован полностью, отражённый и преломлённый '
           'лучи взаимно перпендикулярны (Д. Брюстер, 1815). Для стекла (n = 1,5) θʙ ≈ 56°, для воды ≈ 53°. Поэтому поляризационные очки рыбаков и водителей гасят блики от воды и дороги.',
           'Light reflected from a dielectric is partly polarized. At the angle where tanθʙ = n₂/n₁ the reflected ray is fully polarized and the reflected and refracted rays are at '
           'right angles (D. Brewster, 1815). For glass (n = 1.5) θʙ ≈ 56°, for water ≈ 53°. That is why polarizing glasses for anglers and drivers kill the glare from water and roads.')),
        (L("Ikki karra nur sindirish va tekislik burilishi", 'Двойное лучепреломление и вращение плоскости', 'Double refraction and optical rotation'),
         L("Island shpati (kalsit) kristalida nur ikkiga ajraladi: oddiy (o) nur sinish qonuniga bo'ysunadi, g'ayrioddiy (e) nur bo'ysunmaydi; ikkalasi o'zaro tik tekisliklarda "
           "qutblangan (E. Bartolin, 1669). Kalsit uchun nₒ = 1,658, nₑ = 1,486. Ba'zi moddalar (kvars, shakar eritmasi) qutblanish tekisligini buradi: φ = α·d (eritmada φ = α·C·d) — "
           "shu bilan shakar miqdori o'lchanadi (saxarimetr). LCD ekranlar suyuq kristallning tekislikni burishi bilan ishlaydi.",
           'В кристалле исландского шпата (кальцита) луч раздваивается: обыкновенный (o) подчиняется закону преломления, необыкновенный (e) — нет; оба поляризованы во взаимно '
           'перпендикулярных плоскостях (Э. Бартолин, 1669). Для кальцита nₒ = 1,658, nₑ = 1,486. Некоторые вещества (кварц, раствор сахара) вращают плоскость поляризации: φ = α·d '
           '(в растворе φ = α·C·d) — так измеряют концентрацию сахара (сахариметр). ЖК-экраны работают на вращении плоскости жидким кристаллом.',
           'In a crystal of Iceland spar (calcite) a ray splits in two: the ordinary (o) ray obeys the law of refraction, the extraordinary (e) ray does not, and they are polarized in '
           'perpendicular planes (E. Bartholin, 1669). For calcite nₒ = 1.658 and nₑ = 1.486. Some substances (quartz, sugar solution) rotate the plane of polarization: φ = α·d '
           '(in a solution φ = α·C·d), which is how sugar is measured (a saccharimeter). LCD screens work by a liquid crystal rotating the plane.')),
    ],
    PAGE('I = I₀·cos²φ',
         [('I₀', L("analizatorga tushgan intensivlik", 'интенсивность перед анализатором', 'intensity before the analyzer')), ('φ', L("polyarizator va analizator o'qlari orasidagi burchak", 'угол между осями поляризатора и анализатора', 'angle between the two axes'))],
         L("Analizator 60° ga burildi. Undan qancha yorug'lik o'tadi?", 'Анализатор повернули на 60°. Какая доля света пройдёт?', 'The analyzer is turned through 60°. What fraction of the light passes?'),
         [L('chorak qismi', 'четверть', 'a quarter'), L('yarmi', 'половина', 'half'), L('hammasi', 'весь', 'all of it')], 0,
         L("cos²60° = (½)² = ¼.", 'cos²60° = (½)² = ¼.', 'cos²60° = (½)² = ¼.')),
    LAB('prism', [
        ST(L('Prizmada dispersiya', 'Дисперсия в призме', 'Dispersion in a prism'),
           L("Lampa oq nurni shisha prizmaga yuboradi. Har bir rang o'z burchagiga sinadi: binafsha eng ko'p, qizil eng kam — ekranda spektr. Kartochkada shishaning n(λ) egri chizig'i.",
             'Лампа посылает белый свет на стеклянную призму. Каждый цвет преломляется на свой угол: фиолетовый сильнее всех, красный слабее — на экране спектр. На карточке кривая n(λ) стекла.',
             'A lamp sends white light into a glass prism. Each colour bends by its own angle, violet most and red least, and a spectrum lands on the screen. The card shows the n(λ) curve of the glass.'),
           f='n = A + B/λ²'),
        ST(L('Yutilish va sochilish', 'Поглощение и рассеяние', 'Absorption and scattering'),
           L("Nur loyqa suvli idishdan o'tadi. Mayda zarralar ko'k nurni yon tomonga sochadi (ko'k nurlar), o'tib chiqqan nur esa to'q sariq rangga kiradi — osmon va quyosh botishi shunday.",
             'Луч проходит через сосуд с мутной водой. Мелкие частицы рассеивают синий свет вбок (синие лучи), а прошедший луч становится оранжевым — так небо и закат.',
             'The beam crosses a tank of cloudy water. Tiny particles scatter blue light sideways (the blue rays) and the beam that gets through turns orange: the sky and the sunset.'),
           f='I = I₀·exp(−αx),  I(soch.) ∝ 1/λ⁴'),
        ST(L('Polyarizator va analizator', 'Поляризатор и анализатор', 'Polarizer and analyzer'),
           L("Tabiiy nurda E strelkalari har tomonga aylanadi. Polyarizatordan keyin ular faqat vertikal tebranadi. Analizator aylanadi: o'qlar parallel bo'lganda ekran yorug', tik bo'lganda qorong'i.",
             'В естественном свете стрелки E вращаются во все стороны. После поляризатора они колеблются только вертикально. Анализатор вращается: при параллельных осях экран светлый, при перпендикулярных — тёмный.',
             'In natural light the E arrows point every way. After the polarizer they swing only vertically. The analyzer turns: with the axes parallel the screen is bright, at right angles dark.'),
           f='I = I₀·cos²φ'),
        ST(L('Bryuster burchagi', 'Угол Брюстера', 'Brewster’s angle'),
           L("Nur shisha plastinkaga Bryuster burchagida tushadi. Qaytgan nur to'liq qutblangan: ko'k nuqtalar — sahifa tekisligiga tik tebranish. Qaytgan va singan nurlar orasi 90°.",
             'Луч падает на стеклянную пластинку под углом Брюстера. Отражённый луч поляризован полностью: синие точки — колебания перпендикулярно плоскости страницы. Между отражённым и преломлённым лучами 90°.',
             'The beam meets a glass plate at Brewster’s angle. The reflected ray is fully polarized: the blue dots mark oscillation across the page. The reflected and refracted rays are 90° apart.'),
           f='tgθʙ = n'),
        ST(L('Kalsit: ikki karra sinish', 'Кальцит: двойное лучепреломление', 'Calcite: double refraction'),
           L("Qog'ozdagi bitta nuqta kalsit orqali ikkita bo'lib ko'rinadi: o-nur va e-nur. Kristall aylantirilsa, e-tasvir o-tasvir atrofida aylanadi.",
             'Одна точка на бумаге сквозь кальцит видна двумя: o-луч и e-луч. При вращении кристалла e-изображение обходит o-изображение по кругу.',
             'One dot on the paper looks like two through calcite: the o-ray and the e-ray. As the crystal turns, the e-image circles round the o-image.'),
           f='nₒ ≠ nₑ'),
    ]),
    [
        EX(L("Tabiiy yorug'lik ikki polyarizatordan o'tadi, ularning o'qlari orasi 45°. Boshlang'ich intensivlikning qancha qismi o'tadi?", 'Естественный свет проходит два поляризатора с углом 45° между осями. Какая доля исходной интенсивности пройдёт?',
             'Natural light passes two polarizers whose axes are 45° apart. What fraction of the original intensity gets through?'),
           ['I₁ = I₀/2', 'I₂ = I₁·cos²45° = I₀/2 · ½ = I₀/4'],
           L('25 %', '25 %', '25 %'), lambda: close(.5 * cos(radians(45)) ** 2, .25)),
        EX(L("Suv uchun (n = 1,33) Bryuster burchagini toping.", 'Найдите угол Брюстера для воды (n = 1,33).', 'Find Brewster’s angle for water (n = 1.33).'),
           ['tgθʙ = 1,33', 'θʙ ≈ 53,1°'],
           L('θʙ ≈ 53°', 'θʙ ≈ 53°', 'θʙ ≈ 53°'), lambda: close(degrees(atan(1.33)), 53.06, 1e-3)),
        EX(L("Reley qonuni: ko'k (450 nm) nur qizildan (700 nm) necha marta kuchli sochiladi?", 'Закон Рэлея: во сколько раз синий (450 нм) рассеивается сильнее красного (700 нм)?',
             'Rayleigh’s law: how many times more is blue (450 nm) scattered than red (700 nm)?'),
           ['I₁/I₂ = (λ₂/λ₁)⁴ = (700/450)⁴', 'I₁/I₂ ≈ 5,9'],
           L('≈ 5,9 marta', '≈ в 5,9 раза', 'about 5.9 times'), lambda: close((700 / 450) ** 4, 5.85, 2e-3)),
        EX(L("Qalinligi 2 sm qatlam nurning 50 % ini o'tkazadi. Yutilish koeffitsientini toping.", 'Слой толщиной 2 см пропускает 50 % света. Найдите коэффициент поглощения.',
             'A 2 cm layer lets through 50 % of the light. Find the absorption coefficient.'),
           ['I/I₀ = exp(−α · 0,02) = 0,5', 'α = ln 2 / 0,02 ≈ 34,7 [1/m]'],
           L('α ≈ 35 m⁻¹', 'α ≈ 35 м⁻¹', 'α ≈ 35 m⁻¹'), lambda: close(log(2) / .02, 34.66, 1e-3)),
    ],
    [
        Q(L("Prizmada qaysi rang eng ko'p sinadi?", 'Какой цвет сильнее всех преломляется в призме?', 'Which colour does a prism bend most?'),
          [L('binafsha', 'фиолетовый', 'violet'), L('qizil', 'красный', 'red'), L('yashil', 'зелёный', 'green'), L('hammasi bir xil', 'все одинаково', 'all the same')], 0,
          L("Normal dispersiyada n λ kamayishi bilan ortadi.", 'При нормальной дисперсии n растёт с уменьшением λ.', 'With normal dispersion n grows as λ falls.')),
        Q(L("Osmon nega ko'k?", 'Почему небо голубое?', 'Why is the sky blue?'),
          [L("qisqa to'lqinlar kuchliroq sochiladi", 'короткие волны рассеиваются сильнее', 'short waves scatter more'), L('havo ko\'k rangli', 'воздух синего цвета', 'air is blue'), L('okean aksi', 'отражение океана', 'it reflects the ocean'), L('ozon yutadi', 'поглощение озоном', 'ozone absorbs')], 0,
          L("Reley: I ∝ 1/λ⁴.", 'Рэлей: I ∝ 1/λ⁴.', 'Rayleigh: I ∝ 1/λ⁴.')),
        Q(L("O'qlari tik ikki polyarizator orqali:", 'Через два поляризатора со скрещёнными осями:', 'Through two crossed polarizers:'),
          [L("yorug'lik o'tmaydi", 'свет не проходит', 'no light passes'), L('yarmi o\'tadi', 'проходит половина', 'half passes'), L('hammasi o\'tadi', 'проходит весь', 'all passes'), L('chorak o\'tadi', 'проходит четверть', 'a quarter passes')], 0,
          L("cos²90° = 0.", 'cos²90° = 0.', 'cos²90° = 0.')),
        Q(L("Qutblanish yorug'lik haqida nimani isbotlaydi?", 'Что доказывает поляризация о свете?', 'What does polarization prove about light?'),
          [L("ko'ndalang to'lqin ekanini", 'что это поперечная волна', 'that it is a transverse wave'), L("bo'ylama to'lqin ekanini", 'что это продольная волна', 'that it is longitudinal'), L('zarra ekanini', 'что это частицы', 'that it is particles'), L('tezligini', 'её скорость', 'its speed')], 0,
          L("Bo'ylama to'lqinni qutblab bo'lmaydi.", 'Продольную волну нельзя поляризовать.', 'A longitudinal wave cannot be polarized.')),
        Q(L("Bryuster burchagida qaytgan va singan nurlar orasidagi burchak:", 'Угол между отражённым и преломлённым лучами при угле Брюстера:', 'At Brewster’s angle the reflected and refracted rays are:'),
          [L('90°', '90°', '90° apart'), L('45°', '45°', '45° apart'), L('0°', '0°', 'parallel'), L('180°', '180°', 'opposite')], 0,
          L("tgθʙ = n sharti shundan kelib chiqadi.", 'Из этого и следует tgθʙ = n.', 'That is where tanθʙ = n comes from.')),
    ]))

# ------------------------------------------------------------------------------------------------- M8
TOPICS.append(T(
    'qopt', '💡',
    L("Kvant optikasi. Atom tuzilishi", 'Квантовая оптика. Строение атома', 'Quantum optics. The structure of the atom'),
    L("Quyosh batareyasi, fotoaparat matritsasi, tungi ko'rish qurilmasi, pirometr va lazer — yorug'likning kvant tabiatiga tayanadi. XX asr boshida yorug'lik to'lqin bo'la turib "
      "porsiyalar (fotonlar) bilan chiqarilishi va yutilishi aniqlandi: M. Plank (1900) issiqlik nurlanishini, A. Eynshteyn (1905) fotoeffektni, A. Kompton (1923) rentgen sochilishini "
      "tushuntirdi; L. de Broyl (1924) zarralarning ham to'lqin xossasi borligini aytdi. Mavzuda issiqlik nurlanishi qonunlari, fotoeffekt, Kompton effekti, to'lqin-zarra dualizmi, "
      "vodorod spektri va Bor nazariyasi, kvant sonlari, Pauli prinsipi va Mendeleyev davriy sistemasi o'rganiladi.",
      'Солнечная батарея, матрица фотоаппарата, прибор ночного видения, пирометр и лазер опираются на квантовую природу света. В начале XX века выяснилось, что свет, будучи '
      'волной, испускается и поглощается порциями (фотонами): М. Планк (1900) объяснил тепловое излучение, А. Эйнштейн (1905) — фотоэффект, А. Комптон (1923) — рассеяние рентгена; '
      'Л. де Бройль (1924) приписал волновые свойства и частицам. В теме: законы теплового излучения, фотоэффект, эффект Комптона, корпускулярно-волновой дуализм, спектр водорода '
      'и теория Бора, квантовые числа, принцип Паули и периодическая система Менделеева.',
      'Solar cells, camera sensors, night-vision devices, pyrometers and lasers all rest on the quantum nature of light. Early in the 20th century it turned out that light, though a '
      'wave, is emitted and absorbed in portions (photons): M. Planck (1900) explained thermal radiation, A. Einstein (1905) the photoelectric effect, A. Compton (1923) the scattering '
      'of X-rays, and L. de Broglie (1924) gave particles wave properties too. This topic covers the laws of thermal radiation, the photoelectric and Compton effects, wave-particle '
      'duality, the hydrogen spectrum and Bohr’s theory, quantum numbers, the Pauli principle and Mendeleev’s periodic table.'),
    [
        (L("Issiqlik nurlanishi", 'Тепловое излучение', 'Thermal radiation'),
         L("Har qanday qizdirilgan jism EM to'lqin nurlaydi. Absolyut qora jism (modeli — kichik teshikli bo'shliq) tushgan nurni to'liq yutadi. Uning nurlanish qonunlari: "
           "Stefan–Bolsman R = σT⁴ (σ = 5,67·10⁻⁸ W/(m²·K⁴)) va Vin siljish qonuni λₘₐₓ = b/T (b = 2,898·10⁻³ m·K). Klassik fizika spektrni tushuntira olmadi; Plank energiya "
           "E = hν porsiyalar bilan chiqadi deb faraz qildi (h = 6,626·10⁻³⁴ J·s) va to'g'ri formulani oldi. Quyosh sirti ≈ 5800 K, λₘₐₓ ≈ 0,5 μm — ko'zimiz shu nurga moslashgan.",
           'Любое нагретое тело излучает ЭМ волны. Абсолютно чёрное тело (модель — полость с маленьким отверстием) поглощает весь падающий свет. Законы его излучения: '
           'Стефана — Больцмана R = σT⁴ (σ = 5,67·10⁻⁸ Вт/(м²·К⁴)) и закон смещения Вина λₘₐₓ = b/T (b = 2,898·10⁻³ м·К). Классическая физика не объяснила спектр; Планк предположил, '
           'что энергия испускается порциями E = hν (h = 6,626·10⁻³⁴ Дж·с), и получил верную формулу. Поверхность Солнца ≈ 5800 К, λₘₐₓ ≈ 0,5 мкм — наш глаз приспособлен к этому свету.',
           'Every hot body radiates EM waves. A black body (modelled by a cavity with a small hole) absorbs all light that falls on it. Its laws are Stefan–Boltzmann, R = σT⁴ '
           '(σ = 5.67·10⁻⁸ W/(m²·K⁴)), and Wien’s displacement law, λₘₐₓ = b/T (b = 2.898·10⁻³ m·K). Classical physics could not explain the spectrum; Planck assumed the energy is '
           'emitted in portions E = hν (h = 6.626·10⁻³⁴ J·s) and got the right formula. The Sun’s surface is ≈ 5800 K with λₘₐₓ ≈ 0.5 μm, the light our eyes are tuned to.')),
        (L("Fotoeffekt", 'Фотоэффект', 'The photoelectric effect'),
         L("Yorug'lik metalldan elektronlarni urib chiqaradi (G. Gers 1887, A. G. Stoletov 1888–1890 tajribalari). Qonunlari: elektronlar soni yorug'lik intensivligiga proporsional; "
           "ularning eng katta energiyasi intensivlikka emas, chastotaga bog'liq; ν₀ (qizil chegara) dan past chastotada fotoeffekt yo'q. Eynshteyn tenglamasi: hν = A + mv²/2, "
           "A — chiqish ishi; qizil chegara ν₀ = A/h. Fotoelement, quyosh batareyasi va CCD matritsa shu hodisaga asoslangan.",
           'Свет выбивает электроны из металла (опыты Г. Герца 1887, А. Г. Столетова 1888–1890). Законы: число электронов пропорционально интенсивности света; их наибольшая '
           'энергия зависит не от интенсивности, а от частоты; ниже частоты ν₀ (красная граница) фотоэффекта нет. Уравнение Эйнштейна: hν = A + mv²/2, A — работа выхода; '
           'красная граница ν₀ = A/h. На этом явлении основаны фотоэлемент, солнечная батарея и ПЗС-матрица.',
           'Light knocks electrons out of a metal (experiments by H. Hertz in 1887 and A. G. Stoletov in 1888–1890). The laws: the number of electrons is proportional to the intensity; '
           'their largest energy depends on the frequency, not the intensity; below the frequency ν₀ (the red limit) there is no effect. Einstein’s equation: hν = A + mv²/2, with A the work function; '
           'the red limit is ν₀ = A/h. Photocells, solar cells and CCD sensors are based on it.')),
        (L("Kompton effekti va dualizm", 'Эффект Комптона и дуализм', 'The Compton effect and duality'),
         L("Rentgen nuri erkin elektronda sochilganda to'lqin uzunligi ortadi: Δλ = λc·(1 − cosθ), λc = h/(mₑc) = 2,43 pm (A. Kompton, 1923). Bu foton va elektronning bilyard "
           "sharlaridek to'qnashuvi: foton impulsi p = h/λ. De Broyl gipotezasi: har qanday zarra to'lqin xossasiga ega, λ = h/p. Elektronlar difraksiyasi (K. Devisson va L. Jermer, 1927) "
           "buni tasdiqladi; elektron mikroskop shunga asoslangan. Elektronlar ikki tirqishdan birma-bir o'tganda ham ekranda interferensiya manzarasi asta-sekin yig'iladi.",
           'При рассеянии рентгеновского луча на свободном электроне длина волны растёт: Δλ = λc·(1 − cosθ), λc = h/(mₑc) = 2,43 пм (А. Комптон, 1923). Это столкновение фотона и '
           'электрона, как бильярдных шаров: импульс фотона p = h/λ. Гипотеза де Бройля: любая частица обладает волновыми свойствами, λ = h/p. Это подтвердила дифракция электронов '
           '(К. Дэвиссон и Л. Джермер, 1927); на этом основан электронный микроскоп. Даже когда электроны проходят две щели по одному, на экране постепенно складывается интерференционная картина.',
           'When an X-ray scatters off a free electron its wavelength grows: Δλ = λc·(1 − cosθ), λc = h/(mₑc) = 2.43 pm (A. Compton, 1923). It is a billiard-ball collision of a photon and '
           'an electron, the photon carrying momentum p = h/λ. De Broglie’s hypothesis: every particle has wave properties, λ = h/p. Electron diffraction (C. Davisson and L. Germer, 1927) '
           'confirmed it, and the electron microscope is built on it. Even electrons sent through two slits one at a time slowly build an interference pattern on the screen.')),
        (L("Vodorod spektri va Bor nazariyasi", 'Спектр водорода и теория Бора', 'The hydrogen spectrum and Bohr’s theory'),
         L("Siyrak vodorod faqat ma'lum chiziqlarni nurlaydi: 1/λ = R·(1/n² − 1/m²), R = 1,097·10⁷ m⁻¹ (Ridberg). n = 2 — Balmer seriyasi (ko'rinadigan: 656, 486, 434, 410 nm). "
           "N. Bor (1913) postulatlari: elektron faqat statsionar orbitalarda nurlanmay aylanadi, Eₙ = −13,6 eV/n²; bir orbitadan ikkinchisiga o'tishda foton chiqadi yoki yutiladi: "
           "hν = Eₘ − Eₙ. Birinchi orbita radiusi 0,053 nm.",
           'Разреженный водород излучает только определённые линии: 1/λ = R·(1/n² − 1/m²), R = 1,097·10⁷ м⁻¹ (Ридберг). n = 2 — серия Бальмера (видимая: 656, 486, 434, 410 нм). '
           'Постулаты Н. Бора (1913): электрон вращается без излучения только по стационарным орбитам, Eₙ = −13,6 эВ/n²; при переходе с орбиты на орбиту испускается или поглощается фотон: '
           'hν = Eₘ − Eₙ. Радиус первой орбиты 0,053 нм.',
           'Thin hydrogen emits only certain lines: 1/λ = R·(1/n² − 1/m²), R = 1.097·10⁷ m⁻¹ (Rydberg). n = 2 is the Balmer series (visible: 656, 486, 434, 410 nm). '
           'N. Bohr’s postulates (1913): the electron circles without radiating only on stationary orbits, Eₙ = −13.6 eV/n²; jumping between orbits it emits or absorbs a photon, '
           'hν = Eₘ − Eₙ. The first orbit has radius 0.053 nm.')),
        (L("Kvant sonlari, Pauli prinsipi, davriy sistema", 'Квантовые числа, принцип Паули, периодическая система', 'Quantum numbers, the Pauli principle, the periodic table'),
         L("Kvant mexanikasida atomdagi elektron holati to'rtta son bilan beriladi: bosh n = 1, 2, 3…; orbital l = 0…n−1 (s, p, d, f); magnit mₗ = −l…+l; spin mₛ = ±½. "
           "Pauli prinsipi (1925): atomda to'rtala kvant soni bir xil bo'lgan ikki elektron bo'lmaydi. Shuning uchun n-qobiqda ko'pi bilan 2n² elektron: 2, 8, 18, 32. Qobiqlarning "
           "to'lishi Mendeleyev davriy sistemasining (1869) tuzilishini tushuntiradi: davr — yangi qobiq, guruh — tashqi elektronlar soni.",
           'В квантовой механике состояние электрона в атоме задаётся четырьмя числами: главное n = 1, 2, 3…; орбитальное l = 0…n−1 (s, p, d, f); магнитное mₗ = −l…+l; спиновое mₛ = ±½. '
           'Принцип Паули (1925): в атоме не может быть двух электронов с одинаковыми четырьмя квантовыми числами. Поэтому в n-й оболочке не больше 2n² электронов: 2, 8, 18, 32. '
           'Заполнение оболочек объясняет строение периодической системы Менделеева (1869): период — новая оболочка, группа — число внешних электронов.',
           'In quantum mechanics an electron in an atom is described by four numbers: the principal n = 1, 2, 3…; the orbital l = 0…n−1 (s, p, d, f); the magnetic mₗ = −l…+l; the spin mₛ = ±½. '
           'The Pauli principle (1925): no two electrons in an atom share all four numbers. So shell n holds at most 2n² electrons: 2, 8, 18, 32. The filling of the shells explains '
           'Mendeleev’s periodic table (1869): a period is a new shell, a group the number of outer electrons.')),
    ],
    PAGE('hν = A + mv²/2',
         [('h', L('Plank doimiysi', 'постоянная Планка', 'Planck constant')), ('ν', L('yorug\'lik chastotasi', 'частота света', 'light frequency')), ('A', L('chiqish ishi', 'работа выхода', 'work function')), ('mv²/2', L('fotoelektron energiyasi', 'энергия фотоэлектрона', 'photoelectron energy'))],
         L("Qizil yorug'lik fotoeffekt bermadi. Yorqinligini 10 marta oshirsak nima bo'ladi?", 'Красный свет не вызвал фотоэффекта. Что будет, если увеличить яркость в 10 раз?',
           'Red light gives no photoelectric effect. What happens if it is made 10 times brighter?'),
         [L("baribir elektron chiqmaydi", 'электроны всё равно не вылетят', 'still no electrons'), L('elektronlar chiqadi', 'электроны вылетят', 'electrons fly out'), L('metall eriydi', 'металл расплавится', 'the metal melts')], 0,
         L("Har bir foton energiyasi hν < A bo'lib qolaveradi.", 'Энергия каждого фотона hν всё так же меньше A.', 'Each photon still has hν < A.')),
    LAB('photo', [
        ST(L('Qora jism nurlanishi', 'Излучение чёрного тела', 'Black-body radiation'),
           L("Pech qiziydi: rangi to'q qizildan oq-sariqqa o'tadi. Kartochkada Plank egri chiziqlari: harorat ortishi bilan cho'qqi qisqa to'lqinlar tomon siljiydi va juda tez balandlashadi.",
             'Печь нагревается: цвет меняется от тёмно-красного к бело-жёлтому. На карточке кривые Планка: с ростом температуры пик сдвигается к коротким волнам и очень быстро растёт.',
             'The oven heats up and glows from dark red to white-yellow. The card shows Planck’s curves: as the temperature rises the peak moves to shorter waves and grows very fast.'),
           f='λₘₐₓ = b/T,  R = σT⁴'),
        ST(L('Fotoeffekt', 'Фотоэффект', 'The photoelectric effect'),
           L("Ultrabinafsha fotonlar katodga tushib, elektronlarni urib chiqaradi. Elektronlar anodga uchadi, zanjirda tok paydo bo'ladi — mikroampermetr ko'rsatadi.",
             'Ультрафиолетовые фотоны падают на катод и выбивают электроны. Электроны летят к аноду, в цепи появляется ток — его показывает микроамперметр.',
             'Ultraviolet photons hit the cathode and knock out electrons. They fly to the anode and a current appears in the circuit, shown by the microammeter.'),
           f='hν = A + mv²/2'),
        ST(L('Qizil chegara', 'Красная граница', 'The red limit'),
           L("Yorug'lik rangi ultrabinafshadan qizilga o'zgaradi. Chegaradan past chastotada foton energiyasi chiqish ishidan kichik — elektron chiqmaydi, tok nolga tushadi. Kartochkada Eₖ(ν) to'g'ri chizig'i.",
             'Цвет света меняется от ультрафиолетового к красному. Ниже граничной частоты энергия фотона меньше работы выхода — электроны не вылетают, ток падает до нуля. На карточке прямая Eₖ(ν).',
             'The light changes from ultraviolet to red. Below the threshold the photon energy is less than the work function, no electrons leave and the current drops to zero. The card shows the line Eₖ(ν).'),
           f='ν₀ = A/h'),
        ST(L('Kompton effekti', 'Эффект Комптона', 'The Compton effect'),
           L("Rentgen fotoni elektronga uriladi: elektron turtilib ketadi, sochilgan foton esa uzunroq to'lqinli (qizilroq) bo'lib, θ burchak ostida uchadi.",
             'Рентгеновский фотон ударяет электрон: электрон отлетает, а рассеянный фотон с большей длиной волны (краснее) летит под углом θ.',
             'An X-ray photon strikes an electron: the electron recoils and the scattered photon, now with a longer wavelength (redder), flies off at angle θ.'),
           f="Δλ = λc·(1 − cosθ)"),
        ST(L('Elektronlar interferensiyasi', 'Интерференция электронов', 'Electron interference'),
           L("Elektronlar ikki tirqishga birma-bir otiladi. Har biri ekranda bitta nuqta qoldiradi, lekin nuqtalar ko'paygan sari interferensiya yo'llari paydo bo'ladi: elektron — to'lqin.",
             'Электроны летят на две щели по одному. Каждый оставляет на экране одну точку, но по мере накопления точек проявляются интерференционные полосы: электрон — волна.',
             'Electrons are fired at two slits one at a time. Each leaves a single dot, but as dots pile up interference fringes appear: the electron is a wave.'),
           f='λ = h/p'),
        ST(L('Bor atomi', 'Атом Бора', 'Bohr’s atom'),
           L("Elektron n = 3 orbitadan n = 2 ga o'tadi va qizil foton (656 nm) chiqaradi. Kartochkada vodorod energiya sathlari va Balmer chiziqlari.",
             'Электрон переходит с орбиты n = 3 на n = 2 и испускает красный фотон (656 нм). На карточке уровни энергии водорода и линии Бальмера.',
             'The electron drops from the n = 3 orbit to n = 2 and emits a red photon (656 nm). The card shows hydrogen’s energy levels and the Balmer lines.'),
           f='hν = Eₘ − Eₙ,  Eₙ = −13,6 eV/n²'),
    ]),
    [
        EX(L("Quyosh nurlanishining cho'qqisi λₘₐₓ = 0,5 μm. Quyosh sirti haroratini toping.", 'Пик излучения Солнца λₘₐₓ = 0,5 мкм. Найдите температуру поверхности Солнца.',
             'The Sun’s radiation peaks at λₘₐₓ = 0.5 μm. Find the temperature of its surface.'),
           ['T = b/λₘₐₓ = 2,898·10⁻³ / 5·10⁻⁷', 'T ≈ 5800 [K]'],
           L('T ≈ 5800 K', 'T ≈ 5800 К', 'T ≈ 5800 K'), lambda: close(2.898e-3 / 5e-7, 5796)),
        EX(L("Seziy uchun chiqish ishi 1,9 eV. Qizil chegara to'lqin uzunligini toping.", 'Работа выхода цезия 1,9 эВ. Найдите длину волны красной границы.', 'The work function of caesium is 1.9 eV. Find the red-limit wavelength.'),
           ['λ₀ = hc/A = 6,626·10⁻³⁴ · 3·10⁸ / (1,9 · 1,6·10⁻¹⁹)', 'λ₀ ≈ 6,5·10⁻⁷ [m]'],
           L('λ₀ ≈ 650 nm', 'λ₀ ≈ 650 нм', 'λ₀ ≈ 650 nm'), lambda: close(h * c0 / (1.9 * e0) * 1e9, 652.6, 2e-3)),
        EX(L("Energiyasi 3 eV foton chiqish ishi 2 eV bo'lgan metalldan elektron urib chiqaradi. Elektronning eng katta kinetik energiyasi qancha?", 'Фотон 3 эВ выбивает электрон из металла с работой выхода 2 эВ. Какова наибольшая кинетическая энергия электрона?',
             'A 3 eV photon knocks an electron out of a metal with a 2 eV work function. What is the electron’s largest kinetic energy?'),
           ['Eₖ = hν − A = 3 − 2', 'Eₖ = 1 [eV]'],
           L('Eₖ = 1 eV', 'Eₖ = 1 эВ', 'Eₖ = 1 eV'), lambda: close(3 - 2, 1)),
        EX(L("Vodorodda n = 3 dan n = 2 ga o'tishda chiqadigan foton to'lqin uzunligini toping.", 'Найдите длину волны фотона при переходе водорода с n = 3 на n = 2.', 'Find the wavelength of the photon emitted when hydrogen drops from n = 3 to n = 2.'),
           ['E = 13,6 · (1/4 − 1/9) ≈ 1,89 [eV]', 'λ = hc/E ≈ 6,56·10⁻⁷ [m]'],
           L('λ ≈ 656 nm', 'λ ≈ 656 нм', 'λ ≈ 656 nm'), lambda: close(h * c0 / (13.6 * (1 / 4 - 1 / 9) * e0) * 1e9, 656.3, 3e-3)),
        EX(L("Kompton sochilishi θ = 90° bo'lganda to'lqin uzunligi qancha ortadi?", 'На сколько растёт длина волны при комптоновском рассеянии на θ = 90°?', 'How much does the wavelength grow in Compton scattering at θ = 90°?'),
           ['Δλ = λc·(1 − cos 90°) = λc', 'Δλ = h/(mₑc) ≈ 2,43·10⁻¹² [m]'],
           L('Δλ ≈ 2,43 pm', 'Δλ ≈ 2,43 пм', 'Δλ ≈ 2.43 pm'), lambda: close(h / (me * c0), 2.426e-12, 2e-3)),
    ],
    [
        Q(L("Fotoelektronlar energiyasi nimaga bog'liq?", 'От чего зависит энергия фотоэлектронов?', 'What does the energy of photoelectrons depend on?'),
          [L('yorug\'lik chastotasiga', 'от частоты света', 'the frequency of the light'), L('intensivlikka', 'от интенсивности', 'the intensity'), L('yoritish vaqtiga', 'от времени освещения', 'how long it shines'), L('katod o\'lchamiga', 'от размера катода', 'the cathode size')], 0,
          L("Eₖ = hν − A.", 'Eₖ = hν − A.', 'Eₖ = hν − A.')),
        Q(L("Harorat 2 marta ortsa, qora jism nurlanish quvvati:", 'Если температура вырастет вдвое, мощность излучения чёрного тела:', 'If the temperature doubles, a black body radiates:'),
          [L('16 marta ortadi', 'вырастет в 16 раз', '16 times more'), L('2 marta ortadi', 'вырастет вдвое', 'twice as much'), L('4 marta ortadi', 'вырастет в 4 раза', '4 times more'), L("o'zgarmaydi", 'не изменится', 'the same')], 0,
          L("R = σT⁴: 2⁴ = 16.", 'R = σT⁴: 2⁴ = 16.', 'R = σT⁴: 2⁴ = 16.')),
        Q(L("Pauli prinsipiga ko'ra ikkinchi qobiqda nechta elektron bo'la oladi?", 'Сколько электронов может быть во второй оболочке по принципу Паули?', 'How many electrons can the second shell hold by the Pauli principle?'),
          [L('8', '8', '8'), L('2', '2', '2'), L('18', '18', '18'), L('4', '4', '4')], 0,
          L("2n² = 2·4 = 8.", '2n² = 2·4 = 8.', '2n² = 2·4 = 8.')),
        Q(L("De Broyl to'lqin uzunligi:", 'Длина волны де Бройля:', 'The de Broglie wavelength is:'),
          [L('λ = h/p', 'λ = h/p', 'λ = h/p'), L('λ = hp', 'λ = hp', 'λ = hp'), L('λ = c/ν faqat', 'только λ = c/ν', 'only λ = c/ν'), L('λ = p/h', 'λ = p/h', 'λ = p/h')], 0,
          L("Impuls qancha katta bo'lsa, to'lqin shuncha qisqa.", 'Чем больше импульс, тем короче волна.', 'The larger the momentum, the shorter the wave.')),
        Q(L("Vodorodning Balmer seriyasi qaysi sathga o'tishlar?", 'Серия Бальмера водорода — это переходы на какой уровень?', 'The Balmer series of hydrogen is transitions to which level?'),
          [L('n = 2', 'n = 2', 'n = 2'), L('n = 1', 'n = 1', 'n = 1'), L('n = 3', 'n = 3', 'n = 3'), L('n = ∞', 'n = ∞', 'n = ∞')], 0,
          L("Uning chiziqlari ko'rinadigan sohada.", 'Её линии лежат в видимой области.', 'Its lines are in the visible range.')),
    ]))

# ------------------------------------------------------------------------------------------------- M9
TOPICS.append(T(
    'solid', '🧊',
    L("Qattiq jismlar fizikasi. Energetik zonalar", 'Физика твёрдого тела. Энергетические зоны', 'Solid-state physics. Energy bands'),
    L("Kompyuter protsessori, xotira mikrosxemasi, LED chiroq, quyosh paneli va har qanday elektronika qattiq jismlar fizikasiga tayanadi. Nega mis tokni yaxshi o'tkazadi, "
      "olmos — yo'q, kremniy esa oraliqda va qizdirilganda yaxshiroq o'tkazadi? Javobni kristall panjara va zonalar nazariyasi beradi. Mavzuda kristall tuzilishi, kimyoviy "
      "bog'lanish turlari, energetik zonalar, valent va o'tkazuvchanlik zonalari, o'tkazgich, yarimo'tkazgich va dielektrik farqi hamda elektron va kovaklar o'rganiladi.",
      'Процессор компьютера, микросхема памяти, светодиод, солнечная панель и любая электроника опираются на физику твёрдого тела. Почему медь хорошо проводит ток, алмаз — нет, '
      'а кремний посередине и при нагреве проводит лучше? Ответ дают кристаллическая решётка и зонная теория. В теме: строение кристаллов, типы химической связи, энергетические зоны, '
      'валентная зона и зона проводимости, различие проводника, полупроводника и диэлектрика, электроны и дырки.',
      'A computer processor, a memory chip, an LED lamp, a solar panel and every piece of electronics rest on solid-state physics. Why does copper conduct well, diamond not at all, '
      'and silicon in between and better when warm? The crystal lattice and band theory answer it. This topic covers crystal structure, the kinds of chemical bonding, energy bands, '
      'the valence and conduction bands, the difference between conductors, semiconductors and insulators, and electrons and holes.'),
    [
        (L("Kristall tuzilishi", 'Строение кристаллов', 'Crystal structure'),
         L("Kristallda atomlar uch o'lchamli davriy panjarada joylashadi; uni bitta elementar yacheyka takrorlanib to'ldiradi. Asosiy turlari: oddiy kub, hajmi markazlashgan (Fe), "
           "yoqlari markazlashgan (Cu, Al), olmos tipidagi (Si, Ge, C). Osh tuzi NaCl — yoqlari markazlashgan kub, Na⁺ va Cl⁻ almashinib keladi, panjara doimiysi a = 0,564 nm. "
           "Amorf jismlarda (shisha) faqat yaqin tartib bor. Kristalldagi tartib rentgen difraksiyasi bilan o'lchanadi.",
           'В кристалле атомы образуют трёхмерную периодическую решётку; её заполняет повторяющаяся элементарная ячейка. Основные типы: простая кубическая, объёмноцентрированная (Fe), '
           'гранецентрированная (Cu, Al), типа алмаза (Si, Ge, C). Поваренная соль NaCl — гранецентрированный куб, Na⁺ и Cl⁻ чередуются, постоянная решётки a = 0,564 нм. '
           'В аморфных телах (стекло) есть только ближний порядок. Порядок в кристалле измеряют дифракцией рентгена.',
           'In a crystal the atoms form a 3-D periodic lattice filled by one repeating unit cell. The main types are simple cubic, body-centred (Fe), face-centred (Cu, Al) and diamond '
           '(Si, Ge, C). Table salt NaCl is face-centred cubic with Na⁺ and Cl⁻ alternating and a lattice constant a = 0.564 nm. Amorphous solids (glass) have only short-range order. '
           'The order of a crystal is measured by X-ray diffraction.')),
        (L("Kimyoviy bog'lanish", 'Химическая связь', 'Chemical bonding'),
         L("Atomlar orasida tortishish (uzoqda) va itarish (yaqinda) kuchlari; potensial energiya U(r) minimumi muvozanat masofasi r₀ ni beradi. Bog'lanish turlari: ionli (NaCl — "
           "elektron bir atomdan ikkinchisiga o'tadi), kovalent (Si, olmos — umumiy elektron juftlari), metall (umumiy elektron 'gazi' musbat ionlarni bog'laydi), Van-der-Vaals "
           "(kuchsiz, molekulyar kristallar, muz). Bog'lanish turi moddaning qattiqligi, erish harorati va o'tkazuvchanligini belgilaydi.",
           'Между атомами действуют притяжение (на расстоянии) и отталкивание (вблизи); минимум потенциальной энергии U(r) даёт равновесное расстояние r₀. Типы связи: ионная (NaCl — '
           'электрон переходит от одного атома к другому), ковалентная (Si, алмаз — общие электронные пары), металлическая (общий электронный «газ» связывает положительные ионы), '
           'ван-дер-ваальсова (слабая, молекулярные кристаллы, лёд). Тип связи определяет твёрдость, температуру плавления и проводимость вещества.',
           'Atoms attract at a distance and repel up close; the minimum of the potential energy U(r) gives the equilibrium spacing r₀. The kinds of bond are ionic (NaCl, an electron '
           'moves from one atom to the other), covalent (Si, diamond, shared electron pairs), metallic (a common electron "gas" binds positive ions) and van der Waals (weak; molecular '
           'crystals, ice). The bond decides hardness, melting point and conductivity.')),
        (L("Energetik zonalar", 'Энергетические зоны', 'Energy bands'),
         L("Alohida atomda elektron sathlari diskret. N ta atom yaqinlashib kristall hosil qilsa, har bir sath N ta yaqin sathga bo'linadi — ruxsat etilgan energetik zona hosil bo'ladi. "
           "Zonalar orasida taqiqlangan zona (ΔE) qoladi. Kristalldagi 1 sm³ da ~10²² atom bor, shuning uchun zona ichidagi sathlar deyarli uzluksiz.",
           'В отдельном атоме уровни электронов дискретны. Когда N атомов сближаются в кристалл, каждый уровень расщепляется на N близких уровней — образуется разрешённая энергетическая зона. '
           'Между зонами остаётся запрещённая зона (ΔE). В 1 см³ кристалла ~10²² атомов, поэтому уровни внутри зоны почти непрерывны.',
           'In a lone atom the electron levels are discrete. When N atoms come together into a crystal each level splits into N close levels, forming an allowed energy band, with a '
           'forbidden gap (ΔE) left between bands. A cubic centimetre of crystal holds ~10²² atoms, so the levels in a band are practically continuous.')),
        (L("O'tkazgich, yarimo'tkazgich, dielektrik", 'Проводник, полупроводник, диэлектрик', 'Conductor, semiconductor, insulator'),
         L("Valent zona — tashqi elektronlar zonasi, o'tkazuvchanlik zonasi — undan yuqoridagi bo'sh zona. Metallarda zonalar qisman to'lgan yoki ustma-ust tushadi — elektronlar "
           "erkin harakatlanadi. Yarimo'tkazgichda taqiqlangan zona kichik (Si 1,12 eV, Ge 0,66 eV, GaAs 1,42 eV): xona haroratida ozgina elektron yuqori zonaga o'ta oladi. "
           "Dielektrikda zona katta (olmos ≈ 5,5 eV, SiO₂ ≈ 9 eV) — elektronlar deyarli o'ta olmaydi.",
           'Валентная зона — зона внешних электронов, зона проводимости — свободная зона над ней. В металлах зоны заполнены частично или перекрываются — электроны движутся свободно. '
           'У полупроводника запрещённая зона мала (Si 1,12 эВ, Ge 0,66 эВ, GaAs 1,42 эВ): при комнатной температуре немного электронов переходит в верхнюю зону. '
           'У диэлектрика зона велика (алмаз ≈ 5,5 эВ, SiO₂ ≈ 9 эВ) — электроны почти не переходят.',
           'The valence band holds the outer electrons; the conduction band is the empty band above it. In metals the bands are partly filled or overlap, so electrons move freely. '
           'A semiconductor has a small gap (Si 1.12 eV, Ge 0.66 eV, GaAs 1.42 eV): at room temperature a few electrons get into the upper band. An insulator has a large gap '
           '(diamond ≈ 5.5 eV, SiO₂ ≈ 9 eV), and electrons almost never cross it.')),
        (L("Elektronlar va kovaklar", 'Электроны и дырки', 'Electrons and holes'),
         L("Elektron valent zonadan o'tkazuvchanlik zonasiga o'tganda, valent zonada bo'sh o'rin — kovak qoladi. Qo'shni elektron uni to'ldiradi va kovak boshqa joyga ko'chadi: "
           "kovak musbat +e zaryadli zarra kabi harakat qiladi. Elektr maydonda elektronlar maydonga qarshi, kovaklar maydon bo'ylab siljiydi; tok ikkalasining yig'indisi. "
           "Yarimo'tkazgichlar o'tkazuvchanligi harorat bilan tez ortadi (metallarniki esa kamayadi).",
           'Когда электрон переходит из валентной зоны в зону проводимости, в валентной зоне остаётся свободное место — дырка. Соседний электрон заполняет её, и дырка перемещается: '
           'она ведёт себя как частица с зарядом +e. В электрическом поле электроны движутся против поля, дырки — по полю; ток — сумма обоих. Проводимость полупроводников '
           'быстро растёт с температурой (у металлов — убывает).',
           'When an electron jumps from the valence band to the conduction band it leaves an empty place in the valence band: a hole. A neighbouring electron fills it and the hole moves on, '
           'behaving like a particle of charge +e. In an electric field electrons drift against the field and holes along it, and the current is the sum of both. The conductivity of '
           'semiconductors rises fast with temperature (that of metals falls).')),
    ],
    PAGE('ΔE = Ec − Ev',
         [('ΔE', L('taqiqlangan zona kengligi', 'ширина запрещённой зоны', 'band gap')), ('Ec', L("o'tkazuvchanlik zonasi tubi", 'дно зоны проводимости', 'bottom of the conduction band')), ('Ev', L('valent zona shipi', 'потолок валентной зоны', 'top of the valence band'))],
         L("Qaysi modda xona haroratida tokni deyarli o'tkazmaydi?", 'Какое вещество при комнатной температуре почти не проводит ток?', 'Which material barely conducts at room temperature?'),
         [L('olmos (ΔE ≈ 5,5 eV)', 'алмаз (ΔE ≈ 5,5 эВ)', 'diamond (ΔE ≈ 5.5 eV)'), L('mis', 'медь', 'copper'), L('kremniy (ΔE = 1,12 eV)', 'кремний (ΔE = 1,12 эВ)', 'silicon (ΔE = 1.12 eV)')], 0,
         L("Keng zonadan issiqlik harakati elektronni o'tkaza olmaydi (kT ≈ 0,026 eV).", 'Тепловое движение (kT ≈ 0,026 эВ) не может перебросить электрон через широкую зону.', 'Thermal motion (kT ≈ 0.026 eV) cannot lift an electron across a wide gap.')),
    LAB('crystal', [
        ST(L('Osh tuzi kristalli', 'Кристалл поваренной соли', 'A crystal of table salt'),
           L("NaCl panjarasi aylanadi: kichik binafsha Na⁺ va katta yashil Cl⁻ ionlari kub bo'ylab almashinadi. To'q sariq kub — elementar yacheyka.",
             'Решётка NaCl вращается: маленькие фиолетовые Na⁺ и большие зелёные Cl⁻ чередуются по кубу. Оранжевый куб — элементарная ячейка.',
             'The NaCl lattice turns: small purple Na⁺ and large green Cl⁻ ions alternate through the cube. The orange cube is the unit cell.'),
           f='a = 0,564 nm'),
        ST(L("Bog'lanish energiyasi", 'Энергия связи', 'The bonding curve'),
           L("Ikki atom muvozanat atrofida tebranadi. Kartochkada U(r): yaqinda kuchli itarish, uzoqda tortishish, minimum — r₀ masofa. Ko'k nuqta — hozirgi masofa.",
             'Два атома колеблются около равновесия. На карточке U(r): вблизи сильное отталкивание, вдали притяжение, минимум — расстояние r₀. Синяя точка — текущее расстояние.',
             'Two atoms vibrate about equilibrium. The card shows U(r): strong repulsion up close, attraction further away, the minimum at r₀. The blue dot is the current spacing.'),
           f='F = −dU/dr = 0  ⇒  r = r₀'),
        ST(L('Sathlardan zonalarga', 'От уровней к зонам', 'From levels to bands'),
           L("Olti atom yaqinlashadi. Har bir atomning qizil va ko'k sathlari bo'linib, kengayib boradi — zonalar hosil bo'ladi; orasida taqiqlangan zona qoladi.",
             'Шесть атомов сближаются. Красные и синие уровни каждого атома расщепляются и расширяются — образуются зоны; между ними остаётся запрещённая зона.',
             'Six atoms move together. The red and blue levels of each atom split and spread into bands, with a forbidden gap left between them.'),
           f='N sath → zona'),
        ST(L('Uch xil modda', 'Три типа веществ', 'Three kinds of material'),
           L("Metall, yarimo'tkazgich va dielektrik zonalari yonma-yon: metallda zonalar ustma-ust, elektronlar erkin; yarimo'tkazgichda kichik oraliq; dielektrikda katta oraliq.",
             'Зоны металла, полупроводника и диэлектрика рядом: у металла зоны перекрываются, электроны свободны; у полупроводника малый зазор; у диэлектрика большой.',
             'The bands of a metal, a semiconductor and an insulator side by side: in the metal they overlap and electrons are free; the semiconductor has a small gap, the insulator a big one.'),
           f='ΔE: 0 · 1,12 eV · 5,5 eV'),
        ST(L('Elektron va kovak', 'Электрон и дырка', 'An electron and a hole'),
           L("Yarimo'tkazgichda elektron energiya olib o'tkazuvchanlik zonasiga sakraydi, valent zonada kovak qoladi. Ikkalasi ham tok tashiydi: elektron bir tomonga, kovak teskari tomonga siljiydi.",
             'В полупроводнике электрон, получив энергию, прыгает в зону проводимости, в валентной зоне остаётся дырка. Оба переносят ток: электрон смещается в одну сторону, дырка — в другую.',
             'In the semiconductor an electron takes up energy and jumps to the conduction band, leaving a hole in the valence band. Both carry current, drifting in opposite directions.'),
           f='e⁻ + kovak'),
    ]),
    [
        EX(L("NaCl panjara doimiysi 0,564 nm. Qo'shni Na⁺ va Cl⁻ ionlari orasidagi masofa qancha?", 'Постоянная решётки NaCl 0,564 нм. Каково расстояние между соседними Na⁺ и Cl⁻?',
             'The NaCl lattice constant is 0.564 nm. How far apart are neighbouring Na⁺ and Cl⁻ ions?'),
           ['d = a/2 = 0,564/2', 'd = 0,282 [nm]'],
           L('d = 0,282 nm', 'd = 0,282 нм', 'd = 0.282 nm'), lambda: close(.564 / 2, .282)),
        EX(L("Kremniyda elektronni o'tkazuvchanlik zonasiga ko'tarish uchun foton to'lqin uzunligi ko'pi bilan qancha bo'lishi kerak (ΔE = 1,12 eV)?", 'Какой наибольшей длины волны фотон может перевести электрон кремния в зону проводимости (ΔE = 1,12 эВ)?',
             'What is the longest wavelength of a photon that can lift an electron across silicon’s gap (ΔE = 1.12 eV)?'),
           ['λ = hc/ΔE = 6,626·10⁻³⁴ · 3·10⁸ / (1,12 · 1,6·10⁻¹⁹)', 'λ ≈ 1,11·10⁻⁶ [m]'],
           L('λ ≈ 1,1 μm (infraqizil)', 'λ ≈ 1,1 мкм (ИК)', 'λ ≈ 1.1 μm (infrared)'), lambda: close(h * c0 / (1.12 * e0) * 1e6, 1.107, 3e-3)),
        EX(L("Xona haroratida (300 K) issiqlik energiyasi kT necha eV?", 'Сколько эВ составляет тепловая энергия kT при комнатной температуре (300 К)?', 'How many eV is the thermal energy kT at room temperature (300 K)?'),
           ['kT = 1,38·10⁻²³ · 300 / 1,6·10⁻¹⁹', 'kT ≈ 0,026 [eV]'],
           L('kT ≈ 0,026 eV', 'kT ≈ 0,026 эВ', 'kT ≈ 0.026 eV'), lambda: close(kB * 300 / e0, .02586, 2e-3)),
    ],
    [
        Q(L("Qaysi bog'lanish osh tuzida?", 'Какая связь в поваренной соли?', 'What bond holds table salt together?'),
          [L('ionli', 'ионная', 'ionic'), L('kovalent', 'ковалентная', 'covalent'), L('metall', 'металлическая', 'metallic'), L('Van-der-Vaals', 'ван-дер-ваальсова', 'van der Waals')], 0,
          L("Na elektronini Cl ga beradi: Na⁺Cl⁻.", 'Na отдаёт электрон Cl: Na⁺Cl⁻.', 'Na gives its electron to Cl: Na⁺Cl⁻.')),
        Q(L("Kremniyning taqiqlangan zonasi:", 'Ширина запрещённой зоны кремния:', 'Silicon’s band gap is:'),
          [L('1,12 eV', '1,12 эВ', '1.12 eV'), L('0 eV', '0 эВ', '0 eV'), L('5,5 eV', '5,5 эВ', '5.5 eV'), L('13,6 eV', '13,6 эВ', '13.6 eV')], 0,
          L("Si — klassik yarimo'tkazgich.", 'Si — классический полупроводник.', 'Si is the classic semiconductor.')),
        Q(L("Kovak qanday zaryadli zarra kabi harakat qiladi?", 'Как ведёт себя дырка?', 'How does a hole behave?'),
          [L('musbat zaryadli', 'как положительный заряд', 'like a positive charge'), L('manfiy zaryadli', 'как отрицательный заряд', 'like a negative charge'), L('neytral', 'как нейтральная', 'like a neutral one'), L('foton kabi', 'как фотон', 'like a photon')], 0,
          L("U elektron yetishmasligi: +e.", 'Это недостаток электрона: +e.', 'It is a missing electron: +e.')),
        Q(L("Harorat ortganda yarimo'tkazgich qarshiligi:", 'При нагреве сопротивление полупроводника:', 'As a semiconductor warms, its resistance:'),
          [L('kamayadi', 'уменьшается', 'falls'), L('ortadi', 'растёт', 'rises'), L("o'zgarmaydi", 'не меняется', 'stays the same'), L('nolga teng', 'равно нулю', 'is zero')], 0,
          L("Ko'proq elektron-kovak juftlari hosil bo'ladi.", 'Рождается больше пар электрон — дырка.', 'More electron-hole pairs form.')),
        Q(L("Zonalar nima uchun hosil bo'ladi?", 'Почему образуются зоны?', 'Why do bands form?'),
          [L("atomlar yaqinlashganda sathlar bo'linadi", 'при сближении атомов уровни расщепляются', 'levels split as atoms come close'), L('harorat tufayli', 'из-за температуры', 'because of temperature'), L('magnit maydon tufayli', 'из-за магнитного поля', 'because of a magnetic field'), L('yorug\'lik tufayli', 'из-за света', 'because of light')], 0,
          L("N atom — har bir sath N taga bo'linadi.", 'N атомов — каждый уровень расщепляется на N.', 'N atoms split each level into N.')),
    ]))

# ------------------------------------------------------------------------------------------------- M10
TOPICS.append(T(
    'semi', '🔬',
    L("Xususiy va aralashmali yarimo'tkazgichlar", 'Собственные и примесные полупроводники', 'Intrinsic and doped semiconductors'),
    L("Har bir tranzistor, diod, mikrosxema va quyosh elementi toza kremniyga juda oz miqdorda boshqa atomlar qo'shib tayyorlanadi: millionta kremniy atomiga bitta fosfor yoki bor "
      "atomi o'tkazuvchanlikni minglab marta oshiradi. Bu legirlash yarimo'tkazgich sanoatining asosi. Mavzuda xususiy o'tkazuvchanlik, uning haroratga bog'liqligi, donor va "
      "akseptor aralashmalar, n- va p-tur yarimo'tkazgichlar hamda Fermi sathi o'rganiladi.",
      'Каждый транзистор, диод, микросхема и солнечный элемент делаются из чистого кремния с ничтожной добавкой других атомов: один атом фосфора или бора на миллион атомов '
      'кремния увеличивает проводимость в тысячи раз. Это легирование — основа полупроводниковой промышленности. В теме: собственная проводимость и её зависимость от температуры, '
      'донорные и акцепторные примеси, полупроводники n- и p-типа, уровень Ферми.',
      'Every transistor, diode, chip and solar cell is made of pure silicon with a tiny dose of other atoms: one phosphorus or boron atom per million silicon atoms raises the '
      'conductivity thousands of times. This doping is the basis of the semiconductor industry. This topic covers intrinsic conduction and its temperature dependence, donor and '
      'acceptor impurities, n- and p-type semiconductors, and the Fermi level.'),
    [
        (L("Xususiy o'tkazuvchanlik", 'Собственная проводимость', 'Intrinsic conduction'),
         L("Toza kremniyda har bir atom to'rtta qo'shnisi bilan kovalent bog'langan (to'rt valentli). Issiqlik harakati ba'zi bog'larni uzadi: erkin elektron va kovak juftlari "
           "paydo bo'ladi. Xususiy yarimo'tkazgichda nₑ = nₚ = nᵢ; kremniy uchun 300 K da nᵢ ≈ 1·10¹⁰ sm⁻³ (atomlar soni 5·10²² sm⁻³ — har 5·10¹² atomga bitta juft). "
           "Juftlar doimo paydo bo'ladi va rekombinatsiyalanadi, muvozanatda ularning soni o'zgarmaydi.",
           'В чистом кремнии каждый атом связан ковалентно с четырьмя соседями (четырёхвалентен). Тепловое движение разрывает некоторые связи: рождаются пары свободный электрон — дырка. '
           'В собственном полупроводнике nₑ = nₚ = nᵢ; для кремния при 300 К nᵢ ≈ 1·10¹⁰ см⁻³ (атомов 5·10²² см⁻³ — одна пара на 5·10¹² атомов). '
           'Пары постоянно рождаются и рекомбинируют, в равновесии их число постоянно.',
           'In pure silicon each atom is covalently bonded to four neighbours (it is tetravalent). Thermal motion breaks some bonds, creating free electron-hole pairs. In an intrinsic '
           'semiconductor nₑ = nₚ = nᵢ; for silicon at 300 K nᵢ ≈ 1·10¹⁰ cm⁻³ (against 5·10²² atoms per cm³, one pair per 5·10¹² atoms). Pairs are constantly created and recombine; '
           'in equilibrium their number stays fixed.')),
        (L("Haroratga bog'liqlik", 'Зависимость от температуры', 'Temperature dependence'),
         L("Juftlar soni harorat bilan eksponenta bo'yicha ortadi: nᵢ ∝ exp(−ΔE/2kT), demak σ ∝ exp(−ΔE/2kT). Kremniyni 300 K dan 400 K gacha qizdirish nᵢ ni bir necha yuz marta "
           "oshiradi. Shu xossada termistorlar (harorat datchiklari) ishlaydi; elektron qurilmalar qizib ketsa, aksincha, ishdan chiqishi mumkin.",
           'Число пар растёт с температурой по экспоненте: nᵢ ∝ exp(−ΔE/2kT), значит σ ∝ exp(−ΔE/2kT). Нагрев кремния с 300 до 400 К увеличивает nᵢ в несколько сотен раз. '
           'На этом свойстве работают термисторы (датчики температуры); перегретые электронные приборы, наоборот, могут отказать.',
           'The number of pairs grows exponentially with temperature: nᵢ ∝ exp(−ΔE/2kT), so σ ∝ exp(−ΔE/2kT). Warming silicon from 300 K to 400 K raises nᵢ several hundred times. '
           'Thermistors (temperature sensors) use this; overheated electronics, on the other hand, can fail.')),
        (L("Donorlar: n-tur", 'Доноры: n-тип', 'Donors: n-type'),
         L("Kremniyga besh valentli atom (P, As, Sb) qo'shilsa, uning to'rt elektroni bog'larda, beshinchisi esa juda kuchsiz bog'langan (Si da fosfor uchun ≈ 0,045 eV). Xona "
           "haroratida u deyarli doim erkin bo'ladi. Bunday aralashma donor, yarimo'tkazgich esa n-tur (negative) deyiladi: asosiy tashuvchilar — elektronlar, kovaklar — asosiy "
           "bo'lmagan tashuvchilar. Donor sathi o'tkazuvchanlik zonasi tagida joylashadi.",
           'Если в кремний добавить пятивалентный атом (P, As, Sb), четыре его электрона уходят в связи, а пятый связан очень слабо (для фосфора в Si ≈ 0,045 эВ). При комнатной '
           'температуре он почти всегда свободен. Такая примесь — донор, полупроводник — n-типа (negative): основные носители — электроны, неосновные — дырки. Донорный уровень лежит '
           'чуть ниже зоны проводимости.',
           'Adding a pentavalent atom (P, As, Sb) to silicon puts four of its electrons into bonds while the fifth is bound very weakly (≈ 0.045 eV for phosphorus in Si). At room '
           'temperature it is almost always free. Such an impurity is a donor and the semiconductor is n-type (negative): electrons are the majority carriers, holes the minority. '
           'The donor level lies just below the conduction band.')),
        (L("Akseptorlar: p-tur", 'Акцепторы: p-тип', 'Acceptors: p-type'),
         L("Uch valentli atom (B, Al, Ga) qo'shilsa, bitta bog'ga elektron yetmaydi. Qo'shni bog'dan elektron osongina (B uchun ≈ 0,045 eV) shu joyga o'tadi va kovak ko'chadi. "
           "Bunday aralashma akseptor, yarimo'tkazgich esa p-tur (positive): asosiy tashuvchilar — kovaklar. Akseptor sathi valent zona ustida. Muvozanatda nₑ·nₚ = nᵢ² "
           "(massalar ta'siri qonuni): bir tur tashuvchi ko'paysa, ikkinchisi kamayadi.",
           'При добавке трёхвалентного атома (B, Al, Ga) одной связи не хватает электрона. Электрон соседней связи легко (для B ≈ 0,045 эВ) переходит на это место, и дырка перемещается. '
           'Такая примесь — акцептор, полупроводник — p-типа (positive): основные носители — дырки. Акцепторный уровень лежит над валентной зоной. В равновесии nₑ·nₚ = nᵢ² '
           '(закон действующих масс): если носителей одного типа больше, другого меньше.',
           'A trivalent atom (B, Al, Ga) leaves one bond short of an electron. An electron from a neighbouring bond easily (≈ 0.045 eV for B) moves into that place and the hole moves on. '
           'Such an impurity is an acceptor and the semiconductor is p-type (positive): holes are the majority carriers. The acceptor level lies above the valence band. In equilibrium '
           'nₑ·nₚ = nᵢ² (the law of mass action): more carriers of one kind means fewer of the other.')),
        (L("Fermi sathi", 'Уровень Ферми', 'The Fermi level'),
         L("Fermi sathi Eꜰ — elektron bilan band bo'lish ehtimoli ½ bo'lgan energiya (Fermi–Dirak taqsimoti f(E) = 1/(exp((E − Eꜰ)/kT) + 1)). Xususiy yarimo'tkazgichda u "
           "taqiqlangan zona o'rtasida, n-turda o'tkazuvchanlik zonasiga yaqin, p-turda valent zonaga yaqin. Ikki material tutashtirilganda Fermi sathlari tenglashadi — bu kontakt "
           "hodisalarining (keyingi mavzu) asosi.",
           'Уровень Ферми Eꜰ — энергия, при которой вероятность заполнения электроном равна ½ (распределение Ферми — Дирака f(E) = 1/(exp((E − Eꜰ)/kT) + 1)). В собственном полупроводнике '
           'он посередине запрещённой зоны, в n-типе — ближе к зоне проводимости, в p-типе — ближе к валентной. При контакте двух материалов уровни Ферми выравниваются — это основа '
           'контактных явлений (следующая тема).',
           'The Fermi level Eꜰ is the energy at which the chance of a state holding an electron is ½ (the Fermi–Dirac distribution f(E) = 1/(exp((E − Eꜰ)/kT) + 1)). In an intrinsic '
           'semiconductor it sits mid-gap, in n-type near the conduction band and in p-type near the valence band. When two materials touch, their Fermi levels line up: the basis of '
           'contact phenomena (the next topic).')),
    ],
    PAGE('nₑ·nₚ = nᵢ²',
         [('nₑ', L('elektronlar konsentratsiyasi', 'концентрация электронов', 'electron density')), ('nₚ', L('kovaklar konsentratsiyasi', 'концентрация дырок', 'hole density')), ('nᵢ', L('xususiy konsentratsiya', 'собственная концентрация', 'intrinsic density'))],
         L("Kremniyga fosfor qo'shildi. Qaysi tur yarimo'tkazgich hosil bo'ladi?", 'В кремний добавили фосфор. Какой полупроводник получится?', 'Phosphorus is added to silicon. What type results?'),
         [L('n-tur', 'n-типа', 'n-type'), L('p-tur', 'p-типа', 'p-type'), L('dielektrik', 'диэлектрик', 'an insulator')], 0,
         L("P besh valentli — donor, ortiqcha elektron beradi.", 'P пятивалентен — донор, отдаёт лишний электрон.', 'P is pentavalent: a donor that gives an extra electron.')),
    LAB('silicon', [
        ST(L('Kremniy panjarasi', 'Решётка кремния', 'The silicon lattice'),
           L("Tekis kremniy panjarasi: har bir atom qo'shnilari bilan ikkita elektronli (ko'k) bog'lar orqali bog'langan. Issiqlik ba'zi bog'larni uzadi — erkin elektron va kovak (qora halqa) hosil bo'ladi.",
             'Плоская решётка кремния: каждый атом связан с соседями двухэлектронными связями (синие). Тепло разрывает некоторые связи — появляются свободный электрон и дырка (чёрное кольцо).',
             'A flat silicon lattice: each atom is bonded to its neighbours by two-electron bonds (blue). Heat breaks some bonds, freeing an electron and leaving a hole (the black ring).'),
           f='nₑ = nₚ = nᵢ'),
        ST(L('Harorat ortadi', 'Температура растёт', 'The temperature rises'),
           L("Termometr ko'tariladi: juftlar tez-tez paydo bo'ladi, erkin elektronlar ko'payadi. Kartochkada o'tkazuvchanlikning harorat bilan eksponensial o'sishi.",
             'Термометр поднимается: пары рождаются чаще, свободных электронов больше. На карточке экспоненциальный рост проводимости с температурой.',
             'The thermometer climbs: pairs form more often and free electrons multiply. The card shows the conductivity rising exponentially with temperature.'),
           f='σ ∝ exp(−ΔE/2kT)'),
        ST(L('Donor: fosfor', 'Донор: фосфор', 'A donor: phosphorus'),
           L("Bitta kremniy o'rnida fosfor atomi (to'q sariq). Uning beshinchi elektroni atom atrofida aylanib turadi va osongina uzilib, panjara bo'ylab yuguradi: n-tur.",
             'На месте одного атома кремния — фосфор (оранжевый). Его пятый электрон кружит вокруг атома, легко отрывается и бежит по решётке: n-тип.',
             'A phosphorus atom (orange) takes one silicon site. Its fifth electron circles the atom, breaks free easily and runs through the lattice: n-type.'),
           f='Eᴅ ≈ 0,045 eV'),
        ST(L('Akseptor: bor', 'Акцептор: бор', 'An acceptor: boron'),
           L("Bor atomi (pushti) faqat uch elektronli: bitta bog'da elektron yo'q — kovak. Qo'shni bog' elektroni unga sakraydi, kovak esa bog'dan bog'ga ko'chadi: p-tur.",
             'У атома бора (розовый) только три электрона: в одной связи нет электрона — дырка. Электрон соседней связи прыгает в неё, а дырка переходит от связи к связи: p-тип.',
             'The boron atom (pink) has only three electrons, so one bond lacks an electron: a hole. An electron from the next bond jumps in and the hole hops from bond to bond: p-type.'),
           f='Eₐ ≈ 0,045 eV'),
        ST(L('Fermi sathi', 'Уровень Ферми', 'The Fermi level'),
           L("Kartochkada uch tur yarimo'tkazgich zonalari va Fermi sathi (punktir): xususiyda o'rtada, n-turda yuqorida, p-turda pastda.",
             'На карточке зоны трёх типов полупроводника и уровень Ферми (пунктир): в собственном — посередине, в n-типе — выше, в p-типе — ниже.',
             'The card shows the bands of three semiconductors with the Fermi level (dashed): mid-gap in the intrinsic one, high in n-type, low in p-type.'),
           f='Eꜰ(n) > Eꜰ(i) > Eꜰ(p)'),
    ]),
    [
        EX(L("Kremniy (nᵢ = 1·10¹⁰ sm⁻³) 1·10¹⁶ sm⁻³ fosfor bilan legirlangan. Kovaklar konsentratsiyasini toping.", 'Кремний (nᵢ = 1·10¹⁰ см⁻³) легирован фосфором 1·10¹⁶ см⁻³. Найдите концентрацию дырок.',
             'Silicon (nᵢ = 1·10¹⁰ cm⁻³) is doped with 1·10¹⁶ cm⁻³ phosphorus. Find the hole density.'),
           ['nₑ ≈ 10¹⁶ [1/cm³]', 'nₚ = nᵢ²/nₑ = 10²⁰ / 10¹⁶ = 10⁴ [1/cm³]'],
           L('nₚ = 10⁴ sm⁻³', 'nₚ = 10⁴ см⁻³', 'nₚ = 10⁴ cm⁻³'), lambda: close(1e20 / 1e16, 1e4)),
        EX(L("Kremniyda 5·10²² atom/sm³. Aralashma 1·10¹⁶ sm⁻³ bo'lsa, nechta Si atomiga bitta aralashma atomi to'g'ri keladi?", 'В кремнии 5·10²² атомов/см³. Сколько атомов Si приходится на один атом примеси при 1·10¹⁶ см⁻³?',
             'Silicon has 5·10²² atoms/cm³. With 1·10¹⁶ cm⁻³ of dopant, how many Si atoms are there per dopant atom?'),
           ['N = 5·10²² / 10¹⁶', 'N = 5·10⁶'],
           L('5 million', '5 миллионов', '5 million'), lambda: close(5e22 / 1e16, 5e6)),
        EX(L("Kremniy 300 K dan 350 K gacha qizdirildi (ΔE = 1,12 eV). nᵢ ∝ exp(−ΔE/2kT) bo'yicha u necha marta ortadi?", 'Кремний нагрели с 300 до 350 К (ΔE = 1,12 эВ). Во сколько раз вырастет nᵢ по nᵢ ∝ exp(−ΔE/2kT)?',
             'Silicon is warmed from 300 K to 350 K (ΔE = 1.12 eV). By nᵢ ∝ exp(−ΔE/2kT), how many times does it grow?'),
           ['n₂/n₁ = exp(ΔE/2k · (1/300 − 1/350))', 'n₂/n₁ = exp(6497 · 4,76·10⁻⁴) ≈ 22'],
           L('≈ 22 marta', '≈ в 22 раза', 'about 22 times'), lambda: close(exp(1.12 * e0 / (2 * kB) * (1 / 300 - 1 / 350)), 22.0, 2e-2)),
    ],
    [
        Q(L("p-tur yarimo'tkazgichda asosiy tashuvchilar:", 'Основные носители в полупроводнике p-типа:', 'The majority carriers in p-type are:'),
          [L('kovaklar', 'дырки', 'holes'), L('elektronlar', 'электроны', 'electrons'), L('ionlar', 'ионы', 'ions'), L('fotonlar', 'фотоны', 'photons')], 0,
          L("Akseptor aralashma kovaklar beradi.", 'Акцепторная примесь даёт дырки.', 'An acceptor impurity supplies holes.')),
        Q(L("Qaysi aralashma kremniyda donor?", 'Какая примесь в кремнии донорная?', 'Which impurity is a donor in silicon?'),
          [L('mishyak (As)', 'мышьяк (As)', 'arsenic (As)'), L('bor (B)', 'бор (B)', 'boron (B)'), L('alyuminiy (Al)', 'алюминий (Al)', 'aluminium (Al)'), L('galliy (Ga)', 'галлий (Ga)', 'gallium (Ga)')], 0,
          L("As besh valentli.", 'As пятивалентен.', 'As is pentavalent.')),
        Q(L("Xususiy yarimo'tkazgichda Fermi sathi:", 'Уровень Ферми в собственном полупроводнике:', 'In an intrinsic semiconductor the Fermi level is:'),
          [L("taqiqlangan zona o'rtasida", 'посередине запрещённой зоны', 'mid-gap'), L('valent zona ichida', 'внутри валентной зоны', 'inside the valence band'), L("o'tkazuvchanlik zonasida", 'в зоне проводимости', 'in the conduction band'), L('yo\'q', 'отсутствует', 'absent')], 0,
          L("nₑ = nₚ bo'lgani uchun.", 'Потому что nₑ = nₚ.', 'Because nₑ = nₚ.')),
        Q(L("Massalar ta'siri qonuni:", 'Закон действующих масс:', 'The law of mass action:'),
          [L('nₑ·nₚ = nᵢ²', 'nₑ·nₚ = nᵢ²', 'nₑ·nₚ = nᵢ²'), L('nₑ + nₚ = nᵢ', 'nₑ + nₚ = nᵢ', 'nₑ + nₚ = nᵢ'), L('nₑ = nₚ har doim', 'всегда nₑ = nₚ', 'always nₑ = nₚ'), L('nₑ/nₚ = 1', 'nₑ/nₚ = 1', 'nₑ/nₚ = 1')], 0,
          L("Muvozanatda ko'paytma o'zgarmas.", 'В равновесии произведение постоянно.', 'In equilibrium the product is fixed.')),
        Q(L("Nima uchun juda oz aralashma o'tkazuvchanlikni keskin oshiradi?", 'Почему ничтожная примесь резко повышает проводимость?', 'Why does a tiny impurity raise the conductivity sharply?'),
          [L("har bir aralashma atomi tashuvchi beradi, xususiy tashuvchilar esa juda kam", 'каждый атом примеси даёт носитель, а собственных носителей очень мало', 'each dopant atom gives a carrier, and intrinsic carriers are very few'),
           L('aralashma metall', 'примесь — металл', 'the impurity is a metal'), L('panjara buziladi', 'разрушается решётка', 'the lattice breaks'), L('harorat ortadi', 'растёт температура', 'the temperature rises')], 0,
          L("nᵢ ≈ 10¹⁰ sm⁻³, aralashma esa 10¹⁶ sm⁻³ gacha.", 'nᵢ ≈ 10¹⁰ см⁻³, а примеси до 10¹⁶ см⁻³.', 'nᵢ ≈ 10¹⁰ cm⁻³ while dopants reach 10¹⁶ cm⁻³.')),
    ]))

# ------------------------------------------------------------------------------------------------- M11
TOPICS.append(T(
    'pn', '🔌',
    L("Kontakt hodisalari. p–n o'tish", 'Контактные явления. p–n-переход', 'Contact phenomena. The p–n junction'),
    L("Diod, svetodiod (LED), quyosh elementi, tranzistor va termojuft — ikki material chegarasida yuz beradigan hodisalarga asoslangan. Telefoningizdagi har bir mikrosxema "
      "milliardlab p–n o'tishlardan iborat. Mavzuda chiqish ishi, ikki metall kontakti va kontakt potensiallar farqi, metall–yarimo'tkazgich kontakti, p–n o'tish, uning "
      "to'g'ri va teskari ulanishi hamda volt-amper xarakteristikasi o'rganiladi.",
      'Диод, светодиод, солнечный элемент, транзистор и термопара основаны на явлениях на границе двух материалов. Каждая микросхема вашего телефона — это миллиарды p–n-переходов. '
      'В теме: работа выхода, контакт двух металлов и контактная разность потенциалов, контакт металл — полупроводник, p–n-переход, его прямое и обратное включение, вольт-амперная характеристика.',
      'Diodes, LEDs, solar cells, transistors and thermocouples all rest on what happens at the border of two materials. Every chip in your phone is billions of p–n junctions. '
      'This topic covers the work function, the contact of two metals and the contact potential, the metal–semiconductor contact, the p–n junction, forward and reverse bias, '
      'and the current-voltage characteristic.'),
    [
        (L("Chiqish ishi", 'Работа выхода', 'The work function'),
         L("Metall ichidagi elektronlarni ionlar tortib turadi; elektronni metalldan vakuumga chiqarish uchun minimal energiya — chiqish ishi A (eV larda). Mis ≈ 4,7 eV, "
           "rux ≈ 4,3 eV, seziy ≈ 1,9 eV. Chiqish ishini qizdirish (termoelektron emissiya — elektron lampalar, kineskop) yoki yorug'lik (fotoeffekt) berishi mumkin.",
           'Электроны в металле удерживаются ионами; наименьшая энергия, нужная, чтобы вывести электрон из металла в вакуум, — работа выхода A (в эВ). Медь ≈ 4,7 эВ, цинк ≈ 4,3 эВ, '
           'цезий ≈ 1,9 эВ. Работу выхода может дать нагрев (термоэлектронная эмиссия — электронные лампы, кинескоп) или свет (фотоэффект).',
           'The ions hold the electrons inside a metal; the least energy needed to take an electron from the metal into vacuum is the work function A (in eV). Copper ≈ 4.7 eV, '
           'zinc ≈ 4.3 eV, caesium ≈ 1.9 eV. It can be supplied by heat (thermionic emission: vacuum tubes, the picture tube) or by light (the photoelectric effect).')),
        (L("Ikki metall kontakti", 'Контакт двух металлов', 'Two metals in contact'),
         L("Chiqish ishlari har xil ikki metall tutashtirilsa, elektronlar chiqish ishi kichik metalldan kattasiga o'tadi, toki Fermi sathlari tenglashguncha. Natijada ular orasida "
           "kontakt potensiallar farqi Δφ = (A₁ − A₂)/e paydo bo'ladi (A. Volta). Agar ikki kavsharning harorati har xil bo'lsa, zanjirda termo-EYuK hosil bo'ladi — termojuft "
           "(T. Zeebek, 1821) shu bilan haroratni o'lchaydi.",
           'При соединении двух металлов с разной работой выхода электроны переходят из металла с меньшей работой выхода в металл с большей, пока не выравняются уровни Ферми. '
           'Между ними возникает контактная разность потенциалов Δφ = (A₁ − A₂)/e (А. Вольта). Если два спая имеют разную температуру, в цепи возникает термо-ЭДС — термопара '
           '(Т. Зеебек, 1821) так измеряет температуру.',
           'When two metals with different work functions touch, electrons flow from the one with the smaller work function to the other until the Fermi levels match. A contact '
           'potential Δφ = (A₁ − A₂)/e appears between them (A. Volta). If two junctions are at different temperatures a thermo-emf drives a current: a thermocouple '
           '(T. Seebeck, 1821) measures temperature this way.')),
        (L("p–n o'tish", 'p–n-переход', 'The p–n junction'),
         L("Bitta kristallning bir qismi p-, ikkinchisi n-tur bo'lsa, chegarada elektronlar p ga, kovaklar n ga diffuziyalanib rekombinatsiyalanadi. Chegarada harakatsiz ionlar "
           "qoladi: p tomonda manfiy akseptorlar, n tomonda musbat donorlar — tashuvchisi kam kambag'allashgan qatlam (~1 μm). Ularning maydoni keyingi diffuziyani to'xtatadi; "
           "potensial to'siq kremniyda ≈ 0,6–0,7 V. To'siq U₀ = (kT/e)·ln(Nₐ·Nᴅ/nᵢ²).",
           'Если одна часть кристалла p-типа, а другая n-типа, на границе электроны диффундируют в p, дырки в n и рекомбинируют. На границе остаются неподвижные ионы: в p — '
           'отрицательные акцепторы, в n — положительные доноры; это обеднённый носителями слой (~1 мкм). Их поле останавливает дальнейшую диффузию; потенциальный барьер в кремнии '
           '≈ 0,6–0,7 В. Барьер U₀ = (kT/e)·ln(Nₐ·Nᴅ/nᵢ²).',
           'If one part of a crystal is p-type and the other n-type, electrons diffuse into p and holes into n at the border and recombine. Fixed ions remain: negative acceptors on '
           'the p side, positive donors on the n side, forming a depletion layer (~1 μm) with few carriers. Their field stops further diffusion; the potential barrier in silicon is '
           '≈ 0.6–0.7 V, U₀ = (kT/e)·ln(Nₐ·Nᴅ/nᵢ²).')),
        (L("To'g'ri va teskari ulanish", 'Прямое и обратное включение', 'Forward and reverse bias'),
         L("To'g'ri ulashda (+ p ga, − n ga) tashqi kuchlanish to'siqni pasaytiradi, qatlam torayadi, asosiy tashuvchilar oqimi keskin ortadi — tok katta. Teskari ulashda to'siq "
           "baland, qatlam kengayadi, faqat asosiy bo'lmagan tashuvchilarning juda kichik toki I₀ (nA–μA) oqadi. Shuning uchun diod tokni bir tomonga o'tkazadi — o'zgaruvchan tokni "
           "to'g'rilaydi. Svetodiodda (GaAs, GaN) to'g'ri tokda elektron va kovak rekombinatsiyasi foton chiqaradi, quyosh elementida esa aksincha: foton juft hosil qiladi.",
           'При прямом включении (+ к p, − к n) внешнее напряжение понижает барьер, слой сужается, поток основных носителей резко растёт — ток велик. При обратном барьер высокий, слой '
           'расширяется, течёт лишь очень малый ток неосновных носителей I₀ (нА–мкА). Поэтому диод пропускает ток в одну сторону — выпрямляет переменный ток. В светодиоде (GaAs, GaN) '
           'при прямом токе рекомбинация электрона и дырки испускает фотон, а в солнечном элементе наоборот: фотон рождает пару.',
           'In forward bias (+ to p, − to n) the outside voltage lowers the barrier, the layer narrows and the flow of majority carriers shoots up: a large current. In reverse bias the '
           'barrier is high, the layer widens and only a tiny current I₀ (nA–μA) of minority carriers flows. So a diode passes current one way and rectifies AC. In an LED (GaAs, GaN) '
           'forward current makes electrons and holes recombine and emit photons; a solar cell does the reverse, a photon creating a pair.')),
        (L("Volt-amper xarakteristika", 'Вольт-амперная характеристика', 'The current-voltage characteristic'),
         L("Ideal diod toki (Shokli tenglamasi): I = I₀·(exp(eU/kT) − 1). To'g'ri ulashda U ≈ 0,6 V dan keyin tok eksponenta bo'yicha tez o'sadi; teskari ulashda I ≈ −I₀ va "
           "deyarli o'zgarmaydi, katta teskari kuchlanishda esa teshilish (pробой) yuz beradi — stabilitronlar shu bilan ishlaydi. Metall–yarimo'tkazgich kontakti ham to'g'rilovchi "
           "bo'lishi mumkin (Shottki diodi) — u tezroq ishlaydi.",
           'Ток идеального диода (уравнение Шокли): I = I₀·(exp(eU/kT) − 1). При прямом включении после U ≈ 0,6 В ток растёт по экспоненте; при обратном I ≈ −I₀ и почти не меняется, '
           'а при большом обратном напряжении наступает пробой — на этом работают стабилитроны. Контакт металл — полупроводник тоже может выпрямлять (диод Шоттки) — он работает быстрее.',
           'The ideal diode current (Shockley’s equation) is I = I₀·(exp(eU/kT) − 1). Forward, past U ≈ 0.6 V, the current climbs exponentially; reverse, I ≈ −I₀ and hardly changes, '
           'until a large reverse voltage causes breakdown, which Zener diodes use. A metal–semiconductor contact can also rectify (a Schottky diode), and works faster.')),
    ],
    PAGE('I = I₀·(exp(eU/kT) − 1)',
         [('I₀', L('teskari to\'yinish toki', 'обратный ток насыщения', 'reverse saturation current')), ('U', L('kuchlanish (+ p da)', 'напряжение (+ на p)', 'voltage (+ on p)')), ('kT/e', L('≈ 0,026 V xona haroratida', '≈ 0,026 В при комнатной температуре', '≈ 0.026 V at room temperature'))],
         L("Diod teskari ulandi (+ n ga). Lampa yonadimi?", 'Диод включили в обратном направлении (+ к n). Загорится ли лампа?', 'The diode is reverse-biased (+ to n). Does the lamp light?'),
         [L("yo'q, tok juda kichik", 'нет, ток очень мал', 'no, the current is tiny'), L('ha, yorqinroq', 'да, ярче', 'yes, brighter'), L('ha, odatdagidek', 'да, как обычно', 'yes, as usual')], 0,
         L("Teskari ulashda to'siq ortadi, faqat I₀ oqadi.", 'При обратном включении барьер растёт, течёт только I₀.', 'In reverse the barrier grows and only I₀ flows.')),
    LAB('diode', [
        ST(L('Chiqish ishi', 'Работа выхода', 'The work function'),
           L("Mis blokiga foton tushadi va elektronni urib chiqaradi: elektron chiqishi uchun foton energiyasi chiqish ishidan katta bo'lishi kerak.",
             'На медный брусок падает фотон и выбивает электрон: чтобы электрон вылетел, энергия фотона должна превышать работу выхода.',
             'A photon hits a copper block and knocks out an electron: to leave, the electron needs more energy than the work function.'),
           f='A = e·φ'),
        ST(L('Ikki metall kontakti', 'Контакт двух металлов', 'Two metals touching'),
           L("Mis va rux tutashtiriladi. Kartochkada energiya diagrammasi: elektronlar rux tomonidan misga o'tadi, Fermi sathlari tenglashadi va kontakt potensiallar farqi paydo bo'ladi.",
             'Медь и цинк соприкасаются. На карточке энергетическая диаграмма: электроны переходят из цинка в медь, уровни Ферми выравниваются, возникает контактная разность потенциалов.',
             'Copper and zinc are brought together. The card shows the energy diagram: electrons pass from zinc to copper, the Fermi levels match and a contact potential appears.'),
           f='Δφ = (A₁ − A₂)/e'),
        ST(L("p–n o'tish", 'p–n-переход', 'The p–n junction'),
           L("p (pushti, kovaklar) va n (ko'k, elektronlar) qismlar tutashdi. Chegarada tashuvchilar rekombinatsiyalanadi, harakatsiz ionlar qoladi va ularning E maydoni diffuziyani to'xtatadi.",
             'Части p (розовая, дырки) и n (голубая, электроны) соединены. На границе носители рекомбинируют, остаются неподвижные ионы, и их поле E останавливает диффузию.',
             'The p part (pink, holes) and the n part (blue, electrons) are joined. At the border the carriers recombine, fixed ions remain, and their field E stops the diffusion.'),
           f='U₀ = (kT/e)·ln(nₙ·nₚ/nᵢ²)'),
        ST(L("To'g'ri ulash", 'Прямое включение', 'Forward bias'),
           L("Batareya + qutbi p ga ulandi. Qatlam torayadi, elektronlar va kovaklar chegaradan o'tib bir-biriga qarab oqadi; chegara yonida elektron kovakka tushadi va ikkalasi yo'qoladi (rekombinatsiya), simlar esa uchlardan yangilarini olib keladi — zanjirda katta tok, lampa yonadi. Kartochkadagi nuqta VAX ning tik qismida.",
             'Плюс батареи подключён к p. Слой сужается, электроны и дырки текут через границу навстречу друг другу; у границы электрон падает в дырку и оба исчезают (рекомбинация), а провода подводят новые с концов — в цепи большой ток, лампа горит. Точка на карточке — на крутом участке ВАХ.',
             'The battery’s + goes to p. The layer narrows and electrons and holes stream across towards each other; near the junction an electron drops into a hole and both vanish (recombination), while the wires bring new ones in at the ends: a large current flows and the lamp lights. The dot on the card sits on the steep part of the curve.'),
           f='I = I₀·(exp(eU/kT) − 1)'),
        ST(L('Teskari ulash', 'Обратное включение', 'Reverse bias'),
           L("Batareya teskari burildi. Tashuvchilar chegaradan uzoqlashadi, qatlam kengayadi, tok deyarli yo'q — lampa o'chadi. Diod tokni faqat bir tomonga o'tkazadi.",
             'Батарею перевернули. Носители уходят от границы, слой расширяется, тока почти нет — лампа гаснет. Диод пропускает ток только в одну сторону.',
             'The battery is turned round. The carriers pull away from the border, the layer widens and almost no current flows: the lamp goes out. The diode conducts one way only.'),
           f='I ≈ −I₀'),
    ]),
    [
        EX(L("Mis (A = 4,7 eV) va rux (A = 4,3 eV) orasidagi kontakt potensiallar farqini toping.", 'Найдите контактную разность потенциалов меди (A = 4,7 эВ) и цинка (A = 4,3 эВ).',
             'Find the contact potential between copper (A = 4.7 eV) and zinc (A = 4.3 eV).'),
           ['Δφ = (A₁ − A₂)/e = 4,7 − 4,3', 'Δφ = 0,4 [V]'],
           L('Δφ = 0,4 V', 'Δφ = 0,4 В', 'Δφ = 0.4 V'), lambda: close(4.7 - 4.3, .4)),
        EX(L("Diod: I₀ = 1·10⁻¹² A, U = 0,6 V, kT/e = 0,026 V. Tokni toping.", 'Диод: I₀ = 1·10⁻¹² А, U = 0,6 В, kT/e = 0,026 В. Найдите ток.', 'A diode: I₀ = 1·10⁻¹² A, U = 0.6 V, kT/e = 0.026 V. Find the current.'),
           ['I = I₀·(exp(0,6/0,026) − 1)', 'I ≈ 10⁻¹² · 1,05·10¹⁰ ≈ 0,0105 [A]'],
           L('I ≈ 10 mA', 'I ≈ 10 мА', 'I ≈ 10 mA'), lambda: close(1e-12 * (exp(.6 / .026) - 1), .01054, 2e-2)),
        EX(L("Shu diodda kuchlanish 0,06 V ga oshirilsa, tok necha marta ortadi?", 'Во сколько раз вырастет ток этого диода, если напряжение увеличить на 0,06 В?', 'By what factor does the current grow if the voltage is raised by 0.06 V?'),
           ['I₂/I₁ = exp(0,06/0,026)', 'I₂/I₁ ≈ 10'],
           L('≈ 10 marta', '≈ в 10 раз', 'about 10 times'), lambda: close(exp(.06 / .026), 10.06, 2e-2)),
    ],
    [
        Q(L("To'g'ri ulashda kambag'allashgan qatlam:", 'При прямом включении обеднённый слой:', 'In forward bias the depletion layer:'),
          [L('torayadi', 'сужается', 'narrows'), L('kengayadi', 'расширяется', 'widens'), L("o'zgarmaydi", 'не меняется', 'stays the same'), L("yo'qoladi va qaytmaydi", 'исчезает навсегда', 'vanishes for good')], 0,
          L("Tashqi kuchlanish to'siqni pasaytiradi.", 'Внешнее напряжение понижает барьер.', 'The outside voltage lowers the barrier.')),
        Q(L("Diod nima uchun ishlatiladi?", 'Для чего применяют диод?', 'What is a diode used for?'),
          [L("o'zgaruvchan tokni to'g'rilash", 'выпрямление переменного тока', 'rectifying AC'), L('tokni kuchaytirish', 'усиление тока', 'amplifying current'), L("sig'im to'plash", 'накопление ёмкости', 'storing charge'), L('chastota o\'lchash', 'измерение частоты', 'measuring frequency')], 0,
          L("U tokni bir tomonga o'tkazadi.", 'Он проводит ток в одну сторону.', 'It conducts one way.')),
        Q(L("Kremniy p–n o'tishining to'siq kuchlanishi taxminan:", 'Высота барьера кремниевого p–n-перехода примерно:', 'The barrier of a silicon p–n junction is about:'),
          [L('0,6–0,7 V', '0,6–0,7 В', '0.6–0.7 V'), L('12 V', '12 В', '12 V'), L('0,001 V', '0,001 В', '0.001 V'), L('220 V', '220 В', '220 V')], 0,
          L("Diod ≈ 0,6 V dan keyin ochiladi.", 'Диод открывается примерно с 0,6 В.', 'The diode opens from about 0.6 V.')),
        Q(L("Ikki metall tutashganda elektronlar qayerga o'tadi?", 'Куда переходят электроны при контакте двух металлов?', 'Where do electrons go when two metals touch?'),
          [L("chiqish ishi kattaroq metallga", 'в металл с большей работой выхода', 'into the metal with the larger work function'), L('kichigiga', 'в металл с меньшей', 'into the smaller one'), L("hech qayerga", 'никуда', 'nowhere'), L('havoga', 'в воздух', 'into the air')], 0,
          L("Fermi sathlari tenglashguncha.", 'Пока не выровняются уровни Ферми.', 'Until the Fermi levels match.')),
        Q(L("Svetodiod qanday ishlaydi?", 'Как работает светодиод?', 'How does an LED work?'),
          [L("elektron va kovak rekombinatsiyasi foton chiqaradi", 'рекомбинация электрона и дырки испускает фотон', 'electron-hole recombination emits a photon'), L('sim qiziydi', 'нагревается нить', 'a filament glows'), L('gaz zaryadsizlanadi', 'газовый разряд', 'a gas discharge'), L('fotoeffekt', 'фотоэффект', 'the photoelectric effect')], 0,
          L("To'g'ri tokda, p–n o'tishda.", 'При прямом токе, в p–n-переходе.', 'With forward current, at the p–n junction.')),
    ]))

# ------------------------------------------------------------------------------------------------- M12
TOPICS.append(T(
    'nucl', '☢️',
    L("Atom yadrosi fizikasi", 'Физика атомного ядра', 'Nuclear physics'),
    L("Atom elektr stansiyalari, tibbiyotdagi radioizotoplar (PET, nur terapiyasi), radiouglerod usulida yoshni aniqlash, Quyosh energiyasi va tutun datchiklari — yadro fizikasining "
      "natijalari. A. Bekkerel (1896) radioaktivlikni, E. Rezerford (1911) yadroni, J. Chedvik (1932) neytronni, O. Gan va F. Shtrassman (1938) uran bo'linishini kashf etdi. "
      "Mavzuda yadroning tarkibi, zaryadi, o'lchami va massasi, massa defekti va bog'lanish energiyasi, yadro kuchlari, radioaktivlik (α, β, γ), yemirilish qonuni va yadro "
      "bo'linishi o'rganiladi.",
      'Атомные электростанции, радиоизотопы в медицине (ПЭТ, лучевая терапия), радиоуглеродное датирование, энергия Солнца и дымовые датчики — результаты ядерной физики. '
      'А. Беккерель (1896) открыл радиоактивность, Э. Резерфорд (1911) — ядро, Дж. Чедвик (1932) — нейтрон, О. Ган и Ф. Штрассман (1938) — деление урана. В теме: состав, заряд, '
      'размер и масса ядра, дефект массы и энергия связи, ядерные силы, радиоактивность (α, β, γ), закон распада и деление ядер.',
      'Nuclear power plants, medical radioisotopes (PET, radiotherapy), radiocarbon dating, the Sun’s energy and smoke detectors all come from nuclear physics. H. Becquerel (1896) '
      'discovered radioactivity, E. Rutherford (1911) the nucleus, J. Chadwick (1932) the neutron, and O. Hahn and F. Strassmann (1938) the fission of uranium. This topic covers the '
      'composition, charge, size and mass of the nucleus, the mass defect and binding energy, nuclear forces, radioactivity (α, β, γ), the decay law and fission.'),
    [
        (L("Yadroning tarkibi", 'Состав ядра', 'What a nucleus is made of'),
         L("Yadro protonlar (zaryad +e, mₚ = 1,6726·10⁻²⁷ kg) va neytronlardan (zaryadsiz, mₙ = 1,6749·10⁻²⁷ kg) iborat; ular umumiy nom bilan nuklonlar. Z — zaryad soni "
           "(protonlar, element tartib raqami), N — neytronlar soni, A = Z + N — massa soni; yozuv ᴬX, masalan ¹²C, ²³⁵U. Bir xil Z, har xil N — izotoplar (¹H, ²H, ³H).",
           'Ядро состоит из протонов (заряд +e, mₚ = 1,6726·10⁻²⁷ кг) и нейтронов (без заряда, mₙ = 1,6749·10⁻²⁷ кг); вместе — нуклоны. Z — зарядовое число (протоны, порядковый '
           'номер элемента), N — число нейтронов, A = Z + N — массовое число; запись ᴬX, например ¹²C, ²³⁵U. Одинаковый Z, разный N — изотопы (¹H, ²H, ³H).',
           'A nucleus is made of protons (charge +e, mₚ = 1.6726·10⁻²⁷ kg) and neutrons (no charge, mₙ = 1.6749·10⁻²⁷ kg), together called nucleons. Z is the charge number '
           '(protons, the element’s atomic number), N the number of neutrons and A = Z + N the mass number, written ᴬX, e.g. ¹²C, ²³⁵U. The same Z with different N gives isotopes (¹H, ²H, ³H).')),
        (L("O'lcham va yadro kuchlari", 'Размер и ядерные силы', 'Size and nuclear forces'),
         L("Yadro radiusi R = R₀·∛A, R₀ ≈ 1,2 fm (1 fm = 10⁻¹⁵ m): atomdan ~10⁵ marta kichik, lekin deyarli butun massa unda. Yadro zichligi ≈ 2·10¹⁷ kg/m³ va A ga bog'liq emas. "
           "Protonlar bir-birini itaradi, ammo yadroni kuchli o'zaro ta'sir — yadro kuchlari ushlab turadi: ular elektrdan ~100 marta kuchli, zaryadga bog'liq emas va faqat ~2 fm "
           "masofada ta'sir qiladi (to'yinish xossasi).",
           'Радиус ядра R = R₀·∛A, R₀ ≈ 1,2 фм (1 фм = 10⁻¹⁵ м): в ~10⁵ раз меньше атома, но в нём почти вся масса. Плотность ядра ≈ 2·10¹⁷ кг/м³ и не зависит от A. '
           'Протоны отталкиваются, но ядро удерживает сильное взаимодействие — ядерные силы: в ~100 раз сильнее электрических, не зависят от заряда и действуют только на ~2 фм '
           '(свойство насыщения).',
           'The radius is R = R₀·∛A with R₀ ≈ 1.2 fm (1 fm = 10⁻¹⁵ m): ~10⁵ times smaller than the atom, yet holding nearly all its mass. Nuclear density is ≈ 2·10¹⁷ kg/m³, whatever A. '
           'Protons repel each other, but the strong interaction, the nuclear force, holds the nucleus together: ~100 times stronger than the electric force, independent of charge '
           'and acting only over ~2 fm (it saturates).')),
        (L("Massa defekti va bog'lanish energiyasi", 'Дефект массы и энергия связи', 'Mass defect and binding energy'),
         L("Yadro massasi uning nuklonlari massalari yig'indisidan kichik: Δm = Z·mₚ + N·mₙ − Mᵧ — massa defekti. Bog'lanish energiyasi Eʙ = Δm·c² (1 u ↔ 931,5 MeV). "
           "⁴He uchun Eʙ = 28,3 MeV. Bir nuklonga to'g'ri keladigan Eʙ/A temir-56 atrofida eng katta (≈ 8,8 MeV), og'ir yadrolarda (U ≈ 7,6 MeV) va yengillarda kamroq. "
           "Shu sababli og'ir yadroni bo'lish (bo'linish) va yengillarni qo'shish (sintez) energiya chiqaradi.",
           'Масса ядра меньше суммы масс его нуклонов: Δm = Z·mₚ + N·mₙ − Mᵧ — дефект массы. Энергия связи Eʙ = Δm·c² (1 а. е. м. ↔ 931,5 МэВ). Для ⁴He Eʙ = 28,3 МэВ. '
           'Удельная энергия связи Eʙ/A наибольшая около железа-56 (≈ 8,8 МэВ), у тяжёлых (U ≈ 7,6 МэВ) и лёгких ядер меньше. Поэтому деление тяжёлого ядра и синтез лёгких '
           'выделяют энергию.',
           'A nucleus weighs less than its nucleons: Δm = Z·mₚ + N·mₙ − Mᵧ is the mass defect, and the binding energy is Eʙ = Δm·c² (1 u ↔ 931.5 MeV). For ⁴He, Eʙ = 28.3 MeV. '
           'The binding energy per nucleon, Eʙ/A, peaks near iron-56 (≈ 8.8 MeV) and is lower in heavy (U ≈ 7.6 MeV) and light nuclei. That is why splitting heavy nuclei (fission) '
           'and joining light ones (fusion) both release energy.')),
        (L("Radioaktivlik", 'Радиоактивность', 'Radioactivity'),
         L("Beqaror yadrolar o'z-o'zidan nurlanish chiqarib yemiriladi. α-yemirilish: ⁴He yadrosi chiqadi, A 4 ga, Z 2 ga kamayadi (²³⁸U → ²³⁴Th + α); α-zarralarni qog'oz varag'i "
           "to'xtatadi. β⁻-yemirilish: neytron protonga aylanib, elektron va antineytrino chiqadi (n → p + e⁻ + ν̃), Z 1 ga ortadi; ularni bir necha mm alyuminiy to'xtatadi. "
           "γ-nurlanish: qo'zg'algan yadro foton chiqaradi, A va Z o'zgarmaydi; uni qalin qo'rg'oshin yoki beton susaytiradi.",
           'Нестабильные ядра самопроизвольно распадаются с излучением. α-распад: вылетает ядро ⁴He, A уменьшается на 4, Z на 2 (²³⁸U → ²³⁴Th + α); α-частицы останавливает лист бумаги. '
           'β⁻-распад: нейтрон превращается в протон с вылетом электрона и антинейтрино (n → p + e⁻ + ν̃), Z растёт на 1; их задерживают несколько мм алюминия. '
           'γ-излучение: возбуждённое ядро испускает фотон, A и Z не меняются; его ослабляет толстый свинец или бетон.',
           'Unstable nuclei decay of their own accord, giving off radiation. Alpha decay: a ⁴He nucleus flies out and A falls by 4, Z by 2 (²³⁸U → ²³⁴Th + α); a sheet of paper stops alpha particles. '
           'Beta-minus decay: a neutron turns into a proton, emitting an electron and an antineutrino (n → p + e⁻ + ν̃), and Z rises by 1; a few mm of aluminium stop them. '
           'Gamma rays: an excited nucleus emits a photon with no change in A or Z; thick lead or concrete weakens them.')),
        (L("Yemirilish qonuni va bo'linish", 'Закон распада и деление', 'The decay law and fission'),
         L("Yemirilish tasodifiy, ammo ko'p yadrolar uchun N = N₀·exp(−λt); yarim yemirilish davri T½ = ln2/λ — yadrolarning yarmi yemiriladigan vaqt (¹³¹I 8 kun, ¹⁴C 5730 yil, "
           "²³⁸U 4,47·10⁹ yil). ²³⁵U sekin neytronni yutib ikki bo'lakka bo'linadi (masalan ¹⁴¹Ba + ⁹²Kr), 2–3 neytron va ≈ 200 MeV energiya chiqaradi. Neytronlar keyingi yadrolarni "
           "bo'ladi — zanjir reaksiya; reaktorda u boshqariladi (sekinlatgich, rostlovchi sterjenlar).",
           'Распад случаен, но для множества ядер N = N₀·exp(−λt); период полураспада T½ = ln2/λ — время, за которое распадается половина ядер (¹³¹I 8 суток, ¹⁴C 5730 лет, '
           '²³⁸U 4,47·10⁹ лет). ²³⁵U, поглотив медленный нейтрон, делится на два осколка (например, ¹⁴¹Ba + ⁹²Kr), испуская 2–3 нейтрона и ≈ 200 МэВ. Нейтроны делят следующие ядра — '
           'цепная реакция; в реакторе она управляется (замедлитель, регулирующие стержни).',
           'Decay is random, but for many nuclei N = N₀·exp(−λt); the half-life T½ = ln2/λ is the time for half of them to decay (¹³¹I 8 days, ¹⁴C 5730 years, ²³⁸U 4.47·10⁹ years). '
           '²³⁵U absorbs a slow neutron and splits into two fragments (e.g. ¹⁴¹Ba + ⁹²Kr), releasing 2–3 neutrons and ≈ 200 MeV. The neutrons split further nuclei in a chain reaction, '
           'which a reactor controls (a moderator, control rods).')),
    ],
    PAGE('N = N₀·exp(−λt)',
         [('N₀', L("boshlang'ich yadrolar soni", 'начальное число ядер', 'initial number of nuclei')), ('λ', L('yemirilish doimiysi', 'постоянная распада', 'decay constant')), ('T½', L('ln2/λ', 'ln2/λ', 'ln2/λ'))],
         L("Uchta yarim yemirilish davridan keyin yadrolarning qancha qismi qoladi?", 'Какая доля ядер останется через три периода полураспада?', 'What fraction of nuclei is left after three half-lives?'),
         [L('1/8', '1/8', '1/8'), L('1/3', '1/3', '1/3'), L('1/6', '1/6', '1/6')], 0,
         L("(½)³ = 1/8.", '(½)³ = 1/8.', '(½)³ = 1/8.')),
    LAB('nucleus', [
        ST(L('Uglerod-12 yadrosi', 'Ядро углерода-12', 'A carbon-12 nucleus'),
           L("Olti proton (qizil) va olti neytron (kulrang) zich to'plangan; nuklonlar tebranadi. Yadro radiusi massa sonining kub ildiziga proporsional.",
             'Шесть протонов (красные) и шесть нейтронов (серые) плотно упакованы; нуклоны дрожат. Радиус ядра пропорционален корню кубическому из массового числа.',
             'Six protons (red) and six neutrons (grey) pack tightly together and jiggle. The radius grows as the cube root of the mass number.'),
           f='R = R₀·∛A'),
        ST(L('Massa defekti', 'Дефект массы', 'The mass defect'),
           L("Tarozining chap pallasida ⁴He yadrosi, o'ngida alohida 2 proton va 2 neutron. Alohida nuklonlar og'irroq: farq Δm — bog'lanish energiyasi. Kartochkada Eʙ/A egri chizig'i, temirda cho'qqi.",
             'На левой чаше весов ядро ⁴He, на правой — отдельные 2 протона и 2 нейтрона. Отдельные нуклоны тяжелее: разница Δm — энергия связи. На карточке кривая Eʙ/A с пиком у железа.',
             'The left pan holds a ⁴He nucleus, the right pan 2 protons and 2 neutrons apart. The loose nucleons are heavier; the difference Δm is the binding energy. The card shows Eʙ/A, peaking at iron.'),
           f='Eʙ = Δm·c²'),
        ST(L('Alfa-yemirilish', 'Альфа-распад', 'Alpha decay'),
           L("Og'ir yadrodan ikki proton va ikki neytrondan iborat α-zarra uchib chiqadi. Yadro yangi elementga aylanadi.",
             'Из тяжёлого ядра вылетает α-частица из двух протонов и двух нейтронов. Ядро становится новым элементом.',
             'An alpha particle of two protons and two neutrons flies out of the heavy nucleus, which becomes a new element.'),
           f='ᴬX → ᴬ⁻⁴Y + ⁴He'),
        ST(L('Beta-yemirilish va gamma', 'Бета-распад и гамма', 'Beta decay and gamma'),
           L("Yadro ichidagi neytron protonga aylanadi (rangi o'zgaradi): elektron va antineytrino uchib chiqadi, so'ng qo'zg'algan yadro γ-foton chiqaradi.",
             'Нейтрон в ядре превращается в протон (меняет цвет): вылетают электрон и антинейтрино, затем возбуждённое ядро испускает γ-фотон.',
             'A neutron inside the nucleus turns into a proton (it changes colour): an electron and an antineutrino fly off, then the excited nucleus emits a gamma photon.'),
           f='n → p + e⁻ + ν̃'),
        ST(L('Yarim yemirilish davri', 'Период полураспада', 'The half-life'),
           L("100 ta yadro (yashil) tasodifiy yemiriladi (kulrang). Har 4 s da qolganlarning yarmi yemiriladi; kartochkada N(t) eksponenta.",
             '100 ядер (зелёные) распадаются случайно (серые). Каждые 4 с распадается половина оставшихся; на карточке экспонента N(t).',
             'A hundred nuclei (green) decay at random (grey). Every 4 s half of those left decay; the card shows the exponential N(t).'),
           f='N = N₀·exp(−λt),  T½ = ln2/λ'),
        ST(L('Uran bo\'linishi', 'Деление урана', 'Uranium fission'),
           L("Neytron ²³⁵U ga uriladi: yadro cho'ziladi va ikki bo'lakka bo'linadi, uch yangi neytron uchib chiqadi — ular zanjir reaksiyani davom ettiradi.",
             'Нейтрон ударяет ²³⁵U: ядро вытягивается и делится на два осколка, вылетают три новых нейтрона — они продолжают цепную реакцию.',
             'A neutron strikes ²³⁵U: the nucleus stretches and splits in two, and three new neutrons fly out to carry on the chain reaction.'),
           f='²³⁵U + n → ¹⁴¹Ba + ⁹²Kr + 3n'),
    ]),
    [
        EX(L("⁴He massa defekti 0,0304 u. Bog'lanish energiyasini toping (1 u = 931,5 MeV).", 'Дефект массы ⁴He 0,0304 а. е. м. Найдите энергию связи (1 а. е. м. = 931,5 МэВ).',
             'The mass defect of ⁴He is 0.0304 u. Find its binding energy (1 u = 931.5 MeV).'),
           ['Eʙ = Δm · 931,5 = 0,0304 · 931,5', 'Eʙ ≈ 28,3 [MeV]'],
           L('Eʙ ≈ 28,3 MeV', 'Eʙ ≈ 28,3 МэВ', 'Eʙ ≈ 28.3 MeV'), lambda: close(.0304 * 931.5, 28.32, 1e-3)),
        EX(L("²⁷Al yadrosi radiusini toping (R₀ = 1,2 fm).", 'Найдите радиус ядра ²⁷Al (R₀ = 1,2 фм).', 'Find the radius of a ²⁷Al nucleus (R₀ = 1.2 fm).'),
           ['R = R₀·∛A = 1,2 · ∛27 = 1,2 · 3', 'R = 3,6 [fm]'],
           L('R = 3,6 fm', 'R = 3,6 фм', 'R = 3.6 fm'), lambda: close(1.2 * 27 ** (1 / 3), 3.6)),
        EX(L("¹³¹I uchun T½ = 8 kun. 24 kundan keyin 80 mg dan qancha qoladi?", 'Для ¹³¹I T½ = 8 суток. Сколько останется из 80 мг через 24 суток?', 'For ¹³¹I T½ = 8 days. How much of 80 mg is left after 24 days?'),
           ['t/T½ = 24/8 = 3', 'm = 80 · (½)³ = 10 [mg]'],
           L('10 mg', '10 мг', '10 mg'), lambda: close(80 * .5 ** 3, 10)),
        EX(L("¹⁴C uchun T½ = 5730 yil. Yemirilish doimiysini toping (1/yil).", 'Для ¹⁴C T½ = 5730 лет. Найдите постоянную распада (1/год).', 'For ¹⁴C T½ = 5730 years. Find the decay constant (per year).'),
           ['λ = ln2/T½ = 0,693/5730', 'λ ≈ 1,21·10⁻⁴'],
           L('λ ≈ 1,21·10⁻⁴ yil⁻¹', 'λ ≈ 1,21·10⁻⁴ год⁻¹', 'λ ≈ 1.21·10⁻⁴ per year'), lambda: close(log(2) / 5730, 1.2097e-4, 1e-3)),
        EX(L("Bitta ²³⁵U bo'linishida 200 MeV chiqadi. 1 g ²³⁵U to'liq bo'linsa, qancha energiya (J) chiqadi?", 'При делении одного ядра ²³⁵U выделяется 200 МэВ. Сколько энергии (Дж) даёт полное деление 1 г ²³⁵U?',
             'Each fission of ²³⁵U releases 200 MeV. How much energy (J) does the complete fission of 1 g of ²³⁵U give?'),
           ['N = 6,02·10²³ / 235 ≈ 2,56·10²¹', 'E = N · 200 · 1,6·10⁻¹³ ≈ 8,2·10¹⁰ [J]'],
           L('E ≈ 8·10¹⁰ J', 'E ≈ 8·10¹⁰ Дж', 'E ≈ 8·10¹⁰ J'), lambda: close(6.022e23 / 235 * 200 * 1.602e-13, 8.21e10, 3e-3)),
    ],
    [
        Q(L("α-yemirilishda massa soni qanday o'zgaradi?", 'Как меняется массовое число при α-распаде?', 'How does the mass number change in alpha decay?'),
          [L('4 ga kamayadi', 'уменьшается на 4', 'falls by 4'), L('2 ga kamayadi', 'уменьшается на 2', 'falls by 2'), L("o'zgarmaydi", 'не меняется', 'stays the same'), L('1 ga ortadi', 'растёт на 1', 'rises by 1')], 0,
          L("⁴He yadrosi chiqadi.", 'Вылетает ядро ⁴He.', 'A ⁴He nucleus leaves.')),
        Q(L("Qaysi nurlanishning o'tuvchanligi eng katta?", 'Какое излучение самое проникающее?', 'Which radiation penetrates most?'),
          [L('γ', 'γ', 'gamma'), L('α', 'α', 'alpha'), L('β', 'β', 'beta'), L('hammasi bir xil', 'все одинаково', 'all the same')], 0,
          L("α ni qog'oz, β ni alyuminiy to'xtatadi; γ uchun qo'rg'oshin kerak.", 'α останавливает бумага, β — алюминий; для γ нужен свинец.', 'Paper stops alpha, aluminium beta; gamma needs lead.')),
        Q(L("Izotoplar nimasi bilan farq qiladi?", 'Чем отличаются изотопы?', 'How do isotopes differ?'),
          [L('neytronlar soni', 'числом нейтронов', 'the number of neutrons'), L('protonlar soni', 'числом протонов', 'the number of protons'), L('elektronlar soni', 'числом электронов', 'the number of electrons'), L('zaryadi', 'зарядом', 'their charge')], 0,
          L("Z bir xil, N har xil.", 'Z одинаков, N разный.', 'Same Z, different N.')),
        Q(L("Bir nuklonga bog'lanish energiyasi qaysi yadroda eng katta?", 'У какого ядра наибольшая удельная энергия связи?', 'Which nucleus has the largest binding energy per nucleon?'),
          [L('temir-56', 'железо-56', 'iron-56'), L('uran-238', 'уран-238', 'uranium-238'), L('vodorod-2', 'водород-2', 'hydrogen-2'), L('geliy-3', 'гелий-3', 'helium-3')], 0,
          L("≈ 8,8 MeV — eng barqaror yadrolar.", '≈ 8,8 МэВ — самые устойчивые ядра.', '≈ 8.8 MeV: the most stable nuclei.')),
        Q(L("Zanjir reaksiyani nima davom ettiradi?", 'Что поддерживает цепную реакцию?', 'What keeps a chain reaction going?'),
          [L('bo\'linishda chiqqan neytronlar', 'нейтроны, вылетающие при делении', 'neutrons released by fission'), L('elektronlar', 'электроны', 'electrons'), L('γ-nurlar', 'γ-лучи', 'gamma rays'), L('protonlar', 'протоны', 'protons')], 0,
          L("Har bir bo'linish 2–3 neytron beradi.", 'Каждое деление даёт 2–3 нейтрона.', 'Each fission gives 2–3 neutrons.')),
    ]))
