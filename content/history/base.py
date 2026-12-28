# Helpers for the History subject's data (content/history/*.py). Text is always (uz, ru, en).
# A scene ('sc') is drawn by app/history/hist_stage.js; every scene plays as numbered steps with a caption
# under the picture (never over it), ◀ ❚❚ ▶, and has a 3D and a 2D view.


def L(uz, ru, en):
    return (uz, ru, en)


def Q(q, a, ok, why):
    """A test question: q, answers a (the first one listed need not be right), ok = index of the right one, why = explanation."""
    return dict(q=q, a=a, ok=ok, why=why)


def EV(date, t, d, ic='•', col='#13a58a', more=None, img=None):
    """A timeline event: date as written ('1991.08.31', 'XIV-XV asr', 'mil. avv. 329'), title, text (short, on the card), emoji
    ('gerb' draws the state emblem), colour, and an optional longer text for the step caption. img: a real picture for the
    gallery's frame, PIC(key, aspect, caption): app/history/models/p_<key>.js (tools/history/paint.py; credits in LICENSE.md)."""
    e = dict(date=date, t=t, d=d, ic=ic, col=col)
    if more: e['more'] = more
    if img: e['img'] = img
    return e


def PIC(k, a, cap):
    """A gallery picture: its key (models/p_<k>.js), its aspect (width / height, printed by tools/history/paint.py) and what it shows (uz, ru, en)."""
    return dict(k=k, a=round(a, 3), cap=cap)


def IMG(k, cap, per_lang=False):
    """A picture beside a theory block: app/history/theory_img/<k>.webp (from the teacher's presentations, owner 2026-12-28) and its caption (uz, ru, en)."""
    return dict(k=k, cap=cap, l=per_lang)   # per_lang: one file per language, <k>_uz.webp, <k>_ru.webp, <k>_en.webp (a chart with words on it)


def TL(ev, cam='road'):
    """A timeline scene: the events one by one along a 3D road (2D: a line with cards)."""
    return dict(k='tl', ev=ev, cam=cam)


def N(id, t, x, y, col='#13a58a', ic=''):
    """A node of a diagram scene, at (x, y) in the diagram's plane."""
    return dict(id=id, t=t, x=x, y=y, col=col, ic=ic)


def ST(t, d, **k):
    """A step of a scene: title, explanation, plus what it shows (on=[node ids], hi={country: colour}, pins, arcs, focus, ...)."""
    return dict(t=t, d=d, **k)


def SCH(nodes, links, st):
    """A diagram scene: glowing tiles joined by beams (3D) or boxes and lines (2D); each step lights some nodes."""
    return dict(k='sch', nodes=nodes, links=links, st=st)


def MAP(view, st, **k):
    """A map scene: view 'ca' (Central Asia relief), 'world' (flat world) or 'globe'; each step colours countries (hi),
    drops pins [(lon, lat, (uz, ru, en))], draws arcs [(lon1, lat1, lon2, lat2)] and moves the camera (focus=(lon, lat, zoom))."""
    return dict(k='map', view=view, st=st, **k)


def BAT(b, st, **k):
    """A battle scene: b names its choreography in hist_stage.js (terrain, armies, moves); st are the steps' captions."""
    return dict(k='bat', b=b, st=st, **k)


def BARS(unit, data, st, **k):
    """A chart scene: 3D bars growing from the floor; data [(label, value)]; optional title= (heading) and note= (legend line) for the board look."""
    return dict(k='bars', unit=unit, data=data, st=st, **k)


def PARL(st, seats=150, **k):
    """A parliament scene: a 3D hemicycle of seats (2D: a half-circle of dots); each step colours groups of seats:
    st[i]['g'] = [(count, colour, (uz, ru, en) label)], the seats filled in order."""
    return dict(k='parl', seats=seats, st=st, **k)


def styles(topics, table):
    """Give each scene its look: table = {topic id: [style of scene 1, scene 2, ...]} (None keeps the default).
    No kind:style may be used more than twice in one course (owner, 2026-12): different topics look different."""
    use = {}
    for t in topics:
        st = table.get(t['id'], [])
        scs = t['sc'] if isinstance(t['sc'], list) else [t['sc']]
        assert len(st) <= len(scs), (t['id'], st)
        for sc, s in zip(scs, st):
            if s is None or s == 'battle':
                continue
            sc['style'] = s
            k = sc['k'] + ':' + s
            use[k] = use.get(k, 0) + 1
            assert use[k] <= 2, ('style used more than twice', k)
    return use
