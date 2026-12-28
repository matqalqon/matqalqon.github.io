# Generated practice problems (Jira MAT-5): the teacher wants 10-20 new problems per topic for students aiming at grades 4-5.
# Each template makes problems from random small numbers. The build draws a bank of them (fixed seeds, so the build is the same
# every time); the page picks a new set of 12 from the bank on each press of "New set" and shuffles the choices.
#
# Every problem carries `val`, the problem itself written for SymPy (a limit, a product, an argument ...), not its answer.
# tests/check_maths.py evaluates `val` with SymPy and checks that it equals the typed answer `v`, or that exactly one choice
# in `ox` equals it and that it is the one marked `ans`. The answers here are worked out by hand (integers and fractions),
# so the check is independent.
#   k='mc': ox = choices as SymPy strings, opts = the same in LaTeX, ans = the right one
#   k='num': v = [re, im] of the answer (typed; complex answers like 3-2i are accepted), a = the answer in LaTeX
import random
from fractions import Fraction as Fr

def fr(x):   # LaTeX of an int or Fraction
    x = Fr(x)
    if x.denominator == 1: return str(x.numerator)
    s = '-' if x < 0 else ''
    return f'{s}\\dfrac{{{abs(x.numerator)}}}{{{x.denominator}}}'

def cx(a, b):   # LaTeX of a+bi (ints)
    if b == 0: return str(a)
    bi = ('' if abs(b) == 1 else str(abs(b))) + 'i'
    if a == 0: return ('-' if b < 0 else '') + bi
    return f"{a}{'-' if b < 0 else '+'}{bi}"

def cs(a, b): return f'({a})+({b})*I'   # SymPy string of a+bi

def nz(r, lo=-6, hi=6):
    while True:
        v = r.randint(lo, hi)
        if v: return v

C3 = lambda uz, ru, en: (uz, ru, en)
def comp(e): return C3(f'Hisoblang: ${e}$', f'Вычислите: ${e}$', f'Compute: ${e}$')
def lim(e): return C3(f'Limitni toping: ${e}$', f'Найдите предел: ${e}$', f'Find the limit: ${e}$')

def mc(q, right, wrong, sec, val, r):
    """right/wrong: (sympy string, latex). Keeps 4 distinct choices, shuffled by the bank's seed (the page shuffles again)."""
    seen, ch = {right[1]}, [right]
    for w in wrong:
        if w[1] not in seen and len(ch) < 4: seen.add(w[1]); ch.append(w)
    r.shuffle(ch)
    return dict(k='mc', q=q, sec=sec, val=val, ox=[c[0] for c in ch], opts=[c[1] for c in ch], ans=ch.index(right))

def num(q, v, a, sec, val):
    v = [float(Fr(v[0])), float(Fr(v[1]))]
    return dict(k='num', q=q, sec=sec, val=val, v=v, a=a)

# ---------- 1.1 Complex numbers ----------
TRIPLES = [(3, 4), (4, 3), (6, 8), (8, 6), (5, 12), (12, 5), (8, 15), (15, 8)]
def c_mod(r):
    a, b = r.choice(TRIPLES); a *= r.choice([1, -1]); b *= r.choice([1, -1]); m = int((a * a + b * b) ** 0.5)
    return num(C3(f'$z={cx(a, b)}$ sonining modulini toping: $|z|$', f'Найдите модуль числа $z={cx(a, b)}$: $|z|$', f'Find the modulus of $z={cx(a, b)}$: $|z|$'),
               [m, 0], str(m), '1.1.1', f'Abs({cs(a, b)})')

ARGS = [('1', '1', 'pi/4', '\\dfrac{\\pi}{4}'), ('-1', '1', '3*pi/4', '\\dfrac{3\\pi}{4}'), ('-1', '-1', '-3*pi/4', '-\\dfrac{3\\pi}{4}'),
        ('1', '-1', '-pi/4', '-\\dfrac{\\pi}{4}'), ('1', 'sqrt(3)', 'pi/3', '\\dfrac{\\pi}{3}'), ('sqrt(3)', '1', 'pi/6', '\\dfrac{\\pi}{6}'),
        ('-1', 'sqrt(3)', '2*pi/3', '\\dfrac{2\\pi}{3}'), ('-sqrt(3)', '1', '5*pi/6', '\\dfrac{5\\pi}{6}'), ('0', '1', 'pi/2', '\\dfrac{\\pi}{2}'),
        ('-1', '0', 'pi', '\\pi'), ('0', '-1', '-pi/2', '-\\dfrac{\\pi}{2}'), ('sqrt(3)', '-1', '-pi/6', '-\\dfrac{\\pi}{6}')]
