# Yangi O'zbekiston tarixi, 8-mavzu: lecture "8-mavzu: O'zbekiston va jahon hamjamiyati". Charts by tools/history/charts.py
# (y8_yol_a/b, y8_diplomat, y8_qoshma, y8_eron; g12_savdo is the Russia trade chart drawn for Globallashuv 12 from the same lecture).
from content.history.base import L, IMG

TH = [
  (L("Dars rejasi (80 daqiqa)", "План занятия (80 минут)", "Class plan (80 minutes)"),
   L("Mavzu: O'zbekiston va jahon hamjamiyati.\n"
     "• 1-savol (25 daqiqa): xalqaro ahvol; geosiyosiy o'rin; tashqi siyosat tamoyillari; BMT, UNESCO, YeXHT, SHHT.\n"
     "• 2-savol (15 daqiqa): MDH va undagi ikki tomonlama aloqalar; Markaziy Osiyo qo'shnilari.\n"
     "• 3-savol (15 daqiqa): Osiyo davlatlari bilan hamkorlik.\n"
     "• 4-savol (10 daqiqa): AQSh va Yevropa bilan hamkorlik.\n"
     "• Animatsiya va test (15 daqiqa).\n"
     "(O'qituvchi: ma'ruza raqamlari 2000-2005 yillar holatida.)",
     "Тема: Узбекистан и мировое сообщество.\n"
     "• Вопрос 1 (25 минут): международная обстановка; геополитическое положение; принципы внешней политики; ООН, ЮНЕСКО, ОБСЕ, ШОС.\n"
     "• Вопрос 2 (15 минут): СНГ и двусторонние связи в нём; соседи по Центральной Азии.\n"
     "• Вопрос 3 (15 минут): сотрудничество со странами Азии.\n"
     "• Вопрос 4 (10 минут): сотрудничество с США и Европой.\n"
     "• Анимация и тест (15 минут).\n"
     "(Учителю: цифры лекции — на 2000-2005 годы.)",
     "Topic: Uzbekistan and the world community.\n"
     "• Question 1 (25 minutes): the world situation; Uzbekistan's geopolitical place; foreign policy principles; the UN, UNESCO, "
     "the OSCE, the SCO.\n"
     "• Question 2 (15 minutes): the CIS and bilateral ties in it; the Central Asian neighbours.\n"
     "• Question 3 (15 minutes): cooperation with Asian countries.\n"
     "• Question 4 (10 minutes): cooperation with the USA and Europe.\n"
     "• Animation and test (15 minutes).\n"
     "(For the teacher: the lecture's figures are as of 2000-2005.)")),

  (L("Sovuq urushdan keyingi dunyo", "Мир после холодной войны", "The world after the Cold War"),
   L("Ma'ruza: ilgari dunyo SSSR va AQSh boshchiligidagi ikki tuzum va ikki harbiy blokka bo'lingan, \"sovuq urush\" va yadro urushi xavfi "
     "hukm surardi. 90-yillarda SSSR parchalandi, Varshava shartnomasi bloki tarqaldi; SSSR o'rnida 15 mustaqil davlat paydo bo'ldi. Ammo "
     "xavflar qoldi:\n"
     "• boy va kambag'al mamlakatlar o'rtasidagi tafovut o'sdi;\n"
     "• milliy-etnik va diniy nizolar qonli urushlarga aylanmoqda; mintaqaviy mojarolar tufayli 30 mln ga yaqin odam qochoq bo'ldi;\n"
     "• terrorizm, ayirmachilik va diniy ekstremizm;\n"
     "• yadro quroli ko'p, unga ega davlatlar ko'paymoqda (Hindiston, Pokiston);\n"
     "• ekologik tanglik, jumladan Markaziy Osiyoda;\n"
     "• korrupsiya, uyushgan jinoyatchilik, giyohvandlik, yashirin qurol savdosi.\n"
     "Xulosa: bugun hech bir mamlakat, O'zbekiston ham, dunyodan ajralib yashay olmaydi.",
     "Лекция: раньше мир был разделён на две системы и два военных блока во главе с СССР и США, царили «холодная война» и угроза ядерной "
     "войны. В 90-х годах СССР распался, Варшавский договор прекратил существование; на месте СССР возникли 15 независимых государств. Но "
     "угрозы остались:\n"
     "• выросла пропасть между богатыми и бедными странами;\n"
     "• национально-этнические и религиозные споры перерастают в кровавые войны; из-за региональных конфликтов около 30 млн человек "
     "стали беженцами;\n"
     "• терроризм, сепаратизм и религиозный экстремизм;\n"
     "• ядерного оружия много, и стран, им владеющих, становится больше (Индия, Пакистан);\n"
     "• экологический кризис, в том числе в Центральной Азии;\n"
     "• коррупция, организованная преступность, наркомания, тайная торговля оружием.\n"
     "Вывод: сегодня ни одна страна, и Узбекистан тоже, не может жить в отрыве от мира.",
     "The lecture: the world used to be split into two systems and two military blocs led by the USSR and the USA, under the Cold War "
     "and the threat of nuclear war. In the 1990s the USSR broke up and the Warsaw Pact dissolved; 15 independent states took the "
     "USSR's place. But dangers remained:\n"
     "• the gap between rich and poor countries grew;\n"
     "• ethnic and religious disputes turn into bloody wars; regional conflicts have made about 30 million people refugees;\n"
     "• terrorism, separatism and religious extremism;\n"
     "• there are many nuclear weapons, and more states own them (India, Pakistan);\n"
     "• ecological crisis, Central Asia included;\n"
     "• corruption, organised crime, drug addiction and the secret arms trade.\n"
     "Conclusion: today no country, Uzbekistan included, can live cut off from the world.")),

  (L("Geosiyosiy o'rin: imkoniyatlar", "Геополитическое положение: возможности", "Geopolitical place: strengths"),
   L("Ma'ruza:\n"
     "• Qadimda Sharq va G'arbni bog'lagan Buyuk ipak yo'li O'zbekiston hududidan o'tgan; bugun ham Yevropa va Osiyoni bog'lovchi yo'llar "
     "shu yerdan o'tadi.\n"
     "• Markaziy Osiyoning markazida: mintaqada kuchlar muvozanati va barqarorlikka ta'sir qila oladi.\n"
     "• Mintaqaning transport, energetika va suv tizimi markazida joylashgan.\n"
     "• Aholi soni, ilmiy-texnik salohiyati bo'yicha mintaqada yetakchi.\n"
     "• Qulay iqlim, katta mineral xomashyo zaxiralari, rivojlangan dehqonchilik; o'zini oziq-ovqat bilan ta'minlay oladi.\n"
     "• Sanoatning bazaviy va zamonaviy tarmoqlari; neft, gaz va rangli metallarni eksport qila oladi.\n"
     "• Jahonga mashhur ma'naviy meros.\n"
     "Topshiriq: xaritada O'zbekiston bilan chegaradosh beshta davlatni ko'rsating.",
     "Лекция:\n"
     "• Великий шёлковый путь, связывавший Восток и Запад, проходил через Узбекистан; и сегодня здесь проходят пути между Европой и Азией.\n"
     "• В центре Центральной Азии: может влиять на баланс сил и стабильность в регионе.\n"
     "• Находится в центре транспортной, энергетической и водной систем региона.\n"
     "• Лидер региона по численности населения и научно-техническому потенциалу.\n"
     "• Благоприятный климат, большие запасы минерального сырья, развитое земледелие; может сам обеспечить себя продовольствием.\n"
     "• Базовые и современные отрасли промышленности; может экспортировать нефть, газ и цветные металлы.\n"
     "• Всемирно известное духовное наследие.\n"
     "Задание: покажите на карте пять стран, граничащих с Узбекистаном.",
     "The lecture:\n"
     "• The Great Silk Road between East and West ran through Uzbekistan; the routes between Europe and Asia still pass here.\n"
     "• At the centre of Central Asia, it can shape the balance of power and stability in the region.\n"
     "• It lies at the centre of the region's transport, energy and water systems.\n"
     "• It leads the region in population and in scientific and technical potential.\n"
     "• A good climate, large mineral reserves and developed farming; it can feed itself.\n"
     "• Basic and modern industries; it can export oil, gas and non-ferrous metals.\n"
     "• A world-famous spiritual heritage.\n"
     "Task: show the five countries that border Uzbekistan on a map.")),

  (L("Geosiyosiy o'rin: qiyinchiliklar", "Геополитическое положение: трудности", "Geopolitical place: difficulties"),
   L("Ma'ruza:\n"
     "• O'zbekiston Fors ko'rfazi, Kaspiy havzasi va Tarim havzasining neft va gazga boy konlari orasidagi strategik markazda: bu yerda "
     "energiya taqchilligi sharoitida yirik davlatlarning manfaatlari to'qnashadi.\n"
     "• Uni etnik, demografik va iqtisodiy muammolar yuki ostidagi mamlakatlar qurshab turibdi.\n"
     "• Sovet davrida kommunikatsiyalar noqulay qurilgan, janub yo'nalishi deyarli rivojlanmagan.\n"
     "• Dengizga chiqa olmaydi va dengiz portlaridan eng uzoqdagi mamlakat: yuk bir necha davlat orqali o'tadi, qimmatlashadi. (Qo'shimcha: "
     "O'zbekiston va Lixtenshteyn - dunyodagi ikki \"ikki marta dengizga chiqa olmaydigan\" davlat, ya'ni barcha qo'shnilari ham dengizga "
     "chiqa olmaydi.)\n"
     "• Suv tanqisligi, ekologik muammolar, Orol fojiasi.\n"
     "Savol: nega dengizga chiqa olmaslik mahsulot narxini oshiradi? Eron va Gruziya orqali yo'llar (keyingi slaydlar) buni qanday "
     "yengillashtiradi?",
     "Лекция:\n"
     "• Узбекистан — в стратегическом центре между богатейшими нефтегазовыми месторождениями Персидского залива, Каспия и Таримского "
     "бассейна: здесь при нехватке энергии в мире сталкиваются интересы крупных держав.\n"
     "• Его окружают страны под грузом этнических, демографических и экономических проблем.\n"
     "• При советской власти коммуникации построены неудобно, южное направление почти не развито.\n"
     "• Нет выхода к морю, и страна дальше всех от морских портов: груз идёт через несколько государств и дорожает. (Дополнение: "
     "Узбекистан и Лихтенштейн — два «дважды внутриконтинентальных» государства мира: у них и все соседи без выхода к морю.)\n"
     "• Нехватка воды, экологические проблемы, трагедия Арала.\n"
     "Вопрос: почему отсутствие выхода к морю удорожает товары? Как это смягчают пути через Иран и Грузию (следующие слайды)?",
     "The lecture:\n"
     "• Uzbekistan sits at the strategic centre between the rich oil and gas fields of the Persian Gulf, the Caspian and the Tarim "
     "basin: with energy short worldwide, the great powers' interests clash here.\n"
     "• It is surrounded by countries weighed down by ethnic, demographic and economic problems.\n"
     "• In Soviet times its links were built badly; the southern direction was hardly developed.\n"
     "• It has no sea and is among the farthest from sea ports: cargo crosses several states and costs more. (Note: Uzbekistan and "
     "Liechtenstein are the world's two \"doubly landlocked\" states: all their neighbours are landlocked too.)\n"
     "• Water shortage, ecological problems, the Aral tragedy.\n"
     "Question: why does having no sea make goods dearer? How do the routes through Iran and Georgia (next slides) ease this?")),

  (L("Tashqi siyosatning huquqiy asosi", "Правовая основа внешней политики", "The legal base of foreign policy"),
   L("Ma'ruza: Ittifoq davrida tashqi siyosat, tashqi aloqalar va savdo Moskvadan boshqarilgan; O'zbekiston dunyo bilan to'g'ridan-to'g'ri "
     "aloqa qila olmaydigan yopiq respublika edi, tashqi siyosat tajribasi ham, diplomat kadrlar ham, ularni tayyorlaydigan o'quv yurti "
     "ham yo'q edi.\n"
     "• Konstitutsiyaning 17-moddasida tashqi siyosat qoidalari qonunlashtirildi. (O'qituvchi: 2023 yilgi Konstitutsiyada modda raqami "
     "o'zgargan.)\n"
     "• Qonunlar: \"Tashqi siyosiy faoliyatning asosiy prinsiplari to'g'risida\", \"Chet el investitsiyalari va xorijiy investorlar "
     "faoliyatining kafolatlari to'g'risida\", \"Tashqi iqtisodiy faoliyat to'g'risida\".\n"
     "• Idoralar: Tashqi ishlar vazirligi, Tashqi iqtisodiy aloqalar vazirligi, Tashqi iqtisodiy faoliyat Milliy banki.\n"
     "• Kadrlar: Jahon iqtisodiyoti va diplomatiyasi universiteti, Prezident huzuridagi Davlat va jamiyat qurilishi akademiyasi.",
     "Лекция: при Союзе внешней политикой, связями и торговлей руководила Москва; Узбекистан был закрытой республикой без прямых связей "
     "с миром, без опыта внешней политики, без дипломатов и без вуза, который бы их готовил.\n"
     "• Статья 17 Конституции закрепила правила внешней политики. (Учителю: в Конституции 2023 года нумерация статей изменилась.)\n"
     "• Законы: «Об основных принципах внешнеполитической деятельности», «Об иностранных инвестициях и гарантиях деятельности "
     "иностранных инвесторов», «О внешнеэкономической деятельности».\n"
     "• Ведомства: Министерство иностранных дел, Министерство внешнеэкономических связей, Национальный банк внешнеэкономической "
     "деятельности.\n"
     "• Кадры: Университет мировой экономики и дипломатии, Академия государственного и общественного строительства при Президенте.",
     "The lecture: under the Union, foreign policy, foreign ties and trade were run from Moscow; Uzbekistan was a closed republic with no "
     "direct ties to the world, no foreign-policy experience, no diplomats and no college to train them.\n"
     "• Article 17 of the Constitution set the rules of foreign policy in law. (For the teacher: the 2023 Constitution renumbered its "
     "articles.)\n"
     "• Laws: \"On the Main Principles of Foreign Policy\", \"On Foreign Investment and Guarantees for Foreign Investors\", \"On Foreign "
     "Economic Activity\".\n"
     "• Bodies: the Ministry of Foreign Affairs, the Ministry of Foreign Economic Relations, the National Bank for Foreign Economic "
     "Activity.\n"
     "• Training: the University of World Economy and Diplomacy and the Academy of State and Social Construction under the President.")),

  (L("Tashqi siyosat tamoyillari", "Принципы внешней политики", "Foreign policy principles"),
   L("Ma'ruza: asosiy tamoyillar:\n"
     "• mafkuradan qat'i nazar hamkorlikka ochiqlik; tinchlik va xavfsizlikka sodiqlik;\n"
     "• davlatlarning suveren tengligi, chegaralar daxlsizligi;\n"
     "• boshqa davlatlarning ichki ishlariga aralashmaslik;\n"
     "• nizolarni tinch yo'l bilan hal etish; kuch ishlatmaslik va kuch bilan tahdid qilmaslik;\n"
     "• inson huquqlari va erkinliklarini hurmat qilish;\n"
     "• xalqaro huquqning ichki qonunlardan ustuvorligi;\n"
     "• xalq manfaati uchun ittifoqlar tuzish, hamdo'stliklarga kirish va chiqish huquqi;\n"
     "• tajovuzkor harbiy bloklarga kirmaslik;\n"
     "• teng huquqlilik va o'zaro manfaat, milliy manfaatlar ustunligi;\n"
     "• ikki va ko'p tomonlama aloqalar; bir davlatga yaqinlashib, boshqasidan uzoqlashmaslik.\n"
     "Topshiriq: bir tamoyilni tanlang va uni buzish qanday oqibatga olib kelishini misol bilan ayting.",
     "Лекция: основные принципы:\n"
     "• открытость к сотрудничеству независимо от идеологии; верность миру и безопасности;\n"
     "• суверенное равенство государств, нерушимость границ;\n"
     "• невмешательство во внутренние дела других государств;\n"
     "• мирное решение споров; неприменение силы и угрозы силой;\n"
     "• уважение прав и свобод человека;\n"
     "• приоритет международного права над внутренними законами;\n"
     "• право ради интересов народа создавать союзы, вступать в содружества и выходить из них;\n"
     "• неучастие в агрессивных военных блоках;\n"
     "• равноправие и взаимная выгода, приоритет национальных интересов;\n"
     "• двусторонние и многосторонние связи; не отдаляться от одних, сближаясь с другими.\n"
     "Задание: выберите один принцип и на примере покажите, к чему ведёт его нарушение.",
     "The lecture: the main principles:\n"
     "• openness to cooperation whatever the ideology; loyalty to peace and security;\n"
     "• the sovereign equality of states and the inviolability of borders;\n"
     "• no interference in other states' internal affairs;\n"
     "• settling disputes peacefully; no use or threat of force;\n"
     "• respect for human rights and freedoms;\n"
     "• international law above domestic law;\n"
     "• the right to form alliances and to join and leave unions in the people's interest;\n"
     "• no joining aggressive military blocs;\n"
     "• equality and mutual benefit, national interests first;\n"
     "• bilateral and multilateral ties; not drawing away from one state by drawing closer to another.\n"
     "Task: pick one principle and show with an example what breaking it leads to.")),

  (L("Tan olinish va diplomatik aloqalar", "Признание и дипломатические связи", "Recognition and diplomatic ties"),
   L("Ma'ruza: tinchliksevar siyosat O'zbekistonning tezda tan olinishini ta'minladi. Mustaqillikni birinchi bo'lib Turkiya tan oldi. 120 "
     "davlat bilan diplomatik, siyosiy, iqtisodiy va madaniy aloqalar o'rnatildi; Toshkentda 43 mamlakat elchixonasi (AQSh, Turkiya, "
     "Germaniya, Fransiya, Buyuk Britaniya, Xitoy, Hindiston, Pokiston va boshqalar) ochildi; 88 xorijiy mamlakat va xalqaro tashkilot, 24 "
     "hukumatlararo va 13 nohukumat tashkilot vakolatxonasi ishlaydi; 30 dan ortiq davlatda O'zbekiston elchixona va konsulliklari bor.",
     "Лекция: миролюбивая политика обеспечила быстрое признание Узбекистана. Первой независимость признала Турция. Установлены "
     "дипломатические, политические, экономические и культурные связи со 120 государствами; в Ташкенте открыты посольства 43 стран "
     "(США, Турция, Германия, Франция, Великобритания, Китай, Индия, Пакистан и другие); работают представительства 88 иностранных "
     "государств и международных организаций, 24 межправительственных и 13 неправительственных организаций; в более чем 30 странах — "
     "посольства и консульства Узбекистана.",
     "The lecture: a peaceful policy won Uzbekistan quick recognition. Turkey was the first to recognise its independence. Diplomatic, "
     "political, economic and cultural ties were set up with 120 states; 43 countries opened embassies in Tashkent (the USA, Turkey, "
     "Germany, France, Britain, China, India, Pakistan and others); 88 foreign states and international organisations, 24 "
     "intergovernmental and 13 non-governmental organisations have offices; Uzbekistan has embassies and consulates in more than 30 "
     "countries."),
   IMG("y8_diplomat", L("Diplomatik aloqalar (ma'ruza raqamlari)", "Дипломатические связи (цифры лекции)", "Diplomatic ties (the lecture's figures)"),
       per_lang=True)),

  (L("BMT va xavfsizlik tashabbuslari", "ООН и инициативы безопасности", "The UN and security initiatives"),
   L("Ma'ruza: 1992 yil 2 martda O'zbekiston BMTga qabul qilindi. 1993 yil 27 sentyabrda I. Karimov BMT Bosh Assambleyasining 48-sessiyasida "
     "so'zlab, Markaziy Osiyoni yadro qurolidan xoli zonaga aylantirishni taklif qildi; 1993 yil 24 oktyabrda Toshkentda BMT vakolatxonasi "
     "ochildi. 1995 yil 15-16 sentyabrda Toshkent kengash-seminari (31 davlat, 6 tashkilot), 1997 yil 15-16 sentyabrda \"Markaziy Osiyo - "
     "yadro qurolidan xoli zona\" konferensiyasi (56 davlat, 16 tashkilot), 2000 yil oktyabrda terrorizm va narkotiklarga qarshi konferensiya "
     "o'tdi. 2002 yil 18-20 oktyabrda BMT Bosh kotibi Kofi Annan keldi. (Qo'shimcha: zona haqidagi shartnoma 2006 yil 8 sentyabrda "
     "Semipalatinskda imzolandi, 2009 yilda kuchga kirdi.)",
     "Лекция: 2 марта 1992 года Узбекистан принят в ООН. 27 сентября 1993 года И. Каримов выступил на 48-й сессии Генассамблеи ООН и "
     "предложил сделать Центральную Азию зоной, свободной от ядерного оружия; 24 октября 1993 года в Ташкенте открылось представительство "
     "ООН. 15-16 сентября 1995 года — Ташкентский семинар-совещание (31 государство, 6 организаций), 15-16 сентября 1997 года — "
     "конференция «Центральная Азия — зона, свободная от ядерного оружия» (56 государств, 16 организаций), в октябре 2000 года — "
     "конференция против терроризма и наркотиков. 18-20 октября 2002 года приезжал Генсекретарь ООН Кофи Аннан. (Дополнение: договор о "
     "зоне подписан 8 сентября 2006 года в Семипалатинске, вступил в силу в 2009 году.)",
     "The lecture: Uzbekistan joined the UN on 2 March 1992. On 27 September 1993 I. Karimov spoke at the 48th session of the UN General "
     "Assembly and proposed making Central Asia a nuclear-weapon-free zone; on 24 October 1993 a UN office opened in Tashkent. The Tashkent "
     "seminar of 15-16 September 1995 (31 states, 6 organisations), the conference \"Central Asia, a nuclear-weapon-free zone\" of "
     "15-16 September 1997 (56 states, 16 organisations) and a conference against terrorism and drugs in October 2000 followed. UN "
     "Secretary-General Kofi Annan visited on 18-20 October 2002. (Note: the zone treaty was signed at Semipalatinsk on 8 September 2006 "
     "and came into force in 2009.)"),
   IMG("y8_yol_a", L("Jahon hamjamiyatiga yo'l, 1991-1993", "Путь в мировое сообщество, 1991-1993", "Into the world community, 1991-1993"),
       per_lang=True)),

  (L("UNESCO, YeXHT va Yevropa Ittifoqi", "ЮНЕСКО, ОБСЕ и Евросоюз", "UNESCO, the OSCE and the EU"),
   L("Ma'ruza:\n"
     "• 1993 yil 29 oktyabrda Parijda O'zbekistonni UNESCOga qabul qilish marosimi bo'ldi; Ulug'bek tavalludining 600 yilligi UNESCO "
     "dasturiga kiritildi (Parijda 1994 yil oktyabrda Ulug'bek haftaligi). Xiva, Buxoro, keyin Shahrisabz UNESCO ro'yxatiga kirdi. 1995 yil "
     "iyulda Samarqandda Markaziy Osiyo tadqiqotlari xalqaro instituti ochildi.\n"
     "• 1992 yil fevralda YeXHTga (u paytda YeXHK) a'zo bo'ldi. 1999 yil noyabrda Istanbul sammitida xalqaro aksilterror markaz tuzish "
     "taklifi ma'qullandi. (O'qituvchi: manbalarda a'zolik sanasi 1992 yil 30 yanvar deb ham beriladi.)\n"
     "• 1996 yil 21 iyunda Florensiyada Yevropa Ittifoqi bilan Sheriklik va hamkorlik bitimi imzolandi, 1999 yil 1 iyulda kuchga kirdi.\n"
     "• O'zbekiston ozon qatlami bo'yicha Vena konvensiyasi va Monreal protokoliga, Yadro qurolini tarqatmaslik shartnomasiga qo'shildi.",
     "Лекция:\n"
     "• 29 октября 1993 года в Париже прошла церемония приёма Узбекистана в ЮНЕСКО; 600-летие Улугбека включено в программу ЮНЕСКО "
     "(неделя Улугбека в Париже в октябре 1994 года). Хива, Бухара, затем Шахрисабз вошли в список ЮНЕСКО. В июле 1995 года в Самарканде "
     "открыт Международный институт центральноазиатских исследований.\n"
     "• В феврале 1992 года стал членом ОБСЕ (тогда СБСЕ). В ноябре 1999 года на Стамбульском саммите одобрено предложение о "
     "международном антитеррористическом центре. (Учителю: в источниках дата вступления указывается и как 30 января 1992 года.)\n"
     "• 21 июня 1996 года во Флоренции подписано Соглашение о партнёрстве и сотрудничестве с Евросоюзом, вступило в силу 1 июля 1999 "
     "года.\n"
     "• Узбекистан присоединился к Венской конвенции и Монреальскому протоколу об озоновом слое, к Договору о нераспространении ядерного "
     "оружия.",
     "The lecture:\n"
     "• On 29 October 1993 in Paris Uzbekistan was welcomed into UNESCO; Ulugbek's 600th anniversary entered UNESCO's programme (an "
     "Ulugbek week in Paris in October 1994). Khiva, Bukhara and later Shahrisabz joined UNESCO's list. In July 1995 the International "
     "Institute for Central Asian Studies opened in Samarkand.\n"
     "• In February 1992 it joined the OSCE (then the CSCE). In November 1999 the Istanbul summit backed its proposal for an "
     "international anti-terrorist centre. (For the teacher: sources also give 30 January 1992 as the date of joining.)\n"
     "• On 21 June 1996 in Florence the Partnership and Cooperation Agreement with the EU was signed; it came into force on 1 July "
     "1999.\n"
     "• Uzbekistan joined the Vienna Convention and Montreal Protocol on the ozone layer and the Nuclear Non-Proliferation Treaty.")),

  (L("Shanxay hamkorlik tashkiloti", "Шанхайская организация сотрудничества", "The Shanghai Cooperation Organisation"),
   L("Ma'ruza: 1996 yilda Shanxayda va 1997 yilda Moskvada Xitoy, Rossiya, Qozog'iston, Qirg'iziston va Tojikiston chegarada ishonch va "
     "qurolli kuchlarni qisqartirish haqida kelishdi - \"Shanxay beshligi\". 2001 yil 14-15 iyunda O'zbekiston to'la a'zo bo'ldi va tashkilot "
     "SHHT deb ataldi; O'zbekiston asoschilardan biri. Terrorizm, ayirmachilik va ekstremizmga qarshi Shanxay konvensiyasi imzolandi. 2002 "
     "yilda Sankt-Peterburgda SHHT Xartiyasi qabul qilindi. 2004 yil yanvardan Pekinda Kotibiyat, Toshkentda Mintaqaviy aksilterror "
     "tuzilmasi ishlaydi. 2004 yil 17 iyundagi Toshkent sammitida Xitoy rahbari Xu Szintao 900 mln dollar kredit e'lon qildi; jami 10 hujjat "
     "imzolandi.",
     "Лекция: в 1996 году в Шанхае и в 1997 году в Москве Китай, Россия, Казахстан, Кыргызстан и Таджикистан договорились о доверии на "
     "границе и сокращении вооружённых сил — «Шанхайская пятёрка». 14-15 июня 2001 года Узбекистан стал полноправным членом, и "
     "организация стала называться ШОС; Узбекистан — один из основателей. Подписана Шанхайская конвенция о борьбе с терроризмом, "
     "сепаратизмом и экстремизмом. В 2002 году в Санкт-Петербурге принята Хартия ШОС. С января 2004 года в Пекине работает Секретариат, в "
     "Ташкенте — Региональная антитеррористическая структура. На Ташкентском саммите 17 июня 2004 года председатель КНР Ху Цзиньтао "
     "объявил о кредитах на 900 млн долларов; подписано 10 документов.",
     "The lecture: in 1996 in Shanghai and in 1997 in Moscow China, Russia, Kazakhstan, Kyrgyzstan and Tajikistan agreed on trust at "
     "their borders and on cutting armed forces: the \"Shanghai Five\". On 14-15 June 2001 Uzbekistan became a full member and the body "
     "was named the SCO; Uzbekistan is one of its founders. The Shanghai Convention against terrorism, separatism and extremism was "
     "signed. In 2002 in St Petersburg the SCO Charter was adopted. From January 2004 the Secretariat works in Beijing and the Regional "
     "Anti-Terrorist Structure in Tashkent. At the Tashkent summit of 17 June 2004 China's President Hu Jintao announced 900 million "
     "dollars of credit; 10 documents were signed in all."),
   IMG("y8_yol_b", L("Jahon hamjamiyatiga yo'l, 1995-2004", "Путь в мировое сообщество, 1995-2004", "Into the world community, 1995-2004"),
       per_lang=True)),

  (L("MDH tashkil topishi", "Образование СНГ", "The founding of the CIS"),
   L("Ma'ruza:\n"
     "• 1991 yil 8 dekabrda Belovejskaya pushchada Rossiya, Ukraina va Belarus rahbarlari (B. Yelsin, L. Kravchuk, S. Shushkevich) MDHni "
     "tuzish haqida shartnoma imzoladi; SSSR mavjudligi to'xtatildi.\n"
     "• 1991 yil 21 dekabrda Olmaotada 11 davlat rahbari, jumladan I. Karimov, protokolni imzolab, MDH muassisi bo'ldi; Olmaota deklaratsiyasi: "
     "MDH davlat ham, davlatlar ustidagi tuzilma ham emas; hamdo'stlik ochiq; SSSR majburiyatlari bajariladi.\n"
     "• 1993 yil yanvarda Minskda MDH Nizomi imzolandi.\n"
     "• 1991-1999 yillarda 25 ga yaqin kengashda 1300 ga yaqin masala ko'rildi, ammo ko'p hujjatlar qog'ozda qoldi.\n"
     "• Ma'ruza xulosasi: hamdo'stlik parchalanish jarayonida nizolarga yo'l qo'ymadi, bog'langan iqtisodiyotlarni to'ldirib turdi.\n"
     "Savol: nega MDH hujjatlarining ko'pi bajarilmagan?",
     "Лекция:\n"
     "• 8 декабря 1991 года в Беловежской пуще лидеры России, Украины и Беларуси (Б. Ельцин, Л. Кравчук, С. Шушкевич) подписали "
     "соглашение о создании СНГ; существование СССР прекращено.\n"
     "• 21 декабря 1991 года в Алма-Ате 11 руководителей государств, в том числе И. Каримов, подписали протокол и стали учредителями СНГ; "
     "Алма-Атинская декларация: СНГ — не государство и не надгосударственная структура; содружество открыто; обязательства СССР "
     "выполняются.\n"
     "• В январе 1993 года в Минске подписан Устав СНГ.\n"
     "• В 1991-1999 годах на 25 советах рассмотрено около 1300 вопросов, но многие документы остались на бумаге.\n"
     "• Вывод лекции: содружество не допустило конфликтов при распаде, поддерживало связанные экономики.\n"
     "Вопрос: почему многие документы СНГ не выполнялись?",
     "The lecture:\n"
     "• On 8 December 1991 at Belovezhskaya Pushcha the leaders of Russia, Ukraine and Belarus (B. Yeltsin, L. Kravchuk, S. Shushkevich) "
     "signed the agreement founding the CIS and ended the USSR.\n"
     "• On 21 December 1991 in Almaty 11 heads of state, I. Karimov among them, signed the protocol and became the CIS's founders; the "
     "Almaty Declaration: the CIS is neither a state nor a body above states; it is open; the USSR's obligations will be kept.\n"
     "• In January 1993 in Minsk the CIS Charter was signed.\n"
     "• In 1991-1999 some 25 councils dealt with about 1,300 questions, but many documents stayed on paper.\n"
     "• The lecture's conclusion: the CIS kept the break-up free of conflict and supported the linked economies.\n"
     "Question: why were many CIS documents not carried out?")),

  (L("Rossiya", "Россия", "Russia"),
   L("Ma'ruza:\n"
     "• Rossiya: 1992 yil 30 mayda davlatlararo munosabatlar, do'stlik va hamkorlik shartnomasi; 2000 yilda savdo 1 mlrd dollar; O'zbekistonda "
     "520 qo'shma korxona, Rossiyada 250 ga yaqin. 2004 yil 16 iyunda strategik sheriklik bitimi, 2005 yil 14 noyabrda ittifoqchilik "
     "munosabatlari shartnomasi. \"O'zbekneftgaz\" va \"Lukoyl\", \"Gazprom\" bitimi - 2,5 mlrd dollarga yaqin investitsiya.",
     "Лекция:\n"
     "• Россия: 30 мая 1992 года — договор об основах межгосударственных отношений, дружбе и сотрудничестве; в 2000 году торговля 1 млрд "
     "долларов; в Узбекистане 520 совместных предприятий, в России около 250. 16 июня 2004 года — договор о стратегическом партнёрстве, 14 "
     "ноября 2005 года — договор о союзнических отношениях. Соглашение «Узбекнефтегаза» с «Лукойлом» и «Газпромом» — около 2,5 млрд "
     "долларов инвестиций.",
     "The lecture:\n"
     "• Russia: on 30 May 1992 a treaty on the bases of relations, friendship and cooperation; trade of 1 billion dollars in 2000; 520 "
     "joint ventures in Uzbekistan and about 250 in Russia. A strategic partnership treaty on 16 June 2004 and a treaty of alliance on 14 "
     "November 2005. Uzbekneftegaz's deal with Lukoil and Gazprom: about 2.5 billion dollars of investment."),
   IMG("g12_savdo", L("O'zbekiston - Rossiya savdosi", "Торговля Узбекистана и России", "Uzbekistan–Russia trade"), per_lang=True)),

  (L("Belarus, Kavkaz va Boltiqbo'yi", "Беларусь, Кавказ и Прибалтика", "Belarus, the Caucasus and the Baltic"),
   L("Ma'ruza:\n"
     "• Belarus: 1991 yil noyabrda S. Shushkevich tashrifi, asosiy shartnoma; 1994 yil dekabrda A. Lukashenko tashrifida 18 hujjat.\n"
     "• Gruziya: 1995 yil sentyabrda E. Shevardnadze tashrifi, do'stlik shartnomasi va 20 dan ortiq hujjat; 1996 yilda Transkavkaz yo'li va Poti "
     "porti haqida kelishuv.\n"
     "• Boltiqbo'yi: Latviyaning \"Dzintars\" qo'shma korxonasi; Litva bilan 2002 yilda shartnoma, Klaypeda porti orqali eksport.\n"
     "(O'qituvchi: ma'ruzada Rossiya qismi \"Ukraina\" sarlavhasi ostida qolgan.)",
     "Лекция:\n"
     "• Беларусь: в ноябре 1991 года визит С. Шушкевича, базовый договор; в декабре 1994 года при визите А. Лукашенко — 18 документов.\n"
     "• Грузия: в сентябре 1995 года визит Э. Шеварднадзе, договор о дружбе и более 20 документов; в 1996 году договорённость о "
     "Транскавказской дороге и порте Поти.\n"
     "• Прибалтика: латвийское СП «Дзинтарс»; с Литвой — договор 2002 года, экспорт через порт Клайпеда.\n"
     "(Учителю: в лекции раздел о России оказался под заголовком «Украина».)",
     "The lecture:\n"
     "• Belarus: S. Shushkevich's visit and the basic treaty in November 1991; 18 documents during A. Lukashenko's visit in December 1994.\n"
     "• Georgia: E. Shevardnadze's visit in September 1995, a friendship treaty and over 20 documents; in 1996 agreement on the "
     "Transcaucasian road and the port of Poti.\n"
     "• The Baltic: Latvia's Dzintars joint venture; a 2002 treaty with Lithuania and exports through the port of Klaipeda.\n"
     "(For the teacher: in the lecture the Russia part sits under a \"Ukraine\" heading.)")),

  (L("Markaziy Osiyo qo'shnilari", "Соседи по Центральной Азии", "Central Asian neighbours"),
   L("Ma'ruza: besh davlatni tarix, madaniyat va tilning birligi bog'laydi; Prezidentlar birinchi bor 1991 yil 13-15 avgustda Toshkentda "
     "uchrashdi.\n"
     "• Qozog'iston: 1992 yil 24 iyunda Turkiston shahrida do'stlik shartnomasi; 1994 yil yanvarda yagona iqtisodiy makon haqida shartnoma; "
     "1998 yil 31 oktyabrda abadiy do'stlik shartnomasi; 2000 yil aprelda chegara bo'yicha qo'shma bayonot.\n"
     "• Qirg'iziston: 1992 yil 29 sentyabrda do'stlik, hamkorlik va o'zaro yordam shartnomasi; 1993 yilda O'shda 1994-2000 yillarga iqtisodiy "
     "integratsiya bayonoti; 2000 yilda O'zbekistonda 22, Qirg'izistonda 62 qo'shma korxona.\n"
     "• Tojikiston: fuqarolar urushi hamkorlikka zarar yetkazdi; 1998 yil yanvarda I. Rahmonov tashrifi; 1997 yilda savdo 50 mln dollardan "
     "oshdi. (O'qituvchi: ma'ruzada urush 1992-1996 deb berilgan; tinchlik bitimi 1997 yil iyunda imzolangan.)\n"
     "• Turkmaniston: 1991 yilda do'stlik shartnomasi; 1996 yil yanvarda Chorjo'yda uchrashuv.",
     "Лекция: пять государств связывает единство истории, культуры и языка; президенты впервые встретились 13-15 августа 1991 года в "
     "Ташкенте.\n"
     "• Казахстан: 24 июня 1992 года в городе Туркестан — договор о дружбе; в январе 1994 года — договор о едином экономическом "
     "пространстве; 31 октября 1998 года — договор о вечной дружбе; в апреле 2000 года — совместное заявление о границе.\n"
     "• Кыргызстан: 29 сентября 1992 года — договор о дружбе, сотрудничестве и взаимопомощи; в 1993 году в Оше — заявление об "
     "экономической интеграции на 1994-2000 годы; в 2000 году 22 СП в Узбекистане и 62 в Кыргызстане.\n"
     "• Таджикистан: гражданская война навредила сотрудничеству; в январе 1998 года визит Э. Рахмонова; в 1997 году торговля превысила 50 "
     "млн долларов. (Учителю: в лекции война датирована 1992-1996 годами; мирное соглашение подписано в июне 1997 года.)\n"
     "• Туркменистан: в 1991 году договор о дружбе; в январе 1996 года встреча в Чарджоу.",
     "The lecture: the five states are bound by shared history, culture and language; the presidents first met in Tashkent on 13-15 "
     "August 1991.\n"
     "• Kazakhstan: a friendship treaty in the city of Turkestan on 24 June 1992; a treaty on a single economic space in January 1994; a "
     "treaty of eternal friendship on 31 October 1998; a joint statement on the border in April 2000.\n"
     "• Kyrgyzstan: a treaty of friendship, cooperation and mutual aid on 29 September 1992; a statement on economic integration for "
     "1994-2000 in Osh in 1993; in 2000, 22 joint ventures in Uzbekistan and 62 in Kyrgyzstan.\n"
     "• Tajikistan: the civil war hurt cooperation; E. Rahmonov visited in January 1998; trade passed 50 million dollars in 1997. (For the "
     "teacher: the lecture dates the war 1992-1996; the peace agreement was signed in June 1997.)\n"
     "• Turkmenistan: a friendship treaty in 1991; a meeting in Chardzhou in January 1996."),
   IMG("y8_qoshma", L("Qo'shnilar bilan qo'shma korxonalar", "Совместные предприятия с соседями", "Joint ventures with neighbours"), per_lang=True)),

  (L("Turkiya, Pokiston, Eron va arab davlatlari", "Турция, Пакистан, Иран и арабские страны", "Turkey, Pakistan, Iran and the Arab states"),
   L("Ma'ruza: O'zbekiston avval Yaqin va O'rta Sharq bilan aloqani boshladi: tili, dini, urf-odatlari yaqin.\n"
     "• Turkiya: 1991 yil 16-19 dekabrda I. Karimov tashrifi; 1992 yil 28 aprelda elchixonalar ochildi.\n"
     "• Pokiston: 1992 yil iyunda N. Sharif tashrifi, asosiy shartnoma; 1992 yil avgustda I. Karimov tashrifi; 1995 yilda B. Bxutto ikki marta "
     "keldi.\n"
     "• Eron: 1992 yil noyabrda I. Karimov tashrifi, asosiy deklaratsiya; 1993 yil oktyabrda A. H. Rafsanjoniy tashrifi. Yuk Bandar-Abbos va "
     "Chobahor portlari orqali Janubi-Sharqiy Osiyoga chiqadi; 2002 yil boshida 50 ga yaqin qo'shma korxona.\n"
     "• Saudiya Arabistoni va Misr bilan shartnomalar; yoshlar \"Al-Azhar\" va \"Ayn Shams\" universitetlarida o'qiydi.\n"
     "• 1992 yilda Iqtisodiy hamkorlik tashkiloti (EKO)ga a'zo bo'ldi. (O'qituvchi: ma'ruzada Eron yuki uchun \"1006-yil\" deb yozilgan; "
     "1996 deb olindi.)",
     "Лекция: Узбекистан сначала начал связи с Ближним и Средним Востоком: близки язык, религия, обычаи.\n"
     "• Турция: 16-19 декабря 1991 года визит И. Каримова; 28 апреля 1992 года открыты посольства.\n"
     "• Пакистан: в июне 1992 года визит Н. Шарифа, базовый договор; в августе 1992 года визит И. Каримова; в 1995 году дважды приезжала Б. "
     "Бхутто.\n"
     "• Иран: в ноябре 1992 года визит И. Каримова, базовая декларация; в октябре 1993 года визит А. Х. Рафсанджани. Грузы идут через порты "
     "Бендер-Аббас и Чабахар в Юго-Восточную Азию; к началу 2002 года около 50 совместных предприятий.\n"
     "• Договоры с Саудовской Аравией и Египтом; молодёжь учится в университетах «Аль-Азхар» и «Айн-Шамс».\n"
     "• В 1992 году вступил в Организацию экономического сотрудничества (ЭКО). (Учителю: в лекции для иранских грузов написано "
     "«1006 год»; принято как 1996.)",
     "The lecture: Uzbekistan began with the Near and Middle East, close to it in language, religion and customs.\n"
     "• Turkey: I. Karimov's visit on 16-19 December 1991; embassies opened on 28 April 1992.\n"
     "• Pakistan: N. Sharif's visit and the basic treaty in June 1992; I. Karimov's visit in August 1992; B. Bhutto came twice in 1995.\n"
     "• Iran: I. Karimov's visit and the basic declaration in November 1992; A. H. Rafsanjani's visit in October 1993. Cargo reaches "
     "South-East Asia through the ports of Bandar Abbas and Chabahar; about 50 joint ventures by early 2002.\n"
     "• Treaties with Saudi Arabia and Egypt; young people study at Al-Azhar and Ain Shams universities.\n"
     "• In 1992 it joined the Economic Cooperation Organization (ECO). (For the teacher: the lecture writes \"1006\" for the Iranian "
     "cargo; taken as 1996.)"),
   IMG("y8_eron", L("Eron orqali yuk tashish", "Перевозки через Иран", "Cargo through Iran"), per_lang=True)),

  (L("Hindiston, Xitoy, Koreya, Yaponiya", "Индия, Китай, Корея, Япония", "India, China, Korea, Japan"),
   L("Ma'ruza:\n"
     "• Hindiston: 1993 yil mayda N. Rao tashrifi, asosiy shartnoma; 1993 yil avgustda va 2000 yil mayda I. Karimov tashriflari; 1995 yilda "
     "Toshkentda TATA qurgan mehmonxona ochildi.\n"
     "• Xitoy: 1992 yil yanvar boshida diplomatik munosabatlar; 1992 yil martda I. Karimov tashrifi (20 ga yaqin hujjat); 1994 yil aprelda Li "
     "Pen tashrifi - Xitoy O'zbekistonda yig'ilgan Il-76 va Il-114 samolyotlarini sotib olishga kelishdi.\n"
     "• Janubiy Koreya: 1992 yilda diplomatik aloqa; 1992 yil 19 iyunda I. Karimov tashrifi; Daewoo bilan Asaka zavodi (1996 yil 25 martdan "
     "avtomobil chiqaradi); \"Kabul Tekstayl\" 250 mln dollar kiritdi.\n"
     "• Yaponiya: mustaqillikni 1991 yilda tan oldi, 1992 yilda diplomatik aloqa; 1994 yil mayda I. Karimov tashrifi, Panasonic bilan "
     "kelishuv.\n"
     "• Malayziya va Indoneziya: 1992 yil iyunda tashrif; 1995 yil aprelda Suxarto Toshkentda.\n"
     "Topshiriq: bugun O'zbekistonning eng katta savdo hamkorlari kimlar? Globallashuv 6-mavzusidagi ro'yxat bilan solishtiring.",
     "Лекция:\n"
     "• Индия: в мае 1993 года визит Н. Рао, базовый договор; визиты И. Каримова в августе 1993 и мае 2000 года; в 1995 году в Ташкенте "
     "открыта гостиница, построенная TATA.\n"
     "• Китай: в начале января 1992 года — дипломатические отношения; в марте 1992 года визит И. Каримова (около 20 документов); в апреле "
     "1994 года визит Ли Пэна — Китай согласился покупать собранные в Узбекистане самолёты Ил-76 и Ил-114.\n"
     "• Южная Корея: в 1992 году дипотношения; 19 июня 1992 года визит И. Каримова; с Daewoo — завод в Асаке (выпускает машины с 25 марта "
     "1996 года); «Кабул Текстайл» вложила 250 млн долларов.\n"
     "• Япония: признала независимость в 1991 году, дипотношения в 1992 году; в мае 1994 года визит И. Каримова, договорённость с "
     "Panasonic.\n"
     "• Малайзия и Индонезия: визит в июне 1992 года; в апреле 1995 года Сухарто в Ташкенте.\n"
     "Задание: кто сегодня крупнейшие торговые партнёры Узбекистана? Сравните со списком из темы 6 курса «Глобализация».",
     "The lecture:\n"
     "• India: N. Rao's visit and the basic treaty in May 1993; I. Karimov's visits in August 1993 and May 2000; in 1995 a hotel built by "
     "TATA opened in Tashkent.\n"
     "• China: diplomatic relations at the start of January 1992; I. Karimov's visit in March 1992 (about 20 documents); Li Peng's visit "
     "in April 1994, when China agreed to buy Il-76 and Il-114 aircraft assembled in Uzbekistan.\n"
     "• South Korea: diplomatic ties in 1992; I. Karimov's visit on 19 June 1992; with Daewoo the Asaka plant (making cars from 25 March "
     "1996); Kabool Textile invested 250 million dollars.\n"
     "• Japan: recognised independence in 1991, diplomatic ties in 1992; I. Karimov's visit in May 1994 and a deal with Panasonic.\n"
     "• Malaysia and Indonesia: a visit in June 1992; Suharto in Tashkent in April 1995.\n"
     "Task: who are Uzbekistan's largest trade partners today? Compare with the list in Globalisation topic 6.")),

  (L("AQSh va Yevropa", "США и Европа", "The USA and Europe"),
   L("Ma'ruza:\n"
     "• AQSh: 1992 yil 15-16 fevralda davlat kotibi J. Beyker tashrifi, diplomatik aloqalar; 1992 yil 16 martda Toshkentda birinchi bo'lib AQSh "
     "elchixonasi ochildi; 1995 yil aprelda mudofaa vaziri U. Perri tashrifi, NATOning \"Tinchlik yo'lida hamkorlik\" dasturi muhokamasi; "
     "1996 yil iyunda Vashingtonda O'zbekiston elchixonasi.\n"
     "• Germaniya: 1993 yil 28 apreldan I. Karimov tashrifi, R. fon Vayszekker va G. Kol bilan uchrashuv.\n"
     "• Fransiya: 1993 yil oktyabrda Parijda do'stlik shartnomasi.\n"
     "• Buyuk Britaniya: 1993 yil 22-25 noyabrda rasmiy tashrif.\n"
     "• Yevropa Ittifoqi a'zolarining 145 firmasi vakolatxonasi; Shveysariyada O'zbekiston Savdo uyi; 1998 yildan Oliy Majlis va "
     "Yevroparlament hamkorlik qo'mitasi.\n"
     "• Natija: 2003 yilda 80 mamlakat sheriklari bilan 2087 qo'shma korxona; 140 mamlakat bilan savdo, yiliga 6-8 mlrd dollar; chet el "
     "investitsiyasi 14 mlrd dollardan oshdi.",
     "Лекция:\n"
     "• США: 15-16 февраля 1992 года визит госсекретаря Дж. Бейкера, дипломатические отношения; 16 марта 1992 года в Ташкенте первым открыто "
     "посольство США; в апреле 1995 года визит министра обороны У. Перри, обсуждение программы НАТО «Партнёрство ради мира»; в июне 1996 "
     "года — посольство Узбекистана в Вашингтоне.\n"
     "• Германия: визит И. Каримова с 28 апреля 1993 года, встречи с Р. фон Вайцзеккером и Г. Колем.\n"
     "• Франция: в октябре 1993 года в Париже — договор о дружбе.\n"
     "• Великобритания: официальный визит 22-25 ноября 1993 года.\n"
     "• Представительства 145 фирм стран Евросоюза; Торговый дом Узбекистана в Швейцарии; с 1998 года комитет сотрудничества Олий Мажлиса "
     "и Европарламента.\n"
     "• Итог: в 2003 году 2087 совместных предприятий с партнёрами из 80 стран; торговля со 140 странами, 6-8 млрд долларов в год; "
     "иностранные инвестиции превысили 14 млрд долларов.",
     "The lecture:\n"
     "• The USA: Secretary of State J. Baker's visit and diplomatic ties on 15-16 February 1992; on 16 March 1992 the US embassy was the "
     "first to open in Tashkent; Defence Secretary W. Perry's visit in April 1995 and talks on NATO's Partnership for Peace; Uzbekistan's "
     "embassy in Washington in June 1996.\n"
     "• Germany: I. Karimov's visit from 28 April 1993, meeting R. von Weizsäcker and H. Kohl.\n"
     "• France: a friendship treaty in Paris in October 1993.\n"
     "• Britain: an official visit on 22-25 November 1993.\n"
     "• Offices of 145 firms from EU countries; Uzbekistan's Trade House in Switzerland; from 1998 a cooperation committee of the Oliy "
     "Majlis and the European Parliament.\n"
     "• The result: in 2003, 2,087 joint ventures with partners from 80 countries; trade with 140 countries, 6-8 billion dollars a year; "
     "foreign investment above 14 billion dollars.")),

  (L("Mustahkamlash uchun savol va topshiriqlar", "Вопросы и задания для закрепления", "Review questions and tasks"),
   L("• Sovuq urushdan keyin dunyoda qanday xavflar qoldi?\n"
     "• O'zbekiston geosiyosiy o'rnining uchta afzalligi va uchta qiyinchiligini ayting.\n"
     "• Tashqi siyosatning beshta tamoyilini sanang.\n"
     "• O'zbekiston qachon BMT va UNESCOga a'zo bo'ldi?\n"
     "• Markaziy Osiyoni yadro qurolidan xoli zona qilish g'oyasi qachon va qayerda aytilgan?\n"
     "• SHHT qanday tuzilgan va Toshkentda uning qaysi tuzilmasi ishlaydi?\n"
     "• MDH qachon va qanday tuzildi?\n"
     "• Qaysi davlat mustaqillikni birinchi tan oldi? Qaysi davlat Toshkentda birinchi elchixona ochdi?\n"
     "• Asaka zavodi qaysi davlat bilan hamkorlikda qurilgan?",
     "• Какие угрозы остались в мире после холодной войны?\n"
     "• Назовите три преимущества и три трудности геополитического положения Узбекистана.\n"
     "• Перечислите пять принципов внешней политики.\n"
     "• Когда Узбекистан вступил в ООН и ЮНЕСКО?\n"
     "• Когда и где высказана идея зоны, свободной от ядерного оружия, в Центральной Азии?\n"
     "• Как возникла ШОС и какая её структура работает в Ташкенте?\n"
     "• Когда и как образовано СНГ?\n"
     "• Какая страна первой признала независимость? Чьё посольство первым открылось в Ташкенте?\n"
     "• С какой страной построен завод в Асаке?",
     "• What dangers remained in the world after the Cold War?\n"
     "• Name three strengths and three difficulties of Uzbekistan's geopolitical place.\n"
     "• List five principles of its foreign policy.\n"
     "• When did Uzbekistan join the UN and UNESCO?\n"
     "• When and where was the idea of a nuclear-free Central Asia put forward?\n"
     "• How did the SCO come about, and which of its bodies works in Tashkent?\n"
     "• When and how was the CIS formed?\n"
     "• Which country first recognised independence? Whose embassy opened first in Tashkent?\n"
     "• With which country was the Asaka plant built?")),
]
