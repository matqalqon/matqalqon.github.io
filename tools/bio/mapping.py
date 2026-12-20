import json,re
b=json.load(open('boxes.json'))
R=[  # (file, regex, organ id); first match wins. organ 'ctx:<sys>' = context (not clickable); None = drop
('esq',r'mandible','mandible'),
('esq',r'frontal|parietal|occipital|temporal bone|sphenoid|ethmoid|lacrimal|nasal bone|maxilla|palatine|zygomatic|vomer|nasal concha|hyoid','skull'),
('esq',r'vertebra|\batlas\b|\baxis\b|sacrum|coccy|intervertebral','spine'),
('esq',r'\brib\b|costal cartilage','ribs'),
('esq',r'manubrium|body of sternum|xiphoid','sternum'),
('esq',r'clavicle','clavicle'),('esq',r'scapula','scapula'),('esq',r'humerus','humerus'),
('esq',r'radius|ulna','forearm'),
('esq',r'scaphoid|lunate|triquetr|pisiform|trapezi|trapezoid|capitate|hamate|metacarpal|finger|thumb','hand'),
('esq',r'hip bone','pelvis'),('esq',r'femur','femur'),('esq',r'patella','patella'),
('esq',r'tibia|fibula','leg'),
('esq',r'sesamoid bone of .* foot|talus|calcaneus|navicular|cuboid|cuneiform|metatarsal|toe','foot'),
('mus',r'diaphragm','diaphragm'),
('mus',r'masseter','masseter'),('mus',r'trapezius','trapezius'),('mus',r'deltoid','deltoid'),
('mus',r'pectoralis','pectoralis'),('mus',r'biceps brachii','biceps'),('mus',r'triceps brachii','triceps'),
('mus',r'rectus abdominis','rectus'),('mus',r'external oblique|internal oblique','obliques'),
('mus',r'latissimus','latissimus'),('mus',r'gluteus','gluteus'),
('mus',r'rectus femoris|vastus','quadriceps'),('mus',r'gastrocnemius|soleus|calcaneal tendon','calf'),
('mus',r'.','ctx:musc'),
('ner',r'eyeball|optic nerve','eye'),('ner',r'^(right |left )?ear$','ear'),
('ner',r'central canal','spinalcord'),
('ner',r'cerebellum','cerebellum'),
('ner',r'midbrain|pons|medulla|colliculus|peduncle|interpeduncular|brachium of','brainstem'),
('ner',r'thalamus|geniculate|habenula|mammillary|tuber cinereum|stria medullaris','diencephalon'),
('ner',r'gyrus|gyri|lobe|lobule|insula|white matter|corpus callosum','cerebrum'),
('ner',r'optic chiasm|optic tract','nerves'),
('ner',r'.',None),
('dig',r'tooth|gingiva','teeth'),('dig',r'labial',None),
('dig',r'esophagus','esophagus'),('dig',r'stomach','stomach'),('dig',r'liver','liver'),('dig',r'gallbladder','gallbladder'),
('dig',r'pancrea','pancreas'),('dig',r'duodenum|jejunum|ileum','smallint'),('dig',r'colon|taenia','largeint'),
('dig',r'appendix','appendix'),('dig',r'rectum','rectum'),
('car',r'aorta','aorta'),('car',r'vena cava','venacava'),('car',r'pulmonary (artery|vein)','pulmonary'),
('car',r'wall of heart|valve|papillary|coronary|cardiac vein|anterior cardiac|veins of ventricle','heart'),
('car',r'artery','arteries'),('car',r'vein','veins'),
('res',r'right lung|middle lobe','lungR'),('res',r'left lung','lungL'),('res',r'bronchus','bronchi'),
('res',r'trachea','trachea'),('res',r'thyroid cartilage','larynx'),('res',r'nasal cartilage','nose'),
('uri',r'kidney','kidneys'),('uri',r'ureter','ureters'),('uri',r'bladder','bladder'),('uri',r'urethra','urethra'),
('rep',r'testis|epididymis|deferent','testes'),('rep',r'prostate|seminal','prostate'),('rep',r'.','ctx:rep'),
('end',r'pituitary','pituitary'),('end',r'pineal','pineal'),('end',r'adrenal','adrenals'),
('lin',r'thymus','thymus'),('lin',r'spleen','spleen'),
('teg',r'^skin$','skin'),('teg',r'.',None),
]
M={}; un=[]
for k,v in b.items():
  for f,rx,o in R:
    if f==v['f'] and re.search(rx,v['en']): M[k]=o; break
  else: un.append(v['en'])
print('unmapped',un)
import collections
c=collections.Counter(M.values()); print(sorted(c.items(),key=str))
json.dump(M,open('map.json','w'))
