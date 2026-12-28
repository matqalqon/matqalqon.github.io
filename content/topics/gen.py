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

def st(p, *steps):   # the full solution, step by step (Jira MAT-9): LaTeX lines, the last one ends on the answer
    p['s'] = list(steps); return p

def num(q, v, a, sec, val):
    v = [float(Fr(v[0])), float(Fr(v[1]))]
    return dict(k='num', q=q, sec=sec, val=val, v=v, a=a)

# ---------- 1.1 Complex numbers ----------
TRIPLES = [(3, 4), (4, 3), (6, 8), (8, 6), (5, 12), (12, 5), (8, 15), (15, 8)]
def c_mod(r):
    a, b = r.choice(TRIPLES); a *= r.choice([1, -1]); b *= r.choice([1, -1]); m = int((a * a + b * b) ** 0.5)
    return st(num(C3(f'$z={cx(a, b)}$ sonining modulini toping: $|z|$', f'Найдите модуль числа $z={cx(a, b)}$: $|z|$', f'Find the modulus of $z={cx(a, b)}$: $|z|$'),
               [m, 0], str(m), '1.1.1', f'Abs({cs(a, b)})'), f'|z|=\\sqrt{{a^2+b^2}}=\\sqrt{{({a})^2+({b})^2}}', f'=\\sqrt{{{a * a}+{b * b}}}=\\sqrt{{{a * a + b * b}}}={m}')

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
    T = {'0': '0', '1': '1', '-1': '-1', 'sqrt(3)': '\\sqrt3', '-sqrt(3)': '-\\sqrt3'}; mb = '\\sqrt2' if {re_.lstrip('-'), im_.lstrip('-')} == {'1'} else '2' if 'sqrt(3)' in (re_.lstrip('-'), im_.lstrip('-')) else '1'
    md = str(2 * k) if mb == '2' else (str(k) if k != 1 else '') + mb if mb != '1' else str(k); f_ = lambda x: x if mb == '1' else f'\\dfrac{{{x}}}{{{mb}}}'
    return st(mc(C3(f'$z={z}$ sonining bosh argumentini toping', f'Найдите главный аргумент числа $z={z}$', f'Find the principal argument of $z={z}$'),
              (ang, al), [(w[2], w[3]) for w in wrong], '1.1.2', f'arg({k}*({re_})+{k}*({im_})*I)', r),
              f'|z|={md}', f'\\cos\\varphi=\\dfrac{{a}}{{|z|}}={f_(T[re_])},\\quad \\sin\\varphi=\\dfrac{{b}}{{|z|}}={f_(T[im_])}', f'-\\pi<\\varphi\\le\\pi:\\ \\varphi={al}')

def c_sum(r):
    a, b, c, d = nz(r), nz(r), nz(r), nz(r); s = r.choice([1, -1]); op = '+' if s > 0 else '-'
    e = f'({cx(a, b)}){op}({cx(c, d)})'
    return st(num(comp(e), [a + s * c, b + s * d], cx(a + s * c, b + s * d), '1.1.3', f'({cs(a, b)}){op}({cs(c, d)})'),
              f'({a}{op}({c}))+({b}{op}({d}))i', f'={cx(a + s * c, b + s * d)}')

def c_mul(r):
    a, b, c, d = nz(r, -5, 5), nz(r, -5, 5), nz(r, -5, 5), nz(r, -5, 5)
    re_, im_ = a * c - b * d, a * d + b * c
    wrong = [(a * c + b * d, a * d + b * c), (a * c - b * d, a * d - b * c), (a * c, b * d), (a * c + b * d, a * d - b * c), (re_, -im_), (-re_, im_)]
    return st(mc(comp(f'({cx(a, b)})({cx(c, d)})'), (cs(re_, im_), cx(re_, im_)), [(cs(x, y), cx(x, y)) for x, y in wrong],
              '1.1.3', f'expand(({cs(a, b)})*({cs(c, d)}))', r),
              '(a+bi)(c+di)=(ac-bd)+(ad+bc)i', f'=({a}\\cdot({c})-({b})\\cdot({d}))+({a}\\cdot({d})+({b})\\cdot({c}))i', f'={cx(re_, im_)}')

