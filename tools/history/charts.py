"""Charts for the History theory slides, drawn from the lectures' own tables (one WebP per language).

    python3 tools/history/charts.py      # -> app/history/theory_img/<name>_<uz|ru|en>.webp

Static pictures, so no hover layer: each line is named at its end (with its last value) and in a legend row,
the axes carry the numbers. Colours: the first four categorical slots of the dataviz default palette
(validated on a light surface). Needs Pillow and the Inter font (both used by the other tools here).
"""
import os
from PIL import Image, ImageDraw, ImageFont

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
OUT = os.path.join(ROOT, 'app', 'history', 'theory_img')
FONT = '/usr/share/fonts/opentype/inter/Inter-%s.otf'
SERIES = ['#257de0', '#f47230', '#00b894', '#f2a600']
INK, INK2, GRID, BG = '#1f1f1f', '#6b6b6b', '#e4e4e4', '#ffffff'

# Lecture 8 (Globallashuv), table 1: Uzbekistan's trade with each neighbour, million US dollars.
# Source named in the lecture: State Statistics Committee of Uzbekistan, siat.stat.uz.
G8 = dict(
    years=list(range(2015, 2025)),
    series=[(('Qozog\'iston', 'Казахстан', 'Kazakhstan'), [2697, 1899, 2056, 2920, 3335, 3006, 3921, 4651, 4399, 4278]),
            (('Turkmaniston', 'Туркменистан', 'Turkmenistan'), [320, 209, 178, 303, 554, 538, 902, 929, 1096, 1148]),
            (('Qirg\'iziston', 'Кыргызстан', 'Kyrgyzstan'), [136, 167, 254, 403, 820, 907, 955, 1263, 968, 846]),
            (('Tojikiston', 'Таджикистан', 'Tajikistan'), [167, 197, 238, 391, 481, 493, 606, 677, 761, 702])],
    title=('O\'zbekistonning qo\'shnilar bilan savdosi, mln dollar', 'Торговля Узбекистана с соседями, млн долларов',
           'Uzbekistan\'s trade with its neighbours, million dollars'),
    src=('Manba: ma\'ruza, O\'zbekiston Davlat statistika qo\'mitasi', 'Источник: лекция, Госкомстат Узбекистана',
         'Source: the lecture, State Statistics Committee of Uzbekistan'),
    ymax=5000, step=1000)


def line_chart(c, lang, path, W=1000, H=600, S=2):
    i = ('uz', 'ru', 'en').index(lang)
    im = Image.new('RGB', (W * S, H * S), BG); d = ImageDraw.Draw(im)
    f = lambda w, px: ImageFont.truetype(FONT % w, px * S)
    ft, fl, fa, fs = f('SemiBold', 30), f('Medium', 23), f('Regular', 21), f('Regular', 18)
    L, R, T, B = 86, 256, 128, 76                      # plot margins (right side holds the end labels)
    x0, x1, y0, y1 = L * S, (W - R) * S, (H - B) * S, T * S
    xs = lambda k: x0 + (x1 - x0) * k / (len(c['years']) - 1)
    ys = lambda v: y0 - (y0 - y1) * v / c['ymax']
    d.text((L * S, 26 * S), c['title'][i], font=ft, fill=INK)
    lx = L * S                                          # legend row
    for (nm, _), col in zip(c['series'], SERIES):
        d.rounded_rectangle((lx, 82 * S, lx + 22 * S, 90 * S), 4 * S, fill=col)
        d.text((lx + 30 * S, 72 * S), nm[i], font=fa, fill=INK)
        lx += 30 * S + d.textlength(nm[i], font=fa) + 26 * S
    for v in range(0, c['ymax'] + 1, c['step']):         # recessive grid and axis
        y = ys(v); d.line((x0, y, x1, y), fill=GRID if v else INK2, width=S)
        t = f'{v:,}'.replace(',', ' ' if lang != 'en' else ',')
        d.text((x0 - 12 * S - d.textlength(t, font=fa), y - 11 * S), t, font=fa, fill=INK2)
    for k, yr in enumerate(c['years']):
        t = str(yr); d.text((xs(k) - d.textlength(t, font=fa) / 2, y0 + 10 * S), t, font=fa, fill=INK2)
    ends = []
    for (nm, vals), col in zip(c['series'], SERIES):     # 2 px lines, 8 px markers with a surface ring
        pts = [(xs(k), ys(v)) for k, v in enumerate(vals)]
        d.line(pts, fill=col, width=3 * S, joint='curve')
        for x, y in pts:
            d.ellipse((x - 6 * S, y - 6 * S, x + 6 * S, y + 6 * S), fill=BG)
            d.ellipse((x - 4 * S, y - 4 * S, x + 4 * S, y + 4 * S), fill=col)
        ends.append([pts[-1][1], nm[i], vals[-1], col])
    ends.sort(key=lambda e: e[0])                       # end labels, pushed apart so none overlap
    gap = 28 * S
    for a, b in zip(ends, ends[1:]):
        if b[0] - a[0] < gap: b[0] = a[0] + gap
    for y, nm, v, col in ends:
        t = f'{nm} {v:,}'.replace(',', ' ' if lang != 'en' else ',')
        d.text((x1 + 14 * S, y - 14 * S), t, font=fl, fill=INK)
    d.text((L * S, (H - 30) * S), c['src'][i], font=fs, fill=INK2)
    im = im.resize((W, H), Image.LANCZOS)
    im.save(path, 'WEBP', quality=90, method=6)


# Lecture 9 (Globallashuv): the stages of cooperation as three researchers count them (years as decimals: 1990.5 = July 1990).
# Tolipov's stage 1 starts in July 1990 in the lecture, which elsewhere dates the Almaty meeting June 1990 (teacher to check).
# Vardomskiy studied 1992-2002 and the whole former USSR; his fifth stage is drawn to 2002, the end of his study.
G9 = dict(
    x0=1990, x1=2026, tick=5,
    rows=[(('F. Tolipov', 'Ф. Толипов', 'F. Tolipov'), [(1990.5, 1993.4), (1993.5, 1996), (1996, 2001.7), (2001.7, 2005)]),
          (('L. Vardomskiy', 'Л. Вардомский', 'L. Vardomsky'), [(1992, 1993.5), (1993.5, 1995), (1995, 1997), (1997, 1999.8), (1999.8, 2002)]),
          (('Ma\'ruza', 'Лекция', 'The lecture'), [(1991, 2001), (2001, 2017), (2017, 2026)])],
    title=('Mintaqaviy hamkorlik bosqichlari: uch xil hisob', 'Этапы регионального сотрудничества: три подсчёта',
           'Stages of regional cooperation: three ways of counting'),
    src=('Manba: 9-ma\'ruza. Raqam - bosqich tartibi', 'Источник: лекция 9. Цифра - номер этапа',
         'Source: lecture 9. The number is the stage'))


def timeline(c, lang, path, W=1000, H=440, S=2):
    i = ('uz', 'ru', 'en').index(lang)
    im = Image.new('RGB', (W * S, H * S), BG); d = ImageDraw.Draw(im)
    f = lambda w, px: ImageFont.truetype(FONT % w, px * S)
    ft, fl, fa, fn, fs = f('SemiBold', 30), f('Medium', 23), f('Regular', 21), f('SemiBold', 22), f('Regular', 18)
    L, R, T = 206, 40, 100
    x0, x1 = L * S, (W - R) * S
    xs = lambda y: x0 + (x1 - x0) * (y - c['x0']) / (c['x1'] - c['x0'])
    d.text((40 * S, 26 * S), c['title'][i], font=ft, fill=INK)
    rh, gap = 56, 26
    yb = T + len(c['rows']) * (rh + gap)
    for y in range(c['x0'], c['x1'] + 1, c['tick']):        # recessive year grid
        x = xs(y); d.line((x, T * S, x, yb * S), fill=GRID, width=S)
        d.text((x - d.textlength(str(y), font=fa) / 2, (yb + 6) * S), str(y), font=fa, fill=INK2)
    for r, ((nm, segs), col) in enumerate(zip(c['rows'], SERIES)):
        top = (T + r * (rh + gap)) * S; bot = top + rh * S
        d.text((40 * S, top + (rh * S - 24 * S) / 2), nm[i], font=fl, fill=INK)
        tint = tuple(int(int(col[k:k + 2], 16) * .35 + 255 * .65) for k in (1, 3, 5))
        for n, (a, b) in enumerate(segs, 1):                  # 2 px surface gap between segments
            xa, xb = xs(a) + S, xs(b) - S
            d.rounded_rectangle((xa, top, xb, bot), 4 * S, fill=tint)
            d.rectangle((xa, top, xa + 4 * S, bot), fill=col)
            t = str(n); d.text(((xa + xb) / 2 - d.textlength(t, font=fn) / 2 + 2 * S, top + (rh * S - 24 * S) / 2), t, font=fn, fill=INK)
    d.text((40 * S, (H - 30) * S), c['src'][i], font=fs, fill=INK2)
    im.resize((W, H), Image.LANCZOS).save(path, 'WEBP', quality=90, method=6)


# Lecture 10 (Globallashuv): which Central Asian state belongs to which organisation, as of 2025 (beyond the lecture, which names
# only the gaps: Uzbekistan outside the EAEU and the CSTO, Tajikistan outside the Organization of Turkic States).
# M member, A associate member (Turkmenistan in the CIS since 2005), O observer (Uzbekistan in the EAEU since 2020,
# Turkmenistan in the OTS since 2021), '' not a member (Uzbekistan left the CSTO in 2012).
G10 = dict(
    cols=[('Qozog\'iston', 'Казахстан', 'Kazakhstan'), ('Qirg\'iziston', 'Кыргызстан', 'Kyrgyzstan'), ('Tojikiston', 'Таджикистан', 'Tajikistan'),
          ('Turkmaniston', 'Туркменистан', 'Turkmenistan'), ('O\'zbekiston', 'Узбекистан', 'Uzbekistan')],
    rows=[(('MDH', 'СНГ', 'CIS'), 'MMMAM'), (('ShHT', 'ШОС', 'SCO'), 'MMM M'), (('KXShT', 'ОДКБ', 'CSTO'), 'MMM  '),
          (('YeOII', 'ЕАЭС', 'EAEU'), 'MM  O'), (('TDT', 'ОТГ', 'OTS'), 'MM OM'), (('IHT', 'ОИС', 'OIC'), 'MMMMM')],
    keys={'M': ('a\'zo', 'член', 'member'), 'A': ('assotsiatsiyalangan a\'zo', 'ассоциированный член', 'associate member'),
          'O': ('kuzatuvchi', 'наблюдатель', 'observer'), ' ': ('a\'zo emas', 'не член', 'not a member')},
    title=('Kim qaysi tashkilotda (2025 yil)', 'Кто в какой организации (2025 год)', 'Who belongs where (2025)'),
    src=('Tashkilotlarning rasmiy a\'zolar ro\'yxatlari asosida', 'По официальным спискам членов организаций',
         'From the organisations\' official member lists'))


def matrix(c, lang, path, W=1000, H=560, S=2):
    i = ('uz', 'ru', 'en').index(lang)
    im = Image.new('RGB', (W * S, H * S), BG); d = ImageDraw.Draw(im)
    f = lambda w, px: ImageFont.truetype(FONT % w, px * S)
    ft, fl, fa, fs = f('SemiBold', 30), f('Medium', 23), f('Regular', 20), f('Regular', 18)
    col = SERIES[0]
    def mark(k, x, y, r=13):
        r *= S
        if k == 'M': d.ellipse((x - r, y - r, x + r, y + r), fill=col)
        elif k in 'AO':
            d.ellipse((x - r, y - r, x + r, y + r), outline=col, width=4 * S)
            if k == 'A': d.ellipse((x - r * .35, y - r * .35, x + r * .35, y + r * .35), fill=col)
        else: d.line((x - r * .6, y, x + r * .6, y), fill='#b5b5b5', width=3 * S)
    d.text((40 * S, 24 * S), c['title'][i], font=ft, fill=INK)
    lx = 40 * S                                         # legend: shape carries the status, not colour alone
    for k in c['keys']:
        mark(k, lx + 13 * S, 92 * S, 11); t = c['keys'][k][i]
        d.text((lx + 32 * S, 80 * S), t, font=fa, fill=INK); lx += 32 * S + d.textlength(t, font=fa) + 30 * S
    L, T, rh = c.get('L', 140), 150, 54
    cw = (W - L - 30) / len(c['cols'])
    for j, nm in enumerate(c['cols']):
        t = nm[i]; x = (L + cw * j + cw / 2) * S; fh = f('Medium', c.get('hf', 20))
        d.text((x - d.textlength(t, font=fh) / 2, (T + 2) * S), t, font=fh, fill=INK)
    for r, (nm, v) in enumerate(c['rows']):
        y = (T + 46 + r * rh) * S
        if r % 2 == 0: d.rectangle((30 * S, y, (W - 30) * S, y + rh * S), fill='#f6f4ef')
        d.text((40 * S, y + (rh * S - 26 * S) / 2), nm[i], font=fl, fill=INK)
        for j, k in enumerate(v): mark(k, (L + cw * j + cw / 2) * S, y + rh * S / 2)
    d.text((40 * S, (H - 32) * S), c['src'][i], font=fs, fill=INK2)
    im.resize((W, H), Image.LANCZOS).save(path, 'WEBP', quality=90, method=6)


