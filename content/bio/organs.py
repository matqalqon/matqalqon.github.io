"""The organs of the 3D body. One O(...) per clickable organ.

O(id, system, course topic 1-12, specialists, name, Latin name, where, what it does, university layer, fact=None, also=())
  where / does / uni / fact are (uz, ru, en). `also` lists other systems the organ belongs to.
Facts: standard textbook values; the teacher checks each card (docs/BIOLOGY_PLAN.md, section 6).
"""
ORG = []
def O(id, sys, topic, spec, t, la, w, d, u, f=None, also=()):
    ORG.append(dict(id=id, sys=sys, topic=topic, spec=spec, t=t, la=la, w=w, d=d, u=u, f=f, also=list(also)))

# ================= skeleton =================
BONE = ['travmatolog', 'revmatolog']
O('skull', 'skel', 2, ['neyroxirurg', 'travmatolog', 'jagyuz'], ("Bosh suyagi (kalla)", "Череп", "Skull"), "Cranium",
  ("Boshda; ichida bosh miya joylashgan.", "В голове; внутри находится головной мозг.", "In the head; it holds the brain."),
  ("Bosh miya, ko'z va ichki quloqni himoya qiladi va yuzning shaklini beradi.",
   "Защищает головной мозг, глаза и внутреннее ухо и образует форму лица.",
   "Protects the brain, the eyes and the inner ear and gives the face its shape."),
  ("Miya qismi 8 ta suyakdan iborat: peshona, 2 ta tepa, 2 ta chakka, ensa, ponasimon va g'alvirsimon; qolgani yuz suyaklari. Suyaklar choklar bilan harakatsiz birikkan.",
   "Мозговой отдел — 8 костей: лобная, 2 теменные, 2 височные, затылочная, клиновидная и решётчатая; остальные — кости лица. Кости соединены неподвижными швами.",
   "The braincase has 8 bones: frontal, 2 parietal, 2 temporal, occipital, sphenoid and ethmoid; the rest are facial bones. They are joined by fixed sutures."),
  ("Chaqaloq kallasida suyaklar orasida yumshoq joylar (liqildoqlar) bo'ladi; ular yoshlikda suyaklanadi.",
   "У новорождённого между костями черепа есть мягкие участки (роднички); они зарастают в раннем детстве.",
   "A newborn's skull has soft spots between the bones (fontanelles); they close in early childhood."))
O('mandible', 'skel', 2, ['stomatolog', 'jagyuz'], ("Pastki jag'", "Нижняя челюсть", "Lower jaw"), "Mandibula",
  ("Yuzning pastki qismida.", "В нижней части лица.", "The lower part of the face."),
  ("Chaynash va gapirishda harakatlanadi; pastki tishlar shunga o'rnashgan.",
   "Двигается при жевании и речи; в ней сидят нижние зубы.",
   "Moves when we chew and speak; the lower teeth sit in it."),
  ("Chakka suyagi bilan chakka-pastki jag' bo'g'imini hosil qiladi.",
   "Образует с височной костью височно-нижнечелюстной сустав.",
   "Forms the temporomandibular joint with the temporal bone."),
  ("Bosh suyagining yagona harakatlanuvchi suyagi.", "Единственная подвижная кость черепа.", "The only movable bone of the skull."))
O('spine', 'skel', 2, ['travmatolog', 'neyroxirurg', 'revmatolog'], ("Umurtqa pog'onasi", "Позвоночник", "Spine (vertebral column)"), "Columna vertebralis",
  ("Gavdaning orqa tomonida, boshdan dumg'azagacha.", "По задней стороне туловища, от головы до крестца.", "Along the back of the trunk, from the head to the sacrum."),
  ("Tananing asosiy tayanchi; ichidagi kanalda orqa miya himoyalangan. Egiluvchanligi tufayli egilib, burila olamiz.",
   "Главная опора тела; в его канале защищён спинной мозг. Благодаря гибкости мы наклоняемся и поворачиваемся.",
   "The main support of the body; the spinal cord is protected in its canal. It lets us bend and turn."),
  ("7 ta bo'yin, 12 ta ko'krak, 5 ta bel, 5 ta dumg'aza (bitta suyakka qo'shilgan) va 4–5 ta dum umurtqasi. Bo'yin va bel lordozi, ko'krak va dumg'aza kifozi.",
   "7 шейных, 12 грудных, 5 поясничных, 5 крестцовых (срастаются в одну кость) и 4–5 копчиковых позвонков. Шейный и поясничный лордоз, грудной и крестцовый кифоз.",
   "7 cervical, 12 thoracic, 5 lumbar, 5 sacral (fused into one bone) and 4–5 coccygeal vertebrae. Lordosis in the neck and lower back, kyphosis in the chest and sacrum."),
  ("Umurtqalar orasidagi disklar yurganda zarbani yumshatadi.", "Межпозвоночные диски смягчают толчки при ходьбе.", "The discs between the vertebrae soften the shocks of walking."))
O('ribs', 'skel', 2, ['travmatolog', 'torakal'], ("Qovurg'alar", "Рёбра", "Ribs"), "Costae",
  ("Ko'krak qafasini hosil qiladi.", "Образуют грудную клетку.", "They form the rib cage."),
  ("Yurak va o'pkani himoya qiladi; nafas olganda ko'tarilib, ko'krak qafasini kengaytiradi.",
   "Защищают сердце и лёгкие; при вдохе поднимаются и расширяют грудную клетку.",
   "Protect the heart and lungs; they rise when we breathe in and widen the chest."),
  ("12 juft: 7 juft chin (to'sh suyagiga yetadi), 3 juft soxta va 2 juft erkin (tebranuvchi) qovurg'a.",
   "12 пар: 7 пар истинных (доходят до грудины), 3 пары ложных и 2 пары колеблющихся рёбер.",
   "12 pairs: 7 true (reach the sternum), 3 false and 2 floating pairs."))
O('sternum', 'skel', 2, ['torakal', 'travmatolog'], ("To'sh suyagi", "Грудина", "Sternum (breastbone)"), "Sternum",
  ("Ko'krakning o'rtasida, old tomonda.", "Посередине груди спереди.", "In the middle of the chest, at the front."),
  ("Qovurg'alarni old tomondan birlashtiradi va yurakni himoya qiladi.",
   "Соединяет рёбра спереди и защищает сердце.",
   "Joins the ribs at the front and shields the heart."),
  ("Uch qismdan iborat: dasta, tana va xanjarsimon o'simta.", "Состоит из рукоятки, тела и мечевидного отростка.", "Has three parts: the manubrium, the body and the xiphoid process."),
  ("Yurak massaji paytida aynan to'sh suyagining pastki qismiga bosiladi.", "При непрямом массаже сердца надавливают именно на нижнюю часть грудины.", "In CPR the hands press on the lower part of the sternum."))
O('clavicle', 'skel', 2, BONE, ("O'mrov suyagi", "Ключица", "Clavicle (collarbone)"), "Clavicula",
  ("Bo'yin ostida, to'sh suyagidan yelkagacha.", "Под шеей, от грудины до плеча.", "Below the neck, from the sternum to the shoulder."),
  ("Qo'lni gavdaga bog'lab turadi va yelkani yon tomonda ushlaydi.",
   "Соединяет руку с туловищем и удерживает плечо сбоку.",
   "Connects the arm to the trunk and holds the shoulder out to the side."),
  ("Yelka kamarining old suyagi; S-shaklida egilgan.", "Передняя кость плечевого пояса; S-образно изогнута.", "The front bone of the shoulder girdle; S-shaped."),
  ("Eng ko'p sinadigan suyaklardan biri (yiqilganda qo'lga tayanganda).", "Одна из самых часто ломающихся костей (при падении на руку).", "One of the most often broken bones (falling on an outstretched hand)."))
O('scapula', 'skel', 2, BONE, ("Kurak suyagi", "Лопатка", "Scapula (shoulder blade)"), "Scapula",
  ("Orqada, qovurg'alar ustida.", "На спине, поверх рёбер.", "On the back, over the ribs."),
  ("Yelka bo'g'imining bir qismi; qo'lni harakatlantiruvchi ko'p muskullar shunga yopishadi.",
   "Часть плечевого сустава; к ней крепятся многие мышцы, двигающие руку.",
   "Part of the shoulder joint; many muscles that move the arm attach to it."),
  ("Uchburchak yassi suyak; bo'g'im chuqurchasi yelka suyagining boshi bilan birikadi.", "Треугольная плоская кость; суставная впадина сочленяется с головкой плечевой кости.", "A flat triangular bone; its socket meets the head of the humerus."))
O('humerus', 'skel', 2, BONE, ("Yelka suyagi", "Плечевая кость", "Humerus"), "Humerus",
  ("Yelkadan tirsakkacha.", "От плеча до локтя.", "From the shoulder to the elbow."),
  ("Qo'lning yuqori qismi; uni ko'tarish va burish muskullari shu suyakka yopishadi.",
   "Верхняя часть руки; к ней крепятся мышцы, поднимающие и вращающие руку.",
   "The upper arm bone; the muscles that lift and turn the arm attach to it."),
  ("Uzun naysimon suyak: tana va ikki uchi (epifizlar); ichida sariq ilik.", "Длинная трубчатая кость: тело и два конца (эпифизы); внутри жёлтый костный мозг.", "A long bone: a shaft and two ends (epiphyses), with yellow marrow inside."))
O('forearm', 'skel', 2, BONE, ("Bilak suyaklari (bilak va tirsak suyagi)", "Кости предплечья (лучевая и локтевая)", "Forearm bones (radius and ulna)"), "Radius et ulna",
  ("Tirsakdan kaftgacha.", "От локтя до запястья.", "From the elbow to the wrist."),
  ("Ikki suyak bir-birining atrofida aylanib, kaftni pastga va yuqoriga burish imkonini beradi.",
   "Две кости поворачиваются друг относительно друга и позволяют поворачивать ладонь вниз и вверх.",
   "The two bones turn around each other so the palm can face down or up."),
  ("Bilak suyagi bosh barmoq tomonida, tirsak suyagi jimjiloq tomonida.", "Лучевая кость со стороны большого пальца, локтевая — со стороны мизинца.", "The radius is on the thumb side, the ulna on the little-finger side."))
