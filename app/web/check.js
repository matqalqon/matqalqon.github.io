// ===== the homework checker (owner 2027-01-02, Jira MAT-48 step 2): compares each answer with the teacher's answer key, on the
// teacher's own device, free, for every subject. Inlined by build/build_site.py after reader.js, before hw.js.
// The key is the reference: the checker never invents a right answer. What it compares:
//   choices   "B", "b)", "(c)" — the letter of a test answer
//   numbers   every number in the key must be in the answer (decimal comma or dot, fractions 1/3, 2·10^3 as written)
//   words     the key's words in the answer, Uzbek apostrophes and letter case ignored, word endings trimmed
//   meaning   optional, on request: a small model for 50+ languages (paraphrase-multilingual-MiniLM-L12-v2, about 120 MB once,
//             then kept by the browser) finds written answers close in sense to the key when the words differ (another language,
//             other words). It can only mark them 'partly' for the teacher to read: it cannot tell "the lungs pump blood" from
//             "the heart pumps blood" (measured 2027-01-02: 0.85 alike), so it never makes an answer right
// A key can list several accepted answers, one per "|". The verdict is a suggestion: the teacher confirms every grade.
// MQCHECK.compare(answer, key) → { v: 'ok' | 'part' | 'no' | 'none', s: 0…1, how: 'choice' | 'number' | 'words' | 'meaning' | 'same' }
// MQCHECK.mark(tasks, answers, keys, max) → { per: [{ n, v, s, how }], points, checked }
const MQCHECK = (() => {
  const norm = t => String(t || '').toLowerCase().replace(/\$+/g, ' ').replace(/\\(?:left|right|,|;|!|quad)/g, ' ').replace(/[ʻʼ‘’`´]/g, "'")
    .replace(/ё/g, 'е').replace(/[«»"“”]/g, ' ').replace(/\s+/g, ' ').trim();
  const flat = t => norm(t).replace(/\\cdot|\\times|·|×/g, '*').replace(/\\frac\{([^{}]*)\}\{([^{}]*)\}/g, '($1)/($2)').replace(/[{}\s]/g, '').replace(/\((-?\d+(?:[.,]\d+)?)\)/g, '$1').replace(/,(?=\d)/g, '.');
  const CH = /^\(?\s*([a-e]|[абвгд])\s*[).]?$/i;
  const choice = t => { const m = norm(t).replace(/^(?:javob|ответ|answer)\s*[:\-]?\s*/, '').match(CH); return m ? m[1].replace('а', 'a').replace('б', 'b').replace('в', 'c').replace('г', 'd').replace('д', 'e') : null; };
  const nums = t => { const s = flat(t); const out = [];
    for (const m of s.matchAll(/(?:(?<![\w)])-)?\d+(?:\.\d+)?(?:\/\d+(?:\.\d+)?)?(?:\*10\^\(?-?\d+\)?)?/g)) { let x = m[0], e = 0;
      const p = x.match(/\*10\^\(?(-?\d+)\)?$/); if (p) { e = +p[1]; x = x.slice(0, p.index); }
      const v = x.includes('/') ? +x.split('/')[0] / +x.split('/')[1] : +x; if (isFinite(v)) out.push(v * Math.pow(10, e)); }
    return out; };
  const near = (a, b) => Math.abs(a - b) <= 1e-9 + 5e-3 * Math.max(Math.abs(a), Math.abs(b)) * (Number.isInteger(a) && Number.isInteger(b) ? 0 : 1);
  const STOP = new Set('va bilan uchun bu u ham yoki emas esa deb bir the and of to in a an is are was for on by или и в на с по не это что как the'.split(' '));
  const words = t => norm(t).replace(/[^\p{L}\p{N}' ]+/gu, ' ').split(' ').filter(w => w.length > 2 && !STOP.has(w)).map(w => w.replace(/'/g, '').slice(0, 6));
  function one(ans, key) {
    const a = String(ans || '').trim(), k = String(key || '').trim();
    if (!k) return { v: 'none', s: 0, how: '' };
    if (!a) return { v: 'no', s: 0, how: 'empty' };
    if (flat(a) === flat(k)) return { v: 'ok', s: 1, how: 'same' };
    const kc = choice(k); if (kc) { const ac = choice(a) || (norm(a).match(/(?:^|[\s(])([a-e])\s*[).]/) || [])[1]; return ac === kc ? { v: 'ok', s: 1, how: 'choice' } : { v: 'no', s: 0, how: 'choice' }; }
    const kn = nums(k), kw = words(k);
    if (kn.length && (kw.length <= 2 || /^[\s\d.,+\-*/^()=a-z\\{}$]*$/i.test(norm(k)))) {   // a number answer (maybe "x = 3", "12 m/s")
      const an = nums(a); const hit = kn.filter(x => an.some(y => near(x, y))).length, extra = an.length > kn.length + 1;
      const s = hit / kn.length; return { v: s === 1 && !extra ? 'ok' : s > 0 ? 'part' : 'no', s: extra && s === 1 ? 0.75 : s, how: 'number' }; }
    const aw = new Set(words(a)); if (!kw.length) return { v: 'part', s: 0.5, how: 'words' };
    let hit = kw.filter(w => aw.has(w) || [...aw].some(x => x.length >= 4 && w.length >= 4 && (x.startsWith(w.slice(0, 4)) || w.startsWith(x.slice(0, 4))))).length;
    if (kn.length) { const an = nums(a); hit += kn.filter(x => an.some(y => near(x, y))).length; }
    const s = hit / (kw.length + kn.length);
    return { v: s >= 0.8 ? 'ok' : s >= 0.4 ? 'part' : 'no', s, how: 'words' };
  }
  const compare = (ans, key) => { const ks = String(key || '').split('|').map(x => x.trim()).filter(Boolean);
    if (!ks.length) return { v: 'none', s: 0, how: '' };
    return ks.map(k => one(ans, k)).sort((x, y) => y.s - x.s)[0]; };
  // the meaning model (on request): sentence embeddings, cosine similarity; EMB can be replaced by the tests
  let EMB = null, loading = null;
  const V = '@huggingface/transformers@4.4.0', MODEL = 'Xenova/paraphrase-multilingual-MiniLM-L12-v2';
  async function embedder(progress) {
    if (EMB) return EMB;
    if (!loading) loading = import('https://cdn.jsdelivr.net/npm/' + V).then(async T => {
      const fe = await T.pipeline('feature-extraction', MODEL, { dtype: 'q8', device: 'wasm', progress_callback: p => progress && p.status === 'progress' && progress(p.progress / 100) });
      EMB = async list => { const out = await fe(list.map(norm), { pooling: 'mean', normalize: true }); return out.tolist(); };
      return EMB; }).catch(e => { loading = null; throw e; });
    return loading;
  }
  const cos = (x, y) => x.reduce((s, v, i) => s + v * y[i], 0);
  // written answers the words left unsure get a second look by meaning; numbers and choices are never judged by meaning
  async function byMeaning(pairs, progress) {
    const todo = pairs.filter(p => p.r && p.r.how === 'words' && p.r.v !== 'ok' && p.a && p.k);
    if (!todo.length) return 0;
    const f = await embedder(progress);
    for (const p of todo) { const ks = p.k.split('|').map(x => x.trim()).filter(Boolean); const [va, ...vk] = await f([p.a, ...ks]);
      const c = Math.max(...vk.map(v => cos(va, v)));
      // measured in the browser on Uzbek, Russian and English pairs (2027-01-02): the same sense 0.33–0.76, other topics 0.19–0.33
      p.c = c; if (c >= 0.45 && p.r.v === 'no') p.r = { v: 'part', s: 0.5, how: 'meaning', c }; }
    return todo.length;
  }
  function mark(tasks, answers, keys, max) {
    const per = (tasks || []).map(t => { const k = (keys || []).find(x => x.n === t.n), a = (answers || []).find(x => x.n === t.n);
      return { n: t.n, a: a ? a.text : '', k: k ? k.key : '', r: compare(a ? a.text : '', k ? k.key : '') }; });
    const had = per.filter(p => p.r.v !== 'none');
    const sum = had.reduce((s, p) => s + (p.r.v === 'ok' ? 1 : p.r.v === 'part' ? 0.5 : 0), 0);
    const points = had.length ? Math.round(sum / had.length * (max || 5) * 2) / 2 : null;   // to the half point
    return { per, points, checked: had.length };
  }
  return { compare, mark, byMeaning, embedder, set emb(f) { EMB = f; }, norm };
})();
window.MQCHECK = MQCHECK;
