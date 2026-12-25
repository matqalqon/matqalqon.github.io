# Fizika, semester 1, lectures M2-M8: curvilinear motion, rotation, Newton's laws and momentum, rigid-body rotation,
# work and energy, gravitation, relativity. Text (uz, ru, en); formulas as people write them; [unit] marks a unit the
# build localises. Every worked example has chk() (tests/check_physics.py). Each LAB has as many steps as its APP.n.
from math import pi, sqrt
from content.physics.base import L, Q, ST, LAB, PAGE, EX, T, close

TOPICS = []

# ------------------------------------------------------------------------------------------------- M2
TOPICS.append(T(
    'curv', '🎢',
    L("Egri chiziqli harakat. Normal va tangensial tezlanish", 'Криволинейное движение. Нормальное и тангенциальное ускорения', 'Curvilinear motion. Normal and tangential acceleration'),
    L("Yo'l burilishi, aylana yo'lakdagi yuguruvchi, sputnik orbitasi, disk ustidagi lazer kallagi — haqiqiy harakatlarning aksariyati egri chiziq bo'ylab bo'ladi. "
      "Burilishda tezlik o'zgarmasa ham tezlanish bor: tezlik vektorining yo'nalishi o'zgaradi. Muhandis yo'l burilishining radiusini, temir yo'lning qiyaligini, "
      "avtomobil tezligi chegarasini aynan normal tezlanish aₙ = v²/R orqali hisoblaydi. Bu mavzuda tezlanish ikki qismga — tezlik kattaligini o'zgartiruvchi "
      "tangensial aτ va yo'nalishini o'zgartiruvchi normal aₙ ga ajratiladi.",
      'Поворот дороги, бегун на круговой дорожке, орбита спутника, лазерная головка над диском — большинство реальных движений криволинейны. '
      'На повороте ускорение есть, даже если скорость по модулю не меняется: меняется направление вектора скорости. Радиус поворота дороги, наклон полотна железной дороги, '
      'ограничение скорости инженер рассчитывает именно через нормальное ускорение aₙ = v²/R. В теме ускорение раскладывается на две части: тангенциальное aτ, '
      'меняющее модуль скорости, и нормальное aₙ, меняющее её направление.',
      'A bend in the road, a runner on a circular track, a satellite orbit, the laser head over a disc: most real motions follow curves. '
      'On a bend there is an acceleration even if the speed stays the same, because the direction of the velocity vector changes. Engineers compute the radius of a road bend, '
      'the tilt of a railway track and speed limits from exactly this normal acceleration aₙ = v²/R. This topic splits acceleration into two parts: the tangential aτ, '
      'which changes the speed, and the normal aₙ, which changes the direction.'),
    [
        (L("Egri chiziqli harakatda tezlik", 'Скорость при криволинейном движении', 'Velocity on a curve'),
         L("Oniy tezlik v = dr/dt har doim trayektoriyaga urinma bo'ylab yo'naladi. Charxtosh uchqunlari va aylantirilgan toshning ip uzilgach uchib ketishi buni ko'rsatadi: "
           "ular urinma bo'ylab ketadi. Egri chiziq bo'ylab tekis (|v| = const) harakatda ham tezlik vektori o'zgaradi, demak, tezlanish nolga teng emas.",
           'Мгновенная скорость v = dr/dt всегда направлена по касательной к траектории. Это видно по искрам от точильного камня и по камню, слетевшему с оборвавшейся нити: '
           'они улетают по касательной. Даже при равномерном (|v| = const) движении по кривой вектор скорости меняется, значит, ускорение не равно нулю.',
           'The instantaneous velocity v = dr/dt always points along the tangent to the path. Sparks from a grinding wheel and a stone flying off when its string breaks show it: '
           'they leave along the tangent. Even when the speed |v| is constant on a curve, the velocity vector changes, so the acceleration is not zero.')),
        (L("Egrilik radiusi", 'Радиус кривизны', 'Radius of curvature'),
         L("Egri chiziqning har bir kichik bo'lagini aylana yoyi deb olish mumkin. Shu aylana — egrilik aylanasi, uning radiusi R — egrilik radiusi. "
           "To'g'ri chiziqda R = ∞, keskin burilishda R kichik. Egrilik k = 1/R. Tajribadagi kanalning birinchi burilishi R = 2,3 m, ikkinchisi R = 1,1 m.",
           'Каждый малый участок кривой можно считать дугой окружности. Эта окружность — окружность кривизны, её радиус R — радиус кривизны. '
           'На прямой R = ∞, на крутом повороте R мал. Кривизна k = 1/R. В нашем опыте первый поворот жёлоба имеет R = 2,3 м, второй — R = 1,1 м.',
           'Every short piece of a curve can be taken as an arc of a circle: the circle of curvature, whose radius R is the radius of curvature. '
           'On a straight line R = ∞; on a sharp bend R is small. The curvature is k = 1/R. In our experiment the first bend of the channel has R = 2.3 m and the second R = 1.1 m.')),
        (L("Normal (markazga intilma) tezlanish", 'Нормальное (центростремительное) ускорение', 'Normal (centripetal) acceleration'),
         L("Tezlik yo'nalishining o'zgarishi normal tezlanishni beradi: aₙ = v²/R. U trayektoriyaga perpendikulyar, egrilik markaziga qarab yo'nalgan. "
           "Tezlik 2 marta ortsa, aₙ 4 marta ortadi; radius 2 marta kichraysa, aₙ 2 marta ortadi. Shuning uchun keskin burilishlar oldidan tezlik cheklanadi.",
           'Изменение направления скорости даёт нормальное ускорение: aₙ = v²/R. Оно перпендикулярно траектории и направлено к центру кривизны. '
           'Если скорость вырастет в 2 раза, aₙ вырастет в 4 раза; если радиус уменьшится в 2 раза, aₙ вырастет в 2 раза. Поэтому перед крутыми поворотами скорость ограничивают.',
           'The change in the direction of the velocity gives the normal acceleration aₙ = v²/R. It is perpendicular to the path and points to the centre of curvature. '
           'Double the speed and aₙ grows four times; halve the radius and aₙ doubles. That is why speed is limited before sharp bends.')),
        (L("Tangensial tezlanish", 'Тангенциальное ускорение', 'Tangential acceleration'),
         L("Tezlik kattaligining o'zgarishi tangensial tezlanishni beradi: aτ = d|v|/dt. U urinma bo'ylab yo'nalgan: tezlanayotganda tezlik tomonga, sekinlashayotganda unga qarshi. "
           "To'g'ri chiziqli harakatda aₙ = 0 va butun tezlanish tangensial; aylana bo'ylab tekis harakatda aτ = 0 va butun tezlanish normal.",
           'Изменение модуля скорости даёт тангенциальное ускорение: aτ = d|v|/dt. Оно направлено по касательной: при разгоне — по скорости, при торможении — против неё. '
           'При прямолинейном движении aₙ = 0 и всё ускорение тангенциальное; при равномерном движении по окружности aτ = 0 и всё ускорение нормальное.',
           'The change in the speed gives the tangential acceleration aτ = d|v|/dt. It points along the tangent: with the velocity when speeding up, against it when slowing down. '
           'In straight-line motion aₙ = 0 and all the acceleration is tangential; in uniform circular motion aτ = 0 and all of it is normal.')),
        (L("To'liq tezlanish", 'Полное ускорение', 'Total acceleration'),
         L("To'liq tezlanish ikki tashkil etuvchining vektor yig'indisi: a = aτ + aₙ. Ular o'zaro perpendikulyar, shuning uchun moduli a = √(aτ² + aₙ²). "
           "Tajribada binafsha strelka — to'liq tezlanish, u to'q sariq aτ va ko'k aₙ strelkalaridan qurilgan parallelogramm diagonali.",
           'Полное ускорение — векторная сумма двух составляющих: a = aτ + aₙ. Они взаимно перпендикулярны, поэтому модуль a = √(aτ² + aₙ²). '
           'В опыте фиолетовая стрелка — полное ускорение, диагональ параллелограмма, построенного на оранжевой aτ и синей aₙ.',
           'The total acceleration is the vector sum of the two parts: a = aτ + aₙ. They are perpendicular, so its size is a = √(aτ² + aₙ²). '
           'In the experiment the purple arrow is the total acceleration: the diagonal of the parallelogram built on the orange aτ and the blue aₙ.')),
    ],
    PAGE('a = √(aτ² + aₙ²)',
         [('aₙ', L('normal tezlanish, v²/R', 'нормальное ускорение, v²/R', 'normal acceleration, v²/R')), ('aτ', L('tangensial tezlanish, dv/dt', 'тангенциальное ускорение, dv/dt', 'tangential acceleration, dv/dt')),
          ('R', L('egrilik radiusi, m', 'радиус кривизны, м', 'radius of curvature, m')), ('v', L('tezlik, m/s', 'скорость, м/с', 'speed, m/s'))],
         L("Sharcha bir xil tezlik bilan avval katta (R = 2,3 m), keyin kichik (R = 1,1 m) burilishdan o'tadi. Qayerda normal tezlanish kattaroq?",
           'Шарик с одной и той же скоростью проходит сначала большой (R = 2,3 м), потом малый (R = 1,1 м) поворот. Где нормальное ускорение больше?',
           'The ball goes at the same speed first through the wide bend (R = 2.3 m), then through the tight one (R = 1.1 m). Where is the normal acceleration larger?'),
         [L('Katta burilishda', 'На большом повороте', 'On the wide bend'), L('Kichik burilishda', 'На малом повороте', 'On the tight bend'), L('Bir xil', 'Одинаково', 'The same')], 1,
         L("aₙ = v²/R: v bir xil bo'lsa, R kichik joyda aₙ katta — taxminan 2,3/1,1 ≈ 2,1 marta.",
           'aₙ = v²/R: при одинаковой v ускорение больше там, где R меньше, — примерно в 2,3/1,1 ≈ 2,1 раза.',
           'aₙ = v²/R: at the same v it is larger where R is smaller, about 2.3/1.1 ≈ 2.1 times larger.')),
    LAB('curve', [
        ST(L('Egri kanal', 'Изогнутый жёлоб', 'A curved channel'),
           L("Taxtaga S shaklidagi kanal o'rnatilgan: to'g'ri bo'lak, R = 2,3 m li keng burilish, yana to'g'ri bo'lak va R = 1,1 m li keskin burilish. Sharcha bir xil tezlik bilan dumalaydi.",
             'На доске закреплён S-образный жёлоб: прямой участок, широкий поворот R = 2,3 м, снова прямой и крутой поворот R = 1,1 м. Шарик катится с постоянной скоростью.',
             'An S-shaped channel is fixed to the board: a straight piece, a wide bend with R = 2.3 m, another straight piece and a tight bend with R = 1.1 m. The ball rolls at a steady speed.'),
           f='|v| = const'),
        ST(L('Tezlik urinma bo\'ylab', 'Скорость по касательной', 'Velocity along the tangent'),
           L("Yashil strelka — tezlik vektori. Uning uzunligi o'zgarmaydi, lekin burilishda yo'nalishi doim kanalga urinma bo'lib buriladi.",
             'Зелёная стрелка — вектор скорости. Её длина не меняется, но на поворотах направление всё время поворачивается, оставаясь касательным к жёлобу.',
             'The green arrow is the velocity vector. Its length stays the same, but on the bends its direction keeps turning, always tangent to the channel.'),
           f='v = dr/dt'),
        ST(L('Normal tezlanish', 'Нормальное ускорение', 'Normal acceleration'),
           L("Burilishda ko'k strelka — normal tezlanish — egrilik markaziga qaraydi. Punktir — egrilik aylanasi. To'g'ri bo'lakda aₙ = 0, keng burilishda kichik, keskinida katta.",
             'На поворотах синяя стрелка — нормальное ускорение — направлена к центру кривизны. Пунктир — окружность кривизны. На прямой aₙ = 0, на широком повороте мало, на крутом — велико.',
             'On the bends the blue arrow, the normal acceleration, points to the centre of curvature; the dashed line is the circle of curvature. On the straight aₙ = 0, on the wide bend it is small, on the tight one large.'),
           f='aₙ = v² / R'),
        ST(L('Tangensial tezlanish', 'Тангенциальное ускорение', 'Tangential acceleration'),
           L("Endi sharcha sekin boshlab, tezlana boradi. To'q sariq strelka — tangensial tezlanish — tezlik bilan bir yo'nalishda: u tezlikning kattaligini o'zgartiradi.",
             'Теперь шарик стартует медленно и разгоняется. Оранжевая стрелка — тангенциальное ускорение — направлена вдоль скорости: оно меняет её модуль.',
             'Now the ball starts slowly and speeds up. The orange arrow, the tangential acceleration, points along the velocity: it changes the speed.'),
           f='aτ = d|v| / dt'),
        ST(L("To'liq tezlanish", 'Полное ускорение', 'Total acceleration'),
           L("Burilishda tezlanayotgan sharchada ikkala tashkil etuvchi bor. Binafsha strelka — ularning yig'indisi, punktir chiziqlar parallelogrammni ko'rsatadi.",
             'У разгоняющегося на повороте шарика есть обе составляющие. Фиолетовая стрелка — их сумма, пунктир показывает параллелограмм.',
             'A ball speeding up on a bend has both parts. The purple arrow is their sum; the dashed lines show the parallelogram.'),
           f='a = √(aτ² + aₙ²)'),
        ST(L('Ikki burilishni solishtiramiz', 'Сравним два поворота', 'Comparing the two bends'),
           L("Tezlik yana o'zgarmas. Raqamlar har bir burilishning R va aₙ qiymatini ko'rsatadi: R = 1,1 m da aₙ R = 2,3 m dagidan taxminan ikki marta katta.",
             'Скорость снова постоянна. Числа показывают R и aₙ на каждом повороте: при R = 1,1 м aₙ примерно вдвое больше, чем при R = 2,3 м.',
             'The speed is constant again. The numbers give R and aₙ on each bend: at R = 1.1 m aₙ is about twice what it is at R = 2.3 m.'),
           f='aₙ₂ / aₙ₁ = R₁ / R₂'),
    ]),
    [
        EX(L("Avtomobil radiusi 50 m bo'lgan burilishdan 54 km/soat tezlik bilan o'tmoqda. Normal tezlanishni toping.",
             'Автомобиль проходит поворот радиусом 50 м со скоростью 54 км/ч. Найдите нормальное ускорение.',
             'A car takes a bend of radius 50 m at 54 km/h. Find its normal acceleration.'),
           ['v = 54 / 3,6 = 15 [m/s]', 'aₙ = v² / R = 225 / 50 = 4,5 [m/s²]'],
           L('aₙ = 4,5 m/s²', 'aₙ = 4,5 м/с²', 'aₙ = 4.5 m/s²'), lambda: close((54 / 3.6) ** 2 / 50, 4.5)),
        EX(L("Poyezd radiusi 800 m bo'lgan burilishda tezligini 72 km/soat dan tekis kamaytirmoqda: aτ = −0,3 m/s². Shu lahzada to'liq tezlanish qancha?",
             'Поезд на повороте радиусом 800 м равномерно снижает скорость с 72 км/ч: aτ = −0,3 м/с². Каково полное ускорение в этот момент?',
             'A train on a bend of radius 800 m slows steadily from 72 km/h with aτ = −0.3 m/s². What is its total acceleration at that moment?'),
           ['v = 72 / 3,6 = 20 [m/s]', 'aₙ = 400 / 800 = 0,5 [m/s²]', 'a = √(0,3² + 0,5²) = √0,34 ≈ 0,58 [m/s²]'],
           L('a ≈ 0,58 m/s²', 'a ≈ 0,58 м/с²', 'a ≈ 0.58 m/s²'), lambda: close(sqrt(0.3 ** 2 + (20 ** 2 / 800) ** 2), 0.583, 2e-3)),
        EX(L("Gorizontal otilgan tosh boshlang'ich tezligi 10 m/s. Otilgan lahzada trayektoriyaning egrilik radiusi qancha (g = 10 m/s²)?",
             'Камень брошен горизонтально со скоростью 10 м/с. Каков радиус кривизны траектории в момент броска (g = 10 м/с²)?',
             'A stone is thrown horizontally at 10 m/s. What is the radius of curvature of its path at the moment of the throw (g = 10 m/s²)?'),
           [L("Otilgan lahzada v gorizontal, g esa unga perpendikulyar: aₙ = g, aτ = 0", 'В момент броска v горизонтальна, а g ей перпендикулярно: aₙ = g, aτ = 0', 'At the throw v is horizontal and g is perpendicular to it: aₙ = g, aτ = 0'), 'R = v² / aₙ = 100 / 10 = 10 [m]'],
           L('R = 10 m', 'R = 10 м', 'R = 10 m'), lambda: close(10 ** 2 / 10, 10)),
    ],
    [
        Q(L("Jism aylana bo'ylab o'zgarmas tezlik bilan harakatlanmoqda. Uning tezlanishi:", 'Тело движется по окружности с постоянной по модулю скоростью. Его ускорение:', 'A body moves on a circle at constant speed. Its acceleration:'),
          [L('Markazga yo\'nalgan', 'Направлено к центру', 'Points to the centre'), L('Nolga teng', 'Равно нулю', 'Is zero'), L('Tezlik bo\'ylab yo\'nalgan', 'Направлено по скорости', 'Points along the velocity'), L('Markazdan tashqariga', 'Направлено от центра', 'Points away from the centre')], 0,
          L("|v| o'zgarmasa aτ = 0, faqat aₙ = v²/R qoladi va u markazga qaraydi.", 'Если |v| не меняется, aτ = 0, остаётся только aₙ = v²/R, направленное к центру.', 'With |v| constant aτ = 0; only aₙ = v²/R is left, and it points to the centre.')),
        Q(L("Tezlik 3 marta ortsa, bir xil burilishdagi normal tezlanish:", 'Если скорость вырастет в 3 раза, нормальное ускорение на том же повороте:', 'If the speed triples, the normal acceleration on the same bend:'),
          [L('9 marta ortadi', 'вырастет в 9 раз', 'grows 9 times'), L('3 marta ortadi', 'вырастет в 3 раза', 'grows 3 times'), L("o'zgarmaydi", 'не изменится', 'stays the same'), L('3 marta kamayadi', 'уменьшится в 3 раза', 'drops 3 times')], 0,
          L("aₙ = v²/R: v² 9 marta ortadi.", 'aₙ = v²/R: v² вырастает в 9 раз.', 'aₙ = v²/R: v² grows 9 times.')),
        Q(L("Tangensial tezlanish nimani o'zgartiradi?", 'Что меняет тангенциальное ускорение?', 'What does the tangential acceleration change?'),
          [L('Tezlik kattaligini', 'Модуль скорости', 'The speed'), L('Tezlik yo\'nalishini', 'Направление скорости', 'The direction of the velocity'), L('Egrilik radiusini', 'Радиус кривизны', 'The radius of curvature'), L('Hech narsani', 'Ничего', 'Nothing')], 0,
          L("aτ urinma bo'ylab yo'nalgan va |v| ni o'zgartiradi; yo'nalishni aₙ o'zgartiradi.", 'aτ направлено по касательной и меняет |v|; направление меняет aₙ.', 'aτ points along the tangent and changes |v|; aₙ changes the direction.')),
        Q(L("aτ = 3 m/s², aₙ = 4 m/s². To'liq tezlanish:", 'aτ = 3 м/с², aₙ = 4 м/с². Полное ускорение:', 'aτ = 3 m/s², aₙ = 4 m/s². The total acceleration is:'),
          [L('5 m/s²', '5 м/с²', '5 m/s²'), L('7 m/s²', '7 м/с²', '7 m/s²'), L('1 m/s²', '1 м/с²', '1 m/s²'), L('12 m/s²', '12 м/с²', '12 m/s²')], 0,
          L("Tashkil etuvchilar perpendikulyar: √(9 + 16) = 5.", 'Составляющие перпендикулярны: √(9 + 16) = 5.', 'The parts are perpendicular: √(9 + 16) = 5.')),
        Q(L("To'g'ri chiziqning egrilik radiusi:", 'Радиус кривизны прямой линии:', 'The radius of curvature of a straight line is:'),
          [L('Cheksiz', 'Бесконечен', 'Infinite'), L('Nol', 'Ноль', 'Zero'), L('1 m', '1 м', '1 m'), L('Uzunligiga teng', 'Равен её длине', 'Equal to its length')], 0,
          L("To'g'ri chiziq cheksiz katta aylananing bo'lagi: R = ∞, shuning uchun aₙ = 0.", 'Прямая — часть бесконечно большой окружности: R = ∞, поэтому aₙ = 0.', 'A straight line is part of an infinitely large circle: R = ∞, so aₙ = 0.')),
    ]))

