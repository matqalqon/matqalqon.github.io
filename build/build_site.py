# Builds the website into dist/: index.html (one self-contained file), login.html, admin.html,
# plus copies of settings/config.js and settings/locks.json. build/build_android.py starts from dist/.
#   content/topics  -> TOPICS (32 topics with examples, history, uses)   content/quiz -> DATA_ALL
#   app/quiz/template.html is the base page; app/shell.html replaces its home screen;
#   app/*.js are joined into one <script type="module"> (see docs/ARCHITECTURE.md).
import json, glob, re, sys, os, shutil
HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE); APP = os.path.join(ROOT, 'app'); DIST = os.path.join(ROOT, 'dist')
sys.path.insert(0, HERE); sys.path.insert(0, ROOT)
import quiz_data as OLD        # quiz lessons for uz/ru/en (DATA_ALL)
from content.topics import TOPICS, CH, MORE
from content.topics.gen import GEN   # generated practice problems (Jira MAT-5), checked by tests/check_maths.py
from content.topics.plan import PLAN   # each topic's subsections (the textbook's table of contents)
from content.topics.sections import SEC   # the full lesson, one subsection at a time (1.1 so far)
L3 = ('uz', 'ru', 'en')
SUPA_URL = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.120.1/+esm'   # keep in step with package.json
SUPA = '"@supabase/supabase-js":"' + SUPA_URL + '"'

def en_dec(s):
    parts = re.split(r'(\$\$.*?\$\$|\$[^$]*\$)', s, flags=re.S)
    return ''.join(p.replace('{,}', '.') if p.startswith('$') else re.sub(r'(\d),(\d)', r'\1.\2', p) for p in parts)
def ml(v):
    if isinstance(v, (tuple, list)) and len(v) == 3 and all(isinstance(x, str) for x in v):
        d = dict(zip(L3, v)); d['en'] = en_dec(d['en']); return d
    return {'uz': v, 'ru': v, 'en': en_dec(v)}

def blk(b):   # a lesson block -> {k, t[, l]} / {k, q, s}
    if b[0] == 'f': return dict(k='f', t=b[1], l=b[2])
    if b[0] == 'e': return dict(k='e', q=ml(b[1]), s=ml(b[2]))
    return dict(k=b[0], t=ml(b[1]))
def sec(id):
    return [dict(n=s['n'], st=s['st'], min=s['min'], f=s.get('f', ''), p=s.get('p', {}), goal=ml(s['goal']), body=[blk(b) for b in s['body']],
                 q=[dict(q=ml(a), a=ml(b)) for a, b in s['q']],
                 why=dict(t=ml(s['why']['t']), uses=[ml(u) for u in s['why']['uses']]) if 'why' in s else None) for s in SEC.get(id, [])]
out = []
for t in TOPICS:
    out.append(dict(id=t['id'], ch=t['ch'], pg=t['pg'], les=t['les'], sc=t['sc'], col=t['col'],
        plan=[dict(n=n, pg=pg, t=ml(tt)) for n, pg, tt in PLAN[t['id']]], sec=sec(t['id']),
        t=ml(t['t']), sub=ml(t['sub']), why=ml(t['why']), th=[ml(r) for r in t['th']],
        hist=ml(MORE[t['id']]['hist']), uses=[ml(u) for u in MORE[t['id']]['uses']],
        ex=[dict(q=ml(e['q']), s=[ml(x) for x in e['s']], a=ml(e['a']), sec=e.get('sec', '')) for e in t['ex'] + MORE[t['id']]['ex']],
        gen=[dict(tp=g['tp'], k=g['k'], sec=g['sec'], q=ml(g['q']), h=ml(g['h']), s=g['s'], **({'o': g['opts'], 'r': g['ans']} if g['k'] == 'mc' else {'v': g['v'], 'a': g['a']})) for g in GEN.get(t['id'], [])]))
chs = {k: dict(zip(L3, v)) for k, v in CH.items()}

def body(path):
    s = open(os.path.join(APP, path)).read()
    s = re.sub(r"^import .*?;\s*$", '', s, flags=re.M)
    s = re.sub(r"^export (const|function|let) ", r"\1 ", s, flags=re.M)
    return s
mod = ("import * as THREE from 'three';\nimport { OrbitControls } from 'three/addons/controls/OrbitControls.js';\n"
       "import { CSS2DRenderer, CSS2DObject } from 'three/addons/renderers/CSS2DRenderer.js';\n"
       + body('kit.js') + '\n' + body('scenes.js') + '\n' + body('interact.js') + '\nconst F = fmtN;\n' + body('glossary.js') + '\n' + body('subject_icons.js') + '\n' + body('app.js') + '\n' + body('web/board.js') + '\n' + body('account.js') + '\n' + body('voice.js'))
mod = mod.replace('/*TOPICS*/null', json.dumps(out, ensure_ascii=False)).replace('/*CHS*/null', json.dumps(chs, ensure_ascii=False)).replace('/*OPEN*/null', json.dumps([t['id'] for t in out if t['ch'] <= 3]))
import content.bio.dental as DT0
import content.bio.course as _BC   # the biology courses by year for the home page's Biology subject (each opens biology.html)
from content.bio.body import COURSE as _BIOC
_bioc = [dict(id=c['id'], ic=c['ic'], year=c['year'], t=ml(c['t']), n=len(_BIOC) if c['topics'] == 'anat' else 1 + len(DT0.DISEASES) + len(DT0.TREATS) if c['topics'] == 'dent' else len(c['topics'])) for c in _BC.COURSES]
mod = mod.replace('/*BIOC*/null', json.dumps(_bioc, ensure_ascii=False))
import content.history.glob as _HG0, content.history.yot as _HY0   # the History subject's two courses for the home page
mod = mod.replace('/*HISTC*/null', json.dumps([dict(id='glob', ic='🌐', t=ml(("Globallashuv", 'Глобализация', 'Globalisation')), n=len(_HG0.TOPICS)),
                                               dict(id='yot', ic='🇺🇿', t=ml(("Yangi O'zbekiston tarixi", 'История Нового Узбекистана', 'History of New Uzbekistan')), n=len(_HY0.TOPICS))], ensure_ascii=False))
mod = mod.replace('</', '<\\/')

t = open(os.path.join(APP, 'quiz', 'template.html')).read()
def rep(a, b, cnt=1):
    global t
    n = t.count(a); assert n == cnt, (n, a[:80]); t = t.replace(a, b)
# head: fonts, meta, import map
rep('family=Nunito:wght@500;700;800;900&display=swap', 'family=Nunito:wght@500;700;800;900&family=Outfit:wght@400;500;600;700;800&display=swap')
t = re.sub(r'<meta name="claude:search" content="[^"]*">', '<meta name="claude:search" content="Bilimify is an interactive 3D calculus explorer in Uzbek, Russian and English, built on the TATU textbook Hisob (Calculus). Each of its 32 sections, from complex numbers and derivatives to Fourier series, double and triple integrals and Stokes theorem, has a rotatable 3D scene with sliders, live values and a play button, plus why it matters in real life, theory, SymPy-checked worked examples, quiz lessons and an AI tutor that can solve photographed problems.">', t)
rep('<title>Bilimify</title>', '<title>Bilimify — Hisob 3D</title>\n<script type="importmap">{"imports":{"three":"https://cdn.jsdelivr.net/npm/three@0.187.0/build/three.module.js","three/addons/":"https://cdn.jsdelivr.net/npm/three@0.187.0/examples/jsm/",' + SUPA + '}}</script>\n<script src="config.js"></script>')
# body: swap the Duolingo header + map for the 3D shell
t = re.sub(r'<header id="top">.*?</header>', '', t, count=1, flags=re.S)
mascot = re.search(r'<section class="hero">\s*(<svg.*?</svg>)', t, flags=re.S).group(1)
t = re.sub(r'<main id="home">.*?</main>', lambda m: open(os.path.join(APP, 'shell.html')).read() + '<div class="hero hidden">' + mascot + '</div>', t, count=1, flags=re.S)
# script: AI opener usable from the explorer, topic context, home hook, bridge
rep("""$('aiBtn').onclick = () => {
  $('ai').style.display = 'block'; $('aiQ').value = ''; $('aiMsg').textContent = ''; chatLog = []; $('chat').innerHTML = ''; PHOTO = false;
  $('aiCtx').textContent = R ? T.ai_ctx(R.L.code, R.L.title) : '';""",
"""function openAI(pre){
  $('ai').style.display = 'block'; $('aiQ').value = pre || ''; $('aiMsg').textContent = ''; chatLog = []; $('chat').innerHTML = ''; PHOTO = false;
  const inLesson = R && $('lesson').style.display === 'block', tc = window.MQB && MQB.topicCtx && MQB.topicCtx();
  $('aiCtx').textContent = inLesson ? T.ai_ctx(R.L.code, R.L.title) : (tc ? T.ai_ctx(tc.code, tc.title) : '');""")
