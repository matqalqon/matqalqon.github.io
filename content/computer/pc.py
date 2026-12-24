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
    P('cfp', '🔌', 'cable', L('Old panel kabellari', 'Кабели передней панели', 'Front panel cables'), 'POWER SW, RESET SW, HDD LED, USB 3.0, HD AUDIO', 0, False,
      L("Korpusdagi yoqish tugmasi, chiroqlar, USB va naushnik uyasini plataning pastki chetidagi raz'yomlarga ulaydi. Yoqish tugmasi shu kabel orqali ishlaydi.",
        'Соединяют кнопку включения, индикаторы, USB и гнездо наушников корпуса с разъёмами у нижнего края платы. Кнопка включения работает через этот кабель.',
        'They connect the case power button, lights, USB and headphone jack to the headers on the bottom edge of the board. The power button works through them.'), [L('Korpus bilan birga', 'В комплекте с корпусом', 'Comes with the case')]),
    P('glass', '🪟', 'glass', L('Yon shisha panel', 'Боковая стеклянная панель', 'Glass side panel'), L('Toblangan shisha', 'Закалённое стекло', 'Tempered glass'), 0, False,
      L("Korpusni yopadi: ichki havo oqimini saqlaydi va qismlarni himoya qiladi.", 'Закрывает корпус: сохраняет поток воздуха внутри и защищает детали.',
        'It closes the case, keeping the airflow inside and the parts protected.'), [L('Korpus bilan birga', 'В комплекте с корпусом', 'Comes with the case')]),
    P('ac', '🔌', 'cable', L('Tarmoq kabeli (220 V)', 'Сетевой кабель (220 В)', 'Mains cable (220 V)'), 'C13', 0, False,
      L("Blok pitaniyani rozetkaga ulaydi. Uni eng oxirida, hamma narsa yig'ilgandan keyin ulang.", 'Подключает блок питания к розетке. Подключайте в самом конце, когда всё собрано.',
        'It connects the power supply to the wall. Plug it in last, when everything is assembled.'), [L('BP bilan birga', 'В комплекте с БП', 'Comes with the PSU')]),
]

