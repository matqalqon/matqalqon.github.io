# The real plants of the Botanika course: 3D models from Sketchfab (all CC BY 4.0), shown by biology.html in the
# drawing card's "Haqiqiy" (real) view, beside the animated "Sxema" built in app/bio/plant_stage.js.
# Files: app/bio/models/detail/p_<name>.js (packed by tools/bio, see its README); credits also in app/bio/models/LICENSE.md.
#
# labels: (key in course.LAB, anchor). An anchor is where the label's dot sits on the model:
#   {'n': part}            a named part of the model (the point of that part nearest its middle)
#   {'n': part, 'd': dir}  the point of that part that lies furthest in direction dir (x right, y up, z to the viewer)
#   {'d': dir}             the point of the whole model furthest in direction dir
#   {'p': [u, v, w]}       a point of the model's box (0..1 on each axis)
# 'name' is the model's own name (plant name and Latin).
B = lambda uz, ru, en: (uz, ru, en)
TOP = ('name', {'d': [0, 1, 0]})

# cam: where the camera looks from (the model is centred, about 1.25 in radius)
def M(uid, title, author, t, la, labels=(TOP,), turn=0, cam=(0.3, 0.55, 2.7), d=None):
    # d: the text of a stage, when the topic's models are the stages of one process shown as slides (mitosis)
    return dict(uid=uid, title=title, author=author, t=t, la=la, labels=list(labels), turn=turn, cam=list(cam), cap='#e9dfc4', d=d)

