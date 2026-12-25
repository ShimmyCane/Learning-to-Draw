#!/usr/bin/env node
/* The roughs: drafts/sketches/<name>.js is A; drafts/riffs/<name>-b|c|d.js are its riffs.
   Writes an .svg beside each, data/sketches.js (one group per idea that has riffs, for sort.html) and two galleries.
   Usage: node tools/build_sketches.js. A rough that does not draw is reported and left out. */
const fs = require("fs"), path = require("path"), vm = require("vm"), dir = path.join(__dirname, "..");
const ctx = { console }; ctx.window = ctx; ctx.globalThis = ctx; vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(dir, "js/sheets.js"), "utf8"), ctx);
const failed = [];
function build(sub) {                                      // → { name: { title, src } }
  const from = path.join(dir, sub), out = {};
  for (const f of fs.readdirSync(from).filter(f => f.endsWith(".js")).sort()) {
    const name = f.slice(0, -3);
    try {
      const mod = { exports: {} };
      vm.runInContext("(function (module) {" + fs.readFileSync(path.join(from, f), "utf8") + "\n})", ctx, { filename: f, timeout: 5000 })(mod);
      const rc = mod.exports.rc, svg = ctx.LTD.draft(rc, mod.exports.draw).svg;
      if (/NaN|undefined/.test(svg)) throw new Error("NaN or undefined in the drawing");
      if ((svg.match(/<g\b/g) || []).length !== (svg.match(/<\/g>/g) || []).length) throw new Error("unmatched <g> tags");
      fs.writeFileSync(path.join(from, name + ".svg"), svg.split("#" + ctx.LTD.codeOf(rc)).join("sketch") + "\n");   // no sheet code yet
      out[name] = { title: rc.title, src: sub + "/" + name + ".svg" };
    } catch (e) { failed.push(sub + "/" + f + ": " + e.message); }
  }
  return out;
}
const gallery = (sub, intro, rows) => fs.writeFileSync(path.join(dir, sub, "README.md"), intro + "\n\n<table>\n" + rows.map(r => "<tr>" + r.map(c =>
  `<td align="center" width="25%"><a href="${path.relative(sub, c.src)}"><img src="${path.relative(sub, c.src)}" width="200"></a><br>${c.label}</td>`).join("") + "</tr>").join("\n") + "\n</table>\n");

const first = build("drafts/sketches"), riffs = build("drafts/riffs"), groups = [];
for (const [name, a] of Object.entries(first)) {
  const options = [["A", name], ["B", name + "-b"], ["C", name + "-c"], ["D", name + "-d"]]
    .map(([letter, n]) => { const s = letter === "A" ? a : riffs[n]; return s && { code: "SKETCH-" + n, letter, title: s.title, src: s.src }; }).filter(Boolean);
  if (options.length > 1) groups.push({ name, title: a.title, options });
}
fs.writeFileSync(path.join(dir, "data/sketches.js"), "/* Rough sketches to choose from (sort.html). Made by tools/build_sketches.js. */\nwindow.LTD_SKETCHES = [\n" + groups.map(g => "  " + JSON.stringify(g)).join(",\n") + "\n];\n");
const all = Object.values(first).map(s => ({ src: s.src, label: s.title })), four = [];
for (let i = 0; i < all.length; i += 4) four.push(all.slice(i, i + 4));
gallery("drafts/sketches", `# Rough sketches, round 1\n\n${all.length} roughs. Picks: \`round1.md\`.`, four);
gallery("drafts/riffs", `# Riffs, round 2\n\nA is the liked rough; B, C and D riff on it. Choose on the site's \`sort.html\`.`, groups.map(g => g.options.map(o => ({ src: o.src, label: o.letter + ". " + o.title }))));
// developed from the picks: drafts/finished/<name>.js, shown on finished.html beside the rough it came from
const done = fs.existsSync(path.join(dir, "drafts/finished")) ? build("drafts/finished") : {};
const list = Object.entries(done).map(([name, f]) => ({ code: "FINAL-" + name, title: f.title, src: f.src, rough: (first[name] || riffs[name] || {}).src || "" }));
fs.writeFileSync(path.join(dir, "data/finished.js"), "/* Sheets developed from the picks (finished.html). Made by tools/build_sketches.js. */\nwindow.LTD_FINISHED = [\n" + list.map(x => "  " + JSON.stringify(x)).join(",\n") + "\n];\n");
if (list.length) { const c = list.map(x => ({ src: x.src, label: x.title })), r = []; for (let i = 0; i < c.length; i += 4) r.push(c.slice(i, i + 4)); gallery("drafts/finished", "# Developed sheets\n\nFrom the round 2 picks (`round2-picks.md`). Review on the site's `finished.html`.", r); }
console.log(list.length + " developed");
console.log(all.length + " first roughs, " + Object.keys(riffs).length + " riffs, " + groups.length + " sets" + (failed.length ? "\n❌ " + failed.join("\n❌ ") : ""));
