// set-boot (series of The Gauntlet): A sabaton, three steps, and a floor for its partner.
module.exports = {
  rc: { cat: "K", type: 102, level: 2, title: "The Iron Boot", how: "", inspired: "Felix Gear Wars" },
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

    // ---- a finished sabaton, side view, toe to the right ----
    // overlapping foot plates between a top and a sole curve; drawn toe first
    const foot = (topK, botK, n, flipLip) => {
      const T = k.smooth(topK, 20), B = k.smooth(botK, 20);
      const at = (c, t) => { const i = Math.min(c.length - 2, Math.floor(t * (c.length - 1))), u = t * (c.length - 1) - i; return [c[i][0] + (c[i + 1][0] - c[i][0]) * u, c[i][1] + (c[i + 1][1] - c[i][1]) * u]; };
      return { T, B, at };
    };
    const F = foot([[232, 436], [290, 462], [360, 490], [440, 512], [520, 527], [600, 534], [668, 516]],
                   [[196, 552], [270, 558], [350, 560], [440, 560], [520, 558], [600, 550], [668, 516]]);
    // floor
    s += L([[60, 564], [792, 564]], WT.bold, hard);
    for (let x = 80; x < 730; x += 96) s += L([[x, 564], [x - 14, 580]], WT.fine, hard) + L([[x + 30, 574], [x + 62, 574]], WT.fine, hard);
    // spur, a star wheel
    s += P([[132, 508], [86, 500], [86, 514], [132, 530]], WT.bold) + S(k.starPts(84, 507, 30, 12), WT.bold, hard) + E(84, 507, 7, 7, WT.part);
    // heel
    s += S([[150, 440], [122, 490], [122, 540], [140, 558], [200, 560], [270, 540], [266, 450]], WT.edge) + L([[140, 546], [180, 552], [224, 548]], WT.fine);
    // the foot: whole shape, then plates from the toe back
    const whole = [...F.T, ...F.B.slice().reverse()];
    s += S(whole, WT.edge);
    [0.83, 0.68, 0.53, 0.38, 0.23, 0.08].forEach((t, i) => {
      const a = F.at(F.T, t), b = F.at(F.B, t), my = (a[1] + b[1]) / 2, bulge = 22 - i;
      s += L([a, [a[0] + bulge * 0.7, a[1] + (my - a[1]) * 0.4], [a[0] + bulge, my], [b[0] + bulge * 0.55, b[1] - (b[1] - my) * 0.35], b], WT.bold);
      s += L([[a[0] - 8, a[1] + 1], [a[0] + bulge - 9, my], [b[0] - 8, b[1] - 3]], WT.fine);
      s += rivet(a[0] - 2, a[1] + 14, 3) + rivet(b[0] - 1, b[1] - 9, 3);
    });
    s += L([[196, 544], [350, 551], [520, 549], [606, 541], [652, 524]], WT.part);
    // greave
    const leg = [[118, 226], [200, 212], [290, 224], [288, 290], [266, 370], [252, 430], [266, 466], [206, 488], [146, 466], [154, 428], [134, 360], [116, 290]];
    s += S(leg, WT.edge);
    s += L([[212, 232], [208, 320], [204, 420]], WT.part) + L([[221, 233], [217, 320], [212, 420]], WT.fine);
    for (let i = 0; i < 6; i++) s += L([[264 - i * 5, 282 + i * 24], [280 - i * 6, 272 + i * 25]], WT.fine);
    [[134, 290], [140, 330], [150, 372], [164, 420]].forEach(([x, y]) => { s += rivet(x, y); });
    // knee band
    s += S([[108, 210], [200, 194], [298, 208], [292, 248], [200, 236], [114, 250]], WT.edge) + L([[113, 238], [200, 224], [294, 237]], WT.fine);
    [128, 164, 236, 274].forEach((x, i) => { s += rivet(x, [225, 217, 217, 224][i]); });
    // ankle wings and gear
    s += S([[146, 448], [204, 466], [266, 448], [272, 478], [204, 500], [142, 478]], WT.edge);
    s += gear(206, 452, 34, 12, WT.bold) + S(k.heartPts(206, 453, 11), WT.small);
    // somebody riding the toe
    s += mouse(548, 526, 1);

    // ---- three steps ----
    const step = (x, y, n) => {
      const Q = (a, b) => [x + a, y + b];
      let o = box(x, y, 142, 150, n);
      o += S([Q(26, 30), Q(68, 30), Q(66, 92), Q(78, 106), Q(108, 116), Q(134, 118), Q(114, 132), Q(60, 134), Q(22, 132), Q(20, 112), Q(32, 94)], WT.bold);
      if (n === 1) o += L([Q(10, 136), Q(134, 136)], WT.fine, hard);
      if (n > 1) {
        o += L([Q(33, 96), Q(48, 102), Q(66, 94)], WT.part) + L([Q(27, 44), Q(46, 40), Q(68, 44)], WT.part);
        [[76, 106], [94, 112], [112, 117]].forEach(([a, b]) => { o += L([Q(a, b), Q(a + 8, b + 10), Q(a + 3, 133)], WT.part); });
      }
      if (n === 3) {
        o += gear(x + 49, y + 99, 11, 8, WT.small) + P([Q(20, 116), Q(10, 114), Q(10, 119), Q(20, 122)], WT.small) + S(k.starPts(x + 11, y + 116, 9, 8), WT.small, hard);
        [34, 48, 60].forEach(a => { o += E(x + a, y + 36, 2.4, 2.4, WT.fine); });
        o += L([Q(48, 46), Q(48, 84)], WT.fine);
      }
      return o;
    };
    s += step(340, 200, 1) + step(496, 200, 2) + step(652, 200, 3);

    // ---- the partner: the child draws it, toe to the left ----
    s += panel(50, 604, 800, 1018);
    // a waiting knee band
    s += S([[564, 646], [650, 632], [742, 646], [736, 686], [650, 674], [570, 688]], WT.edge) + L([[569, 676], [650, 662], [737, 675]], WT.fine);
    [584, 618, 686, 724].forEach((x, i) => { s += rivet(x, [662, 655, 654, 661][i]); });
    [[[572, 694], [586, 760], [596, 816]], [[734, 692], [718, 760], [704, 816]]].forEach(r => { s += k.dotted(k.smooth(r, 10), 15, 2.6); });
    s += L([[80, 978], [770, 978]], WT.bold, hard);
    for (let x = 100; x < 760; x += 96) s += L([[x, 978], [x - 14, 994]], WT.fine, hard) + L([[x + 30, 988], [x + 62, 988]], WT.fine, hard);
    s += k.dotted([[150, 960], [260, 966], [480, 966], [660, 964]], 15, 2.6);
    // loose parts: toe tip, plate, spur, gear, rivets
    s += S([[82, 690], [132, 662], [186, 660], [198, 700], [136, 702]], WT.bold) + L([[140, 668], [152, 682], [146, 698]], WT.small) + rivet(182, 680);
    s += S([[226, 666], [256, 650], [288, 666], [284, 694], [256, 680], [230, 694]], WT.bold) + rivet(240, 674) + rivet(274, 674);
    s += P([[346, 668], [386, 672], [386, 682], [346, 686]], WT.bold) + S(k.starPts(336, 677, 24, 10), WT.bold, hard) + E(336, 677, 6, 6, WT.small);
    s += gear(438, 674, 24, 10) + rivet(478, 656, 6) + rivet(492, 678, 6);
    return s;
  }
};
