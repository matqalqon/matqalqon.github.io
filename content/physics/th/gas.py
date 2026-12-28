# M9 Ideal gaz, MKN, Maksvell taqsimoti: the department's presentation "Molekulyar fizika" (slides 2-12, each one infographic)
# and the lecture's short theory.
from content.physics.base import L, IMG
from content.physics.th import OLD
from content.physics.th.kin import cap

TH = [
  (L("Dars rejasi (80 daqiqa)", "План занятия (80 минут)", "Class plan (80 minutes)"),
   L("Mavzu: molekulyar-kinetik nazariya, ideal gaz, harorat va molekulalar tezligi.\n"
     "• Kirish (10 daqiqa): MKN ning uch asosiy qoidasi, broun harakati.\n"
     "• 1-savol (20 daqiqa): molekulaning o'lchami va massasi, atom massa birligi, modda miqdori, Avogadro soni, molyar massa.\n"
     "• 2-savol (20 daqiqa): ideal gaz; MKN ning asosiy tenglamasi; harorat shkalalari, absolyut harorat va p = nkT.\n"
     "• 3-savol (15 daqiqa): o'rtacha kvadratik tezlik, Shtern tajribasi, Maksvell taqsimoti; Mendeleyev–Klapeyron tenglamasi.\n"
     "• Animatsiya, misollar va test (15 daqiqa).",
     "Тема: молекулярно-кинетическая теория, идеальный газ, температура и скорости молекул.\n"
     "• Введение (10 минут): три основных положения МКТ, броуновское движение.\n"
     "• Вопрос 1 (20 минут): размер и масса молекулы, атомная единица массы, количество вещества, число Авогадро, молярная масса.\n"
     "• Вопрос 2 (20 минут): идеальный газ; основное уравнение МКТ; температурные шкалы, абсолютная температура и p = nkT.\n"
     "• Вопрос 3 (15 минут): средняя квадратичная скорость, опыт Штерна, распределение Максвелла; уравнение Менделеева–Клапейрона.\n"
     "• Анимация, примеры и тест (15 минут).",
     "Topic: the molecular-kinetic theory, the ideal gas, temperature and molecular speeds.\n"
     "• Introduction (10 minutes): the three main ideas of the theory, Brownian motion.\n"
     "• Question 1 (20 minutes): the size and mass of a molecule, the atomic mass unit, amount of substance, Avogadro's number, molar mass.\n"
     "• Question 2 (20 minutes): the ideal gas; the main equation of the theory; temperature scales, absolute temperature and p = nkT.\n"
     "• Question 3 (15 minutes): the rms speed, Stern's experiment, the Maxwell distribution; the Mendeleev–Clapeyron equation.\n"
     "• Animation, worked examples and test (15 minutes).")),
  OLD(0, IMG('gas_mkn', cap("MKN ning uch asosiy qoidasi va broun harakati", "три основных положения МКТ и броуновское движение", "the three main ideas of the theory and Brownian motion"))),
  (L("Molekulaning o'lchami va massasi", "Размер и масса молекулы", "The size and mass of a molecule"),
   L("Taqdimotdagi ta'riflar: molekula — moddaning kimyoviy xossalarini o'zida saqlaydigan eng kichik zarrachasi. Molekula o'lchamini "
     "taxminan V = S·d dan baholash mumkin (masalan, suv sirtiga tomizilgan moy pardasining qalinligi): u ≈ 10⁻⁸ sm = 10⁻¹⁰ m.\n"
     "Atom massalari juda kichik, shuning uchun ular atom massa birligida (1 m.a.b., 1 u) o'lchanadi: 1 u — uglerod-12 atomi "
     "massasining 1/12 qismi, 1 u ≈ 1,66·10⁻²⁷ kg (taqdimotda 1,67·10⁻²⁷ kg).\n"
     "Nisbiy atom (molekula) massa — atom massasining 1 u ga nisbati: Aᵣ = m₀ / (m(C)/12). Masalan, vodorod uchun ≈ 1, kislorod uchun ≈ 16, "
     "suv molekulasi H₂O uchun ≈ 18. U Mendeleyev jadvalida har bir element ostida yozilgan.",
     "Определения из презентации: молекула — наименьшая частица вещества, сохраняющая его химические свойства. Размер молекулы можно "
     "оценить из V = S·d (например, по толщине масляной плёнки на воде): ≈ 10⁻⁸ см = 10⁻¹⁰ м.\n"
     "Массы атомов очень малы, поэтому их измеряют в атомных единицах массы (1 а.е.м., 1 u): 1 u — 1/12 массы атома углерода-12, "
     "1 u ≈ 1,66·10⁻²⁷ кг (в презентации 1,67·10⁻²⁷ кг).\n"
     "Относительная атомная (молекулярная) масса — отношение массы атома к 1 u: Aᵣ = m₀ / (m(C)/12). Например, для водорода ≈ 1, кислорода "
     "≈ 16, молекулы воды H₂O ≈ 18. Она указана под каждым элементом в таблице Менделеева.",
     "The presentation's definitions: a molecule is the smallest particle of a substance that keeps its chemical properties. Its size can "
     "be estimated from V = S·d (for example from the thickness of an oil film on water): about 10⁻⁸ cm = 10⁻¹⁰ m.\n"
     "Atomic masses are tiny, so they are measured in atomic mass units (1 u): 1 u is 1/12 of the mass of a carbon-12 atom, "
     "1 u ≈ 1.66·10⁻²⁷ kg (1.67·10⁻²⁷ kg in the presentation).\n"
     "The relative atomic (molecular) mass is the atom's mass divided by 1 u: Aᵣ = m₀ / (m(C)/12). Hydrogen ≈ 1, oxygen ≈ 16, a water "
     "molecule H₂O ≈ 18. It is printed under each element in the periodic table."),
   IMG('gas_massa', cap("molekula o'lchami, atom massa birligi va nisbiy atom massa", "размер молекулы, атомная единица массы и относительная атомная масса", "molecular size, the atomic mass unit and relative atomic mass"))),
  (L("Modda miqdori va Avogadro soni", "Количество вещества и число Авогадро", "Amount of substance and Avogadro's number"),
   L("Taqdimotdagi ta'rif: 1 mol — moddaning shunday miqdoriki, unda 12 g ugleroddagi atomlar soniga teng molekula (yoki atom) bo'ladi.\n"
     "Bu son Avogadro soni: Nₐ = 6,02·10²³ mol⁻¹ (aniq qiymati 6,02214076·10²³ mol⁻¹, 2019-yildan SI da ta'rif sifatida qabul qilingan). "
     "Har qanday moddaning bir molida molekulalar soni bir xil.\n"
     "Modda miqdori: ν = N / Nₐ (birligi mol). Molyar massa — bir mol modda massasi: M = m₀·Nₐ (kg/mol).\n"
     "Avogadro sonining kattaligini his qilish uchun: bir stakan suvda (≈ 200 g, ≈ 11 mol) ≈ 6,7·10²⁴ molekula bor — bu Yerdagi barcha "
     "plyajlardagi qum donalaridan ko'p, degan taqqoslash ko'p uchraydi (taxminiy baho).",
     "Определение из презентации: 1 моль — количество вещества, содержащее столько молекул (атомов), сколько атомов в 12 г углерода.\n"
     "Это число — число Авогадро: Nₐ = 6,02·10²³ моль⁻¹ (точно 6,02214076·10²³ моль⁻¹, с 2019 года принято в СИ как определение). В одном "
     "моле любого вещества одинаковое число молекул.\n"
     "Количество вещества: ν = N / Nₐ (моль). Молярная масса — масса одного моля: M = m₀·Nₐ (кг/моль).\n"
     "Чтобы ощутить величину числа Авогадро: в стакане воды (≈ 200 г, ≈ 11 моль) ≈ 6,7·10²⁴ молекул; часто сравнивают, что это больше, чем "
     "песчинок на всех пляжах Земли (оценка приблизительная).",
     "The presentation's definition: 1 mole is the amount of substance with as many molecules (atoms) as there are atoms in 12 g of carbon.\n"
     "That number is Avogadro's number: Nₐ = 6.02·10²³ mol⁻¹ (exactly 6.02214076·10²³ mol⁻¹, fixed by definition in the SI since 2019). "
     "One mole of any substance has the same number of molecules.\n"
     "Amount of substance: ν = N / Nₐ (in moles). Molar mass is the mass of one mole: M = m₀·Nₐ (kg/mol).\n"
     "To feel its size: a glass of water (≈ 200 g, ≈ 11 mol) holds ≈ 6.7·10²⁴ molecules, often compared with more than all the grains "
     "of sand on the Earth's beaches (a rough estimate)."),
   IMG('gas_avogadro', cap("1 mol, Avogadro soni, modda miqdori va molyar massa", "1 моль, число Авогадро, количество вещества и молярная масса", "the mole, Avogadro's number, amount of substance and molar mass"))),
  (L("Molyar massa va molekulalar soni", "Молярная масса и число молекул", "Molar mass and the number of molecules"),
   L("Taqdimotdagi formulalar:\n"
     "• modda miqdori massa orqali: ν = m / M;\n"
     "• modda massasi: m = m₀·N;\n"
     "• molekulalar soni: N = ν·Nₐ = (m / M)·Nₐ;\n"
     "• molyar massa nisbiy atom massa orqali: M = Mᵣ·10⁻³ kg/mol (chunki 1 u·Nₐ ≈ 1 g/mol).\n"
     "Misol (taqdimotdagi litiy): Li uchun Mᵣ = 7, M = 7·10⁻³ kg/mol. Boshqa misol: 1 kg suvda ν = 1 / 0,018 ≈ 55,6 mol, "
     "N ≈ 55,6·6,02·10²³ ≈ 3,3·10²⁵ molekula; bitta suv molekulasining massasi m₀ = M / Nₐ ≈ 3·10⁻²⁶ kg.",
     "Формулы из презентации:\n"
     "• количество вещества через массу: ν = m / M;\n"
     "• масса вещества: m = m₀·N;\n"
     "• число молекул: N = ν·Nₐ = (m / M)·Nₐ;\n"
     "• молярная масса через относительную: M = Mᵣ·10⁻³ кг/моль (так как 1 u·Nₐ ≈ 1 г/моль).\n"
     "Пример (литий из презентации): у Li Mᵣ = 7, M = 7·10⁻³ кг/моль. Другой пример: в 1 кг воды ν = 1 / 0,018 ≈ 55,6 моль, "
     "N ≈ 55,6·6,02·10²³ ≈ 3,3·10²⁵ молекул; масса одной молекулы воды m₀ = M / Nₐ ≈ 3·10⁻²⁶ кг.",
     "The presentation's formulas:\n"
     "• amount of substance from mass: ν = m / M;\n"
     "• mass of the substance: m = m₀·N;\n"
     "• number of molecules: N = ν·Nₐ = (m / M)·Nₐ;\n"
     "• molar mass from the relative mass: M = Mᵣ·10⁻³ kg/mol (since 1 u·Nₐ ≈ 1 g/mol).\n"
     "Example (lithium, from the presentation): Mᵣ = 7, so M = 7·10⁻³ kg/mol. Another: 1 kg of water is ν = 1 / 0.018 ≈ 55.6 mol, "
     "N ≈ 55.6·6.02·10²³ ≈ 3.3·10²⁵ molecules; one water molecule weighs m₀ = M / Nₐ ≈ 3·10⁻²⁶ kg."),
   IMG('gas_molyar', cap("modda miqdori, massa, molekulalar soni va molyar massa formulalari", "формулы количества вещества, массы, числа молекул и молярной массы", "the formulas for amount, mass, number of molecules and molar mass"))),
  (L("Formulalar jamlanmasi", "Сводка формул", "Summary of formulas"),
   L("Taqdimotdagi jadval birinchi savolning barcha formulalarini bir joyga yig'adi: molekula o'lchami V = S·d, Avogadro soni "
     "Nₐ ≈ 6·10²³ mol⁻¹, modda miqdori ν = N / Nₐ = m / M, molyar massa M = m₀·Nₐ, massa m = m₀·N, molekulalar soni "
     "N = ν·Nₐ = (m / M)·Nₐ. Masala yechishda avval qaysi kattaliklar berilganini aniqlab, shu zanjir bo'ylab kerakli kattalikka o'ting.",
     "Таблица из презентации собирает все формулы первого вопроса: размер молекулы V = S·d, число Авогадро Nₐ ≈ 6·10²³ моль⁻¹, количество "
     "вещества ν = N / Nₐ = m / M, молярная масса M = m₀·Nₐ, масса m = m₀·N, число молекул N = ν·Nₐ = (m / M)·Nₐ. В задаче сначала "
     "определите, что дано, и идите по этой цепочке к искомой величине.",
     "The presentation's table gathers all the formulas of the first question: molecular size V = S·d, Avogadro's number "
     "Nₐ ≈ 6·10²³ mol⁻¹, amount ν = N / Nₐ = m / M, molar mass M = m₀·Nₐ, mass m = m₀·N, number of molecules N = ν·Nₐ = (m / M)·Nₐ. "
     "In a problem, first see what is given, then follow this chain to the quantity you need."),
   IMG('gas_jadval', cap("modda miqdori va molekulalar soni: formulalar jadvali", "количество вещества и число молекул: таблица формул", "amount of substance and number of molecules: the formula table"))),
  OLD(1, IMG('gas_ideal', cap("ideal gaz, konsentratsiya n = N/V va zichlik ρ = nm₀", "идеальный газ, концентрация n = N/V и плотность ρ = nm₀", "the ideal gas, concentration n = N/V and density ρ = nm₀"))),
  (L("MKN asosiy tenglamasining ma'nosi", "Смысл основного уравнения МКТ", "What the main equation of the theory means"),
   L("Taqdimotdagi izoh: gaz bosimi molekulalarning idish devoriga urilishi natijasida unga impuls berishi tufayli yuzaga keladi. "
     "Devorga elastik urilgan molekula impulsi 2m₀v ga o'zgaradi; molekulalarning taxminan 1/6 qismi har bir yo'nalishda harakatlanadi, "
     "shundan p = ⅓·n·m₀·⟨v²⟩ kelib chiqadi. Uning teng kuchli shakllari:\n"
     "• p = ⅔·n·⟨Eₖ⟩;  p = ⅓·ρ·⟨v²⟩ (ρ = n·m₀ — gaz zichligi).\n"
     "Demak p ~ ⟨v²⟩ va p ~ n: gazni isitsak yoki siqsak, bosim ortadi.\n"
     "Molekulalar orasidagi o'rtacha masofa: d = 1/∛n = ∛(M/(ρNₐ)) = ∛(kT/p). Normal sharoitda havoda n ≈ 2,7·10²⁵ m⁻³ "
     "(Loshmidt soni), d ≈ 3,3·10⁻⁹ m — molekula o'lchamidan ≈ 10 marta katta; shuning uchun gazni ideal deb hisoblash mumkin.",
     "Пояснение из презентации: давление газа возникает потому, что молекулы, ударяясь о стенку сосуда, передают ей импульс. При упругом "
     "ударе импульс молекулы меняется на 2m₀v; примерно 1/6 молекул движется в каждом направлении, откуда p = ⅓·n·m₀·⟨v²⟩. Равносильные формы:\n"
     "• p = ⅔·n·⟨Eₖ⟩;  p = ⅓·ρ·⟨v²⟩ (ρ = n·m₀ — плотность газа).\n"
     "Значит, p ~ ⟨v²⟩ и p ~ n: при нагревании или сжатии давление растёт.\n"
     "Среднее расстояние между молекулами: d = 1/∛n = ∛(M/(ρNₐ)) = ∛(kT/p). При нормальных условиях в воздухе n ≈ 2,7·10²⁵ м⁻³ "
     "(число Лошмидта), d ≈ 3,3·10⁻⁹ м — примерно в 10 раз больше размера молекулы; поэтому газ можно считать идеальным.",
     "The presentation explains that gas pressure arises because molecules hitting the wall give it momentum. An elastic hit changes a "
     "molecule's momentum by 2m₀v; about 1/6 of the molecules move in each direction, which gives p = ⅓·n·m₀·⟨v²⟩. Equivalent forms:\n"
     "• p = ⅔·n·⟨Eₖ⟩;  p = ⅓·ρ·⟨v²⟩ (ρ = n·m₀ the gas density).\n"
     "So p ~ ⟨v²⟩ and p ~ n: heating or compressing a gas raises its pressure.\n"
     "The mean distance between molecules is d = 1/∛n = ∛(M/(ρNₐ)) = ∛(kT/p). In air at normal conditions n ≈ 2.7·10²⁵ m⁻³ "
     "(Loschmidt's number), d ≈ 3.3·10⁻⁹ m, about 10 times the size of a molecule, which is why air can be treated as an ideal gas."),
   IMG('gas_bosim', cap("MKN ning asosiy tenglamalari va molekulalar orasidagi masofa", "основные уравнения МКТ и расстояние между молекулами", "the main equations of the theory and the distance between molecules"))),
  (L("Harorat va harorat shkalalari", "Температура и температурные шкалы", "Temperature and temperature scales"),
   L("Taqdimotdagi ta'rif: harorat — moddaning issiqlik darajasini xarakterlaydigan fizik kattalik. Issiqlik almashinuvi natijasida "
     "jismlar haroratlari tenglashadi — issiqlik muvozanati; termometr shunga asoslangan.\n"
     "Shkalalar:\n"
     "• Selsiy shkalasi (shved olimi A. Selsiy, 1742): normal atmosfera bosimida muzning erishi 0 °C, suvning qaynashi 100 °C. "
     "Tarixdan: Selsiy dastlab teskari shkala taklif qilgan (qaynash 0, erish 100), keyin u o'girilgan.\n"
     "• Farengeyt shkalasi (D. G. Farengeyt, 1724): muz erishi 32 °F, suv qaynashi 212 °F; t(°F) = 1,8·t(°C) + 32. AQSH da ishlatiladi.\n"
     "• Kelvin (absolyut) shkalasi — keyingi blokda.\n"
     "Tibbiy termometr 35–42 °C oralig'ini o'lchaydi; odamning normal harorati ≈ 36,6 °C.",
     "Определение из презентации: температура — физическая величина, характеризующая степень нагретости вещества. При теплообмене "
     "температуры тел выравниваются — тепловое равновесие; на этом основан термометр.\n"
     "Шкалы:\n"
     "• шкала Цельсия (шведский учёный А. Цельсий, 1742): при нормальном атмосферном давлении таяние льда 0 °C, кипение воды 100 °C. "
     "Из истории: Цельсий сначала предложил обратную шкалу (кипение 0, таяние 100), позже её перевернули;\n"
     "• шкала Фаренгейта (Д. Г. Фаренгейт, 1724): таяние льда 32 °F, кипение воды 212 °F; t(°F) = 1,8·t(°C) + 32. Используется в США;\n"
     "• шкала Кельвина (абсолютная) — в следующем блоке.\n"
     "Медицинский термометр измеряет от 35 до 42 °C; нормальная температура человека ≈ 36,6 °C.",
     "The presentation's definition: temperature is the physical quantity that describes how hot a substance is. Heat exchange evens out "
     "the temperatures of bodies (thermal equilibrium), which is what a thermometer relies on.\n"
     "Scales:\n"
     "• the Celsius scale (Swedish scientist A. Celsius, 1742): at normal pressure ice melts at 0 °C and water boils at 100 °C. Historically, "
     "Celsius first proposed the reverse (boiling 0, melting 100) and the scale was later flipped;\n"
     "• the Fahrenheit scale (D. G. Fahrenheit, 1724): ice melts at 32 °F, water boils at 212 °F; t(°F) = 1.8·t(°C) + 32. Used in the USA;\n"
     "• the Kelvin (absolute) scale, in the next block.\n"
     "A clinical thermometer reads 35–42 °C; normal body temperature is ≈ 36.6 °C."),
   IMG('gas_temp', cap("harorat, termometr, Selsiy, Kelvin va Farengeyt shkalalari", "температура, термометр, шкалы Цельсия, Кельвина и Фаренгейта", "temperature, the thermometer, the Celsius, Kelvin and Fahrenheit scales"))),
  OLD(2, IMG('gas_kelvin', cap("absolyut harorat (U. Tomson — lord Kelvin, 1848), T = t + 273, ⟨Eₖ⟩ = 3/2·kT va p = nkT", "абсолютная температура (У. Томсон — лорд Кельвин, 1848), T = t + 273, ⟨Eₖ⟩ = 3/2·kT и p = nkT", "absolute temperature (W. Thomson, Lord Kelvin, 1848), T = t + 273, ⟨Eₖ⟩ = 3/2·kT and p = nkT"))),
  (L("O'rtacha kvadratik tezlik. Shtern tajribasi", "Средняя квадратичная скорость. Опыт Штерна", "The rms speed. Stern's experiment"),
   L("Taqdimotdagi ta'rif: molekulalarning o'rtacha kvadratik tezligi — bu ma'lum bir haroratda molekulalarning eng ko'p uchraydigan "
     "harakat tezligi haqida tasavvur beradigan kattalik. ⅓·m₀⟨v²⟩·n = nkT dan:\n"
     "vₖᵥ = √(3kT/m₀) = √(3RT/M) = √(3p/ρ).\n"
     "Misollar (300 K): azot N₂ (M = 0,028 kg/mol) — ≈ 517 m/s; vodorod H₂ (0,002 kg/mol) — ≈ 1930 m/s. Yengil gazlar tez, shuning "
     "uchun vodorod va geliy Yer atmosferasidan asta-sekin koinotga chiqib ketadi.\n"
     "Molekulalar tezligini birinchi bo'lib nemis fizigi Otto Shtern 1920-yilda bevosita o'lchagan: aylanayotgan ikki silindr ichida "
     "kumush atomlari dastasi tashqi silindrga siljib o'tiradi, siljishdan tezlik topiladi. Natija Maksvell nazariyasi bilan mos keldi.",
     "Определение из презентации: средняя квадратичная скорость молекул — величина, дающая представление о наиболее типичной скорости "
     "движения молекул при данной температуре. Из ⅓·m₀⟨v²⟩·n = nkT:\n"
     "vₖᵥ = √(3kT/m₀) = √(3RT/M) = √(3p/ρ).\n"
     "Примеры (300 К): азот N₂ (M = 0,028 кг/моль) — ≈ 517 м/с; водород H₂ (0,002 кг/моль) — ≈ 1930 м/с. Лёгкие газы быстрые, поэтому "
     "водород и гелий постепенно улетают из атмосферы Земли в космос.\n"
     "Впервые скорости молекул прямо измерил немецкий физик Отто Штерн в 1920 году: в двух вращающихся цилиндрах пучок атомов серебра "
     "оседает на внешнем цилиндре со смещением, по смещению находят скорость. Результат совпал с теорией Максвелла.",
     "The presentation's definition: the root-mean-square speed gives an idea of the typical speed of molecules at a given temperature. "
     "From ⅓·m₀⟨v²⟩·n = nkT:\n"
     "vᵣₘₛ = √(3kT/m₀) = √(3RT/M) = √(3p/ρ).\n"
     "Examples (300 K): nitrogen N₂ (M = 0.028 kg/mol), ≈ 517 m/s; hydrogen H₂ (0.002 kg/mol), ≈ 1930 m/s. Light gases are fast, which is "
     "why hydrogen and helium slowly leak from the Earth's atmosphere into space.\n"
     "The German physicist Otto Stern first measured molecular speeds directly in 1920: in two spinning cylinders a beam of silver atoms "
     "lands on the outer cylinder with a shift, and the shift gives the speed. The result agreed with Maxwell's theory."),
   IMG('gas_tezlik', cap("o'rtacha kvadratik tezlik formulalari va Maksvell taqsimoti", "формулы средней квадратичной скорости и распределение Максвелла", "the rms speed formulas and the Maxwell distribution"))),
  OLD(4),
  OLD(3, IMG('gas_holat', cap("Mendeleyev–Klapeyron tenglamasining keltirib chiqarilishi, gaz zichligi ρ = pM/(RT)", "вывод уравнения Менделеева–Клапейрона, плотность газа ρ = pM/(RT)", "deriving the Mendeleev–Clapeyron equation, the gas density ρ = pM/(RT)"))),
  (L("Nazorat savollari", "Контрольные вопросы", "Review questions"),
   L("• MKN ning uch asosiy qoidasi va ularning tajribaviy isbotlari qanday?\n"
     "• 1 mol nima? 36 g suvda necha molekula bor? (≈ 1,2·10²⁴.)\n"
     "• Ideal gaz modeli qanday farazlarga asoslangan? Qachon real gaz idealga yaqin?\n"
     "• Gaz bosimi qanday yuzaga keladi? p ning n va ⟨v²⟩ ga bog'liqligini tushuntiring.\n"
     "• 27 °C necha kelvin? Absolyut nol nima? (300 K.)\n"
     "• Harorat 4 marta oshsa, o'rtacha kvadratik tezlik necha marta oshadi? (2 marta.)\n"
     "• Shtern tajribasini tushuntiring.\n"
     "• 2 kg kislorod (M = 0,032 kg/mol) 27 °C va 10⁵ Pa da qancha hajmni egallaydi? (≈ 1,56 m³.)",
     "• Каковы три основных положения МКТ и их опытные доказательства?\n"
     "• Что такое 1 моль? Сколько молекул в 36 г воды? (≈ 1,2·10²⁴.)\n"
     "• На каких допущениях основана модель идеального газа? Когда реальный газ близок к идеальному?\n"
     "• Как возникает давление газа? Объясните зависимость p от n и ⟨v²⟩.\n"
     "• Сколько кельвинов составляет 27 °C? Что такое абсолютный нуль? (300 К.)\n"
     "• Во сколько раз вырастет средняя квадратичная скорость, если температура увеличится в 4 раза? (В 2 раза.)\n"
     "• Объясните опыт Штерна.\n"
     "• Какой объём занимают 2 кг кислорода (M = 0,032 кг/моль) при 27 °C и 10⁵ Па? (≈ 1,56 м³.)",
     "• What are the three main ideas of the theory, and what experiments prove them?\n"
     "• What is a mole? How many molecules are in 36 g of water? (≈ 1.2·10²⁴.)\n"
     "• What assumptions make up the ideal-gas model? When is a real gas close to ideal?\n"
     "• How does gas pressure arise? Explain how p depends on n and ⟨v²⟩.\n"
     "• How many kelvins is 27 °C? What is absolute zero? (300 K.)\n"
     "• If the temperature rises fourfold, by what factor does the rms speed grow? (2 times.)\n"
     "• Explain Stern's experiment.\n"
     "• What volume do 2 kg of oxygen (M = 0.032 kg/mol) take at 27 °C and 10⁵ Pa? (≈ 1.56 m³.)")),
]
