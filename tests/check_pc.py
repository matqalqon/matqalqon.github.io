"""Computer literacy data check: every text in three languages, prices, lessons point at real parts and zones.
Prints "0 failed" when all is right."""
import os, sys, re
sys.path.insert(0, os.path.join(os.path.dirname(__file__), '..'))
import content.computer.pc as PC
fails = []
def tri(v, where):
    if isinstance(v, tuple) and len(v) == 3 and all(isinstance(x, str) for x in v):
        if not all(x.strip() for x in v): fails.append(where + ': empty language')
        if re.search(r'[\u0400-\u04FF]', v[0]): fails.append(where + ': Cyrillic in Uzbek')
        return
    if isinstance(v, (list, tuple)): [tri(x, f'{where}[{i}]') for i, x in enumerate(v)]
    elif isinstance(v, dict): [tri(x, f'{where}.{k}') for k, x in v.items()]
for n in ('PARTS', 'STEPS', 'CHECKS', 'UI', 'ZONES', 'FEAT', 'FAULTS'): tri(getattr(PC, n), n)
# Ta'mirlash (Repair): each fault leaves undone lesson actions that really are in the lesson, with a symptom, a hint and a reason
_all = [a for s in PC.STEPS for a in s['acts'] if a != 'look']
if len(PC.FAULTS) < 6: fails.append('Repair: fewer than 6 faults')
for f in PC.FAULTS:
    left_ = list(_all)
    for a in f['acts']:
        if a in left_: left_.remove(a)
        else: fails.append(f"fault {f['id']}: {a} is not a lesson action")
    for k in ('sym', 'hint', 'why'):
        if k not in f: fails.append(f"fault {f['id']}: no {k}")
    # how to fix it, step by step (owner, 2026-12-31: "All nosozliks dont have proper logic and solving instructions")
    if len(f.get('fix') or []) < 3: fails.append(f"fault {f['id']}: fewer than 3 steps in fix")
if len({f['id'] for f in PC.FAULTS}) != len(PC.FAULTS): fails.append('Repair: two faults share an id')
ids = {p['id'] for p in PC.PARTS}
for p in PC.PARTS:
    if not isinstance(p.get('price'), (int, float)) or p['price'] < 0: fails.append('price ' + p['id'])
CLICKS = {'lever', 'm2screw', 'panel', 'psuscrew', 'mbscrew', 'cover0', 'cover1', 'gpuscrew', 'tidy', 'psusw', 'power'}
seen = set()
for s in PC.STEPS:
    for r in s.get('req', []):
        if r not in seen: fails.append(f"{s['id']}: needs {r}, which is not an earlier step")
    seen.add(s['id'])
    if not s['acts']: fails.append(f"{s['id']}: no actions")
    for a in s['acts']:
        if a.startswith('click:') and a[6:] not in CLICKS: fails.append(f"{s['id']}: unknown click {a}")
        if not (a == 'look' or a.startswith('click:') or a.startswith('place:')): fails.append(f"{s['id']}: bad action {a}")
    if s['acts'] != ['look'] and len(s['how']) < 1: fails.append(f"{s['id']}: no hints")
    for a in s['acts']:
        if a.startswith('place:'):
            part, zone = a[6:].split('@')
            if part not in ids: fails.append(f"{s['id']}: unknown part {part}")
            if zone not in PC.ZONES and zone not in ('cpu',): fails.append(f"{s['id']}: unknown zone {zone}")
print(len(PC.PARTS), 'parts,', len(PC.STEPS), 'lessons,', len(PC.CHECKS), 'checks,', len(PC.FEAT), 'features')
for f in fails: print('FAIL', f)
print(len(fails), 'failed'); sys.exit(1 if fails else 0)
