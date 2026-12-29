/* The Cat That Is a Hill: developed to 50% from riffs/fs-cat-c. */
module.exports = {
  rc: { cat: "K", type: 94, level: 2, title: "The Cat That Is a Hill", how: "", inspired: "Learning to Draw: Cat face" },
  draw(k) {
    const { WT, INK, GUIDE, PREV } = k;
    const cr = (p, closed, n = 12) => {                       // smooth curve through the points
      const g = i => closed ? p[(i + p.length) % p.length] : p[Math.max(0, Math.min(p.length - 1, i))], o = [];
      for (let i = 0; i < (closed ? p.length : p.length - 1); i++) for (let j = 0; j < n; j++) {
        const t = j / n, a = g(i - 1), b = g(i), c = g(i + 1), d = g(i + 2);
        o.push([0, 1].map(q => 0.5 * (2 * b[q] + (c[q] - a[q]) * t + (2 * a[q] - 5 * b[q] + 4 * c[q] - d[q]) * t * t + (3 * b[q] - a[q] - 3 * c[q] + d[q]) * t * t * t)));
      }
      o.push(closed ? o[0] : p[p.length - 1]);
      return o;
    };
    const raw = (p, o) => k.line(p, Object.assign({ soft: false }, o));
    const L = (p, w = WT.part, o = {}) => raw(p.length > 2 ? cr(p, false) : p, Object.assign({ w }, o));
    const S = (p, w = WT.edge) => raw(cr(p, true), { w, close: true, fill: "#fff" });
    const P = (p, w = WT.edge) => raw(p, { w, close: true, fill: "#fff" });
    const E = (x, y, rx, ry, w = WT.edge) => P(k.earc(x, y, rx, ry, 0, 360, 64), w);
    const C = (x, y, r, w = WT.edge) => E(x, y, r, r, w);
    let s = "";

    // the hill: one calm back
    s += S([[62, 975], [62, 885], [92, 785], [160, 690], [255, 615], [365, 578], [485, 590], [595, 650], [690, 745], [762, 850], [786, 945], [745, 995], [600, 1000], [350, 1002], [120, 1000]]);
    // the folded back leg
    s += L([[110, 960], [122, 870], [185, 800], [275, 790], [345, 835], [370, 900], [358, 945]], WT.bold);
    // head, resting on the paws
    s += S([[462, 815], [478, 762], [488, 720], [492, 665], [506, 656], [545, 683], [578, 716], [630, 708], [682, 716], [715, 683], [754, 656], [768, 665], [772, 720], [782, 762], [794, 830], [780, 895], [725, 948], [630, 968], [535, 948], [478, 892]]);
    s += L([[505, 738], [507, 690], [552, 722]], WT.part) + L([[755, 738], [753, 690], [708, 722]], WT.part);
    for (const x of [565, 695]) s += L([[x - 36, 818], [x - 18, 836], [x, 841], [x + 18, 836], [x + 36, 818]], WT.edge);
    s += S([[612, 866], [630, 860], [648, 866], [640, 880], [630, 887], [620, 880]], WT.bold);
    s += L([[630, 887], [627, 903], [611, 912], [595, 905]], WT.part) + L([[630, 887], [633, 903], [649, 912], [665, 905]], WT.part);
    for (const q of [-1, 1]) for (const [dy, e] of [[-6, -18], [10, 6], [24, 28]]) s += L([[630 + q * 62, 890 + dy * 0.6], [630 + q * 112, 888 + dy], [630 + q * (q < 0 ? 196 : 156), 888 + e]], WT.small);
    for (const [x, h] of [[600, 22], [630, 34], [660, 22]]) s += L([[x, 718], [x + (x - 630) * 0.1, 718 + h]], WT.bold);
    // paws
    for (const x of [568, 692]) {
      s += S([[x - 52, 992], [x - 48, 968], [x - 25, 954], [x, 950], [x + 25, 954], [x + 48, 968], [x + 52, 992], [x + 25, 1003], [x - 25, 1003]], WT.edge);
      for (const d of [-17, 17]) s += L([[x + d, 1001], [x + d * 0.95, 986], [x + d * 0.8, 976]], WT.part);
    }
    // the tail, wrapped round the front
    const tail = [[90, 930], [130, 972], [220, 978], [320, 974], [405, 968], [470, 952]];
    const tp = k.ribbon(tail, [15, 25, 27, 26, 25, 23]), a = tp[0], b = tp[tp.length - 1], mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, r = Math.hypot(a[0] - b[0], a[1] - b[1]) / 2, a0 = Math.atan2(b[1] - my, b[0] - mx);
    const turn = Math.cos(a0 + Math.PI / 2) < 0 ? 1 : -1;
    for (let i = 1; i < 16; i++) tp.push([mx + r * Math.cos(a0 + turn * Math.PI * i / 16), my + r * Math.sin(a0 + turn * Math.PI * i / 16)]);
    s += raw(tp, { w: WT.edge, close: true, fill: "#fff" }) + S([[462, 930], [488, 933], [503, 952], [490, 972], [462, 975]], WT.edge);
    s += raw(k.earc(470, 952.5, 17, 19, -100, 100, 24), { w: WT.fine, c: "#fff" });
    for (const x of [330, 380, 430]) s += L([[x, 949], [x + 9, 971], [x + 2, 996 - (x - 330) * 0.16]], WT.part);
    // on top: a tiny house, a tree, someone small, and the start of a path
    s += P([[326, 583], [326, 545], [372, 545], [372, 579]], WT.part) + P([[318, 547], [349, 518], [380, 547]], WT.part);
    s += P([[362, 529], [362, 513], [372, 513], [372, 539]], WT.small) + P([[343, 581], [343, 561], [356, 561], [356, 580]], WT.small) + P([[331, 553], [339, 553], [339, 561], [331, 561]], WT.fine);
    s += L([[368, 505], [362, 494], [372, 486], [368, 474]], WT.small);
    s += raw([[420, 581], [420, 556]], { w: WT.part }) + S([[408, 557], [403, 540], [413, 527], [428, 527], [437, 542], [431, 558], [420, 561]], WT.part);
    s += C(294, 572, 6, WT.small) + raw([[294, 578], [294, 593]], { w: WT.small }) + raw([[286, 589], [294, 582], [303, 586]], { w: WT.small }) + raw([[288, 603], [294, 593], [300, 601]], { w: WT.small });
    s += k.dotted(cr([[349, 590], [356, 612], [335, 632], [300, 640], [262, 662], [250, 692], [215, 715]], false), 11, 2);
    return s;
  }
};
