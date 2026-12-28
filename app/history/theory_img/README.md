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
| `y1_fanlar` | which sciences the course draws on (hub) | YOT 1 |
| `y2_davra`, `y2_davrb` | the stages of statehood and their ideas (timeline, two parts) | YOT 2 |
| `y3_yola`, `y3_yolb` | the road to independence (timeline, two parts) | YOT 3 |
| `y3_himoya` | social protection: what a family got (bars) | YOT 3 |
| `y4_referendum` | the 1991 referendum and presidential election (bars) | YOT 4 |
| `y4_xarita` | Uzbekistan's administrative units (map of regions) | YOT 4 |
| `y5_hujjat` | the documents behind the right to vote (hub) | YOT 5 |
| `y5_qonuna`, `y5_qonunb` | how the election laws grew (timeline, two parts) | YOT 5 |
| `y5_palata` | the Legislative Chamber (bars) | YOT 5 |
| `y6_xususiy`, `y6_biznes`, `y6_qishloq`, `y6_don`, `y6_avto` | privatisation, small business, farm output, grain, car making (bars) | YOT 6 |
| `y7_yubiley_a`, `y7_yubiley_b` | the anniversaries (timeline, two parts) | YOT 7 |
| `y7_meros`, `y7_sport` | heritage under protection; Uzbekistan's Olympic medals (bars) | YOT 7 |
| `y8_yol_a`, `y8_yol_b` | the road into the world community (timeline, two parts) | YOT 8 |
| `y8_diplomat`, `y8_qoshma`, `y8_eron` | diplomatic ties; joint ventures with neighbours; transit through Iran (bars) | YOT 8 |
| `y9_reyting` | Uzbekistan's places in five world rankings (rank tracks: the place out of N, first place on the left) | YOT 9 |
| `y9_qaror`, `y9_indeks` | the rankings documents (timeline); which rankings matter (hub) | YOT 9 |
| `y10_davr`, `y10_saboq` | the national heroes through the ages (timeline); the lessons of heroism (hub) | YOT 10 |
| `y11_maktab`, `y11_ozodlik` | the Jadids from school to theatre; the dream of freedom and the repression (timelines) | YOT 11 |
| `y12_huquq`, `y12_tarbiya` | the legal base of youth policy (timeline); how patriotism is built (hub) | YOT 12 |

YOT 8 also shows `g12_savdo`, and YOT 11 shows `y10_jadid`.

**Portraits for YOT 10 and 11** (`y10_tomyris`, `y10_shirak`, `y10_spitamen`, `y10_jalal`, `y10_temur`, `y10_navoi`, `y10_jadid`, `y10_family`): the same pictures as the yot10 gallery (`app/history/models/p_*.js`), saved here as WebP so the theory slides can show them. Their sources and licences are listed in `app/history/models/LICENSE.md`: two are public domain (the *Chingiznama* page and the Navoi portrait), the rest were sent by the teacher and their authors are not known.