O('hand', 'skel', 2, BONE, ("Panja suyaklari", "Кости кисти", "Hand bones"), "Ossa manus",
  ("Qo'lning uchida.", "На конце руки.", "At the end of the arm."),
  ("Ushlash, yozish va nozik ishlar uchun; bosh barmoq boshqa barmoqlarga qarama-qarshi tura oladi.",
   "Для хватания, письма и тонкой работы; большой палец противопоставляется остальным.",
   "For gripping, writing and fine work; the thumb can face the other fingers."),
  ("27 ta suyak: 8 ta kaft usti, 5 ta kaft va 14 ta barmoq falangasi.", "27 костей: 8 запястья, 5 пястных и 14 фаланг пальцев.", "27 bones: 8 carpals, 5 metacarpals and 14 phalanges."))
O('pelvis', 'skel', 2, BONE + ['ginekolog'], ("Chanoq suyaklari", "Кости таза", "Pelvis"), "Pelvis",
  ("Gavdaning pastida, oyoqlar boshlanadigan joyda.", "Внизу туловища, где начинаются ноги.", "At the bottom of the trunk, where the legs begin."),
  ("Tana og'irligini oyoqlarga o'tkazadi va qorin pastidagi a'zolarni (siydik pufagi, jinsiy a'zolar) himoya qiladi.",
   "Передаёт вес тела на ноги и защищает органы низа живота (мочевой пузырь, половые органы).",
   "Passes the body's weight to the legs and protects the organs of the lower belly (bladder, reproductive organs)."),
  ("Har bir chanoq suyagi yonbosh, quymich va qov suyaklarining qo'shilishidan hosil bo'ladi; orqada dumg'aza bilan birikadi.",
   "Каждая тазовая кость образуется слиянием подвздошной, седалищной и лобковой; сзади соединяется с крестцом.",
   "Each hip bone forms from the ilium, ischium and pubis fused together; at the back it joins the sacrum."),
  ("Ayollarning chanog'i kengroq: bu tug'ruq uchun moslashuv.", "Женский таз шире: это приспособление к родам.", "The female pelvis is wider, an adaptation for childbirth."))
O('femur', 'skel', 2, BONE, ("Son suyagi", "Бедренная кость", "Femur (thigh bone)"), "Femur",
  ("Chanoqdan tizzagacha.", "От таза до колена.", "From the hip to the knee."),
  ("Yurish va yugurishda tana og'irligini ko'taradi.", "Несёт вес тела при ходьбе и беге.", "Carries the body's weight when we walk and run."),
  ("Boshi chanoq bilan son bo'g'imini hosil qiladi; ichida ilik bor: qizil ilikda qon hujayralari hosil bo'ladi.",
   "Головка образует с тазом тазобедренный сустав; внутри костный мозг: в красном мозге образуются клетки крови.",
   "Its head forms the hip joint with the pelvis; inside is marrow, and the red marrow makes blood cells."),
  ("Tanadagi eng uzun va eng mustahkam suyak.", "Самая длинная и самая прочная кость тела.", "The longest and strongest bone in the body."))
O('patella', 'skel', 2, BONE, ("Tizza qopqog'i", "Надколенник", "Kneecap (patella)"), "Patella",
  ("Tizzaning old tomonida.", "Спереди колена.", "At the front of the knee."),
  ("Tizza bo'g'imini himoya qiladi va son muskulining kuchini oshiradi.", "Защищает коленный сустав и усиливает тягу мышцы бедра.", "Protects the knee joint and improves the pull of the thigh muscle."),
  ("Eng katta sesamasimon suyak: son muskulining payi ichida joylashgan.", "Самая крупная сесамовидная кость: лежит в сухожилии мышцы бедра.", "The largest sesamoid bone: it sits inside the tendon of the thigh muscle."))
O('leg', 'skel', 2, BONE, ("Boldir suyaklari (katta va kichik boldir)", "Кости голени (большая и малая берцовые)", "Lower leg bones (tibia and fibula)"), "Tibia et fibula",
  ("Tizzadan to'piqqacha.", "От колена до лодыжки.", "From the knee to the ankle."),
  ("Katta boldir suyagi og'irlikni ko'taradi, kichigi muskullar uchun tayanch.", "Большеберцовая несёт вес, малоберцовая служит опорой для мышц.", "The tibia carries the weight; the fibula anchors muscles."),
  ("Ularning pastki uchlari to'piqlarni hosil qiladi.", "Их нижние концы образуют лодыжки.", "Their lower ends form the ankles."))
O('foot', 'skel', 2, BONE, ("Oyoq panjasi suyaklari", "Кости стопы", "Foot bones"), "Ossa pedis",
  ("Oyoqning uchida.", "На конце ноги.", "At the end of the leg."),
  ("Tik turish va yurishda tayanch; gumbazi zarbani yumshatadi.", "Опора при стоянии и ходьбе; свод смягчает толчки.", "Supports us when we stand and walk; its arch absorbs shocks."),
  ("26 ta suyak: 7 ta oyoq kafti usti, 5 ta oyoq kafti va 14 ta falanga.", "26 костей: 7 предплюсны, 5 плюсневых и 14 фаланг.", "26 bones: 7 tarsals, 5 metatarsals and 14 phalanges."),
  ("Yassi tovonlikda oyoq gumbazi pasayadi.", "При плоскостопии свод стопы опускается.", "In flat feet the arch is lowered."))

# ================= joints =================
O('shoulderj', 'joint', 3, ['travmatolog', 'revmatolog'], ("Yelka bo'g'imi", "Плечевой сустав", "Shoulder joint"), "Articulatio humeri",
  ("Yelka suyagi boshi va kurak orasida.", "Между головкой плечевой кости и лопаткой.", "Between the head of the humerus and the scapula."),
  ("Qo'lni oldinga, orqaga, yon tomonga ko'tarish va aylantirish imkonini beradi.", "Позволяет поднимать руку вперёд, назад, в стороны и вращать её.", "Lets the arm lift forward, back, out and rotate."),
  ("Sharsimon ko'p o'qli bo'g'im: tanadagi eng harakatchan bo'g'im, shuning uchun chiqishi ham oson.",
   "Шаровидный многоосный сустав: самый подвижный в теле, поэтому и вывихивается легче всех.",
   "A ball-and-socket joint with many axes: the most mobile joint in the body, so it also dislocates most easily."))
O('hipj', 'joint', 3, ['travmatolog', 'revmatolog'], ("Son (chanoq-son) bo'g'imi", "Тазобедренный сустав", "Hip joint"), "Articulatio coxae",
  ("Son suyagi boshi va chanoq chuqurchasi orasida.", "Между головкой бедренной кости и вертлужной впадиной.", "Between the head of the femur and the socket of the pelvis."),
  ("Oyoqni harakatlantiradi va butun tana og'irligini ko'taradi.", "Двигает ногу и несёт вес всего тела.", "Moves the leg and carries the weight of the whole body."),
  ("Sharsimon bo'g'im; chuqur chanoq kosasi uni barqaror qiladi.", "Шаровидный (чашеобразный) сустав; глубокая впадина делает его устойчивым.", "A ball-and-socket joint; the deep socket makes it stable."),
  ("Qarilikda yemirilsa, sun'iy bo'g'im (endoprotez) bilan almashtiriladi.", "При износе в старости его заменяют искусственным (эндопротезом).", "When it wears out in old age, it is replaced by an artificial joint."))
O('kneej', 'joint', 3, ['travmatolog', 'revmatolog'], ("Tizza bo'g'imi", "Коленный сустав", "Knee joint"), "Articulatio genus",
  ("Son va katta boldir suyagi orasida.", "Между бедренной и большеберцовой костями.", "Between the femur and the tibia."),
  ("Oyoqni bukadi va yozadi; yurish, yugurish va sakrashda ishlaydi.", "Сгибает и разгибает ногу; работает при ходьбе, беге и прыжках.", "Bends and straightens the leg for walking, running and jumping."),
  ("Tanadagi eng katta bo'g'im; ichida menisklar va xochsimon boylamlar bor.", "Самый крупный сустав тела; внутри мениски и крестообразные связки.", "The largest joint in the body; inside are the menisci and the cruciate ligaments."))
O('elbowj', 'joint', 3, ['travmatolog', 'revmatolog'], ("Tirsak bo'g'imi", "Локтевой сустав", "Elbow joint"), "Articulatio cubiti",
  ("Yelka va bilak suyaklari orasida.", "Между плечевой костью и костями предплечья.", "Between the humerus and the forearm bones."),
  ("Qo'lni tirsakdan bukadi va yozadi, bilakni buradi.", "Сгибает и разгибает руку в локте, поворачивает предплечье.", "Bends and straightens the arm and turns the forearm."),
  ("Murakkab bo'g'im: uchta suyak bitta bo'g'im kapsulasida birikadi.", "Сложный сустав: три кости в одной суставной капсуле.", "A compound joint: three bones in one joint capsule."))

# ================= muscles =================
MUS = ['travmatolog', 'revmatolog']
O('masseter', 'musc', 4, ['stomatolog', 'jagyuz'], ("Chaynov muskuli", "Жевательная мышца", "Masseter (chewing muscle)"), "Musculus masseter",
  ("Yuzning yon tomonida, jag' burchagida.", "Сбоку лица, у угла челюсти.", "On the side of the face, at the angle of the jaw."),
  ("Pastki jag'ni ko'taradi: ovqatni chaynaymiz va tishlarni qisamiz.", "Поднимает нижнюю челюсть: мы жуём и сжимаем зубы.", "Lifts the lower jaw so we can chew and clench the teeth."),
  ("Chaynov muskullari guruhiga kiradi; ular yuz (mimika) muskullaridan farqli ravishda suyakdan suyakka tortiladi.",
   "Входит в группу жевательных мышц; в отличие от мимических, они идут от кости к кости.",
   "One of the chewing muscles; unlike the facial expression muscles, they run from bone to bone."),
  ("O'z kattaligiga nisbatan eng kuchli muskullardan biri.", "Одна из самых сильных мышц относительно своего размера.", "One of the strongest muscles for its size."))
O('trapezius', 'musc', 4, MUS, ("Trapetsiyasimon muskul", "Трапециевидная мышца", "Trapezius"), "Musculus trapezius",
  ("Bo'yin va orqaning yuqori qismida.", "На шее и верхней части спины.", "On the neck and upper back."),
  ("Kuraklarni ko'taradi va yaqinlashtiradi, boshni orqaga tortadi.", "Поднимает и сближает лопатки, отводит голову назад.", "Lifts and pulls the shoulder blades together and tilts the head back."),
  ("Orqaning yuza muskullaridan; ikki tomondagisi birgalikda trapetsiya shaklini beradi.", "Поверхностная мышца спины; обе вместе имеют форму трапеции.", "A surface muscle of the back; the two together form a trapezium."))