def c_div(r):
    p, q, c, d = nz(r, -4, 4), nz(r, -4, 4), nz(r, -4, 4), nz(r, -4, 4)
    a, b = p * c - q * d, p * d + q * c   # (a+bi)/(c+di) = p+qi
    wrong = [(q, p), (p, -q), (-p, q), (a, b), (p + 1, q), (p, q - 1)]
    D = c * c + d * d
    return st(mc(comp(f'\\dfrac{{{cx(a, b)}}}{{{cx(c, d)}}}'), (cs(p, q), cx(p, q)), [(cs(x, y), cx(x, y)) for x, y in wrong],
              '1.1.3', f'simplify(({cs(a, b)})/({cs(c, d)}))', r),
              f'\\dfrac{{({cx(a, b)})({cx(c, -d)})}}{{({cx(c, d)})({cx(c, -d)})}}', f'=\\dfrac{{{cx(a * c + b * d, b * c - a * d)}}}{{{c * c}+{d * d}}}=\\dfrac{{{cx(a * c + b * d, b * c - a * d)}}}{{{D}}}', f'={cx(p, q)}')

def c_conj(r):
    a, b = nz(r, -9, 9), nz(r, -9, 9)
    p_ = num(C3(f'$z={cx(a, b)}$ bo\'lsa, $z\\cdot\\bar z$ ni hisoblang', f'Для $z={cx(a, b)}$ вычислите $z\\cdot\\bar z$', f'For $z={cx(a, b)}$ compute $z\\cdot\\bar z$'),
               [a * a + b * b, 0], str(a * a + b * b), '1.1.3', f'expand(({cs(a, b)})*conjugate({cs(a, b)}))')
    p_['s'] = [f'z\\cdot\\bar z=({cx(a, b)})({cx(a, -b)})=a^2+b^2', f'=({a})^2+({b})^2={a * a}+{b * b}={a * a + b * b}']; return p_

def c_ipow(r):
    n = r.randint(5, 99); ch = [('1', '1'), ('I', 'i'), ('-1', '-1'), ('-I', '-i')]; right = ch[n % 4]
    return st(mc(comp(f'i^{{{n}}}'), right, [x for x in ch if x != right], '1.1.4', f'I**{n}', r),
              f'{n}=4\\cdot{n // 4}+{n % 4}', f'i^{{{n}}}=\\left(i^4\\right)^{{{n // 4}}}\\cdot i^{{{n % 4}}}=i^{{{n % 4}}}={right[1]}')

