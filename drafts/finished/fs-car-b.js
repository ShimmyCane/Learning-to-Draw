/* Half a Face-First Car: a mirror sheet developed to 50% from the picked rough fs-car-b. */
module.exports = {
  rc: { cat: "K", type: 94, level: 2, title: "Half a Face-First Car", how: "", inspired: "Learning to Draw: Car" },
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
    // suitcase on the roof rack
    s += S([[322, 262], [365, 258], [412, 262], [416, 298], [412, 334], [365, 338], [322, 334], [318, 298]], WT.bold).replace(/$/, "") ;
    s += T([[425, 228], [395, 232], [382, 260]], WT.bold) + T([[425, 242], [402, 245], [397, 260]], WT.part);
    for (const x of [342, 362]) s += L([[x, 260], [x, 337]], WT.part);
    s += L([[AX, 346], [255, 346]], WT.bold) + L([[280, 346], [272, 380]], WT.bold) + L([[345, 346], [345, 366]], WT.bold);
    s += F([[AX, 262], [412, 262], [412, 336], [425, 338]], WT.bold, true);
    // wheel
    s += S([[118, 860], [165, 848], [222, 862], [228, 920], [224, 975], [205, 996], [170, 1000], [135, 996], [116, 975], [112, 920]]);
    for (const y of [905, 935, 965]) s += T([[126, y], [150, y + 14], [172, y], [194, y + 14], [216, y]], WT.part);
    // cabin and windscreen
    s += F([[AX, 368], [360, 370], [300, 380], [262, 415], [238, 480], [218, 545], [200, 590], [425, 590]], WT.edge, true);
    s += F([[AX, 398], [355, 400], [305, 412], [283, 448], [262, 510], [252, 545], [290, 555], [360, 558], [425, 558]], WT.bold, true);
    s += T([[318, 548], [345, 500], [380, 462], [400, 455]], WT.bold) + L([[312, 551], [330, 551]], WT.bold);
    s += T([[300, 455], [318, 432], [345, 422]], WT.small) + T([[298, 488], [325, 450], [365, 425]], WT.small);
    // mirror
    s += S([[212, 552], [172, 560], [118, 552], [96, 520], [110, 488], [150, 478], [190, 492], [210, 522]], WT.edge) + S([[190, 543], [150, 545], [118, 532], [116, 505], [145, 494], [180, 504], [194, 522]], WT.part);
    // body
    s += F([[AX, 580], [340, 578], [255, 585], [185, 605], [135, 650], [108, 720], [104, 800], [112, 862], [150, 885], [260, 892], [350, 894], [425, 894]], WT.edge);
    s += L([[AX, 612], [390, 612], [340, 620], [318, 640]], WT.part);
    // headlight eye
    s += C(212, 708, 68, WT.edge) + C(212, 708, 54, WT.part) + C(226, 716, 30, WT.bold) + k.dot(229, 719, 17, INK) + k.dot(221, 711, 6, "#fff");
    s += T([[142, 648], [172, 622], [225, 615], [285, 645]], WT.edge);
    // grin grille
    s += F([[AX, 726], [380, 724], [335, 716], [296, 722], [310, 772], [350, 808], [390, 820], [425, 822]], WT.edge, true);
    s += L([[AX, 756], [380, 754], [302, 743]], WT.part) + L([[AX, 790], [390, 789], [328, 786]], WT.part);
    for (const [x, y0, y1] of [[340, 717, 751], [383, 724, 755], [362, 788, 813], [405, 790, 821]]) s += L([[x, y0], [x, y1]], WT.part);
    // bumper, lamp and plate
    s += F([[AX, 838], [300, 838], [140, 832], [98, 846], [96, 872], [130, 890], [300, 894], [425, 894]], WT.edge);
    s += E(160, 862, 30, 15, WT.part) + L([[160, 848], [160, 876]], WT.small);
    s += F([[AX, 848], [388, 848], [340, 848], [340, 882], [388, 882], [425, 882]], WT.bold, true) + C(352, 865, 4, WT.small);
    s += L([[425, 930], [330, 928], [228, 922]], WT.part);
    s += L([[60, 1003], [425, 1003]], WT.bold);
    return s;
  }
};
