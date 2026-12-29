# Learning to Draw — lessons

## 2026-11-09 (round 1)

- **Record every drawn point.** The engine logs each point it draws; the checker then proves nothing touches the margins, the header or the footer. It caught four sheets on the first run (spirals too big, wide words, sun rays).
- **Pause the point log for the header.** Header and footer text sit outside the drawing box on purpose; the frame turns the log off while it writes them.
- **Fat letters = a wide black stroke under a narrower white one.** Closed strokes (O) need flat ends, or the square cap pokes out where the stroke starts.
- **Don't write fingerprints when the check fails**, or a broken sheet becomes the baseline.
- **Look at a contact strip.** Rendering all five sheets of a kind side by side (Playwright) found overlapping labels (sailboat dots, "Look" over the grid numbers) that the checker can't see.
- **A Supabase call can stop for a confirmation.** If it times out, don't retry in the same turn; leave the SQL in the repo and mark the database "not applied".

## 2026-11-09 (round 1b)

- **The art rule is attribution.** Every sheet now prints an `about` line (one true sentence about the source) above the footer; the checker requires it and keeps it under 100 characters so it fits on one line.

## 2026-12-07 (Rockwell scenes, H6–H8)

- **The checker doesn't measure text width.** Long footers (title + "inspired by …") ran off the page on two new sheets and the checker passed. Render every new sheet and look; keep the footer under about 95 characters (shorten the source name, keep the year in `about`).

## 2026-12-25 (The Tower, K1; drawing on a sheet)

- **Build the form from the rule.** Stone rows drawn as arcs that lift more the higher they are made the tower read as round at once.
- **Render at full page width to judge it.** The print-mode screenshot was half size and hid overlaps (gear over a window, a crane floating in the air).
- **`mix-blend-mode: multiply` on the drawing canvas** keeps the black lines over any colour, so no layered art is needed.
- **Not yet tried on a real iPad** (pen, palm and pinch were simulated in Chromium).

## 2026-12-25 (Haiku as sheet maker: three trials)

- Setup: `tools/make-sheet/INSTRUCTIONS.md`, `tools/draft.js`, the drawing kit in `js/sheets.js`; drafts in `drafts/haiku/` (not in the catalog). The coordinator gave each one a title, a task idea and an art idea, then two review prompts.
- It follows the process, stays in the margins and fixes small faults. It does not reach The Tower: figures are boxes and circles, little to discover.
- The biggest gains came from "compare with the worked example and redraw one part". Its self-scores are generous; do not use them as the gate.
- Worth trying next: ready-made parts (heads, helmets, wings, hands) drawn by a stronger model for Haiku to compose, and a stronger model as the reviewer.

## 2026-12-25 (Haiku, second trial: puzzle sheets with almost no words)

- Three gated stages (shapes, detail, child test) with two sheets: `drafts/haiku2/`.
- The child test worked for logic: it removed answers printed in step 2 and finished a cut shape properly.
- Asked for few words, it drew very little: two sparse, easy pages. Richness has to be required, or supplied as parts.
- Gear Wars studio sheets (kind K) now letter in Grandstander.

## 2026-12-25 (Haiku with a Sonnet art director: two sheets)

- `tools/make-sheet/ART-DIRECTOR.md`; drafts in `drafts/duo/`. Haiku draft, Sonnet notes with tested code, Haiku applies, twice.
- A very large jump in quality, and Sonnet caught logic faults Haiku's own child test missed (unreadable turning arrows, a step 3 that could not be solved, a gear that was not a true mirror).
- Be honest about who drew it: Haiku pasted Sonnet's code, for the gate the whole drawing. The Haiku rounds add little once Sonnet writes code; next time try Sonnet drawing straight from a Haiku draft or idea.

## 2026-12-25 (the whole loop: idea → pick → riff → develop → review → rework)

Jimmy: "I feel like you've understood the assignment."

**What worked**
- **Let Jimmy choose cheaply, then spend.** Rough sketches for choosing; real effort only on the picks. A second round of variations without that effort disappointed.
- **A second pair of eyes that looks before reading the code**, told to redraw the three worst things.
- **Write the note into the brief, word for word.** Reworks answered the note when the helper saw Jimmy's own words.
- **Turn praise into series.** "Love this" became games, gear machines, stories and kit sets, each with its own composition and theme handed out in advance so none was drawn twice.
- **Show the process.** The rough beside the finished sheet was the feature Jimmy liked most: keep every judged version.
- **Ask the paper.** A printed line-weight page settled what screens could not: light lines are enough.

