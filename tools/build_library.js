#!/usr/bin/env node
/* Every image made so far, with a serial that shows where it came from (planning/serials.md).
   Writes data/library.js (read by index.html and set.html) and drafts/serials.json (the permanent numbers),
   and prints each drawing's serial on its own page (tools/serial_stamp.js).
   Usage: node tools/build_library.js. tools/build_sketches.js runs it at its end.
   Reads drafts/, data/catalog.js, data/finished.js, drafts/reviews.json, drafts/family.json and drafts/picks.json
   (Jimmy's yes or no on each rough, saved from ltd_reviews). */
const fs = require("fs"), path = require("path"), vm = require("vm"), dir = path.join(__dirname, "..");
const { stamp, rewrite, stampCoast } = require("./serial_stamp.js");
const at = f => path.join(dir, f), exists = f => fs.existsSync(at(f)), text = f => fs.readFileSync(at(f), "utf8");
const json = (f, d) => (exists(f) ? JSON.parse(text(f)) : d);
const jsIn = sub => (exists(sub) ? fs.readdirSync(at(sub)).filter(f => f.endsWith(".js")).map(f => f.slice(0, -3)).sort() : []);
const ctx = { console }; ctx.window = ctx; ctx.globalThis = ctx; vm.createContext(ctx);
for (const f of ["js/sheets.js", "data/catalog.js", "data/finished.js"]) vm.runInContext(text(f), ctx, { filename: f });
const problems = [];

const COLLECTIONS = [
  ["xwars", "Expansion Wars", "XW"],
  ["tide", "Tide Pools", "TP"], ["cont", "Felix Continents", "FC"], ["sky", "Clouds and Night Sky", "NS"], ["dice", "Dice Games", "DG"],
  ["games", "Two-Player Games", "TG"], ["gears", "Gear Machines", "GM"], ["wars", "Gear Wars", "GW"], ["lab", "Experiments", "EX"], ["first", "First Sheets", "FS"],
].map(([id, name, code]) => ({ id, name, code }));
const CODE = Object.fromEntries(COLLECTIONS.map(c => [c.id, c.code]));
const colOf = name => ({ cont: "cont", sky: "sky", dice: "dice", xw: "xwars", game: "games", gears: "gears", fs: "first" }[name.split("-")[0]] || "wars");

/* ---- what is there ---- */
function load(file) {                                        // a draft's module.exports, or null
  try {
    const mod = { exports: {} };
    vm.runInContext("(function (module) {" + text(file) + "\n})", ctx, { filename: file, timeout: 5000 })(mod);
    return mod.exports;
  } catch (e) { problems.push(file + ": " + e.message); return null; }
}
const titleOf = (file, fallback) => { const m = load(file); return (m && m.rc && m.rc.title) || fallback; };
function picture(file) {                                     // the .svg beside a .js, drawn only if there is none
  const svg = file.replace(/\.js$/, ".svg");
  if (exists(svg)) return svg;
  const m = load(file);
  if (!m) return "";
  try {
    const out = ctx.LTD.draft(m.rc, m.draw).svg;
    if (/NaN|undefined/.test(out)) throw new Error("NaN or undefined in the drawing");
    if ((out.match(/<g\b/g) || []).length !== (out.match(/<\/g>/g) || []).length) throw new Error("unmatched <g> tags");
    fs.writeFileSync(at(svg), out + "\n");
    return svg;
  } catch (e) { problems.push(file + " does not draw: " + e.message); return ""; }
}

const family = json("drafts/family.json", { parent: {}, retired: [] }), reviews = json("drafts/reviews.json", []), picks = json("drafts/picks.json", {});
const finished = ctx.LTD_FINISHED, developed = new Set(finished.map(f => f.name));
// round 1 was answered on paper (round1.md) before answers went to the database
const saidNo = new Set(exists("drafts/sketches/round1.md") ? ((text("drafts/sketches/round1.md").match(/\*\*No \(\d+\):\*\*(.*)/) || [])[1] || "").split(",").map(s => s.trim()).filter(Boolean) : []);
const rootOf = name => name.replace(/-[bcd]$/, ""), letterOf = name => (/-[bcd]$/.test(name) ? name.slice(-1).toUpperCase() : "A");

const images = [];                                           // { kind, name, v, col, title, src, latest, code, stage }
const add = o => { if (o.src || o.kind === "bank") images.push(o); };

