# Globallashuv, 3-mavzu: lecture "3 GLOBAL MAV" and the presentation "3_mavzu_GLOB.pptx" (owner's teacher), with its pictures.
from content.history.base import L, IMG

TP = ("O'qituvchi taqdimotidan", "Из презентации преподавателя", "From the teacher's presentation")


def cap(uz, ru, en):
    return L(f"{TP[0]}: {uz}", f"{TP[1]}: {ru}", f"{TP[2]}: {en}")


TH = [
  (L("Dars rejasi (80 daqiqa)", "План занятия (80 минут)", "Class plan (80 minutes)"),
   L("Mavzu: O'zbekiston Respublikasining Yevropa va Osiyo mamlakatlari bilan har tomonlama aloqalarining boshlanishi.\n"
     "• Kirish (10 daqiqa): globallashuv nima, uning to'lqinlari, sabablari, ijobiy va salbiy tomonlari.\n"
     "• 1-savol (25 daqiqa): Yevropa mamlakatlari va Yevropa Ittifoqi bilan aloqalarning boshlanishi.\n"
     "• 2-savol (20 daqiqa): Osiyo mamlakatlari bilan aloqalarning boshlanishi.\n"
     "• Interfaol o'yin \"Debat\" (10 daqiqa): Yevropa yoki Osiyo - qaysi yo'nalish ustun?\n"
     "• Animatsiya va test (15 daqiqa).",
     "Тема: начало всесторонних связей Республики Узбекистан со странами Европы и Азии.\n"
     "• Введение (10 минут): что такое глобализация, её волны, причины, плюсы и минусы.\n"
     "• Вопрос 1 (25 минут): начало связей со странами Европы и Европейским союзом.\n"
     "• Вопрос 2 (20 минут): начало связей со странами Азии.\n"
     "• Интерактивная игра «Дебаты» (10 минут): Европа или Азия — какое направление важнее?\n"
     "• Анимация и тест (15 минут).",
     "Topic: the beginning of Uzbekistan's all-round ties with the countries of Europe and Asia.\n"
     "• Introduction (10 minutes): what globalisation is, its waves, causes, strengths and weaknesses.\n"
     "• Question 1 (25 minutes): how ties began with European countries and the European Union.\n"
     "• Question 2 (20 minutes): how ties began with Asian countries.\n"
     "• Interactive game \"Debate\" (10 minutes): Europe or Asia, which direction matters more?\n"
     "• Animation and test (15 minutes).")),

  (L("Globallashuv nima?", "Что такое глобализация?", "What is globalisation?"),
   L("Taqdimotga ko'ra globallashuv davri XX asr oxiri - XXI asrda boshlangan: bu integratsiya, birlashish va butun dunyo miqyosidagi "
     "bog'lanish jarayoni.\n"
     "• \"Dunyo toraymoqda\" - R. Robertson (1985).\n"
     "• \"Global\" fransuzcha \"umumga oid, umumga taalluqli\" degani; so'z lotincha \"globus\", ya'ni \"shar\" so'zidan kelib chiqqan. "
     "Taqdimotda bu yondashuvni ilk bor Aristotel qo'llagani aytiladi (o'qituvchi tekshirsin).\n"
     "• Sotsiolog E. Giddens: \"globallashuv bir-biridan ko'p uzoqlarda ro'y beradigan mahalliy voqea-hodisalarning butunjahon sotsial "
     "munosabatlarga intensifikatsiyalashuvidir\".\n"
     "Ma'ruza boshida I. Karimovning fikri keltiriladi: milliy manfaatlarga mos ko'p tomonlama faol tashqi siyosat - mustaqillikni "
     "mustahkamlash, iqtisodiy qiyinchiliklarni yengish va xalq turmushini yaxshilashning zarur sharti.",
     "По презентации, эпоха глобализации началась в конце XX — XXI веке: это процесс интеграции, объединения и связей в масштабе "
     "всего мира.\n"
     "• «Мир сжимается» — Р. Робертсон (1985).\n"
     "• «Global» по-французски значит «общий, относящийся ко всем»; слово восходит к латинскому «globus» — «шар». В презентации "
     "сказано, что этот подход первым применил Аристотель (проверить преподавателю).\n"
     "• Социолог Э. Гидденс: «глобализация — это интенсификация всемирных социальных отношений, связывающих далёкие друг от друга "
     "местные события».\n"
     "Лекция начинается с мысли И. Каримова: активная многовекторная внешняя политика, отвечающая национальным интересам, — "
     "необходимое условие укрепления независимости, преодоления экономических трудностей и улучшения жизни народа.",
     "According to the presentation, the age of globalisation began at the end of the 20th century and in the 21st: a process of "
     "integration, joining together and links on a world scale.\n"
     "• \"The world is shrinking\": R. Robertson (1985).\n"
     "• \"Global\" in French means \"common, concerning everyone\"; the word comes from Latin \"globus\", a ball. The presentation "
     "says Aristotle first used this approach (teacher to check).\n"
     "• The sociologist A. Giddens: \"globalisation is the intensification of worldwide social relations which link distant "
     "localities\".\n"
     "The lecture opens with I. Karimov's view: an active, many-sided foreign policy in the national interest is a necessary "
     "condition for strengthening independence, overcoming economic hardship and improving people's lives.")),

  (L("Globallashuv to'lqinlari", "Волны глобализации", "The waves of globalisation"),
   L("Taqdimot globallashuvni to'rt to'lqinga bo'ladi:\n"
     "• 1-to'lqin, 1870–1914: bug' mashinasi, temir yo'l, oltin standart; Birinchi jahon urushi bilan to'xtadi.\n"
     "• 2-to'lqin, 1945–1980: Bretton-Vuds tizimi, GATT (keyin JST); Ikkinchi jahon urushidan keyin.\n"
     "• 3-to'lqin, 1980/90-yillardan: internet, konteyner tashish, neoliberal siyosat; Sovuq urush tugashi, Xitoyning ochilishi.\n"
     "• 4-to'lqin, 2010-yillardan: raqamli platformalar, sun'iy intellekt, xizmatlar globallashuvi (\"Globalization 4.0\").\n"
     "Savol: O'zbekiston mustaqil davlat sifatida qaysi to'lqinda jahon hamjamiyatiga qo'shildi?",
     'Презентация делит глобализацию на четыре волны:\n• 1-я волна, 1870–1914: паровая машина, железная дорога, золотой стандарт; прервана Первой мировой войной.\n• 2-я волна, 1945–1980: Бреттон-Вудская система, ГАТТ (затем ВТО); после Второй мировой войны.\n• 3-я волна, с 1980/90-х: интернет, контейнерные перевозки, неолиберальная политика; конец холодной войны, открытие Китая.\n• 4-я волна, с 2010-х: цифровые платформы, искусственный интеллект, глобализация услуг («Globalization 4.0»).\nВопрос: в какую волну Узбекистан вошёл в мировое сообщество как независимое государство?',
     'The presentation divides globalisation into four waves:\n• Wave 1, 1870–1914: the steam engine, railways, the gold standard; stopped by the First World War.\n• Wave 2, 1945–1980: the Bretton Woods system, GATT (later the WTO); after the Second World War.\n• Wave 3, from the 1980s/90s: the internet, container shipping, neoliberal policy; the end of the Cold War, China opening up.\n• Wave 4, from the 2010s: digital platforms, artificial intelligence, globalisation of services ("Globalization 4.0").\nQuestion: in which wave did Uzbekistan join the world community as an independent state?'),
   IMG("g3_bosqich", cap("globallashuvning asosiy bosqichlari (to'lqinlari)", "основные этапы (волны) глобализации",
                         "the main stages (waves) of globalisation"))),

  (L("Sabablar, yutuqlar va xavflar", "Причины, плюсы и риски", "Causes, gains and risks"),
   L("Asosiy sabablar (taqdimot): ilmiy-texnika inqilobi (kompyuter, internet, aloqa); transport va logistikaning arzonlashishi "
     "(konteyner tashish); neoliberal iqtisodiy siyosat (Reygan - Tetcher davri); Sovuq urushning tugashi (1989–1991); "
     "transmilliy korporatsiyalarning kuchayishi; xalqaro tashkilotlar (JST, XVF, Jahon banki).\n"
     "Ijobiy tomonlari:\n"
     "• jahon savdosi va iqtisodiy o'sish tezlashdi, chet el investitsiyalari ko'paydi;\n"
     "• texnologiya va bilim tez tarqaldi; qashshoqlik (ayniqsa Osiyoda) keskin kamaydi;\n"
     "• turizm va madaniy almashinuv kuchaydi; raqobat bilan sifat oshdi, narxlar tushdi.\n"
     "Salbiy tomonlari:\n"
     "• boy va kambag'al mamlakatlar tafovuti; milliy ishlab chiqarishning zaiflashishi (ish o'rinlari ko'chib ketadi);\n"
     "• madaniy bir xillashtirish (\"McDonaldization\"); ekologik muammolar;\n"
     "• moliyaviy inqirozlarning dunyoga tarqalishi (2008); milliy suverenitet va o'zlikning zaiflashuvi; mayda millatlarning "
     "yo'qolishi.",
     "Главные причины (презентация): научно-техническая революция (компьютер, интернет, связь); удешевление транспорта и логистики "
     "(контейнерные перевозки); неолиберальная экономическая политика (эпоха Рейгана и Тэтчер); конец холодной войны (1989–1991); "
     "усиление транснациональных корпораций; международные организации (ВТО, МВФ, Всемирный банк).\n"
     "Плюсы:\n"
     "• ускорились мировая торговля и экономический рост, выросли иностранные инвестиции;\n"
     "• быстро распространяются технологии и знания; резко сократилась бедность (особенно в Азии);\n"
     "• выросли туризм и культурный обмен; конкуренция подняла качество и снизила цены.\n"
     "Минусы:\n"
     "• разрыв между богатыми и бедными странами; ослабление национального производства (рабочие места уходят);\n"
     "• культурная унификация («макдональдизация»); экологические проблемы;\n"
     "• финансовые кризисы охватывают весь мир (2008); ослабление суверенитета и самобытности; исчезновение малых народов.",
     "Main causes (presentation): the scientific and technical revolution (computers, the internet, communications); cheaper "
     "transport and logistics (container shipping); neoliberal economic policy (the Reagan–Thatcher years); the end of the Cold War "
     "(1989–1991); stronger transnational corporations; international bodies (the WTO, the IMF, the World Bank).\n"
     "Strengths:\n"
     "• world trade and economic growth sped up, and foreign investment grew;\n"
     "• technology and knowledge spread fast; poverty fell sharply (above all in Asia);\n"
     "• tourism and cultural exchange grew; competition raised quality and lowered prices.\n"
     "Weaknesses:\n"
     "• the gap between rich and poor countries; weaker national industry (jobs move abroad);\n"
     "• cultural sameness (\"McDonaldization\"); environmental problems;\n"
     "• financial crises spread worldwide (2008); weaker sovereignty and identity; small peoples disappear.")),

  (L("Mustaqillik va Yevropa yo'nalishi", "Независимость и европейское направление", "Independence and the European direction"),
   L("• 1991 yil 1 sentabr: mustaqillik e'lon qilindi (Oliy Kengash qarori 31 avgustda qabul qilingan).\n"
     "• Maqsad: xalqaro hamjamiyatga integratsiya va suverenitetni mustahkamlash.\n"
     "• Yevropa davlatlari mustaqillikni birinchi tan olganlar qatorida bo'ldi (1991 yil dekabr - 1992 yil mart).\n"
     "• Ahamiyati: iqtisodiy, siyosiy va texnologik hamkorlik uchun asos.\n"
     "Yevropa Ittifoqi bilan aloqalarning huquqiy asoslari (taqdimot):\n"
     "• 1992 yil 15 aprel: Yevropa hamjamiyatlari Komissiyasi bilan anglashuv memorandumi;\n"
     "• 1994 yil 16 noyabr: Yevropa Ittifoqi bilan diplomatik munosabatlar;\n"
     "• 1996 yil 21 iyun, Florensiya: \"Sheriklik va hamkorlik to'g'risida bitim\" (PCA); 1999 yil 1 iyuldan kuchga kirdi va aloqalarning "
     "huquqiy negizi bo'ldi.\n"
     "Natija: savdo hajmi 1993 yildagi 545 mln dollardan 2006 yilda 1,1 mlrd dollarga yetdi.",
     "• 1 сентября 1991 года: провозглашена независимость (постановление Верховного Совета принято 31 августа).\n"
     "• Цель: интеграция в международное сообщество и укрепление суверенитета.\n"
     "• Европейские государства были среди первых, кто признал независимость (декабрь 1991 — март 1992 года).\n"
     "• Значение: основа экономического, политического и технологического сотрудничества.\n"
     "Правовые основы связей с Европейским союзом (презентация):\n"
     "• 15 апреля 1992 года: меморандум о взаимопонимании с Комиссией Европейских сообществ;\n"
     "• 16 ноября 1994 года: дипломатические отношения с Европейским союзом;\n"
     "• 21 июня 1996 года, Флоренция: «Соглашение о партнёрстве и сотрудничестве» (СПС); вступило в силу 1 июля 1999 года и стало "
     "правовой основой отношений.\n"
     "Итог: товарооборот вырос с 545 млн долларов в 1993 году до 1,1 млрд долларов в 2006 году.",
     "• 1 September 1991: independence was proclaimed (the Supreme Council's resolution was adopted on 31 August).\n"
     "• The aim: integration into the international community and a stronger sovereignty.\n"
     "• European states were among the first to recognise independence (December 1991 to March 1992).\n"
     "• Why it mattered: a basis for economic, political and technological cooperation.\n"
     "The legal basis of ties with the European Union (presentation):\n"
     "• 15 April 1992: a memorandum of understanding with the Commission of the European Communities;\n"
     "• 16 November 1994: diplomatic relations with the European Union;\n"
     "• 21 June 1996, Florence: the Partnership and Cooperation Agreement (PCA); in force from 1 July 1999, the legal basis of the "
     "relationship.\n"
     "The result: trade grew from 545 million dollars in 1993 to 1.1 billion dollars in 2006.")),

  (L("Yevropa davlatlariga rasmiy tashriflar", "Официальные визиты в страны Европы", "Official visits to European states"),
   L("Taqdimotdagi xronologiya: I. Karimovning Yevropa Ittifoqi davlatlariga ikki tomonlama rasmiy tashriflari, 1993–2013 yillar.\n"
     "• 1993: Germaniya (aprel), Fransiya (oktabr), Buyuk Britaniya (22–25 noyabr).\n"
     "• 1995–1998: Litva, Fransiya (1996, 1998).\n"
     "• 2000–2004: Italiya, Germaniya, Litva, Ispaniya, Polsha, Latviya.\n"
     "• 2011 yil 24 yanvar: Bryussel, Yevropa Komissiyasi raisi J. M. Barrozu bilan muzokaralar.\n"
     "• 2013 yil oktabr: Latviya, Riga.\n"
     "Rasmni bosib kattalashtiring va har bir tashrif maqsadini o'qing (sanalarni o'qituvchi tekshirsin).",
     'Хронология из презентации: двусторонние официальные визиты И. Каримова в страны Европейского союза, 1993–2013 годы.\n• 1993: Германия (апрель), Франция (октябрь), Великобритания (22–25 ноября).\n• 1995–1998: Литва, Франция (1996, 1998).\n• 2000–2004: Италия, Германия, Литва, Испания, Польша, Латвия.\n• 24 января 2011 года: Брюссель, переговоры с председателем Европейской комиссии Ж. М. Баррозу.\n• Октябрь 2013 года: Латвия, Рига.\nНажмите на картинку, чтобы увеличить, и прочитайте цель каждого визита (даты проверить преподавателю).',
     "A timeline from the presentation: I. Karimov's bilateral official visits to European Union states, 1993–2013.\n• 1993: Germany (April), France (October), the United Kingdom (22–25 November).\n• 1995–1998: Lithuania, France (1996, 1998).\n• 2000–2004: Italy, Germany, Lithuania, Spain, Poland, Latvia.\n• 24 January 2011: Brussels, talks with European Commission President J. M. Barroso.\n• October 2013: Riga, Latvia.\nClick the picture to enlarge it and read the aim of each visit (teacher to check the dates)."),
   IMG("g3_tashrif", cap("I. Karimovning Yevropa Ittifoqi davlatlariga rasmiy tashriflari, 1993–2013", "официальные визиты И. Каримова в страны ЕС, 1993–2013",
                         "I. Karimov's official visits to EU states, 1993–2013"))),

  (L("Sammitlar va konferensiyalardagi tashriflar", "Визиты на саммиты и конференции", "Visits to summits and conferences"),
   L("Taqdimot: xalqaro sammitlar va konferensiyalar doirasidagi Yevropa tashriflari, 1992–2010.\n"
     "• 1992, Xelsinki: YeXHT sammiti - Xelsinki yakuniy aktini imzolash.\n"
     "• 1994 yil dekabr, Budapesht: YeXHT sammiti - mintaqaviy xavfsizlik.\n"
     "• 1996 yil iyun, Florensiya: Yevropa Ittifoqi sammiti - Sheriklik va hamkorlik bitimi.\n"
     "• 1996 yil dekabr, Lissabon: YeXHT sammiti - Yevropa xavfsizlik modeli.\n"
     "• 2008 yil aprel, Buxarest: NATO / Yevroatlantika sheriklik kengashi sammiti - Afg'oniston va mintaqaviy barqarorlik.\n"
     "• 2010 yil noyabr, Lissabon: YeXHT sammiti.\n"
     "Savol: nega YeXHT sammitlari ro'yxatda ko'p?",
     'Презентация: европейские визиты в рамках международных саммитов и конференций, 1992–2010.\n• 1992, Хельсинки: саммит СБСЕ — подписание Хельсинкского заключительного акта.\n• Декабрь 1994 года, Будапешт: саммит СБСЕ — региональная безопасность.\n• Июнь 1996 года, Флоренция: саммит Европейского союза — Соглашение о партнёрстве и сотрудничестве.\n• Декабрь 1996 года, Лиссабон: саммит ОБСЕ — модель европейской безопасности.\n• Апрель 2008 года, Бухарест: саммит НАТО / Совета евроатлантического партнёрства — Афганистан и стабильность в регионе.\n• Ноябрь 2010 года, Лиссабон: саммит ОБСЕ.\nВопрос: почему в списке так много саммитов ОБСЕ?',
     'The presentation: European visits for international summits and conferences, 1992–2010.\n• 1992, Helsinki: CSCE summit, signing the Helsinki Final Act.\n• December 1994, Budapest: CSCE summit on regional security.\n• June 1996, Florence: European Union summit, the Partnership and Cooperation Agreement.\n• December 1996, Lisbon: OSCE summit on a European security model.\n• April 2008, Bucharest: NATO / Euro-Atlantic Partnership Council summit on Afghanistan and regional stability.\n• November 2010, Lisbon: OSCE summit.\nQuestion: why are there so many OSCE summits on the list?'),
   IMG("g3_sammit", cap("xalqaro sammitlar va konferensiyalar doirasidagi tashriflar, 1992–2010", "визиты на международные саммиты и конференции, 1992–2010",
                        "visits to international summits and conferences, 1992–2010"))),

  (L("Buyuk Britaniya", "Великобритания", "The United Kingdom"),
   L("Munosabatlar asosi 1993 yil noyabrdagi tashrifda yaratildi: I. Karimov qirolicha Yelizaveta II va bosh vazir J. Meyjor bilan "
     "uchrashdi. Imzolandi:\n"
     "• o'zaro iqtisodiy aloqalar to'g'risida shartnoma;\n"
     "• sarmoyani o'zaro rag'batlantirish va himoyalash to'g'risida bitim;\n"
     "• havo yo'llarini ochish to'g'risida bitim va fuqarolarning erkin yurishi haqida memorandum.\n"
     "Rotshildlar banki va Yevropa tiklanish va taraqqiyot banki rahbarlari bilan uchrashuvlar bo'ldi; YeTTB oltin qazib olish "
     "korxonalari uchun 150 mln dollar ajratdi; \"Lonro\" kompaniyasi bilan oltin biznesi bitimi tuzildi; Liverpul paxta assotsiatsiyasi "
     "bilan paxta tolasini sotish muhokama qilindi.\n"
     "Keyin: 40 dan ziyod Britaniya delegatsiyasi; 2010 yilda parlamentlararo guruhlar va anglashuv memorandumi; Savdo va sanoat kengashining "
     "20-yubiley majlisi (London, 2013). 2012 yilda savdo 206,3 mln dollar. 2002 yildan Toshkentda Xalqaro Vestminster universiteti "
     "ishlaydi.",
     "Основа отношений заложена во время визита в ноябре 1993 года: И. Каримов встретился с королевой Елизаветой II и премьер-министром "
     "Дж. Мейджором. Подписаны:\n"
     "• договор о взаимных экономических связях;\n"
     "• соглашение о взаимном поощрении и защите инвестиций;\n"
     "• соглашение об открытии авиалиний и меморандум о свободном передвижении граждан.\n"
     "Прошли встречи с руководством банка Ротшильдов и Европейского банка реконструкции и развития; ЕБРР выделил 150 млн долларов на "
     "золотодобывающие предприятия; заключено соглашение о золотом бизнесе с компанией «Лонро»; с Ливерпульской хлопковой ассоциацией "
     "обсуждалась продажа хлопкового волокна.\n"
     "Далее: более 40 британских делегаций; в 2010 году межпарламентские группы и меморандум о взаимопонимании; 20-е юбилейное заседание "
     "Совета по торговле и промышленности (Лондон, 2013). Товарооборот в 2012 году — 206,3 млн долларов. С 2002 года в Ташкенте "
     "работает Международный Вестминстерский университет.",
     "The basis of the relationship was laid during the visit of November 1993: I. Karimov met Queen Elizabeth II and Prime Minister "
     "J. Major. Signed:\n"
     "• a treaty on mutual economic ties;\n"
     "• an agreement on encouraging and protecting investment;\n"
     "• an agreement on opening air routes and a memorandum on free travel of citizens.\n"
     "There were meetings with the heads of the Rothschild bank and the European Bank for Reconstruction and Development; the EBRD "
     "gave 150 million dollars for gold-mining plants; a gold agreement was made with the company Lonrho; the sale of cotton fibre was "
     "discussed with the Liverpool Cotton Association.\n"
     "Later: over 40 British delegations; parliamentary groups and a memorandum in 2010; the 20th anniversary meeting of the Trade and "
     "Industry Council (London, 2013). Trade in 2012 was 206.3 million dollars. Westminster International University has worked in "
     "Tashkent since 2002.")),

  (L("Germaniya", "Германия", "Germany"),
   L("Hamkorlikning shartnomaviy-huquqiy bazasi yaratilgan, turli darajada siyosiy muloqot yo'lga qo'yilgan.\n"
     "• Tashriflar: I. Karimov Germaniyada - 1993, 1995, 2001; GFR prezidenti R. Gertsog - 1995; kansler G. Shryoder - 2002. Tashqi ishlar "
     "vazirliklari o'rtasida 11 raund maslahatlashuv.\n"
     "• Kompaniyalar: vakolatxonalar soni 1997 yilda 55, 2001 yilda 80; \"Namangan qog'oz\" (O'zbekiston-Germaniya-Rossiya), \"Xobos "
     "TAPO\", \"Xiva Karpet\" va boshqalar. 2003 yilda nemis sarmoyasi bilan 138 korxona, ulardan 40 tasi 100% nemis kapitali.\n"
     "• Sarmoya 2001 yildayoq 1 mlrd dollardan oshdi; savdo 2001 yilda 283,3 mln, 2012 yilda 497,1 mln dollar; moliyaviy-texnik hamkorlik "
     "313,9 mln yevrodan ortiq.\n"
     "• Ta'lim: nemis tili eng ko'p o'rganiladigan chet tillar ichida ikkinchi; 20 dan ortiq nemis oliygohlari bilan sheriklik. "
     "Birodar shaharlar: Toshkent - Berlin, Samarqand - Bremen, Buxoro - Bonn.",
     "Создана договорно-правовая база сотрудничества, налажен политический диалог на разных уровнях.\n"
     "• Визиты: И. Каримов в Германии — 1993, 1995, 2001; президент ФРГ Р. Херцог — 1995; канцлер Г. Шрёдер — 2002. 11 раундов "
     "консультаций между МИД.\n"
     "• Компании: представительств в 1997 году — 55, в 2001 году — 80; «Наманган когоз» (Узбекистан — Германия — Россия), «Хобос "
     "ТАПО», «Хива Карпет» и другие. В 2003 году — 138 предприятий с немецким капиталом, из них 40 — со 100%.\n"
     "• Инвестиции уже в 2001 году превысили 1 млрд долларов; товарооборот в 2001 году — 283,3 млн, в 2012 году — 497,1 млн долларов; "
     "финансово-техническое сотрудничество — свыше 313,9 млн евро.\n"
     "• Образование: немецкий — второй по распространённости иностранный язык; партнёрство с более чем 20 вузами Германии. "
     "Города-побратимы: Ташкент — Берлин, Самарканд — Бремен, Бухара — Бонн.",
     "A treaty and legal basis for cooperation was built, and political dialogue runs at several levels.\n"
     "• Visits: I. Karimov in Germany in 1993, 1995 and 2001; President R. Herzog in 1995; Chancellor G. Schröder in 2002. Eleven rounds "
     "of talks between the foreign ministries.\n"
     "• Companies: 55 offices in 1997 and 80 in 2001; Namangan Qog'oz (Uzbek-German-Russian), Khobos TAPO, Khiva Carpet and others. In "
     "2003, 138 firms had German capital, 40 of them wholly German.\n"
     "• German investment passed 1 billion dollars by 2001; trade was 283.3 million in 2001 and 497.1 million dollars in 2012; financial "
     "and technical cooperation exceeds 313.9 million euros.\n"
     "• Education: German is the second most widespread foreign language; partnerships with over 20 German universities. Twin cities: "
     "Tashkent and Berlin, Samarkand and Bremen, Bukhara and Bonn.")),

  (L("Fransiya, Italiya, Ispaniya", "Франция, Италия, Испания", "France, Italy, Spain"),
   L("• Fransiya: 1993 yil 28–30 oktabrdagi tashrifda Parij xartiyasi imzolandi. Milliy bank va \"Kredit Kommersial de Frans\" banki "
     "bitimi, \"Elf-Akiten\" va \"Texnip\" bilan Buxoro neftni qayta ishlash zavodi qurildi: 1997 yil 22 avgustda ishga tushdi, 262 mln "
     "dollar o'zlashtirildi. Savdo 2012 yilda 277,7 mln dollar; 8 raund maslahatlashuv. Birodar shaharlar: Samarqand - Lion, Xiva - "
     "Versal, Buxoro - Ryuey-Malmezon.\n"
     "• Italiya: tashriflar 1996 yil iyun va 2000 yil noyabr; prezident O. Skalfaro 1997 yil mayda keldi. 2009 yildan Toshkentda Turin "
     "politexnika universiteti; 2012–2015 yillar madaniy hamkorlik dasturi; 2013 yilda Samarqand va Florensiya provinsiyasi do'stlik "
     "shartnomasi.\n"
     "• Ispaniya: tashriflar 2003 yil yanvar va 2009 yil may; Jahon tillari universitetida ispan tili fakulteti, Madrid, Granada, Alkala "
     "de Enares va Malaga universitetlari bilan hamkorlik.\n"
     "• Shveytsariyaning Altendorf shahrida O'zbekiston savdo uyi ochildi.",
     "• Франция: во время визита 28–30 октября 1993 года подписана Парижская хартия. Соглашение Национального банка с банком «Креди "
     "Коммерсьяль де Франс»; с «Эльф-Акитен» и «Текнип» построен Бухарский нефтеперерабатывающий завод: пущен 22 августа 1997 года, "
     "освоено 262 млн долларов. Товарооборот в 2012 году — 277,7 млн долларов; 8 раундов консультаций. Побратимы: Самарканд — Лион, "
     "Хива — Версаль, Бухара — Рюэй-Мальмезон.\n"
     "• Италия: визиты в июне 1996 и ноябре 2000 года; президент О. Скальфаро приехал в мае 1997 года. С 2009 года в Ташкенте — "
     "Туринский политехнический университет; программа культурного сотрудничества на 2012–2015 годы; в 2013 году договор о дружбе "
     "Самарканда и провинции Флоренция.\n"
     "• Испания: визиты в январе 2003 и мае 2009 года; в Университете мировых языков — факультет испанского языка, связи с "
     "университетами Мадрида, Гранады, Алькала-де-Энареса и Малаги.\n"
     "• В Альтендорфе (Швейцария) открыт Торговый дом Узбекистана.",
     "• France: the Paris Charter was signed during the visit of 28–30 October 1993. The National Bank signed with Crédit Commercial de "
     "France, and with Elf Aquitaine and Technip the Bukhara oil refinery was built: it opened on 22 August 1997 at a cost of 262 million "
     "dollars. Trade in 2012 was 277.7 million dollars; 8 rounds of talks. Twin cities: Samarkand and Lyon, Khiva and Versailles, Bukhara "
     "and Rueil-Malmaison.\n"
     "• Italy: visits in June 1996 and November 2000; President O. Scalfaro came in May 1997. Since 2009 Turin Polytechnic University has "
     "worked in Tashkent; a cultural programme for 2012–2015; in 2013 a friendship treaty between Samarkand and the province of Florence.\n"
     "• Spain: visits in January 2003 and May 2009; a Spanish faculty at the University of World Languages, ties with the universities of "
     "Madrid, Granada, Alcalá de Henares and Málaga.\n"
     "• An Uzbek trade house opened in Altendorf, Switzerland.")),

  (L("Yevropa Komissiyasi bilan uchrashuvlar", "Встречи с Европейской комиссией", "Meetings with the European Commission"),
   L("Taqdimotdagi suratlar Yevropa Komissiyasi bilan muloqotni ko'rsatadi. Xronologiyaga ko'ra 2011 yil 24 yanvarda Bryusselda I. Karimov "
     "Yevropa Komissiyasi raisi J. M. Barrozu bilan muzokara o'tkazdi va Yevropa Ittifoqi delegatsiyasi bo'yicha kelishuvga erishildi.\n"
     "Ilk hamkorlik yo'nalishlari (taqdimot):\n"
     "• siyosiy muloqot va inson huquqlari;\n"
     "• iqtisodiy hamkorlik: savdo, investitsiyalar, energetika;\n"
     "• madaniy-ta'limiy almashinuv va texnik yordam;\n"
     "• BMT va Yevropa tuzilmalari doirasidagi hamkorlik.\n"
     "Ma'ruza: dastlabki yillarda Yevropa Ittifoqining 145 firma va kompaniyasi akkreditatsiya qilindi, Yevropa sarmoyasi bilan 491 korxona "
     "ishlaydi (111 tasi 100% Yevropa kapitali). 1995–2002 yillarda qariyb 8 mlrd dollarlik loyihalar; savdo 2003 yilda 1,2 mlrd dollar.",
     'Фотографии из презентации показывают диалог с Европейской комиссией. По хронологии, 24 января 2011 года в Брюсселе И. Каримов провёл переговоры с председателем Европейской комиссии Ж. М. Баррозу; достигнута договорённость о делегации ЕС.\nПервые направления сотрудничества (презентация):\n• политический диалог и права человека;\n• экономика: торговля, инвестиции, энергетика;\n• культурно-образовательные обмены и техническая помощь;\n• сотрудничество в рамках ООН и европейских структур.\nЛекция: в первые годы аккредитованы 145 фирм и компаний из стран ЕС, работает 491 предприятие с европейским капиталом (111 — со 100%). В 1995–2002 годах — проекты почти на 8 млрд долларов; товарооборот в 2003 году — 1,2 млрд долларов.',
     'The photos in the presentation show the dialogue with the European Commission. By the timeline, on 24 January 2011 in Brussels I. Karimov held talks with European Commission President J. M. Barroso, and an agreement on the EU delegation was reached.\nThe first areas of cooperation (presentation):\n• political dialogue and human rights;\n• the economy: trade, investment, energy;\n• cultural and educational exchange and technical aid;\n• cooperation within the UN and European bodies.\nThe lecture: in the first years 145 firms from EU states were accredited, and 491 firms with European capital work (111 wholly European). In 1995–2002 projects worth almost 8 billion dollars; trade in 2003 was 1.2 billion dollars.'),
   IMG("g3_barroso", cap("I. Karimov va Yevropa Komissiyasi raisi J. M. Barrozu, Bryussel", "И. Каримов и председатель Европейской комиссии Ж. М. Баррозу, Брюссель",
                         "I. Karimov and European Commission President J. M. Barroso, Brussels"))),

  (L("Hujjatlar imzolanishi", "Подписание документов", "Signing the documents"),
   L("Har bir tashrif hujjatlar bilan mustahkamlandi: shartnomalar, bitimlar, memorandumlar. Taqdimotdagi surat Yevropa Komissiyasi bilan "
     "rasmiy uchrashuvdagi imzo va qo'l berib ko'rishishni ko'rsatadi.\n"
     "Ma'ruza xulosasi: O'zbekiston tarixan qisqa davrda tinchliksevar, yaxshi qo'shnichilik va o'zaro foydali hamkorlikka qaratilgan "
     "siyosati bilan butun dunyo, jumladan, Yevropa Ittifoqi mamlakatlari bilan aloqalarni yo'lga qo'ydi; Finlandiya, Avstriya, Belgiya, "
     "Shveytsariya, Gretsiya, Polsha, Vengriya, Chexiya, Slovakiya, Xorvatiya, Bolgariya bilan ham aloqalar o'rnatildi.\n"
     "1995 yilda Jenevada \"O'zbekistonda xususiylashtirish: hamkorlik uchun imkoniyatlar\" va Londonda \"O'zbekistonda biznes\" "
     "konferensiyalari, Shtutgartda \"Buyuk ipak yo'li merosi: O'zbekiston\" ko'rgazmasi o'tdi.",
     'Каждый визит закреплялся документами: договорами, соглашениями, меморандумами. Фото из презентации — подписание и рукопожатие на официальной встрече с Европейской комиссией.\nВывод лекции: за исторически короткий срок Узбекистан миролюбивой политикой добрососедства и взаимовыгодного сотрудничества наладил связи со всем миром, в том числе со странами ЕС; установлены связи и с Финляндией, Австрией, Бельгией, Швейцарией, Грецией, Польшей, Венгрией, Чехией, Словакией, Хорватией, Болгарией.\nВ 1995 году прошли конференции «Приватизация в Узбекистане: возможности для сотрудничества» в Женеве и «Бизнес в Узбекистане» в Лондоне, а в Штутгарте — выставка «Наследие Великого шёлкового пути: Узбекистан».',
     'Each visit was sealed with documents: treaties, agreements and memoranda. The photo in the presentation shows a signing and a handshake at an official meeting with the European Commission.\nThe lecture\'s conclusion: in a short time Uzbekistan, with a peaceful policy of good-neighbourliness and mutual benefit, built ties with the whole world, the EU included; ties were also made with Finland, Austria, Belgium, Switzerland, Greece, Poland, Hungary, the Czech Republic, Slovakia, Croatia and Bulgaria.\nIn 1995 the conferences "Privatisation in Uzbekistan: chances for cooperation" in Geneva and "Business in Uzbekistan" in London took place, and in Stuttgart the exhibition "The heritage of the Great Silk Road: Uzbekistan".'),
   IMG("g3_imzo", cap("Yevropa Komissiyasi bilan rasmiy uchrashuv", "официальная встреча с Европейской комиссией",
                      "an official meeting with the European Commission"))),

  (L("GSP+ va Yevropa bozori", "GSP+ и европейский рынок", "GSP+ and the European market"),
   L("Taqdimotga ko'ra Yevropa bozorida 500 mln dan ziyod aholi bor - bu eksport uchun katta imkoniyat.\n"
     "• GSP+ - Yevropa Ittifoqining umumiy preferensiyalar tizimining \"plyus\" bosqichi: rivojlanayotgan mamlakatlar mahsulotlariga "
     "bojxona imtiyozlari.\n"
     "• Taqdimotda: dasturga to'liq a'zo davlat YIga 3000 ga yaqin mahsulotni bojsiz, 3200 turini pasaytirilgan stavkada eksport qila "
     "oladi; O'zbekistonga 6200 turdagi mahsulot uchun imtiyoz berilgan.\n"
     "• 2021 yilda O'zbekiston GSP+ benefitsiar mamlakati sifatida qabul qilindi.\n"
     "• 2024 yil: YIdan O'zbekistonga import 4,7 mlrd dollar (yarmi mashina, uskunalar va transport, jumladan 10 ta samolyot; 24,9% kimyo "
     "mahsulotlari). O'zbekistonning YIga eksporti 1,7 mlrd dollar, +26,9% (54% kimyo mahsulotlari: uran 775 mln dollar; to'qimachilik "
     "5%; meva-sabzavot 2,1%). Raqamlar taqdimotdan (o'qituvchi tekshirsin).",
     "По презентации, на европейском рынке более 500 млн человек — это большие возможности для экспорта.\n"
     "• GSP+ — ступень «плюс» Генеральной системы преференций ЕС: таможенные льготы для товаров развивающихся стран.\n"
     "• В презентации: полноправный участник может ввозить в ЕС около 3000 товаров без пошлин и 3200 — по сниженным ставкам; "
     "Узбекистану предоставлены льготы на 6200 видов товаров.\n"
     "• В 2021 году Узбекистан принят бенефициаром GSP+.\n"
     "• 2024 год: импорт из ЕС в Узбекистан — 4,7 млрд долларов (половина — машины, оборудование и транспорт, включая 10 самолётов; "
     "24,9% — химия). Экспорт Узбекистана в ЕС — 1,7 млрд долларов, +26,9% (54% — химия: уран на 775 млн долларов; текстиль 5%; "
     "плодоовощная продукция 2,1%). Цифры из презентации (проверить преподавателю).",
     "According to the presentation the European market has over 500 million people, a big chance for exports.\n"
     "• GSP+ is the \"plus\" level of the EU's Generalised Scheme of Preferences: customs benefits for goods from developing countries.\n"
     "• The presentation says a full member can export about 3,000 products to the EU duty-free and 3,200 at lower rates; Uzbekistan has "
     "benefits for 6,200 kinds of goods.\n"
     "• In 2021 Uzbekistan became a GSP+ beneficiary.\n"
     "• 2024: imports from the EU were 4.7 billion dollars (half machines, equipment and vehicles, including 10 aircraft; 24.9% "
     "chemicals). Uzbekistan's exports to the EU were 1.7 billion dollars, up 26.9% (54% chemicals: uranium worth 775 million dollars; "
     "textiles 5%; fruit and vegetables 2.1%). Figures from the presentation (teacher to check).")),

  (L("YIdan import", "Импорт из ЕС", "Imports from the EU"),
   L("Infografika 2024 yilda Yevropa Ittifoqidan O'zbekistonga kelgan import tarkibini ko'rsatadi:\n"
     "• jami 4,7 mlrd AQSh dollari;\n"
     "• mashina, uskunalar va transport vositalari - 50% (2,3 mlrd dollar, jumladan 10 ta samolyot);\n"
     "• kimyoviy mahsulotlar (farmatsevtika, parfyumeriya) - 24,9% (1,2 mlrd dollar);\n"
     "• YI O'zbekiston mashina importining 16 foizini va dori importining 40 foizini yetkazib beradi.\n"
     "Savol: nima uchun import tarkibida mashina va uskunalar ko'p? Bu sanoat va modernizatsiyaga qanday ta'sir qiladi?",
     'Инфографика показывает состав импорта из Европейского союза в Узбекистан в 2024 году:\n• всего 4,7 млрд долларов США;\n• машины, оборудование и транспортные средства — 50% (2,3 млрд долларов, включая 10 самолётов);\n• химическая продукция (фармацевтика, парфюмерия) — 24,9% (1,2 млрд долларов);\n• ЕС поставляет 16% импорта машин и 40% импорта лекарств Узбекистана.\nВопрос: почему в импорте так много машин и оборудования? Как это влияет на промышленность и модернизацию?',
     "The infographic shows what Uzbekistan imported from the European Union in 2024:\n• 4.7 billion US dollars in all;\n• machines, equipment and vehicles, 50% (2.3 billion dollars, including 10 aircraft);\n• chemical goods (medicines, perfume), 24.9% (1.2 billion dollars);\n• the EU supplies 16% of Uzbekistan's machine imports and 40% of its medicine imports.\nQuestion: why are machines and equipment so large a share? How does that affect industry and modernisation?"),
   IMG("g3_import", cap("Yevropa Ittifoqidan O'zbekistonga import, 2024", "импорт из ЕС в Узбекистан, 2024", "imports from the EU to Uzbekistan, 2024"))),

  (L("YIga eksport", "Экспорт в ЕС", "Exports to the EU"),
   L("Infografika 2024 yilda O'zbekistonning Yevropa Ittifoqiga eksportini ko'rsatadi:\n"
     "• jami 1,7 mlrd AQSh dollari, o'sish +26,9%;\n"
     "• kimyoviy mahsulotlar - 54%: uran 775 mln dollar (barcha uran eksportining 86%), o'g'itlar 95,6 mln dollar;\n"
     "• to'qimachilik - 5%;\n"
     "• meva-sabzavot - 2,1%.\n"
     "Import va eksportni solishtiring: savdo balansi kimning foydasiga? GSP+ imtiyozlari qaysi tovarlar eksportini oshirishi mumkin?",
     'Инфографика показывает экспорт Узбекистана в Европейский союз в 2024 году:\n• всего 1,7 млрд долларов США, рост +26,9%;\n• химическая продукция — 54%: уран на 775 млн долларов (86% всего экспорта урана), удобрения — 95,6 млн долларов;\n• текстиль — 5%;\n• плодоовощная продукция — 2,1%.\nСравните импорт и экспорт: в чью пользу торговый баланс? Экспорт каких товаров могут увеличить льготы GSP+?',
     "The infographic shows Uzbekistan's exports to the European Union in 2024:\n• 1.7 billion US dollars in all, up 26.9%;\n• chemical goods, 54%: uranium worth 775 million dollars (86% of all uranium exports), fertilisers 95.6 million dollars;\n• textiles, 5%;\n• fruit and vegetables, 2.1%.\nCompare imports and exports: whom does the trade balance favour? Which exports could GSP+ benefits raise?"),
   IMG("g3_eksport", cap("O'zbekistonning Yevropa Ittifoqiga eksporti, 2024", "экспорт Узбекистана в ЕС, 2024", "Uzbekistan's exports to the EU, 2024"))),

  (L("2026: O'zbekiston va Yevropa Ittifoqi", "2026: Узбекистан и Европейский союз", "2026: Uzbekistan and the European Union"),
   L("Taqdimotdagi 2026 yil yakunlari (o'qituvchi tekshirsin):\n"
     "• Siyosiy va institutsional hamkorlik: Kengaytirilgan sheriklik va hamkorlik bitimi (EPCA) vaqtincha amal qila boshladi va Yevropa "
     "parlamenti ma'qulladi; Toshkentda Yevropa investitsiya bankining mintaqaviy vakolatxonasi ochildi; G20 doirasida oliy darajadagi "
     "muloqot.\n"
     "• Savdo: GSP+ dan foydalanish darajasi 90% (jahon o'rtachasi 74%); Fransiyaga eksport 707 mln dollar (+56%); o'zaro tovar "
     "ayirboshlash 5,5 mlrd yevrodan ortiq.\n"
     "• Investitsiyalar: umumiy loyihalar portfeli 30 mlrd yevrodan ortiq; Yevropa kapitali ishtirokidagi 1000 dan ortiq korxona.\n"
     "• Ustuvor sohalar: yashil energetika, kritik xomashyo, raqamlashtirish, transport va logistika.\n"
     "1993 yildagi 545 mln dollar bilan solishtiring.",
     'Итоги 2026 года из презентации (проверить преподавателю):\n• Политика и институты: Расширенное соглашение о партнёрстве и сотрудничестве (РСПС) начало применяться временно и одобрено Европейским парламентом; в Ташкенте открыто региональное представительство Европейского инвестиционного банка; диалог на высшем уровне в рамках G20.\n• Торговля: использование GSP+ — 90% (в среднем в мире 74%); экспорт во Францию — 707 млн долларов (+56%); взаимный товарооборот — более 5,5 млрд евро.\n• Инвестиции: портфель проектов — более 30 млрд евро; более 1000 предприятий с европейским капиталом.\n• Приоритеты: зелёная энергетика, критическое сырьё, цифровизация, транспорт и логистика.\nСравните с 545 млн долларов в 1993 году.',
     'The results of 2026 from the presentation (teacher to check):\n• Politics and institutions: the Enhanced Partnership and Cooperation Agreement (EPCA) began to apply provisionally and was approved by the European Parliament; the European Investment Bank opened a regional office in Tashkent; top-level dialogue within the G20.\n• Trade: GSP+ use at 90% (world average 74%); exports to France 707 million dollars (+56%); two-way trade over 5.5 billion euros.\n• Investment: a project portfolio over 30 billion euros; over 1,000 firms with European capital.\n• Priorities: green energy, critical raw materials, digitalisation, transport and logistics.\nCompare with 545 million dollars in 1993.'),
   IMG("g3_2026", cap("2026: O'zbekiston va Yevropa Ittifoqi hamkorligi", "2026: сотрудничество Узбекистана и ЕС", "2026: Uzbekistan–EU cooperation"))),

  (L("Osiyo yo'nalishi", "Азиатское направление", "The Asian direction"),
   L("Mustaqillikdan keyingi birinchi kunlardanoq Osiyo bilan faol diplomatiya boshlandi.\n"
     "• Turkiya - mustaqillikni birinchi tan olgan davlat (1991 yil 16 dekabr); diplomatik munosabatlar 1992 yilda o'rnatildi "
     "(taqdimotda 4 mart).\n"
     "• Maqsad: madaniy yaqinlik, iqtisodiy hamkorlik, transport yo'laklari.\n"
     "• Osiyo O'zbekiston uchun Buyuk ipak yo'li merosining davomi.\n"
     "Ma'ruza: O'zbekiston geosiyosiy va geoiqtisodiy mavqeini hisobga olib, avvalo qo'shni va mintaqadagi yetakchi davlatlar bilan aloqalarni "
     "yo'lga qo'ydi. Dastlabki aloqalar iqtisodiy hamkorlik asosida shakllandi: Xitoy, Janubiy Koreya, Yaponiya, Hindiston, Malayziya bilan "
     "savdo va sarmoya shartnomalari. Ayniqsa Xitoy bilan aloqalar tez rivojlandi: Xitoy kompaniyalari infratuzilma, energetika va yengil "
     "sanoatda ishlay boshladi.",
     "С первых дней независимости началась активная дипломатия с Азией.\n"
     "• Турция — первое государство, признавшее независимость (16 декабря 1991 года); дипломатические отношения установлены в 1992 году "
     "(в презентации — 4 марта).\n"
     "• Цели: культурная близость, экономическое сотрудничество, транспортные коридоры.\n"
     "• Азия для Узбекистана — продолжение наследия Великого шёлкового пути.\n"
     "Лекция: учитывая своё геополитическое и геоэкономическое положение, Узбекистан прежде всего наладил связи с соседями и ведущими "
     "странами региона. Первые связи строились на экономике: торговые и инвестиционные договоры с Китаем, Южной Кореей, Японией, Индией, "
     "Малайзией. Особенно быстро развивались связи с Китаем: китайские компании начали работать в инфраструктуре, энергетике и лёгкой "
     "промышленности.",
     "Active diplomacy with Asia began in the first days after independence.\n"
     "• Turkey was the first state to recognise independence (16 December 1991); diplomatic relations followed in 1992 (4 March in the "
     "presentation).\n"
     "• The aims: cultural closeness, economic cooperation, transport corridors.\n"
     "• For Uzbekistan, Asia continues the heritage of the Great Silk Road.\n"
     "The lecture: mindful of its geopolitical and geo-economic position, Uzbekistan first built ties with its neighbours and the region's "
     "leading states. The first ties were economic: trade and investment agreements with China, South Korea, Japan, India and Malaysia. "
     "Ties with China grew especially fast: Chinese companies began work in infrastructure, energy and light industry.")),

  (L("Diplomatik munosabatlar sanalari", "Даты установления дипломатических отношений", "When diplomatic relations began"),
   L("Taqdimot jadvali: diplomatik aloqalar asosan 1991 yil oxiri - 1992 yil boshida o'rnatilgan.\n"
     "• Xitoy - 2 yanvar 1992; Vyetnam - 17 yanvar; Mo'g'uliston - 25 yanvar; Yaponiya - 26 yanvar; Janubiy Koreya - 29 yanvar "
     "(O'zbekistonda 180 mingga yaqin etnik koreys yashaydi); Shimoliy Koreya - 7 fevral; Malayziya - 21 fevral; Hindiston - 18 mart 1992.\n"
     "• Qozog'iston, Qirg'iziston, Tojikiston, Turkmaniston, Indoneziya, Singapur, Turkiya, Eron, Pokiston - 1992.\n"
     "Taqdimotning boshqa slaydida Qozog'iston 1992 yil 23 noyabr, Tojikiston 20 oktabr, Pokiston va Eron 1992 yil may deyilgan.\n"
     "Diqqat: tan olish va diplomatik munosabat o'rnatish - ikki xil qadam (Xitoy 1991 yil 27 dekabrda tan oldi, munosabatlar 1992 yil "
     "2 yanvarda o'rnatildi).",
     'Таблица из презентации: дипломатические отношения в основном установлены в конце 1991 — начале 1992 года.\n• Китай — 2 января 1992; Вьетнам — 17 января; Монголия — 25 января; Япония — 26 января; Южная Корея — 29 января (в Узбекистане живёт около 180 тысяч этнических корейцев); КНДР — 7 февраля; Малайзия — 21 февраля; Индия — 18 марта 1992.\n• Казахстан, Кыргызстан, Таджикистан, Туркменистан, Индонезия, Сингапур, Турция, Иран, Пакистан — 1992.\nНа другом слайде презентации: Казахстан — 23 ноября 1992, Таджикистан — 20 октября, Пакистан и Иран — май 1992.\nВнимание: признание и установление дипломатических отношений — два разных шага (Китай признал 27 декабря 1991, отношения установлены 2 января 1992).',
     'The table from the presentation: diplomatic relations were mostly set up in late 1991 and early 1992.\n• China, 2 January 1992; Vietnam, 17 January; Mongolia, 25 January; Japan, 26 January; South Korea, 29 January (about 180,000 ethnic Koreans live in Uzbekistan); North Korea, 7 February; Malaysia, 21 February; India, 18 March 1992.\n• Kazakhstan, Kyrgyzstan, Tajikistan, Turkmenistan, Indonesia, Singapore, Turkey, Iran, Pakistan: 1992.\nAnother slide gives Kazakhstan 23 November 1992, Tajikistan 20 October, Pakistan and Iran May 1992.\nNote: recognition and diplomatic relations are two different steps (China recognised Uzbekistan on 27 December 1991 and relations began on 2 January 1992).'),
   IMG("g3_dipl1", cap("Osiyo davlatlari bilan diplomatik aloqalar o'rnatilgan sanalar", "даты установления дипломатических отношений со странами Азии",
                       "dates of diplomatic relations with Asian states"))),

  (L("Diplomatiya, madaniyat va xavfsizlik", "Дипломатия, культура и безопасность", "Diplomacy, culture and security"),
   L("• 1992–1995 yillarda Turkiya, Eron, Pokiston, Hindiston va Xitoy bilan diplomatik missiyalar ochildi; O'zbekiston elchixonalari "
     "Anqara, Pekin, Dehli, Tehron va Seulda ish boshladi.\n"
     "• Hamkorlik yo'nalishlari (taqdimot): iqtisodiy - savdo, energetika, transport (gaz quvurlari, temir yo'llar); madaniy - ta'lim, "
     "turizm, til dasturlari (Turkiya, Koreya); strategik - xavfsizlik, chegara masalalari. Birinchi yuqori darajadagi tashriflar 1992–1993.\n"
     "• Talabalar almashinuvi: Jahon tillari universiteti va boshqa oliygohlar Xitoy, Koreya va Yaponiya universitetlari bilan shartnoma "
     "imzoladi.\n"
     "• Xavfsizlik: terrorizm va ekstremizmga qarshi Xitoy, Rossiya va qo'shnilar bilan hamkorlik. Ma'ruzada SHHT bilan hamkorlik \"1990-yillar "
     "boshida\" deyilgan, lekin SHHT 2001 yilda tuzilgan (avval \"Shanxay beshligi\", 1996); O'zbekiston 2001 yilda a'zo bo'lgan "
     "(Ma'ruzadan tashqari; o'qituvchi tekshirsin).",
     '• В 1992–1995 годах открыты дипломатические миссии с Турцией, Ираном, Пакистаном, Индией и Китаем; посольства Узбекистана начали работу в Анкаре, Пекине, Дели, Тегеране и Сеуле.\n• Направления (презентация): экономика — торговля, энергетика, транспорт (газопроводы, железные дороги); культура — образование, туризм, языковые программы (Турция, Корея); стратегия — безопасность, пограничные вопросы. Первые визиты высокого уровня — 1992–1993.\n• Обмен студентами: Университет мировых языков и другие вузы подписали договоры с университетами Китая, Кореи и Японии.\n• Безопасность: сотрудничество с Китаем, Россией и соседями против терроризма и экстремизма. В лекции сотрудничество с ШОС отнесено к «началу 1990-х», но ШОС создана в 2001 году (раньше — «Шанхайская пятёрка», 1996); Узбекистан вступил в 2001 году (вне лекции; проверить преподавателю).',
     '• In 1992–1995 diplomatic missions opened with Turkey, Iran, Pakistan, India and China; Uzbek embassies began work in Ankara, Beijing, Delhi, Tehran and Seoul.\n• Areas (presentation): economic, trade, energy and transport (gas pipelines, railways); cultural, education, tourism and language programmes (Turkey, Korea); strategic, security and border issues. The first top-level visits were in 1992–1993.\n• Student exchange: the University of World Languages and other universities signed agreements with universities in China, Korea and Japan.\n• Security: cooperation with China, Russia and the neighbours against terrorism and extremism. The lecture puts cooperation with the SCO in "the early 1990s", but the SCO was founded in 2001 (earlier the "Shanghai Five", 1996); Uzbekistan joined in 2001 (beyond the lecture; teacher to check).'),
   IMG("g3_dipl2", cap("diplomatik aloqalar jadvalining davomi", "продолжение таблицы дипломатических отношений", "the table of diplomatic relations, continued"))),

  (L("Xitoy bilan munosabatlar", "Отношения с Китаем", "Relations with China"),
   L("• Diplomatik munosabatlar 1992 yil 2 yanvarda o'rnatildi; atigi ikki oydan keyin, 1992 yil martda I. Karimovning Xitoyga birinchi "
     "rasmiy tashrifi bo'lib o'tdi va hamkorlik poydevori yaratildi.\n"
     "• Taqdimot: Xitoy asosiy ikki tomonlama qarz beruvchilar qatorida; Xitoy moliya tashkilotlari oldidagi qarz 4 mlrd dollar - YaIMning "
     "taxminan 1,9–2 foizi va davlat tashqi qarzining qariyb 9,6 foizi. 2026 yil 1 oktabr holatiga umumiy davlat qarzi 48,9 mlrd dollar "
     "(1 yanvarda 46,8 mlrd). Raqamlarni o'qituvchi tekshirsin.\n"
     "• Suratda I. Karimov va Xitoy rahbari Si Szinpin; bu keyingi yillardagi uchrashuv (Si Szinpin 2012 yildan XKP, 2013 yildan XXR rahbari, "
     "Ma'ruzadan tashqari).\n"
     "Savol: qarz olish - imkoniyatmi yoki xavfmi?",
     '• Дипломатические отношения установлены 2 января 1992 года; всего через два месяца, в марте 1992 года, состоялся первый официальный визит И. Каримова в Китай, заложивший основу сотрудничества.\n• Презентация: Китай — среди главных двусторонних кредиторов; долг перед финансовыми организациями Китая — 4 млрд долларов, около 1,9–2% ВВП и почти 9,6% государственного внешнего долга. На 1 октября 2026 года общий государственный долг — 48,9 млрд долларов (на 1 января — 46,8 млрд). Цифры проверить преподавателю.\n• На фото И. Каримов и лидер Китая Си Цзиньпин; это встреча более поздних лет (Си Цзиньпин возглавил КПК в 2012 году, КНР — в 2013 году; вне лекции).\nВопрос: займы — возможность или риск?',
     "• Diplomatic relations began on 2 January 1992; only two months later, in March 1992, I. Karimov made his first official visit to China, laying the basis for cooperation.\n• The presentation: China is among the main bilateral lenders; the debt to Chinese financial bodies is 4 billion dollars, about 1.9–2% of GDP and almost 9.6% of public external debt. On 1 October 2026 total public debt was 48.9 billion dollars (46.8 billion on 1 January). Teacher to check the figures.\n• The photo shows I. Karimov and China's leader Xi Jinping at a later meeting (Xi has led the Communist Party since 2012 and the PRC since 2013; beyond the lecture).\nQuestion: is borrowing a chance or a risk?"),
   IMG("g3_xitoy", cap("I. Karimov va Xitoy rahbari Si Szinpin", "И. Каримов и лидер Китая Си Цзиньпин", "I. Karimov and China's leader Xi Jinping"))),

  (L("Interfaol o'yin: \"Debat\"", "Интерактивная игра «Дебаты»", "Interactive game: \"Debate\""),
   L("Taqdimotdagi topshiriq. Guruh ikkiga bo'linadi:\n"
     "• 1-guruh: O'zbekistonning Yevropa mamlakatlari bilan aloqalari ustunligini isbotlaydi.\n"
     "• 2-guruh: O'zbekistonning Osiyo mamlakatlari bilan aloqalari ustunligini isbotlaydi.\n"
     "Tartib (10 daqiqa): har guruhga 2 daqiqa tayyorgarlik, 3 daqiqa chiqish, 1 daqiqa javob.\n"
     "Baholanadi: faktlar, so'z boyligi, mulohaza yuritish.\n"
     "Dalillar uchun: PCA va EPCA, GSP+, Vestminster va Turin universitetlari, Buxoro zavodi; Xitoy, Koreya, Yaponiya sarmoyalari, "
     "Ipak yo'li, qo'shnilar bilan yagona makon, SHHT.",
     "Задание из презентации. Группа делится на две:\n"
     "• Группа 1 доказывает приоритет связей Узбекистана со странами Европы.\n"
     "• Группа 2 доказывает приоритет связей Узбекистана со странами Азии.\n"
     "Порядок (10 минут): каждой группе 2 минуты на подготовку, 3 минуты выступления, 1 минута на ответ.\n"
     "Оцениваются: факты, словарный запас, умение рассуждать.\n"
     "Аргументы: СПС и РСПС, GSP+, Вестминстерский и Туринский университеты, Бухарский завод; инвестиции Китая, Кореи, Японии, "
     "Шёлковый путь, единое пространство с соседями, ШОС.",
     "A task from the presentation. The class splits in two:\n"
     "• Group 1 argues that ties with European countries come first for Uzbekistan.\n"
     "• Group 2 argues that ties with Asian countries come first.\n"
     "Order (10 minutes): each group gets 2 minutes to prepare, 3 minutes to speak and 1 minute to reply.\n"
     "Marked on: facts, vocabulary, reasoning.\n"
     "Evidence: the PCA and EPCA, GSP+, Westminster and Turin universities, the Bukhara refinery; Chinese, Korean and Japanese "
     "investment, the Silk Road, the single space with the neighbours, the SCO.")),

  (L("Mustahkamlash uchun savol va topshiriqlar", "Вопросы и задания для закрепления", "Review questions and tasks"),
   L("• Globallashuvning to'rt to'lqinini va asosiy sabablarini ayting.\n"
     "• Yevropa Ittifoqi bilan aloqalarning huquqiy asoslari qaysi hujjatlar? PCA qachon va qayerda imzolandi, qachon kuchga kirdi?\n"
     "• 1993 yil noyabrdagi Buyuk Britaniya tashrifida qanday hujjatlar imzolandi?\n"
     "• Buxoro neftni qayta ishlash zavodi qaysi davlat kompaniyalari bilan qurildi va qachon ishga tushdi?\n"
     "• GSP+ nima va O'zbekiston unga qachon qabul qilindi?\n"
     "• Osiyo davlatlari bilan diplomatik munosabatlar qachon o'rnatildi? Tan olish va diplomatik munosabat farqi nimada?\n"
     "• Debat xulosasi: sizningcha qaysi yo'nalish muhimroq va nima uchun?",
     "• Назовите четыре волны глобализации и её главные причины.\n"
     "• Какие документы — правовая основа связей с ЕС? Когда и где подписано СПС, когда вступило в силу?\n"
     "• Какие документы подписаны во время визита в Великобританию в ноябре 1993 года?\n"
     "• С компаниями какой страны построен Бухарский НПЗ и когда он пущен?\n"
     "• Что такое GSP+ и когда Узбекистан стал его участником?\n"
     "• Когда установлены дипломатические отношения со странами Азии? Чем признание отличается от дипломатических отношений?\n"
     "• Итог дебатов: какое направление, по-вашему, важнее и почему?",
     "• Name the four waves of globalisation and its main causes.\n"
     "• Which documents form the legal basis of ties with the EU? When and where was the PCA signed, and when did it take effect?\n"
     "• Which documents were signed during the visit to the UK in November 1993?\n"
     "• With which country's companies was the Bukhara refinery built, and when did it open?\n"
     "• What is GSP+, and when did Uzbekistan join it?\n"
     "• When were diplomatic relations set up with Asian states? How does recognition differ from diplomatic relations?\n"
     "• After the debate: which direction matters more, in your view, and why?")),
]