O('deltoid', 'musc', 4, MUS, ("Deltasimon muskul", "Дельтовидная мышца", "Deltoid"), "Musculus deltoideus",
  ("Yelkani ustidan qoplaydi.", "Покрывает плечо сверху.", "Covers the top of the shoulder."),
  ("Qo'lni yon tomonga, oldinga va orqaga ko'taradi.", "Поднимает руку в сторону, вперёд и назад.", "Lifts the arm out to the side, forward and back."),
  ("Grekcha Δ (delta) harfiga o'xshaydi; emlash ko'pincha shu muskulga qilinadi.", "Похожа на греческую букву Δ (дельта); прививки часто делают в эту мышцу.", "Shaped like the Greek letter Δ (delta); vaccines are often injected into it."))
O('pectoralis', 'musc', 4, MUS, ("Katta ko'krak muskuli", "Большая грудная мышца", "Pectoralis major"), "Musculus pectoralis major",
  ("Ko'krakning old tomonida.", "На передней стороне груди.", "At the front of the chest."),
  ("Qo'lni gavdaga yaqinlashtiradi va ichkariga buradi; chuqur nafas olishga yordam beradi.", "Приводит руку к туловищу и поворачивает внутрь; помогает глубокому вдоху.", "Brings the arm to the body and turns it inwards; helps deep breathing."),
  ("Ko'krak muskullari: katta va kichik ko'krak muskuli.", "Грудные мышцы: большая и малая.", "Chest muscles: pectoralis major and minor."))
O('biceps', 'musc', 4, MUS, ("Ikki boshli muskul (biseps)", "Двуглавая мышца (бицепс)", "Biceps"), "Musculus biceps brachii",
  ("Yelkaning old tomonida.", "На передней стороне плеча.", "At the front of the upper arm."),
  ("Qo'lni tirsakdan bukadi va kaftni yuqoriga buradi.", "Сгибает руку в локте и поворачивает ладонь вверх.", "Bends the elbow and turns the palm up."),
  ("Ikki boshi kurak suyagidan boshlanadi; uchburchak muskul (triseps) unga qarama-qarshi ishlaydi (antagonist).",
   "Две головки начинаются от лопатки; трёхглавая мышца работает против неё (антагонист).",
   "Its two heads start on the scapula; the triceps works against it (an antagonist pair)."))
O('triceps', 'musc', 4, MUS, ("Uch boshli muskul (triseps)", "Трёхглавая мышца (трицепс)", "Triceps"), "Musculus triceps brachii",
  ("Yelkaning orqa tomonida.", "На задней стороне плеча.", "At the back of the upper arm."),
  ("Qo'lni tirsakdan yozadi (to'g'rilaydi).", "Разгибает руку в локте.", "Straightens the elbow."),
  ("Biseps bilan antagonist juftlik: biri qisqarganda ikkinchisi bo'shashadi.", "Пара-антагонист с бицепсом: когда одна сокращается, другая расслабляется.", "An antagonist pair with the biceps: when one contracts, the other relaxes."))
O('rectus', 'musc', 4, MUS + ['jarroh'], ("Qorinning to'g'ri muskuli", "Прямая мышца живота", "Rectus abdominis"), "Musculus rectus abdominis",
  ("Qorinning old tomonida, o'rtada.", "Посередине передней стенки живота.", "Down the middle of the front of the belly."),
  ("Gavdani oldinga egadi, qorin a'zolarini ushlab turadi; yo'talish va nafas chiqarishda qatnashadi.", "Сгибает туловище вперёд, удерживает органы живота; участвует в кашле и выдохе.", "Bends the trunk forward, holds the belly organs in, and helps coughing and breathing out."),
  ("Payli to'siqlar uni bo'laklarga ajratadi («kubiklar»).", "Сухожильные перемычки делят её на сегменты («кубики»).", "Tendon bands divide it into segments (the \"six-pack\")."))
O('obliques', 'musc', 4, MUS, ("Qorinning qiyshiq muskullari", "Косые мышцы живота", "Abdominal obliques"), "Musculi obliqui abdominis",
  ("Qorinning yon tomonlarida.", "На боковых сторонах живота.", "On the sides of the belly."),
  ("Gavdani buradi va yon tomonga egadi; qorin devorini mustahkam qiladi.", "Поворачивают и наклоняют туловище в сторону; укрепляют брюшную стенку.", "Turn and bend the trunk to the side and strengthen the belly wall."),
  ("Tashqi va ichki qiyshiq hamda ko'ndalang muskul qatlamlari tolalari turli yo'nalishda ketadi.", "Наружная, внутренняя косые и поперечная мышцы: волокна идут в разных направлениях.", "External and internal obliques and the transverse muscle: their fibres run in different directions."))
O('latissimus', 'musc', 4, MUS, ("Orqaning eng keng muskuli", "Широчайшая мышца спины", "Latissimus dorsi"), "Musculus latissimus dorsi",
  ("Orqaning pastki va yon qismida.", "В нижней и боковой части спины.", "On the lower and side part of the back."),
  ("Qo'lni pastga va orqaga tortadi (masalan, turnikda tortilish).", "Тянет руку вниз и назад (например, подтягивание на турнике).", "Pulls the arm down and back (for example in a pull-up)."),
  ("Orqaning eng katta yuzaga ega muskuli.", "Самая большая по площади мышца спины.", "The back muscle with the largest area."))
O('gluteus', 'musc', 4, MUS, ("Katta dumba muskuli", "Большая ягодичная мышца", "Gluteus maximus"), "Musculus gluteus maximus",
  ("Chanoqning orqa tomonida.", "На задней стороне таза.", "At the back of the pelvis."),
  ("Sonni orqaga yozadi; zinapoyaga chiqish, turish va yugurishda ishlaydi.", "Разгибает бедро; работает при подъёме по лестнице, вставании и беге.", "Extends the thigh for climbing stairs, standing up and running."),
  ("Odamdagi eng katta (og'ir) muskul: tik yurishga moslashuv.", "Самая крупная (тяжёлая) мышца человека: приспособление к прямохождению.", "The largest (heaviest) muscle in humans, an adaptation to walking upright."))
O('quadriceps', 'musc', 4, MUS, ("Sonning to'rt boshli muskuli", "Четырёхглавая мышца бедра", "Quadriceps"), "Musculus quadriceps femoris",
  ("Sonning old tomonida.", "На передней стороне бедра.", "At the front of the thigh."),
  ("Oyoqni tizzadan yozadi; turish, yurish va sakrash uchun.", "Разгибает ногу в колене; для стояния, ходьбы и прыжков.", "Straightens the knee for standing, walking and jumping."),
  ("To'rt boshi bitta pay bo'lib tizza qopqog'iga, so'ng katta boldir suyagiga yopishadi.", "Четыре головки сходятся в сухожилие к надколеннику и далее к большеберцовой кости.", "Its four heads join in a tendon to the kneecap and on to the tibia."))
O('calf', 'musc', 4, MUS, ("Boldirning uch boshli muskuli", "Трёхглавая мышца голени", "Calf muscle (triceps surae)"), "Musculus triceps surae",
  ("Boldirning orqa tomonida.", "На задней стороне голени.", "At the back of the lower leg."),
  ("Tovonni ko'taradi: oyoq uchida turamiz, yuramiz va sakraymiz.", "Поднимает пятку: стоим на носках, идём и прыгаем.", "Lifts the heel so we can stand on tiptoe, walk and jump."),
  ("Boldir (gastroknemius) va kambalasimon muskullardan iborat; Axill payi bilan tovon suyagiga yopishadi.", "Состоит из икроножной и камбаловидной мышц; ахиллово сухожилие крепит её к пяточной кости.", "Made of the gastrocnemius and soleus; the Achilles tendon fixes it to the heel bone."),
  ("Axill payi tanadagi eng mustahkam paylardan biri.", "Ахиллово сухожилие — одно из самых прочных в теле.", "The Achilles tendon is one of the strongest tendons in the body."))

# ================= nervous system =================
NV = ['nevrolog', 'neyroxirurg', 'neyrobiolog']
O('cerebrum', 'nerv', 11, NV + ['psixiatr'], ("Katta yarim sharlar (oxirgi miya)", "Большие полушария (конечный мозг)", "Cerebrum"), "Telencephalon",
  ("Bosh suyagi ichida, miyaning eng katta qismi.", "Внутри черепа, самая большая часть мозга.", "Inside the skull, the largest part of the brain."),
  ("Fikrlash, nutq, xotira, ixtiyoriy harakatlar va sezgilarni anglash shu yerda.", "Здесь мышление, речь, память, произвольные движения и осознание ощущений.", "Thinking, speech, memory, voluntary movement and conscious sensation happen here."),
  ("Ikki yarim shar qadoqsimon tana orqali bog'langan. Po'stloq (kulrang modda) burmalar hosil qiladi; peshona, tepa, chakka va ensa bo'laklariga bo'linadi.",
   "Два полушария связаны мозолистым телом. Кора (серое вещество) образует извилины; доли: лобная, теменная, височная, затылочная.",
   "The two hemispheres are linked by the corpus callosum. The cortex (grey matter) is folded into gyri; lobes: frontal, parietal, temporal, occipital."),
  ("Kattalar miyasi taxminan 1,3–1,4 kg; unda taxminan 86 milliard neyron bor.", "Мозг взрослого весит около 1,3–1,4 кг; в нём около 86 миллиардов нейронов.", "An adult brain weighs about 1,3–1,4 kg and has about 86 billion neurons."))
O('cerebellum', 'nerv', 11, NV, ("Miyacha", "Мозжечок", "Cerebellum"), "Cerebellum",
  ("Bosh miyaning orqa-pastki qismida.", "В задне-нижней части головного мозга.", "At the back and bottom of the brain."),
  ("Muvozanat va harakatlarning aniqligini (koordinatsiyani) boshqaradi.", "Управляет равновесием и точностью движений (координацией).", "Controls balance and the precision of movements (coordination)."),
  ("Ikki yarim shar va chuvalchang; orqa miya bilan uchta juft oyoqcha orqali bog'langan.", "Два полушария и червь; связан со стволом тремя парами ножек.", "Two hemispheres and the vermis; joined to the brainstem by three pairs of peduncles."),
  ("Miya hajmining kichik qismi, lekin neyronlarning yarmidan ko'pi shu yerda.", "Небольшая часть объёма мозга, но в нём больше половины всех нейронов.", "A small part of the brain's volume, but more than half of all its neurons."))
