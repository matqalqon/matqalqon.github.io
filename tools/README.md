# tools/ — assets made by hand

`history/geo.py` makes `content/history/geo.json` (the History maps) from Natural Earth files; run once, the output is committed.
`history/charts.py` draws the charts of the History theory slides (`app/history/theory_img/g8_savdo_uz.webp` and the rest, one per language) from the lectures' figures with Pillow and the Inter font; run it after changing a figure, the output is committed.
`history/era.py` makes `content/history/geo_era.json` (the borders of past years) from CShapes 2.0 (`cshapes_2_gw.topojson` from the R package `cshapes`); run once, the output is committed.
`history/iso2.py` makes `content/history/iso2.json` (the two-letter ISO code of every country on the maps, for their labels) with `pycountry`; run once after `geo.json` changes, the output is committed.

`history/tashkent.py` makes `app/history/models/tashkent.js` (the real Tashkent of topic yot.5): a Sentinel-2 image read from the public
COGs on AWS, and the buildings and streets of Overture Maps, which the user downloads first as parquet files (bbox 69.13–69.42 E,
41.20–41.42 N; any Overture reader, e.g. pyarrow on `s3://overturemaps-us-west-2/release/<release>/theme=buildings/type=building/`
and `theme=transportation/type=segment/`). Run once, the output is committed; credits in `app/history/models/LICENSE.md`.

`icon/` the app icon: `icon.svg` and its PNG sizes. The Android launcher icons in `android/app/src/main/res/mipmap-*/` come from these.
