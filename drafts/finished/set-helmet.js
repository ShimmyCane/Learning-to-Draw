// set-helmet (series of The Gauntlet): A champion helmet on its stand, three steps, and a bare stand for a new one.
module.exports = {
  rc: { cat: "K", type: 101, level: 2, title: "The Champion's Helmet", how: "", inspired: "Felix Gear Wars" },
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

    // ---- the finished helmet, side view, facing right ----
    // plume, behind everything
    const feather = (keys, w) => {
      let o = S(k.ribbon(keys, w), WT.edge);
      const sp = k.smooth(keys, 8);
      o += L(sp.slice(2, -3), WT.small);
      for (let i = 6; i < sp.length - 7; i += 3) {
        const a = sp[i - 1], b = sp[i + 1], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, ux = (b[0] - a[0]) / l, uy = (b[1] - a[1]) / l;
        [-1, 1].forEach(d => { o += L([sp[i], [sp[i][0] - d * uy * 12 + ux * 11, sp[i][1] + d * ux * 12 + uy * 11]], WT.fine); });
      }
      return o;
    };
    s += feather([[262, 272], [200, 232], [128, 232], [82, 290], [70, 372]], [6, 25, 28, 20, 3]);
    s += feather([[270, 272], [230, 228], [180, 212], [130, 216]], [6, 20, 19, 3]);
    s += feather([[258, 280], [196, 268], [146, 296], [126, 352], [134, 410]], [6, 21, 22, 15, 2]);
    // stand
    s += P([[258, 540], [306, 540], [312, 588], [252, 588]], WT.edge) + E(282, 589, 88, 12, WT.edge) + L([[270, 548], [268, 576]], WT.fine) + L([[292, 550], [296, 580]], WT.fine);
    // gorget: three neck lames, lowest first
    const lame = (y, x0, x1, h) => S([[x0, y], [(x0 + x1) / 2, y + 8], [x1, y], [x1 + 14, y + h], [(x0 + x1) / 2, y + h + 14], [x0 - 14, y + h]], WT.edge) + L([[x0 - 9, y + h - 8], [(x0 + x1) / 2, y + h + 5], [x1 + 9, y + h - 8]], WT.fine) + rivet(x0 + 8, y + h - 14) + rivet((x0 + x1) / 2, y + h - 1) + rivet(x1 - 8, y + h - 14);
    s += lame(524, 178, 390, 26) + lame(496, 194, 374, 26) + lame(468, 206, 364, 26);
    // skull
    const skull = [[190, 484], [160, 424], [164, 352], [200, 294], [262, 264], [332, 270], [386, 310], [410, 362], [400, 420], [372, 470], [300, 490], [240, 490]];
    s += S(skull, WT.edge);
    // comb along the top
    s += S([[176, 340], [184, 294], [226, 254], [288, 238], [352, 256], [398, 306], [386, 310], [332, 272], [262, 266], [200, 296]], WT.edge);
    [[199, 284], [236, 258], [284, 247], [336, 257], [374, 286]].forEach(([x, y]) => { s += rivet(x, y, 3); });
    s += L([[177, 420], [184, 356], [216, 310], [262, 288]], WT.fine) + L([[190, 414], [198, 362], [226, 324], [260, 306]], WT.fine);
    for (let i = 0; i < 5; i++) s += L([[176 + i * 6, 436 + i * 9], [194 + i * 6, 430 + i * 9]], WT.fine);
    // chin guard
    s += S([[276, 424], [340, 440], [420, 432], [458, 424], [438, 466], [394, 488], [320, 494], [266, 480]], WT.edge);
    s += L([[280, 468], [350, 478], [410, 468], [444, 446]], WT.fine);
    [[292, 481], [350, 486], [404, 476]].forEach(([x, y]) => { s += rivet(x, y); });
    // visor, pointed like a beak
    const visor = [[266, 334], [330, 310], [386, 322], [412, 354], [446, 382], [506, 414], [456, 428], [400, 444], [332, 442], [280, 420]];
    s += S(visor, WT.edge);
    s += L([[322, 349], [370, 341], [412, 362], [440, 384]], WT.bold) + L([[322, 364], [372, 358], [418, 377], [440, 384]], WT.bold) + L([[322, 349], [314, 357], [322, 364]], WT.bold);
    s += L([[308, 383], [372, 387], [440, 400], [503, 414]], WT.part) + L([[308, 390], [372, 395], [436, 407], [480, 418]], WT.fine);
    for (let i = 0; i < 4; i++) for (let j = 0; j < 2; j++) s += E(356 + i * 24 - j * 5, 405 + j * 16 + i * 1.5, 3.6, 5, WT.small);
    // pivot gear
    s += gear(276, 379, 34, 12, WT.bold) + S(k.heartPts(276, 380, 11), WT.small);
    // somebody keeps watch on the gorget
    s += mouse(456, 590, -1) + L([[398, 590], [500, 590]], WT.part, hard);

    // ---- three steps, down the side ----
    const step = (x, y, n) => {
      const Q = (a, b) => [x + a, y + b];
      let o = box(x, y, 160, 132, n);
      const bowl = [Q(52, 104), Q(36, 76), Q(42, 46), Q(70, 28), Q(100, 32), Q(120, 56), Q(116, 84), Q(100, 104)];
      if (n === 3) o += S(k.ribbon([Q(72, 30), Q(48, 14), Q(24, 24), Q(16, 56)], [3, 10, 11, 2]), WT.bold);
      o += S(bowl, WT.bold) + S([Q(46, 104), Q(106, 104), Q(116, 120), Q(36, 120)], WT.bold, hard);
      if (n === 1) o += L([Q(40, 120), Q(80, 123), Q(112, 120)], WT.fine);
      if (n > 1) o += S([Q(70, 52), Q(100, 46), Q(122, 62), Q(146, 82), Q(116, 92), Q(78, 90)], WT.bold) + L([Q(90, 62), Q(122, 66)], WT.bold) + gear(x + 74, y + 72, 11, 8, WT.small);
      if (n === 3) { o += L([Q(48, 40), Q(72, 18), Q(104, 24), Q(124, 52)], WT.part); [[0, 0], [1, 0], [2, 0]].forEach(([i]) => { o += E(x + 92 + i * 12, y + 80, 2.4, 3, WT.fine); }); [56, 76, 96].forEach(a => { o += E(x + a, y + 113, 2.4, 2.4, WT.fine); }); }
      return o;
    };
    s += step(630, 200, 1) + step(630, 340, 2) + step(630, 480, 3);

    // ---- the child's side: a bare stand, a head shape in dots, and spare parts ----
    s += panel(50, 626, 800, 1018);
    const cx = 420;
    s += P([[cx - 20, 962], [cx + 20, 962], [cx + 24, 988], [cx - 24, 988]], WT.edge) + E(cx, 990, 90, 12, WT.edge);
    s += S([[cx - 66, 912], [cx, 920], [cx + 66, 912], [cx + 86, 956], [cx, 970], [cx - 86, 956]], WT.edge) + L([[cx - 79, 942], [cx, 954], [cx + 79, 942]], WT.fine);
    [-60, 0, 60].forEach(a => { s += rivet(cx + a, a ? 950 : 961); });
    s += k.dotted(k.smooth([[cx - 58, 908], [cx - 88, 850], [cx - 82, 784], [cx - 40, 740], [cx + 14, 734], [cx + 66, 760], [cx + 88, 816], [cx + 70, 880], [cx + 52, 908]], 10), 15, 2.6);
    // ideas: feather, horn, wing, visor
    s += feather([[92, 746], [96, 706], [128, 672], [172, 660]], [3, 16, 17, 2]);
    s += S([[82, 852], [112, 850], [146, 832], [160, 798], [170, 832], [150, 864], [112, 878], [82, 878]], WT.bold);
    [100, 120, 138].forEach((x, i) => { s += L([[x, [850, 846, 836][i]], [x + 8, [877, 874, 866][i]]], WT.small); });
    s += E(82, 865, 7, 13, WT.part);
    s += S([[86, 972], [96, 932], [130, 914], [182, 908], [160, 928], [176, 934], [148, 948], [160, 958], [128, 966]], WT.bold);
    s += L([[96, 960], [116, 940], [160, 920]], WT.fine) + L([[104, 964], [126, 954], [146, 946]], WT.fine) + gear(94, 970, 10, 8, WT.small);
    s += S([[664, 686], [712, 672], [736, 690], [772, 716], [720, 726], [668, 720]], WT.bold) + L([[686, 693], [724, 696]], WT.bold) + rivet(676, 706, 5);
    s += S([[668, 812], [690, 772], [700, 808], [718, 762], [734, 808], [754, 774], [764, 814], [716, 822]], WT.bold) + L([[672, 802], [716, 810], [760, 804]], WT.fine) + [690, 718, 754].map((x, i) => E(x, [770, 760, 772][i], 5, 5, WT.small)).join("");
    s += gear(718, 900, 28, 10) + gear(758, 952, 17, 8) + rivet(678, 956, 6) + rivet(694, 978, 6);
    return s;
  }
};
