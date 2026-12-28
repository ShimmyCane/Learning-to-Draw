/* Learning to Draw: draw straight on a sheet (draw.html?code=LD-K1).
   The sheet is the engine's SVG; the child's marks are on a canvas over it, in page units (850 × 1100), kept as strokes.
   Borrowed from Quick Detail: its pen colours, curves through the midpoints, "once a pen is seen, fingers only move the
   page", and two fingers to pinch. Drawings stay on this device (localStorage, one entry per sheet). */
(function () {
  "use strict";
  const PAL = window.LTD_PALETTES, BLACK = "#111111";
  // width for each tool, small to large, in page units
  const SIZES = { pen: [2, 5, 12, 28], marker: [16, 28, 44, 66], water: [30, 52, 80, 120], oil: [14, 26, 40, 60], rubber: [24, 36, 56, 90] };
  const WHEN = { morning: ["☀️ Morning", "6 to 12"], afternoon: ["🌤️ Afternoon", "12 to 5"], evening: ["🌇 Evening", "5 to 9"], night: ["🌙 Night", "9 to 6"] };
  const MAGIC = window.MAGIC, magicOf = t => MAGIC.find(m => m.id === t);
  const bandNow = () => { const h = new Date().getHours(); return Object.keys(PAL.bands).find(k => { const [a, b] = PAL.bands[k]; return a < b ? h >= a && h < b : h >= a || h < b; }) || "morning"; };
  const $ = id => document.getElementById(id);
  // ?s=serial: any drawing in the library, shown from its picture file
  const item = APP.param("s") && window.LTD_LIBRARY ? LTD_LIBRARY.items.find(i => i.serial === APP.param("s")) : null;
  const rc = item && item.src ? { code: item.code || item.serial, key: item.serial, title: item.title, src: item.src, name: item.serial, back: `set.html?set=${encodeURIComponent(item.col)}&s=${encodeURIComponent(item.serial)}` }
    : BANK.find(APP.param("code")) || window.LTD_SHEET;   // LTD_SHEET: an outing sheet, drawn ahead of time
  if (!rc) { location.replace("index.html"); return; }
  APP.init();
  const KEY = "ltd.ink." + (rc.key || rc.code);
  document.title = rc.title;
  $("back").href = rc.back || "sheet.html?code=" + rc.code;
  const sheetSvg = () => rc.svg || LTD.svg(rc);
  if (rc.src) $("sheet").innerHTML = `<img src="${APP.esc(rc.src)}${/^http/.test(location.protocol) ? "?v=" + LTD_VERSION.version : ""}" alt="${APP.esc(rc.title)}">`;
  else $("sheet").innerHTML = sheetSvg();

  const canvas = $("ink"), g = canvas.getContext("2d", { willReadFrequently: true });   // oil and water read the paint back
  g.setTransform(2, 0, 0, 2, 0, 0); g.lineCap = "round"; g.lineJoin = "round";
  let strokes = APP.store.get(KEY, []), undone = [], color = BLACK, size = 1, tool = "pen", erasing = false, mirror = false, row = "rainbow", band = bandNow();
  // each visit starts the Magic panel on the next card, round and round
  let card = APP.store.get("ltd.magic.next", 0) % MAGIC.length;
  APP.store.set("ltd.magic.next", (card + 1) % MAGIC.length);
  const chosen = {};                                    // the kind picked on each card
  let changed = false, live = null, penSeen = false, gesture = null;
  const touches = new Map();
  const view = { x: 0, y: 0, z: 1 };

  let msgTimer = 0;
  const say = t => { $("msg").textContent = t; clearTimeout(msgTimer); msgTimer = setTimeout(() => { $("msg").textContent = ""; }, 4000); };

  // ---------- painting (the brushes are in js/brushes.js) ----------
  function repaint() {
    g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, canvas.width, canvas.height); g.restore();
    strokes.forEach(s => BRUSHES.paint(g, s));
  }
  function keep() {
    changed = true;
    try { localStorage.setItem(KEY, JSON.stringify(strokes)); }
    catch (e) { APP.logError("drawing not saved: " + e.message); say("This drawing is too big to keep. Tap 💾 to save a picture."); }
  }

  // ---------- the view ----------
  function show() { $("stage").style.transform = `translate(${view.x}px, ${view.y}px) scale(${view.z})`; }
  const EDGE = 8, room = () => $("desk").clientHeight - ($("dock").offsetHeight + 18);      // the tools float over the bottom of the desk
  const fitZoom = () => Math.min(($("desk").clientWidth - 2 * EDGE) / 850, (room() - EDGE) / 1100);
  function fit() { view.z = fitZoom(); view.x = ($("desk").clientWidth - 850 * view.z) / 2; view.y = EDGE + (room() - EDGE - 1100 * view.z) / 2; show(); }
  function zoomAt(cx, cy, k) {                           // cx, cy in desk pixels
    const z = Math.max(fitZoom() * 0.8, Math.min(5, view.z * k)); k = z / view.z;
    view.x = cx - (cx - view.x) * k; view.y = cy - (cy - view.y) * k; view.z = z; show();
  }
  const onDesk = e => { const r = $("desk").getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  const onPage = e => { const r = canvas.getBoundingClientRect(); const f = n => Math.round(n * 10) / 10; return [f((e.clientX - r.left) / r.width * 850), f((e.clientY - r.top) / r.height * 1100)]; };

  // ---------- input ----------
  function drop() { if (live) { strokes.pop(); live = null; repaint(); } }
  $("desk").addEventListener("pointerdown", e => {
    e.preventDefault(); closePops();
    if (e.pointerType === "pen") penSeen = true;
    if (live && live.pen && e.pointerType !== "pen") return;           // the pen wins: a resting palm does nothing
    $("desk").setPointerCapture(e.pointerId);
    if (e.pointerType === "touch") {
      touches.set(e.pointerId, onDesk(e));
      if (touches.size >= 2) { drop(); gesture = { pinch: true }; return; }
      if (penSeen) { gesture = { pan: e.pointerId }; return; }
    } else if (e.pointerType === "mouse" && e.button !== 0) return;
    if (live || e.target !== canvas) return;
    const kind = erasing ? "rubber" : tool;
    const m = magicOf(kind);
    const s = { t: kind, c: color, w: (m ? m.w : SIZES[kind])[size], e: erasing ? 1 : 0, p: [onPage(e)], s: 1 + Math.floor(Math.random() * 1e6) };
    if (mirror) s.m = 1;
    if (m) {
      if (m.kinds) s.v = chosen[kind] || m.kinds[0][0];
      if (kind === "stamp") s.k = s.v;
      s.cols = rowNow().colours.slice(0, kind === "rainbow" ? 7 : 9);
    }
    strokes.push(s); undone = []; live = { s, id: e.pointerId, pen: e.pointerType === "pen" };
    BRUSHES.piece(g, s, 0);
  });
  $("desk").addEventListener("pointermove", e => {
    if (live && e.pointerId === live.id) {
      const events = e.getCoalescedEvents ? e.getCoalescedEvents() : [];
      (events.length ? events : [e]).forEach(ev => {
        const p = onPage(ev), pts = live.s.p, last = pts[pts.length - 1];
        if (Math.hypot(p[0] - last[0], p[1] - last[1]) < 0.8) return;
        pts.push(p); BRUSHES.piece(g, live.s, pts.length - 1);
      });
      return;
    }
    if (!touches.has(e.pointerId) || !gesture) return;
    const was = [...touches.values()].slice(0, 2), before = touches.get(e.pointerId);
    touches.set(e.pointerId, onDesk(e));
    const now = [...touches.values()].slice(0, 2);
    if (gesture.pinch && now.length === 2) {
      const mid = p => [(p[0][0] + p[1][0]) / 2, (p[0][1] + p[1][1]) / 2], len = p => Math.hypot(p[0][0] - p[1][0], p[0][1] - p[1][1]) || 1;
      const a = mid(was), b = mid(now);
      view.x += b[0] - a[0]; view.y += b[1] - a[1];
      zoomAt(b[0], b[1], len(now) / len(was));
    } else if (gesture.pan === e.pointerId) {
      const at = touches.get(e.pointerId); view.x += at[0] - before[0]; view.y += at[1] - before[1]; show();
    }
  });
  const end = e => {
    touches.delete(e.pointerId);
    if (live && e.pointerId === live.id) { BRUSHES.end(g, live.s); live = null; keep(); }
    if (!touches.size) gesture = null;
  };
  $("desk").addEventListener("pointerup", end);
  $("desk").addEventListener("pointercancel", end);
  $("desk").addEventListener("contextmenu", e => e.preventDefault());
  $("desk").addEventListener("wheel", e => { e.preventDefault(); const [x, y] = onDesk(e); zoomAt(x, y, Math.exp(-e.deltaY * 0.002)); }, { passive: false });

  // ---------- tools ----------
  const POPS = [["colorBtn", "colors"], ["widthBtn", "weights"], ["moreBtn", "more"], ["magicBtn", "magic"]];
  function closePops() { POPS.forEach(([b, p]) => { $(p).hidden = true; $(b).setAttribute("aria-expanded", "false"); }); }
  function openPop(b, p) { const open = $(p).hidden; closePops(); $(p).hidden = !open; $(b).setAttribute("aria-expanded", String(open)); }
  POPS.forEach(([b, p]) => $(b).addEventListener("click", () => openPop(b, p)));

  // the rows of colours: a rainbow, the picks for this time of day, and three rows of favourites
  const rows = () => [["rainbow", PAL.rows.rainbow], ["now", { name: WHEN[band][0], note: "Your colours for this time of day", colours: PAL.palettes[band].colours }],
    ["blues", PAL.rows.blues], ["opposites", PAL.rows.opposites], ["blends", PAL.rows.blends]];
  const rowNow = () => rows().find(r => r[0] === row)[1];
  const colours = () => rowNow().colours.concat(BLACK);
  function strip() {
    $("strip").innerHTML = `<button class="when" type="button" id="when" aria-label="Choose the colours">${rowNow().name.replace(" ", "\n")}</button>` +
      colours().map((c, i) => `<button class="tool" type="button" data-c="${c}" aria-label="colour ${i + 1}"><i style="background:${c}"></i></button>`).join("");
  }
  function palettes() {
    $("colors").innerHTML = `<h2>Colours</h2>` + rows().map(([k, v]) => `<button class="pal" type="button" data-row="${k}" aria-pressed="${k === row}"><span class="n">${v.name}<small>${v.note}</small></span>${v.colours.map(c => `<i style="background:${c}"></i>`).join("")}</button>`).join("") +
      `<label class="any">Any other colour <input type="color" id="any" value="#8a5a2e"></label>`;
  }

  // ---------- the magic cards, one at a time ----------
  const wave = (y, amp) => Array.from({ length: 41 }, (_, i) => [50 + i * 500 / 40, y - Math.sin(i / 40 * Math.PI * 2) * amp]);
  const bright = () => PAL.rows.rainbow.colours;
  function preview(m) {
    const x = $("sample").getContext("2d"), kind = chosen[m.id] || (m.kinds && m.kinds[0][0]);
    x.clearRect(0, 0, 600, 220);
    if (m.id === "mirror") {
      const half = [[295, 50], [200, 20], [110, 60], [130, 130], [210, 170], [295, 200]];
      x.strokeStyle = bright()[5]; x.lineWidth = 12; x.lineCap = x.lineJoin = "round";
      [half, half.map(p => [600 - p[0], p[1]])].forEach(h => { x.beginPath(); h.forEach((p, i) => x[i ? "lineTo" : "moveTo"](p[0], p[1])); x.stroke(); });
      return;
    }
    const s = { t: m.id, v: kind, w: m.w[1], c: bright()[{ knife: 0, chalk: 4, garden: 3, road: 2, weather: 4 }[m.id] ?? 5], s: 7, p: wave(120, m.id === "fireworks" ? 20 : 45), cols: bright() };
    if (m.id === "stamp") s.k = kind;
    BRUSHES.paint(x, s);
  }
  function magic() {
    const m = MAGIC[card], kind = chosen[m.id] || (m.kinds && m.kinds[0][0]);
    $("magicName").textContent = m.name; $("magicTip").textContent = m.tip;
    $("stamps").innerHTML = (m.kinds || []).map(([k, icon, label]) => `<button class="tool" type="button" data-k="${k}" aria-label="${label}" aria-pressed="${k === kind}"><b>${icon}</b>${label}</button>`).join("");
    $("dots").innerHTML = MAGIC.map((d, i) => `<button type="button" data-card="${i}" aria-label="${d.name}" aria-pressed="${i === card}"></button>`).join("");
    preview(m);
  }
  // picking up the card on show
  function take(kind) {
    const m = MAGIC[card];
    if (m.id === "mirror") { mirror = !mirror; marks(); return; }
    if (kind) chosen[m.id] = kind;
    tool = m.id; erasing = false; magic(); marks();
  }
  const turn = by => { card = (card + by + MAGIC.length) % MAGIC.length; magic(); };

  function marks() {
    document.querySelectorAll("#strip [data-c]").forEach(b => b.setAttribute("aria-pressed", String(!erasing && b.dataset.c === color)));
    document.querySelectorAll("[data-w]").forEach(b => b.setAttribute("aria-pressed", String(+b.dataset.w === size)));
    document.querySelectorAll("[data-t]").forEach(b => b.setAttribute("aria-pressed", String(!erasing && b.dataset.t === tool)));
    $("magicBtn").setAttribute("aria-pressed", String(mirror || (!erasing && !!magicOf(tool))));
    $("pick").setAttribute("aria-pressed", String(MAGIC[card].id === "mirror" ? mirror : !erasing && tool === MAGIC[card].id)); $("mirrorLine").hidden = !mirror;
    $("eraser").setAttribute("aria-pressed", String(erasing));
    $("colorNow").style.background = color; $("widthNow").style.width = $("widthNow").style.height = 6 + size * 6 + "px";
  }
  function pickColour(c) { color = c; erasing = false; marks(); }
  $("strip").addEventListener("click", e => {
    if (e.target.closest("#when")) { openPop("colorBtn", "colors"); return; }
    const b = e.target.closest("[data-c]"); if (b) { closePops(); pickColour(b.dataset.c); }
  });
  $("colors").addEventListener("click", e => {
    const b = e.target.closest("[data-row]"); if (!b) return;
    row = b.dataset.row; strip(); palettes(); pickColour(colours()[0]); closePops();
  });
  $("colors").addEventListener("input", e => { if (e.target.id === "any") pickColour(e.target.value); });
  $("kinds").addEventListener("click", e => { const b = e.target.closest("[data-t]"); if (b) { tool = b.dataset.t; erasing = false; closePops(); marks(); } });
  $("magic").addEventListener("click", e => {
    const d = e.target.closest("[data-card]"), k = e.target.closest("[data-k]");
    if (e.target.closest("#prev")) turn(-1);
    else if (e.target.closest("#next")) turn(1);
    else if (d) { card = +d.dataset.card; magic(); }
    else if (k) { take(k.dataset.k); closePops(); }
    else if (e.target.closest("#pick")) { take(); closePops(); }
  });
  let swipe = null;                                     // a finger across the card turns it too
  $("pick").addEventListener("pointerdown", e => { swipe = e.clientX; });
  $("pick").addEventListener("pointerup", e => { if (swipe !== null && Math.abs(e.clientX - swipe) > 40) { turn(e.clientX < swipe ? 1 : -1); e.stopPropagation(); $("pick").dataset.swiped = 1; } swipe = null; });
  $("pick").addEventListener("click", e => { if ($("pick").dataset.swiped) { delete $("pick").dataset.swiped; e.stopPropagation(); } });
  $("weights").innerHTML = [0, 1, 2, 3].map(i => `<button class="tool" type="button" data-w="${i}" aria-label="size ${i + 1}"><i style="background:#111;width:${6 + i * 8}px;height:${6 + i * 8}px"></i></button>`).join("");
  $("weights").addEventListener("click", e => { const b = e.target.closest("[data-w]"); if (b) { size = +b.dataset.w; marks(); closePops(); } });
  $("eraser").addEventListener("click", () => { erasing = !erasing; closePops(); marks(); });
  strip(); palettes(); magic();
  color = colours()[0];
  if (window.ResizeObserver) new ResizeObserver(() => { document.documentElement.style.setProperty("--dock", $("dock").offsetHeight + "px"); }).observe($("dock"));
  $("undo").addEventListener("click", () => { if (!strokes.length) return; undone.push(strokes.pop()); repaint(); keep(); });
  $("redo").addEventListener("click", () => { if (!undone.length) return; strokes.push(undone.pop()); repaint(); keep(); });
  $("clear").addEventListener("click", () => { closePops(); if (!strokes.length || !confirm("Start this sheet again? Your drawing will be removed.")) return; strokes = []; undone = []; repaint(); keep(); });
  const centre = k => zoomAt($("desk").clientWidth / 2, $("desk").clientHeight / 2, k);
  $("zoomIn").addEventListener("click", () => centre(1.4));
  $("zoomOut").addEventListener("click", () => centre(1 / 1.4));
  $("fit").addEventListener("click", () => { closePops(); fit(); });

  // a picture of the sheet with the drawing on it: kept as a file, or handed to the iPad's share sheet
  function picture() {
    const draw = img => new Promise((res, rej) => {
      const c = document.createElement("canvas"); c.width = 1700; c.height = 2200;
      const x = c.getContext("2d"); x.fillStyle = "#fff"; x.fillRect(0, 0, 1700, 2200);
      x.drawImage(img, 0, 0, 1700, 2200); x.globalCompositeOperation = "multiply"; x.drawImage(canvas, 0, 0);
      c.toBlob(b => (b ? res(b) : rej(new Error("no picture"))), "image/png");
    });
    if (rc.src) { const img = $("sheet").firstChild; return img.decode().then(() => draw(img)); }
    const img = new Image();
    img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(sheetSvg().replace('width="8.5in" height="11in"', 'width="1700" height="2200"'));
    return img.decode().then(() => draw(img));
  }
  const fileName = () => (rc.name || rc.code) + ".png";
  function download(blob) {
    const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = fileName(); document.body.append(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 5000);
  }
  const failed = e => { APP.logError("picture: " + e.message); say("Could not make the picture." + (location.protocol === "file:" ? " Open the web page to save." : "")); };
  // made ahead of the tap where possible: iPad only opens the share sheet straight after a tap
  let ready = null;
  const prepare = () => { ready = null; picture().then(b => { ready = b; }, () => { ready = null; }); };
  function savePicture() { closePops(); picture().then(b => { download(b); say("Saved."); }, failed); }
  function sharePicture() {
    closePops();
    const send = blob => {
      const file = new File([blob], fileName(), { type: "image/png" });
      if (!(navigator.canShare && navigator.canShare({ files: [file] }))) { download(blob); say("Sharing is not available here, so it was saved."); return; }
      navigator.share({ files: [file] }).catch(e => { if (e.name !== "AbortError") { download(blob); say("Could not share, so it was saved."); APP.logError("share: " + e.message); } });
    };
    if (ready) send(ready); else picture().then(send, failed);
  }
  $("saveTop").addEventListener("click", savePicture);
  $("saveDone").addEventListener("click", savePicture);
  $("shareTop").addEventListener("click", sharePicture);
  $("desk").addEventListener("pointerup", () => setTimeout(prepare, 0));
  ["undo", "redo", "clear"].forEach(id => $(id).addEventListener("click", prepare));

  // ---------- done: one question, and nobody has to answer it ----------
  $("faces").innerHTML = BANK.FACES.map(([n, f, t]) => `<button class="tool" type="button" data-face="${n}" aria-label="${t}" aria-pressed="false">${f}</button>`).join("");
  $("done").addEventListener("click", () => { closePops(); if (!changed && !strokes.length) { location.href = $("back").href; return; } $("ask").hidden = false; $("faces").firstChild.focus(); });
  $("faces").addEventListener("click", e => {
    const b = e.target.closest("[data-face]"); if (!b) return;
    APP.addReview({ code: rc.code, kind: "rating", reason: "like", who: APP.who(), score: +b.dataset.face });
    document.querySelectorAll("[data-face]").forEach(x => x.setAttribute("aria-pressed", String(x === b)));
  });
  $("keepDrawing").addEventListener("click", () => { $("ask").hidden = true; });
  document.addEventListener("keydown", e => { if (e.key === "Escape") { $("ask").hidden = true; closePops(); } });

  window.addEventListener("resize", fit);
  document.documentElement.style.setProperty("--dock", $("dock").offsetHeight + "px");
  marks(); repaint(); fit(); prepare();
})();
