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

A topic's full theory for an 80-minute class is `content/history/th/<id>.py`: `TH`, a list of blocks, `(L(title), L(text))` or `(L(title), L(text), IMG(k, L(caption)))`. It opens with the class plan (minutes for each question), follows the lecture and the teacher's presentation in order, and ends with review questions. In the text, a line break starts a paragraph and `• ` a list item. Where the presentation and the lecture disagree, or a fact comes from neither, the block says so (*o'qituvchi tekshirsin*, "teacher to check"; *Ma'ruzadan tashqari*, "beyond the lecture"). A picture is `app/history/theory_img/<k>.webp`; its caption begins *O'qituvchi taqdimotidan*. The build fails if a block lacks a language or a picture.

Battle colours (`BATS` in `app/history/hist_stage.js`), what each army wore as the sources show it. Where a source is a secondary summary, it says so; the teacher may check them.

| Army | In the animation | Source |
|---|---|---|
| Macedonians (and the Maracanda garrison) | linen corselet over a red tunic, bronze helmet and shield, red banner | Linen corselets (linothorax) were standard: [Linothorax](https://en.wikipedia.org/wiki/Linothorax). Red is the most common tunic colour (also white, blue, yellow; purple only for the elite): N. Sekunda's summary in *The Macedonian Phalanx*, ch. 2. |
| Sogdians and Saka | red kaftan and trousers, pointed cap | Madder-red trousers and kaftans in Saka burials (Pazyryk, Shilikty): [Saka](https://en.wikipedia.org/wiki/Saka); red from madder, blue from indigo: British Museum, *Scythians* exhibition text. |
| Persians of Darius I | yellow robe, blue trousers and shield | The glazed-brick archers of Susa: yellow, blue, brown, white glazes ([Encyclopaedia Iranica](https://www.iranicaonline.org/articles/achaemenid-glazed-brick-decoration/), [British Museum](https://www.britishmuseum.org/collection/object/W_Loan-78)). |
| Khwarazmians | iron lamellar and mail, large shields | Heavy cavalry in metal lamellar, large *januwiyah* shields: secondary summaries only; no colour is known. |
| Mongols | leather lamellar lacquered dark | [Military of the Mongol Empire](https://en.wikipedia.org/wiki/Military_of_the_Mongol_Empire): hardened leather coated in lacquer; [Royal Armouries](https://royalarmouries.org/objects-and-stories/stories/the-mongols/arms-and-armour-of-the-mongol-empire). |
| Temur's army | each unit in its banner's colour: the centre yellow, the force at the water white, the right wing red | Timur told his units apart by colour, a unit's armour matching its banner (red, yellow, white): Yazdi, Abdurazzaq Samarqandi and Mirkhond, in Z. Rakhimova, ["Military costume of the epoch of Timur"](https://sanat.orexca.com/2008/2008-3/zukhra_rakhimova-4/). Which unit had which colour at Ankara is not recorded. |
| Ottomans, 1402 | blue coats, red banners | Red flags of the Janissary corps (14th-century reform): [FIAV paper on Ottoman military flags](https://www.fiav.org/wp-content/uploads/2021/05/17-31-Martykan-HistoryOfOttomanMilitaryFlags.pdf). Their dress in 1402 is not known; blue is one of the corps' colours ([Janissary](https://en.wikipedia.org/wiki/Janissary), undated). The white *börk* cap is shown only from about 1480, so it is not used. |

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
