# Yangi O'zbekiston tarixi, 5-mavzu: lecture "5-mavzu: O'zbekistonda demokratik, fuqarolik jamiyati asoslarining shakllanishi, amalga
# oshirilgan siyosiy islohotlar" (elections). The documents hub, the two halves of the timeline of election laws and the seats chart are
# drawn by tools/history/charts.py (y5_hujjat, y5_qonuna, y5_qonunb, y5_palata).
from content.history.base import L, IMG

TH = [
  (L("Dars rejasi (80 daqiqa)", "План занятия (80 минут)", "Class plan (80 minutes)"),
   L("Mavzu: O'zbekistonda demokratik, fuqarolik jamiyati asoslarining shakllanishi, siyosiy islohotlar.\n"
     "• 1-savol (20 daqiqa): saylov tushunchasi va uning ahamiyati.\n"
     "• 2-savol (25 daqiqa): xalqaro saylov standartlari va O'zbekiston qonunchiligi.\n"
     "• 3-savol (20 daqiqa): O'zbekistonda saylov qonunchiligining rivojlanishi.\n"
     "• Animatsiya va test (15 daqiqa).",
     "Тема: формирование основ демократического гражданского общества в Узбекистане, политические реформы.\n"
     "• Вопрос 1 (20 минут): понятие выборов и их значение.\n"
     "• Вопрос 2 (25 минут): международные избирательные стандарты и законодательство Узбекистана.\n"
     "• Вопрос 3 (20 минут): развитие избирательного законодательства Узбекистана.\n"
     "• Анимация и тест (15 минут).",
     "Topic: the foundations of a democratic civil society in Uzbekistan and its political reforms.\n"
     "• Question 1 (20 minutes): what elections are and why they matter.\n"
     "• Question 2 (25 minutes): international election standards and the law of Uzbekistan.\n"
     "• Question 3 (20 minutes): how Uzbekistan's election law developed.\n"
     "• Animation and test (15 minutes).")),

  (L("Saylov nima?", "Что такое выборы?", "What is an election?"),
   L("Ma'ruza:\n"
     "• Saylov - xalq hokimiyatchiligining timsoli; u jamiyat a'zolarining va saylovchi fuqaroning manfaatini ifoda etadi.\n"
     "• \"Kuchli davlatdan - kuchli fuqarolik jamiyati sari\" islohotlarida saylovlarning o'rni beqiyos.\n"
     "• Birinchi Prezident: \"demokratiya va saylov tushunchalari doimo yonma-yon yuradi... Saylov - demokratiya degani. Demokratiya - bu "
     "saylov degani\".\n"
     "• Saylovlar ko'p asrlik taraqqiyot mahsuli; bugun dunyoning aksariyat mamlakatlarida siyosiy tizimning ajralmas qismi. Mamlakatdagi "
     "huquqiy davlat va fuqarolik jamiyati darajasi uning saylovlari, aholining ishtiroki va saylov saviyasiga qarab baholanadi.\n"
     "• Erkin va chinakam ifoda etilgan xalq irodasi - har qanday hukumat qonuniyligining asosi.\n"
     "Savol: siz qaysi yoshdan saylovda ovoz bera olasiz? Hayotingizdagi birinchi saylov qaysi bo'ladi?",
     "Лекция:\n"
     "• Выборы — символ народовластия; они выражают интересы членов общества и избирателя-гражданина.\n"
     "• В реформах «от сильного государства — к сильному гражданскому обществу» роль выборов неоценима.\n"
     "• Первый Президент: «понятия демократии и выборов всегда идут рядом... Выборы — это демократия. Демократия — это выборы».\n"
     "• Выборы — плод многовекового развития; сегодня в большинстве стран это неотъемлемая часть политической системы. Уровень правового "
     "государства и гражданского общества оценивают по выборам, участию населения и их качеству.\n"
     "• Свободно и подлинно выраженная воля народа — основа законности любой власти.\n"
     "Вопрос: с какого возраста вы можете голосовать? Какими будут ваши первые выборы?",
     "The lecture:\n"
     "• An election is the symbol of the people's power; it expresses the interests of society and of each voter.\n"
     "• In the reforms \"from a strong state to a strong civil society\" elections play a central part.\n"
     "• The first President: \"democracy and elections always go side by side... An election means democracy. Democracy means "
     "elections\".\n"
     "• Elections grew over centuries; today they are part of the political system in most countries. A country's rule of law and civil "
     "society are judged by its elections, by how many people take part and by their quality.\n"
     "• The freely and truly expressed will of the people is the basis of any government's legitimacy.\n"
     "Question: from what age can you vote? Which will be your first election?")),

  (L("Vakillik demokratiyasi", "Представительная демократия", "Representative democracy"),
   L("Ma'ruza:\n"
     "• Vakillik demokratiyasi - fuqarolar manfaatlarini birlashtirib, qonun va qarorlar qabul qilish huquqi berilgan saylanadigan "
     "muassasalar orqali xalq hokimiyatini amalga oshirish. U saylov jarayoni demokratik bo'lgandagina to'la ishlaydi.\n"
     "• Davlat organlari ikki yo'l bilan shakllanadi: saylov va tayinlash. O'zbekistonda ijro va sud hokimiyatining oliy mansablariga "
     "tayinlashni saylanadigan organlar amalga oshiradi.\n"
     "• Saylov, referendum kabi, xalq irodasining to'g'ridan-to'g'ri, qonunlashtirilgan ifodasi.\n"
     "• Davlat organlari adolatli saylovsiz tuzilsa, fuqarolar qonunga ixtiyoriy itoat etmaydi va keskin qarama-qarshiliklardan qochib "
     "bo'lmaydi. Demokratik saylovlar hokimiyat masalasini kuch bilan hal etishni butunlay inkor etadi.\n"
     "• Prezident Konstitutsiya va qonunlar vakolat bergan idoralar haqida: \"xalq davlat hokimiyatining birdan-bir manbaidir\".\n"
     "Topshiriq: o'z tumaningiz yoki shahringizdagi saylanadigan va tayinlanadigan uchta lavozimni yozing.",
     "Лекция:\n"
     "• Представительная демократия — осуществление народовластия через выборные учреждения, которые объединяют интересы граждан и "
     "наделены правом принимать законы и решения. Она работает в полную силу, только если выборы демократичны.\n"
     "• Органы государства формируются двумя путями: выборами и назначением. В Узбекистане назначения на высшие посты исполнительной и "
     "судебной власти проводят выборные органы.\n"
     "• Выборы, как и референдум, — законно оформленное прямое выражение воли народа.\n"
     "• Если органы власти созданы без справедливых выборов, граждане не подчиняются закону добровольно и острых противоречий не "
     "избежать. Демократические выборы полностью отрицают решение вопроса о власти силой.\n"
     "• «Народ — единственный источник государственной власти».\n"
     "Задание: запишите три выборные и три назначаемые должности в вашем районе или городе.",
     "The lecture:\n"
     "• Representative democracy is the people's power exercised through elected bodies that bring citizens' interests together and have "
     "the right to pass laws and decisions. It works fully only when elections are democratic.\n"
     "• State bodies are formed in two ways: by election and by appointment. In Uzbekistan, appointments to the top posts of the "
     "executive and the courts are made by elected bodies.\n"
     "• An election, like a referendum, is the lawful, direct expression of the people's will.\n"
     "• If state bodies are formed without fair elections, citizens do not obey the law willingly and sharp conflicts cannot be avoided. "
     "Democratic elections rule out settling the question of power by force.\n"
     "• \"The people are the sole source of state power\".\n"
     "Task: write down three elected and three appointed posts in your district or city.")),

  (L("Saylov va siyosiy partiyalar", "Выборы и политические партии", "Elections and political parties"),
   L("Ma'ruza:\n"
     "• Saylovlar jamiyatning siyosiy tizimini aks ettiradi va unga ta'sir qiladi; saylovni tashkil etish va natijalarni aniqlash siyosiy "
     "partiyalar bilan yaqin bog'liq.\n"
     "• Prezident: \"Aynan saylov paytida partiyalar o'zining asosiy va ustuvor fikr-qarashlarini, hayotni qanday yaxshilash, islohotlarni "
     "qanday amalga oshirish... borasidagi g'oyalarini ilgari suradi\".\n"
     "• Saylov fuqaroga hokimiyat uchun kurashayotgan partiyalar dasturlarining haqiqiy mazmunini anglash imkonini beradi. Faqat saylov "
     "orqali xalq ko'pchiligining irodasi aniqlanadi.\n"
     "• Demokratiyada davlat ijtimoiy ziddiyatlarni zo'rlik bilan emas, ijtimoiy kelishuv - \"murosai madora\" bilan bartaraf etadi.\n"
     "• Ilk bor ikki palatali parlamentga o'tgan saylovlar \"O'zbekistonning yangi tarixida alohida, g'oyat muhim o'rin egalladi\".\n"
     "• Deputat o'zi uchun ovoz bergan odamlar haqida o'ylashi ham demokratiya belgisi.\n"
     "Topshiriq: bugun O'zbekistonda qaysi siyosiy partiyalar bor? Ularning dasturidan bittadan g'oyani yozing.",
     "Лекция:\n"
     "• Выборы отражают политическую систему общества и влияют на неё; организация выборов и подведение итогов тесно связаны с "
     "политическими партиями.\n"
     "• Президент: «Именно во время выборов партии выдвигают свои главные и приоритетные взгляды, идеи о том, как улучшить жизнь, как "
     "проводить реформы...».\n"
     "• Выборы дают гражданину понять настоящее содержание программ партий, борющихся за власть. Лишь выборы выявляют волю большинства.\n"
     "• При демократии государство устраняет социальные противоречия не насилием, а общественным согласием — «муроса и мадора».\n"
     "• Первые выборы в двухпалатный парламент «заняли особое, исключительно важное место в новой истории Узбекистана».\n"
     "• Признак демократии и то, что депутат думает о тех, кто за него голосовал.\n"
     "Задание: какие политические партии есть сегодня в Узбекистане? Запишите по одной идее из их программ.",
     "The lecture:\n"
     "• Elections mirror a society's political system and shape it; organising elections and counting the results are closely bound up "
     "with political parties.\n"
     "• The President: \"It is during elections that parties put forward their main and priority views, their ideas on how to improve "
     "life, how to carry out reforms...\".\n"
     "• Elections let a citizen see the real content of the programmes of the parties competing for power. Only elections show the will "
     "of the majority.\n"
     "• In a democracy the state settles social conflicts not by force but by agreement, \"murosai madora\" (give and take).\n"
     "• The first elections to a two-chamber parliament \"took a special and very important place in Uzbekistan's new history\".\n"
     "• A sign of democracy is also that a deputy thinks of the people who voted for them.\n"
     "Task: which political parties exist in Uzbekistan today? Write one idea from each programme.")),

  (L("Xalqaro saylov standartlari", "Международные избирательные стандарты", "International election standards"),
   L("Ma'ruza: O'zbekiston saylov qonunchiligi xalqaro huquqning umume'tirof etilgan prinsip va normalariga mos keladi; Konstitutsiya "
     "Muqaddimasi \"xalqaro huquqning umume'tirof etilgan qoidalari ustunligi\"ni tan oladi. XX asrning ikkinchi yarmidan saylov huquqlari "
     "nufuzli xalqaro tashkilotlar shug'ullanadigan masalaga aylandi; bugun bu sohada 20 dan ortiq xalqaro hujjat bor. 145 davlat "
     "parlamentini birlashtirgan Parlamentlararo ittifoqqa O'zbekiston ham a'zo. (O'qituvchi: 145 - ma'ruzadagi raqam; bugun a'zolar ko'proq.)",
     "Лекция: избирательное законодательство Узбекистана соответствует общепризнанным принципам и нормам международного права; "
     "Преамбула Конституции признаёт «приоритет общепризнанных норм международного права». Со второй половины XX века избирательные права "
     "стали делом авторитетных международных организаций; сегодня в этой сфере более 20 международных документов. Узбекистан — член "
     "Межпарламентского союза, объединяющего парламенты 145 государств. (Учителю: 145 — цифра лекции; сейчас членов больше.)",
     "The lecture: Uzbekistan's election law follows the generally recognised principles and norms of international law; the "
     "Constitution's preamble recognises \"the priority of the generally recognised norms of international law\". From the second half of "
     "the 20th century voting rights became the business of leading international organisations; today there are more than 20 "
     "international documents on them. Uzbekistan is a member of the Inter-Parliamentary Union, which unites 145 parliaments. (For the "
     "teacher: 145 is the lecture's figure; the Union has more members today.)"),
   IMG("y5_hujjat", L("Ma'ruzada tilga olingan hujjatlar", "Документы, названные в лекции", "The documents named in the lecture"),
       per_lang=True)),

  (L("Deklaratsiya va Pakt", "Декларация и Пакт", "The Declaration and the Covenant"),
   L("Ma'ruza:\n"
     "• Inson huquqlari umumjahon deklaratsiyasi (1948), 21-modda: \"Har bir inson o'zi yashayotgan davlatning boshqaruvida bevosita yoki "
     "erkin saylangan vakillar orqali qatnashish huquqiga ega. Xalq irodasi hokimiyatning asosi bo'lmog'i lozim; bu iroda davriy va "
     "soxtalashtirilmagan, umumiy va teng saylov huquqi asosida yashirin ovoz berish... vositasida o'tkaziladigan saylovlarda o'z aksini "
     "topishi lozim\".\n"
     "• Fuqarolik va siyosiy huquqlar to'g'risidagi xalqaro pakt (1966), 25-modda: har bir fuqaro kamsitishsiz va asossiz cheklovsiz:\n"
     "• - davlat ishlarini bevosita va erkin saylangan vakillar orqali boshqarishda qatnashish;\n"
     "• - umumiy va teng saylov huquqi asosida, yashirin ovoz berish bilan o'tadigan chinakam davriy saylovlarda ovoz berish va saylanish;\n"
     "• - o'z mamlakatida umumiy shartlarda davlat xizmatiga kirishda teng huquqqa ega.\n"
     "Savol: 21-moddadagi \"davriy\", \"umumiy\", \"teng\", \"yashirin\" so'zlari nimani anglatadi? Har biriga misol keltiring.",
     "Лекция:\n"
     "• Всеобщая декларация прав человека (1948), статья 21: «Каждый человек имеет право принимать участие в управлении своей страной "
     "непосредственно или через посредство свободно избранных представителей. Воля народа должна быть основой власти правительства; эта "
     "воля должна находить себе выражение в периодических и нефальсифицированных выборах, которые должны проводиться при всеобщем и "
     "равном избирательном праве, путём тайного голосования...».\n"
     "• Международный пакт о гражданских и политических правах (1966), статья 25: каждый гражданин без дискриминации и необоснованных "
     "ограничений имеет право:\n"
     "• - участвовать в ведении государственных дел непосредственно и через свободно избранных представителей;\n"
     "• - голосовать и быть избранным на подлинных периодических выборах при всеобщем и равном праве и тайном голосовании;\n"
     "• - на равных общих условиях допускаться в своей стране к государственной службе.\n"
     "Вопрос: что значат слова «периодические», «всеобщие», «равные», «тайные» в статье 21? Приведите пример к каждому.",
     "The lecture:\n"
     "• The Universal Declaration of Human Rights (1948), Article 21: \"Everyone has the right to take part in the government of his "
     "country, directly or through freely chosen representatives... The will of the people shall be the basis of the authority of "
     "government; this will shall be expressed in periodic and genuine elections which shall be by universal and equal suffrage and "
     "shall be held by secret vote...\".\n"
     "• The International Covenant on Civil and Political Rights (1966), Article 25: every citizen, without discrimination or unreasonable "
     "restrictions, has the right:\n"
     "• - to take part in public affairs, directly or through freely chosen representatives;\n"
     "• - to vote and to be elected at genuine periodic elections by universal and equal suffrage and secret ballot;\n"
     "• - to have access, on general terms of equality, to public service in their country.\n"
     "Question: what do \"periodic\", \"universal\", \"equal\" and \"secret\" in Article 21 mean? Give an example of each.")),

  (L("Ayollarning saylov huquqi", "Избирательные права женщин", "Women's voting rights"),
   L("Ma'ruza:\n"
     "• BMT ning irqiy kamsitishga va ayollarga nisbatan kamsitishga barham berish konvensiyalari: ayollar erkaklar bilan teng saylov "
     "huquqiga ega; irqi, millati, teri rangi yoki etnik kelib chiqishi bo'yicha saylov huquqini cheklash taqiqlanadi.\n"
     "• \"Xotin-qizlarning siyosiy huquqlari to'g'risida\"gi Konvensiya (BMT, 1952 yil 20 dekabr; O'zbekiston 1997 yil 30 avgustda "
     "qo'shilgan): 1-modda - barcha saylovlarda teng ovoz berish; 2-modda - saylanadigan muassasalarga teng saylanish.\n"
     "• \"Xotin-qizlar huquqlari kamsitilishining barcha shakllariga barham berish to'g'risida\"gi Konvensiya (1979 yil 18 dekabr; "
     "O'zbekiston 1995 yil 6 mayda qo'shilgan), 7-modda: a) barcha saylov va referendumlarda ovoz berish va saylanish; b) davlat "
     "siyosatini shakllantirishda qatnashish va davlat lavozimlarini egallash.\n"
     "• Ma'ruza: 2004 yil saylovlariga qadar partiyalar nomzod ko'rsatganda xotin-qizlar uchun kvota belgilandi.\n"
     "Savol: nega xalqaro hujjatlar ayollar huquqini alohida ta'kidlaydi? Tarixdan misol keltiring.",
     "Лекция:\n"
     "• Конвенции ООН о ликвидации расовой дискриминации и дискриминации в отношении женщин: женщины имеют равное с мужчинами "
     "избирательное право; ограничивать его по расе, нации, цвету кожи или этническому происхождению запрещено.\n"
     "• Конвенция о политических правах женщин (ООН, 20 декабря 1952 года; Узбекистан присоединился 30 августа 1997 года): статья 1 — "
     "равное право голосовать на всех выборах; статья 2 — равное право быть избранной.\n"
     "• Конвенция о ликвидации всех форм дискриминации в отношении женщин (18 декабря 1979 года; Узбекистан присоединился 6 мая 1995 "
     "года), статья 7: а) голосовать и быть избранной на всех выборах и референдумах; б) участвовать в формировании политики и занимать "
     "государственные должности.\n"
     "• Лекция: к выборам 2004 года при выдвижении кандидатов партиями введена квота для женщин.\n"
     "Вопрос: почему международные документы отдельно подчёркивают права женщин? Приведите пример из истории.",
     "The lecture:\n"
     "• The UN conventions on ending racial discrimination and discrimination against women: women have the same voting rights as men; "
     "limiting the right to vote by race, nation, skin colour or ethnic origin is forbidden.\n"
     "• The Convention on the Political Rights of Women (UN, 20 December 1952; Uzbekistan joined on 30 August 1997): Article 1, the equal "
     "right to vote in all elections; Article 2, the equal right to be elected.\n"
     "• The Convention on the Elimination of All Forms of Discrimination against Women (18 December 1979; Uzbekistan joined on 6 May "
     "1995), Article 7: a) to vote and stand in all elections and referendums; b) to take part in making policy and to hold public "
     "office.\n"
     "• The lecture: before the 2004 elections a quota for women was set for party candidates.\n"
     "Question: why do international documents stress women's rights separately? Give an example from history.")),

  (L("Yevropa va MDH hujjatlari", "Документы Европы и СНГ", "European and CIS documents"),
   L("Ma'ruza:\n"
     "• Parlamentlararo ittifoq Kengashi 1994 yilda \"Erkin va adolatli saylovlar mezonlari to'g'risida\"gi Deklaratsiyani qabul qildi; 1-modda: "
     "hokimiyat xalqning umumiy, teng va yashirin ovoz berish asosida muntazam o'tkaziladigan erkin va adolatli saylovlardagi irodasidan "
     "kelib chiqadi.\n"
     "• Mintaqaviy hujjatlar: Inson huquqlarini himoya qilish to'g'risidagi Yevropa konvensiyasi (1950), Amerika konvensiyasi (1969), Inson "
     "va xalqlar huquqlarining Afrika xartiyasi (ma'ruzada 1986; o'qituvchi: 1981 yilda qabul qilingan, 1986 yilda kuchga kirgan).\n"
     "• YXHT Kopengagen hujjati (1990): yetti so'z - universallik, tenglik, erkinlik, adolatlilik, yashirinlik, ochiqlik va hisobdorlik.\n"
     "• \"Yangi Yevropa uchun Parij xartiyasi\" (YXHT, 1990 yil 19-21 noyabr): demokratik boshqaruv muntazam erkin va adolatli saylovlarda "
     "ifodalangan xalq irodasiga asoslanadi.\n"
     "• MDH Kishinyov konvensiyasi (2002 yil 7 oktyabr): demokratik saylovlar - xalq hokimiyatining oliy ifodasi; xalqaro kuzatuv va "
     "saylov huquqlari kafolatlari - demokratik saylov standarti.\n"
     "Topshiriq: Kopengagen hujjatining yetti tamoyilini yodlang va har biriga bir jumladan ta'rif yozing.",
     "Лекция:\n"
     "• Совет Межпарламентского союза в 1994 году принял Декларацию о критериях свободных и справедливых выборов; статья 1: власть "
     "исходит из воли народа на подлинных, свободных и справедливых выборах, регулярно проводимых при всеобщем, равном и тайном "
     "голосовании.\n"
     "• Региональные документы: Европейская конвенция о защите прав человека (1950), Американская конвенция (1969), Африканская хартия прав "
     "человека и народов (в лекции 1986; учителю: принята в 1981 году, вступила в силу в 1986).\n"
     "• Копенгагенский документ ОБСЕ (1990): семь слов — всеобщность, равенство, свобода, справедливость, тайна, открытость и "
     "подотчётность.\n"
     "• «Парижская хартия для новой Европы» (ОБСЕ, 19-21 ноября 1990 года): демократическое правление основано на воле народа, "
     "выраженной на регулярных свободных и справедливых выборах.\n"
     "• Кишинёвская конвенция СНГ (7 октября 2002 года): демократические выборы — высшее выражение народовластия; международное "
     "наблюдение и гарантии избирательных прав — стандарт демократических выборов.\n"
     "Задание: выучите семь принципов Копенгагенского документа и запишите определение каждого одним предложением.",
     "The lecture:\n"
     "• In 1994 the Council of the Inter-Parliamentary Union adopted the Declaration on Criteria for Free and Fair Elections; Article 1: "
     "authority comes from the people's will in genuine, free and fair elections held at regular intervals by universal, equal and secret "
     "ballot.\n"
     "• Regional documents: the European Convention on Human Rights (1950), the American Convention (1969), the African Charter on Human "
     "and Peoples' Rights (1986 in the lecture; for the teacher: adopted in 1981, in force from 1986).\n"
     "• The OSCE Copenhagen Document (1990): seven words, universal, equal, free, fair, secret, transparent and accountable.\n"
     "• The \"Charter of Paris for a New Europe\" (OSCE, 19-21 November 1990): democratic government rests on the people's will expressed "
     "in regular free and fair elections.\n"
     "• The CIS Chisinau Convention (7 October 2002): democratic elections are the highest expression of the people's power; "
     "international observation and guarantees of voting rights are standards of democratic elections.\n"
     "Task: learn the seven principles of the Copenhagen Document and write a one-sentence definition of each.")),

  (L("Qonundagi oltita tamoyil", "Шесть принципов в законе", "Six principles in the law"),
   L("Ma'ruza: \"Oliy Majlisga saylov to'g'risida\"gi qonunda:\n"
     "• Umumiy (2-modda): belgilangan yoshga to'lgan har bir fuqaro ijtimoiy kelib chiqishi, mulki, irqi, millati, jinsi, ma'lumoti, tili, "
     "dini va mashg'ulotidan qat'i nazar saylaydi va saylanadi. Sud muomalaga layoqatsiz deb topganlar va sud hukmi bilan ozodlikdan mahrum "
     "etilganlar qatnashmaydi.\n"
     "• Teng (3-modda): har bir saylovchi bir ovozga ega; 7-modda: Qonunchilik palatasi uchun 120 hududiy okrug, har biridan bitta deputat; "
     "okruglar saylovchilar soni teng qilib tuziladi.\n"
     "• To'g'ridan-to'g'ri (4-modda): deputatlar fuqarolar tomonidan bevosita saylanadi.\n"
     "• Erkin va yashirin (5-modda): hech kim ovoz berishga yoki bermaslikka majburlanmaydi; ovoz berish xonasida saylovchidan boshqa "
     "kishi bo'lishi taqiqlanadi.\n"
     "• Ochiq va oshkora (6-modda): saylov komissiyalari ochiq ishlaydi, qarorlar rasman e'lon qilinadi - bu milliy va xalqaro kuzatuvga "
     "imkon beradi.\n"
     "(O'qituvchi: modda raqamlari ma'ruzadagi 2003 yil qonuniga oid; 2019 yildan saylovlar Saylov kodeksi bilan tartibga solinadi.)",
     "Лекция: в законе «О выборах в Олий Мажлис»:\n"
     "• Всеобщие (статья 2): каждый гражданин, достигший установленного возраста, избирает и может быть избран независимо от "
     "происхождения, имущества, расы, нации, пола, образования, языка, веры и занятий. Признанные судом недееспособными и лишённые свободы "
     "по приговору суда не участвуют.\n"
     "• Равные (статья 3): у каждого избирателя один голос; статья 7: для Законодательной палаты 120 территориальных округов, от каждого "
     "один депутат; округа образуются с равным числом избирателей.\n"
     "• Прямые (статья 4): депутатов граждане избирают непосредственно.\n"
     "• Свободные и тайные (статья 5): никого нельзя принуждать голосовать или не голосовать; в кабине для голосования запрещено "
     "присутствие кого-либо, кроме избирателя.\n"
     "• Открытые и гласные (статья 6): избиркомы работают открыто, решения публикуются — это даёт возможность национального и "
     "международного наблюдения.\n"
     "(Учителю: номера статей — по закону 2003 года из лекции; с 2019 года выборы регулирует Избирательный кодекс.)",
     "The lecture: in the Law \"On Elections to the Oliy Majlis\":\n"
     "• Universal (Article 2): every citizen of the set age votes and can be elected, whatever their origin, property, race, nation, sex, "
     "education, language, faith or work. People declared legally incapable by a court and those imprisoned by a court sentence do not "
     "take part.\n"
     "• Equal (Article 3): each voter has one vote; Article 7: 120 territorial districts for the Legislative Chamber, one deputy each, "
     "drawn with equal numbers of voters.\n"
     "• Direct (Article 4): citizens elect deputies directly.\n"
     "• Free and secret (Article 5): nobody may be forced to vote or not to vote; no one but the voter may be in the booth.\n"
     "• Open and public (Article 6): election commissions work openly and their decisions are published, which makes national and "
     "international observation possible.\n"
     "(For the teacher: the article numbers are those of the 2003 law in the lecture; since 2019 elections are governed by the Electoral "
     "Code.)")),

  (L("Konstitutsiya va saylov", "Конституция и выборы", "The Constitution and elections"),
   L("Ma'ruza: 1992 yil 8 dekabrda qabul qilingan Konstitutsiya milliy saylov tizimiga asos soldi:\n"
     "• 7-modda: \"Xalq davlat hokimiyatining birdan-bir manbaidir\"; hokimiyatni faqat Konstitutsiya va qonunlar vakolat bergan idoralar "
     "amalga oshiradi.\n"
     "• 32-modda: fuqarolar jamiyat va davlat ishlarini boshqarishda bevosita va o'z vakillari orqali qatnashadi - o'zini o'zi boshqarish, "
     "referendum va davlat organlarini demokratik tashkil etish yo'li bilan.\n"
     "• 60-modda: siyosiy partiyalar turli tabaqa va guruhlarning siyosiy irodasini ifodalaydi va saylangan vakillari orqali hokimiyatni "
     "tuzishda qatnashadi.\n"
     "• 77-modda: saylovlar ko'ppartiyaviylik asosida o'tadi.\n"
     "• XXIII bob - saylov tizimi.\n"
     "(O'qituvchi: bu modda raqamlari 1992 yilgi tahrirga oid; 2023 yil 30 apreldagi referendumda qabul qilingan yangi tahrirda raqamlar "
     "o'zgargan.)\n"
     "Topshiriq: amaldagi Konstitutsiyadan xalq hokimiyat manbai ekani va saylov huquqi haqidagi moddalarni toping.",
     "Лекция: Конституция, принятая 8 декабря 1992 года, заложила основу национальной избирательной системы:\n"
     "• Статья 7: «Народ является единственным источником государственной власти»; власть осуществляют только органы, уполномоченные "
     "Конституцией и законами.\n"
     "• Статья 32: граждане участвуют в управлении делами общества и государства непосредственно и через представителей — путём "
     "самоуправления, референдумов и демократического формирования органов власти.\n"
     "• Статья 60: политические партии выражают политическую волю разных слоёв и групп и через избранных представителей участвуют в "
     "формировании власти.\n"
     "• Статья 77: выборы проходят на многопартийной основе.\n"
     "• Глава XXIII — избирательная система.\n"
     "(Учителю: номера статей — по редакции 1992 года; в новой редакции, принятой на референдуме 30 апреля 2023 года, номера изменились.)\n"
     "Задание: найдите в действующей Конституции статьи о народе как источнике власти и об избирательном праве.",
     "The lecture: the Constitution adopted on 8 December 1992 laid the base of the national election system:\n"
     "• Article 7: \"The people are the sole source of state power\"; power is exercised only by bodies the Constitution and the laws "
     "authorise.\n"
     "• Article 32: citizens take part in running society and the state directly and through representatives, by self-government, "
     "referendums and the democratic forming of state bodies.\n"
     "• Article 60: political parties express the political will of different groups and take part in forming power through their "
     "elected representatives.\n"
     "• Article 77: elections are held on a multi-party basis.\n"
     "• Chapter XXIII: the election system.\n"
     "(For the teacher: these article numbers are from the 1992 text; in the new text adopted at the referendum of 30 April 2023 the "
     "numbers changed.)\n"
     "Task: find the articles of the current Constitution on the people as the source of power and on the right to vote.")),

  (L("1-bosqich: 1991-1995", "Этап 1: 1991-1995", "Stage 1: 1991-1995"),
   L("Ma'ruza: mustaqillik bilan saylov huquqining yangi davri boshlandi. Birinchi bosqich (1991-1995) - Konstitutsiya qabul qilinishi, "
     "Prezident saylovi va bir palatali Oliy Majlisni ko'ppartiyaviylik asosida shakllantirish davri. Shu yillardagi qonunlar ko'ppartiyali, "
     "muqobil saylovlarning huquqiy asosini yaratdi; 1994 yil 5 maydagi \"Fuqarolar saylov huquqlarining kafolatlari to'g'risida\"gi qonun "
     "fuqaro o'z xohishini erkin ifodalash mexanizmini mustahkamladi.",
     "Лекция: с независимостью начался новый период избирательного права. Первый этап (1991-1995) — принятие Конституции, выборы "
     "Президента и формирование однопалатного Олий Мажлиса на многопартийной основе. Законы тех лет создали правовую основу "
     "многопартийных альтернативных выборов; закон «О гарантиях избирательных прав граждан» от 5 мая 1994 года закрепил механизм "
     "свободного волеизъявления.",
     "The lecture: independence began a new period of election law. Stage one (1991-1995) was the adoption of the Constitution, the "
     "presidential election and the forming of a single-chamber Oliy Majlis on a multi-party basis. The laws of those years built the "
     "legal base of multi-party, contested elections; the Law \"On Guarantees of Citizens' Voting Rights\" of 5 May 1994 secured the "
     "mechanism of free choice."),
   IMG("y5_qonuna", L("Saylov qonunlari, 1991-1998", "Законы о выборах, 1991-1998", "Election laws, 1991-1998"), per_lang=True)),

  (L("1999 va 2000-2009 yillar", "1999 и 2000-2009 годы", "1999 and 2000-2009"),
   L("Ma'ruza: 1999 yilgi parlament saylovlarida fuqarolar ikkinchi marta bir necha nomzod orasidan tanladi; raqobat kuchliroq, talablar "
     "yuqoriroq bo'ldi. 2000-2009 yillar - faol demokratik yangilanish va modernizatsiya bosqichi: ikki palatali Oliy Majlisga o'tildi, "
     "Prezident vakolat muddati o'zgartirildi, ayrim vakolatlar Senat va Bosh vazirga o'tdi. Shu sabab 2003 yil 29 avgustda saylov qonunlari "
     "yangi tahrirda qabul qilindi; mahalliy Kengashlarning nomzod ko'rsatish huquqi bekor qilindi, xotin-qizlar uchun kvota belgilandi. "
     "(O'qituvchi: ma'ruzada bosqichlar \"birinchi\", \"uchinchi\", \"uchinchi\" deb raqamlangan; tartib bo'yicha bu ikkinchi va uchinchi "
     "bosqichlar.)",
     "Лекция: на парламентских выборах 1999 года граждане во второй раз выбирали из нескольких кандидатов; конкуренция была сильнее, "
     "требования выше. 2000-2009 годы — этап активного демократического обновления и модернизации: переход к двухпалатному Олий Мажлису, "
     "изменён срок полномочий Президента, часть полномочий передана Сенату и Премьер-министру. Поэтому 29 августа 2003 года законы о "
     "выборах приняты в новой редакции; отменено право местных Кенгашей выдвигать кандидатов, введена квота для женщин. (Учителю: в "
     "лекции этапы пронумерованы «первый», «третий», «третий»; по порядку это второй и третий этапы.)",
     "The lecture: in the 1999 parliamentary elections citizens for the second time chose among several candidates; competition was "
     "keener and demands higher. 2000-2009 was a stage of active democratic renewal and modernisation: the move to a two-chamber Oliy "
     "Majlis, a change in the President's term, and some powers passed to the Senate and the Prime Minister. So on 29 August 2003 the "
     "election laws were adopted in a new text; local councils lost the right to nominate candidates and a quota for women was set. (For "
     "the teacher: the lecture numbers the stages \"first\", \"third\", \"third\"; in order they are the second and third.)"),
   IMG("y5_qonunb", L("Saylov qonunlari, 2003-2012", "Законы о выборах, 2003-2012", "Election laws, 2003-2012"), per_lang=True)),

  (L("2008 yil qonuni: 150 o'rin", "Закон 2008 года: 150 мест", "The 2008 law: 150 seats"),
   L("Ma'ruza: 2008 yil 19 noyabrda Qonunchilik palatasi qabul qilgan qonun bilan deputatlik o'rinlari 120 tadan 150 taga oshirildi: 135 "
     "o'rin - siyosiy partiyalardan bir mandatli okruglarda saylanadigan deputatlar, 15 o'rin - O'zbekiston ekologik harakatidan, harakat "
     "Konferensiyasida saylanadi. Saylovchilarning tashabbuskor guruhlaridan nomzod ko'rsatish bekor qilindi; nomzodlarning ishonchli vakillari "
     "5 tadan 10 taga oshirildi. 2004 yil 30 apreldagi \"Siyosiy partiyalarni moliyalashtirish to'g'risida\"gi qonun partiyalarga "
     "saylovoldi kurashini faol olib borishga imkon berdi.",
     "Лекция: законом, принятым Законодательной палатой 19 ноября 2008 года, число мест увеличено со 120 до 150: 135 мест — депутаты от "
     "политических партий по одномандатным округам, 15 мест — от Экологического движения Узбекистана, избираемые на его Конференции. "
     "Выдвижение кандидатов от инициативных групп избирателей отменено; доверенных лиц кандидата стало 10 вместо 5. Закон «О "
     "финансировании политических партий» от 30 апреля 2004 года позволил партиям активно вести предвыборную борьбу.",
     "The lecture: the law passed by the Legislative Chamber on 19 November 2008 raised the number of seats from 120 to 150: 135 for "
     "deputies of political parties elected in single-member districts and 15 for the Ecological Movement of Uzbekistan, elected at its "
     "Conference. Nomination by voters' initiative groups was ended; a candidate's agents rose from 5 to 10. The Law \"On Financing "
     "Political Parties\" of 30 April 2004 let parties campaign actively."),
   IMG("y5_palata", L("Qonunchilik palatasi o'rinlari", "Места в Законодательной палате", "Seats in the Legislative Chamber"),
       per_lang=True)),

  (L("2010 yildan: islohotlarni chuqurlashtirish", "С 2010 года: углубление реформ", "From 2010: deeper reforms"),
   L("Ma'ruza:\n"
     "• Navbatdagi bosqich (2010 yildan) birinchi Prezidentning 2010 yil 12 noyabrdagi \"Mamlakatimizda demokratik islohotlarni yanada "
     "chuqurlashtirish va fuqarolik jamiyatini rivojlantirish konsepsiyasi\" bilan boshlandi.\n"
     "• Konsepsiya asosida saylov erkinligini kuchaytiruvchi o'zgartishlar: Qonunchilik palatasi 2012 yil 1 noyabrda qabul qildi, Senat 5 "
     "dekabrda ma'qulladi, Prezident 19 dekabrda imzoladi, 20 dekabrda matbuotda e'lon qilindi.\n"
     "• Ma'ruza: qonunning eng asosiy jihati - uni amalga tatbiq etish mexanizmi; milliy tajriba, xatolarni takrorlamaslik va ilg'or jahon "
     "tajribasiga tayanish zarur.\n"
     "• Ma'ruzadan tashqari (o'qituvchi tekshirsin): 2019 yil 25 iyunda barcha saylov qonunlarini birlashtirgan O'zbekiston Respublikasining "
     "Saylov kodeksi imzolandi; u avvalgi beshta saylov qonunining o'rnini oldi.\n"
     "Topshiriq: oxirgi Prezident yoki parlament saylovi qachon bo'lgan? Uning natijalarini Markaziy saylov komissiyasi saytidan toping.",
     "Лекция:\n"
     "• Следующий этап (с 2010 года) начался с «Концепции дальнейшего углубления демократических реформ и формирования гражданского "
     "общества в стране» первого Президента от 12 ноября 2010 года.\n"
     "• На основе Концепции — поправки, расширяющие свободу выборов: Законодательная палата приняла их 1 ноября 2012 года, Сенат одобрил "
     "5 декабря, Президент подписал 19 декабря, опубликованы 20 декабря.\n"
     "• Лекция: главное в законе — механизм его применения; нужно опираться на национальный опыт, не повторять ошибок и брать передовой "
     "мировой опыт.\n"
     "• Вне лекции (учителю проверить): 25 июня 2019 года подписан Избирательный кодекс Республики Узбекистан, объединивший законы о "
     "выборах; он заменил пять прежних законов.\n"
     "Задание: когда прошли последние выборы Президента или парламента? Найдите их итоги на сайте Центризбиркома.",
     "The lecture:\n"
     "• The next stage (from 2010) began with the first President's \"Concept of Further Deepening Democratic Reforms and Forming Civil "
     "Society in the Country\" of 12 November 2010.\n"
     "• On the basis of the Concept, amendments widening free elections: the Legislative Chamber passed them on 1 November 2012, the "
     "Senate approved them on 5 December, the President signed them on 19 December and they were published on 20 December.\n"
     "• The lecture: what matters most in a law is how it is put into practice; national experience, not repeating mistakes and the "
     "best world practice must all be used.\n"
     "• Beyond the lecture (for the teacher to check): on 25 June 2019 the Electoral Code of the Republic of Uzbekistan was signed, "
     "bringing the election laws together; it replaced the five earlier laws.\n"
     "Task: when was the latest presidential or parliamentary election? Find its results on the Central Election Commission's site.")),

  (L("Mustahkamlash uchun savol va topshiriqlar", "Вопросы и задания для закрепления", "Review questions and tasks"),
   L("• \"Saylov - demokratiya degani\" degan fikrni qanday tushunasiz?\n"
     "• Vakillik demokratiyasi nima? Davlat organlari qaysi ikki yo'l bilan tuziladi?\n"
     "• Saylovlarda siyosiy partiyalarning o'rni qanday?\n"
     "• Inson huquqlari umumjahon deklaratsiyasining 21-moddasi nimani talab qiladi?\n"
     "• Ayollarning saylov huquqini qaysi hujjatlar kafolatlaydi? O'zbekiston ularga qachon qo'shilgan?\n"
     "• Kopengagen hujjatining yetti tamoyilini ayting.\n"
     "• Saylov qonunidagi oltita tamoyilni moddasi bilan sanang.\n"
     "• Saylov qonunchiligi rivojining bosqichlarini va har biridagi asosiy qonunlarni ayting.\n"
     "• 2008 yil qonuni Qonunchilik palatasida nimani o'zgartirdi?",
     "• Как вы понимаете слова «выборы — это демократия»?\n"
     "• Что такое представительная демократия? Какими двумя путями формируются органы власти?\n"
     "• Какова роль политических партий на выборах?\n"
     "• Чего требует статья 21 Всеобщей декларации прав человека?\n"
     "• Какие документы гарантируют избирательные права женщин? Когда к ним присоединился Узбекистан?\n"
     "• Назовите семь принципов Копенгагенского документа.\n"
     "• Перечислите шесть принципов закона о выборах со статьями.\n"
     "• Назовите этапы развития избирательного законодательства и главные законы каждого.\n"
     "• Что изменил закон 2008 года в Законодательной палате?",
     "• How do you understand the words \"an election means democracy\"?\n"
     "• What is representative democracy? Which two ways are state bodies formed?\n"
     "• What part do political parties play in elections?\n"
     "• What does Article 21 of the Universal Declaration of Human Rights require?\n"
     "• Which documents guarantee women's voting rights? When did Uzbekistan join them?\n"
     "• Name the seven principles of the Copenhagen Document.\n"
     "• List the six principles of the election law with their articles.\n"
     "• Name the stages of the election law's development and the main laws of each.\n"
     "• What did the 2008 law change in the Legislative Chamber?")),
]
