# The biology gate (CI job "Maths"): the data of the 3D body (content/bio/) is complete and consistent.
# There is no SymPy for anatomy, so this checks the structure; the teacher checks the facts (docs/BIOLOGY_PLAN.md, section 6).
#  - every text is a (uz, ru, en) tuple with three non-empty strings; Uzbek in Latin script (no Cyrillic), Russian in Cyrillic
#  - every organ has a known system, a course topic 1-12, at least one specialist, a Latin name, and a shape in app/bio/body.js
#  - every specialist is used (or works with the whole body), every system and every course topic has organs
import base64, json, os, re, struct, sys
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, ROOT)
from content.bio.body import SYS, SPEC, PATH, COURSE, SCHOOL, UNI, ORG

bad = []
def check(name, ok):
    if not ok: bad.append(name); print('FAIL', name)
CYR = re.compile('[А-Яа-яЁё]')
def text3(name, v, need=True):
    if v is None and not need: return
    if not (isinstance(v, tuple) and len(v) == 3 and all(isinstance(x, str) and x.strip() for x in v)):
        check(f'{name}: three non-empty languages', False); return
    check(f'{name}: Uzbek in Latin script', not CYR.search(v[0]))
    check(f"{name}: Uzbek uses ' (not ʻ ʼ ‘ ’) for o'/g'", not re.search('[ʻʼ‘’]', v[0]))
    check(f'{name}: Russian in Cyrillic', bool(CYR.search(v[1])) or not re.search('[A-Za-z]{4}', v[1]))
    check(f'{name}: English without Cyrillic', not CYR.search(v[2]))

sys_ids = [s['id'] for s in SYS]; spec_ids = [s['id'] for s in SPEC]; org_ids = [o['id'] for o in ORG]
check('system ids are unique', len(set(sys_ids)) == len(sys_ids))
check('specialist ids are unique', len(set(spec_ids)) == len(spec_ids))
check('organ ids are unique', len(set(org_ids)) == len(org_ids))
check('12 course topics (OAN1204)', len(COURSE) == 12)
for s in SYS:
    text3('system ' + s['id'], s['t']); text3('system ' + s['id'] + ' text', s['d'])
    check(f"system {s['id']}: colour", re.fullmatch(r'#[0-9a-f]{6}', s['col']) is not None)
    check(f"system {s['id']}: has organs", any(o['sys'] == s['id'] or s['id'] in o['also'] for o in ORG))
for s in SPEC:
    text3('specialist ' + s['id'], s['t']); text3('specialist ' + s['id'] + ' text', s['d'])
    check(f"specialist {s['id']}: kind", s['kind'] in PATH)
    check(f"specialist {s['id']}: used by an organ or whole-body", s['all'] or any(s['id'] in o['spec'] for o in ORG))
for k, v in PATH.items(): text3('path ' + k, v)
for i, c in enumerate(COURSE): text3(f'course topic {i + 1}', c)
text3('school', SCHOOL); text3('university', UNI)
js = open(os.path.join(ROOT, 'app', 'bio', 'body.js')).read()
shapes = set(re.findall(r"put\('([a-zA-Z]+)'", js))   # organs drawn from shapes
# organs from the anatomy models: node names '<organ>' or '<organ>~<tissue>' in the GLBs inside app/bio/models/*.js
import base64, struct, glob, json
for f in glob.glob(os.path.join(ROOT, 'app', 'bio', 'models', '*.js')):
    t = open(f).read()
    if 'MQBODY' not in t: continue   # bone.js: the bone texture, not a model pack
    arr = json.loads(t[t.index('=[') + 1:t.rindex(']') + 1])
    for b64 in arr:
        g = base64.b64decode(b64); ln = struct.unpack('<I', g[12:16])[0]; gj = json.loads(g[20:20 + ln])
        shapes |= {n['name'].split('~')[0] for n in gj.get('nodes', []) if n.get('name') and not n['name'].startswith('ctx_')}
for o in ORG:
    n = 'organ ' + o['id']
    for k in ('t', 'w', 'd', 'u'): text3(f'{n} {k}', o[k])
    text3(n + ' fact', o['f'], need=False)
    check(f'{n}: system', o['sys'] in sys_ids and all(a in sys_ids and a != o['sys'] for a in o['also']))
    check(f'{n}: course topic 1-12', 1 <= o['topic'] <= 12)
    check(f'{n}: specialists', len(o['spec']) > 0 and all(s in spec_ids for s in o['spec']) and len(set(o['spec'])) == len(o['spec']))
    check(f'{n}: Latin name', bool(o['la'].strip()) and not CYR.search(o['la']))
    check(f'{n}: has a shape (app/bio/body.js or the models)', o['id'] in shapes)
