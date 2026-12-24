# app/computer — Kompyuter savodxonligi (Computer literacy)

`pc.html` + `pc.js`: a 3D PC builder in the style of the owner's reference video (cream blueprint paper, an isometric bench,
flat toon colours with ink outlines, a lessons strip, an inspector with *what it does*, specs and a system log).

- **O'rganish (explore):** the finished computer; click any part for what it does, its specs and price.
- **Dars (lesson):** 10 steps; each shows where and how to put the part (numbered hint callout, a pulsing outline, an arrow).
  The motherboard sits on the bench at 1.9x so the slots are easy to see; in the case it is its real size.
- **Test:** no hints and no corrections; parts leave the list when used; *Yakunlash* (Complete) checks 18 points and boots the PC if all is right.

Text and data: `content/computer/pc.py` (parts, prices, lessons, checks, zone names; uz/ru/en). Models: `models/` (see `models/LICENSE.md`).
Built by `build/build_site.py` into `dist/pc.html`; checked by `tests/check_pc.py`. Test hooks: `window.MQPCX`.