# Lecture 14 (Globallashuv): what each OTS economy brings, as the lecture puts it (industrial cooperation and free trade).
G14 = dict(
    cols=[('Turkiya', 'Турция', 'Turkey'), ('Ozarbayjon', 'Азербайджан', 'Azerbaijan'), ('Qozog\'iston', 'Казахстан', 'Kazakhstan'),
          ('Qirg\'iziston', 'Кыргызстан', 'Kyrgyzstan'), ('O\'zbekiston', 'Узбекистан', 'Uzbekistan')],
    rows=[(('Yuqori texnologiya', 'Высокие технологии', 'High technology'), 'M    '),
          (('Mashinasozlik', 'Машиностроение', 'Machine building'), 'M    '),
          (('Xizmatlar', 'Услуги', 'Services'), 'M    '),
          (('Energiya, neft-kimyo', 'Энергия, нефтехимия', 'Energy, petrochemicals'), ' MM  '),
          (('Qishloq xo\'jaligi', 'Сельское хозяйство', 'Agriculture'), '   MM'),
          (('Yengil sanoat', 'Лёгкая промышленность', 'Light industry'), '   MM'),
          (('To\'qimachilik', 'Текстиль', 'Textiles'), '   MM'),
          (('Mehnat resurslari', 'Трудовые ресурсы', 'Labour'), '   MM'),
          (('Ishlab chiqarish, logistika', 'Производство, логистика', 'Production, logistics hub'), '    M')],
    keys={'M': ('ma\'ruza shu sohani ko\'rsatadi', 'лекция называет эту отрасль', 'the lecture names this field'),
          ' ': ('ko\'rsatilmagan', 'не названо', 'not named')},
    L=310, hf=18,
    title=('TDT iqtisodiyotlari bir-birini to\'ldiradi', 'Экономики ОТГ дополняют друг друга', 'The OTS economies complement each other'),
    src=('Manba: 14-ma\'ruza (sanoat kooperatsiyasi va erkin savdo)', 'Источник: лекция 14 (промышленная кооперация и свободная торговля)',
         'Source: lecture 14 (industrial cooperation and free trade)'))


# Lecture 15 (Globallashuv): the length of the three Uzbek–Afghan projects, km: the Hairatan – Mazar-i-Sharif railway (2010) 75, the
# 500 kV Surkhan – Pul-i-Khumri power line 201 (45 in Uzbekistan, 156 in Afghanistan), the Trans-Afghan railway about 573.
G15 = dict(
    bars=[(('Hayraton - Mozori Sharif temir yo\'li', 'Ж/д Хайратон — Мазари-Шариф', 'Hairatan – Mazar-i-Sharif railway'), 75),
          (('Surxon - Pul-i Xumri elektr liniyasi', 'ЛЭП Сурхан — Пули-Хумри', 'Surkhan – Pul-i-Khumri power line'), 201),
          (('Transafg\'on temir yo\'li (loyiha)', 'Трансафганская ж/д (проект)', 'Trans-Afghan railway (project)'), 573)],
    total=(('Uzunligi, km', 'Протяжённость, км', 'Length, km'), None),
    title=('O\'zbekiston - Afg\'oniston: uch loyiha', 'Узбекистан — Афганистан: три проекта', 'Uzbekistan–Afghanistan: three projects'),
    src=('Manba: 15-ma\'ruza', 'Источник: лекция 15', 'Source: lecture 15'))


def hub(c, lang, path, W=1000, H=620, S=2):
    """A subject in the middle, two columns of related things around it, each with a short note, joined to it by lines."""
    i = ('uz', 'ru', 'en').index(lang)
    im = Image.new('RGB', (W * S, H * S), BG); d = ImageDraw.Draw(im)
    f = lambda w, px: ImageFont.truetype(FONT % w, px * S)
    ft, fh, fn, fx, fs = f('SemiBold', 30), f('SemiBold', 19), f('SemiBold', 20), f('Regular', 17), f('Regular', 18)
    d.text((40 * S, 24 * S), c['title'][i], font=ft, fill=INK)
    cw, T = 320, 112
    cx0, cx1 = (W - 230) / 2, (W + 230) / 2
    for side, (head, items), col in ((0, c['left'], SERIES[0]), (1, c['right'], SERIES[1])):
        x0 = 30 if side == 0 else W - 30 - cw
        d.text((x0 * S, (T - 34) * S), head[i], font=fh, fill=INK2)
        n = len(items); ch = min(70, (H - T - 60 - (n - 1) * 10) / n)
        tint = tuple(int(int(col[k:k + 2], 16) * .14 + 255 * .86) for k in (1, 3, 5))
        for r, (nm, note) in enumerate(items):
            y0 = T + r * (ch + 10)
            d.rounded_rectangle((x0 * S, y0 * S, (x0 + cw) * S, (y0 + ch) * S), 8 * S, fill=tint)
            d.rectangle((x0 * S if side == 0 else (x0 + cw - 5) * S, (y0 + 6) * S, (x0 + 5) * S if side == 0 else (x0 + cw) * S,
                         (y0 + ch - 6) * S), fill=col)
            fit = lambda t, w, px: next(ImageFont.truetype(FONT % w, q * S) for q in range(px, 11, -1)    # shrink a long name to fit its card
                                        if d.textlength(t, font=ImageFont.truetype(FONT % w, q * S)) <= (cw - 28) * S or q == 12)
            d.text(((x0 + 16) * S, (y0 + 9) * S), nm[i], font=fit(nm[i], 'SemiBold', 20), fill=INK)
            d.text(((x0 + 16) * S, (y0 + 36) * S), note[i], font=fit(note[i], 'Regular', 17), fill=INK2)
            ym = (y0 + ch / 2) * S; xe = (x0 + cw) * S if side == 0 else x0 * S
            d.line((xe, ym, (cx0 if side == 0 else cx1) * S, (H / 2 + 10) * S), fill=GRID, width=2 * S)
    yc = H / 2 + 10
    d.rounded_rectangle((cx0 * S, (yc - 60) * S, cx1 * S, (yc + 60) * S), 14 * S, fill=INK)
    for k, line in enumerate(c['centre'][i].split('\n')):
        tw = d.textlength(line, font=fn); n = len(c['centre'][i].split('\n'))
        d.text(((W / 2) * S - tw / 2, (yc - 14 * n + k * 28) * S), line, font=fn, fill='#ffffff')
    d.text((40 * S, (H - 30) * S), c['src'][i], font=fs, fill=INK2)
    im.resize((W, H), Image.LANCZOS).save(path, 'WEBP', quality=90, method=6)


def ladder(c, lang, path, W=1000, S=2):
    """A vertical timeline: each row a period on the left, a dot on the line, the states in bold and the leading idea under them."""
    i = ('uz', 'ru', 'en').index(lang)
    rows = c['rows']; rh, T = 60, 92; H = T + len(rows) * rh + 44
    im = Image.new('RGB', (W * S, H * S), BG); d = ImageDraw.Draw(im)
    f = lambda w, px: ImageFont.truetype(FONT % w, px * S)
    ft, fd, fn, fx, fs = f('SemiBold', 30), f('SemiBold', 18), f('SemiBold', 20), f('Regular', 17), f('Regular', 18)
    d.text((40 * S, 24 * S), c['title'][i], font=ft, fill=INK)
    xl = 40 + max(d.textlength(r[0][i], font=fd) for r in rows) / S + 24
    d.line((xl * S, (T + 10) * S, xl * S, (T + len(rows) * rh - 22) * S), fill=GRID, width=3 * S)
    for r, (per, st, idea, k) in enumerate(rows):
        y = T + r * rh; col = SERIES[k]
        tw = d.textlength(per[i], font=fd)
        d.text(((xl - 24) * S - tw, (y + 2) * S), per[i], font=fd, fill=INK2)
        d.ellipse(((xl - 8) * S, (y + 4) * S, (xl + 8) * S, (y + 20) * S), fill=col, outline=BG, width=2 * S)
        d.text(((xl + 24) * S, y * S), st[i], font=fn, fill=INK)
        if idea: d.text(((xl + 24) * S, (y + 27) * S), idea[i], font=fx, fill=INK2)
    lx = W - 40
    for k, nm in reversed(list(enumerate(c['keys']))):
        tw = d.textlength(nm[i], font=fx) / S; lx -= tw
        d.text((lx * S, (H - 30) * S), nm[i], font=fx, fill=INK2); lx -= 22
        d.ellipse((lx * S, (H - 27) * S, (lx + 14) * S, (H - 13) * S), fill=SERIES[k]); lx -= 26
    d.text((40 * S, (H - 30) * S), c['src'][i], font=fs, fill=INK2)
    im.resize((W, H), Image.LANCZOS).save(path, 'WEBP', quality=90, method=6)


# YOT lecture 2: the stages of statehood on Uzbekistan's land and the faith or idea the lecture names for each.
# Colour: 0 local states, 1 part of a foreign empire. The Mongol period (1220-1370) is not in the lecture and is left out.
Y2 = dict(
    rows=[(('Eng qadim', 'Древнейшие', 'Earliest'), ('Urug\' va qabilalar', 'Роды и племена', 'Clans and tribes'),
           ('qam dini, shomonlik, Ko\'k Tangriga e\'tiqod', 'кам, шаманизм, вера в Кёк Тенгри', 'Qam faith, shamanism, Kok Tengri'), 0),
          (('mil. avv. VII asr', 'VII в. до н. э.', '7th c. BC'), ('Katta Xorazm, Baqtriya', 'Большой Хорезм, Бактрия', 'Great Khorezm, Bactria'),
           ('zardushtiylik', 'зороастризм', 'Zoroastrianism'), 0),
          (('mil. avv. VI-IV asr', 'VI-IV вв. до н. э.', '6th-4th c. BC'), ('Ahamoniylar', 'Ахемениды', 'Achaemenids'), None, 1),
          (('mil. avv. IV-II asr', 'IV-II вв. до н. э.', '4th-2nd c. BC'),
           ('Iskandar, Salavkiylar, Yunon-Baqtriya', 'Александр, Селевкиды, Греко-Бактрия', 'Alexander, Seleucids, Greco-Bactria'),
           ('yunon madaniyati ta\'siri', 'влияние греческой культуры', 'Greek cultural influence'), 1),
          (('mil. avv. II asrdan', 'со II в. до н. э.', 'from 2nd c. BC'), ('Kushon, Qang\'', 'Кушаны, Канг', 'Kushans, Kangju'),
           ('buddaviylik (Kanishka)', 'буддизм (Канишка)', 'Buddhism (Kanishka)'), 0),
          (('IV-VII asr', 'IV-VII вв.', '4th-7th c.'),
           ('Xioniylar, Kidariylar, Eftaliylar, Turk hoqonligi', 'Хиониты, кидариты, эфталиты, Тюркский каганат',
            'Chionites, Kidarites, Hephthalites, Turkic Khaganate'), None, 0),
          (('VII-IX asr', 'VII-IX вв.', '7th-9th c.'), ('Arab xalifaligi', 'Арабский халифат', 'Arab Caliphate'), ('islom', 'ислам', 'Islam'), 1),
          (('IX-XIII asr', 'IX-XIII вв.', '9th-13th c.'),
           ('Somoniylar, Qoraxoniylar, G\'aznaviylar, Saljuqiylar, Xorazmshohlar', 'Саманиды, Караханиды, Газневиды, Сельджуки, Хорезмшахи',
            'Samanids, Karakhanids, Ghaznavids, Seljuks, Khwarazmshahs'),
           ('islomiy ilmlar, Ilmi hikmat (Sharq Uyg\'onishi)', 'исламские науки, Ильм аль-хикма (Восточный Ренессанс)',
            'Islamic sciences, Ilm al-hikma (the Eastern Renaissance)'), 0),
          (('XIV-XV asr', 'XIV-XV вв.', '14th-15th c.'), ('Amir Temur va Temuriylar', 'Амир Темур и Тимуриды', 'Amir Temur and the Timurids'),
           ('kalom, rivoyat, tavhid, aqida ilmlari', 'калам, хадисоведение, таухид, акида', 'kalam, hadith, tawhid, aqida'), 0),
          (('XVI-XIX asr', 'XVI-XIX вв.', '16th-19th c.'), ('Shayboniylar, Ashtarxoniylar, xonliklar', 'Шейбаниды, Аштарханиды, ханства',
                                                         'Shaybanids, Ashtarkhanids, the khanates'), None, 0),
          (('XIX-XX asr', 'XIX-XX вв.', '19th-20th c.'), ('Ma\'rifatparvarlar, jadidlar', 'Просветители, джадиды', 'Enlighteners, the Jadids'),
           ('mustaqillik g\'oyasi, dunyoviy ilm, e\'tiqod erkinligi', 'идея независимости, светская наука, свобода веры',
            'independence, secular learning, freedom of belief'), 0)],
    keys=[('mahalliy davlatlar', 'местные государства', 'local states'), ('chet saltanat tarkibida', 'в составе чужой державы',
                                                                            'within a foreign empire')],
    title=('Davlatchilik bosqichlari va g\'oyalar', 'Этапы государственности и идеи', 'Stages of statehood and their ideas'),
    src=('Manba: YOT 2-ma\'ruzasi', 'Источник: лекция 2', 'Source: lecture 2'))


