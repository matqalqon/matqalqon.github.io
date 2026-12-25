# Kompyuter savodxonligi: the 3D PC builder (app/computer/pc.html + pc.js). Text is (uz, ru, en).
# The owner's specification (2026-12-24, "PC Builder 3D Specification", in Russian) and reference video: a clean isometric
# workbench, a lesson strip at the bottom, an inspector with a system log on the right; the assembly order and the rules of
# the specification (CPU -> RAM -> M.2 on the bench, standoffs and the board into the case, paste and cooler, PSU, GPU,
# cables, power on and POST). The owner: the parts should be the latest ones, each with its price and what it does; a
# tutorial with hints of where and how, then a test without hints in which the student builds freely, is not interrupted
# by mistakes, the used parts leave the list, and a Complete button checks the build.
#
# Prices: US dollars. A part marked p0=True is the maker's launch price (MSRP) as announced; p0=False is an approximate
# shop price (late 2026), for the teacher to check. Shop prices in Tashkent differ.

def L(uz, ru, en):
    return (uz, ru, en)


def P(id, ic, kind, name, model, price, p0, what, specs, why=None):
    return dict(id=id, ic=ic, kind=kind, name=name, model=model, price=price, p0=p0, what=what, specs=specs, why=why)


PARTS = [
    P('mb', '🟦', 'board', L('Ona plata', 'Материнская плата', 'Motherboard'), 'Intel Z890 ATX (LGA 1851)', 300, False,
      L("Kompyuterning asosi: barcha qismlar unga ulanadi. Protsessor, xotira, SSD va videokarta ma'lumotni shu plata orqali almashadi; "
        "u blok pitaniyadan kelgan tokni ularga taqsimlaydi.",
        'Основа компьютера: к ней подключаются все детали. Процессор, память, SSD и видеокарта обмениваются данными через плату; '
        'она распределяет между ними ток от блока питания.',
        'The base of the computer: every part connects to it. The processor, memory, SSD and graphics card exchange data through '
        'the board, and it shares out the power from the supply.'),
      [L('Sokket: LGA 1851 (Intel Core Ultra 200S)', 'Сокет: LGA 1851 (Intel Core Ultra 200S)', 'Socket: LGA 1851 (Intel Core Ultra 200S)'),
       L('4 ta DDR5 slot (A1, A2, B1, B2)', '4 слота DDR5 (A1, A2, B1, B2)', '4 DDR5 slots (A1, A2, B1, B2)'),
       L('PCIe 5.0 x16 (yuqori, temir bilan mustahkamlangan)', 'PCIe 5.0 x16 (верхний, армированный)', 'PCIe 5.0 x16 (top, reinforced)'),
       L('M.2 slotlar (NVMe SSD uchun)', 'Слоты M.2 (для NVMe SSD)', 'M.2 slots (for NVMe SSDs)'),
       L('Format: ATX, 30,5 x 24,4 sm', 'Формат: ATX, 30,5 x 24,4 см', 'Form factor: ATX, 30.5 x 24.4 cm')]),
    P('cpu', '🔲', 'cpu', L('Protsessor (CPU)', 'Процессор (CPU)', 'Processor (CPU)'), 'Intel Core Ultra 9 285K', 589, True,
      L("Kompyuterning \"miyasi\": dastur buyruqlarini bajaradi va hisoblaydi. Unda ikki xil yadro bor: tez P-yadrolar og'ir ishlar uchun, "
        "tejamkor E-yadrolar fondagi ishlar uchun.",
        '«Мозг» компьютера: выполняет команды программ и считает. В нём два вида ядер: быстрые P-ядра для тяжёлой работы и '
        'экономичные E-ядра для фоновых задач.',
        'The "brain" of the computer: it runs program instructions and does the arithmetic. It has two kinds of cores: fast '
        'P-cores for heavy work and efficient E-cores for background tasks.'),
      [L('24 yadro (8 P + 16 E), 24 oqim', '24 ядра (8 P + 16 E), 24 потока', '24 cores (8 P + 16 E), 24 threads'),
       L('5,7 GGts gacha', 'до 5,7 ГГц', 'up to 5.7 GHz'), L('Kesh: 36 MB', 'Кэш: 36 МБ', 'Cache: 36 MB'),
       L('Quvvat: 125 Vt (turbo 250 Vt gacha)', 'Мощность: 125 Вт (в турбо до 250 Вт)', 'Power: 125 W (up to 250 W in turbo)'),
       L('Chiqqan: 2024-yil oktyabr', 'Выпуск: октябрь 2024', 'Released: October 2024')]),
    P('ram', '📏', 'ram', L('Operativ xotira (RAM), 2 dona', 'Оперативная память (RAM), 2 шт.', 'Memory (RAM), 2 sticks'), 'T-Force Delta RGB DDR5-6000, 2 x 16 GB', 450, False,
      L("Ishlayotgan dasturlar va ma'lumotlar uchun tez, vaqtinchalik xotira. Kompyuter o'chsa, undagi ma'lumot o'chadi. "
        "Ikki planka A2 va B2 slotlarga qo'yilsa, ikki kanalli rejimda ishlaydi va tezroq bo'ladi. 2026-yilda sun'iy intellekt "
        "serverlari tufayli xotira tanqisligi bo'lib, narxi bir necha baravar oshdi.",
        'Быстрая временная память для работающих программ и данных. При выключении её содержимое стирается. Две планки в '
        'слотах A2 и B2 работают в двухканальном режиме и быстрее. В 2026 году из-за серверов ИИ возник дефицит памяти, и цены выросли в несколько раз.',
        'Fast, temporary memory for running programs and their data; it is wiped when the computer turns off. Two sticks in '
        'slots A2 and B2 run in dual channel, which is faster. In 2026 AI servers caused a memory shortage and prices rose several times over.'),
      [L('Hajmi: 32 GB (2 x 16 GB)', 'Объём: 32 ГБ (2 x 16 ГБ)', 'Size: 32 GB (2 x 16 GB)'), L('Tezlik: 6000 MT/s', 'Скорость: 6000 MT/s', 'Speed: 6000 MT/s'),
       L('Kechikish: CL30', 'Задержка: CL30', 'Latency: CL30'), L('Kalit (kesik) plankaning pastida', 'Ключ (вырез) внизу планки', 'Key (notch) on the bottom edge')]),
    P('ssd', '💾', 'ssd', L('M.2 NVMe SSD disk', 'Накопитель M.2 NVMe SSD', 'M.2 NVMe SSD'), 'Crucial P510 2 TB (radiator bilan)', 250, False,
      L("Doimiy xotira: Windows, dasturlar va fayllar shu yerda saqlanadi, kompyuter o'chganda ham yo'qolmaydi. M.2 SSD to'g'ridan-to'g'ri "
        "plataga ulanadi va oddiy qattiq diskdan o'nlab marta tez. Ustidagi radiator uni qizib ketishdan saqlaydi.",
        'Постоянная память: здесь хранятся Windows, программы и файлы, они не пропадают при выключении. M.2 SSD подключается прямо к '
        'плате и в десятки раз быстрее обычного жёсткого диска. Радиатор сверху защищает его от перегрева.',
        'Permanent storage: Windows, programs and files live here and stay when the power is off. An M.2 SSD plugs straight into the '
        'board and is tens of times faster than a hard disk. The heatsink on top keeps it from overheating.'),
      [L('PCIe 5.0 x4, NVMe', 'PCIe 5.0 x4, NVMe', 'PCIe 5.0 x4, NVMe'), L('Hajmi: 2 TB', 'Объём: 2 ТБ', 'Capacity: 2 TB'),
       L('Format: 2280 (22 x 80 mm)', 'Формат: 2280 (22 x 80 мм)', 'Form factor: 2280 (22 x 80 mm)'), L('Chiqqan: 2025-yil', 'Выпуск: 2025', 'Released: 2025')]),
    P('stand', '🔩', 'stand', L('Latun stoykalar (9 dona)', 'Латунные стойки (9 шт.)', 'Brass standoffs (9)'), 'M3 / 6-32', 0, False,
      L("Platani korpus devoridan ko'tarib turadi. Ularsiz plataning pastki tomoni temirga tegib, qisqa tutashuv bo'ladi. Odatda korpus bilan beriladi.",
        'Поднимают плату над стенкой корпуса. Без них обратная сторона платы касается металла, и будет короткое замыкание. Обычно идут в комплекте с корпусом.',
        'They hold the board off the case wall. Without them the back of the board touches the metal and shorts out. They usually come with the case.'),
      [L('ATX uchun 9 nuqta', '9 точек для ATX', '9 points for ATX'), L('Korpus bilan birga (bepul)', 'В комплекте с корпусом', 'Included with the case')]),
    P('paste', '🧴', 'paste', L('Termopasta', 'Термопаста', 'Thermal paste'), 'Arctic MX-6', 8, False,
      L("Protsessor qopqog'i (IHS) va kuler asosi orasidagi mayda bo'shliqlarni to'ldiradi, issiqlik yaxshi o'tadi. No'xatdek bir tomchi markazga surtiladi.",
        'Заполняет микрозазоры между крышкой процессора (IHS) и основанием кулера, чтобы тепло хорошо проходило. Капля размером с горошину в центр.',
        'It fills the tiny gaps between the processor lid (IHS) and the cooler base so heat flows well. A pea-sized drop in the centre.'),
      [L('4 g shprits', 'Шприц 4 г', '4 g syringe'), L('Tokni o\'tkazmaydi', 'Не проводит ток', 'Not electrically conductive')]),
    P('cool', '🌀', 'cooler', L('Protsessor kuleri', 'Кулер процессора', 'CPU cooler'), 'Noctua NH-D15 chromax.black', 120, False,
      L("Protsessor issiqligini mis issiqlik quvurlari orqali alyumin plastinkalarga olib chiqadi; ventilyatorlar uni havoga haydaydi. "
        "Kulersiz protsessor bir necha soniyada qizib, o'zini o'chiradi.",
        'Уносит тепло процессора по медным тепловым трубкам к алюминиевым рёбрам; вентиляторы выдувают его в воздух. Без кулера процессор '
        'перегреется за секунды и отключится.',
        "It carries the processor's heat through copper heat pipes into aluminium fins, and the fans blow it away. Without a cooler the "
        'processor overheats in seconds and shuts itself off.'),
      [L('6 ta mis quvur, 2 radiator', '6 медных трубок, 2 радиатора', '6 copper heat pipes, 2 fin stacks'), L('2 x 140 mm ventilyator', '2 вентилятора 140 мм', '2 x 140 mm fans'),
       L('Balandligi: 165 mm', 'Высота: 165 мм', 'Height: 165 mm'), L("CPU_FAN raz'yomiga ulanadi", 'Подключается к CPU_FAN', 'Plugs into CPU_FAN')]),
    P('case', '🗄️', 'case', L('Korpus', 'Корпус', 'Case'), 'Corsair 4000D Airflow (ATX Mid Tower)', 105, False,
      L("Barcha qismlarni ushlab turadi, ularni changdan va zarbadan himoya qiladi, havo oqimini yo'naltiradi. Old panelida yoqish tugmasi va USB bor.",
        'Держит все детали, защищает их от пыли и ударов, направляет поток воздуха. На передней панели кнопка включения и USB.',
        'It holds every part, protects them from dust and knocks, and guides the airflow. The front panel has the power button and USB.'),
      [L('ATX, mATX, Mini-ITX platalar', 'Платы ATX, mATX, Mini-ITX', 'ATX, mATX, Mini-ITX boards'), L('7 ta kengaytirish sloti', '7 слотов расширения', '7 expansion slots'),
       L("O'lchami: 466 x 230 x 453 mm", 'Размер: 466 x 230 x 453 мм', 'Size: 466 x 230 x 453 mm'), L('Yon panel: toblangan shisha', 'Боковая панель: закалённое стекло', 'Side panel: tempered glass')]),
    P('psu', '⚡', 'psu', L('Blok pitaniya (BP)', 'Блок питания (БП)', 'Power supply (PSU)'), 'Corsair RM1000e (1000 W)', 150, False,
      L("Rozetkadagi 220 V o'zgaruvchan tokni qismlar uchun 12 V, 5 V va 3,3 V o'zgarmas tokka aylantiradi. Kabellari platani, protsessorni va videokartani quvvatlaydi.",
        'Превращает переменный ток 220 В из розетки в постоянный 12 В, 5 В и 3,3 В для деталей. Его кабели питают плату, процессор и видеокарту.',
        'It turns the 220 V alternating current from the wall into the 12 V, 5 V and 3.3 V direct current the parts need. Its cables power the board, the processor and the graphics card.'),
      [L('Quvvat: 1000 Vt', 'Мощность: 1000 Вт', 'Power: 1000 W'), L('80 PLUS Gold', '80 PLUS Gold', '80 PLUS Gold'),
       L('Modulli kabellar', 'Модульные кабели', 'Modular cables'), L("O'lchami: 150 x 86 x 140 mm (ATX)", 'Размер: 150 x 86 x 140 мм (ATX)', 'Size: 150 x 86 x 140 mm (ATX)')]),
    P('gpu', '🎮', 'gpu', L('Videokarta (GPU)', 'Видеокарта (GPU)', 'Graphics card (GPU)'), 'NVIDIA GeForce RTX 5090 Founders Edition', 1999, True,
      L("Ekrandagi tasvirni chizadi: o'yinlar, 3D, video. Minglab kichik yadrolari bir vaqtda ishlaydi, shuning uchun sun'iy intellekt hisoblarida ham ishlatiladi.",
        'Рисует изображение на экране: игры, 3D, видео. Тысячи небольших ядер работают одновременно, поэтому её используют и для расчётов ИИ.',
        'It draws the picture on the screen: games, 3D, video. Thousands of small cores work at once, so it is also used for AI computing.'),
      [L('32 GB GDDR7 xotira', '32 ГБ памяти GDDR7', '32 GB GDDR7 memory'), L('21 760 CUDA yadro', '21 760 ядер CUDA', '21,760 CUDA cores'),
       L("Quvvat: 575 Vt; 1000 Vt BP tavsiya etiladi", 'Мощность: 575 Вт; рекомендован БП 1000 Вт', 'Power: 575 W; 1000 W PSU recommended'),
       L("PCIe 5.0 x16; 12V-2x6 (16-pin) raz'yom", 'PCIe 5.0 x16; разъём 12V-2x6 (16-pin)', 'PCIe 5.0 x16; 12V-2x6 (16-pin) socket'), L('Chiqqan: 2025-yil yanvar', 'Выпуск: январь 2025', 'Released: January 2025')]),
    P('c24', '🔌', 'cable', L('24-pin ATX kabel', 'Кабель 24-pin ATX', '24-pin ATX cable'), 'ATX 3.1', 0, False,
      L("Ona plataning asosiy quvvati. Plataning o'ng chetidagi keng raz'yomga ulanadi.", 'Основное питание материнской платы. Вставляется в широкий разъём у правого края платы.',
        'The main power of the motherboard. It goes into the wide socket on the right edge of the board.'), [L('BP bilan birga', 'В комплекте с БП', 'Comes with the PSU')]),
    P('c8', '🔌', 'cable', L('8-pin (4+4) CPU kabel', 'Кабель 8-pin (4+4) CPU', '8-pin (4+4) CPU cable'), 'EPS12V', 0, False,
      L("Protsessorga alohida quvvat. Plataning yuqori chap burchagidagi raz'yomga ulanadi.", 'Отдельное питание процессора. Вставляется в разъём в верхнем левом углу платы.',
        'Separate power for the processor. It goes into the socket in the top left corner of the board.'), [L('BP bilan birga', 'В комплекте с БП', 'Comes with the PSU')]),
    P('cg', '🔌', 'cable', L('12V-2x6 videokarta kabeli', 'Кабель 12V-2x6 для видеокарты', '12V-2x6 graphics cable'), '16-pin', 0, False,
      L("Videokartaga 600 Vt gacha quvvat beradi. Oxirigacha, chertguncha kiritiladi: chala kiritilsa qizib ketishi mumkin.",
        'Даёт видеокарте до 600 Вт. Вставляется до конца, до щелчка: вставленный не до конца разъём может перегреться.',
        'It gives the graphics card up to 600 W. Push it fully home until it clicks: a half-seated plug can overheat.'), [L('BP bilan birga', 'В комплекте с БП', 'Comes with the PSU')]),
    P('cfan', '🔌', 'cable', L('Kuler kabeli (CPU_FAN)', 'Кабель кулера (CPU_FAN)', 'Cooler cable (CPU_FAN)'), '4-pin PWM', 0, False,
      L("Kuler ventilyatorini plataga ulaydi; plata uning aylanish tezligini boshqaradi. Ulanmasa, kompyuter \"CPU fan error\" deydi.",
        'Подключает вентилятор кулера к плате; плата управляет его скоростью. Если не подключить, компьютер сообщит «CPU fan error».',
        'It connects the cooler fan to the board, which controls its speed. Left out, the computer reports "CPU fan error".'), [L('Kuler bilan birga', 'В комплекте с кулером', 'Comes with the cooler')]),
    P('cfp', '🔌', 'cable', L("Old panel simlari (F_PANEL)", 'Провода передней панели (F_PANEL)', 'Front panel wires (F_PANEL)'), 'POWER SW, RESET SW, HDD LED, POWER LED', 0, False,
      L("Korpusdagi yoqish va qayta yuklash tugmalarini hamda chiroqlarni plataning pastki o'ng burchagidagi F_PANEL raz'yomiga ulaydi. Har bir sim ingichka, "
        "ikki ignali; ularning qaysi ignaga borishi plata qo'llanmasida va platadagi yozuvda ko'rsatilgan. Yoqish tugmasi shu simlar orqali ishlaydi.",
        'Соединяют кнопки включения и перезагрузки и индикаторы корпуса с разъёмом F_PANEL в нижнем правом углу платы. Каждый провод тонкий, '
        'на два штырька; куда какой идёт, показано в инструкции к плате и надписями на плате. Кнопка включения работает через эти провода.',
        'They connect the case power and reset buttons and lights to the F_PANEL header in the bottom right corner of the board. Each wire is thin and '
        'two-pin; which pins it goes on is shown in the board manual and printed on the board. The power button works through these wires.'), [L('Korpus bilan birga', 'В комплекте с корпусом', 'Comes with the case')]),
    P('mount', '🔩', 'mount', L("Kuler mahkamlagichi", 'Крепление кулера', 'Cooler mounting kit'), 'SecuFirm2 (LGA 1851 / 1700)', 0, False,
      L("Kulerni plataga mahkamlaydigan temir qismlar: plataning orqasidagi tayanch plastinka, to'rtta oraliq vtulka va protsessor ustidagi ikki "
        "mahkamlash plankasi. Kulerning vintlari shu plankalarga buraladi. Har bir sokket turi uchun o'z mahkamlagichi bor.",
        'Металлические детали, которыми кулер крепится к плате: опорная пластина с обратной стороны платы, четыре проставки и две '
        'крепёжные планки над процессором. Винты кулера вкручиваются в эти планки. Для каждого типа сокета своё крепление.',
        'The metal parts that hold the cooler to the board: a backplate behind the board, four spacers and two mounting bars over the '
        'processor. The cooler screws into these bars. Every socket type has its own mount.'),
      [L('Kuler bilan birga (bepul)', 'В комплекте с кулером', 'Comes with the cooler'),
       L('LGA 1851 ning teshiklari LGA 1700 niki bilan bir xil', 'Отверстия LGA 1851 такие же, как у LGA 1700', 'LGA 1851 uses the same holes as LGA 1700')]),
    P('cusb', '🔌', 'cable', L("Old USB 3 kabeli", 'Кабель фронтальных USB 3', 'Front USB 3 cable'), L("19-pin, ko'k", '19-pin, синий', '19-pin, blue'), 0, False,
      L("Korpusning old panelidagi USB-A uyalarini plataning USB 3 raz'yomiga ulaydi. Raz'yomning bir tomonida kalit bor: teskari kirmaydi; "
        "ignalar ingichka, qiya bosilsa egiladi.",
        'Соединяет порты USB-A на передней панели корпуса с разъёмом USB 3 на плате. У разъёма есть ключ: наоборот не войдёт; '
        'штырьки тонкие, при перекосе гнутся.',
        'It connects the USB-A ports on the front of the case to the USB 3 header on the board. The plug is keyed, so it only fits one '
        'way; the pins are thin and bend if it goes in crooked.'), [L('Korpus bilan birga', 'В комплекте с корпусом', 'Comes with the case')]),
    P('cusbc', '🔌', 'cable', L("Old USB-C kabeli", 'Кабель фронтального USB-C', 'Front USB-C cable'), 'USB 3.2 Gen 2 (Key-A)', 0, False,
      L("Korpusdagi USB-C uyasini plataning USB-C raz'yomiga ulaydi. Bu kichkina, mahkam raz'yom; u faqat bir tomonga kiradi.",
        'Соединяет порт USB-C корпуса с разъёмом USB-C на плате. Это маленький плотный разъём; он входит только одной стороной.',
        "It connects the case's USB-C port to the USB-C header on the board. It is a small, tight plug that fits only one way round."), [L('Korpus bilan birga', 'В комплекте с корпусом', 'Comes with the case')]),
    P('caud', '🔌', 'cable', L("Old audio kabeli (HD AUDIO)", 'Аудиокабель передней панели (HD AUDIO)', 'Front audio cable (HD AUDIO)'), '9-pin (AAFP)', 0, False,
      L("Korpusdagi naushnik va mikrofon uyalarini plataning pastki chap burchagidagi HD_AUDIO raz'yomiga ulaydi.",
        'Соединяет гнёзда наушников и микрофона корпуса с разъёмом HD_AUDIO в нижнем левом углу платы.',
        "It connects the case's headphone and microphone jacks to the HD_AUDIO header in the bottom left corner of the board."), [L('Korpus bilan birga', 'В комплекте с корпусом', 'Comes with the case')]),
    P('csys', '🔌', 'cable', L("Korpus ventilyatorlari kabeli", 'Кабель вентиляторов корпуса', 'Case fan cable'), '4-pin PWM (SYS_FAN)', 0, False,
      L("Korpusning old va orqa ventilyatorlarini plataning SYS_FAN raz'yomiga ulaydi. Oldingi ventilyatorlar sovuq havoni ichkariga tortadi, "
        "orqadagisi issiq havoni chiqaradi; plata ularning tezligini haroratga qarab boshqaradi.",
        'Подключает передние и задний вентиляторы корпуса к разъёму SYS_FAN на плате. Передние втягивают холодный воздух, задний '
        'выдувает горячий; плата меняет их скорость по температуре.',
        'It connects the front and rear case fans to the SYS_FAN header on the board. The front fans pull cool air in and the rear one '
        'pushes hot air out; the board sets their speed by temperature.'), [L('Korpus bilan birga', 'В комплекте с корпусом', 'Comes with the case')]),
    P('glass', '🪟', 'glass', L('Yon shisha panel', 'Боковая стеклянная панель', 'Glass side panel'), L('Toblangan shisha', 'Закалённое стекло', 'Tempered glass'), 0, False,
      L("Korpusni yopadi: ichki havo oqimini saqlaydi va qismlarni himoya qiladi.", 'Закрывает корпус: сохраняет поток воздуха внутри и защищает детали.',
        'It closes the case, keeping the airflow inside and the parts protected.'), [L('Korpus bilan birga', 'В комплекте с корпусом', 'Comes with the case')]),
    P('ac', '🔌', 'cable', L('Tarmoq kabeli (220 V)', 'Сетевой кабель (220 В)', 'Mains cable (220 V)'), 'C13', 0, False,
      L("Blok pitaniyani rozetkaga ulaydi. Uni eng oxirida, hamma narsa yig'ilgandan keyin ulang.", 'Подключает блок питания к розетке. Подключайте в самом конце, когда всё собрано.',
        'It connects the power supply to the wall. Plug it in last, when everything is assembled.'), [L('BP bilan birga', 'В комплекте с БП', 'Comes with the PSU')]),
]

