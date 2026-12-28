# M1 Kinematika: the department's presentation "1-mavzu Mexanika" (slides 3-21) with its figures, and the lecture's short theory.
from content.physics.base import L, IMG
from content.physics.th import OLD

TP = ("O'qituvchi taqdimotidan", "Из презентации преподавателя", "From the teacher's presentation")


def cap(uz, ru, en):
    return L(f"{TP[0]}: {uz}", f"{TP[1]}: {ru}", f"{TP[2]}: {en}")


TH = [
  (L("Dars rejasi (80 daqiqa)", "План занятия (80 минут)", "Class plan (80 minutes)"),
   L("Mavzu: fizika fani, mexanika va moddiy nuqta kinematikasi.\n"
     "• Kirish (10 daqiqa): fizika nimani o'rganadi, muhandis uchun ahamiyati, kursning tuzilishi.\n"
     "• 1-savol (15 daqiqa): mexanika bo'limlari, klassik, relyativistik va kvant mexanikasi; SI birliklari.\n"
     "• 2-savol (20 daqiqa): sanoq tizimi, Dekart va sferik koordinatalar, radius-vektor, moddiy nuqta.\n"
     "• 3-savol (20 daqiqa): trayektoriya, yo'l, ko'chish; tezlik va tezlanish; tekis va tekis o'zgaruvchan harakat grafiklari.\n"
     "• Animatsiya, misollar va test (15 daqiqa).",
     "Тема: предмет физики, механика и кинематика материальной точки.\n"
     "• Введение (10 минут): что изучает физика, её значение для инженера, структура курса.\n"
     "• Вопрос 1 (15 минут): разделы механики; классическая, релятивистская и квантовая механика; единицы СИ.\n"
     "• Вопрос 2 (20 минут): система отсчёта, декартовы и сферические координаты, радиус-вектор, материальная точка.\n"
     "• Вопрос 3 (20 минут): траектория, путь, перемещение; скорость и ускорение; графики равномерного и равнопеременного движения.\n"
     "• Анимация, примеры и тест (15 минут).",
     "Topic: what physics is, mechanics and the kinematics of a material point.\n"
     "• Introduction (10 minutes): what physics studies, why it matters to an engineer, how the course is built.\n"
     "• Question 1 (15 minutes): the branches of mechanics; classical, relativistic and quantum mechanics; SI units.\n"
     "• Question 2 (20 minutes): frame of reference, Cartesian and spherical coordinates, the radius vector, the material point.\n"
     "• Question 3 (20 minutes): trajectory, path length, displacement; velocity and acceleration; graphs of uniform and uniformly changing motion.\n"
     "• Animation, worked examples and test (15 minutes).")),

  (L("Fizika fani va uning amaliy ahamiyati", "Предмет физики и его практическое значение", "What physics is and why it is useful"),
   L("Taqdimotdagi ta'rif: fizika — tabiat hodisalarining oddiy va umumiy qonuniyatlarini, moddalarning tuzilishi va xususiyatlarini, "
     "ularning harakati qonuniyatlarini o'rgatuvchi fan.\n"
     "Fizikadan o'sib chiqqan texnika sohalari: elektrotexnika, radioelektronika, mikroelektronika, nanotexnologiya, energetika va "
     "quyosh energetikasi, telekommunikatsiya va radioaloqa, mashina va mexanizmlar nazariyasi.\n"
     "Kursning vazifalari (taqdimotdan):\n"
     "• bo'lajak muhandisga texnikaga oid ma'lumotlar oqimida yo'l topishga yordam beradigan nazariy asos yaratish;\n"
     "• muhandislik masalalarini yechishda kerak bo'ladigan aniq fizik masalalarni yechish ko'nikmasini berish;\n"
     "• ilmiy fikrlashni, ayniqsa fizik tushuncha va qonunlarning qo'llanish chegaralarini to'g'ri tushunishni shakllantirish.",
     "Определение из презентации: физика — наука о простейших и самых общих закономерностях явлений природы, о строении и свойствах "
     "веществ и законах их движения.\n"
     "Области техники, выросшие из физики: электротехника, радиоэлектроника, микроэлектроника, нанотехнологии, энергетика и солнечная "
     "энергетика, телекоммуникации и радиосвязь, теория машин и механизмов.\n"
     "Задачи курса (из презентации):\n"
     "• дать будущему инженеру теоретическую основу, чтобы ориентироваться в потоке технической информации;\n"
     "• научить решать конкретные физические задачи, нужные в инженерной практике;\n"
     "• сформировать научное мышление, прежде всего понимание границ применимости физических понятий и законов.",
     "The presentation's definition: physics is the science of the simplest and most general laws of natural phenomena, of the "
     "structure and properties of matter and the laws of its motion.\n"
     "Fields of engineering that grew out of physics: electrical engineering, radio electronics, microelectronics, nanotechnology, "
     "power engineering and solar energy, telecommunications and radio, the theory of machines and mechanisms.\n"
     "The aims of the course (from the presentation):\n"
     "• give the future engineer a theoretical base for finding their way in the flow of technical information;\n"
     "• teach the skill of solving concrete physics problems that engineering work needs;\n"
     "• build scientific thinking, above all a correct sense of where each physical concept and law applies."),
   IMG('kin_soha', cap("fizika va undan o'sib chiqqan texnika sohalari", "физика и выросшие из неё области техники", "physics and the fields of engineering that grew out of it"))),

  OLD(0),

  (L("Mexanika va uning bo'limlari", "Механика и её разделы", "Mechanics and its parts"),
   L("Mexanika — mexanik harakat va jismlarning o'zaro ta'sir qonuniyatlarini o'rganuvchi fizika bo'limi. Uning uchta qismi bor:\n"
     "• kinematika — harakatni uning sabablariga e'tibor bermay tavsiflaydi (qayerda, qanday tezlikda);\n"
     "• dinamika — harakatni uni yuzaga keltiruvchi sabablar, ya'ni kuchlar bilan birga o'rganadi;\n"
     "• statika — jismlar tizimining muvozanat shartlarini o'rganadi.\n"
     "Qo'llanish chegarasi bo'yicha: klassik (Nyuton) mexanikasi yorug'lik tezligidan (c ≈ 3·10⁸ m/s) ancha kichik tezlikli (v ≪ c) "
     "makroskopik jismlar uchun to'g'ri. Yorug'lik tezligiga yaqin tezliklarni A. Eynshteynning nisbiylik nazariyasiga (1905, 1915) "
     "asoslangan relyativistik mexanika o'rganadi. Molekula, atom va elementar zarralarni kvant mexanikasi tavsiflaydi; "
     "uning boshlanishi M. Plankning 1900-yildagi issiqlik nurlanishi haqidagi ma'ruzasi hisoblanadi.",
     "Механика — раздел физики о механическом движении и взаимодействии тел. В ней три части:\n"
     "• кинематика описывает движение, не рассматривая его причин (где тело, с какой скоростью);\n"
     "• динамика изучает движение вместе с его причинами — силами;\n"
     "• статика изучает условия равновесия системы тел.\n"
     "По границам применимости: классическая (ньютонова) механика верна для макроскопических тел со скоростями намного меньше "
     "скорости света (v ≪ c, c ≈ 3·10⁸ м/с). Скорости, близкие к скорости света, описывает релятивистская механика, основанная на теории "
     "относительности А. Эйнштейна (1905, 1915). Молекулы, атомы и элементарные частицы описывает квантовая механика; её началом "
     "считают доклад М. Планка о тепловом излучении в 1900 году.",
     "Mechanics is the branch of physics about mechanical motion and how bodies act on each other. It has three parts:\n"
     "• kinematics describes motion without asking what causes it (where a body is, how fast it moves);\n"
     "• dynamics studies motion together with its causes, the forces;\n"
     "• statics studies when a system of bodies is in equilibrium.\n"
     "By where it applies: classical (Newtonian) mechanics holds for macroscopic bodies moving much slower than light (v ≪ c, "
     "c ≈ 3·10⁸ m/s). Speeds close to light are the field of relativistic mechanics, built on A. Einstein's theory of relativity "
     "(1905, 1915). Molecules, atoms and elementary particles are described by quantum mechanics, usually dated from M. Planck's "
     "1900 lecture on thermal radiation.")),

  OLD(1),
  OLD(2),
  OLD(3),

  (L("Dekart va sferik koordinatalar. Radius-vektor", "Декартовы и сферические координаты. Радиус-вектор", "Cartesian and spherical coordinates. The radius vector"),
   L("Tanlangan sanoq tizimida har bir M nuqtaning o'rni uchta x, y, z koordinata bilan beriladi. Koordinata boshidan M nuqtagacha "
     "yo'naltirilgan kesma radius-vektor r deyiladi: r = x·i + y·j + z·k, uning uzunligi r = √(x² + y² + z²).\n"
     "Ba'zi masalalarda (aylanish, sferik to'lqin, sayyora orbitasi) sferik koordinatalar qulay: r — masofa, θ — z o'qidan og'ish "
     "burchagi, φ — xy tekisligidagi burchak.\n"
     "• Sferikdan Dekartga: x = r·sinθ·cosφ, y = r·sinθ·sinφ, z = r·cosθ.\n"
     "• Dekartdan sferikka: r = √(x² + y² + z²), cosθ = z / √(x² + y² + z²), tgφ = y / x.",
     "В выбранной системе отсчёта положение каждой точки M задают три координаты x, y, z. Направленный отрезок от начала координат "
     "до точки M называется радиус-вектором r: r = x·i + y·j + z·k, его длина r = √(x² + y² + z²).\n"
     "В некоторых задачах (вращение, сферическая волна, орбита планеты) удобны сферические координаты: r — расстояние, θ — угол от оси z, "
     "φ — угол в плоскости xy.\n"
     "• Из сферических в декартовы: x = r·sinθ·cosφ, y = r·sinθ·sinφ, z = r·cosθ.\n"
     "• Из декартовых в сферические: r = √(x² + y² + z²), cosθ = z / √(x² + y² + z²), tgφ = y / x.",
     "In the chosen frame the position of every point M is given by three coordinates x, y, z. The directed segment from the origin "
     "to M is the radius vector r: r = x·i + y·j + z·k, with length r = √(x² + y² + z²).\n"
     "Some problems (rotation, a spherical wave, a planet's orbit) are easier in spherical coordinates: r is the distance, θ the angle "
     "from the z axis, φ the angle in the xy plane.\n"
     "• Spherical to Cartesian: x = r·sinθ·cosφ, y = r·sinθ·sinφ, z = r·cosθ.\n"
     "• Cartesian to spherical: r = √(x² + y² + z²), cosθ = z / √(x² + y² + z²), tanφ = y / x."),
   IMG('kin_dekart', cap("Dekart koordinatalar tizimi, M nuqta va uning radius-vektori", "декартова система координат, точка M и её радиус-вектор", "the Cartesian system, a point M and its radius vector"))),

  OLD(4),

  (L("Vektor va skalyar kattaliklar", "Векторные и скалярные величины", "Vector and scalar quantities"),
   L("Taqdimotga ko'ra fizik kattaliklar ikki xil bo'ladi:\n"
     "• vektor kattaliklar son qiymatidan tashqari yo'nalishga ham ega: ko'chish, tezlik, tezlanish, kuch, impuls;\n"
     "• skalyar kattaliklar faqat son qiymat bilan beriladi: vaqt, massa, yo'l, energiya, harorat.\n"
     "Vektorlar parallelogramm (yoki uchburchak) qoidasi bilan qo'shiladi, shuning uchun 3 m va 4 m ko'chishlarning yig'indisi 1 m dan "
     "7 m gacha bo'lishi mumkin: ular perpendikulyar bo'lsa, natija √(3² + 4²) = 5 m.\n"
     "Trayektoriya shakliga ko'ra harakat ikki turga bo'linadi: to'g'ri chiziqli va egri chiziqli.",
     "По презентации физические величины бывают двух видов:\n"
     "• векторные имеют кроме численного значения ещё и направление: перемещение, скорость, ускорение, сила, импульс;\n"
     "• скалярные задаются только числом: время, масса, путь, энергия, температура.\n"
     "Векторы складываются по правилу параллелограмма (или треугольника), поэтому сумма перемещений 3 м и 4 м может быть от 1 м до 7 м; "
     "если они перпендикулярны, получается √(3² + 4²) = 5 м.\n"
     "По форме траектории движение бывает прямолинейным и криволинейным.",
     "The presentation divides physical quantities into two kinds:\n"
     "• vectors have a direction as well as a size: displacement, velocity, acceleration, force, momentum;\n"
     "• scalars are given by a number alone: time, mass, path length, energy, temperature.\n"
     "Vectors add by the parallelogram (or triangle) rule, so displacements of 3 m and 4 m can add up to anything from 1 m to 7 m; "
     "at right angles the result is √(3² + 4²) = 5 m.\n"
     "By the shape of the trajectory, motion is either rectilinear or curvilinear.")),

  OLD(5, IMG('kin_kochish', cap("ko'chish Δr = r₂ − r₁ va bosib o'tilgan yo'l ΔS", "перемещение Δr = r₂ − r₁ и пройденный путь ΔS", "displacement Δr = r₂ − r₁ and the path length ΔS"))),

  (L("Oniy tezlik va oniy tezlanish", "Мгновенная скорость и мгновенное ускорение", "Instantaneous velocity and acceleration"),
   L("Tezlik — birlik vaqtdagi ko'chish. Juda kichik vaqt oralig'ida olingan nisbat oniy tezlikni beradi:\n"
     "v = lim (Δr / Δt) = dr/dt, Δt → 0. Uning moduli v = lim (ΔS / Δt) = dS/dt, ya'ni oniy tezlik moduli yo'lning vaqt bo'yicha hosilasi.\n"
     "Tezlanish — tezlikning birlik vaqtdagi o'zgarishi: a = lim (Δv / Δt) = dv/dt = d²r/dt². Taqdimotdagi ta'rifga ko'ra u tezlikdan vaqt "
     "bo'yicha olingan birinchi tartibli yoki radius-vektordan olingan ikkinchi tartibli hosilaga teng.\n"
     "Birliklari: tezlik m/s, tezlanish m/s². Misol: x = 3t² (m) bo'lsa, v = 6t, a = 6 m/s²; t = 2 s da v = 12 m/s.",
     "Скорость — перемещение за единицу времени. Отношение, взятое за очень малый промежуток, даёт мгновенную скорость:\n"
     "v = lim (Δr / Δt) = dr/dt, Δt → 0. Её модуль v = lim (ΔS / Δt) = dS/dt, то есть модуль мгновенной скорости — производная пути по времени.\n"
     "Ускорение — изменение скорости за единицу времени: a = lim (Δv / Δt) = dv/dt = d²r/dt². По определению из презентации это первая "
     "производная скорости или вторая производная радиус-вектора по времени.\n"
     "Единицы: скорость м/с, ускорение м/с². Пример: если x = 3t² (м), то v = 6t, a = 6 м/с²; при t = 2 с v = 12 м/с.",
     "Velocity is displacement per unit time. Taking the ratio over a very short interval gives the instantaneous velocity:\n"
     "v = lim (Δr / Δt) = dr/dt as Δt → 0. Its size is v = lim (ΔS / Δt) = dS/dt: the instantaneous speed is the time derivative of the path length.\n"
     "Acceleration is the change of velocity per unit time: a = lim (Δv / Δt) = dv/dt = d²r/dt². In the presentation's words it is the "
     "first derivative of velocity, or the second derivative of the radius vector, with respect to time.\n"
     "Units: velocity m/s, acceleration m/s². Example: if x = 3t² (m), then v = 6t and a = 6 m/s²; at t = 2 s, v = 12 m/s.")),

  OLD(6, IMG('kin_tekis', cap("tekis harakat: S(t) to'g'ri chiziqlar (v₃ > v₂ > v₁) va v = const", "равномерное движение: прямые S(t) (v₃ > v₂ > v₁) и v = const", "uniform motion: straight lines S(t) (v₃ > v₂ > v₁) and v = const"))),
  OLD(7, IMG('kin_tezl', cap("tekis o'zgaruvchan harakat: v(t) va a(t) grafiklari (a > 0, a = 0, a < 0)", "равнопеременное движение: графики v(t) и a(t) (a > 0, a = 0, a < 0)", "uniformly changing motion: graphs of v(t) and a(t) (a > 0, a = 0, a < 0)"))),

  (L("Tekis tezlanuvchan va tekis sekinlanuvchan harakat tenglamalari", "Уравнения равноускоренного и равнозамедленного движения", "Equations of uniformly accelerated and decelerated motion"),
   L("Tekis tezlanuvchan harakat (a > 0):\n"
     "• v = v₀ + at;  S = v₀t + at²/2;  2aS = v² − v₀².\n"
     "Tekis sekinlanuvchan harakat (tormozlanish, a — tezlanish moduli):\n"
     "• v = v₀ − at;  S = v₀t − at²/2;  −2aS = v² − v₀².\n"
     "S(t) grafigi: a > 0 da parabola yuqoriga egiladi, a = 0 da to'g'ri chiziq, a < 0 da pastga egiladi.\n"
     "Misol: 20 m/s tezlikdagi avtomobil 5 m/s² sekinlanish bilan to'xtasa, tormoz yo'li S = v₀² / (2a) = 400 / 10 = 40 m, "
     "vaqti t = v₀ / a = 4 s. Tezlik ikki marta oshsa, tormoz yo'li to'rt marta uzayadi — yo'l harakati qoidalaridagi tezlik "
     "cheklovlari shunga asoslangan.",
     "Равноускоренное движение (a > 0):\n"
     "• v = v₀ + at;  S = v₀t + at²/2;  2aS = v² − v₀².\n"
     "Равнозамедленное движение (торможение, a — модуль ускорения):\n"
     "• v = v₀ − at;  S = v₀t − at²/2;  −2aS = v² − v₀².\n"
     "График S(t): при a > 0 парабола загибается вверх, при a = 0 это прямая, при a < 0 загибается вниз.\n"
     "Пример: автомобиль со скоростью 20 м/с тормозит с ускорением 5 м/с²; тормозной путь S = v₀² / (2a) = 400 / 10 = 40 м, "
     "время t = v₀ / a = 4 с. При вдвое большей скорости тормозной путь в четыре раза длиннее — на этом основаны ограничения "
     "скорости в правилах дорожного движения.",
     "Uniformly accelerated motion (a > 0):\n"
     "• v = v₀ + at;  S = v₀t + at²/2;  2aS = v² − v₀².\n"
     "Uniformly decelerated motion (braking, a is the size of the acceleration):\n"
     "• v = v₀ − at;  S = v₀t − at²/2;  −2aS = v² − v₀².\n"
     "The S(t) graph bends upward for a > 0, is a straight line for a = 0 and bends downward for a < 0.\n"
     "Example: a car at 20 m/s brakes at 5 m/s²; its stopping distance is S = v₀² / (2a) = 400 / 10 = 40 m and the time t = v₀ / a = 4 s. "
     "At twice the speed the stopping distance is four times longer, which is why traffic rules limit speed."),
   IMG('kin_tenglama', cap("tenglamalar va S(t) grafigi", "уравнения и график S(t)", "the equations and the S(t) graph"))),

  (L("Nazorat savollari", "Контрольные вопросы", "Review questions"),
   L("• Fizika va mexanika nimani o'rganadi? Kinematika dinamikadan nima bilan farq qiladi?\n"
     "• Klassik mexanika qachon to'g'ri bo'lmay qoladi?\n"
     "• Sanoq tizimi nimalardan iborat? Nima uchun harakat nisbiy?\n"
     "• Radius-vektor nima? x = 3 m, y = 4 m, z = 0 bo'lsa, r nechaga teng?\n"
     "• Yo'l va ko'chish qachon teng bo'ladi?\n"
     "• Oniy tezlik qanday hosila? Tezlanish-chi?\n"
     "• v(t) grafigi ostidagi yuza nimani bildiradi?\n"
     "• 72 km/soat tezlikdagi avtomobil 4 m/s² sekinlanish bilan qancha yo'lda to'xtaydi? (Javob: 50 m.)",
     "• Что изучают физика и механика? Чем кинематика отличается от динамики?\n"
     "• Когда классическая механика перестаёт быть верной?\n"
     "• Из чего состоит система отсчёта? Почему движение относительно?\n"
     "• Что такое радиус-вектор? Чему равно r при x = 3 м, y = 4 м, z = 0?\n"
     "• Когда путь равен модулю перемещения?\n"
     "• Какой производной является мгновенная скорость? А ускорение?\n"
     "• Что означает площадь под графиком v(t)?\n"
     "• На каком пути остановится автомобиль, едущий 72 км/ч, при торможении 4 м/с²? (Ответ: 50 м.)",
     "• What do physics and mechanics study? How does kinematics differ from dynamics?\n"
     "• When does classical mechanics stop being correct?\n"
     "• What makes up a frame of reference? Why is motion relative?\n"
     "• What is a radius vector? What is r when x = 3 m, y = 4 m, z = 0?\n"
     "• When is the path length equal to the size of the displacement?\n"
     "• Which derivative is the instantaneous velocity? And the acceleration?\n"
     "• What does the area under a v(t) graph mean?\n"
     "• How far does a car at 72 km/h travel while braking at 4 m/s²? (Answer: 50 m.)")),
]