O('brainstem', 'nerv', 11, NV, ("Miya ustuni (uzunchoq miya, ko'prik, o'rta miya)", "Ствол мозга (продолговатый мозг, мост, средний мозг)", "Brainstem (medulla, pons, midbrain)"), "Truncus encephali",
  ("Bosh miyani orqa miya bilan bog'laydi.", "Соединяет головной мозг со спинным.", "Connects the brain with the spinal cord."),
  ("Nafas olish, yurak urishi, yutish, yo'talish va aksirish markazlari shu yerda; hayot uchun zarur.", "Здесь центры дыхания, сердцебиения, глотания, кашля и чихания; жизненно важен.", "Holds the centres for breathing, heartbeat, swallowing, coughing and sneezing; vital for life."),
  ("Uzunchoq miya, Varoliy ko'prigi va o'rta miya; kalla nervlarining ko'p yadrolari shu yerda.", "Продолговатый мозг, варолиев мост и средний мозг; здесь ядра большинства черепных нервов.", "The medulla, pons and midbrain; most cranial nerve nuclei lie here."))
O('diencephalon', 'nerv', 11, NV + ['endokrinolog'], ("Oraliq miya (talamus, gipotalamus)", "Промежуточный мозг (таламус, гипоталамус)", "Diencephalon (thalamus, hypothalamus)"), "Diencephalon",
  ("Yarim sharlar orasida, miyaning markazida.", "Между полушариями, в центре мозга.", "Between the hemispheres, in the centre of the brain."),
  ("Talamus sezgilarni po'stloqqa uzatadi; gipotalamus tana harorati, ochlik, chanqoq va gipofizni boshqaradi.", "Таламус передаёт ощущения в кору; гипоталамус управляет температурой, голодом, жаждой и гипофизом.", "The thalamus relays sensations to the cortex; the hypothalamus controls temperature, hunger, thirst and the pituitary."),
  ("Gipotalamus nerv va endokrin tizimlarini bog'laydi.", "Гипоталамус связывает нервную и эндокринную системы.", "The hypothalamus links the nervous and endocrine systems."), also=['endo'])
O('spinalcord', 'nerv', 11, NV + ['travmatolog'], ("Orqa miya", "Спинной мозг", "Spinal cord"), "Medulla spinalis",
  ("Umurtqa kanali ichida.", "Внутри позвоночного канала.", "Inside the spinal canal."),
  ("Miya va tana o'rtasida signallarni o'tkazadi va reflekslarni (masalan, tizza refleksi) boshqaradi.", "Проводит сигналы между мозгом и телом и замыкает рефлексы (например, коленный).", "Carries signals between the brain and the body and runs reflexes (such as the knee jerk)."),
  ("Undan 31 juft orqa miya nervi chiqadi; markazida kulrang modda (kapalak shaklida), tashqarisida oq modda.", "От него отходит 31 пара спинномозговых нервов; в центре серое вещество (бабочка), снаружи белое.", "31 pairs of spinal nerves leave it; grey matter (butterfly-shaped) in the centre, white matter outside."),
  ("Kattalarda u I–II bel umurtqasi darajasida tugaydi.", "У взрослых он заканчивается на уровне I–II поясничных позвонков.", "In adults it ends at the level of the 1st–2nd lumbar vertebrae."))
O('nerves', 'nerv', 11, ['nevrolog', 'neyroxirurg', 'neyrobiolog'], ("Periferik nervlar", "Периферические нервы", "Peripheral nerves"), "Nervi",
  ("Butun tana bo'ylab.", "По всему телу.", "Throughout the body."),
  ("Sezgilarni miyaga, buyruqlarni muskullar va a'zolarga yetkazadi.", "Несут ощущения к мозгу и команды к мышцам и органам.", "Carry sensations to the brain and commands to the muscles and organs."),
  ("12 juft kalla va 31 juft orqa miya nervi. Somatik (ixtiyoriy) va vegetativ (simpatik, parasimpatik) qismlarga bo'linadi.",
   "12 пар черепных и 31 пара спинномозговых нервов. Делятся на соматическую и вегетативную (симпатическую, парасимпатическую) части.",
   "12 pairs of cranial and 31 pairs of spinal nerves. Divided into somatic and autonomic (sympathetic, parasympathetic) parts."),
  ("Quymich nervi tanadagi eng yo'g'on nerv.", "Седалищный нерв — самый толстый нерв тела.", "The sciatic nerve is the thickest nerve in the body."))

# ================= senses =================
O('eye', 'sense', 12, ['oftalmolog', 'neyrobiolog'], ("Ko'z", "Глаз", "Eye"), "Oculus",
  ("Bosh suyagining ko'z kosasida.", "В глазнице черепа.", "In the eye socket of the skull."),
  ("Yorug'likni qabul qiladi: ko'z gavhari tasvirni to'r pardaga tushiradi, ko'ruv nervi uni miyaga yuboradi.", "Воспринимает свет: хрусталик фокусирует изображение на сетчатке, зрительный нерв передаёт его в мозг.", "Takes in light: the lens focuses the image on the retina and the optic nerve sends it to the brain."),
  ("Qatlamlar: oqsil parda va shox parda; tomirli parda, kiprikli tana va rangdor parda; to'r parda (tayoqchalar va kolbachalar). Ichida gavhar va shishasimon tana.",
   "Оболочки: белочная и роговица; сосудистая, ресничное тело и радужка; сетчатка (палочки и колбочки). Внутри хрусталик и стекловидное тело.",
   "Layers: sclera and cornea; choroid, ciliary body and iris; retina (rods and cones). Inside: the lens and the vitreous body."),
  ("Tayoqchalar qorong'ida ko'radi, kolbachalar ranglarni ajratadi.", "Палочки видят в сумерках, колбочки различают цвета.", "Rods see in dim light; cones tell colours apart."))
O('ear', 'sense', 12, ['lor', 'neyrobiolog'], ("Quloq", "Ухо", "Ear"), "Auris",
  ("Boshning yon tomonida, chakka suyagi ichida.", "Сбоку головы, в височной кости.", "On the side of the head, inside the temporal bone."),
  ("Tovushni eshitadi va muvozanatni sezadi.", "Слышит звук и ощущает равновесие.", "Hears sound and senses balance."),
  ("Tashqi quloq, o'rta quloq (nog'ora parda va eshitish suyakchalari: bolg'acha, sandon, uzangi) va ichki quloq (chig'anoq va muvozanat a'zosi).",
   "Наружное ухо, среднее (барабанная перепонка и косточки: молоточек, наковальня, стремечко) и внутреннее (улитка и орган равновесия).",
   "Outer ear, middle ear (eardrum and the ossicles: malleus, incus, stapes) and inner ear (cochlea and the balance organ)."),
  ("Uzangi tanadagi eng kichik suyak.", "Стремечко — самая маленькая кость тела.", "The stapes is the smallest bone in the body."))
O('tongue', 'sense', 5, ['stomatolog', 'lor'], ("Til", "Язык", "Tongue"), "Lingua",
  ("Og'iz bo'shlig'ida.", "В полости рта.", "In the mouth."),
  ("Ta'mni sezadi, ovqatni aralashtiradi va yutishga yordam beradi, nutqda qatnashadi.", "Ощущает вкус, перемешивает пищу и помогает глотать, участвует в речи.", "Tastes, mixes food and helps swallowing, and shapes speech."),
  ("Ko'ndalang-targ'il muskullardan iborat; ta'm piyozchalari so'rg'ichlarda joylashgan.", "Состоит из поперечнополосатых мышц; вкусовые почки лежат в сосочках.", "Made of striated muscle; the taste buds sit in its papillae."), also=['dig'])
O('nose', 'resp', 7, ['lor', 'pulmonolog'], ("Burun va burun bo'shlig'i", "Нос и носовая полость", "Nose and nasal cavity"), "Nasus, cavitas nasi",
  ("Yuzning o'rtasida.", "Посередине лица.", "In the middle of the face."),
  ("Havoni isitadi, namlaydi va changdan tozalaydi; yuqori qismida hid bilish retseptorlari bor.", "Согревает, увлажняет и очищает воздух; вверху находятся обонятельные рецепторы.", "Warms, moistens and cleans the air; smell receptors lie in its upper part."),
  ("Burun to'sig'i bo'shliqni ikkiga bo'ladi; uch juft burun chig'anoqlari havo yo'lini uzaytiradi.", "Перегородка делит полость надвое; три пары носовых раковин удлиняют путь воздуха.", "The septum divides the cavity in two; three pairs of conchae lengthen the air's path."), also=['sense'])

# ================= heart and vessels =================
O('heart', 'cardio', 10, ['kardiolog', 'kardioxirurg', 'transplantolog'], ("Yurak", "Сердце", "Heart"), "Cor",
  ("Ko'krak qafasida, o'pkalar orasida, biroz chapda.", "В грудной клетке между лёгкими, немного слева.", "In the chest between the lungs, slightly to the left."),
  ("Muskulli nasos: qonni butun tanaga va o'pkaga haydaydi.", "Мышечный насос: гонит кровь по всему телу и в лёгкие.", "A muscular pump that drives blood through the body and the lungs."),
  ("To'rt kamerali: ikki bo'lmacha va ikki qorincha; klapanlar qonni bir tomonga o'tkazadi. Chap qorincha katta qon aylanish doirasini, o'ng qorincha kichik doirani boshlaydi.",
   "Четырёхкамерное: два предсердия и два желудочка; клапаны пропускают кровь в одну сторону. Левый желудочек начинает большой круг, правый — малый.",
   "Four chambers: two atria and two ventricles; the valves let blood flow one way. The left ventricle starts the systemic circulation, the right the pulmonary."),
  ("Tinch holatda kattalar yuragi daqiqasiga taxminan 60–80 marta uradi; kattaligi mushtdek.", "В покое сердце взрослого бьётся примерно 60–80 раз в минуту; размером с кулак.", "At rest an adult heart beats about 60–80 times a minute; it is the size of a fist."))
O('aorta', 'cardio', 10, ['kardiolog', 'kardioxirurg', 'tomirjarroh'], ("Aorta", "Аорта", "Aorta"), "Aorta",
  ("Yurakdan chiqib, umurtqa pog'onasi bo'ylab pastga tushadi.", "Выходит из сердца и спускается вдоль позвоночника.", "Leaves the heart and runs down along the spine."),
  ("Chap qorinchadan kislorodga boy qonni butun tanaga tarqatadi.", "Несёт богатую кислородом кровь из левого желудочка ко всему телу.", "Carries oxygen-rich blood from the left ventricle to the whole body."),
  ("Ko'tariluvchi qism, ravog'i va tushuvchi qism (ko'krak va qorin); pastda ikki yonbosh arteriyaga bo'linadi.", "Восходящая часть, дуга и нисходящая часть (грудная и брюшная); внизу делится на две подвздошные артерии.", "Ascending part, arch and descending part (thoracic and abdominal); at the bottom it splits into the two iliac arteries."),
  ("Tanadagi eng yirik arteriya.", "Самая крупная артерия тела.", "The largest artery in the body."))
