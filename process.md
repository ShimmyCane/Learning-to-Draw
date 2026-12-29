# Learning to Draw — Process

## In Jimmy's words (2026-12-29)

The same list is on the grown-ups page (`grownups.html`); change both together.

- An idea (inspiration, a book, a project, a concept; maybe its values or goals) → roughs → A, B, C, D (A direct, B to D riffs) → drafts at 50 to 80% → Keep at 80%, over several rounds if needed → polish to 100% → print and test → flags and hearts → V1, V2, V3.
- A very strong idea gets more ("let's do five of those") and is tagged as a category to apply to other topics.
- The genealogy matters: keep every step visible.

## The six stages (Jimmy, 2026-12-25)

**Every stage starts by reading `planning/preferences.md`.**

| | Stage | Who | Where it lives | Passes when |
|---|---|---|---|---|
| 1 | Prompt: ideas | Opus or Sonnet | `planning/gear-wars/`, the ideas on the home page | an idea is worth a sketch |
| 2 | First vet: does it have legs? | Jimmy | `sort.html`, `drafts/sketches/` (A) | yes |
| 3 | A B C D: A is the default, pick the interesting ones | Jimmy | `sort.html`, `drafts/riffs/` | picked |
| 4 | Develop the picks to 80% | Claude, several passes and a second pair of eyes | `drafts/finished/` (`BRIEF.md`, `REVIEW.md`, `SERIES.md`) | ready to judge |
| 5 | Approve or comment (a comment may repeat stage 4) | Jimmy | `finished.html` | Keep |
| 6 | Build fully, then test. Printing and trying it may send it back to 5. A heart is full approval: it is posted | Claude, then Jimmy | `drafts/finished/BUILD.md`, `testing.html` | ❤️ |

**After Jimmy reviews:** `node tools/save_reviews.js` (saves every verdict and note to `drafts/reviews.json`, keeps a copy of each judged version in `drafts/history/`), add new praise and dislikes to `planning/preferences.md`, rework (`drafts/finished/REWORK.md`), `node tools/build_sketches.js`.

**The genealogy is part of the work.** Rough → riff → drafts, with the notes → now: shown under each sheet on screen, never printed. Never overwrite a version Jimmy has seen. A developed sheet's footer is its own blurb (`drafts/blurbs.json`) and "inspired by FGW".

---


**Choose → sketch → yes → finish → try → wall.** How to draw a sheet: `planning/worksheet-generator.md`.

1. **Choose.** The family taps ❤️ on ideas on the home page. The grown-ups page lists the most loved; 📋 copies them for Claude. New ideas go in `planning/gear-wars/worksheets.md`, then `node tools/build_ideas.js`.
2. **Sketch.** Rough versions go in `drafts/sketches/<name>.js` (brief: `BRIEF.md` there), then `node tools/build_sketches.js`. A liked rough gets three riffs, `drafts/riffs/<name>-b.js`, `-c`, `-d` (brief: `BRIEF.md` there), each a significantly different sheet. Pick on `sort.html`, which shows A to D together. Nothing is finished until it has been picked.

**Then develop the picks** into `drafts/finished/` (`BRIEF.md`: several passes each), give them a second, fresh-eyes pass (`REVIEW.md`), rebuild, and review them on `finished.html`.
3. **Finish.** The drawing goes in `js/sheets.js` and its recipe in `data/catalog.js` (`cat`, `type`, `level`, `title`, `how`, `inspired`, `about`), with `retired: true` for now. Delete its rough from `drafts/sketches/` and rebuild. Run `node tools/check_sheets.js` and go through `qc.md`.
4. **Try.** Print it, give it to a child, say nothing. After a good try, remove `retired: true`: it is on the wall.
5. **Listen.** Faces and notes are on the grown-ups page. A sheet that isn't loved gets `retired: true` and moves to the archive; its code and links keep working.

**Printing several** is on the grown-ups page. Two-sided: turn it on in the print box too. Portrait pages flip on the **long edge**; if your printer flips on the short edge, choose that and the backs are turned for you. An art sheet keeps an empty back.
