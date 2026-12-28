# Globallashuv sharoitida O'zbekiston va jahon mamlakatlari hamkorligi (GLOB): the course the owner's father gave
# (programme: Afrasiab University, 2026; lectures GLOBAL_MAV 1-15, lecture 12 came empty, so its topic follows the
# programme and the facts other lectures give). Texts follow the lectures; facts beyond them are marked
# "(Ma'ruzadan tashqari ...)". Same shape as content/history/yot.py.
from content.history.base import L, Q, TL, EV, MAP, ST, SCH, N, BARS, styles

TOPICS = []
T = lambda **k: TOPICS.append(k)

_TAS = (69.28, 41.31)                       # Tashkent
def _arc(lon, lat):
    return (_TAS[0], _TAS[1], lon, lat)
def _p(lon, lat, uz, ru, en):
    return (lon, lat, L(uz, ru, en))

# ------------------------------------------------------------------------------------------------ 1
T(id='glob1', ic='🧭',
  t=L("Globallashuv sharoitida O'zbekiston tashqi siyosati", "Внешняя политика Узбекистана в условиях глобализации",
      "Uzbekistan's foreign policy in a globalised world"),
  why=L("Tashqi siyosat - davlatning boshqa davlatlar va xalqaro tashkilotlar bilan munosabatlari. O'zbekistonning bosh maqsadi: "
        "mustaqillik va suverenitetni mustahkamlash, atrofida xavfsizlik, barqarorlik va ahil qo'shnichilik muhitini yaratish, "
        "tashqi iqtisodiy manfaatlarni ilgari surish. Bu mavzu siyosatning tamoyillari, hujjatlari va 1991 yildan bugungacha bosqichlarini "
        "ko'rsatadi.",
        "Внешняя политика — отношения государства с другими государствами и международными организациями. Главная цель Узбекистана: "
        "укреплять независимость и суверенитет, создавать вокруг себя безопасность, стабильность и добрососедство, продвигать внешние "
        "экономические интересы. Тема показывает принципы, документы и этапы этой политики с 1991 года до наших дней.",
        "Foreign policy is a state's relations with other states and international organisations. Uzbekistan's main aim: strengthen "
        "independence and sovereignty, build security, stability and good-neighbourliness around itself, and advance its economic "
        "interests abroad. The topic shows the policy's principles, documents and stages from 1991 to today."),
  th=[
    (L("Bosh maqsad va tamoyillar", "Главная цель и принципы", "Main aim and principles"),
     L("O'zbekiston milliy manfaatlarga asoslangan ochiq, o'zaro manfaatli va konstruktiv tashqi siyosat yuritadi. Tamoyillari: "
       "davlatlarning suveren tengligi; kuch ishlatmaslik va kuch bilan tahdid qilmaslik; chegaralar daxlsizligi; ichki ishlarga "
       "aralashmaslik; xalqaro majburiyatlarni vijdonan bajarish; inson huquqlarini hurmat qilish; xavfsizlikning bo'linmasligi; "
       "ochiqlik va pragmatizm. Nizolar faqat tinch siyosiy yo'l bilan hal qilinadi.",
       "Узбекистан ведёт открытую, взаимовыгодную и конструктивную внешнюю политику, основанную на национальных интересах. Принципы: "
       "суверенное равенство государств; неприменение силы и угрозы силой; нерушимость границ; невмешательство во внутренние дела; "
       "добросовестное выполнение международных обязательств; уважение прав человека; неделимость безопасности; открытость и "
       "прагматизм. Споры решаются только мирным политическим путём.",
       "Uzbekistan pursues an open, mutually beneficial and constructive foreign policy based on national interests. Its principles: the "
       "sovereign equality of states; no use or threat of force; inviolable borders; non-interference in internal affairs; good-faith "
       "fulfilment of international obligations; respect for human rights; indivisible security; openness and pragmatism. Disputes are "
       "settled only by peaceful political means.")),
    (L("Bloklarga qo'shilmaslik", "Неприсоединение к блокам", "No military blocs"),
     L("O'zbekiston harbiy-siyosiy bloklarga qo'shilmaydi, o'z hududida xorijiy harbiy bazalar joylashtirishga va o'z harbiylarining "
       "chet eldagi harbiy mojarolarda qatnashishiga yo'l qo'ymaydi. 1996 yilgi qonunning 6-moddasi: biror davlatlararo tuzilma harbiy "
       "blokka aylansa, O'zbekiston undan chiqish huquqini saqlab qoladi.",
       "Узбекистан не входит в военно-политические блоки, не допускает иностранных военных баз на своей территории и участия своих "
       "военных в конфликтах за рубежом. Статья 6 закона 1996 года: если межгосударственная структура превратится в военный блок, "
       "Узбекистан сохраняет право выйти из неё.",
       "Uzbekistan joins no military-political blocs, allows no foreign military bases on its soil and no part for its soldiers in "
       "conflicts abroad. Article 6 of the 1996 law: if an interstate body turns into a military bloc, Uzbekistan keeps the right to "
       "leave it.")),
    (L("Hujjatlar", "Документы", "The documents"),
     L("1996 yil 26 dekabr: \"Tashqi siyosiy faoliyatning asosiy prinsiplari to'g'risida\"gi Qonun (7 modda; asosi - Konstitutsiya, "
       "BMT va YeXHT prinsiplari). 2012 yil 10 sentabr: \"Tashqi siyosiy faoliyat konsepsiyasi\" qonuni (O'RQ-330) uning o'rnini oldi. "
       "2017 yil 7 fevral: Harakatlar strategiyasi, 5-yo'nalish - \"chuqur o'ylangan, o'zaro manfaatli va amaliy tashqi siyosat\". "
       "Bugungi vazifa - \"O'zbekiston - 2030\" strategiyasini amalga oshirish.",
       "26 декабря 1996 года: Закон «Об основных принципах внешнеполитической деятельности» (7 статей; основа — Конституция, принципы ООН "
       "и ОБСЕ). 10 сентября 2012 года: закон о «Концепции внешнеполитической деятельности» (ЗРУ-330) заменил его. 7 февраля 2017 года: "
       "Стратегия действий, 5-е направление — «глубоко продуманная, взаимовыгодная и практичная внешняя политика». Сегодняшняя задача — "
       "реализация стратегии «Узбекистан — 2030».",
       "26 December 1996: the Law \"On the main principles of foreign policy activity\" (7 articles, based on the Constitution and the "
       "principles of the UN and OSCE). 10 September 2012: the law on the \"Concept of foreign policy activity\" (No. 330) replaced it. "
       "7 February 2017: the Action Strategy, direction 5, \"a well-considered, mutually beneficial and practical foreign policy\". The "
       "task today: carrying out the \"Uzbekistan 2030\" strategy.")),
    (L("Geosiyosiy o'rin", "Геополитическое положение", "Geopolitical position"),
     L("O'zbekiston Markaziy Osiyoning markazida: mintaqaning qolgan to'rt davlati - Qozog'iston, Qirg'iziston, Tojikiston va "
       "Turkmaniston - bilan chegaradosh yagona davlat; janubda Afg'oniston bilan ham chegarasi bor. Oltin, gaz, uran va paxtaga boy, "
       "Buyuk Ipak yo'lining yuragi. Ma'ruza qiyinchilikni ham aytadi: dengizga chiqish yo'q (ma'ruzadan tashqari: O'zbekiston - dunyodagi "
       "ikki karra dengizga chiqa olmaydigan ikki davlatdan biri, ikkinchisi Lixtenshteyn).",
       "Узбекистан в центре Центральной Азии: единственная страна, граничащая со всеми четырьмя остальными государствами региона — "
       "Казахстаном, Кыргызстаном, Таджикистаном и Туркменистаном; на юге граничит и с Афганистаном. Богат золотом, газом, ураном и "
       "хлопком, сердце Великого шёлкового пути. Лекция называет и трудность: нет выхода к морю (вне лекции: Узбекистан — одна из двух "
       "в мире стран, «дважды» отрезанных от моря, вторая — Лихтенштейн).",
       "Uzbekistan sits at the centre of Central Asia: the only country bordering all four other states of the region (Kazakhstan, "
       "Kyrgyzstan, Tajikistan, Turkmenistan), and it borders Afghanistan to the south. It is rich in gold, gas, uranium and cotton, "
       "the heart of the Great Silk Road. The lecture also names the difficulty: no access to the sea (beyond the lecture: Uzbekistan is "
       "one of the world's two doubly landlocked countries, the other being Liechtenstein).")),
    (L("Bosqichlar", "Этапы", "Stages"),
     L("Ma'ruza to'rt bosqichni ajratadi: 1990 yillar boshi - \"har tomonga qarab\": AQSh, Yevropa, Turkiya, Yaqin Sharq bilan aloqalar; "
       "1990 yillar oxiri - 2000 yillar boshi - xavfsizlikka yo'naltirilgan (Afg'onistondagi beqarorlik); 2010 yillar boshi - "
       "muvozanatli yondashuv (Rossiya, Xitoy, G'arb bir vaqtda); 2016 yildan - \"ochiq diplomatiya\": qo'shnilar bilan chegara, suv va "
       "transport masalalari hal qilindi, Markaziy Osiyo sammitlari, iqtisodiy diplomatiya.",
       "Лекция выделяет четыре этапа: начало 1990-х — «во все стороны»: связи с США, Европой, Турцией, Ближним Востоком; конец 1990-х — "
       "начало 2000-х — упор на безопасность (нестабильность в Афганистане); начало 2010-х — сбалансированный подход (Россия, Китай, "
       "Запад одновременно); с 2016 года — «открытая дипломатия»: с соседями решены вопросы границ, воды и транспорта, саммиты "
       "Центральной Азии, экономическая дипломатия.",
       "The lecture names four stages: the early 1990s, \"facing every way\": ties with the USA, Europe, Turkey and the Middle East; the "
       "late 1990s to early 2000s, security first (instability in Afghanistan); the early 2010s, a balanced approach (Russia, China and "
       "the West at once); and from 2016, \"open diplomacy\": border, water and transport issues settled with neighbours, Central Asian "
       "summits, economic diplomacy.")),
    (L("Asosiy hamkorlar", "Главные партнёры", "Main partners"),
     L("Markaziy Osiyo - bosh ustuvor yo'nalish. Rossiya: strategik hamkorlik (2004 yil 16 iyun), ittifoqchilik munosabatlari "
       "(2005 yil 14 noyabr), deklaratsiya (2012 yil 4 iyun). Xitoy: strategik hamkorlik (2012 yil 6 iyun), har tomonlama strategik "
       "sheriklik (2017 yil 12 may). AQSh: strategik sheriklik deklaratsiyasi (2002 yil 12 mart). Shuningdek Yevropa Ittifoqi, Turkiya, "
       "Koreya, Yaponiya, Hindiston, Pokiston, Islom hamkorlik tashkiloti.",
       "Центральная Азия — главный приоритет. Россия: стратегическое партнёрство (16 июня 2004), союзнические отношения (14 ноября 2005), "
       "декларация (4 июня 2012). Китай: стратегическое партнёрство (6 июня 2012), всеобъемлющее стратегическое партнёрство (12 мая 2017). "
       "США: декларация о стратегическом партнёрстве (12 марта 2002). А также Евросоюз, Турция, Корея, Япония, Индия, Пакистан, "
       "Организация исламского сотрудничества.",
       "Central Asia comes first. Russia: strategic partnership (16 June 2004), allied relations (14 November 2005), a declaration (4 June "
       "2012). China: strategic partnership (6 June 2012), comprehensive strategic partnership (12 May 2017). USA: a strategic partnership "
       "declaration (12 March 2002). Also the European Union, Turkey, Korea, Japan, India, Pakistan and the Organisation of Islamic "
       "Cooperation.")),
    (L("Raqamlarda", "В цифрах", "In numbers"),
     L("Ma'ruzaga ko'ra: O'zbekiston 130 dan ortiq davlat bilan diplomatik aloqada, 100 dan ortiq xalqaro tashkilot a'zosi. Toshkentda "
       "44 ta xorijiy elchixona, 17 ta xalqaro tashkilot vakolatxonasi; xorijda O'zbekistonning 55 ta diplomatik va konsullik "
       "vakolatxonasi bor.",
       "По лекции: Узбекистан поддерживает дипломатические отношения более чем со 130 государствами и состоит более чем в 100 "
       "международных организациях. В Ташкенте 44 иностранных посольства и 17 представительств международных организаций; за рубежом — "
       "55 дипломатических и консульских представительств Узбекистана.",
       "According to the lecture: Uzbekistan has diplomatic relations with more than 130 states and belongs to over 100 international "
       "organisations. Tashkent hosts 44 foreign embassies and 17 offices of international organisations; Uzbekistan has 55 diplomatic and "
       "consular missions abroad.")),
  ],
  sc=[MAP('ca', [
        ST(L("Mintaqa markazida", "В центре региона", "At the centre of the region"), L("O'zbekiston - Markaziy Osiyoning yuragi.", "Узбекистан — сердце Центральной Азии.",
           "Uzbekistan, the heart of Central Asia."), hi={'UZB': '#13a58a'}, focus=(64, 41, 1)),
        ST(L("Besh qo'shni", "Пять соседей", "Five neighbours"), L("Qozog'iston, Qirg'iziston, Tojikiston, Turkmaniston va Afg'oniston bilan chegaradosh.",
           "Граничит с Казахстаном, Кыргызстаном, Таджикистаном, Туркменистаном и Афганистаном.", "It borders Kazakhstan, Kyrgyzstan, Tajikistan, Turkmenistan and Afghanistan."),
           hi={'UZB': '#13a58a', 'KAZ': '#c9a227', 'KGZ': '#e05d7b', 'TJK': '#7c5cff', 'TKM': '#1d6fa5', 'AFG': '#888888'}, seq=True, focus=(66, 41, 0.8)),
        ST(L("Dengizdan uzoq", "Далеко от моря", "Far from the sea"), L("Eng yaqin okeangacha ikki davlat chegarasini kesib o'tish kerak.",
           "До ближайшего океана нужно пересечь границы двух государств.", "Reaching the nearest ocean means crossing two countries' borders."),
           hi={'UZB': '#13a58a'}, pins=[_p(66.96, 39.65, "Samarqand", "Самарканд", "Samarkand"), _p(69.28, 41.31, "Toshkent", "Ташкент", "Tashkent")], focus=(64, 38, 0.6), sea=True),
      ]),
      TL([
        EV('1991.08.31', L("Mustaqillik", "Независимость", "Independence"), L("Tashqi siyosat mustaqil yuritila boshlandi.", "Началась самостоятельная внешняя политика.",
           "An independent foreign policy began."), '🇺🇿', '#13a58a'),
        EV('1996.12.26', L("Tashqi siyosat qonuni", "Закон о внешней политике", "The foreign-policy law"), L("7 modda, bloklarga qo'shilmaslik.", "7 статей, неприсоединение к блокам.",
           "7 articles; no blocs."), '📜', '#c9a227'),
        EV('2002.03.12', L("AQSh bilan deklaratsiya", "Декларация с США", "Declaration with the USA"), L("Strategik sheriklik asoslari.", "Основы стратегического партнёрства.",
           "The bases of strategic partnership."), '🤝', '#1d6fa5'),
        EV('2012.09.10', L("Tashqi siyosat konsepsiyasi", "Концепция внешней политики", "Foreign-policy concept"), L("1996 yilgi qonun o'rnini oldi.", "Заменила закон 1996 года.",
           "Replaced the 1996 law."), '📘', '#c9a227'),
        EV('2017.02.07', L("Harakatlar strategiyasi", "Стратегия действий", "Action Strategy"), L("5-yo'nalish: amaliy tashqi siyosat.", "5-е направление: практичная внешняя политика.",
           "Direction 5: a practical foreign policy."), '🧭', '#e05d7b'),
        EV('2023', L("\"O'zbekiston - 2030\"", "«Узбекистан — 2030»", "\"Uzbekistan 2030\""), L("Tashqi siyosatning bugungi vazifasi.", "Сегодняшняя задача внешней политики.",
           "Today's task for foreign policy."), '🚀', '#13a58a'),
      ]),
      BARS(L("ta", "шт.", "count"), [
        (L("Diplomatik aloqalar", "Дипотношения", "Diplomatic ties"), 130), (L("Xalqaro tashkilotlar", "Междунар. организации", "International bodies"), 100),
        (L("Xorijdagi vakolatxonalar", "Представительства за рубежом", "Missions abroad"), 55), (L("Toshkentdagi elchixonalar", "Посольства в Ташкенте", "Embassies in Tashkent"), 44)],
        [ST(L("Ochiq diplomatiya raqamlarda", "Открытая дипломатия в цифрах", "Open diplomacy in numbers"), L("Ma'ruza ma'lumotlari (\"dan ortiq\" - eng kam qiymat).",
            "Данные лекции («более чем» — минимальное значение).", "The lecture's figures (\"more than\" shown as the minimum)."), on=[0, 1, 2, 3])]),
  ],
  quiz=[
    Q(L("O'zbekiston qaysi harbiy-siyosiy bloklarga qo'shiladi?", "В какие военно-политические блоки вступает Узбекистан?", "Which military-political blocs does Uzbekistan join?"),
      [L("Hech qaysisiga", "Ни в какие", "None"), L("NATO", "НАТО", "NATO"), L("Faqat qo'shnilar bilan", "Только с соседями", "Only with neighbours"), L("Har qanday", "В любые", "Any")], 0,
      L("Bloklarga qo'shilmaslik - tashqi siyosat tamoyili.", "Неприсоединение к блокам — принцип внешней политики.", "Joining no blocs is a principle of its foreign policy.")),
    Q(L("1996 yildagi tashqi siyosat qonunining 6-moddasi nimani kafolatlaydi?", "Что гарантирует статья 6 закона о внешней политике 1996 г.?", "What does article 6 of the 1996 foreign-policy law guarantee?"),
      [L("Davlatlararo tuzilma harbiy blokka aylansa, undan chiqish huquqini", "Право выйти из межгосударственной структуры, если она станет военным блоком", "The right to leave an interstate body that turns into a military bloc"),
       L("Har qanday harbiy blokka kirish huquqini", "Право вступать в любой военный блок", "The right to join any military bloc"),
       L("Chet el harbiy bazalarini joylashtirishni", "Размещение иностранных военных баз", "Hosting foreign military bases"),
       L("Qo'shnilar bilan umumiy armiya tuzishni", "Создание общей армии с соседями", "Forming a joint army with neighbours")], 0,
      L("6-modda: davlatlararo tuzilma harbiy-siyosiy blokka aylansa, O'zbekiston undan chiqish huquqini saqlab qoladi.", "Статья 6: если структура станет военным блоком, Узбекистан вправе из неё выйти.", "Article 6: if an interstate body becomes a military bloc, Uzbekistan may leave it.")),
    Q(L("Markaziy Osiyoning barcha davlatlari bilan chegaradosh yagona davlat qaysi?", "Какая страна единственная граничит со всеми государствами Центральной Азии?",
        "Which is the only country bordering every Central Asian state?"),
      [L("O'zbekiston", "Узбекистан", "Uzbekistan"), L("Qozog'iston", "Казахстан", "Kazakhstan"), L("Tojikiston", "Таджикистан", "Tajikistan"), L("Turkmaniston", "Туркменистан", "Turkmenistan")], 0,
      L("Shu sababli u mintaqaviy transport va integratsiya markazi.", "Поэтому он — центр транспорта и интеграции региона.", "That makes it the region's hub for transport and integration.")),
    Q(L("2016 yildan keyingi tashqi siyosat ma'ruzada qanday nomlanadi?", "Как в лекции названа внешняя политика после 2016 года?", "What does the lecture call the foreign policy after 2016?"),
      [L("Ochiq diplomatiya", "Открытая дипломатия", "Open diplomacy"), L("Yopiq eshiklar", "Закрытые двери", "Closed doors"), L("Faqat xavfsizlik", "Только безопасность", "Security only"), L("Bloklar siyosati", "Политика блоков", "Bloc politics")], 0,
      L("Qo'shnilar bilan muammolar hal qilindi, mintaqaviy sammitlar boshlandi.", "Решены проблемы с соседями, начались региональные саммиты.", "Problems with neighbours were solved and regional summits began.")),
  ])

# ------------------------------------------------------------------------------------------------ 2
T(id='glob2', ic='🕊️',
  t=L("O'zbekistonning jahon hamjamiyati bilan aloqalarining boshlanishi", "Начало связей Узбекистана с мировым сообществом",
      "Uzbekistan's first steps into the world community"),
  why=L("1991 yilda SSSR tarqaldi, ikki qutbli dunyo ko'p qutbliga aylandi. Yangi mustaqil O'zbekiston bir necha oy ichida dunyo "
        "tomonidan tan olindi, BMT va YeXHT a'zosi bo'ldi. Kim birinchi tan oldi, qaysi tashkilotlarga qachon kirdik va BMT minbaridan "
        "qanday tashabbuslar aytildi - shu mavzuda.",
        "В 1991 году распался СССР, двухполярный мир стал многополярным. Новый независимый Узбекистан за несколько месяцев получил "
        "признание мира, стал членом ООН и ОБСЕ. Кто признал первым, куда и когда мы вступили, какие инициативы прозвучали с трибуны ООН — "
        "об этом тема.",
        "In 1991 the USSR broke up and the two-pole world became multipolar. Within months the newly independent Uzbekistan was recognised "
        "by the world and joined the UN and the OSCE. Who recognised it first, which bodies it joined and when, and which initiatives it "
        "voiced at the UN: that is this topic."),
  th=[
    (L("Yangi dunyo", "Новый мир", "A new world"),
     L("Ma'ruza SSSR tarqalgandan keyingi to'rt muammoni sanaydi: kuchlar muvozanati buzildi, dunyo ko'p qutbli bo'ldi; davlatlar "
       "o'rtasida ijtimoiy-iqtisodiy tengsizlik o'sdi; ekstremizm, etnik va diniy nizolar barqarorlikka tahdid soldi; yadro urushi xavfi "
       "kamaygan bo'lsa-da, ommaviy qirg'in quroli va ekologik muammolar saqlanib qoldi.",
       "Лекция называет четыре проблемы после распада СССР: нарушен баланс сил, мир стал многополярным; выросло социально-экономическое "
       "неравенство между странами; экстремизм, этнические и религиозные конфликты угрожают стабильности; угроза ядерной войны снизилась, "
       "но оружие массового поражения и экологические проблемы остались.",
       "The lecture lists four problems after the USSR's collapse: the balance of power broke and the world became multipolar; social and "
       "economic inequality between countries grew; extremism and ethnic and religious conflicts threatened stability; and although the "
       "risk of nuclear war fell, weapons of mass destruction and ecological problems remained.")),
    (L("Imkoniyat va qiyinchiliklar", "Возможности и трудности", "Strengths and difficulties"),
     L("Imkoniyatlar: transport va energetika markazidagi joy, qulay iqlim va qadimiy dehqonchilik, boy xomashyo, eksportga qodir "
       "tarmoqlar, sivilizatsiyaga qo'shgan hissa. Qiyinchiliklar: mintaqada kommunikatsiyalarning nomaqbul rivoji, suv tanqisligi va "
       "Orol fojiasi, atrofdagi kuchli davlatlarning bir-biriga mos kelmaydigan manfaatlari.",
       "Возможности: место в центре транспорта и энергетики, благоприятный климат и древнее земледелие, богатое сырьё, экспортные "
       "отрасли, вклад в цивилизацию. Трудности: слабо развитые коммуникации региона, нехватка воды и Аральская катастрофа, несовместимые "
       "интересы сильных соседних держав.",
       "Strengths: a place at the centre of transport and energy routes, a good climate and ancient farming, rich raw materials, export "
       "industries, and a contribution to civilisation. Difficulties: poorly developed regional communications, water shortage and the Aral "
       "disaster, and the clashing interests of the strong powers around.")),
    (L("Birinchi tan olishlar", "Первые признания", "The first recognitions"),
     L("Turkiya 1991 yil 16 dekabrda O'zbekistonni birinchi bo'lib tan oldi. Keyin AQSh (25 dekabr), Hindiston (26 dekabr), Xitoy "
       "(27 dekabr). 1992 yil yanvar-fevralida Germaniya, Buyuk Britaniya, Fransiya, Italiya diplomatik aloqalar o'rnatdi. 1992 yilda "
       "Toshkent va Vashingtonda elchixonalar ochildi.",
       "Турция первой признала Узбекистан 16 декабря 1991 года. Затем США (25 декабря), Индия (26 декабря), Китай (27 декабря). В "
       "январе–феврале 1992 года дипотношения установили Германия, Великобритания, Франция, Италия. В 1992 году открылись посольства в "
       "Ташкенте и Вашингтоне.",
       "Turkey was the first to recognise Uzbekistan, on 16 December 1991. Then came the USA (25 December), India (26 December) and China "
       "(27 December). In January and February 1992 Germany, Britain, France and Italy established diplomatic relations. In 1992 embassies "
       "opened in Tashkent and Washington.")),
    (L("BMT va YeXHT", "ООН и ОБСЕ", "The UN and the OSCE"),
     L("O'zbekiston 1992 yil 30 yanvarda Yevropada Xavfsizlik va Hamkorlik Kengashiga (hozirgi YeXHT), 1992 yil 2 martda Birlashgan "
       "Millatlar Tashkilotiga qabul qilindi. 1993 yil fevralda Toshkentda BMT vakolatxonasi ochildi: unda BMT Taraqqiyot dasturi, "
       "UNICEF, Jahon sog'liqni saqlash tashkiloti va boshqalar ishlaydi. 1991 yil 21 dekabrda MDH tuzildi, O'zbekiston uning "
       "ta'sischilaridan.",
       "Узбекистан принят в СБСЕ (ныне ОБСЕ) 30 января 1992 года и в Организацию Объединённых Наций 2 марта 1992 года. В феврале 1993 "
       "года в Ташкенте открылось представительство ООН: в нём работают ПРООН, ЮНИСЕФ, ВОЗ и другие. 21 декабря 1991 года создано СНГ, "
       "Узбекистан — один из его учредителей.",
       "Uzbekistan joined the CSCE (today's OSCE) on 30 January 1992 and the United Nations on 2 March 1992. In February 1993 a UN office "
       "opened in Tashkent, home to the UNDP, UNICEF, the WHO and others. On 21 December 1991 the CIS was created, with Uzbekistan among its "
       "founders.")),
    (L("BMT minbaridan", "С трибуны ООН", "From the UN rostrum"),
     L("1993 yil 28 sentabr, BMT Bosh Assambleyasining 48-sessiyasi va 1995 yil 50-yubiley sessiyasida I. Karimov tashqi siyosat "
       "yo'nalishlarini aytdi; Markaziy Osiyoni yadro qurolidan xoli hudud qilish va Orolni qutqarish takliflari ilgari surildi. 2017 yil "
       "19 sentabr, 72-sessiyada Sh. Mirziyoyev Yoshlar huquqlari konvensiyasi va \"Ma'rifat va diniy bag'rikenglik\" rezolyutsiyasini "
       "taklif qildi.",
       "28 сентября 1993 года, на 48-й сессии Генассамблеи ООН, и в 1995 году, на юбилейной 50-й, И. Каримов изложил направления "
       "внешней политики; выдвинуты предложения о зоне, свободной от ядерного оружия, в Центральной Азии и о спасении Арала. 19 сентября "
       "2017 года, на 72-й сессии, Ш. Мирзиёев предложил конвенцию о правах молодёжи и резолюцию «Просвещение и религиозная терпимость».",
       "On 28 September 1993, at the 48th UN General Assembly, and in 1995 at the 50th jubilee session, I. Karimov set out the foreign "
       "policy's directions, proposing a nuclear-weapon-free zone in Central Asia and the rescue of the Aral Sea. On 19 September 2017, at "
       "the 72nd session, Sh. Mirziyoyev proposed a convention on the rights of youth and the resolution \"Enlightenment and religious "
       "tolerance\".")),
    (L("YuNESKO", "ЮНЕСКО", "UNESCO"),
     L("1993 yil 29 oktabrda O'zbekiston YuNESKOga qabul qilindi; o'sha kuni Ulug'bek tavalludining 600 yilligi YuNESKO dasturiga "
       "kiritildi (1994 yil Parijda Ulug'bek haftaligi). 1995 yil iyulda Samarqandda Markaziy Osiyo tadqiqotlari xalqaro instituti "
       "ochildi. 1996 yil Amir Temur tavalludining 660 yilligi YuNESKO bilan nishonlandi. Xiva, Buxoro, Shahrisabz Jahon merosi "
       "ro'yxatiga kiritildi.",
       "29 октября 1993 года Узбекистан принят в ЮНЕСКО; в тот же день 600-летие Улугбека включено в программу ЮНЕСКО (1994 — неделя "
       "Улугбека в Париже). В июле 1995 года в Самарканде открыт Международный институт центральноазиатских исследований. В 1996 году "
       "660-летие Амира Темура отмечено с ЮНЕСКО. Хива, Бухара, Шахрисабз включены в список Всемирного наследия.",
       "On 29 October 1993 Uzbekistan joined UNESCO; the same day Ulugbek's 600th anniversary entered UNESCO's programme (an Ulugbek week "
       "in Paris in 1994). In July 1995 the International Institute for Central Asian Studies opened in Samarkand. In 1996 Amir Temur's "
       "660th anniversary was marked with UNESCO. Khiva, Bukhara and Shakhrisabz entered the World Heritage List.")),
    (L("Iqtisodiy aloqalarning boshlanishi", "Начало экономических связей", "The first economic ties"),
     L("1996 yil boshigacha 200 ta o'zbek-amerika qo'shma korxonasi tuzildi, jumladan Muruntovda Newmont bilan oltin ajratuvchi korxona "
       "(Zarafshon). Janubiy Koreya bilan UzDaewoo avto va elektronika. 1994 yil 10 yanvarda O'zbekiston va Qozog'iston yagona iqtisodiy "
       "makon tuzdi, keyin Qirg'iziston, so'ng Tojikiston qo'shildi. 1994 yil 14 yanvarda Nukusda Orol masalasida besh Prezident "
       "uchrashdi.",
       "К началу 1996 года создано 200 узбекско-американских совместных предприятий, в том числе предприятие с Newmont по извлечению "
       "золота на Мурунтау (Зарафшан). С Южной Кореей — УзДэу авто и электроника. 10 января 1994 года Узбекистан и Казахстан создали "
       "единое экономическое пространство, затем присоединились Кыргызстан и Таджикистан. 14 января 1994 года в Нукусе по Аралу "
       "встретились пять президентов.",
       "By early 1996 there were 200 Uzbek-American joint ventures, among them a gold-extraction venture with Newmont at Muruntau "
       "(Zarafshan). With South Korea: UzDaewoo cars and electronics. On 10 January 1994 Uzbekistan and Kazakhstan formed a single economic "
       "space, later joined by Kyrgyzstan and then Tajikistan. On 14 January 1994 five presidents met in Nukus about the Aral Sea.")),
  ],
  sc=[MAP('globe', [
        ST(L("1991 yil dekabr", "Декабрь 1991", "December 1991"), L("Yangi davlat dunyo xaritasida.", "Новое государство на карте мира.", "A new state on the world map."),
           hi={'UZB': '#13a58a'}, pins=[_p(*_TAS, "Toshkent", "Ташкент", "Tashkent")], focus=(69, 41, 1.6)),
        ST(L("16 dekabr: Turkiya - birinchi", "16 декабря: Турция — первая", "16 December: Turkey first"), L("Tarixiy, madaniy va til yaqinligi asosida.",
           "На основе исторической, культурной и языковой близости.", "Because of historical, cultural and linguistic closeness."),
           hi={'UZB': '#13a58a', 'TUR': '#e05d7b'}, pins=[_p(32.85, 39.93, "Anqara", "Анкара", "Ankara")], arcs=[_arc(32.85, 39.93)], focus=(50, 40, 1.3)),
        ST(L("25-27 dekabr: AQSh, Hindiston, Xitoy", "25–27 декабря: США, Индия, Китай", "25-27 December: USA, India, China"), L("Uch yirik davlat ketma-ket tan oldi.",
           "Три крупные державы признали одна за другой.", "Three major powers recognised it one after another."),
           hi={'UZB': '#13a58a', 'USA': '#1d6fa5', 'IND': '#f4a261', 'CHN': '#c9a227'}, seq=True,
           arcs=[_arc(-77.04, 38.9), _arc(77.2, 28.6), _arc(116.4, 39.9)], focus=(40, 35, 0.75)),
        ST(L("1992 yil boshi: Yevropa", "Начало 1992: Европа", "Early 1992: Europe"), L("Germaniya, Buyuk Britaniya, Fransiya, Italiya.", "Германия, Великобритания, Франция, Италия.",
           "Germany, Britain, France, Italy."), hi={'UZB': '#13a58a', 'DEU': '#7c5cff', 'GBR': '#7c5cff', 'FRA': '#7c5cff', 'ITA': '#7c5cff'}, seq=True,
           arcs=[_arc(13.4, 52.5), _arc(-0.13, 51.5), _arc(2.35, 48.86), _arc(12.5, 41.9)], focus=(35, 47, 1.2)),
        ST(L("2 mart 1992: BMT", "2 марта 1992: ООН", "2 March 1992: the UN"), L("O'zbekiston BMTga qabul qilindi; Nyu-Yorkdagi bosh qarorgoh.",
           "Узбекистан принят в ООН; штаб-квартира в Нью-Йорке.", "Uzbekistan joined the UN, headquartered in New York."),
           hi={'UZB': '#13a58a'}, pins=[_p(-73.97, 40.75, "BMT, Nyu-York", "ООН, Нью-Йорк", "UN, New York")], arcs=[_arc(-73.97, 40.75)], focus=(-10, 45, 0.8)),
      ]),
      TL([
        EV('1991.12.16', L("Turkiya tan oldi", "Признание Турции", "Turkey recognises"), L("Birinchi davlat.", "Первое государство.", "The first state."), '🇹🇷', '#e05d7b'),
        EV('1991.12.21', L("MDH tuzildi", "Создано СНГ", "CIS founded"), L("O'zbekiston - ta'sischi.", "Узбекистан — учредитель.", "Uzbekistan a founder."), '🤝', '#c9a227'),
        EV('1992.01.30', L("YeXHK (YeXHT)", "СБСЕ (ОБСЕ)", "CSCE (OSCE)"), L("A'zolik.", "Членство.", "Membership."), '🛡️', '#7c5cff'),
        EV('1992.03.02', L("BMT", "ООН", "UN"), L("Teng huquqli a'zo.", "Равноправный член.", "An equal member."), '🇺🇳', '#1d6fa5'),
        EV('1993.09.28', L("BMT 48-sessiyasi", "48-я сессия ООН", "48th UN session"), L("Karimov nutqi: tinchlik, yadrosiz hudud, Orol.", "Речь Каримова: мир, безъядерная зона, Арал.",
           "Karimov's speech: peace, a nuclear-free zone, the Aral."), '🎙️', '#1d6fa5'),
        EV('1993.10.29', L("YuNESKO", "ЮНЕСКО", "UNESCO"), L("A'zolik; Ulug'bek 600 yilligi.", "Членство; 600-летие Улугбека.", "Membership; Ulugbek's 600th anniversary."), '🏛️', '#13a58a'),
        EV('1994.01.14', L("Nukus uchrashuvi", "Встреча в Нукусе", "The Nukus meeting"), L("Orolni qutqarish masalasi.", "Спасение Арала.", "Saving the Aral Sea."), '💧', '#3a86ff'),
        EV('2017.09.19', L("BMT 72-sessiyasi", "72-я сессия ООН", "72nd UN session"), L("\"Ma'rifat va diniy bag'rikenglik\".", "«Просвещение и религиозная терпимость».",
           "\"Enlightenment and religious tolerance\"."), '🎙️', '#e05d7b'),
      ]),
  ],
  quiz=[
    Q(L("O'zbekiston mustaqilligini birinchi bo'lib qaysi davlat tan oldi?", "Какое государство первым признало независимость Узбекистана?", "Which state recognised Uzbekistan first?"),
      [L("Turkiya", "Турция", "Turkey"), L("AQSh", "США", "USA"), L("Rossiya", "Россия", "Russia"), L("Xitoy", "Китай", "China")], 0,
      L("1991 yil 16 dekabrda.", "16 декабря 1991 года.", "On 16 December 1991.")),
    Q(L("Toshkentda BMT vakolatxonasi ochilgach, unda qaysi tashkilotlar ishlay boshladi?", "Какие организации стали работать в представительстве ООН в Ташкенте?", "Which bodies came to work in the UN office in Tashkent?"),
      [L("BMTTD, YUNISEF, JSST va boshqalar", "ПРООН, ЮНИСЕФ, ВОЗ и другие", "The UNDP, UNICEF, the WHO and others"),
       L("NATO va KXShT", "НАТО и ОДКБ", "NATO and the CSTO"),
       L("Faqat Jahon banki", "Только Всемирный банк", "Only the World Bank"),
       L("Yevropa Ittifoqi kengashi", "Совет Евросоюза", "The Council of the EU")], 0,
      L("Toshkentdagi BMT vakolatxonasida BMTTD, YUNISEF, JSST va boshqa tashkilotlar ishlaydi.", "В представительстве ООН в Ташкенте работают ПРООН, ЮНИСЕФ, ВОЗ и другие.", "The UN office in Tashkent is home to the UNDP, UNICEF, the WHO and others.")),
    Q(L("1993 va 1995 yillarda BMT minbaridan O'zbekiston qanday takliflar bilan chiqdi?", "Что Узбекистан предложил с трибуны ООН в 1993 и 1995 гг.?", "What did Uzbekistan propose from the UN rostrum in 1993 and 1995?"),
      [L("Markaziy Osiyoni yadro qurolidan xoli zona qilish va Orolni qutqarish", "Безъядерную зону в Центральной Азии и спасение Арала", "A nuclear-weapon-free zone in Central Asia and saving the Aral Sea"),
       L("Yangi harbiy blok tuzish", "Создать новый военный блок", "Forming a new military bloc"),
       L("BMT shtab-kvartirasini Toshkentga ko'chirish", "Перенести штаб ООН в Ташкент", "Moving the UN headquarters to Tashkent"),
       L("Yagona Osiyo valyutasini joriy etish", "Ввести единую азиатскую валюту", "A single Asian currency")], 0,
      L("I. Karimov BMT minbaridan yadro qurolidan xoli zona va Orolni qutqarishni taklif qildi.", "И. Каримов предложил безъядерную зону и спасение Арала.", "I. Karimov proposed a nuclear-weapon-free zone and saving the Aral.")),
    Q(L("Markaziy Osiyo tadqiqotlari xalqaro instituti (YuNESKO) qaysi shaharda?", "В каком городе Международный институт центральноазиатских исследований (ЮНЕСКО)?",
        "In which city is UNESCO's International Institute for Central Asian Studies?"),
      [L("Samarqand", "Самарканд", "Samarkand"), L("Toshkent", "Ташкент", "Tashkent"), L("Buxoro", "Бухара", "Bukhara"), L("Xiva", "Хива", "Khiva")], 0,
      L("1995 yil iyulda ochilgan.", "Открыт в июле 1995 года.", "Opened in July 1995.")),
  ])

