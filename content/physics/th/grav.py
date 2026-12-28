# M7 Butun olam tortishish qonuni: the department's presentation "2-mavzu Nyuton qonunlari" (gravitation, weight, weight in a lift,
# weightlessness) and "3-mavzu Energiya" (gravitational potential energy), with the lecture's short theory.
from content.physics.base import L, IMG
from content.physics.th import OLD
from content.physics.th.kin import cap

TH = [
  (L("Dars rejasi (80 daqiqa)", "План занятия (80 минут)", "Class plan (80 minutes)"),
   L("Mavzu: butun olam tortishish qonuni, og'irlik, Kepler qonunlari va kosmik tezliklar.\n"
     "• Kirish (10 daqiqa): olma va Oy nima uchun bir xil qonunga bo'ysunadi?\n"
     "• 1-savol (20 daqiqa): tortishish qonuni, gravitatsiya doimiysi va uning o'lchanishi; gravitatsion maydon, g ning balandlikka bog'liqligi.\n"
     "• 2-savol (15 daqiqa): og'irlik kuchi va jism og'irligi; liftdagi og'irlik, vaznsizlik.\n"
     "• 3-savol (20 daqiqa): Kepler qonunlari; birinchi va ikkinchi kosmik tezliklar, sun'iy yo'ldoshlar.\n"
     "• Animatsiya, misollar va test (15 daqiqa).",
     "Тема: закон всемирного тяготения, вес, законы Кеплера и космические скорости.\n"
     "• Введение (10 минут): почему яблоко и Луна подчиняются одному закону?\n"
     "• Вопрос 1 (20 минут): закон тяготения, гравитационная постоянная и её измерение; поле тяготения, зависимость g от высоты.\n"
     "• Вопрос 2 (15 минут): сила тяжести и вес тела; вес в лифте, невесомость.\n"
     "• Вопрос 3 (20 минут): законы Кеплера; первая и вторая космические скорости, искусственные спутники.\n"
     "• Анимация, примеры и тест (15 минут).",
     "Topic: the law of universal gravitation, weight, Kepler's laws and the cosmic velocities.\n"
     "• Introduction (10 minutes): why do an apple and the Moon obey the same law?\n"
     "• Question 1 (20 minutes): the law of gravitation, the gravitational constant and how it was measured; the gravitational field, how g changes with height.\n"
     "• Question 2 (15 minutes): the force of gravity and the weight of a body; weight in a lift, weightlessness.\n"
     "• Question 3 (20 minutes): Kepler's laws; the first and second cosmic velocities, artificial satellites.\n"
     "• Animation, worked examples and test (15 minutes).")),
  OLD(0),
  (L("Gravitatsiya doimiysi qanday o'lchangan", "Как измерили гравитационную постоянную", "How the gravitational constant was measured"),
   L("I. Nyuton tortishish qonunini 1687-yilda «Natural falsafaning matematik asoslari» kitobida e'lon qilgan, lekin γ ning qiymatini "
     "bilmagan. Uni birinchi bo'lib G. Kavendish 1798-yilda buralish torozisi bilan o'lchagan: ingichka ipga osilgan yengil "
     "koromislodagi kichik qo'rg'oshin sharlar yonidagi katta sharlarga tortilib, ipni juda kichik burchakka buradi; burchakni o'lchab, "
     "kuch topiladi (buralish deformatsiyasi φ = kM ga qarang).\n"
     "Hozirgi qiymat: γ = 6,674·10⁻¹¹ N·m²/kg² (taqdimotda 6,67·10⁻¹¹). Bu juda kichik son: 1 m masofadagi ikkita 1 kg li jism atigi "
     "6,67·10⁻¹¹ N kuch bilan tortishadi, shuning uchun kundalik buyumlar orasidagi tortishishni sezmaymiz.\n"
     "γ ma'lum bo'lgach, Yer massasini «tortish» mumkin bo'ldi: mg = γMm/R² dan M = gR²/γ ≈ 9,8·(6,37·10⁶)²/6,67·10⁻¹¹ ≈ 6·10²⁴ kg.",
     "И. Ньютон опубликовал закон тяготения в 1687 году в «Математических началах натуральной философии», но значения γ не знал. "
     "Впервые её измерил Г. Кавендиш в 1798 году с помощью крутильных весов: маленькие свинцовые шары на лёгком коромысле, подвешенном "
     "на тонкой нити, притягиваются к большим шарам и закручивают нить на очень малый угол; измерив угол, находят силу (см. кручение φ = kM).\n"
     "Современное значение: γ = 6,674·10⁻¹¹ Н·м²/кг² (в презентации 6,67·10⁻¹¹). Это очень малое число: два тела по 1 кг на расстоянии 1 м "
     "притягиваются с силой всего 6,67·10⁻¹¹ Н, поэтому притяжения между обычными предметами мы не замечаем.\n"
     "Зная γ, можно «взвесить» Землю: из mg = γMm/R² M = gR²/γ ≈ 9,8·(6,37·10⁶)²/6,67·10⁻¹¹ ≈ 6·10²⁴ кг.",
     "I. Newton published the law of gravitation in 1687 in the Mathematical Principles of Natural Philosophy, but did not know γ. "
     "H. Cavendish first measured it in 1798 with a torsion balance: small lead balls on a light beam hung from a thin fibre are pulled "
     "toward large balls and twist the fibre through a tiny angle; measuring the angle gives the force (see torsion, φ = kM).\n"
     "Today's value: γ = 6.674·10⁻¹¹ N·m²/kg² (6.67·10⁻¹¹ in the presentation). It is tiny: two 1 kg bodies 1 m apart attract with only "
     "6.67·10⁻¹¹ N, which is why we never notice the pull between everyday objects.\n"
     "Once γ was known, the Earth could be 'weighed': from mg = γMm/R², M = gR²/γ ≈ 9.8·(6.37·10⁶)²/6.67·10⁻¹¹ ≈ 6·10²⁴ kg.")),
  OLD(1),
  (L("Erkin tushish tezlanishining balandlikka bog'liqligi", "Зависимость ускорения свободного падения от высоты", "How free-fall acceleration changes with height"),
   L("Yer sirtida g₀ = γM/R², h balandlikda g = γM/(R + h)² = g₀·R²/(R + h)².\n"
     "• h = 400 km (Xalqaro kosmik stansiya): g ≈ 9,8·(6371/6771)² ≈ 8,7 m/s² — sirtdagidan atigi 11% kam. Demak stansiyadagi "
     "kosmonavtlar tortishish yo'qligi uchun emas, balki erkin tushayotgani uchun vaznsiz.\n"
     "• h = R (≈ 6400 km): g = g₀/4 ≈ 2,45 m/s².\n"
     "Yer sirtida ham g bir xil emas: Yer aylanishi va qutblardagi siqilganligi sababli ekvatorda ≈ 9,78 m/s², qutbda ≈ 9,83 m/s². "
     "Normal (standart) qiymat g = 9,80665 m/s².",
     "На поверхности Земли g₀ = γM/R², на высоте h g = γM/(R + h)² = g₀·R²/(R + h)².\n"
     "• h = 400 км (Международная космическая станция): g ≈ 9,8·(6371/6771)² ≈ 8,7 м/с² — всего на 11% меньше, чем у поверхности. Значит, "
     "космонавты на станции невесомы не потому, что тяготения нет, а потому, что они свободно падают.\n"
     "• h = R (≈ 6400 км): g = g₀/4 ≈ 2,45 м/с².\n"
     "И на поверхности g неодинаково: из-за вращения Земли и её сплюснутости на экваторе ≈ 9,78 м/с², на полюсе ≈ 9,83 м/с². Нормальное "
     "(стандартное) значение g = 9,80665 м/с².",
     "At the Earth's surface g₀ = γM/R²; at a height h, g = γM/(R + h)² = g₀·R²/(R + h)².\n"
     "• h = 400 km (the International Space Station): g ≈ 9.8·(6371/6771)² ≈ 8.7 m/s², only 11% less than at the surface. So the "
     "astronauts are weightless not because gravity is absent but because they are in free fall.\n"
     "• h = R (≈ 6400 km): g = g₀/4 ≈ 2.45 m/s².\n"
     "Even at the surface g varies: because the Earth spins and is flattened, it is ≈ 9.78 m/s² at the equator and ≈ 9.83 m/s² at the "
     "poles. The standard value is g = 9.80665 m/s².")),
  (L("Og'irlik kuchi va jism og'irligi", "Сила тяжести и вес тела", "Gravity and the weight of a body"),
   L("Taqdimotda bu ikki tushuncha farqlanadi:\n"
     "• og'irlik kuchi P = mg — Yerning jismga ta'sir kuchi, jismga qo'yilgan;\n"
     "• jism og'irligi G — jismning tayanchga bosim kuchi yoki osmaga taranglik kuchi, tayanchga (osmaga) qo'yilgan. Nyutonning uchinchi "
     "qonuniga ko'ra u tayanch reaksiya kuchi N ga teng: G = N.\n"
     "Jism va tayanch tinch turgan yoki tekis harakatlanayotgan bo'lsa (a = 0), N = mg, ya'ni G = P = mg. Tezlanish bo'lsa, og'irlik "
     "og'irlik kuchidan farq qiladi — buni liftda ko'rish mumkin.",
     "В презентации эти два понятия различаются:\n"
     "• сила тяжести P = mg — сила, с которой Земля действует на тело, приложена к телу;\n"
     "• вес тела G — сила, с которой тело давит на опору или растягивает подвес, приложена к опоре (подвесу). По третьему закону Ньютона "
     "он равен силе реакции опоры N: G = N.\n"
     "Если тело с опорой покоится или движется равномерно (a = 0), N = mg, то есть G = P = mg. При ускорении вес отличается от силы тяжести — "
     "это видно в лифте.",
     "The presentation keeps these two ideas apart:\n"
     "• the force of gravity P = mg is the Earth's pull on the body and acts on the body;\n"
     "• the weight G is the force with which the body presses on its support or pulls its hanger, and acts on the support. By Newton's "
     "third law it equals the support's reaction N: G = N.\n"
     "If the body and its support are at rest or move uniformly (a = 0), N = mg, so G = P = mg. With an acceleration the weight differs "
     "from the force of gravity, as a lift shows."),
   IMG('newt_vazn1', cap("tinch turgan va yuqoriga tezlanayotgan lift: N = mg va N = m(g + a)", "лифт в покое и с ускорением вверх: N = mg и N = m(g + a)", "a lift at rest and accelerating up: N = mg and N = m(g + a)"))),
  (L("Liftdagi og'irlik. Vaznsizlik", "Вес в лифте. Невесомость", "Weight in a lift. Weightlessness"),
   L("Liftdagi m massali odam uchun Nyutonning ikkinchi qonuni (yuqoriga musbat): ma = N − mg.\n"
     "• Lift yuqoriga tezlanadi (a yuqoriga): N = m(g + a), G > mg — o'ta yuklanish. Raketa uchishida kosmonavtlar bir necha g "
     "yuklanishni sezadi.\n"
     "• Lift pastga tezlanadi: N = m(g − a), G < mg.\n"
     "• Lift erkin tushadi (a = g): N = m(g − g) = 0, G = 0 — vaznsizlik (taqdimotda «vaznsizlik» deb ko'rsatilgan).\n"
     "Misol: 60 kg odam 2 m/s² tezlanish bilan yuqoriga ko'tarilayotgan liftda tarozida 60·(9,8 + 2) = 708 N, ya'ni «72 kg» ni "
     "ko'rsatadi; pastga 2 m/s² bilan tushganda 468 N («48 kg»).",
     "Для человека массой m в лифте второй закон Ньютона (вверх — положительно): ma = N − mg.\n"
     "• Лифт ускоряется вверх: N = m(g + a), G > mg — перегрузка. При старте ракеты космонавты испытывают перегрузку в несколько g.\n"
     "• Лифт ускоряется вниз: N = m(g − a), G < mg.\n"
     "• Лифт свободно падает (a = g): N = m(g − g) = 0, G = 0 — невесомость (в презентации так и подписано).\n"
     "Пример: человек 60 кг в лифте, поднимающемся с ускорением 2 м/с², давит на весы с силой 60·(9,8 + 2) = 708 Н, весы показывают «72 кг»; "
     "при спуске с ускорением 2 м/с² — 468 Н («48 кг»).",
     "For a person of mass m in a lift, Newton's second law (up positive) gives ma = N − mg.\n"
     "• The lift accelerates upward: N = m(g + a), G > mg, an overload. At a rocket launch astronauts feel several g.\n"
     "• The lift accelerates downward: N = m(g − a), G < mg.\n"
     "• The lift falls freely (a = g): N = m(g − g) = 0, G = 0, weightlessness (labelled so in the presentation).\n"
     "Example: a 60 kg person in a lift rising with 2 m/s² presses on a scale with 60·(9.8 + 2) = 708 N, and the scale reads '72 kg'; "
     "going down with 2 m/s² it shows 468 N ('48 kg')."),
   IMG('newt_vazn2', cap("pastga tezlanish va erkin tushish: N = m(g − a), a = g da N = 0", "ускорение вниз и свободное падение: N = m(g − a), при a = g N = 0", "accelerating down and free fall: N = m(g − a), and N = 0 when a = g"))),
  OLD(2),
  OLD(3),
  OLD(4),
  (L("Sun'iy yo'ldoshlar va geostatsionar orbita", "Искусственные спутники и геостационарная орбита", "Satellites and the geostationary orbit"),
   L("Aylanma orbitadagi yo'ldosh uchun tortishish kuchi markazga intilma kuch vazifasini bajaradi: γMm/r² = mv²/r, bundan "
     "v = √(γM/r), davr T = 2πr/v. Uchinchi Kepler qonuni shundan kelib chiqadi: T² = 4π²r³/(γM).\n"
     "Geostatsionar yo'ldosh ekvator tekisligida Yer bilan bir xil davrda (yulduz sutkasi, ≈ 23 soat 56 daqiqa) aylanadi va osmonda "
     "qo'zg'almas turadi. Uning orbita radiusi ≈ 42 200 km, Yer sirtidan balandligi ≈ 35 800 km. Televidenie va aloqa yo'ldoshlari "
     "shu orbitada, shuning uchun likopcha antenna bir nuqtaga qaratib qo'yiladi.\n"
     "Navigatsiya yo'ldoshlari (GPS) ≈ 20 200 km balandlikda, Xalqaro kosmik stansiya ≈ 400 km da, ≈ 92 daqiqada bir aylanadi.",
     "Для спутника на круговой орбите сила тяготения служит центростремительной силой: γMm/r² = mv²/r, откуда v = √(γM/r), период "
     "T = 2πr/v. Отсюда следует третий закон Кеплера: T² = 4π²r³/(γM).\n"
     "Геостационарный спутник обращается в плоскости экватора с периодом вращения Земли (звёздные сутки, ≈ 23 ч 56 мин) и неподвижно висит "
     "на небе. Радиус его орбиты ≈ 42 200 км, высота над поверхностью ≈ 35 800 км. На этой орбите находятся спутники телевидения и связи, "
     "поэтому спутниковую антенну направляют в одну точку.\n"
     "Навигационные спутники (GPS) — на высоте ≈ 20 200 км, Международная космическая станция — на ≈ 400 км, оборот за ≈ 92 минуты.",
     "For a satellite in a circular orbit gravity provides the centripetal force: γMm/r² = mv²/r, so v = √(γM/r) and the period is "
     "T = 2πr/v. Kepler's third law follows: T² = 4π²r³/(γM).\n"
     "A geostationary satellite circles in the equatorial plane with the Earth's own period (a sidereal day, ≈ 23 h 56 min) and hangs "
     "still in the sky. Its orbital radius is ≈ 42,200 km, about 35,800 km above the surface. TV and communication satellites use this "
     "orbit, which is why a dish antenna points at one fixed spot.\n"
     "Navigation satellites (GPS) fly at ≈ 20,200 km; the International Space Station at ≈ 400 km, one turn in ≈ 92 minutes.")),
  (L("Nazorat savollari", "Контрольные вопросы", "Review questions"),
   L("• Tortishish kuchi masofaga qanday bog'liq? Masofa 3 marta oshsa, kuch necha marta kamayadi? (9 marta.)\n"
     "• Gravitatsiya doimiysini kim va qanday o'lchagan?\n"
     "• Og'irlik kuchi va og'irlik qanday farq qiladi? Ular qaysi jismga qo'yilgan?\n"
     "• 50 kg odam 3 m/s² tezlanish bilan yuqoriga ko'tarilayotgan liftda qancha og'irlikka ega? (640 N.)\n"
     "• Nega XKS dagi kosmonavtlar vaznsiz, holbuki u yerda g ≈ 8,7 m/s²?\n"
     "• Keplerning uch qonunini ayting. Ikkinchi qonun qaysi saqlanish qonunining natijasi?\n"
     "• Birinchi va ikkinchi kosmik tezliklar nimaga teng va ular qanday topiladi?",
     "• Как сила тяготения зависит от расстояния? Во сколько раз она уменьшится при утроении расстояния? (В 9 раз.)\n"
     "• Кто и как измерил гравитационную постоянную?\n"
     "• Чем сила тяжести отличается от веса? К каким телам они приложены?\n"
     "• Каков вес человека 50 кг в лифте, поднимающемся с ускорением 3 м/с²? (640 Н.)\n"
     "• Почему космонавты на МКС невесомы, хотя там g ≈ 8,7 м/с²?\n"
     "• Сформулируйте три закона Кеплера. Следствием какого закона сохранения является второй?\n"
     "• Чему равны первая и вторая космические скорости и как их находят?",
     "• How does gravity depend on distance? By what factor does it drop when the distance triples? (9 times.)\n"
     "• Who measured the gravitational constant, and how?\n"
     "• How do the force of gravity and weight differ? Which bodies do they act on?\n"
     "• What is the weight of a 50 kg person in a lift rising with 3 m/s²? (640 N.)\n"
     "• Why are the ISS astronauts weightless although g ≈ 8.7 m/s² there?\n"
     "• State Kepler's three laws. Which conservation law gives the second?\n"
     "• What are the first and second cosmic velocities, and how are they found?")),
]
