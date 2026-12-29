/* The loading screens (owner, 2026-12-25: "all pages should get their unique loading depending on a subject, don't use simple
   animations there"). Each subject has its own animated drawing:
     maths    a sine curve draws itself, a point rides it with its tangent, the area under it fills
     physics  a pendulum swings, a wave runs, electrons circle an atom, over an open book (pencil sketch, as the physics pages)
     history  an hourglass runs out and turns over, the years light up along a timeline
     biology  a seed puts down roots, a stem grows, leaves open, the sun turns
     body     a heart beats (lub-dub), the ECG trace runs, blood circles from the heart and back
     organs   the lungs breathe, air runs down the windpipe, the diaphragm moves
     dental   a toothbrush brushes a molar, foam bubbles, the tooth sparkles
     cells    a cell divides (mitosis: the chromosomes line up and part, the cell pinches in two), a DNA helix turns
     pc       a motherboard is built: CPU into the socket, RAM in, the cooler and the RGB fans, the graphics card, power on
     arch     (system architecture) requests run from a laptop through a load balancer to three servers and a database, the servers light up
     sec      (cybersecurity) red attack packets bounce off a shield, green ones pass; a padlock's shackle closes, a key turns
     acct     (sign-in, admin, homework, settings) a pencil writes in a notebook and ticks it, a graduation cap bobs
   The build puts this file inline at the top of every page, after the old-browser guard (build/build_site.py). Pages that load
   3D models in their stage (pc, body, organs) draw the screen there: MQLOAD.mount(host, kind[, {dark}]); MQLOAD.set(0..1)
   moves its bar. Every other page gets a full-page screen at once, which goes when the page has loaded (or MQLOAD.done()).
   Plain old JavaScript on purpose (no let, no arrows): it runs before the guard knows whether the browser is modern. */