# ------------------------------------------------------------------------------------------------ 3
T(id='glob3', ic='🌍',
  t=L("Yevropa va Osiyo mamlakatlari bilan aloqalarning boshlanishi", "Начало связей со странами Европы и Азии",
      "The first ties with Europe and Asia"),
  why=L("Mustaqillikdan keyin O'zbekiston ikki tomonga - G'arbdagi Yevropa va Sharqdagi Osiyoga - ochildi. Yevropa Ittifoqi bilan "
        "sheriklik bitimi, Germaniya, Fransiya, Italiya bilan tashriflar, Xitoy, Koreya, Yaponiya, Hindiston bilan savdo va elchixonalar "
        "keyingi o'n yilliklar hamkorligining poydevori bo'ldi.",
        "После независимости Узбекистан открылся в обе стороны — к Европе на западе и к Азии на востоке. Соглашение о партнёрстве с "
        "Евросоюзом, визиты в Германию, Францию, Италию, торговля и посольства с Китаем, Кореей, Японией, Индией стали фундаментом "
        "сотрудничества следующих десятилетий.",
        "After independence Uzbekistan opened both ways: to Europe in the west and to Asia in the east. The partnership agreement with the "
        "European Union, visits to Germany, France and Italy, and trade and embassies with China, Korea, Japan and India laid the "
        "foundation for decades of cooperation."),
  th=[
    (L("Yevropa Ittifoqi", "Европейский союз", "The European Union"),
     L("1996 yil 21 iyunda Florensiyada O'zbekiston va Yevropa Ittifoqi o'rtasida \"Sheriklik va hamkorlik to'g'risidagi bitim\" "
       "imzolandi va 1999 yil 1 iyuldan kuchga kirdi. Dastlabki yillarda Yevropa Ittifoqi mamlakatlarining 145 firma va kompaniyasi "
       "vakolatxonasi akkreditatsiya qilindi; yevropalik sarmoyadorlar ishtirokida 491 korxona ishladi, ulardan 111 tasi 100 foiz "
       "Yevropa kapitaliga ega edi.",
       "21 июня 1996 года во Флоренции подписано «Соглашение о партнёрстве и сотрудничестве» Узбекистана и Евросоюза; оно вступило в силу "
       "1 июля 1999 года. В первые годы аккредитованы представительства 145 фирм и компаний стран ЕС; работало 491 предприятие с "
       "участием европейских инвесторов, из них 111 — со 100% европейским капиталом.",
       "On 21 June 1996 in Florence Uzbekistan and the European Union signed the \"Partnership and Cooperation Agreement\", in force from "
       "1 July 1999. In the first years 145 firms and companies from EU countries opened accredited offices; 491 enterprises worked with "
       "European investors, 111 of them wholly European-owned.")),
    (L("Germaniya", "Германия", "Germany"),
     L("Hamkorlikning shartnomaviy-huquqiy bazasi yaratildi, siyosiy muloqot turli darajada yo'lga qo'yildi. I. Karimov Germaniyaga "
       "1993, 1995 va 2001 yillarda rasmiy tashrif buyurdi; GFR Prezidenti R. Hertsog 1995 yilda O'zbekistonga davlat tashrifi bilan "
       "keldi. Germaniya bilan telefon tarmoqlari yangilandi.",
       "Создана договорно-правовая база, налажен политический диалог разного уровня. И. Каримов посещал Германию с официальными визитами "
       "в 1993, 1995 и 2001 годах; президент ФРГ Р. Херцог совершил государственный визит в Узбекистан в 1995 году. С Германией "
       "модернизированы телефонные сети.",
       "A treaty and legal base was built and political dialogue set up at several levels. I. Karimov paid official visits to Germany in "
       "1993, 1995 and 2001; German President R. Herzog made a state visit to Uzbekistan in 1995. Telephone networks were modernised with "
       "Germany.")),
    (L("Fransiya va Italiya", "Франция и Италия", "France and Italy"),
     L("1993 yil 28-30 oktabrda I. Karimovning Fransiyaga tashrifida ikki davlat iqtisodiy aloqalariga asos solindi; O'zbekiston Milliy "
       "banki va \"Crédit Commercial de France\" banki o'rtasida Buxoroda neftni qayta ishlash bo'yicha bitim imzolandi. Italiya: I. "
       "Karimov 1996 yil iyun va 2000 yil noyabrda tashrif buyurdi, Italiya Prezidenti O. Skalfaro 1997 yil mayda javob tashrifi bilan "
       "keldi.",
       "Во время визита И. Каримова во Францию 28–30 октября 1993 года заложены основы экономических связей; Национальный банк "
       "Узбекистана и банк «Crédit Commercial de France» подписали соглашение по переработке нефти в Бухаре. Италия: визиты И. Каримова "
       "в июне 1996 и ноябре 2000 года, ответный визит президента Италии О. Скальфаро в мае 1997 года.",
       "During I. Karimov's visit to France on 28-30 October 1993 the bases of economic ties were laid; the National Bank of Uzbekistan and "
       "Crédit Commercial de France signed an agreement on oil refining in Bukhara. Italy: I. Karimov visited in June 1996 and November "
       "2000, and Italian President O. Scalfaro made a return visit in May 1997.")),
    (L("Ta'lim ko'prigi", "Мост образования", "A bridge of learning"),
     L("Toshkentda 2002 yildan Xalqaro Vestminster universiteti ishlaydi; Kembrij universiteti bilan hamkorlikda Yuqori texnologiyalar "
       "o'quv-eksperimental markazi tashkil etildi. Shveytsariyaning Altendorf shahrida O'zbekiston Savdo uyi ochildi - Yevropada biznes "
       "aloqalari markazi.",
       "С 2002 года в Ташкенте работает Международный Вестминстерский университет; с Кембриджским университетом создан учебно-"
       "экспериментальный центр высоких технологий. В швейцарском Альтендорфе открыт Торговый дом Узбекистана — центр деловых связей в "
       "Европе.",
       "Since 2002 Westminster International University has worked in Tashkent; with the University of Cambridge a high-technology "
       "teaching and research centre was set up. In Altendorf, Switzerland, the Uzbekistan Trade House opened as a hub for business in "
       "Europe.")),
    (L("Osiyo: iqtisodiyotdan boshlab", "Азия: начиная с экономики", "Asia: starting with trade"),
     L("Sharq bilan aloqalar iqtisodiy hamkorlikdan boshlandi: Xitoy, Janubiy Koreya, Yaponiya, Hindiston va Malayziya bilan savdo va "
       "sarmoya shartnomalari imzolandi. Xitoy bilan diplomatik munosabatlar 1992 yilda o'rnatildi va savdo tez o'sdi. Koreya bilan "
       "UzDaewoo avto va elektronika qo'shma korxonalari ishladi.",
       "Связи с Востоком начались с экономики: подписаны торговые и инвестиционные соглашения с Китаем, Южной Кореей, Японией, Индией и "
       "Малайзией. С Китаем дипотношения установлены в 1992 году, торговля быстро росла. С Кореей работали СП УзДэу авто и электроника.",
       "Ties with the East began with the economy: trade and investment agreements were signed with China, South Korea, Japan, India and "
       "Malaysia. Diplomatic relations with China were set up in 1992 and trade grew fast. With Korea, the UzDaewoo car and electronics "
       "joint ventures worked.")),
    (L("Elchixonalar va almashinuv", "Посольства и обмены", "Embassies and exchanges"),
     L("1992-1995 yillarda Anqara, Pekin, Dehli, Tehron va Seulda O'zbekiston elchixonalari ishga tushdi. Talabalar almashinuvi, qo'shma "
       "tadqiqotlar boshlandi: O'zbekiston davlat jahon tillari universiteti va boshqa oliygohlar Xitoy, Koreya, Yaponiya universitetlari "
       "bilan shartnomalar imzoladi. Xavfsizlikda ham - terrorizm va ekstremizmga qarshi - Sharq davlatlari bilan hamkorlik kengaydi.",
       "В 1992–1995 годах заработали посольства Узбекистана в Анкаре, Пекине, Дели, Тегеране и Сеуле. Начались студенческие обмены и "
       "совместные исследования: Узбекский государственный университет мировых языков и другие вузы подписали соглашения с "
       "университетами Китая, Кореи, Японии. Расширилось и сотрудничество в безопасности — против терроризма и экстремизма.",
       "In 1992-1995 Uzbek embassies opened in Ankara, Beijing, Delhi, Tehran and Seoul. Student exchanges and joint research began: the "
       "Uzbek State University of World Languages and other universities signed agreements with universities in China, Korea and Japan. "
       "Security cooperation against terrorism and extremism grew too.")),
  ],
  sc=[MAP('world', [
        ST(L("Ikki yo'nalish", "Два направления", "Two directions"), L("G'arbda Yevropa, Sharqda Osiyo.", "На западе — Европа, на востоке — Азия.", "Europe to the west, Asia to the east."),
           board=L("Ikki yo'nalish: Yevropa va Osiyo", "Два направления: Европа и Азия", "Two ways: Europe and Asia"), hi={'UZB': '#13a58a'}, focus=(60, 40, 0.7)),
        ST(L("Florensiya, 1996", "Флоренция, 1996", "Florence, 1996"), L("Yevropa Ittifoqi bilan Sheriklik va hamkorlik bitimi; 1999 yildan kuchda.",
           "Соглашение о партнёрстве и сотрудничестве с ЕС; в силе с 1999 года.", "The Partnership and Cooperation Agreement with the EU, in force from 1999."),
           hi={'UZB': '#13a58a', 'DEU': '#1d6fa5', 'FRA': '#1d6fa5', 'ITA': '#1d6fa5', 'ESP': '#1d6fa5', 'BEL': '#1d6fa5', 'NLD': '#1d6fa5', 'AUT': '#1d6fa5', 'GRC': '#1d6fa5', 'POL': '#1d6fa5'},
           board=L("Florensiya 1996: hamkorlik tuzildi", "Флоренция 1996: партнёрство заключено", "Florence 1996: partnership signed"), pins=[_p(11.25, 43.77, "Florensiya", "Флоренция", "Florence")], arcs=[_arc(11.25, 43.77)], focus=(35, 46, 1.2)),
        ST(L("Yevropa poytaxtlari", "Столицы Европы", "European capitals"), L("Bonn/Berlin 1993-2001, Parij 1993, Rim 1996-2000, Madrid 2003-2009.",
           "Бонн/Берлин 1993–2001, Париж 1993, Рим 1996–2000, Мадрид 2003–2009.", "Bonn/Berlin 1993-2001, Paris 1993, Rome 1996-2000, Madrid 2003-2009."),
           hi={'UZB': '#13a58a', 'DEU': '#7c5cff', 'FRA': '#7c5cff', 'ITA': '#7c5cff', 'ESP': '#7c5cff'}, seq=True,
           board=L("Yevropa poytaxtlarida elchixonalar", "Посольства в столицах Европы", "Embassies in European capitals"), arcs=[_arc(7.1, 50.73), _arc(2.35, 48.86), _arc(12.5, 41.9), _arc(-3.7, 40.42)], focus=(30, 46, 1.1)),
        ST(L("Sharq elchixonalari, 1992-1995", "Посольства на Востоке, 1992–1995", "Embassies in the East, 1992-1995"), L("Anqara, Tehron, Dehli, Pekin, Seul.",
           "Анкара, Тегеран, Дели, Пекин, Сеул.", "Ankara, Tehran, Delhi, Beijing, Seoul."),
           hi={'UZB': '#13a58a', 'TUR': '#e05d7b', 'IRN': '#e05d7b', 'IND': '#e05d7b', 'CHN': '#e05d7b', 'KOR': '#e05d7b'}, seq=True,
           board=L("Sharqda 5 elchixona, 1992-1995", "5 посольств на Востоке, 1992–1995", "5 embassies in the East, 1992-1995"), arcs=[_arc(32.85, 39.93), _arc(51.39, 35.69), _arc(77.2, 28.6), _arc(116.4, 39.9), _arc(126.98, 37.57)], focus=(85, 37, 0.8)),
        ST(L("Savdo hamkorlari", "Торговые партнёры", "Trade partners"), L("Xitoy, Koreya, Yaponiya, Hindiston, Malayziya bilan savdo va sarmoya.",
           "Торговля и инвестиции с Китаем, Кореей, Японией, Индией, Малайзией.", "Trade and investment with China, Korea, Japan, India and Malaysia."),
           hi={'UZB': '#13a58a', 'CHN': '#c9a227', 'KOR': '#c9a227', 'JPN': '#c9a227', 'IND': '#c9a227', 'MYS': '#c9a227'},
           board=L("Osiyo bilan savdo va sarmoya", "Торговля и инвестиции с Азией", "Trade and investment with Asia"), arcs=[_arc(139.7, 35.7), _arc(101.7, 3.14)], focus=(100, 28, 0.7)),
      ]),
      BARS(L("ta", "шт.", "count"), [
        (L("Yevropa firmalari vakolatxonalari", "Представительства фирм ЕС", "EU company offices"), 145),
        (L("Yevropa sarmoyali korxonalar", "Предприятия с европ. капиталом", "Firms with European capital"), 491),
        (L("100% Yevropa kapitali", "100% европ. капитал", "Wholly European-owned"), 111)],
        [ST(L("Yevropa sarmoyasi", "Европейские инвестиции", "European investment"), L("Ma'ruza: dastlabki yillardagi raqamlar.", "Лекция: цифры первых лет.",
            "The lecture's figures for the first years."), on=[0, 1, 2])]),
  ],
  quiz=[
    Q(L("O'zbekiston - YeI Sheriklik va hamkorlik bitimidan keyin nima o'zgardi?", "Что изменилось после Соглашения о партнёрстве с ЕС?", "What followed the Partnership and Cooperation Agreement with the EU?"),
      [L("YeI mamlakatlarining 145 firmasi vakolatxona ochdi, yuzlab korxonalar Yevropa sarmoyasi bilan ishladi", "145 фирм ЕС открыли представительства, сотни предприятий работали с европейским капиталом", "145 EU firms opened offices and hundreds of enterprises worked with European investors"),
       L("O'zbekiston YeIga a'zo bo'ldi", "Узбекистан вступил в ЕС", "Uzbekistan joined the EU"),
       L("Yevropa bilan savdo to'xtadi", "Торговля с Европой прекратилась", "Trade with Europe stopped"),
       L("Yevro O'zbekiston valyutasi bo'ldi", "Евро стал валютой Узбекистана", "The euro became Uzbekistan's currency")], 0,
      L("Ma'ruza: dastlabki yillarda 145 firma vakolatxona ochdi, 491 korxona Yevropa sarmoyasi bilan ishladi.", "Лекция: 145 фирм открыли представительства, 491 предприятие работало с европейцами.", "The lecture: 145 firms opened offices, 491 enterprises worked with European investors.")),
    Q(L("Toshkentda qaysi Britaniya universiteti ishlaydi?", "Какой британский университет работает в Ташкенте?", "Which British university works in Tashkent?"),
      [L("Vestminster xalqaro universiteti", "Международный Вестминстерский университет", "Westminster International University"),
       L("Oksford universiteti", "Оксфордский университет", "Oxford University"),
       L("London iqtisodiyot maktabi", "Лондонская школа экономики", "The London School of Economics"),
       L("Edinburg universiteti", "Эдинбургский университет", "The University of Edinburgh")], 0,
      L("Toshkentda Vestminster xalqaro universiteti ishlaydi; Kembrij bilan yuqori texnologiyalar markazi tuzilgan.", "В Ташкенте работает Вестминстерский университет; с Кембриджем создан центр.", "Westminster International University works in Tashkent; a centre was set up with Cambridge.")),
    Q(L("Buxoroda neftni qayta ishlash bo'yicha bitim qaysi davlat banki bilan imzolangan?", "С банком какой страны подписано соглашение о переработке нефти в Бухаре?",
        "A bank of which country signed the Bukhara oil-refining agreement?"),
      [L("Fransiya", "Франция", "France"), L("Germaniya", "Германия", "Germany"), L("Italiya", "Италия", "Italy"), L("Yaponiya", "Япония", "Japan")], 0,
      L("\"Crédit Commercial de France\", 1993 yilgi tashrif.", "«Crédit Commercial de France», визит 1993 года.", "Crédit Commercial de France, during the 1993 visit.")),
    Q(L("Ma'ruzaga ko'ra, Sharq mamlakatlari bilan aloqalar nimadan boshlandi?", "С чего, по лекции, начались связи со странами Востока?", "According to the lecture, how did ties with the East begin?"),
      [L("Iqtisodiyotdan: savdo va sarmoya bitimlaridan", "С экономики: торговых и инвестиционных соглашений", "With the economy: trade and investment agreements"),
       L("Harbiy ittifoqdan", "С военного союза", "With a military alliance"),
       L("Sport musobaqalaridan", "Со спортивных состязаний", "With sports competitions"),
       L("Umumiy valyutadan", "С общей валюты", "With a common currency")], 0,
      L("Xitoy, Koreya, Yaponiya, Hindiston va Malayziya bilan savdo va sarmoya bitimlari imzolandi.", "Подписаны торговые и инвестиционные соглашения с Китаем, Кореей, Японией, Индией, Малайзией.", "Trade and investment deals were signed with China, Korea, Japan, India and Malaysia.")),
  ])

# ------------------------------------------------------------------------------------------------ 4
T(id='glob4', ic='🏛️',
  t=L("Yevropa va Osiyodagi xalqaro tashkilotlar bilan aloqalar", "Связи с международными организациями Европы и Азии",
      "Ties with international organisations in Europe and Asia"),
  why=L("Xalqaro tashkilotlar - davlatlar shartnoma asosida tuzgan, o'z nizomi va vakolatiga ega xalqaro huquq subyektlari. Ular "
        "tinchlik, savdo, inson huquqlari va ekologiya masalalarini hal qiladi. Mavzu tashkilotlar turlarini va O'zbekistonning Yevropa "
        "Ittifoqi, BMT, Jahon savdo tashkiloti, YeXHT, Jahon sayyohlik tashkiloti bilan 2016 yildan keyingi faol hamkorligini ko'rsatadi.",
        "Международные организации — субъекты международного права, созданные государствами по договору, со своим уставом и полномочиями. "
        "Они решают вопросы мира, торговли, прав человека и экологии. Тема показывает виды организаций и активное сотрудничество "
        "Узбекистана с Евросоюзом, ООН, ВТО, ОБСЕ и Всемирной туристской организацией после 2016 года.",
        "International organisations are subjects of international law set up by states by treaty, with their own charters and powers. "
        "They handle peace, trade, human rights and the environment. The topic shows their kinds and Uzbekistan's active cooperation since "
        "2016 with the EU, the UN, the WTO, the OSCE and the World Tourism Organisation."),
  th=[
    (L("Turlari: a'zolar bo'yicha", "Виды: по составу", "Kinds by membership"),
     L("Umumjahon tashkilotlar butun dunyo davlatlarini qamraydi: BMT, Jahon savdo tashkiloti (JST), Xalqaro mehnat tashkiloti. "
       "Mintaqaviy tashkilotlar bir mintaqa davlatlarini birlashtiradi: Yevropa Ittifoqi, Afrika Ittifoqi, Amerika davlatlari tashkiloti, "
       "Shanxay hamkorlik tashkiloti (SHHT).",
       "Всемирные организации охватывают страны всего мира: ООН, Всемирная торговая организация (ВТО), Международная организация труда. "
       "Региональные объединяют государства одного региона: Евросоюз, Африканский союз, Организация американских государств, Шанхайская "
       "организация сотрудничества (ШОС).",
       "Worldwide organisations cover states across the globe: the UN, the World Trade Organisation (WTO), the International Labour "
       "Organisation. Regional ones unite the states of one region: the European Union, the African Union, the Organisation of American "
       "States, the Shanghai Cooperation Organisation (SCO).")),
    (L("Turlari: maqsad bo'yicha", "Виды: по цели", "Kinds by purpose"),
     L("Siyosiy (BMT, YeXHT); iqtisodiy (Jahon banki, Xalqaro valyuta jamg'armasi, OPEK, MERKOSUR); harbiy-siyosiy (NATO, Kollektiv "
       "xavfsizlik shartnomasi tashkiloti); gumanitar (UNICEF, BMT Qochqinlar bo'yicha Oliy komissarligi, Qizil Xoch); ekologik (UNEP, "
       "WWF, IPCC). Vakolat bo'yicha: BMT Xavfsizlik Kengashi rezolyutsiyalari a'zolar uchun majburiy; ko'p tashkilotlar esa faqat "
       "tavsiya beradi.",
       "Политические (ООН, ОБСЕ); экономические (Всемирный банк, Международный валютный фонд, ОПЕК, МЕРКОСУР); военно-политические (НАТО, "
       "Организация Договора о коллективной безопасности); гуманитарные (ЮНИСЕФ, УВКБ ООН, Красный Крест); экологические (ЮНЕП, WWF, "
       "МГЭИК). По полномочиям: резолюции Совета Безопасности ООН обязательны для членов, многие же организации дают лишь рекомендации.",
       "Political (UN, OSCE); economic (World Bank, International Monetary Fund, OPEC, MERCOSUR); military-political (NATO, the Collective "
       "Security Treaty Organisation); humanitarian (UNICEF, the UN refugee agency, the Red Cross); ecological (UNEP, WWF, IPCC). By "
       "powers: UN Security Council resolutions bind members, while many organisations only recommend.")),
    (L("Yevropa Ittifoqi bilan yangi bosqich", "Новый этап с Евросоюзом", "A new stage with the EU"),
     L("2019 yil may oyida Yevropa Kengashi rahbari Donald Tusk ilk bor O'zbekistonga keldi. 2019 yil iyunda Yevropa Ittifoqi Markaziy "
       "Osiyo bo'yicha yangi strategiyani tasdiqladi. 2019 yildan Kengaytirilgan sheriklik va hamkorlik bitimi bo'yicha muzokaralar "
       "boshlandi. 2019 yilda O'zbekiston - Yevropa Ittifoqi savdosi 2016 yilga nisbatan qariyb 60 foiz o'sib, 4 mlrd dollarga yetdi.",
       "В мае 2019 года председатель Европейского совета Дональд Туск впервые посетил Узбекистан. В июне 2019 года ЕС утвердил новую "
       "стратегию по Центральной Азии. С 2019 года идут переговоры о Расширенном соглашении о партнёрстве и сотрудничестве. В 2019 году "
       "торговля Узбекистан — ЕС выросла почти на 60% к 2016 году и достигла 4 млрд долларов.",
       "In May 2019 European Council President Donald Tusk visited Uzbekistan for the first time. In June 2019 the EU adopted a new Central "
       "Asia strategy. Talks on an Enhanced Partnership and Cooperation Agreement began in 2019. In 2019 Uzbekistan-EU trade grew almost 60% "
       "on 2016, reaching 4 billion dollars.")),
    (L("Yordam va Orol", "Помощь и Арал", "Aid and the Aral"),
     L("2014-2020 yillar indikativ dasturi doirasida Yevropa Ittifoqi qariyb 168 mln yevro beg'araz yordam ajratdi; COVID-19 davrida "
       "30 mln yevrodan ortiq. BMT shafeligidagi Orolbo'yi mintaqasi Inson xavfsizligi bo'yicha ko'psheriklik Trast fondiga Yevropa "
       "Ittifoqi 5 mln yevro, Norvegiya 1,1 mln dollar, Finlyandiya 1 mln yevro qo'shdi.",
       "По индикативной программе 2014–2020 годов ЕС выделил около 168 млн евро безвозмездной помощи; во время COVID-19 — более 30 млн "
       "евро. В Многопартнёрский трастовый фонд ООН по безопасности человека для Приаралья ЕС внёс 5 млн евро, Норвегия — 1,1 млн "
       "долларов, Финляндия — 1 млн евро.",
       "Under the 2014-2020 indicative programme the EU gave about 168 million euros in grants, and over 30 million during COVID-19. To the "
       "UN Multi-Partner Human Security Trust Fund for the Aral Sea region the EU gave 5 million euros, Norway 1.1 million dollars and "
       "Finland 1 million euros.")),
    (L("Jahon savdo tashkiloti", "Всемирная торговая организация", "The World Trade Organisation"),
     L("Ma'ruzaga ko'ra JST 164 mamlakatni birlashtiradi; unga a'zolik uzoq muzokaralar talab qiladi. 2020 yil 7 iyulda O'zbekistonning "
       "JSTga qo'shilishi bo'yicha ishchi guruhning 4-yig'ilishi bo'ldi: 60 dan ortiq mamlakat (AQSh, Yevropa Ittifoqi, Xitoy, Rossiya, "
       "Yaponiya va boshqalar) qatnashdi. A'zolik eksportni diversifikatsiya qilish va investitsiyalarni jalb etishga xizmat qiladi.",
       "По лекции, ВТО объединяет 164 страны; вступление требует долгих переговоров. 7 июля 2020 года прошло 4-е заседание рабочей группы "
       "по присоединению Узбекистана: участвовали более 60 стран (США, ЕС, Китай, Россия, Япония и другие). Членство служит "
       "диверсификации экспорта и привлечению инвестиций.",
       "According to the lecture the WTO unites 164 countries; joining takes long negotiations. On 7 July 2020 the working party on "
       "Uzbekistan's accession held its 4th meeting, with more than 60 countries (the USA, the EU, China, Russia, Japan and others). "
       "Membership helps diversify exports and attract investment.")),
    (L("Inson huquqlari", "Права человека", "Human rights"),
     L("2020 yil 22 iyunda Inson huquqlari bo'yicha milliy strategiya qabul qilindi. Yevropa Ittifoqi majburiy mehnatga barham berish, sud "
       "islohotlari va qiynoqlarning oldini olishdagi yutuqlarni qayd etdi; 2019 yilda ilk bor \"individual holatlar\" ro'yxatini "
       "bermadi. 2019 yilda O'zbekiston \"Chegarasiz muxbirlar\" reytingida \"qora hudud\"dan chiqdi. (Ma'ruzadan tashqari: O'zbekiston "
       "2021-2023 yillarga BMT Inson huquqlari kengashiga saylangan.)",
       "22 июня 2020 года принята Национальная стратегия по правам человека. ЕС отметил успехи в искоренении принудительного труда, "
       "судебной реформе и предупреждении пыток; в 2019 году впервые не представил список «индивидуальных случаев». В 2019 году Узбекистан "
       "вышел из «чёрной зоны» рейтинга «Репортёров без границ». (Вне лекции: Узбекистан избран в Совет ООН по правам человека на "
       "2021–2023 годы.)",
       "On 22 June 2020 a National Human Rights Strategy was adopted. The EU noted progress in ending forced labour, judicial reform and "
       "preventing torture, and in 2019 for the first time presented no list of \"individual cases\". In 2019 Uzbekistan left the "
       "\"black zone\" of the Reporters Without Borders index. (Beyond the lecture: Uzbekistan was elected to the UN Human Rights Council "
       "for 2021-2023.)")),
    (L("BMT Bosh Assambleyasi, 2025", "Генассамблея ООН, 2025", "UN General Assembly, 2025"),
     L("2025 yil 23 sentabrda BMT Bosh Assambleyasining 80-sessiyasida Sh. Mirziyoyev EKOSOS va YuNKTAD shafeligida Markaziy Osiyo "
       "iqtisodiy taraqqiyoti bo'yicha xalqaro forum, YuNIDO bilan sanoatda \"yashil\" texnologiyalar mintaqaviy xabini tashkil etish, suv "
       "resurslaridan oqilona foydalanish va demografik barqarorlik dasturlarini taklif qildi.",
       "23 сентября 2025 года на 80-й сессии Генассамблеи ООН Ш. Мирзиёев предложил международный форум по экономическому развитию "
       "Центральной Азии под эгидой ЭКОСОС и ЮНКТАД, региональный хаб «зелёных» промышленных технологий с ЮНИДО, программы рационального "
       "использования воды и демографической устойчивости.",
       "On 23 September 2025, at the 80th UN General Assembly, Sh. Mirziyoyev proposed an international forum on Central Asia's economic "
       "development under ECOSOC and UNCTAD, a regional hub for green industrial technology with UNIDO, and programmes for wise water use "
       "and demographic stability.")),
  ],
  sc=[SCH(nodes=[
        N('un', L("BMT", "ООН", "UN"), 0, 2.2, '#1d6fa5', '🇺🇳'),
        N('eu', L("Yevropa Ittifoqi", "Евросоюз", "European Union"), -3.2, 1, '#3a86ff', '🇪🇺'),
        N('os', L("YeXHT", "ОБСЕ", "OSCE"), -3.2, -1.2, '#7c5cff', '🛡️'),
        N('wto', L("JST", "ВТО", "WTO"), 3.2, 1, '#c9a227', '⚖️'),
        N('sco', L("SHHT", "ШОС", "SCO"), 3.2, -1.2, '#e05d7b', '🤝'),
        N('uz', L("O'zbekiston", "Узбекистан", "Uzbekistan"), 0, -0.2, '#13a58a', '🇺🇿'),
        N('tw', L("Jahon sayyohlik tashkiloti", "ЮНВТО", "UN Tourism"), 0, -2.4, '#f4a261', '🧳'),
      ], links=[('uz', 'un'), ('uz', 'eu'), ('uz', 'os'), ('uz', 'wto'), ('uz', 'sco'), ('uz', 'tw')], st=[
        ST(L("Umumjahon: BMT", "Всемирная: ООН", "Worldwide: the UN"), L("Yagona universal tashkilot; Xavfsizlik Kengashi qarorlari majburiy.", "Единственная универсальная организация; решения Совбеза обязательны.",
           "The one universal organisation; Security Council decisions bind."), on=['uz', 'un']),
        ST(L("Mintaqaviy: Yevropa Ittifoqi", "Региональная: ЕС", "Regional: the EU"), L("Sheriklik bitimi 1996/1999, kengaytirilgan bitim muzokaralari 2019 yildan.",
           "Соглашение 1996/1999, переговоры о расширенном с 2019 года.", "Agreement 1996/1999; talks on an enhanced one since 2019."), on=['uz', 'un', 'eu']),
        ST(L("Xavfsizlik: YeXHT", "Безопасность: ОБСЕ", "Security: the OSCE"), L("A'zolik 1992; so'z erkinligi bo'yicha hamkorlik.", "Членство с 1992; сотрудничество по свободе слова.",
           "Member since 1992; cooperation on free speech."), on=['uz', 'un', 'eu', 'os']),
        ST(L("Savdo: JST", "Торговля: ВТО", "Trade: the WTO"), L("Qo'shilish muzokaralari; 2020 yil 4-ishchi guruh yig'ilishi.", "Переговоры о присоединении; 4-е заседание рабочей группы в 2020.",
           "Accession talks; the working party's 4th meeting in 2020."), on=['uz', 'un', 'eu', 'os', 'wto']),
        ST(L("Mintaqa: SHHT", "Регион: ШОС", "Region: the SCO"), L("Mintaqaviy tashkilotga misol; batafsil - 10-mavzu.", "Пример региональной организации; подробнее — тема 10.",
           "An example of a regional body; more in topic 10."), on=['uz', 'un', 'eu', 'os', 'wto', 'sco']),
        ST(L("Turizm", "Туризм", "Tourism"), L("Jahon sayyohlik tashkiloti bilan \"Safe travel guaranteed\" tashabbusi (2020).", "С ЮНВТО — инициатива «Safe travel guaranteed» (2020).",
           "With UN Tourism, the \"Safe travel guaranteed\" initiative (2020)."), on=['uz', 'un', 'eu', 'os', 'wto', 'sco', 'tw']),
      ]),
      BARS(L("mln yevro", "млн евро", "million euros"), [
        (L("YeI: 2014-2020 dasturi", "ЕС: программа 2014–2020", "EU: 2014-2020 programme"), 168), (L("YeI: COVID-19 (30 dan ortiq)", "ЕС: COVID-19 (более 30)", "EU: COVID-19 (over 30)"), 30),
        (L("YeI: Orol trast fondi", "ЕС: трастовый фонд Арала", "EU: Aral trust fund"), 5), (L("Finlyandiya: Orol fondi", "Финляндия: фонд Арала", "Finland: Aral fund"), 1)],
        [ST(L("Yevropa yordami", "Помощь Европы", "European aid"), L("2014-2020 yillar dasturi bo'yicha Yevropa Ittifoqi qariyb 168 mln yevro beg'araz yordam berdi; COVID-19 davrida 30 mln yevrodan ortiq; "
            "BMT ning Orolbo'yi Inson xavfsizligi trast fondiga Yevropa Ittifoqi 5 mln yevro, Finlyandiya 1 mln yevro qo'shdi (Norvegiya 1,1 mln dollar).",
            "По программе 2014–2020 годов ЕС выделил около 168 млн евро безвозмездной помощи; во время COVID-19 — более 30 млн евро; в трастовый фонд ООН "
            "по безопасности человека для Приаралья ЕС внёс 5 млн евро, Финляндия — 1 млн евро (Норвегия — 1,1 млн долларов).",
            "Under the 2014-2020 programme the EU gave about 168 million euros in grants; over 30 million euros during COVID-19; to the UN Human Security "
            "Trust Fund for the Aral Sea region the EU gave 5 million euros and Finland 1 million euros (Norway 1.1 million dollars)."), on=[0, 1, 2, 3])]),
  ],
  quiz=[
    Q(L("Qaysi tashkilot qarorlari a'zolar uchun majburiy?", "Решения какого органа обязательны для членов?", "Whose decisions bind the members?"),
      [L("BMT Xavfsizlik Kengashi", "Совет Безопасности ООН", "The UN Security Council"), L("Jahon sayyohlik tashkiloti", "ЮНВТО", "UN Tourism"), L("WWF", "WWF", "WWF"), L("Qizil Xoch", "Красный Крест", "The Red Cross")], 0,
      L("Ma'ruza: Xavfsizlik Kengashi rezolyutsiyalari majburiy.", "Лекция: резолюции Совбеза обязательны.", "The lecture: Security Council resolutions are binding.")),
    Q(L("Donald Tusk tashrifidan keyin YeI bilan munosabatlarda qanday yangi bosqich boshlandi?", "Какой новый этап начался с ЕС после визита Дональда Туска?", "What new stage with the EU began after Donald Tusk's visit?"),
      [L("Kengaytirilgan sheriklik bitimi bo'yicha muzokaralar va YeIning yangi Markaziy Osiyo strategiyasi", "Переговоры о расширенном соглашении и новая стратегия ЕС по Центральной Азии", "Talks on an Enhanced Partnership Agreement and a new EU Central Asia strategy"),
       L("O'zbekiston YeIga a'zo bo'ldi", "Узбекистан вступил в ЕС", "Uzbekistan joined the EU"),
       L("Barcha aloqalar to'xtatildi", "Все связи прекращены", "All ties were frozen"),
       L("Umumiy armiya tuzildi", "Создана общая армия", "A joint army was formed")], 0,
      L("2019 yilda YeI yangi Markaziy Osiyo strategiyasini qabul qildi va kengaytirilgan bitim muzokaralari boshlandi.", "В 2019 г. ЕС принял новую стратегию и начались переговоры.", "In 2019 the EU adopted a new strategy and talks on an enhanced agreement began.")),
    Q(L("NATO qaysi turdagi tashkilot?", "К какому виду относится НАТО?", "What kind of organisation is NATO?"),
      [L("Harbiy-siyosiy", "Военно-политическая", "Military-political"), L("Ekologik", "Экологическая", "Ecological"), L("Gumanitar", "Гуманитарная", "Humanitarian"), L("Faqat iqtisodiy", "Только экономическая", "Purely economic")], 0,
      L("O'zbekiston harbiy bloklarga qo'shilmaydi (1-mavzu).", "Узбекистан не входит в военные блоки (тема 1).", "Uzbekistan joins no military blocs (topic 1).")),
    Q(L("YeI O'zbekistonning inson huquqlari sohasidagi qaysi yutuqlarini qayd etdi?", "Какие успехи Узбекистана в правах человека отметил ЕС?", "Which human-rights progress did the EU note in Uzbekistan?"),
      [L("Majburiy mehnatga barham, sud islohoti, qiynoqlarning oldini olish", "Отказ от принудительного труда, судебная реформа, предупреждение пыток", "Ending forced labour, judicial reform, preventing torture"),
       L("Saylovlarni bekor qilish", "Отмену выборов", "Abolishing elections"),
       L("Matbuotni yopish", "Закрытие прессы", "Closing the press"),
       L("Chegaralarni yopish", "Закрытие границ", "Closing the borders")], 0,
      L("Ma'ruza: YeI majburiy mehnatga barham berish, sud islohoti va qiynoqlarning oldini olishdagi yutuqlarni qayd etdi.", "Лекция: ЕС отметил успехи в этих трёх областях.", "The lecture: the EU noted progress in these three areas.")),
  ])

