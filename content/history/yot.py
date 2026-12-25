# Yangi O'zbekiston tarixi (YOT): the lectures the owner's father gave (12 topics, docs: YO_T_maruza_matni_*.docx,
# program YOT dastur). Texts follow the lectures; dates and names are the lectures' own, unless marked
# 'src' (a well-known outside source, named). Uzbek in Latin with ' (o', g'). Each topic:
#   t: title, ic: emoji, why: why it matters (summary), th: theory slides [(heading, text)],
#   sc: the drawing (a scene of app/history/hist_stage.js), quiz: [(question, [answers], right index, why)].
from content.history.base import L, Q, TL, EV, PIC, MAP, ST, SCH, N, BAT, BARS, PARL, styles

TOPICS = []
T = lambda **k: TOPICS.append(k)

# ------------------------------------------------------------------------------------------------ 1
T(id='yot1', ic='📜',
  t=L("Kirish: fanning predmeti, maqsadi va tamoyillari", "Введение: предмет, цель и принципы курса", "Introduction: the subject, its aims and principles"),
  why=L("Tarix arabcha so'z bo'lib, \"o'tmish\", \"o'tgan voqealar haqida aniq hikoya\" degani. \"O'zbekistonning eng yangi tarixi\" "
        "Vatanimizning mustaqillikka erishgan kundan bugungacha bosib o'tgan yo'lini xolis o'rganadi: siyosat, iqtisodiyot, madaniyat va "
        "ma'naviyat. Bu mavzu fan nimani, qanday usullar bilan va qaysi manbalarga tayanib o'rganishini ko'rsatadi.",
        "«Тарих» — арабское слово: «прошлое», «точный рассказ о былых событиях». Курс «Новейшая история Узбекистана» "
        "беспристрастно изучает путь страны от дня независимости до наших дней: политику, экономику, культуру и духовную жизнь. "
        "Эта тема показывает, что изучает курс, какими методами и на какие источники он опирается.",
        "\"Tarix\" is an Arabic word meaning \"the past\", \"an exact account of past events\". The course \"The newest history of "
        "Uzbekistan\" studies, without bias, the road the country has travelled from independence to today: politics, economy, culture "
        "and spiritual life. This topic shows what the course studies, by which methods and from which sources."),
  th=[
    (L("Tarix nima?", "Что такое история?", "What is history?"),
     L("Tarix butun insoniyatning uzoq o'tmishdan bugungacha bosib o'tgan yo'lini, avloddan avlodga o'tgan tajribasini o'rganadi. "
       "O'zbekiston hududida mustaqil davlat tuzilmalari miloddan avvalgi birinchi ming yillik boshlaridayoq paydo bo'lgan va qariyb "
       "3000 yil davomida takomillashib borgan.",
       "История изучает путь человечества от далёкого прошлого до наших дней и опыт, переданный от поколения к поколению. "
       "На территории Узбекистана самостоятельные государственные образования появились уже в начале I тысячелетия до н. э. "
       "и совершенствовались почти 3000 лет.",
       "History studies the road humanity has travelled from the distant past to today and the experience handed from generation to "
       "generation. On the land of Uzbekistan independent states appeared already at the start of the 1st millennium BC and developed "
       "for almost 3000 years.")),
    (L("Buyuk ajdodlar", "Великие предки", "Great ancestors"),
     L("Ma'ruzada nomlari keltirilgan allomalar: Muhammad Muso al-Xorazmiy, Abu Nasr Forobiy, Ahmad al-Farg'oniy, Abu Ali ibn Sino, "
       "Abu Rayhon Beruniy, Imom al-Buxoriy, Abu Iso at-Termiziy, Bahouddin Naqshband, Ahmad Yassaviy, Amir Temur, Mirzo Ulug'bek, "
       "Alisher Navoiy, Zahiriddin Muhammad Bobur. Ular bilan butun turkiy dunyo va jahon xalqlari faxrlanadi.",
       "Учёные и деятели, названные в лекции: Мухаммад Муса аль-Хорезми, Абу Наср Фараби, Ахмад аль-Фергани, Абу Али ибн Сина, "
       "Абу Райхан Беруни, имам аль-Бухари, Абу Иса ат-Термизи, Бахауддин Накшбанд, Ахмад Яссави, Амир Темур, Мирзо Улугбек, "
       "Алишер Навои, Захириддин Мухаммад Бабур. Ими гордится весь тюркский мир и народы мира.",
       "The scholars and statesmen the lecture names: Muhammad Musa al-Khwarizmi, Abu Nasr Farabi, Ahmad al-Farghani, Abu Ali ibn Sina, "
       "Abu Rayhan Beruni, Imam al-Bukhari, Abu Isa at-Tirmidhi, Bahauddin Naqshband, Ahmad Yasawi, Amir Temur, Mirzo Ulugbek, "
       "Alisher Navoi, Zahiriddin Muhammad Babur. The whole Turkic world and the peoples of the world are proud of them.")),
    (L("Fanning predmeti", "Предмет курса", "The subject of the course"),
     L("Predmeti: Vatanimizning davlat mustaqilligini qo'lga kiritishidan hozirgi kungacha bo'lgan yo'li, ijtimoiy-siyosiy, iqtisodiy, "
       "madaniy va ma'naviy hayotini xolis o'rganish. Fan milliy huquqiy davlat qurilishi, fuqarolik jamiyati, erkin bozor iqtisodiyoti "
       "va jahon hamjamiyatiga integratsiyani o'rgatadi. Obyekti (makoni) - O'zbekiston tarixi; predmeti - shu obyekt ichidagi aniq "
       "tarixiy-madaniy jarayon.",
       "Предмет — путь страны от обретения государственной независимости до наших дней, её общественно-политическая, экономическая, "
       "культурная и духовная жизнь, изученные беспристрастно. Курс изучает строительство правового государства, гражданское общество, "
       "рыночную экономику и интеграцию в мировое сообщество. Объект (пространство) — история Узбекистана; предмет — конкретный "
       "историко-культурный процесс внутри этого объекта.",
       "Its subject: the country's road from winning state independence to today, its social-political, economic, cultural and "
       "spiritual life, studied without bias. The course covers building a state of law, civil society, a free market economy and "
       "joining the world community. Its object (the place) is the history of Uzbekistan; its subject is the exact historical and "
       "cultural process inside that object.")),
    (L("Fanning xususiyatlari", "Особенности курса", "What makes the course special"),
     L("a) o'tmishga qaraydi, undan saboq va xulosa chiqaradi; b) boshqa ijtimoiy fanlarga nisbatan aniq fan: voqealar qat'iy xronologik "
       "ketma-ketlikda, sabab va oqibati bilan o'rganiladi, hatto matematik usullar qo'llanadi; v) taraqqiyot va tanazzul sabablaridan "
       "kelajak uchun xulosa chiqaradi; g) jamiyatning barcha tomonlarini bir butunlikda o'rganadi. Falsafa, siyosatshunoslik, iqtisodiyot "
       "nazariyasi, etnografiya, manbashunoslik, arxeologiya va arxivshunoslik unga yordam beradi.",
       "а) обращён к прошлому, извлекает из него уроки; б) по сравнению с другими общественными науками — точная наука: события "
       "изучаются в строгой хронологии, с причинами и следствиями, применяются даже математические методы; в) из причин подъёма и "
       "упадка делает выводы на будущее; г) изучает все стороны общества в единстве. Ему помогают философия, политология, экономическая "
       "теория, этнография, источниковедение, археология и архивоведение.",
       "a) it looks at the past and draws lessons from it; b) compared with other social sciences it is exact: events are studied in "
       "strict chronological order, with causes and effects, even with mathematical methods; c) from the causes of rise and decline it "
       "draws conclusions for the future; d) it studies all sides of society as one whole. Philosophy, political science, economics, "
       "ethnography, source studies, archaeology and archive studies help it.")),
    (L("1-tamoyil: dialektika", "Принцип 1: диалектика", "Principle 1: dialectics"),
     L("Olam yagona va yaxlit: voqealar o'zaro bog'langan, uzluksiz harakatda va ziddiyatli taraqqiyotda. Bu usulni Geraklit, Aristotel, "
       "Xorazmiy, Forobiy, Beruniy, Ibn Sino, Spinoza, Gegel rivojlantirgan. Shu sabab O'zbekiston tarixi qo'shni xalqlar - qozoq, "
       "qirg'iz, qoraqalpoq, turkman, tojik, afg'on va boshqalar tarixi bilan bog'liq holda, bir xalqni boshqasiga qarama-qarshi "
       "qo'ymasdan o'rganiladi.",
       "Мир един и целостен: события взаимосвязаны, находятся в непрерывном движении и противоречивом развитии. Метод развивали "
       "Гераклит, Аристотель, Хорезми, Фараби, Беруни, Ибн Сина, Спиноза, Гегель. Поэтому история Узбекистана изучается в связи "
       "с историей соседей — казахов, кыргызов, каракалпаков, туркмен, таджиков, афганцев и других, не противопоставляя народы.",
       "The world is one whole: events are linked, in constant motion and in development through contradictions. Heraclitus, "
       "Aristotle, Khwarizmi, Farabi, Beruni, Ibn Sina, Spinoza and Hegel developed the method. So the history of Uzbekistan is studied "
       "together with that of its neighbours, Kazakhs, Kyrgyz, Karakalpaks, Turkmens, Tajiks, Afghans and others, without setting one "
       "people against another.")),
    (L("2-3-tamoyillar: xolislik va tarixiylik", "Принципы 2–3: объективность и историзм", "Principles 2–3: objectivity and historicism"),
     L("Xolislik: voqeaga tegishli barcha faktlar birga tekshiriladi; faqat \"mos keladigan\" faktlarni tanlash bir tomonlama xulosaga "
       "olib keladi. Tarixiylik: har bir voqea o'z davrining aniq sharoitida o'rganiladi - qachon, qanday sharoitda paydo bo'ldi, "
       "qanday bosqichlardan o'tdi, tarixdagi o'rni qanday. O'tmish hozirni tayyorlaydi, hozir kelajakni yaratadi.",
       "Объективность: проверяются все факты, относящиеся к событию; выбор только «удобных» фактов ведёт к однобоким выводам. "
       "Историзм: каждое событие изучается в конкретных условиях своего времени — когда и как возникло, через какие этапы прошло, "
       "каково его место в истории. Прошлое готовит настоящее, настоящее создаёт будущее.",
       "Objectivity: all the facts about an event are examined together; picking only the \"convenient\" ones gives a one-sided "
       "conclusion. Historicism: every event is studied in the real conditions of its own time: when and how it arose, which stages it "
       "passed, what its place in history is. The past prepares the present, and the present makes the future.")),
    (L("4-6-tamoyillar", "Принципы 4–6", "Principles 4–6"),
     L("Ijtimoiy yondashuv: jamiyatning barcha tabaqalari manfaatini hisobga olish; davlat arboblarini faqat boy tabaqadan chiqqani uchun "
       "qoralash adolatdan emas. Vorisiylik: milliy qadriyatlar, an'analar, diniy e'tiqodlarni tarixiy xotira sifatida hurmat qilish. "
       "Milliy istiqlol g'oyasi: tarixga Vatan manfaati nuqtai nazaridan yondashish. Bulardan tashqari taqqoslash, davrlashtirish, "
       "sotsiologik, statistik va matematik usullar qo'llanadi.",
       "Социальный подход: учитывать интересы всех слоёв общества; осуждать государственных деятелей лишь за знатное происхождение "
       "несправедливо. Преемственность: уважать национальные ценности, традиции, религиозные верования как историческую память. "
       "Идея национальной независимости: подходить к истории с точки зрения интересов Родины. Применяются также сравнение, "
       "периодизация, социологические, статистические и математические методы.",
       "The social approach: weigh the interests of every layer of society; condemning statesmen only for being born rich is unjust. "
       "Continuity: respect national values, traditions and beliefs as historical memory. The idea of national independence: look at "
       "history from the point of view of the Motherland's interests. Comparison, periodisation, sociological, statistical and "
       "mathematical methods are used as well.")),
    (L("Manbalar", "Источники", "Sources"),
     L("Eng qadimgi manba - zardushtiylarning muqaddas kitobi \"Avesto\". Yunon tarixchilari (Gerodot, Arrian), Xitoy yilnomalari, "
       "Forobiy, Beruniy, Narshaxiyning asarlari, \"Temur tuzuklari\", Ulug'bek asarlari ham manba. O'zbekiston hududida yozuv "
       "miloddan avvalgi V-IV asrlarda paydo bo'lgan (Xorazm sopol idishlaridagi yozuvlar), so'g'd yozuvi - miloddan avvalgi III-II "
       "asrlardan. Bugungi kitob fondlarida 100 000 dan ziyod qo'lyozma saqlanadi (Prezidentning Oliy Majlisga Murojaatnomasi).",
       "Древнейший источник — священная книга зороастрийцев «Авеста». Источники также — греческие историки (Геродот, Арриан), "
       "китайские хроники, труды Фараби, Беруни, Наршахи, «Уложение Темура», труды Улугбека. Письменность на территории Узбекистана "
       "появилась в V–IV вв. до н. э. (надписи на хорезмийской керамике), согдийское письмо — с III–II вв. до н. э. В книжных фондах "
       "страны хранится более 100 000 рукописей (Послание Президента Олий Мажлису).",
       "The oldest source is the holy book of the Zoroastrians, the Avesta. Greek historians (Herodotus, Arrian), Chinese chronicles, "
       "the works of Farabi, Beruni and Narshakhi, the Code of Temur and Ulugbek's works are sources too. Writing on the land of "
       "Uzbekistan appeared in the 5th-4th centuries BC (inscriptions on Khorezm pottery), Sogdian script from the 3rd-2nd centuries BC. "
       "The country's book collections keep more than 100,000 manuscripts (the President's Address to the Oliy Majlis).")),
    (L("\"Tarixiy xotirasiz kelajak yo'q\"", "«Без исторической памяти нет будущего»", "\"There is no future without historical memory\""),
     L("I.A. Karimovning shu nomli asarida Vatan tarixini haqqoniy yozish muammosi ko'tariladi: mustaqillik tarixni voqealar qanday "
       "bo'lgan bo'lsa, shunday xolis o'rganish imkonini berdi. O'zbek olimlari Temuriylar davri, XIX asr oxiri - XX asr boshlari "
       "tarixini yangidan kashf etdi. Endi asosiy vazifa - tarixiy tahlilni ilmiy jihatdan xolis va halol amalga oshirish.",
       "В одноимённой работе И. А. Каримова поднимается проблема правдивого написания истории Родины: независимость дала возможность "
       "изучать историю беспристрастно, такой, какой она была. Узбекские учёные заново открыли эпоху Темуридов, историю конца XIX — "
       "начала XX века. Теперь главная задача — научно объективный и честный исторический анализ.",
       "I.A. Karimov's work of that name raises the problem of writing the history of the Motherland truthfully: independence made it "
       "possible to study history as it really was. Uzbek scholars rediscovered the Timurid era and the late 19th - early 20th century. "
       "The main task now is a scientifically objective and honest historical analysis.")),
  ],
  sc=SCH(nodes=[
      N('core', L("Xolis tarix", "Объективная история", "Objective history"), 0, 0, '#c9a227'),
      N('dia', L("Dialektika", "Диалектика", "Dialectics"), -2.4, 1.3, '#3a86ff'),
      N('obj', L("Xolislik", "Объективность", "Objectivity"), 0, 2.2, '#13a58a'),
      N('hist', L("Tarixiylik", "Историзм", "Historicism"), 2.4, 1.3, '#ff8a3d'),
      N('soc', L("Ijtimoiy yondashuv", "Социальный подход", "Social approach"), -2.4, -1.3, '#7c5cff'),
      N('cont', L("Vorisiylik", "Преемственность", "Continuity"), 0, -2.2, '#e05d7b'),
      N('nat', L("Milliy istiqlol g'oyasi", "Идея независимости", "Idea of independence"), 2.4, -1.3, '#2a9d8f'),
    ], links=[('core', k) for k in ('dia', 'obj', 'hist', 'soc', 'cont', 'nat')],
    st=[ST(L("Tarixni o'rganish tamoyillari", "Принципы изучения истории", "The principles of studying history"),
           L("Markazda - xolis, haqqoniy tarix. Uni olti tamoyil ushlab turadi; har birini bosib ko'ring.",
             "В центре — объективная, правдивая история. Её держат шесть принципов; нажмите любой.",
             "In the centre is objective, truthful history. Six principles hold it up; tap any of them."), on=['core']),
       ST(L("Dialektika", "Диалектика", "Dialectics"),
          L("Voqealar o'zaro bog'langan va doim o'zgaradi: O'zbekiston tarixi qo'shni xalqlar tarixi bilan birga o'rganiladi.",
            "События взаимосвязаны и постоянно меняются: историю Узбекистана изучают вместе с историей соседей.",
            "Events are linked and always changing: Uzbekistan's history is studied together with its neighbours'."), on=['core', 'dia']),
       ST(L("Xolislik", "Объективность", "Objectivity"),
          L("Barcha faktlar birga tekshiriladi, \"qulay\"larinigina tanlash mumkin emas.",
            "Проверяются все факты, а не только «удобные».", "All the facts are examined, not only the convenient ones."), on=['core', 'obj']),
       ST(L("Tarixiylik", "Историзм", "Historicism"),
          L("Voqea o'z davri sharoitida baholanadi: qachon, qanday paydo bo'ldi, qanday bosqichlardan o'tdi.",
            "Событие оценивается в условиях своего времени: когда и как возникло, через какие этапы прошло.",
            "An event is judged in the conditions of its own time: when and how it arose, which stages it passed."), on=['core', 'hist']),
       ST(L("Ijtimoiy yondashuv", "Социальный подход", "Social approach"),
          L("Jamiyatning barcha tabaqalari manfaati hisobga olinadi.", "Учитываются интересы всех слоёв общества.",
            "The interests of every layer of society are taken into account."), on=['core', 'soc']),
       ST(L("Vorisiylik", "Преемственность", "Continuity"),
          L("Milliy qadriyatlar, an'analar va e'tiqodlar tarixiy xotira sifatida asraladi.",
            "Национальные ценности, традиции и верования хранятся как историческая память.",
            "National values, traditions and beliefs are kept as historical memory."), on=['core', 'cont']),
       ST(L("Milliy istiqlol g'oyasi", "Идея национальной независимости", "The idea of national independence"),
          L("Tarixga Vatan manfaati nuqtai nazaridan qaraladi.", "История рассматривается с точки зрения интересов Родины.",
            "History is seen from the point of view of the Motherland's interests."), on=['core', 'nat']),
       ST(L("Hammasi birga", "Всё вместе", "All together"),
          L("Olti tamoyil birga ishlaganda tarix haqqoniy yoziladi.", "Когда шесть принципов работают вместе, история пишется правдиво.",
            "When the six principles work together, history is written truthfully."), on=['core', 'dia', 'obj', 'hist', 'soc', 'cont', 'nat']),
    ]),
  quiz=[
    Q(L("\"Tarix\" so'zi qaysi tildan olingan?", "Из какого языка слово «тарих»?", "Which language does the word \"tarix\" come from?"),
      [L("Arab", "Арабского", "Arabic"), L("Fors", "Персидского", "Persian"), L("Yunon", "Греческого", "Greek"), L("Turkiy", "Тюркского", "Turkic")], 0,
      L("Tarix - arabcha so'z: \"o'tmish\", \"o'tgan voqealar haqida aniq hikoya\".", "«Тарих» — арабское слово: «прошлое», «точный рассказ о былом».",
        "\"Tarix\" is Arabic: \"the past\", \"an exact account of past events\".")),
    Q(L("O'zbekiston tarixi bo'yicha eng qadimgi yozma manba qaysi?", "Древнейший письменный источник по истории Узбекистана?",
        "The oldest written source on the history of Uzbekistan?"),
      [L("\"Temur tuzuklari\"", "«Уложение Темура»", "The Code of Temur"), L("\"Avesto\"", "«Авеста»", "The Avesta"),
       L("\"Boburnoma\"", "«Бабур-наме»", "The Baburnama"), L("Narshaxiy \"Buxoro tarixi\"", "Наршахи, «История Бухары»", "Narshakhi, History of Bukhara")], 1,
      L("Zardushtiylarning muqaddas kitobi \"Avesto\" - eng qadimgi manba.", "Священная книга зороастрийцев «Авеста» — древнейший источник.",
        "The holy book of the Zoroastrians, the Avesta, is the oldest source.")),
    Q(L("Voqeani o'z davri sharoitida o'rganishni talab qiladigan tamoyil?", "Какой принцип требует изучать событие в условиях его времени?",
        "Which principle asks us to study an event in the conditions of its own time?"),
      [L("Tarixiylik", "Историзм", "Historicism"), L("Vorisiylik", "Преемственность", "Continuity"), L("Ijtimoiy yondashuv", "Социальный подход", "Social approach"),
       L("Dialektika", "Диалектика", "Dialectics")], 0,
      L("Tarixiylik: qachon, qanday sharoitda paydo bo'ldi, qanday bosqichlardan o'tdi.", "Историзм: когда, в каких условиях возникло, какие этапы прошло.",
        "Historicism: when and in which conditions it arose, which stages it passed.")),
    Q(L("O'zbekiston hududida yozuv paydo bo'lganini qaysi topilmalar ko'rsatadi?", "Какие находки показывают появление письменности на земле Узбекистана?", "Which finds show that writing appeared on the land of Uzbekistan?"),
      [L("Xorazm sopol idishlaridagi yozuvlar", "Надписи на хорезмийской керамике", "Inscriptions on Khorezm pottery"),
       L("Tosh davri qurollari", "Орудия каменного века", "Stone-age tools"),
       L("Zarautsoy qoyatosh suratlari", "Наскальные рисунки Зараутсая", "The Zarautsay rock pictures"),
       L("Temur tuzuklari", "Уложение Темура", "The Code of Temur")], 0,
      L("Ma'ruza: yozuv Xorazm sopolidagi bitiklar bilan paydo bo'lgan, keyin so'g'd yozuvi.", "Лекция: надписи на хорезмийской керамике, затем согдийское письмо.", "The lecture: inscriptions on Khorezm pottery, then Sogdian script.")),
  ])

# ------------------------------------------------------------------------------------------------ 2
T(id='yot2', ic='🏛️',
  t=L("O'zbekistonda davlatchilikning tarixiy asoslari", "Исторические основы государственности Узбекистана", "The historical roots of statehood in Uzbekistan"),
  why=L("O'zbekiston hududida ilk davlatlar miloddan avvalgi VII-VI asrlarda tashkil topgan: o'zbeklar bundan 2700-3000 yil avval o'z "
        "davlatchiligini barpo qilgan xalqlardan biri. Bu mavzu Katta Xorazm va Baqtriyadan Temuriylar va xonliklargacha bo'lgan "
        "davlatlar zanjirini, milliy g'oyaning tarixiy ildizlarini va tarixiy xotiraning ahamiyatini ko'rsatadi.",
        "Первые государства на территории Узбекистана возникли в VII–VI вв. до н. э.: узбеки — один из народов, создавших "
        "государственность 2700–3000 лет назад. Тема показывает цепь государств от Большого Хорезма и Бактрии до Темуридов и ханств, "
        "исторические корни национальной идеи и значение исторической памяти.",
        "The first states on the land of Uzbekistan arose in the 7th-6th centuries BC: the Uzbeks are among the peoples who built "
        "statehood 2700-3000 years ago. This topic shows the chain of states from Great Khorezm and Bactria to the Timurids and the "
        "khanates, the historical roots of the national idea and why historical memory matters."),
  th=[
    (L("Milliy g'oya", "Национальная идея", "The national idea"),
     L("Mustaqillikdan so'ng boy tarixiy-ma'naviy meros asosida milliy g'oya ishlab chiqila boshlandi. Milliy g'oya - xalqning tub "
       "manfaatlarini ifoda etadigan, uni maqsad sari birlashtiradigan g'oya. Jamiyatda avval g'oya paydo bo'ladi, g'oya asosida mafkura, "
       "mafkura asosida tizim, tizim asosida esa siyosat.",
       "После независимости на основе богатого историко-духовного наследия стала вырабатываться национальная идея — идея, выражающая "
       "коренные интересы народа и объединяющая его ради цели. В обществе сначала появляется идея, на её основе — идеология, на основе "
       "идеологии — система, на основе системы — политика.",
       "After independence a national idea began to be worked out from the rich historical and spiritual heritage: an idea that "
       "expresses the people's deepest interests and unites them towards a goal. In society the idea comes first, then an ideology built "
       "on it, then a system built on the ideology, then policy built on the system.")),
    (L("Eng qadimgi ildizlar", "Древнейшие корни", "The oldest roots"),
     L("Farg'ona vodiysi So'x tumanidagi Selung'ur g'oridan \"Farg'ona odami\" (Fergantrop) topilgan. Ilk paleolit makonlari: Selung'ur, "
       "Ko'lbuloq; keyingilari: Obirahmat, Xo'jakent, Omonqo'ton, Zirabuloq, Uchtut va boshqalar. Zarautsoy, Ilonsoy, Sarmishsoy, "
       "Soymalitoshdagi qoyatosh rasmlarida hayvonlar va ov lavhalari tasvirlangan.",
       "В пещере Сельунгур (Сохский район, Ферганская долина) найден «ферганский человек» (фергантроп). Стоянки раннего палеолита: "
       "Сельунгур, Кульбулак; более поздние: Обирахмат, Ходжакент, Аман-Кутан, Зирабулак, Учтут и др. Наскальные рисунки Зараутсая, "
       "Илансая, Сармышсая, Саймалыташа изображают животных и сцены охоты.",
       "In the Selungur cave (Sokh district, Fergana valley) the \"Fergana man\" (Ferganthropus) was found. Early Palaeolithic sites: "
       "Selungur, Kulbulak; later ones: Obirakhmat, Khojakent, Amankutan, Zirabulak, Uchtut and others. Rock pictures at Zarautsay, "
       "Ilansay, Sarmishsay and Saimalitash show animals and hunting scenes.")),
    (L("Ilk davlatlar: Katta Xorazm va Baqtriya", "Первые государства: Большой Хорезм и Бактрия", "The first states: Great Khorezm and Bactria"),
     L("Markaziy Osiyodagi eng qadimgi davlatlar - Katta Xorazm va Baqtriya podsholigi; ularda sun'iy sug'orishga asoslangan dehqonchilik "
       "rivojlangan. Miloddan avvalgi VII asrdan zardushtiylik jamiyatning yetakchi g'oyasi bo'ldi. Mintaqa Mesopotamiya, Hindiston va "
       "Xitoy sivilizatsiyalari bilan chegaradosh, Yunoniston va Rim bilan aloqada rivojlangan.",
       "Древнейшие государства Центральной Азии — Большой Хорезм и Бактрийское царство; в них развивалось земледелие на искусственном "
       "орошении. С VII в. до н. э. ведущей идеей общества стал зороастризм. Регион граничил с цивилизациями Месопотамии, Индии и Китая "
       "и развивался в связях с Грецией и Римом.",
       "The oldest states of Central Asia were Great Khorezm and the Bactrian kingdom, with farming based on irrigation. From the "
       "7th century BC Zoroastrianism was society's leading idea. The region bordered the civilisations of Mesopotamia, India and China "
       "and grew in contact with Greece and Rome.")),
    (L("Ahamoniylardan Kushonlargacha", "От Ахеменидов до Кушан", "From the Achaemenids to the Kushans"),
     L("Mil. avv. VI-IV asrlarda hudud Ahamoniylar, IV-II asrlarda Aleksandr Makedonskiy saltanati, Salavkiylar va Yunon-Baqtriya "
       "davlatlari tarkibida bo'ldi. Mil. avv. II asrdan Kushon va Qang' davlatlari tashkil topdi; Kushon davlati jahondagi eng yirik "
       "saltanatlardan biriga aylandi, Kanishka buddaviylikni davlat dini qildi.",
       "В VI–IV вв. до н. э. регион входил в державу Ахеменидов, в IV–II вв. — в державу Александра Македонского, государство "
       "Селевкидов и Греко-Бактрию. Со II в. до н. э. возникли Кушанское государство и Кангюй; Кушанская держава стала одной из "
       "крупнейших в мире, Канишка сделал буддизм государственной религией.",
       "In the 6th-4th centuries BC the region was part of the Achaemenid empire, in the 4th-2nd of the empire of Alexander the Great, "
       "the Seleucids and Graeco-Bactria. From the 2nd century BC the Kushan state and Kangju arose; the Kushan empire became one of the "
       "largest in the world, and Kanishka made Buddhism the state religion.")),
    (L("Turkiy davlatlar va Arab xalifaligi", "Тюркские государства и Арабский халифат", "Turkic states and the Arab Caliphate"),
     L("IV-V asrlardan hudud Xioniylar, Kidariylar, Eftaliylar, so'ng Turk hoqonligi tarkibida bo'ldi. VII asrdan Movarounnahr nomi "
       "bilan Arab xalifaligiga (Umaviylar, keyin Abbosiylar) kirdi va islom tarqaldi. Qam dini, shomonlik, zardushtiylik, buddaviylik, "
       "moniylik, mazdakiylik, nasroniylik, islom - dinlararo bag'rikenglik o'zbek davlatchiligining barcha bosqichlarida amal qilgan.",
       "С IV–V вв. регион входил в состав государств хионитов, кидаритов, эфталитов, затем Тюркского каганата. С VII в. под именем "
       "Мавераннахр он вошёл в Арабский халифат (Омейяды, затем Аббасиды), распространился ислам. Кам, шаманизм, зороастризм, буддизм, "
       "манихейство, маздакизм, христианство, ислам — веротерпимость действовала на всех этапах узбекской государственности.",
       "From the 4th-5th centuries the region belonged to the Chionites, Kidarites, Hephthalites, then the Turkic Khaganate. From the "
       "7th century, as Movarounnahr (Transoxiana), it joined the Arab Caliphate (Umayyads, then Abbasids) and Islam spread. Qam, "
       "shamanism, Zoroastrianism, Buddhism, Manichaeism, Mazdakism, Christianity, Islam: religious tolerance held at every stage of "
       "Uzbek statehood.")),
    (L("Mustaqil davlatlardan xonliklargacha", "От независимых государств до ханств", "From independent states to the khanates"),
     L("IX-X asrlardan mustaqil davlatlar: Somoniylar, Qoraxoniylar, G'aznaviylar, Saljuqiylar, Xorazmshohlar - Anushteginiylar. So'ng "
       "Amir Temur va Temuriylar davlati, Shayboniylar, Ashtarxoniylar va xonliklar davri. Ilmi Hikmat Sharq Uyg'onish davri an'analarida "
       "rivojlandi. Ma'rifatparvarlik va jadidchilik o'z davrining milliy g'oyasini ilgari surdi.",
       "С IX–X вв. — независимые государства: Саманиды, Караханиды, Газневиды, Сельджуки, Хорезмшахи-Ануштегиниды. Затем держава "
       "Амира Темура и Темуридов, Шейбаниды, Аштарханиды и период ханств. «Илм-и хикмат» развивалась в традициях Восточного "
       "Ренессанса. Просветительство и джадидизм выдвинули национальную идею своего времени.",
       "From the 9th-10th centuries came independent states: the Samanids, Karakhanids, Ghaznavids, Seljuks, the Khorezmshahs "
       "(Anushteginids). Then the state of Amir Temur and the Timurids, the Shaybanids, Ashtarkhanids and the khanates. Rational science "
       "(ilm-i hikmat) grew in the traditions of the Eastern Renaissance. Enlightenment and the Jadid movement put forward the national "
       "idea of their time.")),
    (L("Davlatchilik an'analari", "Традиции государственности", "Traditions of statehood"),
     L("Yirik davlatlar yagona boshqaruv, qonunchilik va pul tizimini, til, yozuv, soliq va madaniyatdagi umumiylikni olib keldi. "
       "O'zbek davlatchiligining o'ziga xos an'analari: qat'iy qonun va tartib, adolatning bosh mezon bo'lishi, milliy va diniy "
       "bag'rikenglik, axloq, ma'naviyat va komillikning e'tirof etilishi.",
       "Крупные государства принесли единое управление, законодательство и денежную систему, общность языка, письма, налогов и "
       "культуры. Особые традиции узбекской государственности: строгий закон и порядок, справедливость как главный критерий, "
       "национальная и религиозная терпимость, признание нравственности, духовности и совершенства.",
       "Large states brought one administration, law and money, and common language, script, taxes and culture. The particular "
       "traditions of Uzbek statehood: strict law and order, justice as the main measure, national and religious tolerance, and respect "
       "for morality, spirituality and perfection.")),
    (L("Tarixiy xotira", "Историческая память", "Historical memory"),
     L("Tarixiy xotira - milliy g'urur va iftixor zamini. Millatning tarixiy xotirasi qanchalik boy bo'lsa, u shunchalik uyushgan va "
       "hamjihat bo'ladi. Xorazmiylar, baqtriyaliklar, so'g'diyonaliklar, davanliklar, qang'lilar, kushonlar o'z yozuvlariga ega bo'lgan. "
       "Folklor - xalq og'zaki ijodi - ham muhim manba.",
       "Историческая память — основа национальной гордости. Чем богаче историческая память нации, тем она сплочённее. Хорезмийцы, "
       "бактрийцы, согдийцы, даваньцы, кангюйцы, кушаны имели свою письменность. Важный источник — и фольклор, устное народное "
       "творчество.",
       "Historical memory is the ground of national pride: the richer a nation's memory, the more united it is. Khorezmians, "
       "Bactrians, Sogdians, the people of Davan, Kangju and the Kushans had their own scripts. Folklore, the people's oral art, is an "
       "important source too.")),
  ],
  sc=TL(cam='road', ev=[
      EV("mil. avv. VII-VI asr", L("Katta Xorazm va Baqtriya", "Большой Хорезм и Бактрия", "Great Khorezm and Bactria"),
         L("Amudaryo havzasida ilk davlat uyushmalari - Katta Xorazm va Qadimgi Baqtriya paydo bo'ldi. Ularning asosi kanallar orqali "
           "sug'oriladigan dehqonchilik edi. Zardushtiylik dini va uning muqaddas kitobi \"Avesto\" shu o'lkalar bilan bog'liq.",
           "В бассейне Амударьи возникли первые государственные объединения — Большой Хорезм и Древняя Бактрия. Их основой было "
           "земледелие, орошаемое каналами. С этими землями связаны зороастризм и его священная книга «Авеста».",
           "In the Amu Darya basin the first state unions arose: Great Khorezm and ancient Bactria. They rested on farming watered by "
           "canals. Zoroastrianism and its holy book, the Avesta, are linked with these lands."), ic='🏺', col='#c9a227'),
      EV("mil. avv. VI-IV asr", L("Ahamoniylar", "Ахемениды", "The Achaemenids"), L("Mil. avv. VI asr o'rtalarida Kir II boshchiligidagi Ahamoniylar Baqtriya va So'g'dni bosib oldi; o'lka satrapliklarga "
         "bo'linib, soliq to'ladi. Gerodot yozishicha, mil. avv. 530 yilda massagetlar malikasi To'maris Kir II qo'shinini tor-mor etgan.",
         "В середине VI в. до н. э. Ахемениды во главе с Киром II завоевали Бактрию и Согд; край разделили на сатрапии и обложили "
         "данью. По Геродоту, в 530 г. до н. э. царица массагетов Томирис разгромила войско Кира II.",
         "In the mid-6th century BC the Achaemenids under Cyrus II conquered Bactria and Sogdiana; the land was divided into satrapies "
         "and paid tribute. According to Herodotus, in 530 BC Tomyris, queen of the Massagetae, destroyed the army of Cyrus II."), ic='👑', col='#8d6e63'),
      EV("mil. avv. IV-II asr", L("Aleksandr, Salavkiylar, Yunon-Baqtriya", "Александр, Селевкиды, Греко-Бактрия", "Alexander, the Seleucids, Graeco-Bactria"),
         L("Mil. avv. 329-327 yillarda Aleksandr Makedonskiy qo'shini So'g'd va Baqtriyani egalladi; Spitamen boshchiligidagi qo'zg'olon "
         "uch yil davom etdi. Keyin o'lka Salavkiylar, so'ng Yunon-Baqtriya podsholigi tarkibida bo'ldi. Yunon madaniyati shaharsozlik, "
         "tanga zarb etish va san'atga ta'sir qildi.",
         "В 329–327 гг. до н. э. войско Александра Македонского заняло Согд и Бактрию; восстание во главе со Спитаменом длилось три года. "
         "Затем край входил в державу Селевкидов, потом в Греко-Бактрийское царство. Греческая культура повлияла на градостроительство, "
         "чеканку монет и искусство.",
         "In 329-327 BC the army of Alexander the Great took Sogdiana and Bactria; the revolt led by Spitamenes lasted three years. The "
         "land then belonged to the Seleucids, later to the Graeco-Bactrian kingdom. Greek culture shaped town building, coinage and art."), ic='🏛️', col='#5c7cfa'),
      EV("mil. avv. II asr - mil. IV asr", L("Kushon va Qang'", "Кушаны и Кангюй", "The Kushans and Kangju"),
         L("Kushon podsholigi o'z davrining eng yirik davlatlaridan biri edi. Kanishka buddaviylikni davlat dini qildi; Termiz yonida "
           "Qoratepa va Fayoztepa buddaviy ibodatxonalari qurildi. Shimolda, Sirdaryo o'rta oqimida, Qang' davlati bor edi.",
           "Кушанское царство было одним из крупнейших государств своего времени. Канишка сделал буддизм государственной религией; у "
           "Термеза построены буддийские храмы Каратепа и Фаязтепа. На севере, в среднем течении Сырдарьи, было государство Кангюй.",
           "The Kushan kingdom was one of the largest states of its time. Kanishka made Buddhism the state religion; the Buddhist "
           "temples of Karatepa and Fayaztepa were built near Termez. To the north, on the middle Syr Darya, lay the state of Kangju."), ic='☸️', col='#e76f51'),
      EV("IV-VII asr", L("Eftaliylar va Turk hoqonligi", "Эфталиты и Тюркский каганат", "Hephthalites and the Turkic Khaganate"),
         L("IV-V asrlarda o'lkada xioniylar va kidariylar, so'ng Eftaliylar hukmronlik qildi. 552 yilda Oltoyda Turk hoqonligi tuzildi va "
         "VI asr o'rtalarida Eftaliylarni yengib, Movarounnahrni egalladi. 603 yilda hoqonlik G'arbiy va Sharqiy qismlarga bo'lindi.",
         "В IV–V вв. краем правили хиониты и кидариты, затем эфталиты. В 552 г. на Алтае возник Тюркский каганат; в середине VI в. он "
         "разбил эфталитов и занял Мавераннахр. В 603 г. каганат разделился на Западный и Восточный.",
         "In the 4th-5th centuries the Chionites and Kidarites ruled the land, then the Hephthalites. In 552 the Turkic Khaganate arose "
         "in the Altai; in the mid-6th century it defeated the Hephthalites and took Movarounnahr. In 603 it split into a western and an "
         "eastern khaganate."), ic='🐺', col='#2a9d8f'),
      EV("VII-IX asr", L("Arab xalifaligi: Movarounnahr", "Арабский халифат: Мавераннахр", "The Arab Caliphate: Movarounnahr"),
         L("VIII asr boshida Qutayba ibn Muslim boshchiligidagi arab qo'shinlari Movarounnahrni egalladi. Avval Umaviylar, 750 yildan "
         "Abbosiylar hukmronlik qildi; islom va arab yozuvi tarqaldi. Muqanna qo'zg'oloni xalifalikka qarshi eng yirik chiqishlardan biri bo'ldi.",
         "В начале VIII в. арабские войска во главе с Кутейбой ибн Муслимом завоевали Мавераннахр. Сначала правили Омейяды, с 750 г. — "
         "Аббасиды; распространились ислам и арабское письмо. Восстание Муканны стало одним из крупнейших выступлений против халифата.",
         "Early in the 8th century Arab armies under Qutayba ibn Muslim conquered Movarounnahr. The Umayyads ruled first, the Abbasids from "
         "750; Islam and the Arabic script spread. The revolt of Muqanna was one of the largest risings against the Caliphate."), ic='🕌', col='#3a7d44'),
      EV("IX-XIII asr", L("Somoniylardan Xorazmshohlarga", "От Саманидов до Хорезмшахов", "From the Samanids to the Khorezmshahs"),
         L("IX-X asrlarda Somoniylar davlati poytaxti Buxoro bo'lib, ilm-fan va adabiyot gulladi. So'ng Qoraxoniylar, G'aznaviylar va "
         "Saljuqiylar hukmronligi keldi; XII asr oxiri - XIII asr boshida Xorazmshohlar yirik davlat qurdi. 1219-1221 yillarda "
         "Chingizxon bosqini bu davlatni yiqitdi.",
         "В IX–X вв. столицей государства Саманидов была Бухара; расцвели наука и литература. Затем правили Караханиды, Газневиды и "
         "Сельджуки; в конце XII — начале XIII в. Хорезмшахи создали большое государство. Нашествие Чингисхана в 1219–1221 гг. "
         "сокрушило его.",
         "In the 9th-10th centuries Bukhara was the capital of the Samanid state, and science and letters flourished. The Karakhanids, "
         "Ghaznavids and Seljuks followed; in the late 12th and early 13th centuries the Khorezmshahs built a large state. Genghis "
         "Khan's invasion of 1219-1221 destroyed it."), ic='📚', col='#1d6fa5'),
      EV("XIV-XV asr", L("Amir Temur va Temuriylar", "Амир Темур и Темуриды", "Amir Temur and the Timurids"),
         L("Amir Temur 1370 yilda hokimiyatni qo'lga oldi va Samarqandni poytaxt qildi. Temuriylar davrida Samarqandda Ulug'bek "
         "rasadxonasi qurildi, Hirotda Alisher Navoiy ijod qildi. Samarqand va Hirot Yevroosiyoning ilm va san'at markazlariga aylandi.",
         "Амир Темур пришёл к власти в 1370 г. и сделал столицей Самарканд. При Темуридах в Самарканде построена обсерватория Улугбека, "
         "в Герате творил Алишер Навои. Самарканд и Герат стали центрами науки и искусства Евразии.",
         "Amir Temur took power in 1370 and made Samarkand his capital. Under the Timurids Ulugh Beg's observatory was built in Samarkand "
         "and Alisher Navoi wrote in Herat. Samarkand and Herat became centres of science and art in Eurasia."), ic='⚔️', col='#b5179e'),
      EV("XVI-XIX asr", L("Shayboniylar, Ashtarxoniylar, xonliklar", "Шейбаниды, Аштарханиды, ханства", "Shaybanids, Ashtarkhanids, the khanates"),
         L("XVI asr boshida Muhammad Shayboniyxon Movarounnahrni egalladi; XVII asrdan Buxoroda Ashtarxoniylar hukmronlik qildi. XVIII "
         "asrda uchta davlat - Buxoro amirligi, Xiva va Qo'qon xonliklari shakllandi. XIX asrning ikkinchi yarmida ular Rossiya "
         "imperiyasi tomonidan bosib olindi.",
         "В начале XVI в. Мухаммад Шейбани-хан завоевал Мавераннахр; с XVII в. в Бухаре правили Аштарханиды. В XVIII в. сложились три "
         "государства — Бухарский эмират, Хивинское и Кокандское ханства. Во второй половине XIX в. их завоевала Российская империя.",
         "Early in the 16th century Muhammad Shaybani Khan took Movarounnahr; from the 17th century the Ashtarkhanids ruled in Bukhara. "
         "In the 18th century three states took shape: the Emirate of Bukhara and the Khanates of Khiva and Kokand. In the second half "
         "of the 19th century the Russian Empire conquered them."), ic='🏰', col='#6d597a'),
      EV("1991", L("Mustaqil O'zbekiston", "Независимый Узбекистан", "Independent Uzbekistan"),
         L("1991 yil 31 avgustda O'zbekistonning davlat mustaqilligi e'lon qilindi; 1 sentabr - Mustaqillik kuni. 1992 yil 8 dekabrda "
         "Konstitutsiya qabul qilindi. Shu tariqa 3000 yillik davlatchilik an'analari yangi bosqichga ko'tarildi.",
         "31 августа 1991 г. провозглашена государственная независимость Узбекистана; 1 сентября — День независимости. 8 декабря 1992 г. "
         "принята Конституция. Так трёхтысячелетние традиции государственности вышли на новый этап.",
         "On 31 August 1991 Uzbekistan's state independence was proclaimed; 1 September is Independence Day. The Constitution was adopted "
         "on 8 December 1992. So 3000 years of statehood entered a new stage."), ic='🇺🇿', col='#0099b5'),
    ]),
  quiz=[
    Q(L("Markaziy Osiyodagi eng qadimgi davlatlar qaysilar?", "Древнейшие государства Центральной Азии?", "The oldest states of Central Asia?"),
      [L("Katta Xorazm va Baqtriya", "Большой Хорезм и Бактрия", "Great Khorezm and Bactria"), L("Somoniylar va Qoraxoniylar", "Саманиды и Караханиды", "Samanids and Karakhanids"),
       L("Kushon va Qang'", "Кушаны и Кангюй", "Kushans and Kangju"), L("Buxoro va Xiva xonliklari", "Бухарское и Хивинское ханства", "The Bukhara and Khiva khanates")], 0,
      L("Ilk davlatlar - mil. avv. VII-VI asrlardagi Katta Xorazm va Baqtriya.", "Первые государства — Большой Хорезм и Бактрия (VII–VI вв. до н. э.).",
        "The first states: Great Khorezm and Bactria (7th-6th centuries BC).")),
    Q(L("Buddaviylikni davlat dini qilgan Kushon hukmdori?", "Кушанский правитель, сделавший буддизм государственной религией?", "The Kushan ruler who made Buddhism the state religion?"),
      [L("Kanishka", "Канишка", "Kanishka"), L("Spitamen", "Спитамен", "Spitamenes"), L("Ismoil Somoniy", "Исмаил Самани", "Ismail Samani"), L("Muqanna", "Муканна", "Muqanna")], 0,
      L("Kanishka buddaviylikni davlat dini sifatida qabul qilgan.", "Канишка принял буддизм как государственную религию.", "Kanishka adopted Buddhism as the state religion.")),
    Q(L("\"Farg'ona odami\" qayerdan topilgan?", "Где найден «ферганский человек»?", "Where was the \"Fergana man\" found?"),
      [L("Selung'ur g'ori", "Пещера Сельунгур", "The Selungur cave"), L("Teshiktosh g'ori", "Пещера Тешик-Таш", "The Teshik-Tash cave"),
       L("Zarautsoy", "Зараутсай", "Zarautsay"), L("Afrosiyob", "Афрасиаб", "Afrasiab")], 0,
      L("So'x tumanidagi Selung'ur g'oridan (Fergantrop).", "В пещере Сельунгур, Сохский район (фергантроп).", "The Selungur cave in the Sokh district (Ferganthropus).")),
    Q(L("Jamiyatda nima birinchi paydo bo'ladi (ma'ruza bo'yicha)?", "Что в обществе появляется первым (по лекции)?", "What appears first in society (per the lecture)?"),
      [L("G'oya", "Идея", "The idea"), L("Siyosat", "Политика", "Policy"), L("Tizim", "Система", "The system"), L("Mafkura", "Идеология", "The ideology")], 0,
      L("G'oya -> mafkura -> tizim -> siyosat.", "Идея → идеология → система → политика.", "Idea → ideology → system → policy.")),
  ])

# ------------------------------------------------------------------------------------------------ 3
T(id='yot3', ic='⏳',
  t=L("XX asrning ziddiyatli jarayonlari va mustaqillik arafasi", "Противоречивые процессы XX века и канун независимости", "The 20th century's troubled years and the eve of independence"),
  why=L("XX asrning 50-80-yillarida ma'muriy-buyruqbozlik tizimi qaror topgan edi; 80-yillarda SSSR iqtisodiy va siyosiy inqirozga "
        "uchradi. \"Paxta ishi\" \"o'zbek ishi\"ga aylantirildi. Shu og'ir sharoitda O'zbekiston "
        "qadam-baqadam iqtisodiy va siyosiy suverenitet sari bordi: davlat tili, prezidentlik, Mustaqillik deklaratsiyasi va nihoyat "
        "1991 yil 31 avgust.",
        "В 1950–1980-е годы утвердилась административно-командная система; в 80-е СССР охватил экономический и политический кризис. "
        "«Хлопковое дело» превратили в «узбекское дело». В этих тяжёлых условиях Узбекистан "
        "шаг за шагом шёл к экономическому и политическому суверенитету: государственный язык, президентство, Декларация независимости "
        "и, наконец, 31 августа 1991 года.",
        "In the 1950s-80s the command-administrative system took hold; in the 1980s the USSR fell into an economic and political crisis. "
        "The \"cotton affair\" was turned into the \"Uzbek affair\". In these hard conditions "
        "Uzbekistan moved step by step towards economic and political sovereignty: the state language, the presidency, the Declaration "
        "of Independence and finally 31 August 1991."),
  th=[
    (L("Islom Karimov qanday Prezident bo'ldi", "Как Ислам Каримов стал Президентом", "How Islam Karimov became President"),
     L("Islom Karimov 1941 yil 30 yanvarda Samarqandda tug'ilgan, O'rta Osiyo politexnika institutini va Toshkent xalq xo'jaligi "
       "institutini tamomlagan. 1983 yildan respublika moliya vaziri, 1986 yildan Qashqadaryo viloyat partiya qo'mitasining birinchi "
       "kotibi bo'ldi. 1989 yil 23 iyunda O'zbekiston Kompartiyasi Markaziy Qo'mitasining birinchi kotibi etib saylandi va barqarorlik, "
       "millatlararo totuvlikni birinchi vazifa qildi. 1990 yil 24 martda O'zbekiston SSR Oliy Kengashi uni respublika Prezidenti etib "
       "sayladi - SSSRda birinchi bo'lib. 1991 yil 29 dekabrda esa xalq umumiy saylovda uni Prezident etib sayladi.",
       "Ислам Каримов родился 30 января 1941 года в Самарканде, окончил Среднеазиатский политехнический институт и Ташкентский "
       "институт народного хозяйства. С 1983 года он министр финансов республики, с 1986 года первый секретарь Кашкадарьинского обкома "
       "партии. 23 июня 1989 года избран первым секретарём ЦК Компартии Узбекистана и поставил первой задачей стабильность и "
       "межнациональное согласие. 24 марта 1990 года Верховный Совет Узбекской ССР избрал его Президентом республики — первым в СССР. "
       "29 декабря 1991 года народ избрал его Президентом на всеобщих выборах.",
       "Islam Karimov was born on 30 January 1941 in Samarkand and graduated from the Central Asian Polytechnic Institute and the "
       "Tashkent Institute of National Economy. From 1983 he was the republic's Minister of Finance, from 1986 First Secretary of the "
       "Kashkadarya regional party committee. On 23 June 1989 he was elected First Secretary of the Central Committee of the Communist "
       "Party of Uzbekistan and made stability and ethnic peace his first task. On 24 March 1990 the Supreme Soviet of the Uzbek SSR "
       "elected him President of the republic, the first such post in the USSR. On 29 December 1991 the people elected him President "
       "in a general election.")),
    (L("80-yillar inqirozi", "Кризис 80-х годов", "The crisis of the 1980s"),
     L("50-80-yillarda ma'muriy-buyruqbozlik tizimi hukmron edi. 80-yillarda SSSR iqtisodiy, ijtimoiy-siyosiy inqirozga yuz tutdi, "
       "hokimiyat uchun kurash avj oldi, Ittifoq hududlaridagi nizolar kuchaydi. O'zbekistondagi muhit boshqa respublikalarga nisbatan "
       "ancha jiddiy va ziddiyatli edi.",
       "В 50–80-е годы господствовала административно-командная система. В 80-е СССР охватил экономический и общественно-политический "
       "кризис, обострилась борьба за власть, усилились конфликты в союзных регионах. Обстановка в Узбекистане была намного тяжелее и "
       "противоречивее, чем в других республиках.",
       "In the 1950s-80s the command-administrative system ruled. In the 1980s the USSR entered an economic and social-political crisis, "
       "the struggle for power grew and conflicts spread across the Union. The situation in Uzbekistan was much harder and more "
       "troubled than in the other republics.")),
    (L("\"Paxta ishi\" - \"o'zbek ishi\"", "«Хлопковое дело» — «узбекское дело»", "The \"cotton affair\" and the \"Uzbek affair\""),
     L("Markaz \"Paxta ishi\"ni ataylab \"o'zbek ishi\"ga aylantirib, butun xalqni poraxo'r qilib ko'rsatdi; yuzlab tajribali rahbarlar "
       "nohaq jazolandi. Ma'ruza ta'kidlaydi: bunday salbiy holatlar Moskvada va boshqa respublikalarda ham bundan og'irroq shaklda bor "
       "edi. Natijada respublikada umidsizlik va ishonchsizlik kayfiyati chuqurlashdi.",
       "Центр намеренно превратил «хлопковое дело» в «узбекское дело», выставив весь народ взяточниками; сотни опытных руководителей "
       "пострадали безвинно. Лекция подчёркивает: подобные явления в Москве и других республиках были ещё тяжелее. В результате в "
       "республике углубились настроения безнадёжности и недоверия.",
       "The centre deliberately turned the \"cotton affair\" into the \"Uzbek affair\", painting the whole people as bribe-takers; "
       "hundreds of experienced leaders were punished unjustly. The lecture stresses that such things existed in Moscow and other "
       "republics in even worse forms. Hopelessness and distrust deepened in the republic.")),
    (L("Iqtisodiy qadamlar", "Экономические шаги", "Economic steps"),
     L("1989 yil 17 avgustdagi qaror bilan qishloqdagi har bir oilaga tomorqa berildi (o'rtacha 25 sotixdan): 1989-1990 yillarda bir "
       "yarim milliondan ko'proq oilaga qo'shimcha yer, 700 ming oilaga yangi tomorqa berildi. Aholini ijtimoiy himoyalashga 16 "
       "milliard so'mdan ko'proq ajratildi. 1990 yil 17 oktabrda bozor iqtisodiyotiga o'tishning asosiy prinsiplari umumxalq "
       "muhokamasiga e'lon qilindi.",
       "Постановлением от 17 августа 1989 года каждой сельской семье выделялся приусадебный участок (в среднем по 25 соток): в "
       "1989–1990 годах более полутора миллионов семей получили дополнительную землю, 700 тысяч — новые участки. На социальную защиту "
       "населения выделили более 16 миллиардов. 17 октября 1990 года основные принципы перехода к рынку вынесли на всенародное "
       "обсуждение.",
       "A decision of 17 August 1989 gave every rural family a household plot (25 sotkas, a quarter hectare, on average): in 1989-1990 "
       "more than one and a half million families got extra land and 700,000 got new plots. More than 16 billion was set aside to "
       "protect the population. On 17 October 1990 the main principles of the move to a market economy were published for "
       "nationwide discussion.")),
    (L("Davlat tili va Prezident", "Государственный язык и президент", "The state language and the President"),
     L("1989 yil 21 oktabrda \"O'zbekiston SSRning Davlat tili haqida\"gi Qonun qabul qilindi: o'zbek tili davlat tili deb e'lon "
       "qilindi. 1990 yil 24 martda Oliy Kengash Prezident lavozimini ta'sis etdi va I.A. Karimovni O'zSSRning birinchi Prezidenti "
       "etib sayladi. SSSR respublikalari ichida birinchi bo'lib O'zbekistonda prezidentlik boshqaruvi joriy etildi.",
       "21 октября 1989 года принят Закон «О государственном языке Узбекской ССР»: узбекский язык объявлен государственным. "
       "24 марта 1990 года Верховный Совет учредил пост Президента и избрал И. А. Каримова первым Президентом УзССР. Узбекистан первым "
       "из республик СССР ввёл президентское правление.",
       "On 21 October 1989 the Law \"On the state language of the Uzbek SSR\" made Uzbek the state language. On 24 March 1990 the "
       "Supreme Council created the post of President and elected I.A. Karimov the first President of the Uzbek SSR. Uzbekistan was the "
       "first republic of the USSR to introduce a presidency.")),
    (L("Mustaqillik deklaratsiyasi", "Декларация независимости", "The Declaration of Independence"),
     L("1990 yil 20 iyunda O'zSSR Oliy Kengashining 2-sessiyasida 12 bo'limdan iborat \"Mustaqillik deklaratsiyasi\" qabul qilindi: "
       "respublika o'z hududida va tashqi munosabatlarida tanho hokim; uning chegarasi daxlsiz va xalq muhokamasisiz o'zgartirilmaydi. "
       "1990 yil 15 fevralda yangi davlat ramzlari - bayroq, gerb va madhiya tayyorlash to'g'risida qaror qabul qilingan edi.",
       "20 июня 1990 года на 2-й сессии Верховного Совета УзССР принята «Декларация независимости» из 12 разделов: республика — "
       "единственный хозяин на своей территории и во внешних отношениях; её граница неприкосновенна и не может меняться без "
       "всенародного обсуждения. Ещё 15 февраля 1990 года было принято решение о подготовке новых символов — флага, герба и гимна.",
       "On 20 June 1990 the 2nd session of the Supreme Council of the Uzbek SSR adopted the \"Declaration of Independence\" in 12 "
       "sections: the republic is the sole power on its territory and in its foreign relations; its border is inviolable and cannot "
       "change without a nationwide discussion. On 15 February 1990 a decision had already been taken to prepare new state symbols: "
       "flag, emblem and anthem.")),
    (L("1991 yil avgust", "Август 1991 года", "August 1991"),
     L("18 avgustda SSSR rahbarlaridan bir guruh (GKChP: G. Yanayev, V. Pavlov, V. Kryuchkov, D. Yazov, B. Pugo va boshqalar) davlat "
       "to'ntarishiga urindi; urinish barbod bo'ldi. 21 avgust: GKChP qarorlari O'zbekistonda noqonuniy deb e'lon qilindi. 25 avgust: "
       "respublika IIV va DXQ O'zbekiston tasarrufiga olindi. 28 avgust: Kompartiya KPSS bilan aloqani uzdi. 31 avgust: \"Davlat "
       "mustaqilligi asoslari to'g'risida\"gi Qonun qabul qilindi; 1 sentabr - Mustaqillik kuni.",
       "18 августа группа руководителей СССР (ГКЧП: Г. Янаев, В. Павлов, В. Крючков, Д. Язов, Б. Пуго и др.) попыталась совершить "
       "госпереворот; попытка провалилась. 21 августа решения ГКЧП объявлены в Узбекистане незаконными. 25 августа МВД и КГБ "
       "республики перешли в ведение Узбекистана. 28 августа Компартия порвала с КПСС. 31 августа принят Закон «Об основах "
       "государственной независимости»; 1 сентября — День независимости.",
       "On 18 August a group of Soviet leaders (the GKChP: G. Yanayev, V. Pavlov, V. Kryuchkov, D. Yazov, B. Pugo and others) tried a "
       "coup; it failed. 21 August: the GKChP's orders were declared illegal in Uzbekistan. 25 August: the republic's Interior Ministry "
       "and KGB came under Uzbekistan. 28 August: the Communist Party broke with the CPSU. 31 August: the Law \"On the foundations of "
       "state independence\" was adopted; 1 September became Independence Day.")),
  ],
  sc=TL(cam='road', ev=[
      EV("1989.06.23", L("I. Karimov - respublika rahbari", "И. Каримов — руководитель республики", "I. Karimov leads the republic"),
         L("O'zbekiston Kompartiyasi Markaziy Qo'mitasi plenumi Islom Karimovni birinchi kotib etib sayladi. U barqarorlik va millatlararo "
           "totuvlikni birinchi vazifa qilib qo'ydi.", "Пленум ЦК Компартии Узбекистана избрал Ислама Каримова первым секретарём. Первой "
           "задачей он поставил стабильность и межнациональное согласие.", "A plenum of the Central Committee of the Communist Party "
           "of Uzbekistan elected Islam Karimov First Secretary. He made stability and ethnic peace his first task."), ic='👤', col='#1d6fa5'),
      EV("1989.08.17", L("Har oilaga tomorqa", "Приусадебный участок каждой семье", "A plot for every family"),
         L("O'rtacha 25 sotixdan; 700 ming oilaga yangi tomorqa.", "В среднем по 25 соток; 700 тысяч семей получили новые участки.", "25 sotkas on average; 700,000 families got new plots."), ic='🌾', col='#3a7d44'),
      EV("1989.10.21", L("Davlat tili haqida qonun", "Закон о государственном языке", "The state language law"),
         L("O'zbek tili - davlat tili.", "Узбекский язык — государственный.", "Uzbek becomes the state language."), ic='🗣️', col='#0099b5'),
      EV("1990.03.24", L("Prezident lavozimi", "Пост президента", "The post of President"),
         L("Oliy Kengash sessiyasi Islom Karimovni O'zbekiston SSR Prezidenti etib sayladi. Prezident lavozimi SSSR respublikalari ichida "
           "birinchi bo'lib O'zbekistonda joriy etildi.", "Сессия Верховного Совета избрала Ислама Каримова Президентом Узбекской ССР. Пост "
           "президента впервые среди республик СССР введён в Узбекистане.", "A session of the Supreme Soviet elected Islam Karimov President "
           "of the Uzbek SSR. Uzbekistan was the first Soviet republic to create the post of President."), ic='🏛️', col='#6d597a'),
      EV("1990.06.20", L("Mustaqillik deklaratsiyasi", "Декларация независимости", "The Declaration of Independence"),
         L("12 bo'lim; respublika o'z hududida tanho hokim.", "12 разделов; республика — единственный хозяин на своей земле.", "12 sections; the republic is sole master of its land."), ic='📜', col='#c9a227'),
      EV("1991.08.18", L("GKChP to'ntarishi", "Путч ГКЧП", "The GKChP coup"),
         L("Urinish barbod bo'ldi; 21 avgustda qarorlari noqonuniy deb e'lon qilindi.", "Провалился; 21 августа его решения объявлены незаконными.", "It failed; on 21 August its orders were declared illegal."), ic='🚫', col='#7f8c8d'),
      EV("1991.08.31", L("Davlat mustaqilligi", "Государственная независимость", "State independence"),
         L("\"Davlat mustaqilligi asoslari to'g'risida\"gi Qonun; 1 sentabr - Mustaqillik kuni.", "Закон «Об основах государственной независимости»; 1 сентября — День независимости.",
           "The Law on the foundations of state independence; 1 September is Independence Day."), ic='🇺🇿', col='#0099b5'),
    ]),
  quiz=[
    Q(L("\"Paxta ishi\" nima uchun \"o'zbek ishi\"ga aylantirildi?", "Почему «хлопковое дело» превратили в «узбекское дело»?", 'Why was the "cotton affair" turned into the "Uzbek affair"?'),
      [L("Markaz butun xalqni poraxo'r qilib ko'rsatish uchun ataylab shunday qildi", "Центр намеренно выставил весь народ взяточниками", "The centre deliberately painted the whole people as bribe-takers"),
       L("Paxta hosili ko'payib ketgani uchun", "Из-за роста урожая хлопка", "Because the cotton harvest grew"),
       L("Xalqaro sud qarori bilan", "По решению международного суда", "By an international court ruling"),
       L("O'zbekiston o'zi so'ragani uchun", "По просьбе самого Узбекистана", "Because Uzbekistan asked for it")], 0,
      L("Ma'ruza: yuzlab tajribali rahbarlar nohaq jazolandi, umidsizlik va ishonchsizlik chuqurlashdi.", "Лекция: сотни руководителей наказаны несправедливо.", "The lecture: hundreds of leaders were punished unjustly; distrust deepened.")),
    Q(L("SSSR respublikalari ichida birinchi bo'lib prezidentlik qayerda joriy etildi?", "Где впервые среди республик СССР введён пост президента?",
        "Which Soviet republic first introduced a president?"),
      [L("O'zbekistonda", "В Узбекистане", "Uzbekistan"), L("Qozog'istonda", "В Казахстане", "Kazakhstan"), L("Rossiyada", "В России", "Russia"), L("Ukrainada", "В Украине", "Ukraine")], 0,
      L("1990 yil 24 martda O'zbekistonda.", "В Узбекистане, 24 марта 1990 г.", "Uzbekistan, 24 March 1990.")),
    Q(L("Mustaqillik deklaratsiyasi respublika haqida nimani e'lon qildi?", "Что провозгласила Декларация независимости?", "What did the Declaration of Independence proclaim?"),
      [L("Respublika o'z hududida va tashqi aloqalarida yagona hokimiyat; chegarasi daxlsiz", "Республика — единственная власть на своей территории и во внешних связях; граница неприкосновенна", "The republic is the sole power on its territory and in foreign relations; its border is inviolable"),
       L("SSSR tarkibida qolishni", "Остаться в составе СССР", "Staying in the USSR"),
       L("Yangi poytaxt", "Новую столицу", "A new capital"),
       L("Yagona valyutani", "Единую валюту", "A single currency")], 0,
      L("Deklaratsiya: chegarani umumxalq muhokamasisiz o'zgartirib bo'lmaydi.", "Декларация: границу нельзя изменить без всенародного обсуждения.", "The declaration: the border cannot change without a nationwide discussion.")),
    Q(L("1991 yil avgustdagi GKChP to'ntarishiga O'zbekiston qanday javob berdi?", "Как Узбекистан ответил на путч ГКЧП в августе 1991 г.?", "How did Uzbekistan answer the GKChP coup of August 1991?"),
      [L("GKChP buyruqlarini noqonuniy deb e'lon qildi va mustaqillikni qonun bilan mustahkamladi", "Объявил приказы ГКЧП незаконными и закрепил независимость законом", "It declared the GKChP's orders illegal and secured independence by law"),
       L("To'ntarishni qo'llab-quvvatladi", "Поддержал путч", "It backed the coup"),
       L("Hech narsa qilmadi", "Ничего не сделал", "It did nothing"),
       L("Qo'shin yubordi", "Отправил войска", "It sent troops")], 0,
      L("Ichki ishlar vazirligi va KGB respublikaga o'tdi, Kompartiya KPSSdan ajraldi, so'ng Qonun qabul qilindi.", "МВД и КГБ перешли республике, компартия вышла из КПСС, затем принят Закон.", "The Interior Ministry and KGB came under the republic, the party left the CPSU, then the Law was adopted.")),
  ])

# ------------------------------------------------------------------------------------------------ 4
_REG = [('UZ-TK', "Toshkent shahri", "город Ташкент", "Tashkent city"), ('UZ-QR', "Qoraqalpog'iston Respublikasi", "Республика Каракалпакстан", "Republic of Karakalpakstan"),
        ('UZ-AN', "Andijon", "Андижанская", "Andijan"), ('UZ-BU', "Buxoro", "Бухарская", "Bukhara"), ('UZ-JI', "Jizzax", "Джизакская", "Jizzakh"),
        ('UZ-QA', "Qashqadaryo", "Кашкадарьинская", "Kashkadarya"), ('UZ-NW', "Navoiy", "Навоийская", "Navoi"), ('UZ-NG', "Namangan", "Наманганская", "Namangan"),
        ('UZ-SA', "Samarqand", "Самаркандская", "Samarkand"), ('UZ-SU', "Surxondaryo", "Сурхандарьинская", "Surkhandarya"), ('UZ-SI', "Sirdaryo", "Сырдарьинская", "Syrdarya"),
        ('UZ-TO', "Toshkent viloyati", "Ташкентская", "Tashkent region"), ('UZ-FA', "Farg'ona", "Ферганская", "Fergana"), ('UZ-XO', "Xorazm", "Хорезмская", "Khorezm")]
_UZ_ALL = [r[0] for r in _REG]
_UZ_NO_QR = [i for i in _UZ_ALL if i != 'UZ-QR']
T(id='yot4', ic='🇺🇿',
  t=L("Mustaqillik - oliy qadriyat", "Независимость — высшая ценность", "Independence, the highest value"),
  why=L("1991 yil 31 avgustda Oliy Kengashning navbatdan tashqari oltinchi sessiyasi O'zbekistonning davlat mustaqilligini e'lon qildi. "
        "29 dekabrdagi referendumda qatnashganlarning 98,2 foizi mustaqillikni ma'qulladi. Mavzu mustaqillik qanday e'lon qilingani va "
        "huquqiy mustahkamlangani, mamlakatning ma'muriy-hududiy tuzilishi, rivojlanish yo'li va islohotlarning besh tamoyilini o'rgatadi.",
        "31 августа 1991 года внеочередная шестая сессия Верховного Совета провозгласила государственную независимость Узбекистана. "
        "На референдуме 29 декабря 98,2% участников одобрили независимость. Тема изучает, как была провозглашена и юридически закреплена "
        "независимость, административно-территориальное устройство страны, путь развития и пять принципов реформ.",
        "On 31 August 1991 the extraordinary sixth session of the Supreme Council proclaimed the state independence of Uzbekistan. In "
        "the referendum of 29 December, 98.2% of those who voted approved it. This topic covers how independence was proclaimed and "
        "secured in law, the country's administrative map, its road of development and the five principles of its reforms."),
  th=[
    (L("31 avgust sessiyasi", "Сессия 31 августа", "The session of 31 August"),
     L("Sessiyada Prezident I. Karimov Ittifoqdagi voqealar va davlat to'ntarishiga urinish oqibatlarini tahlil qilib, mustaqillikni e'lon "
       "qilishni taklif etdi. \"O'zbekiston Respublikasining Davlat mustaqilligi to'g'risidagi Oliy Kengash Bayonoti\" qabul qilindi: "
       "\"...O'zbekistonning Davlat mustaqilligini va ozod suveren davlat - O'zbekiston Respublikasi tashkil etilganligini tantanali "
       "ravishda e'lon qiladi\".",
       "На сессии Президент И. Каримов проанализировал события в Союзе и последствия попытки переворота и предложил провозгласить "
       "независимость. Принято «Заявление Верховного Совета о государственной независимости Республики Узбекистан»: «…торжественно "
       "провозглашает государственную независимость Узбекистана и образование свободного суверенного государства — Республики Узбекистан».",
       "At the session President I. Karimov analysed the events in the Union and the results of the attempted coup and proposed to "
       "proclaim independence. The \"Statement of the Supreme Council on the state independence of the Republic of Uzbekistan\" was "
       "adopted: \"...solemnly proclaims the state independence of Uzbekistan and the creation of a free sovereign state, the Republic "
       "of Uzbekistan\".")),
    (L("Qaror va 17 moddali Qonun", "Постановление и Закон из 17 статей", "The resolution and the 17-article Law"),
     L("Qaror: respublika bundan buyon O'zbekiston Respublikasi deb atalsin; 1 sentabr Mustaqillik kuni, 1991 yildan bayram va dam olish "
       "kuni. \"Davlat mustaqilligi asoslari to'g'risida\"gi Qonun 17 moddadan iborat: O'zbekiston Qoraqalpog'iston Respublikasi bilan birga "
       "mustaqil, demokratik davlat; xalq suveren va hokimiyatning birdan-bir sohibi; chegaralar daxlsiz va bo'linmas; yer, yer osti "
       "boyliklari, suv, o'rmonlar - milliy boylik. 1991 yil 30 sentabrda Qonunga konstitutsiyaviy qonun maqomi berildi.",
       "Постановление: впредь именовать республику Республикой Узбекистан; 1 сентября — День независимости, с 1991 года праздничный "
       "и выходной день. Закон «Об основах государственной независимости» — 17 статей: Узбекистан вместе с Республикой Каракалпакстан — "
       "независимое демократическое государство; народ суверенен и единственный источник власти; границы неприкосновенны и неделимы; "
       "земля, недра, воды, леса — национальное богатство. 30 сентября 1991 года Закону придан статус конституционного.",
       "The resolution: the republic is henceforth called the Republic of Uzbekistan; 1 September is Independence Day, a holiday from "
       "1991. The Law \"On the foundations of state independence\" has 17 articles: Uzbekistan, together with the Republic of "
       "Karakalpakstan, is an independent democratic state; the people are sovereign and the only source of power; the borders are "
       "inviolable and indivisible; land, minerals, water and forests are national wealth. On 30 September 1991 the Law was given the "
       "status of a constitutional law.")),
    (L("Referendum va saylov: 1991 yil 29 dekabr", "Референдум и выборы: 29 декабря 1991 года", "Referendum and election: 29 December 1991"),
     L("Byulletendagi savol: \"O'zbekiston Respublikasi Oliy Kengashi tomonidan e'lon qilingan O'zbekiston Respublikasining Davlat "
       "mustaqilligini ma'qullaysizmi?\" Ro'yxatdagilarning 94,1 foizi (9 898 707 kishi) qatnashdi, ulardan 98,2 foizi \"ha\" dedi. Shu kuni "
       "muqobillik asosidagi Prezident saylovida I.A. Karimov 8 514 136 ovoz (86 foiz) oldi. 1992 yil yanvarda IX sessiyada qasamyod "
       "qildi - umumxalq tomonidan saylangan birinchi Prezident.",
       "Вопрос бюллетеня: «Одобряете ли вы государственную независимость Республики Узбекистан, провозглашённую Верховным Советом?» "
       "Участвовали 94,1% внесённых в списки (9 898 707 человек), из них 98,2% ответили «да». В тот же день на альтернативных "
       "президентских выборах И. А. Каримов получил 8 514 136 голосов (86%). В январе 1992 года на IX сессии он принёс присягу — первый "
       "всенародно избранный Президент.",
       "The ballot asked: \"Do you approve the state independence of the Republic of Uzbekistan proclaimed by the Supreme Council?\" "
       "94.1% of registered voters (9,898,707 people) took part and 98.2% of them said yes. The same day, in a contested presidential "
       "election, I.A. Karimov received 8,514,136 votes (86%). In January 1992, at the 9th session, he took the oath: the first "
       "President elected by the whole people.")),
    (L("Tinch va parlament yo'li bilan", "Мирно и парламентским путём", "Peacefully, through parliament"),
     L("Ma'ruza ta'kidlaydi: mustaqillik tinch, demokratik, parlament yo'li bilan, ijtimoiy larzalarsiz, qurbonlar va vayronagarchiliksiz "
       "qo'lga kiritildi. Bayonotda Xelsinki shartnomalariga - inson huquqlari va chegaralarning buzilmasligiga sodiqlik bildirildi; "
       "O'zbekistonning boshqa davlatlarga hududiy da'volari yo'q. Oliy Kengash barcha davlatlar va jahon hamjamiyatiga mustaqillikni "
       "tan olishga murojaat qildi.",
       "Лекция подчёркивает: независимость достигнута мирно, демократически, парламентским путём, без социальных потрясений, жертв и "
       "разрушений. В Заявлении выражена верность Хельсинкским соглашениям — правам человека и нерушимости границ; у Узбекистана нет "
       "территориальных претензий к другим государствам. Верховный Совет обратился ко всем государствам и мировому сообществу с "
       "призывом признать независимость.",
       "The lecture stresses that independence was won peacefully and democratically, through parliament, without social upheaval, "
       "victims or destruction. The Statement pledged loyalty to the Helsinki agreements, human rights and the inviolability of borders; "
       "Uzbekistan has no territorial claims on other states. The Supreme Council asked all states and the world community to recognise "
       "independence.")),
    (L("Ma'muriy-hududiy tuzilish", "Административно-территориальное устройство", "The administrative map"),
     L("Poytaxt - Toshkent shahri. Qoraqalpog'iston Respublikasi va 12 viloyat: Andijon, Buxoro, Jizzax, Navoiy, Namangan, Samarqand, "
       "Sirdaryo, Surxondaryo, Toshkent, Farg'ona, Xorazm, Qashqadaryo. Ma'ruza ma'lumoti: 159 qishloq tumani, 120 shahar, 116 shaharcha. "
       "Aholi mustaqillik e'lon qilinganda 21,5 million kishi edi, 2004 yil boshida 25 milliondan oshdi. 130 dan ortiq millat va elat "
       "vakillari yashaydi.",
       "Столица — город Ташкент. Республика Каракалпакстан и 12 областей: Андижанская, Бухарская, Джизакская, Навоийская, Наманганская, "
       "Самаркандская, Сырдарьинская, Сурхандарьинская, Ташкентская, Ферганская, Хорезмская, Кашкадарьинская. По данным лекции: 159 "
       "сельских районов, 120 городов, 116 посёлков. Население при провозглашении независимости — 21,5 млн, к началу 2004 года — более "
       "25 млн. Живут представители более 130 наций и народностей.",
       "The capital is Tashkent city. The Republic of Karakalpakstan and 12 regions: Andijan, Bukhara, Jizzakh, Navoi, Namangan, "
       "Samarkand, Syrdarya, Surkhandarya, Tashkent, Fergana, Khorezm, Kashkadarya. The lecture's figures: 159 rural districts, 120 "
       "cities, 116 towns. The population was 21.5 million at independence and passed 25 million by early 2004. People of more than 130 "
       "nations and ethnic groups live here.")),
    (L("Mustaqillik nima?", "Что такое независимость?", "What is independence?"),
     L("Mustaqillik - tenglik sari qo'yilgan birinchi qadam: tenglik bo'lmagan joyda kimdir kimgadir tobe bo'ladi. U mustamlakachilikning har "
       "qanday shaklini inkor etadi, lekin o'z qobig'iga o'ralish emas: davlatlararo hamkorlik bilan yashash demakdir. Istiqlol - erkin "
       "dunyoqarash va erkin tafakkurga suyanib yashash salohiyati; u bizga o'zligimizni anglatdi.",
       "Независимость — первый шаг к равенству: где нет равенства, кто-то зависит от кого-то. Она отрицает любую форму колониализма, но "
       "это не замыкание в себе, а жизнь в сотрудничестве государств. Истиклол — способность жить свободным мировоззрением и свободным "
       "мышлением; она помогла нам осознать себя.",
       "Independence is the first step towards equality: where there is no equality, someone depends on someone else. It rejects every "
       "form of colonialism, yet it is not shutting oneself in: it means living in cooperation between states. Istiqlol is the ability "
       "to live by a free outlook and free thinking; it helped us understand who we are.")),
    (L("O'z yo'li: ikki asos", "Свой путь: две основы", "Its own road: two foundations"),
     L("Jamiyatni yangilashning o'z yo'li ikki asosga tayanadi: 1) jahon tajribasini, iqtisodiy islohotlardagi ilg'or ishlarni keng o'rganish "
       "va qo'llash; 2) respublikaning o'ziga xos sharoiti, an'analari, urf-odatlari va xalq turmush tarzini to'la hisobga olish. "
       "\"Islohot islohot uchun emas, inson uchun\" tamoyili ilgari surildi.",
       "Свой путь обновления общества опирается на две основы: 1) широкое изучение и применение мирового опыта, передовой практики "
       "экономических реформ; 2) полный учёт своеобразных условий республики, её традиций, обычаев и образа жизни народа. Выдвинут "
       "принцип «реформы не ради реформ, а ради человека».",
       "The country's own road of renewal rests on two foundations: 1) studying and applying world experience and the best practice of "
       "economic reform; 2) fully taking into account the republic's own conditions, traditions, customs and way of life. The principle "
       "\"reform not for its own sake but for people\" was put forward.")),
    (L("Islohotlarning besh tamoyili", "Пять принципов реформ", "The five principles of reform"),
     L("1. Iqtisodiyotni mafkuradan butunlay xoli qilish, iqtisodiyotning siyosatdan ustunligi. 2. O'tish davrida davlat - bosh islohotchi. "
       "3. Qonun ustuvorligi: yangilanish qonunlarga asoslanadi. 4. Bozorga o'tish bilan birga kuchli ijtimoiy himoya. 5. Islohotlar puxta "
       "o'ylab, bosqichma-bosqich amalga oshiriladi.",
       "1. Полное освобождение экономики от идеологии, приоритет экономики над политикой. 2. В переходный период государство — главный "
       "реформатор. 3. Верховенство закона: обновление опирается на законы. 4. Вместе с переходом к рынку — сильная социальная защита. "
       "5. Реформы проводятся продуманно, поэтапно.",
       "1. Free the economy fully from ideology; economics comes before politics. 2. In the transition the state is the chief reformer. "
       "3. The rule of law: renewal rests on laws. 4. Strong social protection together with the move to a market. 5. Reforms are carried "
       "out carefully, step by step.")),
  ],
  sc=[MAP('uz', [
        ST(L("1924 yil: O'zbekiston SSR tuzildi", "1924 год: образована Узбекская ССР", "1924: the Uzbek SSR is formed"),
           L("1924 yil 27 oktyabrda milliy-hududiy chegaralanish natijasida O'zbekiston SSR tuzildi. Uning tarkibida Tojikiston ASSR ham bor edi, "
             "poytaxt - Samarqand. Qoraqalpog'iston bu paytda respublika tarkibida emas edi. Chegaralar bugungi chiziqlar bilan, taxminiy ko'rsatilgan.",
             "27 октября 1924 года в результате национально-территориального размежевания образована Узбекская ССР. В её составе была и "
             "Таджикская АССР, столица — Самарканд. Каракалпакстан тогда в республику не входил. Границы показаны приблизительно, сегодняшними линиями.",
             "On 27 October 1924 the national-territorial delimitation created the Uzbek SSR. The Tajik ASSR was part of it, and the capital was "
             "Samarkand. Karakalpakstan was not yet part of the republic. The borders are shown approximately, with today's lines."),
           show=_UZ_NO_QR + ['TJK'], all=True, cap=(66.96, 39.65, L("Poytaxt: Samarqand", "Столица: Самарканд", "Capital: Samarkand")), focus=(67.0, 39.9, .9)),
        ST(L("1929-1930: Tojikiston ajraldi, poytaxt Toshkentga", "1929–1930: Таджикистан отделился, столица — Ташкент", "1929-1930: Tajikistan separates, Tashkent becomes the capital"),
           L("1929 yilda Tojikiston ASSR alohida ittifoqdosh respublika - Tojikiston SSR bo'ldi, Xo'jand okrugi ham unga o'tdi. 1930 yilda "
             "O'zbekiston SSR poytaxti Samarqanddan Toshkentga ko'chirildi.",
             "В 1929 году Таджикская АССР стала отдельной союзной республикой — Таджикской ССР, к ней отошёл и Ходжентский округ. В 1930 году "
             "столицу Узбекской ССР перенесли из Самарканда в Ташкент.",
             "In 1929 the Tajik ASSR became a separate union republic, the Tajik SSR, and the Khujand district passed to it. In 1930 the capital "
             "of the Uzbek SSR moved from Samarkand to Tashkent."),
           show=_UZ_NO_QR, all=True, cap=(69.28, 41.31, L("Poytaxt: Toshkent", "Столица: Ташкент", "Capital: Tashkent")), focus=(66.5, 40.4, 1)),
        ST(L("1936 yil: Qoraqalpog'iston qo'shildi", "1936 год: присоединение Каракалпакстана", "1936: Karakalpakstan joins"),
           L("1936 yilda Qoraqalpog'iston ASSR O'zbekiston SSR tarkibiga kirdi. Shundan beri respublika hududi bugungi shakliga yaqin. Keyingi "
             "yillardagi kichik chegara o'zgarishlarini o'qituvchi tekshirsin.",
             "В 1936 году Каракалпакская АССР вошла в состав Узбекской ССР. С тех пор территория республики близка к нынешней. Небольшие "
             "изменения границ в последующие годы — проверить преподавателю.",
             "In 1936 the Karakalpak ASSR became part of the Uzbek SSR. Since then the republic's land has been close to today's. Small border "
             "changes in later years are for the teacher to check."),
           show=_UZ_ALL, all=True, lift=['UZ-QR'], cap=(69.28, 41.31, L("Poytaxt: Toshkent", "Столица: Ташкент", "Capital: Tashkent")), focus=(64.5, 41.2, 1)),
        ST(L("1991 yil: Mustaqil O'zbekiston", "1991 год: независимый Узбекистан", "1991: independent Uzbekistan"),
           L("1991 yil 31 avgust: dunyo xaritasida yana bir mustaqil davlat paydo bo'ldi - O'zbekiston Respublikasi. Uning tarkibida "
             "Qoraqalpog'iston Respublikasi, 12 viloyat va poytaxt Toshkent shahri bor.",
             "31 августа 1991 года на карте мира появилось ещё одно независимое государство — Республика Узбекистан. В её составе Республика "
             "Каракалпакстан, 12 областей и столица — город Ташкент.",
             "31 August 1991: one more independent state appeared on the world map, the Republic of Uzbekistan. It is made up of the Republic of "
             "Karakalpakstan, 12 regions and the capital, Tashkent city."),
           show=_UZ_ALL, all=True, allnames=True, cap=(69.28, 41.31, L("Poytaxt: Toshkent", "Столица: Ташкент", "Capital: Tashkent")), focus=(64.5, 40.9, 1)),
        ST(L("Poytaxt - Toshkent", "Столица — Ташкент", "The capital, Tashkent"),
           L("Toshkent - mamlakatning eng katta shahri va poytaxti. 2009 yilda shaharning 2200 yilligi nishonlandi. Balandligi 375 metr bo'lgan "
             "Toshkent teleminorasi 1985 yilda qurib bitkazilgan.",
             "Ташкент — крупнейший город и столица страны. В 2009 году отмечалось 2200-летие города. Ташкентская телебашня высотой 375 метров "
             "достроена в 1985 году.",
             "Tashkent is the country's largest city and its capital. Its 2200th anniversary was marked in 2009. The Tashkent TV tower, 375 metres "
             "tall, was completed in 1985."),
           lift=['UZ-TK'], city=True, focus=(69.3, 41.3, 2.6)),
        ST(L("Qoraqalpog'iston Respublikasi", "Республика Каракалпакстан", "The Republic of Karakalpakstan"),
           L("Qonunning 1-moddasi: O'zbekiston o'z tarkibidagi Qoraqalpog'iston Respublikasi bilan birga mustaqil, demokratik davlat. "
             "Qoraqalpog'iston mamlakat hududining qariyb 37 foizini egallaydi; poytaxti Nukusda 1966 yilda I. Savitskiy asos solgan san'at muzeyi bor.",
             "Статья 1 Закона: Узбекистан вместе с входящей в его состав Республикой Каракалпакстан — независимое демократическое государство. "
             "Каракалпакстан занимает около 37% территории страны; в его столице Нукусе есть музей искусств, основанный И. Савицким в 1966 году.",
             "Article 1 of the Law: Uzbekistan, together with the Republic of Karakalpakstan within it, is an independent democratic state. "
             "Karakalpakstan covers about 37% of the country; its capital Nukus has the art museum founded by I. Savitsky in 1966."),
           lift=['UZ-QR'], focus=(59.4, 43.0, 1.6)),
        ST(L("Farg'ona vodiysi", "Ферганская долина", "The Fergana valley"),
           L("Andijon, Namangan va Farg'ona viloyatlari birga Farg'ona vodiysini tashkil qiladi. Vodiyni har tomondan tog'lar o'rab turadi; bu - "
             "mamlakatning eng zich aholili hududi. Zahiriddin Muhammad Bobur 1483 yilda Andijonda tug'ilgan; Marg'ilon ipagi va Rishton "
             "kulolchiligi mashhur.",
             "Андижанская, Наманганская и Ферганская области вместе образуют Ферганскую долину. Долину со всех сторон окружают горы; это самый "
             "густонаселённый край страны. Захириддин Мухаммад Бабур родился в Андижане в 1483 году; знамениты маргиланский шёлк и риштанская керамика.",
             "The Andijan, Namangan and Fergana regions together make up the Fergana valley. Mountains surround it on every side; it is the most "
             "densely peopled part of the country. Zahiriddin Muhammad Babur was born in Andijan in 1483; Margilan silk and Rishtan pottery are famous."),
           lift=['UZ-AN', 'UZ-NG', 'UZ-FA'], seqd=True, grp=(71.6, 41.25, L("Farg'ona vodiysi", "Ферганская долина", "The Fergana valley")), focus=(71.6, 40.8, 3)),
        ST(L("Voha: Qashqadaryo va Surxondaryo", "Оазис: Кашкадарья и Сурхандарья", "The oasis: Kashkadarya and Surkhandarya"),
           L("Janubdagi Qashqadaryo va Surxondaryo viloyatlari - qadimiy vohalar. Amir Temur 1336 yilda Shahrisabz (Kesh) yonida tug'ilgan, "
             "Shahrisabzning tarixiy markazi YuNESKO ro'yxatida. Termiz shahrining 2500 yilligi 2002 yilda nishonlangan.",
             "Кашкадарьинская и Сурхандарьинская области на юге — древние оазисы. Амир Темур родился в 1336 году близ Шахрисабза (Кеша), "
             "исторический центр Шахрисабза — в списке ЮНЕСКО. 2500-летие Термеза отмечалось в 2002 году.",
             "The southern Kashkadarya and Surkhandarya regions are ancient oases. Amir Temur was born in 1336 near Shahrisabz (Kesh), whose "
             "historic centre is on the UNESCO list. Termez marked its 2500th anniversary in 2002."),
           lift=['UZ-QA', 'UZ-SU'], seqd=True, grp=(66.6, 37.6, L("Voha", "Оазис", "The oasis")), focus=(66.9, 38.4, 2.3)),
        ST(L("Toshkent viloyati", "Ташкентская область", "The Tashkent region"),
           L("Poytaxtni o'rab turgan viloyat. Chimyon tog'lari va Chorvoq suv ombori - sevimli dam olish maskanlari; Olmaliq kon-metallurgiya "
             "kombinati mis va boshqa metallar beradi.",
             "Область вокруг столицы. Чимганские горы и Чарвакское водохранилище — любимые места отдыха; Алмалыкский горно-металлургический "
             "комбинат даёт медь и другие металлы.",
             "The region around the capital. The Chimgan mountains and the Charvak reservoir are favourite places to rest; the Almalyk "
             "mining and metallurgical plant produces copper and other metals."),
           lift=['UZ-TO'], focus=(70.0, 41.2, 3)),
        ST(L("Sirdaryo viloyati", "Сырдарьинская область", "The Syrdarya region"),
           L("Viloyat Sirdaryo daryosi nomi bilan atalgan, markazi - Guliston. Uning yerlari Mirzacho'lda: sho'r cho'l kanallar bilan "
             "sug'orilib, paxta va g'alla dalalariga aylantirilgan.",
             "Область названа по реке Сырдарье, центр — Гулистан. Её земли — в Голодной степи (Мирзачуль): солончаковую степь оросили "
             "каналами и превратили в поля хлопка и зерна.",
             "The region is named after the Syr Darya river; its centre is Guliston. Its land lies in the Hungry Steppe (Mirzachul): the salty "
             "steppe was watered by canals and turned into cotton and grain fields."),
           lift=['UZ-SI'], focus=(68.7, 40.5, 3.6)),
        ST(L("Jizzax viloyati", "Джизакская область", "The Jizzakh region"),
           L("Jizzax yonidagi tor dara - \"Temur darvozasi\" - qadimdan Samarqandga boradigan yo'l edi. Zomin tog'lari va archazorlari "
             "mashhur dam olish maskani.",
             "Узкое ущелье у Джизака — «Ворота Тамерлана» — с древности было дорогой на Самарканд. Зааминские горы и арчовые леса — "
             "известное место отдыха.",
             "The narrow gorge near Jizzakh, \"Tamerlane's Gate\", has been the road to Samarkand since ancient times. The Zaamin mountains and "
             "juniper forests are a well-known place to rest."),
           lift=['UZ-JI'], focus=(67.9, 40.2, 2.8)),
        ST(L("Samarqand viloyati", "Самаркандская область", "The Samarkand region"),
           L("Samarqand - dunyoning eng qadimiy shaharlaridan biri: 2007 yilda uning 2750 yilligi nishonlandi. Registon maydoni va XV asrda "
             "qurilgan Ulug'bek rasadxonasi shu yerda; shahar YuNESKO ro'yxatida \"Madaniyatlar chorrahasi\" nomi bilan.",
             "Самарканд — один из древнейших городов мира: в 2007 году отмечалось его 2750-летие. Здесь площадь Регистан и обсерватория "
             "Улугбека XV века; город в списке ЮНЕСКО как «Перекрёсток культур».",
             "Samarkand is one of the oldest cities in the world: its 2750th anniversary was marked in 2007. The Registan square and Ulugh Beg's "
             "15th-century observatory are here; the city is on the UNESCO list as the \"Crossroads of Cultures\"."),
           lift=['UZ-SA'], focus=(66.5, 39.7, 3)),
        ST(L("Buxoro viloyati", "Бухарская область", "The Bukhara region"),
           L("Buxoroning 2500 yilligi 1997 yilda nishonlandi; shaharning tarixiy markazi 1993 yildan YuNESKO ro'yxatida. X asrda qurilgan "
             "Ismoil Somoniy maqbarasi va 1127 yilda qurilgan Minorai Kalon shu yerda.",
             "2500-летие Бухары отмечалось в 1997 году; исторический центр города — в списке ЮНЕСКО с 1993 года. Здесь мавзолей Исмаила "
             "Самани X века и минарет Калян, построенный в 1127 году.",
             "Bukhara marked its 2500th anniversary in 1997; its historic centre has been on the UNESCO list since 1993. The 10th-century "
             "mausoleum of Ismail Samani and the Kalyan minaret, built in 1127, are here."),
           lift=['UZ-BU'], focus=(63.8, 40.0, 2)),
        ST(L("Navoiy viloyati", "Навоийская область", "The Navoi region"),
           L("Alisher Navoiy nomi bilan atalgan. Navoiy shahriga 1958 yilda asos solingan, viloyat 1982 yilda tashkil topgan. Qizilqumdagi "
             "Muruntov - dunyodagi eng katta ochiq oltin konlaridan biri.",
             "Названа именем Алишера Навои. Город Навои основан в 1958 году, область образована в 1982 году. Мурунтау в Кызылкуме — один "
             "из крупнейших в мире открытых золотых рудников.",
             "Named after Alisher Navoi. The city of Navoi was founded in 1958 and the region formed in 1982. Muruntau in the Kyzylkum is one "
             "of the largest open-pit gold mines in the world."),
           lift=['UZ-NW'], focus=(64.2, 41.6, 2)),
        ST(L("Xorazm viloyati", "Хорезмская область", "The Khorezm region"),
           L("Qadimiy Xorazm davlati o'lkasi, markazi - Urganch. Xivadagi Ichan qal'a 1990 yilda O'zbekistonda birinchi bo'lib YuNESKO "
             "ro'yxatiga kiritilgan. Algebra asoschisi al-Xorazmiy shu o'lkadan.",
             "Земля древнего Хорезма, центр — Ургенч. Ичан-Кала в Хиве в 1990 году первой в Узбекистане внесена в список ЮНЕСКО. Отсюда родом "
             "аль-Хорезми, основатель алгебры.",
             "The land of ancient Khorezm; its centre is Urgench. Itchan Kala in Khiva was the first site in Uzbekistan put on the UNESCO list, "
             "in 1990. Al-Khwarizmi, the founder of algebra, came from here."),
           lift=['UZ-XO'], focus=(60.7, 41.4, 3.4)),
      ], names={r[0]: L(r[1], r[2], r[3]) for r in _REG}),
      BARS('%', [(L("Referendumda qatnashdi", "Участвовали в референдуме", "Took part in the referendum"), 94.1),
                 (L("Mustaqillik uchun", "За независимость", "For independence"), 98.2),
                 (L("Prezident saylovida", "На выборах президента", "In the presidential election"), 86.0)],
           sub=[L("ro'yxatdagi saylovchilarning", "от внесённых в списки избирателей", "of registered voters"),
                L("ovoz berganlarning \"ha\" javobi", "ответили «да» из проголосовавших", "of those who voted said \"yes\""),
                L("ovozlar I. Karimovga", "голосов за И. Каримова", "of the votes went to I. Karimov")],
           date=L("1991 yil 29 dekabr", "29 декабря 1991 года", "29 December 1991"), st=[
        ST(L("1991 yil 29 dekabr: referendum", "29 декабря 1991: референдум", "29 December 1991: the referendum"),
           L("Ro'yxatdagilarning 94,1 foizi - 9 898 707 kishi ovoz berdi.", "Проголосовали 94,1% внесённых в списки — 9 898 707 человек.",
             "94.1% of registered voters, 9,898,707 people, voted."), on=[0]),
        ST(L("98,2 foiz \"ha\"", "98,2% «за»", "98.2% yes"), L("Ovoz berganlarning 98,2 foizi mustaqillikni ma'qulladi.", "98,2% проголосовавших одобрили независимость.",
             "98.2% of those voting approved independence."), on=[0, 1]),
        ST(L("Prezident saylovi", "Выборы президента", "The presidential election"), L("Muqobillik asosida: I.A. Karimov 8 514 136 ovoz, 86 foiz.",
             "На альтернативной основе: И. А. Каримов — 8 514 136 голосов, 86%.", "Contested: I.A. Karimov 8,514,136 votes, 86%."), on=[0, 1, 2]),
      ]),
  ],
  quiz=[
    Q(L("\"Davlat mustaqilligi asoslari to'g'risida\"gi Qonun yer, yer osti boyliklari, suv va o'rmonlarni nima deb belgiladi?", "Чем Закон о независимости объявил землю, недра, воды и леса?", "What did the independence Law declare land, minerals, water and forests to be?"),
      [L("Milliy boylik", "Национальным богатством", "National wealth"),
       L("SSSR mulki", "Собственностью СССР", "Property of the USSR"),
       L("Xususiy mulk", "Частной собственностью", "Private property"),
       L("Chet el mulki", "Иностранной собственностью", "Foreign property")], 0,
      L("Qonun: xalq hokimiyatning yagona manbai, chegaralar daxlsiz, tabiiy boyliklar milliy boylik.", "Закон: народ — единственный источник власти, богатства — национальные.", "The Law: the people are the only source of power; natural resources are national wealth.")),
    Q(L("1991 yil 29 dekabr referendumida xalqqa qanday savol berildi?", "Какой вопрос задали на референдуме 29 декабря 1991 г.?", "What were people asked in the referendum of 29 December 1991?"),
      [L("Oliy Kengash e'lon qilgan davlat mustaqilligini ma'qullaysizmi?", "Одобряете ли вы государственную независимость, провозглашённую Верховным Советом?", "Do you approve the state independence proclaimed by the Supreme Council?"),
       L("SSSRda qolishni xohlaysizmi?", "Хотите ли остаться в СССР?", "Do you want to stay in the USSR?"),
       L("Poytaxtni ko'chirishni xohlaysizmi?", "Перенести ли столицу?", "Should the capital move?"),
       L("Yangi bayroqni tanlaysizmi?", "Выберете ли новый флаг?", "Will you choose a new flag?")], 0,
      L("Saylovchilarning mutlaq ko'pchiligi \"ha\" dedi; shu kuni muqobil prezident saylovi ham bo'ldi.", "Подавляющее большинство сказало «да»; в тот же день — выборы президента.", "The vast majority said yes; a contested presidential election was held the same day.")),
    Q(L("Ma'ruzaga ko'ra, mustaqillik qanday yo'l bilan qo'lga kiritildi?", "Каким путём, по лекции, была достигнута независимость?", "According to the lecture, how was independence won?"),
      [L("Tinch va demokratik yo'l bilan, parlament orqali", "Мирно и демократически, через парламент", "Peacefully and democratically, through parliament"),
       L("Qurolli qo'zg'olon bilan", "Вооружённым восстанием", "By armed uprising"),
       L("Chet el bosimi bilan", "Под иностранным давлением", "Under foreign pressure"),
       L("Urush natijasida", "В результате войны", "As a result of war")], 0,
      L("Ijtimoiy larzalarsiz, qurbonlarsiz va vayronagarchiliksiz.", "Без потрясений, жертв и разрушений.", "Without social upheaval, victims or destruction.")),
    Q(L("Islohotlarning birinchi tamoyili qaysi?", "Первый принцип реформ?", "The first principle of reform?"),
      [L("Iqtisodiyotni mafkuradan xoli qilish", "Деидеологизация экономики", "Freeing the economy from ideology"), L("Davlat - bosh islohotchi", "Государство — главный реформатор", "The state as chief reformer"),
       L("Kuchli ijtimoiy himoya", "Сильная социальная защита", "Strong social protection"), L("Bosqichma-bosqichlik", "Поэтапность", "Step by step")], 0,
      L("Birinchi tamoyil: iqtisodiyotning siyosatdan ustunligi, mafkuradan xoli bo'lishi.", "Первый: приоритет экономики над политикой, без идеологии.", "First: economics before politics, free of ideology.")),
  ])

# ------------------------------------------------------------------------------------------------ 5
T(id='yot5', ic='🗳️',
  t=L("Demokratik fuqarolik jamiyati va siyosiy islohotlar: saylovlar", "Демократическое гражданское общество и политические реформы: выборы",
      "Democratic civil society and political reform: elections"),
  why=L("Saylov - xalq hokimiyatchiligining timsoli. Ma'ruzada keltirilganidek: \"Saylov - demokratiya degani. Demokratiya - bu saylov "
        "degani\". Mavzu saylov tamoyillari, ularni belgilagan xalqaro hujjatlar (BMT, YeXHT, MDH) va O'zbekiston saylov qonunchiligining "
        "1991 yildan boshlab bosqichma-bosqich rivojlanishini ko'rsatadi.",
        "Выборы — символ народовластия. Как сказано в лекции: «Выборы — это демократия. Демократия — это выборы». Тема показывает "
        "принципы выборов, международные документы, которые их закрепили (ООН, ОБСЕ, СНГ), и поэтапное развитие избирательного "
        "законодательства Узбекистана с 1991 года.",
        "Elections are the symbol of people's power. As the lecture quotes: \"Elections mean democracy. Democracy means elections\". "
        "This topic shows the principles of elections, the international documents that set them (UN, OSCE, CIS) and how Uzbekistan's "
        "electoral law grew step by step from 1991."),
  th=[
    (L("Saylov nima?", "Что такое выборы?", "What is an election?"),
     L("Saylov jamiyat a'zolari va saylovchi fuqaro manfaatini ifoda etadi; referendum kabi xalq irodasining to'g'ridan-to'g'ri "
       "ifodasi. Davlat organlari ikki yo'l bilan shakllanadi: saylov va tayinlash. Saylovlar parlament qaysi siyosiy kuchlardan "
       "tuzilishini aniqlaydi va hokimiyat masalasini kuch bilan hal etishni butunlay inkor etadi.",
       "Выборы выражают интересы членов общества и гражданина-избирателя; это, как и референдум, прямое выражение воли народа. Органы "
       "власти формируются двумя путями: выборами и назначением. Выборы определяют, из каких политических сил состоит парламент, и "
       "полностью исключают решение вопроса о власти силой.",
       "An election expresses the interests of society and of the citizen who votes; like a referendum, it is the direct voice of the "
       "people. State bodies are formed in two ways: by election and by appointment. Elections decide which political forces make up "
       "parliament and rule out settling the question of power by force.")),
    (L("BMT hujjatlari", "Документы ООН", "UN documents"),
     L("Inson huquqlari umumjahon deklaratsiyasi (1948), 21-modda: \"Xalq irodasi hokimiyatning asosi bo'lmog'i lozim; bu iroda davriy va "
       "soxtalashtirilmagan, umumiy va teng saylov huquqi asosida yashirin ovoz berish orqali o'tkaziladigan saylovlarda o'z aksini "
       "topishi lozim\". Fuqarolik va siyosiy huquqlar to'g'risidagi xalqaro pakt (1966), 25-modda: har bir fuqaro kamsitishsiz saylash "
       "va saylanish huquqiga ega.",
       "Всеобщая декларация прав человека (1948), статья 21: «Воля народа должна быть основой власти; эта воля должна находить себе "
       "выражение в периодических и нефальсифицированных выборах при всеобщем и равном избирательном праве путём тайного "
       "голосования». Международный пакт о гражданских и политических правах (1966), статья 25: каждый гражданин без дискриминации "
       "вправе избирать и быть избранным.",
       "The Universal Declaration of Human Rights (1948), article 21: \"The will of the people shall be the basis of the authority of "
       "government; this will shall be expressed in periodic and genuine elections which shall be by universal and equal suffrage and "
       "shall be held by secret vote\". The International Covenant on Civil and Political Rights (1966), article 25: every citizen may "
       "vote and be elected without discrimination.")),
    (L("Xotin-qizlarning teng huquqi", "Равные права женщин", "Women's equal rights"),
     L("BMTning \"Xotin-qizlarning siyosiy huquqlari to'g'risida\"gi Konvensiyasi (1952 yil 20 dekabr; O'zbekiston 1997 yil 30 avgustda "
       "qo'shilgan): ayollar barcha saylovlarda erkaklar bilan teng ovoz berish va saylanish huquqiga ega. \"Xotin-qizlar huquqlari "
       "kamsitilishining barcha shakllariga barham berish to'g'risida\"gi Konvensiya (1979 yil 18 dekabr; O'zbekiston 1995 yil 6 mayda "
       "qo'shilgan), 7-modda ham shuni talab qiladi.",
       "Конвенция ООН о политических правах женщин (20 декабря 1952 года; Узбекистан присоединился 30 августа 1997 года): женщины "
       "наравне с мужчинами вправе голосовать и быть избранными на всех выборах. Того же требует статья 7 Конвенции о ликвидации всех "
       "форм дискриминации в отношении женщин (18 декабря 1979 года; Узбекистан присоединился 6 мая 1995 года).",
       "The UN Convention on the Political Rights of Women (20 December 1952; Uzbekistan joined on 30 August 1997): women may vote and "
       "be elected in all elections on equal terms with men. Article 7 of the Convention on the Elimination of All Forms of "
       "Discrimination against Women (18 December 1979; Uzbekistan joined on 6 May 1995) requires the same.")),
    (L("Yevropa va MDH standartlari", "Стандарты Европы и СНГ", "European and CIS standards"),
     L("Parlamentlararo ittifoq (145 davlat parlamenti, O'zbekiston ham a'zo) 1994 yilda \"Erkin va adolatli saylov prinsiplari "
       "to'g'risidagi deklaratsiya\"ni qabul qildi. YeXHTning Kopengagen hujjati (1990) saylov prinsiplarini yetti so'zda ifodalaydi: "
       "universallik, tenglik, erkinlik, adolatlilik, yashirinlik, ochiqlik, hisobdorlik. \"Yangi Yevropa uchun Parij Xartiyasi\" - 1990 "
       "yil 19-21 noyabr. MDH saylov standartlari to'g'risidagi Konvensiya - 2002 yil 7 oktabr, Kishinyov.",
       "Межпарламентский союз (парламенты 145 государств, в том числе Узбекистана) в 1994 году принял «Декларацию о критериях свободных "
       "и справедливых выборов». Копенгагенский документ ОБСЕ (1990) выражает принципы выборов семью словами: всеобщность, равенство, "
       "свобода, справедливость, тайна, открытость, подотчётность. «Парижская хартия для новой Европы» — 19–21 ноября 1990 года. "
       "Конвенция СНГ о стандартах выборов — 7 октября 2002 года, Кишинёв.",
       "The Inter-Parliamentary Union (the parliaments of 145 states, Uzbekistan among them) adopted the \"Declaration on Criteria for "
       "Free and Fair Elections\" in 1994. The OSCE Copenhagen Document (1990) puts the principles of elections in seven words: "
       "universality, equality, freedom, fairness, secrecy, openness and accountability. The Charter of Paris for a New Europe: 19-21 "
       "November 1990. The CIS Convention on election standards: 7 October 2002, Chisinau.")),
    (L("O'zbekistondagi saylov tamoyillari", "Принципы выборов в Узбекистане", "Election principles in Uzbekistan"),
     L("Umumiy: belgilangan yoshga to'lgan har bir fuqaro kelib chiqishi, mulki, irqi, millati, jinsi, tili, diniga qaramay saylaydi va "
       "saylanadi. Teng: har bir saylovchi bitta ovozga ega, okruglar saylovchilar soni bo'yicha teng tuziladi. To'g'ridan-to'g'ri: "
       "deputatlar fuqarolar tomonidan bevosita saylanadi. Yashirin: ovoz berish xonasida saylovchidan boshqa hech kim bo'lmaydi. "
       "Ishtirok erkin va ixtiyoriy; saylov komissiyalari ochiq va oshkora ishlaydi.",
       "Всеобщие: каждый гражданин, достигший установленного возраста, избирает и избирается независимо от происхождения, имущества, "
       "расы, национальности, пола, языка, религии. Равные: у каждого избирателя один голос, округа равны по числу избирателей. Прямые: "
       "депутатов избирают сами граждане. Тайные: в кабине для голосования нет никого, кроме избирателя. Участие свободное и "
       "добровольное; избирательные комиссии работают открыто и гласно.",
       "Universal: every citizen of the set age votes and may be elected, whatever their origin, property, race, nationality, sex, "
       "language or religion. Equal: one voter, one vote; districts have equal numbers of voters. Direct: citizens elect the deputies "
       "themselves. Secret: nobody but the voter is in the booth. Taking part is free and voluntary; the election commissions work "
       "openly and publicly.")),
    (L("Konstitutsiya va saylov qonunlari", "Конституция и законы о выборах", "The Constitution and the election laws"),
     L("Konstitutsiya 1992 yil 8 dekabrda qabul qilindi: 7-modda - \"Xalq davlat hokimiyatining birdan-bir manbaidir\"; 32-modda - "
       "fuqarolar davlat ishlarini bevosita va vakillari orqali boshqaradi; 77-modda - saylovlar ko'ppartiyaviylik asosida. Qonunlar: "
       "Prezident saylovi (1991 yil 18 noyabr), Oliy Majlisga saylov (1993 yil 28 dekabr), mahalliy Kengashlarga saylov va saylov "
       "huquqlarining kafolatlari (1994 yil 5 may), Markaziy saylov komissiyasi (1998 yil 30 aprel).",
       "Конституция принята 8 декабря 1992 года: статья 7 — «Народ является единственным источником государственной власти»; статья 32 "
       "— граждане участвуют в управлении непосредственно и через представителей; статья 77 — выборы на многопартийной основе. Законы: "
       "о выборах Президента (18 ноября 1991), о выборах в Олий Мажлис (28 декабря 1993), о выборах в местные Кенгаши и о гарантиях "
       "избирательных прав (5 мая 1994), о Центральной избирательной комиссии (30 апреля 1998).",
       "The Constitution was adopted on 8 December 1992: article 7, \"The people are the only source of state power\"; article 32, "
       "citizens take part in governing directly and through representatives; article 77, elections are multi-party. Laws: on electing "
       "the President (18 November 1991), on elections to the Oliy Majlis (28 December 1993), on elections to local councils and on "
       "guarantees of voting rights (5 May 1994), on the Central Election Commission (30 April 1998).")),
    (L("Bosqichlar: 1991-2009", "Этапы: 1991–2009", "Stages: 1991-2009"),
     L("1-bosqich (1991-1995): Konstitutsiya, Prezident saylovi, bir palatali Oliy Majlis ko'ppartiyaviylik asosida. 1999 yilgi "
       "parlament saylovida fuqarolar ikkinchi marta bir necha nomzod orasidan tanladi. 2000-2009: ikki palatali parlamentga o'tish; "
       "2003 yil 29 avgustda saylov qonunlari yangi tahrirda; partiyalar nomzodlarida xotin-qizlar uchun kvota; 2004 yil 30 aprel - "
       "\"Siyosiy partiyalarni moliyalashtirish to'g'risida\"gi qonun.",
       "Этап 1 (1991–1995): Конституция, выборы Президента, однопалатный Олий Мажлис на многопартийной основе. На выборах 1999 года "
       "граждане второй раз выбирали из нескольких кандидатов. 2000–2009: переход к двухпалатному парламенту; 29 августа 2003 года — "
       "законы о выборах в новой редакции; квота для женщин среди кандидатов партий; 30 апреля 2004 года — Закон о финансировании "
       "политических партий.",
       "Stage 1 (1991-1995): the Constitution, the presidential election, a one-chamber Oliy Majlis elected on a multi-party basis. In "
       "the 1999 parliamentary election citizens chose between several candidates for the second time. 2000-2009: the move to a "
       "two-chamber parliament; on 29 August 2003 the election laws were adopted in a new version; a quota for women among party "
       "candidates; 30 April 2004, the Law on financing political parties.")),
    (L("120 dan 150 ga; 2010 yildan keyin", "От 120 к 150; после 2010 года", "From 120 to 150; after 2010"),
     L("2008 yil 19 noyabrdagi qonun Qonunchilik palatasidagi o'rinlarni 120 tadan 150 taga oshirdi: 135 o'rin - siyosiy partiyalardan bir "
       "mandatli okruglarda, 15 o'rin - O'zbekiston ekologik harakatidan. Saylovchilarning tashabbuskor guruhlaridan nomzod ko'rsatish bekor "
       "qilindi, ishonchli vakillar 5 tadan 10 taga oshdi. 2010 yil 12 noyabrda \"Demokratik islohotlarni yanada chuqurlashtirish va "
       "fuqarolik jamiyatini rivojlantirish konsepsiyasi\" e'lon qilindi; uning asosidagi qonun 2012 yil 20 dekabrda e'lon qilindi. "
       "(Ma'ruzadan tashqari: 2019 yilgi Saylov kodeksi bilan ekologik harakatning 15 o'rni bekor qilindi va 150 deputatning hammasi "
       "saylanadi.)",
       "Закон от 19 ноября 2008 года увеличил число мест в Законодательной палате со 120 до 150: 135 мест — от политических партий в "
       "одномандатных округах, 15 — от Экологического движения Узбекистана. Выдвижение кандидатов инициативными группами избирателей "
       "отменено, доверенных лиц стало 10 вместо 5. 12 ноября 2010 года объявлена «Концепция дальнейшего углубления демократических "
       "реформ и формирования гражданского общества»; закон на её основе опубликован 20 декабря 2012 года. (Вне лекции: Избирательный "
       "кодекс 2019 года отменил 15 мест экологического движения, все 150 депутатов избираются.)",
       "A law of 19 November 2008 raised the seats in the Legislative Chamber from 120 to 150: 135 for political parties in "
       "single-member districts and 15 for the Ecological Movement of Uzbekistan. Nominations by voters' initiative groups were "
       "abolished and the number of agents rose from 5 to 10. On 12 November 2010 the \"Concept of further deepening democratic reforms "
       "and building civil society\" was announced; the law based on it was published on 20 December 2012. (Beyond the lecture: the "
       "2019 Electoral Code ended the 15 Ecological Movement seats; all 150 deputies are elected.)")),
  ],
  # one scene (owner, 2026-12-23): the vote seen through the voter's eyes, from the polling station to the chamber's seats.
  # The steps follow the principles of the lecture (universal, secret, equal and direct, open) and the three levels of commissions.
  sc=[dict(k='sch', nodes=[], links=[], seats=150, st=[
        ST(L("Saylov kuni", "День выборов", "Election day"), L("Saylovchi saylov uchastkasiga keladi. 18 yoshga to'lgan har bir fuqaro ovoz beradi: kelib chiqishi, mulki, jinsi, tili, dinidan qat'i nazar (umumiy saylov).",
           "Избиратель приходит на участок. Голосует каждый гражданин, достигший 18 лет, независимо от происхождения, имущества, пола, языка, религии (всеобщие выборы).",
           "The voter comes to the polling station. Every citizen of 18 or over votes, whatever their origin, property, sex, language or religion (universal suffrage)."), ph='arrive'),
        ST(L("Ro'yxat va byulleten", "Список и бюллетень", "The list and the ballot"), L("Uchastka komissiyasi a'zosi pasportni saylovchilar ro'yxatidan topadi va bitta byulleten beradi.",
           "Член участковой комиссии находит паспорт в списке избирателей и выдаёт один бюллетень.", "A member of the precinct commission finds the passport in the list of voters and hands over one ballot."), ph='desk'),
        ST(L("Yashirin kabina", "Тайная кабина", "The secret booth"), L("Kabinada saylovchidan boshqa hech kim bo'lmaydi: tanlovni hech kim ko'rmaydi va nazorat qilmaydi (yashirin ovoz berish).",
           "В кабине никого, кроме избирателя: выбор никто не видит и не контролирует (тайное голосование).", "Nobody but the voter is in the booth: nobody sees or controls the choice (the secret ballot)."), ph='booth'),
        ST(L("Bir saylovchi - bir ovoz", "Один избиратель — один голос", "One voter, one vote"), L("Byulleten saylov qutisiga tushadi. Har kimning ovozi teng va to'g'ridan-to'g'ri nomzodga beriladi.",
           "Бюллетень опускается в урну. Голос каждого равен и отдаётся прямо за кандидата.", "The ballot goes into the box. Every vote is equal and goes straight to the candidate."), ph='box'),
        ST(L("Ovozlarni sanash", "Подсчёт голосов", "Counting the votes"), L("Uchastka yopilgach, komissiya qutini ochadi va ovozlarni kuzatuvchilar oldida ochiq sanaydi.",
           "После закрытия участка комиссия вскрывает урну и открыто считает голоса при наблюдателях.", "When the station closes, the commission opens the box and counts the votes openly, with observers watching."), ph='count'),
        ST(L("Bayonnoma yo'lga chiqadi", "Протокол в пути", "The protocol travels"), L("Natijalar bayonnomasi uchastkadan okrug saylov komissiyasiga, undan Markaziy saylov komissiyasiga boradi.",
           "Протокол с итогами идёт от участка в окружную избирательную комиссию, оттуда в Центральную.", "The protocol of results goes from the precinct to the district election commission, then to the Central one."), ph='route'),
        ST(L("Natija e'lon qilinadi", "Итоги объявлены", "The result is announced"), L("Markaziy saylov komissiyasi yakunlarni rasmiy e'lon qiladi.",
           "ЦИК официально объявляет итоги.", "The Central Election Commission announces the results officially."), ph='cec'),
        ST(L("2004: 120 o'rinli Qonunchilik palatasi", "2004: Законодательная палата на 120 мест", "2004: a 120-seat Legislative Chamber"),
           L("Ikki palatali parlamentning quyi palatasi: 120 hududiy saylov okrugi, har biridan bitta deputat.", "Нижняя палата двухпалатного парламента: 120 территориальных округов, от каждого один депутат.",
             "The lower chamber of the two-chamber parliament: 120 territorial districts, one deputy each."),
           g=[(120, '#1d6fa5', L("Okruglardan saylangan deputatlar", "Депутаты от округов", "Deputies from districts"))]),
        ST(L("2008: 150 o'rin", "2008: 150 мест", "2008: 150 seats"), L("19 noyabr 2008 yildagi qonun: o'rinlar 120 dan 150 ga oshdi.",
             "Закон от 19 ноября 2008 года: мест стало 150 вместо 120.", "The law of 19 November 2008: 150 seats instead of 120."),
           g=[(135, '#1d6fa5', L("Siyosiy partiyalar: 135", "Политические партии: 135", "Political parties: 135")), (15, '#3a7d44', L("Ekologik harakat: 15", "Экологическое движение: 15", "Ecological Movement: 15"))]),
        ST(L("2019: hammasi saylanadi", "2019: все избираются", "2019: all are elected"), L("Ma'ruzadan tashqari (Saylov kodeksi, 2019): 150 deputatning barchasi saylovchilar tomonidan saylanadi.",
             "Вне лекции (Избирательный кодекс, 2019): все 150 депутатов избираются избирателями.", "Beyond the lecture (Electoral Code, 2019): all 150 deputies are elected by voters."),
           g=[(150, '#1d6fa5', L("Saylangan deputatlar: 150", "Избранные депутаты: 150", "Elected deputies: 150"))]),
      ])],
  quiz=[
    Q(L("Inson huquqlari umumjahon deklaratsiyasiga ko'ra, hokimiyat asosida nima turishi kerak?", "Что, по Всеобщей декларации прав человека, должно лежать в основе власти?", "Under the Universal Declaration of Human Rights, what is the basis of government authority?"),
      [L("Xalq irodasi, davriy va haqiqiy saylovlarda ifoda etilgan", "Воля народа, выраженная на периодических и подлинных выборах", "The will of the people, expressed in periodic and genuine elections"),
       L("Hukmdorning merosi", "Наследственное право правителя", "The ruler's inheritance"),
       L("Armiyaning kuchi", "Сила армии", "The army's strength"),
       L("Boylik", "Богатство", "Wealth")], 0,
      L("Deklaratsiya: saylov umumiy, teng huquqli va yashirin ovoz berish orqali bo'ladi.", "Выборы всеобщие, равные, тайным голосованием.", "Elections are universal, equal and by secret vote.")),
    Q(L("2008 yilgi qonun Qonunchilik palatasidagi o'rinlar qanday taqsimlanishini belgiladi?", "Как закон 2008 г. распределил места в Законодательной палате?", "How did the 2008 law divide the seats of the Legislative Chamber?"),
      [L("Ko'pchilik o'rinlar siyosiy partiyalarga, bir qismi O'zbekiston Ekologik harakatiga", "Большая часть — партиям, часть — Экологическому движению", "Most to political parties, some to the Ecological Movement of Uzbekistan"),
       L("Hammasi prezident tomonidan tayinlanadi", "Все назначаются президентом", "All appointed by the President"),
       L("Faqat mustaqil nomzodlarga", "Только независимым кандидатам", "Only to independents"),
       L("Viloyatlar bo'yicha teng", "Поровну по областям", "Equally by region")], 0,
      L("Partiyalar bir mandatli okruglarda, qolgan o'rinlar Ekologik harakatga; 2019 yilda bu tartib bekor qilindi.", "Партии по округам, остальные — Экодвижению; в 2019 г. отменено.", "Parties in single-member districts, the rest to the Ecological Movement; ended in 2019.")),
    Q(L("Konstitutsiyaning 7-moddasi nimani belgilaydi?", "Что устанавливает статья 7 Конституции?", "What does article 7 of the Constitution state?"),
      [L("Xalq davlat hokimiyatining yagona manbaidir", "Народ — единственный источник государственной власти", "The people are the only source of state power"),
       L("Prezident umrbod saylanadi", "Президент избирается пожизненно", "The President is elected for life"),
       L("Faqat bitta partiya bo'ladi", "Только одна партия", "There is only one party"),
       L("Saylovlar ixtiyoriy emas", "Выборы обязательны", "Voting is compulsory")], 0,
      L("77-modda esa saylovlar ko'ppartiyaviyligini belgilaydi.", "А статья 77 — многопартийность выборов.", "Article 77 makes elections multi-party.")),
    Q(L("Kopengagen hujjati saylov tamoyillariga nimani kiritadi?", "Что включает Копенгагенский документ в принципы выборов?", "Which belong to the Copenhagen Document's principles of elections?"),
      [L("Umumiylik, tenglik, erkinlik, adolat, yashirinlik, ochiqlik va hisobdorlik", "Всеобщность, равенство, свобода, справедливость, тайна, открытость, подотчётность", "Universality, equality, freedom, fairness, secrecy, openness and accountability"),
       L("Majburiylik va meros", "Обязательность и наследование", "Compulsion and inheritance"),
       L("Faqat tezlik", "Только быстрота", "Speed only"),
       L("Mulk senzi", "Имущественный ценз", "A property qualification")], 0,
      L("YeXHT Kopengagen hujjati saylov tamoyillarini yetti so'zda ifodalaydi.", "Документ ОБСЕ выражает принципы в семи словах.", "The OSCE document puts them in seven words.")),
  ])

# ------------------------------------------------------------------------------------------------ 6
T(id='yot6', ic='🏭',
  t=L("Ijtimoiy-iqtisodiy islohotlar", "Социально-экономические реформы", "Social and economic reforms"),
  why=L("Mustaqillikdan keyin O'zbekiston markazga qaram, bir yoqlama (asosan paxta) iqtisodiyotdan bozor iqtisodiyotiga o'tdi. "
        "Mavzu shu yo'lning tamoyillari, xususiylashtirish, agrar islohot, milliy valyuta, yoqilg'i va don mustaqilligi hamda "
        "yangi sanoat tarmoqlari (avtomobilsozlik, gaz-kimyo, yengil sanoat) haqida - ma'ruzadagi raqamlar bilan.",
        "После независимости Узбекистан перешёл от одностороннего (в основном хлопкового) хозяйства, зависимого от центра, к "
        "рыночной экономике. Тема — о принципах этого пути, приватизации, аграрной реформе, национальной валюте, топливной и зерновой "
        "независимости и новых отраслях (автомобилестроение, газохимия, лёгкая промышленность) — с цифрами из лекции.",
        "After independence Uzbekistan moved from a one-sided economy (mostly cotton) that depended on the centre to a market economy. "
        "This topic covers the principles of that path, privatisation, land reform, the national currency, independence in fuel and "
        "grain, and the new industries (cars, gas chemistry, light industry), with the lecture's figures."),
  th=[
    (L("Meros va tanlangan yo'l", "Наследие и выбранный путь", "The legacy and the chosen path"),
     L("Ma'ruzaga ko'ra, sovet davrida O'zbekiston \"bir yoqlama iqtisodiyotga - markazga butunlay qaram\" yarim mustamlaka edi. "
       "Mustaqillik yer, yer osti boyliklari, suv va barcha korxonalarni respublika tasarrufiga berdi. Bozorga o'tishning o'ziga xos "
       "yo'li I. Karimovning \"O'zbekiston - bozor munosabatlariga o'tishning o'ziga xos yo'li\" asarida besh tamoyil sifatida "
       "bayon etilgan; unda xalqaro tajriba va meros qolgan muammolar hisobga olingan.",
       "По лекции, в советское время Узбекистан был полуколонией с «односторонней экономикой, полностью зависимой от центра». "
       "Независимость передала земли, недра, воду и все предприятия в ведение республики. Собственный путь перехода к рынку изложен "
       "в книге И. Каримова «Узбекистан — собственный путь перехода к рыночным отношениям» как пять принципов; в нём учтены мировой "
       "опыт и унаследованные проблемы.",
       "According to the lecture, in Soviet times Uzbekistan was a semi-colony with \"a one-sided economy wholly dependent on the "
       "centre\". Independence placed the land, minerals, water and all enterprises under the republic. Its own path to the market "
       "was set out in I. Karimov's book \"Uzbekistan: its own path of transition to market relations\" as five principles, taking "
       "account of world experience and the problems inherited.")),
    (L("Strategik maqsadlar va qonunlar", "Стратегические цели и законы", "Strategic aims and laws"),
     L("Maqsadlar: ko'p ukladli iqtisodiyot, xususiy mulkni davlat himoyasi, korxona va fuqarolarga iqtisodiy erkinlik, tarkibiy "
       "o'zgarishlar va raqobatbardosh mahsulot, jahon iqtisodiyotiga qo'shilish, yangicha iqtisodiy fikrlash. Iqtisodiyotga oid 100 "
       "dan ortiq qonun qabul qilindi: mulkchilik va xususiylashtirish, tadbirkorlik, fermer va dehqon xo'jaligi, banklar, birjalar, "
       "soliq, monopoliyani cheklash, bankrotlik, tashqi iqtisodiy faoliyat va chet el investitsiyalari haqida.",
       "Цели: многоукладная экономика, государственная защита частной собственности, экономическая свобода предприятиям и гражданам, "
       "структурные изменения и конкурентоспособная продукция, вхождение в мировую экономику, новое экономическое мышление. Принято "
       "более 100 экономических законов: о собственности и приватизации, предпринимательстве, фермерских и дехканских хозяйствах, "
       "банках, биржах, налогах, ограничении монополий, банкротстве, внешнеэкономической деятельности и иностранных инвестициях.",
       "The aims: an economy with many forms of ownership, state protection of private property, economic freedom for firms and "
       "citizens, structural change and competitive goods, joining the world economy, and new economic thinking. More than 100 "
       "economic laws were passed: on property and privatisation, enterprise, private and household farms, banks, exchanges, taxes, "
       "limiting monopolies, bankruptcy, foreign trade and foreign investment.")),
    (L("Xususiylashtirish", "Приватизация", "Privatisation"),
     L("Asos - 1991 yil 18 noyabrdagi \"Mulkni davlat tasarrufidan chiqarish va xususiylashtirish to'g'risida\"gi qonun. \"Kichik "
       "xususiylashtirish\" (uy-joy, savdo, xizmat) 1994 yilda tugadi: bir milliondan ortiq kvartira - davlat uy-joy fondining 95 "
       "foizdan ortig'i fuqarolar mulkiga o'tdi; urush faxriylari, o'qituvchilar, shifokorlar, olimlarga bepul berildi. 1994 yil "
       "oxirigacha 54 mingga yaqin korxona va obyekt davlat tasarrufidan chiqarildi. 1994 yil 21 yanvar va 16 mart farmonlaridan "
       "so'ng o'rta va yirik korxonalar aksiyadorlik jamiyatlariga aylana boshladi.",
       "Основа — закон от 18 ноября 1991 года «О разгосударствлении и приватизации». «Малая приватизация» (жильё, торговля, услуги) "
       "завершилась в 1994 году: более миллиона квартир — свыше 95% государственного жилого фонда — стали собственностью граждан; "
       "ветеранам войны, учителям, врачам, учёным — бесплатно. До конца 1994 года разгосударствлено около 54 тысяч предприятий и "
       "объектов. После указов 21 января и 16 марта 1994 года средние и крупные предприятия стали преобразовываться в акционерные "
       "общества.",
       "The basis was the law of 18 November 1991 \"On denationalisation and privatisation\". \"Small privatisation\" (housing, shops, "
       "services) ended in 1994: over a million flats, more than 95% of the state housing stock, became citizens' property; war "
       "veterans, teachers, doctors and scientists got them free. By the end of 1994 about 54 thousand enterprises and sites had left "
       "state hands. After the decrees of 21 January and 16 March 1994, medium and large firms began to become joint-stock "
       "companies.")),
    (L("Kichik biznes va qishloq", "Малый бизнес и село", "Small business and the village"),
     L("Kichik va xususiy tadbirkorlikning YaIMdagi ulushi: 1991 - 1,5%, 1999 - 12,6%, 2004 - 35,6%. Agrar islohotga ustuvorlik "
       "berildi (aholining 62 foizi qishloqda): sovxoz va kolxozlar avval jamoa xo'jaliklariga, so'ng shirkatlarga aylandi; 2004 yilda "
       "fermer xo'jaliklari 85,5 mingdan oshdi. Dehqon xo'jaliklari 2003 yilda go'shtning 93,7%, sutning 95,9%, kartoshkaning 90% "
       "ini yetishtirdi. Tomorqa uchun qo'shimcha 550 ming gektar sug'oriladigan yer berildi.",
       "Доля малого и частного предпринимательства в ВВП: 1991 — 1,5%, 1999 — 12,6%, 2004 — 35,6%. Аграрной реформе дан приоритет "
       "(62% населения живёт на селе): совхозы и колхозы стали сначала коллективными хозяйствами, затем ширкатами; в 2004 году "
       "фермерских хозяйств стало больше 85,5 тысячи. Дехканские хозяйства в 2003 году дали 93,7% мяса, 95,9% молока, 90% картофеля. "
       "Под приусадебные участки выделено ещё 550 тысяч гектаров орошаемой земли.",
       "The share of small and private business in GDP: 1991, 1.5%; 1999, 12.6%; 2004, 35.6%. Land reform came first (62% of the "
       "people live in villages): state and collective farms became first collective enterprises, then shirkat cooperatives; in 2004 "
       "there were over 85.5 thousand private farms. In 2003 household (dehqon) farms produced 93.7% of the meat, 95.9% of the milk "
       "and 90% of the potatoes. Another 550 thousand hectares of irrigated land were given for household plots.")),
    (L("Bozor infratuzilmasi va so'm", "Рыночная инфраструктура и сум", "Market infrastructure and the som"),
     L("Narxlar birinchi bosqichdayoq erkinlashtirildi; 1992 yil avgustda \"Monopol faoliyatni cheklash to'g'risida\"gi qonun "
       "kuchga kirdi. 58 ta tovar-xomashyo birjasi, 24 biznes-inkubator, 496 auditorlik va konsalting firmasi tuzildi; 2002 yilda 37 "
       "bank (13 tasi xususiy) ishladi; har tumanda mehnat birjasi ochildi. 1994 yil 1 iyuldan milliy valyuta - so'm muomalaga "
       "kiritildi: \"o'z milliy valyutasiga ega bo'lmagan davlat chinakam mustaqil bo'la olmaydi\". 2003 yil 15 oktabrdan so'm "
       "joriy operatsiyalar bo'yicha erkin almashadigan bo'ldi.",
       "Цены отпущены уже на первом этапе; в августе 1992 года вступил в силу закон «Об ограничении монополистической деятельности». "
       "Созданы 58 товарно-сырьевых бирж, 24 бизнес-инкубатора, 496 аудиторских и консалтинговых фирм; в 2002 году работали 37 банков "
       "(13 частных); в каждом районе открыта биржа труда. С 1 июля 1994 года в обращение введена национальная валюта — сум: "
       "«государство без своей национальной валюты не может быть по-настоящему независимым». С 15 октября 2003 года сум стал "
       "конвертируемым по текущим операциям.",
       "Prices were freed in the very first stage; in August 1992 the law \"On limiting monopoly activity\" came into force. 58 "
       "commodity exchanges, 24 business incubators and 496 audit and consulting firms were set up; in 2002, 37 banks worked (13 "
       "private); every district opened a labour exchange. On 1 July 1994 the national currency, the som, was introduced: \"a state "
       "without its own currency cannot be truly independent\". From 15 October 2003 the som became convertible for current "
       "transactions.")),
    (L("Yoqilg'i mustaqilligi", "Топливная независимость", "Independence in fuel"),
     L("90-yillar boshida chetdan qariyb 6 mln tonna neft mahsuloti keltirilar, buning uchun 600 ming tonna paxta tolasi berilardi. "
       "Zaxira - qariyb 2 trln kub metr gaz va 160 dan ortiq neft koni. Ko'kdumaloq kompressor stansiyasi va Buxoro neftni qayta "
       "ishlash zavodi qurildi; 1996 yilga kelib neft mahsulotlari importi to'xtadi. Neft (kondensat bilan): 1991 - 2,9 mln t, 2000 "
       "- 7,5 mln t dan ortiq; gaz: 41,8 dan 56,4 mlrd kub metrga.",
       "В начале 90-х ввозилось около 6 млн тонн нефтепродуктов, за них отдавали 600 тысяч тонн хлопкового волокна. Запасы — около 2 "
       "трлн кубометров газа и более 160 месторождений нефти. Построены Кокдумалакская компрессорная станция и Бухарский НПЗ; к 1996 "
       "году импорт нефтепродуктов прекратился. Нефть (с конденсатом): 1991 — 2,9 млн т, 2000 — более 7,5 млн т; газ: с 41,8 до 56,4 "
       "млрд кубометров.",
       "In the early 1990s about 6 million tonnes of oil products were imported, paid for with 600 thousand tonnes of cotton fibre. "
       "The reserves: about 2 trillion cubic metres of gas and over 160 oil fields. The Kokdumalak compressor station and the Bukhara "
       "refinery were built; by 1996 oil-product imports stopped. Oil (with condensate): 2.9 million t in 1991, over 7.5 million t in "
       "2000; gas: from 41.8 to 56.4 billion cubic metres.")),
    (L("Yangi sanoat", "Новая промышленность", "New industry"),
     L("1992 yilda Janubiy Koreya bilan kelishuv, 1993-1996 yillarda Asakada \"O'zDEUavto\" zavodi qurildi (Damas, Tico, Nexia; "
       "keyin Matiz, Lacetti): O'zbekiston avtomobil ishlab chiqaruvchi 28-mamlakat bo'ldi. Samarqandda \"SamKochAvto\" avtobus va yuk "
       "mashinalari zavodi. Sho'rtan gaz-kimyo majmuasi (AQShning ABB Lummus Global kompaniyasi bilan; 1997-2001; 2001 yil dekabrda "
       "ishga tushdi) yiliga 125 ming t polietilen beradi. Paxta tolasini qayta ishlash 1991 da 12%, 2004 da 28%. \"Zarafshon-Nyumont\", "
       "Qo'ng'irot soda zavodi, Quvasoy kvars zavodi ham qurildi.",
       "В 1992 году — соглашение с Южной Кореей, в 1993–1996 годах в Асаке построен завод «УзДЭУавто» (Damas, Tico, Nexia; затем "
       "Matiz, Lacetti): Узбекистан стал 28-й страной — производителем автомобилей. В Самарканде — завод автобусов и грузовиков "
       "«СамКочАвто». Шуртанский газохимический комплекс (с американской ABB Lummus Global; 1997–2001; пущен в декабре 2001 года) "
       "даёт 125 тысяч т полиэтилена в год. Переработка хлопкового волокна: 1991 — 12%, 2004 — 28%. Построены также «Зарафшан-Ньюмонт», "
       "Кунградский содовый завод, Кувасайский кварцевый завод.",
       "In 1992 came an agreement with South Korea, and in 1993-1996 the UzDaewooAuto plant was built in Asaka (Damas, Tico, Nexia; "
       "later Matiz, Lacetti): Uzbekistan became the world's 28th car-making country. Samarkand got the SamKochAvto bus and truck "
       "plant. The Shurtan gas-chemical complex (with the US firm ABB Lummus Global; 1997-2001; opened December 2001) makes 125 "
       "thousand tonnes of polyethylene a year. Cotton fibre processed at home: 12% in 1991, 28% in 2004. Zarafshan-Newmont, the "
       "Kungrad soda plant and the Kuvasay quartz plant were also built.")),
    (L("Don mustaqilligi va o'sish", "Зерновая независимость и рост", "Grain independence and growth"),
     L("Paxta maydonlari qisqartirilib, don ulushi 1991 da 18,8%, 2000 da 42% bo'ldi. Don: 1991 - 1,9 mln t (bug'doy 609,5 ming t), "
       "2003 - 6,1 mln t (bug'doy 5,4 mln t): g'alla mustaqilligiga erishildi. Sanoat 1990 yil darajasidan 1992 da 94,7% gacha tushdi, "
       "1995 yilda barqarorlik, 1996 dan o'sish; 2001 yilda YaIM birinchi bor 1991 yil darajasidan oshdi (103%). Ma'ruza bu "
       "raqamlarni 2004 yilgacha keltiradi.",
       "Площади хлопка сокращены, доля зерновых: 1991 — 18,8%, 2000 — 42%. Зерно: 1991 — 1,9 млн т (пшеница 609,5 тыс. т), 2003 — 6,1 "
       "млн т (пшеница 5,4 млн т): достигнута зерновая независимость. Промышленность упала от уровня 1990 года до 94,7% в 1992-м, в "
       "1995-м — стабилизация, с 1996-го — рост; в 2001 году ВВП впервые превысил уровень 1991 года (103%). Лекция даёт эти цифры до "
       "2004 года.",
       "Cotton land was cut and grain's share rose from 18.8% in 1991 to 42% in 2000. Grain: 1.9 million t in 1991 (wheat 609.5 "
       "thousand t), 6.1 million t in 2003 (wheat 5.4 million t): independence in grain was reached. Industry fell from the 1990 "
       "level to 94.7% in 1992, stabilised in 1995 and grew from 1996; in 2001 GDP first passed the 1991 level (103%). The lecture "
       "gives these figures up to 2004.")),
  ],
  sc=[TL([
        EV('1991.11.18', L("Xususiylashtirish qonuni", "Закон о приватизации", "The privatisation law"), L("Mulkni davlat tasarrufidan chiqarish boshlandi.",
           "Начато разгосударствление собственности.", "Denationalisation of property began."), '📜', '#1d6fa5'),
        EV('1992.08', L("Monopoliyaga qarshi qonun", "Антимонопольный закон", "The anti-monopoly law"), L("Raqobat muhiti uchun.",
           "Для конкурентной среды.", "For a competitive market."), '⚖️', '#7c5cff'),
        EV('1994', L("Kichik xususiylashtirish tugadi", "Малая приватизация завершена", "Small privatisation complete"), L("Uy-joy fondining 95 foizdan ortig'i fuqarolarga o'tdi.",
           "Более 95% жилого фонда перешло гражданам.", "Over 95% of housing went to citizens."), '🏠', '#13a58a'),
        EV('1994.07.01', L("So'm muomalada", "Сум в обращении", "The som is introduced"), L("Milliy valyuta - mustaqillik belgisi.",
           "Национальная валюта — признак независимости.", "A national currency, a mark of independence."), '💵', '#c9a227'),
        EV('1996', L("Neft mustaqilligi; Asakada avtomobillar", "Нефтяная независимость; автомобили в Асаке", "Oil independence; cars in Asaka"),
           L("Neft mahsulotlari importi to'xtadi; Asakadagi (Andijon viloyati) O'zDEUavto (1993-1996) 25,3 ming avtomobil chiqardi.", "Импорт нефтепродуктов прекращён; УзДЭУавто в Асаке (Андижанская область, 1993–1996) выпустил 25,3 тыс. машин.",
             "Oil-product imports stopped; UzDaewooAuto in Asaka (Andijan region, 1993-1996) made 25.3 thousand cars."), '🚗', '#e05d7b'),
        EV('2000', L("Samarqand: avtobuslar", "Самарканд: автобусы", "Samarkand: buses"), L("SamKochAvto: 2000 yilda 483 avtobus, 102 yuk mashinasi.",
           "СамКочАвто: в 2000 году 483 автобуса, 102 грузовика.", "SamKochAvto: 483 buses and 102 trucks in 2000."), '🚌', '#ff8a3d'),
        EV('2001.12', L("Sho'rtan gaz-kimyo majmuasi", "Шуртанский ГХК", "The Shurtan gas-chemical complex"), L("G'uzor tumani (Qashqadaryo): yiliga 125 ming t polietilen. Buxoroda neftni qayta ishlash zavodi ham ishlaydi.",
           "Гузарский район (Кашкадарья): 125 тыс. т полиэтилена в год. В Бухаре работает и НПЗ.", "Guzar district (Kashkadarya): 125 thousand t of polyethylene a year. Bukhara also has its refinery."), '🧪', '#ff8a3d'),
        EV('2003', L("G'alla mustaqilligi", "Зерновая независимость", "Independence in grain"), L("6,1 mln t don, shundan 5,4 mln t bug'doy (1991: 1,9 mln t va 609,5 ming t): 12 yilda don 3,2, bug'doy 8,9 marta ko'paydi (hisoblangan).",
           "6,1 млн т зерна, из них 5,4 млн т пшеницы (1991: 1,9 млн т и 609,5 тыс. т): за 12 лет зерна в 3,2, пшеницы в 8,9 раза больше (расчёт).", "6.1 million t of grain, 5.4 million t of it wheat (1991: 1.9 million t and 609.5 thousand t): in 12 years grain grew 3.2 and wheat 8.9 times (calculated)."), '🌾', '#3a7d44'),
        EV('2003.10.15', L("So'm konvertatsiyasi", "Конвертируемость сума", "The som convertible"), L("Joriy operatsiyalar bo'yicha.",
           "По текущим операциям.", "For current transactions."), '💱', '#c9a227'),
        # beyond the lecture (teacher to check): the first high-speed line, so the train of the scene becomes today's
        EV('2011.10.08', L("\"Afrosiyob\" tezyurar poyezdi", "Скоростной поезд «Афросиаб»", "The Afrosiyob high-speed train"),
           L("Ma'ruzadan tashqari: Toshkent - Samarqand yo'nalishida Talgo 250 poyezdlari, soatiga 250 km gacha.",
             "Вне лекции: поезда Talgo 250 на линии Ташкент — Самарканд, до 250 км/ч.",
             "Beyond the lecture: Talgo 250 trains on the Tashkent - Samarkand line, up to 250 km/h."), '🚄', '#1d6fa5'),
        # owner 2026-12-24: "where are the other reforms that happened and are still happening? Add the important ones". All beyond the
        # lecture, from the decrees and reports named in each text (teacher to check)
        EV('2017.09.05', L("Valyuta erkinlashtirildi", "Либерализация валюты", "The currency set free"),
           L("Ma'ruzadan tashqari: Prezidentning 2017 yil 2 sentabrdagi PF-5177-son Farmoni bilan 5 sentabrdan so'mni xorijiy valyutaga erkin almashtirish "
             "boshlandi: korxona va fuqarolar valyutani bankda bozor kursida sotib oladi va sotadi, \"qora bozor\" kursi bilan rasmiy kurs orasidagi farq yo'qoldi.",
             "Вне лекции: Указом Президента УП-5177 от 2 сентября 2017 года с 5 сентября введена свободная конвертация сума: предприятия и граждане "
             "покупают и продают валюту в банках по рыночному курсу, разрыв между «чёрным» и официальным курсом исчез.",
             "Beyond the lecture: by Presidential Decree PF-5177 of 2 September 2017, from 5 September the som could be freely exchanged: firms and "
             "citizens buy and sell currency at banks at the market rate, and the gap between the black-market and the official rate disappeared."), '💱', '#c9a227'),
        EV('2019.01.01', L("Yangi soliq siyosati", "Новая налоговая политика", "A new tax policy"),
           L("Ma'ruzadan tashqari: 2018 yil 29 iyundagi Soliq siyosatini takomillashtirish konsepsiyasi (PF-5468) bo'yicha 2019 yil 1 yanvardan jismoniy "
             "shaxslar daromad solig'i yagona 12 foiz stavkaga o'tdi, ish haqidan olinadigan to'lovlar kamaydi; 2020 yil 1 yanvardan yangi Soliq kodeksi amal qiladi.",
             "Вне лекции: по Концепции совершенствования налоговой политики от 29 июня 2018 года (УП-5468) с 1 января 2019 года налог на доходы физических "
             "лиц стал единым — 12%, нагрузка на зарплату снизилась; с 1 января 2020 года действует новый Налоговый кодекс.",
             "Beyond the lecture: under the Concept for improving tax policy of 29 June 2018 (PF-5468), from 1 January 2019 personal income tax became a "
             "single 12% rate and the charges on wages fell; a new Tax Code has been in force since 1 January 2020."), '🧾', '#7c5cff'),
        EV('2020.03.06', L("Paxta uchun davlat buyurtmasi bekor", "Отменён госзаказ на хлопок", "No more state orders for cotton"),
           L("Ma'ruzadan tashqari: 2020 yil 6 martdagi Prezident Farmoni bilan 2020 yil hosilidan paxta xomashyosi yetishtirishda davlat buyurtmasi va "
             "majburiy reja bekor qilindi: fermer va klasterlar paxtani bozor narxida sotadi (farmon raqamini o'qituvchi tekshirsin).",
             "Вне лекции: Указом Президента от 6 марта 2020 года с урожая 2020 года отменены государственный заказ и обязательный план на хлопок-сырец: "
             "фермеры и кластеры продают хлопок по рыночной цене (номер указа — проверить преподавателю).",
             "Beyond the lecture: by a Presidential Decree of 6 March 2020, from the 2020 harvest the state order and the compulsory plan for raw cotton "
             "were abolished: farmers and clusters sell cotton at the market price (the decree's number is for the teacher to check)."), '🌱', '#13a58a'),
        EV('2022.01.28', L("Taraqqiyot strategiyasi 2022-2026", "Стратегия развития 2022–2026", "The 2022-2026 Development Strategy"),
           L("Ma'ruzadan tashqari: Prezidentning 2022 yil 28 yanvardagi PF-60-son Farmoni bilan Yangi O'zbekistonning 2022-2026 yillarga mo'ljallangan "
             "Taraqqiyot strategiyasi qabul qilindi: yetti ustuvor yo'nalish va 100 maqsad, jumladan aholi jon boshiga daromadni oshirish va kambag'allikni qisqartirish.",
             "Вне лекции: Указом Президента УП-60 от 28 января 2022 года принята Стратегия развития Нового Узбекистана на 2022–2026 годы: семь "
             "приоритетных направлений и 100 целей, в том числе рост доходов на душу населения и сокращение бедности.",
             "Beyond the lecture: by Presidential Decree PF-60 of 28 January 2022 the Development Strategy of New Uzbekistan for 2022-2026 was adopted: "
             "seven priority areas and 100 goals, among them higher income per person and less poverty."), '🧭', '#1d6fa5'),
        EV('2022.03.01', L("Paxtada majburiy mehnat yo'q", "Хлопок без принудительного труда", "Cotton without forced labour"),
           L("Ma'ruzadan tashqari: Xalqaro mehnat tashkiloti 2022 yil 1 martdagi hisobotida 2021 yilgi paxta yig'im-terimida tizimli majburiy va bolalar "
             "mehnati bo'lmaganini e'lon qildi; shu oyda \"Paxta kampaniyasi\" O'zbekiston paxtasiga qarshi boykotni to'xtatdi.",
             "Вне лекции: Международная организация труда в отчёте от 1 марта 2022 года объявила, что в сборе хлопка 2021 года не было системного "
             "принудительного и детского труда; в том же месяце «Хлопковая кампания» прекратила бойкот узбекского хлопка.",
             "Beyond the lecture: in its report of 1 March 2022 the International Labour Organization found no systemic forced or child labour in the "
             "2021 cotton harvest; that month the Cotton Campaign ended its boycott of Uzbek cotton."), '🤝', '#e05d7b'),
        EV('2023.09.11', L("\"O'zbekiston - 2030\" strategiyasi", "Стратегия «Узбекистан — 2030»", "The Uzbekistan-2030 strategy"),
           L("Ma'ruzadan tashqari: Prezidentning 2023 yil 11 sentabrdagi PF-158-son Farmoni bilan \"O'zbekiston - 2030\" strategiyasi qabul qilindi: "
             "islohotlar endi 2030 yilgacha bo'lgan maqsadlar bilan davom etmoqda - iqtisodiyotni ikki barobar oshirish, ta'lim, sog'liqni saqlash, "
             "toza energiya va ekologiya.",
             "Вне лекции: Указом Президента УП-158 от 11 сентября 2023 года принята стратегия «Узбекистан — 2030»: реформы продолжаются с целями до "
             "2030 года — удвоение экономики, образование, здравоохранение, чистая энергия и экология.",
             "Beyond the lecture: by Presidential Decree PF-158 of 11 September 2023 the Uzbekistan-2030 strategy was adopted: the reforms go on with "
             "goals up to 2030, among them doubling the economy, education, health care, clean energy and the environment."), '🎯', '#ff8a3d'),
      ]),
  ],
  quiz=[
    Q(L("Ma'ruzaga ko'ra, so'm nega bunchalik muhim edi?", "Почему, по лекции, сум был так важен?", "According to the lecture, why did the som matter so much?"),
      [L("O'z valyutasi bo'lmagan davlat chinakam mustaqil bo'lolmaydi", "Государство без своей валюты не может быть по-настоящему независимым", "A state without its own currency cannot be truly independent"),
       L("Rubl taqiqlangan edi", "Рубль запретили", "The rouble was banned"),
       L("Chet el talab qildi", "Этого требовали иностранцы", "Foreigners demanded it"),
       L("Bu faqat bezak edi", "Это лишь символ", "It was only decoration")], 0,
      L("Keyinchalik so'm joriy operatsiyalar bo'yicha konvertatsiya qilinadigan bo'ldi.", "Позже сум стал конвертируемым по текущим операциям.", "Later the som became convertible for current transactions.")),
    Q(L("Asakadagi avtomobil zavodi qaysi davlat bilan hamkorlikda qurilgan?", "С какой страной построен автозавод в Асаке?", "Which country was the partner for the Asaka car plant?"),
      [L("Janubiy Koreya", "Южная Корея", "South Korea"), L("Germaniya", "Германия", "Germany"), L("AQSh", "США", "the USA"), L("Yaponiya", "Япония", "Japan")], 0,
      L("O'zDEUavto - Daewoo bilan, 1993-1996.", "УзДЭУавто — с Daewoo, 1993–1996.", "UzDaewooAuto, with Daewoo, 1993-1996.")),
    Q(L("Yoqilg'i mustaqilligiga qanday erishildi?", "Как была достигнута топливная независимость?", "How was independence in fuel reached?"),
      [L("Ko'kdumaloq kompressor stansiyasi va Buxoro neftni qayta ishlash zavodi qurildi", "Построили Кокдумалакскую компрессорную станцию и Бухарский НПЗ", "The Kokdumalak compressor station and the Bukhara refinery were built"),
       L("Neft chetdan ko'proq olindi", "Стали больше импортировать", "More oil was imported"),
       L("Avtomobillar taqiqlandi", "Запретили автомобили", "Cars were banned"),
       L("Ko'mirga o'tildi", "Перешли на уголь", "The country switched to coal")], 0,
      L("Ilgari neft mahsulotlari paxta tolasi evaziga chetdan olinardi; keyin import to'xtadi.", "Раньше нефтепродукты покупали за хлопок; затем импорт прекратился.", "Oil products had been paid for with cotton; then imports stopped.")),
    Q(L("\"Kichik xususiylashtirish\" natijasida aholi nimaga ega bo'ldi?", "Что получили граждане в результате «малой приватизации»?", 'What did citizens gain from "small privatisation"?'),
      [L("Davlat uy-joy fondining katta qismi fuqarolar mulkiga aylandi", "Большая часть государственного жилья стала их собственностью", "Most of the state housing stock became their property"),
       L("Har biriga zavod berildi", "Каждому дали завод", "A factory each"),
       L("Bepul avtomobil", "Бесплатный автомобиль", "A free car"),
       L("Hech narsa", "Ничего", "Nothing")], 0,
      L("Faxriylar, o'qituvchilar, shifokorlar va olimlarga uylar bepul berildi.", "Ветеранам, учителям, врачам и учёным — бесплатно.", "Veterans, teachers, doctors and scientists got them free.")),
  ])

# ------------------------------------------------------------------------------------------------ 7
T(id='yot7', ic='🕌',
  t=L("Ma'naviy va madaniy taraqqiyot", "Духовное и культурное развитие", "Spiritual and cultural development"),
  why=L("Ma'ruzaga ko'ra, mustamlaka va sovet davrida ona tili, ma'naviy meros, masjid-madrasalar va tarixiy yodgorliklar "
        "qadrsizlantirilgan edi. Mustaqillikdan keyin merosni tiklash davlat siyosatiga aylandi: buyuk ajdodlar nomi qaytarildi, "
        "shaharlar yubileylari o'tkazildi, muzeylar, teatr, kino va sport rivojlandi. Mavzu bu ishlarni sana va raqamlar bilan "
        "ko'rsatadi.",
        "По лекции, в колониальное и советское время родной язык, духовное наследие, мечети и медресе, исторические памятники "
        "обесценивались. После независимости восстановление наследия стало государственной политикой: возвращены имена великих "
        "предков, отмечены юбилеи городов, развивались музеи, театр, кино и спорт. Тема показывает это в датах и цифрах.",
        "According to the lecture, under colonial and Soviet rule the native language, the spiritual heritage, mosques, madrasas and "
        "monuments were neglected. After independence restoring the heritage became state policy: great ancestors' names came back, "
        "city jubilees were held, and museums, theatre, film and sport grew. This topic shows it with dates and figures."),
  th=[
    (L("Ma'naviyat - taraqqiyot sharti", "Духовность — условие развития", "Spirituality, a condition of progress"),
     L("Ma'ruza: har bir davlat o'z ma'naviy tarixini, ma'naviy va axloqiy qadriyatlarini shakllantirmay, xalqning milliy ruhini "
       "uyg'otmay turib yuqori taraqqiyotga ko'tarila olmaydi. Shu sababli jamiyat ma'naviyatini yuksaltirish ustuvor yo'nalish deb "
       "belgilandi. Islohot yo'nalishlari: tarixiy xotirani tiklash, milliy-axloqiy qadriyatlar, an'analar va dinning o'rnini "
       "qaytarish.",
       "Лекция: ни одно государство не поднимется на высокий уровень развития, не сформировав свою духовную историю, духовные и "
       "нравственные ценности, не пробудив национальный дух народа. Поэтому подъём духовности общества объявлен приоритетом. "
       "Направления: восстановить историческую память, вернуть место национально-нравственным ценностям, традициям и религии.",
       "The lecture: no state can rise high without shaping its spiritual history and its moral values and waking its people's "
       "national spirit. So raising society's spirituality was made a priority. The directions: restore historical memory and give "
       "back their place to national and moral values, traditions and religion.")),
    (L("Ajdodlar nomi qaytdi", "Возвращение имён предков", "The ancestors' names return"),
     L("Imom al-Buxoriy, Imom at-Termiziy, Bahouddin Naqshband, Xoja Ahmad Yassaviy, al-Xorazmiy, al-Farg'oniy, Ibn Sino, Mirzo "
       "Ulug'bek, Alisher Navoiy, Zahiriddin Muhammad Bobur merosi xalqqa qaytarildi, tavallud kunlari nishonlandi, asarlari nashr "
       "etildi. 1998 yil iyunda Prezidentning tarixchilar bilan suhbati va 1998 yil 27 iyuldagi hukumat qarori bilan tarixni "
       "partiyaviy, sinfiy yondashuvsiz, xolis yoritish vazifasi qo'yildi.",
       "Наследие имама аль-Бухари, имама ат-Термизи, Бахауддина Накшбанда, Ходжи Ахмада Яссави, аль-Хорезми, аль-Фаргани, Ибн Сины, "
       "Мирзо Улугбека, Алишера Навои, Захириддина Мухаммада Бабура возвращено народу, их юбилеи отмечены, труды изданы. Беседа "
       "Президента с историками в июне 1998 года и постановление правительства от 27 июля 1998 года поставили задачу освещать "
       "историю объективно, без партийного и классового подхода.",
       "The legacy of Imam al-Bukhari, Imam at-Tirmidhi, Bahauddin Naqshband, Khoja Ahmad Yasawi, al-Khwarizmi, al-Farghani, Ibn "
       "Sina, Mirzo Ulugbek, Alisher Navoi and Zahiriddin Muhammad Babur was given back to the people; their anniversaries were "
       "marked and their works published. The President's talk with historians in June 1998 and the government decision of 27 July "
       "1998 set the task of writing history objectively, without party or class bias.")),
    (L("Yubileylar va yodgorliklar", "Юбилеи и памятники", "Jubilees and monuments"),
     L("1996 yil - \"Amir Temur yili\": tavalludining 660 yilligi UNESKO qarori bilan jahonda nishonlandi; Toshkentda haykal va "
       "Temuriylar tarixi davlat muzeyi (1996 yil 18 oktabr). 1999 yilda Jaloliddin Manguberdining 800 yilligi va \"Alpomish\" "
       "dostonining ming yilligi (Urganch va Termizda yodgorliklar). Qatag'on qurbonlari - Abdulla Qodiriy, Cho'lpon, Fitrat, Usmon "
       "Nosir nomi tiklandi; 2000 yilda \"Shahidlar xotirasi\" majmuasi, 2002 yilda \"Qatag'on qurbonlari xotirasi\" muzeyi; 1999 "
       "yilda \"Xotira maydoni\"; 9 may - \"Xotira va qadrlash kuni\".",
       "1996 год — «Год Амира Темура»: 660-летие со дня рождения по решению ЮНЕСКО отмечено в мире; в Ташкенте — памятник и "
       "Государственный музей истории Темуридов (18 октября 1996 года). В 1999 году — 800-летие Джалолиддина Мангуберды и тысячелетие "
       "эпоса «Алпамыш» (памятники в Ургенче и Термезе). Восстановлены имена жертв репрессий — Абдуллы Кадыри, Чулпана, Фитрата, "
       "Усмана Насыра; в 2000 году — комплекс «Память шахидов», в 2002 году — музей «Памяти жертв репрессий»; в 1999 году — «Площадь "
       "памяти»; 9 мая — «День памяти и почестей».",
       "1996 was the \"Year of Amir Temur\": the 660th anniversary of his birth was marked worldwide by a UNESCO decision; Tashkent got "
       "a statue and the State Museum of Timurid History (18 October 1996). 1999: the 800th anniversary of Jaloliddin Manguberdi and "
       "the millennium of the epic \"Alpamysh\" (monuments in Urgench and Termez). The victims of repression, Abdulla Qodiriy, "
       "Cho'lpon, Fitrat and Usmon Nosir, got their names back; 2000, the \"Memory of Martyrs\" complex; 2002, the Museum of the "
       "Victims of Repression; 1999, the \"Square of Memory\"; 9 May became the \"Day of Memory and Honour\".")),
    (L("Shaharlar yubileylari", "Юбилеи городов", "City jubilees"),
     L("1997 - Buxoro va Xivaning 2500 yilligi; 2002 - Termizning 2500 va Shahrisabzning 2700 yilligi; 2006 - Qarshi (Naxshab) 2700 "
       "yilligi; 2007 - Samarqandning 2750 va Marg'ilonning 2000 yilligi; 2009 - Toshkentning 2200 yilligi. Samarqand, Buxoro, Xiva va "
       "Shahrisabz yodgorliklari Jahon madaniy merosi ro'yxatiga kiritilgan; 10 shahar tarixiy shaharlar ro'yxatida.",
       "1997 — 2500 лет Бухаре и Хиве; 2002 — 2500 лет Термезу и 2700 лет Шахрисабзу; 2006 — 2700 лет Карши (Нахшабу); 2007 — 2750 лет "
       "Самарканду и 2000 лет Маргилану; 2009 — 2200 лет Ташкенту. Памятники Самарканда, Бухары, Хивы и Шахрисабза внесены в Список "
       "всемирного наследия; 10 городов — в списке исторических городов.",
       "1997: Bukhara and Khiva at 2500; 2002: Termez at 2500 and Shahrisabz at 2700; 2006: Qarshi (Nakhshab) at 2700; 2007: "
       "Samarkand at 2750 and Margilan at 2000; 2009: Tashkent at 2200. The monuments of Samarkand, Bukhara, Khiva and Shahrisabz are "
       "on the World Heritage List; 10 cities are on the list of historic cities.")),
    (L("Din va vijdon erkinligi", "Религия и свобода совести", "Religion and freedom of conscience"),
     L("Ramazon va Qurbon hayitlari, Navro'z qayta tiklandi. Ma'ruzaga ko'ra 17 diniy konfessiya ro'yxatga olingan, 170 dan ortiq "
       "diniy tashkilot ishlaydi, 1,7 mingdan ortiq masjid, cherkov, sinagoga ta'mirlangan; 1999 yilda Toshkent Islom universiteti "
       "ochildi. 1993 yil sentabrda Bahouddin Naqshbandning 675 yilligi; 1998 yil 23 oktabrda Imom al-Buxoriyning (hijriy) 1225 "
       "yilligi va Xartang qishlog'idagi majmua; 2000 yilda Burhoniddin al-Marg'inoniyning 910 yilligi, \"Hidoya\" nashr etildi.",
       "Восстановлены Рамазан-хайит, Курбан-хайит и Навруз. По лекции, зарегистрировано 17 конфессий, действуют более 170 религиозных "
       "организаций, отремонтировано свыше 1,7 тысячи мечетей, церквей, синагог; в 1999 году открыт Ташкентский исламский университет. "
       "Сентябрь 1993 — 675 лет Бахауддину Накшбанду; 23 октября 1998 — 1225 лет (по хиджре) имаму аль-Бухари и комплекс в кишлаке "
       "Хартанг; 2000 — 910 лет Бурханиддину аль-Маргинани, издана «Хидоя».",
       "Ramadan Eid, Eid al-Adha and Navruz were restored. According to the lecture, 17 faiths are registered, over 170 religious "
       "organisations work, and over 1,700 mosques, churches and synagogues were repaired; in 1999 the Tashkent Islamic University "
       "opened. September 1993: 675 years of Bahauddin Naqshband; 23 October 1998: 1225 years (Hijri) of Imam al-Bukhari and the "
       "complex in Khartang village; 2000: 910 years of Burhanuddin al-Marghinani, and \"al-Hidaya\" published.")),
    (L("Adabiyot, kino, teatr", "Литература, кино, театр", "Literature, film, theatre"),
     L("Adabiyotda Amir Temur, Ulug'bek, Bobur siymolari yangicha yoritildi (A. Oripov, O. Yoqubov, P. Qodirov, X. Davron); sovet "
       "davri qatag'onlari haqida asarlar (O'. Hoshimov \"Tushda kechgan umrlar\", Tog'ay Murod \"Otamdan qolgan dalalar\"). 1996 "
       "yilda \"O'zbekkino\" kompaniyasi tuzildi; 1991-2012 yillarda 100 dan ortiq badiiy film (\"Buyuk Amir Temur\" va boshqalar). "
       "1993 yilda \"Turkiston\" saroyi ochildi; 2001 yilda Hamza teatriga O'zbek Milliy akademik drama teatri maqomi berildi; 41 "
       "professional teatr.",
       "В литературе по-новому показаны Амир Темур, Улугбек, Бабур (А. Арипов, О. Якубов, П. Кадыров, Х. Даврон); произведения о "
       "советских репрессиях (У. Хашимов «Жизнь, прошедшая во сне», Тогай Мурад «Поля, оставшиеся от отца»). В 1996 году создана "
       "компания «Узбеккино»; в 1991–2012 годах — более 100 художественных фильмов («Великий Амир Темур» и другие). В 1993 году открыт "
       "дворец «Туркистан»; в 2001 году театру имени Хамзы дан статус Узбекского национального академического драмтеатра; 41 "
       "профессиональный театр.",
       "Literature portrayed Amir Temur, Ulugbek and Babur anew (A. Oripov, O. Yoqubov, P. Qodirov, X. Davron) and wrote about Soviet "
       "repression (O'. Hoshimov's \"Lives passed in a dream\", Tog'ay Murod's \"The fields my father left\"). In 1996 the Uzbekkino "
       "company was founded; in 1991-2012 over 100 feature films were made (\"The Great Amir Temur\" and others). The Turkiston palace "
       "opened in 1993; in 2001 the Hamza theatre became the Uzbek National Academic Drama Theatre; there are 41 professional "
       "theatres.")),
    (L("Muzeylar", "Музеи", "Museums"),
     L("1998 yil 12 yanvardagi farmon muzeylar ishini belgiladi; \"O'zbekmuzey\" jamg'armasi tuzildi, \"Moziydan sado\" jurnali (1999 "
       "dan uch tilda). Ma'ruzaga ko'ra 510 muzeyda 1,3 milliondan ortiq eksponat saqlanadi; 2500 me'moriy obida, 2700 arxeologik "
       "yodgorlik, 1800 monumental asar davlat muhofazasida. Registon, Shohizinda, Bibixonim, Go'ri Amir, Kalon minorasi, Ichan qal'a, "
       "Oqsaroy, Termizdagi majmualar ta'mirlandi; Termizda arxeologiya muzeyi (2002) ochildi.",
       "Указ от 12 января 1998 года определил развитие музеев; создан фонд «Узбекмузей», журнал «Мозийдан садо» (с 1999 года на трёх "
       "языках). По лекции, в 510 музеях хранится более 1,3 миллиона экспонатов; под охраной государства 2500 архитектурных, 2700 "
       "археологических памятников, 1800 монументальных произведений. Отреставрированы Регистан, Шахизинда, Биби-Ханым, Гур-Эмир, "
       "минарет Калян, Ичан-Кала, Аксарай, комплексы Термеза; в Термезе открыт археологический музей (2002).",
       "The decree of 12 January 1998 shaped museum work; the Uzbekmuzey foundation and the journal \"Moziydan sado\" (from 1999 in "
       "three languages) were founded. According to the lecture, 510 museums keep over 1.3 million exhibits; 2500 architectural "
       "monuments, 2700 archaeological sites and 1800 monumental works are under state protection. The Registan, Shah-i-Zinda, "
       "Bibi-Khanym, Gur-e-Amir, the Kalon minaret, Itchan Kala, Ak-Saray and the Termez complexes were restored; Termez got an "
       "archaeology museum (2002).")),
    (L("Sport", "Спорт", "Sport"),
     L("1992 yil 5 fevralda \"Jismoniy tarbiya va sport to'g'risida\"gi qonun; 1992 yil yanvarda Milliy olimpiya qo'mitasi tuzildi, "
       "1993 yil sentabrda XOQ e'tirof etdi. Barselona-1992 da o'zbekistonlik sportchilar (MDH Birlashgan jamoasi tarkibida) 3 oltin, "
       "2 kumush, 1 bronza oldi (ma'ruza ma'lumoti). Sidney-2000: Muhammadqodir Abdullayev - boksda oltin. Kurash bo'yicha birinchi "
       "jahon chempionati - Toshkent, 1999 yil may. Pusan-2002 Osiyo o'yinlari: 15 oltin, 12 kumush, 24 bronza. Rustam Qosimjonov - "
       "shaxmat bo'yicha jahon chempioni (Tripoli, 2004); Ruslan Chagayev - WBA chempioni (2007 yil 14 aprel); Iroda To'lagonova - "
       "Uimbldon qizlar o'rtasida g'olib (1999).",
       "5 февраля 1992 года — закон «О физической культуре и спорте»; в январе 1992 года создан Национальный олимпийский комитет, в "
       "сентябре 1993-го признан МОК. В Барселоне-1992 спортсмены из Узбекистана (в составе Объединённой команды СНГ) взяли 3 золота, 2 "
       "серебра, 1 бронзу (по лекции). Сидней-2000: Мухаммадкадыр Абдуллаев — золото в боксе. Первый чемпионат мира по курашу — "
       "Ташкент, май 1999 года. Азиатские игры в Пусане-2002: 15 золотых, 12 серебряных, 24 бронзовых. Рустам Касымджанов — чемпион мира "
       "по шахматам (Триполи, 2004); Руслан Чагаев — чемпион WBA (14 апреля 2007); Ирода Тулаганова — победительница Уимблдона среди "
       "девушек (1999).",
       "On 5 February 1992 the law \"On physical culture and sport\" was passed; the National Olympic Committee was founded in January "
       "1992 and recognised by the IOC in September 1993. At Barcelona 1992 athletes from Uzbekistan (in the CIS Unified Team) won 3 "
       "gold, 2 silver and 1 bronze (the lecture's figures). Sydney 2000: Muhammadqodir Abdullaev, boxing gold. The first kurash world "
       "championship: Tashkent, May 1999. The 2002 Busan Asian Games: 15 gold, 12 silver, 24 bronze. Rustam Kasimdzhanov, world chess "
       "champion (Tripoli, 2004); Ruslan Chagaev, WBA champion (14 April 2007); Iroda Tulyaganova, Wimbledon girls' champion "
       "(1999).")),
  ],
  # one album (owner, 2026-12-23: no map or columns again): the city jubilees and the cultural events as stamps, in date order;
  # then the medals of Busan 2002
  sc=[TL([
        EV('1993.09', L("Naqshband - 675 yil", "Накшбанд — 675 лет", "Naqshband, 675 years"),
           L("Bahouddin Naqshband (1318-1389) - naqshbandiya tariqatining asoschisi. Tavalludining 675 yilligiga Buxoro yonidagi uning majmuasi va shahar yodgorliklari tiklandi.",
             "Бахауддин Накшбанд (1318–1389) — основатель ордена накшбандия. К 675-летию со дня его рождения восстановлены его комплекс под Бухарой и памятники города.",
             "Bahouddin Naqshband (1318-1389) founded the Naqshbandi order. For his 675th birthday, his memorial complex near Bukhara and the city's monuments were restored."), '🕌', '#13a58a'),
        EV('1996', L("Amir Temur yili", "Год Амира Темура", "The Year of Amir Temur"),
           L("Amir Temur (1336 yilda tug'ilgan) tavalludining 660 yilligi UNESKO qarori bilan nishonlandi. Toshkentda Temuriylar tarixi davlat muzeyi ochildi.",
             "660-летие со дня рождения Амира Темура (родился в 1336 году) отмечено по решению ЮНЕСКО. В Ташкенте открыт Государственный музей истории Темуридов.",
             "Amir Temur's 660th birthday (he was born in 1336) was marked by UNESCO decision. The State Museum of Timurid History opened in Tashkent."), '🏰', '#c9a227'),
        EV('1997', L("Buxoro va Xiva - 2500 yil", "Бухара и Хива — 2500 лет", "Bukhara and Khiva, 2500 years"),
           L("Ikki shaharning 2500 yilligi nishonlandi. Xivaning Ichan qal'asi va Buxoroning tarixiy markazi UNESKOning Jahon merosi ro'yxatida: ular ochiq osmon ostidagi muzey-shaharlar.",
             "Отмечено 2500-летие двух городов. Ичан-кала Хивы и исторический центр Бухары — в списке Всемирного наследия ЮНЕСКО: это города-музеи под открытым небом.",
             "The two cities' 2500th anniversary was celebrated. Khiva's Itchan Kala and Bukhara's historic centre are on UNESCO's World Heritage List: open-air museum cities."), '🏛️', '#b07d2b'),
        EV('1998.10.23', L("Imom al-Buxoriy majmuasi", "Комплекс имама аль-Бухари", "The Imam al-Bukhari complex"),
           L("Imom al-Buxoriy (810-870) - \"Al-Jome' as-sahih\" hadislar to'plamining muallifi. Hijriy hisobda 1225 yilligiga Samarqand yonidagi Xartang qishlog'ida yangi majmua qurildi.",
             "Имам аль-Бухари (810–870) — автор сборника хадисов «Аль-Джами ас-Сахих». К 1225-летию по хиджре в кишлаке Хартанг под Самаркандом построен новый комплекс.",
             "Imam al-Bukhari (810-870) compiled the hadith collection \"al-Jami as-Sahih\". For his 1225th anniversary (Hijri years), a new complex was built in Khartang village near Samarkand."), '📖', '#1d6fa5'),
        EV('1999', L("Jaloliddin - 800, Alpomish - 1000", "Джалолиддин — 800, Алпамыш — 1000", "Jaloliddin 800, Alpamysh 1000"),
           L("Mo'g'ullarga qarshi kurashgan Jaloliddin Manguberdi tavalludining 800 yilligi va \"Alpomish\" dostonining 1000 yilligi nishonlandi. Urganch va Termizda ularga yodgorliklar qo'yildi.",
             "Отмечены 800-летие Джалолиддина Мангуберды, боровшегося с монголами, и 1000-летие эпоса «Алпамыш». В Ургенче и Термезе им поставлены памятники.",
             "The 800th birthday of Jaloliddin Manguberdi, who fought the Mongols, and the 1000th anniversary of the epic \"Alpamysh\" were celebrated, with monuments in Urgench and Termez."), '⚔️', '#e05d7b'),
        EV('2000', L("\"Shahidlar xotirasi\"", "«Память шахидов»", "\"Memory of Martyrs\""),
           L("Toshkentda sovet davri qatag'onlari qurbonlari xotirasiga \"Shahidlar xotirasi\" majmuasi ochildi. Har yili 31 avgust - Qatag'on qurbonlarini yod etish kuni.",
             "В Ташкенте открыт комплекс «Память шахидов» в память жертв репрессий советского времени. Каждый год 31 августа — День памяти жертв репрессий.",
             "The \"Memory of Martyrs\" memorial to the victims of the Soviet-era repressions opened in Tashkent. Every 31 August is the Day of Remembrance of the Victims of Repression."), '🕯️', '#7c5cff'),
        EV('2002', L("Termiz 2500, Shahrisabz 2700", "Термез 2500, Шахрисабз 2700", "Termez 2500, Shahrisabz 2700"),
           L("Termizning 2500 va Amir Temur tug'ilgan Shahrisabzning 2700 yilligi nishonlandi. Termizda arxeologiya muzeyi qurildi; Shahrisabzning tarixiy markazi UNESKO ro'yxatida.",
             "Отмечены 2500-летие Термеза и 2700-летие Шахрисабза, родины Амира Темура. В Термезе построен археологический музей; исторический центр Шахрисабза — в списке ЮНЕСКО.",
             "Termez's 2500th and Shahrisabz's 2700th anniversaries (Shahrisabz is Amir Temur's birthplace). Termez got an archaeology museum; Shahrisabz's historic centre is on the UNESCO list."), '🏺', '#e76f51'),
        EV('2004', L("Qosimjonov - jahon chempioni", "Касымджанов — чемпион мира", "Kasimdzhanov, world champion"),
           L("Rustam Qosimjonov Liviyaning Tripoli shahrida FIDE jahon chempionatida g'olib bo'ldi. Turnirda 56 mamlakatdan 128 shaxmatchi qatnashdi.",
             "Рустам Касымджанов выиграл чемпионат мира ФИДЕ в Триполи (Ливия). В турнире участвовали 128 шахматистов из 56 стран.",
             "Rustam Kasimdzhanov won the FIDE World Championship in Tripoli, Libya. 128 players from 56 countries took part."), '♟️', '#ff8a3d'),
        EV('2006-2007', L("Qarshi, Samarqand, Marg'ilon", "Карши, Самарканд, Маргилан", "Qarshi, Samarkand, Margilan"),
           L("2006 yilda Qarshi (qadimgi Naxshab) - 2700 yil; 2007 yilda Samarqand - 2750 yil va Marg'ilon - 2000 yil. Samarqand UNESKO ro'yxatida \"madaniyatlar chorrahasi\" sifatida.",
             "В 2006 году Карши (древний Нахшаб) — 2700 лет; в 2007 году Самарканд — 2750 лет и Маргилан — 2000 лет. Самарканд — в списке ЮНЕСКО как «перекрёсток культур».",
             "2006: Qarshi (ancient Nakhshab), 2700 years; 2007: Samarkand, 2750, and Margilan, 2000 years. Samarkand is on the UNESCO list as a \"crossroad of cultures\"."), '🕌', '#5e60ce'),
        EV('2009', L("Toshkent - 2200 yil", "Ташкент — 2200 лет", "Tashkent, 2200 years"),
           L("Poytaxt Toshkentning 2200 yilligi UNESKO tomonidan tan olinib nishonlandi. Shahar qadimdan Buyuk ipak yo'lidagi muhim markaz bo'lgan.",
             "2200-летие столицы Ташкента отмечено при признании ЮНЕСКО. Город с древности был важным центром на Великом шёлковом пути.",
             "The capital Tashkent's 2200th anniversary was celebrated, recognised by UNESCO. Since ancient times the city has been a key stop on the Great Silk Road."), '🏙️', '#13a58a'),
      ]),
      BARS(L("medal", "медали", "medals"), [(L("Oltin", "Золото", "Gold"), 15), (L("Kumush", "Серебро", "Silver"), 12), (L("Bronza", "Бронза", "Bronze"), 24)], [
        ST(L("Pusan-2002: oltin", "Пусан-2002: золото", "Busan 2002: gold"), L("XIV Osiyo o'yinlari 2002 yil 29 sentabr - 14 oktyabrda Janubiy Koreyaning Pusan shahrida o'tdi. O'zbekiston sportchilari 15 ta oltin medal oldi.",
           "XIV Азиатские игры прошли 29 сентября - 14 октября 2002 года в Пусане (Южная Корея). Спортсмены Узбекистана завоевали 15 золотых медалей.",
           "The 14th Asian Games were held in Busan, South Korea, from 29 September to 14 October 2002. Uzbekistan's athletes won 15 gold medals."), on=[0]),
        ST(L("Kumush va bronza", "Серебро и бронза", "Silver and bronze"), L("Oltinlardan tashqari 12 ta kumush va 24 ta bronza medal: har bir medal - sportchining yillar davomidagi mehnati va mamlakat sporti rivojining natijasi.",
           "Кроме золота — 12 серебряных и 24 бронзовые медали: каждая медаль — итог многолетнего труда спортсмена и развития спорта в стране.",
           "Besides the golds, 12 silver and 24 bronze medals: each one the result of an athlete's years of work and of the country's growing sport."), on=[0, 1, 2]),
        ST(L("Jami 51 medal, 5-o'rin", "Всего 51 медаль, 5-е место", "51 medals in all, 5th place"), L("15 + 12 + 24 = 51 medal. O'zbekiston 24 sport turida qatnashib, Osiyoning 40 dan ortiq mamlakati orasida umumjamoa hisobida 5-o'rinni egalladi.",
           "15 + 12 + 24 = 51 медаль. Узбекистан участвовал в 24 видах спорта и занял 5-е место в общекомандном зачёте среди более 40 стран Азии.",
           "15 + 12 + 24 = 51 medals. Uzbekistan competed in 24 sports and came 5th in the medal table among over 40 Asian countries."), on=[0, 1, 2], tot=1),
      ]),
  ],
  quiz=[
    Q(L("Amir Temur yilida Toshkentda nimalar ochildi?", "Что открылось в Ташкенте в Год Амира Темура?", "What opened in Tashkent in the Year of Amir Temur?"),
      [L("Amir Temur haykali va Temuriylar tarixi davlat muzeyi", "Памятник Амиру Темуру и Государственный музей истории Темуридов", "A statue of Amir Temur and the State Museum of Timurid History"),
       L("Metro", "Метро", "The metro"),
       L("Xalqaro aeroport", "Международный аэропорт", "An international airport"),
       L("Hayvonot bog'i", "Зоопарк", "A zoo")], 0,
      L("Sohibqironning tavallud yubileyi YUNESKO qarori bilan butun dunyoda nishonlandi.", "Юбилей отмечали по решению ЮНЕСКО.", "His anniversary was marked worldwide by a UNESCO decision.")),
    Q(L("Mustaqillik yillarida shahar yubileylari nima uchun nishonlandi?", "Зачем в годы независимости отмечали юбилеи городов?", "Why were city jubilees marked after independence?"),
      [L("Tarixiy xotirani tiklash va qadimiy shaharlarni dunyoga tanitish uchun", "Чтобы восстановить историческую память и показать древние города миру", "To restore historical memory and show the ancient cities to the world"),
       L("Soliq yig'ish uchun", "Для сбора налогов", "To collect taxes"),
       L("Shaharlarni ko'chirish uchun", "Чтобы переселить города", "To move the cities"),
       L("Faqat sport uchun", "Только ради спорта", "Only for sport")], 0,
      L("Buxoro, Xiva, Termiz, Shahrisabz, Qarshi, Samarqand, Marg'ilon, Toshkent yubileylari; ko'plari Jahon merosi ro'yxatida.", "Многие города — в списке всемирного наследия.", "Many of these cities are on the World Heritage List.")),
    Q(L("Mustaqillik yillarida sportning asosi qaysi qonun bilan yaratildi?", "Какой закон заложил основу спорта в годы независимости?", "Which law laid the basis of sport after independence?"),
      [L("\"Jismoniy tarbiya va sport to'g'risida\"gi qonun", "Закон «О физической культуре и спорте»", 'The law "On physical culture and sport"'),
       L("Mehnat kodeksi", "Трудовой кодекс", "The Labour Code"),
       L("Soliq kodeksi", "Налоговый кодекс", "The Tax Code"),
       L("Saylov kodeksi", "Избирательный кодекс", "The Electoral Code")], 0,
      L("Milliy Olimpiya qo'mitasi ham tuzilib, XOQ tomonidan tan olindi.", "Создан и признан МОК Национальный олимпийский комитет.", "A National Olympic Committee was founded and recognised by the IOC.")),
    Q(L("\"Shahidlar xotirasi\" majmuasi kimlar xotirasiga?", "В память о ком комплекс «Память шахидов»?", "Whom does the Memory of Martyrs complex honour?"),
      [L("Mustamlakachilik davri qatag'on qurbonlari", "Жертвы репрессий колониального времени", "Victims of colonial-era repression"),
       L("Ikkinchi jahon urushi qahramonlari", "Герои Второй мировой войны", "Heroes of World War II"), L("Kosmonavtlar", "Космонавты", "Cosmonauts"), L("Sportchilar", "Спортсмены", "Athletes")], 0,
      L("2000 yilda Toshkentda; urush qatnashchilari uchun esa \"Xotira maydoni\" (1999).", "2000 год, Ташкент; для участников войны — «Площадь памяти» (1999).",
        "2000, Tashkent; for the war dead there is the Square of Memory (1999).")),
  ])

# ------------------------------------------------------------------------------------------------ 8
_TAS = (69.28, 41.31)
_EU15 = ['AUT', 'BEL', 'DNK', 'FIN', 'FRA', 'DEU', 'GRC', 'IRL', 'ITA', 'LUX', 'NLD', 'PRT', 'ESP', 'SWE', 'GBR']   # the EU in 1996
def _arc(lon, lat):
    return (_TAS[0], _TAS[1], lon, lat)

T(id='yot8', ic='🌐',
  t=L("O'zbekiston va jahon hamjamiyati", "Узбекистан и мировое сообщество", "Uzbekistan and the world community"),
  why=L("Sovet davrida tashqi siyosat va tashqi savdoni Moskva yuritgan; O'zbekistonda na diplomatlar, na ularni tayyorlaydigan "
        "o'quv yurti bor edi. Mavzu yosh davlat qanday qilib bir necha yilda BMT, YeXHT, MDH, SHHT a'zosi bo'lgani, 120 dan ortiq "
        "davlat bilan aloqa o'rnatgani va qo'shnilar, Osiyo, AQSh va Yevropa bilan hamkorlik qanday boshlanganini ko'rsatadi.",
        "В советское время внешнюю политику и торговлю вела Москва; в Узбекистане не было ни дипломатов, ни вуза, готовящего их. "
        "Тема показывает, как молодое государство за несколько лет вошло в ООН, ОБСЕ, СНГ, ШОС, установило связи более чем со 120 "
        "странами и как начиналось сотрудничество с соседями, Азией, США и Европой.",
        "In Soviet times Moscow ran foreign policy and foreign trade; Uzbekistan had neither diplomats nor a school to train them. "
        "This topic shows how the young state joined the UN, OSCE, CIS and SCO within a few years, built ties with over 120 states, "
        "and began working with its neighbours, Asia, the USA and Europe."),
  th=[
    (L("Yangi xalqaro vaziyat", "Новая международная обстановка", "A new world situation"),
     L("\"Sovuq urush\" davrida dunyo tinchligi SSSR va AQSh boshchiligidagi ikki blok muvozanatiga tayangan, insoniyat yadro urushi "
       "xavfi ostida yashagan. 90-yillarda SSSR parchalandi, Varshava shartnomasi tarqaldi, 15 mustaqil davlat paydo bo'ldi. Ammo "
       "xavflar qoldi: boy va kambag'al mamlakatlar o'rtasidagi tafovut, etnik va diniy nizolar (30 millionga yaqin qochoq), terrorizm "
       "va ekstremizm, yadro qurolining tarqalishi, ekologik inqirozlar (Markaziy Osiyoda Orol), narkotik va uyushgan jinoyatchilik.",
       "В годы «холодной войны» мир держался на равновесии двух блоков во главе с СССР и США, человечество жило под угрозой ядерной "
       "войны. В 90-е СССР распался, Варшавский договор прекратил существование, появились 15 независимых государств. Но угрозы "
       "остались: разрыв между богатыми и бедными странами, этнические и религиозные конфликты (около 30 миллионов беженцев), "
       "терроризм и экстремизм, распространение ядерного оружия, экологические кризисы (в Центральной Азии — Арал), наркотики и "
       "организованная преступность.",
       "During the Cold War world peace rested on the balance of two blocs led by the USSR and the USA, and humankind lived under the "
       "threat of nuclear war. In the 1990s the USSR broke up, the Warsaw Pact dissolved and 15 independent states appeared. But the "
       "dangers remained: the gap between rich and poor countries, ethnic and religious conflicts (nearly 30 million refugees), "
       "terrorism and extremism, the spread of nuclear weapons, ecological crises (in Central Asia, the Aral Sea), drugs and organised "
       "crime.")),
    (L("Geosiyosiy o'rin", "Геополитическое положение", "The geopolitical position"),
     L("Afzalliklar: Buyuk ipak yo'li o'tgan hudud; Markaziy Osiyoning markazi (transport, energetika, suv tizimlari); aholi soni va "
       "ilmiy salohiyat bo'yicha mintaqada yetakchi; mineral boyliklar, neft, gaz, rangli metallar; boy ma'naviy meros. "
       "Qiyinchiliklar: neft-gazga boy Fors ko'rfazi, Kaspiy va Tarim havzalari orasida - yirik davlatlar manfaatlari to'qnashadi; "
       "janubga yo'llar rivojlanmagan; dengizga chiqish yo'q va dengiz portlaridan eng uzoq mamlakatlardan biri; suv tanqisligi va "
       "Orol fojiasi.",
       "Преимущества: здесь проходил Великий шёлковый путь; центр Центральной Азии (транспорт, энергетика, водные системы); лидер "
       "региона по населению и научному потенциалу; минеральные богатства, нефть, газ, цветные металлы; богатое духовное наследие. "
       "Трудности: между богатыми нефтью и газом Персидским заливом, Каспием и Таримом — здесь сталкиваются интересы крупных держав; "
       "дороги на юг не развиты; нет выхода к морю, одна из самых удалённых от морских портов стран; нехватка воды и трагедия Арала.",
       "Strengths: the Great Silk Road crossed this land; it is the centre of Central Asia (transport, energy, water systems); it leads "
       "the region in population and science; minerals, oil, gas and non-ferrous metals; a rich spiritual heritage. Difficulties: it "
       "lies between the oil and gas of the Persian Gulf, the Caspian and the Tarim, where big powers' interests clash; roads to the "
       "south were never built; it has no sea coast and is among the countries farthest from a seaport; water is scarce, and there is "
       "the Aral tragedy.")),
    (L("Tashqi siyosat tamoyillari", "Принципы внешней политики", "Principles of foreign policy"),
     L("Konstitutsiyaning 17-moddasi va \"Tashqi siyosiy faoliyatning asosiy prinsiplari to'g'risida\"gi qonun: mafkuradan qat'i "
       "nazar hamkorlikka ochiqlik; davlatlarning suveren tengligi, chegaralar daxlsizligi; ichki ishlarga aralashmaslik; nizolarni "
       "tinch yo'l bilan hal etish; kuch ishlatmaslik va kuch bilan tahdid qilmaslik; inson huquqlarini hurmat; xalqaro huquq "
       "normalarining ustuvorligi; tajovuzkor harbiy bloklarga kirmaslik; ikki va ko'p tomonlama aloqalar, bir davlatga yaqinlashib, "
       "boshqasidan uzoqlashmaslik. Tashqi ishlar vazirligi tuzildi; Jahon iqtisodiyoti va diplomatiyasi universitetida diplomatlar "
       "tayyorlana boshlandi.",
       "Статья 17 Конституции и закон «Об основных принципах внешнеполитической деятельности»: открытость к сотрудничеству вне "
       "зависимости от идеологии; суверенное равенство государств, нерушимость границ; невмешательство во внутренние дела; мирное "
       "разрешение споров; неприменение силы и угрозы силой; уважение прав человека; приоритет норм международного права; неучастие в "
       "агрессивных военных блоках; двусторонние и многосторонние связи, без отдаления от одного государства ради сближения с другим. "
       "Создан МИД; дипломатов стали готовить в Университете мировой экономики и дипломатии.",
       "Article 17 of the Constitution and the law \"On the main principles of foreign-policy activity\": openness to cooperation "
       "whatever the ideology; sovereign equality of states and inviolable borders; no interference in internal affairs; peaceful "
       "settlement of disputes; no use or threat of force; respect for human rights; the priority of international law; staying out of "
       "aggressive military blocs; bilateral and multilateral ties, never drawing away from one state to get closer to another. A "
       "Foreign Ministry was set up, and the University of World Economy and Diplomacy began to train diplomats.")),
    (L("BMT bilan", "С ООН", "With the UN"),
     L("1992 yil 2 martda O'zbekiston BMTga qabul qilindi. 1993 yil 27 sentabrda I. Karimov Bosh Assambleyaning 48-sessiyasida nutq "
       "so'zlab, Markaziy Osiyoni yadro qurolidan xoli zonaga aylantirishni taklif qildi; 1993 yil 24 oktabrda Toshkentda BMT "
       "vakolatxonasi ochildi. 1995 yil 15-16 sentabrda Toshkent kengash-seminari (31 davlat, 6 tashkilot); 1997 yil 15-16 sentabrda "
       "\"Markaziy Osiyo - yadro qurolidan xoli zona\" konferensiyasi (56 davlat, 16 tashkilot). (Ma'ruzadan tashqari: zona to'g'risidagi "
       "shartnoma 2006 yil 8 sentabrda Semipalatinskda imzolangan.) 2002 yil 18-20 oktabrda BMT Bosh kotibi Kofi Annan tashrif "
       "buyurdi.",
       "2 марта 1992 года Узбекистан принят в ООН. 27 сентября 1993 года И. Каримов выступил на 48-й сессии Генассамблеи и предложил "
       "сделать Центральную Азию зоной, свободной от ядерного оружия; 24 октября 1993 года в Ташкенте открылось представительство ООН. "
       "15–16 сентября 1995 года — Ташкентский семинар-совещание (31 государство, 6 организаций); 15–16 сентября 1997 года — "
       "конференция «Центральная Азия — зона, свободная от ядерного оружия» (56 государств, 16 организаций). (Вне лекции: договор о зоне "
       "подписан 8 сентября 2006 года в Семипалатинске.) 18–20 октября 2002 года страну посетил Генсекретарь ООН Кофи Аннан.",
       "On 2 March 1992 Uzbekistan joined the UN. On 27 September 1993 I. Karimov spoke at the 48th session of the General Assembly and "
       "proposed making Central Asia a nuclear-weapon-free zone; on 24 October 1993 a UN office opened in Tashkent. 15-16 September "
       "1995: the Tashkent seminar (31 states, 6 organisations); 15-16 September 1997: the conference \"Central Asia, a "
       "nuclear-weapon-free zone\" (56 states, 16 organisations). (Beyond the lecture: the zone treaty was signed on 8 September 2006 in "
       "Semipalatinsk.) On 18-20 October 2002 UN Secretary-General Kofi Annan visited.")),
    (L("UNESKO, YeXHT, Yevropa Ittifoqi", "ЮНЕСКО, ОБСЕ, Евросоюз", "UNESCO, OSCE, the EU"),
     L("1993 yil 29 oktabrda O'zbekiston UNESKOga a'zo bo'ldi; o'sha kuni Ulug'bekning 600 yilligi UNESKO dasturiga kiritildi. 1995 yil "
       "iyulda Samarqandda Markaziy Osiyo tadqiqotlari xalqaro instituti ochildi. 1992 yil fevralda YeXHTga a'zo; 1999 yilgi Istanbul "
       "sammitida terrorizmga qarshi xalqaro markaz tuzish taklifi ma'qullandi. 1996 yil 21 iyunda Florensiyada Yevropa Ittifoqi bilan "
       "Sheriklik va hamkorlik bitimi imzolandi, 1999 yil 1 iyulda kuchga kirdi.",
       "29 октября 1993 года Узбекистан вступил в ЮНЕСКО; в тот же день 600-летие Улугбека включено в программу ЮНЕСКО. В июле 1995 "
       "года в Самарканде открыт Международный институт центральноазиатских исследований. В феврале 1992 года — членство в ОБСЕ; на "
       "Стамбульском саммите 1999 года одобрено предложение создать международный антитеррористический центр. 21 июня 1996 года во "
       "Флоренции подписано Соглашение о партнёрстве и сотрудничестве с Евросоюзом, вступившее в силу 1 июля 1999 года.",
       "On 29 October 1993 Uzbekistan joined UNESCO; that day Ulugbek's 600th anniversary entered UNESCO's programme. In July 1995 the "
       "International Institute for Central Asian Studies opened in Samarkand. February 1992: OSCE membership; at the 1999 Istanbul "
       "summit the proposal for an international anti-terrorist centre was approved. On 21 June 1996 the Partnership and Cooperation "
       "Agreement with the European Union was signed in Florence; it came into force on 1 July 1999.")),
    (L("MDH va SHHT", "СНГ и ШОС", "The CIS and the SCO"),
     L("1991 yil 8 dekabrda Belovejda Rossiya, Ukraina, Belarus rahbarlari MDHni tuzish shartnomasini imzoladi. 1991 yil 21 dekabrda "
       "Olmaotada 11 davlat, jumladan O'zbekiston, MDH muassisi bo'ldi: MDH \"davlat ham, davlatlar ustidagi tuzilma ham emas\". 1993 "
       "yil yanvarda Minskda MDH Nizomi. \"Shanxay beshligi\"ga (1996-1997) O'zbekiston 2001 yil 14-15 iyunda qo'shildi va u Shanxay "
       "hamkorlik tashkiloti bo'ldi; O'zbekiston - asoschilardan biri. 2004 yil yanvardan Toshkentda SHHTning Mintaqaviy aksilterror "
       "tuzilmasi ishlaydi; 2004 yil 17 iyunda SHHT Toshkent sammiti.",
       "8 декабря 1991 года в Беловежье лидеры России, Украины, Беларуси подписали соглашение о создании СНГ. 21 декабря 1991 года в "
       "Алма-Ате 11 государств, в том числе Узбекистан, стали учредителями СНГ: СНГ «не является ни государством, ни надгосударственным "
       "образованием». В январе 1993 года в Минске — Устав СНГ. К «Шанхайской пятёрке» (1996–1997) Узбекистан присоединился 14–15 июня "
       "2001 года, и она стала Шанхайской организацией сотрудничества; Узбекистан — один из основателей. С января 2004 года в Ташкенте "
       "работает Региональная антитеррористическая структура ШОС; 17 июня 2004 года — Ташкентский саммит ШОС.",
       "On 8 December 1991 at Belovezha the leaders of Russia, Ukraine and Belarus signed the agreement creating the CIS. On 21 December "
       "1991 in Alma-Ata 11 states, Uzbekistan among them, became its founders: the CIS \"is neither a state nor a supra-state body\". "
       "January 1993 in Minsk: the CIS Charter. Uzbekistan joined the \"Shanghai Five\" (1996-1997) on 14-15 June 2001, which then became "
       "the Shanghai Cooperation Organisation, with Uzbekistan as a founder. Since January 2004 the SCO's Regional Anti-Terrorist "
       "Structure has worked in Tashkent; on 17 June 2004 came the SCO Tashkent summit.")),
    (L("Qo'shnilar va Osiyo", "Соседи и Азия", "Neighbours and Asia"),
     L("Turkiya O'zbekiston mustaqilligini birinchi bo'lib tan oldi; 1991 yil 16-19 dekabrda I. Karimov Turkiyada bo'ldi, 1992 yil 28 "
       "aprelda elchixonalar ochildi. Qozog'iston bilan do'stlik shartnomasi 1992 yil 24 iyunda, abadiy do'stlik shartnomasi 1998 yil 31 "
       "oktabrda; Qirg'iziston bilan 1992 yil 29 sentabrda. Rossiya bilan 1992 yil 30 mayda shartnoma, 2004 yil 16 iyunda strategik "
       "sheriklik. Xitoy bilan 1992 yil 2-3 yanvarda diplomatik aloqa; Janubiy Koreya bilan 1992 yil mart (Asaka zavodi 1996 yil 25 "
       "martda ishga tushdi); Yaponiya 1991 yilda tan oldi. 1992 yilda O'zbekiston Iqtisodiy hamkorlik tashkiloti (EKO) a'zosi bo'ldi.",
       "Турция первой признала независимость Узбекистана; 16–19 декабря 1991 года И. Каримов был в Турции, 28 апреля 1992 года открыты "
       "посольства. С Казахстаном договор о дружбе — 24 июня 1992 года, о вечной дружбе — 31 октября 1998 года; с Кыргызстаном — 29 "
       "сентября 1992 года. С Россией — договор 30 мая 1992 года, стратегическое партнёрство — 16 июня 2004 года. С Китаем дипотношения — "
       "2–3 января 1992 года; с Южной Кореей — март 1992 года (Асакинский завод пущен 25 марта 1996 года); Япония признала в 1991 году. "
       "В 1992 году Узбекистан вступил в Организацию экономического сотрудничества (ЭКО).",
       "Turkey was the first to recognise Uzbekistan's independence; on 16-19 December 1991 I. Karimov was in Turkey, and embassies "
       "opened on 28 April 1992. With Kazakhstan, a friendship treaty on 24 June 1992 and a treaty of eternal friendship on 31 October "
       "1998; with Kyrgyzstan on 29 September 1992. With Russia, a treaty on 30 May 1992 and strategic partnership on 16 June 2004. "
       "Diplomatic ties with China on 2-3 January 1992; with South Korea in March 1992 (the Asaka plant started on 25 March 1996); Japan "
       "recognised it in 1991. In 1992 Uzbekistan joined the Economic Cooperation Organisation (ECO).")),
    (L("AQSh va Yevropa", "США и Европа", "The USA and Europe"),
     L("1992 yil 15-16 fevralda AQSh davlat kotibi Jeyms Beyker tashrifi bilan diplomatik aloqalar o'rnatildi; 1992 yil 16 martda "
       "Toshkentda birinchi bo'lib AQSh elchixonasi ochildi; O'zbekistonning Vashingtondagi elchixonasi 1996 yil 25 iyunda. 1993 yilda I. "
       "Karimov Germaniya (28 apreldan), Fransiya (28-30 oktabr, do'stlik shartnomasi) va Buyuk Britaniyaga (22-25 noyabr) tashrif "
       "buyurdi. 2003 yilda 80 mamlakat sheriklari bilan 2087 qo'shma korxona ishladi; O'zbekiston 140 mamlakat bilan savdo qiladi.",
       "15–16 февраля 1992 года с визитом госсекретаря США Джеймса Бейкера установлены дипотношения; 16 марта 1992 года в Ташкенте "
       "первым открылось посольство США; посольство Узбекистана в Вашингтоне — 25 июня 1996 года. В 1993 году И. Каримов посетил "
       "Германию (с 28 апреля), Францию (28–30 октября, договор о дружбе) и Великобританию (22–25 ноября). В 2003 году работали 2087 "
       "совместных предприятий с партнёрами из 80 стран; Узбекистан торгует со 140 странами.",
       "On 15-16 February 1992, with the visit of US Secretary of State James Baker, diplomatic relations were set up; on 16 March 1992 "
       "the US embassy was the first to open in Tashkent; Uzbekistan's embassy in Washington opened on 25 June 1996. In 1993 I. Karimov "
       "visited Germany (from 28 April), France (28-30 October, a friendship treaty) and the UK (22-25 November). In 2003, 2087 joint "
       "ventures worked with partners from 80 countries; Uzbekistan trades with 140 countries.")),
  ],
  sc=[MAP('globe', [
        ST(L("Toshkent dunyoga ochildi", "Ташкент открылся миру", "Tashkent opens to the world"), L("1991 yil oxiri: mustaqil davlat o'z tashqi siyosatini boshladi.",
           "Конец 1991 года: независимое государство начало свою внешнюю политику.", "Late 1991: the independent state began its own foreign policy."),
           hi={'UZB': '#13a58a'}, pins=[(_TAS[0], _TAS[1], L("Toshkent", "Ташкент", "Tashkent"))], focus=(69, 41, 1.6)),
        ST(L("Turkiya - birinchi tan oldi", "Турция — первой признала", "Turkey recognised it first"), L("1991 yil dekabr; elchixonalar 1992 yil 28 aprelda.",
           "Декабрь 1991; посольства — 28 апреля 1992.", "December 1991; embassies on 28 April 1992."),
           hi={'UZB': '#13a58a', 'TUR': '#e05d7b'}, pins=[(32.85, 39.93, L("Anqara", "Анкара", "Ankara"))], arcs=[_arc(32.85, 39.93)], focus=(50, 40, 1.4)),
        ST(L("Xitoy va Janubiy Koreya", "Китай и Южная Корея", "China and South Korea"), L("1992 yil yanvar va mart: diplomatik aloqalar.",
           "Январь и март 1992: дипломатические отношения.", "January and March 1992: diplomatic relations."),
           hi={'UZB': '#13a58a', 'CHN': '#ff8a3d', 'KOR': '#7c5cff'}, pins=[(116.4, 39.9, L("Pekin", "Пекин", "Beijing")), (126.98, 37.57, L("Seul", "Сеул", "Seoul"))],
           arcs=[_arc(116.4, 39.9), _arc(126.98, 37.57)], focus=(100, 40, 1.1)),
        ST(L("BMT: 1992 yil 2 mart", "ООН: 2 марта 1992", "The UN: 2 March 1992"), L("Nyu-Yorkdagi BMT; AQSh elchixonasi Toshkentda birinchi bo'lib ochildi (16 mart).",
           "ООН в Нью-Йорке; посольство США первым открылось в Ташкенте (16 марта).", "The UN in New York; the US embassy was the first to open in Tashkent (16 March)."),
           hi={'UZB': '#13a58a', 'USA': '#1d6fa5'}, pins=[(-74.0, 40.7, L("Nyu-York (BMT)", "Нью-Йорк (ООН)", "New York (UN)")), (-77.04, 38.9, L("Vashington", "Вашингтон", "Washington"))],
           arcs=[_arc(-74.0, 40.7)], focus=(-10, 45, 0.8)),
        ST(L("1993: Bonn, Parij, London", "1993: Бонн, Париж, Лондон", "1993: Bonn, Paris, London"), L("Germaniya, Fransiya, Buyuk Britaniyaga davlat tashriflari: shu uch poytaxt.",
           "Государственные визиты в Германию, Францию, Великобританию: эти три столицы.", "State visits to Germany, France and the UK: these three capitals."),
           hi={'UZB': '#13a58a', 'DEU': '#c9a227', 'FRA': '#c9a227', 'GBR': '#c9a227'},
           pins=[(7.1, 50.73, L("Bonn", "Бонн", "Bonn")), (2.35, 48.86, L("Parij", "Париж", "Paris")), (-0.13, 51.5, L("London", "Лондон", "London"))],
           arcs=[_arc(7.1, 50.73), _arc(2.35, 48.86), _arc(-0.13, 51.5)], focus=(30, 48, 1.3)),
        ST(L("1994: Yaponiya", "1994: Япония", "1994: Japan"), L("16-19 may: munosabatlarning asosiy prinsiplari haqida qo'shma bayonot.",
           "16–19 мая: совместное заявление об основных принципах отношений.", "16-19 May: a joint statement on the principles of relations."),
           hi={'UZB': '#13a58a', 'JPN': '#e05d7b'}, pins=[(139.7, 35.7, L("Tokio", "Токио", "Tokyo"))], arcs=[_arc(139.7, 35.7)], focus=(105, 40, 1.0)),
        ST(L("1996: Yevropa Ittifoqi", "1996: Евросоюз", "1996: the European Union"), L("21 iyun, Florensiya: Sheriklik va hamkorlik bitimi. Bitim Ittifoqning o'sha paytdagi 15 a'zosi bilan tuzildi.",
           "21 июня, Флоренция: Соглашение о партнёрстве и сотрудничестве. Соглашение заключено со всеми 15 тогдашними членами Союза.", "21 June, Florence: the Partnership and Cooperation Agreement, made with all 15 members the Union had then."),
           # the 15 members of the EU in 1996 (after the 1995 enlargement), all lit; Brussels is the seat of its institutions
           hi=dict({'UZB': '#13a58a'}, **{c: '#1d6fa5' for c in _EU15}),
           pins=[(11.25, 43.77, L("Florensiya", "Флоренция", "Florence")), (4.35, 50.85, L("Bryussel (YeI)", "Брюссель (ЕС)", "Brussels (EU)"))], arcs=[_arc(11.25, 43.77)], focus=(25, 48, 1.3)),
        ST(L("Natija: 120 dan ortiq davlat", "Итог: более 120 государств", "The result: over 120 states"), L("O'zbekistonni 120 dan ortiq davlat tan oldi - qo'shni Markaziy Osiyo respublikalari (Qozog'iston, Qirg'iziston, Tojikiston, Turkmaniston) va Mo'g'uliston, arab davlatlari (Saudiya Arabistoni, BAA, Qatar, Quvayt, Ummon, Iordaniya), Yevropaning ko'plab davlatlari, Osiyodan tortib Afrika (Misr, Jazoir, Marokash, Tunis, Liviya, Nigeriya, JAR), Amerika (AQSh, Kanada, Braziliya) va Okeaniyagacha (Avstraliya, Yangi Zelandiya). Toshkentda 43 elchixona; O'zbekiston 140 mamlakat bilan savdo qiladi.",
           "Узбекистан признали более 120 государств — соседние республики Центральной Азии (Казахстан, Кыргызстан, Таджикистан, Туркменистан) и Монголия, арабские государства (Саудовская Аравия, ОАЭ, Катар, Кувейт, Оман, Иордания), многие страны Европы, от Азии до Африки (Египет, Алжир, Марокко, Тунис, Ливия, Нигерия, ЮАР), Америки (США, Канада, Бразилия) и Океании (Австралия, Новая Зеландия). В Ташкенте 43 посольства; Узбекистан торгует со 140 странами.",
           "Over 120 states recognised Uzbekistan: its Central Asian neighbours (Kazakhstan, Kyrgyzstan, Tajikistan, Turkmenistan) and Mongolia, the Arab states (Saudi Arabia, the UAE, Qatar, Kuwait, Oman, Jordan), many countries of Europe, and from Asia to Africa (Egypt, Algeria, Morocco, Tunisia, Libya, Nigeria, South Africa), the Americas (USA, Canada, Brazil) and Oceania (Australia, New Zealand). 43 embassies in Tashkent; Uzbekistan trades with 140 countries."),
           # owner 2026-12-23: Africa and Oceania were missing. The countries named are examples of states with diplomatic relations with
           # Uzbekistan (teacher: please check the list against the lecture / the Foreign Ministry's list).
           hi={'UZB': '#13a58a', 'TUR': '#e05d7b', 'CHN': '#ff8a3d', 'KOR': '#7c5cff', 'USA': '#1d6fa5', 'DEU': '#c9a227', 'FRA': '#c9a227', 'GBR': '#c9a227', 'JPN': '#e05d7b', 'ITA': '#1d6fa5', 'RUS': '#3a7d44', 'IND': '#3a7d44', 'PAK': '#3a7d44', 'IRN': '#3a7d44',
               'EGY': '#e9a23b', 'DZA': '#e9a23b', 'MAR': '#e9a23b', 'TUN': '#e9a23b', 'LBY': '#e9a23b', 'NGA': '#e9a23b', 'ZAF': '#e9a23b', 'CAN': '#1d6fa5', 'BRA': '#43aa8b', 'AUS': '#ff7aa8', 'NZL': '#ff7aa8',
               # owner 2026-12-24: the Central Asian neighbours, Mongolia, the Arab states and more of Europe as well
               **{c: '#13a58a' for c in ['KAZ', 'KGZ', 'TJK', 'TKM', 'MNG', 'AZE', 'GEO']}, **{c: '#3a7d44' for c in ['SAU', 'ARE', 'QAT', 'KWT', 'OMN', 'BHR', 'JOR']},
               **{c: '#1d6fa5' for c in ['ESP', 'NLD', 'BEL', 'AUT', 'CHE', 'POL', 'CZE', 'HUN', 'SWE', 'NOR', 'FIN', 'DNK', 'GRC', 'PRT', 'UKR', 'BLR', 'ROU', 'BGR', 'LVA', 'LTU', 'EST']},
               **{c: '#ff8a3d' for c in ['MYS', 'IDN', 'VNM', 'THA', 'SGP', 'ISR', 'ARG', 'MEX']}},
           focus=(58, 38, 1.05)),
      ]),
      SCH(nodes=[
        N('uz', L("O'zbekiston", "Узбекистан", "Uzbekistan"), 0, 0, '#13a58a', '🇺🇿'),
        N('un', L("BMT (1992.03.02)", "ООН (02.03.1992)", "UN (2 Mar 1992)"), -3, 1.6, '#1d6fa5', '🇺🇳'),
        N('os', L("YeXHT (1992.02)", "ОБСЕ (02.1992)", "OSCE (Feb 1992)"), 0, 2.2, '#7c5cff', '🕊️'),
        N('un2', L("UNESKO (1993.10.29)", "ЮНЕСКО (29.10.1993)", "UNESCO (29 Oct 1993)"), 3, 1.6, '#c9a227', '🏛️'),
        N('cis', L("MDH (1991.12.21)", "СНГ (21.12.1991)", "CIS (21 Dec 1991)"), -3, -1.6, '#e05d7b', '🤝'),
        N('eco', L("EKO (1992)", "ЭКО (1992)", "ECO (1992)"), 0, -2.2, '#ff8a3d', '💱'),
        N('sco', L("SHHT (2001.06.15)", "ШОС (15.06.2001)", "SCO (15 Jun 2001)"), 3, -1.6, '#3a7d44', '🛡️'),
      ], links=[('uz', 'un'), ('uz', 'os'), ('uz', 'un2'), ('uz', 'cis'), ('uz', 'eco'), ('uz', 'sco')], st=[
        ST(L("MDH: 1991 yil 21 dekabr", "СНГ: 21 декабря 1991", "CIS: 21 December 1991"), L("Olmaota deklaratsiyasi: 11 muassis davlat, ular orasida O'zbekiston.",
           "Алма-Атинская декларация: 11 государств-учредителей, среди них Узбекистан.", "The Alma-Ata Declaration: 11 founding states, Uzbekistan among them."), on=['uz', 'cis']),
        ST(L("YeXHT va BMT: 1992", "ОБСЕ и ООН: 1992", "OSCE and UN: 1992"), L("Fevralda YeXHT, 2 martda BMT: jahon hamjamiyatining teng huquqli a'zosi.",
           "В феврале — ОБСЕ, 2 марта — ООН: равноправный член мирового сообщества.", "OSCE in February, the UN on 2 March: an equal member of the world community."), on=['uz', 'cis', 'os', 'un']),
        ST(L("EKO: 1992", "ЭКО: 1992", "ECO: 1992"), L("Pokiston, Eron va Turkiya tuzgan Iqtisodiy hamkorlik tashkiloti.", "Организация экономического сотрудничества, созданная Пакистаном, Ираном и Турцией.",
           "The Economic Cooperation Organisation founded by Pakistan, Iran and Turkey."), on=['uz', 'cis', 'os', 'un', 'eco']),
        ST(L("UNESKO: 1993", "ЮНЕСКО: 1993", "UNESCO: 1993"), L("Ulug'bekning 600 yilligi UNESKO dasturida.", "600-летие Улугбека — в программе ЮНЕСКО.",
           "Ulugbek's 600th anniversary on UNESCO's programme."), on=['uz', 'cis', 'os', 'un', 'eco', 'un2']),
        ST(L("SHHT: 2001", "ШОС: 2001", "SCO: 2001"), L("\"Shanxay beshligi\" O'zbekiston qo'shilishi bilan SHHTga aylandi; aksilterror tuzilmasi Toshkentda.",
           "С вступлением Узбекистана «Шанхайская пятёрка» стала ШОС; антитеррористическая структура — в Ташкенте.",
           "With Uzbekistan joining, the Shanghai Five became the SCO; its anti-terrorist structure is in Tashkent."), on=['uz', 'cis', 'os', 'un', 'eco', 'un2', 'sco']),
      ]),
  ],
  quiz=[
    Q(L("O'zbekiston BMTga a'zo bo'lgach, Toshkentda nima ochildi?", "Что открылось в Ташкенте после вступления в ООН?", "What opened in Tashkent after Uzbekistan joined the UN?"),
      [L("BMT vakolatxonasi", "Представительство ООН", "A UN office"),
       L("NATO bazasi", "База НАТО", "A NATO base"),
       L("BMT shtab-kvartirasi", "Штаб-квартира ООН", "The UN headquarters"),
       L("Xalqaro sud", "Международный суд", "The International Court")], 0,
      L("Keyinchalik BMT Bosh kotibi Kofi Annan ham Toshkentga tashrif buyurdi.", "Позже Ташкент посетил Кофи Аннан.", "Later UN Secretary-General Kofi Annan visited.")),
    Q(L("O'zbekiston mustaqilligini birinchi bo'lib qaysi davlat tan olgan?", "Какая страна первой признала независимость Узбекистана?", "Which country first recognised Uzbekistan's independence?"),
      [L("Turkiya", "Турция", "Turkey"), L("AQSh", "США", "the USA"), L("Rossiya", "Россия", "Russia"), L("Xitoy", "Китай", "China")], 0,
      L("Turkiya; I. Karimov 1991 yil dekabrda u yerga tashrif buyurdi.", "Турция; И. Каримов посетил её в декабре 1991 года.", "Turkey; I. Karimov visited it in December 1991.")),
    Q(L("O'zbekiston qanday xalqaro xavfsizlik g'oyasini ilgari surdi?", "Какую идею безопасности выдвинул Узбекистан?", "Which security idea did Uzbekistan put forward?"),
      [L("Markaziy Osiyoni yadro qurolidan xoli zona qilish", "Сделать Центральную Азию безъядерной зоной", "Making Central Asia a nuclear-weapon-free zone"),
       L("Yadro quroli yaratish", "Создать ядерное оружие", "Building nuclear weapons"),
       L("Harbiy blok tuzish", "Создать военный блок", "Forming a military bloc"),
       L("Chegaralarni ochiq qoldirish", "Открыть все границы", "Leaving all borders open")], 0,
      L("Bu g'oya BMT minbarida aytilib, Toshkentda seminar va konferensiyalarda muhokama qilindi.", "Идею обсуждали на семинаре и конференции в Ташкенте.", "It was discussed at a seminar and a conference in Tashkent.")),
    Q(L("SHHTning Mintaqaviy aksilterror tuzilmasi qaysi shaharda?", "Где находится РАТС ШОС?", "Where is the SCO Regional Anti-Terrorist Structure?"),
      [L("Toshkent", "Ташкент", "Tashkent"), L("Pekin", "Пекин", "Beijing"), L("Moskva", "Москва", "Moscow"), L("Olmaota", "Алматы", "Almaty")], 0,
      L("Toshkentda, 2004 yil yanvardan; Kotibiyat esa Pekinda.", "В Ташкенте, с января 2004; Секретариат — в Пекине.", "Tashkent, from January 2004; the Secretariat is in Beijing.")),
  ])

# ------------------------------------------------------------------------------------------------ 9
T(id='yot9', ic='📈',
  t=L("Yangi O'zbekiston islohotlari va xalqaro reytinglar", "Реформы Нового Узбекистана и международные рейтинги",
      "New Uzbekistan's reforms and international ratings"),
  why=L("Investor, davlat yoki xalqaro tashkilot biror mamlakat bilan hamkorlik qilishdan oldin uning reytinglarini ko'radi. Mavzu "
        "Prezident Sh.M. Mirziyoyev davrida O'zbekistonning xalqaro imiji va reytinglardagi o'rnini yaxshilash siyosatini, shu maqsadda "
        "qabul qilingan hujjatlarni va asosiy indekslardagi raqamlarni ko'rsatadi.",
        "Прежде чем сотрудничать со страной, инвестор, государство или международная организация смотрят на её рейтинги. Тема "
        "показывает политику улучшения международного имиджа и места Узбекистана в рейтингах при Президенте Ш. М. Мирзиёеве, принятые "
        "для этого документы и цифры основных индексов.",
        "Before working with a country, an investor, a state or an international organisation looks at its ratings. This topic shows "
        "the policy of improving Uzbekistan's international image and its place in the ratings under President Sh.M. Mirziyoyev, the "
        "documents adopted for it, and the figures in the main indices."),
  th=[
    (L("Reyting nima uchun kerak?", "Зачем нужны рейтинги?", "Why ratings matter"),
     L("Reytingda yuqori o'rin mamlakatning ochiqligi, shaffofligi va iqtisodiy salohiyatini ko'rsatadi. Ma'ruzaga ko'ra dunyoda 160 dan "
       "ortiq xalqaro reyting bor, ulardan 50 ga yaqini juda ta'sirli: Global raqobatbardoshlik, Biznes yuritish, Iqtisodiy erkinlik, "
       "Global innovatsion indeks, Inson taraqqiyoti indeksi va boshqalar. Kredit reytinglari - Standard & Poor's, Moody's, Fitch "
       "Ratings - investitsiya jalb qilishda alohida o'rin tutadi.",
       "Высокое место в рейтинге показывает открытость, прозрачность и экономический потенциал страны. По лекции, в мире более 160 "
       "международных рейтингов, около 50 из них очень влиятельны: Глобальная конкурентоспособность, Ведение бизнеса, Экономическая "
       "свобода, Глобальный инновационный индекс, Индекс человеческого развития и другие. Кредитные рейтинги — Standard & Poor's, "
       "Moody's, Fitch Ratings — особенно важны для привлечения инвестиций.",
       "A high place in a rating shows a country's openness, transparency and economic potential. According to the lecture there are "
       "over 160 international ratings, about 50 of them very influential: Global Competitiveness, Doing Business, Economic Freedom, "
       "the Global Innovation Index, the Human Development Index and others. Credit ratings (Standard & Poor's, Moody's, Fitch Ratings) "
       "matter especially for attracting investment.")),
    (L("Harakatlar strategiyasi 2017-2021", "Стратегия действий 2017–2021", "The Action Strategy 2017-2021"),
     L("Islohotlar dasturi - 2017-2021 yillarda O'zbekistonni rivojlantirishning beshta ustuvor yo'nalishi bo'yicha Harakatlar "
       "strategiyasi (Prezident farmoni, 2017 yil 7 fevral): 1) davlat va jamiyat qurilishi; 2) qonun ustuvorligi va sud-huquq "
       "tizimi; 3) iqtisodiyotni rivojlantirish va liberallashtirish; 4) ijtimoiy soha; 5) xavfsizlik, millatlararo totuvlik, diniy "
       "bag'rikenglik va tashqi siyosat. Uning doirasida mamlakatning xalqaro mavqeini ko'tarish va reytinglarda xolis baholanishini "
       "ta'minlash vazifasi qo'yildi.",
       "Программа реформ — Стратегия действий по пяти приоритетным направлениям развития Узбекистана в 2017–2021 годах (указ "
       "Президента, 7 февраля 2017 года): 1) государственное и общественное строительство; 2) верховенство закона и судебно-правовая "
       "система; 3) развитие и либерализация экономики; 4) социальная сфера; 5) безопасность, межнациональное согласие, религиозная "
       "толерантность и внешняя политика. В её рамках поставлена задача поднять международный авторитет страны и обеспечить её "
       "объективную оценку в рейтингах.",
       "The reform programme was the Action Strategy on five priority areas for developing Uzbekistan in 2017-2021 (presidential "
       "decree, 7 February 2017): 1) building the state and society; 2) the rule of law and the judicial system; 3) developing and "
       "liberalising the economy; 4) the social sphere; 5) security, interethnic harmony, religious tolerance and foreign policy. "
       "Within it, the task was set to raise the country's standing and have it judged fairly in the ratings.")),
    (L("\"Biznes yuritish\" reytingi", "Рейтинг «Ведение бизнеса»", "The Doing Business rating"),
     L("2018 yil 5 fevraldagi Prezident qarori: so'nggi 5 yilda Jahon banki va Xalqaro moliya korporatsiyasining \"Biznes yuritish\" "
       "reytingida O'zbekiston 190 mamlakat orasida 146-o'rindan 76-o'ringa ko'tarildi; maqsad - 2022 yilgacha birinchi yigirmatalik "
       "darajasidagi sharoit. Muammolar: qurilish ruxsatnomasi, mulkni ro'yxatdan o'tkazish, tashqi savdodagi ortiqcha byurokratiya. 2018 "
       "yil 13 iyuldagi qaror bilan Loyiha boshqaruvi milliy agentligiga reytinglarni chuqur o'rganish topshirildi. (Ma'ruzadan tashqari: "
       "\"Doing Business 2020\" hisobotida O'zbekiston 69-o'rinda.)",
       "Постановление Президента от 5 февраля 2018 года: за последние 5 лет в рейтинге «Ведение бизнеса» Всемирного банка и МФК "
       "Узбекистан поднялся среди 190 стран со 146-го на 76-е место; цель — к 2022 году условия уровня первой двадцатки. Проблемы: "
       "разрешения на строительство, регистрация собственности, лишняя бюрократия во внешней торговле. Постановлением от 13 июля 2018 "
       "года Национальному агентству проектного управления поручено глубоко изучить рейтинги. (Вне лекции: в докладе «Doing Business "
       "2020» Узбекистан на 69-м месте.)",
       "The presidential decision of 5 February 2018: over the past 5 years Uzbekistan rose in the World Bank and IFC Doing Business "
       "rating from 146th to 76th of 190 countries; the aim was top-20-level conditions by 2022. The problems: building permits, "
       "property registration and excess red tape in foreign trade. A decision of 13 July 2018 told the National Agency for Project "
       "Management to study the ratings in depth. (Beyond the lecture: in Doing Business 2020 Uzbekistan was 69th.)")),
    (L("2019 yil 25 fevral qarori", "Постановление от 25 февраля 2019 года", "The decision of 25 February 2019"),
     L("\"O'zbekiston Respublikasining xalqaro reytinglar va indekslardagi o'rnini yaxshilash chora-tadbirlari to'g'risida\"gi qaror "
       "uch yo'nalishni belgiladi: 1) reytinglardagi o'rinni monitoring qilish va baholashning Milliy monitoring tizimi; 2) davlat "
       "xizmatlari sifatini tekshirish uchun \"sirli mijoz\" instituti; 3) \"O'zbekiston Respublikasi xalqaro reytinglarda\" yagona "
       "portali. Toshkent davlat yuridik universitetiga Huquq ustuvorligi indeksi bo'yicha milliy monitoring topshirildi.",
       "Постановление «О мерах по улучшению позиций Республики Узбекистан в международных рейтингах и индексах» определило три "
       "направления: 1) Национальная система мониторинга и оценки позиций в рейтингах; 2) институт «тайного покупателя» для проверки "
       "качества госуслуг; 3) единый портал «Республика Узбекистан в международных рейтингах». Ташкентскому государственному "
       "юридическому университету поручен национальный мониторинг по Индексу верховенства права.",
       "The decision \"On measures to improve the Republic of Uzbekistan's position in international ratings and indices\" set three "
       "directions: 1) a National monitoring system to track and assess the country's place in ratings; 2) a \"mystery customer\" "
       "scheme to test public services; 3) a single portal, \"The Republic of Uzbekistan in international ratings\". Tashkent State "
       "University of Law was given national monitoring of the Rule of Law Index.")),
    (L("Qonunlar sifati va oliy ta'lim", "Качество законов и высшее образование", "Quality of law and higher education"),
     L("2019 yil 2 noyabrdagi PQ-4502 qarori - huquqiy monitoringning zamonaviy mexanizmlari: har bir hujjat qonunchilik texnikasi "
       "talablariga mos bo'lsa, normalar ziddiyati va korrupsiya xavfi kamayadi. 2020 yil 19 maydagi farmon Adliya vazirligiga "
       "reytinglarga to'sqinlik qilayotgan huquqiy omillarni o'rganishni yukladi. 2019 yil 8 oktabrda Oliy ta'limni 2030 yilgacha "
       "rivojlantirish konsepsiyasi: kamida 10 oliygohni QS, THE yoki ARWU reytingining birinchi 1000 taligiga, O'zMU va SamDUni "
       "birinchi 500 taligiga kiritish.",
       "Постановление ПП-4502 от 2 ноября 2019 года — современные механизмы правового мониторинга: если каждый документ отвечает "
       "требованиям законодательной техники, уменьшаются коллизии норм и риск коррупции. Указ от 19 мая 2020 года поручил Министерству "
       "юстиции изучить правовые факторы, мешающие росту в рейтингах. 8 октября 2019 года — Концепция развития высшего образования до "
       "2030 года: не менее 10 вузов — в первую 1000 рейтингов QS, THE или ARWU, НУУз и СамГУ — в первые 500.",
       "Decision PQ-4502 of 2 November 2019 set modern mechanisms of legal monitoring: if every act meets the rules of legislative "
       "drafting, conflicting norms and the risk of corruption shrink. A decree of 19 May 2020 told the Ministry of Justice to study the "
       "legal factors holding the country back in ratings. On 8 October 2019 came the Concept for developing higher education to 2030: "
       "at least 10 universities in the top 1000 of QS, THE or ARWU, with the National University and Samarkand State University in the "
       "top 500.")),
    (L("Indekslardagi raqamlar (2019-2020)", "Цифры в индексах (2019–2020)", "Figures in the indices (2019-2020)"),
     L("Ma'ruzada keltirilgan raqamlar: Transparency International korrupsiyani qabul qilish indeksi 2019 - 153-o'rin, 25 ball (2018 "
       "yilda 23 ball); Huquq ustuvorligi indeksi 2019 - 92-o'rin; \"Chegarasiz reportyorlar\" matbuot erkinligi indeksi - 156-o'rin "
       "(2019 yilda 160); The Economist Intelligence Unit demokratiya indeksi - 165 davlat ichida 157-o'rin. Ma'ruza muallifi bu "
       "ko'rsatkichlarni yaxshilash uchun sud-huquq, ommaviy axborot erkinligi va saylov tizimini isloh qilishni zarur deb hisoblaydi.",
       "Цифры из лекции: Индекс восприятия коррупции Transparency International 2019 — 153-е место, 25 баллов (в 2018 году 23); Индекс "
       "верховенства права 2019 — 92-е место; Индекс свободы прессы «Репортёров без границ» — 156-е место (в 2019 году 160-е); Индекс "
       "демократии The Economist Intelligence Unit — 157-е место из 165 государств. Автор лекции считает, что для роста нужны реформы "
       "судебно-правовой системы, свободы СМИ и избирательной системы.",
       "Figures from the lecture: Transparency International's Corruption Perceptions Index 2019, 153rd place with 25 points (23 in "
       "2018); the Rule of Law Index 2019, 92nd; Reporters Without Borders' press freedom index, 156th (160th in 2019); The Economist "
       "Intelligence Unit's Democracy Index, 157th of 165 states. The lecture's author holds that improving them needs reform of the "
       "courts, media freedom and the electoral system.")),
    (L("Yangi O'zbekiston (ma'ruzadan tashqari)", "Новый Узбекистан (вне лекции)", "New Uzbekistan (beyond the lecture)"),
     L("Keyingi bosqichni ma'ruza qamrab olmaydi; umumma'lum faktlar: 2022 yil 28 yanvarda 2022-2026 yillarga mo'ljallangan Yangi "
       "O'zbekistonning taraqqiyot strategiyasi qabul qilindi (yetti ustuvor yo'nalish). 2023 yil 30 aprelda referendumda yangi tahrirdagi "
       "Konstitutsiya qabul qilindi va 1 maydan kuchga kirdi. O'qituvchi bu qismni darslik bilan solishtirsin.",
       "Следующий этап лекция не охватывает; общеизвестные факты: 28 января 2022 года принята Стратегия развития Нового Узбекистана на "
       "2022–2026 годы (семь приоритетных направлений). 30 апреля 2023 года на референдуме принята Конституция в новой редакции, "
       "вступившая в силу с 1 мая. Преподавателю стоит сверить эту часть с учебником.",
       "The lecture does not cover the next stage; well-known facts: on 28 January 2022 the Development Strategy of New Uzbekistan for "
       "2022-2026 was adopted (seven priority areas). On 30 April 2023 a referendum adopted the Constitution in a new version, in force "
       "from 1 May. The teacher should check this part against the textbook.")),
  ],
  sc=[SCH(nodes=[
        N('c', L("Harakatlar strategiyasi 2017-2021", "Стратегия действий 2017–2021", "Action Strategy 2017-2021"), 0, 0, '#c9a227', '⭐'),
        N('s1', L("1. Davlat va jamiyat qurilishi", "1. Государственное и общественное строительство", "1. Building state and society"), -3.2, 1.5, '#1d6fa5', '🏛️'),
        N('s2', L("2. Qonun ustuvorligi, sud", "2. Верховенство закона, суд", "2. Rule of law, courts"), 0, 2.4, '#7c5cff', '⚖️'),
        N('s3', L("3. Iqtisodiyot", "3. Экономика", "3. The economy"), 3.2, 1.5, '#13a58a', '📈'),
        N('s4', L("4. Ijtimoiy soha", "4. Социальная сфера", "4. The social sphere"), -2.2, -2, '#e05d7b', '🏥'),
        N('s5', L("5. Xavfsizlik, totuvlik, tashqi siyosat", "5. Безопасность, согласие, внешняя политика", "5. Security, harmony, foreign policy"), 2.2, -2, '#ff8a3d', '🛡️'),
      ], links=[('c', 's1'), ('c', 's2'), ('c', 's3'), ('c', 's4'), ('c', 's5')], st=[
        ST(L("Beshta ustuvor yo'nalish", "Пять приоритетных направлений", "Five priority areas"),
           L("Prezidentning 2017 yil 7 fevraldagi PF-4947-son farmoni bilan \"2017-2021 yillarda O'zbekiston Respublikasini rivojlantirishning beshta "
             "ustuvor yo'nalishi bo'yicha Harakatlar strategiyasi\" qabul qilindi. Loyiha avval xalq muhokamasiga qo'yildi. Strategiya har yili alohida "
             "davlat dasturi orqali bajarildi va har bir yilga nom berildi: 2017 - \"Xalq bilan muloqot va inson manfaatlari yili\", 2018 - \"Faol "
             "tadbirkorlik, innovatsion g'oyalar va texnologiyalarni qo'llab-quvvatlash yili\". Bino - shu strategiya: har bir qavat - bitta yo'nalish.",
             "Указом Президента УП-4947 от 7 февраля 2017 года принята «Стратегия действий по пяти приоритетным направлениям развития Республики "
             "Узбекистан в 2017–2021 годах». Проект сначала вынесли на всенародное обсуждение. Стратегию выполняли через ежегодные государственные "
             "программы, и каждый год получал название: 2017 — «Год диалога с народом и интересов человека», 2018 — «Год поддержки активного "
             "предпринимательства, инновационных идей и технологий». Здание — эта стратегия: каждый этаж — одно направление.",
             "Presidential decree UP-4947 of 7 February 2017 adopted the \"Action Strategy on the five priority areas of development of the Republic "
             "of Uzbekistan in 2017-2021\". The draft was first put to public discussion. It was carried out through a state programme each year, and "
             "each year had a name: 2017 the \"Year of dialogue with the people and human interests\", 2018 the \"Year of support for active "
             "entrepreneurship, innovative ideas and technologies\". The building is the strategy: each storey is one area."), on=['c']),
        # owner 2026-12-24: "building each storey should show one step of development at a time": one step per storey
        ST(L("1-qavat: davlat va jamiyat qurilishi", "1-й этаж: государственное и общественное строительство", "Storey 1: building the state and society"),
           L("Birinchi qavat - davlat va jamiyat qurilishini takomillashtirish: parlament va siyosiy partiyalar rolini oshirish, davlat "
             "boshqaruvini isloh qilish, odamlar bilan bevosita muloqot (Prezidentning virtual va Xalq qabulxonalari).",
             "Первый этаж — совершенствование государственного и общественного строительства: рост роли парламента и политических партий, "
             "реформа госуправления, прямой диалог с людьми (виртуальная и Народные приёмные Президента).",
             "The first storey is improving the building of the state and society: a larger role for parliament and political parties, reform of "
             "public administration, direct dialogue with people (the President's virtual and People's reception offices)."), on=['c', 's1']),
        ST(L("2-qavat: qonun ustuvorligi va sud", "2-й этаж: верховенство закона и суд", "Storey 2: the rule of law and the courts"),
           L("Ikkinchi qavat - qonun ustuvorligini ta'minlash va sud-huquq tizimini isloh qilish: sud mustaqilligi, fuqarolar huquqlarini "
             "kafolatli himoya qilish, korrupsiyaga qarshi kurash.",
             "Второй этаж — обеспечение верховенства закона и реформа судебно-правовой системы: независимость суда, надёжная защита прав граждан, "
             "борьба с коррупцией.",
             "The second storey is the rule of law and reform of the judicial system: judicial independence, reliable protection of citizens' rights "
             "and the fight against corruption."), on=['c', 's1', 's2']),
        ST(L("3-qavat: iqtisodiyot", "3-й этаж: экономика", "Storey 3: the economy"),
           L("Uchinchi qavat - iqtisodiyotni rivojlantirish va liberallashtirish. 2017 yil 5 sentabrdan valyuta siyosati liberallashtirildi: "
             "so'm erkin almashtiriladigan bo'ldi, kurslar yagona bo'ldi. Soliq tizimi soddalashtirildi, tadbirkorlar uchun tekshiruvlar kamaytirildi, "
             "investitsiya muhiti yaxshilandi - \"Biznes yuritish\" reytingi shu yo'nalishning ko'zgusi.",
             "Третий этаж — развитие и либерализация экономики. С 5 сентября 2017 года либерализована валютная политика: сум стал свободно "
             "конвертируемым, курсы унифицированы. Упрощена налоговая система, сократились проверки бизнеса, улучшен инвестиционный климат — "
             "рейтинг «Ведение бизнеса» отражает это направление.",
             "The third storey is developing and liberalising the economy. From 5 September 2017 currency policy was liberalised: the sum became "
             "freely convertible and the exchange rates were unified. The tax system was simplified, inspections of businesses were cut and the "
             "investment climate improved, mirrored by the Doing Business rating."), on=['c', 's1', 's2', 's3']),
        ST(L("4-qavat: ijtimoiy soha", "4-й этаж: социальная сфера", "Storey 4: the social sphere"),
           L("To'rtinchi qavat - ijtimoiy sohani rivojlantirish: aholi bandligi va real daromadlarini oshirish, sog'liqni saqlash, ta'lim, "
             "arzon uy-joy, yoshlar va ayollarni qo'llab-quvvatlash.",
             "Четвёртый этаж — развитие социальной сферы: занятость и реальные доходы населения, здравоохранение, образование, доступное жильё, "
             "поддержка молодёжи и женщин.",
             "The fourth storey is the social sphere: jobs and people's real incomes, health care, education, affordable housing, and support for "
             "young people and women."), on=['c', 's1', 's2', 's3', 's4']),
        ST(L("5-qavat: xavfsizlik va tashqi siyosat", "5-й этаж: безопасность и внешняя политика", "Storey 5: security and foreign policy"),
           L("Beshinchi qavat - xavfsizlik, millatlararo totuvlik, diniy bag'rikenglik va o'zaro manfaatli, ochiq tashqi siyosat, avvalo Markaziy "
             "Osiyo qo'shnilari bilan. 2021 yil - \"Yoshlarni qo'llab-quvvatlash va aholi salomatligini mustahkamlash yili\" bilan strategiya "
             "yakunlandi; uning davomi - 2022 yil 28 yanvardagi PF-60-son farmon bilan qabul qilingan 2022-2026 yillarga mo'ljallangan Yangi "
             "O'zbekistonning taraqqiyot strategiyasi. Bino tayyor: besh qavatning hammasi bir poydevorda turadi.",
             "Пятый этаж — безопасность, межнациональное согласие, религиозная толерантность и взаимовыгодная открытая внешняя политика, прежде "
             "всего с соседями по Центральной Азии. 2021 год — «Год поддержки молодёжи и укрепления здоровья населения» — завершил стратегию; её "
             "продолжение — Стратегия развития Нового Узбекистана на 2022–2026 годы, принятая указом УП-60 от 28 января 2022 года. Здание готово: "
             "все пять этажей стоят на одном фундаменте.",
             "The fifth storey is security, interethnic harmony, religious tolerance and an open foreign policy of mutual benefit, first of all with "
             "the Central Asian neighbours. 2021, the \"Year of support for young people and strengthening public health\", completed the strategy; "
             "it was followed by the Development Strategy of New Uzbekistan for 2022-2026, adopted by decree UP-60 of 28 January 2022. The building "
             "is finished: all five storeys stand on one foundation."), on=['c', 's1', 's2', 's3', 's4', 's5']),
      ]),
      BARS(L("o'rin (kichik - yaxshi)", "место (меньше — лучше)", "rank (lower is better)"),
           [(L("Taxminan 2013", "Около 2013", "About 2013"), 146), (L("2018 boshi", "Начало 2018", "Early 2018"), 76), (L("Doing Business 2020", "Doing Business 2020", "Doing Business 2020"), 69)], [
        ST(L("\"Biznes yuritish\": 190 mamlakat", "«Ведение бизнеса»: 190 стран", "Doing Business: 190 countries"), L("Besh yil oldin 146-o'rin edi.",
           "Пять лет назад — 146-е место.", "Five years earlier, 146th."), on=[0]),
        ST(L("76-o'rin", "76-е место", "76th"), L("2018 yil 5 fevraldagi qarorda qayd etilgan: 70 pog'ona yuqoriga.", "Отмечено в постановлении от 5 февраля 2018: на 70 позиций выше.",
           "Noted in the decision of 5 February 2018: 70 places up."), on=[0, 1]),
        ST(L("69-o'rin", "69-е место", "69th"), L("Ma'ruzadan tashqari: \"Doing Business 2020\" hisoboti. Chiziq qancha uzun bo'lsa, o'rin shuncha yaxshi.",
           "Вне лекции: доклад «Doing Business 2020». Чем длиннее полоса, тем лучше место.", "Beyond the lecture: the Doing Business 2020 report. The longer the bar, the better the rank."), on=[0, 1, 2]),
      ], rank=190, title=L("\"Biznes yuritish\" reytingi: O'zbekistonning o'rni", "Рейтинг «Ведение бизнеса»: место Узбекистана", "Doing Business ranking: Uzbekistan's place"),
         note=L("Chiziq - 190 mamlakat ichidagi o'rin: qancha uzun bo'lsa, o'rin shuncha yaxshi; o'ngdagi raqam - o'rin.",
                "Полоса — место среди 190 стран: чем длиннее, тем лучше место; число справа — само место.",
                "Bar = the place among 190 countries: the longer it is, the better the place; the number on the right is the place.")),
  ],
  quiz=[
    Q(L("Harakatlar strategiyasining yo'nalishlariga qaysi biri kiradi?", "Что входит в направления Стратегии действий?", "Which is one of the Action Strategy's areas?"),
      [L("Qonun ustuvorligi va sud-huquq tizimini isloh qilish", "Верховенство закона и реформа судебной системы", "The rule of law and reform of the judicial system"),
       L("Kosmosni o'zlashtirish", "Освоение космоса", "Space exploration"),
       L("Harbiy blokka kirish", "Вступление в военный блок", "Joining a military bloc"),
       L("Valyutani bekor qilish", "Отмена валюты", "Abolishing the currency")], 0,
      L("Shuningdek: davlat va jamiyat qurilishi, iqtisodiyot, ijtimoiy soha, xavfsizlik va tashqi siyosat.", "Также: государство, экономика, социальная сфера, безопасность.", "Also: state and society, the economy, the social sphere, security and foreign policy.")),
    Q(L("Doing Business reytingida o'rinni yaxshilashga nimalar to'sqinlik qilardi?", "Что мешало подняться в рейтинге Doing Business?", "What held Uzbekistan back in the Doing Business rating?"),
      [L("Qurilish ruxsatnomalari, mulkni ro'yxatdan o'tkazish va tashqi savdodagi ortiqcha byurokratiya", "Разрешения на строительство, регистрация собственности и бюрократия во внешней торговле", "Building permits, property registration and red tape in foreign trade"),
       L("Aholining kamligi", "Малое население", "A small population"),
       L("Iqlim", "Климат", "The climate"),
       L("Dengiz yo'qligi", "Отсутствие моря", "No sea")], 0,
      L("Shu sabab Loyihalarni boshqarish agentligiga reytinglarni chuqur o'rganish topshirildi.", "Агентству поручили изучить рейтинги.", "The Project Management Agency was told to study the ratings.")),
    Q(L("PQ-4502 qarori nimaga bag'ishlangan?", "Чему посвящено постановление ПП-4502?", "What is decision PQ-4502 about?"),
      [L("Huquqiy monitoring va qonunlar ijrosi samaradorligi", "Правовой мониторинг и эффективность исполнения законов", "Legal monitoring and effective enforcement of laws"),
       L("Oliy ta'lim konsepsiyasi", "Концепция высшего образования", "The higher-education concept"), L("Saylov kodeksi", "Избирательный кодекс", "The Electoral Code"), L("Milliy valyuta", "Национальная валюта", "The national currency")], 0,
      L("2019 yil 2 noyabr, huquqiy monitoringning zamonaviy mexanizmlari.", "2 ноября 2019 года, современные механизмы правового мониторинга.", "2 November 2019, modern mechanisms of legal monitoring.")),
    Q(L("2019 yil 25 fevral qarori bilan qaysi institut joriy etildi?", "Какой институт введён постановлением от 25 февраля 2019 года?", "Which scheme did the decision of 25 February 2019 introduce?"),
      [L("\"Sirli mijoz\"", "«Тайный покупатель»", "The \"mystery customer\""), L("Ombudsman", "Омбудсман", "An ombudsman"), L("Senat", "Сенат", "The Senate"), L("Hakamlik sudi", "Третейский суд", "Arbitration courts")], 0,
      L("Davlat xizmatlari sifatini tekshirish uchun.", "Для проверки качества госуслуг.", "To test the quality of public services.")),
  ])

# ------------------------------------------------------------------------------------------------ 10
T(id='yot10', ic='⚔️',
  t=L("Vatanimiz milliy qahramonlari", "Национальные герои нашей Родины", "The national heroes of our homeland"),
  why=L("Ma'ruza: qahramonlik faqat jangda g'alaba emas - bu o'z e'tiqodiga sadoqat, millat kelajagi uchun shaxsiy manfaatdan voz "
        "kechish, jaholatga qarshi ma'rifat bilan kurashish. Mavzu Tumaris, Shiroq, Spitamen, Jaloliddin Manguberdi, Amir Temur, Alisher "
        "Navoiy, jadidlar va urush yillari qahramonlari haqida. Janglar qadimgi manbalar (Gerodot, Polien, Arrian, Juvayniy) asosida "
        "jonlantirilgan; afsona va aniq bo'lmagan raqamlar shunday deb belgilangan.",
        "Лекция: героизм — не только победа в бою, это верность своим убеждениям, отказ от личной выгоды ради будущего народа, борьба с "
        "невежеством просвещением. Тема — о Томирис, Шираке, Спитамене, Джалолиддине Мангуберды, Амире Темуре, Алишере Навои, джадидах и "
        "героях военных лет. Сражения оживлены по древним источникам (Геродот, Полиэн, Арриан, Джувейни); легенда и неточные числа "
        "помечены как таковые.",
        "The lecture: heroism is not only victory in battle; it is loyalty to one's beliefs, giving up personal gain for the nation's "
        "future, fighting ignorance with learning. The topic covers Tomyris, Shirak, Spitamenes, Jaloliddin Manguberdi, Amir Temur, "
        "Alisher Navoi, the Jadids and the heroes of the war years. The battles are animated from ancient sources (Herodotus, Polyaenus, "
        "Arrian, Juvaini); legend and uncertain numbers are marked as such."),
  th=[
    (L("Qahramonlik nima?", "Что такое героизм?", "What is heroism?"),
     L("Har bir xalqning o'z qahramonlari bor. Ma'ruzaga ko'ra, qahramonlik tasodif emas: u xalq dostonlari, og'zaki ijodi va tarixiy "
       "solnomalarda avloddan avlodga o'tgan qadriyat. Vatanni asrash faqat hududni emas, oila, nomus, madaniyat va erkinlikni asrash "
       "demakdir. Qahramonlar ko'rsatganidek, ustunlik son ko'pligida emas, haqiqat va Vatan tarafida turishda.",
       "У каждого народа есть свои герои. По лекции, героизм не случаен: это ценность, переходящая из поколения в поколение в эпосах, "
       "устном творчестве и летописях. Защищать Родину — значит беречь не только землю, но и семью, честь, культуру и свободу. Как "
       "показали герои, превосходство не в числе, а в верности правде и Родине.",
       "Every people has its heroes. According to the lecture, heroism is no accident: it is a value handed down through epics, oral "
       "lore and chronicles. Defending the homeland means guarding not only land but family, honour, culture and freedom. As the heroes "
       "showed, strength lies not in numbers but in standing with truth and the homeland.")),
    (L("Tumaris", "Томирис", "Tomyris"),
     L("Gerodot (\"Tarix\", I, 205-214) bo'yicha massagetlar malikasi To'maris (Tumaris) Eron shohi Kir II ga qarshi chiqdi (mil. avv. "
       "taxminan 530 yil). Kir hiyla bilan malika o'g'li Spargapisni asir oldi; o'g'il asirlikda o'zini o'ldirdi. Keyingi jangda "
       "massagetlar forslarni tor-mor etdi, Kir halok bo'ldi. Gerodot bu jangni o'zi bilgan eng shiddatli jang deb atagan. Ma'ruza "
       "Tumarisni ayolning Vatan taqdiri hal bo'layotgan pallada ko'rsata oladigan matonati timsoli deydi.",
       "По Геродоту («История», I, 205–214), царица массагетов Томирис выступила против персидского царя Кира II (около 530 года до н. "
       "э.). Кир хитростью пленил её сына Спаргаписа; тот в плену покончил с собой. В следующей битве массагеты разгромили персов, Кир "
       "погиб. Геродот называл эту битву самой жестокой из известных ему. Лекция называет Томирис символом стойкости женщины в час, "
       "когда решается судьба Родины.",
       "According to Herodotus (Histories I, 205-214), Tomyris, queen of the Massagetae, rose against the Persian king Cyrus II (about "
       "530 BC). Cyrus captured her son Spargapises by a trick; the son killed himself in captivity. In the next battle the Massagetae "
       "crushed the Persians and Cyrus fell. Herodotus called it the fiercest battle he knew of. The lecture calls Tomyris a symbol of "
       "a woman's courage when the homeland's fate is decided.")),
    (L("Shiroq (afsona)", "Ширак (легенда)", "Shirak (a legend)"),
     L("Hikoyani yunon muallifi Polien (\"Harbiy hiylalar\", VII, 12; mil. II asr) keltiradi: Doro I qo'shini saklar yeriga kelganda, "
       "otboqar Shiroq (Sirak) yuz-qulog'ini kesib, forslarga \"o'z elidan jabr ko'rgan\" bo'lib qochib boradi va ularni yo'lsiz cho'lga "
       "yetaklaydi. Yetti kundan keyin suv tugaydi; Oddiy otboqar Shiroq hiylasini ochadi va forslar uni o'ldiradi. Bu - afsona: boshqa manbada tasdiqlanmagan, "
       "sana noma'lum. Ma'ruza uni Vatan uchun o'zini qurbon qilish namunasi deb biladi.",
       "Рассказ приводит греческий автор Полиэн («Стратегемы», VII, 12; II век н. э.): когда войско Дария I пришло в землю саков, конюх "
       "Ширак (Сирак) отрезал себе нос и уши, пришёл к персам как «пострадавший от своих» и завёл их в безводную пустыню. Через семь дней "
       "вода кончилась; Ширак раскрыл хитрость и был убит. Это легенда: другими источниками не подтверждена, дата неизвестна. Лекция "
       "считает её образцом самопожертвования ради Родины.",
       "The story is told by the Greek writer Polyaenus (Stratagems VII, 12; 2nd century AD): when Darius I's army came to the land of "
       "the Saka, the horse-herd Shirak (Sirakes) cut off his nose and ears, went to the Persians as one \"wronged by his own people\", "
       "and led them into a waterless desert. After seven days the water ran out; Shirak revealed his trick and was killed. It is a "
       "legend: no other source confirms it, and the date is unknown. The lecture holds it up as self-sacrifice for the homeland.")),
    (L("Spitamen", "Спитамен", "Spitamenes"),
     L("Arrian (\"Iskandar yurishi\", IV) bo'yicha mil. avv. 329 yilda so'g'd sarkardasi Spitamen Iskandar Makedonskiyga qarshi qo'zg'olon "
       "ko'tarib, Marokandani (Samarqand) qamal qildi. Qamalga yordamga kelgan Farnux qo'shinini (60 \"hamroh\" otliq, 800 yollanma otliq, "
       "1500 ga yaqin piyoda) Politimet (Zarafshon) bo'yida pistirmaga tushirib, deyarli butunlay qirdi: 40 otliq va 300 ga yaqin piyoda "
       "qutuldi. Spitamen qariyb ikki yil kurashdi; mil. avv. 328 yil qishida massagetlar uni o'ldirib, boshini Iskandarga yubordi.",
       "По Арриану («Поход Александра», IV), в 329 году до н. э. согдийский военачальник Спитамен поднял восстание против Александра "
       "Македонского и осадил Мараканду (Самарканд). Отряд Фарнуха (60 конных «друзей», 800 конных наёмников, около 1500 пехоты), шедший на "
       "выручку, он заманил в засаду у Политимета (Зарафшана) и почти уничтожил: спаслись 40 всадников и около 300 пехотинцев. Спитамен "
       "боролся около двух лет; зимой 328 года до н. э. массагеты убили его и отправили голову Александру.",
       "According to Arrian (Anabasis of Alexander IV), in 329 BC the Sogdian commander Spitamenes rose against Alexander the Great and "
       "besieged Maracanda (Samarkand). The relief force under Pharnuches (60 Companion cavalry, 800 mercenary cavalry and about 1500 "
       "infantry) he lured into an ambush on the Polytimetus (Zarafshan) and almost wiped out: 40 horsemen and about 300 foot escaped. "
       "Spitamenes fought on for about two years; in the winter of 328 BC the Massagetae killed him and sent his head to Alexander.")),
    (L("Jaloliddin Manguberdi", "Джалолиддин Мангуберды", "Jaloliddin Manguberdi"),
     L("Xorazmshohlar davlatining so'nggi hukmdori mo'g'ullarga qarshi o'n yildan ortiq (1221-1231) kurashdi. 1221 yilda Parvonda "
       "Shiki-Xutuxu qo'shinini yengdi. 1221 yil noyabrida Sind (Hind) daryosi bo'yida Chingizxonning asosiy kuchlari qurshovida qolib, "
       "Juvayniyning yozishicha, oila ayollarini asirlikka tushmasin deb daryoga cho'ktirtirdi, so'ng oti bilan baland qirg'oqdan daryoga "
       "sakrab, narigi qirg'oqqa suzib o'tdi. Chingizxon o'g'illariga: \"Otadan shunday o'g'il tug'ilishi kerak!\" degan. Jaloliddin 1231 "
       "yilda halok bo'ldi.",
       "Последний правитель государства Хорезмшахов более десяти лет (1221–1231) боролся с монголами. В 1221 году при Парване разбил "
       "войско Шиги-Хутуху. В ноябре 1221 года на берегу Инда (Синда), окружённый главными силами Чингисхана, он, по Джувейни, велел "
       "утопить женщин семьи, чтобы они не попали в плен, а затем вместе с конём прыгнул с высокого берега в реку и переплыл на другой "
       "берег. Чингисхан сказал сыновьям: «Вот каким должен быть сын у отца!» Джалолиддин погиб в 1231 году.",
       "The last ruler of the Khwarazmshah state fought the Mongols for over ten years (1221-1231). In 1221 he defeated Shigi Qutuqu at "
       "Parwan. In November 1221, on the Indus (Sind), surrounded by Genghis Khan's main army, he, according to Juvaini, had the women "
       "of his family drowned so they would not be captured, then leapt with his horse from the high bank into the river and swam to "
       "the far side. Genghis Khan told his sons: \"Such a son should a father have!\" Jaloliddin died in 1231.")),
    (L("Amir Temur", "Амир Темур", "Amir Temur"),
     L("Sohibqiron Amir Temur (1336-1405) parchalangan elni birlashtirib, Markaziy Osiyoda qudratli markazlashgan davlat qurdi. Uning shiori "
       "- \"Kuch - adolatdadir\". 1402 yil 28 iyulda Anqara yonida Usmonli sulton Boyazid I ni yengdi va asir oldi; bu jang Yevropaga "
       "turklar tazyiqini bir necha o'n yilga kechiktirdi deb hisoblanadi. Ma'ruza Temurning eng katta xizmatini adolat va qonun "
       "ustuvorligini davlat siyosatining bosh mezoniga aylantirganida ko'radi.",
       "Сахибкиран Амир Темур (1336–1405) объединил раздробленную страну и создал в Центральной Азии сильное централизованное "
       "государство. Его девиз — «Сила — в справедливости». 28 июля 1402 года под Анкарой он разбил и пленил османского султана Баязида "
       "I; считается, что эта битва на десятилетия отсрочила османский натиск на Европу. Лекция видит главную заслугу Темура в том, что "
       "он сделал справедливость и закон главным мерилом государственной политики.",
       "Sahibqiran Amir Temur (1336-1405) united a divided land and built a strong centralised state in Central Asia. His motto: "
       "\"Strength lies in justice\". On 28 July 1402 near Ankara he defeated and captured the Ottoman sultan Bayezid I; the battle is "
       "thought to have delayed Ottoman pressure on Europe by decades. The lecture sees his greatest service in making justice and law "
       "the main measure of state policy.")),
    (L("Qalam bilan kurashganlar", "Те, кто боролся пером", "Those who fought with the pen"),
     L("Alisher Navoiy (1441-1501) turkiy tilning qudratini isbotladi (\"Muhokamat ul-lug'atayn\"), boyligini maktab, madrasa, "
       "shifoxona, ko'prik va karvonsaroylarga sarfladi. XIX asr oxiri - XX asr boshida jadidlar - Mahmudxo'ja Behbudiy, Munavvarqori, "
       "Abdulla Avloniy, Fitrat, Abdulla Qodiriy, Cho'lpon - yangi usul maktablari, gazeta, jurnal va teatr orqali millatni uyg'otdi; "
       "sovet qatag'onida halok bo'ldi (batafsil - 11-mavzu).",
       "Алишер Навои (1441–1501) доказал силу тюркского языка («Мухакамат ал-лугатайн»), тратил своё богатство на школы, медресе, "
       "больницы, мосты и караван-сараи. В конце XIX — начале XX века джадиды — Махмудходжа Бехбуди, Мунавваркары, Абдулла Авлони, "
       "Фитрат, Абдулла Кадыри, Чулпан — будили народ новометодными школами, газетами, журналами и театром; погибли в советских репрессиях "
       "(подробнее — тема 11).",
       "Alisher Navoi (1441-1501) proved the power of the Turkic language (\"Muhakamat al-lughatayn\") and spent his wealth on schools, "
       "madrasas, hospitals, bridges and caravanserais. In the late 19th and early 20th century the Jadids (Mahmudkhoja Behbudi, "
       "Munavvarqori, Abdulla Avloni, Fitrat, Abdulla Qodiriy, Cho'lpon) woke the nation with new-method schools, newspapers, journals "
       "and theatre; they perished in Soviet repression (more in topic 11).")),
    (L("Urush va tinchlik qahramonlari", "Герои войны и мира", "Heroes of war and peace"),
     L("Ikkinchi jahon urushi yillarida toshkentlik temirchi Shoahmad Shomahmudov va uning rafiqasi Bahri opa turli millatga mansub 14 "
       "yetim bolani asrab, voyaga yetkazdi - ma'naviy qahramonlik namunasi. Bugun \"O'zbekiston Qahramoni\" unvoni (\"Oltin Yulduz\"), "
       "Amir Temur va Jaloliddin Manguberdi ordenlari ta'sis etilgan. Ma'ruza yoshlarga qahramonlarni filmlar (\"Mendirman Jaloliddin\"), "
       "raqamli media, interaktiv darslar va tarixiy joylarga sayohatlar orqali yetkazishni taklif qiladi.",
       "В годы Второй мировой войны ташкентский кузнец Шаахмед Шамахмудов и его жена Бахри-опа усыновили 14 сирот разных национальностей и "
       "вырастили их — пример нравственного героизма. Сегодня учреждены звание «Герой Узбекистана» («Золотая Звезда»), ордена Амира Темура "
       "и Джалолиддина Мангуберды. Лекция предлагает доносить до молодёжи образы героев через фильмы («Мендирман Жалолиддин»), цифровые "
       "медиа, интерактивные уроки и поездки по историческим местам.",
       "During World War II the Tashkent blacksmith Shoahmad Shomahmudov and his wife Bahri opa adopted 14 orphans of different "
       "nationalities and raised them: an example of moral heroism. Today there is the title \"Hero of Uzbekistan\" (the \"Golden "
       "Star\") and the orders of Amir Temur and Jaloliddin Manguberdi. The lecture suggests bringing the heroes to young people through "
       "films (\"Mendirman Jaloliddin\"), digital media, interactive lessons and visits to historic places.")),
  ],
  sc=[BAT('polytimetus', [
        ST(L("Mil. avv. 329 yil: Marokanda qamalda", "329 г. до н. э.: Мараканда в осаде", "329 BC: Maracanda besieged"),
           L("Marokandani (Samarqand) Iskandar egallagan, shaharda uning makedon garnizoni turibdi; shuning uchun devordagi askarlar makedonlar rangida. So'g'd qo'zg'oloni boshlig'i Spitamen shaharni qamal qiladi.",
             "Мараканду (Самарканд) занял Александр, в городе стоит его македонский гарнизон, поэтому воины на стенах в цвете македонцев. Вождь согдийского восстания Спитамен осаждает город.",
             "Alexander had taken Maracanda (Samarkand) and left a Macedonian garrison there, so the men on the walls wear the Macedonians' colour. Spitamenes, leader of the Sogdian revolt, besieges the city."), src="Arrian IV.3.6-7"),
        ST(L("Farnux yordamga keladi", "Фарнух идёт на выручку", "Pharnuches comes to relieve it"),
           L("60 \"hamroh\" otliq, 800 yollanma otliq va 1500 ga yaqin piyoda. Spitamen qamalni tashlab, cho'lga chekinadi.",
             "60 конных «друзей», 800 конных наёмников и около 1500 пехоты. Спитамен снимает осаду и отходит в степь.",
             "60 Companion cavalry, 800 mercenary cavalry and about 1500 infantry. Spitamenes lifts the siege and pulls back into the steppe."), src="Arrian IV.3.7"),
        ST(L("Cho'lda: otliq kamonchilar", "В степи: конные лучники", "In the steppe: horse archers"),
           L("Sak otliqlari yaqinlashmay aylanib o'q yog'diradi; makedonlar hujum qilsa - qochadi, to'xtasa - yana o'q otadi.",
             "Сакские всадники кружат и осыпают стрелами, не сближаясь; македоняне атакуют — те уходят, остановятся — снова стреляют.",
             "The Saka riders circle and shower arrows without closing in; when the Macedonians charge they flee, when they stop they shoot again."), src="Arrian IV.5.4-5"),
        ST(L("Daryo tomon chekinish", "Отход к реке", "Retreat to the river"),
           L("So'g'd otliqlari daryo tomon chekinib, Politimetdan (Zarafshon) o'tadi va narigi qirg'oqda kutib turadi. Aristobulga ko'ra saklar qirg'oqdagi changalzorga yashirinadi. Charchagan makedonlar to'rtburchak saf bo'lib ular ortidan changalzor tomon yuradi.",
             "Согдийская конница отходит к реке, переходит Политимет (Зарафшан) и ждёт на другом берегу. По Аристобулу, саки прячутся в роще у берега. Измотанные македоняне каре идут за ними к роще.",
             "The Sogdian horse falls back to the river, crosses the Polytimetus (Zarafshan) and waits on the far bank. According to Aristobulus, the Saka hide in the wood by the bank. The worn-out Macedonians follow in a square towards the wood."), src="Arrian IV.5.6; IV.6.1-2 (Aristobulus)"),
        ST(L("Pistirma", "Засада", "The ambush"),
           L("Makedon otliqlari sarkardasi (gipparx) Karan Andromax bilan kelishmay, otliqlar bilan daryodan o'tib keta boshlaydi va narigi qirg'oqdagi so'g'd otliqlariga duch keladi. Piyodalar tartibsiz ergashadi. Saklar changalzordan, boshqa otliqlar shimoldan chiqadi: makedonlar har tomondan o'rab olinadi va ko'pchiligi halok bo'ladi.",
             "Командир македонской конницы (гиппарх) Каран, не согласовав с Андромахом, начинает переправу с конницей и наталкивается на согдийскую конницу на том берегу. Пехота беспорядочно идёт следом. Саки выходят из рощи, другие всадники — с севера: македонян окружают со всех сторон, и большинство гибнет.",
             "Caranus, the commander (hipparch) of the Macedonian cavalry, starts across the river with the horse without telling Andromachus, and runs into the Sogdian horse on the far bank. The foot follows in disorder. The Saka burst out of the wood and other riders come from the north: the Macedonians are surrounded on every side and most of them die."), src="Arrian IV.5.7-9"),
        ST(L("Natija", "Итог", "The outcome"),
           L("Arrianga ko'ra faqat 40 otliq va 300 ga yaqin piyoda qutulib, Marokanda tomon qochdi. Iskandarning Osiyodagi eng og'ir mag'lubiyatlaridan biri.",
             "По Арриану, спаслись лишь 40 всадников и около 300 пехотинцев, бежавших к Мараканде. Одно из тяжелейших поражений Александра в Азии.",
             "According to Arrian only 40 horsemen and about 300 foot escaped, fleeing back towards Maracanda: one of Alexander's worst defeats in Asia."), src="Arrian IV.6.2"),
      ], place=L("Zarafshon vodiysi, Samarqand yaqini", "Долина Зарафшана, близ Самарканда", "The Zarafshan valley, near Samarkand"), lon=66.6, lat=39.7),
      BAT('indus', [
        ST(L("1221 yil noyabr: Sind bo'yi", "Ноябрь 1221: берег Инда", "November 1221: the Indus"),
           L("Jaloliddin qo'shini orqasi daryoga tiralgan holda saf tortadi; old tomonda Chingizxonning asosiy kuchlari.",
             "Войско Джалолиддина выстроено спиной к реке; впереди главные силы Чингисхана.", "Jaloliddin's army lines up with its back to the river; in front, Genghis Khan's main army."), src="Juvaini; an-Nasawi"),
        ST(L("Mo'g'ul qanotlari", "Монгольские крылья", "The Mongol wings"),
           L("Mo'g'ullar qanotlardan siqadi; Jaloliddin markazda bir necha marta hujumga o'tadi.", "Монголы теснят с флангов; Джалолиддин несколько раз атакует в центре.",
             "The Mongols press from the flanks; Jaloliddin charges several times in the centre."), src="Juvaini"),
        ST(L("Qurshov", "Окружение", "Encirclement"),
           L("Pistirmadagi qo'shimcha mo'g'ul otliqlari qanotni yorib, Jaloliddin qo'shinini daryoga qisadi.",
             "Монгольская конница из засады прорывает фланг и прижимает войско к реке.", "Mongol cavalry held in reserve breaks a wing and pins the army against the river."), src="Juvaini"),
        ST(L("Sakrash", "Прыжок", "The leap"),
           L("Jaloliddin oti bilan baland qirg'oqdan daryoga sakraydi va narigi qirg'oqqa suzib o'tadi.",
             "Джалолиддин с конём прыгает с высокого берега в реку и переплывает на другой берег.", "Jaloliddin leaps with his horse from the high bank and swims to the far shore."), src="Juvaini"),
        ST(L("\"Otadan shunday o'g'il tug'ilsin!\"", "«Вот каким должен быть сын!»", "\"Such a son should a father have!\""),
           L("Jaloliddin qo'shinining aksariyati qirg'oqda halok bo'lgan. Chingizxon o'q uzishni taqiqlab, o'g'illariga Jaloliddinni ko'rsatadi. Kurash yana o'n yil davom etadi.",
             "Большая часть войска Джалолиддина полегла на берегу. Чингисхан запрещает стрелять и показывает сыновьям на Джалолиддина. Борьба продлится ещё десять лет.",
             "Most of Jaloliddin's army lies dead on the bank. Genghis Khan forbids his men to shoot and points Jaloliddin out to his sons. The struggle goes on for ten more years."), src="Juvaini"),
      ], place=L("Sind (Hind) daryosi, hozirgi Pokiston", "Река Инд, нынешний Пакистан", "The Indus river, today's Pakistan"), lon=72.2, lat=33.9),
      BAT('shiroq', [
        ST(L("Afsona: Doro I saklar yerida", "Легенда: Дарий I в земле саков", "Legend: Darius I in the land of the Saka"),
           L("Fors qo'shini sak yerlariga kiradi. Sana noma'lum; hikoya faqat Polienda bor.", "Персидское войско входит в земли саков. Дата неизвестна; рассказ есть только у Полиэна.",
             "The Persian army enters the Saka lands. The date is unknown; the story is only in Polyaenus."), src="Polyaenus VII.12"),
        ST(L("Shiroq forslar orasida", "Ширак у персов", "Shirak among the Persians"),
           L("Yaralangan otboqar o'z elidan qochgan bo'lib keladi va qisqa yo'l ko'rsatishni va'da qiladi.",
             "Израненный конюх приходит как беглец от своих и обещает показать короткий путь.", "The wounded horse-herd comes as a fugitive from his own people and promises a short cut."), src="Polyaenus VII.12"),
        ST(L("Yetti kun cho'lda", "Семь дней в пустыне", "Seven days in the desert"),
           L("Qo'shin suvsiz qumliklarga chuqur kirib boradi; suv zaxirasi tugaydi.", "Войско уходит в безводные пески; запас воды кончается.",
             "The army goes deep into waterless sands; the water runs out."), src="Polyaenus VII.12"),
        ST(L("Fidoyilik", "Самопожертвование", "Self-sacrifice"),
           L("Oddiy otboqar Shiroq hiylasini ochadi va forslar uni o'ldiradi. Afsonaga ko'ra fors qo'shinining katta qismi cho'lda halok bo'ladi.",
             "Простой конюх Ширак раскрывает хитрость, и персы убивают его. По легенде, большая часть персидского войска погибла в пустыне.",
             "Shirak, a simple horse-herd, reveals the trick and the Persians kill him. According to the legend, most of the Persian army perished in the desert."), src="Polyaenus VII.12"),
      ], place=L("Sak cho'llari (afsona; joy noma'lum)", "Сакские степи (легенда; место неизвестно)", "The Saka steppes (legend; place unknown)"), lon=63.0, lat=42.0),
      BAT('ankara', [
        ST(L("1402 yil 28 iyul, Anqara yaqini", "28 июля 1402, близ Анкары", "28 July 1402, near Ankara"),
           L("Amir Temur va Usmonli sulton Boyazid I qo'shinlari Chubuk tekisligida to'qnashadi. Qo'shin soni manbalarda turlicha, aniq emas.",
             "Войска Амира Темура и османского султана Баязида I сходятся на равнине Чубук. Численность в источниках разная, точно неизвестна.",
             "Amir Temur's army and that of the Ottoman sultan Bayezid I meet on the Çubuk plain. Army sizes differ between sources and are not known."), src="Sharaf ad-Din Ali Yazdi; Clavijo"),
        ST(L("Suv", "Вода", "Water"),
           L("Temur qo'shini suv manbasini egallaydi; Boyazid askarlari jaziramada suvsiz qoladi.", "Войско Темура занимает источник воды; воины Баязида остаются без воды в жару.",
             "Temur's army holds the water source; Bayezid's men are left without water in the heat."), src=L("Keng tarqalgan tarixiy ma'lumot", 'Общеизвестные исторические сведения', 'Widely reported')),
        ST(L("Boyazid qo'shinida xiyonat", "Измена в войске Баязида", "Betrayal in Bayezid's army"),
           L("Tepalikka ko'tarilgan usmonli saflari Temur qo'shini bilan to'qnashadi. Shu payt Boyazid qo'shinidagi tatar otliqlari Temur tomoniga o'tadi: ular orqaga burilib, usmonli markazi ortiga chiqadi; usmonli qanoti yemiriladi.",
             "Османские ряды, поднявшиеся на холм, сходятся с войском Темура. В этот момент татарская конница Баязида переходит к Темуру: развернувшись, она выходит в тыл османскому центру; османский фланг рушится.",
             "The Ottoman lines that climbed the hill clash with Temur's army. At that moment the Tatar cavalry in Bayezid's army goes over to Temur: it wheels round and comes out behind the Ottoman centre; the Ottoman wing collapses."), src=L("Keng tarqalgan tarixiy ma'lumot", 'Общеизвестные исторические сведения', 'Widely reported')),
        ST(L("Natija", "Итог", "The outcome"),
           L("Serb otliqlari qattiq jang qilib, katta yo'qotish bilan jang maydonini tark etadi. Yangicherilar o'rab olinadi, tatarlar ularga orqadan zarba beradi. Boyazid I asir olinadi. Usmonli davlatida o'n yildan ortiq ichki kurash boshlanadi.",
             "Сербская конница стойко бьётся и с большими потерями уходит с поля. Янычар окружают, татары бьют им в тыл. Баязид I взят в плен. В Османском государстве начинается более чем десятилетняя смута.",
             "The Serbian horse fights hard, then leaves the field with heavy losses. The Janissaries are surrounded and the Tatars strike them from behind. Bayezid I is captured. The Ottoman state falls into over a decade of civil strife."), src=L("Keng tarqalgan tarixiy ma'lumot", 'Общеизвестные исторические сведения', 'Widely reported')),
      ], place=L("Anqara, hozirgi Turkiya", "Анкара, нынешняя Турция", "Ankara, today's Turkey"), lon=32.9, lat=40.0),
      TL([
        EV('mil. avv. ~530', L("Tumaris", "Томирис", "Tomyris"), L("Massagetlar malikasi Kir II ni yengadi (Gerodot).", "Царица массагетов побеждает Кира II (Геродот).",
           "The Massagetae queen defeats Cyrus II (Herodotus)."), '👑', '#e05d7b',
           img=PIC('tomyris', 0.63, L("Andrea del Kastanyo, \"Malika Tumaris\" (taxm. 1450, Florensiya, Uffitsi).", "Андреа дель Кастаньо, «Царица Томирис» (ок. 1450, Флоренция, Уффици).", "Andrea del Castagno, \"Queen Tomyris\" (c. 1450, Florence, Uffizi)."))),
        EV('mil. avv. VI asr', L("Shiroq (afsona)", "Ширак (легенда)", "Shirak (legend)"), L("Doro I qo'shinini cho'lga yetaklaydi (Polien).", "Заводит войско Дария I в пустыню (Полиэн).",
           "Leads Darius I's army into the desert (Polyaenus)."), '🐎', '#c9a227',
           img=PIC('shirak', 1.853, L("Qizilqum cho'li (2024 yil surati): afsonaga ko'ra Shiroq dushman qo'shinini shunday cho'lga yetaklagan.", "Пустыня Кызылкум (фото 2024 года): по легенде, в такую пустыню Ширак завёл вражеское войско.", "The Kyzylkum desert (a 2024 photo): the legend says Shirak led the enemy army into such a desert."))),
        EV('mil. avv. 329-328', L("Spitamen", "Спитамен", "Spitamenes"), L("Iskandarga qarshi qo'zg'olon; Politimet bo'yidagi g'alaba (Arrian).",
           "Восстание против Александра; победа на Политимете (Арриан).", "The revolt against Alexander; the victory on the Polytimetus (Arrian)."), '🏹', '#ff8a3d',
           img=PIC('spitamen', 1.412, L("Zarafshon (qadimgi Politimet) daryosi Panjakent yonida (2025 yil surati).", "Река Зеравшан (древний Политимет) у Пенджикента (фото 2025 года).", "The Zarafshan river (the ancient Polytimetus) near Panjakent (a 2025 photo)."))),
        EV('1221-1231', L("Jaloliddin Manguberdi", "Джалолиддин Мангуберды", "Jaloliddin Manguberdi"), L("Parvon g'alabasi, Sind jangi, o'n yillik kurash.",
           "Победа при Парване, битва на Инде, десять лет борьбы.", "Victory at Parwan, the Indus battle, ten years of struggle."), '⚔️', '#1d6fa5',
           img=PIC('jalal', 0.644, L("Jaloliddin Sinddan o'tib, Chingizxondan qutuladi: \"Chingiznoma\" miniatyurasi, Banvari Xurd va Dharm Das (1596-1600, Britaniya muzeyi).", "Джалолиддин переправляется через Инд, уходя от Чингисхана: миниатюра «Чингиз-наме», Банвари Хурд и Дхарм Дас (1596-1600, Британский музей).", "Jaloliddin crosses the Indus, escaping Genghis Khan: a miniature of the Chingiznama by Banwari Khurd and Dharm Das (1596-1600, British Museum)."))),
        EV('1370-1405', L("Amir Temur", "Амир Темур", "Amir Temur"), L("Markazlashgan davlat; Anqara g'alabasi (1402).", "Централизованное государство; победа при Анкаре (1402).",
           "A centralised state; the victory at Ankara (1402)."), '🏰', '#7c5cff',
           img=PIC('temur', 1.567, L("Amir Temur maqbarasi (Go'ri Amir), Samarqand.", "Мавзолей Амира Темура (Гур-Эмир), Самарканд.", "The mausoleum of Amir Temur (Gur-e Amir), Samarkand."))),
        EV('1441-1501', L("Alisher Navoiy", "Алишер Навои", "Alisher Navoi"), L("Turkiy til va ma'rifat yo'lida.", "За тюркский язык и просвещение.",
           "For the Turkic language and learning."), '📜', '#13a58a',
           img=PIC('navoi', 0.432, L("Alisher Navoiy portreti, Mahmud Muzahhibga nisbat beriladi (XV-XVI asr, Mashhad, Ostoni Quds muzeyi).", "Портрет Алишера Навои, приписывается Махмуду Музаххибу (XV-XVI вв., Мешхед, музей Астан-е Кодс).", "A portrait of Alisher Navoi attributed to Mahmud Muzahhib (15th-16th c., Mashhad, Astan-e Qods museum)."))),
        EV('XIX oxiri - 1938', L("Jadidlar", "Джадиды", "The Jadids"), L("Maktab, matbuot, teatr; qatag'on qurbonlari.", "Школа, печать, театр; жертвы репрессий.",
           "Schools, press, theatre; victims of repression."), '🖋️', '#3a7d44',
           img=PIC('jadid', 0.556, L("Mahmudxo'ja Behbudiy chiqargan \"Oyina\" jurnalining birinchi soni muqovasi (1913).", "Обложка первого номера журнала «Ойина», который издавал Махмудходжа Бехбуди (1913).", "The cover of the first issue of Oyina, the journal Mahmudkhoja Behbudiy published (1913)."))),
        EV('1941-1945', L("Shomahmudovlar oilasi", "Семья Шамахмудовых", "The Shomahmudov family"), L("14 yetimni asrab olgan oila.", "Семья, усыновившая 14 сирот.",
           "The family that adopted 14 orphans."), '❤️', '#e05d7b',
           img=PIC('family', 1.502, L("\"Motamsaro ona\" haykali, Xotira va qadrlash maydoni, Toshkent (2023 yil surati): urushda halok bo'lganlar xotirasiga.", "Памятник «Скорбящая мать», площадь Памяти и почестей, Ташкент (фото 2023 года): в память о погибших на войне.", "The Grieving Mother monument, the Square of Memory and Honour, Tashkent (a 2023 photo): in memory of those killed in the war."))),
      ]),
  ],
  quiz=[
    Q(L("Spitamen Farnux qo'shinini qaysi daryo bo'yida yengdi?", "У какой реки Спитамен разбил отряд Фарнуха?", "At which river did Spitamenes defeat Pharnuches?"),
      [L("Politimet (Zarafshon)", "Политимет (Зарафшан)", "Polytimetus (Zarafshan)"), L("Sind", "Инд", "the Indus"), L("Sirdaryo", "Сырдарья", "the Syr Darya"), L("Amudaryo", "Амударья", "the Amu Darya")], 0,
      L("Arrian, IV kitob: mil. avv. 329 yil, Samarqand yaqinida.", "Арриан, книга IV: 329 г. до н. э., близ Самарканда.", "Arrian, book IV: 329 BC, near Samarkand.")),
    Q(L("\"Otadan shunday o'g'il tug'ilishi kerak!\" degan so'zlar kimga aytilgan?", "О ком сказано «Вот каким должен быть сын у отца!»?",
        "About whom was it said, \"Such a son should a father have!\"?"),
      [L("Jaloliddin Manguberdi", "Джалолиддин Мангуберды", "Jaloliddin Manguberdi"), L("Amir Temur", "Амир Темур", "Amir Temur"), L("Spitamen", "Спитамен", "Spitamenes"), L("Bobur", "Бабур", "Babur")], 0,
      L("Chingizxon, 1221 yil Sind bo'yidagi jangdan keyin.", "Чингисхан, после битвы на Инде в 1221 году.", "Genghis Khan, after the Indus battle of 1221.")),
    Q(L("Shiroq haqidagi hikoya qaysi manbada saqlangan?", "В каком источнике сохранился рассказ о Шираке?", "Which source preserves the story of Shirak?"),
      [L("Polien, \"Harbiy hiylalar\"", "Полиэн, «Стратегемы»", "Polyaenus, Stratagems"), L("Arrian", "Арриан", "Arrian"), L("Juvayniy", "Джувейни", "Juvaini"), L("Gerodot", "Геродот", "Herodotus")], 0,
      L("Polien (VII, 12); boshqa manbada tasdiqlanmagan afsona.", "Полиэн (VII, 12); легенда, не подтверждённая другими источниками.", "Polyaenus (VII, 12); a legend no other source confirms.")),
    Q(L("Anqara jangining Yevropa uchun ahamiyati nimada deb hisoblanadi?", "Каким считается значение Анкарской битвы для Европы?", "What is the battle of Ankara thought to have meant for Europe?"),
      [L("Usmonlilarning Yevropaga tazyiqini o'n yilliklarga kechiktirdi", "Отсрочила давление османов на Европу на десятилетия", "It delayed Ottoman pressure on Europe by decades"),
       L("Yevropani bosib oldi", "Европа была завоёвана", "Europe was conquered"),
       L("Hech qanday", "Никакого", "None"),
       L("Rim imperiyasini tikladi", "Восстановила Римскую империю", "It restored the Roman Empire")], 0,
      L("Amir Temur sulton Boyazid Ini yengib, asir oldi.", "Амир Темур разбил и пленил султана Баязида I.", "Amir Temur defeated and captured Sultan Bayezid I.")),
  ])

# ------------------------------------------------------------------------------------------------ 11
T(id='yot11', ic='🖋️',
  t=L("Jadid ma'rifatparvarlari", "Просветители-джадиды", "The Jadid enlighteners"),
  why=L("XIX asr oxiri - XX asr boshida Turkiston mustamlaka zulmi bilan birga ma'naviy inqirozda edi. Jadidlar qullikdan qutulishning "
        "yagona yo'li ilm va ma'rifat deb bildi: yangi usul maktablari, gazetalar, teatr va ona tili uchun kurashdi, 1917 yilda "
        "Turkiston Muxtoriyatini e'lon qildi va sovet qatag'onida halok bo'ldi. Ularning orzusi - ozod va ma'rifatli Vatan - bugun "
        "amalga oshgan.",
        "В конце XIX — начале XX века Туркестан переживал вместе с колониальным гнётом и духовный кризис. Джадиды считали единственным "
        "путём освобождения знание и просвещение: боролись за новометодные школы, газеты, театр и родной язык, в 1917 году провозгласили "
        "Туркестанскую автономию и погибли в советских репрессиях. Их мечта — свободная и просвещённая Родина — сегодня сбылась.",
        "In the late 19th and early 20th century Turkestan suffered a spiritual crisis on top of colonial rule. The Jadids saw knowledge "
        "and learning as the only way out of servitude: they fought for new-method schools, newspapers, theatre and the native language, "
        "proclaimed the Turkestan Autonomy in 1917, and perished in Soviet repression. Their dream, a free and enlightened homeland, has "
        "come true today."),
  th=[
    (L("Harakat qanday paydo bo'ldi?", "Как возникло движение", "How the movement arose"),
     L("Podsho Rossiyasining mustamlakachilik siyosati o'lka boyliklarini talash bilan birga xalqni savodsizlikda saqlashga qaratilgan edi. "
       "Ziyolilar mag'lubiyat sababini faqat tashqi bosqinda emas, jamiyatning ichki inqirozida - jaholat, mutaassiblik, dunyoviy "
       "bilimlardan uzilishda ko'rdi. \"Jadid\" - arabcha \"yangi\": harakat nomi yangi usul (\"usuli jadid\") maktablaridan olingan. "
       "Namoyandalari: Mahmudxo'ja Behbudiy, Munavvarqori Abdurashidxonov, Abdurauf Fitrat, Abdulla Avloniy, Is'hoqxon Ibrat, Fayzulla "
       "Xo'jayev, Abdulla Qodiriy, Abdulhamid Cho'lpon.",
       "Колониальная политика царской России, грабя богатства края, держала народ в неграмотности. Интеллигенция видела причину поражения "
       "не только во внешнем завоевании, но и во внутреннем кризисе общества — невежестве, фанатизме, оторванности от светских знаний. "
       "«Джадид» по-арабски «новый»: название движения — от новометодных («усули джадид») школ. Представители: Махмудходжа Бехбуди, "
       "Мунавваркары Абдурашидханов, Абдурауф Фитрат, Абдулла Авлони, Исхакхан Ибрат, Файзулла Ходжаев, Абдулла Кадыри, Абдулхамид Чулпан.",
       "Tsarist Russia's colonial policy plundered the land and kept its people illiterate. The intelligentsia saw the cause of defeat not "
       "only in conquest from outside but in society's own crisis: ignorance, fanaticism, being cut off from secular knowledge. \"Jadid\" "
       "is Arabic for \"new\": the movement is named after the new-method (\"usul-i jadid\") schools. Its figures: Mahmudkhoja Behbudi, "
       "Munavvarqori Abdurashidkhanov, Abdurauf Fitrat, Abdulla Avloniy, Is'hoqkhon Ibrat, Fayzulla Khojaev, Abdulla Qodiriy and Abdulhamid "
       "Cho'lpon.")),
    (L("Yangi usul maktablari", "Новометодные школы", "New-method schools"),
     L("Eski maktabda o'qish yillab cho'zilsa ham bolalar oddiy savod, hisob va geografiyani bilmasdi. Jadidlar \"usuli savtiya\" - "
       "tovush usulida qisqa muddatda savod chiqaradigan maktablar ochdi; ona tili, adabiyot, geografiya, tarix, riyoziyot va "
       "tabiatshunoslik o'qitildi. Darsliklar ham o'zlari yozdi: Munavvarqorining \"Adibi avval\", \"Adibi soniy\"; Avloniyning \"Birinchi "
       "muallim\", \"Ikkinchi muallim\", \"Turkiy Guliston yoxud axloq\".",
       "В старой школе учились годами, но дети не знали элементарной грамоты, счёта и географии. Джадиды открыли школы, где по «звуковому "
       "методу» («усули савтия») быстро учили читать; преподавали родной язык, литературу, географию, историю, математику и естествознание. "
       "Учебники писали сами: «Адиби аввал», «Адиби соний» Мунавваркары; «Первый учитель», «Второй учитель», «Тюркский Гулистан, или "
       "нравственность» Авлони.",
       "In the old schools children studied for years without learning basic reading, arithmetic or geography. The Jadids opened schools "
       "that taught reading quickly by the \"sound method\" (\"usul-i savtiya\"), with the native language, literature, geography, "
       "history, mathematics and natural science. They wrote the textbooks themselves: Munavvarqori's \"Adib-i avval\" and \"Adib-i "
       "soniy\"; Avloniy's \"The first teacher\", \"The second teacher\" and \"The Turkic Gulistan, or ethics\".")),
    (L("Matbuot", "Печать", "The press"),
     L("Behbudiy \"Samarqand\" gazetasi va \"Oyna\" jurnalini (1913) chiqardi; Toshkentda \"Taraqqiy\", \"Xurshid\" (1906), \"Sadoi "
       "Turkiston\", Qo'qonda \"Sadoi Farg'ona\" chop etildi. Matbuot jaholat, isrofgarchilik va zararli odatlarni ochiq tanqid qildi. "
       "Behbudiyning \"Oyna\"dagi maqolasida \"Bizga ikki emas, to'rt til lozim\" deyilgan: ona tilini ham, jahon tillarini ham bilish "
       "kerak.",
       "Бехбуди издавал газету «Самарканд» и журнал «Ойна» (1913); в Ташкенте выходили «Тараккий», «Хуршид» (1906), «Садои Туркистон», в "
       "Коканде — «Садои Фаргона». Печать открыто критиковала невежество, расточительство и вредные обычаи. В статье Бехбуди в «Ойне» "
       "сказано: «Нам нужны не два, а четыре языка»: нужно знать и родной язык, и языки мира.",
       "Behbudi published the newspaper \"Samarqand\" and the journal \"Oyna\" (1913); Tashkent had \"Taraqqiy\" and \"Khurshid\" (1906) "
       "and \"Sadoi Turkiston\", and Kokand \"Sadoi Farg'ona\". The press openly criticised ignorance, waste and harmful customs. "
       "Behbudi's article in \"Oyna\" said \"We need not two languages but four\": one must know both the native tongue and the world's "
       "languages.")),
    (L("Teatr - \"ibratxona\"", "Театр — «дом назидания»", "Theatre, a \"house of lessons\""),
     L("Jadidlar teatrni ko'ngilochar emas, xalqqa o'z fojiasini ko'rsatadigan ko'zgu deb bildi. Behbudiyning \"Padarkush\" (\"Otasini "
       "o'ldirgan\") dramasi - o'zbek milliy teatrining boshlanishi: o'qimagan yigit yomon yo'lga kirib, otasini o'ldirishga sherik "
       "bo'ladi. Spektakl 1914 yilda Samarqand va Toshkentda qo'yilgan. Avloniy: \"Teatr - bu ibratxonadir\".",
       "Джадиды видели в театре не развлечение, а зеркало, показывающее народу его беду. Драма Бехбуди «Падаркуш» («Отцеубийца») — начало "
       "узбекского национального театра: необразованный юноша сбивается с пути и становится соучастником убийства отца. Спектакль поставлен "
       "в 1914 году в Самарканде и Ташкенте. Авлони: «Театр — это дом назидания».",
       "The Jadids saw theatre not as entertainment but as a mirror showing people their own misfortune. Behbudi's drama \"Padarkush\" "
       "(\"The parricide\") began Uzbek national theatre: an uneducated youth goes astray and becomes an accomplice in his father's "
       "murder. It was staged in 1914 in Samarkand and Tashkent. Avloniy: \"Theatre is a house of lessons\".")),
    (L("Til - millat ruhi", "Язык — душа народа", "Language, the nation's soul"),
     L("Ruslashtirish kuchaygan sharoitda jadidlar o'zbek (turkiy) tilining sofligi va nufuzi uchun kurashdi. Avloniy: \"Har bir millatning "
       "dunyoda borlig'ini ko'rsatadurgan oyinai hayoti tili va adabiyotidur. Milliy tilni yo'qotmak - millatning ruhini yo'qotmakdur\". "
       "Fitrat \"Chig'atoy gurungi\" to'garagi va til, adabiyot, musiqa bo'yicha asarlari bilan ona tilining ilmiy asosini yaratishga "
       "intildi.",
       "В условиях русификации джадиды боролись за чистоту и престиж узбекского (тюркского) языка. Авлони: «Зеркало жизни, показывающее "
       "существование каждого народа в мире, — его язык и литература. Потерять национальный язык — значит потерять душу народа». Фитрат "
       "кружком «Чигатай гурунги» и трудами о языке, литературе, музыке стремился создать научную основу родного языка.",
       "Under Russification the Jadids fought for the purity and standing of the Uzbek (Turkic) language. Avloniy: \"The mirror of life "
       "that shows each nation's existence in the world is its language and literature. To lose the national language is to lose the "
       "nation's soul\". Fitrat, with the \"Chig'atoy gurungi\" circle and his works on language, literature and music, sought to give "
       "the native language a scholarly basis.")),
    (L("Turkiston Muxtoriyati", "Туркестанская автономия", "The Turkestan Autonomy"),
     L("1917 yil noyabr oxirida Qo'qonda o'lka musulmonlarining favqulodda qurultoyi Turkiston Muxtoriyatini e'lon qildi - Markaziy "
       "Osiyoda demokratik, huquqiy milliy davlatchilik yo'lidagi birinchi amaliy qadam. Unda Mustafa Cho'qay, Mahmudxo'ja Behbudiy, "
       "Ubaydullaxo'ja Asadullaxo'jayev kabilar faol bo'ldi. 1918 yil fevralda bolsheviklar Qo'qonni qonga botirib, muxtoriyatni tugatdi. "
       "Keyin jadidlar Buxoro va Xorazm xalq respublikalarida (1920) ishladi.",
       "В конце ноября 1917 года чрезвычайный съезд мусульман края в Коканде провозгласил Туркестанскую автономию — первый практический шаг "
       "к демократической, правовой национальной государственности в Центральной Азии. Активны были Мустафа Чокай, Махмудходжа Бехбуди, "
       "Убайдуллаходжа Асадуллаходжаев. В феврале 1918 года большевики залили Коканд кровью и уничтожили автономию. Затем джадиды работали в "
       "Бухарской и Хорезмской народных республиках (1920).",
       "At the end of November 1917 an extraordinary congress of the region's Muslims in Kokand proclaimed the Turkestan Autonomy, the "
       "first practical step towards democratic, law-based national statehood in Central Asia. Mustafa Chokay, Mahmudkhoja Behbudi and "
       "Ubaydullakhoja Asadullakhojaev were among its leaders. In February 1918 the Bolsheviks drowned Kokand in blood and ended the "
       "autonomy. Afterwards the Jadids worked in the Bukhara and Khorezm people's republics (1920).")),
    (L("Qatag'on", "Репрессии", "Repression"),
     L("Sovet hokimiyati jadidlarni \"millatchilik\", \"aksilinqilobchilik\", \"panturkizm\" degan soxta ayblovlar bilan ta'qib qildi. "
       "Behbudiy 1919 yilda Qarshida o'ldirildi; Munavvarqori 1931 yilda otildi; Fayzulla Xo'jayev 1938 yil martida, Abdulla Qodiriy, "
       "Cho'lpon va Fitrat 1938 yil oktabrida otib tashlandi. Ma'ruza: ular sud zalida ham e'tiqodidan chekinmadi. Mustaqillikdan keyin "
       "nomlari tiklandi; 31 avgust - Qatag'on qurbonlarini yod etish kuni.",
       "Советская власть преследовала джадидов по ложным обвинениям в «национализме», «контрреволюции», «пантюркизме». Бехбуди убит в 1919 "
       "году в Карши; Мунавваркары расстрелян в 1931 году; Файзулла Ходжаев — в марте 1938 года, Абдулла Кадыри, Чулпан и Фитрат — в "
       "октябре 1938 года. Лекция: они и в зале суда не отступили от убеждений. После независимости их имена восстановлены; 31 августа — "
       "День памяти жертв репрессий.",
       "Soviet power persecuted the Jadids on false charges of \"nationalism\", \"counter-revolution\" and \"pan-Turkism\". Behbudi was "
       "killed in Qarshi in 1919; Munavvarqori was shot in 1931; Fayzulla Khojaev in March 1938, and Abdulla Qodiriy, Cho'lpon and Fitrat in "
       "October 1938. The lecture: even in the courtroom they did not abandon their beliefs. After independence their names were restored; "
       "31 August is the Day of Remembrance of the Victims of Repression.")),
    (L("Bugungi saboq", "Урок для сегодня", "The lesson for today"),
     L("Ma'ruza jadidlar merosidan to'rt saboq chiqaradi: fidoyilik (boy oilalar boyligini maktab, gazeta va yoshlarni Germaniyaga o'qishga "
       "yuborishga sarfladi); ilmga intilish (tillar, fan, innovatsiya); milliy o'zlik - globallashuvdagi ma'naviy qalqon; tahliliy va erkin "
       "fikrlash - ko'r-ko'rona taqlid emas, tanqidiy mulohaza.",
       "Лекция выводит из наследия джадидов четыре урока: самоотверженность (богатые семьи тратили состояние на школы, газеты и учёбу "
       "молодёжи в Германии); стремление к знанию (языки, наука, инновации); национальная идентичность — духовный щит в глобализации; "
       "аналитическое и свободное мышление — не слепое подражание, а критическое суждение.",
       "The lecture draws four lessons from the Jadids' legacy: self-sacrifice (wealthy families spent their fortunes on schools, newspapers "
       "and sending young people to study in Germany); the pursuit of knowledge (languages, science, innovation); national identity as a "
       "spiritual shield in globalisation; and analytical, free thinking: critical judgement, not blind imitation.")),
  ],
  sc=[MAP('uz', [
        ST(L("Jadidlar xaritasi", "Карта джадидов", "A map of the Jadids"), L("Harakat markazlari: Samarqand, Toshkent, Qo'qon, Buxoro, Xiva.",
           "Центры движения: Самарканд, Ташкент, Коканд, Бухара, Хива.", "The movement's centres: Samarkand, Tashkent, Kokand, Bukhara, Khiva."), focus=(66.5, 40.6, 1)),
        ST(L("Samarqand: Behbudiy", "Самарканд: Бехбуди", "Samarkand: Behbudi"), L("\"Samarqand\" gazetasi, \"Oyna\" jurnali (1913), \"Padarkush\" (1914).",
           "Газета «Самарканд», журнал «Ойна» (1913), «Падаркуш» (1914).", "The newspaper \"Samarqand\", the journal \"Oyna\" (1913), \"Padarkush\" (1914)."),
           hi={'UZ-SA': '#c9a227'}, pins=[(66.96, 39.65, L("Samarqand", "Самарканд", "Samarkand"))], focus=(66.8, 39.7, 2.4)),
        ST(L("Toshkent: Munavvarqori, Avloniy", "Ташкент: Мунавваркары, Авлони", "Tashkent: Munavvarqori, Avloniy"), L("Yangi usul maktablari, \"Taraqqiy\", \"Xurshid\" (1906).",
           "Новометодные школы, «Тараккий», «Хуршид» (1906).", "New-method schools, \"Taraqqiy\" and \"Khurshid\" (1906)."),
           hi={'UZ-TK': '#1d6fa5', 'UZ-TO': '#1d6fa5'}, pins=[(69.28, 41.31, L("Toshkent", "Ташкент", "Tashkent"))], focus=(69.3, 41.2, 2.4)),
        ST(L("Qo'qon: Muxtoriyat, 1917", "Коканд: автономия, 1917", "Kokand: the Autonomy, 1917"), L("Noyabr oxirida e'lon qilindi, 1918 yil fevralda tor-mor etildi.",
           "Провозглашена в конце ноября, разгромлена в феврале 1918 года.", "Proclaimed at the end of November, crushed in February 1918."),
           hi={'UZ-FA': '#e05d7b', 'UZ-NG': '#f4a261'}, pins=[(70.94, 40.53, L("Qo'qon", "Коканд", "Kokand")), (71.67, 41.0, L("Namangan (Ibrat)", "Наманган (Ибрат)", "Namangan (Ibrat)"))], focus=(71.2, 40.7, 3)),
        ST(L("Buxoro va Xorazm, 1920", "Бухара и Хорезм, 1920", "Bukhara and Khorezm, 1920"), L("Fitrat va Fayzulla Xo'jayev Buxoro Xalq Sovet Respublikasida; Xorazm Xalq Sovet Respublikasi.",
           "Фитрат и Файзулла Ходжаев — в Бухарской народной советской республике; Хорезмская народная советская республика.",
           "Fitrat and Fayzulla Khojaev in the Bukhara People's Soviet Republic; the Khorezm People's Soviet Republic."),
           hi={'UZ-BU': '#7c5cff', 'UZ-XO': '#3a86ff'}, pins=[(64.42, 39.77, L("Buxoro", "Бухара", "Bukhara")), (60.36, 41.38, L("Xiva", "Хива", "Khiva"))], focus=(62.4, 40.6, 2)),
      ], names={r[0]: L(r[1], r[2], r[3]) for r in _REG}),
      SCH(nodes=[
        N('m', L("Yangi usul maktablari", "Новометодные школы", "New-method schools"), -3.2, 1.4, '#1d6fa5', '🏫'),
        N('p', L("Matbuot", "Печать", "The press"), -1.1, 2.2, '#c9a227', '📰'),
        N('t', L("Teatr", "Театр", "Theatre"), 1.1, 2.2, '#e05d7b', '🎭'),
        N('l', L("Ona tili", "Родной язык", "The native language"), 3.2, 1.4, '#3a7d44', '🗣️'),
        N('u', L("Millat uyg'onishi", "Пробуждение народа", "The nation's awakening"), 0, 0, '#7c5cff', '🌅'),
        N('a', L("Mustaqillik g'oyasi", "Идея независимости", "The idea of independence"), 0, -2, '#13a58a', '🕊️'),
      ], links=[('m', 'u'), ('p', 'u'), ('t', 'u'), ('l', 'u'), ('u', 'a')], st=[
        ST(L("Maktab", "Школа", "School"), L("\"Usuli jadid\" - yangi usul. Uni 1884 yilda Qrimda Ismoilbek Gaspirali boshlagan: harflarni tovush usulida o'rgatish bola savodini yillar o'rniga oylarda chiqargan. Turkistonda Munavvarqori Abdurashidxonov 1901 yilda Toshkentda, Mahmudxo'ja Behbudiy Samarqand atrofida yangi usul maktablarini ochdi; Saidrasul Saidazizovning \"Ustodi avval\" alifbosi (1902) shu maktablar uchun yozildi. Diniy darslar bilan birga hisob, geografiya, tarix va ona tili o'qitildi.",
           "«Усули джадид» — новый метод. Его начал в 1884 году в Крыму Исмаил Гаспринский: звуковой метод обучения грамоте давал результат за месяцы, а не годы. В Туркестане новометодные школы открыли Мунавваркары Абдурашидханов (Ташкент, 1901) и Махмудходжа Бехбуди (под Самаркандом); для них была написана азбука Саидрасула Саидазизова «Устоди аввал» (1902). Кроме религии учили арифметике, географии, истории и родному языку.",
           "\"Usul-i jadid\", the new method, was begun in Crimea in 1884 by Ismail Gasprinski: teaching letters by their sounds made a child literate in months rather than years. In Turkestan Munavvarqori Abdurashidkhonov (Tashkent, 1901) and Mahmudkhoja Behbudiy (near Samarkand) opened new-method schools, and Saidrasul Saidazizov's primer \"Ustodi avval\" (1902) was written for them. Besides religion, pupils learned arithmetic, geography, history and their native language."), on=['m']),
        ST(L("Matbuot va teatr", "Печать и театр", "Press and theatre"), L("1906 yildan Toshkentda \"Taraqqiy\" va \"Xurshid\" gazetalari, 1913 yildan Samarqandda Behbudiyning \"Samarqand\" gazetasi va \"Oyna\" jurnali chiqdi: gazeta xalqqa minbar bo'ldi. Behbudiyning \"Padarkush\" dramasi 1914 yilda Samarqand va Toshkentda sahnaga qo'yildi - o'zbek milliy teatri shundan boshlanadi. Behbudiy teatrni \"ibratxona\" deb atagan.",
           "С 1906 года в Ташкенте выходили газеты «Тараккий» и «Хуршид», с 1913 года в Самарканде — газета Бехбуди «Самарканд» и журнал «Ойна»: газета стала трибуной народа. Драма Бехбуди «Падаркуш» в 1914 году была поставлена в Самарканде и Ташкенте — с неё начинается узбекский национальный театр. Бехбуди называл театр «ибратхона» — домом назидания.",
           "From 1906 the newspapers \"Taraqqiy\" and \"Khurshid\" appeared in Tashkent, and from 1913 Behbudiy's newspaper \"Samarqand\" and magazine \"Oyna\" in Samarkand: the paper became the people's platform. Behbudiy's drama \"Padarkush\" was staged in Samarkand and Tashkent in 1914, the beginning of the Uzbek national theatre. Behbudiy called the theatre an \"ibratkhona\", a house of lessons."), on=['m', 'p', 't']),
        ST(L("Til", "Язык", "Language"), L("Abdulla Avloniy \"Turkiy guliston yoxud axloq\" kitobida (1913) yozgan: \"Har bir millatning dunyoda borligini ko'rsatadurgan oyinai hayoti til va adabiyotidur. Milliy tilni yo'qotmak millatning ruhini yo'qotmakdur.\" Jadidlar darslik va gazetalarni xalq tushunadigan ona tilida yozdi.",
           "Абдулла Авлони в книге «Тюркский гюлистан, или Нравственность» (1913) писал: «Зеркало жизни, показывающее, что народ существует в мире, — это его язык и литература. Потерять национальный язык — значит потерять душу народа». Джадиды писали учебники и газеты на понятном народу родном языке.",
           "Abdulla Avloniy wrote in \"Turkiy guliston yoxud axloq\" (1913): \"The mirror of life that shows a nation exists in the world is its language and literature. To lose the national language is to lose the nation's soul.\" The Jadids wrote their textbooks and papers in the native language the people understood."), on=['m', 'p', 't', 'l']),
        ST(L("Uyg'onish", "Пробуждение", "Awakening"), L("Maktab, matbuot, teatr va ona tili - to'rt yo'l bitta maqsadga olib borgan: xalqni jaholatdan olib chiqish, uni o'z tarixi va huquqlarini biladigan millatga aylantirish. Jadidlar buni \"millat uyg'onishi\" deb bildi.",
           "Школа, печать, театр и родной язык — четыре пути вели к одной цели: вывести народ из невежества и сделать его нацией, знающей свою историю и свои права. Джадиды называли это «пробуждением народа».",
           "School, press, theatre and the native language: four paths led to one aim, to bring the people out of ignorance and make them a nation that knows its history and rights. The Jadids called this the nation's awakening."), on=['m', 'p', 't', 'l', 'u']),
        ST(L("Ozodlik: qanday mustaqillik?", "Свобода: какая независимость?", "Freedom: what kind of independence?"), L("Ma'rifat jadidlar uchun siyosiy ozodlikning birinchi sharti edi. Avval muxtoriyat: 1917 yil noyabrida Qo'qondagi qurultoy Turkistonni federativ demokratik Rossiya respublikasi tarkibidagi hududiy muxtoriyat deb e'lon qildi; 1918 yil fevralida bolsheviklar uni qurol bilan tugatdi. To'liq davlat mustaqilligi orzusi 1991 yil 31 avgustda ro'yobga chiqdi.",
           "Для джадидов просвещение было первым условием политической свободы. Сначала — автономия: в ноябре 1917 года съезд в Коканде провозгласил Туркестан территориальной автономией в составе федеративной демократической Российской республики; в феврале 1918 года большевики уничтожили её силой оружия. Мечта о полной государственной независимости сбылась 31 августа 1991 года.",
           "For the Jadids, learning was the first condition of political freedom. First came autonomy: in November 1917 a congress in Kokand declared Turkestan a territorial autonomy within a federal democratic Russian republic; in February 1918 the Bolsheviks crushed it by force. The dream of full state independence came true on 31 August 1991."), on=['m', 'p', 't', 'l', 'u', 'a']),
      ]),
      TL([
        EV('1906', L("\"Taraqqiy\", \"Xurshid\"", "«Тараккий», «Хуршид»", "\"Taraqqiy\", \"Khurshid\""), L("Toshkentda milliy gazetalar.", "Национальные газеты в Ташкенте.",
           "National newspapers in Tashkent."), '📰', '#c9a227', more=L(
           "1906 yilda Toshkentda jadidlarning birinchi o'zbek tilidagi gazetalari chiqdi: Ismoil Obidov muharrirligidagi \"Taraqqiy\" (iyun) va "
           "Munavvar qori Abdurashidxonov chiqargan \"Xurshid\" (sentabr). Ular yangi usul maktablari, ilm va ma'rifatga chaqirdi, chor amaldorlari va "
           "mustamlaka tartibini tanqid qildi. Ikkalasi ham o'sha yili chor hukumati tomonidan yopildi.",
           "В 1906 году в Ташкенте вышли первые узбекоязычные газеты джадидов: «Тараккий» под редакцией Исмаила Обидова (июнь) и «Хуршид» "
           "Мунаввара кори Абдурашидханова (сентябрь). Они звали к школам нового метода, знаниям и просвещению, критиковали колониальные порядки. "
           "Обе газеты в том же году закрыли царские власти.",
           "In 1906 the Jadids' first Uzbek-language newspapers came out in Tashkent: \"Taraqqiy\", edited by Ismoil Obidov (June), and \"Khurshid\" "
           "of Munavvar qori Abdurashidkhonov (September). They called for new-method schools, knowledge and learning and criticised colonial rule. "
           "The tsarist authorities closed both within the year.")),
        EV('1913', L("\"Samarqand\" va \"Oyna\"", "«Самарканд» и «Ойна»", "\"Samarqand\" and \"Oyna\""), L("Behbudiy nashrlari.", "Издания Бехбуди.", "Behbudi's publications."), '📖', '#c9a227', more=L(
           "Mahmudxo'ja Behbudiy (1875-1919) Samarqandda 1913 yilda \"Samarqand\" gazetasini (o'zbek va fors tillarida) va \"Oyna\" jurnalini (1913-1915) "
           "chiqardi. U ularda maktab islohoti, ona tilini o'qitish, ayollar ta'limi va millatning kelajagi haqida yozdi. Behbudiy darsliklar va "
           "\"Padarkush\" dramasini ham yozgan; Samarqandda kitob do'koni va kutubxona ochgan.",
           "Махмудходжа Бехбуди (1875–1919) в 1913 году основал в Самарканде газету «Самарканд» (на узбекском и персидском) и журнал «Ойна» "
           "(1913–1915). В них он писал о реформе школы, преподавании родного языка, образовании женщин и будущем нации. Бехбуди написал также "
           "учебники и драму «Падаркуш», открыл в Самарканде книжную лавку и библиотеку.",
           "Mahmudkhoja Behbudi (1875-1919) founded in Samarkand in 1913 the newspaper \"Samarqand\" (in Uzbek and Persian) and the magazine \"Oyna\" "
           "(\"Mirror\", 1913-1915). In them he wrote about school reform, teaching the mother tongue, girls' education and the nation's future. He also "
           "wrote textbooks and the drama \"Padarkush\", and opened a bookshop and a library in Samarkand.")),
        EV('1914', L("\"Padarkush\" sahnada", "«Падаркуш» на сцене", "\"Padarkush\" on stage"), L("Milliy teatrning boshlanishi.", "Начало национального театра.",
           "The beginning of national theatre."), '🎭', '#e05d7b'),
        EV('1917.11', L("Turkiston Muxtoriyati", "Туркестанская автономия", "The Turkestan Autonomy"), L("Qo'qonda e'lon qilindi.", "Провозглашена в Коканде.", "Proclaimed in Kokand."), '🏛️', '#13a58a'),
        EV('1918.02', L("Qo'qon fojiasi", "Кокандская трагедия", "The Kokand tragedy"), L("Bolsheviklar muxtoriyatni tugatdi.", "Большевики уничтожили автономию.",
           "The Bolsheviks destroyed the autonomy."), '🔥', '#7a1f1f'),
        EV('1919', L("Behbudiy o'ldirildi", "Убит Бехбуди", "Behbudi killed"), L("Qarshida.", "В Карши.", "In Qarshi."), '🕯️', '#555', more=L(
           "1919 yil boshida Behbudiy Samarqanddan yo'lga chiqdi va Shahrisabzda Buxoro amirining odamlari tomonidan qo'lga olindi. U Qarshida "
           "qatl etildi. Amir hukumati jadidlarni o'z tartibiga xavf deb bilardi.",
           "В начале 1919 года Бехбуди выехал из Самарканда и был схвачен в Шахрисабзе людьми бухарского эмира. Его казнили в Карши. "
           "Эмирская власть видела в джадидах угрозу своему порядку.",
           "Early in 1919 Behbudi left Samarkand and was seized in Shahrisabz by men of the Emir of Bukhara. He was executed in Qarshi. "
           "The emir's government saw the Jadids as a threat to its order.")),
        EV('1938.10', L("Qodiriy, Cho'lpon, Fitrat", "Кадыри, Чулпан, Фитрат", "Qodiriy, Cho'lpon, Fitrat"), L("Qatag'on: otib tashlandi.", "Репрессии: расстреляны.",
           "Repression: shot."), '🕯️', '#555', more=L(
           "Abdulla Qodiriy (1894-1938) - birinchi o'zbek romani \"O'tkan kunlar\" va \"Mehrobdan chayon\" muallifi. Cho'lpon (Abdulhamid "
           "Sulaymon o'g'li, 1897-1938) - shoir, \"Kecha va kunduz\" romani muallifi, \"Hamlet\"ni o'zbek tiliga tarjima qilgan. Abdurauf Fitrat "
           "(1886-1938) - olim, dramaturg (\"Abulfayzxon\"), Buxoro Xalq Respublikasida nozir bo'lgan. Uchalasi 1937 yilda \"millatchilik\" va "
           "\"aksilinqilobiy faoliyat\" ayblovi bilan qamoqqa olindi va 1938 yil 4-5 oktyabrga o'tar kechasi Toshkentda otib tashlandi. "
           "Bugun shu joyda \"Shahidlar xotirasi\" yodgorlik majmuasi turibdi.",
           "Абдулла Кадыри (1894–1938) — автор первого узбекского романа «Минувшие дни» и «Скорпион из алтаря». Чулпан (Абдулхамид "
           "Сулейман-оглы, 1897–1938) — поэт, автор романа «Ночь и день», перевёл на узбекский «Гамлета». Абдурауф Фитрат (1886–1938) — учёный, "
           "драматург («Абулфайзхан»), был назиром в Бухарской Народной Республике. Все трое арестованы в 1937 году по обвинению в «национализме» "
           "и «контрреволюционной деятельности» и расстреляны в Ташкенте в ночь с 4 на 5 октября 1938 года. Сегодня на этом месте мемориальный "
           "комплекс «Шахидлар хотираси».",
           "Abdulla Qodiriy (1894-1938) wrote the first Uzbek novel, \"Days Gone By\", and \"The Scorpion from the Altar\". Cho'lpon (Abdulhamid "
           "Sulaymon o'g'li, 1897-1938) was a poet, the author of the novel \"Night and Day\", and translated \"Hamlet\" into Uzbek. Abdurauf Fitrat "
           "(1886-1938) was a scholar and dramatist (\"Abulfayzkhan\") and a minister (nozir) of the Bukhara People's Republic. All three were arrested "
           "in 1937, charged with \"nationalism\" and \"counter-revolutionary activity\", and shot in Tashkent on the night of 4-5 October 1938. "
           "The \"Shahidlar xotirasi\" (Memory of the Martyrs) memorial stands on that site today.")),
        EV('1991', L("Orzu ro'yobga chiqdi", "Мечта сбылась", "The dream came true"), L("Yangi va mustaqil davlat barpo etildi.", "Создано новое, независимое государство.",
           "A new, independent state was built."), 'gerb', '#13a58a', more=L(
           "1991 yil 31 avgustda O'zbekiston mustaqilligi e'lon qilindi: jadidlar orzu qilgan yangi va mustaqil davlat barpo etildi. "
           "1992 yil 2 iyulda davlat gerbi qabul qilindi. Qatag'on qilingan jadidlarning nomlari va asarlari xalqqa qaytarildi.",
           "31 августа 1991 года провозглашена независимость Узбекистана: создано новое, независимое государство, о котором мечтали джадиды. "
           "2 июля 1992 года принят государственный герб. Имена и труды репрессированных джадидов вернулись к народу.",
           "On 31 August 1991 Uzbekistan's independence was proclaimed: the new, independent state the Jadids had dreamt of was built. "
           "The state emblem was adopted on 2 July 1992. The names and works of the repressed Jadids came back to the people.")),
      ]),
  ],
  quiz=[
    Q(L("\"Padarkush\" dramasining muallifi kim?", "Кто автор драмы «Падаркуш»?", "Who wrote the drama \"Padarkush\"?"),
      [L("Mahmudxo'ja Behbudiy", "Махмудходжа Бехбуди", "Mahmudkhoja Behbudi"), L("Abdulla Qodiriy", "Абдулла Кадыри", "Abdulla Qodiriy"), L("Cho'lpon", "Чулпан", "Cho'lpon"), L("Fitrat", "Фитрат", "Fitrat")], 0,
      L("Behbudiy; 1914 yilda sahnaga qo'yilgan.", "Бехбуди; поставлена в 1914 году.", "Behbudi; staged in 1914.")),
    Q(L("Turkiston Muxtoriyati qayerda e'lon qilingan?", "Где провозглашена Туркестанская автономия?", "Where was the Turkestan Autonomy proclaimed?"),
      [L("Qo'qonda", "В Коканде", "Kokand"), L("Toshkentda", "В Ташкенте", "Tashkent"), L("Samarqandda", "В Самарканде", "Samarkand"), L("Buxoroda", "В Бухаре", "Bukhara")], 0,
      L("1917 yil noyabr oxirida Qo'qonda.", "В конце ноября 1917 года в Коканде.", "In Kokand at the end of November 1917.")),
    Q(L("\"Teatr - bu ibratxonadir\" so'zlari kimniki?", "Чьи слова «Театр — это дом назидания»?", "Whose words are \"Theatre is a house of lessons\"?"),
      [L("Abdulla Avloniy", "Абдулла Авлони", "Abdulla Avloniy"), L("Munavvarqori", "Мунавваркары", "Munavvarqori"), L("Behbudiy", "Бехбуди", "Behbudi"), L("Fayzulla Xo'jayev", "Файзулла Ходжаев", "Fayzulla Khojaev")], 0,
      L("Avloniy teatrni xalq uchun ibrat maktabi deb bilgan.", "Авлони считал театр школой назидания для народа.", "Avloniy saw theatre as a school of lessons for the people.")),
    Q(L("\"Usuli jadid\" maktablarida savod qaysi usulda o'rgatilgan?", "Каким методом учили грамоте в школах «усули джадид»?", "How was reading taught in the new-method schools?"),
      [L("Tovush usuli (usuli savtiya)", "Звуковой метод (усули савтия)", "The sound method (usul-i savtiya)"), L("Harflarni yodlash", "Заучивание букв", "Memorising letter names"),
       L("Faqat diniy matnlar", "Только религиозные тексты", "Religious texts only"), L("Rus tilida", "На русском языке", "In Russian")], 0,
      L("Tovush usuli savodni qisqa muddatda chiqarardi.", "Звуковой метод быстро обучал грамоте.", "The sound method taught reading quickly.")),
  ])

# ------------------------------------------------------------------------------------------------ 12
T(id='yot12', ic='🇺🇿',
  t=L("Yoshlarni milliy g'urur va vatanparvarlik ruhida tarbiyalash", "Воспитание молодёжи в духе национальной гордости и патриотизма",
      "Bringing up young people in national pride and patriotism"),
  why=L("Ma'ruzaga ko'ra O'zbekiston aholisining 60 foizdan ortig'i yoshlar. Yoshlarni to'g'ri yo'naltirish - davlatni harakatlantiruvchi "
        "eng kuchli lokomotiv, ma'naviy bo'shliq esa inqiroz manbai. Mavzu yoshlar siyosatining huquqiy asoslari, milliy g'ururni "
        "shakllantiruvchi omillar (tarixiy xotira, ona tili, davlat ramzlari) va amaliy vatanparvarlik haqida.",
        "По лекции, более 60% населения Узбекистана — молодёжь. Правильно направленная молодёжь — самый мощный локомотив государства, а "
        "духовная пустота — источник кризиса. Тема — о правовых основах молодёжной политики, факторах национальной гордости (историческая "
        "память, родной язык, государственные символы) и практическом патриотизме.",
        "According to the lecture, over 60% of Uzbekistan's people are young. Young people well directed are the state's strongest "
        "engine, while a spiritual void breeds crisis. The topic covers the legal basis of youth policy, the sources of national pride "
        "(historical memory, the native language, the state symbols) and practical patriotism."),
  th=[
    (L("Nega yoshlar - ustuvor masala?", "Почему молодёжь — приоритет", "Why young people come first"),
     L("Har qanday qudratli jamiyat o'z fuqarolarining, ayniqsa yoshlarning ma'naviy quvvatiga va davlatga sadoqatiga tayanadi. Dunyo "
       "tajribasida \"demografik dividend\" - mehnatga layoqatli yoshlarning ko'pligi - to'g'ri yo'naltirilsa, taraqqiyot kuchiga "
       "aylanadi; yoshlar loqaydlik yoki yot g'oyalar ta'siriga tushsa - inqirozga. Shu sababli yoshlar masalasi milliy xavfsizlik va "
       "barqarorlik darajasiga ko'tarildi.",
       "Любое сильное общество опирается на духовную силу своих граждан, особенно молодёжи, и на их верность государству. В мировом опыте "
       "«демографический дивиденд» — много молодых трудоспособных людей — при верном направлении становится силой развития, а при "
       "равнодушии или чуждых идеях — причиной кризиса. Поэтому вопрос молодёжи поднят до уровня национальной безопасности и стабильности.",
       "Every strong society rests on the spiritual strength of its citizens, the young above all, and on their loyalty to the state. "
       "World experience shows that a \"demographic dividend\" (many young people of working age) becomes a force for progress when well "
       "directed, and a cause of crisis when it falls into apathy or alien ideas. So youth policy was raised to the level of national "
       "security and stability.")),
    (L("Huquqiy asoslar", "Правовые основы", "The legal basis"),
     L("\"Yoshlarga oid davlat siyosati to'g'risida\"gi Qonun (2016): yosh tadbirkorlik, iqtidorli yoshlarni rag'batlantirish, ijtimoiy "
       "himoyaga muhtojlarga manzilli yordam. \"Yoshlarni harbiy-vatanparvarlik ruhida tarbiyalash konsepsiyasi\" (Vazirlar Mahkamasi "
       "qarori, 2018). Yoshlar ishlari agentligi - yoshlar siyosatini yagona tizimda yurituvchi organ. Yangi tahrirdagi Konstitutsiyada "
       "(2023) davlatning yoshlar oldidagi majburiyatlari alohida moddada (ma'ruzaga ko'ra 79-modda) mustahkamlangan.",
       "Закон «О государственной молодёжной политике» (2016): молодёжное предпринимательство, поощрение одарённых, адресная помощь "
       "нуждающимся. «Концепция военно-патриотического воспитания молодёжи» (постановление Кабмина, 2018). Агентство по делам молодёжи — "
       "орган, ведущий молодёжную политику единой системой. В Конституции в новой редакции (2023) обязанности государства перед молодёжью "
       "закреплены в отдельной статье (по лекции — статья 79).",
       "The Law \"On state youth policy\" (2016): youth enterprise, rewarding talent, targeted help for those in need. The \"Concept of "
       "military-patriotic education of young people\" (Cabinet decision, 2018). The Youth Affairs Agency, the body running youth policy "
       "as one system. The Constitution in its new version (2023) sets the state's duties to young people in a separate article (article "
       "79, per the lecture).")),
    (L("Amaliy vatanparvarlik", "Практический патриотизм", "Practical patriotism"),
     L("Ma'ruza: vatanparvarlik qog'ozdagi qoida yoki baland so'zlar emas, balki Vatanga ichki, samimiy muhabbat, uning har yutug'idan "
       "quvonish va muammolarini hal etishga o'z hissasini qo'shish ehtiyoji. Amaliy vatanparvarlik - halol mehnat, chuqur bilim, adolat "
       "va intizom, mas'uliyat: har bir fuqaro o'z kasbi va ilmi bilan mamlakat taraqqiyotiga g'isht qo'yadi.",
       "Лекция: патриотизм — не правило на бумаге и не громкие слова, а внутренняя искренняя любовь к Родине, радость каждому её успеху и "
       "потребность внести свой вклад в решение её проблем. Практический патриотизм — честный труд, глубокие знания, справедливость и "
       "дисциплина, ответственность: каждый гражданин своей профессией и знанием кладёт кирпич в развитие страны.",
       "The lecture: patriotism is not a rule on paper or loud words, but an inner, sincere love of the homeland, joy at each of its "
       "successes and the need to help solve its problems. Practical patriotism is honest work, deep knowledge, justice and discipline, "
       "responsibility: each citizen lays a brick in the country's progress through their profession and learning.")),
    (L("Milliy g'urur - millatchilik emas", "Национальная гордость — не национализм", "National pride is not nationalism"),
     L("Milliy g'urur hech qachon boshqa xalqlardan ustun turish, shovinizm emas. U o'z tarixi, tili, madaniyati va ma'naviy ildizlarining "
       "qadriga yetish, ularni asrash va bu merosga munosib yashashdir. Ma'ruza uch omilni ajratadi: tarixiy xotira va ajdodlar merosi, "
       "ona tili va milliy madaniyat, davlat ramzlariga hurmat. Tarixiy xotira - millatning ma'naviy immuniteti.",
       "Национальная гордость никогда не означает превосходства над другими народами, шовинизма. Это умение ценить свою историю, язык, "
       "культуру и духовные корни, беречь их и жить достойно этого наследия. Лекция выделяет три фактора: историческая память и наследие "
       "предков, родной язык и национальная культура, уважение к государственным символам. Историческая память — духовный иммунитет "
       "народа.",
       "National pride never means standing above other peoples, or chauvinism. It means valuing one's own history, language, culture and "
       "spiritual roots, guarding them and living worthy of that heritage. The lecture names three factors: historical memory and the "
       "ancestors' legacy, the native language and national culture, and respect for the state symbols. Historical memory is a nation's "
       "spiritual immunity.")),
    (L("Davlat ramzlari", "Государственные символы", "The state symbols"),
     L("Davlat bayrog'i (1991 yil 18 noyabr), gerbi (1992 yil 2 iyul) va madhiyasi (1992 yil 10 dekabr) - fuqaroning mustaqil davlat bilan "
       "ma'naviy va huquqiy bog'liqligining ifodasi. Ma'ruza: xalqaro olimpiadalarda yoki sport musobaqalarida O'zbekiston bayrog'i "
       "ko'tarilib, madhiya yangraganda yoshlar qalbidagi g'urur vatanparvarlikni mustahkamlaydi.",
       "Государственный флаг (18 ноября 1991 года), герб (2 июля 1992 года) и гимн (10 декабря 1992 года) выражают духовную и правовую "
       "связь гражданина с независимым государством. Лекция: когда на олимпиадах или соревнованиях поднимается флаг Узбекистана и звучит "
       "гимн, гордость в сердцах молодёжи укрепляет патриотизм.",
       "The state flag (18 November 1991), emblem (2 July 1992) and anthem (10 December 1992) express a citizen's spiritual and legal bond "
       "with the independent state. The lecture: when Uzbekistan's flag rises and its anthem plays at olympiads or competitions, the pride "
       "young people feel strengthens their patriotism.")),
    (L("Amaliy mexanizmlar", "Практические механизмы", "Practical mechanisms"),
     L("1) Ta'lim tizimi: \"Tarix\", \"Ma'naviyat alifbosi\", \"Tarbiya\" fanlari tahliliy fikrlash va o'zlikni anglashga yo'naltirilgan. "
       "2) Harbiy-vatanparvarlik: \"Vatanparvarlar\" harbiy-sport musobaqalari, \"Amir Temur izdoshlari\", \"Jaloliddin Manguberdi "
       "vorislari\" harakatlari. 3) Raqamli makon: taqiqlash emas, sifatli kontent - video, animatsiya, komiks, ilovalar - va "
       "media-savodxonlik. 4) Ko'ngillilik: \"Yashil makon\" umummilliy loyihasi, keksalarga yordam, obodonlashtirish.",
       "1) Образование: предметы «История», «Азбука духовности», «Воспитание» нацелены на аналитическое мышление и самосознание. 2) "
       "Военно-патриотическое воспитание: военно-спортивные игры «Ватанпарварлар», движения «Последователи Амира Темура», «Наследники "
       "Джалолиддина Мангуберды». 3) Цифровое пространство: не запреты, а качественный контент — видео, анимация, комиксы, приложения — и "
       "медиаграмотность. 4) Волонтёрство: общенациональный проект «Яшил макон», помощь пожилым, благоустройство.",
       "1) Education: the subjects \"History\", \"ABC of spirituality\" and \"Upbringing\" aim at analytical thinking and self-awareness. 2) "
       "Military-patriotic education: the \"Vatanparvarlar\" military sports games and the movements \"Followers of Amir Temur\" and "
       "\"Heirs of Jaloliddin Manguberdi\". 3) The digital space: not bans but quality content (videos, animation, comics, apps) and media "
       "literacy. 4) Volunteering: the national \"Yashil makon\" (Green space) project, helping the elderly, improving neighbourhoods.")),
    (L("Uchinchi Renessans", "Третий Ренессанс", "The Third Renaissance"),
     L("Ma'ruza: birinchi (IX-XII asrlar: al-Xorazmiy, Ibn Sino, Beruniy) va ikkinchi (XIV-XVI asrlar: Amir Temur, Ulug'bek, Navoiy) "
       "Renessans poydevorini ilmga chanqoq, jasoratli yoshlar yaratgan. Bugun Uchinchi Renessans uchun imkoniyatlar: oliy ta'limga "
       "qamrovning oshishi, xorijda o'qish uchun \"El-yurt umidi\" jamg'armasi, \"Besh tashabbus\", IT-parklar, startaplar va yoshlar "
       "tadbirkorligini qo'llab-quvvatlash.",
       "Лекция: фундамент первого (IX–XII века: аль-Хорезми, Ибн Сина, Беруни) и второго (XIV–XVI века: Амир Темур, Улугбек, Навои) "
       "Ренессанса заложили жадные до знаний, смелые молодые люди. Сегодня для Третьего Ренессанса есть возможности: рост охвата высшим "
       "образованием, фонд «Эл-юрт умиди» для учёбы за рубежом, «Пять инициатив», IT-парки, стартапы и поддержка молодёжного "
       "предпринимательства.",
       "The lecture: the foundations of the first (9th-12th centuries: al-Khwarizmi, Ibn Sina, Beruni) and second (14th-16th centuries: "
       "Amir Temur, Ulugbek, Navoi) Renaissances were laid by brave young people hungry for knowledge. Today the Third Renaissance has "
       "its openings: wider access to higher education, the \"El-yurt umidi\" foundation for study abroad, the \"Five initiatives\", IT "
       "parks, start-ups and support for young entrepreneurs.")),
    (L("Istiqboldagi vazifalar", "Задачи на будущее", "Tasks ahead"),
     L("Ma'ruza to'rt vazifani qo'yadi: formallik va yuzaki tadbirlardan voz kechish, yoshlar bilan samimiy muloqot; tashabbus va "
       "ijodkorlikni rag'batlantirish - yoshlar g'oyalarini tinglash va amalga oshirish; ilm, professionallik va fidoyilikni birlashtirish; "
       "milliy va umuminsoniy qadriyatlar muvozanati - o'zlikni saqlagan holda jahon ilmi va tillarini egallash.",
       "Лекция ставит четыре задачи: отказ от формализма и показных мероприятий, искренний диалог с молодёжью; поощрение инициативы и "
       "творчества — слушать идеи молодёжи и воплощать их; соединение знаний, профессионализма и самоотдачи; баланс национальных и "
       "общечеловеческих ценностей — сохраняя себя, овладевать мировой наукой и языками.",
       "The lecture sets four tasks: drop formalism and showy events and talk with young people sincerely; encourage initiative and "
       "creativity by listening to young people's ideas and putting them into practice; join knowledge, professionalism and dedication; "
       "and balance national and universal values, mastering world science and languages while keeping one's identity.")),
  ],
  sc=[SCH(nodes=[
        N('h', L("Tarixiy xotira", "Историческая память", "Historical memory"), -3, 1.4, '#c9a227', '📜'),
        N('l', L("Ona tili va madaniyat", "Родной язык и культура", "Native language and culture"), 0, 2.2, '#3a7d44', '🗣️'),
        N('s', L("Davlat ramzlari", "Государственные символы", "State symbols"), 3, 1.4, '#1d6fa5', '🇺🇿'),
        N('g', L("Milliy g'urur", "Национальная гордость", "National pride"), 0, 0, '#e05d7b', '❤️'),
        N('p', L("Amaliy vatanparvarlik", "Практический патриотизм", "Practical patriotism"), 0, -2, '#13a58a', '🛠️'),
      ], links=[('h', 'g'), ('l', 'g'), ('s', 'g'), ('g', 'p')], st=[
        # owner 2026-12-24: the scene starts with a seed planted in the earth; the tree is the picture the topic itself draws
        ST(L("Urug' ekiladi", "Семя посажено", "A seed is planted"), L("Vatanparvarlik birdaniga paydo bo'lmaydi: u oilada, maktabda, "
           "mahallada ekilgan urug'dan o'sadi. Har bir qadamda daraxt kattalashadi va bitta g'oya - bitta anor - pishadi.",
           "Патриотизм не появляется сразу: он вырастает из семени, посаженного в семье, школе, махалле. С каждым шагом дерево растёт, "
           "и созревает одна идея — один гранат.", "Patriotism does not appear at once: it grows from a seed planted in the family, at "
           "school and in the mahalla. At every step the tree grows and one idea, one pomegranate, ripens."), on=[]),
        ST(L("Tarixiy xotira", "Историческая память", "Historical memory"), L("Shiroq, Tumaris, Spitamen, Jaloliddin, Temur, olimlar va jadidlar merosi - ma'naviy immunitet.",
           "Наследие Ширака, Томирис, Спитамена, Джалолиддина, Темура, учёных и джадидов — духовный иммунитет.",
           "The legacy of Shirak, Tomyris, Spitamenes, Jaloliddin, Temur, the scholars and the Jadids: spiritual immunity."), on=['h']),
        ST(L("Til", "Язык", "Language"), L("Tilga hurmat - Vatanga hurmatning amaliy ko'rinishi.", "Уважение к языку — практическое уважение к Родине.",
           "Respect for the language is respect for the homeland in practice."), on=['h', 'l']),
        ST(L("Ramzlar", "Символы", "Symbols"), L("Bayroq (1991), gerb va madhiya (1992).", "Флаг (1991), герб и гимн (1992).", "The flag (1991), emblem and anthem (1992)."), on=['h', 'l', 's']),
        ST(L("G'urur", "Гордость", "Pride"), L("Uch omil birgalikda milliy g'ururni shakllantiradi - boshqalardan ustunlik emas, o'z qadrini bilish.",
           "Три фактора вместе формируют национальную гордость — не превосходство, а знание своей ценности.",
           "Together the three factors shape national pride: not superiority, but knowing one's worth."), on=['h', 'l', 's', 'g']),
        ST(L("Amal", "Дело", "Action"), L("G'urur ishda ko'rinadi: bilim, halol mehnat, ko'ngillilik.", "Гордость видна в деле: знания, честный труд, волонтёрство.",
           "Pride shows in deeds: knowledge, honest work, volunteering."), on=['h', 'l', 's', 'g', 'p']),
      ]),
      TL([
        EV('IX-XII asr', L("Birinchi Renessans", "Первый Ренессанс", "The First Renaissance"), L("Al-Xorazmiy, Ibn Sino, Beruniy.", "Аль-Хорезми, Ибн Сина, Беруни.",
           "Al-Khwarizmi, Ibn Sina, Beruni."), '🔭', '#c9a227'),
        EV('XIV-XVI asr', L("Ikkinchi Renessans", "Второй Ренессанс", "The Second Renaissance"), L("Amir Temur, Ulug'bek, Navoiy.", "Амир Темур, Улугбек, Навои.",
           "Amir Temur, Ulugbek, Navoi."), '🏰', '#7c5cff'),
        EV('1991.11.18', L("Davlat bayrog'i", "Государственный флаг", "The state flag"), L("Mustaqil davlat ramzi.", "Символ независимого государства.", "A symbol of the independent state."), '🇺🇿', '#1d6fa5'),
        EV('2016', L("Yoshlar siyosati qonuni", "Закон о молодёжной политике", "The youth policy law"), L("Yoshlar huquqlari va qo'llab-quvvatlash.", "Права и поддержка молодёжи.",
           "Young people's rights and support."), '📜', '#13a58a'),
        EV('2023', L("Yangi tahrirdagi Konstitutsiya", "Конституция в новой редакции", "The Constitution, new version"), L("Yoshlarga alohida modda.", "Отдельная статья о молодёжи.",
           "A separate article on young people."), '⚖️', '#13a58a'),
        EV('bugun', L("Uchinchi Renessans", "Третий Ренессанс", "The Third Renaissance"), L("Poydevori - bilimli va vatanparvar yoshlar.", "Его основа — образованная и патриотичная молодёжь.",
           "Its foundation: educated, patriotic young people."), '🚀', '#e05d7b'),
      ]),
  ],
  quiz=[
    Q(L("Ma'ruzaga ko'ra milliy g'urur nima?", "Что такое национальная гордость по лекции?", "What is national pride according to the lecture?"),
      [L("O'z tarixi, tili va madaniyatining qadriga yetish", "Умение ценить свою историю, язык и культуру", "Valuing one's own history, language and culture"),
       L("Boshqa xalqlardan ustunlik", "Превосходство над другими народами", "Superiority over other peoples"), L("Faqat harbiy xizmat", "Только военная служба", "Military service only"), L("Rasmiy tadbirlar", "Официальные мероприятия", "Official ceremonies")], 0,
      L("G'urur - shovinizm emas, o'z merosini asrash va unga munosib yashash.", "Гордость — не шовинизм, а бережное отношение к наследию и жизнь, достойная его.",
        "Pride is not chauvinism; it is guarding one's heritage and living up to it.")),
    Q(L("Ikkinchi Renessans qaysi allomalar nomi bilan bog'liq?", "С чьими именами связан Второй Ренессанс?", "Whose names are linked with the Second Renaissance?"),
      [L("Amir Temur, Ulug'bek, Navoiy", "Амир Темур, Улугбек, Навои", "Amir Temur, Ulugbek, Navoi"),
       L("Xorazmiy, Ibn Sino, Beruniy", "Хорезми, Ибн Сина, Беруни", "al-Khwarizmi, Ibn Sina, Beruni"),
       L("Behbudiy, Fitrat, Cho'lpon", "Бехбуди, Фитрат, Чулпан", "Behbudi, Fitrat, Cho'lpon"),
       L("To'maris va Shiroq", "Томирис и Ширак", "Tomyris and Shirak")], 0,
      L("Birinchi Renessans - Xorazmiy, Ibn Sino, Beruniy; ikkinchisi - Temur, Ulug'bek, Navoiy.", "Первый — Хорезми, Ибн Сина, Беруни; второй — Темур, Улугбек, Навои.", "The first: al-Khwarizmi, Ibn Sina, Beruni; the second: Temur, Ulugbek, Navoi.")),
    Q(L("\"Davlat yoshlar siyosati to'g'risida\"gi qonun nimalarni nazarda tutadi?", "Что предусматривает закон о государственной молодёжной политике?", "What does the Law on state youth policy provide for?"),
      [L("Yoshlar tadbirkorligi, iste'dodlarni rag'batlantirish va muhtojlarga manzilli yordam", "Молодёжное предпринимательство, поощрение талантов и адресную помощь", "Youth enterprise, rewarding talent and targeted help for those in need"),
       L("Harbiy xizmatni bekor qilish", "Отмену военной службы", "Abolishing military service"),
       L("Internetni taqiqlash", "Запрет интернета", "Banning the internet"),
       L("Faqat sport", "Только спорт", "Sport only")], 0,
      L("Yoshlar siyosati milliy xavfsizlik darajasiga ko'tarilgan; uni Yoshlar ishlari agentligi yuritadi.", "Политику ведёт Агентство по делам молодёжи.", "The Youth Affairs Agency runs it.")),
    Q(L("Ma'ruzaga ko'ra, davlat ramzlari yoshlar qalbida nimani kuchaytiradi?", "Что, по лекции, укрепляют в молодёжи государственные символы?", "According to the lecture, what do the state symbols strengthen in young people?"),
      [L("Vatanparvarlik va faxr: bayroq ko'tarilib, madhiya yangraganda", "Патриотизм и гордость, когда поднимается флаг и звучит гимн", "Patriotism and pride, when the flag rises and the anthem plays"),
       L("Boshqa xalqlardan ustunlik hissini", "Чувство превосходства", "A sense of superiority"),
       L("Siyosatdan uzoqlashishni", "Отчуждение от политики", "Distance from politics"),
       L("Hech narsani", "Ничего", "Nothing")], 0,
      L("Bayroq, gerb va madhiya fuqaroning mustaqil davlat bilan ma'naviy va huquqiy bog'liqligini ifodalaydi.", "Флаг, герб и гимн выражают связь гражданина с государством.", "The flag, emblem and anthem express the citizen's bond with the state.")),
  ])

# each scene's look (no look more than twice in the course; app/history/hist_styles.js)
# the Jadids' map shows the borders of 1914 (CShapes 2.0): Russian Turkestan, the Emirate of Bukhara, the Khanate of Khiva
next(t for t in TOPICS if t['id'] == 'yot11')['sc'][0]['era'] = '1914'

STYLES = styles(TOPICS, {
    'yot1': ['puzzle'],                   'yot2': ['book'],                 'yot3': ['calendar'],
    'yot4': ['wood', 'board'],             'yot5': ['vote'],                   'yot6': ['train'],
    'yot7': ['stamps', 'medals'],        'yot8': ['globe', 'flags'],      'yot9': ['build', 'board'],
    'yot10': [None, None, None, None, 'gallery'], 'yot11': ['parch', 'chalk', 'scroll'], 'yot12': ['tree', 'helix'],
})
