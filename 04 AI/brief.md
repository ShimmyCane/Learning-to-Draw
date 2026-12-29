# Learning to Draw — brief (for Claude)

**What it is:** printable drawing worksheets (Letter portrait, black and white) in 10 kinds × 5 sheets, with a generate → review → print loop borrowed from Felix Maze. Folder `learning-to-draw/` inside the Felix-Maze repo, self-contained so it can become its own repo.

**State (2026-12-29, v1.7):** 18 of the 24 are kept; six redrawn from Jimmy's notes wait on `finished.html`. The home page box "From idea to ❤️" lists every stage (`index.html`, `STAGES`). Anonymous reads of `ltd_reviews` are refused now, so `node tools/save_reviews.js rows.json` takes rows read another way.

**State (2026-12-29, v1.5):** 24 picks are developed to 50% (`drafts/finished/fs-*`, brief `planning/explorations/develop-50.md`), waiting for Jimmy on `finished.html`. Picks are saved in `drafts/picks.json`.

**State (2026-12-29, v1.4):** 44 new roughs (`fs-*`, A to D for the 11 First Sheets in the SITE note) are on the Choose page (PR #31, merged on Jimmy's yes), waiting for picks. `drafts/family.json` `from` links each to its First Sheet. All earlier requests for 5 or 10 versions have them.

**State (2026-12-29, notes read):** read the live `ltd_reviews` table: 4 open flags (LD-A1, FINAL-heart-the-lion-dance-e, SITE on set.html v1.3, LD-A5), 50 flags already reworked and merged. Nothing built, so nothing marked done. Four questions are in `convo/convo v0.8.md`; the items are in `todo.md` under 2026-12-29.

**State (2026-12-28, v1.x):** the home page shows each collection three at a time (approved), with dots and folding; `set.html` holds every drawing with its lineage serial, rejected at the back. The drawing page has Pen, Marker, Water, Oil (`js/brushes.js`: washes and bristle paint that picks up what is under it) and twenty Magic tools (`js/magic.js`, one card at a time, next card each visit). Colour rows (`data/palettes.js`): rainbow (starts here), this time of day (own picks only), blues, opposites, blends. ⚙️ (`js/settings.js`) holds pages, family log in, notes, version log, errors. **Every merge bumps the version** (`tools/bump_version.js`). Not yet tried on a real iPad or Pencil, and family log in has not been tried from the new drawer.

**What Jimmy wants from ideas:** not hearts on a list, but proven templates and principles of a good worksheet, kept in research (`research/good-worksheets/`), and future ideas shown as pictures.

**State (2026-12-25, site 2.0):** the site is a wall of pictures with ideas to ❤️ and one grown-ups page. All 80 sheets are archived; making sheets is paused until Jimmy asks. The pages and data are described in `schematic.md`. The notes below are the first round's history.

**State (2026-11-09, round 1):**
- 50 sheets in `data/catalog.js`, all pass `tools/check_sheets.js` (margins, code, footer, fingerprints written).
- Pages: home, sheet, pack (bulk, one/two-sided, flip), review, research. Smoke-tested offline at 390 and 1024 px: no errors, no sideways scroll.
- Reviews live on the device (`ltd.reviews` in localStorage).
- **Database (since applied; the table exists, checked 2026-12-25).** At the time: `supabase/001_reviews.sql` and `test_001_reviews_rollback.sql` are written. The rolled-back test was sent to the Family project, but the Supabase tool asked for a confirmation that wasn't answered in time, so nothing ran. Next: run the test (expect `RESULT: signed-in rows=2, names refused=true, anon=-1`), then apply the migration, then check `app_table_unregistered`.

**Decisions:**
- Codes `LD-<A–J><1–5>`; retire, don't delete.
- Children are "younger" / "older" in the data, never names or ages (public repo).
- Shared `js/app.js` is a copy in each sub-project (no cross-folder imports), so each folder can leave on its own.
- Inspired-by footers plus a one-line `about` on every sheet. Rule clarified 2026-11-09: attribution, not whether the artist is living. (Gee's Bend could come back to I5 now, with attribution.)

**Open questions:** `convo/convo v0.1.md`.