# ------------------------------------------------------------------------------------------------ 5
T(id='glob5', ic='🇪🇺',
  t=L("Yevropa davlatlari bilan zamonaviy aloqalar", "Современные связи с европейскими странами", "Modern ties with European countries"),
  why=L("2016 yildan keyingi islohotlar va ochiq tashqi siyosat Yevropa bilan munosabatlarni strategik darajaga ko'tardi: GSP+ "
        "imtiyozlari, Kengaytirilgan sheriklik va hamkorlik bitimi, Yevropa kompaniyalari sarmoyasi, Luvr va Berlindagi ko'rgazmalar, "
        "\"Markaziy Osiyo - Yevropa\" transport yo'laklari.",
        "Реформы после 2016 года и открытая внешняя политика подняли отношения с Европой до стратегического уровня: преференции GSP+, "
        "Расширенное соглашение о партнёрстве и сотрудничестве, инвестиции европейских компаний, выставки в Лувре и Берлине, транспортные "
        "коридоры «Центральная Азия — Европа».",
        "The reforms after 2016 and an open foreign policy raised relations with Europe to a strategic level: the GSP+ preferences, the "
        "Enhanced Partnership and Cooperation Agreement, European company investment, exhibitions at the Louvre and in Berlin, and "
        "\"Central Asia - Europe\" transport corridors."),
  th=[
    (L("GSP+ nima?", "Что такое GSP+?", "What is GSP+?"),
     L("GSP+ (Generalised Scheme of Preferences Plus) - Yevropa Ittifoqining maxsus imtiyozlar tizimi: rivojlanayotgan mamlakat inson "
       "huquqlari, mehnat huquqlari, atrof-muhit va boshqaruv bo'yicha 27 ta xalqaro konvensiyani ratifikatsiya qilib, samarali bajarsa, "
       "6200 dan ortiq tovarni Yevropaga bojsiz yetkazadi. Ilgari O'zbekiston oddiy GSP bilan 3000 ta tovarni bojsiz va 3200 tasini "
       "arzon stavkada sotardi.",
       "GSP+ (Generalised Scheme of Preferences Plus) — особая система преференций ЕС: развивающаяся страна, ратифицировавшая и "
       "выполняющая 27 международных конвенций по правам человека, труду, экологии и управлению, ввозит в Европу без пошлин более 6200 "
       "товаров. Раньше по обычной GSP Узбекистан продавал 3000 товаров без пошлин и 3200 по сниженной ставке.",
       "GSP+ (Generalised Scheme of Preferences Plus) is a special EU preference system: a developing country that ratifies and carries out "
       "27 international conventions on human rights, labour, the environment and governance can send over 6,200 goods to Europe duty-free. "
       "Before, under the ordinary GSP, Uzbekistan sold 3,000 goods duty-free and 3,200 at reduced rates.")),
    (L("O'zbekiston - GSP+ benefitsiari", "Узбекистан — бенефициар GSP+", "Uzbekistan in GSP+"),
     L("O'zbekiston GSP+ benefitsiari maqomini oldi va 10 apreldan imtiyozlar amal qila boshladi. (O'qituvchi tekshirsin: ma'ruzada "
       "yil 2025 deb yozilgan; Yevropa Ittifoqining qarori bo'yicha imtiyozlar 2021 yil 10 apreldan amalda.) Foydasi: bojsiz tovarlar "
       "ikki barobar ko'paydi, matolar, kiyim-kechak va plastik idishlar bojdan ozod bo'ldi, qariyb yarim milliard aholili bozor ochildi, "
       "JSTga a'zolik pozitsiyasi kuchaydi.",
       "Узбекистан получил статус бенефициара GSP+, преференции действуют с 10 апреля. (Учителю проверить: в лекции год указан как 2025; "
       "по решению ЕС преференции действуют с 10 апреля 2021 года.) Польза: число беспошлинных товаров удвоилось, ткани, одежда и "
       "пластиковая посуда освобождены от пошлин, открыт рынок почти в полмиллиарда человек, укрепилась позиция по вступлению в ВТО.",
       "Uzbekistan became a GSP+ beneficiary, with the preferences in force from 10 April. (For the teacher to check: the lecture gives "
       "the year as 2025; by the EU's decision the preferences apply from 10 April 2021.) The gains: twice as many duty-free goods, no "
       "duties on fabrics, clothing and plastic tableware, a market of almost half a billion people, and a stronger position for joining "
       "the WTO.")),
    (L("Kengaytirilgan bitim", "Расширенное соглашение", "The enhanced agreement"),
     L("Kengaytirilgan sheriklik va hamkorlik to'g'risidagi bitim (KHT) savdo bilan birga tadqiqot, innovatsiya va raqamlashtirishda yangi "
       "mexanizmlarni belgilaydi. Ma'ruzaga ko'ra matn 2022 yilda kelishilgan, 2025 yilda yangilangan; Sh. Mirziyoyev bitimni imzolash "
       "marosimida qatnashgan va o'sha tashrifda JST bo'yicha Yevropa Ittifoqi bilan ikki tomonlama muzokaralar yakunlangani e'lon "
       "qilingan.",
       "Расширенное соглашение о партнёрстве и сотрудничестве (РСПС) кроме торговли задаёт новые механизмы в исследованиях, инновациях и "
       "цифровизации. По лекции, текст согласован в 2022 году и обновлён в 2025; Ш. Мирзиёев участвовал в церемонии подписания, и в ходе "
       "того визита объявлено о завершении двусторонних переговоров с ЕС по ВТО.",
       "The Enhanced Partnership and Cooperation Agreement (EPCA) sets new mechanisms not only for trade but for research, innovation and "
       "digitalisation. According to the lecture the text was agreed in 2022 and updated in 2025; Sh. Mirziyoyev attended its signing "
       "ceremony, and during that visit the end of bilateral WTO talks with the EU was announced.")),
    (L("Sarmoya va kompaniyalar", "Инвестиции и компании", "Investment and companies"),
     L("Yevropa Ittifoqi - asosiy savdo hamkori va yirik investor: avtomobilsozlik, energetika, qishloq xo'jaligi, farmatsevtika, "
       "texnologiya. Ma'ruzaga ko'ra yetti yilda tovar ayirboshlash ikki barobar ko'paydi, Yevropa sarmoyali qo'shma korxonalar mingdan "
       "oshdi. 2025 yil 24 oktabrdagi uchrashuvda Linde, SUEZ, Metso, KfW, Commerzbank, Yevropa investitsiya banki va boshqalarga "
       "\"yashil\" energetika, energiya tejash va ekologik kimyo loyihalari taklif qilindi.",
       "ЕС — главный торговый партнёр и крупный инвестор: автопром, энергетика, сельское хозяйство, фармацевтика, технологии. По лекции за "
       "семь лет товарооборот удвоился, совместных предприятий с европейским капиталом стало больше тысячи. На встрече 24 октября 2025 года "
       "Linde, SUEZ, Metso, KfW, Commerzbank, Европейскому инвестбанку и другим предложены проекты «зелёной» энергетики, энергосбережения и "
       "экологической химии.",
       "The EU is a main trade partner and big investor: cars, energy, farming, pharmaceuticals, technology. According to the lecture trade "
       "doubled in seven years and joint ventures with European capital passed a thousand. At a meeting on 24 October 2025 Linde, SUEZ, "
       "Metso, KfW, Commerzbank, the European Investment Bank and others were offered projects in green energy, energy saving and "
       "ecological chemistry.")),
    (L("Madaniyat va ta'lim", "Культура и образование", "Culture and education"),
     L("2022-2023 yillarda Parijda (Luvr va Arab dunyosi instituti) va Berlinda (Jeyms Saymon galereyasi) O'zbekiston arxeologik "
       "boyliklari va san'atining yirik ko'rgazmalari bo'ldi. 2013 yildan Yevropa kinofestivali o'tkaziladi, 2016 yildan Navoiy, Nukus, "
       "Farg'onada ham. Erasmus+ talabalar almashinuvi, \"Yevropa Ittifoqi - Markaziy Osiyo\" vazirlar uchrashuvlari.",
       "В 2022–2023 годах в Париже (Лувр и Институт арабского мира) и в Берлине (галерея Джеймса Саймона) прошли большие выставки "
       "археологических сокровищ и искусства Узбекистана. С 2013 года проводится Европейский кинофестиваль, с 2016 — также в Навои, Нукусе, "
       "Фергане. Студенческие обмены Erasmus+, встречи министров «ЕС — Центральная Азия».",
       "In 2022-2023 Paris (the Louvre and the Arab World Institute) and Berlin (the James Simon Gallery) held major exhibitions of "
       "Uzbekistan's archaeological treasures and art. A European film festival has run since 2013, and since 2016 also in Navoi, Nukus "
       "and Fergana. Erasmus+ student exchanges and \"EU - Central Asia\" ministerial meetings.")),
    (L("Istiqbol", "Перспективы", "Prospects"),
     L("Yevropa tiklanish va taraqqiyot banki mintaqa iqtisodiyoti o'rtacha 5,2 foiz o'sishini bashorat qiladi. Hamkorlik yo'nalishlari: "
       "demokratik institutlar va fuqarolik jamiyati, iqtisodiy islohotlar, \"yashil o'sish\", \"Markaziy Osiyo - Yevropa\" transport "
       "yo'laklari orqali dengizsiz mintaqani Yevropa bozorlari bilan bog'lash.",
       "ЕБРР прогнозирует средний рост экономики региона на 5,2%. Направления сотрудничества: демократические институты и гражданское "
       "общество, экономические реформы, «зелёный рост», связь не имеющего выхода к морю региона с рынками Европы через коридоры "
       "«Центральная Азия — Европа».",
       "The EBRD forecasts average growth of 5.2% for the region's economy. Areas of cooperation: democratic institutions and civil society, "
       "economic reform, green growth, and linking the landlocked region to European markets through \"Central Asia - Europe\" corridors.")),
  ],
  sc=[BARS(L("tovar", "товаров", "goods"), [
        (L("GSP: bojsiz", "GSP: без пошлин", "GSP: duty-free"), 3000), (L("GSP: arzon stavka", "GSP: сниж. ставка", "GSP: reduced rate"), 3200),
        (L("GSP+: bojsiz", "GSP+: без пошлин", "GSP+: duty-free"), 6200)],
        [ST(L("Oddiy GSP", "Обычная GSP", "Ordinary GSP"), L("3000 tovar bojsiz, 3200 tasi arzon stavkada.", "3000 товаров без пошлин, 3200 по сниженной ставке.",
            "3,000 goods duty-free, 3,200 at reduced rates."), on=[0, 1]),
         ST(L("GSP+", "GSP+", "GSP+"), L("6200 dan ortiq tovar bojsiz - ikki barobar.", "Более 6200 товаров без пошлин — вдвое больше.",
            "Over 6,200 goods duty-free: twice as many."), on=[0, 1, 2])]),
      MAP('world', [
        ST(L("Yevropa sheriklari", "Европейские партнёры", "European partners"), L("Germaniya, Fransiya, Niderlandiya, Polsha - infratuzilma va texnologiya sarmoyasi.",
           "Германия, Франция, Нидерланды, Польша — инвестиции в инфраструктуру и технологии.", "Germany, France, the Netherlands and Poland invest in infrastructure and technology."),
           hi={'UZB': '#13a58a', 'DEU': '#1d6fa5', 'FRA': '#1d6fa5', 'NLD': '#1d6fa5', 'POL': '#1d6fa5'}, seq=True,
           arcs=[_arc(13.4, 52.5), _arc(2.35, 48.86), _arc(4.9, 52.37), _arc(21.0, 52.23)], focus=(35, 48, 1.2)),
        ST(L("Parij va Berlin ko'rgazmalari", "Выставки в Париже и Берлине", "Paris and Berlin exhibitions"), L("2022-2023: Luvr, Arab dunyosi instituti, Jeyms Saymon galereyasi.",
           "2022–2023: Лувр, Институт арабского мира, галерея Джеймса Саймона.", "2022-2023: the Louvre, the Arab World Institute, the James Simon Gallery."),
           hi={'UZB': '#13a58a', 'FRA': '#c9a227', 'DEU': '#c9a227'}, pins=[_p(2.34, 48.86, "Luvr", "Лувр", "Louvre"), _p(13.4, 52.52, "Berlin", "Берлин", "Berlin")], focus=(25, 48, 1.4)),
        ST(L("Transport yo'laklari", "Транспортные коридоры", "Transport corridors"), L("\"Markaziy Osiyo - Yevropa\": Kaspiy va Kavkaz orqali.",
           "«Центральная Азия — Европа»: через Каспий и Кавказ.", "\"Central Asia - Europe\": across the Caspian and the Caucasus."),
           hi={'UZB': '#13a58a', 'KAZ': '#f4a261', 'TKM': '#f4a261', 'AZE': '#f4a261', 'GEO': '#f4a261', 'TUR': '#f4a261'},
           arcs=[(69.28, 41.31, 49.87, 40.41), (49.87, 40.41, 41.64, 41.65), (41.64, 41.65, 28.98, 41.01)], focus=(50, 42, 1.0)),
      ]),
  ],
  quiz=[
    Q(L("GSP+ maqomini olish uchun rivojlanayotgan mamlakat nima qilishi kerak?", "Что должна сделать страна, чтобы получить GSP+?", "What must a developing country do to get GSP+?"),
      [L("Inson huquqlari, mehnat, ekologiya va boshqaruv bo'yicha xalqaro konvensiyalarni ratifikatsiya qilib bajarishi", "Ратифицировать и выполнять конвенции о правах человека, труде, экологии и управлении", "Ratify and carry out conventions on human rights, labour, the environment and governance"),
       L("YeIga a'zo bo'lishi", "Вступить в ЕС", "Join the EU"),
       L("Yevro valyutasiga o'tishi", "Перейти на евро", "Adopt the euro"),
       L("NATOga kirishi", "Вступить в НАТО", "Join NATO")], 0,
      L("GSP+ - konvensiyalarni bajaruvchi mamlakatlarga beriladigan YeI imtiyozlari tizimi.", "GSP+ — льготы ЕС для стран, выполняющих конвенции.", "GSP+ is the EU's preference system for countries that carry out the conventions.")),
    Q(L("GSP+ O'zbekistonga qanday foyda berdi?", "Что дал Узбекистану GSP+?", "What did GSP+ give Uzbekistan?"),
      [L("Bojsiz tovarlar ikki baravar ko'paydi; mato va kiyimlarga boj yo'q", "Вдвое больше беспошлинных товаров; нет пошлин на ткани и одежду", "Twice as many duty-free goods; no duties on fabrics and clothing"),
       L("YeIga a'zolik", "Членство в ЕС", "EU membership"),
       L("Vizasiz Yevropa", "Безвизовую Европу", "Visa-free Europe"),
       L("Yevropa armiyasi himoyasini", "Защиту европейской армии", "Protection by a European army")], 0,
      L("Ma'ruza: bojsiz tovarlar ikki baravar, mato, kiyim va plastik idishlarga boj yo'q, yarim milliardga yaqin bozor.", "Лекция: вдвое больше товаров, нет пошлин на ткани и одежду.", "The lecture: twice the duty-free goods, no duties on fabrics, clothing and plastic tableware.")),
    Q(L("2022-2023 yillarda O'zbekiston ko'rgazmasi Parijning qaysi muzeyida bo'ldi?", "В каком музее Парижа прошла выставка Узбекистана в 2022–2023 годах?", "Which Paris museum held Uzbekistan's 2022-2023 exhibition?"),
      [L("Luvr", "Лувр", "The Louvre"), L("Britaniya muzeyi", "Британский музей", "The British Museum"), L("Ermitaj", "Эрмитаж", "The Hermitage"), L("Prado", "Прадо", "The Prado")], 0,
      L("Luvr va Arab dunyosi institutida.", "В Лувре и Институте арабского мира.", "At the Louvre and the Arab World Institute.")),
    Q(L("2022-2023 yillarda Parij va Berlindagi ko'rgazmalarda nima namoyish etildi?", "Что показали выставки в Париже и Берлине в 2022-2023 гг.?", "What did the 2022-2023 exhibitions in Paris and Berlin show?"),
      [L("O'zbekistonning arxeologik boyliklari va san'ati", "Археологические сокровища и искусство Узбекистана", "Uzbekistan's archaeological treasures and art"),
       L("Yevropa avtomobillari", "Европейские автомобили", "European cars"),
       L("Kosmik texnika", "Космическую технику", "Space technology"),
       L("Zamonaviy moda", "Современную моду", "Modern fashion")], 0,
      L("Luvr, Arab dunyosi instituti va Jeyms Saymon galereyasida O'zbekiston xazinalari ko'rsatildi.", "В Лувре, Институте арабского мира и галерее Джеймса Саймона.", "At the Louvre, the Arab World Institute and the James Simon Gallery.")),
  ])

# ------------------------------------------------------------------------------------------------ 6
T(id='glob6', ic='🌏',
  t=L("Osiyo va Tinch okeani mamlakatlari bilan aloqalar", "Связи со странами Азиатско-Тихоокеанского региона", "Ties with Asia and the Pacific"),
  why=L("Osiyo-Tinch okeani (OTO) mintaqasi bugun O'zbekiston savdosining eng katta qismini beradi: 2025 yilda Xitoy eng yirik savdo "
        "hamkori bo'ldi. Koreya, Yaponiya, Singapur, Vyetnam, Malayziya, Indoneziya va Avstraliya bilan har biri o'ziga xos - sanoat, "
        "ta'lim, boshqaruv, qishloq xo'jaligi, konchilik - yo'nalishda hamkorlik qilinmoqda.",
        "Азиатско-Тихоокеанский регион (АТР) сегодня даёт самую большую долю торговли Узбекистана: в 2025 году Китай стал крупнейшим "
        "торговым партнёром. С Кореей, Японией, Сингапуром, Вьетнамом, Малайзией, Индонезией и Австралией сотрудничество идёт каждый раз "
        "в своей сфере — промышленность, образование, управление, сельское хозяйство, добыча.",
        "The Asia-Pacific region now provides the largest share of Uzbekistan's trade: in 2025 China was its biggest trade partner. With "
        "Korea, Japan, Singapore, Vietnam, Malaysia, Indonesia and Australia cooperation follows each one's strength: industry, education, "
        "governance, farming, mining."),
  th=[
    (L("Xitoy: qo'shnidan eng yirik hamkorga", "Китай: от соседа к крупнейшему партнёру", "China: from neighbour to top partner"),
     L("Xitoy 1991 yilda mustaqillikni tan oldi, 1992 yilda diplomatik munosabatlar o'rnatildi. Bosqichlar: 2012 yil 6 iyun - strategik "
       "sheriklik; 2016 yil 22 iyun - keng qamrovli strategik sheriklik; 2022 yil 15 sentabr - yangi davrda keng qamrovli strategik "
       "sheriklik. 1991 yildan 21 ta sammit; Szyan Szemin 1996, Xu Szintao 2004 va 2010, Si Szinpin 2013, 2016, 2022 yillarda keldi. "
       "2003 yilda savdo 216 mln dollar edi, 2025 yilda 17,2 mlrd.",
       "Китай признал независимость в 1991 году, дипотношения установлены в 1992. Этапы: 6 июня 2012 — стратегическое партнёрство; 22 "
       "июня 2016 — всеобъемлющее стратегическое партнёрство; 15 сентября 2022 — всеобъемлющее стратегическое партнёрство в новую эпоху. С "
       "1991 года 21 саммит; приезжали Цзян Цзэминь (1996), Ху Цзиньтао (2004, 2010), Си Цзиньпин (2013, 2016, 2022). В 2003 году торговля "
       "составляла 216 млн долларов, в 2025 — 17,2 млрд.",
       "China recognised independence in 1991 and relations were set up in 1992. The stages: 6 June 2012, strategic partnership; 22 June "
       "2016, comprehensive strategic partnership; 15 September 2022, comprehensive strategic partnership for a new era. 21 summits since "
       "1991; visits by Jiang Zemin (1996), Hu Jintao (2004, 2010) and Xi Jinping (2013, 2016, 2022). Trade was 216 million dollars in "
       "2003 and 17.2 billion in 2025.")),
    (L("Janubiy Koreya", "Южная Корея", "South Korea"),
     L("Koreya mustaqillikni 1991 yil oxirida tan oldi, diplomatik aloqalar 1992 yil 29 yanvarda o'rnatildi. 2006 yil - Strategik "
       "sheriklik deklaratsiyasi. Sh. Mirziyoyevning 2017 yil 22-25 noyabrdagi davlat tashrifi, Prezident Mun Chje Inning 2019 yil 18 "
       "apreldagi tashrifi: alohida strategik sheriklik deklaratsiyasi va 12 mlrd dollardan ortiq kelishuvlar. UzDaewoo'dan IT-parklargacha; "
       "Tegu va Pusan universitetlarida o'zbek tili o'qitiladi.",
       "Корея признала независимость в конце 1991 года, дипотношения — с 29 января 1992. 2006 — декларация о стратегическом партнёрстве. "
       "Государственный визит Ш. Мирзиёева 22–25 ноября 2017 года и визит президента Мун Чжэ Ина 18 апреля 2019 года: декларация об особом "
       "стратегическом партнёрстве и соглашения более чем на 12 млрд долларов. От УзДэу до IT-парков; узбекский язык преподают в "
       "университетах Тэгу и Пусана.",
       "Korea recognised independence at the end of 1991, with diplomatic relations from 29 January 1992. 2006: a strategic partnership "
       "declaration. Sh. Mirziyoyev's state visit on 22-25 November 2017 and President Moon Jae-in's visit on 18 April 2019 brought a "
       "special strategic partnership declaration and deals worth over 12 billion dollars. From UzDaewoo to IT parks; Uzbek is taught at "
       "universities in Daegu and Busan.")),
    (L("Yaponiya", "Япония", "Japan"),
     L("Yaponiya elchixonasi Toshkentda 1992 yilda, O'zbekiston elchixonasi Tokioda 1996 yilda ochildi. JICA orqali kreditlar, grantlar "
       "va texnik yordam; minglab mutaxassislar Yaponiyada malaka oshirdi, Nagoya universiteti bilan hamkorlik. Ta'sirli sahifa: 1947-1950 "
       "yillarda 25 mingga yaqin yapon fuqarosi O'zbekistonda yashab, sanoat va madaniy obyektlar qurdi. Ma'ruzaga ko'ra 2025 yil oxirida "
       "qo'shma loyihalar portfeli 20 mlrd dollardan oshdi.",
       "Посольство Японии в Ташкенте открыто в 1992 году, посольство Узбекистана в Токио — в 1996. Через JICA — кредиты, гранты, "
       "техническая помощь; тысячи специалистов повышали квалификацию в Японии, сотрудничество с университетом Нагои. Трогательная "
       "страница: в 1947–1950 годах около 25 тысяч японцев жили в Узбекистане и строили промышленные и культурные объекты. По лекции, к "
       "концу 2025 года портфель совместных проектов превысил 20 млрд долларов.",
       "Japan's embassy opened in Tashkent in 1992 and Uzbekistan's in Tokyo in 1996. JICA gave loans, grants and technical aid; thousands "
       "of specialists trained in Japan, and there is cooperation with Nagoya University. A moving page: in 1947-1950 about 25,000 Japanese "
       "lived in Uzbekistan and built industrial and cultural sites. According to the lecture, by the end of 2025 the joint project "
       "portfolio exceeded 20 billion dollars.")),
    (L("Singapur va Vyetnam", "Сингапур и Вьетнам", "Singapore and Vietnam"),
     L("Singapur - \"intellektual ko'prik\": 2023 yil yanvardagi davlat tashrifidan keyin hamkorlik tezlashdi; MDIS orqali biznes-ta'lim, "
       "davlat korxonalari islohoti va elektron hukumat, PSA International raqamli transport yo'laklari; 2025 yil avgustda 2025-2026 "
       "yillar huquqiy hamkorlik dasturi. Vyetnam: guruch yetishtirish (Qoraqalpog'iston, Xorazm uchun) va baliqchilik texnologiyalari, "
       "to'qimachilik sarmoyasi, to'g'ridan-to'g'ri aviareyslar.",
       "Сингапур — «интеллектуальный мост»: после госвизита в январе 2023 года сотрудничество ускорилось; бизнес-образование через MDIS, "
       "реформа госпредприятий и электронное правительство, цифровые транспортные коридоры PSA International; в августе 2025 года — "
       "программа правового сотрудничества на 2025–2026 годы. Вьетнам: технологии выращивания риса (для Каракалпакстана и Хорезма) и "
       "аквакультуры, инвестиции в текстиль, прямые авиарейсы.",
       "Singapore is an \"intellectual bridge\": after the state visit in January 2023 cooperation sped up, with business education via "
       "MDIS, state-enterprise reform and e-government, and PSA International's digital transport corridors; in August 2025 a legal "
       "cooperation programme for 2025-2026. Vietnam: rice-growing (for Karakalpakstan and Khorezm) and fish-farming technology, textile "
       "investment, direct flights.")),
    (L("Malayziya, Indoneziya, Avstraliya", "Малайзия, Индонезия, Австралия", "Malaysia, Indonesia, Australia"),
     L("Malayziya: oliy ta'lim va islom moliyasi, iqtisodiy islohot modeli. Indoneziya: ulkan bozor; Makkaga uchadigan ziyoratchilar "
       "Samarqand va Buxoroda to'xtashi ustida ish olib borilmoqda. Avstraliya: qurg'oqchil hududlarda konchilik texnologiyasi, Rio Tinto "
       "mis va oltin qidiruviga qiziqqan, tomchilatib sug'orish va donni quritish texnologiyalari.",
       "Малайзия: высшее образование и исламские финансы, модель экономических реформ. Индонезия: огромный рынок; ведётся работа, чтобы "
       "паломники, летящие в Мекку, останавливались в Самарканде и Бухаре. Австралия: технологии добычи в засушливых районах, Rio Tinto "
       "интересуется разведкой меди и золота, капельное орошение и сушка зерна.",
       "Malaysia: higher education and Islamic finance, a model of economic reform. Indonesia: a huge market; work is under way for "
       "pilgrims flying to Mecca to stop over in Samarkand and Bukhara. Australia: mining technology for dry lands, Rio Tinto's interest in "
       "copper and gold exploration, drip irrigation and grain drying.")),
    (L("2025 yil raqamlarda", "2025 год в цифрах", "2025 in numbers"),
     L("Ma'ruzaga ko'ra 2025 yilda O'zbekiston tashqi savdosi 81,2 mlrd dollar bo'lib, 20,7 foiz o'sdi; 210 mamlakat bilan savdo qilindi. "
       "Eng yirik beshta hamkor: Xitoy 17,2 mlrd (21,2 foiz), Rossiya 13,0, Qozog'iston 5,0, Turkiya 3,0, Koreya 1,7 mlrd. 2025 yil 3 "
       "fevraldan OTOda qog'ozsiz savdo bo'yicha BMT bitimi kuchga kirdi; O'zbekiston ilk bor 2025-2028 yillarga ESKATO Ijroiya qo'mitasiga "
       "saylandi. \"Janubiy yo'lak\": Pokiston va Hindiston portlari orqali Hind okeaniga chiqish.",
       "По лекции, в 2025 году внешняя торговля Узбекистана составила 81,2 млрд долларов, рост 20,7%; торговля шла с 210 странами. Пять "
       "крупнейших партнёров: Китай 17,2 млрд (21,2%), Россия 13,0, Казахстан 5,0, Турция 3,0, Корея 1,7 млрд. С 3 февраля 2025 года "
       "вступило в силу соглашение ООН о безбумажной торговле в АТР; Узбекистан впервые избран в Исполком ЭСКАТО на 2025–2028 годы. «Южный "
       "коридор»: выход к Индийскому океану через порты Пакистана и Индии.",
       "According to the lecture, in 2025 Uzbekistan's foreign trade was 81.2 billion dollars, up 20.7%, with 210 countries. The top five "
       "partners: China 17.2 billion (21.2%), Russia 13.0, Kazakhstan 5.0, Turkey 3.0, Korea 1.7. From 3 February 2025 a UN agreement on "
       "paperless trade in Asia-Pacific came into force; Uzbekistan was elected for the first time to ESCAP's executive committee for "
       "2025-2028. The \"Southern corridor\": reaching the Indian Ocean through Pakistani and Indian ports.")),
  ],
  sc=[BARS(L("mlrd $", "млрд $", "bn $"), [
        (L("Xitoy", "Китай", "China"), 17.2), (L("Rossiya", "Россия", "Russia"), 13.0), (L("Qozog'iston", "Казахстан", "Kazakhstan"), 5.0),
        (L("Turkiya", "Турция", "Turkey"), 3.0), (L("Koreya", "Корея", "Korea"), 1.7)],
        [ST(L("2025 yil: eng yirik savdo hamkorlari", "2025: крупнейшие торговые партнёры", "2025: the biggest trade partners"), L("Ma'ruza ma'lumotlari, mlrd dollar.",
            "Данные лекции, млрд долларов.", "The lecture's figures, billion dollars."), on=[0, 1, 2, 3, 4]),
         ST(L("Xitoy - birinchi", "Китай — первый", "China first"), L("Umumiy savdoning 21,2 foizi.", "21,2% всей торговли.", "21.2% of all trade."), on=[0])]),
      MAP('world', [
        ST(L("Sharqiy Osiyo", "Восточная Азия", "East Asia"), L("Xitoy, Koreya, Yaponiya - sanoat va texnologiya.", "Китай, Корея, Япония — промышленность и технологии.",
           "China, Korea, Japan: industry and technology."),
           hi={'UZB': '#13a58a', 'CHN': '#c9a227', 'KOR': '#e05d7b', 'JPN': '#1d6fa5'}, seq=True,
           arcs=[_arc(116.4, 39.9), _arc(126.98, 37.57), _arc(139.7, 35.7)], focus=(105, 40, 1.0)),
        ST(L("Janubi-Sharqiy Osiyo", "Юго-Восточная Азия", "South-East Asia"), L("Singapur, Vyetnam, Malayziya, Indoneziya.", "Сингапур, Вьетнам, Малайзия, Индонезия.",
           "Singapore, Vietnam, Malaysia, Indonesia."),
           hi={'UZB': '#13a58a', 'SGP': '#7c5cff', 'VNM': '#7c5cff', 'MYS': '#7c5cff', 'IDN': '#7c5cff'}, seq=True,
           arcs=[_arc(103.82, 1.35), _arc(105.85, 21.03), _arc(101.69, 3.14), _arc(106.85, -6.2)], focus=(95, 15, 0.8)),
        ST(L("Avstraliya", "Австралия", "Australia"), L("Konchilik va sug'orish texnologiyalari.", "Технологии добычи и орошения.", "Mining and irrigation technology."),
           hi={'UZB': '#13a58a', 'AUS': '#f4a261'}, arcs=[_arc(149.13, -35.28)], focus=(110, 0, 0.55)),
        ST(L("Janubiy yo'lak", "Южный коридор", "The Southern corridor"), L("Afg'oniston va Pokiston orqali Hind okeani portlariga.", "Через Афганистан и Пакистан к портам Индийского океана.",
           "Through Afghanistan and Pakistan to Indian Ocean ports."),
           hi={'UZB': '#13a58a', 'AFG': '#888888', 'PAK': '#f4a261'}, pins=[_p(67.0, 24.86, "Karachi", "Карачи", "Karachi"), _p(62.33, 25.13, "Gvadar", "Гвадар", "Gwadar")],
           arcs=[(69.28, 41.31, 69.2, 34.53), (69.2, 34.53, 67.0, 24.86)], focus=(67, 32, 1.4)),
      ]),
  ],
  quiz=[
    Q(L("2025 yilda O'zbekistonning eng yirik savdo hamkori?", "Крупнейший торговый партнёр Узбекистана в 2025 году?", "Uzbekistan's biggest trade partner in 2025?"),
      [L("Xitoy", "Китай", "China"), L("Rossiya", "Россия", "Russia"), L("Turkiya", "Турция", "Turkey"), L("Germaniya", "Германия", "Germany")], 0,
      L("17,2 mlrd dollar, savdoning 21,2 foizi.", "17,2 млрд долларов, 21,2% торговли.", "17.2 billion dollars, 21.2% of trade.")),
    Q(L("1947-1950 yillarda O'zbekistonda yashagan yaponlar qanday iz qoldirdi?", "Какой след оставили японцы, жившие в Узбекистане в 1947-1950 гг.?", "What did the Japanese who lived in Uzbekistan in 1947-1950 leave behind?"),
      [L("Sanoat va madaniyat binolarini qurishdi", "Построили промышленные и культурные объекты", "They built industrial and cultural sites"),
       L("Birinchi avtomobil zavodini ochishdi", "Открыли первый автозавод", "They opened the first car plant"),
       L("Universitetlar tashkil qilishdi", "Основали университеты", "They founded universities"),
       L("Hech qanday iz qoldirmadi", "Не оставили следа", "Nothing")], 0,
      L("Ma'ruza buni \"ta'sirli sahifa\" deydi: yaponlar sanoat va madaniyat obyektlarini qurishgan.", "Лекция называет это «трогательной страницей».", 'The lecture calls it "a moving page": they built industrial and cultural sites.')),
    Q(L("Koreya bilan hamkorlik qaysi qo'shma korxonadan boshlanib, bugun qayerga yetdi?", "С какого предприятия началось сотрудничество с Кореей и к чему пришло?", "With Korea, cooperation went from which venture to what?"),
      [L("UzDaewoo'dan IT-parklargacha", "От UzDaewoo до IT-парков", "From UzDaewoo to IT parks"),
       L("Neft quvuridan kosmosgacha", "От нефтепровода до космоса", "From a pipeline to space"),
       L("Paxtadan oltingacha", "От хлопка до золота", "From cotton to gold"),
       L("Harbiy bazadan portgacha", "От военной базы до порта", "From a military base to a port")], 0,
      L("Ma'ruza: UzDaewoo'dan IT-parklargacha; Tegu va Pusan universitetlarida o'zbek tili o'qitiladi.", "Лекция: от UzDaewoo до IT-парков; узбекский язык в Тэгу и Пусане.", "The lecture: from UzDaewoo to IT parks; Uzbek is taught in Daegu and Busan.")),
    Q(L("Xitoy bilan munosabatlar qanday rivojlandi?", "Как развивались отношения с Китаем?", "How did relations with China develop?"),
      [L("Strategik sheriklikdan yangi davr keng qamrovli strategik sherikligigacha", "От стратегического партнёрства к всеобъемлющему партнёрству новой эпохи", "From strategic partnership to a comprehensive strategic partnership for a new era"),
       L("Ittifoqdan raqobatgacha", "От союза к соперничеству", "From alliance to rivalry"),
       L("Aloqalar uzildi", "Связи прервались", "Ties were cut"),
       L("Faqat madaniy aloqa qoldi", "Остались только культурные связи", "Only cultural ties remain")], 0,
      L("Bosqichlar: strategik sheriklik, keng qamrovli strategik sheriklik, yangi davr sherikligi.", "Этапы: стратегическое, всеобъемлющее, новой эпохи.", "The stages: strategic, comprehensive, then for a new era.")),
  ])

