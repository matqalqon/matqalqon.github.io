# Yangi O'zbekiston tarixi, 9-mavzu: lecture "9-mavzu: Yangi O'zbekistonda Prezident Sh. M. Mirziyoyev rahbarligi va tashabbusi ostida
# amalga oshirilayotgan islohotlar" (the international image and the world rankings). Charts by tools/history/charts.py (y9_indeks,
# y9_qaror, y9_reyting). The lecture's figures are of 2018-2020; the World Bank figures added on the Doing Business slide are marked.
from content.history.base import L, IMG

TH = [
  (L("Dars rejasi (80 daqiqa)", "План занятия (80 минут)", "Class plan (80 minutes)"),
   L("Mavzu: Yangi O'zbekistonda amalga oshirilayotgan islohotlar va xalqaro reytinglar.\n"
     "• 1-savol (20 daqiqa): O'zbekistonning xalqaro imijini ko'tarish - nega va qanday.\n"
     "• 2-savol (25 daqiqa): reyting va indekslardagi o'rinni yaxshilash bo'yicha davlat siyosati va hujjatlar.\n"
     "• 3-savol (20 daqiqa): yetakchi reytinglarda O'zbekistonning o'rni va iqtisodiy imkoniyatlari.\n"
     "• Animatsiya va test (15 daqiqa).\n"
     "(O'qituvchi: ma'ruza raqamlari 2018-2020 yillarga oid; darsda talabalar bilan eng so'nggi o'rinlarni indekslarning o'z saytlaridan "
     "toping.)",
     "Тема: реформы в Новом Узбекистане и международные рейтинги.\n"
     "• Вопрос 1 (20 минут): повышение международного имиджа Узбекистана — зачем и как.\n"
     "• Вопрос 2 (25 минут): государственная политика и документы по улучшению места в рейтингах и индексах.\n"
     "• Вопрос 3 (20 минут): место Узбекистана в ведущих рейтингах и его экономические возможности.\n"
     "• Анимация и тест (15 минут).\n"
     "(Учителю: цифры лекции — 2018-2020 годов; на уроке найдите с студентами последние места на сайтах самих индексов.)",
     "Topic: the reforms of New Uzbekistan and the world rankings.\n"
     "• Question 1 (20 minutes): raising Uzbekistan's international image - why and how.\n"
     "• Question 2 (25 minutes): state policy and documents for better places in rankings and indices.\n"
     "• Question 3 (20 minutes): Uzbekistan's place in the leading rankings and its economic potential.\n"
     "• Animation and test (15 minutes).\n"
     "(For the teacher: the lecture's figures are from 2018-2020; in class, find the latest places with the students on the indices' own "
     "sites.)")),

  (L("Reyting nima uchun kerak", "Зачем нужны рейтинги", "Why rankings matter"),
   L("Ma'ruza: reytinglar turli: biznes reytingi, investitsiyaviy jozibadorlik reytingi va boshqalar. Davlat reytingda qatnashsa va yuqori "
     "o'rinda bo'lsa, bu uning ochiqligi, shaffofligi va iqtisodiy salohiyatini ko'rsatadi. Hamkorlik qilmoqchi bo'lgan davlatlar, "
     "tashkilotlar va investorlar avvalo umume'tirof etilgan reytinglarga qaraydi.\n"
     "• Davlatlar mavqeini belgilaydigan 100 dan ortiq reyting va indeks bor; ba'zilarida O'zbekiston umuman yo'q yoki quyi o'rinda edi.\n"
     "• Sabab: bu bilan tizimli shug'ullanadigan organ bo'lmagan; real holat yuqoriroq o'ringa loyiq bo'lishi mumkin.\n"
     "• Inson huquqlari, so'z erkinligi, biznesga yengillik va korrupsiyaga qarshi islohotlar jahon hamjamiyatida e'tirof etildi.\n"
     "Savol: siz chet ellik investor bo'lsangiz, pul kiritishdan oldin qaysi uchta narsani tekshirasiz?",
     "Лекция: рейтинги бывают разные: рейтинг бизнеса, инвестиционной привлекательности и другие. Если государство участвует в рейтинге и "
     "стоит высоко, это показывает его открытость, прозрачность и экономический потенциал. Страны, организации и инвесторы, желающие "
     "сотрудничать, прежде всего смотрят на общепризнанные рейтинги.\n"
     "• Существует более 100 рейтингов и индексов, определяющих положение государств; в некоторых Узбекистана не было вовсе или он был "
     "внизу.\n"
     "• Причина: не было органа, который занимался бы этим системно; реальное положение может заслуживать более высокого места.\n"
     "• Реформы в области прав человека, свободы слова, облегчения бизнеса и борьбы с коррупцией получили признание в мире.\n"
     "Вопрос: если бы вы были иностранным инвестором, какие три вещи вы проверили бы перед вложением денег?",
     "The lecture: there are many kinds of rankings: of business, of investment appeal and others. When a state takes part in a ranking "
     "and stands high, it shows openness, transparency and economic potential. States, organisations and investors who want to work "
     "together look first at the generally recognised rankings.\n"
     "• Over 100 rankings and indices measure the standing of states; in some Uzbekistan was absent or near the bottom.\n"
     "• The reason: no body worked on this systematically; the real situation may deserve a higher place.\n"
     "• The reforms in human rights, free speech, easier business and the fight against corruption won recognition worldwide.\n"
     "Question: if you were a foreign investor, which three things would you check before putting money in?")),

  (L("O'zbekiston imiji", "Имидж Узбекистана", "Uzbekistan's image"),
   L("Ma'ruza: O'zbekiston izchil rivojlanayotgan, demokratik, xalqaro huquqqa sodiq, tinchlik, insonparvarlik, ma'rifatparvarlik va "
     "bag'rikenglik g'oyalarini targ'ib qiluvchi davlat sifatida e'tirof etilmoqda; xorijiy sarmoyadorlar, ishbilarmonlar va turistlarning "
     "qiziqishi ortmoqda. Imijni shakllantirish va targ'ib qilishning yaxlit tizimi kerak. Mamlakatning betakror imij xususiyatlari:\n"
     "• boy madaniy, tarixiy, ma'naviy va intellektual meros;\n"
     "• ko'p asrlik davlatchilik, mintaqaning jahon sivilizatsiyasiga qo'shgan hissasi;\n"
     "• millatlararo va dinlararo bag'rikenglik, ijtimoiy totuvlik;\n"
     "• boy tabiiy resurslar;\n"
     "• rivojlangan transport va kommunikatsiya infratuzilmasi;\n"
     "• mafkuradan qat'i nazar teng huquqli hamkorlikka tayyorlik.\n"
     "Topshiriq: O'zbekistonni chet ellik do'stingizga bir daqiqada tanishtiring: qaysi uchta xususiyatni tanlaysiz?",
     "Лекция: Узбекистан признаётся как последовательно развивающееся, демократическое государство, верное международному праву, "
     "продвигающее идеи мира, гуманизма, просвещения и толерантности; растёт интерес иностранных инвесторов, деловых людей и туристов. Нужна "
     "целостная система формирования и продвижения имиджа. Неповторимые черты имиджа страны:\n"
     "• богатое культурное, историческое, духовное и интеллектуальное наследие;\n"
     "• многовековая государственность, вклад региона в мировую цивилизацию;\n"
     "• межнациональная и межрелигиозная толерантность, общественное согласие;\n"
     "• богатые природные ресурсы;\n"
     "• развитая транспортная и коммуникационная инфраструктура;\n"
     "• готовность к равноправному сотрудничеству независимо от идеологии.\n"
     "Задание: представьте Узбекистан иностранному другу за одну минуту: какие три черты вы выберете?",
     "The lecture: Uzbekistan is recognised as a steadily developing, democratic state loyal to international law that promotes peace, "
     "humanism, enlightenment and tolerance; foreign investors, business people and tourists are more and more interested. A whole system "
     "for shaping and promoting the image is needed. The country's unique image features:\n"
     "• a rich cultural, historical, spiritual and intellectual heritage;\n"
     "• centuries of statehood and the region's gift to world civilisation;\n"
     "• tolerance between nations and faiths, social harmony;\n"
     "• rich natural resources;\n"
     "• developed transport and communications;\n"
     "• readiness for equal cooperation whatever the ideology.\n"
     "Task: introduce Uzbekistan to a foreign friend in one minute: which three features do you choose?")),

  (L("Qaysi reytinglar muhim", "Какие рейтинги важны", "Which rankings matter"),
   L("Ma'ruza: jahonda 160 dan ortiq xalqaro reyting bor, ulardan 50 ga yaqini ta'siri yuqori. Global raqobatbardoshlik, biznes yuritish "
     "yengilligi, iqtisodiy erkinlik, sanoat raqobatbardoshligi, global innovatsiyalar, inson salohiyati indekslari, xorijiy investitsiyalar "
     "indikatorlari shular jumlasidan. Investorlar bitta agentlikka emas, bir nechta reytingga qaraydi. Investitsiya uchun eng muhimlaridan: "
     "Standard and Poor's, Moody's va Fitch Ratings agentliklarining suveren kredit reytinglari.",
     "Лекция: в мире более 160 международных рейтингов, из них около 50 очень влиятельных. Среди них индексы глобальной "
     "конкурентоспособности, лёгкости ведения бизнеса, экономической свободы, промышленной конкурентоспособности, глобальных инноваций, "
     "человеческого развития, индикаторы иностранных инвестиций. Инвесторы смотрят не на одно агентство, а на несколько рейтингов. Для "
     "инвестиций одни из важнейших — суверенные кредитные рейтинги агентств Standard and Poor's, Moody's и Fitch Ratings.",
     "The lecture: there are over 160 international rankings in the world, about 50 of them highly influential: global competitiveness, "
     "ease of doing business, economic freedom, industrial competitiveness, global innovation, human development and foreign investment "
     "indicators among them. Investors look at several rankings, not one agency. Among the most important for investment are the "
     "sovereign credit ratings of Standard and Poor's, Moody's and Fitch Ratings."),
   IMG("y9_indeks", L("Asosiy reytinglar va ularni tuzuvchilar", "Главные рейтинги и их составители", "The main rankings and who makes them"),
       per_lang=True)),

  (L("Davlat siyosati: hujjatlar", "Государственная политика: документы", "State policy: the documents"),
   L("Ma'ruza: 2017-2021 yillarga mo'ljallangan Harakatlar strategiyasi doirasida mamlakatning xalqaro mavqeini ko'tarish va "
     "ko'rsatkichlarni xolis baholash bo'yicha tizimli ishlar boshlandi. Asosiy hujjatlar:\n"
     "• 2018 yil 5 fevral va 13 iyul - Jahon banki va Xalqaro moliya korporatsiyasining \"Biznes yuritish\" hisobotidagi reytingni "
     "yaxshilash haqida qarorlar.\n"
     "• 2019 yil 25 fevral - \"O'zbekiston Respublikasining xalqaro reytinglar va indekslardagi o'rnini yaxshilash chora-tadbirlari "
     "to'g'risida\"gi qaror.\n"
     "• 2019 yil 8 oktyabr - Oliy ta'limni 2030 yilgacha rivojlantirish konsepsiyasi.\n"
     "• 2019 yil 2 noyabr - PQ-4502: huquqiy monitoring.\n"
     "• 2020 yil 19 may - adliya organlari haqida farmon.",
     "Лекция: в рамках Стратегии действий на 2017-2021 годы начата системная работа по повышению международного положения страны и "
     "объективной оценке показателей. Главные документы:\n"
     "• 5 февраля и 13 июля 2018 года — постановления об улучшении места в рейтинге Doing Business Всемирного банка и Международной "
     "финансовой корпорации.\n"
     "• 25 февраля 2019 года — постановление «О мерах по улучшению позиций Республики Узбекистан в международных рейтингах и индексах».\n"
     "• 8 октября 2019 года — Концепция развития высшего образования до 2030 года.\n"
     "• 2 ноября 2019 года — ПП-4502: правовой мониторинг.\n"
     "• 19 мая 2020 года — указ об органах юстиции.",
     "The lecture: under the Action Strategy for 2017-2021 systematic work began to raise the country's standing and to have its figures "
     "judged fairly. The main documents:\n"
     "• 5 February and 13 July 2018: resolutions on the place in the World Bank and IFC Doing Business ranking.\n"
     "• 25 February 2019: the resolution \"On measures to improve the Republic of Uzbekistan's positions in international rankings and "
     "indices\".\n"
     "• 8 October 2019: the Concept for developing higher education to 2030.\n"
     "• 2 November 2019: PQ-4502 on legal monitoring.\n"
     "• 19 May 2020: the decree on the justice bodies."),
   IMG("y9_qaror", L("Reytinglar bo'yicha hujjatlar, 2018-2020", "Документы о рейтингах, 2018-2020", "The rankings documents, 2018-2020"),
       per_lang=True)),

  (L("2019 yil 25 fevraldagi qaror", "Постановление от 25 февраля 2019 года", "The resolution of 25 February 2019"),
   L("Ma'ruza: qaror islohotlarni baholashning yaxlit va mustaqil tizimini va reytinglardagi o'rinni yaxshilash yo'llarini belgiladi. Uch "
     "asosiy yo'nalish:\n"
     "• 1) Milliy monitoring tizimi - O'zbekistonning xalqaro reytinglardagi o'rnini kuzatish va baholash;\n"
     "• 2) \"davlat xizmatlarining sirli mijozi\" instituti - xizmat sifati, aholining qoniqishi va xodimlarning mahoratini oshirish uchun;\n"
     "• 3) \"O'zbekiston Respublikasi xalqaro reytinglarda\" yagona portali - ochiq muloqot va axborot almashish uchun.\n"
     "Har bir indeks uchun mas'ul idora belgilandi: masalan, Huquq ustuvorligi indeksi bo'yicha milliy monitoringni Toshkent davlat yuridik "
     "universiteti olib boradi.\n"
     "Savol: \"sirli mijoz\" qanday ishlaydi deb o'ylaysiz? U davlat xizmatini qanday yaxshilaydi?",
     "Лекция: постановление определило целостную и независимую систему оценки реформ и пути улучшения мест в рейтингах. Три главных "
     "направления:\n"
     "• 1) Национальная система мониторинга — отслеживание и оценка мест Узбекистана в международных рейтингах;\n"
     "• 2) институт «тайного клиента государственных услуг» — для качества услуг, удовлетворённости населения и мастерства сотрудников;\n"
     "• 3) единый портал «Республика Узбекистан в международных рейтингах» — для открытого диалога и обмена информацией.\n"
     "За каждый индекс назначено ответственное ведомство: например, национальный мониторинг по Индексу верховенства права ведёт "
     "Ташкентский государственный юридический университет.\n"
     "Вопрос: как, по-вашему, работает «тайный клиент»? Как он улучшает государственные услуги?",
     "The lecture: the resolution set up a whole, independent system for judging the reforms and ways to improve the places in rankings. "
     "Three main lines:\n"
     "• 1) a National Monitoring System that tracks and assesses Uzbekistan's places in world rankings;\n"
     "• 2) the \"mystery shopper of public services\", to raise the quality of services, people's satisfaction and staff skills;\n"
     "• 3) a single portal, \"The Republic of Uzbekistan in international rankings\", for open dialogue and information.\n"
     "Each index got a responsible body: national monitoring of the Rule of Law Index, for example, is run by Tashkent State University "
     "of Law.\n"
     "Question: how do you think a \"mystery shopper\" works? How does it improve public services?")),

  (L("Oliy ta'lim va huquq", "Высшее образование и право", "Higher education and law"),
   L("Ma'ruza:\n"
     "• 2019 yil 8 oktyabrdagi farmon bilan Oliy ta'limni 2030 yilgacha rivojlantirish konsepsiyasi tasdiqlandi: davlat-xususiy sheriklik; "
     "kamida 10 ta OTMni QS, Times Higher Education yoki ARWU reytinglarining birinchi 1000 taligiga, jumladan O'zbekiston Milliy "
     "universiteti va Samarqand davlat universitetini birinchi 500 taligiga kiritish; OTMlarning akademik mustaqilligi; nodavlat "
     "notijorat Respublika oliy ta'lim kengashi.\n"
     "• 2019 yil 2 noyabrdagi PQ-4502: huquqiy monitoringning zamonaviy mexanizmlari. Har bir hujjat qonunchilik texnikasi bo'yicha puxta "
     "bo'lsa, normalar ziddiyati ham, korrupsiya xavfi ham kamayadi.\n"
     "• 2020 yil 19 maydagi farmon Adliya vazirligiga reytinglarda o'rinni yaxshilashga to'sqinlik qilayotgan huquqiy omillarni chuqur "
     "o'rganishni topshirdi.\n"
     "Topshiriq: o'z universitetingiz qaysi xalqaro reytingda bor? Uning saytidan toping.",
     "Лекция:\n"
     "• Указом от 8 октября 2019 года утверждена Концепция развития высшего образования до 2030 года: государственно-частное партнёрство; "
     "не менее 10 вузов — в первую тысячу рейтингов QS, Times Higher Education или ARWU, в том числе Национальный университет Узбекистана "
     "и Самаркандский государственный университет — в первые 500; академическая самостоятельность вузов; негосударственный "
     "некоммерческий Республиканский совет по высшему образованию.\n"
     "• ПП-4502 от 2 ноября 2019 года: современные механизмы правового мониторинга. Если каждый документ безупречен по законодательной "
     "технике, меньше и коллизий норм, и риска коррупции.\n"
     "• Указ от 19 мая 2020 года поручил Минюсту глубоко изучить правовые факторы, мешающие улучшению мест в рейтингах.\n"
     "Задание: в каком международном рейтинге есть ваш университет? Найдите на его сайте.",
     "The lecture:\n"
     "• A decree of 8 October 2019 approved the Concept for developing higher education to 2030: public-private partnership; at least 10 "
     "universities in the top 1,000 of QS, Times Higher Education or ARWU, with the National University of Uzbekistan and Samarkand State "
     "University in the top 500; academic independence for universities; a non-governmental, non-profit Republican Council for Higher "
     "Education.\n"
     "• PQ-4502 of 2 November 2019: modern legal monitoring. When every act is well drafted, there are fewer clashes between norms and less "
     "risk of corruption.\n"
     "• The decree of 19 May 2020 told the Ministry of Justice to study in depth the legal obstacles to better places in rankings.\n"
     "Task: in which world ranking is your own university? Find it on its website.")),

  (L("O'zbekiston reytinglarda", "Узбекистан в рейтингах", "Uzbekistan in the rankings"),
   L("Ma'ruza raqamlari: korrupsiyani idrok etish indeksi (2019) - 153-o'rin, 25 ball; huquq ustuvorligi (2019) - 92-o'rin; matbuot "
     "erkinligi - 156-o'rin (2019 yilda 160); demokratiya indeksi - 165 davlat ichida 157-o'rin. (O'qituvchi: ma'ruzada korrupsiya indeksi "
     "uchun \"183 davlat\", huquq ustuvorligi uchun \"128 davlat\" deyilgan; 2019 yil hisobotlarida 180 va 126 davlat bor, grafikda shu "
     "raqamlar.)",
     "Цифры лекции: индекс восприятия коррупции (2019) — 153-е место, 25 баллов; верховенство права (2019) — 92-е место; свобода прессы — "
     "156-е место (в 2019 году 160-е); индекс демократии — 157-е место из 165 государств. (Учителю: в лекции для индекса коррупции сказано "
     "«183 страны», для верховенства права — «128»; в отчётах 2019 года 180 и 126 стран, на графике эти числа.)",
     "The lecture's figures: Corruption Perceptions Index (2019), 153rd with 25 points; Rule of Law (2019), 92nd; press freedom, 156th "
     "(160th in 2019); Democracy Index, 157th of 165 states. (For the teacher: the lecture says \"183 countries\" for the corruption index "
     "and \"128\" for the rule of law; the 2019 reports cover 180 and 126 countries, and the chart uses those.)"),
   IMG("y9_reyting", L("O'zbekiston xalqaro reytinglarda (ma'ruza vaqtida)", "Узбекистан в международных рейтингах (на время лекции)",
                       "Uzbekistan in world rankings (when the lecture was written)"), per_lang=True)),

  (L("Korrupsiya va huquq ustuvorligi", "Коррупция и верховенство права", "Corruption and the rule of law"),
   L("Ma'ruza:\n"
     "• Transparency International indeksi (2019): 153-o'rin, 100 ballik tizimda 25 ball; 2018 yilda 23 ball edi - atigi 2 ballga o'sish. "
     "Ma'ruza buni salbiy natija deb baholaydi.\n"
     "• World Justice Project huquq ustuvorligi indeksi (2019): 92-o'rin (91-o'rinda Filippin, 93-da Tanzaniya); o'sish atigi 4 pog'ona.\n"
     "• Maqsad: sudga qadar ish yuritishni tubdan isloh qilib, 2022 yilgacha bu indeksda kamida 50 pog'ona ko'tarilish; buning uchun ilg'or "
     "davlatlar qonunchiligini qiyosiy o'rganish.\n"
     "Savol: korrupsiya idroki qanday o'lchanadi? Nega u investitsiyaga ta'sir qiladi?",
     "Лекция:\n"
     "• Индекс Transparency International (2019): 153-е место, 25 баллов из 100; в 2018 году было 23 балла — рост всего на 2 балла. Лекция "
     "оценивает это как отрицательный результат.\n"
     "• Индекс верховенства права World Justice Project (2019): 92-е место (91-е — Филиппины, 93-е — Танзания); рост всего на 4 позиции.\n"
     "• Цель: коренным образом реформировать досудебное производство и к 2022 году подняться в этом индексе не менее чем на 50 позиций; "
     "для этого сравнительно изучать законодательство передовых стран.\n"
     "Вопрос: как измеряется восприятие коррупции? Почему оно влияет на инвестиции?",
     "The lecture:\n"
     "• The Transparency International index (2019): 153rd, 25 points out of 100; it was 23 points in 2018, a rise of only 2. The lecture "
     "calls this a poor result.\n"
     "• The World Justice Project Rule of Law Index (2019): 92nd (the Philippines 91st, Tanzania 93rd); a rise of only 4 places.\n"
     "• The aim: reform the pre-trial stage deeply and climb at least 50 places in this index by 2022, by comparing the laws of leading "
     "countries.\n"
     "Question: how is the perception of corruption measured? Why does it affect investment?")),

  (L("Matbuot erkinligi va demokratiya", "Свобода прессы и демократия", "Press freedom and democracy"),
   L("Ma'ruza:\n"
     "• \"Chegarasiz reportyorlar\" (Reporters Without Borders) indeksi: 156-o'rin (2019 yilda 160-o'rin). Vazifa: ommaviy axborot "
     "vositalarining erkin ishlashi uchun aniq huquqiy kafolatlar, axborot manbalarini himoya qilish mexanizmlari.\n"
     "• The Economist Intelligence Unit demokratiya indeksi: besh kategoriya bo'yicha past ko'rsatkichlar tufayli 165 suveren davlat ichida "
     "157-o'rin. Vazifa: saylov tizimidagi huquqiy muammolar, fuqarolar erkinligi va siyosiy madaniyat bo'yicha qonunchilikni isloh qilish.\n"
     "• Ma'ruza: bu indeksni faqat davlat emas, fuqarolarning siyosiy faolligi ham belgilaydi.\n"
     "Topshiriq: demokratiya indeksining besh kategoriyasini toping va har biri uchun bitta misol keltiring.",
     "Лекция:\n"
     "• Индекс «Репортёров без границ»: 156-е место (в 2019 году 160-е). Задача: чёткие правовые гарантии свободной работы СМИ, механизмы "
     "защиты источников информации.\n"
     "• Индекс демократии The Economist Intelligence Unit: из-за низких показателей по пяти категориям — 157-е место из 165 суверенных "
     "государств. Задача: реформировать законодательство о выборах, гражданских свободах и политической культуре.\n"
     "• Лекция: этот индекс определяет не только государство, но и политическая активность граждан.\n"
     "Задание: найдите пять категорий индекса демократии и приведите пример для каждой.",
     "The lecture:\n"
     "• The Reporters Without Borders index: 156th (160th in 2019). The task: clear legal guarantees for free media and ways to protect "
     "sources.\n"
     "• The Economist Intelligence Unit Democracy Index: 157th of 165 sovereign states because of low scores in its five categories. The "
     "task: reform the law on elections, civil liberties and political culture.\n"
     "• The lecture: this index depends not only on the state but also on citizens' political activity.\n"
     "Task: find the Democracy Index's five categories and give an example for each.")),

  (L("\"Biznes yuritish\" reytingi", "Рейтинг Doing Business", "The Doing Business ranking"),
   L("Ma'ruza: 2018 yil 5 fevraldagi qarorda aytilishicha, oxirgi 5 yilda O'zbekiston \"Biznes yuritish\" reytingida 190 mamlakat orasida "
     "146-o'rindan 76-o'ringa ko'tarildi. Ammo qurilishga ruxsat olish, mulkni ro'yxatdan o'tkazish va tashqi savdoda ortiqcha byurokratiya "
     "qolgan. Strategik maqsad: 2022 yilgacha birinchi yigirmatalikka mos sharoit, ya'ni yana kamida 56 pog'ona ko'tarilish.\n"
     "• Qo'shimcha (Jahon banki hisobotlari): O'zbekiston 2018 yilgi hisobotda 74-, 2019 yilgisida 76-, 2020 yilgisida 69-o'rinda bo'lgan. "
     "2021 yil sentyabrda Jahon banki \"Biznes yuritish\" hisobotini chiqarishni to'xtatdi. (O'qituvchi: qarordagi 146 va 76 raqamlarini "
     "asl matn bilan tekshiring.)\n"
     "Savol: nega bitta reyting yopilsa, mamlakatlar boshqa indekslarga e'tibor qaratadi?",
     "Лекция: по словам постановления от 5 февраля 2018 года, за последние 5 лет Узбекистан поднялся в рейтинге Doing Business со 146-го "
     "на 76-е место из 190 стран. Но остаются лишние бюрократические процедуры при получении разрешений на строительство, регистрации "
     "собственности и во внешней торговле. Стратегическая цель: к 2022 году условия уровня первой двадцатки, то есть подняться ещё минимум "
     "на 56 позиций.\n"
     "• Дополнение (отчёты Всемирного банка): Узбекистан был 74-м в отчёте 2018 года, 76-м в 2019 и 69-м в 2020. В сентябре 2021 года "
     "Всемирный банк прекратил выпуск доклада Doing Business. (Учителю: сверьте числа 146 и 76 с текстом постановления.)\n"
     "Вопрос: почему, когда один рейтинг закрывается, страны переключаются на другие индексы?",
     "The lecture: according to the resolution of 5 February 2018, over the past 5 years Uzbekistan rose in Doing Business from 146th to "
     "76th of 190 countries. Yet red tape remained in building permits, property registration and foreign trade. The strategic aim: "
     "conditions worthy of the top 20 by 2022, at least 56 more places.\n"
     "• Note (World Bank reports): Uzbekistan was 74th in the 2018 report, 76th in 2019 and 69th in 2020. In September 2021 the World "
     "Bank stopped publishing Doing Business. (For the teacher: check the figures 146 and 76 against the resolution's text.)\n"
     "Question: why, when one ranking closes, do countries turn to other indices?")),

  (L("Kredit reytingi va investitsiya indekslari", "Кредитный рейтинг и инвестиционные индексы", "Credit ratings and investment indices"),
   L("Ma'ruza:\n"
     "• Standard and Poor's, Moody's, Fitch Ratings suveren kredit reytingiga O'zbekistonni kiritish ishlari boshlandi - ijobiy holat, "
     "ammo hali ko'ngildagidek emas. (Qo'shimcha: 2018 yil dekabrida Fitch va S&P O'zbekistonga birinchi bor \"BB-\" reytingini berdi, Moody's \"B1\" "
     "berdi; o'qituvchi tekshirsin.)\n"
     "• To'g'ridan-to'g'ri investitsiyalar indeksi (FDI index) 62 mamlakatda 22 sohada investitsiyaga qonunchilik to'siqlarini tahlil "
     "qiladi; A.T. Kearney kompaniyasining \"FDI Confidence\" indeksi investitsiya ishonchliligi bo'yicha mamlakatlarni baholaydi; "
     "ma'ruza vaqtida O'zbekiston bu indekslarda yo'q edi.\n"
     "• Ma'ruza: ichki muhit qanchalik qulay bo'lmasin, uning xalqaro targ'iboti yetarli bo'lmasa, bir joyda depsinib turiladi.\n"
     "Savol: kredit reytingi davlatning qarz olish narxiga qanday ta'sir qiladi?",
     "Лекция:\n"
     "• Начата работа по включению Узбекистана в суверенные кредитные рейтинги Standard and Poor's, Moody's, Fitch Ratings — это хорошо, "
     "но пока не так, как хотелось бы. (Дополнение: в декабре 2018 года Fitch и S&P впервые дали Узбекистану рейтинг «BB-», Moody's — "
     "«B1»; учителю проверить.)\n"
     "• Индекс прямых иностранных инвестиций (FDI index) анализирует законодательные препятствия для инвестиций в 62 странах по 22 "
     "отраслям; индекс «FDI Confidence» компании A.T. Kearney оценивает страны по надёжности для инвестиций; на время лекции Узбекистана в "
     "этих индексах не было.\n"
     "• Лекция: как бы ни был удобен внутренний климат, без достаточного продвижения за рубежом дело стоит на месте.\n"
     "Вопрос: как кредитный рейтинг влияет на цену заимствований государства?",
     "The lecture:\n"
     "• Work began on including Uzbekistan in the sovereign credit ratings of Standard and Poor's, Moody's and Fitch Ratings: good, but "
     "not yet as it should be. (Note: in December 2018 Fitch and S&P first rated Uzbekistan \"BB-\", and Moody's gave \"B1\"; for "
     "the teacher to check.)\n"
     "• The FDI index analyses the legal obstacles to investment in 62 countries and 22 sectors; A.T. Kearney's \"FDI Confidence\" index "
     "rates countries by investors' confidence; when the lecture was written Uzbekistan was in neither.\n"
     "• The lecture: however good the climate at home, without enough promotion abroad things stand still.\n"
     "Question: how does a credit rating change what a state pays to borrow?")),

  (L("Takliflar: reytinglarga qanday kirish", "Предложения: как войти в рейтинги", "Proposals: how to enter the rankings"),
   L("Ma'ruza: \"Biznes yuritish\" qarorini bajarish uchun mas'ul idoralarga takliflar:\n"
     "• Global raqobatbardoshlik indeksida (GCI) qatnashish uchun tashkiliy-huquqiy asos va milliy markazlar;\n"
     "• ekspertlar jamoasi va milliy tadqiqotlar: kuchli va zaif tomonlarni aniqlash;\n"
     "• MDHdagi muvaffaqiyatli tajribani yig'ish uchun kraudsorsing platformasi;\n"
     "• xorijiy ekspertlar va olimlar bilan xalqaro konferensiyalar, bosqichma-bosqich dastur;\n"
     "• GCI ko'rsatkichlariga mos kelmaydigan joylarni tuzatish uchun milliy dastur;\n"
     "• yangi qonun va qarorlarda \"global indekslar talablariga muvofiqlik\" majburiy tamoyili.\n"
     "Xulosa: reytinglar - davlat boshqaruvi sifati, turmush darajasi, inson huquqlari, investorlar uchun muhit va raqobatbardoshlikning "
     "ko'zgusi; ular inson qadrini ulug'lash maqsadiga xizmat qiladi.",
     "Лекция: предложения ответственным ведомствам по исполнению постановления о Doing Business:\n"
     "• организационно-правовая основа и национальные центры для участия в Индексе глобальной конкурентоспособности (GCI);\n"
     "• команда экспертов и национальные исследования: найти сильные и слабые стороны;\n"
     "• краудсорсинговая платформа для сбора удачного опыта стран СНГ;\n"
     "• международные конференции с зарубежными экспертами и учёными, поэтапная программа;\n"
     "• национальная программа по устранению несоответствий показателям GCI;\n"
     "• обязательный принцип «соответствия требованиям глобальных индексов» в новых законах и постановлениях.\n"
     "Вывод: рейтинги — зеркало качества управления, уровня жизни, прав человека, климата для инвесторов и конкурентоспособности; они "
     "служат цели возвеличивания достоинства человека.",
     "The lecture: proposals to the bodies carrying out the Doing Business resolution:\n"
     "• a legal and organisational base and national centres for joining the Global Competitiveness Index (GCI);\n"
     "• a team of experts and national studies to find the strong and weak points;\n"
     "• a crowdsourcing platform to gather the successful experience of CIS countries;\n"
     "• international conferences with foreign experts and scholars and a step-by-step programme;\n"
     "• a national programme to fix what falls short of the GCI indicators;\n"
     "• a binding principle that new laws and resolutions \"comply with the global indices\".\n"
     "Conclusion: rankings mirror the quality of government, living standards, human rights, the climate for investors and "
     "competitiveness; they serve the aim of honouring human dignity.")),

  (L("Mustahkamlash uchun savol va topshiriqlar", "Вопросы и задания для закрепления", "Review questions and tasks"),
   L("• Nega davlatlar xalqaro reytinglarda yuqori o'rin olishga intiladi?\n"
     "• O'zbekiston imijining betakror xususiyatlarini sanang.\n"
     "• 2019 yil 25 fevraldagi qarorning uch yo'nalishini ayting.\n"
     "• Oliy ta'lim konsepsiyasi 2030 yilgacha qanday maqsad qo'ydi?\n"
     "• Korrupsiyani idrok etish va huquq ustuvorligi indekslarini kimlar tuzadi?\n"
     "• \"Biznes yuritish\" reytingida qanday maqsad qo'yilgan edi va bu reyting bilan nima bo'ldi?\n"
     "• Suveren kredit reytingini qaysi agentliklar beradi?\n"
     "• Topshiriq: bitta indeksni tanlang, uning eng so'nggi hisobotidan O'zbekiston o'rnini toping va ma'ruza raqami bilan solishtiring.",
     "• Почему государства стремятся занять высокие места в международных рейтингах?\n"
     "• Перечислите неповторимые черты имиджа Узбекистана.\n"
     "• Назовите три направления постановления от 25 февраля 2019 года.\n"
     "• Какую цель поставила Концепция высшего образования до 2030 года?\n"
     "• Кто составляет индексы восприятия коррупции и верховенства права?\n"
     "• Какая цель ставилась в рейтинге Doing Business и что стало с этим рейтингом?\n"
     "• Какие агентства присваивают суверенный кредитный рейтинг?\n"
     "• Задание: выберите один индекс, найдите место Узбекистана в его последнем отчёте и сравните с цифрой лекции.",
     "• Why do states try to rank high in world rankings?\n"
     "• List the unique features of Uzbekistan's image.\n"
     "• Name the three lines of the resolution of 25 February 2019.\n"
     "• What aim did the higher education concept to 2030 set?\n"
     "• Who makes the Corruption Perceptions and Rule of Law indices?\n"
     "• What aim was set in Doing Business, and what happened to that ranking?\n"
     "• Which agencies give sovereign credit ratings?\n"
     "• Task: pick one index, find Uzbekistan's place in its latest report and compare it with the lecture's figure.")),
]