def regions_map(c, lang, path, W=1000, H=640, S=2):
    """Uzbekistan's 14 first-level units from geo.json: the regions in one tint, the republic and the capital in their own; names
    inside, or beside with a short leader where the unit is small."""
    import json, math
    i = ('uz', 'ru', 'en').index(lang)
    geo = json.load(open(os.path.join(ROOT, 'content', 'history', 'geo.json'), encoding='utf-8'))['uzr']
    im = Image.new('RGB', (W * S, H * S), BG); d = ImageDraw.Draw(im)
    f = lambda w, px: ImageFont.truetype(FONT % w, px * S)
    ft, fn, fsm, fs = f('SemiBold', 30), f('SemiBold', 17), f('Medium', 15), f('Regular', 18)
    d.text((40 * S, 24 * S), c['title'][i], font=ft, fill=INK)
    pts = [p for r in geo for ring in r['r'] for p in ring]
    lo0, lo1 = min(p[0] for p in pts), max(p[0] for p in pts); la0, la1 = min(p[1] for p in pts), max(p[1] for p in pts)
    k = math.cos(math.radians((la0 + la1) / 2)); T, B, Lm, Rm = 84, 60, 40, 40
    sc = min((W - Lm - Rm) / ((lo1 - lo0) * k), (H - T - B) / (la1 - la0))
    ox = Lm + ((W - Lm - Rm) - (lo1 - lo0) * k * sc) / 2
    xy = lambda lo, la: ((ox + (lo - lo0) * k * sc) * S, (T + (la1 - la) * sc) * S)
    tint = lambda col, a: tuple(int(int(col[q:q + 2], 16) * a + 255 * (1 - a)) for q in (1, 3, 5))
    kind = lambda rid: 2 if rid == 'UZ-TK' else 1 if rid == 'UZ-QR' else 0
    for r in sorted(geo, key=lambda r: r['id'] == 'UZ-TK'):              # the capital last, on top of its region
        for ring in r['r']:
            d.polygon([xy(*p) for p in ring], fill=tint(SERIES[kind(r['id'])], .30 if kind(r['id']) < 2 else 1), outline=BG)
            d.line([xy(*p) for p in ring + ring[:1]], fill=BG, width=2 * S)
    tk = max(next(r for r in geo if r['id'] == 'UZ-TK')['r'], key=len)                 # the capital is too small to see: a dot
    x, y = xy(sum(p[0] for p in tk) / len(tk), sum(p[1] for p in tk) / len(tk))
    d.ellipse((x - 7 * S, y - 7 * S, x + 7 * S, y + 7 * S), fill=SERIES[2], outline=BG, width=2 * S)
    for r in geo:
        nm = c['names'][r['id']][i]; ring = max(r['r'], key=len)
        cx = sum(p[0] for p in ring) / len(ring); cy = sum(p[1] for p in ring) / len(ring)
        dx, dy = c.get('off', {}).get(r['id'], (0, 0))
        x, y = xy(cx, cy); fnt = fsm if r['id'] in c.get('small', ()) else fn
        tx, ty = x + dx * S, y + dy * S
        if dx or dy: d.line((x, y, tx, ty), fill=INK2, width=S); d.ellipse((x - 3 * S, y - 3 * S, x + 3 * S, y + 3 * S), fill=INK)
        lines = nm.split('\n'); lh = 19 * S
        for q, ln in enumerate(lines):
            tw = d.textlength(ln, font=fnt); yy = ty - lh * len(lines) / 2 + q * lh
            xx = tx - tw / 2 if not (dx or dy) else (tx + 4 * S if dx > 0 else tx - tw - 4 * S)
            d.text((xx, yy), ln, font=fnt, fill=INK, stroke_width=2 * S, stroke_fill=BG)
    lx = W - 40
    for q, nm in reversed(list(enumerate(c['keys']))):
        tw = d.textlength(nm[i], font=fs) / S; lx -= tw
        d.text((lx * S, (H - 32) * S), nm[i], font=fs, fill=INK2); lx -= 24
        d.rounded_rectangle((lx * S, (H - 30) * S, (lx + 16) * S, (H - 14) * S), 3 * S, fill=tint(SERIES[q], .30 if q < 2 else 1)); lx -= 28
    d.text((40 * S, (H - 32) * S), c['src'][i], font=fs, fill=INK2)
    im.resize((W, H), Image.LANCZOS).save(path, 'WEBP', quality=90, method=6)


def unit(uz, ru, en):
    """A bar value with its unit, decimal comma in uz/ru."""
    return lambda v, lang: (f'{v:g}' if lang == 'en' else f'{v:g}'.replace('.', ',')) + {'uz': uz, 'ru': ru, 'en': en}[lang]


# YOT lecture 6: what the 54,000 enterprises and objects privatised by the end of 1994 became (the lecture's figures).
Y6P = dict(
    bars=[(('Aksiyadorlik jamiyatlari', 'Акционерные общества', 'Joint-stock companies'), 26100),
          (('Xususiy mulk', 'Частная собственность', 'Private property'), 18400),
          (('Jamoa korxonalari', 'Коллективные предприятия', 'Collective enterprises'), 8700),
          (('Ijara korxonalari', 'Арендные предприятия', 'Leased enterprises'), 661)],
    total=(('1994 yil oxirigacha davlat tasarrufidan chiqarilgan 54 mingga yaqin obyekt', 'Около 54 тыс. объектов, разгосударствлённых до конца 1994',
            'About 54,000 objects privatised by the end of 1994'), None),
    title=('Xususiylashtirish: korxonalar nimaga aylandi', 'Приватизация: чем стали предприятия', 'Privatisation: what the enterprises became'),
    src=('Manba: YOT 6-ma\'ruzasi', 'Источник: лекция 6', 'Source: lecture 6'))

Y6B = dict(
    bars=[(('1991', '1991', '1991'), 1.5), (('1999', '1999', '1999'), 12.6), (('2004', '2004', '2004'), 35.6)],
    fmt=unit(' %', ' %', ' %'),
    total=(('Kichik va xususiy tadbirkorlikning YaIMdagi ulushi', 'Доля малого и частного бизнеса в ВВП', 'Share of small and private business in GDP'), None),
    title=('Kichik biznesning o\'sishi', 'Рост малого бизнеса', 'The growth of small business'),
    src=('Manba: YOT 6-ma\'ruzasi', 'Источник: лекция 6', 'Source: lecture 6'))

Y6Q = dict(
    bars=[(('Dehqon xo\'jaliklari', 'Дехканские хозяйства', 'Dehqon (household) farms'), 62.9),
          (('Shirkat xo\'jaliklari', 'Ширкаты', 'Shirkat (cooperative) farms'), 22.2),
          (('Fermer xo\'jaliklari', 'Фермерские хозяйства', 'Private farms'), 14.9)],
    fmt=unit(' %', ' %', ' %'),
    total=(('2003 yilda qishloq xo\'jaligi mahsulotining ulushi', 'Доля в продукции сельского хозяйства, 2003', 'Share of farm output, 2003'), None),
    title=('Qishloq xo\'jaligi mahsulotini kim yetishtirdi', 'Кто производил сельхозпродукцию', 'Who grew the farm output'),
    src=('Manba: YOT 6-ma\'ruzasi', 'Источник: лекция 6', 'Source: lecture 6'))

Y6D = dict(
    bars=[(('Don, 1991', 'Зерно, 1991', 'Grain, 1991'), 1.9), (('  shundan bug\'doy', '  из него пшеница', '  of it wheat'), 0.61),
          (('Don, 2003', 'Зерно, 2003', 'Grain, 2003'), 6.1), (('  shundan bug\'doy', '  из него пшеница', '  of it wheat'), 5.4)],
    fmt=unit(' mln t', ' млн т', ' Mt'),
    total=(('Yetishtirilgan don; donli ekinlar ulushi 18,8 % dan (1991) 42 % gacha (2000)', 'Зерно; доля зерновых в посевах с 18,8 % (1991) до 42 % (2000)',
            'Grain grown; grain\'s share of sown land 18.8 % (1991) to 42 % (2000)'), None),
    title=('Don mustaqilligi', 'Зерновая независимость', 'Grain independence'),
    src=('Manba: YOT 6-ma\'ruzasi', 'Источник: лекция 6', 'Source: lecture 6'))

Y6A = dict(
    bars=[(('1996', '1996', '1996'), 25.3), (('1997', '1997', '1997'), 64.9), (('1998', '1998', '1998'), 54.4),
          (('1999', '1999', '1999'), 58.4), (('2004', '2004', '2004'), 70)],
    fmt=unit(' ming', ' тыс.', 'k'),
    total=(('Asakadagi "O\'zDEU avto" zavodida chiqarilgan yengil avtomobillar', 'Легковые автомобили завода «УзДЭУавто» в Асаке',
            'Cars made at the UzDaewoo plant in Asaka'), None),
    title=('Avtomobilsozlik', 'Автомобилестроение', 'Car making'),
    src=('Manba: YOT 6-ma\'ruzasi (2000-2003 yillar ma\'ruzada berilmagan)', 'Источник: лекция 6 (2000-2003 в лекции нет)',
         'Source: lecture 6 (no figures for 2000-2003)'))


# YOT lecture 12: the legal base of youth policy (years from the lecture's reading list; the day and month added where they are well known).
S12 = ('Manba: 12-ma\'ruza va uning adabiyotlari', 'Источник: лекция 12 и её литература', 'Source: lecture 12 and its reading list')
Y12 = dict(
    rows=[(('14.09.2016', '14.09.2016', '14.09.2016'), ('"Yoshlarga oid davlat siyosati to\'g\'risida"gi Qonun', 'Закон «О государственной молодёжной политике»',
           'Law on State Youth Policy'), ('yosh tadbirkorlik, iqtidor, ijtimoiy yordam', 'молодёжное предпринимательство, таланты, соцпомощь',
           'youth business, talent, social help'), 0),
          (('2018', '2018', '2018'), ('Harbiy-vatanparvarlik tarbiyasi konsepsiyasi', 'Концепция военно-патриотического воспитания', 'Concept of military-patriotic education'),
           ('davlat, ta\'lim, mahalla hamkorligi', 'государство, школа, махалля вместе', 'state, schools and mahalla together'), 1),
          (('2018', '2018', '2018'), ('"El-yurt umidi" jamg\'armasi', 'Фонд «Эл-юрт умиди»', 'El-yurt umidi foundation'),
           ('xorijda o\'qish', 'учёба за рубежом', 'study abroad'), 2),
          (('19.03.2019', '19.03.2019', '19.03.2019'), ('"Besh tashabbus"', '«Пять инициатив»', 'The Five Initiatives'),
           ('san\'at, sport, IT, kitob, ish', 'искусство, спорт, IT, книга, работа', 'art, sport, IT, reading, jobs'), 2),
          (('30.06.2020', '30.06.2020', '30.06.2020'), ('Yoshlar ishlari agentligi', 'Агентство по делам молодёжи', 'Youth Affairs Agency'),
           ('yagona vakolatli organ', 'единый уполномоченный орган', 'one responsible body'), 0),
          (('2021', '2021', '2021'), ('"Yashil makon" loyihasi', 'Проект «Яшил макон»', 'The Yashil Makon project'),
           ('ko\'ngillilar daraxt ekadi', 'волонтёры сажают деревья', 'volunteers plant trees'), 2),
          (('30.04.2023', '30.04.2023', '30.04.2023'), ('Yangi tahrirdagi Konstitutsiya', 'Конституция в новой редакции', 'The new Constitution'),
           ('yoshlar huquqlari kafolati', 'гарантии прав молодёжи', 'guarantees for young people\'s rights'), 0)],
    keys=[('qonun va organ', 'закон и орган', 'law and body'), ('tarbiya', 'воспитание', 'upbringing'), ('imkoniyat', 'возможности', 'opportunity')],
    title=('Yoshlar siyosatining huquqiy asoslari', 'Правовые основы молодёжной политики', 'The legal base of youth policy'), src=S12)

