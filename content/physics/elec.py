# Fizika, semester 1, lectures M13-M18: electricity and magnetism. Text (uz, ru, en); [unit] marks a unit the build
# localises. Every worked example has chk() (tests/check_physics.py). Each LAB has as many steps as its APP.n.
from math import sqrt, pi, sin
from content.physics.base import L, Q, ST, LAB, PAGE, EX, T, close

k, e0, mu0, qe, me = 8.99e9, 8.854e-12, 4e-7 * pi, 1.602e-19, 9.109e-31
TOPICS = []

# ------------------------------------------------------------------------------------------------- M13
TOPICS.append(T(
    'estat', '⚡',
    L("Elektrostatika: Kulon qonuni, maydon kuchlanganligi va potensial", 'Электростатика: закон Кулона, напряжённость и потенциал поля', 'Electrostatics: Coulomb’s law, field strength and potential'),
    L("Sochni taroqlaganda uchqun chiqishi, chang tozalagich filtri, lazer printerning toneri, sensorli ekran, chaqmoq — hammasi elektr zaryadlari va ularning maydoni bilan bog'liq. "
      "Kompyuter mikrosxemalarini statik razryad buzishi mumkin, shuning uchun ular bilan antistatik bilaguzukda ishlanadi. Bu mavzuda zaryad, Kulon qonuni, elektr maydoni, "
      "Gauss teoremasi va potensial o'rganiladi — elektronika va elektrotexnikaning poydevori.",
      'Искры при расчёсывании, фильтр пылесоса, тонер лазерного принтера, сенсорный экран, молния — всё это связано с электрическими зарядами и их полем. '
      'Статический разряд может повредить микросхемы, поэтому с ними работают в антистатическом браслете. В теме: заряд, закон Кулона, электрическое поле, '
      'теорема Гаусса и потенциал — основа электроники и электротехники.',
      'Sparks when you comb your hair, a vacuum cleaner’s filter, the toner in a laser printer, a touch screen, lightning: all come from electric charges and their field. '
      'A static discharge can ruin a microchip, which is why chips are handled with an antistatic wrist strap. This topic covers charge, Coulomb’s law, the electric field, '
      'Gauss’s theorem and potential, the foundation of electronics and electrical engineering.'),
    [
        (L("Elektr zaryadi", 'Электрический заряд', 'Electric charge'),
         L("Zaryad ikki xil: musbat va manfiy; bir xil zaryadlar itarishadi, har xillari tortishadi. Zaryad diskret: har qanday zaryad elementar zaryadga karrali, e = 1,6·10⁻¹⁹ C "
           "(R. Milliken tajribasi, 1909). Yopiq tizimda zaryadlar algebraik yig'indisi saqlanadi. Birligi — kulon (C).",
           'Заряды бывают двух видов: положительные и отрицательные; одноимённые отталкиваются, разноимённые притягиваются. Заряд дискретен: любой заряд кратен элементарному, e = 1,6·10⁻¹⁹ Кл '
           '(опыт Р. Милликена, 1909). В замкнутой системе алгебраическая сумма зарядов сохраняется. Единица — кулон (Кл).',
           'Charge comes in two kinds, positive and negative; like charges repel and unlike ones attract. Charge is discrete: every charge is a multiple of the elementary charge e = 1.6·10⁻¹⁹ C '
           '(R. Millikan’s experiment, 1909). In a closed system the algebraic sum of charges is conserved. The unit is the coulomb (C).')),
        (L("Kulon qonuni", 'Закон Кулона', 'Coulomb’s law'),
         L("Ikki nuqtaviy zaryadning o'zaro ta'sir kuchi zaryadlar ko'paytmasiga to'g'ri, oradagi masofa kvadratiga teskari proporsional: F = k·|q₁q₂|/r², "
           "k = 1/(4πε₀) = 9·10⁹ N·m²/C², ε₀ = 8,85·10⁻¹² F/m. Sh. Kulon buni 1785 yilda buralma tarozida o'lchagan. Muhitda kuch ε marta kamayadi.",
           'Сила взаимодействия двух точечных зарядов прямо пропорциональна произведению зарядов и обратно пропорциональна квадрату расстояния: F = k·|q₁q₂|/r², '
           'k = 1/(4πε₀) = 9·10⁹ Н·м²/Кл², ε₀ = 8,85·10⁻¹² Ф/м. Ш. Кулон измерил это в 1785 году крутильными весами. В среде сила уменьшается в ε раз.',
           'The force between two point charges is proportional to the product of the charges and inversely proportional to the square of the distance: F = k·|q₁q₂|/r², '
           'k = 1/(4πε₀) = 9·10⁹ N·m²/C², ε₀ = 8.85·10⁻¹² F/m. C. Coulomb measured it in 1785 with a torsion balance. In a medium the force is ε times smaller.')),
        (L("Elektr maydoni va kuchlanganlik", 'Электрическое поле и напряжённость', 'The electric field and its strength'),
         L("Zaryad atrofida elektr maydoni bor; u boshqa zaryadga kuch bilan ta'sir qiladi. Kuchlanganlik E = F/q₀ (N/C = V/m), nuqtaviy zaryad uchun E = k·q/r². "
           "Superpozitsiya prinsipi: bir necha zaryad maydoni vektorlar yig'indisi E = E₁ + E₂ + …. Kuch chiziqlari musbat zaryaddan chiqib, manfiyga kiradi; ularning zichligi E ga proporsional.",
           'Вокруг заряда существует электрическое поле; оно действует силой на другой заряд. Напряжённость E = F/q₀ (Н/Кл = В/м), для точечного заряда E = k·q/r². '
           'Принцип суперпозиции: поле нескольких зарядов — векторная сумма E = E₁ + E₂ + …. Силовые линии выходят из положительного заряда и входят в отрицательный; их густота пропорциональна E.',
           'Around a charge there is an electric field, which pushes on other charges. Its strength is E = F/q₀ (N/C = V/m); for a point charge E = k·q/r². '
           'Superposition: the field of several charges is the vector sum E = E₁ + E₂ + …. Field lines leave positive charges and end on negative ones; their density is proportional to E.')),
        (L("Ostrogradskiy–Gauss teoremasi", 'Теорема Остроградского — Гаусса', 'Gauss’s theorem'),
         L("Yopiq sirt orqali elektr maydon oqimi sirt ichidagi zaryadga teng: Φ = ∮E·dS = q/ε₀. Undan simmetrik maydonlar oson topiladi: zaryadlangan sfera tashqarisida E = kq/r², "
           "ichida E = 0; cheksiz tekislik yonida E = σ/(2ε₀), σ — sirt zichligi. O'tkazgich ichida maydon nolga teng — elektrostatik himoya (Faradey qafasi) shunga asoslangan.",
           'Поток электрического поля через замкнутую поверхность равен заряду внутри неё: Φ = ∮E·dS = q/ε₀. Отсюда легко находятся симметричные поля: вне заряженной сферы E = kq/r², '
           'внутри E = 0; возле бесконечной плоскости E = σ/(2ε₀), σ — поверхностная плотность. Внутри проводника поле равно нулю — на этом основана электростатическая защита (клетка Фарадея).',
           'The flux of the electric field through a closed surface equals the enclosed charge: Φ = ∮E·dS = q/ε₀. Symmetric fields follow easily: outside a charged sphere E = kq/r², '
           'inside E = 0; near an infinite plane E = σ/(2ε₀), with σ the surface density. Inside a conductor the field is zero, which is how electrostatic shielding (a Faraday cage) works.')),
        (L("Ish va potensial", 'Работа и потенциал', 'Work and potential'),
         L("Elektrostatik maydon potensial: zaryadni ko'chirish ishi yo'lga bog'liq emas, yopiq yo'lda nolga teng (∮E·dl = 0). Potensial φ = W/q₀ (V), nuqtaviy zaryad uchun φ = kq/r. "
           "Ish A = q₀(φ₁ − φ₂). Ekvipotensial sirtlar kuch chiziqlariga perpendikulyar, ular bo'ylab ish bajarilmaydi. Bog'lanish: E = −dφ/dx — maydon potensial kamayish tomonga yo'nalgan.",
           'Электростатическое поле потенциально: работа по перемещению заряда не зависит от пути и равна нулю на замкнутом пути (∮E·dl = 0). Потенциал φ = W/q₀ (В), для точечного заряда φ = kq/r. '
           'Работа A = q₀(φ₁ − φ₂). Эквипотенциальные поверхности перпендикулярны силовым линиям, работа вдоль них не совершается. Связь: E = −dφ/dx — поле направлено в сторону убывания потенциала.',
           'The electrostatic field is conservative: the work to move a charge does not depend on the path and is zero around a closed path (∮E·dl = 0). Potential is φ = W/q₀ (V); for a point charge φ = kq/r. '
           'Work is A = q₀(φ₁ − φ₂). Equipotential surfaces are perpendicular to field lines and no work is done along them. The link: E = −dφ/dx; the field points the way the potential falls.')),
    ],
    PAGE('F = k·|q₁q₂| / r²',
         [('F', L("o'zaro ta'sir kuchi, N", 'сила взаимодействия, Н', 'force, N')), ('q₁, q₂', L('zaryadlar, C', 'заряды, Кл', 'charges, C')),
          ('r', L('masofa, m', 'расстояние, м', 'distance, m')), ('k', L('9·10⁹ N·m²/C²', '9·10⁹ Н·м²/Кл²', '9·10⁹ N·m²/C²'))],
         L("Zaryadlar orasidagi masofa 2 marta oshirildi. Kuch qanday o'zgaradi?", 'Расстояние между зарядами увеличили вдвое. Как изменится сила?', 'The distance between the charges doubles. How does the force change?'),
         [L('2 marta kamayadi', 'Уменьшится вдвое', 'It halves'), L('4 marta kamayadi', 'Уменьшится в 4 раза', 'It drops four times'), L("O'zgarmaydi", 'Не изменится', 'It stays the same')], 1,
         L("F ∝ 1/r²: (1/2)² = 1/4.", 'F ∝ 1/r²: (1/2)² = 1/4.', 'F ∝ 1/r²: (1/2)² = 1/4.')),
    LAB('coulomb', [
        ST(L('Kulon kuchi', 'Сила Кулона', 'The Coulomb force'),
           L("Shisha ustunlardagi ikki metall sharda +q va −q zaryad. Sharlar yaqinlashib-uzoqlashadi: qizil strelkalar — tortishish kuchi; grafikda F masofa kvadratiga teskari kamayadi.",
             'На двух металлических шарах на стеклянных стойках заряды +q и −q. Шары сближаются и расходятся: красные стрелки — сила притяжения; на графике F убывает обратно квадрату расстояния.',
             'Two metal spheres on glass stands carry +q and −q. They move closer and apart: the red arrows are the attraction, and on the graph F falls as the inverse square of the distance.'),
           f='F = k·|q₁q₂| / r²'),
        ST(L("Kuch chiziqlari", 'Силовые линии', 'Field lines'),
           L("Dipol maydonining kuch chiziqlari musbat zaryaddan manfiyga boradi. Sariq sinov zaryadlari chiziqlar bo'ylab harakatlanadi — maydon ularga shu yo'nalishda kuch beradi.",
             'Силовые линии поля диполя идут от положительного заряда к отрицательному. Жёлтые пробные заряды движутся вдоль линий — поле действует на них в этом направлении.',
             'The field lines of the dipole run from the positive charge to the negative one. Yellow test charges ride along them: that is the direction of the force on them.'),
           f='E = F / q₀'),
        ST(L('Bir xil zaryadlar', 'Одноимённые заряды', 'Like charges'),
           L("Ikkinchi shar ham musbat. Kuch chiziqlari bir-biridan qochadi, o'rtada maydon nolga teng nuqta bor; kuchlar itaruvchi.",
             'Второй шар тоже положителен. Силовые линии расходятся, посередине есть точка, где поле равно нулю; силы отталкивающие.',
             'The second sphere is now positive too. The field lines bend away from each other, there is a point of zero field in the middle, and the forces repel.'),
           f='F = k·q₁q₂ / r²'),
        ST(L('Superpozitsiya', 'Суперпозиция', 'Superposition'),
           L("P nuqtada har bir zaryad o'z maydonini beradi (qizil va ko'k strelka); natijaviy maydon — ularning vektor yig'indisi (binafsha). P nuqta harakatlanganda yig'indi o'zgaradi.",
             'В точке P каждый заряд создаёт своё поле (красная и синяя стрелки); результирующее поле — их векторная сумма (фиолетовая). При движении P сумма меняется.',
             'At point P each charge makes its own field (red and blue arrows); the total field is their vector sum (purple). As P moves the sum changes.'),
           f='E = E₁ + E₂'),
        ST(L('Ekvipotensial chiziqlar', 'Эквипотенциальные линии', 'Equipotential lines'),
           L("Ko'k uzuq chiziqlar — bir xil potensial chiziqlari, ular kuch chiziqlariga perpendikulyar. Sariq zaryad shunday chiziq bo'ylab yurganda maydon ish bajarmaydi.",
             'Синие пунктирные линии — линии равного потенциала, они перпендикулярны силовым. Когда жёлтый заряд идёт вдоль такой линии, поле не совершает работы.',
             'The blue dashed lines join points of equal potential and cross the field lines at right angles. As the yellow charge walks along one, the field does no work.'),
           f='A = q₀·(φ₁ − φ₂)'),
        ST(L('Gauss teoremasi', 'Теорема Гаусса', 'Gauss’s theorem'),
           L("Zaryadni shaffof sfera o'rab olgan. Yashil strelkalar — sirt orqali o'tayotgan maydon oqimi. Sfera radiusi qanday bo'lmasin, to'liq oqim q/ε₀ ga teng.",
             'Заряд окружён прозрачной сферой. Зелёные стрелки — поток поля через поверхность. Каким бы ни был радиус сферы, полный поток равен q/ε₀.',
             'A clear sphere surrounds the charge. The green arrows are the field flux through its surface. Whatever the radius, the total flux is q/ε₀.'),
           f='Φ = ∮E·dS = q / ε₀'),
    ]),
    [
        EX(L("Vodorod atomida proton va elektron orasidagi masofa 5,3·10⁻¹¹ m. Ularning tortishish kuchini toping.",
             'В атоме водорода расстояние между протоном и электроном 5,3·10⁻¹¹ м. Найдите силу их притяжения.',
             'In a hydrogen atom the proton and electron are 5.3·10⁻¹¹ m apart. Find their attraction.'),
           ['F = k·e² / r² = 9·10⁹ · (1,6·10⁻¹⁹)² / (5,3·10⁻¹¹)²', 'F ≈ 8,2·10⁻⁸ [N]'],
           L('F ≈ 8,2·10⁻⁸ N', 'F ≈ 8,2·10⁻⁸ Н', 'F ≈ 8.2·10⁻⁸ N'), lambda: close(k * qe ** 2 / (5.3e-11) ** 2, 8.2e-8, 1e-2)),
        EX(L("2 nC zaryaddan 30 cm uzoqlikdagi nuqtada maydon kuchlanganligi va potensialni toping.",
             'Найдите напряжённость и потенциал поля заряда 2 нКл в точке на расстоянии 30 см.',
             'Find the field strength and potential 30 cm from a 2 nC charge.'),
           ['E = k·q / r² = 9·10⁹ · 2·10⁻⁹ / 0,09 = 200 [V/m]', 'φ = k·q / r = 9·10⁹ · 2·10⁻⁹ / 0,3 = 60 [V]'],
           L('E = 200 V/m, φ = 60 V', 'E = 200 В/м, φ = 60 В', 'E = 200 V/m, φ = 60 V'), lambda: close(9e9 * 2e-9 / 0.09, 200) and close(9e9 * 2e-9 / 0.3, 60)),
        EX(L("Elektron potensiallar farqi 100 V bo'lgan maydonda tinch holatdan tezlashtirildi. Uning oxirgi tezligi qancha?",
             'Электрон разогнан из покоя полем с разностью потенциалов 100 В. Какова его конечная скорость?',
             'An electron starts from rest and is accelerated through 100 V. What is its final speed?'),
           ['e·U = m·v² / 2  ⇒  v = √(2eU/m)', 'v = √(2 · 1,6·10⁻¹⁹ · 100 / 9,11·10⁻³¹) ≈ 5,9·10⁶ [m/s]'],
           L('v ≈ 5,9·10⁶ m/s', 'v ≈ 5,9·10⁶ м/с', 'v ≈ 5.9·10⁶ m/s'), lambda: close(sqrt(2 * qe * 100 / me), 5.93e6, 1e-2)),
    ],
    [
        Q(L("Elementar zaryad:", 'Элементарный заряд:', 'The elementary charge is:'),
          [L('1,6·10⁻¹⁹ C', '1,6·10⁻¹⁹ Кл', '1.6·10⁻¹⁹ C'), L('9,1·10⁻³¹ C', '9,1·10⁻³¹ Кл', '9.1·10⁻³¹ C'), L('1 C', '1 Кл', '1 C'), L('6,02·10²³ C', '6,02·10²³ Кл', '6.02·10²³ C')], 0,
          L("e = 1,6·10⁻¹⁹ C (9,1·10⁻³¹ — elektron massasi, kg).", 'e = 1,6·10⁻¹⁹ Кл (9,1·10⁻³¹ — масса электрона, кг).', 'e = 1.6·10⁻¹⁹ C (9.1·10⁻³¹ kg is the electron’s mass).')),
        Q(L("Kuch chiziqlari qayerdan chiqadi?", 'Откуда выходят силовые линии?', 'Where do field lines start?'),
          [L('Musbat zaryaddan', 'Из положительного заряда', 'At positive charges'), L('Manfiy zaryaddan', 'Из отрицательного заряда', 'At negative charges'), L('Ekvipotensial sirtdan', 'Из эквипотенциальной поверхности', 'At equipotential surfaces'), L('Hamma joydan', 'Отовсюду', 'Everywhere')], 0,
          L("Musbatdan chiqib manfiyga kiradi.", 'Выходят из положительного и входят в отрицательный.', 'They leave positive charges and end on negative ones.')),
        Q(L("Zaryadlangan metall shar ichida maydon:", 'Поле внутри заряженного металлического шара:', 'Inside a charged metal sphere the field is:'),
          [L('nolga teng', 'равно нулю', 'zero'), L('eng katta', 'наибольшее', 'largest'), L('kq/r²', 'kq/r²', 'kq/r²'), L('markazga yo\'nalgan', 'направлено к центру', 'pointing to the centre')], 0,
          L("Gauss teoremasi: ichidagi sirt hech qanday zaryadni o'ramaydi.", 'По теореме Гаусса: внутренняя поверхность не охватывает заряда.', 'By Gauss’s theorem: a surface inside encloses no charge.')),
        Q(L("Ekvipotensial sirt bo'ylab zaryadni ko'chirish ishi:", 'Работа перемещения заряда вдоль эквипотенциальной поверхности:', 'The work to move a charge along an equipotential surface is:'),
          [L('nolga teng', 'равна нулю', 'zero'), L('q·E·d', 'q·E·d', 'q·E·d'), L('eng katta', 'наибольшая', 'the largest'), L('manfiy', 'отрицательна', 'negative')], 0,
          L("A = q(φ₁ − φ₂), φ₁ = φ₂.", 'A = q(φ₁ − φ₂), φ₁ = φ₂.', 'A = q(φ₁ − φ₂) and φ₁ = φ₂.')),
        Q(L("Kuchlanganlik birligi:", 'Единица напряжённости:', 'The unit of field strength is:'),
          [L('V/m', 'В/м', 'V/m'), L('V', 'В', 'V'), L('C', 'Кл', 'C'), L('F', 'Ф', 'F')], 0,
          L("E = F/q: N/C = V/m.", 'E = F/q: Н/Кл = В/м.', 'E = F/q: N/C = V/m.')),
    ]))