MODELS = dict(
    cell=M('0640c7a14f41400fbdac382c7de1d776', 'Plant Cell | Biology', 'Oliver',
           B("O'simlik hujayrasi (model)", "Растительная клетка (модель)", "Plant cell (model)"), '',
           [('wall', {'n': 'cell_wall', 'd': [1, 0.2, 0.6]}), ('memb', {'n': 'lipid_bilayer', 'd': [-1, 0.4, 0.6]}),
            ('vac', {'n': 'central_vacuole_', 'd': [-1, 0, 0.6]}), ('chl', {'n': 'chloroplast'}), ('nuc', {'n': 'chromatin'}),
            ('nucl', {'n': 'Nucleolus'}), ('er', {'n': 'rough_smooth_er'}), ('ribo', {'n': 'floating_ribosomes'})], cam=(0.2, 2.1, 1.7)),
    carrot=M('896181392c1f4e2d9316bf2eeafc3042', 'Carrot(3d Scan)', 'tanophotogrammetry',
             B("Sabzi", "Морковь", "Carrot"), 'Daucus carota',
             [TOP, ('rmeva', {'p': [0.35, 0.6, 0.5]}), ('rtip', {'d': [1, 0, 0]})]),
    # a real root system: X-ray CT of a wheat seedling's roots (owner: "the carrot is orange and empty -> a real root system")
    wheatroot=M('80995d0401f74d53abfef9bf6e4d8cd7', 'Wheat seedling root system Xray-CT', 'marcusgriffiths',
                B("Bug'doy maysasining ildiz tizimi (rentgen tomografiya)", "Корневая система проростка пшеницы (рентгеновская томография)", "Wheat seedling root system (X-ray CT)"), 'Triticum aestivum',
                [TOP, ('rprim', {'p': [0.45, 0.55, 0.5]}), ('rlat', {'d': [1, -0.1, 0.3]}), ('rtip', {'d': [0, -1, 0]})], cam=(0.2, 0.1, 2.9)),
    seedling=M('83d907b3dbd848af8fb20620464a6ba3', 'Bean Sprouting Scan 01 (Low Poly)', 'Marcos Silva',
               B("Loviya maysasi", "Проросток фасоли", "Bean seedling"), 'Phaseolus vulgaris',
               [('cot', {'d': [0, 1, 0]}), ('hyp', {'p': [0.5, 0.62, 0.5]}), ('soil', {'d': [1, -0.2, 0.4]})]),
    bean=M('b1a34a492ced415295202543af6b408c', 'Bean Sprouting Scan 02 (Low Poly)', 'Marcos Silva',
           B("Unib chiqayotgan loviya", "Прорастающая фасоль", "Germinating bean"), 'Phaseolus vulgaris',
           [TOP, ('cot', {'p': [0.45, 0.85, 0.5]}), ('soil', {'d': [1, -0.2, 0.4]})]),
    birch=M('e09d8d458271431397ace0fffd33dfb6', 'Спил карельской березы. Karelian burch', 'DigitalLab of PetrSU',
            B("Qayin tanasi kesigi", "Спил берёзы", "A slice of birch trunk"), 'Betula pendula var. carelica',
            [('bark', {'d': [1, 0.3, 0.3]}), ('wood', {'p': [0.72, 0.55, 1]}), ('pith', {'p': [0.5, 0.5, 1]})]),
    maple=M('0d2d197c89fb4135915cee9c9b1d91a1', 'Maple Leaf scan', 'Seth Hamer',
            B("Zarang bargi", "Лист клёна", "Maple leaf"), 'Acer',
            [TOP, ('lblade', {'p': [0.3, 0.5, 0.5]}), ('lstalk', {'d': [0, -0.2, 1]})], cam=(0, 2.6, 0.9)),
    lily=M('4f70f8d256074a3c93aa4a72e34a95b6', 'Lily Blossom', 'Aron Mimietz',
           B("Liliya guli", "Цветок лилии", "Lily flower"), 'Lilium',
           [('pet', {'p': [0.12, 0.62, 0.5]}), ('stam', {'p': [0.5, 0.8, 0.5]})]),
    flowanat=M('4ce0afd091d742e286a0de156e183d95', 'Anatomy of a Flower', 'arloopa',
               B("Gul tuzilishi (model)", "Строение цветка (модель)", "Parts of a flower (model)"), '',
               [('pet', {'d': [1, 0.4, 0]}), ('stam', {'p': [0.4, 0.75, 0.5]}), ('stig', {'d': [0, 1, 0]}),
                ('ova', {'p': [0.5, 0.32, 0.5]}), ('sep', {'d': [-1, -0.6, 0]})]),
    boletus=M('a73854935d294308827c9f575c52fe1c', 'Mushroom (Boletus Edulis) - 3December', 'Šimon Ustal',
              B("Oq qo'ziqorin", "Белый гриб", "Porcini"), 'Boletus edulis',
              [('capf', {'d': [0, 1, 0]}), ('tubes', {'p': [0.25, 0.66, 0.5]}), ('stalk', {'p': [0.5, 0.25, 1]})]),
    fern=M('b0a96490483a48d2877d2ed8abc9e436', 'fern grass 01', 'POLYSCAN',
           B("Qirqquloq", "Папоротник", "Fern"), 'Polypodiophyta', [TOP, ('frond', {'d': [1, 0.2, 0]})]),
    lilies=M('45755df496804cb7a36f6f32305b57a7', 'Lilies', 'sligocreatures',
             B("Liliyalar", "Лилии", "Lilies"), 'Lilium'),
    magnolia=M('8a727d0248394df9aee7e40c7c7171c5', 'Magnolia flower', 'georgiyhazankin',
               B("Magnoliya", "Магнолия", "Magnolia"), 'Magnolia'),
    poppy=M('5b710bb4db224ccc969ee384718bbca4', 'Poppy Flower', 'LadyHothead',
            B("Ko'knor", "Мак", "Poppy"), 'Papaver'),
    carnation=M('1f051fc353e746869844ca45412c850b', 'Single flower / Carnation * red', 'GardenBee',
                B("Chinnigul", "Гвоздика", "Carnation"), 'Dianthus caryophyllus'),
    walnut=M('adf00f118e02477fbfbe23dd813c10bf', 'Walnut', 'yanix',
             B("Yong'oq", "Грецкий орех", "Walnut"), 'Juglans regia'),
    acorn=M('84ad040b23644329aa142e502a1d4b14', 'Acorn', '3DScanworx',
            B("Eman yong'og'i (jo'ld)", "Жёлудь", "Acorn"), 'Quercus'),
    # no openly licensed model of a whole cotton branch exists (Sketchfab, Objaverse, Smithsonian searched, 2026-12-24): this one is
    # built part by part by tools/bio/cotton.py after the owner's reference pictures (open bolls, bur, bracts, a green boll, leaves)
    cotton=M('', 'Cotton branch', '',
             B("G'o'za shoxi: ochilgan va yashil ko'saklar, gul, barglar", "Ветка хлопчатника: раскрытые и зелёные коробочки, цветок, листья",
               "A cotton branch: open and green bolls, a flower, leaves"), 'Gossypium hirsutum',
             [('c_lock', {'n': 'lock', 'd': [-1, 0.2, 0.3]}), ('c_bur', {'n': 'bur', 'd': [0.1, -1, 0.8]}), ('c_bract', {'n': 'bract', 'd': [0.5, -1, 0.3]}),
              ('c_green', {'n': 'green_boll', 'd': [0.6, -1, 0.4]}), ('c_flower', {'n': 'petal', 'd': [0.3, 1, 0.2]}), ('c_leaf', {'n': 'leaf', 'd': [-0.3, 1, -0.4]})]),
    pumpkin=M('5866a5b13bac4a01918d2b1eb80ad2ff', 'Pumpkin', 'Maurice Svay',
              B("Qovoq", "Тыква", "Pumpkin"), 'Cucurbita'),
    pea=M('782c72ae75934a6d8b437c81feee0855', 'Pea Plant', 'mj.artsi',
          B("Burchoq (no'xat)", "Горох", "Pea"), 'Pisum sativum'),
    sunflower=M('3a9514b8df044abe809432201b8f1c6e', 'Sunflower', 'zvanstone',
                B("Kungaboqar", "Подсолнечник", "Sunflower"), 'Helianthus annuus', [('head', {'d': [0.3, 0.9, 0.6]})]),
    chamomile=M('31df46bbac484e3aa549032d8f321b6d', 'Chamomile', 'Cosmic_dust',
                B("Moychechak", "Ромашка", "Chamomile"), 'Matricaria'),
    basil=M('87c379e4860a42f8a86e56419a73f6c7', 'basil plant', 'gaja',
            B("Rayhon", "Базилик", "Basil"), 'Ocimum basilicum'),
    tulip=M('8b865189c6ca4013a39cb25076241494', 'Tulip Flower', 'Ra_in_coat',
            B("Lola", "Тюльпан", "Tulip"), 'Tulipa', [('bulb', {'d': [0, -1, 0]})]),
    cattail=M('c50630051edd4a7daa9708f6b31c021f', 'Cattail Plant', 'SXuno',
              B("Qo'g'a", "Рогоз", "Cattail"), 'Typha'),

    # batch 5 (owner, 2026-12-24: the tree, the cone, the conifers, the rose, the tomato, the lilies, maize looked poor): better models
    pinereal=M('d0937b7682e74e359a7b00dbc73d03b7', 'Realistic Pine', 'Adrian Sheremet',
               B("Qarag'ay", "Сосна", "Pine"), 'Pinus'),
    cone2=M('f606d751e51341bb807209c6404208ed', 'Pine Cone', 'ChrisLee',
            B("Qubbalar shoxda", "Шишки на ветке", "Cones on a branch"), 'Pinus', [TOP, ('cscale', {'d': [1, 0.3, 0.5]})]),
    cycad=M('8d88fe258469404d993f836b4220a3e8', 'Realistic HD Japanese sago palm (25/40)', 'PlantCatalog',
            B("Sagovnik (saygoq palma)", "Саговник поникающий", "Sago palm (a cycad)"), 'Cycas revoluta'),
    spruce=M('a50a5df3164246a5af97992cec33a143', 'Spruce', 'evolveduk',
             B("Qoraqarag'ay (archa)", "Ель", "Spruce"), 'Picea'),
    juniper=M('e5caa88a902a4ad1a75307718fe2a695', 'Western Juniper', 'Valery.Li',
              B("Archa (g'arb archasi)", "Можжевельник западный", "Western juniper"), 'Juniperus occidentalis'),
    rosered=M('74520e87c3ed46898668c83356dd9cfa', 'Red rose', 'Lassi Kaukonen',
              B("Atirgul", "Роза", "Rose"), 'Rosa'),
    sunfl2=M('569a71ccf4d94c1585c9573521fb998f', 'Sunflower', 'Polygonal Miniatures',
             B("Kungaboqar savatchasi", "Корзинка подсолнечника", "Sunflower head"), 'Helianthus annuus', [('head', {'d': [0, 0, 1]})]),
    tomato2=M('017e5dfc6d0d4c12b3f1196d85a16c9b', 'Two Tomato plants', 'cntorres',
              B("Pomidor (mevali tup)", "Томат с плодами", "Tomato plants with fruit"), 'Solanum lycopersicum'),
    lilypurp=M('a73ee85609bf48ef98eb08b29590e40f', 'Purple lilies', 'MyVisoin',
               B("Liliya", "Лилия", "Lily"), 'Lilium'),
    maizescan=M('04a6e6a957c04cb2a4f969a1c68e02cc', 'Maize 3D & RGB scan | Stage V11', 'Phenospex',
                B("Makkajo'xori (3D skaner)", "Кукуруза (3D-скан)", "Maize (3D scan)"), 'Zea mays'),
    palm2=M('f59f6acc24bd42e5a5d59fc0a5ec686b', 'Realistic HD Date palm (13/78)', 'PlantCatalog',
            B("Xurmo palmasi", "Финиковая пальма", "Date palm"), 'Phoenix dactylifera'),
    saguaro=M('386db8a965c443c390b91e2cc2528c7c', 'Realistic HD Saguaro cactus (28/30)', 'PlantCatalog',
              B("Saguaro kaktusi", "Кактус сагуаро", "Saguaro cactus"), 'Carnegiea gigantea'),
)

