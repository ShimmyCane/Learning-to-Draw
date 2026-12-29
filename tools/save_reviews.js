#!/usr/bin/env node
/* Save Jimmy's verdicts and notes into the project, and keep a copy of every version that was judged.
   Run it first whenever Jimmy has reviewed, then: node tools/build_sketches.js
   Usage: node tools/save_reviews.js  (reads ltd_reviews with the publishable key). The repo is public: read the new notes it prints. */
const fs = require("fs"), path = require("path"), vm = require("vm"), dir = path.join(__dirname, "..");
const ctx = { window: {} }; vm.createContext(ctx); vm.runInContext(fs.readFileSync(path.join(dir, "js/config.js"), "utf8"), ctx);
const C = ctx.window.APP_CONFIG, file = path.join(dir, "drafts/reviews.json");
// or pass a JSON file of rows, when the table cannot be read with the publishable key
const rows = process.argv[2] ? fs.readFileSync(process.argv[2], "utf8") : require("child_process").execFileSync("curl", ["-sf", "-m", "30", `${C.url}/rest/v1/${C.table}?select=code,kind,reason,score,note,created_at,updated_at&code=like.FINAL-*&order=updated_at.asc&limit=1000`, "-H", "apikey: " + C.key], { encoding: "utf8", maxBuffer: 1 << 24 });
const old = fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, "utf8")) : [], all = new Map(old.map(r => [r.name + "@" + r.v, r])), fresh = [];
const WORD = ["drop", "needs work", "keep"], seen = {};
for (const r of JSON.parse(rows)) {
  const m = r.code.match(/^FINAL-(.+?)(?:-v(\d+))?$/), name = m[1], v = +(m[2] || 1), key = name + "@" + v;
  const e = seen[key] = seen[key] || { name, v, date: "", verdict: "", notes: [] };
  e.date = r.updated_at.slice(0, 10);
  if (r.kind === "flag" && r.note) e.notes.push(r.note);
  if (r.reason === "final") e.verdict = WORD[r.score];
  if (r.reason === "heart") e.verdict = r.score ? "approved" : e.verdict === "approved" ? "keep" : e.verdict;
}
for (const [key, e] of Object.entries(seen)) {
  const prev = all.get(key) || {}, next = { name: e.name, v: e.v, date: e.date, verdict: e.verdict || prev.verdict || "", note: e.notes.join(" / ") || prev.note || "" };
  if (next.verdict !== prev.verdict || next.note !== prev.note) fresh.push(next);
  all.set(key, next);
  const from = path.join(dir, "drafts/finished", e.name), to = path.join(dir, "drafts/history", `${e.name}.v${e.v}`);
  if (fs.existsSync(from + ".js") && !fs.existsSync(to + ".js")) for (const x of [".js", ".svg"]) fs.copyFileSync(from + x, to + x);
}
// how an unclear verdict was read (kept apart so the next save does not undo it)
const readings = path.join(dir, "drafts/readings.json");
if (fs.existsSync(readings)) for (const [key, x] of Object.entries(JSON.parse(fs.readFileSync(readings, "utf8")))) if (all.has(key)) all.get(key).verdict = x.verdict;
const out = [...all.values()].sort((a, b) => a.name.localeCompare(b.name) || a.v - b.v);
fs.writeFileSync(file, "[\n" + out.map(r => "  " + JSON.stringify(r)).join(",\n") + "\n]\n");
console.log(out.length + " verdicts saved; new or changed: " + fresh.length);
fresh.forEach(r => console.log(`- ${r.name} v${r.v}: ${r.verdict}${r.note ? " — " + r.note : ""}`));
