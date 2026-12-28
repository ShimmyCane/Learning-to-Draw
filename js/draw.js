/* Learning to Draw: draw straight on a sheet (draw.html?code=LD-K1).
   The sheet is the engine's SVG; the child's marks are on a canvas over it, in page units (850 × 1100), kept as strokes.
   Borrowed from Quick Detail: its pen colours, curves through the midpoints, "once a pen is seen, fingers only move the
   page", and two fingers to pinch. Drawings stay on this device (localStorage, one entry per sheet). */
(function () {
  "use strict";
  const COLORS = [["black", "#111111"], ["red", "#d1342b"], ["blue", "#2456c7"], ["green", "#1f8a4c"], ["yellow", "#e8b400"],
    ["magenta", "#c81e8c"], ["grey", "#808080"], ["orange", "#e8741c"], ["purple", "#6a3bb5"]];
  const WEIGHTS = [2, 5, 12, 28];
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

  const canvas = $("ink"), g = canvas.getContext("2d");
  g.setTransform(2, 0, 0, 2, 0, 0); g.lineCap = "round"; g.lineJoin = "round";
  let strokes = APP.store.get(KEY, []), undone = [], color = COLORS[0][1], width = WEIGHTS[1], erasing = false;
  let changed = false, live = null, penSeen = false, gesture = null;
  const touches = new Map();
  const view = { x: 0, y: 0, z: 1 };

  let msgTimer = 0;
  const say = t => { $("msg").textContent = t; clearTimeout(msgTimer); msgTimer = setTimeout(() => { $("msg").textContent = ""; }, 4000); };

  // ---------- painting ----------
  function style(s) {
    g.globalCompositeOperation = s.e ? "destination-out" : "source-over";
    g.strokeStyle = g.fillStyle = s.c; g.lineWidth = s.w;
  }
  // the piece of a stroke that ends at point i: a curve from midpoint to midpoint
  function piece(p, i) {
    g.beginPath();
    if (i === 0) { g.arc(p[0][0], p[0][1], g.lineWidth / 2, 0, 2 * Math.PI); g.fill(); return; }
    const mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
    const from = i === 1 ? p[0] : mid(p[i - 2], p[i - 1]), to = mid(p[i - 1], p[i]);
    g.moveTo(from[0], from[1]); g.quadraticCurveTo(p[i - 1][0], p[i - 1][1], to[0], to[1]);
    g.stroke();
  }
  function tail(p) {                                     // the last half step, up to where the pen lifted
    const n = p.length; if (n < 2) return;
    g.beginPath(); g.moveTo((p[n - 2][0] + p[n - 1][0]) / 2, (p[n - 2][1] + p[n - 1][1]) / 2); g.lineTo(p[n - 1][0], p[n - 1][1]); g.stroke();
  }
  function paint(s) { style(s); s.p.forEach((_, i) => piece(s.p, i)); tail(s.p); }
  function repaint() {
    g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, canvas.width, canvas.height); g.restore();
    strokes.forEach(paint);
  }
  function keep() {
    changed = true;
    try { localStorage.setItem(KEY, JSON.stringify(strokes)); }
    catch (e) { APP.logError("drawing not saved: " + e.message); say("This drawing is too big to keep. Tap 💾 to save a picture."); }
  }

  // ---------- the view ----------
  function show() { $("stage").style.transform = `translate(${view.x}px, ${view.y}px) scale(${view.z})`; }
  const EDGE = 8, room = () => $("desk").clientHeight - ($("tools").offsetHeight + 22);      // the tools float over the bottom of the desk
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
    const s = { c: color, w: erasing ? Math.max(width, 12) * 2 : width, e: erasing ? 1 : 0, p: [onPage(e)] };
    strokes.push(s); undone = []; live = { s, id: e.pointerId, pen: e.pointerType === "pen" };
    style(s); piece(s.p, 0);
  });
  $("desk").addEventListener("pointermove", e => {
    if (live && e.pointerId === live.id) {
      const events = e.getCoalescedEvents ? e.getCoalescedEvents() : [];
      (events.length ? events : [e]).forEach(ev => {
        const p = onPage(ev), pts = live.s.p, last = pts[pts.length - 1];
        if (Math.hypot(p[0] - last[0], p[1] - last[1]) < 0.8) return;
        pts.push(p); style(live.s); piece(pts, pts.length - 1);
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
    if (live && e.pointerId === live.id) { style(live.s); tail(live.s.p); live = null; keep(); }
    if (!touches.size) gesture = null;
  };
  $("desk").addEventListener("pointerup", end);
  $("desk").addEventListener("pointercancel", end);
  $("desk").addEventListener("contextmenu", e => e.preventDefault());
  $("desk").addEventListener("wheel", e => { e.preventDefault(); const [x, y] = onDesk(e); zoomAt(x, y, Math.exp(-e.deltaY * 0.002)); }, { passive: false });

  // ---------- tools ----------
  const POPS = [["colorBtn", "colors"], ["widthBtn", "weights"], ["moreBtn", "more"]];
  function closePops() { POPS.forEach(([b, p]) => { $(p).hidden = true; $(b).setAttribute("aria-expanded", "false"); }); }
  POPS.forEach(([b, p]) => $(b).addEventListener("click", () => { const open = $(p).hidden; closePops(); $(p).hidden = !open; $(b).setAttribute("aria-expanded", String(open)); }));
  function marks() {
    document.querySelectorAll("[data-c]").forEach(b => b.setAttribute("aria-pressed", String(!erasing && b.dataset.c === color)));
    document.querySelectorAll("[data-w]").forEach(b => b.setAttribute("aria-pressed", String(+b.dataset.w === width)));
    $("eraser").setAttribute("aria-pressed", String(erasing));
    $("colorNow").style.background = color; $("widthNow").style.width = $("widthNow").style.height = width + 4 + "px";
  }
  $("colors").innerHTML = COLORS.map(([n, c]) => `<button class="tool" type="button" data-c="${c}" aria-label="${n}"><i style="background:${c}"></i></button>`).join("") +
    `<label class="tool custom" aria-label="Any colour"><i style="background:conic-gradient(red, yellow, lime, cyan, blue, magenta, red)"></i><input type="color" id="any" value="#8a5a2e"></label>`;
  $("weights").innerHTML = WEIGHTS.map(w => `<button class="tool" type="button" data-w="${w}" aria-label="width ${w}"><i style="background:#111;width:${w + 2}px;height:${w + 2}px"></i></button>`).join("");
  $("colors").addEventListener("click", e => { const b = e.target.closest("[data-c]"); if (b) { color = b.dataset.c; erasing = false; marks(); closePops(); } });
  $("any").addEventListener("input", e => { color = e.target.value; erasing = false; marks(); });
  $("weights").addEventListener("click", e => { const b = e.target.closest("[data-w]"); if (b) { width = +b.dataset.w; marks(); closePops(); } });
  $("eraser").addEventListener("click", () => { erasing = !erasing; marks(); });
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
  marks(); repaint(); fit(); prepare();
})();
