# app/computer — Kompyuter savodxonligi (Computer literacy)

`pc.html` + `pc.js`: a 3D PC builder in the datasheet look of the owner's video (2026-12-29): a white technical sheet with
monospace labels and green accents, a framed 3D figure (caption, AZ/EL/ZOOM readout), realistic physically based parts with soft
shadows, a lessons strip, an inspector with *what it does*, specs and a system log.

Layout: the lesson steps in the left sidebar, the 3D bench in the middle, the parts list along the bottom, the inspector on the right;
◧ / ◨ hide the side panels. Nothing is labelled until you point at it: every part and every place (socket, slots, headers, rear
ports, the case's front buttons and jacks) lights up in its own colour with a tag; a click opens a card that closes with ✕.
👁 *Ichini ko'rish* makes the case see-through; 💡 *Maslahatlar* turns the lesson hints on and off (each hint also closes with ✕).

- **Dars (lesson):** 18 steps, from an empty board to the BIOS; the page always opens here, at step 01. The student drags each part from the bottom list to its place
  and presses the screws, levers and switches; nothing is placed for them. Any step can be opened, except those that need
  earlier ones (a popup lists them). Every action is saved in the browser and replayed, so progress survives step changes and reloads.
  The motherboard sits on the bench at 1.9x so the slots are easy to see; in the case it is its real size. The case shows once a step needs it.
  When the last step is done, *Kompyuter qanday ishlaydi* plays (and replays from the last step's button): six scenes on the built,
  running PC — the mains into the power supply, the power cables, the data path SSD → RAM → CPU → GPU, cool air pulled in by the
  front fans and warm air leaving at the back and top (moving particles, blue to orange), the cooler, then the whole PC running.
- **Ta'mirlash (Repair, replaced O'rganish on 2026-12-29: it did the same as Dars):** a built PC with one fault (8 in
  `FAULTS`: the PSU switch, the case button wires, the 24-pin, the CPU 8-pin, the memory, the graphics card power, the CPU fan,
  the drive). The power button is pressed for the student: the POST log and the card show the signs; a hint can be opened; only the
  fault's own actions are taken (anything else: "this is fine"); once fixed the PC starts and the card says why. Progress is saved.
- **Test:** no hints and no corrections; parts leave the list when used; *Yakunlash* (Complete) checks 28 points and boots the PC if all is right.

Text and data: `content/computer/pc.py` (parts, prices, lessons with their required steps, checks, zone names, the hover features; uz/ru/en). Models: `models/` (see `models/LICENSE.md`).
Built by `build/build_site.py` into `dist/pc.html`; checked by `tests/check_pc.py`. Test hooks: `window.MQPCX`; browser check: `tests/check_site.py --only pc_builder`.

Loading: the 7 models are decoded by the browser (a `data:` URL fetch), and before the loading screen goes every texture is sent
to the graphics card one per frame and every shader is compiled (`compileAsync`), so the first seconds on the page do not freeze.
