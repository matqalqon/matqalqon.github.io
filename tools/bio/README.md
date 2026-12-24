# tools/bio: building the anatomy models

Run once when the models change; the results (`app/bio/models/*.js`) are committed, so the build needs no network.

```bash
git clone --depth 1 https://github.com/niuxito/human-body /tmp/human-body   # BodyParts3D meshes, CC BY-SA 4.0
cd tools/bio && npm i --no-save gltfpack
node dump.mjs /tmp/human-body        # decode every structure -> raw/*.bin and boxes.json (names, bounding boxes)
python3 mapping.py                   # structure -> organ id of content/bio/organs.py (or ctx_musc / ctx_rep / dropped) -> map.json
node pack.mjs                        # (ONLY=skin node pack.mjs repacks one pack) one mesh per organ, simplified and compressed -> out/core.js, musc.js, skin.js
cp out/*.js ../../app/bio/models/
```

- `mapping.py` is the place to change which structures make up an organ; it prints any structure left unmapped.
- `pack.mjs` sets the units (metres x 10, body centred on z = 0) and the simplification ratio per group.
- The landmarks in `app/bio/body.js` (`LM`, `CANAL`) were measured from these meshes (shoulder, elbow, wrist, hip, knee,
  ankle, the spinal canal); re-measure them if the source or the units change.
- Licence and credits: `app/bio/models/LICENSE.md`.

## The cotton branch (`app/bio/models/detail/p_cotton.js`)

No openly licensed model of a whole cotton branch exists (Sketchfab, Objaverse on Hugging Face and the Smithsonian were searched), so
`cotton.html` builds one part by part in headless Chromium, after the owner's reference pictures of *Gossypium hirsutum*: open bolls
(4-5 lumpy locks of fibre with two shells of loose fibres round them, the dry pointed bur walls between them, three fringed bracts
under each), a green boll with its sutures and dark gossypol glands, a flower (five petals round the stamen tube) and palmately
lobed leaves, all with textures drawn on canvases. Every part has a name (`lock`, `bur`, `bract`, `green_boll`, `petal`, `leaf`)
that the labels of `content/bio/plants3d.py` find.

```bash
python3 cotton.py --preview   # pictures only, to out/cotton_<i>.png
python3 cotton.py             # build, shrink the textures (glbimg.py), gltfpack -> app/bio/models/detail/p_cotton.js
```

## The cells of the Cell architecture section (`app/bio/models/detail/c_*.js`)

Put the six Sketchfab GLBs (sources in `cells_spec.mjs` and `app/bio/models/LICENSE.md`) in `raw/cells/<cell>.glb`
(`plant`, `animal`, `human`, `wbc`, `neuron`, `cancer`; not committed). The DNA needs no file: `cells_spec.mjs` builds it from the
measured size of B-DNA; the cancer cell also reads `animal.glb` (its `mix` rule). Then:

```bash
python3 cells_prep.py                 # all seven: split into structures (cells_spec.mjs), weld, gltfpack -> app/bio/models/detail/c_<cell>.js
python3 cells_prep.py animal --dump Material.009   # list a material's connected pieces (centre, size, triangles) to write rules
python3 ../../build/build_site.py && python3 cells_prep.py --thumbs   # the list's cell pictures -> c_thumbs.js
```

`cells_spec.mjs` says, per cell, which triangles make each structure of `content/bio/cells.py` (by material, piece size or
position), what to drop (annotation pins), recolour, copy (`clones`) or push back (`inset`); the mesh names are the structure
keys (`key~x` is a second piece of the same structure), which `check_bio.py` checks against the card.

## The realistic outer bodies

`node skins.mjs male.glb female.glb hair.glb` (the three Sketchfab GLBs, see `app/bio/models/LICENSE.md`) fits them onto the
anatomy and writes `out/skinM.js`, `out/skinF.js`; copy them to `app/bio/models/detail/`. The pieces of a split body are joined into one mesh; `HAIRK` scales the hair to the head.

## The close-ups (`app/bio/models/detail/`)

Realistic models of single organs from Sketchfab: only models marked downloadable with the CC BY 4.0 licence.
The Sketchfab API needs a token; in the cloud environment it is a saved network secret (never put it in the repo).

- search: `https://api.sketchfab.com/v3/search?type=models&q=human+heart&downloadable=true&license=by`
- download: `https://api.sketchfab.com/v3/models/<uid>/download` gives `glb.url`

```bash
npm i --no-save @gltf-transform/cli
npx gltf-transform optimize in.glb out.glb --compress meshopt --texture-compress webp --texture-size 1024 --simplify-ratio 0.5
```

Wrap `out.glb` as `app/bio/models/detail/<name>.js` = `(window.MQDETAIL=window.MQDETAIL||{})["<name>"]="<base64>"`,
then add it to `DETAIL` and `CREDIT` in `app/bio/body.js` (which organs use it, which parts to keep, a turn to face
the front) and a row to `app/bio/models/LICENSE.md`.

`drawn.py` exports the organs the body page draws itself (no atlas mesh) to `app/bio/models/drawn.js` for the library; run it after changing them in `body.js`.

`thumbs.py` renders the 3D organ library's list thumbnails (all 83 pages) from the built page (`python3 build/build_site.py` first) into
`app/bio/models/thumbs.js`; run it again after adding or changing a model in `content/bio/library.py`.

- `glbimg.py` — shrinks the textures inside a GLB (to 512 px JPEG, PNG only with real transparency; drops empty emissive maps) before `gltfpack -cc -kn -vpf`, which keeps images as they are. Used for the dentistry models (`tooth3d.js`, `dentition.js`).

## The real plants (`content/bio/plants3d.py`)

Found with the Sketchfab API (`downloadable=true&license=by`), downloaded one every ~25 s (rate limit), then:
`gltf-transform metalrough` for models with spec-gloss materials (three.js shows them black or grey otherwise),
`glbimg.py in out 1024` (512 for the big ones), `gltfpack -cc -kn -vpf -si <ratio>` (add `-sa` for scans whose UV seams
stop simplification), and base64-wrapped as `(window.MQDETAIL=…)["p_<name>"]`. Credits go into `app/bio/models/LICENSE.md`.
Models with many textures (the lichens) need textures at 512 px to stay under ~1.5 MB. A process shown as a series of models
(mitosis, `mit1`…`mit9`) gives each model a stage text `d`.