# ------------------------------------------------------------------------------------------------ 7
T(id='glob7', ic='🎭',
  t=L("Madaniy globallashuv va milliy qadriyatlar", "Культурная глобализация и национальные ценности", "Cultural globalisation and national values"),
  why=L("Globallashuv faqat savdo va siyosat emas: filmlar, musiqa, moda va internet orqali madaniyatlar ham aralashadi. Ma'ruza "
        "\"ommaviy madaniyat\" qanday paydo bo'lgani, nima uchun u yoshlarni nishonga olishi va milliy qadriyatlarni saqlash nega "
        "\"hayot-mamot masalasi\" ekanini tahlil qiladi.",
        "Глобализация — это не только торговля и политика: через фильмы, музыку, моду и интернет смешиваются и культуры. Лекция разбирает, "
        "как возникла «массовая культура», почему её мишень — молодёжь и почему сохранение национальных ценностей — «вопрос жизни и "
        "смерти».",
        "Globalisation is not only trade and politics: through films, music, fashion and the internet cultures mix too. The lecture examines "
        "how \"mass culture\" arose, why it targets young people, and why keeping national values is \"a matter of life and death\"."),
  th=[
    (L("Madaniyatda globallashuv", "Глобализация в культуре", "Globalisation in culture"),
     L("Ma'ruzaga ko'ra globallashuv G'arb (ko'proq amerikacha) madaniyatining dunyoga yoyilishi bilan boshlangan, ammo u yagona jarayon "
       "emas: lokalizatsiya - global madaniyatni mahalliy sharoitga moslab o'zlashtirish; duragaylashuv - madaniyatlarning qorishib, "
       "yangi shakl hosil qilishi; teskari oqim - Sharq madaniyatining G'arbga ta'siri (meditatsiya, yoga, jang san'atlari Yevropa va "
       "Amerikada millionlab kishiga yetib bordi).",
       "По лекции, глобализация началась с распространения западной (во многом американской) культуры, но это не единый процесс: "
       "локализация — освоение глобальной культуры с учётом местных условий; гибридизация — смешение культур с рождением новых форм; "
       "обратный поток — влияние Востока на Запад (медитация, йога, боевые искусства дошли до миллионов в Европе и Америке).",
       "According to the lecture globalisation began with the spread of Western (largely American) culture, but it is not one process: "
       "localisation, adapting global culture to local conditions; hybridisation, cultures blending into new forms; and a reverse flow, "
       "the East's influence on the West (meditation, yoga and martial arts reached millions in Europe and America).")),
    (L("Sovet tajribasi saboqi", "Урок советского опыта", "The Soviet lesson"),
     L("Sobiq Ittifoq mafkurasi madaniy aloqalar kuchaysa millatlar orasida farq qolmaydi, deb da'vo qilgan. Ma'ruza: millatlar o'z tarixiy "
       "ildizlari bilan qayta bog'lanmaguncha bu amalga oshmaydi, marksizm esa shu ildizni inkor etgan. 1917 yildan bolsheviklar "
       "\"san'at xalqqa tushunarli bo'lishi lozim\" shiori bilan madaniyatni o'zgartirdi. Shuning uchun milliylikni yo'qotadigan har "
       "qanday jarayon millat uchun xavfli.",
       "Идеология бывшего Союза утверждала, что с ростом культурных связей различия между нациями исчезнут. Лекция: это невозможно, пока "
       "народы не вернутся к своим историческим корням, а марксизм эти корни отрицал. С 1917 года большевики меняли культуру под лозунгом "
       "«искусство должно быть понятно народу». Поэтому любой процесс, стирающий национальное, опасен для нации.",
       "The ideology of the former Union claimed that stronger cultural ties would erase differences between nations. The lecture: that "
       "cannot happen until peoples reconnect with their historical roots, which Marxism denied. From 1917 the Bolsheviks reshaped culture "
       "under the slogan \"art must be understood by the people\". So any process that erases national identity is dangerous for a "
       "nation.")),
    (L("Elitar va ommaviy madaniyat", "Элитарная и массовая культура", "Elite and mass culture"),
     L("Elitar (oliy) madaniyat - X. Ortega-i-Gasset ta'rifida ijodiy daholar yaratgan noyob, takrorlanmas asarlar: Kafka nasri, Pikasso "
       "rasmlari. U keng omma uchun darhol tushunarli emas, lekin vaqt o'tib Chaykovskiyning \"Kichik oqqushlar raqsi\" yoki Vivaldining "
       "\"Yil fasllari\" kabi hammaniki bo'lishi mumkin. Oliy madaniyat ham xalq madaniyati ildizlaridan oziqlanadi.",
       "Элитарная (высокая) культура в понимании Х. Ортеги-и-Гассета — уникальные, неповторимые произведения творческих гениев: проза "
       "Кафки, картины Пикассо. Она не сразу понятна массе, но со временем может стать общей, как «Танец маленьких лебедей» Чайковского "
       "или «Времена года» Вивальди. Высокая культура тоже питается корнями народной.",
       "Elite (high) culture, as J. Ortega y Gasset defined it, means unique, unrepeatable works of creative geniuses: Kafka's prose, "
       "Picasso's paintings. The masses do not grasp it at once, but in time it can become everyone's, like Tchaikovsky's \"Dance of the "
       "Little Swans\" or Vivaldi's \"The Four Seasons\". High culture, too, feeds on the roots of folk culture.")),
    (L("Ommaviy madaniyat qanday paydo bo'ldi?", "Как возникла массовая культура", "How mass culture arose"),
     L("Ommaviy madaniyat XIX asr oxiri - XX asr boshida paydo bo'ldi. Tadqiqotchilar uning ilk shakli sifatida 1830 yillarda "
       "ommalashgan sarguzasht janrini ko'rsatadi. Sabablar: aholi sonining o'sishi, umumiy savodxonlik, radio, kino, televidenie, ko'p "
       "nusxali gazeta va internetning rivoji, \"madaniyat industriyasi\". Moda zanjiri: 1920 yillarda charlston, 1950 yillarda rok-n-roll, "
       "1960 yillarda tvist va sheyk - plastinka, radio va televidenie bilan ommalashtirildi.",
       "Массовая культура возникла в конце XIX — начале XX века. Её первой формой исследователи считают приключенческий жанр, "
       "популярный с 1830-х годов. Причины: рост населения, всеобщая грамотность, развитие радио, кино, телевидения, массовых газет и "
       "интернета, «культурная индустрия». Цепочка мод: чарльстон в 1920-х, рок-н-ролл в 1950-х, твист и шейк в 1960-х — их "
       "распространяли пластинки, радио и телевидение.",
       "Mass culture arose at the end of the 19th and start of the 20th century. Researchers see its first form in the adventure genre "
       "that spread from the 1830s. The causes: population growth, universal literacy, radio, cinema, television, mass newspapers and the "
       "internet, and a \"culture industry\". A chain of fashions: the Charleston in the 1920s, rock and roll in the 1950s, the twist and "
       "shake in the 1960s, spread by records, radio and television.")),
    (L("Ommaviy madaniyat formulasi", "Формула массовой культуры", "The formula of mass culture"),
     L("Janridan qat'i nazar (detektiv, ishqiy roman, sarguzasht) syujet bir xil: qahramon qiyin vaziyatga tushadi va bir amallab "
       "chiqadi. U fikr talab qilmaydi, vaqtni chog' qilishga va diqqatni tortishga mo'ljallangan, iste'molchida konformizm - sharoitga "
       "passiv moslashishni tarbiyalaydi. Reklama uning yo'ldoshi: \"shirin ichimlik ichsang - baxtlisan, mehnat shart emas\".",
       "Независимо от жанра (детектив, любовный роман, приключения) сюжет один: герой попадает в беду и как-то выбирается. Это не требует "
       "размышлений, рассчитано на развлечение и захват внимания и воспитывает в потребителе конформизм — пассивное приспособление. Реклама "
       "— её спутник: «выпей сладкий напиток — и ты счастлив, трудиться не нужно».",
       "Whatever the genre (detective story, romance, adventure) the plot is the same: the hero gets into trouble and somehow escapes. It "
       "asks for no thought, aims to entertain and grab attention, and breeds conformism, passive adaptation, in the consumer. Advertising "
       "is its companion: \"drink a sweet soda and you are happy, no need to work\".")),
    (L("Nega yoshlar nishonda?", "Почему мишень — молодёжь", "Why young people are the target"),
     L("Ma'ruzaga ko'ra aholining qariyb 60 foizi yoshlar - ommaviy madaniyat aynan shu auditoriyani nazarda tutadi. Internet orqali uning "
       "mahsulotlari to'siqsiz kirib kelmoqda. So'rovda bitiruvchilarning 53,5 foizi san'atni \"kundalik tashvishlardan xalos etish "
       "vositasi\" deb bilgan; birinchi kurslarga nisbatan san'atni ijodga undovchi deb biluvchilar 7,7 foiz, qadriyat shakllantiruvchi "
       "deb biluvchilar 5,2 foiz kam bo'lgan.",
       "По лекции, около 60% населения — молодёжь, и массовая культура нацелена именно на эту аудиторию. Через интернет её продукты "
       "проникают без преград. В опросе 53,5% выпускников назвали искусство «средством ухода от повседневных забот»; по сравнению с "
       "первокурсниками видящих в нём стимул к творчеству было на 7,7%, а средство формирования ценностей — на 5,2% меньше.",
       "According to the lecture about 60% of the population is young, and mass culture aims at exactly this audience; through the "
       "internet its products enter unhindered. In a survey 53.5% of graduates called art \"a way to escape daily worries\"; compared with "
       "first-year students, 7.7% fewer saw it as a spur to creativity and 5.2% fewer as a source of values.")),
    (L("Javob: tarbiya", "Ответ: воспитание", "The answer: upbringing"),
     L("Ma'ruza xulosasi: yoshlarni ommaviy madaniyat girdobiga tushmasdan oldin milliy urf-odat va tarixiy qadriyatlar ruhida tarbiyalash "
       "kerak. Tarbiya - jamiyatning bosh vazifasi: u ona qornidan umrning oxirigacha davom etadi; unda ko'p sohalar qatnashadi; birortasini "
       "chetlab o'tish kemtiklikka olib keladi. Yaxshi javob - taqiq emas, sifatli milliy kontent va tanqidiy fikrlash.",
       "Вывод лекции: воспитывать молодёжь в духе национальных обычаев и исторических ценностей нужно до того, как её затянет водоворот "
       "массовой культуры. Воспитание — главная задача общества: оно длится от утробы матери до конца жизни; в нём участвуют многие сферы; "
       "упущение любой ведёт к ущербу. Лучший ответ — не запреты, а качественный национальный контент и критическое мышление.",
       "The lecture concludes: young people must be raised in national customs and historical values before mass culture's whirlpool takes "
       "them. Upbringing is society's main task: it lasts from the womb to the end of life, many fields take part, and skipping any of "
       "them leaves a gap. The best answer is not bans but good national content and critical thinking.")),
  ],
  sc=[MAP('world', [
        ST(L("G'arbdan dunyoga", "С Запада в мир", "From the West to the world"), L("Kino, musiqa, moda: globallashuvning birinchi oqimi.", "Кино, музыка, мода: первый поток глобализации.",
           "Film, music, fashion: globalisation's first stream."), hi={'USA': '#1d6fa5'},
           arcs=[(-98, 39, 69.28, 41.31), (-98, 39, 10, 50), (-98, 39, 116.4, 39.9), (-98, 39, -47.9, -15.8)], focus=(-10, 38, 0.85)),
        ST(L("Teskari oqim: Sharqdan G'arbga", "Обратный поток: с Востока на Запад", "The reverse flow: East to West"), L("Yoga (Hindiston), jang san'atlari (Xitoy, Yaponiya), meditatsiya.",
           "Йога (Индия), боевые искусства (Китай, Япония), медитация.", "Yoga (India), martial arts (China, Japan), meditation."),
           hi={'IND': '#f4a261', 'CHN': '#f4a261', 'JPN': '#f4a261'}, arcs=[(78, 22, -98, 39), (104, 35, 10, 50), (138, 36, -98, 39)], focus=(40, 35, 0.85)),
        ST(L("Lokalizatsiya", "Локализация", "Localisation"), L("Global madaniyat mahalliy sharoitga moslanadi; milliy ildiz - asos.", "Глобальная культура приспосабливается к местной; основа — национальные корни.",
           "Global culture adapts locally; national roots are the base."), hi={'UZB': '#13a58a'}, pins=[_p(*_TAS, "Toshkent", "Ташкент", "Tashkent")], focus=(66, 40, 1.4)),
      ]),
      TL([
        EV('1830 yillar', L("Sarguzasht janri", "Приключенческий жанр", "The adventure genre"), L("Ommaviy madaniyatning ilk shakli.", "Первая форма массовой культуры.",
           "The first form of mass culture."), '📚', '#c9a227'),
        EV('XIX asr oxiri', L("Haftalik nashrlar", "Еженедельные издания", "Weekly papers"), L("Ommaviy matbuot.", "Массовая печать.", "The mass press."), '📰', '#c9a227'),
        EV('1917', L("\"San'at xalqqa\"", "«Искусство — народу»", "\"Art for the people\""), L("Bolsheviklar madaniyatni o'zgartirdi.", "Большевики переделывали культуру.",
           "The Bolsheviks remade culture."), '🚩', '#7a1f1f'),
        EV('1920 yillar', L("Charlston", "Чарльстон", "The Charleston"), L("Plastinka va radio davri.", "Эпоха пластинок и радио.", "The age of records and radio."), '🎷', '#7c5cff'),
        EV('1950 yillar', L("Rok-n-roll", "Рок-н-ролл", "Rock and roll"), L("Televidenie qo'shildi.", "Добавилось телевидение.", "Television joined in."), '🎸', '#7c5cff'),
        EV('1960 yillar', L("Tvist, sheyk", "Твист, шейк", "Twist, shake"), L("Butunjahon modalari.", "Мировые моды.", "Worldwide fashions."), '💃', '#7c5cff'),
        EV('bugun', L("Internet", "Интернет", "The internet"), L("Chegarasiz oqim; tanqidiy fikr - himoya.", "Поток без границ; защита — критическое мышление.",
           "A borderless stream; critical thinking is the shield."), '🌐', '#13a58a'),
      ]),
  ],
  quiz=[
    Q(L("Ommaviy madaniyatning ilk shakli deb qaysi janr ko'rsatiladi?", "Какой жанр называют первой формой массовой культуры?", "Which genre is named as mass culture's first form?"),
      [L("Sarguzasht (1830 yillar)", "Приключения (1830-е)", "Adventure (1830s)"), L("Opera", "Опера", "Opera"), L("Doston", "Дастан", "Epic poem"), L("Haykaltaroshlik", "Скульптура", "Sculpture")], 0,
      L("XIX asrning 30 yillarida ommalashgan.", "Стал популярен в 1830-х годах.", "It spread in the 1830s.")),
    Q(L("Elitar madaniyat nazariyasining mafkurachisi kim?", "Кто идеолог теории элитарной культуры?", "Who is the ideologist of elite culture theory?"),
      [L("X. Ortega-i-Gasset", "Х. Ортега-и-Гассет", "J. Ortega y Gasset"), L("Kafka", "Кафка", "Kafka"), L("Pikasso", "Пикассо", "Picasso"), L("Vivaldi", "Вивальди", "Vivaldi")], 0,
      L("Kafka va Pikasso - elitar asarlar mualliflariga misol.", "Кафка и Пикассо — примеры авторов элитарных произведений.", "Kafka and Picasso are examples of elite works' authors.")),
    Q(L("Global madaniyatni mahalliy sharoitga moslab o'zlashtirish nima deyiladi?", "Как называется освоение глобальной культуры с учётом местных условий?", "What is adapting global culture to local conditions called?"),
      [L("Lokalizatsiya", "Локализация", "Localisation"), L("Konformizm", "Конформизм", "Conformism"), L("Elitarlik", "Элитарность", "Elitism"), L("Senzura", "Цензура", "Censorship")], 0,
      L("Duragaylashuv esa madaniyatlarning qorishuvi.", "Гибридизация же — смешение культур.", "Hybridisation is cultures blending.")),
    Q(L("Ma'ruzaga ko'ra ommaviy madaniyatga eng yaxshi javob nima?", "Что, по лекции, лучший ответ массовой культуре?", "What is the best answer to mass culture according to the lecture?"),
      [L("Milliy qadriyatlar ruhida tarbiya", "Воспитание в духе национальных ценностей", "Upbringing in national values"), L("Hamma narsani taqiqlash", "Запретить всё", "Banning everything"),
       L("Hech narsa qilmaslik", "Ничего не делать", "Doing nothing"), L("Faqat reklama", "Только реклама", "Advertising only")], 0,
      L("Tarbiya - jamiyatning bosh vazifasi.", "Воспитание — главная задача общества.", "Upbringing is society's main task.")),
  ])

# ------------------------------------------------------------------------------------------------ 8
_CA5 = {'UZB': '#13a58a', 'KAZ': '#c9a227', 'KGZ': '#e05d7b', 'TJK': '#7c5cff', 'TKM': '#1d6fa5'}
T(id='glob8', ic='🤝',
  t=L("Markaziy Osiyoda tinchlik va xavfsizlik: O'zbekistonning o'rni", "Мир и безопасность в Центральной Азии: роль Узбекистана",
      "Peace and security in Central Asia: Uzbekistan's role"),
  why=L("Markaziy Osiyo - O'zbekiston tashqi siyosatining bosh ustuvor yo'nalishi. Qo'shnilar bilan ishonch, ochiq chegaralar va o'zaro "
        "savdo - xavfsizlikning eng mustahkam poydevori. 2016 yildan keyin \"yaxshi qo'shnichilik\" siyosati mintaqadagi savdoni bir necha "
        "barobar oshirdi; raqamlar shuni ko'rsatadi.",
        "Центральная Азия — главный приоритет внешней политики Узбекистана. Доверие с соседями, открытые границы и взаимная торговля — "
        "самая прочная основа безопасности. После 2016 года политика «добрососедства» в разы увеличила торговлю в регионе; это видно по "
        "цифрам.",
        "Central Asia is the first priority of Uzbekistan's foreign policy. Trust with neighbours, open borders and mutual trade are the "
        "firmest foundation of security. After 2016 the \"good neighbour\" policy multiplied trade in the region, as the numbers show."),
  th=[
    (L("Nega mintaqa birinchi?", "Почему регион на первом месте", "Why the region comes first"),
     L("Globallashuvdagi har qanday siyosiy va iqtisodiy o'zgarish Markaziy Osiyoga ta'sir qiladi, jahon bozorlari murakkablashmoqda. "
       "Mintaqaning o'rni va roli oshdi. Ma'ruza: O'zbekistonning milliy manfaatlari uchun Markaziy Osiyo tashqi siyosatning asosiy ustuvor "
       "yo'nalishi; qo'shnilar bilan iqtisodiy aloqalar o'ziga xos tarixiy va strategik ahamiyatga ega.",
       "Любые политические и экономические перемены глобализации сказываются на Центральной Азии, мировые рынки усложняются. Роль региона "
       "выросла. Лекция: для национальных интересов Узбекистана Центральная Азия — главный приоритет внешней политики; экономические связи "
       "с соседями имеют особое историческое и стратегическое значение.",
       "Every political and economic change of globalisation touches Central Asia, and world markets grow more complicated. The region's "
       "place and role have grown. The lecture: for Uzbekistan's national interests Central Asia is the main foreign-policy priority, and "
       "economic ties with neighbours carry special historical and strategic weight.")),
    (L("1993: \"Markaziy Osiyo\" nomi", "1993: название «Центральная Азия»", "1993: the name \"Central Asia\""),
     L("Dasturda: Markaziy Osiyo davlatlari rahbarlarining Toshkent uchrashuvi (1993) va uning tarixiy ahamiyati. (9-ma'ruza: 1993 "
       "yil 4 yanvarda Toshkentda besh davlat rahbari \"O'rta Osiyo va Qozog'iston\" o'rniga yagona \"Markaziy Osiyo\" nomini qo'llashga "
       "kelishgan.) O'zbekiston urushdan aziyat chekkan tojik va afg'on xalqlariga muntazam insonparvarlik yordami ko'rsatib keldi.",
       "В программе: Ташкентская встреча лидеров Центральной Азии (1993) и её историческое значение. (Лекция 9: 4 января 1993 года в "
       "Ташкенте пять руководителей договорились употреблять вместо «Средняя Азия и Казахстан» единое название «Центральная Азия».) "
       "Узбекистан постоянно оказывал гуманитарную помощь пострадавшим от войны таджикскому и афганскому народам.",
       "In the programme: the Tashkent meeting of Central Asian leaders (1993) and its significance. (Lecture 9: on 4 January "
       "1993 in Tashkent the five leaders agreed to use the single name \"Central Asia\" instead of \"Middle Asia and Kazakhstan\".) "
       "Uzbekistan regularly sent humanitarian aid to the Tajik and Afghan peoples hurt by war.")),
    (L("2016: yaxshi qo'shnichilik", "2016: добрососедство", "2016: good neighbourliness"),
     L("Sh. Mirziyoyev 2016 yilgi saylov yuzasidan ilk chiqishlaridayoq qo'shnilar bilan aloqalarni barqarorlashtirishni aytdi. Tashqi "
       "savdo liberallashtirildi, mintaqaviy savdo va integratsiya iqtisodiy strategiyaning muhim qismiga aylandi. (9-ma'ruza: "
       "Markaziy Osiyo davlat rahbarlarining birinchi Maslahat uchrashuvi 2018 yil 15 martda Astanada bo'lgan.)",
       "Уже в первых выступлениях после выборов 2016 года Ш. Мирзиёев говорил о стабилизации отношений с соседями. Внешняя торговля "
       "либерализована, региональная торговля и интеграция стали важной частью экономической стратегии. (Лекция 9: первая "
       "Консультативная встреча глав государств Центральной Азии прошла 15 марта 2018 года в Астане.)",
       "In his first speeches after the 2016 election Sh. Mirziyoyev spoke of stabilising relations with neighbours. Foreign trade was "
       "liberalised, and regional trade and integration became a key part of economic strategy. (Lecture 9: the first "
       "Consultative Meeting of Central Asian heads of state took place in Astana on 15 March 2018.)")),
    (L("Savdo raqamlarda", "Торговля в цифрах", "Trade in numbers"),
     L("Davlat statistika qo'mitasi ma'lumoti (ma'ruza): O'zbekiston tashqi savdosi 2015 yilda 24 924 mln dollar, 2024 yilda 65 934 mln - "
       "salkam 3 barobar. Qozog'iston bilan 2697 dan 4278 mln gacha (1,5 barobar), Qirg'iziston bilan 136 dan 846 mln gacha (2023 yilda "
       "968,2), Tojikiston bilan 167 dan 702 mln gacha, Turkmaniston bilan 320 dan 1148 mln gacha. O'sish ayniqsa 2017 yildan tezlashdi.",
       "Данные Госкомстата (лекция): внешняя торговля Узбекистана — 24 924 млн долларов в 2015 году и 65 934 млн в 2024-м, почти втрое "
       "больше. С Казахстаном — с 2697 до 4278 млн (в 1,5 раза), с Кыргызстаном — с 136 до 846 млн (в 2023 году 968,2), с Таджикистаном — "
       "со 167 до 702 млн, с Туркменистаном — с 320 до 1148 млн. Рост особенно ускорился с 2017 года.",
       "State Statistics Committee data (the lecture): Uzbekistan's foreign trade was 24,924 million dollars in 2015 and 65,934 million in "
       "2024, almost three times more. With Kazakhstan it rose from 2,697 to 4,278 million (1.5 times), Kyrgyzstan from 136 to 846 million "
       "(968.2 in 2023), Tajikistan from 167 to 702 million, Turkmenistan from 320 to 1,148 million. Growth sped up especially from 2017.")),
    (L("Qo'shma korxonalar va yo'laklar", "Совместные предприятия и коридоры", "Joint ventures and corridors"),
     L("2023 yil 1 yanvar holatiga O'zbekistonda qo'shnilar ishtirokidagi qo'shma korxonalar: Qozog'iston bilan 1258, Qirg'iziston bilan "
       "320, Tojikiston bilan 305, Turkmaniston bilan 181. \"Xitoy - Qirg'iziston - O'zbekiston\" transport yo'lagi janubiy va sharqiy "
       "savdo yo'llarini ochadi, dengiz portlariga va Janubi-Sharqiy Osiyoga chiqish imkonini beradi.",
       "На 1 января 2023 года в Узбекистане совместных предприятий с соседями: с Казахстаном — 1258, с Кыргызстаном — 320, с Таджикистаном "
       "— 305, с Туркменистаном — 181. Транспортный коридор «Китай — Кыргызстан — Узбекистан» открывает южные и восточные торговые пути, "
       "выход к морским портам и Юго-Восточной Азии.",
       "As of 1 January 2023 Uzbekistan had joint ventures with its neighbours: 1,258 with Kazakhstan, 320 with Kyrgyzstan, 305 with "
       "Tajikistan and 181 with Turkmenistan. The \"China - Kyrgyzstan - Uzbekistan\" corridor opens southern and eastern trade routes, "
       "giving access to sea ports and South-East Asia.")),
    (L("To'siqlar va takliflar", "Барьеры и предложения", "Barriers and proposals"),
     L("To'siqlar: O'zbekiston va Turkmaniston JST a'zosi emas, Qozog'iston, Qirg'iziston, Tojikiston esa a'zo; sanoat bazasi "
       "zamonaviylashmagan; iqtisodiyotlar o'xshash, raqobat tug'diradi; dengizga chiqish yo'q. Takliflar: qo'shnilar orqali dengiz "
       "yo'llarini rivojlantirish, Turkmaniston orqali Kaspiyga chiqish, sanoat kooperatsiyasi (tuz, oltingugurt, shisha, gips, sement, "
       "plastmassa).",
       "Барьеры: Узбекистан и Туркменистан не члены ВТО, а Казахстан, Кыргызстан, Таджикистан — члены; промышленная база не "
       "модернизирована; экономики похожи и конкурируют; нет выхода к морю. Предложения: развивать морские пути через соседей, выход к "
       "Каспию через Туркменистан, промышленная кооперация (соль, сера, стекло, гипс, цемент, пластмассы).",
       "Barriers: Uzbekistan and Turkmenistan are not WTO members while Kazakhstan, Kyrgyzstan and Tajikistan are; the industrial base is "
       "not modernised; the economies are alike and compete; there is no sea access. Proposals: develop sea routes through neighbours, "
       "reach the Caspian through Turkmenistan, and industrial cooperation (salt, sulphur, glass, gypsum, cement, plastics).")),
  ],
  sc=[MAP('ca', [
        ST(L("Besh davlat - bir mintaqa", "Пять государств — один регион", "Five states, one region"), L("1993: yagona \"Markaziy Osiyo\" nomi.", "1993: единое название «Центральная Азия».",
           "1993: the single name \"Central Asia\"."), hi=_CA5, seq=True, focus=(66, 42, 0.72)),
        ST(L("Ochiq chegaralar", "Открытые границы", "Open borders"), L("2016 yildan: chegara, suv va transport masalalari muzokara bilan hal qilindi.",
           "С 2016 года: вопросы границ, воды и транспорта решены переговорами.", "From 2016: border, water and transport issues settled by talks."),
           hi=_CA5, arcs=[_arc(71.43, 51.13), _arc(74.6, 42.87), _arc(68.78, 38.56), _arc(58.38, 37.95)], focus=(66, 42, 0.72)),
        ST(L("Xitoy - Qirg'iziston - O'zbekiston", "Китай — Кыргызстан — Узбекистан", "China - Kyrgyzstan - Uzbekistan"), L("Sharqqa yangi transport yo'lagi.",
           "Новый транспортный коридор на восток.", "A new transport corridor to the east."),
           hi={'UZB': '#13a58a', 'KGZ': '#e05d7b', 'CHN': '#c9a227'}, arcs=[(71.79, 40.78, 75.99, 39.47), (69.28, 41.31, 71.79, 40.78)],
           pins=[_p(71.79, 40.78, "Andijon", "Андижан", "Andijan"), _p(75.99, 39.47, "Qashqar", "Кашгар", "Kashgar")], focus=(73, 40.5, 1.04)),
        ST(L("Kaspiyga chiqish", "Выход к Каспию", "Out to the Caspian"), L("Turkmaniston orqali dengiz yo'li - ma'ruza taklifi.", "Морской путь через Туркменистан — предложение лекции.",
           "A sea route through Turkmenistan: the lecture's proposal."),
           hi={'UZB': '#13a58a', 'TKM': '#1d6fa5'}, pins=[_p(52.97, 40.02, "Turkmanboshi", "Туркменбаши", "Turkmenbashi")], arcs=[_arc(52.97, 40.02)], focus=(58, 40, 0.78)),
      ]),
      BARS(L("mln $", "млн $", "mln $"), [
        (L("Qozog'iston 2015", "Казахстан 2015", "Kazakhstan 2015"), 2697), (L("Qozog'iston 2024", "Казахстан 2024", "Kazakhstan 2024"), 4278),
        (L("Turkmaniston 2015", "Туркменистан 2015", "Turkmenistan 2015"), 320), (L("Turkmaniston 2024", "Туркменистан 2024", "Turkmenistan 2024"), 1148),
        (L("Qirg'iziston 2015", "Кыргызстан 2015", "Kyrgyzstan 2015"), 136), (L("Qirg'iziston 2024", "Кыргызстан 2024", "Kyrgyzstan 2024"), 846),
        (L("Tojikiston 2015", "Таджикистан 2015", "Tajikistan 2015"), 167), (L("Tojikiston 2024", "Таджикистан 2024", "Tajikistan 2024"), 702)],
        [ST(L("2015 yil", "2015 год", "2015"), L("Qo'shnichilik siyosatidan oldin.", "До политики добрососедства.", "Before the good-neighbour policy."), on=[0, 2, 4, 6]),
         ST(L("2024 yil", "2024 год", "2024"), L("Qirg'iziston bilan 6 barobardan ortiq, Tojikiston bilan 4 barobar o'sish.", "С Кыргызстаном рост более чем в 6 раз, с Таджикистаном — в 4 раза.",
            "Over 6 times with Kyrgyzstan, 4 times with Tajikistan."), on=[0, 1, 2, 3, 4, 5, 6, 7])]),
  ],
  quiz=[
    Q(L("Ma'ruzaga ko'ra, mintaqa bilan savdo qachondan ayniqsa tez o'sa boshladi?", "С какого времени, по лекции, торговля в регионе росла особенно быстро?", "According to the lecture, when did regional trade speed up most?"),
      [L("2016-2017 yillardagi yaxshi qo'shnichilik siyosatidan keyin", "После политики добрососедства 2016-2017 гг.", "After the good-neighbour policy of 2016-2017"),
       L("Sovet davrida", "В советское время", "In Soviet times"),
       L("Hech qachon", "Никогда", "Never"),
       L("Faqat urush yillarida", "Только в годы войны", "Only in wartime")], 0,
      L("Tashqi savdo erkinlashtirildi; o'sish ayniqsa 2017 yildan tezlashdi.", "Торговля либерализована; рост ускорился с 2017 г.", "Trade was liberalised; growth sped up especially from 2017.")),
    Q(L("Markaziy Osiyoda O'zbekistonning eng yirik savdo hamkori?", "Крупнейший торговый партнёр Узбекистана в Центральной Азии?", "Uzbekistan's biggest trade partner in Central Asia?"),
      [L("Qozog'iston", "Казахстан", "Kazakhstan"), L("Tojikiston", "Таджикистан", "Tajikistan"), L("Qirg'iziston", "Кыргызстан", "Kyrgyzstan"), L("Turkmaniston", "Туркменистан", "Turkmenistan")], 0,
      L("2024 yilda 4,3 mlrd dollar.", "4,3 млрд долларов в 2024 году.", "4.3 billion dollars in 2024.")),
    Q(L("Ma'ruzaga ko'ra Markaziy Osiyo savdosining to'siqlaridan biri?", "Один из барьеров торговли в Центральной Азии по лекции?", "One barrier to Central Asian trade according to the lecture?"),
      [L("O'xshash iqtisodiy tuzilmalar", "Похожие экономические структуры", "Similar economic structures"), L("Umumiy til", "Общий язык", "A common language"),
       L("Yaqin masofa", "Близкое расстояние", "Short distances"), L("Ko'p aholi", "Большое население", "A large population")], 0,
      L("Eksport va import tarkibi o'xshash - raqobat tug'diradi.", "Похожий состав экспорта и импорта порождает конкуренцию.", "Similar exports and imports cause competition.")),
    Q(L("Qaysi transport yo'lagi O'zbekistonga sharqqa yangi yo'l ochadi?", "Какой коридор открывает Узбекистану новый путь на восток?", "Which corridor opens a new eastern route for Uzbekistan?"),
      [L("Xitoy - Qirg'iziston - O'zbekiston", "Китай — Кыргызстан — Узбекистан", "China - Kyrgyzstan - Uzbekistan"), L("Shimoliy dengiz yo'li", "Северный морской путь", "The Northern Sea Route"),
       L("Suvaysh kanali", "Суэцкий канал", "The Suez Canal"), L("Panama kanali", "Панамский канал", "The Panama Canal")], 0,
      L("Dengiz portlari va Janubi-Sharqiy Osiyoga chiqish.", "Выход к морским портам и Юго-Восточной Азии.", "Access to sea ports and South-East Asia.")),
  ])

