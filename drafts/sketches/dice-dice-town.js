/* Dice Town (rough sketch). Giant dice are houses and their dots are windows. Roll for how many windows the next house gets. */
module.exports = {
  rc: { cat: "K", type: 274, level: 2, title: "Dice Town", how: "Roll for windows.", inspired: "Felix Dice Game" },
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

    const cube = (x, y, a, d) => { let g = "";
      g += solid([[x, y], [x + d, y - d * .6], [x + a + d, y - d * .6], [x + a, y]], { w: WT.edge, soft: false });
      g += solid([[x + a, y], [x + a + d, y - d * .6], [x + a + d, y + a - d * .6], [x + a, y + a]], { w: WT.edge, soft: false });
      g += solid([[x, y], [x + a, y], [x + a, y + a], [x, y + a]], { w: WT.edge, soft: false }); return g; };
    const win = (x, y, r) => solid(circ(x, y, r), { w: WT.bold }) + line([[x - r, y], [x + r, y]], { w: WT.part }) + line([[x, y - r], [x, y + r]], { w: WT.part });
    // ground
    s += line(smooth([[50, 955], [250, 935], [500, 965], [800, 940]]), { w: WT.bold });
    // lower big house, finished
    s += cube(80, 690, 260, 80);
    for (const [i, j] of [[0, 0], [1, 0], [1, 1]]) s += win(145 + i * 130, 755 + j * 120, 32);
    s += solid([[112, 950], ...earc(152, 875, 40, 40, 180, 360, 16), [192, 950]], { w: WT.bold, soft: false }) + dot(178, 905, 5, INK);
    // house on top of it, with a face in the window
    s += cube(150, 490, 180, 55);
    s += win(195, 535, 26) + solid(circ(285, 625, 30), { w: WT.bold }) + dot(275, 620, 4, INK) + dot(295, 620, 4, INK) + line([[275, 635], [285, 641], [295, 635]], { w: WT.part });
    // roof and flag
    s += solid([[265, 365], [320, 332], [385, 457], [330, 490]], { w: WT.edge, soft: false }) + solid([[150, 490], [265, 365], [330, 490]], { w: WT.edge, soft: false }) + line([[265, 365], [265, 280]], { w: WT.bold }) + solid([[265, 280], [325, 296], [265, 315]], { w: WT.bold, soft: false });
    // bare houses for the child
    s += cube(450, 720, 230, 70);
    s += line([[595, 678], [595, 575]], { w: WT.bold, soft: false }) + line([[640, 678], [640, 575]], { w: WT.bold, soft: false });
    for (let y = 598; y < 680; y += 30) s += line([[595, y], [640, y]], { w: WT.part });
    s += cube(510, 410, 170, 55) + win(552, 455, 24);
    s += die(725, 985 - 30, 50, 4, 18) + die(95, 260, 62, 3, -16);
    s += dotted(smooth([[140, 245], [190, 235], [230, 270]]), 18, 2.6);

    return s;
  }
};
