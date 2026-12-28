# The Physics subject's data (content/physics): every worked example's chk() is true, every topic is whole in three
# languages, every unit marker is one the build knows, quiz answers are in range, and each LAB has as many steps as the
# apparatus it names (APP.<name> = ... { n: N } in app/physics/apps_*.js). Prints "0 failed"; exits 1 otherwise.
import glob, os, re, sys
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, ROOT)
import content.physics.sem1 as S1
try:
    import content.physics.sem2 as S2
except ImportError:
    S2 = None

fails = []
def check(name, ok, info=''):
    if not ok: fails.append(name); print('FAIL', name, info)

# the apparatus and their step counts, read from the JS
js = ''.join(open(f).read() for f in sorted(glob.glob(os.path.join(ROOT, 'app', 'physics', 'apps_*.js'))))
NS = {}
for m in re.finditer(r'APP\.(\w+) = function', js):
    nxt = js.find('APP.', m.end()); seg = js[m.end(): nxt if nxt > 0 else len(js)]
    n = re.search(r'\{ n: (\d+)', seg); NS[m.group(1)] = int(n.group(1)) if n else None

# the build's unit table
src = open(os.path.join(ROOT, 'build', 'build_site.py')).read()
UNITS = set(re.findall(r"'([^']+)': \('", src[src.index('_UNIT = {'): src.index('def _unit1')]))
def units_ok(s):
    for u in re.findall(r'\[([^\]\s]+)\]', s):
        for tok in re.findall(r'[^/·()]+', u):
            base = re.sub(r'[²³⁻¹]+$', '', tok)
            if not re.fullmatch(r'[\d.,]+', tok) and tok not in UNITS and base not in UNITS: return u
    return None

def tri(v):
    return isinstance(v, tuple) and len(v) == 3 and all(isinstance(x, str) and x.strip() for x in v)

def walk(v, out):
    if isinstance(v, tuple) and len(v) == 3 and all(isinstance(x, str) for x in v): out.extend(v)
    elif isinstance(v, str): out.append(v)
    elif isinstance(v, (list, tuple)): [walk(x, out) for x in v]
    elif isinstance(v, dict): [walk(x, out) for k, x in v.items() if not callable(x) and not (k == 'k' and 'cap' in v)]   # a picture's file key is not text

n_ex = n_tp = 0
for sem, mod in (('s1', S1), ('s2', S2)):
    if not mod: continue
    ids = [t['id'] for t in mod.TOPICS]
    check(f'{sem}: topic ids are unique', len(ids) == len(set(ids)), str(ids))
    for t in mod.TOPICS:
        n_tp += 1; tid = sem + ' ' + t['id']
        check(f'{tid}: title and why in three languages', tri(t['t']) and tri(t['why']))
        check(f'{tid}: every theory slide has a title and text in three languages', all(tri(x[0]) and tri(x[1]) for x in t['th']))
        pics = [x[2] for x in t['th'] if len(x) > 2]   # pictures from the teacher's presentations (80-minute theory)
        check(f'{tid}: every theory picture exists and has a caption in three languages', all(tri(g['cap']) and os.path.exists(os.path.join(ROOT, 'app', 'physics', 'theory_img', g['k'] + '.webp')) for g in pics))
        for i, e in enumerate(t['ex']):
            n_ex += 1
            try: ok = e['chk']() is True
            except Exception as x: ok = False; print(x)
            check(f'{tid}: example {i + 1} is right (chk)', ok)
            check(f'{tid}: example {i + 1} has its problem and answer in three languages', tri(e['q']) and tri(e['ans']))
            for s in e['sol']:
                check(f'{tid}: example {i + 1}: a solution line in plain text is formula-only (no Uzbek words)', tri(s) or not re.search(r"[a-z]{4,}", re.sub(r'\[[^\]]*\]|sin|cos|tan|exp|ln|log|const', '', s)), s)
        for i, q in enumerate(t['quiz']):
            check(f'{tid}: quiz {i + 1} is whole in three languages', tri(q['q']) and tri(q['why']) and all(tri(a) for a in q['a']) and 0 <= q['ok'] < len(q['a']))
        pg = t['page']
        check(f'{tid}: the page question has its answer index in range', 0 <= pg['ok'] < len(pg['opts']) and tri(pg['q']) and tri(pg['ans']))
        sc = t['sc']; a = sc['a']
        check(f'{tid}: its apparatus APP.{a} exists', a in NS, a)
        check(f'{tid}: APP.{a} has as many steps as the LAB ({NS.get(a)} vs {len(sc["st"])})', NS.get(a) == len(sc['st']))
        check(f'{tid}: every step has a title and a caption in three languages', all(tri(s['t']) and tri(s['d']) for s in sc['st']))
        check(f'{tid}: every step has its why-it-happens note in three languages', all(tri(s.get('w')) for s in sc['st']))
        strs = []; walk(t, strs)
        bad = [u for u in (units_ok(s) for s in strs) if u]
        check(f'{tid}: every [unit] is in the build table', not bad, str(bad))
        check(f'{tid}: no code-style formulas (^ or _ outside units)', not [s for s in strs if re.search(r'\^|[A-Za-zℰ]_[A-Za-z]', s)], str([s for s in strs if re.search(r'\^|[A-Za-zℰ]_[A-Za-z]', s)][:3]))

print(f'check_physics: {n_tp} topics, {n_ex} worked examples, {len(fails)} failed')
print('0 failed' if not fails else f'{len(fails)} failed')
sys.exit(1 if fails else 0)