# ------------------------------------------------------------------------------------------------ 9
T(id='glob9', ic='🧩',
  t=L("Globallashuv va Markaziy Osiyo integratsiyasi", "Глобализация и интеграция Центральной Азии", "Globalisation and Central Asian integration"),
  why=L("Markaziy Osiyo - 4 mln km2 maydon, qariyb 70 mln aholi va 3000 yillik davlatchilik tarixi. Tarix davomida bosqinchilar "
        "mintaqani \"bo'lib tashla va hukmronlik qil\" bilan boshqargan; mustaqillikdan keyin besh davlat yaqinlashish yo'lini qidirdi. "
        "Mavzu mintaqaviy hamkorlik nima ekanini, uning bosqichlarini va to'siqlarini ko'rsatadi.",
        "Центральная Азия — 4 млн км², около 70 млн жителей и 3000 лет государственности. Завоеватели веками правили регионом по принципу "
        "«разделяй и властвуй»; после независимости пять государств искали путь к сближению. Тема показывает, что такое региональное "
        "сотрудничество, его этапы и препятствия.",
        "Central Asia: 4 million km2, about 70 million people and 3,000 years of statehood. For centuries conquerors ruled it by \"divide "
        "and rule\"; after independence the five states sought a way to come together. The topic shows what regional cooperation is, its "
        "stages and its obstacles."),
  th=[
    (L("\"Markaziy Osiyo\" qayerda?", "Где «Центральная Азия»?", "Where is \"Central Asia\"?"),
     L("Ma'ruza: atama XX asrning 80 yillaridan qo'llanila boshlangan. G'arb olimlari unga Mo'g'uliston, Janubiy Sibir, Tibet, Shinjon, "
       "Gansu, Shimoliy Afg'oniston va Hirot atrofini ham qo'shadi. 1993 yil 4 yanvarda Toshkentda besh davlat rahbari mintaqani "
       "\"Markaziy Osiyo\" deb, unga O'zbekiston, Tojikiston, Turkmaniston, Qozog'iston va Qirg'izistonni kiritib nomlashga kelishdi va "
       "umumiy bozor shartnomasini imzoladi.",
       "Лекция: термин употребляется с 1980-х годов. Западные учёные включают в него и Монголию, Южную Сибирь, Тибет, Синьцзян, Ганьсу, "
       "Северный Афганистан и окрестности Герата. 4 января 1993 года в Ташкенте пять руководителей договорились называть регион "
       "«Центральная Азия», включив в него Узбекистан, Таджикистан, Туркменистан, Казахстан и Кыргызстан, и подписали договор об общем "
       "рынке.",
       "The lecture: the term came into use in the 1980s. Western scholars also include Mongolia, southern Siberia, Tibet, Xinjiang, Gansu, "
       "northern Afghanistan and the Herat area. On 4 January 1993 in Tashkent the five leaders agreed to call the region \"Central Asia\", "
       "made up of Uzbekistan, Tajikistan, Turkmenistan, Kazakhstan and Kyrgyzstan, and signed a common-market treaty.")),
    (L("Mintaqaviy hamkorlik nima?", "Что такое региональное сотрудничество", "What regional cooperation is"),
     L("Yagona ta'rif yo'q: ba'zilar chegaralarning yo'qolishini, boshqalar yagona iqtisodiy-siyosiy birlikni, uchinchilar aloqalarni "
       "mustahkamlash jarayonini tushunadi. Ma'ruza ta'rifi: obyektiv zaruriyatdan kelib chiqib, ma'lum tamoyillar asosida mintaqaviy "
       "integratsiyagacha boradigan yaxlit jarayon. U tenglik, yaxlitlik va manfaatlar uyg'unligiga tayanadi; tarixda bir xil model "
       "takrorlanmaydi.",
       "Единого определения нет: одни видят в нём исчезновение границ, другие — единое экономико-политическое объединение, третьи — "
       "процесс укрепления связей. Определение лекции: целостный процесс, вытекающий из объективной необходимости и идущий на основе "
       "определённых принципов до региональной интеграции. Он опирается на равенство, целостность и гармонию интересов; одинаковых моделей "
       "в истории нет.",
       "There is no single definition: some mean the disappearance of borders, others a single economic and political union, others a "
       "process of strengthening ties. The lecture's definition: a whole process, born of objective necessity, that moves on agreed "
       "principles towards regional integration. It rests on equality, unity and harmony of interests; no model repeats exactly in "
       "history.")),
    (L("Tarixiy ildiz", "Исторические корни", "Historical roots"),
     L("Mintaqa sivilizatsiya beshiklaridan biri, Sharq va G'arb chorrahasi, shuning uchun bosqinchilarning birinchi \"o'ljasi\" bo'lgan. "
       "Ma'ruza hisobi: so'nggi 2000 yilda 100 yildan ortiq Iskandar va vorislari, 200 yilga yaqin arablar, 150 yildan ortiq mo'g'ullar, "
       "130 yildan ortiq Rossiya imperiyasi hukmronligi. Mustamlakachilar \"bo'lib tashla va hukmronlik qil\" siyosatini yuritdi: Rossiya "
       "mintaqani 5 viloyatga, sovet hokimiyati 5 respublikaga bo'ldi.",
       "Регион — одна из колыбелей цивилизации, перекрёсток Востока и Запада, поэтому он был первой «добычей» завоевателей. Подсчёт лекции: "
       "за последние 2000 лет более 100 лет власти Александра и его наследников, около 200 лет — арабов, более 150 — монголов, более 130 — "
       "Российской империи. Колонизаторы проводили политику «разделяй и властвуй»: Россия поделила регион на 5 областей, советская власть "
       "— на 5 республик.",
       "The region is a cradle of civilisation and the crossroads of East and West, so it was conquerors' first \"prey\". The lecture's "
       "count over the last 2,000 years: over 100 years under Alexander and his successors, nearly 200 under the Arabs, over 150 under the "
       "Mongols, over 130 under the Russian Empire. Colonisers ruled by \"divide and rule\": Russia split the region into 5 provinces, "
       "Soviet power into 5 republics.")),
    (L("Bosqichlar", "Этапы", "Stages"),
     L("1990 yil iyunda besh respublika rahbari Olmatada uchrashib, hamkorlikka kelishdi; 1991 yil 14 avgustda Toshkentda respublikalararo "
       "maslahat kengashi to'g'risida kelishuv imzolandi; 1992 yil 23 aprelda davlatlararo investitsiya fondi va banki tuzishga kelishildi. "
       "Ma'ruza uch davrni ajratadi: 1991 - yangi asr boshi; yangi asr - 2017; 2017 yildan hozirgacha. F. Tolipov va L. Vardomskiy kabi "
       "olimlarning o'z bosqichlari ham bor.",
       "В июне 1990 года руководители пяти республик встретились в Алма-Ате и договорились о сотрудничестве; 14 августа 1991 года в "
       "Ташкенте подписано соглашение о межреспубликанском консультативном совете; 23 апреля 1992 года договорились о межгосударственном "
       "инвестиционном фонде и банке. Лекция выделяет три периода: 1991 — начало нового века; новый век — 2017; с 2017 года по сей день. "
       "Свои периодизации есть у Ф. Толипова и Л. Вардомского.",
       "In June 1990 the five republics' leaders met in Alma-Ata and agreed to cooperate; on 14 August 1991 in Tashkent an agreement on an "
       "inter-republic consultative council was signed; on 23 April 1992 they agreed on an interstate investment fund and bank. The "
       "lecture names three periods: 1991 to the start of the new century; the new century to 2017; 2017 to today. Scholars such as F. "
       "Tolipov and L. Vardomsky have their own stagings.")),
    (L("2017: yangi sur'at", "2017: новый темп", "2017: a new pace"),
     L("2017 yil sentabr, BMT 72-sessiyasida O'zbekiston Markaziy Osiyo davlatlarining sa'y-harakatlarini birlashtirishni taklif qildi; 2018 "
       "yil martda Astanada davlat rahbarlarining ilk Maslahat uchrashuvi bo'ldi - doimiy siyosiy maslahat maydoni. 2017 yil 10-11 "
       "noyabrda Samarqandda BMT shafeligidagi konferensiyada olti ustuvor yo'nalish aytildi: savdo-iqtisodiy, transport-logistika, "
       "xavfsizlik, chegaralarni yakunlash, suvdan adolatli foydalanish, madaniy-gumanitar aloqalar. Chegaraoldi hududlar kengashi tuzildi.",
       "В сентябре 2017 года на 72-й сессии ООН Узбекистан предложил объединить усилия государств Центральной Азии; в марте 2018 года в "
       "Астане прошла первая Консультативная встреча глав государств — постоянная площадка политических консультаций. 10–11 ноября 2017 "
       "года в Самарканде на конференции под эгидой ООН названы шесть приоритетов: торговля, транспорт и логистика, безопасность, "
       "завершение делимитации границ, справедливое водопользование, культурно-гуманитарные связи. Создан Совет приграничных регионов.",
       "In September 2017, at the 72nd UN session, Uzbekistan proposed joining the Central Asian states' efforts; in March 2018 Astana "
       "hosted the first Consultative Meeting of heads of state, a standing forum for political consultation. On 10-11 November 2017 a "
       "UN-backed conference in Samarkand named six priorities: trade, transport and logistics, security, finishing border delimitation, "
       "fair use of water, and cultural ties. A Council of Border Regions was set up.")),
    (L("Nega integratsiya sekin?", "Почему интеграция медленная", "Why integration is slow"),
     L("Ma'ruza to'rt sababni aytadi: 130 yildan ortiq qaramlikdan keyingi ozodlikka tashnalik va har kim o'z yo'lini qidirishi; ayrim "
       "liderlarning yetakchilikka da'vosi; yirik davlatlarning mintaqa resurslari uchun to'qnashuvi va xalqlarni bir-biriga qarshi "
       "qo'yishi; ayrim mamlakatlardagi siyosiy beqarorlik. Integratsiya davlatdan vakolatlarning bir qismini mintaqaviy tashkilotga "
       "berishni talab qiladi - buni Yevropa tajribasi ham ko'rsatadi (2011 yil so'rovida yevropaliklarning 42 foizi o'zini faqat o'z "
       "davlati fuqarosi deb bilgan).",
       "Лекция называет четыре причины: жажда свободы после 130 с лишним лет зависимости и поиск каждым своего пути; претензии отдельных "
       "лидеров на лидерство; столкновение интересов великих держав из-за ресурсов и натравливание народов друг на друга; политическая "
       "нестабильность в отдельных странах. Интеграция требует передать часть полномочий региональной организации — это видно и на опыте "
       "Европы (в опросе 2011 года 42% европейцев считали себя только гражданами своей страны).",
       "The lecture names four reasons: a thirst for freedom after more than 130 years of dependence, with each seeking its own path; some "
       "leaders' claims to leadership; great powers clashing over the region's resources and setting peoples against each other; and "
       "political instability in some countries. Integration means handing some powers to a regional body, as Europe's experience shows "
       "too (in a 2011 survey 42% of Europeans saw themselves only as citizens of their own state).")),
  ],
  sc=[MAP('ca', [
        ST(L("Keng ma'noda", "В широком смысле", "In the broad sense"), L("G'arb olimlari: Mo'g'uliston, Tibet, Shinjon ham.", "Западные учёные: также Монголия, Тибет, Синьцзян.",
           "Western scholars include Mongolia, Tibet, Xinjiang too."),
           hi=dict(_CA5, MNG='#888888', AFG='#888888'), focus=(78, 42, 0.5)),
        ST(L("1993: besh davlat", "1993: пять государств", "1993: five states"), L("Toshkent uchrashuvi: \"Markaziy Osiyo\" = besh respublika.", "Ташкентская встреча: «Центральная Азия» = пять республик.",
           "The Tashkent meeting: \"Central Asia\" = five republics."), hi=_CA5, seq=True, pins=[_p(*_TAS, "Toshkent, 1993", "Ташкент, 1993", "Tashkent, 1993")], focus=(65, 42, 0.8)),
        ST(L("1990: Olmata", "1990: Алма-Ата", "1990: Alma-Ata"), L("SSSR hali bor: besh rahbar hamkorlikka kelishdi.", "СССР ещё существует: пять лидеров договорились о сотрудничестве.",
           "The USSR still stood: five leaders agreed to cooperate."), hi=_CA5, pins=[_p(76.9, 43.24, "Olmata", "Алма-Ата", "Alma-Ata")], focus=(72, 43, 1.1)),
        ST(L("2017-2018: Samarqand va Astana", "2017–2018: Самарканд и Астана", "2017-2018: Samarkand and Astana"), L("Olti ustuvor yo'nalish; birinchi Maslahat uchrashuvi.",
           "Шесть приоритетов; первая Консультативная встреча.", "Six priorities; the first Consultative Meeting."), hi=_CA5,
           pins=[_p(66.96, 39.65, "Samarqand, 2017", "Самарканд, 2017", "Samarkand, 2017"), _p(71.43, 51.13, "Astana, 2018", "Астана, 2018", "Astana, 2018")], focus=(68, 45, 0.8)),
      ]),
      BARS(L("yil", "лет", "years"), [
        (L("Iskandar va vorislari", "Александр и наследники", "Alexander and successors"), 100), (L("Arablar", "Арабы", "The Arabs"), 200),
        (L("Mo'g'ullar", "Монголы", "The Mongols"), 150), (L("Rossiya imperiyasi", "Российская империя", "The Russian Empire"), 130)],
        [ST(L("2000 yildagi qaramlik", "Зависимость за 2000 лет", "2,000 years of foreign rule"), L("Ma'ruza hisobi (\"dan ortiq\" - eng kam qiymat).", "Подсчёт лекции («более» — минимум).",
            "The lecture's count (\"over\" shown as the minimum)."), on=[0, 1, 2, 3])]),
      TL([
        EV('1990.06', L("Olmata uchrashuvi", "Встреча в Алма-Ате", "Alma-Ata meeting"), L("Besh respublika hamkorlikka kelishdi.", "Пять республик договорились о сотрудничестве.",
           "Five republics agreed to cooperate."), '🤝', '#c9a227'),
        EV('1991.08.14', L("Toshkent kelishuvi", "Ташкентское соглашение", "Tashkent agreement"), L("Maslahat kengashi to'g'risida.", "О консультативном совете.", "On a consultative council."), '📜', '#c9a227'),
        EV('1992.04.23', L("Investitsiya fondi", "Инвестиционный фонд", "Investment fund"), L("Davlatlararo fond va bank.", "Межгосударственный фонд и банк.", "An interstate fund and bank."), '🏦', '#1d6fa5'),
        EV('1993.01.04', L("\"Markaziy Osiyo\"", "«Центральная Азия»", "\"Central Asia\""), L("Nom va umumiy bozor shartnomasi.", "Название и договор об общем рынке.", "The name and a common-market treaty."), '🧭', '#13a58a'),
        EV('2017.11.10', L("Samarqand konferensiyasi", "Самаркандская конференция", "Samarkand conference"), L("Olti ustuvor yo'nalish.", "Шесть приоритетов.", "Six priorities."), '🎙️', '#e05d7b'),
        EV('2018.03', L("Astana", "Астана", "Astana"), L("Birinchi Maslahat uchrashuvi.", "Первая Консультативная встреча.", "The first Consultative Meeting."), '🏛️', '#13a58a'),
      ]),
  ],
  quiz=[
    Q(L("1993 yil Toshkent uchrashuvida besh rahbar nimaga kelishdi?", "О чём договорились пять лидеров на встрече в Ташкенте в 1993 г.?", "What did the five leaders agree on in Tashkent in 1993?"),
      [L('Mintaqani "Markaziy Osiyo" deb atashga va umumiy bozor shartnomasiga', "Называть регион «Центральная Азия» и подписали договор об общем рынке", 'To call the region "Central Asia", and they signed a common-market treaty'),
       L("Yagona davlat tuzishga", "Создать единое государство", "To form one state"),
       L("Harbiy blok tuzishga", "Создать военный блок", "To form a military bloc"),
       L("Chegaralarni yopishga", "Закрыть границы", "To close the borders")], 0,
      L("\"O'rta Osiyo va Qozog'iston\" o'rniga yagona \"Markaziy Osiyo\" nomi qabul qilindi.", "Вместо «Средней Азии и Казахстана» — «Центральная Азия».", '"Central Asia" replaced "Middle Asia and Kazakhstan".')),
    Q(L("Markaziy Osiyo davlat rahbarlarining birinchi Maslahat uchrashuvi qayerda bo'lgan?", "Где прошла первая Консультативная встреча глав государств Центральной Азии?",
        "Where was the first Consultative Meeting of Central Asian heads of state?"),
      [L("Astana", "Астана", "Astana"), L("Toshkent", "Ташкент", "Tashkent"), L("Bishkek", "Бишкек", "Bishkek"), L("Dushanbe", "Душанбе", "Dushanbe")], 0,
      L("2018 yil mart, O'zbekiston tashabbusi bilan.", "Март 2018 года, по инициативе Узбекистана.", "March 2018, on Uzbekistan's initiative.")),
    Q(L("Mustamlakachilarning mintaqadagi siyosati qanday nomlanadi?", "Как называют политику колонизаторов в регионе?", "What is the colonisers' policy in the region called?"),
      [L("Bo'lib tashla va hukmronlik qil", "Разделяй и властвуй", "Divide and rule"), L("Ochiq eshiklar", "Открытые двери", "Open doors"), L("Yaxshi qo'shnichilik", "Добрососедство", "Good neighbourliness"), L("Erkin savdo", "Свободная торговля", "Free trade")], 0,
      L("Rossiya - 5 viloyat, sovet hokimiyati - 5 respublika.", "Россия — 5 областей, советская власть — 5 республик.", "Russia made 5 provinces, Soviet power 5 republics.")),
    Q(L("2017 yil Samarqand konferensiyasida qaysi ustuvor yo'nalishlar nomlandi?", "Какие приоритеты назвала Самаркандская конференция 2017 г.?", "Which priorities did the 2017 Samarkand conference name?"),
      [L("Savdo, transport, xavfsizlik, chegaralarni belgilash, suv va madaniy aloqalar", "Торговля, транспорт, безопасность, делимитация, вода, культура", "Trade, transport, security, border delimitation, water and culture"),
       L("Yagona valyuta va armiya", "Единая валюта и армия", "A single currency and army"),
       L("Faqat sport", "Только спорт", "Sport only"),
       L("Kosmik dastur", "Космическая программа", "A space programme")], 0,
      L("BMT qo'llab-quvvatlagan konferensiya oltita ustuvor yo'nalishni nomladi.", "Конференция при поддержке ООН назвала шесть приоритетов.", "The UN-backed conference named six priorities.")),
  ])

# ------------------------------------------------------------------------------------------------ 10
T(id='glob10', ic='🛡️',
  t=L("Xalqaro tashkilotlar va Markaziy Osiyo xavfsizligi", "Международные организации и безопасность Центральной Азии",
      "International organisations and Central Asian security"),
  why=L("Markaziy Osiyoda bir vaqtning o'zida ko'plab tashkilotlar ishlaydi: MDH, KXShT, SHHT, YeXHT, Islom hamkorlik tashkiloti, Turkiy "
        "davlatlar tashkiloti, Jahon banki, XVJ. Har biri o'z manfaatiga ega. O'zbekiston ulardan qanday foydalanadi, qaysilariga kirmaydi "
        "va Orol fojiasi kabi umumiy muammolarni qanday birgalikda hal qilish kerak - shu mavzuda.",
        "В Центральной Азии одновременно работают многие организации: СНГ, ОДКБ, ШОС, ОБСЕ, Организация исламского сотрудничества, "
        "Организация тюркских государств, Всемирный банк, МВФ. У каждой свои интересы. Как Узбекистан ими пользуется, в какие не входит и "
        "как вместе решать общие беды вроде Аральской катастрофы — об этом тема.",
        "Many organisations work in Central Asia at once: the CIS, the CSTO, the SCO, the OSCE, the Organisation of Islamic Cooperation, the "
        "Organisation of Turkic States, the World Bank, the IMF. Each has its own interests. How Uzbekistan uses them, which it stays out of, "
        "and how shared problems like the Aral disaster must be solved together: that is this topic."),
  th=[
    (L("Ko'p tashkilot - ko'p manfaat", "Много организаций — много интересов", "Many bodies, many interests"),
     L("Ma'ruza: MDH sobiq ittifoq kooperatsiyasini saqlashga intiladi; Yevroosiyo iqtisodiy hamjamiyati - Rossiyaning iqtisodiy qanoti "
       "ostida birlashish chaqirig'i; KXShT mintaqa xavfsizligini \"kafolatlaydi\"; Turkiy davlatlar tashkiloti turkiy tilli davlatlarni "
       "birlashtiradi. Rossiya loyihalari ko'proq Rossiya, Turkiya loyihalari Turkiya manfaatiga qaratilgan - shuning uchun har bir "
       "loyihani milliy manfaat nuqtai nazaridan baholash kerak.",
       "Лекция: СНГ стремится сохранить кооперацию бывшего Союза; Евразийское экономическое сообщество — призыв объединиться под "
       "экономическим крылом России; ОДКБ «гарантирует» безопасность региона; Организация тюркских государств объединяет тюркоязычные "
       "страны. Проекты России больше отвечают интересам России, проекты Турции — Турции, поэтому каждый нужно оценивать с точки зрения "
       "национального интереса.",
       "The lecture: the CIS seeks to keep the former Union's cooperation; the Eurasian Economic Community is a call to unite under Russia's "
       "economic wing; the CSTO \"guarantees\" regional security; the Organisation of Turkic States unites Turkic-speaking countries. "
       "Russia's projects serve mostly Russia's interests and Turkey's serve Turkey's, so each must be weighed against the national "
       "interest.")),
    (L("MDH", "СНГ", "The CIS"),
     L("MDH 1991 yil 8 dekabrdagi bitim va 21 dekabrdagi Protokol asosida tuzilgan. A'zolar (ma'ruza ro'yxati): Ozarbayjon, Armaniston, "
       "Belarus, Qozog'iston, Qirg'iziston, Moldova, Rossiya, Tojikiston, Turkmaniston, O'zbekiston, Ukraina. Ijroiya qo'mitasi Minskda, "
       "filiali Moskvada. O'zbekiston integratsiyani siyosiylashtirmasdan chuqurlashtirish va savdo rejimini yomonlashtirmaydigan to'liq "
       "erkin savdo zonasi tarafdori.",
       "СНГ создано на основе соглашения от 8 декабря 1991 года и Протокола от 21 декабря. Члены (список лекции): Азербайджан, Армения, "
       "Беларусь, Казахстан, Кыргызстан, Молдова, Россия, Таджикистан, Туркменистан, Узбекистан, Украина. Исполком в Минске, филиал в "
       "Москве. Узбекистан — за углубление интеграции без политизации и за полноценную зону свободной торговли, не ухудшающую торговый "
       "режим.",
       "The CIS was founded on the agreement of 8 December 1991 and the Protocol of 21 December. Members (the lecture's list): Azerbaijan, "
       "Armenia, Belarus, Kazakhstan, Kyrgyzstan, Moldova, Russia, Tajikistan, Turkmenistan, Uzbekistan and Ukraine. Its executive committee "
       "sits in Minsk with a branch in Moscow. Uzbekistan favours deeper integration without politics and a full free-trade zone that does "
       "not worsen trade terms.")),
    (L("Xavfsizlik tuzilmalari", "Структуры безопасности", "Security structures"),
     L("Ma'ruzaga ko'ra istiqbolda YeXHT, KXShT, Osiyoda o'zaro hamkorlik va ishonch choralari kengashi (OO'HIChK) va Shanxay hamkorlik "
       "tashkiloti (SHHT) kengroq faoliyat yuritishi kutilmoqda. NATO alohida: Markaziy Osiyoning hech bir davlati uning a'zosi emas va hech "
       "bir hujjat NATOga mintaqa davlatlarini himoya qilish majburiyatini yuklamaydi. O'zbekiston harbiy bloklarga qo'shilmaydi (1-mavzu).",
       "По лекции, в перспективе ожидается более широкая работа ОБСЕ, ОДКБ, Совещания по взаимодействию и мерам доверия в Азии (СВМДА) и "
       "Шанхайской организации сотрудничества (ШОС). НАТО — особый случай: ни одно государство Центральной Азии не входит в него, и ни "
       "один документ не обязывает НАТО защищать страны региона. Узбекистан не вступает в военные блоки (тема 1).",
       "According to the lecture the OSCE, the CSTO, the Conference on Interaction and Confidence-Building Measures in Asia (CICA) and the "
       "Shanghai Cooperation Organisation (SCO) are expected to do more. NATO is a special case: no Central Asian state is a member and no "
       "document obliges NATO to defend the region's states. Uzbekistan joins no military blocs (topic 1).")),
    (L("Islom hamkorlik tashkiloti", "Организация исламского сотрудничества", "The Organisation of Islamic Cooperation"),
     L("1970 yillarda tuzilgan (avvalgi nomi Islom konferensiyasi tashkiloti), 57 a'zo davlat - ma'ruzaga ko'ra BMTdan keyin ikkinchi "
       "yirik xalqaro tashkilot. Maqsadi: musulmon xalqlari manfaatlarini himoya qilish. Aholisining ko'pchiligi musulmon bo'lgan Markaziy "
       "Osiyo uchun uning madaniy, ma'naviy va moliyaviy imkoniyatlari muhim; u bir davlatning ustunligiga yo'l qo'ymaydi.",
       "Создана в 1970-х (прежнее название — Организация Исламская конференция), 57 государств-членов — по лекции, вторая по величине "
       "международная организация после ООН. Цель — защищать интересы мусульманских народов. Для Центральной Азии с её мусульманским "
       "большинством важны её культурные, духовные и финансовые возможности; она не допускает господства одной страны.",
       "Founded in the 1970s (formerly the Organisation of the Islamic Conference), with 57 member states: according to the lecture the "
       "second largest international organisation after the UN. Its aim is to protect the interests of Muslim peoples. For Central Asia, "
       "where most people are Muslim, its cultural, spiritual and financial means matter; it allows no single state to dominate.")),
    (L("Jahon banki va XVJ", "Всемирный банк и МВФ", "The World Bank and the IMF"),
     L("1992 yil 2 iyulda O'zbekistonning XVJ, Xalqaro tiklanish va taraqqiyot banki va boshqa tuzilmalarga a'zoligi haqida qaror qabul "
       "qilindi. O'zbekiston 1992 yil 21 sentabrda XVJ a'zosi bo'ldi; sentabrdan Jahon bankining to'laqonli a'zosi, Toshkentda vakolatxona "
       "ochildi. 2011 yil 6 dekabrda Jahon banki 2012-2015 yillar Hamkorlik strategiyasini ma'qulladi (dastlab 1350 mln dollar).",
       "2 июля 1992 года принято решение о членстве Узбекистана в МВФ, Международном банке реконструкции и развития и других структурах. "
       "21 сентября 1992 года Узбекистан стал членом МВФ; с сентября — полноправный член Всемирного банка, в Ташкенте открыто "
       "представительство. 6 декабря 2011 года Всемирный банк одобрил Стратегию партнёрства на 2012–2015 годы (изначально 1350 млн "
       "долларов).",
       "On 2 July 1992 a decision was taken on Uzbekistan joining the IMF, the International Bank for Reconstruction and Development and "
       "other bodies. Uzbekistan joined the IMF on 21 September 1992 and became a full World Bank member from September, with an office in "
       "Tashkent. On 6 December 2011 the World Bank approved a 2012-2015 Partnership Strategy (initially 1,350 million dollars).")),
    (L("Orol - umumiy fojia", "Арал — общая беда", "The Aral, a shared tragedy"),
     L("1960 yilgacha Orol dunyodagi eng yirik yopiq suv havzalaridan biri edi: maydoni 68,9 ming km2, hajmi 1083 km3, uzunligi 426 km, "
       "kengligi 284 km, chuqurligi 68 m; yiliga Amudaryo va Sirdaryodan 56 km3 suv olardi; 30-35 ming tonna baliq ovlanar, qirg'oq "
       "aholisining 80 foizdan ortig'i baliqchilikda ishlardi. 1960 yillardan daryolar suvi sug'orishga olinib, bir avlod umrida dengiz "
       "deyarli yo'q bo'ldi.",
       "До 1960 года Арал был одним из крупнейших замкнутых водоёмов мира: площадь 68,9 тыс. км², объём 1083 км³, длина 426 км, ширина 284 "
       "км, глубина 68 м; он получал из Амударьи и Сырдарьи 56 км³ воды в год; вылавливали 30–35 тыс. тонн рыбы, более 80% жителей "
       "побережья работали в рыболовстве. С 1960-х годов воду рек забрали на орошение, и за жизнь одного поколения море почти исчезло.",
       "Before 1960 the Aral was one of the world's largest closed lakes: 68,900 km2 in area, 1,083 km3 in volume, 426 km long, 284 km "
       "wide and 68 m deep; it received 56 km3 of water a year from the Amu Darya and Syr Darya; 30-35 thousand tonnes of fish were caught "
       "and over 80% of shore dwellers worked in fishing. From the 1960s the rivers' water went to irrigation, and within one generation "
       "the sea almost vanished.")),
    (L("Orolni qutqarish jamg'armasi", "Международный фонд спасения Арала", "The Aral rescue fund"),
     L("1993 yil yanvarda besh davlat Orolni qutqarish xalqaro jamg'armasini (OQXJ) tuzdi: Orolbo'yi biologik fondini saqlash va ekologik "
       "inqirozning odamlarga ta'sirini kamaytirish uchun. BMTning 1993 yil 28 sentabr (48-) va 1995 yil 24 oktabr (50-) sessiyalarida "
       "dunyoga murojaat qilindi. O'zbekiston 1997-1999 yillarda jamg'armaga raislik qildi; 1997 yil oktabrda Toshkentda donorlar "
       "uchrashuvi bo'ldi. 2021 yil 19 martda OQXJda doimiy vakil to'g'risida qaror qabul qilindi.",
       "В январе 1993 года пять государств создали Международный фонд спасения Арала (МФСА): сохранять биофонд Приаралья и смягчать "
       "влияние экологического кризиса на людей. На 48-й (28 сентября 1993) и 50-й (24 октября 1995) сессиях ООН прозвучали обращения к "
       "миру. Узбекистан председательствовал в фонде в 1997–1999 годах; в октябре 1997 года в Ташкенте прошла встреча доноров. 19 марта "
       "2021 года принято постановление о постоянном представителе в МФСА.",
       "In January 1993 the five states created the International Fund for Saving the Aral Sea (IFAS), to protect the region's living "
       "resources and lessen the crisis's harm to people. Appeals to the world followed at the 48th (28 September 1993) and 50th (24 "
       "October 1995) UN sessions. Uzbekistan chaired the fund in 1997-1999, and a donors' meeting took place in Tashkent in October 1997. "
       "On 19 March 2021 a decision set up a permanent representative to IFAS.")),
  ],
  sc=[SCH(nodes=[
        N('cis', L("MDH (1991)", "СНГ (1991)", "CIS (1991)"), -3.4, 1.6, '#c9a227', '🤝'),
        N('csto', L("KXShT", "ОДКБ", "CSTO"), -3.4, -0.6, '#7a1f1f', '🛡️'),
        N('sco', L("SHHT", "ШОС", "SCO"), -1.2, 2.4, '#e05d7b', '🏯'),
        N('osce', L("YeXHT", "ОБСЕ", "OSCE"), 1.2, 2.4, '#7c5cff', '🕊️'),
        N('oic', L("Islom hamkorlik tashkiloti (57)", "ОИС (57)", "OIC (57)"), 3.4, 1.6, '#13a58a', '☪️'),
        N('ots', L("Turkiy davlatlar tashkiloti", "Организация тюркских государств", "Organisation of Turkic States"), 3.4, -0.6, '#3a86ff', '🐺'),
        N('ca', L("Markaziy Osiyo", "Центральная Азия", "Central Asia"), 0, 0.4, '#f4a261', '🧭'),
        N('ifas', L("Orolni qutqarish jamg'armasi", "МФСА", "IFAS"), 0, -1.9, '#1d6fa5', '💧'),
      ], links=[('ca', 'cis'), ('ca', 'csto'), ('ca', 'sco'), ('ca', 'osce'), ('ca', 'oic'), ('ca', 'ots'), ('ca', 'ifas')], st=[
        ST(L("Mintaqa markazda", "Регион в центре", "The region at the centre"), L("Atrofida ko'plab tashkilotlar.", "Вокруг — много организаций.", "Many organisations around it."), on=['ca']),
        ST(L("Postsovet tuzilmalar", "Постсоветские структуры", "Post-Soviet bodies"), L("MDH - kooperatsiya, KXShT - harbiy-siyosiy.", "СНГ — кооперация, ОДКБ — военно-политическая.",
           "CIS: cooperation; CSTO: military-political."), on=['ca', 'cis', 'csto']),
        ST(L("Xavfsizlik va ishonch", "Безопасность и доверие", "Security and trust"), L("SHHT va YeXHT.", "ШОС и ОБСЕ.", "The SCO and the OSCE."), on=['ca', 'cis', 'csto', 'sco', 'osce']),
        ST(L("Madaniy-ma'naviy", "Культурно-духовные", "Cultural and spiritual"), L("Islom hamkorlik tashkiloti, Turkiy davlatlar tashkiloti.", "ОИС, Организация тюркских государств.",
           "The OIC and the Organisation of Turkic States."), on=['ca', 'cis', 'csto', 'sco', 'osce', 'oic', 'ots']),
        ST(L("Umumiy muammo: Orol", "Общая беда: Арал", "A shared problem: the Aral"), L("1993: besh davlat birgalikda jamg'arma tuzdi.", "1993: пять государств вместе создали фонд.",
           "1993: the five states set up a fund together."), on=['ca', 'cis', 'csto', 'sco', 'osce', 'oic', 'ots', 'ifas']),
      ]),
      MAP('ca', [
        ST(L("Orol havzasi", "Бассейн Арала", "The Aral basin"), L("Amudaryo va Sirdaryo Orolga yiliga 56 km3 suv olib kelardi.", "Амударья и Сырдарья приносили Аралу 56 км³ воды в год.",
           "The Amu Darya and Syr Darya brought the Aral 56 km3 of water a year."), hi={'UZB': '#13a58a', 'KAZ': '#c9a227'},
           pins=[_p(59.6, 45.0, "Orol dengizi", "Аральское море", "Aral Sea"), _p(59.6, 42.46, "Nukus", "Нукус", "Nukus"), _p(59.6, 43.8, "Mo'ynoq", "Муйнак", "Muynak")], focus=(61, 44, 1.6)),
        ST(L("1960 yilgacha", "До 1960 года", "Before 1960"), L("68,9 ming km2, 426 x 284 km, chuqurligi 68 m.", "68,9 тыс. км², 426 × 284 км, глубина 68 м.",
           "68,900 km2, 426 x 284 km, 68 m deep."), hi={'UZB': '#13a58a', 'KAZ': '#c9a227'}, focus=(60, 45, 2.2)),
        ST(L("Sug'orishga olingan suv", "Вода ушла на орошение", "Water taken for irrigation"), L("Daryolar dengizga yetmay qoldi; Mo'ynoq sohildan uzoqlashdi.",
           "Реки перестали доходить до моря; Муйнак оказался далеко от берега.", "The rivers stopped reaching the sea; Muynak was left far from the shore."),
           hi={'UZB': '#13a58a', 'KAZ': '#c9a227', 'TKM': '#1d6fa5'}, focus=(61, 42.5, 1.4)),
        ST(L("Besh davlat birga", "Пять государств вместе", "Five states together"), L("Orolni qutqarish xalqaro jamg'armasi, 1993.", "Международный фонд спасения Арала, 1993.",
           "The International Fund for Saving the Aral Sea, 1993."), hi=_CA5, seq=True, focus=(65, 42, 0.8)),
      ]),
  ],
  quiz=[
    Q(L("Islom hamkorlik tashkilotining maqsadi nima?", "Какова цель Организации исламского сотрудничества?", "What is the aim of the Organisation of Islamic Cooperation?"),
      [L("Musulmon xalqlarining manfaatlarini himoya qilish", "Защищать интересы мусульманских народов", "To protect the interests of Muslim peoples"),
       L("Harbiy ittifoq tuzish", "Создать военный союз", "To form a military alliance"),
       L("Neft narxini belgilash", "Устанавливать цены на нефть", "To set oil prices"),
       L("Olimpiada o'tkazish", "Проводить олимпиады", "To hold Olympic games")], 0,
      L("Ma'ruza: ITT musulmon xalqlari manfaatlarini himoya qiladi va bir davlatning hukmronligiga yo'l qo'ymaydi.", "Лекция: ОИС защищает интересы мусульман.", "The lecture: the OIC protects Muslim peoples' interests and lets no state dominate.")),
    Q(L("Orolni qutqarish xalqaro jamg'armasini (IFAS) kimlar tuzdi?", "Кто создал Международный фонд спасения Арала?", "Who created the International Fund for Saving the Aral Sea?"),
      [L("Markaziy Osiyoning besh davlati", "Пять государств Центральной Азии", "The five Central Asian states"),
       L("BMT Xavfsizlik Kengashi", "Совбез ООН", "The UN Security Council"),
       L("Yevropa Ittifoqi", "Евросоюз", "The European Union"),
       L("Jahon banki", "Всемирный банк", "The World Bank")], 0,
      L("Jamg'armani besh davlat mintaqa resurslarini himoya qilish uchun tuzdi.", "Фонд создали пять государств региона.", "The five states created it to protect the region's resources.")),
    Q(L("Orol dengizi nima uchun deyarli qurib qoldi?", "Почему Аральское море почти исчезло?", "Why did the Aral Sea almost vanish?"),
      [L("1960-yillardan Amudaryo va Sirdaryo suvi sug'orishga olindi", "С 1960-х воду Амударьи и Сырдарьи забрали на орошение", "From the 1960s the Amu Darya and Syr Darya water went to irrigation"),
       L("Zilzila tufayli", "Из-за землетрясения", "An earthquake"),
       L("Okeanga quyilib ketdi", "Вытекло в океан", "It drained into the ocean"),
       L("Muz bilan qoplandi", "Покрылось льдом", "It froze over")], 0,
      L("Ma'ruza: daryolar suvi sug'orishga olinib, bir avlod ichida dengiz deyarli yo'qoldi.", "Лекция: вода ушла на орошение, море почти исчезло за поколение.", "The lecture: river water went to irrigation and the sea almost vanished in one generation.")),
    Q(L("Jahon banki va XVJ O'zbekistonga nima uchun kerak?", "Зачем Узбекистану Всемирный банк и МВФ?", "Why do the World Bank and the IMF matter to Uzbekistan?"),
      [L("Moliyaviy hamkorlik va sheriklik strategiyalari orqali sarmoya uchun", "Для финансового сотрудничества и инвестиций по стратегиям партнёрства", "For financial cooperation and investment through partnership strategies"),
       L("Harbiy himoya uchun", "Для военной защиты", "For military protection"),
       L("Saylov o'tkazish uchun", "Для проведения выборов", "To hold elections"),
       L("Madaniy meros uchun", "Для культурного наследия", "For cultural heritage")], 0,
      L("Jahon banki 2012-2015 yillar uchun Sheriklik strategiyasini tasdiqladi; Toshkentda vakolatxona bor.", "Всемирный банк утвердил стратегию партнёрства; офис в Ташкенте.", "The World Bank approved a Partnership Strategy and has an office in Tashkent.")),
  ])

