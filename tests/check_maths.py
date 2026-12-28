# The maths gate (CI job "Maths"). Exits 1 if any answer is wrong.
#  1. Every worked example in content/topics (167; 1.1 has 12): runs its chk=lambda: ... (SymPy),
#     and the numbers quoted in the per-subsection lessons (content/topics/sections.py, SECTION_CHECKS).
#  2. Every quiz question in content/quiz (225): checks the marked answer against its machine check `c`.
import copy, os, sys
from sympy import *
from sympy.calculus.util import maximum, minimum
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, ROOT)

# ---- 1. worked examples ----
from content.topics import TOPICS, MORE
bad = n_ex = 0
for T_ in TOPICS:
    for i, e in enumerate(T_['ex'] + MORE[T_['id']]['ex']):
        n_ex += 1
        try: ok = bool(e['chk']())
        except Exception as er: ok = False; print('ERR', T_['id'], i + 1, er)
        if not ok: bad += 1; print('FAIL', T_['id'], 'example', i + 1)
from content.topics.sections import SECTION_CHECKS
for name, c in SECTION_CHECKS:
    n_ex += 1
    try: ok = bool(c())
    except Exception as er: ok = False; print('ERR', name, er)
    if not ok: bad += 1; print('FAIL lesson check', name)
print(len(TOPICS), 'topics,', n_ex, 'worked examples and lesson checks,', bad, 'failed')

# ---- 2. quiz questions ----
# The checks `c` are strings evaluated in this namespace, so these names must stay as they are.
x, y, z, t, n = symbols('x y z t n', real=True)
r = symbols('r', positive=True)
from content.quiz import LESSONS, ADD
LESSONS=copy.deepcopy(LESSONS)
for L in LESSONS:
    a=ADD[(L['sem'],L['code'])]
    L['qs']=L['qs']+a['q2']+[dict(q,_pr=1) for q in a['pr']['steps']]

NS = dict(globals())
NS.update(x=x, y=y, z=z, t=t, n=n, r=r, maximum=maximum, minimum=minimum)

def ev(s):
    return eval(s, NS)

def same(a, b):
    try:
        if a == b:
            return True
        if a in (oo, -oo) or b in (oo, -oo):
            return False
        d = simplify(a - b)
        if d == 0:
            return True
        return False
    except Exception:
        return False

fails, manual, total = [], [], 0
for L in LESSONS:
    for i, q in enumerate(L["qs"]):
        total += 1
        tag = f'S{L["sem"]}-{L["code"]} q{i+1}'
        c = q["c"]
        try:
            if "anti" in c:
                f = ev(c["anti"])
                ok = []
                for o in c["ox"]:
                    if o == "None":
                        ok.append(False); continue
                    ok.append(simplify(diff(ev(o), x) - f) == 0)
                if ok.index(True) != q["a"] or sum(ok) != 1:
                    fails.append((tag, "anti", ok))
            elif "val" in c and q["k"] == "mc":
                v = ev(c["val"])
                ok = [same(v, ev(o)) for o in c["ox"]]
                if sum(ok) != 1 or ok.index(True) != q["a"]:
                    fails.append((tag, "val", v, ok))
            elif "val" in c and q["k"] == "num":
                v = ev(c["val"])
                fv = float(N(v))
                if abs(fv - q["a"]) > max(q["tol"], 1e-9):
                    fails.append((tag, "num", fv, q["a"]))
            elif "py" in c:
                if c["py"].strip() == "True":
                    manual.append(tag)
                elif not ev(c["py"]):
                    fails.append((tag, "py"))
        except Exception as e:
            fails.append((tag, "error", repr(e)))

# generated practice problems (content/topics/gen.py, Jira MAT-5): `val` is the problem written for SymPy; its value must be the
# typed answer, or exactly one choice, the one marked right. Plain symbols here: x**2+4=0 has no real roots.
from content.topics.gen import GEN, SET
GNS = dict(vars(__import__('sympy'))); GNS.update(x=Symbol('x'), n=Symbol('n'))
def gsame(a, b):
    if isinstance(a, (list, tuple)) or isinstance(b, (list, tuple)):
        return isinstance(a, (list, tuple)) and isinstance(b, (list, tuple)) and len(a) == len(b) and all(any(gsame(p, q) for q in b) for p in a)
    if a in (oo, -oo) or b in (oo, -oo): return a == b
    return simplify(expand_complex(a - b)) == 0
n_gen = 0
for tid, lst in GEN.items():
    per = {}
    for i, p in enumerate(lst):
        n_gen += 1; tag = f'gen {tid} #{i} {p["val"]}'
        try:
            v = eval(p['val'], GNS)
            if p['k'] == 'num':
                c = complex(N(v))
                if abs(c.real - p['v'][0]) > 1e-9 or abs(c.imag - p['v'][1]) > 1e-9: fails.append((tag, 'num', c, p['v']))
            else:
                ok = [gsame(v, eval(o, GNS)) for o in p['ox']]
                if sum(ok) != 1 or ok.index(True) != p['ans'] or len(set(p['opts'])) != len(p['opts']) or len(p['opts']) < 3: fails.append((tag, 'mc', ok, p['opts']))
            if len(p['q']) != 3 or not all(p['q']): fails.append((tag, 'lang'))
        except Exception as e:
            fails.append((tag, 'error', repr(e)))
        per[p['tp']] = per.get(p['tp'], 0) + 1
    if not 10 <= SET <= 20 or len(lst) < SET or not any(p['k'] == 'mc' for p in lst) or not any(p['k'] == 'num' for p in lst):
        fails.append(('gen ' + tid, 'set', len(lst)))
print("generated problems:", n_gen, "in", len(GEN), "topics")
print("quiz questions:", total)
print("manual (conceptual):", manual)
print("FAILS:", len(fails))
for f in fails:
    print(" ", f)
raise SystemExit(1 if fails or bad else 0)
