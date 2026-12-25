# Make one art worksheet

You are making one printable drawing sheet for children (and adults who sit with them). The kids already study paintings, use pastel and watercolour, dot and cross-hatch. A simple trace-the-shape page is too easy.

## Read first
1. `research/where-they-are.md` (the bar) and `research/inspiration.md`.
2. The worked example: `function catK` in `js/sheets.js` (The Tower). Picture: run nothing, just read the code. Notice: far things first, white fills hide what is behind, one art idea built from a rule, things left for the child to invent.

## The file you write
One file only, the path you are given. Change no other file. Do not use git.

```js
module.exports = {
  rc: { cat: "K", type: 2, level: 2, title: "…", how: "one instruction, 70 characters at most",
        inspired: "Felix Gear Wars", about: "one true line about the art idea, 100 characters at most" },
  draw(k) {
    let s = "";
    // far things first, near things last
    return s;
  }
};
```

`k` is the kit. Every function returns an SVG string (add it to `s`) unless it says "points". A point is `[x, y]`.
- `k.line(points, {w, c, dash, close, fill})` · `k.solid(points, {w})` closed with white fill, hides what is behind
- `k.trace(points)` grey dashes · `k.dot(x, y, r, colour)` · `k.dotted(points, gap, r)`
- `k.text(x, y, "words", {size, anchor: "middle"})`
- points: `k.circ(cx, cy, r)` · `k.earc(cx, cy, rx, ry, fromDeg, toDeg)` (0 = right, 90 = down) · `k.starPts(cx, cy, R, r)` · `k.heartPts(cx, cy, R)` · `k.gearPts(x, y, r, teeth)`
- points: `k.smooth(keyPoints)` a curve · `k.ribbon(keyPoints, halfWidths)` the outline of a tail, neck or arm (draw it with `k.solid`)
- colours: `k.INK` black, `k.PREV` grey for far things, `k.GUIDE` pale

The page is 850 wide and 1100 high. **Draw only inside x 50–800, y 190–1020.** The kit adds the header, title and footer. No solid black areas. Line widths: outline 4.5–6, detail 2–3, far things 1.8 in `k.PREV`.

## Run and look
`node tools/draft.js <your file> <your png>` then open the png with the Read tool.

## Steps, in order
1. **Plan**, as a comment at the top: what the child does (one task), the one art idea, the decision the child makes, and where each big thing sits (with x, y, width, height).
2. **Big shapes only.** Draw the biggest masses as plain outlines. Render. Look. Is it clear what the thing is from the silhouette? Is the page well filled? Fix.
3. **Build it** with detail. Render. Look.
4. **Criticise it** against the list below. Write down the three worst faults. Fix them. Render. Look.
5. Do step 4 once more.

## The list
- Would a stranger name the main thing at once?
- Do parts connect (nothing floating, no head off its neck)?
- Does anything overlap by accident, or cover what matters?
- Is the main thing big: at least half the drawing area?
- Is there rich detail to discover, enough for an adult?
- Is the art idea visible in the drawing itself?
- Is there clear open room for the child to add and decide?
- Does the instruction match what is on the page? Can a small child do something with it?

## When you finish
Reply in five lines at most: what you made, what is still weak. Do not praise your own work.
