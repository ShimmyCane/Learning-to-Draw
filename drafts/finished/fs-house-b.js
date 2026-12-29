/* Half a Tree House: a mirror sheet developed to 50% from the picked rough fs-house-b. */
module.exports = {
  rc: { cat: "K", type: 94, level: 2, title: "Half a Tree House", how: "", inspired: "Learning to Draw: House" },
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
    // the leafy crown behind the roof
    const crown = [[425, 215], [345, 222], [268, 248], [200, 272], [138, 322], [105, 395], [78, 462], [92, 535], [150, 578], [230, 592]];
    let edge = [];
    for (let i = 0; i < crown.length - 1; i++) { const a = crown[i], b = crown[i + 1], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy), n = [-dy / l, dx / l], d = l * 0.3;
      s += T([a, [a[0] + dx * .25 + n[0] * d * .75, a[1] + dy * .25 + n[1] * d * .75], [a[0] + dx * .5 + n[0] * d, a[1] + dy * .5 + n[1] * d], [a[0] + dx * .75 + n[0] * d * .75, a[1] + dy * .75 + n[1] * d * .75], b], WT.bold); }
    const leaf = (x, y, a) => { const r = a * Math.PI / 180, at = (u, v) => [x + u * Math.cos(r) - v * Math.sin(r), y + u * Math.sin(r) + v * Math.cos(r)];
      return S([at(-17, 0), at(-7, -9), at(6, -9), at(18, 0), at(6, 9), at(-7, 9)], WT.small) + L([at(-22, 0), at(8, 0)], WT.fine); };
    for (const [x, y, a] of [[160, 370, -40], [130, 455, 20], [180, 515, -15], [232, 300, 25], [335, 255, -20], [148, 415, 60]]) s += leaf(x, y, a);
    // trunk, roots and a side branch
    s += F([[AX, 620], [330, 622], [342, 700], [346, 800], [335, 890], [305, 955], [240, 992], [285, 992], [322, 980], [325, 1006], [355, 975], [385, 1000], [425, 990]], WT.edge, true);
    s += F([[345, 800], [300, 770], [250, 758], [190, 735], [175, 748], [230, 778], [285, 792], [345, 852]], WT.edge, true);
    for (const [x, y, a] of [[172, 728, 215], [190, 768, 140], [225, 735, 250], [262, 795, 110], [212, 722, 215]]) s += leaf(x, y, a);
    for (const p of [[[362, 660], [368, 720], [362, 790]], [[378, 850], [368, 905], [345, 950]], [[352, 640], [356, 665]]]) s += T(p, WT.small);
    // braces under the deck
    s += S([[240, 632], [262, 632], [352, 712], [345, 732]], WT.bold);
    // house
    s += F([[AX, 380], [222, 380], [222, 600], [425, 600]].flatMap((p, i, a) => i < a.length - 1 ? [p, [(p[0] * 2 + a[i + 1][0]) / 3, (p[1] * 2 + a[i + 1][1]) / 3], [(p[0] + a[i + 1][0] * 2) / 3, (p[1] + a[i + 1][1] * 2) / 3]] : [p]), WT.edge, true);
    s += fill([[425, 268], [160, 418], [176, 442], [425, 318]]) + L([[425, 268], [160, 418]], WT.edge) + L([[160, 418], [176, 442]], WT.edge) + L([[176, 442], [425, 318]], WT.edge);
    s += fill([[425, 320], [222, 420], [425, 420]]) + L([[AX, 350], [222, 450]], WT.small);
    for (const x of [215, 260, 305, 350, 395]) { const y = 418 - (x - 160) * 150 / 265; s += T([[x, y + 2], [x + 6, y + 28], [x + 28, y + 24], [x + 34, y - 17]], WT.small); }
    for (const x of [250, 280]) s += L([[x, 545], [x, 598]], WT.small);
    s += C(297, 495, 42, WT.bold) + C(297, 495, 32, WT.part) + L([[265, 495], [329, 495]], WT.part) + L([[297, 463], [297, 527]], WT.part);
    s += F([[AX, 452], [400, 456], [378, 478], [372, 505], [372, 560], [372, 600], [425, 600]], WT.bold, true) + L([[AX, 468], [396, 480], [388, 505], [388, 600]], WT.small) + C(402, 545, 7, WT.part);
    // deck and rail
    for (const x of [142, 180, 218]) s += S([[x - 5, 545], [x + 5, 545], [x + 5, 602], [x - 5, 602]], WT.part);
    s += L([[132, 545], [222, 545]], WT.bold);
    s += fill([[425, 600], [128, 600], [128, 634], [425, 634]]) + L([[425, 600], [128, 600]], WT.edge) + L([[128, 600], [128, 634]], WT.edge) + L([[128, 634], [425, 634]], WT.edge);
    for (const x of [200, 290]) s += L([[x, 601], [x, 633]], WT.small);
    // bucket on a rope
    s += C(148, 650, 15, WT.bold) + k.dot(148, 650, 4, INK) + L([[134, 652], [128, 845]], WT.part);
    s += T([[96, 872], [104, 846], [128, 836], [152, 846], [160, 872]], WT.part) + S([[94, 870], [128, 862], [162, 870], [154, 905], [148, 928], [128, 934], [108, 928], [102, 905]], WT.bold) + L([[94, 870], [128, 880], [162, 870]], WT.part);
    // ladder, half of it
    for (let y = 668; y <= 968; y += 50) s += S([[386, y - 6], [425, y - 6], [425, y + 6], [386, y + 6]].slice(0), WT.part).replace(/stroke="[^"]+"/, 'stroke="none"') + L([[AX, y - 6], [386, y - 6]], WT.part) + L([[AX, y + 6], [386, y + 6]], WT.part);
    s += fill([[374, 634], [388, 634], [382, 1000], [366, 1000]]) + L([[374, 634], [366, 1000]], WT.bold) + L([[389, 634], [382, 1000]], WT.bold);
    // ground
    s += L([[60, 1006], [130, 1000], [200, 1008], [270, 1002], [322, 1008]], WT.bold);
    for (const x of [95, 165, 225]) s += T([[x - 12, 1000], [x - 8, 984], [x, 1000], [x + 3, 976], [x + 8, 1000], [x + 17, 986], [x + 16, 1001]], WT.small);
    return s;
  }
};