# the tutorial: 19 steps in the order a real build takes. 'how' is the hint list (where and how); 'acts' are the actions in order
# (place:<part>@<zone>: the student drags the part from the list onto its place; click:<thing>: a click in the scene; look: read and
# explore). 'req': the steps that must be done first (key steps cannot be skipped); a step without req can be done at any time.
# Facts: the makers' manuals (Intel LGA 1851 socket, Noctua NH-D15 mounting, Corsair 4000D Airflow, Corsair RM1000e, NVIDIA RTX 5090 FE).
STEPS = [
    dict(id='meet', ic='🟦', req=[], t=L('Ona plata bilan tanishuv', 'Знакомство с платой', 'Meet the motherboard'),
         d=L("Hech narsa o'rnatishdan oldin platani o'rganing. Sichqonchani plataning istalgan joyiga olib boring: har bir sokket, slot, raz'yom va port "
             "o'z rangida yonadi va nima ekanini aytadi. Bosilsa, batafsil karta ochiladi. Kartani ✕ bilan yopish mumkin.",
             'Прежде чем что-то ставить, изучите плату. Наведите указатель на любое место платы: каждый сокет, слот, разъём и порт подсветится '
             'своим цветом и скажет, что это. По нажатию откроется подробная карточка; её можно закрыть ✕.',
             'Before fitting anything, learn the board. Point at any place on it: every socket, slot, header and port lights up in its own colour and '
             'says what it is. Click for a detailed card; close it with ✕.'),
         how=[L("Platalar o'lchamda farq qiladi: E-ATX (30,5 x 33 sm), ATX (30,5 x 24,4 sm), micro-ATX (24,4 x 24,4 sm), Mini-ITX (17 x 17 sm). "
                "Har bir korpus faqat ma'lum o'lchamlarni sig'diradi.",
                'Платы бывают разных размеров: E-ATX (30,5 x 33 см), ATX (30,5 x 24,4 см), micro-ATX (24,4 x 24,4 см), Mini-ITX (17 x 17 см). '
                'Каждый корпус вмещает только определённые размеры.',
                'Boards come in sizes: E-ATX (30.5 x 33 cm), ATX (30.5 x 24.4 cm), micro-ATX (24.4 x 24.4 cm), Mini-ITX (17 x 17 cm). '
                'Each case only takes certain sizes.'),
              L("Sotib olishdan oldin har bir qismni birma-bir tekshiring: plata korpusga sig'adimi, protsessor sokketi plataga mosmi (LGA 1851 - Intel Core Ultra 200S), "
                "xotira turi (DDR5 yoki DDR4), kuler balandligi va videokarta uzunligi korpusga sig'adimi, BP quvvati yetadimi.",
                'Перед покупкой проверьте каждую деталь по очереди: влезет ли плата в корпус, подходит ли сокет процессора к плате (LGA 1851 - Intel Core Ultra 200S), '
                'тип памяти (DDR5 или DDR4), влезут ли высота кулера и длина видеокарты в корпус, хватит ли мощности БП.',
                'Before buying, check every part one by one: does the board fit the case, does the processor socket match the board (LGA 1851 is Intel Core Ultra 200S), '
                'the memory type (DDR5 or DDR4), do the cooler height and graphics card length fit the case, is the PSU strong enough.'),
              L("Bu yig'ishda: korpus 170 mm gacha baland kuler va 360 mm gacha uzun videokartani sig'diradi; kuler 165 mm, videokarta 304 mm.",
                'В этой сборке: корпус вмещает кулер высотой до 170 мм и видеокарту длиной до 360 мм; кулер 165 мм, видеокарта 304 мм.',
                'In this build: the case takes a cooler up to 170 mm tall and a graphics card up to 360 mm long; the cooler is 165 mm, the card 304 mm.'),
              L("Ishlashdan oldin korpusning temiriga tegib, tanangizdagi statik zaryadni tushiring; platani faqat chetidan ushlang.",
                'Перед работой коснитесь металла корпуса, чтобы снять статический заряд; держите плату только за края.',
                'Before you start, touch bare metal on the case to discharge static; hold the board only by its edges.')],
         acts=['look']),
    dict(id='cpu', ic='🔲', req=[], t=L("Protsessorni o'rnatish", 'Установка процессора', 'Install the CPU'),
         d=L("Sokket richagini ilgakdan chiqarib ko'taring, temir qopqoq (yuklovchi plastinka) ochiladi. Protsessorni bosimsiz qo'ying: "
             "uning chetidagi ikki kesik sokketdagi bo'rtiqlarga, oltin uchburchak sokket burchagidagi belgiga to'g'ri kelsin. Qopqoqni yoping, richagni ilgakka qayting. "
             "Plastik himoya qopqog'i richag yopilganda o'zi chiqib ketadi; uni saqlab qo'ying.",
             'Выведите рычаг сокета из-под крючка и поднимите его, металлическая крышка (прижимная пластина) откроется. Положите процессор без нажима: '
             'два выреза по бокам совпадают с выступами сокета, золотой треугольник - с меткой в углу сокета. Закройте крышку и заведите рычаг под крючок. '
             'Пластиковая защитная крышка при закрытии рычага выскочит сама; сохраните её.',
             'Unhook the socket lever and lift it; the metal load plate opens. Set the processor in without pressing: the two notches on its sides '
             'match the keys in the socket and the gold triangle matches the mark in the socket corner. Close the plate and hook the lever back. '
             'The plastic socket cover pops off by itself as the lever closes; keep it.'),
         how=[L("1. Sokket yonidagi richagni bosing - u va qopqoq ko'tariladi", '1. Нажмите рычаг у сокета - он и крышка поднимутся', '1. Click the lever beside the socket - it and the plate lift'),
              L("2. Protsessorni pastdagi ro'yxatdan sudrab, sokketga tashlang", '2. Перетащите процессор из списка внизу на сокет', '2. Drag the processor from the list below onto the socket'),
              L("3. Richagni yana bosing - protsessor qotadi. Oltin uchburchak pastki chap burchakda", '3. Снова нажмите рычаг - процессор зафиксирован. Золотой треугольник - внизу слева', '3. Click the lever again to lock the processor. The gold triangle is at the bottom left')],
         acts=['click:lever', 'place:cpu@socket', 'click:lever']),
    dict(id='ram', ic='📏', req=[], t=L("Xotirani o'rnatish", 'Установка памяти', 'Install the RAM'),
         d=L("Ikki plankani A2 va B2 slotlarga (protsessordan 2- va 4-slot) qo'ying: shunda xotira ikki kanalda ishlaydi. Avval slot uchidagi qulfchalarni oching. "
             "Plankaning pastidagi kesik slotdagi to'siqqa mos kelsin; ikki chetidan teng bosing, qulfchalar chertib yopiladi.",
             'Вставьте две планки в слоты A2 и B2 (2-й и 4-й от процессора): так память работает в двух каналах. Сначала откройте защёлки на концах слота. '
             'Вырез внизу планки должен совпасть с перегородкой; давите на оба края одинаково, защёлки закроются со щелчком.',
             'Put the two sticks in slots A2 and B2 (the 2nd and 4th from the processor) so the memory runs in dual channel. Open the latches at the slot ends first. '
             'The notch on the bottom of the stick matches the key in the slot; press both ends evenly until the latches click shut.'),
         how=[L("1. RAM ni sudrab, A2 slotga tashlang (protsessordan ikkinchi)", '1. Перетащите RAM в слот A2 (второй от процессора)', '1. Drag the RAM onto slot A2 (second from the processor)'),
              L("2. Ikkinchi plankani B2 ga (to'rtinchi)", '2. Вторую планку - в B2 (четвёртый)', '2. The second stick goes in B2 (fourth)')],
         acts=['place:ram@A2', 'place:ram@B2']),
    dict(id='ssd', ic='💾', req=[], t=L("M.2 SSD ni o'rnatish", 'Установка M.2 SSD', 'Install the M.2 SSD'),
         d=L("M.2 slot oxiridagi kichik vintni burab oling. SSD ni raz'yomga 30 graduslik burchak ostida kiriting, keyin pastga bosing va o'sha vint bilan "
             "mahkamlang. Vintni kuch bilan tortmang: SSD ning plata qismi yupqa. Bu SSD ning o'z radiatori bor.",
             'Выкрутите маленький винт в конце слота M.2. Вставьте SSD в разъём под углом 30 градусов, прижмите и закрепите этим винтом. '
             'Не перетягивайте винт: плата SSD тонкая. У этого SSD свой радиатор.',
             'Take out the small screw at the end of the M.2 slot. Slide the SSD into the socket at 30 degrees, press it down and fix it with that screw. '
             "Don't overtighten it: the SSD's board is thin. This SSD has its own heatsink."),
         how=[L("1. M.2 slot oxiridagi vintni bosing - u chiqadi", '1. Нажмите винт в конце слота M.2 - он выкрутится', '1. Click the screw at the end of the M.2 slot to take it out'),
              L("2. SSD ni sudrab, protsessor ostidagi M.2 slotga tashlang", '2. Перетащите SSD в слот M.2 под процессором', '2. Drag the SSD onto the M.2 slot below the processor'),
              L("3. Vintni yana bosing - SSD mahkamlanadi", '3. Снова нажмите винт - SSD закреплён', '3. Click the screw again to fix the SSD')],
         acts=['click:m2screw', 'place:ssd@m2', 'click:m2screw']),
    dict(id='cool', ic='🌀', req=['cpu'], t=L('Kuler: mahkamlagich, termopasta, kuler', 'Кулер: крепление, термопаста, кулер', 'Cooler: mount, paste, cooler'),
         d=L("Katta havo kulerini plata hali stolda turganda qo'yish qulayroq. Avval mahkamlagich: orqa plastinka, vtulkalar va ikki planka. "
             "Keyin protsessor markaziga no'xatdek termopasta, ustiga kuler: vintlarini navbatma-navbat, krest-nakrest torting. Kabelini CPU_FAN ga ulang. "
             "Maslahat: katta kuler 8-pin CPU raz'yomini to'sib qo'yadi; ba'zi ustalar shu kabelni oldinroq ulaydi.",
             'Большой воздушный кулер удобнее ставить, пока плата на столе. Сначала крепление: опорная пластина, проставки и две планки. '
             'Затем капля термопасты размером с горошину в центр процессора и кулер сверху: винты затягивайте поочерёдно, крест-накрест. Кабель - в CPU_FAN. '
             'Совет: большой кулер закрывает разъём 8-pin CPU; некоторые мастера подключают этот кабель заранее.',
             'A big air cooler is easier to fit while the board is still on the bench. First the mount: the backplate, spacers and two bars. '
             'Then a pea-sized drop of paste in the centre of the processor and the cooler on top: tighten its screws a little at a time, crosswise. Plug its cable into CPU_FAN. '
             'Tip: a big cooler blocks the 8-pin CPU socket; some builders plug that cable in first.'),
         how=[L("1. Mahkamlagichni protsessorga sudrang", '1. Перетащите крепление на процессор', '1. Drag the mounting kit onto the processor'),
              L("2. Termopastani protsessorga sudrang", '2. Перетащите термопасту на процессор', '2. Drag the paste onto the processor'),
              L("3. Kulerni protsessorga sudrang", '3. Перетащите кулер на процессор', '3. Drag the cooler onto the processor'),
              L("4. Kuler kabelini CPU_FAN raz'yomiga (yuqorida) sudrang", '4. Перетащите кабель кулера на CPU_FAN (вверху)', '4. Drag the cooler cable onto CPU_FAN (at the top)')],
         acts=['place:mount@cpu', 'place:paste@cpu', 'place:cool@cpu', 'place:cfan@fanhdr']),
    dict(id='open', ic='🗄️', req=[], t=L('Korpusni ochish', 'Открыть корпус', 'Open the case'),
         d=L("Korpusning yon shisha panelini oling: u orqa tomondagi ikki vint bilan ushlanadi. Shishani yumshoq joyga, yotqizib qo'ying. "
             "Bu plataning orqa port paneli (I/O) o'zida o'rnatilgan, shuning uchun alohida I/O planka kerak emas; eski platalarda uni avval korpus oynasiga bosib qo'yish kerak.",
             'Снимите боковую стеклянную панель корпуса: она держится на двух винтах сзади. Положите стекло плашмя на мягкое. '
             'У этой платы задняя панель портов (I/O) встроена, отдельная заглушка не нужна; на старых платах её сначала вставляют в окно корпуса.',
             'Take off the glass side panel: two screws at the back hold it. Lay the glass flat on something soft. '
             "This board has its rear I/O shield built in, so no separate shield is needed; on older boards you press it into the case opening first."),
         how=[L("Korpusning shisha panelini bosing - u olinadi", 'Нажмите стеклянную панель - она снимется', 'Click the glass panel to take it off')],
         acts=['click:panel']),
    dict(id='stand', ic='🔩', req=['open'], t=L('Stoykalar', 'Стойки', 'Standoffs'),
         d=L("Latun stoykalar platani korpus devoridan ko'tarib turadi. Ko'p korpuslarda ular oldindan o'rnatilgan; ularning soni va joyi plata teshiklariga mos "
             "kelishini tekshiring. Plata ostida ortiqcha stoyka qolsa, u platani qisqa tutashtiradi.",
             'Латунные стойки поднимают плату над стенкой корпуса. Во многих корпусах они уже стоят; проверьте, что их число и места совпадают '
             'с отверстиями платы. Лишняя стойка под платой замкнёт её.',
             'Brass standoffs hold the board off the case wall. Many cases come with them fitted; check that their number and places match the '
             'holes in the board. A stray standoff under the board will short it.'),
         how=[L("Stoykalarni korpusning plata devoriga sudrang", 'Перетащите стойки на стенку корпуса под плату', 'Drag the standoffs onto the board wall of the case')],
         acts=['place:stand@tray']),
    dict(id='psu', ic='⚡', req=['open'], t=L("Blok pitaniyani o'rnatish", 'Установка блока питания', 'Install the power supply'),
         d=L("BP ni korpusning pastki orqa bo'limiga ventilyatorini pastga (chang filtri tomonga) qaratib qo'ying va orqadan 4 vint bilan mahkamlang. "
             "Modulli BP da faqat kerakli kabellarni ulang: 24-pin, 8-pin CPU va 12V-2x6.",
             'Поставьте БП в нижний задний отсек вентилятором вниз (к пылевому фильтру) и закрепите 4 винтами сзади. '
             'У модульного БП подключите только нужные кабели: 24-pin, 8-pin CPU и 12V-2x6.',
             'Put the PSU in the bottom rear bay with its fan down (towards the dust filter) and fix it with 4 screws at the back. '
             'On a modular PSU plug in only the cables you need: 24-pin, 8-pin CPU and 12V-2x6.'),
         how=[L("1. BP ni korpusning pastki bo'limiga sudrang", '1. Перетащите БП в нижний отсек корпуса', '1. Drag the PSU into the bottom bay of the case'),
              L("2. Orqadagi vintlarni bosing", '2. Нажмите винты сзади', '2. Click the screws at the back')],
         acts=['place:psu@bay', 'click:psuscrew']),
    dict(id='mb', ic='🧩', req=['stand', 'cpu', 'ram', 'ssd', 'cool'], t=L("Platani korpusga o'rnatish", 'Установка платы в корпус', 'Mount the board in the case'),
         d=L("Plata protsessor, xotira, SSD va kuler bilan tayyor bo'lgach, uni qiya holda korpusga tushiring: orqa portlar korpus oynasiga kirsin, "
             "teshiklar stoykalarga to'g'ri kelsin. Keyin 9 ta vintni burang: avval qarama-qarshi burchaklarni, oxirida hammasini.",
             'Когда на плате стоят процессор, память, SSD и кулер, опустите её в корпус под наклоном: задние порты входят в окно корпуса, '
             'отверстия совпадают со стойками. Затем закрутите 9 винтов: сначала противоположные углы, в конце все.',
             'Once the board carries the processor, memory, SSD and cooler, lower it into the case at an angle: the rear ports go into the case opening '
             'and the holes line up with the standoffs. Then drive the 9 screws: opposite corners first, then all of them.'),
         how=[L("1. Ona platani korpusga sudrang", '1. Перетащите плату в корпус', '1. Drag the motherboard into the case'),
              L("2. Plata vintlarini bosing", '2. Нажмите винты платы', '2. Click the board screws')],
         acts=['place:mb@case', 'click:mbscrew']),
    dict(id='pwr', ic='🔋', req=['mb', 'psu'], t=L('Quvvat kabellari', 'Кабели питания', 'Power cables'),
         d=L("Kabellarni korpus devorining orqasidan, rezina teshiklar orqali o'tkazing. 24-pin plataning o'ng chetiga, 8-pin (4+4) CPU yuqori chap burchakka: "
             "ikkalasi ham ilgagi chertguncha kiritiladi. 8-pin CPU ni 8-pin PCIe bilan adashtirmang: ular o'xshaydi, lekin mos emas.",
             'Проведите кабели за стенкой корпуса, через резиновые отверстия. 24-pin - к правому краю платы, 8-pin (4+4) CPU - в верхний левый угол: '
             'оба вставляются до щелчка защёлки. Не путайте 8-pin CPU с 8-pin PCIe: они похожи, но несовместимы.',
             'Route the cables behind the case wall, through the rubber grommets. The 24-pin goes to the right edge of the board, the 8-pin (4+4) CPU to the top left corner: '
             'both go in until the latch clicks. Do not mix up 8-pin CPU and 8-pin PCIe plugs: they look alike but do not match.'),
         how=[L("1. 24-pin kabelni plataning o'ng chetiga sudrang", '1. Перетащите 24-pin на правый край платы', '1. Drag the 24-pin onto the right edge of the board'),
              L("2. 8-pin CPU kabelni yuqori chap burchakka sudrang", '2. Перетащите 8-pin CPU в верхний левый угол', '2. Drag the 8-pin CPU onto the top left corner')],
         acts=['place:c24@atx24', 'place:c8@eps']),
    dict(id='front', ic='🎛️', req=['mb'], t=L('Old panel simlari', 'Провода передней панели', 'Front panel wires'),
         d=L("Korpusning old panelidagi tugmalar, chiroqlar, USB va audio uyalari plataning pastki chetidagi raz'yomlarga ulanadi. F_PANEL simlari eng mayda: "
             "har birining + va - tomoni bor, qaysi ignaga borishi plata qo'llanmasida. Ko'pchilik birinchi yig'ishda aynan shu yerda qiynaladi.",
             'Кнопки, индикаторы, USB и аудиогнёзда передней панели подключаются к разъёмам у нижнего края платы. Провода F_PANEL самые мелкие: '
             'у каждого есть + и -, куда какой идёт - в инструкции к плате. Многие на первой сборке мучаются именно здесь.',
             'The buttons, lights, USB and audio jacks on the front of the case plug into headers along the bottom edge of the board. The F_PANEL wires are the smallest: '
             'each has a + and a - side, and the board manual shows which pins they go on. Many first-time builders get stuck right here.'),
         how=[L("1. F_PANEL simlarini pastki o'ng burchakka sudrang", '1. Провода F_PANEL - в нижний правый угол', '1. Drag the F_PANEL wires onto the bottom right corner'),
              L("2. USB 3 kabelini o'ng chetdagi ko'k raz'yomga sudrang", '2. Кабель USB 3 - в синий разъём на правом краю', '2. Drag the USB 3 cable onto the blue header on the right edge'),
              L("3. USB-C kabelini o'ng chetdagi kichik raz'yomga sudrang", '3. Кабель USB-C - в маленький разъём на правом краю', '3. Drag the USB-C cable onto the small header on the right edge'),
              L("4. Audio kabelini pastki chap burchakka (HD_AUDIO) sudrang", '4. Аудиокабель - в нижний левый угол (HD_AUDIO)', '4. Drag the audio cable onto the bottom left corner (HD_AUDIO)')],
         acts=['place:cfp@fpanel', 'place:cusb@usb3', 'place:cusbc@usbc', 'place:caud@hdaudio']),
    dict(id='fans', ic='💨', req=['mb'], t=L('Korpus ventilyatorlari', 'Вентиляторы корпуса', 'Case fans'),
         d=L("Korpus ventilyatorlari havo oqimini hosil qiladi: oldingilari sovuq havoni tortadi, orqadagisi issiq havoni chiqaradi. Ularning kabelini "
             "plataning SYS_FAN raz'yomiga ulang (bir nechta ventilyator bo'lsa, bo'lgich kabel yoki har biri o'z raz'yomiga).",
             'Вентиляторы корпуса создают поток воздуха: передние втягивают холодный, задний выдувает горячий. Подключите их кабель '
             'к разъёму SYS_FAN на плате (если вентиляторов несколько - через разветвитель или каждый в свой разъём).',
             'The case fans make the airflow: the front ones pull cool air in, the rear one pushes hot air out. Plug their cable into the SYS_FAN header '
             'on the board (several fans: a splitter, or each into its own header).'),
         how=[L("Ventilyator kabelini plataning pastidagi SYS_FAN ga sudrang", 'Перетащите кабель вентиляторов на SYS_FAN внизу платы', 'Drag the fan cable onto SYS_FAN at the bottom of the board')],
         acts=['place:csys@sysfan']),
    dict(id='gpu', ic='🎮', req=['mb'], t=L("Videokartani o'rnatish", 'Установка видеокарты', 'Install the graphics card'),
         d=L("Yuqori PCIe x16 slot qarshisidagi ikkita qopqoqni oling (bu karta 2 slot qalinlikda). Slot uchidagi qulfni oching, videokartani slotga "
             "chertguncha bosing va plankasini vint bilan korpusga mahkamlang. Ventilyatorlari pastga qaraydi.",
             'Снимите две заглушки напротив верхнего слота PCIe x16 (эта карта толщиной в 2 слота). Откройте защёлку слота, вставьте видеокарту '
             'до щелчка и прикрутите её планку к корпусу. Вентиляторы смотрят вниз.',
             'Take off the two covers opposite the top PCIe x16 slot (this card is 2 slots thick). Open the slot latch, push the card in until it clicks '
             'and screw its bracket to the case. Its fans face down.'),
         how=[L("1. Korpus orqasidagi 2 qopqoqni bosing", '1. Нажмите 2 заглушки сзади корпуса', '1. Click the 2 slot covers at the back of the case'),
              L("2. Videokartani YUQORI PCIe slotga sudrang", '2. Перетащите видеокарту на ВЕРХНИЙ слот PCIe', '2. Drag the card onto the TOP PCIe slot'),
              L("3. Planka vintini bosing", '3. Нажмите винт планки', '3. Click the bracket screw')],
         acts=['click:cover0', 'click:cover1', 'place:gpu@pcie1', 'click:gpuscrew']),
    dict(id='gpupwr', ic='⚡', req=['gpu', 'psu'], t=L('Videokarta quvvati', 'Питание видеокарты', 'Graphics power'),
         d=L("12V-2x6 (16-pin) kabelni videokartaning ustki chetiga oxirigacha, ilgagi chertguncha kiriting. Chala kiritilgan raz'yom qizib, erishi mumkin; "
             "kabelni raz'yom yonida keskin bukmang.",
             'Вставьте кабель 12V-2x6 (16-pin) в верхний край видеокарты до конца, до щелчка защёлки. Вставленный не до конца разъём может нагреться и оплавиться; '
             'не сгибайте кабель резко у самого разъёма.',
             'Push the 12V-2x6 (16-pin) cable into the top edge of the card all the way, until the latch clicks. A half-seated plug can heat up and melt; '
             "don't bend the cable sharply right at the plug."),
         how=[L("Kabelni videokartaning quvvat raz'yomiga sudrang", 'Перетащите кабель на разъём питания видеокарты', "Drag the cable onto the card's power socket")],
         acts=['place:cg@gpupwr']),
    dict(id='tidy', ic='🧷', req=['pwr', 'front', 'fans', 'gpupwr'], t=L('Kabellarni tartiblash', 'Укладка кабелей', 'Cable management'),
         d=L("Ortiqcha kabellarni korpus devorining orqasiga yig'ib, xomut yoki lipuchka bilan bog'lang. Tartibli kabellar havo oqimini to'smaydi, "
             "qismlarni almashtirish oson bo'ladi va ko'rinishi chiroyli.",
             'Соберите лишние кабели за стенкой корпуса и стяните стяжками или липучками. Уложенные кабели не мешают потоку воздуха, '
             'детали легче менять, и выглядит аккуратно.',
             'Gather the spare cable behind the case wall and tie it with cable ties or Velcro straps. Tidy cables do not block the airflow, '
             'parts are easier to swap, and it looks neat.'),
         how=[L("Kabellar ustidagi xomut belgisini bosing", 'Нажмите значок стяжки на кабелях', 'Click the cable tie mark on the cables')],
         acts=['click:tidy']),
    dict(id='close', ic='🪟', req=['tidy'], t=L('Korpusni yopish', 'Закрыть корпус', 'Close the case'),
         d=L("Ichkarida bo'sh vint yoki asbob qolmaganini tekshiring, keyin shisha panelni qaytarib qo'ying va vintlarini qo'lda burang.",
             'Проверьте, что внутри не остались винты или инструмент, затем верните стеклянную панель и закрутите её винты рукой.',
             'Check that no loose screws or tools are left inside, then put the glass panel back and turn its screws by hand.'),
         how=[L("Shishani korpusning ochiq tomoniga sudrang", 'Перетащите стекло на открытую сторону корпуса', 'Drag the glass onto the open side of the case')],
         acts=['place:glass@side']),
    dict(id='boot', ic='🖥️', req=['close'], t=L('Birinchi yoqish', 'Первое включение', 'First power-on'),
         d=L("Monitor kabelini videokartaga ulang (plataning orqasidagi HDMI ga emas!). Tarmoq kabelini BP ga ulang, BP tugmasini I holatiga o'tkazing va "
             "korpusdagi yoqish tugmasini bosing: plata POST tekshiruvini o'tkazadi (protsessor, xotira, videokarta, disk).",
             'Подключите кабель монитора к видеокарте (не к HDMI на задней панели платы!). Подключите сетевой кабель к БП, переведите тумблер БП в I и '
             'нажмите кнопку на корпусе: плата проведёт проверку POST (процессор, память, видеокарта, диск).',
             'Plug the monitor cable into the graphics card (not the HDMI on the back of the board!). Plug the mains cable into the PSU, flip the PSU switch to I and '
             'press the case power button: the board runs its POST check (processor, memory, graphics card, disk).'),
         how=[L("1. Tarmoq kabelini BP ning orqasiga sudrang", '1. Перетащите сетевой кабель на заднюю часть БП', '1. Drag the mains cable onto the back of the PSU'),
              L("2. BP tugmasini bosing (I)", '2. Нажмите тумблер БП (I)', '2. Click the PSU switch (I)'),
              L("3. Korpusning yoqish tugmasini bosing", '3. Нажмите кнопку включения', '3. Press the case power button')],
         acts=['place:ac@inlet', 'click:psusw', 'click:power']),
    dict(id='bios', ic='⚙️', req=['boot'], t=L('BIOS sozlamalari', 'Настройки BIOS', 'BIOS settings'),
         d=L("Yoqilganda Delete tugmasini bosib BIOS ga kiring. Tekshiring: protsessor, 32 GB xotira, SSD va videokarta ko'rinadimi; protsessor harorati 30-45 °C atrofida. "
             "Xotira uchun XMP profilini yoqing: busiz u o'z tezligidan (6000 MT/s) pastroq standart tezlikda ishlaydi. Keyin USB fleshkadan Windows ni o'rnating.",
             'При включении нажмите Delete и войдите в BIOS. Проверьте: видны ли процессор, 32 ГБ памяти, SSD и видеокарта; температура процессора около 30-45 °C. '
             'Включите профиль XMP для памяти: без него она работает на более низкой стандартной скорости, а не на своих 6000 MT/s. Затем установите Windows с флешки.',
             'Press Delete at power-on to enter the BIOS. Check that the processor, 32 GB of memory, the SSD and the graphics card show up, and that the processor sits around 30-45 °C. '
             'Turn on the XMP profile for the memory: without it, it runs at a lower default speed instead of its 6000 MT/s. Then install Windows from a USB stick.'),
         how=[L("Tizim jurnalida BIOS hisobotini o'qing", 'Прочитайте отчёт BIOS в системном журнале', 'Read the BIOS report in the system log'),
              L("XMP yoqilmasa, xotira sekinroq ishlaydi", 'Без XMP память работает медленнее', 'Without XMP the memory runs slower')],
         acts=['look']),
]