# ------------------------------------------------------------------------------------------------- M14
TOPICS.append(T(
    'cap', '🔋',
    L("Dielektriklar va o'tkazgichlar. Elektr sig'imi. Kondensatorlar", 'Диэлектрики и проводники. Электроёмкость. Конденсаторы', 'Dielectrics and conductors. Capacitance. Capacitors'),
    L("Har bir telefon va kompyuterda yuzlab kondensator bor: ular kuchlanishni tekislaydi, signallarni ajratadi, kamera chaqnog'iga energiya beradi. Sensorli ekran barmoq "
      "hosil qilgan kichik sig'imni sezadi; operativ xotira (DRAM) har bir bitni mitti kondensatordagi zaryad sifatida saqlaydi. Bu mavzuda dielektriklarning qutblanishi, "
      "o'tkazgichlarning sig'imi, kondensatorlar va elektr maydon energiyasi o'rganiladi.",
      'В каждом телефоне и компьютере сотни конденсаторов: они сглаживают напряжение, разделяют сигналы, дают энергию вспышке камеры. Сенсорный экран чувствует малую ёмкость, '
      'которую создаёт палец; оперативная память (DRAM) хранит каждый бит как заряд крошечного конденсатора. В теме: поляризация диэлектриков, '
      'ёмкость проводников, конденсаторы и энергия электрического поля.',
      'Every phone and computer holds hundreds of capacitors: they smooth voltages, separate signals and power the camera flash. A touch screen senses the tiny capacitance of a finger, '
      'and memory (DRAM) stores each bit as the charge on a minute capacitor. This topic covers the polarisation of dielectrics, the capacitance of conductors, capacitors '
      'and the energy of the electric field.'),
    [
        (L("Maydondagi o'tkazgichlar", 'Проводники в поле', 'Conductors in a field'),
         L("O'tkazgichda erkin elektronlar bor. Tashqi maydonda ular siljib, sirtda zaryad hosil qiladi (elektrostatik induksiya) va ichki maydon nolga tushadi. "
           "Butun o'tkazgich bir xil potensialda, ortiqcha zaryad faqat sirtda joylashadi, o'tkir uchlarda zichroq — chaqmoq qaytargich shunga asoslangan.",
           'В проводнике есть свободные электроны. Во внешнем поле они смещаются, создают заряды на поверхности (электростатическая индукция), и поле внутри становится нулевым. '
           'Весь проводник находится при одном потенциале, избыточный заряд располагается только на поверхности, гуще на остриях — на этом основан молниеотвод.',
           'A conductor has free electrons. In an outside field they shift and build up surface charges (electrostatic induction) until the field inside is zero. '
           'The whole conductor sits at one potential and any extra charge lies on its surface, densest at sharp points, which is how a lightning rod works.')),
        (L("Dielektriklarning qutblanishi", 'Поляризация диэлектриков', 'Polarisation of dielectrics'),
         L("Dielektrikda erkin zaryad yo'q, ammo maydon molekulalarni qutblaydi: qutbsiz molekulalarda elektron buluti siljiydi (elektron qutblanish), qutbli molekulalar (suv) "
           "maydon bo'ylab buriladi (dipol qutblanish). Sirtda bog'langan zaryadlar paydo bo'ladi va ichki maydon ε marta kamayadi: E = E₀/ε. Suv uchun ε ≈ 81, shisha 5–10. "
           "Segnetoelektriklarda ε juda katta; p'yezoelektriklarda (kvars) siqilish kuchlanish hosil qiladi — zajigalka va soat kristali shunday ishlaydi.",
           'В диэлектрике нет свободных зарядов, но поле поляризует молекулы: у неполярных смещается электронное облако (электронная поляризация), полярные (вода) '
           'поворачиваются вдоль поля (дипольная поляризация). На поверхности возникают связанные заряды, и поле внутри уменьшается в ε раз: E = E₀/ε. Для воды ε ≈ 81, стекла 5–10. '
           'У сегнетоэлектриков ε очень велика; в пьезоэлектриках (кварц) сжатие создаёт напряжение — так работают пьезозажигалка и кварц часов.',
           'A dielectric has no free charges, but the field polarises its molecules: in non-polar ones the electron cloud shifts (electronic polarisation), and polar ones such as water '
           'turn along the field (dipole polarisation). Bound charges appear on the surfaces and the field inside drops ε times: E = E₀/ε. For water ε ≈ 81, for glass 5–10. '
           'Ferroelectrics have a huge ε; in piezoelectrics such as quartz, squeezing makes a voltage, which is how a gas lighter and a quartz watch work.')),
        (L("Elektr sig'imi", 'Электроёмкость', 'Capacitance'),
         L("O'tkazgich zaryadi uning potensialiga proporsional: q = C·φ. C — elektr sig'imi, birligi farad (F = C/V). Yakka shar sig'imi C = 4πε₀εR: "
           "Yer (R = 6400 km) ning sig'imi atigi ~0,7 mF. Shuning uchun amalda kondensatorlar — yupqa dielektrik bilan ajratilgan ikki o'tkazgich ishlatiladi.",
           'Заряд проводника пропорционален его потенциалу: q = C·φ. C — электроёмкость, единица фарад (Ф = Кл/В). Ёмкость уединённого шара C = 4πε₀εR: '
           'ёмкость Земли (R = 6400 км) всего ~0,7 мФ. Поэтому на практике используют конденсаторы — два проводника, разделённых тонким диэлектриком.',
           'A conductor’s charge is proportional to its potential: q = C·φ. C is the capacitance, measured in farads (F = C/V). A lone sphere has C = 4πε₀εR: '
           'the whole Earth (R = 6400 km) has only ~0.7 mF. That is why practical devices use capacitors: two conductors separated by a thin dielectric.')),
        (L("Kondensatorlar", 'Конденсаторы', 'Capacitors'),
         L("Yassi kondensator: C = εε₀S/d (S — qoplama yuzasi, d — oraliq). Sferik: C = 4πεε₀·R₁R₂/(R₂ − R₁), silindrik: C = 2πεε₀l/ln(R₂/R₁). "
           "Parallel ulashda sig'imlar qo'shiladi: C = C₁ + C₂; ketma-ket ulashda teskari qiymatlar: 1/C = 1/C₁ + 1/C₂. Qoplamalar orasida maydon bir jinsli: E = U/d.",
           'Плоский конденсатор: C = εε₀S/d (S — площадь обкладки, d — зазор). Сферический: C = 4πεε₀·R₁R₂/(R₂ − R₁), цилиндрический: C = 2πεε₀l/ln(R₂/R₁). '
           'При параллельном соединении ёмкости складываются: C = C₁ + C₂; при последовательном — обратные величины: 1/C = 1/C₁ + 1/C₂. Между обкладками поле однородно: E = U/d.',
           'A parallel-plate capacitor has C = εε₀S/d (S the plate area, d the gap). A spherical one: C = 4πεε₀·R₁R₂/(R₂ − R₁); a cylindrical one: C = 2πεε₀l/ln(R₂/R₁). '
           'In parallel, capacitances add: C = C₁ + C₂; in series their reciprocals add: 1/C = 1/C₁ + 1/C₂. Between the plates the field is uniform: E = U/d.')),
        (L("Elektr maydon energiyasi", 'Энергия электрического поля', 'Energy of the electric field'),
         L("Zaryadlangan kondensator energiyasi W = q²/(2C) = C·U²/2 = q·U/2. Bu energiya qoplamalar orasidagi maydonda joylashgan; energiya zichligi w = εε₀E²/2 (J/m³). "
           "Fotoapparat chaqnog'ida kondensator bir necha sekundda zaryadlanib, millisekundda razryadlanadi — quvvat juda katta bo'ladi.",
           'Энергия заряженного конденсатора W = q²/(2C) = C·U²/2 = q·U/2. Эта энергия сосредоточена в поле между обкладками; плотность энергии w = εε₀E²/2 (Дж/м³). '
           'Во вспышке фотоаппарата конденсатор заряжается несколько секунд, а разряжается за миллисекунду — мощность получается очень большой.',
           'A charged capacitor stores W = q²/(2C) = C·U²/2 = q·U/2. The energy sits in the field between the plates, with density w = εε₀E²/2 (J/m³). '
           'A camera flash charges its capacitor for a few seconds and discharges it in a millisecond, so the power is huge.')),
    ],
    PAGE('C = ε·ε₀·S / d',
         [('C', L("sig'im, F", 'ёмкость, Ф', 'capacitance, F')), ('S', L('qoplama yuzasi, m²', 'площадь обкладки, м²', 'plate area, m²')),
          ('d', L('qoplamalar orasi, m', 'зазор между обкладками, м', 'plate gap, m')), ('ε', L("dielektrik singdiruvchanlik", 'диэлектрическая проницаемость', 'relative permittivity'))],
         L("Batareyadan uzilgan kondensator qoplamalari 2 marta uzoqlashtirildi. Kuchlanish qanday o'zgaradi?",
           'Обкладки отключённого от батареи конденсатора раздвинули вдвое. Как изменится напряжение?',
           'The plates of a capacitor disconnected from the battery are pulled twice as far apart. How does the voltage change?'),
         [L('2 marta ortadi', 'Вырастет вдвое', 'It doubles'), L('2 marta kamayadi', 'Уменьшится вдвое', 'It halves'), L("O'zgarmaydi", 'Не изменится', 'It stays the same')], 0,
         L("q o'zgarmas, C = εε₀S/d ikki marta kamaydi ⇒ U = q/C ikki marta ortadi.", 'q не меняется, C = εε₀S/d уменьшилась вдвое ⇒ U = q/C вырастет вдвое.', 'q is fixed and C = εε₀S/d halves, so U = q/C doubles.')),
    LAB('capacitor', [
        ST(L('Zaryadlash', 'Зарядка', 'Charging'),
           L("Kondensator batareyaga ulandi. Elektronlar (ko'k) simlar bo'ylab oqib, bir qoplamada to'planadi, ikkinchisidan ketadi; tok asta-sekin kamayadi, voltmetr batareya kuchlanishiga yetadi.",
             'Конденсатор подключён к батарее. Электроны (синие) текут по проводам, накапливаются на одной обкладке и уходят с другой; ток постепенно спадает, вольтметр доходит до напряжения батареи.',
             'The capacitor is connected to the battery. Electrons (blue) flow along the wires, pile up on one plate and leave the other; the current dies away and the voltmeter reaches the battery voltage.'),
           f='q = C·U'),
        ST(L('Bir jinsli maydon', 'Однородное поле', 'A uniform field'),
           L("Qoplamalar orasida maydon bir jinsli: binafsha strelkalar hamma joyda bir xil uzunlikda va parallel. Uch sinov zaryadi +q turli balandlikdan qo'yib yuboriladi: har biriga bir xil kuch F = qE ta'sir qiladi, ular bir xil tezlanib, qarama-qarshi qoplamaga birga yetadi.",
             'Между обкладками поле однородно: фиолетовые стрелки везде одинаковой длины и параллельны. Три пробных заряда +q отпускают на разной высоте: на каждый действует одна и та же сила F = qE, они ускоряются одинаково и вместе достигают другой обкладки.',
             'Between the plates the field is uniform: the purple arrows are parallel and the same length everywhere. Three test charges +q are let go at different heights: the same force F = qE acts on each, so they speed up alike and reach the other plate together.'),
           f='E = U / d'),
        ST(L("Qoplamalarni uzoqlashtirish", 'Раздвигаем обкладки', 'Pulling the plates apart'),
           L("Batareya uzilgan, zaryad o'zgarmaydi. d ortganda sig'im kamayadi, kuchlanish esa ortadi — voltmetr ko'rsatishi ko'tariladi.",
             'Батарея отключена, заряд постоянен. С ростом d ёмкость уменьшается, а напряжение растёт — показание вольтметра поднимается.',
             'The battery is disconnected, so the charge is fixed. As d grows the capacitance falls and the voltage rises: the voltmeter climbs.'),
           f='C = ε₀·S / d'),
        ST(L('Dielektrik', 'Диэлектрик', 'A dielectric'),
           L("Qoplamalar orasiga dielektrik plastinka kiritiladi. Molekulalar (qizil–ko'k dipollar) maydon bo'ylab buriladi, sirtda bog'langan zaryadlar hosil bo'ladi va ichdagi maydon kamayadi.",
             'Между обкладками вдвигают диэлектрическую пластину. Молекулы (красно-синие диполи) поворачиваются вдоль поля, на поверхности появляются связанные заряды, и поле внутри ослабевает.',
             'A dielectric slab slides between the plates. Its molecules (red–blue dipoles) turn along the field, bound charges appear on its faces and the field inside weakens.'),
           f='C = ε·ε₀·S / d'),
        ST(L('Maydon energiyasi', 'Энергия поля', 'Field energy'),
           L("Zaryadlangan kondensator lampaga ulandi: lampa yonadi va asta so'nadi, energiya ko'rsatkichi bo'shaydi — kondensator maydonida energiya saqlangan edi.",
             'Заряженный конденсатор подключили к лампе: лампа вспыхивает и постепенно гаснет, указатель энергии пустеет — энергия была запасена в поле конденсатора.',
             'The charged capacitor is connected to a lamp: it lights and slowly fades as the energy gauge empties. The energy was stored in the capacitor’s field.'),
           f='W = C·U² / 2'),
    ]),
    [
        EX(L("Yassi kondensator qoplamalari 100 cm², oraliq 1 mm, havo. Sig'imni toping.",
             'Обкладки плоского конденсатора 100 см², зазор 1 мм, воздух. Найдите ёмкость.',
             'A parallel-plate air capacitor has 100 cm² plates 1 mm apart. Find its capacitance.'),
           ['C = ε₀·S / d = 8,85·10⁻¹² · 0,01 / 0,001', 'C ≈ 8,85·10⁻¹¹ [F] = 88,5 [pF]'],
           L("C ≈ 88,5 pF", 'C ≈ 88,5 пФ', 'C ≈ 88.5 pF'), lambda: close(e0 * 0.01 / 0.001, 8.854e-11)),
        EX(L("10 μF kondensator 300 V gacha zaryadlangan. U qancha energiya saqlaydi?",
             'Конденсатор 10 мкФ заряжен до 300 В. Сколько энергии он хранит?',
             'A 10 μF capacitor is charged to 300 V. How much energy does it hold?'),
           ['W = C·U² / 2 = 10⁻⁵ · 300² / 2', 'W = 0,45 [J]'],
           L('W = 0,45 J', 'W = 0,45 Дж', 'W = 0.45 J'), lambda: close(1e-5 * 300 ** 2 / 2, 0.45)),
        EX(L("2 μF va 3 μF kondensatorlar a) parallel, b) ketma-ket ulangan. Umumiy sig'imni toping.",
             'Конденсаторы 2 мкФ и 3 мкФ соединены а) параллельно, б) последовательно. Найдите общую ёмкость.',
             'Capacitors of 2 μF and 3 μF are joined a) in parallel, b) in series. Find the total capacitance.'),
           ['a) C = 2 + 3 = 5 [μF]', 'b) C = 2 · 3 / (2 + 3) = 1,2 [μF]'],
           L('5 μF va 1,2 μF', '5 мкФ и 1,2 мкФ', '5 μF and 1.2 μF'), lambda: close(2 + 3, 5) and close(2 * 3 / 5, 1.2)),
    ],
    [
        Q(L("Kondensator qoplamalari orasiga ε = 4 dielektrik kiritildi (batareya ulangan). Sig'im:", 'Между обкладками вдвинули диэлектрик ε = 4 (батарея подключена). Ёмкость:', 'A dielectric with ε = 4 is slid in (battery connected). The capacitance:'),
          [L('4 marta ortadi', 'вырастет в 4 раза', 'grows four times'), L('4 marta kamayadi', 'уменьшится в 4 раза', 'drops four times'), L("o'zgarmaydi", 'не изменится', 'stays the same'), L('2 marta ortadi', 'вырастет вдвое', 'doubles')], 0,
          L("C = εε₀S/d ∝ ε.", 'C = εε₀S/d ∝ ε.', 'C = εε₀S/d ∝ ε.')),
        Q(L("Sig'im birligi:", 'Единица ёмкости:', 'The unit of capacitance is:'),
          [L('farad', 'фарад', 'the farad'), L('genri', 'генри', 'the henry'), L('kulon', 'кулон', 'the coulomb'), L('volt', 'вольт', 'the volt')], 0,
          L("1 F = 1 C/V.", '1 Ф = 1 Кл/В.', '1 F = 1 C/V.')),
        Q(L("Ketma-ket ulangan kondensatorlarda bir xil bo'ladi:", 'У последовательно соединённых конденсаторов одинаков(о):', 'Capacitors in series all have the same:'),
          [L('zaryad', 'заряд', 'charge'), L('kuchlanish', 'напряжение', 'voltage'), L("sig'im", 'ёмкость', 'capacitance'), L('energiya', 'энергия', 'energy')], 0,
          L("Ketma-ket zanjirda bir xil zaryad o'tadi; kuchlanishlar qo'shiladi.", 'В последовательной цепи проходит один и тот же заряд; напряжения складываются.', 'The same charge passes through each; the voltages add.')),
        Q(L("Dielektrik ichida maydon:", 'Поле внутри диэлектрика:', 'The field inside a dielectric is:'),
          [L('ε marta kuchsiz', 'в ε раз слабее', 'ε times weaker'), L('ε marta kuchli', 'в ε раз сильнее', 'ε times stronger'), L('nolga teng', 'равно нулю', 'zero'), L('tashqidagidek', 'как снаружи', 'the same as outside')], 0,
          L("Bog'langan zaryadlar maydoni tashqi maydonga qarshi: E = E₀/ε.", 'Поле связанных зарядов направлено против внешнего: E = E₀/ε.', 'The bound charges’ field opposes the outside field: E = E₀/ε.')),
        Q(L("P'yezoelektrik effekt — bu:", 'Пьезоэлектрический эффект — это:', 'The piezoelectric effect is:'),
          [L('siqilganda kuchlanish paydo bo\'lishi', 'появление напряжения при сжатии', 'a voltage appearing when the crystal is squeezed'), L('qizdirilganda nur chiqishi', 'свечение при нагреве', 'glowing when heated'),
           L('magnitlanish', 'намагничивание', 'magnetisation'), L('tok kuchayishi', 'усиление тока', 'current amplification')], 0,
          L("Kvars kabi kristallar deformatsiyada qutblanadi.", 'Кристаллы вроде кварца поляризуются при деформации.', 'Crystals such as quartz become polarised when deformed.')),
    ]))

