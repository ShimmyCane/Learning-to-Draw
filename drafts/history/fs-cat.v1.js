/* The Other Half of the Cat: a mirror sheet developed to 50% from the picked rough fs-cat. */
module.exports = {
  rc: { cat: "K", type: 94, level: 2, title: "The Other Half of the Cat", how: "", inspired: "Learning to Draw: Cat face" },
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
    // chest and collar
    s += T([[238, 790], [215, 860], [160, 920], [110, 1008]], WT.edge) + T([[300, 870], [320, 930], [318, 1008]], WT.part);
    for (const x of [352, 388]) s += T([[x - 14, 910], [x, 945], [x + 4, 920], [x + 18, 948]], WT.small);
    s += F([[AX, 858], [360, 850], [290, 822], [228, 782], [214, 806], [280, 856], [355, 884], [425, 892]], WT.bold, true);
    s += H(920, 36, 36, WT.bold) + L([[AX, 918], [389, 918]], WT.part) + C(414, 936, 6, WT.part) + L([[AX, 940], [416, 940]], WT.small);
    // head: ear, cheek tufts, chin
    s += fill([[425, 372], [320, 362], [150, 440], [118, 560], [135, 650], [170, 718], [240, 775], [355, 835], [425, 838]]);
    s += F([[AX, 370], [370, 372], [320, 362], [285, 330], [240, 265], [175, 215], [150, 228], [140, 300], [148, 385], [160, 440], [138, 500], [118, 560]], WT.edge, true);
    s += T([[118, 560], [100, 605], [66, 640], [105, 645], [135, 650]], WT.edge) + T([[135, 650], [112, 690], [88, 718], [130, 722], [170, 718]], WT.edge) + T([[170, 718], [165, 750], [158, 775], [200, 770], [240, 775]], WT.edge) + T([[240, 775], [290, 815], [355, 835], [425, 838]], WT.edge);
    s += T([[298, 362], [240, 300], [180, 255], [170, 300], [176, 370], [200, 420]], WT.bold);
    for (const p of [[[182, 275], [200, 320], [198, 350]], [[190, 310], [222, 340], [232, 372]], [[180, 340], [192, 385], [215, 392]]]) s += T(p, WT.small);
    // stripes
    s += F([[AX, 372], [405, 374], [410, 420], [425, 462]], WT.part, true);
    s += S([[350, 378], [366, 376], [372, 420], [368, 460], [356, 425]], WT.part) + S([[298, 384], [318, 388], [330, 420], [332, 448], [312, 424]], WT.part);
    for (const p of [[[152, 462], [185, 478], [208, 500]], [[134, 522], [166, 530], [194, 548]], [[128, 586], [158, 586], [188, 596]]]) s += T(p, WT.bold);
    // eye
    s += S([[212, 560], [232, 525], [275, 502], [325, 512], [358, 552], [330, 590], [285, 606], [240, 592]], WT.edge);
    s += S([[288, 510], [308, 530], [314, 556], [306, 584], [288, 601], [270, 584], [262, 556], [270, 528]], WT.bold);
    s += E(288, 556, 11, 36, WT.part).replace('fill="#fff"', 'fill="' + INK + '"') + k.dot(277, 534, 9, "#fff");
    s += T([[206, 545], [240, 492], [300, 478], [352, 505]], WT.part);
    // nose, mouth, whiskers
    s += F([[AX, 620], [400, 618], [380, 628], [388, 646], [405, 660], [425, 668]], WT.bold, true);
    s += L([[AX, 668], [425, 702]], WT.bold) + T([[425, 702], [405, 724], [375, 728], [350, 712], [340, 690]], WT.bold);
    s += T([[425, 740], [392, 744], [368, 728]], WT.part) + T([[AX, 788], [380, 782], [352, 760]], WT.small);
    for (const [x, y] of [[352, 668], [325, 660], [332, 688], [305, 684], [362, 648]]) s += k.dot(x, y, 3, INK);
    s += T([[318, 668], [220, 635], [140, 628], [62, 600]], WT.part) + T([[310, 690], [220, 685], [135, 695], [58, 690]], WT.part) + T([[320, 710], [235, 735], [160, 778], [80, 805]], WT.part);
    return s;
  }
};