# what the test checks when the student presses Complete (ok text, wrong text)
CHECKS = [
    dict(id='cpu', ok=L("Protsessor sokketda va qotirilgan", 'Процессор в сокете и зафиксирован', 'The processor is in the socket and locked'),
         bad=L("Protsessor yo'q yoki richag tushirilmagan", 'Нет процессора или рычаг не опущен', 'No processor, or the lever is not down')),
    dict(id='lever', ok=L("Protsessor richag ko'tarilgandan keyin qo'yildi", 'Процессор поставлен после подъёма рычага', 'The processor went in after the lever was lifted'),
         bad=L("Protsessor richag yopiq holda qo'yildi - sokket kontaktlari egilishi mumkin", 'Процессор поставлен при закрытом рычаге - контакты сокета могут погнуться', 'The processor went in with the lever closed - the socket pins can bend')),
    dict(id='ram', ok=L("RAM A2 va B2 da: ikki kanal", 'RAM в A2 и B2: два канала', 'RAM in A2 and B2: dual channel'),
         bad=L("RAM A2 va B2 da emas: xotira bitta kanalda sekin ishlaydi yoki yo'q", 'RAM не в A2 и B2: память в одном канале медленнее или её нет', 'RAM is not in A2 and B2: it runs slower in one channel, or is missing')),
    dict(id='ssd', ok=L("SSD M.2 slotida", 'SSD в слоте M.2', 'The SSD is in the M.2 slot'), bad=L("SSD yo'q: Windows o'rnatiladigan joy yo'q", 'Нет SSD: некуда установить Windows', 'No SSD: nowhere to install Windows')),
    dict(id='stand', ok=L("Plata stoykalar ustida", 'Плата на стойках', 'The board sits on standoffs'), bad=L("Stoykalarsiz plata korpusga tegadi - qisqa tutashuv", 'Без стоек плата касается корпуса - короткое замыкание', 'Without standoffs the board touches the case - a short circuit')),
    dict(id='mb', ok=L("Plata korpusga o'rnatilgan", 'Плата установлена в корпус', 'The board is mounted in the case'), bad=L("Plata korpusda emas", 'Плата не в корпусе', 'The board is not in the case')),
    dict(id='paste', ok=L("Kulerdan oldin termopasta surtilgan", 'Термопаста нанесена до кулера', 'Paste went on before the cooler'), bad=L("Termopasta yo'q yoki kulerdan keyin: protsessor qiziydi", 'Нет термопасты или нанесена после кулера: процессор перегреется', 'No paste, or it came after the cooler: the processor will overheat')),
    dict(id='cool', ok=L("Kuler o'rnatilgan", 'Кулер установлен', 'The cooler is fitted'), bad=L("Kuler yo'q: protsessor bir necha soniyada qiziydi", 'Нет кулера: процессор перегреется за секунды', 'No cooler: the processor overheats in seconds')),
    dict(id='cfan', ok=L("Kuler CPU_FAN ga ulangan", 'Кулер подключён к CPU_FAN', 'The cooler is plugged into CPU_FAN'), bad=L("CPU_FAN ulanmagan: \"CPU fan error\"", 'CPU_FAN не подключён: «CPU fan error»', 'CPU_FAN not connected: "CPU fan error"')),
    dict(id='psu', ok=L("BP joyida", 'БП на месте', 'The PSU is in place'), bad=L("BP yo'q: hech narsa yonmaydi", 'Нет БП: ничего не включится', 'No PSU: nothing can turn on')),
    dict(id='gpu', ok=L("Videokarta yuqori PCIe x16 slotida", 'Видеокарта в верхнем слоте PCIe x16', 'The graphics card is in the top PCIe x16 slot'),
         bad=L("Videokarta yo'q yoki pastki slotda (u x4 tezlikda ishlaydi)", 'Видеокарты нет или она в нижнем слоте (там x4)', 'No graphics card, or it is in the lower slot (which runs at x4)')),
    dict(id='covers', ok=L("Slot qopqoqlari olingan", 'Заглушки слотов сняты', 'The slot covers were removed'), bad=L("Qopqoqlar olinmagan: videokarta planka joyiga tushmaydi", 'Заглушки не сняты: планка видеокарты не встанет', 'Covers left on: the card bracket cannot sit')),
    dict(id='c24', ok=L("24-pin ulangan", '24-pin подключён', '24-pin connected'), bad=L("24-pin yo'q: plataga quvvat kelmaydi", 'Нет 24-pin: на плату не идёт питание', 'No 24-pin: no power to the board')),
    dict(id='c8', ok=L("8-pin CPU ulangan", '8-pin CPU подключён', '8-pin CPU connected'), bad=L("8-pin yo'q: protsessor ishga tushmaydi", 'Нет 8-pin: процессор не запустится', 'No 8-pin: the processor will not start')),
    dict(id='cg', ok=L("Videokarta kabeli ulangan", 'Кабель видеокарты подключён', 'Graphics cable connected'), bad=L("Videokartaga quvvat yo'q: ekranda tasvir bo'lmaydi", 'Нет питания видеокарты: не будет изображения', 'No power to the card: no picture')),
    dict(id='cfp', ok=L("Old panel kabellari ulangan", 'Кабели передней панели подключены', 'Front panel cables connected'), bad=L("Old panel ulanmagan: yoqish tugmasi ishlamaydi", 'Передняя панель не подключена: кнопка не работает', 'Front panel not connected: the power button does nothing')),
    dict(id='glass', ok=L("Korpus yopilgan", 'Корпус закрыт', 'The case is closed'), bad=L("Yon panel qo'yilmagan", 'Боковая панель не установлена', 'The side panel is not on')),
    dict(id='ac', ok=L("Tarmoq kabeli ulangan va BP yoqilgan", 'Сетевой кабель подключён, БП включён', 'Mains cable in and the PSU switched on'), bad=L("Tarmoq kabeli yoki BP tugmasi (I) yo'q", 'Нет сетевого кабеля или тумблер БП не в I', 'No mains cable, or the PSU switch is not on I')),
    dict(id='mount', ok=L("Kuler mahkamlagichi o'rnatilgan", 'Крепление кулера установлено', 'The cooler mount is fitted'), bad=L("Mahkamlagichsiz kuler protsessorga bosilmaydi", 'Без крепления кулер не прижат к процессору', 'Without its mount the cooler does not press on the processor')),
    dict(id='m2screw', ok=L("SSD vint bilan mahkamlangan", 'SSD закреплён винтом', 'The SSD is screwed down'), bad=L("SSD vintsiz: u ko'tarilib, raz'yomdan chiqishi mumkin", 'SSD без винта: может подняться и выйти из разъёма', 'The SSD has no screw: it can lift out of its socket')),
    dict(id='psuscrew', ok=L("BP vintlab qo'yilgan", 'БП прикручен', 'The PSU is screwed in'), bad=L("BP vintlanmagan", 'БП не прикручен', 'The PSU is not screwed in')),
    dict(id='mbscrew', ok=L("Plata vintlab qo'yilgan", 'Плата прикручена', 'The board is screwed down'), bad=L("Plata vintlanmagan: videokarta og'irligidan egiladi", 'Плата не прикручена: прогнётся под весом видеокарты', 'The board is not screwed down: it will bend under the card')),
    dict(id='gpuscrew', ok=L("Videokarta plankasi vintlangan", 'Планка видеокарты прикручена', 'The card bracket is screwed in'), bad=L("Videokarta vintlanmagan: u slotdan chiqib ketishi mumkin", 'Видеокарта не прикручена: может выйти из слота', 'The card is not screwed in: it can work loose from the slot')),
    dict(id='cusb', ok=L("Old USB 3 ulangan", 'Передние USB 3 подключены', 'Front USB 3 connected'), bad=L("Old USB uyalari ishlamaydi", 'Передние USB не работают', 'The front USB ports do not work')),
    dict(id='cusbc', ok=L("Old USB-C ulangan", 'Передний USB-C подключён', 'Front USB-C connected'), bad=L("Old USB-C ishlamaydi", 'Передний USB-C не работает', 'The front USB-C port does not work')),
    dict(id='caud', ok=L("Old audio ulangan", 'Передний звук подключён', 'Front audio connected'), bad=L("Old naushnik uyasi jim", 'Переднее гнездо наушников молчит', 'The front headphone jack is silent')),
    dict(id='csys', ok=L("Korpus ventilyatorlari ulangan", 'Вентиляторы корпуса подключены', 'Case fans connected'), bad=L("Korpus ventilyatorlari aylanmaydi: ichkari qiziydi", 'Вентиляторы корпуса не крутятся: внутри будет жарко', 'The case fans do not spin: the inside heats up')),
    dict(id='tidy', ok=L("Kabellar tartiblangan", 'Кабели уложены', 'Cables tidied'), bad=L("Kabellar sochilgan: havo oqimini to'sadi", 'Кабели болтаются: мешают потоку воздуха', 'The cables hang loose and block the airflow')),
]

