// Rough sketch: Chain Mail. A patch of linked rings across a shoulder; the lower half is left for the child.
module.exports = {
  rc: { cat: "K", type: 91, level: 2, title: "Chain Mail", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const { WT } = k;
    let s = "";
    const cx = 425, cy = 600, rx = 330, ry = 300;
    // the shoulder: a soft mound the rings lie on
    s += k.line([[cx - rx, 760], [cx - rx + 40, 520], [cx - 120, 360], [cx, 330], [cx + 120, 360], [cx + rx - 40, 520], [cx + rx, 760]], { w: WT.part, c: k.GUIDE, dash: "10 10" });
    // rings, row by row; each one is solid, so the later ring sits over the one before (over, then under)
    // rings overlap (dx < 2R); first pass all plain, second pass every other ring solid on top, so they weave
    const R = 32, dx = 54, dy = 50;
    const inside = (x, y) => { const ex = (x - cx) / rx, ey = (y - cy) / ry; return ex * ex + ey * ey <= 0.88; };
    const rings = [];
    let row = 0;
    for (let y = 360; y <= 760; y += dy, row++) {
      for (let x = 60 + (row % 2) * (dx / 2); x <= 790; x += dx) if (inside(x, y)) rings.push([x, y, (rings.length + row) % 2]);
    }
    for (const [x, y] of rings) s += k.line(k.circ(x, y, R, 40), { w: WT.edge, close: true });
    // odd rings pass over their neighbours on the lower half only: a white band hides the crossing
    for (const [x, y, odd] of rings) if (odd) s += k.line(k.earc(x, y, R, R, 0, 180, 30), { w: WT.edge, c: k.INK });
    // the sleeve edge: one ring cut off by the edge of the page, and a dotted link to finish
    s += k.solid(k.circ(120, 800, R, 40), { w: WT.edge });
    s += k.line(k.circ(560, 830, R, 40), { w: WT.part, c: k.TRACE, dash: "8 8" });
    return s;
  }
};
