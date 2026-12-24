// Which triangles of each downloaded cell model make which structure (tools/bio/cells_prep.py). A triangle t has: mat (material
// name), mesh, ci (its connected piece in that mesh), cc (the piece's centre, page units: model centred, longest side 4),
// cs (the piece's size), cn (its triangle count), p (the triangle's centre), col (its original colour).
// A structure is a mesh named by its key (content/bio/cells.py); 'key~x' meshes are pieces of one structure in another colour,
// 'rest~…' meshes are unnamed (cytoplasm, vesicles). Colours follow the owner's video: lavender membranes, purple nuclei, blue ER,
// orange mitochondria, pink Golgi, green chloroplasts; app/bio/cells_stage.js gives them the glossy clay look.
const M = (...names) => t => names.includes(t.mat);
const and = (...f) => t => f.every(g => g(t));

// The colours of the DNA rungs follow the first bases of the coding sequence of the human insulin gene (INS), which encode
// MALWMRLLPLLALLALWGPDPAAAFVNQHLCGSHLVEALYLVCGERGFFYTPKT (preproinsulin: signal peptide + B chain; tests/check_bio.py translates it).
export const INS = 'ATGGCCCTGTGGATGCGCCTCCTGCCCCTGCTGGCGCTGCTGGCCCTCTGGGGACCTGACCCAGCCGCAGCCTTTGTGAACCAACACCTGTGCGGCTCACACCTGGTGGAAGCTCTCTACCTAGTGTGCGGGGAACGAGGCTTCTTCTACACACCCAAGACC';
const PAIR = { A: 'T', T: 'A', G: 'C', C: 'G' };

