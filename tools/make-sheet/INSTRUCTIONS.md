# Make one drawing sheet the child figures out

> Start with [`planning/worksheet-generator.md`](../../planning/worksheet-generator.md). This file is the reference for the drawing kit.

A printed drawing sheet for children, good enough that an adult wants a go. **Almost no words.** The child looks, works out the rule, then uses it.

Read `function catK` in `js/sheets.js` (The Tower) for how a good page is drawn: far things first, white fills hide what is behind, much to discover, one rule behind the whole drawing.

## The page: three stages, top to bottom or along a path
1. **See it** — a finished example that shows the rule by itself.
2. **Try it** — the same rule with part missing. Only one right answer, and the child can check it against the drawing.
3. **Make your own** — a harder, open space where the child invents something using the rule.
Mark them with big 1 2 3. No sentences. Use arrows, dotted outlines and a pencil mark to show what to do.

**It must be rich.** The puzzle lives inside one big picture (a machine, a figure, a place), not three small icons on white. At least half the drawing area is the main picture, with many small things to discover. Plain and sparse counts as failed.

## The file
One file only, the path you are given. Change no other file. Do not use git.
```js
module.exports = {
  rc: { cat: "K", type: 5, level: 2, title: "…", how: "", inspired: "Felix Gear Wars" },  // how: empty or 4 words
  draw(k) { let s = ""; return s; }
};
```
**Curves are real curves.** Every line bends smoothly through its points and stays sharp only where it turns by more than 48°. So give a round thing enough points to bend (a feather side needs 4 or 5, a tip is one point), never one lone corner where a curve belongs. For a deliberate straight-edged shape with shallow corners pass `soft: false`.

Kit `k` (functions return an SVG string unless they say points; a point is [x, y]):
`k.line(pts,{w,c,dash,close,fill})` · `k.solid(pts,{w})` white fill, hides what is behind · `k.trace(pts)` · `k.dot(x,y,r,colour)` · `k.dotted(pts,gap,r)` · `k.text(x,y,"1",{size,anchor:"middle",font:"gear",weight:700})`
points: `k.circ(cx,cy,r)` · `k.earc(cx,cy,rx,ry,from,to)` · `k.starPts(cx,cy,R,r)` · `k.heartPts(cx,cy,R)` · `k.gearPts(x,y,r,teeth)` · `k.smooth(pts)` · `k.ribbon(pts,halfWidths)` · colours `k.INK k.PREV k.GUIDE`

Page 850 × 1100. Draw only inside x 50–800, y 190–1020; fill it. No solid black areas.

**Line weights** (`k.WT`, always pass `{ w: … }`): `edge` outline of the one main thing · `bold` big things in front, arrows to read · `part` pieces of it · `small` little figures, straps · `fine` texture, and far things in `k.PREV`. Never use another number. They are light on purpose: the child draws and traces over them, so keep dots small and add no solid black. Squint: the main shape stays, the texture goes. Why: `gear-wars/lineweights.md`.

Draw and look: `node tools/draft.js <file> <png>`, then open the png with the Read tool.

## Idea check (do not skip)
Read `gear-wars/idea.md` first. After your first full render, answer its five questions honestly. Then write down **one bold change** that would bring the page closer to the idea: bigger, stranger, funnier, more left for the child. Try it. Keep whichever is better, and say which and why. The brief is a start, not a rule: you may change it.

## Three stages of your work. Do only the one you are asked for, then stop.
- **Stage 1, the puzzle:** write the rule and the layout (x, y, width, height of each part) as a comment. Draw big shapes only. Render, look, fix.
- **Stage 2, the drawing:** make it rich: real parts that connect, detail worth finding, decoration that does not confuse the puzzle. Render, look, fix twice.
- **Stage 3, the child test:** look at the picture as a child who cannot read. Write down what you would do at 1, 2 and 3 from the picture alone. Then solve 2 yourself and check there is exactly one answer and that the example really teaches it (check any turning directions, mirroring or counting point by point). Fix what fails. Render, look.

Reply in four lines at most: the rule, what you changed, what is still weak.
