# Fizika, semester 1 (18 lectures): mechanics, molecular physics and thermodynamics, electricity and magnetism.
# The lecture list is the Fizika programme (kunduzgi, 2026-2027), M1-M18. Text (uz, ru, en); formulas as people write them.
from content.physics.base import L, Q, ST, LAB, PAGE, EX, T, close

TOPICS = []

# ------------------------------------------------------------------------------------------------- M1
TOPICS.append(T(
    'kin', '🚗',
    L("Fizika. Moddiy nuqtaning ilgarilanma harakati", 'Физика. Поступательное движение материальной точки', 'Physics. Translational motion of a material point'),
    L("Fizika tabiatning eng umumiy qonunlarini o'rganadi: muhandis qurgan har bir qurilma — ko'prik, dvigatel, mikrosxema, aloqa sputnigi — shu qonunlarga bo'ysunadi. "
      "Kurs mexanikadan boshlanadi, mexanika esa harakatni tavsiflashdan — kinematikadan. Jism qayerda, qanday tezlikda va qanday tezlanish bilan harakatlanmoqda: "
      "GPS navigator, avtomobilning ABS tizimi, robot qo'li va kompyuter o'yinidagi fizika dvigateli aynan shu uchta kattalikni har soniyada hisoblaydi. "
      "Bu mavzuda fizikaning bo'limlari, o'lchov birliklarining Xalqaro tizimi (SI), sanoq tizimi, moddiy nuqta modeli va to'g'ri chiziqli tekis hamda tekis tezlanuvchan harakat tenglamalari o'rganiladi.",
      'Физика изучает самые общие законы природы: им подчиняется всё, что строит инженер, — мост, двигатель, микросхема, спутник связи. '
      'Курс начинается с механики, а механика — с описания движения, кинематики. Где тело, с какой скоростью и с каким ускорением оно движется: '
      'GPS-навигатор, система ABS автомобиля, рука робота и физический движок компьютерной игры каждую секунду вычисляют именно эти три величины. '
      'В теме: разделы физики, Международная система единиц (СИ), система отсчёта, модель материальной точки, уравнения равномерного и равноускоренного прямолинейного движения.',
      'Physics studies the most general laws of nature, and everything an engineer builds obeys them: a bridge, an engine, a microchip, a communication satellite. '
      'The course starts with mechanics, and mechanics starts with describing motion: kinematics. Where a body is, how fast it moves and how quickly its speed changes: '
      "a GPS navigator, a car's ABS, a robot arm and a game's physics engine compute exactly these three quantities every second. "
      'This topic covers the branches of physics, the International System of Units (SI), the frame of reference, the material-point model and the equations of uniform and uniformly accelerated straight-line motion.'),
    [
        (L("Fizika va uning bo'limlari", 'Физика и её разделы', 'Physics and its branches'),
         L("Fizika materiya va harakatning eng umumiy shakllarini o'rganadi. Kursimiz bo'limlari: mexanika (harakat va kuchlar), molekulyar fizika va termodinamika (issiqlik), "
           "elektr va magnetizm, tebranishlar va to'lqinlar, optika, kvant fizikasi, qattiq jismlar fizikasi va atom yadrosi fizikasi. "
           "Har bir bo'lim tajribaga tayanadi: qonun o'lchash natijalari bilan tasdiqlangandagina qabul qilinadi. Fizika qonunlari matematika tilida — formulalar bilan yoziladi.",
           'Физика изучает самые общие формы материи и движения. Разделы курса: механика (движение и силы), молекулярная физика и термодинамика (теплота), '
           'электричество и магнетизм, колебания и волны, оптика, квантовая физика, физика твёрдого тела и физика атомного ядра. '
           'Каждый раздел опирается на опыт: закон принимается, только если его подтверждают измерения. Законы физики записываются на языке математики — формулами.',
           'Physics studies the most general forms of matter and motion. The branches in this course: mechanics (motion and forces), molecular physics and thermodynamics (heat), '
           'electricity and magnetism, oscillations and waves, optics, quantum physics, solid-state physics and nuclear physics. '
           'Every branch rests on experiment: a law is accepted only when measurements confirm it. The laws of physics are written in the language of mathematics, as formulas.')),
        (L("Buyuk allomalarimizning hissasi", 'Вклад наших великих учёных', 'What our great scholars contributed'),
         L("Abu Rayhon Beruniy (973–1048) Yer radiusini tog' cho'qqisidan ufqqa qarab o'lchash usulini taklif qilgan va taxminan 6340 km natija olgan (hozirgi qiymat ≈ 6371 km); "
           "u o'zi yasagan idish yordamida metallar va qimmatbaho toshlarning solishtirma og'irligini (zichligini) o'lchagan. "
           "Abu Ali ibn Sino \"Kitob ash-Shifo\"da harakat va otilgan jismga berilgan \"mayl\" (harakatni davom ettiruvchi sabab) haqida yozgan. "
           "Mirzo Ulug'bek Samarqand rasadxonasida (1420-yillar) 1018 yulduzning o'rnini aniqlagan \"Ziji Ko'ragoniy\" jadvalini tuzgan. (Raqamlarni o'qituvchi darslik bilan tekshirsin.)",
           'Абу Райхан Беруни (973–1048) предложил измерять радиус Земли по наклону горизонта с вершины горы и получил около 6340 км (сейчас ≈ 6371 км); '
           'с помощью сосуда собственной конструкции он измерил удельный вес (плотность) металлов и драгоценных камней. '
           'Абу Али ибн Сина в «Книге исцеления» писал о движении и о «майл» — причине, которая продолжает движение брошенного тела. '
           'Мирзо Улугбек в Самаркандской обсерватории (1420-е годы) составил «Зидж Гурагани» — таблицы положений 1018 звёзд. (Числа преподаватель пусть сверит с учебником.)',
           "Abu Rayhan al-Biruni (973–1048) proposed measuring the Earth's radius from the dip of the horizon seen from a mountain top and obtained about 6340 km (today ≈ 6371 km); "
           'with a vessel of his own design he measured the specific gravity (density) of metals and gems. '
           "Ibn Sina (Avicenna) wrote in the Book of Healing about motion and mayl, the cause that keeps a thrown body moving. "
           "Mirzo Ulugbek at the Samarkand observatory (1420s) compiled the Zij-i Gurgani, tables giving the positions of 1018 stars. (The teacher should check the numbers against the textbook.)")),
        (L("O'lchov birliklari: SI", 'Единицы измерения: СИ', 'Units: the SI'),
         L("Xalqaro birliklar tizimida (SI) 7 ta asosiy birlik bor: metr (uzunlik), kilogramm (massa), sekund (vaqt), amper (tok kuchi), kelvin (harorat), mol (modda miqdori), kandela (yorug'lik kuchi). "
           "2019-yil 20-maydan boshlab ular qat'iy belgilangan tabiat doimiylari orqali ta'riflanadi: masalan, metr — yorug'likning vakuumdagi tezligi c = 299 792 458 m/s orqali, kilogramm — Plank doimiysi h orqali. "
           "Qolgan birliklar hosilaviy: tezlik m/s, kuch N = kg·m/s². Old qo'shimchalar: kilo- (10³), mega- (10⁶), milli- (10⁻³), mikro- (10⁻⁶), nano- (10⁻⁹).",
           'В Международной системе единиц (СИ) 7 основных единиц: метр (длина), килограмм (масса), секунда (время), ампер (сила тока), кельвин (температура), моль (количество вещества), кандела (сила света). '
           'С 20 мая 2019 года они определяются через точно заданные константы природы: например, метр — через скорость света в вакууме c = 299 792 458 м/с, килограмм — через постоянную Планка h. '
           'Остальные единицы производные: скорость м/с, сила Н = кг·м/с². Приставки: кило- (10³), мега- (10⁶), милли- (10⁻³), микро- (10⁻⁶), нано- (10⁻⁹).',
           'The International System of Units (SI) has 7 base units: the metre (length), kilogram (mass), second (time), ampere (current), kelvin (temperature), mole (amount of substance) and candela (luminous intensity). '
           'Since 20 May 2019 they are defined through fixed constants of nature: the metre through the speed of light in vacuum c = 299 792 458 m/s, the kilogram through the Planck constant h. '
           'All other units are derived: speed m/s, force N = kg·m/s². Prefixes: kilo- (10³), mega- (10⁶), milli- (10⁻³), micro- (10⁻⁶), nano- (10⁻⁹).')),
        (L("Sanoq tizimi, fazo va vaqt", 'Система отсчёта, пространство и время', 'Frame of reference, space and time'),
         L("Mexanik harakat — jismning boshqa jismlarga nisbatan vaziyatining vaqt o'tishi bilan o'zgarishi. Shuning uchun harakat doim nisbiy: poyezddagi yo'lovchi vagonga nisbatan tinch, Yerga nisbatan esa harakatda. "
           "Sanoq tizimi = sanoq jismi + unga bog'langan koordinatalar tizimi + soat. Tajribamizda sanoq jismi — relsli yo'l, koordinata o'qi — chizg'ich (O nuqtadan x o'qi), soat — har 0,1 s da nuqta qo'yadigan taymer. "
           "Klassik mexanikada fazo uch o'lchamli va bir jinsli, vaqt esa barcha sanoq tizimlarida bir xil o'tadi deb hisoblanadi.",
           'Механическое движение — изменение положения тела относительно других тел с течением времени. Поэтому движение всегда относительно: пассажир покоится относительно вагона и движется относительно Земли. '
           'Система отсчёта = тело отсчёта + связанная с ним система координат + часы. В нашем опыте тело отсчёта — рельсовый путь, ось координат — линейка (ось x от точки O), часы — таймер, ставящий точку каждые 0,1 с. '
           'В классической механике пространство трёхмерно и однородно, а время течёт одинаково во всех системах отсчёта.',
           "Mechanical motion is the change of a body's position relative to other bodies over time, so motion is always relative: a passenger is at rest relative to the carriage and moving relative to the Earth. "
           'A frame of reference = a reference body + a coordinate system fixed to it + a clock. In our experiment the reference body is the track, the axis is the ruler (the x axis from point O), and the clock is a timer that marks a dot every 0.1 s. '
           'In classical mechanics space is three-dimensional and uniform, and time runs the same in every frame of reference.')),
        (L("Fizik modellar: moddiy nuqta va qattiq jism", 'Физические модели: материальная точка и твёрдое тело', 'Physical models: material point and rigid body'),
         L("Moddiy nuqta — o'lchamlari masala shartida hisobga olinmasa ham bo'ladigan, massasi bor jism. Yer Quyosh atrofida aylanishini hisoblashda moddiy nuqta, o'z o'qi atrofidagi aylanishida esa yo'q. "
           "Absolyut qattiq jism — istalgan ikki nuqtasi orasidagi masofa o'zgarmaydigan jism. Ilgarilanma harakatda jismda o'tkazilgan har qanday to'g'ri chiziq o'ziga parallel qoladi: barcha nuqtalar bir xil harakatlanadi, "
           "shuning uchun bitta nuqtaning harakatini bilish kifoya.",
           'Материальная точка — тело с массой, размерами которого в условиях задачи можно пренебречь. Земля — материальная точка при расчёте её движения вокруг Солнца, но не при вращении вокруг своей оси. '
           'Абсолютно твёрдое тело — тело, расстояние между любыми двумя точками которого не меняется. При поступательном движении любая прямая, проведённая в теле, остаётся параллельной себе: все точки движутся одинаково, '
           'поэтому достаточно знать движение одной точки.',
           'A material point is a body with mass whose size can be ignored in the problem at hand. The Earth is a material point when we compute its orbit around the Sun, but not when it spins on its axis. '
           'A perfectly rigid body is one in which the distance between any two points never changes. In translational motion every straight line drawn in the body stays parallel to itself: all points move alike, '
           'so it is enough to know how one point moves.')),
        (L("Trayektoriya, yo'l va ko'chish", 'Траектория, путь и перемещение', 'Trajectory, path and displacement'),
         L("Trayektoriya — nuqta harakatlanib chizgan chiziq. Yo'l s — trayektoriya bo'ylab o'tilgan uzunlik (skalyar, doim musbat). Ko'chish Δr — boshlang'ich nuqtadan oxirgi nuqtaga o'tkazilgan vektor. "
           "Arava 6 m oldinga borib, 3 m orqaga qaytsa: yo'l s = 9 m, ko'chish moduli |Δr| = 3 m. Faqat to'g'ri chiziq bo'ylab bir yo'nalishda harakatda s = |Δr|. "
           "Nuqtaning vaziyati radius-vektor r(t) = (x(t), y(t), z(t)) bilan beriladi.",
           'Траектория — линия, которую описывает точка при движении. Путь s — длина, пройденная вдоль траектории (скаляр, всегда положителен). Перемещение Δr — вектор из начальной точки в конечную. '
           'Если тележка проехала 6 м вперёд и 3 м назад: путь s = 9 м, модуль перемещения |Δr| = 3 м. Только при движении по прямой в одну сторону s = |Δr|. '
           'Положение точки задаёт радиус-вектор r(t) = (x(t), y(t), z(t)).',
           'The trajectory is the line a moving point traces. The path s is the length travelled along the trajectory (a scalar, never negative). The displacement Δr is the vector from the start point to the end point. '
           'If the cart goes 6 m forward and 3 m back, the path is s = 9 m and the displacement is |Δr| = 3 m. Only for motion along a straight line in one direction is s = |Δr|. '
           "The point's position is given by the radius vector r(t) = (x(t), y(t), z(t)).")),
        (L("Tezlik. Tekis harakat", 'Скорость. Равномерное движение', 'Velocity. Uniform motion'),
         L("O'rtacha tezlik ⟨v⟩ = Δr / Δt, oniy tezlik v = dr/dt — radius-vektordan vaqt bo'yicha hosila; u trayektoriyaga urinma yo'nalgan. Birligi m/s (1 km/soat = 1/3,6 m/s). "
           "To'g'ri chiziqli tekis harakatda v = const va x = x₀ + v·t: x(t) grafigi — to'g'ri chiziq, uning qiyaligi tezlikka teng. "
           "Taymer lentasida bunday harakat teng oraliqli nuqtalarni qoldiradi: v = 1 m/s bo'lsa, har 0,1 s da 0,1 m.",
           'Средняя скорость ⟨v⟩ = Δr / Δt, мгновенная v = dr/dt — производная радиус-вектора по времени; она направлена по касательной к траектории. Единица м/с (1 км/ч = 1/3,6 м/с). '
           'При равномерном прямолинейном движении v = const и x = x₀ + v·t: график x(t) — прямая, её наклон равен скорости. '
           'На ленте таймера такое движение оставляет точки через равные промежутки: при v = 1 м/с — по 0,1 м каждые 0,1 с.',
           'The average velocity is ⟨v⟩ = Δr / Δt and the instantaneous velocity v = dr/dt, the time derivative of the radius vector; it points along the tangent to the trajectory. Its unit is m/s (1 km/h = 1/3.6 m/s). '
           'In uniform straight-line motion v = const and x = x₀ + v·t: the x(t) graph is a straight line whose slope is the speed. '
           "On the timer's tape such motion leaves equally spaced dots: at v = 1 m/s, 0.1 m every 0.1 s.")),
        (L("Tezlanish. Tekis o'zgaruvchan harakat", 'Ускорение. Равнопеременное движение', 'Acceleration. Uniformly accelerated motion'),
         L("Tezlanish a = dv/dt — tezlikning o'zgarish tezligi, birligi m/s². Tekis tezlanuvchan harakatda a = const va: v = v₀ + a·t;  x = x₀ + v₀·t + a·t²/2;  v² − v₀² = 2·a·s. "
           "x(t) grafigi — parabola. Lentadagi nuqtalar orasidagi masofa har safar bir xil qiymatga ortadi: ketma-ket teng vaqt oraliqlarida o'tilgan yo'llar farqi Δs = a·τ². "
           "Erkin tushish — tekis tezlanuvchan harakatning muhim holi: g ≈ 9,8 m/s².",
           'Ускорение a = dv/dt — быстрота изменения скорости, единица м/с². При равноускоренном движении a = const и: v = v₀ + a·t;  x = x₀ + v₀·t + a·t²/2;  v² − v₀² = 2·a·s. '
           'График x(t) — парабола. Расстояние между точками на ленте растёт каждый раз на одну и ту же величину: разность путей за последовательные равные промежутки Δs = a·τ². '
           'Свободное падение — важный случай равноускоренного движения: g ≈ 9,8 м/с².',
           'Acceleration a = dv/dt is how fast the velocity changes; its unit is m/s². In uniformly accelerated motion a = const and: v = v₀ + a·t;  x = x₀ + v₀·t + a·t²/2;  v² − v₀² = 2·a·s. '
           'The x(t) graph is a parabola. The gap between dots on the tape grows by the same amount each time: the distances covered in successive equal intervals differ by Δs = a·τ². '
           'Free fall is the key example of uniformly accelerated motion: g ≈ 9.8 m/s².')),
    ],
    PAGE('v = Δx / Δt',
         [('x', L("koordinata, m", 'координата, м', 'coordinate, m')), ('t', L('vaqt, s', 'время, с', 'time, s')), ('v', L('tezlik, m/s', 'скорость, м/с', 'velocity, m/s')),
          ('a', L('tezlanish, m/s²', 'ускорение, м/с²', 'acceleration, m/s²')), ('s', L("yo'l, m", 'путь, м', 'path, m'))],
         L("Taymer har 0,1 s da nuqta qo'yadi. Lentadagi nuqtalar orasidagi masofa ortib bormoqda. Arava qanday harakatlanmoqda?",
           'Таймер ставит точку каждые 0,1 с. Расстояния между точками на ленте растут. Как движется тележка?',
           'The timer marks a dot every 0.1 s. The gaps between the dots on the tape keep growing. How is the cart moving?'),
         [L('Tekis', 'Равномерно', 'Uniformly'), L('Tezlanib', 'Ускоряясь', 'Speeding up'), L('Sekinlashib', 'Замедляясь', 'Slowing down')], 1,
         L("Teng vaqtlarda tobora uzunroq masofa o'tilyapti — demak, tezlik ortmoqda: harakat tezlanuvchan. Oraliqlar bir xil qiymatga ortsa, tezlanish o'zgarmas (Δs = aτ²).",
           'За равные промежутки времени проходится всё большее расстояние — значит, скорость растёт: движение ускоренное. Если промежутки растут на одно и то же, ускорение постоянно (Δs = aτ²).',
           'In equal times the cart covers more and more distance, so its speed grows: the motion is accelerated. If the gaps grow by the same amount, the acceleration is constant (Δs = aτ²).')),
    LAB('track', [
        ST(L('Sanoq tizimi', 'Система отсчёта', 'The frame of reference'),
           L("Sanoq jismi — relsli yo'l, unga chizg'ich bog'langan: O nuqtadan boshlanadigan x o'qi (metrlarda). Soat vazifasini taymer bajaradi. Arava x = 0 da tinch turibdi: hali vaqt t = 0.",
             'Тело отсчёта — рельсовый путь, к нему прикреплена линейка: ось x от точки O (в метрах). Роль часов играет таймер. Тележка покоится в точке x = 0: время пока t = 0.',
             'The reference body is the track with a ruler fixed to it: the x axis starting at point O (in metres). The timer plays the clock. The cart rests at x = 0, and the time is t = 0.'),
           f='x = 0,  t = 0'),
        ST(L('Moddiy nuqta', 'Материальная точка', 'The material point'),
           L("Arava 8 metrlik yo'lni bosib o'tadi, uning uzunligi esa atigi 13 sm. Shuning uchun aravani bitta nuqta — qizil nuqta deb olamiz: uning vaziyati bitta x koordinata bilan beriladi.",
             'Тележка проходит путь в 8 метров, а её длина всего 13 см. Поэтому тележку можно считать одной точкой — красной: её положение задаёт одна координата x.',
             'The cart travels an 8-metre track while it is only 13 cm long, so we can treat it as a single point, the red dot: one coordinate x gives its position.'),
           f='r = (x, y, z)'),
        ST(L('Tekis harakat', 'Равномерное движение', 'Uniform motion'),
           L("Arava 1 m/s tezlik bilan tekis harakatlanadi. Taymer har 0,1 s da lentaga nuqta qo'yadi: nuqtalar orasidagi masofa bir xil, 0,1 m. Grafik kartochkada x(t) — to'g'ri chiziq.",
             'Тележка движется равномерно со скоростью 1 м/с. Таймер ставит точку на ленте каждые 0,1 с: расстояния между точками одинаковы, по 0,1 м. На карточке график x(t) — прямая.',
             'The cart moves uniformly at 1 m/s. The timer marks the tape every 0.1 s: the dots are equally spaced, 0.1 m apart. On the card the x(t) graph is a straight line.'),
           f='x = x₀ + v·t'),
        ST(L('Tezlik vektori', 'Вектор скорости', 'The velocity vector'),
           L("Yashil strelka — tezlik vektori. Tekis harakatda u yo'nalishini ham, uzunligini ham o'zgartirmaydi: v = Δx/Δt = 0,1 m / 0,1 s = 1 m/s. Grafikdagi to'g'ri chiziqning qiyaligi ham shu son.",
             'Зелёная стрелка — вектор скорости. При равномерном движении он не меняет ни направления, ни длины: v = Δx/Δt = 0,1 м / 0,1 с = 1 м/с. Наклон прямой на графике — то же число.',
             'The green arrow is the velocity vector. In uniform motion it changes neither its direction nor its length: v = Δx/Δt = 0.1 m / 0.1 s = 1 m/s. The slope of the line on the graph is the same number.'),
           f='v = Δx / Δt = 1 [m/s]'),
        ST(L('Tekis tezlanuvchan harakat', 'Равноускоренное движение', 'Uniformly accelerated motion'),
           L("Yo'lning chap uchi ko'tarildi: arava tinch holatdan a = 0,5 m/s² tezlanish bilan sirg'anadi. Strelka uzayadi, lentadagi oraliqlar har safar 0,005 m ga ortadi (aτ²), x(t) grafigi — parabola.",
             'Левый конец пути приподняли: тележка скатывается из покоя с ускорением a = 0,5 м/с². Стрелка удлиняется, промежутки на ленте растут каждый раз на 0,005 м (aτ²), график x(t) — парабола.',
             'The left end of the track is raised: the cart rolls from rest with acceleration a = 0.5 m/s². The arrow grows, the gaps on the tape grow by 0.005 m each time (aτ²), and the x(t) graph is a parabola.'),
           f='x = x₀ + v₀t + at²/2'),
        ST(L("Yo'l va ko'chish", 'Путь и перемещение', 'Path and displacement'),
           L("Arava 6 m oldinga borib, bamperdan qaytib, 3 m orqaga yuradi. To'q sariq chiziq — o'tilgan yo'l s = 9 m, binafsha strelka — ko'chish |Δr| = 3 m: ular teng emas.",
             'Тележка проезжает 6 м вперёд, отскакивает от упора и едет 3 м назад. Оранжевая линия — пройденный путь s = 9 м, фиолетовая стрелка — перемещение |Δr| = 3 м: они не равны.',
             'The cart goes 6 m forward, bounces off the stop and rolls 3 m back. The orange line is the path s = 9 m; the purple arrow is the displacement |Δr| = 3 m: they are not equal.'),
           f='s = 9 [m] ≠ |Δr| = 3 [m]'),
    ]),
    [
        EX(L("Avtomobil 72 km/soat tezlik bilan tekis harakatlanmoqda. U 15 minutda qancha masofa o'tadi?",
             'Автомобиль движется равномерно со скоростью 72 км/ч. Какое расстояние он пройдёт за 15 минут?',
             'A car moves uniformly at 72 km/h. How far does it go in 15 minutes?'),
           ['v = 72 [km/h] = 72 / 3,6 = 20 [m/s]', 't = 15 [min] = 900 [s]', 's = v·t = 20 · 900 = 18 000 [m]'],
           L('s = 18 km', 's = 18 км', 's = 18 km'), lambda: close(72 / 3.6 * 900, 18000)),
        EX(L("Jism tinch holatdan 2 m/s² tezlanish bilan harakatlana boshladi. 5 s dan keyin uning tezligi va o'tgan yo'li qancha?",
             'Тело начало двигаться из покоя с ускорением 2 м/с². Каковы его скорость и пройденный путь через 5 с?',
             'A body starts from rest with acceleration 2 m/s². What are its speed and the distance covered after 5 s?'),
           ['v = v₀ + a·t = 0 + 2 · 5 = 10 [m/s]', 's = a·t² / 2 = 2 · 25 / 2 = 25 [m]'],
           L('v = 10 m/s, s = 25 m', 'v = 10 м/с, s = 25 м', 'v = 10 m/s, s = 25 m'), lambda: 2 * 5 == 10 and close(2 * 5 ** 2 / 2, 25)),
        EX(L("54 km/soat tezlikdagi poyezd tormozlanib, 225 m da to'xtadi. Tezlanish va tormozlanish vaqtini toping.",
             'Поезд, шедший со скоростью 54 км/ч, затормозил и остановился через 225 м. Найдите ускорение и время торможения.',
             'A train at 54 km/h brakes and stops in 225 m. Find the acceleration and the braking time.'),
           ['v₀ = 54 / 3,6 = 15 [m/s],  v = 0', 'v² − v₀² = 2·a·s  ⇒  a = −v₀² / (2s) = −225 / 450 = −0,5 [m/s²]', 't = (v − v₀) / a = −15 / (−0,5) = 30 [s]'],
           L('a = −0,5 m/s², t = 30 s', 'a = −0,5 м/с², t = 30 с', 'a = −0.5 m/s², t = 30 s'), lambda: close(-(54 / 3.6) ** 2 / (2 * 225), -0.5) and close((0 - 15) / -0.5, 30)),
        EX(L("Velosipedchi yo'lning birinchi yarmini 40 km/soat, ikkinchi yarmini 60 km/soat tezlikda o'tdi. O'rtacha tezlik qancha?",
             'Велосипедист проехал первую половину пути со скоростью 40 км/ч, вторую — 60 км/ч. Какова средняя скорость?',
             'A cyclist rides the first half of the distance at 40 km/h and the second half at 60 km/h. What is the average speed?'),
           ['t = (s/2)/40 + (s/2)/60', '⟨v⟩ = s / t = 2 · 40 · 60 / (40 + 60)', '⟨v⟩ = 4800 / 100 = 48 [km/h]'],
           L("⟨v⟩ = 48 km/soat (50 emas!)", '⟨v⟩ = 48 км/ч (не 50!)', '⟨v⟩ = 48 km/h (not 50!)'), lambda: close(1 / (0.5 / 40 + 0.5 / 60), 48)),
    ],
    [
        Q(L('Quyidagilardan qaysi biri vektor kattalik?', 'Какая из величин векторная?', 'Which of these is a vector quantity?'),
          [L("Ko'chish", 'Перемещение', 'Displacement'), L("Yo'l", 'Путь', 'Path length'), L('Vaqt', 'Время', 'Time'), L('Massa', 'Масса', 'Mass')], 0,
          L("Ko'chishning yo'nalishi bor (boshlang'ich nuqtadan oxirgisiga), qolganlari faqat son.", 'У перемещения есть направление (от начальной точки к конечной), остальные — просто числа.', 'Displacement has a direction (from the start point to the end point); the others are just numbers.')),
        Q(L("Qaysi holda Yerni moddiy nuqta deb olish mumkin?", 'В каком случае Землю можно считать материальной точкой?', 'When can the Earth be treated as a material point?'),
          [L('Quyosh atrofidagi orbitasini hisoblashda', 'При расчёте её орбиты вокруг Солнца', 'When computing its orbit around the Sun'), L("Sutka uzunligini hisoblashda", 'При расчёте продолжительности суток', 'When computing the length of a day'),
           L("Toshkentdan Samarqandgacha masofani o'lchashda", 'При измерении расстояния от Ташкента до Самарканда', 'When measuring the distance from Tashkent to Samarkand')], 0,
          L("Orbita radiusi (≈150 mln km) Yer radiusidan (≈6371 km) ming martalardan ham katta, shuning uchun Yerning o'lchamini hisobga olmasa bo'ladi.", 'Радиус орбиты (≈150 млн км) в десятки тысяч раз больше радиуса Земли (≈6371 км), поэтому размером Земли можно пренебречь.', 'The orbit radius (≈150 million km) is tens of thousands of times the Earth radius (≈6371 km), so the size of the Earth can be ignored.')),
        Q(L("Jism 4 m sharqqa, keyin 3 m shimolga yurdi. Yo'l va ko'chish moduli qancha?", 'Тело прошло 4 м на восток, затем 3 м на север. Каковы путь и модуль перемещения?', 'A body walks 4 m east, then 3 m north. What are the path and the magnitude of the displacement?'),
          [L("s = 7 m, |Δr| = 5 m", 's = 7 м, |Δr| = 5 м', 's = 7 m, |Δr| = 5 m'), L("s = 5 m, |Δr| = 7 m", 's = 5 м, |Δr| = 7 м', 's = 5 m, |Δr| = 7 m'), L("s = |Δr| = 7 m", 's = |Δr| = 7 м', 's = |Δr| = 7 m'), L("s = 1 m, |Δr| = 5 m", 's = 1 м, |Δr| = 5 м', 's = 1 m, |Δr| = 5 m')], 0,
          L("Yo'l: 4 + 3 = 7 m. Ko'chish — to'g'ri burchakli uchburchak gipotenuzasi: √(4² + 3²) = 5 m.", 'Путь: 4 + 3 = 7 м. Перемещение — гипотенуза прямоугольного треугольника: √(4² + 3²) = 5 м.', 'Path: 4 + 3 = 7 m. The displacement is the hypotenuse of a right triangle: √(4² + 3²) = 5 m.')),
        Q(L("Koordinata x = 5 + 2t − t² (SI). t = 1 s da tezlik qancha?", 'Координата x = 5 + 2t − t² (СИ). Какова скорость при t = 1 с?', 'The coordinate is x = 5 + 2t − t² (SI). What is the velocity at t = 1 s?'),
          [L('0 m/s', '0 м/с', '0 m/s'), L('2 m/s', '2 м/с', '2 m/s'), L('6 m/s', '6 м/с', '6 m/s'), L('−2 m/s', '−2 м/с', '−2 m/s')], 0,
          L("v = dx/dt = 2 − 2t; t = 1 da v = 0: jism shu lahzada to'xtab, orqaga qayta boshlaydi.", 'v = dx/dt = 2 − 2t; при t = 1 v = 0: в этот момент тело останавливается и начинает двигаться обратно.', 'v = dx/dt = 2 − 2t; at t = 1 it is 0: the body stops at that instant and starts moving back.')),
        Q(L("SI tizimida nechta asosiy birlik bor?", 'Сколько основных единиц в СИ?', 'How many base units does the SI have?'),
          [L('7', '7', '7'), L('5', '5', '5'), L('3', '3', '3'), L('10', '10', '10')], 0,
          L("Metr, kilogramm, sekund, amper, kelvin, mol, kandela — jami 7 ta.", 'Метр, килограмм, секунда, ампер, кельвин, моль, кандела — всего 7.', 'Metre, kilogram, second, ampere, kelvin, mole, candela: 7 in all.')),
        Q(L("Tezlanishning SI dagi birligi:", 'Единица ускорения в СИ:', 'The SI unit of acceleration is:'),
          [L('m/s²', 'м/с²', 'm/s²'), L('m/s', 'м/с', 'm/s'), L('N', 'Н', 'N'), L('km/soat', 'км/ч', 'km/h')], 0,
          L("a = Δv/Δt: (m/s)/s = m/s².", 'a = Δv/Δt: (м/с)/с = м/с².', 'a = Δv/Δt: (m/s)/s = m/s².')),
    ]))

# M2-M8 (mechanics) are in content/physics/mech.py
from content.physics import mech as _mech
TOPICS.extend(_mech.TOPICS)
from content.physics import heat as _heat
TOPICS.extend(_heat.TOPICS)
from content.physics import elec as _elec
TOPICS.extend(_elec.TOPICS)
from content.physics.base import attach as _attach
from content.physics.why1 import W1 as _W1
_attach(TOPICS, _W1)


# The long theory for an 80-minute class (owner, 2026-12-28): content/physics/th/<id>.py replaces the short one where it exists.
from content.physics.th import load as _load_th, merge as _merge_th
for _t in TOPICS:
    _l = _load_th(_t['id'])
    if _l: _t['th'] = _merge_th(_t['th'], _l)