UI = dict(
    title=L("Kompyuter yig'ish", 'Сборка компьютера', 'Build a PC'),
    sub=L("Kompyuter savodxonligi", 'Компьютерная грамотность', 'Computer literacy'),
    m_explore=L("O'rganish", 'Изучение', 'Explore'), m_learn=L('Dars', 'Урок', 'Lesson'), m_test=L('Test', 'Тест', 'Test'),
    parts=L('Qismlar', 'Детали', 'Parts'), total=L('Jami', 'Итого', 'Total'), free=L('bepul / birga', 'в комплекте', 'included'),
    launch=L("chiqish narxi", 'цена на старте', 'launch price'), approx=L('taxminiy narx', 'примерная цена', 'approximate price'),
    pnote=L("Narxlar AQSh dollarida. Toshkent do'konlarida narx boshqacha bo'ladi.", 'Цены в долларах США. В магазинах Ташкента цены другие.', 'Prices in US dollars. Shop prices in Tashkent differ.'),
    what=L("Nima qiladi", 'Что делает', 'What it does'), specs=L('Xususiyatlari', 'Характеристики', 'Specs'),
    zoom=L("Yaqinlashtirish", 'Приблизить', 'Zoom to it'), log=L('Tizim jurnali', 'Системный журнал', 'System log'),
    steps=L('Darslar', 'Уроки', 'Lessons'), how=L("Qayerga va qanday", 'Куда и как', 'Where and how'),
    next=L('Keyingisi', 'Далее', 'Next'), done=L('Bajarildi', 'Готово', 'Done'), reset=L('Qaytadan', 'Заново', 'Start over'),
    pick=L("Ro'yxatdan qismni tanlang, keyin uni sahnada joyiga bosing (yoki sudrab olib boring).", 'Выберите деталь в списке, затем нажмите её место в сцене (или перетащите).', 'Pick a part in the list, then click its place in the scene (or drag it there).'),
    holding=L('Qo\'lingizda', 'В руке', 'Holding'), wrongspot=L("Bu yerga emas", 'Не сюда', 'Not here'),
    complete=L('Yakunlash', 'Завершить', 'Complete'), result=L('Natija', 'Результат', 'Result'),
    tintro=L("Test: kompyuterni o'zingiz yig'ing. Yordam yo'q; xato qilsangiz ham davom eting. Tugatgach \"Yakunlash\" ni bosing.",
             'Тест: соберите компьютер сами. Подсказок нет; ошиблись - продолжайте. В конце нажмите «Завершить».',
             'Test: build the computer yourself. There are no hints; if you make a mistake, carry on. When you finish, press Complete.'),
    eintro=L("Yig'ilgan kompyuter. Istalgan qismni bosing: u nima qiladi, qancha turadi.", 'Собранный компьютер. Нажмите любую деталь: что она делает и сколько стоит.', 'An assembled computer. Click any part to see what it does and what it costs.'),
    used=L("Hamma qismlar ishlatildi", 'Все детали использованы', 'All parts used'),
    lever=L('Sokket richagi', 'Рычаг сокета', 'Socket lever'), cover=L('Slot qopqog\'i', 'Заглушка слота', 'Slot cover'),
    psusw=L('BP tugmasi (I/O)', 'Тумблер БП (I/O)', 'PSU switch (I/O)'), power=L('Yoqish tugmasi', 'Кнопка включения', 'Power button'),
    again=L("Yana urinish", 'Ещё раз', 'Try again'), score=L("To'g'ri", 'Верно', 'Correct'), boot=L('Kompyuter ishga tushdi!', 'Компьютер запустился!', 'The computer started!'),
    noboot=L("Kompyuter ishga tushmadi", 'Компьютер не запустился', 'The computer did not start'),
    sources=L("Manbalar: ishlab chiqaruvchilarning rasmiy e'lonlari (Intel, NVIDIA, Crucial, Corsair, Noctua); RAM narxi: 2026-yil dekabr do'kon narxlari (Tom's Hardware). Taxminiy narxlarni o'qituvchi tekshirsin.",
              'Источники: официальные анонсы производителей (Intel, NVIDIA, Crucial, Corsair, Noctua); цена RAM: магазины, декабрь 2026 (Tom\'s Hardware). Примерные цены пусть проверит преподаватель.',
              'Sources: the makers\' official announcements (Intel, NVIDIA, Crucial, Corsair, Noctua); RAM price: shop prices, December 2026 (Tom\'s Hardware). The teacher should check the approximate prices.'),
    hints=L("Maslahatlar", 'Подсказки', 'Hints'), xray=L("Ichini ko'rish", 'Заглянуть внутрь', 'See inside'),
    locked=L("Bu bosqich hali yopiq", 'Этот шаг пока закрыт', 'This step is still locked'),
    needfirst=L("Avval bu bosqichlarni bajaring:", 'Сначала выполните эти шаги:', 'Do these steps first:'),
    ok=L('Tushunarli', 'Понятно', 'Got it'), close=L('Yopish', 'Закрыть', 'Close'),
    restart=L("Darsni boshidan", 'Урок заново', 'Restart the lesson'), steps2=L('Bosqichlar', 'Шаги', 'Steps'),
    drag=L("Qismni pastdagi ro'yxatdan sudrab, sahnadagi joyiga olib boring. Tugma va vintlarni bosing.", 'Перетащите деталь из списка внизу на её место в сцене. Кнопки и винты нажимайте.', 'Drag a part from the list below onto its place in the scene. Click buttons and screws.'),
    hover=L("Istalgan qismga sichqonchani olib boring: u yonadi va nima ekanini aytadi.", 'Наведите на любую деталь: она подсветится и скажет, что это.', 'Point at any part: it lights up and says what it is.'),
    ehint=L("Yig'ilgan kompyuter. \"Ichini ko'rish\" ni bosing va istalgan qismga sichqonchani olib boring yoki bosing.", 'Собранный компьютер. Нажмите «Заглянуть внутрь» и наведите или нажмите на любую деталь.', 'The assembled computer. Press See inside, then point at or click any part.'),
    nodrag=L("Darsda qism sudrab qo'yiladi: uni sahnadagi joyiga olib boring.", 'На уроке деталь перетаскивают: отнесите её на место в сцене.', 'In the lesson you drag the part onto its place in the scene.'),
    notnow=L("Hozir boshqa ish kerak", 'Сейчас нужно другое', 'Something else is needed now'),
    screw=L('Vint', 'Винт', 'Screw'), tie=L('Xomut', 'Стяжка', 'Cable tie'), panel=L('Shisha panel', 'Стеклянная панель', 'Glass panel'),
    lpanel=L('Bosqichlar panelini yopish/ochish', 'Скрыть/показать панель шагов', 'Hide/show the steps panel'),
    rpanel=L("Ma'lumot panelini yopish/ochish", 'Скрыть/показать панель сведений', 'Hide/show the info panel'),
    progress=L("Bajarildi", 'Выполнено', 'Done'),
)