# Mitosis, stage by stage: nine teaching models of one cell (jkane326, "Mitosis Stage 1-9", CC BY 4.0). They show an animal
# cell (centrioles at the poles, a furrow at the end); the stages are the same in a plant cell, which has no centrioles and
# builds a cell plate instead of the furrow (the "Sxema" view shows that). The stage names are the textbook's; which of the
# nine is early or late prophase etc. is read from the models themselves (for the teacher to check).
_MIT = 'jkane326'
_FACE = (0.25, 1.9, 1.25)
MIT = [
    ('009e87f84e764304975d98ecce858392', B("1. Interfaza", "1. Интерфаза", "1. Interphase"),
     B("Hujayra o'sadi va DNKsini ikki hissa ko'paytiradi. Yadro butun, ichida yadrocha va ingichka xromatin iplari ko'rinadi; xromosomalar hali alohida ko'rinmaydi.",
       "Клетка растёт и удваивает ДНК. Ядро целое, в нём видны ядрышко и тонкие нити хроматина; отдельных хромосом ещё не видно.",
       "The cell grows and copies its DNA. The nucleus is whole, with its nucleolus and fine threads of chromatin; no separate chromosomes are seen yet."),
     [('nuc', {'p': [0.42, 0.5, 1]}), ('cyto', {'p': [0.82, 0.3, 1]})]),
    ('8493cc76ca574acf810ed09e532b75ad', B("2. Erta profaza", "2. Ранняя профаза", "2. Early prophase"),
     B("Xromatin spirallanib qisqaradi va qalinlashadi: har bir xromosoma ikkita opa-singil xromatidadan iborat bo'lib ko'rina boshlaydi. Yadro qobig'i hali bor.",
       "Хроматин спирализуется, укорачивается и утолщается: каждая хромосома становится видна как две сестринские хроматиды. Ядерная оболочка ещё есть.",
       "The chromatin coils up, shortens and thickens: each chromosome becomes visible as two sister chromatids. The nuclear envelope is still there."),
     [('chrom', {'p': [0.45, 0.52, 1]}), ('nuc', {'p': [0.3, 0.62, 1]})]),
    ('e3dea1c6e50a49b4b461a2c2444b66b4', B("3. Kech profaza", "3. Поздняя профаза", "3. Late prophase"),
     B("Yadro qobig'i parchalanadi, yadrocha yo'qoladi. Hujayra qutblari orasida bo'linish urchug'ining iplari (mikronaychalar) o'sa boshlaydi.",
       "Ядерная оболочка распадается, ядрышко исчезает. Между полюсами клетки начинают расти нити веретена деления (микротрубочки).",
       "The nuclear envelope breaks up and the nucleolus disappears. The fibres of the spindle (microtubules) begin to grow between the poles."),
     [('chrom', {'p': [0.5, 0.55, 1]}), ('spin', {'p': [0.72, 0.5, 1]})]),
    ('a63544b6642745249d3331fdd9951d51', B("4. Prometafaza", "4. Прометафаза", "4. Prometaphase"),
     B("Urchuq iplari xromosomalarning sentromeralaridagi kinetoxorlarga birikadi va ularni hujayra o'rtasiga qarab sura boshlaydi.",
       "Нити веретена прикрепляются к кинетохорам на центромерах хромосом и начинают двигать их к середине клетки.",
       "The spindle fibres attach to the kinetochores at the chromosomes' centromeres and start moving them to the middle of the cell."),
     [('chrom', {'p': [0.45, 0.55, 1]}), ('spin', {'p': [0.7, 0.45, 1]}), ('centan', {'p': [0.86, 0.5, 1]})]),
    ('2d481b1e23004cd587b754ac14d15841', B("5. Metafaza", "5. Метафаза", "5. Metaphase"),
     B("Barcha xromosomalar hujayra ekvatorida bir tekislikda saf tortadi (metafaza plastinkasi). Har bir xromosomaning ikki xromatidasi qarama-qarshi qutblarga bog'langan.",
       "Все хромосомы выстраиваются в одной плоскости на экваторе клетки (метафазная пластинка). Две хроматиды каждой хромосомы связаны с противоположными полюсами.",
       "All the chromosomes line up in one plane across the cell's equator (the metaphase plate). The two chromatids of each chromosome are tied to opposite poles."),
     [('chrom', {'p': [0.5, 0.6, 1]}), ('spin', {'p': [0.32, 0.45, 1]}), ('centan', {'p': [0.15, 0.5, 1]})]),
    ('a6d1e36e533543cd96e040330f1097ac', B("6. Erta anafaza", "6. Ранняя анафаза", "6. Early anaphase"),
     B("Sentromeralar bo'linadi: opa-singil xromatidalar ajralib, endi mustaqil xromosomalar sifatida qarama-qarshi qutblarga tortiladi.",
       "Центромеры делятся: сестринские хроматиды расходятся и как самостоятельные хромосомы тянутся к противоположным полюсам.",
       "The centromeres split: the sister chromatids part and, now separate chromosomes, are pulled to opposite poles."),
     [('chrom', {'p': [0.4, 0.55, 1]}), ('spin', {'p': [0.5, 0.42, 1]})]),
    ('eda0bbce41f3438f88dfac3b0d6d9265', B("7. Kech anafaza", "7. Поздняя анафаза", "7. Late anaphase"),
     B("Ikki to'plam xromosoma qutblarga yetadi; urchuq iplari qisqarib ularni tortadi, qutblar orasidagi iplar esa hujayrani cho'zadi.",
       "Два набора хромосом достигают полюсов: укорачивающиеся нити веретена тянут их, а нити между полюсами вытягивают клетку.",
       "The two sets of chromosomes reach the poles: the shortening spindle fibres pull them, and the fibres between the poles stretch the cell."),
     [('chrom', {'p': [0.3, 0.55, 1]}), ('spin', {'p': [0.5, 0.5, 1]})]),
    ('06533e9706f74f2cb0de634b8f8dd2f8', B("8. Telofaza", "8. Телофаза", "8. Telophase"),
     B("Qutblarda xromosomalar atrofida yangi yadro qobiqlari hosil bo'ladi, xromosomalar yana yoyiladi. Hayvon hujayrasi o'rtasidan egat bilan siqiladi; o'simlik hujayrasida bu yerda hujayra plastinkasi quriladi.",
       "У полюсов вокруг хромосом образуются новые ядерные оболочки, хромосомы снова раскручиваются. Животная клетка перешнуровывается бороздой; в растительной клетке здесь строится клеточная пластинка.",
       "New nuclear envelopes form round the chromosomes at the poles and the chromosomes uncoil again. An animal cell pinches in with a furrow; a plant cell builds a cell plate here instead."),
     [('chrom', {'p': [0.2, 0.55, 1]}), ('furrow', {'p': [0.5, 0.92, 1]})]),
    ('e7e3a8a40dab40c9b0126b3e5fc41ae6', B("9. Sitokinez", "9. Цитокинез", "9. Cytokinesis"),
     B("Sitoplazma ikkiga bo'linadi: ona hujayradagidek xromosomali ikki qiz hujayra hosil bo'ladi va ular yana interfazaga o'tadi.",
       "Цитоплазма делится надвое: получаются две дочерние клетки с теми же хромосомами, что у материнской, и они вновь вступают в интерфазу.",
       "The cytoplasm divides in two: two daughter cells form with the same chromosomes as the mother cell, and both enter interphase again."),
     [('nuc', {'p': [0.3, 0.5, 1]}), ('nuc', {'p': [0.7, 0.5, 1]})]),
]
for _i, (_u, _t, _d, _l) in enumerate(MIT):
    MODELS[f'mit{_i + 1}'] = M(_u, f'Mitosis Stage {_i + 1}', _MIT, _t, '', _l, cam=_FACE, d=_d)

