/* Cat Mountain (50%): a sleeping cat so big that a village lives on it. Mice do the living;
   empty plots, dotted, are left for whoever draws to build on. */
module.exports = {
  rc: { cat: "K", type: 94, level: 2, title: "Cat Mountain", how: "", inspired: "Learning to Draw: Cat face" },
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
    const L = (p, w = WT.part) => raw(p.length > 2 ? cr(p, false) : p, { w });
    const S = (p, w = WT.edge) => raw(cr(p, true), { w, close: true, fill: "#fff" });
    const P = (p, w = WT.edge) => raw(p, { w, close: true, fill: "#fff" });
    const C = (x, y, r, w = WT.part) => P(k.earc(x, y, r, r, 0, 360, 40), w);
    const house = (x, y, w, h) => P([[x, y], [x, y - h], [x + w, y - h], [x + w, y]], WT.part) + P([[x - 6, y - h], [x + w / 2, y - h - w * 0.5], [x + w + 6, y - h]], WT.part)
      + P([[x + w * 0.36, y], [x + w * 0.36, y - h * 0.55], [x + w * 0.66, y - h * 0.55], [x + w * 0.66, y]], WT.small);
    // a mouse: two round ears, a pear body, a tail
    const mouse = (x, y, q = 1) => L([[x - 9 * q, y - 2], [x - 22 * q, y + 2], [x - 30 * q, y - 8]], WT.small) + S([[x - 11, y], [x - 8, y - 16], [x, y - 22], [x + 8, y - 16], [x + 11, y]], WT.part)
      + C(x - 8, y - 31, 6, WT.small) + C(x + 8, y - 31, 6, WT.small) + C(x, y - 24, 9, WT.part) + k.dot(x - 3, y - 25, 1.6, INK) + k.dot(x + 3, y - 25, 1.6, INK);
    let s = "";

    // the mountain
    s += S([[62, 975], [62, 885], [95, 780], [165, 680], [260, 600], [370, 560], [490, 575], [600, 640], [695, 740], [765, 850], [786, 945], [745, 995], [600, 1000], [350, 1002], [120, 1000]]);
    // its stripes are fields
    for (const [x, y] of [[150, 760], [205, 705], [262, 665]]) s += L([[x, y], [x + 28, y + 16], [x + 34, y + 48]], WT.bold);
    // a railway tunnel through the back leg, with a train coming out
    s += P([[140, 935], [140, 885], ...k.earc(178, 885, 38, 38, 180, 360, 24), [216, 935]], WT.bold);
    s += P([[196, 928], [196, 896], [246, 896], [246, 928]], WT.part) + P([[246, 928], [246, 908], [286, 908], [296, 928]], WT.part) + P([[258, 908], [258, 890], [270, 890], [270, 908]], WT.small);
    for (const x of [208, 234, 260, 284]) s += C(x, 932, 8, WT.part);
    s += C(221, 911, 8, WT.small) + L([[264, 886], [256, 872], [266, 860], [254, 848]], WT.small);
    // head, asleep
    s += S([[462, 815], [478, 762], [488, 720], [492, 660], [508, 648], [548, 682], [580, 714], [630, 706], [680, 714], [712, 682], [752, 648], [770, 660], [772, 720], [782, 762], [794, 830], [780, 895], [725, 948], [630, 968], [535, 948], [478, 892]]);
    s += L([[505, 738], [508, 682], [554, 720]]) + L([[755, 738], [752, 682], [706, 720]]);
    for (const x of [565, 695]) s += L([[x - 36, 818], [x - 18, 836], [x, 841], [x + 18, 836], [x + 36, 818]], WT.edge);
    s += S([[612, 866], [630, 860], [648, 866], [640, 880], [630, 887], [620, 880]], WT.bold) + L([[630, 887], [627, 903], [611, 912], [595, 905]]) + L([[630, 887], [633, 903], [649, 912], [665, 905]]);
    // whiskers are washing lines
    for (const [q, e] of [[-1, 430], [1, 792]]) for (const dy of [0, 26]) s += L([[630 + q * 62, 882 + dy * 0.6], [630 + q * 110, 892 + dy], [e, 878 + dy * 1.4]], WT.small);
    for (const x of [462, 492]) s += P([[x, 890], [x + 18, 892], [x + 16, 912], [x + 2, 910]], WT.small);
    // a mouse on an ear, planting a flag
    s += mouse(510, 646) + L([[526, 640], [526, 570]], WT.part) + P([[526, 570], [566, 582], [526, 594]], WT.part);
    // paws, one with a mouse fishing into a milk pond
    for (const x of [568, 692]) { s += S([[x - 52, 992], [x - 48, 968], [x - 25, 954], [x, 950], [x + 25, 954], [x + 48, 968], [x + 52, 992], [x + 25, 1003], [x - 25, 1003]]);
      for (const d of [-17, 17]) s += L([[x + d, 1001], [x + d * 0.95, 986], [x + d * 0.8, 976]]); }
    s += mouse(372, 958, -1) + L([[380, 938], [430, 905], [436, 968]], WT.small) + P(k.earc(436, 984, 52, 15, 0, 360, 40), WT.part) + L([[420, 984], [430, 978], [444, 984], [452, 978]], WT.small);
    // the village on top, and the road up to it
    s += house(318, 566, 46, 38) + house(392, 562, 34, 54) + C(462, 540, 22) + L([[462, 562], [462, 576]]);
    s += L([[343, 528 - 12], [336, 500], [348, 488], [340, 472]], WT.small);
    s += L([[345, 568], [378, 600], [350, 636], [285, 660], [250, 700], [272, 740], [340, 752], [352, 800], [320, 850], [250, 872]], WT.part);
    s += L([[370, 568], [402, 604], [374, 648], [308, 676], [278, 704], [292, 724], [362, 734], [380, 800], [346, 866], [258, 892]], WT.part);
    s += mouse(300, 730);
    // empty plots, for whoever draws to build on
    for (const [x, y] of [[120, 830], [398, 690], [430, 800]]) s += k.dotted([[x, y], [x, y - 40], [x + 56, y - 40], [x + 56, y], [x, y]], 9, 1.8);
    // sky: a yarn-ball sun and a bird or two begun
    s += C(130, 300, 52, WT.bold);
    for (const a of [-30, 20, 70]) s += L([[130 - 48 * Math.cos(a * Math.PI / 180), 300 - 48 * Math.sin(a * Math.PI / 180)], [130, 300 + a / 3], [130 + 48 * Math.cos(a * Math.PI / 180), 300 + 48 * Math.sin(a * Math.PI / 180)]], WT.small);
    s += L([[178, 322], [230, 352], [262, 330], [300, 366]], WT.small);
    s += L([[560, 330], [578, 316], [592, 332], [606, 316], [624, 330]], WT.part);
    return s;
  }
};
