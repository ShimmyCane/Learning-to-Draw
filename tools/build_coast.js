#!/usr/bin/env node
/* Draw the tide pool set (drafts/coast/sheets.js): a printable page (drafts/coast/index.html),
   a PDF and an overview picture. Usage: node tools/build_coast.js [--pdf out.pdf] [--png outdir] */
const fs = require("fs"), path = require("path"), vm = require("vm");
const root = path.join(__dirname, ".."), dir = path.join(root, "drafts/coast");
const ctx = { console }; ctx.window = ctx; ctx.globalThis = ctx; vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(root, "js/sheets.js"), "utf8"), ctx);
const make = require(path.join(dir, "sheets.js"));
const { x0, y0, x1, y1 } = ctx.LTD.BOX;
let kit; ctx.LTD.draft({ cat: "K", type: "T0", level: 1, title: "" }, k => { kit = k; return ""; });
const list = make(kit);
let bad = 0;
const svgs = list.map(({ rc, draw }) => {
  const { svg, pts } = ctx.LTD.draft(rc, draw);
  const off = pts.filter(([x, y]) => !(x >= x0 && x <= x1 && y >= y0 && y <= y1));
  if (off.length || /NaN|undefined/.test(svg)) { bad++; console.log("❌", rc.title, off.length, "outside", off.slice(0, 3).map(p => p.map(Math.round).join(","))); }
  return svg;
});
const fonts = '<link href="https://fonts.googleapis.com/css2?family=Grandstander:wght@400;700&family=Patrick+Hand&family=Quicksand:wght@500;600;700&display=swap" rel="stylesheet">';
const html = `<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Tide pool sheets</title>${fonts}
<style>body{margin:0;background:#f6f1e7;font-family:Quicksand,sans-serif}header{padding:16px;text-align:center}button{font:700 20px Quicksand,sans-serif;min-height:52px;padding:0 24px;border:3px solid #111;border-radius:14px;background:#ffe3a3;box-shadow:0 4px 0 #111}
.page svg{display:block;width:min(100%,8.5in);height:auto;margin:0 auto 20px;box-shadow:0 2px 8px #0003}
@page{size:letter;margin:0}@media print{header{display:none}body{background:#fff}.page{break-after:page}.page:last-child{break-after:auto}.page svg{width:8.5in;height:11in;margin:0;box-shadow:none}}</style>
<header><h1>A day at the tide pools</h1><p>${list.length} sheets to draw on. Print one side.</p><button onclick="print()">🖨️ Print</button></header>
${svgs.map(s => `<div class="page">${s}</div>`).join("\n")}
`;
fs.writeFileSync(path.join(dir, "index.html"), html);
console.log(list.length + " sheets, " + bad + " with problems");
const arg = f => { const i = process.argv.indexOf(f); return i > 0 ? process.argv[i + 1] : null; };
(async () => {
  const pdf = arg("--pdf"), png = arg("--png"); if (!pdf && !png) return;
  const { chromium } = require("playwright");
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 850, height: 1100 } });
  await p.goto("file://" + path.join(dir, "index.html"), { waitUntil: "networkidle" }); await p.evaluate(() => document.fonts.ready);
  if (pdf) await p.pdf({ path: pdf, preferCSSPageSize: true, printBackground: true });
  if (png) {
    await p.setViewportSize({ width: 2125, height: 1100 });
    const cells = svgs.map(s => `<div style="width:425px">${s.replace('width="8.5in" height="11in"', 'width="425" height="550"')}</div>`);
    for (let i = 0; i * 10 < cells.length; i++) { await p.setContent(fonts + `<body style="margin:0;background:#999;display:flex;flex-wrap:wrap">${cells.slice(i * 10, i * 10 + 10).join("")}`, { waitUntil: "networkidle" }); await p.screenshot({ path: path.join(png, "contact" + i + ".png") }); }
  }
  await b.close();
})();