rep("""  aiStatus(); provLinks();
};
$('aiX').onclick""", """  aiStatus(); provLinks();
}
$('aiBtn').onclick = () => openAI('');
$('aiX').onclick""")
rep("  if (!R) return '';\n  const st = R.steps[R.i], L = R.L;",
    "  if (!R || $('lesson').style.display !== 'block') { const c = window.MQB && MQB.topicCtx && MQB.topicCtx(); return c ? `${T.pi_topic}: ${c.code} — ${c.title}.\\n${strip(c.th)}` : ''; }\n  const st = R.steps[R.i], L = R.L;")
rep("  if (DB && UPATH) { const copy", "  if (window.MQB && MQB.onSave) MQB.onSave(S);\n  if (DB && UPATH) { const copy")
rep('function home(){', 'function home(){ stats(); if (window.MQB && MQB.onHome) MQB.onHome(); }\nfunction homeOld(){')
rep("'.opt','#ans','.prov a','#aiAsk','#aiQ','.tag','.prb','.cy','.txt'];", "'.opt','#ans','.prov a','#aiAsk','#aiQ','#lesson .tag','.prb','.cy','.txt'];")
# hover tips (TIPSEL): point 'canvas' at the lesson canvas only, not the 3D scene, and give the old
# home-screen selectors names that match nothing (#nope1-6), since the 3D shell replaced that screen
t = t.replace("'#go','canvas',", "'#go','#lesson canvas',")
t = t.replace("'.st:nth-of-type(1)','.st:nth-of-type(2)','.hero svg','.prog','.prac','.unit',", "'#nope1','#nope2','#nope3','#nope4','#nope5','#nope6',")
rep("async function onPhoto(input){\n  const f = input.files && input.files[0]; input.value = '';\n  if (!f) return;",
    "async function onPhoto(input){ const f = input.files && input.files[0]; input.value = ''; if (f) return onPhotoFile(f); }\nasync function onPhotoFile(f){\n  if (!f) return;")
# bridge at the end of the block
i = t.rindex('}\n</script>')
t = t[:i] + "window.MQB = { get LANG(){return LANG}, get T(){return T}, get DATA(){return DATA}, get S(){return S}, save, start, lid, math, esc, openAI, onPhotoFile, setPhoto: v => { PHOTO = !!v; provLinks(); }, toast: m => { const t = $('toast'); t.textContent = m; t.style.display = 'block'; clearTimeout(window._mqT); window._mqT = setTimeout(() => { t.style.display = 'none'; }, 2600); }, connected: () => !!SAMPLE, onHome: null, topicCtx: null, onSave: null, refresh: () => { if ($('lesson').style.display !== 'block') home(); } };\n" + t[i:]
# module with the 3D explorer
t = t.replace('/*DATA*/null', json.dumps(OLD.ALL, ensure_ascii=False).replace('</', '<\\/'))
i = t.rindex('</body>')
t = t[:i] + '<script type="module">\n' + mod + '\n</script>\n' + t[i:]
os.makedirs(DIST, exist_ok=True)
open(os.path.join(DIST, 'index.html'), 'w').write(t)
print('built index.html', len(t), 'topics', len(out))

# account pages (sign up / sign in / profile, admin) and the website settings file
mini = [dict(id=x['id'], ch=x['ch'], t=x['t']) for x in out]
common = open(os.path.join(APP, 'web', 'board.js')).read() + '\n' + open(os.path.join(APP, 'web', 'common.js')).read()   # board sessions first: common.js starts them
icon = re.search(r'<link rel="icon"[^>]*>', open(os.path.join(APP, 'quiz', 'template.html')).read()).group(0)   # the same tab icon on every page
hwjs = open(os.path.join(APP, 'web', 'reader.js')).read() + '\n' + open(os.path.join(APP, 'web', 'hw.js')).read()   # the on-device reader (MAT-48), then   # homework: the teacher's tab in admin.html, the student's homework.html
for name in ('login.html', 'admin.html', 'privacy.html', 'check.html', 'homework.html'):   # check.html: the screen check for classroom boards
    w = open(os.path.join(APP, 'web', name)).read()
    for a, b in (('/*COMMON*/', common), ('/*TOPICS*/null', json.dumps(mini, ensure_ascii=False)), ('/*CHS*/null', json.dumps(chs, ensure_ascii=False)), ('/*SUPA*/', SUPA), ('/*HW*/', hwjs)):
        w = w.replace(a, b)
    w = w.replace('</title>', '</title>\n' + icon, 1)
    open(os.path.join(DIST, name), 'w').write(w)
for f in ('config.js', 'locks.json'):
    shutil.copy(os.path.join(ROOT, 'settings', f), os.path.join(DIST, f))
shutil.copy(os.path.join(APP, 'web', 'sw.js'), os.path.join(DIST, 'sw.js'))   # homework notifications (Web Push) and the pages offline (MAT-8)
print('built login.html, admin.html, privacy.html, check.html, homework.html, sw.js')

# the 3D human body (content/bio -> body.html; docs/BIOLOGY_PLAN.md)
from content.bio.body import SYS as B_SYS, SPEC as B_SPEC, PATH as B_PATH, COURSE as B_COURSE, SCHOOL as B_SCHOOL, UNI as B_UNI, ORG as B_ORG, SHOW as B_SHOW
bio = dict(sys=[dict(id=x['id'], col=x['col'], ic=x['ic'], t=ml(x['t']), d=ml(x['d'])) for x in B_SYS],
           spec=[dict(id=x['id'], kind=x['kind'], all=x['all'], show=B_SHOW.get(x['id']), t=ml(x['t']), d=ml(x['d'])) for x in B_SPEC],
           path={k: ml(v) for k, v in B_PATH.items()}, course=[ml(c) for c in B_COURSE], cwhy=[ml(x) for x in _BC.ANAT_WHY], school=ml(B_SCHOOL), uni=ml(B_UNI),
           org=[dict(id=o['id'], sys=o['sys'], also=o['also'], topic=o['topic'], spec=o['spec'], la=o['la'], t=ml(o['t']), w=ml(o['w']), d=ml(o['d']), u=ml(o['u']), f=ml(o['f']) if o['f'] else None) for o in B_ORG])
