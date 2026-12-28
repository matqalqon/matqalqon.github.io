# M3 Aylanma harakat kinematikasi: the department's presentation "1-mavzu Mexanika" (slides 22-26) with its figures, and the short theory.
from content.physics.base import L, IMG
from content.physics.th import OLD
from content.physics.th.kin import cap

TH = [
  (L("Dars rejasi (80 daqiqa)", "План занятия (80 минут)", "Class plan (80 minutes)"),
   L("Mavzu: qattiq jismning aylanma harakati kinematikasi.\n"
     "• Takrorlash (10 daqiqa): egri chiziqli harakat, aₙ va aτ.\n"
     "• 1-savol (20 daqiqa): burilish burchagi, burchak tezlik, aylanish davri va chastotasi.\n"
     "• 2-savol (20 daqiqa): burchak tezlanish; burchak tezlik va tezlanish vektorlari, parma qoidasi.\n"
     "• 3-savol (15 daqiqa): tekis o'zgaruvchan aylanma harakat tenglamalari; chiziqli va burchak kattaliklarning bog'lanishi.\n"
     "• Animatsiya, misollar va test (15 daqiqa).",
     "Тема: кинематика вращательного движения твёрдого тела.\n"
     "• Повторение (10 минут): криволинейное движение, aₙ и aτ.\n"
     "• Вопрос 1 (20 минут): угол поворота, угловая скорость, период и частота вращения.\n"
     "• Вопрос 2 (20 минут): угловое ускорение; векторы угловой скорости и ускорения, правило буравчика.\n"
     "• Вопрос 3 (15 минут): уравнения равнопеременного вращения; связь линейных и угловых величин.\n"
     "• Анимация, примеры и тест (15 минут).",
     "Topic: the kinematics of a rigid body's rotation.\n"
     "• Review (10 minutes): curvilinear motion, aₙ and aτ.\n"
     "• Question 1 (20 minutes): angle of rotation, angular velocity, period and frequency.\n"
     "• Question 2 (20 minutes): angular acceleration; the angular velocity and acceleration vectors, the right-hand screw rule.\n"
     "• Question 3 (15 minutes): equations of uniformly changing rotation; how linear and angular quantities are linked.\n"
     "• Animation, worked examples and test (15 minutes).")),
  OLD(0, IMG('rot_burilish', cap("OO′ o'q atrofida aylanish: Δt vaqtda M₁ dan M₂ ga Δφ burchakka burilish", "вращение вокруг оси OO′: поворот из M₁ в M₂ на угол Δφ за время Δt", "rotation about the axis OO′: turning from M₁ to M₂ through Δφ in time Δt"))),
  OLD(1),
  (L("Aylanish davri va chastotasi", "Период и частота вращения", "Period and frequency of rotation"),
   L("Taqdimotdagi ta'riflar: bir marta to'liq aylanish uchun ketgan vaqt aylanish davri T deyiladi; birlik vaqtdagi aylanishlar soni "
     "aylanish chastotasi ν deyiladi. Ular o'zaro teskari: ν = 1/T.\n"
     "Bir aylanishda burchak 2π radianga o'zgaradi, shuning uchun tekis aylanishda ω = 2π/T = 2πν.\n"
     "Birliklar: ω — rad/s, T — s, ν — s⁻¹ (Gts). Texnikada aylanish tezligi ko'pincha ayl/min da beriladi: 3000 ayl/min = 50 ayl/s, "
     "ω = 2π·50 ≈ 314 rad/s.\n"
     "Misollar: Yer o'z o'qi atrofida T ≈ 23 soat 56 daqiqada (yulduz sutkasi) aylanadi, ω ≈ 7,29·10⁻⁵ rad/s; kompyuterning qattiq diski "
     "7200 ayl/min, ya'ni 120 ayl/s tezlikda aylanadi.",
     "Определения из презентации: время одного полного оборота называется периодом вращения T; число оборотов за единицу времени — "
     "частотой вращения ν. Они взаимно обратны: ν = 1/T.\n"
     "За один оборот угол меняется на 2π радиан, поэтому при равномерном вращении ω = 2π/T = 2πν.\n"
     "Единицы: ω — рад/с, T — с, ν — с⁻¹ (Гц). В технике скорость вращения часто дают в об/мин: 3000 об/мин = 50 об/с, ω = 2π·50 ≈ 314 рад/с.\n"
     "Примеры: Земля оборачивается вокруг оси за T ≈ 23 ч 56 мин (звёздные сутки), ω ≈ 7,29·10⁻⁵ рад/с; жёсткий диск компьютера вращается "
     "с частотой 7200 об/мин, то есть 120 об/с.",
     "The presentation's definitions: the time of one full turn is the period T; the number of turns per unit time is the frequency ν. "
     "They are reciprocal: ν = 1/T.\n"
     "One turn is 2π radians, so for uniform rotation ω = 2π/T = 2πν.\n"
     "Units: ω in rad/s, T in s, ν in s⁻¹ (Hz). Engineers often give rotation speed in rpm: 3000 rpm = 50 rev/s, ω = 2π·50 ≈ 314 rad/s.\n"
     "Examples: the Earth turns on its axis in T ≈ 23 h 56 min (a sidereal day), ω ≈ 7.29·10⁻⁵ rad/s; a computer hard disk spins at "
     "7200 rpm, that is 120 turns per second.")),
  OLD(2),
  OLD(3),
  (L("Burchak tezlik va tezlanish vektorlari. Parma qoidasi", "Векторы угловой скорости и ускорения. Правило буравчика", "The angular velocity and acceleration vectors. The right-hand screw rule"),
   L("Taqdimotga ko'ra burchak tezlik ω va burchak tezlanish ε vektor kattaliklardir. Ular aylanish o'qi bo'ylab yo'naladi, yo'nalishi "
     "parma qoidasidan topiladi: parma dastasini jism aylanayotgan tomonga burasak, parmaning ilgarilanma harakati ω ning yo'nalishini "
     "ko'rsatadi.\n"
     "• Agar aylanish tezlashsa (Δω > 0), ε ω bilan bir tomonga yo'nalgan.\n"
     "• Agar aylanish sekinlashsa (Δω < 0), ε ω ga qarama-qarshi yo'nalgan.\n"
     "Vektor ko'rinishda chiziqli kattaliklar vektor ko'paytma orqali yoziladi: v = [ω, r], aₙ = [ω, [ω, r]], aτ = [ε, r].",
     "По презентации угловая скорость ω и угловое ускорение ε — векторные величины. Они направлены вдоль оси вращения, направление находят "
     "по правилу буравчика: если вращать рукоятку буравчика в сторону вращения тела, его поступательное движение покажет направление ω.\n"
     "• Если вращение ускоряется (Δω > 0), ε направлено так же, как ω.\n"
     "• Если вращение замедляется (Δω < 0), ε направлено против ω.\n"
     "В векторном виде линейные величины выражаются через векторное произведение: v = [ω, r], aₙ = [ω, [ω, r]], aτ = [ε, r].",
     "The presentation treats angular velocity ω and angular acceleration ε as vectors. They lie along the axis of rotation, and their "
     "direction comes from the right-hand screw rule: turn the screw's handle the way the body turns, and the screw's forward motion "
     "points along ω.\n"
     "• If the rotation speeds up (Δω > 0), ε points the same way as ω.\n"
     "• If it slows down (Δω < 0), ε points against ω.\n"
     "In vector form the linear quantities are cross products: v = [ω, r], aₙ = [ω, [ω, r]], aτ = [ε, r]."),
   IMG('rot_parma', cap("ω vektori aylanish o'qi bo'ylab, yo'nalishi parma qoidasidan", "вектор ω вдоль оси вращения, направление — по правилу буравчика", "the vector ω along the axis, its direction from the screw rule"))),
  (L("Tekis o'zgaruvchan aylanma harakat", "Равнопеременное вращение", "Uniformly changing rotation"),
   L("ε = const bo'lganda aylanma harakat tenglamalari to'g'ri chiziqli harakatnikiga o'xshaydi (x → φ, v → ω, a → ε):\n"
     "• tezlanuvchan (Δω > 0): ω = ω₀ + εt, φ = ω₀t + εt²/2;\n"
     "• sekinlanuvchan (Δω < 0): ω = ω₀ − εt, φ = ω₀t − εt²/2;\n"
     "• vaqtsiz bog'lanish: ω² − ω₀² = 2εφ.\n"
     "Misol: ventilyator o'chirilganda ω₀ = 100 rad/s dan 20 s da to'xtadi. Burchak sekinlanish ε = 100/20 = 5 rad/s², to'xtaguncha "
     "burilish φ = ω₀²/(2ε) = 10000/10 = 1000 rad, ya'ni 1000/2π ≈ 159 aylanish.",
     "При ε = const уравнения вращения повторяют уравнения прямолинейного движения (x → φ, v → ω, a → ε):\n"
     "• ускоренное (Δω > 0): ω = ω₀ + εt, φ = ω₀t + εt²/2;\n"
     "• замедленное (Δω < 0): ω = ω₀ − εt, φ = ω₀t − εt²/2;\n"
     "• связь без времени: ω² − ω₀² = 2εφ.\n"
     "Пример: выключенный вентилятор останавливается с ω₀ = 100 рад/с за 20 с. Угловое замедление ε = 100/20 = 5 рад/с², угол до остановки "
     "φ = ω₀²/(2ε) = 10000/10 = 1000 рад, то есть 1000/2π ≈ 159 оборотов.",
     "With ε = const the rotation equations copy those of straight-line motion (x → φ, v → ω, a → ε):\n"
     "• speeding up (Δω > 0): ω = ω₀ + εt, φ = ω₀t + εt²/2;\n"
     "• slowing down (Δω < 0): ω = ω₀ − εt, φ = ω₀t − εt²/2;\n"
     "• without time: ω² − ω₀² = 2εφ.\n"
     "Example: a fan switched off stops from ω₀ = 100 rad/s in 20 s. Its angular deceleration is ε = 100/20 = 5 rad/s², and it turns "
     "φ = ω₀²/(2ε) = 10000/10 = 1000 rad before stopping, about 1000/2π ≈ 159 turns."),
   IMG('rot_ab', cap("a) Δω > 0, b) Δω < 0: ω va ε yo'nalishlari va tenglamalar", "а) Δω > 0, б) Δω < 0: направления ω и ε и уравнения", "a) Δω > 0, b) Δω < 0: the directions of ω and ε and the equations"))),
  (L("Nazorat savollari", "Контрольные вопросы", "Review questions"),
   L("• Burilish burchagi qanday birlikda o'lchanadi? 1 rad necha gradus? (≈ 57,3°.)\n"
     "• Burchak tezlik va aylanish chastotasi qanday bog'langan?\n"
     "• Bir jismning barcha nuqtalari bir xil ω ga ega, lekin chiziqli tezligi har xil: nega?\n"
     "• Parma qoidasini tushuntiring. ε qachon ω ga qarama-qarshi?\n"
     "• 1500 ayl/min tezlikda aylanayotgan 0,1 m radiusli shkivning chetidagi nuqta tezligi qancha? (Javob: ≈ 15,7 m/s.)\n"
     "• Charx toshi 5 s da ω₀ = 0 dan 50 rad/s gacha tekis tezlashdi. ε va burilish burchagi qancha? (Javob: 10 rad/s², 125 rad.)",
     "• В каких единицах измеряют угол поворота? Сколько градусов в 1 рад? (≈ 57,3°.)\n"
     "• Как связаны угловая скорость и частота вращения?\n"
     "• Почему все точки тела имеют одну ω, но разную линейную скорость?\n"
     "• Объясните правило буравчика. Когда ε направлено против ω?\n"
     "• Какова скорость точки на краю шкива радиусом 0,1 м при 1500 об/мин? (Ответ: ≈ 15,7 м/с.)\n"
     "• Точильный круг за 5 с равномерно разогнался от 0 до 50 рад/с. Каковы ε и угол поворота? (Ответ: 10 рад/с², 125 рад.)",
     "• In what unit is the angle of rotation measured? How many degrees is 1 rad? (≈ 57.3°.)\n"
     "• How are angular velocity and rotation frequency linked?\n"
     "• Why do all points of a body share one ω but have different linear speeds?\n"
     "• Explain the screw rule. When does ε point against ω?\n"
     "• What is the speed of a point on the rim of a 0.1 m pulley at 1500 rpm? (Answer: ≈ 15.7 m/s.)\n"
     "• A grinding wheel speeds up evenly from 0 to 50 rad/s in 5 s. What are ε and the angle turned? (Answer: 10 rad/s², 125 rad.)")),
]