# ------------------------------------------------------------------------------------------------ 11
T(id='glob11', ic='🕌',
  t=L("Xalqaro aloqalarda moddiy-ma'naviy meros", "Материально-духовное наследие в международных связях", "Material and spiritual heritage in international relations"),
  why=L("Xiva, Buxoro, Shahrisabz va Samarqand - dunyo merosi. O'zbekistonda 8 mingdan ortiq ko'chmas meros obyekti bor. Meros - bu "
        "faqat o'tmish emas: u xalqning o'zligi, xalqaro obro'si va turizm orqali iqtisodiyotning bir qismi. Mavzu merosni YuNESKO bilan "
        "birga qanday asrashni ko'rsatadi.",
        "Хива, Бухара, Шахрисабз и Самарканд — всемирное наследие. В Узбекистане более 8 тысяч объектов недвижимого наследия. Наследие — не "
        "только прошлое: это идентичность народа, международный авторитет и через туризм часть экономики. Тема показывает, как беречь его "
        "вместе с ЮНЕСКО.",
        "Khiva, Bukhara, Shahrisabz and Samarkand are world heritage. Uzbekistan has over 8,000 immovable heritage sites. Heritage is not "
        "only the past: it is a people's identity, its international standing and, through tourism, part of the economy. The topic shows "
        "how it is protected together with UNESCO."),
  th=[
    (L("Madaniy meros nima?", "Что такое культурное наследие", "What cultural heritage is"),
     L("Ma'ruza: madaniy meros - o'tmishdan qolgan qadriyatlar, g'oyalar, tajriba, bilimlar va ijodiy faoliyat usullari hamda ularning "
       "natijalari. Uning mexanizmi: uzviylik (yangi avlod ajdodlar boyligiga merosxo'r), o'tishda o'zgarish va tanlab o'zlashtirish. "
       "Merosdan butunlay mahrum jamiyat bo'lmaydi; 1920 yillardagi \"proletar madaniyati\" urinishi - uni sun'iy uzishning misoli.",
       "Лекция: культурное наследие — ценности, идеи, опыт, знания и способы творческой деятельности, оставшиеся от прошлого, и их "
       "результаты. Его механизм: преемственность (новое поколение наследует богатство предков), изменение при передаче и выборочное "
       "усвоение. Общества совсем без наследия не бывает; попытка «пролетарской культуры» 1920-х — пример искусственного разрыва.",
       "The lecture: cultural heritage is the values, ideas, experience, knowledge and ways of creative work left from the past, and their "
       "results. Its mechanism: continuity (each generation inherits its ancestors' wealth), change in passing and selective adoption. No "
       "society lives wholly without heritage; the 1920s attempt at a \"proletarian culture\" is an example of an artificial break.")),
    (L("O'zbek xalqining merosi", "Наследие узбекского народа", "The Uzbek people's heritage"),
     L("Unda zardushtiylik, buddizm, islom va boshqa dinlarning ma'naviy qadriyatlari; al-Buxoriy, at-Termiziy, Naqshbandiy, Yassaviy, "
       "Forobiy, Beruniy, Ibn Sino, Ulug'bek, Navoiy kabi mutafakkirlarning bilimi; Amir Temur va Boburning davlatchilik tajribasi; "
       "me'morchilik, tasviriy san'at, musiqa, urf-odatlar va milliy sport mujassam. Sovet davrida xalq o'z haqiqiy tarixiy merosidan "
       "mahrum etilgan edi.",
       "В нём — духовные ценности зороастризма, буддизма, ислама и других религий; знания мыслителей: аль-Бухари, ат-Термизи, Накшбанди, "
       "Яссави, Фараби, Беруни, Ибн Сины, Улугбека, Навои; опыт государственности Амира Темура и Бабура; архитектура, изобразительное "
       "искусство, музыка, обычаи и национальный спорт. В советское время народ был лишён своего подлинного исторического наследия.",
       "It holds the spiritual values of Zoroastrianism, Buddhism, Islam and other faiths; the learning of thinkers such as al-Bukhari, "
       "at-Tirmidhi, Naqshband, Yasawi, al-Farabi, al-Biruni, Ibn Sina, Ulugh Beg and Navoi; the statecraft of Amir Temur and Babur; and "
       "architecture, fine art, music, customs and national sports. In Soviet times the people were cut off from their true historical "
       "heritage.")),
    (L("Mustaqillik: xotiraning qaytishi", "Независимость: возвращение памяти", "Independence: memory returns"),
     L("Birinchi qadam - Davlat tili haqidagi qonun. Buxoro va Xivaning 2500 yilligi, Toshkentning 2000 yilligi, Termizning 2500, "
       "Shahrisabz va Qarshining 2700 yilligi nishonlandi; Ulug'bekning 600, Amir Temurning 660, Imom Buxoriyning 1225, Jaloliddin "
       "Manguberdining 800 yilligi va \"Alpomish\"ning 1000 yilligi o'tkazildi. Temuriylar tarixi muzeyi ochildi, qatag'on qurbonlarining "
       "xotirasi tiklandi.",
       "Первый шаг — закон о государственном языке. Отмечены 2500-летие Бухары и Хивы, 2000-летие Ташкента, 2500-летие Термеза, 2700-летие "
       "Шахрисабза и Карши; 600-летие Улугбека, 660-летие Амира Темура, 1225-летие Имама Бухари, 800-летие Джалалиддина Мангуберды и "
       "1000-летие «Алпамыша». Открыт Музей истории Темуридов, восстановлена память жертв репрессий.",
       "The first step was the law on the state language. The 2,500th anniversaries of Bukhara and Khiva, the 2,000th of Tashkent, the "
       "2,500th of Termez and the 2,700th of Shahrisabz and Karshi were marked, as were Ulugh Beg's 600th, Amir Temur's 660th, Imam "
       "al-Bukhari's 1,225th and Jalaliddin Manguberdi's 800th anniversaries and the 1,000th of the epic \"Alpomish\". The Museum of Timurid "
       "History opened, and the memory of the victims of repression was restored.")),
    (L("YuNESKO ro'yxati", "Список ЮНЕСКО", "The UNESCO list"),
     L("Ma'ruza: Xivadagi Ichan qal'a (1990), Buxoroning tarixiy markazi (1993), Shahrisabzdagi Temur va temuriylar davri yodgorliklari "
       "(2001) va Samarqand markazidagi yodgorliklar (2002) Jahon merosi ro'yxatiga kiritilgan (YuNESKO ro'yxatida: Shahrisabz 2000, Samarqand 2001 - o'qituvchi tekshirsin). O'zbekiston YuNESKOga 1993 yilda a'zo bo'ldi "
       "va sohadagi asosiy xalqaro hujjatlarga qo'shildi. Shu yil Jahon turizm tashkilotiga ham a'zo bo'ldi; 1994 yilda BMT va YuNESKO "
       "ko'magida \"Ipak yo'li\" xalqaro seminari o'tkazildi.",
       "Лекция: Ичан-кала в Хиве (1990), исторический центр Бухары (1993), памятники эпохи Темура и Темуридов в Шахрисабзе (2001) и "
       "памятники центра Самарканда (2002) внесены в Список всемирного наследия (по списку ЮНЕСКО: Шахрисабз — 2000, Самарканд — 2001; учителю проверить). Узбекистан вступил в ЮНЕСКО в 1993 году и присоединился "
       "к основным международным документам отрасли. В том же году он вступил во Всемирную туристскую организацию; в 1994 году при "
       "поддержке ООН и ЮНЕСКО прошёл международный семинар «Шёлковый путь».",
       "The lecture: Itchan Kala in Khiva (1990), the historic centre of Bukhara (1993), the monuments of the Temur and Timurid era in "
       "Shahrisabz (2001) and the monuments of central Samarkand (2002) are on the World Heritage List (UNESCO's list gives Shahrisabz 2000 and Samarkand 2001; for the teacher to check). Uzbekistan joined UNESCO in 1993 "
       "and signed the field's main international instruments. That year it also joined the World Tourism Organisation; in 1994 a \"Silk "
       "Road\" seminar was held with UN and UNESCO support.")),
    (L("Milliy ro'yxat raqamlarda", "Национальный список в цифрах", "The national register in numbers"),
     L("2019 yil 4 oktabrdagi 846-son qaror bilan ko'chmas meros obyektlarining milliy ro'yxati tasdiqlandi: jami 8208 ta - 4748 "
       "arxeologiya, 2250 arxitektura, 678 monumental san'at yodgorligi va 532 diqqatga sazovor joy. Milliy ro'yxatdagi obyektlarga garov "
       "va ipoteka qo'llanmaydi (xususiy mulk bundan mustasno). Qashqadaryoning o'zida 1321 obyekt bor.",
       "Постановлением № 846 от 4 октября 2019 года утверждён национальный список объектов недвижимого наследия: всего 8208 — 4748 "
       "археологических, 2250 архитектурных, 678 памятников монументального искусства и 532 достопримечательных места. К объектам списка не "
       "применяются залог и ипотека (кроме частной собственности). Только в Кашкадарье — 1321 объект.",
       "Decision No. 846 of 4 October 2019 approved the national register of immovable heritage: 8,208 sites in all, of which 4,748 are "
       "archaeological, 2,250 architectural, 678 monumental art and 532 places of interest. Listed sites cannot be pledged or mortgaged "
       "(private property aside). Kashkadarya alone has 1,321 sites.")),
    (L("Himoya qoidalari", "Правила охраны", "Rules of protection"),
     L("Prezidentning 2018 yil 19 dekabrdagi PQ-4068 qarori yangi bosqich boshladi: YuNESKO ro'yxatidagi hududlar alohida muhofaza "
       "qilinadigan tarixiy-madaniy hududlar bo'ldi; ulardagi har qanday qurilish loyihasi Madaniy meros departamenti va YuNESKO Jahon "
       "merosi markazi bilan kelishiladi (2020 yilda 11 loyiha yuborilgan). 2021 yil 3 martdagi 119-son qaror muhofazani kuchaytirdi.",
       "Постановление Президента ПП-4068 от 19 декабря 2018 года открыло новый этап: территории из списка ЮНЕСКО стали особо охраняемыми "
       "историко-культурными; любой строительный проект в них согласуется с Департаментом культурного наследия и Центром всемирного "
       "наследия ЮНЕСКО (в 2020 году направлено 11 проектов). Постановление № 119 от 3 марта 2021 года усилило охрану.",
       "Presidential decree PQ-4068 of 19 December 2018 opened a new stage: UNESCO-listed areas became specially protected historical and "
       "cultural zones, and any building project in them is agreed with the Cultural Heritage Department and the UNESCO World Heritage "
       "Centre (11 projects were sent in 2020). Decision No. 119 of 3 March 2021 strengthened protection.")),
    (L("ICCROM va turizm", "ИККРОМ и туризм", "ICCROM and tourism"),
     L("O'zbekiston Madaniy qadriyatlarni saqlash va tiklash xalqaro tadqiqot markazi (ICCROM)ga a'zo bo'ldi. Markaz 1959 yilda tuzilgan, "
       "qarorgohi Rimda; u restavratsiya, mutaxassislar tayyorlash va xalqaro hamkorlik bilan shug'ullanadi. Meros turizm bilan bog'liq: "
       "2019 yil 1 fevraldan 76 mamlakat fuqarolari 30 kunga vizasiz kira oladi.",
       "Узбекистан вступил в Международный исследовательский центр по сохранению и реставрации культурных ценностей (ИККРОМ). Центр "
       "создан в 1959 году, штаб-квартира — в Риме; он занимается реставрацией, подготовкой специалистов и международным сотрудничеством. "
       "Наследие связано с туризмом: с 1 февраля 2019 года граждане 76 стран могут въезжать без визы на 30 дней.",
       "Uzbekistan joined the International Centre for the Study of the Preservation and Restoration of Cultural Property (ICCROM). "
       "Founded in 1959 and based in Rome, it works on restoration, training specialists and international cooperation. Heritage is tied "
       "to tourism: from 1 February 2019 citizens of 76 countries may enter visa-free for 30 days.")),
  ],
  sc=[MAP('uz', [
        ST(L("Jahon merosi", "Всемирное наследие", "World heritage"), L("YuNESKO Jahon merosi ro'yxatida O'zbekistonning to'rtta tarixiy shahar markazi bor: Xiva, Buxoro, Shahrisabz va Samarqand. O'zbekiston YuNESKOga 1993 yilda a'zo bo'ldi; ro'yxatga kirish yodgorlikni butun insoniyat merosi deb tan olish va uni asrash majburiyatini anglatadi.",
           "В Списке всемирного наследия ЮНЕСКО четыре исторических центра Узбекистана: Хива, Бухара, Шахрисабз и Самарканд. Узбекистан вступил в ЮНЕСКО в 1993 году; включение в список означает признание памятника наследием всего человечества и обязательство его сохранять.",
           "UNESCO's World Heritage List holds four historic city centres of Uzbekistan: Khiva, Bukhara, Shahrisabz and Samarkand. Uzbekistan joined UNESCO in 1993; a place on the list recognises a site as the heritage of all humanity and binds the country to preserve it."), focus=(63.5, 40.5, 1.2)),
        ST(L("1990: Xiva, Ichan qal'a", "1990: Хива, Ичан-кала", "1990: Khiva, Itchan Kala"), L("Xivaning ichki shahri - Ichan qal'a - 1990 yilda O'zbekistondan birinchi bo'lib ro'yxatga kirdi. Uni balandligi 10 metrga yaqin xom g'isht devor o'rab turadi; ichida Juma masjidi, madrasalar, maqbaralar va XIX asr boshida Olloqulixon qurdirgan saroylar saqlangan.",
           "Внутренний город Хивы — Ичан-кала — в 1990 году первым из Узбекистана вошёл в список. Его окружает стена из сырцового кирпича высотой около 10 метров; внутри сохранились Джума-мечеть, медресе, мавзолеи и дворцы, построенные в начале XIX века Аллакули-ханом.",
           "Khiva's inner town, Itchan Kala, was the first site of Uzbekistan to be listed, in 1990. A mud-brick wall about 10 metres high surrounds it; inside stand the Juma Mosque, madrasas, mausoleums and the palaces built by Allakuli Khan early in the 19th century."),
           pins=[_p(60.36, 41.38, "Ichan qal'a 1990", "Ичан-кала 1990", "Itchan Kala 1990")], focus=(60.4, 41.4, 2.6)),
        ST(L("1993: Buxoro", "1993: Бухара", "1993: Bukhara"), L("Buxoroning tarixiy markazi 1993 yilda ro'yxatga kirdi: shahar 2000 yildan ortiq yoshda. Unda X asrdagi Ismoil Somoniy maqbarasi, 1127 yilda qurilgan Minorai Kalon va Poi Kalon majmuasi, Ark qal'asi turibdi - O'rta Osiyo shahar qurilishining eng yaxlit namunalaridan biri.",
           "Исторический центр Бухары внесён в список в 1993 году: городу более 2000 лет. Здесь стоят мавзолей Исмаила Самани X века, минарет Калян 1127 года и ансамбль Пои-Калян, крепость Арк — один из самых цельных образцов среднеазиатского города.",
           "The historic centre of Bukhara was listed in 1993: the city is more than 2,000 years old. It holds the 10th-century Samanid Mausoleum, the Kalon Minaret of 1127 with the Poi Kalon ensemble and the Ark fortress, one of the most complete examples of a Central Asian city."),
           pins=[_p(60.36, 41.38, "Xiva 1990", "Хива 1990", "Khiva 1990"), _p(64.42, 39.77, "Buxoro 1993", "Бухара 1993", "Bukhara 1993")], focus=(62.4, 40.6, 1.6)),
        ST(L("2000: Shahrisabz", "2000: Шахрисабз", "2000: Shahrisabz"), L("Shahrisabzning tarixiy markazi 2000 yilda ro'yxatga kirdi. Amir Temur 1336 yilda shu yerda tug'ilgan; u 1380 yilda Oqsaroy saroyini qurdira boshlagan, uning ulkan peshtoqi qoldiqlari hozir ham turibdi. Dorus-Saodat va Dorut-Tilovat majmualari ham temuriylar davriga oid. (Ma'ruzada 2001 yil deb berilgan.)",
           "Исторический центр Шахрисабза внесён в список в 2000 году. Здесь в 1336 году родился Амир Темур; в 1380 году он начал строить дворец Ак-Сарай, остатки его огромного портала стоят и сегодня. Комплексы Дорус-Саодат и Дорут-Тиловат также эпохи Тимуридов. (В лекции указан 2001 год.)",
           "The historic centre of Shahrisabz was listed in 2000. Amir Temur was born here in 1336; in 1380 he began the Ak-Saray palace, and the remains of its huge portal still stand. The Dorus-Saodat and Dorut-Tilovat ensembles also date from the Timurids. (The lecture gives 2001.)"),
           pins=[_p(60.36, 41.38, "Xiva 1990", "Хива 1990", "Khiva 1990"), _p(64.42, 39.77, "Buxoro 1993", "Бухара 1993", "Bukhara 1993"), _p(66.83, 39.05, "Shahrisabz 2000", "Шахрисабз 2000", "Shahrisabz 2000")], focus=(63.5, 40.2, 1.3)),
        ST(L("2001: Samarqand", "2001: Самарканд", "2001: Samarkand"), L("\"Samarqand - madaniyatlar chorrahasi\" 2001 yilda ro'yxatga kirdi: qadimiy Afrosiyob, Registon maydoni, Bibixonim masjidi, Shohi Zinda, Go'ri Amir va Ulug'bek rasadxonasi. Shahar 2750 yildan ortiq tarixga ega. (Ma'ruzada 2002 yil deb berilgan.)",
           "«Самарканд — перекрёсток культур» внесён в список в 2001 году: древний Афрасиаб, площадь Регистан, мечеть Биби-Ханым, Шахи-Зинда, Гур-Эмир и обсерватория Улугбека. Городу более 2750 лет. (В лекции указан 2002 год.)",
           "\"Samarkand - Crossroad of Cultures\" was listed in 2001: ancient Afrasiab, Registan Square, the Bibi-Khanym Mosque, Shah-i-Zinda, Gur-e-Amir and Ulugh Beg's observatory. The city is more than 2,750 years old. (The lecture gives 2002.)"),
           pins=[_p(60.36, 41.38, "Xiva 1990", "Хива 1990", "Khiva 1990"), _p(64.42, 39.77, "Buxoro 1993", "Бухара 1993", "Bukhara 1993"), _p(66.83, 39.05, "Shahrisabz 2000", "Шахрисабз 2000", "Shahrisabz 2000"), _p(66.96, 39.65, "Samarqand 2001", "Самарканд 2001", "Samarkand 2001")], focus=(63.5, 40.2, 1.3)),
      ]),
      BARS(L("obyekt", "объектов", "sites"), [
        (L("Arxeologiya", "Археология", "Archaeology"), 4748), (L("Arxitektura", "Архитектура", "Architecture"), 2250),
        (L("Monumental san'at", "Монументальное искусство", "Monumental art"), 678), (L("Diqqatga sazovor joylar", "Достопримечательные места", "Places of interest"), 532)],
        [ST(L("Milliy ro'yxat, 2019", "Национальный список, 2019", "National register, 2019"), L("Jami 8208 ko'chmas obyekt.", "Всего 8208 недвижимых объектов.",
            "8,208 immovable sites in all."), on=[0, 1, 2, 3])]),
  ],
  quiz=[
    Q(L("YuNESKO ro'yxatiga birinchi bo'lib kiritilgan O'zbekiston yodgorligi?", "Какой памятник Узбекистана первым внесён в список ЮНЕСКО?",
        "Which Uzbek site was the first on the UNESCO list?"),
      [L("Xivadagi Ichan qal'a", "Ичан-кала в Хиве", "Itchan Kala in Khiva"), L("Samarqand markazi", "Центр Самарканда", "Central Samarkand"),
       L("Shahrisabz", "Шахрисабз", "Shahrisabz"), L("Toshkent", "Ташкент", "Tashkent")], 0,
      L("1990 yilda; Buxoro 1993, Shahrisabz 2000, Samarqand 2001.", "В 1990 году; Бухара — 1993, Шахрисабз — 2000, Самарканд — 2001.",
        "In 1990; Bukhara 1993, Shahrisabz 2000, Samarkand 2001.")),
    Q(L("Milliy reestrga kiritilgan obyektlarga nisbatan qanday qoida bor?", "Какое правило действует для объектов национального реестра?", "What rule applies to sites in the national register?"),
      [L("Ularni garovga yoki ipotekaga qo'yib bo'lmaydi", "Их нельзя закладывать или отдавать в ипотеку", "They cannot be pledged or mortgaged"),
       L("Ularni buzish mumkin", "Их можно сносить", "They may be demolished"),
       L("Ular faqat chet elliklarga sotiladi", "Их продают только иностранцам", "They are sold only to foreigners"),
       L("Ularga kirish taqiqlangan", "Вход в них запрещён", "No one may enter them")], 0,
      L("Reestrdagi obyektlar (xususiy mulkdan tashqari) garovga qo'yilmaydi.", "Объекты реестра (кроме частных) не закладываются.", "Listed sites (private property aside) cannot be pledged.")),
    Q(L("ICCROM qarorgohi qayerda?", "Где штаб-квартира ИККРОМ?", "Where is ICCROM based?"),
      [L("Rim", "Рим", "Rome"), L("Parij", "Париж", "Paris"), L("Nyu-York", "Нью-Йорк", "New York"), L("Toshkent", "Ташкент", "Tashkent")], 0,
      L("1959 yilda tuzilgan; restavratsiya va mutaxassislar tayyorlash.", "Создан в 1959 году; реставрация и подготовка специалистов.", "Founded in 1959; restoration and training.")),
    Q(L("PQ-4068 (2018) qaroriga ko'ra YuNESKO hududlaridagi qurilish loyihasi kim bilan kelishiladi?", "С кем по ПП-4068 (2018) согласуется строительство в зонах ЮНЕСКО?",
        "Under PQ-4068 (2018), whom must building projects in UNESCO zones be agreed with?"),
      [L("Madaniy meros departamenti va YuNESKO Jahon merosi markazi", "Департамент культурного наследия и Центр всемирного наследия ЮНЕСКО", "The Heritage Department and the UNESCO World Heritage Centre"),
       L("Faqat hokimlik", "Только хокимият", "Only the city hall"), L("Hech kim", "Ни с кем", "No one"), L("Faqat quruvchi", "Только строитель", "Only the builder")], 0,
      L("Bu hududlar alohida muhofaza qilinadi.", "Эти территории особо охраняются.", "These areas are specially protected.")),
  ])

# ------------------------------------------------------------------------------------------------ 13
_TDT = {'TUR': '#e05d7b', 'AZE': '#3a86ff', 'KAZ': '#c9a227', 'KGZ': '#f4a261', 'UZB': '#13a58a'}
T(id='glob13', ic='🐺',
  t=L("Yangi O'zbekiston va turkiy dunyo: Turkiy davlatlar tashkiloti", "Новый Узбекистан и тюркский мир: Организация тюркских государств",
      "New Uzbekistan and the Turkic world: the Organisation of Turkic States"),
  why=L("Turkiy davlatlar tashkiloti - tarixda ilk bor tuzilgan turkiy tilli davlatlarning ixtiyoriy birlashmasi: qariyb 150 mln aholi va "
        "4,3 mln km2 hudud. O'zbekiston unga 2019 yilda kirdi va qisqa vaqtda eng faol a'zolardan biriga aylandi: Xiva turkiy dunyoning "
        "madaniy poytaxti bo'ldi, Turkiy dunyo xartiyasi O'zbekiston tashabbusi bilan qabul qilindi.",
        "Организация тюркских государств — первое в истории добровольное объединение тюркоязычных государств: около 150 млн жителей и 4,3 "
        "млн км². Узбекистан вступил в 2019 году и быстро стал одним из самых активных членов: Хива стала культурной столицей тюркского "
        "мира, а Хартия тюркского мира принята по инициативе Узбекистана.",
        "The Organisation of Turkic States is the first voluntary union of Turkic-speaking states in history: about 150 million people and "
        "4.3 million km2. Uzbekistan joined in 2019 and soon became one of its most active members: Khiva became the cultural capital of "
        "the Turkic world, and the Charter of the Turkic World was adopted on Uzbekistan's initiative."),
  th=[
    (L("Naxchivan bitimi, 2009", "Нахчыванское соглашение, 2009", "The Nakhchivan Agreement, 2009"),
     L("Turkiy tilli davlatlar hamkorlik kengashi (Turkiy kengash) 2009 yil 3 oktabrda Ozarbayjonning Naxchivan shahrida tuzildi. Maqsadi: "
       "o'zaro ishonch va do'stlik, tashqi siyosatda umumiy pozitsiya, terrorizm, separatizm, ekstremizm va transchegaraviy jinoyatga qarshi "
       "kurashni muvofiqlashtirish, savdo, investitsiya, transport, energetika, turizm va madaniy hamkorlik. Bitim BMT Ustaviga sodiqlikni "
       "mustahkamlaydi.",
       "Совет сотрудничества тюркоязычных государств (Тюркский совет) создан 3 октября 2009 года в Нахчыване (Азербайджан). Цели: взаимное "
       "доверие и дружба, общая внешнеполитическая позиция, координация борьбы с терроризмом, сепаратизмом, экстремизмом и "
       "трансграничной преступностью, торговля, инвестиции, транспорт, энергетика, туризм и культура. Соглашение закрепляет верность "
       "Уставу ООН.",
       "The Cooperation Council of Turkic-Speaking States (the Turkic Council) was founded on 3 October 2009 in Nakhchivan, Azerbaijan. Its "
       "aims: mutual trust and friendship, a common foreign-policy stance, coordinated action against terrorism, separatism, extremism and "
       "cross-border crime, and cooperation in trade, investment, transport, energy, tourism and culture. The agreement affirms loyalty to "
       "the UN Charter.")),
    (L("Oldin: prezidentlar sammitlari", "Предыстория: саммиты президентов", "Before: presidents' summits"),
     L("Boshlanish - SSSR qulashi va 1992 yilgi Anqara sammiti (Ozarbayjon, Qozog'iston, Qirg'iziston, Turkmaniston, Turkiya, O'zbekiston). "
       "Keyingi uchrashuvlar: Istanbul (1994, 2001, 2010), Bishkek (1995), Toshkent (1996), Astana (1998), Boku (2000), Antaliya (2006). "
       "Kengash tamoyillari 2010 yil 16 sentabrdagi Istanbul deklaratsiyasida yozildi; uning huzurida TURKSOY, Parlament assambleyasi va "
       "Ishbilarmonlar kengashi ishlaydi.",
       "Начало — распад СССР и саммит 1992 года в Анкаре (Азербайджан, Казахстан, Кыргызстан, Туркменистан, Турция, Узбекистан). Дальше: "
       "Стамбул (1994, 2001, 2010), Бишкек (1995), Ташкент (1996), Астана (1998), Баку (2000), Анталья (2006). Принципы Совета записаны в "
       "Стамбульской декларации 16 сентября 2010 года; при нём действуют ТЮРКСОЙ, Парламентская ассамблея и Деловой совет.",
       "It began with the fall of the USSR and the 1992 Ankara summit (Azerbaijan, Kazakhstan, Kyrgyzstan, Turkmenistan, Turkey and "
       "Uzbekistan). Later meetings: Istanbul (1994, 2001, 2010), Bishkek (1995), Tashkent (1996), Astana (1998), Baku (2000), Antalya "
       "(2006). The Council's principles were set out in the Istanbul Declaration of 16 September 2010; TURKSOY, a Parliamentary Assembly "
       "and a Business Council work alongside it.")),
    (L("Uch bosqich", "Три этапа", "Three stages"),
     L("I: 2009-2016 - O'zbekiston taklif qilingan, lekin kirmagan (ekspertlar Toshkent - Anqara munosabatlaridagi \"keskinlik\"ni "
       "aytadi). II: 2016-2018 - O'zbekiston xalqaro tuzilmalarda faollashdi; 2018 yilda Sh. Mirziyoyev Cho'lpon-otadagi sammitda faxriy "
       "mehmon bo'ldi; a'zolar bilan savdo 40 foiz o'sdi. III: 2019 yildan - to'la a'zolik; sentabrda Naxchivan bitimi ratifikatsiya qilindi. "
       "2021 yilda Kengash Turkiy davlatlar tashkilotiga (TDT) aylantirildi.",
       "I: 2009–2016 — Узбекистан приглашали, но он не вступал (эксперты говорят о «напряжённости» между Ташкентом и Анкарой). II: 2016–2018 "
       "— Узбекистан активизировался в международных структурах; в 2018 году Ш. Мирзиёев был почётным гостем саммита в Чолпон-Ате; "
       "торговля с членами выросла на 40%. III: с 2019 года — полное членство; в сентябре ратифицировано Нахчыванское соглашение. В 2021 "
       "году Совет преобразован в Организацию тюркских государств (ОТГ).",
       "I: 2009-2016 - Uzbekistan was invited but did not join (experts cite \"tension\" between Tashkent and Ankara). II: 2016-2018 - "
       "Uzbekistan grew active in international bodies; in 2018 Sh. Mirziyoyev was guest of honour at the Cholpon-Ata summit, and trade "
       "with members grew 40%. III: from 2019 - full membership, with the Nakhchivan Agreement ratified in September. In 2021 the Council "
       "became the Organisation of Turkic States (OTS).")),
    (L("A'zolar", "Члены", "Members"),
     L("Ma'ruza: to'la a'zolar - Turkiya, O'zbekiston, Ozarbayjon, Qozog'iston, Qirg'iziston; Vengriya - kuzatuvchi; Turkmaniston sammitlarda "
       "mehmon sifatida qatnashadi. Jami: 150 mln ga yaqin aholi, 4,3 mln km2, nominal YaIM qariyb 1 trln dollar, kishi boshiga salkam 9 "
       "ming dollar.",
       "Лекция: полные члены — Турция, Узбекистан, Азербайджан, Казахстан, Кыргызстан; Венгрия — наблюдатель; Туркменистан участвует в "
       "саммитах как гость. Всего: около 150 млн жителей, 4,3 млн км², номинальный ВВП около 1 трлн долларов, почти 9 тысяч на человека.",
       "The lecture: full members are Turkey, Uzbekistan, Azerbaijan, Kazakhstan and Kyrgyzstan; Hungary is an observer; Turkmenistan "
       "attends summits as a guest. In all: about 150 million people, 4.3 million km2, a nominal GDP of about 1 trillion dollars, nearly "
       "9 thousand per person.")),
    (L("O'zbekiston tashabbuslari", "Инициативы Узбекистана", "Uzbekistan's initiatives"),
     L("2019 yildan 80 ga yaqin taklif. 2019 yil oktabr, Boku: Xiva turkiy dunyoning madaniy poytaxti. 2020 yil 10 aprel: koronavirusga "
       "qarshi navbatdan tashqari sammit - sog'liqni saqlash vazirliklari tajriba almashishi. 2021: Turkiston (Ahmad Yassaviy shahri) "
       "sammiti onlayn. 2022: \"Yangi iqtisodiy imkoniyatlar makoni\" va har yili Turkiy iqtisodiy forum. 2024: Turkiy dunyo xartiyasi, "
       "Nukusda Turkiy ekologiya kengashi g'oyasi.",
       "С 2019 года — около 80 предложений. Октябрь 2019, Баку: Хива — культурная столица тюркского мира. 10 апреля 2020 года: "
       "внеочередной саммит против коронавируса — обмен опытом министерств здравоохранения. 2021: саммит в Туркестане (городе Ахмада "
       "Яссави) онлайн. 2022: «Пространство новых экономических возможностей» и ежегодный Тюркский экономический форум. 2024: Хартия "
       "тюркского мира, идея Тюркского экологического совета в Нукусе.",
       "About 80 proposals since 2019. October 2019, Baku: Khiva named cultural capital of the Turkic world. 10 April 2020: an "
       "extraordinary summit on the coronavirus, with health ministries sharing experience. 2021: the Turkestan summit (the city of Ahmad "
       "Yasawi) held online. 2022: a \"Space of New Economic Opportunities\" and a yearly Turkic Economic Forum. 2024: the Charter of the "
       "Turkic World and the idea of a Turkic Ecology Council in Nukus.")),
    (L("Birdamlik va pul", "Солидарность и деньги", "Solidarity and money"),
     L("2023 yil Turkiyadagi vayronkor zilziladan keyin O'zbekiston 6 fevralni Qurbonlarni xotirlash va birdamlik kuni deb e'lon qilishni "
       "va Toshkentda Tabiiy ofatlar monitoringi markazini ochishni taklif qildi; Hatay yoshlari Samarqand, Buxoro va Xivaga taklif "
       "qilindi. Turkiy investitsiya jamg'armasiga besh davlat 100 mln dollardan kiritdi; 2025 yil fevralda kapital 20 foizga oshib, 600 "
       "mln ga yetdi. O'zbekistonning TDT davlatlari bilan savdosi 2016 yildagi 3,34 mlrd dan 2023 yilda 9,4 mlrd dollarga o'sdi.",
       "После разрушительного землетрясения 2023 года в Турции Узбекистан предложил объявить 6 февраля Днём памяти жертв и солидарности и "
       "открыть в Ташкенте Центр мониторинга стихийных бедствий; молодёжь Хатая пригласили в Самарканд, Бухару и Хиву. В Тюркский "
       "инвестиционный фонд пять государств внесли по 100 млн долларов; в феврале 2025 года капитал увеличен на 20% — до 600 млн. Торговля "
       "Узбекистана со странами ОТГ выросла с 3,34 млрд долларов в 2016 году до 9,4 млрд в 2023-м.",
       "After the devastating 2023 earthquake in Turkey, Uzbekistan proposed making 6 February a Day of Remembrance and Solidarity and "
       "opening a Disaster Monitoring Centre in Tashkent; young people from Hatay were invited to Samarkand, Bukhara and Khiva. Five states "
       "each put 100 million dollars into the Turkic Investment Fund; in February 2025 its capital rose by 20% to 600 million. Uzbekistan's "
       "trade with OTS countries grew from 3.34 billion dollars in 2016 to 9.4 billion in 2023.")),
  ],
  sc=[MAP('world', [
        ST(L("Turkiy dunyo", "Тюркский мир", "The Turkic world"), L("Besh to'la a'zo: Anqaradan Bishkekkacha.", "Пять полных членов: от Анкары до Бишкека.",
           "Five full members, from Ankara to Bishkek."), hi=_TDT, seq=True, focus=(55, 42, 1.3)),
        ST(L("1992: Anqara", "1992: Анкара", "1992: Ankara"), L("Birinchi sammit: olti prezident.", "Первый саммит: шесть президентов.", "The first summit: six presidents."),
           hi=dict(_TDT, TKM='#1d6fa5'), pins=[_p(32.86, 39.93, "Anqara", "Анкара", "Ankara")], focus=(48, 41, 1.3)),
        ST(L("2009: Naxchivan", "2009: Нахчыван", "2009: Nakhchivan"), L("Turkiy kengash tuzildi.", "Создан Тюркский совет.", "The Turkic Council is founded."),
           hi={'TUR': '#e05d7b', 'AZE': '#3a86ff', 'KAZ': '#c9a227', 'KGZ': '#f4a261'}, pins=[_p(45.41, 39.21, "Naxchivan", "Нахчыван", "Nakhchivan")], focus=(55, 42, 1.3)),
        ST(L("2019: O'zbekiston qo'shildi", "2019: Узбекистан вступил", "2019: Uzbekistan joins"), L("Boku sammiti: Xiva - madaniy poytaxt.", "Саммит в Баку: Хива — культурная столица.",
           "The Baku summit: Khiva named cultural capital."), hi=_TDT, pins=[_p(49.87, 40.41, "Boku", "Баку", "Baku"), _p(60.36, 41.38, "Xiva", "Хива", "Khiva")],
           arcs=[(49.87, 40.41, 60.36, 41.38)], focus=(55, 41, 1.6)),
        ST(L("Kuzatuvchi va mehmon", "Наблюдатель и гость", "Observer and guest"), L("Vengriya - kuzatuvchi, Turkmaniston - mehmon.", "Венгрия — наблюдатель, Туркменистан — гость.",
           "Hungary observes; Turkmenistan attends as a guest."), hi=dict(_TDT, HUN='#9b9b9b', TKM='#7fb7d9'), focus=(45, 44, 0.9)),
      ]),
      BARS(L("mlrd $", "млрд $", "bn $"), [(L("2016", "2016", "2016"), 3.34), (L("2023", "2023", "2023"), 9.4)],
        [ST(L("TDT davlatlari bilan savdo", "Торговля со странами ОТГ", "Trade with OTS countries"), L("Qariyb 3 barobar o'sish.", "Рост почти втрое.", "Almost three times more."), on=[0, 1])]),
      TL([
        EV('1992', L("Anqara sammiti", "Саммит в Анкаре", "Ankara summit"), L("Turkiy davlatlar rahbarlari birinchi marta.", "Лидеры тюркских государств впервые.", "Turkic leaders meet for the first time."), '🤝', '#e05d7b'),
        EV('2009.10.03', L("Naxchivan bitimi", "Нахчыванское соглашение", "Nakhchivan Agreement"), L("Turkiy kengash.", "Тюркский совет.", "The Turkic Council."), '📜', '#3a86ff'),
        EV('2018', L("Cho'lpon-ota", "Чолпон-Ата", "Cholpon-Ata"), L("O'zbekiston faxriy mehmon.", "Узбекистан — почётный гость.", "Uzbekistan as guest of honour."), '🎖️', '#f4a261'),
        EV('2019.10', L("Boku sammiti", "Саммит в Баку", "Baku summit"), L("O'zbekiston to'la a'zo; Xiva - madaniy poytaxt.", "Узбекистан — полный член; Хива — культурная столица.", "Uzbekistan a full member; Khiva cultural capital."), '🕌', '#13a58a'),
        EV('2021', L("TDT", "ОТГ", "OTS"), L("Kengash tashkilotga aylandi.", "Совет стал организацией.", "The Council becomes an organisation."), '🏛️', '#c9a227'),
        EV('2024', L("Turkiy dunyo xartiyasi", "Хартия тюркского мира", "Charter of the Turkic World"), L("O'zbekiston tashabbusi.", "Инициатива Узбекистана.", "Uzbekistan's initiative."), '📘', '#13a58a'),
      ]),
  ],
  quiz=[
    Q(L("Turkiy Kengashning maqsadlariga nima kiradi?", "Что входит в цели Тюркского совета?", "Which of these is among the Turkic Council's aims?"),
      [L("O'zaro ishonch, umumiy tashqi siyosiy pozitsiya va terrorizmga qarshi hamkorlik", "Взаимное доверие, общая внешнеполитическая позиция, борьба с терроризмом", "Mutual trust, a common foreign-policy stance and joint action against terrorism"),
       L("Yagona armiya tuzish", "Создание единой армии", "Forming a single army"),
       L("BMTdan chiqish", "Выход из ООН", "Leaving the UN"),
       L("Yagona davlat tuzish", "Создание одного государства", "Forming one state")], 0,
      L("Naxchivon bitimi BMT Nizomiga sodiqlikni tasdiqlaydi va hamkorlik maqsadlarini belgilaydi.", "Нахичеванское соглашение подтверждает верность Уставу ООН.", "The Nakhchivan Agreement affirms loyalty to the UN Charter and sets these aims.")),
    Q(L("O'zbekistonning Turkiy davlatlar tashkilotiga munosabati qanday o'zgardi?", "Как менялось отношение Узбекистана к Тюркскому совету?", "How did Uzbekistan's stance on the Turkic Council change?"),
      [L("Avval taklif qilinsa-da qo'shilmadi, keyin faollashdi va to'la a'zo bo'ldi", "Сначала не вступал, потом активизировался и стал полноправным членом", "At first it did not join, then grew active and became a full member"),
       L("Asoschi bo'lib, keyin chiqdi", "Был основателем, потом вышел", "It founded it, then left"),
       L("Hech qachon qatnashmagan", "Никогда не участвовал", "It never took part"),
       L("Faqat kuzatuvchi", "Только наблюдатель", "Only an observer")], 0,
      L("Uch bosqich: qo'shilmaslik, faollashuv (Cho'lpon-Ota sammiti), to'la a'zolik.", "Три этапа: неучастие, активизация, членство.", "Three stages: staying out, growing active (Cholpon-Ata), full membership.")),
    Q(L("Qaysi davlat TDTda kuzatuvchi?", "Какая страна — наблюдатель в ОТГ?", "Which country is an OTS observer?"),
      [L("Vengriya", "Венгрия", "Hungary"), L("Turkiya", "Турция", "Turkey"), L("Qozog'iston", "Казахстан", "Kazakhstan"), L("Ozarbayjon", "Азербайджан", "Azerbaijan")], 0,
      L("Turkmaniston esa sammitlarda mehmon.", "Туркменистан — гость саммитов.", "Turkmenistan attends as a guest.")),
    Q(L("2023 yilgi zilziladan keyin O'zbekiston nimani taklif qildi?", "Что предложил Узбекистан после землетрясения 2023 г.?", "What did Uzbekistan propose after the 2023 earthquake in Turkey?"),
      [L("Xotira va birdamlik kuni va Toshkentda ofatlar monitoringi markazi", "День памяти и солидарности и центр мониторинга бедствий в Ташкенте", "A Day of Remembrance and Solidarity and a disaster monitoring centre in Tashkent"),
       L("Yangi harbiy blok", "Новый военный блок", "A new military bloc"),
       L("Turkiyaga chegarani yopish", "Закрыть границу с Турцией", "Closing the border with Turkey"),
       L("Hech narsa", "Ничего", "Nothing")], 0,
      L("Hatoylik yoshlar Samarqand, Buxoro va Xivaga taklif qilindi.", "Молодёжь из Хатая пригласили в Самарканд, Бухару, Хиву.", "Young people from Hatay were also invited to Samarkand, Bukhara and Khiva.")),
  ])

