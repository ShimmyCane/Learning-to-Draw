/* What Did the Wind Take? */
module.exports = {
  rc: { cat: "K", type: 94, level: 2, title: "What Did the Wind Take?", how: "", inspired: "Felix Continents" },
  draw(k) {
    const { WT, INK, PREV } = k;
    // smooth curve through the points (closed or open)
    const sm = (p, closed, n = 10) => { const N = p.length, out = [], g = i => closed ? p[(i + N) % N] : p[Math.max(0, Math.min(N - 1, i))];
      for (let i = 0; i < (closed ? N : N - 1); i++) { const a = g(i - 1), b = g(i), c = g(i + 1), d = g(i + 2);
        for (let j = 0; j < n; j++) { const t = j / n, t2 = t * t, t3 = t2 * t;
          out.push([0, 1].map(q => 0.5 * (2 * b[q] + (c[q] - a[q]) * t + (2 * a[q] - 5 * b[q] + 4 * c[q] - d[q]) * t2 + (3 * b[q] - a[q] - 3 * c[q] + d[q]) * t3))); } }
      if (!closed) out.push(p[N - 1]);
      return out; };
    const o_ = (w, o) => Object.assign({ w: WT[w], soft: false }, o);
    const P = (p, w = "part", o) => k.solid(p, o_(w, o));
    const B = (p, w = "part", o) => k.solid(sm(p, true), o_(w, o));
    const L = (p, w = "part", o) => k.line(p, o_(w, o));
    const C = (p, w = "part", o) => k.line(sm(p, false), o_(w, o));
    const E = (x, y, rx, ry, w = "part", o) => k.solid(k.earc(x, y, rx, ry, 0, 360, 48), o_(w, o));
    const dot = (x, y, r = 3, c = INK) => k.dot(x, y, r, c);
    const faint = (p, closed) => k.line(sm(closed ? p.concat([p[0]]) : p, false), { w: WT.small, c: PREV, dash: "7 9", soft: false });
    const dots = (p, step = 16, r = 1.8) => k.dotted(sm(p, false), step, r);
    // place local points: scale, turn (degrees), mirror
    const at = (x, y, q = 1, a = 0, m = 1) => { const c = Math.cos(a * Math.PI / 180), n = Math.sin(a * Math.PI / 180); return p => p.map(([u, v]) => [x + (u * m * c - v * n) * q, y + (u * m * n + v * c) * q]); };
    // a tapered round-ended tube along a smooth path
    const tube = (p, ws, w = "part", o) => { const q = sm(p, false, 14), n = q.length, A = [], Z = [];
      for (let i = 0; i < n; i++) { const a = q[Math.max(0, i - 1)], b = q[Math.min(n - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, nx = -(b[1] - a[1]) / l, ny = (b[0] - a[0]) / l;
        const t = i / (n - 1) * (ws.length - 1), j = Math.min(ws.length - 2, Math.floor(t)), h = ws[j] + (ws[j + 1] - ws[j]) * (t - j);
        A.push([q[i][0] + nx * h, q[i][1] + ny * h]); Z.push([q[i][0] - nx * h, q[i][1] - ny * h]); }
      const cap = (c, from, h) => { const out = []; for (let i = 1; i < 10; i++) { const a = from - Math.PI * i / 10; out.push([c[0] + h * Math.cos(a), c[1] + h * Math.sin(a)]); } return out; };
      const a1 = Math.atan2(A[n - 1][1] - q[n - 1][1], A[n - 1][0] - q[n - 1][0]), a0 = Math.atan2(Z[0][1] - q[0][1], Z[0][0] - q[0][0]);
      return k.solid(A.concat(cap(q[n - 1], a1, ws[ws.length - 1]), Z.reverse(), cap(q[0], a0, ws[0])), o_(w, o)); };
    // several tubes joined into one shape, with no lines where they meet
    const union = (list, w = "bold") => list.map(([p, ws]) => tube(p, ws, w)).join("") + list.map(([p, ws]) => tube(p, ws.map(h => Math.max(0.3, h - WT[w] * 0.55)), w, { w: 0 })).join("");
    // a leaf from base (x,y) pointing at angle a (degrees)
    const leaf = (x, y, len, a, w = "small", vein = true) => { const T = at(x, y, len / 30, a); return B(T([[0, 0], [8, -8], [19, -8], [31, 0], [20, 7], [9, 8]]), w) + (vein ? C(T([[1, 0], [12, -1], [24, 0]]), "fine") : ""); };
    let s = "";
    // a band of wind: two long lines and a curl at the end
    const curlEnd = (x, y, r, m) => { const p = []; for (let i = 0; i <= 24; i++) { const a = 1.57 - i / 24 * 5.2, q = r * (1 - i / 36); p.push([x + q * Math.cos(a), y - r + q * Math.sin(a)]); } return p; };
    const gust = (pts, r = 24, w = "small") => { const e = pts[pts.length - 1]; return C(pts, w) + k.line(curlEnd(e[0], e[1], r), o_(w)); };
    s += gust([[292, 352], [360, 318], [440, 322], [530, 355], [620, 348], [700, 292], [756, 282]], 26, "part");
    s += gust([[292, 366], [350, 390], [440, 400], [540, 436], [650, 442], [762, 408]], 22, "part");
    s += gust([[288, 380], [318, 444], [388, 506], [480, 520], [580, 560], [680, 582], [752, 556]], 24, "part");
    s += C([[330, 338], [420, 345], [500, 370]], "fine") + C([[332, 376], [430, 386], [500, 408]], "fine") + C([[330, 440], [390, 486], [460, 500]], "fine") + C([[560, 522], [640, 548], [700, 550]], "fine");

    // the Wind: a face in profile inside rolling cloud curls, cheeks full, lips pursed
    const lobes = (pts, b) => { const o = []; for (let i = 0; i < pts.length - 1; i++) { const [x0, y0] = pts[i], [x1, y1] = pts[i + 1], dx = x1 - x0, dy = y1 - y0; for (let j = 0; j < 12; j++) { const t = j / 12, h = Math.sin(Math.PI * t) * b; o.push([x0 + dx * t + dy * h, y0 + dy * t - dx * h]); } } o.push(pts[pts.length - 1]); return o; };
    s += k.solid(lobes([[232, 268], [190, 226], [128, 222], [98, 250], [76, 296], [82, 350], [74, 398], [102, 444], [142, 448], [190, 468], [232, 438]], -0.4).concat(sm([[232, 438], [250, 420], [268, 404], [264, 392], [284, 386], [290, 372], [272, 366], [290, 354], [284, 340], [264, 338], [272, 322], [292, 312], [290, 302], [268, 290], [256, 272], [232, 268]], false)), o_("edge"));
    // swirls of cloud hair streaming back from the brow
    for (const [p] of [[[[226, 274], [190, 252], [142, 252], [112, 276], [110, 304], [130, 314], [142, 300], [132, 290]]], [[[196, 290], [160, 290], [110, 320], [88, 358], [96, 388], [118, 390], [122, 372]]], [[[168, 342], [132, 372], [122, 414], [138, 432], [158, 424], [156, 408]]]]) s += C(p, "part");
    s += C([[206, 300], [232, 292], [262, 306]], "bold") + C([[222, 320], [238, 328], [256, 320]], "part") + C([[228, 325], [224, 333]], "fine") + C([[240, 329], [240, 338]], "fine") + C([[251, 324], [256, 332]], "fine");
    s += C([[180, 366], [190, 340], [222, 336], [250, 354], [256, 384], [236, 410], [206, 414]], "part") + C([[266, 366], [258, 374], [262, 386]], "small") + C([[270, 338], [262, 334], [260, 326]], "fine") + C([[198, 384], [208, 394]], "fine") + C([[210, 378], [220, 388]], "fine");

    // blowing lips
    s += B([[262, 350], [278, 348], [294, 356], [296, 368], [286, 378], [268, 380], [260, 366]], "bold") + E(284, 364, 6, 9, "small");

    // ---- what is flying ----
    // a felt hat tumbling
    { const T = at(478, 258, 1.05, -22);
      s += B(T([[-66, 12], [-40, 0], [0, -4], [40, 0], [68, 10], [48, 24], [0, 28], [-48, 24]]), "edge");
      s += B(T([[-34, 10], [-36, -20], [-28, -44], [-10, -48], [0, -40], [12, -49], [30, -43], [36, -18], [34, 10], [0, 18]]), "bold");
      s += C(T([[-35, -6], [0, 2], [35, -5]]), "part") + C(T([[-35, 4], [0, 12], [34, 5]]), "small") + C(T([[-12, -42], [0, -32], [12, -43]]), "small"); }
    // an umbrella blown inside out
    { const T = at(668, 372, 1.05, 16);
      s += tube(T([[0, 0], [-4, 46], [-8, 88], [-16, 104], [-30, 104], [-34, 90]]), [3.4, 3.4], "part");
      s += B(T([[0, 6], [-30, 0], [-58, -22], [-84, -60], [-62, -52], [-46, -36], [-30, -56], [-10, -34], [4, -58], [18, -34], [36, -56], [50, -34], [66, -50], [88, -62], [62, -18], [32, 2]]), "bold");
      for (const tip of [[-84, -60], [-30, -56], [4, -58], [36, -56], [88, -62]]) s += C(T([[0, 6], [tip[0] * 0.55, tip[1] * 0.45 - 2], tip]), "small");
      s += tube(T([[0, 6], [2, -22]]), [2.4, 1.6], "small"); }
    // a shirt, sleeves flailing
    { const T = at(438, 476, 1.08, 12);
      s += B(T([[-18, -44], [-40, -40], [-62, -52], [-82, -34], [-86, -20], [-70, -12], [-56, -26], [-36, -16], [-40, 16], [-34, 46], [-10, 40], [10, 52], [34, 44], [30, 10], [34, -14], [54, -10], [70, 10], [86, 0], [74, -26], [44, -42], [18, -44], [0, -36]]), "bold");
      s += C(T([[-18, -43], [-8, -26], [0, -34]]), "small") + C(T([[18, -43], [9, -26], [0, -34]]), "small") + C(T([[0, -34], [-3, 4], [2, 44]]), "small");
      for (const v of [-16, 4, 24]) s += E(...T([[5, v]])[0], 3, 3, "fine");
      s += C(T([[-78, -40], [-66, -20]]), "fine") + C(T([[66, -24], [78, 4]]), "fine") + C(T([[-28, 8], [-20, 20], [-24, 36]]), "fine"); }
    // a long striped sock
    { const T = at(602, 544, 1.0, -68);
      s += B(T([[-16, -48], [0, -52], [16, -48], [14, -16], [14, 8], [30, 20], [46, 28], [46, 44], [30, 50], [8, 42], [-12, 28], [-16, 10], [-15, -20]]), "bold");
      s += C(T([[-15, -38], [0, -35], [15, -38]]), "small") + C(T([[-15, -28], [0, -25], [15, -28]]), "small") + C(T([[-16, 6], [-4, 12], [-2, 28]]), "small") + C(T([[34, 22], [28, 34], [32, 49]]), "small"); }
    for (const [x, y, a, l] of [[356, 250, -30, 30], [590, 236, 20, 26], [330, 500, 25, 30], [520, 416, -40, 26], [752, 476, 35, 28], [386, 590, -15, 24], [112, 502, 30, 28], [200, 548, -20, 24], [772, 210, 150, 26]]) s += leaf(x, y, l, a);
    // room in the sky for the things that have gone
    for (const [x, y, q] of [[560, 300, 0.9], [232, 560, 1.1], [680, 626, 1]]) for (const [a, b, c, d] of [[-62, -18, -46, -22], [-66, 0, -48, -2], [-60, 18, -46, 14]]) s += C([[x + a * q, y + b * q], [x + (a + c) / 2 * q, y + (b + d) / 2 * q - 2], [x + c * q, y + d * q]], "small");

    s += faint([[206, 588], [232, 572], [262, 574]]) + faint([[206, 588], [214, 612], [236, 618]]);
    s += faint([[656, 636], [690, 604], [724, 628]], false);
    // ---- the hill and the washing line ----
    const ground = [[52, 930], [130, 898], [230, 888], [360, 918], [500, 930], [640, 906], [798, 914]];
    const post = (x, y0, y1, lean) => tube([[x, y0], [x + lean * 0.35, (y0 + y1) / 2], [x + lean, y1]], [9, 8, 7], "bold") + C([[x + 2, y0 - 30], [x + lean * 0.4, y0 - 90]], "fine") + E(x + lean, y1 - 8, 8, 4, "small");
    s += post(318, 918, 694, 26) + post(740, 908, 678, 22);
    const rope = [[344, 702], [440, 728], [540, 732], [640, 712], [762, 686]];
    s += C(rope, "part");
    const peg = (x, y, a = 0) => { const T = at(x, y, 1, a); return B(T([[-5, -14], [5, -14], [6, 2], [3, 16], [-3, 16], [-6, 2]]), "part") + L(T([[0, -2], [0, 14]]), "fine") + L(T([[-6, -3], [6, -3]]), "small"); };
    // trousers flying sideways from the line
    s += B([[378, 714], [426, 722], [450, 736], [488, 726], [532, 744], [566, 728], [574, 752], [538, 772], [496, 762], [466, 766], [504, 784], [530, 808], [556, 798], [562, 826], [524, 838], [486, 812], [440, 796], [398, 764]], "bold");
    s += C([[382, 726], [428, 734], [446, 746]], "small") + C([[448, 748], [466, 766]], "small") + C([[414, 734], [424, 756], [444, 768]], "fine") + C([[486, 732], [520, 754], [556, 748]], "fine") + C([[478, 784], [508, 808], [534, 824]], "fine") + C([[556, 732], [562, 758]], "small") + C([[542, 802], [548, 830]], "small");
    s += peg(388, 714, -8) + peg(422, 722, 6);
    // empty pegs: what hung here?
    for (const [x, y, a] of [[596, 724, -24], [626, 718, 20], [694, 701, -30]]) s += peg(x, y, a);
    s += dots([[598, 744], [630, 748], [668, 736]], 13) ;
    // a cat flattened against the far post, holding tight
    { const T = at(742, 800, 1);
      s += tube(T([[4, 34], [22, 44], [32, 34], [40, 12], [46, -6]]), [6, 5.5, 5, 4.5, 3], "part");
      s += B(T([[-12, -30], [6, -32], [20, -12], [22, 14], [14, 36], [-6, 40], [-12, 20], [-14, -6]]), "bold");
      s += B(T([[-24, -48], [-22, -68], [-11, -56], [2, -57], [14, -68], [15, -46], [8, -32], [-6, -27], [-19, -34]]), "bold");
      for (const u of [-11, 4]) s += E(...T([[u, -46]])[0], 4.6, 5.6, "small") + dot(...T([[u + 1.4, -46]])[0], 2.6);
      s += B(T([[-6, -39], [-1, -39], [-3, -35]]), "small", { fill: INK }) + C(T([[-8, -32], [-3, -34], [2, -31]]), "fine");
      for (const [a, b] of [[[-10, -38], [-28, -40]], [[-10, -35], [-27, -31]], [[5, -38], [23, -42]], [[5, -35], [22, -32]]]) s += C(T([a, b]), "fine");
      for (const v of [-14, 16]) s += tube(T([[4, v], [-8, v + 2], [-20, v - 2]]), [6, 5, 5.5], "part") + L(T([[-24, v - 4], [-19, v - 3]]), "fine") + L(T([[-25, v], [-20, v]]), "fine");
      for (const v of [-6, 6, 18]) s += C(T([[20, v - 4], [13, v], [8, v]]), "fine"); }

    // the child leaning into the wind, gripping the near post
    s += C(ground, "edge");
    { const leg = (p) => tube(p, [13, 10, 8], "bold");
      const boot = (x, y) => B([[x - 12, y - 12], [x + 4, y - 14], [x + 8, y - 4], [x + 24, y], [x + 24, y + 9], [x - 12, y + 9]], "bold");
      s += leg([[222, 822], [236, 854], [264, 884]]) + boot(264, 884);
      s += leg([[206, 822], [186, 852], [160, 882]]) + boot(160, 882);
      // far arm
      s += tube([[210, 752], [252, 764], [316, 752]], [10, 8, 6.5], "part");
      // coat whipping out behind (to the right)
      s += B([[190, 738], [214, 734], [230, 758], [246, 794], [282, 806], [308, 830], [288, 830], [296, 848], [262, 836], [236, 838], [204, 832], [184, 828], [190, 794], [182, 760]], "edge");
      s += C([[212, 742], [212, 786], [226, 832]], "small") + C([[236, 796], [262, 812], [292, 820]], "fine") + C([[228, 814], [246, 828], [270, 830]], "fine");
      for (const v of [760, 782, 804]) s += E(204 + (v - 760) * 0.12, v, 3.5, 3.5, "fine");
      // near arm
      s += tube([[196, 752], [236, 786], [316, 776]], [11, 9, 7], "bold");
      for (const [x, y] of [[323, 752], [324, 777]]) s += B([[x - 10, y - 8], [x + 3, y - 10], [x + 10, y - 2], [x + 8, y + 8], [x - 6, y + 9], [x - 11, y + 2]], "part") + C([[x - 2, y - 1], [x + 9, y + 1]], "fine") + C([[x - 3, y + 4], [x + 7, y + 6]], "fine");
      // long hair streaming
      s += B([[190, 676], [222, 664], [250, 674], [282, 664], [318, 672], [344, 658], [330, 680], [302, 688], [324, 696], [352, 690], [330, 708], [294, 704], [276, 710], [292, 722], [262, 722], [232, 708], [208, 714]], "bold");
      // head in three-quarter view, chin tucked
      s += B([[168, 690], [182, 672], [204, 668], [222, 680], [226, 702], [216, 724], [198, 734], [178, 728], [168, 712], [166, 700]], "edge");
      s += B([[166, 694], [172, 670], [194, 658], [220, 662], [236, 678], [228, 702], [214, 688], [202, 680], [184, 682]], "bold");
      s += C([[222, 672], [262, 684], [300, 678]], "fine") + C([[228, 694], [262, 696], [292, 712]], "fine");
      for (const x of [181, 204]) s += E(x, 697, 5.4, 6.2, "small") + dot(x + 1.6, 698, 3) + dot(x + 2.6, 696.5, 1, "#fff");
      s += C([[173, 688], [181, 684], [189, 688]], "small") + C([[197, 687], [205, 683], [213, 689]], "small") + C([[191, 702], [188, 711], [194, 712]], "fine") + B([[182, 718], [193, 719], [204, 716], [200, 724], [192, 727], [185, 724]], "small") + C([[170, 710], [176, 712]], "fine") + C([[208, 710], [214, 708]], "fine"); }
    for (const [x, y, q] of [[78, 926, 1.1], [112, 958, 1], [206, 922, 0.9], [300, 966, 1.1], [396, 950, 1], [455, 984, 1.2], [566, 950, 1], [634, 988, 1.1], [704, 942, 1], [750, 966, 1], [180, 996, 1]]) for (const [dx, h] of [[-8, 16], [0, 24], [8, 18]]) s += C([[x + dx * q, y], [x + (dx + 8) * q, y - h * q * 0.7], [x + (dx + 22) * q, y - h * q]], "fine");
    s += leaf(352, 902, 24, -20) + leaf(690, 884, 26, 30);
    return s;
  }
};
