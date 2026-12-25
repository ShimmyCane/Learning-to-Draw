# Learning to Draw — Process

**Choose → sketch → yes → finish → try → wall.** How to draw a sheet: `planning/worksheet-generator.md`.

1. **Choose.** The family taps ❤️ on ideas on the home page. The grown-ups page lists the most loved; 📋 copies them for Claude. New ideas go in `planning/gear-wars/worksheets.md`, then `node tools/build_ideas.js`.
2. **Sketch.** Rough versions go in `drafts/sketches/<name>.js` (brief: `BRIEF.md` there), then `node tools/build_sketches.js`. Sort them on `sort.html`, one at a time, 👍 or 👎. Nothing is finished without a 👍.
3. **Finish.** The drawing goes in `js/sheets.js` and its recipe in `data/catalog.js` (`cat`, `type`, `level`, `title`, `how`, `inspired`, `about`), with `retired: true` for now. Delete its rough from `drafts/sketches/` and rebuild. Run `node tools/check_sheets.js` and go through `qc.md`.
4. **Try.** Print it, give it to a child, say nothing. After a good try, remove `retired: true`: it is on the wall.
5. **Listen.** Faces and notes are on the grown-ups page. A sheet that isn't loved gets `retired: true` and moves to the archive; its code and links keep working.

**Printing several** is on the grown-ups page. Two-sided: turn it on in the print box too. Portrait pages flip on the **long edge**; if your printer flips on the short edge, choose that and the backs are turned for you. An art sheet keeps an empty back.
