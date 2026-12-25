module.exports = {
  rc: { cat: "K", type: 94, level: 2, title: "The Shadow", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const { line, solid, ribbon, earc, circ, smooth, gearPts, heartPts, dot, dotted, INK, PREV, WT } = k;
    let s = "";
    const hard = w => ({ w, soft: false });
    const fine = (p, o = {}) => line(p, Object.assign({ w: WT.fine }, o));
    const pt = (p, w = WT.part) => solid(p, { w });
    // lines at an angle, clipped to a polygon
    const hatch = (poly, ang, gap, o = {}) => {
      const c = Math.cos(ang * Math.PI / 180), sn = Math.sin(ang * Math.PI / 180);
      const R = poly.map(([x, y]) => [x * c + y * sn, -x * sn + y * c]);
      const ys = R.map(p => p[1]); let out = "";
      for (let v = Math.min(...ys) + gap / 2; v < Math.max(...ys); v += gap) {
        const xs = [];
        R.forEach((a, i) => { const b = R[(i + 1) % R.length]; if ((a[1] > v) !== (b[1] > v)) xs.push(a[0] + (b[0] - a[0]) * (v - a[1]) / (b[1] - a[1])); });
        xs.sort((a, b) => a - b);
        for (let i = 0; i + 1 < xs.length; i += 2) if (xs[i + 1] - xs[i] > 5)
          out += fine([[xs[i] + 2, v], [xs[i + 1] - 2, v]].map(([u, w]) => [u * c - w * sn, u * sn + w * c]), Object.assign({ soft: false }, o));
      }
      return out;
    };
    const clear = (p, o) => line(p, Object.assign({ close: true }, o));

    // ---- the wall: a few stones, and the foot of it ----
    const stone = (x, y, w = 58) => fine([[x + 3, y], [x + w - 4, y + 1], [x + w, y + 5], [x + w - 1, y + 22], [x + w - 5, y + 26], [x + 4, y + 25], [x, y + 21], [x + 1, y + 4]], { close: true, c: PREV });
    [[58, 470], [120, 470], [58, 500], [182, 500], [60, 800], [60, 830], [122, 830], [736, 215], [700, 245], [762, 245, 36], [736, 275], [330, 800], [300, 830], [362, 830], [355, 212], [325, 242]].forEach(a => s += stone(...a));
    s += line([[50, 880], [800, 880]], hard(WT.bold)) + fine([[50, 866], [800, 866]], { soft: false });
    // floorboards running toward the back
    [878, 912, 955, 1005].forEach((y, i) => { if (i) s += fine([[50, y], [800, y]], { c: PREV, soft: false }); });
    for (let x = -40; x <= 900; x += 118) {
      const top = 425 + (x - 425) * 0.8, bot = 425 + (x - 425) * 1.05;
      const P = t => [top + (bot - top) * t, 880 + 140 * t];
      let a = 0, b = 1; while (P(a)[0] < 52 || P(a)[0] > 798) { a += 0.05; if (a > 1) return s; } while (P(b)[0] < 52 || P(b)[0] > 798) b -= 0.05;
      if (b > a) s += fine([P(a), P(b)], { c: PREV, soft: false });
    }

    // ---- four ways to make dark, hung on the wall; the last is for a new one ----
    [0, 1, 2, 3].forEach(i => {
      const x = 58 + i * 74, y = 228;
      s += fine([[x + 8, y], [x + 31, y - 20], [x + 54, y]], { soft: false }) + dot(x + 31, y - 21, 3, INK);
      s += line([[x, y], [x + 62, y], [x + 62, y + 70], [x, y + 70]], { w: WT.bold, close: true, fill: "#fff", soft: false });
      s += line([[x + 6, y + 6], [x + 56, y + 6], [x + 56, y + 64], [x + 6, y + 64]], { w: WT.small, close: true, soft: false });
      const box = [[x + 7, y + 7], [x + 55, y + 7], [x + 55, y + 63], [x + 7, y + 63]];
      if (i === 0) s += hatch(box, -50, 6);
      if (i === 1) s += hatch(box, -45, 7) + hatch(box, 45, 7);
      if (i === 2) for (let r = 0; r < 5; r++) for (let c = 0; c < 4; c++) s += fine(circ(x + 14 + c * 11.5 + (r % 2) * 3, y + 15 + r * 10, 5), { close: true });
    });

    // numbers: which pattern goes where
    const DIG = { 1: [[-4, -5], [1, -9], [1, 9]], 2: [[-5, -5], [-1, -9], [4, -7], [4, -2], [-5, 9], [6, 9]], 3: [[-5, -8], [4, -9], [5, -4], [-1, -1], [5, 2], [4, 8], [-5, 8]], 4: [[3, 9], [3, -9], [-6, 4], [7, 4]] };
    const num = (x, y, n) => solid(circ(x, y, 14), { w: WT.part }) + line(DIG[n].map(([u, v]) => [x + u, y + v]), { w: WT.bold, soft: false });
    [0, 1, 2, 3].forEach(i => s += num(89 + i * 74, 320, i + 1));

    // a gear clock, ticking
    s += line([[116, 530], [116, 500]], hard(WT.part)) + dot(116, 498, 3.5, INK);
    s += solid(gearPts(116, 568, 36, 14), { w: WT.bold, soft: false }) + solid(circ(116, 568, 28), { w: WT.part });
    for (let a = 0; a < 360; a += 30) s += fine([[116 + 22 * Math.cos(a * Math.PI / 180), 568 + 22 * Math.sin(a * Math.PI / 180)], [116 + 27 * Math.cos(a * Math.PI / 180), 568 + 27 * Math.sin(a * Math.PI / 180)]], { soft: false });
    s += line([[116, 550], [116, 568], [129, 575]], hard(WT.bold)) + dot(116, 568, 4, INK);
    s += line([[106, 611], [103, 632]], hard(WT.small)) + solid(circ(102, 640, 8), { w: WT.part }) + line([[127, 611], [129, 622]], hard(WT.small)) + solid(circ(130, 629, 7), { w: WT.part });

    // ---- the floor shadow joins the champion to the giant ----
    const floorSh = [[150, 968], [235, 975], [330, 945], [430, 905], [520, 881], [390, 881], [300, 915], [215, 948], [160, 955]];
    s += clear(floorSh, { w: WT.part }) + hatch(floorSh, -35, 6);

    // ---- the giant: one smooth silhouette, bowing a little ----
    // the giant wears the champion's own helmet and plume: it is the champion's shadow
    s += solid([[540, 250], [556, 216], [594, 198], [638, 204], [676, 228], [702, 268], [704, 292], [682, 272], [678, 308], [654, 280], [648, 306], [622, 270], [590, 256]], { w: WT.edge });
    s += fine(smooth([[566, 232], [606, 218], [650, 232], [686, 264]])) + fine(smooth([[592, 246], [626, 246], [658, 268]]));
    const giant = [[462, 436], [438, 430], [426, 414], [428, 398], [406, 388], [422, 372], [424, 346], [398, 342], [420, 328], [430, 290], [456, 260], [496, 242], [546, 238], [592, 254], [622, 286], [634, 324], [636, 338], [654, 350], [628, 352], [626, 390],
      [662, 402], [708, 432], [744, 478], [766, 535], [772, 600], [764, 660], [742, 708], [712, 736], [700, 770], [694, 815], [698, 840], [716, 852], [728, 866], [726, 880],
      [690, 881], [640, 881], [590, 880], [584, 868], [592, 852], [604, 832], [597, 790], [584, 752], [556, 744], [530, 752], [522, 790], [516, 830], [520, 855], [526, 868], [522, 880],
      [480, 881], [420, 881], [386, 879], [382, 866], [394, 852], [426, 842], [446, 828], [448, 790], [440, 740], [420, 690], [405, 630], [406, 565], [420, 505], [440, 462]];
    s += solid(giant, { w: WT.edge });
    s += line(smooth([[420, 336], [470, 322], [530, 320], [590, 328], [646, 345]]), { w: WT.bold }) + line(smooth([[524, 240], [520, 280], [520, 320]]), { w: WT.part });
    [[442, 324], [624, 332]].forEach(([x, y]) => s += solid(circ(x, y, 5), { w: WT.part }));
    // the arm behind the back
    s += solid([[668, 455], [706, 470], [744, 522], [782, 588], [788, 622], [772, 648], [736, 668], [700, 676], [690, 660], [712, 640], [742, 622], [732, 596], [698, 552], [668, 515]], { w: WT.bold });
    s += solid([[702, 676], [690, 690], [668, 692], [660, 682], [670, 676], [658, 668], [664, 660], [678, 662], [674, 652], [690, 648], [700, 658]], { w: WT.bold });

    // the tone has been started from the feet: the child carries it up
    const legs = [[446, 812], [462, 786], [474, 806], [488, 778], [500, 800], [520, 790], [516, 830], [522, 878], [386, 878], [384, 866], [394, 853], [446, 830]];
    const legs2 = [[598, 800], [614, 784], [628, 806], [648, 778], [664, 802], [697, 790], [694, 815], [698, 840], [716, 853], [727, 866], [724, 878], [587, 878], [586, 866], [604, 832]];
    [legs, legs2].forEach(p => { s += hatch(p, -50, 7); });
    // three borders cut the shadow into jobs, climbing from the feet
    const g = { w: WT.part, c: PREV, dash: "7 8" };
    s += line(smooth([[408, 622], [480, 642], [560, 632], [640, 646], [708, 628], [770, 606]]), g);
    s += line(smooth([[440, 760], [500, 744], [560, 750], [630, 742], [703, 758]]), g);
    s += line(smooth([[424, 438], [500, 462], [590, 452], [668, 455]]), g);
    // 2: criss-cross, begun solid, then only dashes to trace, then nothing
    const two = [[424, 690], [446, 668], [480, 684], [506, 716], [504, 741], [442, 753]];
    s += hatch(two, -45, 9) + hatch(two, 45, 9);
    const dash = (a, b) => line([a, b], { w: WT.small, c: PREV, dash: "4 7", soft: false });
    for (let i = 0; i < 5; i++) { const x = 484 + i * 26; s += dash([x, 736], [x + 42, 694]) + dash([x + 4, 694], [x + 46, 736]); }
    // 3: circles, three drawn, more dotted
    [450, 476, 502].forEach(x => s += fine(circ(x, 600, 11), { close: true }));
    [[528, 600], [554, 600], [580, 600], [463, 576], [489, 576], [515, 576], [541, 576]].forEach(([x, y]) => s += dotted(circ(x, y, 11), 7, 1.3));
    // 1: the lines carry on up the legs as dashes
    [[428, 800, 458, 768], [448, 802, 494, 764], [478, 796, 516, 766], [614, 790, 638, 766], [634, 796, 670, 766], [664, 794, 692, 768]].forEach(([a, b, c, d]) => s += dash([a, b], [c, d]));
    // 4: the plume and helmet, for a pattern of your own
    s += num(487, 812, 1) + num(640, 692, 2) + num(575, 545, 3) + num(575, 282, 4);

    // eyes, looking kindly down
    [[444, 362, 12], [488, 358, 14]].forEach(([x, y, r]) => { s += solid(earc(x, y, r * 0.85, r, 0, 360), { w: WT.part }) + dot(x - 4, y + 5, r * 0.42, INK) + `<circle cx="${x - 6}" cy="${y + 3}" r="2" fill="#fff"/>`; });
    s += fine([[432, 344], [443, 340], [455, 343]]) + fine([[476, 339], [490, 334], [504, 339]]);
    s += line(smooth([[438, 402], [456, 410], [476, 402]]), { w: WT.part });

    // the flower, then the hand that holds it
    s += line(smooth([[318, 582], [310, 540], [296, 505], [292, 470]]), { w: WT.bold });
    s += pt(smooth([[303, 521], [325, 500], [352, 498], [336, 520], [303, 521]])) + fine([[308, 519], [340, 505]]);
    for (let a = -90; a < 270; a += 60) {
      const r = a * Math.PI / 180, q = (d, w) => [292 + Math.cos(r) * d - Math.sin(r) * w, 452 + Math.sin(r) * d + Math.cos(r) * w];
      s += solid([q(10, -6), q(26, -17), q(44, -13), q(49, 0), q(44, 13), q(26, 17), q(10, 6)], { w: WT.bold });
      s += fine([q(16, 0), q(33, 0)], { soft: false });
    }
    s += solid(circ(292, 452, 14), { w: WT.bold }) + [[-5, -3], [4, -5], [0, 3], [-6, 6], [7, 4]].map(([x, y]) => dot(292 + x, 452 + y, 1.8, INK)).join("");
    // outstretched arm with a cuff and a mitt
    s += solid([[462, 458], [476, 456], [488, 490], [480, 525], [448, 556], [405, 578], [360, 588], [340, 592], [334, 556], [354, 548], [392, 538], [424, 516], [442, 484]], { w: WT.edge });
    s += line([[360, 546], [366, 586]], { w: WT.part });
    s += solid([[338, 554], [322, 540], [306, 542], [298, 556], [300, 576], [308, 594], [326, 602], [342, 592]], { w: WT.edge });
    s += solid([[322, 556], [306, 552], [296, 560], [300, 568], [314, 568], [324, 566]], { w: WT.part });
    s += fine([[301, 580], [316, 578], [324, 582]]) + fine([[305, 590], [318, 589], [326, 592]]);

    // ---- the champion, small, lantern up ----
    // cloak
    s += solid([[150, 808], [126, 830], [100, 876], [72, 915], [62, 938], [88, 932], [100, 950], [122, 934], [146, 946], [160, 900], [178, 815]], { w: WT.bold });
    s += fine([[140, 840], [112, 900], [102, 940]]) + fine([[152, 860], [138, 935]]);
    // back arm, fist on hip
    s += solid(ribbon([[148, 822], [120, 850], [146, 876]], [11, 9, 7]), { w: WT.part }) + solid(circ(150, 878, 9), { w: WT.part });
    // legs and boots
    s += solid([[142, 888], [166, 888], [162, 920], [160, 952], [142, 952], [140, 920]], { w: WT.bold });
    s += solid([[168, 888], [194, 886], [200, 915], [208, 948], [188, 954], [176, 922]], { w: WT.bold });
    s += solid([[140, 942], [162, 942], [164, 954], [180, 960], [182, 972], [138, 972]], { w: WT.bold }) + solid([[186, 944], [208, 940], [214, 952], [232, 958], [234, 970], [190, 972]], { w: WT.bold });
    s += fine([[140, 962], [180, 964]]) + fine([[189, 962], [232, 964]]);
    // tunic, belt, heart gear
    s += solid([[146, 806], [190, 806], [198, 840], [196, 862], [208, 896], [182, 902], [158, 897], [130, 902], [142, 862], [140, 836]], { w: WT.edge });
    s += line([[141, 862], [197, 860]], { w: WT.part }) + line([[140, 873], [199, 871]], { w: WT.part }) + solid([[163, 859], [176, 859], [176, 875], [163, 875]], { w: WT.small, soft: false });
    s += fine([[158, 878], [155, 896]]) + fine([[182, 877], [186, 896]]);
    s += line(gearPts(169, 836, 14, 10), { w: WT.small, close: true, soft: false }) + line(heartPts(169, 836, 8), { w: WT.small, close: true });
    // head: face turned to the lantern and the giant
    s += solid([[138, 745], [150, 726], [190, 728], [208, 752], [210, 766], [219, 775], [209, 781], [206, 797], [190, 810], [162, 812], [142, 798], [134, 772]], { w: WT.edge });
    s += solid(earc(148, 778, 8, 11, 0, 360), { w: WT.part }) + fine(earc(149, 778, 4, 6, 70, 290));
    s += solid(earc(192, 764, 6, 8, 0, 360), { w: WT.small }) + dot(194, 761, 4, INK) + fine([[182, 751], [192, 747], [202, 752]]);
    s += solid(earc(197, 794, 5, 7, 0, 360), { w: WT.small });
    s += fine([[172, 786], [177, 788]]) + fine([[178, 783], [183, 785]]);
    // helmet and plume
    s += solid([[156, 712], [146, 690], [126, 682], [104, 690], [90, 712], [104, 705], [106, 720], [122, 710], [126, 728], [146, 716]], { w: WT.part });
    s += fine([[152, 708], [128, 695], [104, 700]]);
    s += solid([[131, 752], [134, 726], [150, 708], [172, 702], [196, 710], [210, 728], [214, 744], [190, 742], [160, 746]], { w: WT.edge });
    s += line([[132, 752], [160, 746], [190, 742], [218, 745]], { w: WT.bold }) + fine([[172, 704], [172, 744]]);
    [146, 196].forEach(x => s += dot(x, 737, 2.5, INK));
    // raised arm, hand, lantern
    s += solid(ribbon([[180, 825], [236, 790], [293, 699]], [13, 10, 8]), { w: WT.bold });
    s += line([[262, 737], [278, 747]], { w: WT.part });
    s += line(earc(304, 709, 13, 15, 180, 360), { w: WT.bold }) + line([[291, 709], [291, 716]], { w: WT.bold }) + line([[317, 709], [317, 716]], { w: WT.bold });
    s += solid([[278, 730], [291, 716], [317, 716], [330, 730]], { w: WT.bold });
    s += solid([[282, 730], [326, 730], [322, 782], [286, 782]], { w: WT.bold });
    s += line([[296, 730], [298, 782]], hard(WT.small)) + line([[312, 730], [310, 782]], hard(WT.small));
    s += solid([[304, 746], [311, 760], [309, 770], [299, 770], [297, 761]], { w: WT.part }) + solid([[278, 782], [330, 782], [324, 793], [284, 793]], { w: WT.bold });
    s += solid(smooth([[291, 691], [303, 687], [314, 691], [315, 700], [306, 704], [292, 703], [288, 697], [291, 691]]), { w: WT.bold }) + fine([[302, 694], [301, 703]], { soft: false }) + fine([[308, 693], [308, 702]], { soft: false });
    // glow
    [[336, 728, 356, 718], [340, 756, 364, 756], [336, 784, 356, 796], [270, 802, 260, 818]].forEach(([a, b, c, d]) => s += line([[a, b], [c, d]], hard(WT.part)));

    // ---- a mouse, being polite back ----
    s += line(smooth([[758, 990], [788, 988], [794, 966], [780, 955]]), { w: WT.part });
    s += solid([[702, 956], [722, 940], [744, 946], [758, 966], [762, 992], [748, 1000], [710, 1000], [700, 985]], { w: WT.bold });
    s += fine(earc(742, 982, 14, 16, 200, 70 + 360));
    s += solid(circ(724, 920, 12), { w: WT.part }) + fine(circ(724, 920, 6), { close: true });
    s += solid([[668, 946], [684, 930], [702, 922], [718, 930], [720, 948], [706, 958], [686, 956]], { w: WT.bold });
    s += solid(circ(704, 912, 13), { w: WT.part }) + fine(circ(704, 912, 7), { close: true });
    s += dot(692, 938, 3.5, INK) + dot(668, 946, 3, INK);
    [[674, 948, 650, 944], [674, 950, 652, 958]].forEach(([a, b, c, d]) => s += fine([[a, b], [c, d]]));
    s += line([[690, 975], [655, 922]], { w: WT.small }) + [0, 72, 144, 216, 288].map(a => solid(circ(650 + 8 * Math.cos(a * Math.PI / 180), 914 + 8 * Math.sin(a * Math.PI / 180), 6), { w: WT.small })).join("") + solid(circ(650, 914, 4), { w: WT.small });
    s += solid([[710, 968], [690, 966], [682, 972], [690, 980], [712, 980]], { w: WT.part });
    s += solid([[708, 996], [696, 1000], [698, 1008], [720, 1008], [722, 1000]], { w: WT.part }) + solid([[736, 998], [730, 1006], [734, 1010], [756, 1008], [754, 999]], { w: WT.part });
    return s;
  }
};
