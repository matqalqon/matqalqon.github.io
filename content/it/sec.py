"""The Cybersecurity course (dist/security.html), rebuilt from MIT OpenCourseWare 6.858 Computer Systems Security, Fall 2014
(lecture notes, CC BY-NC-SA 4.0, https://ocw.mit.edu/courses/6-858-computer-systems-security-fall-2014/): each lesson names the
lecture it follows (content/it/sec_mit1.py, sec_mit2.py, sec_mit3.py). Texts are our shortened adaptation in three languages,
shared under the same licence; numbers that date from 2014 are marked as the lecture's. The last lesson (AI systems,
content/it/sec_ai.py) has no 6.858 lecture and is sourced from OWASP LLM Top 10 2025 instead. Levels rise gently: beginner
(lessons 1-2), intermediate (3-8), upper-intermediate (9-12)."""
from content.it.sec_mit1 import S1, S2, S3, C858
from content.it.sec_mit2 import S4, S5, S6, S7
from content.it.sec_mit3 import S8, S9, S10, S11
from content.it.sec_ai import S12, OWL

ID = 'sec'
TITLE = ('Kiberxavfsizlik', 'Кибербезопасность', 'Cybersecurity')
SHORT = ('kiberxavfsizlik', 'кибербезопасность', 'cybersecurity')
MODS = [dict(t=("Asoslar va dastur xatolari", 'Основы и ошибки программ', 'Basics and program bugs'), c='#2f9e62', lessons=[S1, S2, S3]),
        dict(t=("Yakkalash", 'Изоляция', 'Isolation'), c='#e3a22b', lessons=[S4, S5]),
        dict(t=("Veb", 'Веб', 'The web'), c='#7fa6ea', lessons=[S6, S7]),
        dict(t=("Tarmoq va kriptografiya", 'Сеть и криптография', 'Network and cryptography'), c='#8e6fd8', lessons=[S8, S9]),
        dict(t=("Odamlar va sizishlar", 'Люди и утечки', 'People and leaks'), c='#d9473f', lessons=[S10, S11]),
        dict(t=("AI davri", 'Эпоха ИИ', 'The AI era'), c='#c2417a', lessons=[S12])]
SRC = [C858, OWL]
