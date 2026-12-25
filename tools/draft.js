#!/usr/bin/env node
/* Draw one draft sheet to a PNG and check it. Usage: node tools/draft.js drafts/x/name.js out.png [x y w h]
   The draft file is: module.exports = { rc: { cat, type, level, title, how, inspired, about }, draw(k) { return svgString } }; */
const fs = require("fs"), path = require("path"), vm = require("vm");
const [file, png, ...crop] = process.argv.slice(2);                 // crop: x y w h in page units, to zoom in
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
if ((rc.how || "").length > 24 || (rc.how || "").split(/\s+/).length > 4) problems.push("how: empty, or four words at most");
if (rc.about) problems.push("about: leave it out; the page has no explaining text");
const words = (out.svg.match(/<text/g) || []).length;
if (words > 12) problems.push(words - 4 + " pieces of text on the page: the child works it out from the drawing (numbers 1 2 3 are enough)");
if (/NaN|undefined/.test(out.svg)) problems.push("the SVG contains NaN or undefined");
if ((out.svg.match(/<g\b/g) || []).length !== (out.svg.match(/<\/g>/g) || []).length) problems.push("unmatched <g> tags: the picture will not open as an image");
(async () => {
  const { chromium } = require("playwright");
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 850, height: 1100 }, deviceScaleFactor: 2 });
  await p.setContent('<link href="https://fonts.googleapis.com/css2?family=Grandstander:wght@400;700&family=Patrick+Hand&family=Quicksand:wght@500;600;700&display=swap" rel="stylesheet"><body style="margin:0">' + out.svg.replace('width="8.5in" height="11in"', 'width="850" height="1100"'));
  await p.waitForTimeout(600); await p.screenshot(crop.length === 4 ? { path: png, clip: { x: +crop[0], y: +crop[1], width: +crop[2], height: +crop[3] } } : { path: png }); await b.close();
  console.log(problems.length ? "❌ " + problems.join("\n❌ ") : "✅ checks pass");
  console.log("picture: " + png + " (open it with the Read tool and look)");
})();
