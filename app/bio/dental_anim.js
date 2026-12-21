// The dentistry section's disease pictures (owner, 2026-12-21: "I need animation and design for each problem").
// One small animated SVG (SMIL) per disease in content/bio/dental.py DISEASES, drawn as a textbook cross-section
// (enamel, dentin, pulp, gum, bone). Each shows only what the card's own text says; the caption under it
// (dental.py anim=...) names what moves. Plain script: the build inlines it into dental.html (/*DANIM*/).
const DANIM = (() => {
  const A = (attr, values, dur, extra = '') => `<animate attributeName="${attr}" values="${values}" dur="${dur}s" repeatCount="indefinite"${extra}/>`;
  const AT = (type, values, dur, extra = '') => `<animateTransform attributeName="transform" type="${type}" values="${values}" dur="${dur}s" repeatCount="indefinite"${extra}/>`;
  // a molar in cross-section, 100 wide and 170 tall, crown up; o: {enamel, dentin, pulp, extra (drawn above the pulp), under}
  const OUT = 'M10 40C8 15 25 2 35 8C42 12 58 12 65 8C75 2 92 15 90 40C89 55 86 62 84 70L80 160C79 168 68 168 66 160L58 95C55 88 45 88 42 95L34 160C32 168 21 168 20 160L16 70C14 62 11 55 10 40Z';
  const ENAM = 'M10 40C8 15 25 2 35 8C42 12 58 12 65 8C75 2 92 15 90 40C89 52 87 58 85 66C70 62 30 62 15 66C13 58 11 52 10 40Z';
  const INNER = 'M20 42C19 25 30 18 38 22C45 25 55 25 62 22C70 18 81 25 80 42C79 52 78 58 77 64C60 62 40 62 23 64C22 58 21 52 20 42Z';
  const PULP = 'M32 50C32 38 40 36 44 42C47 46 53 46 56 42C60 36 68 38 68 50L66 78L72 150C72 154 70 154 69 150L60 93C56 85 44 85 40 93L31 150C30 154 28 154 28 150L34 78Z';
  const molar = (o = {}) => `<path d="${OUT}" fill="${o.dentin || '#f3e1bd'}" stroke="#c9b48c" stroke-width="1.4"/>`
    + `<path d="${ENAM}" fill="${o.enamel || '#fffdf7'}" stroke="#d8ccb0" stroke-width="1"${o.enamAttr || ''}>${o.enamAnim || ''}</path>`
    + `<path d="${INNER}" fill="${o.dentin || '#f3e1bd'}"/>` + (o.under || '')
    + `<path d="${PULP}" fill="${o.pulp || '#f29b9b'}" stroke="#d76b6b" stroke-width=".8">${o.pulpAnim || ''}</path>` + (o.extra || '');
  // gum and bone around one tooth placed at x0 (its 100-wide box), top of the gum at y gy
  const bone = (y = 112, anim = '') => `<rect x="0" y="${y}" width="240" height="${190 - y}" fill="#ead9bb">${anim}</rect>`
    + `<g fill="#d9c39c" opacity=".7">${[[20, 140], [44, 160], [196, 132], [214, 160], [30, 176], [205, 178], [120, 182]].map(([x, y2]) => `<circle cx="${x}" cy="${y2}" r="3"/>`).join('')}</g>`;
  const gum = (y = 74, col = '#ec9aa5', anim = '') => `<path d="M0 ${y + 4}C30 ${y + 2} 50 ${y - 4} 68 ${y - 8}L172 ${y - 8}C190 ${y - 4} 210 ${y + 2} 240 ${y + 4}L240 ${y + 44}L0 ${y + 44}Z" fill="${col}">${anim}</path>`;
  const frame = (inner, bg = '#fdf7f0') => `<svg viewBox="0 0 240 180" xmlns="http://www.w3.org/2000/svg" role="img"><rect width="240" height="180" rx="16" fill="${bg}"/>${inner}</svg>`;
  const at = (x, y, s, g) => `<g transform="translate(${x} ${y}) scale(${s})">${g}</g>`;
  const bug = (x, y, d) => `<g transform="translate(${x} ${y})"><ellipse rx="5" ry="3" fill="#6aa84f"><animateTransform attributeName="transform" type="translate" values="0 0;4 -2;-3 1;0 0" dur="${d}s" repeatCount="indefinite"/></ellipse></g>`;
  const drop = (x, y0, y1, col, d, begin = 0) => `<path d="M0 -6C3 -2 5 1 5 3A5 5 0 0 1 -5 3C-5 1 -3 -2 0 -6Z" fill="${col}" opacity="0">`
    + `<animateTransform attributeName="transform" type="translate" values="${x} ${y0};${x} ${y1}" dur="${d}s" begin="${begin}s" repeatCount="indefinite"/>`
    + `<animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.15;.85;1" dur="${d}s" begin="${begin}s" repeatCount="indefinite"/></path>`;
  const ring = (cx, cy, col, d, begin = 0, r1 = 30) => `<circle cx="${cx}" cy="${cy}" r="4" fill="none" stroke="${col}" stroke-width="2.5" opacity="0">`
    + `<animate attributeName="r" values="4;${r1}" dur="${d}s" begin="${begin}s" repeatCount="indefinite"/><animate attributeName="opacity" values=".9;0" dur="${d}s" begin="${begin}s" repeatCount="indefinite"/></circle>`;

  const P = {
    // sugar -> bacteria -> acid -> a spot that grows through the enamel into the dentin
    caries: () => frame(bone() + gum() + at(70, 6, 1, molar({ extra:
      `<path d="M40 14C45 10 55 10 60 14L58 22C54 25 46 25 42 22Z" fill="#7a5530" opacity=".25">${A('opacity', '.15;.9;.9;.15', 8)}</path>`
      + `<path d="M43 16C47 13 53 13 57 16L62 46C58 56 42 56 38 46Z" fill="#6b4a2a" opacity="0">${A('opacity', '0;0;.85;.85;0', 8, ' keyTimes="0;.35;.6;.9;1"')}</path>` }))
      + bug(108, 18, 2.2) + bug(128, 12, 2.8) + bug(150, 20, 2.5)
      + `<g font-size="18">${[0, 1.2, 2.4].map(b => `<text x="0" y="0" opacity="0">🍬<animateTransform attributeName="transform" type="translate" values="30 40;96 40" dur="3.6s" begin="${b}s" repeatCount="indefinite"/><animate attributeName="opacity" values="0;1;0" dur="3.6s" begin="${b}s" repeatCount="indefinite"/></text>`).join('')}</g>`
      + drop(118, 22, 30, '#f2a541', 1.6) + drop(140, 22, 30, '#f2a541', 1.6, .8)),
    // decay reaches the pulp; the pulp swells and reddens, pain spreads out from it
    pulpitis: () => frame(bone() + gum() + at(70, 6, 1, molar({ pulpAnim: A('fill', '#f29b9b;#d62828;#f29b9b', 1.6),
      extra: `<path d="M42 10C47 6 55 6 60 10L60 44C56 52 46 52 42 44Z" fill="#5d3d20"/>` }))
      + ring(120, 60, '#d62828', 1.6) + ring(120, 60, '#d62828', 1.6, .8)
      + `<text x="186" y="44" font-size="22">⚡<animate attributeName="opacity" values="0;1;0" dur="1.6s" repeatCount="indefinite"/></text>`),
    // a dead pulp; at the root tip a pocket of pus grows and the gum above it swells
    abscess: () => frame(bone() + `<path d="M168 76C176 62 190 62 198 78Z" fill="#e0707f">${AT('scale', '1 1;1 1.4;1 1', 3, ' additive="sum"')}</path>` + gum() + at(70, 6, 1, molar({ pulp: '#8a6f68',
      extra: `<path d="M42 10C47 6 55 6 60 10L60 44C56 52 46 52 42 44Z" fill="#4a2f17"/>` }))
      + `<ellipse cx="141" cy="164" rx="10" ry="8" fill="#f2c94c" stroke="#d9a400" stroke-width="1.5">${A('rx', '8;16;8', 3)}${A('ry', '6;12;6', 3)}</ellipse>`
      + `<path d="M150 160C164 140 176 110 182 76" stroke="#d9a400" stroke-width="2" fill="none" stroke-dasharray="4 5">${A('stroke-dashoffset', '18;0', 1)}</path>`),
    // plaque at the gum line; the gum turns red and puffy and bleeds when brushed
    gingivitis: () => frame(bone() + `<g>${gum(74, '#ec9aa5', A('fill', '#ec9aa5;#d6455a;#ec9aa5', 4))}${AT('translate', '0 0;0 -3;0 0', 4)}</g>`
      + at(70, 6, 1, molar({ extra: `<path d="M15 64C30 60 70 60 85 64L84 72C70 68 30 68 16 72Z" fill="#e8d46a" opacity=".9"/>` }))
      + drop(166, 74, 104, '#c1121f', 2) + drop(76, 74, 104, '#c1121f', 2, 1)
      + `<g>${AT('translate', '-6 0;10 0;-6 0', 1.2)}<rect x="176" y="22" width="56" height="10" rx="5" fill="#4ea8de"/><rect x="176" y="32" width="22" height="12" rx="2" fill="#fff" stroke="#9cc"/></g>`),
    // the gum and the bone around the root shrink away over time; a pocket opens and the tooth loosens
    perio: () => frame(`<rect x="0" y="112" width="240" height="78" fill="#ead9bb">${A('y', '112;146;146;112', 8, ' keyTimes="0;.6;.9;1"')}</rect>`
      + `<path d="M0 78C30 76 50 70 68 66L172 66C190 70 210 76 240 78L240 120L0 120Z" fill="#ec9aa5">${AT('translate', '0 0;0 26;0 26;0 0', 8, ' keyTimes="0;.6;.9;1"')}</path>`
      + `<g transform="translate(70 6)">${AT('rotate', '0 50 120;0 50 120;-3 50 120;3 50 120;0 50 120', 8, ' keyTimes="0;.55;.7;.85;1"')}${molar({ extra: `<path d="M16 68L20 92L24 70Z M84 68L80 92L76 70Z" fill="#b08968"/>` })}</g>`
      + `<path d="M84 70L86 110" stroke="#6d2b35" stroke-width="5" opacity="0">${A('opacity', '0;.8;.8;0', 8, ' keyTimes="0;.6;.9;1"')}</path>`
      + `<path d="M156 70L154 110" stroke="#6d2b35" stroke-width="5" opacity="0">${A('opacity', '0;.8;.8;0', 8, ' keyTimes="0;.6;.9;1"')}</path>`),
    // side view of the front teeth: the jaws close, but the upper teeth stand far in front of the lower ones
    malocc: () => {
      const row = (y, up, xs) => xs.map((x, i) => `<rect x="${x}" y="${y}" width="17" height="${up ? 30 : 26}" rx="6" fill="#fffdf7" stroke="#c9b48c" transform="rotate(${up ? (i === 3 ? 10 : 0) : (i === 2 ? -8 : 0)} ${x + 8} ${y + 14})"/>`).join('');
      return frame(`<path d="M20 30C70 14 170 14 222 34L224 74L18 74Z" fill="#ec9aa5"/>` + row(58, true, [42, 62, 82, 104, 126, 146, 166, 186])
        + `<g>${AT('translate', '0 22;0 0;0 0;0 22', 3, ' keyTimes="0;.4;.7;1"')}<path d="M34 150C80 168 160 168 212 148L212 110L34 110Z" fill="#ec9aa5"/>${row(92, false, [56, 76, 96, 116, 136, 156, 176])}</g>`
        + `<path d="M118 82L118 104" stroke="#2a9d8f" stroke-width="2.5" marker-end="url(#mqAr)" opacity=".85"/><defs><marker id="mqAr" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10Z" fill="#2a9d8f"/></marker></defs>`);
    },
    // the gum has drawn back and bares the root's dentin; cold runs along its tiny tubes to the nerve
    sens: () => frame(bone(130) + gum(104) + at(70, 6, 1, molar({ extra:
      [26, 32, 38].map((x, i) => `<path d="M${x - 14} ${92 + i * 6}L${x} ${88 + i * 4}" stroke="#b08968" stroke-width="1"/>`).join('')
      + [0, .3, .6].map(b => `<circle r="3" fill="#4ea8de"><animateMotion path="M8 96L34 80" dur="1.4s" begin="${b}s" repeatCount="indefinite"/></circle>`).join('') }))
      + `<text x="28" y="98" font-size="26">❄️<animateTransform attributeName="transform" type="translate" values="0 0;8 0;0 0" dur="1.4s" repeatCount="indefinite"/></text>`
      + ring(104, 86, '#4ea8de', 1.4, .5, 22)),
    // acid from fizzy drinks and fruit juice softens the enamel; drop after drop the enamel thins
    erosion: () => frame(bone() + gum() + at(70, 6, 1, molar({ enamAnim: AT('scale', '1 1;1 .9;1 .9;1 1', 8, ' keyTimes="0;.7;.9;1"') + A('fill', '#fffdf7;#f4e2b8;#f4e2b8;#fffdf7', 8, ' keyTimes="0;.7;.9;1"') }))
      + `<text x="22" y="40" font-size="28">🥤</text><text x="186" y="40" font-size="26">🍋</text>`
      + drop(100, 20, 36, '#f4a261', 1.2) + drop(120, 14, 34, '#f4a261', 1.2, .4) + drop(140, 20, 36, '#f4a261', 1.2, .8)),
    // asleep, the upper and lower teeth press and grind against each other; their tops wear flat
    brux: () => frame(`<rect width="240" height="180" rx="16" fill="#26324a"/><text x="18" y="34" font-size="22">🌙</text>`
      + `<text x="196" y="34" font-size="16" fill="#cfe">z<animate attributeName="opacity" values="0;1;0" dur="2s" repeatCount="indefinite"/></text><text x="208" y="22" font-size="13" fill="#cfe">z<animate attributeName="opacity" values="0;1;0" dur="2s" begin=".6s" repeatCount="indefinite"/></text>`
      + `<g>${AT('translate', '0 0;7 0;-7 0;0 0', 1)}${[64, 124].map(x => `<g transform="translate(${x} 92) scale(.52 -.52)">${molar()}</g>`).join('')}</g>`
      + [64, 124].map(x => `<g transform="translate(${x} 94) scale(.52)">${molar({ enamel: '#f6efdc' })}</g>`).join('')
      + `<path d="M70 96L114 96M130 96L174 96" stroke="#b08968" stroke-width="2"/>`
      + `<g fill="#ffd166">${[0, .5].map(b => `<circle cx="120" cy="94" r="2" opacity="0"><animate attributeName="opacity" values="0;1;0" dur="1s" begin="${b}s" repeatCount="indefinite"/><animate attributeName="cx" values="120;150" dur="1s" begin="${b}s" repeatCount="indefinite"/></circle>`).join('')}</g>`, '#26324a'),
    // the last molar grows in tilted and pushes against the tooth in front; there is no room for it to come through
    wisdom: () => frame(bone(70) + gum(60) + at(12, 18, .55, molar()) + at(70, 18, .55, molar())
      + `<g transform="translate(118 50)"><g>${AT('rotate', '-55 27 47;-47 27 47;-55 27 47', 2)}<g transform="scale(.55)">${molar()}</g></g></g>`
      + `<path d="M170 86L128 72" stroke="#c1121f" stroke-width="3" stroke-dasharray="5 4">${A('stroke-dashoffset', '18;0', .8)}</path>` + ring(122, 70, '#c1121f', 2, 0, 18)),
    // too much fluoride while the teeth are still forming leaves white streaks, in severe cases brown spots
    fluorosis: () => {
      const inc = 'M30 10C40 4 80 4 90 10C94 40 92 80 86 100C80 110 40 110 34 100C28 80 26 40 30 10Z';
      return frame(gum(118) + `<g transform="translate(60 12)"><path d="${inc}" fill="#fffdf7" stroke="#c9b48c" stroke-width="1.5"/>`
        + `<g fill="#fff" stroke="#e6edf2" stroke-width="1" opacity="0">${A('opacity', '0;1;1;1;0', 9, ' keyTimes="0;.25;.6;.9;1"')}<path d="M38 30C52 26 68 26 82 30L82 36C68 32 52 32 38 36Z"/><path d="M36 54C52 50 70 50 84 54L84 60C70 56 52 56 36 60Z"/></g>`
        + `<g fill="#a47148" opacity="0">${A('opacity', '0;0;.85;.85;0', 9, ' keyTimes="0;.45;.6;.9;1"')}<circle cx="50" cy="44" r="4"/><circle cx="70" cy="70" r="5"/><circle cx="58" cy="84" r="3"/></g></g>`
        + `<g transform="translate(184 40)"><path d="M0 -18C8 -6 14 2 14 10A14 14 0 0 1 -14 10C-14 2 -8 -6 0 -18Z" fill="#8ecae6"/><text x="-5" y="15" font-size="13" font-weight="700" fill="#023047">F</text></g>`
        + `<rect x="176" y="70" width="16" height="70" rx="6" fill="#e5eef3"/><rect x="176" y="140" width="16" height="0" rx="6" fill="#f4a261">${A('y', '140;80;80;140', 9, ' keyTimes="0;.6;.9;1"')}${A('height', '0;60;60;0', 9, ' keyTimes="0;.6;.9;1"')}</rect>`);
    },
    // a red-and-white patch on the side of the tongue that is still there after 7, 14, 21 days: see a doctor
    cancer: () => frame(`<path d="M30 50C70 20 170 20 210 50C220 100 190 150 120 156C50 150 20 100 30 50Z" fill="#b5485a"/>`
      + `<path d="M60 70C80 52 160 52 180 70C186 110 160 142 120 144C80 142 54 110 60 70Z" fill="#e47e8d"/><path d="M120 66L120 120" stroke="#c9606f" stroke-width="2"/>`
      + `<g transform="translate(150 96)"><ellipse rx="14" ry="10" fill="#c1121f" opacity=".75"/><ellipse cx="4" cy="-2" rx="7" ry="5" fill="#f1f1e6"/>${ring(0, 0, '#ffb703', 2, 0, 24)}</g>`
      + `<g transform="translate(14 120)"><rect width="44" height="44" rx="8" fill="#fff" stroke="#ccc"/><rect width="44" height="12" rx="6" fill="#e63946"/>`
      + [7, 14, 21].map((d, i) => `<text x="22" y="36" text-anchor="middle" font-size="16" font-weight="700" fill="#333" opacity="0">${d}<animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.05;.3;.33" dur="6s" begin="${i * 2}s" repeatCount="indefinite"/></text>`).join('') + `</g>`),
    // germs in the coating on the back of the tongue make smelly gases that rise out of the mouth
    halitosis: () => frame(`<path d="M30 70C70 40 170 40 210 70C220 120 190 160 120 166C50 160 20 120 30 70Z" fill="#b5485a"/>`
      + `<path d="M60 90C80 72 160 72 180 90C186 130 160 160 120 162C80 160 54 130 60 90Z" fill="#e47e8d"/>`
      + `<path d="M76 90C92 80 148 80 164 90C164 104 150 110 120 110C90 110 76 104 76 90Z" fill="#f0ead2" opacity=".95"/>`
      + bug(96, 94, 2) + bug(120, 90, 2.4) + bug(144, 96, 2.2)
      + [0, 1, 2].map(i => `<path d="M${96 + i * 22} 70C${88 + i * 22} 58 ${104 + i * 22} 50 ${96 + i * 22} 38" stroke="#7cb342" stroke-width="4" fill="none" stroke-linecap="round" opacity="0">`
        + `<animateTransform attributeName="transform" type="translate" values="0 6;0 -26" dur="2.4s" begin="${i * .8}s" repeatCount="indefinite"/><animate attributeName="opacity" values="0;.9;0" dur="2.4s" begin="${i * .8}s" repeatCount="indefinite"/></path>`).join('')),
    // ---------- treatments (2D) ----------
    // the decay is drilled away, the hole is filled with tooth-coloured composite, a blue light hardens it
    filling: () => frame(bone() + gum() + at(70, 6, 1, molar({ extra:
      `<path d="M43 16C47 13 53 13 57 16L62 46C58 56 42 56 38 46Z" fill="#5b3a1e">${A('opacity', '1;1;0;0;0', 10, ' keyTimes="0;.15;.35;.9;1"')}</path>`
      + `<path d="M43 16C47 13 53 13 57 16L62 46C58 56 42 56 38 46Z" fill="#fdfcf6" stroke="#d8ccb0" opacity="0">${A('opacity', '0;0;1;1;0', 10, ' keyTimes="0;.45;.6;.95;1"')}</path>` }))
      + `<g opacity="0">${A('opacity', '0;1;1;0;0', 10, ' keyTimes="0;.05;.35;.45;1"')}<g>${AT('translate', '0 -30;0 0;0 0;0 -30', 10, ' keyTimes="0;.12;.35;.45"')}<rect x="114" y="-30" width="8" height="40" rx="3" fill="#b8c0cc"/><rect x="108" y="-60" width="20" height="34" rx="6" fill="#e6edf3" stroke="#c0c7d2"/></g></g>`
      + `<path d="M96 -4L144 -4L132 30L108 30Z" fill="#4d7cff" opacity="0">${A('opacity', '0;0;.55;.25;.55;0', 10, ' keyTimes="0;.65;.72;.8;.88;.95"')}</path>`),
    // the root canals are cleaned with thin files and filled (gutta-percha); the tooth is then sealed
    rct: () => frame(bone() + gum() + at(70, 6, 1, molar({ pulpAnim: A('fill', '#f29b9b;#f29b9b;#fff4e8;#fff4e8;#f08a24;#f08a24', 10, ' keyTimes="0;.15;.45;.6;.75;1"'),
      extra: `<path d="M42 10C47 6 55 6 60 10L60 44C56 52 46 52 42 44Z" fill="#3a3a40"/>`
        + [30, 70].map((x, i) => `<path d="M${x} -10L${x + (i ? -1 : 1)} 120" stroke="#9aa6b4" stroke-width="2.5" opacity="0">${A('opacity', '0;1;1;0;0', 10, ' keyTimes="0;.15;.5;.55;1"')}${AT('translate', '0 0;0 18;0 0', .8)}</path>`).join('') }))),
    // the tooth is loosened in its socket and lifted out; the empty socket heals
    extract: () => frame(bone() + gum() + `<path d="M86 76L90 160C91 168 102 168 104 160L112 101C115 94 125 94 128 101L136 160C138 168 149 168 150 160L154 76Z" fill="#5e2a32" opacity="0">${A('opacity', '0;0;.85;.85;0', 8, ' keyTimes="0;.45;.7;.95;1"')}</path>`
      + `<g>${AT('translate', '0 0;0 0;0 -70;0 -70;0 0', 8, ' keyTimes="0;.4;.75;.95;1"')}${at(70, 6, 1, molar())}<path d="M64 -30L76 30M176 -30L164 30" stroke="#9aa6b4" stroke-width="7" stroke-linecap="round"/></g>`),
    // tartar is scraped off at the gum line; the gum heals from red to pink
    scaling: () => frame(bone() + gum(74, '#ec9aa5', A('fill', '#d6455a;#d6455a;#ec9aa5;#ec9aa5', 8, ' keyTimes="0;.5;.85;1"')) + at(70, 6, 1, molar())
      + [[82, 70], [90, 76], [150, 70], [158, 76]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="6" fill="#b08968">${A('opacity', `1;1;0;0;1`, 8, ` keyTimes="0;${(0.1 + i * 0.1).toFixed(2)};${(0.15 + i * 0.1).toFixed(2)};.95;1"`)}</circle>`).join('')
      + `<path d="M0 0L-40 -46" stroke="#9aa6b4" stroke-width="5" stroke-linecap="round">${AT('translate', '78 70;164 70;164 70', 8, ' keyTimes="0;.55;1"')}</path>`),
    // the tooth is shaped smaller and a crown is cemented over it
    crown: () => frame(bone() + gum() + at(70, 6, 1, molar({ enamAttr: ' opacity="1"', enamAnim: A('opacity', '1;1;.15;.15;1', 9, ' keyTimes="0;.1;.35;.95;1"') }))
      + `<g>${AT('translate', '0 -80;0 -80;0 0;0 0;0 -80', 9, ' keyTimes="0;.4;.7;.95;1"')}<path d="M78 46C76 21 93 8 103 14C110 18 126 18 133 14C143 8 160 21 158 46C157 58 155 64 153 72C138 68 98 68 83 72C81 64 79 58 78 46Z" fill="#fdfbf5" stroke="#c9b48c" stroke-width="1.5"/></g>`),
    // a bridge: two neighbouring teeth carry a false tooth over the gap
    bridge: () => frame(bone(80) + gum(66) + at(16, 30, .55, molar()) + at(170, 30, .55, molar())
      + `<g>${AT('translate', '0 -70;0 -70;0 0;0 0;0 -70', 8, ' keyTimes="0;.2;.55;.95;1"')}${[16, 93, 170].map(x => `<path d="M${x + 5} 52C${x + 4} 38 ${x + 14} 31 ${x + 20} 34C${x + 24} 36 ${x + 32} 36 ${x + 36} 34C${x + 42} 31 ${x + 51} 38 ${x + 50} 52C${x + 49} 60 ${x + 48} 64 ${x + 47} 68L${x + 8} 68C${x + 7} 64 ${x + 6} 60 ${x + 5} 52Z" fill="#fdfbf5" stroke="#c9b48c"/>`).join('')}<rect x="60" y="50" width="120" height="8" fill="#fdfbf5" opacity=".9"/></g>`),
    // a titanium screw is placed in the bone; the bone grows onto it, then a crown goes on top
    implant: () => frame(bone() + gum() + `<g>${AT('translate', '0 -90;0 0;0 0;0 0', 10, ' keyTimes="0;.4;.95;1"')}<rect x="108" y="78" width="24" height="84" rx="8" fill="#a9b4c2"/>${[0, 1, 2, 3, 4, 5].map(k => `<path d="M104 ${88 + k * 12}L136 ${82 + k * 12}" stroke="#7d8896" stroke-width="3"/>`).join('')}</g>`
      + `<rect x="112" y="58" width="16" height="22" rx="3" fill="#c9d2dc" opacity="0">${A('opacity', '0;0;1;1;0', 10, ' keyTimes="0;.5;.55;.95;1"')}</rect>`
      + `<g opacity="0">${A('opacity', '0;0;1;1;0', 10, ' keyTimes="0;.65;.7;.95;1"')}<path d="M82 50C80 25 97 12 107 18C114 22 126 22 133 18C143 12 160 25 158 50C157 60 154 66 152 72C138 68 102 68 88 72C86 66 83 60 82 50Z" fill="#fdfbf5" stroke="#c9b48c" stroke-width="1.5"/></g>`),
    // brackets and a wire move crooked teeth into line over months
    ortho: () => { const xs = [40, 72, 104, 136, 168, 200], off = [-8, 10, -6, 9, -10, 7];
      return frame(`<rect x="10" y="20" width="220" height="40" rx="18" fill="#ec9aa5"/>` + xs.map((x, i) => `<g>${AT('translate', `0 ${off[i]};0 ${off[i]};0 0;0 0;0 ${off[i]}`, 8, ' keyTimes="0;.1;.8;.95;1"')}<rect x="${x - 13}" y="50" width="26" height="70" rx="12" fill="#fbf7ec" stroke="#c9b48c"/><rect x="${x - 6}" y="78" width="12" height="12" rx="2" fill="#b8c0cc"/></g>`).join('')
        + `<path stroke="#7d8896" stroke-width="2.5" fill="none"><animate attributeName="d" values="${[1, 1, 0, 0, 1].map(k => 'M' + xs.map((x, i) => `${x} ${84 + off[i] * k}`).join(' L')).join(';')}" keyTimes="0;.1;.8;.95;1" dur="8s" repeatCount="indefinite"/></path>`); },
    // the grooves of a back tooth are sealed with a thin plastic coat
    sealant: () => frame(bone() + gum() + at(70, 6, 1, molar({ extra: `<path d="M40 14C45 10 55 10 60 14L58 22C54 25 46 25 42 22Z" fill="#4a2f17"/><path d="M36 12C45 6 55 6 64 12L62 22C54 27 46 27 38 22Z" fill="#fdfdfd" stroke="#d8ccb0" opacity="0">${A('opacity', '0;0;1;1;0', 7, ' keyTimes="0;.15;.5;.92;1"')}</path>` }))
      + [100, 120, 140].map((x, i) => `<text x="${x}" y="2" font-size="12" opacity="0">✨${A('opacity', '0;0;1;0', 7, ` keyTimes="0;.55;${(0.65 + i * 0.05).toFixed(2)};.8"`)}</text>`).join('')),
    // a whitening gel in a tray lightens stained enamel (fillings and crowns do not change colour)
    whiten: () => { const inc = 'M30 10C40 4 80 4 90 10C94 40 92 80 86 100C80 110 40 110 34 100C28 80 26 40 30 10Z';
      return frame(gum(118) + `<g transform="translate(60 12)"><path d="${inc}" fill="#e2c27a" stroke="#c9b48c" stroke-width="1.5">${A('fill', '#e2c27a;#e2c27a;#fbfbf6;#fbfbf6;#e2c27a', 9, ' keyTimes="0;.25;.75;.95;1"')}</path>`
        + `<path d="${inc}" transform="translate(-6 -6) scale(1.1)" fill="#7fc8ff" opacity="0">${A('opacity', '0;.35;.35;0;0', 9, ' keyTimes="0;.15;.75;.8;1"')}</path></g>`
        + [150, 170, 190].map((x, i) => `<text x="${x}" y="40" font-size="16" opacity="0">✨${A('opacity', '0;0;1;0', 9, ` keyTimes="0;.78;${(0.84 + i * 0.03).toFixed(2)};.95"`)}</text>`).join('')); },
  };
  return P;
})();
