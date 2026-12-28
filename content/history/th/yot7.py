# Yangi O'zbekiston tarixi, 7-mavzu: lecture "7-mavzu: Mustaqillik yillarida O'zbekistonda ma'naviy va madaniy taraqqiyot". The
# anniversaries timeline, the heritage chart and the Busan medals chart are drawn by tools/history/charts.py (y7_yubiley_a/b, y7_meros,
# y7_sport).
from content.history.base import L, IMG

TH = [
  (L("Dars rejasi (80 daqiqa)", "План занятия (80 минут)", "Class plan (80 minutes)"),
   L("Mavzu: Mustaqillik yillarida O'zbekistonda ma'naviy va madaniy taraqqiyot.\n"
     "• 1-savol (25 daqiqa): ma'naviy merosga e'tibor: allomalar, tarix, yubileylar, din.\n"
     "• 2-savol (20 daqiqa): madaniyat: adabiyot, kino, teatr.\n"
     "• 3-savol (20 daqiqa): muzeylar va sport.\n"
     "• Animatsiya va test (15 daqiqa).",
     "Тема: духовное и культурное развитие Узбекистана в годы независимости.\n"
     "• Вопрос 1 (25 минут): внимание к духовному наследию: учёные, история, юбилеи, религия.\n"
     "• Вопрос 2 (20 минут): культура: литература, кино, театр.\n"
     "• Вопрос 3 (20 минут): музеи и спорт.\n"
     "• Анимация и тест (15 минут).",
     "Topic: spiritual and cultural development in Uzbekistan in the years of independence.\n"
     "• Question 1 (25 minutes): care for the spiritual heritage: scholars, history, anniversaries, religion.\n"
     "• Question 2 (20 minutes): culture: literature, cinema, theatre.\n"
     "• Question 3 (20 minutes): museums and sport.\n"
     "• Animation and test (15 minutes).")),

  (L("Ma'naviyat - taraqqiyot sharti", "Духовность — условие развития", "Spirit as a condition of progress"),
   L("Ma'ruza:\n"
     "• Ma'naviyat - mamlakat va davlat barqarorligi va taraqqiyotining muhim sharti. Hech bir davlat o'z ma'naviy tarixini, axloqiy "
     "qadriyatlarini shakllantirmay, xalqning milliy ruhini uyg'otmay yuqori taraqqiyotga erisha olmaydi. Shuning uchun jamiyat "
     "ma'naviyatini yuksaltirish ustuvor yo'nalish deb belgilandi.\n"
     "• Mamlakat bir necha bor bosqinchilar hujumiga uchragan. Ayniqsa Rossiya imperiyasi mustamlakachiligi va sovet tuzumi davrida milliy "
     "qadriyatlar oyoq osti qilindi: ona tili qadrsizlantirildi, ko'plab masjid, madrasa, milliy maktab va tarixiy yodgorliklar buzildi.\n"
     "• Mustaqillikning birinchi kunidan ma'naviy merosni tiklash davlat siyosati darajasiga ko'tarildi.\n"
     "• Birinchi Prezident: iqtisodiy islohotlarni hal qilish mumkin, \"ammo ma'naviy islohotlar - qullik va mutelik iskanjasidan ozod "
     "bo'lish, qaddni baland tutish, ota-bobolarimizning udumlarini tiklab, ularga munosib voris bo'lish - bundan og'irroq va bundan "
     "sharafliroq vazifa yo'q bu dunyoda\".\n"
     "Savol: nega Prezident ma'naviy islohotni iqtisodiydan og'irroq deydi?",
     "Лекция:\n"
     "• Духовность — важное условие стабильности и развития страны и государства. Ни одно государство не достигнет высокого развития, не "
     "сформировав свою духовную историю, нравственные ценности и не пробудив национальный дух народа. Поэтому подъём духовности "
     "общества объявлен приоритетом.\n"
     "• Страна не раз подвергалась нашествиям. Особенно при колониализме Российской империи и советском строе национальные ценности "
     "попирались: родной язык обесценивался, многие мечети, медресе, национальные школы и памятники были разрушены.\n"
     "• С первого дня независимости восстановление духовного наследия стало государственной политикой.\n"
     "• Первый Президент: экономические реформы можно решить, «но духовные реформы — освободиться из тисков рабства и покорности, "
     "держать голову высоко, возродить обычаи предков и стать их достойными наследниками — нет задачи тяжелее и почётнее на этом "
     "свете».\n"
     "Вопрос: почему Президент называет духовную реформу труднее экономической?",
     "The lecture:\n"
     "• Spiritual life is a key condition of a country's stability and progress. No state reaches a high level without shaping its "
     "spiritual history and moral values and waking its people's national spirit. So raising society's spiritual life was made a "
     "priority.\n"
     "• The land was invaded many times. Under the colonialism of the Russian Empire and the Soviet system above all, national values "
     "were trampled: the mother tongue was belittled, and many mosques, madrasas, national schools and monuments were destroyed.\n"
     "• From the first day of independence restoring the spiritual heritage became state policy.\n"
     "• The first President: economic reforms can be solved, \"but spiritual reform - to break free of the grip of slavery and "
     "submission, to hold one's head high, to revive the ancestors' customs and be their worthy heirs - there is no harder or more "
     "honourable task in this world\".\n"
     "Question: why does the President call spiritual reform harder than economic reform?")),

  (L("Allomalar merosi qaytdi", "Возвращение наследия учёных", "The scholars' heritage returns"),
   L("Ma'ruza: jahon sivilizatsiyasiga buyuk hissa qo'shgan ajdodlar - Imom al-Buxoriy, Imom at-Termiziy, Bahouddin Naqshband, Xoja Ahmad "
     "Yassaviy, al-Xorazmiy, al-Farg'oniy, Ibn Sino, Mirzo Ulug'bek, Alisher Navoiy, Zahiriddin Muhammad Bobur va boshqalarning merosi "
     "xalqqa qaytarildi: tavallud kunlari butun mamlakatda nishonlandi, asarlari nashr etildi.\n"
     "• Tarix bilan ishlash: birinchi Prezidentning 1998 yil iyunda tarixchilar bilan suhbati va Vazirlar Mahkamasining 1998 yil 27 iyuldagi "
     "\"Fanlar akademiyasi Tarix instituti faoliyatini takomillashtirish to'g'risida\"gi qarori. Tarix partiyaviy, sinfiy yondashuvdan "
     "xalos etildi; xolislik, tarixiylik, haqqoniylik asosida yangi darsliklar yozildi.\n"
     "• Vatan ozodligi uchun shahid ketgan Abdulla Qodiriy, Cho'lpon, Fitrat, Usmon Nosir va boshqalarning nomi tiklanib, asarlari chop "
     "etildi.\n"
     "Topshiriq: ro'yxatdagi bitta allomani tanlang: qayerda va qachon yashagan, qaysi asari bilan mashhur? Ikki daqiqalik so'zlab bering.",
     "Лекция: наследие предков, внёсших огромный вклад в мировую цивилизацию, — Имама аль-Бухари, Имама ат-Термизи, Бахауддина Накшбанда, "
     "Ходжи Ахмеда Ясави, аль-Хорезми, аль-Фергани, Ибн Сины, Мирзо Улугбека, Алишера Навои, Захириддина Мухаммада Бабура и других — "
     "возвращено народу: их дни рождения отмечались по всей стране, труды изданы.\n"
     "• Работа с историей: беседа первого Президента с историками в июне 1998 года и постановление Кабинета Министров от 27 июля 1998 года "
     "«О совершенствовании деятельности Института истории Академии наук». История освобождена от партийного, классового подхода; "
     "новые учебники написаны на принципах объективности, историзма и правдивости.\n"
     "• Восстановлены имена погибших за свободу Родины Абдуллы Кадыри, Чулпана, Фитрата, Усмана Насыра и других, изданы их произведения.\n"
     "Задание: выберите одного учёного из списка: где и когда жил, чем знаменит? Расскажите за две минуты.",
     "The lecture: the heritage of the ancestors who gave so much to world civilisation - Imam al-Bukhari, Imam at-Tirmidhi, Bahauddin "
     "Naqshband, Khoja Ahmad Yasawi, al-Khwarizmi, al-Farghani, Ibn Sina, Mirzo Ulugbek, Alisher Navoi, Zahiriddin Muhammad Babur and "
     "others - was given back to the people: their birthdays were marked across the country and their works published.\n"
     "• Work on history: the first President's talk with historians in June 1998 and the Cabinet of Ministers resolution of 27 July 1998 "
     "\"On improving the work of the Institute of History of the Academy of Sciences\". History was freed from the party and class "
     "approach; new textbooks were written on objectivity, historicism and truthfulness.\n"
     "• The names of Abdulla Qodiriy, Cho'lpon, Fitrat, Usmon Nosir and others who died for the homeland's freedom were restored and "
     "their works printed.\n"
     "Task: pick one scholar from the list: where and when did they live, and what are they known for? Speak for two minutes.")),

  (L("Yubileylar: shaxslar va shaharlar", "Юбилеи: личности и города", "Anniversaries: people and cities"),
   L("Ma'ruza: 1996 yil \"Amir Temur yili\" deb e'lon qilindi; 660 yilligi O'zbekistonda va 50 dan ortiq mamlakatda nishonlandi, UNESCO qarori "
     "bilan jahon miqyosida. Parijda madaniyat haftaligi va \"Temuriylar davrida fan, madaniyat va maorifning gullab-yashnashi\" konferensiyasi "
     "o'tdi; Toshkentda Amir Temur haykali qo'yildi, Temuriylar tarixi davlat muzeyi ochildi.",
     "Лекция: 1996 год объявлен «Годом Амира Темура»; его 660-летие отмечали в Узбекистане и более чем в 50 странах, по решению ЮНЕСКО — "
     "в мировом масштабе. В Париже прошли неделя культуры и конференция «Расцвет науки, культуры и просвещения в эпоху Тимуридов»; в "
     "Ташкенте поставлен памятник Амиру Темуру, открыт Государственный музей истории Тимуридов.",
     "The lecture: 1996 was declared the \"Year of Amir Temur\"; his 660th anniversary was marked in Uzbekistan and in more than 50 "
     "countries, and worldwide by a UNESCO decision. Paris held a culture week and the conference \"The flowering of science, culture and "
     "learning in the Timurid era\"; a statue of Amir Temur was raised in Tashkent and the State Museum of Timurid History opened."),
   IMG("y7_yubiley_a", L("Yubileylar, 1993-1999", "Юбилеи, 1993-1999", "Anniversaries, 1993-1999"), per_lang=True)),

  (L("Shaharlar yubileylari", "Юбилеи городов", "City anniversaries"),
   L("Ma'ruza: 1997 yilda Buxoro va Xivaning 2500 yilligi, 2002 yilda Termizning 2500 va Shahrisabzning 2700 yilligi, 2006 yilda Qarshi "
     "(Naxshab)ning 2700 yilligi, 2007 yilda Samarqandning 2750 va Marg'ilonning 2000 yilligi, 2009 yilda Toshkentning 2200 yilligi "
     "nishonlandi. Bu tadbirlar milliy ongni yuksaltirish, tarixiy xotirani tiklash va yoshlarni istiqlol g'oyalari ruhida tarbiyalashga "
     "xizmat qiladi.",
     "Лекция: отмечены 2500-летие Бухары и Хивы (1997), 2500-летие Термеза и 2700-летие Шахрисабза (2002), 2700-летие Карши (Нахшаба) "
     "(2006), 2750-летие Самарканда и 2000-летие Маргилана (2007), 2200-летие Ташкента (2009). Эти торжества поднимают национальное "
     "самосознание, восстанавливают историческую память и воспитывают молодёжь в духе идей независимости.",
     "The lecture: Bukhara's and Khiva's 2,500th anniversaries (1997), Termez's 2,500th and Shahrisabz's 2,700th (2002), Karshi's "
     "(Nakhshab) 2,700th (2006), Samarkand's 2,750th and Margilan's 2,000th (2007) and Tashkent's 2,200th (2009) were marked. Such "
     "celebrations raise national awareness, restore historical memory and bring up the young in the spirit of independence."),
   IMG("y7_yubiley_b", L("Yubileylar, 2000-2009", "Юбилеи, 2000-2009", "Anniversaries, 2000-2009"), per_lang=True)),

  (L("Xotira yodgorliklari", "Мемориалы памяти", "Memorials"),
   L("Ma'ruza:\n"
     "• 1999 yilda Jaloliddin Manguberdi tavalludining 800 yilligi va \"Alpomish\" dostonining ming yilligi; Urganch va Termizda yodgorlik "
     "majmualari qurildi.\n"
     "• Toshkentda 1999 yilda fashizmga qarshi urushda halok bo'lganlar xotirasiga \"Xotira maydoni\" majmuasi barpo etildi; har yili 9 may - "
     "\"Xotira va qadrlash kuni\".\n"
     "• Mustamlakachilik qurbonlari xotirasiga 2000 yilda \"Shahidlar xotirasi\" yodgorlik majmuasi, 2002 yilda \"Qatag'on qurbonlari "
     "xotirasi\" muzeyi ochildi.\n"
     "• Diniy qadriyatlar tiklandi: Ramazon hayiti, Qurbon hayiti va qadimiy xalq bayrami Navro'z qaytdi.\n"
     "• \"Ma'naviyat va ma'rifat\" jamoatchilik markazi va \"Oltin meros\" xalqaro xayriya jamg'armasi ishlaydi.\n"
     "Topshiriq: \"Shahidlar xotirasi\" muzeyi qaysi voqealar haqida hikoya qiladi? Sovet davridagi qatag'onning ikki to'lqinini ayting.",
     "Лекция:\n"
     "• В 1999 году отмечены 800-летие Джалалиддина Мангуберди и тысячелетие эпоса «Алпамыш»; в Ургенче и Термезе построены мемориальные "
     "комплексы.\n"
     "• В Ташкенте в 1999 году в память о погибших в войне против фашизма создан комплекс «Площадь памяти»; ежегодно 9 мая — «День "
     "памяти и почестей».\n"
     "• В память жертв колониализма в 2000 году открыт мемориальный комплекс «Шахидлар хотираси» (Память шахидов), в 2002 году — музей "
     "«Памяти жертв репрессий».\n"
     "• Восстановлены религиозные ценности: вернулись Рамазан хайит, Курбан хайит и древний народный праздник Навруз.\n"
     "• Работают общественный центр «Маънавият ва маърифат» и международный благотворительный фонд «Олтин мерос».\n"
     "Задание: о каких событиях рассказывает музей «Шахидлар хотираси»? Назовите две волны советских репрессий.",
     "The lecture:\n"
     "• In 1999 the 800th anniversary of Jalaluddin Manguberdi and the 1,000th of the epic \"Alpamysh\" were marked; memorials were built "
     "in Urgench and Termez.\n"
     "• In 1999 Tashkent built the \"Square of Memory\" for those killed in the war against fascism; every 9 May is the \"Day of Memory and "
     "Honour\".\n"
     "• For the victims of colonialism the \"Memory of the Martyrs\" memorial opened in 2000 and the Museum of the Victims of Repression "
     "in 2002.\n"
     "• Religious values returned: Ramadan Eid, Qurban Eid and the ancient folk festival Navruz.\n"
     "• The public centre \"Ma'naviyat va ma'rifat\" and the international charity fund \"Oltin meros\" (Golden Heritage) work.\n"
     "Task: what events does the \"Memory of the Martyrs\" museum tell of? Name two waves of Soviet repression.")),

  (L("Din va vijdon erkinligi", "Религия и свобода совести", "Religion and freedom of conscience"),
   L("Ma'ruza:\n"
     "• Respublikada 17 diniy konfessiya ro'yxatga olingan; 170 dan ortiq diniy tashkilot 130 dan ortiq millat va elat vakillarining diniy "
     "ehtiyojlarini qondiradi. (O'qituvchi: 4-mavzuda \"10 dan ortiq konfessiya\" deyilgan; ikki ma'ruza raqami farq qiladi.)\n"
     "• 1,7 mingdan ortiq masjid, xristian ibodatxonasi, sinagoga va boshqa diniy markazlar ta'mirlandi; 10 diniy ta'lim muassasasi ishlaydi; "
     "1999 yilda Toshkentda Islom universiteti ochildi.\n"
     "• Imom al-Buxoriyning \"Al-Jome' as-Sahih\" asari islomda Qur'oni Karimdan keyingi asosiy manba hisoblanadi. 1998 yil 23 oktyabrda "
     "Samarqandda uning hijriy-qamariy hisobda 1225 yilligi nishonlandi, Xartang qishlog'ida yodgorlik majmuasi ochildi, \"Al-Jome' "
     "as-Sahih\" 4 jildda o'zbek tilida nashr etildi.\n"
     "• 1993 yil sentyabrda Buxoroda Bahouddin Naqshband tavalludining 675 yilligi.\n"
     "• 2000 yil 16-17 noyabrda Marg'ilonda Burhoniddin al-Marg'inoniyning 910 yilligi (\"Hidoya\" nashr etildi), Samarqandda Abu Mansur "
     "al-Moturidiyning 1130 yilligi; at-Termiziy (1200), az-Zamaxshariy (920), G'ijduvoniy (900), Najmiddin Kubro (850), Xoja Ahror Valiy "
     "(600) yubileylari.",
     "Лекция:\n"
     "• В республике зарегистрировано 17 конфессий; более 170 религиозных организаций удовлетворяют нужды представителей более 130 наций "
     "и народностей. (Учителю: в теме 4 сказано «более 10 конфессий»; цифры двух лекций различаются.)\n"
     "• Отремонтировано более 1,7 тыс. мечетей, христианских храмов, синагог и других религиозных центров; работают 10 религиозных "
     "учебных заведений; в 1999 году в Ташкенте открыт Исламский университет.\n"
     "• Труд Имама аль-Бухари «Аль-Джами ас-Сахих» считается в исламе главным источником после Корана. 23 октября 1998 года в Самарканде "
     "отмечено его 1225-летие по лунной хиджре, в селе Хартанг открыт мемориальный комплекс, «Аль-Джами ас-Сахих» издан в 4 томах "
     "на узбекском.\n"
     "• Сентябрь 1993 года: 675-летие Бахауддина Накшбанда в Бухаре.\n"
     "• 16-17 ноября 2000 года: в Маргилане 910-летие Бурханиддина аль-Маргинани (издана «Хидоя»), в Самарканде 1130-летие Абу Мансура "
     "аль-Матуриди; юбилеи ат-Термизи (1200), аз-Замахшари (920), Гиждувани (900), Наджмиддина Кубро (850), Ходжи Ахрара Вали (600).",
     "The lecture:\n"
     "• 17 confessions are registered; more than 170 religious organisations serve people of more than 130 nations and ethnic groups. "
     "(For the teacher: topic 4 says \"more than 10 confessions\"; the two lectures' figures differ.)\n"
     "• Over 1,700 mosques, churches, synagogues and other religious centres were repaired; 10 religious schools work; the Islamic "
     "University opened in Tashkent in 1999.\n"
     "• Imam al-Bukhari's \"Al-Jami as-Sahih\" is the main source in Islam after the Quran. On 23 October 1998 his 1,225th anniversary by "
     "the lunar hijri calendar was marked in Samarkand, a memorial complex opened at Khartang village, and \"Al-Jami as-Sahih\" came out "
     "in Uzbek in 4 volumes.\n"
     "• September 1993: Bahauddin Naqshband's 675th anniversary in Bukhara.\n"
     "• 16-17 November 2000: Burhaniddin al-Marghinani's 910th in Margilan (\"Hidaya\" was published) and Abu Mansur al-Maturidi's "
     "1,130th in Samarkand; also the anniversaries of at-Tirmidhi (1,200), az-Zamakhshari (920), Ghijduvani (900), Najmiddin Kubro "
     "(850) and Khoja Ahror Vali (600).")),

  (L("Adabiyot", "Литература", "Literature"),
   L("Ma'ruza: adabiyotda milliylik, ming yillik ijodiy an'analar, umuminsoniy qadriyatlar va erkin fikr tamoyillari tiklandi.\n"
     "• Abdulla Oripov, Odil Yoqubov, Pirimqul Qodirov, Xurshid Davron asarlarida Amir Temur, Mirzo Ulug'bek, Bobur siymolari yangicha "
     "talqin qilindi.\n"
     "• Sovet davri kulfatlari: To'lepbergen Qayipbergenovning \"U dunyoga, bobomga xat\", Shukrulloning \"Kafansiz ko'milganlar\", Nazar "
     "Eshonqulning \"Qora kitob\", O'tkir Hoshimovning \"Tushda kechgan umrlar\", Tog'ay Murodning \"Otamdan qolgan dalalar\".\n"
     "• Yovuzlik dunyosini fosh etuvchi: Tohir Malikning \"Shaytanat\" (to'rt kitob), Hojiakbar Shayxovning \"Tutqin odamlar\".\n"
     "• Omon Muxtorning \"To'rt tomon qibla\" trilogiyasi, Barot Boyqobilovning \"O'zbeknoma\" dostoni, Abduqahhor Ibrohimovning \"Biz kim, "
     "o'zbeklar\", Azim Suyunning \"Oq va qora\", Abduvali Qutbiddinning \"Izohsiz lug'at\".\n"
     "Topshiriq: ro'yxatdan bitta asarni tanlab o'qing; keyingi darsga uch jumlali sharh yozing.\n(O'qituvchi: ma'ruzada \"Abdufohhor\" deb yozilgan; muallif ismini tekshiring.)",
     "Лекция: в литературе возродились национальное начало, тысячелетние традиции, общечеловеческие ценности и свобода мысли.\n"
     "• В произведениях Абдуллы Арипова, Адыла Якубова, Пиримкула Кадырова, Хуршида Даврона по-новому показаны Амир Темур, Мирзо Улугбек, "
     "Бабур.\n"
     "• Бедствия советских лет: «Письмо деду на тот свет» Тулепбергена Каипбергенова, «Погребённые без савана» Шукруллы, «Чёрная книга» "
     "Назара Эшанкула, «Жизнь, прошедшая во сне» Уткира Хашимова, «Поля, оставшиеся от отца» Тогая Мурада.\n"
     "• Разоблачение мира зла: «Шайтанат» (четыре книги) Тахира Малика, «Люди в плену» Ходжиакбара Шайхова.\n"
     "• Трилогия «Кибла на четыре стороны» Омона Мухтара, поэма «Узбекнама» Барота Байкабилова, «Кто мы, узбеки» Абдукаххара "
     "Ибрагимова, «Белое и чёрное» Азима Суюна, «Словарь без толкований» Абдували Кутбиддина.\n"
     "(Учителю: русские названия даны в переводе; в лекции «Абдуфоххор» — проверьте имя автора «Кто мы, узбеки».)",
     "The lecture: literature regained its national roots, its thousand-year traditions, universal values and free thought.\n"
     "• In the works of Abdulla Oripov, Odil Yoqubov, Pirimqul Qodirov and Xurshid Davron, Amir Temur, Mirzo Ulugbek and Babur were "
     "shown in a new light.\n"
     "• The suffering of the Soviet years: To'lepbergen Qayipbergenov's \"A Letter to My Grandfather in the Other World\", Shukrullo's "
     "\"Buried Without Shrouds\", Nazar Eshonqul's \"The Black Book\", O'tkir Hoshimov's \"Lives Passed in a Dream\" and Tog'ay Murod's "
     "\"The Fields My Father Left\".\n"
     "• Exposing the world of evil: Tohir Malik's \"Shaytanat\" (four books) and Hojiakbar Shayxov's \"Captive People\".\n"
     "• Omon Muxtor's trilogy \"Qibla on Four Sides\", Barot Boyqobilov's epic \"O'zbeknoma\", Abduqahhor Ibrohimov's \"Who Are We, "
     "Uzbeks\", Azim Suyun's \"White and Black\" and Abduvali Qutbiddin's \"Dictionary Without Notes\".\n"
     "(For the teacher: the English titles are translations; the lecture spells the author of \"Who Are We, Uzbeks\" \"Abdufohhor\": check.)")),

  (L("Kino", "Кино", "Cinema"),
   L("Ma'ruza:\n"
     "• 1996 yilda \"O'zbekfilm\" tasarrufida 8 kinostudiya va 30 ga yaqin mustaqil ijodiy studiya ishladi.\n"
     "• 1996 yilda \"O'zbekkino\" davlat aksiyadorlik kompaniyasi tuzildi va davlat tomonidan qo'llab-quvvatlandi.\n"
     "• 1991-2012 yillarda 100 dan ortiq badiiy film yaratildi: \"Temir xotin\", \"Yulduzingni ber, osmon\", \"Dallol\", \"Sharif va "
     "Ma'rif\", \"Tilla bola\", \"Buyuk Amir Temur\", \"Kenja singil\" va boshqalar.\n"
     "• 1997 yil 22-29 mayda XII Toshkent xalqaro kinofestivali: 32 davlat va 8 xalqaro tashkilotdan vakillar; \"Buyuk Amir Temur\" "
     "filmi ijodkorlari R. Ibrohimovga bosh sovrin - \"Neksiya\" avtomobili berildi.\n"
     "• Hujjatli filmlar: \"O'zbekiston bahorlari\", \"Ulkan odim\", \"Ular Germaniyada o'qigan edilar\", \"O'zbekiston qahramonlari\", "
     "\"Istiqlol fidoyilari\" va boshqalar.\n"
     "Savol: ro'yxatdagi filmlardan qaysi birini ko'rgansiz? U qaysi davr haqida?",
     "Лекция:\n"
     "• В 1996 году в системе «Узбекфильма» работали 8 киностудий и около 30 независимых творческих студий.\n"
     "• В 1996 году создана государственная акционерная компания «Узбеккино», её поддерживало государство.\n"
     "• В 1991-2012 годах снято более 100 художественных фильмов: «Темир хотин» (Железная женщина), «Юлдузингни бер, осмон» (Дай мне "
     "свою звезду, небо), «Даллол» (Маклер), «Шариф и Мариф», «Тилла бола» (Золотой мальчик), «Буюк Амир Темур», «Кенжа сингил» (Младшая "
     "сестра) и другие.\n"
     "• 22-29 мая 1997 года — XII Ташкентский международный кинофестиваль: представители 32 стран и 8 международных организаций; "
     "создатель фильма «Буюк Амир Темур» Р. Ибрагимов получил главный приз — автомобиль «Нексия».\n"
     "• Документальные фильмы: «Вёсны Узбекистана», «Огромный шаг», «Они учились в Германии», «Герои Узбекистана», «Подвижники "
     "независимости» и другие.\n"
     "Вопрос: какой из этих фильмов вы видели? О каком он времени?",
     "The lecture:\n"
     "• In 1996 Uzbekfilm had 8 film studios and about 30 independent studios.\n"
     "• In 1996 the state joint-stock company Uzbekkino was founded with state support.\n"
     "• In 1991-2012 over 100 feature films were made: \"Temir xotin\" (Iron Woman), \"Yulduzingni ber, osmon\" (Give Me Your Star, Sky), "
     "\"Dallol\" (The Broker), \"Sharif and Ma'rif\", \"Tilla bola\" (Golden Boy), \"Buyuk Amir Temur\" (Great Amir Temur), \"Kenja "
     "singil\" (Little Sister) and others.\n"
     "• 22-29 May 1997, the 12th Tashkent International Film Festival: guests from 32 countries and 8 international organisations; R. "
     "Ibrohimov, maker of \"Great Amir Temur\", won the main prize, a Nexia car.\n"
     "• Documentaries: \"Springs of Uzbekistan\", \"A Giant Step\", \"They Studied in Germany\", \"Heroes of Uzbekistan\", \"Devotees of "
     "Independence\" and others.\n"
     "Question: which of these films have you seen? Which time is it about?")),

  (L("Teatr", "Театр", "Theatre"),
   L("Ma'ruza:\n"
     "• 1993 yilda \"Turkiston\" saroyi ochildi. Andijondagi jamoatchilik teatri Abbos Bakirov nomidagi yoshlar va bolalar teatriga "
     "aylantirildi.\n"
     "• Prezidentning 1995 yil 20 oktyabr va 1998 yil 26 mart farmonlari asosida teatrlar davlat byudjetidan qo'llab-quvvatlandi; 1998 yilda "
     "\"O'zbekteatr\" ijodiy-ishlab chiqarish birlashmasi va Teatr ijodiy xodimlari uyushmasi tuzildi.\n"
     "• Alisher Navoiy nomidagi Katta akademik opera va balet teatri 1995 yilda Yaponiya bergan 47 mln iyenalik uskunalar bilan jihozlandi.\n"
     "• Respublikada 41 professional teatr; har viloyatda qo'g'irchoq teatri.\n"
     "• 2001 yilda Hamza nomidagi teatr binosi qayta qurildi; 2001 yil 21 sentyabr farmoni bilan unga O'zbek Milliy akademik drama teatri "
     "maqomi berildi.\n"
     "• Tarixiy spektakllar: \"Sohibqiron\", \"Jaloliddin Manguberdi\", \"Buyuk ipak yo'li\". 1997 yil oktyabrda \"Teatr: Sharq va G'arb\" "
     "festivali (Yaponiya, Hindiston, Gonkong, Turkiya, Rossiya, Buyuk Britaniya).\n"
     "Topshiriq: shahringizdagi teatr qaysi? Uning repertuaridan bitta tarixiy spektaklni toping.",
     "Лекция:\n"
     "• В 1993 году открыт дворец «Туркистан». Общественный молодёжный театр в Андижане стал Театром юного зрителя имени Аббоса Бакирова.\n"
     "• По указам Президента от 20 октября 1995 и 26 марта 1998 года театры поддерживались из госбюджета; в 1998 году созданы "
     "творческо-производственное объединение «Узбектеатр» и Союз театральных деятелей.\n"
     "• Большой академический театр оперы и балета имени Алишера Навои в 1995 году оснащён оборудованием на 47 млн иен, безвозмездно "
     "выделенных Японией.\n"
     "• В республике 41 профессиональный театр; в каждой области — кукольный театр.\n"
     "• В 2001 году перестроено здание театра имени Хамзы; указом от 21 сентября 2001 года ему присвоен статус Узбекского национального "
     "академического драматического театра.\n"
     "• Исторические спектакли: «Сохибкирон», «Джалалиддин Мангуберди», «Великий шёлковый путь». В октябре 1997 года — фестиваль «Театр: "
     "Восток и Запад» (Япония, Индия, Гонконг, Турция, Россия, Великобритания).\n"
     "Задание: какой театр есть в вашем городе? Найдите в его репертуаре исторический спектакль.",
     "The lecture:\n"
     "• The Turkiston Palace opened in 1993. Andijan's volunteer youth theatre became the Abbos Bakirov Youth and Children's Theatre.\n"
     "• Under the President's decrees of 20 October 1995 and 26 March 1998 theatres were funded from the state budget; in 1998 the "
     "Uzbekteatr association and the Union of Theatre Workers were founded.\n"
     "• The Alisher Navoi Bolshoi Academic Opera and Ballet Theatre received equipment worth 47 million yen, a gift from Japan, in "
     "1995.\n"
     "• The republic has 41 professional theatres and a puppet theatre in every region.\n"
     "• In 2001 the Hamza theatre building was rebuilt; a decree of 21 September 2001 made it the Uzbek National Academic Drama "
     "Theatre.\n"
     "• Historical plays: \"Sohibqiron\", \"Jalaluddin Manguberdi\" and \"The Great Silk Road\". In October 1997 the festival \"Theatre: "
     "East and West\" (Japan, India, Hong Kong, Turkey, Russia, Britain).\n"
     "Task: which theatre is in your city? Find a historical play in its repertoire.")),

  (L("Muzeylar", "Музеи", "Museums"),
   L("Ma'ruza:\n"
     "• Yangi muzeylar: 1992 yilda Namanganda Boborahim Mashrab, Xorazmda Hojixon Boltaboyev nomidagi maqomchilar, Urganchda amaliy san'at, "
     "Buxoroda temirchilik muzeylari; 1993 yilda Toshkentda Hadicha Sulaymonova va Mukarrama Turg'unboyeva muzeylari; 1994 yilda Usta "
     "Muhiddin Rahimov muzeyi va boshqalar.\n"
     "• Olimpiya shon-shuhrati muzeyi Toshkentda 1996 yilda ochildi. (O'qituvchi: ma'ruzada ikki sana bor - 1 sentyabr va 14 avgust 1996; "
     "tekshiring.)\n"
     "• 1996 yil 18 oktyabrda Temuriylar tarixi davlat muzeyi ochildi: qurol-aslaha, kiyimlar, oltin buyumlar, Amir Temur va Bobur "
     "qo'lyozmalari, Ulug'bekning astronomik asboblari - 2000 dan ortiq yodgorlik.\n"
     "• O'zbekiston tarixi davlat muzeyi yangi binoga ko'chdi; Davlat san'at muzeyi Yaponiya bergan 38,8 mln iyenaga ta'mirlandi.\n"
     "• 1998 yil 12 yanvar farmoni, \"O'zbekmuzey\" jamg'armasi; 1999 yildan \"Moziydan sado\" jurnali uch tilda.\n"
     "• Faqat 1999 yilda fondlarga 7544 yodgorlik qo'shildi; 2002 yilda Termizda arxeologiya muzeyi.",
     "Лекция:\n"
     "• Новые музеи: в 1992 году в Намангане — Бабарахима Машраба, в Хорезме — макомистов имени Ходжихана Болтабаева, в Ургенче — "
     "прикладного искусства, в Бухаре — кузнечного дела; в 1993 году в Ташкенте — Хадичи Сулеймановой и Мукаррам Тургунбаевой; в 1994 — "
     "Уста Мухиддина Рахимова и другие.\n"
     "• Музей олимпийской славы открыт в Ташкенте в 1996 году. (Учителю: в лекции две даты — 1 сентября и 14 августа 1996 года; "
     "проверьте.)\n"
     "• 18 октября 1996 года открыт Государственный музей истории Тимуридов: оружие, одежда, золотые изделия, рукописи Амира Темура и "
     "Бабура, астрономические приборы Улугбека — более 2000 предметов.\n"
     "• Государственный музей истории Узбекистана переехал в новое здание; Государственный музей искусств отремонтирован на 38,8 млн иен "
     "от Японии.\n"
     "• Указ от 12 января 1998 года, фонд «Узбекмузей»; с 1999 года журнал «Мозийдан садо» на трёх языках.\n"
     "• Только в 1999 году фонды пополнились 7544 предметами; в 2002 году — археологический музей в Термезе.",
     "The lecture:\n"
     "• New museums: in 1992 the Boborahim Mashrab museum in Namangan, the Hojixon Boltaboyev museum of maqom singers in Khorezm, applied "
     "art in Urgench and blacksmithing in Bukhara; in 1993 the Hadicha Sulaymonova and Mukarrama Turg'unboyeva museums in Tashkent; in "
     "1994 the Usta Muhiddin Rahimov museum, and others.\n"
     "• The Museum of Olympic Glory opened in Tashkent in 1996. (For the teacher: the lecture gives two dates, 1 September and 14 August "
     "1996; check.)\n"
     "• On 18 October 1996 the State Museum of Timurid History opened: weapons, clothes, gold objects, manuscripts of Amir Temur and "
     "Babur, Ulugbek's astronomical instruments, over 2,000 items.\n"
     "• The State Museum of the History of Uzbekistan moved to a new building; the State Art Museum was repaired with 38.8 million yen "
     "from Japan.\n"
     "• The decree of 12 January 1998 and the Uzbekmuzey fund; from 1999 the journal \"Moziydan sado\" in three languages.\n"
     "• In 1999 alone 7,544 objects joined the collections; in 2002 an archaeology museum opened in Termez.")),

  (L("Meros muhofazada", "Наследие под охраной", "Heritage under protection"),
   L("Ma'ruza: O'zbekistonda umumiy maydoni 137 150 kv. m bo'lgan 510 muzey ishlaydi, ularda 1,3 mln dan ortiq eksponat bor. 10 shahar "
     "tarixiy shaharlar ro'yxatida; Buxoro, Samarqand va Xivada muzey-qo'riqxonalar. Registon, Shohizinda, Bibixonim, Amir Temur maqbarasi, "
     "Kalon minorasi, Mir Arab, Sitorai Mohi Xosa, Ichan qal'a, Oqsaroy, Hakim at-Termiziy va boshqalar ta'mirlandi. Samarqand, Buxoro, Xiva "
     "va Shahrisabz yodgorliklari UNESCO Jahon merosi ro'yxatida. Amir Temur, Alisher Navoiy, Mirzo Ulug'bek, Ahmad al-Farg'oniy, Alpomish, "
     "Jaloliddin Manguberdi haykallari qo'yildi.",
     "Лекция: в Узбекистане работают 510 музеев общей площадью 137 150 кв. м, в них более 1,3 млн экспонатов. 10 городов в списке "
     "исторических; музеи-заповедники в Бухаре, Самарканде и Хиве. Отреставрированы Регистан, Шахи-Зинда, Биби-Ханым, мавзолей Амира "
     "Темура, минарет Калян, Мир-Араб, Ситораи Мохи Хоса, Ичан-кала, Аксарай, Хаким ат-Термизи и другие. Памятники Самарканда, Бухары, "
     "Хивы и Шахрисабза — в Списке всемирного наследия ЮНЕСКО. Поставлены памятники Амиру Темуру, Алишеру Навои, Мирзо Улугбеку, "
     "Ахмаду аль-Фергани, Алпамышу, Джалалиддину Мангуберди.",
     "The lecture: Uzbekistan has 510 museums with 137,150 square metres of space and over 1.3 million objects. 10 cities are on the "
     "list of historic cities, with museum-reserves in Bukhara, Samarkand and Khiva. The Registan, Shah-i-Zinda, Bibi-Khanym, the Amir "
     "Temur mausoleum, the Kalyan minaret, Mir-i-Arab, Sitorai Mohi Xosa, Itchan Kala, Aksaray, Hakim at-Tirmidhi and others were "
     "restored. The monuments of Samarkand, Bukhara, Khiva and Shahrisabz are on UNESCO's World Heritage List. Statues of Amir Temur, "
     "Alisher Navoi, Mirzo Ulugbek, Ahmad al-Farghani, Alpamysh and Jalaluddin Manguberdi were raised."),
   IMG("y7_meros", L("Davlat muhofazasidagi yodgorliklar", "Памятники под охраной государства", "Monuments protected by the state"),
       per_lang=True)),

  (L("Sport", "Спорт", "Sport"),
   L("Ma'ruza:\n"
     "• 1992 yil 5 fevralda \"Jismoniy tarbiya va sport to'g'risida\"gi qonun; 46 mingdan ortiq sport inshooti qurildi va ta'mirlandi, 7 mln "
     "kishi shug'ullana oladi.\n"
     "• 1992 yil yanvarda Milliy olimpiya qo'mitasi tuzildi, 1993 yil sentyabrda XOQ ning 101-sessiyasida tan olindi.\n"
     "• 1992 yil Barselona: O'zbekiston sportchilari 3 oltin, 2 kumush, 1 bronza. (O'qituvchi: 1992 yilda ular MDH Birlashgan jamoasi "
     "tarkibida qatnashgan.)\n"
     "• Boks: 1999 yil Xyustonda jahon chempionatida 83 mamlakat ichida 3-o'rin (M. Abdullayev va O'. Haydarov - oltin). 2000 yil Sidney: "
     "M. Abdullayev - oltin, S. Mixaylov va R. Saidov - bronza; kurashchi A. Taymazov - kumush. 2007 yil 14 aprelda Shtutgartda Ruslan "
     "Chagayev N. Valuyevni yengib WBA jahon chempioni bo'ldi.\n"
     "• Tennis: Yunusobod majmuasi; 1999 yil iyulda Iroda To'lyaganova Uimbldonning yoshlar turnirida g'olib.\n"
     "• 1998 yil mayda alpinistlar Everestga chiqdi; 2004 yil Tripolida Rustam Qosimjonov shaxmat bo'yicha jahon chempioni.",
     "Лекция:\n"
     "• 5 февраля 1992 года — закон «О физической культуре и спорте»; построено и отремонтировано более 46 тыс. спортивных сооружений, "
     "заниматься могут 7 млн человек.\n"
     "• В январе 1992 года создан Национальный олимпийский комитет, в сентябре 1993 года признан на 101-й сессии МОК.\n"
     "• Барселона-1992: спортсмены Узбекистана — 3 золота, 2 серебра, 1 бронза. (Учителю: в 1992 году они выступали в составе Объединённой "
     "команды СНГ.)\n"
     "• Бокс: чемпионат мира 1999 года в Хьюстоне — 3-е место из 83 стран (М. Абдуллаев и У. Хайдаров — золото). Сидней-2000: М. Абдуллаев — "
     "золото, С. Михайлов и Р. Саидов — бронза; борец А. Таймазов — серебро. 14 апреля 2007 года в Штутгарте Руслан Чагаев победил Н. "
     "Валуева и стал чемпионом мира WBA.\n"
     "• Теннис: комплекс «Юнусабад»; в июле 1999 года Ирода Туляганова выиграла юниорский Уимблдон.\n"
     "• В мае 1998 года альпинисты поднялись на Эверест; в 2004 году в Триполи Рустам Касымджанов стал чемпионом мира по шахматам.",
     "The lecture:\n"
     "• 5 February 1992, the Law \"On Physical Culture and Sport\"; over 46,000 sports facilities were built or repaired, open to 7 "
     "million people.\n"
     "• The National Olympic Committee was set up in January 1992 and recognised at the IOC's 101st session in September 1993.\n"
     "• Barcelona 1992: Uzbekistan's athletes won 3 gold, 2 silver and 1 bronze. (For the teacher: in 1992 they competed in the CIS "
     "Unified Team.)\n"
     "• Boxing: 3rd of 83 countries at the 1999 world championships in Houston (M. Abdullaev and U. Haydarov, gold). Sydney 2000: M. "
     "Abdullaev gold, S. Mikhailov and R. Saidov bronze; the wrestler A. Taymazov silver. On 14 April 2007 in Stuttgart Ruslan Chagaev "
     "beat N. Valuev to become WBA world champion.\n"
     "• Tennis: the Yunusabad complex; in July 1999 Iroda Tulyaganova won junior Wimbledon.\n"
     "• In May 1998 Uzbek climbers reached the top of Everest; in 2004 in Tripoli Rustam Kasimdzhanov became world chess champion.")),

  (L("Milliy kurash va Osiyo o'yinlari", "Национальная борьба кураш и Азиатские игры", "Kurash and the Asian Games"),
   L("Ma'ruza: milliy kurash tiklandi: 1992 yilda Termiz va Shahrisabzda birinchi xalqaro musobaqalar; qoidalar ishlab chiqildi va xalqaro "
     "ekspertlar tan oldi. 1999 yil mayda Toshkentda 50 dan ortiq mamlakat ishtirokida birinchi jahon chempionati (o'zbekistonliklar 3 oltin, "
     "3 kumush, 3 bronza). Xalqaro kurash assotsiatsiyasi tuzildi, 2002 yil oktyabrda xalqaro sport federatsiyalari a'zoligiga qabul qilindi. "
     "1994 yil Xirosimada Osiyo o'yinlarida 40 medal, shundan 10 oltin. Mustaqillik yillarida jami 3000 dan ortiq medal.",
     "Лекция: возрождена национальная борьба кураш: в 1992 году — первые международные турниры в Термезе и Шахрисабзе; разработаны "
     "правила, их признали международные эксперты. В мае 1999 года в Ташкенте — первый чемпионат мира с участием более 50 стран (у "
     "узбекистанцев 3 золота, 3 серебра, 3 бронзы). Создана Международная ассоциация кураша, в октябре 2002 года принята в международные "
     "спортивные федерации. Азиатские игры 1994 года в Хиросиме — 40 медалей, из них 10 золотых. За годы независимости — более 3000 "
     "медалей.",
     "The lecture: the national wrestling, kurash, was revived: the first international tournaments in Termez and Shahrisabz in 1992; "
     "its rules were written down and recognised by international experts. In May 1999 Tashkent held the first world championship, with "
     "over 50 countries (Uzbek wrestlers took 3 gold, 3 silver, 3 bronze). The International Kurash Association was founded and in "
     "October 2002 joined the international sports federations. At the 1994 Asian Games in Hiroshima: 40 medals, 10 of them gold. Over "
     "the years of independence: more than 3,000 medals."),
   IMG("y7_sport", L("Pusan, 2002: 51 medal", "Пусан, 2002: 51 медаль", "Busan, 2002: 51 medals"), per_lang=True)),

  (L("Mustahkamlash uchun savol va topshiriqlar", "Вопросы и задания для закрепления", "Review questions and tasks"),
   L("• Nega ma'naviyat taraqqiyotning sharti deb ataladi?\n"
     "• Mustaqillik yillarida merosi qaytarilgan beshta allomani ayting.\n"
     "• 1996 yil nega \"Amir Temur yili\" deb e'lon qilindi va qanday tadbirlar o'tdi?\n"
     "• Qaysi shaharlarning yubileylari nishonlandi?\n"
     "• \"Shahidlar xotirasi\" va \"Xotira maydoni\" kimlar xotirasiga qurilgan?\n"
     "• Imom al-Buxoriyning qaysi asari islomda Qur'ondan keyingi asosiy manba?\n"
     "• Sovet davri kulfatlarini tasvirlagan uchta asarni ayting.\n"
     "• Temuriylar tarixi davlat muzeyida nimalar saqlanadi?\n"
     "• Mustaqillik yillaridagi uchta sport g'alabasini ayting.",
     "• Почему духовность называют условием развития?\n"
     "• Назовите пятерых учёных, чьё наследие возвращено в годы независимости.\n"
     "• Почему 1996 год объявлен «Годом Амира Темура» и какие прошли мероприятия?\n"
     "• Юбилеи каких городов отмечались?\n"
     "• В память о ком построены «Шахидлар хотираси» и «Площадь памяти»?\n"
     "• Какой труд Имама аль-Бухари — главный источник в исламе после Корана?\n"
     "• Назовите три произведения о бедствиях советских лет.\n"
     "• Что хранится в Государственном музее истории Тимуридов?\n"
     "• Назовите три спортивные победы лет независимости.",
     "• Why is spiritual life called a condition of progress?\n"
     "• Name five scholars whose heritage was restored in the years of independence.\n"
     "• Why was 1996 declared the \"Year of Amir Temur\", and what events were held?\n"
     "• Which cities' anniversaries were marked?\n"
     "• In whose memory were the \"Memory of the Martyrs\" and the \"Square of Memory\" built?\n"
     "• Which work of Imam al-Bukhari is the main source in Islam after the Quran?\n"
     "• Name three works about the suffering of the Soviet years.\n"
     "• What is kept in the State Museum of Timurid History?\n"
     "• Name three sports victories of the years of independence.")),
]
