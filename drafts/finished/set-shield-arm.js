// set-shield-arm (series of The Gauntlet): The back of a shield with the arm in it; the child designs the front.
module.exports = {
  rc: { cat: "K", type: 103, level: 2, title: "Behind the Shield", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const { WT } = k;
    let s = "";
    const S = (p, w = WT.part, o = {}) => k.solid(p, Object.assign({ w }, o));
    const L = (p, w = WT.part, o = {}) => k.line(p, Object.assign({ w }, o));
    const E = (x, y, rx, ry, w = WT.part, o = {}) => S(k.earc(x, y, rx, ry, 0, 360, 36), w, o);
    const D = (x, y, r) => k.dot(x, y, r, k.INK);
    const hard = { soft: false };
    const P = (p, w = WT.part) => S(p, w, hard);
    const rivet = (x, y, r = 3.4) => E(x, y, r, r, WT.small) + L(k.earc(x, y, r * 0.5, r * 0.5, 170, 280), WT.fine);
    const gear = (x, y, r, n = 10, w = WT.part) => P(k.gearPts(x, y, r, n), w) + E(x, y, r * 0.62, r * 0.62, WT.small) + E(x, y, r * 0.2, r * 0.2, WT.small);
    const rr = (x0, y0, x1, y1, r) => [...k.earc(x0 + r, y0 + r, r, r, 180, 270, 8), ...k.earc(x1 - r, y0 + r, r, r, 270, 360, 8), ...k.earc(x1 - r, y1 - r, r, r, 0, 90, 8), ...k.earc(x0 + r, y1 - r, r, r, 90, 180, 8)];
    const panel = (x0, y0, x1, y1) => S(rr(x0, y0, x1, y1, 28), WT.bold, hard) + L(rr(x0 + 10, y0 + 10, x1 - 10, y1 - 10, 20), WT.small, { dash: "9 7", close: true, soft: false });
    const box = (x, y, w, h, n) => L([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], WT.part, { close: true, soft: false }) + k.text(x + 7, y + 21, String(n), { size: 20, weight: 700, font: "gear" });
    // a mouse: head at x,y; f = 1 looks right, -1 looks left
    const mouseHead = (x, y, f = 1) => {
      const Q = (a, b) => [x + a * f, y + b];
      let o = E(...Q(-14, -19), 12, 12, WT.part) + E(...Q(-14, -19), 6.5, 6.5, WT.fine) + E(...Q(13, -20), 12, 12, WT.part) + E(...Q(13, -20), 6.5, 6.5, WT.fine);
      o += S([Q(-20, 4), Q(-16, -11), Q(0, -17), Q(15, -10), Q(30, 6), Q(16, 13), Q(-4, 16), Q(-16, 14)], WT.bold);
      o += D(...Q(-1, -2), 2.8) + D(...Q(13, -1), 2.8) + D(...Q(30, 6), 3.2);
      [-3, 4].forEach(a => { o += L([Q(21, 9), Q(40, 8 + a)], WT.fine, hard); });
      return o + L([Q(12, 10), Q(17, 12), Q(22, 10)], WT.fine);
    };
    const mouse = (x, y, f = 1) => {          // sitting; y is where it sits
      const Q = (a, b) => [x + a * f, y + b];
      let o = L(k.smooth([Q(-12, -5), Q(-30, -2), Q(-38, -14), Q(-33, -28), Q(-42, -36)], 8), WT.part);
      o += S([Q(-17, -4), Q(-15, -28), Q(-3, -38), Q(11, -34), Q(18, -14), Q(14, -2), Q(-2, 1)], WT.bold);
      o += S([Q(-4, -28), Q(9, -28), Q(12, -5), Q(-8, -5)], WT.small, hard);
      [-8, 9].forEach(a => { o += E(...Q(a + 4, 0), 8, 4.5, WT.part); });
      o += S(k.ribbon([Q(5, -26), Q(16, -18), Q(25, -23)], [4.5, 4, 3.5]), WT.part) + E(...Q(26, -24), 4, 4, WT.small);
      return o + mouseHead(x, y - 49, f);
    };

    // ---- emblem ideas, top right ----
    s += gear(560, 232, 30, 12) + S(k.heartPts(560, 233, 10), WT.small);
    s += S(k.starPts(648, 234, 38, 15), WT.bold, hard) + E(648, 236, 7, 7, WT.small);
    s += S([[712, 262], [712, 214], [722, 214], [722, 224], [732, 224], [732, 214], [746, 214], [746, 224], [756, 224], [756, 214], [766, 214], [766, 262]], WT.bold, hard) + L([[731, 262], [731, 246], [739, 238], [747, 246], [747, 262]], WT.part);
    s += S([[536, 340], [546, 304], [576, 288], [616, 284], [598, 300], [612, 306], [590, 318], [600, 328], [572, 336]], WT.bold) + L([[546, 332], [566, 312], [600, 294]], WT.fine);
    s += S([[646, 344], [638, 322], [650, 326], [646, 300], [662, 312], [668, 284], [684, 308], [690, 298], [700, 326], [686, 346], [666, 352]], WT.bold) + L([[664, 344], [658, 328], [672, 320], [674, 334], [682, 330]], WT.small);
    s += S([[722, 320], [736, 300], [752, 312], [770, 296], [778, 316], [768, 340], [748, 352], [730, 340]], WT.bold) + D(740, 318, 3) + D(761, 318, 3) + L([[742, 334], [750, 339], [758, 334]], WT.small);

    // ---- three steps along the top ----
    const shape = (x, y, w, h) => k.smooth([[x, y], [x + w * 0.5, y - h * 0.03], [x + w, y], [x + w * 0.98, y + h * 0.35], [x + w * 0.86, y + h * 0.68], [x + w * 0.5, y + h]], 8)
      .concat(k.smooth([[x + w * 0.5, y + h], [x + w * 0.14, y + h * 0.68], [x + w * 0.02, y + h * 0.35], [x, y]], 8));
    const step = (x, y, n) => {
      const Q = (a, b) => [x + a, y + b];
      let o = box(x, y, 142, 160, n);
      o += S(shape(x + 24, y + 28, 94, 120), WT.bold, hard);
      if (n > 1) o += S([Q(40, 92), Q(98, 56), Q(104, 66), Q(46, 102)], WT.part, hard) + S([Q(80, 46), Q(90, 43), Q(108, 74), Q(98, 78)], WT.part, hard);
      if (n === 3) {
        o += S(k.ribbon([Q(20, 134), Q(32, 104), Q(62, 88), Q(88, 68)], [12, 12, 10, 8]), WT.bold);
        o += E(x + 93, y + 62, 11, 12, WT.bold) + L([Q(86, 57), Q(100, 62)], WT.fine) + L([Q(84, 63), Q(98, 69)], WT.fine) + S([Q(78, 44), Q(88, 41), Q(94, 52), Q(84, 56)], WT.small, hard);
        o += L([Q(48, 86), Q(62, 106)], WT.bold) + L([Q(58, 80), Q(72, 100)], WT.bold);
      }
      return o;
    };
    s += step(52, 200, 1) + step(202, 200, 2) + step(352, 200, 3);

    // ---- the back of the shield ----
    const rim = shape(62, 400, 344, 576);
    s += S(rim, WT.edge, hard) + S(shape(80, 416, 308, 536), WT.part, hard);
    // planks
    [[140, 414, 876], [203, 410, 930], [266, 410, 920], [328, 414, 854]].forEach(([x, a, b]) => { s += L([[x, a], [x, b]], WT.small, hard); });
    [[108, 470, 560], [172, 430, 500], [234, 850, 900], [298, 760, 850], [358, 440, 520], [172, 880, 910]].forEach(([x, a, b]) => { s += L([[x, a], [x + 4, (a + b) / 2], [x - 2, b]], WT.fine); });
    s += E(234, 470, 6, 10, WT.fine) + E(234, 470, 2, 4, WT.fine) + E(112, 660, 5, 9, WT.fine);
    [[72, 410], [152, 403], [234, 401], [316, 403], [396, 410], [395, 490], [390, 570], [376, 660], [355, 760], [311, 862], [266, 934], [234, 962], [201, 934], [154, 862], [114, 760], [90, 660], [76, 570], [73, 490]].forEach(([x, y]) => { s += rivet(x, y, 4.5); });
    // arm pad
    s += S([[104, 728], [262, 588], [306, 640], [152, 784]], WT.bold);
    s += L([[118, 730], [262, 603], [292, 640], [154, 770]], WT.fine, { close: true, dash: "5 5" });
    // upper arm, then forearm
    const bands = (keys, w, at) => {
      let o = S(k.ribbon(keys, w), WT.edge);
      const sp = k.smooth(keys, 20);
      at.forEach(t => {
        const i = Math.floor(t * (sp.length - 3)) + 1, a = sp[i - 1], b = sp[i + 1], l = Math.hypot(b[0] - a[0], b[1] - a[1]), ux = (b[0] - a[0]) / l, uy = (b[1] - a[1]) / l;
        const seg = t * (w.length - 1), j = Math.min(w.length - 2, Math.floor(seg)), r = w[j] + (w[j + 1] - w[j]) * (seg - j) - 2;
        const Q = (u, push) => [sp[i][0] - uy * u * r + ux * push, sp[i][1] + ux * u * r + uy * push];
        o += L([Q(-1, 0), Q(-0.5, 9), Q(0, 12), Q(0.5, 9), Q(1, 0)], WT.bold) + L([Q(-0.96, -7), Q(0, 4), Q(0.96, -7)], WT.fine) + rivet(...Q(-0.62, -8), 3) + rivet(...Q(0.62, -8), 3);
      });
      return o;
    };
    s += bands([[132, 952], [108, 872], [96, 792]], [31, 34, 30], [0.3, 0.62]);
    s += bands([[100, 784], [178, 714], [244, 654], [296, 594]], [37, 33, 27, 22], [0.25, 0.5, 0.75]);
    // elbow cop
    s += S([[64, 784], [55, 810], [68, 814], [92, 824]], WT.bold) + gear(100, 786, 37, 12, WT.bold) + S(k.heartPts(100, 787, 12), WT.small);
    // forearm strap with buckle
    s += S([[160, 646], [182, 628], [266, 724], [244, 742]], WT.edge, hard);
    s += L([[166, 647], [248, 741]], WT.fine, { dash: "5 5", soft: false }) + P([[238, 704], [260, 686], [280, 708], [258, 728]], WT.bold) + L([[248, 705], [268, 711]], WT.part);
    s += rivet(178, 642, 5) + rivet(254, 732, 5);
    // grip and fist
    s += S([[268, 500], [292, 486], [372, 618], [348, 632]], WT.edge, hard) + rivet(282, 506, 6) + rivet(354, 610, 6);
    s += S([[280, 594], [274, 562], [292, 538], [320, 534], [348, 560], [342, 590], [314, 610], [292, 612]], WT.edge);
    [0, 1, 2, 3].forEach(i => {
      const x = 297 + i * 11, y = 537 + i * 14;
      s += S(k.ribbon([[x - 8, y + 12], [x + 12, y - 2], [x + 29, y + 3]], [8.5, 8.5, 7]), WT.bold) + L([[x + 5, y - 7], [x + 11, y + 8]], WT.fine);
    });
    s += S(k.ribbon([[290, 594], [316, 602], [338, 594]], [10, 9, 7]), WT.bold) + L([[316, 593], [320, 611]], WT.fine);
    // somebody sits on the grip
    s += mouse(156, 540, 1) + P([[118, 541], [192, 541], [192, 550], [118, 550]], WT.bold) + rivet(125, 546, 2.6) + rivet(185, 546, 2.6);

    // ---- the front: the child's shield ----
    const fx = x => 428 + (x - 428) * 354 / 368;
    s += S(shape(428, 400, 354, 610), WT.edge, hard) + S(shape(450, 420, 310, 564), WT.bold, hard);
    [[438, 410], [524, 402], [612, 400], [700, 402], [786, 410], [785, 500], [778, 590], [763, 690], [739, 798], [694, 902], [642, 975], [612, 997], [582, 975], [530, 902], [485, 798], [461, 690], [446, 590], [439, 500]].forEach(([x, y]) => { s += rivet(fx(x), y, 5); });
    s += k.dotted([[605, 438], [605, 952]], 17, 2.3) + k.dotted([[471, 600], [739, 600]], 17, 2.3);
    return s;
  }
};
