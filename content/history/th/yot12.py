# Yangi O'zbekiston tarixi, 12-mavzu: lecture "O'zbekistonda yosh avlodni milliy g'urur va vatanparvarlik ruhida tarbiyalash - davlat
# siyosatining ustuvor yo'nalishi". Charts by tools/history/charts.py (y12_huquq, y12_tarbiya). Dates beyond the lecture are well known
# (the state symbols) or flagged for the teacher.
from content.history.base import L, IMG

TH = [
  (L("Dars rejasi (80 daqiqa)", "План занятия (80 минут)", "Class plan (80 minutes)"),
   L("Mavzu: O'zbekistonda yosh avlodni milliy g'urur va vatanparvarlik ruhida tarbiyalash - davlat siyosatining ustuvor yo'nalishi.\n"
     "• 1-savol (15 daqiqa): yoshlar va vatanparvarlik - davlat siyosatining poydevori va huquqiy asoslari.\n"
     "• 2-savol (20 daqiqa): milliy g'ururni shakllantiruvchi omillar: tarixiy xotira, ona tili, davlat ramzlari.\n"
     "• 3-savol (15 daqiqa): amaliy mexanizmlar: ta'lim, harbiy-vatanparvarlik, raqamli makon, ko'ngillilik.\n"
     "• 4-savol (15 daqiqa): Uchinchi Renessans va yoshlarning roli.\n"
     "• Animatsiya va test (15 daqiqa).",
     "Тема: воспитание молодёжи Узбекистана в духе национальной гордости и патриотизма — приоритет государственной политики.\n"
     "• Вопрос 1 (15 минут): молодёжь и патриотизм — основа и правовая база государственной политики.\n"
     "• Вопрос 2 (20 минут): что формирует национальную гордость: историческая память, родной язык, государственные символы.\n"
     "• Вопрос 3 (15 минут): практические механизмы: образование, военно-патриотическое воспитание, цифровое пространство, "
     "волонтёрство.\n"
     "• Вопрос 4 (15 минут): Третий Ренессанс и роль молодёжи.\n"
     "• Анимация и тест (15 минут).",
     "Topic: raising Uzbekistan's young generation in national pride and patriotism, a priority of state policy.\n"
     "• Question 1 (15 minutes): youth and patriotism, the basis and legal ground of state policy.\n"
     "• Question 2 (20 minutes): what builds national pride: historical memory, the native language, the state symbols.\n"
     "• Question 3 (15 minutes): the practical means: schools, military-patriotic education, the digital space, volunteering.\n"
     "• Question 4 (15 minutes): the Third Renaissance and the role of the young.\n"
     "• Animation and test (15 minutes).")),

  (L("Yoshlar - mamlakat kelajagi", "Молодёжь — будущее страны", "The young are the country's future"),
   L("Ma'ruza: har qanday qudratli va mustaqilligini saqlay olgan jamiyat avvalo fuqarolarining, ayniqsa yoshlarning ma'naviy quvvati va "
     "davlatga sadoqatiga tayanadi. Geosiyosat shiddat bilan o'zgarayotgan XXI asrda yoshlar masalasi ikkinchi darajali bo'la olmaydi.\n"
     "• O'zbekiston aholisining 60 foizdan ortig'i - yoshlar (ma'ruza bo'yicha). Shuning uchun bu masala mavsumiy kampaniya emas, milliy "
     "xavfsizlik va barqarorlik omili.\n"
     "• Demografik dividend: mehnatga layoqatli yoshlar ko'p bo'lsa va ular to'g'ri yo'naltirilsa, ular davlatni harakatlantiruvchi eng "
     "kuchli lokomotivga aylanadi; ma'naviy bo'shliq va loqaydlik esa inqirozga olib keladi.\n"
     "• Shu bois yoshlar bilan ishlash davlat taqdiri darajasiga ko'tarildi.\n"
     "Savol: demografik dividend qanday sharoitda foyda, qanday sharoitda xavf bo'ladi?",
     "Лекция: любое сильное общество, сумевшее сохранить независимость, опирается прежде всего на духовную силу и верность государству "
     "своих граждан, особенно молодёжи. В XXI веке, когда геополитика стремительно меняется, вопрос молодёжи не может быть второстепенным.\n"
     "• Более 60 процентов населения Узбекистана — молодёжь (по лекции). Поэтому это не сезонная кампания, а фактор национальной "
     "безопасности и стабильности.\n"
     "• Демографический дивиденд: если трудоспособной молодёжи много и её правильно направить, она становится самым мощным локомотивом "
     "государства; духовная пустота и равнодушие ведут к кризису.\n"
     "• Поэтому работа с молодёжью поднята до уровня судьбы государства.\n"
     "Вопрос: когда демографический дивиденд — выгода, а когда — риск?",
     "The lecture: any strong society that has kept its independence relies first on its citizens', and above all its young people's, "
     "moral strength and loyalty to the state. In the 21st century, with geopolitics changing fast, youth cannot be a second-rank issue.\n"
     "• More than 60 per cent of Uzbekistan's population is young (as the lecture says). So this is not a seasonal campaign but a matter "
     "of national security and stability.\n"
     "• The demographic dividend: many young people of working age, well guided, become the state's most powerful engine; moral emptiness "
     "and indifference lead to crisis.\n"
     "• That is why work with the young has been raised to the level of the state's fate.\n"
     "Question: when is a demographic dividend a gain, and when a risk?")),

  (L("Huquqiy asoslar", "Правовые основы", "The legal base"),
   L("Ma'ruza: so'nggi yillarda yoshlar siyosatining amaliy natijaga yo'naltirilgan huquqiy poydevori yaratildi. Lenta asosiy hujjatlar va imkoniyatlarni yil bo'yicha ko'rsatadi; keyingi slayd ularning mazmunini ochadi.",
     "Лекция: в последние годы создана правовая база молодёжной политики, нацеленная на практический результат. Лента показывает главные документы и возможности по годам; следующий слайд раскрывает их содержание.",
     "The lecture: in recent years a legal base for youth policy, aimed at practical results, has been built. The timeline shows the main documents and opportunities by year; the next slide explains them."),
   IMG("y12_huquq", L("Yoshlar siyosatining huquqiy asoslari, 2016-2023", "Правовые основы молодёжной политики, 2016-2023",
                      "The legal base of youth policy, 2016-2023"), per_lang=True)),

  (L("Hujjatlar mazmuni", "Содержание документов", "What the documents say"),
   L("• Yangi tahrirdagi Konstitutsiya (2023): yoshlarning shaxsiy, siyosiy, iqtisodiy, ijtimoiy va ma'naviy huquqlari davlat majburiyati "
     "sifatida alohida moddada (ma'ruza bo'yicha 79-modda; o'qituvchi tekshirsin) mustahkamlandi.\n"
     "• \"Yoshlarga oid davlat siyosati to'g'risida\"gi Qonun (2016): yosh tadbirkorlik, iqtidorli yoshlarni rag'batlantirish, muhtojlarga "
     "manzilli yordam.\n"
     "• Harbiy-vatanparvarlik tarbiyasi konsepsiyasi (2018): davlat organlari, ta'lim va mahalla hamkorligi.\n"
     "• Yoshlar ishlari agentligi (2020): yoshlar siyosatini yagona tizim bilan yurituvchi vakolatli organ.",
     "• Конституция в новой редакции (2023): личные, политические, экономические, социальные и духовные права молодёжи закреплены в "
     "отдельной статье как обязанность государства (по лекции — статья 79; учителю проверить).\n"
     "• Закон «О государственной молодёжной политике» (2016): молодёжное предпринимательство, таланты, адресная помощь.\n"
     "• Концепция военно-патриотического воспитания (2018): сотрудничество госорганов, образования и махалли.\n"
     "• Агентство по делам молодёжи (2020): уполномоченный орган, ведущий молодёжную политику единой системой.",
     "• The new Constitution (2023): young people's personal, political, economic, social and cultural rights are set out as a duty of "
     "the state in a separate article (article 79, as the lecture says; for the teacher to check).\n"
     "• The Law on State Youth Policy (2016): youth business, rewards for talent, targeted help for those in need.\n"
     "• The Concept of military-patriotic education (2018): state bodies, schools and the mahalla working together.\n"
     "• The Youth Affairs Agency (2020): one body that runs youth policy as a single system.")),

  (L("Amaliy vatanparvarlik", "Практический патриотизм", "Patriotism in practice"),
   L("Ma'ruza: an'anaviy qarashda vatanparvarlik ko'pincha quruq shiorlar, balandparvoz nutqlar va rasmiy anjumanlar bilan cheklanib "
     "qolardi. Zamonaviy tushunchada esa u qog'ozdagi qoida emas.\n"
     "• Vatanparvarlik - har bir yosh insonning Vataniga ichki, samimiy muhabbati, uning yutug'idan quvonishi va muammolarni hal etishga "
     "o'z hissasini qo'shish ehtiyoji; o'z taqdirini Vatan taqdiri bilan bog'liq ko'rish.\n"
     "• Davlat siyosatining maqsadi - balandparvoz gaplar emas, amaliy vatanparvarlik: halol mehnat, chuqur zamonaviy bilim, adolat va "
     "intizom, yuksak mas'uliyat.\n"
     "• Amaliy vatanparvarlik - har bir fuqaroning o'z kasbi, ilmi va harakati bilan mamlakat taraqqiyotiga g'isht qo'yishi.\n"
     "Topshiriq: o'z sohangizda (kiberxavfsizlik, tibbiyot, ta'lim...) amaliy vatanparvarlik qanday ko'rinishini uchta misolda yozing.",
     "Лекция: в традиционном представлении патриотизм часто сводился к пустым лозунгам, громким речам и официальным собраниям. В "
     "современном понимании это не правила на бумаге.\n"
     "• Патриотизм — внутренняя, искренняя любовь каждого молодого человека к Родине, радость её успехам и потребность вносить свой вклад "
     "в решение проблем; видеть свою судьбу связанной с судьбой Родины.\n"
     "• Цель государственной политики — не громкие слова, а практический патриотизм: честный труд, глубокие современные знания, "
     "справедливость и дисциплина, высокая ответственность.\n"
     "• Практический патриотизм — когда каждый гражданин своей профессией, знанием и делом кладёт кирпич в развитие страны.\n"
     "Задание: напишите три примера, как выглядит практический патриотизм в вашей области (кибербезопасность, медицина, образование...).",
     "The lecture: the traditional view often reduced patriotism to empty slogans, grand speeches and official meetings. In the modern "
     "sense it is not rules on paper.\n"
     "• Patriotism is every young person's inner, sincere love for the homeland, joy at its successes and the need to help solve its "
     "problems; seeing one's own fate as bound to the homeland's.\n"
     "• The aim of state policy is not grand words but practical patriotism: honest work, deep modern knowledge, fairness and discipline, "
     "a high sense of responsibility.\n"
     "• Practical patriotism is every citizen laying a brick in the country's progress with their profession, knowledge and deeds.\n"
     "Task: write three examples of practical patriotism in your own field (cybersecurity, medicine, teaching...).")),

  (L("Milliy g'urur nima", "Что такое национальная гордость", "What national pride is"),
   L("Ma'ruza: inson qachon o'z xalqi bilan chin dildan g'ururlana oladi? Qachonki u qanday buyuk madaniyat va boy tarixdan oziqlanayotganini "
     "anglasa. Milliy g'urur - hech qachon boshqa xalqlardan ustun turish, shovinizm yoki millatchilik emas; u o'z tarixi, tili, madaniyati "
     "va qadriyatlarining qadriga yetish, ularni asrash va bu merosga munosib yashashga intilish. O'zligini anglamagan inson har qanday "
     "ma'naviy xuruj oldida ojiz. Diagramma milliy g'ururning uch manbasini va vatanparvarlikni singdirishning to'rt amaliy yo'lini "
     "ko'rsatadi.",
     "Лекция: когда человек может искренне гордиться своим народом? Когда понимает, какой великой культурой и богатой историей он питается. "
     "Национальная гордость — никогда не превосходство над другими народами, не шовинизм и не национализм; это умение ценить свою "
     "историю, язык, культуру и ценности, беречь их и стремиться жить достойно этого наследия. Человек, не осознающий себя, беззащитен перед "
     "любой духовной атакой. Схема показывает три источника национальной гордости и четыре практических пути воспитания патриотизма.",
     "The lecture: when can a person be truly proud of their people? When they understand the great culture and rich history that "
     "nourish them. National pride is never standing above other peoples, chauvinism or nationalism; it is valuing one's history, "
     "language, culture and values, keeping them and trying to live worthy of that legacy. A person unaware of who they are is defenceless "
     "against any moral attack. The diagram shows three sources of national pride and four practical ways to build patriotism."),
   IMG("y12_tarbiya", L("Vatanparvarlik qanday tarbiyalanadi", "Как воспитывается патриотизм", "How patriotism is built"), per_lang=True)),

  (L("Tarixiy xotira", "Историческая память", "Historical memory"),
   L("Ma'ruza: tarixsiz kelajak yo'q. Ajdodlarining jasorati va kashfiyotlaridan bexabar o'sgan yosh yot g'oyalar va manipulyatsiyalar "
     "ta'siriga oson tushadi. Tarixiy xotira - millatning ma'naviy immuniteti.\n"
     "• Shiroq, To'maris, Spitamen, Jaloliddin Manguberdi - el-yurt erki yo'lidagi fidoyilik.\n"
     "• Amir Temur - adolat, qudratli davlatchilik va intizom.\n"
     "• Al-Xorazmiy (algebra), Ibn Sino (\"Tib qonunlari\"), Beruniy, Mirzo Ulug'bek (yulduzlar jadvali) - jahon ilmiga tamal toshi.\n"
     "• Jadidlar - jaholatga qarshi ma'rifat bilan kurash.\n"
     "Ma'ruza xulosasi: \"Men shunday buyuk insonlarning vorisiman, demak, dunyo bilan tenglashishga va bu merosni boyitishga burchliman.\"\n"
     "Savol: \"algoritm\" so'zi qaysi ajdodimiz nomidan kelib chiqqan?",
     "Лекция: без истории нет будущего. Молодой человек, не знающий о мужестве и открытиях предков, легко поддаётся чужим идеям и "
     "манипуляциям. Историческая память — духовный иммунитет народа.\n"
     "• Ширак, Томирис, Спитамен, Джалаладдин Мангуберди — самоотверженность ради свободы страны.\n"
     "• Амир Темур — справедливость, сильная государственность и дисциплина.\n"
     "• Аль-Хорезми (алгебра), Ибн Сина («Канон врачебной науки»), Беруни, Мирзо Улугбек (звёздные таблицы) — краеугольные камни мировой "
     "науки.\n"
     "• Джадиды — борьба просвещением против невежества.\n"
     "Вывод лекции: «Я наследник таких великих людей, значит, обязан стать вровень с миром и приумножить это наследие».\n"
     "Вопрос: от имени какого нашего предка произошло слово «алгоритм»?",
     "The lecture: there is no future without history. A young person who knows nothing of the ancestors' courage and discoveries falls "
     "easily for alien ideas and manipulation. Historical memory is a nation's moral immune system.\n"
     "• Shirak, Tomyris, Spitamenes, Jalal al-Din Manguberdi: devotion to the country's freedom.\n"
     "• Amir Temur: justice, strong statehood and discipline.\n"
     "• Al-Khwarizmi (algebra), Ibn Sina (The Canon of Medicine), al-Biruni, Mirzo Ulugbek (the star tables): cornerstones of world "
     "science.\n"
     "• The Jadids: fighting ignorance with learning.\n"
     "The lecture's conclusion: \"I am the heir of such great people, so I must stand level with the world and enrich this legacy.\"\n"
     "Question: from which of our ancestors' names does the word \"algorithm\" come?")),

  (L("Ona tili va davlat ramzlari", "Родной язык и государственные символы", "The native language and the state symbols"),
   L("Ma'ruza:\n"
     "• Ona tili - millatning ruhi va o'zligini asrovchi muqaddas qadriyat; tillar yo'qolishi bilan millatlar ham o'zligini yo'qotgan. Tilga "
     "hurmat - Vatanga hurmatning amaliy ko'rinishi. O'zbek tiliga 1989 yil 21 oktyabrda davlat tili maqomi berilgan.\n"
     "• Adabiyot, mumtoz san'at (maqom) va xalq og'zaki ijodi yoshlarda g'ururni tabiiy uyg'otadi.\n"
     "• Davlat bayrog'i (1991 yil 18 noyabr), gerbi (1992 yil 2 iyul) va madhiyasi (1992 yil 10 dekabr) - har bir fuqaroning mustaqil "
     "O'zbekiston bilan ma'naviy va huquqiy bog'liqligining oliy ifodasi.\n"
     "• Olimpiada yoki ilmiy sammitda bayroq ko'tarilib, madhiya yangraganda yoshlar qalbidagi g'urur - vatanparvarlikni mustahkamlovchi "
     "unutilmas lahzalar.\n"
     "Topshiriq: bayroqdagi ranglar va 12 yulduz nimani anglatadi? Qonun matnidan toping.",
     "Лекция:\n"
     "• Родной язык — душа народа и святыня, хранящая его самобытность; с исчезновением языков народы теряли себя. Уважение к языку — "
     "практическое проявление уважения к Родине. Узбекский язык получил статус государственного 21 октября 1989 года.\n"
     "• Литература, классическое искусство (макомы) и устное народное творчество естественно пробуждают в молодёжи гордость.\n"
     "• Государственный флаг (18 ноября 1991 года), герб (2 июля 1992 года) и гимн (10 декабря 1992 года) — высшее выражение духовной и "
     "правовой связи каждого гражданина с независимым Узбекистаном.\n"
     "• Гордость, когда на олимпиаде или научном саммите поднимается флаг и звучит гимн, — незабываемые минуты, укрепляющие патриотизм.\n"
     "Задание: что означают цвета флага и 12 звёзд? Найдите в тексте закона.",
     "The lecture:\n"
     "• The native language is the soul of a nation and a sacred value that keeps its identity; when languages died, peoples lost "
     "themselves. Respect for the language is respect for the homeland in practice. Uzbek became the state language on 21 October 1989.\n"
     "• Literature, classical art (maqom) and folk tradition wake pride in the young naturally.\n"
     "• The state flag (18 November 1991), emblem (2 July 1992) and anthem (10 December 1992) are the highest expression of every "
     "citizen's moral and legal bond with independent Uzbekistan.\n"
     "• The pride the young feel when the flag rises and the anthem sounds at an olympiad or a summit are unforgettable moments that "
     "strengthen patriotism.\n"
     "Task: what do the flag's colours and its 12 stars mean? Find it in the text of the law.")),

  (L("Ta'lim va harbiy-vatanparvarlik tarbiyasi", "Образование и военно-патриотическое воспитание", "Schools and military-patriotic education"),
   L("Ma'ruza: bugun yoshlarga faqat ko'rsatma berish emas, ularni jarayonning faol ishtirokchisiga aylantirish kerak.\n"
     "• Ta'lim: maktabgachadan oliy ta'limgacha vatanparvarlik va ma'naviyat tizimli singdiriladi; \"Tarix\", \"Ma'naviyat alifbosi\", "
     "\"Tarbiya\" va gumanitar fanlar tahliliy fikrlash va Vatanga daxldorlikni shakllantiradi. Bilim yodlanadigan nazariya emas, amaliy "
     "ko'nikma bo'lishi kerak.\n"
     "• Armiya - faqat chegarani qo'riqlovchi tuzilma emas, mardlik, intizom va vatanparvarlik maktabi.\n"
     "• \"Vatanparvarlar\" harbiy-sport musobaqalari, harbiylarning maktab va mahalla yoshlari bilan uchrashuvlari, ochiq eshiklar kunlari.\n"
     "• \"Amir Temur izdoshlari\", \"Jaloliddin Manguberdi vorislari\" kabi harakatlar va harbiy yo'naltirilgan sinflar.\n"
     "Savol: harbiy xizmatga hurmatni shakllantirishda eng ta'sirli usul qaysi deb o'ylaysiz?",
     "Лекция: сегодня молодёжи нужно не только давать указания, но и делать её активным участником процесса.\n"
     "• Образование: от дошкольного до высшего патриотизм и духовность прививаются системно; «История», «Азбука духовности», «Воспитание» "
     "и гуманитарные предметы формируют аналитическое мышление и сопричастность Родине. Знания должны быть не заучиваемой теорией, а "
     "практическим навыком.\n"
     "• Армия — не только охрана границ, но и школа мужества, дисциплины и патриотизма.\n"
     "• Военно-спортивные соревнования «Ватанпарварлар», встречи военных с молодёжью школ и махаллей, дни открытых дверей.\n"
     "• Движения «Последователи Амира Темура», «Наследники Джалаладдина Мангуберди» и классы военной направленности.\n"
     "Вопрос: какой способ, по-вашему, лучше всего воспитывает уважение к военной службе?",
     "The lecture: today the young need not only instructions; they must become active participants.\n"
     "• Schools: from kindergarten to university, patriotism and values are taught systematically; History, the ABC of Spirituality, "
     "Upbringing and the humanities build analytical thinking and a sense of belonging. Knowledge must be a practical skill, not theory "
     "learnt by heart.\n"
     "• The army is not only a border guard but a school of courage, discipline and patriotism.\n"
     "• The Vatanparvarlar military-sports contests, soldiers meeting young people in schools and mahallas, open days.\n"
     "• Movements such as Followers of Amir Temur and Heirs of Jalal al-Din Manguberdi, and classes with a military focus.\n"
     "Question: which way do you think builds respect for military service best?")),

  (L("Raqamli makon va ko'ngillilik", "Цифровое пространство и волонтёрство", "The digital space and volunteering"),
   L("Ma'ruza:\n"
     "• Bugungi yoshlar ijtimoiy tarmoqlar va virtual olamda ulg'aymoqda; g'oyaviy tahdidlar, kiberhujumlar va \"ommaviy madaniyat\"ning "
     "salbiy ta'siri ko'pincha internet orqali keladi.\n"
     "• Faqat taqiqlash kutilgan natijani bermaydi: asosiy e'tibor sifatli, jozibador milliy kontentga - videorolik, animatsiya, komiks, "
     "mobil ilova va hujjatli loyihalarga qaratilishi kerak.\n"
     "• Axborotni saralash va media-savodxonlik - g'oyaviy immunitetning eng samarali yo'li.\n"
     "• Ko'ngillilik: ekologik aksiyalar (\"Yashil makon\" umummilliy loyihasi), keksalar va muhtojlarga yordam, obodonlashtirish. Mehnat "
     "orqali singdirilgan vatanparvarlik eng mustahkam vatanparvarlik.\n"
     "Topshiriq: kiberxavfsizlik talabasi sifatida yolg'on xabarni aniqlashning uchta qoidasini yozing.",
     "Лекция:\n"
     "• Сегодняшняя молодёжь растёт в социальных сетях и виртуальном мире; идейные угрозы, кибератаки и негатив «массовой культуры» чаще "
     "всего приходят через интернет.\n"
     "• Одни запреты не дают нужного результата: главное — качественный, привлекательный национальный контент: видеоролики, анимация, "
     "комиксы, мобильные приложения и документальные проекты.\n"
     "• Умение отбирать информацию и медиаграмотность — самый действенный путь идейного иммунитета.\n"
     "• Волонтёрство: экологические акции (общенациональный проект «Яшил макон»), помощь пожилым и нуждающимся, благоустройство. "
     "Патриотизм, привитый трудом, — самый прочный.\n"
     "Задание: как студент кибербезопасности, напишите три правила распознавания ложной новости.",
     "The lecture:\n"
     "• Today's young grow up in social networks and the virtual world; ideological threats, cyberattacks and the harm of \"mass "
     "culture\" mostly arrive through the internet.\n"
     "• Bans alone do not work: the focus must be on good, attractive national content: videos, animation, comics, mobile apps and "
     "documentaries.\n"
     "• Sorting information and media literacy are the most effective ideological immunity.\n"
     "• Volunteering: environmental campaigns (the nationwide Yashil Makon project), helping the elderly and those in need, improving "
     "neighbourhoods. Patriotism learnt through work is the strongest kind.\n"
     "Task: as a cybersecurity student, write three rules for spotting a false news story.")),

  (L("Uchinchi Renessans", "Третий Ренессанс", "The Third Renaissance"),
   L("Ma'ruza: Birinchi (IX-XII asrlar) va Ikkinchi (XIV-XVI asrlar) Renessans poydevorini ilmga chanqoq, jasoratli va teran fikrlaydigan "
     "yoshlar yaratgan. Bugun Yangi O'zbekiston Uchinchi Renessans poydevorini qo'ymoqda.\n"
     "• Imkoniyatlar: oliy ta'limga qamrovning keskin oshishi; xorijiy universitetlarda o'qish uchun \"El-yurt umidi\" jamg'armasi; \"Besh "
     "tashabbus\" olimpiadalari; IT-parklar, startaplar, yoshlar tadbirkorligini qo'llab-quvvatlash.\n"
     "• \"Besh tashabbus\" (2019): yoshlarni san'at va madaniyatga, sportga, kompyuter texnologiyalariga, kitob o'qishga jalb qilish va "
     "xotin-qizlarni ish bilan ta'minlash.\n"
     "• Uchinchi Renessansning asosiy ustuni - zamonaviy bilim, texnologiya va yuksak ma'naviyatni birlashtirgan yosh avlod; ilm va "
     "ma'naviyatsiz yuksalish bo'lmaydi.\n"
     "Savol: siz Uchinchi Renessansga qanday hissa qo'shmoqchisiz?",
     "Лекция: основу Первого (IX-XII века) и Второго (XIV-XVI века) Ренессанса создала молодёжь, жаждавшая знаний, смелая и глубоко "
     "мыслящая. Сегодня Новый Узбекистан закладывает основы Третьего Ренессанса.\n"
     "• Возможности: резкий рост охвата высшим образованием; фонд «Эл-юрт умиди» для учёбы в зарубежных вузах; олимпиады «Пяти "
     "инициатив»; IT-парки, стартапы, поддержка молодёжного предпринимательства.\n"
     "• «Пять инициатив» (2019): вовлечение молодёжи в искусство и культуру, спорт, компьютерные технологии, чтение книг и трудоустройство "
     "женщин.\n"
     "• Главная опора Третьего Ренессанса — молодое поколение, соединяющее современные знания, технологии и высокую духовность; без знаний "
     "и духовности подъёма нет.\n"
     "Вопрос: какой вклад в Третий Ренессанс хотите внести вы?",
     "The lecture: the First (9th-12th centuries) and Second (14th-16th centuries) Renaissances were built by young people hungry for "
     "knowledge, brave and deep-thinking. Today New Uzbekistan is laying the foundations of a Third Renaissance.\n"
     "• Opportunities: a sharp rise in university enrolment; the El-yurt umidi foundation for study abroad; the Five Initiatives "
     "olympiads; IT parks, start-ups and support for young entrepreneurs.\n"
     "• The Five Initiatives (2019): bringing the young to art and culture, sport, computer technology and reading, and jobs for women.\n"
     "• The main pillar of the Third Renaissance is a young generation that unites modern knowledge, technology and high values; without "
     "knowledge and values there is no rise.\n"
     "Question: what do you want to give to the Third Renaissance?")),

  (L("Istiqboldagi vazifalar", "Задачи на будущее", "Tasks ahead"),
   L("Ma'ruza: yosh avlodni milliy g'urur va vatanparvarlik ruhida tarbiyalash - bir martalik kampaniya emas, davlat siyosatining doimiy, "
     "tizimli va eng ustuvor yo'nalishi. Vazifalar:\n"
     "• Formallik va yuzaki tadbirlardan voz kechish: quruq majlislar emas, har bir yoshning qalbiga yetib boradigan samimiy muloqot.\n"
     "• Tashabbus va ijodkorlikni rag'batlantirish: yoshlarning g'oya va loyihalarini tinglash, ularga ishonish, amalga oshirishga "
     "ko'maklashish.\n"
     "• Ilm, professionallik va fidoyilikni birlashtirish: zamonaviy vatanparvar - o'z sohasining professionali, bilimi va kashfiyoti bilan "
     "bayroqni jahonda baland ko'taradigan inson.\n"
     "• Milliy va umuminsoniy qadriyatlar muvozanati: o'zlikni saqlagan holda jahon ilmi, texnologiyalari va tillarini egallash.\n"
     "Xulosa: Vatanning kelajagi bugun auditoriyalarda, maktablarda va oilalarda kamol topayotgan yoshlar qo'lida.",
     "Лекция: воспитание молодёжи в духе национальной гордости и патриотизма — не разовая кампания, а постоянное, системное и главное "
     "направление государственной политики. Задачи:\n"
     "• Отказ от формализма и показных мероприятий: не пустые собрания, а искренний диалог, доходящий до сердца каждого молодого человека.\n"
     "• Поощрение инициативы и творчества: выслушивать идеи и проекты молодёжи, доверять им, помогать их воплощению.\n"
     "• Соединение знаний, профессионализма и самоотверженности: современный патриот — профессионал своего дела, поднимающий флаг страны в "
     "мире своими знаниями и открытиями.\n"
     "• Баланс национальных и общечеловеческих ценностей: сохраняя себя, овладевать мировой наукой, технологиями и языками.\n"
     "Вывод: будущее Родины — в руках молодёжи, которая растёт сегодня в аудиториях, школах и семьях.",
     "The lecture: raising the young in national pride and patriotism is not a one-off campaign but a constant, systematic and top "
     "priority of state policy. The tasks:\n"
     "• Drop formality and show events: not empty meetings but sincere dialogue that reaches every young person's heart.\n"
     "• Encourage initiative and creativity: listen to young people's ideas and projects, trust them, help make them real.\n"
     "• Unite knowledge, professionalism and devotion: the modern patriot is a professional who raises the flag in the world with their "
     "knowledge and discoveries.\n"
     "• Balance national and universal values: keep your identity while mastering world science, technology and languages.\n"
     "Conclusion: the homeland's future is in the hands of the young growing up today in lecture halls, schools and families.")),

  (L("Mustahkamlash uchun savol va topshiriqlar", "Вопросы и задания для закрепления", "Review questions and tasks"),
   L("• Nega yoshlar masalasi milliy xavfsizlik masalasi deb qaraladi?\n"
     "• Yoshlar siyosatining qaysi huquqiy hujjatlarini bilasiz?\n"
     "• \"Amaliy vatanparvarlik\" va \"quruq shior\" o'rtasidagi farq nima?\n"
     "• Milliy g'urur nega millatchilik emas?\n"
     "• Milliy g'ururning uch manbasini ayting.\n"
     "• Davlat bayrog'i, gerbi va madhiyasi qachon qabul qilingan?\n"
     "• Raqamli makonda yoshlarni qanday himoya qilish mumkin?\n"
     "• \"Besh tashabbus\" nimalardan iborat?\n"
     "• Topshiriq: Uchinchi Renessansga o'z hissangiz haqida bir sahifalik reja yozing.",
     "• Почему вопрос молодёжи рассматривается как вопрос национальной безопасности?\n"
     "• Какие правовые документы молодёжной политики вы знаете?\n"
     "• Чем «практический патриотизм» отличается от «пустого лозунга»?\n"
     "• Почему национальная гордость — не национализм?\n"
     "• Назовите три источника национальной гордости.\n"
     "• Когда приняты государственный флаг, герб и гимн?\n"
     "• Как защитить молодёжь в цифровом пространстве?\n"
     "• Из чего состоят «Пять инициатив»?\n"
     "• Задание: напишите одностраничный план своего вклада в Третий Ренессанс.",
     "• Why is youth treated as a matter of national security?\n"
     "• Which legal documents of youth policy do you know?\n"
     "• How does \"practical patriotism\" differ from an \"empty slogan\"?\n"
     "• Why is national pride not nationalism?\n"
     "• Name the three sources of national pride.\n"
     "• When were the state flag, emblem and anthem adopted?\n"
     "• How can the young be protected in the digital space?\n"
     "• What are the Five Initiatives?\n"
     "• Task: write a one-page plan of your own contribution to the Third Renaissance.")),
]
