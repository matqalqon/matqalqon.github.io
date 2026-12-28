# app/history/theory_img/

Pictures beside the History theory slides (*Nazariya*), one WebP each (quality 86, at most 1200 px). A theory block names one with `IMG(k, cap)` (`content/history/base.py`); the build copies this folder to `dist/hist/th/` (and the Android copy to `www/hist/th/`) and reads each picture's size from its WebP header, so the page reserves the right space before it loads. A click on a picture opens it full screen.

**Source:** the owner's teacher's own lecture presentations (`1_mavzu_GLOB.pptx` … `5_mavzu_GLOB.pptx`), used at the owner's request (2026-12-28: "use the pptx photos, they are my teacher's pptx files"). Every caption begins *O'qituvchi taqdimotidan* ("from the teacher's presentation"). The presentations do not name where their photos and infographics come from, so the teacher should check them before the pages go beyond the class. Decorative cut-outs of presenter figures were left out.

| File | Picture | Topic |
|---|---|---|
| `g1_konsul` | table of embassies and consulates | Globallashuv 1 |
| `g_globus` | a globe | Globallashuv 2, 4 |
| `g3_bosqich` | table of the waves of globalisation | Globallashuv 3 |
| `g3_tashrif`, `g3_sammit` | infographics: visits to the EU 1993–2013, summits 1992–2010 | Globallashuv 3 |
| `g3_barroso`, `g3_imzo`, `g3_xitoy` | photos: a meeting at the European Commission, a signing, a meeting with China's leader | Globallashuv 3 |
| `g3_import`, `g3_eksport`, `g3_2026` | infographics: EU trade in 2024, Uzbekistan and the EU in 2026 | Globallashuv 3 |
| `g3_dipl1`, `g3_dipl2` | tables of diplomatic relations in Asia | Globallashuv 3 |
| `g5_yi` | the flag of the European Union | Globallashuv 5 |
| `g5_press` | an official press conference | Globallashuv 5 |
| `g5_sammit` | the first EU–Central Asia summit, Samarkand, April 2025 | Globallashuv 5 |

**Charts, one file per language** (`<key>_uz.webp`, `_ru`, `_en`; `IMG(k, cap, per_lang=True)`): drawn by `tools/history/charts.py` from the figures in the lectures (and, for `g10_azo`, the organisations' official member lists), with Pillow and the Inter font, 1000 px wide. The page shows them across the slide with the text under them. Run `python3 tools/history/charts.py` after changing a figure; the output is committed.

| File | Chart | Topic |
|---|---|---|
| `g8_savdo` | trade with the four Central Asian neighbours, 2015–2024 (lines) | Globallashuv 8 |
| `g9_bosqich` | the stages of regional cooperation in three counts (timeline) | Globallashuv 9 |
| `g10_azo` | who belongs to which organisation, 2025 (table of marks) | Globallashuv 10 |
| `g11_meros` | the national register of cultural heritage, 2019, by kind (bars) | Globallashuv 11 |
| `g12_savdo` | Uzbekistan–Russia trade, 2000, 2004, 2025 (bars) | Globallashuv 12 |
| `g13_savdo` | trade with the OTS states, 2016 and 2023 (bars) | Globallashuv 13 |
| `g14_soha` | what each OTS economy brings (table of marks) | Globallashuv 14 |
| `g15_loyiha` | the length of three Uzbek–Afghan projects (bars) | Globallashuv 15 |