O('venacava', 'cardio', 10, ['kardiolog', 'tomirjarroh'], ("Kovak venalar", "Полые вены", "Venae cavae"), "Venae cavae",
  ("Yurakning o'ng tomoniga kiradi.", "Впадают в правую часть сердца.", "Enter the right side of the heart."),
  ("Butun tanadan kislorodi kam qonni o'ng bo'lmachaga qaytaradi.", "Возвращают бедную кислородом кровь от всего тела в правое предсердие.", "Return oxygen-poor blood from the whole body to the right atrium."),
  ("Yuqori kovak vena bosh, bo'yin va qo'llardan; pastki kovak vena gavda va oyoqlardan qon yig'adi.", "Верхняя полая вена собирает кровь от головы, шеи и рук; нижняя — от туловища и ног.", "The superior vena cava drains the head, neck and arms; the inferior drains the trunk and legs."),
  ("Tanadagi eng yirik venalar.", "Самые крупные вены тела.", "The largest veins in the body."))
O('pulmonary', 'cardio', 10, ['kardiolog', 'pulmonolog', 'kardioxirurg'], ("O'pka tomirlari (kichik qon aylanish doirasi)", "Лёгочные сосуды (малый круг)", "Pulmonary vessels (pulmonary circulation)"), "Truncus pulmonalis, venae pulmonales",
  ("Yurak va o'pkalar orasida.", "Между сердцем и лёгкими.", "Between the heart and the lungs."),
  ("O'ng qorinchadan qonni o'pkaga olib boradi; u yerda qon kislorod olib, o'pka venalari orqali chap bo'lmachaga qaytadi.", "Несут кровь из правого желудочка в лёгкие; там она насыщается кислородом и по лёгочным венам возвращается в левое предсердие.", "Take blood from the right ventricle to the lungs, where it picks up oxygen and returns to the left atrium by the pulmonary veins."),
  ("Kichik qon aylanish doirasi: o'ng qorincha → o'pka arteriyasi → o'pka kapillyarlari → o'pka venalari → chap bo'lmacha.", "Малый круг: правый желудочек → лёгочная артерия → капилляры лёгких → лёгочные вены → левое предсердие.", "Pulmonary circuit: right ventricle → pulmonary artery → lung capillaries → pulmonary veins → left atrium."),
  ("O'pka arteriyasi kislorodi kam qonni tashiydi, o'pka venalari esa kislorodga boy qonni: tanada bu teskarisi.", "Лёгочная артерия несёт бедную кислородом кровь, а лёгочные вены — богатую: в теле наоборот.", "The pulmonary artery carries oxygen-poor blood and the pulmonary veins oxygen-rich blood, the reverse of the rest of the body."))
O('arteries', 'cardio', 10, ['kardiolog', 'tomirjarroh'], ("Arteriyalar", "Артерии", "Arteries"), "Arteriae",
  ("Butun tana bo'ylab: uyqu, o'mrov osti, yelka, son arteriyalari va boshqalar.", "По всему телу: сонные, подключичные, плечевые, бедренные и другие.", "Throughout the body: carotid, subclavian, brachial, femoral and others."),
  ("Qonni yurakdan a'zolarga olib boradi; devori qalin va elastik.", "Несут кровь от сердца к органам; стенка толстая и упругая.", "Carry blood from the heart to the organs; their walls are thick and elastic."),
  ("Arteriyalar → arteriolalar → kapillyarlar: kapillyar devori orqali modda almashinuvi bo'ladi.", "Артерии → артериолы → капилляры: через стенку капилляров идёт обмен веществ.", "Arteries → arterioles → capillaries, where exchange with the tissues happens through the capillary wall."),
  ("Puls bilakda va bo'yinda (uyqu arteriyasi) seziladi.", "Пульс прощупывается на запястье и на шее (сонная артерия).", "The pulse can be felt at the wrist and on the neck (carotid artery)."))
O('veins', 'cardio', 10, ['tomirjarroh', 'kardiolog'], ("Venalar", "Вены", "Veins"), "Venae",
  ("Butun tana bo'ylab, ko'pincha arteriyalar yonida.", "По всему телу, часто рядом с артериями.", "Throughout the body, often beside the arteries."),
  ("Qonni a'zolardan yurakka qaytaradi.", "Возвращают кровь от органов к сердцу.", "Bring blood back from the organs to the heart."),
  ("Devori yupqa; oyoq venalarida klapanlar qonning orqaga oqishiga yo'l qo'ymaydi, muskullar qisqarishi qonni yuqoriga suradi.", "Стенка тонкая; клапаны в венах ног не дают крови течь назад, сокращение мышц проталкивает её вверх.", "Thin walls; valves in the leg veins stop blood flowing back, and the muscles squeeze it upwards."),
  ("Klapanlar ishlamasa, varikoz kengayish paydo bo'ladi.", "Если клапаны не справляются, возникает варикозное расширение.", "When the valves fail, varicose veins appear."))

# ================= lymph and immunity =================
O('thymus', 'lymph', 10, ['immunolog', 'immunobiolog', 'pediatr'], ("Ayrisimon bez (timus)", "Вилочковая железа (тимус)", "Thymus"), "Thymus",
  ("Ko'krak qafasida, to'sh suyagi orqasida.", "В грудной клетке за грудиной.", "In the chest behind the sternum."),
  ("T-limfotsitlar shu yerda yetiladi va kasallikka qarshi kurashni o'rganadi.", "Здесь созревают T-лимфоциты и учатся бороться с болезнями.", "T lymphocytes mature here and learn to fight disease."),
  ("Immunitetning markaziy a'zosi; gormonlar ham ishlab chiqaradi.", "Центральный орган иммунитета; вырабатывает и гормоны.", "A central organ of immunity; it also makes hormones."),
  ("Bolalikda eng katta, balog'atdan keyin kichrayib, yog' to'qimasiga almashadi.", "Наибольший в детстве, после полового созревания уменьшается и замещается жиром.", "Largest in childhood; after puberty it shrinks and turns into fat."), also=['endo'])
O('spleen', 'lymph', 10, ['gematolog', 'jarroh', 'immunolog'], ("Taloq", "Селезёнка", "Spleen"), "Lien",
  ("Qorinning chap yuqori qismida, oshqozon orqasida.", "В левой верхней части живота за желудком.", "In the upper left of the belly, behind the stomach."),
  ("Qonni filtrlaydi: eski qizil qon tanachalarini parchalaydi va mikroblarga qarshi limfotsitlar hosil qiladi.", "Фильтрует кровь: разрушает старые эритроциты и образует лимфоциты против микробов.", "Filters the blood: breaks down old red cells and makes lymphocytes against microbes."),
  ("Qizil pulpa (qon filtri) va oq pulpa (limfoid to'qima).", "Красная пульпа (фильтр крови) и белая пульпа (лимфоидная ткань).", "Red pulp (the blood filter) and white pulp (lymphoid tissue)."),
  ("Eritrotsit taxminan 120 kun yashaydi.", "Эритроцит живёт около 120 дней.", "A red blood cell lives about 120 days."))
O('lymphnodes', 'lymph', 10, ['immunolog', 'onkolog', 'gematolog'], ("Limfa tugunlari va tomirlari", "Лимфатические узлы и сосуды", "Lymph nodes and vessels"), "Nodi et vasa lymphatica",
  ("Bo'yinda, qo'ltiqda, chovda va ichki a'zolar yonida.", "На шее, в подмышках, в паху и у внутренних органов.", "In the neck, armpits, groin and beside the inner organs."),
  ("Limfani filtrlab, mikroblarni ushlaydi; kasallikda kattalashadi.", "Фильтруют лимфу и задерживают микробы; при болезни увеличиваются.", "Filter the lymph and trap microbes; they swell during illness."),
  ("Limfa tomirlari to'qima suyuqligini yig'ib, ko'krak oqimi orqali venalarga quyadi.", "Лимфатические сосуды собирают тканевую жидкость и через грудной проток вливают её в вены.", "Lymph vessels collect tissue fluid and empty it into the veins through the thoracic duct."))
O('tonsils', 'lymph', 10, ['lor', 'immunolog'], ("Bodomsimon bezlar (murtaklar)", "Миндалины", "Tonsils"), "Tonsillae",
  ("Tomoqda, til ildizi yonida.", "В горле, у корня языка.", "In the throat, at the root of the tongue."),
  ("Og'iz va burundan kirgan mikroblarni birinchi bo'lib kutib oladi.", "Первыми встречают микробы, попадающие через рот и нос.", "The first guard against microbes coming in through the mouth and nose."),
  ("Halqum limfoid halqasining bir qismi.", "Часть лимфоидного глоточного кольца.", "Part of the lymphoid ring of the pharynx."),
  ("Yallig'lanishi angina (tonzillit) deyiladi.", "Их воспаление называют ангиной (тонзиллитом).", "Their inflammation is called tonsillitis."))

# ================= breathing =================
O('pharynx', 'resp', 7, ['lor'], ("Halqum", "Глотка", "Pharynx (throat)"), "Pharynx",
  ("Burun va og'iz bo'shlig'i orqasida.", "За носовой и ротовой полостью.", "Behind the nose and the mouth."),
  ("Havo va ovqat yo'llarining kesishgan joyi: havo hiqildoqqa, ovqat qizilo'ngachga o'tadi.", "Перекрёсток путей воздуха и пищи: воздух идёт в гортань, пища — в пищевод.", "The crossroads of air and food: air goes to the larynx, food to the esophagus."),
  ("Burun, og'iz va hiqildoq qismlari bor; yutganda hiqildoq usti tog'ayi hiqildoqni yopadi.", "Носовая, ротовая и гортанная части; при глотании надгортанник закрывает гортань.", "Nasal, oral and laryngeal parts; when we swallow, the epiglottis closes the larynx."), also=['dig'])
O('larynx', 'resp', 7, ['lor'], ("Hiqildoq", "Гортань", "Larynx (voice box)"), "Larynx",
  ("Bo'yinning old tomonida.", "На передней стороне шеи.", "At the front of the neck."),
  ("Havoni o'tkazadi va ovoz hosil qiladi.", "Проводит воздух и образует голос.", "Lets air through and makes the voice."),
  ("Tog'aylardan tuzilgan (eng kattasi qalqonsimon tog'ay); ichida tovush boylamlari bor.", "Построена из хрящей (самый крупный — щитовидный); внутри голосовые связки.", "Built of cartilages (the largest is the thyroid cartilage); the vocal cords are inside."),
  ("Erkaklarda qalqonsimon tog'ay bo'rtib turadi («Odam olmasi»).", "У мужчин щитовидный хрящ выступает («адамово яблоко»).", "In men the thyroid cartilage sticks out (the \"Adam's apple\")."))
