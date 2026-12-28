# Yangi O'zbekiston tarixi, 11-mavzu: lecture "Jadid ma'rifatparvarlarining millat va yurt ravnaqi yo'lidagi fidoyiligi: tarixiy saboqlar
# va zamonaviy anglash". Charts by tools/history/charts.py (y11_maktab, y11_ozodlik); the Jadid portraits are the picture the teacher sent
# for the yot10 gallery (y10_jadid). Dates beyond the lecture come from the literature it lists or are flagged for the teacher.
from content.history.base import L, IMG

TH = [
  (L("Dars rejasi (80 daqiqa)", "План занятия (80 минут)", "Class plan (80 minutes)"),
   L("Mavzu: jadid ma'rifatparvarlarining millat va yurt ravnaqi yo'lidagi fidoyiligi: tarixiy saboqlar va zamonaviy anglash.\n"
     "• 1-savol (15 daqiqa): XIX asr oxiri - XX asr boshida Turkistondagi inqiroz va jadidchilikning yuzaga kelishi.\n"
     "• 2-savol (25 daqiqa): yangi usul maktablari, matbuot, teatr va milliy til uchun kurash.\n"
     "• 3-savol (15 daqiqa): Turkiston Muxtoriyati, istiqlol orzusi va qatag'on.\n"
     "• 4-savol (10 daqiqa): jadidlar merosi va Yangi O'zbekiston.\n"
     "• Animatsiya va test (15 daqiqa).",
     "Тема: самоотверженность просветителей-джадидов ради процветания народа и края: исторические уроки и современное понимание.\n"
     "• Вопрос 1 (15 минут): кризис в Туркестане конца XIX — начала XX века и появление джадидизма.\n"
     "• Вопрос 2 (25 минут): новометодные школы, печать, театр и борьба за родной язык.\n"
     "• Вопрос 3 (15 минут): Туркестанская автономия, мечта о независимости и репрессии.\n"
     "• Вопрос 4 (10 минут): наследие джадидов и Новый Узбекистан.\n"
     "• Анимация и тест (15 минут).",
     "Topic: the Jadid enlighteners' devotion to the nation and the land: historical lessons and today's understanding.\n"
     "• Question 1 (15 minutes): the crisis in Turkestan at the turn of the 20th century and the rise of Jadidism.\n"
     "• Question 2 (25 minutes): new-method schools, the press, theatre and the fight for the native language.\n"
     "• Question 3 (15 minutes): the Turkestan Autonomy, the dream of independence and the repression.\n"
     "• Question 4 (10 minutes): the Jadid legacy and New Uzbekistan.\n"
     "• Animation and test (15 minutes).")),

  (L("Turkistondagi inqiroz", "Кризис в Туркестане", "The crisis in Turkestan"),
   L("Ma'ruza: XIX asrning ikkinchi yarmi va XX asr boshi Turkiston uchun siyosiy qaramlik, ma'naviy, ma'rifiy va ijtimoiy-iqtisodiy "
     "inqiroz davri bo'ldi. Chor Rossiyasining mustamlakachilik siyosati o'lka boyliklarini talash bilan birga xalqning milliy g'ururi, "
     "madaniyati va ma'naviy ildizlarini kesishga, uni savodsizlikda saqlashga qaratilgan edi.\n"
     "• Ziyolilar mag'lubiyat sababini faqat tashqi bosqinda emas, jamiyatning ichki inqirozida ko'rdi: jaholat, mutaassiblik, dunyoviy "
     "bilimlardan uzilish.\n"
     "• Ta'lim zamondan orqada, madaniy hayot tushkunlikda edi.\n"
     "• Shunday davrda millat taqdiri uchun mas'uliyatni o'z zimmasiga olgan ziyolilar maydonga chiqdi - jadidlar (arabcha \"jadid\" - "
     "yangi).\n"
     "Savol: nega jadidlar muammoning ildizini avvalo jamiyatning o'zidan izladi?",
     "Лекция: вторая половина XIX — начало XX века стали для Туркестана временем политической зависимости, духовного, просветительского и "
     "социально-экономического кризиса. Колониальная политика царской России не только грабила богатства края, но и стремилась подрубить "
     "национальную гордость, культуру и духовные корни народа, удержать его в неграмотности.\n"
     "• Интеллигенция увидела причину поражения не только во внешнем завоевании, но и во внутреннем кризисе общества: невежество, "
     "фанатизм, отрыв от светских знаний.\n"
     "• Образование отстало от времени, культурная жизнь пришла в упадок.\n"
     "• В это время выступила интеллигенция, взявшая на себя ответственность за судьбу народа, — джадиды (араб. «джадид» — новый).\n"
     "Вопрос: почему джадиды искали корень беды прежде всего в самом обществе?",
     "The lecture: the second half of the 19th and the start of the 20th century were for Turkestan a time of political dependence and of "
     "spiritual, educational, social and economic crisis. Tsarist Russia's colonial policy plundered the region's wealth and also tried to "
     "cut the people's national pride, culture and spiritual roots and keep them illiterate.\n"
     "• The intellectuals saw the cause of defeat not only in the outside conquest but in society's inner crisis: ignorance, fanaticism, "
     "being cut off from secular knowledge.\n"
     "• Schooling lagged behind the times and cultural life was in decline.\n"
     "• At that moment intellectuals stepped forward who took responsibility for the nation's fate: the Jadids (Arabic jadid, \"new\").\n"
     "Question: why did the Jadids look for the root of the trouble first of all in society itself?")),

  (L("Jadidchilik nima", "Что такое джадидизм", "What Jadidism was"),
   L("Ma'ruza: jadidchilik shunchaki yangi maktablar yoki bir necha gazeta emas edi; u milliy uyg'onish, ma'naviy poklanish va siyosiy "
     "erkinlik uchun kurashgan ijtimoiy-falsafiy va ma'rifiy oqim bo'ldi. Mahmudxo'ja Behbudiy, Munavvarqori Abdurashidxonov, Abdurauf "
     "Fitrat, Abdulla Avloniy, Is'hoqxon Ibrat, Fayzulla Xo'jayev, Abdulla Qodiriy, Abdulhamid Cho'lpon xalqni jaholat uyqusidan "
     "uyg'otishni hayot falsafasiga aylantirdi. Ularning birinchi xulosasi: qullikdan qutulishning yagona yo'li - ilm va ma'rifat; "
     "o'zligini anglamagan, ilmsiz xalq har qanday mustamlakachining qo'lida oson qurolga aylanadi. Shuning uchun ma'rifat siyosiy "
     "ozodlikning birinchi sharti deb bilindi.",
     "Лекция: джадидизм был не просто новыми школами или несколькими газетами; это было общественно-философское и просветительское "
     "движение за национальное пробуждение, духовное очищение и политическую свободу. Махмудходжа Бехбуди, Мунавваркари Абдурашидханов, "
     "Абдурауф Фитрат, Абдулла Авлони, Исхакхан Ибрат, Файзулла Ходжаев, Абдулла Кадыри, Абдулхамид Чулпан сделали пробуждение народа от "
     "сна невежества смыслом жизни. Их первый вывод: единственный путь избавиться от рабства — знание и просвещение; народ без знаний, не "
     "осознающий себя, становится лёгким орудием любого колонизатора. Поэтому просвещение считалось первым условием политической свободы.",
     "The lecture: Jadidism was not just new schools or a few newspapers; it was a social, philosophical and educational movement for "
     "national awakening, moral renewal and political freedom. Mahmudkhoja Behbudi, Munavvar Qori Abdurashidkhanov, Abdurauf Fitrat, "
     "Abdulla Avloni, Ishaqkhan Ibrat, Fayzulla Khojaev, Abdulla Qodiriy and Abdulhamid Cho'lpon made waking the people from the sleep of "
     "ignorance their life's purpose. Their first conclusion: the only way out of bondage is knowledge and learning; a people without "
     "knowledge, unaware of itself, becomes an easy tool for any coloniser. So learning was seen as the first condition of political "
     "freedom."),
   IMG("y10_jadid", L("Jadidlar (o'qituvchi yuborgan rasm)", "Джадиды (рисунок от учителя)", "The Jadids (a picture from the teacher)"))),

  (L("Maktabdan teatrgacha", "От школы до театра", "From school to theatre"),
   L("Ma'ruza: jadidlar tizimli, strategik va uzoqni ko'ra biladigan arboblar edi. Ularning fidoyiligi to'rt yo'nalishda namoyon bo'ldi: "
     "ta'lim islohoti, milliy matbuot, teatr va milliy tilni asrash. Lenta ularning asosiy qadamlarini ko'rsatadi; keyingi slaydlar har "
     "birini batafsil ochadi.",
     "Лекция: джадиды были системными, стратегически мыслящими и дальновидными деятелями. Их самоотверженность проявилась в четырёх "
     "направлениях: реформа образования, национальная печать, театр и сохранение родного языка. Лента показывает их главные шаги; "
     "следующие слайды раскрывают каждый подробно.",
     "The lecture: the Jadids were systematic, strategic and far-sighted. Their devotion showed in four directions: school reform, a "
     "national press, theatre and saving the native language. The timeline shows their main steps; the next slides open each one."),
   IMG("y11_maktab", L("Jadidlar: maktabdan teatrgacha", "Джадиды: от школы до театра", "The Jadids: from school to theatre"), per_lang=True)),

  (L("\"Usuli jadid\" maktablari", "Школы «усули джадид»", "The new-method schools"),
   L("Ma'ruza: an'anaviy maktablarda o'qish yillab davom etar, lekin o'quvchilar oddiy savod, dunyoviy bilim, hisob va geografiyadan "
     "bexabar qolardi. Behbudiy va Munavvarqori boshchiligidagi jadidlar \"usuli savtiya\" (tovush usuli)ga asoslangan yangi maktablar "
     "ochdi.\n"
     "• Qisqa muddatda savod chiqarish; ona tili, adabiyot, geografiya, tarix, riyoziyot (matematika) va tabiatshunoslik.\n"
     "• Jadidlar darsliklarni ham o'zlari yozdi: Munavvarqorining \"Adibi avval\", \"Adibi soniy\"; Avloniyning \"Birinchi muallim\", "
     "\"Ikkinchi muallim\", \"Turkiy guliston yoxud axloq\".\n"
     "• Munavvarqori Toshkentda 1901 yilda yangi usul maktabini ochgan (B. Qosimov).\n"
     "Topshiriq: tovush usuli bilan harf-hijo usulini solishtiring: qaysi biri tezroq o'qishga o'rgatadi va nega?",
     "Лекция: в традиционных школах учились годами, но ученики оставались без элементарной грамоты, светских знаний, счёта и географии. "
     "Джадиды во главе с Бехбуди и Мунавваркари открыли новые школы на основе «усули савтия» (звукового метода).\n"
     "• Грамота за короткий срок; родной язык, литература, география, история, рийазият (математика) и естествознание.\n"
     "• Учебники джадиды писали сами: «Адиби аввал», «Адиби сони» Мунавваркари; «Первый учитель», «Второй учитель», «Тюркский гулистан, "
     "или Нравственность» Авлони.\n"
     "• Мунавваркари открыл новометодную школу в Ташкенте в 1901 году (Б. Касымов).\n"
     "Задание: сравните звуковой метод с буквослагательным: какой быстрее учит читать и почему?",
     "The lecture: in the traditional schools pupils studied for years yet were left without basic literacy, secular knowledge, arithmetic "
     "or geography. The Jadids, led by Behbudi and Munavvar Qori, opened new schools built on the usul-i savtiya (the sound method).\n"
     "• Reading in a short time; the native language, literature, geography, history, mathematics and natural science.\n"
     "• The Jadids wrote the textbooks themselves: Munavvar Qori's Adib-i avval and Adib-i soni; Avloni's First Teacher, Second Teacher and "
     "Turkic Gulistan, or Morals.\n"
     "• Munavvar Qori opened a new-method school in Tashkent in 1901 (B. Qosimov).\n"
     "Task: compare the sound method with spelling letter by letter: which teaches reading faster, and why?")),

  (L("Milliy matbuot", "Национальная печать", "A national press"),
   L("Ma'ruza: xalqning keng qatlamiga yetib borish va milliy fikrni shakllantirish uchun jadidlar milliy matbuotga asos soldi.\n"
     "• Behbudiy: \"Samarqand\" gazetasi va \"Oyna\" jurnali (1913).\n"
     "• Toshkent va Farg'ona: \"Taraqqiy\", \"Xurshid\" (1906), \"Sadoi Turkiston\", \"Sadoi Farg'ona\" (1914).\n"
     "• Matbuot shunchaki xabar tarqatmadi: jamiyatdagi illatlar, nodonlik va isrofgarchilik ayovsiz tanqid qilindi.\n"
     "• Behbudiyning \"Oyna\"dagi chaqirig'i: \"Bizga ikki emas, to'rt til lozim\" - ona tili bilan birga jahon ilmi va tillarini egallash "
     "dasturi.\n"
     "(O'qituvchi: \"Taraqqiy\"ni Ismoil Obidov chiqargan; ma'ruzada u Munavvarqori nashrlari qatorida keltirilgan.)\n"
     "Savol: \"to'rt til\" deganda Behbudiy qaysi tillarni nazarda tutgan bo'lishi mumkin? Bugun siz uchun qaysi to'rt til kerak?",
     "Лекция: чтобы дойти до широких слоёв народа и сформировать национальную мысль, джадиды основали национальную печать.\n"
     "• Бехбуди: газета «Самарканд» и журнал «Ойна» (1913).\n"
     "• Ташкент и Фергана: «Тараккий», «Хуршид» (1906), «Садои Туркистон», «Садои Фаргона» (1914).\n"
     "• Печать не только сообщала новости: она беспощадно критиковала пороки общества, невежество и расточительство.\n"
     "• Призыв Бехбуди в «Ойне»: «Нам нужны не два, а четыре языка» — программа овладения мировой наукой и языками вместе с родным.\n"
     "(Учителю: «Тараккий» издавал Исмаил Абидов; в лекции газета названа среди изданий Мунавваркари.)\n"
     "Вопрос: какие «четыре языка» мог иметь в виду Бехбуди? Какие четыре языка нужны вам сегодня?",
     "The lecture: to reach the broad public and shape national thought, the Jadids founded a national press.\n"
     "• Behbudi: the newspaper Samarqand and the journal Oyna (1913).\n"
     "• Tashkent and Fergana: Taraqqiy, Khurshid (1906), Sadoi Turkiston and Sadoi Farg'ona (1914).\n"
     "• The press did more than spread news: it fiercely criticised society's vices, ignorance and waste.\n"
     "• Behbudi's call in Oyna: \"We need not two but four languages\", a programme for mastering world science and languages along with "
     "the native tongue.\n"
     "(For the teacher: Taraqqiy was published by Ismoil Obidov; the lecture lists it among Munavvar Qori's papers.)\n"
     "Question: which \"four languages\" might Behbudi have meant? Which four do you need today?")),

  (L("Teatr - ibratxona", "Театр — дом назидания", "Theatre as a school of lessons"),
   L("Ma'ruza: jadidlar teatrni ko'ngilochar vosita emas, xalqni uyg'otuvchi va uning fojiasini o'ziga ko'rsatuvchi ma'naviy ko'zgu deb "
     "bildi.\n"
     "• Behbudiyning \"Padarkush\" dramasi Turkiston teatrining poydevori bo'ldi: u savodsizlik va johillikning inson va oila taqdiriga "
     "keltiradigan mudhish oqibatlarini ochiq ko'rsatdi. Drama 1911 yilda yozilgan, 1914 yilda Samarqand va Toshkentda sahnaga qo'yilgan.\n"
     "• Abdulla Avloniy: \"Teatr - bu ibratxonadir\".\n"
     "• Avloniy o'zi ham teatr truppasi tuzib, sahnada o'ynagan.\n"
     "Topshiriq: \"Padarkush\" mazmunini qisqa so'zlab bering: o'g'il nega otasini o'ldiradi va muallif buning sababini nimada ko'radi?",
     "Лекция: джадиды видели в театре не развлечение, а духовное зеркало, пробуждающее народ и показывающее ему его же трагедию.\n"
     "• Драма Бехбуди «Отцеубийца» стала основой туркестанского театра: она открыто показала страшные последствия неграмотности и "
     "невежества для человека и семьи. Драма написана в 1911 году и поставлена в 1914 году в Самарканде и Ташкенте.\n"
     "• Абдулла Авлони: «Театр — это дом назидания».\n"
     "• Авлони сам создал театральную труппу и играл на сцене.\n"
     "Задание: кратко перескажите «Отцеубийцу»: почему сын убивает отца и в чём автор видит причину?",
     "The lecture: the Jadids saw theatre not as entertainment but as a moral mirror that wakes the people and shows them their own "
     "tragedy.\n"
     "• Behbudi's play The Patricide became the foundation of Turkestan's theatre: it openly showed the terrible results of illiteracy and "
     "ignorance for a person and a family. It was written in 1911 and staged in 1914 in Samarkand and Tashkent.\n"
     "• Abdulla Avloni: \"Theatre is a house of lessons.\"\n"
     "• Avloni himself founded a theatre troupe and acted on stage.\n"
     "Task: retell The Patricide briefly: why does the son kill his father, and where does the author see the cause?")),

  (L("Milliy til uchun kurash", "Борьба за родной язык", "The fight for the native language"),
   L("Ma'ruza: mustamlakachilik va ruslashtirish siyosati avj olgan sharoitda jadidlar o'zbek (turkiy) tilining sofligi va nufuzi uchun "
     "kurashdi. Fitrat, Cho'lpon, Avloniy til - millatning ruhi va mavjudlik sharti ekanini chuqur his qildi.\n"
     "• Abdulla Avloniy: \"Har bir millatning dunyoda borlig'ini ko'rsatadurgan oyinai hayoti tili va adabiyotidur. Milliy tilni yo'qotmak - "
     "millatning ruhini yo'qotmakdur.\"\n"
     "• Fitrat 1919 yilda \"Chig'atoy gurungi\" to'garagini tuzib, til va imlo masalalari bilan shug'ullangan (O'qituvchi tekshirsin).\n"
     "• Bu so'zlar bugun ham o'tkirligini yo'qotmagan: 1989 yilda o'zbek tiliga davlat tili maqomi berildi.\n"
     "Savol: til yo'qolsa, millat nimani yo'qotadi? Misollar keltiring.",
     "Лекция: в условиях колониализма и русификации джадиды боролись за чистоту и авторитет узбекского (тюркского) языка. Фитрат, Чулпан, "
     "Авлони глубоко чувствовали, что язык — душа народа и условие его существования.\n"
     "• Абдулла Авлони: «Зеркало жизни, показывающее существование каждого народа в мире, — его язык и литература. Потерять родной язык — "
     "значит потерять душу народа».\n"
     "• Фитрат в 1919 году создал кружок «Чагатайская беседа» и занимался вопросами языка и орфографии (учителю проверить).\n"
     "• Эти слова не утратили остроты: в 1989 году узбекскому языку был придан статус государственного.\n"
     "Вопрос: что теряет народ, если теряет язык? Приведите примеры.",
     "The lecture: under colonial rule and Russification the Jadids fought for the purity and standing of the Uzbek (Turkic) language. "
     "Fitrat, Cho'lpon and Avloni felt deeply that language is the soul of a nation and the condition of its existence.\n"
     "• Abdulla Avloni: \"The mirror of life that shows each nation's existence in the world is its language and literature. To lose the "
     "national language is to lose the nation's soul.\"\n"
     "• In 1919 Fitrat founded the Chagatai Conversation circle, which worked on language and spelling (for the teacher to check).\n"
     "• The words are still sharp today: in 1989 Uzbek was made the state language.\n"
     "Question: what does a nation lose if it loses its language? Give examples.")),

  (L("Turkiston Muxtoriyati", "Туркестанская автономия", "The Turkestan Autonomy"),
   L("Ma'ruza: jadidlarning oliy maqsadi - Turkistonning siyosiy erkinligi va milliy davlatchilikni tiklash edi. 1917 yil noyabrida Qo'qonda "
     "to'plangan o'lka vakillari Turkiston Muxtoriyati tuzilganini e'lon qildi - Markaziy Osiyoda demokratik, huquqiy, milliy davlatchilik "
     "yo'lidagi birinchi amaliy qadam. Hukumat 1918 yil fevralida bolsheviklar tomonidan qonga botirildi, ammo xalq qalbida istiqlol "
     "uchqunini yoqdi. Jadidlar keyin Buxoro va Xorazm xalq respublikalarini tuzishda ishtirok etdi. (O'qituvchi: ma'ruzada Mustafa Cho'qay, "
     "Behbudiy va Asadullaxo'jayev rahbarlar deb keltirilgan; hukumat raisi avval Muhammadjon Tinishboyev, keyin Mustafa Cho'qay bo'lgan.)",
     "Лекция: высшая цель джадидов — политическая свобода Туркестана и восстановление национальной государственности. В ноябре 1917 года "
     "собравшиеся в Коканде представители края провозгласили Туркестанскую автономию — первый практический шаг к демократической, правовой, "
     "национальной государственности в Центральной Азии. В феврале 1918 года большевики потопили её в крови, но она зажгла в народе искру "
     "независимости. Затем джадиды участвовали в создании Бухарской и Хорезмской народных республик. (Учителю: в лекции руководителями "
     "названы Мустафа Чокай, Бехбуди и Асадуллаходжаев; председателем правительства был сначала Мухаммеджан Тынышбаев, затем Мустафа Чокай.)",
     "The lecture: the Jadids' highest aim was Turkestan's political freedom and the revival of national statehood. In November 1917 the "
     "region's delegates gathered in Kokand proclaimed the Turkestan Autonomy, the first practical step towards democratic, lawful, national "
     "statehood in Central Asia. In February 1918 the Bolsheviks crushed it in blood, but it lit a spark of independence in the people. "
     "The Jadids later helped found the Bukhara and Khorezm People's Republics. (For the teacher: the lecture names Mustafa Chokay, Behbudi "
     "and Asadullakhojaev as leaders; the head of government was first Muhammadjan Tinishbayev, then Mustafa Chokay.)"),
   IMG("y11_ozodlik", L("Ozodlik orzusi va qatag'on, 1917-1991", "Мечта о свободе и репрессии, 1917-1991", "The dream of freedom and the repression, 1917-1991"),
       per_lang=True)),

  (L("Qatag'on yillari", "Годы репрессий", "The years of repression"),
   L("Ma'ruza: bolsheviklar hokimiyatni to'liq qo'lga olgach, jadidlarning erkin fikriga, ma'rifat va ozodlik g'oyalariga chiday olmadi. "
     "1920-1930 yillarda repressiya mashinasi ishga tushdi: \"millatchilik\", \"aksilinqilobchilik\", \"panturkizm\" kabi soxta ayblovlar.\n"
     "• 1937-1938 yillar millatning eng sara, ilmli va vatanparvar ziyolilarini jismonan yo'q qildi: Fitrat, Cho'lpon, Qodiriy, "
     "Fayzulla Xo'jayev va yuzlab boshqalar otildi yoki surgun qilindi; Munavvarqori 1931 yilda otilgan.\n"
     "• Ularni jismonan yo'q qilish mumkin edi, g'oyalarini emas. Qodiriyning suddagi mardona tutumi, Cho'lponning so'nggi nafasigacha "
     "erkinlikni kuylagani - ma'naviy jasoratning eng yuksak cho'qqisi.\n"
     "• Toshkentdagi \"Qatag'on qurbonlari xotirasi\" muzeyi ularning nomini saqlaydi.\n"
     "Savol: nega totalitar tuzum aynan ziyolilardan qo'rqqan?",
     "Лекция: полностью захватив власть, большевики не смогли терпеть свободную мысль джадидов, их идеи просвещения и свободы. В 1920-1930-е "
     "годы заработала машина репрессий: ложные обвинения в «национализме», «контрреволюции», «пантюркизме».\n"
     "• 1937-1938 годы физически уничтожили лучшую, самую образованную и патриотичную интеллигенцию: Фитрат, Чулпан, Кадыри, Файзулла "
     "Ходжаев и сотни других расстреляны или сосланы; Мунавваркари расстрелян в 1931 году.\n"
     "• Их можно было уничтожить физически, но не их идеи. Мужество Кадыри на суде, Чулпан, до последнего вздоха воспевавший свободу, — "
     "вершина нравственного мужества.\n"
     "• Музей «Памяти жертв репрессий» в Ташкенте хранит их имена.\n"
     "Вопрос: почему тоталитарный режим боялся именно интеллигенции?",
     "The lecture: once the Bolsheviks held full power they could not bear the Jadids' free thought and their ideas of learning and "
     "freedom. In the 1920s and 1930s the machine of repression started: false charges of \"nationalism\", \"counter-revolution\" and "
     "\"pan-Turkism\".\n"
     "• 1937-1938 physically destroyed the nation's best, most learned and patriotic intellectuals: Fitrat, Cho'lpon, Qodiriy, Fayzulla "
     "Khojaev and hundreds more were shot or exiled; Munavvar Qori was shot in 1931.\n"
     "• They could be destroyed in body, but not their ideas. Qodiriy's courage at his trial and Cho'lpon singing of freedom to his last "
     "breath are the peak of moral courage.\n"
     "• The Museum in Memory of the Victims of Repression in Tashkent keeps their names.\n"
     "Question: why did a totalitarian regime fear the intellectuals above all?")),

  (L("Jadidlar merosi va Yangi O'zbekiston", "Наследие джадидов и Новый Узбекистан", "The Jadid legacy and New Uzbekistan"),
   L("Ma'ruza: bugungi davr - jadidlar orzu qilgan va jon fido qilgan ozod davr. Mustaqillikdan keyin qora ro'yxatdagi nomlar va "
     "taqiqlangan asarlar qaytdi; so'nggi yillarda Uchinchi Renessans strategiyasi doirasida jadidlar merosini o'rganish yangi bosqichga "
     "ko'tarildi: asarlar qayta nashr etilmoqda, muzey va ilmiy markazlar tuzilmoqda. Yoshlar uchun saboqlar:\n"
     "• Fidoyilik: Behbudiy, Munavvarqori, Fayzulla Xo'jayev boyligini maktab, gazeta va yoshlarni Yevropaga (jumladan Germaniyaga) o'qishga "
     "yuborishga sarfladi.\n"
     "• Ilm: taraqqiyot kaliti - bilim, xorijiy tillar, fan va innovatsiya.\n"
     "• Milliy o'zlik: til, madaniyat va tarix - globallashuvdagi ma'naviy qalqon.\n"
     "• Erkin fikr: takrorlash emas, tahlil; ko'r-ko'rona taqlid emas, tanqidiy fikr.",
     "Лекция: наше время — та свободная эпоха, о которой мечтали джадиды и за которую отдали жизнь. После независимости вернулись имена из "
     "чёрных списков и запрещённые произведения; в последние годы в рамках стратегии Третьего Ренессанса изучение наследия джадидов вышло на "
     "новый уровень: труды переиздаются, создаются музеи и научные центры. Уроки для молодёжи:\n"
     "• Самоотверженность: Бехбуди, Мунавваркари, Файзулла Ходжаев тратили богатство на школы, газеты и учёбу молодёжи в Европе (в том "
     "числе в Германии).\n"
     "• Знание: ключ к прогрессу — знания, иностранные языки, наука и инновации.\n"
     "• Национальная идентичность: язык, культура и история — духовный щит в эпоху глобализации.\n"
     "• Свободная мысль: не повторять, а анализировать; не слепо подражать, а мыслить критически.",
     "The lecture: our time is the free age the Jadids dreamt of and died for. After independence the blacklisted names and banned works "
     "came back; in recent years, under the Third Renaissance strategy, the study of the Jadid legacy has reached a new stage: their works "
     "are republished and museums and research centres founded. Lessons for the young:\n"
     "• Devotion: Behbudi, Munavvar Qori and Fayzulla Khojaev spent their wealth on schools, newspapers and sending young people to study "
     "in Europe, Germany among others.\n"
     "• Knowledge: the key to progress is learning, foreign languages, science and innovation.\n"
     "• National identity: language, culture and history are a moral shield in a globalised world.\n"
     "• Free thought: analyse rather than repeat; think critically rather than imitate blindly.")),

  (L("Mustahkamlash uchun savol va topshiriqlar", "Вопросы и задания для закрепления", "Review questions and tasks"),
   L("• Jadidchilik qanday sharoitda va nima uchun yuzaga keldi?\n"
     "• \"Usuli savtiya\" maktablari an'anaviy maktablardan nimasi bilan farq qilgan?\n"
     "• Jadidlar qaysi gazeta va jurnallarni chiqargan?\n"
     "• \"Padarkush\" dramasi nima haqida va u nega muhim?\n"
     "• Avloniy til haqida nima degan?\n"
     "• Turkiston Muxtoriyati qachon va qayerda e'lon qilindi, u bilan nima bo'ldi?\n"
     "• Jadidlar taqdiri qanday yakunlandi?\n"
     "• Topshiriq: bitta jadidni tanlang va uning bugungi talaba uchun eng muhim g'oyasini bir sahifada yozing.",
     "• В каких условиях и почему возник джадидизм?\n"
     "• Чем школы «усули савтия» отличались от традиционных?\n"
     "• Какие газеты и журналы выпускали джадиды?\n"
     "• О чём драма «Отцеубийца» и почему она важна?\n"
     "• Что сказал Авлони о языке?\n"
     "• Когда и где была провозглашена Туркестанская автономия и что с ней стало?\n"
     "• Чем закончилась судьба джадидов?\n"
     "• Задание: выберите одного джадида и на одной странице напишите его самую важную идею для сегодняшнего студента.",
     "• Under what conditions and why did Jadidism arise?\n"
     "• How did the usul-i savtiya schools differ from the traditional ones?\n"
     "• Which newspapers and journals did the Jadids publish?\n"
     "• What is The Patricide about, and why does it matter?\n"
     "• What did Avloni say about language?\n"
     "• When and where was the Turkestan Autonomy proclaimed, and what happened to it?\n"
     "• How did the Jadids' fate end?\n"
     "• Task: choose one Jadid and write, on one page, the idea of theirs that matters most to a student today.")),
]
