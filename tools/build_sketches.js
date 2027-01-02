#!/usr/bin/env node
/* The roughs: drafts/sketches/<name>.js is A; drafts/riffs/<name>-b|c|d.js are its riffs.
   Writes an .svg beside each, data/sketches.js (one group per idea that has riffs, for sort.html) and two galleries.
   Usage: node tools/build_sketches.js. A rough that does not draw is reported and left out. */
const fs = require("fs"), path = require("path"), vm = require("vm"), dir = path.join(__dirname, "..");
const ctx = { console }; ctx.window = ctx; ctx.globalThis = ctx; vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(dir, "js/sheets.js"), "utf8"), ctx);
const failed = [];
const read = (f, d) => { const p = path.join(dir, f); return fs.existsSync(p) ? JSON.parse(fs.readFileSync(p, "utf8")) : d; };
const reviews = read("drafts/reviews.json", []), family = read("drafts/family.json", { parent: {}, retired: [] }), blurbs = read("drafts/blurbs.json", {});
// Jimmy, from a printed test (2026-12-25): the lightest weights are enough. Developed sheets print light; a slider thickens them.
const LIGHT = 0.72, lighten = svg => svg.replace(/stroke-width="([\d.]+)"/g, (m, w) => (+w <= 4 ? `stroke-width="${Math.round(w * LIGHT * 100) / 100}"` : m));
function build(sub, finished) {                            // → { name: { title, src } }
  const from = path.join(dir, sub), out = {};
  for (const f of fs.readdirSync(from).filter(f => f.endsWith(".js")).sort()) {
    const name = f.slice(0, -3);
    try {
      const mod = { exports: {} };
      vm.runInContext("(function (module) {" + fs.readFileSync(path.join(from, f), "utf8") + "\n})", ctx, { filename: f, timeout: 5000 })(mod);
      const rc = finished ? Object.assign({}, mod.exports.rc, { blurb: blurbs[name] }) : mod.exports.rc, svg = ctx.LTD.draft(rc, mod.exports.draw).svg;
      if (/NaN|undefined/.test(svg)) throw new Error("NaN or undefined in the drawing");
      if ((svg.match(/<g\b/g) || []).length !== (svg.match(/<\/g>/g) || []).length) throw new Error("unmatched <g> tags");
      const out_ = finished ? lighten(svg) : svg;
      fs.writeFileSync(path.join(from, name + ".svg"), out_.split((finished ? " #" : "#") + ctx.LTD.codeOf(rc)).join(finished ? "" : "sketch") + "\n");   // no sheet code yet
      out[name] = { title: rc.title, src: sub + "/" + name + ".svg", blurb: rc.blurb || "" };
    } catch (e) { failed.push(sub + "/" + f + ": " + e.message); }
  }
  return out;
}
const gallery = (sub, intro, rows) => fs.writeFileSync(path.join(dir, sub, "README.md"), intro + "\n\n<table>\n" + rows.map(r => "<tr>" + r.map(c =>
  `<td align="center" width="25%"><a href="${path.relative(sub, c.src)}"><img src="${path.relative(sub, c.src)}" width="200"></a><br>${c.label}</td>`).join("") + "</tr>").join("\n") + "\n</table>\n");