O('trachea', 'resp', 7, ['pulmonolog', 'lor', 'torakal'], ("Traxeya (kekirdak)", "Трахея", "Trachea (windpipe)"), "Trachea",
  ("Bo'yin va ko'krakda, qizilo'ngach oldida.", "В шее и груди, перед пищеводом.", "In the neck and chest, in front of the esophagus."),
  ("Havoni hiqildoqdan bronxlarga o'tkazadi.", "Проводит воздух из гортани в бронхи.", "Carries air from the larynx to the bronchi."),
  ("Yarim halqa tog'aylar uni ochiq ushlaydi; kiprikli epiteliy changni yuqoriga chiqaradi.", "Хрящевые полукольца держат её открытой; реснитчатый эпителий выносит пыль вверх.", "C-shaped cartilage rings keep it open; ciliated lining sweeps dust upwards."),
  ("Uzunligi taxminan 10–12 sm.", "Длина около 10–12 см.", "About 10–12 cm long."))
O('bronchi', 'resp', 7, ['pulmonolog', 'torakal'], ("Bronxlar", "Бронхи", "Bronchi"), "Bronchi",
  ("Traxeyadan o'pkalarga tarmoqlanadi.", "Ветвятся от трахеи в лёгкие.", "Branch from the trachea into the lungs."),
  ("Havoni o'pkaning har bir qismiga tarqatadi.", "Разносят воздух во все части лёгких.", "Spread the air to every part of the lungs."),
  ("Bronxial daraxt: bosh bronxlar → bo'lak → segment bronxlari → bronxiolalar → alveolalar.", "Бронхиальное дерево: главные → долевые → сегментарные бронхи → бронхиолы → альвеолы.", "The bronchial tree: main → lobar → segmental bronchi → bronchioles → alveoli."),
  ("Astmada bronxlar torayadi va nafas olish qiyinlashadi.", "При астме бронхи сужаются и дышать становится трудно.", "In asthma the bronchi narrow and breathing becomes hard."))
LUNG = ['pulmonolog', 'torakal', 'transplantolog']
O('lungR', 'resp', 7, LUNG, ("O'ng o'pka", "Правое лёгкое", "Right lung"), "Pulmo dexter",
  ("Ko'krak qafasining o'ng tomonida.", "В правой половине грудной клетки.", "In the right side of the chest."),
  ("Havodagi kislorodni qonga beradi va qondan karbonat angidridni oladi.", "Передаёт кислород воздуха в кровь и забирает из крови углекислый газ.", "Passes oxygen from the air into the blood and takes carbon dioxide out of it."),
  ("Uch bo'lakdan iborat; gaz almashinuvi alveolalar devori orqali bo'ladi. Plevra pardasi bilan o'ralgan.", "Состоит из трёх долей; газообмен идёт через стенки альвеол. Покрыто плеврой.", "Has three lobes; gas exchange happens across the walls of the alveoli. Covered by the pleura."),
  ("Kattalar tinch holatda daqiqasiga taxminan 16–20 marta nafas oladi.", "Взрослый в покое делает около 16–20 вдохов в минуту.", "At rest an adult breathes about 16–20 times a minute."))
O('lungL', 'resp', 7, LUNG, ("Chap o'pka", "Левое лёгкое", "Left lung"), "Pulmo sinister",
  ("Ko'krak qafasining chap tomonida.", "В левой половине грудной клетки.", "In the left side of the chest."),
  ("Havodagi kislorodni qonga beradi va qondan karbonat angidridni oladi.", "Передаёт кислород воздуха в кровь и забирает из крови углекислый газ.", "Passes oxygen from the air into the blood and takes carbon dioxide out of it."),
  ("Ikki bo'lakdan iborat va o'ngidan kichikroq: unda yurak uchun o'yiq bor.", "Состоит из двух долей и меньше правого: в нём есть сердечная вырезка.", "Has two lobes and is smaller than the right: it has a notch for the heart."),
  ("Ikki o'pkada yuzlab million alveola bor.", "В двух лёгких сотни миллионов альвеол.", "The two lungs hold hundreds of millions of alveoli."))
O('diaphragm', 'resp', 7, ['pulmonolog', 'torakal', 'jarroh'], ("Diafragma", "Диафрагма", "Diaphragm"), "Diaphragma",
  ("Ko'krak va qorin bo'shliqlari orasida.", "Между грудной и брюшной полостями.", "Between the chest and the belly."),
  ("Asosiy nafas muskuli: qisqarganda pastga tushadi va o'pkaga havo kiradi.", "Главная дыхательная мышца: сокращаясь, опускается, и воздух входит в лёгкие.", "The main breathing muscle: when it contracts it moves down and air flows into the lungs."),
  ("Gumbazsimon muskul-pay to'siq; undan qizilo'ngach, aorta va pastki kovak vena o'tadi.", "Куполообразная мышечно-сухожильная перегородка; через неё проходят пищевод, аорта и нижняя полая вена.", "A dome of muscle and tendon; the esophagus, aorta and inferior vena cava pass through it."),
  ("Hiqichoq diafragmaning to'satdan qisqarishidir.", "Икота — внезапные сокращения диафрагмы.", "Hiccups are sudden contractions of the diaphragm."), also=['musc'])

# ================= digestion =================
GI = ['gastroenterolog', 'jarroh']
O('teeth', 'dig', 5, ['stomatolog', 'ortodont', 'jagyuz'], ("Tishlar", "Зубы", "Teeth"), "Dentes",
  ("Yuqori va pastki jag'larda.", "В верхней и нижней челюстях.", "In the upper and lower jaws."),
  ("Ovqatni kesadi, tishlaydi va maydalaydi.", "Откусывают, разрывают и перетирают пищу.", "Cut, tear and grind food."),
  ("Kurak, qoziq, kichik va katta oziq tishlar. Tish tuzilishi: emal, dentin, pulpa (nerv va tomirlar), ildiz.", "Резцы, клыки, малые и большие коренные. Строение: эмаль, дентин, пульпа (нервы и сосуды), корень.", "Incisors, canines, premolars and molars. Built of enamel, dentin, pulp (nerves and vessels) and the root."),
  ("Kattalarda 32 ta doimiy, bolalarda 20 ta sut tishi; emal tanadagi eng qattiq modda.", "У взрослых 32 постоянных зуба, у детей 20 молочных; эмаль — самое твёрдое вещество тела.", "Adults have 32 permanent teeth, children 20 milk teeth; enamel is the hardest substance in the body."))
O('salivary', 'dig', 5, ['stomatolog', 'lor', 'jagyuz'], ("So'lak bezlari", "Слюнные железы", "Salivary glands"), "Glandulae salivariae",
  ("Quloq oldida, jag' ostida va til ostida.", "Перед ухом, под челюстью и под языком.", "In front of the ear, under the jaw and under the tongue."),
  ("So'lak ishlab chiqaradi: u ovqatni namlaydi va kraxmalni parchalashni boshlaydi.", "Вырабатывают слюну: она смачивает пищу и начинает расщеплять крахмал.", "Make saliva, which wets food and starts breaking down starch."),
  ("Uch juft yirik bez: quloq oldi, jag' osti va til osti; so'lakda amilaza fermenti bor.", "Три пары крупных желёз: околоушные, поднижнечелюстные и подъязычные; в слюне есть фермент амилаза.", "Three pairs of large glands: parotid, submandibular and sublingual; saliva contains the enzyme amylase."))
O('esophagus', 'dig', 5, GI + ['torakal'], ("Qizilo'ngach", "Пищевод", "Esophagus"), "Oesophagus",
  ("Halqumdan oshqozongacha, traxeya orqasida.", "От глотки до желудка, позади трахеи.", "From the pharynx to the stomach, behind the trachea."),
  ("Ovqatni to'lqinsimon qisqarishlar (peristaltika) bilan oshqozonga suradi.", "Проталкивает пищу в желудок волнообразными сокращениями (перистальтикой).", "Pushes food to the stomach with waves of contraction (peristalsis)."),
  ("Muskulli naycha; diafragma teshigidan o'tadi.", "Мышечная трубка; проходит через отверстие диафрагмы.", "A muscular tube; it passes through an opening in the diaphragm."),
  ("Uzunligi taxminan 25 sm.", "Длина около 25 см.", "About 25 cm long."))
O('stomach', 'dig', 5, GI, ("Oshqozon", "Желудок", "Stomach"), "Gaster (ventriculus)",
  ("Qorinning chap yuqori qismida, diafragma ostida.", "В левой верхней части живота, под диафрагмой.", "In the upper left of the belly, under the diaphragm."),
  ("Ovqatni saqlaydi, aralashtiradi va oqsillarni hazm qilishni boshlaydi.", "Хранит и перемешивает пищу и начинает переваривать белки.", "Stores and churns food and starts digesting proteins."),
  ("Oshqozon shirasida xlorid kislota va pepsin bor; shilliq qavat devorni kislotadan himoya qiladi.", "В желудочном соке соляная кислота и пепсин; слизь защищает стенку от кислоты.", "Gastric juice contains hydrochloric acid and pepsin; mucus protects the wall from the acid."))
O('liver', 'dig', 6, ['gepatolog', 'gastroenterolog', 'jarroh', 'transplantolog'], ("Jigar", "Печень", "Liver"), "Hepar",
  ("Qorinning o'ng yuqori qismida, diafragma ostida.", "В правой верхней части живота, под диафрагмой.", "In the upper right of the belly, under the diaphragm."),
  ("O't (safro) ishlab chiqaradi, zaharlarni zararsizlantiradi, glikogen va vitaminlarni saqlaydi, qon oqsillarini hosil qiladi.", "Вырабатывает желчь, обезвреживает яды, запасает гликоген и витамины, образует белки крови.", "Makes bile, neutralises poisons, stores glycogen and vitamins, and makes blood proteins."),
  ("Bo'laklardan iborat; darvoza venasi ichakdan so'rilgan moddalarni jigarga olib keladi.", "Состоит из долек; воротная вена приносит в печень вещества, всосавшиеся в кишечнике.", "Made of lobules; the portal vein brings the substances absorbed in the intestine to the liver."),
  ("Eng katta bez (taxminan 1,5 kg); qisman olib tashlansa qayta tiklana oladi.", "Самая крупная железа (около 1,5 кг); после частичного удаления может восстанавливаться.", "The largest gland (about 1,5 kg); it can regrow after part of it is removed."))
