#!/usr/bin/env node
/* Version control for the pages. Run once before every merge:
     node tools/bump_version.js "What the person can now see or do"
   bumps js/version.js, sets ?v= on every page's own css and script links, shifts the page tint a little,
   and rewrites "version log.md".   node tools/bump_version.js --check   fails if any of those disagree,
   or if app files differ from origin/main without a new version. */
"use strict";
const fs = require("fs"), path = require("path"), { execSync } = require("child_process");
const ROOT = path.join(__dirname, ".."), at = f => path.join(ROOT, f);
const read = f => fs.readFileSync(at(f), "utf8"), write = (f, s) => fs.writeFileSync(at(f), s);
const load = text => { const w = {}; new Function("window", text)(w); return w.LTD_VERSION; };
const pages = fs.readdirSync(ROOT).filter(f => f.endsWith(".html"));
const LINK = /(<(?:script src|link rel="stylesheet" href)=")((?:js|css|data)\/[^"?]+)(\?v=[^"]*)?(")/g;
const TINTS = ["#fff7e3", "#fff6e6", "#fdf7e4", "#fef5e1", "#fbf8e8", "#fff4e4"];

const now = load(read("js/version.js"));
if (process.argv[2] === "--check") {
  const bad = [];
  pages.forEach(p => { for (const m of read(p).matchAll(LINK)) if (m[3] !== "?v=" + now.version) bad.push(`${p}: ${m[2]} is not ?v=${now.version}`); });
  if (now.log[0].v !== now.version) bad.push("the newest log line is not " + now.version);
  const changed = execSync("git diff --name-only origin/main -- '*.html' js css data drafts", { cwd: ROOT }).toString().trim();
  let before = null; try { before = load(execSync("git show origin/main:js/version.js", { cwd: ROOT, stdio: ["pipe", "pipe", "ignore"] }).toString()).version; } catch (e) { /* first version */ }
  if (changed && before === now.version) bad.push("app files changed but the version is still " + now.version);
  console.log(bad.length ? "❌ " + bad.join("\n❌ ") : "✅ version " + now.version + " everywhere");
  process.exit(bad.length ? 1 : 0);
}
const what = (process.argv[2] || "").trim();
if (!what) { console.error('Say what changed: node tools/bump_version.js "…"'); process.exit(1); }
const [major, minor] = now.version.split(".").map(Number), version = major === 0 ? "1.0" : `${major}.${minor + 1}`;
const log = [{ v: version, date: new Date().toISOString().slice(0, 10), what }, ...now.log];
write("js/version.js", `/* The app's version and what changed, newest first. Written by tools/bump_version.js: bump once for every merge. */
window.LTD_VERSION = {
  version: ${JSON.stringify(version)},
  log: [
${log.map(l => `    { v: ${JSON.stringify(l.v)}, date: ${JSON.stringify(l.date)}, what: ${JSON.stringify(l.what)} }`).join(",\n")}
  ]
};
`);
pages.forEach(p => write(p, read(p).replace(LINK, (m, a, file, v, q) => a + file + "?v=" + version + q)));
const tint = TINTS[log.length % TINTS.length];
write("css/site.css", read("css/site.css").replace(/--bg: #[0-9a-f]{6};/i, `--bg: ${tint};`));
write("version log.md", "# Version log\n\nWritten by `node tools/bump_version.js`; do not edit by hand.\n\n| Version | Date | Tint | What changed |\n|---|---|---|---|\n" +
  log.map((l, i) => `| ${l.v} | ${l.date} | ${TINTS[(log.length - i) % TINTS.length]} | ${l.what} |`).join("\n") + "\n");
console.log("version " + version + ", tint " + tint);
