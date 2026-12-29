/* Half a Bouquet: a mirror sheet developed to 50% from the picked rough fs-vase-b. */
module.exports = {
  rc: { cat: "K", type: 94, level: 2, title: "Half a Bouquet", how: "", inspired: "Learning to Draw: Flower vase" },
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
    const stem = p => T(p, WT.bold) + T(p.map(q => [q[0] + 9, q[1] + 2]), WT.part);
    const leaf = (x, y, x2, y2, fat) => { const dx = x2 - x, dy = y2 - y, l = Math.hypot(dx, dy), nx = -dy / l * fat, ny = dx / l * fat, at = (t, m) => [x + dx * t + nx * m, y + dy * t + ny * m];
      return S([at(0, 0), at(.25, .8), at(.55, 1), at(.82, .6), at(1, 0), at(.8, -.55), at(.52, -.95), at(.22, -.7)], WT.bold) + T([at(0, 0), at(.4, .12), at(.85, 0)], WT.part) + T([at(.32, .1), at(.45, .45), at(.56, .66)], WT.small) + T([at(.45, .08), at(.6, -.4), at(.7, -.6)], WT.small); };
    s += stem([[405, 700], [398, 560], [408, 450]]) + stem([[385, 700], [330, 570], [215, 500]]) + stem([[365, 700], [280, 660], [150, 625]]) + stem([[395, 700], [350, 520], [290, 370]]);
    s += leaf(370, 660, 210, 590, 34) + leaf(385, 560, 300, 455, 28) + leaf(345, 690, 180, 730, 36) + leaf(408, 620, 360, 520, 22);
    // the big daisy, half of it
    const cx = AX, cy = 345;
    for (const a of [-90, -126, -162, -198, -234, -270]) {
      const r = a * Math.PI / 180, at = (d, o) => [cx + Math.cos(r) * d - Math.sin(r) * o, cy + Math.sin(r) * d + Math.cos(r) * o];
      if (Math.abs(Math.abs(a + 180) - 90) < 1) { const sg = a === -90 ? -1 : 1; s += F([[AX, cy + sg * 48], [AX - 22, cy + sg * 75], [AX - 27, cy + sg * 112], [AX - 12, cy + sg * 130], [AX, cy + sg * 133]], WT.edge); }
      else s += S([at(44, -8), at(75, -26), at(112, -28), at(132, -10), at(132, 10), at(112, 28), at(75, 26), at(44, 8)], WT.edge) + T([at(62, 0), at(108, 0)], WT.small);
    }
    s += H(cy, 52, 52, WT.edge);
    for (const [x, y] of [[412, 318], [396, 332], [412, 345], [394, 358], [412, 372], [380, 345], [396, 308], [397, 383]]) s += C(x, y, 5, WT.small);
    // a tulip
    s += S([[215, 505], [172, 492], [145, 452], [140, 400], [150, 358], [178, 388], [190, 396], [212, 348], [236, 396], [250, 388], [280, 362], [286, 410], [277, 462], [250, 495]]);
    s += T([[190, 396], [180, 440], [196, 480]], WT.part) + T([[236, 396], [250, 436], [238, 478]], WT.part);
    // a rose
    s += S([[150, 682], [108, 678], [76, 652], [68, 614], [82, 576], [114, 556], [156, 556], [188, 578], [200, 616], [188, 660]]);
    s += T([[130, 618], [142, 606], [156, 616], [150, 634], [128, 640], [110, 624], [114, 598], [140, 584], [170, 594], [180, 622], [166, 650], [134, 664], [100, 652], [88, 624]], WT.part);
    s += T([[92, 658], [112, 668], [146, 670]], WT.part) + T([[176, 578], [190, 604], [186, 636]], WT.part) + T([[86, 596], [100, 572], [126, 564]], WT.part);
    // a bud
    s += S([[290, 372], [262, 344], [256, 300], [270, 262], [292, 232], [316, 266], [326, 306], [316, 348]]);
    s += T([[292, 232], [284, 280], [292, 330]], WT.part) + T([[290, 374], [252, 352], [244, 312], [272, 338], [292, 345]], WT.bold) + T([[292, 374], [330, 350], [340, 308], [314, 340], [292, 345]], WT.bold);
    // the jug
    s += F([[AX, 712], [370, 712], [340, 718], [350, 755], [352, 775], [300, 805], [250, 855], [245, 915], [278, 970], [330, 995], [380, 1000], [425, 1000]]);
    s += F([[AX, 690], [370, 688], [325, 692], [316, 708], [332, 722], [380, 716], [425, 716]]);
    s += L([[AX, 752], [395, 752], [350, 750]], WT.part) + L([[AX, 776], [392, 776], [352, 773]], WT.part);
    s += L([[AX, 850], [390, 868], [350, 844], [305, 872], [250, 862]], WT.bold) + L([[AX, 945], [390, 958], [340, 942], [300, 955], [270, 950]], WT.bold);
    for (const [x, y, r] of [[380, 908, 17], [325, 902, 13], [280, 910, 10]]) s += C(x, y, r, WT.part);
    s += H(908, 14, 14, WT.part);
    return s;
  }
};