O('gallbladder', 'dig', 6, ['gepatolog', 'jarroh'], ("O't pufagi", "Желчный пузырь", "Gallbladder"), "Vesica biliaris",
  ("Jigarning ostida.", "Под печенью.", "Under the liver."),
  ("O'tni yig'adi va quyuqlashtiradi; ovqatdan keyin uni o'n ikki barmoq ichakka chiqaradi.", "Накапливает и сгущает желчь; после еды выпускает её в двенадцатиперстную кишку.", "Stores and concentrates bile and releases it into the duodenum after a meal."),
  ("O't yog'larni mayda tomchilarga ajratadi (emulsiyalaydi).", "Желчь дробит жиры на мелкие капли (эмульгирует).", "Bile breaks fats into small droplets (emulsifies them)."),
  ("Unda toshlar paydo bo'lishi mumkin (o't-tosh kasalligi).", "В нём могут образоваться камни (желчнокаменная болезнь).", "Stones can form in it (gallstones)."))
O('pancreas', 'dig', 6, ['gastroenterolog', 'endokrinolog', 'jarroh'], ("Oshqozon osti bezi", "Поджелудочная железа", "Pancreas"), "Pancreas",
  ("Oshqozon orqasida, ko'ndalang yotadi.", "Лежит поперёк позади желудка.", "Lies across the body behind the stomach."),
  ("Hazm shirasini (fermentlarini) ichakka va insulin hamda glyukagon gormonlarini qonga chiqaradi.", "Выделяет пищеварительный сок (ферменты) в кишку и гормоны инсулин и глюкагон в кровь.", "Releases digestive juice (enzymes) into the intestine and the hormones insulin and glucagon into the blood."),
  ("Aralash bez: ekzokrin qismi va endokrin Langergans orolchalari.", "Смешанная железа: экзокринная часть и эндокринные островки Лангерганса.", "A mixed gland: an exocrine part and the endocrine islets of Langerhans."),
  ("Insulin yetishmasa, qandli diabet rivojlanadi.", "При нехватке инсулина развивается сахарный диабет.", "Without enough insulin, diabetes develops."), also=['endo'])
O('smallint', 'dig', 5, GI, ("Ingichka ichak", "Тонкая кишка", "Small intestine"), "Intestinum tenue",
  ("Qorinning markazida, halqa-halqa bo'lib.", "В центре живота петлями.", "Coiled in the middle of the belly."),
  ("Ovqat shu yerda oxirigacha hazm bo'ladi va oziq moddalar qonga so'riladi.", "Здесь пища окончательно переваривается и питательные вещества всасываются в кровь.", "Food is fully digested here and the nutrients are absorbed into the blood."),
  ("O'n ikki barmoq, och va yonbosh ichak; devoridagi vorsinkalar so'rilish yuzasini juda kattalashtiradi.", "Двенадцатиперстная, тощая и подвздошная кишка; ворсинки стенки резко увеличивают поверхность всасывания.", "Duodenum, jejunum and ileum; villi on its wall greatly enlarge the absorbing surface."),
  ("Hazm yo'lining eng uzun qismi: bir necha metr.", "Самая длинная часть пищеварительного тракта: несколько метров.", "The longest part of the digestive tract: several metres."))
O('largeint', 'dig', 5, ['gastroenterolog', 'proktolog', 'jarroh'], ("Yo'g'on ichak", "Толстая кишка", "Large intestine (colon)"), "Intestinum crassum",
  ("Ingichka ichak atrofida ramka kabi.", "Рамкой вокруг тонкой кишки.", "Framing the small intestine."),
  ("Suvni so'radi va qoldiqdan najas hosil qiladi; foydali bakteriyalar vitaminlar (K, B guruhi) hosil qiladi.", "Всасывает воду и формирует из остатков кал; полезные бактерии образуют витамины (K, группы B).", "Absorbs water and forms stool; helpful bacteria make vitamins (K, some B)."),
  ("Ko'r ichak, ko'tariluvchi, ko'ndalang, tushuvchi va sigmasimon chambar ichak, to'g'ri ichak.", "Слепая, восходящая, поперечная, нисходящая и сигмовидная ободочная, прямая кишка.", "Caecum, ascending, transverse, descending and sigmoid colon, rectum."),
  ("Uzunligi taxminan 1,5 m.", "Длина около 1,5 м.", "About 1,5 m long."))
O('appendix', 'dig', 5, ['jarroh', 'gastroenterolog'], ("Chuvalchangsimon o'simta (appendiks)", "Червеобразный отросток (аппендикс)", "Appendix"), "Appendix vermiformis",
  ("Qorinning o'ng pastki qismida, ko'r ichakda.", "В правой нижней части живота, у слепой кишки.", "In the lower right of the belly, on the caecum."),
  ("Limfoid to'qimaga boy; ichak bakteriyalari va immunitetga aloqador deb hisoblanadi.", "Богат лимфоидной тканью; считается связанным с кишечной флорой и иммунитетом.", "Rich in lymphoid tissue; thought to support the gut bacteria and immunity."),
  ("Ko'r ichakdan chiqadigan ingichka naycha.", "Тонкая трубка, отходящая от слепой кишки.", "A thin tube coming off the caecum."),
  ("Yallig'lansa (appenditsit), jarroh uni olib tashlaydi.", "При воспалении (аппендицит) хирург его удаляет.", "When inflamed (appendicitis), a surgeon removes it."))
O('rectum', 'dig', 5, ['proktolog', 'jarroh'], ("To'g'ri ichak", "Прямая кишка", "Rectum"), "Rectum",
  ("Chanoq ichida, yo'g'on ichakning oxirida.", "В тазу, в конце толстой кишки.", "In the pelvis, at the end of the large intestine."),
  ("Najasni yig'adi va tashqariga chiqaradi.", "Накапливает и выводит кал.", "Stores stool and lets it out."),
  ("Orqa chiqaruv teshigi ixtiyoriy va ixtiyorsiz sfinkterlar bilan yopiladi.", "Заднепроходное отверстие закрыто произвольным и непроизвольным сфинктерами.", "The anus is closed by voluntary and involuntary sphincters."))

# ================= urinary =================
O('kidneys', 'uri', 8, ['nefrolog', 'urolog', 'transplantolog'], ("Buyraklar", "Почки", "Kidneys"), "Renes",
  ("Bel sohasida, umurtqa pog'onasining ikki yonida.", "В поясничной области по бокам позвоночника.", "In the lower back on both sides of the spine."),
  ("Qonni filtrlaydi va siydik hosil qiladi; qon bosimi va tuz-suv muvozanatini boshqaradi.", "Фильтруют кровь и образуют мочу; регулируют давление и водно-солевой баланс.", "Filter the blood and make urine; control blood pressure and the salt and water balance."),
  ("Tuzilish birligi nefron: koptokcha (filtrlash) va kanalchalar (qayta so'rilish). Po'stloq va mag'iz qavati, buyrak jomchasi.", "Структурная единица — нефрон: клубочек (фильтрация) и канальцы (обратное всасывание). Корковое и мозговое вещество, почечная лоханка.", "The unit is the nephron: the glomerulus (filtering) and the tubules (reabsorption). Cortex, medulla and renal pelvis."),
  ("Har bir buyrakda taxminan 1 million nefron bor.", "В каждой почке около 1 миллиона нефронов.", "Each kidney has about 1 million nephrons."))
O('ureters', 'uri', 8, ['urolog'], ("Siydik yo'llari (siydik nayi)", "Мочеточники", "Ureters"), "Ureteres",
  ("Buyraklardan siydik pufagigacha.", "От почек до мочевого пузыря.", "From the kidneys to the bladder."),
  ("Siydikni buyrakdan pufakka olib boradi.", "Несут мочу из почек в пузырь.", "Carry urine from the kidneys to the bladder."),
  ("Muskulli naychalar: siydikni peristaltika bilan suradi.", "Мышечные трубки: проталкивают мочу перистальтикой.", "Muscular tubes that move urine by peristalsis."),
  ("Buyrak toshi siydik nayida tiqilib, kuchli og'riq beradi.", "Камень, застрявший в мочеточнике, вызывает сильную боль.", "A kidney stone stuck in a ureter causes severe pain."))
O('bladder', 'uri', 8, ['urolog'], ("Siydik pufagi", "Мочевой пузырь", "Urinary bladder"), "Vesica urinaria",
  ("Chanoqda, qov suyagi orqasida.", "В тазу, за лобковой костью.", "In the pelvis, behind the pubic bone."),
  ("Siydikni yig'adi va vaqti kelganda chiqaradi.", "Накапливает мочу и выпускает её в нужное время.", "Collects urine and lets it out when the time comes."),
  ("Devori cho'ziluvchan muskul; to'lganda miyaga signal boradi.", "Стенка — растяжимая мышца; при наполнении сигнал идёт в мозг.", "Its wall is stretchy muscle; when full, a signal goes to the brain."),
  ("Odatda taxminan 300–500 ml siydik sig'adi.", "Обычно вмещает около 300–500 мл мочи.", "Usually holds about 300–500 ml of urine."))
O('urethra', 'uri', 8, ['urolog'], ("Siydik chiqarish kanali", "Мочеиспускательный канал", "Urethra"), "Urethra",
  ("Siydik pufagidan tashqariga.", "От мочевого пузыря наружу.", "From the bladder to the outside."),
  ("Siydikni tashqariga chiqaradi.", "Выводит мочу наружу.", "Lets urine out of the body."),
  ("Erkaklarda uzunroq va urug' yo'li ham hisoblanadi.", "У мужчин длиннее и служит также семявыносящим путём.", "Longer in men, where it also carries semen."))

# ================= reproductive =================
O('testes', 'rep', 8, ['urolog', 'androlog'], ("Urug'donlar (moyaklar)", "Яички", "Testes"), "Testes",
  ("Yorg'oqda, tana tashqarisida (erkaklarda).", "В мошонке, вне тела (у мужчин).", "In the scrotum, outside the body (in men)."),
  ("Spermatozoidlar va testosteron gormonini hosil qiladi.", "Образуют сперматозоиды и гормон тестостерон.", "Make sperm and the hormone testosterone."),
  ("Spermatozoidlar burama urug' kanalchalarida hosil bo'ladi; tana tashqarisidagi biroz past harorat ular uchun kerak.", "Сперматозоиды образуются в извитых семенных канальцах; им нужна чуть более низкая температура вне тела.", "Sperm form in the seminiferous tubules; they need the slightly lower temperature outside the body."), also=['endo'])
