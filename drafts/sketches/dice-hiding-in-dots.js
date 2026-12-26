/* Who Hides in the Dots? (rough sketch). Six giant die faces. The dots are eyes, spots, wheels: turn each into somebody. One is done. */
module.exports = {
  rc: { cat: "K", type: 273, level: 1, title: "Who Hides in the Dots?", how: "", inspired: "Felix Dice Game" },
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

    const C = [[232, 330], [618, 340], [228, 600], [622, 596], [236, 868], [614, 874]];
    const ns = [5, 1, 3, 2, 6, 4], rot = [-6, 5, 4, -5, -3, 7];
    // the five face is a turtle already: corner dots are feet, the middle dot its shell
    const [tx, ty] = C[0];
    s += die(tx, ty, 220, 0, rot[0], WT.edge);
    s += solid(circ(tx + 62, ty - 6, 30), { w: WT.bold }) + dot(tx + 70, ty - 14, 5, INK) + line([[tx + 62, ty + 6], [tx + 76, ty + 10], [tx + 86, ty + 2]], { w: WT.part });
    for (const [i, j] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) s += solid(earc(tx - 12 + i * 57, ty + j * 57, 22, 22, 0, 360, 24), { w: WT.bold }) + dot(tx - 12 + i * 57, ty + j * 57, 11, INK);
    s += solid(circ(tx - 12, ty, 54), { w: WT.edge }) + line(starPts(tx - 12, ty, 26, 23, 3), { w: WT.part, close: true, soft: false });
    for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3 - Math.PI / 2; s += line([[tx - 12 + 25 * Math.cos(a), ty + 25 * Math.sin(a)], [tx - 12 + 54 * Math.cos(a), ty + 54 * Math.sin(a)]], { w: WT.part }); }
    for (let i = 1; i < 6; i++) { const [x, y] = C[i]; s += die(x, y, i === 1 ? 228 : 216, ns[i], rot[i], WT.edge); }
    // small starts on two of them
    const [ox, oy] = C[1]; s += line(circ(ox, oy, 34), { w: WT.bold });
    const [ex, ey] = C[3]; s += line(smooth([[ex - 45, ey + 30], [ex - 15, ey + 62], [ex + 25, ey + 55]]), { w: WT.bold });

    return s;
  }
};