from content.bio.library import LIB as B_LIB, ALSO as B_ALSO, TOUR as B_TOUR
from content.bio.library import NOT_IN_LIBRARY as _SKIP
# every organ opens its own page in the library (organs.html#id); the 15 realistic ones open theirs
bio['lib'] = {**B_ALSO, **{o['id']: o['id'] for o in B_ORG if o['id'] not in _SKIP}, **{e['org']: e['f'] for e in B_LIB}}; bio['tour'] = B_TOUR
bjs = open(os.path.join(APP, 'bio', 'body.js')).read().replace('/*BODY*/null', json.dumps(bio, ensure_ascii=False))
w = open(os.path.join(APP, 'bio', 'body.html')).read()
w = w.replace('/*SUPA*/', SUPA).replace('/*COMMON*/', common.replace('</', '<\\/')).replace('/*BODYJS*/', bjs.replace('</', '<\\/'))
w = w.replace('</title>', '</title>\n' + icon, 1)
open(os.path.join(DIST, 'body.html'), 'w').write(w)
# the anatomy models (BodyParts3D, CC BY-SA; app/bio/models/LICENSE.md), loaded by body.html as bio/<pack>.js
shutil.copytree(os.path.join(APP, 'bio', 'models'), os.path.join(DIST, 'bio'), dirs_exist_ok=True)
print('built body.html', len(w), 'organs', len(B_ORG))
_d = open(os.path.join(APP, 'bio', 'models', 'drawn.js')).read()   # tools/bio/drawn.py
B_DRAWN = json.loads(_d[_d.index('=') + 1:_d.rindex(';')])
from content.bio.library import SCAN as B_SCAN, SCAN_VESSELS as B_VES, NOT_IN_LIBRARY as B_SKIP, GEN_MODEL as B_GM, CONTEXT as B_CTX
# the organ library (content/bio/library.py -> organs.html): realistic models with parts, facts and how they work
lib = dict(lib=[dict(f=e['f'], org=e['org'], t=ml(e['t']), tag=ml(e['tag']), anim=e['anim'], rot=e['rot'], only=e['only'],
                     facts=[dict(kind=x['kind'], value=ml(x['value'])) for x in e['facts']],
                     parts=[dict(key=p['key'], u=p['u'], v=p['v'], view=p['view'], name=ml(p['name']), what=ml(p['what'])) for p in e['parts']],
                     steps=[dict(part=x['part'], text=ml(x['text'])) for x in e['steps']]) for e in B_LIB],
           org={o['id']: dict(t=ml(o['t']), sys=o['sys'], la=o['la'], w=ml(o['w']), d=ml(o['d']), u=ml(o['u']), f=ml(o['f']) if o['f'] else None, spec=o['spec']) for o in B_ORG},
           scan=B_SCAN, vessels=B_VES, skip=B_SKIP, genModel=B_GM, ctx=B_CTX, pack={o['id']: ('skin' if o['id'] == 'skin' else 'musc' if o['sys'] == 'musc' else 'core') for o in B_ORG},
           style=B_DRAWN['style'], drawn=sorted(B_DRAWN['org']), drawnOnly=sorted(set(B_DRAWN['org']) - set(B_DRAWN['packed'])),
           sys={x['id']: dict(t=ml(x['t']), col=x['col'], ic=x['ic']) for x in B_SYS},
           spec={x['id']: dict(t=ml(x['t']), kind=x['kind']) for x in B_SPEC})
ojs = open(os.path.join(APP, 'bio', 'organs.js')).read().replace('/*LIB*/null', json.dumps(lib, ensure_ascii=False))
w = open(os.path.join(APP, 'bio', 'organs.html')).read()
w = w.replace('/*SUPA*/', SUPA).replace('/*COMMON*/', common.replace('</', '<\\/')).replace('/*ORGANSJS*/', ojs.replace('</', '<\\/'))
w = w.replace('</title>', '</title>\n' + icon, 1)
open(os.path.join(DIST, 'organs.html'), 'w').write(w)
print('built organs.html', len(w), 'library', len(B_LIB), '+', len(B_ORG) - len(B_LIB) - len(B_SKIP), 'anatomy pages')
# the dentistry section (content/bio/dental.py -> dental.html): tooth structure, chart, diseases, treatment, quiz
import content.bio.dental as DT
import content.bio.dental_steps as DS
dent = dict(ui={k: ml(v) for k, v in DT.UI.items()}, sections=[dict(id=a, ic=b, t=ml(c)) for a, b, c in DT.SECTIONS],
            stats=[dict(v=dict(uz=a, ru=b, en=c), t=ml(t)) for a, b, c, t in DT.STATS], overview=[ml(x) for x in DT.OVERVIEW], crownRoot=ml(DT.CROWN_ROOT),
            layers=[dict(id=a, t=ml(b), d=ml(c), x=ml(d)) for a, b, c, d in DT.LAYERS],
            types=[dict(id=a, t=ml(b), fdi=c, nPerm=d, nMilk=e, job=ml(f), roots=ml(g), perm=ml(h), prim=ml(i)) for a, b, c, d, e, f, g, h, i in DT.TYPES],
            teethFacts=[ml(x) for x in DT.TEETH_FACTS], caries=[dict(t=ml(a), d=ml(b)) for a, b in DT.CARIES],
            diseases=[dict(id=x['id'], ic=x['ic'], **{k: ml(x[k]) for k in ('t', 'what', 'cause', 'signs', 'treat', 'prev', 'anim')}) for x in DT.DISEASES],
            treats=[dict(id=x['id'], ic=x['ic'], t=ml(x['t']), when=ml(x['when']), how=[ml(h) for h in x['how']], after=ml(x['after']), anim=ml(x['anim'])) for x in DT.TREATS],
            diag=[dict(id=a, ic=b, t=ml(c), d=ml(d)) for a, b, c, d in DT.DIAG], xray=ml(DT.XRAY_NOTE),
            emerg=[dict(t=ml(a), s=[ml(x) for x in b]) for a, b in DT.EMERG], prev=[[a, ml(b)] for a, b in DT.PREV],
            specs=[dict(t=ml(a), d=ml(b)) for a, b in DT.SPECS], job=[dict(ic=a, t=ml(b), d=ml(c)) for a, b, c in DT.JOB],
            history=[dict(y=dict(uz=a, ru=b, en=c), t=ml(t)) for a, b, c, t in DT.HISTORY],
            quiz=[dict(q=ml(q), o=[ml(x) for x in o], a=a, w=ml(w)) for q, o, a, w in DT.QUIZ], sources=DT.SOURCES,
            quad={k: ml(v) for k, v in DT.QUAD.items()}, posPerm=[ml(x) for x in DT.POS_PERM], posMilk=[ml(x) for x in DT.POS_MILK],
            steps={k: [ml(x) for x in v] for k, v in DS.STEPS.items()}, parts={k: dict(t=ml(a), d=ml(b)) for k, (a, b) in DS.PARTS.items()})
w = open(os.path.join(APP, 'bio', 'dental.html')).read()
w = w.replace('/*COMMON*/', common.replace('</', '<\\/')).replace('/*DANIM*/', open(os.path.join(APP, 'bio', 'dental_anim.js')).read().replace('</', '<\\/')).replace('/*DSTAGE*/', open(os.path.join(APP, 'bio', 'dental_stage.js')).read().replace('</', '<\\/')).replace('/*DENTAL*/null', json.dumps(dent, ensure_ascii=False).replace('</', '<\\/'))
w = w.replace('</title>', '</title>\n' + icon, 1)
open(os.path.join(DIST, 'dental.html'), 'w').write(w)
print('built dental.html', len(w), 'diseases', len(DT.DISEASES), 'treatments', len(DT.TREATS))

# the cell architecture section (content/bio/cells.py -> cells.html): five real cut-open cell models (app/bio/models/detail/c_*.js) in the owner's video layout
import content.bio.cells as CL
cel = dict(ui={k: ml(v) for k, v in CL.UI.items()},
           cells=[dict(id=c['id'], ic=c['ic'], **{k: ml(c[k]) for k in ('t', 'size', 'type', 'where', 'd', 'fact')}, sub=ml(CL.EXTRA[c['id']]['sub']), cat=ml(CL.EXTRA[c['id']]['cat']),
                       func=[ml(x) for x in CL.EXTRA[c['id']]['func']], det=[ml(x) for x in CL.EXTRA[c['id']]['det']], model=CL.MODELS[c['id']],
                       parts=[dict(k=k, t=ml(t), d=ml(d), long=ml(CL.LONG[(c['id'], k)])) for k, t, d in c['parts']]) for c in CL.CELLS])
w = open(os.path.join(APP, 'bio', 'cells.html')).read()
w = w.replace('/*COMMON*/', common.replace('</', '<\\/')).replace('/*CSTAGE*/', open(os.path.join(APP, 'bio', 'cells_stage.js')).read().replace('</', '<\\/')).replace('/*CELLS*/null', json.dumps(cel, ensure_ascii=False).replace('</', '<\\/'))
w = w.replace('</title>', '</title>\n' + icon, 1)
open(os.path.join(DIST, 'cells.html'), 'w').write(w)
print('built cells.html', len(w), 'cells', len(CL.CELLS))