O('prostate', 'rep', 8, ['urolog', 'androlog'], ("Prostata bezi", "Предстательная железа", "Prostate"), "Prostata",
  ("Siydik pufagi ostida (erkaklarda).", "Под мочевым пузырём (у мужчин).", "Under the bladder (in men)."),
  ("Urug' suyuqligining bir qismini ishlab chiqaradi.", "Вырабатывает часть семенной жидкости.", "Makes part of the seminal fluid."),
  ("Siydik chiqarish kanalini o'rab turadi; yoshi kattalarda kattalashishi siydik chiqarishni qiyinlashtiradi.", "Охватывает мочеиспускательный канал; её увеличение у пожилых затрудняет мочеиспускание.", "Surrounds the urethra; its enlargement in older men makes urination harder."))
O('ovaries', 'rep', 8, ['ginekolog', 'endokrinolog'], ("Tuxumdonlar", "Яичники", "Ovaries"), "Ovaria",
  ("Chanoqda, bachadonning ikki yonida (ayollarda).", "В тазу по бокам матки (у женщин).", "In the pelvis on both sides of the uterus (in women)."),
  ("Tuxum hujayralarni yetiltiradi va estrogen hamda progesteron gormonlarini hosil qiladi.", "Созревают яйцеклетки; вырабатывают гормоны эстроген и прогестерон.", "Mature the egg cells and make the hormones oestrogen and progesterone."),
  ("Follikulalar yetiladi; ovulyatsiyada tuxum hujayra bachadon nayiga chiqadi.", "Созревают фолликулы; при овуляции яйцеклетка выходит в маточную трубу.", "Follicles mature; at ovulation the egg is released into the uterine tube."), also=['endo'])
O('tubes', 'rep', 8, ['ginekolog'], ("Bachadon naylari", "Маточные трубы", "Uterine (fallopian) tubes"), "Tubae uterinae",
  ("Tuxumdonlardan bachadongacha.", "От яичников к матке.", "From the ovaries to the uterus."),
  ("Tuxum hujayrani bachadonga olib boradi; urug'lanish odatda shu yerda bo'ladi.", "Проводят яйцеклетку к матке; оплодотворение обычно происходит здесь.", "Carry the egg to the uterus; fertilisation usually happens here."),
  ("Devoridagi kipriklar va muskullar tuxum hujayrani suradi.", "Реснички и мышцы стенки продвигают яйцеклетку.", "Cilia and muscle in the wall move the egg along."))
O('uterus', 'rep', 8, ['ginekolog'], ("Bachadon", "Матка", "Uterus"), "Uterus",
  ("Chanoqda, siydik pufagi va to'g'ri ichak orasida (ayollarda).", "В тазу между мочевым пузырём и прямой кишкой (у женщин).", "In the pelvis between the bladder and the rectum (in women)."),
  ("Homila shu yerda rivojlanadi va tug'ruqda uni tashqariga chiqaradi.", "Здесь развивается плод; при родах матка его изгоняет.", "The baby develops here, and the uterus pushes it out during birth."),
  ("Muskulli (silliq muskul) a'zo; ichki qavati (endometriy) har oy yangilanadi.", "Мышечный (гладкомышечный) орган; внутренний слой (эндометрий) обновляется каждый месяц.", "A muscular (smooth muscle) organ; its lining (endometrium) renews every month."))
O('breasts', 'rep', 8, ['ginekolog', 'onkolog', 'plastik'], ("Sut bezlari (ko'krak)", "Молочные железы (грудь)", "Breasts (mammary glands)"), "Glandulae mammariae",
  ("Ko'krak qafasining old tomonida, katta ko'krak muskuli ustida (ayollarda rivojlangan).", "На передней стенке груди, поверх большой грудной мышцы (развиты у женщин).", "On the front of the chest, over the pectoralis major muscle (developed in women)."),
  ("Tug'ruqdan keyin bolani boqish uchun sut hosil qiladi.", "После родов вырабатывают молоко для кормления ребёнка.", "Make milk to feed the baby after birth."),
  ("15–20 bo'lakdan iborat, ularning sut yo'llari so'rg'ichga ochiladi; atrofi yog' to'qimasi. Prolaktin sut hosil qildiradi, oksitotsin uni chiqaradi.", "Состоят из 15–20 долей, их млечные протоки открываются на соске; вокруг жировая ткань. Пролактин вызывает образование молока, окситоцин — его выделение.", "Made of 15–20 lobes whose milk ducts open at the nipple, set in fat. Prolactin makes the milk, oxytocin lets it out."),
  ("Sut bezlari o'zgargan ter bezlaridir; sutemizuvchilar (Mammalia) nomi shulardan olingan.", "Молочные железы — видоизменённые потовые железы; от них получил название класс млекопитающих (Mammalia).", "Mammary glands are modified sweat glands; mammals (Mammalia) are named after them."))

# ================= endocrine =================
O('pituitary', 'endo', 9, ['endokrinolog', 'neyroxirurg'], ("Gipofiz", "Гипофиз", "Pituitary gland"), "Hypophysis",
  ("Bosh miya ostida, turk egarida.", "Под головным мозгом, в турецком седле.", "Under the brain, in a pocket of the sphenoid bone."),
  ("Boshqa bezlarni boshqaradi; o'sish gormonini ham ishlab chiqaradi.", "Управляет другими железами; вырабатывает и гормон роста.", "Controls the other glands and makes growth hormone."),
  ("Old bo'lak (adenogipofiz) va orqa bo'lak (neyrogipofiz); gipotalamus uni boshqaradi.", "Передняя доля (аденогипофиз) и задняя (нейрогипофиз); им управляет гипоталамус.", "Anterior lobe (adenohypophysis) and posterior lobe (neurohypophysis); the hypothalamus controls it."),
  ("No'xatdek kichik, lekin «bezlar dirijyori» deyiladi.", "Размером с горошину, но его называют «дирижёром желёз».", "The size of a pea, but called the \"conductor of the glands\"."))
O('pineal', 'endo', 9, ['endokrinolog', 'neyrobiolog'], ("Epifiz (g'uddasimon bez)", "Эпифиз (шишковидная железа)", "Pineal gland"), "Glandula pinealis",
  ("Miyaning markazida, orqada.", "В центре мозга, сзади.", "Deep in the centre of the brain, at the back."),
  ("Melatonin gormonini ishlab chiqaradi: uyqu va kun-tun ritmini boshqaradi.", "Вырабатывает мелатонин: управляет сном и суточным ритмом.", "Makes melatonin, which controls sleep and the day–night rhythm."),
  ("Qorong'ida melatonin ko'proq ajraladi.", "В темноте мелатонина выделяется больше.", "More melatonin is released in the dark."))
O('thyroid', 'endo', 9, ['endokrinolog', 'jarroh'], ("Qalqonsimon bez", "Щитовидная железа", "Thyroid gland"), "Glandula thyroidea",
  ("Bo'yinning old tomonida, hiqildoq ostida.", "На передней стороне шеи, ниже гортани.", "At the front of the neck, below the larynx."),
  ("Tiroksin gormonlari bilan moddalar almashinuvi tezligini va bolalarda o'sishni boshqaradi.", "Гормонами тироксином управляет скоростью обмена веществ и ростом у детей.", "Its thyroxine hormones set the speed of metabolism and growth in children."),
  ("Ikki bo'lak va bo'yincha; gormonlar uchun yod kerak. Kalsitonin ham ishlab chiqaradi.", "Две доли и перешеек; для гормонов нужен йод. Вырабатывает и кальцитонин.", "Two lobes and an isthmus; its hormones need iodine. It also makes calcitonin."),
  ("Yod yetishmasa, bez kattalashadi (buqoq).", "При нехватке йода железа увеличивается (зоб).", "Without enough iodine the gland swells (goitre)."))
O('parathyroid', 'endo', 9, ['endokrinolog'], ("Qalqonsimon bez oldi bezlari", "Околощитовидные железы", "Parathyroid glands"), "Glandulae parathyroideae",
  ("Qalqonsimon bezning orqa yuzasida.", "На задней поверхности щитовидной железы.", "On the back of the thyroid gland."),
  ("Paratgormon orqali qondagi kalsiy miqdorini boshqaradi.", "Паратгормоном регулируют уровень кальция в крови.", "Control the calcium level in the blood with parathyroid hormone."),
  ("Odatda 4 ta kichik bez.", "Обычно 4 маленькие железы.", "Usually 4 small glands."))
O('adrenals', 'endo', 9, ['endokrinolog'], ("Buyrak usti bezlari", "Надпочечники", "Adrenal glands"), "Glandulae suprarenales",
  ("Buyraklarning ustida.", "На верхушках почек.", "On top of the kidneys."),
  ("Adrenalin (xavfga tez javob), kortizol (stress) va aldosteron (tuz-suv) gormonlarini chiqaradi.", "Выделяют адреналин (быстрый ответ на опасность), кортизол (стресс) и альдостерон (соль и вода).", "Release adrenaline (fast reaction to danger), cortisol (stress) and aldosterone (salt and water)."),
  ("Po'stloq qavati (kortikosteroidlar) va mag'iz qavati (adrenalin, noradrenalin).", "Корковое вещество (кортикостероиды) и мозговое (адреналин, норадреналин).", "The cortex (corticosteroids) and the medulla (adrenaline, noradrenaline)."))

# ================= skin =================
O('skin', 'skin', 12, ['dermatolog', 'plastik'], ("Teri", "Кожа", "Skin"), "Cutis",
  ("Butun tanani qoplaydi.", "Покрывает всё тело.", "Covers the whole body."),
  ("Mikroblar, quyosh nuri va jarohatdan himoya qiladi; ter bilan sovutadi; tegish, issiq-sovuq va og'riqni sezadi; quyoshda D vitamini hosil qiladi.",
   "Защищает от микробов, солнца и травм; охлаждает потом; ощущает прикосновение, тепло, холод и боль; на солнце образует витамин D.",
   "Protects against microbes, sunlight and injury; cools us with sweat; senses touch, heat, cold and pain; makes vitamin D in sunlight."),
  ("Qavatlari: epidermis, derma (xususiy teri) va teri osti yog' kletchatkasi. Hosilalari: soch, tirnoq, ter va yog' bezlari.",
   "Слои: эпидермис, дерма и подкожная жировая клетчатка. Производные: волосы, ногти, потовые и сальные железы.",
   "Layers: epidermis, dermis and the fat layer underneath. It also makes hair, nails, sweat and oil glands."),
  ("Tanadagi eng katta a'zo: kattalarda yuzasi taxminan 1,5–2 m².", "Самый большой орган тела: у взрослого площадь около 1,5–2 м².", "The largest organ of the body: about 1,5–2 m² in an adult."), also=['sense'])
