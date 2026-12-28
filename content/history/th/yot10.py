# Yangi O'zbekiston tarixi, 10-mavzu: lecture "Vatanimiz milliy qahramonlari - yosh avlod uchun buyuk jasorat namunasi". The portraits
# are the yot10 gallery's pictures (app/history/models/p_*.js, credited in app/history/models/LICENSE.md), saved as WebP; the charts are
# by tools/history/charts.py (y10_davr, y10_saboq). Dates and details beyond the lecture come from Herodotus, Arrian and Polyaenus or are
# flagged for the teacher.
from content.history.base import L, IMG

TH = [
  (L("Dars rejasi (80 daqiqa)", "План занятия (80 минут)", "Class plan (80 minutes)"),
   L("Mavzu: Vatanimiz milliy qahramonlari - yosh avlod uchun buyuk jasorat namunasi.\n"
     "• 1-savol (15 daqiqa): milliy qahramonlik tushunchasi va uning tarixiy ildizlari.\n"
     "• 2-savol (30 daqiqa): el-yurt ozodligi va ma'rifat yo'lida jon fido qilgan siymolar - To'marisdan Shomahmudovlargacha.\n"
     "• 3-savol (10 daqiqa): jasorat - yoshlar ma'naviyatini shakllantirish omili.\n"
     "• 4-savol (10 daqiqa): bugungi O'zbekistonda qahramonlik an'analari va ularni yoshlarga yetkazish yo'llari.\n"
     "• Animatsiya (galereya) va test (15 daqiqa).",
     "Тема: национальные герои нашей Родины — образец великого мужества для молодого поколения.\n"
     "• Вопрос 1 (15 минут): понятие национального героизма и его исторические корни.\n"
     "• Вопрос 2 (30 минут): личности, отдавшие жизнь за свободу страны и просвещение, — от Томирис до Шамахмудовых.\n"
     "• Вопрос 3 (10 минут): мужество как фактор духовного воспитания молодёжи.\n"
     "• Вопрос 4 (10 минут): традиции героизма в сегодняшнем Узбекистане и пути донести их до молодёжи.\n"
     "• Анимация (галерея) и тест (15 минут).",
     "Topic: our homeland's national heroes - a great example of courage for the young generation.\n"
     "• Question 1 (15 minutes): the idea of national heroism and its historical roots.\n"
     "• Question 2 (30 minutes): those who gave their lives for the country's freedom and for learning, from Tomyris to the "
     "Shomahmudovs.\n"
     "• Question 3 (10 minutes): courage as a force that shapes the young.\n"
     "• Question 4 (10 minutes): heroic traditions in today's Uzbekistan and how to pass them on.\n"
     "• Animation (the gallery) and test (15 minutes).")),

  (L("Qahramonlik nima", "Что такое героизм", "What heroism is"),
   L("Ma'ruza: vatanparvarlik, el-yurt ozodligi va millat sha'nini asrash har davrda eng oliy qadriyatlar qatorida turgan. Har bir xalqning "
     "o'z yo'li va bu yo'lda ko'kragini qalqon qilgan qahramonlari bor.\n"
     "• Qahramonlik faqat jang maydonidagi g'alaba emas: u ma'naviy tamoyillarga sadoqat, millat kelajagi uchun shaxsiy manfaatdan voz "
     "kechish, jaholatga qarshi ma'rifat bilan kurashish, og'ir sharoitda ham insoniylik va g'urur saqlash.\n"
     "• Qahramonlik tasodif emas: u xalq dostonlari, og'zaki ijod va tarixiy solnomalarda avloddan-avlodga o'tgan qadriyat.\n"
     "• Vatan - faqat hudud emas, balki oila, nomus, madaniyat va erkinlik.\n"
     "Savol: siz uchun qahramon kim? U jang qilganmi yoki boshqa yo'l bilan jasorat ko'rsatganmi?",
     "Лекция: патриотизм, свобода страны и честь народа во все времена стояли среди высших ценностей. У каждого народа свой путь и свои "
     "герои, заслонившие его грудью.\n"
     "• Героизм — не только победа на поле боя: это верность нравственным принципам, отказ от личной выгоды ради будущего народа, борьба "
     "просвещением против невежества, человечность и достоинство в самых тяжёлых условиях.\n"
     "• Героизм не случаен: это ценность, переходящая из поколения в поколение в дастанах, устном творчестве и летописях.\n"
     "• Родина — не только территория, но и семья, честь, культура и свобода.\n"
     "Вопрос: кто для вас герой? Он сражался или проявил мужество иначе?",
     "The lecture: patriotism, the country's freedom and the nation's honour have always stood among the highest values. Every people has "
     "its own road and heroes who shielded it with their own chests.\n"
     "• Heroism is not only victory in battle: it is loyalty to moral principles, giving up one's own gain for the nation's future, "
     "fighting ignorance with learning, keeping humanity and dignity in the hardest times.\n"
     "• Heroism is no accident: it is a value handed down in epics, folk tales and chronicles.\n"
     "• The homeland is not only a territory but family, honour, culture and freedom.\n"
     "Question: who is a hero to you? Did they fight, or show courage in another way?")),

  (L("Qahramonlar davrlar bo'yicha", "Герои по эпохам", "Heroes through the ages"),
   L("Ma'ruzadagi siymolar ikki ming besh yuz yildan ortiq tarixni qamraydi: qadimgi Turon va So'g'd himoyachilari, mo'g'ullarga va "
     "tarqoqlikka qarshi kurashganlar, ma'rifatparvarlar va urush yillarining oddiy qahramonlari. Ranglar jasorat turini bildiradi.",
     "Личности из лекции охватывают более двух с половиной тысяч лет: защитники древнего Турана и Согда, борцы с монголами и "
     "раздробленностью, просветители и простые герои военных лет. Цвет показывает вид мужества.",
     "The people in the lecture span more than 2,500 years: defenders of ancient Turan and Sogdiana, fighters against the Mongols and "
     "disunity, enlighteners and ordinary heroes of the war years. The colour shows the kind of courage."),
   IMG("y10_davr", L("Milliy qahramonlar: davrlar bo'yicha", "Национальные герои по эпохам", "National heroes through the ages"),
       per_lang=True)),

  (L("To'maris", "Томирис", "Tomyris"),
   L("Ma'ruza: bosqinchilarga qarshi mardona kurashgan To'maris siymosi vatan taqdiri hal bo'layotgan pallada ayol ham qanday ulkan kuch "
     "va matonat ko'rsata olishini isbotladi.\n"
     "• Gerodot (I kitob): massagetlar malikasi To'maris miloddan avvalgi 530 yil atrofida Ahamoniylar shohi Kir II qo'shinini tor-mor "
     "etdi; Kirning o'zi shu jangda halok bo'ldi.\n"
     "• Avval Kir hiyla bilan malikaning o'g'li Spargapisni asir oldi; o'g'il asirlikda o'zini o'ldirdi, shundan keyin To'maris hal qiluvchi "
     "jangga chiqdi.\n"
     "(O'qituvchi: ma'ruzada \"Eron va yunon bosqinchilari\" deyilgan; manbalarda To'maris faqat Eron (Ahamoniylar) qo'shiniga qarshi "
     "kurashgan.) Rasm: Mirkarim Osim \"To'maris\" kitobining muqovasi.",
     "Лекция: образ Томирис, мужественно боровшейся с захватчиками, доказал, какую огромную силу и стойкость может проявить женщина, когда "
     "решается судьба Родины.\n"
     "• Геродот (книга I): царица массагетов Томирис около 530 года до н. э. разгромила войско ахеменидского царя Кира II; сам Кир погиб в "
     "этой битве.\n"
     "• Сначала Кир хитростью взял в плен сына царицы Спаргаписа; сын покончил с собой в плену, и тогда Томирис вышла на решающую битву.\n"
     "(Учителю: в лекции сказано «иранские и греческие захватчики»; по источникам Томирис воевала только с иранским (ахеменидским) "
     "войском.) Рисунок: обложка книги Миркарима Осима «Томирис».",
     "The lecture: Tomyris, who bravely fought the invaders, proved how much strength and steadfastness a woman can show when the "
     "homeland's fate is at stake.\n"
     "• Herodotus (Book I): Tomyris, queen of the Massagetae, crushed the army of the Achaemenid king Cyrus II around 530 BC; Cyrus himself "
     "died in that battle.\n"
     "• First Cyrus took the queen's son Spargapises prisoner by a trick; the son killed himself in captivity, and Tomyris then went to the "
     "decisive battle.\n"
     "(For the teacher: the lecture says \"Iranian and Greek invaders\"; the sources have Tomyris fight only the Iranian (Achaemenid) army.) "
     "Picture: the cover of Mirkarim Osim's book Tomyris."),
   IMG("y10_tomyris", L("To'maris (o'qituvchi yuborgan rasm)", "Томирис (рисунок от учителя)", "Tomyris (a picture from the teacher)"))),

  (L("Shiroq", "Ширак", "Shirak"),
   L("Ma'ruza: Doro I boshchiligidagi Eron qo'shinlari Turon tuprog'iga bostirib kirganida, oddiy cho'pon Shiroq o'z tanasiga jarohat "
     "yetkazib, dushman ichiga kirib boradi va ularni cheksiz cho'llarga yetaklab, halokatga mahkum etadi. Bu - el omonligi yo'lida jonni "
     "qurbon qilishga tayyor fidoyilik namunasi.\n"
     "• Voqeani milodiy II asrda yunon muallifi Poliyen \"Harbiy hiylalar\" kitobida (VII, 12) yozib qoldirgan: sak cho'poni o'zini "
     "jarohatlab, Doro qo'shiniga o'z qabiladoshlaridan qochgan odam qiyofasida keladi va yetti kun davomida qo'shinni suvsiz cho'lga "
     "boshlaydi.\n"
     "• Haqiqat ochilganda Shiroq o'limdan qo'rqmay, vazifasini bajarganini aytgan.\n"
     "Savol: Shiroq nega o'z jonini qurbon qildi? Bugun bunday fidoyilik qanday ko'rinishda bo'lishi mumkin?",
     "Лекция: когда войска Ирана во главе с Дарием I вторглись на землю Турана, простой пастух Ширак нанёс себе раны, проник в стан врага и "
     "завёл его в бескрайнюю пустыню на гибель. Это образец самопожертвования ради спасения народа.\n"
     "• Событие записал во II веке н. э. греческий автор Полиэн в «Стратагемах» (VII, 12): сакский пастух, изувечив себя, пришёл к Дарию "
     "как беглец от своих и семь дней вёл войско по безводной пустыне.\n"
     "• Когда обман раскрылся, Ширак, не страшась смерти, сказал, что исполнил свой долг.\n"
     "Вопрос: почему Ширак пожертвовал жизнью? Как такое самопожертвование может выглядеть сегодня?",
     "The lecture: when the Iranian armies of Darius I invaded the land of Turan, the herdsman Shirak wounded himself, came into the enemy "
     "camp and led it into the endless desert to its ruin: an example of giving one's life for one's people.\n"
     "• The story was written down in the 2nd century AD by the Greek author Polyaenus in his Stratagems (VII, 12): the Saka herdsman, "
     "having maimed himself, came to Darius as a runaway from his own people and led the army through waterless desert for seven days.\n"
     "• When the trick came out, Shirak, unafraid of death, said that he had done his duty.\n"
     "Question: why did Shirak give his life? What could such sacrifice look like today?"),
   IMG("y10_shirak", L("Shiroq (o'qituvchi yuborgan rasm)", "Ширак (рисунок от учителя)", "Shirak (a picture from the teacher)"))),

  (L("Spitamen", "Спитамен", "Spitamenes"),
   L("Ma'ruza: Iskandar Maqduniy (Aleksandr Makedonskiy) qo'shinlariga qarshi murosasiz kurashgan Spitamen harbiy mahorat va el-yurt "
     "ozodligi yo'lida so'nggi nafasigacha kurashish ramzi. Oz sonli va yaxshi qurollanmagan kuchlar bilan jahonni titratgan armiyaga "
     "yillab qarshilik ko'rsatgani turkiy va so'g'diy xalqlarning matonatidan dalolat.\n"
     "• Arrian (\"Iskandarning yurishi\", IV kitob): miloddan avvalgi 329 yilda So'g'd qo'zg'olonini boshladi, Marokandani (Samarqand) qamal "
     "qildi va Politimet (Zarafshon) bo'yida makedon otryadini yo'q qildi.\n"
     "• Qo'zg'olon miloddan avvalgi 328 yil oxirigacha davom etdi; Spitamen ittifoqchilari xiyonati bilan halok bo'ldi.\n"
     "Topshiriq: xaritada Marokanda va Zarafshon vodiysini toping; Spitamen nega aynan shu yerlarda jang qilganini tushuntiring.",
     "Лекция: Спитамен, непримиримо боровшийся с войсками Александра Македонского, — символ воинского мастерства и борьбы за свободу до "
     "последнего вздоха. Годы сопротивления малыми и плохо вооружёнными силами армии, потрясшей мир, говорят о стойкости тюркских и "
     "согдийских народов.\n"
     "• Арриан («Анабасис Александра», книга IV): в 329 году до н. э. он поднял восстание в Согде, осадил Мараканду (Самарканд) и уничтожил "
     "македонский отряд на реке Политимет (Зеравшан).\n"
     "• Восстание продолжалось до конца 328 года до н. э.; Спитамен погиб из-за предательства союзников.\n"
     "Задание: найдите на карте Мараканду и долину Зеравшана; объясните, почему Спитамен сражался именно там.",
     "The lecture: Spitamenes, who fought the armies of Alexander the Great without compromise, is a symbol of military skill and of "
     "fighting for freedom to the last breath. Years of resistance with small, poorly armed forces against an army that shook the world "
     "show the steadfastness of the Turkic and Sogdian peoples.\n"
     "• Arrian (Anabasis of Alexander, Book IV): in 329 BC he raised Sogdiana in revolt, besieged Maracanda (Samarkand) and destroyed a "
     "Macedonian detachment on the Polytimetus (Zarafshan) river.\n"
     "• The rising lasted until late 328 BC; Spitamenes died through his allies' betrayal.\n"
     "Task: find Maracanda and the Zarafshan valley on a map; explain why Spitamenes fought there."),
   IMG("y10_spitamen", L("Spitamen (o'qituvchi yuborgan rasm)", "Спитамен (рисунок от учителя)", "Spitamenes (a picture from the teacher)"))),

  (L("Jaloliddin Manguberdi", "Джалаладдин Мангуберди", "Jalal al-Din Manguberdi"),
   L("Ma'ruza: Xorazmshohlar davlatining so'nggi hukmdori Jaloliddin Manguberdi harbiy shijoat va yengilmas ruhning eng yuksak namunasi. "
     "Mo'g'ullar bosqini shaharlarni kultepaga aylantirgan paytda u Chingizxon qo'shinlariga qarshi o'n yildan ortiq kurashdi.\n"
     "• 1221 yilda Parvon yonida mo'g'ul qo'shinini yengdi.\n"
     "• 1221 yil noyabrida Sind (Hind) daryosi bo'yida qurshovda qoldi va oti bilan daryoga sakrab narigi qirg'oqqa o'tdi. Chingizxon o'g'illariga "
     "\"Otadan o'g'il tug'ilsa, mana shunday bo'lishi kerak!\" degan.\n"
     "• 1231 yilgacha kurashni davom ettirdi. U vatan ozodligini har qanday tojdan ustun qo'ydi.\n"
     "Rasm: \"Chingiznoma\" sahifasi (1596-1600), rassomlar Banvari Xurd va Dharm Das; Britaniya muzeyi; jamoat mulki.",
     "Лекция: последний правитель государства Хорезмшахов Джалаладдин Мангуберди — высший образец воинской доблести и несгибаемого духа. "
     "Когда монгольское нашествие превращало города в развалины, он больше десяти лет сражался с войсками Чингисхана.\n"
     "• В 1221 году разбил монгольское войско у Парвана.\n"
     "• В ноябре 1221 года, окружённый на берегу Инда, прыгнул с конём в реку и переправился на другой берег. Чингисхан сказал сыновьям: "
     "«Вот каким должен быть сын у отца!»\n"
     "• Продолжал борьбу до 1231 года. Свободу Родины он ставил выше любой короны.\n"
     "Рисунок: лист «Чингиз-наме» (1596-1600), художники Банвари Хурд и Дхарм Дас; Британский музей; общественное достояние.",
     "The lecture: Jalal al-Din Manguberdi, the last ruler of the Khwarazmshah state, is the highest example of courage in war and an "
     "unbroken spirit. While the Mongol invasion turned cities into ruins, he fought Chinggis Khan's armies for more than ten years.\n"
     "• In 1221 he defeated a Mongol army near Parwan.\n"
     "• In November 1221, surrounded on the bank of the Indus, he leapt into the river on his horse and crossed to the other side. Chinggis "
     "Khan told his sons: \"Such a son should a father have!\"\n"
     "• He fought on until 1231. He put his country's freedom above any crown.\n"
     "Picture: a page of the Chingiznama (1596-1600) by Banwari Khurd and Dharm Das; British Museum; public domain."),
   IMG("y10_jalal", L("Jaloliddin Sind daryosidan o'tmoqda (\"Chingiznoma\", 1596-1600)", "Джалаладдин переправляется через Инд («Чингиз-наме», 1596-1600)",
                      "Jalal al-Din crossing the Indus (Chingiznama, 1596-1600)"))),

  (L("Amir Temur", "Амир Темур", "Amir Temur"),
   L("Ma'ruza: Sohibqiron Amir Temur tarqoqlikka barham berib, Markaziy Osiyoda qudratli markazlashgan davlat barpo etdi. Uning eng buyuk "
     "xizmati - parchalangan elni bir bayroq ostida birlashtirgani va adolat hamda qonun ustuvorligini (\"Kuch - adolatdadir\") davlat "
     "siyosatining bosh mezoni qilgani.\n"
     "• 1336 yilda Kesh (Shahrisabz) yaqinida tug'ilgan; 1370 yildan hukmdor; poytaxti Samarqand; 1405 yilda O'trorda vafot etgan.\n"
     "• Samarqandda Bibixonim masjidi, Shahrisabzda Oqsaroy qurdirgan; olim va hunarmandlarni poytaxtga to'plagan.\n"
     "• \"Temur tuzuklari\" - davlatni boshqarish qoidalari unga nisbat beriladi.\n"
     "Savol: \"Kuch - adolatdadir\" degan shior bugun davlat uchun nimani anglatadi?",
     "Лекция: Сахибкиран Амир Темур покончил с раздробленностью и создал в Центральной Азии мощное централизованное государство. Его главная "
     "заслуга — объединение раздробленного народа под одним знаменем и превращение справедливости и верховенства закона («Сила — в "
     "справедливости») в главный критерий государственной политики.\n"
     "• Родился в 1336 году близ Кеша (Шахрисабза); правитель с 1370 года; столица — Самарканд; умер в 1405 году в Отраре.\n"
     "• Построил мечеть Биби-Ханым в Самарканде и Ак-Сарай в Шахрисабзе; собрал в столице учёных и мастеров.\n"
     "• Ему приписываются «Уложения Темура» — правила управления государством.\n"
     "Вопрос: что значит для государства сегодня девиз «Сила — в справедливости»?",
     "The lecture: Amir Temur, the Sahibqiran, ended the disunity and built a powerful centralised state in Central Asia. His greatest "
     "service was to unite a divided people under one banner and to make justice and the rule of law (\"Strength lies in justice\") the "
     "main measure of state policy.\n"
     "• Born in 1336 near Kesh (Shahrisabz); ruler from 1370; his capital was Samarkand; he died in 1405 at Otrar.\n"
     "• He built the Bibi-Khanym mosque in Samarkand and the Ak-Saray in Shahrisabz and gathered scholars and craftsmen in his capital.\n"
     "• The Institutes of Temur, rules for governing a state, are attributed to him.\n"
     "Question: what does the motto \"Strength lies in justice\" mean for a state today?"),
   IMG("y10_temur", L("Amir Temur (o'qituvchi yuborgan rasm)", "Амир Темур (рисунок от учителя)", "Amir Temur (a picture from the teacher)"))),

  (L("Alisher Navoiy", "Алишер Навои", "Alisher Navoi"),
   L("Ma'ruza: mutafakkir Alisher Navoiy butun hayoti va ijodini o'zbek tilining qudratini isbotlashga, xalq ma'rifatini oshirishga va adolatli "
     "jamiyat qurishga bag'ishladi. Murakkab siyosiy davrda u o'z boyligini maktablar, madrasalar, shifoxonalar, ko'priklar va karvonsaroylar "
     "qurishga sarfladi.\n"
     "• 1441 yilda Hirotda tug'ilgan, 1501 yilda shu yerda vafot etgan; Husayn Boyqaro saroyida vazir bo'lgan.\n"
     "• \"Xamsa\" - besh dostondan iborat asar; \"Muhokamat ul-lug'atayn\" (1499) asarida turkiy tilning boyligini isbotlagan.\n"
     "• Hirotda Ixlosiya madrasasi va Shifoiya shifoxonasini qurdirgan.\n"
     "Rasm: Navoiy portreti, Mahmud Muzahhibga nisbat beriladi; Mashhad muzeyi; jamoat mulki.",
     "Лекция: мыслитель Алишер Навои посвятил всю жизнь и творчество доказательству силы узбекского языка, просвещению народа и построению "
     "справедливого общества. В сложное время он тратил своё богатство на школы, медресе, больницы, мосты и караван-сараи.\n"
     "• Родился в 1441 году в Герате и умер там же в 1501 году; был визирем при дворе Хусейна Байкары.\n"
     "• «Хамсе» — пять поэм; в трактате «Мухакамат ал-лугатайн» (1499) он доказал богатство тюркского языка.\n"
     "• Построил в Герате медресе Ихласия и больницу Шифаия.\n"
     "Рисунок: портрет Навои, приписывается Махмуду Музаххибу; музей Мешхеда; общественное достояние.",
     "The lecture: the thinker Alisher Navoi gave his whole life and work to proving the strength of the Uzbek language, spreading "
     "learning and building a just society. In difficult times he spent his wealth on schools, madrasas, hospitals, bridges and "
     "caravanserais.\n"
     "• Born in Herat in 1441, he died there in 1501; he served as vizier at the court of Husayn Bayqara.\n"
     "• The Khamsa is a cycle of five poems; in Muhakamat al-Lughatayn (1499) he showed the richness of the Turkic language.\n"
     "• In Herat he built the Ikhlasiya madrasa and the Shifaiya hospital.\n"
     "Picture: a portrait of Navoi attributed to Mahmud Muzahhib; museum in Mashhad; public domain."),
   IMG("y10_navoi", L("Alisher Navoiy (Mahmud Muzahhibga nisbat beriladi)", "Алишер Навои (приписывается Махмуду Музаххибу)",
                      "Alisher Navoi (attributed to Mahmud Muzahhib)"))),

  (L("Jadidlar", "Джадиды", "The Jadids"),
   L("Ma'ruza: XIX asr oxiri va XX asr boshida jaholat va asoratga qarshi kurash yangi bosqichga ko'tarildi. Mahmudxo'ja Behbudiy, "
     "Munavvarqori Abdurashidxonov, Abdulla Avloniy, Abdurauf Fitrat, Abdulla Qodiriy, Abdulhamid Cho'lpon qurol bilan emas, qalam va "
     "ma'rifat bilan millatni uyg'otdi: yangi usul maktablari, gazeta va jurnallar, teatr.\n"
     "• Behbudiy \"Padarkush\" dramasini (1911) yozdi, \"Oyna\" jurnalini chiqardi; Qodiriyning \"O'tkan kunlar\" romani - birinchi o'zbek "
     "romani.\n"
     "• Qodiriy, Cho'lpon va Fitrat 1938 yil oktyabrida otib tashlandi; Munavvarqori 1931 yilda otildi.\n"
     "(O'qituvchi: ma'ruzada hammasi qatl etilgan deyilgan; Behbudiy 1919 yilda Qarshida Buxoro amiri odamlari tomonidan o'ldirilgan, "
     "Avloniy 1934 yilda kasallikdan vafot etgan.)",
     "Лекция: в конце XIX — начале XX века борьба с невежеством и зависимостью поднялась на новую ступень. Махмудходжа Бехбуди, "
     "Мунавваркари Абдурашидханов, Абдулла Авлони, Абдурауф Фитрат, Абдулла Кадыри, Абдулхамид Чулпан будили народ не оружием, а пером и "
     "просвещением: новометодные школы, газеты и журналы, театр.\n"
     "• Бехбуди написал драму «Отцеубийца» (1911) и издавал журнал «Ойна»; роман Кадыри «Минувшие дни» — первый узбекский роман.\n"
     "• Кадыри, Чулпан и Фитрат расстреляны в октябре 1938 года; Мунавваркари — в 1931 году.\n"
     "(Учителю: в лекции сказано, что казнены все; Бехбуди убит в 1919 году в Карши людьми бухарского эмира, Авлони умер в 1934 году от "
     "болезни.)",
     "The lecture: in the late 19th and early 20th century the fight against ignorance and subjugation rose to a new stage. Mahmudkhoja "
     "Behbudi, Munavvar Qori Abdurashidkhanov, Abdulla Avloni, Abdurauf Fitrat, Abdulla Qodiriy and Abdulhamid Cho'lpon woke the nation "
     "not with weapons but with the pen and learning: new-method schools, newspapers and journals, theatre.\n"
     "• Behbudi wrote the play The Patricide (1911) and published the journal Oyna; Qodiriy's Days Gone By is the first Uzbek novel.\n"
     "• Qodiriy, Cho'lpon and Fitrat were shot in October 1938; Munavvar Qori in 1931.\n"
     "(For the teacher: the lecture says all were executed; Behbudi was killed in 1919 at Qarshi by the Bukharan emir's men, and Avloni "
     "died of illness in 1934.)"),
   IMG("y10_jadid", L("Jadidlar (o'qituvchi yuborgan rasm)", "Джадиды (рисунок от учителя)", "The Jadids (a picture from the teacher)"))),

  (L("Jadidlarning ma'naviy jasorati", "Нравственное мужество джадидов", "The Jadids' moral courage"),
   L("Ma'ruza: jadidlar o'z g'oyalari va millat erki yo'lida sovet rejimining shafqatsiz tazyiq va qatag'onlariga uchradi. Joni xavf "
     "ostida ekanini bilsalar ham e'tiqodi va millat kelajagiga ishonchidan chekinmadilar.\n"
     "• Abdulla Qodiriyning asarlari va suddagi mardona tutumi, Cho'lponning erkinlikni kuylagan she'rlari - ma'naviy jasoratning eng yuksak "
     "namunasi.\n"
     "• Ularning fojiali taqdiri mustaqillik qanchalik qimmatga tushganini, har bir ozod kun ortida qancha ziyolilarning qoni va ko'z yoshi "
     "borligini eslatadi.\n"
     "• Toshkentdagi \"Qatag'on qurbonlari xotirasi\" muzeyi ularning va boshqa qurbonlarning xotirasini saqlaydi.\n"
     "Topshiriq: bitta jadidning asaridan bir parcha o'qing va unda qanday g'oya borligini ayting.",
     "Лекция: за свои идеи и свободу народа джадиды подверглись жестоким преследованиям и репрессиям советского режима. Зная, что их "
     "жизнь в опасности, они не отступились от убеждений и веры в будущее народа.\n"
     "• Произведения Абдуллы Кадыри и его мужественное поведение на суде, стихи Чулпана, воспевавшие свободу, — высший образец "
     "нравственного мужества.\n"
     "• Их трагическая судьба напоминает, как дорого обошлась независимость и сколько крови и слёз интеллигенции стоит за каждым "
     "свободным днём.\n"
     "• Музей «Памяти жертв репрессий» в Ташкенте хранит память о них и других жертвах.\n"
     "Задание: прочитайте отрывок из произведения одного джадида и скажите, какая в нём идея.",
     "The lecture: for their ideas and the nation's freedom the Jadids suffered the Soviet regime's harsh persecution and repression. "
     "Knowing their lives were in danger, they did not give up their convictions or their faith in the nation's future.\n"
     "• Abdulla Qodiriy's works and his brave conduct at his trial, and Cho'lpon's poems singing of freedom, are the highest examples of "
     "moral courage.\n"
     "• Their tragic fate reminds us how dearly independence was bought and how much of the intelligentsia's blood and tears lies behind "
     "every free day.\n"
     "• The Museum in Memory of the Victims of Repression in Tashkent keeps their memory and that of other victims.\n"
     "Task: read a passage by one of the Jadids and say what idea it carries.")),

  (L("Shomahmudovlar oilasi", "Семья Шамахмудовых", "The Shomahmudov family"),
   L("Ma'ruza: Ikkinchi jahon urushi yillarida o'zbek xalqi insonparvarligi va jasoratini dunyoga ko'rsatdi. Frontda minglab "
     "vatandoshlarimiz jang qildi, ortda qolganlar esa mislsiz saxovat ko'rsatdi.\n"
     "• Toshkentlik temirchi Shoahmad Shomahmudov va uning rafiqasi Bahri opa urush hududlaridan evakuatsiya qilingan turli millatga mansub "
     "14 yetim bolani o'z qaramog'iga olib, tarbiyalab voyaga yetkazdi.\n"
     "• O'zi och-nahor bo'la turib o'zgalar farzandiga bag'rini ochish - millatimizning qalb kengligi va olijanobligini ko'rsatuvchi "
     "ma'naviy qahramonlik.\n"
     "• Toshkentda bu oilaga yodgorlik o'rnatilgan.\n"
     "Savol: nega bu oila \"qahramon\" deb ataladi, garchi u jang qilmagan bo'lsa ham?",
     "Лекция: в годы Второй мировой войны узбекский народ показал миру свою человечность и мужество. Тысячи наших соотечественников "
     "сражались на фронте, а в тылу люди проявили невиданную щедрость.\n"
     "• Ташкентский кузнец Шаахмед Шамахмудов и его жена Бахри-опа взяли к себе 14 эвакуированных из зоны войны сирот разных "
     "национальностей и вырастили их.\n"
     "• Самим голодая, открыть сердце чужим детям — духовный подвиг, показывающий широту души и благородство народа.\n"
     "• В Ташкенте этой семье поставлен памятник.\n"
     "Вопрос: почему эту семью называют героической, хотя она не воевала?",
     "The lecture: in the Second World War the Uzbek people showed the world their humanity and courage. Thousands of our countrymen fought "
     "at the front, and those at home showed unmatched generosity.\n"
     "• The Tashkent blacksmith Shoahmad Shomahmudov and his wife Bahri took in 14 orphans of different nationalities evacuated from the war "
     "zones and raised them.\n"
     "• Opening your heart to others' children while going hungry yourself is a moral feat that shows the nation's big heart and "
     "nobility.\n"
     "• A monument to the family stands in Tashkent.\n"
     "Question: why is this family called heroic, though it did not fight?"),
   IMG("y10_family", L("Shomahmudovlar oilasi yodgorligi, Toshkent", "Памятник семье Шамахмудовых, Ташкент",
                       "The monument to the Shomahmudov family, Tashkent"))),

  (L("Jasorat - yoshlar uchun maktab", "Мужество — школа для молодёжи", "Courage as a school for the young"),
   L("Ma'ruza: globallashuv davrida yoshlar tarbiyasi muhimroq bo'ldi. Jamiyat yoshlarga chinakam qahramonlarni ko'rsata "
     "olmasa, bu bo'shliqni yuzaki va soxta namunalar egallaydi. Qahramonlar hayoti yoshlarda vatanparvarlik, matonat, milliy g'urur va "
     "ilmga intilishni tarbiyalaydi; Mirzo Ulug'bekning ilmiy matonati, Navoiyning ma'rifiy fidoyiligi va jadidlar kurashi haqiqiy kuch ilm "
     "va tafakkurda ekanini o'rgatadi. Bugun qahramonlik - o'z sohasining fidoyisi bo'lish, ilm va sportda bayroqni baland ko'tarish.",
     "Лекция: в эпоху глобализации воспитание молодёжи стало ещё важнее. Если общество не покажет молодым настоящих "
     "героев, пустоту займут поверхностные и ложные образцы. Жизнь героев воспитывает патриотизм, стойкость, национальную гордость и "
     "стремление к знанию; научное мужество Мирзо Улугбека, просветительское подвижничество Навои и борьба джадидов учат, что настоящая "
     "сила — в знании и мысли. Сегодня героизм — это преданность своему делу, флаг страны на научных и спортивных вершинах.",
     "The lecture: in the age of globalisation, raising the young matters even more. If society cannot show the "
     "young true heroes, shallow and false models fill the gap. The heroes' lives build patriotism, steadfastness, national pride and a "
     "love of learning; Mirzo Ulugbek's scientific courage, Navoi's devotion to learning and the Jadids' struggle teach that real strength "
     "lies in knowledge and thought. Today heroism means devotion to one's own field and raising the flag in science and sport."),
   IMG("y10_saboq", L("Qahramonlik saboqlari", "Уроки героизма", "The lessons of heroism"), per_lang=True)),

  (L("Bugungi O'zbekistonda qahramonlik", "Героизм в сегодняшнем Узбекистане", "Heroism in Uzbekistan today"),
   L("Ma'ruza: mustaqillik yillarida tarixiy haqiqat qaror topdi: sovet davrida soxtalashtirilgan yoki unuttirilgan siymolarning nomlari "
     "qaytarildi.\n"
     "• \"O'zbekiston Qahramoni\" unvoni va \"Oltin Yulduz\" medali ta'sis etildi; unga sazovor olimlar, dehqonlar, shifokorlar, o'qituvchilar "
     "- tinchlik davrining qahramonlari.\n"
     "• Amir Temur ordeni, Jaloliddin Manguberdi ordeni va boshqa mukofotlar qahramonlik an'analarini barhayot saqlaydi.\n"
     "• Yoshlarga yetkazish yo'llari: \"Mendirman Jaloliddin\" kabi filmlar va seriallar; komiks, ilova va audio; dars - bahs va keys-stadi "
     "(\"Men o'sha davrda bo'lganimda nima qilardim?\"); Samarqand, Buxoro, Xiva, Shahrisabz, Qo'qonga ziyorat; tinchlik davri qahramonlari.\n"
     "(O'qituvchi: unvon 1994 yil 5 mayda, Amir Temur ordeni 1996 yilda, Jaloliddin Manguberdi ordeni 2000 yilda ta'sis etilgan - tekshiring.)",
     "Лекция: в годы независимости восторжествовала историческая правда: вернулись имена личностей, искажённых или забытых в советское "
     "время.\n"
     "• Учреждены звание «Герой Узбекистана» и медаль «Золотая Звезда»; удостоенные учёные, дехкане, врачи, учителя — герои мирного "
     "времени.\n"
     "• Орден Амира Темура, орден Джалаладдина Мангуберди и другие награды хранят традиции героизма.\n"
     "• Пути донести их до молодёжи: фильмы и сериалы вроде «Я — Джалаладдин»; комиксы, приложения и аудио; уроки-дискуссии и кейс-стади "
     "(«Как бы я поступил в то время?»); поездки в Самарканд, Бухару, Хиву, Шахрисабз, Коканд; герои мирного времени.\n"
     "(Учителю: звание учреждено 5 мая 1994 года, орден Амира Темура — в 1996, орден Джалаладдина Мангуберди — в 2000 году; проверьте.)",
     "The lecture: in the years of independence historical truth prevailed: the names of those distorted or forgotten in Soviet times came "
     "back.\n"
     "• The title Hero of Uzbekistan and the Gold Star medal were created; the scientists, farmers, doctors and teachers who hold it are "
     "peacetime heroes.\n"
     "• The Order of Amir Temur, the Order of Jalal al-Din Manguberdi and other awards keep the heroic traditions alive.\n"
     "• Ways to reach the young: films and series such as Mendirman Jaloliddin; comics, apps and audio; lessons as debates and case "
     "studies (\"What would I have done then?\"); visits to Samarkand, Bukhara, Khiva, Shahrisabz and Kokand; peacetime heroes.\n"
     "(For the teacher: the title dates from 5 May 1994, the Order of Amir Temur from 1996 and the Order of Jalal al-Din Manguberdi from "
     "2000; please check.)")),

  (L("Mustahkamlash uchun savol va topshiriqlar", "Вопросы и задания для закрепления", "Review questions and tasks"),
   L("• Qahramonlik faqat jang maydonidagi g'alabami? Misollar bilan tushuntiring.\n"
     "• Shiroq, To'maris va Spitamen kimlarga qarshi kurashgan? Ular haqida qaysi qadimgi mualliflar yozgan?\n"
     "• Jaloliddin Manguberdining Sind daryosi bo'yidagi jasoratini so'zlab bering.\n"
     "• Amir Temurning \"Kuch - adolatdadir\" shiori nimani anglatadi?\n"
     "• Navoiy ma'rifat uchun qanday ishlar qilgan?\n"
     "• Jadidlar qanday maqsadni ko'zlagan va ularning taqdiri qanday bo'lgan?\n"
     "• Shomahmudovlar oilasining jasorati nimada?\n"
     "• Topshiriq: o'z mahallangiz yoki shahringizdagi tinchlik davri qahramoni haqida qisqa hikoya yozing.",
     "• Героизм — это только победа на поле боя? Объясните на примерах.\n"
     "• С кем сражались Ширак, Томирис и Спитамен? Какие древние авторы о них писали?\n"
     "• Расскажите о подвиге Джалаладдина Мангуберди на берегу Инда.\n"
     "• Что означает девиз Амира Темура «Сила — в справедливости»?\n"
     "• Что сделал Навои для просвещения?\n"
     "• Какую цель ставили джадиды и какова была их судьба?\n"
     "• В чём подвиг семьи Шамахмудовых?\n"
     "• Задание: напишите короткий рассказ о герое мирного времени из вашей махалли или города.",
     "• Is heroism only victory in battle? Explain with examples.\n"
     "• Whom did Shirak, Tomyris and Spitamenes fight? Which ancient authors wrote about them?\n"
     "• Tell the story of Jalal al-Din Manguberdi's feat on the Indus.\n"
     "• What does Amir Temur's motto \"Strength lies in justice\" mean?\n"
     "• What did Navoi do for learning?\n"
     "• What did the Jadids aim for, and what was their fate?\n"
     "• What was the Shomahmudov family's feat?\n"
     "• Task: write a short story about a peacetime hero from your neighbourhood or city.")),
]