# the biology explorer (content/bio/course.py -> biology.html): the university courses by year in the maths layout
import content.bio.course as BC
def _anat_topics():
    out = []
    for k, title in enumerate(B_COURSE):
        orgs = [o for o in B_ORG if o['topic'] == k + 1]
        th = BC.ANAT1 if k == 0 else [(o['t'], tuple(f"{a} {b}" for a, b in zip(o['w'], o['d']))) for o in orgs]
        out.append(dict(t=title, why=BC.ANAT_WHY[k], th=th, frame=f'body.html#t{k + 1}'))
    return out
def _dent_topics():
    U = DT.UI
    out = [dict(t=DT.SECTIONS[1][2], why=DT.CROWN_ROOT, th=[(t, d) for _, t, d, _x in DT.LAYERS], dent='tooth', frame2='dental.html#anat')]
    for x in DT.DISEASES:
        out.append(dict(t=x['t'], why=x['what'], th=[(U[k], x[k]) for k in ('cause', 'signs', 'treat', 'prev')], dent=x['id'], cap=x['anim']))
    for x in DT.TREATS:
        how = tuple('\n'.join(f'{i + 1}. {h[j]}' for i, h in enumerate(x['how'])) for j in range(3))
        out.append(dict(t=x['t'], why=x['when'], th=[(U['how'], how), (U['after'], x['after'])], dent=x['id'], cap=x['anim']))
    return out
def _topic(x):
    d = dict(t=ml(x['t']), why=ml(x['why']), th=[[ml(h), ml(p)] for h, p in x['th']])
    for k in ('scene', 'frame', 'frame2', 'dent', 'real', 'nosx'):
        if x.get(k): d[k] = x[k]
    if x.get('cap'): d['cap'] = ml(x['cap'])
    return d
from content.bio import plants3d as _P3D, plant_parts as _PP
_dparts = {k: dict(t=ml(a), d=ml(b)) for k, (a, b) in DS.PARTS.items()}
_dparts.update({a: dict(t=ml(b), d=ml(c)) for a, b, c, d in DT.LAYERS if a not in _dparts})
biol = dict(dsteps={k: [ml(x) for x in v] for k, v in DS.STEPS.items()}, dparts=_dparts, ui={k: ml(v) for k, v in BC.UI.items()}, lab={k: ml(v) for k, v in BC.LAB.items()}, slab=BC.SCENE_LABELS, parts={k: ml(v) for k, v in _PP.DESC.items()}, ov={k: ml(v) for k, v in _PP.OV.items()},
            real={k: dict(t=ml(m['t']), la=m['la'], cr=[m['title'], m['author'], m['uid']], labels=m['labels'], turn=m['turn'], cam=m['cam'], cap=m['cap'], d=ml(m['d']) if m.get('d') else None) for k, m in _P3D.MODELS.items()},
            courses=[dict(id=c['id'], ic=c['ic'], year=c['year'], sem=c['sem'], code=c['code'], src=c['src'], t=ml(c['t']),
                          topics=[_topic(x) for x in ({'anat': _anat_topics, 'dent': _dent_topics}[c['topics']]() if isinstance(c['topics'], str) else c['topics'])])
                     for c in BC.COURSES])
# the first mission of the Botanika topics: what it is, what it does in nature, why it is important (content/bio/about.py)
from content.bio import about as _AB
for c in biol['courses']:
    for x, a in zip(c['topics'], _AB.ABOUT.get(c['id'], [])): x['ab'] = {k: ml(v) for k, v in a.items()}
biol['ui'].update({'ab_' + k: ml(v) for k, v in _AB.HEAD.items()})
w = open(os.path.join(APP, 'bio', 'biology.html')).read()
w = (w.replace('/*SUPA*/', SUPA).replace('/*COMMON*/', common.replace('</', '<\\/')).replace('/*DANIM*/', open(os.path.join(APP, 'bio', 'dental_anim.js')).read().replace('</', '<\\/'))
      .replace('/*DSTAGE*/', open(os.path.join(APP, 'bio', 'dental_stage.js')).read().replace('</', '<\\/'))
      .replace('/*PSTAGE*/', open(os.path.join(APP, 'bio', 'plant_stage.js')).read().replace('</', '<\\/'))
      .replace('/*BIOL*/null', json.dumps(biol, ensure_ascii=False).replace('</', '<\\/')))
w = w.replace('</title>', '</title>\n' + icon, 1)
open(os.path.join(DIST, 'biology.html'), 'w').write(w)
print('built biology.html', len(w), 'courses', len(biol['courses']), 'topics', sum(len(c['topics']) for c in biol['courses']))

# the History subject (content/history -> history.html): Globallashuv and Yangi O'zbekiston tarixi in the maths layout,
# each topic with theory slides, animated scenes (app/history/hist_stage.js, 3D and 2D) and a quiz
import content.history.glob as _HG, content.history.yot as _HY
def _hj(v):   # (uz, ru, en) tuples -> {uz, ru, en}; other tuples -> lists
    if isinstance(v, tuple) and len(v) == 3 and all(isinstance(x, str) for x in v): return ml(v)
    if isinstance(v, (tuple, list)): return [_hj(x) for x in v]
    if isinstance(v, dict): return {k: _hj(x) for k, x in v.items()}
    return v
def _hsc(sc):
    sc = _hj(sc)
    if sc.get('k') == 'tl': return sc
    nm = dict(sc.get('names') or {})
    for st in sc.get('st', []): nm.update(st.pop('names', None) or {})
    if nm: sc['names'] = nm
    return sc
_THI = os.path.join(APP, 'history', 'theory_img')
def _webp_size(path):   # width, height of a WebP file from its header (VP8, VP8L or VP8X), so the build needs no image library
    d = open(path, 'rb').read(30)
    assert d[:4] == b'RIFF' and d[8:12] == b'WEBP', path
    c = d[12:16]
    if c == b'VP8 ': return int.from_bytes(d[26:28], 'little') & 0x3fff, int.from_bytes(d[28:30], 'little') & 0x3fff
    if c == b'VP8L':
        v = int.from_bytes(d[21:25], 'little'); return (v & 0x3fff) + 1, ((v >> 14) & 0x3fff) + 1
    if c == b'VP8X': return int.from_bytes(d[24:27], 'little') + 1, int.from_bytes(d[27:30], 'little') + 1
    raise ValueError(path)
def _hth(b):   # a theory block: [title, text] or [title, text, {k, cap, a}] with the picture's aspect (width / height)
    for t in (b[0], b[1]) + ((b[2]['cap'],) if len(b) > 2 else ()):   # three languages, none empty (CLAUDE.md rule 2)
        assert len(t) == 3 and all(isinstance(x, str) and x.strip() for x in t), ('history theory text needs uz, ru, en', b[0])
    if len(b) < 3: return [ml(b[0]), ml(b[1])]
    k, pl = b[2]['k'], b[2].get('l')
    sz = {_webp_size(os.path.join(_THI, f'{k}_{g}.webp' if pl else k + '.webp')) for g in L3}
    assert len(sz) == 1, ('a picture has the same size in every language', k)
    w, h = sz.pop()
    return [ml(b[0]), ml(b[1]), dict(k=k, cap=ml(b[2]['cap']), a=round(w / h, 3), w=w, **({'l': 1} if pl else {}))]
def _htopic(x):
    return dict(id=x['id'], ic=x['ic'], t=ml(x['t']), why=ml(x['why']), th=[_hth(b) for b in x['th']],
                sc=[_hsc(s) for s in (x['sc'] if isinstance(x['sc'], list) else [x['sc']])], quiz=[_hj(q) for q in x['quiz']])
