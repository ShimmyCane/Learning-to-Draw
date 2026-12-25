// The Scarf. Picture 4 is drawn: a dragon wound up in knitting. The child tells 1, 2 and 3; the mouse leads the way.
module.exports = {
  rc: { cat: "K", type: 93, level: 2, title: "Too Much Scarf!", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const W = k.WT; let s = "";
    const S = (p, w = W.part, o = {}) => k.solid(p, Object.assign({ w }, o));
    const L = (p, w = W.small, o = {}) => k.line(p, Object.assign({ w }, o));
    const hard = { soft: false }, P = { c: k.PREV };
    const E = (x, y, rx, ry, w = W.part, o = {}) => S(k.earc(x, y, rx, ry, 0, 360, 30), w, o);
    const D = (x, y, r) => k.dot(x, y, r, k.INK);
    const rot = (x, y, a, z = 1, f = 1) => { const c = Math.cos(k.deg(a)), n = Math.sin(k.deg(a)); return pts => pts.map(([u, v]) => [x + (u * c - v * n) * z * f, y + (u * n + v * c) * z]); };
    const num = (x, y, n, r = 19) => S(k.circ(x, y, r, 36), W.bold) + k.text(x, y + r * 0.47, String(n), { size: r * 1.4, anchor: "middle", font: "gear", weight: 700 });
    // the guide: a small mouse in a cap who points the way (x, y = between its feet; f = -1 faces left)
    const mouse = (x, y, z = 1, f = 1) => {
      const T = rot(x, y, 0, z, f); let o = "";
      o += L(T([[-12, -12], [-28, -5], [-38, -12], [-36, -24], [-28, -23]]), W.part);
      o += S(T([[-9, -8], [-12, -1], [-2, 0], [-2, -8]]), W.part) + S(T([[4, -8], [4, 0], [15, -1], [10, -8]]), W.part);
      o += S(T([[-8, -41], [7, -41], [13, -26], [15, -9], [2, -6], [-14, -9], [-13, -27]]), W.bold);
      o += L(T([[1, -39], [2, -8]]), W.fine) + D(...T([[5, -28]])[0], 1.3) + D(...T([[6, -18]])[0], 1.3);
      o += E(...T([[-11, -67]])[0], 12 * z, 13 * z, W.bold) + E(...T([[-11, -67]])[0], 6 * z, 7 * z, W.fine);
      o += S(T([[-12, -55], [-6, -66], [7, -66], [17, -57], [28, -50], [18, -43], [4, -39], [-8, -42]]), W.bold);
      o += D(...T([[28, -50]])[0], 2.6 * z) + D(...T([[8, -55]])[0], 2.5 * z) + L(T([[18, -44], [13, -43]]), W.fine);
      o += L(T([[21, -48], [34, -45]]), W.fine) + L(T([[20, -46], [31, -39]]), W.fine);
      o += S(T([[-9, -64], [-3, -77], [8, -80], [13, -65], [3, -68]]), W.part, hard) + S(T([[3, -78], [-3, -89], [-14, -94], [-13, -86], [-6, -80]]), W.small) + L(T([[2, -79], [-10, -90]]), W.fine);
      o += S(T([[-10, -43], [8, -41], [6, -35], [-10, -37]]), W.part, hard) + S(T([[-8, -39], [-20, -34], [-16, -28], [-6, -35]]), W.small, hard);
      o += S(T([[1, -33], [14, -31], [30, -34], [35, -28], [28, -23], [12, -21], [2, -25]]), W.part) + E(...T([[36, -29]])[0], 4.5 * z, 4.5 * z, W.small);
      o += L(T([[37, -33], [44, -56]]), W.part) + S(T(k.gearPts(46, -63, 8, 7)), W.small, hard) + D(...T([[46, -63]])[0], 1.8);
      return o;
    };
    const tuft = (x, y, c) => L([[x, y], [x - 4, y - 10]], W.fine, { c }) + L([[x + 5, y], [x + 6, y - 14]], W.fine, { c }) + L([[x + 10, y], [x + 15, y - 8]], W.fine, { c });

    const tube = (pts, wid, w = W.bold) => S(k.ribbon(pts, wid), w, hard);
    // a knitted band: V stitches down the middle, a stripe every so often
    const scarf = (keys, hw, phase = 0) => {
      let o = S(k.ribbon(keys, keys.map(() => hw)), W.bold, hard), p = k.smooth(keys), run = 6, n = phase;
      for (let i = 1; i < p.length; i++) {
        const a = p[i - 1], b = p[i], l = Math.hypot(b[0] - a[0], b[1] - a[1]); if (!l) continue;
        const ux = (b[0] - a[0]) / l, uy = (b[1] - a[1]) / l;
        for (; run <= l; run += 12, n++) {
          const x = a[0] + ux * run, y = a[1] + uy * run, at = (u, v) => [x + ux * u - uy * v, y + uy * u + ux * v];
          if (n % 5 === 0) o += L([at(-3, -hw + 2), at(-3, hw - 2)], W.part, hard) + L([at(4, -hw + 2), at(4, hw - 2)], W.part, hard);
          else [-0.45, 0.45].forEach(v => { o += L([at(-4, v * hw - 5), at(3, v * hw), at(-4, v * hw + 5)], W.fine, hard); });
        }
        run -= l;
      }
      return o; };
    const fringe = (x, y, a) => { const T = rot(x, y, a); let o = ""; for (let v = -16; v <= 16; v += 8) o += L(T([[0, v], [14, v * 1.15 + 3], [26, v * 1.2 - 1]]), W.part) + D(...T([[2, v]])[0], 2); return o; };

    // ---------- pictures 1, 2, 3: the same far tower, the rest is the child's ----------
    [[50, 195, 368, 255], [432, 195, 368, 255], [50, 464, 250, 554]].forEach(([x, y, wd, h], i) => {
      s += k.rect(x, y, wd, h, { w: W.bold, soft: false });
      const g = y + h - 34, X = x + wd - 62;
      s += L([[x + 2, g + 3], [x + wd * 0.35, g - 3], [x + wd * 0.7, g + 3], [x + wd - 2, g - 1]], W.part, P);
      s += L([[X, g], [X + 4, g - 110], [X - 4, g - 110], [X + 22, g - 148], [X + 48, g - 110], [X + 40, g - 110], [X + 44, g]], W.part, { c: k.PREV, soft: false });
      s += L([[X + 14, g - 68], [X + 14, g - 86], ...k.earc(X + 22, g - 86, 8, 9, 180, 360), [X + 30, g - 68], [X + 14, g - 68]], W.small, { c: k.PREV, soft: false });
      s += num(x + 30, y + 29, i + 1);
      if (i === 0) s += mouse(x + 52, g + 16, 0.9, 1);
      if (i === 2) s += mouse(x + 56, g + 16, 0.9, 1);
    });

    // ---------- picture 4 ----------
    s += k.rect(315, 464, 485, 554, { w: W.bold, soft: false });
    s += num(347, 495, 4, 22);
    [[560, 500], [596, 520], [352, 640]].forEach(([x, y]) => { s += L([[x - 14, y - 4], [x - 6, y - 8], [x, y], [x + 6, y - 8], [x + 14, y - 4]], W.small, P); });
    s += L([[317, 880], [360, 840], [400, 868], [430, 900]], W.fine, P);
    s += L([[317, 976], [460, 970], [620, 978], [798, 972]], W.bold);

    // the tower, with someone still knitting
    s += S([[678, 974], [684, 560], [796, 560], [798, 974]], W.edge, hard);
    s += S([[668, 560], [738, 476], [798, 540], [798, 560]], W.edge, hard) + L([[690, 544], [782, 544]], W.small) + L([[708, 522], [766, 522]], W.fine);
    [[690, 700], [752, 726], [700, 780], [748, 830], [692, 870], [756, 905], [710, 935]].forEach(([x, y]) => { s += L([[x, y], [x + 34, y], [x + 34, y + 14], [x, y + 14], [x, y]], W.fine, hard); });
    s += S([[694, 668], [694, 602], ...k.earc(736, 602, 42, 40, 180, 360), [778, 668]], W.edge, hard);
    // granny
    s += S([[712, 668], [716, 640], [732, 630], [756, 630], [770, 644], [774, 668]], W.part);
    s += E(752, 586, 11, 10) + L([[746, 578], [764, 596]], W.small);
    s += E(740, 610, 22, 22, W.bold) + L([[720, 602], [730, 590], [744, 592], [758, 600]], W.part);
    s += E(729, 610, 6.5, 6.5, W.small) + E(747, 610, 6.5, 6.5, W.small) + L([[735, 609], [741, 609]], W.small) + D(729, 611, 2) + D(747, 611, 2) + L([[730, 622], [737, 625], [745, 621]], W.small);
    s += S([[684, 668], [788, 668], [782, 682], [690, 682]], W.bold, hard);

    // wings, behind everything
    const wing = (pts, root) => { let o = S(pts, W.edge); [1, 3, 5].forEach(i => { if (pts[i]) o += L([root, pts[i]], W.part); }); return o; };
    s += wing([[470, 780], [420, 700], [334, 664], [366, 716], [330, 746], [376, 764], [346, 806], [400, 804], [386, 846], [456, 836]], [462, 800]);
    s += wing([[560, 780], [586, 718], [668, 700], [640, 744], [668, 770], [630, 786], [650, 826], [606, 822], [610, 850], [566, 836]], [566, 806]);
    // tail
    s += tube([[540, 900], [610, 946], [668, 944], [700, 908], [680, 880], [650, 892]], [42, 28, 19, 14, 10, 6]);
    s += S([[656, 884], [636, 872], [620, 896], [636, 916], [660, 902]], W.bold, hard);
    // body and belly
    s += S([[462, 752], [516, 730], [568, 752], [598, 820], [606, 892], [578, 948], [500, 962], [432, 946], [412, 886], [426, 808]], W.edge);
    s += L([[478, 750], [456, 820], [454, 890], [478, 956]], W.part) + L([[540, 750], [562, 820], [562, 890], [540, 956]], W.part);
    [780, 812, 846, 880, 914].forEach(y => { s += L([[462, y], [508, y + 9], [556, y]], W.small); });
    [[426, 860], [436, 836], [584, 850], [590, 882]].forEach(([x, y]) => { s += L(k.earc(x, y, 10, 8, 20, 160), W.small); });
    // neck with a row of spines
    [[428, 724], [424, 690], [430, 656], [432, 622], [420, 590]].forEach(([x, y]) => { s += S([[x + 22, y - 14], [x - 4, y - 8], [x + 22, y + 12]], W.part, hard); });
    s += tube([[510, 772], [470, 712], [462, 650], [450, 596], [440, 564]], [50, 34, 27, 26, 28]);
    // head, looking crossly at the tower
    s += S([[426, 530], [400, 500], [396, 480], [420, 496], [450, 516]], W.bold) + S([[462, 522], [458, 496], [470, 478], [474, 500], [484, 524]], W.bold);
    s += S([[420, 548], [436, 522], [466, 516], [492, 528], [508, 548], [542, 552], [560, 566], [556, 586], [532, 592], [500, 590], [476, 600], [448, 602], [424, 584]], W.edge);
    s += S([[414, 556], [386, 546], [396, 566], [380, 578], [420, 586]], W.part, hard);
    s += E(462, 546, 12, 13) + E(491, 548, 11, 12) + D(467, 549, 4.5) + D(495, 551, 4) + L([[446, 528], [478, 538]], W.bold) + L([[480, 538], [504, 532]], W.bold);
    s += E(543, 562, 3.5, 3, W.small) + L([[486, 578], [510, 574], [540, 580], [554, 574]], W.part) + S([[504, 576], [509, 586], [515, 575]], W.small, hard);
    s += L([[566, 552], [578, 544], [574, 534], [586, 526]], W.small) + L([[570, 566], [586, 566], [592, 556]], W.small);

    // ---- the scarf: down from the needles, round the neck, over the tummy
    s += scarf([[704, 668], [682, 718], [628, 726], [556, 690], [492, 660], [442, 668]], 19);
    s += scarf([[428, 632], [446, 642], [464, 645], [482, 638], [498, 624]], 17, 2);
    s += scarf([[434, 688], [452, 700], [472, 705], [492, 701], [512, 688]], 18, 1);
    s += scarf([[414, 790], [470, 826], [540, 820], [600, 790]], 24, 3);
    s += scarf([[612, 860], [566, 894], [500, 884], [420, 916], [372, 950], [360, 960]], 22, 1) + fringe(357, 958, 130);
    s += scarf([[600, 912], [626, 940], [616, 970]], 16, 4) + scarf([[642, 920], [610, 946], [640, 968], [684, 988]], 14, 2) + fringe(682, 988, 18);
    // needles and the last row, on top
    s += L([[660, 640], [730, 690]], W.edge, hard) + L([[716, 642], [668, 692]], W.edge, hard) + E(660, 640, 6, 6) + E(716, 642, 6, 6);
    [[678, 664], [690, 668], [702, 668], [714, 664]].forEach(([x, y]) => { s += L(k.earc(x, y, 6, 7, 0, 360), W.small); });
    s += E(718, 668, 9, 8) + E(678, 678, 9, 8);

    // paws: one tugging at the neck, one stuck under the tummy band
    const claws = (x, y, a) => { const T = rot(x, y, a); let o = S(T([[-16, 10], [-18, -6], [-8, -16], [8, -16], [18, -4], [14, 12]]), W.bold); [-10, 1, 12].forEach(u => { o += S(T([[u - 6, -13], [u - 1, -28], [u + 4, -14]]), W.part, hard); }); return o; };
    s += tube([[440, 784], [392, 742], [420, 706]], [23, 16, 13]) + claws(428, 696, 40);
    s += tube([[580, 790], [624, 812], [634, 770]], [22, 15, 12]) + claws(636, 758, 14);
    // back feet, soles showing
    [[432, 944, -16], [566, 946, 16]].forEach(([x, y, a]) => { const T = rot(x, y, a);
      s += S(T([[-34, 6], [-32, -18], [-12, -32], [14, -30], [34, -14], [34, 10], [18, 24], [-18, 24]]), W.edge);
      [-22, 0, 22].forEach(u => { s += S(T([[u - 8, -26], [u, -46], [u + 8, -26]]), W.part, hard) + E(...T([[u * 0.8, -13]])[0], 6, 6, W.small); });
      s += E(...T([[0, 6]])[0], 17, 11, W.part); });

    // the last ball of wool, rolling off
    s += E(748, 994, 20, 19, W.bold) + L(k.earc(742, 1000, 22, 16, 270, 350), W.small) + L(k.earc(756, 988, 20, 16, 100, 190), W.small) + L([[732, 986], [748, 996], [766, 1000]], W.small) + L([[728, 994], [706, 1004], [684, 990]], W.part);
    s += tuft(330, 1008, k.INK) + tuft(470, 1004, k.INK) + tuft(556, 1008, k.INK);
    return s;
  }
};
