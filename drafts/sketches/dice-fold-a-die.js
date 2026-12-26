/* Fold Your Own Die (rough sketch). A die net to cut and fold: three faces have dots, three wait. Draw something to do on each, then roll it. */
module.exports = {
  rc: { cat: "K", type: 270, level: 2, title: "Fold Your Own Die", how: "Cut, fold, roll.", inspired: "Felix Dice Game" },
  draw(k) {
    const { line, solid, ribbon, smooth, circ, earc, dot, dotted, text, starPts, gearPts, WT, INK, PREV } = k;
    let s = "";
    const PIPS = { 0: [], 1: [[0, 0]], 2: [[-1, -1], [1, 1]], 3: [[-1, -1], [0, 0], [1, 1]], 4: [[-1, -1], [1, -1], [-1, 1], [1, 1]], 5: [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]], 6: [[-1, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [1, 1]] };
    const die = (x, y, s, n, rot = 0, w = k.WT.bold) => {
      const a = rot * Math.PI / 180, T = (px, py) => [x + px * Math.cos(a) - py * Math.sin(a), y + px * Math.sin(a) + py * Math.cos(a)], h = s / 2, r = s * .18, pts = [];
      for (const [cx, cy, a0] of [[h - r, -h + r, -90], [h - r, h - r, 0], [-h + r, h - r, 90], [-h + r, -h + r, 180]])
        for (let i = 0; i <= 6; i++) { const t = (a0 + i * 15) * Math.PI / 180; pts.push(T(cx + r * Math.cos(t), cy + r * Math.sin(t))); }
      let g = k.solid(pts, { w, soft: false });
      for (const [i, j] of PIPS[n]) { const p = T(i * s * .26, j * s * .26); g += k.dot(p[0], p[1], s * .075, k.INK); }
      return g;
    };

    const S = 172, X = 339, Y = 214;                       // cross-shaped net: four down, one each side
    const cell = (cx, cy) => [[X + cx * S, Y + cy * S], [X + (cx + 1) * S, Y + cy * S], [X + (cx + 1) * S, Y + (cy + 1) * S], [X + cx * S, Y + (cy + 1) * S]];
    const tab = (a, b, dx, dy) => { const t = .18; return solid([a, [a[0] + (b[0] - a[0]) * t + dx, a[1] + (b[1] - a[1]) * t + dy], [b[0] - (b[0] - a[0]) * t + dx, b[1] - (b[1] - a[1]) * t + dy], b], { w: WT.part, soft: false }); };
    const L = X, R = X + S;
    s += tab([L, Y], [R, Y], 0, -24);
    for (const j of [0, 2, 3]) { s += tab([L, Y + j * S], [L, Y + (j + 1) * S], -30, 0); s += tab([R, Y + j * S], [R, Y + (j + 1) * S], 30, 0); }
    for (const [cx, cy] of [[0, 0], [0, 1], [-1, 1], [1, 1], [0, 2], [0, 3]]) s += solid(cell(cx, cy), { w: WT.edge, soft: false });
    const pip = (cx, cy, n) => die(X + cx * S + 30, Y + cy * S + 30, 40, n);
    // 1 and 6, 2 and 5, 3 and 4 end up opposite: the empty little squares are for the child
    s += pip(0, 0, 1) + pip(0, 1, 2) + pip(-1, 1, 3) + pip(0, 2, 0) + pip(1, 1, 0) + pip(0, 3, 0);
    // one face begun: a toothbrush
    const cx = X + S / 2 + 6, cy = Y + S / 2 + 14;
    s += solid(ribbon([[cx - 55, cy + 40], [cx, cy + 5], [cx + 45, cy - 26]], [9, 8, 11]), { w: WT.bold });
    for (let i = 0; i < 5; i++) s += line([[cx + 24 + i * 9, cy - 22 - i * 6], [cx + 12 + i * 9, cy - 40 - i * 6]], { w: WT.bold });
    for (const [a, b, r] of [[-20, -30, 9], [-42, -10, 6], [-2, -52, 6]]) s += line(circ(cx + a, cy + b, r), { w: WT.part });
    // scissors mark
    s += line(circ(92, 930, 13), { w: WT.bold }) + line(circ(92, 968, 13), { w: WT.bold }) + line([[103, 937], [162, 964]], { w: WT.bold }) + line([[103, 961], [162, 934]], { w: WT.bold });
    s += dotted([[176, 949], [300, 949]], 18, 3);

    return s;
  }
};
