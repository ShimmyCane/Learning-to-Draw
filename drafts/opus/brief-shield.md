# The Great Shield (LD-K9, type 9) → `drafts/opus/shield.js`

A small champion hides behind an enormous round shield. **Rule: the pattern goes round, A, B, A, B.** The child finds the order, carries it round, and invents the badge in the middle.

**Layout.** Shield centre C = (425, 640), radius 325. Behind it: a helmet peeping over the top (dome centre (425, 318), about 150 wide, top at y 200, two wide eyes just above the shield's rim, a plume), four fingers gripping the rim at the left and at the right, two boots at the bottom (y 950–1015). Draw these first, then the shield in white over them.

**Shield.** 12 wedges of 30°, wedge 0 starting at the top and going clockwise. Write one helper and use it for everything:
`const at = (i, u, r) => { const a = (-90 + (i + u) * 30) * Math.PI / 180; return [425 + r * Math.cos(a), 640 + r * Math.sin(a)]; };` (u from 0 to 1 across the wedge). Any motif drawn with `at` bends to fit its wedge.
- Rim: radius 325 (`edge`) and 295 (`part`), one rivet per half wedge between them.
- Rings at 200 and 105 (`part`); lines between wedges from 105 to 295 (`small`).
- **Wedge A:** outer band a tall flame or leaf with a centre vein and side veins; inner band three nested arches.
- **Wedge B:** outer band a gear (8 teeth) with a hub; inner band a fan of fine lines with a dot at each end.
- Fill the gaps in both with fine texture (rows of small scales, dots). Both must be rich and clearly different from each other.

**The three stages go round the shield.** Wedges 0–4 finished (A B A B A). Wedges 5–7 half given: only the outlines of the big motifs, dashed, no veins or texture. Wedges 8–11 empty apart from the rings. The middle (radius under 105): empty, with a gear-tooth edge round it.
Numbers 1, 2, 3 outside the shield beside their part (about (735, 330), (700, 975), (95, 420)), clear of everything, size 48.

`how`: "" (none).
