/* Shared by finished.html and testing.html: the sheet, and how it grew (rough → drafts, with the notes → now).
   Serials come from data/library.js. */
window.MADE = (function () {
  // Line weight: 1 = as built (light). The slider thickens every line, on screen and on paper.
  const texts = new Map(); let now = null;
  const weight = () => +APP.store.get("ltd.line", 1) || 1;
  const thicken = svg => svg.replace(/stroke-width="([\d.]+)"/g, (m, w) => (+w <= 4 ? `stroke-width="${Math.round(w * weight() * 100) / 100}"` : m));
  async function svgOf(src) {                                // the picture's text, or null when the page is opened from a file
    if (!texts.has(src)) texts.set(src, fetch(src).then(r => (r.ok ? r.text() : null)).catch(() => null));
    return texts.get(src);
  }
  async function paint(src, alt) {
    const page = document.getElementById("page"), box = document.getElementById("lineBox"), key = src + "@" + weight();
    if (now === key) return; now = key;
    const svg = weight() === 1 ? null : await svgOf(src);
    if (now !== key) return;
    page.innerHTML = `<img src="${svg ? "data:image/svg+xml;charset=utf-8," + encodeURIComponent(thicken(svg)) : APP.esc(src)}" alt="${APP.esc(alt)}" style="display:block;width:100%">`;
    if (box) box.hidden = location.protocol === "file:";
  }
  function slider(redraw) {
    const s = document.getElementById("line"); if (!s) return;
    s.value = weight();
    s.addEventListener("input", () => { APP.store.set("ltd.line", +s.value); redraw(); });
  }
  const answerOf = (code, reason) => ["", "younger", "older"].map(w => APP.latest(code, reason, w)).filter(Boolean).sort((a, b) => Date.parse(b.updated_at) - Date.parse(a.updated_at))[0] || null;
  function serialOf(src) {
    const items = (window.LTD_LIBRARY || { items: [] }).items;
    let it = items.find(i => i.src === src);
    // drafts/history/name.vN.svg of the version now is listed under the finished picture
    const m = !it && /history\/(.+)\.v(\d+)\.svg$/.exec(src);
    if (m) it = items.find(i => i.kind === "sheet" && i.name === m[1] && i.v === +m[2]);
    return it ? it.serial : "";
  }
  function show(sheet, step) {                              // step: which picture of the tree is on the paper
    const s = sheet.grown[step], tree = document.getElementById("tree");
    paint(s.src, sheet.title + ", " + s.label);
    document.getElementById("serial").textContent = serialOf(s.src);
    document.getElementById("said").textContent = s.note ? "💬 " + s.note : "";
    if (tree.dataset.of !== sheet.code) {
      tree.dataset.of = sheet.code;
      tree.innerHTML = sheet.grown.map((g, i) => `<button class="leaf" type="button" data-step="${i}"><img src="${APP.esc(g.src)}" alt="" loading="lazy"><small>${APP.esc(g.label)}</small><small class="serial">${APP.esc(serialOf(g.src))}</small></button>`).join("");
    }
    tree.querySelectorAll("[data-step]").forEach(b => b.setAttribute("aria-pressed", +b.dataset.step === step));
  }
  return { answerOf, show, slider, svgOf, thicken };
})();
