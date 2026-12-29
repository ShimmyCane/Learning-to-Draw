/* Half a Friendly Robot: a mirror sheet developed to 50% from the picked rough fs-robot. */
module.exports = {
  rc: { cat: "K", type: 94, level: 2, title: "Half a Friendly Robot", how: "", inspired: "Learning to Draw: Robot on the grid" },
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
    for (let y = 215; y <= 1008; y += 33) for (let x = 95; x <= 755; x += 33) s += k.dot(x, y, 1.6, PREV);
    s += fold([AX, 200], [AX, 1012]);
    const box = (x0, y0, x1, y1, r, w = WT.edge) => S([[x0 + r, y0], [(x0 + x1) / 2, y0], [x1 - r, y0], [x1 - r * .25, y0 + r * .25], [x1, y0 + r], [x1, (y0 + y1) / 2], [x1, y1 - r], [x1 - r * .25, y1 - r * .25], [x1 - r, y1], [(x0 + x1) / 2, y1], [x0 + r, y1], [x0 + r * .25, y1 - r * .25], [x0, y1 - r], [x0, (y0 + y1) / 2], [x0, y0 + r], [x0 + r * .25, y0 + r * .25]], w);
    const half = (x0, y0, y1, r, w = WT.edge) => F([[AX, y0], [(AX + x0 + r) / 2, y0], [x0 + r, y0], [x0 + r * .3, y0 + r * .3], [x0, y0 + r], [x0, (y0 + y1) / 2], [x0, y1 - r], [x0 + r * .3, y1 - r * .3], [x0 + r, y1], [(AX + x0 + r) / 2, y1], [AX, y1]], w);
    // antenna
    s += L([[345, 282], [318, 245], [285, 232]], WT.bold) + C(270, 228, 19, WT.bold) + T([[236, 222], [228, 212], [228, 200]], WT.small) + T([[245, 205], [244, 198]], WT.small);
    // head
    s += box(234, 340, 268, 412, 14, WT.bold) + L([[244, 355], [244, 398]], WT.small);
    s += half(262, 276, 468, 50);
    s += C(346, 350, 40, WT.bold) + C(350, 354, 22, WT.part) + k.dot(353, 357, 12, INK) + k.dot(348, 351, 4, "#fff");
    s += T([[310, 298], [345, 290], [380, 302]], WT.bold);
    s += F([[AX, 416], [380, 414], [330, 410], [345, 436], [380, 452], [425, 454]], WT.bold, true) + L([[AX, 432], [338, 425]], WT.part) + L([[368, 413], [368, 448]], WT.small) + L([[397, 415], [397, 453]], WT.small);
    // neck
    for (const y of [468, 486]) s += half(372, y, y + 18, 7, WT.part);
    // legs, knees, feet
    for (const [y0, y1] of [[770, 850], [892, 946]]) s += box(322, y0, 374, y1, 8, WT.bold) + L([[322, (y0 + y1) / 2], [374, (y0 + y1) / 2]], WT.small);
    s += C(348, 872, 27, WT.edge) + C(348, 872, 8, WT.part);
    s += S([[262, 1005], [265, 975], [290, 950], [335, 940], [385, 945], [402, 968], [405, 1005], [370, 1007], [330, 1007], [295, 1007]]) + L([[266, 982], [403, 982]], WT.part);
    // body
    s += half(268, 504, 760, 46);
    s += half(292, 734, 786, 18, WT.bold);
    s += H(612, 74, 74, WT.bold) + H(612, 60, 60, WT.small);
    for (const a of [180, 210, 240, 150, 120]) { const r = a * Math.PI / 180; s += L([[AX + Math.cos(r) * 47, 612 + Math.sin(r) * 47], [AX + Math.cos(r) * 58, 612 + Math.sin(r) * 58]], WT.part); }
    s += L([[AX, 612], [386, 584]], WT.bold) + H(612, 8, 8, WT.bold);
    for (const x of [308, 344]) s += C(x, 712, 13, WT.part) + C(x, 712, 5, WT.small);
    for (const y of [700, 714, 728]) s += L([[AX, y], [372, y]], WT.bold);
    for (const [x, y] of [[288, 524], [288, 714]]) s += C(x, y, 5, WT.small);
    // arm: shoulder, two tubes, elbow, pincer
    const arm = (p, wd) => { const q = k.ribbon(p, wd); return S(q, WT.bold); };
    s += arm([[262, 560], [200, 568], [156, 608], [140, 655]], [22, 22, 22, 22]) + arm([[136, 692], [132, 730], [136, 762]], [20, 20, 20]);
    for (const [x, y, x2, y2] of [[216, 548, 228, 590], [184, 558, 207, 598], [152, 588, 190, 614], [117, 718, 153, 718], [114, 738, 154, 738]]) s += L([[x, y], [x2, y2]], WT.small);
    s += C(266, 562, 34, WT.edge) + C(266, 562, 13, WT.part) + C(138, 672, 27, WT.edge) + C(138, 672, 8, WT.part);
    s += S([[118, 770], [90, 786], [72, 820], [78, 862], [106, 886], [112, 868], [100, 846], [104, 818], [122, 806], [150, 806], [168, 818], [172, 846], [160, 868], [166, 886], [194, 862], [200, 820], [182, 786], [154, 770], [136, 766]]);
    s += C(136, 785, 9, WT.part);
    return s;
  }
};
