# Learning to Draw — Process

**Choose → sketch → yes → finish → try → wall.** How to draw a sheet: `planning/worksheet-generator.md`.

1. **Choose.** The family taps ❤️ on ideas on the home page. The grown-ups page lists the most loved; 📋 copies them for Claude. New ideas go in `planning/gear-wars/worksheets.md`, then `node tools/build_ideas.js`.
2. **Sketch.** Rough versions go in `drafts/sketches/<name>.js` (brief: `BRIEF.md` there), then `node tools/build_sketches.js`. A liked rough gets three riffs, `drafts/riffs/<name>-b.js`, `-c`, `-d` (brief: `BRIEF.md` there), each a significantly different sheet. Pick on `sort.html`, which shows A to D together. Nothing is finished until it has been picked.

**Then develop the picks** into `drafts/finished/` (`BRIEF.md`: several passes each), give them a second, fresh-eyes pass (`REVIEW.md`), rebuild, and review them on `finished.html`.
3. **Finish.** The drawing goes in `js/sheets.js` and its recipe in `data/catalog.js` (`cat`, `type`, `level`, `title`, `how`, `inspired`, `about`), with `retired: true` for now. Delete its rough from `drafts/sketches/` and rebuild. Run `node tools/check_sheets.js` and go through `qc.md`.
4. **Try.** Print it, give it to a child, say nothing. After a good try, remove `retired: true`: it is on the wall.
5. **Listen.** Faces and notes are on the grown-ups page. A sheet that isn't loved gets `retired: true` and moves to the archive; its code and links keep working.

**Printing several** is on the grown-ups page. Two-sided: turn it on in the print box too. Portrait pages flip on the **long edge**; if your printer flips on the short edge, choose that and the backs are turned for you. An art sheet keeps an empty back.