# ------------------------------------------------------------------------------------------------- M3
TOPICS.append(T(
    'rot', '🎡',
    L("Aylanma harakat kinematikasi", 'Кинематика вращательного движения', 'Kinematics of rotation'),
    L("Dvigatel vali, qattiq disk, turbina, soat millari, velosiped g'ildiragi — texnikada aylanish ilgarilanma harakat kabi ko'p uchraydi. "
      "Aylanayotgan jismning turli nuqtalari turli tezlikda harakatlanadi, lekin bir xil burchakka buriladi: shuning uchun aylanishni burchak φ, burchak tezlik ω "
      "va burchak tezlanish ε bilan tavsiflash qulay. Kompyuterning qattiq diski 7200 ayl/min tezlikda aylanadi — bu mavzudan keyin uning chetidagi nuqtaning tezligini "
      "o'zingiz hisoblay olasiz.",
      'Вал двигателя, жёсткий диск, турбина, стрелки часов, колесо велосипеда — в технике вращение встречается так же часто, как поступательное движение. '
      'Разные точки вращающегося тела движутся с разной скоростью, но поворачиваются на один и тот же угол: поэтому вращение удобно описывать углом φ, угловой скоростью ω '
      'и угловым ускорением ε. Жёсткий диск компьютера вращается с частотой 7200 об/мин — после этой темы вы сами посчитаете скорость точки на его краю.',
      'A motor shaft, a hard disk, a turbine, clock hands, a bicycle wheel: in engineering rotation is as common as translation. '
      'Different points of a spinning body move at different speeds but turn through the same angle, so rotation is best described by the angle φ, the angular velocity ω '
      'and the angular acceleration ε. A computer hard disk spins at 7200 rpm; after this topic you can work out the speed of a point on its edge yourself.'),
    [
        (L('Burilish burchagi', 'Угол поворота', 'Angle of rotation'),
         L("Qattiq jism qo'zg'almas o'q atrofida aylanganda uning barcha nuqtalari o'qqa markazlashgan aylanalar chizadi va bir vaqtda bir xil φ burchakka buriladi. "
           "Burchak radianda o'lchanadi: φ = s/R, bunda s — yoy uzunligi. To'liq aylanish 2π rad = 360°, 1 rad ≈ 57,3°.",
           'При вращении твёрдого тела вокруг неподвижной оси все его точки описывают окружности с центрами на оси и за одно и то же время поворачиваются на один угол φ. '
           'Угол измеряется в радианах: φ = s/R, где s — длина дуги. Полный оборот 2π рад = 360°, 1 рад ≈ 57,3°.',
           'When a rigid body turns about a fixed axis, all its points trace circles centred on the axis and turn through the same angle φ in the same time. '
           'The angle is measured in radians: φ = s/R, where s is the arc length. One full turn is 2π rad = 360°, and 1 rad ≈ 57.3°.')),
        (L('Burchak tezlik', 'Угловая скорость', 'Angular velocity'),
         L("Burchak tezlik ω = dφ/dt, birligi rad/s. Tekis aylanishda ω = 2π/T = 2πn, bunda T — davr, n — chastota (ayl/s). "
           "ω — vektor: u aylanish o'qi bo'ylab o'ng parma (o'ng qo'l) qoidasi bo'yicha yo'nalgan: barmoqlar aylanish tomonga bukilsa, bosh barmoq ω ni ko'rsatadi.",
           'Угловая скорость ω = dφ/dt, единица рад/с. При равномерном вращении ω = 2π/T = 2πn, где T — период, n — частота (об/с). '
           'ω — вектор, направленный вдоль оси вращения по правилу правого винта (правой руки): если согнуть пальцы по направлению вращения, большой палец покажет ω.',
           'The angular velocity is ω = dφ/dt, in rad/s. For uniform rotation ω = 2π/T = 2πn, where T is the period and n the frequency (turns per second). '
           'ω is a vector along the axis, given by the right-hand rule: curl the fingers the way the body turns, and the thumb points along ω.')),
        (L('Chiziqli va burchak kattaliklar bog\'lanishi', 'Связь линейных и угловых величин', 'Linear and angular quantities'),
         L("O'qdan r masofadagi nuqta: yo'l s = φr, tezlik v = ωr, tangensial tezlanish aτ = εr, normal tezlanish aₙ = ω²r = v²/r. "
           "Shuning uchun g'ildirak chetidagi nuqta o'qqa yaqin nuqtadan tezroq harakatlanadi: tajribada B nuqta (R) A nuqtadan (R/2) ikki marta tez.",
           'Для точки на расстоянии r от оси: путь s = φr, скорость v = ωr, тангенциальное ускорение aτ = εr, нормальное aₙ = ω²r = v²/r. '
           'Поэтому точка на ободе движется быстрее точки у оси: в опыте точка B (R) вдвое быстрее точки A (R/2).',
           'For a point at distance r from the axis: the path s = φr, the speed v = ωr, the tangential acceleration aτ = εr and the normal acceleration aₙ = ω²r = v²/r. '
           'So a point on the rim moves faster than one near the axis: in the experiment point B (at R) is twice as fast as point A (at R/2).')),
        (L('Burchak tezlanish', 'Угловое ускорение', 'Angular acceleration'),
         L("Burchak tezlanish ε = dω/dt, birligi rad/s². Tekis tezlanuvchan aylanishda ilgarilanma harakat formulalari o'xshashi bajariladi: "
           "ω = ω₀ + εt, φ = ω₀t + εt²/2, ω² − ω₀² = 2εφ. Tezlanayotganda ε ω bilan bir yo'nalishda, sekinlashayotganda qarama-qarshi.",
           'Угловое ускорение ε = dω/dt, единица рад/с². При равноускоренном вращении верны аналоги формул поступательного движения: '
           'ω = ω₀ + εt, φ = ω₀t + εt²/2, ω² − ω₀² = 2εφ. При разгоне ε сонаправлено с ω, при торможении — противоположно.',
           'The angular acceleration is ε = dω/dt, in rad/s². For uniformly accelerated rotation the analogues of the straight-line formulas hold: '
           'ω = ω₀ + εt, φ = ω₀t + εt²/2, ω² − ω₀² = 2εφ. When speeding up ε points the same way as ω; when slowing down, the opposite way.')),
    ],
    PAGE('v = ω·r',
         [('φ', L('burilish burchagi, rad', 'угол поворота, рад', 'angle, rad')), ('ω', L('burchak tezlik, rad/s', 'угловая скорость, рад/с', 'angular velocity, rad/s')),
          ('ε', L('burchak tezlanish, rad/s²', 'угловое ускорение, рад/с²', 'angular acceleration, rad/s²')), ('r', L("o'qgacha masofa, m", 'расстояние до оси, м', 'distance from the axis, m'))],
         L("G'ildirakdagi A nuqta o'qdan R/2, B nuqta R masofada. Qaysi kattalik ularda bir xil?",
           'Точка A колеса находится на расстоянии R/2 от оси, точка B — на расстоянии R. Какая величина у них одинакова?',
           'On the wheel point A is R/2 from the axis and point B is R from it. Which quantity is the same for both?'),
         [L('Chiziqli tezlik v', 'Линейная скорость v', 'The speed v'), L('Burchak tezlik ω', 'Угловая скорость ω', 'The angular velocity ω'), L('Normal tezlanish aₙ', 'Нормальное ускорение aₙ', 'The normal acceleration aₙ')], 1,
         L("Qattiq jismning barcha nuqtalari bir xil burchakka buriladi, demak, ω bir xil. v = ωr va aₙ = ω²r esa r ga proporsional: B da ikki marta katta.",
           'Все точки твёрдого тела поворачиваются на один угол, значит, ω одинакова. А v = ωr и aₙ = ω²r пропорциональны r: у B вдвое больше.',
           'All points of a rigid body turn through the same angle, so ω is the same. But v = ωr and aₙ = ω²r are proportional to r: twice as large at B.')),
    LAB('wheel', [
        ST(L("G'ildirak va o'q", 'Колесо и ось', 'The wheel and its axis'),
           L("Stendga g'ildirak o'rnatilgan, u gorizontal o'q atrofida aylana oladi. Qizil A nuqta o'qdan R/2, ko'k B nuqta gardishda, R masofada.",
             'На стойке установлено колесо, которое может вращаться вокруг горизонтальной оси. Красная точка A — на расстоянии R/2 от оси, синяя B — на ободе, на расстоянии R.',
             'A wheel on a stand can turn about a horizontal axis. The red point A is R/2 from the axis; the blue point B is on the rim, at R.'),
           f='ω = 0,  φ = 0'),
        ST(L('Burilish burchagi', 'Угол поворота', 'The angle of rotation'),
           L("G'ildirak φ = 1 rad ga buriladi. Sariq sektor — burilish burchagi, to'q sariq yoy — B nuqta o'tgan yo'l s = φR. A va B bir xil burchakka burildi.",
             'Колесо поворачивается на φ = 1 рад. Жёлтый сектор — угол поворота, оранжевая дуга — путь точки B, s = φR. A и B повернулись на один угол.',
             'The wheel turns through φ = 1 rad. The yellow sector is the angle; the orange arc is the path of point B, s = φR. A and B turned through the same angle.'),
           f='φ = s / R'),
        ST(L('Burchak tezlik vektori', 'Вектор угловой скорости', 'The angular-velocity vector'),
           L("G'ildirak tekis aylanmoqda. Qizil strelka — ω vektori — o'q bo'ylab o'ng qo'l qoidasi bo'yicha yo'nalgan. Strelka sizga qaragan, shuning uchun g'ildirak soat strelkasiga qarshi aylanadi (qizil yoy). Raqamlar ω va aylanish davri T = 2π/ω ni ko'rsatadi.",
             'Колесо вращается равномерно. Красная стрелка — вектор ω — направлена вдоль оси по правилу правой руки. Стрелка смотрит на вас, поэтому колесо вращается против часовой стрелки (красная дуга). Числа показывают ω и период T = 2π/ω.',
             'The wheel turns uniformly. The red arrow, the vector ω, points along the axis by the right-hand rule. The arrow points at you, so the wheel turns counter-clockwise (the red curve). The numbers show ω and the period T = 2π/ω.'),
           f='ω = 2π / T'),
        ST(L('Chiziqli tezliklar', 'Линейные скорости', 'Linear speeds'),
           L("Yashil strelkalar — A va B nuqtalarning tezliklari. Ular aylanaga urinma va B dagi strelka A dagidan ikki marta uzun: v = ωr.",
             'Зелёные стрелки — скорости точек A и B. Они касательны к окружностям, и стрелка у B вдвое длиннее, чем у A: v = ωr.',
             'The green arrows are the velocities of points A and B. They are tangent to the circles, and the arrow at B is twice as long as the one at A: v = ωr.'),
           f='v = ω·r'),
        ST(L('Burchak tezlanish', 'Угловое ускорение', 'Angular acceleration'),
           L("G'ildirak tezlana boshladi. To'q sariq ε strelkasi ω bilan bir yo'nalishda; nuqtalardagi to'q sariq strelkalar — tangensial tezlanish aτ = εr.",
             'Колесо начало разгоняться. Оранжевая стрелка ε сонаправлена с ω; оранжевые стрелки у точек — тангенциальное ускорение aτ = εr.',
             'The wheel begins to speed up. The orange arrow ε points the same way as ω; the orange arrows at the points are the tangential acceleration aτ = εr.'),
           f='ε = dω / dt,  aτ = ε·r'),
        ST(L('Markazga intilma tezlanish', 'Центростремительное ускорение', 'Centripetal acceleration'),
           L("Tekis aylanishda ham har bir nuqta markazga qarab tezlanadi: ko'k strelkalar — aₙ = ω²r. B nuqtada u A dagidan ikki marta katta.",
             'Даже при равномерном вращении каждая точка ускоряется к центру: синие стрелки — aₙ = ω²r. У точки B оно вдвое больше, чем у A.',
             'Even in uniform rotation each point accelerates towards the centre: the blue arrows are aₙ = ω²r. At B it is twice as large as at A.'),
           f='aₙ = ω²·r'),
    ]),
    [
        EX(L("Qattiq disk 7200 ayl/min tezlik bilan aylanadi, radiusi 4,6 sm. Burchak tezlik va disk chetidagi nuqtaning tezligini toping.",
             'Жёсткий диск вращается с частотой 7200 об/мин, его радиус 4,6 см. Найдите угловую скорость и скорость точки на краю диска.',
             'A hard disk spins at 7200 rpm and has a radius of 4.6 cm. Find the angular velocity and the speed of a point on its edge.'),
           ['n = 7200 / 60 = 120 [1/s]', 'ω = 2πn = 240π ≈ 754 [rad/s]', 'v = ωr = 754 · 0,046 ≈ 34,7 [m/s]'],
           L('ω ≈ 754 rad/s, v ≈ 34,7 m/s', 'ω ≈ 754 рад/с, v ≈ 34,7 м/с', 'ω ≈ 754 rad/s, v ≈ 34.7 m/s'), lambda: close(2 * pi * 120, 754, 1e-3) and close(2 * pi * 120 * 0.046, 34.7, 2e-3)),
        EX(L("Val tinch holatdan ε = 4 rad/s² bilan tekis tezlanmoqda. 5 s da u qancha aylanish qiladi va burchak tezligi qancha bo'ladi?",
             'Вал раскручивается из покоя с ε = 4 рад/с². Сколько оборотов он сделает за 5 с и какой станет его угловая скорость?',
             'A shaft spins up from rest with ε = 4 rad/s². How many turns does it make in 5 s, and what is its angular velocity then?'),
           ['ω = εt = 4 · 5 = 20 [rad/s]', 'φ = εt² / 2 = 4 · 25 / 2 = 50 [rad]', 'N = φ / 2π = 50 / 6,28 ≈ 8'],
           L('ω = 20 rad/s, N ≈ 8', 'ω = 20 рад/с, N ≈ 8', 'ω = 20 rad/s, N ≈ 8'), lambda: 4 * 5 == 20 and close(50 / (2 * pi), 7.96, 2e-3)),
        EX(L("Yer o'z o'qi atrofida 24 soatda bir marta aylanadi. Ekvatordagi nuqtaning tezligi va markazga intilma tezlanishi qancha (R = 6371 km)?",
             'Земля делает один оборот вокруг оси за 24 ч. Каковы скорость и центростремительное ускорение точки на экваторе (R = 6371 км)?',
             'The Earth turns once about its axis in 24 h. What are the speed and the centripetal acceleration of a point on the equator (R = 6371 km)?'),
           ['ω = 2π / T = 2π / 86 400 ≈ 7,27·10⁻⁵ [rad/s]', 'v = ωR ≈ 7,27·10⁻⁵ · 6,371·10⁶ ≈ 463 [m/s]', 'aₙ = ω²R ≈ 0,034 [m/s²]'],
           L('v ≈ 463 m/s, aₙ ≈ 0,034 m/s²', 'v ≈ 463 м/с, aₙ ≈ 0,034 м/с²', 'v ≈ 463 m/s, aₙ ≈ 0.034 m/s²'),
           lambda: close(2 * pi / 86400 * 6.371e6, 463, 2e-3) and close((2 * pi / 86400) ** 2 * 6.371e6, 0.0337, 1e-2)),
    ],
    [
        Q(L("Burchak tezlikning SI birligi:", 'Единица угловой скорости в СИ:', 'The SI unit of angular velocity is:'),
          [L('rad/s', 'рад/с', 'rad/s'), L('m/s', 'м/с', 'm/s'), L('ayl/min', 'об/мин', 'rpm'), L('rad/s²', 'рад/с²', 'rad/s²')], 0,
          L("ω = dφ/dt: radian sekundga bo'linadi.", 'ω = dφ/dt: радиан делится на секунду.', 'ω = dφ/dt: radians per second.')),
        Q(L("Soatning minut mili davri:", 'Период минутной стрелки часов:', 'The period of a clock’s minute hand is:'),
          [L('3600 s', '3600 с', '3600 s'), L('60 s', '60 с', '60 s'), L('43 200 s', '43 200 с', '43 200 s'), L('86 400 s', '86 400 с', '86 400 s')], 0,
          L("Minut mili bir soatda, 3600 s da to'liq aylanadi.", 'Минутная стрелка делает полный оборот за час, 3600 с.', 'The minute hand makes a full turn in an hour, 3600 s.')),
        Q(L("ω vektori qanday yo'nalgan?", 'Как направлен вектор ω?', 'Which way does the vector ω point?'),
          [L("O'q bo'ylab, o'ng qo'l qoidasi bilan", 'Вдоль оси по правилу правой руки', 'Along the axis, by the right-hand rule'), L('Aylanaga urinma', 'По касательной к окружности', 'Along the tangent to the circle'),
           L('Markazga', 'К центру', 'To the centre'), L("Yo'nalishi yo'q", 'Направления нет', 'It has no direction')], 0,
          L("Burchak tezlik aksial vektor: u aylanish tekisligiga perpendikulyar, o'q bo'ylab yo'naladi.", 'Угловая скорость — аксиальный вектор: он перпендикулярен плоскости вращения и направлен вдоль оси.', 'Angular velocity is an axial vector, perpendicular to the plane of rotation, along the axis.')),
        Q(L("G'ildirak ω = 10 rad/s bilan aylanmoqda, radiusi 0,3 m. Gardishdagi nuqtaning tezligi:", 'Колесо радиусом 0,3 м вращается с ω = 10 рад/с. Скорость точки обода:', 'A wheel of radius 0.3 m turns at ω = 10 rad/s. The speed of a point on the rim is:'),
          [L('3 m/s', '3 м/с', '3 m/s'), L('30 m/s', '30 м/с', '30 m/s'), L('0,03 m/s', '0,03 м/с', '0.03 m/s'), L('33 m/s', '33 м/с', '33 m/s')], 0,
          L("v = ωr = 10 · 0,3 = 3 m/s.", 'v = ωr = 10 · 0,3 = 3 м/с.', 'v = ωr = 10 · 0.3 = 3 m/s.')),
        Q(L("To'liq aylanish necha radian?", 'Сколько радиан в полном обороте?', 'How many radians are in a full turn?'),
          [L('2π', '2π', '2π'), L('π', 'π', 'π'), L('360', '360', '360'), L('1', '1', '1')], 0,
          L("Aylana uzunligi 2πR, φ = s/R = 2π.", 'Длина окружности 2πR, φ = s/R = 2π.', 'The circumference is 2πR, so φ = s/R = 2π.')),
    ]))