# ------------------------------------------------------------------------------------------------- M15
TOPICS.append(T(
    'dc', '🔌',
    L("O'zgarmas elektr toki. Om va Joul–Lens qonunlari. Kirxgof qoidalari", 'Постоянный ток. Законы Ома и Джоуля — Ленца. Правила Кирхгофа', 'Direct current. Ohm’s and Joule–Lenz laws. Kirchhoff’s rules'),
    L("Noutbuk zaryadlovchisi, avtomobil akkumulyatori, server shkafidagi quvvat bloklari — o'zgarmas tok hamma joyda. Har bir elektron sxemani hisoblash Om qonuni va "
      "Kirxgof qoidalariga tayanadi: qaysi rezistor qancha tok o'tkazadi, qancha issiqlik ajraladi, sim qizib ketmaydimi. Bu mavzuda tok kuchi va zichligi, EYuK, "
      "Om va Joul–Lens qonunlari, berk zanjir va tarmoqlangan zanjirlar o'rganiladi.",
      'Зарядка ноутбука, автомобильный аккумулятор, блоки питания в серверной стойке — постоянный ток повсюду. Расчёт любой электронной схемы опирается на закон Ома и '
      'правила Кирхгофа: какой ток идёт через резистор, сколько выделяется тепла, не перегреется ли провод. В теме: сила и плотность тока, ЭДС, '
      'законы Ома и Джоуля — Ленца, замкнутая и разветвлённая цепи.',
      'Laptop chargers, car batteries, the power supplies in a server rack: direct current is everywhere. Designing any circuit rests on Ohm’s law and Kirchhoff’s rules: '
      'what current flows through each resistor, how much heat it gives off, whether a wire will overheat. This topic covers current and current density, EMF, '
      'Ohm’s and Joule–Lenz laws, the closed circuit and branched networks.'),
    [
        (L("Tok kuchi va zichligi", 'Сила и плотность тока', 'Current and current density'),
         L("Elektr toki — zaryadlarning tartibli harakati. Tok kuchi I = dq/dt (A), zichligi j = I/S = n·q·v (A/m²), v — dreyf tezligi. Tok bo'lishi uchun erkin zaryadlar va "
           "maydon (potensiallar farqi) kerak. Misdagi elektronlarning dreyf tezligi atigi ~0,1 mm/s, lekin maydon sim bo'ylab yorug'lik tezligiga yaqin tezlikda tarqaladi.",
           'Электрический ток — упорядоченное движение зарядов. Сила тока I = dq/dt (А), плотность j = I/S = n·q·v (А/м²), v — скорость дрейфа. Для тока нужны свободные заряды и '
           'поле (разность потенциалов). Скорость дрейфа электронов в меди всего ~0,1 мм/с, но поле распространяется по проводу почти со скоростью света.',
           'Electric current is an ordered motion of charges. The current is I = dq/dt (A) and the current density j = I/S = n·q·v (A/m²), where v is the drift speed. A current needs free charges and '
           'a field (a potential difference). Electrons in copper drift at only ~0.1 mm/s, but the field travels along the wire at nearly the speed of light.')),
        (L("Om qonuni", 'Закон Ома', 'Ohm’s law'),
         L("Zanjir qismi uchun: I = U/R (G. Om, 1827). Qarshilik R = ρ·l/S, ρ — solishtirma qarshilik (mis 1,7·10⁻⁸ Ω·m); metallarda qizdirilganda ortadi: ρ = ρ₀(1 + αt). "
           "Differensial ko'rinish: j = σE, σ = 1/ρ — o'tkazuvchanlik. Ketma-ket ulashda R = R₁ + R₂, parallel ulashda 1/R = 1/R₁ + 1/R₂.",
           'Для участка цепи: I = U/R (Г. Ом, 1827). Сопротивление R = ρ·l/S, ρ — удельное сопротивление (медь 1,7·10⁻⁸ Ом·м); у металлов растёт при нагреве: ρ = ρ₀(1 + αt). '
           'Дифференциальная форма: j = σE, σ = 1/ρ — проводимость. При последовательном соединении R = R₁ + R₂, при параллельном 1/R = 1/R₁ + 1/R₂.',
           'For a section of a circuit: I = U/R (G. Ohm, 1827). The resistance is R = ρ·l/S, with ρ the resistivity (copper 1.7·10⁻⁸ Ω·m), which grows with temperature in metals: ρ = ρ₀(1 + αt). '
           'In differential form j = σE with conductivity σ = 1/ρ. In series R = R₁ + R₂; in parallel 1/R = 1/R₁ + 1/R₂.')),
        (L("EYuK va berk zanjir", 'ЭДС и замкнутая цепь', 'EMF and the closed circuit'),
         L("Tok manbai ichida begona (noelektrostatik) kuchlar zaryadlarni potensiali past joydan yuqoriga ko'taradi. Ularning bir birlik zaryadga bajargan ishi — elektr yurituvchi kuch ℰ (V). "
           "Berk zanjir uchun Om qonuni: I = ℰ/(R + r), r — manbaning ichki qarshiligi. Qisqa tutashuvda (R = 0) I = ℰ/r — juda katta tok, shuning uchun saqlagichlar kerak.",
           'Внутри источника тока сторонние (неэлектростатические) силы поднимают заряды от низкого потенциала к высокому. Их работа на единичный заряд — электродвижущая сила ℰ (В). '
           'Закон Ома для замкнутой цепи: I = ℰ/(R + r), r — внутреннее сопротивление источника. При коротком замыкании (R = 0) I = ℰ/r — очень большой ток, поэтому нужны предохранители.',
           'Inside a source, outside (non-electrostatic) forces lift charges from low potential to high. Their work per unit charge is the electromotive force ℰ (V). '
           'Ohm’s law for the whole circuit: I = ℰ/(R + r), with r the source’s internal resistance. A short circuit (R = 0) gives I = ℰ/r, a very large current, which is why fuses are needed.')),
        (L("Joul–Lens qonuni", 'Закон Джоуля — Ленца', 'The Joule–Lenz law'),
         L("Tok o'tganda o'tkazgichda issiqlik ajraladi: Q = I²·R·t (J. Joul va E. Lens, 1841–1842 yillarda bir-biridan mustaqil). Quvvat P = U·I = I²R = U²/R (W). "
           "Differensial ko'rinish: w = σE² — birlik hajmdagi quvvat. Elektr choynak, isitgich, qizdirish lampasi shu qonun bilan ishlaydi; uzatish liniyalarida yo'qotishni kamaytirish uchun kuchlanish oshiriladi.",
           'При прохождении тока в проводнике выделяется теплота: Q = I²·R·t (Дж. Джоуль и Э. Ленц, независимо, 1841–1842). Мощность P = U·I = I²R = U²/R (Вт). '
           'Дифференциальная форма: w = σE² — мощность в единице объёма. Так работают чайник, обогреватель, лампа накаливания; чтобы уменьшить потери в ЛЭП, напряжение повышают.',
           'A current heats its conductor: Q = I²·R·t (J. Joule and E. Lenz, independently, 1841–1842). The power is P = U·I = I²R = U²/R (W). '
           'In differential form w = σE², the power per unit volume. Kettles, heaters and filament lamps work this way; power lines use high voltage to cut these losses.')),
        (L("Kirxgof qoidalari", 'Правила Кирхгофа', 'Kirchhoff’s rules'),
         L("1) Tugundagi toklar algebraik yig'indisi nolga teng: ΣI = 0 (kirgan toklar = chiqqan toklar) — zaryadning saqlanishi. "
           "2) Har qanday berk kontur bo'ylab kuchlanish tushishlari yig'indisi EYuKlar yig'indisiga teng: ΣI·R = Σℰ — energiyaning saqlanishi. G. Kirxgof, 1845. "
           "Bu qoidalar har qanday murakkab zanjir uchun tenglamalar tizimini beradi.",
           '1) Алгебраическая сумма токов в узле равна нулю: ΣI = 0 (входящие = выходящие) — сохранение заряда. '
           '2) Вдоль любого замкнутого контура сумма падений напряжения равна сумме ЭДС: ΣI·R = Σℰ — сохранение энергии. Г. Кирхгоф, 1845. '
           'Эти правила дают систему уравнений для любой сложной цепи.',
           '1) The algebraic sum of the currents at a junction is zero: ΣI = 0 (in equals out), the conservation of charge. '
           '2) Around any closed loop the sum of the voltage drops equals the sum of the EMFs: ΣI·R = Σℰ, the conservation of energy. G. Kirchhoff, 1845. '
           'Together they give a set of equations for any network, however complicated.')),
    ],
    PAGE('I = ℰ / (R + r)',
         [('I', L('tok kuchi, A', 'сила тока, А', 'current, A')), ('ℰ', L('EYuK, V', 'ЭДС, В', 'EMF, V')),
          ('R', L('tashqi qarshilik, Ω', 'внешнее сопротивление, Ом', 'outside resistance, Ω')), ('r', L('ichki qarshilik, Ω', 'внутреннее сопротивление, Ом', 'internal resistance, Ω'))],
         L("ℰ = 12 V, r = 1 Ω batareyaga R = 5 Ω ulandi. Tok kuchi qancha?", 'К батарее ℰ = 12 В, r = 1 Ом подключили R = 5 Ом. Какова сила тока?', 'A battery with ℰ = 12 V and r = 1 Ω drives R = 5 Ω. What is the current?'),
         [L('2,4 A', '2,4 А', '2.4 A'), L('2 A', '2 А', '2 A'), L('12 A', '12 А', '12 A')], 1,
         L("I = 12/(5 + 1) = 2 A.", 'I = 12/(5 + 1) = 2 А.', 'I = 12/(5 + 1) = 2 A.')),
    LAB('circuit', [
        ST(L('Om qonuni', 'Закон Ома', 'Ohm’s law'),
           L("Batareya, reostat va ampermetr bitta konturda. Ko'k nuqtalar — elektronlar oqimi. Reostat surilib qarshilik o'zgaradi: qarshilik ortganda oqim sekinlashadi, ampermetr kamroq ko'rsatadi.",
             'Батарея, реостат и амперметр в одном контуре. Синие точки — поток электронов. Ползунок реостата меняет сопротивление: с его ростом поток замедляется, амперметр показывает меньше.',
             'A battery, a rheostat and an ammeter form one loop; the blue dots are the electrons. The slider changes the resistance: as it rises the flow slows and the ammeter reads less.'),
           f='I = U / R'),
        ST(L("Ketma-ket va parallel", 'Последовательно и параллельно', 'Series and parallel'),
           L("R₁ asosiy simda, R₂ va R₃ parallel tarmoqlarda. Parallel juftlikning qarshiligi har biridan kichik: 3 Ω va 6 Ω birgalikda 2 Ω.",
             'R₁ в основной цепи, R₂ и R₃ в параллельных ветвях. Сопротивление параллельной пары меньше каждого: 3 Ом и 6 Ом вместе дают 2 Ом.',
             'R₁ sits in the main line, R₂ and R₃ in parallel branches. The parallel pair has less resistance than either: 3 Ω and 6 Ω together make 2 Ω.'),
           f='1/R₂₃ = 1/R₂ + 1/R₃'),
        ST(L('Tugun qoidasi', 'Правило узлов', 'The junction rule'),
           L("Tugunda oqim ikkiga bo'linadi: kichik qarshilikli tarmoqdan ko'proq elektron o'tadi (tezroq oqim). Tarmoqlar toklari yig'indisi kirgan tokka teng.",
             'В узле поток делится: через ветвь с меньшим сопротивлением проходит больше электронов (поток быстрее). Сумма токов ветвей равна входящему току.',
             'At the junction the flow splits: more electrons take the branch with less resistance (the faster flow). The branch currents add up to the current coming in.'),
           f='I = I₁ + I₂'),
        ST(L('Kontur qoidasi', 'Правило контуров', 'The loop rule'),
           L("Qizil chiziq — zanjir bo'ylab potensial «balandligi»: batareya zaryadlarni 12 V ga ko'taradi, R₁ da 6 V, parallel juftlikda yana 6 V tushadi. Kontur bo'ylab ko'tarilish = tushish.",
             'Красная линия — «высота» потенциала вдоль цепи: батарея поднимает заряды на 12 В, на R₁ они опускаются на 6 В, на параллельной паре ещё на 6 В. Подъём по контуру = спуск.',
             'The red line is the height of the potential along the circuit: the battery lifts charges by 12 V, they drop 6 V across R₁ and another 6 V across the parallel pair. Around the loop the rise equals the drop.'),
           f='Σ ℰ = Σ I·R'),
        ST(L('EYuK va ichki qarshilik', 'ЭДС и внутреннее сопротивление', 'EMF and internal resistance'),
           L("Manbaning ichki qarshiligi bor. Tok ortganda klemmalardagi kuchlanish kamayadi: U = ℰ − I·r. Kartochkada U(I) to'g'ri chizig'i.",
             'У источника есть внутреннее сопротивление. С ростом тока напряжение на клеммах падает: U = ℰ − I·r. На карточке — прямая U(I).',
             'The source has internal resistance. As the current grows the terminal voltage drops: U = ℰ − I·r. The card shows the straight line U(I).'),
           f='I = ℰ / (R + r)'),
        ST(L('Joul–Lens issiqligi', 'Теплота Джоуля — Ленца', 'Joule heating'),
           L("Rezistor qizib, to'q sariq rangda yonadi; issiqlik ko'rsatkichi to'lib boradi. Ajralgan issiqlik tok kuchi kvadratiga proporsional.",
             'Резистор нагревается и светится оранжевым; указатель теплоты заполняется. Выделенная теплота пропорциональна квадрату тока.',
             'The resistor heats up and glows orange while the heat gauge fills. The heat given off is proportional to the square of the current.'),
           f='Q = I²·R·t'),
    ]),
    [
        EX(L("Uzunligi 100 m, kesimi 2 mm² mis simning qarshiligi qancha (ρ = 1,7·10⁻⁸ Ω·m)?",
             'Каково сопротивление медного провода длиной 100 м и сечением 2 мм² (ρ = 1,7·10⁻⁸ Ом·м)?',
             'What is the resistance of a copper wire 100 m long with a 2 mm² cross-section (ρ = 1.7·10⁻⁸ Ω·m)?'),
           ['R = ρ·l / S = 1,7·10⁻⁸ · 100 / (2·10⁻⁶)', 'R = 0,85 [Ω]'],
           L('R = 0,85 Ω', 'R = 0,85 Ом', 'R = 0.85 Ω'), lambda: close(1.7e-8 * 100 / 2e-6, 0.85)),
        EX(L("2 kW choynak 220 V tarmoqqa ulangan. Tok kuchi va spiral qarshiligini toping.",
             'Чайник 2 кВт включён в сеть 220 В. Найдите силу тока и сопротивление спирали.',
             'A 2 kW kettle runs on 220 V. Find the current and the resistance of its element.'),
           ['I = P / U = 2000 / 220 ≈ 9,1 [A]', 'R = U² / P = 220² / 2000 = 24,2 [Ω]'],
           L('I ≈ 9,1 A, R = 24,2 Ω', 'I ≈ 9,1 А, R = 24,2 Ом', 'I ≈ 9.1 A, R = 24.2 Ω'), lambda: close(2000 / 220, 9.09, 1e-3) and close(220 ** 2 / 2000, 24.2)),
        EX(L("Sxema: ℰ = 12 V (r = 0), R₁ = 2 Ω, keyin parallel R₂ = 3 Ω va R₃ = 6 Ω. Har bir tokni toping.",
             'Схема: ℰ = 12 В (r = 0), R₁ = 2 Ом, затем параллельно R₂ = 3 Ом и R₃ = 6 Ом. Найдите все токи.',
             'A circuit: ℰ = 12 V (r = 0), R₁ = 2 Ω, then R₂ = 3 Ω and R₃ = 6 Ω in parallel. Find every current.'),
           ['R₂₃ = 3 · 6 / 9 = 2 [Ω],  R = 2 + 2 = 4 [Ω],  I = 12 / 4 = 3 [A]', 'U₂₃ = 3 · 2 = 6 [V]:  I₂ = 6/3 = 2 [A],  I₃ = 6/6 = 1 [A]'],
           L('I = 3 A, I₂ = 2 A, I₃ = 1 A', 'I = 3 А, I₂ = 2 А, I₃ = 1 А', 'I = 3 A, I₂ = 2 A, I₃ = 1 A'), lambda: close(12 / (2 + 3 * 6 / 9), 3) and close(3 * 2 / 3, 2) and close(3 * 2 / 6, 1)),
    ],
    [
        Q(L("Misdagi elektronlarning dreyf tezligi taxminan:", 'Скорость дрейфа электронов в меди примерно:', 'The drift speed of electrons in copper is about:'),
          [L('0,1 mm/s', '0,1 мм/с', '0.1 mm/s'), L('300 000 km/s', '300 000 км/с', '300 000 km/s'), L('340 m/s', '340 м/с', '340 m/s'), L('1 km/s', '1 км/с', '1 km/s')], 0,
          L("Elektronlar sekin siljiydi, maydon esa deyarli yorug'lik tezligida tarqaladi.", 'Электроны движутся медленно, а поле распространяется почти со скоростью света.', 'The electrons creep; the field spreads at nearly the speed of light.')),
        Q(L("Kirxgofning birinchi qoidasi qaysi qonunga asoslangan?", 'На каком законе основано первое правило Кирхгофа?', 'Kirchhoff’s first rule rests on:'),
          [L('Zaryadning saqlanishi', 'Сохранении заряда', 'Conservation of charge'), L('Energiyaning saqlanishi', 'Сохранении энергии', 'Conservation of energy'), L('Nyutonning 2-qonuni', 'Втором законе Ньютона', 'Newton’s second law'), L('Kulon qonuni', 'Законе Кулона', 'Coulomb’s law')], 0,
          L("Tugunda zaryad to'planmaydi: kirgan = chiqqan.", 'В узле заряд не накапливается: вошло = вышло.', 'Charge does not pile up at a junction: in equals out.')),
        Q(L("Qisqa tutashuv toki:", 'Ток короткого замыкания:', 'The short-circuit current is:'),
          [L('ℰ/r', 'ℰ/r', 'ℰ/r'), L('ℰ/R', 'ℰ/R', 'ℰ/R'), L('nol', 'ноль', 'zero'), L('ℰ·r', 'ℰ·r', 'ℰ·r')], 0,
          L("R = 0 da I = ℰ/(0 + r).", 'При R = 0 I = ℰ/(0 + r).', 'With R = 0, I = ℰ/(0 + r).')),
        Q(L("Tok 2 marta ortsa, rezistordagi issiqlik quvvati:", 'Если ток вырастет вдвое, тепловая мощность на резисторе:', 'If the current doubles, the heat power in a resistor:'),
          [L('4 marta ortadi', 'вырастет в 4 раза', 'grows four times'), L('2 marta ortadi', 'вырастет вдвое', 'doubles'), L("o'zgarmaydi", 'не изменится', 'stays the same'), L('2 marta kamayadi', 'уменьшится вдвое', 'halves')], 0,
          L("P = I²R.", 'P = I²R.', 'P = I²R.')),
        Q(L("Ikkita 10 Ω rezistor parallel ulangan. Umumiy qarshilik:", 'Два резистора по 10 Ом соединены параллельно. Общее сопротивление:', 'Two 10 Ω resistors in parallel give:'),
          [L('5 Ω', '5 Ом', '5 Ω'), L('20 Ω', '20 Ом', '20 Ω'), L('10 Ω', '10 Ом', '10 Ω'), L('100 Ω', '100 Ом', '100 Ω')], 0,
          L("1/R = 1/10 + 1/10 = 1/5.", '1/R = 1/10 + 1/10 = 1/5.', '1/R = 1/10 + 1/10 = 1/5.')),
    ]))