def zl(re_, im_, k):   # LaTeX of k*re_ + k*im_*i, parts from ARGS
    def coef(x):
        neg = x.startswith('-'); x = x.lstrip('-')
        if x == '0': return None
        body = (str(k) if k != 1 else '') + ('\\sqrt3' if x == 'sqrt(3)' else '')
        return ('-' if neg else ''), (body or '1')
    a, b = coef(re_), coef(im_); out = ''
    if a: out = a[0] + a[1]
    if b:
        bb = ('' if b[1] == '1' else b[1]) + ('\\,i' if b[1].endswith('sqrt3') else 'i')
        out += (b[0] or ('+' if out else '')) + bb
    return out
def c_arg(r):
    re_, im_, ang, al = r.choice(ARGS); k = r.randint(1, 4); z = zl(re_, im_, k)
    wrong = [x for x in ARGS if x[2] != ang]; r.shuffle(wrong)
    return mc(C3(f'$z={z}$ sonining bosh argumentini toping', f'Найдите главный аргумент числа $z={z}$', f'Find the principal argument of $z={z}$'),
              (ang, al), [(w[2], w[3]) for w in wrong], '1.1.2', f'arg({k}*({re_})+{k}*({im_})*I)', r)

def c_sum(r):
    a, b, c, d = nz(r), nz(r), nz(r), nz(r); s = r.choice([1, -1]); op = '+' if s > 0 else '-'
    e = f'({cx(a, b)}){op}({cx(c, d)})'
    return num(comp(e), [a + s * c, b + s * d], cx(a + s * c, b + s * d), '1.1.3', f'({cs(a, b)}){op}({cs(c, d)})')

def c_mul(r):
    a, b, c, d = nz(r, -5, 5), nz(r, -5, 5), nz(r, -5, 5), nz(r, -5, 5)
    re_, im_ = a * c - b * d, a * d + b * c
    wrong = [(a * c + b * d, a * d + b * c), (a * c - b * d, a * d - b * c), (a * c, b * d), (a * c + b * d, a * d - b * c), (re_, -im_), (-re_, im_)]
    return mc(comp(f'({cx(a, b)})({cx(c, d)})'), (cs(re_, im_), cx(re_, im_)), [(cs(x, y), cx(x, y)) for x, y in wrong],
              '1.1.3', f'expand(({cs(a, b)})*({cs(c, d)}))', r)

def c_div(r):
    p, q, c, d = nz(r, -4, 4), nz(r, -4, 4), nz(r, -4, 4), nz(r, -4, 4)
    a, b = p * c - q * d, p * d + q * c   # (a+bi)/(c+di) = p+qi
    wrong = [(q, p), (p, -q), (-p, q), (a, b), (p + 1, q), (p, q - 1)]
    return mc(comp(f'\\dfrac{{{cx(a, b)}}}{{{cx(c, d)}}}'), (cs(p, q), cx(p, q)), [(cs(x, y), cx(x, y)) for x, y in wrong],
              '1.1.3', f'simplify(({cs(a, b)})/({cs(c, d)}))', r)

def c_conj(r):
    a, b = nz(r, -9, 9), nz(r, -9, 9)
    return num(C3(f'$z={cx(a, b)}$ bo\'lsa, $z\\cdot\\bar z$ ni hisoblang', f'Для $z={cx(a, b)}$ вычислите $z\\cdot\\bar z$', f'For $z={cx(a, b)}$ compute $z\\cdot\\bar z$'),
               [a * a + b * b, 0], str(a * a + b * b), '1.1.3', f'expand(({cs(a, b)})*conjugate({cs(a, b)}))')

def c_ipow(r):
    n = r.randint(5, 99); ch = [('1', '1'), ('I', 'i'), ('-1', '-1'), ('-I', '-i')]; right = ch[n % 4]
    return mc(comp(f'i^{{{n}}}'), right, [x for x in ch if x != right], '1.1.4', f'I**{n}', r)