// the tide pool sheets
for (const n of exists("drafts/coast/svg") ? fs.readdirSync(at("drafts/coast/svg")).filter(f => /^t\d+\.svg$/.test(f)).map(f => +f.match(/\d+/)[0]).sort((a, b) => a - b) : []) {
  const name = "tide-t" + n, code = "SKETCH-" + name, sheet = "drafts/coast/sheet/t" + n + ".js";
  const title = exists(sheet) ? JSON.parse(text(sheet).replace(/^window\.LTD_SHEET = |;\s*$/g, "")).title : name;
  add({ kind: "sheet", name, v: 1, col: "tide", title, src: "drafts/coast/svg/t" + n + ".svg", latest: true, code, stage: code in picks ? (picks[code] ? "kept" : "notpicked") : "waiting" });
}
// roughs and riffs
for (const [sub, kind] of [["drafts/sketches", "rough"], ["drafts/riffs", "riff"]]) for (const name of jsIn(sub)) {
  const code = "SKETCH-" + name, src = sub + "/" + name + ".svg";
  if (!exists(src)) { problems.push(sub + "/" + name + ".js has no picture"); continue; }
  const stage = developed.has(name) || picks[code] === 1 ? "picked" : picks[code] === 0 || (kind === "rough" && saidNo.has(name)) ? "notpicked" : (family.culled || []).includes(name) ? "archived" : "waiting";
  add({ kind, name, v: 0, col: colOf(name), title: titleOf(sub + "/" + name + ".js", name), src, latest: true, code, stage });
}
// developed sheets: the version now, and the older ones kept in drafts/history
const finalCode = (name, v) => "FINAL-" + name + (v > 1 ? "-v" + v : "");
for (const f of finished) {
  for (let n = 1; n < f.v; n++) {
    const js = `drafts/history/${f.name}.v${n}.js`;
    if (!exists(js)) continue;
    add({ kind: "sheet", name: f.name, v: n, col: colOf(f.name), title: titleOf(js, f.title), src: picture(js), latest: false, code: finalCode(f.name, n), stage: "superseded" });
  }
  const last = reviews.filter(r => r.name === f.name && r.v <= f.v).pop();
  const stage = f.stage === "test" ? "kept" : f.stage === "review" && last && last.v === f.v && last.verdict === "needs work" ? "working" : f.stage;
  add({ kind: "sheet", name: f.name, v: f.v, col: colOf(f.name), title: f.title, src: f.src, latest: true, code: f.code, stage });
}
// experiments
for (const sub of ["duo", "haiku", "haiku2", "opus", "round5"]) for (const name of jsIn("drafts/" + sub)) {
  const js = `drafts/${sub}/${name}.js`, src = picture(js);
  add({ kind: "experiment", name, v: 1, col: "lab", title: titleOf(js, name), src, latest: true, code: "", stage: "archived" });
}
// the first sheets: the page draws them from the recipe
for (const rc of ctx.LTD_CATALOG) {
  const code = ctx.LTD.codeOf(rc);
  try { ctx.LTD.svg(rc); } catch (e) { problems.push(code + " does not draw: " + e.message); }
  add({ kind: "bank", name: code, v: 1, col: "first", title: rc.title, src: "", latest: true, code, stage: rc.retired ? "archived" : "posted" });
}

/* ---- serials: <COL>-<idea>-<letter><version>; a child series is <parent's idea and letter>.<NN>-<letter><version> ---- */
const book = json("drafts/serials.json", { ideas: {}, series: {}, serials: {} });
const keyOf = o => `${o.kind}/${o.name}/${o.v}`, pad = (n, w) => String(n).padStart(w, "0");
const childOf = name => family.parent[name] || (/^heart-/.test(name) && exists("drafts/sketches/" + rootOf(name.slice(6)) + ".js") ? rootOf(name.slice(6)) : "");
const next = (map, key, prefix) => map[key] || (map[key] = 1 + Math.max(0, ...Object.entries(map).filter(([k]) => k.startsWith(prefix)).map(([, n]) => n)));
const ideaName = o => (o.kind === "bank" || o.col === "tide" || o.kind === "experiment" ? o.name : rootOf(o.name));
function stem(col, name, kind) {                             // "GW-005" for an idea, "GW-005-D.03" for a child series
  const root = kind === "sheet" || kind === "rough" || kind === "riff" ? rootOf(name) : name, parent = childOf(root);
  if (parent) {
    const up = stem(colOf(parent), parent, "sheet") + "-" + letterOf(parent);
    return up + "." + pad(next(book.series, up + " " + root, up + " "), 2);
  }
  return CODE[col] + "-" + pad(next(book.ideas, col + " " + root, col + " "), 3);
}
// number in a steady order: ideas by name, so a first run is repeatable; later images only take new numbers
const order = images.filter(o => !childOf(ideaName(o))).concat(images.filter(o => childOf(ideaName(o))));
const rank = o => [COLLECTIONS.findIndex(c => c.id === o.col), o.kind === "bank" || o.col === "tide" ? 0 : ideaName(o)];
const inBank = new Map(images.map((o, i) => [o, i]));
order.sort((a, b) => {
  const [ca, na] = rank(a), [cb, nb] = rank(b);
  return (!!childOf(ideaName(a)) - !!childOf(ideaName(b))) || ca - cb || (na < nb ? -1 : na > nb ? 1 : inBank.get(a) - inBank.get(b));
});
for (const o of order) {
  const key = keyOf(o);
  if (!book.serials[key]) {
    const letter = o.kind === "bank" || o.col === "tide" || o.kind === "experiment" ? "A" : letterOf(o.name);
    book.serials[key] = stem(o.col, o.name, o.kind) + "-" + letter + o.v;
  }
  o.serial = book.serials[key];
}
const taken = new Map();
for (const [key, s] of Object.entries(book.serials)) { if (taken.has(s)) problems.push(`serial ${s} is on both ${taken.get(s)} and ${key}`); taken.set(s, key); }

