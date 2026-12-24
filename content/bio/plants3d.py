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
def M(uid, title, author, t, la, labels=(TOP,), turn=0, cam=(0.3, 0.55, 2.7)):
    return dict(uid=uid, title=title, author=author, t=t, la=la, labels=list(labels), turn=turn, cam=list(cam), cap='#e9dfc4')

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
    araucaria=M('361a8ebd39a1437f83d817551173843d', 'Bunya Pine (Araucaria bidwillii) - Game-ready', 'revenorror',
                B("Araukariya", "Араукария Бидвилла", "Bunya pine"), 'Araucaria bidwillii'),
    pinetree=M('e52769d653cd4e52a4acff3041961e65', 'Pine tree', 'Andriy Shekh',
               B("Ignabargli daraxt", "Хвойное дерево", "A conifer tree"), 'Pinaceae'),
    pinecone=M('55372cc6491d438db509bd17b016c75c', 'Pine Cone from Turkey', 'Nik',
               B("Qarag'ay qubbasi", "Сосновая шишка", "Pine cone"), 'Pinus', [TOP, ('cscale', {'d': [1, 0.2, 0.5]})]),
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
    cotton=M('b802e36426634ee7a271f68d84527d0e', 'A ripe opened cotton boll', 'euzaxavier',
             B("Ochilgan g'o'za ko'sagi", "Раскрытая коробочка хлопчатника", "An open cotton boll"), 'Gossypium'),
    pumpkin=M('5866a5b13bac4a01918d2b1eb80ad2ff', 'Pumpkin', 'Maurice Svay',
              B("Qovoq", "Тыква", "Pumpkin"), 'Cucurbita'),
    rose=M('ac1065a7331a4532b5548dcf70599e57', 'Rose scan', 'Marco De Simone',
           B("Atirgul", "Роза", "Rose"), 'Rosa'),
    pea=M('782c72ae75934a6d8b437c81feee0855', 'Pea Plant', 'mj.artsi',
          B("Burchoq (no'xat)", "Горох", "Pea"), 'Pisum sativum'),
    sunflower=M('3a9514b8df044abe809432201b8f1c6e', 'Sunflower', 'zvanstone',
                B("Kungaboqar", "Подсолнечник", "Sunflower"), 'Helianthus annuus', [('head', {'d': [0.3, 0.9, 0.6]})]),
    chamomile=M('31df46bbac484e3aa549032d8f321b6d', 'Chamomile', 'Cosmic_dust',
                B("Moychechak", "Ромашка", "Chamomile"), 'Matricaria'),
    tomato=M('e0b559690e384fc0a9f3a05913f609c4', 'Tomato Plant', 'zvanstone',
             B("Pomidor", "Томат", "Tomato"), 'Solanum lycopersicum'),
    basil=M('87c379e4860a42f8a86e56419a73f6c7', 'basil plant', 'gaja',
            B("Rayhon", "Базилик", "Basil"), 'Ocimum basilicum'),
    tulip=M('8b865189c6ca4013a39cb25076241494', 'Tulip Flower', 'Ra_in_coat',
            B("Lola", "Тюльпан", "Tulip"), 'Tulipa', [('bulb', {'d': [0, -1, 0]})]),
    maize=M('5fd3b104d8104519b061469c365d4974', 'Maize Corn Plant', 'gilles.schaeck',
            B("Makkajo'xori", "Кукуруза", "Maize"), 'Zea mays'),
    datepalm=M('11acf710e6c149daa8d6fb8cdc5d087f', 'Date Palm', 'evolveduk',
               B("Xurmo palmasi", "Финиковая пальма", "Date palm"), 'Phoenix dactylifera'),
    cattail=M('c50630051edd4a7daa9708f6b31c021f', 'Cattail Plant', 'SXuno',
              B("Qo'g'a", "Рогоз", "Cattail"), 'Typha'),
)

# Botanika module 1: the real models by the topic's scene (mitosis, tissues, xylem and algae have no real model: microscope level)
# the colour of the cut face in the ✂ Cut view (the inside of the organ, as on a real cut); None: no face, the model's own
# insides show (the cell: its organelles)
for _k, _c in dict(cell=None, carrot='#f39a3c', pumpkin='#f6b04a', tomato='#e8553a', acorn='#ead6a6', walnut='#e2c79a', pinecone='#b0835a',
                   boletus='#f6eedc', bean='#efe2bd', birch='#e7d1a6', lily='#f7e4ee', lilies='#f7e4ee', rose='#f6dbe3', tulip='#f8d8cf',
                   poppy='#f3d2c4', cotton='#fbfaf6', maple='#b9d79a', magnolia='#f3ead6').items():
    MODELS[_k]['cap'] = _c

BY_SCENE = dict(cell=['cell'], root=['wheatroot', 'carrot', 'seedling'], stem=['birch'], leaf=['maple'], flower=['flowanat', 'lily'],
                seed=['bean', 'seedling'], fungi=['boletus'], fern=['fern'])
# Botanika module 2: the real plants of each lecture (1-12), from the orders and families the program names
BOT2 = [['araucaria', 'pinecone'], ['pinetree', 'pinecone'], ['lilies', 'lily'], ['magnolia', 'poppy'], ['carnation'],
        ['walnut', 'acorn'], ['cotton', 'pumpkin'], ['rose', 'pea'], ['sunflower', 'chamomile'], ['tomato', 'basil'],
        ['tulip', 'lilies'], ['maize', 'datepalm', 'cattail']]

# the label texts used above that the sketched scenes do not have (course.LAB holds the others)
LAB = dict(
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
)
