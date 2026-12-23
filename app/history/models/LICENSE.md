# Licences of the History scenes' models and data

Every file here is `window.MQHM["<name>"] = "<base64>"`, loaded by `app/history/hist_stage.js` (`model()`, `rawData()`).
The 3D models come from Sketchfab under **Creative Commons Attribution 4.0** (CC BY 4.0, https://creativecommons.org/licenses/by/4.0/).
They were compressed (gltf-transform: meshopt, WebP textures, simplified) and some parts are hidden or posed in the scene; nothing else was changed.
The soldier and the horse of the battles are baked into animation frames in the browser; the battle adds the weapons, shields, saddle cloth and the side's colours to them.

| File | Model | Author | Source |
|---|---|---|---|
| classroom.js | American School Classroom Interior High-Poly | Dhruv Pachariya | https://sketchfab.com/3d-models/american-school-classroom-interior-high-poly-a40b1d2db84d4842bdfe6954ac16cba6 |
| eric.js | Eric Rigged 001 | Renderpeople | https://sketchfab.com/3d-models/eric-rigged-001-rigged-3d-business-man-a46bc9f67aaa415bb4f3241eef900e7f |
| claudia.js | Claudia Rigged 002 | Renderpeople | https://sketchfab.com/3d-models/claudia-rigged-002-3d-rigged-business-women-c659bd0accab47c6bbe390cf822a2b92 |
| curtains.js | Curtains | CommunicationNode (Starven38) | https://sketchfab.com/3d-models/curtains-e5b01c717dbd4244b861168eddd67375 |
| desk.js | Office Desk 140x60 | AleixoAlonso | https://sketchfab.com/3d-models/office-desk-140x60-9262f311271c4c4390341e526d3fe103 |
| oliymajlis.js | Oliy Majlis Binosi. | Nurali | https://sketchfab.com/3d-models/oliy-majlis-binosi-8b363859698c4ff99629506d3cff7289 |
| tvtower.js | Tashkent TV Tower | Q.SARDOR | https://sketchfab.com/3d-models/tashkent-tv-tower-9cd52aa5c2914733ac748a80873e037f |
| soldier.js | Lowpolymodelsoldier@walking In Place | Creative Mango | https://sketchfab.com/3d-models/lowpolymodelsoldierwalking-in-place-68e372d61fdf4db3931a77bea2565015 |
| horse.js | Toon Horse with Saddle (Rigged, Animated) | flairetic | https://sketchfab.com/3d-models/toon-horse-with-saddle-rigged-animated-db8fe38f93cb48e7a5c9df446a105f7a |
| tree.js | Petiolate oak tree | Georgeous | https://sketchfab.com/3d-models/petiolate-oak-tree-748ebed1c5f244bb8f470c4ad5557431 |
| kalon.js | Minaret Kalon of Bukhara (simplified, untextured; coloured as baked brick in the page) | antoine.moulin | https://sketchfab.com/3d-models/minaret-kalon-of-bukhara-27153e5e640a4bb39ad202535ae8a684 |
| jclass.js | Modular Classroom Preview (simplified) | lazarys | https://sketchfab.com/3d-models/modular-classroom-preview-3ecfa670dbd946ec80b49d7df74ab453 |
| a320.js | White Airbus A320-200 | Dave Love SketchFab (Tyler_Dave) | https://sketchfab.com/3d-models/white-airbus-a320-200-cf7c3f80fced48d18d6409af66579c62 |
| chs2.js | CHS2 Electric locomotive | Mozhet_Moroz | https://sketchfab.com/3d-models/chs2-electric-locomotive-8f5ac6be28fb48388ea81968d69eb40c |
| pcar.js | Passenger Car(Rail) | Lyskilde | https://sketchfab.com/3d-models/passenger-carrail-1ec9ef29c1604487a2f498df7e744c88 |

## tashkent.js: the real city (made by `tools/history/tashkent.py`)

- **Image:** contains modified Copernicus Sentinel-2 data (2025): scene S2A_42TWL_20250810 (L2A, true colour), from the public
  Sentinel-2 COGs on AWS. Copernicus data are free to use with this credit.
- **Buildings and streets:** Overture Maps Foundation, release 2026-12-16.0 (buildings, transportation segments), which include
  data © OpenStreetMap contributors, available under the Open Database License (ODbL 1.0, https://opendatacommons.org/licenses/odbl/).
  The derived database (footprints, heights, road lines in the file) is offered under the same licence.
- **Trees** are placed by the tool where the image is green; they show where vegetation is, not single real trees.
- **Places:** the Oliy Majlis, the Central Election Commission and the TV Tower are at their places in Overture's map; the polling
  station (№ 117) and the district commission are illustrations, not real addresses.

## Not 3D models: the globe's pictures (yot.8), packed by `tools/history/earth.py`

| file | what | source | licence |
|---|---|---|---|
| `earth.js` | the Earth by day, "Blue Marble" (land, ocean, ice) | NASA Visible Earth / Goddard Space Flight Center, via the npm package three-globe (MIT) | public domain (NASA) |
| `earthnight.js` | the Earth at night (city lights) | NASA Earth Observatory, via three-globe | public domain (NASA) |
| `flags.js` | the flags of the countries the globe pins | flag-icons by Panayiotis Lipiridis | MIT |