# ------------------------------------------------------------------------------------------------- M4
TOPICS.append(T(
    'newt', '🛷',
    L("Nyuton qonunlari. Impulsning saqlanish qonuni", 'Законы Ньютона. Закон сохранения импульса', "Newton's laws. Conservation of momentum"),
    L("Kinematika harakatni tavsiflaydi, dinamika esa uning sababini — kuchlarni o'rganadi. Isaak Nyuton 1687-yilda \"Natural falsafaning matematik asoslari\" kitobida "
      "uchta qonunni bayon qilgan va ular bugun ham ko'priklar, avtomobillar, liftlar va raketalarni hisoblashda ishlatiladi. Raketa nima uchun bo'shliqda ham tezlanadi, "
      "xavfsizlik yostig'i nega jarohatni kamaytiradi, bilyard sharlari to'qnashganda nima bo'ladi — bularning hammasi Nyuton qonunlari va impulsning saqlanish qonuni bilan tushuntiriladi.",
      'Кинематика описывает движение, а динамика изучает его причину — силы. Исаак Ньютон в 1687 году в книге «Математические начала натуральной философии» сформулировал '
      'три закона, по которым и сегодня рассчитывают мосты, автомобили, лифты и ракеты. Почему ракета разгоняется в пустоте, почему подушка безопасности уменьшает травмы, '
      'что происходит при столкновении бильярдных шаров — всё это объясняется законами Ньютона и законом сохранения импульса.',
      'Kinematics describes motion; dynamics studies its cause, forces. In 1687 Isaac Newton set out three laws in the Mathematical Principles of Natural Philosophy, and bridges, cars, '
      'lifts and rockets are still designed with them. Why a rocket speeds up in empty space, why an airbag reduces injuries, what happens when billiard balls collide: '
      "Newton's laws and the conservation of momentum explain all of it."),
    [
        (L("Nyutonning birinchi qonuni. Inersial sanoq tizimlari", 'Первый закон Ньютона. Инерциальные системы отсчёта', "Newton's first law. Inertial frames"),
         L("Shunday sanoq tizimlari borki, ularda jismga boshqa jismlar ta'sir qilmasa (yoki ta'sirlar muvozanatlashsa), u tinch turadi yoki to'g'ri chiziqli tekis harakatlanadi. "
           "Bunday tizimlar inersial deyiladi. Harakatni saqlash xossasi — inersiya; uni Galileo Galiley qiya tekislikdagi tajribalarida aniqlagan. "
           "Havo yostiqli yo'lda ishqalanish deyarli yo'q: turtib yuborilgan arava tezligini saqlaydi.",
           'Существуют такие системы отсчёта, в которых тело, на которое не действуют другие тела (или их действия скомпенсированы), покоится или движется прямолинейно и равномерно. '
           'Такие системы называются инерциальными. Свойство сохранять движение — инерция; его установил Галилео Галилей в опытах с наклонной плоскостью. '
           'На воздушной дорожке трения почти нет: толкнутая тележка сохраняет скорость.',
           'There are frames of reference in which a body that no other body acts on (or on which the actions cancel out) stays at rest or moves in a straight line at constant speed. '
           'Such frames are called inertial. The tendency to keep moving is inertia, found by Galileo Galilei in his inclined-plane experiments. '
           'On an air track there is almost no friction, so a pushed glider keeps its speed.')),
        (L("Ikkinchi qonun. Massa va kuch", 'Второй закон. Масса и сила', 'The second law. Mass and force'),
         L("Kuch — bir jismning boshqasiga ta'sir o'lchovi (vektor), birligi nyuton: 1 N = 1 kg·m/s². Massa — jismning inertlik o'lchovi. "
           "Ikkinchi qonun: jism olgan tezlanish unga ta'sir qilayotgan teng ta'sir etuvchi kuchga to'g'ri, massasiga teskari proporsional: a = F/m. "
           "Umumiy shakli: dp/dt = F, bunda p = mv — impuls. Bir xil kuch bilan 2 marta og'ir arava 2 marta kichik tezlanish oladi.",
           'Сила — мера действия одного тела на другое (вектор), единица — ньютон: 1 Н = 1 кг·м/с². Масса — мера инертности тела. '
           'Второй закон: ускорение тела прямо пропорционально равнодействующей сил и обратно пропорционально массе: a = F/m. '
           'Общая форма: dp/dt = F, где p = mv — импульс. Под действием той же силы вдвое более тяжёлая тележка получает вдвое меньшее ускорение.',
           'Force is the measure of how one body acts on another (a vector); its unit is the newton, 1 N = 1 kg·m/s². Mass is the measure of a body’s inertia. '
           'The second law: the acceleration of a body is proportional to the net force and inversely proportional to its mass, a = F/m. '
           'In general form dp/dt = F, where p = mv is the momentum. Under the same force a glider twice as heavy gets half the acceleration.')),
        (L("Uchinchi qonun", 'Третий закон', 'The third law'),
         L("Ikki jism bir-biriga kattaligi teng, yo'nalishi qarama-qarshi kuchlar bilan ta'sir qiladi: F₁₂ = −F₂₁. Bu kuchlar turli jismlarga qo'yilgan, shuning uchun bir-birini muvozanatlamaydi. "
           "Siqilgan prujina ikkala aravani bir xil kuch bilan itaradi; yengil arava tezroq ketadi, chunki a = F/m.",
           'Два тела действуют друг на друга силами, равными по модулю и противоположными по направлению: F₁₂ = −F₂₁. Эти силы приложены к разным телам, поэтому не уравновешивают друг друга. '
           'Сжатая пружина толкает обе тележки одинаковой силой; лёгкая уезжает быстрее, потому что a = F/m.',
           'Two bodies act on each other with forces equal in size and opposite in direction: F₁₂ = −F₂₁. The forces act on different bodies, so they do not cancel. '
           'A compressed spring pushes both gliders with the same force; the light one moves off faster because a = F/m.')),
        (L("Impuls va uning saqlanishi", 'Импульс и его сохранение', 'Momentum and its conservation'),
         L("Jism impulsi p = mv (kg·m/s). Yopiq tizimda (tashqi kuchlar yig'indisi nolga teng) to'liq impuls o'zgarmaydi: p₁ + p₂ = const. "
           "Bu ichki kuchlar uchinchi qonun bo'yicha juft-juft bekor bo'lishidan kelib chiqadi. Raketa harakati, miltiqning orqaga tepishi, to'qnashuvlar shu qonun bilan hisoblanadi. "
           "Tizimning massa markazi tashqi kuch bo'lmasa tekis harakatlanadi.",
           'Импульс тела p = mv (кг·м/с). В замкнутой системе (сумма внешних сил равна нулю) полный импульс не меняется: p₁ + p₂ = const. '
           'Это следует из того, что внутренние силы по третьему закону попарно взаимно уничтожаются. Движение ракеты, отдача ружья, столкновения рассчитываются этим законом. '
           'Центр масс системы без внешних сил движется равномерно.',
           'The momentum of a body is p = mv (kg·m/s). In a closed system (the external forces add to zero) the total momentum stays the same: p₁ + p₂ = const. '
           'This follows because the internal forces cancel in pairs by the third law. Rocket motion, a gun’s recoil and collisions are computed with this law. '
           'With no external force the centre of mass of the system moves uniformly.')),
        (L("Elastik va noelastik to'qnashuv", 'Упругий и неупругий удар', 'Elastic and inelastic collisions'),
         L("Har qanday to'qnashuvda impuls saqlanadi. Mutlaq elastik to'qnashuvda kinetik energiya ham saqlanadi: teng massali aravalarda tezliklar almashinadi — harakatlanayotgan to'xtaydi, tinch turgani ketadi. "
           "Mutlaq noelastik to'qnashuvda jismlar yopishib, birga harakatlanadi: u = (m₁v₁ + m₂v₂)/(m₁ + m₂), kinetik energiyaning bir qismi issiqlikka aylanadi.",
           'При любом ударе импульс сохраняется. При абсолютно упругом ударе сохраняется и кинетическая энергия: у тележек равной массы скорости обмениваются — движущаяся останавливается, покоившаяся уезжает. '
           'При абсолютно неупругом ударе тела слипаются и движутся вместе: u = (m₁v₁ + m₂v₂)/(m₁ + m₂), часть кинетической энергии переходит в тепло.',
           'Momentum is conserved in every collision. In a perfectly elastic collision kinetic energy is conserved too: gliders of equal mass swap velocities, so the moving one stops and the one at rest moves off. '
           'In a perfectly inelastic collision the bodies stick and move together, u = (m₁v₁ + m₂v₂)/(m₁ + m₂), and part of the kinetic energy turns into heat.')),
    ],
    PAGE('F = m·a',
         [('F', L("teng ta'sir etuvchi kuch, N", 'равнодействующая сила, Н', 'net force, N')), ('m', L('massa, kg', 'масса, кг', 'mass, kg')),
          ('a', L('tezlanish, m/s²', 'ускорение, м/с²', 'acceleration, m/s²')), ('p', L('impuls, kg·m/s', 'импульс, кг·м/с', 'momentum, kg·m/s'))],
         L("Prujina massalari m va 2m bo'lgan ikki aravani bir-biridan itardi. Qaysi gap to'g'ri?",
           'Пружина оттолкнула друг от друга две тележки массами m и 2m. Какое утверждение верно?',
           'A spring pushes apart two gliders of mass m and 2m. Which statement is true?'),
         [L("Og'ir aravaga katta kuch ta'sir qildi", 'На тяжёлую тележку подействовала большая сила', 'The heavy glider felt the larger force'),
          L("Kuchlar teng, yengil arava 2 marta tez ketadi", 'Силы равны, лёгкая тележка уезжает вдвое быстрее', 'The forces are equal; the light glider moves off twice as fast'),
          L('Aravalar bir xil tezlikda ketadi', 'Тележки уезжают с одинаковой скоростью', 'Both gliders move off at the same speed')], 1,
         L("Uchinchi qonun: F₁₂ = −F₂₁. Impuls saqlanadi: m·v₁ = 2m·v₂, demak, v₁ = 2v₂.",
           'Третий закон: F₁₂ = −F₂₁. Импульс сохраняется: m·v₁ = 2m·v₂, значит, v₁ = 2v₂.',
           'Third law: F₁₂ = −F₂₁. Momentum is conserved: m·v₁ = 2m·v₂, so v₁ = 2v₂.')),
    LAB('carts', [
        ST(L('Inersiya', 'Инерция', 'Inertia'),
           L("Havo yostiqli yo'l: teshiklardan chiqayotgan havo aravani ko'tarib turadi va ishqalanish deyarli yo'qoladi. Turtilgan arava o'zgarmas tezlik bilan sirg'anadi va prujinali bamperlardan qaytadi.",
             'Воздушная дорожка: воздух из отверстий приподнимает тележку, и трение почти исчезает. Толкнутая тележка скользит с постоянной скоростью и отскакивает от пружинных упоров.',
             'An air track: air from the holes lifts the glider so friction almost vanishes. A pushed glider slides at constant speed and bounces off the spring stops.'),
           f='F = 0  ⇒  v = const'),
        ST(L('Ikkinchi qonun', 'Второй закон', 'The second law'),
           L("Aravaga ip bog'langan, ip blokdan o'tib, osilgan yukka ulangan: aravani o'zgarmas kuch tortadi. Keyin aravaga ikkinchi yuk qo'yiladi (2m): xuddi shu kuch bilan tezlanish ikki marta kichik.",
             'К тележке привязана нить, перекинутая через блок к подвешенному грузу: тележку тянет постоянная сила. Затем на тележку кладут второй груз (2m): при той же силе ускорение вдвое меньше.',
             'A thread from the glider runs over a pulley to a hanging weight, so a constant force pulls the glider. Then a second load goes on the glider (2m): with the same force the acceleration halves.'),
           f='a = F / m'),
        ST(L('Uchinchi qonun', 'Третий закон', 'The third law'),
           L("Ikki arava orasida siqilgan prujina. Ip kuyganda prujina ikkalasini teng va qarama-qarshi kuchlar bilan itaradi (to'q sariq strelkalar).",
             'Между двумя тележками сжатая пружина. Когда нить пережигают, пружина толкает обе тележки равными и противоположными силами (оранжевые стрелки).',
             'A compressed spring sits between two gliders. When the thread is burnt the spring pushes both with equal and opposite forces (orange arrows).'),
           f='F₁₂ = −F₂₁'),
        ST(L("Impuls saqlanadi", 'Импульс сохраняется', 'Momentum is conserved'),
           L("Itarilgandan keyin m massali arava 1,2 m/s, 2m massali arava 0,6 m/s tezlik bilan qarama-qarshi tomonga ketadi: impulslar teng va qarama-qarshi, yig'indisi oldingidek nol.",
             'После толчка тележка массой m уезжает со скоростью 1,2 м/с, тележка 2m — со скоростью 0,6 м/с в другую сторону: импульсы равны и противоположны, их сумма, как и раньше, ноль.',
             'After the push the glider of mass m moves off at 1.2 m/s and the 2m glider at 0.6 m/s the other way: the momenta are equal and opposite, and their sum is still zero.'),
           f='m₁v₁ + m₂v₂ = 0'),
        ST(L("Elastik to'qnashuv", 'Упругий удар', 'An elastic collision'),
           L("Bir xil massali aravalar. Harakatlanayotgani tinch turganiga uriladi va to'xtaydi, ikkinchisi xuddi shu tezlik bilan ketadi. Sariq nuqta — massa markazi — tekis harakatlanadi.",
             'Тележки одинаковой массы. Движущаяся ударяет покоящуюся и останавливается, вторая уезжает с той же скоростью. Жёлтая точка — центр масс — движется равномерно.',
             'Equal gliders. The moving one hits the one at rest and stops, and the second moves off at the same speed. The yellow dot, the centre of mass, moves uniformly.'),
           f='p₁ + p₂ = const'),
        ST(L("Noelastik to'qnashuv", 'Неупругий удар', 'An inelastic collision'),
           L("Endi aravalar yopishib qoladi va birga yarim tezlik bilan ketadi: impuls saqlandi, lekin kinetik energiyaning yarmi issiqlikka aylandi.",
             'Теперь тележки слипаются и едут вместе с половинной скоростью: импульс сохранился, но половина кинетической энергии перешла в тепло.',
             'Now the gliders stick together and move on at half the speed: momentum is conserved, but half the kinetic energy has turned into heat.'),
           f='u = m₁v₁ / (m₁ + m₂)'),
    ]),
    [
        EX(L("1200 kg li avtomobil 10 s da tinch holatdan 72 km/soat tezlikka erishdi. Teng ta'sir etuvchi kuchni toping.",
             'Автомобиль массой 1200 кг за 10 с разгоняется из покоя до 72 км/ч. Найдите равнодействующую силу.',
             'A 1200 kg car reaches 72 km/h from rest in 10 s. Find the net force.'),
           ['v = 72 / 3,6 = 20 [m/s]', 'a = v / t = 20 / 10 = 2 [m/s²]', 'F = ma = 1200 · 2 = 2400 [N]'],
           L('F = 2400 N', 'F = 2400 Н', 'F = 2400 N'), lambda: close(1200 * (72 / 3.6) / 10, 2400)),
        EX(L("4 kg li miltiqdan 10 g li o'q 600 m/s tezlik bilan otildi. Miltiqning orqaga tepish tezligi qancha?",
             'Из ружья массой 4 кг вылетает пуля массой 10 г со скоростью 600 м/с. Какова скорость отдачи ружья?',
             'A 10 g bullet leaves a 4 kg rifle at 600 m/s. What is the recoil speed of the rifle?'),
           ['0 = m·v + M·V', 'V = −m·v / M = −0,01 · 600 / 4 = −1,5 [m/s]'],
           L('|V| = 1,5 m/s', '|V| = 1,5 м/с', '|V| = 1.5 m/s'), lambda: close(0.01 * 600 / 4, 1.5)),
        EX(L("2 kg li arava 3 m/s tezlik bilan tinch turgan 1 kg li aravaga urilib, unga yopishdi. Ular birgalikda qanday tezlikda harakatlanadi va qancha energiya issiqlikka aylandi?",
             'Тележка массой 2 кг, едущая со скоростью 3 м/с, ударяет покоящуюся тележку массой 1 кг и сцепляется с ней. С какой скоростью они поедут и сколько энергии перешло в тепло?',
             'A 2 kg glider moving at 3 m/s hits a 1 kg glider at rest and sticks to it. How fast do they move together, and how much energy turns into heat?'),
           ['u = m₁v₁ / (m₁ + m₂) = 2 · 3 / 3 = 2 [m/s]', 'E₁ = 2 · 9 / 2 = 9 [J],  E₂ = 3 · 4 / 2 = 6 [J]', 'Q = E₁ − E₂ = 3 [J]'],
           L('u = 2 m/s, Q = 3 J', 'u = 2 м/с, Q = 3 Дж', 'u = 2 m/s, Q = 3 J'), lambda: close(2 * 3 / 3, 2) and close(2 * 9 / 2 - 3 * 4 / 2, 3)),
    ],
    [
        Q(L("1 N ga teng:", '1 Н равен:', '1 N equals:'),
          [L('1 kg·m/s²', '1 кг·м/с²', '1 kg·m/s²'), L('1 kg·m/s', '1 кг·м/с', '1 kg·m/s'), L('1 kg·m²/s²', '1 кг·м²/с²', '1 kg·m²/s²'), L('1 kg/s', '1 кг/с', '1 kg/s')], 0,
          L("F = ma: kg · m/s².", 'F = ma: кг · м/с².', 'F = ma: kg · m/s².')),
        Q(L("Ot aravani tortmoqda. Uchinchi qonunga ko'ra arava otni:", 'Лошадь тянет телегу. По третьему закону телега тянет лошадь:', 'A horse pulls a cart. By the third law the cart pulls the horse:'),
          [L('xuddi shunday kuch bilan orqaga tortadi', 'назад с такой же силой', 'back with the same force'), L('kichikroq kuch bilan', 'с меньшей силой', 'with a smaller force'),
           L('umuman tortmaydi', 'вообще не тянет', 'not at all'), L('kattaroq kuch bilan', 'с большей силой', 'with a larger force')], 0,
          L("Kuchlar teng va qarama-qarshi; ot yerdan itarilgani uchun harakatlanadi — yerga ta'sir kuchi hisobiga.", 'Силы равны и противоположны; лошадь движется, потому что отталкивается от земли.', 'The forces are equal and opposite; the horse moves because it pushes against the ground.')),
        Q(L("Impulsning SI birligi:", 'Единица импульса в СИ:', 'The SI unit of momentum is:'),
          [L('kg·m/s', 'кг·м/с', 'kg·m/s'), L('N', 'Н', 'N'), L('J', 'Дж', 'J'), L('kg·m/s²', 'кг·м/с²', 'kg·m/s²')], 0,
          L("p = mv: kg · m/s (= N·s).", 'p = mv: кг · м/с (= Н·с).', 'p = mv: kg · m/s (= N·s).')),
        Q(L("Massasi 2 kg jismga 6 N kuch ta'sir qilmoqda. Tezlanish:", 'На тело массой 2 кг действует сила 6 Н. Ускорение:', 'A 6 N force acts on a 2 kg body. The acceleration is:'),
          [L('3 m/s²', '3 м/с²', '3 m/s²'), L('12 m/s²', '12 м/с²', '12 m/s²'), L('0,33 m/s²', '0,33 м/с²', '0.33 m/s²'), L('8 m/s²', '8 м/с²', '8 m/s²')], 0,
          L("a = F/m = 6/2 = 3 m/s².", 'a = F/m = 6/2 = 3 м/с².', 'a = F/m = 6/2 = 3 m/s².')),
        Q(L("Qaysi to'qnashuvda kinetik energiya saqlanadi?", 'При каком ударе сохраняется кинетическая энергия?', 'In which collision is kinetic energy conserved?'),
          [L('Mutlaq elastik', 'Абсолютно упругом', 'Perfectly elastic'), L('Mutlaq noelastik', 'Абсолютно неупругом', 'Perfectly inelastic'), L('Har qandayida', 'При любом', 'Every collision'), L('Hech birida', 'Ни при каком', 'None')], 0,
          L("Impuls har doim, kinetik energiya esa faqat elastik to'qnashuvda saqlanadi.", 'Импульс сохраняется всегда, а кинетическая энергия — только при упругом ударе.', 'Momentum is always conserved; kinetic energy only in an elastic collision.')),
    ]))

