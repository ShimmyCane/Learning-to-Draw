// The Crane Lifts What? (finished from riff): a clockwork crane bird is a building crane; the child draws the load.
module.exports = {
  rc: { cat: "K", type: 91, level: 2, title: "The Crane Lifts What?", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const { WT, INK, PREV } = k;
    let s = "";
    const S = (p, w = WT.part, o = {}) => k.solid(p, Object.assign({ w }, o));
    const L = (p, w = WT.part, o = {}) => k.line(p, Object.assign({ w }, o));
    const hard = { soft: false };
    const E = (x, y, rx, ry, w = WT.part) => S(k.earc(x, y, rx, ry, 0, 360), w, { close: true });
    const rivet = (x, y, r = 2.6) => L(k.circ(x, y, r, 14), WT.fine, { close: true, fill: "#fff" });
    const gear = (x, y, r, n, w = WT.part) => {
      let o = S(k.gearPts(x, y, r, n), w, hard) + L(k.circ(x, y, r * 0.68, 30), WT.fine, { close: true });
      for (let a = 20; a < 360; a += 90) o += L([[x, y], [x + r * 0.68 * Math.cos(a / 57.3), y + r * 0.68 * Math.sin(a / 57.3)]], WT.small);
      return o + S(k.circ(x, y, r * 0.24, 20), WT.small) + k.dot(x, y, 2, INK);
    };
    // a drooping plume or feather: spine from a to b, half-width w
    const plume = (pts, w, weight = WT.bold) => S(k.ribbon(pts, [3, w, w * 0.9, 1]), weight) + L(k.smooth(pts).slice(2, -2), WT.fine);

    // ---------- sky and far country ----------
    const cloud = (x, y, z) => L([].concat(k.earc(x, y, 24 * z, 14 * z, 180, 300), k.earc(x + 30 * z, y - 8 * z, 26 * z, 19 * z, 210, 330), k.earc(x + 58 * z, y, 24 * z, 14 * z, 250, 360), [[x - 24 * z, y]]), WT.fine, { c: PREV });
    s += cloud(90, 250, 1.1) + cloud(560, 232, 0.9) + cloud(230, 450, 0.7);
    s += L([[52, 905], [100, 868], [160, 858], [230, 880], [330, 906], [420, 872], [500, 862], [600, 900], [700, 870], [798, 884]], WT.fine, { c: PREV });
    // a far windmill
    s += L([[75, 872], [81, 812], [99, 812], [107, 874]], WT.fine, { c: PREV, soft: false }) + L([[77, 812], [90, 794], [103, 812]], WT.fine, { c: PREV, soft: false, close: true });
    for (const [a, b] of [[-26, -26], [26, -26], [26, 26], [-26, 26]]) s += L([[90, 814], [90 + a, 814 + b], [90 + a - b * 0.3, 814 + b + a * 0.3], [90 - b * 0.1, 814 + a * 0.1]], WT.fine, { c: PREV, soft: false });
    // a small cousin flying a parcel
    s += L([[96, 356], [132, 352]], WT.part) + S([[112, 354], [132, 343], [156, 353], [140, 363], [120, 362]], WT.part) + S([[128, 350], [131, 332], [140, 318], [156, 310], [153, 320], [160, 320], [155, 329], [160, 332], [152, 350]], WT.part) + L([[138, 346], [142, 332], [151, 320]], WT.fine);
    s += E(100, 354, 8, 7, WT.part) + L([[93, 352], [72, 358], [93, 358]], WT.small, hard) + k.dot(99, 352, 1.8, INK);
    s += L([[154, 355], [182, 362]], WT.small) + L([[150, 359], [176, 368]], WT.small) + L([[76, 360], [78, 384]], WT.small) + S([[66, 384], [92, 384], [92, 404], [66, 404]], WT.part, hard) + L([[79, 384], [79, 404]], WT.fine) + L([[66, 394], [92, 394]], WT.fine);

    // ---------- ground ----------
    s += L([[52, 992], [220, 989], [420, 994], [620, 990], [798, 993]], WT.bold);
    for (const x of [62, 340, 488, 786]) s += L([[x - 9, 992], [x - 7, 978], [x - 2, 990], [x + 1, 972], [x + 5, 990], [x + 10, 980], [x + 11, 992]], WT.small, hard);
    for (const [x, y, r] of [[150, 1008, 8], [176, 1011, 5], [352, 1006, 9], [560, 1009, 6], [720, 1008, 8]]) s += L(k.earc(x, y, r, r * 0.55, 0, 360), WT.fine, { close: true });

    // ---------- legs: the joint bends backwards ----------
    const leg = (hip, knee, foot) => {
      let o = S(k.ribbon([hip, knee], [15, 8]), WT.bold) + S(k.ribbon([knee, foot], [8, 7]), WT.bold);
      for (let t = 0.16; t < 0.92; t += 0.11) { const x = knee[0] + (foot[0] - knee[0]) * t, y = knee[1] + (foot[1] - knee[1]) * t; o += L([[x - 7, y - 2], [x, y + 3], [x + 7, y - 2]], WT.fine); }
      o += E(knee[0], knee[1], 12, 12, WT.bold) + rivet(knee[0], knee[1], 4.5);
      const [x, y] = foot;
      for (const [dx, dy] of [[-30, 14], [46, 13], [30, 17]]) o += S(k.ribbon([[x, y - 2], [x + dx * 0.5, y + dy * 0.35], [x + dx, y + dy - 3]], [8, 5.5, 3]), WT.part) + L([[x + dx, y + dy - 6], [x + dx * 1.22, y + dy - 1], [x + dx * 1.2, y + dy + 2]], WT.part);
      return o + E(x, y - 1, 9, 8, WT.part);
    };
    s += leg([192, 690], [150, 826], [180, 975]) + leg([252, 696], [222, 836], [272, 975]);

    // ---------- tail feathers ----------
    const tail = (pts, w) => { const p = k.smooth(pts); let o = S(k.ribbon(pts, [5, w, w * 0.85, 1]), WT.bold) + L(p.slice(2, -2), WT.part);
      for (let i = 5; i < p.length - 4; i += 3) { const a = p[i - 1], b = p[i + 1], d = Math.hypot(b[0] - a[0], b[1] - a[1]), tx = (b[0] - a[0]) / d, ty = (b[1] - a[1]) / d, q = p[i];
        for (const m of [-1, 1]) o += L([q, [q[0] + tx * 10 - m * ty * w * 0.55, q[1] + ty * 10 + m * tx * w * 0.55]], WT.fine, hard); }
      return o; };
    s += tail([[150, 590], [104, 570], [70, 596], [58, 646]], 17) + tail([[156, 612], [110, 614], [80, 652], [76, 710]], 18) + tail([[168, 634], [128, 654], [112, 696], [116, 750]], 17);

    // ---------- neck ----------
    const nk = [[270, 620], [330, 550], [334, 470], [312, 400], [330, 330], [386, 304]], nw = [40, 27, 20, 18, 19, 24];
    s += S(k.ribbon(nk, nw), WT.edge);
    const np = k.smooth(nk);
    for (let i = 9; i < 36; i += 3) { const a = np[i - 1], b = np[i + 1], d = Math.hypot(b[0] - a[0], b[1] - a[1]), tx = (b[0] - a[0]) / d, ty = (b[1] - a[1]) / d, p = np[i];
      s += L([[p[0] + ty * 4, p[1] - tx * 4], [p[0] + ty * 10 + tx * 8, p[1] - tx * 10 + ty * 8], [p[0] + ty * 15 + tx * 17, p[1] - tx * 15 + ty * 17]], WT.fine); }

    // ---------- body ----------
    s += S([[118, 596], [148, 558], [205, 538], [268, 550], [312, 586], [320, 640], [292, 692], [236, 716], [176, 706], [132, 666]], WT.edge);
    // breast feathers
    for (const [x, y] of [[296, 612], [303, 638], [289, 660], [270, 683], [282, 592]]) s += L(k.earc(x, y - 3, 10, 9, 10, 170), WT.small);
    // the folded wing, three rows of feathers
    s += S([[136, 590], [176, 556], [238, 560], [274, 596], [262, 648], [216, 678], [160, 692], [96, 712], [122, 676], [126, 630]], WT.bold);
    for (const [x, y, n] of [[150, 606, 4], [142, 634, 4], [150, 660, 2]]) for (let i = 0; i < n; i++) s += L(k.earc(x + i * 28 + 12, y - 5 - i * 3, 13, 13, 8, 172), WT.small);
    s += L([[110, 706], [176, 668], [224, 662]], WT.fine) + L([[124, 688], [160, 660]], WT.fine);
    // a little door in the side showing the works
    s += E(222, 620, 40, 40, WT.edge) + gear(212, 612, 19, 10) + gear(242, 638, 11, 8) + L([[212, 612], [242, 638]], WT.fine);
    for (const a of [-60, 30, 120, 215]) s += rivet(222 + 34 * Math.cos(a / 57.3), 620 + 34 * Math.sin(a / 57.3));
    s += S([[182, 600], [150, 590], [146, 638], [182, 644]], WT.bold) + rivet(157, 614, 4) + L([[183, 602], [183, 642]], WT.edge);

    // ---------- head, long beak (the jib), hard hat ----------
    s += S([[418, 281], [520, 292], [640, 302], [756, 312], [748, 318], [620, 318], [500, 317], [424, 314]], WT.edge);
    s += S([[422, 316], [500, 320], [620, 320], [724, 320], [600, 334], [500, 340], [420, 334]], WT.bold);
    s += L([[438, 297], [468, 299]], WT.part);
    for (const x of [500, 560, 690]) s += rivet(x, 307 + (x - 500) * 0.02, 3);
    s += S(k.ribbon([[370, 292], [338, 280], [308, 286], [290, 302]], [9, 8, 5, 1]), WT.bold) + S(k.ribbon([[364, 312], [336, 308], [314, 318], [304, 334]], [8, 7, 4.5, 1]), WT.bold);
    s += E(392, 309, 39, 37, WT.edge);
    s += E(406, 298, 13, 12, WT.part) + k.dot(410, 301, 6.5, INK) + k.dot(408, 298, 2, "#fff") + L([[390, 290], [404, 283], [421, 289]], WT.bold);
    s += L([[366, 316], [386, 332], [416, 334]], WT.fine) + L([[370, 326], [386, 340]], WT.fine);
    s += S([[352, 278]].concat(k.earc(392, 278, 40, 42, 180, 360), [[432, 278]]), WT.edge) + S([[334, 278], [454, 278], [450, 287], [338, 287]], WT.bold, hard);
    s += L([[383, 238], [382, 277]], WT.part) + L([[402, 238], [403, 277]], WT.part) + L(k.gearPts(367, 262, 7, 8), WT.fine, Object.assign({ close: true }, hard));
    s += L([[362, 287], [372, 322], [394, 345]], WT.part) + S([[390, 340], [401, 341], [400, 351], [391, 350]], WT.small, hard);

    // ---------- ropes and pulleys ----------
    const rope = (a, b) => { let o = L([a, b], WT.bold, hard); const d = Math.hypot(b[0] - a[0], b[1] - a[1]), tx = (b[0] - a[0]) / d, ty = (b[1] - a[1]) / d;
      for (let u = 10; u < d - 6; u += 13) { const x = a[0] + tx * u, y = a[1] + ty * u; o += L([[x - ty * 3 - tx * 3, y + tx * 3 - ty * 3], [x + ty * 3 + tx * 3, y - tx * 3 + ty * 3]], WT.fine); } return o; };
    const pulley = (x, y) => S([[x - 9, y - 31], [x + 9, y - 31], [x + 5, y], [x - 5, y]], WT.bold, hard) + rivet(x, y - 24, 2.5) + E(x, y, 15, 15, WT.bold) + L(k.circ(x, y, 9, 24), WT.fine, { close: true }) + rivet(x, y, 3.5);
    s += rope([455, 362], [383, 905]) + rope([640, 345], [468, 354]);
    s += pulley(455, 351) + pulley(642, 348);
    s += rope([654, 348], [642, 430]);

    // ---------- the winch and its mouse ----------
    s += S([[344, 992], [372, 912], [386, 912], [362, 992]], WT.bold, hard) + S([[424, 992], [392, 912], [380, 912], [406, 992]], WT.bold, hard);
    s += S([[356, 904], [410, 904], [410, 942], [356, 942]], WT.bold, hard);
    for (let x = 362; x < 410; x += 7) s += L([[x, 904], [x + 4, 942]], WT.fine);
    s += E(356, 923, 8, 25, WT.bold) + E(410, 923, 8, 25, WT.bold) + gear(352, 923, 20, 9);
    {
      const x = 468, y = 955;
      s += L(k.smooth([[x + 12, y + 22], [x + 34, y + 28], [x + 44, y + 16], [x + 36, y + 6]]), WT.part);
      s += S(k.ribbon([[x + 2, y + 16], [x + 8, y + 30], [x + 18, y + 35]], [8, 6, 5]), WT.part) + S(k.ribbon([[x - 6, y + 18], [x - 14, y + 28], [x - 8, y + 36]], [8, 6, 5]), WT.part);
      s += S([[x - 18, y + 2], [x - 13, y - 10], [x - 2, y - 14], [x + 10, y - 10], [x + 17, y + 3], [x + 17, y + 15], [x + 9, y + 24], [x - 3, y + 25], [x - 13, y + 19]], WT.bold);
      s += E(x + 10, y - 40, 11, 11, WT.bold) + E(x + 11, y - 40, 6, 6, WT.fine);
      s += S([[x - 32, y - 17], [x - 24, y - 26], [x - 14, y - 36], [x - 2, y - 39], [x + 10, y - 33], [x + 14, y - 22], [x + 9, y - 12], [x - 3, y - 7], [x - 16, y - 9], [x - 25, y - 12]], WT.bold) + E(x - 32, y - 17, 4.5, 4.5, WT.part);
      s += E(x - 3, y - 40, 11, 12, WT.bold) + E(x - 3, y - 40, 6, 7, WT.fine);
      s += L([[x - 17, y - 26], [x - 10, y - 23]], WT.bold) + L([[x - 22, y - 30], [x - 9, y - 27]], WT.part) + L([[x - 25, y - 15], [x - 18, y - 12], [x - 12, y - 15]], WT.small);
      s += L([[x - 26, y - 17], [x - 42, y - 8]], WT.fine) + L([[x - 26, y - 20], [x - 46, y - 20]], WT.fine);
      s += L([[410, 923], [426, 923], [430, 950]], WT.edge, hard) + S(k.ribbon([[x - 10, y - 4], [x - 24, y + 4], [x - 36, y - 6]], [6, 5, 4]), WT.part) + E(430, y - 6, 6, 6, WT.part);
      for (const [a, b] of [[[x + 24, y - 30], [x + 30, y - 40]], [[x + 28, y - 18], [x + 40, y - 22]]]) s += L([a, b], WT.small);
    }

    // ---------- the half-built tower ----------
    s += S([[528, 992], [533, 892], [574, 892], [574, 908], [604, 908], [604, 890], [690, 890], [690, 906], [722, 906], [722, 922], [748, 922], [752, 992]], WT.edge, hard);
    for (let y = 928, r = 0; y < 990; y += 24, r++) { s += L([[533, y], [750, y]], WT.fine, hard); for (let x = 552 + (r % 2) * 18; x < 744; x += 36) s += L([[x, y], [x, Math.min(990, y + 24)]], WT.fine, hard); }
    for (let x = 552; x < 690; x += 36) s += L([[x, 908], [x, 928]], WT.fine, hard);
    s += S([[612, 992], [612, 962]].concat(k.earc(638, 962, 26, 26, 180, 360), [[664, 992]]), WT.bold, hard) + L([[638, 938], [638, 990]], WT.fine, hard) + rivet(652, 970, 3);
    s += S([[756, 992], [756, 976], [790, 976], [790, 992]], WT.part, hard) + S([[762, 976], [762, 961], [796, 961], [796, 976]], WT.part, hard);
    // the builder underneath has brought an umbrella, just in case
    {
      const x = 640, y = 870;
      s += S([[x - 20, y + 20], [x - 24, y + 2], [x - 10, y - 10], [x + 10, y - 10], [x + 24, y + 2], [x + 20, y + 20]], WT.bold);
      for (const d of [-1, 1]) s += S(k.ribbon([[x + d * 16, y + 8], [x + d * 30, y + 8], [x + d * 26, y + 19]], [6, 5, 4]), WT.part) + L([[x + d * 24, y + 16], [x + d * 17, y + 20], [x + d * 29, y + 20], [x + d * 37, y + 18]], WT.part);
      s += S([[x - 22, y - 14], [x - 18, y - 30], [x - 9, y - 34], [x, y - 28], [x + 9, y - 34], [x + 18, y - 30], [x + 22, y - 14], [x + 10, y - 4], [x - 10, y - 4]], WT.bold);
      for (const d of [-1, 1]) s += E(x + d * 10, y - 27, 6.5, 6.5, WT.part) + k.dot(x + d * 10, y - 29, 3, INK);
      s += L([[x - 12, y - 13], [x - 5, y - 10], [x + 2, y - 13], [x + 9, y - 10]], WT.small);
      s += L([[x + 28, y + 6], [x + 40, y - 36]], WT.bold) + S([[x + 4, y - 38], [x + 14, y - 58], [x + 40, y - 68], [x + 66, y - 58], [x + 76, y - 36], [x + 64, y - 42], [x + 52, y - 36], [x + 40, y - 42], [x + 28, y - 36], [x + 16, y - 42]], WT.bold);
      s += L([[x + 40, y - 68], [x + 28, y - 38]], WT.fine) + L([[x + 40, y - 68], [x + 52, y - 38]], WT.fine) + L([[x + 40, y - 68], [x + 40, y - 76]], WT.part) + E(x + 32, y - 10, 5, 5, WT.part);
    }

    // ---------- the hook, the slings and the empty platform ----------
    const HX = 642, HY = 428;
    s += S([[HX - 13, HY - 40], [HX + 13, HY - 40], [HX + 17, HY - 22], [HX, HY - 10], [HX - 17, HY - 22]], WT.bold) + rivet(HX, HY - 27, 6);
    s += S(k.ribbon([[HX, HY - 14], [HX + 2, HY + 6], [HX + 14, HY + 20], [HX, HY + 32], [HX - 15, HY + 24], [HX - 15, HY + 12]], [6, 6.5, 7, 7, 5, 1.5]), WT.bold);
    // a spreader beam keeps the two ropes wide apart, so the load has a big tall room
    const BY = 492, drop = 766;
    s += L([[HX - 2, HY + 29], [492, BY]], WT.bold, hard) + L([[HX - 2, HY + 29], [786, BY]], WT.bold, hard);
    s += rope([486, BY + 14], [486, drop]) + rope([792, BY + 14], [792, drop - 32]);
    s += S([[470, BY], [800, BY], [800, BY + 15], [470, BY + 15]], WT.edge, hard);
    for (const x of [486, 560, 642, 718, 788]) s += rivet(x, BY + 7.5, 3);
    s += S([[478, drop], [518, drop - 34], [798, drop - 34], [758, drop]], WT.edge, hard);
    for (const t of [0.25, 0.5, 0.75]) s += L([[478 + 40 * t, drop - 34 * t], [758 + 40 * t, drop - 34 * t]], WT.fine, hard);
    s += L([[486, drop - 60], [486, drop - 4]], WT.bold, hard);
    s += S([[478, drop], [758, drop], [758, drop + 16], [478, drop + 16]], WT.edge, hard) + S([[758, drop], [798, drop - 34], [798, drop - 18], [758, drop + 16]], WT.bold, hard);
    for (const x of [490, 560, 618, 690, 746]) s += rivet(x, drop + 8, 3);
    for (const c of [[488, drop - 4], [792, drop - 32]]) s += E(c[0], c[1], 7, 4.5, WT.part);
    // the load, just begun in three places: two sides and a top
    s += k.dotted([[540, 746], [540, 680]], 11, 2.4) + k.dotted([[716, 746], [716, 680]], 11, 2.4);
    s += k.dotted(k.smooth([[590, 572], [612, 552], [638, 544], [664, 552], [686, 572]]), 11, 2.4);
    // one passenger already aboard
    s += `<g transform="translate(0,0)">`;
    s += S([[706, 755], [712, 748], [744, 751], [748, 740], [756, 742], [754, 758], [744, 760]], WT.part) + E(722, 742, 12, 12, WT.part) + L([[722, 742], [727, 741], [726, 748], [717, 748], [715, 738], [724, 733]], WT.fine);
    s += L([[749, 741], [747, 732]], WT.small) + L([[755, 742], [759, 733]], WT.small) + k.dot(747, 731, 2, INK) + k.dot(759, 732, 2, INK);
    for (const [a, b] of [[[464, 752], [456, 766]], [[466, 772], [462, 784]]]) s += L([a, b], WT.small);
    s += "</g>";
    return s;
  }
};
