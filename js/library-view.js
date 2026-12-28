/* The library on screen (index.html, set.html): every image from data/library.js, its stage after this device's
   own verdicts, and its picture. First Sheets have no file: they are drawn in the browser from data/catalog.js. */
window.LIB = (function () {
  const data = window.LTD_LIBRARY || { collections: [], items: [] }, { esc } = APP;
  const items = data.items, bySerial = new Map(items.map(i => [i.serial, i]));
  const collections = data.collections.slice().sort((a, b) => (b.id === "tide") - (a.id === "tide"));   // the newest series first
  const answer = (code, reason) => ["", "younger", "older"].map(w => APP.latest(code, reason, w)).filter(Boolean).sort((a, b) => Date.parse(b.updated_at) - Date.parse(a.updated_at))[0] || null;
  // A verdict tapped on this device wins over the built value. Old versions, the archive and drops stay as built.
  function stage(it) {
    const was = it.stage;
    if (!it.code || was === "superseded" || was === "archived" || was === "dropped") return was;
    if (it.code.startsWith("SKETCH-")) {
      const p = answer(it.code, "pick");
      if (!p || !["waiting", "picked", "notpicked", "review"].includes(was)) return was;
      return p.score === 1 ? "picked" : "notpicked";
    }
    const f = answer(it.code, "final"), h = answer(it.code, "heart");
    if (h && h.score === 1 && (!f || Date.parse(h.updated_at) >= Date.parse(f.updated_at))) return "posted";
    if (f) return f.score === 2 ? (was === "posted" && !h ? "posted" : "kept") : f.score === 1 ? "working" : "dropped";
    return h && h.score === 0 && was === "posted" ? "kept" : was;
  }
  const rejected = it => ["dropped", "notpicked"].includes(stage(it));
  const current = it => it.stage !== "superseded" && !((it.kind === "sheet" || it.kind === "bank") && it.latest === false);
  const WORD = { posted: "approved", kept: "kept", review: "in review", working: "being reworked", waiting: "rough idea", picked: "liked", notpicked: "not picked", superseded: "earlier drawing", dropped: "dropped", archived: "archived" };

  const recipe = it => !it.src && window.BANK ? BANK.find(it.code) : null;
  // the version on the picture's address, so a device does not show an old drawing (web only)
  const src = it => it.src && /^http/.test(location.protocol) && window.LTD_VERSION ? it.src + "?v=" + LTD_VERSION.version : it.src;
  const tag = (it, alt = it.title) => it.src
    ? `<img src="${esc(src(it))}" alt="${esc(alt)}" loading="lazy" decoding="async">`
    : `<img data-draw="${esc(it.serial)}" alt="${esc(alt)}">`;
  // draw the First Sheets inside an element as they scroll into view
  function draw(box) {
    box.querySelectorAll("img[data-draw]").forEach(img => {
      const it = bySerial.get(img.dataset.draw), rc = it && recipe(it); img.removeAttribute("data-draw");
      if (rc) APP.lazyThumb(img, rc.code, () => LTD.svg(rc), 280);
    });
  }
  const link = it => `set.html?set=${encodeURIComponent(it.col)}&s=${encodeURIComponent(it.serial)}`;
  return { collections, items, bySerial, stage, rejected, current, recipe, src, tag, draw, link, WORD, loaded: !!window.LTD_LIBRARY };
})();