# ------------------------------------------------------------------------------------------------- M5
TOPICS.append(T(
    'rigid', '🌀',
    L("Qattiq jism aylanma harakati dinamikasi", 'Динамика вращательного движения твёрдого тела', 'Dynamics of rigid-body rotation'),
    L("Nega eshikni dastasidan itarish oson, oshig'i yonidan esa qiyin? Nega figurachi qo'llarini yig'ganda tezroq aylanadi? Volchok, giroskop, maxovik, "
      "kompyuter qattiq diskining dvigateli — hammasi aylanma harakat dinamikasiga bo'ysunadi. Bu mavzuda Nyutonning ikkinchi qonunining aylanish uchun ko'rinishi "
      "M = Iε, kuch momenti, inersiya momenti va impuls momentining saqlanish qonuni o'rganiladi; Oberbek mayatnigida ularning hammasini ko'ramiz.",
      'Почему дверь легко толкать за ручку и трудно — у петель? Почему фигуристка вращается быстрее, прижав руки? Волчок, гироскоп, маховик, '
      'двигатель жёсткого диска — всё это подчиняется динамике вращательного движения. В теме: второй закон Ньютона для вращения M = Iε, момент силы, '
      'момент инерции и закон сохранения момента импульса; всё это мы увидим на маятнике Обербека.',
      'Why is a door easy to push at the handle and hard near the hinges? Why does a figure skater spin faster with her arms pulled in? A top, a gyroscope, a flywheel, '
      "the motor of a hard disk: all obey the dynamics of rotation. This topic covers Newton's second law for rotation M = Iε, the torque, the moment of inertia "
      'and the conservation of angular momentum; we will see all of them on Oberbeck’s pendulum.'),
    [
        (L('Kuch momenti', 'Момент силы', 'Torque'),
         L("Kuch momenti M = F·d — kuchning uning yelkasiga ko'paytmasi; yelka d — o'qdan kuch ta'sir chizig'igacha bo'lgan eng qisqa masofa. Vektor ko'rinishi: M = r × F, moduli M = F·r·sin α, birligi N·m. "
           "Kuch o'qdan qancha uzoq qo'yilsa, bir xil kuch shuncha katta moment beradi — eshik dastasi oshiqdan uzoqda shuning uchun.",
           'Момент силы M = F·d — произведение силы на её плечо; плечо d — кратчайшее расстояние от оси до линии действия силы. Векторно: M = r × F, модуль M = F·r·sin α, единица Н·м. '
           'Чем дальше от оси приложена сила, тем больший момент она даёт, — поэтому ручка двери далеко от петель.',
           'The torque M = F·d is the force times its lever arm d, the shortest distance from the axis to the line of the force. As a vector M = r × F, with size M = F·r·sin α, in N·m. '
           'The further from the axis a force acts, the larger its torque, which is why a door handle is far from the hinges.')),
        (L('Inersiya momenti', 'Момент инерции', 'Moment of inertia'),
         L("Aylanishdagi inertlik o'lchovi — inersiya momenti I = Σ mᵢrᵢ² (kg·m²). U massaga ham, massaning o'qqa nisbatan taqsimlanishiga ham bog'liq. "
           "Ingichka halqa: mR²; yaxlit disk: mR²/2; shar: 2mR²/5; markazidan o'tgan o'qqa nisbatan sterjen: ml²/12. "
           "Shteyner teoremasi: massa markazidan d masofadagi parallel o'qqa nisbatan I = I₀ + md².",
           'Мера инертности при вращении — момент инерции I = Σ mᵢrᵢ² (кг·м²). Он зависит и от массы, и от того, как масса распределена относительно оси. '
           'Тонкое кольцо: mR²; сплошной диск: mR²/2; шар: 2mR²/5; стержень относительно оси через центр: ml²/12. '
           'Теорема Штейнера: относительно параллельной оси на расстоянии d от центра масс I = I₀ + md².',
           'The measure of inertia in rotation is the moment of inertia I = Σ mᵢrᵢ² (kg·m²). It depends on the mass and on how the mass is spread around the axis. '
           'A thin ring: mR²; a solid disc: mR²/2; a sphere: 2mR²/5; a rod about its centre: ml²/12. '
           'The parallel-axis (Steiner) theorem: about a parallel axis at distance d from the centre of mass, I = I₀ + md².')),
        (L('Aylanma harakat dinamikasining asosiy tenglamasi', 'Основное уравнение динамики вращения', 'The basic equation of rotational dynamics'),
         L("Ilgarilanma harakatdagi F = ma ning o'xshashi: M = I·ε. Bir xil moment bilan inersiya momenti katta jism sekinroq tezlanadi. "
           "Oberbek mayatnigida yuklar o'qdan uzoqlashtirilganda I = I₀ + 4m₀r² ortadi va xuddi shu tushuvchi yuk krestovinani sekinroq aylantiradi.",
           'Аналог F = ma поступательного движения: M = I·ε. При одном и том же моменте тело с большим моментом инерции разгоняется медленнее. '
           'В маятнике Обербека, если грузы отодвинуть от оси, I = I₀ + 4m₀r² растёт, и тот же падающий груз раскручивает крестовину медленнее.',
           'The analogue of F = ma for rotation is M = I·ε. Under the same torque a body with a larger moment of inertia spins up more slowly. '
           'On Oberbeck’s pendulum, moving the weights away from the axis increases I = I₀ + 4m₀r², and the same falling load spins the cross up more slowly.')),
        (L('Aylanma harakat kinetik energiyasi', 'Кинетическая энергия вращения', 'Kinetic energy of rotation'),
         L("Aylanayotgan jismning kinetik energiyasi E = Iω²/2. Dumalayotgan g'ildirakning energiyasi ikki qismdan iborat: mv²/2 + Iω²/2. "
           "Oberbek mayatnigida tushuvchi yukning potensial energiyasi yukning va krestovinaning kinetik energiyasiga aylanadi: mgh = mv²/2 + Iω²/2.",
           'Кинетическая энергия вращающегося тела E = Iω²/2. Энергия катящегося колеса состоит из двух частей: mv²/2 + Iω²/2. '
           'В маятнике Обербека потенциальная энергия падающего груза переходит в кинетическую энергию груза и крестовины: mgh = mv²/2 + Iω²/2.',
           'The kinetic energy of a spinning body is E = Iω²/2. A rolling wheel has two parts: mv²/2 + Iω²/2. '
           'On Oberbeck’s pendulum the potential energy of the falling load becomes the kinetic energy of the load and the cross: mgh = mv²/2 + Iω²/2.')),
        (L("Impuls momenti va uning saqlanishi", 'Момент импульса и его сохранение', 'Angular momentum and its conservation'),
         L("Impuls momenti L = I·ω (kg·m²/s). Tashqi kuchlar momenti nolga teng bo'lsa, L = const. Figurachi qo'llarini yig'sa I kamayadi va ω ortadi; "
           "sakrovchi tanasini bukib aylanishni tezlatadi. Giroskop o'qining yo'nalishini saqlashi ham shu qonunning natijasi — samolyot va sputniklarda yo'nalish shu bilan aniqlanadi.",
           'Момент импульса L = I·ω (кг·м²/с). Если момент внешних сил равен нулю, L = const. Фигуристка прижимает руки — I уменьшается, ω растёт; '
           'прыгун в воду группируется, чтобы быстрее вращаться. То, что ось гироскопа сохраняет направление, — тоже следствие этого закона: так определяют ориентацию самолёты и спутники.',
           'Angular momentum is L = I·ω (kg·m²/s). If the external torque is zero, L = const. A skater pulls in her arms, I drops and ω grows; '
           'a diver tucks to spin faster. A gyroscope keeping its axis pointing the same way is also this law; aircraft and satellites use it to know their orientation.')),
    ],
    PAGE('M = I·ε',
         [('M', L('kuch momenti, N·m', 'момент силы, Н·м', 'torque, N·m')), ('I', L('inersiya momenti, kg·m²', 'момент инерции, кг·м²', 'moment of inertia, kg·m²')),
          ('ε', L('burchak tezlanish, rad/s²', 'угловое ускорение, рад/с²', 'angular acceleration, rad/s²')), ('L', L('impuls momenti, kg·m²/s', 'момент импульса, кг·м²/с', 'angular momentum, kg·m²/s'))],
         L("Krestovina yuklari o'qdan uzoqroqqa surildi, tushuvchi yuk o'sha. Krestovinaning burchak tezlanishi qanday o'zgaradi?",
           'Грузы крестовины отодвинули дальше от оси, падающий груз тот же. Как изменится угловое ускорение крестовины?',
           'The weights on the cross are moved further from the axis; the falling load is the same. How does the angular acceleration of the cross change?'),
         [L('Ortadi', 'Увеличится', 'It grows'), L('Kamayadi', 'Уменьшится', 'It drops'), L("O'zgarmaydi", 'Не изменится', 'It stays the same')], 1,
         L("I = I₀ + 4m₀r² ortadi, moment esa deyarli o'sha: ε = M/I kamayadi.",
           'I = I₀ + 4m₀r² растёт, а момент почти тот же: ε = M/I уменьшается.',
           'I = I₀ + 4m₀r² grows while the torque stays nearly the same, so ε = M/I drops.')),
    LAB('oberbeck', [
        ST(L('Oberbek mayatnigi', 'Маятник Обербека', "Oberbeck's pendulum"),
           L("Vertikal o'qqa to'rt sterjenli krestovina o'rnatilgan, har bir sterjenda m₀ massali yuk. Shkivga ip o'ralgan, ip blokdan o'tib, tushuvchi yukka ulangan.",
             'На вертикальной оси — крестовина из четырёх стержней, на каждом груз массой m₀. На шкив намотана нить, перекинутая через блок к падающему грузу.',
             'A cross of four rods sits on a vertical axle, with a weight m₀ on each rod. A thread wound on the pulley runs over a block to a falling load.'),
           f='I = I₀ + 4m₀r²'),
        ST(L('Kuch momenti krestovinani aylantiradi', 'Момент силы раскручивает крестовину', 'The torque spins up the cross'),
           L("Yuk tushadi, ipning taranglik kuchi T shkivga M = T·r moment beradi (qizil strelka). Krestovina tekis tezlanib aylanadi: ε = M/I.",
             'Груз опускается, сила натяжения нити T создаёт на шкиве момент M = T·r (красная стрелка). Крестовина раскручивается равноускоренно: ε = M/I.',
             'The load falls and the thread tension T gives the pulley a torque M = T·r (red arrow). The cross spins up uniformly: ε = M/I.'),
           f='ε = M / I'),
        ST(L("Yuklar uzoqlashtirildi", 'Грузы отодвинуты', 'The weights moved out'),
           L("Yuklar o'qdan uzoqroqqa surildi: inersiya momenti bir necha marta ortdi. Xuddi shu tushuvchi yuk krestovinani ancha sekin aylantiradi — raqamlar ε ning kamayganini ko'rsatadi.",
             'Грузы сдвинуты дальше от оси: момент инерции вырос в несколько раз. Тот же падающий груз раскручивает крестовину гораздо медленнее — числа показывают, что ε уменьшилось.',
             'The weights are moved further out and the moment of inertia grows several times. The same falling load spins the cross much more slowly; the numbers show ε has dropped.'),
           f='I ↑  ⇒  ε ↓'),
        ST(L('Energiya', 'Энергия', 'Energy'),
           L("Yuk h balandlikka tushganda uning potensial energiyasi yukning harakat energiyasiga va krestovinaning aylanma harakat energiyasiga aylanadi.",
             'Когда груз опускается на высоту h, его потенциальная энергия переходит в энергию движения груза и энергию вращения крестовины.',
             'As the load falls through h, its potential energy becomes the kinetic energy of the load and the rotational energy of the cross.'),
           f='mgh = mv²/2 + Iω²/2'),
        ST(L("Impuls momenti saqlanadi", 'Момент импульса сохраняется', 'Angular momentum is conserved'),
           L("Ip yechildi, krestovina erkin aylanmoqda. Yuklar markazga tortilganda I kamayadi va ω ortadi, L = Iω esa o'zgarmaydi (binafsha strelka) — figurachi kabi.",
             'Нить снята, крестовина вращается свободно. Когда грузы стягивают к центру, I уменьшается, ω растёт, а L = Iω не меняется (фиолетовая стрелка) — как у фигуристки.',
             'The thread is off and the cross spins freely. As the weights are pulled towards the centre I drops and ω grows, while L = Iω stays the same (purple arrow), like a skater.'),
           f='L = I·ω = const'),
    ]),
    [
        EX(L("Massasi 2 kg, radiusi 0,2 m yaxlit diskka gardishiga urinma bo'ylab 4 N kuch qo'yildi. Burchak tezlanishni toping.",
             'К ободу сплошного диска массой 2 кг и радиусом 0,2 м по касательной приложена сила 4 Н. Найдите угловое ускорение.',
             'A 4 N force acts along the tangent at the rim of a solid disc of mass 2 kg and radius 0.2 m. Find the angular acceleration.'),
           ['M = F·R = 4 · 0,2 = 0,8 [N·m]', 'I = mR²/2 = 2 · 0,04 / 2 = 0,04 [kg·m²]', 'ε = M / I = 0,8 / 0,04 = 20 [rad/s²]'],
           L('ε = 20 rad/s²', 'ε = 20 рад/с²', 'ε = 20 rad/s²'), lambda: close(4 * 0.2 / (2 * 0.2 ** 2 / 2), 20)),
        EX(L("Figurachi qo'llarini yoyib 2 ayl/s tezlikda aylanmoqda, I₁ = 3,6 kg·m². Qo'llarini yig'ganda I₂ = 1,2 kg·m². Yangi aylanish chastotasi qancha?",
             'Фигуристка вращается с частотой 2 об/с, раскинув руки, I₁ = 3,6 кг·м². Прижав руки, I₂ = 1,2 кг·м². Какой станет частота вращения?',
             'A skater spins at 2 turns per second with arms out, I₁ = 3.6 kg·m². With arms in, I₂ = 1.2 kg·m². What is her new spin rate?'),
           ['I₁ω₁ = I₂ω₂  ⇒  n₂ = n₁ · I₁ / I₂', 'n₂ = 2 · 3,6 / 1,2 = 6 [1/s]'],
           L('n₂ = 6 ayl/s', 'n₂ = 6 об/с', 'n₂ = 6 turns/s'), lambda: close(2 * 3.6 / 1.2, 6)),
        EX(L("Massasi 1 kg, radiusi 0,1 m shar 2 m/s tezlik bilan sirpanmasdan dumalamoqda. Uning to'liq kinetik energiyasini toping.",
             'Шар массой 1 кг и радиусом 0,1 м катится без проскальзывания со скоростью 2 м/с. Найдите его полную кинетическую энергию.',
             'A ball of mass 1 kg and radius 0.1 m rolls without slipping at 2 m/s. Find its total kinetic energy.'),
           ['mv²/2 = 1 · 4 / 2 = 2 [J]', 'I = 2mR²/5,  ω = v/R  ⇒  Iω²/2 = mv²/5 = 0,8 [J]', 'E = 2 + 0,8 = 2,8 [J]'],
           L('E = 2,8 J', 'E = 2,8 Дж', 'E = 2.8 J'), lambda: close(1 * 4 / 2 + (2 / 5 * 1 * 0.01) * (2 / 0.1) ** 2 / 2, 2.8)),
    ],
    [
        Q(L("Kuch momentining birligi:", 'Единица момента силы:', 'The unit of torque is:'),
          [L('N·m', 'Н·м', 'N·m'), L('N/m', 'Н/м', 'N/m'), L('kg·m²', 'кг·м²', 'kg·m²'), L('J/s', 'Дж/с', 'J/s')], 0,
          L("M = F·d: nyuton ko'paytirilgan metr.", 'M = F·d: ньютон, умноженный на метр.', 'M = F·d: newtons times metres.')),
        Q(L("Massa va radiusi bir xil halqa va diskdan qaysi birining inersiya momenti katta?", 'У кольца или диска той же массы и радиуса момент инерции больше?', 'Which has the larger moment of inertia, a ring or a disc of the same mass and radius?'),
          [L('Halqaniki', 'У кольца', 'The ring'), L('Diskniki', 'У диска', 'The disc'), L('Teng', 'Одинаковы', 'They are equal'), L("Bog'liq emas", 'Не зависит', 'It does not depend')], 0,
          L("Halqa massasi o'qdan R masofada: mR²; diskda massaning bir qismi o'qqa yaqin: mR²/2.", 'У кольца вся масса на расстоянии R: mR²; у диска часть массы ближе к оси: mR²/2.', 'All of a ring’s mass is at R: mR²; part of a disc’s mass is nearer the axis: mR²/2.')),
        Q(L("Tashqi moment nol. Jismning inersiya momenti 2 marta kamaysa, burchak tezligi:", 'Внешний момент равен нулю. Если момент инерции уменьшится вдвое, угловая скорость:', 'There is no external torque. If the moment of inertia halves, the angular velocity:'),
          [L('2 marta ortadi', 'вырастет вдвое', 'doubles'), L('2 marta kamayadi', 'уменьшится вдвое', 'halves'), L("o'zgarmaydi", 'не изменится', 'stays the same'), L('4 marta ortadi', 'вырастет в 4 раза', 'grows four times')], 0,
          L("L = Iω = const: I yarim bo'lsa, ω ikki barobar.", 'L = Iω = const: если I вдвое меньше, ω вдвое больше.', 'L = Iω = const: half the I means twice the ω.')),
        Q(L("Aylanma harakat uchun Nyutonning ikkinchi qonuni:", 'Второй закон Ньютона для вращения:', "Newton's second law for rotation:"),
          [L('M = Iε', 'M = Iε', 'M = Iε'), L('F = ma', 'F = ma', 'F = ma'), L('L = mv', 'L = mv', 'L = mv'), L('M = Fv', 'M = Fv', 'M = Fv')], 0,
          L("Kuch o'rnida moment, massa o'rnida inersiya momenti, tezlanish o'rnida burchak tezlanish.", 'Вместо силы — момент, вместо массы — момент инерции, вместо ускорения — угловое ускорение.', 'Torque in place of force, moment of inertia in place of mass, angular acceleration in place of acceleration.')),
        Q(L("Shteyner teoremasi:", 'Теорема Штейнера:', 'The parallel-axis theorem:'),
          [L('I = I₀ + md²', 'I = I₀ + md²', 'I = I₀ + md²'), L('I = I₀ − md²', 'I = I₀ − md²', 'I = I₀ − md²'), L('I = md', 'I = md', 'I = md'), L('I = I₀·d', 'I = I₀·d', 'I = I₀·d')], 0,
          L("Parallel o'qqa o'tganda massa markazidagi I₀ ga md² qo'shiladi.", 'При переходе к параллельной оси к I₀ относительно центра масс добавляется md².', 'Moving to a parallel axis adds md² to the I₀ about the centre of mass.')),
    ]))