export default {
  // "【Leukocyte】Neutrophil" by Chemy, https://sketchfab.com/models/b3b89170675a4976876eab0d550ea937
  wbc: {
    src: 'b3b89170675a4976876eab0d550ea937',
    // as in the owner's photo of a cut neutrophil: a pale lilac membrane, deep purple lobes, granules of several kinds
    // (a neutrophil has azurophilic, specific and gelatinase granules), coloured by piece in turn
    parts: [
      { k: 'memb', test: M('Material.001'), col: '#e4dcf6' },
      { k: 'lobes', test: M('Material.003'), col: '#6a3db8' },
      { k: 'gran', test: and(M('Material.002'), t => t.ci % 3 === 0), col: '#f2a7c3' },
      { k: 'gran~b', test: and(M('Material.002'), t => t.ci % 3 === 1), col: '#f3d3a6' },
      { k: 'gran~c', test: M('Material.002'), col: '#d9b3ee' },
    ],
  },
  // "3D Neuron Cell" by dgedrgegedrfg, https://sketchfab.com/models/381ed0d5607c43c982b1ab47adea7b9b
  neuron: {
    src: '381ed0d5607c43c982b1ab47adea7b9b',
    // the colours of the owner's photo of a teaching model: a cream cell body cut open, light-blue dendrites and axon, cream
    // myelin segments, pink nucleus and mitochondria, a green Golgi, blue Nissl bodies
    recol: { SmoothER_Green: '#8fd3c2' },
    parts: [
      { k: 'dend', test: M('Dendrite_DarkRed'), col: '#9cc9ea' },
      { k: 'soma', test: M('Soma_Maroon'), col: '#f4ead0' },
      { k: 'soma~cut', test: M('CutRim_LightRed'), col: '#fbf4e2' },
      { k: 'nuc', test: M('Nucleus_Violet', 'NucleusRim_DarkPurple'), col: '#ec7d98' },
      { k: 'nuc~in', test: M('Nucleoplasm_Gold'), col: '#f8c9d3' },
      { k: 'nucl', test: M('Nucleolus_Olive'), col: '#b82748' },
      { k: 'nissl', test: M('RoughER_Lavender', 'Ribosome_Yellow'), col: '#6fa6dc' },
      { k: 'golgi', test: M('Golgi_Teal'), col: '#6cc05a' },
      { k: 'mito', test: M('Mito_Orange'), col: '#f07a96' },
      { k: 'mito~cr', test: M('Mito_Cristae_DarkOrange'), col: '#c4405e' },
      { k: 'term', test: and(M('Axon_LightBlue'), t => t.cc.y < -1.6), col: '#8fc0e6' },
      { k: 'axon', test: M('Axon_LightBlue'), col: '#a9d0ee' },
      { k: 'myel', test: M('Myelin_SteelBlue'), col: '#f3e3b8' },
      { k: 'node', test: M('NodeRanvier_Red'), col: '#7fb3e0' },
    ],
  },
  // The DNA is built here from the measured shape of B-DNA, as a bead model like the owner's photos (no 3D model needed): the
  // double helix is 2.0 nm wide, the base pairs are 0.34 nm apart and one turn holds 10.5 of them (fibre X-ray data, Franklin and
  // Gosling 1953, Watson and Crick 1953; 10.5 in solution, Wang 1979). The two sugar-phosphate backbones are not opposite each
  // other: their beads at one level are about 150 degrees apart around the axis, which leaves the wide major and the narrow minor
  // groove. Each backbone is a chain of beads (a phosphate and a sugar per nucleotide); each base is a rounded rod from its sugar
  // to the middle, coloured by the bases of the start of the human insulin gene above. The axis is x (the page stands it up).
  dna: {
    gen(THREE) {
      // like the owner's photo of a glossy bead model: each backbone one chain of touching beads (red and blue), each base pair a
      // row of small beads from one backbone to the other, its two halves (the two bases) in their own colours; 21 base pairs,
      // two turns, standing up on the page
      const root = new THREE.Group(), N = 21, RISE = 0.34, TWIST = 2 * Math.PI / 10.5, RB = 0.86, GAP = 150 * Math.PI / 180, x0 = -RISE * (N - 1) / 2;
      const mats = {}, mat = n => (mats[n] = mats[n] || new THREE.MeshStandardMaterial({ name: n }));
      const bead = new THREE.SphereGeometry(0.15, 20, 14), rb = new THREE.SphereGeometry(0.1, 14, 10), turnN = [5, 15.5];   // one turn: base pairs 5 to 15
      const at = (x, r, a) => new THREE.Vector3(x, r * Math.cos(a), r * Math.sin(a));
      // a bead every 0.4 of a step: the path between two pairs is ~0.62 nm long, so the beads (0.3 across) just touch
      ['a', 'b'].forEach((s, j) => { for (let u = -0.4; u <= N - 0.6 + 1e-6; u += 0.4) {
        const m = new THREE.Mesh(bead, mat((u >= turnN[0] && u < turnN[1] ? 'turn' : 'back') + s)); m.position.copy(at(x0 + u * RISE, RB, u * TWIST + j * GAP)); root.add(m); } });
      for (let i = 0; i < N; i++) {
        const x = x0 + i * RISE, a = i * TWIST, base = INS[i], pa = at(x, RB - 0.17, a), pb = at(x, RB - 0.17, a + GAP), n = 11;
        for (let q = 0; q < n; q++) { const u = q / (n - 1), m = new THREE.Mesh(rb, mat(q < n / 2 ? base : PAIR[base])); m.position.copy(pa).lerp(pb, u); root.add(m); }
      }
      return root;
    },
    parts: [
      { k: 'turn', test: M('turna'), col: '#e3262f' },
      { k: 'turn~b', test: M('turnb'), col: '#2a56d6' },
      { k: 'back', test: M('backa'), col: '#e3262f' },
      { k: 'back~b', test: M('backb'), col: '#2a56d6' },
      { k: 'at~a', test: M('A'), col: '#f5d21c' },
      { k: 'at~t', test: M('T'), col: '#6cc23a' },
      { k: 'gc~g', test: M('G'), col: '#f08a1c' },
      { k: 'gc~c', test: M('C'), col: '#a45ae8' },
    ],
  },
  // "bio project: plant cell" by campbell-beharm, https://sketchfab.com/models/874b13c438bc4172996106027afd6a6d
  // a flat tray model, like the owner's photo of a 3D-printed plant cell; the author's key: 1 nucleolus, 2 nucleus, 3 rough ER,
  // 4 smooth ER, 5 vacuole, 6 Golgi, 7 chloroplasts, 8 mitochondria, 9 vesicles, 10 lysosome, 11 cytoplasm, 12 membrane / wall,
  // 13 ribosomes (the number labels, Material.015, are dropped). Colours as in the photo: a teal wall, green cytoplasm, a yellow
  // nucleus with a red nucleolus, an orange ER, a blue Golgi, a cyan vacuole, white mitochondria with teal cristae.
  plant: {
    src: '874b13c438bc4172996106027afd6a6d',
    drop: M('Material.015'),
    recol: { 'Material.016': '#45c35a' },
    parts: [
      { k: 'wall', test: M('Material.011'), col: '#1d8378' },
      { k: 'memb', test: M('Material.010'), col: '#2fae8c' },
      { k: 'nucl', test: M('Material.005'), col: '#e2332a' },
      { k: 'nuc', test: M('Material.014'), col: '#f6c23e' },
      { k: 'ribo', test: M('Material.017'), col: '#8d5ad8' },
      { k: 'er', test: M('Material.003'), col: '#f17a34' },
      { k: 'golgi', test: M('Material.001'), col: '#3049b8' },
      { k: 'vac', test: M('Material.002'), col: '#79d6cc' },
      { k: 'chl', test: M('Material.007'), col: '#1f7564' },
      { k: 'chl~gr', test: M('Material.006'), col: '#3fae74' },
      { k: 'mito', test: M('Material.012'), col: '#f7f4ec' },
      { k: 'mito~cr', test: M('Material.013'), col: '#2fa39c' },
      { k: 'vesic', test: M('Material.008'), col: '#ee5a93' },
      { k: 'lyso', test: M('Material.009'), col: '#fbfbf7' },
    ],
  },
  // "Eukaryotic Cell Cross Section" by dav169, https://sketchfab.com/models/1ed46dbc589d4cb188a016e1456d865e
  // cut open like the owner's photo of a cut animal cell: a cream membrane, a red nucleus, a cyan ER net, purple mitochondria
  animal: {
    src: '1ed46dbc589d4cb188a016e1456d865e',
    recol: { cytoplasm: '#f6efe2', porins1: '#f2c26b', nucleoplasm: '#f3d0c8', cytoskeleton1: '#d8d2c6' },
    parts: [
      { k: 'memb', test: M('cell_membrane'), col: '#efd9a6' },
      { k: 'nuc', test: M('nucleus_outer_membrane', 'nucleus_inner_membrane'), col: '#d63a35' },
      { k: 'chrom', test: M('chromatin1'), col: '#8d5fd3' },
      { k: 'nucl', test: M('nucleolus2'), col: '#6b1f2f' },
      { k: 'rer', test: M('RER1'), col: '#2fb0d0' },
      { k: 'ribo', test: M('ribosomes'), col: '#7a1d26' },
      { k: 'ser', test: M('Smooth_ER1'), col: '#5fd0e6' },
      { k: 'golgi', test: M('golgi'), col: '#2e4fc4' },
      { k: 'mito', test: M('mitochondria'), col: '#9a3fc8' },
      { k: 'lyso', test: M('lysosomes1'), col: '#f7a33b' },
      { k: 'perox', test: M('peroxisomes1'), col: '#8bc34a' },
      { k: 'centr', test: M('centerioles'), col: '#e6b422' },
    ],
  },
  // "Human Cell" by markdragan, https://sketchfab.com/models/60ef7d2515b0403986ff9e8b7f234a66 (the author: "Animal / Human cell")
  human: {
    src: '60ef7d2515b0403986ff9e8b7f234a66',
    recol: { 'Material.001': '#fbe3b0' },
    parts: [
      { k: 'memb', test: M('Material.021'), col: '#f08a4b' },
      { k: 'memb~p', test: M('Material.022'), col: '#e86a4a' },
      { k: 'nuc', test: M('Material.008'), col: '#e0603a' },
      { k: 'nuc~in', test: M('Material.010'), col: '#f6c98a' },
      { k: 'chrom', test: M('Material.029'), col: '#4f7fd8' },
      { k: 'nucl', test: M('Material.009'), col: '#9c2d1f' },
      { k: 'rer', test: M('Material.003'), col: '#e8392c' },
      { k: 'ribo', test: M('Material.028'), col: '#8e1208' },
      { k: 'ser', test: M('Material.006'), col: '#8a3fe0' },
      { k: 'golgi', test: M('Material.004'), col: '#6d5fd0' },
      { k: 'mito', test: and(M('Material.005', 'Material.002'), t => t.cn > 600), col: '#c0603a' },
      { k: 'mito~cr', test: M('Material.002'), col: '#8a3a22' },
      { k: 'lyso', test: M('Material.019', 'Material.026'), col: '#b2452e' },
      { k: 'vesic', test: M('Material'), col: '#f2bb5c' },
    ],
  },
  // "Cancer Cell" by zames1992, https://sketchfab.com/models/e0c39c359b664a15a3064851d8d5145d: the lumpy, blebbing surface of a
  // tumour cell (a closed shell; the page cuts a quarter away). Its inside is the animal cell's (dav169, above) with the
  // features pathologists use to tell a malignant cell: a nucleus enlarged (a high nucleus-to-cytoplasm ratio), several
  // prominent nucleoli; the ER that the larger nucleus would pass through is left out.
  cancer: {
    src: 'e0c39c359b664a15a3064851d8d5145d',
    parts: [{ k: 'memb', test: M('default'), col: '#efc9a2' }],
    mix: { id: 'animal', to: [0.17, -0.35, 0.55], parts: (() => {
      const NC = [-0.17, 0.42, -0.5], S = 1.45, nucP = { about: NC, s: S }, out = t => t.p.distanceTo({ x: NC[0], y: NC[1], z: NC[2], isVector3: true }) > 1.12;
      const away = (...m) => and(M(...m), t => { const d = Math.hypot(t.p.x - NC[0], t.p.y - NC[1], t.p.z - NC[2]); return d > 1.15; });
      return [
        { k: 'nuc', test: M('nucleus_outer_membrane', 'nucleus_inner_membrane'), col: '#7b4bc6', ...nucP },
        { k: 'chrom', test: M('chromatin1'), col: '#c98ee8', ...nucP },
        { k: 'nucl', test: M('nucleolus2'), col: '#e2407c', ...nucP },
        { k: 'rest~np', test: M('nucleoplasm'), col: '#e9d6f6', ...nucP },
        { k: 'rest~pore', test: M('porins1'), col: '#f6dc9a', ...nucP },
        { k: 'rer', test: away('RER1'), col: '#e98a3a' },
        { k: 'ribo', test: away('ribosomes'), col: '#8a2a1c' },
        { k: 'mito', test: away('mitochondria'), col: '#e0663f' },
        { k: 'golgi', test: away('golgi'), col: '#3d8fd6' },
        { k: 'lyso', test: away('lysosomes1'), col: '#5bbf7a' },
        { k: 'centr', test: away('centerioles'), col: '#e6b422' },
      ]; })() },
    // two more nucleoli (malignant nuclei often show several, large ones)
    clones: [{ k: 'nucl', to: [0.45, 0.35, 0.15], s: 0.75 }, { k: 'nucl', to: [-0.2, 0.55, 0.45], s: 0.6 }],
  },
};
