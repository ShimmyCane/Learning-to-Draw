# Learning to Draw — Schematic

**Track:** A. Family play (simple, graphic, few words; options in ⚙️). The sheets are the product; the pages are for picking, reviewing and printing.
**Status:** Site 3.0 (2026-12-28): collections and drafts. All 80 sheets of the first bank are archived (collection First Sheets).
**Platform:** plain HTML/CSS/JS, no build, GitHub Pages (inside Felix-Maze for now). Sheets print on US Letter, portrait, black and white.
**Conversation:** `convo/convo v0.1.md`

## Purpose

Easy-to-follow drawing worksheets the kids can do at the table: start with lines and shapes, grow into letters, 3-D and drawing real things (a cat, a car, a vehicle on wheels) with the aim of teaching how to draw, step by step. Borrowed from Felix Maze: a recipe bank, a check before publishing, a review loop with flags, and bulk printing.

## Pages

In one line: **see the sets, tap a picture, print or draw.** Reviewing and settings are behind the gear and in Drafts. First proposal: [`planning/site/proposal.md`](planning/site/proposal.md).

| Page | What it does |
|---|---|
| `index.html` | One folding section per collection: approved and kept pictures, three at a time with dots (latest versions only; Tide Pools first), and **See all N**. Under them, **Drafts**: rough ideas to choose, sheets to review, being reworked, print and test, each with a count and a few pictures. No rejected pictures |
| `set.html?set=tide` | A whole collection: approved, kept, in review, being reworked, roughs and earlier drawings, then rejected, folded away at the back. A tap opens the picture large (`&s=` serial): title, serial, what it grew from and into, Print, Flag (a note you can edit), Test digitally |
| `sheet.html?code=LD-K1` | One sheet: ✏️ Draw, 🖨️ Print; arrows or a swipe for the next. Archived sheets still open. An old step-by-step sheet (`guide: true`) shows its steps and a drawing pad (`js/steps.js`) |
| `draw.html?code=LD-K1`, `?s=serial` | The paper fills the screen. Colours for the time of day above the tools: Pen, Marker, Water, Oil, Magic (stamps, mirror, sparkle, rainbow), Colour, Size, Rubber, Undo, More (redo, zoom, start again), Done. Save and Share at the top. A pen beats a palm; two fingers zoom; the drawing stays on the device |
| `grownups.html` | Rough sketches waiting for 👍 or 👎 (`data/sketches.js`), who is drawing, loved ideas, print several, notes, how it went, copy for Claude, family account, problems on this device |
| `sort.html` | One idea at a time: rough A and its riffs B, C, D. Tap any to pick, 🔍 to look closer, Next. Picks show on the grown-ups page |
| `finished.html` | Stage 5: one developed sheet at a time, how it grew underneath: 👍 Keep, ✏️ Needs work, 👎 Drop, notes, a line-weight slider |
| `testing.html` | Stage 6: kept sheets to print and try; ❤️ approves and posts it to the wall, a note sends it back |
| `archive.html` | Every retired sheet |
| `pack.html`, `review.html` | Only send old links to the grown-ups page |
| `research/index.html` | What I was thinking (round 1), the ten kinds, topics tracked |

**The way to approved:** ❤️ idea → rough sketch → Jimmy says yes → finished → printed once and tried → a recipe in `data/catalog.js` without `retired`. See [`planning/worksheet-generator.md`](planning/worksheet-generator.md).

**Kind K, Gear Wars studio** (prototype: LD-K1 The Tower). Art sheets are `oneSided`: bulk print leaves their back empty. Plan: (character design, hats, weapons; one side only): [`gear-wars/schematic.md`](gear-wars/schematic.md).

## The sheet (the template)

- Letter portrait, 8.5 × 11 in; drawing units are 1/100 inch (850 × 1100).
- Top line: "Learning to Draw #LD-A1" and "Name ____". Title (big, hand font), level dots ●○○, one line saying what to do.
- Drawing box 0.5 in from the sides, clear of the header and footer (`LTD.BOX`; the checker proves every point is inside).
- Footer: "Learning to Draw #code · title · inspired by …".
- Ink is black; lines to trace are grey dashes; helper dots are grey. A big black dot is where to start.
- **The fade:** look (black) → trace (dashes) → dots → on your own. Steps show the new part in black and earlier parts in grey.

## Numbering

`LD-<kind><type>`: kind is a letter A–J, type is 1–5. **LD-H2** = Shapes into things, sheet 2 (Draw a car). New sheets in a kind take the next number (6, 7 …); retired codes are never reused.

## The ten kinds × five sheets

| | Kind | Sheets |
|---|---|---|
| A | Lines | bee to the flower (straight), rain (up-down, slants), mountains (zigzag), waves and loops, snail spirals |
| B | Shapes | circles, squares and rectangles, triangles, diamonds and ovals, stars and hearts (+ "make a picture" box) |
| C | Connect the dots | star 1–10, house 1–12, fish 1–15, rocket 1–20, sailboat A–G |
| D | Mirror | butterfly, pine tree, funny face, flower vase, robot on a dot grid |
| E | Grid copy | kite 3×3, house 4×4, cat face 5×5, car 6×6, sailboat 6×6 |
| F | Letters | A–E, 1–5 (stroke numbers, trace → dots → own), fat block, bubble, 3-D letters |
| G | 3-D | cube, cylinder, cone, shading a ball, the road far away (one-point perspective) |
| H | Shapes into things | cat, car, house, fish, rocket (5 steps, then your turn) |
| I | Patterns | borders, pattern pizza, what comes next, bricks and scales, quilt square |
| J | Finish the picture | squiggles, circles into things, faces, what's in the jar, build a vehicle on wheels |

## Levels 1–3

Level 1 has the most help (a dotted starter in the "Your turn" box, dots on every mirror point, start dot on the copy grid). Level 2 has some (corner dots). Level 3 has none. Levels are about help, not ages; faces from each child set what to print next.

## Engine (`js/`)

| File | What it holds |
|---|---|
| `sheets.js` | Drawing helpers (trace, dots, fat letters), small pictures, step drawings, a stroke font, the page frame, one template per kind |
| `app.js` | Reviews on the device + Supabase sync, problems, printing pages one- or two-sided, card pictures |
| `bank.js` | The wall, the archive, a lookup that finds both, the three faces |
| `draw.js`, `steps.js`, `grownups.js` | One page each: drawing, step-by-step sheets, the grown-ups page |
| `config.js` | Family project URL + publishable key, table name |
| `library-view.js` | The library on screen (`index.html`, `set.html`): stage after this device's verdicts, pictures |
| `data/library.js` | Every image with its serial, parent, collection and stage. Made by `tools/build_library.js` |
| `data/catalog.js` | The published sheets: one recipe each |
| `data/ideas.js` | Made from `planning/gear-wars/worksheets.md` by `node tools/build_ideas.js` |
| `data/sketches.js` | Made by `node tools/build_sketches.js` from `drafts/sketches/` (A) and `drafts/riffs/` (B, C, D), with an `.svg` beside each and two gallery READMEs |

## Data

Supabase **Family** project, app `learning-to-draw`, table `ltd_reviews` (flags, faces, prints). Reviews are kept on the device first and synced when signed in with the family account on the grown-ups page. Hearts, faces and yes/no are `rating` rows told apart by `reason` (`heart`, `like`, `sketch`); an old rating has no reason. Notes are `flag` rows. `supabase/001_reviews.sql` + `test_001_reviews_rollback.sql`: the table exists in Family (checked 2026-12-25).

## Feedback

One question after drawing, verdicts on the review pages, and notes on the grown-ups page.
