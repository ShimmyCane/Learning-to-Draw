/* The Dragon Road (rough sketch). Two-player race along a sleeping dragon, tail to head. Arrows are shortcuts and one slide back. */
module.exports = {
  rc: { cat: "K", type: 271, level: 2, title: "The Dragon Road", how: "", inspired: "Felix Dice Game" },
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

    s += text(425, 214, "Take turns. Second player starts two squares in.", { size: 22, anchor: "middle" });
    s += text(425, 244, "Roll and move. First to the dragon's head wins.", { size: 22, anchor: "middle" });
    const keys = [[75, 985], [260, 940], [520, 970], [700, 915], [690, 805], [500, 775], [270, 805], [125, 735], [145, 620], [330, 590], [550, 640], [700, 570], [690, 450], [520, 410], [330, 450], [190, 395]];
    const wid = [6, 26, 40, 46, 46, 46, 46, 46, 46, 46, 46, 46, 46, 46, 46, 44];
    const sp = smooth(keys);
    const len = [0]; for (let i = 1; i < sp.length; i++) len.push(len[i - 1] + Math.hypot(sp[i][0] - sp[i - 1][0], sp[i][1] - sp[i - 1][1]));
    const at = d => { let i = 1; while (i < sp.length - 1 && len[i] < d) i++; const t = (d - len[i - 1]) / (len[i] - len[i - 1]), a = sp[i - 1], b = sp[i]; const w = wid[Math.min(wid.length - 1, Math.floor((i - 1 + t) / 8))];
      return { p: [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t], n: [-(b[1] - a[1]) / (len[i] - len[i - 1]), (b[0] - a[0]) / (len[i] - len[i - 1])], w }; };
    // back spikes behind the body
    const total = len[len.length - 1];
    s += solid(ribbon(keys, wid), { w: WT.edge });
    const first = 200, N = 28, step = (total - first) / N;
    for (let i = 0; i < N; i++) { const c = at(first + i * step); s += line([[c.p[0] + c.n[0] * c.w, c.p[1] + c.n[1] * c.w], [c.p[0] - c.n[0] * c.w, c.p[1] - c.n[1] * c.w]], { w: WT.part, soft: false }); }
    const mid = i => at(first + (i - .5) * step).p;        // square 1 to 28
    const jump = (a, b, bend) => { const p = mid(a), q = mid(b), m = [(p[0] + q[0]) / 2 + bend, (p[1] + q[1]) / 2];
      const pts = smooth([p, m, q]), e = pts[pts.length - 1], f = pts[pts.length - 4], an = Math.atan2(e[1] - f[1], e[0] - f[0]);
      return dot(p[0], p[1], 9, INK) + solid(ribbon([p, m, q], [7, 7, 7]), { w: WT.bold }) + solid([[e[0] + 20 * Math.cos(an), e[1] + 20 * Math.sin(an)], [e[0] + 18 * Math.cos(an + 2.3), e[1] + 18 * Math.sin(an + 2.3)], [e[0] + 18 * Math.cos(an - 2.3), e[1] + 18 * Math.sin(an - 2.3)]], { w: WT.bold, soft: false }); };
    s += jump(3, 9, -30) + jump(11, 16, -38) + jump(24, 19, 30);
    // the sleeping head, facing left
    s += solid(smooth([[235, 350], [190, 300], [120, 310], [62, 372], [68, 430], [125, 455], [200, 440], [235, 420], [235, 350]]), { w: WT.edge });
    for (const [a, b, c] of [[[165, 305], [185, 258], [232, 262]], [[205, 318], [245, 285], [285, 305]]]) s += solid(ribbon([a, b, c], [16, 10, 2]), { w: WT.bold });
    s += line([[120, 355], [142, 368], [170, 355]], { w: WT.bold });
    for (const d of [0, 14, 28]) s += line([[126 + d, 364], [122 + d, 376]], { w: WT.part });
    s += line(circ(80, 385, 6), { w: WT.bold }) + line([[72, 422], [120, 432], [165, 412]], { w: WT.bold });
    s += text(290, 355, "z", { size: 34, font: "gear" }) + text(322, 325, "Z", { size: 46, font: "gear" });
    s += die(725, 320, 66, 5, 14) + die(105, 860, 56, 2, -12);

    return s;
  }
};
