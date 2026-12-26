/* Make Your Own Board (rough sketch). Empty islands and one example arrow. Child draws the things to do, numbers them with dots, and adds arrows. */
module.exports = {
  rc: { cat: "K", type: 277, level: 3, title: "Make Your Own Board", how: "", inspired: "Felix Dice Game" },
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

    const isle = (cx, cy, rx, ry, ph) => { const p = []; for (let i = 0; i <= 14; i++) { const a = i % 14 / 14 * 2 * Math.PI, q = 1 + .08 * Math.sin(3 * a + ph) + .05 * Math.cos(5 * a + ph); p.push([cx + rx * q * Math.cos(a), cy + ry * q * Math.sin(a)]); }
      return solid(smooth(p), { w: WT.edge }) + line(earc(cx, cy + 16, rx * 1.02, ry * 1.02, 30, 150, 16), { w: WT.part }); };
    const I = [[185, 300, 115, 80], [590, 290, 140, 75], [650, 530, 115, 95], [215, 530, 140, 100], [210, 800, 125, 95], [610, 820, 145, 120]];
    I.forEach((a, i) => s += isle(a[0], a[1], a[2], a[3], i * 1.7));
    // die-face flags: two given, four to dot
    [1, 2, 0, 0, 0, 0].forEach((n, i) => { const [x, y, rx, ry] = I[i]; s += die(x - rx * .66, y - ry * .7, 46, n, -8); });
    // one example path of stepping stones with an arrowhead
    s += dotted(smooth([[305, 300], [370, 265], [440, 290]]), 24, 7);
    s += solid([[462, 292], [432, 275], [434, 308]], { w: WT.bold, soft: false });
    // one island begun: a swing
    s += line([[165, 850], [190, 745]], { w: WT.bold }) + line([[265, 850], [240, 745]], { w: WT.bold }) + line([[185, 745], [245, 745]], { w: WT.bold }) + line([[202, 745], [200, 815]], { w: WT.part }) + line([[228, 745], [230, 815]], { w: WT.part }) + solid([[192, 815], [238, 815], [238, 825], [192, 825]], { w: WT.part, soft: false });
    // water, and a little boat
    for (const [x, y] of [[420, 430], [405, 660], [90, 670], [440, 950], [735, 675]]) s += line(smooth([[x - 36, y], [x - 18, y - 10], [x, y], [x + 18, y - 10], [x + 36, y]]), { w: WT.part });
    s += solid([[370, 565], [470, 565], [448, 595], [392, 595]], { w: WT.bold, soft: false }) + line([[420, 565], [420, 500]], { w: WT.bold }) + solid([[420, 500], [462, 550], [420, 550]], { w: WT.bold, soft: false });

    return s;
  }
};
