# Gear Wars drawing sheets — Schematic (plan only, nothing built yet)

**What:** a set of drawing, tracing and play sheets inspired by Felix Gear Wars: its fighters, hats, costumes, weapons, shields and champions.
**Status:** plan, round 1. No sheet, code or catalog entry has changed.
**Page layouts:** [`pages.svg`](pages.svg) · **Questions:** `../convo/convo v0.2.md`

> **Revised 2026-12-25:** the current artwork is well past the trace-and-copy proofs below (K1, K2, K4). See [`../research/where-they-are.md`](../research/where-they-are.md) for the new bar and three richer proof sheets. The layouts in `pages.svg` are the earlier, simpler idea.

**Built:** K1 is now **The Tower** (a prototype, to be worked on together). The K1 to K11 table below is the earlier plan.

## What the other sheets teach

| Seen in | Keep | Change for art sheets |
|---|---|---|
| Learning Kangaroo | code and name line, a small mascot, clear boxed panels, friendly wobbly lines | fewer panels and words; one idea a page |
| Chinese Character Strokes | new stroke black, earlier strokes grey, a start dot | the same logic for drawing steps, with far bigger boxes |
| Learning to Draw (car, H2) | the fade: look, trace, on your own | its step boxes are small and hard to copy, above one huge empty box |
| Learning to Draw (guide scenes, H29–34) | phases: big shapes, then details, then retrace; hollow eyes to colour | one figure, not a whole scene |
| Felix Stickers | silhouette first; study a finished one; draw parts on fixed joints; look at everything side by side | black line only, no shading |

## The rules for an art sheet

1. **One side only.** Ink and marker bleed through. Every sheet in this set is marked one-sided, and bulk print never backs it.
2. Letter portrait, black and white, the usual "Learning to Draw #code" header and footer.
3. One big idea a page. The art is large: a traced figure is at least 5 inches tall.
4. Two line weights: a heavy outline, a thinner inner line. Trace lines are grey dashes.
5. No solid black areas. White shapes are there to be coloured.
6. A finished example on every page, then a space that is all theirs.
7. Play counts: invent, choose, mix, cut out. There is no wrong answer box.

## Two options, and the pick

- **A. Picture pages:** an army marching, a champion to colour, a castle to finish. Quick joy, less learning.
- **B. Character design studio:** look at one part at a time (hat, costume, weapon, shield), then put a fighter together. Teaches drawing and inventing.

**Recommended: B as the set, with a few A pages as the treat.**

## The sheets (kind K, "Gear Wars studio")

| Code | Sheet | What the child does | Level |
|---|---|---|---|
| K1 | **Hat shop** | trace three war hats on blank heads, then invent three | 1 |
| K2 | **Weapon rack** | straight sword, katana, scimitar, dao, khopesh, macuahuitl: trace, then forge your own | 1–2 |
| K3 | **Shield painter** | three big shield shapes, one patterned example, fill the rest | 1 |
| K4 | **Build a samurai** | 8 big steps: shapes, joints, armour, helmet, sword | 2 |
| K5 | **Dress the fighter** | one blank body with a hand and a head; draw the costume | 2 |
| K6 | **Same fighter, three places** | the spearman as French, Japanese and Egyptian: spot and draw what changes | 2–3 |
| K7 | **Invent a champion** | a big frame, a name line, "it can…" | any |
| K8 | **Colour the champion** | dragon, golem or griffin, large | any |
| K9 | **The march** | a row of fighters to colour, with a gap for your own | 1 |
| K10 | **Gear trail** | trace round linked gears from the heart to the fighter | 1 |
| K11 | **Cut and stand** | fighters with a fold tab; cut them out and play (one-sided makes this work) | any |

**Proof first:** K1, K2 and K4. Print them, watch both kids, then draw the rest.

## The art

**Test (game code drawn with white fills and black lines):** the eight fighters and six champions already read as colouring-book line art, so the designs carry over. What drops out is detail drawn only in colour: feathers, plumes, crests, cone-hat brims and some of the Aztec and Egyptian headgear. The fighters are also very plain at page size.

**So: redraw as a parts kit, using the game as the model.** A new `js/gearwars.js` in SVG, like the rest of the engine, so the margin check and fingerprints still work and the folder stays self-contained.

```
body (standing, walking, riding)
  ├─ head anchor   → hat      (kabuto, jingasa, turban, nemes, morion, jaguar, feathers …)
  ├─ torso anchor  → costume  (tunic, armour plates, robe, cape)
  ├─ hand anchor   → weapon   (blades, spear, bow, staff, mace)
  └─ arm anchor    → shield
```

One hat then works on every body, and K1–K6 and K11 come from the same parts.

Source of the designs: `Felix-Gear-Wars/js/art.js` (`cultHead`, `blade`, `DRAW`) and `js/champ_art.js`.

**Review loop:** render all parts on one look sheet, compare with the game, redraw the two weakest, then lay out pages.

## Words on the page

- Footer: "inspired by Felix Gear Wars".
- The `about` line says one true thing about the real object ("A khopesh is a curved sword from ancient Egypt."), checked before publishing.

## Build order

1. Parts kit for the three proof sheets (samurai body, hats, blades).
2. `catK` in `js/sheets.js`, K1, K2, K4 in `data/catalog.js`, a `oneSided` flag honoured by `pack.html`.
3. `node tools/check_sheets.js`, look at each page, print.
4. After the kids try them: K3, K5–K11.

200 ideas for more: [`planning/gear-wars/worksheets.md`](../planning/gear-wars/worksheets.md)

The idea, and a review of how close we are: [`idea.md`](idea.md)

Line weights: [`lineweights.md`](lineweights.md) · test page `lineweights-test.pdf`