Y12H = dict(
    centre=('Vatanparvar yosh', 'Патриот', 'A young patriot'),
    left=(('Milliy g\'urur omillari', 'Источники национальной гордости', 'Sources of national pride'),
          [(('Tarixiy xotira', 'Историческая память', 'Historical memory'), ('qahramonlar, olimlar, jadidlar', 'герои, учёные, джадиды', 'heroes, scholars, the Jadids')),
           (('Ona tili va madaniyat', 'Родной язык и культура', 'Native language and culture'), ('adabiyot, maqom', 'литература, макомы', 'literature, maqom')),
           (('Davlat ramzlari', 'Государственные символы', 'State symbols'), ('bayroq, gerb, madhiya', 'флаг, герб, гимн', 'flag, emblem, anthem'))]),
    right=(('Amaliy mexanizmlar', 'Практические механизмы', 'Practical means'),
           [(('Ta\'lim tizimi', 'Система образования', 'Schools and universities'), ('tarix, ma\'naviyat, tarbiya', 'история, духовность, воспитание', 'history, values, upbringing')),
            (('Harbiy-vatanparvarlik', 'Военно-патриотическое', 'Military-patriotic'), ('musobaqalar, harbiy sinflar', 'соревнования, военные классы', 'contests, cadet classes')),
            (('Raqamli makon', 'Цифровое пространство', 'The digital space'), ('kontent, media-savodxonlik', 'контент, медиаграмотность', 'content, media literacy')),
            (('Ko\'ngillilik', 'Волонтёрство', 'Volunteering'), ('"Yashil makon", yordam', '«Яшил макон», помощь', 'Yashil Makon, helping others'))]),
    title=('Vatanparvarlik qanday tarbiyalanadi', 'Как воспитывается патриотизм', 'How patriotism is built'), src=S12)


# YOT lecture 11: the Jadid movement step by step (dates from the lecture's sources: Qosimov 2002, the 2019 history of Uzbekistan 1917-1991).
S11 = ('Manba: 11-ma\'ruza; B. Qosimov, 2002', 'Источник: лекция 11; Б. Касымов, 2002', 'Source: lecture 11; B. Qosimov, 2002')
Y11 = dict(
    rows=[(('1901', '1901', '1901'), ('Munavvarqori yangi usul maktabi', 'Новометодная школа Мунавваркари', 'Munavvar Qori\'s new-method school'),
           ('Toshkent', 'Ташкент', 'Tashkent'), 0),
          (('1906', '1906', '1906'), ('"Taraqqiy" va "Xurshid" gazetalari', 'Газеты «Тараккий» и «Хуршид»', 'The newspapers Taraqqiy and Khurshid'),
           ('birinchi milliy gazetalar', 'первые национальные газеты', 'the first national papers'), 1),
          (('1911-1913', '1911-1913', '1911-1913'), ('Avloniy darsliklari', 'Учебники Авлони', 'Avloni\'s textbooks'),
           ('"Birinchi muallim", "Turkiy guliston"', '«Первый учитель», «Тюркский гулистан»', 'First Teacher, Turkic Gulistan'), 0),
          (('1913', '1913', '1913'), ('"Samarqand" gazetasi, "Oyna" jurnali', 'Газета «Самарканд», журнал «Ойна»', 'Samarqand newspaper, Oyna journal'),
           ('Behbudiy', 'Бехбуди', 'Behbudi'), 1),
          (('1914', '1914', '1914'), ('"Padarkush" sahnada', '«Отцеубийца» на сцене', 'The Patricide on stage'),
           ('Samarqand, Toshkent', 'Самарканд, Ташкент', 'Samarkand, Tashkent'), 2),
          (('1914', '1914', '1914'), ('"Sadoi Turkiston", "Sadoi Farg\'ona"', '«Садои Туркистон», «Садои Фаргона»', 'Sadoi Turkiston, Sadoi Farg\'ona'),
           None, 1)],
    keys=[('maktab', 'школа', 'school'), ('matbuot', 'печать', 'press'), ('teatr', 'театр', 'theatre')],
    title=('Jadidlar: maktabdan teatrgacha', 'Джадиды: от школы до театра', 'The Jadids: from school to theatre'), src=S11)
Y11B = dict(
    rows=[(('27.11.1917', '27.11.1917', '27.11.1917'), ('Turkiston Muxtoriyati e\'lon qilindi', 'Провозглашена Туркестанская автономия', 'Turkestan Autonomy proclaimed'),
           ('Qo\'qon, o\'lka musulmonlari qurultoyi', 'Коканд, съезд мусульман края', 'Kokand, congress of the region\'s Muslims'), 0),
          (('02.1918', '02.1918', '02.1918'), ('Muxtoriyat qonga botirildi', 'Автономия потоплена в крови', 'The Autonomy crushed in blood'),
           ('bolsheviklar qo\'shini', 'войска большевиков', 'by Bolshevik troops'), 1),
          (('1920', '1920', '1920'), ('Xorazm va Buxoro xalq respublikalari', 'Хорезмская и Бухарская народные республики', 'Khorezm and Bukhara People\'s Republics'),
           ('jadidlar hukumat tarkibida', 'джадиды в правительствах', 'Jadids in the governments'), 0),
          (('1920-1930', '1920-1930', '1920-1930'), ('"Millatchilik" ayblovlari', 'Обвинения в «национализме»', 'Charges of "nationalism"'),
           ('ta\'qib va qamoqlar', 'преследования и аресты', 'persecution and arrests'), 1),
          (('1937-1938', '1937-1938', '1937-1938'), ('Katta qatag\'on', 'Большой террор', 'The Great Terror'),
           ('Fitrat, Cho\'lpon, Qodiriy, F. Xo\'jayev otildi', 'расстреляны Фитрат, Чулпан, Кадыри, Ф. Ходжаев',
            'Fitrat, Cho\'lpon, Qodiriy, F. Khojaev shot'), 1),
          (('1991-', '1991-', '1991-'), ('Mustaqillik: nomlar qaytdi', 'Независимость: имена вернулись', 'Independence: the names return'),
           ('asarlar qayta nashr etildi', 'труды переизданы', 'their works republished'), 2)],
    keys=[('davlatchilik', 'государственность', 'statehood'), ('qatag\'on', 'репрессии', 'repression'), ('xotira', 'память', 'memory')],
    title=('Ozodlik orzusi va qatag\'on', 'Мечта о свободе и репрессии', 'The dream of freedom and the repression'), src=S11)


# YOT lecture 10: the national heroes in time order (dates from Herodotus, Arrian, Polyaenus and the encyclopedias the lecture lists).
S10 = ('Manba: 10-ma\'ruza; Gerodot, Arrian', 'Источник: лекция 10; Геродот, Арриан', 'Source: lecture 10; Herodotus, Arrian')
Y10 = dict(
    rows=[(('mil. av. 530', 'ок. 530 до н. э.', 'c. 530 BC'), ('To\'maris', 'Томирис', 'Tomyris'),
           ('Kir II qo\'shinini yengdi', 'разбила войско Кира II', 'defeated the army of Cyrus II'), 0),
          (('mil. av. VI asr', 'VI в. до н. э.', '6th c. BC'), ('Shiroq', 'Ширак', 'Shirak'),
           ('Doro I qo\'shinini cho\'lga boshladi', 'завёл войско Дария I в пустыню', 'led the army of Darius I into the desert'), 0),
          (('mil. av. 329-328', '329-328 до н. э.', '329-328 BC'), ('Spitamen', 'Спитамен', 'Spitamenes'),
           ('Iskandarga qarshi qo\'zg\'olon', 'восстание против Александра', 'the rising against Alexander'), 0),
          (('1220-1231', '1220-1231', '1220-1231'), ('Jaloliddin Manguberdi', 'Джалаладдин Мангуберди', 'Jalal al-Din Manguberdi'),
           ('mo\'g\'ullarga qarshi 11 yil', '11 лет против монголов', '11 years against the Mongols'), 0),
          (('1370-1405', '1370-1405', '1370-1405'), ('Amir Temur', 'Амир Темур', 'Amir Temur'),
           ('markazlashgan davlat', 'централизованное государство', 'a centralised state'), 0),
          (('1441-1501', '1441-1501', '1441-1501'), ('Alisher Navoiy', 'Алишер Навои', 'Alisher Navoi'),
           ('turkiy til va ma\'rifat', 'тюркский язык и просвещение', 'the Turkic language and learning'), 1),
          (('1900-1938', '1900-1938', '1900-1938'), ('Jadidlar', 'Джадиды', 'The Jadids'),
           ('yangi usul maktablari, matbuot, teatr', 'новометодные школы, печать, театр', 'new-method schools, the press, theatre'), 1),
          (('1941-1945', '1941-1945', '1941-1945'), ('Shomahmudovlar oilasi', 'Семья Шамахмудовых', 'The Shomahmudov family'),
           ('14 yetim bolani asrab oldi', 'усыновили 14 сирот', 'took in 14 orphans'), 2)],
    keys=[('harbiy jasorat', 'воинская доблесть', 'courage in war'), ('ma\'rifat', 'просвещение', 'learning'),
          ('insoniylik', 'человечность', 'humanity')],
    title=('Milliy qahramonlar: davrlar bo\'yicha', 'Национальные герои по эпохам', 'National heroes through the ages'), src=S10)

Y10H = dict(
    centre=('Qahramonlik', 'Героизм', 'Heroism'),
    left=(('Yoshlarda nimani tarbiyalaydi', 'Что воспитывает в молодёжи', 'What it builds in the young'),
          [(('Vatanparvarlik', 'Патриотизм', 'Patriotism'), ('har sohada halol xizmat', 'честная служба в любом деле', 'honest service in any field')),
           (('Matonat', 'Стойкость', 'Steadfastness'), ('qiyinchilikda chekinmaslik', 'не отступать перед трудностями', 'not giving up in hardship')),
           (('Milliy g\'urur', 'Национальная гордость', 'National pride'), ('o\'zlikni anglash', 'осознание себя', 'knowing who you are')),
           (('Ilmga intilish', 'Стремление к знанию', 'Love of learning'), ('kuch - ilm va tafakkurda', 'сила — в знании и мысли', 'strength lies in knowledge'))]),
    right=(('Qanday yetkazish kerak', 'Как донести', 'How to pass it on'),
           [(('Kino va san\'at', 'Кино и искусство', 'Film and art'), ('badiiy va hujjatli filmlar', 'фильмы и сериалы', 'feature and documentary films')),
            (('Kitob va raqamli media', 'Книги и цифровые медиа', 'Books and digital media'), ('komiks, ilova, audio', 'комиксы, приложения, аудио', 'comics, apps, audio')),
            (('Interaktiv dars', 'Интерактивный урок', 'Interactive lessons'), ('bahs, keys-stadi', 'дискуссия, кейс-стади', 'debate, case studies')),
            (('Muzey va ziyorat', 'Музеи и поездки', 'Museums and visits'), ('tarixiy shaharlar', 'исторические города', 'historic cities')),
            (('Tinchlik qahramonlari', 'Герои мирного времени', 'Peacetime heroes'), ('shifokor, harbiy, olim, sportchi', 'врач, военный, учёный, спортсмен', 'doctors, soldiers, scientists, athletes'))]),
    title=('Qahramonlik saboqlari', 'Уроки героизма', 'The lessons of heroism'), src=('Manba: YOT 10-ma\'ruzasi', 'Источник: лекция 10', 'Source: lecture 10'))


# YOT lecture 9: places in world rankings as the lecture gives them (Doing Business from the 2018 decree it quotes; the others 2019-2020).
S9 = ('Manba: YOT 9-ma\'ruzasi', 'Источник: лекция 9', 'Source: lecture 9')
Y9R = dict(
    rows=[(('Biznes yuritish', 'Ведение бизнеса', 'Doing Business'), ('Jahon banki', 'Всемирный банк', 'World Bank'), 76, 190, 146),
          (('Korrupsiyani idrok etish', 'Восприятие коррупции', 'Corruption Perceptions'), ('Transparency International, 2019', 'Transparency International, 2019',
                                                                                              'Transparency International, 2019'), 153, 180, None),
          (('Huquq ustuvorligi', 'Верховенство права', 'Rule of Law'), ('World Justice Project, 2019', 'World Justice Project, 2019', 'World Justice Project, 2019'), 92, 126, None),
          (('Matbuot erkinligi', 'Свобода прессы', 'Press Freedom'), ('Chegarasiz reportyorlar', 'Репортёры без границ', 'Reporters Without Borders'), 156, 180, 160),
          (('Demokratiya indeksi', 'Индекс демократии', 'Democracy Index'), ('The Economist Intelligence Unit', 'The Economist Intelligence Unit',
                                                                             'The Economist Intelligence Unit'), 157, 165, None)],
    title=('O\'zbekiston xalqaro reytinglarda', 'Узбекистан в международных рейтингах', 'Uzbekistan in world rankings'),
    sub=('Chapda - eng yaxshi o\'rin; nuqta - O\'zbekiston (ma\'ruza vaqtidagi holat)', 'Слева — лучшее место; точка — Узбекистан (на время лекции)',
         'Left is the best place; the dot is Uzbekistan (when the lecture was written)'),
    src=S9)

