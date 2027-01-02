// ===== the homework reader (owner 2027-01-02, Jira MAT-48): reads every kind of file on the teacher's or student's own
// device, free and without limits, nothing sent to a server. It replaced the paid Claude API reading (supabase/functions/hw-read).
// Inlined by build/build_site.py before hw.js. Each library loads from the CDN only when a file of its kind is read:
//   PDF        pdf.js (Mozilla): the text layer; a page with no text (a scan) is drawn and recognised like a photo
//   photos     Tesseract.js: printed text in Uzbek (Latin), Russian and English
//   .docx      mammoth: the text of a Word document
//   .pptx      JSZip: the text of each slide, in slide order
//   .txt .md   as it is
// MQREAD.read(files) → { text, pages: [{ name, text }], failed: [names] }; MQREAD.items(text) → [{ n, text }] split at the task numbers.
const MQREAD = (() => {
  const CDN = 'https://cdn.jsdelivr.net/npm/';
  const V = { pdf: 'pdfjs-dist@6.5.438', tes: 'tesseract.js@7.0.0', core: 'tesseract.js-core@7.0.0', mam: 'mammoth@1.13.1', zip: 'jszip@3.10.2' };
  const LANGS = ['uzb', 'rus', 'eng'];
  const once = {};
  const script = (key, src, glob) => once[key] || (once[key] = new Promise((ok, no) => {
    if (window[glob]) return ok(window[glob]);
    const s = document.createElement('script'); s.src = src; s.onload = () => window[glob] ? ok(window[glob]) : no(new Error(glob + ' did not load')); s.onerror = () => no(new Error(src)); document.head.appendChild(s);
  }));
  const pdfjs = () => once.pdf || (once.pdf = import(CDN + V.pdf + '/build/pdf.min.mjs').then(m => { m.GlobalWorkerOptions.workerSrc = CDN + V.pdf + '/build/pdf.worker.min.mjs'; return m; }));
  let ocrW = null;
  async function ocr(img, progress) {
    const T = await script('tes', CDN + V.tes + '/dist/tesseract.min.js', 'Tesseract');
    if (!ocrW) ocrW = T.createWorker(LANGS, 1, { workerPath: CDN + V.tes + '/dist/worker.min.js', corePath: CDN + V.core, errorHandler: () => {},   // a picture it cannot open rejects recognize() below, which read() reports; no stray page error   // the language files come from the library's default, CDN @tesseract.js-data/<lang>/4.0.0_best_int
      logger: m => progress && m.status && progress(m.status, m.progress || 0) }).catch(e => { ocrW = null; throw e; });
    const w = await ocrW; const { data } = await w.recognize(img); return (data && data.text) || '';
  }
  const kind = f => { const n = (f.name || '').toLowerCase(), t = f.type || '';
    return t === 'application/pdf' || n.endsWith('.pdf') ? 'pdf' : t.startsWith('image/') || /\.(png|jpe?g|webp|bmp|gif)$/.test(n) ? 'img'
      : n.endsWith('.docx') ? 'docx' : n.endsWith('.pptx') ? 'pptx' : t.startsWith('text/') || /\.(txt|md|csv|tex)$/.test(n) ? 'txt' : ''; };
  async function readPdf(f, progress) {
    const P = await pdfjs(); const doc = await P.getDocument({ data: new Uint8Array(await f.arrayBuffer()) }).promise; const out = [];
    for (let i = 1; i <= doc.numPages; i++) {
      const pg = await doc.getPage(i); const tc = await pg.getTextContent();
      let lines = [], y = null, line = '';
      for (const it of tc.items) { if (y !== null && it.transform && Math.abs(it.transform[5] - y) > 2) { lines.push(line); line = ''; } line += it.str + (it.hasEOL ? '\n' : ''); if (it.transform) y = it.transform[5]; }
      lines.push(line); let text = lines.join('\n').replace(/\n{3,}/g, '\n\n').trim();
      if (text.replace(/\s/g, '').length < 15) {   // a scanned page: draw it and recognise it
        const vp = pg.getViewport({ scale: 2 }); const c = document.createElement('canvas'); c.width = vp.width; c.height = vp.height;
        await pg.render({ canvasContext: c.getContext('2d'), viewport: vp, canvas: c }).promise; text = (await ocr(c, progress)).trim(); }
      out.push(text); if (progress) progress('pdf', i / doc.numPages);
    }
    return out.join('\n\n');
  }
  async function readDocx(f) { const M = await script('mam', CDN + V.mam + '/mammoth.browser.min.js', 'mammoth'); return (await M.extractRawText({ arrayBuffer: await f.arrayBuffer() })).value || ''; }
  async function readPptx(f) {
    const Z = await script('zip', CDN + V.zip + '/dist/jszip.min.js', 'JSZip'); const z = await Z.loadAsync(await f.arrayBuffer());
    const slides = Object.keys(z.files).filter(n => /^ppt\/slides\/slide\d+\.xml$/.test(n)).sort((a, b) => +a.match(/(\d+)\.xml$/)[1] - +b.match(/(\d+)\.xml$/)[1]);
    const out = [];
    for (const n of slides) { const x = new DOMParser().parseFromString(await z.file(n).async('string'), 'application/xml');
      const ps = [...x.getElementsByTagNameNS('*', 'p')].map(p => [...p.getElementsByTagNameNS('*', 't')].map(t => t.textContent).join('')).filter(s => s.trim());
      out.push(ps.join('\n')); }
    return out.join('\n\n');
  }
  async function read(files, progress) {
    const pages = [], failed = [];
    for (const f of files) {
      const k = kind(f);
      try { const text = k === 'pdf' ? await readPdf(f, progress) : k === 'img' ? await ocr(f, progress) : k === 'docx' ? await readDocx(f) : k === 'pptx' ? await readPptx(f) : k === 'txt' ? await f.text() : null;
        if (text === null || !text.trim()) failed.push(f.name || '?'); else pages.push({ name: f.name || '', text: text.replace(/\r/g, '').trim() }); }
      catch (e) { failed.push(f.name || '?'); }
    }
    return { text: pages.map(p => p.text).join('\n\n'), pages, failed };
  }
  // split at the task numbers: "1.", "2)", "3-masala", "Задача 4", "Task 5", "№6"; no numbers → one task per paragraph
  const NUM = /^\s*(?:(?:№|#)\s*(\d{1,3})\b[.):]?|(\d{1,3})\s*(?:[.)]|-\s*(?:masala|misol|topshiriq|savol)\b)|(?:masala|misol|topshiriq|savol|задача|задание|пример|вопрос|task|exercise|problem|question)\s*(\d{1,3})\b[.):]?)\s*/i;
  function items(text) {
    const lines = String(text || '').split('\n'), out = [];
    for (const l of lines) { const m = l.match(NUM);
      if (m) out.push({ n: +(m[1] || m[2] || m[3]), text: l.slice(m[0].length).trim() });
      else if (out.length) out[out.length - 1].text += (out[out.length - 1].text ? '\n' : '') + l; }
    if (out.length) return out.map(x => ({ n: x.n, text: x.text.replace(/\n{2,}/g, '\n').trim() })).filter(x => x.text);
    return String(text || '').split(/\n\s*\n/).map(s => s.trim()).filter(Boolean).map((s, i) => ({ n: i + 1, text: s }));
  }
  return { read, items, kind };
})();
window.MQREAD = MQREAD;
