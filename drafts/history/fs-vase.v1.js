/* Half a Dragon Pot: a mirror sheet developed to 50% from the picked rough fs-vase. */
module.exports = {
  rc: { cat: "K", type: 94, level: 2, title: "Half a Dragon Pot", how: "", inspired: "Learning to Draw: Flower vase" },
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
    // the pot: lip, neck, round belly, foot
    s += F([[AX, 282], [372, 282], [350, 290], [357, 335], [362, 400], [350, 455], [292, 505], [210, 565], [160, 650], [150, 730], [176, 820], [238, 895], [318, 935], [330, 950], [425, 952]]);
    s += F([[AX, 250], [370, 248], [322, 252], [310, 270], [326, 290], [372, 284], [425, 284]]);
    s += F([[AX, 952], [330, 950], [300, 975], [282, 1002], [300, 1010], [360, 1008], [425, 1008]], WT.edge, true);
    s += L([[AX, 312], [390, 312], [356, 308]], WT.small) + L([[AX, 420], [395, 420], [361, 415]], WT.part) + L([[AX, 440], [392, 440], [355, 438]], WT.part);
    // bands: waves and a pearl
    s += L([[AX, 650], [385, 668], [340, 642], [290, 668], [240, 644], [200, 668], [154, 668]], WT.bold);
    s += L([[AX, 830], [385, 850], [340, 824], [290, 850], [240, 826], [180, 828]], WT.bold);
    s += H(748, 62, 62, WT.bold) + H(748, 40, 40, WT.part) + H(748, 15, 15, WT.part);
    s += T([[320, 748], [290, 722], [252, 730], [250, 760], [276, 766], [282, 748]], WT.part) + T([[318, 762], [280, 792], [225, 786], [190, 752]], WT.part);
    for (let i = 0; i < 6; i++) { const x = 395 - i * 33; s += T([[x + 14, 886], [x, 868], [x - 14, 886]], WT.small); }
    // the dragon is the handle: its tail curls on the pot, its jaws hold the lip
    const body = k.ribbon([[262, 596], [222, 612], [196, 580], [162, 535], [110, 478], [98, 400], [120, 332], [168, 282], [222, 264]], [2, 8, 13, 20, 25, 27, 28, 29, 31]);
    const n = body.length / 2, sideA = body.slice(0, n), sideB = body.slice(n).reverse(), far = q => Math.hypot(q[0] - 205, q[1] - 420);
    const outer = sideA.map((q, i) => far(q) > far(sideB[i]) ? q : sideB[i]), inner = sideA.map((q, i) => far(q) > far(sideB[i]) ? sideB[i] : q);
    const out = i => { const q = outer[i], p = inner[i], l = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1; return [(q[0] - p[0]) / l, (q[1] - p[1]) / l]; };
    for (let i = 14; i + 6 < n; i += 6) { const u = out(i + 3); s += raw([outer[i], [outer[i + 3][0] + u[0] * 16, outer[i + 3][1] + u[1] * 16], outer[i + 6]], WT.bold); }
    s += fill(body) + raw(body, WT.edge, { close: true });
    for (let i = 14; i < n - 8; i += 6) {
      const at = (j, f) => [inner[j][0] + (outer[j][0] - inner[j][0]) * f, inner[j][1] + (outer[j][1] - inner[j][1]) * f];
      for (const t of (i % 12 === 2 ? [0.32, 0.68] : [0.5])) s += T([at(i, t - 0.17), at(i + 2, t - 0.11), at(i + 3, t), at(i + 2, t + 0.11), at(i, t + 0.17)], WT.small);
    }
    // head: horns, mane, open jaws round the lip
    s += T([[222, 222], [196, 200], [156, 196], [128, 208], [168, 214], [196, 244]], WT.bold);
    s += T([[204, 240], [180, 234], [156, 240]], WT.part) + T([[202, 262], [180, 262], [162, 276]], WT.part);
    s += F([[318, 252], [340, 238], [332, 218], [304, 214], [280, 220], [262, 202], [226, 204], [200, 230], [196, 270], [214, 300], [250, 318], [292, 322], [330, 308], [334, 294], [306, 296], [292, 286], [318, 270]], WT.edge, true);
    s += T([[318, 270], [296, 262], [274, 268], [264, 282], [278, 290], [292, 286]], WT.part);
    for (const x of [284, 300]) s += T([[x - 6, 262], [x, 276], [x + 6, 261]], WT.small);
    s += C(250, 236, 16, WT.bold) + k.dot(254, 237, 7, INK) + T([[226, 224], [248, 210], [278, 222]], WT.bold);
    s += T([[310, 228], [320, 224], [326, 234]], WT.part) + T([[322, 236], [352, 214], [380, 220], [376, 236], [362, 230]], WT.part);
    s += T([[252, 318], [246, 344], [262, 362], [284, 354]], WT.part);
    return s;
  }
};
