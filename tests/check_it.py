"""IT courses data check (content/it/: System architecture, Cybersecurity): every text in three languages, Latin Uzbek, every worked
example's answer recomputed (chk), quiz answers in range, lesson steps and links sound, levels rising gently. Prints "0 failed"."""
import os, sys, re
sys.path.insert(0, os.path.join(os.path.dirname(__file__), '..'))
import content.it.arch as ARCH, content.it.sec as SEC
fails = []
def tri(v, where):
    if isinstance(v, tuple) and len(v) == 3 and all(isinstance(x, str) for x in v):
        if not all(x.strip() for x in v): fails.append(where + ': empty language')
        if re.search(r'[\u0400-\u04FF]', v[0]): fails.append(where + ': Cyrillic in Uzbek')
        if re.search(r'[\u0400-\u04FF]', v[2]): fails.append(where + ': Cyrillic in English')
        if v[0] == v[2] and re.search(r'[a-z]{4} [a-z]{4} [a-z]{4}', v[0]) and v[0] != v[1]: fails.append(where + ': Uzbek text left in English')
        return
    if isinstance(v, (list, tuple)): [tri(x, f'{where}[{i}]') for i, x in enumerate(v)]
    elif isinstance(v, dict): [tri(x, f'{where}.{k}') for k, x in v.items() if k != 'chk']
n_ex = n_q = n_st = 0
for C in (ARCH, SEC):
    tri(C.TITLE, C.ID + '.title'); ids = set(); lv = []
    for m in C.MODS:
        tri(m['t'], C.ID + '.module')
        for L in m['lessons']:
            w = L['id']; ids.add(w); lv.append(L['lvl'])
            if w in ids - {w}: fails.append(w + ': repeated id')
            for k in ('t', 'sub', 'learn', 'nodes', 'steps', 'chips', 'fx', 'ex', 'quiz', 'task'): tri(L[k], f'{w}.{k}')
            if not (5 <= len(L['steps']) <= 8): fails.append(f'{w}: {len(L["steps"])} steps (5–8 fit an 80-minute class)')
            if len(L['ex']) < 3: fails.append(f'{w}: fewer than 3 worked examples')
            if len(L['quiz']) < 4: fails.append(f'{w}: fewer than 4 quiz questions')
            if not L['src']: fails.append(f'{w}: no sources')
            if L['lvl'] not in (1, 2, 3): fails.append(f'{w}: level {L["lvl"]} (the page knows 1 beginner, 2 intermediate, 3 upper-intermediate)')
            for i, s in enumerate(L['steps']):
                n_st += 1; en = s['x'][2]
                if not (120 <= len(en) <= 340): fails.append(f'{w} step {i + 1}: {len(en)} characters in English (keep 120–340: easy, not too long)')
            # what the page puts on the floor at each step (app/it/it.js shownAt): a part shows from the first step that lights it,
            # links it, fills its cells or marks it down. Step 1 shows only the start, at most two parts and no attack; each later
            # step brings at most three new parts (owner 2026-12-29, MAT-28: "i am at 1st step and being shown step 3 already").
            used_by = lambda x: set(x.get('hi', [])) | set(x.get('fail', [])) | set(x.get('m', {}) or {}) | {k for e in x.get('e', []) for k in e[:2]}
            ever = set().union(*[used_by(x) for x in L['steps']]); seen = set(); prev = set()
            for i, s in enumerate(L['steps']):
                seen |= used_by(s); now = {k for k in s['show'] if k in seen or k not in ever}
                if i == 0 and len(now) > 2: fails.append(f'{w} step 1 shows {len(now)} parts ({", ".join(sorted(now))}): show only the start, at most 2')
                if i == 0 and any(e[2] == 'atk' for e in s.get('e', [])): fails.append(f'{w} step 1 already shows an attack')
                if i > 0 and len(now - prev) > 3: fails.append(f'{w} step {i + 1} brings {len(now - prev)} new parts ({", ".join(sorted(now - prev))}): at most 3, one idea a step')
                prev = now
            for i, e in enumerate(L['ex']):
                n_ex += 1
                try: ok = e['chk']()
                except Exception as x: ok = False; fails.append(f'{w} example {i + 1}: {x!r}')
                if ok is not True and not (ok and bool(ok)): fails.append(f'{w} example {i + 1}: the answer does not check')
            for i, q in enumerate(L['quiz']):
                n_q += 1
                if not 0 <= q['a'] < len(q['o']): fails.append(f'{w} quiz {i + 1}: answer out of range')
                if len({o[2] for o in q['o']}) != len(q['o']): fails.append(f'{w} quiz {i + 1}: repeated option')
    if lv != sorted(lv): fails.append(C.ID + ': levels go down (they should rise gently)')
    if any(b - a > 1 for a, b in zip(lv, lv[1:])): fails.append(C.ID + ': a level is skipped')
print(sum(len(m['lessons']) for C in (ARCH, SEC) for m in C.MODS), 'lessons,', n_st, 'steps,', n_ex, 'worked examples,', n_q, 'quiz questions')
for f in fails: print('FAIL', f)
print(len(fails), 'failed'); sys.exit(1 if fails else 0)
