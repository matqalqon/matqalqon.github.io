"""The System architecture course (dist/arch.html), rebuilt on 2026-12-29 at the owner's request: the topic plan of the interactive course
"System Design" (designed-to-scale.vercel.app, 9 chapters; only the order of topics is taken, no text), every fact checked against
MIT OpenCourseWare (6.033 Computer System Engineering, Spring 2018, CC BY-NC-SA 4.0) and the other sources each lesson names.
Each lesson is one 80-minute class (content/it/base.py); levels rise gently from beginner. Chapters 1-2 are written (sd1.py,
sd2.py) and the first six lessons of chapter 3 (sd3.py: SQL and NoSQL, indexes, storage engines, from MIT 6.830; sd4.py:
replication, sharding, consistent hashing). The rest of chapter 3 and chapters 4-9 (communication, reliability, architecture,
security, shipping, whole systems) follow."""
from content.it.sd1 import D1, D2, D3, D4, C033, DTS
from content.it.sd2 import D5, D6, D7, D8
from content.it.sd3 import D9, D10, D11
from content.it.sd4 import D12, D13, D14

ID = 'arch'
TITLE = ('Tizim arxitekturasi', 'Системная архитектура', 'System architecture')
SHORT = ('tizim arxitekturasi', 'системная архитектура', 'system architecture')
MODS = [dict(t=("Asoslar", 'Основы', 'Foundations'), c='#e3a22b', lessons=[D1, D2, D3]),
        dict(t=("Kengayish", 'Масштабирование', 'Scaling'), c='#7fa6ea', lessons=[D4, D5, D6, D7, D8]),
        dict(t=("Ma'lumot va saqlash", 'Данные и хранение', 'Data and storage'), c='#b48ae8', lessons=[D9, D10, D11, D12, D13, D14])]
SRC = [C033, DTS]
