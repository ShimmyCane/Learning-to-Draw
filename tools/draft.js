#!/usr/bin/env node
/* Draw one draft sheet to a PNG and check it. Usage: node tools/draft.js drafts/x/name.js out.png
   The draft file is: module.exports = { rc: { cat, type, level, title, how, inspired, about }, draw(k) { return svgString } }; */
const fs = require("fs"), path = require("path"), vm = require("vm");
const [file, png] = process.argv.slice(2);
if (!file || !png) { console.log("usage: node tools/draft.js <draft.js> <out.png>"); process.exit(1); }
const ctx = { console }; ctx.window = ctx; ctx.globalThis = ctx; vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(__dirname, "..", "js/sheets.js"), "utf8"), ctx);
const mod = { exports: {} };
let out;
try {
  vm.runInContext("(function (module) {" + fs.readFileSync(file, "utf8") + "\n})", ctx, { filename: file })(mod);
  out = ctx.LTD.draft(mod.exports.rc, mod.exports.draw);
} catch (e) { console.log("❌ does not draw: " + (e.stack || e).toString().split("\n").slice(0, 6).join("\n")); process.exit(1); }
const rc = mod.exports.rc, problems = [], { x0, y0, x1, y1 } = ctx.LTD.BOX;
const off = out.pts.filter(([x, y]) => !(x >= x0 && x <= x1 && y >= y0 && y <= y1));
if (off.length) problems.push(off.length + " points outside the drawing box (x " + x0 + "-" + x1 + ", y " + y0 + "-" + y1 + "), e.g. " + off.slice(0, 4).map(p => p.map(Math.round).join(",")).join(" "));
if (!rc.how || rc.how.length > 70) problems.push("how: needed, 70 characters at most");
if (!rc.about || rc.about.length > 100) problems.push("about: needed, 100 characters at most");
if (/NaN|undefined/.test(out.svg)) problems.push("the SVG contains NaN or undefined");
(async () => {
  const { chromium } = require("playwright");
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 850, height: 1100 } });
  await p.setContent('<link href="https://fonts.googleapis.com/css2?family=Patrick+Hand&family=Quicksand:wght@500;600;700&display=swap" rel="stylesheet"><body style="margin:0">' + out.svg.replace('width="8.5in" height="11in"', 'width="850" height="1100"'));
  await p.waitForTimeout(600); await p.screenshot({ path: png }); await b.close();
  console.log(problems.length ? "❌ " + problems.join("\n❌ ") : "✅ checks pass");
  console.log("picture: " + png + " (open it with the Read tool and look)");
})();
