#!/usr/bin/env node
/* drafts/sketches/*.js → an .svg beside each, data/sketches.js (the sorting page) and drafts/sketches/README.md (a gallery).
   Usage: node tools/build_sketches.js. A sketch that does not draw is reported and left out. */
const fs = require("fs"), path = require("path"), vm = require("vm"), dir = path.join(__dirname, ".."), from = path.join(dir, "drafts/sketches");
const ctx = { console }; ctx.window = ctx; ctx.globalThis = ctx; vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(dir, "js/sheets.js"), "utf8"), ctx);
const list = [], failed = [];
for (const f of fs.readdirSync(from).filter(f => f.endsWith(".js")).sort()) {
  const name = f.slice(0, -3);
  try {
    const mod = { exports: {} };
    vm.runInContext("(function (module) {" + fs.readFileSync(path.join(from, f), "utf8") + "\n})", ctx, { filename: f, timeout: 5000 })(mod);
    const rc = mod.exports.rc, svg = ctx.LTD.draft(rc, mod.exports.draw).svg;
    if (/NaN|undefined/.test(svg)) throw new Error("NaN or undefined in the drawing");
    const out = svg.split("#" + ctx.LTD.codeOf(rc)).join("sketch");          // a sketch has no sheet code yet
    fs.writeFileSync(path.join(from, name + ".svg"), out + "\n");
    list.push({ code: "SKETCH-" + name, title: rc.title, src: "drafts/sketches/" + name + ".svg" });
  } catch (e) { failed.push(f + ": " + e.message); }
}
fs.writeFileSync(path.join(dir, "data/sketches.js"), "/* Rough sketches to say yes or no to (sort.html). Made by tools/build_sketches.js. */\nwindow.LTD_SKETCHES = [\n" + list.map(s => "  " + JSON.stringify(s)).join(",\n") + "\n];\n");
const cells = list.map(s => `<td align="center" width="25%"><a href="${path.basename(s.src)}"><img src="${path.basename(s.src)}" width="200"></a><br>${s.title}</td>`);
const rows = []; for (let i = 0; i < cells.length; i += 4) rows.push("<tr>" + cells.slice(i, i + 4).join("") + "</tr>");
fs.writeFileSync(path.join(from, "README.md"), `# Rough sketches\n\n${list.length} roughs for choosing, not for printing. Say yes or no on the site's \`sort.html\` (grown-ups page).\n\n<table>\n${rows.join("\n")}\n</table>\n`);
console.log(list.length + " sketches built" + (failed.length ? "\n❌ " + failed.join("\n❌ ") : ""));