_CN = {'QAT': ('Qatar', 'Катар', 'Qatar'), 'KWT': ('Quvayt', 'Кувейт', 'Kuwait'), 'OMN': ('Ummon', 'Оман', 'Oman'), 'BHR': ('Bahrayn', 'Бахрейн', 'Bahrain'), 'JOR': ('Iordaniya', 'Иордания', 'Jordan'), 'CHE': ('Shveytsariya', 'Швейцария', 'Switzerland'), 'CZE': ('Chexiya', 'Чехия', 'Czechia'), 'SWE': ('Shvetsiya', 'Швеция', 'Sweden'), 'NOR': ('Norvegiya', 'Норвегия', 'Norway'), 'FIN': ('Finlandiya', 'Финляндия', 'Finland'), 'DNK': ('Daniya', 'Дания', 'Denmark'), 'PRT': ('Portugaliya', 'Португалия', 'Portugal'), 'UKR': ('Ukraina', 'Украина', 'Ukraine'), 'BLR': ('Belarus', 'Беларусь', 'Belarus'), 'ROU': ('Ruminiya', 'Румыния', 'Romania'), 'BGR': ('Bolgariya', 'Болгария', 'Bulgaria'), 'LVA': ('Latviya', 'Латвия', 'Latvia'), 'LTU': ('Litva', 'Литва', 'Lithuania'), 'EST': ('Estoniya', 'Эстония', 'Estonia'), 'THA': ('Tailand', 'Таиланд', 'Thailand'), 'ISR': ('Isroil', 'Израиль', 'Israel'), 'ARG': ('Argentina', 'Аргентина', 'Argentina'), 'MEX': ('Meksika', 'Мексика', 'Mexico'), 'EGY': ('Misr', 'Египет', 'Egypt'), 'NZL': ('Yangi Zelandiya', 'Новая Зеландия', 'New Zealand'), 'CAN': ('Kanada', 'Канада', 'Canada'), 'BRA': ('Braziliya', 'Бразилия', 'Brazil'), 'ZAF': ('Janubiy Afrika Respublikasi', 'ЮАР', 'South Africa'), 'NGA': ('Nigeriya', 'Нигерия', 'Nigeria'), 'LBY': ('Liviya', 'Ливия', 'Libya'), 'DZA': ('Jazoir', 'Алжир', 'Algeria'), 'TUN': ('Tunis', 'Тунис', 'Tunisia'), 'MAR': ('Marokash', 'Марокко', 'Morocco'), 'AFG': ("Afg'oniston", 'Афганистан', 'Afghanistan'), 'AUS': ('Avstraliya', 'Австралия', 'Australia'), 'AUT': ('Avstriya', 'Австрия', 'Austria'),
       'AZE': ('Ozarbayjon', 'Азербайджан', 'Azerbaijan'), 'BEL': ('Belgiya', 'Бельгия', 'Belgium'), 'CHN': ('Xitoy', 'Китай', 'China'), 'DEU': ('Germaniya', 'Германия', 'Germany'),
       'ESP': ('Ispaniya', 'Испания', 'Spain'), 'FRA': ('Fransiya', 'Франция', 'France'), 'GBR': ('Buyuk Britaniya', 'Великобритания', 'United Kingdom'), 'GEO': ('Gruziya', 'Грузия', 'Georgia'),
       'GRC': ('Gretsiya', 'Греция', 'Greece'), 'HUN': ('Vengriya', 'Венгрия', 'Hungary'), 'IDN': ('Indoneziya', 'Индонезия', 'Indonesia'), 'IND': ('Hindiston', 'Индия', 'India'),
       'IRN': ('Eron', 'Иран', 'Iran'), 'ITA': ('Italiya', 'Италия', 'Italy'), 'JPN': ('Yaponiya', 'Япония', 'Japan'), 'KAZ': ("Qozog'iston", 'Казахстан', 'Kazakhstan'),
       'KGZ': ("Qirg'iziston", 'Кыргызстан', 'Kyrgyzstan'), 'KOR': ('Janubiy Koreya', 'Южная Корея', 'South Korea'), 'MNG': "Mo'g'uliston Монголия Mongolia".split(' '),
       'MYS': ('Malayziya', 'Малайзия', 'Malaysia'), 'NLD': ('Niderlandiya', 'Нидерланды', 'Netherlands'), 'PAK': ('Pokiston', 'Пакистан', 'Pakistan'), 'POL': ('Polsha', 'Польша', 'Poland'),
       'RUS': ('Rossiya', 'Россия', 'Russia'), 'SGP': ('Singapur', 'Сингапур', 'Singapore'), 'TJK': ('Tojikiston', 'Таджикистан', 'Tajikistan'), 'TKM': ('Turkmaniston', 'Туркменистан', 'Turkmenistan'),
       'TUR': ('Turkiya', 'Турция', 'Türkiye'), 'USA': ('AQSH', 'США', 'USA'), 'UZB': ("O'zbekiston", 'Узбекистан', 'Uzbekistan'), 'VNM': ('Vyetnam', 'Вьетнам', 'Vietnam'),
       'ARM': ('Armaniston', 'Армения', 'Armenia'), 'SAU': ('Saudiya Arabistoni', 'Саудовская Аравия', 'Saudi Arabia'), 'IRQ': ('Iroq', 'Ирак', 'Iraq'), 'ARE': ('BAA', 'ОАЭ', 'UAE')}
hist = dict(geo=dict(json.load(open(os.path.join(ROOT, 'content', 'history', 'geo.json'))), era=json.load(open(os.path.join(ROOT, 'content', 'history', 'geo_era.json')))), iso2=json.load(open(os.path.join(ROOT, 'content', 'history', 'iso2.json'))), cnames={k: ml(tuple(v)) for k, v in _CN.items()},
            courses=[dict(id='glob', ic='🌐', t=ml(("Globallashuv", 'Глобализация', 'Globalisation')), topics=[_htopic(x) for x in _HG.TOPICS]),
                     dict(id='yot', ic='🇺🇿', t=ml(("Yangi O'zbekiston tarixi", 'История Нового Узбекистана', 'History of New Uzbekistan')), topics=[_htopic(x) for x in _HY.TOPICS])])