# ------------------------------------------------------------------------------------------------- M16
TOPICS.append(T(
    'magf', '🧲',
    L("Magnit maydoni. Lorens va Amper kuchlari. Xoll effekti", 'Магнитное поле. Силы Лоренца и Ампера. Эффект Холла', 'The magnetic field. Lorentz and Ampère forces. The Hall effect'),
    L("Elektr dvigatellari, karnaylar, qattiq disk o'qish kallagi, MRT apparati, zarrachalar tezlatgichlari — hammasi magnit maydonining tokka va harakatlanayotgan zaryadga ta'siridan foydalanadi. "
      "Telefondagi elektron kompas Xoll datchigi bilan Yer magnit maydonini o'lchaydi. Yer maydoni Quyoshdan kelayotgan zaryadli zarralarni og'dirib, qutb yog'dusini hosil qiladi.",
      'Электродвигатели, динамики, головка жёсткого диска, аппарат МРТ, ускорители частиц — все используют действие магнитного поля на ток и движущийся заряд. '
      'Электронный компас в телефоне измеряет магнитное поле Земли датчиком Холла. Поле Земли отклоняет заряженные частицы от Солнца и создаёт полярное сияние.',
      'Electric motors, loudspeakers, hard-disk heads, MRI scanners and particle accelerators all use the push of a magnetic field on currents and moving charges. '
      'The compass in a phone measures the Earth’s field with a Hall sensor, and the Earth’s field deflects charged particles from the Sun, making the aurora.'),
    [
        (L("Magnit maydoni va induksiya vektori", 'Магнитное поле и вектор индукции', 'The magnetic field and induction'),
         L("Magnit maydoni toklar va doimiy magnitlar atrofida bo'ladi va faqat harakatlanayotgan zaryadlarga ta'sir qiladi (H. K. Ersted tajribasi, 1820: tok kompas strelkasini buradi). "
           "Uning kuch xarakteristikasi — magnit induksiya vektori B, birligi tesla (T). Induksiya chiziqlari doim yopiq: magnit zaryadlari yo'q (magnit maydon uchun Gauss teoremasi ∮B·dS = 0). "
           "Yer maydoni ~5·10⁻⁵ T, MRT magniti 1,5–3 T.",
           'Магнитное поле существует вокруг токов и постоянных магнитов и действует только на движущиеся заряды (опыт Х. К. Эрстеда, 1820: ток поворачивает стрелку компаса). '
           'Его силовая характеристика — вектор магнитной индукции B, единица тесла (Тл). Линии индукции всегда замкнуты: магнитных зарядов нет (теорема Гаусса для магнитного поля ∮B·dS = 0). '
           'Поле Земли ~5·10⁻⁵ Тл, магнит МРТ 1,5–3 Тл.',
           'A magnetic field surrounds currents and permanent magnets and acts only on moving charges (H. C. Ørsted, 1820: a current turns a compass needle). '
           'Its strength is the magnetic induction B, measured in teslas (T). Its lines always close on themselves, because there are no magnetic charges (Gauss’s theorem for B: ∮B·dS = 0). '
           'The Earth’s field is ~5·10⁻⁵ T; an MRI magnet is 1.5–3 T.')),
        (L("Amper kuchi", 'Сила Ампера', 'The Ampère force'),
         L("Tokli o'tkazgichga maydonda kuch ta'sir qiladi: F = I·B·L·sin α (A. M. Amper, 1820), yo'nalishi chap qo'l qoidasi bilan topiladi. "
           "Maydondagi tokli ramkaga aylantiruvchi moment ta'sir qiladi: M = pₘ·B·sin α, pₘ = I·S — magnit moment. Elektr dvigatellari, o'lchov asboblari va karnaylar shunga asoslangan.",
           'На проводник с током в поле действует сила F = I·B·L·sin α (А. М. Ампер, 1820), направление — по правилу левой руки. '
           'На рамку с током в поле действует вращающий момент M = pₘ·B·sin α, pₘ = I·S — магнитный момент. На этом основаны электродвигатели, измерительные приборы, динамики.',
           'A current-carrying wire in a field feels F = I·B·L·sin α (A.-M. Ampère, 1820), its direction given by the left-hand rule. '
           'A current loop in a field feels a torque M = pₘ·B·sin α, where pₘ = I·S is its magnetic moment. Motors, meters and loudspeakers are built on this.')),
        (L("Lorens kuchi", 'Сила Лоренца', 'The Lorentz force'),
         L("Maydonda harakatlanayotgan zaryadga F = q·v·B·sin α kuch ta'sir qiladi (H. Lorens); u tezlikka perpendikulyar, shuning uchun ish bajarmaydi va faqat yo'nalishni o'zgartiradi. "
           "v ⊥ B da zarra aylana chizadi: r = m·v/(q·B), davr T = 2πm/(qB) tezlikka bog'liq emas — siklotron shunga asoslangan. v ning B bo'ylab tashkil etuvchisi bo'lsa, harakat spiral bo'ladi. "
           "Elektr maydoni ham bo'lsa, to'liq Lorens kuchi F = qE + q[v × B].",
           'На заряд, движущийся в поле, действует сила F = q·v·B·sin α (Х. Лоренц); она перпендикулярна скорости, поэтому не совершает работы и меняет только направление. '
           'При v ⊥ B частица движется по окружности: r = m·v/(q·B), период T = 2πm/(qB) не зависит от скорости — на этом основан циклотрон. Если у v есть составляющая вдоль B, движение винтовое. '
           'При наличии и электрического поля полная сила Лоренца F = qE + q[v × B].',
           'A charge moving in a field feels F = q·v·B·sin α (H. Lorentz); the force is perpendicular to the velocity, so it does no work and only turns the charge. '
           'With v ⊥ B the particle circles with r = m·v/(q·B) and period T = 2πm/(qB), independent of speed, which is how a cyclotron works. If v has a part along B, the path is a helix. '
           'With an electric field as well, the full Lorentz force is F = qE + q[v × B].')),
        (L("Xoll effekti", 'Эффект Холла', 'The Hall effect'),
         L("Tokli yupqa plastinka maydonga qo'yilsa, Lorens kuchi zaryad tashuvchilarni bir chetga suradi va chetlar orasida Xoll kuchlanishi hosil bo'ladi: Uₕ = I·B/(n·q·d), d — qalinlik (E. Xoll, 1879). "
           "Uₕ ishorasi tashuvchilar ishorasini (elektron yoki kovak), kattaligi esa konsentratsiyasini beradi. Xoll datchiklari magnit maydon, tok va aylanish tezligini o'lchaydi.",
           'Если тонкую пластину с током поместить в поле, сила Лоренца сместит носители к одному краю, и между краями возникнет холловское напряжение Uₕ = I·B/(n·q·d), d — толщина (Э. Холл, 1879). '
           'Знак Uₕ даёт знак носителей (электрон или дырка), величина — их концентрацию. Датчики Холла измеряют магнитное поле, ток и скорость вращения.',
           'Put a thin current-carrying plate in a field and the Lorentz force pushes the carriers to one edge, so a Hall voltage Uₕ = I·B/(n·q·d) appears across it, d being the thickness (E. Hall, 1879). '
           'Its sign tells the sign of the carriers (electrons or holes) and its size their density. Hall sensors measure magnetic field, current and rotation speed.')),
        (L("Yer maydoni va elektr mashinalar", 'Поле Земли и электрические машины', 'The Earth’s field and electric machines'),
         L("Yer — ulkan magnit; uning janubiy magnit qutbi geografik shimoliy qutb yaqinida. Magnitosfera Quyosh shamolini og'diradi, zarralar qutblarda atmosferaga kirib, qutb yog'dusini hosil qiladi. "
           "O'zgarmas tok dvigatelida ramka maydonda aylanadi, kollektor esa har yarim aylanishda tokni teskarilaydi, shuning uchun moment yo'nalishi saqlanadi.",
           'Земля — огромный магнит; её южный магнитный полюс находится вблизи географического северного. Магнитосфера отклоняет солнечный ветер, частицы входят в атмосферу у полюсов и вызывают полярное сияние. '
           'В двигателе постоянного тока рамка вращается в поле, а коллектор каждые полоборота меняет направление тока, поэтому момент сохраняет направление.',
           'The Earth is a huge magnet whose south magnetic pole lies near the geographic North Pole. The magnetosphere deflects the solar wind; particles reach the atmosphere near the poles and make the aurora. '
           'In a DC motor a loop turns in the field, and a commutator reverses the current every half turn so the torque keeps its direction.')),
    ],
    PAGE('F = q·v·B·sin α',
         [('F', L('Lorens kuchi, N', 'сила Лоренца, Н', 'Lorentz force, N')), ('q', L('zaryad, C', 'заряд, Кл', 'charge, C')),
          ('v', L('tezlik, m/s', 'скорость, м/с', 'speed, m/s')), ('B', L('magnit induksiya, T', 'магнитная индукция, Тл', 'magnetic induction, T'))],
         L("Elektron tezligi 2 marta oshirildi (o'sha maydonda). Aylana radiusi qanday o'zgaradi?", 'Скорость электрона увеличили вдвое (то же поле). Как изменится радиус окружности?', 'The electron’s speed doubles in the same field. How does the radius of its circle change?'),
         [L('2 marta ortadi', 'Вырастет вдвое', 'It doubles'), L('4 marta ortadi', 'Вырастет в 4 раза', 'It grows four times'), L("O'zgarmaydi", 'Не изменится', 'It stays the same')], 0,
         L("r = mv/(qB) ∝ v. Davr esa o'zgarmaydi.", 'r = mv/(qB) ∝ v. А период не меняется.', 'r = mv/(qB) ∝ v, while the period stays the same.')),
    LAB('motor', [
        ST(L('Magnit maydoni', 'Магнитное поле', 'The magnetic field'),
           L("Taqa magnit qutblari orasida maydon bir jinsli (binafsha strelkalar N dan S ga). Atrofdagi kompas strelkalari induksiya chiziqlari bo'ylab buriladi.",
             'Между полюсами подковообразного магнита поле однородно (фиолетовые стрелки от N к S). Стрелки компасов вокруг поворачиваются вдоль линий индукции.',
             'Between the poles of the horseshoe magnet the field is uniform (purple arrows from N to S). The compass needles around turn along the field lines.'),
           f='B = Fₘₐₓ / (I·L)'),
        ST(L('Amper kuchi', 'Сила Ампера', 'The Ampère force'),
           L("Relslar ustidagi mis sterjendan tok o'tmoqda (sariq strelka). Magnit maydoni unga Amper kuchi bilan ta'sir qiladi (qizil) — sterjen relslar bo'ylab dumalaydi.",
             'По медному стержню на рельсах идёт ток (жёлтая стрелка). Магнитное поле действует на него силой Ампера (красная) — стержень катится по рельсам.',
             'A current (yellow arrow) flows through a copper rod lying on rails. The field pushes it with the Ampère force (red) and the rod rolls along the rails.'),
           f='F = I·B·L·sin α'),
        ST(L('Lorens kuchi', 'Сила Лоренца', 'The Lorentz force'),
           L("Shisha kolbada elektron dastasi (yashil). Lorens kuchi (qizil) doim tezlikka perpendikulyar va markazga yo'nalgan: elektron aylana bo'ylab harakatlanadi.",
             'В стеклянной колбе — электронный пучок (зелёный). Сила Лоренца (красная) всегда перпендикулярна скорости и направлена к центру: электрон движется по окружности.',
             'An electron beam (green) runs inside a glass bulb. The Lorentz force (red) is always perpendicular to the velocity and points to the centre, so the electron circles.'),
           f='r = m·v / (q·B)'),
        ST(L('Spiral harakat', 'Движение по спирали', 'A helix'),
           L("Endi tezlikning maydon bo'ylab tashkil etuvchisi ham bor: elektron aylanish bilan birga oldinga siljiydi — spiral chiziladi. Qutb yog'dusidagi zarralar shunday harakatlanadi.",
             'Теперь у скорости есть и составляющая вдоль поля: электрон, вращаясь, смещается вперёд — получается спираль. Так движутся частицы в полярном сиянии.',
             'Now the velocity also has a part along the field: the electron drifts forward as it circles, tracing a helix. Particles in the aurora move like this.'),
           f='T = 2π·m / (q·B)'),
        ST(L('Xoll effekti', 'Эффект Холла', 'The Hall effect'),
           L("Plastinka bo'ylab elektronlar oqadi. Lorens kuchi ularni bir chetga suradi: bir chet manfiy, ikkinchisi musbat zaryadlanadi, voltmetr Xoll kuchlanishini ko'rsatadi.",
             'По пластине текут электроны. Сила Лоренца смещает их к одному краю: один край заряжается отрицательно, другой положительно, вольтметр показывает холловское напряжение.',
             'Electrons flow along the plate. The Lorentz force pushes them to one edge, which turns negative while the other turns positive; the meter shows the Hall voltage.'),
           f='Uₕ = I·B / (n·q·d)'),
        ST(L('Elektr dvigatel', 'Электродвигатель', 'An electric motor'),
           L("Tokli ramka qutblar orasida aylanadi: uning ikki tomoniga qarama-qarshi kuchlar ta'sir qilib, juft kuch hosil qiladi. Kollektor har yarim aylanishda tokni teskarilaydi.",
             'Рамка с током вращается между полюсами: на её две стороны действуют противоположные силы, создавая пару сил. Коллектор каждые полоборота меняет направление тока.',
             'A current loop turns between the poles: opposite forces on its two sides make a couple. The commutator reverses the current every half turn.'),
           f='M = pₘ·B·sin α'),
    ]),
    [
        EX(L("Uzunligi 20 cm sterjendan 5 A tok o'tmoqda, B = 0,4 T maydonga perpendikulyar. Amper kuchini toping.",
             'По стержню длиной 20 см идёт ток 5 А перпендикулярно полю B = 0,4 Тл. Найдите силу Ампера.',
             'A 20 cm rod carries 5 A at right angles to a 0.4 T field. Find the Ampère force.'),
           ['F = I·B·L = 5 · 0,4 · 0,2', 'F = 0,4 [N]'],
           L('F = 0,4 N', 'F = 0,4 Н', 'F = 0.4 N'), lambda: close(5 * 0.4 * 0.2, 0.4)),
        EX(L("Elektron 10⁷ m/s tezlikda B = 10 mT maydonga perpendikulyar uchib kirdi. Aylana radiusi va davrini toping.",
             'Электрон влетает со скоростью 10⁷ м/с перпендикулярно полю B = 10 мТл. Найдите радиус окружности и период.',
             'An electron enters a 10 mT field at right angles with speed 10⁷ m/s. Find the radius of its circle and the period.'),
           ['r = m·v / (e·B) = 9,11·10⁻³¹ · 10⁷ / (1,6·10⁻¹⁹ · 0,01) ≈ 5,7 [mm]', 'T = 2π·m / (e·B) ≈ 3,6·10⁻⁹ [s]'],
           L('r ≈ 5,7 mm, T ≈ 3,6 ns', 'r ≈ 5,7 мм, T ≈ 3,6 нс', 'r ≈ 5.7 mm, T ≈ 3.6 ns'), lambda: close(me * 1e7 / (qe * 0.01), 5.69e-3, 1e-2) and close(2 * pi * me / (qe * 0.01), 3.57e-9, 1e-2)),
        EX(L("Mis plastinka qalinligi 0,1 mm, I = 10 A, B = 1 T, n = 8,5·10²⁸ m⁻³. Xoll kuchlanishini toping.",
             'Медная пластина толщиной 0,1 мм, I = 10 А, B = 1 Тл, n = 8,5·10²⁸ м⁻³. Найдите холловское напряжение.',
             'A copper plate 0.1 mm thick carries I = 10 A in B = 1 T; n = 8.5·10²⁸ m⁻³. Find the Hall voltage.'),
           ['Uₕ = I·B / (n·e·d) = 10 · 1 / (8,5·10²⁸ · 1,6·10⁻¹⁹ · 10⁻⁴)', 'Uₕ ≈ 7,4·10⁻⁶ [V]'],
           L("Uₕ ≈ 7,4 μV (metallarda kichik, yarimo'tkazgichlarda ancha katta)", 'Uₕ ≈ 7,4 мкВ (в металлах мало, в полупроводниках намного больше)', 'Uₕ ≈ 7.4 μV (small in metals, far larger in semiconductors)'), lambda: close(10 * 1 / (8.5e28 * qe * 1e-4), 7.35e-6, 1e-2)),
    ],
    [
        Q(L("Lorens kuchi zarra ustida ish bajaradimi?", 'Совершает ли сила Лоренца работу над частицей?', 'Does the magnetic Lorentz force do work on a particle?'),
          [L("Yo'q, u tezlikka perpendikulyar", 'Нет, она перпендикулярна скорости', 'No, it is perpendicular to the velocity'), L('Ha, doim', 'Да, всегда', 'Yes, always'), L('Faqat elektron uchun', 'Только для электрона', 'Only for electrons'), L('Faqat spiralda', 'Только по спирали', 'Only on a helix')], 0,
          L("F ⊥ v ⇒ A = 0: tezlik kattaligi o'zgarmaydi.", 'F ⊥ v ⇒ A = 0: модуль скорости не меняется.', 'F ⊥ v so A = 0: the speed does not change.')),
        Q(L("Magnit induksiya birligi:", 'Единица магнитной индукции:', 'The unit of magnetic induction is:'),
          [L('tesla', 'тесла', 'the tesla'), L('veber', 'вебер', 'the weber'), L('genri', 'генри', 'the henry'), L('amper', 'ампер', 'the ampere')], 0,
          L("1 T = 1 N/(A·m).", '1 Тл = 1 Н/(А·м).', '1 T = 1 N/(A·m).')),
        Q(L("Tok kompas strelkasini buradi — buni kim kashf etgan?", 'Кто открыл, что ток поворачивает стрелку компаса?', 'Who discovered that a current turns a compass needle?'),
          [L('Ersted', 'Эрстед', 'Ørsted'), L('Faradey', 'Фарадей', 'Faraday'), L('Kulon', 'Кулон', 'Coulomb'), L('Om', 'Ом', 'Ohm')], 0,
          L("H. K. Ersted, 1820.", 'Х. К. Эрстед, 1820.', 'H. C. Ørsted, 1820.')),
        Q(L("Xoll kuchlanishining ishorasi nimani ko'rsatadi?", 'Что показывает знак холловского напряжения?', 'What does the sign of the Hall voltage tell?'),
          [L("Tok tashuvchilar ishorasini", 'Знак носителей тока', 'The sign of the charge carriers'), L('Harorat', 'Температуру', 'The temperature'), L('Qarshilikni', 'Сопротивление', 'The resistance'), L('Kuchlanish manbaini', 'Источник напряжения', 'The source')], 0,
          L("Elektronlar va kovaklar qarama-qarshi chetlarga to'planadi.", 'Электроны и дырки собираются у противоположных краёв.', 'Electrons and holes collect at opposite edges.')),
        Q(L("Siklotronda zarraning aylanish davri:", 'Период обращения частицы в циклотроне:', 'In a cyclotron a particle’s period:'),
          [L('tezlikka bog\'liq emas', 'не зависит от скорости', 'does not depend on its speed'), L('tezlik bilan ortadi', 'растёт со скоростью', 'grows with speed'), L('tezlik bilan kamayadi', 'убывает со скоростью', 'falls with speed'), L('nolga teng', 'равен нулю', 'is zero')], 0,
          L("T = 2πm/(qB) (norelyativistik tezliklarda).", 'T = 2πm/(qB) (при нерелятивистских скоростях).', 'T = 2πm/(qB) (at non-relativistic speeds).')),
    ]))

