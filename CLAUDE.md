# Learning to Draw — Claude Code pointer

Purpose: easy follow-along drawing worksheets to print (Letter, one- or two-sided) for the kids: lines and shapes first, then letters, 3-D, and step-by-step things like a cat or a car. Lives inside the Felix Maze repo for now; self-contained so it can move to its own repo later (copy this folder, nothing outside it is used except the `../index.html` link back).

- **Read `planning/preferences.md` before any drawing or review work.** After Jimmy reviews, run `node tools/save_reviews.js` first.
- Design: `schematic.md` · Process (six stages): `process.md` · Quality check: `qc.md` · Goals: `todo.md`
- Research: start at `research/README.md`; `research/topics.md` and `research/index.html` (a new "What I was thinking" panel per round)
- Q&A history: `convo/` (never compact; start a new version instead)
- AI notes: `04 AI/brief.md` and `04 AI/lessons.md`
- Shared conventions: the Index repo's root `CLAUDE.md` (public repo, privacy) and its `02 Refs/Skills/` (start-project, ipad-website, settings-gear, supabase-link, smoke-test)

How to run: open `index.html` (works from the file or GitHub Pages; no server). One sheet: `sheet.html?code=LD-A1`. The site: `index.html` shows the collections and the drafts by stage, `set.html` one whole collection with each picture's serial and lineage (from `data/library.js`), `grownups.html` everything else (map in `schematic.md`). All sheets are archived until Jimmy approves new ones; finish no new sheet until asked. Rough sketches to choose from: `drafts/sketches/` (A) and `drafts/riffs/` (B, C, D); developed picks in `drafts/finished/` (`finished.html`) (`node tools/build_sketches.js`, `sort.html`).
Other sources: brief and ideas in `planning/continents/`, `planning/sky/`, `planning/dice/`, `planning/expansion-wars/` (lore: `lore/` in the Expansion-Wars repo); roughs `drafts/sketches/{cont,sky,dice,xw}-*`, each a tab on `sort.html` (`BATCHES` in `tools/build_sketches.js`). New explorations of the First Sheets are `fs-*` (`planning/explorations/`).
Making a sheet: `planning/worksheet-generator.md` (a rough sketch and a yes first). Ideas: edit `planning/gear-wars/worksheets.md`, then `node tools/build_ideas.js` (`--check` to verify).
Outing set: `drafts/coast/` (`kit.js`, `parts/`, one file per sheet in `pages/`), built by `node tools/build_coast.js` into `drafts/coast/index.html` (print page).
Check the bank: `node tools/check_sheets.js` (every sheet draws, stays inside the margins, has its code and footer, and matches `tools/fingerprints.json`; `--update` only when a change to a published sheet is intended).

Rules:
- **Every merge bumps the version:** `node tools/bump_version.js "what changed, in plain words"`, then `node tools/bump_version.js --check`, in the same PR (any change to pages, styles, scripts, data or drawings; docs-only changes do not bump). It sets `?v=` on every link, tints the background and writes `version log.md`.
- The ⚙️ on every site page is `js/settings.js` (Index `04 AI/Skills/settings_gear.md`): pages, family log in, notes, version log, errors.
- Letter portrait, black and white. Every sheet has "Learning to Draw #code" at the top and the "inspired by" footer.
- A sheet is a recipe in `data/catalog.js`; `js/sheets.js` draws it. Engine changes can change published sheets; the check must pass before committing.
- Joy first: white space, a finished example, then less help each row (look → trace → dots → on your own).
- First names only, no ages or schools; the children are "younger" and "older" in the data. Scans of drawings go in `private/` (ignored).
- Inspiration stays inspiration (`research/inspiration.md`): an artwork gives the first idea; the sheet's goal is a fun worksheet, never a reproduction of the work or its composition.
- Art is "inspired by", never traced, and properly attributed: `inspired` names the source and `about` tells one line about them, a couple of years above the kids' reading level. Living artists are fine with attribution.
- Art sheets (`oneSided: true`) print on one side; `draw.html` draws on any non-guide sheet, and the drawing stays on the device.
- Drawing tools: `js/brushes.js` (a stroke is plain data and must repaint the same). Magic tools: `js/magic.js` (twenty cards, one at a time; each visit starts on the next). Colours: `data/palettes.js` (rainbow, this time of day, blues, opposites, blends) from Colores Azules picks, no borrowed fill-ins; codes and time bands only, never dates.
- Retire, don't delete: a replaced sheet gets `retired: true`; its code is never reused.
- Supabase: Family project, app `learning-to-draw`, table `ltd_reviews` (`supabase/001_reviews.sql`). The table exists in Family (checked 2026-12-25).