# ------------------------------------------------------------------------------------------------- M6
TOPICS.append(T(
    'energy', '⚡',
    L("Ish va energiya. Saqlanish qonunlari", 'Работа и энергия. Законы сохранения', 'Work and energy. Conservation laws'),
    L("Energiya — fizikaning eng umumiy tushunchasi: u bir turdan boshqasiga o'tadi, lekin yo'qolmaydi. GES suv potensial energiyasini elektr energiyasiga, "
      "avtomobil tormozi kinetik energiyani issiqlikka, elektromobil rekuperatsiyasi esa kinetik energiyani yana akkumulyatorga qaytaradi. "
      "Bu mavzuda mexanik ish, quvvat, kinetik va potensial energiya, konservativ kuchlar va mexanik energiyaning saqlanish qonuni o'rganiladi.",
      'Энергия — самое общее понятие физики: она переходит из одного вида в другой, но не исчезает. ГЭС превращает потенциальную энергию воды в электрическую, '
      'тормоза автомобиля — кинетическую энергию в тепло, а рекуперация электромобиля возвращает кинетическую энергию в аккумулятор. '
      'В теме: механическая работа, мощность, кинетическая и потенциальная энергия, консервативные силы и закон сохранения механической энергии.',
      'Energy is the most general idea in physics: it changes from one form to another but never disappears. A hydro plant turns the potential energy of water into electricity, '
      'car brakes turn kinetic energy into heat, and an electric car’s regenerative braking puts kinetic energy back into the battery. '
      'This topic covers mechanical work, power, kinetic and potential energy, conservative forces and the conservation of mechanical energy.'),
    [
        (L('Mexanik ish va quvvat', 'Механическая работа и мощность', 'Mechanical work and power'),
         L("Kuch ishi A = F·s·cos α, bunda α — kuch va ko'chish orasidagi burchak; birligi joul: 1 J = 1 N·m. α = 90° bo'lsa ish nolga teng (aylana bo'ylab harakatdagi markazga intilma kuch ish bajarmaydi). "
           "Quvvat — vaqt birligidagi ish: N = A/t = F·v, birligi vatt: 1 W = 1 J/s. Ot kuchi ≈ 736 W.",
           'Работа силы A = F·s·cos α, где α — угол между силой и перемещением; единица — джоуль: 1 Дж = 1 Н·м. При α = 90° работа равна нулю (центростремительная сила при движении по окружности работы не совершает). '
           'Мощность — работа за единицу времени: N = A/t = F·v, единица — ватт: 1 Вт = 1 Дж/с. Лошадиная сила ≈ 736 Вт.',
           'The work of a force is A = F·s·cos α, where α is the angle between the force and the displacement; its unit is the joule, 1 J = 1 N·m. At α = 90° the work is zero (the centripetal force in circular motion does no work). '
           'Power is work per unit time: N = A/t = F·v, in watts, 1 W = 1 J/s. One metric horsepower ≈ 736 W.')),
        (L('Kinetik energiya', 'Кинетическая энергия', 'Kinetic energy'),
         L("Harakatlanayotgan jismning energiyasi Eₖ = mv²/2. Kinetik energiya haqidagi teorema: jismga qo'yilgan barcha kuchlar ishi uning kinetik energiyasining o'zgarishiga teng: A = Eₖ₂ − Eₖ₁. "
           "Tezlik 2 marta ortsa, energiya 4 marta ortadi — shuning uchun tormoz yo'li tezlik kvadratiga proporsional.",
           'Энергия движущегося тела Eₖ = mv²/2. Теорема о кинетической энергии: работа всех сил, приложенных к телу, равна изменению его кинетической энергии: A = Eₖ₂ − Eₖ₁. '
           'Если скорость вырастет вдвое, энергия вырастет в 4 раза — поэтому тормозной путь пропорционален квадрату скорости.',
           'The energy of a moving body is Eₖ = mv²/2. The work-energy theorem: the work of all forces on a body equals the change in its kinetic energy, A = Eₖ₂ − Eₖ₁. '
           'Double the speed and the energy grows four times, which is why braking distance is proportional to the square of the speed.')),
        (L('Konservativ kuchlar va potensial energiya', 'Консервативные силы и потенциальная энергия', 'Conservative forces and potential energy'),
         L("Ishi yo'l shakliga emas, faqat boshlang'ich va oxirgi holatga bog'liq kuchlar konservativ deyiladi: og'irlik kuchi, elastiklik kuchi, gravitatsiya va elektrostatik kuch. "
           "Ular uchun potensial energiya kiritiladi: Yer sirti yaqinida Eₚ = mgh, cho'zilgan prujina uchun Eₚ = kx²/2. Ishqalanish kuchi konservativ emas: uning ishi yo'l uzunligiga bog'liq.",
           'Силы, работа которых зависит не от формы пути, а только от начального и конечного положений, называются консервативными: сила тяжести, сила упругости, гравитация, электростатическая сила. '
           'Для них вводится потенциальная энергия: вблизи Земли Eₚ = mgh, для растянутой пружины Eₚ = kx²/2. Сила трения не консервативна: её работа зависит от длины пути.',
           'Forces whose work depends only on the start and end positions, not on the shape of the path, are called conservative: gravity near the Earth, elastic forces, gravitation, the electrostatic force. '
           'They have a potential energy: near the Earth Eₚ = mgh; for a stretched spring Eₚ = kx²/2. Friction is not conservative: its work depends on the length of the path.')),
        (L('Mexanik energiyaning saqlanish qonuni', 'Закон сохранения механической энергии', 'Conservation of mechanical energy'),
         L("Faqat konservativ kuchlar ta'sir qiladigan yopiq tizimda to'liq mexanik energiya o'zgarmaydi: Eₖ + Eₚ = const. "
           "h balandlikdan qo'yib yuborilgan sharcha eng pastda v = √(2gh) tezlikka ega bo'ladi va ishqalanish bo'lmasa, qarama-qarshi tomonda xuddi shu balandlikka ko'tariladi.",
           'В замкнутой системе, где действуют только консервативные силы, полная механическая энергия не меняется: Eₖ + Eₚ = const. '
           'Шарик, отпущенный с высоты h, внизу имеет скорость v = √(2gh) и при отсутствии трения поднимается на другой стороне на ту же высоту.',
           'In a closed system with only conservative forces the total mechanical energy stays the same: Eₖ + Eₚ = const. '
           'A ball released from height h has speed v = √(2gh) at the bottom and, without friction, rises to the same height on the other side.')),
        (L('Ishqalanish va energiyaning umumiy saqlanishi', 'Трение и общий закон сохранения энергии', 'Friction and the general conservation of energy'),
         L("Ishqalanish bo'lsa mexanik energiya kamayadi, lekin yo'qolmaydi: u issiqlikka (ichki energiyaga) aylanadi: Eₖ + Eₚ + Q = const. "
           "Energiyaning saqlanish qonuni barcha jarayonlar uchun umumiy; uni 1840-yillarda R. Mayer, J. Joul va G. Gelmgols mustaqil ravishda asoslagan.",
           'При трении механическая энергия убывает, но не исчезает: она превращается в тепло (внутреннюю энергию): Eₖ + Eₚ + Q = const. '
           'Закон сохранения энергии всеобщ; в 1840-х годах его независимо обосновали Р. Майер, Дж. Джоуль и Г. Гельмгольц.',
           'With friction the mechanical energy drops but does not vanish: it becomes heat (internal energy), Eₖ + Eₚ + Q = const. '
           'The conservation of energy holds for every process; in the 1840s R. Mayer, J. Joule and H. von Helmholtz established it independently.')),
    ],
    PAGE('Eₚ + Eₖ = const',
         [('Eₚ', L('potensial energiya, mgh', 'потенциальная энергия, mgh', 'potential energy, mgh')), ('Eₖ', L('kinetik energiya, mv²/2', 'кинетическая энергия, mv²/2', 'kinetic energy, mv²/2')),
          ('A', L('ish, J', 'работа, Дж', 'work, J')), ('N', L('quvvat, W', 'мощность, Вт', 'power, W'))],
         L("Sharcha 0,8 m balandlikdan qo'yib yuborildi, ishqalanish yo'q. Yo'lning eng pastki nuqtasida uning tezligi qancha (g = 10 m/s²)?",
           'Шарик отпустили с высоты 0,8 м, трения нет. Какова его скорость в нижней точке (g = 10 м/с²)?',
           'A ball is released from a height of 0.8 m with no friction. What is its speed at the lowest point (g = 10 m/s²)?'),
         [L('2 m/s', '2 м/с', '2 m/s'), L('4 m/s', '4 м/с', '4 m/s'), L('8 m/s', '8 м/с', '8 m/s')], 1,
         L("mgh = mv²/2 ⇒ v = √(2gh) = √16 = 4 m/s. Massa qisqarib ketadi: javob sharchaning massasiga bog'liq emas.",
           'mgh = mv²/2 ⇒ v = √(2gh) = √16 = 4 м/с. Масса сокращается: ответ не зависит от массы шарика.',
           'mgh = mv²/2 ⇒ v = √(2gh) = √16 = 4 m/s. The mass cancels: the answer does not depend on the mass of the ball.')),
    LAB('coaster', [
        ST(L("Sharchani ko'taramiz", 'Поднимаем шарик', 'Lifting the ball'),
           L("Chig'ir sharchani U shaklidagi yo'lning eng past nuqtasidan h balandlikka ko'taradi. Bajarilgan ish binafsha idishga — potensial energiyaga yig'iladi.",
             'Лебёдка поднимает шарик из нижней точки U-образного пути на высоту h. Совершённая работа собирается в фиолетовом сосуде — потенциальной энергии.',
             'A winch lifts the ball from the lowest point of the U-shaped track to height h. The work done fills the purple glass: potential energy.'),
           f='Eₚ = mgh'),
        ST(L('Qo\'yib yuboramiz', 'Отпускаем', 'Letting go'),
           L("Sharcha pastga dumalaydi: binafsha idish bo'shab, ko'k idish — kinetik energiya — to'ladi. Eng pastda potensial energiya to'liq kinetik energiyaga aylangan.",
             'Шарик скатывается: фиолетовый сосуд пустеет, синий — кинетическая энергия — наполняется. Внизу потенциальная энергия целиком перешла в кинетическую.',
             'The ball rolls down: the purple glass empties and the blue one, kinetic energy, fills. At the bottom all the potential energy has become kinetic energy.'),
           f='mgh = mv²/2'),
        ST(L("Energiya saqlanadi", 'Энергия сохраняется', 'Energy is conserved'),
           L("Ishqalanishsiz sharcha u tomonga ham xuddi shu h balandlikka (punktir chiziq) ko'tariladi va qaytadi. Ikki idishdagi suyuqlik yig'indisi doim bir xil.",
             'Без трения шарик поднимается и на другой стороне на ту же высоту h (пунктир) и возвращается. Сумма в двух сосудах всё время одна и та же.',
             'Without friction the ball climbs to the same height h on the other side (dashed line) and comes back. The two glasses always add up to the same amount.'),
           f='Eₚ + Eₖ = const'),
        ST(L('Ishqalanish', 'Трение', 'Friction'),
           L("Endi yo'lda ishqalanish bor. Har bir tebranishda sharcha pastroq ko'tariladi, to'q sariq idish — issiqlik Q — to'lib boradi. Uch idishning yig'indisi o'zgarmaydi.",
             'Теперь на пути есть трение. С каждым качанием шарик поднимается ниже, оранжевый сосуд — теплота Q — наполняется. Сумма трёх сосудов не меняется.',
             'Now there is friction on the track. With each swing the ball rises less high and the orange glass, the heat Q, fills up. The three glasses together stay the same.'),
           f='Eₚ + Eₖ + Q = const'),
        ST(L('Ish va quvvat', 'Работа и мощность', 'Work and power'),
           L("Chig'ir sharchani yana h ga ko'taradi: u mgh ish bajaradi. Shu ishni qancha tez bajarsa, chig'irning quvvati shuncha katta.",
             'Лебёдка снова поднимает шарик на h: она совершает работу mgh. Чем быстрее она это делает, тем больше её мощность.',
             'The winch lifts the ball to h again: it does work mgh. The faster it does this work, the greater its power.'),
           f='A = mgh,  N = A / t'),
    ]),
    [
        EX(L("Kran 500 kg yukni 20 s da 12 m balandlikka tekis ko'tardi. Kran bajargan ish va quvvatni toping (g = 9,8 m/s²).",
             'Кран равномерно поднял груз массой 500 кг на высоту 12 м за 20 с. Найдите работу и мощность крана (g = 9,8 м/с²).',
             'A crane lifts a 500 kg load steadily to a height of 12 m in 20 s. Find the work done and the power (g = 9.8 m/s²).'),
           ['A = mgh = 500 · 9,8 · 12 = 58 800 [J]', 'N = A / t = 58 800 / 20 = 2940 [W]'],
           L('A = 58,8 kJ, N = 2,94 kW', 'A = 58,8 кДж, N = 2,94 кВт', 'A = 58.8 kJ, N = 2.94 kW'), lambda: close(500 * 9.8 * 12, 58800) and close(58800 / 20, 2940)),
        EX(L("Avtomobil 36 km/soat tezlikda 10 m tormoz yo'li bilan to'xtaydi. 72 km/soat da tormoz yo'li qancha (tormoz kuchi o'sha)?",
             'Автомобиль при скорости 36 км/ч тормозит на пути 10 м. Каким будет тормозной путь при 72 км/ч (сила торможения та же)?',
             'A car moving at 36 km/h stops in 10 m. What is its braking distance at 72 km/h (same braking force)?'),
           ['F·s = mv²/2  ⇒  s ∝ v²', 's₂ = s₁ · (v₂/v₁)² = 10 · 2² = 40 [m]'],
           L('s₂ = 40 m', 's₂ = 40 м', 's₂ = 40 m'), lambda: close(10 * (72 / 36) ** 2, 40)),
        EX(L("Bikrligi 200 N/m prujina 5 sm ga siqildi va 20 g li sharchani gorizontal otib yubordi. Sharchaning tezligi qancha?",
             'Пружину жёсткостью 200 Н/м сжали на 5 см, и она горизонтально выстрелила шариком массой 20 г. Какова скорость шарика?',
             'A spring of stiffness 200 N/m is compressed by 5 cm and fires a 20 g ball horizontally. How fast does the ball go?'),
           ['kx²/2 = mv²/2', 'v = x·√(k/m) = 0,05 · √(200 / 0,02) = 0,05 · 100 = 5 [m/s]'],
           L('v = 5 m/s', 'v = 5 м/с', 'v = 5 m/s'), lambda: close(0.05 * sqrt(200 / 0.02), 5)),
    ],
    [
        Q(L("1 J ga teng:", '1 Дж равен:', '1 J equals:'),
          [L('1 N·m', '1 Н·м', '1 N·m'), L('1 N/m', '1 Н/м', '1 N/m'), L('1 W·m', '1 Вт·м', '1 W·m'), L('1 kg·m/s', '1 кг·м/с', '1 kg·m/s')], 0,
          L("A = F·s: nyuton ko'paytirilgan metr.", 'A = F·s: ньютон на метр.', 'A = F·s: a newton times a metre.')),
        Q(L("Markazga intilma kuchning ishi:", 'Работа центростремительной силы:', 'The work of a centripetal force is:'),
          [L('Nolga teng', 'Равна нулю', 'Zero'), L('Musbat', 'Положительна', 'Positive'), L('Manfiy', 'Отрицательна', 'Negative'), L('mv²', 'mv²', 'mv²')], 0,
          L("Kuch tezlikka perpendikulyar: cos 90° = 0.", 'Сила перпендикулярна скорости: cos 90° = 0.', 'The force is perpendicular to the velocity: cos 90° = 0.')),
        Q(L("Qaysi kuch konservativ emas?", 'Какая сила не является консервативной?', 'Which force is not conservative?'),
          [L('Ishqalanish kuchi', 'Сила трения', 'Friction'), L("Og'irlik kuchi", 'Сила тяжести', 'Gravity'), L('Elastiklik kuchi', 'Сила упругости', 'The elastic force'), L('Kulon kuchi', 'Кулоновская сила', 'The Coulomb force')], 0,
          L("Ishqalanish ishi yo'l uzunligiga bog'liq va energiyani issiqlikka aylantiradi.", 'Работа трения зависит от длины пути и переводит энергию в тепло.', 'The work of friction depends on the path length and turns energy into heat.')),
        Q(L("Tezlik 3 marta ortsa, kinetik energiya:", 'Если скорость вырастет в 3 раза, кинетическая энергия:', 'If the speed triples, the kinetic energy:'),
          [L('9 marta ortadi', 'вырастет в 9 раз', 'grows 9 times'), L('3 marta ortadi', 'вырастет в 3 раза', 'grows 3 times'), L('6 marta ortadi', 'вырастет в 6 раз', 'grows 6 times'), L("o'zgarmaydi", 'не изменится', 'stays the same')], 0,
          L("Eₖ = mv²/2 — tezlik kvadratiga proporsional.", 'Eₖ = mv²/2 — пропорциональна квадрату скорости.', 'Eₖ = mv²/2 is proportional to the square of the speed.')),
        Q(L("Quvvatning SI birligi:", 'Единица мощности в СИ:', 'The SI unit of power is:'),
          [L('W (vatt)', 'Вт (ватт)', 'W (watt)'), L('J', 'Дж', 'J'), L('N', 'Н', 'N'), L('W·s', 'Вт·с', 'W·s')], 0,
          L("N = A/t: joul sekundga — vatt.", 'N = A/t: джоуль в секунду — ватт.', 'N = A/t: a joule per second is a watt.')),
    ]))

