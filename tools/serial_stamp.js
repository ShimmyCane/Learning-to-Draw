/* Prints a drawing's serial (planning/serials.md) small in the top right corner of its page, above the name line,
   so it shows on paper, on the drawing page and in thumbnails. Stamping again replaces the old serial, so a rebuild
   gives the same file. Used by tools/build_library.js and tools/build_coast.js. */
const fs = require("fs"), path = require("path");
const OLD = /<text id="serial"[^>]*>[^<]*<\/text>/;
const tag = serial => `<text id="serial" x="790" y="34" text-anchor="end" font-family="Quicksand, Arial, sans-serif" font-size="13" font-weight="600" fill="#555">${serial}</text>`;
const stamp = (svg, serial) => (OLD.test(svg) ? svg.replace(OLD, () => tag(serial)) : svg.replace(/<\/svg>(?![\s\S]*<\/svg>)/, () => tag(serial) + "\n</svg>"));

function rewrite(file, change) {                             // writes only when something differs
  if (!fs.existsSync(file)) return;
  const was = fs.readFileSync(file, "utf8"), now = change(was);
  if (now !== was) fs.writeFileSync(file, now);
}
// the tide pool sheets also live inside drafts/coast/sheet/*.js (draw.html) and drafts/coast/index.html (print page)
function stampCoast(root, serialOf) {                        // serialOf(n) → the serial of sheet tN, or ""
  const coast = path.join(root, "drafts/coast"), sheets = path.join(coast, "sheet");
  for (const f of fs.existsSync(sheets) ? fs.readdirSync(sheets) : []) {
    const n = (f.match(/^t(\d+)\.js$/) || [])[1];
    if (!n || !serialOf(+n)) continue;
    rewrite(path.join(sheets, f), text => {
      const s = JSON.parse(text.replace(/^window\.LTD_SHEET = |;\s*$/g, ""));
      s.svg = stamp(s.svg, serialOf(+n));
      return "window.LTD_SHEET = " + JSON.stringify(s) + ";\n";
    });
  }
  rewrite(path.join(coast, "index.html"), html => html.replace(/<div class="page" id="LD-KT(\d+)">[\s\S]*?<\/svg>/g, (page, n) => (serialOf(+n) ? stamp(page, serialOf(+n)) : page)));
}
module.exports = { stamp, rewrite, stampCoast };
