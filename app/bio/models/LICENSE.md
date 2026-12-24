# The anatomy models

## `core.js`, `musc.js`, `skin.js`

These files hold meshoptimizer-compressed glTF meshes of the human body, one mesh per organ, as base64 inside a script
(so they also load from `file://` in the Android app).

**Source.** The meshes are an adaptation of **BodyParts3D**, © The Database Center for Life Science (DBCLS), Japan,
licensed under [CC BY-SA 2.1 Japan](https://creativecommons.org/licenses/by-sa/2.1/jp/) (https://lifesciencedb.jp/bp3d/).
We took them from *Anatomía en capas* by Alexis Parrón (https://github.com/niuxito/human-body), whose meshes are the same
BodyParts3D data simplified and released under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).

**Changes made for MatQalqon.** The 934 structures were regrouped into the app's organs (for example every part of the
heart wall, valves and coronary vessels into one "heart"), the other muscles and male external organs kept as context,
small structures inside the brain dropped, meshes simplified again, rescaled to decimetres and recentred, and recompressed
with gltfpack. The scripts are in `tools/bio/` (see its README).

**Licence of these files:** CC BY-SA 4.0. If you reuse them, credit DBCLS (BodyParts3D), Alexis Parrón and MatQalqon,
say what you changed, and share your version under the same licence. The page shows the credit under the drawing.

The rest of MatQalqon is not affected by this licence (the models are separate files the page loads).

## The close-ups (`detail/*.js`)

