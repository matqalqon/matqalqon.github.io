# Globallashuv, 14-mavzu: lecture "14-mavzu. Yangi O'zbekiston va turkiy dunyo mamlakatlari hamkorligi" (the OTS's three pillars and
# the "Turkic World Vision 2040"). The chart of what each economy brings is drawn from the lecture by tools/history/charts.py.
from content.history.base import L, IMG

TH = [
  (L("Dars rejasi (80 daqiqa)", "План занятия (80 минут)", "Class plan (80 minutes)"),
   L("Mavzu: TDT doirasidagi hamkorlik va \"Turkiy dunyo qarashlari - 2040\".\n"
     "• 1-savol (40 daqiqa): TDT doirasida iqtisodiy-sarmoyaviy, transport-logistika va madaniy-gumanitar hamkorlikning rivojlanishi.\n"
     "• 2-savol (25 daqiqa): Yangi O'zbekistonning turkiy integratsiyani chuqurlashtirishdagi tashabbuslari va 2040 strategiyasi.\n"
     "• Animatsiya va test (15 daqiqa).\n"
     "Tayanch iboralar: TURKSOY, TurkPA, Oqsoqollar kengashi, \"O'rta koridor\", raqamli transformatsiya, turkiy madaniyat, turkiy dunyo, "
     "pragmatizm.",
     "Тема: сотрудничество в рамках ОТГ и «Видение тюркского мира — 2040».\n"
     "• Вопрос 1 (40 минут): развитие экономико-инвестиционного, транспортно-логистического и культурно-гуманитарного сотрудничества в "
     "ОТГ.\n"
     "• Вопрос 2 (25 минут): инициативы Нового Узбекистана по углублению тюркской интеграции и стратегия 2040.\n"
     "• Анимация и тест (15 минут).\n"
     "Ключевые слова: ТЮРКСОЙ, ТюркПА, Совет старейшин, «Средний коридор», цифровая трансформация, тюркская культура, тюркский мир, "
     "прагматизм.",
     "Topic: cooperation within the OTS and the \"Turkic World Vision 2040\".\n"
     "• Question 1 (40 minutes): how economic and investment, transport and logistics, and cultural and humanitarian cooperation grew "
     "in the OTS.\n"
     "• Question 2 (25 minutes): New Uzbekistan's initiatives to deepen Turkic integration, and the 2040 strategy.\n"
     "• Animation and test (15 minutes).\n"
     "Key terms: TURKSOY, TurkPA, the Council of Elders, the \"Middle Corridor\", digital transformation, Turkic culture, the Turkic "
     "world, pragmatism.")),

  (L("Uch ustun", "Три опоры", "Three pillars"),
   L("Ma'ruza: TDT bugun shunchaki siyosiy maslahat maydoni emas, o'z iqtisodiy, logistik va madaniy infratuzilmasiga ega yirik "
     "integratsion markaz. Hamkorlikni uch ustunga ajratib tahlil qilish real holatni ko'rsatadi:\n"
     "• iqtisodiy-sarmoyaviy - savdo, qo'shma korxonalar, yagona \"turkiy brend\" ostida jahon bozorida raqobat;\n"
     "• transport-logistika - yo'laklar, portlar, bojxona;\n"
     "• madaniy-gumanitar - ta'lim, fan, turizm, media.\n"
     "Ma'ruza baholashi: a'zolar o'rtasidagi savdo yildan-yilga o'smoqda, lekin mavjud salohiyatning atigi 20 - 25% ini tashkil etadi - "
     "integratsiya uchun ulkan zaxira bor.\n"
     "Savol: qaysi ustun sizningcha eng muhim va nega? Bir misol keltiring.",
     "Лекция: ОТГ сегодня не просто площадка политических консультаций, а крупный интеграционный центр со своей экономической, "
     "логистической и культурной инфраструктурой. Разбор по трём опорам показывает реальное положение:\n"
     "• экономико-инвестиционная — торговля, совместные предприятия, конкуренция на мировых рынках под единым «тюркским брендом»;\n"
     "• транспортно-логистическая — коридоры, порты, таможня;\n"
     "• культурно-гуманитарная — образование, наука, туризм, медиа.\n"
     "Оценка лекции: торговля между членами растёт из года в год, но составляет лишь 20–25% имеющегося потенциала — для интеграции есть "
     "огромный резерв.\n"
     "Вопрос: какая опора, по-вашему, важнее всего и почему? Приведите пример.",
     "The lecture: the OTS today is not just a forum for political consultation but a large integration centre with its own economic, "
     "logistic and cultural infrastructure. Taking cooperation pillar by pillar shows the real picture:\n"
     "• economy and investment: trade, joint ventures, competing on world markets under one \"Turkic brand\";\n"
     "• transport and logistics: corridors, ports, customs;\n"
     "• culture and the humanitarian field: education, science, tourism, the media.\n"
     "The lecture's estimate: trade among the members grows year by year but is only 20–25% of what it could be, so integration has a "
     "huge reserve.\n"
     "Question: which pillar matters most, in your view, and why? Give an example.")),

  (L("Turkiy investitsiya fondi", "Тюркский инвестиционный фонд", "The Turkic Investment Fund"),
   L("Ma'ruza:\n"
     "• Iqtisodiy hamkorlikning eng muhim instituti - Istanbuldagi Turkiy investitsiya fondi (TIF). Vazifalari: a'zolar iqtisodiyotiga "
     "to'g'ridan-to'g'ri investitsiya jalb qilish, qo'shma loyihalarni moliyalash, kichik va o'rta biznesni qo'llab-quvvatlash.\n"
     "• O'zbekiston uchun TIF - sanoat zonalari, to'qimachilik, oziq-ovqat va qayta tiklanuvchi energetikaga turkiy kapitalni jalb "
     "qilishda \"moliyaviy ko'prik\".\n"
     "• Investitsiya loyihalarini sug'urtalash va kafolatlash mexanizmlari tadbirkorlar ishonchini oshirmoqda.\n"
     "• 13-mavzudan: besh davlat har biri 100 mln dollar kiritdi; 2025 yil fevralda kapital 600 mln dollarga yetdi.\n"
     "Topshiriq: O'zbekistondagi qaysi sohaga siz TIF pulini yo'naltirgan bo'lardingiz? Ikki dalil keltiring.",
     "Лекция:\n"
     "• Важнейший институт экономического сотрудничества — Тюркский инвестиционный фонд (ТИФ) в Стамбуле. Задачи: привлекать прямые "
     "инвестиции в экономики членов, финансировать совместные проекты, поддерживать малый и средний бизнес.\n"
     "• Для Узбекистана ТИФ — «финансовый мост» для привлечения тюркского капитала в промышленные зоны, текстиль, пищевую отрасль и "
     "возобновляемую энергетику.\n"
     "• Механизмы страхования и гарантирования инвестпроектов повышают доверие предпринимателей.\n"
     "• Из темы 13: пять стран вложили по 100 млн долларов; в феврале 2025 года капитал достиг 600 млн долларов.\n"
     "Задание: в какую отрасль Узбекистана вы направили бы деньги ТИФ? Приведите два довода.",
     "The lecture:\n"
     "• The most important institution of economic cooperation is the Turkic Investment Fund (TIF) in Istanbul. Its tasks: draw direct "
     "investment into the members' economies, finance joint projects, support small and medium business.\n"
     "• For Uzbekistan the TIF is a \"financial bridge\" bringing Turkic capital into industrial zones, textiles, food and renewable "
     "energy.\n"
     "• Insurance and guarantee schemes for investment projects raise business confidence.\n"
     "• From topic 13: five states put in 100 million dollars each; in February 2025 the capital reached 600 million dollars.\n"
     "Task: which field in Uzbekistan would you send TIF money to? Give two reasons.")),

  (L("Sanoat kooperatsiyasi", "Промышленная кооперация", "Industrial cooperation"),
   L("Ma'ruza: TDTda \"Erkin savdo hududi\" va \"Soddalashtirilgan bojxona yo'laklari\" konsepsiyalari ustida ish olib borilmoqda. Har bir "
     "davlatning ixtisoslashuvi bir-birini to'ldiradi - chizmaga qarang. O'zbekiston bu zanjirda \"ishlab chiqarish va logistika xabi\". "
     "Misol: Qozog'iston donini va go'shtini O'zbekistonda qayta ishlab, Turkiya orqali Yevropaga eksport qilish. Raqamli iqtisodiyot: "
     "\"Turkiy dunyoning raqamli makoni\" dasturi; Qozog'istonning \"Astana Hub\", Turkiyaning \"Technopark\"lari va O'zbekistonning "
     "\"IT Park\"lari o'rtasida to'g'ridan-to'g'ri hamkorlik.",
     "Лекция: в ОТГ ведётся работа над концепциями «Зоны свободной торговли» и «Упрощённых таможенных коридоров». Специализации стран "
     "дополняют друг друга — смотрите схему. Узбекистан в этой цепи — «хаб производства и логистики». Пример: переработка казахстанского "
     "зерна и мяса в Узбекистане и экспорт через Турцию в Европу. Цифровая экономика: программа «Цифровое пространство тюркского мира»; "
     "прямое сотрудничество «Astana Hub» Казахстана, «Технопарков» Турции и «IT Park» Узбекистана.",
     "The lecture: the OTS is working on a \"Free Trade Area\" and \"Simplified Customs Corridors\". Each country's specialisation "
     "complements the others: see the chart. In this chain Uzbekistan is a \"production and logistics hub\". Example: processing "
     "Kazakh grain and meat in Uzbekistan and exporting through Turkey to Europe. The digital economy: a \"Digital Space of the Turkic "
     "World\" programme, and direct ties between Kazakhstan's Astana Hub, Turkey's Technoparks and Uzbekistan's IT Park."),
   IMG("g14_soha", L("Ma'ruza asosida chizilgan: har bir iqtisodiyot nimani olib keladi",
                     "Построено по лекции: что даёт каждая экономика",
                     "Drawn from the lecture: what each economy brings"), per_lang=True)),

  (L("Transport: \"O'rta koridor\"", "Транспорт: «Средний коридор»", "Transport: the \"Middle Corridor\""),
   L("Ma'ruza:\n"
     "• Transport va logistika - TDTning iqtisodiy va geosiyosiy xavfsizligi omili. An'anaviy shimoliy va janubiy yo'nalishlarda xavf "
     "ortgani \"O'rta koridor\" (Transkaspiy xalqaro transport yo'lagi) ahamiyatini keskin oshirdi.\n"
     "• Xitoydan Yevropaga eng xavfsiz va tez yo'l O'zbekistonni \"quruqlikdagi orol\"dan \"global tranzit markazi\"ga aylantirmoqda.\n"
     "• O'zbekiston tashabbusi bilan Qozog'iston, Turkmaniston va Ozarbayjon bilan uch tomonlama transport kelishuvlari imzolandi.\n"
     "• Termiz - Mozori Sharif - Kobul - Peshovar temir yo'li turkiy dunyoni Janubiy Osiyo bozori bilan bog'laydi; 15-mavzuga ko'ra yuk "
     "tashish vaqti 35 - 40 kundan 8 - 10 kunga tushadi.\n"
     "• Xitoy - Qirg'iziston - O'zbekiston temir yo'li O'rta koridor bilan tutashib, Yevroosiyo logistika xaritasini o'zgartiradi.\n"
     "Topshiriq: xaritada Xitoydan Yevropaga uch yo'lni (shimoliy, O'rta, janubiy) chizing.",
     "Лекция:\n"
     "• Транспорт и логистика — фактор экономической и геополитической безопасности ОТГ. Рост рисков на традиционных северном и южном "
     "направлениях резко повысил значение «Среднего коридора» (Транскаспийского международного транспортного маршрута).\n"
     "• Самый безопасный и быстрый путь из Китая в Европу превращает Узбекистан из «острова на суше» в «глобальный транзитный центр».\n"
     "• По инициативе Узбекистана подписаны трёхсторонние транспортные соглашения с Казахстаном, Туркменистаном и Азербайджаном.\n"
     "• Железная дорога Термез — Мазари-Шариф — Кабул — Пешавар свяжет тюркский мир с рынком Южной Азии; по теме 15, время доставки "
     "грузов сократится с 35–40 до 8–10 дней.\n"
     "• Железная дорога Китай — Кыргызстан — Узбекистан, соединившись со Средним коридором, изменит логистическую карту Евразии.\n"
     "Задание: нарисуйте на карте три пути из Китая в Европу (северный, Средний, южный).",
     "The lecture:\n"
     "• Transport and logistics are a factor of the OTS's economic and geopolitical security. Rising risks on the traditional northern "
     "and southern routes sharply raised the value of the \"Middle Corridor\" (the Trans-Caspian International Transport Route).\n"
     "• The safest and fastest road from China to Europe is turning Uzbekistan from \"an island on land\" into \"a global transit "
     "centre\".\n"
     "• On Uzbekistan's initiative, three-way transport agreements were signed with Kazakhstan, Turkmenistan and Azerbaijan.\n"
     "• The Termez – Mazar-i-Sharif – Kabul – Peshawar railway will link the Turkic world with the South Asian market; by topic 15, "
     "freight time falls from 35–40 days to 8–10.\n"
     "• The China – Kyrgyzstan – Uzbekistan railway, joined to the Middle Corridor, will change the logistics map of Eurasia.\n"
     "Task: draw three routes from China to Europe on a map (northern, Middle, southern).")),

  (L("Logistikani raqamlashtirish", "Цифровизация логистики", "Digital logistics"),
   L("Ma'ruza:\n"
     "• Eng dolzarb yo'nalish - chegara va bojxona tartiblarini soddalashtirish.\n"
     "• TDTda qo'shma ishchi guruhlar: \"yagona transport yo'l xati\" (SMGS/CIM) tizimi, Kaspiy dengizidagi parom terminallarini "
     "kengaytirish, \"yashil koridorlar\".\n"
     "• Buxoro va Navoiy viloyatlaridagi \"quruq portlar\" (dry ports) turkiy davlatlar yuklarini saralash va Yevropaga jo'natishda "
     "tugun vazifasini o'tamoqda.\n"
     "• Transkaspiy optik-tola aloqa tarmoqlari raqamli bog'liqlikni ta'minlaydi - tijorat uchun ham, davlatlararo xavfsizlik va "
     "boshqaruv tizimlarining uzluksiz ishlashi uchun ham.\n"
     "Savol: \"quruq port\" nima va dengizi yo'q O'zbekistonga u nega kerak?",
     "Лекция:\n"
     "• Самое актуальное направление — упрощение пограничных и таможенных процедур.\n"
     "• Совместные рабочие группы ОТГ: система «единой транспортной накладной» (СМГС/ЦИМ), расширение паромных терминалов на Каспии, "
     "«зелёные коридоры».\n"
     "• «Сухие порты» (dry ports) в Бухарской и Навоийской областях служат узлами сортировки грузов тюркских стран и отправки в Европу.\n"
     "• Транскаспийские волоконно-оптические линии обеспечивают цифровую связность — и для торговли, и для бесперебойной работы систем "
     "межгосударственной безопасности и управления.\n"
     "Вопрос: что такое «сухой порт» и зачем он Узбекистану, у которого нет моря?",
     "The lecture:\n"
     "• The most pressing task is to simplify border and customs procedures.\n"
     "• Joint OTS working groups: a \"single transport waybill\" (SMGS/CIM) system, bigger ferry terminals on the Caspian, and \"green "
     "corridors\".\n"
     "• \"Dry ports\" in Bukhara and Navoi regions serve as hubs for sorting Turkic states' freight and sending it on to Europe.\n"
     "• Trans-Caspian fibre-optic lines give digital links, for trade and for the steady working of interstate security and "
     "government systems.\n"
     "Question: what is a \"dry port\", and why does landlocked Uzbekistan need one?")),

  (L("Madaniy-gumanitar hamkorlik", "Культурно-гуманитарное сотрудничество", "Culture and education"),
   L("Ma'ruza: madaniy va ma'naviy yaqinlik siyosiy va iqtisodiy integratsiyaning poydevori.\n"
     "• Ta'lim: Turkiy akademiya (Ostona) \"Umumturkiy tarix\", \"Umumturkiy adabiyot\", \"Umumturkiy geografiya\" darsliklarini yaratdi.\n"
     "• Turkiy davlatlar universitetlari assotsiatsiyasi doirasida talaba va o'qituvchilar almashinuvi; \"Turkiy dunyo talabasi\" dasturida "
     "diplomlarni o'zaro tan olish va qo'shma ta'lim dasturlari ishlab chiqilmoqda.\n"
     "• Turizm va \"Tabarruk ziyorat\": Turkiston, Buxoro, Samarqand, Xiva, Yassaviy maqbarasi atrofida yagona turistik yo'nalishlar.\n"
     "• 2026 yilda Andijon \"Turkiy dunyoning madaniyat poytaxti\" (2019 yilda Xiva shu maqomni olgan, 13-mavzu).\n"
     "• Media: axborot agentliklari va telekanallar memorandumlari, qo'shma hujjatli filmlar, seriallar - \"xalq diplomatiyasi\".\n"
     "Topshiriq: \"Tabarruk ziyorat\" uchun 3 kunlik yo'nalish tuzing.",
     "Лекция: культурная и духовная близость — фундамент политической и экономической интеграции.\n"
     "• Образование: Тюркская академия (Астана) создала учебники «Общетюркская история», «Общетюркская литература», «Общетюркская "
     "география».\n"
     "• Обмен студентами и преподавателями в Ассоциации университетов тюркских государств; в программе «Студент тюркского мира» "
     "готовятся взаимное признание дипломов и совместные программы.\n"
     "• Туризм и «Табаррук зиёрат»: единые маршруты вокруг Туркестана, Бухары, Самарканда, Хивы, мавзолея Яссави.\n"
     "• В 2026 году Андижан — «культурная столица тюркского мира» (в 2019 году этот статус получила Хива, тема 13).\n"
     "• Медиа: меморандумы информагентств и телеканалов, совместные документальные фильмы, сериалы — «народная дипломатия».\n"
     "Задание: составьте трёхдневный маршрут «Табаррук зиёрат».",
     "The lecture: cultural and spiritual closeness is the foundation of political and economic integration.\n"
     "• Education: the Turkic Academy (Astana) produced the textbooks \"Common Turkic History\", \"Common Turkic Literature\" and "
     "\"Common Turkic Geography\".\n"
     "• Student and teacher exchanges in the Association of Universities of Turkic States; the \"Turkic World Student\" programme is "
     "working on mutual recognition of diplomas and joint programmes.\n"
     "• Tourism and \"Tabarruk Ziyorat\" (sacred pilgrimage): shared routes around Turkistan, Bukhara, Samarkand, Khiva and the "
     "Yasawi mausoleum.\n"
     "• In 2026 Andijan is the \"cultural capital of the Turkic world\" (Khiva held the title in 2019, topic 13).\n"
     "• The media: memoranda between news agencies and TV channels, joint documentaries and series, \"people's diplomacy\".\n"
     "Task: plan a three-day \"Tabarruk Ziyorat\" route.")),

  (L("Ekologiya, oziq-ovqat, xavfsizlik", "Экология, продовольствие, безопасность", "Ecology, food, security"),
   L("Ma'ruza: O'zbekiston tashabbuslari bir-biriga bog'liq ustunlarga tayanadi:\n"
     "• Ekologiya va \"yashil energetika\": Orol fojiasi birdamlik talab qiladi; TDTning \"Yashil energiya va ekologik barqarorlik\" "
     "dasturlari; Navoiy, Buxoro, Qashqadaryo va Jizzaxdagi quyosh va shamol stansiyalarida Turkiya va Ozarbayjon kompaniyalari "
     "qatnashmoqda. Suv: tomchilatib va yomg'irlatib sug'orish, transchegaraviy daryolar, gidrometeorologik ma'lumot almashish.\n"
     "• Oziq-ovqat xavfsizligi: \"Turkiy dunyoning oziq-ovqat xavfsizligi kafolati\" tizimi; agrotexnoparklar, issiqxonalar, saqlash "
     "markazlari; bojxona to'siqlarini olib tashlash, \"yashil yo'laklar\", fitosanitariya standartlarini muvofiqlashtirish.\n"
     "• Xavfsizlik: terrorizm, ekstremizm, odam savdosi va uyushgan jinoyatchilikka qarshi birgalikdagi tizim; mudofaa vazirliklari va "
     "maxsus xizmatlar o'rtasida ma'lumot almashish; kiberxurujlarga qarshi qo'shma markazlar.\n"
     "• \"Inson omili\": Yoshlar parlamentlari, Ayollar forumlari, ilmiy va sport musobaqalari.\n"
     "Savol: suv tanqisligi qanday qilib narxlarga ta'sir qiladi? Zanjirni chizing.",
     "Лекция: инициативы Узбекистана опираются на связанные между собой опоры:\n"
     "• Экология и «зелёная энергетика»: трагедия Арала требует солидарности; программы ОТГ «Зелёная энергия и экологическая "
     "устойчивость»; в солнечных и ветровых станциях Навоийской, Бухарской, Кашкадарьинской и Джизакской областей участвуют компании "
     "Турции и Азербайджана. Вода: капельное и дождевальное орошение, трансграничные реки, обмен гидрометеоданными.\n"
     "• Продовольственная безопасность: система «гарантий продовольственной безопасности тюркского мира»; агротехнопарки, теплицы, "
     "центры хранения; снятие таможенных барьеров, «зелёные коридоры», согласование фитосанитарных стандартов.\n"
     "• Безопасность: общая система борьбы с терроризмом, экстремизмом, торговлей людьми и организованной преступностью; обмен "
     "информацией между министерствами обороны и спецслужбами; совместные центры против кибератак.\n"
     "• «Человеческий фактор»: молодёжные парламенты, женские форумы, научные и спортивные состязания.\n"
     "Вопрос: как нехватка воды влияет на цены? Нарисуйте цепочку.",
     "The lecture: Uzbekistan's initiatives rest on linked pillars:\n"
     "• Ecology and \"green energy\": the Aral disaster calls for solidarity; the OTS's \"Green Energy and Environmental "
     "Sustainability\" programmes; Turkish and Azerbaijani companies take part in solar and wind plants in Navoi, Bukhara, Kashkadarya "
     "and Jizzakh. Water: drip and sprinkler irrigation, cross-border rivers, sharing weather and water data.\n"
     "• Food security: a \"Turkic world food security guarantee\" system; agro-technoparks, greenhouses, storage centres; removing "
     "customs barriers, \"green lanes\", aligning plant-health standards.\n"
     "• Security: a joint system against terrorism, extremism, human trafficking and organised crime; information sharing between "
     "defence ministries and special services; joint centres against cyberattacks.\n"
     "• The \"human factor\": youth parliaments, women's forums, science and sports contests.\n"
     "Question: how does water shortage reach prices? Draw the chain.")),

  (L("\"Turkiy dunyo qarashlari - 2040\"", "«Видение тюркского мира — 2040»", "\"Turkic World Vision 2040\""),
   L("Ma'ruza:\n"
     "• Hujjat 2021 yilgi Istanbul sammitida qabul qilingan: turkiy davlatlarning keyingi ikki o'n yillikda mustaqil geosiyosiy va "
     "geoiqtisodiy qutbga aylanishi uchun uzoq muddatli dasturilamal. O'zbekiston uni ishlab chiqish va amalga oshirishda markaziy o'rinda.\n"
     "• Siyosat: BMT, Yevropa Ittifoqi, ShHT kabi tuzilmalarda yagona pozitsiya; O'zbekiston Afg'oniston, Eron, Markaziy va Janubiy Osiyo "
     "bilan munosabatlarda \"muvozanatlashtiruvchi va murosachi\" (mediator).\n"
     "• Iqtisod: 2040 yilga yagona raqamli bozor, yagona to'lov va moliya tizimlari, erkin savdo hududi. O'zbekiston - Markaziy Osiyodagi "
     "eng yirik iste'mol bozori va yosh mehnat resurslari.\n"
     "• Gumanitar: yagona ta'lim, fan va madaniy makon; Samarqand, Buxoro, Xiva, Toshkent - turkiy dunyo ilmiy elitasining muloqot "
     "markazlari.\n"
     "• Xulosa: O'zbekiston 2040 strategiyasini \"O'zbekiston - 2030\" strategiyasi bilan bog'lagan.",
     "Лекция:\n"
     "• Документ принят на Стамбульском саммите 2021 года: долгосрочная программа превращения тюркских государств в независимый "
     "геополитический и геоэкономический полюс в ближайшие два десятилетия. Узбекистан занимает центральное место в его разработке и "
     "выполнении.\n"
     "• Политика: единая позиция в ООН, Евросоюзе, ШОС; Узбекистан — «балансир и посредник» (медиатор) в отношениях с Афганистаном, "
     "Ираном, Центральной и Южной Азией.\n"
     "• Экономика: к 2040 году единый цифровой рынок, единые платёжные и финансовые системы, зона свободной торговли. Узбекистан — "
     "крупнейший потребительский рынок Центральной Азии и молодые трудовые ресурсы.\n"
     "• Гуманитарная сфера: единое пространство образования, науки и культуры; Самарканд, Бухара, Хива, Ташкент — центры общения "
     "научной элиты тюркского мира.\n"
     "• Вывод: Узбекистан связал стратегию 2040 со стратегией «Узбекистан — 2030».",
     "The lecture:\n"
     "• The document was adopted at the 2021 Istanbul summit: a long-term programme for the Turkic states to become an independent "
     "geopolitical and geo-economic pole in the next two decades. Uzbekistan is central to drafting and carrying it out.\n"
     "• Politics: one position in the UN, the EU and the SCO; Uzbekistan as \"balancer and mediator\" in relations with Afghanistan, "
     "Iran, and Central and South Asia.\n"
     "• Economy: by 2040 a single digital market, single payment and financial systems and a free trade area. Uzbekistan is Central "
     "Asia's largest consumer market, with a young workforce.\n"
     "• Humanitarian: one space for education, science and culture; Samarkand, Bukhara, Khiva and Tashkent as meeting places of the "
     "Turkic world's scholars.\n"
     "• Conclusion: Uzbekistan has tied the 2040 strategy to its \"Uzbekistan 2030\" strategy.")),

  (L("Nazorat va muhokama savollari", "Вопросы для контроля и обсуждения", "Review and discussion questions"),
   L("Ma'ruzadagi savollar:\n"
     "• \"Turkiy dunyo qarashlari - 2040\" strategiyasi qanday hujjat?\n"
     "• \"O'rta koridor\" (Transkaspiy xalqaro transport yo'lagi) loyihasining ahamiyati?\n"
     "• Uch fundamental ustun - iqtisodiy-sarmoyaviy, transport-logistika va madaniy-gumanitar yo'nalishlar haqida fikringiz?\n"
     "• Madaniy-gumanitar hamkorlik haqida ma'lumot bering.\n"
     "• Logistika infratuzilmasini raqamlashtirish uchun nimalar qilindi?\n"
     "• Strategiyaning asosiy yo'nalishlarida O'zbekistonning o'rni qanday?\n"
     "• Sanoat kooperatsiyasi va erkin savdo masalasi?\n"
     "• Turkiy investitsiya fondining O'zbekistonga investitsiya jalb qilishdagi mexanizmlari va afzalliklari?",
     "Вопросы лекции:\n"
     "• Что за документ — стратегия «Видение тюркского мира — 2040»?\n"
     "• В чём значение проекта «Средний коридор» (Транскаспийского международного транспортного маршрута)?\n"
     "• Ваше мнение о трёх опорах — экономико-инвестиционной, транспортно-логистической и культурно-гуманитарной?\n"
     "• Расскажите о культурно-гуманитарном сотрудничестве.\n"
     "• Что сделано для цифровизации логистической инфраструктуры?\n"
     "• Какова роль Узбекистана в главных направлениях стратегии?\n"
     "• Промышленная кооперация и свободная торговля?\n"
     "• Механизмы и преимущества Тюркского инвестиционного фонда в привлечении инвестиций в Узбекистан?",
     "The lecture's questions:\n"
     "• What kind of document is the \"Turkic World Vision 2040\"?\n"
     "• Why does the \"Middle Corridor\" (Trans-Caspian International Transport Route) matter?\n"
     "• What do you think of the three pillars: economy and investment, transport and logistics, culture and the humanitarian field?\n"
     "• Describe cultural and humanitarian cooperation.\n"
     "• What has been done to digitise the logistics infrastructure?\n"
     "• What is Uzbekistan's role in the strategy's main lines?\n"
     "• Industrial cooperation and free trade?\n"
     "• How does the Turkic Investment Fund draw investment into Uzbekistan, and what are its advantages?")),
]