# ------------------------------------------------------------------------------------------------- M7
TOPICS.append(T(
    'grav', '🪐',
    L("Butun olam tortishish qonuni. Kepler qonunlari", 'Закон всемирного тяготения. Законы Кеплера', 'Universal gravitation. Kepler’s laws'),
    L("Olmaning yerga tushishi va Oyning Yer atrofida aylanishi bitta qonunga bo'ysunadi — buni Nyuton ko'rsatgan. Shu qonun bilan sun'iy yo'ldoshlar orbitaga chiqariladi, "
      "GPS sputniklarining balandligi, sayyoralararo stansiyalarning yo'li va dengiz suvining ko'tarilishi hisoblanadi. Bu mavzuda butun olam tortishish qonuni, "
      "gravitatsion maydon va Keplerning uchta qonuni o'rganiladi; orbitalar modelida sayyora harakatini ko'ramiz.",
      'Падение яблока и движение Луны вокруг Земли подчиняются одному закону — это показал Ньютон. По нему выводят на орбиту спутники, рассчитывают высоту спутников GPS, '
      'траектории межпланетных станций и приливы. В теме: закон всемирного тяготения, гравитационное поле и три закона Кеплера; на модели орбит мы увидим движение планеты.',
      'An apple falling and the Moon going round the Earth obey one law, as Newton showed. With it satellites are put into orbit and the height of GPS satellites, '
      'the paths of interplanetary probes and the tides are computed. This topic covers universal gravitation, the gravitational field and Kepler’s three laws; '
      'on an orrery we watch a planet move.'),
    [
        (L('Butun olam tortishish qonuni', 'Закон всемирного тяготения', 'The law of universal gravitation'),
         L("Ikki moddiy nuqta massalari ko'paytmasiga to'g'ri, oradagi masofa kvadratiga teskari proporsional kuch bilan tortishadi: F = G·m₁m₂/r². "
           "Gravitatsiya doimiysi G ≈ 6,674·10⁻¹¹ N·m²/kg². Nyuton qonunni 1687-yilda e'lon qilgan; G ni birinchi marta Genri Kavendish 1798-yilda buralma tarozida o'lchagan.",
           'Две материальные точки притягиваются с силой, прямо пропорциональной произведению их масс и обратно пропорциональной квадрату расстояния: F = G·m₁m₂/r². '
           'Гравитационная постоянная G ≈ 6,674·10⁻¹¹ Н·м²/кг². Ньютон опубликовал закон в 1687 году; G впервые измерил Генри Кавендиш в 1798 году на крутильных весах.',
           'Two material points attract each other with a force proportional to the product of their masses and inversely proportional to the square of the distance: F = G·m₁m₂/r². '
           'The gravitational constant is G ≈ 6.674·10⁻¹¹ N·m²/kg². Newton published the law in 1687; Henry Cavendish first measured G in 1798 with a torsion balance.')),
        (L('Gravitatsion maydon', 'Гравитационное поле', 'The gravitational field'),
         L("Har bir massa atrofida gravitatsion maydon bor; uning kuchlanganligi g = F/m = GM/r² (N/kg = m/s²) va u massaga qarab yo'nalgan. "
           "Yer sirtida g = GM/R² ≈ 9,8 m/s². Balandlik ortishi bilan g kamayadi: Yer markazidan 2R masofada 4 marta kichik. Potensial energiya Eₚ = −GMm/r.",
           'Вокруг каждой массы существует гравитационное поле; его напряжённость g = F/m = GM/r² (Н/кг = м/с²) направлена к массе. '
           'На поверхности Земли g = GM/R² ≈ 9,8 м/с². С высотой g убывает: на расстоянии 2R от центра Земли оно в 4 раза меньше. Потенциальная энергия Eₚ = −GMm/r.',
           'Every mass has a gravitational field around it; its strength g = F/m = GM/r² (N/kg = m/s²) points towards the mass. '
           'At the Earth’s surface g = GM/R² ≈ 9.8 m/s². It weakens with height: at 2R from the Earth’s centre it is four times smaller. The potential energy is Eₚ = −GMm/r.')),
        (L("Keplerning birinchi va ikkinchi qonunlari", 'Первый и второй законы Кеплера', 'Kepler’s first and second laws'),
         L("Iogann Kepler Tixo Brage kuzatuvlari asosida (1609-yil) quyidagilarni aniqladi. 1) Har bir sayyora ellips bo'ylab harakatlanadi, Quyosh ellipsning fokuslaridan birida turadi: "
           "ellipsning istalgan nuqtasidan ikki fokusgacha masofalar yig'indisi r₁ + r₂ = 2a. 2) Quyoshdan sayyoraga o'tkazilgan radius-vektor teng vaqtlarda teng yuzalarni chizadi: "
           "shuning uchun sayyora Quyoshga yaqinda (perigeliyda) tezroq, uzoqda (afeliyda) sekinroq harakatlanadi.",
           'Иоганн Кеплер по наблюдениям Тихо Браге установил (1609 год): 1) каждая планета движется по эллипсу, в одном из фокусов которого находится Солнце; '
           'сумма расстояний от любой точки эллипса до двух фокусов r₁ + r₂ = 2a. 2) Радиус-вектор от Солнца к планете за равные времена описывает равные площади: '
           'поэтому вблизи Солнца (в перигелии) планета движется быстрее, вдали (в афелии) — медленнее.',
           'From Tycho Brahe’s observations Johannes Kepler found (1609): 1) each planet moves on an ellipse with the Sun at one focus; '
           'for any point of the ellipse the distances to the two foci add up to r₁ + r₂ = 2a. 2) The line from the Sun to the planet sweeps out equal areas in equal times, '
           'so the planet moves faster near the Sun (at perihelion) and slower far from it (at aphelion).')),
        (L("Keplerning uchinchi qonuni", 'Третий закон Кеплера', 'Kepler’s third law'),
         L("Sayyoralar aylanish davrlarining kvadratlari orbitalar katta yarim o'qlarining kublari kabi nisbatda: T₁²/T₂² = a₁³/a₂³ (Kepler, 1619). "
           "Nyuton bu qonunni tortishish qonunidan keltirib chiqardi: T² = 4π²a³/(GM). Shu formula bilan Quyosh, Yer va boshqa osmon jismlarining massasi aniqlanadi.",
           'Квадраты периодов обращения планет относятся как кубы больших полуосей их орбит: T₁²/T₂² = a₁³/a₂³ (Кеплер, 1619). '
           'Ньютон вывел этот закон из закона тяготения: T² = 4π²a³/(GM). По этой формуле определяют массы Солнца, Земли и других небесных тел.',
           'The squares of the planets’ periods are in the same ratio as the cubes of the semi-major axes of their orbits: T₁²/T₂² = a₁³/a₂³ (Kepler, 1619). '
           'Newton derived it from the law of gravitation: T² = 4π²a³/(GM). This formula gives the masses of the Sun, the Earth and other bodies.')),
        (L('Kosmik tezliklar', 'Космические скорости', 'Cosmic velocities'),
         L("Birinchi kosmik tezlik — Yer sirti yaqinida aylana orbita bo'ylab harakat tezligi: v₁ = √(GM/R) = √(gR) ≈ 7,9 km/s. "
           "Ikkinchi kosmik tezlik — Yer tortishishini yengib ketish tezligi: v₂ = √(2GM/R) ≈ 11,2 km/s. Birinchi sun'iy yo'ldosh 1957-yil 4-oktabrda uchirilgan.",
           'Первая космическая скорость — скорость движения по круговой орбите у поверхности Земли: v₁ = √(GM/R) = √(gR) ≈ 7,9 км/с. '
           'Вторая космическая скорость — скорость, нужная, чтобы преодолеть притяжение Земли: v₂ = √(2GM/R) ≈ 11,2 км/с. Первый искусственный спутник запущен 4 октября 1957 года.',
           'The first cosmic velocity is the speed of a circular orbit just above the Earth: v₁ = √(GM/R) = √(gR) ≈ 7.9 km/s. '
           'The second cosmic velocity, the speed needed to escape the Earth, is v₂ = √(2GM/R) ≈ 11.2 km/s. The first artificial satellite was launched on 4 October 1957.')),
    ],
    PAGE('F = G·m₁m₂ / r²',
         [('G', L('gravitatsiya doimiysi, 6,674·10⁻¹¹', 'гравитационная постоянная, 6,674·10⁻¹¹', 'gravitational constant, 6.674·10⁻¹¹')), ('m₁, m₂', L('massalar, kg', 'массы, кг', 'masses, kg')),
          ('r', L('markazlar orasidagi masofa, m', 'расстояние между центрами, м', 'distance between centres, m')), ('T', L('aylanish davri, s', 'период обращения, с', 'orbital period, s'))],
         L("Sayyora orbitaning qaysi nuqtasida eng tez harakatlanadi?",
           'В какой точке орбиты планета движется быстрее всего?',
           'Where on its orbit does the planet move fastest?'),
         [L("Quyoshdan eng uzoq nuqtada", 'В самой далёкой от Солнца точке', 'At the point furthest from the Sun'), L("Quyoshga eng yaqin nuqtada", 'В ближайшей к Солнцу точке', 'At the point nearest the Sun'), L("Hamma joyda bir xil", 'Везде одинаково', 'The same everywhere')], 1,
         L("Keplerning ikkinchi qonuni: teng vaqtlarda teng yuzalar. Yaqinda radius qisqa, shuning uchun o'sha yuzani chizish uchun sayyora uzunroq yoy o'tishi kerak — tezroq.",
           'Второй закон Кеплера: равные площади за равные времена. Вблизи радиус короче, поэтому, чтобы описать ту же площадь, планета проходит более длинную дугу — быстрее.',
           'Kepler’s second law: equal areas in equal times. Near the Sun the radius is short, so to sweep the same area the planet must cover a longer arc, so it goes faster.')),
    LAB('orbit', [
        ST(L('Tortishish kuchi', 'Сила тяготения', 'The force of gravity'),
           L("Orbitalar modeli: markazdagi Quyosh va ellips shaklidagi guruch relsda sayyora. Qizil strelka — Quyoshning sayyorani tortish kuchi; u Quyoshga qarab yo'nalgan.",
             'Модель орбит: Солнце и планета на латунном рельсе в форме эллипса. Красная стрелка — сила притяжения планеты Солнцем; она направлена к Солнцу.',
             'An orrery: the Sun and a planet on a brass rail shaped as an ellipse. The red arrow is the Sun’s pull on the planet; it points at the Sun.'),
           f='F = G·m₁m₂ / r²'),
        ST(L("Birinchi qonun: ellips", 'Первый закон: эллипс', 'The first law: an ellipse'),
           L("Sayyora ellips bo'ylab harakatlanadi, Quyosh F₁ fokusda. Binafsha chiziqlar — sayyoradan ikki fokusgacha masofalar; ularning yig'indisi harakat davomida o'zgarmaydi.",
             'Планета движется по эллипсу, Солнце — в фокусе F₁. Фиолетовые линии — расстояния от планеты до двух фокусов; их сумма при движении не меняется.',
             'The planet moves on an ellipse with the Sun at the focus F₁. The purple lines are the distances from the planet to the two foci; their sum never changes.'),
           f='r₁ + r₂ = 2a'),
        ST(L("Ikkinchi qonun: teng yuzalar", 'Второй закон: равные площади', 'The second law: equal areas'),
           L("Ikki sektor bir xil vaqtda chizilgan: to'q sariq — Quyoshga yaqin, binafsha — uzoqda. Yaqindagisi kalta va keng, uzoqdagisi uzun va ingichka, lekin yuzalari teng.",
             'Два сектора описаны за одинаковое время: оранжевый — вблизи Солнца, фиолетовый — вдали. Ближний короткий и широкий, дальний длинный и узкий, но площади равны.',
             'Both sectors were swept in the same time: the orange one near the Sun, the purple one far away. The near one is short and wide, the far one long and thin, but their areas are equal.'),
           f='S₁ = S₂'),
        ST(L("Tezlik o'zgaradi", 'Скорость меняется', 'The speed changes'),
           L("Yashil strelka — sayyoraning tezligi. Quyoshga yaqinlashganda u uzayadi, uzoqlashganda qisqaradi; tortishish kuchi (qizil) ham yaqinda kuchliroq.",
             'Зелёная стрелка — скорость планеты. При приближении к Солнцу она удлиняется, при удалении — укорачивается; сила тяготения (красная) вблизи тоже сильнее.',
             'The green arrow is the planet’s velocity. It lengthens as the planet nears the Sun and shrinks as it moves away; the pull (red) is also stronger near the Sun.'),
           f='vₚ / vₐ = rₐ / rₚ'),
        ST(L("Uchinchi qonun", 'Третий закон', 'The third law'),
           L("Ichki orbitada ikkinchi sayyora paydo bo'ldi, uning katta yarim o'qi kichikroq. U Quyosh atrofini tezroq aylanadi: T² / a³ ikkala sayyora uchun bir xil.",
             'На внутренней орбите появилась вторая планета с меньшей большой полуосью. Она обходит Солнце быстрее: T²/a³ у обеих планет одинаково.',
             'A second planet appears on an inner orbit with a smaller semi-major axis. It goes round the Sun faster: T²/a³ is the same for both planets.'),
           f='T₁² / a₁³ = T₂² / a₂³'),
        ST(L('Gravitatsion maydon', 'Гравитационное поле', 'The gravitational field'),
           L("Ko'k strelkalar — Quyosh maydonining kuchlanganligi g. Ularning hammasi Quyoshga qaraydi va masofa ikki marta ortganda to'rt marta qisqaradi.",
             'Синие стрелки — напряжённость поля Солнца g. Все они направлены к Солнцу и при удвоении расстояния укорачиваются в четыре раза.',
             'The blue arrows are the strength g of the Sun’s field. All point at the Sun and shrink four times when the distance doubles.'),
           f='g = G·M / r²'),
    ]),
    [
        EX(L("Yer massasi 5,97·10²⁴ kg, radiusi 6,37·10⁶ m. Yer sirtidagi erkin tushish tezlanishini hisoblang.",
             'Масса Земли 5,97·10²⁴ кг, радиус 6,37·10⁶ м. Вычислите ускорение свободного падения на поверхности Земли.',
             'The Earth’s mass is 5.97·10²⁴ kg and its radius 6.37·10⁶ m. Compute the free-fall acceleration at its surface.'),
           ['g = GM / R²', 'g = 6,674·10⁻¹¹ · 5,97·10²⁴ / (6,37·10⁶)² ≈ 9,82 [m/s²]'],
           L('g ≈ 9,8 m/s²', 'g ≈ 9,8 м/с²', 'g ≈ 9.8 m/s²'), lambda: close(6.674e-11 * 5.97e24 / 6.37e6 ** 2, 9.82, 2e-3)),
        EX(L("Birinchi kosmik tezlikni toping (g = 9,8 m/s², R = 6,37·10⁶ m).",
             'Найдите первую космическую скорость (g = 9,8 м/с², R = 6,37·10⁶ м).',
             'Find the first cosmic velocity (g = 9.8 m/s², R = 6.37·10⁶ m).'),
           ['mg = mv²/R  ⇒  v₁ = √(gR)', 'v₁ = √(9,8 · 6,37·10⁶) ≈ 7,9·10³ [m/s]'],
           L('v₁ ≈ 7,9 km/s', 'v₁ ≈ 7,9 км/с', 'v₁ ≈ 7.9 km/s'), lambda: close(sqrt(9.8 * 6.37e6), 7901, 1e-3)),
        EX(L("Mars orbitasining katta yarim o'qi 1,524 a.b. (astronomik birlik). Marsdagi yil necha Yer yiliga teng?",
             'Большая полуось орбиты Марса 1,524 а.е. Сколько земных лет длится год на Марсе?',
             'The semi-major axis of Mars’s orbit is 1.524 AU. How many Earth years is a Martian year?'),
           [L("Yer uchun T = 1 yil, a = 1 a.b.: T² = a³", 'Для Земли T = 1 год, a = 1 а.е.: T² = a³', 'For the Earth T = 1 yr and a = 1 AU, so T² = a³'), 'T = √(a³) = √(1,524³) ≈ 1,88 [yr]'],
           L('T ≈ 1,88 yil', 'T ≈ 1,88 года', 'T ≈ 1.88 years'), lambda: close(1.524 ** 1.5, 1.881, 1e-3)),
    ],
    [
        Q(L("Ikki jism orasidagi masofa 2 marta ortsa, tortishish kuchi:", 'Если расстояние между телами вырастет вдвое, сила тяготения:', 'If the distance between two bodies doubles, the gravitational force:'),
          [L('4 marta kamayadi', 'уменьшится в 4 раза', 'drops four times'), L('2 marta kamayadi', 'уменьшится в 2 раза', 'halves'), L("o'zgarmaydi", 'не изменится', 'stays the same'), L('4 marta ortadi', 'вырастет в 4 раза', 'grows four times')], 0,
          L("F ∝ 1/r²: (1/2)² = 1/4.", 'F ∝ 1/r²: (1/2)² = 1/4.', 'F ∝ 1/r²: (1/2)² = 1/4.')),
        Q(L("Gravitatsiya doimiysini birinchi bo'lib kim o'lchagan?", 'Кто первым измерил гравитационную постоянную?', 'Who first measured the gravitational constant?'),
          [L('G. Kavendish', 'Г. Кавендиш', 'H. Cavendish'), L('I. Nyuton', 'И. Ньютон', 'I. Newton'), L('I. Kepler', 'И. Кеплер', 'J. Kepler'), L('G. Galiley', 'Г. Галилей', 'G. Galilei')], 0,
          L("Kavendish 1798-yilda buralma tarozi bilan.", 'Кавендиш в 1798 году на крутильных весах.', 'Cavendish, in 1798, with a torsion balance.')),
        Q(L("Sayyora orbitasining shakli:", 'Форма орбиты планеты:', 'The shape of a planet’s orbit is:'),
          [L('Ellips, Quyosh fokusda', 'Эллипс, Солнце в фокусе', 'An ellipse with the Sun at a focus'), L('Aylana, Quyosh markazda', 'Окружность, Солнце в центре', 'A circle with the Sun at the centre'),
           L('Parabola', 'Парабола', 'A parabola'), L('Ellips, Quyosh markazda', 'Эллипс, Солнце в центре', 'An ellipse with the Sun at the centre')], 0,
          L("Keplerning birinchi qonuni.", 'Первый закон Кеплера.', 'Kepler’s first law.')),
        Q(L("Birinchi kosmik tezlik taxminan:", 'Первая космическая скорость примерно:', 'The first cosmic velocity is about:'),
          [L('7,9 km/s', '7,9 км/с', '7.9 km/s'), L('11,2 km/s', '11,2 км/с', '11.2 km/s'), L('3 km/s', '3 км/с', '3 km/s'), L('300 000 km/s', '300 000 км/с', '300 000 km/s')], 0,
          L("v₁ = √(gR) ≈ 7,9 km/s; 11,2 km/s — ikkinchi kosmik tezlik.", 'v₁ = √(gR) ≈ 7,9 км/с; 11,2 км/с — вторая космическая.', 'v₁ = √(gR) ≈ 7.9 km/s; 11.2 km/s is the second cosmic velocity.')),
        Q(L("Orbita yarim o'qi 4 marta katta sayyoraning davri:", 'Период планеты с вчетверо большей полуосью орбиты:', 'A planet whose orbit is four times larger has a period:'),
          [L('8 marta katta', 'в 8 раз больше', '8 times longer'), L('4 marta katta', 'в 4 раза больше', '4 times longer'), L('16 marta katta', 'в 16 раз больше', '16 times longer'), L('2 marta katta', 'в 2 раза больше', '2 times longer')], 0,
          L("T ∝ √(a³): √(4³) = 8.", 'T ∝ √(a³): √(4³) = 8.', 'T ∝ √(a³): √(4³) = 8.')),
    ]))