# the tutorial: what the student does at each step; 'how' is the hint list (where and how); 'acts' are the actions in order
# (place:<part>@<zone> puts a part, click:<thing> is a click in the scene)
STEPS = [
    dict(id='meet', ic='🟦', t=L('Ona plata bilan tanishuv', 'Знакомство с платой', 'Meet the motherboard'),
         d=L("Avval platani o'rganing: har bir qism qayerga ulanishini ko'ring. Belgilangan joylarni bosing.",
             'Сначала изучите плату: посмотрите, куда что подключается. Нажмите на отмеченные места.',
             'First learn the board: see where each part connects. Click the marked places.'),
         how=[L("Sokket - protsessor uchun", 'Сокет - для процессора', 'The socket is for the processor'),
              L("4 ta uzun slot - operativ xotira uchun", '4 длинных слота - для памяти', 'The 4 long slots are for memory'),
              L("PCIe x16 - videokarta uchun", 'PCIe x16 - для видеокарты', 'PCIe x16 is for the graphics card')],
         acts=['look']),
    dict(id='cpu', ic='🔲', t=L("Protsessorni o'rnatish", 'Установка процессора', 'Install the CPU'),
         d=L("Sokket richagini ilgakdan chiqarib ko'taring, temir qopqoq (yuklovchi plastinka) ochiladi. Protsessorni bosimsiz qo'ying: "
             "uning chetidagi ikki kesik sokketdagi bo'rtiqlarga, oltin uchburchak sokket burchagidagi belgiga to'g'ri kelsin. Qopqoqni yoping, richagni ilgakka qayting.",
             'Выведите рычаг сокета из-под крючка и поднимите его, металлическая крышка (прижимная пластина) откроется. Положите процессор без нажима: '
             'два выреза по бокам совпадают с выступами сокета, золотой треугольник - с меткой в углу сокета. Закройте крышку и заведите рычаг под крючок.',
             'Unhook the socket lever and lift it; the metal load plate opens. Set the processor in without pressing: the two notches on its sides '
             'match the keys in the socket and the gold triangle matches the mark in the socket corner. Close the plate and hook the lever back.'),
         how=[L("1. Sokket yonidagi richagni bosing - u va qopqoq ko'tariladi", '1. Нажмите рычаг у сокета - он и крышка поднимутся', '1. Click the lever beside the socket - it and the plate lift'),
              L("2. Ro'yxatdan protsessorni tanlab, sokketga qo'ying", '2. Выберите процессор в списке и положите в сокет', '2. Pick the processor in the list and put it on the socket'),
              L("3. Oltin uchburchak pastki chap burchakda bo'lsin", '3. Золотой треугольник - в нижнем левом углу', '3. The gold triangle goes to the bottom left corner'),
              L("4. Richagni yana bosing - protsessor qotadi", '4. Снова нажмите рычаг - процессор зафиксирован', '4. Click the lever again to lock the processor')],
         acts=['click:lever', 'place:cpu@socket', 'click:lever']),
    dict(id='ram', ic='📏', t=L("Xotirani o'rnatish", 'Установка памяти', 'Install the RAM'),
         d=L("Ikki plankani A2 va B2 slotlarga (protsessordan 2- va 4-slot) qo'ying: shunda xotira ikki kanalda ishlaydi. Kesik slotdagi to'siqqa mos kelsin, chertguncha bosing.",
             'Вставьте две планки в слоты A2 и B2 (2-й и 4-й от процессора): так память работает в двух каналах. Вырез должен совпасть с перегородкой; нажмите до щелчка.',
             'Put the two sticks in slots A2 and B2 (the 2nd and 4th from the processor) so the memory runs in dual channel. Match the notch to the key in the slot and press until it clicks.'),
         how=[L("1. Ro'yxatdan RAM ni tanlang", '1. Выберите RAM в списке', '1. Pick the RAM in the list'),
              L("2. A2 slotini bosing (protsessordan ikkinchi)", '2. Нажмите слот A2 (второй от процессора)', '2. Click slot A2 (second from the processor)'),
              L("3. Ikkinchi plankani B2 ga (to'rtinchi)", '3. Вторую планку - в B2 (четвёртый)', '3. The second stick goes in B2 (fourth)')],
         acts=['place:ram@A2', 'place:ram@B2']),
    dict(id='ssd', ic='💾', t=L("M.2 SSD ni o'rnatish", 'Установка M.2 SSD', 'Install the M.2 SSD'),
         d=L("SSD ni protsessor ostidagi M.2 raz'yomiga 30 graduslik burchak ostida kiriting, keyin pastga bosib, uchidagi vint bilan stoykaga mahkamlang. "
             "Bu SSD ning o'z radiatori bor.",
             'Вставьте SSD в разъём M.2 под процессором под углом 30 градусов, затем прижмите и закрепите винтом на стойке у его конца. '
             'У этого SSD свой радиатор.',
             'Slide the SSD into the M.2 socket below the processor at 30 degrees, then press it down and screw it to the post at its end. '
             'This SSD has its own heatsink.'),
         how=[L("1. SSD ni tanlang", '1. Выберите SSD', '1. Pick the SSD'),
              L("2. Protsessor bilan videokarta sloti orasidagi M.2 slotni bosing", '2. Нажмите слот M.2 между процессором и слотом видеокарты', '2. Click the M.2 slot between the processor and the graphics slot')],
         acts=['place:ssd@m2']),
    dict(id='case', ic='🗄️', t=L("Platani korpusga o'rnatish", 'Установка платы в корпус', 'Mount the board in the case'),
         d=L("Avval korpus devoriga latun stoykalarni burang, keyin platani orqa portlari korpus oynasiga to'g'ri keladigan qilib tushiring va vintlab qo'ying.",
             'Сначала вкрутите латунные стойки в стенку корпуса, затем опустите плату так, чтобы задние порты совпали с окном корпуса, и прикрутите.',
             'First screw the brass standoffs into the case wall, then lower the board so its rear ports line up with the case opening, and screw it down.'),
         how=[L("1. Stoykalarni tanlab, korpus devorini bosing", '1. Выберите стойки и нажмите стенку корпуса', '1. Pick the standoffs and click the case wall'),
              L("2. Ona platani tanlab, korpusni bosing", '2. Выберите плату и нажмите корпус', '2. Pick the motherboard and click the case')],
         acts=['place:stand@tray', 'place:mb@case']),
    dict(id='cool', ic='🌀', t=L('Termopasta va kuler', 'Термопаста и кулер', 'Paste and cooler'),
         d=L("Protsessor markaziga no'xatdek termopasta qo'ying, kulerni ustiga qo'yib vintlarini butlab-butlab (krest-nakrest) torting, kabelini CPU_FAN ga ulang.",
             'Нанесите каплю термопасты размером с горошину в центр процессора, поставьте кулер, затяните винты крест-накрест и подключите кабель к CPU_FAN.',
             'Put a pea-sized drop of paste in the centre of the processor, set the cooler on it, tighten its screws crosswise and plug its cable into CPU_FAN.'),
         how=[L("1. Termopastani tanlab, protsessorni bosing", '1. Выберите термопасту и нажмите процессор', '1. Pick the paste and click the processor'),
              L("2. Kulerni tanlab, protsessorni bosing", '2. Выберите кулер и нажмите процессор', '2. Pick the cooler and click the processor'),
              L("3. Kuler kabelini CPU_FAN raz'yomiga (yuqorida) ulang", '3. Подключите кабель кулера к CPU_FAN (вверху)', '3. Plug the cooler cable into CPU_FAN (at the top)')],
         acts=['place:paste@cpu', 'place:cool@cpu', 'place:cfan@fanhdr']),
    dict(id='psu', ic='⚡', t=L("Blok pitaniyani o'rnatish", 'Установка блока питания', 'Install the power supply'),
         d=L("BP ni korpusning pastki orqa bo'limiga ventilyatorini pastga (chang filtri tomonga) qaratib qo'ying va orqadan 4 vint bilan mahkamlang.",
             'Поставьте БП в нижний задний отсек вентилятором вниз (к пылевому фильтру) и закрепите 4 винтами сзади.',
             'Put the PSU in the bottom rear bay with its fan down (towards the dust filter) and fix it with 4 screws at the back.'),
         how=[L("BP ni tanlab, korpusning pastki chap bo'limini bosing", 'Выберите БП и нажмите нижний левый отсек', 'Pick the PSU and click the bottom left bay')],
         acts=['place:psu@bay']),
    dict(id='gpu', ic='🎮', t=L("Videokartani o'rnatish", 'Установка видеокарты', 'Install the graphics card'),
         d=L("Yuqori PCIe x16 slot qarshisidagi ikkita qopqoqni oling, videokartani slotga chertguncha bosing va planka vintini burang.",
             'Снимите две заглушки напротив верхнего слота PCIe x16, вставьте видеокарту до щелчка и прикрутите планку.',
             'Take off the two covers opposite the top PCIe x16 slot, push the card in until it clicks and screw down its bracket.'),
         how=[L("1. Korpus orqasidagi 2 qopqoqni bosing", '1. Нажмите 2 заглушки сзади корпуса', '1. Click the 2 slot covers at the back of the case'),
              L("2. Videokartani tanlab, YUQORI PCIe slotini bosing", '2. Выберите видеокарту и нажмите ВЕРХНИЙ слот PCIe', '2. Pick the card and click the TOP PCIe slot')],
         acts=['click:cover0', 'click:cover1', 'place:gpu@pcie1']),
    dict(id='cab', ic='🔌', t=L('Kabellarni ulash', 'Подключение кабелей', 'Connect the cables'),
         d=L("24-pin plataga, 8-pin protsessorga, 12V-2x6 videokartaga, old panel kabellari plataning pastidagi raz'yomlarga.",
             '24-pin - к плате, 8-pin - к процессору, 12V-2x6 - к видеокарте, кабели передней панели - к разъёмам внизу платы.',
             '24-pin to the board, 8-pin to the processor, 12V-2x6 to the graphics card, the front panel cables to the headers at the bottom of the board.'),
         how=[L("24-pin: plataning o'ng cheti", '24-pin: правый край платы', '24-pin: the right edge of the board'),
              L("8-pin: yuqori chap burchak", '8-pin: верхний левый угол', '8-pin: the top left corner'),
              L("12V-2x6: videokartaning ustki cheti", '12V-2x6: верхний край видеокарты', '12V-2x6: the top edge of the card'),
              L("Old panel: plataning pastki o'ng burchagi", 'Передняя панель: нижний правый угол', 'Front panel: the bottom right corner')],
         acts=['place:c24@atx24', 'place:c8@eps', 'place:cg@gpupwr', 'place:cfp@fpanel']),
    dict(id='boot', ic='🖥️', t=L('Yopish va yoqish', 'Закрытие и запуск', 'Close up and power on'),
         d=L("Yon shishani qo'ying, tarmoq kabelini BP ga ulang, BP tugmasini I holatiga o'tkazing va korpusdagi yoqish tugmasini bosing: POST tekshiruvi va BIOS.",
             'Поставьте боковое стекло, подключите сетевой кабель к БП, переведите тумблер БП в положение I и нажмите кнопку на корпусе: POST и BIOS.',
             'Fit the glass panel, plug the mains cable into the PSU, flip the PSU switch to I and press the case power button: POST and the BIOS.'),
         how=[L("1. Shishani tanlab, korpusning ochiq tomonini bosing", '1. Выберите стекло и нажмите открытую сторону', '1. Pick the glass and click the open side'),
              L("2. Tarmoq kabelini BP ning orqasiga ulang", '2. Подключите сетевой кабель сзади БП', '2. Plug the mains cable into the back of the PSU'),
              L("3. BP tugmasini bosing (I)", '3. Нажмите тумблер БП (I)', '3. Click the PSU switch (I)'),
              L("4. Korpusning yoqish tugmasini bosing", '4. Нажмите кнопку включения', '4. Press the case power button')],
         acts=['place:glass@side', 'place:ac@inlet', 'click:psusw', 'click:power']),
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
)
