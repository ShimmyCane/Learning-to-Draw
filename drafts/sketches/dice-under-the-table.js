/* Off the Table! (rough sketch). The die has bounced off the table: that is a zero. Draw where it landed and who found it. */
module.exports = {
  rc: { cat: "K", type: 276, level: 1, title: "Off the Table!", how: "", inspired: "Felix Dice Game" },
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

    // table top with the die flying off it
    s += solid([[50, 330], [470, 330], [470, 370], [50, 370]], { w: WT.edge, soft: false });
    s += solid([[380, 370], [420, 370], [432, 960], [392, 960]], { w: WT.edge, soft: false });
    s += dotted(smooth([[80, 300], [150, 215], [230, 310], [320, 245], [410, 310], [520, 225], [620, 300], [655, 440]]), 20, 3.2);
    s += die(668, 530, 104, 3, 24, WT.edge);
    for (const [a, b] of [[[600, 470], [580, 440]], [[730, 465], [755, 435]], [[590, 545], [558, 552]]]) s += line([a, b], { w: WT.bold });
    s += line([[50, 960], [800, 960]], { w: WT.bold, soft: false });
    // starts under the table: two eyes in the dark, a sock, a tail
    s += solid(earc(130, 560, 24, 30, 0, 360, 24), { w: WT.bold }) + solid(earc(190, 560, 24, 30, 0, 360, 24), { w: WT.bold }) + dot(137, 568, 11, INK) + dot(197, 568, 11, INK);
    s += solid(smooth([[85, 850], [135, 855], [138, 905], [195, 925], [200, 955], [150, 958], [90, 935], [85, 850]]), { w: WT.bold }) + line([[87, 875], [136, 880]], { w: WT.part });
    s += solid(ribbon([[780, 930], [725, 920], [712, 850], [755, 820]], [20, 18, 13, 9]), { w: WT.bold });
    s += solid([[750, 828], [748, 800], [762, 812], [772, 790], [778, 812], [796, 806], [782, 826], [762, 832]], { w: WT.bold, soft: false });
    s += die(740, 250, 40, 0, -20) + text(740, 264, "0", { size: 38, anchor: "middle", font: "gear", weight: 700 });

    return s;
  }
};