for sh in shapes - set(org_ids): check(f'shape {sh} in body.js has organ data', False)
for i in range(2, 13): check(f'course topic {i} has organs', any(o['topic'] == i for o in ORG))   # topic 1 (bone tissue) shows the skeleton
# the organ atelier (organs.html, content/bio/library.py): every page has its model, a real organ, parts with hotspots and texts
from content.bio.library import LIB, ALSO, TOUR, SCAN, SCAN_VESSELS, NOT_IN_LIBRARY, GEN_MODEL, CONTEXT
MODELS = os.path.join(ROOT, 'app', 'bio', 'models')
fs = [e['f'] for e in LIB]
check('library pages are unique', len(set(fs)) == len(fs))
thumbs = open(os.path.join(MODELS, 'thumbs.js')).read() if os.path.exists(os.path.join(MODELS, 'thumbs.js')) else ''
for e in LIB:
    n = 'library ' + e['f']
    check(f'{n}: its model app/bio/models/detail/{e["f"]}.js exists', os.path.exists(os.path.join(MODELS, 'detail', e['f'] + '.js')))
    check(f'{n}: has a thumbnail (tools/bio/thumbs.py)', f'"{e["f"]}"' in thumbs)
    check(f'{n}: is an organ of the body', e['org'] in org_ids)
    check(f'{n}: animation is known', e['anim'] in ('none', 'beat', 'breath', 'wave', 'look'))
    text3(n + ' title', e['t']); text3(n + ' tag', e['tag'])
    check(f'{n}: 3+ facts', len(e['facts']) >= 3)
    for x in e['facts']: text3(f'{n} fact {x["kind"]}', x['value'])
    keys = [p['key'] for p in e['parts']]
    check(f'{n}: 4+ parts with unique keys', len(keys) >= 4 and len(set(keys)) == len(keys))
    for p in e['parts']:
        text3(f'{n} part {p["key"]}', p['name']); text3(f'{n} part {p["key"]} text', p['what'])
        check(f'{n} part {p["key"]}: hotspot inside the box, a known side', -1 <= p['u'] <= 1 and -1 <= p['v'] <= 1 and p['view'] in 'fblr')
    for st in e['steps']:
        check(f'{n}: step part {st["part"]} exists', st['part'] is None or st['part'] in keys); text3(f'{n} step', st['text'])
for k, f in ALSO.items(): check(f'library link {k} -> {f}', k in org_ids and f in fs)
for k in TOUR: check(f'tour organ {k} exists', k in org_ids)
# every other organ has an anatomy page of its own (organs.html builds it): a thumbnail, and where the atlas has only a
# sketch, a realistic model or real neighbours around it
rich = {e['org'] for e in LIB}
for o in org_ids:
    if o not in rich and o not in NOT_IN_LIBRARY: check(f'anatomy page {o}: has a thumbnail', f'"{o}"' in thumbs)
for f, ids in SCAN.items(): check(f'scan {f}: a library page, organs of the body {ids}', f in fs and all(i in org_ids for i in ids))
check('scan vessels are organs of the body', all(i in org_ids for i in SCAN_VESSELS))
for o, (m, rot) in GEN_MODEL.items():
    check(f'anatomy page {o}: its model detail/{m}.js exists', o in org_ids and os.path.exists(os.path.join(MODELS, 'detail', m + '.js')) and len(rot) == 3)
for o, c in CONTEXT.items():
    check(f'anatomy page {o}: neighbours are organs, a known look {c}', o in org_ids and all(i in org_ids for i in c[0]) and c[1] in ('solid', 'glass') and c[2] > 0 and (len(c) == 3 or len(c[3]) == 3))
check('the sketched organs are exported (tools/bio/drawn.py)', os.path.exists(os.path.join(MODELS, 'drawn.js')))
from content.bio.body import SHOW
for sp, ids in SHOW.items(): check(f'specialist {sp}: shows organs of the body {ids}', sp in [x['id'] for x in SPEC] and bool(ids) and all(i in org_ids for i in ids))
# the dentistry section (content/bio/dental.py): every text in three languages, Uzbek in Latin script; the models exist
import content.bio.dental as DT
def walk(v, where):
    if isinstance(v, tuple) and len(v) == 3 and all(isinstance(x, str) for x in v): text3('dental ' + where, v); return 1
    if isinstance(v, (list, tuple)): return sum(walk(x, f'{where}[{i}]') for i, x in enumerate(v))
    if isinstance(v, dict): return sum(walk(x, f'{where}.{k}') for k, x in v.items())
    return 0