Y9Q = dict(
    rows=[(('5.02.2018', '5.02.2018', '5.02.2018'), ('"Biznes yuritish" reytingi bo\'yicha qaror', 'Постановление о рейтинге Doing Business', 'Resolution on the Doing Business ranking'),
           ('maqsad: 2022 yilgacha birinchi 20 talik', 'цель: к 2022 году войти в первую двадцатку', 'aim: the top 20 by 2022'), 0),
          (('13.07.2018', '13.07.2018', '13.07.2018'), ('Yana bir "Biznes yuritish" qarori', 'Ещё одно постановление о Doing Business', 'A second Doing Business resolution'),
           ('Loyiha boshqaruvi agentligi reytinglarni o\'rganadi', 'Агентство управления проектами изучает рейтинги', 'the Project Management Agency studies the rankings'), 0),
          (('25.02.2019', '25.02.2019', '25.02.2019'), ('Xalqaro reyting va indekslar haqida qaror', 'Постановление о международных рейтингах и индексах', 'Resolution on world rankings and indices'),
           ('monitoring tizimi, "sirli mijoz", yagona portal', 'система мониторинга, «тайный клиент», единый портал', 'a monitoring system, "mystery shopper", one portal'), 1),
          (('8.10.2019', '8.10.2019', '8.10.2019'), ('Oliy ta\'limning 2030 yilgacha konsepsiyasi', 'Концепция высшего образования до 2030 года', 'Higher education concept to 2030'),
           ('10 OTM - dunyoning 1000 taligida', '10 вузов — в мировой тысяче', '10 universities in the world top 1,000'), 2),
          (('2.11.2019', '2.11.2019', '2.11.2019'), ('PQ-4502: huquqiy monitoring', 'ПП-4502: правовой мониторинг', 'PQ-4502: legal monitoring'), None, 1),
          (('19.05.2020', '19.05.2020', '19.05.2020'), ('Adliya organlari haqida farmon', 'Указ об органах юстиции', 'Decree on the justice bodies'),
           ('reytingga to\'siq huquqiy omillarni o\'rganish', 'изучать правовые помехи рейтингам', 'study the legal obstacles to the rankings'), 1)],
    keys=[('biznes', 'бизнес', 'business'), ('boshqaruv va huquq', 'управление и право', 'government and law'), ('ta\'lim', 'образование', 'education')],
    title=('Reytinglar bo\'yicha hujjatlar', 'Документы о рейтингах', 'The rankings documents'), src=S9)

Y9H = dict(
    centre=('Reytinglar', 'Рейтинги', 'Rankings'),
    left=(('Iqtisodiyot', 'Экономика', 'Economy'),
          [(('Global raqobatbardoshlik', 'Глобальная конкурентоспособность', 'Global Competitiveness'), ('Jahon iqtisodiy forumi', 'Всемирный экономический форум', 'World Economic Forum')),
           (('Biznes yuritish', 'Ведение бизнеса', 'Doing Business'), ('Jahon banki (2021 yilda to\'xtatilgan)', 'Всемирный банк (прекращён в 2021)', 'World Bank (stopped in 2021)')),
           (('Iqtisodiy erkinlik', 'Экономическая свобода', 'Economic Freedom'), ('Heritage Foundation', 'Heritage Foundation', 'Heritage Foundation')),
           (('Global innovatsiyalar', 'Глобальный индекс инноваций', 'Global Innovation'), ('Butunjahon intellektual mulk tashkiloti', 'ВОИС', 'WIPO')),
           (('Suveren kredit reytingi', 'Суверенный кредитный рейтинг', 'Sovereign credit rating'), ('S&P, Moody\'s, Fitch', 'S&P, Moody\'s, Fitch', 'S&P, Moody\'s, Fitch'))]),
    right=(('Jamiyat va boshqaruv', 'Общество и управление', 'Society and government'),
           [(('Inson taraqqiyoti', 'Человеческое развитие', 'Human Development'), ('BMT Taraqqiyot dasturi', 'ПРООН', 'UNDP')),
            (('Korrupsiyani idrok etish', 'Восприятие коррупции', 'Corruption Perceptions'), ('Transparency International', 'Transparency International', 'Transparency International')),
            (('Huquq ustuvorligi', 'Верховенство права', 'Rule of Law'), ('World Justice Project', 'World Justice Project', 'World Justice Project')),
            (('Matbuot erkinligi', 'Свобода прессы', 'Press Freedom'), ('Chegarasiz reportyorlar', 'Репортёры без границ', 'Reporters Without Borders')),
            (('Demokratiya indeksi', 'Индекс демократии', 'Democracy Index'), ('Economist Intelligence Unit', 'Economist Intelligence Unit', 'Economist Intelligence Unit'))]),
    title=('Qaysi reytinglar muhim', 'Какие рейтинги важны', 'Which rankings matter'),
    src=('Manba: YOT 9-ma\'ruzasi; tuzuvchilar - indekslarning o\'z saytlari', 'Источник: лекция 9; составители — сайты самих индексов',
         'Source: lecture 9; publishers from the indices\' own sites'))


# YOT lecture 8: Uzbekistan's road into the world community (the lecture's dates).
S8 = ('Manba: YOT 8-ma\'ruzasi', 'Источник: лекция 8', 'Source: lecture 8')
Y8 = dict(
    rows=[(('16.12.1991', '16.12.1991', '16.12.1991'), ('Turkiya mustaqillikni birinchi tan oldi', 'Турция первой признала независимость', 'Turkey is the first to recognise independence'),
           ('I. Karimov Turkiyaga tashrif buyuradi', 'визит И. Каримова в Турцию', 'I. Karimov visits Turkey'), 1),
          (('fevral 1992', 'февраль 1992', 'Feb 1992'), ('YeXHT a\'zosi', 'член ОБСЕ (СБСЕ)', 'joins the CSCE (OSCE)'), None, 2),
          (('2.03.1992', '2.03.1992', '2.03.1992'), ('BMT a\'zosi', 'член ООН', 'joins the UN'), ('jahon hamjamiyatining teng huquqli a\'zosi', 'равноправный член мирового сообщества',
                                                                                           'an equal member of the world community'), 0),
          (('1992', '1992', '1992'), ('Iqtisodiy hamkorlik tashkiloti (EKO)', 'Организация экономического сотрудничества (ЭКО)', 'Economic Cooperation Organization (ECO)'),
           ('Turkiya, Eron, Pokiston tuzgan', 'основана Турцией, Ираном, Пакистаном', 'founded by Turkey, Iran and Pakistan'), 1),
          (('27.09.1993', '27.09.1993', '27.09.1993'), ('BMT Bosh Assambleyasi, 48-sessiya', '48-я сессия Генассамблеи ООН', 'UN General Assembly, 48th session'),
           ('yadro qurolidan xoli Markaziy Osiyo g\'oyasi', 'идея зоны, свободной от ядерного оружия', 'the idea of a nuclear-free Central Asia'), 2),
          (('29.10.1993', '29.10.1993', '29.10.1993'), ('UNESCO a\'zosi', 'член ЮНЕСКО', 'joins UNESCO'), ('Ulug\'bek 600 yilligi dasturga kiritildi', '600-летие Улугбека в программе ЮНЕСКО',
                                                                                                       'Ulugbek\'s 600th anniversary on its programme'), 0),
          (('15.09.1995', '15.09.1995', '15.09.1995'), ('Toshkent kengash-seminari', 'Ташкентский семинар-совещание', 'Tashkent security seminar'),
           ('31 davlat, 6 xalqaro tashkilot', '31 государство, 6 организаций', '31 states, 6 organisations'), 2),
          (('21.06.1996', '21.06.1996', '21.06.1996'), ('Yevropa Ittifoqi bilan bitim (Florensiya)', 'Соглашение с Евросоюзом (Флоренция)', 'Agreement with the EU (Florence)'),
           ('1999 yil 1 iyuldan kuchda', 'в силе с 1 июля 1999 года', 'in force from 1 July 1999'), 1),
          (('15.09.1997', '15.09.1997', '15.09.1997'), ('"Markaziy Osiyo - yadrodan xoli zona"', '«Центральная Азия — зона без ядерного оружия»', '"Central Asia, a nuclear-free zone"'),
           ('56 davlat, 16 tashkilot', '56 государств, 16 организаций', '56 states, 16 organisations'), 2),
          (('15.06.2001', '15.06.2001', '15.06.2001'), ('Shanxay hamkorlik tashkiloti', 'Шанхайская организация сотрудничества', 'Shanghai Cooperation Organisation'),
           ('O\'zbekiston - asoschilardan biri', 'Узбекистан — один из основателей', 'Uzbekistan is a founder'), 1),
          (('18.10.2002', '18.10.2002', '18.10.2002'), ('BMT Bosh kotibi Kofi Annan tashrifi', 'визит Генсекретаря ООН Кофи Аннана', 'UN Secretary-General Kofi Annan visits'), None, 0),
          (('17.06.2004', '17.06.2004', '17.06.2004'), ('SHHT ning Toshkent sammiti', 'Ташкентский саммит ШОС', 'SCO summit in Tashkent'),
           ('Toshkentda Mintaqaviy aksilterror tuzilmasi', 'в Ташкенте — Региональная антитеррористическая структура', 'the Regional Anti-Terrorist Structure in Tashkent'), 2)],
    keys=[('BMT va UNESCO', 'ООН и ЮНЕСКО', 'UN and UNESCO'), ('hamkorlik', 'сотрудничество', 'cooperation'), ('xavfsizlik', 'безопасность', 'security')],
    title=('Jahon hamjamiyatiga yo\'l', 'Путь в мировое сообщество', 'The road into the world community'), src=S8)

Y8D = dict(
    bars=[(('Aloqa o\'rnatilgan davlatlar', 'Страны, с которыми установлены связи', 'Countries with ties'), 120),
          (('Xorijiy va xalqaro vakolatxonalar', 'Иностранные и международные представительства', 'Foreign and international missions'), 88),
          (('Toshkentdagi elchixonalar', 'Посольства в Ташкенте', 'Embassies in Tashkent'), 43),
          (('Chetdagi elchixona va konsulliklar', 'Посольства и консульства за рубежом', 'Embassies and consulates abroad'), 30)],
    total=(('Tan olinish natijasi (chetdagi vakolatxonalar - "30 dan ortiq")', 'Итог признания (за рубежом — «более 30»)', 'After recognition (abroad: "over 30")'), None),
    title=('Diplomatik aloqalar', 'Дипломатические связи', 'Diplomatic ties'), src=S8)

Y8Q = dict(
    bars=[(('Rossiya bilan', 'с Россией', 'with Russia'), 520), (('Eron bilan', 'с Ираном', 'with Iran'), 50),
          (('Qirg\'iziston bilan', 'с Кыргызстаном', 'with Kyrgyzstan'), 22), (('Tojikiston bilan', 'с Таджикистаном', 'with Tajikistan'), 15)],
    total=(('O\'zbekistondagi qo\'shma korxonalar (2000-2002); Rossiyada yana 250 ga yaqin', 'Совместные предприятия в Узбекистане (2000-2002); в России ещё около 250',
            'Joint ventures in Uzbekistan (2000-2002); about 250 more in Russia'), None),
    title=('Qo\'shnilar bilan qo\'shma korxonalar', 'Совместные предприятия с соседями', 'Joint ventures with neighbours'), src=S8)

Y8E = dict(
    bars=[(('Eron orqali, 1996', 'Через Иран, 1996', 'Via Iran, 1996'), 34),
          (('Eron orqali, 2001', 'Через Иран, 2001', 'Via Iran, 2001'), 487),
          (('Eron tranziti, 2001', 'Транзит Ирана, 2001', 'Iran\'s transit, 2001'), 750)],
    fmt=unit(' ming t', ' тыс. т', 'k t'),
    total=(('O\'zbek yuki Eron orqali va Eron yuki O\'zbekiston orqali', 'Узбекские грузы через Иран и иранские через Узбекистан', 'Uzbek cargo via Iran and Iranian cargo via Uzbekistan'), None),
    title=('Eron orqali tranzit', 'Транзит через Иран', 'Transit through Iran'), src=S8)