# Botanika module 1, added 2026-12-24 (owner: "add lichen too", "improve the design and models of these plants")
MODELS.update(
    lichcup=M('a7be53520e454f7c99105624a15a7c8f', 'Cladonia fimbriata-lichen (kopjes-bekermos)', 'Rutger Hooftman',
              B("Kosachali lishaynik (butasimon)", "Кладония бахромчатая (кустистый лишайник)", "Trumpet lichen (fruticose)"), 'Cladonia fimbriata',
              [TOP, ('lcup', {'d': [0, 1, 0.3]}), ('lbase', {'p': [0.3, 0.1, 0.6]})], cam=(0.2, 0.6, 2.6)),
    lichxan=M('b9c1b4641f59400fa9a423690f2c0b01', 'Xanthoria parietina - lichen (groot dooiermos)', 'Rutger Hooftman',
              B("Sariq kseriya (bargsimon lishaynik)", "Золотянка постенная (листоватый лишайник)", "Common orange lichen (foliose)"), 'Xanthoria parietina',
              [TOP, ('lapo', {'p': [0.5, 0.9, 0.5]}), ('llobe', {'d': [1, 0.2, 0.3]})], cam=(0.15, 1.6, 1.9)),
    volvox=M('b348356495c7449c9bc85f891400d782', 'Volvox algae', 'alonzobop',
             B("Volvoks koloniyasi (model)", "Колония вольвокса (модель)", "A Volvox colony (model)"), 'Volvox', [TOP]),
    chlamy=M('201b329f49244ca583256d06fb0913df', 'Chlamydomona', 'MassWombat7581',
             B("Xlamidomonada (model)", "Хламидомонада (модель)", "Chlamydomonas (model)"), 'Chlamydomonas', [TOP], cam=(0.1, 0.3, 2.7)),
    chloro=M('30bc55b2f763415f9222f876c564be97', 'Chloroplast', 'arloopa',
             B("Xloroplast: fotosintez shu yerda (model)", "Хлоропласт: здесь идёт фотосинтез (модель)", "Chloroplast: where photosynthesis happens (model)"), '',
             [TOP, ('thyl', {'p': [0.5, 0.75, 0.5]})], cam=(0.3, 0.9, 2.4)),
    rootx=M('ab72ac8a4c584a8baa35b6dc90bc361f', 'Internal Root Structure', 'arloopa',
            B("Ildizning ichki tuzilishi (kesim, model)", "Внутреннее строение корня (срез, модель)", "Inside a root (section, model)"), '', [TOP], cam=(0.2, 1.4, 2.1)),
    stemx=M('fe8ef6fb9202430e8e51150cd362b5e0', 'dicot-stem', 'swhylina1',
            B("Ikki pallali poyaning tuzilishi (model)", "Строение стебля двудольного (модель)", "Inside a dicot stem (model)"), '', [TOP], cam=(0.4, 0.5, 2.7)),
    fernspo=M('a4b481934d064bfda31b19073dab3920', 'Fern Sporophyte with Sterile Fronds', 'Amanda Zirzow',
              B("Qirqquloq sporofiti: ildizpoya, ildizlar, vayalar", "Спорофит папоротника: корневище, корни, вайи", "A fern sporophyte: rhizome, roots, fronds"), '',
              [TOP, ('rhiz', {'p': [0.25, 0.35, 0.5]})], cam=(0.3, 0.4, 2.7)),
)
LAB_ADD = dict(
    lcup=("Kosachalar: ustida soredilar", "Бокальчики с соредиями", "Trumpets dusted with soredia"),
    lbase=("Tagidagi qobiqchali tallom", "Первичное слоевище у основания", "Scaly base of the thallus"),
    lapo=("Apotetsiylar: zamburug'ning spora idishlari", "Апотеции: спороношения гриба", "Apothecia: the fungus's spore cups"),
    llobe=("Bargsimon bo'laklar (tallom)", "Листоватые лопасти (слоевище)", "Leafy lobes (thallus)"),
    thyl=("Tilakoidlar to'plami (grana)", "Стопки тилакоидов (граны)", "Stacks of thylakoids (grana)"),
)

