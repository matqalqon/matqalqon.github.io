# content/ — the textbook

- `topics/` the 32 sections of *Hisob (Calculus)*, one file per chapter: `ch1.py` … `ch7.py`. Each topic is a `T(...)` (title, why, theory, 3 worked examples) followed by an `M(...)` (history, 4 real-life uses, 2 more worked examples). `_base.py` holds the SymPy symbols, the chapter names and these two functions. `plan.py` holds each topic's plan (reja): its numbered subsections and textbook pages, copied from the book's table of contents. `sections.py` holds full lessons, one subsection at a time (1.1 so far: an 80-minute class), with `SECTION_CHECKS` for every number they quote. 1.1 has 21 worked examples, each tagged with its subsection (`sec`).
- `bio/` biology: `body.py` (organ systems, specialists and how to become one, the 12 topics of *Odam anatomiyasi* OAN1204) and `organs.py` (85 organs: name, Latin, where, what it does, the university layer, a fact, specialists, course topic) and `botany2.py` (Botanika module 2: the program's 12 lectures, orders and families) and `course.py` (the biology course explorer `biology.html`: years 1–4, courses, topics with why and theory, scene labels; the build adds the anatomy and dentistry topics) and `plant_parts.py` (what each labelled part of a Botanika drawing is, what happens in each scene, the stages of mitosis and meiosis; uz/ru/en) and `plants3d.py` (the real plant models of the Botanika drawings: Sketchfab file, author, name in three languages, labels pinned to parts, which topics show them) and `library.py` (the organ atelier `organs.html`: 15 rich organ pages with parts, facts and *how it works* steps; the scan, the realistic models and neighbours of the other anatomy pages; the body tour). Checked by `tests/check_bio.py`; the teacher checks the facts. `metodika.py`: the Metodika theory slides (24 topics, uz/ru/en).
- `history/` the History subject: `glob.py` (Globallashuv, 15 topics) and `yot.py` (Yangi O'zbekiston tarixi, 12 topics), written from the lectures the owner's father gave; each topic has why, theory slides, its scenes (steps with captions) and a quiz. `base.py` holds the helpers (`L`, `Q`, `MAP`, `TL`, `BAT`...), `geo.json` the maps (Natural Earth, made by `tools/history/geo.py`).
- `quiz/` the 25 quiz lessons of the first version, used by the Practice mission: `lessons.py`, `lessons_extra.py`, and RU/EN in `translations_*.py`.

**Why Python:** every answer has a SymPy check right next to it (`chk=lambda: ...`), see `docs/DECISIONS.md`.

**Rules:** text is a `(uz, ru, en)` tuple; Uzbek in Latin script with `'` (oʻ, gʻ); decimal comma (`0{,}5` in LaTeX). How to edit: `docs/CONTENT.md`.

After any change, run `python3 tests/check_maths.py` (must print `0 failed` and `FAILS: 0`) and rebuild.

**Does not belong here:** code that runs in the browser (→ `app/`).
