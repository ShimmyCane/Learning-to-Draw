// set-sword (series of The Gauntlet): A sword half drawn, three steps, and an empty scabbard mouth waiting for a hilt.
module.exports = {
  rc: { cat: "K", type: 104, level: 2, title: "The Sword and Scabbard", how: "", inspired: "Felix Gear Wars" },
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

    // ---- three steps along the top right ----
    const step = (x, y, n) => {
      const Q = (a, b) => [x + a, y + b];
      let o = box(x, y, 152, 164, n);
      o += P([Q(70, 56), Q(82, 56), Q(82, 140), Q(76, 154), Q(70, 140)], WT.bold);
      if (n === 1) o += P([Q(46, 56), Q(106, 56), Q(106, 66), Q(46, 66)], WT.bold) + P([Q(71, 24), Q(81, 24), Q(81, 56), Q(71, 56)], WT.part) + E(x + 76, y + 18, 8, 8, WT.bold);
      if (n > 1) {
        o += S([Q(38, 50), Q(56, 56), Q(76, 54), Q(96, 56), Q(114, 50), Q(108, 66), Q(76, 68), Q(44, 66)], WT.bold);
        o += P([Q(69, 30), Q(83, 30), Q(83, 55), Q(69, 55)], WT.part) + gear(x + 76, y + 21, 9, 8, WT.small);
        [36, 42, 48].forEach(b => { o += L([Q(69, b), Q(83, b + 5)], WT.fine); });
        o += L([Q(76, 70), Q(76, 140)], WT.fine);
      }
      if (n === 3) {
        o += S([Q(62, 90), Q(90, 90), Q(87, 140), Q(76, 158), Q(65, 140)], WT.bold, hard) + P([Q(60, 88), Q(92, 88), Q(92, 100), Q(60, 100)], WT.part) + P([Q(65, 122), Q(88, 122), Q(88, 130), Q(65, 130)], WT.small);
        o += E(x + 76, y + 61, 5, 5, WT.small) + rivet(x + 76, y + 111, 3.5);
      }
      return o;
    };
    s += step(310, 196, 1) + step(475, 196, 2) + step(640, 196, 3);

    // ---- the finished sword, half drawn, hanging from a peg ----
    const cx = 160;
    // belt straps from the peg to the scabbard
    [[[222, 250], [236, 360], [236, 480], [192, 536]], [[232, 250], [266, 420], [252, 580], [190, 640]]].forEach(r => { s += S(k.ribbon(r, [6, 6, 6, 6]), WT.bold); });
    s += E(228, 244, 17, 17, WT.edge) + E(228, 244, 6, 6, WT.small);
    // blade
    s += P([[cx - 25, 376], [cx + 25, 376], [cx + 24, 512], [cx - 24, 512]], WT.edge);
    s += L([[cx - 6, 384], [cx - 6, 510]], WT.part, hard) + L([[cx + 6, 384], [cx + 6, 510]], WT.part, hard) + L([[cx + 16, 410], [cx + 16, 460]], WT.fine, hard);
    // crossguard
    s += S([[cx - 98, 334], [cx - 74, 352], [cx - 30, 350], [cx, 342], [cx + 30, 350], [cx + 74, 352], [cx + 98, 334], [cx + 92, 372], [cx + 66, 380], [cx + 28, 374], [cx, 388], [cx - 28, 374], [cx - 66, 380], [cx - 92, 372]], WT.edge);
    s += E(cx - 89, 354, 9, 9, WT.part) + E(cx + 89, 354, 9, 9, WT.part) + L([[cx - 72, 366], [cx - 42, 362]], WT.fine) + L([[cx + 42, 362], [cx + 72, 366]], WT.fine);
    // grip with wrapped cord
    s += S([[cx - 17, 250], [cx + 17, 250], [cx + 21, 298], [cx + 17, 346], [cx - 17, 346], [cx - 21, 298]], WT.edge);
    for (let y = 258; y <= 326; y += 17) s += L([[cx - 18, y], [cx + 18, y + 13]], WT.part) + L([[cx - 18, y + 6], [cx + 18, y + 19]], WT.fine);
    s += P([[cx - 23, 244], [cx + 23, 244], [cx + 23, 256], [cx - 23, 256]], WT.bold);
    // gears: guard and pommel
    s += gear(cx, 362, 22, 10, WT.bold) + gear(cx, 224, 23, 10, WT.bold) + S(k.heartPts(cx, 225, 8), WT.small);
    // scabbard
    s += S([[cx - 40, 510], [cx + 40, 510], [cx + 36, 700], [cx + 30, 880], [cx, 1012], [cx - 30, 880], [cx - 36, 700]], WT.edge, hard);
    s += L([[cx - 29, 530], [cx - 26, 700], [cx - 20, 878], [cx, 980], [cx + 20, 878], [cx + 26, 700], [cx + 29, 530]], WT.fine, { dash: "6 5", soft: false });
    const collar = (y, h, w) => P([[cx - w, y], [cx + w, y], [cx + w - 1, y + h], [cx - w + 1, y + h]], WT.edge) + rivet(cx - w + 10, y + h / 2) + rivet(cx + w - 10, y + h / 2);
    s += collar(502, 40, 46) + gear(cx, 522, 13, 8, WT.small) + collar(628, 24, 42) + collar(810, 22, 37);
    [[574, 0], [690, 0], [752, 0]].forEach(([y], i) => { s += i === 1 ? S(k.starPts(cx, y, 24, 10), WT.part, hard) + E(cx, y, 5, 5, WT.small) : S([[cx, y - 30], [cx + 17, y], [cx, y + 30], [cx - 17, y]], WT.part, hard) + E(cx, y, 6, 6, WT.small); });
    s += S(k.heartPts(cx, 864, 15), WT.part);
    s += S([[cx - 31, 920], [cx, 940], [cx + 31, 920], [cx, 1012]], WT.edge, hard) + E(cx, 966, 6, 6, WT.small);
    // somebody hangs on
    s += mouse(74, 372, 1);

    // ---- the child's side: a blade waiting for its hilt, a scabbard waiting for its pattern ----
    const X = 550;
    s += panel(300, 380, 800, 1018);
    s += P([[X - 33, 610], [X + 33, 610], [X + 32, 680], [X - 32, 680]], WT.edge) + L([[X - 8, 620], [X - 8, 678]], WT.part, hard) + L([[X + 8, 620], [X + 8, 678]], WT.part, hard);
    s += P([[X - 62, 676], [X + 62, 676], [X + 60, 726], [X - 60, 726]], WT.edge) + gear(X, 701, 17, 9, WT.small);
    [-44, 44].forEach(a => { s += rivet(X + a, 701, 4.5); });
    [-1, 1].forEach(d => { s += k.dotted(k.smooth([[X + d * 54, 732], [X + d * 50, 830], [X + d * 42, 920], [X + d * 8, 988]], 10), 15, 2.6); });
    s += P([[X - 8, 984], [X + 8, 984], [X, 998]], WT.part);
    // ideas: pommels and guards on the left, jewels and badges on the right
    s += gear(354, 440, 26, 10) + E(352, 530, 24, 24, WT.bold) + S(k.starPts(352, 530, 17, 7), WT.small, hard);
    s += S([[354, 584], [378, 614], [354, 650], [330, 614]], WT.bold, hard) + L([[330, 614], [378, 614]], WT.small) + L([[354, 584], [344, 614], [354, 650], [364, 614], [354, 584]], WT.fine, hard);
    s += S([[326, 724], [346, 742], [378, 736], [410, 742], [430, 724], [424, 756], [378, 762], [332, 756]], WT.bold) + E(378, 748, 7, 7, WT.small);
    s += S([[324, 826], [344, 812], [358, 830], [378, 820], [398, 830], [412, 812], [432, 826], [414, 850], [378, 842], [342, 850]], WT.bold);
    s += S(k.heartPts(356, 930, 26), WT.bold) + E(356, 928, 6, 6, WT.small);
    s += S([[750, 420], [770, 450], [750, 484], [730, 450]], WT.bold, hard) + L([[730, 450], [770, 450]], WT.fine);
    s += S(k.starPts(742, 560, 30, 13), WT.bold, hard) + E(742, 562, 6, 6, WT.small);
    s += S([[706, 706], [716, 674], [744, 660], [778, 656], [762, 672], [776, 678], [754, 690], [764, 700], [736, 706]], WT.bold) + L([[714, 700], [734, 680], [762, 666]], WT.fine);
    s += E(742, 808, 30, 30, WT.bold) + E(742, 808, 20, 20, WT.small) + [0, 1, 2, 3, 4, 5].map(i => rivet(742 + 25 * Math.cos(i * 1.047), 808 + 25 * Math.sin(i * 1.047), 2.6)).join("") + S(k.heartPts(742, 809, 10), WT.small);
    s += S([[738, 900], [760, 932], [752, 960], [736, 970], [720, 960], [714, 932]], WT.bold) + L([[737, 910], [737, 958]], WT.small) + L([[737, 934], [750, 924]], WT.fine) + L([[737, 946], [724, 936]], WT.fine);
    return s;
  }
};
