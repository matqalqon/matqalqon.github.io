# Licences of the PC builder's models

Every file here is `window.MQPC["<name>"] = "<base64 GLB>"`, loaded by `app/computer/pc.js` (`model()`); the build copies the folder to `dist/pc/m/`.
The models come from Sketchfab under **Creative Commons Attribution 4.0** (CC BY 4.0, https://creativecommons.org/licenses/by/4.0/).
They were compressed (gltfpack, smaller textures; gpu.js also simplified to about a third of its triangles, `gltfpack -si 0.35`, 2026-12-31, so the page stays smooth); in the page they are drawn in flat toon colours with outlines,
some built-in parts of the motherboard model are hidden (its own CPU, RAM and M.2 drive) and the lever and plate of the socket move. Nothing else was changed.

| File | Model | Author | Source |
|---|---|---|---|
| mb.js | MotherBoard + Components | Daniel Cardona | https://sketchfab.com/3d-models/motherboard-components-3bc94057328243d4b341a55f59160f8a |
| cpu.js | PC CPU processor | apleesee | https://sketchfab.com/3d-models/pc-cpu-processor-efb6b95b255c4a37a9661df178ea3bb3 |
| ram.js | DDR5 RAM - Teamgroup T-Force White | PolyDavid | https://sketchfab.com/3d-models/ddr5-ram-teamgroup-t-force-white-198540480d3241f6be95d7e57f53b90a |
| ssd.js | Crucial P510 2TB PCIe 5.0 SSD with Heatsink | Maayan080 | https://sketchfab.com/3d-models/crucial-p510-2tb-pcie-50-ssd-with-heatsink-67e037c9395d49b0b7c8f8267cb0b75c |
| gpu.js | (Free) RTX 5090 | TahmidTauz | https://sketchfab.com/3d-models/free-rtx-5090-2f818c18a427480d8968cec07f8d133b |
| psu.js | Corsair RM1000e 1000W PSU (CP-9020250) | Maayan080 | https://sketchfab.com/3d-models/corsair-rm1000e-1000w-psu-cp-9020250-754329143d244276a5761c4773365bc4 |
| case.js | Corsair 4000D Airflow (Free) | Kirigami | https://sketchfab.com/3d-models/corsair-4000d-airflow-free-34df3ba96cf94e71accdb5779c4b8694 |

The cables, standoffs, thermal paste, power button, slot covers, the mains plug and the CPU cooler (a Noctua NH-D15 with its fins, six heatpipes and two NF-A15 fans, `makeCooler()` in `pc.js`, since 2026-12-28) are drawn in the page (three.js), not models.
