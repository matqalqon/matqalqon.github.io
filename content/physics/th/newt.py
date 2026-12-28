# M4 Nyuton qonunlari, impulsning saqlanishi: the department's presentations "2-mavzu Nyuton qonunlari", "4-mavzu Energiyaning
# saqlanish qonuni" (momentum, centre of mass, reactive motion) and "6-mavzu Deformatsiya xodisasi" (elastic force, collisions).
from content.physics.base import L, IMG
from content.physics.th import OLD
from content.physics.th.kin import cap

TH = [
  (L("Dars rejasi (80 daqiqa)", "План занятия (80 минут)", "Class plan (80 minutes)"),
   L("Mavzu: Nyuton qonunlari, mexanikadagi kuchlar, impulsning saqlanish qonuni.\n"
     "• Kirish (10 daqiqa): kinematikadan dinamikaga — harakatning sababi nima?\n"
     "• 1-savol (20 daqiqa): Nyutonning uchta qonuni, massa, inersiya, kuch birligi.\n"
     "• 2-savol (15 daqiqa): mexanikadagi kuchlar: ishqalanish (tinch, sirpanish, dumalash), elastiklik kuchi va Guk qonuni.\n"
     "• 3-savol (20 daqiqa): impuls, massa markazi, impulsning saqlanish qonuni, reaktiv harakat, to'qnashuvlar.\n"
     "• Animatsiya, misollar va test (15 daqiqa).",
     "Тема: законы Ньютона, силы в механике, закон сохранения импульса.\n"
     "• Введение (10 минут): от кинематики к динамике — что является причиной движения?\n"
     "• Вопрос 1 (20 минут): три закона Ньютона, масса, инертность, единица силы.\n"
     "• Вопрос 2 (15 минут): силы в механике: трение (покоя, скольжения, качения), сила упругости и закон Гука.\n"
     "• Вопрос 3 (20 минут): импульс, центр масс, закон сохранения импульса, реактивное движение, удары.\n"
     "• Анимация, примеры и тест (15 минут).",
     "Topic: Newton's laws, the forces of mechanics, conservation of momentum.\n"
     "• Introduction (10 minutes): from kinematics to dynamics, what causes motion?\n"
     "• Question 1 (20 minutes): Newton's three laws, mass, inertia, the unit of force.\n"
     "• Question 2 (15 minutes): forces in mechanics: friction (static, sliding, rolling), the elastic force and Hooke's law.\n"
     "• Question 3 (20 minutes): momentum, centre of mass, conservation of momentum, reactive motion, collisions.\n"
     "• Animation, worked examples and test (15 minutes).")),
  OLD(0),
  (L("Massa, inersiya va zichlik", "Масса, инертность и плотность", "Mass, inertia and density"),
   L("Taqdimotdagi ta'riflar: jismning o'z tinch holatini yoki to'g'ri chiziqli tekis harakatini saqlash xususiyati inersiya (inertlik) "
     "deyiladi; massa — jism inertligining o'lchovi, SI birligi kilogramm.\n"
     "Hajm birligidagi massa zichlik deyiladi: ρ = m / V, birligi kg/m³. Masalan, suvning zichligi ≈ 1000 kg/m³, temirniki ≈ 7800 kg/m³, "
     "alyuminiyniki ≈ 2700 kg/m³.\n"
     "Massasi katta jismning tezligini o'zgartirish qiyin: bir xil kuch 1000 kg li avtomobilga 1 kg li to'pga qaraganda 1000 marta kichik "
     "tezlanish beradi. Jism tinch turgan yoki tekis harakatlanayotgan sanoq tizimi inersial sanoq tizimi deyiladi.",
     "Определения из презентации: свойство тела сохранять состояние покоя или равномерного прямолинейного движения называется инерцией "
     "(инертностью); масса — мера инертности тела, единица СИ — килограмм.\n"
     "Масса единицы объёма называется плотностью: ρ = m / V, единица кг/м³. Например, плотность воды ≈ 1000 кг/м³, железа ≈ 7800 кг/м³, "
     "алюминия ≈ 2700 кг/м³.\n"
     "Скорость массивного тела изменить трудно: одна и та же сила сообщает автомобилю массой 1000 кг в 1000 раз меньшее ускорение, чем мячу "
     "массой 1 кг. Система отсчёта, в которой свободное тело покоится или движется равномерно, называется инерциальной.",
     "The presentation's definitions: the property of a body to keep its state of rest or uniform straight-line motion is inertia; mass "
     "is the measure of a body's inertia, its SI unit is the kilogram.\n"
     "Mass per unit volume is density: ρ = m / V, in kg/m³. For example water ≈ 1000 kg/m³, iron ≈ 7800 kg/m³, aluminium ≈ 2700 kg/m³.\n"
     "A massive body's velocity is hard to change: the same force gives a 1000 kg car an acceleration 1000 times smaller than a 1 kg ball. "
     "A frame in which a free body stays at rest or moves uniformly is an inertial frame.")),
  OLD(1),
  (L("Ikkinchi qonunning umumiy ko'rinishi", "Общий вид второго закона", "The general form of the second law"),
   L("Taqdimotdagi umumiy ifoda: moddiy nuqta harakat miqdorining (impulsining) vaqt bo'yicha o'zgarishi unga ta'sir etuvchi kuchga teng:\n"
     "F = ma = m·dv/dt = d(mv)/dt = dp/dt, bu yerda p = mv — impuls.\n"
     "Jismga bir vaqtda bir nechta kuch ta'sir etsa, ularning vektor yig'indisi olinadi: ΣFᵢ = ma. Koordinata o'qlari bo'yicha:\n"
     "• Fₓ = maₓ = m·d²x/dt² (har bir o'q uchun alohida tenglama).\n"
     "Bu ko'rinish massasi o'zgaradigan jismlar (raketa) uchun ham yaraydi. Kuch birligi: 1 N = 1 kg·m/s², ya'ni 1 kg massali jismga "
     "1 m/s² tezlanish beradigan kuch.",
     "Общая форма из презентации: изменение количества движения (импульса) материальной точки за единицу времени равно действующей силе:\n"
     "F = ma = m·dv/dt = d(mv)/dt = dp/dt, где p = mv — импульс.\n"
     "Если на тело действуют несколько сил, берут их векторную сумму: ΣFᵢ = ma. В проекциях на оси:\n"
     "• Fₓ = maₓ = m·d²x/dt² и так же для каждой оси.\n"
     "Эта форма годится и для тел переменной массы (ракета). Единица силы: 1 Н = 1 кг·м/с², сила, сообщающая телу массой 1 кг ускорение 1 м/с².",
     "The general form in the presentation: the rate of change of a material point's quantity of motion (momentum) equals the force on it:\n"
     "F = ma = m·dv/dt = d(mv)/dt = dp/dt, where p = mv is the momentum.\n"
     "If several forces act at once, take their vector sum: ΣFᵢ = ma. Along the axes:\n"
     "• Fₓ = maₓ = m·d²x/dt², and the same for every axis.\n"
     "This form also works for bodies whose mass changes (a rocket). The unit of force: 1 N = 1 kg·m/s², the force that gives 1 kg an "
     "acceleration of 1 m/s².")),
  OLD(2),
  (L("Ishqalanish kuchlari", "Силы трения", "Friction forces"),
   L("Ishqalanish — jismlar yoki jism qismlari bir-biriga nisbatan harakatlanganda ular orasida vujudga keladigan, harakatga qarshi "
     "yo'nalgan kuch. Quruq (tashqi) ishqalanish qattiq jismlarning tegib turgan sirtlari orasida, ichki ishqalanish suyuqlik va gaz "
     "qatlamlari orasida bo'ladi. Taqdimotdagi turlari:\n"
     "• tinchlikdagi ishqalanish: jism hali qo'zg'almaganda tashqi kuchni muvozanatlaydi, eng katta qiymati F = k₀N;\n"
     "• sirpanish ishqalanishi: F = kN, bunda k < k₀ va 0 < k < 1 (shuning uchun jismni joyidan siljitish uni sudrashdan qiyinroq);\n"
     "• dumalash ishqalanishi: F = μN / R, μ — dumalash koeffitsiyenti (uzunlik birligida), R — dumalayotgan jism radiusi.\n"
     "N — sirtlarni bir-biriga bosib turgan normal bosim kuchi. Dumalash ishqalanishi sirpanishnikidan ancha kichik, g'ildirak va "
     "podshipnik shu uchun ixtiro qilingan.",
     "Трение — сила, возникающая при относительном движении соприкасающихся тел или их частей и направленная против движения. Сухое "
     "(внешнее) трение — между поверхностями твёрдых тел, внутреннее — между слоями жидкости или газа. Виды по презентации:\n"
     "• трение покоя: пока тело не сдвинулось, уравновешивает внешнюю силу, наибольшее значение F = k₀N;\n"
     "• трение скольжения: F = kN, где k < k₀ и 0 < k < 1 (поэтому сдвинуть тело труднее, чем тащить);\n"
     "• трение качения: F = μN / R, μ — коэффициент трения качения (размерность длины), R — радиус катящегося тела.\n"
     "N — сила нормального давления, прижимающая поверхности. Трение качения гораздо меньше трения скольжения, поэтому и были изобретены "
     "колесо и подшипник.",
     "Friction is the force that arises when touching bodies, or parts of a body, move relative to each other, and it opposes the motion. "
     "Dry (external) friction acts between solid surfaces, internal friction between layers of a liquid or gas. The kinds in the presentation:\n"
     "• static friction: while the body has not moved it balances the applied force, up to F = k₀N;\n"
     "• sliding friction: F = kN with k < k₀ and 0 < k < 1 (so it is harder to start a body moving than to drag it);\n"
     "• rolling friction: F = μN / R, μ the rolling coefficient (a length), R the radius of the rolling body.\n"
     "N is the normal force pressing the surfaces together. Rolling friction is far smaller than sliding friction, which is why the wheel "
     "and the bearing were invented.")),
  (L("Elastiklik kuchi va Guk qonuni", "Сила упругости и закон Гука", "The elastic force and Hooke's law"),
   L("Kuch ta'sirida jism hajmi yoki shaklining o'zgarishi deformatsiya deyiladi. Kuch olib tashlangach jism avvalgi shakliga qaytsa — "
     "elastik, qaytmasa — noelastik (plastik) deformatsiya.\n"
     "Elastik deformatsiyada zarralarning ko'chishiga qarshi yo'nalgan elastiklik kuchi paydo bo'ladi. Guk qonuni (R. Guk, 1678): "
     "F = −kΔl, Δl = l − l₀ — absolyut uzayish, k — bikrlik (birligi N/m).\n"
     "Sterjen uchun: nisbiy uzayish ε = Δl/l, kuchlanish σ = F/S (S — ko'ndalang kesim yuzasi), Guk qonuni σ = Eε, E — Yung moduli "
     "(po'lat uchun ≈ 2·10¹¹ Pa). Bundan F = (ES/l)·Δl, ya'ni k = ES/l.\n"
     "Deformatsiya turlari: cho'zilish va siqilish, siljish (γ = στ/G, G — siljish moduli), buralish (φ = kM), egilish.",
     "Изменение объёма или формы тела под действием силы называется деформацией. Если после снятия силы тело возвращает форму — деформация "
     "упругая, если нет — неупругая (пластическая).\n"
     "При упругой деформации возникает сила упругости, направленная против смещения частиц. Закон Гука (Р. Гук, 1678): F = −kΔl, "
     "Δl = l − l₀ — абсолютное удлинение, k — жёсткость (Н/м).\n"
     "Для стержня: относительное удлинение ε = Δl/l, напряжение σ = F/S (S — площадь сечения), закон Гука σ = Eε, E — модуль Юнга "
     "(для стали ≈ 2·10¹¹ Па). Отсюда F = (ES/l)·Δl, то есть k = ES/l.\n"
     "Виды деформации: растяжение и сжатие, сдвиг (γ = στ/G, G — модуль сдвига), кручение (φ = kM), изгиб.",
     "A change of a body's volume or shape under a force is a deformation. If the body takes back its shape when the force is removed the "
     "deformation is elastic; if not, it is inelastic (plastic).\n"
     "An elastic deformation produces an elastic force opposing the displacement of the particles. Hooke's law (R. Hooke, 1678): F = −kΔl, "
     "Δl = l − l₀ the extension, k the stiffness (N/m).\n"
     "For a rod: strain ε = Δl/l, stress σ = F/S (S the cross-section), Hooke's law σ = Eε with E Young's modulus (≈ 2·10¹¹ Pa for steel). "
     "So F = (ES/l)·Δl, that is k = ES/l.\n"
     "Kinds of deformation: tension and compression, shear (γ = στ/G, G the shear modulus), torsion (φ = kM), bending."),
   IMG('def_cho', cap("cho'zilish deformatsiyasi: nisbiy uzayish kuchga proporsional", "деформация растяжения: относительное удлинение пропорционально силе", "tension: the strain is proportional to the force"))),
  (L("Siljish va buralish deformatsiyasi", "Деформации сдвига и кручения", "Shear and torsion"),
   L("Siljish: kuch sirtga urinma ravishda qo'yiladi, jism qatlamlari bir-biriga nisbatan suriladi. Nisbiy siljish γ = a/b = tgθ urinma "
     "kuchlanishga proporsional: γ = στ / G, στ = Fτ / S, G — siljish moduli (materialga bog'liq).\n"
     "Buralish: sterjenning bir uchi mahkamlanib, ikkinchisiga aylantiruvchi moment M qo'yiladi. Buralish burchagi φ = kM, bunda "
     "k = 2l / (πr⁴G); l — sterjen uzunligi, r — radiusi. Burchak r⁴ ga teskari: radiusni ikki marta oshirish buralishni 16 marta kamaytiradi, "
     "shuning uchun vallar yo'g'on qilinadi.\n"
     "Buralish torozisi bilan G. Kavendish 1798-yilda gravitatsiya doimiysini o'lchagan.",
     "Сдвиг: сила приложена по касательной к поверхности, слои тела смещаются друг относительно друга. Относительный сдвиг γ = a/b = tgθ "
     "пропорционален касательному напряжению: γ = στ / G, στ = Fτ / S, G — модуль сдвига (зависит от материала).\n"
     "Кручение: один конец стержня закреплён, к другому приложен вращающий момент M. Угол закручивания φ = kM, где k = 2l / (πr⁴G); l — длина "
     "стержня, r — радиус. Угол обратно пропорционален r⁴: вдвое больший радиус уменьшает закручивание в 16 раз, поэтому валы делают толстыми.\n"
     "С помощью крутильных весов Г. Кавендиш в 1798 году измерил гравитационную постоянную.",
     "Shear: the force acts along the surface and the layers of the body slide over each other. The shear strain γ = a/b = tanθ is "
     "proportional to the shear stress: γ = στ / G, στ = Fτ / S, G the shear modulus (a property of the material).\n"
     "Torsion: one end of a rod is fixed and a torque M acts on the other. The angle of twist is φ = kM with k = 2l / (πr⁴G); l is the rod's "
     "length, r its radius. The angle goes as 1/r⁴: doubling the radius cuts the twist sixteenfold, which is why shafts are made thick.\n"
     "With a torsion balance H. Cavendish measured the gravitational constant in 1798."),
   IMG('def_silj', cap("siljish deformatsiyasi: urinma kuch Fτ va siljish burchagi θ", "деформация сдвига: касательная сила Fτ и угол сдвига θ", "shear: the tangential force Fτ and the shear angle θ"))),
  OLD(3, IMG('newt_mm', cap("massa markazi: radius-vektori, tizim massasi va impulsi", "центр масс: радиус-вектор, масса и импульс системы", "the centre of mass: its radius vector, the system's mass and momentum"))),
  (L("Massa markazi va uning harakati", "Центр масс и его движение", "The centre of mass and its motion"),
   L("Taqdimotdagi ta'rif: moddiy nuqtalar tizimining massa markazi (inersiya markazi) — tizimdagi barcha massalar mujassamlashgandek "
     "bo'lgan nuqta. Uning radius-vektori r꜀ = Σmᵢrᵢ / m, m = Σmᵢ.\n"
     "Tizimning impulsi p = Σmᵢvᵢ = m·v꜀, ya'ni butun tizim massa markazida joylashgan bitta nuqtadek harakatlanadi.\n"
     "Massa markazining harakat qonuni: m·dv꜀/dt = ΣFᵢ — uni faqat tashqi kuchlar o'zgartiradi; ichki kuchlar (tizim qismlari orasidagi) "
     "massa markazini qo'zg'ata olmaydi. Masalan, havoda portlagan snaryad bo'laklarining massa markazi portlashdan keyin ham o'sha "
     "parabola bo'ylab harakatini davom ettiradi.\n"
     "Yopiq tizimda (tashqi kuchlar yig'indisi nol) impuls vaqt o'tishi bilan o'zgarmaydi: p = Σmᵢvᵢ = const.",
     "Определение из презентации: центр масс (центр инерции) системы материальных точек — точка, в которой как бы сосредоточена вся масса "
     "системы. Её радиус-вектор r꜀ = Σmᵢrᵢ / m, m = Σmᵢ.\n"
     "Импульс системы p = Σmᵢvᵢ = m·v꜀: вся система движется как одна точка в центре масс.\n"
     "Закон движения центра масс: m·dv꜀/dt = ΣFᵢ — его меняют только внешние силы; внутренние силы (между частями системы) сдвинуть центр "
     "масс не могут. Например, центр масс осколков разорвавшегося в воздухе снаряда продолжает лететь по той же параболе.\n"
     "В замкнутой системе (сумма внешних сил равна нулю) импульс со временем не меняется: p = Σmᵢvᵢ = const.",
     "The presentation's definition: the centre of mass (centre of inertia) of a system of material points is the point where the whole "
     "mass seems to be concentrated. Its radius vector is r꜀ = Σmᵢrᵢ / m, m = Σmᵢ.\n"
     "The system's momentum is p = Σmᵢvᵢ = m·v꜀: the whole system moves like one point at its centre of mass.\n"
     "The law of motion of the centre of mass: m·dv꜀/dt = ΣFᵢ. Only external forces change it; internal forces (between parts of the system) "
     "cannot move it. The fragments of a shell that bursts in the air keep their centre of mass flying along the same parabola.\n"
     "In a closed system (external forces add up to zero) the momentum does not change with time: p = Σmᵢvᵢ = const.")),
  (L("Reaktiv harakat. Siolkovskiy formulasi", "Реактивное движение. Формула Циолковского", "Reactive motion. The Tsiolkovsky equation"),
   L("Reaktiv harakat impulsning saqlanish qonuniga asoslangan: raketa yonilg'ini yoqib, yuqori harorat va bosimdagi gazni katta tezlik "
     "bilan soplodan otib chiqaradi va o'zi teskari tomonga impuls oladi. Tinch turgan raketa uchun 0 = M·V + m·u, bundan "
     "V = −m·u / M (M, V — raketa massasi va tezligi, m, u — chiqqan gaz massasi va tezligi).\n"
     "Massasi o'zgaradigan jism uchun I. V. Meshcherskiy tenglamasi (1897): m·dv/dt = F + Fᵣ, reaktiv kuch Fᵣ = −u·dm/dt, u — gazning "
     "raketaga nisbatan chiqish tezligi.\n"
     "Tashqi kuchlar bo'lmasa, raketaning oxirgi tezligi K. E. Siolkovskiy formulasi (1903) bilan topiladi: v = u·ln(m₀/m), m₀ — boshlang'ich, "
     "m — oxirgi massa. Masalan, u = 3 km/s, m₀/m = 10 bo'lsa, v ≈ 6,9 km/s; birinchi kosmik tezlikka (7,9 km/s) bir bosqichli raketa "
     "yetolmasligining sababi shu, shuning uchun ko'p bosqichli raketalar quriladi.",
     "Реактивное движение основано на законе сохранения импульса: ракета сжигает топливо и с большой скоростью выбрасывает из сопла газ "
     "высокой температуры и давления, а сама получает импульс в обратную сторону. Для покоившейся ракеты 0 = M·V + m·u, откуда "
     "V = −m·u / M (M, V — масса и скорость ракеты, m, u — масса и скорость выброшенного газа).\n"
     "Для тела переменной массы — уравнение И. В. Мещерского (1897): m·dv/dt = F + Fᵣ, реактивная сила Fᵣ = −u·dm/dt, u — скорость газа "
     "относительно ракеты.\n"
     "Без внешних сил конечная скорость ракеты даётся формулой К. Э. Циолковского (1903): v = u·ln(m₀/m), m₀ — начальная, m — конечная масса. "
     "Например, при u = 3 км/с и m₀/m = 10 v ≈ 6,9 км/с; поэтому одноступенчатая ракета не достигает первой космической скорости (7,9 км/с) "
     "и ракеты делают многоступенчатыми.",
     "Reactive motion rests on the conservation of momentum: a rocket burns fuel and throws hot, high-pressure gas out of its nozzle at "
     "high speed, and itself gains momentum the other way. For a rocket starting at rest, 0 = M·V + m·u, so V = −m·u / M (M, V the rocket's mass and velocity, m, u those of the gas thrown out).\n"
     "For a body of changing mass, I. V. Meshchersky's equation (1897): m·dv/dt = F + Fᵣ, with the thrust Fᵣ = −u·dm/dt, u the speed of "
     "the gas relative to the rocket.\n"
     "With no external forces the rocket's final speed is given by K. E. Tsiolkovsky's equation (1903): v = u·ln(m₀/m), m₀ the initial and m "
     "the final mass. With u = 3 km/s and m₀/m = 10, v ≈ 6.9 km/s, which is why a single-stage rocket cannot reach the first cosmic "
     "velocity (7.9 km/s) and rockets are built in stages."),
   IMG('newt_raketa', cap("reaktiv harakat: gaz −ΔM orqaga, raketa M + ΔM oldinga", "реактивное движение: газ −ΔM назад, ракета M + ΔM вперёд", "reactive motion: gas −ΔM backward, the rocket M + ΔM forward"))),
  OLD(4, IMG('en_urilish1', cap("markaziy absolyut elastik urilish: impuls va mexanik energiya saqlanadi", "центральный абсолютно упругий удар: сохраняются импульс и механическая энергия", "a central perfectly elastic collision: momentum and mechanical energy are conserved"))),
  (L("Markaziy noelastik urilish", "Центральный неупругий удар", "A central inelastic collision"),
   L("Absolyut noelastik urilishda jismlar urilgandan keyin birlashib, bitta umumiy tezlik bilan harakatlanadi. Impuls saqlanadi:\n"
     "m₁v₁ + m₂v₂ = (m₁ + m₂)v, bundan v = (m₁v₁ + m₂v₂) / (m₁ + m₂).\n"
     "Mexanik energiyaning saqlanish qonuni bajarilmaydi: taqdimotda aytilganidek, zarralarning deformatsiyalanishi natijasida kinetik "
     "energiyaning bir qismi ichki energiyaga (issiqlikka) o'tadi. Energiya kamayishi:\n"
     "ΔEₖ = (m₁v₁²/2 + m₂v₂²/2) − (m₁ + m₂)v²/2.\n"
     "Misol: 2 kg li plastilin shar 3 m/s tezlikda tinch turgan 1 kg li sharga yopishsa, v = 6/3 = 2 m/s; kinetik energiya 9 J dan 6 J ga "
     "tushadi, 3 J issiqlikka aylanadi. Avtomobilning deformatsiyalanadigan zonalari to'qnashuv energiyasini xuddi shunday yutadi.",
     "При абсолютно неупругом ударе тела после удара соединяются и движутся с общей скоростью. Импульс сохраняется:\n"
     "m₁v₁ + m₂v₂ = (m₁ + m₂)v, откуда v = (m₁v₁ + m₂v₂) / (m₁ + m₂).\n"
     "Закон сохранения механической энергии не выполняется: как сказано в презентации, при деформации частиц часть кинетической энергии "
     "переходит во внутреннюю (в теплоту). Убыль энергии:\n"
     "ΔEₖ = (m₁v₁²/2 + m₂v₂²/2) − (m₁ + m₂)v²/2.\n"
     "Пример: пластилиновый шар 2 кг со скоростью 3 м/с прилипает к покоящемуся шару 1 кг: v = 6/3 = 2 м/с; кинетическая энергия падает "
     "с 9 Дж до 6 Дж, 3 Дж превращаются в теплоту. Так же поглощают энергию столкновения сминаемые зоны автомобиля.",
     "In a perfectly inelastic collision the bodies stick together and move on with one common velocity. Momentum is conserved:\n"
     "m₁v₁ + m₂v₂ = (m₁ + m₂)v, so v = (m₁v₁ + m₂v₂) / (m₁ + m₂).\n"
     "Mechanical energy is not conserved: as the presentation says, the particles deform and part of the kinetic energy becomes internal "
     "energy (heat). The loss is\n"
     "ΔEₖ = (m₁v₁²/2 + m₂v₂²/2) − (m₁ + m₂)v²/2.\n"
     "Example: a 2 kg clay ball at 3 m/s sticks to a 1 kg ball at rest: v = 6/3 = 2 m/s; the kinetic energy drops from 9 J to 6 J, and 3 J "
     "turn into heat. A car's crumple zones absorb collision energy the same way."),
   IMG('en_urilish2', cap("markaziy noelastik urilish: umumiy tezlik va energiya kamayishi", "центральный неупругий удар: общая скорость и убыль энергии", "a central inelastic collision: the common velocity and the energy lost"))),
  (L("Nazorat savollari", "Контрольные вопросы", "Review questions"),
   L("• Inersiya nima? Inersial sanoq tizimiga misol keltiring.\n"
     "• 2 kg massali jismga 10 N kuch ta'sir etsa, tezlanishi qancha? (5 m/s².)\n"
     "• Ot aravani tortsa, arava ham otni shuncha kuch bilan tortadi. Unda nega ular harakatlanadi?\n"
     "• Tinchlikdagi va sirpanish ishqalanishi qaysi biri katta? Nega podshipnik ishqalanishni kamaytiradi?\n"
     "• Bikrligi 200 N/m prujinani 5 sm cho'zish uchun qancha kuch kerak? (10 N.)\n"
     "• Massa markazini ichki kuchlar siljita oladimi?\n"
     "• Siolkovskiy formulasidan foydalanib, nega raketalar ko'p bosqichli qilinishini tushuntiring.\n"
     "• Elastik va noelastik urilishda nima saqlanadi, nima saqlanmaydi?",
     "• Что такое инерция? Приведите пример инерциальной системы отсчёта.\n"
     "• Каково ускорение тела массой 2 кг под действием силы 10 Н? (5 м/с².)\n"
     "• Лошадь тянет телегу, телега тянет лошадь с той же силой. Почему же они движутся?\n"
     "• Что больше: трение покоя или скольжения? Почему подшипник уменьшает трение?\n"
     "• Какая сила нужна, чтобы растянуть пружину жёсткостью 200 Н/м на 5 см? (10 Н.)\n"
     "• Могут ли внутренние силы сдвинуть центр масс?\n"
     "• Объясните по формуле Циолковского, зачем ракеты делают многоступенчатыми.\n"
     "• Что сохраняется и что не сохраняется при упругом и неупругом ударах?",
     "• What is inertia? Give an example of an inertial frame.\n"
     "• What is the acceleration of a 2 kg body under a 10 N force? (5 m/s².)\n"
     "• A horse pulls a cart and the cart pulls the horse just as hard. Why do they move at all?\n"
     "• Which is larger, static or sliding friction? Why does a bearing reduce friction?\n"
     "• What force stretches a 200 N/m spring by 5 cm? (10 N.)\n"
     "• Can internal forces move the centre of mass?\n"
     "• Use the Tsiolkovsky equation to explain why rockets have several stages.\n"
     "• What is and is not conserved in elastic and inelastic collisions?")),
]
