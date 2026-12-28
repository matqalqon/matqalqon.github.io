# M6 Ish va energiya: the department's presentations "3-mavzu Energiya" (work, power, kinetic and potential energy), "4-mavzu
# Energiyaning saqlanish qonuni" (conservation, ballistic pendulum, collisions) and "6-mavzu Deformatsiya" (elastic energy).
from content.physics.base import L, IMG
from content.physics.th import OLD
from content.physics.th.kin import cap

TH = [
  (L("Dars rejasi (80 daqiqa)", "План занятия (80 минут)", "Class plan (80 minutes)"),
   L("Mavzu: ish, quvvat, energiya va energiyaning saqlanish qonuni.\n"
     "• Takrorlash (5 daqiqa): Nyuton qonunlari va impuls.\n"
     "• 1-savol (20 daqiqa): mexanik ish (o'zgarmas va o'zgaruvchan kuch), ishning besh holi, quvvat.\n"
     "• 2-savol (20 daqiqa): kinetik energiya; konservativ va dissipativ kuchlar; potensial energiyaning uch ko'rinishi.\n"
     "• 3-savol (20 daqiqa): mexanik energiyaning saqlanish qonuni, ballistik mayatnik, elastik va noelastik urilish, elastik deformatsiya energiyasi.\n"
     "• Animatsiya, misollar va test (15 daqiqa).",
     "Тема: работа, мощность, энергия и закон сохранения энергии.\n"
     "• Повторение (5 минут): законы Ньютона и импульс.\n"
     "• Вопрос 1 (20 минут): механическая работа (постоянной и переменной силы), пять случаев работы, мощность.\n"
     "• Вопрос 2 (20 минут): кинетическая энергия; консервативные и диссипативные силы; три вида потенциальной энергии.\n"
     "• Вопрос 3 (20 минут): закон сохранения механической энергии, баллистический маятник, упругий и неупругий удары, энергия упругой деформации.\n"
     "• Анимация, примеры и тест (15 минут).",
     "Topic: work, power, energy and the conservation of energy.\n"
     "• Review (5 minutes): Newton's laws and momentum.\n"
     "• Question 1 (20 minutes): mechanical work (constant and variable force), the five cases of work, power.\n"
     "• Question 2 (20 minutes): kinetic energy; conservative and dissipative forces; three kinds of potential energy.\n"
     "• Question 3 (20 minutes): conservation of mechanical energy, the ballistic pendulum, elastic and inelastic collisions, the energy of elastic deformation.\n"
     "• Animation, worked examples and test (15 minutes).")),
  (L("Mexanik ish", "Механическая работа", "Mechanical work"),
   L("Taqdimotdagi ta'rif: ish — kuch vektori moduli, ko'chish vektori moduli va ular orasidagi burchak kosinusining ko'paytmasiga "
     "teng fizik kattalik:\n"
     "A = F·s·cosα.\n"
     "Ish skalyar kattalik, birligi joul: 1 J = 1 N·m — 1 N kuch jismni kuch yo'nalishida 1 m ga ko'chirganda bajariladigan ish.\n"
     "Burchakka qarab ish ishorasi o'zgaradi: α < 90° da A > 0 (kuch harakatga yordam beradi), α = 90° da A = 0, α > 90° da A < 0 "
     "(kuch harakatga qarshilik qiladi). Chanani arqon bilan tortganda faqat kuchning gorizontal tashkil etuvchisi F·cosα ish bajaradi.",
     "Определение из презентации: работа — физическая величина, равная произведению модуля вектора силы на модуль вектора перемещения "
     "и на косинус угла между ними:\n"
     "A = F·s·cosα.\n"
     "Работа — скаляр, единица — джоуль: 1 Дж = 1 Н·м, работа силы 1 Н при перемещении на 1 м по направлению силы.\n"
     "Знак работы зависит от угла: при α < 90° A > 0 (сила помогает движению), при α = 90° A = 0, при α > 90° A < 0 (сила мешает). "
     "Когда санки тянут за верёвку, работу совершает только горизонтальная составляющая силы F·cosα.",
     "The presentation's definition: work is the physical quantity equal to the size of the force times the size of the displacement "
     "times the cosine of the angle between them:\n"
     "A = F·s·cosα.\n"
     "Work is a scalar measured in joules: 1 J = 1 N·m, the work of a 1 N force moving a body 1 m along the force.\n"
     "The sign depends on the angle: α < 90° gives A > 0 (the force helps the motion), α = 90° gives A = 0, α > 90° gives A < 0 (the force "
     "resists it). When a sledge is pulled by a rope, only the horizontal part of the force, F·cosα, does work."),
   IMG('en_ish', cap("ish ta'rifi va burchakka qarab uning ishorasi", "определение работы и её знак в зависимости от угла", "the definition of work and its sign for different angles"))),
  (L("Ishning besh holi", "Пять случаев работы", "Five cases of work"),
   L("Taqdimotda kuch va ko'chish orasidagi burchakka qarab besh hol ko'rsatilgan:\n"
     "• 1) 0 < α < 90°: cosα > 0, A > 0;\n"
     "• 2) 90° < α < 180°: cosα < 0, A < 0;\n"
     "• 3) α = 90°: cos90° = 0, A = 0 — masalan, aylana bo'ylab harakatda markazga intilma kuch ish bajarmaydi, gorizontal "
     "harakatlanayotgan yukni ko'tarib turgan qo'l ham (fizik ma'noda) ish bajarmaydi;\n"
     "• 4) α = 0: cos0 = 1, A = F·s — kuch harakat yo'nalishida;\n"
     "• 5) α = 180°: cos180° = −1, A = −F·s — masalan, sirpanish ishqalanish kuchining ishi doim manfiy.",
     "В презентации показаны пять случаев в зависимости от угла между силой и перемещением:\n"
     "• 1) 0 < α < 90°: cosα > 0, A > 0;\n"
     "• 2) 90° < α < 180°: cosα < 0, A < 0;\n"
     "• 3) α = 90°: cos90° = 0, A = 0 — например, центростремительная сила при движении по окружности работы не совершает, не совершает её "
     "(в физическом смысле) и рука, несущая груз горизонтально;\n"
     "• 4) α = 0: cos0 = 1, A = F·s — сила направлена по движению;\n"
     "• 5) α = 180°: cos180° = −1, A = −F·s — например, работа силы трения скольжения всегда отрицательна.",
     "The presentation shows five cases by the angle between force and displacement:\n"
     "• 1) 0 < α < 90°: cosα > 0, A > 0;\n"
     "• 2) 90° < α < 180°: cosα < 0, A < 0;\n"
     "• 3) α = 90°: cos90° = 0, A = 0 — the centripetal force in circular motion does no work, nor (in the physical sense) does a hand "
     "carrying a load horizontally;\n"
     "• 4) α = 0: cos0 = 1, A = F·s — the force points along the motion;\n"
     "• 5) α = 180°: cos180° = −1, A = −F·s — the work of sliding friction, for example, is always negative."),
   IMG('en_ish5', cap("kuch va ko'chish orasidagi burchakka qarab ishning besh holi", "пять случаев работы по углу между силой и перемещением", "the five cases of work by the angle between force and displacement"))),
  (L("O'zgaruvchan kuchning ishi", "Работа переменной силы", "The work of a variable force"),
   L("Kuch yo'l davomida o'zgarsa, trayektoriyani juda kichik dS bo'laklarga ajratamiz; har bir bo'lakda kuchni o'zgarmas deb olish mumkin. "
     "Elementar ish: dA = (F·dr) = F·cosα·dS = Fₛ·dS, bu yerda Fₛ — kuchning harakat yo'nalishidagi proyeksiyasi.\n"
     "1-nuqtadan 2-nuqtagacha bajarilgan to'liq ish elementar ishlarning yig'indisi, ya'ni integral: A = ∫F·cosα·dS = ∫Fₛ·dS.\n"
     "Ishning geometrik ma'nosi (taqdimotdan): bajarilgan ish Fₛ(S) grafigi ostidagi egri chiziqli trapetsiya yuzasiga teng. Masalan, "
     "prujina kuchi F = kx chiziqli o'sadi, shuning uchun uni x ga cho'zish ishi uchburchak yuzasi: A = kx²/2.",
     "Если сила меняется вдоль пути, траекторию делят на очень малые участки dS, на каждом из которых силу можно считать постоянной. "
     "Элементарная работа: dA = (F·dr) = F·cosα·dS = Fₛ·dS, где Fₛ — проекция силы на направление движения.\n"
     "Полная работа от точки 1 до точки 2 — сумма элементарных работ, то есть интеграл: A = ∫F·cosα·dS = ∫Fₛ·dS.\n"
     "Геометрический смысл работы (из презентации): работа равна площади криволинейной трапеции под графиком Fₛ(S). Например, сила "
     "пружины F = kx растёт линейно, поэтому работа растяжения на x — площадь треугольника: A = kx²/2.",
     "If the force changes along the path, split the trajectory into tiny pieces dS on which the force is nearly constant. The "
     "elementary work is dA = (F·dr) = F·cosα·dS = Fₛ·dS, where Fₛ is the force's projection on the direction of motion.\n"
     "The total work from point 1 to point 2 is the sum of the elementary works, an integral: A = ∫F·cosα·dS = ∫Fₛ·dS.\n"
     "The geometric meaning of work (from the presentation): it equals the area under the Fₛ(S) graph. A spring's force F = kx grows "
     "linearly, so the work of stretching it by x is a triangle's area: A = kx²/2."),
   IMG('en_integral', cap("elementar ish dA va ishning geometrik ma'nosi", "элементарная работа dA и геометрический смысл работы", "the elementary work dA and the geometric meaning of work"))),
  OLD(0),
  (L("Quvvat va foydali ish koeffitsiyenti", "Мощность и КПД", "Power and efficiency"),
   L("Quvvat — ish bajarish tezligi: N = dA/dt. dA = F·dr bo'lgani uchun N = F·v·cosα, ya'ni quvvat kuch va tezlikning skalyar "
     "ko'paytmasi. Birligi vatt: 1 W = 1 J/s. Eski birlik: 1 ot kuchi ≈ 735,5 W (metrik ot kuchi).\n"
     "N = F·v dan muhim xulosa: dvigatel quvvati o'zgarmas bo'lsa, katta tortish kuchi faqat kichik tezlikda olinadi. Shuning uchun "
     "avtomobil tepalikka past uzatmada (kichik tezlik, katta kuch) chiqadi.\n"
     "Foydali ish koeffitsiyenti (FIK): η = A(foydali) / A(sarflangan) · 100%. U doim 100% dan kichik, chunki energiyaning bir qismi "
     "ishqalanishga, qizishga sarflanadi.\n"
     "Misol: 1000 kg yukni 10 m ga 20 s da tekis ko'targan kran quvvati N = mgh/t = 1000·9,8·10/20 = 4900 W ≈ 4,9 kW.",
     "Мощность — скорость совершения работы: N = dA/dt. Так как dA = F·dr, N = F·v·cosα: мощность — скалярное произведение силы и "
     "скорости. Единица — ватт: 1 Вт = 1 Дж/с. Старая единица: 1 лошадиная сила ≈ 735,5 Вт (метрическая).\n"
     "Важный вывод из N = F·v: при постоянной мощности двигателя большая сила тяги получается только на малой скорости. Поэтому в гору "
     "автомобиль едет на пониженной передаче (малая скорость, большая сила).\n"
     "Коэффициент полезного действия (КПД): η = A(полезная) / A(затраченная) · 100%. Он всегда меньше 100%: часть энергии уходит на трение и "
     "нагрев.\n"
     "Пример: кран равномерно поднимает груз 1000 кг на 10 м за 20 с; мощность N = mgh/t = 1000·9,8·10/20 = 4900 Вт ≈ 4,9 кВт.",
     "Power is the rate of doing work: N = dA/dt. Since dA = F·dr, N = F·v·cosα: power is the scalar product of force and velocity. "
     "The unit is the watt: 1 W = 1 J/s. An old unit: 1 metric horsepower ≈ 735.5 W.\n"
     "An important consequence of N = F·v: at a fixed engine power a large pulling force comes only at low speed. That is why a car "
     "climbs a hill in a low gear (low speed, large force).\n"
     "Efficiency: η = A(useful) / A(spent) · 100%. It is always below 100% because some energy goes to friction and heating.\n"
     "Example: a crane lifts 1000 kg by 10 m evenly in 20 s; its power is N = mgh/t = 1000·9.8·10/20 = 4900 W ≈ 4.9 kW.")),
  OLD(1, IMG('en_kinetik', cap("harakatdagi jismlar kinetik energiyaga ega", "движущиеся тела обладают кинетической энергией", "moving bodies have kinetic energy"))),
  (L("Kinetik energiya haqidagi teorema", "Теорема о кинетической энергии", "The work-energy theorem"),
   L("Jismga ta'sir etuvchi barcha kuchlarning natijaviysi bajargan ish uning kinetik energiyasining o'zgarishiga teng:\n"
     "A = Eₖ₂ − Eₖ₁ = mv₂²/2 − mv₁²/2.\n"
     "Isboti Nyutonning ikkinchi qonunidan: dA = F·dS = m·(dv/dt)·v·dt = m·v·dv; v₁ dan v₂ gacha integrallasak, A = mv₂²/2 − mv₁²/2.\n"
     "Xulosalar: musbat ish jismni tezlashtiradi, manfiy ish (masalan, tormoz) sekinlashtiradi. Kinetik energiya tezlikning kvadratiga "
     "proporsional: tezlik 2 marta oshsa, energiya 4 marta oshadi; shuning uchun avariyaning oqibati tezlikka juda kuchli bog'liq.\n"
     "Misol: 1500 kg avtomobil 72 km/soat (20 m/s) tezlikda Eₖ = 1500·400/2 = 300 kJ energiyaga ega; to'xtash uchun tormozlar shuncha ish "
     "bajarishi kerak.",
     "Работа равнодействующей всех сил, действующих на тело, равна изменению его кинетической энергии:\n"
     "A = Eₖ₂ − Eₖ₁ = mv₂²/2 − mv₁²/2.\n"
     "Доказательство из второго закона Ньютона: dA = F·dS = m·(dv/dt)·v·dt = m·v·dv; интегрируя от v₁ до v₂, A = mv₂²/2 − mv₁²/2.\n"
     "Выводы: положительная работа разгоняет тело, отрицательная (например, торможение) замедляет. Кинетическая энергия пропорциональна "
     "квадрату скорости: при вдвое большей скорости энергия вчетверо больше, поэтому последствия аварии очень сильно зависят от скорости.\n"
     "Пример: автомобиль 1500 кг при 72 км/ч (20 м/с) имеет Eₖ = 1500·400/2 = 300 кДж; чтобы остановиться, тормоза должны совершить такую работу.",
     "The work done by the resultant of all forces on a body equals the change of its kinetic energy:\n"
     "A = Eₖ₂ − Eₖ₁ = mv₂²/2 − mv₁²/2.\n"
     "Proof from Newton's second law: dA = F·dS = m·(dv/dt)·v·dt = m·v·dv; integrating from v₁ to v₂ gives A = mv₂²/2 − mv₁²/2.\n"
     "So positive work speeds a body up and negative work (braking) slows it down. Kinetic energy grows as the square of speed: twice "
     "the speed means four times the energy, which is why the damage in a crash depends so strongly on speed.\n"
     "Example: a 1500 kg car at 72 km/h (20 m/s) has Eₖ = 1500·400/2 = 300 kJ, and its brakes must do that much work to stop it.")),
  OLD(2, IMG('en_kuchlar', cap("kuchlar: konservativ (og'irlik, elastiklik) va dissipativ (ishqalanish)", "силы: консервативные (тяжести, упругости) и диссипативные (трения)", "forces: conservative (gravity, elasticity) and dissipative (friction)"))),
  (L("Potensial energiyaning uch ko'rinishi", "Три вида потенциальной энергии", "Three kinds of potential energy"),
   L("Konservativ kuchning ishi potensial energiyaning kamayishiga teng: A = −ΔEₚ = Eₚ₁ − Eₚ₂, kuch esa energiyaning gradiyentiga "
     "teskari ishorada teng: F = −grad Eₚ. Taqdimotdagi uch hol:\n"
     "• Yer sirti yaqinidagi og'irlik kuchi: Eₚ = mgh (h — tanlangan nol sathdan balandlik). Ko'tarilgan bolg'a, suv ombori, kamon "
     "shu energiyani to'playdi.\n"
     "• Elastik deformatsiya (prujina): F = −kx, A = ∫F dx = −(kx₂²/2 − kx₁²/2), demak Eₚ = kx²/2.\n"
     "• Butun olam tortishishi: F = −γMm/r², Eₚ = −γMm/r; nol sath cheksizlikda olinadi, shuning uchun tortishish energiyasi manfiy. "
     "Kichik balandliklarda (h ≪ R(Yer)) bu ifoda mgh ga o'tadi.",
     "Работа консервативной силы равна убыли потенциальной энергии: A = −ΔEₚ = Eₚ₁ − Eₚ₂, а сила равна градиенту энергии с обратным знаком: "
     "F = −grad Eₚ. Три случая из презентации:\n"
     "• сила тяжести у поверхности Земли: Eₚ = mgh (h — высота над выбранным нулевым уровнем). Эту энергию запасают поднятый молот, "
     "водохранилище, натянутый лук;\n"
     "• упругая деформация (пружина): F = −kx, A = ∫F dx = −(kx₂²/2 − kx₁²/2), значит Eₚ = kx²/2;\n"
     "• всемирное тяготение: F = −γMm/r², Eₚ = −γMm/r; нулевой уровень берут на бесконечности, поэтому энергия тяготения отрицательна. "
     "На малых высотах (h ≪ R(Земли)) это выражение переходит в mgh.",
     "The work of a conservative force equals the decrease of potential energy: A = −ΔEₚ = Eₚ₁ − Eₚ₂, and the force is minus the "
     "gradient of the energy: F = −grad Eₚ. The three cases in the presentation:\n"
     "• gravity near the Earth's surface: Eₚ = mgh (h the height above a chosen zero level). A raised hammer, a reservoir and a drawn "
     "bow store this energy;\n"
     "• elastic deformation (a spring): F = −kx, A = ∫F dx = −(kx₂²/2 − kx₁²/2), so Eₚ = kx²/2;\n"
     "• universal gravitation: F = −γMm/r², Eₚ = −γMm/r; the zero level is at infinity, so gravitational energy is negative. At small "
     "heights (h ≪ R(Earth)) it turns into mgh."),
   IMG('en_prujina', cap("elastik kuch ishi va prujinaning potensial energiyasi Eₚ = kx²/2", "работа силы упругости и потенциальная энергия пружины Eₚ = kx²/2", "the work of the elastic force and a spring's potential energy Eₚ = kx²/2"))),
  (L("Gravitatsion maydondagi potensial energiya", "Потенциальная энергия в поле тяготения", "Potential energy in a gravitational field"),
   L("Taqdimotdagi hisob: m jismni M jism maydonida cheksizlikdan r masofaga keltirishda tortishish kuchi bajargan ish\n"
     "A = ∫(−γMm/r²)dr (∞ dan r gacha) = γMm/r = 0 − Eₚ(r), bundan Eₚ(r) = −γMm/r.\n"
     "Bu ifodadan kosmonavtikaning asosiy kattaligi kelib chiqadi: jism Yerning tortishishini butunlay yengishi uchun uning kinetik "
     "energiyasi |Eₚ| dan kam bo'lmasligi kerak: mv²/2 = γMm/R, ya'ni v = √(2γM/R) ≈ 11,2 km/s (ikkinchi kosmik tezlik).\n"
     "Gravitatsiya doimiysi γ = 6,67·10⁻¹¹ N·m²/kg² (taqdimotda G yoki γ deb belgilangan).",
     "Расчёт из презентации: работа силы тяготения при перемещении тела m в поле тела M из бесконечности на расстояние r\n"
     "A = ∫(−γMm/r²)dr (от ∞ до r) = γMm/r = 0 − Eₚ(r), откуда Eₚ(r) = −γMm/r.\n"
     "Отсюда следует главная величина космонавтики: чтобы тело полностью преодолело притяжение Земли, его кинетическая энергия должна "
     "быть не меньше |Eₚ|: mv²/2 = γMm/R, то есть v = √(2γM/R) ≈ 11,2 км/с (вторая космическая скорость).\n"
     "Гравитационная постоянная γ = 6,67·10⁻¹¹ Н·м²/кг² (в презентации обозначена G или γ).",
     "The calculation in the presentation: the work of gravity when a body m is brought from infinity to a distance r in the field of M is\n"
     "A = ∫(−γMm/r²)dr (from ∞ to r) = γMm/r = 0 − Eₚ(r), so Eₚ(r) = −γMm/r.\n"
     "This gives the key number of spaceflight: to escape the Earth completely a body's kinetic energy must be at least |Eₚ|: "
     "mv²/2 = γMm/R, that is v = √(2γM/R) ≈ 11.2 km/s (the second cosmic velocity).\n"
     "The gravitational constant is γ = 6.67·10⁻¹¹ N·m²/kg² (written G or γ in the presentation)."),
   IMG('en_grav', cap("tortishish kuchi ishi va gravitatsion potensial energiya", "работа силы тяготения и гравитационная потенциальная энергия", "the work of gravity and gravitational potential energy"))),
  OLD(3, IMG('en_saqlanish', cap("energiya aylanishlari: tepalikdan sirpanish, Nyuton beshigi", "превращения энергии: горка, маятник Ньютона", "energy conversions: a slide, Newton's cradle"))),
  (L("Yuqoriga otilgan jism", "Тело, брошенное вверх", "A body thrown upward"),
   L("Taqdimotdagi misol: v₀ tezlik bilan yuqoriga otilgan shar. Havo qarshiligi bo'lmasa, to'liq energiya E = mgh + mv²/2 har bir "
     "nuqtada bir xil:\n"
     "• pastda: h = 0, E = Eₖ max = mv₀²/2;\n"
     "• oraliq nuqtada: E = mgh + mv²/2;\n"
     "• eng yuqorida: v = 0, E = Eₚ max = mgH.\n"
     "Tenglashtirsak, ko'tarilish balandligi H = v₀²/(2g); masalan v₀ = 20 m/s da H ≈ 20,4 m. Istalgan balandlikdagi tezlik "
     "v = √(v₀² − 2gh) — bu natija jism massasiga bog'liq emas.",
     "Пример из презентации: шар, брошенный вверх со скоростью v₀. Без сопротивления воздуха полная энергия E = mgh + mv²/2 одинакова "
     "в каждой точке:\n"
     "• внизу: h = 0, E = Eₖ max = mv₀²/2;\n"
     "• в промежуточной точке: E = mgh + mv²/2;\n"
     "• наверху: v = 0, E = Eₚ max = mgH.\n"
     "Приравнивая, высота подъёма H = v₀²/(2g); при v₀ = 20 м/с H ≈ 20,4 м. Скорость на любой высоте v = √(v₀² − 2gh) — она не зависит "
     "от массы тела.",
     "The presentation's example: a ball thrown upward at v₀. With no air resistance the total energy E = mgh + mv²/2 is the same at "
     "every point:\n"
     "• at the bottom: h = 0, E = Eₖ max = mv₀²/2;\n"
     "• in between: E = mgh + mv²/2;\n"
     "• at the top: v = 0, E = Eₚ max = mgH.\n"
     "Setting them equal gives the height H = v₀²/(2g); at v₀ = 20 m/s, H ≈ 20.4 m. The speed at any height is v = √(v₀² − 2gh), and it "
     "does not depend on the mass."),
   IMG('en_shar', cap("yuqoriga otilgan sharning energiyasi: Eₖ max → E = mgh + mv²/2 → Eₚ max", "энергия брошенного вверх шара: Eₖ max → E = mgh + mv²/2 → Eₚ max", "the energy of a ball thrown up: Eₖ max → E = mgh + mv²/2 → Eₚ max"))),
  (L("Ballistik mayatnik", "Баллистический маятник", "The ballistic pendulum"),
   L("Ballistik mayatnik — o'q tezligini o'lchash asbobi: m massali o'q osilgan M massali qutiga kirib, unda qoladi va quti h "
     "balandlikka ko'tariladi. Masala ikki bosqichda yechiladi:\n"
     "• urilish (noelastik): impuls saqlanadi, energiya saqlanmaydi: mv = (m + M)V;\n"
     "• ko'tarilish: mexanik energiya saqlanadi: (m + M)V²/2 = (m + M)gh, V = √(2gh).\n"
     "Natija: v = (m + M)/m · √(2gh).\n"
     "Misol: m = 10 g, M = 2 kg, h = 5 sm: V = √(2·9,8·0,05) ≈ 0,99 m/s, v ≈ 201·0,99 ≈ 199 m/s. Ikki bosqichni aralashtirib, "
     "butun jarayonga energiyaning saqlanishini qo'llash — eng ko'p uchraydigan xato.",
     "Баллистический маятник — прибор для измерения скорости пули: пуля массой m застревает в подвешенном ящике массой M, и ящик "
     "поднимается на высоту h. Задача решается в два этапа:\n"
     "• удар (неупругий): импульс сохраняется, энергия — нет: mv = (m + M)V;\n"
     "• подъём: механическая энергия сохраняется: (m + M)V²/2 = (m + M)gh, V = √(2gh).\n"
     "Итог: v = (m + M)/m · √(2gh).\n"
     "Пример: m = 10 г, M = 2 кг, h = 5 см: V = √(2·9,8·0,05) ≈ 0,99 м/с, v ≈ 201·0,99 ≈ 199 м/с. Самая частая ошибка — применять "
     "сохранение энергии ко всему процессу, смешав два этапа.",
     "The ballistic pendulum measures a bullet's speed: a bullet of mass m sticks in a hanging box of mass M, and the box rises by h. "
     "The problem is solved in two stages:\n"
     "• the impact (inelastic): momentum is conserved, energy is not: mv = (m + M)V;\n"
     "• the rise: mechanical energy is conserved: (m + M)V²/2 = (m + M)gh, V = √(2gh).\n"
     "Result: v = (m + M)/m · √(2gh).\n"
     "Example: m = 10 g, M = 2 kg, h = 5 cm: V = √(2·9.8·0.05) ≈ 0.99 m/s, v ≈ 201·0.99 ≈ 199 m/s. The most common mistake is to apply "
     "energy conservation to the whole process, mixing the two stages."),
   IMG('en_mayatnik', cap("ballistik mayatnik: o'q m qutiga M kirib, uni h balandlikka ko'taradi", "баллистический маятник: пуля m застревает в ящике M и поднимает его на h", "the ballistic pendulum: bullet m sticks in box M and lifts it by h"))),
  (L("Absolyut elastik markaziy urilish", "Абсолютно упругий центральный удар", "A perfectly elastic central collision"),
   L("Elastik urilishda ham impuls, ham kinetik energiya saqlanadi:\n"
     "m₁v₁ + m₂v₂ = m₁u₁ + m₂u₂;  m₁v₁²/2 + m₂v₂²/2 = m₁u₁²/2 + m₂u₂²/2.\n"
     "Bu ikki tenglamadan urilishdan keyingi tezliklar:\n"
     "u₁ = ((m₁ − m₂)v₁ + 2m₂v₂) / (m₁ + m₂);  u₂ = ((m₂ − m₁)v₂ + 2m₁v₁) / (m₁ + m₂).\n"
     "Xususiy hollar: massalar teng bo'lsa (m₁ = m₂), sharlar tezliklarini almashadi — Nyuton beshigidagi kabi; yengil shar og'ir "
     "devorga urilsa (m₂ ≫ m₁, v₂ = 0), u₁ ≈ −v₁, ya'ni shar o'sha tezlik bilan qaytadi. Bilyard, atom yadrolarining neytron bilan "
     "sekinlashtirilishi shu qonunlarga bo'ysunadi.",
     "При упругом ударе сохраняются и импульс, и кинетическая энергия:\n"
     "m₁v₁ + m₂v₂ = m₁u₁ + m₂u₂;  m₁v₁²/2 + m₂v₂²/2 = m₁u₁²/2 + m₂u₂²/2.\n"
     "Из этих двух уравнений скорости после удара:\n"
     "u₁ = ((m₁ − m₂)v₁ + 2m₂v₂) / (m₁ + m₂);  u₂ = ((m₂ − m₁)v₂ + 2m₁v₁) / (m₁ + m₂).\n"
     "Частные случаи: при равных массах (m₁ = m₂) шары обмениваются скоростями — как в маятнике Ньютона; лёгкий шар, ударившись о тяжёлую "
     "стенку (m₂ ≫ m₁, v₂ = 0), отскакивает с той же скоростью: u₁ ≈ −v₁. Этим законам подчиняются бильярд и замедление нейтронов на ядрах.",
     "In an elastic collision both momentum and kinetic energy are conserved:\n"
     "m₁v₁ + m₂v₂ = m₁u₁ + m₂u₂;  m₁v₁²/2 + m₂v₂²/2 = m₁u₁²/2 + m₂u₂²/2.\n"
     "These two equations give the velocities after the collision:\n"
     "u₁ = ((m₁ − m₂)v₁ + 2m₂v₂) / (m₁ + m₂);  u₂ = ((m₂ − m₁)v₂ + 2m₁v₁) / (m₁ + m₂).\n"
     "Special cases: equal masses (m₁ = m₂) swap velocities, as in Newton's cradle; a light ball hitting a heavy wall (m₂ ≫ m₁, v₂ = 0) "
     "bounces back at the same speed, u₁ ≈ −v₁. Billiards and the slowing of neutrons by nuclei follow these laws."),
   IMG('en_tuqnash', cap("ikki sharning markaziy urilishi: v₁, v₂ dan u₁, u₂ ga", "центральный удар двух шаров: от v₁, v₂ к u₁, u₂", "a central collision of two balls: from v₁, v₂ to u₁, u₂"))),
  (L("Elastik deformatsiya energiyasi", "Энергия упругой деформации", "The energy of elastic deformation"),
   L("Cho'zilgan sterjen ham prujina kabi energiya to'playdi. Guk qonuni F = (ES/l)·Δl bo'yicha cho'zish ishi\n"
     "A = (ES/l)·Δl²/2 = (E·ε²/2)·S·l,\n"
     "bu yerda S·l = V — sterjen hajmi. Demak birlik hajmdagi elastik energiya (energiya zichligi):\n"
     "w = E·ε²/2 = σ²/(2E) = σ·ε/2.\n"
     "Masalan, po'lat sim (E = 2·10¹¹ Pa) ε = 0,001 (0,1%) ga cho'zilsa, w = 2·10¹¹·10⁻⁶/2 = 10⁵ J/m³. Kamon, avtomobil ressorlari, "
     "soat prujinasi shu energiyadan foydalanadi. Elastiklik chegarasidan o'tilsa, energiyaning bir qismi qaytmaydi va issiqlikka aylanadi.",
     "Растянутый стержень, как пружина, запасает энергию. По закону Гука F = (ES/l)·Δl работа растяжения\n"
     "A = (ES/l)·Δl²/2 = (E·ε²/2)·S·l,\n"
     "где S·l = V — объём стержня. Значит, энергия упругой деформации в единице объёма (плотность энергии):\n"
     "w = E·ε²/2 = σ²/(2E) = σ·ε/2.\n"
     "Например, стальная проволока (E = 2·10¹¹ Па), растянутая на ε = 0,001 (0,1%), имеет w = 2·10¹¹·10⁻⁶/2 = 10⁵ Дж/м³. Эту энергию "
     "используют лук, рессоры автомобиля, часовая пружина. За пределом упругости часть энергии не возвращается и переходит в теплоту.",
     "A stretched rod stores energy like a spring. By Hooke's law F = (ES/l)·Δl, the work of stretching it is\n"
     "A = (ES/l)·Δl²/2 = (E·ε²/2)·S·l,\n"
     "where S·l = V is the rod's volume. So the elastic energy per unit volume (the energy density) is\n"
     "w = E·ε²/2 = σ²/(2E) = σ·ε/2.\n"
     "A steel wire (E = 2·10¹¹ Pa) stretched by ε = 0.001 (0.1%) stores w = 2·10¹¹·10⁻⁶/2 = 10⁵ J/m³. Bows, car leaf springs and clock "
     "springs use this energy. Past the elastic limit part of the energy does not come back and turns into heat.")),
  OLD(4),
  (L("Nazorat savollari", "Контрольные вопросы", "Review questions"),
   L("• Qachon kuch ish bajarmaydi? Uchta misol keltiring.\n"
     "• Ishning geometrik ma'nosi nima?\n"
     "• Quvvat va tezlik qanday bog'langan? Nega tepalikka past uzatmada chiqiladi?\n"
     "• Kinetik energiya haqidagi teoremani isbotlang.\n"
     "• Konservativ kuch nima? Ishqalanish kuchi nega konservativ emas?\n"
     "• Bikrligi 400 N/m prujina 5 sm siqilgan. Uning energiyasi qancha? (0,5 J.)\n"
     "• 20 m/s tezlikda yuqoriga otilgan jism qanday balandlikka ko'tariladi? (≈ 20,4 m.)\n"
     "• Ballistik mayatnik masalasini nega ikki bosqichda yechish kerak?\n"
     "• Massalari teng sharlarning elastik urilishida nima bo'ladi?",
     "• Когда сила не совершает работы? Приведите три примера.\n"
     "• Каков геометрический смысл работы?\n"
     "• Как связаны мощность и скорость? Почему в гору едут на пониженной передаче?\n"
     "• Докажите теорему о кинетической энергии.\n"
     "• Что такое консервативная сила? Почему сила трения не консервативна?\n"
     "• Пружина жёсткостью 400 Н/м сжата на 5 см. Какова её энергия? (0,5 Дж.)\n"
     "• На какую высоту поднимется тело, брошенное вверх со скоростью 20 м/с? (≈ 20,4 м.)\n"
     "• Почему задачу о баллистическом маятнике решают в два этапа?\n"
     "• Что происходит при упругом ударе шаров равной массы?",
     "• When does a force do no work? Give three examples.\n"
     "• What is the geometric meaning of work?\n"
     "• How are power and speed linked? Why do cars climb hills in a low gear?\n"
     "• Prove the work-energy theorem.\n"
     "• What is a conservative force? Why is friction not conservative?\n"
     "• A 400 N/m spring is compressed by 5 cm. What is its energy? (0.5 J.)\n"
     "• How high does a body thrown up at 20 m/s rise? (≈ 20.4 m.)\n"
     "• Why is the ballistic pendulum solved in two stages?\n"
     "• What happens in an elastic collision of two balls of equal mass?")),
]
