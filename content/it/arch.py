"""The System architecture course (dist/arch.html): modules of lessons, each lesson one 80-minute class (content/it/base.py).
Beginner lessons first, then intermediate, then upper-intermediate, each a little harder than the one before (owner, 2026-12-29)."""
from content.it.arch1 import A1, A2, A3, A4, S6004, S1800
try:
    from content.it.arch2 import A5, A6, A7, A8
except ImportError:
    A5 = A6 = A7 = A8 = None

ID = 'arch'
TITLE = ('Tizim arxitekturasi', 'Архитектура систем', 'System architecture')
SHORT = ('arxitektura', 'архитектура', 'architecture')
MODS = [dict(t=("Kompyuter ichida", 'Внутри компьютера', 'Inside the computer'), c='#e3a22b', lessons=[A1, A2, A3]),
        dict(t=("Operatsion tizim", 'Операционная система', 'The operating system'), c='#7fa6ea', lessons=[A4])]
if A5:
    MODS += [dict(t=("Tarmoq va veb", 'Сеть и веб', 'Networks and the web'), c='#2f9e62', lessons=[A5, A6]),
             dict(t=("Masshtab va ishonchlilik", 'Масштаб и надёжность', 'Scale and reliability'), c='#d9473f', lessons=[A7, A8])]
SRC = [S6004, S1800]