Each file is one model from [Sketchfab](https://sketchfab.com), licensed by its author under
[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). **Changes made:** compressed with gltf-transform (meshopt
geometry, WebP textures, meshes simplified) and wrapped as base64 in a script. The page hides some parts (labels,
markers) and scales and places each model on its organ, both as the close-up and inside the whole body (where the
female body also reshapes it slightly). Unused texture maps were dropped from some (the brain). The organ's card links to
the original.

| File | Model | Author |
|---|---|---|
| `heart.js` | [Realistic Human Heart](https://sketchfab.com/3d-models/realistic-human-heart-3f8072336ce94d18b3d0d055a1ece089) | neshallads |
| `brain.js` | [Brain Realistic FREE](https://sketchfab.com/3d-models/brain-realistic-free-756bc05dd59e4f3ca1a93ffcc57a8994) | darklord3d |
| `lungs.js` | [Realistic Human Lungs](https://sketchfab.com/3d-models/realistic-human-lungs-ce09f4099a68467880f46e61eb9a3531) | neshallads |
| `stomach.js` | [Realistic Stomach](https://sketchfab.com/3d-models/realistic-stomach-07859d72489d4f818e508b3738ab7449) | Brain Diagno |
| `eye.js` | [Human Eye](https://sketchfab.com/3d-models/human-eye-b42d09ed18034063a528d9b1a2a9654a) | albindristig |
| `liver.js` | [Human liver and gallbladder](https://sketchfab.com/3d-models/human-liver-and-gallbladder-6c4e9bd0d49f4828b804259330c0c6c4) | ElliotSS |
| `intestine.js` | [Small and large intestine](https://sketchfab.com/3d-models/small-and-large-intestine-8a1ca8e3ca224cdeb9264674416bde38) | antonia.sundberg |
| `kidney.js` | [Kidney](https://sketchfab.com/3d-models/kidney-686992c2a7fb456eaa8997b0366f4062) | cgmac |
| `kidneys2.js` | [Human Kidney](https://sketchfab.com/3d-models/human-kidney-e1476ceb1e3b4412af5418eee9c5ed08) | neshallads |
| `breast.js` (body close-up and the organ library's breast page) | [Human Female Breast Anatomy](https://sketchfab.com/3d-models/human-female-breast-anatomy-e521ddef44924d67a612d41764779505) | docjana |
| `uterus.js` | [Uterus](https://sketchfab.com/3d-models/uterus-0c543295600d4feaa3bf723cc1bb1730) | Beste Zengin |
| `pancreas.js` | [Pancreas](https://sketchfab.com/3d-models/pancreas-393c64c5d3644a5ea9a598354ce6e749) | CAPTAAINRO |
| `mouth.js` | [Human mouth detailed](https://sketchfab.com/3d-models/human-mouth-detailed-522eda0ec0e3413a914b1b298a791320) | Mince |
| `diaphragm.js` | [Human Diaphragm](https://sketchfab.com/3d-models/human-diaphragm-b62b76467c6948fbb735c78c0c428d65) | Devden |
| `skull.js` | [Skull](https://sketchfab.com/3d-models/skull-9118b734cc904d2db5b967a2c1b409f7) (a full set of teeth; replaced *Human skull FREE* by Roxyjungle, a scan of a skull that had lost its front teeth) | Diego Luján García |
| `tooth3d.js` | [Inside my Tooth](https://sketchfab.com/3d-models/5ebeadf0b40940ca93a4ced5cfe0abb2) (a molar in the gum, cut through the middle; textures shrunk to 512 px, `tools/bio/glbimg.py`) | R-LAB |
| `dentition.js` | [Permanent Dentition](https://sketchfab.com/3d-models/2f69d7b59c3e4a6a8bcae041bd8e591b) (the 32 permanent teeth, made from CT data; textures shrunk to 512 px) | University of Dundee, School of Dentistry |
| `spine.js` | [The human spinal column](https://sketchfab.com/3d-models/the-human-spinal-column-bcd9eee09ce044ef98a69c315aa792e2) | scratchi 3D |
| `ear.js` | [Ear anatomy](https://sketchfab.com/3d-models/ear-anatomy-da5b25e8ef0245658d573f3e44fc8eba) | maryswet9 |
| `thyroid.js` | [Thyroid](https://sketchfab.com/3d-models/thyroid-b7e522c4f5dc4cea97d04a3d6773e96f) | ShapeShiftingBlob |
| `pelvisf.js` | [Female Reproductive System](https://sketchfab.com/3d-models/female-reproductive-system-c4d5e725198d4a1997c641d548bb20ce) | Stanford Medicine EdTech |
| `shoulder.js` | [Shoulder joint](https://sketchfab.com/3d-models/shoulder-joint-d3191cc41b9c4c94b393e1c26c4f0b02) | arloopa |

## The realistic outer bodies (`detail/skinM.js`, `detail/skinF.js`)

From Sketchfab, CC BY 4.0, fitted onto the anatomy (height, centre, arms lowered) by `tools/bio/skins.mjs`. The male genitals are
drawn in `app/bio/body.js` (`maleGenitals`), since none of the male base meshes found has them; the nipples are painted by the shader.

- male: "Male Body" by Alexander Antipov (Dessen), https://sketchfab.com/3d-models/male-body-15a422001834483c9750ce6117d59cc1
- female: "Study Human Female Sculpt" by Uladzislau, https://sketchfab.com/3d-models/study-human-female-sculpt-854fbf358991477aab518e07556da906 (she stands flat on her feet; the earlier model stood on tiptoe)
- her hair: "Female Hair Bun" by AlexM777, https://sketchfab.com/3d-models/female-hair-bun-96f38f5e896b41e9b379ca299e8d552c

## The bone texture (`bone.js`)

A small seamless tile of real bone surface, cut from the texture of [*Human skull FREE*](https://sketchfab.com/3d-models/human-skull-free-7081b32caeda47b5a0ef4d039f244b6e) by Roxyjungle (CC BY 4.0),
mirrored to tile, and saved as JPEG. The page projects it onto the bones from three sides. Licence: CC BY 4.0.

## `drawn.js` (the 3D organ library)

The organs the atlas has no mesh for (joint capsules, the spinal cord, tongue, lymph nodes, tonsils, pharynx, salivary
glands, ovaries, tubes, uterus, breasts, thyroid, parathyroids), as the body page draws them, exported once by
`tools/bio/drawn.py` so the library can show them without running the body page. MatQalqon's own work, under the same
licence as the rest of MatQalqon. Where a realistic model or real neighbours exist, the library shows those instead
(`content/bio/library.py`, `GEN_MODEL` and `CONTEXT`).


## The real plants of the Botanika course (`detail/p_*.js`)

Each file is one model from [Sketchfab](https://sketchfab.com), licensed by its author under
[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). **Changes made:** materials converted to metal/roughness where
needed (gltf-transform), textures shrunk to 512–1024 px (`tools/bio/glbimg.py`), meshes simplified and compressed
(gltfpack) and wrapped as base64 in a script. `biology.html` centres and scales each model and pins labels to its parts;
the drawing names the model, its author and the licence, and links to the original (`content/bio/plants3d.py`).

| File | Model | Author |
|---|---|---|
| `p_cell.js` | [Plant Cell / Biology](https://sketchfab.com/models/0640c7a14f41400fbdac382c7de1d776) | Oliver |
| `p_wheatroot.js` | [Wheat seedling root system Xray-CT](https://sketchfab.com/models/80995d0401f74d53abfef9bf6e4d8cd7) | marcusgriffiths (University of Nottingham Hounsfield Facility) |
| `p_carrot.js` | [Carrot(3d Scan)](https://sketchfab.com/models/896181392c1f4e2d9316bf2eeafc3042) | tanophotogrammetry |
| `p_seedling.js` | [Bean Sprouting Scan 01 (Low Poly)](https://sketchfab.com/models/83d907b3dbd848af8fb20620464a6ba3) | Marcos Silva |
| `p_bean.js` | [Bean Sprouting Scan 02 (Low Poly)](https://sketchfab.com/models/b1a34a492ced415295202543af6b408c) | Marcos Silva |
| `p_birch.js` | [Спил карельской березы. Karelian burch](https://sketchfab.com/models/e09d8d458271431397ace0fffd33dfb6) | DigitalLab of PetrSU |
| `p_maple.js` | [Maple Leaf scan](https://sketchfab.com/models/0d2d197c89fb4135915cee9c9b1d91a1) | Seth Hamer |
| `p_lily.js` | [Lily Blossom](https://sketchfab.com/models/4f70f8d256074a3c93aa4a72e34a95b6) | Aron Mimietz |
| `p_flowanat.js` | [Anatomy of a Flower](https://sketchfab.com/models/4ce0afd091d742e286a0de156e183d95) | arloopa |
| `p_boletus.js` | [Mushroom (Boletus Edulis) - 3December](https://sketchfab.com/models/a73854935d294308827c9f575c52fe1c) | Šimon Ustal |
| `p_fern.js` | [fern grass 01](https://sketchfab.com/models/b0a96490483a48d2877d2ed8abc9e436) | POLYSCAN |
| `p_mit1.js` | [Mitosis Stage 1](https://sketchfab.com/models/009e87f84e764304975d98ecce858392) | jkane326 |
| `p_mit2.js` | [Mitosis Stage 2](https://sketchfab.com/models/8493cc76ca574acf810ed09e532b75ad) | jkane326 |
| `p_mit3.js` | [Mitosis Stage 3](https://sketchfab.com/models/e3dea1c6e50a49b4b461a2c2444b66b4) | jkane326 |
| `p_mit4.js` | [Mitosis Stage 4](https://sketchfab.com/models/a63544b6642745249d3331fdd9951d51) | jkane326 |
| `p_mit5.js` | [Mitosis Stage 5](https://sketchfab.com/models/2d481b1e23004cd587b754ac14d15841) | jkane326 |
| `p_mit6.js` | [Mitosis Stage 6](https://sketchfab.com/models/a6d1e36e533543cd96e040330f1097ac) | jkane326 |
| `p_mit7.js` | [Mitosis Stage 7](https://sketchfab.com/models/eda0bbce41f3438f88dfac3b0d6d9265) | jkane326 |
| `p_mit8.js` | [Mitosis Stage 8](https://sketchfab.com/models/06533e9706f74f2cb0de634b8f8dd2f8) | jkane326 |
| `p_mit9.js` | [Mitosis Stage 9](https://sketchfab.com/models/e7e3a8a40dab40c9b0126b3e5fc41ae6) | jkane326 |
| `p_lichcup.js` | [Cladonia fimbriata-lichen (kopjes-bekermos)](https://sketchfab.com/models/a7be53520e454f7c99105624a15a7c8f) | Rutger Hooftman |
| `p_lichxan.js` | [Xanthoria parietina - lichen (groot dooiermos)](https://sketchfab.com/models/b9c1b4641f59400fa9a423690f2c0b01) | Rutger Hooftman |
| `p_volvox.js` | [Volvox algae](https://sketchfab.com/models/b348356495c7449c9bc85f891400d782) | alonzobop |
| `p_chlamy.js` | [Chlamydomona](https://sketchfab.com/models/201b329f49244ca583256d06fb0913df) | MassWombat7581 |
| `p_chloro.js` | [Chloroplast](https://sketchfab.com/models/30bc55b2f763415f9222f876c564be97) | arloopa |
| `p_rootx.js` | [Internal Root Structure](https://sketchfab.com/models/ab72ac8a4c584a8baa35b6dc90bc361f) | arloopa |
| `p_stemx.js` | [dicot-stem](https://sketchfab.com/models/fe8ef6fb9202430e8e51150cd362b5e0) | swhylina1 |
| `p_fernspo.js` | [Fern Sporophyte with Sterile Fronds](https://sketchfab.com/models/a4b481934d064bfda31b19073dab3920) | Amanda Zirzow |
| `p_lilies.js` | [Lilies](https://sketchfab.com/models/45755df496804cb7a36f6f32305b57a7) | sligocreatures |
| `p_magnolia.js` | [Magnolia flower](https://sketchfab.com/models/8a727d0248394df9aee7e40c7c7171c5) | georgiyhazankin |
| `p_poppy.js` | [Poppy Flower](https://sketchfab.com/models/5b710bb4db224ccc969ee384718bbca4) | LadyHothead |
| `p_carnation.js` | [Single flower / Carnation * red](https://sketchfab.com/models/1f051fc353e746869844ca45412c850b) | GardenBee |
| `p_walnut.js` | [Walnut](https://sketchfab.com/models/adf00f118e02477fbfbe23dd813c10bf) | yanix |
| `p_acorn.js` | [Acorn](https://sketchfab.com/models/84ad040b23644329aa142e502a1d4b14) | 3DScanworx |
| `p_cotton.js` | Cotton branch (Gossypium hirsutum), built part by part for this course by `tools/bio/cotton.py`: no openly licensed model of it exists | — |
| `p_pumpkin.js` | [Pumpkin](https://sketchfab.com/models/5866a5b13bac4a01918d2b1eb80ad2ff) | Maurice Svay |
| `p_pea.js` | [Pea Plant](https://sketchfab.com/models/782c72ae75934a6d8b437c81feee0855) | mj.artsi |
| `p_sunflower.js` | [Sunflower](https://sketchfab.com/models/3a9514b8df044abe809432201b8f1c6e) | zvanstone |
| `p_chamomile.js` | [Chamomile](https://sketchfab.com/models/31df46bbac484e3aa549032d8f321b6d) | Cosmic_dust |
| `p_basil.js` | [basil plant](https://sketchfab.com/models/87c379e4860a42f8a86e56419a73f6c7) | gaja |
| `p_tulip.js` | [Tulip Flower](https://sketchfab.com/models/8b865189c6ca4013a39cb25076241494) | Ra_in_coat |
| `p_cattail.js` | [Cattail Plant](https://sketchfab.com/models/c50630051edd4a7daa9708f6b31c021f) | SXuno |
| `p_pinereal.js` | [Realistic Pine](https://sketchfab.com/models/d0937b7682e74e359a7b00dbc73d03b7) | Adrian Sheremet |
| `p_cone2.js` | [Pine Cone](https://sketchfab.com/models/f606d751e51341bb807209c6404208ed) | ChrisLee |
| `p_cycad.js` | [Realistic HD Japanese sago palm (25/40)](https://sketchfab.com/models/8d88fe258469404d993f836b4220a3e8) | PlantCatalog |
| `p_spruce.js` | [Spruce](https://sketchfab.com/models/a50a5df3164246a5af97992cec33a143) | evolveduk |
| `p_juniper.js` | [Western Juniper](https://sketchfab.com/models/e5caa88a902a4ad1a75307718fe2a695) | Valery.Li |
| `p_rosered.js` | [Red rose](https://sketchfab.com/models/74520e87c3ed46898668c83356dd9cfa) | Lassi Kaukonen |
| `p_sunfl2.js` | [Sunflower](https://sketchfab.com/models/569a71ccf4d94c1585c9573521fb998f) | Polygonal Miniatures |
| `p_tomato2.js` | [Two Tomato plants](https://sketchfab.com/models/017e5dfc6d0d4c12b3f1196d85a16c9b) | cntorres |
| `p_lilypurp.js` | [Purple lilies](https://sketchfab.com/models/a73ee85609bf48ef98eb08b29590e40f) | MyVisoin |
| `p_maizescan.js` | [Maize 3D & RGB scan | Stage V11](https://sketchfab.com/models/04a6e6a957c04cb2a4f969a1c68e02cc) | Phenospex |
| `p_palm2.js` | [Realistic HD Date palm (13/78)](https://sketchfab.com/models/f59f6acc24bd42e5a5d59fc0a5ec686b) | PlantCatalog |
| `p_saguaro.js` | [Realistic HD Saguaro cactus (28/30)](https://sketchfab.com/models/386db8a965c443c390b91e2cc2528c7c) | PlantCatalog |

## The cells of the "Cell architecture" section (`detail/c_*.js`)

Each file is one model from [Sketchfab](https://sketchfab.com), licensed by its author under
[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). **Changes made** (`tools/bio/cells_prep.py`, rules in
`tools/bio/cells_spec.mjs`): the model's triangles sorted into the structures of the card (one mesh per structure), annotation
pins removed, colours changed, duplicate triangles removed, in the cancer cell the inside of the animal cell set into the cancer cell's surface, then
simplified and compressed (gltfpack) and wrapped as base64 in a script. `cells.html` names the model, its author and the
licence under the stage and links to the original (`content/bio/cells.py`).

| File | Model | Author |
|---|---|---|
| `c_plant.js` | [bio project: plant cell](https://sketchfab.com/models/874b13c438bc4172996106027afd6a6d) | campbell-beharm |
| `c_animal.js` | [Eukaryotic Cell Cross Section](https://sketchfab.com/models/1ed46dbc589d4cb188a016e1456d865e) | dav169 |
| `c_human.js` | [Human Cell](https://sketchfab.com/models/60ef7d2515b0403986ff9e8b7f234a66) | markdragan |
| `c_wbc.js` | [【Leukocyte】Neutrophil](https://sketchfab.com/models/b3b89170675a4976876eab0d550ea937) | Chemy |
| `c_neuron.js` | [3D Neuron Cell](https://sketchfab.com/models/381ed0d5607c43c982b1ab47adea7b9b) | dgedrgegedrfg |
| `c_cancer.js` | [Cancer Cell](https://sketchfab.com/models/e0c39c359b664a15a3064851d8d5145d) (the surface) and the animal cell above (the inside: nucleus, ER, mitochondria, Golgi, made larger and with more nucleoli) | zames1992, dav169 |

`c_dna.js` is not a downloaded model: `tools/bio/cells_spec.mjs` builds it as a bead model from the measured size of B-DNA
(2 nm across, 0.34 nm between base pairs, 10.5 pairs a turn, the two backbones about 150° apart), with its bases in the order of
the start of the human insulin gene (INS).