def c_1ipow(r):
    n = r.randint(2, 10); z = [1, 0]
    for _ in range(n): z = [z[0] - z[1], z[0] + z[1]]   # times (1+i)
    a, b = z
    wrong = [(b, a), (-a, -b), (a, -b), (2 ** n, 0), (0, 2 ** n), (2 ** (n // 2), 2 ** (n // 2))]
    return st(mc(C3(f'Muavr formulasi bilan hisoblang: $(1+i)^{{{n}}}$', f'Вычислите по формуле Муавра: $(1+i)^{{{n}}}$', f'Use De Moivre\'s formula: $(1+i)^{{{n}}}$'),
              (cs(a, b), cx(a, b)), [(cs(x, y), cx(x, y)) for x, y in wrong], '1.1.4', f'expand((1+I)**{n})', r),
              '1+i=\\sqrt2\\left(\\cos\\dfrac{\\pi}{4}+i\\sin\\dfrac{\\pi}{4}\\right)',
              f'(1+i)^{{{n}}}=(\\sqrt2)^{{{n}}}\\left(\\cos\\dfrac{{{n}\\pi}}{{4}}+i\\sin\\dfrac{{{n}\\pi}}{{4}}\\right)', f'={cx(a, b)}')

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
    TX = {'0': '0', '1': '1', '-1': '-1', '1/2': '\\dfrac12', '-1/2': '-\\dfrac12', 'sqrt(3)/2': '\\dfrac{\\sqrt3}{2}', '-sqrt(3)/2': '-\\dfrac{\\sqrt3}{2}'}
    return st(mc(C3(f'Algebraik shaklda yozing: ${rr}e^{{i{e[1]}}}$', f'Запишите в алгебраической форме: ${rr}e^{{i{e[1]}}}$', f'Write in algebraic form: ${rr}e^{{i{e[1]}}}$'),
              right, wrong, '1.1.5', f'expand_complex({rr}*exp(I*({e[0]})))', r),
              f'{rr}e^{{i{e[1]}}}={rr}\\left(\\cos {e[1]}+i\\sin {e[1]}\\right)', f'={rr}\\left({TX[e[2]]}+\\left({TX[e[3]]}\\right)i\\right)', f'={right[1]}')

def c_quad(r):
    a, b = nz(r, -5, 5), r.randint(1, 6); p, q = -2 * a, a * a + b * b
    eq = 'x^2' + (f'{"+" if p > 0 else "-"}{abs(p)}x' if p else '') + f'+{q}=0'
    R = lambda x, y: (f'[{cs(x, y)}, {cs(x, -y)}]', f'{cx(x, y)};\\ {cx(x, -y)}')
    Dv = p * p - 4 * q
    return st(mc(C3(f'Tenglamani yeching: ${eq}$', f'Решите уравнение: ${eq}$', f'Solve: ${eq}$'),
              R(a, b), [R(-a, b), R(b, a), R(a, b + 1), R(a, 2 * b)], '1.1.6', f'solve(x**2+({p})*x+({q}), x)', r),
              f'D=p^2-4q=({p})^2-4\\cdot{q}={Dv}', f'\\sqrt{{D}}=\\sqrt{{{Dv}}}={2 * b}i', f'x=\\dfrac{{{-p}\\pm {2 * b}i}}{{2}}', f'x={R(a, b)[1]}')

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
    return st(num(lim(f'\\lim\\limits_{{n\\to\\infty}}\\dfrac{{{poly(N, "n")}}}{{{poly(D, "n")}}}'), [Fr(a, d), 0], fr(Fr(a, d)), '2.1.2',
               f'limit(({ps(N, "n")})/({ps(D, "n")}), n, oo)'),
              f'\\dfrac{{{poly(N, "n")}}}{{{poly(D, "n")}}}=\\dfrac{{{a}+\\frac{{{b}}}{{n}}+\\frac{{{c}}}{{n^2}}}}{{{d}+\\frac{{{e}}}{{n^2}}}}', '\\dfrac{b}{n},\\ \\dfrac{c}{n^2}\\to0', f'\\to\\dfrac{{{a}}}{{{d}}}={fr(Fr(a, d))}')

def l_deg(r):
    p, q = r.choice([(1, 2), (2, 1), (2, 2), (3, 2), (2, 3), (3, 3)]); a, b = nz(r, 1, 7), nz(r, 1, 7)
    while a == b: b = nz(r, 1, 7)
    N = [a] + [r.randint(-5, 5) for _ in range(p)]; D = [b] + [r.randint(-5, 5) for _ in range(q)]; D[-1] = D[-1] or 1
    right = ('0', '0') if p < q else ('oo', '\\infty') if p > q else (f'{a}/{b}', fr(Fr(a, b)))
    ch = [('0', '0'), ('oo', '\\infty'), (f'{a}/{b}', fr(Fr(a, b))), (f'{b}/{a}', fr(Fr(b, a)))]
    why = (f'{p}<{q}:\\ ' + '\\dfrac{n^{' + str(p) + '}}{n^{' + str(q) + '}}\\to0') if p < q else (f'{p}>{q}:\\ ' + '\\dfrac{n^{' + str(p) + '}}{n^{' + str(q) + '}}\\to\\infty') if p > q else f'{p}={q}:\\ \\dfrac{{{a}n^{{{p}}}}}{{{b}n^{{{q}}}}}=\\dfrac{{{a}}}{{{b}}}'
    return st(mc(lim(f'\\lim\\limits_{{n\\to\\infty}}\\dfrac{{{poly(N, "n")}}}{{{poly(D, "n")}}}'), right, [x for x in ch if x != right], '2.1.2',
              f'limit(({ps(N, "n")})/({ps(D, "n")}), n, oo)', r),
              f'{a}n^{{{p}}}\\ /\\ {b}n^{{{q}}}', why, f'\\lim={right[1]}')

def l_sq(r):
    t = nz(r, -7, 7)
    xm = f'x{"-" if t > 0 else "+"}{abs(t)}'; xp = f'x{"+" if t > 0 else "-"}{abs(t)}'
    return st(num(lim(f'\\lim\\limits_{{x\\to{t}}}\\dfrac{{x^2-{t * t}}}{{x{"-" if t > 0 else "+"}{abs(t)}}}'), [2 * t, 0], str(2 * t), '2.1.3',
               f'limit((x**2-{t * t})/(x-({t})), x, {t})'),
              f'\\dfrac{{x^2-{t * t}}}{{{xm}}}=\\dfrac{{({xm})({xp})}}{{{xm}}}={xp}', f'\\lim\\limits_{{x\\to{t}}}({xp})={t}+({t})={2 * t}')

def l_fact(r):
    t, s = nz(r, -6, 6), nz(r, -6, 6)
    while s == t: s = nz(r, -6, 6)
    N = [1, -(t + s), t * s]
    xm = f'x{"-" if t > 0 else "+"}{abs(t)}'; xs = f'x{"-" if s > 0 else "+"}{abs(s)}'
    return st(num(lim(f'\\lim\\limits_{{x\\to{t}}}\\dfrac{{{poly(N, "x")}}}{{x{"-" if t > 0 else "+"}{abs(t)}}}'), [t - s, 0], str(t - s), '2.1.3',
               f'limit(({ps(N, "x")})/(x-({t})), x, {t})'),
              f'{poly(N, "x")}=({xm})({xs})', f'\\dfrac{{({xm})({xs})}}{{{xm}}}={xs}', f'\\lim\\limits_{{x\\to{t}}}({xs})={t}-({s})={t - s}')

def l_root(r):
    a = nz(r, -9, 9)
    p_ = num(lim(f'\\lim\\limits_{{n\\to\\infty}}\\left(\\sqrt{{n^2{"+" if a > 0 else "-"}{abs(a) if abs(a) != 1 else ""}n}}-n\\right)'),
               [Fr(a, 2), 0], fr(Fr(a, 2)), '2.1.2', f'limit(sqrt(n**2+({a})*n)-n, n, oo)')
    p_['s'] = [f'\\sqrt{{n^2+({a})n}}-n=\\dfrac{{n^2+({a})n-n^2}}{{\\sqrt{{n^2+({a})n}}+n}}=\\dfrac{{{a}n}}{{\\sqrt{{n^2+({a})n}}+n}}',
               f'=\\dfrac{{{a}}}{{\\sqrt{{1+\\frac{{{a}}}{{n}}}}+1}}\\to\\dfrac{{{a}}}{{2}}={fr(Fr(a, 2))}']; return p_

def l_cube(r):
    t = nz(r, -4, 4)
    return st(num(lim(f'\\lim\\limits_{{x\\to{t}}}\\dfrac{{x^3{"-" if t > 0 else "+"}{abs(t ** 3)}}}{{x{"-" if t > 0 else "+"}{abs(t)}}}'), [3 * t * t, 0], str(3 * t * t), '2.1.3',
               f'limit((x**3-({t ** 3}))/(x-({t})), x, {t})'),
              f'x^3-({t ** 3})=(x-({t}))\\left(x^2+({t})x+{t * t}\\right)', f'\\lim\\limits_{{x\\to{t}}}\\left(x^2+({t})x+{t * t}\\right)={t * t}+{t * t}+{t * t}={3 * t * t}')

def l_term(r):
    p, q, s, k = nz(r, 1, 6), r.randint(-6, 6), r.randint(1, 5), r.randint(2, 9)
    v = Fr(p * k + q, k + s); top = poly([p, q], 'n')
    p_ = num(C3(f'$a_n=\\dfrac{{{top}}}{{n+{s}}}$ ketma-ketlikning $a_{{{k}}}$ hadini toping', f'Найдите член $a_{{{k}}}$ последовательности $a_n=\\dfrac{{{top}}}{{n+{s}}}$',
                  f'Find the term $a_{{{k}}}$ of the sequence $a_n=\\dfrac{{{top}}}{{n+{s}}}$'), [v, 0], fr(v), '2.1.1', f'((({p})*n+({q}))/(n+{s})).subs(n, {k})')
    p_['s'] = [f'a_{{{k}}}=\\dfrac{{{p}\\cdot{k}+({q})}}{{{k}+{s}}}=\\dfrac{{{p * k + q}}}{{{k + s}}}={fr(v)}']; return p_

def l_cont(r):
    c, a, b, d = r.randint(-4, 4), r.randint(1, 5), r.randint(-6, 6), nz(r, 1, 6)
    while c + d == 0: d = nz(r, 1, 6)
    v = Fr(a * c * c + b, c + d); N = [a, 0, b]
    return st(num(lim(f'\\lim\\limits_{{x\\to{c}}}\\dfrac{{{poly(N, "x")}}}{{x+{d}}}'), [v, 0], fr(v), '2.1.3', f'limit(({ps(N, "x")})/(x+{d}), x, {c})'),
              f'x={c}:\\ x+{d}={c + d}\\ne0', f'\\dfrac{{{a}\\cdot({c})^2+({b})}}{{{c}+{d}}}=\\dfrac{{{a * c * c + b}}}{{{c + d}}}={fr(v)}')

# ---------- 2.2 Remarkable limits ----------
def ab(r):
    a, b = r.randint(1, 9), r.randint(1, 9)
    while a == b: b = r.randint(1, 9)
    return a, b
k_ = lambda a: '' if a == 1 else str(a)
def rl(tex, val, v, steps, sec='2.2'):
    return st(num(lim(tex), [v, 0], fr(v), sec, val), *steps, f'={fr(v)}')
def r_sin(r):  a, b = ab(r); return rl(f'\\lim\\limits_{{x\\to0}}\\dfrac{{\\sin {k_(a)}x}}{{{k_(b)}x}}', f'limit(sin({a}*x)/({b}*x), x, 0)', Fr(a, b),
                 [f'\\dfrac{{\\sin {k_(a)}x}}{{{k_(b)}x}}={fr(Fr(a, b))}\\cdot\\dfrac{{\\sin {k_(a)}x}}{{{k_(a)}x}}', f'\\dfrac{{\\sin {k_(a)}x}}{{{k_(a)}x}}\\to1\\ \\Rightarrow\\ \\lim={fr(Fr(a, b))}'])
def r_tan(r):  a, b = ab(r); return rl(f'\\lim\\limits_{{x\\to0}}\\dfrac{{\\mathrm{{tg}}\\,{k_(a)}x}}{{\\sin {k_(b)}x}}', f'limit(tan({a}*x)/sin({b}*x), x, 0)', Fr(a, b),
                 [f'\\dfrac{{\\mathrm{{tg}}\\,{k_(a)}x}}{{\\sin {k_(b)}x}}={fr(Fr(a, b))}\\cdot\\dfrac{{\\mathrm{{tg}}\\,{k_(a)}x}}{{{k_(a)}x}}\\cdot\\dfrac{{{k_(b)}x}}{{\\sin {k_(b)}x}}', f'\\to{fr(Fr(a, b))}\\cdot1\\cdot1'])
def r_cos(r):  a = r.randint(1, 8); return rl(f'\\lim\\limits_{{x\\to0}}\\dfrac{{1-\\cos {k_(a)}x}}{{x^2}}', f'limit((1-cos({a}*x))/x**2, x, 0)', Fr(a * a, 2),
                 [f'1-\\cos {k_(a)}x=2\\sin^2\\dfrac{{{k_(a)}x}}{{2}}', f'\\dfrac{{2\\sin^2\\frac{{{k_(a)}x}}{{2}}}}{{x^2}}={fr(Fr(a * a, 2))}\\left(\\dfrac{{\\sin\\frac{{{k_(a)}x}}{{2}}}}{{\\frac{{{k_(a)}x}}{{2}}}}\\right)^2\\to{fr(Fr(a * a, 2))}'])
def r_ex(r):   a, b = ab(r); return rl(f'\\lim\\limits_{{x\\to0}}\\dfrac{{e^{{{k_(a)}x}}-1}}{{{k_(b)}x}}', f'limit((exp({a}*x)-1)/({b}*x), x, 0)', Fr(a, b),
                 [f'\\dfrac{{e^{{{k_(a)}x}}-1}}{{{k_(b)}x}}={fr(Fr(a, b))}\\cdot\\dfrac{{e^{{{k_(a)}x}}-1}}{{{k_(a)}x}}', f'\\dfrac{{e^{{{k_(a)}x}}-1}}{{{k_(a)}x}}\\to1\\ \\Rightarrow\\ \\lim={fr(Fr(a, b))}'])
def r_ln(r):   a, b = ab(r); return rl(f'\\lim\\limits_{{x\\to0}}\\dfrac{{\\ln(1+{k_(a)}x)}}{{{k_(b)}x}}', f'limit(log(1+{a}*x)/({b}*x), x, 0)', Fr(a, b),
                 [f'\\dfrac{{\\ln(1+{k_(a)}x)}}{{{k_(b)}x}}={fr(Fr(a, b))}\\cdot\\dfrac{{\\ln(1+{k_(a)}x)}}{{{k_(a)}x}}', f'\\dfrac{{\\ln(1+{k_(a)}x)}}{{{k_(a)}x}}\\to1\\ \\Rightarrow\\ \\lim={fr(Fr(a, b))}'])
def r_asin(r): a, b = ab(r); return rl(f'\\lim\\limits_{{x\\to0}}\\dfrac{{\\arcsin {k_(a)}x}}{{\\mathrm{{tg}}\\,{k_(b)}x}}', f'limit(asin({a}*x)/tan({b}*x), x, 0)', Fr(a, b),
                 [f'\\dfrac{{\\arcsin {k_(a)}x}}{{\\mathrm{{tg}}\\,{k_(b)}x}}={fr(Fr(a, b))}\\cdot\\dfrac{{\\arcsin {k_(a)}x}}{{{k_(a)}x}}\\cdot\\dfrac{{{k_(b)}x}}{{\\mathrm{{tg}}\\,{k_(b)}x}}', f'\\to{fr(Fr(a, b))}\\cdot1\\cdot1'])
def eopt(v): return (f'exp(Rational({Fr(v).numerator}, {Fr(v).denominator}))', 'e^{' + fr(v).replace('dfrac', 'frac') + '}' if v != 1 else 'e') if v != 0 else ('1', '1')
def r_e1(r):
    a, b = ab(r)
    p_ = mc(lim(f'\\lim\\limits_{{x\\to\\infty}}\\left(1+\\dfrac{{{a}}}{{x}}\\right)^{{{k_(b)}x}}'), eopt(a * b),
              [eopt(Fr(a, b)), eopt(a + b), ('1', '1'), eopt(Fr(b, a))], '2.2', f'limit((1+Rational({a})/x)**({b}*x), x, oo)', r)
    return st(p_, f'\\left(1+\\dfrac{{{a}}}{{x}}\\right)^{{{k_(b)}x}}=\\left[\\left(1+\\dfrac{{{a}}}{{x}}\\right)^{{\\frac{{x}}{{{a}}}}}\\right]^{{{a * b}}}', f'\\left(1+\\dfrac{{{a}}}{{x}}\\right)^{{\\frac{{x}}{{{a}}}}}\\to e\\ \\Rightarrow\\ \\lim={eopt(a * b)[1]}')
def r_e2(r):
    a, b = ab(r)
    p_ = mc(lim(f'\\lim\\limits_{{x\\to0}}\\left(1+{k_(a)}x\\right)^{{\\frac{{1}}{{{k_(b)}x}}}}'), eopt(Fr(a, b)),
              [eopt(a * b), eopt(Fr(b, a)), ('1', '1'), ('oo', '\\infty')], '2.2', f'limit((1+{a}*x)**(1/({b}*x)), x, 0)', r)
    return st(p_, f'(1+{k_(a)}x)^{{\\frac{{1}}{{{k_(b)}x}}}}=\\left[(1+{k_(a)}x)^{{\\frac{{1}}{{{k_(a)}x}}}}\\right]^{{\\frac{{{a}}}{{{b}}}}}', f'(1+{k_(a)}x)^{{\\frac{{1}}{{{k_(a)}x}}}}\\to e\\ \\Rightarrow\\ \\lim={eopt(Fr(a, b))[1]}')
def r_e3(r):
    a, b = ab(r)
    p_ = mc(lim(f'\\lim\\limits_{{x\\to\\infty}}\\left(\\dfrac{{x+{a}}}{{x+{b}}}\\right)^{{x}}'), eopt(a - b),
              [eopt(a + b), eopt(b - a), ('1', '1'), eopt(Fr(a, b))], '2.2', f'limit(((x+{a})/(x+{b}))**x, x, oo)', r)
    return st(p_, f'\\dfrac{{x+{a}}}{{x+{b}}}=1+\\dfrac{{{a - b}}}{{x+{b}}}', f'\\left(1+\\dfrac{{{a - b}}}{{x+{b}}}\\right)^{{x}}\\to e^{{({a - b})\\cdot\\lim\\frac{{x}}{{x+{b}}}}}=e^{{{a - b}}}', f'={eopt(a - b)[1]}')

# The hint after a wrong answer (Jira MAT-9): it names the rule to use, never the answer. The rules are the textbook's
# (Sadaddinova, Hisob, 1.1 Complex numbers, 2.1 Sequences and limits, 2.2 Remarkable limits); the teacher checks them.
HINT = {
    'c_mod': C3("Modul formulasini qo'llang: $|a+bi|=\\sqrt{a^2+b^2}$", 'Примените формулу модуля: $|a+bi|=\\sqrt{a^2+b^2}$', 'Use the modulus formula: $|a+bi|=\\sqrt{a^2+b^2}$'),
    'c_arg': C3("Nuqta qaysi chorakda ekanini aniqlang: $\\cos\\varphi=\\dfrac{a}{|z|}$, $\\sin\\varphi=\\dfrac{b}{|z|}$, $-\\pi<\\varphi\\le\\pi$",
                'Определите четверть точки: $\\cos\\varphi=\\dfrac{a}{|z|}$, $\\sin\\varphi=\\dfrac{b}{|z|}$, $-\\pi<\\varphi\\le\\pi$',
                'Find the quarter of the point: $\\cos\\varphi=\\dfrac{a}{|z|}$, $\\sin\\varphi=\\dfrac{b}{|z|}$, $-\\pi<\\varphi\\le\\pi$'),
    'c_sum': C3("Haqiqiy qismlarni alohida, mavhum qismlarni alohida qo'shing (ayiring)", 'Складывайте (вычитайте) отдельно действительные и отдельно мнимые части', 'Add (subtract) the real parts and the imaginary parts separately'),
    'c_mul': C3("Qavslarni oching va $i^2=-1$ ni qo'llang", 'Раскройте скобки и примените $i^2=-1$', 'Expand the brackets and use $i^2=-1$'),
    'c_div': C3("Surat va maxrajni maxrajning qo'shmasiga ko'paytiring: $(c+di)(c-di)=c^2+d^2$", 'Умножьте числитель и знаменатель на сопряжённое знаменателя: $(c+di)(c-di)=c^2+d^2$', 'Multiply the top and the bottom by the conjugate of the bottom: $(c+di)(c-di)=c^2+d^2$'),
    'c_conj': C3("Qo'shma son bilan ko'paytma: $z\\cdot\\bar z=a^2+b^2$", 'Произведение на сопряжённое: $z\\cdot\\bar z=a^2+b^2$', 'A number times its conjugate: $z\\cdot\\bar z=a^2+b^2$'),
    'c_ipow': C3("$i$ ning darajalari 4 tadan takrorlanadi: $i^4=1$; darajani 4 ga bo'lgandagi qoldiqni toping", 'Степени $i$ повторяются через 4: $i^4=1$; найдите остаток от деления показателя на 4', 'The powers of $i$ repeat every 4: $i^4=1$; find the remainder of the power divided by 4'),
    'c_1ipow': C3("$1+i$ ni trigonometrik shaklda yozing va Muavr formulasini qo'llang: $\\left(r(\\cos\\varphi+i\\sin\\varphi)\\right)^n=r^n(\\cos n\\varphi+i\\sin n\\varphi)$",
                  'Запишите $1+i$ в тригонометрической форме и примените формулу Муавра: $\\left(r(\\cos\\varphi+i\\sin\\varphi)\\right)^n=r^n(\\cos n\\varphi+i\\sin n\\varphi)$',
                  "Write $1+i$ in trigonometric form and use De Moivre's formula: $\\left(r(\\cos\\varphi+i\\sin\\varphi)\\right)^n=r^n(\\cos n\\varphi+i\\sin n\\varphi)$"),
    'c_exp': C3("Eyler formulasi: $e^{i\\varphi}=\\cos\\varphi+i\\sin\\varphi$", 'Формула Эйлера: $e^{i\\varphi}=\\cos\\varphi+i\\sin\\varphi$', "Euler's formula: $e^{i\\varphi}=\\cos\\varphi+i\\sin\\varphi$"),
    'c_quad': C3("Diskriminantni toping: $D=p^2-4q<0$ bo'lsa, $x=\\dfrac{-p\\pm i\\sqrt{|D|}}{2}$", 'Найдите дискриминант: при $D=p^2-4q<0$ корни $x=\\dfrac{-p\\pm i\\sqrt{|D|}}{2}$', 'Find the discriminant: when $D=p^2-4q<0$, $x=\\dfrac{-p\\pm i\\sqrt{|D|}}{2}$'),
    'l_ratio': C3("Surat va maxrajni $n$ ning eng katta darajasiga bo'ling: $\\dfrac{c}{n^k}\\to0$", 'Разделите числитель и знаменатель на старшую степень $n$: $\\dfrac{c}{n^k}\\to0$', 'Divide the top and the bottom by the highest power of $n$: $\\dfrac{c}{n^k}\\to0$'),
    'l_deg': C3("Surat va maxrajdagi $n$ ning eng katta darajalarini solishtiring", 'Сравните старшие степени $n$ в числителе и знаменателе', 'Compare the highest powers of $n$ in the top and the bottom'),
    'l_sq': C3("Suratni ko'paytuvchilarga ajrating: $x^2-t^2=(x-t)(x+t)$, so'ng qisqartiring", 'Разложите числитель: $x^2-t^2=(x-t)(x+t)$, затем сократите', 'Factor the top: $x^2-t^2=(x-t)(x+t)$, then cancel'),
    'l_fact': C3("Suratni ko'paytuvchilarga ajrating (Viyet teoremasi) va maxrajdagi qavs bilan qisqartiring", 'Разложите числитель на множители (теорема Виета) и сократите со скобкой в знаменателе', "Factor the top (Vieta's theorem) and cancel the bracket of the bottom"),
    'l_root': C3("Qo'shma ifodaga ko'paytiring va bo'ling: $\\sqrt{A}-n=\\dfrac{A-n^2}{\\sqrt{A}+n}$", 'Умножьте и разделите на сопряжённое: $\\sqrt{A}-n=\\dfrac{A-n^2}{\\sqrt{A}+n}$', 'Multiply and divide by the conjugate: $\\sqrt{A}-n=\\dfrac{A-n^2}{\\sqrt{A}+n}$'),
    'l_cube': C3("Kublar ayirmasi: $x^3-t^3=(x-t)(x^2+xt+t^2)$", 'Разность кубов: $x^3-t^3=(x-t)(x^2+xt+t^2)$', 'A difference of cubes: $x^3-t^3=(x-t)(x^2+xt+t^2)$'),
    'l_term': C3("Formulada $n$ o'rniga hadning raqamini qo'ying", 'Подставьте в формулу номер члена вместо $n$', 'Put the number of the term in place of $n$'),
    'l_cont': C3("Maxraj nolga teng emas: funksiya uzluksiz, $x$ o'rniga uning qiymatini qo'ying", 'Знаменатель не равен нулю: функция непрерывна, подставьте значение $x$', 'The bottom is not zero: the function is continuous, so put the value of $x$ in'),
    'r_sin': C3("Ajoyib limitni eslang: $\\lim\\limits_{u\\to0}\\dfrac{\\sin u}{u}=1$", 'Вспомните замечательный предел: $\\lim\\limits_{u\\to0}\\dfrac{\\sin u}{u}=1$', 'Recall the remarkable limit: $\\lim\\limits_{u\\to0}\\dfrac{\\sin u}{u}=1$'),
    'r_tan': C3("Ajoyib limitlarni eslang: $\\dfrac{\\mathrm{tg}\\,u}{u}\\to1$, $\\dfrac{\\sin u}{u}\\to1$ $(u\\to0)$", 'Вспомните замечательные пределы: $\\dfrac{\\mathrm{tg}\\,u}{u}\\to1$, $\\dfrac{\\sin u}{u}\\to1$ $(u\\to0)$', 'Recall the remarkable limits: $\\dfrac{\\mathrm{tg}\\,u}{u}\\to1$, $\\dfrac{\\sin u}{u}\\to1$ $(u\\to0)$'),
    'r_cos': C3("$1-\\cos u=2\\sin^2\\dfrac{u}{2}$ dan foydalaning, so'ng birinchi ajoyib limit", 'Используйте $1-\\cos u=2\\sin^2\\dfrac{u}{2}$, затем первый замечательный предел', 'Use $1-\\cos u=2\\sin^2\\dfrac{u}{2}$, then the first remarkable limit'),
    'r_ex': C3("Ajoyib limitni eslang: $\\lim\\limits_{u\\to0}\\dfrac{e^u-1}{u}=1$", 'Вспомните замечательный предел: $\\lim\\limits_{u\\to0}\\dfrac{e^u-1}{u}=1$', 'Recall the remarkable limit: $\\lim\\limits_{u\\to0}\\dfrac{e^u-1}{u}=1$'),
    'r_ln': C3("Ajoyib limitni eslang: $\\lim\\limits_{u\\to0}\\dfrac{\\ln(1+u)}{u}=1$", 'Вспомните замечательный предел: $\\lim\\limits_{u\\to0}\\dfrac{\\ln(1+u)}{u}=1$', 'Recall the remarkable limit: $\\lim\\limits_{u\\to0}\\dfrac{\\ln(1+u)}{u}=1$'),
    'r_asin': C3("Ajoyib limitlarni eslang: $\\dfrac{\\arcsin u}{u}\\to1$, $\\dfrac{\\mathrm{tg}\\,u}{u}\\to1$ $(u\\to0)$", 'Вспомните замечательные пределы: $\\dfrac{\\arcsin u}{u}\\to1$, $\\dfrac{\\mathrm{tg}\\,u}{u}\\to1$ $(u\\to0)$', 'Recall the remarkable limits: $\\dfrac{\\arcsin u}{u}\\to1$, $\\dfrac{\\mathrm{tg}\\,u}{u}\\to1$ $(u\\to0)$'),
    'r_e1': C3("Ikkinchi ajoyib limit: $\\left(1+\\dfrac{1}{t}\\right)^t\\to e$ $(t\\to\\infty)$; darajani shu ko'rinishga keltiring", 'Второй замечательный предел: $\\left(1+\\dfrac{1}{t}\\right)^t\\to e$ $(t\\to\\infty)$; приведите степень к этому виду', 'The second remarkable limit: $\\left(1+\\dfrac{1}{t}\\right)^t\\to e$ $(t\\to\\infty)$; bring the power to this form'),
    'r_e2': C3("Ikkinchi ajoyib limit: $(1+u)^{\\frac1u}\\to e$ $(u\\to0)$", 'Второй замечательный предел: $(1+u)^{\\frac1u}\\to e$ $(u\\to0)$', 'The second remarkable limit: $(1+u)^{\\frac1u}\\to e$ $(u\\to0)$'),
    'r_e3': C3("Kasrni $1+\\dfrac{\\dots}{x+b}$ ko'rinishida yozing va ikkinchi ajoyib limitni qo'llang", 'Запишите дробь в виде $1+\\dfrac{\\dots}{x+b}$ и примените второй замечательный предел', 'Write the fraction as $1+\\dfrac{\\dots}{x+b}$ and use the second remarkable limit'),
}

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
                seen.add(key); p['tp'] = j; p['h'] = HINT[f.__name__]
                ans = p['opts'][p['ans']] if p['k'] == 'mc' else p['a']   # the full solution ends on the answer
                assert p.get('s') and p['s'][-1].replace(' ', '').endswith(ans.replace(' ', '')), (f.__name__, p['s'][-1], ans)
                lst.append(p)
        out[tid] = lst
    return out

GEN = bank()
