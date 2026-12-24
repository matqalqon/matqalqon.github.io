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
for n in ('PARTS', 'STEPS', 'CHECKS', 'UI', 'ZONES'): tri(getattr(PC, n), n)
ids = {p['id'] for p in PC.PARTS}
for p in PC.PARTS:
    if not isinstance(p.get('price'), (int, float)) or p['price'] < 0: fails.append('price ' + p['id'])
for s in PC.STEPS:
    for a in s['acts']:
        if a.startswith('place:'):
            part, zone = a[6:].split('@')
            if part not in ids: fails.append(f"{s['id']}: unknown part {part}")
            if zone not in PC.ZONES and zone not in ('cpu',): fails.append(f"{s['id']}: unknown zone {zone}")
print(len(PC.PARTS), 'parts,', len(PC.STEPS), 'lessons,', len(PC.CHECKS), 'checks')
for f in fails: print('FAIL', f)
print(len(fails), 'failed'); sys.exit(1 if fails else 0)
