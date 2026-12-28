# Helpers for the Physics subject's data (content/physics/*.py). Text is always (uz, ru, en); a formula-only string may be plain.
# The course follows the Fizika programme (2026-2027, kunduzgi): semester 1, 18 lectures (mechanics, molecular physics and
# thermodynamics, electricity and magnetism); semester 2, 12 lectures (oscillations and waves, optics, quantum, solid state,
# the nucleus). Each topic is drawn by app/physics/phys_stage.js as an open textbook on a desk (the owner's reference videos):
# the left page holds the title, the formula of the step and a question under a flap; on the right page a pencil-sketch
# apparatus rises and animates, step by step, exactly as the step's caption says.
# Formulas are written as people write them (Unicode: ², ₀, Δ, ω, √, ·), not as code.


def L(uz, ru, en):
    return (uz, ru, en)


def IMG(k, cap, wide=False):
    """A picture beside a theory block: app/physics/theory_img/<k>.webp (from the teacher's presentations) and its caption
    (uz, ru, en); wide: it spans the page with the text under it (a whole infographic slide)."""
    return dict(k=k, cap=cap, wide=wide)


def Q(q, a, ok, why):
    """A test question: q, answers a, ok = index of the right one, why = explanation."""
    return dict(q=q, a=a, ok=ok, why=why)


def ST(t, d, f=None, **k):
    """A step of the apparatus: title, explanation (the caption under the picture), and the formula the left page shows."""
    s = dict(t=t, d=d, **k)
    if f:
        s['f'] = f
    return s


def LAB(a, st, **k):
    """A scene: a names the apparatus in phys_stage.js (APP[a]); its steps st play in order."""
    return dict(k='lab', a=a, st=st, **k)


def PAGE(f, terms, q, opts, ok, ans):
    """The left page: the main formula, its symbols [(symbol, (uz, ru, en))], and a question with choices; its answer is
    under a paper flap that the reader lifts (ok = index of the right choice, ans = why)."""
    return dict(f=f, terms=[[s, m] for s, m in terms], q=q, opts=opts, ok=ok, ans=ans)


def EX(q, sol, ans, chk):
    """A worked example: the problem, the solution lines, the answer; chk() must return True (tests/check_physics.py)."""
    return dict(q=q, sol=sol, ans=ans, chk=chk)


def close(a, b, rel=1e-3):
    """True when a and b agree to rel (the printed answers are rounded)."""
    return abs(a - b) <= rel * max(abs(a), abs(b), 1e-12)


def T(id, ic, t, why, th, page, sc, ex, quiz):
    assert len(ex) >= 3, (id, 'at least 3 worked examples')
    assert len(quiz) >= 5, (id, 'at least 5 quiz questions')
    assert len(th) >= 4, (id, 'at least 4 theory slides')
    return dict(id=id, ic=ic, t=t, why=why, th=th, page=page, sc=sc, ex=ex, quiz=quiz)


def attach(topics, notes):
    """Puts each "why it happens" note (why1.py, why2.py) on its apparatus step as s['w']; the notes must match the steps."""
    for t in topics:
        st, ws = t['sc']['st'], notes[t['id']]
        assert len(st) == len(ws), (t['id'], 'one why-note per step', len(st), len(ws))
        for s, w in zip(st, ws):
            s['w'] = w