# real 3D models for the History scenes (Sketchfab, CC BY 4.0; app/history/models/LICENSE.md), loaded per scene as hist/m/<name>.js
shutil.copytree(os.path.join(APP, 'history', 'models'), os.path.join(DIST, 'hist', 'm'), dirs_exist_ok=True)
shutil.copytree(_THI, os.path.join(DIST, 'hist', 'th'), dirs_exist_ok=True)   # the theory's pictures (the teacher's presentations)
w = open(os.path.join(APP, 'history', 'history.html')).read()
w = (w.replace('/*SUPA*/', SUPA).replace('/*COMMON*/', common.replace('</', '<\\/')).replace('/*HSTAGE*/', open(os.path.join(APP, 'history', 'hist_stage.js')).read().replace('/*HSTYLES*/', open(os.path.join(APP, 'history', 'hist_styles.js')).read() + open(os.path.join(APP, 'history', 'hist_styles2.js')).read()).replace('</', '<\\/'))
      .replace('/*HIST*/null', json.dumps(hist, ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/')))
w = w.replace('</title>', '</title>\n' + icon, 1)
# movement on the theory pictures (app/web/picmotion.js): the History photographs pan and zoom slowly; ⏸ stops them
_PM = open(os.path.join(APP, 'web', 'picmotion.js')).read()
w = w.replace('</body>', '<script>' + _PM.replace('</', '<\\/') + '</script>\n</body>', 1)
open(os.path.join(DIST, 'history.html'), 'w').write(w)
print('built history.html', len(w), 'topics', sum(len(c['topics']) for c in hist['courses']))

# the Physics subject (content/physics -> physics.html): the Fizika course, 2 semesters, each lecture an open textbook on a desk
# with a 3D sketch apparatus (app/physics/phys_stage.js + apps_*.js), theory slides, worked examples (checked: tests/check_physics.py) and a quiz.
# Units in plain formula strings are written in brackets, [m/s], and localised here: uz m/s, km/soat; ru м/с, км/ч; en m/s, km/h.
import content.physics.sem1 as _PS1
_PS2 = None
try:
    import content.physics.sem2 as _PS2
except ImportError:
    pass
_UNIT = {'m': ('m', 'м'), 'km': ('km', 'км'), 'cm': ('sm', 'см'), 'mm': ('mm', 'мм'), 'nm': ('nm', 'нм'), 'fm': ('fm', 'фм'), 'pm': ('pm', 'пм'), 'mg': ('mg', 'мг'), 'μm': ('mkm', 'мкм'), 's': ('s', 'с'), 'ms': ('ms', 'мс'), 'μs': ('mks', 'мкс'), 'min': ('min', 'мин'), 'h': ('soat', 'ч'),
         'kg': ('kg', 'кг'), 'g': ('g', 'г'), 'N': ('N', 'Н'), 'J': ('J', 'Дж'), 'kJ': ('kJ', 'кДж'), 'MJ': ('MJ', 'МДж'), 'W': ('Vt', 'Вт'), 'kW': ('kVt', 'кВт'), 'Pa': ('Pa', 'Па'), 'kPa': ('kPa', 'кПа'), 'MPa': ('MPa', 'МПа'),
         'K': ('K', 'К'), '°C': ('°C', '°C'), 'mol': ('mol', 'моль'), 'V': ('V', 'В'), 'kV': ('kV', 'кВ'), 'mV': ('mV', 'мВ'), 'A': ('A', 'А'), 'mA': ('mA', 'мА'), 'μA': ('mkA', 'мкА'), 'Ω': ('Om', 'Ом'), 'kΩ': ('kOm', 'кОм'),
         'C': ('Kl', 'Кл'), 'μC': ('mkKl', 'мкКл'), 'nC': ('nKl', 'нКл'), 'F': ('F', 'Ф'), 'μF': ('mkF', 'мкФ'), 'nF': ('nF', 'нФ'), 'pF': ('pF', 'пФ'), 'T': ('Tl', 'Тл'), 'mT': ('mTl', 'мТл'), 'Wb': ('Vb', 'Вб'),
         'H': ('Gn', 'Гн'), 'mH': ('mGn', 'мГн'), 'Hz': ('Gts', 'Гц'), 'kHz': ('kGts', 'кГц'), 'MHz': ('MGts', 'МГц'), 'eV': ('eV', 'эВ'), 'MeV': ('MeV', 'МэВ'), 'rad': ('rad', 'рад'), 'u': ('m.a.b.', 'а.е.м.'), 'L': ('l', 'л'),
         'rev': ('ayl', 'об'), 'm³': ('m³', 'м³'), 'cm³': ('sm³', 'см³'), 'm²': ('m²', 'м²'), 'cm²': ('sm²', 'см²'), 'kWh': ('kVt·soat', 'кВт·ч'), 'yr': ('yil', 'лет'), 'day': ('sutka', 'сут')}
def _unit1(tok, li):
    if li == 2 or re.fullmatch(r'[\d.,]+', tok): return tok
    m = re.fullmatch(r'(.+?)([²³⁻¹]*)', tok); base, pw = m.group(1), m.group(2)
    if tok in _UNIT: return _UNIT[tok][li]
    if base in _UNIT: return _UNIT[base][li] + pw
    raise KeyError('unknown unit [' + tok + ']')
def _units(s, li):
    return re.sub(r'\[([^\]\s]+)\]', lambda m: re.sub(r'[^/·()]+', lambda t: _unit1(t.group(0), li), m.group(1)), s)
def _pj(v):   # (uz, ru, en) tuples -> {uz, ru, en} with units localised; dicts and lists recursively; functions dropped
    if isinstance(v, tuple) and len(v) == 3 and all(isinstance(x, str) for x in v): d = ml(v); return {k: _units(d[k], i) for i, k in enumerate(L3)}
    if isinstance(v, str):
        if '[' in v: d = ml(v); return {k: _units(d[k], i) for i, k in enumerate(L3)}
        return v
    if isinstance(v, (tuple, list)): return [_pj(x) for x in v]
    if isinstance(v, dict): return {k: _pj(x) for k, x in v.items() if not callable(x)}
    return v
_PTHI = os.path.join(APP, 'physics', 'theory_img')
def _pth(b):   # a physics theory block: [title, text] or [title, text, {k, cap, a, w, wd}] (wd: the picture spans the page)
    for t in (b[0], b[1]) + ((b[2]['cap'],) if len(b) > 2 else ()):
        assert isinstance(t, tuple) and len(t) == 3 and all(isinstance(x, str) and x.strip() for x in t), ('physics theory text needs uz, ru, en', b[0])
    if len(b) < 3: return [[_pj(b[0]), _pj(b[1])]]
    k = b[2]['k']; w, h = _webp_size(os.path.join(_PTHI, k + '.webp'))
    wd = b[2].get('wide') or w / h >= 1.6
    pic = dict(k=k, cap=_pj(b[2]['cap']), a=round(w / h, 3), w=w, **({'wd': 1} if wd else {}))
    # a wide picture (a whole slide) with a long text gets its own page and the text the next one, so neither is shrunk
    # until a projected board cannot read it
    if wd and len(b[1][0]) > 320: return [[_pj(b[0]), _pj(('', '', '')), pic], [_pj(b[0]), _pj(b[1])]]
    return [[_pj(b[0]), _pj(b[1]), pic]]
def _ptopic(x):
    d = _pj({k: v for k, v in x.items() if k != 'th'}); d['th'] = [p for b in x['th'] for p in _pth(b)]; return d
_pcourses = [dict(id='s1', ic='⚙️', t=ml(("1-semestr: mexanika, issiqlik, elektr", '1-й семестр: механика, теплота, электричество', 'Semester 1: mechanics, heat, electricity')), topics=[_ptopic(x) for x in _PS1.TOPICS])]
if _PS2: _pcourses.append(dict(id='s2', ic='🔭', t=ml(("2-semestr: to'lqinlar, optika, kvant, yadro", '2-й семестр: волны, оптика, кванты, ядро', 'Semester 2: waves, optics, quanta, nuclei')), topics=[_ptopic(x) for x in _PS2.TOPICS]))
phys = dict(courses=_pcourses)
_papps = ''.join(open(f).read() for f in sorted(glob.glob(os.path.join(APP, 'physics', 'apps_*.js'))))
w = open(os.path.join(APP, 'physics', 'physics.html')).read()
w = (w.replace('/*SUPA*/', SUPA).replace('/*COMMON*/', common.replace('</', '<\\/')).replace('/*PUNITS*/', open(os.path.join(APP, 'physics', 'units.js')).read().replace('</', '<\\/')).replace('/*PSTAGE*/', open(os.path.join(APP, 'physics', 'phys_stage.js')).read().replace('/*PAPPS*/', _papps).replace('</', '<\\/'))
      .replace('/*PHYS*/null', json.dumps(phys, ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/')))
w = w.replace('</title>', '</title>\n' + icon, 1)
# movement on the theory pictures: what moves on each one is in app/physics/pic_spec.js
w = w.replace('</body>', '<script>' + (_PM + open(os.path.join(APP, 'physics', 'pic_spec.js')).read()).replace('</', '<\\/') + '</script>\n</body>', 1)
open(os.path.join(DIST, 'physics.html'), 'w').write(w)
# real 3D models for the Physics desk (Sketchfab, CC BY 4.0; app/physics/models/LICENSE.md), loaded as phys/m/<name>.js
shutil.copytree(os.path.join(APP, 'physics', 'models'), os.path.join(DIST, 'phys', 'm'), dirs_exist_ok=True)
shutil.copytree(_PTHI, os.path.join(DIST, 'phys', 'th'), dirs_exist_ok=True, ignore=shutil.ignore_patterns('*.md'))   # the theory's pictures (the teacher's presentations)
print('built physics.html', len(w), 'topics', sum(len(c['topics']) for c in phys['courses']))

# the Computer literacy subject (content/computer/pc.py -> pc.html): a 3D PC builder in the owner's reference style (cream
# blueprint, isometric bench, lessons strip, inspector with a system log): real CC BY parts (app/computer/models/LICENSE.md),
# a lesson with hints (where and how), then a test without hints that is checked when the student presses Complete.
import content.computer.pc as _PC
def _cj(v):   # (uz, ru, en) tuples -> {uz, ru, en} (the English text is written with its own number style, so no en_dec here)
    if isinstance(v, tuple) and len(v) == 3 and all(isinstance(x, str) for x in v): return dict(zip(L3, v))
    if isinstance(v, (tuple, list)): return [_cj(x) for x in v]
    if isinstance(v, dict): return {k: _cj(x) for k, x in v.items() if x is not None}
    return v
pcd = dict(parts=_cj(_PC.PARTS), steps=_cj(_PC.STEPS), checks=_cj(_PC.CHECKS), ui=_cj(_PC.UI), zones=_cj(_PC.ZONES), feat=_cj(_PC.FEAT), faults=_cj(_PC.FAULTS))
w = open(os.path.join(APP, 'computer', 'pc.html')).read()
w = (w.replace('/*SUPA*/', SUPA).replace('/*COMMON*/', common.replace('</', '<\\/'))
      .replace('/*PCJS*/', open(os.path.join(APP, 'computer', 'pc.js')).read().replace('</', '<\\/'))
      .replace('/*PC*/null', json.dumps(pcd, ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/')))
w = w.replace('</title>', '</title>\n' + icon, 1)
open(os.path.join(DIST, 'pc.html'), 'w').write(w)
shutil.copytree(os.path.join(APP, 'computer', 'models'), os.path.join(DIST, 'pc', 'm'), dirs_exist_ok=True)
print('built pc.html', len(w), 'parts', len(pcd['parts']), 'lessons', len(pcd['steps']))

# the IT courses (content/it/: System architecture -> arch.html, Cybersecurity -> security.html): one engine (app/it/it.js), the
# layout of the owner's reference video (2026-12-29): course tree, live numbers over an isometric 3D scene, the step card, the steps
import importlib
_ITJS = open(os.path.join(APP, 'it', 'it.js')).read().replace('</', '<\\/')
for _mod, _page in (('arch', 'arch.html'), ('sec', 'security.html')):
    _IT = importlib.import_module('content.it.' + _mod)
    def _ij(v):   # (uz, ru, en) -> {uz, ru, en}; functions (the answer checks) are left out
        if isinstance(v, tuple) and len(v) == 3 and all(isinstance(x, str) for x in v): return dict(zip(L3, v))
        if isinstance(v, (tuple, list)): return [_ij(x) for x in v]
        if isinstance(v, dict): return {k: _ij(x) for k, x in v.items() if x is not None and not callable(x)}
        return v
    itd = dict(id=_IT.ID, t=_ij(_IT.TITLE), short=_ij(_IT.SHORT), mods=_ij(_IT.MODS), src=[list(x) for x in _IT.SRC])
    w = open(os.path.join(APP, 'it', 'it.html')).read()
    w = (w.replace('/*TITLE*/', _IT.TITLE[0]).replace('/*SHORT*/', _IT.SHORT[0]).replace('/*DESC*/', _IT.TITLE[2] + ': 80-minute lessons with an interactive 3D scene, formulas, worked examples and a quiz, in Uzbek, Russian and English.')
          .replace('/*SUPA*/', SUPA).replace('/*COMMON*/', common.replace('</', '<\\/')).replace('/*ITJS*/', _ITJS)
          .replace('/*IT*/null', json.dumps(itd, ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/')))
    w = w.replace('</title>', '</title>\n' + icon, 1)
    open(os.path.join(DIST, _page), 'w').write(w)
    print('built', _page, len(w), 'lessons', sum(len(m['lessons']) for m in itd['mods']))

# every subject's courses and topic titles, for the home page (one design for all subjects: chapters/courses that open
# their topics, owner 2026-12-22) and the panel's Topics tab (each topic of every subject can be opened or closed)
subjc = dict(bio=[dict(id=c['id'], ic=c['ic'], year=c['year'], t=c['t'], topics=[x['t'] for x in c['topics']]) for c in biol['courses']],
             hist=[dict(id=c['id'], ic=c['ic'], t=c['t'], topics=[x['t'] for x in c['topics']]) for c in hist['courses']],
             phys=[dict(id=c['id'], ic=c['ic'], t=c['t'], topics=[x['t'] for x in c['topics']]) for c in phys['courses']])
for name in ('index.html', 'admin.html', 'settings.html'):
    f = os.path.join(DIST, name)
    if os.path.exists(f):
        w = open(f).read(); open(f, 'w').write(w.replace('/*SUBJC*/null', json.dumps(subjc, ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/')))
print('subjects catalogue:', {k: sum(len(c['topics']) for c in v) for k, v in subjc.items()})

# the 3D encyclopedia (app/encyclopedia/, owner 2026-12-29): one volume per subject, every topic a spread inside it; a topic is
# its title, its course, the first sentences of its "why" and the page that teaches it
import re as _re
_TEXM = [(r'\tfrac12', '½'), (r'\approx', '≈'), (r'\ln', 'ln'), (r'\pi', 'π'), (r'\sin', 'sin'), ('^2', '²'), ('^n', 'ⁿ'), ('^x', 'ˣ'), ("''", '″')]
def _plain(v):
    v = v or ''
    def m(x):
        x = x.group(1)
        for a, b in _TEXM: x = x.replace(a, b)
        return x.replace('\\', '').replace('{', '').replace('}', '')
    v = _re.sub(r'\$([^$]+)\$', m, v)
    return _re.sub(r'\*\*|__|`', '', _re.sub(r'<[^>]+>', '', v)).strip()
def _short(v, n):   # the first whole sentences that fit in n characters
    v = _plain(v); out = ''
    for sn in _re.split(r'(?<=[.!?…])\s+', v):
        if out and len(out) + len(sn) + 1 > n: break
        out = (out + ' ' + sn).strip()
    return out if len(out) <= n + 40 else out[:n].rsplit(' ', 1)[0] + '…'
def _txt(d, n): d = d if isinstance(d, dict) else {}; return {l: _short(d.get(l, ''), n) for l in L3}
def _book(id, t, c, why, ic, href, sub=None):
    return dict(id=id, t=t, c=c, ic=ic, h=href, s=_txt(why, 230), p=_txt(why, 620), **({'u': sub} if sub else {}))
_ROM = {1: 'I', 2: 'II', 3: 'III', 4: 'IV', 5: 'V', 6: 'VI', 7: 'VII'}
_CHIC = {1: 'ℂ', 2: 'ƒ′', 3: '∫', 4: '∬', 5: 'Σ', 6: 'dy', 7: '∂'}
ency = [dict(id='math', ic='∫', t=ml(('Matematika', 'Математика', 'Mathematics')),
             courses=[dict(id='ch%d' % ch, ic=_ROM[ch], t=chs[ch] if isinstance(chs, dict) else chs[ch - 1]) for ch in sorted({x['ch'] for x in out})],
             books=[_book(x['id'], x['t'], 'ch%d' % x['ch'], x['why'], _CHIC.get(x['ch'], '∫'), 'index.html#' + x['id'], x.get('sub')) for x in out]),
        dict(id='bio', ic='🧬', t=ml(('Biologiya', 'Биология', 'Biology')),
             courses=[dict(id=c['id'], ic=c['ic'], t=c['t']) for c in biol['courses']],
             books=[_book('%s.%d' % (c['id'], k + 1), x['t'], c['id'], x['why'], c['ic'], 'biology.html#%s.%d' % (c['id'], k + 1)) for c in biol['courses'] for k, x in enumerate(c['topics'])]),
        dict(id='hist', ic='🏛️', t=ml(('Tarix', 'История', 'History')),
             courses=[dict(id=c['id'], ic=c['ic'], t=c['t']) for c in hist['courses']],
             books=[_book('%s.%d' % (c['id'], k + 1), x['t'], c['id'], x['why'], x.get('ic') or c['ic'], 'history.html#%s.%d' % (c['id'], k + 1)) for c in hist['courses'] for k, x in enumerate(c['topics'])]),
        dict(id='phys', ic='⚛️', t=ml(('Fizika', 'Физика', 'Physics')),
             courses=[dict(id=c['id'], ic=c['ic'], t=c['t']) for c in phys['courses']],
             books=[_book('%s.%d' % (c['id'], k + 1), x['t'], c['id'], x['why'], x.get('ic') or c['ic'], 'physics.html#%s.%d' % (c['id'], k + 1)) for c in phys['courses'] for k, x in enumerate(c['topics'])])]
# the biology 3D pages (owner, 2026-12-29: the home page shows the subjects only, so these open from the biology volume)
_B3 = [('body', 'body.html', '🧠', ('Odam tanasi 3D', 'Тело человека 3D', 'The human body in 3D'), ("80 dan ortiq a'zo, shifokorlar va olimlar.", 'Более 80 органов, врачи и учёные.', 'More than 80 organs, doctors and scientists.')),
       ('organs', 'organs.html', '🔬', ("3D a'zolar kutubxonasi", 'Библиотека органов в 3D', '3D organ library'), ("Barcha a'zolar 3D ko'rinishda: qismlari, faktlar, ichki tuzilishi (skaner).", 'Все органы в 3D: части, факты, внутреннее строение (скан).', 'Every organ in 3D: parts, facts, inner structure (scan).')),
       ('dental', 'dental.html', '🦷', ('Stomatologiya', 'Стоматология', 'Dentistry'), ('Tishlar 3D: tuzilishi, turlari, kasalliklar, davolash, test.', 'Зубы в 3D: строение, виды, болезни, лечение, тест.', 'Teeth in 3D: structure, types, diseases, treatment, quiz.')),
       ('cells', 'cells.html', '🧫', ('Hujayra arxitekturasi', 'Архитектура клетки', 'Cell architecture'), ("5 hujayra 3D: o'simlik, hayvon, leykotsit, neyron, DNK.", '5 клеток в 3D: растительная, животная, лейкоцит, нейрон, ДНК.', '5 cells in 3D: plant, animal, white blood cell, neuron, DNA.'))]
ency[1]['courses'].insert(0, dict(id='b3d', ic='🧠', t=ml(("3D bo'limlar", '3D-разделы', '3D sections'))))
ency[1]['books'][:0] = [_book('b3d-' + i, ml(t), 'b3d', ml(w), ic, h) for i, h, ic, t, w in _B3]
_itc, _itb = [], []
# Computer literacy (pc.html, content/computer/pc.py): its 18 lesson steps, each opening the PC builder's lesson (owner,
# 2026-12-29: pressing Information technology opens the volume with all three courses inside)
_PC = importlib.import_module('content.computer.pc')
_itc.append(dict(id='pc', ic='🛠️', t=ml(('Kompyuter savodxonligi', 'Компьютерная грамотность', 'Computer literacy'))))
for _st in _PC.STEPS:
    _itb.append(_book('pc-' + _st['id'], ml(_st['t']), 'pc', ml(_st['d']), _st['ic'], 'pc.html#learn'))
for _mod, _page, _ic in (('arch', 'arch.html', '🧩'), ('sec', 'security.html', '🛡️')):
    _IT = importlib.import_module('content.it.' + _mod)
    _itc.append(dict(id=_mod, ic=_ic, t=_ij(_IT.TITLE)))
    for _m in _IT.MODS:
        for _l in _m['lessons']:
            _sub = _ij(_l['sub']); _itb.append(_book(_l['id'], _ij(_l['t']), _mod, _sub, _ic, _page + '#' + _l['id']))
ency.append(dict(id='it', ic='🖥️', t=ml(('Axborot texnologiyalari', 'Информационные технологии', 'Information technology')), courses=_itc, books=_itb))
for _s in ency:   # every book and course in three languages, and no empty "why"
    for _b in _s['books']:
        assert all(_b['t'].get(l) and _b['s'].get(l) for l in L3), ('encyclopedia: missing text', _s['id'], _b['id'])
w = open(os.path.join(APP, 'encyclopedia', 'encyclopedia.html')).read()
w = (w.replace('/*SUPA*/', SUPA).replace('/*COMMON*/', common.replace('</', '<\\/'))
      .replace('/*ENCYJS*/', open(os.path.join(APP, 'encyclopedia', 'ency.js')).read().replace('</', '<\\/'))
      .replace('/*ENCY*/null', json.dumps(ency, ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/')))
w = w.replace('</title>', '</title>\n' + icon, 1)
open(os.path.join(DIST, 'encyclopedia.html'), 'w').write(w)
print('built encyclopedia.html', len(w), {s['id']: len(s['books']) for s in ency})

# the old-browser guard (app/web/guard.js), inline at the top of every page: a browser that cannot run the pages' modules
# shows a bar that says so, instead of a page whose buttons look dead (classroom touch boards, 2026-12-22)
guard = '<script>' + open(os.path.join(APP, 'web', 'guard.js')).read().replace('</', '<\\/') + '</script>'
# then the loading screens (app/web/loader.js): each subject its own animated drawing while the page loads
guard += '\n<script>' + open(os.path.join(APP, 'web', 'loader.js')).read().replace('</', '<\\/') + '</script>'
# and the arrow navigation of every 3D view (app/web/nav3d.js): arrow keys and an arrow pad, smooth while held, never under the floor
guard += '\n<script>' + open(os.path.join(APP, 'web', 'nav3d.js')).read().replace('</', '<\\/') + '</script>'
# and the still rule (app/web/still.js): a 3D view is drawn only when something on it changed, so a page at rest costs nothing
guard += '\n<script>' + open(os.path.join(APP, 'web', 'still.js')).read().replace('</', '<\\/') + '</script>'
# and the clearest view of a crowded step (app/web/view.js): the camera turns, up to a view from above, so labels do not cover each other
guard += '\n<script>' + open(os.path.join(APP, 'web', 'view.js')).read().replace('</', '<\\/') + '</script>'
# taps beside small controls and long presses on touch boards (app/web/touch.js)
guard += '\n<script>' + open(os.path.join(APP, 'web', 'touch.js')).read().replace('</', '<\\/') + '</script>'
# arrows (‹ › and the like) sit in the middle of their buttons on every page (app/web/chev.js, MAT-22)
guard += '\n<script>' + open(os.path.join(APP, 'web', 'chev.js')).read().replace('</', '<\\/') + '</script>'
# every 3D view turns all the way round, over the top too (app/web/turn360.js)
guard += '\n<script>' + open(os.path.join(APP, 'web', 'turn360.js')).read().replace('</', '<\\/') + '</script>'
# the full-screen picture viewer: wheel, Ctrl and pinch zoom, drag to move (app/web/zoomview.js)
guard += '\n<script>' + open(os.path.join(APP, 'web', 'zoomview.js')).read().replace('</', '<\\/') + '</script>'
# light and dark theme on every page, a ☾ / ☀ button in each UZ RU EN switch (app/web/theme.js)
guard += '\n<script>' + open(os.path.join(APP, 'web', 'theme.js')).read().replace('</', '<\\/') + '</script>'
# the last lesson opened, for the home page's "continue" tile (app/web/last.js)
guard += '\n<script>' + open(os.path.join(APP, 'web', 'last.js')).read().replace('</', '<\\/') + '</script>'
# and offline after one visit (app/web/offline.js + sw.js, Jira MAT-8)
guard += '\n<script>' + open(os.path.join(APP, 'web', 'offline.js')).read().replace('</', '<\\/') + '</script>'
for name in sorted(os.listdir(DIST)):
    if name.endswith('.html') and name != 'check.html':
        f = os.path.join(DIST, name); w = open(f).read()
        assert '<meta charset="utf-8">' in w, name
        open(f, 'w').write(w.replace('<meta charset="utf-8">', '<meta charset="utf-8">\n' + guard, 1))
print('old-browser guard and loading screens on every page')
