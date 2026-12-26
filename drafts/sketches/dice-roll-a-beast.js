/* Roll a Beast (rough sketch). Roll three times: horns, eyes, feet. Draw those on the waiting body. */
module.exports = {
  rc: { cat: "K", type: 272, level: 2, title: "Roll a Beast", how: "Roll, then draw.", inspired: "Felix Dice Game" },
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

    const col = [116, 204, 292];                           // horns, eyes, feet: rolled in this order
    for (let n = 1; n <= 6; n++) { const y = 268 + (n - 1) * 132;
      s += die(62 + 8, y, 34, n);
      const x1 = 140, x2 = 228, x3 = 316;
      // horns
      const H = [[[[x1 - 18, y + 25], [x1, y - 30], [x1 + 18, y + 25]]], [[[x1 - 30, y + 25], [x1 - 30, y - 25], [x1 - 8, y + 22]], [[x1 + 8, y + 22], [x1 + 30, y - 25], [x1 + 30, y + 25]]]];
      if (n === 1) s += solid(H[0][0], { w: WT.bold, soft: false });
      if (n === 2) for (const p of H[1]) s += solid(p, { w: WT.bold, soft: false });
      if (n === 3) for (const d of [-1, 1]) s += line(smooth([[x1 + d * 8, y + 25], [x1 + d * 34, y + 2], [x1 + d * 30, y - 26], [x1 + d * 14, y - 16], [x1 + d * 20, y - 6]]), { w: WT.bold });
      if (n === 4) for (const d of [-1, 1]) s += line([[x1 + d * 10, y + 25], [x1 + d * 22, y - 20]], { w: WT.bold }) + solid(circ(x1 + d * 24, y - 28, 9), { w: WT.bold });
      if (n === 5) for (const d of [-1, 1]) s += line([[x1 + d * 5, y + 25], [x1 + d * 18, y - 5], [x1 + d * 36, y - 28]], { w: WT.bold, soft: false }) + line([[x1 + d * 18, y - 5], [x1 + d * 36, y - 2]], { w: WT.bold }) + line([[x1 + d * 14, y + 4], [x1 + d * 6, y - 24]], { w: WT.bold });
      if (n === 6) s += solid([[x1 - 34, y + 25], [x1 - 34, y - 18], [x1 - 17, y + 2], [x1, y - 28], [x1 + 17, y + 2], [x1 + 34, y - 18], [x1 + 34, y + 25]], { w: WT.bold, soft: false });
      // eyes
      const eye = (x, yy, r) => solid(circ(x, yy, r), { w: WT.bold }) + dot(x, yy + r * .2, r * .4, INK);
      if (n === 1) s += eye(x2, y, 28);
      if (n === 2) s += eye(x2 - 18, y, 16) + eye(x2 + 18, y, 16);
      if (n === 3) s += eye(x2 - 24, y + 10, 13) + eye(x2, y - 14, 15) + eye(x2 + 24, y + 10, 13);
      if (n === 4) for (const d of [-1, 1]) s += line([[x2 + d * 8, y + 25], [x2 + d * 24, y - 6]], { w: WT.bold }) + eye(x2 + d * 24, y - 14, 14);
      if (n === 5) for (const d of [-1, 1]) s += line(smooth([[x2 + d * 6, y], [x2 + d * 20, y - 10], [x2 + d * 34, y]]), { w: WT.bold });
      if (n === 6) for (const d of [-1, 1]) s += line(circ(x2 + d * 19, y, 18), { w: WT.bold }) + line(circ(x2 + d * 19, y, 9), { w: WT.part }) + dot(x2 + d * 19, y, 4, INK);
      // feet
      for (const d of [-1, 1]) { const x = x3 + d * 20;
        if (n === 1) s += solid(smooth([[x - 14, y - 10], [x + d * 4, y - 16], [x + d * 18, y + 14], [x - d * 12, y + 16], [x - 14, y - 10]]), { w: WT.bold });
        if (n === 2) s += solid([[x - 4, y - 18], [x + 4, y - 18], [x + 18, y + 18], [x + 5, y + 10], [x, y + 20], [x - 5, y + 10], [x - 18, y + 18]], { w: WT.bold, soft: false });
        if (n === 3) s += solid(circ(x, y, 17), { w: WT.bold }) + solid(circ(x, y, 5), { w: WT.part });
        if (n === 4) s += solid([[x - 10, y - 18], [x + 10, y - 18], [x + 16, y + 18], [x - 16, y + 18]], { w: WT.bold, soft: false }) + line([[x, y + 4], [x, y + 18]], { w: WT.part });
        if (n === 5) s += line([[x, y - 20], [x - 12, y - 10], [x + 12, y], [x - 12, y + 10], [x, y + 18]], { w: WT.bold, soft: false }) + line([[x - 16, y + 20], [x + 16, y + 20]], { w: WT.bold });
        if (n === 6) s += line(smooth([[x - 4, y - 20], [x + d * 8, y - 2], [x - d * 4, y + 12], [x + d * 16, y + 14], [x + d * 14, y]]), { w: WT.bold }); }
    }
    [1, 2, 3].forEach((n, i) => s += text(col[i] + 24 - 0, 222, String(n), { size: 26, anchor: "middle", font: "gear", weight: 700 }));
    s += line([[370, 205], [370, 1000]], { w: WT.part, soft: false });
    // the body, waiting
    s += solid(smooth([[590, 390], [690, 425], [700, 540], [750, 690], [715, 810], [590, 845], [465, 810], [430, 690], [480, 540], [490, 425], [590, 390]]), { w: WT.edge });
    s += line(smooth([[520, 705], [590, 735], [660, 705]]), { w: WT.part });
    s += dotted(smooth([[505, 590], [590, 625], [675, 590]]), 20, 2.6);
    s += line([[400, 940], [790, 940]], { w: WT.part, soft: false });

    return s;
  }
};