nd = sum(walk(getattr(DT, k), k) for k in ('UI', 'SECTIONS', 'OVERVIEW', 'LAYERS', 'TYPES', 'TEETH_FACTS', 'CARIES', 'DISEASES', 'TREATS', 'DIAG', 'EMERG', 'PREV', 'SPECS', 'JOB', 'HISTORY', 'QUIZ', 'QUAD', 'POS_PERM', 'POS_MILK')) + walk(DT.CROWN_ROOT, 'crownRoot') + walk(DT.XRAY_NOTE, 'xray')
check('dental: the quiz answers point at an option', all(0 <= a < len(o) for q, o, a, w in DT.QUIZ))
check('dental: 8 layers, 4 tooth types, 6 caries stages, 32 = 2*(8+4+8+12)/2 teeth', len(DT.LAYERS) == 8 and len(DT.TYPES) == 4 and len(DT.CARIES) == 6 and sum(t[3] for t in DT.TYPES) == 32 and sum(t[4] for t in DT.TYPES) == 20)
check('dental: the 3D models exist', all(os.path.exists(os.path.join(MODELS, 'detail', m + '.js')) for m in ('tooth3d', 'dentition')))
print(nd, 'dentistry texts')

# the biology course explorer (content/bio/course.py): texts in three languages; every scene exists in app/bio/plant_stage.js with its labels
import content.bio.course as BC
nc = walk(BC.UI, 'course UI') + walk(BC.LAB, 'course LAB') + walk([c['t'] for c in BC.COURSES], 'course titles') + walk(BC.ANAT1, 'anat1') + walk(BC.ANAT_WHY, 'anatWhy')
PST = open(os.path.join(ROOT, 'app', 'bio', 'plant_stage.js'), encoding='utf-8').read()
for c in BC.COURSES:
    check(f"course {c['id']}: year 0-4", c['year'] in range(5))
    if isinstance(c['topics'], list):
        check(f"course {c['id']}: has topics", len(c['topics']) > 0)
        for i, tp in enumerate(c['topics']):
            nc += walk(tp, f"course {c['id']}.{i+1}")
            sc = tp.get('scene')
            if sc and sc != 'punnett':   # the Punnett square is drawn by biology.html
                check(f"course {c['id']}.{i+1}: scene {sc} in plant_stage.js", re.search(r'\b' + sc + r'\s*[(:]', PST) is not None)
                check(f"course {c['id']}.{i+1}: labels of {sc} exist", all(k in BC.LAB for k in BC.SCENE_LABELS.get(sc, [])))
check('course: the programs of years 1, 3 and 4 are present', {c['year'] for c in BC.COURSES} >= {1, 3, 4})
import content.bio.plants3d as P3
LIC = open(os.path.join(ROOT, 'app', 'bio', 'models', 'LICENSE.md'), encoding='utf-8').read()
for k, m in P3.MODELS.items():
    nc += walk(m['t'], f'plant {k}')
    check(f'plant {k}: the model file exists', os.path.exists(os.path.join(MODELS, 'detail', f'p_{k}.js')))
    check(f'plant {k}: credited in LICENSE.md', (m['uid'] or f'`p_{k}.js`') in LIC)
    check(f'plant {k}: every label has a text', all(key == 'name' or key in BC.LAB for key, a in m['labels']))
import content.bio.plant_parts as PP
for sc, keys in BC.SCENE_LABELS.items():
    for k in keys: check(f'plant part {sc}.{k}: described in uz, ru and en', k in PP.DESC and len(PP.DESC[k]) == 3 and all(x.strip() for x in PP.DESC[k]))
for sc, v in PP.OV.items(): check(f'scene {sc}: "what is happening" in uz, ru and en', len(v) == 3 and all(x.strip() for x in v))
for sc, st in PP.STEPS.items(): check(f'scene {sc}: every stage is described', all(k in PP.DESC for k in st))
# every stage has a label in three languages, and the scene in app/bio/plant_stage.js plays exactly these stages in this order
PSJ = open(os.path.join(os.path.dirname(MODELS), 'plant_stage.js'), encoding='utf-8').read()
for sc, st in PP.STEPS.items():
    check(f'scene {sc}: every stage has a label in uz, ru and en', all(k in BC.LAB and len(BC.LAB[k]) == 3 and all(x.strip() for x in BC.LAB[k]) for k in st))
    if sc in ('mitosis', 'meiosis'): continue
    check(f'scene {sc}: plant_stage.js plays the stages of STEPS', '[' + ', '.join(f"'{k}'" for k in st) + ']' in PSJ)
