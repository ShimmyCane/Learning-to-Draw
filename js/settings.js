/* The ⚙️ button and its drawer, on every site page: pages, family sign-in, notes for improvement, version log, errors.
   Follows the Index repo's settings_gear skill. Needs js/app.js and js/version.js. */
(function () {
  "use strict";
  const { esc, store } = APP, V = window.LTD_VERSION || { version: "?", log: [] };
  const PAGES = [["index.html", "Home"], ["testing.html", "Print and test"], ["finished.html", "Review"], ["sort.html", "Choose sketches"],
    ["grownups.html", "Grown-ups"], ["archive.html", "Archive"], ["research/index.html", "Research"]];
  const here = location.pathname.split("/").pop() || "index.html";

  function build() {
    const gear = document.createElement("button");
    gear.type = "button"; gear.className = "round gear"; gear.id = "gear"; gear.textContent = "⚙️";
    gear.setAttribute("aria-label", "Settings"); gear.setAttribute("aria-expanded", "false"); gear.setAttribute("aria-controls", "drawer");
    const box = document.createElement("aside");
    box.className = "drawer"; box.id = "drawer"; box.hidden = true; box.setAttribute("aria-label", "Settings");
    const known = PAGES.some(p => p[0] === here);
    const link = (href, name, on) => `<a href="${esc(href)}"${on ? ' aria-current="page"' : ""}>${esc(name)}${on ? " · you are here" : ""}</a>`;
    box.innerHTML = `<div class="head"><h2>Settings</h2><button class="round" type="button" id="g-shut" aria-label="Close">✕</button></div>
      <p class="small">Pictures to print or draw on. Open a panel below.</p>
      <details open><summary>Pages</summary><div class="links">${known ? "" : link(location.href, document.title || "This page", true)}${PAGES.map(([h, n]) => h === here ? link(location.href, n, true) : link(h, n)).join("")}</div></details>
      <details><summary>Family log in</summary><p class="small" id="g-msg" role="status"></p>
        <form id="g-form"><input class="field" id="g-email" type="email" autocomplete="username" placeholder="Email" aria-label="Email">
          <input class="field" id="g-pass" type="password" autocomplete="current-password" placeholder="Password" aria-label="Password"><button class="big go" type="submit">Log in</button></form>
        <div id="g-in"><button class="big quiet" type="button" id="g-sync">Sync now</button><button class="big quiet" type="button" id="g-check">Check database</button><button class="big quiet" type="button" id="g-out">Log out</button></div>
        <p class="small" id="g-checked"></p></details>
      <details id="g-notesBox"><summary id="g-notesSum">Notes for improvement</summary>
        <form id="g-noteForm"><textarea class="field" id="g-note" aria-label="A note" placeholder="Something to fix, or an idea"></textarea><button class="big go" type="submit">Save note</button></form>
        <label class="opt"><input type="checkbox" id="g-all"> Show done notes too</label><ul id="g-notes"></ul>
        <button class="big quiet" type="button" id="g-copy">Copy all notes</button></details>
      <details><summary>Version log · ${esc(V.version)}</summary><ul>${V.log.map(l => `<li><b>${esc(l.v)}</b> · ${esc(l.date)}<br>${esc(l.what)}</li>`).join("")}</ul></details>
      <label class="opt"><input type="checkbox" id="g-errors"> Show errors</label>`;
    const panel = document.createElement("div");
    panel.className = "errorsPanel"; panel.hidden = true;
    document.body.append(gear, box, panel);

    const $ = id => document.getElementById(id);
    const setOpen = open => { box.hidden = !open; gear.setAttribute("aria-expanded", String(open)); if (open) render(); };
    gear.addEventListener("click", () => setOpen(box.hidden));
    $("g-shut").addEventListener("click", () => { setOpen(false); gear.focus(); });
    document.addEventListener("keydown", e => { if (e.key === "Escape" && !box.hidden) setOpen(false); });

    const all = () => APP.reviews().filter(r => r.kind === "flag" && ($("g-all").checked || r.status === "open"))
      .sort((a, b) => Date.parse(b.created_at) - Date.parse(a.created_at));
    function render() {
      const s = APP.sync, list = all(), errors = APP.errors(), show = !!store.get("ltd.showErrors", false);
      $("g-msg").textContent = s.message; $("g-form").hidden = !!s.session; $("g-in").hidden = !s.session;
      $("g-notesSum").textContent = "Notes for improvement" + (list.length ? " · " + list.length : "");
      $("g-notes").innerHTML = list.map(r => `<li>${r.code === APP.NOTE ? "" : `<b>${esc(r.code)}</b> `}${esc(r.note || r.reason)} <span class="small">${r.synced ? "· sent" : "· on this device"}${r.status === "open" ? "" : " · done"}</span>${r.status === "open" ? `<button type="button" data-done="${esc(r.code)}|${esc(r.created_at)}">Done</button>` : ""}</li>`).join("") || '<li class="small">No notes yet.</li>';
      $("g-errors").checked = show; panel.hidden = !show; panel.textContent = errors.length ? errors.join("\n") : "No problems so far.";
    }
    $("g-form").addEventListener("submit", async e => {
      e.preventDefault(); $("g-msg").textContent = "Logging in…";
      try { await APP.signIn($("g-email").value.trim(), $("g-pass").value); render(); }
      catch (err) { APP.logError("Log in: " + err.message); $("g-msg").textContent = "Could not log in: " + err.message; }
      $("g-pass").value = "";
    });
    $("g-sync").addEventListener("click", () => APP.syncNow().catch(err => APP.logError("Sync: " + err.message)));
    $("g-out").addEventListener("click", () => APP.signOut());
    $("g-check").addEventListener("click", async () => {
      $("g-checked").textContent = "Checking…";
      try {
        const { error, count } = await APP.sync.sb.from(APP_CONFIG.table).select("code", { count: "exact", head: true });
        $("g-checked").textContent = error ? "❌ " + APP_CONFIG.table + ": " + error.message : "✅ " + APP_CONFIG.table + " reachable, " + count + " rows" + (count ? "" : " (none, or not allowed to see them)");
      } catch (err) { $("g-checked").textContent = "❌ " + err.message; }
    });
    $("g-noteForm").addEventListener("submit", e => {
      e.preventDefault(); const t = $("g-note").value.trim(); if (!t) return;
      APP.addReview({ code: APP.NOTE, kind: "flag", reason: "other", note: `${t} [${here}, v${V.version}]` }); $("g-note").value = "";
    });
    $("g-all").addEventListener("change", render);
    $("g-notes").addEventListener("click", e => {
      const b = e.target.closest("[data-done]"); if (!b) return;
      const f = APP.openFlags().find(x => x.code + "|" + x.created_at === b.dataset.done); if (f) APP.resolveFlag(f);
    });
    $("g-copy").addEventListener("click", async () => {
      const text = all().map(r => `- ${r.code === APP.NOTE ? "" : r.code + ": "}${r.note || r.reason}`).join("\n") || "No notes.";
      try { await navigator.clipboard.writeText(text); $("g-copy").textContent = "✅ Copied"; }
      catch (err) { APP.logError("Copy: " + err.message); $("g-copy").textContent = "Could not copy"; }
      setTimeout(() => { $("g-copy").textContent = "Copy all notes"; }, 2500);
    });
    $("g-errors").addEventListener("change", e => { store.set("ltd.showErrors", e.target.checked); render(); });
    APP.listen(render); render();
  }
  if (document.body) build(); else document.addEventListener("DOMContentLoaded", build);
})();
