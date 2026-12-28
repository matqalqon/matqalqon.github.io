# M2 Egri chiziqli harakat: the department's presentation "1-mavzu Mexanika" (slides 22-26: rotation, a_n and a_t) and the short theory.
from content.physics.base import L, IMG
from content.physics.th import OLD
from content.physics.th.kin import cap

TH = [
  (L("Dars rejasi (80 daqiqa)", "План занятия (80 минут)", "Class plan (80 minutes)"),
   L("Mavzu: egri chiziqli harakat, normal va tangensial tezlanish.\n"
     "• Takrorlash (10 daqiqa): oniy tezlik va tezlanish, ular vektor ekani.\n"
     "• 1-savol (20 daqiqa): egri chiziqli harakatda tezlik yo'nalishi, egrilik radiusi.\n"
     "• 2-savol (25 daqiqa): tezlanishni ikki tashkil etuvchiga ajratish: normal aₙ = v²/R va tangensial aτ = dv/dt; to'liq tezlanish.\n"
     "• 3-savol (10 daqiqa): gorizontga burchak ostida otilgan jism — egri chiziqli harakatning eng muhim misoli.\n"
     "• Animatsiya, misollar va test (15 daqiqa).",
     "Тема: криволинейное движение, нормальное и тангенциальное ускорения.\n"
     "• Повторение (10 минут): мгновенная скорость и ускорение как векторы.\n"
     "• Вопрос 1 (20 минут): направление скорости при криволинейном движении, радиус кривизны.\n"
     "• Вопрос 2 (25 минут): разложение ускорения на нормальное aₙ = v²/R и тангенциальное aτ = dv/dt; полное ускорение.\n"
     "• Вопрос 3 (10 минут): тело, брошенное под углом к горизонту, — главный пример криволинейного движения.\n"
     "• Анимация, примеры и тест (15 минут).",
     "Topic: curvilinear motion, normal and tangential acceleration.\n"
     "• Review (10 minutes): instantaneous velocity and acceleration as vectors.\n"
     "• Question 1 (20 minutes): the direction of velocity on a curve, the radius of curvature.\n"
     "• Question 2 (25 minutes): splitting acceleration into normal aₙ = v²/R and tangential aτ = dv/dt; the total acceleration.\n"
     "• Question 3 (10 minutes): a body thrown at an angle to the horizon, the main example of curvilinear motion.\n"
     "• Animation, worked examples and test (15 minutes).")),
  OLD(0),
  OLD(1),
  OLD(2, IMG('curv_an', cap("chiziqli va burchak kattaliklar bog'lanishi: aₙ = v²/r = ω²r, aτ = εr", "связь линейных и угловых величин: aₙ = v²/r = ω²r, aτ = εr", "linear and angular quantities: aₙ = v²/r = ω²r, aτ = εr"))),
  OLD(3),
  OLD(4),
  (L("Gorizontga burchak ostida otilgan jism", "Тело, брошенное под углом к горизонту", "A body thrown at an angle to the horizon"),
   L("Havo qarshiligi hisobga olinmasa, jism faqat og'irlik kuchi ta'sirida, a = g (pastga) tezlanish bilan harakatlanadi. Harakatni ikki "
     "to'g'ri chiziqli harakatga ajratish mumkin:\n"
     "• gorizontal: vₓ = v₀cosα = const, x = v₀cosα·t (tekis harakat);\n"
     "• vertikal: vy = v₀sinα − gt, y = v₀sinα·t − gt²/2 (tekis sekinlanuvchan, keyin tezlanuvchan).\n"
     "Natijada trayektoriya parabola. Uchish vaqti t = 2v₀sinα / g, ko'tarilish balandligi H = v₀²sin²α / (2g), uchish uzoqligi "
     "L = v₀²sin2α / g; u α = 45° da eng katta.\n"
     "Trayektoriyaning har bir nuqtasida g ni ikki qismga ajratamiz: tezlikka perpendikulyar qismi aₙ yo'nalishni o'zgartiradi, "
     "tezlik bo'ylab qismi aτ tezlik modulini o'zgartiradi. Eng yuqori nuqtada aτ = 0, aₙ = g, egrilik radiusi R = vₓ²/g.",
     "Без учёта сопротивления воздуха тело движется только под действием силы тяжести с ускорением a = g (вниз). Движение раскладывается "
     "на два прямолинейных:\n"
     "• горизонтальное: vₓ = v₀cosα = const, x = v₀cosα·t (равномерное);\n"
     "• вертикальное: vy = v₀sinα − gt, y = v₀sinα·t − gt²/2 (сначала равнозамедленное, затем равноускоренное).\n"
     "Траектория — парабола. Время полёта t = 2v₀sinα / g, высота подъёма H = v₀²sin²α / (2g), дальность L = v₀²sin2α / g; она "
     "наибольшая при α = 45°.\n"
     "В каждой точке траектории g раскладывается на две части: перпендикулярная скорости aₙ поворачивает скорость, направленная вдоль "
     "скорости aτ меняет её модуль. В верхней точке aτ = 0, aₙ = g, радиус кривизны R = vₓ²/g.",
     "Ignoring air resistance, the body moves under gravity alone with a = g (downward). The motion splits into two straight-line motions:\n"
     "• horizontal: vₓ = v₀cosα = const, x = v₀cosα·t (uniform);\n"
     "• vertical: vy = v₀sinα − gt, y = v₀sinα·t − gt²/2 (first slowing, then speeding up).\n"
     "The trajectory is a parabola. Flight time t = 2v₀sinα / g, height H = v₀²sin²α / (2g), range L = v₀²sin2α / g, largest at α = 45°.\n"
     "At every point g splits into two parts: the part perpendicular to the velocity, aₙ, turns it; the part along the velocity, aτ, "
     "changes its size. At the top aτ = 0, aₙ = g and the radius of curvature is R = vₓ²/g.")),
  (L("Texnikada: burilish va xavfsizlik", "В технике: повороты и безопасность", "In engineering: turns and safety"),
   L("Normal tezlanishni har bir burilishda his qilamiz. Avtomobil R = 50 m radiusli burilishdan v = 20 m/s (72 km/soat) tezlikda "
     "o'tsa, aₙ = v²/R = 400 / 50 = 8 m/s², ya'ni deyarli g ga teng; shina va yo'l orasidagi ishqalanish bunga yetmasa, mashina "
     "chetga chiqib ketadi. Shuning uchun burilishlarda tezlik cheklanadi va yo'l ichkariga qiya quriladi.\n"
     "Temir yo'l va avtomagistral loyihalashda to'g'ri chiziqdan aylana yoyiga birdaniga o'tilmaydi: orada egrilik radiusi asta-sekin "
     "kamayadigan o'tish egri chizig'i (klotoida) qo'yiladi, shunda aₙ sakrab emas, bir tekis o'sadi.\n"
     "Sun'iy yo'ldosh ham egri chiziqli harakat qiladi: orbitada uning normal tezlanishi shu balandlikdagi erkin tushish tezlanishiga teng.",
     "Нормальное ускорение мы чувствуем на каждом повороте. Если автомобиль проходит поворот радиусом R = 50 м со скоростью v = 20 м/с "
     "(72 км/ч), то aₙ = v²/R = 400 / 50 = 8 м/с², почти g; если трения шин о дорогу не хватает, машину выносит с дороги. Поэтому на "
     "поворотах ограничивают скорость и делают уклон дороги внутрь.\n"
     "В проектировании железных дорог и автомагистралей от прямой к дуге окружности не переходят сразу: между ними ставят переходную "
     "кривую (клотоиду) с плавно уменьшающимся радиусом, чтобы aₙ росло равномерно, без скачка.\n"
     "Спутник тоже движется по кривой: на орбите его нормальное ускорение равно ускорению свободного падения на этой высоте.",
     "We feel normal acceleration on every turn. A car taking a bend of radius R = 50 m at v = 20 m/s (72 km/h) has aₙ = v²/R = "
     "400 / 50 = 8 m/s², almost g; if friction between tyres and road is not enough, the car leaves the road. That is why bends have "
     "speed limits and the road is banked inward.\n"
     "Railways and motorways never go straight from a line into a circular arc: a transition curve (clothoid) whose radius shrinks "
     "gradually is put between them, so aₙ grows smoothly instead of jumping.\n"
     "A satellite moves on a curve too: in orbit its normal acceleration equals the free-fall acceleration at that height.")),
  (L("Nazorat savollari", "Контрольные вопросы", "Review questions"),
   L("• Egri chiziqli harakatda tezlik qayerga yo'nalgan? Nega bu harakat doim tezlanuvchan?\n"
     "• Egrilik radiusi nima? To'g'ri chiziq uchun u nimaga teng?\n"
     "• Normal va tangensial tezlanish nimani o'zgartiradi?\n"
     "• Aylana bo'ylab tekis harakatda aτ va aₙ nimaga teng?\n"
     "• aₙ = 3 m/s², aτ = 4 m/s² bo'lsa, to'liq tezlanish qancha? (Javob: 5 m/s².)\n"
     "• Qaysi otish burchagida uchish uzoqligi eng katta? Nima uchun 30° va 60° da uzoqlik bir xil?\n"
     "• R = 100 m burilishda aₙ 5 m/s² dan oshmasligi uchun tezlik qancha bo'lishi kerak? (Javob: v ≤ 22,4 m/s.)",
     "• Куда направлена скорость при криволинейном движении? Почему такое движение всегда ускоренное?\n"
     "• Что такое радиус кривизны? Чему он равен для прямой?\n"
     "• Что меняют нормальное и тангенциальное ускорения?\n"
     "• Чему равны aτ и aₙ при равномерном движении по окружности?\n"
     "• Если aₙ = 3 м/с², aτ = 4 м/с², каково полное ускорение? (Ответ: 5 м/с².)\n"
     "• При каком угле бросания дальность наибольшая? Почему при 30° и 60° дальность одинакова?\n"
     "• Какой должна быть скорость, чтобы на повороте R = 100 м aₙ не превышало 5 м/с²? (Ответ: v ≤ 22,4 м/с.)",
     "• Where does the velocity point in curvilinear motion? Why is such motion always accelerated?\n"
     "• What is the radius of curvature? What is it for a straight line?\n"
     "• What do the normal and tangential accelerations change?\n"
     "• What are aτ and aₙ in uniform circular motion?\n"
     "• If aₙ = 3 m/s² and aτ = 4 m/s², what is the total acceleration? (Answer: 5 m/s².)\n"
     "• Which launch angle gives the longest range? Why are the ranges at 30° and 60° equal?\n"
     "• How fast may a car go on a bend R = 100 m if aₙ must not exceed 5 m/s²? (Answer: v ≤ 22.4 m/s.)")),
]
