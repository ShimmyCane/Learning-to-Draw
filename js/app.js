/* Shared page helpers: saving on this device, reviews (synced to Supabase when signed in with the family account),
   printing a list of Letter portrait pages (one- or two-sided), and small pictures of the sheets.
   Settings come from js/config.js (window.APP_CONFIG). Everything works without the database. */
(function (root) {
  "use strict";
  const C = root.APP_CONFIG || {};
  const KEY = (C.prefix || "app") + ".reviews";

  // ---------- errors: kept on this device, shown on the grown-ups page ----------
  const ERR = (C.prefix || "app") + ".errors";
  const errors = () => { try { return JSON.parse(localStorage.getItem(ERR)) || []; } catch (e) { return []; } };
  function logError(msg) {
    console.warn(msg);
    try { localStorage.setItem(ERR, JSON.stringify(errors().concat(new Date().toLocaleString() + "  " + msg).slice(-20))); } catch (e) { /* nowhere to keep it */ }
    emit("onSync");
  }
  const clearErrors = () => { try { localStorage.removeItem(ERR); } catch (e) { /* nothing to clear */ } };
  root.addEventListener("error", e => logError(e.message + (e.filename ? " (" + e.filename.split("/").pop() + ":" + e.lineno + ")" : "")));
  root.addEventListener("unhandledrejection", e => logError(String(e.reason)));

  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { logError("Could not save on this device: " + e.message); return false; } }
  };
  const param = k => new URLSearchParams(location.search).get(k);
  const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

  // ---------- reviews ----------
  // rating with a reason: "like" (3 loved it, 2 fine, 1 not for me), "heart" on an idea (1 or 0), "sketch" (1 yes, 0 no).
  // A rating without a reason is from the old site (1 too easy, 2 just right, 3 too hard). flag = a note, open until done.
  const NOTE = "SITE";
  const reviews = () => store.get(KEY, []);
  // Postgres returns timestamps as "…+00:00" and this device writes "…Z": compare them as real times, not text.
  const iso = v => (v ? new Date(v).toISOString() : null);
  const keyOf = r => r.code + ":" + r.kind + ":" + iso(r.created_at);
  const openFlags = () => reviews().filter(r => r.kind === "flag" && r.status === "open");
  function addReview({ code, kind, reason = "", who = "", score = null, note = "" }) {
    const now = new Date().toISOString();
    let list = reviews();
    // one rating of each sort per sheet and child: a new one replaces the old one. Notes and prints always add a row.
    const old = kind === "printed" || code === NOTE || (kind === "flag" && code.startsWith("FINAL-")) ? null : list.find(r => r.code === code && r.kind === kind && (kind === "flag" ? r.status === "open" : r.who === who && (r.reason || "") === reason));
    const row = { code, kind, reason, who, score, note, status: kind === "flag" ? "open" : "done", resolution: "", created_at: old ? old.created_at : now, updated_at: now, resolved_at: null, synced: false };
    if (old) list = list.filter(r => r !== old);
    list.push(row); store.set(KEY, list); syncSoon();
    emit("onReviews");
    return row;
  }
  function resolveFlag(row, status = "fixed", resolution = "") {
    const now = new Date().toISOString();
    store.set(KEY, reviews().map(r => (keyOf(r) === keyOf(row) ? Object.assign({}, r, { status, resolution, resolved_at: now, updated_at: now, synced: false }) : r)));
    syncSoon(); emit("onReviews");
  }
  // change the words of a note already saved (the row keeps its created_at, so the database updates it)
  function editFlag(row, note) {
    const now = new Date().toISOString();
    store.set(KEY, reviews().map(r => (keyOf(r) === keyOf(row) ? Object.assign({}, r, { note, updated_at: now, synced: false }) : r)));
    syncSoon(); emit("onReviews");
  }
  const latest = (code, reason, who) => reviews().filter(r => r.code === code && r.kind === "rating" && (r.reason || "") === reason && r.who === who).sort((a, b) => Date.parse(b.updated_at) - Date.parse(a.updated_at))[0] || null;
  const who = () => store.get("ltd.who", "");                    // who is drawing on this device: "", "younger" or "older"
  const hearts = code => ["", "younger", "older"].filter(w => { const r = latest(code, "heart", w); return r && r.score === 1; }).length;

  // ---------- the database (optional) ----------
  const sync = { sb: null, session: null, state: "device", message: "This device only." };
  const ok = () => !!(C.url && C.key && C.table);
  const withTimeout = (p, ms = C.timeoutMs || 8000) => Promise.race([p, new Promise((_, rej) => setTimeout(() => rej(new Error("Timed out after " + ms / 1000 + "s")), ms))]);
  function loadScript(src) {
    return new Promise((res, rej) => { const s = document.createElement("script"); s.src = src; s.onload = res; s.onerror = () => rej(new Error("Could not load the database library (offline?)")); document.head.append(s); });
  }
  async function ensureSb() {
    if (sync.sb) return sync.sb;
    if (!ok()) throw new Error("No database settings (js/config.js).");
    if (!root.supabase) await loadScript("https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.js");
    sync.sb = root.supabase.createClient(C.url, C.key);
    return sync.sb;
  }
  function setState(state, message) { sync.state = state; sync.message = message; emit("onSync"); }
  let timer = 0;
  function syncSoon() { clearTimeout(timer); timer = setTimeout(() => { if (sync.session) syncNow().catch(e => logError("Sync: " + e.message)); }, 600); }

  // Merge this device's reviews with the table, newest change wins; then send what is only here.
  const COLS = ["code", "kind", "reason", "who", "score", "note", "status", "resolution", "created_at", "updated_at", "resolved_at"];
  const pick = r => Object.assign(Object.fromEntries(COLS.map(k => [k, r[k] === undefined ? null : r[k]])), { created_at: iso(r.created_at), updated_at: iso(r.updated_at), resolved_at: iso(r.resolved_at) });
  async function syncNow() {
    const sb = await ensureSb();
    setState("busy", "Syncing…");
    const { data: remote, error } = await withTimeout(sb.from(C.table).select(COLS.join(",")));
    if (error) { setState("error", "Database: " + error.message); throw new Error(error.message); }
    const merged = new Map(reviews().map(r => [keyOf(r), r]));
    const toSend = [];
    for (const r of remote) {
      const l = merged.get(keyOf(r));
      if (!l || (l.synced && Date.parse(r.updated_at) > Date.parse(l.updated_at))) merged.set(keyOf(r), Object.assign(pick(r), { synced: true }));
      else if (!l.synced) toSend.push(l);
    }
    const remoteKeys = new Set(remote.map(keyOf));
    for (const l of merged.values()) if (!l.synced && !remoteKeys.has(keyOf(l))) toSend.push(l);
    for (const l of toSend) {
      const row = pick(l); row.reason = row.reason || ""; row.who = row.who || ""; row.note = row.note || ""; row.resolution = row.resolution || "";
      const { error: e2 } = await withTimeout(sb.from(C.table).upsert(row, { onConflict: "code,kind,created_at" }));
      if (e2) { setState("error", "Database: " + e2.message); throw new Error(e2.message); }
      l.synced = true;
    }
    store.set(KEY, [...merged.values()]);
    setState("ok", "Synced " + new Date().toLocaleTimeString() + ".");
    emit("onReviews");
  }
  async function connect() {
    if (!ok()) return;
    try {
      const sb = await ensureSb();
      const { data } = await withTimeout(sb.auth.getSession());
      sync.session = data.session;
      if (data.session) await syncNow(); else setState("device", "Not signed in. Reviews stay on this device.");
    } catch (e) { setState("device", "Database not reachable (" + e.message + "). Reviews stay on this device."); }
  }
  async function signIn(email, password) {
    const sb = await ensureSb();
    const { data, error } = await withTimeout(sb.auth.signInWithPassword({ email, password }));
    if (error) throw new Error(error.message);
    sync.session = data.session; await syncNow();
  }
  async function signOut() { try { if (sync.sb) await sync.sb.auth.signOut(); } catch (e) { logError("Sign out: " + e.message); } sync.session = null; setState("device", "Not signed in. Reviews stay on this device."); }
  // Children's pages only reach for the database when this device is already signed in.
  function init() {
    let signedIn = false;
    try { signedIn = Object.keys(localStorage).some(k => /^sb-.*-auth-token$/.test(k)); } catch (e) { /* private window */ }
    if (signedIn) connect();
  }

  // ---------- printing: a list of page SVGs, one Letter portrait page each ----------
  // Two-sided: page 1 is the front of sheet 1, page 2 its back, and so on. Portrait pages read upright when the printer
  // flips on the LONG edge (like a book). If it flips on the short edge, the backs are turned upside down for you.
  function printPages(svgs, { duplex = false, flip = "long" } = {}) {
    let area = document.getElementById("printArea");
    if (!area) { area = document.createElement("div"); area.id = "printArea"; area.className = "printOnly"; document.body.append(area); }
    const pages = svgs.slice();
    if (duplex && pages.length % 2) pages.push(null);
    area.innerHTML = pages.map((svg, i) => `<div class="print-sheet${duplex && flip === "short" && i % 2 ? " rot180" : ""}">${svg ?? blankPage()}</div>`).join("");
    setTimeout(() => root.print(), 50);
  }
  const blankPage = () => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 850 1100" width="8.5in" height="11in"><rect width="850" height="1100" fill="#fff"/>
    <text x="425" y="120" text-anchor="middle" font-family="Patrick Hand, cursive" font-size="54">Your page!</text>
    <rect x="80" y="170" width="690" height="850" rx="24" fill="none" stroke="#000" stroke-width="3" stroke-dasharray="14 10"/></svg>`;

  // A JPEG picture of a page, for cards (drawn as it scrolls into view).
  const jpg = new Map(); let io = null;
  function toJpeg(svgText, width = 420) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => { try { const c = document.createElement("canvas"); c.width = width; c.height = Math.round(width * 11 / 8.5); const x = c.getContext("2d"); x.fillStyle = "#fff"; x.fillRect(0, 0, c.width, c.height); x.drawImage(img, 0, 0, c.width, c.height); resolve(c.toDataURL("image/jpeg", 0.85)); } catch (e) { reject(e); } };
      img.onerror = () => reject(new Error("Could not draw the page picture"));
      img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svgText.replace(/width="8.5in" height="11in"/, 'width="850" height="1100"'));
    });
  }
  function lazyThumb(img, key, makeSvg, width = 420) {
    const go = () => { if (jpg.has(key)) { img.src = jpg.get(key); return; } try { toJpeg(makeSvg(), width * Math.min(2, Math.ceil(root.devicePixelRatio || 1))).then(u => { jpg.set(key, u); img.src = u; }).catch(e => logError("picture " + key + ": " + e.message)); } catch (e) { logError("picture " + key + ": " + e.message); } };
    if (!("IntersectionObserver" in root)) { go(); return; }
    if (!io) io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { io.unobserve(en.target); en.target._go(); } }), { rootMargin: "300px" });
    img._go = go; io.observe(img);
  }

  // a page sets onReviews / onSync; shared parts (the settings drawer) add themselves with listen()
  const listeners = [];
  const emit = name => { if (api[name]) api[name](); listeners.forEach(f => f(name)); };

  const api = { listen: f => listeners.push(f), editFlag, NOTE, store, param, esc, logError, errors, clearErrors, reviews, addReview, resolveFlag, openFlags, latest, who, hearts, sync, init, connect, syncNow, signIn, signOut, printPages, toJpeg, lazyThumb, onReviews: null, onSync: null };
  root.APP = api;
})(window);
