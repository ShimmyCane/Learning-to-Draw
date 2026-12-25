module.exports = {
  rc: { cat: "K", type: 94, level: 2, title: "Parade From the Balcony", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const { WT, smooth, earc, circ, ribbon, gearPts, starPts, heartPts } = k;
    let s = "";
    const S = (p, w = WT.part, o = {}) => k.solid(p, Object.assign({ w }, o));
    const L = (p, w = WT.part, o = {}) => k.line(p, Object.assign({ w }, o));
    const P = (p, w = WT.part) => k.solid(p, { w, soft: false });
    const C = (p, w = WT.part, n = 8) => P(smooth(p.concat([p[0]]), n), w);
    const T = (p, o = {}) => k.line(p, Object.assign({ w: WT.fine }, o));
    const V = (p, o = {}) => k.line(p, Object.assign({ w: WT.fine, soft: false }, o));
    const Q = (p, w = WT.part) => k.solid(p, { w, soft: false });
    const flip = p => p.map(([x, y]) => [850 - x, y]);
    const rivet = (x, y, r = 3.5) => S(circ(x, y, r), WT.small);

    // ---- house windows along the street ----
    for (const [x, y] of [[94, 262], [92, 372], [94, 482], [92, 592], [94, 702], [92, 812], [756, 262], [758, 376], [756, 490], [758, 604], [756, 718]]) {
      s += L([[x - 42, y + 40]].concat(earc(x, y - 12, 42, 42, 180, 360), [[x + 42, y + 40]]), WT.small, { soft: false });
      s += Q([[x - 42, y + 38], [x + 42, y + 38], [x + 42, y + 47], [x - 42, y + 47]], WT.part);
    }

    // ---- the crowd, seen from above ----
    const person = (x, y, d, hat) => {                // d: +1 on the left side (looking right), -1 on the right
      let o = "";
      o += C([[x - 23, y + 30], [x - 20, y + 12], [x, y + 6], [x + 20, y + 12], [x + 23, y + 30], [x, y + 36]], WT.part, 5);
      for (const [a, up] of [[1, d > 0 ? 1 : 0], [-1, d > 0 ? 0 : 1]]) {          // one hand high, one low
        const hx = x + a * (up ? 34 : 33), hy = y - (up ? 24 : 4);
        o += S(ribbon([[x + a * 16, y + 17], [x + a * 30, y + 14], [hx, hy + 5]], [6.5, 5, 4]), WT.part) + S(circ(hx, hy, 6), WT.part) + V([[hx - a * 4, hy - 1], [hx - a * 9, hy - 6]], { w: WT.small });
      }
      if (hat === 2) o += S(circ(x, y - 3, 25), WT.part) + L(circ(x, y - 3, 20), WT.fine, { close: true });   // a wide brim
      if (hat === 3) o += S(circ(x - 17, y - 11, 8), WT.part) + S(circ(x + 17, y - 11, 8), WT.part);          // two buns
      o += S(circ(x, y, 17), WT.bold);
      if (hat === 0) o += C([[x - 17, y - 2], [x - 14, y - 16], [x, y - 20], [x + 14, y - 16], [x + 17, y - 2], [x + 5, y - 9], [x - 4, y - 6]], WT.part, 5);
      if (hat === 1) o += C([[x - 17, y - 5], [x - 13, y - 17], [x, y - 21], [x + 13, y - 17], [x + 17, y - 5], [x, y - 8]], WT.part, 5) + C([[x - 12, y - 7], [x + d * 4, y - 9], [x + d * 25, y - 7], [x + d * 20, y - 2]], WT.small, 5) + k.dot(x, y - 21, 2.5, k.INK);
      if (hat === 2) o += C([[x - 14, y - 9], [x - 8, y - 17], [x + 8, y - 17], [x + 14, y - 9], [x, y - 11]], WT.part, 5);
      if (hat === 3) o += C([[x - 17, y - 3], [x - 12, y - 15], [x, y - 18], [x + 12, y - 15], [x + 17, y - 3], [x + 1, y - 11]], WT.part, 5);
      o += k.dot(x - 6 + d * 2, y, 2.6, k.INK) + k.dot(x + 6 + d * 2, y, 2.6, k.INK) + T([[x - 5 + d * 2, y + 7], [x + d * 2, y + 10], [x + 5 + d * 2, y + 7]], { w: WT.small });
      return o;
    };
    s += person(94, 262, 1, 0) + person(92, 372, 1, 2) + person(94, 482, 1, 1) + person(92, 592, 1, 3) + person(94, 702, 1, 2) + person(92, 812, 1, 0);
    s += person(756, 262, -1, 3) + person(758, 376, -1, 1) + person(756, 490, -1, 0) + person(758, 604, -1, 2) + person(756, 718, -1, 1);

    // ---- feet peeping out, mid step ----
    const foot = (x, y, d) => {
      let o = C([[x - 46, y + 8], [x - 40, y - 36], [x, y - 52], [x + 40, y - 36], [x + 46, y + 8], [x + 30, y + 44], [x - 30, y + 44]], WT.edge);
      for (const [a, b] of [[-26, -36], [0, -45], [26, -36]]) o += C([[x + a - 10, y + b + 8], [x + a - 7, y + b - 5], [x + a, y + b - 8], [x + a + 7, y + b - 5], [x + a + 10, y + b + 8]], WT.part, 5);
      return o + T(earc(x, y + 4, 33, 26, 200, 340));
    };
    s += foot(264, 512, -1) + foot(600, 468, 1) + foot(246, 806, -1) + foot(604, 838, 1);

    // ---- tail ----
    s += S(ribbon([[425, 838], [436, 866], [418, 884], [424, 898]], [10, 7, 6, 5]), WT.bold);

    // ---- body ----
    s += C([[425, 420], [530, 436], [606, 500], [628, 610], [622, 730], [594, 816], [520, 862], [425, 876], [330, 862], [256, 816], [228, 730], [222, 610], [244, 500], [320, 436]], WT.edge);
    for (const x of [-1, 1]) { s += T(smooth([[425 + x * 60, 850], [425 + x * 130, 826], [425 + x * 172, 786]]), { soft: false }); for (let i = 0; i < 4; i++) s += rivet(425 + x * (60 + i * 37), 862 - i * i * 6 - i * 3); }

    // ---- ears ----
    const ear = [[370, 356], [306, 316], [232, 312], [180, 350], [166, 416], [186, 470], [232, 510], [262, 496], [296, 512], [336, 476], [374, 440]];
    const fold = [[350, 366], [296, 338], [238, 336], [202, 364], [190, 416], [208, 462], [240, 484]];
    for (const f of [p => p, flip]) {
      s += C(f(ear), WT.edge) + L(smooth(f(fold)), WT.part, { soft: false });
      s += T(f([[350, 396], [300, 380], [246, 372]])) + T(f([[348, 412], [296, 418], [238, 450]])) + T(f([[350, 428], [316, 450], [296, 484]])) + T(f([[300, 380], [272, 354]])) + T(f([[296, 418], [258, 406], [218, 410]]));
      for (const p of f([[214, 344], [190, 378], [181, 420], [192, 456], [218, 488]])) s += rivet(p[0], p[1], 3);
    }

    // ---- head, with two bumps on the forehead ----
    s += C([[425, 334], [462, 312], [500, 328], [516, 370], [504, 420], [486, 462], [462, 496], [425, 506], [388, 496], [364, 462], [346, 420], [334, 370], [350, 328], [388, 312]], WT.edge);
    s += T(smooth([[362, 372], [370, 342], [392, 332], [414, 346]]), { soft: false }) + T(smooth([[488, 372], [480, 342], [458, 332], [436, 346]]), { soft: false }) + T([[425, 344], [425, 392]], { soft: false });
    for (const f of [p => p, flip]) {
      s += C(f([[343, 380], [352, 368], [362, 378], [360, 394], [349, 398]]), WT.part, 5);
      const [e] = f([[353, 386]]); s += k.dot(e[0], e[1], 5, k.INK);
      s += L(smooth(f([[338, 370], [352, 362], [367, 370]])), WT.bold, { soft: false }); const [g] = f([[355, 383]]); s += k.dot(g[0], g[1], 2, "#fff");
      for (const p of f([[378, 322], [358, 342], [350, 420], [364, 452]])) s += rivet(p[0], p[1], 3);
    }

    s += S(gearPts(425, 392, 20, 10), WT.part, { soft: false }) + S(heartPts(425, 392, 9), WT.part);

    // tusks beside the trunk, and the trunk curling up with its posy
    const tusk = [[392, 446], [384, 488], [364, 506], [344, 486]];
    s += P(ribbon(tusk, [13, 10, 7, 1]), WT.bold) + P(ribbon(flip(tusk), [13, 10, 7, 1]), WT.bold);
    const keys = [[425, 422], [424, 464], [434, 496], [460, 511], [486, 500], [492, 474]], wid = [30, 25, 20, 16, 12, 10];
    s += P(ribbon(keys, wid), WT.edge);
    const sp = smooth(keys);
    for (let i = 5; i < sp.length - 3; i += 4) {
      const a = sp[i - 1], b = sp[i + 1], l = Math.hypot(b[0] - a[0], b[1] - a[1]), tx = (b[0] - a[0]) / l, ty = (b[1] - a[1]) / l, t = i / 8, j = Math.floor(t), w = (wid[j] + (wid[Math.min(5, j + 1)] - wid[j]) * (t - j)) * 0.93;
      s += T([[sp[i][0] + ty * w, sp[i][1] - tx * w], [sp[i][0] + tx * 6, sp[i][1] + ty * 6], [sp[i][0] - ty * w, sp[i][1] + tx * w]]);
    }
    s += V([[492, 478], [508, 448]], { w: WT.part }) + V([[492, 478], [526, 470]], { w: WT.part });
    for (const [x, y] of [[510, 436], [538, 468]]) { for (let a = 0; a < 360; a += 60) s += S(circ(x + 10 * Math.cos(a / 57.3), y + 10 * Math.sin(a / 57.3), 7), WT.small); s += S(circ(x, y, 6), WT.part); }

    // ---- the great cloth ----
    const cloth = smooth([[222, 548], [322, 532], [425, 540], [528, 532], [628, 548]], 6)
      .concat(smooth([[628, 548], [646, 676], [630, 806]], 6), smooth([[630, 806], [528, 790], [425, 800], [322, 790], [220, 806]], 6), smooth([[220, 806], [204, 676], [222, 548]], 6));
    // tassels hang over the sides
    for (let i = 0; i < 9; i++) {
      const y = 566 + i * 28, x = 222 - 18 * Math.sin(Math.PI * (y - 548) / 258);
      for (const [px, d] of [[x, -1], [850 - x, 1]]) s += V([[px, y], [px + d * 14, y]], { w: WT.small }) + S(circ(px + d * 18, y, 5.5), WT.part) + V([[px + d * 23, y - 2], [px + d * 33, y - 6]]) + V([[px + d * 23, y], [px + d * 35, y]]) + V([[px + d * 23, y + 2], [px + d * 33, y + 6]]);
    }
    s += P(cloth, WT.edge);
    const inner = smooth([[250, 576], [340, 562], [425, 568], [510, 562], [600, 576]], 6)
      .concat(smooth([[600, 576], [615, 676], [602, 778]], 6), smooth([[602, 778], [510, 764], [425, 772], [340, 764], [248, 778]], 6), smooth([[248, 778], [235, 676], [250, 576]], 6));
    s += L(inner, WT.part, { close: true, soft: false });
    // the fold down the middle
    s += V([[425, 540], [425, 800]], { w: WT.part, c: k.PREV, dash: "9 9" });

    // left half: finished. border of little beads and triangles
    for (const [x, y] of [[268, 561], [308, 554], [348, 552], [388, 556], [268, 779], [308, 782], [348, 778], [388, 782]]) s += L(circ(x, y, 7), WT.part, { close: true }) + k.dot(x, y, 2.4, k.INK);
    for (let y = 588; y < 770; y += 30) s += V([[232 - 6 * Math.sin((y - 576) / 202 * Math.PI), y], [228 - 6 * Math.sin((y - 576) / 202 * Math.PI) + 12, y + 14], [232 - 6 * Math.sin((y - 576) / 202 * Math.PI), y + 28]], { w: WT.small });
    // half a heart gear on the fold
    const half = (pts) => { const o = []; for (const p of pts) if (p[0] <= 425.5) o.push(p); return o; };
    const gp = gearPts(425, 670, 58, 12), from = gp.findIndex(p => p[0] > 425 && p[1] > 670);
    const gl = half(gp.slice(from).concat(gp.slice(0, from)));
    s += k.line([[425, gl[0][1]]].concat(gl, [[425, gl[gl.length - 1][1]]]), { w: WT.bold, soft: false });
    s += L(earc(425, 670, 42, 42, 90, 270), WT.part);
    s += L(half(heartPts(425, 670, 26).filter(p => p[0] <= 425.5)).sort(() => 0), WT.bold);
    // stars, leaves and a wavy band
    s += S(starPts(283, 617, 23, 10), WT.part, { soft: false }) + S(starPts(283, 723, 23, 10), WT.part, { soft: false }) + k.dot(283, 617, 4, k.INK) + k.dot(283, 723, 4, k.INK);
    s += L(smooth([[252, 670], [266, 656], [282, 670], [298, 684], [314, 670], [328, 656], [342, 670]]), WT.part, { soft: false });
    for (const [x, y] of [[266, 671], [298, 669], [328, 671]]) s += L(circ(x, y, 3.5), WT.small, { close: true });
    for (const [x, y, d] of [[356, 605, -1], [356, 735, 1]]) {
      s += V([[x - 34, y - d * 4], [x + 40, y + d * 2]], { w: WT.small });
      for (const i of [-22, 2, 26]) for (const u of [-1, 1]) s += C([[x + i - 8, y], [x + i - 2, y + u * 11], [x + i + 10, y + u * 15], [x + i + 6, y + u * 5]], WT.small, 5);
    }
    // right half: yours. just a start
    s += k.dotted(starPts(567, 617, 23, 10).concat([starPts(567, 617, 23, 10)[0]]), 8, 1.6);
    s += k.dotted(smooth([[425, 612], [450, 616], [470, 634], [482, 656]]), 10, 1.8);
    s += k.dot(462, 556, 2.6, k.GUIDE) + L(circ(462, 556, 7), WT.part, { close: true });

    // ---- the driver, sitting on top and waving ----
    s += '<g transform="translate(0 -196)">';
    for (const f of [p => p, flip]) s += S(ribbon(f([[404, 500], [378, 508], [370, 538]]), [11, 9, 7]), WT.part) + C(f([[362, 532], [378, 534], [380, 552], [368, 558], [358, 548]]), WT.part, 5);
    s += C([[394, 484], [425, 470], [456, 484], [464, 516], [444, 532], [406, 532], [386, 516]], WT.bold);
    s += V([[425, 500], [425, 530]]) + k.dot(418, 510, 2, k.INK) + k.dot(418, 521, 2, k.INK);
    s += S(ribbon([[398, 490], [366, 476], [356, 446]], [10, 8, 6]), WT.part) + S(circ(355, 440, 8), WT.part);
    s += S(ribbon([[452, 490], [484, 480], [496, 452]], [10, 8, 6]), WT.part) + S(circ(498, 446, 8), WT.part);
    s += S(circ(425, 462, 29), WT.bold);
    s += C([[396, 458], [398, 436], [425, 424], [452, 436], [454, 458], [440, 447], [425, 452], [410, 447]], WT.part, 5);
    for (const x of [414, 436]) s += k.dot(x, 463, 3.8, k.INK);
    s += L(smooth([[413, 475], [425, 483], [437, 475]]), WT.small, { soft: false }) + T([[406, 472], [412, 471]]) + T([[438, 471], [444, 472]]);

    s += "</g>";

    // ---- confetti drifting down ----
    for (const [x, y, a] of [[196, 214, 20], [268, 240, 70], [306, 200, 130], [590, 206, 40], [636, 280, 110], [560, 290, 160], [186, 530, 60], [668, 582, 15], [178, 846, 140], [676, 706, 75], [300, 886, 35], [560, 888, 120]]) {
      const c = Math.cos(a * Math.PI / 180), n = Math.sin(a * Math.PI / 180);
      s += Q([[x - 9 * c + 4 * n, y - 9 * n - 4 * c], [x + 9 * c + 4 * n, y + 9 * n - 4 * c], [x + 9 * c - 4 * n, y + 9 * n + 4 * c], [x - 9 * c - 4 * n, y - 9 * n + 4 * c]], WT.small);
    }

    // ---- our balcony ----
    s += Q([[50, 902], [800, 902], [800, 930], [50, 930]], WT.edge) + V([[50, 912], [800, 912]], { w: WT.small });
    for (let x = 76; x < 790; x += 58) {
      s += C([[x - 9, 932], [x + 9, 932], [x + 7, 946], [x + 17, 970], [x + 8, 992], [x + 13, 1000], [x - 13, 1000], [x - 8, 992], [x - 17, 970], [x - 7, 946]], WT.bold, 4);
      s += T([[x + 7, 956], [x + 11, 972], [x + 5, 986]]);
    }
    s += Q([[50, 1000], [800, 1000], [800, 1018], [50, 1018]], WT.bold);
    // our own hands on the rail: sleeve, cuff, the back of the hand, fingers over the far edge
    for (const [x, d] of [[160, 1], [296, -1]]) {
      const X = (dx, y) => [x + d * dx, y];
      s += Q([X(-34, 1018), X(-20, 962), X(20, 962), X(22, 1018)], WT.bold);
      s += Q([X(-25, 950), X(25, 950), X(24, 968), X(-24, 968)], WT.bold) + L(circ(x - d * 12, 959, 3.5), WT.small, { close: true });
      s += P(smooth([X(-21, 950), X(-26, 922), X(-25, 902)], 6).concat(
        smooth([X(-25, 902), X(-22, 890), X(-17, 888), X(-12, 896)], 5), smooth([X(-12, 896), X(-9, 883), X(-3, 881), X(1, 892)], 5),
        smooth([X(1, 892), X(5, 881), X(11, 881), X(14, 894)], 5), smooth([X(14, 894), X(18, 888), X(24, 892), X(25, 906)], 5),
        smooth([X(25, 906), X(26, 920), X(36, 928), X(43, 938), X(38, 946), X(27, 942), X(20, 950)], 5)), WT.bold);
      for (const [dx, y] of [[-12, 896], [1, 892], [14, 894]]) s += T([X(dx, y), X(dx - 1, y + 14)]);
      for (const dx of [-18, -5, 8, 19]) s += T([X(dx - 4, 918), X(dx, 922), X(dx + 4, 918)]);
      s += T([X(27, 926), X(24, 934)]) + T([X(-14, 972), X(-18, 996)]);
    }
    // the cat next door, watching
    const cx = 716;
    s += S(ribbon([[cx + 26, 896], [cx + 50, 908], [cx + 50, 948], [cx + 62, 966]], [8, 7, 6, 5]), WT.bold);
    s += C([[cx - 34, 900], [cx - 30, 874], [cx, 862], [cx + 30, 874], [cx + 34, 900], [cx + 14, 908], [cx - 14, 908]], WT.bold);
    s += C([[cx - 30, 862], [cx - 32, 830], [cx - 12, 842], [cx + 10, 842], [cx + 30, 830], [cx + 28, 862], [cx + 14, 878], [cx - 16, 878]], WT.bold, 4);
    s += S(earc(cx - 12, 857, 6, 7, 0, 360), WT.small) + S(earc(cx + 10, 857, 6, 7, 0, 360), WT.small) + k.dot(cx - 14, 855, 3, k.INK) + k.dot(cx + 8, 855, 3, k.INK);
    s += Q([[cx - 4, 866], [cx + 3, 866], [cx, 870]], WT.small);
    for (const d of [-1, 1]) s += V([[cx + d * 9, 869], [cx + d * 34, 865]]) + V([[cx + d * 9, 872], [cx + d * 32, 877]]);
    for (const x of [cx - 16, cx + 14]) s += C([[x - 10, 904], [x - 7, 894], [x + 7, 894], [x + 10, 904], [x, 909]], WT.part, 5);
    for (const x of [-16, -4, 9]) s += T([[cx + x, 843], [cx + x + 3, 850]]);
    return s;
  }
};