# ------------------------------------------------------------------------------------------------ 14
T(id='glob14', ic='🛤️',
  t=L("Turkiy dunyo integratsiyasi: iqtisod, yo'laklar, madaniyat", "Интеграция тюркского мира: экономика, коридоры, культура",
      "Turkic integration: economy, corridors, culture"),
  why=L("TDT endi faqat maslahat maydoni emas: uning investitsiya fondi, transport yo'laklari, umumiy darsliklari bor. Ma'ruzaga ko'ra "
        "a'zolar orasidagi savdo salohiyatning atigi 20-25 foizi - zaxira katta. \"O'rta koridor\" O'zbekistonni \"quruqlikdagi orol\"dan "
        "tranzit markaziga aylantirishi mumkin. Mavzu uch ustunni va 2040 yilgacha strategiyani ko'rsatadi.",
        "ОТГ уже не просто площадка для консультаций: у неё есть инвестиционный фонд, транспортные коридоры, общие учебники. По лекции, "
        "торговля между членами — лишь 20–25% потенциала, резерв огромен. «Средний коридор» может превратить Узбекистан из «острова на "
        "суше» в транзитный центр. Тема показывает три опоры и стратегию до 2040 года.",
        "The OTS is no longer just a forum for talks: it has an investment fund, transport corridors and shared textbooks. According to the "
        "lecture, trade among members is only 20-25% of its potential, so the reserve is huge. The \"Middle Corridor\" can turn Uzbekistan "
        "from an \"island on land\" into a transit hub. The topic shows the three pillars and the strategy to 2040."),
  th=[
    (L("Uch ustun", "Три опоры", "Three pillars"),
     L("Ma'ruza TDT hamkorligini uchta asosiy ustunga ajratadi: iqtisodiy-sarmoyaviy, transport-logistika va madaniy-gumanitar. Iqtisodiy "
       "maqsad - savdoni oshirish, qo'shma korxonalar va jahon bozorida yagona \"turkiy brend\". Savdo yildan yilga o'smoqda, lekin "
       "salohiyatning atigi 20-25 foizi.",
       "Лекция делит сотрудничество в ОТГ на три основные опоры: экономико-инвестиционную, транспортно-логистическую и "
       "культурно-гуманитарную. Экономическая цель — рост торговли, совместные предприятия и единый «тюркский бренд» на мировом рынке. "
       "Торговля растёт из года в год, но это лишь 20–25% потенциала.",
       "The lecture divides OTS cooperation into three main pillars: economy and investment, transport and logistics, and culture and "
       "people. The economic aim is more trade, joint ventures and a single \"Turkic brand\" on world markets. Trade grows every year but "
       "is only 20-25% of its potential.")),
    (L("Bir-birini to'ldiruvchi iqtisodlar", "Взаимодополняющие экономики", "Complementary economies"),
     L("Turkiya - yuqori texnologiya, mashinasozlik va xizmatlar; Ozarbayjon va Qozog'iston - energiya va neft-kimyo; Qirg'iziston va "
       "O'zbekiston - qishloq xo'jaligi, to'qimachilik, yengil sanoat va katta mehnat bozori. O'zbekiston - \"ishlab chiqarish va logistika "
       "xabi\". Misol: Qozog'iston doni va go'shtini O'zbekistonda qayta ishlash va Turkiya orqali Yevropaga eksport. Istanbuldagi Turkiy "
       "investitsiya fondi - \"moliyaviy ko'prik\".",
       "Турция — высокие технологии, машиностроение и услуги; Азербайджан и Казахстан — энергия и нефтехимия; Кыргызстан и Узбекистан — "
       "сельское хозяйство, текстиль, лёгкая промышленность и большой рынок труда. Узбекистан — «производственный и логистический хаб». "
       "Пример: переработка казахстанского зерна и мяса в Узбекистане и экспорт через Турцию в Европу. Тюркский инвестиционный фонд в "
       "Стамбуле — «финансовый мост».",
       "Turkey offers high technology, engineering and services; Azerbaijan and Kazakhstan energy and petrochemicals; Kyrgyzstan and "
       "Uzbekistan farming, textiles, light industry and a large labour market. Uzbekistan acts as a \"production and logistics hub\". An "
       "example: Kazakh grain and meat processed in Uzbekistan and exported through Turkey to Europe. The Turkic Investment Fund in "
       "Istanbul is a \"financial bridge\".")),
    (L("O'rta koridor", "Средний коридор", "The Middle Corridor"),
     L("Shimoliy va janubiy yo'nalishlardagi xavflar ortgani sababli Trans-Kaspiy xalqaro transport yo'li (\"O'rta koridor\") ahamiyati "
       "keskin oshdi: Xitoydan Yevropaga eng xavfsiz va tez yo'l. O'zbekiston Qozog'iston, Turkmaniston va Ozarbayjon bilan uch tomonlama "
       "transport kelishuvlarini imzoladi. Termiz - Mozori Sharif - Kobul - Peshovar temir yo'li turkiy dunyoni Janubiy Osiyo bilan "
       "bog'laydi. Buxoro va Navoiydagi \"quruq portlar\" yuklarni saralab Yevropaga jo'natadi.",
       "Из-за роста рисков на северном и южном направлениях резко выросло значение Транскаспийского международного транспортного маршрута "
       "(«Среднего коридора»): самого безопасного и быстрого пути из Китая в Европу. Узбекистан подписал трёхсторонние транспортные "
       "соглашения с Казахстаном, Туркменистаном и Азербайджаном. Железная дорога Термез — Мазари-Шариф — Кабул — Пешавар свяжет тюркский "
       "мир с Южной Азией. «Сухие порты» в Бухаре и Навои сортируют грузы для Европы.",
       "With rising risks on the northern and southern routes, the Trans-Caspian International Transport Route (the \"Middle Corridor\") "
       "has gained sharply in importance: the safest and fastest route from China to Europe. Uzbekistan signed three-way transport "
       "agreements with Kazakhstan, Turkmenistan and Azerbaijan. The Termez - Mazar-i-Sharif - Kabul - Peshawar railway would link the "
       "Turkic world with South Asia. \"Dry ports\" in Bukhara and Navoi sort cargo bound for Europe.")),
    (L("Raqamli makon", "Цифровое пространство", "A digital space"),
     L("TDTda \"Turkiy dunyoning raqamli makoni\" dasturlari qabul qilingan. Qozog'istonning Astana Hub, Turkiyaning texnoparklari va "
       "O'zbekistonning IT Park'i o'rtasida bevosita hamkorlik; dasturchilar uchun yagona imtiyozli rejim muhokama qilinmoqda. Trans-Kaspiy "
       "optik tolali aloqa liniyalari raqamli bog'liqlikni ta'minlaydi; bojxonani soddalashtirish va \"yashil yo'laklar\" ustida ishchi "
       "guruhlar ishlaydi.",
       "В ОТГ приняты программы «Цифрового пространства тюркского мира». Прямое сотрудничество Astana Hub (Казахстан), технопарков Турции "
       "и IT Park Узбекистана; обсуждается единый льготный режим для программистов. Транскаспийские оптоволоконные линии обеспечивают "
       "цифровую связность; рабочие группы занимаются упрощением таможни и «зелёными коридорами».",
       "The OTS has adopted programmes for a \"Digital Space of the Turkic World\". Kazakhstan's Astana Hub, Turkey's technoparks and "
       "Uzbekistan's IT Park cooperate directly, and a single preferential regime for programmers is under discussion. Trans-Caspian fibre "
       "lines provide digital links, and working groups simplify customs and build \"green corridors\".")),
    (L("Madaniy-gumanitar ustun", "Культурно-гуманитарная опора", "The cultural pillar"),
     L("Turkiy akademiya (Astana) \"Umumturkiy tarix\", \"Umumturkiy adabiyot\" va \"Umumturkiy geografiya\" darsliklarini yaratmoqda. "
       "\"Turkiy dunyo talabasi\" dasturi diplomlarni o'zaro tan olish va qo'shma ta'limni ishlab chiqmoqda. Turkiston, Buxoro, Samarqand, "
       "Xiva va Yassaviy maqbarasi atrofida \"Tabarruk ziyorat\" yo'nalishlari. Ma'ruzaga ko'ra 2026 yilda Andijon turkiy dunyoning madaniyat "
       "poytaxti deb e'lon qilingan. Axborot agentliklari va telekanallar qo'shma film va yangiliklar almashadi - \"xalq diplomatiyasi\".",
       "Тюркская академия (Астана) создаёт учебники «Общетюркская история», «Общетюркская литература» и «Общетюркская география». "
       "Программа «Студент тюркского мира» готовит взаимное признание дипломов и совместное обучение. Маршруты «Священного паломничества» — "
       "вокруг Туркестана, Бухары, Самарканда, Хивы и мавзолея Яссави. По лекции, в 2026 году Андижан объявлен культурной столицей "
       "тюркского мира. Агентства и телеканалы обмениваются фильмами и новостями — «народная дипломатия».",
       "The Turkic Academy (Astana) is writing \"Common Turkic History\", \"Common Turkic Literature\" and \"Common Turkic Geography\" "
       "textbooks. The \"Turkic World Student\" programme works on mutual recognition of diplomas and joint degrees. \"Sacred pilgrimage\" "
       "routes run around Turkestan, Bukhara, Samarkand, Khiva and the Yasawi mausoleum. According to the lecture, Andijan was named "
       "cultural capital of the Turkic world for 2026. News agencies and TV channels share films and news: \"people's diplomacy\".")),
    (L("\"Turkiy dunyo qarashlari - 2040\"", "«Видение тюркского мира — 2040»", "\"Turkic World Vision 2040\""),
     L("Strategiya 2021 yilgi Istanbul sammitida qabul qilingan. 2040 yilga kelib yagona raqamli bozor, yagona to'lov va moliya tizimlari "
       "hamda erkin savdo hududi rejalashtirilgan. O'zbekiston tashabbuslarining ustunlari: ekologiya va energiya (Navoiy, Buxoro, "
       "Qashqadaryo, Jizzaxdagi quyosh va shamol stansiyalarida Turkiya va Ozarbayjon kompaniyalari), oziq-ovqat xavfsizligi, kiberxavfsizlik "
       "va mudofaa hamkorligi, inson kapitali. O'zbekiston 2040 strategiyasini \"O'zbekiston - 2030\" bilan bog'lagan.",
       "Стратегия принята на Стамбульском саммите 2021 года. К 2040 году планируются единый цифровой рынок, единые платёжные и финансовые "
       "системы и зона свободной торговли. Опоры инициатив Узбекистана: экология и энергетика (компании Турции и Азербайджана в солнечных и "
       "ветровых станциях Навои, Бухары, Кашкадарьи, Джизака), продовольственная безопасность, кибербезопасность и оборона, человеческий "
       "капитал. Узбекистан связал стратегию 2040 с «Узбекистан — 2030».",
       "The strategy was adopted at the 2021 Istanbul summit. By 2040 a single digital market, common payment and financial systems and a "
       "free-trade area are planned. The pillars of Uzbekistan's initiatives: ecology and energy (Turkish and Azerbaijani firms in solar "
       "and wind plants in Navoi, Bukhara, Kashkadarya and Jizzakh), food security, cyber security and defence, and human capital. "
       "Uzbekistan has tied the 2040 strategy to \"Uzbekistan 2030\".")),
  ],
  sc=[MAP('world', [
        ST(L("Ikki yo'nalish xavf ostida", "Два направления под риском", "Two routes at risk"), L("Shimoliy va janubiy yo'llar - xavf ortdi.", "Северный и южный пути — риски выросли.",
           "Northern and southern routes grew riskier."), hi={'CHN': '#c9a227', 'UZB': '#13a58a'}, focus=(62, 43, 2.1)),
        ST(L("O'rta koridor", "Средний коридор", "The Middle Corridor"), L("Xitoy - Markaziy Osiyo - Kaspiy - Kavkaz - Turkiya - Yevropa.", "Китай — Центральная Азия — Каспий — Кавказ — Турция — Европа.",
           "China - Central Asia - Caspian - Caucasus - Turkey - Europe."), hi=dict(_TDT, CHN='#c9a227', TKM='#1d6fa5', GEO='#9b9b9b'),
           arcs=[(87.6, 43.8, 69.28, 41.31), (69.28, 41.31, 52.97, 40.02), (52.97, 40.02, 49.87, 40.41), (49.87, 40.41, 41.6, 41.6), (41.6, 41.6, 28.98, 41.01)],
           pins=[_p(87.6, 43.8, "Urumchi", "Урумчи", "Urumqi"), _p(52.97, 40.02, "Turkmanboshi", "Туркменбаши", "Turkmenbashi"), _p(49.87, 40.41, "Boku", "Баку", "Baku"),
                 _p(28.98, 41.01, "Istanbul", "Стамбул", "Istanbul")], focus=(55, 42, 2.0)),
        ST(L("Janubga: Peshovargacha", "На юг: до Пешавара", "South: to Peshawar"), L("Termiz - Mozori Sharif - Kobul - Peshovar.", "Термез — Мазари-Шариф — Кабул — Пешавар.",
           "Termez - Mazar-i-Sharif - Kabul - Peshawar."), hi={'UZB': '#13a58a', 'AFG': '#7a1f1f', 'PAK': '#3a86ff'},
           arcs=[(67.28, 37.22, 67.11, 36.71), (67.11, 36.71, 69.17, 34.53), (69.17, 34.53, 71.57, 34.01)],
           pins=[_p(67.28, 37.22, "Termiz", "Термез", "Termez"), _p(69.17, 34.53, "Kobul", "Кабул", "Kabul"), _p(71.57, 34.01, "Peshovar", "Пешавар", "Peshawar")], focus=(69, 36, 2.2)),
        ST(L("Quruq portlar", "Сухие порты", "Dry ports"), L("Buxoro va Navoiy: saralash va jo'natish tugunlari.", "Бухара и Навои: узлы сортировки и отправки.",
           "Bukhara and Navoi: sorting and dispatch hubs."), hi={'UZB': '#13a58a'}, pins=[_p(64.42, 39.77, "Buxoro", "Бухара", "Bukhara"), _p(65.38, 40.1, "Navoiy", "Навои", "Navoi")], focus=(64.5, 40.5, 2.6)),
      ]),
      SCH(nodes=[
        N('ots', L("TDT", "ОТГ", "OTS"), 0, 2.2, '#c9a227', '🐺'),
        N('eco', L("Iqtisod va investitsiya", "Экономика и инвестиции", "Economy and investment"), -3, 0.4, '#13a58a', '💰'),
        N('tr', L("Transport va logistika", "Транспорт и логистика", "Transport and logistics"), 0, 0.4, '#3a86ff', '🚆'),
        N('cul', L("Madaniyat va ta'lim", "Культура и образование", "Culture and education"), 3, 0.4, '#e05d7b', '📚'),
        N('tif', L("Turkiy investitsiya fondi", "Тюркский инвестфонд", "Turkic Investment Fund"), -3, -1.6, '#13a58a', '🏦'),
        N('mc', L("O'rta koridor", "Средний коридор", "Middle Corridor"), 0, -1.6, '#3a86ff', '🛤️'),
        N('acad', L("Turkiy akademiya darsliklari", "Учебники Тюркской академии", "Turkic Academy textbooks"), 3, -1.6, '#e05d7b', '📘'),
        N('v40', L("2040: yagona bozor", "2040: единый рынок", "2040: a single market"), 0, -3.2, '#7c5cff', '🎯'),
      ], links=[('ots', 'eco'), ('ots', 'tr'), ('ots', 'cul'), ('eco', 'tif'), ('tr', 'mc'), ('cul', 'acad'), ('tif', 'v40'), ('mc', 'v40'), ('acad', 'v40')], st=[
        ST(L("Tashkilot", "Организация", "The organisation"), L("Maslahat maydonidan integratsiya markaziga.", "От площадки консультаций к центру интеграции.", "From a talking forum to an integration centre."), on=['ots']),
        ST(L("Uch ustun", "Три опоры", "Three pillars"), L("Iqtisod, transport, madaniyat.", "Экономика, транспорт, культура.", "Economy, transport, culture."), on=['ots', 'eco', 'tr', 'cul']),
        ST(L("Har ustunning vositasi", "Инструмент каждой опоры", "Each pillar's tool"), L("Fond, koridor, umumiy darsliklar.", "Фонд, коридор, общие учебники.", "A fund, a corridor, shared textbooks."),
           on=['ots', 'eco', 'tr', 'cul', 'tif', 'mc', 'acad']),
        ST(L("Maqsad: 2040", "Цель: 2040", "Goal: 2040"), L("Yagona raqamli bozor, to'lov tizimi va erkin savdo.", "Единый цифровой рынок, платёжная система и свободная торговля.",
           "A single digital market, payments and free trade."), on=['ots', 'eco', 'tr', 'cul', 'tif', 'mc', 'acad', 'v40']),
      ]),
  ],
  quiz=[
    Q(L("Turkiy iqtisodlarda O'zbekiston qanday rol o'ynaydi?", "Какую роль играет Узбекистан в тюркских экономиках?", "What role does Uzbekistan play among the Turkic economies?"),
      [L('"Ishlab chiqarish va logistika markazi"', "«Производственно-логистический хаб»", 'A "production and logistics hub"'),
       L("Faqat neft eksportchisi", "Только экспортёр нефти", "Only an oil exporter"),
       L("Moliya markazi", "Финансовый центр", "The financial centre"),
       L("Harbiy yetakchi", "Военный лидер", "The military leader")], 0,
      L("Masalan: qozoq g'allasi O'zbekistonda qayta ishlanib, Turkiya orqali Yevropaga eksport qilinadi.", "Пример: казахское зерно перерабатывают в Узбекистане.", "For example, Kazakh grain is processed in Uzbekistan and exported via Turkey.")),
    Q(L("\"O'rta koridor\"ning rasmiy nomi?", "Официальное название «Среднего коридора»?", "The official name of the \"Middle Corridor\"?"),
      [L("Trans-Kaspiy xalqaro transport yo'li", "Транскаспийский международный транспортный маршрут", "Trans-Caspian International Transport Route"),
       L("Shimoliy dengiz yo'li", "Северный морской путь", "Northern Sea Route"), L("Suvaysh kanali", "Суэцкий канал", "Suez Canal"), L("Transsib", "Транссиб", "Trans-Siberian")], 0,
      L("Xitoydan Yevropaga eng xavfsiz va tez yo'l.", "Самый безопасный и быстрый путь из Китая в Европу.", "The safest, fastest route from China to Europe.")),
    Q(L('"Turkiy dunyo qarashi - 2040" nimani rejalashtiradi?', "Что планирует «Видение тюркского мира — 2040»?", 'What does "Turkic World Vision 2040" plan?'),
      [L("Yagona raqamli bozor, umumiy to'lov tizimlari va erkin savdo hududi", "Единый цифровой рынок, общие платёжные системы и зону свободной торговли", "A single digital market, common payment systems and a free-trade area"),
       L("Yagona armiya", "Единую армию", "A single army"),
       L("Yagona davlat", "Одно государство", "One state"),
       L("Yagona til majburiyati", "Обязательный единый язык", "One compulsory language")], 0,
      L("O'zbekiston bu strategiyani \"O'zbekiston - 2030\" bilan bog'lagan.", "Узбекистан связал её со «Стратегией 2030».", 'Uzbekistan has tied it to "Uzbekistan 2030".')),
    Q(L("Umumturkiy darsliklarni qaysi tashkilot yaratmoqda?", "Кто создаёт общетюркские учебники?", "Who is writing the common Turkic textbooks?"),
      [L("Turkiy akademiya (Astana)", "Тюркская академия (Астана)", "The Turkic Academy (Astana)"), L("YuNESKO", "ЮНЕСКО", "UNESCO"), L("Jahon banki", "Всемирный банк", "The World Bank"), L("MDH", "СНГ", "The CIS")], 0,
      L("Tarix, adabiyot va geografiya.", "История, литература и география.", "History, literature and geography.")),
  ])