// where an idea came from, by the start of its file name; the Choose page has a tab for each
const BATCHES = { fs: "First Sheets, again", cont: "Felix Continents", sky: "Clouds and Night Sky", dice: "Dice Game", xw: "Expansion Wars" };
const first = build("drafts/sketches"), riffs = build("drafts/riffs"), groups = [];
for (const [name, a] of Object.entries(first)) {
  if ((family.culled || []).includes(name)) continue;          // culled: the files stay, the Choose page drops them
  const options = [["A", name], ["B", name + "-b"], ["C", name + "-c"], ["D", name + "-d"]]
    .map(([letter, n]) => { const s = letter === "A" ? a : riffs[n]; return s && { code: "SKETCH-" + n, letter, title: s.title, src: s.src }; }).filter(Boolean);
  if (options.length > 1 || /^(heart|cont|sky|dice|xw)-/.test(name)) groups.push({ name, title: a.title, batch: BATCHES[name.split("-")[0]] || "Gear Wars", options });
}
// the newest series goes first: the tide pool sheets (tools/build_coast.js), four to a set
const coast = path.join(dir, "drafts/coast"), TIDE = "Tide Pools";
fs.mkdirSync(path.join(coast, "svg"), { recursive: true });
const tide = fs.readdirSync(path.join(coast, "sheet")).filter(f => /^t\d+\.js$/.test(f)).sort((a, b) => a.slice(1, -3) - b.slice(1, -3)).map(f => {
  const s = JSON.parse(fs.readFileSync(path.join(coast, "sheet", f), "utf8").replace(/^window\.LTD_SHEET = |;\s*$/g, "")), src = "drafts/coast/svg/" + f.replace(".js", ".svg");
  fs.writeFileSync(path.join(dir, src), s.svg + "\n");
  return { code: "SKETCH-tide-" + f.slice(0, -3), title: s.title, src };
});
for (let i = 0; i < tide.length; i += 4) groups.push({ name: "tide-" + (i / 4 + 1), title: `Tide pools, ${i + 1} to ${Math.min(i + 4, tide.length)}`, batch: TIDE, options: tide.slice(i, i + 4).map((o, j) => Object.assign({ letter: "ABCD"[j] }, o)) });
const order = [BATCHES.xw, BATCHES.fs, TIDE, "Gear Wars", ...Object.values(BATCHES).slice(1, -1)];
groups.sort((a, b) => order.indexOf(a.batch) - order.indexOf(b.batch) || (a.options.length === 1) - (b.options.length === 1)); // single new roughs last, so Next runs straight through them
fs.writeFileSync(path.join(dir, "data/sketches.js"), "/* Rough sketches to choose from (sort.html). Made by tools/build_sketches.js. */\nwindow.LTD_SKETCHES = [\n" + groups.map(g => "  " + JSON.stringify(g)).join(",\n") + "\n];\n");
const all = Object.values(first).map(s => ({ src: s.src, label: s.title })), four = [];
for (let i = 0; i < all.length; i += 4) four.push(all.slice(i, i + 4));
gallery("drafts/sketches", `# Rough sketches, round 1\n\n${all.length} roughs. Picks: \`round1.md\`.`, four);
gallery("drafts/riffs", `# Riffs, round 2\n\nA is the liked rough; B, C and D riff on it. Choose on the site's \`sort.html\`.`, groups.filter(g => g.batch !== TIDE).map(g => g.options.map(o => ({ src: o.src, label: o.letter + ". " + o.title }))));
// developed from the picks: drafts/finished/<name>.js, with how each one grew (finished.html, testing.html)
const done = fs.existsSync(path.join(dir, "drafts/finished")) ? build("drafts/finished", true) : {};
const exists = f => fs.existsSync(path.join(dir, f)), text = f => fs.readFileSync(path.join(dir, f), "utf8");
function versions(name) {                                  // the version now, and the ones Jimmy has seen
  const seen = [];
  for (let n = 1; exists(`drafts/history/${name}.v${n}.js`); n++) seen.push(n);
  const last = seen.length;
  return { seen, v: !last ? 1 : text(`drafts/finished/${name}.js`) === text(`drafts/history/${name}.v${last}.js`) ? last : last + 1 };
}
const noteOf = (name, v) => reviews.filter(r => r.name === name && r.v === v).pop() || {};
function grown(name, v, seen) {
  const steps = [], parent = family.parent[name], base = name.replace(/-[bcd]$/, "");
  if (parent && done[parent]) steps.push({ label: "Grew from " + done[parent].title, src: exists(`drafts/history/${parent}.v1.svg`) ? `drafts/history/${parent}.v1.svg` : done[parent].src, note: noteOf(parent, 1).note || "" });
  if (first[base]) steps.push({ label: "The first rough", src: first[base].src });
  if (riffs[name]) steps.push({ label: "The riff that was picked", src: riffs[name].src });
  for (const n of seen.filter(n => n < v)) steps.push({ label: "Draft " + n, src: `drafts/history/${name}.v${n}.svg`, note: noteOf(name, n).note || "" });
  steps.push({ label: "Now", src: done[name].src, note: noteOf(name, v).note || "" });
  return steps;
}
// stage: review (waiting for Jimmy) → test (kept: print it, heart it) → posted (hearted); or dropped
const list = Object.entries(done).map(([name, f]) => {
  const { v, seen } = versions(name), last = reviews.filter(r => r.name === name && r.v <= v).pop();
  const stage = family.retired.includes(name) || (last && last.verdict === "drop") ? "dropped" : last && last.verdict === "approved" && last.v === v ? "posted" : last && last.verdict === "keep" ? "test" : "review";
  return { name, v, code: "FINAL-" + name + (v > 1 ? "-v" + v : ""), title: f.title, src: f.src, stage, grown: grown(name, v, seen) };
});
list.sort((a, b) => b.name.startsWith("xw-") - a.name.startsWith("xw-") || b.name.startsWith("fs-") - a.name.startsWith("fs-"));       // the newest series is reviewed first
fs.writeFileSync(path.join(dir, "data/finished.js"), "/* Developed sheets and how each grew. Made by tools/build_sketches.js. */\nwindow.LTD_FINISHED = [\n" + list.map(x => "  " + JSON.stringify(x)).join(",\n") + "\n];\n");
if (list.length) { const c = list.filter(x => x.stage !== "dropped").map(x => ({ src: x.src, label: x.title })), r = []; for (let i = 0; i < c.length; i += 4) r.push(c.slice(i, i + 4)); gallery("drafts/finished", "# Developed sheets\n\nReview on the site's `finished.html`, test on `testing.html`. Dropped sheets stay in the folder.", r); }
const missing = list.filter(x => x.stage !== "dropped" && !blurbs[x.name]).map(x => x.name);
if (missing.length) console.log(missing.length + " without a blurb (drafts/blurbs.json)");
console.log(list.length + " developed");
console.log(all.length + " first roughs, " + Object.keys(riffs).length + " riffs, " + groups.length + " sets" + (failed.length ? "\n❌ " + failed.join("\n❌ ") : ""));

// every image with its serial (data/library.js)
require("./build_library.js");
