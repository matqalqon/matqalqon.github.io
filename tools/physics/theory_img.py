# Cuts the pictures for the Physics theory slides (app/physics/theory_img/*.webp) out of the department's lecture presentations
# that the owner sent (2026-12-28). Their figures are mostly drawn shapes, not pictures, so each presentation is first rendered
# to PNG pages (LibreOffice to PDF, then pdftoppm -r 150) and the figure is cut from its page; photos embedded in a slide are
# taken from the .pptx itself. Usage:
#   python3 tools/physics/theory_img.py <dir>
# where <dir> holds h1..h6/s-NN.png (rendered pages of 1-Mexanika, 2-Nyuton, 3-Energiya, 4-Energiyaning saqlanish, 6-Deformatsiya,
# Molekulyar fizika) and img/pN_sNN_K.ext (the embedded pictures). The output is committed; the presentations are not (they are
# the teacher's files).
import os, sys
from PIL import Image

OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'app', 'physics', 'theory_img')
# key: (source file under <dir>, crop box on it or None for the whole picture, maximum width)
CUT = {
    # 1-mavzu Mexanika (kinematics, rotation)
    'kin_soha': ('h1/s-04.png', (20, 250, 1450, 1085), 1100),
    'kin_dekart': ('h1/s-11.png', (40, 240, 570, 770), 700),
    'kin_kochish': ('h1/s-16.png', (110, 330, 560, 810), 700),
    'kin_tekis': ('h1/s-19.png', (70, 470, 1410, 1070), 1100),
    'kin_tezl': ('h1/s-20.png', (60, 420, 1250, 1010), 1100),
    'kin_tenglama': ('h1/s-21.png', (60, 230, 1320, 1010), 1100),
    'rot_burilish': ('h1/s-22.png', (80, 270, 650, 740), 700),
    'rot_parma': ('h1/s-24.png', (190, 390, 780, 950), 700),
    'rot_ab': ('h1/s-26.png', (170, 30, 1470, 1100), 1100),
    'curv_an': ('h1/s-25.png', (60, 310, 1420, 1090), 1100),
    # 2-mavzu Nyuton qonunlari (weight in a lift)
    'newt_vazn1': ('h2/s-09.png', (100, 30, 1320, 1010), 1000),
    'newt_vazn2': ('h2/s-10.png', (90, 30, 1470, 900), 1000),
    # 3-mavzu Energiya (work, power, kinetic and potential energy)
    'en_ish': ('img/p3_s03_1.gif', None, 800),
    'en_integral': ('h3/s-04.png', (0, 0, 1500, 1125), 1100),
    'en_ish5': ('h3/s-05.png', (40, 195, 1455, 1055), 1100),
    'en_kuchlar': ('h3/s-06.png', (25, 20, 1475, 1020), 1100),
    'en_kinetik': ('img/p3_s08_1.png', None, 975),
    'en_potens': ('img/p3_s10_1.png', None, 813),
    'en_prujina': ('img/p3_s12_1.png', None, 882),
    'en_grav': ('img/p3_s13_1.png', None, 885),
    # 4-mavzu Energiyaning saqlanish qonuni (conservation, momentum, rockets)
    'en_saqlanish': ('img/p4_s03_1.png', None, 874),
    'en_shar': ('img/p4_s05_1.png', None, 433),
    'en_mayatnik': ('img/p4_s06_1.png', None, 610),
    'en_tuqnash': ('img/p4_s06_2.png', None, 372),
    'newt_raketa': ('img/p4_s08_1.png', None, 717),
    'newt_mesh': ('img/p4_s07_1.png', None, 895),
    'newt_mm': ('img/p4_s09_1.png', None, 879),
    # 6-mavzu Deformatsiya xodisasi (elastic forces, collisions)
    'def_cho': ('h5/s-04.png', (20, 235, 1480, 1110), 1100),
    'def_silj': ('img/p5_s08_1.png', None, 556),
    'def_bur': ('img/p5_s09_1.png', None, 571),
    'en_urilish1': ('h5/s-11.png', (0, 175, 1480, 1125), 1100),
    'en_urilish2': ('h5/s-12.png', (0, 175, 1500, 1125), 1100),
    # Molekulyar fizika: every slide is one infographic; they are shown whole, across the slide
    **{k: (f'img/p6_s{n:02d}_1.png', None, 1600) for k, n in (
        ('gas_mkn', 2), ('gas_massa', 3), ('gas_avogadro', 4), ('gas_molyar', 5), ('gas_jadval', 6), ('gas_ideal', 7), ('gas_bosim', 8),
        ('gas_temp', 9), ('gas_kelvin', 10), ('gas_tezlik', 11), ('gas_holat', 12), ('iso_klapeyron', 13), ('iso_izoterm', 14),
        ('iso_izobar', 15), ('iso_izoxor', 16))},
}


def main(d):
    os.makedirs(OUT, exist_ok=True)
    for k, (src, box, mw) in CUT.items():
        im = Image.open(os.path.join(d, src)).convert('RGB')
        if box: im = im.crop(box)
        if im.width > mw: im = im.resize((mw, round(im.height * mw / im.width)), Image.LANCZOS)
        im.save(os.path.join(OUT, k + '.webp'), 'WEBP', quality=86, method=6)
        print(k, im.size)


if __name__ == '__main__':
    main(sys.argv[1])
