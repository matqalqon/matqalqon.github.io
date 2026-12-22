# Editing content

All topics are in `content/topics/`, one file per chapter (`ch1.py` … `ch7.py`). In each file, a topic's `T(...)` is followed by its `M(...)`. Each topic's plan (subsection numbers, titles, textbook pages) is in `content/topics/plan.py`; keep it in step with the book.

**Full lessons (`content/topics/sections.py`, so far 1.1).** `SEC[id]` is a list of subsections, each with its scene steps (`st`), suggested minutes (`min`, adding up to 80 for the topic), a goal, the body (blocks: `h` heading, `p` paragraph, `d` definition, `f` formula with the textbook's number, `r` remark, `e` a short solved example) and check questions `q` with answers (shown in practice). A topic with `SEC` shows one subsection at a time in Theory, ending with that subsection's worked examples, and its practice uses only the taught subsections. Worked examples in `ch*.py` carry `sec='1.1.3'` so they are grouped and filtered by subsection. Every number quoted in a lesson needs an entry in `SECTION_CHECKS` at the end of the file; `check_maths.py` runs them.

## A topic's text: `T(...)`

```python
T(id='2.5', ch=2, pg=57, les=[], sc='deriv', col='#1aa58b',
  t=(uz, ru, en), sub=(uz, ru, en), why=(uz, ru, en),
  th=[(uz, ru, en) × 4],
  ex=[dict(q=..., s=[...], a=..., chk=lambda: <SymPy boolean>) × 3])
```
- `q`, `s[i]` and `a` may be one string when they are formulas only, or a `(uz, ru, en)` tuple when they contain words. Never mix languages inside one string like "ham shunday / тоже / same".
- LaTeX goes inside `$...$`. Use raw strings `r"..."`. In non-raw strings, double every backslash (`\\varepsilon`): `\v` and `\d` are escape traps.

## History, uses and examples 4–5: `M(...)`

```python
M('2.5', hist=(uz, ru, en), uses=[(uz, ru, en) × 4], ex=[2 examples with chk])
```

## History (`content/history/`)

Topics are `T(id, ic, t, why, th, sc, quiz)`; scenes are `MAP`, `TL`, `SCH`, `BARS`, `PARL`, `BAT` (`base.py`). Each course ends with `STYLES = styles(TOPICS, {...})`, which gives each scene its look; a look (`kind:style`) may be used at most twice in a course. Quiz questions ask about events, causes and people, not dates (the teacher: students forget dates).

Battle colours (`BATS` in `app/history/hist_stage.js`), what each army wore as far as sources show it. **Teacher, please check the ones marked uncertain:**

| Army | Colour | Source |
|---|---|---|
| Macedonians (and the Maracanda garrison) | purple and crimson, bronze | paint traces on the Alexander Sarcophagus |
| Sogdians and Saka | ochre and brown, pointed caps | the Saka on the Persepolis Apadana reliefs |
| Persians of Darius I | yellow and blue robes | the glazed-brick archers of Susa |
| Mongols | dark lacquered leather | Rashid al-Din's miniatures |
| Khwarazmians | blue cloth and mail | uncertain |
| Ottomans, 1402 | red | uncertain |
| Temur's army | blue | uncertain (the Zafarnama miniatures are later) |

## Verification

`python3 tests/check_maths.py` runs every `chk` (167 examples plus the lesson checks) and must print `0 failed`; it also checks the 225 quiz questions. Use exact numbers (`Rational`), real or positive symbols where needed, and a complex symbol (`symbols('w')`) for complex roots.

## Glossary (`app/glossary.js`)

Entries are `[regex, topics|null, name{uz,ru,en}, meaning{uz,ru,en}]`.
- Order matters: longer patterns come first.
- Single letters need topic lists, because `n` means different things in different topics.
- A label gets a "?" only if at least one entry matches.

## Quiz lessons (`content/quiz/`)

- Content is in `lessons.py` / `lessons_extra.py`, with RU/EN in `translations_sem1.py`, `translations_sem2a.py` and `translations_sem2b.py`. Keys look like `"S1-A12|c0|cap"`; `python3 build/extract_quiz_strings.py` lists them all.
- After editing, run `python3 tests/check_maths.py` and rebuild.

## New scene

1. Add `SC.myKey` in `app/scenes.js` (see the contract in ARCHITECTURE.md).
2. Add handles and layers in `app/interact.js` (`ext('myKey', {...})`).
3. Set `sc='myKey'` on the topic.
4. Rebuild, run `tests/check_site.py` (every handle must drag) and `tests/tools/contact_sheets.py` (look at the contact sheet).

## Biology: the 3D body (`content/bio/`)
- **An organ:** add or change its `O(...)` in `content/bio/organs.py`: id, system, course topic (1–12 of OAN1204), specialists, then `(uz, ru, en)` tuples for the name, where it is, what it does, the university layer and an optional fact. `also=[...]` lists other systems it belongs to.
- **Its shape:** a new organ id needs a shape in `app/bio/body.js` (`put('<id>', geometry, colour)`). `tests/check_bio.py` fails until the data and the drawing match.
- **A specialist:** `S(...)` in `content/bio/body.py`, with kind `doc` (treats), `surg` (operates) or `sci` (researches); `all=True` for one who works with the whole body.
- **Facts:** use the books in the anatomy program (Sapin & Bilich, Ahmedov's atlas). Write a number as a range a textbook gives, and do not add anything you cannot find there. Use a decimal comma in all three languages (`1,5 kg`); the build turns it into a point for English.
- Then run `python3 tests/check_bio.py` and rebuild.
