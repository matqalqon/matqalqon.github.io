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
// the cut-open mitochondrion of the animal model (normalised coordinates)
const MITO = [[-0.5, 0.3, 1.3], [0.35, 0.8, 1.9]];
export const INS = 'ATGGCCCTGTGGATGCGCCTCCTGCCCCTGCTGGCGCTGCTGGCCCTCTGGGGACCTGACCCAGCCGCAGCCTTTGTGAACCAACACCTGTGCGGCTCACACCTGGTGGAAGCTCTCTACCTAGTGTGCGGGGAACGAGGCTTCTTCTACACACCCAAGACC';
const PAIR = { A: 'T', T: 'A', G: 'C', C: 'G' };

export default {
  // "Animal cell 2.0 - annotated in English" by montanna, https://sketchfab.com/models/0d9f7f4257224975b2ef83a283709b2f
  animal: {
    src: '0d9f7f4257224975b2ef83a283709b2f',
    drop: t => /^Material\.0(15|17|19|20|22|24)$/.test(t.mat),   // the annotation pins
    recol: { 'Material.004': '#f4eefb', 'Material.028': '#ffd36b', 'Material.029': '#ffd36b', 'Material.030': '#ffd36b' },
    parts: [
      { k: 'memb', test: M('Material'), col: '#a9b6ee' },
      { k: 'nucl', test: M('Material.027'), col: '#4a2a8c' },
      { k: 'nuc', test: M('Material.001', 'Material.003', 'Material.009'), col: '#8d5fd3' },
      { k: 'nuc~in', test: M('Material.010'), col: '#c7a7f0' },
      { k: 'rer', test: M('Material.005'), col: '#5b7fe0' },
      { k: 'ribo', test: M('Material.018'), col: '#263f9e' },
      { k: 'ser', test: M('Material.026'), col: '#7ad0c4' },
      { k: 'golgi', test: M('Material.006'), col: '#f08ab3' },
      { k: 'mito', test: M('Material.008'), col: '#f6a04a' },
      { k: 'mito~cr', test: M('Material.007'), col: '#d4621c' },
      { k: 'lyso', test: and(M('Material.025'), t => t.cn > 300), col: '#ffcf4d' },
      { k: 'centr', test: M('Material.025'), col: '#3fb6a8' },
    ],
    inset: { 'nuc~in': 0.004 },
    // the model has one cut-open mitochondrion; a cell holds hundreds, so two more copies of it sit in free cytoplasm
    clones: [[-1.05, 1.2, 0.8], [0.85, 1.55, 0.1]].flatMap(([x, z, a]) => ['mito', 'mito~cr'].map(k =>
      ({ k, box: MITO, about: { k: 'mito~cr', box: MITO }, to: [x, 0.53, z], rot: [0, a, 0] }))),
  },
  // "Plant Cell" by Gouravsuthar, https://sketchfab.com/models/b25653c367904a3898604363035205ab
  plant: {
    src: 'b25653c367904a3898604363035205ab',
    recol: { 'Material.012': '#c9bdf0', 'Material.006': '#ffd36b', 'Material.007': '#ffd36b', 'material_0': '#5b3fb0' },
    parts: [
      { k: 'wall', test: M('Material.010'), col: '#86cc6e' },
      { k: 'memb', test: M('Material.009'), col: '#e3f2cf' },
      { k: 'vac', test: M('Material.011'), col: '#9fd3f6' },
      { k: 'nuc', test: M('Material.008'), col: '#8d5fd3' },
      { k: 'golgi', test: and(M('Material.001'), t => t.cc.y > 0.35 && t.cc.x > 0.2), col: '#f08ab3' },
      { k: 'er', test: M('Material.001'), col: '#5b7fe0' },
      { k: 'mito', test: M('Material.002', 'Material.003'), col: '#f6a04a' },
      { k: 'mito~cr', test: M('Material.004'), col: '#d4621c' },
      { k: 'chl', test: M('Material.005'), col: '#3fa34d' },
    ],
    clones: [   // in the free spots between the organelles (found from the pieces' positions)
      { k: 'chl', to: [1.15, 1.25, 0.1], rot: [0, 0, -0.7], s: 0.32 },
      { k: 'chl', to: [-1.0, 1.45, 0.1], rot: [0, 0, 0.3], s: 0.3 },
      { k: 'chl', to: [-0.3, -1.5, 0.1], rot: [0, 0, 1.3], s: 0.3 },
      { k: 'chl', to: [1.15, -0.62, 0.1], rot: [0, 0, 1.9], s: 0.28 },
    ],
  },
  // "【Leukocyte】Neutrophil" by Chemy, https://sketchfab.com/models/b3b89170675a4976876eab0d550ea937
  wbc: {
    src: 'b3b89170675a4976876eab0d550ea937',
    parts: [
      { k: 'memb', test: M('Material.001'), col: '#d9ccf3' },
      { k: 'lobes', test: M('Material.003'), col: '#7a45c4' },
      { k: 'gran', test: M('Material.002'), col: '#f39ac0' },
    ],
  },
  // "3D Neuron Cell" by dgedrgegedrfg, https://sketchfab.com/models/381ed0d5607c43c982b1ab47adea7b9b
  neuron: {
    src: '381ed0d5607c43c982b1ab47adea7b9b',
    recol: { SmoothER_Green: '#7ad0c4' },
    parts: [
      { k: 'dend', test: M('Dendrite_DarkRed'), col: '#8a5cc8' },
      { k: 'soma', test: M('Soma_Maroon'), col: '#9467d0' },
      { k: 'soma~cut', test: M('CutRim_LightRed'), col: '#e2cdf6' },
      { k: 'nuc', test: M('Nucleus_Violet', 'NucleusRim_DarkPurple'), col: '#d9579a' },
      { k: 'nuc~in', test: M('Nucleoplasm_Gold'), col: '#f6bfd8' },
      { k: 'nucl', test: M('Nucleolus_Olive'), col: '#7c1f58' },
      { k: 'nissl', test: M('RoughER_Lavender', 'Ribosome_Yellow'), col: '#5b7fe0' },
      { k: 'golgi', test: M('Golgi_Teal'), col: '#f08ab3' },
      { k: 'mito', test: M('Mito_Orange'), col: '#f6a04a' },
      { k: 'mito~cr', test: M('Mito_Cristae_DarkOrange'), col: '#d4621c' },
      { k: 'term', test: and(M('Axon_LightBlue'), t => t.cc.y < -1.6), col: '#b9d7f2' },
      { k: 'axon', test: M('Axon_LightBlue'), col: '#cfe3f6' },
      { k: 'myel', test: M('Myelin_SteelBlue'), col: '#a8cdf0' },
      { k: 'node', test: M('NodeRanvier_Red'), col: '#e8708f' },
    ],
  },
  // "Professional realistic DNA Fragment 3D model" by Eclipse-studios, https://sketchfab.com/models/17cb3bb0472049f8aa0eda9c60db9cf5
  // Every bead is a connected piece; the helix axis is x. Beads far from the axis are the backbone, the rows of beads across
  // it are the rungs: each rung is split in two halves, one base each, coloured by the insulin sequence above.
  dna: {
    src: '17cb3bb0472049f8aa0eda9c60db9cf5',
    prep(T) {
      const beads = new Map(); T.forEach(t => { const k = t.mi + ':' + t.ci; if (!beads.has(k)) beads.set(k, { c: t.cc, r: Math.hypot(t.cc.y, t.cc.z), ts: [] }); beads.get(k).ts.push(t); });
      const B = [...beads.values()], R = Math.max(...B.map(b => b.r));
      const back = B.filter(b => b.r > 0.8 * R), rung = B.filter(b => b.r <= 0.8 * R);
      back.forEach(b => b.ts.forEach(t => (t.tag = 'back')));
      // the two strands: beads joined to their two nearest backbone neighbours fall into two chains (as in the owner's video,
      // one strand red, the other blue)
      { const par = back.map((_, i) => i), f = i => (par[i] === i ? i : (par[i] = f(par[i])));
        back.forEach((b, i) => { const ns = back.map((q, j) => [j, q.c.distanceTo(b.c)]).filter(q => q[0] !== i).sort((a, c) => a[1] - c[1]).slice(0, 2); ns.forEach(([j]) => (par[f(i)] = f(j))); });
        const roots = new Map(); back.forEach((b, i) => { const r = f(i); roots.set(r, (roots.get(r) || 0) + 1); });
        const big = [...roots.entries()].sort((a, c) => c[1] - a[1]); globalThis.DNA_CHAINS = big.map(q => q[1]);
        back.forEach((b, i) => { b.strand = f(i) === big[0][0] ? 'a' : 'b'; }); }
      const rows = new Map(); rung.forEach(b => { const x = Math.round(b.c.x / 0.03); let k = [...rows.keys()].find(q => Math.abs(q - x) <= 1); if (k === undefined) { k = x; rows.set(k, []); } rows.get(k).push(b); });
      const order = [...rows.keys()].sort((a, b) => a - b);
      order.forEach((k, i) => { const row = rows.get(k), far = row.reduce((a, b) => (b.r > a.r ? b : a)), d = [far.c.y / far.r, far.c.z / far.r], base = INS[i % INS.length];
        row.forEach(b => { const s = b.c.y * d[0] + b.c.z * d[1], x = s >= 0 ? base : PAIR[base]; b.ts.forEach(t => (t.tag = x)); }); });
      // one helical turn: the backbone beads within one pitch of the middle (the pitch measured from how fast the backbone turns)
      const ang = back.map(b => [b.c.x, Math.atan2(b.c.z, b.c.y)]).sort((a, b) => a[0] - b[0]); let turnSum = 0, dx = 0;
      for (let i = 1; i < ang.length; i++) { let d = ang[i][1] - ang[i - 1][1]; d = Math.atan2(Math.sin(d), Math.cos(d)); if (Math.abs(d) < 1) { turnSum += d; dx += ang[i][0] - ang[i - 1][0]; } }
      const pitch = Math.abs(2 * Math.PI * dx / turnSum) / 2;   // two strands interleave in the sorted list: halve
      back.forEach(b => { const turn = Math.abs(b.c.x) <= pitch / 2; b.ts.forEach(t => (t.tag = (turn ? 'turn' : 'back') + b.strand)); });
      globalThis.DNA_PITCH = pitch;
      globalThis.DNA_ROWS = order.length;
    },
    parts: [
      { k: 'turn', test: t => t.tag === 'turna', col: '#e0474c' },
      { k: 'turn~b', test: t => t.tag === 'turnb', col: '#3f6fd8' },
      { k: 'back', test: t => t.tag === 'backa', col: '#e0474c' },
      { k: 'back~b', test: t => t.tag === 'backb', col: '#3f6fd8' },
      { k: 'at~a', test: t => t.tag === 'A', col: '#ff9f43' },
      { k: 'at~t', test: t => t.tag === 'T', col: '#f8d24a' },
      { k: 'gc~g', test: t => t.tag === 'G', col: '#4cc38a' },
      { k: 'gc~c', test: t => t.tag === 'C', col: '#b07cf0' },
    ],
  },
};