for f in ['kidneys2', 'breast']: check(f'body close-up {f}.js exists and is credited', os.path.exists(os.path.join(MODELS, 'detail', f + '.js')) and f'`{f}.js`' in LIC)
# the cell architecture section (content/bio/cells.py): five cells, every text in three languages, each structure a named part of its
# real model (app/bio/models/detail/c_<cell>.js, made by tools/bio/cells_prep.py) and every model credited
import content.bio.cells as CL
tri = lambda v: isinstance(v, tuple) and len(v) == 3 and all(isinstance(x, str) and x.strip() for x in v)
check('cells: plant, animal, human, white blood cell, neuron, DNA and cancer cell', [c['id'] for c in CL.CELLS] == ['plant', 'animal', 'human', 'wbc', 'neuron', 'dna', 'cancer'])
check('cells: the page texts in uz, ru and en', all(tri(v) for v in CL.UI.values()))
for c in CL.CELLS:
    check(f"cell {c['id']}: name, size, type, where, description and fact in uz, ru and en", all(tri(c[k]) for k in ('t', 'size', 'type', 'where', 'd', 'fact')))
    check(f"cell {c['id']}: every structure in uz, ru and en, none twice", all(tri(t) and tri(d) for _, t, d in c['parts']) and len({k for k, _, _ in c['parts']}) == len(c['parts']))
    ex = CL.EXTRA.get(c['id'], {})
    check(f"cell {c['id']}: subtitle, category, functions and details in uz, ru and en", tri(ex.get('sub')) and tri(ex.get('cat')) and len(ex.get('func', [])) >= 3 and len(ex.get('det', [])) >= 3 and all(tri(x) for x in ex['func'] + ex['det']))
    check(f"cell {c['id']}: every structure has its longer text in uz, ru and en", all(tri(CL.LONG.get((c['id'], k))) for k, _, _ in c['parts']))
    mf = os.path.join(MODELS, 'detail', f"c_{c['id']}.js")
    glb = base64.b64decode(open(mf).read().split('"')[-2]) if os.path.exists(mf) else b''
    js = json.loads(glb[20:20 + struct.unpack('<I', glb[12:16])[0]]) if glb[:4] == b'glTF' else {}
    names = {m.get('name', '').split('~')[0] for m in js.get('materials', [])}
    check(f"cell {c['id']}: its 3D model has a part for every structure", all(k in names for k, _, _ in c["parts"]))
    m = CL.MODELS.get(c['id'])
    if c['id'] == 'dna':   # built from the measured B-DNA dimensions, no downloaded model
        check("cell dna: built from data (no model to credit), the page says so", m is None and tri(CL.UI.get('built')))
    else:
        check(f"cell {c['id']}: its model is credited (name, author, Sketchfab link) here and in LICENSE.md", m and len(m) == 3 and m[2].startswith('https://sketchfab.com/') and m[2].rstrip("/").split("/")[-1].split("-")[-1] in LIC)
check('cells: no longer text without its structure', all(any(c['id'] == i and any(k == q for q, _, _ in c['parts']) for c in CL.CELLS) for i, k in CL.LONG))
# the DNA model's bases follow the start of the human insulin gene (INS): the sequence in cells_spec.mjs translates to preproinsulin
INS = re.search(r"export const INS = '([ACGT]+)'", open(os.path.join(ROOT, 'tools', 'bio', 'cells_spec.mjs')).read()).group(1)
CODON = {a + b + c: 'FFLLSSSSYY**CC*WLLLLPPPPHHQQRRRRIIIMTTTTNNKKSSRRVVVVAAAADDEEGGGG'[16 * i + 4 * j + k] for i, a in enumerate('TCAG') for j, b in enumerate('TCAG') for k, c in enumerate('TCAG')}
check('cells: the DNA colours spell the start of the insulin gene (MALWMRLLPLL…)', ''.join(CODON[INS[i:i + 3]] for i in range(0, len(INS) - 2, 3)) == 'MALWMRLLPLLALLALWGPDPAAAFVNQHLCGSHLVEALYLVCGERGFFYTPKT')
used = {n for c in BC.COURSES if isinstance(c['topics'], list) for tp in c['topics'] for n in tp.get('real', [])}
check('plants: every real plant of a topic exists, and every model is used', used == set(P3.MODELS))
print(nc, 'course texts,', len(BC.COURSES), 'courses,', len(P3.MODELS), 'real plants')
print(len(LIB), 'library pages,', sum(len(e['parts']) for e in LIB), 'parts,', sum(len(e['steps']) for e in LIB), 'steps')
print(len(SYS), 'systems,', len(SPEC), 'specialists,', len(ORG), 'organs,', len(bad), 'failed')
sys.exit(1 if bad else 0)