# ------------------------------------------------------------------------------------------------- M8
TOPICS.append(T(
    'rel', '⏱️',
    L("Maxsus nisbiylik nazariyasi elementlari", 'Элементы специальной теории относительности', 'Elements of special relativity'),
    L("Yorug'lik tezligiga yaqin tezliklarda Nyuton mexanikasi ishlamay qoladi: vaqt sekinlashadi, uzunlik qisqaradi, massa va energiya bog'lanadi. "
      "Bu ilmiy fantastika emas — GPS sputniklaridagi atom soatlari nisbiylik tuzatishlarisiz kuniga bir necha kilometr xato berardi, zarralar tezlatgichlari va "
      "atom elektr stansiyalari E = mc² ga asoslanadi. Bu mavzuda Galiley nisbiylik prinsipi, Eynshteyn postulatlari va ularning natijalari yorug'lik soati misolida ko'riladi.",
      'При скоростях, близких к скорости света, механика Ньютона перестаёт работать: время замедляется, длина сокращается, масса связана с энергией. '
      'Это не фантастика: атомные часы спутников GPS без релятивистских поправок ошибались бы на несколько километров в сутки, ускорители частиц и '
      'атомные электростанции основаны на E = mc². В теме: принцип относительности Галилея, постулаты Эйнштейна и их следствия на примере светового маятника-часов.',
      'Near the speed of light Newton’s mechanics fails: time slows down, lengths shrink, and mass and energy are linked. '
      'This is not science fiction: without relativistic corrections the atomic clocks of GPS satellites would drift by several kilometres a day, and particle accelerators '
      'and nuclear power stations rest on E = mc². This topic covers Galileo’s principle of relativity, Einstein’s postulates and their consequences, shown with a light clock.'),
    [
        (L('Galiley nisbiylik prinsipi', 'Принцип относительности Галилея', 'Galileo’s principle of relativity'),
         L("Barcha inersial sanoq tizimlarida mexanika qonunlari bir xil: tekis harakatlanayotgan kema kayutasida o'tkazilgan hech bir mexanik tajriba kemaning harakatini sezdirmaydi (Galiley, 1632). "
           "Bir tizimdan boshqasiga o'tganda Galiley almashtirishlari ishlatiladi: x = x' + vt, t = t', tezliklar esa oddiy qo'shiladi: u = u' + v.",
           'Во всех инерциальных системах отсчёта законы механики одинаковы: ни один механический опыт в каюте равномерно идущего корабля не обнаружит его движения (Галилей, 1632). '
           'При переходе между системами используются преобразования Галилея: x = x\' + vt, t = t\', а скорости просто складываются: u = u\' + v.',
           'The laws of mechanics are the same in every inertial frame: no mechanical experiment in the cabin of a smoothly moving ship reveals its motion (Galileo, 1632). '
           "Moving between frames uses the Galilean transformations x = x' + vt, t = t', and velocities simply add: u = u' + v.")),
        (L('Eynshteyn postulatlari', 'Постулаты Эйнштейна', 'Einstein’s postulates'),
         L("Maykelson–Morli tajribasi (1887) Yer harakati yorug'lik tezligiga ta'sir qilmasligini ko'rsatdi. Albert Eynshteyn 1905-yilda ikki postulatni qabul qildi: "
           "1) barcha inersial sanoq tizimlarida barcha fizik qonunlar (mexanika ham, elektrodinamika ham) bir xil; 2) yorug'likning vakuumdagi tezligi c ≈ 3·10⁸ m/s manba va kuzatuvchi harakatiga bog'liq emas. "
           "Bundan Galiley almashtirishlari o'rniga Lorents almashtirishlari kelib chiqadi.",
           'Опыт Майкельсона — Морли (1887) показал, что движение Земли не влияет на скорость света. Альберт Эйнштейн в 1905 году принял два постулата: '
           '1) во всех инерциальных системах отсчёта все законы физики (и механики, и электродинамики) одинаковы; 2) скорость света в вакууме c ≈ 3·10⁸ м/с не зависит от движения источника и наблюдателя. '
           'Отсюда вместо преобразований Галилея следуют преобразования Лоренца.',
           'The Michelson–Morley experiment (1887) showed that the Earth’s motion does not change the speed of light. In 1905 Albert Einstein took two postulates: '
           '1) all laws of physics, mechanics and electrodynamics alike, are the same in every inertial frame; 2) the speed of light in vacuum, c ≈ 3·10⁸ m/s, does not depend on the motion of the source or the observer. '
           'From them the Lorentz transformations replace the Galilean ones.')),
        (L("Vaqtning sekinlashishi", 'Замедление времени', 'Time dilation'),
         L("Yorug'lik soati: impuls ikki ko'zgu orasida yuradi. Tinch soatda bir urish Δt₀ = 2L/c. Harakatlanayotgan soatda impuls qiya (zig-zag) yo'l bosadi, tezligi esa o'sha c — "
           "demak, bir urish uzoqroq davom etadi: Δt = γΔt₀, bunda γ = 1/√(1 − v²/c²) ≥ 1. v = 0,6c da γ = 1,25. "
           "Tasdiq: atmosferada tug'iladigan myuonlar (o'rtacha yashash vaqti 2,2 mks) Yer sirtigacha yetib keladi.",
           'Световые часы: импульс бегает между двумя зеркалами. В покоящихся часах один «тик» длится Δt₀ = 2L/c. В движущихся импульс идёт по наклонной (зигзагу), а скорость та же c — '
           'значит, «тик» длится дольше: Δt = γΔt₀, где γ = 1/√(1 − v²/c²) ≥ 1. При v = 0,6c γ = 1,25. '
           'Подтверждение: мюоны, рождённые в атмосфере (среднее время жизни 2,2 мкс), долетают до поверхности Земли.',
           'A light clock: a pulse runs between two mirrors. In a clock at rest one tick lasts Δt₀ = 2L/c. In a moving clock the pulse runs along a slanted zig-zag at the same speed c, '
           'so a tick lasts longer: Δt = γΔt₀, with γ = 1/√(1 − v²/c²) ≥ 1. At v = 0.6c, γ = 1.25. '
           'Evidence: muons made high in the atmosphere (mean lifetime 2.2 μs) reach the ground.')),
        (L("Uzunlikning qisqarishi va tezliklarni qo'shish", 'Сокращение длины и сложение скоростей', 'Length contraction and adding velocities'),
         L("Harakat yo'nalishida jismning uzunligi qisqaradi: l = l₀/γ (v = 0,6c da 0,8·l₀). Ko'ndalang o'lchamlar o'zgarmaydi. "
           "Tezliklar relyativistik qoida bo'yicha qo'shiladi: u = (u' + v)/(1 + u'v/c²). u' = c bo'lsa u = c: hech bir signal yorug'likdan tez emas.",
           'В направлении движения длина тела сокращается: l = l₀/γ (при v = 0,6c — 0,8·l₀). Поперечные размеры не меняются. '
           'Скорости складываются по релятивистскому правилу: u = (u\' + v)/(1 + u\'v/c²). Если u\' = c, то u = c: никакой сигнал не быстрее света.',
           'A body is shorter along its motion: l = l₀/γ (at v = 0.6c, 0.8·l₀). Sizes across the motion do not change. '
           "Velocities add by the relativistic rule u = (u' + v)/(1 + u'v/c²). If u' = c, then u = c: no signal is faster than light.")),
        (L("Massa va energiya", 'Масса и энергия', 'Mass and energy'),
         L("Tinch turgan jism energiyasi E₀ = mc², harakatdagisi E = γmc², kinetik energiya Eₖ = (γ − 1)mc² (kichik tezlikda mv²/2 ga aylanadi). "
           "Relyativistik impuls p = γmv. 1 g massaga 9·10¹³ J energiya mos keladi; yadro reaksiyalarida massaning juda kichik qismi ana shunday energiyaga aylanadi.",
           'Энергия покоящегося тела E₀ = mc², движущегося E = γmc², кинетическая Eₖ = (γ − 1)mc² (при малых скоростях переходит в mv²/2). '
           'Релятивистский импульс p = γmv. Массе 1 г соответствует энергия 9·10¹³ Дж; в ядерных реакциях очень малая доля массы превращается в такую энергию.',
           'The energy of a body at rest is E₀ = mc², of a moving body E = γmc², and the kinetic energy Eₖ = (γ − 1)mc² (which becomes mv²/2 at low speed). '
           'Relativistic momentum is p = γmv. A mass of 1 g corresponds to 9·10¹³ J; in nuclear reactions a tiny fraction of the mass turns into energy like this.')),
    ],
    PAGE('Δt = Δt₀ / √(1 − v²/c²)',
         [('Δt₀', L('xususiy vaqt (soat bilan birga)', 'собственное время (вместе с часами)', 'proper time (moving with the clock)')), ('Δt', L("platformadan o'lchangan vaqt", 'время, измеренное с платформы', 'time measured from the platform')),
          ('v', L('soat tezligi, m/s', 'скорость часов, м/с', 'speed of the clock, m/s')), ('c', L("yorug'lik tezligi, 3·10⁸ m/s", 'скорость света, 3·10⁸ м/с', 'speed of light, 3·10⁸ m/s'))],
         L("Platforma v = 0,6c tezlikda harakatlanmoqda. Tinch soat 10 marta urganda, platformadagi soat (yerdan qaraganda) necha marta uradi?",
           'Платформа движется со скоростью v = 0,6c. Пока покоящиеся часы «тикнули» 10 раз, сколько раз (с точки зрения Земли) тикнут часы на платформе?',
           'The flatcar moves at v = 0.6c. While the clock at rest ticks 10 times, how many times does the clock on the car tick (seen from the ground)?'),
         [L('10 marta', '10 раз', '10 times'), L('8 marta', '8 раз', '8 times'), L('12,5 marta', '12,5 раза', '12.5 times')], 1,
         L("γ = 1/√(1 − 0,36) = 1,25: harakatlanayotgan soatning har bir urishi 1,25 marta uzoq, demak 10/1,25 = 8 marta.",
           'γ = 1/√(1 − 0,36) = 1,25: каждый «тик» движущихся часов в 1,25 раза длиннее, значит, 10/1,25 = 8 раз.',
           'γ = 1/√(1 − 0.36) = 1.25: each tick of the moving clock is 1.25 times longer, so 10/1.25 = 8 times.')),
    LAB('lightclock', [
        ST(L("Klassik tezliklar qo'shilishi", 'Классическое сложение скоростей', 'Classical addition of velocities'),
           L("Platforma relslar bo'ylab v tezlik bilan harakatlanmoqda. Unda platformaga nisbatan u' tezlik bilan otilgan jism yerga nisbatan u = u' + v tezlikka ega — Galiley bo'yicha.",
             'Платформа движется по рельсам со скоростью v. Тело, брошенное на ней со скоростью u\' относительно платформы, имеет относительно Земли скорость u = u\' + v — по Галилею.',
             "A flatcar moves along the rails at v. A body thrown on it at u' relative to the car moves at u = u' + v relative to the ground, by Galileo."),
           f="u = u' + v"),
        ST(L("Yorug'lik tezligi o'zgarmas", 'Скорость света постоянна', 'The speed of light is constant'),
           L("Ikki bir xil yorug'lik soati: biri yerda, ikkinchisi platformada. Sariq impuls ko'zgular orasida yuradi. Ikki soatda ham uning tezligi c — platformaning tezligi qo'shilmaydi.",
             'Двое одинаковых световых часов: одни на земле, другие на платформе. Жёлтый импульс бегает между зеркалами. В обоих часах его скорость c — скорость платформы не прибавляется.',
             'Two identical light clocks, one on the ground and one on the car. A yellow pulse runs between the mirrors. In both clocks its speed is c; the car’s speed does not add to it.'),
           f='c = const'),
        ST(L('Xususiy vaqt', 'Собственное время', 'Proper time'),
           L("Platforma to'xtadi. Endi ikkala soat bir xil uradi: impuls ko'zgular orasidagi 2L masofani Δt₀ = 2L/c vaqtda o'tadi.",
             'Платформа остановилась. Теперь оба часов «тикают» одинаково: импульс проходит путь 2L между зеркалами за Δt₀ = 2L/c.',
             'The car stops. Now both clocks tick alike: the pulse covers 2L between the mirrors in Δt₀ = 2L/c.'),
           f='Δt₀ = 2L / c'),
        ST(L("Vaqt sekinlashadi", 'Время замедляется', 'Time slows down'),
           L("Platforma 0,6c tezlikda. Yerdan qaraganda impuls zig-zag chizadi (sariq iz) — yo'li uzunroq, tezligi esa o'sha c. Platformadagi soat 1,25 marta sekin uradi: hisoblagichlar farqlanadi.",
             'Платформа движется со скоростью 0,6c. С земли импульс описывает зигзаг (жёлтый след) — путь длиннее, а скорость та же c. Часы на платформе тикают в 1,25 раза медленнее: счётчики расходятся.',
             'The car moves at 0.6c. Seen from the ground the pulse traces a zig-zag (yellow trail): a longer path at the same speed c. The car’s clock ticks 1.25 times slower, and the counters drift apart.'),
           f='Δt = γ·Δt₀ = 1,25·Δt₀'),
        ST(L("Uzunlik qisqaradi", 'Длина сокращается', 'Length contracts'),
           L("Punktir — tinch turgan platformaning uzunligi l₀. Yerdan o'lchanganda harakatlanayotgan platforma harakat yo'nalishida 0,8·l₀ gacha qisqaradi, balandligi esa o'zgarmaydi.",
             'Пунктир — длина покоящейся платформы l₀. Измеренная с земли движущаяся платформа короче вдоль движения — 0,8·l₀, а высота не меняется.',
             'The dashed outline is the length l₀ of the car at rest. Measured from the ground the moving car is shorter along its motion, 0.8·l₀, while its height stays the same.'),
           f='l = l₀ / γ = 0,8·l₀'),
        ST(L("Yorug'likdan tez bo'lmaydi", 'Быстрее света нельзя', 'Nothing beats light'),
           L("Platformadan oldinga yorug'lik yuborilsa, u yerga nisbatan c + 0,6c emas, yana c tezlikda ketadi: tezliklar relyativistik qoida bo'yicha qo'shiladi.",
             'Если с платформы послать вперёд свет, относительно земли он пойдёт не со скоростью c + 0,6c, а снова со скоростью c: скорости складываются по релятивистскому правилу.',
             'If the car sends light forward, it moves relative to the ground not at c + 0.6c but at c again: velocities add by the relativistic rule.'),
           f="u = (u' + v) / (1 + u'v/c²)"),
    ]),
    [
        EX(L("Kosmik kema 0,8c tezlikda uchmoqda. Kemadagi soat 1 soat ko'rsatganda Yerdagi kuzatuvchi uchun qancha vaqt o'tadi?",
             'Космический корабль летит со скоростью 0,8c. Сколько времени пройдёт для земного наблюдателя, пока часы на корабле покажут 1 час?',
             'A spaceship flies at 0.8c. How much time passes for an observer on Earth while the ship’s clock shows 1 hour?'),
           ['γ = 1 / √(1 − 0,8²) = 1 / 0,6 ≈ 1,667', 'Δt = γ·Δt₀ = 1,667 · 60 = 100 [min]'],
           L('Δt = 100 min', 'Δt = 100 мин', 'Δt = 100 min'), lambda: close(60 / sqrt(1 - 0.8 ** 2), 100)),
        EX(L("Myuonning xususiy yashash vaqti 2,2 mks. U 0,995c tezlikda harakatlansa, Yerdan qaraganda qancha masofa o'tadi?",
             'Собственное время жизни мюона 2,2 мкс. Какое расстояние он пролетит с точки зрения Земли, если движется со скоростью 0,995c?',
             'A muon’s proper lifetime is 2.2 μs. How far does it travel, as seen from the Earth, if it moves at 0.995c?'),
           ['γ = 1 / √(1 − 0,995²) ≈ 10', 'Δt = γ·Δt₀ ≈ 22 [μs]', 's = v·Δt ≈ 0,995 · 3·10⁸ · 22·10⁻⁶ ≈ 6,6·10³ [m]'],
           L("s ≈ 6,6 km (relyativizmsiz atigi ≈ 660 m)", 's ≈ 6,6 км (без релятивизма всего ≈ 660 м)', 's ≈ 6.6 km (without relativity only ≈ 660 m)'),
           lambda: close(1 / sqrt(1 - 0.995 ** 2), 10.01, 1e-3) and close(0.995 * 3e8 * 2.2e-6 / sqrt(1 - 0.995 ** 2), 6570, 1e-2)),
        EX(L("Ikki zarra bir-biriga qarab har biri 0,6c tezlikda (laboratoriyaga nisbatan) uchmoqda. Biri ikkinchisiga nisbatan qanday tezlikda harakatlanadi?",
             'Две частицы летят навстречу друг другу, каждая со скоростью 0,6c относительно лаборатории. С какой скоростью одна движется относительно другой?',
             'Two particles fly towards each other at 0.6c each relative to the lab. How fast does one move relative to the other?'),
           ["u = (u' + v) / (1 + u'v/c²) = (0,6 + 0,6) / (1 + 0,36)", 'u = 1,2 / 1,36 ≈ 0,88c'],
           L('u ≈ 0,88c (1,2c emas)', 'u ≈ 0,88c (не 1,2c)', 'u ≈ 0.88c (not 1.2c)'), lambda: close(1.2 / 1.36, 0.882, 1e-3)),
    ],
    [
        Q(L("Eynshteynning ikkinchi postulati:", 'Второй постулат Эйнштейна:', 'Einstein’s second postulate:'),
          [L("Yorug'likning vakuumdagi tezligi barcha inersial tizimlarda bir xil", 'Скорость света в вакууме одинакова во всех инерциальных системах', 'The speed of light in vacuum is the same in all inertial frames'),
           L("Vaqt hamma tizimda bir xil o'tadi", 'Время во всех системах течёт одинаково', 'Time runs the same in all frames'),
           L("Tezliklar oddiy qo'shiladi", 'Скорости просто складываются', 'Velocities simply add'), L('E = mc²', 'E = mc²', 'E = mc²')], 0,
          L("c manba va kuzatuvchi harakatiga bog'liq emas.", 'c не зависит от движения источника и наблюдателя.', 'c does not depend on the motion of the source or the observer.')),
        Q(L("v = 0,6c da Lorents omili γ:", 'Множитель Лоренца γ при v = 0,6c:', 'The Lorentz factor γ at v = 0.6c is:'),
          [L('1,25', '1,25', '1.25'), L('0,8', '0,8', '0.8'), L('1,6', '1,6', '1.6'), L('0,6', '0,6', '0.6')], 0,
          L("γ = 1/√(1 − 0,36) = 1/0,8 = 1,25.", 'γ = 1/√(1 − 0,36) = 1/0,8 = 1,25.', 'γ = 1/√(1 − 0.36) = 1/0.8 = 1.25.')),
        Q(L("Harakatlanayotgan jismning qaysi o'lchami qisqaradi?", 'Какой размер движущегося тела сокращается?', 'Which size of a moving body shrinks?'),
          [L("Harakat yo'nalishidagi", 'Вдоль движения', 'The one along the motion'), L('Balandligi', 'Высота', 'Its height'), L('Hammasi', 'Все', 'All of them'), L('Hech biri', 'Никакой', 'None')], 0,
          L("l = l₀/γ faqat harakat yo'nalishida; ko'ndalang o'lchamlar o'zgarmaydi.", 'l = l₀/γ только вдоль движения; поперечные размеры не меняются.', 'l = l₀/γ only along the motion; the sizes across it are unchanged.')),
        Q(L("Maxsus nisbiylik nazariyasi qachon e'lon qilingan?", 'Когда опубликована специальная теория относительности?', 'When was special relativity published?'),
          [L('1905', '1905', '1905'), L('1687', '1687', '1687'), L('1887', '1887', '1887'), L('1915', '1915', '1915')], 0,
          L("Eynshteyn, 1905; 1915 — umumiy nisbiylik nazariyasi.", 'Эйнштейн, 1905; 1915 — общая теория относительности.', 'Einstein, 1905; 1915 is general relativity.')),
        Q(L("1 kg massaga mos tinchlik energiyasi:", 'Энергия покоя, соответствующая массе 1 кг:', 'The rest energy of 1 kg of mass is:'),
          [L('9·10¹⁶ J', '9·10¹⁶ Дж', '9·10¹⁶ J'), L('3·10⁸ J', '3·10⁸ Дж', '3·10⁸ J'), L('9·10⁸ J', '9·10⁸ Дж', '9·10⁸ J'), L('1 J', '1 Дж', '1 J')], 0,
          L("E = mc² = 1 · (3·10⁸)² = 9·10¹⁶ J.", 'E = mc² = 1 · (3·10⁸)² = 9·10¹⁶ Дж.', 'E = mc² = 1 · (3·10⁸)² = 9·10¹⁶ J.')),
    ]))
