# Rough sketches: the brief

**First read `planning/preferences.md`**: what Jimmy likes now, and what to repeat.

A rough sketch is for **choosing**, not for printing. Jimmy looks at it for a few seconds and says yes or no. It must show the idea at a glance.

## What a good rough has
- **One big composition** filling the page, with big shapes. Someone who has not read the idea can see what it is.
- **Clear empty space** for the child, the most tempting part of the page.
- No instructions, no sentences. A title only. Numbers 1 2 3 only if order matters.
- People and creatures drawn large, with closed shapes that have thickness. No stick limbs.
- Your own composition: near or far, from above or the side, one huge thing or a crowd. Don't default to a row of three.

## Not wanted
Fine texture, tiny figures, many small objects, shading. Spend a few minutes per sketch, look at it, fix the worst fault once, and stop.

## The file
```js
module.exports = {
  rc: { cat: "K", type: 90, level: 2, title: "…", how: "", inspired: "Felix Gear Wars" },
  draw(k) { let s = ""; return s; }
};
```
Page 850 × 1100. Draw only inside x 50–800, y 190–1020. No solid black areas.

Kit `k` (functions return an SVG string unless they say points; a point is [x, y]):
`k.line(pts,{w,c,dash,close,fill,soft})` · `k.solid(pts,{w})` white fill, hides what is behind · `k.trace(pts)` · `k.dot(x,y,r,colour)` · `k.dotted(pts,gap,r)` · `k.text(x,y,"1",{size,anchor:"middle",font:"gear",weight:700})`
points: `k.circ(cx,cy,r)` · `k.earc(cx,cy,rx,ry,from,to)` · `k.starPts(cx,cy,R,r)` · `k.heartPts(cx,cy,R)` · `k.gearPts(x,y,r,teeth)` · `k.smooth(pts)` · `k.ribbon(pts,halfWidths)` · colours `k.INK k.PREV k.GUIDE`

Line weights: `{ w: k.WT.edge }` for the main outline, `k.WT.bold`, `k.WT.part`, `k.WT.small`, `k.WT.fine`. No other numbers.
Curves are smoothed through the points; give a curve 4 or 5 points. For straight things (walls, blades, frames) pass `soft: false`.
Draw far things first; `k.solid` hides what is behind.

## Check
`node tools/draft.js <file> <png>` then open the png with the Read tool and **look**. Put pngs in your scratch folder, not in the repo.
