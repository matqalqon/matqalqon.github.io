# Globallashuv, 13-mavzu: lecture "13-mavzu. Yangi O'zbekiston va turkiy dunyo mamlakatlari hamkorligi".
# The trade chart is drawn from the lecture's figures by tools/history/charts.py. Where the lecture is dated or its figures disagree,
# the text says so for the teacher.
from content.history.base import L, IMG

TH = [
  (L("Dars rejasi (80 daqiqa)", "План занятия (80 минут)", "Class plan (80 minutes)"),
   L("Mavzu: Yangi O'zbekiston va turkiy dunyo mamlakatlari hamkorligi.\n"
     "• 1-savol (20 daqiqa): Turkiy tilli davlatlar hamkorlik kengashining tuzilishi.\n"
     "• 2-savol (25 daqiqa): Turkiy davlatlar tashkilotining (TDT) rivojlanish bosqichlari.\n"
     "• 3-savol (20 daqiqa): O'zbekistonning TDTdagi ishtiroki va faoliyat yo'nalishlari.\n"
     "• Animatsiya va test (15 daqiqa).",
     "Тема: сотрудничество Нового Узбекистана со странами тюркского мира.\n"
     "• Вопрос 1 (20 минут): создание Совета сотрудничества тюркоязычных государств.\n"
     "• Вопрос 2 (25 минут): этапы развития Организации тюркских государств (ОТГ).\n"
     "• Вопрос 3 (20 минут): участие Узбекистана в ОТГ и направления его работы.\n"
     "• Анимация и тест (15 минут).",
     "Topic: New Uzbekistan's cooperation with the countries of the Turkic world.\n"
     "• Question 1 (20 minutes): how the Cooperation Council of Turkic-Speaking States was set up.\n"
     "• Question 2 (25 minutes): the stages of the Organization of Turkic States (OTS).\n"
     "• Question 3 (20 minutes): Uzbekistan's part in the OTS and its lines of work.\n"
     "• Animation and test (15 minutes).")),

  (L("Turkiy kengash: Naxichevan, 2009", "Тюркский совет: Нахичевань, 2009", "The Turkic Council: Nakhchivan, 2009"),
   L("Ma'ruza:\n"
     "• Turkiy tilli davlatlar hamkorlik kengashi (Turkiy kengash) - davlatlararo tashkilot. Maqsadi: turkiyzabon mamlakatlar o'rtasida "
     "savdo-iqtisodiy, transport-kommunikatsiya, energetika, turizm, madaniy-gumanitar hamkorlikni kengaytirish, keng mintaqada tinchlik va "
     "xavfsizlik uchun harakatlarni muvofiqlashtirish.\n"
     "• 2009 yil 3 oktabrda Ozarbayjonning Naxichevan shahrida \"Turkiy tilli davlatlar hamkorlik kengashini tuzish to'g'risidagi "
     "Naxichevan bitimi\" qabul qilindi. Muqaddimada a'zolarning BMT Ustavidagi maqsad va tamoyillarga rioya qilishi mustahkamlangan.\n"
     "• Bitimda a'zolarning demokratik qadriyatlar, inson huquqlari, qonun ustuvorligi va samarali boshqaruvga sodiqligi qayd etilgan.\n"
     "• Turkiy kengash - tarixda ilk marta tuzilgan turkiy tilli davlatlarning ixtiyoriy birlashmasi.\n"
     "• Ma'ruza raqamlari: a'zolar aholisi 150 mln ga yaqin, hududi 4,3 mln km², nominal YaIM 1 trln dollar, kishi boshiga salkam 9 ming "
     "dollar.",
     "Лекция:\n"
     "• Совет сотрудничества тюркоязычных государств (Тюркский совет) — межгосударственная организация. Цель: расширять сотрудничество "
     "тюркоязычных стран в торговле и экономике, транспорте и коммуникациях, энергетике, туризме, культуре, координировать усилия ради мира "
     "и безопасности в широком регионе.\n"
     "• 3 октября 2009 года в азербайджанском городе Нахичевань принято «Нахичеванское соглашение о создании Совета сотрудничества "
     "тюркоязычных государств». В преамбуле закреплено соблюдение членами целей и принципов Устава ООН.\n"
     "• В соглашении отмечена приверженность членов демократическим ценностям, правам человека, верховенству закона и эффективному "
     "управлению.\n"
     "• Тюркский совет — первое в истории добровольное объединение тюркоязычных государств.\n"
     "• Цифры лекции: население членов около 150 млн, территория 4,3 млн км², номинальный ВВП 1 трлн долларов, на душу — почти 9 тысяч "
     "долларов.",
     "The lecture:\n"
     "• The Cooperation Council of Turkic-Speaking States (the Turkic Council) is an intergovernmental organisation. Its aim: wider "
     "cooperation of the Turkic-speaking countries in trade and the economy, transport and communications, energy, tourism and culture, "
     "and joint efforts for peace and security in the wider region.\n"
     "• On 3 October 2009, in the Azerbaijani city of Nakhchivan, the \"Nakhchivan Agreement on the Establishment of the Cooperation "
     "Council of Turkic-Speaking States\" was adopted. Its preamble binds the members to the aims and principles of the UN Charter.\n"
     "• The agreement records the members' commitment to democratic values, human rights, the rule of law and good governance.\n"
     "• The Turkic Council is the first voluntary union of Turkic-speaking states in history.\n"
     "• The lecture's figures: the members have about 150 million people, 4.3 million km², a nominal GDP of 1 trillion dollars, nearly "
     "9 thousand dollars a head.")),

  (L("Naxichevan bitimining vazifalari", "Задачи Нахичеванского соглашения", "The tasks of the Nakhchivan Agreement"),
   L("Ma'ruzadagi to'qqiz vazifa:\n"
     "• o'zaro ishonch va do'stlikni mustahkamlash;\n"
     "• tashqi siyosatda umumiy pozitsiyani ishlab chiqish;\n"
     "• xalqaro terrorizm, separatizm, ekstremizm va transchegaraviy jinoyatchilikka qarshi kurashni muvofiqlashtirish;\n"
     "• umumiy manfaatli barcha sohalarda mintaqaviy va ikki tomonlama hamkorlik;\n"
     "• savdo va sarmoya uchun qulay sharoit;\n"
     "• har tomonlama, muvozanatli iqtisodiy o'sish, ijtimoiy va madaniy rivojlanish;\n"
     "• fan, texnika, ta'lim, sog'liqni saqlash, madaniyat, sport va turizm aloqalari;\n"
     "• ommaviy axborot vositalarining hamkorligi;\n"
     "• huquqiy ma'lumot almashish va huquqiy hamkorlik.\n"
     "Topshiriq: bu vazifalarni uch guruhga ajrating: siyosat va xavfsizlik, iqtisod, gumanitar soha.",
     "Девять задач по лекции:\n"
     "• укреплять взаимное доверие и дружбу;\n"
     "• вырабатывать общую позицию по внешнеполитическим вопросам;\n"
     "• координировать борьбу с международным терроризмом, сепаратизмом, экстремизмом и трансграничной преступностью;\n"
     "• развивать региональное и двустороннее сотрудничество во всех сферах общего интереса;\n"
     "• создавать благоприятные условия для торговли и инвестиций;\n"
     "• обеспечивать всесторонний, сбалансированный экономический рост, социальное и культурное развитие;\n"
     "• расширять связи в науке, технике, образовании, здравоохранении, культуре, спорте и туризме;\n"
     "• поощрять взаимодействие СМИ;\n"
     "• содействовать обмену правовой информацией и правовому сотрудничеству.\n"
     "Задание: разделите задачи на три группы: политика и безопасность, экономика, гуманитарная сфера.",
     "Nine tasks, by the lecture:\n"
     "• strengthen mutual trust and friendship;\n"
     "• work out a common position on foreign policy;\n"
     "• coordinate the fight against international terrorism, separatism, extremism and cross-border crime;\n"
     "• develop regional and bilateral cooperation in every field of common interest;\n"
     "• create good conditions for trade and investment;\n"
     "• secure all-round, balanced economic growth and social and cultural development;\n"
     "• widen ties in science, technology, education, health, culture, sport and tourism;\n"
     "• encourage cooperation between the media;\n"
     "• help exchange legal information and develop legal cooperation.\n"
     "Task: sort the tasks into three groups: politics and security, the economy, the humanitarian field.")),

  (L("Tashkilotgacha: sammitlar, 1992 - 2010", "До организации: саммиты 1992–2010", "Before the organisation: summits, 1992–2010"),
   L("Ma'ruza: shakllanish SSSR qulashidan va 1992 yilda Anqarada bo'lgan turkiy tilli davlatlar rahbarlarining sammitidan boshlandi - "
     "Ozarbayjon, Qozog'iston, Qirg'iziston, Turkmaniston, Turkiya va O'zbekiston prezidentlari qatnashdi.\n"
     "Keyingi uchrashuvlar:\n"
     "• 1994, 2001, 2010 - Istanbul;\n"
     "• 1995 - Bishkek;\n"
     "• 1996 - Toshkent;\n"
     "• 1998 - Ostona;\n"
     "• 2000 - Boku;\n"
     "• 2006 - Antaliya.\n"
     "Tashkilot tuzilishiga ko'ra rivojlanishni shartli ravishda uch bosqichga bo'lish mumkin (keyingi sahifalar).\n"
     "Topshiriq: shu shaharlarni xaritada toping va sammitlar qaysi mamlakatlarda ko'p o'tganini sanang.",
     "Лекция: становление началось после распада СССР и саммита глав тюркоязычных государств в Анкаре в 1992 году — участвовали президенты "
     "Азербайджана, Казахстана, Кыргызстана, Туркменистана, Турции и Узбекистана.\n"
     "Следующие встречи:\n"
     "• 1994, 2001, 2010 — Стамбул;\n"
     "• 1995 — Бишкек;\n"
     "• 1996 — Ташкент;\n"
     "• 1998 — Астана;\n"
     "• 2000 — Баку;\n"
     "• 2006 — Анталья.\n"
     "После создания организации развитие условно делится на три этапа (следующие страницы).\n"
     "Задание: найдите эти города на карте и посчитайте, в каких странах саммитов было больше.",
     "The lecture: the process began after the fall of the USSR and the 1992 summit of the leaders of the Turkic-speaking states in "
     "Ankara, attended by the presidents of Azerbaijan, Kazakhstan, Kyrgyzstan, Turkmenistan, Turkey and Uzbekistan.\n"
     "Later meetings:\n"
     "• 1994, 2001, 2010: Istanbul;\n"
     "• 1995: Bishkek;\n"
     "• 1996: Tashkent;\n"
     "• 1998: Astana;\n"
     "• 2000: Baku;\n"
     "• 2006: Antalya.\n"
     "Once the organisation was founded, its growth falls roughly into three stages (next pages).\n"
     "Task: find these cities on the map and count which countries held the most summits.")),

  (L("I bosqich: 2009 - 2016", "Этап I: 2009–2016", "Stage I: 2009–2016"),
   L("Ma'ruza:\n"
     "• Tashkilot dastlab Turkiy tilli davlatlar hamkorlik kengashi (TTDHK) edi: 2009 yil 3 oktabrda Naxichevanda tuzilgan.\n"
     "• Faoliyat tamoyillari 2010 yil 16 sentabrdagi Istanbul deklaratsiyasida aks etgan.\n"
     "• Kengash huzurida: Xalqaro turkiy madaniyat tashkiloti (TURKSOY), Turkiy tilli davlatlar Parlament assambleyasi, Turkiy "
     "ishbilarmonlar kengashi.\n"
     "• O'zbekiston taklif qilingan, lekin 2019 yilgacha kengashga kirmagan. Ma'ruza fikricha bu ichki va tashqi omillar natijasi edi; "
     "ekspertlar Toshkent va Anqara munosabatlarida \"birmuncha keskinlik\" bo'lganini aytishadi.\n"
     "Savol: nega bir tashkilotga darhol kirmaslik ham tashqi siyosatdagi tanlov bo'lishi mumkin?",
     "Лекция:\n"
     "• Сначала организация называлась Совет сотрудничества тюркоязычных государств (ССТГ): создан 3 октября 2009 года в Нахичевани.\n"
     "• Принципы работы отражены в Стамбульской декларации 16 сентября 2010 года.\n"
     "• При Совете: Международная организация тюркской культуры (ТЮРКСОЙ), Парламентская ассамблея тюркоязычных стран, Тюркский деловой "
     "совет.\n"
     "• Узбекистан был приглашён, но до 2019 года в Совет не входил. По лекции, это было следствием ряда внутренних и внешних факторов; "
     "эксперты отмечают «некоторую напряжённость» в отношениях Ташкента и Анкары.\n"
     "Вопрос: почему не вступать сразу в организацию — тоже может быть выбором во внешней политике?",
     "The lecture:\n"
     "• The organisation began as the Cooperation Council of Turkic-Speaking States, founded on 3 October 2009 in Nakhchivan.\n"
     "• Its principles are set out in the Istanbul Declaration of 16 September 2010.\n"
     "• Attached to the Council: the International Organization of Turkic Culture (TURKSOY), the Parliamentary Assembly of Turkic-"
     "Speaking Countries and the Turkic Business Council.\n"
     "• Uzbekistan was invited but did not join until 2019. In the lecture's view this came from several internal and external factors; "
     "experts note \"some tension\" between Tashkent and Ankara.\n"
     "Question: why can not joining an organisation at once also be a foreign-policy choice?")),

  (L("II bosqich: 2016 - 2018", "Этап II: 2016–2018", "Stage II: 2016–2018"),
   L("Ma'ruza:\n"
     "• 2016 yilda hokimiyat almashgach O'zbekiston xalqaro tuzilmalarda faolroq qatnashish yo'lini tanladi.\n"
     "• 2018 yilda Prezident Sh. Mirziyoyev Qirg'izistonning Cho'lponota shahridagi sammitda faxriy mehmon sifatida qatnashib, Turkiy "
     "kengash doirasidagi hamkorlikdan manfaatdorligini aytdi.\n"
     "• Kengash a'zolari bilan tovar ayirboshlash 40% ga o'sdi; iqtisod, turizm, fan va ta'limdagi hamkorlik a'zolikka zamin yaratdi.\n"
     "• Qirg'izistonning sobiq prezidenti S. Jeenbekov: O'zbekistonning qo'shilishi tashkilotga yangi nafas beradi.\n"
     "Topshiriq: 2016 yildan keyingi qaysi tashqi siyosiy o'zgarishlarni boshqa mavzulardan bilasiz (8-9-mavzular: Markaziy Osiyo)?",
     "Лекция:\n"
     "• После смены власти в 2016 году Узбекистан выбрал путь более активного участия в международных структурах.\n"
     "• В 2018 году Президент Ш. Мирзиёев как почётный гость участвовал в саммите в Чолпон-Ате (Кыргызстан) и заявил о заинтересованности "
     "во взаимовыгодном сотрудничестве в рамках Тюркского совета.\n"
     "• Товарооборот с членами Совета вырос на 40%; сотрудничество в экономике, туризме, науке и образовании подготовило членство.\n"
     "• Бывший президент Кыргызстана С. Жээнбеков: вступление Узбекистана даст организации новое дыхание.\n"
     "Задание: какие внешнеполитические перемены после 2016 года вы знаете из других тем (темы 8–9: Центральная Азия)?",
     "The lecture:\n"
     "• After the change of leadership in 2016, Uzbekistan chose to take a more active part in international bodies.\n"
     "• In 2018 President Sh. Mirziyoyev attended the summit in Cholpon-Ata (Kyrgyzstan) as guest of honour and said Uzbekistan was "
     "interested in cooperation within the Turkic Council.\n"
     "• Trade with the Council's members grew by 40%; cooperation in the economy, tourism, science and education prepared membership.\n"
     "• Kyrgyzstan's former president S. Jeenbekov said Uzbekistan's joining would give the organisation new breath.\n"
     "Task: which foreign-policy changes after 2016 do you know from other topics (topics 8–9: Central Asia)?")),

  (L("III bosqich: 2019 - 2024, a'zolik", "Этап III: 2019–2024, членство", "Stage III: 2019–2024, membership"),
   L("Ma'ruza:\n"
     "• 2019 yilda O'zbekiston to'la huquqli a'zo bo'ldi; sentabrda Naxichevan bitimini ratifikatsiya qildi.\n"
     "• Qisqa davrda eng faol a'zolardan biriga aylandi: 2019 yil oktabrda Bokudagi sammitda Xiva Turkiy dunyoning madaniy poytaxti "
     "maqomini oldi.\n"
     "• 2020 yil 10 aprelda koronavirusga qarshi navbatdan tashqari sammitda Prezident sog'liqni saqlash vazirliklari o'rtasida ma'lumot "
     "va tajriba almashishni taklif qildi.\n"
     "• 2021 yil 31 martda Turkiston (Qozog'iston) shahrida norasmiy sammit onlayn o'tdi. Turkiston - Ahmad Yassaviy tug'ilgan va dafn "
     "etilgan shahar; Navoiy uni \"Turkiston mulkining shayx-ul mashoyixi\" degan, Amir Temur qabri ustiga maqbara qurdirgan (maqbara "
     "YuNESKO ro'yxatida).\n"
     "• 2021 yilda TTDHK Turkiy davlatlar tashkilotiga (TDT) aylantirildi.\n"
     "• Ma'ruza a'zolar haqida: Turkiya, O'zbekiston, Ozarbayjon, Qozog'iston, Qirg'iziston - to'la a'zo; Vengriya kuzatuvchi; "
     "Turkmaniston mehmon. (Ma'ruza eskirgan: Turkmaniston 2021 yildan kuzatuvchi; o'qituvchi tekshirsin.)",
     "Лекция:\n"
     "• В 2019 году Узбекистан стал полноправным членом; в сентябре ратифицировал Нахичеванское соглашение.\n"
     "• За короткое время стал одним из самых активных членов: на саммите в Баку в октябре 2019 года Хива получила статус культурной "
     "столицы тюркского мира.\n"
     "• На внеочередном саммите 10 апреля 2020 года по борьбе с коронавирусом Президент предложил обмен данными и опытом между "
     "министерствами здравоохранения.\n"
     "• 31 марта 2021 года в городе Туркестан (Казахстан) онлайн прошёл неформальный саммит. Туркестан — город, где родился и похоронен "
     "Ахмад Яссави; Навои назвал его «шейхом шейхов страны Туркестан», Амир Темур построил над его могилой мавзолей (в списке ЮНЕСКО).\n"
     "• В 2021 году ССТГ преобразован в Организацию тюркских государств (ОТГ).\n"
     "• Лекция о членах: Турция, Узбекистан, Азербайджан, Казахстан, Кыргызстан — полные члены; Венгрия — наблюдатель; Туркменистан — "
     "гость. (Лекция устарела: Туркменистан — наблюдатель с 2021 года; проверить преподавателю.)",
     "The lecture:\n"
     "• In 2019 Uzbekistan became a full member; in September it ratified the Nakhchivan Agreement.\n"
     "• It soon became one of the most active members: at the Baku summit in October 2019, Khiva was named cultural capital of the "
     "Turkic world.\n"
     "• At the extraordinary summit on COVID-19 on 10 April 2020, the President proposed sharing data and experience between health "
     "ministries.\n"
     "• On 31 March 2021 an informal summit was held online from the city of Turkistan (Kazakhstan). Turkistan is where Ahmad Yasawi was "
     "born and buried; Navoi called him \"sheikh of sheikhs of the land of Turkistan\", and Amir Temur built a mausoleum over his grave "
     "(on UNESCO's list).\n"
     "• In 2021 the Council became the Organization of Turkic States (OTS).\n"
     "• The lecture on members: Turkey, Uzbekistan, Azerbaijan, Kazakhstan and Kyrgyzstan are full members; Hungary is an observer; "
     "Turkmenistan a guest. (The lecture is dated: Turkmenistan has been an observer since 2021; teacher to check.)")),

  (L("O'zbekiston tashabbuslari", "Инициативы Узбекистана", "Uzbekistan's initiatives"),
   L("Ma'ruza: 2019 yildan buyon O'zbekiston 80 ga yaqin taklif kiritgan - transport, ta'lim, yoshlar siyosati, madaniy integratsiya.\n"
     "• 2022: \"Yangi iqtisodiy imkoniyatlar makoni\", har yili Xalqaro turkiy iqtisodiy forum.\n"
     "• 2023: Turkiyadagi zilziladan keyin 6 fevralni Qurbonlarni xotirlash va birdamlik kuni deb e'lon qilish, Toshkentda Tabiiy ofatlar "
     "monitoringi va tahlili markazi; Hatay viloyati yoshlari Samarqand, Buxoro va Xivaga taklif qilindi.\n"
     "• Turkiy investitsiya jamg'armasi: Ozarbayjon, Turkiya, Qozog'iston, Qirg'iziston, O'zbekiston - har biri 100 mln dollar; 2025 yil "
     "fevralda kapital 20% ga oshib, 600 mln dollarga yetdi.\n"
     "• Turkiy dunyo kreativ yoshlari markazi, Transkaspiy yo'nalishi, Turkiy taraqqiyot banki, TDT temiryo'l idoralari kengashi "
     "(direksiyasi O'zbekistonda), 2025 yil mayda Qoraqalpog'istonda tadbirkor ayollar forumi.\n"
     "• 2024: Nukusda Turkiy ekologiya kengashi, Inson kapitalini rivojlantirish markazi; O'zbekiston tashabbusi bilan Turkiy dunyo "
     "xartiyasi qabul qilindi.\n"
     "• TDT minbarida Isroil va Falastinni o't ochishni to'xtatishga chaqirdi, Afg'onistonni qo'llab-quvvatlash mexanizmlarini taklif qildi.",
     "Лекция: с 2019 года Узбекистан внёс около 80 предложений — транспорт, образование, молодёжная политика, культурная интеграция.\n"
     "• 2022: «Пространство новых экономических возможностей», ежегодный Международный тюркский экономический форум.\n"
     "• 2023: после землетрясения в Турции — объявить 6 февраля Днём памяти жертв и солидарности, создать в Ташкенте Центр мониторинга и "
     "анализа стихийных бедствий; молодёжь из пострадавшей провинции Хатай пригласили в Самарканд, Бухару и Хиву.\n"
     "• Тюркский инвестиционный фонд: Азербайджан, Турция, Казахстан, Кыргызстан, Узбекистан — по 100 млн долларов; в феврале 2025 года "
     "капитал увеличен на 20%, до 600 млн долларов.\n"
     "• Центр креативной молодёжи тюркского мира, Транскаспийский маршрут, Тюркский банк развития, совет железных дорог ОТГ (дирекция в "
     "Узбекистане), форум женщин-предпринимателей в Каракалпакстане в мае 2025 года.\n"
     "• 2024: Тюркский экологический совет в Нукусе, Центр развития человеческого капитала; по инициативе Узбекистана принята Хартия "
     "тюркского мира.\n"
     "• С трибуны ОТГ призвал Израиль и Палестину прекратить огонь, предложил механизмы поддержки Афганистана.",
     "The lecture: since 2019 Uzbekistan has put forward about 80 proposals, on transport, education, youth policy and cultural "
     "integration.\n"
     "• 2022: a \"Space of New Economic Opportunities\" and a yearly International Turkic Economic Forum.\n"
     "• 2023: after the earthquake in Turkey, to declare 6 February a Day of Remembrance and Solidarity and to set up a Natural Disaster "
     "Monitoring and Analysis Centre in Tashkent; young people from the stricken province of Hatay were invited to Samarkand, Bukhara "
     "and Khiva.\n"
     "• The Turkic Investment Fund: Azerbaijan, Turkey, Kazakhstan, Kyrgyzstan and Uzbekistan put in 100 million dollars each; in "
     "February 2025 its capital rose by 20%, to 600 million dollars.\n"
     "• A Turkic World Creative Youth Centre, the Trans-Caspian route, a Turkic Development Bank, an OTS railway council (its office in "
     "Uzbekistan), and a women entrepreneurs' forum in Karakalpakstan in May 2025.\n"
     "• 2024: a Turkic Ecology Council in Nukus and a Human Capital Development Centre; the Charter of the Turkic World, drafted on "
     "Uzbekistan's initiative, was adopted.\n"
     "• From the OTS platform it called on Israel and Palestine to cease fire, and proposed ways to support Afghanistan.")),

  (L("Grafikni o'qing", "Прочитайте график", "Read the chart"),
   L("Iqtisodiy tadqiqotlar va islohotlar markazi: O'zbekistonning TDT mamlakatlari bilan savdosi 2016 yildagi 3,34 mlrd dollardan 2023 "
     "yilda 9,4 mlrd dollarga oshdi. Necha barobar o'sdi? (Javob: taxminan 2,8 barobar.) Ma'ruzada \"2024 yilda savdo hajmi 45 mlrd dollar\" "
     "deyilgan - bu O'zbekistonning emas, TDT a'zolari o'zaro savdosining jami bo'lishi mumkin (o'qituvchi tekshirsin), shuning uchun chizmaga "
     "kiritilmadi. 2025 yil 21 mayda Budapeshtda navbatdan tashqari sammit savdo, logistika va geosiyosiy vaziyatni muhokama qilishi kutilgan.",
     "Центр экономических исследований и реформ: торговля Узбекистана со странами ОТГ выросла с 3,34 млрд долларов в 2016 году до 9,4 "
     "млрд в 2023-м. Во сколько раз? (Ответ: примерно в 2,8 раза.) В лекции сказано «в 2024 году объём торговли 45 млрд долларов» — это, "
     "вероятно, общая торговля членов ОТГ между собой, а не Узбекистана (проверить преподавателю), поэтому на схему не внесено. На "
     "внеочередном саммите 21 мая 2025 года в Будапеште ждали обсуждения торговли, логистики и геополитики.",
     "The Centre for Economic Research and Reforms: Uzbekistan's trade with the OTS countries grew from 3.34 billion dollars in 2016 to "
     "9.4 billion in 2023. How many times over? (Answer: about 2.8 times.) The lecture also says \"trade came to 45 billion dollars in "
     "2024\"; that is probably the members' total trade with each other, not Uzbekistan's (teacher to check), so it is left off the "
     "chart. The extraordinary summit in Budapest on 21 May 2025 was to discuss trade, logistics and geopolitics."),
   IMG("g13_savdo", L("Ma'ruzadagi raqamlar asosida chizilgan: O'zbekistonning TDT davlatlari bilan savdosi",
                      "Построено по цифрам лекции: торговля Узбекистана со странами ОТГ",
                      "Drawn from the lecture's figures: Uzbekistan's trade with the OTS states"), per_lang=True)),

  (L("Mustahkamlash uchun savol va topshiriqlar", "Вопросы и задания для закрепления", "Review questions and tasks"),
   L("• Turkiy kengash qachon va qayerda tuzildi?\n"
     "• Naxichevan bitimidagi uchta vazifani ayting.\n"
     "• 1992 - 2010 yillardagi sammitlar qaysi shaharlarda o'tdi?\n"
     "• Uch bosqichni yillari va asosiy voqeasi bilan ayting.\n"
     "• O'zbekiston qachon a'zo bo'ldi va qaysi shahar Turkiy dunyoning madaniy poytaxti bo'ldi?\n"
     "• Turkiy investitsiya jamg'armasining kapitali qancha?\n"
     "• O'zbekistonning 2023 - 2024 yillardagi ikki tashabbusini ayting.",
     "• Когда и где создан Тюркский совет?\n"
     "• Назовите три задачи Нахичеванского соглашения.\n"
     "• В каких городах проходили саммиты 1992–2010 годов?\n"
     "• Назовите три этапа с годами и главным событием.\n"
     "• Когда Узбекистан стал членом и какой город стал культурной столицей тюркского мира?\n"
     "• Каков капитал Тюркского инвестиционного фонда?\n"
     "• Назовите две инициативы Узбекистана 2023–2024 годов.",
     "• When and where was the Turkic Council founded?\n"
     "• Name three tasks of the Nakhchivan Agreement.\n"
     "• In which cities were the summits of 1992–2010 held?\n"
     "• Name the three stages with their years and main event.\n"
     "• When did Uzbekistan join, and which city became the cultural capital of the Turkic world?\n"
     "• What is the capital of the Turkic Investment Fund?\n"
     "• Name two of Uzbekistan's initiatives of 2023–2024.")),
]
