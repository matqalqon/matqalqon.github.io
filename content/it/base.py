"""Helpers for the IT courses (content/it/arch.py: System architecture, content/it/sec.py: Cybersecurity).

A lesson is one 80-minute class: an isometric 3D scene played step by step (the layout of the owner's reference video, 2026-12-29),
formulas written the way people write them, worked examples whose answers are checked (tests/check_it.py), a quiz and a task.

Text is (uz, ru, en). Inside a text: $...$ is a formula (KaTeX), **bold**, `code`, and a blank line starts a new paragraph.
Uzbek uses Latin script with ' for o'/g'. Decimal comma in uz/ru, dot in en (each language is written out in full here).
"""


def N(k, at, t, i, w=None, c=None, ic=None, tag=None, **kw):
    """A part of the scene.
    k: hex, box, db, laptop, phone, users, chip, stick, disk, wall, lock, cloud, bar, doc, bot, ai, mem (a column of rows cells, cw wide)
    at: (x, z) on the floor grid; t: its name; i: what it is and does; w: why it matters (shown on hover and click)
    c: colour; ic: the icon on its top face; tag: the short word on its top face (a string, or (uz, ru, en))."""
    d = dict(k=k, at=list(at), t=t, i=i)
    if w: d['w'] = w
    if c: d['c'] = c
    if ic: d['ic'] = ic
    if tag: d['tag'] = tag
    d.update(kw)
    return d


def ST(t, x, show=None, hi=None, e=None, v=None, b=None, good=None, ch=None, fail=None, note=None, short=None, tag=None, m=None):
    """A step. show: the parts on the floor (default: the previous step's); hi: the parts lit; e: links [a, b, type, label, group]
    (type: req, res, atk, enc, hs, dat; links of one group move together, groups play in order); v: the numbers above the scene;
    b: badges over parts {part: (text, fill 0..1)}; fail: parts that are down; note: a box in the scene's corner {t, x};
    good: the 'good to know' box; ch: what changed (a list); short: the name in the steps strip;
    m: the cells of 'mem' parts {part: [cell, ...]} top to bottom, a cell being a text or MC(text, c, a, i); a part not named keeps
    the previous step's cells."""
    d = dict(t=t, x=x)
    for k, val in (('show', show), ('hi', hi), ('e', e), ('v', v), ('b', b), ('good', good), ('ch', ch), ('fail', fail), ('note', note), ('short', short), ('tag', tag), ('m', m)):
        if val is not None: d[k] = val
    return d


def MC(t, c=None, a=None, i=None):
    """A memory cell: its text, its colour (ok, bad, warn, new, key, dim or #hex), the address on its left, what it holds (hover)."""
    d = dict(t=t)
    if c: d['c'] = c
    if a: d['a'] = a
    if i: d['i'] = i
    return d


def FX(t, f, x, wh=None):
    """A formula: its name, the formula (LaTeX, as written by hand), what it says, and what each symbol means [(symbol, meaning)]."""
    d = dict(t=t, f=f, x=x)
    if wh: d['wh'] = wh
    return d


def EX(q, s, a, chk):
    """A worked example: the question, the solution, the answer and chk, a function that recomputes the answer (tests/check_it.py)."""
    return dict(q=q, s=s, a=a, chk=chk)


def Q(q, o, a, why):
    """A quiz question: the question, the options, the index of the right one and why it is right."""
    return dict(q=q, o=o, a=a, why=why)


def C(k, t, tot=False):
    """A number shown above the scene (its key and its name)."""
    d = dict(k=k, t=t)
    if tot: d['tot'] = 1
    return d


def LESSON(id, lvl, t, sub, learn, nodes, steps, chips=(), fx=(), ex=(), quiz=(), task=None, src=()):
    """Fills in each step's parts (a step without show keeps the previous step's parts) and checks the links."""
    prev = list(nodes); mem = {}
    for s in steps:
        mem = dict(mem, **s.get('m', {})); s['m'] = {k: v for k, v in mem.items()} if mem else s.get('m')
        if s['m'] is None: s.pop('m')
        for k in s.get('m', {}): assert nodes[k]['k'] == 'mem' and len(s['m'][k]) <= nodes[k].get('rows', 6), (id, 'cells', k)
        if 'show' not in s: s['show'] = list(prev)
        prev = s['show']
        for k in s['show'] + s.get('hi', []) + s.get('fail', []) + list(s.get('b', {})):
            assert k in nodes, (id, 'no part', k)
        for e in s.get('e', []):
            assert e[0] in s['show'] and e[1] in s['show'], (id, 'link to a hidden part', e)
            assert e[2] in ('req', 'res', 'atk', 'enc', 'hs', 'dat'), (id, e)
    return dict(id=id, lvl=lvl, t=t, sub=sub, learn=list(learn), nodes=nodes, steps=list(steps), chips=list(chips), fx=list(fx),
                ex=list(ex), quiz=list(quiz), task=task, src=list(src))
