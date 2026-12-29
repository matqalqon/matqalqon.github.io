"""The Cybersecurity course (dist/security.html): modules of lessons, each lesson one 80-minute class (content/it/base.py).
Beginner lessons first (what we protect, passwords, people), then intermediate (cryptography, networks), then upper-intermediate
(web applications, AI systems, post-quantum and incident response), each a little harder than the one before (owner, 2026-12-29).
Built on current practice: NIST CSF 2.0 (2024), passkeys, AI-era phishing and deepfakes, OWASP Top 10:2025, OWASP LLM Top 10 2025,
FIPS 203/204/205 (2024) and NIST SP 800-61r3 (2025); the law of Uzbekistan ZRU-764 (2022). No official TATU syllabus was found
online: the teacher should map the lessons onto the faculty's own programme."""
from content.it.sec1 import S1, S2, S3, S4, S5, S1600, S5660, CSF, ZRU
from content.it.sec2 import S6, S7, S8, S9

ID = 'sec'
TITLE = ('Kiberxavfsizlik', 'Кибербезопасность', 'Cybersecurity')
SHORT = ('kiberxavfsizlik', 'кибербезопасность', 'cybersecurity')
MODS = [dict(t=("Asoslar", 'Основы', 'The basics'), c='#2f9e62', lessons=[S1, S2, S3]),
        dict(t=("Kriptografiya", 'Криптография', 'Cryptography'), c='#e3a22b', lessons=[S4, S5]),
        dict(t=("Tarmoq va veb-ilovalar", 'Сеть и веб-приложения', 'Networks and web apps'), c='#7fa6ea', lessons=[S6, S7]),
        dict(t=("AI davri va kelajak", 'Эпоха ИИ и будущее', 'The AI era and what comes next'), c='#d9473f', lessons=[S8, S9])]
SRC = [S1600, S5660, CSF, ZRU]
