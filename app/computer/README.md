# app/computer — Kompyuter savodxonligi (Computer literacy)

`pc.html` + `pc.js`: a 3D PC builder in the datasheet look of the owner's video (2026-12-29): a white technical sheet with
monospace labels and green accents, a framed 3D figure (caption, AZ/EL/ZOOM readout), realistic physically based parts with soft
shadows, a lessons strip, an inspector with *what it does*, specs and a system log.

Layout: the lesson steps in the left sidebar, the 3D bench in the middle, the parts list along the bottom, the inspector on the right;
◧ / ◨ hide the side panels. Nothing is labelled until you point at it: every part and every place (socket, slots, headers, rear
ports, the case's front buttons and jacks) lights up in its own colour with a tag; a click opens a card that closes with ✕.
👁 *Ichini ko'rish* makes the case see-through; 💡 *Maslahatlar* turns the lesson hints on and off (each hint also closes with ✕).

- **O'rganish (explore):** the finished computer; point at anything, or pick a part or a place in the left list to fly to it.
- **Dars (lesson):** 18 steps, from an empty board to the BIOS. The student drags each part from the bottom list to its place
  and presses the screws, levers and switches; nothing is placed for them. Any step can be opened, except those that need
  earlier ones (a popup lists them). Every action is saved in the browser and replayed, so progress survives step changes and reloads.
  The motherboard sits on the bench at 1.9x so the slots are easy to see; in the case it is its real size. The case shows once a step needs it.
- **Test:** no hints and no corrections; parts leave the list when used; *Yakunlash* (Complete) checks 28 points and boots the PC if all is right.

Text and data: `content/computer/pc.py` (parts, prices, lessons with their required steps, checks, zone names, the hover features; uz/ru/en). Models: `models/` (see `models/LICENSE.md`).
Built by `build/build_site.py` into `dist/pc.html`; checked by `tests/check_pc.py`. Test hooks: `window.MQPCX`.