# Botanika module 1: the real models by the topic's scene (mitosis, tissues, xylem and algae have no real model: microscope level)
# the colour of the cut face in the ✂ Cut view (the inside of the organ, as on a real cut); None: no face, the model's own
# insides show (the cell: its organelles)
for _k, _c in dict(cell=None, carrot='#f39a3c', pumpkin='#f6b04a', acorn='#ead6a6', walnut='#e2c79a', cone2='#b0835a',
                   boletus='#f6eedc', bean='#efe2bd', birch='#e7d1a6', lily='#f7e4ee', lilies='#f7e4ee', rosered='#f6dbe3', lilypurp='#f7e4ee', tomato2='#e8553a', tulip='#f8d8cf',
                   poppy='#f3d2c4', cotton='#fbfaf6', maple='#b9d79a', magnolia='#f3ead6').items():
    MODELS[_k]['cap'] = _c

BY_SCENE = dict(cell=['cell'], mitosis=[f'mit{i}' for i in range(1, 10)], root=['wheatroot', 'rootx', 'carrot', 'seedling'], stem=['birch', 'stemx'], leaf=['maple', 'chloro'], flower=['flowanat', 'lily'],
                seed=['bean', 'seedling'], fungi=['boletus', 'lichcup', 'lichxan'], fern=['fernspo', 'fern'], algae=['volvox', 'chlamy'])
