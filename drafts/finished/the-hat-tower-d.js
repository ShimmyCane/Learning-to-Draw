// Three Heads, No Hats. A three-headed dragon at the hatter's: give each head a hat (or a tower of them).
module.exports = {
  rc: { cat: "K", type: 95, level: 2, title: "Three Heads, No Hats", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const { WT, PREV } = k;
    let s = "";
    const S = (p, w = WT.part, o = {}) => k.solid(p, Object.assign({ w }, o));
    const L = (p, w = WT.small, o = {}) => k.line(p, Object.assign({ w }, o));
    const F = p => L(p, WT.fine);
    const hard = { soft: false };
    const C = (x, y, r, w = WT.part, o) => S(k.circ(x, y, r), w, o);
    const E = (x, y, rx, ry, w = WT.part, o) => S(k.earc(x, y, rx, ry, -90, 270), w, o);
    const A = (x, y, rx, ry, a, b, w = WT.small, o) => L(k.earc(x, y, rx, ry, a, b), w, o);
    const mir = (p, x, d) => p.map(q => [x + d * q[0], q[1]]);
    const scale = (x, y, r = 8) => A(x, y, r, r * 0.8, 15, 165, WT.fine);

    // ---------- the shop wall: a shelf of hats to get ideas from ----------
    const SY = 306, Z = 1.5;
    s += S([[56, SY], [794, SY], [794, SY + 12], [56, SY + 12]], WT.bold, hard);
    [96, 754].forEach(x => { s += L([[x - 14, SY + 12], [x - 14, SY + 20], [x + 14, SY + 42], [x + 14, SY + 12]], WT.part, hard); });
    const tiny = (x, kind) => {
      const P = p => p.map(q => [x + q[0] * Z, SY + q[1] * Z]);
      const T = (p, w = WT.bold, o) => S(P(p), w, o), l = (p, o) => L(P(p), WT.part, o);
      const c = (u, v, r, w = WT.part) => C(x + u * Z, SY + v * Z, r * Z, w);
      if (kind === 0) return T([[-30, 0], [-30, -6], [30, -6], [30, 0]], WT.bold, hard) + T([[-18, -6], [-21, -44], [0, -48], [21, -44], [18, -6]]) + l([[-19, -16], [0, -13], [19, -16]]) + l([[-19, -23], [0, -20], [19, -23]]);
      if (kind === 1) return T([[-24, 0], [-28, -34], [-13, -18], [0, -40], [13, -18], [28, -34], [24, 0]], WT.bold, hard) + c(-28, -37, 4) + c(0, -43, 4) + c(28, -37, 4) + l([[-25, -9], [25, -9]]) + c(0, -16, 4, WT.small) + c(-14, -4.5, 2.5, WT.small) + c(14, -4.5, 2.5, WT.small);
      if (kind === 2) return T([[-30, 0], [-22, -8], [-10, -26], [4, -44], [18, -50], [30, -44], [20, -40], [13, -26], [22, -8], [30, 0]]) + l([[-18, -10], [0, -7], [20, -10]]) + S(P(k.starPts(1, -23, 8, 3.5)), WT.small, hard);
      if (kind === 3) { let o = T([[-32, 0], [-20, -9], [-18, -24], [-6, -32], [8, -32], [18, -24], [20, -9], [32, 0], [0, 0]]); o += l([[-19, -12], [0, -9], [19, -12]]); for (let i = 0; i < 5; i++) { const a = k.deg(i * 72); o += c(14 + 7 * Math.cos(a), -16 + 7 * Math.sin(a), 4.5, WT.small); } return o + c(14, -16, 4, WT.small); }
      return T([[-18, 0], [0, -44], [18, 0]], WT.bold, hard) + c(0, -48, 5.5) + l([[-13, -12], [12, -21]]) + l([[-7, -27], [7, -32]]) + c(2, -10, 3, WT.small) + c(-3, -22, 2.5, WT.small);
    };
    s += tiny(148, 0) + tiny(290, 3) + tiny(425, 1) + tiny(562, 2) + tiny(702, 4);

    // ---------- floor: boards running to the back ----------
    s += L([[50, 902], [800, 902]], WT.bold, hard);
    for (let i = -4; i <= 4; i++) s += F([[425 + i * 86, 902], [425 + i * 93, 1018]]);
    [[96, 940, 150], [180, 990, 250], [640, 950, 700], [590, 996, 690]].forEach(b => { s += F([[b[0], b[1]], [b[2], b[1]]]); });

    // ---------- wings, behind everything ----------
    for (const d of [-1, 1]) {
      const M = p => mir(p, 425, d);
      s += S(M([[90, 800], [150, 712], [215, 698], [292, 718], [352, 760], [320, 766], [318, 812], [288, 802], [270, 850], [232, 832], [200, 868], [150, 846], [100, 860]]), WT.edge);
      s += L(M([[96, 810], [152, 720], [215, 704], [350, 759]]), WT.part);
      [[[215, 706], [272, 740], [317, 808]], [[206, 710], [242, 768], [268, 844]], [[190, 718], [202, 790], [200, 862]]].forEach(p => { s += L(M(p), WT.small); });
      s += S(M([[206, 700], [212, 678], [224, 698]]), WT.part);
    }

    // ---------- the tail, with the only hat in the family ----------
    s += S(k.ribbon([[520, 950], [610, 978], [690, 984], [748, 962], [766, 922], [748, 890], [754, 862]], [40, 30, 24, 18, 14, 10, 6]), WT.edge);
    [[590, 972], [620, 980], [650, 982], [680, 982], [712, 974], [740, 956], [756, 930]].forEach(p => { s += scale(p[0], p[1], 9); });
    s += S([[736, 868], [760, 814], [772, 866], [754, 874]], WT.bold) + C(760, 810, 7, WT.small) + L([[742, 855], [766, 846]], WT.part) + L([[749, 838], [763, 832]], WT.part);

    // ---------- necks ----------
    const neck = (keys, hw) => {
      let o = "";
      const sp = k.smooth(keys), n = sp.length;
      const wAt = i => { const t = i / 8, a = Math.min(hw.length - 1, Math.floor(t)), b = Math.min(hw.length - 1, a + 1); return hw[a] + (hw[b] - hw[a]) * (t - a); };
      const off = (i, f) => { const a = sp[Math.max(0, i - 1)], c = sp[Math.min(n - 1, i + 1)], l = Math.hypot(c[0] - a[0], c[1] - a[1]); return [sp[i][0] - (c[1] - a[1]) / l * wAt(i) * f, sp[i][1] + (c[0] - a[0]) / l * wAt(i) * f]; };
      return { sp, n, off, draw(back) {
        for (let i = 3; i < n - 5; i += 4) o += S([off(i - 2, back * 0.92), off(i, back * 1.45), off(i + 2, back * 0.92)], WT.part, hard);
        o += S(k.ribbon(keys, hw), WT.edge);
        const belly = -back, edge = [];
        for (let i = 2; i < n - 2; i++) edge.push(off(i, belly * 0.28));
        o += L(edge, WT.part);
        for (let i = 3; i < n - 2; i += 2) o += F([off(i, belly * 0.28), off(i + 1, belly * 0.66), off(i, belly * 0.96)]);
        for (let i = 5; i < n - 4; i += 5) { const p = off(i, back * 0.5), q = off(i + 2, back * 0.15); o += scale(p[0], p[1]) + scale(q[0], q[1], 6); }
        return o;
      } };
    };
    // back = which side of the ribbon carries the spines
    s += neck([[350, 830], [268, 812], [190, 758], [160, 700], [170, 640]], [48, 38, 30, 27, 28]).draw(-1);
    s += neck([[500, 830], [582, 812], [660, 758], [690, 700], [680, 640]], [48, 38, 30, 27, 28]).draw(1);
    s += neck([[425, 830], [398, 744], [446, 668], [430, 590], [425, 550]], [50, 36, 30, 28, 30]).draw(1);

    // ---------- body and haunches ----------
    s += S([[350, 800], [390, 772], [425, 768], [460, 772], [500, 800], [532, 860], [542, 920], [520, 966], [470, 990], [425, 994], [380, 990], [330, 966], [308, 920], [318, 860]], WT.edge);
    s += L([[392, 782], [372, 840], [364, 900], [374, 950], [396, 988]], WT.part) + L([[458, 782], [478, 840], [486, 900], [476, 950], [454, 988]], WT.part);
    [[804, 384, 466], [832, 374, 476], [862, 367, 483], [894, 364, 486], [926, 367, 483], [956, 376, 474]].forEach(([y, a, b]) => { s += L([[a, y], [(a + 425) / 2, y + 8], [425, y + 10], [(b + 425) / 2, y + 8], [b, y]], WT.small); });
    for (const d of [-1, 1]) {
      const M = p => mir(p, 425, d);
      s += S(M([[82, 884], [122, 872], [158, 896], [170, 938], [158, 972], [122, 990], [86, 970], [70, 926]]), WT.edge);
      s += S(M([[92, 966], [130, 962], [168, 976], [182, 994], [174, 1004], [120, 1006], [84, 1000], [80, 982]]), WT.edge);
      for (const u of [118, 142, 166]) s += S(M([[u, 1003], [u + 6, 1016], [u + 14, 1003]]), WT.part, hard) + F(M([[u + 4, 988], [u + 8, 1004]]));
      s += A(425 + d * 118, 930, 30, 34, d < 0 ? 100 : -30, d < 0 ? 210 : 80, WT.part);
      [[104, 894], [126, 890], [140, 906], [116, 910], [150, 930]].forEach(p => { s += scale(425 + d * p[0], p[1], 7); });
    }
    // arms: rounded shoulder, elbow out, three clawed fingers curled round what they hold
    const arm = d => {                             // d -1 left, 1 right
      const M = p => mir(p, 425, d);
      return S(M([[52, 814], [74, 804], [96, 812], [114, 834], [132, 864], [140, 884], [136, 902], [122, 914], [98, 920], [78, 920], [74, 900], [86, 890], [106, 884], [96, 866], [78, 850], [58, 838]]), WT.edge) + F(M([[120, 884], [108, 894], [104, 904]])) + scale(425 + d * 96, 832, 7) + scale(425 + d * 112, 854, 7);
    };
    const paw = d => {
      const M = p => mir(p, 425, d);
      let o = S(M([[92, 892], [80, 888], [66, 892], [58, 900], [60, 910], [56, 920], [62, 928], [72, 928], [86, 924], [96, 914]]), WT.bold);
      o += L(M([[60, 910], [70, 908], [80, 908]]), WT.small) + L(M([[64, 898], [72, 898], [82, 898]]), WT.small);
      for (const [u, v] of [[60, 894], [57, 908], [59, 924]]) o += S(M([[u + 2, v - 3], [u - 10, v + 4], [u + 2, v + 4]]), WT.small, hard);
      return o;
    };
    // left: a hand mirror with nothing to admire yet
    s += arm(-1) + S([[342, 884], [356, 880], [374, 952], [362, 957]], WT.part, hard) + E(366, 958, 8, 7) + E(337, 848, 32, 38, WT.edge);
    s += E(337, 848, 24, 30, WT.small) + F([[324, 838], [332, 826], [340, 822]]) + F([[327, 854], [350, 828]]) + paw(-1);
    // right: a tape measure on a cog reel
    s += arm(1) + S(k.gearPts(528, 946, 21, 10), WT.bold, hard) + C(528, 946, 13, WT.small) + C(528, 946, 5) + k.dot(528, 946, 2, k.INK);
    s += S([[516, 930], [492, 912], [478, 924], [468, 948], [450, 962], [458, 976], [480, 962], [490, 938], [496, 930], [508, 944]], WT.part);
    for (const [x, y] of [[484, 920], [476, 932], [472, 944], [464, 953], [456, 960]]) s += F([[x, y], [x + 6, y + 5]]);
    s += paw(1);
    // a collar with a heart cog, where the middle neck meets the chest
    s += S([[386, 772], [425, 786], [464, 772], [468, 786], [425, 804], [382, 786]], WT.bold);
    s += S(k.gearPts(425, 808, 13, 9), WT.part, hard) + S(k.heartPts(425, 809, 7), WT.small);

    // ---------- heads ----------
    const head = (x, y, mood) => {
      const at = p => p.map(q => [x + q[0], y + q[1]]);
      let o = "";
      for (const d of [-1, 1]) {
        const M = p => p.map(q => [x + d * q[0], y + q[1]]);
        o += S(M([[50, -20], [76, -38], [100, -42], [90, -18], [106, -4], [88, 8], [98, 32], [74, 30], [72, 48], [50, 36]]), WT.bold);
        o += F(M([[56, -14], [92, -36]])) + F(M([[58, 2], [96, -4]])) + F(M([[58, 18], [88, 28]]));
        o += S(M([[34, -52], [46, -70], [66, -82], [82, -80], [68, -70], [60, -58], [54, -40]]), WT.bold) + F(M([[45, -59], [55, -52]])) + F(M([[55, -70], [62, -62]]));
      }
      o += S(at([[0, -62], [28, -60], [50, -46], [60, -22], [58, 4], [70, 24], [72, 46], [60, 66], [34, 78], [0, 82], [-34, 78], [-60, 66], [-72, 46], [-70, 24], [-58, 4], [-60, -22], [-50, -46], [-28, -60]]), WT.edge);
      o += L(at([[-60, 26], [-42, 16], [-24, 14], [-12, 8], [0, 6], [12, 8], [24, 14], [42, 16], [60, 26]]), WT.part);
      for (const d of [-1, 1]) {
        const ex = x + d * 27, ey = y - 18;
        o += E(ex, ey, 18, 19, WT.part);
        if (mood === "sleepy") o += S([[ex - 18, ey - 2], [ex - 14, ey - 13], [ex, ey - 19], [ex + 14, ey - 13], [ex + 18, ey - 2], [ex, ey + 3]], WT.part) + A(ex, ey + 3, 8, 8, 10, 170, WT.part) + k.dot(ex, ey + 8, 5, k.INK) + F([[ex - 12, ey + 24], [ex, ey + 27], [ex + 12, ey + 24]]);
        if (mood === "glad") o += k.dot(ex - d * 3, ey - 3, 10, k.INK) + k.dot(ex - d * 3 + 3, ey - 7, 3.4, "#fff") + L([[ex - 16, ey - 26], [ex, ey - 32], [ex + 16, ey - 26]], WT.bold);
        if (mood === "cross") o += k.dot(ex + 6, ey + 3, 7, k.INK) + k.dot(ex + 8, ey + 1, 2, "#fff") + S([[ex - d * 20, ey + 1], [ex - d * 18, ey - 16], [ex, ey - 22], [ex + d * 18, ey - 18], [ex + d * 20, ey - 14]], WT.part) + L([[ex - d * 22, ey + 1], [ex + d * 20, ey - 15]], WT.bold);
        o += E(x + d * 17, y + 29, 7, 5, WT.part) + k.dot(x + d * 17, y + 30, 2.5, k.INK);
        o += scale(x + d * 48, y + 6, 6) + scale(x + d * 40, y - 44, 6);
      }
      if (mood === "sleepy") {                                  // a great round yawn
        o += E(x, y + 60, 25, 19, WT.bold) + S(at([[-17, 73], [-12, 65], [0, 62], [12, 65], [17, 73], [8, 78], [0, 79], [-8, 78]]), WT.small) + F(at([[0, 65], [0, 75]]));
        o += S(at([[-17, 46], [-11, 53], [-7, 42]]), WT.small, hard) + S(at([[17, 46], [11, 53], [7, 42]]), WT.small, hard);
        o += L(at([[-112, 62], [-98, 62], [-112, 78], [-97, 78]]), WT.part, hard) + L(at([[-105, 92], [-96, 92], [-105, 102], [-95, 102]]), WT.small, hard);
      } else if (mood === "glad") {                              // a wide grin, tongue out
        o += S(at([[-46, 46], [-22, 52], [0, 54], [22, 52], [46, 46], [34, 64], [14, 74], [-14, 74], [-34, 64]]), WT.part);
        for (let u = -30; u <= 24; u += 18) o += S(at([[u, 51], [u + 5, 60], [u + 10, 53]]), WT.small, hard);
        o += S(at([[-12, 70], [14, 70], [18, 88], [10, 96], [0, 92], [-9, 95], [-15, 86]]), WT.part) + F(at([[2, 72], [2, 86]]));
      } else {                                                   // unconvinced, one snaggle tooth
        o += L(at([[-40, 60], [-20, 52], [0, 54], [20, 60], [40, 54]]), WT.bold) + S(at([[-24, 54], [-18, 41], [-12, 53]]), WT.part, hard) + F(at([[-14, 66], [0, 64], [12, 68]]));
      }
      return o;
    };
    s += head(170, 594, "sleepy") + head(680, 594, "cross") + head(425, 504, "glad");

    // ---------- where hats go: one to trace, two brims begun ----------
    const g = { c: PREV, w: WT.part, dash: "9 8" };
    s += k.line(k.earc(425, 438, 80, 15, -90, 270), g) + k.line([[378, 430], [376, 392], [370, 352], [396, 342], [425, 339], [454, 342], [480, 352], [474, 392], [472, 430]], g) + k.line([[376, 408], [400, 415], [425, 417], [450, 415], [474, 408]], g);
    for (const x of [170, 680]) s += k.dotted(k.earc(x, 514, 76, 14, -90, 270), 14, 2);
    // two different beginnings: a nightcap for the sleepy one, a tall one for the grump
    s += k.dotted(k.smooth([[122, 500], [128, 462], [156, 440], [190, 442]]), 13, 2) + k.dotted(k.smooth([[216, 500], [208, 474], [196, 468]]), 13, 2);
    s += k.dotted([[634, 500], [628, 440]], 13, 2) + k.dotted([[726, 500], [732, 440]], 13, 2);
    // yawn and grumble marks
    s += L([[766, 650], [778, 642], [776, 658], [790, 652]], WT.small, hard);

    // ---------- the hat shop: boxes and a very small shopkeeper ----------
    const box = (x, y, rx, h, stripes) => {
      let o = S([[x - rx, y - h], [x - rx, y], ...k.earc(x, y, rx, rx * 0.2, 180, 0), [x + rx, y - h]], WT.bold);
      if (stripes) for (const a of [150, 120, 90, 60, 30]) { const u = x + rx * Math.cos(k.deg(a)); o += F([[u, y - h + 16], [u, y + rx * 0.2 * Math.sin(k.deg(a))]]); }
      else for (const u of [-0.55, 0, 0.55]) o += S(k.heartPts(x + u * rx, y - h / 2 + 9, 7), WT.small);
      return o + S([[x - rx - 4, y - h], [x - rx - 4, y - h + 13], ...k.earc(x, y - h + 13, rx + 4, rx * 0.2, 180, 0), [x + rx + 4, y - h]], WT.part) + E(x, y - h, rx + 4, rx * 0.2, WT.part);
    };
    s += box(116, 960, 60, 62, true) + box(108, 885, 40, 40, false);
    // the mouse, under far too much hat
    const mx = 214, my = 998;
    s += L([[mx - 14, my - 6], [mx - 40, my + 2], [mx - 58, my - 10], [mx - 52, my - 24]], WT.part);
    s += S([[mx - 16, my - 36], [mx + 14, my - 36], [mx + 22, my - 8], [mx + 14, my + 4], [mx - 14, my + 4], [mx - 22, my - 8]], WT.part) + F([[mx, my - 30], [mx, my - 6]]) + C(mx, my - 22, 2.5, WT.small) + C(mx, my - 12, 2.5, WT.small);
    for (const d of [-1, 1]) s += E(mx + d * 11, my + 8, 10, 5, WT.part) + C(mx + d * 27, my - 56, 13) + C(mx + d * 27, my - 56, 7, WT.fine);
    s += S([[mx - 22, my - 56], [mx + 22, my - 56], [mx + 17, my - 40], [mx + 4, my - 31], [mx - 4, my - 31], [mx - 17, my - 40]], WT.part);
    s += k.dot(mx - 9, my - 48, 3.4, k.INK) + k.dot(mx + 9, my - 48, 3.4, k.INK) + k.dot(mx, my - 35, 3.6, k.INK) + F([[mx - 6, my - 38], [mx - 30, my - 42]]) + F([[mx + 6, my - 38], [mx + 30, my - 42]]);
    s += E(mx, my - 60, 42, 8, WT.bold) + S([[mx - 24, my - 62], [mx - 30, my - 128], [mx, my - 134], [mx + 30, my - 128], [mx + 24, my - 62], [mx, my - 59]], WT.bold) + L([[mx - 25, my - 77], [mx, my - 72], [mx + 25, my - 77]], WT.part);
    return s;
  }
};
