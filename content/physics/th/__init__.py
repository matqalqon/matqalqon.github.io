# The long theory of the Physics lectures, one file per lecture (kin.py, newt.py, gas.py, ...): enough for an 80-minute class
# (owner, 2026-12-28: "do the same with Physics, make them suitable for 80 min classes and update theory with pictures").
# Each file has TH = [(title, text), ...] or (title, text, IMG(...)), all (uz, ru, en). In a text, a line break starts a new
# paragraph and a line that starts with "• " is a list item; units in brackets ([m/s]) are localised by the build.
# Sources: the department's lecture presentations the owner sent (1-mavzu Mexanika, 2-mavzu Nyuton qonunlari, 3-mavzu Energiya,
# 4-mavzu Energiyaning saqlanish qonuni, 6-mavzu Deformatsiya xodisasi, Molekulyar fizika) and the course textbooks they list
# (Giancoli; Abduraxmonov, Egamov). Anything the teacher should check is marked "o'qituvchi tekshirsin".
import importlib


def OLD(i, img=None):
    """Block i of the lecture's short theory (in sem1.py / sem2.py, already checked), kept in the long one, with a picture if given."""
    return ('old', i, img)


def merge(short, long):
    """The long theory with every OLD(i) replaced by the short theory's block i (and its picture)."""
    out = []
    for b in long:
        if b[0] == 'old':
            o = tuple(short[b[1]][:2])
            out.append(o + ((b[2],) if b[2] else ()))
        else:
            out.append(b)
    used = [b[1] for b in long if b[0] == 'old']
    assert len(set(used)) == len(used), 'a short block is used once'
    return out


def load(tid):
    """The long theory of lecture tid, or None if it has none yet."""
    try:
        return importlib.import_module('content.physics.th.' + tid).TH
    except ModuleNotFoundError:
        return None