# Botanika module 2: the real plants of each lecture (1-12), from the orders and families the program names
BOT2 = [['pinereal', 'cone2', 'cycad'], ['spruce', 'juniper', 'cone2'], ['lilypurp', 'lilies'], ['magnolia', 'poppy'], ['carnation', 'saguaro'],
        ['walnut', 'acorn'], ['cotton', 'pumpkin'], ['rosered', 'pea'], ['sunflower', 'sunfl2', 'chamomile'], ['tomato2', 'basil'],
        ['tulip', 'lilypurp'], ['maizescan', 'palm2', 'cattail']]

# the label texts used above that the sketched scenes do not have (course.LAB holds the others)
LAB = dict(
    # the cotton branch (Gossypium hirsutum, Malvaceae)
    c_lock=("Ochilgan ko'sak: tolali chigit bo'lmalari (4-5 ta)", "Раскрытая коробочка: дольки семян с волокном (4-5)", "Open boll: 4-5 locks of seeds with fibre"),
    c_bur=("Chanoq: quruq meva barglari devori", "Створки коробочки: сухие стенки плодолистиков", "Bur: the dry walls of the carpels"),
    c_bract=("Uchta qirqma qirrali yonbarg (gulyonbarg)", "Три бахромчатых прицветника", "Three fringed bracts"),
    c_green=("Pishmagan yashil ko'sak", "Незрелая зелёная коробочка", "Unripe green boll"),
    c_flower=("Gul: 5 gultojibarg, changchilar naychasi", "Цветок: 5 лепестков, тычиночная трубка", "Flower: 5 petals round a stamen tube"),
    c_leaf=("Panjasimon bo'lakli barg", "Пальчатолопастный лист", "Palmately lobed leaf"),
    nucl=("Yadrocha", "Ядрышко", "Nucleolus"),
    ribo=("Ribosomalar", "Рибосомы", "Ribosomes"),
    rmeva=("Ildizmeva: zaxira oziq moddalar", "Корнеплод: запас питательных веществ", "Storage root: food reserves"),
    rtip=("Ildiz uchi", "Кончик корня", "Root tip"),
    rprim=("Murtak ildizlari (asosiy)", "Зародышевые корни (главные)", "Seminal (main) roots"),
    rlat=("Yon ildizlar", "Боковые корни", "Lateral roots"),
    hyp=("Gipokotil (urug'palla osti poyachasi)", "Гипокотиль (подсемядольное колено)", "Hypocotyl (stem below the seed leaves)"),
    soil=("Tuproq", "Почва", "Soil"),
    wood=("Yog'ochlik (ksilema)", "Древесина (ксилема)", "Wood (xylem)"),
    lblade=("Barg plastinkasi va to'rsimon tomirlar", "Листовая пластинка и сетчатые жилки", "Leaf blade with net veins"),
    lstalk=("Barg bandi", "Черешок", "Leaf stalk (petiole)"),
    tubes=("Naychali qatlam: sporalar shu yerda", "Трубчатый слой: здесь споры", "Tube layer: the spores form here"),
    cscale=("Qubba tangachasi: ustida urug'lar", "Чешуя шишки: на ней семена", "Cone scale: the seeds sit on it"),
    head=("Savatcha: yuzlab mayda gullar", "Корзинка: сотни мелких цветков", "Flower head: hundreds of tiny flowers"),
    bulb=("Piyozbosh", "Луковица", "Bulb"),
    **LAB_ADD,
    furrow=("Bo'linish egati", "Борозда деления", "Cleavage furrow"),
    centan=("Sentriolalar (faqat hayvon hujayrasida)", "Центриоли (только в животной клетке)", "Centrioles (animal cells only)"),
)
