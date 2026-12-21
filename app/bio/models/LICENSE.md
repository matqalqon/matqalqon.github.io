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

## The bone texture (`bone.js`)

A small seamless tile of real bone surface, cut from the texture of [*Human skull FREE*](https://sketchfab.com/3d-models/human-skull-free-7081b32caeda47b5a0ef4d039f244b6e) by Roxyjungle (CC BY 4.0),
mirrored to tile, and saved as JPEG. The page projects it onto the bones from three sides. Licence: CC BY 4.0.

## `drawn.js` (the 3D organ library)

The organs the atlas has no mesh for (joint capsules, the spinal cord, tongue, lymph nodes, tonsils, pharynx, salivary
glands, ovaries, tubes, uterus, breasts, thyroid, parathyroids), as the body page draws them, exported once by
`tools/bio/drawn.py` so the library can show them without running the body page. MatQalqon's own work, under the same
licence as the rest of MatQalqon. Where a realistic model or real neighbours exist, the library shows those instead
(`content/bio/library.py`, `GEN_MODEL` and `CONTEXT`).
