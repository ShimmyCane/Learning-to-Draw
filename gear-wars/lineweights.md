# Line weights (Gear Wars studio)

A line's weight says **what job it does**, not what object it is. Five steps, the sizes of a set of drafting pens: each is about 1.4 times the last, so two neighbours always look different. In code: `WT` (`k.WT` in drafts). Units are 1/100 inch.

| Step | Weight | On paper | Job |
|---|---|---|---|
| `edge` | 5.6 | 1.4 mm | The outline of the one main thing. Once a page |
| `bold` | 4 | 1.0 mm | Big things in front, the ground, arrows the child must read |
| `part` | 2.8 | 0.7 mm | Pieces of the main thing: windows, plates, gears |
| `small` | 2 | 0.5 mm | Little figures, straps, chains |
| `fine` | 1.4 | 0.35 mm | Texture: stone joints, folds, rivets, scales. In grey: far away |

1. **One edge.** If everything is heavy, nothing is.
2. **A small thing gets a thinner pen**, or it clogs. Under about 40 wide: `small`.
3. **Far is thin and grey, near is heavy and black.**
4. **The child's task is never the faintest thing on the page.**
5. **Squint.** The main shape should still be there, and the texture gone.
6. Something drawn as a single stroke (a pole, a beam) goes one step up.

Judge it on paper: print `lineweights-test.pdf` at 100%. Not yet printed, so these numbers are a screen judgement.
