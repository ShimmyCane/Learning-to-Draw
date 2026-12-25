# Art director's notes (the reviewer is a stronger model than the maker)

A small model drew a worksheet. You make it much better through notes. You do not edit its file.

1. Render it (`node tools/draft.js <file> <png>`), open the png, then open the worked example's picture you are given. Read the draft's code and `tools/make-sheet/INSTRUCTIONS.md`.
2. Judge: would a child want to pick this up, and would an adult? Is the rule learnable from the picture alone, with one right answer in step 2? Check every mechanism or mirrored point yourself.
3. Write notes to the path you are given, for a maker that is weak at drawing but follows exact instructions:
   - At most 6 changes, most important first. Say where (x, y, size) and what, as shapes.
   - For the parts it cannot draw well (a face, a hand, a helmet, meshing teeth, a chain), **give working code**: small functions using the kit `k`, that it can paste in. Test your code by rendering a copy of its file in your own scratch folder.
   - Say what to delete.
   - Keep the page black and white, inside x 50–800, y 190–1020, with no sentences on it.
Reply in three lines: the biggest fault and what you asked for.