# YOT lecture 7: the anniversaries Uzbekistan marked, by year (the lecture's list).
Y7 = dict(
    rows=[(('1993', '1993', '1993'), ('Bahouddin Naqshband - 675 yil', 'Бахауддин Накшбанд — 675 лет', 'Bahauddin Naqshband, 675 years'), ('Buxoro', 'Бухара', 'Bukhara'), 1),
          (('1996', '1996', '1996'), ('Amir Temur - 660 yil', 'Амир Темур — 660 лет', 'Amir Temur, 660 years'),
           ('"Amir Temur yili"; UNESCO, 50 dan ortiq mamlakat', '«Год Амира Темура»; ЮНЕСКО, 50+ стран', '"Year of Amir Temur"; UNESCO, 50+ countries'), 0),
          (('1997', '1997', '1997'), ('Buxoro va Xiva - 2500 yil', 'Бухара и Хива — 2500 лет', 'Bukhara and Khiva, 2,500 years'), None, 2),
          (('1998', '1998', '1998'), ('Imom al-Buxoriy - 1225 yil (hijriy)', 'Имам аль-Бухари — 1225 лет (по хиджре)', 'Imam al-Bukhari, 1,225 years (hijri)'),
           ('Xartangda yodgorlik majmuasi', 'мемориальный комплекс в Хартанге', 'memorial complex at Khartang'), 1),
          (('1999', '1999', '1999'), ('Jaloliddin Manguberdi - 800 yil; "Alpomish" - 1000 yil', 'Джалалиддин Мангуберди — 800; «Алпамыш» — 1000',
                                      'Jalaluddin Manguberdi, 800; "Alpamysh", 1,000'), ('Urganch va Termizda majmualar', 'комплексы в Ургенче и Термезе',
                                                                                          'memorials in Urgench and Termez'), 0),
          (('2000', '2000', '2000'), ('al-Marg\'inoniy - 910; al-Moturidiy - 1130', 'аль-Маргинани — 910; аль-Матуриди — 1130', 'al-Marghinani, 910; al-Maturidi, 1,130'),
           ('Marg\'ilon va Samarqandda', 'в Маргилане и Самарканде', 'in Margilan and Samarkand'), 1),
          (('2002', '2002', '2002'), ('Termiz - 2500; Shahrisabz - 2700', 'Термез — 2500; Шахрисабз — 2700', 'Termez, 2,500; Shahrisabz, 2,700'),
           ('Termizda arxeologiya muzeyi', 'археологический музей в Термезе', 'an archaeology museum in Termez'), 2),
          (('2006', '2006', '2006'), ('Qarshi (Naxshab) - 2700 yil', 'Карши (Нахшаб) — 2700 лет', 'Karshi (Nakhshab), 2,700 years'), None, 2),
          (('2007', '2007', '2007'), ('Samarqand - 2750; Marg\'ilon - 2000', 'Самарканд — 2750; Маргилан — 2000', 'Samarkand, 2,750; Margilan, 2,000'), None, 2),
          (('2009', '2009', '2009'), ('Toshkent - 2200 yil', 'Ташкент — 2200 лет', 'Tashkent, 2,200 years'), None, 2)],
    keys=[('tarixiy shaxslar', 'исторические личности', 'historical figures'), ('allomalar', 'богословы и учёные', 'scholars'), ('shaharlar', 'города', 'cities')],
    title=('Yubileylar', 'Юбилеи', 'Anniversaries'),
    src=('Manba: YOT 7-ma\'ruzasi', 'Источник: лекция 7', 'Source: lecture 7'))

Y7M = dict(
    bars=[(('Arxeologiya yodgorliklari', 'Памятники археологии', 'Archaeological sites'), 2700),
          (('Me\'moriy obidalar', 'Памятники архитектуры', 'Architectural monuments'), 2500),
          (('Monumental san\'at asarlari', 'Произведения монументального искусства', 'Works of monumental art'), 1800)],
    total=(('Davlat muhofazasidagi yodgorliklar; 510 muzeyda 1,3 mln dan ortiq eksponat', 'Под охраной государства; в 510 музеях более 1,3 млн экспонатов',
            'Protected by the state; 510 museums hold over 1.3 million objects'), None),
    title=('Tarixiy meros muhofazada', 'Наследие под охраной', 'Heritage under protection'),
    src=('Manba: YOT 7-ma\'ruzasi', 'Источник: лекция 7', 'Source: lecture 7'))

Y7S = dict(
    bars=[(('Oltin', 'Золото', 'Gold'), 15), (('Kumush', 'Серебро', 'Silver'), 12), (('Bronza', 'Бронза', 'Bronze'), 24)],
    total=(('Pusan Osiyo o\'yinlari, 2002: 24 sport turi, 40 dan ortiq mamlakat orasida 5-o\'rin', 'Азиатские игры в Пусане, 2002: 24 вида, 5-е место из 40+ стран',
            'Busan Asian Games, 2002: 24 sports, 5th of over 40 countries'), None),
    title=('O\'zbekiston sportchilarining medallari', 'Медали спортсменов Узбекистана', 'Uzbekistan\'s medals'),
    src=('Manba: YOT 7-ma\'ruzasi', 'Источник: лекция 7', 'Source: lecture 7'))


# YOT lecture 5: the international documents on elections that the lecture names.
Y5H = dict(
    centre=('Xalqaro saylov\nstandartlari', 'Международные\nизбирательные\nстандарты', 'International\nelection\nstandards'),
    left=(('BMT hujjatlari', 'Документы ООН', 'UN documents'),
          [(('Inson huquqlari deklaratsiyasi', 'Всеобщая декларация прав', 'Universal Declaration'), ('1948, 21-modda', '1948, статья 21', '1948, Article 21')),
           (('Fuqarolik va siyosiy huquqlar pakti', 'Пакт о гражданских и политических правах', 'Covenant on Civil and Political Rights'),
            ('1966, 25-modda', '1966, статья 25', '1966, Article 25')),
           (('Irqiy kamsitishga qarshi konvensiya', 'Конвенция против расовой дискриминации', 'Convention on Racial Discrimination'),
            ('5-modda', 'статья 5', 'Article 5')),
           (('Xotin-qizlarning siyosiy huquqlari', 'О политических правах женщин', 'Political Rights of Women'),
            ('1952; O\'zbekiston 30.08.1997', '1952; Узбекистан — 30.08.1997', '1952; Uzbekistan joined 30 Aug 1997')),
           (('Ayollarni kamsitishga qarshi konvensiya', 'Конвенция против дискриминации женщин', 'Convention on Discrimination against Women'),
            ('1979, 7-modda; O\'zbekiston 06.05.1995', '1979, ст. 7; Узбекистан — 06.05.1995', '1979, Art. 7; Uzbekistan joined 6 May 1995'))]),
    right=(('Boshqa xalqaro hujjatlar', 'Другие документы', 'Other documents'),
           [(('Parlamentlararo ittifoq', 'Межпарламентский союз', 'Inter-Parliamentary Union'),
             ('erkin va adolatli saylov deklaratsiyasi, 1994', 'декларация о свободных выборах, 1994', 'declaration on free and fair elections, 1994')),
            (('YXHT Kopengagen hujjati', 'Копенгагенский документ ОБСЕ', 'OSCE Copenhagen Document'),
             ('1990: yetti tamoyil', '1990: семь принципов', '1990: seven principles')),
            (('Yangi Yevropa uchun Parij xartiyasi', 'Парижская хартия для новой Европы', 'Charter of Paris for a New Europe'),
             ('19-21 noyabr 1990', '19-21 ноября 1990', '19-21 November 1990')),
            (('Mintaqaviy konvensiyalar', 'Региональные конвенции', 'Regional conventions'),
             ('Yevropa 1950, Amerika 1969, Afrika', 'Европа 1950, Америка 1969, Африка', 'Europe 1950, Americas 1969, Africa')),
            (('MDH Kishinyov konvensiyasi', 'Кишинёвская конвенция СНГ', 'CIS Chisinau Convention'),
             ('7 oktyabr 2002', '7 октября 2002', '7 October 2002'))]),
    title=('Saylov huquqi qaysi hujjatlarga tayanadi', 'На какие документы опирается избирательное право', 'The documents behind the right to vote'),
    src=('Manba: YOT 5-ma\'ruzasi', 'Источник: лекция 5', 'Source: lecture 5'))

# YOT lecture 5: the election laws of independent Uzbekistan, by date (the lecture's dates).
Y5 = dict(
    rows=[(('18.11.1991', '18.11.1991', '18 Nov 1991'), ('Prezident saylovi to\'g\'risida qonun', 'Закон о выборах Президента', 'Law on the presidential election'),
           None, 0),
          (('08.12.1992', '08.12.1992', '8 Dec 1992'), ('Konstitutsiya', 'Конституция', 'The Constitution'),
           ('7, 32-modda: xalq - hokimiyat manbai; XXIII bob - saylov tizimi', 'ст. 7, 32: народ — источник власти; глава XXIII — выборы',
            'Art. 7, 32: the people are the source of power; Ch. XXIII, elections'), 1),
          (('28.12.1993', '28.12.1993', '28 Dec 1993'), ('Oliy Majlisga saylov to\'g\'risida qonun', 'Закон о выборах в Олий Мажлис', 'Law on elections to the Oliy Majlis'),
           None, 0),
          (('05.05.1994', '05.05.1994', '5 May 1994'), ('Mahalliy Kengashlarga saylov; saylov huquqi kafolatlari', 'Выборы в местные Кенгаши; гарантии прав',
                                                       'Local council elections; guarantees of voting rights'), ('ikki qonun', 'два закона', 'two laws'), 0),
          (('30.04.1998', '30.04.1998', '30 Apr 1998'), ('Markaziy saylov komissiyasi to\'g\'risida qonun', 'Закон о Центризбиркоме', 'Law on the Central Election Commission'),
           None, 0),
          (('29.08.2003', '29.08.2003', '29 Aug 2003'), ('Saylov qonunlari yangi tahrirda', 'Законы о выборах в новой редакции', 'Election laws rewritten'),
           ('ikki palatali parlament uchun; xotin-qizlar kvotasi', 'для двухпалатного парламента; квота для женщин', 'for a two-chamber parliament; a quota for women'), 1),
          (('30.04.2004', '30.04.2004', '30 Apr 2004'), ('Siyosiy partiyalarni moliyalashtirish', 'Финансирование политических партий', 'Financing of political parties'),
           ('saylovoldi tashviqoti uchun mablag\'', 'средства на предвыборную агитацию', 'money for election campaigns'), 0),
          (('19.11.2008', '19.11.2008', '19 Nov 2008'), ('Qonunchilik palatasi: 120 dan 150 o\'ringa', 'Законодательная палата: со 120 до 150 мест',
                                                        'Legislative Chamber: 120 to 150 seats'), ('tashabbuskor guruhlar nomzodi bekor', 'выдвижение от инициативных групп отменено',
                                                                                                  'no more candidates from voters\' groups'), 1),
          (('12.11.2010', '12.11.2010', '12 Nov 2010'), ('Demokratik islohotlar konsepsiyasi', 'Концепция демократических реформ', 'Concept of democratic reforms'),
           None, 0),
          (('19.12.2012', '19.12.2012', '19 Dec 2012'), ('Saylov qonunlariga o\'zgartishlar imzolandi', 'Подписаны поправки к законам о выборах',
                                                        'Amendments to the election laws signed'), ('saylov erkinligi kafolatlari', 'гарантии свободы выборов', 'guarantees of free elections'), 0)],
    keys=[('qonun', 'закон', 'law'), ('tizimni o\'zgartirgan qadam', 'шаг, изменивший систему', 'a step that changed the system')],
    title=('Saylov qonunchiligi qanday rivojlandi', 'Как развивалось избирательное право', 'How the election laws grew'),
    src=('Manba: YOT 5-ma\'ruzasi', 'Источник: лекция 5', 'Source: lecture 5'))

# YOT lecture 5: the Legislative Chamber's 150 seats after the 2008 law.
Y5B = dict(
    bars=[(('2003 qonuni bo\'yicha o\'rinlar', 'Мест по закону 2003 года', 'Seats under the 2003 law'), 120),
          (('2008 qonunidan keyin o\'rinlar', 'Мест после закона 2008 года', 'Seats after the 2008 law'), 150),
          (('  shundan: partiyalar, okruglarda', '  из них: партии, по округам', '  of them: parties, in districts'), 135),
          (('  shundan: Ekologik harakat', '  из них: Экологическое движение', '  of them: Ecological Movement'), 15)],
    total=(('Qonunchilik palatasi deputatlari', 'Депутаты Законодательной палаты', 'Members of the Legislative Chamber'), None),
    title=('Qonunchilik palatasining tarkibi', 'Состав Законодательной палаты', 'The Legislative Chamber'),
    src=('Manba: YOT 5-ma\'ruzasi (2008 yil 19 noyabr qonuni)', 'Источник: лекция 5 (закон от 19 ноября 2008)', 'Source: lecture 5 (law of 19 November 2008)'))


