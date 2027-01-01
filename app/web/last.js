/* The last lesson opened, on any subject (owner, 2027-01-01: "this always is on and it says davom etish always. The app needs to
   actually save last lesson and show that lesson and davom etish accordingly"). A plain script, inline at the top of every page
   (build/build_site.py), like theme.js. Each lesson page calls MQLAST.set(...) when a lesson is on screen; the home page's big tile
   (app/app.js renderHome) reads MQLAST.get() and opens that lesson again. Kept on the device: localStorage "matqalqon-last".
   A record: { s: subject key, t: lesson title {uz,ru,en}, c: course {uz,ru,en} (optional), p: progress 0..1 (optional),
   h: the page and its hash, at: time }. */
(function () {
  if (window.MQLAST) return;
  var KEY = 'matqalqon-last';
  var SUBJ = { math: { uz: 'Matematika', ru: 'Математика', en: 'Mathematics' }, phys: { uz: 'Fizika', ru: 'Физика', en: 'Physics' },
    hist: { uz: 'Tarix', ru: 'История', en: 'History' }, bio: { uz: 'Biologiya', ru: 'Биология', en: 'Biology' },
    it: { uz: 'Axborot texnologiyalari', ru: 'Информационные технологии', en: 'Information technology' },
    pc: { uz: 'Kompyuter savodxonligi', ru: 'Компьютерная грамотность', en: 'Computer literacy' } };
  function page() { var p = location.pathname.split('/').pop() || 'index.html'; return p + location.hash; }
  window.MQLAST = {
    SUBJ: SUBJ,
    set: function (o) { try { o.h = o.h || page(); o.at = Date.now(); localStorage.setItem(KEY, JSON.stringify(o)); } catch (e) {} },
    get: function () { try { var o = JSON.parse(localStorage.getItem(KEY) || 'null'); return o && o.h && o.t ? o : null; } catch (e) { return null; } }
  };
})();