# ------------------------------------------------------------------------------------------------- M17
TOPICS.append(T(
    'biot', '🌀',
    L("Bio–Savar–Laplas qonuni. Solenoid. Moddaning magnit xossalari", 'Закон Био — Савара — Лапласа. Соленоид. Магнитные свойства вещества', 'The Biot–Savart law. The solenoid. Magnetic properties of matter'),
    L("Elektromagnit rele, eshik qo'ng'irog'i, kran elektromagniti, MRT g'altagi, transformator o'zagi — bularni loyihalash uchun tok qanday magnit maydon hosil qilishini hisoblash kerak. "
      "Qattiq disk va bank kartasining magnit tasmasi ferromagnit materialda ma'lumot saqlaydi. Bu mavzuda turli shakldagi toklar maydoni, solenoid va toroid, "
      "magnitlanish va moddalarning dia-, para- va ferromagnit xossalari o'rganiladi.",
      'Электромагнитное реле, дверной звонок, подъёмный электромагнит, катушка МРТ, сердечник трансформатора — для их проектирования нужно рассчитать поле, которое создаёт ток. '
      'Жёсткий диск и магнитная полоса банковской карты хранят данные в ферромагнитном материале. В теме: поля токов разной формы, соленоид и тороид, '
      'намагничивание и диа-, пара- и ферромагнитные свойства веществ.',
      'Relays, door bells, lifting electromagnets, MRI coils and transformer cores all need us to calculate the field a current makes. '
      'Hard disks and the magnetic stripe of a bank card store data in a ferromagnetic material. This topic covers the fields of currents of different shapes, the solenoid and toroid, '
      'magnetisation and the dia-, para- and ferromagnetic properties of matter.'),
    [
        (L("Bio–Savar–Laplas qonuni", 'Закон Био — Савара — Лапласа', 'The Biot–Savart law'),
         L("Tok elementi I·dl r masofadagi nuqtada dB = (μ₀/4π)·I·[dl × r]/r³ maydon hosil qiladi (J. Bio, F. Savar, 1820; P. Laplas umumlashtirgan). μ₀ = 4π·10⁻⁷ H/m — magnit doimiy. "
           "To'liq maydon barcha elementlar hissalari yig'indisi (superpozitsiya). dB yo'nalishi o'ng vint (parma) qoidasi bilan topiladi.",
           'Элемент тока I·dl создаёт в точке на расстоянии r поле dB = (μ₀/4π)·I·[dl × r]/r³ (Ж. Био, Ф. Савар, 1820; обобщил П. Лаплас). μ₀ = 4π·10⁻⁷ Гн/м — магнитная постоянная. '
           'Полное поле — сумма вкладов всех элементов (суперпозиция). Направление dB — по правилу правого винта (буравчика).',
           'A current element I·dl makes at a point a distance r away the field dB = (μ₀/4π)·I·[dl × r]/r³ (J.-B. Biot and F. Savart, 1820; generalised by P. Laplace). μ₀ = 4π·10⁻⁷ H/m is the magnetic constant. '
           'The total field is the sum of all the elements’ contributions (superposition), and dB’s direction follows the right-hand screw rule.')),
        (L("To'g'ri tok va aylanma tok maydoni", 'Поле прямого и кругового тока', 'Fields of a straight and a circular current'),
         L("Cheksiz to'g'ri tok maydoni: B = μ₀I/(2πr); induksiya chiziqlari tokni o'rab olgan aylanalar. Aylanma tok markazida: B = μ₀I/(2R). "
           "Aylanma tok — magnit dipol, uning magnit momenti pₘ = I·S. Ikki parallel tok bir xil yo'nalishda tortishadi — 1 amperning tarixiy ta'rifi shunga asoslangan edi.",
           'Поле бесконечного прямого тока: B = μ₀I/(2πr); линии индукции — окружности вокруг тока. В центре кругового тока: B = μ₀I/(2R). '
           'Круговой ток — магнитный диполь с моментом pₘ = I·S. Два параллельных тока одного направления притягиваются — на этом основывалось историческое определение ампера.',
           'An infinite straight current makes B = μ₀I/(2πr), with field lines circling the wire. At the centre of a circular current B = μ₀I/(2R). '
           'A current loop is a magnetic dipole of moment pₘ = I·S. Two parallel currents in the same direction attract, which was the historical definition of the ampere.')),
        (L("Sirkulyatsiya teoremasi. Solenoid va toroid", 'Теорема о циркуляции. Соленоид и тороид', 'The circulation theorem. Solenoid and toroid'),
         L("B ning yopiq kontur bo'yicha sirkulyatsiyasi kontur o'ragan toklar yig'indisiga proporsional: ∮B·dl = μ₀·ΣI — magnit maydon uyurmaviy (potensial emas). "
           "Uzun solenoid ichida maydon bir jinsli: B = μ₀·n·I, n = N/l — birlik uzunlikdagi o'ramlar soni; tashqarida deyarli nol. Toroid ichida B = μ₀NI/(2πr). Magnit oqimi Φ = B·S·cos α (Wb).",
           'Циркуляция B по замкнутому контуру пропорциональна сумме охватываемых токов: ∮B·dl = μ₀·ΣI — магнитное поле вихревое (не потенциальное). '
           'Внутри длинного соленоида поле однородно: B = μ₀·n·I, n = N/l — число витков на единицу длины; снаружи почти ноль. Внутри тороида B = μ₀NI/(2πr). Магнитный поток Φ = B·S·cos α (Вб).',
           'The circulation of B around a closed loop is proportional to the current it encloses: ∮B·dl = μ₀·ΣI, so the magnetic field is a vortex field, not a potential one. '
           'Inside a long solenoid the field is uniform, B = μ₀·n·I with n = N/l turns per unit length, and almost zero outside. Inside a toroid B = μ₀NI/(2πr). The magnetic flux is Φ = B·S·cos α (Wb).')),
        (L("Magnitlanish", 'Намагничивание', 'Magnetisation'),
         L("Amper gipotezasi: moddada molekulyar toklar (elektronlar orbitasi va spini) bor. Maydonda ular tartiblanib, modda magnitlanadi; magnitlanish J — birlik hajmdagi magnit moment. "
           "Moddadagi maydon B = μ·μ₀·H, μ = 1 + χ — magnit singdiruvchanlik, χ — magnit qabul qiluvchanlik. "
           "Diamagnetiklar (mis, suv, vismut): χ < 0, maydondan itariladi; paramagnetiklar (alyuminiy, kislorod): χ > 0 kichik, tortiladi.",
           'Гипотеза Ампера: в веществе есть молекулярные токи (орбиты и спины электронов). В поле они упорядочиваются, и вещество намагничивается; намагниченность J — магнитный момент единицы объёма. '
           'Поле в веществе B = μ·μ₀·H, μ = 1 + χ — магнитная проницаемость, χ — магнитная восприимчивость. '
           'Диамагнетики (медь, вода, висмут): χ < 0, выталкиваются из поля; парамагнетики (алюминий, кислород): χ > 0 мала, втягиваются.',
           'Ampère’s idea: matter holds molecular currents (the orbits and spins of electrons). In a field they line up and the material is magnetised; the magnetisation J is the magnetic moment per unit volume. '
           'The field in matter is B = μ·μ₀·H, with permeability μ = 1 + χ and susceptibility χ. '
           'Diamagnets (copper, water, bismuth) have χ < 0 and are pushed out of a field; paramagnets (aluminium, oxygen) have a small χ > 0 and are pulled in.')),
        (L("Ferromagnetiklar", 'Ферромагнетики', 'Ferromagnets'),
         L("Temir, nikel, kobalt va ularning qotishmalarida μ yuzlab–yuz minglab marta katta. Ular domenlardan — o'z-o'zidan magnitlangan sohalardan iborat; maydonda domenlar maydon bo'ylab buriladi. "
           "B(H) bog'lanish chiziqli emas va gisterezis halqasini beradi: maydon olinganda qoldiq magnitlanish qoladi (doimiy magnit, qattiq disk), uni yo'qotish uchun koersitiv kuch kerak. "
           "Kyuri haroratidan yuqorida (temir uchun 770 °C) ferromagnetik paramagnetikka aylanadi.",
           'У железа, никеля, кобальта и их сплавов μ в сотни–сотни тысяч раз больше. Они состоят из доменов — самопроизвольно намагниченных областей; в поле домены поворачиваются вдоль поля. '
           'Зависимость B(H) нелинейна и даёт петлю гистерезиса: после снятия поля остаётся остаточная намагниченность (постоянный магнит, жёсткий диск), для её снятия нужна коэрцитивная сила. '
           'Выше температуры Кюри (у железа 770 °C) ферромагнетик становится парамагнетиком.',
           'Iron, nickel, cobalt and their alloys have μ hundreds to hundreds of thousands of times larger. They consist of domains, regions magnetised by themselves, which turn along an applied field. '
           'B(H) is not linear and traces a hysteresis loop: when the field is removed some magnetisation remains (a permanent magnet, a hard disk), and a coercive field is needed to erase it. '
           'Above the Curie temperature (770 °C for iron) a ferromagnet becomes a paramagnet.')),
    ],
    PAGE('B = μ₀·n·I',
         [('B', L('solenoid ichidagi induksiya, T', 'индукция внутри соленоида, Тл', 'field inside the solenoid, T')), ('n', L("1 m dagi o'ramlar soni, 1/m", 'число витков на 1 м, 1/м', 'turns per metre, 1/m')),
          ('I', L('tok kuchi, A', 'сила тока, А', 'current, A')), ('μ₀', L('4π·10⁻⁷ H/m', '4π·10⁻⁷ Гн/м', '4π·10⁻⁷ H/m'))],
         L("Solenoid ichiga temir o'zak kiritildi. Maydon qanday o'zgaradi?", 'В соленоид вставили железный сердечник. Как изменится поле?', 'An iron core is pushed into the solenoid. How does the field change?'),
         [L("Ko'p marta kuchayadi", 'Многократно усилится', 'It grows many times'), L('Kamayadi', 'Уменьшится', 'It weakens'), L("O'zgarmaydi", 'Не изменится', 'It stays the same')], 0,
         L("B = μ·μ₀·n·I; temir uchun μ yuzlab–minglab.", 'B = μ·μ₀·n·I; у железа μ — сотни и тысячи.', 'B = μ·μ₀·n·I, and for iron μ is in the hundreds or thousands.')),
    LAB('solenoid', [
        ST(L("To'g'ri tok maydoni", 'Поле прямого тока', 'The field of a straight current'),
           L("Karton orqali tik simdan tok o'tmoqda. Atrofdagi kompas strelkalari tokni o'rab turgan aylanalar bo'ylab joylashadi; uzoqroqda maydon kuchsizroq.",
             'Через картон проходит вертикальный провод с током. Стрелки компасов вокруг выстраиваются по окружностям, охватывающим ток; дальше поле слабее.',
             'A vertical wire with a current passes through a card. The compass needles line up along circles around the current; farther out the field is weaker.'),
           f='B = μ₀·I / (2π·r)'),
        ST(L('Bio–Savar qonuni', 'Закон Био — Савара', 'The Biot–Savart law'),
           L("Aylanma tok. Sariq strelka — tok elementi dl, uzuq chiziq — undan nuqtagacha r. Binafsha strelka — shu element hosil qilgan dB, u dl va r ga perpendikulyar.",
             'Круговой ток. Жёлтая стрелка — элемент тока dl, пунктир — r от него до точки. Фиолетовая стрелка — созданное им поле dB, перпендикулярное dl и r.',
             'A circular current. The yellow arrow is a current element dl, the dashed line r from it to the point. The purple arrow is the dB it makes, perpendicular to both dl and r.'),
           f='dB = μ₀/4π · I·[dl × r] / r³'),
        ST(L('Solenoid', 'Соленоид', 'The solenoid'),
           L("G'altak (solenoid) ichida maydon bir jinsli va kuchli — parallel strelkalar; tashqarida chiziqlar tarqalib, maydon kuchsiz, xuddi to'g'ri magnitnikidek.",
             'Внутри катушки (соленоида) поле однородно и сильно — параллельные стрелки; снаружи линии расходятся, поле слабое, как у полосового магнита.',
             'Inside the coil (solenoid) the field is strong and uniform, shown by parallel arrows; outside the lines spread and the field is weak, like a bar magnet’s.'),
           f='B = μ₀·n·I'),
        ST(L("Temir o'zak", 'Железный сердечник', 'An iron core'),
           L("O'zak solenoid ichiga kiradi. Undagi domenlar (qizil strelkalar) avval tartibsiz, keyin maydon bo'ylab buriladi — maydon ko'p marta kuchayadi.",
             'Сердечник входит в соленоид. Его домены (красные стрелки) сначала хаотичны, затем поворачиваются вдоль поля — поле многократно усиливается.',
             'The core slides into the solenoid. Its domains (red arrows) point every which way at first, then turn along the field, and the field grows many times.'),
           f='B = μ·μ₀·n·I'),
        ST(L('Gisterezis', 'Гистерезис', 'Hysteresis'),
           L("Tok yo'nalishi navbatma-navbat o'zgaradi. Domenlar kechikib aylanadi, grafikda B(H) gisterezis halqasi chiziladi: H = 0 da ham qoldiq magnitlanish bor.",
             'Направление тока поочерёдно меняется. Домены переворачиваются с запаздыванием, на графике рисуется петля гистерезиса B(H): даже при H = 0 остаётся остаточная намагниченность.',
             'The current reverses again and again. The domains flip late and the graph traces the hysteresis loop B(H): even at H = 0 some magnetisation remains.'),
           f='B = μ·μ₀·H'),
    ]),
    [
        EX(L("To'g'ri simdan 10 A tok o'tmoqda. 5 cm masofadagi induksiyani toping.",
             'По прямому проводу идёт ток 10 А. Найдите индукцию на расстоянии 5 см.',
             'A straight wire carries 10 A. Find the field 5 cm away.'),
           ['B = μ₀·I / (2π·r) = 4π·10⁻⁷ · 10 / (2π · 0,05)', 'B = 4·10⁻⁵ [T]'],
           L("B = 40 μT (Yer maydoniga yaqin)", 'B = 40 мкТл (близко к полю Земли)', 'B = 40 μT (close to the Earth’s field)'), lambda: close(mu0 * 10 / (2 * pi * 0.05), 4e-5)),
        EX(L("Uzunligi 50 cm solenoidda 1000 o'ram, tok 2 A. Ichidagi induksiya qancha?",
             'Соленоид длиной 50 см имеет 1000 витков, ток 2 А. Какова индукция внутри?',
             'A solenoid 50 cm long has 1000 turns and carries 2 A. What is the field inside?'),
           ['n = 1000 / 0,5 = 2000 [1/m]', 'B = μ₀·n·I = 4π·10⁻⁷ · 2000 · 2 ≈ 5,0·10⁻³ [T]'],
           L('B ≈ 5,0 mT', 'B ≈ 5,0 мТл', 'B ≈ 5.0 mT'), lambda: close(mu0 * 2000 * 2, 5.03e-3, 1e-2)),
        EX(L("Radiusi 10 cm aylanma o'ramdan 5 A tok o'tmoqda. Markazdagi induksiyani toping.",
             'По круговому витку радиусом 10 см идёт ток 5 А. Найдите индукцию в центре.',
             'A circular loop of radius 10 cm carries 5 A. Find the field at its centre.'),
           ['B = μ₀·I / (2R) = 4π·10⁻⁷ · 5 / 0,2', 'B ≈ 3,1·10⁻⁵ [T]'],
           L('B ≈ 31 μT', 'B ≈ 31 мкТл', 'B ≈ 31 μT'), lambda: close(mu0 * 5 / 0.2, 3.14e-5, 1e-2)),
    ],
    [
        Q(L("To'g'ri tok maydonining induksiya chiziqlari:", 'Линии индукции поля прямого тока:', 'The field lines of a straight current are:'),
          [L("tokni o'ragan aylanalar", 'окружности вокруг тока', 'circles around the current'), L("tok bo'ylab to'g'ri chiziqlar", 'прямые вдоль тока', 'straight lines along the current'), L('radial chiziqlar', 'радиальные прямые', 'radial lines'), L('spirallar', 'спирали', 'spirals')], 0,
          L("Yo'nalishi — parma qoidasi bilan.", 'Направление — по правилу буравчика.', 'Their direction follows the right-hand screw rule.')),
        Q(L("Solenoid tashqarisida maydon:", 'Поле снаружи соленоида:', 'Outside a long solenoid the field is:'),
          [L('deyarli nol', 'почти ноль', 'almost zero'), L('ichidagidan kuchli', 'сильнее, чем внутри', 'stronger than inside'), L('bir xil', 'такое же', 'the same'), L('cheksiz', 'бесконечно', 'infinite')], 0,
          L("Uzun solenoidda maydon ichida to'plangan.", 'У длинного соленоида поле сосредоточено внутри.', 'A long solenoid keeps its field inside.')),
        Q(L("Diamagnetiklar uchun:", 'Для диамагнетиков:', 'For diamagnets:'),
          [L('χ < 0, maydondan itariladi', 'χ < 0, выталкиваются из поля', 'χ < 0 and they are pushed out of a field'), L('χ > 0, tortiladi', 'χ > 0, втягиваются', 'χ > 0 and they are pulled in'), L('μ ≫ 1', 'μ ≫ 1', 'μ ≫ 1'), L('gisterezis bor', 'есть гистерезис', 'they show hysteresis')], 0,
          L("Masalan, mis, suv, vismut.", 'Например, медь, вода, висмут.', 'For example copper, water, bismuth.')),
        Q(L("Kyuri haroratidan yuqorida ferromagnetik:", 'Выше температуры Кюри ферромагнетик:', 'Above its Curie temperature a ferromagnet:'),
          [L('paramagnetikka aylanadi', 'становится парамагнетиком', 'becomes a paramagnet'), L('kuchliroq magnitlanadi', 'сильнее намагничивается', 'magnetises more strongly'), L('eriydi', 'плавится', 'melts'), L('diamagnetikka aylanadi', 'становится диамагнетиком', 'becomes a diamagnet')], 0,
          L("Issiqlik harakati domenlarni buzadi.", 'Тепловое движение разрушает домены.', 'Thermal motion destroys the domains.')),
        Q(L("Magnit oqimi birligi:", 'Единица магнитного потока:', 'The unit of magnetic flux is:'),
          [L('veber', 'вебер', 'the weber'), L('tesla', 'тесла', 'the tesla'), L('genri', 'генри', 'the henry'), L('farad', 'фарад', 'the farad')], 0,
          L("1 Wb = 1 T·m².", '1 Вб = 1 Тл·м².', '1 Wb = 1 T·m².')),
    ]))

