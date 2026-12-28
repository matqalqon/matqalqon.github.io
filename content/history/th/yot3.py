# Yangi O'zbekiston tarixi, 3-mavzu: lecture "3-mavzu: XX asr mamlakatimiz hududida ro'y bergan ziddiyatli va murakkab jarayonlar".
# The timeline (y3_yola, y3_yolb) and the social-protection bars (y3_himoya) are drawn from the lecture's figures by
# tools/history/charts.py. The owner asked for the Fergana events of 1989 to be left out of this topic's scene; the theory leaves
# them out too.
from content.history.base import L, IMG

TH = [
  (L("Dars rejasi (80 daqiqa)", "План занятия (80 минут)", "Class plan (80 minutes)"),
   L("Mavzu: XX asr mamlakatimiz hududida ro'y bergan ziddiyatli va murakkab jarayonlar.\n"
     "• 1-savol (15 daqiqa): 80-yillar o'rtalarida ijtimoiy-siyosiy, iqtisodiy va ma'naviy inqiroz.\n"
     "• 2-savol (15 daqiqa): Markazning qatag'on siyosati: \"Paxta ishi\" va \"o'zbek ishi\".\n"
     "• 3-savol (20 daqiqa): 1989 yil o'rtalaridagi o'zgarishlar; milliy manfaatlar ustuvorligi; iqtisodiy va ijtimoiy choralar.\n"
     "• 4-savol (15 daqiqa): I. A. Karimov - birinchi Prezident; Mustaqillik deklaratsiyasi; 1991 yil avgust voqealari.\n"
     "• Animatsiya va test (15 daqiqa).",
     "Тема: Противоречивые и сложные процессы XX века на территории нашей страны.\n"
     "• Вопрос 1 (15 минут): общественно-политический, экономический и духовный кризис середины 80-х.\n"
     "• Вопрос 2 (15 минут): репрессивная политика Центра: «хлопковое дело» и «узбекское дело».\n"
     "• Вопрос 3 (20 минут): перемены середины 1989 года; приоритет национальных интересов; экономические и социальные меры.\n"
     "• Вопрос 4 (15 минут): И. А. Каримов — первый Президент; Декларация о независимости; август 1991 года.\n"
     "• Анимация и тест (15 минут).",
     "Topic: The contradictory and complex processes of the 20th century on our country's land.\n"
     "• Question 1 (15 minutes): the social, political, economic and spiritual crisis of the mid-1980s.\n"
     "• Question 2 (15 minutes): the Centre's repression: the \"cotton affair\" and the \"Uzbek affair\".\n"
     "• Question 3 (20 minutes): the changes of mid-1989; national interests first; economic and social measures.\n"
     "• Question 4 (15 minutes): I. A. Karimov, the first President; the Declaration of Independence; August 1991.\n"
     "• Animation and test (15 minutes).")),

  (L("Ma'muriy-buyruqbozlik va inqiroz", "Административно-командная система и кризис", "The command system and the crisis"),
   L("Ma'ruza:\n"
     "• XX asrning 50 - 80-yillarida ma'muriy-buyruqbozlik tizimi qaror topgan edi.\n"
     "• 80-yillarda sobiq SSSRda iqtisodiy va ijtimoiy-siyosiy inqiroz yuzaga keldi; ma'muriyatchilik usulida hokimiyat uchun kurash avj "
     "oldi, Ittifoq hududlaridagi nizolar kuchaydi.\n"
     "• O'zSSRning umumittifoq mehnat taqsimotidagi o'rnini o'zgartirishning, iqtisodni kompleks rivojlantirishning muqobil yo'llari "
     "e'tiborga olinmadi.\n"
     "• Yillar davomida hal etilmagan muammolar \"xalqning sabr kosasini to'ldirdi\" va ijtimoiy larzalarga olib keldi; xalq e'tiborini "
     "chalg'itish uchun to'plangan noroziliklardan foydalanildi.\n"
     "• Har bir respublikadagi muhit uning rahbarining xatti-harakatiga bevosita bog'liq edi.\n"
     "Savol: \"buyruqbozlik\" tizimida qaror kim tomonidan va qayerda qabul qilinadi? Bu iqtisodga qanday ta'sir qiladi?",
     "Лекция:\n"
     "• В 50–80-е годы XX века утвердилась административно-командная система.\n"
     "• В 80-е годы в бывшем СССР возник экономический и общественно-политический кризис; обострилась борьба за власть "
     "административными методами, усилились конфликты на территории Союза.\n"
     "• Альтернативные пути — комплексное развитие экономики, изменение места УзССР в общесоюзном разделении труда — не "
     "рассматривались.\n"
     "• Нерешённые годами проблемы «переполнили чашу терпения народа» и привели к социальным потрясениям; чтобы отвлечь внимание "
     "народа, использовали накопившееся недовольство.\n"
     "• Обстановка в каждой республике прямо зависела от действий её руководителя.\n"
     "Вопрос: кто и где принимает решения при «командной» системе? Как это влияет на экономику?",
     "The lecture:\n"
     "• In the 1950s–1980s the administrative-command system took hold.\n"
     "• In the 1980s an economic, social and political crisis broke out in the former USSR; the struggle for power by administrative "
     "means grew sharper and conflicts spread across the Union.\n"
     "• Other paths, such as developing the economy as a whole or changing the Uzbek SSR's place in the all-Union division of labour, "
     "were never considered.\n"
     "• Problems left unsolved for years \"filled the people's cup of patience\" and led to social upheaval; built-up discontent was "
     "used to distract the people.\n"
     "• The climate in each republic depended directly on what its leader did.\n"
     "Question: under a \"command\" system, who makes decisions and where? How does that affect the economy?")),

  (L("\"Paxta ishi\" - \"o'zbek ishi\"", "«Хлопковое дело» — «узбекское дело»", "The \"cotton affair\" and the \"Uzbek affair\""),
   L("Ma'ruza: O'zbekistondagi muhit boshqa respublikalarga nisbatan ancha jiddiy, tahlikali va ziddiyatli edi. Ikki sabab:\n"
     "• Birinchidan, Kremlning qo'lida qo'g'irchoqqa aylangan, mustaqil fikri yo'q kishilar millat sha'niga dog' tushirdi: butun xalq "
     "poraxo'r, lagan bardor, o'g'ri qilib ko'rsatildi; yuzlab tajribali rahbarlar qasddan yo'q qilindi. \"Paxta ishi\"ga o'xshash salbiy "
     "holatlar Moskvada va boshqa respublikalarda ham bundan og'irroq shaklda bor edi, lekin \"Paxta ishi\" ataylab \"o'zbek ishi\"ga "
     "aylantirildi va xalqning milliy nafsoniyati toptaldi. Oqibat: parokandalik, loqaydlik, umidsizlik va ishonchsizlik; odamlarning "
     "ko'ngli jamiyatdan ham, siyosatdan ham sovidi.\n"
     "• Ikkinchidan, o'zini millatparvar qilib ko'rsatgan \"soxta demokratlar\" aholining kundalik qiyinchiliklaridan foydalanib, "
     "norozilik va nizolar orqali hokimiyatni egallashga intildi. Ma'ruza: bu masalalarni hal qilish esa avvalo barqarorlik, hamjihatlik "
     "va tinchlikni talab qilardi.\n"
     "Savol: nega bir sohadagi jinoyatni butun xalqqa \"yopishtirish\" adolatsiz? Tarixiy tamoyillardan qaysi biri buzilgan?",
     "Лекция: обстановка в Узбекистане была гораздо серьёзнее, тревожнее и противоречивее, чем в других республиках. Две причины:\n"
     "• Во-первых, люди без собственного мнения, ставшие марионетками Кремля, запятнали честь нации: весь народ выставили "
     "взяточниками, подхалимами, ворами; сотни опытных руководителей намеренно устранили. Подобные «хлопковому делу» явления в Москве "
     "и других республиках были ещё тяжелее, но «хлопковое дело» намеренно превратили в «узбекское дело» и растоптали национальное "
     "достоинство. Итог: разлад, равнодушие, безнадёжность и недоверие; люди охладели и к обществу, и к политике.\n"
     "• Во-вторых, «лжедемократы», выдававшие себя за патриотов, стремились через недовольство и конфликты захватить власть, пользуясь "
     "повседневными трудностями людей. Лекция: а решение этих проблем требовало прежде всего стабильности, единства и мира.\n"
     "Вопрос: почему несправедливо «приписывать» преступления в одной сфере всему народу? Какой исторический принцип нарушен?",
     "The lecture: the climate in Uzbekistan was far more serious, tense and contradictory than in the other republics. Two reasons:\n"
     "• First, people with no mind of their own, puppets of the Kremlin, stained the nation's honour: the whole people was painted as "
     "bribe-takers, flatterers and thieves, and hundreds of experienced leaders were deliberately removed. Similar abuses existed in "
     "Moscow and other republics in worse forms, but the \"cotton affair\" was deliberately turned into the \"Uzbek affair\" and the "
     "nation's dignity was trampled. The result: disorder, apathy, hopelessness and distrust; people turned away from society and "
     "politics.\n"
     "• Second, \"false democrats\" posing as patriots tried to seize power through discontent and conflict, using people's daily "
     "hardships. The lecture: solving these problems needed stability, unity and peace first of all.\n"
     "Question: why is it unjust to \"pin\" crimes in one sector on a whole people? Which historical principle is broken?")),

  (L("Islom Karimov rahbarlikka keldi", "Ислам Каримов во главе республики", "Islam Karimov takes the lead"),
   L("• Islom Karimov 1938 yil 30 yanvarda Samarqandda tug'ilgan. Ma'ruza: u respublika Davlat reja qo'mitasi raisi va moliya vaziri, "
     "keyin Qashqadaryo viloyati rahbari bo'lib ishlagan davrdayoq SSSRdagi siyosiy tanazzul va Kremlning zo'ravonlik siyosatini ko'rgan.\n"
     "• 1989 yil 23 iyun: O'zbekiston Kompartiyasi MQ plenumida birinchi kotib etib saylandi va o'z pozitsiyasini aniq aytdi: mamlakatni "
     "jar yoqasidan qaytarish, millatlararo totuvlik va barqarorlikni ta'minlash, to'plangan muammolarni tez hal qilish.\n"
     "• 24 iyun: O'zSSR Ministrlar Sovetida katta majlis o'tkazib, ijtimoiy-iqtisodiy vaziyat va uning sabablarini keskin tanqidiy tahlil "
     "qildi.\n"
     "• KPSS MK plenumida u ayrim OAVning O'zbekiston haqidagi soxta shov-shuvlarini rad etdi: xalqimiz tarixi, madaniyati va an'anasini "
     "bilmagan mualliflar uni badnom qilmoqda, dedi.\n"
     "• Keyingi olti oyda Kompartiya MQning to'rt plenumi o'tdi: madaniy meros va tarix haqiqatini tiklash, urf-odatlarni rivojlantirish, "
     "islom dinini yuksak ma'naviyat vositasi deb baholash ochiq aytildi.",
     "• Ислам Каримов родился 30 января 1938 года в Самарканде. Лекция: ещё будучи председателем Госплана республики и министром "
     "финансов, затем руководителем Кашкадарьинской области, он видел политический упадок СССР и насилие Кремля.\n"
     "• 23 июня 1989 года: на пленуме ЦК Компартии Узбекистана избран первым секретарём и ясно изложил позицию: вернуть страну от "
     "края пропасти, обеспечить межнациональное согласие и стабильность, быстро решить накопившиеся проблемы.\n"
     "• 24 июня: на большом совещании в Совете Министров УзССР дал резкий критический анализ социально-экономического положения и "
     "его причин.\n"
     "• На пленуме ЦК КПСС он отверг ложные сенсации части СМИ об Узбекистане: авторы, не знающие истории, культуры и традиций народа, "
     "порочат его, сказал он.\n"
     "• За следующие полгода прошли четыре пленума ЦК: открыто говорилось о восстановлении культурного наследия и исторической "
     "правды, развитии обычаев, об исламе как средстве высокой духовности.",
     "• Islam Karimov was born on 30 January 1938 in Samarkand. The lecture: already as head of the republic's State Planning "
     "Committee and Minister of Finance, and then as head of Kashkadarya region, he saw the USSR's political decline and the "
     "Kremlin's violence.\n"
     "• 23 June 1989: at a plenum of the Central Committee of the Communist Party of Uzbekistan he was elected First Secretary and "
     "stated his position plainly: pull the country back from the edge, secure inter-ethnic peace and stability, and solve the "
     "built-up problems quickly.\n"
     "• 24 June: at a large meeting of the Uzbek SSR Council of Ministers he gave a sharp critical analysis of the social and economic "
     "situation and its causes.\n"
     "• At a plenum of the CPSU Central Committee he rejected some media's false sensations about Uzbekistan: authors who do not know "
     "the people's history, culture and traditions are slandering it, he said.\n"
     "• In the next six months the Party held four plenums: they openly spoke of restoring the cultural heritage and historical truth, "
     "developing customs, and valuing Islam as a means of high spirituality.")),

  (L("Uch yo'nalish to'qnashuvi", "Столкновение трёх направлений", "Three directions collide"),
   L("Ma'ruza:\n"
     "• 1989 yil 25 noyabr, Kompartiya MQ XVIII plenumi: I. A. Karimov \"Barcha masalalarni hal etish uchun siyosiy sistemani isloh qilish "
     "zarur\", dedi.\n"
     "• 80-yillar oxirida xalq xo'jaligini bozor iqtisodiyotiga o'tkazishni hayotning o'zi kun tartibiga qo'ydi. Shunday bo'lsa-da, 1990 - "
     "1991 yillarda iqtisodiyot orqaga keta boshladi, turmush yomonlashdi.\n"
     "• Mutaxassislar fikri: SSSRda uch yo'nalish to'qnashgan edi - 1) totalitarizmga qaytish; 2) jahon tajribasiga xos transformatsiya; "
     "3) sotsialistik yo'nalishdagi demokratik kuchlar. Bu tanazzulni keltirib chiqardi.\n"
     "• O'zbekiston rahbariyati bu yo'nalishlar nomaqbul ekanini ko'rdi va bozorga o'tishning o'z yo'lini mustaqil belgilay boshladi.\n"
     "Topshiriq: uch yo'nalishni jadvalga yozing: kim tarafdor, nima istaydi, oqibati nima?",
     "Лекция:\n"
     "• 25 ноября 1989 года, XVIII пленум ЦК Компартии: И. А. Каримов сказал: «Для решения всех вопросов нужно реформировать "
     "политическую систему».\n"
     "• В конце 80-х сама жизнь поставила вопрос о переводе народного хозяйства на рыночную экономику. И всё же в 1990–1991 годах "
     "экономика пошла назад, жизнь ухудшилась.\n"
     "• Мнение специалистов: в СССР столкнулись три направления — 1) возврат к тоталитаризму; 2) трансформация по мировому опыту; 3) "
     "демократические силы социалистического толка. Это и вызвало упадок.\n"
     "• Руководство Узбекистана увидело непригодность этих путей и стало само определять свой путь к рынку.\n"
     "Задание: запишите три направления в таблицу: кто за них, чего хотят, к чему ведут?",
     "The lecture:\n"
     "• 25 November 1989, the 18th plenum of the Party Central Committee: I. A. Karimov said, \"To solve all the problems, the "
     "political system must be reformed\".\n"
     "• By the late 1980s, life itself put the move to a market economy on the agenda. Even so, in 1990–1991 the economy went "
     "backwards and living standards fell.\n"
     "• The specialists' view: three directions collided in the USSR: 1) a return to totalitarianism; 2) transformation on the world's "
     "model; 3) democratic forces of a socialist kind. This caused the decline.\n"
     "• Uzbekistan's leaders saw these paths were unfit and began to set their own way to the market.\n"
     "Task: put the three directions in a table: who backed each, what they wanted, where it led.")),

  (L("Tomorqa qarori: 1989 yil 17 avgust", "Решение о приусадебных участках: 17 августа 1989", "The household-plot decision: 17 August 1989"),
   L("Ma'ruza: mustaqillik ostonasida eng og'ir muammo - ishsizlikning tez o'sishi edi, ayniqsa qishloqda. Do'konlarda zarur narsalar "
     "yo'q, oddiy buyumlar uzoq navbatlarda chayqov narxida olinardi.\n"
     "• 1989 yil 17 avgust: \"Qishloqda yashovchi har bir oilani tomorqa bilan ta'minlash, ularga yakka tartibda uy-joy qurish uchun barcha "
     "shart-sharoitlarni yaratib berish haqida\" qaror. Har bir kishiga o'rtacha 25 sotixdan yer, tomorqa maydonlari qariyb 4,5 barobar "
     "ko'payishi ko'zda tutildi.\n"
     "• Natija: 1989 - 1990 yillarda bir yarim milliondan ko'p oilaga qo'shimcha yer, 700 ming oilaga yangi tomorqa berildi.\n"
     "• Xo'jalik rahbarlari jamoa xo'jaliklarining mahsuloti kamayadi deb xavotirda edi - xavotir o'rinsiz chiqdi: 1990 yilda jamoa "
     "xo'jaliklari mahsuloti 1989 yilga nisbatan 103 %, shaxsiy xo'jaliklar mahsuloti 108 % bo'ldi.\n"
     "Savol: nega oilaga yer berish umumiy hosilni kamaytirmadi, balki ko'paytirdi?",
     "Лекция: на пороге независимости самой острой проблемой был быстрый рост безработицы, особенно на селе. В магазинах не было "
     "нужного, простые вещи покупали в долгих очередях по спекулятивным ценам.\n"
     "• 17 августа 1989 года: постановление «Об обеспечении каждой сельской семьи приусадебным участком и создании всех условий для "
     "индивидуального жилищного строительства». Предусматривалось в среднем по 25 соток на человека и увеличение приусадебных земель "
     "почти в 4,5 раза.\n"
     "• Итог: в 1989–1990 годах более полутора миллионов семей получили дополнительную землю, 700 тысяч семей — новые участки.\n"
     "• Руководители хозяйств боялись падения продукции колхозов — опасения не подтвердились: в 1990 году продукция коллективных "
     "хозяйств составила 103 % к 1989 году, личных — 108 %.\n"
     "Вопрос: почему земля для семей не уменьшила, а увеличила общий урожай?",
     "The lecture: on the threshold of independence the sharpest problem was fast-growing unemployment, above all in the villages. "
     "The shops lacked basic goods, and simple things were bought in long queues at black-market prices.\n"
     "• 17 August 1989: the decision \"On providing every rural family with a household plot and creating all conditions for "
     "building their own homes\". It planned about 25 sotkas (a quarter of a hectare) per person and almost 4.5 times more plot "
     "land.\n"
     "• The result: in 1989–1990 over one and a half million families got extra land, and 700,000 families got new plots.\n"
     "• Farm managers feared that collective-farm output would fall; the fear proved groundless: in 1990 collective-farm output was "
     "103 % of 1989, and private plots gave 108 %.\n"
     "Question: why did giving land to families raise total output instead of cutting it?")),

  (L("Ijtimoiy himoya", "Социальная защита", "Social protection"),
   L("Ma'ruza: narxlar oshishi munosabati bilan kam ta'minlanganlar, nogironlar, o'quvchi-talabalar, ko'p bolali oilalarni himoyalash "
     "uchun hukumat maxsus qaror qabul qildi va 16 milliard so'mdan ko'proq mablag' ajratdi. Ishlayotganlarga oyiga 60 so'm, ishsiz "
     "nafaqa oluvchilarga 65 so'm to'landi; bolali oilalar nafaqasi salkam ikki barobar oshdi; bola tug'ilganda bir martalik nafaqa 250 "
     "so'm; onalarga bola parvarishi nafaqasi 70 dan 110 so'mga; talabalar stipendiyasi 120 - 210 so'm. Un, non, makaron narxi oshirilmadi.",
     "Лекция: в связи с ростом цен правительство приняло особое постановление о защите малоимущих, инвалидов, учащихся и студентов, "
     "многодетных семей и выделило более 16 миллиардов рублей. Работающим выплачивали по 60 рублей в месяц, получающим пособие по "
     "безработице — 65; пособия семьям с детьми выросли почти вдвое; единовременное пособие при рождении — 250 рублей; пособие матерям "
     "по уходу за ребёнком — с 70 до 110 рублей; стипендии — 120–210 рублей. Цены на муку, хлеб и макароны не повышались.",
     "The lecture: as prices rose, the government passed a special decision to protect the poor, the disabled, pupils and students, "
     "and large families, and set aside over 16 billion roubles. Working people got 60 roubles a month and those on unemployment "
     "benefit 65; benefits for families with children nearly doubled; the one-off birth grant was 250 roubles; mothers' childcare "
     "benefit rose from 70 to 110 roubles; student grants were 120–210 roubles. Flour, bread and pasta prices were not raised."),
   IMG("y3_himoya", L("Ma'ruza raqamlari: oila hajmiga qarab qo'shimcha mablag'", "Цифры лекции: доплата по размеру семьи",
                      "The lecture's figures: extra money by family size"), per_lang=True)),

  (L("Iqtisodiy mustaqillik konsepsiyasi", "Концепция экономической самостоятельности", "The concept of economic independence"),
   L("Ma'ruza:\n"
     "• \"O'zbekistonning iqtisodiy mustaqilligini shakllantirish konsepsiyasi\" Davlat reja qo'mitasi, Moliya vazirligi, ilmiy "
     "institutlar, viloyatlar va Toshkent shahar ijroiya qo'mitalari bilan birga tayyorlandi.\n"
     "• \"O'zbekiston xalq xo'jaligini sog'lomlashtirish va bozor iqtisodiyotiga o'tishning asosiy prinsiplari\" 1990 yil 17 oktyabrda "
     "umumxalq muhokamasiga e'lon qilindi.\n"
     "• 1990 yil oktyabr oxiri, Oliy Kengash IV sessiyasi: \"chiqish yo'li - respublikaning iqtisodiy mustaqilligi asosida islohotlarni "
     "chuqurlashtirish\".\n"
     "• Ma'ruza: bu so'z Sovet tizimini larzaga keltirdi, chunki u 1) siyosiy tizimni tubdan yangilashni; 2) KPSS boshqaruvini isloh "
     "qilishni; 3) Markaz va respublikalar munosabatini aniqlashtirib, respublikalar vakolatini kengaytirishni talab qilardi; 4) tizim "
     "o'zgarmasa, O'zbekiston SSSR tarkibidan chiqishi mumkinligini ko'rsatardi.\n"
     "Savol: nega \"iqtisodiy mustaqillik\" so'zi siyosiy mustaqillikka olib boradi?",
     "Лекция:\n"
     "• «Концепция формирования экономической самостоятельности Узбекистана» готовилась вместе с Госпланом, Минфином, научными "
     "институтами, облисполкомами и Ташкентским горисполкомом.\n"
     "• «Основные принципы оздоровления народного хозяйства Узбекистана и перехода к рыночной экономике» 17 октября 1990 года "
     "вынесены на всенародное обсуждение.\n"
     "• Конец октября 1990 года, IV сессия Верховного Совета: «выход — в углублении реформ на основе экономической "
     "самостоятельности республики».\n"
     "• Лекция: эти слова потрясли советскую систему, потому что требовали 1) коренного обновления политической системы; 2) реформы "
     "управления КПСС; 3) уточнения отношений Центра и республик и расширения их полномочий; 4) показывали, что без перемен "
     "Узбекистан может выйти из СССР.\n"
     "Вопрос: почему «экономическая самостоятельность» ведёт к политической?",
     "The lecture:\n"
     "• The \"Concept of building Uzbekistan's economic independence\" was prepared with the State Planning Committee, the Ministry of "
     "Finance, research institutes, the regional executive committees and Tashkent's city executive.\n"
     "• \"The basic principles of restoring Uzbekistan's economy and moving to a market economy\" were published for nationwide "
     "discussion on 17 October 1990.\n"
     "• Late October 1990, the 4th session of the Supreme Soviet: \"the way out is to deepen reform on the basis of the republic's "
     "economic independence\".\n"
     "• The lecture: these words shook the Soviet system, because they demanded 1) a deep renewal of the political system; 2) reform of "
     "CPSU rule; 3) clearer relations between the Centre and the republics, with wider powers for the republics; and 4) they showed "
     "that without change Uzbekistan might leave the USSR.\n"
     "Question: why does \"economic independence\" lead to political independence?")),

  (L("Suverenitet sari qadam-baqadam", "Шаг за шагом к суверенитету", "Step by step to sovereignty"),
   L("Ma'ruza: har bir respublika qonunida Ittifoq qonuniga moslik emas, respublika manfaati birinchi o'ringa qo'yildi.\n"
     "• 1989 yil 20 sentyabr, KPSS MK plenumi (Moskva): \"Biz Ittifoq va respublikalarning vazifalarini, burchlarini va o'zaro "
     "majburiyatlarini aniq belgilab qo'yish, respublikalar mustaqilligini har jihatdan mustahkamlash tarafdorimiz\".\n"
     "• 1989 yil 25 noyabr, O'zSSR Oliy Soveti 1990 yil davlat plani: respublikaning o'z-o'zini mablag' bilan ta'minlashga o'tishi va "
     "\"hududiy xo'jalik hisobi\"ning o'z konsepsiyasi.\n"
     "• 1990 yil 23 mart, Kompartiya MQ plenumi: \"Siyosiy sistemani yangilash masalalarini O'zbekistonning iqtisodiy mustaqilligi "
     "muammolaridan ajralgan holda qarash mumkin emas. Bizda bunday mustaqillik uchun shart-sharoit bor\".\n"
     "• 1990 yil 5 iyun, Kompartiya XXII s'ezdi, \"O'tmishdan saboq chiqarib, kelajakka ishonch bilan\" ma'ruzasi: o'tmish saboqlari, "
     "ijtimoiy-iqtisodiy ahvol, ma'naviy-siyosiy barqarorlik, mustaqil iqtisodiyot, siyosiy suverenitet, jamiyatning ma'naviy "
     "sog'lomligi. Unda armiya xizmatiga salbiy munosabat sabablarini bartaraf etish vazifasi ham qo'yildi.",
     "Лекция: в каждом законе республики на первое место ставился не учёт союзного закона, а интерес республики.\n"
     "• 20 сентября 1989 года, пленум ЦК КПСС (Москва): «Мы за то, чтобы чётко определить задачи, обязанности и взаимные обязательства "
     "Союза и республик, всемерно укреплять самостоятельность республик».\n"
     "• 25 ноября 1989 года, Верховный Совет УзССР, госплан на 1990 год: переход республики к самофинансированию и своя концепция "
     "«территориального хозрасчёта».\n"
     "• 23 марта 1990 года, пленум ЦК Компартии: «Вопросы обновления политической системы нельзя рассматривать в отрыве от проблем "
     "экономической самостоятельности Узбекистана. У нас есть условия для такой самостоятельности».\n"
     "• 5 июня 1990 года, XXII съезд Компартии, доклад «Извлекая уроки из прошлого, с уверенностью в будущее»: уроки прошлого, "
     "социально-экономическое положение, духовно-политическая стабильность, самостоятельная экономика, политический суверенитет, "
     "нравственное здоровье общества. Поставлена и задача устранить причины негативного отношения к армейской службе.",
     "The lecture: in each law of the republic, the republic's interest came first, not fitting the Union law.\n"
     "• 20 September 1989, CPSU Central Committee plenum (Moscow): \"We stand for clearly defining the tasks, duties and mutual "
     "obligations of the Union and the republics, and for strengthening the republics' independence in every way\".\n"
     "• 25 November 1989, the Uzbek SSR Supreme Soviet's state plan for 1990: the republic moves to self-financing and its own "
     "concept of \"territorial self-accounting\".\n"
     "• 23 March 1990, Party plenum: \"Renewing the political system cannot be separated from Uzbekistan's economic independence. We "
     "have the conditions for such independence\".\n"
     "• 5 June 1990, the 22nd Party Congress, the report \"Learning from the past, with confidence in the future\": the lessons of the "
     "past, the economy, spiritual and political stability, an independent economy, political sovereignty and society's moral health. "
     "It also set the task of removing the causes of negative attitudes to army service.")),

  (L("Davlat tili, Prezident, Deklaratsiya", "Государственный язык, Президент, Декларация", "State language, President, Declaration"),
   L("Ma'ruza: 1989 yil 21 oktyabrda \"O'zbekiston SSRning Davlat tili haqida\"gi Qonun: \"O'zbekiston SSRning davlat tili o'zbek tilidir\" "
     "(1-modda). 1990 yil 24 martda Oliy Kengash birinchi sessiyasida Prezident lavozimi ta'sis etildi va I. A. Karimov O'zSSR Prezidenti "
     "etib saylandi - SSSR respublikalari ichida birinchi; o'sha vaqtda faqat SSSR Prezidenti lavozimi bor edi. 1990 yil 20 iyunda 12 "
     "bo'limli \"Mustaqillik deklaratsiyasi\" modda-modda muhokama qilinib qabul qilindi.",
     "Лекция: 21 октября 1989 года — Закон «О государственном языке Узбекской ССР»: «Государственным языком Узбекской ССР является "
     "узбекский язык» (статья 1). 24 марта 1990 года на первой сессии Верховного Совета учреждён пост Президента, и И. А. Каримов избран "
     "Президентом УзССР — первым среди республик СССР; тогда существовал лишь пост Президента СССР. 20 июня 1990 года после "
     "постатейного обсуждения принята «Декларация о независимости» из 12 разделов.",
     "The lecture: 21 October 1989, the Law \"On the State Language of the Uzbek SSR\": \"The state language of the Uzbek SSR is "
     "Uzbek\" (article 1). On 24 March 1990, at the first session of the Supreme Soviet, the post of President was created and "
     "I. A. Karimov was elected President of the Uzbek SSR, the first among the Soviet republics; at the time only the USSR had a "
     "President. On 20 June 1990 the 12-section \"Declaration of Independence\" was adopted after an article-by-article debate."),
   IMG("y3_yola", L("Ma'ruza sanalari: 1989 - 1990 yillar", "Даты лекции: 1989–1990 годы", "The lecture's dates: 1989–1990"), per_lang=True)),

  (L("Mustaqillik deklaratsiyasi va davlat ramzlari", "Декларация о независимости и госсимволы",
     "The Declaration of Independence and state symbols"),
   L("Ma'ruza: Deklaratsiya kirish qismida O'zbekistonning davlat qurilishidagi tarixiy tajribasi va har bir millatning o'z taqdirini o'zi "
     "belgilash huquqi ta'kidlandi. Asosiy bandlar:\n"
     "• O'zSSRning demokratik davlat mustaqilligi - respublikaning o'z hududida va barcha tashqi munosabatlarida tanho hokimligi;\n"
     "• davlat chegarasi daxlsiz va xalq muhokamasisiz o'zgartirilmaydi;\n"
     "• davlat hokimiyati hududning barcha qismlari ustidan amalga oshiriladi va unda yashovchi aholiga taalluqli.\n"
     "Davlat ramzlari: Oliy Kengash \"O'zbekistonning davlat ramzlari to'g'risida\" qaror qabul qilib, yangi Konstitutsiya loyihasini "
     "tayyorlovchi komissiyaga yangi bayroq, gerb va madhiya bo'yicha takliflar va nizomlar tayyorlashni, takliflarni matbuotda e'lon "
     "qilib, umumxalq muhokamasini o'tkazishni topshirdi. (O'qituvchi tekshirsin: ma'ruzada qaror sanasi \"1990 yil 15 fevral\" deb "
     "berilgan, lekin u Deklaratsiyaga (20 iyun 1990) tayanadi; sana 1991 yil bo'lishi mumkin.)\n"
     "Savol: nega chegaralar \"xalq muhokamasisiz\" o'zgartirilmasligi muhim?",
     "Лекция: во вводной части Декларации подчёркнуты исторический опыт государственного строительства Узбекистана и право каждой "
     "нации самой определять свою судьбу. Основные положения:\n"
     "• демократическая государственная независимость УзССР — её верховенство на своей территории и во всех внешних отношениях;\n"
     "• государственная граница неприкосновенна и не может быть изменена без обсуждения народом;\n"
     "• государственная власть осуществляется над всеми частями территории и распространяется на проживающее там население.\n"
     "Госсимволы: Верховный Совет принял постановление «О государственных символах Узбекистана» и поручил комиссии по проекту новой "
     "Конституции подготовить предложения и положения о новом флаге, гербе и гимне, опубликовать их в печати и провести всенародное "
     "обсуждение. (Учителю проверить: в лекции дата постановления — «15 февраля 1990 года», но оно опирается на Декларацию (20 июня "
     "1990); вероятно, речь о 1991 годе.)\n"
     "Вопрос: почему важно, что границы нельзя менять «без обсуждения народом»?",
     "The lecture: the Declaration's preamble stressed Uzbekistan's historical experience of statehood and every nation's right to "
     "decide its own fate. Its main points:\n"
     "• the Uzbek SSR's democratic state independence is its sole authority on its own territory and in all its external relations;\n"
     "• the state border is inviolable and cannot be changed without the people's discussion;\n"
     "• state power covers every part of the territory and applies to the people living there.\n"
     "State symbols: the Supreme Soviet passed a decision \"On the state symbols of Uzbekistan\" and told the commission drafting the "
     "new Constitution to prepare proposals and rules for a new flag, coat of arms and anthem, publish them and hold a nationwide "
     "discussion. (For the teacher to check: the lecture dates the decision \"15 February 1990\", but it refers to the Declaration of "
     "20 June 1990; the year may be 1991.)\n"
     "Question: why does it matter that the borders cannot be changed \"without the people's discussion\"?")),

  (L("Tartib va xavfsizlik", "Порядок и безопасность", "Order and security"),
   L("Ma'ruza:\n"
     "• Prezident ko'rsatmasi bilan respublika IIVning mas'ul lavozimlariga malakali mahalliy kadrlar qo'yildi; tizim xalq taqdiriga befarq "
     "bo'lmagan kishilar qo'liga o'tgach, ishda jiddiy ijobiy o'zgarish bo'ldi.\n"
     "• Uyushgan jinoyatchilik, bosqinchilik va avtomashina o'g'irligining payi qirqildi: 1990 - 1991 yillarda bir kunda o'rtacha 154 "
     "avtomashina o'g'irligi rasman qayd etilgan bo'lsa, 1992 yilga kelib bir yil ichida bunga chek qo'yildi. (O'qituvchi tekshirsin: "
     "ma'ruza 154 raqamini sobiq Ittifoq hududiga ham, respublikaga ham taalluqli qilib aytadi.)\n"
     "• Ma'ruza: millatlararo munosabatlarni barqarorlashtirish - o'tish davri uchun xos xususiyat; davlat adolatga tayansa va siyosatida "
     "har bir fuqaro taqdirini millati, irqi va dinidan qat'i nazar qamrab olsa, qadriyatga aylanadi. Natijada mustaqillikning dastlabki "
     "yillarida og'ir siyosiy bo'hronlarning oldi olindi.\n"
     "Savol: nega tartib va xavfsizlik islohotlardan oldin turadi?",
     "Лекция:\n"
     "• По указанию Президента на ответственные посты МВД республики были назначены квалифицированные местные кадры; когда система "
     "перешла в руки людей, неравнодушных к судьбе народа, работа заметно улучшилась.\n"
     "• Пресечены организованная преступность, разбой и угоны автомобилей: если в 1990–1991 годах официально регистрировалось в среднем "
     "154 угона в день, то к 1992 году за один год этому был положен конец. (Учителю проверить: лекция относит цифру 154 и к "
     "территории бывшего Союза, и к республике.)\n"
     "• Лекция: стабилизация межнациональных отношений — черта переходного периода; государство становится ценностью, если опирается "
     "на справедливость и в его политике охвачена судьба каждого гражданина независимо от нации, расы и веры. В итоге в первые годы "
     "независимости удалось предотвратить тяжёлые политические кризисы.\n"
     "Вопрос: почему порядок и безопасность идут раньше реформ?",
     "The lecture:\n"
     "• On the President's instruction, skilled local people were put into the key posts of the republic's Interior Ministry; once "
     "the system passed to people who cared about the people's fate, the work improved markedly.\n"
     "• Organised crime, robbery and car theft were cut off: if in 1990–1991 an average of 154 car thefts a day were officially "
     "recorded, by 1992 this was ended within one year. (For the teacher to check: the lecture applies the figure 154 both to the "
     "former Union and to the republic.)\n"
     "• The lecture: stabilising inter-ethnic relations is a feature of the transition period; the state becomes a value if it rests "
     "on justice and its policy covers every citizen's fate whatever their nation, race or faith. As a result, severe political "
     "crises were avoided in the first years of independence.\n"
     "Question: why do order and security come before reforms?")),

  (L("1991 yil avgust", "Август 1991 года", "August 1991"),
   L("Ma'ruza: 1991 yil 18 avgustda SSSR rahbarlaridan bir guruh - vitse-prezident G. Yanayev, Ministrlar Soveti raisi V. Pavlov, KGB "
     "raisi V. Kryuchkov, mudofaa vaziri D. Yazov, ichki ishlar vaziri B. Pugo va boshqalar - o'zini GKChP deb atab, davlat to'ntarishiga "
     "urindi. Maqsad - totalitar Sovet tuzumini o'zgartirmay saqlab qolish. Urinish barbod bo'ldi. 21 avgust: GKChP qarorlari O'zbekistonda "
     "noqonuniy deb e'lon qilindi. 25 avgust: IIV va DXQ O'zbekiston tasarrufiga olindi, ichki qo'shinlar Prezidentga bo'ysundirildi, "
     "huquq-tartibot organlari va Turkiston harbiy okrugi qismlari partiyadan xoli qilindi. 28 avgust: O'zkompartiya KPSS bilan aloqani "
     "uzdi.",
     "Лекция: 18 августа 1991 года группа руководителей СССР — вице-президент Г. Янаев, председатель Совета Министров В. Павлов, "
     "председатель КГБ В. Крючков, министр обороны Д. Язов, министр внутренних дел Б. Пуго и другие — назвав себя ГКЧП, попыталась "
     "совершить государственный переворот. Цель — сохранить тоталитарный советский строй без изменений. Попытка провалилась. 21 "
     "августа: решения ГКЧП объявлены в Узбекистане незаконными. 25 августа: МВД и КГБ переведены под юрисдикцию Узбекистана, "
     "внутренние войска подчинены Президенту, правоохранительные органы и части Туркестанского военного округа департизированы. 28 "
     "августа: Компартия Узбекистана порвала с КПСС.",
     "The lecture: on 18 August 1991 a group of Soviet leaders (Vice-President G. Yanayev, Prime Minister V. Pavlov, KGB chief "
     "V. Kryuchkov, Defence Minister D. Yazov, Interior Minister B. Pugo and others), calling themselves the GKChP, tried to stage a "
     "coup. Their aim was to keep the totalitarian Soviet system unchanged. The attempt failed. 21 August: the GKChP's decisions were "
     "declared illegal in Uzbekistan. 25 August: the Interior Ministry and the KGB passed to Uzbekistan, the internal troops were put "
     "under the President, and the law-enforcement bodies and the Turkestan Military District units were freed from the Party. 28 "
     "August: the Communist Party of Uzbekistan broke with the CPSU."),
   IMG("y3_yolb", L("Ma'ruza sanalari: 1991 yil", "Даты лекции: 1991 год", "The lecture's dates: 1991"), per_lang=True)),

  (L("31 avgust 1991: mustaqillik qonuni", "31 августа 1991: закон о независимости", "31 August 1991: the independence law"),
   L("Ma'ruza:\n"
     "• 1991 yil 26 avgust: Oliy Sovet davlat mustaqilligi to'g'risida qonun loyihasini tayyorlash va 31 avgustda sessiya chaqirishga qaror "
     "qildi.\n"
     "• 1991 yil 31 avgust: \"O'zbekiston Respublikasining Davlat mustaqilligi asoslari to'g'risida\"gi Qonun qabul qilindi. U \"Mustaqillik "
     "deklaratsiyasi\" va Davlat mustaqilligi to'g'risidagi Bayonotga asoslandi.\n"
     "• 1-modda: O'zbekiston Respublikasi o'z tarkibidagi Qoraqalpog'iston Respublikasi bilan birga mustaqil, demokratik davlatdir.\n"
     "• 2-modda: \"O'zbekiston Respublikasining xalqi suverendir va u respublikada davlat hokimiyatining birdan-bir sohibidir, u o'z "
     "hokimiyatini ham bevosita, ham vakillik idoralari tizimi orqali amalga oshiradi\".\n"
     "• 1 sentyabr - \"O'zbekiston Respublikasining mustaqilligi kuni\" umumxalq bayrami deb e'lon qilindi.\n"
     "Topshiriq: 2-moddani o'z so'zlaringiz bilan tushuntiring: xalq hokimiyatni \"bevosita\" qanday amalga oshiradi? (Misol: referendum, "
     "saylov.)",
     "Лекция:\n"
     "• 26 августа 1991 года Верховный Совет решил подготовить проект закона о государственной независимости и созвать сессию 31 "
     "августа.\n"
     "• 31 августа 1991 года принят Закон «Об основах государственной независимости Республики Узбекистан». Он основан на «Декларации "
     "о независимости» и Заявлении о государственной независимости.\n"
     "• Статья 1: Республика Узбекистан вместе с входящей в её состав Республикой Каракалпакстан — независимое демократическое "
     "государство.\n"
     "• Статья 2: «Народ Республики Узбекистан суверенен и является единственным источником государственной власти в республике; он "
     "осуществляет власть как непосредственно, так и через систему представительных органов».\n"
     "• 1 сентября объявлен всенародным праздником — «Днём независимости Республики Узбекистан».\n"
     "Задание: объясните статью 2 своими словами: как народ осуществляет власть «непосредственно»? (Пример: референдум, выборы.)",
     "The lecture:\n"
     "• 26 August 1991: the Supreme Soviet decided to draft a law on state independence and to call a session on 31 August.\n"
     "• 31 August 1991: the Law \"On the Foundations of the State Independence of the Republic of Uzbekistan\" was passed. It rested "
     "on the \"Declaration of Independence\" and the Statement on State Independence.\n"
     "• Article 1: the Republic of Uzbekistan, together with the Republic of Karakalpakstan within it, is an independent democratic "
     "state.\n"
     "• Article 2: \"The people of the Republic of Uzbekistan are sovereign and the sole holder of state power in the republic; they "
     "exercise power both directly and through a system of representative bodies\".\n"
     "• 1 September was declared a national holiday, \"Independence Day of the Republic of Uzbekistan\".\n"
     "Task: explain article 2 in your own words: how do the people exercise power \"directly\"? (For example: a referendum, "
     "elections.)")),

  (L("Mustahkamlash uchun savol va topshiriqlar", "Вопросы и задания для закрепления", "Review questions and tasks"),
   L("• 80-yillar inqirozining asosiy belgilarini ayting.\n"
     "• \"Paxta ishi\" qanday qilib \"o'zbek ishi\"ga aylantirildi va uning oqibati nima bo'ldi?\n"
     "• 1989 yil 23 - 24 iyunda nima bo'ldi?\n"
     "• SSSRda qaysi uch yo'nalish to'qnashgan edi?\n"
     "• 1989 yil 17 avgustdagi tomorqa qarorining raqamlari va natijasini ayting.\n"
     "• Iqtisodiy mustaqillik konsepsiyasi nega Markazni xavotirga soldi? To'rt sababni ayting.\n"
     "• Davlat tili qonuni, Prezident lavozimi va Mustaqillik deklaratsiyasi sanalarini tartib bilan yozing.\n"
     "• GKChP kimlar edi va O'zbekiston 1991 yil avgustda qanday javob berdi?\n"
     "• 1991 yil 31 avgustdagi qonunning 1- va 2-moddalarini tushuntiring.",
     "• Назовите главные признаки кризиса 80-х.\n"
     "• Как «хлопковое дело» превратили в «узбекское дело» и к чему это привело?\n"
     "• Что произошло 23–24 июня 1989 года?\n"
     "• Какие три направления столкнулись в СССР?\n"
     "• Назовите цифры и итоги постановления о приусадебных участках от 17 августа 1989 года.\n"
     "• Почему концепция экономической самостоятельности встревожила Центр? Назовите четыре причины.\n"
     "• Запишите по порядку даты закона о государственном языке, поста Президента и Декларации о независимости.\n"
     "• Кто входил в ГКЧП и как ответил Узбекистан в августе 1991 года?\n"
     "• Объясните статьи 1 и 2 закона от 31 августа 1991 года.",
     "• Name the main signs of the 1980s crisis.\n"
     "• How was the \"cotton affair\" turned into the \"Uzbek affair\", and what did it lead to?\n"
     "• What happened on 23–24 June 1989?\n"
     "• Which three directions collided in the USSR?\n"
     "• Give the figures and results of the household-plot decision of 17 August 1989.\n"
     "• Why did the concept of economic independence alarm the Centre? Give four reasons.\n"
     "• Write in order the dates of the state language law, the post of President and the Declaration of Independence.\n"
     "• Who were the GKChP, and how did Uzbekistan respond in August 1991?\n"
     "• Explain articles 1 and 2 of the law of 31 August 1991.")),
]