# ------------------------------------------------------------------------------------------------ 15
T(id='glob15', ic='🌉',
  t=L("O'zbekiston va Afg'oniston", "Узбекистан и Афганистан", "Uzbekistan and Afghanistan"),
  why=L("Amudaryo ikki xalqni ajratmaydi - ming yillar davomida bog'lab kelgan. Navoiy Hirotda yotibdi, Bobur Kobulda saltanat qurgan. "
        "Bugun Afg'oniston O'zbekiston uchun xavf manbai emas, Janubiy Osiyo va Hind okeani portlariga eng qisqa yo'l. Mavzu tarixni, "
        "savdo va tranzitni hamda Transafg'on temir yo'lini ko'rsatadi.",
        "Амударья не разделяет два народа — тысячи лет она их связывает. Навои покоится в Герате, Бабур основал державу в Кабуле. Сегодня "
        "Афганистан для Узбекистана не источник угрозы, а кратчайший путь в Южную Азию и к портам Индийского океана. Тема показывает "
        "историю, торговлю и транзит и Трансафганскую железную дорогу.",
        "The Amu Darya does not divide the two peoples: for thousands of years it has joined them. Navoi lies in Herat, and Babur built his "
        "realm from Kabul. Today Afghanistan is not a threat to Uzbekistan but its shortest way to South Asia and the Indian Ocean ports. "
        "The topic covers history, trade and transit, and the Trans-Afghan railway."),
  th=[
    (L("Qadimdan bir makon", "Издревле одно пространство", "One space since antiquity"),
     L("Aloqalar Baqtriya, So'g'diyona va Kushon davrlariga borib taqaladi: Baqtriya madaniyati Surxondaryo va Shimoliy Afg'onistonni "
       "qamragan; Kushonlar davrida Termiz va Balx savdo, buddizm va ilm markazlari bo'lgan. G'aznaviylar davrida Beruniy Balx va G'aznada "
       "ijod qilgan. Temuriylar davrida Samarqand va Hirot Yevroosiyoning eng yirik ma'rifat markazlari edi; Shohrux va Husayn Boyqaro "
       "davrida Hirot gullab-yashnadi, Navoiy va Jomiy do'st edi.",
       "Связи восходят к Бактрии, Согдиане и Кушанам: бактрийская культура охватывала Сурхандарью и Северный Афганистан; при Кушанах Термез "
       "и Балх были центрами торговли, буддизма и науки. При Газневидах Беруни работал в Балхе и Газни. При Темуридах Самарканд и Герат "
       "были крупнейшими центрами просвещения Евразии; при Шахрухе и Хусейне Байкаре расцвёл Герат, Навои и Джами были друзьями.",
       "The ties go back to Bactria, Sogdiana and the Kushans: Bactrian culture covered Surkhandarya and northern Afghanistan, and under "
       "the Kushans Termez and Balkh were centres of trade, Buddhism and learning. Under the Ghaznavids al-Biruni worked in Balkh and "
       "Ghazni. Under the Timurids Samarkand and Herat were Eurasia's greatest centres of learning; Herat flourished under Shahrukh and "
       "Husayn Bayqara, and Navoi and Jami were friends.")),
    (L("\"Katta o'yin\" va sovet davri", "«Большая игра» и советское время", "The \"Great Game\" and Soviet times"),
     L("XIX asrda mintaqa Britaniya va Rossiya imperiyalari o'rtasidagi \"Katta o'yin\" maydoniga aylandi: Amudaryo bo'ylab rasmiy chegara "
       "o'tkazildi, Afg'oniston ikki imperiya o'rtasidagi bufer zona bo'ldi. Sovet davrida aloqalar Moskva orqali olib borildi. 1979-1989 "
       "yillarda sovet qo'shinlari Afg'onistonda bo'ldi; Termizdagi Amudaryo ustidagi \"Do'stlik\" ko'prigi strategik obyekt edi, 1989 yilda "
       "qo'shinlar shu ko'prik orqali olib chiqildi.",
       "В XIX веке регион стал полем «Большой игры» между Британской и Российской империями: по Амударье провели официальную границу, "
       "Афганистан стал буфером между двумя империями. В советское время связи шли через Москву. В 1979–1989 годах в Афганистане были "
       "советские войска; мост «Дружба» через Амударью у Термеза был стратегическим объектом, в 1989 году войска вывели по нему.",
       "In the 19th century the region became the field of the \"Great Game\" between the British and Russian empires: an official border "
       "was drawn along the Amu Darya and Afghanistan became a buffer between them. In Soviet times ties ran through Moscow. Soviet troops "
       "were in Afghanistan in 1979-1989; the \"Friendship\" bridge over the Amu Darya at Termez was a strategic site, and in 1989 the "
       "troops left across it.")),
    (L("1991-2016: tinchlik tashabbuslari", "1991–2016: мирные инициативы", "1991-2016: peace initiatives"),
     L("Afg'onistondagi fuqarolar urushi xavfsizlikka asosiy tahdid edi, shuning uchun I. Karimov davrida siyosat chegaralarni mustahkamlash "
       "va radikal guruhlarni to'xtatishga qaratildi. Shunga qaramay: \"6+2\" muloqot guruhi (1999, Toshkent: oltita qo'shni, AQSh va Rossiya) "
       "va Toshkent deklaratsiyasi; \"6+3\" taklifi (2008, NATOning Buxarest sammitida - NATO qo'shilgan holda). 2010 yilda O'zbekiston "
       "\"Hayraton - Mozori Sharif\" temir yo'lini qurdi.",
       "Гражданская война в Афганистане была главной угрозой безопасности, поэтому при И. Каримове политика была направлена на укрепление "
       "границ и сдерживание радикальных групп. И всё же: группа «6+2» (1999, Ташкент: шесть соседей, США и Россия) и Ташкентская "
       "декларация; предложение «6+3» (2008, на Бухарестском саммите НАТО — с участием НАТО). В 2010 году Узбекистан построил железную "
       "дорогу «Хайратон — Мазари-Шариф».",
       "Afghanistan's civil war was the main security threat, so under I. Karimov policy focused on strengthening the border and stopping "
       "radical groups. Even so: the \"6+2\" group (1999, Tashkent: six neighbours plus the USA and Russia) and the Tashkent Declaration; the "
       "\"6+3\" proposal (2008, at NATO's Bucharest summit, adding NATO). In 2010 Uzbekistan built the Hairatan - Mazar-i-Sharif railway.")),
    (L("2016 yildan: imkoniyat sifatida", "С 2016 года: как возможность", "From 2016: an opportunity"),
     L("Afg'onistonga tahdid manbai emas, mintaqaviy integratsiyaning ajralmas qismi va geoiqtisodiy imkoniyat sifatida qaraldi. 2018 yil "
       "martda Toshkentda \"Tinchlik jarayoni, xavfsizlik sohasida hamkorlik va mintaqaviy jipslashuv\" konferensiyasi bo'ldi. 2021 yil "
       "avgustda \"Tolibon\" muvaqqat hukumat tuzgach ham O'zbekiston amaliy muloqotni uzmadi: gumanitar inqirozning oldini olish, chegara "
       "xavfsizligi va iqtisodiy loyihalarni davom ettirish.",
       "На Афганистан стали смотреть не как на угрозу, а как на неотъемлемую часть региональной интеграции и геоэкономическую "
       "возможность. В марте 2018 года в Ташкенте прошла конференция «Мирный процесс, сотрудничество в сфере безопасности и региональное "
       "взаимодействие». После того как в августе 2021 года «Талибан» сформировал временное правительство, Узбекистан не прервал "
       "практического диалога: предотвращение гуманитарного кризиса, безопасность границы и продолжение экономических проектов.",
       "Afghanistan came to be seen not as a threat but as an integral part of regional integration and a geo-economic opportunity. In "
       "March 2018 Tashkent hosted the conference \"Peace Process, Security Cooperation and Regional Connectivity\". After the Taliban formed "
       "an interim government in August 2021, Uzbekistan kept up practical dialogue: preventing a humanitarian crisis, securing the border "
       "and continuing economic projects.")),
    (L("Savdo, energiya, Termiz", "Торговля, энергия, Термез", "Trade, energy, Termez"),
     L("Iqtisodlar bir-birini to'ldiradi: O'zbekiston sanoat mahsuloti, qurilish materiallari, oziq-ovqat va elektr energiyasi sotadi, "
       "Afg'oniston uchun esa O'zbekiston - jahon bozoriga darvoza. 2023-2025 yillarda savdo 1 mlrd dollarga yaqinlashdi, 2-3 mlrd ga "
       "yetkazish kelishilgan. Termiz xalqaro savdo markazida afg'on fuqarolari 15 kungacha vizasiz bo'la oladi; Termizda BMT gumanitar "
       "logistika xabi va afg'on yoshlarini o'qitadigan ta'lim markazi bor.",
       "Экономики дополняют друг друга: Узбекистан продаёт промышленные товары, стройматериалы, продовольствие и электроэнергию, а для "
       "Афганистана Узбекистан — ворота на мировой рынок. В 2023–2025 годах торговля приблизилась к 1 млрд долларов, договорились довести "
       "её до 2–3 млрд. В Международном торговом центре «Термез» граждане Афганистана могут находиться без визы до 15 дней; в Термезе есть "
       "гуманитарный логистический хаб ООН и учебный центр для афганской молодёжи.",
       "The economies complement each other: Uzbekistan sells manufactured goods, building materials, food and electricity, and for "
       "Afghanistan Uzbekistan is the gateway to world markets. In 2023-2025 trade neared 1 billion dollars, with agreement to raise it to "
       "2-3 billion. Afghan citizens may stay visa-free for up to 15 days in the Termez International Trade Centre; Termez also has a UN "
       "humanitarian logistics hub and an education centre for young Afghans.")),
    (L("Hayraton - Mozori Sharif", "Хайратон — Мазари-Шариф", "Hairatan - Mazar-i-Sharif"),
     L("Afg'oniston dengizga chiqa olmaydi, O'zbekiston esa ikki karra dengizsiz (\"double landlocked\") davlat - transport ikkalasi uchun "
       "hayotiy. 2010 yilda \"O'zbekiston temir yo'llari\" qurgan 75 km li \"Hayraton - Mozori Sharif\" yo'li Shimoliy Afg'onistondagi deyarli "
       "yagona faol temir yo'l: Afg'onistonga kiruvchi va chiquvchi yuklarning 40 foizdan ortig'i shu yo'ldan o'tadi. Uni o'zbek mutaxassislari "
       "ishlatib, ta'mirlab turadi.",
       "Афганистан не имеет выхода к морю, а Узбекистан — дважды континентальное государство («double landlocked»), поэтому транспорт "
       "жизненно важен обоим. Построенная в 2010 году «Узбекистон темир йуллари» 75-километровая дорога «Хайратон — Мазари-Шариф» — почти "
       "единственная действующая железная дорога Северного Афганистана: по ней проходит более 40% грузов, ввозимых в Афганистан и "
       "вывозимых из него. Её эксплуатируют и ремонтируют узбекские специалисты.",
       "Afghanistan has no sea access, and Uzbekistan is doubly landlocked, so transport is vital to both. The 75 km Hairatan - "
       "Mazar-i-Sharif line, built by Uzbekistan Railways in 2010, is almost the only working railway in northern Afghanistan: over 40% of "
       "the cargo entering and leaving Afghanistan passes along it. Uzbek specialists run and repair it.")),
    (L("Transafg'on temir yo'li", "Трансафганская железная дорога", "The Trans-Afghan railway"),
     L("Ma'ruza ko'rsatkichlari: Termiz - Mozori Sharif - Kobul - Peshovar, taxminan 573 km; qiymati 5-7 mlrd dollar; yiliga 15-20 mln tonna "
       "yuk. Bu Markaziy Osiyodan Hind okeani portlariga (Karachi, Gvadar) eng qisqa va arzon yo'l: yuk tashish vaqti 35-40 kundan 8-10 "
       "kunga, xarajat 30-40 foizga kamayadi. Afg'oniston va Pokiston o'rtasidagi nizolar loyihani vaqtincha to'xtatib turibdi.",
       "Параметры лекции: Термез — Мазари-Шариф — Кабул — Пешавар, около 573 км; стоимость 5–7 млрд долларов; 15–20 млн тонн грузов в "
       "год. Это кратчайший и самый дешёвый путь из Центральной Азии к портам Индийского океана (Карачи, Гвадар): время доставки "
       "сокращается с 35–40 до 8–10 дней, расходы — на 30–40%. Споры между Афганистаном и Пакистаном временно замораживают проект.",
       "The lecture's figures: Termez - Mazar-i-Sharif - Kabul - Peshawar, about 573 km; a cost of 5-7 billion dollars; 15-20 million "
       "tonnes of cargo a year. It is the shortest, cheapest route from Central Asia to the Indian Ocean ports (Karachi, Gwadar): delivery "
       "time falls from 35-40 days to 8-10, and costs by 30-40%. Disputes between Afghanistan and Pakistan have frozen the project for "
       "now.")),
  ],
  sc=[MAP('ca', [
        ST(L("Amudaryo - ko'prik", "Амударья — мост", "The Amu Darya, a bridge"), L("Baqtriyadan Temuriylargacha: Termiz, Balx, Hirot, Samarqand.", "От Бактрии до Темуридов: Термез, Балх, Герат, Самарканд.",
           "From Bactria to the Timurids: Termez, Balkh, Herat, Samarkand."), hi={'UZB': '#13a58a', 'AFG': '#c9a227'},
           pins=[_p(67.28, 37.22, "Termiz", "Термез", "Termez"), _p(66.9, 36.76, "Balx", "Балх", "Balkh"), _p(62.2, 34.35, "Hirot (Navoiy)", "Герат (Навои)", "Herat (Navoi)"),
                 _p(66.96, 39.65, "Samarqand", "Самарканд", "Samarkand"), _p(69.17, 34.53, "Kobul (Bobur)", "Кабул (Бабур)", "Kabul (Babur)")], focus=(66, 37, 1.3)),
        ST(L("Bufer zona", "Буферная зона", "A buffer zone"), L("XIX asr: \"Katta o'yin\" - chegara Amudaryo bo'ylab.", "XIX век: «Большая игра» — граница по Амударье.",
           "19th century: the \"Great Game\" and a border on the Amu Darya."), hi={'AFG': '#c9a227', 'RUS': '#9b2226', 'IND': '#3a86ff', 'PAK': '#3a86ff'}, focus=(66, 38, 1.0)),
        ST(L("2010: Hayraton - Mozori Sharif", "2010: Хайратон — Мазари-Шариф", "2010: Hairatan - Mazar-i-Sharif"), L("75 km; Afg'oniston yuklarining 40 foizdan ortig'i.",
           "75 км; более 40% грузов Афганистана.", "75 km; over 40% of Afghanistan's cargo."), hi={'UZB': '#13a58a', 'AFG': '#c9a227'},
           arcs=[(67.42, 37.2, 67.11, 36.71)], pins=[_p(67.42, 37.2, "Hayraton", "Хайратон", "Hairatan"), _p(67.11, 36.71, "Mozori Sharif", "Мазари-Шариф", "Mazar-i-Sharif")], focus=(67.3, 37.2, 1.6)),
        ST(L("Transafg'on yo'li", "Трансафганская дорога", "The Trans-Afghan line"), L("~573 km, 15-20 mln tonna yuk yiliga.", "~573 км, 15–20 млн тонн в год.", "~573 km, 15-20 million tonnes a year."),
           hi={'UZB': '#13a58a', 'AFG': '#c9a227', 'PAK': '#3a86ff'},
           arcs=[(67.28, 37.22, 67.11, 36.71), (67.11, 36.71, 69.17, 34.53), (69.17, 34.53, 71.57, 34.01)],
           pins=[_p(67.28, 37.22, "Termiz", "Термез", "Termez"), _p(69.17, 34.53, "Kobul", "Кабул", "Kabul"), _p(71.57, 34.01, "Peshovar", "Пешавар", "Peshawar")], focus=(68, 35, 1.6)),
        ST(L("Hind okeaniga", "К Индийскому океану", "To the Indian Ocean"), L("Karachi va Gvadar portlari: 35-40 kun o'rniga 8-10 kun.", "Порты Карачи и Гвадар: 8–10 дней вместо 35–40.",
           "The ports of Karachi and Gwadar: 8-10 days instead of 35-40."), hi={'UZB': '#13a58a', 'AFG': '#c9a227', 'PAK': '#3a86ff'},
           arcs=[(71.57, 34.01, 67.0, 24.86), (71.57, 34.01, 62.33, 25.13)],
           pins=[_p(67.0, 24.86, "Karachi", "Карачи", "Karachi"), _p(62.33, 25.13, "Gvadar", "Гвадар", "Gwadar"), _p(69.28, 41.31, "Toshkent", "Ташкент", "Tashkent")], focus=(66, 31, 1.0)),
      ]),
      BARS(L("kun", "дней", "days"), [(L("Hozirgi yo'l (35-40)", "Нынешний путь (35–40)", "Current route (35-40)"), 40), (L("Transafg'on (8-10)", "Трансафганский (8–10)", "Trans-Afghan (8-10)"), 10)],
        [ST(L("Yetkazish vaqti", "Время доставки", "Delivery time"), L("Yevropa va Rossiyadan Janubiy Osiyoga (yuqori chegara).", "Из Европы и России в Южную Азию (верхняя граница).",
            "Europe and Russia to South Asia (upper bound)."), on=[0, 1])]),
      TL([
        EV('1979', L("Sovet qo'shinlari", "Советские войска", "Soviet troops"), L("Afg'onistonga kiritildi.", "Введены в Афганистан.", "Sent into Afghanistan."), '⚔️', '#9b2226'),
        EV('1989', L("Olib chiqish", "Вывод", "Withdrawal"), L("\"Do'stlik\" ko'prigi orqali.", "Через мост «Дружба».", "Across the Friendship bridge."), '🌉', '#7c5cff'),
        EV('1999', L("\"6+2\"", "«6+2»", "\"6+2\""), L("Toshkentda muloqot guruhi.", "Группа в Ташкенте.", "A contact group in Tashkent."), '🕊️', '#13a58a'),
        EV('2008', L("\"6+3\" taklifi", "Предложение «6+3»", "\"6+3\" proposal"), L("NATO qo'shilgan holda.", "С участием НАТО.", "Adding NATO."), '🕊️', '#13a58a'),
        EV('2010', L("Hayraton - Mozori Sharif", "Хайратон — Мазари-Шариф", "Hairatan - Mazar-i-Sharif"), L("75 km temir yo'l.", "75 км железной дороги.", "75 km of railway."), '🚆', '#c9a227'),
        EV('2018.03', L("Toshkent konferensiyasi", "Ташкентская конференция", "Tashkent conference"), L("Tinchlik jarayoni va mintaqaviy jipslashuv.", "Мирный процесс и региональное взаимодействие.", "Peace process and connectivity."), '🎙️', '#3a86ff'),
        EV('2021.08', L("Hokimiyat almashdi", "Смена власти", "Change of power"), L("O'zbekiston muloqotni uzmadi.", "Узбекистан не прервал диалог.", "Uzbekistan kept talking."), '🤝', '#f4a261'),
      ]),
  ],
  quiz=[
    Q(L("Hayraton - Mozori Sharif temir yo'li Afg'oniston uchun nega muhim?", "Почему дорога Хайратон — Мазари-Шариф важна для Афганистана?", "Why is the Hairatan - Mazar-i-Sharif railway vital to Afghanistan?"),
      [L("Afg'oniston yuklarining katta qismi u orqali kiradi va chiqadi", "По ней идёт большая часть грузов Афганистана", "A large part of Afghanistan's cargo passes along it"),
       L("U Afg'onistonni dengizga chiqaradi", "Выводит к морю", "It reaches the sea"),
       L("U faqat yo'lovchi tashiydi", "Только пассажиры", "It carries only passengers"),
       L("U ishlamaydi", "Не работает", "It does not work")], 0,
      L("Shimoliy Afg'onistondagi deyarli yagona ishlaydigan temir yo'l; yuklarning 40% dan ortig'i shu yo'ldan o'tadi.", "Почти единственная действующая дорога на севере; более 40% грузов.", "Almost the only working railway in the north; over 40% of the cargo.")),
    Q(L('"6+2" guruhi nima uchun tuzildi?', "Для чего создали группу «6+2»?", 'Why was the "6+2" group set up?'),
      [L("Afg'onistonda tinchlik uchun: olti qo'shni hamda AQSh va Rossiya", "Ради мира в Афганистане: шесть соседей, США и Россия", "For peace in Afghanistan: six neighbours plus the USA and Russia"),
       L("Savdo ittifoqi uchun", "Для торгового союза", "As a trade union"),
       L("Olimpiada uchun", "Для олимпиады", "For the Olympics"),
       L("Kosmik tadqiqot uchun", "Для космоса", "For space research")], 0,
      L("Guruh Toshkentda tuzilib, Toshkent deklaratsiyasini qabul qildi.", "Группа создана в Ташкенте; принята Ташкентская декларация.", "It was set up in Tashkent and adopted the Tashkent Declaration.")),
    Q(L("\"Double landlocked\" nimani anglatadi?", "Что значит «double landlocked»?", "What does \"double landlocked\" mean?"),
      [L("Dengizga chiqish uchun kamida ikki davlatdan o'tish kerak", "Чтобы выйти к морю, нужно пересечь минимум две страны", "Reaching the sea means crossing at least two countries"),
       L("Ikki dengizi bor", "Есть два моря", "It has two seas"), L("Ikki poytaxti bor", "Две столицы", "It has two capitals"), L("Ikki daryo bor", "Две реки", "It has two rivers")], 0,
      L("O'zbekiston shunday davlat; Afg'oniston - oddiy dengizsiz.", "Таков Узбекистан; Афганистан — просто без выхода к морю.", "Uzbekistan is one; Afghanistan is simply landlocked.")),
    Q(L("Transafg'on yo'li qaysi portlarga chiqaradi?", "К каким портам выводит Трансафганская дорога?", "Which ports does the Trans-Afghan line reach?"),
      [L("Karachi va Gvadar", "Карачи и Гвадар", "Karachi and Gwadar"), L("Boku va Turkmanboshi", "Баку и Туркменбаши", "Baku and Turkmenbashi"),
       L("Rotterdam", "Роттердам", "Rotterdam"), L("Vladivostok", "Владивосток", "Vladivostok")], 0,
      L("Hind okeaniga eng qisqa va arzon yo'l.", "Кратчайший и дешёвый путь к Индийскому океану.", "The shortest, cheapest way to the Indian Ocean.")),
  ])

# ------------------------------------------------------------------------------------------------ 12
_NB = L("(Ma'ruzadan tashqari, o'qituvchi tekshirsin.)", "(Вне лекции, проверить преподавателю.)", "(Beyond the lecture; for the teacher to check.)")
T(id='glob12', ic='🪆',
  t=L("O'zbekiston - Rossiya munosabatlari", "Отношения Узбекистана и России", "Uzbekistan - Russia relations"),
  why=L("Rossiya - O'zbekistonning an'anaviy iqtisodiy va harbiy hamkori (1-mavzu), eng yirik savdo sheriklaridan biri va mehnat "
        "migratsiyasining asosiy yo'nalishi. Dastur bu mavzuda siyosiy, savdo-iqtisodiy, investitsiya va gumanitar aloqalarni, strategik "
        "sheriklik va ittifoqchilikni, migratsiya, ta'lim va fan hamda xalqaro tashkilotlardagi hamkorlikni o'rganishni talab qiladi. "
        "Ushbu mavzu bo'yicha ma'ruza matni berilmagan: dalillar 1-ma'ruzadan, qolgani belgilab qo'yilgan.",
        "Россия — традиционный экономический и военный партнёр Узбекистана (тема 1), один из крупнейших торговых партнёров и главное "
        "направление трудовой миграции. Программа требует изучить политические, торгово-экономические, инвестиционные и гуманитарные связи, "
        "стратегическое партнёрство и союзничество, миграцию, образование и науку, сотрудничество в международных организациях. Текста "
        "лекции по теме нет: факты взяты из лекции 1, остальное помечено.",
        "Russia is Uzbekistan's traditional economic and military partner (topic 1), one of its largest trade partners and the main "
        "destination of labour migration. The programme asks for political, trade, investment and humanitarian ties, strategic partnership "
        "and alliance, migration, education and science, and cooperation in international bodies. There is no lecture text for this topic: "
        "facts come from lecture 1, and the rest is marked."),
  th=[
    (L("Asos: uch hujjat", "Основа: три документа", "The basis: three documents"),
     L("1-ma'ruza: munosabatlar 2004 yil 16 iyundagi Strategik hamkorlik to'g'risidagi shartnoma, 2005 yil 14 noyabrdagi Ittifoqchilik "
       "munosabatlari to'g'risidagi shartnoma va 2012 yil 4 iyundagi Strategik hamkorlikni chuqurlashtirish to'g'risidagi deklaratsiyaga "
       "tayanadi. Ular ikki mamlakat manfaatiga mos va mintaqadagi tinchlik va xavfsizlikka xizmat qiladi.",
       "Лекция 1: отношения опираются на Договор о стратегическом партнёрстве от 16 июня 2004 года, Договор о союзнических отношениях от 14 "
       "ноября 2005 года и Декларацию об углублении стратегического партнёрства от 4 июня 2012 года. Они отвечают интересам обеих стран и "
       "служат миру и безопасности в регионе.",
       "Lecture 1: relations rest on the Treaty on Strategic Partnership of 16 June 2004, the Treaty on Allied Relations of 14 November "
       "2005 and the Declaration on Deepening Strategic Partnership of 4 June 2012. They serve both countries' interests and peace and "
       "security in the region.")),
    (L("Boshlanish, 1992", "Начало, 1992", "The beginning, 1992"),
     L("Diplomatik munosabatlar 1992 yil 20 martda o'rnatilgan; 1992 yil 30 mayda Toshkentda Davlatlararo munosabatlar asoslari, do'stlik va "
       "hamkorlik to'g'risidagi shartnoma imzolangan. Dastlabki yillarda iqtisodiy aloqalar sobiq ittifoqdan qolgan kooperatsiyaga "
       "tayangan (10-mavzu: MDH).",
       "Дипломатические отношения установлены 20 марта 1992 года; 30 мая 1992 года в Ташкенте подписан Договор об основах межгосударственных "
       "отношений, дружбе и сотрудничестве. В первые годы экономические связи держались на кооперации, оставшейся от Союза (тема 10: "
       "СНГ).",
       "Diplomatic relations were established on 20 March 1992; on 30 May 1992 a Treaty on the Foundations of Interstate Relations, "
       "Friendship and Cooperation was signed in Tashkent. In the early years economic ties rested on cooperation left over from the Union "
       "(topic 10: the CIS).")),
    (L("Muvozanatli siyosat", "Сбалансированная политика", "A balanced policy"),
     L("1-ma'ruza: Rossiya - an'anaviy iqtisodiy va harbiy hamkor; 2010 yillar boshidan O'zbekiston Rossiya, Xitoy va G'arb bilan "
       "munosabatlarni bir vaqtda rivojlantirishga intildi. Asosiy qoida: harbiy-siyosiy bloklarga qo'shilmaslik va hududda xorijiy harbiy "
       "bazalar joylashtirmaslik. (Ma'ruzadan tashqari: O'zbekiston 2012 yilda KXShTdagi a'zoligini to'xtatgan.)",
       "Лекция 1: Россия — традиционный экономический и военный партнёр; с начала 2010-х Узбекистан стремился одновременно развивать "
       "отношения с Россией, Китаем и Западом. Главное правило: не вступать в военно-политические блоки и не размещать иностранные базы. "
       "(Вне лекции: в 2012 году Узбекистан приостановил членство в ОДКБ.)",
       "Lecture 1: Russia is a traditional economic and military partner; from the early 2010s Uzbekistan sought to develop ties with "
       "Russia, China and the West at once. The key rule: join no military-political blocs and host no foreign bases. (Beyond the lecture: "
       "in 2012 Uzbekistan suspended its CSTO membership.)")),
    (L("Iqtisod va investitsiya", "Экономика и инвестиции", "Economy and investment"),
     L("Rossiya O'zbekistonning eng yirik savdo sheriklaridan biri (6-mavzudagi 2025 yil ro'yxati). Asosiy sohalar: energetika, neft va "
       "gaz, mashinasozlik, qishloq xo'jaligi mahsulotlari va to'qimachilik eksporti. (Ma'ruzadan tashqari: 2020 yil dekabrda O'zbekiston "
       "Yevroosiyo iqtisodiy ittifoqida kuzatuvchi maqomini oldi; Jizzax viloyatida \"Rosatom\" ishtirokida atom elektr stansiyasi loyihasi "
       "bor.) " + _NB[0],
       "Россия — один из крупнейших торговых партнёров Узбекистана (список 2025 года в теме 6). Основные сферы: энергетика, нефть и газ, "
       "машиностроение, экспорт сельхозпродукции и текстиля. (Вне лекции: в декабре 2020 года Узбекистан получил статус наблюдателя в "
       "Евразийском экономическом союзе; в Джизакской области есть проект АЭС с участием «Росатома».) " + _NB[1],
       "Russia is one of Uzbekistan's largest trade partners (the 2025 list in topic 6). Key fields: energy, oil and gas, engineering, and "
       "exports of farm produce and textiles. (Beyond the lecture: in December 2020 Uzbekistan became an observer in the Eurasian Economic "
       "Union; a nuclear power plant project with Rosatom is under way in Jizzakh region.) " + _NB[2])),
    (L("Mehnat migratsiyasi", "Трудовая миграция", "Labour migration"),
     L("Dastur mehnat migratsiyasini alohida yo'nalish sifatida ko'rsatadi. Rossiya - o'zbek mehnat muhojirlarining asosiy yo'nalishi; "
       "ularning pul o'tkazmalari ko'plab oilalar uchun muhim daromad. Muhim masalalar: muhojirlarning huquqlarini himoya qilish, tashkiliy "
       "(uyushgan) yollash, til va kasb tayyorgarligi. Aniq raqamlar yil sayin o'zgaradi - darsda rasmiy statistikadan olinsin.",
       "Программа выделяет трудовую миграцию в отдельное направление. Россия — главное направление узбекских трудовых мигрантов; их "
       "денежные переводы — важный доход многих семей. Важные вопросы: защита прав мигрантов, организованный набор, языковая и "
       "профессиональная подготовка. Точные цифры меняются из года в год — на занятии брать из официальной статистики.",
       "The programme treats labour migration as a separate topic. Russia is the main destination for Uzbek migrant workers, and their "
       "remittances are an important income for many families. Key issues: protecting migrants' rights, organised recruitment, and language "
       "and job training. Exact numbers change every year; take them from official statistics in class.")),
    (L("Ta'lim, fan, madaniyat", "Образование, наука, культура", "Education, science, culture"),
     L("Gumanitar aloqalar: Rossiya oliy ta'lim muassasalarining O'zbekistondagi filiallari, talabalar almashinuvi, qo'shma ilmiy loyihalar, "
       "madaniyat kunlari. Rus tili millatlararo muloqot vositalaridan biri sifatida keng qo'llaniladi. Ko'p tomonlama maydonlar: MDH, SHHT "
       "(10-mavzu). Talaba vazifasi: munosabatlarning hozirgi holati va istiqbolini ilmiy-tahliliy baholash.",
       "Гуманитарные связи: филиалы российских вузов в Узбекистане, обмен студентами, совместные научные проекты, дни культуры. Русский язык "
       "широко используется как один из языков межнационального общения. Многосторонние площадки: СНГ, ШОС (тема 10). Задача студента — "
       "научно-аналитически оценить нынешнее состояние и перспективы отношений.",
       "Humanitarian ties: branches of Russian universities in Uzbekistan, student exchanges, joint research and culture days. Russian is "
       "widely used as one of the languages of inter-ethnic communication. Multilateral forums: the CIS and the SCO (topic 10). The "
       "student's task is to assess, analytically, the current state and prospects of the relationship.")),
  ],
  sc=[TL([
        EV('1992.03.20', L("Diplomatik munosabatlar", "Дипотношения", "Diplomatic relations"), L("1992 yil 20 martda O'zbekiston va Rossiya Federatsiyasi o'rtasida diplomatik munosabatlar o'rnatildi: ikki mustaqil davlat bir-birini teng huquqli sherik sifatida tan oldi va elchixonalar ochildi.", "20 марта 1992 года Узбекистан и Российская Федерация установили дипломатические отношения: два независимых государства признали друг друга равноправными партнёрами и открыли посольства.", "On 20 March 1992 Uzbekistan and the Russian Federation established diplomatic relations: two independent states recognised each other as equal partners and opened embassies."), '🤝', '#3a86ff'),
        EV('1992.05.30', L("Do'stlik shartnomasi", "Договор о дружбе", "Friendship treaty"), L("1992 yil 30 mayda Toshkentda davlatlararo munosabatlar asoslari, do'stlik va hamkorlik to'g'risidagi shartnoma imzolandi - ikki davlat munosabatlarining huquqiy poydevori: suverenitet, hududiy yaxlitlik va ichki ishlarga aralashmaslikni hurmat qilish.", "30 мая 1992 года в Ташкенте подписан Договор об основах межгосударственных отношений, дружбе и сотрудничестве — правовой фундамент отношений: уважение суверенитета, территориальной целостности и невмешательство во внутренние дела.", "On 30 May 1992 the Treaty on the Foundations of Interstate Relations, Friendship and Cooperation was signed in Tashkent: the legal foundation of the relationship, built on respect for sovereignty, territorial integrity and non-interference."), '📜', '#3a86ff'),
        EV('2004.06.16', L("Strategik hamkorlik", "Стратегическое партнёрство", "Strategic partnership"), L("2004 yil 16 iyunda Strategik sheriklik to'g'risidagi shartnoma imzolandi: siyosat, iqtisod, xavfsizlik va madaniyatda uzoq muddatli hamkorlik, yoqilg'i-energetika va transport loyihalari.", "16 июня 2004 года подписан Договор о стратегическом партнёрстве: долгосрочное сотрудничество в политике, экономике, безопасности и культуре, проекты в энергетике и транспорте.", "On 16 June 2004 the Treaty on Strategic Partnership was signed: long-term cooperation in politics, the economy, security and culture, with energy and transport projects."), '📜', '#c9a227'),
        EV('2005.11.14', L("Ittifoqchilik", "Союзнические отношения", "Allied relations"), L("2005 yil 14 noyabrda Moskvada Ittifoqchilik munosabatlari to'g'risidagi shartnoma imzolandi: tomonlardan biriga tajovuz bo'lsa, o'zaro yordam ko'rsatish va xavfsizlikda yaqin hamkorlik.", "14 ноября 2005 года в Москве подписан Договор о союзнических отношениях: взаимная помощь при агрессии против одной из сторон и тесное сотрудничество в безопасности.", "On 14 November 2005 the Treaty on Allied Relations was signed in Moscow: mutual help if either side is attacked, and close cooperation on security."), '🛡️', '#9b2226'),
        EV('2012.06.04', L("Deklaratsiya", "Декларация", "Declaration"), L("2012 yil 4 iyunda prezidentlar strategik sheriklikni chuqurlashtirish to'g'risidagi deklaratsiyani imzoladi; shu hujjatlar - 2004, 2005 va 2012 yillardagi - bugungi munosabatlarning asosidir.", "4 июня 2012 года президенты подписали Декларацию об углублении стратегического партнёрства; документы 2004, 2005 и 2012 годов — основа нынешних отношений.", "On 4 June 2012 the presidents signed the Declaration on Deepening the Strategic Partnership; the 2004, 2005 and 2012 documents are the basis of today's relations."), '📘', '#c9a227'),
        EV('2020.12', L("YeOII kuzatuvchisi", "Наблюдатель ЕАЭС", "EAEU observer"), L("2020 yil dekabrda O'zbekiston Yevroosiyo iqtisodiy ittifoqida kuzatuvchi maqomini oldi: a'zo bo'lmasdan, ittifoq yig'ilishlarida qatnashish va savdo qoidalari bilan tanishish imkoniyati. (Ma'ruzadan tashqari; o'qituvchi tekshirsin.)", "В декабре 2020 года Узбекистан получил статус наблюдателя в Евразийском экономическом союзе: без членства — участие в заседаниях и знакомство с торговыми правилами. (Вне лекции; учителю проверить.)", "In December 2020 Uzbekistan became an observer of the Eurasian Economic Union: without membership, it takes part in meetings and learns the union's trade rules. (Beyond the lecture; for the teacher to check.)"), '👁️', '#7c5cff'),
      ]),
      MAP('world', [
        ST(L("Ikki mamlakat", "Две страны", "Two countries"), L("Moskva va Toshkent.", "Москва и Ташкент.", "Moscow and Tashkent."), hi={'UZB': '#13a58a', 'RUS': '#3a86ff'},
           pins=[_p(37.62, 55.75, "Moskva", "Москва", "Moscow"), _p(*_TAS, "Toshkent", "Ташкент", "Tashkent")], focus=(60, 50, 0.6)),
        ST(L("Savdo va energiya", "Торговля и энергия", "Trade and energy"), L("Neft, gaz, mashinasozlik; meva-sabzavot va to'qimachilik eksporti.",
           "Нефть, газ, машиностроение; экспорт плодоовощной продукции и текстиля.", "Oil, gas and machinery; exports of fruit, vegetables and textiles."),
           hi={'UZB': '#13a58a', 'RUS': '#3a86ff'}, arcs=[(37.62, 55.75, 69.28, 41.31), (69.28, 41.31, 37.62, 55.75)], focus=(60, 50, 0.6)),
        ST(L("Mehnat migratsiyasi", "Трудовая миграция", "Labour migration"), L("Ishchilar shimolga, pul o'tkazmalari janubga.", "Работники — на север, переводы — на юг.",
           "Workers go north, remittances come south."), hi={'UZB': '#13a58a', 'RUS': '#3a86ff'},
           arcs=[_arc(37.62, 55.75), _arc(30.32, 59.94), _arc(60.6, 56.84), _arc(82.93, 55.03)],
           pins=[_p(30.32, 59.94, "Sankt-Peterburg", "Санкт-Петербург", "St Petersburg"), _p(60.6, 56.84, "Yekaterinburg", "Екатеринбург", "Yekaterinburg"), _p(82.93, 55.03, "Novosibirsk", "Новосибирск", "Novosibirsk")],
           focus=(60, 52, 0.5)),
      ]),
      SCH(nodes=[
        N('uz', L("O'zbekiston", "Узбекистан", "Uzbekistan"), -2.4, 0, '#13a58a', '🇺🇿'),
        N('ru', L("Rossiya", "Россия", "Russia"), 2.4, 0, '#3a86ff', '🏛️'),
        N('pol', L("Siyosat: sheriklik va ittifoqchilik", "Политика: партнёрство и союзничество", "Politics: partnership and alliance"), 0, 2.2, '#c9a227', '📜'),
        N('eco', L("Savdo va investitsiya", "Торговля и инвестиции", "Trade and investment"), 0, 0.8, '#f4a261', '💰'),
        N('mig', L("Mehnat migratsiyasi", "Трудовая миграция", "Labour migration"), 0, -0.6, '#e05d7b', '👷'),
        N('edu', L("Ta'lim, fan, madaniyat", "Образование, наука, культура", "Education, science, culture"), 0, -2.0, '#7c5cff', '🎓'),
      ], links=[('uz', 'pol'), ('ru', 'pol'), ('uz', 'eco'), ('ru', 'eco'), ('uz', 'mig'), ('ru', 'mig'), ('uz', 'edu'), ('ru', 'edu')], st=[
        ST(L("Ikki tomon", "Две стороны", "Two sides"), L("Teng huquqli davlatlar.", "Равноправные государства.", "Equal states."), on=['uz', 'ru']),
        ST(L("Siyosiy asos", "Политическая основа", "The political basis"), L("2004, 2005, 2012 hujjatlari.", "Документы 2004, 2005, 2012 гг.", "The 2004, 2005 and 2012 documents."), on=['uz', 'ru', 'pol']),
        ST(L("Iqtisod va odamlar", "Экономика и люди", "Economy and people"), L("Savdo, investitsiya, migratsiya.", "Торговля, инвестиции, миграция.", "Trade, investment, migration."), on=['uz', 'ru', 'pol', 'eco', 'mig']),
        ST(L("Gumanitar aloqa", "Гуманитарные связи", "Humanitarian ties"), L("Universitet filiallari, almashinuv, madaniyat.", "Филиалы вузов, обмены, культура.", "University branches, exchanges, culture."),
           on=['uz', 'ru', 'pol', 'eco', 'mig', 'edu']),
      ]),
  ],
  quiz=[
    Q(L("O'zbekiston - Rossiya munosabatlari qaysi uch hujjatga tayanadi?", "На какие три документа опираются отношения Узбекистана и России?", "Which three documents underpin Uzbekistan-Russia relations?"),
      [L("Strategik sheriklik shartnomasi, Ittifoqchilik munosabatlari shartnomasi va sheriklikni chuqurlashtirish deklaratsiyasi", "Договор о стратегическом партнёрстве, Договор о союзнических отношениях и Декларация об углублении партнёрства", "The Strategic Partnership Treaty, the Treaty on Allied Relations and the Declaration on deepening partnership"),
       L("NATO nizomi", "Устав НАТО", "The NATO charter"),
       L("Yevropa konstitutsiyasi", "Конституция Европы", "The European constitution"),
       L("Faqat savdo bitimi", "Только торговое соглашение", "A trade deal only")], 0,
      L("Ma'ruza 1: uch hujjat ikki davlat manfaatlariga va mintaqa xavfsizligiga xizmat qiladi.", "Лекция 1: три документа.", "Lecture 1: the three documents serve both countries and regional security.")),
    Q(L("1-ma'ruzaga ko'ra Rossiya O'zbekiston uchun qanday hamkor?", "Каким партнёром для Узбекистана лекция 1 называет Россию?", "What kind of partner does lecture 1 call Russia?"),
      [L("An'anaviy iqtisodiy va harbiy hamkor", "Традиционный экономический и военный партнёр", "A traditional economic and military partner"),
       L("Faqat madaniy hamkor", "Только культурный партнёр", "Only a cultural partner"), L("Raqib", "Соперник", "A rival"), L("Aloqa yo'q", "Связей нет", "No ties")], 0,
      L("Shu bilan birga O'zbekiston muvozanatli siyosat yuritadi.", "При этом Узбекистан ведёт сбалансированную политику.", "Uzbekistan keeps a balanced policy all the same.")),
    Q(L("2012 yil 4 iyunda qanday hujjat imzolangan?", "Какой документ подписан 4 июня 2012 года?", "What was signed on 4 June 2012?"),
      [L("Strategik hamkorlikni chuqurlashtirish to'g'risidagi deklaratsiya", "Декларация об углублении стратегического партнёрства", "A declaration on deepening strategic partnership"),
       L("MDH bitimi", "Соглашение о СНГ", "The CIS agreement"), L("Do'stlik shartnomasi", "Договор о дружбе", "A friendship treaty"), L("Bojxona ittifoqi", "Таможенный союз", "A customs union")], 0,
      L("1-ma'ruza.", "Лекция 1.", "Lecture 1.")),
    Q(L("1-ma'ruzaga ko'ra muvozanatli tashqi siyosatning asosiy qoidasi qaysi?", "Какое главное правило сбалансированной внешней политики называет лекция 1?", "Which main rule of a balanced foreign policy does lecture 1 name?"),
      [L("Harbiy-siyosiy bloklarga qo'shilmaslik va hududda xorijiy harbiy bazalar joylashtirmaslik", "Не вступать в военно-политические блоки и не размещать иностранные военные базы", "Join no military-political blocs and host no foreign military bases"),
       L("Faqat bitta davlat bilan ittifoq tuzish", "Союз только с одним государством", "An alliance with one country only"),
       L("Barcha harbiy bloklarga a'zo bo'lish", "Членство во всех военных блоках", "Membership of every military bloc"),
       L("Tashqi savdodan voz kechish", "Отказ от внешней торговли", "Giving up foreign trade")], 0,
      L("Shu qoida bilan O'zbekiston Rossiya, Xitoy va G'arb bilan bir vaqtda hamkorlik qiladi.", "С этим правилом Узбекистан сотрудничает одновременно с Россией, Китаем и Западом.", "With this rule Uzbekistan works with Russia, China and the West at the same time.")),
  ])

# keep the programme order (glob12 was written last: its lecture text is empty)
TOPICS.sort(key=lambda t: int(t['id'][4:]))

# each scene's look (no look more than twice in the course; app/history/hist_styles.js)
STYLES = styles(TOPICS, {
    # owner 2026-12-24: "NO MAPS EVER AGAIN": cards, a passport, a post office, a jigsaw, a railway route and a cut-open Aral diorama replace the maps
    'glob1': ['study', 'compass', 'board'],     'glob2': ['cards', 'calendar'],     'glob3': ['flights', 'city'],
    'glob4': ['assembly', 'coins'],             'glob5': ['terminal', 'passport'],      'glob6': ['cash', 'passport'],
    'glob7': ['post', 'gallery'],            'glob8': ['loom', 'jars'],           'glob9': ['tea', 'hglass', 'helix'],
    'glob10': ['summit', 'aral'],             'glob11': ['tiles', 'donut'],       'glob12': ['book', 'post', 'bridge'],
    'glob13': ['yurt', 'city', 'stones'],   'glob14': ['freight', 'tree'],        'glob15': ['amudarya', 'bars', 'pillars'],
})

# The long theory for an 80-minute class (owner, 2026-12-28): content/history/th/<id>.py replaces the short one where it exists.
from content.history.th import load as _load_th
for _t in TOPICS:
    _t['th'] = _load_th(_t['id']) or _t['th']
