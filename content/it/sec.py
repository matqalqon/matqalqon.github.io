"""The Cybersecurity course (dist/security.html), rebuilt in December 2026 on the newest free MIT course: MIT 6.566 Computer
Systems Security, Spring 2026 (N. Zeldovich and staff; lecture notes, schedule and readings at
https://css.csail.mit.edu/6.5660/2026/), with its two April 2026 guest lectures (Russ Cox on open-source supply-chain security,
Anish Athalye on AI agent security). It replaces the 6.858 Fall 2014 version, which the owner found too old. Each lesson names
the lecture it follows (content/it/sec26a.py … sec26d.py); texts are our shortened adaptation in three languages. Step 1 of
every lesson shows only the start, and each later step adds at most two new parts (tests/check_it.py). Levels rise gently:
beginner (lessons 1-3), intermediate (4-11), upper-intermediate (12-16)."""
from content.it.sec26a import S1, S2, S3, S4, C566
from content.it.sec26b import S5, S6, S7, S8
from content.it.sec26c import S9, S10, S11, SUPPLY
from content.it.sec26d import S12, S13, S14, S15, S16, AI_LEC

ID = 'sec'
TITLE = ('Kiberxavfsizlik', 'Кибербезопасность', 'Cybersecurity')
SHORT = ('kiberxavfsizlik', 'кибербезопасность', 'cybersecurity')
MODS = [dict(t=("Asoslar va yakkalash", 'Основы и изоляция', 'Basics and isolation'), c='#2f9e62', lessons=[S1, S2, S3, S4]),
        dict(t=("Xavfsizlik arxitekturasi", 'Архитектура безопасности', 'Security architecture'), c='#e3a22b', lessons=[S5, S6, S7, S8]),
        dict(t=("Dastur xavfsizligi", 'Безопасность программ', 'Software security'), c='#7fa6ea', lessons=[S9, S10, S11]),
        dict(t=("Tarmoq va kriptografiya", 'Сеть и криптография', 'Network and cryptography'), c='#8e6fd8', lessons=[S12, S13, S14, S15]),
        dict(t=("AI davri", 'Эпоха ИИ', 'The AI era'), c='#c2417a', lessons=[S16])]
SRC = [C566, SUPPLY, AI_LEC]