# the zones the scene offers, with their names (callouts and the log)
ZONES = dict(
    socket=L('Sokket LGA 1851', 'Сокет LGA 1851', 'LGA 1851 socket'), A1=L('Slot A1', 'Слот A1', 'Slot A1'), A2=L('Slot A2', 'Слот A2', 'Slot A2'), B1=L('Slot B1', 'Слот B1', 'Slot B1'), B2=L('Slot B2', 'Слот B2', 'Slot B2'),
    m2=L('M.2 slot', 'Слот M.2', 'M.2 slot'), pcie1=L('PCIe 5.0 x16 (yuqori)', 'PCIe 5.0 x16 (верхний)', 'PCIe 5.0 x16 (top)'), pcie2=L('PCIe x16 (pastki, x4)', 'PCIe x16 (нижний, x4)', 'PCIe x16 (lower, x4)'),
    atx24=L("24-pin raz'yom", 'Разъём 24-pin', '24-pin socket'), eps=L("8-pin CPU raz'yom", 'Разъём 8-pin CPU', '8-pin CPU socket'), fanhdr=L('CPU_FAN', 'CPU_FAN', 'CPU_FAN'),
    fpanel=L('Old panel (F_PANEL, USB, AUDIO)', 'Передняя панель (F_PANEL, USB, AUDIO)', 'Front panel (F_PANEL, USB, AUDIO)'),
    tray=L('Korpus devori', 'Стенка корпуса', 'Case wall'), case=L('Korpus', 'Корпус', 'Case'), bay=L("BP bo'limi", 'Отсек БП', 'PSU bay'),
    gpupwr=L("Videokarta quvvat raz'yomi", 'Разъём питания видеокарты', 'Graphics power socket'), side=L('Ochiq tomon', 'Открытая сторона', 'Open side'),
    inlet=L('BP tarmoq uyasi', 'Сетевое гнездо БП', 'PSU mains inlet'), cpu=L('Protsessor', 'Процессор', 'Processor'),
    m2screw=L('M.2 vinti', 'Винт M.2', 'M.2 screw'), psuscrew=L('BP vintlari', 'Винты БП', 'PSU screws'), mbscrew=L('Plata vintlari', 'Винты платы', 'Board screws'),
    gpuscrew=L('Videokarta plankasi vinti', 'Винт планки видеокарты', 'Card bracket screw'), usb3=L("USB 3 raz'yomi", 'Разъём USB 3', 'USB 3 header'),
    usbc=L("USB-C raz'yomi", 'Разъём USB-C', 'USB-C header'), hdaudio=L('HD_AUDIO', 'HD_AUDIO', 'HD_AUDIO'), sysfan=L('SYS_FAN', 'SYS_FAN', 'SYS_FAN'),
    panel=L('Shisha panel', 'Стеклянная панель', 'Glass panel'), tidy=L('Kabellar', 'Кабели', 'Cables'),
    lever=L('Sokket richagi', 'Рычаг сокета', 'Socket lever'), cover0=L("Slot qopqog'i 1", 'Заглушка слота 1', 'Slot cover 1'), cover1=L("Slot qopqog'i 2", 'Заглушка слота 2', 'Slot cover 2'),
    psusw=L('BP tugmasi (I/O)', 'Тумблер БП (I/O)', 'PSU switch (I/O)'), power=L('Yoqish tugmasi', 'Кнопка питания', 'Power button'),
)