# YOT lecture 4: the administrative units (12 regions, the Republic of Karakalpakstan, Tashkent city). Borders: Natural Earth.
Y4M = dict(
    names={'UZ-QR': ('Qoraqalpog\'iston\nRespublikasi', 'Республика\nКаракалпакстан', 'Republic of\nKarakalpakstan'),
           'UZ-XO': ('Xorazm', 'Хорезм', 'Khorezm'), 'UZ-NW': ('Navoiy', 'Навои', 'Navoi'), 'UZ-BU': ('Buxoro', 'Бухара', 'Bukhara'),
           'UZ-SA': ('Samarqand', 'Самарканд', 'Samarkand'), 'UZ-QA': ('Qashqadaryo', 'Кашкадарья', 'Kashkadarya'),
           'UZ-SU': ('Surxondaryo', 'Сурхандарья', 'Surkhandarya'), 'UZ-JI': ('Jizzax', 'Джизак', 'Jizzakh'),
           'UZ-SI': ('Sirdaryo', 'Сырдарья', 'Syrdarya'), 'UZ-TO': ('Toshkent viloyati', 'Ташкентская обл.', 'Tashkent region'),
           'UZ-TK': ('Toshkent shahri', 'г. Ташкент', 'Tashkent city'), 'UZ-NG': ('Namangan', 'Наманган', 'Namangan'),
           'UZ-AN': ('Andijon', 'Андижан', 'Andijan'), 'UZ-FA': ('Farg\'ona', 'Фергана', 'Fergana')},
    off={'UZ-TK': (-40, -46), 'UZ-TO': (40, -62), 'UZ-SI': (44, 50), 'UZ-NG': (16, -30), 'UZ-AN': (30, 22), 'UZ-FA': (6, 40),
         'UZ-XO': (-30, 40)},
    small=('UZ-SI', 'UZ-NG', 'UZ-AN', 'UZ-FA', 'UZ-TK', 'UZ-XO', 'UZ-TO'),
    keys=[('viloyatlar', 'области', 'regions'), ('respublika', 'республика', 'republic'), ('poytaxt', 'столица', 'capital')],
    title=('O\'zbekistonning ma\'muriy-hududiy tuzilishi', 'Административно-территориальное деление', 'Uzbekistan\'s administrative units'),
    src=('Chegaralar: Natural Earth', 'Границы: Natural Earth', 'Borders: Natural Earth'))

# YOT lecture 4: the referendum and the presidential election of 29 December 1991 (the lecture's figures).
Y4R = dict(
    bars=[(('Ro\'yxatdagilardan qatnashdi', 'Явка (от списка)', 'Turnout (of the register)'), 94.1),
          (('Qatnashganlardan "Ha" dedi', 'Из голосовавших — «Да»', 'Of voters: "Yes"'), 98.2),
          (('Qatnashganlardan I. Karimovga', 'Из голосовавших — за И. Каримова', 'Of voters: for I. Karimov'), 86)],
    total=(('29 dekabr 1991, foiz', '29 декабря 1991, процентов', '29 December 1991, per cent'), None),
    fmt=lambda v, lang: (f'{v:g}' if lang == 'en' else f'{v:g}'.replace('.', ',')) + ' %',
    title=('Referendum va Prezident saylovi', 'Референдум и выборы Президента', 'The referendum and the presidential election'),
    src=('Manba: YOT 4-ma\'ruzasi (9 898 707 kishi qatnashdi)', 'Источник: лекция 4 (участвовали 9 898 707 человек)',
         'Source: lecture 4 (9,898,707 people took part)'))


# YOT lecture 3: the road to independence, 1989-1991, by the lecture's dates. Colour: 0 politics and law, 1 economy.
Y3 = dict(
    rows=[(('23.06.1989', '23.06.1989', '23 Jun 1989'), ('I. Karimov - Kompartiya MQ birinchi kotibi', 'И. Каримов — первый секретарь ЦК', 'I. Karimov leads the Party'),
           ('barqarorlik va millatlararo totuvlik - birinchi vazifa', 'стабильность и межнациональное согласие — первая задача',
            'stability and inter-ethnic peace come first'), 0),
          (('17.08.1989', '17.08.1989', '17 Aug 1989'), ('Tomorqa haqida qaror', 'Постановление о приусадебных участках', 'Decision on household plots'),
           ('qishloqdagi har bir oilaga o\'rtacha 25 sotix', 'в среднем 25 соток каждой сельской семье', 'about 25 sotkas for each rural family'), 1),
          (('21.10.1989', '21.10.1989', '21 Oct 1989'), ('Davlat tili haqida qonun', 'Закон о государственном языке', 'State Language Law'),
           ('o\'zbek tili - davlat tili', 'узбекский язык — государственный', 'Uzbek becomes the state language'), 0),
          (('25.11.1989', '25.11.1989', '25 Nov 1989'), ('Kompartiya MQ XVIII plenumi', 'XVIII пленум ЦК', 'The 18th Party plenum'),
           ('"siyosiy tizimni isloh qilish zarur"', '«нужно реформировать политическую систему»', '"the political system must be reformed"'), 0),
          (('24.03.1990', '24.03.1990', '24 Mar 1990'), ('Prezident lavozimi ta\'sis etildi', 'Учреждён пост Президента', 'The post of President is created'),
           ('SSSR respublikalari ichida birinchi', 'первым среди республик СССР', 'the first among the Soviet republics'), 0),
          (('20.06.1990', '20.06.1990', '20 Jun 1990'), ('Mustaqillik deklaratsiyasi', 'Декларация о независимости', 'Declaration of Independence'),
           ('12 bo\'lim; chegaralar daxlsiz', '12 разделов; границы неприкосновенны', '12 sections; the borders are inviolable'), 0),
          (('17.10.1990', '17.10.1990', '17 Oct 1990'), ('Bozor iqtisodiyotiga o\'tish tamoyillari', 'Принципы перехода к рынку', 'Principles of the move to a market'),
           ('umumxalq muhokamasiga e\'lon qilindi', 'вынесены на всенародное обсуждение', 'published for nationwide discussion'), 1),
          (('22.07.1991', '22.07.1991', '22 Jul 1991'), ('Ittifoq korxonalari respublikaga o\'tdi', 'Союзные предприятия — под юрисдикцию республики',
                                                         'Union enterprises pass to the republic'), None, 1),
          (('18.08.1991', '18.08.1991', '18 Aug 1991'), ('GKChP to\'ntarishga urindi', 'Попытка переворота ГКЧП', 'The GKChP coup attempt'),
           ('urinish barbod bo\'ldi', 'попытка провалилась', 'the attempt failed'), 0),
          (('21.08.1991', '21.08.1991', '21 Aug 1991'), ('GKChP qarorlari noqonuniy', 'Решения ГКЧП незаконны', 'GKChP decisions ruled illegal'),
           ('O\'zbekiston Prezidenti Farmoni', 'Указ Президента Узбекистана', 'by the President\'s decree'), 0),
          (('25.08.1991', '25.08.1991', '25 Aug 1991'), ('IIV va DXQ O\'zbekiston tasarrufida', 'МВД и КГБ — под юрисдикцию Узбекистана',
                                                         'Interior and KGB under Uzbekistan'), None, 0),
          (('28.08.1991', '28.08.1991', '28 Aug 1991'), ('Kompartiya KPSS bilan aloqani uzdi', 'Компартия порвала с КПСС', 'The Party breaks with the CPSU'), None, 0),
          (('31.08.1991', '31.08.1991', '31 Aug 1991'), ('Davlat mustaqilligi asoslari to\'g\'risida qonun', 'Закон об основах государственной независимости',
                                                         'Law on the Foundations of State Independence'),
           ('1 sentyabr - Mustaqillik kuni', '1 сентября — День независимости', '1 September becomes Independence Day'), 0)],
    keys=[('siyosat va qonun', 'политика и закон', 'politics and law'), ('iqtisodiyot', 'экономика', 'economy')],
    title=('Mustaqillik sari', 'Путь к независимости', 'The road to independence'),
    src=('Manba: YOT 3-ma\'ruzasi', 'Источник: лекция 3', 'Source: lecture 3'))

# YOT lecture 3: the extra money a family received under the 1990-1991 social protection measures (the lecture's figures).
Y3B = dict(
    bars=[(('3 kishilik oila', 'Семья из 3 человек', 'Family of 3'), 250), (('6 kishilik oila', 'Семья из 6 человек', 'Family of 6'), 400),
          (('9 kishilik oila', 'Семья из 9 человек', 'Family of 9'), 600)],
    total=(('Qo\'shimcha mablag\', so\'m (o\'rtacha, kamida)', 'Дополнительно, рублей (в среднем, не меньше)',
            'Extra money, roubles (average, at least)'), None),
    title=('Ijtimoiy himoya: oila qancha oldi', 'Соцзащита: сколько получала семья', 'Social protection: what a family got'),
    src=('Manba: YOT 3-ma\'ruzasi. Jami 16 mlrd so\'mdan ortiq ajratildi', 'Источник: лекция 3. Всего выделено свыше 16 млрд рублей',
         'Source: lecture 3. Over 16 billion roubles were set aside in all'))


# YOT lecture 1: the sciences the course draws on (the lecture's own list and what each gives it).
Y1 = dict(
    centre=('O\'zbekistonning\neng yangi tarixi', 'Новейшая история\nУзбекистана', 'The recent history\nof Uzbekistan'),
    left=(('Ijtimoiy-gumanitar fanlar', 'Социально-гуманитарные науки', 'Social sciences and humanities'),
          [(('Falsafa', 'Философия', 'Philosophy'), ('hayotning ma\'nosi, qonuniyatlar', 'смысл жизни, закономерности', 'meaning, general laws')),
           (('Politologiya', 'Политология', 'Political science'), ('davlat qurilishi, boshqaruv', 'государство, управление', 'the state, government')),
           (('Iqtisodiyot nazariyasi', 'Экономическая теория', 'Economics'), ('iqtisodiy hayot', 'экономическая жизнь', 'economic life')),
           (('Etnografiya', 'Этнография', 'Ethnography'), ('turmush tarzi, mentalitet', 'быт, менталитет', 'way of life, mindset')),
           (('O\'zbek tili va adabiyoti', 'Узбекский язык, литература', 'Uzbek language, literature'), ('til, adabiy meros', 'язык, литература', 'language, literature')),
           (('Dinshunoslik', 'Религиоведение', 'Religious studies'), ('e\'tiqodlar, ta\'limotlar', 'верования, учения', 'faiths, teachings'))]),
    right=(('Maxsus fanlar', 'Специальные науки', 'Special sciences'),
           [(('Tarixshunoslik', 'Историография', 'Historiography'), ('tarix qanday yozilgan', 'как писали историю', 'how history was written')),
            (('Manbashunoslik', 'Источниковедение', 'Source studies'), ('manbalarni tekshirish', 'проверка источников', 'testing the sources')),
            (('Arxeologiya', 'Археология', 'Archaeology'), ('moddiy manbalar', 'вещественные источники', 'material sources')),
            (('Arxivshunoslik', 'Архивоведение', 'Archival studies'), ('hujjatlar, arxivlar', 'документы, архивы', 'documents, archives'))]),
    title=('Fan qaysi fanlarga tayanadi', 'На какие науки опирается курс', 'Which sciences the course draws on'),
    src=('Manba: YOT 1-ma\'ruzasi', 'Источник: лекция 1 курса ИНУ', 'Source: New Uzbekistan lecture 1'))


# Lecture 11 (Globallashuv): the national register of immovable cultural heritage, Cabinet of Ministers resolution No. 846 of
# 4 October 2019: 8,208 objects (the four kinds add up to it).
G11 = dict(
    bars=[(('Arxeologiya yodgorliklari', 'Памятники археологии', 'Archaeological monuments'), 4748),
          (('Arxitektura yodgorliklari', 'Памятники архитектуры', 'Architectural monuments'), 2250),
          (('Monumental san\'at', 'Монументальное искусство', 'Monumental art'), 678),
          (('Diqqatga sazovor joylar', 'Достопримечательные места', 'Places of interest'), 532)],
    total=(('Jami', 'Всего', 'Total'), 8208),
    title=('Madaniy meros: milliy ro\'yxat (2019)', 'Культурное наследие: национальный список (2019)',
           'Cultural heritage: the national register (2019)'),
    src=('Manba: ma\'ruza; Vazirlar Mahkamasining 2019 yil 4 oktabrdagi 846-son qarori',
         'Источник: лекция; постановление Кабинета министров № 846 от 4 октября 2019 года',
         'Source: the lecture; Cabinet of Ministers resolution No. 846 of 4 October 2019'))


# Lecture 8 (YOT) and lecture 6 (Globallashuv): Uzbekistan–Russia trade turnover, billion US dollars: 2000 about 1.0, 2004 1.642,
# 2025 13.0 (lecture 6's list of the five largest partners). Three years far apart, so bars with year labels, not a time line.
G12 = dict(
    bars=[(('2000 yil', '2000 год', '2000'), 1.0), (('2004 yil', '2004 год', '2004'), 1.642), (('2025 yil', '2025 год', '2025'), 13.0)],
    total=(('Savdo aylanmasi, mlrd AQSh dollari', 'Товарооборот, млрд долларов США', 'Trade turnover, billion US dollars'), None),
    fmt=lambda v, lang: (f'{v:.1f}' if v != 1.642 else f'{v:.2f}').replace('.', ',' if lang != 'en' else '.'),
    title=('O\'zbekiston - Rossiya savdosi', 'Торговля Узбекистана и России', 'Uzbekistan–Russia trade'),
    src=('Manba: ma\'ruzalar (YOT 8-mavzu; Globallashuv 6-mavzu)', 'Источник: лекции (ИНУ, тема 8; Глобализация, тема 6)',
         'Source: the lectures (New Uzbekistan 8; Globalisation 6)'))