def c_1ipow(r):
    n = r.randint(2, 10); z = [1, 0]
    for _ in range(n): z = [z[0] - z[1], z[0] + z[1]]   # times (1+i)
    a, b = z
    wrong = [(b, a), (-a, -b), (a, -b), (2 ** n, 0), (0, 2 ** n), (2 ** (n // 2), 2 ** (n // 2))]
    return mc(C3(f'Muavr formulasi bilan hisoblang: $(1+i)^{{{n}}}$', f'Вычислите по формуле Муавра: $(1+i)^{{{n}}}$', f'Use De Moivre\'s formula: $(1+i)^{{{n}}}$'),
              (cs(a, b), cx(a, b)), [(cs(x, y), cx(x, y)) for x, y in wrong], '1.1.4', f'expand((1+I)**{n})', r)

EXPS = [('pi/2', '\\dfrac{\\pi}{2}', '0', '1'), ('pi', '\\pi', '-1', '0'), ('-pi/2', '-\\dfrac{\\pi}{2}', '0', '-1'), ('2*pi', '2\\pi', '1', '0'),
        ('pi/3', '\\dfrac{\\pi}{3}', '1/2', 'sqrt(3)/2'), ('2*pi/3', '\\dfrac{2\\pi}{3}', '-1/2', 'sqrt(3)/2'), ('pi/6', '\\dfrac{\\pi}{6}', 'sqrt(3)/2', '1/2'),
        ('-pi/3', '-\\dfrac{\\pi}{3}', '1/2', '-sqrt(3)/2')]
def exp_val(rr, c, s):   # r*(c + s i) as (sympy, latex); r even so the halves cancel
    T = {'0': (0, ''), '1': (1, ''), '-1': (-1, ''), '1/2': (Fr(1, 2), ''), '-1/2': (Fr(-1, 2), ''), 'sqrt(3)/2': (Fr(1, 2), '\\sqrt3'), '-sqrt(3)/2': (Fr(-1, 2), '\\sqrt3')}
    def part(x):
        k, rt = T[x]; k = k * rr
        if k == 0: return '0'
        n = str(abs(k.numerator if isinstance(k, Fr) else k))
        if rt and n == '1': n = ''
        return ('-' if k < 0 else '') + n + rt
    re_, im_ = part(c), part(s)
    if im_ == '0': lx = re_
    else:
        ib = im_.lstrip('-'); ib = (ib if ib != '1' else '') + ('\\,i' if ib.endswith('sqrt3') else 'i')
        lx = (ib if im_[0] != '-' else '-' + ib) if re_ == '0' else re_ + ('-' if im_[0] == '-' else '+') + ib
    return (f'{rr}*(({c})+({s})*I)', lx)
def c_exp(r):
    rr = r.choice([2, 4, 6]); e = r.choice(EXPS); right = exp_val(rr, e[2], e[3])
    wrong = [exp_val(rr, w[2], w[3]) for w in EXPS if w != e]; r.shuffle(wrong)
    return mc(C3(f'Algebraik shaklda yozing: ${rr}e^{{i{e[1]}}}$', f'Запишите в алгебраической форме: ${rr}e^{{i{e[1]}}}$', f'Write in algebraic form: ${rr}e^{{i{e[1]}}}$'),
              right, wrong, '1.1.5', f'expand_complex({rr}*exp(I*({e[0]})))', r)

def c_quad(r):
    a, b = nz(r, -5, 5), r.randint(1, 6); p, q = -2 * a, a * a + b * b
    eq = 'x^2' + (f'{"+" if p > 0 else "-"}{abs(p)}x' if p else '') + f'+{q}=0'
    R = lambda x, y: (f'[{cs(x, y)}, {cs(x, -y)}]', f'{cx(x, y)};\\ {cx(x, -y)}')
    return mc(C3(f'Tenglamani yeching: ${eq}$', f'Решите уравнение: ${eq}$', f'Solve: ${eq}$'),
              R(a, b), [R(-a, b), R(b, a), R(a, b + 1), R(a, 2 * b)], '1.1.6', f'solve(x**2+({p})*x+({q}), x)', r)

# ---------- 2.1 Sequences and limits ----------
def poly(cs_, v):   # LaTeX of a polynomial from coefficients, highest first
    d = len(cs_) - 1; out = ''
    for i, c in enumerate(cs_):
        if not c: continue
        p = d - i; m = (v if p == 1 else f'{v}^{{{p}}}') if p else ''
        coef = str(abs(c)) if (abs(c) != 1 or not p) else ''
        out += ('-' if c < 0 else ('+' if out else '')) + coef + m
    return out or '0'
def ps(cs_, v):   # SymPy string of the same
    d = len(cs_) - 1; return '+'.join(f'({c})*{v}**{d - i}' for i, c in enumerate(cs_))

def l_ratio(r):
    a, b, c, d, e = nz(r, 1, 9), r.randint(-9, 9), r.randint(-9, 9), nz(r, 1, 9), nz(r, -9, 9)
    N, D = [a, b, c], [d, 0, e]
    return num(lim(f'\\lim\\limits_{{n\\to\\infty}}\\dfrac{{{poly(N, "n")}}}{{{poly(D, "n")}}}'), [Fr(a, d), 0], fr(Fr(a, d)), '2.1.2',
               f'limit(({ps(N, "n")})/({ps(D, "n")}), n, oo)')

def l_deg(r):
    p, q = r.choice([(1, 2), (2, 1), (2, 2), (3, 2), (2, 3), (3, 3)]); a, b = nz(r, 1, 7), nz(r, 1, 7)
    while a == b: b = nz(r, 1, 7)
    N = [a] + [r.randint(-5, 5) for _ in range(p)]; D = [b] + [r.randint(-5, 5) for _ in range(q)]; D[-1] = D[-1] or 1
    right = ('0', '0') if p < q else ('oo', '\\infty') if p > q else (f'{a}/{b}', fr(Fr(a, b)))
    ch = [('0', '0'), ('oo', '\\infty'), (f'{a}/{b}', fr(Fr(a, b))), (f'{b}/{a}', fr(Fr(b, a)))]
    return mc(lim(f'\\lim\\limits_{{n\\to\\infty}}\\dfrac{{{poly(N, "n")}}}{{{poly(D, "n")}}}'), right, [x for x in ch if x != right], '2.1.2',
              f'limit(({ps(N, "n")})/({ps(D, "n")}), n, oo)', r)

def l_sq(r):
    t = nz(r, -7, 7)
    return num(lim(f'\\lim\\limits_{{x\\to{t}}}\\dfrac{{x^2-{t * t}}}{{x{"-" if t > 0 else "+"}{abs(t)}}}'), [2 * t, 0], str(2 * t), '2.1.3',
               f'limit((x**2-{t * t})/(x-({t})), x, {t})')

def l_fact(r):
    t, s = nz(r, -6, 6), nz(r, -6, 6)
    while s == t: s = nz(r, -6, 6)
    N = [1, -(t + s), t * s]
    return num(lim(f'\\lim\\limits_{{x\\to{t}}}\\dfrac{{{poly(N, "x")}}}{{x{"-" if t > 0 else "+"}{abs(t)}}}'), [t - s, 0], str(t - s), '2.1.3',
               f'limit(({ps(N, "x")})/(x-({t})), x, {t})')

def l_root(r):
    a = nz(r, -9, 9)
    return num(lim(f'\\lim\\limits_{{n\\to\\infty}}\\left(\\sqrt{{n^2{"+" if a > 0 else "-"}{abs(a) if abs(a) != 1 else ""}n}}-n\\right)'),
               [Fr(a, 2), 0], fr(Fr(a, 2)), '2.1.2', f'limit(sqrt(n**2+({a})*n)-n, n, oo)')

def l_cube(r):
    t = nz(r, -4, 4)
    return num(lim(f'\\lim\\limits_{{x\\to{t}}}\\dfrac{{x^3{"-" if t > 0 else "+"}{abs(t ** 3)}}}{{x{"-" if t > 0 else "+"}{abs(t)}}}'), [3 * t * t, 0], str(3 * t * t), '2.1.3',
               f'limit((x**3-({t ** 3}))/(x-({t})), x, {t})')

def l_term(r):
    p, q, s, k = nz(r, 1, 6), r.randint(-6, 6), r.randint(1, 5), r.randint(2, 9)
    v = Fr(p * k + q, k + s); top = poly([p, q], 'n')
    return num(C3(f'$a_n=\\dfrac{{{top}}}{{n+{s}}}$ ketma-ketlikning $a_{{{k}}}$ hadini toping', f'Найдите член $a_{{{k}}}$ последовательности $a_n=\\dfrac{{{top}}}{{n+{s}}}$',
                  f'Find the term $a_{{{k}}}$ of the sequence $a_n=\\dfrac{{{top}}}{{n+{s}}}$'), [v, 0], fr(v), '2.1.1', f'((({p})*n+({q}))/(n+{s})).subs(n, {k})')

def l_cont(r):
    c, a, b, d = r.randint(-4, 4), r.randint(1, 5), r.randint(-6, 6), nz(r, 1, 6)
    while c + d == 0: d = nz(r, 1, 6)
    v = Fr(a * c * c + b, c + d); N = [a, 0, b]
    return num(lim(f'\\lim\\limits_{{x\\to{c}}}\\dfrac{{{poly(N, "x")}}}{{x+{d}}}'), [v, 0], fr(v), '2.1.3', f'limit(({ps(N, "x")})/(x+{d}), x, {c})')

# ---------- 2.2 Remarkable limits ----------
def ab(r):
    a, b = r.randint(1, 9), r.randint(1, 9)
    while a == b: b = r.randint(1, 9)
    return a, b
k_ = lambda a: '' if a == 1 else str(a)
def rl(tex, val, v, sec='2.2'):
    return num(lim(tex), [v, 0], fr(v), sec, val)
def r_sin(r):  a, b = ab(r); return rl(f'\\lim\\limits_{{x\\to0}}\\dfrac{{\\sin {k_(a)}x}}{{{k_(b)}x}}', f'limit(sin({a}*x)/({b}*x), x, 0)', Fr(a, b))
def r_tan(r):  a, b = ab(r); return rl(f'\\lim\\limits_{{x\\to0}}\\dfrac{{\\mathrm{{tg}}\\,{k_(a)}x}}{{\\sin {k_(b)}x}}', f'limit(tan({a}*x)/sin({b}*x), x, 0)', Fr(a, b))
def r_cos(r):  a = r.randint(1, 8); return rl(f'\\lim\\limits_{{x\\to0}}\\dfrac{{1-\\cos {k_(a)}x}}{{x^2}}', f'limit((1-cos({a}*x))/x**2, x, 0)', Fr(a * a, 2))
def r_ex(r):   a, b = ab(r); return rl(f'\\lim\\limits_{{x\\to0}}\\dfrac{{e^{{{k_(a)}x}}-1}}{{{k_(b)}x}}', f'limit((exp({a}*x)-1)/({b}*x), x, 0)', Fr(a, b))
def r_ln(r):   a, b = ab(r); return rl(f'\\lim\\limits_{{x\\to0}}\\dfrac{{\\ln(1+{k_(a)}x)}}{{{k_(b)}x}}', f'limit(log(1+{a}*x)/({b}*x), x, 0)', Fr(a, b))
def r_asin(r): a, b = ab(r); return rl(f'\\lim\\limits_{{x\\to0}}\\dfrac{{\\arcsin {k_(a)}x}}{{\\mathrm{{tg}}\\,{k_(b)}x}}', f'limit(asin({a}*x)/tan({b}*x), x, 0)', Fr(a, b))
def eopt(v): return (f'exp(Rational({Fr(v).numerator}, {Fr(v).denominator}))', 'e^{' + fr(v).replace('dfrac', 'frac') + '}' if v != 1 else 'e') if v != 0 else ('1', '1')
def r_e1(r):
    a, b = ab(r)
    return mc(lim(f'\\lim\\limits_{{x\\to\\infty}}\\left(1+\\dfrac{{{a}}}{{x}}\\right)^{{{k_(b)}x}}'), eopt(a * b),
              [eopt(Fr(a, b)), eopt(a + b), ('1', '1'), eopt(Fr(b, a))], '2.2', f'limit((1+Rational({a})/x)**({b}*x), x, oo)', r)
def r_e2(r):
    a, b = ab(r)
    return mc(lim(f'\\lim\\limits_{{x\\to0}}\\left(1+{k_(a)}x\\right)^{{\\frac{{1}}{{{k_(b)}x}}}}'), eopt(Fr(a, b)),
              [eopt(a * b), eopt(Fr(b, a)), ('1', '1'), ('oo', '\\infty')], '2.2', f'limit((1+{a}*x)**(1/({b}*x)), x, 0)', r)
def r_e3(r):
    a, b = ab(r)
    return mc(lim(f'\\lim\\limits_{{x\\to\\infty}}\\left(\\dfrac{{x+{a}}}{{x+{b}}}\\right)^{{x}}'), eopt(a - b),
              [eopt(a + b), eopt(b - a), ('1', '1'), eopt(Fr(a, b))], '2.2', f'limit(((x+{a})/(x+{b}))**x, x, oo)', r)

TEMPLATES = {
    '1.1': [c_mod, c_arg, c_sum, c_mul, c_div, c_conj, c_ipow, c_1ipow, c_exp, c_quad],
    '2.1': [l_ratio, l_deg, l_sq, l_fact, l_root, l_cube, l_term, l_cont],
    '2.2': [r_sin, r_tan, r_cos, r_ex, r_ln, r_asin, r_e1, r_e2, r_e3],
}
PER = 6   # instances of each template in the bank
SET = 12  # problems the page shows at a time (the ticket: 10-20)

def bank():
    out = {}
    for tid, ts in TEMPLATES.items():
        lst = []
        for j, f in enumerate(ts):
            r = random.Random(f'{tid}/{f.__name__}'); seen = set()
            while len([x for x in lst if x['tp'] == j]) < PER:
                p = f(r); key = p['val']
                if key in seen: continue
                seen.add(key); p['tp'] = j; lst.append(p)
        out[tid] = lst
    return out

GEN = bank()
