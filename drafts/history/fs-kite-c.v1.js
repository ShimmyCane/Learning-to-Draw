/* Half a Butterfly Kite: a mirror sheet developed to 50% from the picked rough fs-kite-c. */
module.exports = {
  rc: { cat: "K", type: 94, level: 2, title: "Half a Butterfly Kite", how: "", inspired: "Learning to Draw: Kite" },
  draw(k) {
    const { WT, INK, PREV } = k;
    const AX = 425;
    // smooth curve through the points; an end that sits on the fold leaves it square, so the two halves join without a kink
    const cv = (p, closed, tip) => {
      const n = p.length, o = [];
      const g = i => {
        if (closed) return p[(i + n) % n];
        if (i < 0) return !tip && Math.abs(p[0][0] - AX) < 0.5 ? [2 * AX - p[1][0], p[1][1]] : p[0];
        if (i >= n) return !tip && Math.abs(p[n - 1][0] - AX) < 0.5 ? [2 * AX - p[n - 2][0], p[n - 2][1]] : p[n - 1];
        return p[i];
      };
      for (let i = 0; i < (closed ? n : n - 1); i++) for (let j = 0; j < 14; j++) {
        const t = j / 14, a = g(i - 1), b = g(i), c = g(i + 1), d = g(i + 2);
        o.push([0, 1].map(q => 0.5 * (2 * b[q] + (c[q] - a[q]) * t + (2 * a[q] - 5 * b[q] + 4 * c[q] - d[q]) * t * t + (3 * b[q] - a[q] - 3 * c[q] + d[q]) * t * t * t)));
      }
      o.push(closed ? p[0] : p[n - 1]);
      return o;
    };
    const raw = (p, w, o) => k.line(p, Object.assign({ w, soft: false }, o));
    const L = (p, w = WT.part, o) => raw(p.length > 2 ? cv(p) : p, w, o);
    const T = (p, w = WT.part) => raw(cv(p, false, true), w);                 // a curve that ends in a point
    const fill = p => raw(p, 0, { c: "#fff", fill: "#fff", close: true });
    const F = (p, w = WT.edge, tip) => { const q = cv(p, false, tip); return fill(q) + raw(q, w); };   // white shape, open along the fold
    const S = (p, w = WT.edge) => raw(cv(p, true), w, { fill: "#fff", close: true });
    const E = (x, y, rx, ry, w = WT.part) => raw(k.earc(x, y, rx, ry, 0, 360, 48), w, { fill: "#fff", close: true });
    const C = (x, y, r, w) => E(x, y, r, r, w);
    const H = (y, rx, ry, w = WT.part) => F(k.earc(AX, y, rx, ry, 90, 270, 24).map((q, i, a) => i === 0 || i === a.length - 1 ? [AX, q[1]] : q), w, true);   // half an oval on the fold
    const fold = (a, b) => raw([a, b], WT.part, { c: PREV, dash: "4 9" });
    let s = "";
    s += fold([AX, 200], [AX, 1012]);
    // two tails with bows, well away from the fold
    const bow = (x, y, a) => { const r = a * Math.PI / 180, at = (u, v) => [x + u * Math.cos(r) - v * Math.sin(r), y + u * Math.sin(r) + v * Math.cos(r)];
      return S([at(0, 0), at(14, -15), at(32, -19), at(36, 0), at(31, 18), at(13, 13)], WT.bold) + S([at(0, 0), at(-14, -15), at(-32, -19), at(-36, 0), at(-31, 18), at(-13, 13)], WT.bold) + C(x, y, 7, WT.part); };
    s += T([[262, 772], [232, 820], [262, 868], [232, 918], [256, 965], [236, 1008]], WT.part);
    s += bow(243, 838, 25) + bow(241, 940, -25);
    // wings
    s += F([[AX, 420], [398, 385], [350, 300], [270, 232], [180, 215], [95, 238], [68, 305], [86, 380], [130, 450], [205, 500], [300, 520], [380, 500], [425, 490]], WT.edge);
    s += F([[AX, 530], [350, 535], [260, 545], [175, 590], [130, 660], [140, 730], [190, 775], [262, 778], [330, 740], [385, 670], [425, 625]], WT.edge);
    s += T([[398, 420], [345, 330], [270, 260], [190, 240], [115, 258], [94, 310], [108, 370], [150, 432], [215, 476], [300, 494], [388, 476]], WT.part);
    for (const [x, y, r] of [[118, 265, 9], [90, 318, 9], [105, 374, 9], [140, 428, 9], [188, 470, 9], [150, 663, 8], [160, 718, 8], [200, 753, 8], [255, 756, 8], [180, 618, 8]]) s += C(x, y, r, WT.part);
    s += L([[398, 500], [96, 240]], WT.small) + L([[398, 540], [142, 755]], WT.small);
    s += C(205, 340, 66, WT.bold) + C(205, 340, 42, WT.part) + C(205, 340, 17, WT.bold) + C(315, 418, 30, WT.bold) + C(315, 418, 12, WT.part);
    s += S([[270, 600], [312, 605], [332, 640], [316, 690], [268, 718], [215, 712], [195, 676], [218, 628]], WT.bold);
    s += T([[262, 660], [270, 650], [283, 658], [278, 674], [260, 678], [247, 662], [252, 642], [272, 632], [296, 640], [303, 662], [290, 690], [260, 700], [232, 690], [222, 665]], WT.part);
    // the butterfly's body: half of it, on the fold
    s += F([[AX, 480], [402, 500], [394, 560], [398, 640], [408, 710], [425, 760]], WT.edge, true);
    for (const [y, x] of [[560, 395], [600, 396], [640, 398], [680, 403], [718, 410]]) s += L([[AX, y + 8], [405, y + 6], [x, y]], WT.part);
    s += H(452, 27, 46, WT.edge);
    s += H(385, 42, 40, WT.edge) + C(400, 378, 13, WT.part) + k.dot(402, 380, 7, INK) + T([[AX, 408], [412, 408], [398, 398]], WT.part);
    s += T([[410, 348], [385, 290], [350, 240], [318, 214], [292, 214], [284, 232], [296, 246], [312, 240], [310, 228]], WT.bold);
    return s;
  }
};
