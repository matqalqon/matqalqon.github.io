# M12 Izojarayonlar: the department's presentation "Molekulyar fizika" (slides 13-16: Clapeyron, Dalton, isothermal, isobaric,
# isochoric) and the lecture's short theory (heat capacity, the first law in each process, adiabatic).
from content.physics.base import L, IMG
from content.physics.th import OLD
from content.physics.th.kin import cap

TH = [
  (L("Dars rejasi (80 daqiqa)", "План занятия (80 минут)", "Class plan (80 minutes)"),
   L("Mavzu: gaz qonunlari va izojarayonlarda termodinamikaning birinchi qonuni.\n"
     "• Takrorlash (10 daqiqa): Mendeleyev–Klapeyron tenglamasi, ichki energiya, termodinamikaning birinchi qonuni Q = ΔU + A.\n"
     "• 1-savol (15 daqiqa): Klapeyron tenglamasi, Dalton qonuni; gazning issiqlik sig'imi.\n"
     "• 2-savol (30 daqiqa): izotermik (Boyl–Mariott), izobarik (Gey-Lyussak) va izoxorik (Sharl) jarayonlar: qonun, grafiklar, ish va issiqlik.\n"
     "• 3-savol (10 daqiqa): adiabatik jarayon, Puasson tenglamasi.\n"
     "• Animatsiya, misollar va test (15 daqiqa).",
     "Тема: газовые законы и первое начало термодинамики в изопроцессах.\n"
     "• Повторение (10 минут): уравнение Менделеева–Клапейрона, внутренняя энергия, первое начало Q = ΔU + A.\n"
     "• Вопрос 1 (15 минут): уравнение Клапейрона, закон Дальтона; теплоёмкость газа.\n"
     "• Вопрос 2 (30 минут): изотермический (Бойль–Мариотт), изобарный (Гей-Люссак) и изохорный (Шарль) процессы: закон, графики, работа и теплота.\n"
     "• Вопрос 3 (10 минут): адиабатный процесс, уравнение Пуассона.\n"
     "• Анимация, примеры и тест (15 минут).",
     "Topic: the gas laws and the first law of thermodynamics in isoprocesses.\n"
     "• Review (10 minutes): the Mendeleev–Clapeyron equation, internal energy, the first law Q = ΔU + A.\n"
     "• Question 1 (15 minutes): Clapeyron's equation, Dalton's law; the heat capacity of a gas.\n"
     "• Question 2 (30 minutes): isothermal (Boyle–Mariotte), isobaric (Gay-Lussac) and isochoric (Charles) processes: the law, graphs, work and heat.\n"
     "• Question 3 (10 minutes): the adiabatic process, Poisson's equation.\n"
     "• Animation, worked examples and test (15 minutes).")),
  (L("Klapeyron tenglamasi va Dalton qonuni", "Уравнение Клапейрона и закон Дальтона", "Clapeyron's equation and Dalton's law"),
   L("Massasi o'zgarmas (m = const) gaz bir holatdan (p₁, V₁, T₁) ikkinchisiga (p₂, V₂, T₂) o'tsa, har bir holat uchun pV = (m/M)RT "
     "yoziladi, va ularni bo'lsak:\n"
     "p₁V₁/T₁ = p₂V₂/T₂, ya'ni pV/T = const — Klapeyron tenglamasi (taqdimotdan). U ideal gaz holat parametrlarining bog'lanishini beradi.\n"
     "Gazlar aralashmasi: taqdimotga ko'ra har bir gaz idishda boshqa gazlar yo'qdek tarqaladi; uning bosimi parsial bosim deyiladi. "
     "Dalton qonuni: aralashma bosimi parsial bosimlar yig'indisiga teng: p = p₁ + p₂ + p₃ + …\n"
     "Misol: havoda azot ≈ 78%, kislorod ≈ 21% (hajm bo'yicha); 101 kPa da kislorodning parsial bosimi ≈ 21 kPa. Tog'da umumiy bosim "
     "kamaygani uchun kislorod parsial bosimi ham kamayadi — nafas olish qiyinlashadi.",
     "Если газ постоянной массы (m = const) переходит из состояния (p₁, V₁, T₁) в (p₂, V₂, T₂), для каждого пишут pV = (m/M)RT и делят:\n"
     "p₁V₁/T₁ = p₂V₂/T₂, то есть pV/T = const — уравнение Клапейрона (из презентации). Оно связывает параметры состояния идеального газа.\n"
     "Смесь газов: по презентации каждый газ распространяется по сосуду так, будто других газов нет; его давление называется парциальным. "
     "Закон Дальтона: давление смеси равно сумме парциальных давлений: p = p₁ + p₂ + p₃ + …\n"
     "Пример: в воздухе азота ≈ 78%, кислорода ≈ 21% (по объёму); при 101 кПа парциальное давление кислорода ≈ 21 кПа. В горах общее давление "
     "ниже, поэтому ниже и парциальное давление кислорода — дышать труднее.",
     "When a fixed mass of gas (m = const) goes from a state (p₁, V₁, T₁) to (p₂, V₂, T₂), write pV = (m/M)RT for each and divide:\n"
     "p₁V₁/T₁ = p₂V₂/T₂, that is pV/T = const, Clapeyron's equation (from the presentation). It links the state parameters of an ideal gas.\n"
     "Gas mixtures: the presentation says each gas spreads through the vessel as if the others were not there; its pressure is the "
     "partial pressure. Dalton's law: the pressure of a mixture is the sum of the partial pressures: p = p₁ + p₂ + p₃ + …\n"
     "Example: air is ≈ 78% nitrogen and ≈ 21% oxygen by volume; at 101 kPa the partial pressure of oxygen is ≈ 21 kPa. In the mountains "
     "the total pressure is lower, so is the oxygen's partial pressure, and breathing is harder."),
   IMG('iso_klapeyron', cap("Klapeyron tenglamasi, Dalton qonuni va ikki idishdagi gazlar aralashmasi", "уравнение Клапейрона, закон Дальтона и смесь газов из двух сосудов", "Clapeyron's equation, Dalton's law and mixing gases from two vessels"))),
  OLD(0),
  (L("Izotermik jarayon: Boyl–Mariott qonuni", "Изотермический процесс: закон Бойля–Мариотта", "The isothermal process: the Boyle–Mariotte law"),
   L("Taqdimotdagi ta'rif: berilgan gaz massasining uchta parametridan (p, V, T) bittasi o'zgarmas qolganda ikkita parametr orasidagi "
     "bog'lanishlar gaz qonunlari, jarayonlar esa izojarayonlar deyiladi. Uch xil izojarayon bor: izotermik (T = const), izobarik "
     "(p = const), izoxorik (V = const). Eslatma: barcha izojarayonlarda gaz massasi o'zgarmas (m = const).\n"
     "Izotermik jarayon qonuni tajribada ingliz fizigi R. Boyl (1662) va fransuz fizigi E. Mariott (1676) tomonidan topilgan:\n"
     "pV = const, p₁V₁ = p₂V₂.\n"
     "p–V grafigi giperbola (izoterma); harorat yuqori bo'lsa, izoterma koordinata boshidan uzoqroq yotadi (T₁ < T₂ < T₃). V–T va p–T "
     "diagrammalarida izoterma vertikal to'g'ri chiziq.\n"
     "Misol: velosiped nasosida havo hajmi 3 marta kamaytirilsa (sekin, harorat o'zgarmay), bosim 3 marta ortadi.",
     "Определение из презентации: связи между двумя параметрами данной массы газа при постоянном третьем (p, V, T) называют газовыми законами, "
     "а процессы — изопроцессами. Их три: изотермический (T = const), изобарный (p = const), изохорный (V = const). Внимание: во всех "
     "изопроцессах масса газа постоянна (m = const).\n"
     "Закон изотермического процесса опытным путём нашли английский физик Р. Бойль (1662) и французский физик Э. Мариотт (1676):\n"
     "pV = const, p₁V₁ = p₂V₂.\n"
     "График p–V — гипербола (изотерма); чем выше температура, тем дальше изотерма от начала координат (T₁ < T₂ < T₃). На диаграммах V–T и "
     "p–T изотерма — вертикальная прямая.\n"
     "Пример: если в велосипедном насосе медленно (без изменения температуры) уменьшить объём воздуха в 3 раза, давление вырастет в 3 раза.",
     "The presentation's definition: the relations between two parameters of a given mass of gas while the third (of p, V, T) stays "
     "constant are the gas laws, and the processes are isoprocesses. There are three: isothermal (T = const), isobaric (p = const) and "
     "isochoric (V = const). Note: in every isoprocess the mass of gas is constant (m = const).\n"
     "The isothermal law was found by experiment by the English physicist R. Boyle (1662) and the French physicist E. Mariotte (1676):\n"
     "pV = const, p₁V₁ = p₂V₂.\n"
     "The p–V graph is a hyperbola (an isotherm); the hotter the gas, the farther the isotherm lies from the origin (T₁ < T₂ < T₃). On V–T "
     "and p–T diagrams an isotherm is a vertical line.\n"
     "Example: squeeze the air in a bicycle pump slowly (so its temperature stays the same) to a third of its volume, and its pressure triples."),
   IMG('iso_izoterm', cap("izotermik jarayon: Boyl–Mariott qonuni va p–V, V–T, p–T diagrammalari", "изотермический процесс: закон Бойля–Мариотта и диаграммы p–V, V–T, p–T", "the isothermal process: the Boyle–Mariotte law and the p–V, V–T, p–T diagrams"))),
  OLD(3),
  (L("Izobarik jarayon: Gey-Lyussak qonuni", "Изобарный процесс: закон Гей-Люссака", "The isobaric process: Gay-Lussac's law"),
   L("Taqdimotga ko'ra izobarik jarayon qonunini 1802-yilda fransuz fizigi J. Gey-Lyussak tajribada topgan. Klapeyron tenglamasidan "
     "p = const da:\n"
     "V/T = const, V₁/T₁ = V₂/T₂ — hajm absolyut haroratga to'g'ri proporsional.\n"
     "Selsiy shkalasida: V = V₀(1 + αt), α = 1/273 K⁻¹ — hajmiy kengayish termik koeffitsiyenti, V₀ — 0 °C dagi hajm.\n"
     "Grafiklar: V–T diagrammada koordinata boshidan o'tuvchi to'g'ri chiziq (izobara), bosim kattaroq bo'lsa, izobara qiyaligi kichikroq "
     "(p₁ > p₂ > p₃ da izobaralar pastdan yuqoriga); p–V va p–T diagrammalarida gorizontal chiziq.\n"
     "Misol: 0 °C da 1 l havo bo'lgan shar 27 °C gacha isitilsa (bosim o'zgarmay), hajmi 300/273 ≈ 1,1 l bo'ladi.",
     "По презентации закон изобарного процесса нашёл на опыте французский физик Ж. Гей-Люссак в 1802 году. Из уравнения Клапейрона при p = const:\n"
     "V/T = const, V₁/T₁ = V₂/T₂ — объём прямо пропорционален абсолютной температуре.\n"
     "В шкале Цельсия: V = V₀(1 + αt), α = 1/273 K⁻¹ — термический коэффициент объёмного расширения, V₀ — объём при 0 °C.\n"
     "Графики: на диаграмме V–T прямая через начало координат (изобара), чем больше давление, тем меньше наклон (при p₁ > p₂ > p₃ изобары "
     "снизу вверх); на диаграммах p–V и p–T — горизонтальная прямая.\n"
     "Пример: шар с 1 л воздуха при 0 °C, нагретый до 27 °C при постоянном давлении, займёт 300/273 ≈ 1,1 л.",
     "The presentation says the isobaric law was found by experiment by the French physicist J. Gay-Lussac in 1802. From Clapeyron's "
     "equation at p = const:\n"
     "V/T = const, V₁/T₁ = V₂/T₂: the volume is proportional to the absolute temperature.\n"
     "On the Celsius scale: V = V₀(1 + αt), α = 1/273 K⁻¹ the thermal coefficient of volume expansion, V₀ the volume at 0 °C.\n"
     "Graphs: on a V–T diagram a straight line through the origin (an isobar), with a smaller slope at higher pressure (for p₁ > p₂ > p₃ the "
     "isobars go from bottom to top); on p–V and p–T diagrams a horizontal line.\n"
     "Example: a balloon with 1 L of air at 0 °C, heated to 27 °C at constant pressure, grows to 300/273 ≈ 1.1 L."),
   IMG('iso_izobar', cap("izobarik jarayon: Gey-Lyussak qonuni, grafiklar va V = V₀(1 + αt)", "изобарный процесс: закон Гей-Люссака, графики и V = V₀(1 + αt)", "the isobaric process: Gay-Lussac's law, graphs and V = V₀(1 + αt)"))),
  OLD(2),
  (L("Izoxorik jarayon: Sharl qonuni", "Изохорный процесс: закон Шарля", "The isochoric process: Charles's law"),
   L("Taqdimotga ko'ra izoxorik jarayon qonuni 1787-yilda fransuz fizigi J. Sharl tomonidan tajribada topilgan. V = const da:\n"
     "p/T = const, p₁/T₁ = p₂/T₂ — bosim absolyut haroratga to'g'ri proporsional. Selsiy shkalasida p = p₀(1 + αt), α = 1/273 K⁻¹.\n"
     "Grafiklar: p–T diagrammada koordinata boshidan o'tuvchi to'g'ri chiziq (izoxora); hajm kattaroq bo'lsa, qiyalik kichikroq "
     "(V₁ > V₂ > V₃); p–V va V–T diagrammalarida vertikal yoki gorizontal chiziq.\n"
     "Amaliy xulosa: yopiq idishni isitish xavfli. Masalan, 27 °C da 2·10⁵ Pa bosimli gaz ballon quyoshda 57 °C gacha qizisa, bosim "
     "2·10⁵·330/300 = 2,2·10⁵ Pa ga oshadi. Shuning uchun aerozol ballonlarida «qizdirmang» deb yoziladi.\n"
     "Eslatma (o'qituvchi tekshirsin): ba'zi darsliklarda V/T = const qonuni Sharl nomi bilan, p/T = const esa Gey-Lyussak nomi bilan "
     "ataladi; bu yerda taqdimotdagi nomlash saqlangan.",
     "По презентации закон изохорного процесса нашёл на опыте французский физик Ж. Шарль в 1787 году. При V = const:\n"
     "p/T = const, p₁/T₁ = p₂/T₂ — давление прямо пропорционально абсолютной температуре. В шкале Цельсия p = p₀(1 + αt), α = 1/273 K⁻¹.\n"
     "Графики: на диаграмме p–T прямая через начало координат (изохора); чем больше объём, тем меньше наклон (V₁ > V₂ > V₃); на диаграммах "
     "p–V и V–T — вертикальная или горизонтальная прямая.\n"
     "Практический вывод: нагревать закрытый сосуд опасно. Баллон с газом при 2·10⁵ Па и 27 °C, нагретый солнцем до 57 °C, будет иметь "
     "давление 2·10⁵·330/300 = 2,2·10⁵ Па. Поэтому на аэрозольных баллонах пишут «не нагревать».\n"
     "Примечание (преподавателю проверить): в некоторых учебниках закон V/T = const называют законом Шарля, а p/T = const — законом "
     "Гей-Люссака; здесь сохранены названия из презентации.",
     "The presentation says the isochoric law was found by experiment by the French physicist J. Charles in 1787. At V = const:\n"
     "p/T = const, p₁/T₁ = p₂/T₂: the pressure is proportional to the absolute temperature. On the Celsius scale p = p₀(1 + αt), α = 1/273 K⁻¹.\n"
     "Graphs: on a p–T diagram a straight line through the origin (an isochore), with a smaller slope at a larger volume (V₁ > V₂ > V₃); on "
     "p–V and V–T diagrams a vertical or horizontal line.\n"
     "A practical lesson: heating a closed vessel is dangerous. A gas cylinder at 2·10⁵ Pa and 27 °C warmed by the sun to 57 °C reaches "
     "2·10⁵·330/300 = 2.2·10⁵ Pa, which is why aerosol cans say 'do not heat'.\n"
     "Note (for the teacher to check): some textbooks call V/T = const Charles's law and p/T = const Gay-Lussac's law; the names here follow "
     "the presentation."),
   IMG('iso_izoxor', cap("izoxorik jarayon: Sharl qonuni va p–V, V–T, p–T grafiklari", "изохорный процесс: закон Шарля и графики p–V, V–T, p–T", "the isochoric process: Charles's law and the p–V, V–T, p–T graphs"))),
  OLD(1),
  (L("Birinchi qonun izojarayonlarda: jamlanma", "Первое начало в изопроцессах: сводка", "The first law in isoprocesses: a summary"),
   L("Termodinamikaning birinchi qonuni Q = ΔU + A har bir izojarayonda o'ziga xos ko'rinish oladi (ν mol ideal gaz, ΔU = ν·Cᵥ·ΔT):\n"
     "• izoxorik (V = const): A = 0, Q = ΔU — issiqlik faqat ichki energiyaga ketadi;\n"
     "• izobarik (p = const): A = pΔV = νRΔT, Q = ΔU + A = ν·Cₚ·ΔT;\n"
     "• izotermik (T = const): ΔU = 0, Q = A = νRT·ln(V₂/V₁);\n"
     "• adiabatik (Q = 0): A = −ΔU — gaz faqat o'z ichki energiyasi hisobiga ish bajaradi.\n"
     "Har qanday jarayonda gaz ishi p–V grafigi ostidagi yuzaga teng; shuning uchun bir xil boshlang'ich va oxirgi holatlar orasida "
     "turli yo'llar bilan o'tilsa, ish va issiqlik turlicha, ichki energiya o'zgarishi esa bir xil bo'ladi.\n"
     "Misol: 1 mol ikki atomli gaz (Cᵥ = 5R/2) 10 K ga isitilsa: izoxorik Q = 2,5·8,31·10 ≈ 208 J, izobarik Q = 3,5·8,31·10 ≈ 291 J.",
     "Первое начало термодинамики Q = ΔU + A в каждом изопроцессе принимает свой вид (ν моль идеального газа, ΔU = ν·Cᵥ·ΔT):\n"
     "• изохорный (V = const): A = 0, Q = ΔU — теплота идёт только на внутреннюю энергию;\n"
     "• изобарный (p = const): A = pΔV = νRΔT, Q = ΔU + A = ν·Cₚ·ΔT;\n"
     "• изотермический (T = const): ΔU = 0, Q = A = νRT·ln(V₂/V₁);\n"
     "• адиабатный (Q = 0): A = −ΔU — газ совершает работу только за счёт своей внутренней энергии.\n"
     "В любом процессе работа газа равна площади под графиком p–V; поэтому при переходе между одними и теми же состояниями разными путями "
     "работа и теплота разные, а изменение внутренней энергии одно и то же.\n"
     "Пример: 1 моль двухатомного газа (Cᵥ = 5R/2) нагревают на 10 К: изохорно Q = 2,5·8,31·10 ≈ 208 Дж, изобарно Q = 3,5·8,31·10 ≈ 291 Дж.",
     "The first law Q = ΔU + A takes its own form in each isoprocess (ν moles of ideal gas, ΔU = ν·Cᵥ·ΔT):\n"
     "• isochoric (V = const): A = 0, Q = ΔU; all the heat goes into internal energy;\n"
     "• isobaric (p = const): A = pΔV = νRΔT, Q = ΔU + A = ν·Cₚ·ΔT;\n"
     "• isothermal (T = const): ΔU = 0, Q = A = νRT·ln(V₂/V₁);\n"
     "• adiabatic (Q = 0): A = −ΔU; the gas does work only out of its own internal energy.\n"
     "In any process the gas's work is the area under the p–V graph, so going between the same two states by different paths gives "
     "different work and heat but the same change of internal energy.\n"
     "Example: heating 1 mol of a diatomic gas (Cᵥ = 5R/2) by 10 K takes Q = 2.5·8.31·10 ≈ 208 J at constant volume and "
     "Q = 3.5·8.31·10 ≈ 291 J at constant pressure.")),
  OLD(4),
  (L("Nazorat savollari", "Контрольные вопросы", "Review questions"),
   L("• Izojarayon nima? Uchta izojarayonni va ularning qonunlarini ayting.\n"
     "• Boyl–Mariott qonunining p–V grafigi qanday? Yuqori haroratdagi izoterma qayerda yotadi?\n"
     "• Gaz 1 l dan 3 l gacha izotermik kengaydi, boshlang'ich bosim 3·10⁵ Pa. Oxirgi bosim? (10⁵ Pa.)\n"
     "• 300 K da 6 l bo'lgan gaz izobarik 400 K gacha isitildi. Yangi hajm? (8 l.)\n"
     "• Dalton qonunini tushuntiring.\n"
     "• Qaysi jarayonda gaz ish bajarmaydi? Qaysisida ichki energiya o'zgarmaydi?\n"
     "• Nega Cₚ > Cᵥ?\n"
     "• Adiabatik siqishda gaz nega qiziydi? Dizel dvigateli shundan qanday foydalanadi?",
     "• Что такое изопроцесс? Назовите три изопроцесса и их законы.\n"
     "• Как выглядит график p–V закона Бойля–Мариотта? Где лежит изотерма при более высокой температуре?\n"
     "• Газ изотермически расширился с 1 л до 3 л, начальное давление 3·10⁵ Па. Конечное давление? (10⁵ Па.)\n"
     "• Газ объёмом 6 л при 300 К изобарно нагрели до 400 К. Новый объём? (8 л.)\n"
     "• Объясните закон Дальтона.\n"
     "• В каком процессе газ не совершает работы? В каком не меняется внутренняя энергия?\n"
     "• Почему Cₚ > Cᵥ?\n"
     "• Почему газ нагревается при адиабатном сжатии? Как это использует дизельный двигатель?",
     "• What is an isoprocess? Name the three and their laws.\n"
     "• What does the p–V graph of the Boyle–Mariotte law look like? Where does a hotter isotherm lie?\n"
     "• A gas expands isothermally from 1 L to 3 L, starting at 3·10⁵ Pa. What is its final pressure? (10⁵ Pa.)\n"
     "• 6 L of gas at 300 K is heated isobarically to 400 K. What is its new volume? (8 L.)\n"
     "• Explain Dalton's law.\n"
     "• In which process does a gas do no work? In which does its internal energy not change?\n"
     "• Why is Cₚ > Cᵥ?\n"
     "• Why does a gas heat up under adiabatic compression, and how does a diesel engine use this?")),
]
