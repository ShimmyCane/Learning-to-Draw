// The Gauntlet (finished): a finished armoured glove on the left, three small steps, and a velvet cushion
// where the child lays a hand on the waiting cuff, traces it, and armours it.
module.exports = {
  rc: { cat: "K", type: 90, level: 2, title: "The Gauntlet", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const { WT } = k;
    let s = "";
    const S = (p, w = WT.part, o = {}) => k.solid(p, Object.assign({ w }, o));
    const L = (p, w = WT.part, o = {}) => k.line(p, Object.assign({ w }, o));
    const E = (x, y, rx, ry, w = WT.part, o = {}) => S(k.earc(x, y, rx, ry, 0, 360, 36), w, o);
    const D = (x, y, r) => k.dot(x, y, r, k.INK);
    const hard = { soft: false };
    const rivet = (x, y, r = 3.4) => E(x, y, r, r, WT.small) + L(k.earc(x, y, r * 0.5, r * 0.5, 170, 280), WT.fine);

    // ---- a finger of five plates along a curved spine, tip first so each plate overlaps the next like a roof tile ----
    const finger = (keys, hw, n = 5) => {
      const sp = k.smooth(keys, 40), len = [0];
      for (let i = 1; i < sp.length; i++) len.push(len[i - 1] + Math.hypot(sp[i][0] - sp[i - 1][0], sp[i][1] - sp[i - 1][1]));
      const T = len[len.length - 1];
      const at = d => {
        let j = 1; while (j < sp.length - 1 && len[j] < d) j++;
        const a = sp[j - 1], b = sp[j], l = len[j] - len[j - 1] || 1, t = (d - len[j - 1]) / l;
        const ux = (b[0] - a[0]) / l, uy = (b[1] - a[1]) / l;
        return { x: a[0] + (b[0] - a[0]) * t, y: a[1] + (b[1] - a[1]) * t, ux, uy };
      };
      // u: -1 left edge .. 1 right edge; push: extra distance toward the tip
      const P = (d, u, wd, push = 0) => { const q = at(d); return [q.x - q.uy * u * wd + q.ux * push, q.y + q.ux * u * wd + q.uy * push]; };
      let o = "";
      const step = (T - hw * 0.7) / (n - 0.25);
      for (let i = n - 1; i >= 0; i--) {
        const d0 = i * step - 6, d1 = (i + 1) * step, wd = hw * (1 - i * 0.035);
        if (i === n - 1) {
          const e = T - wd * 0.75;
          const cap = [P(d0, -1, wd * 1.02), P(e - 8, -1, wd * 0.98), P(e, -0.94, wd), P(e, -0.72, wd, wd * 0.5), P(e, -0.3, wd, wd * 0.74), P(e, 0.3, wd, wd * 0.74), P(e, 0.72, wd, wd * 0.5), P(e, 0.94, wd), P(e - 8, 1, wd * 0.98), P(d0, 1, wd * 1.02)];
          o += S(cap, WT.edge);
          o += L([P(d1 - step * 0.45, 0, wd), P(e, 0, wd, wd * 0.5)], WT.fine);
          o += L([P(e - 6, -0.66, wd), P(e, -0.4, wd, wd * 0.34), P(e, 0, wd, wd * 0.5)], WT.fine);
        } else {
          const lip = [-1, -0.7, -0.35, 0, 0.35, 0.7, 1].map(u => P(d1, u, wd * 1.1, 11 * (1 - u * u)));
          const low = [1, 0.5, 0, -0.5, -1].map(u => P(d0, u, wd * 1.02, 8 * (1 - u * u)));
          o += S(lip.concat(low), WT.edge);
          o += L([-0.84, -0.45, 0, 0.45, 0.84].map(u => P(d1 - 6, u, wd * 1.04, 10 * (1 - u * u))), WT.fine);
          o += rivet(...P(d1 - 16, -0.66, wd), 2.8) + rivet(...P(d1 - 16, 0.66, wd), 2.8);
          o += L([P(d0 + 6, 0.5, wd), P(d0 + 16, 0.55, wd)], WT.fine) + L([P(d0 + 5, 0.68, wd), P(d0 + 13, 0.74, wd)], WT.fine);
        }
      }
      return o;
    };

    // ---- the finished gauntlet (a right hand seen from the back) ----
    // thumb, its plates going the same way
    s += finger([[130, 470], [112, 370], [98, 266]], 23.5);
    s += finger([[178, 458], [173, 350], [172, 223]], 24.5);
    s += finger([[228, 462], [236, 360], [246, 245]], 23.5);
    s += finger([[272, 480], [292, 400], [313, 312]], 20);
    // back of the hand
    const back = [[101, 448], [138, 432], [177, 428], [228, 434], [272, 450], [296, 468], [290, 520], [274, 578], [256, 630], [190, 640], [128, 630], [118, 606], [96, 560], [96, 500]];
    s += S(back, WT.edge);
    s += L([[108, 480], [150, 468], [200, 466], [250, 476], [288, 494]], WT.part) + L([[106, 488], [150, 476], [200, 474], [250, 484], [286, 502]], WT.fine);
    s += finger([[150, 606], [102, 564], [80, 500], [76, 414]], 23, 4);
    // knuckle studs
    [[126, 455], [176, 446], [227, 451], [273, 466]].forEach(([x, y]) => { s += E(x, y, 15, 13, WT.bold) + E(x, y - 1, 6, 5.5, WT.small) + L(k.earc(x, y, 11, 9.5, 190, 260), WT.fine); });
    // ridges running down to the wrist, and the heart gear that works the fingers
    [[[140, 492], [150, 550], [160, 626]], [[244, 494], [232, 552], [222, 628]]].forEach(r => { s += L(r, WT.part) + L(r.map(([x, y]) => [x + 5, y]), WT.fine); });
    s += S(k.gearPts(191, 548, 29, 12), WT.part, hard) + E(191, 548, 22, 22, WT.small) + S(k.heartPts(191, 550, 14), WT.part);
    s += S(k.gearPts(238, 592, 11, 8), WT.small, hard) + E(238, 592, 4, 4, WT.small);
    [[113, 520], [116, 560], [278, 522], [266, 566], [255, 610], [134, 610]].forEach(([x, y]) => { s += rivet(x, y); });
    // shading along the little-finger side
    for (let i = 0; i < 6; i++) s += L([[286 - i * 7, 512 + i * 18], [272 - i * 7, 520 + i * 18]], WT.fine);
    // thumb hinge
    s += E(148, 598, 23, 23, WT.edge) + E(148, 598, 14, 14, WT.small) + E(148, 598, 5.5, 5.5, WT.small) + L([[140, 590], [156, 606]], WT.fine) + [0, 90, 180, 270].map(a => rivet(148 + 18.5 * Math.cos(a / 57.3), 598 + 18.5 * Math.sin(a / 57.3), 2.4)).join("");

    // wrist: two sliding bands
    s += S([[126, 652], [190, 664], [258, 652], [260, 678], [190, 692], [124, 678]], WT.edge);
    s += S([[128, 624], [190, 636], [256, 624], [260, 654], [190, 668], [124, 654]], WT.edge);
    [142, 190, 240].forEach((x, i) => { s += rivet(x, i === 1 ? 653 : 644) + rivet(x, i === 1 ? 679 : 671, 2.6); });
    // the flared cuff, with a hollow mouth at the bottom
    const cuff = [[126, 676], [190, 690], [258, 676], [272, 712], [292, 748], [318, 778], [256, 798], [190, 804], [124, 798], [62, 778], [90, 748], [112, 712]];
    s += S(cuff, WT.edge);
    s += L([[96, 746], [140, 760], [190, 765], [242, 760], [286, 746]], WT.part) + L([[92, 753], [140, 768], [190, 773], [242, 768], [290, 753]], WT.fine);
    [108, 140, 190, 240, 274].forEach((x, i) => { s += rivet(x, [770, 781, 787, 781, 770][i]); });
    [[140, 700, 130, 748], [164, 706, 159, 754], [216, 706, 221, 754], [240, 700, 252, 748]].forEach(([a, b, c, d]) => { s += L([[a, b], [c, d]], WT.part); });
    s += S([[190, 704], [204, 724], [190, 746], [176, 724]], WT.part, hard) + E(190, 725, 5, 5, WT.small);
    s += S([[62, 778], [124, 788], [190, 793], [256, 788], [318, 778], [292, 801], [244, 814], [190, 818], [136, 814], [88, 801]], WT.bold);
    for (let x = 100; x <= 280; x += 9) if (Math.abs(x - 190) > 34) s += L([[x, 797 + 8 * (1 - ((x - 190) / 110) ** 2) - 4], [x + 3, 797 + 8 * (1 - ((x - 190) / 110) ** 2) + 5]], WT.fine);
    // somebody lives in the cuff
    s += E(167, 800, 13, 13, WT.part) + E(167, 800, 7, 7, WT.fine) + E(213, 800, 13, 13, WT.part) + E(213, 800, 7, 7, WT.fine);
    s += S([[166, 808], [174, 797], [190, 793], [206, 797], [214, 808], [204, 821], [190, 830], [176, 821]], WT.bold);
    s += D(181, 808, 3.4) + D(199, 808, 3.4) + E(190, 823, 4.5, 3.5, WT.small);
    [-1, 1].forEach(d => { [-5, 1, 7].forEach(a => { s += L([[190 + d * 8, 822 + a * 0.3], [190 + d * 36, 819 + a]], WT.fine, hard); }); });
    [-1, 1].forEach(d => {
      const x = 190 + d * 37;
      s += S([[x - 9, 814], [x - 8, 807], [x, 805], [x + 8, 807], [x + 9, 814], [x + 7, 821], [x + 3, 817], [x, 823], [x - 3, 817], [x - 7, 821]], WT.part);
    });

    s += S(k.gearPts(76, 718, 13, 8), WT.small, hard) + E(76, 718, 4.5, 4.5, WT.small);

    // ---- three small steps: trace, plate, rivet ----
    const hand = [[22, 124], [20, 100], [8, 86], [0, 72], [1, 63], [8, 61], [16, 68], [22, 74], [21, 54], [19, 34], [20, 25], [27, 22], [33, 27], [35, 42], [37, 56], [38, 36], [38, 16], [41, 8], [46, 6], [51, 9], [53, 18], [53, 38], [53, 56], [55, 38], [58, 20], [62, 14], [68, 14], [71, 20], [71, 34], [68, 56], [69, 62], [73, 48], [77, 40], [83, 38], [86, 44], [84, 58], [80, 78], [75, 98], [72, 122]];
    const step = (x, y, n) => {
      const P = (a, b) => [x + 4 + a * 0.93, y + 22 + b * 0.93];
      let o = L([[x, y], [x + 88, y], [x + 88, y + 152], [x, y + 152]], WT.part, { close: true, soft: false });
      o += k.text(x + 7, y + 21, String(n), { size: 20, weight: 700, font: "gear" });
      const out = k.smooth(hand.map(q => P(q[0], q[1])), 6);
      o += n === 1 ? L(out, WT.part) : S(out, WT.bold, { close: false });
      if (n === 1) {                                   // a pencil going round
        const q = (a, b) => [x + 59 + a * 0.7 + b * 0.7, y + 97 - a * 0.7 + b * 0.7];
        o += S([q(0, 0), q(10, -5), q(36, -5), q(36, 5), q(10, 5)], WT.part, hard) + L([q(10, -5), q(10, 5)], WT.fine) + L([q(30, -5), q(30, 5)], WT.fine) + S([q(0, 0), q(4, -2), q(4, 2)], WT.small, hard);
      } else {
        const band = (cx, cy, w, tilt) => L(k.smooth([P(cx - w, cy - tilt), P(cx - w * 0.5, cy - 3 - tilt * 0.4), P(cx, cy - 4.2), P(cx + w * 0.5, cy - 3 + tilt * 0.4), P(cx + w, cy + tilt)], 4), WT.small);
        [[26, 36, 6, -1], [29, 50, 7, -1], [43.5, 24, 6, 0], [43.5, 38, 6, 0], [43.5, 52, 6, 0], [60, 30, 6.5, 1], [57, 46, 7, 1], [75, 49, 6, 2], [72, 61, 6, 2], [10, 66, 6, -5]].forEach(b => { o += band(...b); });
        o += L([P(23, 72), P(44, 64), P(68, 72), P(73, 82)], WT.part) + L([P(25, 112), P(47, 118), P(69, 112)], WT.part);
        if (n === 3) {
          [[29, 68], [43, 64], [57, 66], [70, 73]].forEach(([a, b]) => { o += E(...P(a, b), 4.4, 4, WT.small); });
          o += S(k.gearPts(...P(46, 92), 9, 8), WT.small, hard) + E(...P(46, 92), 3, 3, WT.fine);
          o += S([P(24, 112), P(47, 118), P(69, 112), P(78, 128), P(47, 134), P(15, 128)], WT.bold);
          [28, 47, 66].forEach(a => { o += E(...P(a, 126), 2.2, 2.2, WT.fine); });
        }
      }
      return o;
    };
    s += step(52, 862, 1) + step(146, 862, 2) + step(240, 862, 3);

    // ---- the velvet cushion: the child's side ----
    const X0 = 350, X1 = 796, Y0 = 200, Y1 = 1012;
    const rr = (x0, y0, x1, y1, r) => [...k.earc(x0 + r, y0 + r, r, r, 180, 270, 8), ...k.earc(x1 - r, y0 + r, r, r, 270, 360, 8), ...k.earc(x1 - r, y1 - r, r, r, 0, 90, 8), ...k.earc(x0 + r, y1 - r, r, r, 90, 180, 8)];
    s += S(rr(X0, Y0, X1, Y1, 30), WT.bold, { soft: false });
    s += L(rr(X0 + 11, Y0 + 11, X1 - 11, Y1 - 11, 22), WT.small, { dash: "9 7", close: true, soft: false });

    // the waiting cuff, with the start of a wrist
    const cx = 573;
    [-1, 1].forEach(d => { s += k.dotted([[cx + d * 82, 884], [cx + d * 74, 842], [cx + d * 72, 800]], 13, 2.6); });
    { const q = (a, b) => [cx + 76 + a * 0.62 + b * 0.78, 796 - a * 0.78 + b * 0.62];
      s += S([q(0, 0), q(18, -9), q(84, -9), q(84, 9), q(18, 9)], WT.bold, hard) + L([q(18, -9), q(18, 9)], WT.part, hard) + L([q(18, 0), q(72, 0)], WT.fine) + L([q(72, -9), q(72, 9)], WT.part, hard) + S([q(0, 0), q(6, -3), q(6, 3)], WT.small, hard); }
    const big = [[cx - 84, 890], [cx - 42, 900], [cx, 903], [cx + 42, 900], [cx + 84, 890], [cx + 98, 920], [cx + 116, 948], [cx + 142, 974], [cx + 74, 988], [cx, 992], [cx - 74, 988], [cx - 142, 974], [cx - 116, 948], [cx - 98, 920]];
    s += S(big, WT.edge);
    s += L([[cx - 104, 932], [cx - 52, 946], [cx, 949], [cx + 52, 946], [cx + 104, 932]], WT.part) + L([[cx - 109, 939], [cx - 52, 954], [cx, 957], [cx + 52, 954], [cx + 109, 939]], WT.fine);
    [-104, -62, 0, 62, 104].forEach((d, i) => { s += rivet(cx + d, [965, 973, 976, 973, 965][i], 4.2); });
    s += S(k.gearPts(cx, 926, 13, 9), WT.part, hard) + E(cx, 926, 5, 5, WT.small);
    [-58, -36, 36, 58].forEach(d => { s += L([[cx + d, 910], [cx + d * 1.12, 938]], WT.part); });
    s += S([[cx - 142, 974], [cx - 74, 988], [cx, 992], [cx + 74, 988], [cx + 142, 974], [cx + 116, 993], [cx + 60, 1000], [cx, 1002], [cx - 60, 1000], [cx - 116, 993]], WT.part);

    // spare pieces waiting in the corners
    s += S(k.gearPts(392, 246, 19, 10), WT.part, hard) + E(392, 246, 12, 12, WT.small) + E(392, 246, 4, 4, WT.small);
    const plate = (x, y, a) => {
      const c = Math.cos(a), n = Math.sin(a), P = (u, v) => [x + u * c - v * n, y + u * n + v * c];
      return S([P(-22, 6), P(-20, -10), P(0, -17), P(20, -10), P(22, 6), P(0, -1)], WT.part) + L([P(-17, -5), P(0, -11), P(17, -5)], WT.fine) + rivet(...P(-15, 1), 2.4) + rivet(...P(15, 1), 2.4);
    };
    s += plate(387, 297, -0.35) + plate(386, 328, -0.2) + rivet(424, 232, 5) + rivet(440, 246, 5);

    // a small helper on the edge, hammer ready
    const mx = 744, my = 272;
    s += S([[mx - 30, my + 43], [mx + 26, my + 43], [mx + 24, my + 52], [mx + 10, my + 56], [mx + 10, my + 66], [mx + 22, my + 76], [mx - 20, my + 76], [mx - 8, my + 66], [mx - 8, my + 56], [mx - 20, my + 53]], WT.bold, hard);
    s += L([[mx - 24, my + 47], [mx + 21, my + 47]], WT.fine) + L([[mx - 14, my + 72], [mx + 16, my + 72]], WT.fine);
    s += L(k.smooth([[mx + 14, my + 26], [mx + 31, my + 30], [mx + 39, my + 45], [mx + 33, my + 60], [mx + 38, my + 70], [mx + 46, my + 68]], 8), WT.part);
    s += S([[mx - 18, my + 28], [mx - 14, my + 2], [mx, my - 6], [mx + 14, my + 2], [mx + 20, my + 28], [mx, my + 34]], WT.bold);
    s += S([[mx - 10, my + 9], [mx + 8, my + 9], [mx + 12, my + 31], [mx - 13, my + 31]], WT.small, hard) + L([[mx - 6, my + 20], [mx + 7, my + 20]], WT.fine);
    s += E(mx - 17, my - 34, 11, 11, WT.part) + E(mx - 17, my - 34, 6, 6, WT.fine) + E(mx + 13, my - 34, 11, 11, WT.part) + E(mx + 13, my - 34, 6, 6, WT.fine);
    s += S([[mx - 27, my - 5], [mx - 14, my - 25], [mx, my - 31], [mx + 14, my - 25], [mx + 19, my - 10], [mx + 8, my], [mx - 9, my + 1]], WT.bold);
    s += D(mx - 11, my - 15, 2.8) + D(mx + 4, my - 17, 2.8) + D(mx - 27, my - 5, 3.2);
    [-4, 3].forEach(a => { s += L([[mx - 19, my - 6], [mx - 36, my - 14 + a]], WT.fine, hard); });
    s += L(k.earc(mx - 11, my - 5, 6, 3.5, 20, 150), WT.fine);
    [-1, 1].forEach(d => { s += S(k.ribbon([[mx + d * 9, my + 29], [mx + d * 13, my + 40], [mx + d * 18, my + 42]], [5, 4, 4]), WT.part); });
    s += S(k.ribbon([[mx - 30, my + 18], [mx - 34, my - 8], [mx - 37, my - 26]], [2.5, 2.5, 2.5]), WT.small) + S([[mx - 50, my - 38], [mx - 27, my - 42], [mx - 25, my - 28], [mx - 48, my - 24]], WT.part, hard);
    s += S(k.ribbon([[mx - 10, my + 8], [mx - 21, my + 16], [mx - 31, my + 10]], [5, 4, 4]), WT.part) + E(mx - 32, my + 9, 4.5, 4.5, WT.small);
    s += S(k.ribbon([[mx + 12, my + 8], [mx + 24, my + 17], [mx + 21, my + 27]], [5, 4, 3.5]), WT.part);
    return s;
  }
};
