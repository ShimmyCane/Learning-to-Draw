#!/usr/bin/env node
/* planning/gear-wars/worksheets.md → data/ideas.js, the cards under "What should we draw next?".
   Usage: node tools/build_ideas.js [--check]. The key comes from the title, so hearts survive renumbering. */
const fs = require("fs"), path = require("path"), dir = path.join(__dirname, "..");
const md = fs.readFileSync(path.join(dir, "planning/gear-wars/worksheets.md"), "utf8"), ideas = [];
let kind = "";
for (const l of md.split("\n")) {
  const h = l.match(/^## \d+\. (.+)/); if (h) kind = h[1];
  const m = l.match(/^\d+\. \*\*(.+?)\*\* (●+)(?: \(started: .*?\))? (.+) \*(.+?)\.?\*$/);
  if (m) ideas.push({ code: "IDEA-" + m[1].toLowerCase().replace(/['’]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""), title: m[1], text: m[3], teaches: m[4], kind });
}
const listed = (md.match(/^\d+\. \*\*/gm) || []).length;
if (ideas.length !== listed || new Set(ideas.map(i => i.code)).size !== listed) { console.log("❌ " + listed + " ideas in the list, " + ideas.length + " read, or two share a title"); process.exit(1); }
const out = "/* Made by tools/build_ideas.js from planning/gear-wars/worksheets.md. Do not edit here. */\nwindow.LTD_IDEAS = [\n" + ideas.map(i => "  " + JSON.stringify(i)).join(",\n") + "\n];\n";
const file = path.join(dir, "data/ideas.js");
if (process.argv.includes("--check")) {
  if (!fs.existsSync(file) || fs.readFileSync(file, "utf8") !== out) { console.log("❌ data/ideas.js is out of date: run node tools/build_ideas.js"); process.exit(1); }
  console.log("✅ " + ideas.length + " ideas are up to date.");
} else { fs.writeFileSync(file, out); console.log(ideas.length + " ideas written"); }
