# Finishing a picked sheet: the brief

**First read `planning/preferences.md`**: what Jimmy likes now, and what to repeat.

Jimmy picked this rough. Turn it into a sheet that is **80% of the way to printing**: someone would be glad to be handed it. A tidied sketch is a failure. Plan to spend real effort: several full passes, many renders.

## First, look critically
Open the rough's picture and write down (for yourself) what is wrong: what a stranger cannot recognise, what is stiff, empty, floating, repeated or too easy. Then decide what the finished page needs. Keep the idea Jimmy picked; you may redraw everything else.

The quality to aim at is The Tower: read `function catK` in `js/sheets.js` and render `drafts/opus/hall.js` or look at `drafts/sketches/`'s weaker pages to see the difference.

## What "80%" means
- **One rich picture** that fills the page: a main subject, a setting it stands in (ground, sky, wall, room), and a few things worth discovering (a joke, a small witness, a gear that does something).
- **Everything is recognisable.** Silhouette first. Creatures and people have anatomy: a head with a face and expression, a body with volume, limbs that bend at joints and end in hands, paws or hooves, clothes with folds and fastenings. No stick limbs, no tubes, no floating parts, no stacked blobs.
- **Smooth drawn curves.** Build big shapes from 8 or more points; use `k.smooth` and `k.ribbon`. Write small helper functions for repeated things (a hand, a hoof, a brick wall, a gear).
- **Texture with a job:** fur, scales, rivets, stitching, stone, wood grain, hatching for shade. Fine weight, so the form still reads.
- **The child's space is obvious and generous**, started just enough to invite (a faint start, a dotted guide, a few finished examples), and worth 15 minutes or more.
- A title. No sentences. Numbers only where order matters.

## Page rules
US Letter, black and white. Draw only inside x 50–800, y 190–1020, and use all of it. No solid black areas except pupils.
Line weights only from `k.WT`: `edge` 2.8 the main outline · `bold` 2 big front things · `part` 1.4 pieces · `small` 1 details · `fine` 0.7 texture (far things `k.PREV`). Draw far things first; `k.solid` hides what is behind.
Curves are smoothed through the points; straight things take `soft: false`.

Kit `k`: `k.line(pts,{w,c,dash,close,fill,soft})` · `k.solid(pts,{w,soft})` · `k.trace(pts)` · `k.dot(x,y,r,colour)` · `k.dotted(pts,gap,r)` · `k.text(x,y,"1",{size,anchor:"middle",font:"gear",weight:700})` · points: `k.circ(cx,cy,r)` · `k.earc(cx,cy,rx,ry,from,to)` · `k.starPts(cx,cy,R,r)` · `k.heartPts(cx,cy,R)` · `k.gearPts(x,y,r,teeth)` · `k.smooth(pts)` · `k.ribbon(pts,halfWidths)` · colours `k.INK k.PREV k.GUIDE`

## The file
`module.exports = { rc: { cat: "K", type: 94, level: 2, title: "…", how: "", inspired: "Felix Gear Wars" }, draw(k) { let s = ""; return s; } };`
No `require`; everything in the one file.

## Work in passes, looking every time
`node tools/draft.js <file> <out.png>` renders the page; `node tools/draft.js <file> <out.png> x y w h` zooms into a part. Keep pngs in your scratch folder.
1. **Composition:** big shapes only. Would a stranger know what it is from across the room?
2. **Form:** draw each character or object properly. Zoom in on each one until it is right.
3. **World and detail:** setting, texture, discoveries.
4. **The child:** is their part clear, big and tempting? Remove finished detail that steals it.
5. **Faults:** zoom across the whole page in pieces. Fix every line showing through, joint poking out, floating part, overlap, cramped or empty corner.
Do at least five renders per sheet. Do not stop at "passes the check": the check only proves the margins.