(function () {
  var L = 0; try { L = Math.max(0, ['uz', 'ru', 'en'].indexOf(localStorage.getItem('matqalqon-lang'))); } catch (e) {}
  var T = {
    maths: ['Matematika yuklanmoqda', 'Загрузка математики', 'Loading mathematics'],
    physics: ['Fizika yuklanmoqda', 'Загрузка физики', 'Loading physics'],
    history: ['Tarix yuklanmoqda', 'Загрузка истории', 'Loading history'],
    biology: ['Biologiya yuklanmoqda', 'Загрузка биологии', 'Loading biology'],
    body: ['Inson tanasi yuklanmoqda', 'Загрузка тела человека', 'Loading the human body'],
    organs: ["A'zolar kutubxonasi yuklanmoqda", 'Загрузка библиотеки органов', 'Loading the organ library'],
    dental: ['Stomatologiya yuklanmoqda', 'Загрузка стоматологии', 'Loading dentistry'],
    cells: ['Hujayralar yuklanmoqda', 'Загрузка клеток', 'Loading the cells'],
    pc: ['Kompyuter qismlari yuklanmoqda', 'Загрузка деталей компьютера', 'Loading the computer parts'],
    arch: ['Tizimlar dizayni yuklanmoqda', 'Загрузка курса «Проектирование систем»', 'Loading system design'],
    sec: ['Kiberxavfsizlik yuklanmoqda', 'Загрузка кибербезопасности', 'Loading cybersecurity'],
    ency: ['Ensiklopediya ochilmoqda', 'Открываем энциклопедию', 'Opening the encyclopedia'],
    acct: ['Yuklanmoqda', 'Загрузка', 'Loading']
  };
  var K = '#2b2f36', S = 'stroke="' + K + '" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"';
  var SV = {
    maths: '<defs><clipPath id="mqlA"><rect x="20" y="20" height="140" width="0"><animate attributeName="width" values="0;200;200" keyTimes="0;.8;1" dur="4s" repeatCount="indefinite"/></rect></clipPath></defs>'
      + '<g stroke="#dfe4ec" stroke-width="1">' + grid() + '</g>'
      + '<path d="M14 95H228M224 91l5 4-5 4M30 160V12M26 16l4-5 4 5" fill="none" ' + S + '/>'
      + '<path clip-path="url(#mqlA)" d="M20 95C36 50 54 50 70 95S104 140 120 95S154 50 170 95S204 140 220 95Z" fill="#2f6fe4" opacity=".16"/>'
      + '<path class="mql-draw" pathLength="100" d="M20 95C36 50 54 50 70 95S104 140 120 95S154 50 170 95S204 140 220 95" fill="none" stroke="#2f6fe4" stroke-width="3.6" stroke-linecap="round"/>'
      + '<g><animateMotion dur="4s" repeatCount="indefinite" rotate="auto" keyPoints="0;1;1" keyTimes="0;.8;1" calcMode="linear" path="M20 95C36 50 54 50 70 95S104 140 120 95S154 50 170 95S204 140 220 95"/>'
      + '<line x1="-26" y1="0" x2="26" y2="0" stroke="#e8553f" stroke-width="2.4" stroke-linecap="round"/><circle r="5.5" fill="#e8553f" stroke="#fff" stroke-width="2"/></g>'
      + '<g font-family="Georgia,serif" font-style="italic" font-size="19" fill="#5a6476"><text class="mql-up" x="44" y="40">π</text><text class="mql-up d2" x="150" y="34">∫</text><text class="mql-up d3" x="196" y="52">√x</text><text class="mql-up d4" x="96" y="150">Σ</text></g>',
    physics: '<g fill="#fffdf6" ' + S + '><path d="M18 150L118 140L118 160L18 166Z"/><path d="M222 150L122 140L122 160L222 166Z"/></g>'
      + '<path d="M120 138V162" stroke="' + K + '" stroke-width="2"/><g stroke="#c9c2b0" stroke-width="1"><path d="M28 152L108 145M28 157L108 150"/><path d="M212 152L132 145M212 157L132 150"/></g>'
      + '<path d="M26 18H92" ' + S + '/><g class="mql-pend"><line x1="59" y1="18" x2="59" y2="102" stroke="' + K + '" stroke-width="2"/><circle cx="59" cy="110" r="10" fill="#e9a23b" ' + S + '/></g>'
      + '<path d="M59 18V128" stroke="#9aa3ad" stroke-width="1" stroke-dasharray="3 4"/>'
      + '<svg x="100" y="96" width="128" height="34" viewBox="0 0 128 34"><path class="mql-wave" d="M-64 17q8-14 16 0t16 0 16 0 16 0 16 0 16 0 16 0 16 0 16 0 16 0 16 0 16 0 16 0" fill="none" stroke="#2f6fe4" stroke-width="2.6"/></svg>'
      + '<g transform="translate(172 52)"><circle r="6" fill="#e8553f" ' + S + '/>'
      + orbit(0, 'a') + orbit(60, 'b') + orbit(120, 'c') + '</g>',
    history: '<g class="mql-hg"><path d="M76 16H164M76 154H164" stroke="#7a4b23" stroke-width="7" stroke-linecap="round"/>'
      + '<path d="M86 20C86 60 112 72 112 85C112 98 86 110 86 150M154 20C154 60 128 72 128 85C128 98 154 110 154 150" fill="none" ' + S + '/>'
      + '<defs><clipPath id="mqlG"><path d="M88 22C88 60 114 72 114 85C114 98 88 110 88 148H152C152 110 126 98 126 85C126 72 152 60 152 22Z"/></clipPath></defs>'
      + '<g clip-path="url(#mqlG)" fill="#e2b45c"><rect class="mql-top" x="86" y="40" width="70" height="46"/><rect class="mql-bot" x="86" y="112" width="70" height="40"/>'
      + '<line class="mql-stream" x1="120" y1="84" x2="120" y2="150" stroke="#e2b45c" stroke-width="2.6" stroke-dasharray="3 3"/></g>'
      + '<path d="M90 26C92 52 104 62 110 70" stroke="#fff" stroke-width="2" opacity=".7" fill="none"/></g>'
      + '<path d="M14 164H226" stroke="' + K + '" stroke-width="2" stroke-linecap="round"/>' + dots(),
    biology: '<g class="mql-sun"><circle cx="196" cy="34" r="13" fill="#f6c343" ' + S + '/><g stroke="#f6a623" stroke-width="3" stroke-linecap="round">' + rays() + '</g></g>'
      + '<path d="M10 118H230" stroke="#7a5230" stroke-width="3"/><rect x="10" y="119" width="220" height="48" fill="#b98a5e" opacity=".35"/>'
      + '<path class="mql-root" pathLength="100" d="M120 118C118 134 108 140 100 156M120 118C122 136 134 142 142 158M120 118V160" fill="none" stroke="#8a5a32" stroke-width="2.4" stroke-linecap="round"/>'
      + '<ellipse cx="120" cy="118" rx="9" ry="6" fill="#c08a4a" ' + S + '/>'
      + '<path class="mql-stem" d="M120 116C118 96 122 78 120 56" fill="none" stroke="#3f9a4a" stroke-width="5" stroke-linecap="round"/>'
      + '<path class="mql-lf l" d="M120 82C104 70 88 72 80 80C92 90 108 90 120 82Z" fill="#5cbf5e" ' + S + '/>'
      + '<path class="mql-lf r" d="M120 70C136 56 152 58 160 66C148 78 132 78 120 70Z" fill="#5cbf5e" ' + S + '/>'
      + '<g class="mql-bud"><circle cx="120" cy="50" r="9" fill="#f07aa8" ' + S + '/><circle cx="120" cy="50" r="3.6" fill="#f6c343"/></g>',
    body: '<path class="mql-flow" d="M120 50C60 20 22 70 50 108C70 136 104 124 120 112C136 124 170 136 190 108C218 70 180 20 120 50" fill="none" stroke="#f3c7c7" stroke-width="5"/>'
      + drop('#d33a3a', 0) + drop('#d33a3a', 1.2) + drop('#4a6fd6', 2.4) + drop('#4a6fd6', 3.6)
      + '<g class="mql-heart"><path d="M120 112C92 92 80 78 80 62C80 50 90 42 101 42C110 42 116 47 120 54C124 47 130 42 139 42C150 42 160 50 160 62C160 78 148 92 120 112Z" fill="#e0454b" ' + S + '/>'
      + '<path d="M96 54C92 58 91 64 93 70" stroke="#fff" stroke-width="3" opacity=".6" fill="none" stroke-linecap="round"/></g>'
      + '<svg x="20" y="128" width="200" height="36" viewBox="0 0 200 36"><path class="mql-ecg" d="' + ecg() + '" fill="none" stroke="#17a673" stroke-width="2.6" stroke-linejoin="round"/></svg>',
    organs: '<path d="M120 14V58M120 58C110 66 102 70 92 74M120 58C130 66 138 70 148 74" fill="none" stroke="#c9b9ac" stroke-width="9" stroke-linecap="round"/>'
      + '<path d="M120 14V58M120 58C110 66 102 70 92 74M120 58C130 66 138 70 148 74" fill="none" ' + S + ' stroke-dasharray="2 5"/>'
      + '<g class="mql-lung l"><path d="M110 64C98 52 80 56 70 76C60 98 60 124 66 136C80 140 100 134 110 124Z" fill="#f08f9a" ' + S + '/><path d="M104 76C94 84 88 96 86 110M100 90C92 96 80 100 76 108" fill="none" stroke="#c6545f" stroke-width="2"/></g>'
      + '<g class="mql-lung r"><path d="M130 64C142 52 160 56 170 76C180 98 180 124 174 136C160 140 140 134 130 124Z" fill="#f08f9a" ' + S + '/><path d="M136 76C146 84 152 96 154 110M140 90C148 96 160 100 164 108" fill="none" stroke="#c6545f" stroke-width="2"/></g>'
      + air(0) + air(.7) + air(1.4) + air(2.1)
      + '<path class="mql-dia" d="M52 146C86 128 154 128 188 146" fill="none" stroke="#b5544e" stroke-width="5" stroke-linecap="round"/>',
    dental: '<g class="mql-sp s1"><path d="M58 40l3 8 8 3-8 3-3 8-3-8-8-3 8-3z" fill="#7fd3f5"/></g><g class="mql-sp s2"><path d="M182 52l2.6 7 7 2.6-7 2.6-2.6 7-2.6-7-7-2.6 7-2.6z" fill="#7fd3f5"/></g><g class="mql-sp s3"><path d="M170 132l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#7fd3f5"/></g>'
      + '<path d="M82 62C82 44 100 38 110 44C116 48 124 48 130 44C140 38 158 44 158 62C158 80 152 94 150 112C148 128 144 150 136 150C128 150 126 124 120 124C114 124 112 150 104 150C96 150 92 128 90 112C88 94 82 80 82 62Z" fill="#fbfcff" ' + S + '/>'
      + '<path d="M94 60C96 52 102 50 108 52" stroke="#c7d6e8" stroke-width="3" fill="none" stroke-linecap="round"/>'
      + bub(100, 46, 0) + bub(118, 40, .4) + bub(136, 46, .8) + bub(128, 36, 1.2) + bub(108, 36, 1.6)
      + '<g class="mql-brush"><rect x="96" y="12" width="96" height="9" rx="4.5" fill="#2f6fe4" ' + S + '/><rect x="96" y="19" width="30" height="9" rx="2" fill="#fff" ' + S + '/>'
      + '<path d="M100 29V37M106 29V37M112 29V37M118 29V37M124 29V37" stroke="#7fd3f5" stroke-width="3" stroke-linecap="round"/></g>',
    cells: '<defs><filter id="mqlGoo"><feGaussianBlur in="SourceGraphic" stdDeviation="7"/><feColorMatrix values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 22 -9"/></filter></defs>'
      + '<g filter="url(#mqlGoo)" fill="#9fd9c4"><circle class="mql-cl" cx="120" cy="70" r="40"/><circle class="mql-cr" cx="120" cy="70" r="40"/></g>'
      + '<g class="mql-cl"><circle class="mql-nuc" cx="120" cy="70" r="15" fill="#4f9d86"/>' + chrom(-1) + '</g><g class="mql-cr"><circle class="mql-nuc" cx="120" cy="70" r="15" fill="#4f9d86"/>' + chrom(1) + '</g>'
      + '<g transform="translate(28 142)">' + helix() + '</g>',
    pc: '<rect x="14" y="10" width="212" height="150" rx="10" fill="#3e5aa8" ' + S + '/>'
      + '<g fill="none" stroke="#7d97dd" stroke-width="2"><path d="M40 30H100V60M40 44H86M150 30H200V70M24 120H70M24 132H70M110 120V150M190 100H214"/></g>'
      + '<g fill="none" stroke="#bfe0ff" stroke-width="2.4" stroke-dasharray="4 26"><path class="mql-data" d="M40 30H100V60M150 30H200V70M24 120H70"/></g>'
      + '<rect x="94" y="36" width="44" height="44" rx="4" fill="#d3d7de" ' + S + '/>'
      + '<g class="mql-cpu"><rect x="101" y="43" width="30" height="30" rx="3" fill="#c9ced6" ' + S + '/><rect x="108" y="50" width="16" height="16" rx="2" fill="#e9a23b"/></g>'
      + '<g class="mql-ram"><rect x="154" y="22" width="9" height="66" rx="2" fill="#2a2d33" ' + S + '/><rect class="mql-rgb" x="155.5" y="24" width="6" height="8" fill="#a855f7"/></g>'
      + '<g class="mql-ram r2"><rect x="168" y="22" width="9" height="66" rx="2" fill="#2a2d33" ' + S + '/><rect class="mql-rgb" x="169.5" y="24" width="6" height="8" fill="#a855f7"/></g>'
      + '<g class="mql-cool"><circle cx="116" cy="58" r="25" fill="#2a2d33" ' + S + '/><circle class="mql-rgb" cx="116" cy="58" r="21" fill="none" stroke="#ff3b7a" stroke-width="3"/>'
      + '<g class="mql-spin c"><path d="M116 58C116 46 124 40 130 44C124 48 120 54 116 58ZM116 58C128 58 134 66 130 72C126 66 120 62 116 58ZM116 58C116 70 108 76 102 72C108 68 112 62 116 58ZM116 58C104 58 98 50 102 44C106 50 112 54 116 58Z" fill="#9aa3ad"/></g></g>'
      + '<g class="mql-gpu"><rect x="26" y="96" width="150" height="40" rx="5" fill="#41454d" ' + S + '/><rect x="26" y="96" width="150" height="5" fill="#2f6fe4"/>'
      + fan(66, 117, 'f1') + fan(134, 117, 'f2') + '</g>'
      + '<circle class="mql-led" cx="206" cy="146" r="5" fill="#17a673" stroke="' + K + '" stroke-width="2"/>',
    arch: '<g stroke="#d9dde5" stroke-width="1">' + grid() + '</g>'
      + '<g fill="none" stroke="#9aa3ad" stroke-width="2" stroke-dasharray="4 4"><path d="M44 90H86M110 90L150 44M110 90H150M110 90L150 136M178 44L206 90M178 90H206M178 136L206 90"/></g>'
      + '<g fill="#f3f5fa" ' + S + '><rect x="18" y="76" width="30" height="22" rx="3"/><path d="M14 102H52"/></g>'
      + '<g><path d="M98 76L112 84V98L98 106L84 98V84Z" fill="#e3a22b" ' + S + '/></g>'
      + srv(164, 44, 0) + srv(164, 90, 1) + srv(164, 136, 2)
      + '<g transform="translate(214 90)"><ellipse cy="-14" rx="14" ry="5" fill="#b9a3e3" ' + S + '/><path d="M-14 -14V12A14 5 0 0 0 14 12V-14" fill="#b9a3e3" ' + S + '/><path d="M-14 0A14 5 0 0 0 14 0" fill="none" stroke="' + K + '" stroke-width="2"/></g>'
      + pkt('M44 90H98L164 44L214 90', 0) + pkt('M44 90H98H164H214', 1) + pkt('M44 90H98L164 136L214 90', 2),
    ency: '<path d="M30 140L120 128L210 140V150L120 138L30 150Z" fill="#1e3f7a" ' + S + '/>'   // the encyclopedia: an open volume, leaves turning, a seal spinning up from the page
      + '<path d="M36 136L120 124V60L36 72Z" fill="#fbf6ea" ' + S + '/><path d="M204 136L120 124V60L204 72Z" fill="#fbf6ea" ' + S + '/>'
      + '<g fill="#cfc6b2"><rect x="138" y="80" width="50" height="4" transform="skewY(8)"/><rect x="138" y="90" width="44" height="4" transform="skewY(8)"/><rect x="138" y="100" width="48" height="4" transform="skewY(8)"/></g>'
      + '<path class="mql-leaf" d="M120 124L204 136V72L120 60Z" fill="#f3ecdc" ' + S + '/><path class="mql-leaf b" d="M120 124L204 136V72L120 60Z" fill="#efe6d2" ' + S + '/>'
      + '<g class="mql-seal"><circle cx="78" cy="54" r="22" fill="#1d1d22" stroke="#e7c873" stroke-width="3"/><circle cx="78" cy="54" r="14" fill="none" stroke="#3a3a42"/><circle cx="78" cy="54" r="8" fill="#b3263e"/><circle cx="78" cy="54" r="2" fill="#e9e3d6"/></g>'
      + '<g fill="#e7c873" font-family="Georgia,serif" font-size="14"><text class="mql-gl" x="150" y="40">∫</text><text class="mql-gl b" x="176" y="50">π</text><text class="mql-gl c" x="200" y="36">Σ</text></g>',
    sec: '<g class="mql-shield"><path d="M150 26L196 40V84C196 116 176 136 150 148C124 136 104 116 104 84V40Z" fill="#2f9e62" ' + S + '/><path d="M150 38L184 48V84C184 108 170 124 150 134C130 124 116 108 116 84V48Z" fill="#3fbf7a" opacity=".6"/></g>'
      + '<g transform="translate(150 92)"><path class="mql-shk" d="M-12 -6V-16A12 12 0 0 1 12 -16V-6" fill="none" stroke="' + K + '" stroke-width="5" stroke-linecap="round"/><rect x="-17" y="-6" width="34" height="28" rx="4" fill="#f6c343" ' + S + '/><circle cy="5" r="4" fill="' + K + '"/><path d="M0 5V13" stroke="' + K + '" stroke-width="3"/></g>'
      + atk(0) + atk(.8) + atk(1.6) + okp(.4) + okp(1.2) + okp(2)
      + '<g fill="#e8553f"><text x="20" y="40" font-size="13" font-family="monospace">0x41</text><text x="24" y="150" font-size="13" font-family="monospace">\' OR 1=1</text></g>'
      + '<path d="M210 150H232" stroke="#17a673" stroke-width="3" stroke-linecap="round"/>',
    acct: '<g class="mql-cap"><path d="M120 14L170 32L120 50L70 32Z" fill="#2b2f36"/><path d="M92 40V54C104 62 136 62 148 54V40L120 50Z" fill="#41454d"/><path d="M170 32V52" stroke="#e9a23b" stroke-width="3"/><circle cx="170" cy="55" r="4" fill="#e9a23b"/></g>'
      + '<path d="M34 74C60 66 96 68 120 78C144 68 180 66 206 74V158C180 150 144 152 120 162C96 152 60 150 34 158Z" fill="#fffdf6" ' + S + '/><path d="M120 78V162" stroke="' + K + '" stroke-width="2"/>'
      + '<g stroke="#d8d2c2" stroke-width="1.4" fill="none"><path d="M44 96C66 92 92 94 112 100M44 112C66 108 92 110 112 116M44 128C66 124 92 126 112 132"/><path d="M128 100C148 94 174 92 196 96M128 116C148 110 174 108 196 112M128 132C148 126 174 124 196 128"/></g>'
      + '<path class="mql-ink" pathLength="100" d="M48 96C54 88 58 100 64 92S74 100 80 92S90 100 96 94S104 98 108 96" fill="none" stroke="#2f6fe4" stroke-width="2.6" stroke-linecap="round"/>'
      + '<path class="mql-tick" pathLength="100" d="M140 116L152 128L178 100" fill="none" stroke="#17a673" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>'
      + '<g class="mql-pen"><path d="M0 0L6 -16L40 -62L48 -56L14 -10Z" fill="#f6c343" ' + S + '/><path d="M0 0L6 -16L14 -10Z" fill="#2b2f36"/></g>'
  };
  function ecg() { var s = 'M-160 20', i; for (i = 0; i < 6; i++) s += 'h37l6-6 6 6h8l5 12 7-30 6 24 5-6'; return s; }
  function grid() { var s = '', i; for (i = 50; i <= 220; i += 20) s += '<line x1="' + i + '" y1="14" x2="' + i + '" y2="160"/>'; for (i = 15; i <= 155; i += 20) s += '<line x1="20" y1="' + i + '" x2="228" y2="' + i + '"/>'; return s; }
  function orbit(a, id) { var p = 'M-28 0A28 10 0 1 0 28 0A28 10 0 1 0 -28 0';
    return '<g transform="rotate(' + a + ')"><path d="' + p + '" fill="none" stroke="' + K + '" stroke-width="1.8"/><circle r="3.6" fill="#2f6fe4"><animateMotion dur="' + (1.6 + a / 120) + 's" repeatCount="indefinite" path="' + p + '"/></circle></g>'; }
  function dots() { var s = '', i; for (i = 0; i < 6; i++) s += '<circle class="mql-yr" style="animation-delay:' + (i * .5) + 's" cx="' + (30 + i * 36) + '" cy="164" r="5.5" fill="#fffdf6" stroke="' + K + '" stroke-width="2"/>'; return s; }
  function rays() { var s = '', i, a; for (i = 0; i < 8; i++) { a = i * Math.PI / 4; s += '<line x1="' + (196 + Math.cos(a) * 18).toFixed(1) + '" y1="' + (34 + Math.sin(a) * 18).toFixed(1) + '" x2="' + (196 + Math.cos(a) * 25).toFixed(1) + '" y2="' + (34 + Math.sin(a) * 25).toFixed(1) + '"/>'; } return s; }
  function drop(c, d) { return '<circle r="5" fill="' + c + '" stroke="#fff" stroke-width="1.5"><animateMotion dur="4.8s" begin="-' + d + 's" repeatCount="indefinite" path="M120 50C60 20 22 70 50 108C70 136 104 124 120 112C136 124 170 136 190 108C218 70 180 20 120 50"/></circle>'; }
  function air(d) { return '<circle r="3.2" fill="#7fc8f8"><animateMotion dur="2.8s" begin="-' + d + 's" repeatCount="indefinite" path="M120 14V58C110 66 102 70 92 74"/></circle><circle r="3.2" fill="#7fc8f8"><animateMotion dur="2.8s" begin="-' + (d + .35) + 's" repeatCount="indefinite" path="M120 14V58C130 66 138 70 148 74"/></circle>'; }
  function bub(x, y, d) { return '<circle class="mql-bub" style="animation-delay:' + d + 's" cx="' + x + '" cy="' + y + '" r="5" fill="#fff" stroke="#9cc9e8" stroke-width="1.6"/>'; }
  function chrom(side) { return '<g class="mql-ch ' + (side < 0 ? 'cl' : 'cr') + '" stroke-width="3" stroke-linecap="round"><path d="M116 60l4 6M120 60l-4 6" stroke="#e8553f"/><path d="M116 68l4 6M120 68l-4 6" stroke="#2f6fe4"/><path d="M116 76l4 6M120 76l-4 6" stroke="#e9a23b"/></g>'; }
  function helix() { var s = '', i; for (i = 0; i < 16; i++) s += '<g transform="translate(' + (i * 12) + ' 0)"><line class="mql-rung" style="animation-delay:-' + (i * .12).toFixed(2) + 's" x1="0" y1="-11" x2="0" y2="11" stroke="' + (i % 2 ? '#e8553f' : '#2f6fe4') + '" stroke-width="3" stroke-linecap="round"/></g>'; return s; }
  function srv(x, y, d) { return '<g><rect x="' + (x - 14) + '" y="' + (y - 13) + '" width="28" height="26" rx="4" fill="#7fa6ea" ' + S + '/><circle class="mql-srv" style="animation-delay:' + (d * .5) + 's" cx="' + (x + 7) + '" cy="' + (y - 5) + '" r="3" fill="#5a6170"/><path d="M' + (x - 9) + ' ' + (y + 4) + 'H' + (x + 9) + '" stroke="' + K + '" stroke-width="2"/></g>'; }
  function pkt(p, d) { return '<circle r="5" fill="#2f6fe4" stroke="#fff" stroke-width="1.6"><animateMotion dur="3s" begin="-' + d + 's" repeatCount="indefinite" path="' + p + '"/></circle>'; }
  function atk(d) { return '<rect x="-5" y="-5" width="10" height="10" rx="2" fill="#e8553f" stroke="#fff" stroke-width="1.4"><animateMotion dur="2.4s" begin="-' + d + 's" repeatCount="indefinite" keyPoints="0;1;0" keyTimes="0;.5;1" calcMode="linear" path="M16 ' + (70 + d * 20) + 'L100 ' + (84 + d * 4) + '"/></rect>'; }
  function okp(d) { return '<circle r="5" fill="#17a673" stroke="#fff" stroke-width="1.6"><animateMotion dur="2.4s" begin="-' + d + 's" repeatCount="indefinite" path="M16 ' + (60 + d * 30) + 'C80 ' + (60 + d * 30) + ' 120 92 150 92S210 150 232 150"/></circle>'; }
  function fan(x, y, c) { return '<circle cx="' + x + '" cy="' + y + '" r="15" fill="#2a2d33" stroke="#9aa3ad" stroke-width="2"/><g class="mql-spin ' + c + '" style="transform-origin:' + x + 'px ' + y + 'px"><path d="M' + x + ' ' + y + 'l0-12q6 2 4 8zM' + x + ' ' + y + 'l12 0q-2 6-8 4zM' + x + ' ' + y + 'l0 12q-6-2-4-8zM' + x + ' ' + y + 'l-12 0q2-6 8-4z" fill="#9aa3ad"/></g>'; }
  var CSS = '.mql{display:flex;flex-direction:column;align-items:center;gap:12px;color:#5a6476;font:600 15px/1.3 system-ui,Segoe UI,Arial,sans-serif;text-align:center}'
    + '.mql>svg{width:min(300px,70vw);height:auto;overflow:visible}.mql b{color:#2b2f36;font-size:16px;letter-spacing:.2px}.mql.dark b{color:#e6ebf3}.mql.dark{color:#c9d1e0}'
    + '.mql .mqlbar{width:220px;height:6px;border-radius:6px;background:#e8e1cf;overflow:hidden;position:relative}.mql.dark .mqlbar{background:#ffffff22}'
    + '.mql .mqlbar i{position:absolute;left:0;top:0;bottom:0;width:36%;border-radius:6px;background:linear-gradient(90deg,#2f6fe4,#17a673);animation:mqlSlide 1.4s ease-in-out infinite}'
    + '.mql .mqlbar.set i{animation:none;transition:width .3s}'
    + '.mql *{transform-box:fill-box}'
    + '.mql-draw{stroke-dasharray:100;animation:mqlDraw 4s linear infinite}'
    + '.mql-up{animation:mqlUp 3.2s ease-in-out infinite;opacity:0}.mql-up.d2{animation-delay:.8s}.mql-up.d3{animation-delay:1.6s}.mql-up.d4{animation-delay:2.4s}'
    + '.mql-pend{transform-box:view-box;transform-origin:59px 18px;animation:mqlSwing 1.8s ease-in-out infinite alternate}'
    + '.mql-wave{animation:mqlWave 1.2s linear infinite}'
    + '.mql-hg{transform-box:view-box;transform-origin:120px 85px;animation:mqlFlip 5s ease-in-out infinite}'
    + '.mql-top{transform-origin:50% 100%;animation:mqlDrain 5s linear infinite}.mql-bot{transform-origin:50% 100%;animation:mqlFill 5s linear infinite}'
    + '.mql-stream{animation:mqlStream .35s linear infinite,mqlStreamOn 5s linear infinite}'
    + '.mql-yr{animation:mqlYr 3s ease-in-out infinite}'
    + '.mql-sun{transform-box:view-box;transform-origin:196px 34px;animation:mqlTurn 9s linear infinite}'
    + '.mql-root{stroke-dasharray:100;animation:mqlRoot 5s ease-out infinite}'
    + '.mql-stem{transform-origin:50% 100%;animation:mqlGrow 5s ease-out infinite}'
    + '.mql-lf.l{transform-origin:100% 50%;animation:mqlLeaf 5s ease-out infinite}.mql-lf.r{transform-origin:0% 50%;animation:mqlLeaf 5s ease-out infinite;animation-delay:.25s}'
    + '.mql-bud{transform-origin:50% 50%;animation:mqlBud 5s ease-out infinite}'
    + '.mql-heart{transform-origin:50% 60%;animation:mqlBeat 1.2s ease-in-out infinite}'
    + '.mql-ecg{animation:mqlEcg 2.4s linear infinite}'
    + '.mql-lung.l{transform-origin:100% 0%;animation:mqlBreath 3.2s ease-in-out infinite}.mql-lung.r{transform-origin:0% 0%;animation:mqlBreath 3.2s ease-in-out infinite}'
    + '.mql-dia{animation:mqlDia 3.2s ease-in-out infinite}'
    + '.mql-brush{animation:mqlBrush 1.1s ease-in-out infinite alternate}'
    + '.mql-bub{transform-origin:50% 50%;animation:mqlBub 2s ease-in-out infinite}'
    + '.mql-sp{transform-origin:50% 50%;animation:mqlSpark 2.2s ease-in-out infinite}.mql-sp.s2{animation-delay:.7s}.mql-sp.s3{animation-delay:1.4s}'
    + '.mql-cl{animation:mqlSplitL 5s ease-in-out infinite}.mql-cr{animation:mqlSplitR 5s ease-in-out infinite}'
    + '.mql-ch.cl{animation:mqlChL 5s ease-in-out infinite}.mql-ch.cr{animation:mqlChR 5s ease-in-out infinite}'
    + '.mql-nuc{transform-origin:50% 50%;animation:mqlNuc 5s ease-in-out infinite}'
    + '.mql-rung{transform-origin:50% 50%;animation:mqlRung 1.9s ease-in-out infinite}'
    + '.mql-cpu{animation:mqlCpu 6s ease-in-out infinite}.mql-ram{animation:mqlRam 6s ease-in-out infinite}.mql-ram.r2{animation-delay:.2s}'
    + '.mql-cool{animation:mqlCool 6s ease-in-out infinite}.mql-gpu{animation:mqlGpu 6s ease-in-out infinite}'
    + '.mql-spin{transform-box:view-box;animation:mqlTurn .7s linear infinite}.mql-spin.c{transform-origin:116px 58px}'
    + '.mql-rgb{animation:mqlHue 2.4s linear infinite}.mql-data{animation:mqlData 1.6s linear infinite}.mql-led{animation:mqlLed 6s linear infinite}'
    + '.mql-srv{animation:mqlSrv 1.5s ease-in-out infinite}.mql-shk{animation:mqlShk 3s ease-in-out infinite}.mql-shield{transform-origin:50% 50%;animation:mqlBeat 2.4s ease-in-out infinite}'
    + '.mql-leaf{transform-origin:120px 92px;animation:mqlLeaf 2.2s cubic-bezier(.5,0,.4,1) infinite}.mql-leaf.b{animation-delay:1.1s}.mql-seal{transform-origin:78px 54px;animation:mqlSeal 3s ease-in-out infinite}.mql-gl{animation:mqlGl 3s linear infinite;opacity:0}.mql-gl.b{animation-delay:1s}.mql-gl.c{animation-delay:2s}'
    + '@keyframes mqlLeaf{0%{transform:scaleX(1)}55%,100%{transform:scaleX(-1)}}@keyframes mqlSeal{0%,100%{transform:translateY(4px) rotate(0)}50%{transform:translateY(-6px) rotate(180deg)}}@keyframes mqlGl{0%{opacity:0;transform:translateY(10px)}30%{opacity:1}100%{opacity:0;transform:translateY(-26px)}}'
    + '.mql-cap{animation:mqlBob 1.6s ease-in-out infinite alternate}'
    + '.mql-ink{stroke-dasharray:100;animation:mqlInk 4s linear infinite}.mql-tick{stroke-dasharray:100;animation:mqlTick 4s ease-out infinite}'
    + '.mql-pen{animation:mqlPen 4s linear infinite}'
    + '@keyframes mqlSlide{0%{left:-36%}100%{left:100%}}'
    + '@keyframes mqlDraw{0%{stroke-dashoffset:100}80%,100%{stroke-dashoffset:0}}'
    + '@keyframes mqlUp{0%{opacity:0;transform:translateY(8px)}30%,60%{opacity:.9}100%{opacity:0;transform:translateY(-14px)}}'
    + '@keyframes mqlSwing{from{transform:rotate(-26deg)}to{transform:rotate(26deg)}}'
    + '@keyframes mqlWave{to{transform:translateX(32px)}}'
    + '@keyframes mqlFlip{0%,84%{transform:rotate(0)}100%{transform:rotate(180deg)}}'
    + '@keyframes mqlDrain{0%{transform:scaleY(1)}80%,100%{transform:scaleY(0)}}'
    + '@keyframes mqlFill{0%{transform:scaleY(0)}80%,100%{transform:scaleY(1)}}'
    + '@keyframes mqlStream{to{stroke-dashoffset:-6}}@keyframes mqlStreamOn{0%,78%{opacity:1}80%,100%{opacity:0}}'
    + '@keyframes mqlYr{0%,100%{fill:#fffdf6}20%,40%{fill:#e9a23b}}'
    + '@keyframes mqlTurn{to{transform:rotate(360deg)}}'
    + '@keyframes mqlRoot{0%{stroke-dashoffset:100}40%,100%{stroke-dashoffset:0}}'
    + '@keyframes mqlGrow{0%,10%{transform:scaleY(0)}45%,100%{transform:scaleY(1)}}'
    + '@keyframes mqlLeaf{0%,40%{transform:scale(0)}65%,100%{transform:scale(1)}}'
    + '@keyframes mqlBud{0%,55%{transform:scale(0)}75%{transform:scale(1.2)}85%,100%{transform:scale(1)}}'
    + '@keyframes mqlBeat{0%,100%{transform:scale(1)}12%{transform:scale(1.13)}24%{transform:scale(1)}36%{transform:scale(1.07)}50%{transform:scale(1)}}'
    + '@keyframes mqlEcg{to{transform:translateX(80px)}}'
    + '@keyframes mqlBreath{0%,100%{transform:scale(1)}50%{transform:scale(1.09,1.12)}}'
    + '@keyframes mqlDia{0%,100%{transform:translateY(0)}50%{transform:translateY(9px)}}'
    + '@keyframes mqlBrush{from{transform:translate(-52px,6px) rotate(-6deg)}to{transform:translate(-4px,0) rotate(4deg)}}'
    + '@keyframes mqlBub{0%,100%{transform:scale(0);opacity:0}40%,70%{transform:scale(1);opacity:1}}'
    + '@keyframes mqlSpark{0%,100%{transform:scale(0) rotate(0);opacity:0}50%{transform:scale(1.2) rotate(45deg);opacity:1}}'
    + '@keyframes mqlSplitL{0%,30%{transform:translateX(0)}70%,88%{transform:translateX(-44px)}100%{transform:translateX(0)}}'
    + '@keyframes mqlSplitR{0%,30%{transform:translateX(0)}70%,88%{transform:translateX(44px)}100%{transform:translateX(0)}}'
    + '@keyframes mqlChL{0%,100%{transform:translate(-6px,0)}25%,35%{transform:translate(2px,0)}60%,90%{transform:translate(-4px,0)}}'
    + '@keyframes mqlChR{0%,100%{transform:translate(6px,0)}25%,35%{transform:translate(-2px,0)}60%,90%{transform:translate(4px,0)}}'
    + '@keyframes mqlNuc{0%,15%{opacity:1}22%,62%{opacity:0}75%,100%{opacity:1}}'
    + '@keyframes mqlRung{0%,100%{transform:scaleY(1)}50%{transform:scaleY(-1)}}'
    + '@keyframes mqlCpu{0%{transform:translateY(-60px);opacity:0}12%,92%{transform:translateY(0);opacity:1}100%{opacity:0}}'
    + '@keyframes mqlRam{0%,14%{transform:translateY(-70px);opacity:0}28%,92%{transform:translateY(0);opacity:1}100%{opacity:0}}'
    + '@keyframes mqlCool{0%,30%{transform:translateY(-70px) scale(.8);opacity:0}44%,92%{transform:translateY(0) scale(1);opacity:1}100%{opacity:0}}'
    + '@keyframes mqlGpu{0%,46%{transform:translateX(-200px);opacity:0}62%,92%{transform:translateX(0);opacity:1}100%{opacity:0}}'
    + '@keyframes mqlHue{0%{fill:#ff3b7a;stroke:#ff3b7a}25%{fill:#ffb020;stroke:#ffb020}50%{fill:#21d07a;stroke:#21d07a}75%{fill:#2f9bff;stroke:#2f9bff}100%{fill:#ff3b7a;stroke:#ff3b7a}}'
    + '@keyframes mqlData{to{stroke-dashoffset:-30}}'
    + '@keyframes mqlLed{0%,64%{fill:#5a6170}66%,92%{fill:#21d07a}100%{fill:#5a6170}}'
    + '@keyframes mqlSrv{0%,100%{fill:#5a6170}40%,60%{fill:#21d07a}}@keyframes mqlShk{0%,20%{transform:translateY(-7px)}40%,100%{transform:translateY(0)}}'
    + '@keyframes mqlBob{from{transform:translateY(0) rotate(-3deg)}to{transform:translateY(-6px) rotate(3deg)}}'
    + '@keyframes mqlInk{0%{stroke-dashoffset:100}55%,100%{stroke-dashoffset:0}}'
    + '@keyframes mqlTick{0%,60%{stroke-dashoffset:100}80%,100%{stroke-dashoffset:0}}'
    + '@keyframes mqlPen{0%{transform:translate(48px,96px)}55%{transform:translate(108px,96px)}60%{transform:translate(140px,116px)}70%{transform:translate(152px,128px)}80%,100%{transform:translate(178px,100px)}}'
    + '@media (prefers-reduced-motion:reduce){.mql *{animation-duration:6s!important}}'
    + '#mqLoad{position:fixed;inset:0;z-index:2147483000;display:flex;align-items:center;justify-content:center;background:#fbf7ee;transition:opacity .35s}#mqLoad.out{opacity:0;pointer-events:none}';
  function css() { if (document.getElementById('mqlCss')) return; var st = document.createElement('style'); st.id = 'mqlCss'; st.textContent = CSS; (document.head || document.documentElement).appendChild(st); }
  function html(kind, dark) { kind = SV[kind] ? kind : 'acct';
    return '<div class="mql' + (dark ? ' dark' : '') + '" data-kind="' + kind + '" role="status"><svg viewBox="0 0 240 172" aria-hidden="true">' + SV[kind] + '</svg><b>' + T[kind][L] + '…</b><div class="mqlbar"><i></i></div></div>'; }
  function mount(host, kind, o) { if (!host) return; css(); host.innerHTML = html(kind, o && o.dark); }
  function set(f, host) { var b = (host || document).querySelectorAll('.mql .mqlbar'), i; for (i = 0; i < b.length; i++) { b[i].className = 'mqlbar set'; b[i].firstChild.style.width = Math.max(4, Math.min(100, f * 100)) + '%'; } }
  var page = (location.pathname.split('/').pop() || 'index.html').replace(/\.html$/, '') || 'index';
  var KIND = { index: 'maths', physics: 'physics', history: 'history', biology: 'biology', dental: 'dental', cells: 'cells', arch: 'arch', security: 'sec', encyclopedia: 'ency', login: 'acct', admin: 'acct', homework: 'acct', settings: 'acct' }[page];
  var over = null, held = false, gone = false;
  function done() { if (gone || !over) return; gone = true; over.className = 'out'; setTimeout(function () { if (over && over.parentNode) over.parentNode.removeChild(over); }, 400); }
  if (KIND) { css(); over = document.createElement('div'); over.id = 'mqLoad'; over.innerHTML = html(KIND);
    document.documentElement.appendChild(over);
    window.addEventListener('load', function () { if (held) return; requestAnimationFrame(function () { requestAnimationFrame(done); }); });
    setTimeout(done, 15000); }
  window.MQLOAD = { html: html, mount: mount, set: set, done: done, hold: function () { held = true; }, kind: KIND || null };
})();
