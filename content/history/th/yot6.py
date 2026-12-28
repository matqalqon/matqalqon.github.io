# Yangi O'zbekiston tarixi, 6-mavzu: lecture "6-mavzu: O'zbekiston Respublikasida ijtimoiy-iqtisodiy sohadagi islohotlar". The figures
# are the lecture's (most stop at 2004). The charts are drawn by tools/history/charts.py (y6_xususiy, y6_biznes, y6_qishloq, y6_don, y6_avto).
from content.history.base import L, IMG

TH = [
  (L("Dars rejasi (80 daqiqa)", "План занятия (80 минут)", "Class plan (80 minutes)"),
   L("Mavzu: O'zbekiston Respublikasida ijtimoiy-iqtisodiy sohadagi islohotlar.\n"
     "• 1-savol (25 daqiqa): bozor iqtisodiyotiga o'tish yo'li va xususiylashtirish; kichik biznes; agrar islohotlar.\n"
     "• 2-savol (20 daqiqa): bozor infratuzilmasi, narxlar, bandlik, milliy valyuta, investitsiyalar.\n"
     "• 3-savol (20 daqiqa): yoqilg'i va don mustaqilligi, mashinasozlik, gaz-kimyo va yengil sanoat; ijtimoiy hayot.\n"
     "• Animatsiya va test (15 daqiqa).\n"
     "(O'qituvchi: ma'ruza raqamlari asosan 2004 yilgacha; bugungi raqamlarni Statistika agentligidan qo'shing.)",
     "Тема: реформы в социально-экономической сфере Республики Узбекистан.\n"
     "• Вопрос 1 (25 минут): путь к рынку и приватизация; малый бизнес; аграрные реформы.\n"
     "• Вопрос 2 (20 минут): рыночная инфраструктура, цены, занятость, национальная валюта, инвестиции.\n"
     "• Вопрос 3 (20 минут): топливная и зерновая независимость, машиностроение, газохимия и лёгкая промышленность; социальная жизнь.\n"
     "• Анимация и тест (15 минут).\n"
     "(Учителю: цифры лекции в основном до 2004 года; нынешние добавьте из Агентства статистики.)",
     "Topic: the social and economic reforms of the Republic of Uzbekistan.\n"
     "• Question 1 (25 minutes): the road to a market and privatisation; small business; farm reform.\n"
     "• Question 2 (20 minutes): market infrastructure, prices, jobs, the national currency, investment.\n"
     "• Question 3 (20 minutes): fuel and grain independence, machine building, gas chemistry and light industry; social life.\n"
     "• Animation and test (15 minutes).\n"
     "(For the teacher: the lecture's figures mostly stop at 2004; add today's from the Statistics Agency.)")),

  (L("Mustabid tuzumdan qolgan meros", "Наследие командной системы", "What the Soviet system left"),
   L("Ma'ruza: birinchi Prezident so'zi bilan, o'sha paytda O'zbekiston \"bir yoqlama iqtisodiyotga - markazga butunlay qaram, izdan "
     "chiqqan iqtisodiyotga ega bo'lgan yarim mustamlaka mamlakat qatoriga aylangan edi\". Mustaqillik xalqqa yer, yer osti boyliklari, suv, "
     "o'simlik va hayvonot dunyosi va boshqa tabiiy zaxiralarga to'la egalik huquqini berdi; barcha mulk va korxonalar O'zbekiston "
     "tasarrufiga olindi; o'z iqtisodiy yo'lini o'zi belgilash erkinligi qo'lga kiritildi.\n"
     "• Dastlabki yillarda sanoat va qishloq xo'jaligi ishlab chiqarishi pasaydi: korxonalar boshqa respublikalardan keladigan uskuna va "
     "butlovchi qismlarga to'la qaram edi; Ittifoq parchalangach aloqalar uzildi, ko'p korxonalar to'xtab qoldi.\n"
     "• 90-yillar boshida chetdan 6 mln tonnaga yaqin neft mahsuloti keltirilar, buning uchun 600 ming tonna paxta tolasi berilardi.\n"
     "Savol: \"bir yoqlama iqtisodiyot\" deganda nimani tushunasiz? Paxta misolida tushuntiring.",
     "Лекция: по словам первого Президента, тогда Узбекистан «превратился в полуколониальную страну с однобокой, полностью зависимой от "
     "центра, расстроенной экономикой». Независимость дала народу полное право на землю, недра, воды, растительный и животный мир и "
     "другие природные ресурсы; вся собственность и предприятия перешли под юрисдикцию Узбекистана; обретена свобода самому выбирать "
     "экономический путь.\n"
     "• В первые годы производство в промышленности и сельском хозяйстве упало: предприятия полностью зависели от оборудования и "
     "комплектующих из других республик; после распада Союза связи оборвались, многие предприятия встали.\n"
     "• В начале 90-х из-за рубежа ввозили около 6 млн тонн нефтепродуктов, отдавая за них 600 тыс. тонн хлопкового волокна.\n"
     "Вопрос: что значит «однобокая экономика»? Объясните на примере хлопка.",
     "The lecture: in the first President's words, Uzbekistan then \"had become a semi-colonial country with a one-sided, disordered "
     "economy wholly dependent on the centre\". Independence gave the people full ownership of the land, minerals, water, plant and "
     "animal life and other natural resources; all property and enterprises passed to Uzbekistan; the country won the freedom to choose "
     "its own economic road.\n"
     "• In the first years industrial and farm output fell: enterprises depended wholly on machines and parts from other republics; when "
     "the Union broke up the links were cut and many plants stopped.\n"
     "• In the early 1990s about 6 million tonnes of oil products were imported, paid for with 600,000 tonnes of cotton fibre.\n"
     "Question: what does a \"one-sided economy\" mean? Explain with the example of cotton.")),

  (L("Bozorga o'tishning o'z yo'li", "Свой путь к рынку", "Our own road to a market"),
   L("Ma'ruza: yo'lning asosiy qoidalari I. Karimovning \"O'zbekiston - bozor munosabatlariga o'tishning o'ziga xos yo'li\" asarida "
     "berildi (besh tamoyil, 4-mavzu). Birinchidan, xalqaro tajriba asos qilib olindi; ikkinchidan, xo'jalik imkoniyatlari va eski "
     "tuzumdan qolgan muammolar hisobga olindi. Maqsad - ijtimoiy yo'naltirilgan bozor iqtisodiyoti. Strategik maqsadlar:\n"
     "• kishilar hayoti va faoliyati uchun zarur shart-sharoitni ta'minlaydigan iqtisodiy tizim;\n"
     "• ko'p ukladli iqtisodiyot;\n"
     "• xususiy mulkni davlat himoyasi;\n"
     "• korxona va fuqarolarga keng iqtisodiy erkinlik;\n"
     "• chuqur tarkibiy o'zgarishlar va raqobatbardosh mahsulot;\n"
     "• jahon iqtisodiy tizimiga qo'shilish;\n"
     "• yangicha iqtisodiy fikrlash.\n"
     "Topshiriq: \"ko'p ukladli iqtisodiyot\" atamasini o'z so'zingiz bilan tushuntiring va uchta mulk shaklini ayting.",
     "Лекция: главные положения пути изложены в работе И. Каримова «Узбекистан — свой путь перехода к рыночным отношениям» (перевод названия) (пять "
     "принципов, тема 4). Во-первых, за основу взят мировой опыт; во-вторых, учтены возможности хозяйства и проблемы, оставшиеся от "
     "старого строя. Цель — социально ориентированная рыночная экономика. Стратегические цели:\n"
     "• экономическая система, обеспечивающая условия для жизни и деятельности людей;\n"
     "• многоукладная экономика;\n"
     "• государственная защита частной собственности;\n"
     "• широкая экономическая свобода предприятиям и гражданам;\n"
     "• глубокие структурные изменения и конкурентоспособная продукция;\n"
     "• вхождение в мировую экономическую систему;\n"
     "• новое экономическое мышление.\n"
     "Задание: объясните своими словами термин «многоукладная экономика» и назовите три формы собственности.",
     "The lecture: the main rules of the road were set out in I. Karimov's work \"Uzbekistan: its own road to market relations\" (the "
     "five principles, topic 4). First, world experience was taken as the base; second, the economy's means and the problems left by "
     "the old system were taken into account. The aim was a socially oriented market economy. The strategic goals:\n"
     "• an economic system that gives people what they need to live and work;\n"
     "• an economy with many forms of ownership;\n"
     "• state protection of private property;\n"
     "• wide economic freedom for firms and citizens;\n"
     "• deep structural change and competitive products;\n"
     "• joining the world economy;\n"
     "• new economic thinking.\n"
     "Task: explain \"an economy with many forms of ownership\" in your own words and name three forms of ownership.")),

  (L("Islohotlarning huquqiy asosi", "Правовая основа реформ", "The legal base of reform"),
   L("Ma'ruza: iqtisodiy sohada 100 dan ortiq qonun qabul qilindi. Ular uch yo'nalishda:\n"
     "• 1) mulkchilik va ko'p ukladli iqtisodiyot: mulkchilik, davlat tasarrufidan chiqarish va xususiylashtirish, ijara, davlat uy-joy "
     "fondini xususiylashtirish to'g'risidagi qonunlar;\n"
     "• 2) xo'jalik yuritish va bozor infratuzilmasi: tadbirkorlik, korxonalar, fermer, dehqon va shirkat xo'jaliklari; banklar, pul "
     "tizimi, sug'urta, birjalar, qimmatli qog'ozlar; soliq tizimi, monopoliyani cheklash, bankrotlik; Xo'jalik protsessual kodeksi, xo'jalik "
     "sudi;\n"
     "• 3) tashqi iqtisodiy faoliyat: tashqi iqtisodiy faoliyat, chet el investitsiyalari, xalqaro shartnomalar to'g'risidagi qonunlar.\n"
     "Savol: nega bozor iqtisodiyotiga o'tishda avval qonunlar kerak bo'ladi? 4-mavzudagi uchinchi tamoyilni eslang.",
     "Лекция: в экономической сфере принято более 100 законов. Они идут в трёх направлениях:\n"
     "• 1) собственность и многоукладная экономика: законы о собственности, о разгосударствлении и приватизации, об аренде, о "
     "приватизации государственного жилищного фонда;\n"
     "• 2) хозяйствование и рыночная инфраструктура: о предпринимательстве, предприятиях, фермерских, дехканских и ширкатных хозяйствах; о "
     "банках, денежной системе, страховании, биржах, ценных бумагах; налоговая система, ограничение монополий, банкротство; "
     "Хозяйственный процессуальный кодекс, хозяйственный суд;\n"
     "• 3) внешнеэкономическая деятельность: законы о внешнеэкономической деятельности, иностранных инвестициях, международных "
     "договорах.\n"
     "Вопрос: почему при переходе к рынку сначала нужны законы? Вспомните третий принцип из темы 4.",
     "The lecture: more than 100 economic laws were passed, in three groups:\n"
     "• 1) ownership and many forms of property: laws on ownership, on denationalisation and privatisation, on leasing, on privatising "
     "state housing;\n"
     "• 2) running the economy and market infrastructure: on enterprise, firms, private, dehqon and shirkat farms; on banks, money, "
     "insurance, exchanges and securities; taxes, limits on monopoly, bankruptcy; the Economic Procedure Code and the economic courts;\n"
     "• 3) foreign economic activity: laws on foreign trade, foreign investment and international treaties.\n"
     "Question: why does the move to a market need laws first? Recall the third principle of topic 4.")),

  (L("Xususiylashtirish", "Приватизация", "Privatisation"),
   L("Ma'ruza: 1991 yil 18 noyabrdagi davlat tasarrufidan chiqarish va xususiylashtirish to'g'risidagi qonun asosida 20 dan ortiq dastur "
     "tuzildi. Avval uy-joy, savdo, mahalliy sanoat va xizmat korxonalari xususiylashtirildi - \"kichik xususiylashtirish\", 1994 yilda "
     "tugadi. Bir milliondan ortiq kvartira (davlat uy-joy fondining 95 % dan ortig'i) fuqarolar mulkiga o'tdi; har 3 kvartiradan biri "
     "imtiyozli yoki bepul berildi: urush faxriylari, o'qituvchilar, shifokorlar, olimlar va ijodkorlarga bepul. 1994 yil 21 yanvar va 16 mart "
     "farmonlaridan keyin o'rta va yirik korxonalar aksiyadorlik jamiyatlariga aylana boshladi; kim oshdi savdolari va tanlovlar o'tkazildi. "
     "2004 yil boshida 1800 aksiyadorlik jamiyati bor edi, 1,2 mln dan ortiq fuqaro aksiyador bo'ldi.",
     "Лекция: на основе закона о разгосударствлении и приватизации от 18 ноября 1991 года составлено более 20 программ. Сначала "
     "приватизировали жильё, торговлю, местную промышленность и сферу услуг — «малая приватизация», завершена в 1994 году. Более миллиона "
     "квартир (свыше 95 % государственного жилфонда) стали собственностью граждан; каждая третья передана на льготных условиях или "
     "бесплатно: ветеранам войны, учителям, медикам, учёным и творческой интеллигенции — бесплатно. После указов 21 января и 16 марта 1994 "
     "года средние и крупные предприятия стали преобразовывать в акционерные общества; проводились аукционы и конкурсы. В начале 2004 "
     "года было 1800 акционерных обществ, акционерами стали более 1,2 млн граждан.",
     "The lecture: under the law on denationalisation and privatisation of 18 November 1991 more than 20 programmes were drawn up. "
     "First housing, shops, local industry and services were privatised, the \"small privatisation\", finished in 1994. Over a million "
     "flats (more than 95 % of state housing) became citizens' property; one in three was given on easy terms or free, and war "
     "veterans, teachers, doctors, scientists and artists got theirs free. After the decrees of 21 January and 16 March 1994 medium and "
     "large firms began to become joint-stock companies, with auctions and tenders. In early 2004 there were 1,800 joint-stock "
     "companies and over 1.2 million citizens held shares."),
   IMG("y6_xususiy", L("1994 yil oxirigacha: 54 mingga yaqin obyekt", "До конца 1994 года: около 54 тыс. объектов", "By the end of 1994: "
                       "about 54,000 objects"), per_lang=True)),

  (L("Kichik va o'rta biznes", "Малый и средний бизнес", "Small and medium business"),
   L("Ma'ruza: tadbirkorlikni rivojlantirish fondi va kichik va o'rta biznesga ko'maklashish fondi tuzildi. Germaniya texnik hamkorlik "
     "jamiyati qo'llab-quvvatlash markazini, Yevropa hamjamiyati komissiyasi amaliy aloqalar markazini ochdi; Markaziy Osiyodagi Amerika "
     "tadbirkorlik fondi va Britaniya investitsiya fondi maslahat berdi. Faqat 1999 yilda Yevropa tiklanish va taraqqiyot banki, Osiyo "
     "taraqqiyot banki va Germaniya tiklanish bankidan 200 mln dollardan ortiq kredit jalb qilindi. 2004 yilda 39,1 ming kichik korxona "
     "ishladi, shu yilning o'zida 425 ming ish o'rni yaratildi; 2004 yil 1 oktyabrda sektorda 6,1 mln kishi (bandlarning 61,5 %) ishladi.",
     "Лекция: созданы Фонд развития предпринимательства и Фонд содействия малому и среднему бизнесу. Германское общество технического "
     "сотрудничества открыло центр поддержки, комиссия Европейского сообщества — центр деловых связей; консультировали Американский фонд "
     "предпринимательства в Центральной Азии и британский инвестиционный фонд. Только в 1999 году привлечено более 200 млн долларов "
     "кредитов ЕБРР, Азиатского банка развития и германского банка KfW. В 2004 году работали 39,1 тыс. малых предприятий, за один этот "
     "год создано 425 тыс. рабочих мест; на 1 октября 2004 года в секторе работали 6,1 млн человек (61,5 % занятых).",
     "The lecture: a Fund for the Development of Entrepreneurship and a Fund for Small and Medium Business were set up. The German "
     "technical cooperation agency opened a support centre and the European Community's commission a business-links centre; the "
     "Central Asian-American Enterprise Fund and a British investment fund gave advice. In 1999 alone over 200 million dollars of loans "
     "came from the EBRD, the Asian Development Bank and Germany's KfW. In 2004, 39,100 small firms worked and 425,000 jobs were created "
     "that year; on 1 October 2004 the sector employed 6.1 million people (61.5 % of all jobs)."),
   IMG("y6_biznes", L("Kichik biznesning yalpi ichki mahsulotdagi ulushi", "Доля малого бизнеса в ВВП", "Small business's share of GDP"),
       per_lang=True)),

  (L("Agrar islohotlar", "Аграрные реформы", "Farm reform"),
   L("Ma'ruza: agrar islohotlarga ustuvorlik berildi: aholining 62 % i qishloqda yashaydi, qishloq xo'jaligida YaIMning 30 % i va valyuta "
     "tushumining 55 % i shakllanadi. Bugun qishloq xo'jaligida nodavlat sektor ulushi 100 %.\n"
     "• Tomorqa uchun yana 550 ming gektar sug'oriladigan yer berildi; jami 700 ming gektarga yetdi, 9 mln dan ortiq kishi undan "
     "foydalanadi.\n"
     "• Sovxoz va kolxozlar avval jamoa xo'jaliklariga aylantirildi, lekin ular o'zini oqlamadi; so'ng mulk paylari asosida shirkatlarga "
     "aylantirildi: 1999 yilda 898, 2000 yilda 856; 2002 yil 1 yanvarda 1900 shirkat, 1,4 mln a'zo; shirkatda paychilik asosidagi oilaviy "
     "pudrat keng qo'llanildi.\n"
     "• 2004 yilda 85,5 mingdan ortiq fermer xo'jaligi: don, kartoshka, sabzavot-poliz, go'sht, sut, tuxumni yetishtiruvchi asosiy "
     "xo'jaliklarga aylanmoqda.\n"
     "Savol: nega jamoa xo'jaliklari \"o'zini oqlamadi\"? Mulk egasi bo'lish mehnatga qanday ta'sir qiladi?",
     "Лекция: аграрным реформам дан приоритет: 62 % населения живёт в селе, сельское хозяйство даёт 30 % ВВП и 55 % валютной выручки. "
     "Сегодня доля негосударственного сектора в сельском хозяйстве — 100 %.\n"
     "• Под приусадебные участки выделено ещё 550 тыс. га орошаемых земель; всего 700 тыс. га, ими пользуются более 9 млн человек.\n"
     "• Совхозы и колхозы сначала стали коллективными хозяйствами, но себя не оправдали; затем на основе имущественных паёв — ширкатами: "
     "в 1999 году 898, в 2000 — 856; на 1 января 2002 года 1900 ширкатов, 1,4 млн членов; в ширкатах широко применялся семейный подряд "
     "на паевой основе.\n"
     "• В 2004 году — более 85,5 тыс. фермерских хозяйств: они становятся главными производителями зерна, картофеля, овощей, мяса, молока, "
     "яиц.\n"
     "Вопрос: почему коллективные хозяйства «себя не оправдали»? Как собственность влияет на отношение к труду?",
     "The lecture: farm reform came first: 62 % of the people live in villages, and farming gives 30 % of GDP and 55 % of foreign "
     "currency earnings. Today the non-state sector holds 100 % of farming.\n"
     "• Another 550,000 hectares of irrigated land were given for household plots, 700,000 in all, used by over 9 million people.\n"
     "• State and collective farms first became collective enterprises, which did not work well; then, on property shares, they became "
     "shirkats: 898 in 1999 and 856 in 2000; on 1 January 2002 there were 1,900 shirkats with 1.4 million members, widely using family "
     "contracts on a share basis.\n"
     "• In 2004 there were over 85,500 private farms, becoming the main growers of grain, potatoes, vegetables, meat, milk and eggs.\n"
     "Question: why did the collective enterprises \"not work well\"? How does owning property change the way people work?")),

  (L("Dehqon xo'jaliklari", "Дехканские хозяйства", "Dehqon farms"),
   L("Ma'ruza: qishloqdagi shaxsiy yordamchi xo'jaliklar dehqon xo'jaliklari sifatida qayta shakllandi. Dehqon xo'jaligi - oilaviy mayda "
     "tovar xo'jaligi; tomorqa yer uchastkasi oila boshlig'iga umrbod meros qilib beriladi, mahsulot oila a'zolarining mehnati bilan "
     "yetishtiriladi va sotiladi. 2003 yilda 3,5 mln dan ortiq dehqon xo'jaligi go'shtning 93,7 %, sutning 95,9 %, kartoshkaning 90 %, "
     "sabzavot-polizning 70,3 %, tuxumning 53,5 % ini berdi. Ma'ruza: dehqon va fermer yerning va o'z mahsulotining haqiqiy egasiga "
     "aylanmoqda.",
     "Лекция: личные подсобные хозяйства на селе стали дехканскими хозяйствами. Дехканское хозяйство — семейное мелкотоварное; "
     "приусадебный участок передаётся главе семьи в пожизненное наследуемое владение, продукция выращивается и продаётся трудом членов "
     "семьи. В 2003 году более 3,5 млн дехканских хозяйств дали 93,7 % мяса, 95,9 % молока, 90 % картофеля, 70,3 % овощей и бахчевых, "
     "53,5 % яиц. Лекция: дехканин и фермер становятся настоящими хозяевами земли и своей продукции.",
     "The lecture: the private household plots in the villages became dehqon farms. A dehqon farm is a small family farm; the plot is "
     "given to the head of the family for life, to pass on, and the family grows and sells the produce by its own work. In 2003 over 3.5 "
     "million dehqon farms gave 93.7 % of the meat, 95.9 % of the milk, 90 % of the potatoes, 70.3 % of the vegetables and melons and "
     "53.5 % of the eggs. The lecture: farmers are becoming the true owners of the land and of what they grow."),
   IMG("y6_qishloq", L("2003 yil: kim qancha yetishtirdi", "2003 год: кто сколько произвёл", "2003: who grew how much"), per_lang=True)),

  (L("Narxlar, raqobat, bandlik", "Цены, конкуренция, занятость", "Prices, competition, jobs"),
   L("Ma'ruza:\n"
     "• Narxlar islohotning birinchi bosqichidayoq erkinlashtirildi va bu ijtimoiy larzasiz o'tdi: kompensatsiya jamg'armalari, bolalar "
     "nafaqasi tuzildi; eng kam ish haqi, pensiya, nafaqa va stipendiyalar muntazam oshirildi.\n"
     "• 1992 yil avgustda \"Monopol faoliyatni cheklash to'g'risida\"gi qonun kuchga kirdi; Moliya vazirligi tizimidagi Antimonopol va "
     "narx siyosati bosh boshqarmasi monopol korxonalar narxini tartibga soladi.\n"
     "• Bozorda ishsizlik xavfi: har bir tumanda mehnat birjasi (jami 225 dan ortiq) tuzildi; ishsizlarni ro'yxatga olish, qayta o'qitish va "
     "nafaqa yo'lga qo'yildi.\n"
     "• Yangi ish o'rinlari: 1993 yilda 185,1 ming, 1998 yilda 345,9 ming (1,8 marta ko'p); faqat kichik biznes hisobiga 2000 yilda 192,5 ming, "
     "2004 yilda 425 mingdan ortiq. 2003 yil 1 yanvarda bandlarning 76,6 % i nodavlat sektorda edi.\n"
     "Savol: nega narxlarni erkinlashtirish ijtimoiy himoyasiz xavfli? 3-mavzudagi chorani eslang.",
     "Лекция:\n"
     "• Цены освобождены уже на первом этапе реформ, и это прошло без социальных потрясений: созданы компенсационные фонды, пособия на "
     "детей; минимальная зарплата, пенсии, пособия и стипендии регулярно повышались.\n"
     "• В августе 1992 года вступил в силу закон «Об ограничении монополистической деятельности»; Главное управление по антимонопольной и "
     "ценовой политике Минфина регулирует цены монополистов.\n"
     "• Угроза безработицы при рынке: в каждом районе создана биржа труда (всего более 225); налажены учёт безработных, "
     "переподготовка и пособия.\n"
     "• Новые рабочие места: в 1993 году 185,1 тыс., в 1998 — 345,9 тыс. (в 1,8 раза больше); только за счёт малого бизнеса в 2000 году "
     "192,5 тыс., в 2004 — более 425 тыс. На 1 января 2003 года 76,6 % занятых работали в негосударственном секторе.\n"
     "Вопрос: почему освобождение цен опасно без социальной защиты? Вспомните меры из темы 3.",
     "The lecture:\n"
     "• Prices were freed in the first stage of reform, without social upheaval: compensation funds and child benefits were set up; the "
     "minimum wage, pensions, benefits and student grants were raised regularly.\n"
     "• In August 1992 the Law \"On Limiting Monopoly Activity\" came into force; the Finance Ministry's Chief Department for "
     "Anti-Monopoly and Price Policy regulates monopolists' prices.\n"
     "• The risk of unemployment in a market: a labour exchange was set up in every district (over 225 in all), with registration, "
     "retraining and benefits for the unemployed.\n"
     "• New jobs: 185,100 in 1993 and 345,900 in 1998 (1.8 times more); from small business alone 192,500 in 2000 and over 425,000 in "
     "2004. On 1 January 2003, 76.6 % of jobs were in the non-state sector.\n"
     "Question: why is freeing prices dangerous without social protection? Recall the measures in topic 3.")),

  (L("Bozor infratuzilmasi va so'm", "Рыночная инфраструктура и сум", "Market infrastructure and the som"),
   L("Ma'ruza:\n"
     "• Infratuzilma: transport, aloqa, suv, energiya, yo'l va ombor xo'jaligi; 58 tovar-xomashyo birjasi, 24 biznes-inkubator, 496 auditorlik "
     "va konsalting firmasi, savdo uylari, auksionlar, reklama firmalari.\n"
     "• Bank-moliya tizimi: 2002 yilda 37 bank, shundan 13 tasi xususiy; 17 bank dunyoning nufuzli banklari bilan korrespondentlik "
     "aloqasida. \"Kafolat\", \"Agrosug'urta\", \"O'zbekinvest\" sug'urta kompaniyalari, xususiy va qo'shma sug'urta kompaniyalari.\n"
     "• 1994 yil 1 iyuldan milliy valyuta - so'm muomalaga kiritildi: \"o'z milliy valyutasiga ega bo'lmagan davlat chinakam mustaqil bo'la "
     "olmaydi\". 2003 yil 15 oktyabrdan so'm qisman konvertatsiyalanadigan valyuta maqomini oldi.\n"
     "• 2004 yil boshida nodavlat sektor ulushi 90,2 %, davlat korxonalari 9,2 %. (O'qituvchi: ma'ruzadagi bu ikki raqam yig'indisi 99,4 %.)\n"
     "Topshiriq: so'mning bugungi banknotlarida kimlar va qaysi binolar tasvirlangan? Birini tanlab gapirib bering.",
     "Лекция:\n"
     "• Инфраструктура: транспорт, связь, водо- и энергоснабжение, дорожное и складское хозяйство; 58 товарно-сырьевых бирж, 24 "
     "бизнес-инкубатора, 496 аудиторских и консалтинговых фирм, торговые дома, аукционы, рекламные фирмы.\n"
     "• Банковско-финансовая система: в 2002 году 37 банков, из них 13 частных; 17 банков имеют корреспондентские связи с ведущими "
     "банками мира. Страховые компании «Кафолат», «Агросугурта», «Узбекинвест», частные и совместные страховщики.\n"
     "• С 1 июля 1994 года в обращение введена национальная валюта — сум: «государство без своей национальной валюты не может быть "
     "подлинно независимым». С 15 октября 2003 года сум получил статус частично конвертируемой валюты.\n"
     "• В начале 2004 года доля негосударственного сектора — 90,2 %, государственных предприятий — 9,2 %. (Учителю: в сумме у лекции "
     "99,4 %.)\n"
     "Задание: кто и какие здания изображены на сегодняшних банкнотах сума? Выберите одну и расскажите.",
     "The lecture:\n"
     "• Infrastructure: transport, communications, water, energy, roads and storage; 58 commodity exchanges, 24 business incubators, 496 "
     "audit and consulting firms, trading houses, auctions and advertising firms.\n"
     "• Banking and finance: in 2002 there were 37 banks, 13 of them private; 17 had correspondent links with leading world banks. The "
     "insurers \"Kafolat\", \"Agrosug'urta\" and \"O'zbekinvest\", with private and joint insurers.\n"
     "• From 1 July 1994 the national currency, the som, came into circulation: \"a state without its own national currency cannot be "
     "truly independent\". From 15 October 2003 the som became partly convertible.\n"
     "• In early 2004 the non-state sector's share was 90.2 % and state firms' 9.2 %. (For the teacher: the lecture's two figures add up "
     "to 99.4 %.)\n"
     "Task: who and which buildings are shown on today's som banknotes? Pick one and talk about it.")),

  (L("Investitsiyalar", "Инвестиции", "Investment"),
   L("Ma'ruza:\n"
     "• Makroiqtisodiyotni barqarorlashtirish uchun tarkibiy o'zgarishlar va raqobatbardosh tovar chiqaradigan korxonalar qurish yo'li "
     "tanlandi; mablag' davlat byudjeti va aholi jamg'armalaridan ajratildi.\n"
     "• 1991-2002 yillarda iqtisodiyotga jami 28,4 mlrd dollar investitsiya jalb qilindi; shundan chet el investitsiyasi 14 mlrd dollar.\n"
     "• \"Chet el investitsiyalari to'g'risida\" va \"Chet ellik investorlar huquqlarining kafolatlari va ularni himoya qilish choralari "
     "to'g'risida\"gi qonunlar qabul qilindi.\n"
     "• Shakllar: to'g'ridan-to'g'ri investitsiya, davlat qarzlari, xalqaro moliya tashkilotlari va qarz beruvchi mamlakatlarning kreditlari.\n"
     "• 1992-1999 yillarda 4,4 mlrd dollar chet el investitsiyasi o'zlashtirildi; faqat 1999 yilda 1 mlrd 324 mln dollar.\n"
     "• 2003 yilda xorijiy investitsiya ishtirokidagi korxonalar 2087 taga yetdi.\n"
     "Savol: chet ellik investor kelishi uchun nima kerak? Qonunlardagi kafolatlardan misol keltiring.",
     "Лекция:\n"
     "• Для макроэкономической стабилизации выбран путь структурных изменений и строительства предприятий, выпускающих "
     "конкурентоспособную продукцию; средства выделялись из госбюджета и сбережений населения.\n"
     "• В 1991-2002 годах в экономику привлечено 28,4 млрд долларов инвестиций, из них иностранных — 14 млрд долларов.\n"
     "• Приняты законы «Об иностранных инвестициях» и «О гарантиях и мерах защиты прав иностранных инвесторов».\n"
     "• Формы: прямые инвестиции, государственные займы, кредиты международных финансовых организаций и стран-кредиторов.\n"
     "• В 1992-1999 годах освоено 4,4 млрд долларов иностранных инвестиций; только в 1999 году — 1 млрд 324 млн долларов.\n"
     "• В 2003 году предприятий с иностранными инвестициями стало 2087.\n"
     "Вопрос: что нужно, чтобы пришёл иностранный инвестор? Приведите пример гарантий из законов.",
     "The lecture:\n"
     "• To steady the economy the country chose structural change and new plants making competitive goods, paid for from the state "
     "budget and people's savings.\n"
     "• In 1991-2002 the economy drew 28.4 billion dollars of investment, 14 billion of it foreign.\n"
     "• The laws \"On Foreign Investment\" and \"On Guarantees and Measures to Protect Foreign Investors' Rights\" were passed.\n"
     "• Forms: direct investment, state borrowing, and loans from international financial bodies and lending countries.\n"
     "• In 1992-1999, 4.4 billion dollars of foreign investment were put to use; in 1999 alone 1.324 billion.\n"
     "• In 2003 there were 2,087 firms with foreign investment.\n"
     "Question: what does a foreign investor need before coming? Give an example of the guarantees in the laws.")),

  (L("Yoqilg'i mustaqilligi", "Топливная независимость", "Fuel independence"),
   L("Ma'ruza: neft mustaqilligi uchun kurash boshlandi; zamini - 2 trillion kub metrga yaqin gaz zaxirasi va 160 dan ortiq neft koni. "
     "Yiliga 2,5 mlrd kub metr gaz haydaydigan Ko'kdumaloq kompressor stansiyasi va Buxoro neftni qayta ishlash zavodi qurildi.\n"
     "• 1996 yilga kelib chetdan neft mahsuloti sotib olish to'xtadi - neft mustaqilligiga erishildi.\n"
     "• Neft (gaz kondensati bilan): 1991 yilda 2,9 mln tonna, 2000 yilda 7,5 mln tonnadan ortiq.\n"
     "• Tabiiy gaz: 41,8 mlrd kub metrdan 56,4 mlrd kub metrga.\n"
     "• Gaz-kimyo: 1995 yil oktyabrda AQShning ABB Lummus Global kompaniyasi bilan Sho'rtan gaz-kimyo majmuasi bo'yicha hamkorlik "
     "boshlandi; qurilish 1997-2001 yillarda, 1 mlrd dollar sarmoya; 2001 yil dekabrda ishga tushdi. Quvvati yiliga 125 ming tonna "
     "polietilen, 137 ming tonna suyultirilgan gaz, 126 ming tonna gaz kondensati.\n"
     "Topshiriq: Ko'kdumaloq, Buxoro va Sho'rtanni xaritada toping. Ular qaysi viloyatlarda?",
     "Лекция: началась борьба за нефтяную независимость; основа — около 2 трлн кубометров газа и более 160 нефтяных месторождений. "
     "Построены Кокдумалакская компрессорная станция (2,5 млрд кубометров газа в год) и Бухарский нефтеперерабатывающий завод.\n"
     "• К 1996 году закупки нефтепродуктов за рубежом прекратились — достигнута нефтяная независимость.\n"
     "• Нефть (с газовым конденсатом): в 1991 году 2,9 млн тонн, в 2000 — более 7,5 млн тонн.\n"
     "• Природный газ: с 41,8 до 56,4 млрд кубометров.\n"
     "• Газохимия: в октябре 1995 года начато сотрудничество с американской ABB Lummus Global по Шуртанскому газохимическому "
     "комплексу; стройка 1997-2001 годов, 1 млрд долларов инвестиций; пущен в декабре 2001 года. Мощность в год: 125 тыс. тонн "
     "полиэтилена, 137 тыс. тонн сжиженного газа, 126 тыс. тонн конденсата.\n"
     "Задание: найдите на карте Кокдумалак, Бухару и Шуртан. В каких они областях?",
     "The lecture: the struggle for oil independence began, resting on about 2 trillion cubic metres of gas and over 160 oil fields. "
     "The Kokdumalak compressor station (2.5 billion cubic metres of gas a year) and the Bukhara oil refinery were built.\n"
     "• By 1996 the import of oil products stopped: oil independence was reached.\n"
     "• Oil (with gas condensate): 2.9 million tonnes in 1991, over 7.5 million in 2000.\n"
     "• Natural gas: from 41.8 to 56.4 billion cubic metres.\n"
     "• Gas chemistry: in October 1995 cooperation began with the American ABB Lummus Global on the Shurtan gas chemical complex; built "
     "in 1997-2001 for 1 billion dollars and started in December 2001. Each year it can make 125,000 tonnes of polyethylene, 137,000 "
     "tonnes of liquefied gas and 126,000 tonnes of condensate.\n"
     "Task: find Kokdumalak, Bukhara and Shurtan on a map. Which regions are they in?")),

  (L("Don mustaqilligi", "Зерновая независимость", "Grain independence"),
   L("Ma'ruza: xo'jaliklar qanday ekin ekishda mustaqil bo'ldi; paxta maydonlari qisqartirilib, don maydonlari kengaytirildi: donli "
     "ekinlar ulushi 1991 yilda 18,8 %, 2000 yilda 42 %. 1991 yilda 1,9 mln tonna don (shundan 609,5 ming tonna bug'doy) tayyorlangan bo'lsa, "
     "2003 yilda 6,1 mln tonna don (shundan 5,4 mln tonna bug'doy) yetishtirildi - g'alla mustaqilligiga erishildi. Andijon paxtakorlari "
     "tashabbusi bilan chigitni plyonka ostiga ekish usuli joriy etildi.",
     "Лекция: хозяйства стали сами решать, что сеять; площади хлопка сокращены, зерновых — расширены: доля зерновых в 1991 году 18,8 %, в "
     "2000 — 42 %. Если в 1991 году заготовлено 1,9 млн тонн зерна (из них 609,5 тыс. тонн пшеницы), то в 2003 году выращено 6,1 млн "
     "тонн зерна (из них 5,4 млн тонн пшеницы) — достигнута зерновая независимость. По почину андижанских хлопкоробов введён посев семян "
     "хлопчатника под плёнку.",
     "The lecture: farms became free to choose what to sow; cotton land was cut and grain land enlarged: grain's share was 18.8 % in "
     "1991 and 42 % in 2000. In 1991, 1.9 million tonnes of grain were procured (609,500 tonnes of it wheat); in 2003, 6.1 million tonnes "
     "were grown (5.4 million of it wheat): grain independence was reached. On the initiative of Andijan cotton growers, sowing cotton "
     "seed under plastic film was introduced."),
   IMG("y6_don", L("1991 va 2003 yillar", "1991 и 2003 годы", "1991 and 2003"), per_lang=True)),

  (L("Mashinasozlik va avtomobilsozlik", "Машиностроение и автомобилестроение", "Machine and car building"),
   L("Ma'ruza: 1994 yilda O'zbekiston-Isroil \"O'zmash\" qo'shma korxonasida gorizontal shpindelli yangi paxta terish mashinasi yaratildi. "
     "1992 yilda Janubiy Koreya bilan kelishildi; 1993-1996 yillarda Asakada \"O'zDEUavto\" zavodi qurildi: Damas, Tiko, Neksiya, 1999-2003 "
     "yillarda Matiz va Lasetti. O'zbekiston avtomobil ishlab chiqaruvchi 28-mamlakat bo'ldi. Samarqandda avtobus va yuk mashinalari "
     "chiqaradigan \"SamKochavto\" (2000 yilda 483 avtobus, 102 yuk mashinasi) qurildi; butlovchi qismlarning 20 % i O'zbekistonda chiqadi, "
     "sohada 14 mingga yaqin kishi ishlaydi. Toshkent traktor zavodi 2000 yilda 954, 2001 yilda 1002 traktor chiqardi.",
     "Лекция: в 1994 году на узбекско-израильском СП «Узмаш» создан новый хлопкоуборочный комбайн с горизонтальными шпинделями. В 1992 "
     "году договорились с Южной Кореей; в 1993-1996 годах в Асаке построен завод «УзДЭУавто»: Дамас, Тико, Нексия, в 1999-2003 годах — "
     "Матиз и Ласетти. Узбекистан стал 28-й страной, выпускающей автомобили. В Самарканде построен «СамКочавто» — автобусы и грузовики "
     "(в 2000 году 483 автобуса, 102 грузовика); 20 % комплектующих делается в Узбекистане, в отрасли около 14 тыс. работников. "
     "Ташкентский тракторный завод выпустил в 2000 году 954, в 2001 — 1002 трактора.",
     "The lecture: in 1994 the Uzbek-Israeli joint venture \"Uzmash\" built a new cotton picker with horizontal spindles. In 1992 a deal "
     "was made with South Korea; in 1993-1996 the UzDaewoo plant was built in Asaka: Damas, Tico, Nexia, and in 1999-2003 Matiz and "
     "Lacetti. Uzbekistan became the 28th country to make cars. In Samarkand SamKochavto was built for buses and lorries (483 buses and "
     "102 lorries in 2000); 20 % of the parts are made in Uzbekistan and about 14,000 people work in the industry. The Tashkent tractor "
     "plant made 954 tractors in 2000 and 1,002 in 2001."),
   IMG("y6_avto", L("Asakada chiqarilgan yengil avtomobillar", "Легковые автомобили из Асаки", "Cars made in Asaka"), per_lang=True)),

  (L("Yengil sanoat va barqaror o'sish", "Лёгкая промышленность и устойчивый рост", "Light industry and steady growth"),
   L("Ma'ruza:\n"
     "• Paxtani qayta ishlovchi qo'shma korxonalar: \"Qabul-O'zbekKO\", \"Kosonsoy-Tekmen\", \"Papfen\", \"Asnam tekstil\", \"Karakulteks\", "
     "\"Chinoz to'qimachi\" va boshqalar; faqat 2004 yilda 17 yengil sanoat korxonasi ishga tushdi. Paxta tolasini qayta ishlash 1991 yilda "
     "12 %, 2004 yilda 28 %.\n"
     "• \"Zarafshon-Nyumont\", Qizilqum fosforit kombinati, Qo'ng'irot soda zavodi, Quvasoy kvars zavodi va boshqalar qurildi.\n"
     "• 1991-2002 yillarda 1872 korxona qurildi, 9,5 mingdan ortiq yangi mahsulot o'zlashtirildi.\n"
     "• Sanoat 1990 yilga nisbatan 1992 yilda 94,7 % gacha tushdi; 1995 yilda barqarorlik, 1996 yildan o'sish: 2004 yilda o'tgan yilga nisbatan "
     "109,4 %.\n"
     "• YaIM 1991-1995 yillarda pasaydi, 1996 yildan o'sdi; 2001 yilda birinchi bor 1991 yil darajasidan 103 % ga chiqdi; 2004 yilda 7,7 % "
     "o'sish. Ma'ruza: MDH da birinchi bo'lib iqtisodiy barqarorlikka erishildi.\n"
     "Savol: nega paxtani o'zimizda qayta ishlash xomashyoni sotishdan foydaliroq?",
     "Лекция:\n"
     "• Совместные предприятия по переработке хлопка: «Кабул-УзбекКО», «Касансай-Текмен», «Папфен», «Аснам текстиль», «Каракультекс», "
     "«Чиноз тукимачи» и другие; только в 2004 году пущено 17 предприятий лёгкой промышленности. Переработка хлопкового волокна: в 1991 "
     "году 12 %, в 2004 — 28 %.\n"
     "• Построены «Зарафшан-Ньюмонт», Кызылкумский фосфоритный комбинат, Кунградский содовый завод, Кувасайский кварцевый завод и другие.\n"
     "• В 1991-2002 годах построено 1872 предприятия, освоено более 9,5 тыс. новых видов продукции.\n"
     "• Промышленность к 1990 году упала в 1992 году до 94,7 %; в 1995 году стабилизация, с 1996 — рост: в 2004 году 109,4 % к прошлому "
     "году.\n"
     "• ВВП снижался в 1991-1995 годах, рос с 1996; в 2001 году впервые достиг 103 % от уровня 1991 года; в 2004 году рост 7,7 %. Лекция: "
     "первым в СНГ достиг экономической стабильности.\n"
     "Вопрос: почему перерабатывать хлопок у себя выгоднее, чем продавать сырьё?",
     "The lecture:\n"
     "• Joint ventures processing cotton: \"Qabul-UzbekKO\", \"Kosonsoy-Tekmen\", \"Papfen\", \"Asnam Textile\", \"Karakulteks\", "
     "\"Chinoz To'qimachi\" and others; in 2004 alone 17 light-industry plants opened. The share of cotton fibre processed at home: 12 % "
     "in 1991, 28 % in 2004.\n"
     "• Zarafshan-Newmont, the Kyzylkum phosphorite plant, the Kungrad soda plant, the Kuvasay quartz plant and others were built.\n"
     "• In 1991-2002, 1,872 plants were built and over 9,500 new products made.\n"
     "• Industry fell to 94.7 % of the 1990 level in 1992; it steadied in 1995 and grew from 1996: 109.4 % of the year before in 2004.\n"
     "• GDP fell in 1991-1995 and grew from 1996; in 2001 it first reached 103 % of the 1991 level; growth was 7.7 % in 2004. The "
     "lecture: Uzbekistan was the first in the CIS to steady its economy.\n"
     "Question: why is processing cotton at home better than selling the raw fibre?")),

  (L("Ijtimoiy hayot", "Социальная жизнь", "Social life"),
   L("Ma'ruza: islohotning asl maqsadi - insonga munosib turmush sharoiti.\n"
     "• 2 mln 640 ming fuqaro pensiya va moddiy yordam oladi; 2000 yilda 187,8 mlrd so'm. Shu yili mahalla yig'inlari orqali kam ta'minlanganlarga "
     "54,2 mlrd so'm yordam berildi.\n"
     "• Mustaqillik yillarida 70 mln kv. m uy-joy, 19,5 ming o'rinli kasalxonalar, 805,9 ming o'rinli maktablar, 15,3 ming o'rinli akademik "
     "litseylar, 126,5 ming o'rinli kasb-hunar kollejlari qurildi.\n"
     "• 1991-2000 yillarda 22,6 ming km suv quvuri va 54,1 ming km gaz tarmog'i; markazlashgan ichimlik suvi bilan ta'minlash 64,2 % dan "
     "77,6 % gacha.\n"
     "• Poliklinikalar 3 mingdan 4,8 mingga; qishloqda 1600 vrachlik punkti; 81,5 mingdan ortiq shifokor. Dori ehtiyojining o'zimizda "
     "chiqariladigan qismi 1994 yilda 4,5 %, 2003 yilda 25 %.\n"
     "• \"O'zbekiston havo yo'llari\" 25 mamlakat bilan bog'langan, mustaqillik yillarida 25 mln dan ortiq yo'lovchi tashigan.\n"
     "Topshiriq: mahallangizda mustaqillik yillarida nima qurilgan? Uchta misol yozing.",
     "Лекция: настоящая цель реформ — достойные условия жизни человека.\n"
     "• 2 млн 640 тыс. граждан получают пенсии и материальную помощь; в 2000 году — 187,8 млрд сумов. В тот же год через махаллинские "
     "сходы малообеспеченным выдано 54,2 млрд сумов.\n"
     "• За годы независимости построено 70 млн кв. м жилья, больницы на 19,5 тыс. коек, школы на 805,9 тыс. мест, академические лицеи на "
     "15,3 тыс. и профессиональные колледжи на 126,5 тыс. мест.\n"
     "• В 1991-2000 годах проложено 22,6 тыс. км водопроводов и 54,1 тыс. км газовых сетей; централизованное водоснабжение выросло с "
     "64,2 % до 77,6 %.\n"
     "• Поликлиник стало 4,8 тыс. вместо 3 тыс.; в селе открыто 1600 врачебных пунктов; более 81,5 тыс. врачей. Доля лекарств своего "
     "производства: 4,5 % в 1994 году, 25 % в 2003.\n"
     "• «Узбекистон хаво йуллари» связаны с 25 странами, за годы независимости перевезли более 25 млн пассажиров.\n"
     "Задание: что построено в вашей махалле за годы независимости? Запишите три примера.",
     "The lecture: the true aim of reform is decent living conditions.\n"
     "• 2.64 million citizens receive pensions and aid, 187.8 billion som in 2000. That year the mahalla meetings gave 54.2 billion som of "
     "help to poorer families.\n"
     "• In the years of independence 70 million square metres of housing were built, hospitals with 19,500 beds, schools for 805,900 "
     "pupils, academic lyceums for 15,300 and vocational colleges for 126,500.\n"
     "• In 1991-2000, 22,600 km of water pipes and 54,100 km of gas lines were laid; mains drinking water rose from 64.2 % to 77.6 % of "
     "homes.\n"
     "• Clinics rose from 3,000 to 4,800; 1,600 village doctors' posts opened; over 81,500 doctors work. Medicines made at home met 4.5 % "
     "of needs in 1994 and 25 % in 2003.\n"
     "• Uzbekistan Airways links 25 countries and carried over 25 million passengers in the years of independence.\n"
     "Task: what was built in your mahalla in the years of independence? Write three examples.")),

  (L("Mustahkamlash uchun savol va topshiriqlar", "Вопросы и задания для закрепления", "Review questions and tasks"),
   L("• Mustaqillik arafasida O'zbekiston iqtisodiyoti qanday ahvolda edi?\n"
     "• Iqtisodiy islohotlarning strategik maqsadlarini sanang.\n"
     "• \"Kichik xususiylashtirish\" nima va qachon tugadi?\n"
     "• Shirkat, fermer va dehqon xo'jaligi qanday farq qiladi?\n"
     "• Narxlar qanday qilib ijtimoiy larzasiz erkinlashtirildi?\n"
     "• So'm qachon muomalaga kiritildi va nega bu siyosiy voqea?\n"
     "• Yoqilg'i va don mustaqilligiga qanday erishildi? Raqamlar bilan ayting.\n"
     "• Asaka, Sho'rtan va Samarqandda qanday korxonalar qurildi?\n"
     "• Ijtimoiy sohada qanday natijalarga erishildi?",
     "• В каком состоянии была экономика Узбекистана накануне независимости?\n"
     "• Перечислите стратегические цели экономических реформ.\n"
     "• Что такое «малая приватизация» и когда она завершилась?\n"
     "• Чем различаются ширкатное, фермерское и дехканское хозяйства?\n"
     "• Как удалось освободить цены без социальных потрясений?\n"
     "• Когда введён сум и почему это политическое событие?\n"
     "• Как достигнута топливная и зерновая независимость? Назовите цифры.\n"
     "• Какие предприятия построены в Асаке, Шуртане и Самарканде?\n"
     "• Каких результатов достигли в социальной сфере?",
     "• What state was Uzbekistan's economy in on the eve of independence?\n"
     "• List the strategic goals of the economic reforms.\n"
     "• What was the \"small privatisation\" and when did it end?\n"
     "• How do shirkat, private and dehqon farms differ?\n"
     "• How were prices freed without social upheaval?\n"
     "• When was the som introduced, and why is that a political event?\n"
     "• How were fuel and grain independence reached? Give the figures.\n"
     "• Which plants were built in Asaka, Shurtan and Samarkand?\n"
     "• What was achieved in social life?")),
]
