# Globallashuv, 8-mavzu: lecture "8 GLOBAL MAV" (its text is an economics article on trade with the neighbours, with the
# State Statistics Committee table, drawn as a chart by tools/history/charts.py). Two dates come from lecture 9, as marked.
from content.history.base import L, IMG

TH = [
  (L("Dars rejasi (80 daqiqa)", "План занятия (80 минут)", "Class plan (80 minutes)"),
   L("Mavzu: O'zbekiston Respublikasining Markaziy Osiyo mintaqasida tinchlik va xavfsizlikni ta'minlashdagi o'rni.\n"
     "• 1-savol (25 daqiqa): Markaziy Osiyoda tinchlik va xavfsizlikning ahamiyati; mintaqa nega birinchi o'rinda.\n"
     "• 2-savol (40 daqiqa): O'zbekistonning ustuvor vazifalari: yaxshi qo'shnichilik, savdo, qo'shma korxonalar, transport yo'laklari, "
     "to'siqlar va takliflar.\n"
     "• Animatsiya va test (15 daqiqa).",
     "Тема: роль Республики Узбекистан в обеспечении мира и безопасности в Центральной Азии.\n"
     "• Вопрос 1 (25 минут): значение мира и безопасности в Центральной Азии; почему регион на первом месте.\n"
     "• Вопрос 2 (40 минут): приоритеты Узбекистана: добрососедство, торговля, совместные предприятия, транспортные коридоры, барьеры и "
     "предложения.\n"
     "• Анимация и тест (15 минут).",
     "Topic: the Republic of Uzbekistan's role in keeping peace and security in Central Asia.\n"
     "• Question 1 (25 minutes): why peace and security in Central Asia matter; why the region comes first.\n"
     "• Question 2 (40 minutes): Uzbekistan's priorities: good-neighbourliness, trade, joint ventures, transport corridors, barriers and "
     "proposals.\n"
     "• Animation and test (15 minutes).")),

  (L("Nega mintaqa birinchi o'rinda?", "Почему регион на первом месте?", "Why does the region come first?"),
   L("Ma'ruza:\n"
     "• Xalqaro maydondagi voqealar o'ta murakkab va keng ko'lamli. Globallashuvdagi har qanday siyosiy va iqtisodiy o'zgarish Markaziy Osiyo "
     "mamlakatlariga sezilarli ta'sir qiladi.\n"
     "• Jahon bozorlarida vaziyat murakkablashmoqda, mintaqa davlatlari o'rtasidagi iqtisodiy munosabatlar tubdan o'zgarmoqda.\n"
     "• Jahondagi tub o'zgarishlar Markaziy Osiyoning o'rni va rolini oshirdi.\n"
     "• Markaziy Osiyo O'zbekiston milliy manfaatlari uchun muhim va tashqi siyosatning asosiy ustuvor yo'nalishi.\n"
     "• Xalqaro qiziqish ortib bormoqda: turli davlatlar va kuchlar bu yerda o'z manfaatini ilgari suradi, ammo ular har doim ham mintaqa "
     "manfaatiga mos kelmaydi. Shuning uchun Markaziy Osiyo davlatlari avvalo o'z manfaatlarini aniq belgilab, ichki imkoniyatlarini "
     "birlashtirishi kerak.\n"
     "Savol: nega savdo va iqtisodiy hamkorlik ham xavfsizlikning bir qismi hisoblanadi?",
     "Лекция:\n"
     "• События на международной арене крайне сложны и масштабны. Любые политические и экономические перемены при глобализации заметно "
     "влияют на страны Центральной Азии.\n"
     "• Положение на мировых рынках осложняется, экономические отношения между странами региона коренным образом меняются.\n"
     "• Глубокие перемены в мире повысили место и роль Центральной Азии.\n"
     "• Центральная Азия важна для национальных интересов Узбекистана и является главным приоритетом его внешней политики.\n"
     "• Международный интерес растёт: разные страны и силы продвигают здесь свои интересы, но они не всегда совпадают с интересами региона. "
     "Поэтому странам Центральной Азии нужно прежде всего чётко определить свои интересы и объединить внутренние возможности.\n"
     "Вопрос: почему торговля и экономическое сотрудничество тоже считаются частью безопасности?",
     "The lecture:\n"
     "• Events on the world stage are very complex and wide in scope. Any political or economic change under globalisation strongly "
     "affects the countries of Central Asia.\n"
     "• World markets are getting harder, and economic ties between the region's states are changing at the root.\n"
     "• Deep changes in the world raised Central Asia's place and role.\n"
     "• Central Asia matters for Uzbekistan's national interests and is the main priority of its foreign policy.\n"
     "• International interest is growing: many states and forces push their own interests here, but these do not always match the "
     "region's. So the Central Asian states must first define their own interests clearly and pool their own strengths.\n"
     "Question: why are trade and economic cooperation counted as part of security too?")),

  (L("\"Markaziy Osiyo\" nomi va birinchi uchrashuvlar", "Название «Центральная Азия» и первые встречи", "The name \"Central Asia\" and the first meetings"),
   L("• Dasturda: Markaziy Osiyo davlatlari rahbarlarining Toshkent uchrashuvi (1993) va uning tarixiy ahamiyati.\n"
     "• 9-ma'ruzaga ko'ra 1993 yil 4 yanvarda Toshkentda besh davlat rahbari \"O'rta Osiyo va Qozog'iston\" o'rniga yagona \"Markaziy Osiyo\" "
     "nomini qo'llashga kelishgan.\n"
     "• O'zbekiston urushdan aziyat chekkan tojik va afg'on xalqlariga muntazam insonparvarlik yordami ko'rsatib keldi.\n"
     "• 9-ma'ruzaga ko'ra Markaziy Osiyo davlat rahbarlarining birinchi Maslahat uchrashuvi 2018 yil 15 martda Astanada bo'lgan.\n"
     "Savol: nima uchun yangi nom tanlash muhim edi? Nom qanday g'oyani bildiradi - besh davlat alohidami yoki bir mintaqami?",
     "• В программе: встреча лидеров стран Центральной Азии в Ташкенте (1993) и её историческое значение.\n"
     "• По лекции 9, 4 января 1993 года в Ташкенте пять лидеров договорились вместо «Средняя Азия и Казахстан» употреблять единое название "
     "«Центральная Азия».\n"
     "• Узбекистан постоянно оказывал гуманитарную помощь пострадавшим от войны таджикскому и афганскому народам.\n"
     "• По лекции 9, первая Консультативная встреча глав государств Центральной Азии прошла 15 марта 2018 года в Астане.\n"
     "Вопрос: почему было важно выбрать новое название? Какую идею оно несёт — пять отдельных стран или один регион?",
     "• In the programme: the meeting of Central Asian leaders in Tashkent (1993) and its historical meaning.\n"
     "• By lecture 9, on 4 January 1993 in Tashkent the five leaders agreed to use the single name \"Central Asia\" instead of \"Middle Asia "
     "and Kazakhstan\".\n"
     "• Uzbekistan kept sending humanitarian aid to the Tajik and Afghan peoples who suffered from war.\n"
     "• By lecture 9, the first Consultative Meeting of the Central Asian heads of state was held in Astana on 15 March 2018.\n"
     "Question: why did choosing a new name matter? What idea does it carry: five separate countries, or one region?")),

  (L("2016: yaxshi qo'shnichilik", "2016: добрососедство", "2016: good-neighbourliness"),
   L("Ma'ruza:\n"
     "• Sh. Mirziyoyev 2016 yilgi prezidentlik saylovidan keyingi ilk chiqishlaridayoq qo'shni mamlakatlar bilan aloqalarni "
     "barqarorlashtirish haqida gapirdi.\n"
     "• 2016 yildan keyin tashqi iqtisodiy siyosatda islohotlar o'tkazildi, tashqi savdo liberallashtirildi, Markaziy Osiyo bilan iqtisodiy "
     "aloqalar ustuvor vazifa qilib belgilandi.\n"
     "• Barcha qo'shnilar bilan savdo, eksport va import hajmi ortdi; mintaqaviy savdo va integratsiya rivojlanish strategiyasining muhim "
     "qismiga aylandi.\n"
     "• Hamkorlik faqat savdoni emas, sanoat, transport, energetika va qishloq xo'jaligidagi yangi imkoniyatlarni ham ochmoqda; qo'shma "
     "loyihalar va sarmoyalar aloqalarni chuqurlashtirmoqda.\n"
     "• Davlatlarning etnik tarkibi, qulay geografik joylashuvi va iqtisodiy tizimlari o'zaro savdo istiqbolini oshiradi.",
     "Лекция:\n"
     "• Уже в первых выступлениях после президентских выборов 2016 года Ш. Мирзиёев говорил о стабилизации связей с соседними странами.\n"
     "• После 2016 года проведены реформы внешнеэкономической политики, внешняя торговля либерализована, экономические связи с Центральной "
     "Азией объявлены приоритетом.\n"
     "• Выросли торговля, экспорт и импорт со всеми соседями; региональная торговля и интеграция стали важной частью стратегии развития.\n"
     "• Сотрудничество открывает новые возможности не только в торговле, но и в промышленности, транспорте, энергетике и сельском хозяйстве; "
     "совместные проекты и инвестиции углубляют связи.\n"
     "• Этнический состав стран, удобное географическое положение и экономические системы повышают перспективы взаимной торговли.",
     "The lecture:\n"
     "• In his very first speeches after the 2016 presidential election Sh. Mirziyoyev spoke of steadying ties with the neighbouring "
     "countries.\n"
     "• After 2016 foreign economic policy was reformed, foreign trade was liberalised and economic ties with Central Asia were made a "
     "priority.\n"
     "• Trade, exports and imports grew with every neighbour; regional trade and integration became a key part of the development "
     "strategy.\n"
     "• Cooperation opens new chances not only in trade but in industry, transport, energy and farming; joint projects and investment "
     "deepen the ties.\n"
     "• The countries' ethnic make-up, convenient geography and economic systems raise the prospects of mutual trade.")),

  (L("Savdo raqamlarda", "Торговля в цифрах", "Trade in numbers"),
   L("Ma'ruzadagi jadval (Davlat statistika qo'mitasi):\n"
     "• O'zbekiston umumiy tashqi savdosi 2015 yilda 24 924 mln dollar, 2024 yilda 65 934 mln dollar - o'n yilda salkam 3 barobar.\n"
     "• Qozog'iston: 2697 dan 4278 mln gacha (1,5 barobar).\n"
     "• Turkmaniston: 320 dan 1148 mln gacha.\n"
     "• Qirg'iziston: 136 dan 846 mln gacha (2023 yilda 968, 2022 yilda 1263) - 6 barobardan ko'p.\n"
     "• Tojikiston: 167 dan 702 mln gacha.\n"
     "O'sish ayniqsa 2017 yildan tezlashdi.",
     "Таблица лекции (Госкомстат):\n"
     "• Общая внешняя торговля Узбекистана: 24 924 млн долларов в 2015 году, 65 934 млн в 2024 году — почти в 3 раза за десять лет.\n"
     "• Казахстан: с 2697 до 4278 млн (в 1,5 раза).\n"
     "• Туркменистан: с 320 до 1148 млн.\n"
     "• Кыргызстан: с 136 до 846 млн (968 в 2023 году, 1263 в 2022 году) — более чем в 6 раз.\n"
     "• Таджикистан: с 167 до 702 млн.\n"
     "Рост особенно ускорился после 2017 года.",
     "The lecture's table (State Statistics Committee):\n"
     "• Uzbekistan's total foreign trade: 24,924 million dollars in 2015, 65,934 million in 2024, almost 3 times in ten years.\n"
     "• Kazakhstan: from 2,697 to 4,278 million (1.5 times).\n"
     "• Turkmenistan: from 320 to 1,148 million.\n"
     "• Kyrgyzstan: from 136 to 846 million (968 in 2023, 1,263 in 2022), more than 6 times.\n"
     "• Tajikistan: from 167 to 702 million.\n"
     "Growth sped up above all after 2017."),
  ),

  (L("Grafikni o'qing", "Прочитайте график", "Read the chart"),
   L("Savollar: 2020 yilda (pandemiya) qaysi qo'shnilar bilan savdo kamaydi, qaysilari bilan o'sdi? Qaysi ikki davlat bilan savdo 2022 "
     "yildan beri pasaymoqda? Qaysi yili Turkmaniston yana Qirg'izistonni ortda qoldirdi? (Grafikni kattalashtirish uchun ustiga bosing.)",
     "Вопросы: с какими соседями торговля в 2020 году (пандемия) упала, а с какими выросла? С какими двумя странами торговля снижается с "
     "2022 года? В каком году Туркменистан снова обогнал Кыргызстан? (Нажмите на график, чтобы увеличить.)",
     "Questions: in 2020 (the pandemic), with which neighbours did trade fall and with which did it grow? With which two countries has "
     "trade been falling since 2022? In which year did Turkmenistan pull ahead of Kyrgyzstan again? (Click the chart to enlarge it.)"),
   IMG("g8_savdo", L("Ma'ruzadagi jadval asosida chizilgan: O'zbekistonning qo'shnilar bilan savdosi, 2015–2024, mln dollar",
                     "Построено по таблице лекции: торговля Узбекистана с соседями, 2015–2024, млн долларов",
                     "Drawn from the lecture's table: Uzbekistan's trade with its neighbours, 2015–2024, million dollars"), per_lang=True)),

  (L("Eksport va import", "Экспорт и импорт", "Exports and imports"),
   L("Ma'ruza (1- va 2-chizmalar):\n"
     "• Qo'shnilar bilan savdoning katta qismini O'zbekiston eksporti tashkil qiladi - bu iqtisodiyot rivojlanayotganini ko'rsatadi.\n"
     "• Qozog'iston - eng yirik hamkor: eksport 2015 yildan keyin biroz pasayib, 2020 yildan barqaror o'sdi.\n"
     "• Qirg'izistonga eksport 2018 yildan keskin o'sdi, 2022 yilda eng yuqori nuqtaga yetdi, 2024 yilda sezilarli pasaydi.\n"
     "• Tojikiston bilan savdo sekin, lekin barqaror o'sdi.\n"
     "• Importda yetakchilar Qozog'iston va Turkmaniston. Qozog'istondan import 2019 yildan keskin oshib, 2022 yilda cho'qqiga chiqdi.\n"
     "• Turkmanistondan import 2020 yildan barqaror oshib, 2024 yilda 1 mlrd dollardan oshdi.\n"
     "• Qirg'iziston va Tojikistondan import kam, lekin 2018 yildan asta o'smoqda: O'zbekiston aloqalarni diversifikatsiya qilmoqda.",
     "Лекция (диаграммы 1 и 2):\n"
     "• Большую часть торговли с соседями составляет экспорт Узбекистана — это показывает, что экономика развивается.\n"
     "• Казахстан — крупнейший партнёр: экспорт после 2015 года немного снизился, а с 2020 года стабильно растёт.\n"
     "• Экспорт в Кыргызстан резко вырос с 2018 года, достиг максимума в 2022 году, в 2024 году заметно снизился.\n"
     "• Торговля с Таджикистаном росла медленно, но стабильно.\n"
     "• Лидеры импорта — Казахстан и Туркменистан. Импорт из Казахстана резко вырос с 2019 года и достиг пика в 2022 году.\n"
     "• Импорт из Туркменистана стабильно растёт с 2020 года и в 2024 году превысил 1 млрд долларов.\n"
     "• Импорт из Кыргызстана и Таджикистана невелик, но с 2018 года постепенно растёт: Узбекистан диверсифицирует связи.",
     "The lecture (charts 1 and 2):\n"
     "• Most of the trade with the neighbours is Uzbekistan's exports, a sign that the economy is growing.\n"
     "• Kazakhstan is the biggest partner: exports dipped after 2015 and have grown steadily since 2020.\n"
     "• Exports to Kyrgyzstan rose sharply from 2018, peaked in 2022 and fell clearly in 2024.\n"
     "• Trade with Tajikistan grew slowly but steadily.\n"
     "• Kazakhstan and Turkmenistan lead in imports. Imports from Kazakhstan rose sharply from 2019 and peaked in 2022.\n"
     "• Imports from Turkmenistan have grown steadily since 2020 and passed 1 billion dollars in 2024.\n"
     "• Imports from Kyrgyzstan and Tajikistan are small but have grown slowly since 2018: Uzbekistan is spreading its ties.")),

  (L("Qo'shma korxonalar", "Совместные предприятия", "Joint ventures"),
   L("Ma'ruza (tarix fanlari doktori G'. R. Mirzayev tadqiqotlari asosida): 2023 yil 1 yanvar holatiga O'zbekistonda Markaziy Osiyo "
     "davlatlari ishtirokidagi qo'shma korxonalar:\n"
     "• Qozog'iston bilan - 1258;\n"
     "• Qirg'iziston bilan - 320;\n"
     "• Tojikiston bilan - 305;\n"
     "• Turkmaniston bilan - 181.\n"
     "Bu raqamlar mintaqa iqtisodiyotining o'zaro bog'liqligi ortayotganini ko'rsatadi.\n"
     "Ma'ruzada jami \"15 801 ta\" deyilgan, ammo to'rt raqam yig'indisi 2064; 15 801 barcha xorijiy qo'shma korxonalar soni bo'lishi mumkin "
     "(o'qituvchi tekshirsin).\n"
     "Hisoblang: Qozog'iston bilan qo'shma korxonalar qolgan uch davlat bilan birgalikdagidan necha barobar ko'p?",
     "Лекция (по исследованиям доктора исторических наук Г. Р. Мирзаева): на 1 января 2023 года в Узбекистане работали совместные "
     "предприятия с участием стран Центральной Азии:\n"
     "• с Казахстаном — 1258;\n"
     "• с Кыргызстаном — 320;\n"
     "• с Таджикистаном — 305;\n"
     "• с Туркменистаном — 181.\n"
     "Эти цифры показывают растущую взаимосвязь экономик региона.\n"
     "В лекции итог — «15 801», но сумма четырёх чисел — 2064; 15 801 может быть числом всех совместных предприятий с иностранным капиталом "
     "(проверить преподавателю).\n"
     "Посчитайте: во сколько раз совместных предприятий с Казахстаном больше, чем с тремя другими странами вместе?",
     "The lecture (from the research of G. R. Mirzayev, Doctor of History): on 1 January 2023 Uzbekistan had joint ventures with Central "
     "Asian partners:\n"
     "• with Kazakhstan, 1,258;\n"
     "• with Kyrgyzstan, 320;\n"
     "• with Tajikistan, 305;\n"
     "• with Turkmenistan, 181.\n"
     "These figures show the region's economies growing more linked.\n"
     "The lecture gives a total of \"15,801\", but the four numbers add up to 2,064; 15,801 may be the number of all joint ventures with "
     "foreign capital (teacher to check).\n"
     "Work it out: how many times more joint ventures are there with Kazakhstan than with the other three together?")),

  (L("Transport yo'laklari", "Транспортные коридоры", "Transport corridors"),
   L("Ma'ruza:\n"
     "• Iqtisodiy hamkorlikni kengaytirishda transport va logistika infratuzilmasi muhim.\n"
     "• \"Xitoy - Qirg'iziston - O'zbekiston\" transport yo'lagi janubiy va sharqiy savdo yo'llariga chiqishni kengaytiradi va O'zbekistonning "
     "mintaqaviy va global savdodagi mavqeini mustahkamlaydi.\n"
     "• U orqali O'zbekiston dengiz portlariga yo'l ochib, Janubi-Sharqiy Osiyo bilan savdoni rivojlantira oladi.\n"
     "• Turkmaniston orqali Kaspiy dengiziga chiqish imkoniyati bor; uni ko'rib chiqib amalga oshirish savdoni yaxshilaydi.\n"
     "• Mintaqa hamkorligi faqat energetikani emas, savdo, tranzit, bojxona va chegara to'lovlarini ham qamraydi; XXI asrda bular eng "
     "dolzarb muammolardan biri.\n"
     "Xaritada toping: Toshkentdan Kaspiy dengiziga va Xitoy portlariga qaysi davlatlar orqali yetib boriladi?",
     "Лекция:\n"
     "• Для расширения экономического сотрудничества важна транспортно-логистическая инфраструктура.\n"
     "• Транспортный коридор «Китай — Кыргызстан — Узбекистан» расширяет выход к южным и восточным торговым путям и укрепляет место "
     "Узбекистана в региональной и мировой торговле.\n"
     "• Через него Узбекистан открывает путь к морским портам и может развивать торговлю с Юго-Восточной Азией.\n"
     "• Есть возможность выхода к Каспийскому морю через Туркменистан; её изучение и реализация улучшат торговлю.\n"
     "• Сотрудничество региона касается не только энергетики, но и торговли, транзита, таможни и пограничных сборов; в XXI веке это одна "
     "из самых острых проблем.\n"
     "Найдите на карте: через какие страны из Ташкента можно добраться до Каспийского моря и до портов Китая?",
     "The lecture:\n"
     "• Transport and logistics infrastructure matters for widening economic cooperation.\n"
     "• The China–Kyrgyzstan–Uzbekistan transport corridor widens access to southern and eastern trade routes and strengthens Uzbekistan's "
     "place in regional and world trade.\n"
     "• Through it Uzbekistan opens a way to sea ports and can grow trade with Southeast Asia.\n"
     "• A way to the Caspian Sea through Turkmenistan exists; studying and using it would improve trade.\n"
     "• Regional cooperation covers not only energy but trade, transit, customs and border charges; in the 21st century these are among "
     "the most pressing problems.\n"
     "Find it on a map: through which countries can one get from Tashkent to the Caspian Sea, and to China's ports?")),

  (L("To'siqlar", "Барьеры", "Barriers"),
   L("Ma'ruza xulosasi: integratsiya kuchaymoqda, ammo hali to'liq salohiyatiga yetmagan. Sabablari:\n"
     "• JST: O'zbekiston va Turkmaniston JST a'zosi emas, Qozog'iston, Qirg'iziston va Tojikiston esa a'zo - savdo qoidalari farq qiladi.\n"
     "• Sanoat ishlab chiqarish bazasi hali zamonaviylashmagan.\n"
     "• Iqtisodiy tuzilmalar o'xshash: eksport va import tovarlari tarkibi bir-biriga yaqin, bu o'zaro raqobatga olib keladi.\n"
     "• Dengiz savdo yo'llariga to'g'ridan-to'g'ri chiqish yo'q.\n"
     "Ma'ruzada tilga olingan tadqiqotlar: Lyu Szunxia (Markaziy Osiyoda energiya diplomatiyasi), G'. R. Mirzayev (O'zbekistonning qo'shnilar "
     "bilan iqtisodiy va madaniy-gumanitar hamkorligi tarixi).\n"
     "Savol: nega bir xil mahsulot ishlab chiqaradigan qo'shnilar bir-biri bilan kam savdo qiladi?",
     "Вывод лекции: интеграция усиливается, но ещё не достигла полного потенциала. Причины:\n"
     "• ВТО: Узбекистан и Туркменистан не члены ВТО, а Казахстан, Кыргызстан и Таджикистан — члены; правила торговли различаются.\n"
     "• Промышленная база ещё не модернизирована.\n"
     "• Экономические структуры похожи: состав экспорта и импорта близок, это ведёт к взаимной конкуренции.\n"
     "• Нет прямого выхода к морским торговым путям.\n"
     "Исследования, названные в лекции: Лю Цзунься (энергетическая дипломатия в Центральной Азии), Г. Р. Мирзаев (история экономического и "
     "культурно-гуманитарного сотрудничества Узбекистана с соседями).\n"
     "Вопрос: почему соседи, производящие одни и те же товары, мало торгуют друг с другом?",
     "The lecture's conclusion: integration is growing but has not yet reached its full potential. The reasons:\n"
     "• The WTO: Uzbekistan and Turkmenistan are not members, while Kazakhstan, Kyrgyzstan and Tajikistan are, so trade rules differ.\n"
     "• The industrial base is not yet modernised.\n"
     "• The economies are alike: exports and imports are similar, which makes the neighbours compete.\n"
     "• There is no direct access to sea trade routes.\n"
     "Research named in the lecture: Liu Zongxia (energy diplomacy in Central Asia), G. R. Mirzayev (the history of Uzbekistan's economic, "
     "cultural and humanitarian cooperation with its neighbours).\n"
     "Question: why do neighbours that make the same goods trade little with each other?")),

  (L("Takliflar", "Предложения", "Proposals"),
   L("Ma'ruzadagi takliflar:\n"
     "• Qo'shni davlatlar hududi orqali dengizga chiqish yo'llarini rivojlantirish bo'yicha aloqalarni mustahkamlash.\n"
     "• Turkmaniston bilan savdo istiqboli yuqori: u yerga meva-sabzavot, boshqa oziq-ovqat, kiyim-kechak va trikotaj, o'g'it va kimyo "
     "mahsulotlarini eksport qilish; u yerdan mineral yoqilg'i, moy va distillatlar, plastmassa, shisha va neft kimyosi mahsulotlarini "
     "import qilish foydali, chunki Turkmanistonda kimyo sanoatiga xorijiy sarmoya kiritilgan.\n"
     "• Tovarlar o'xshash bo'lgani uchun sanoat kooperatsiyasini rivojlantirish: tuz, oltingugurt, tuproq, shisha, gips, ohak va sement, "
     "plastmassa ishlab chiqarishda hamkorlik.\n"
     "Topshiriq: guruhlarga bo'lining. Har bir guruh bitta qo'shni davlat uchun \"nima sotamiz - nima olamiz\" ro'yxatini tuzsin.",
     "Предложения лекции:\n"
     "• Укреплять связи по развитию путей к морю через территорию соседних стран.\n"
     "• Торговля с Туркменистаном перспективна: экспортировать туда фрукты и овощи, другие продукты, одежду и трикотаж, удобрения и химию; "
     "выгодно ввозить оттуда минеральное топливо, масла и дистилляты, пластмассы, стекло и продукты нефтехимии, так как в химическую "
     "промышленность Туркменистана вложены иностранные инвестиции.\n"
     "• Раз товары похожи, развивать промышленную кооперацию: сотрудничать в производстве соли, серы, грунта, стекла, гипса, извести и "
     "цемента, пластмасс.\n"
     "Задание: разделитесь на группы. Каждая группа составит для одной соседней страны список «что продаём — что покупаем».",
     "Proposals from the lecture:\n"
     "• Strengthen ties for building routes to the sea through the neighbours' territory.\n"
     "• Trade with Turkmenistan has good prospects: export fruit and vegetables, other food, clothing and knitwear, fertilisers and "
     "chemicals; import mineral fuels, oils and distillates, plastics, glass and petrochemicals, since foreign money has gone into "
     "Turkmenistan's chemical industry.\n"
     "• Since the goods are alike, build industrial cooperation: work together in making salt, sulphur, earths, glass, gypsum, lime and "
     "cement, and plastics.\n"
     "Task: split into groups. Each group draws up a \"what we sell, what we buy\" list for one neighbouring country.")),

  (L("Mustahkamlash uchun savol va topshiriqlar", "Вопросы и задания для закрепления", "Review questions and tasks"),
   L("• Nega Markaziy Osiyo O'zbekiston tashqi siyosatining asosiy ustuvor yo'nalishi?\n"
     "• 1993 yilgi Toshkent uchrashuvida qanday kelishuvga erishildi?\n"
     "• 2016 yildan keyin qo'shnilar bilan munosabatlarda nima o'zgardi?\n"
     "• 2015–2024 yillarda qaysi qo'shni bilan savdo eng ko'p, qaysi biri bilan eng tez o'sdi?\n"
     "• \"Xitoy - Qirg'iziston - O'zbekiston\" yo'lagi nima beradi?\n"
     "• Mintaqaviy integratsiyaga to'sqinlik qiluvchi to'rt omilni ayting.\n"
     "• Sanoat kooperatsiyasi o'xshash iqtisodiyotlar muammosini qanday hal qiladi?",
     "• Почему Центральная Азия — главный приоритет внешней политики Узбекистана?\n"
     "• О чём договорились на Ташкентской встрече 1993 года?\n"
     "• Что изменилось в отношениях с соседями после 2016 года?\n"
     "• С каким соседом в 2015–2024 годах торговля больше всего, а с каким росла быстрее всего?\n"
     "• Что даёт коридор «Китай — Кыргызстан — Узбекистан»?\n"
     "• Назовите четыре фактора, мешающих региональной интеграции.\n"
     "• Как промышленная кооперация решает проблему похожих экономик?",
     "• Why is Central Asia the main priority of Uzbekistan's foreign policy?\n"
     "• What was agreed at the Tashkent meeting of 1993?\n"
     "• What changed in relations with the neighbours after 2016?\n"
     "• In 2015–2024, with which neighbour was trade largest, and with which did it grow fastest?\n"
     "• What does the China–Kyrgyzstan–Uzbekistan corridor give?\n"
     "• Name four factors that hold back regional integration.\n"
     "• How does industrial cooperation solve the problem of similar economies?")),
]
