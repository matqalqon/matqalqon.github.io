# The long theory of the History topics, one file per topic (glob1.py, yot3.py, ...): enough for an 80-minute class
# (owner, 2026-12-28). Each file has TH = [(title, text), ...], both (uz, ru, en). In a text, a line break starts a new
# paragraph and a line that starts with "• " is a list item. Sources: the owner's lectures (GLOBAL_MAV 1-15, YO'T maruza matni
# 1-12) and the owner's presentations (1-5_mavzu_GLOB.pptx). Anything beyond them is marked "Ma'ruzadan tashqari" and
# anything the teacher should check is marked "O'qituvchi tekshirsin".
import importlib


def load(tid):
    """The long theory of topic tid, or None if it has none yet."""
    try:
        return importlib.import_module('content.history.th.' + tid).TH
    except ModuleNotFoundError:
        return None
