# Fizika, semester 2 (12 lectures): oscillations and waves, optics, quantum physics, solids and semiconductors, the nucleus.
# The lecture list is the Fizika programme (kunduzgi, 2026-2027), semester 2, M1-M12.
from content.physics import waves, quant

TOPICS = waves.TOPICS + quant.TOPICS

from content.physics.base import attach as _attach
from content.physics.why2 import W2 as _W2
_attach(TOPICS, _W2)


# The long theory for an 80-minute class (owner, 2026-12-28): content/physics/th/<id>.py replaces the short one where it exists.
from content.physics.th import load as _load_th, merge as _merge_th
for _t in TOPICS:
    _l = _load_th(_t['id'])
    if _l: _t['th'] = _merge_th(_t['th'], _l)
