/* Six Rooms (rough sketch). A house cut open, one room per die face. Roll, then draw what happens in that room. */
module.exports = {
  rc: { cat: "K", type: 275, level: 2, title: "Six Rooms", how: "Roll, then draw.", inspired: "Felix Dice Game" },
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

    s += solid([[55, 380], [425, 195], [795, 380]], { w: WT.edge, soft: false });
    s += die(425, 305, 70, 6, 8);
    const X = [80, 425, 770], Y = [380, 590, 800, 1010];
    for (let r = 0; r < 3; r++) for (let c = 0; c < 2; c++) {
      s += solid([[X[c], Y[r]], [X[c + 1], Y[r]], [X[c + 1], Y[r + 1]], [X[c], Y[r + 1]]], { w: WT.edge, soft: false });
      s += die(X[c] + 30, Y[r] + 30, 36, r * 2 + c + 1);
    }
    // 1: a bath, waiting for a bather
    s += solid(smooth([[140, 505], [150, 555], [200, 575], [300, 575], [350, 555], [362, 505]]), { w: WT.bold }) + solid([[125, 492], [378, 492], [378, 508], [125, 508]], { w: WT.bold, soft: false });
    for (const [x, y, r] of [[180, 468, 18], [215, 455, 14], [330, 472, 16]]) s += line(circ(x, y, r), { w: WT.part });
    // 2: a table with an empty plate
    s += line([[490, 525], [710, 525]], { w: WT.edge }) + line([[515, 525], [505, 590]], { w: WT.bold }) + line([[685, 525], [695, 590]], { w: WT.bold }) + solid(earc(600, 513, 55, 11, 0, 360, 30), { w: WT.bold });
    // 3: an easel
    s += solid([[195, 620], [320, 620], [320, 720], [195, 720]], { w: WT.bold, soft: false }) + line([[215, 720], [185, 800]], { w: WT.bold }) + line([[300, 720], [330, 800]], { w: WT.bold }) + line(smooth([[215, 690], [240, 650], [265, 685]]), { w: WT.bold });
    // 4: a shelf and one book
    s += line([[500, 680], [720, 680]], { w: WT.bold });
    for (const [x, h] of [[515, 50], [540, 62], [565, 44]]) s += solid([[x, 680 - h], [x + 22, 680 - h], [x + 22, 680], [x, 680]], { w: WT.bold, soft: false });
    // 5: a ball in mid-bounce
    s += dotted(smooth([[120, 990], [175, 870], [230, 990], [275, 905], [310, 960]]), 18, 2.8) + solid(circ(325, 975, 28), { w: WT.bold }) + line(earc(325, 975, 28, 10, 0, 180, 14), { w: WT.part });
    // 6: a bed under the moon
    s += line([[480, 920], [480, 1010]], { w: WT.edge }) + line([[725, 950], [725, 1010]], { w: WT.edge }) + solid([[480, 960], [725, 960], [725, 990], [480, 990]], { w: WT.bold, soft: false }) + solid(smooth([[490, 958], [500, 932], [535, 930], [548, 958]]), { w: WT.bold });
    s += solid(smooth([[700, 835], [668, 850], [665, 885], [695, 903], [725, 892], [695, 880], [688, 858], [700, 835]]), { w: WT.bold });

    return s;
  }
};
