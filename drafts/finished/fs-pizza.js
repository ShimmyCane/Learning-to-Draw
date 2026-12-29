/* One Slice Shows the Way (50%). One slice of eight carries the motif; draw it turned into the other seven.
   Everything is placed by (radius, degrees from the middle of the slice), so the repeat is exact. */
module.exports = {
  rc: { cat: "K", type: 94, level: 2, title: "One Slice Shows the Way", how: "", inspired: "Learning to Draw: Pattern pizza" },
  draw(k) {
    const { WT, GUIDE, PREV } = k, cx = 425, cy = 605, CUT = 322;
    const P = (r, a) => [cx + r * Math.cos(a * Math.PI / 180), cy + r * Math.sin(a * Math.PI / 180)];
    const L = (p, w, o) => k.line(p, Object.assign({ w, soft: false }, o || {}));
    const circle = (c, r, w, o) => L(k.earc(c[0], c[1], r, r, 0, 360, r > 100 ? 180 : 48), w, Object.assign({ close: true }, o || {}));
    let s = "";
    // crust: 24 equal bumps, three to every slice
    s += L(Array.from({ length: 480 }, (_, i) => { const a = i * 0.75; return P(362 + 9 * Math.cos(24 * (a + 90 - 7.5) * Math.PI / 180), a); }), WT.edge, { close: true });
    s += circle([cx, cy], CUT, WT.bold);
    // placing rings, very light
    [120, 205, 270].forEach(r => s += circle([cx, cy], r, WT.fine, { c: GUIDE, dash: "3 8" }));
    for (let i = 0; i < 8; i++) s += L([[cx, cy], P(CUT, -90 + i * 45)], WT.part);
    s += L([[cx, cy], P(CUT, -90), ...k.earc(cx, cy, CUT, CUT, -90, -45, 45), [cx, cy]], WT.edge);

    // the motif, drawn in slice 0 (middle at -67.5 degrees)
    const m = -67.5;
    const local = (r0) => (u, v) => {                       // u: outwards, v: sideways, from the point at radius r0
      const a = m * Math.PI / 180, x = r0 + u;
      return [cx + x * Math.cos(a) - v * Math.sin(a), cy + x * Math.sin(a) + v * Math.cos(a)];
    };
    // mushroom: cap towards the crust, stem towards the middle
    const q = local(122);
    const cap = [[0, -30], [14, -29], [27, -18], [32, 0], [27, 18], [14, 29], [0, 30]].map(p => q(...p));
    s += k.line(cap, { w: WT.bold });
    s += L([q(0, -30), q(0, -10)], WT.bold) + L([q(0, 10), q(0, 30)], WT.bold);
    s += k.line([q(0, -10), q(-13, -9), q(-24, -12), q(-28, 0), q(-24, 12), q(-13, 9), q(0, 10)], { w: WT.bold });
    // pepperoni with three spots
    const c = P(205, m);
    s += circle(c, 36, WT.bold);
    [[-90], [30], [150]].forEach(([a]) => s += circle([c[0] + 18 * Math.cos(a * Math.PI / 180), c[1] + 18 * Math.sin(a * Math.PI / 180)], 6, WT.part));
    // two olive rings by the crust
    [-12, 12].forEach(d => { const o = P(276, m + d); s += circle(o, 18, WT.bold) + circle(o, 7, WT.part); });

    // the next slice is started: the pepperoni to trace
    const n = P(205, m + 45);
    s += k.dotted(k.earc(n[0], n[1], 36, 36, 0, 360, 48), 11, 1.6);
    return s;
  }
};