# ------------------------------------------------------------------------------------------------- M18
TOPICS.append(T(
    'induct', '🔄',
    L("Elektromagnit induksiya. O'zinduksiya. Magnit maydon energiyasi", 'Электромагнитная индукция. Самоиндукция. Энергия магнитного поля', 'Electromagnetic induction. Self-induction. Magnetic field energy'),
    L("Elektr stansiyalardagi generatorlar, transformatorlar, simsiz zaryadlovchi, induksion plita, metall detektor, bank kartasining kontaktsiz to'lovi — hammasi elektromagnit induksiyaga asoslangan: "
      "o'zgaruvchan magnit oqimi elektr toki hosil qiladi. M. Faradey 1831 yilda kashf etgan bu hodisa butun zamonaviy energetikaning asosi.",
      'Генераторы электростанций, трансформаторы, беспроводная зарядка, индукционная плита, металлоискатель, бесконтактная оплата картой — всё основано на электромагнитной индукции: '
      'изменяющийся магнитный поток порождает электрический ток. Открытое М. Фарадеем в 1831 году, это явление лежит в основе всей современной энергетики.',
      'Power-station generators, transformers, wireless chargers, induction hobs, metal detectors and contactless card payments all rest on electromagnetic induction: '
      'a changing magnetic flux drives an electric current. Discovered by M. Faraday in 1831, it is the basis of all modern power engineering.'),
    [
        (L("Faradey qonuni", 'Закон Фарадея', 'Faraday’s law'),
         L("Berk kontur orqali magnit oqimi o'zgarsa, unda induksiya EYuK hosil bo'ladi: ℰ = −dΦ/dt; N o'ramli g'altakda ℰ = −N·dΦ/dt. "
           "Oqim Φ = B·S·cos α uch yo'l bilan o'zgaradi: B o'zgarsa (magnit yaqinlashsa), yuza o'zgarsa yoki kontur aylansa. EYuK oqim qanchalik tez o'zgarsa, shunchalik katta.",
           'Если магнитный поток через замкнутый контур меняется, в нём возникает ЭДС индукции: ℰ = −dΦ/dt; в катушке из N витков ℰ = −N·dΦ/dt. '
           'Поток Φ = B·S·cos α меняется тремя способами: меняется B (магнит приближается), площадь или контур поворачивается. ЭДС тем больше, чем быстрее меняется поток.',
           'When the magnetic flux through a closed loop changes, an induced EMF appears in it: ℰ = −dΦ/dt; in a coil of N turns ℰ = −N·dΦ/dt. '
           'The flux Φ = B·S·cos α can change three ways: B changes (a magnet approaches), the area changes, or the loop turns. The faster the flux changes, the larger the EMF.')),
        (L("Lens qoidasi va uyurmaviy elektr maydon", 'Правило Ленца и вихревое электрическое поле', 'Lenz’s rule and the vortex electric field'),
         L("Induksion tok o'z magnit maydoni bilan o'zini keltirib chiqargan oqim o'zgarishiga qarshilik qiladi (E. Lens, 1834) — formuladagi minus ishorasi shu. Bu energiya saqlanishining natijasi. "
           "Maksvell talqini: o'zgaruvchan magnit maydon fazoda uyurmaviy elektr maydon hosil qiladi (∮E·dl = −dΦ/dt), o'tkazgich bo'lmasa ham. "
           "Massiv o'tkazgichlarda Fuko toklari paydo bo'ladi — induksion plita va elektromagnit tormoz shunday ishlaydi.",
           'Индукционный ток своим магнитным полем противодействует изменению потока, которое его вызвало (Э. Ленц, 1834) — отсюда знак минус. Это следствие сохранения энергии. '
           'Толкование Максвелла: переменное магнитное поле порождает в пространстве вихревое электрическое поле (∮E·dl = −dΦ/dt), даже без проводника. '
           'В массивных проводниках возникают токи Фуко — так работают индукционная плита и электромагнитный тормоз.',
           'The induced current’s own field opposes the change of flux that caused it (E. Lenz, 1834): that is the minus sign, and it follows from energy conservation. '
           'Maxwell’s reading: a changing magnetic field creates a vortex electric field in space (∮E·dl = −dΦ/dt), even with no wire present. '
           'In bulk conductors it drives eddy (Foucault) currents, which is how induction hobs and eddy-current brakes work.')),
        (L("Harakatdagi o'tkazgich. O'zgaruvchan tok", 'Движущийся проводник. Переменный ток', 'A moving conductor. Alternating current'),
         L("Maydonda v tezlikda harakatlanayotgan L uzunlikdagi sterjenda ℰ = B·L·v — sababi zaryadlarga ta'sir qiluvchi Lorens kuchi. "
           "Bir jinsli maydonda ω burchak tezlik bilan aylanayotgan ramkada ℰ = B·S·ω·sin ωt — sinusoidal o'zgaruvchan tok, generatorlar shunday ishlaydi. "
           "O'zbekiston tarmog'ida chastota 50 Hz, ta'sir etuvchi kuchlanish 220 V (amplituda ≈ 311 V).",
           'В стержне длиной L, движущемся в поле со скоростью v, ℰ = B·L·v — причина в силе Лоренца, действующей на заряды. '
           'В рамке, вращающейся в однородном поле с угловой скоростью ω, ℰ = B·S·ω·sin ωt — синусоидальный переменный ток; так работают генераторы. '
           'В сети Узбекистана частота 50 Гц, действующее напряжение 220 В (амплитуда ≈ 311 В).',
           'A rod of length L moving at speed v through a field has ℰ = B·L·v, caused by the Lorentz force on its charges. '
           'A loop turning at angular speed ω in a uniform field gives ℰ = B·S·ω·sin ωt, a sinusoidal alternating current; generators work this way. '
           'Uzbekistan’s mains run at 50 Hz with 220 V rms (an amplitude of ≈ 311 V).')),
        (L("O'zinduksiya va o'zaro induksiya", 'Самоиндукция и взаимоиндукция', 'Self- and mutual induction'),
         L("G'altakdagi tok o'zgarsa, uning o'z oqimi o'zgaradi va o'zinduksiya EYuK hosil bo'ladi: ℰₛ = −L·dI/dt. L — induktivlik (H); solenoid uchun L = μμ₀n²V. "
           "Shuning uchun g'altakli zanjirda tok birdan emas, asta ortadi: I = (ℰ/R)(1 − exp(−t/τ)), τ = L/R; uzilganda uchqun chiqadi. "
           "Bir g'altakdagi tok o'zgarishi ikkinchisida EYuK hosil qiladi — o'zaro induksiya; transformatorlar shunga asoslangan: U₂/U₁ = N₂/N₁.",
           'Если ток в катушке меняется, меняется её собственный поток и возникает ЭДС самоиндукции: ℰₛ = −L·dI/dt. L — индуктивность (Гн); для соленоида L = μμ₀n²V. '
           'Поэтому в цепи с катушкой ток нарастает не сразу, а постепенно: I = (ℰ/R)(1 − exp(−t/τ)), τ = L/R; при размыкании проскакивает искра. '
           'Изменение тока в одной катушке создаёт ЭДС в другой — взаимоиндукция; на ней основаны трансформаторы: U₂/U₁ = N₂/N₁.',
           'When the current in a coil changes, so does its own flux, and a self-induced EMF appears: ℰₛ = −L·dI/dt, where L is the inductance (H); for a solenoid L = μμ₀n²V. '
           'So in a circuit with a coil the current rises gradually, I = (ℰ/R)(1 − exp(−t/τ)) with τ = L/R, and opening the switch makes a spark. '
           'A changing current in one coil induces an EMF in another, mutual induction, which is how transformers work: U₂/U₁ = N₂/N₁.')),
        (L("Magnit maydon energiyasi", 'Энергия магнитного поля', 'Magnetic field energy'),
         L("Tokli g'altak maydonida energiya bor: W = L·I²/2. Energiya zichligi w = B²/(2μμ₀) (J/m³). "
           "Masalan, MRT magnitida (3 T) har kub metrda ~3,6 MJ energiya to'plangan. Zanjirni uzganda bu energiya uchqun yoki issiqlikka aylanadi — shuning uchun induktiv yuklarga himoya diodlari qo'yiladi.",
           'В поле катушки с током запасена энергия W = L·I²/2. Плотность энергии w = B²/(2μμ₀) (Дж/м³). '
           'Например, в магните МРТ (3 Тл) в каждом кубометре ~3,6 МДж. При размыкании цепи эта энергия превращается в искру или теплоту — поэтому к индуктивным нагрузкам ставят защитные диоды.',
           'A coil carrying a current stores W = L·I²/2 in its field, with energy density w = B²/(2μμ₀) (J/m³). '
           'An MRI magnet at 3 T holds ~3.6 MJ in every cubic metre. When the circuit opens this energy becomes a spark or heat, which is why inductive loads get protection diodes.')),
    ],
    PAGE('ℰ = −dΦ / dt',
         [('ℰ', L('induksiya EYuK, V', 'ЭДС индукции, В', 'induced EMF, V')), ('Φ', L('magnit oqimi, Wb', 'магнитный поток, Вб', 'magnetic flux, Wb')),
          ('L', L('induktivlik, H', 'индуктивность, Гн', 'inductance, H')), ('t', L('vaqt, s', 'время, с', 'time, s'))],
         L("Magnit g'altakka 2 marta tezroq kiritildi. Galvanometr ko'rsatishi qanday o'zgaradi?", 'Магнит вдвинули в катушку вдвое быстрее. Как изменится показание гальванометра?', 'The magnet is pushed into the coil twice as fast. How does the galvanometer reading change?'),
         [L('2 marta ortadi', 'Вырастет вдвое', 'It doubles'), L("O'zgarmaydi", 'Не изменится', 'It stays the same'), L('2 marta kamayadi', 'Уменьшится вдвое', 'It halves')], 0,
         L("O'sha ΔΦ ikki marta qisqa vaqtda: ℰ = ΔΦ/Δt ikki marta katta.", 'То же ΔΦ за вдвое меньшее время: ℰ = ΔΦ/Δt вдвое больше.', 'The same ΔΦ in half the time: ℰ = ΔΦ/Δt is twice as large.')),
    LAB('induction', [
        ST(L('Magnitni kiritish', 'Вдвигаем магнит', 'Pushing the magnet in'),
           L("Magnit g'altakka kiritilmoqda: uning ichidan o'tuvchi oqim ortadi, galvanometr strelkasi og'adi — g'altakda tok paydo bo'ldi. Magnit to'xtasa, tok yo'qoladi.",
             'Магнит вдвигают в катушку: поток через неё растёт, стрелка гальванометра отклоняется — в катушке возник ток. Магнит остановился — ток пропал.',
             'The magnet moves into the coil: the flux through it grows and the galvanometer needle swings, so a current has appeared. When the magnet stops the current is gone.'),
           f='ℰ = −dΦ/dt'),
        ST(L('Lens qoidasi', 'Правило Ленца', 'Lenz’s rule'),
           L("Magnit chiqarilmoqda: strelka teskari tomonga og'adi. Yashil strelka — induksion tok hosil qilgan maydon: u har gal magnit harakatiga qarshilik qiladi.",
             'Магнит выдвигают: стрелка отклоняется в другую сторону. Зелёная стрелка — поле индукционного тока: оно всякий раз противодействует движению магнита.',
             'The magnet is pulled out and the needle swings the other way. The green arrow is the induced current’s field, which always opposes the magnet’s motion.'),
           f='ℰ = −dΦ/dt'),
        ST(L('Oqim va EYuK grafigi', 'График потока и ЭДС', 'Flux and EMF graphs'),
           L("Magnit tebranma harakat qiladi. Binafsha egri — oqim Φ(t), qizil — EYuK ℰ(t): EYuK oqim eng tez o'zgarganda eng katta, oqim cho'qqisida nolga teng.",
             'Магнит движется туда-сюда. Фиолетовая кривая — поток Φ(t), красная — ЭДС ℰ(t): ЭДС наибольшая, когда поток меняется быстрее всего, и равна нулю на вершине потока.',
             'The magnet moves to and fro. The purple curve is the flux Φ(t), the red one the EMF ℰ(t): the EMF peaks where the flux changes fastest and is zero at the flux’s peak.'),
           f='Φ = B·S·cos α'),
        ST(L('Harakatdagi sterjen', 'Движущийся стержень', 'A moving rod'),
           L("Mis sterjen maydonda (binafsha strelkalar yuqoriga) relslar bo'ylab sirpanadi. Kontur yuzasi va oqim ortadi, induksiya EYuK lampani yoqadi.",
             'Медный стержень скользит по рельсам в поле (фиолетовые стрелки вверх). Площадь контура и поток растут, ЭДС индукции зажигает лампу.',
             'A copper rod slides along the rails through the field (purple arrows upwards). The loop’s area and flux grow, and the induced EMF lights the lamp.'),
           f='ℰ = B·L·v'),
        ST(L('Generator', 'Генератор', 'A generator'),
           L("Ramka qutblar orasida aylanadi. Oqim kosinus, EYuK sinus bo'yicha o'zgaradi — o'zgaruvchan tok hosil bo'ladi.",
             'Рамка вращается между полюсами. Поток меняется по косинусу, ЭДС — по синусу: получается переменный ток.',
             'The loop turns between the poles. The flux varies as a cosine and the EMF as a sine: an alternating current.'),
           f='ℰ = B·S·ω·sin ωt'),
        ST(L("O'zinduksiya", 'Самоиндукция', 'Self-induction'),
           L("Kalit ulandi, lekin lampa birdan emas, asta yonadi: g'altakdagi o'zinduksiya EYuK tok o'sishiga qarshilik qiladi. Grafikda I(t) eksponent bo'yicha ortadi.",
             'Ключ замкнут, но лампа загорается не сразу, а постепенно: ЭДС самоиндукции катушки противодействует росту тока. На графике I(t) растёт по экспоненте.',
             'The switch closes but the lamp lights gradually, not at once: the coil’s self-induced EMF opposes the rise of the current. On the graph I(t) climbs exponentially.'),
           f='ℰₛ = −L·dI/dt'),
    ]),
    [
        EX(L("200 o'ramli g'altakdagi oqim 0,1 s da 0 dan 5 mWb gacha bir tekis ortdi. EYuK ni toping.",
             'Поток через катушку из 200 витков равномерно вырос от 0 до 5 мВб за 0,1 с. Найдите ЭДС.',
             'The flux through a 200-turn coil grows steadily from 0 to 5 mWb in 0.1 s. Find the EMF.'),
           ['|ℰ| = N·ΔΦ / Δt = 200 · 0,005 / 0,1', '|ℰ| = 10 [V]'],
           L('|ℰ| = 10 V', '|ℰ| = 10 В', '|ℰ| = 10 V'), lambda: close(200 * 0.005 / 0.1, 10)),
        EX(L("Uzunligi 0,5 m sterjen B = 0,2 T maydonda 4 m/s tezlikda harakatlanmoqda (v ⊥ B). EYuK qancha?",
             'Стержень длиной 0,5 м движется со скоростью 4 м/с в поле B = 0,2 Тл (v ⊥ B). Какова ЭДС?',
             'A 0.5 m rod moves at 4 m/s through a 0.2 T field (v ⊥ B). What is the EMF?'),
           ['ℰ = B·L·v = 0,2 · 0,5 · 4', 'ℰ = 0,4 [V]'],
           L('ℰ = 0,4 V', 'ℰ = 0,4 В', 'ℰ = 0.4 V'), lambda: close(0.2 * 0.5 * 4, 0.4)),
        EX(L("Induktivligi 0,5 H g'altakdan 4 A tok o'tmoqda. Maydon energiyasi qancha? Tok 0,01 s da nolgacha tushsa, o'rtacha o'zinduksiya EYuK qancha?",
             'Через катушку индуктивностью 0,5 Гн идёт ток 4 А. Какова энергия поля? Какова средняя ЭДС самоиндукции, если ток упадёт до нуля за 0,01 с?',
             'A 0.5 H coil carries 4 A. What is its field energy, and what average self-induced EMF appears if the current falls to zero in 0.01 s?'),
           ['W = L·I² / 2 = 0,5 · 16 / 2 = 4 [J]', '|ℰₛ| = L·ΔI / Δt = 0,5 · 4 / 0,01 = 200 [V]'],
           L("W = 4 J, |ℰₛ| = 200 V (shuning uchun uzilishda uchqun chiqadi)", 'W = 4 Дж, |ℰₛ| = 200 В (поэтому при размыкании проскакивает искра)', 'W = 4 J, |ℰₛ| = 200 V (hence the spark when the switch opens)'), lambda: close(0.5 * 16 / 2, 4) and close(0.5 * 4 / 0.01, 200)),
        EX(L("Transformator birlamchi chulg'amida 2200 o'ram, ikkilamchida 120. Birlamchiga 220 V berilsa, ikkilamchidagi kuchlanish qancha?",
             'В первичной обмотке трансформатора 2200 витков, во вторичной 120. Каково напряжение на вторичной, если на первичную подано 220 В?',
             'A transformer has 2200 primary and 120 secondary turns. With 220 V on the primary, what is the secondary voltage?'),
           ['U₂ = U₁ · N₂ / N₁ = 220 · 120 / 2200', 'U₂ = 12 [V]'],
           L('U₂ = 12 V', 'U₂ = 12 В', 'U₂ = 12 V'), lambda: close(220 * 120 / 2200, 12)),
    ],
    [
        Q(L("Elektromagnit induksiyani kim kashf etgan?", 'Кто открыл электромагнитную индукцию?', 'Who discovered electromagnetic induction?'),
          [L('Faradey, 1831', 'Фарадей, 1831', 'Faraday, 1831'), L('Ersted, 1820', 'Эрстед, 1820', 'Ørsted, 1820'), L('Maksvell, 1865', 'Максвелл, 1865', 'Maxwell, 1865'), L('Om, 1827', 'Ом, 1827', 'Ohm, 1827')], 0,
          L("M. Faradey, 1831 yil 29 avgust.", 'М. Фарадей, 29 августа 1831 года.', 'M. Faraday, 29 August 1831.')),
        Q(L("Lens qoidasi qaysi qonunning natijasi?", 'Следствием какого закона является правило Ленца?', 'Lenz’s rule follows from:'),
          [L('Energiyaning saqlanishi', 'Сохранения энергии', 'Conservation of energy'), L('Zaryadning saqlanishi', 'Сохранения заряда', 'Conservation of charge'), L('Kulon qonuni', 'Закона Кулона', 'Coulomb’s law'), L('Om qonuni', 'Закона Ома', 'Ohm’s law')], 0,
          L("Aks holda energiya yo'qdan paydo bo'lardi.", 'Иначе энергия бралась бы из ничего.', 'Otherwise energy would come from nothing.')),
        Q(L("Induktivlik birligi:", 'Единица индуктивности:', 'The unit of inductance is:'),
          [L('genri', 'генри', 'the henry'), L('veber', 'вебер', 'the weber'), L('tesla', 'тесла', 'the tesla'), L('farad', 'фарад', 'the farad')], 0,
          L("1 H = 1 Wb/A = 1 V·s/A.", '1 Гн = 1 Вб/А = 1 В·с/А.', '1 H = 1 Wb/A = 1 V·s/A.')),
        Q(L("Magnit g'altak ichida tinch turibdi. G'altakda tok:", 'Магнит неподвижен внутри катушки. Ток в катушке:', 'A magnet sits still inside a coil. The current in the coil is:'),
          [L("yo'q", 'отсутствует', 'zero'), L('eng katta', 'наибольший', 'the largest'), L("o'zgarmas", 'постоянный', 'steady'), L("o'zgaruvchan", 'переменный', 'alternating')], 0,
          L("Oqim o'zgarmaydi ⇒ ℰ = 0.", 'Поток не меняется ⇒ ℰ = 0.', 'The flux does not change, so ℰ = 0.')),
        Q(L("Transformator nimaga asoslangan?", 'На чём основан трансформатор?', 'A transformer works by:'),
          [L("O'zaro induksiya", 'Взаимоиндукции', 'Mutual induction'), L('Xoll effekti', 'Эффекте Холла', 'The Hall effect'), L('Joul–Lens qonuni', 'Законе Джоуля — Ленца', 'The Joule–Lenz law'), L('Termoelektron emissiya', 'Термоэлектронной эмиссии', 'Thermionic emission')], 0,
          L("Birlamchi chulg'am toki o'zgarishi ikkilamchida EYuK hosil qiladi.", 'Изменение тока первичной обмотки создаёт ЭДС во вторичной.', 'The changing primary current induces an EMF in the secondary.')),
    ]))
