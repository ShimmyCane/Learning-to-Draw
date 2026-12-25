/* The grown-ups page: sketches to say yes or no to, loved ideas, printing several, notes, how it went, the account. */
(function () {
  "use strict";
  const { esc, store } = APP, $ = id => document.getElementById(id);
  const ideaOf = c => LTD_IDEAS.find(i => i.code === c);
  const loved = () => LTD_IDEAS.map(i => ({ i, n: APP.hearts(i.code) })).filter(x => x.n).sort((a, b) => b.n - a.n || a.i.title.localeCompare(b.i.title));
  const answer = c => ["", "younger", "older"].map(w => APP.latest(c, "pick", w)).filter(Boolean).sort((a, b) => Date.parse(b.updated_at) - Date.parse(a.updated_at))[0];

  const picks = () => LTD_SKETCHES.flatMap(s => s.options.map(o => Object.assign({ name: s.title + " " + o.letter }, o))).filter(o => { const a = answer(o.code); return a && a.score === 1; });
  function render() {
    const yes = picks(), left = LTD_SKETCHES.filter(s => !s.options.every(o => answer(o.code))).length;
    $("sketches").innerHTML = LTD_SKETCHES.length ? `<div class="row"><div><b>Rough sketches</b><small>${left} set${left === 1 ? "" : "s"} to look at · ${yes.length} picked</small></div><a class="big go" href="sort.html">Choose</a></div>` +
      (yes.length ? `<div class="row">${yes.map(o => `<a href="sort.html"><img src="${esc(o.src)}" alt="${esc(o.name)}"></a>`).join("")}</div>` : "") : "";
    const waiting = LTD_FINISHED.filter(f => f.stage === "review"), todo = waiting.filter(f => !["", "younger", "older"].some(w => APP.latest(f.code, "final", w))).length;
    const trial = LTD_FINISHED.filter(f => f.stage === "test").length;
    $("finished").innerHTML = (waiting.length ? `<div class="row"><div><b>Developed sheets</b><small>${todo} of ${waiting.length} to review</small></div><a class="big go" href="finished.html">Review</a></div>` : "") +
      (trial ? `<div class="row"><div><b>Testing</b><small>${trial} kept: print, try, then heart to approve</small></div><a class="big go" href="testing.html">Try</a></div>` : "");
    $("who").innerHTML = BANK.WHO.map(([k, t]) => `<label><input type="radio" name="who" value="${k}"${k === APP.who() ? " checked" : ""}> ${t}</label>`).join("");
    const l = loved();
    $("loved").innerHTML = l.map(({ i, n }) => `<div class="row"><div><b>${esc(i.title)}</b><small>${esc(i.text)}</small><small>${esc(i.kind)} · ${esc(i.teaches)}</small></div><span style="flex:none">${"❤️".repeat(n)}</span></div>`).join("") || '<p class="small">No hearts yet. Tap them on the home page.</p>';
    $("notes").innerHTML = APP.openFlags().map(f => `<div class="row"><div>${f.code === APP.NOTE ? "" : `<b>${esc(f.code)}</b> `}${esc(f.note || f.reason)}</div><button class="big quiet" data-done="${esc(f.code)}|${esc(f.created_at)}" type="button">✅ Done</button></div>`).join("");
    const went = BANK.all().map(r => [r, BANK.WHO.map(([k, t]) => [t, APP.latest(r.code, "like", k)]).filter(x => x[1])]).filter(x => x[1].length);
    $("facesBox").hidden = !went.length;
    $("faces").innerHTML = went.map(([r, rs]) => `<div class="row"><div><a href="sheet.html?code=${r.code}">${esc(r.title)}</a></div><span style="flex:none">${rs.map(([t, x]) => `${(BANK.FACES.find(f => f[0] === x.score) || [0, "·"])[1]}${x.who ? " " + t : ""}`).join(" · ")}</span></div>`).join("");
  }
  $("who").addEventListener("change", e => { store.set("ltd.who", e.target.value); render(); });
  $("noteForm").addEventListener("submit", e => { e.preventDefault(); const t = $("note").value.trim(); if (!t) return; APP.addReview({ code: APP.NOTE, kind: "flag", reason: "other", note: t }); $("note").value = ""; });
  $("notes").addEventListener("click", e => { const b = e.target.closest("[data-done]"); if (!b) return; const f = APP.openFlags().find(x => x.code + "|" + x.created_at === b.dataset.done); if (f) APP.resolveFlag(f); });

  // ---------- print several ----------
  const wall = BANK.wall(), chosen = new Set();
  let sides = store.get("ltd.sides", "one"), flip = store.get("ltd.flip", "long");
  // Two-sided: an art sheet (oneSided) starts on a front and has an empty back, so ink cannot show through another page.
  const layout = list => { if (sides !== "two") return list; const out = []; list.forEach(r => { if (!r.oneSided) out.push(r); else { if (out.length % 2) out.push(null); out.push(r, ""); } }); return out; };
  function paper() {
    document.querySelectorAll("[name=sides]").forEach(x => { x.checked = x.value === sides; });
    document.querySelectorAll("[name=flip]").forEach(x => { x.checked = x.value === flip; });
    $("flipRow").hidden = sides !== "two";
    $("print").disabled = !chosen.size; $("print").textContent = chosen.size ? "🖨️ Print " + chosen.size : "Tap pictures to choose";
  }
  $("printer").hidden = !wall.length; $("noSheets").hidden = !!wall.length;
  wall.forEach(r => {
    const b = document.createElement("button"); b.type = "button"; b.className = "pic"; b.setAttribute("aria-pressed", "false"); b.innerHTML = `<img alt="${esc(r.title)}">`;
    b.addEventListener("click", () => { chosen.has(r.code) ? chosen.delete(r.code) : chosen.add(r.code); b.setAttribute("aria-pressed", chosen.has(r.code)); paper(); });
    $("wall").append(b); APP.lazyThumb(b.firstChild, r.code, () => LTD.svg(r), 280);
  });
  $("paperRow").addEventListener("change", e => { if (e.target.name === "sides") store.set("ltd.sides", sides = e.target.value); else store.set("ltd.flip", flip = e.target.value); paper(); });
  $("print").addEventListener("click", () => {
    const list = wall.filter(r => chosen.has(r.code)); if (!list.length) return;
    list.forEach(r => APP.addReview({ code: r.code, kind: "printed" }));
    APP.printPages(layout(list).map(r => (r ? LTD.svg(r) : r)), { duplex: sides === "two", flip });
  });

  // ---------- copy, account, problems ----------
  $("copy").addEventListener("click", async () => {
    const text = ["Learning to Draw", "", "Loved ideas:", ...loved().map(x => `- ${x.i.title} (${x.n})`), "", "Reviews:", ...LTD_FINISHED.map(f => { const r = ["", "younger", "older"].map(w => APP.latest(f.code, "final", w)).filter(Boolean).pop(); return r ? `- ${f.title} (${f.code}): ${["drop", "needs work", "keep"][r.score]}` : ""; }).filter(Boolean), "", "Picked sketches:", ...picks().map(o => `- ${o.name}: ${o.title}`), "", "Notes:", ...APP.openFlags().map(f => `- ${f.code === APP.NOTE ? "" : f.code + ": "}${f.note || f.reason}`)].join("\n");
    try { await navigator.clipboard.writeText(text); $("copy").textContent = "✅ Copied"; } catch (e) { APP.logError("Copy: " + e.message); $("copy").textContent = "Could not copy"; }
    setTimeout(() => { $("copy").textContent = "📋 Copy hearts and notes for Claude"; }, 2500);
  });
  function account() {
    const s = APP.sync, e = APP.errors();
    $("syncMsg").textContent = s.message; $("signForm").hidden = !!s.session; $("syncBtn").hidden = $("signOut").hidden = !s.session;
    $("errBox").hidden = !e.length; $("errSum").textContent = `⚠️ ${e.length} problem${e.length === 1 ? "" : "s"} on this device`; $("errs").textContent = e.join("\n");
  }
  $("signForm").addEventListener("submit", async e => {
    e.preventDefault(); $("syncMsg").textContent = "Signing in…";
    try { await APP.signIn($("email").value.trim(), $("pass").value); $("pass").value = ""; } catch (err) { APP.logError("Sign in: " + err.message); $("syncMsg").textContent = "Could not sign in: " + err.message; return; }
    account();
  });
  $("syncBtn").addEventListener("click", () => APP.syncNow().catch(err => APP.logError("Sync: " + err.message)));
  $("signOut").addEventListener("click", () => APP.signOut().then(account));
  $("errClear").addEventListener("click", () => { APP.clearErrors(); account(); });

  APP.onReviews = render; APP.onSync = account;
  render(); paper(); account(); APP.init();
})();