**What to watch**
- Twenty helpers at once hit the usage limit and all stopped half way. Waves of six.
- Helpers make extras and reuse names (five stories appeared under an old riff's name). Give exact file names and check the folder afterwards.
- A note can be read two ways ("cull to 75% of gears"): take the reading that leaves the child something to do, and say so.
- Open every picture as an image; one stray tag left a sheet blank.
- A shell command with an unset variable waited on input until it timed out: set paths in each call.
- Before publishing to the catalog, give each developed sheet its own code (several drafts share K numbers).

## 2026-12-26 (round 4)
- A button that does two things loses meaning: a note on the testing page also sent the sheet back, so praise ("Yes yes") read as a complaint. Note and Send back are separate now.
- Two-player games need their rule in words at the top. Picture cards alone did not carry it. Simulating play found unfair openings (gear train) before a child did.
- When no new verdicts show, check the database before anything else: the device had not signed in.
- A hearted idea goes to a single rough first (stage 2); `sort.html` shows it alone.

## 2026-12-28 (tide pool set)
- A set asked for after an outing goes straight to finished pages; one shared kit of parts (shells, rocks, anemones) in one file made 14 consistent sheets. `drafts/coast/`, `node tools/build_coast.js`.
- Check that each track ends at the animal that makes it: the first pass led paw prints to a bird, and the margin check cannot see that.
- Public repo: keep the outing's place and date out of the sheets and notes.
- Jimmy wants sheet code in small files (one per sheet, shared parts apart), not one large file. Split first and compare the built page byte for byte before adding sheets.
- `tools/save_reviews.js` reads with the publishable key and gets 401: verdicts are read through the Supabase connector until that is settled.
- "Draw on Device": outing sheets reuse `draw.html` through one small script a sheet (`drafts/coast/sheet/`), so it works from a file.

## 2026-12-28 (round 3 riffs, Choose page)
- What Jimmy has reviewed is not shown to him again (sort.html, finished.html). The newest series goes first.
- When he says he has reviewed things, read `ltd_reviews` and do all the liked ones; do not ask which group first.
- A cloud made of smoothed spikes reads as a splash: build the scallops as separate arcs and draw them unsmoothed.
- New rules on game sheets (round 3) are not play-tested yet.

## 2026-12-28 (developing 54 picks)
- Developing many picks: one agent a batch of up to about 18, each writing its own blurbs file, then one build and a fresh agent on the weak ones.
- Verdicts read through the connector are added to `drafts/reviews.json` by hand, with the judged versions copied to `drafts/history/` first, while `save_reviews.js` gets 401.

## 2026-12-28 (site v1.0 and v1.1: pages, drawing tools)
- Show mock-ups made with rough working code, not drawings of the idea: they were approved as shown, and the code carried over.
- A stroke is plain data with a seed, so undo and reload repaint it identically. Test that by comparing canvas pictures.
- A marker that never darkens: one light opaque tint composited with `darken`. Test by reading pixels before and after a second pass.
- Time-of-day taste data is uneven (some times have one day of blues only). Say so on screen (borrowed colours shown faded).
- Notes can arrive minutes after a merge: read `ltd_reviews` again before saying nothing is outstanding.


## 2026-12-28, drawing tools after a real test (v1.3)
- The owner's notes: oil looked like tyre tracks (needs brushstrokes that blend into each other); watercolour looked like an air sprayer. Stamped dots and parallel stripes do not read as paint; per-hair paint that picks up colour, and one whole-stroke wash with a pooled rim, do.
- Show only real picks in a palette; no faded stand-ins.
- Offer many playful tools one card at a time, a new one each visit, not a long menu.
- aibrush is AGPL-3.0: take ideas only, never copy its code here.

## 2026-12-29 (explorations from the First Sheets)

- A validated idea goes straight to drawn A to D. A text plan of compositions was the wrong deliverable.
- A shared helper block, written into each sketch by a generator, kept 44 files standalone and consistent (soft grids, mirror lines, numbered dots).
- Contact sheets of all four side by side showed overlaps and title collisions that the margin check does not catch. Keep titles to about 26 characters.

## 2026-12-29 (developing 24 picks to 50%)

- Before developing picks, compare picked with not picked: the reason a rough was made is often not why it was chosen.
- Four agents, each on one kind of method (grids, mirrors, patterns, big figures), with one shared brief, kept 24 sheets consistent. Review all on contact sheets afterwards.

## 2026-12-29 (review of the 50% drafts)

- Developing must not close the picture up: leave room for the child to decide what things are (snail's rooms).
- To trace: dot the big shapes (roof, wall), not scattered corner points.
- A dot-to-dot should hide its subject: the body and outline are the dots; faces and fiddly parts stay as line.
- Puzzles want a second payoff: small solved pieces that build a bigger hidden picture.
- A sheet that only repeats a rough reads as generic: add characters doing things and places to build on.