# Lecture 13 (Globallashuv), after the Centre for Economic Research and Reforms: Uzbekistan's trade with the Organization of Turkic
# States' members, billion US dollars: 2016 3.34, 2023 9.4.
G13 = dict(
    bars=[(('2016 yil', '2016 год', '2016'), 3.34), (('2023 yil', '2023 год', '2023'), 9.4)],
    total=(('O\'zbekistonning TDT davlatlari bilan savdosi, mlrd AQSh dollari', 'Торговля Узбекистана со странами ОТГ, млрд долларов США',
            'Uzbekistan\'s trade with the OTS states, billion US dollars'), None),
    fmt=lambda v, lang: f'{v:g}'.replace('.', ',' if lang != 'en' else '.'),
    title=('Turkiy davlatlar bilan savdo', 'Торговля с тюркскими государствами', 'Trade with the Turkic states'),
    src=('Manba: 13-ma\'ruza (Iqtisodiy tadqiqotlar va islohotlar markazi)', 'Источник: лекция 13 (Центр экономических исследований и реформ)',
         'Source: lecture 13 (Centre for Economic Research and Reforms)'))


def ranks(c, lang, path, W=1000, S=2):
    """Places in world rankings: for each index a track from first place (left) to last, a dot at the country's place, and a hollow
    dot with an arrow from an earlier place when the source gives one. Lower is better, so the track, not a bar, carries the value."""
    i = ('uz', 'ru', 'en').index(lang)
    rows = c['rows']; T, rh = 112, 92; H = T + len(rows) * rh + 50
    im = Image.new('RGB', (W * S, H * S), BG); d = ImageDraw.Draw(im)
    f = lambda w, px: ImageFont.truetype(FONT % w, px * S)
    ft, fn, fp, fv, fs = f('SemiBold', 30), f('SemiBold', 20), f('Regular', 17), f('SemiBold', 19), f('Regular', 17)
    d.text((40 * S, 24 * S), c['title'][i], font=ft, fill=INK)
    d.text((40 * S, 66 * S), c['sub'][i], font=fp, fill=INK2)
    place = {'uz': lambda r, t: f"{r}-o'rin / {t}", 'ru': lambda r, t: f'{r}-е место из {t}', 'en': lambda r, t: f'{r} of {t}'}[lang]
    was = {'uz': "oldin {}", 'ru': 'было {}', 'en': 'was {}'}[lang]
    x0, x1 = 40, W - 40
    for k, (nm, pub, r, tot, prev) in enumerate(rows):
        y = T + k * rh
        d.text((x0 * S, y * S), nm[i], font=fn, fill=INK)
        d.text(((x0 + d.textlength(nm[i], font=fn) / S + 10) * S, (y + 2) * S), pub[i], font=fp, fill=INK2)
        v = place(r, tot) + (f'  ({was.format(prev)})' if prev else '')
        d.text(((x1 - d.textlength(v, font=fv) / S) * S, y * S), v, font=fv, fill=INK)
        ty = y + 50; X = lambda q: x0 + (x1 - x0) * (q - 1) / (tot - 1)
        d.rounded_rectangle((x0 * S, (ty - 3) * S, x1 * S, (ty + 3) * S), 3 * S, fill=GRID)
        d.text((x0 * S, (ty + 9) * S), '1', font=fs, fill=INK2)
        d.text(((x1 - d.textlength(str(tot), font=fs) / S) * S, (ty + 9) * S), str(tot), font=fs, fill=INK2)
        if prev:
            px = X(prev); d.ellipse(((px - 8) * S, (ty - 8) * S, (px + 8) * S, (ty + 8) * S), outline=INK2, width=2 * S, fill=BG)
            a, b = (px + (10 if r > prev else -10)), X(r) + (-13 if r > prev else 13)
            if abs(b - a) > 6:
                d.line((a * S, ty * S, b * S, ty * S), fill=INK2, width=2 * S)
                sgn = 1 if b > a else -1
                d.polygon([(b * S, ty * S), ((b - sgn * 8) * S, (ty - 5) * S), ((b - sgn * 8) * S, (ty + 5) * S)], fill=INK2)
        cx = X(r); d.ellipse(((cx - 10) * S, (ty - 10) * S, (cx + 10) * S, (ty + 10) * S), fill=SERIES[0], outline=BG, width=2 * S)
    d.text((40 * S, (H - 32) * S), c['src'][i], font=fs, fill=INK2)
    im.resize((W, H), Image.LANCZOS).save(path, 'WEBP', quality=90, method=6)


def bars(c, lang, path, W=1000, H=480, S=2):
    i = ('uz', 'ru', 'en').index(lang)
    im = Image.new('RGB', (W * S, H * S), BG); d = ImageDraw.Draw(im)
    f = lambda w, px: ImageFont.truetype(FONT % w, px * S)
    ft, fl, fv, fs = f('SemiBold', 30), f('Medium', 22), f('SemiBold', 22), f('Regular', 18)
    num = lambda v: f'{v:,}'.replace(',', ' ' if lang != 'en' else ',')
    d.text((40 * S, 24 * S), c['title'][i], font=ft, fill=INK)
    if c.get('fmt'): num = lambda v: c['fmt'](v, lang)
    t = c['total'][0][i] + (f": {num(c['total'][1])}" if c['total'][1] else ''); d.text((40 * S, 70 * S), t, font=fl, fill=INK2)
    T, bh, gap = 128, 52, 18
    L = 40 + max(d.textlength(nm[i], font=fl) for nm, _ in c['bars']) / S + 24   # label column fits the longest label
    vmax = max(v for _, v in c['bars']); x0 = L * S
    x1 = min(W - 120, W - 40 - 12 - max(d.textlength(num(v), font=fv) for _, v in c['bars']) / S) * S   # the widest value still fits
    for r, (nm, v) in enumerate(c['bars']):              # one series: one hue, thin bars, value at the end
        y = (T + r * (bh + gap)) * S
        d.text((40 * S, y + (bh * S - 26 * S) / 2), nm[i], font=fl, fill=INK)
        xe = x0 + (x1 - x0) * v / vmax
        d.rounded_rectangle((x0, y, xe, y + bh * S), 4 * S, fill=SERIES[0]); d.rectangle((x0, y, x0 + 6 * S, y + bh * S), fill=SERIES[0])
        d.text((xe + 12 * S, y + (bh * S - 26 * S) / 2), num(v), font=fv, fill=INK)
    d.line((x0, T * S - 8 * S, x0, (T + len(c['bars']) * (bh + gap)) * S), fill=INK2, width=S)
    d.text((40 * S, (H - 32) * S), c['src'][i], font=fs, fill=INK2)
    im.resize((W, H), Image.LANCZOS).save(path, 'WEBP', quality=90, method=6)


if __name__ == '__main__':
    for g in ('uz', 'ru', 'en'):
        p = os.path.join(OUT, f'g11_meros_{g}.webp'); bars(G11, g, p); print(p)
        p = os.path.join(OUT, f'g12_savdo_{g}.webp'); bars(G12, g, p, H=410); print(p)
        p = os.path.join(OUT, f'g13_savdo_{g}.webp'); bars(G13, g, p, H=340); print(p)
        p = os.path.join(OUT, f'g14_soha_{g}.webp'); matrix(G14, g, p, H=720); print(p)
        p = os.path.join(OUT, f'g15_loyiha_{g}.webp'); bars(G15, g, p, H=410); print(p)
        p = os.path.join(OUT, f'y1_fanlar_{g}.webp'); hub(Y1, g, p); print(p)
        for part, rows, ttl in (('a', Y2['rows'][:6], ('qadimgi davr', 'древность', 'antiquity')),
                                ('b', Y2['rows'][6:], ('islom davri', 'исламская эпоха', 'the Islamic era'))):
            c = dict(Y2, rows=rows, title=tuple(t + ': ' + u for t, u in zip(Y2['title'], ttl)))
            p = os.path.join(OUT, f'y2_davr{part}_{g}.webp'); ladder(c, g, p); print(p)
        for part, rows in (('a', Y3['rows'][:7]), ('b', Y3['rows'][7:])):
            c = dict(Y3, rows=rows, title=tuple(t + (' (1989-1990)' if part == 'a' else ' (1991)') for t in Y3['title']))
            p = os.path.join(OUT, f'y3_yol{part}_{g}.webp'); ladder(c, g, p); print(p)
        p = os.path.join(OUT, f'y3_himoya_{g}.webp'); bars(Y3B, g, p, H=400); print(p)
        p = os.path.join(OUT, f'y4_xarita_{g}.webp'); regions_map(Y4M, g, p); print(p)
        p = os.path.join(OUT, f'y4_referendum_{g}.webp'); bars(Y4R, g, p, H=400); print(p)
        p = os.path.join(OUT, f'y5_hujjat_{g}.webp'); hub(Y5H, g, p, H=560); print(p)
        p = os.path.join(OUT, f'y5_qonuna_{g}.webp'); ladder(dict(Y5, rows=Y5['rows'][:5]), g, p); print(p)
        p = os.path.join(OUT, f'y5_qonunb_{g}.webp'); ladder(dict(Y5, rows=Y5['rows'][5:]), g, p); print(p)
        p = os.path.join(OUT, f'y5_palata_{g}.webp'); bars(Y5B, g, p, H=470); print(p)
        p = os.path.join(OUT, f'y6_xususiy_{g}.webp'); bars(Y6P, g, p, H=470); print(p)
        p = os.path.join(OUT, f'y6_biznes_{g}.webp'); bars(Y6B, g, p, H=400); print(p)
        p = os.path.join(OUT, f'y6_qishloq_{g}.webp'); bars(Y6Q, g, p, H=400); print(p)
        p = os.path.join(OUT, f'y6_don_{g}.webp'); bars(Y6D, g, p, H=470); print(p)
        p = os.path.join(OUT, f'y6_avto_{g}.webp'); bars(Y6A, g, p, H=540); print(p)
        p = os.path.join(OUT, f'y7_yubiley_a_{g}.webp'); ladder(dict(Y7, rows=Y7['rows'][:5]), g, p); print(p)
        p = os.path.join(OUT, f'y7_yubiley_b_{g}.webp'); ladder(dict(Y7, rows=Y7['rows'][5:]), g, p); print(p)
        p = os.path.join(OUT, f'y7_meros_{g}.webp'); bars(Y7M, g, p, H=400); print(p)
        p = os.path.join(OUT, f'y7_sport_{g}.webp'); bars(Y7S, g, p, H=400); print(p)
        p = os.path.join(OUT, f'y8_yol_a_{g}.webp'); ladder(dict(Y8, rows=Y8['rows'][:6]), g, p); print(p)
        p = os.path.join(OUT, f'y8_yol_b_{g}.webp'); ladder(dict(Y8, rows=Y8['rows'][6:]), g, p); print(p)
        p = os.path.join(OUT, f'y8_diplomat_{g}.webp'); bars(Y8D, g, p, H=470); print(p)
        p = os.path.join(OUT, f'y8_qoshma_{g}.webp'); bars(Y8Q, g, p, H=470); print(p)
        p = os.path.join(OUT, f'y8_eron_{g}.webp'); bars(Y8E, g, p, H=400); print(p)
        p = os.path.join(OUT, f'y9_reyting_{g}.webp'); ranks(Y9R, g, p); print(p)
        p = os.path.join(OUT, f'y9_qaror_{g}.webp'); ladder(Y9Q, g, p); print(p)
        p = os.path.join(OUT, f'y9_indeks_{g}.webp'); hub(Y9H, g, p, H=600); print(p)
        p = os.path.join(OUT, f'y10_davr_{g}.webp'); ladder(Y10, g, p); print(p)
        p = os.path.join(OUT, f'y10_saboq_{g}.webp'); hub(Y10H, g, p, H=540); print(p)
        p = os.path.join(OUT, f'y11_maktab_{g}.webp'); ladder(Y11, g, p); print(p)
        p = os.path.join(OUT, f'y11_ozodlik_{g}.webp'); ladder(Y11B, g, p); print(p)
        p = os.path.join(OUT, f'y12_huquq_{g}.webp'); ladder(Y12, g, p); print(p)
        p = os.path.join(OUT, f'y12_tarbiya_{g}.webp'); hub(Y12H, g, p, H=520); print(p)
    for g in ('uz', 'ru', 'en'):
        p = os.path.join(OUT, f'g10_azo_{g}.webp'); matrix(G10, g, p); print(p)
    for g in ('uz', 'ru', 'en'):
        p = os.path.join(OUT, f'g8_savdo_{g}.webp'); line_chart(G8, g, p); print(p)
        p = os.path.join(OUT, f'g9_bosqich_{g}.webp'); timeline(G9, g, p); print(p)