# what each place on the board, the case and the parts is (hover shows the name, a click the text); the scene puts a coloured box on each
F = lambda n, d: dict(n=n, d=d)
FEAT = dict(
    socket=F(L('Sokket LGA 1851', 'Сокет LGA 1851', 'LGA 1851 socket'),
             L("Protsessor shu yerga qo'yiladi. Ichida 1851 ta prujinali kontakt bor; ular protsessor ostidagi oltin maydonchalarga tegadi. Kontaktlar juda nozik: "
               "ularga barmoq tegizmang, egilsa plata ishlamaydi.",
               'Сюда ставится процессор. Внутри 1851 пружинный контакт; они касаются золотых площадок под процессором. Контакты очень нежные: '
               'не трогайте их пальцами, погнутые контакты выводят плату из строя.',
               'The processor goes here. Inside are 1851 spring contacts that touch the gold pads under the processor. They are very delicate: '
               "don't touch them; bent contacts ruin the board.")),
    lever=F(L('Sokket richagi', 'Рычаг сокета', 'Socket lever'),
            L("Yuklovchi plastinkani ochib-yopadi va protsessorni kontaktlarga bir tekis bosib turadi.", 'Открывает и закрывает прижимную пластину и равномерно прижимает процессор к контактам.',
              'It opens and closes the load plate and presses the processor evenly onto the contacts.')),
    dimm=F(L('DDR5 xotira slotlari', 'Слоты памяти DDR5', 'DDR5 memory slots'),
           L("To'rtta uzun slot: A1, A2, B1, B2. Ikki planka bo'lsa, A2 va B2 ga qo'ying - ikki kanal. Har slotda kalit bor: DDR4 plankasi DDR5 slotga kirmaydi.",
             'Четыре длинных слота: A1, A2, B1, B2. Две планки ставьте в A2 и B2 - два канала. В каждом слоте ключ: планка DDR4 в слот DDR5 не войдёт.',
             'Four long slots: A1, A2, B1, B2. With two sticks use A2 and B2 for dual channel. Each slot is keyed: a DDR4 stick will not fit a DDR5 slot.')),
    pcie1=F(L('PCIe 5.0 x16 slot (yuqori)', 'Слот PCIe 5.0 x16 (верхний)', 'PCIe 5.0 x16 slot (top)'),
            L("Videokarta uchun asosiy slot: 16 ta liniya to'g'ridan-to'g'ri protsessorga boradi. Og'ir kartani ko'tarish uchun temir bilan mustahkamlangan.",
              'Главный слот для видеокарты: 16 линий идут прямо к процессору. Армирован металлом, чтобы держать тяжёлую карту.',
              'The main slot for the graphics card: its 16 lanes go straight to the processor. It is metal-reinforced to carry a heavy card.')),
    pcie2=F(L('PCIe x16 slot (pastki, x4)', 'Слот PCIe x16 (нижний, x4)', 'PCIe x16 slot (lower, x4)'),
            L("Shakli x16, lekin ichida faqat 4 liniya ishlaydi. Qo'shimcha kartalar uchun: tarmoq, video yozish, qo'shimcha M.2. Videokartani bu yerga qo'ymang.",
              'По форме x16, но внутри работают только 4 линии. Для дополнительных карт: сеть, захват видео, ещё M.2. Видеокарту сюда не ставьте.',
              'Shaped x16 but only 4 lanes work inside. For extra cards: network, video capture, more M.2. Do not put the graphics card here.')),
    m2=F(L('M.2 slot', 'Слот M.2', 'M.2 slot'),
         L("NVMe SSD uchun: disk to'g'ridan-to'g'ri plataga, kabelsiz ulanadi. Bu slot PCIe 5.0 x4, protsessorga ulangan. Oxiridagi vint diskni ushlab turadi.",
           'Для NVMe SSD: диск подключается прямо к плате, без кабелей. Этот слот PCIe 5.0 x4, подключён к процессору. Винт в конце держит диск.',
           'For an NVMe SSD: the drive plugs straight into the board with no cables. This slot is PCIe 5.0 x4, wired to the processor. The screw at its end holds the drive.')),
    atx24=F(L("24-pin ATX raz'yomi", 'Разъём 24-pin ATX', '24-pin ATX socket'),
            L("Plataning asosiy quvvati: 12 V, 5 V va 3,3 V. BP ning eng keng kabeli shu yerga kiradi.", 'Основное питание платы: 12 В, 5 В и 3,3 В. Сюда входит самый широкий кабель БП.',
              'The main power of the board: 12 V, 5 V and 3.3 V. The widest PSU cable goes here.')),
    eps=F(L("8-pin CPU raz'yomi (EPS12V)", 'Разъём 8-pin CPU (EPS12V)', '8-pin CPU socket (EPS12V)'),
          L("Protsessorning alohida 12 V quvvati. Usiz kompyuter yoqilmaydi. Kuchli platalarda ikkitasi bo'ladi.", 'Отдельное питание 12 В для процессора. Без него компьютер не запустится. На мощных платах их два.',
            'Separate 12 V power for the processor. Without it the computer will not start. Strong boards have two.')),
    fanhdr=F(L("CPU_FAN raz'yomi", 'Разъём CPU_FAN', 'CPU_FAN header'),
             L("Protsessor kulerining 4-pin raz'yomi. Plata ventilyator aylanishini kuzatadi: u ulanmasa, \"CPU fan error\" deb ogohlantiradi.",
               '4-pin разъём кулера процессора. Плата следит за оборотами: если он не подключён, будет предупреждение «CPU fan error».',
               'The 4-pin header for the CPU cooler. The board watches its speed and warns "CPU fan error" if it is not connected.')),
    sysfan=F(L("SYS_FAN raz'yomi", 'Разъём SYS_FAN', 'SYS_FAN header'),
             L("Korpus ventilyatorlari uchun 4-pin raz'yom. Plata ularning tezligini harorat bo'yicha o'zgartiradi.", '4-pin разъём для вентиляторов корпуса. Плата меняет их скорость по температуре.',
               'A 4-pin header for the case fans. The board sets their speed by temperature.')),
    fpanel=F(L("F_PANEL raz'yomi", 'Разъём F_PANEL', 'F_PANEL header'),
             L("Korpus tugmalari va chiroqlari uchun: POWER SW (yoqish), RESET SW (qayta yuklash), HDD LED (disk chirog'i), POWER LED. Ignalar yonida yozuvlar bor.",
               'Для кнопок и индикаторов корпуса: POWER SW (включение), RESET SW (перезагрузка), HDD LED (индикатор диска), POWER LED. Рядом со штырьками есть подписи.',
               'For the case buttons and lights: POWER SW, RESET SW, HDD LED and POWER LED. The pins are labelled on the board.')),
    usb3=F(L("USB 3 raz'yomi (19-pin)", 'Разъём USB 3 (19-pin)', 'USB 3 header (19-pin)'),
           L("Korpusning old USB-A uyalari uchun. Keng, ikki qatorli, ko'k plastikli raz'yom.", 'Для передних портов USB-A корпуса. Широкий двухрядный разъём, обычно синий.',
             "For the case's front USB-A ports. A wide two-row header, usually blue.")),
    usbc=F(L("Old USB-C raz'yomi", 'Разъём фронтального USB-C', 'Front USB-C header'),
           L("Korpusdagi USB-C uyasi uchun kichik raz'yom (USB 3.2 Gen 2, 10 Gbit/s).", 'Маленький разъём для порта USB-C корпуса (USB 3.2 Gen 2, 10 Гбит/с).',
             "A small header for the case's USB-C port (USB 3.2 Gen 2, 10 Gbit/s).")),
    hdaudio=F(L("HD_AUDIO raz'yomi", 'Разъём HD_AUDIO', 'HD_AUDIO header'),
              L("Korpusdagi naushnik va mikrofon uyalari uchun 9-pin raz'yom. Odatda plataning pastki chap burchagida, ovoz chipi yonida.",
                '9-pin разъём для гнёзд наушников и микрофона корпуса. Обычно в нижнем левом углу платы, рядом со звуковым чипом.',
                "A 9-pin header for the case's headphone and microphone jacks, usually in the bottom left corner near the audio chip.")),
    usb2=F(L("USB 2.0 raz'yomi", 'Разъём USB 2.0', 'USB 2.0 header'),
           L("9-pin raz'yom: RGB boshqaruvchilar, kartridzer yoki suyuq kuler pompasi kabi ichki qurilmalar uchun.", '9-pin разъём для внутренних устройств: контроллеров RGB, кардридеров, помп водяного охлаждения.',
             'A 9-pin header for internal devices: RGB controllers, card readers, liquid cooler pumps.')),
    sata=F(L('SATA portlari', 'Порты SATA', 'SATA ports'),
           L("2,5 va 3,5 dyuymli disklar (SSD va HDD) uchun. Bunday diskka ikki kabel kerak: SATA ma'lumot kabeli plataga va SATA quvvat kabeli BP ga. "
             "Bu yig'ishda ishlatilmaydi: M.2 SSD tezroq.",
             'Для дисков 2,5 и 3,5 дюйма (SSD и HDD). Такому диску нужны два кабеля: SATA-данные к плате и SATA-питание от БП. '
             'В этой сборке не используются: M.2 SSD быстрее.',
             'For 2.5 and 3.5 inch drives (SSDs and hard disks). Such a drive needs two cables: SATA data to the board and SATA power from the PSU. '
             'Not used in this build: the M.2 SSD is faster.')),
    vrm=F(L('VRM va radiatorlar', 'VRM и радиаторы', 'VRM and heatsinks'),
          L("Kuchlanish regulyatorlari 12 V ni protsessor uchun taxminan 1-1,4 V ga tushiradi. Ular qiziydi, shuning uchun ustida temir radiatorlar bor.",
            'Регуляторы напряжения понижают 12 В примерно до 1-1,4 В для процессора. Они греются, поэтому сверху металлические радиаторы.',
            'The voltage regulators turn 12 V into about 1-1.4 V for the processor. They get hot, so metal heatsinks sit on top.')),
    chipset=F(L('Chipset (Z890)', 'Чипсет (Z890)', 'Chipset (Z890)'),
              L("Radiator ostidagi chip: qo'shimcha USB, SATA, M.2 va tarmoq liniyalarini beradi va protsessor bilan DMI kanali orqali bog'lanadi.",
                'Чип под радиатором: даёт дополнительные линии USB, SATA, M.2 и сети и связан с процессором каналом DMI.',
                'The chip under the heatsink: it adds USB, SATA, M.2 and network lanes and talks to the processor over the DMI link.')),
    cmos=F(L('CMOS batareyasi (CR2032)', 'Батарейка CMOS (CR2032)', 'CMOS battery (CR2032)'),
           L("Kompyuter o'chiq bo'lsa ham BIOS sozlamalari va soatni saqlaydi. U tugasa, sana har safar adashadi.", 'Хранит настройки BIOS и часы, когда компьютер выключен. Когда она садится, дата сбивается.',
             'It keeps the BIOS settings and the clock while the computer is off. When it runs down, the date resets.')),
    io_wifi=F(L('Wi-Fi antenna uyalari', 'Разъёмы антенн Wi-Fi', 'Wi-Fi antenna sockets'),
              L("Simsiz internet va Bluetooth uchun antennalar shu ikki uyaga buraladi.", 'Сюда прикручиваются антенны беспроводного интернета и Bluetooth.',
                'The antennas for wireless internet and Bluetooth screw onto these two sockets.')),
    io_video=F(L('HDMI va DisplayPort (orqa)', 'HDMI и DisplayPort (сзади)', 'HDMI and DisplayPort (rear)'),
               L("Protsessorning o'rnatilgan grafikasi uchun. Videokarta bo'lsa, monitorni videokartaga ulang, bu yerga emas: aks holda tasvir bo'lmasligi mumkin.",
                 'Для встроенной графики процессора. Если есть видеокарта, подключайте монитор к ней, а не сюда: иначе изображения может не быть.',
                 "For the processor's built-in graphics. With a graphics card, plug the monitor into the card, not here, or you may get no picture.")),
    io_usb=F(L('Orqa USB va tarmoq (LAN)', 'Задние USB и сеть (LAN)', 'Rear USB and network (LAN)'),
             L("Klaviatura, sichqoncha, fleshka uchun USB-A va USB-C portlar; RJ-45 uyasi simli internet uchun. Bitta tugma BIOS ni yangilash (Flashback) uchun.",
               'Порты USB-A и USB-C для клавиатуры, мыши, флешки; гнездо RJ-45 для проводного интернета. Отдельная кнопка - для обновления BIOS (Flashback).',
               'USB-A and USB-C ports for the keyboard, mouse and USB sticks; the RJ-45 socket for wired internet. A separate button updates the BIOS (Flashback).')),
    io_audio=F(L('Audio uyalar (orqa)', 'Аудиогнёзда (сзади)', 'Audio jacks (rear)'),
               L("Yashil - karnay yoki naushnik, pushti - mikrofon, ko'k - chiziqli kirish; optik chiqish raqamli ovoz uchun.", 'Зелёное - колонки или наушники, розовое - микрофон, синее - линейный вход; оптический выход - для цифрового звука.',
                 'Green is speakers or headphones, pink the microphone, blue line in; the optical output carries digital sound.')),
    f_pwr=F(L('Yoqish tugmasi', 'Кнопка включения', 'Power button'),
            L("Bosilganda plataga signal beradi (F_PANEL dagi POWER SW orqali), plata BP ni ishga tushiradi. 4 soniya bosib turilsa, kompyuter majburan o'chadi.",
              'Нажатие подаёт сигнал плате (через POWER SW на F_PANEL), и плата запускает БП. Если держать 4 секунды, компьютер выключится принудительно.',
              'A press signals the board (through POWER SW on F_PANEL) and the board starts the PSU. Hold it 4 seconds to force the computer off.')),
    f_reset=F(L('Qayta yuklash tugmasi', 'Кнопка перезагрузки', 'Reset button'),
              L("Kompyuterni darhol qayta ishga tushiradi (RESET SW). Faqat kompyuter qotib qolganda ishlating: saqlanmagan ishlar yo'qoladi.",
                'Сразу перезапускает компьютер (RESET SW). Только если компьютер завис: несохранённая работа пропадёт.',
                'It restarts the computer at once (RESET SW). Use it only when the computer freezes: unsaved work is lost.')),
    f_usbc=F(L('Old USB-C uyasi', 'Передний порт USB-C', 'Front USB-C port'),
             L("Telefon, tez fleshka yoki tashqi disk uchun; 10 Gbit/s gacha. Plataning USB-C raz'yomiga ulanadi.", 'Для телефона, быстрой флешки или внешнего диска; до 10 Гбит/с. Подключён к разъёму USB-C на плате.',
               "For a phone, a fast USB stick or an external drive; up to 10 Gbit/s. It is wired to the board's USB-C header.")),
    f_usba=F(L('Old USB-A uyalari', 'Передние порты USB-A', 'Front USB-A ports'),
             L("Fleshka, klaviatura, sichqoncha uchun; plataning 19-pin USB 3 raz'yomiga ulanadi.", 'Для флешки, клавиатуры, мыши; подключены к 19-pin разъёму USB 3 на плате.',
               "For USB sticks, keyboards and mice; wired to the board's 19-pin USB 3 header.")),
    f_audio=F(L('Naushnik va mikrofon uyalari', 'Гнёзда наушников и микрофона', 'Headphone and microphone jacks'),
              L("3,5 mm uyalar: naushnik (yashil belgi) va mikrofon (pushti belgi). Plataning HD_AUDIO raz'yomiga ulanadi.", 'Гнёзда 3,5 мм: наушники (зелёная метка) и микрофон (розовая метка). Подключены к разъёму HD_AUDIO на плате.',
                "3.5 mm jacks: headphones (green mark) and microphone (pink mark). Wired to the board's HD_AUDIO header.")),
    f_fans=F(L('Old ventilyatorlar va filtr', 'Передние вентиляторы и фильтр', 'Front fans and filter'),
             L("Teshikli old panel orqali sovuq havo kiradi; chang filtri uni changdan tozalaydi. Filtrni vaqti-vaqti bilan yuvib turing.",
               'Через перфорированную переднюю панель входит холодный воздух; пылевой фильтр задерживает пыль. Фильтр время от времени промывайте.',
               'Cool air comes in through the perforated front panel; the dust filter catches the dust. Rinse the filter now and then.')),
    f_slots=F(L('Kengaytirish slotlari (orqa)', 'Слоты расширения (сзади)', 'Expansion slots (rear)'),
              L("7 ta teshik, har biri qopqoq bilan yopilgan. Videokarta va boshqa kartalarning plankalari shu yerga vintlanadi; portlari orqadan chiqadi.",
                '7 прорезей, каждая закрыта заглушкой. Сюда прикручиваются планки видеокарты и других карт; их порты выходят сзади.',
                'Seven openings, each closed by a cover. The brackets of the graphics card and other cards screw on here and their ports face out the back.')),
    gpu_out=F(L('Videokarta chiqishlari', 'Выходы видеокарты', 'Graphics card outputs'),
              L("1 ta HDMI 2.1b va 3 ta DisplayPort 2.1b. Monitor shu yerga ulanadi.", '1 HDMI 2.1b и 3 DisplayPort 2.1b. Монитор подключается сюда.',
                'One HDMI 2.1b and three DisplayPort 2.1b. The monitor plugs in here.')),
    psu_in=F(L('BP orqa tomoni: tarmoq uyasi va tugma', 'Задняя сторона БП: гнездо и тумблер', 'PSU rear: mains inlet and switch'),
             L("C14 uyasiga tarmoq kabeli kiradi; I/O tugmasi BP ni butunlay o'chiradi. Ichkarida ishlashdan oldin tugmani O ga o'tkazing va kabelni chiqaring.",
               'В гнездо C14 вставляется сетевой кабель; тумблер I/O полностью отключает БП. Перед работой внутри переведите его в O и выньте кабель.',
               'The mains cable goes into the C14 inlet; the I/O switch cuts the PSU off completely. Before working inside, set it to O and unplug the cable.')),
)