/* ---- each drawing carries its serial on its own page; First Sheets are published and keep only their LD- code ---- */
const stampFile = (file, s) => { if (s) rewrite(at(file), svg => stamp(svg, s)); };
for (const o of images) if (o.src) stampFile(o.src, o.serial);
// the history copy of the version now is not listed on its own, but it is the same drawing
for (const f of finished) stampFile(`drafts/history/${f.name}.v${f.v}.svg`, book.serials[`sheet/${f.name}/${f.v}`]);
stampCoast(dir, n => book.serials[`sheet/tide-t${n}/1`] || "");

/* ---- the parent: the image this one grew from ---- */
const serial = (kind, name, v) => book.serials[`${kind}/${name}/${v}`] || "";
const roughOrRiff = name => serial("riff", name, 0) || serial("rough", name, 0);
const firstDrawing = name => { for (let n = 1; n < 100; n++) if (serial("sheet", name, n)) return serial("sheet", name, n); return roughOrRiff(name); };
function parentOf(o) {
  if (o.kind === "bank" || o.kind === "experiment" || o.col === "tide") return "";
  if (o.v > 1) for (let n = o.v - 1; n > 0; n--) if (serial("sheet", o.name, n)) return serial("sheet", o.name, n);
  if (o.kind === "sheet" && roughOrRiff(o.name)) return roughOrRiff(o.name);
  if (o.kind === "riff" && serial("rough", rootOf(o.name), 0)) return serial("rough", rootOf(o.name), 0);
  const from = (family.from || {})[o.name];                    // a new exploration of a First Sheet
  if (from) return serial("bank", from, 1);
  const parent = childOf(rootOf(o.name));
  return parent ? firstDrawing(parent) : "";
}
const items = images.map(o => ({ serial: o.serial, parent: parentOf(o), col: o.col, name: o.name, title: o.title, src: o.src, kind: o.kind, v: o.v, latest: o.latest, code: o.code, stage: o.stage }));
const where = o => COLLECTIONS.findIndex(c => c.id === o.col);
items.sort((a, b) => where(a) - where(b) || a.serial.localeCompare(b.serial, "en", { numeric: true }));

const lines = list => list.map(x => "    " + JSON.stringify(x)).join(",\n");
fs.writeFileSync(at("data/library.js"), "/* Every image made so far. Made by tools/build_library.js. */\nwindow.LTD_LIBRARY = {\n  \"collections\": [\n" + lines(COLLECTIONS) + "\n  ],\n  \"items\": [\n" + lines(items) + "\n  ]\n};\n");
const sorted = o => "{\n" + Object.keys(o).sort().map(k => "    " + JSON.stringify(k) + ": " + JSON.stringify(o[k])).join(",\n") + "\n  }";
fs.writeFileSync(at("drafts/serials.json"), `{\n  "ideas": ${sorted(book.ideas)},\n  "series": ${sorted(book.series)},\n  "serials": ${sorted(book.serials)}\n}\n`);
const count = key => items.reduce((n, x) => (n[x[key]] = (n[x[key]] || 0) + 1, n), {});
console.log(`library: ${items.length} images\n  by collection ${JSON.stringify(count("col"))}\n  by stage ${JSON.stringify(count("stage"))}` + (problems.length ? "\n❌ " + problems.join("\n❌ ") : ""));
