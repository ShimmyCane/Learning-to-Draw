/* Finished: Behind My Shield. The champion's own view; the child draws what is coming over the hill. */
module.exports = {
  rc: { cat: "K", type: 93, level: 2, title: "Behind My Shield", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const { WT, INK, PREV } = k;
    let s = "";
    const H = { soft: false };
    const S = (p, w = WT.edge, o = {}) => k.solid(p, Object.assign({ w }, o));
    const L = (p, w = WT.part, o = {}) => k.line(p, Object.assign({ w }, o));
    const P = (keys, w = WT.edge) => S(k.smooth(keys), w, H);
    const C = (x, y, r, w = WT.part) => S(k.circ(x, y, r, 40), w);
    const fine = (p, o = {}) => L(p, WT.fine, o);
    const far = (p, o = {}) => L(p, WT.fine, Object.assign({ c: PREV }, o));

    // ---------- the land in front: hills, a castle, a road ----------
    s += far(k.smooth([[50, 532], [105, 505], [170, 492], [245, 515], [330, 548], [410, 538], [500, 544], [590, 512], [665, 496], [735, 508], [800, 530]]), H);
    s += far(k.smooth([[50, 590], [120, 566], [215, 562], [300, 584], [370, 572]]), H) + far(k.smooth([[505, 576], [590, 586], [690, 560], [800, 568]]), H);
    // castle on the left hill
    s += far([[104, 506], [104, 456], [112, 456], [112, 464], [120, 464], [120, 456], [128, 456], [128, 478], [146, 478], [146, 440], [160, 416], [174, 440], [174, 478], [192, 478], [192, 458], [200, 458], [200, 466], [208, 466], [208, 458], [216, 458], [216, 500]], H);
    s += far([[154, 496], [154, 482], [160, 476], [166, 482], [166, 493]], H) + far([[160, 416], [160, 398], [178, 404], [160, 411]], H);
    // the road coming our way
    s += far(k.smooth([[398, 540], [430, 560], [388, 590], [330, 640], [300, 720]]), H) + far(k.smooth([[424, 540], [470, 564], [460, 592], [520, 640], [560, 720]]), H);
    for (const [x, y, w] of [[418, 562, 12], [404, 596, 18], [438, 604, 14]]) s += far(k.earc(x, y, w / 2, w / 6, 0, 360), { close: true, soft: false });
    // trees
    const tree = (x, y, h) => far([[x, y], [x, y - h * 0.3]], H) + far([[x - h * 0.3, y - h * 0.3], [x, y - h], [x + h * 0.3, y - h * 0.3], [x - h * 0.3, y - h * 0.3]], H);
    s += tree(262, 532, 34) + tree(288, 540, 24) + tree(764, 520, 38) + tree(736, 514, 26);
    // small cloud and a sun, high in the corners
    const puff = (x, y, m) => far([...k.earc(x, y, 22 * m, 18 * m, 90, 270), ...k.earc(x + 28 * m, y - 14 * m, 27 * m, 24 * m, 190, 340), ...k.earc(x + 66 * m, y - 4 * m, 24 * m, 20 * m, 240, 380), ...k.earc(x + 88 * m, y + 4 * m, 16 * m, 14 * m, 300, 450), [x, y + 18 * m]], H);
    s += puff(80, 248, 1.1);
    s += L(k.circ(752, 238, 24, 40), WT.small, { c: PREV, soft: false, close: true });
    for (let a = 0; a < 360; a += 45) { const c = Math.cos(a * Math.PI / 180), n = Math.sin(a * Math.PI / 180); s += far([[752 + 32 * c, 238 + 32 * n], [752 + 43 * c, 238 + 43 * n]], H); }

    // ---------- the Rust Horde: two have arrived, one is only dots ----------
    const bot = (x, y, m, dashed) => {
      const X = v => x + v * m, Y = v => y + v * m;
      const pts = a => a.map(([u, v]) => [X(u), Y(v)]);
      const o = dashed ? { dash: "3 6", soft: false, c: "#777" } : { soft: false };
      const shape = (a, w = WT.part) => dashed ? L(pts(a), WT.part, Object.assign({ close: true }, o)) : S(pts(a), w, H);
      const ring = (u, v, r, w) => shape(k.circ(u, v, r, 28), w);
      const rib = (a, ws) => shape(k.ribbon(a, ws), WT.part);
      let g = "";
      // spear
      g += shape([[36, -128], [40, -128], [40, -8], [36, -8]], WT.small) + shape([[38, -156], [47, -132], [38, -122], [29, -132]]);
      // legs and boots
      for (const d of [-1, 1]) {
        g += rib([[d * 10, -40], [d * 17, -24], [d * 14, -9]], [6, 5, 5]);
        g += shape([[d * 7, -11], [d * 22, -11], [d * 32, -5], [d * 32, 1], [d * 6, 1]]) + ring(d * 17, -24, 6, WT.small);
      }
      // gear body with hub
      g += shape(k.gearPts(0, -60, 22, 10), WT.bold) + ring(0, -60, 12, WT.small) + ring(0, -60, 4, WT.small);
      // arms
      g += rib([[-19, -72], [-36, -58], [-33, -40]], [6, 5, 4]) + ring(-33, -38, 7);
      g += rib([[19, -72], [32, -60], [37, -72]], [6, 5, 4]) + ring(38, -73, 7);
      // head with a bucket helmet
      g += shape([[-17, -88], [17, -88], [17, -112], [-17, -112]]);
      g += shape([[-23, -108], [23, -108], [15, -132], [-15, -132]], WT.bold);
      g += shape(k.smooth([[-8, -132], [-4, -142], [0, -144], [4, -142], [8, -132]]), WT.small);
      for (const d of [-1, 1]) { g += ring(d * 7, -99, 5, WT.small); if (!dashed) g += k.dot(X(d * 6), Y(-98), 2.4 * m, INK); }
      if (!dashed) g += fine(pts([[-15, -108], [-3, -103]]), H) + fine(pts([[15, -108], [3, -103]]), H) + fine(pts([[-9, -91], [-5, -94], [-1, -91], [3, -94], [8, -91]]), H);
      return g;
    };
    s += bot(722, 668, 0.95) + bot(622, 600, 0.55) + bot(344, 558, 0.82, true);
    for (const [x, y] of [[66, 696], [152, 690], [672, 672], [766, 680], [330, 552], [545, 560]]) s += far([[x - 8, y], [x - 4, y - 9], [x, y], [x + 4, y - 11], [x + 8, y]], H);

    // something big is coming: only the bottom of it, in dots
    // ...two huge boots and the underside of a gear
    { const X = v => 505 + v * 2.4, Y = v => 540 + v * 2.4, pts = a => a.map(([u, v]) => [X(u), Y(v)]);
      const line = a => k.dotted(pts(a), 9, 2.1), poly = a => line(a.concat([a[0]]).flatMap((p, i, q) => i ? [...Array(12)].map((_, j) => [q[i - 1][0] + (p[0] - q[i - 1][0]) * j / 12, q[i - 1][1] + (p[1] - q[i - 1][1]) * j / 12]) : []));
      for (const d of [-1, 1]) {
        s += poly([[d * 7, -11], [d * 22, -11], [d * 32, -5], [d * 32, 1], [d * 6, 1]]);
        s += line(k.circ(d * 17, -24, 6, 30).concat([[d * 17 + 6, -24]]));
        s += line([[d * 11, -40], [d * 13, -30]]) + line([[d * 21, -40], [d * 21, -29]]) + line([[d * 13, -18], [d * 11, -11]]) + line([[d * 20, -18], [d * 19, -11]]);
      }
      s += poly([[-28, -52], [-20, -52], [-22, -45], [-15, -42], [-10, -47], [-4, -45], [-4, -38], [4, -38], [4, -45], [10, -47], [15, -42], [22, -45], [20, -52], [28, -52]]);
    }

    // ---------- an arrow that hit the rim ----------
    s += S(k.ribbon([[104, 604], [200, 730]], [3.5, 3.5]), WT.part, H);
    for (const side of [-1, 1]) {
      const ux = 0.606, uy = 0.796, at = (u, v) => [112 + ux * u - uy * v * side, 615 + uy * u + ux * v * side];
      s += S([at(0, 3), at(-12, 24), at(44, 22), at(62, 3)], WT.part, H);
      for (const u of [8, 22, 36]) s += fine([at(u + 8, 4), at(u - 5, 22)], H);
    }

    // ---------- the back of the shield ----------
    const CX = 425, CY = 1018;
    const oval = (rx, ry) => k.earc(CX, CY, rx, ry, 180, 360, 90);
    const top = (x, rx, ry) => CY - ry * Math.sqrt(Math.max(0, 1 - Math.pow((x - CX) / rx, 2)));
    s += S(oval(370, 440), WT.edge, H);
    s += L(oval(361, 431), WT.fine, H);
    s += L(oval(326, 394), WT.bold, H);
    for (let a = 186; a < 360; a += 12) { const x = CX + 345 * Math.cos(a * Math.PI / 180), y = CY + 413 * Math.sin(a * Math.PI / 180); s += C(x, y, 7, WT.small) + k.dot(x, y, 1.8, INK); }
    // planks, grain and knots
    const planks = [154, 244, 334, 425, 516, 606, 696];
    for (const x of planks) s += L([[x, top(x, 326, 394)], [x, CY]], WT.part, H);
    const grain = (x, a, b, lean = 5) => fine(k.smooth([[x, a], [x + lean, a + (b - a) * 0.33], [x - lean * 0.6, a + (b - a) * 0.66], [x + lean * 0.4, b]]), H);
    for (const [x, a, b] of [[124, 850, 940], [140, 905, 1014], [178, 780, 870], [222, 900, 1010], [266, 680, 752], [315, 690, 765], [355, 650, 750], [392, 640, 735], [448, 655, 760], [494, 690, 752], [538, 660, 748], [585, 690, 760], [628, 770, 880], [676, 890, 1000], [718, 850, 935], [462, 990, 1016], [362, 885, 1012], [490, 885, 1012]]) s += grain(x, a, b);
    for (const [x, y] of [[290, 708], [560, 958], [196, 838], [470, 690]]) s += fine(k.earc(x, y, 6, 11, 0, 360), { close: true, soft: false }) + fine(k.earc(x, y, 13, 21, 100, 440), { soft: false });

    // splintered hole where an arrowhead came through
    s += S([[622, 706], [637, 714], [650, 695], [655, 716], [678, 712], [664, 727], [682, 744], [658, 740], [654, 762], [642, 742], [620, 752], [630, 730], [610, 720], [628, 720]], WT.part, H);
    s += S([[651, 724], [606, 752], [622, 757], [612, 778], [658, 736]], WT.bold, H) + fine([[651, 726], [616, 753]], H);

    // ---------- the grip bar and its iron brackets ----------
    s += S([[150, 822], [700, 822], [700, 866], [150, 866]], WT.edge, H);
    s += fine(k.smooth([[190, 836], [215, 834], [235, 838]]), H) + grain(425, 824, 864, 1) + fine([[385, 851], [465, 848]], H) + fine([[402, 836], [448, 838]], H);
    for (const x of [134, 676]) {
      s += S([[x, 806], [x + 40, 806], [x + 40, 882], [x, 882]], WT.bold, H);
      for (const y of [818, 870]) s += C(x + 20, y, 7, WT.small) + fine([[x + 16, y - 4], [x + 24, y + 4]], H);
      s += L([[x, 832], [x + 40, 832]], WT.small, H) + L([[x, 856], [x + 40, 856]], WT.small, H);
    }

    // ---------- discoveries tucked behind the shield ----------
    // an apple under a strap
    s += P([[152, 922], [172, 908], [196, 914], [209, 940], [204, 975], [186, 1002], [166, 1008], [152, 1001], [138, 1008], [118, 1002], [100, 975], [95, 940], [108, 914], [132, 908], [152, 922]], WT.edge);
    s += L(k.smooth([[152, 922], [151, 902], [160, 888]]), WT.bold, H);
    s += P([[153, 904], [138, 888], [115, 888], [128, 904], [153, 904]], WT.part) + fine([[150, 902], [126, 892]], H);
    s += fine(k.smooth([[108, 948], [112, 930], [126, 920]]), H) + fine(k.smooth([[112, 962], [115, 972], [121, 982]]), H);
    s += S([[88, 960], [232, 952], [234, 975], [90, 983]], WT.part, H) + L([[96, 971], [226, 964]], WT.fine, { dash: "5 5", soft: false });
    s += C(97, 972, 5, WT.small) + C(226, 963, 5, WT.small);
    // a spare sock on a nail
    s += P([[668, 915], [706, 913], [708, 956], [722, 975], [746, 984], [744, 1004], [722, 1010], [692, 996], [672, 974], [668, 915]], WT.bold);
    s += L([[668, 929], [707, 927]], WT.small, H) + L([[668, 938], [707, 936]], WT.small, H);
    s += fine(k.smooth([[728, 981], [718, 995], [724, 1009]]), H) + fine(k.smooth([[672, 966], [688, 962], [697, 975]]), H);
    for (const x of [676, 684, 692, 700]) s += fine([[x, 917], [x, 927]], H);
    s += C(687, 911, 6, WT.part) + k.dot(687, 911, 2, INK);
    // a pouch with a passenger
    for (const d of [-1, 1]) s += C(425 + d * 21, 902, 14, WT.bold) + C(425 + d * 21, 903, 7, WT.fine);
    s += P([[401, 944], [401, 915], [412, 902], [425, 899], [438, 902], [449, 915], [449, 944], [401, 944]], WT.bold);
    for (const d of [-1, 1]) { s += C(425 + d * 10, 920, 7, WT.small) + k.dot(425 + d * 10, 918, 3.6, INK); for (const y of [932, 938]) s += fine([[425 + d * 8, 934], [425 + d * 36, y - 6]], H); }
    s += C(425, 932, 4, WT.small);
    s += P([[386, 940], [425, 947], [464, 940], [468, 990], [454, 1012], [425, 1016], [396, 1012], [382, 990], [386, 940]]);
    s += L(k.smooth([[392, 949], [425, 956], [458, 949]]), WT.fine, { dash: "5 4", soft: false });
    for (const d of [-1, 1]) s += P([[425 + d * 24, 938], [425 + d * 27, 950], [425 + d * 19, 954], [425 + d * 13, 948], [425 + d * 15, 940], [425 + d * 24, 938]], WT.part);
    s += S(k.gearPts(425, 983, 14, 9), WT.part, H) + C(425, 983, 5, WT.small);

    // ---------- my two hands ----------
    for (const d of [-1, 1]) {
      const X = x => 425 + d * x;                       // d: left or right; x counts outwards from the middle
      const Q = a => a.map(([x, y]) => [X(x), y]);
      // sleeve with folds
      s += S(Q([[86, 1018], [92, 958], [178, 950], [214, 1018]]), WT.edge, H);
      s += fine(k.smooth(Q([[96, 996], [128, 984], [146, 992]])), H) + fine(k.smooth(Q([[196, 1000], [170, 990], [150, 1000]])), H);
      // flared cuff with stitching and studs
      s += P(Q([[82, 966], [88, 930], [98, 892], [134, 884], [168, 890], [182, 928], [194, 958], [138, 972], [82, 966]]));
      s += L(k.smooth(Q([[90, 952], [138, 960], [184, 946]])), WT.small, H);
      s += L(k.smooth(Q([[96, 940], [137, 946], [176, 934]])), WT.fine, { dash: "5 4", soft: false });
      for (const [x, y] of [[104, 964], [137, 966], [170, 958]]) s += C(X(x), y - 0, 3.4, WT.fine);
      s += S(k.gearPts(X(136), 917, 12, 8), WT.part, H) + C(X(136), 917, 4, WT.fine);
      // back of the hand
      s += P(Q([[92, 896], [78, 868], [74, 828], [88, 806], [190, 806], [196, 848], [184, 882], [170, 898], [134, 890], [92, 896]]));
      // four fingers curled over the bar, each in two plates
      [[82, 0], [112, -8], [142, -6], [171, 4]].forEach(([x, dy]) => {
        s += P(Q([[x - 14, 846], [x - 15, 808 + dy], [x - 10, 788 + dy], [x, 782 + dy], [x + 11, 789 + dy], [x + 15, 808 + dy], [x + 14, 846], [x, 853], [x - 14, 846]]));
        s += L(k.smooth(Q([[x - 14, 809 + dy], [x, 815 + dy], [x + 14, 809 + dy]])), WT.part, H);
        s += fine(k.smooth(Q([[x - 14, 815 + dy], [x, 821 + dy], [x + 14, 815 + dy]])), H);
        s += fine(k.smooth(Q([[x - 7, 793 + dy], [x, 790 + dy], [x + 7, 793 + dy]])), H);
        s += C(X(x), 838, 3.5, WT.fine);
      });
      // thumb lying along the bar, pointing to the middle
      s += k.line(k.smooth(Q([[100, 854], [80, 850], [66, 842], [48, 842], [37, 852], [37, 866], [48, 877], [68, 879], [82, 890], [102, 896]])), { w: WT.edge, fill: "#fff", soft: false });
      s += fine(k.smooth(Q([[65, 844], [70, 861], [64, 878]])), H) + fine(k.smooth(Q([[46, 850], [55, 854], [56, 867], [47, 871]])), H);
      s += fine(k.smooth(Q([[83, 851], [89, 870], [86, 890]])), H);
      s += L(k.smooth(Q([[92, 868], [126, 876], [170, 864]])), WT.fine, { dash: "5 4", soft: false });
    }

    // ---------- a lookout on the rim ----------
    const bx = 262, by = top(262, 370, 440);
    for (const x of [-9, 9]) s += L([[bx + x, by - 14], [bx + x, by + 1]], WT.part, H) + L([[bx + x - 7, by + 4], [bx + x, by - 1], [bx + x + 7, by + 3]], WT.part, H);
    s += P([[bx - 18, by - 24], [bx - 50, by - 24], [bx - 46, by - 36], [bx - 16, by - 42]], WT.part);
    s += P([[bx - 24, by - 30], [bx - 14, by - 50], [bx, by - 62], [bx + 6, by - 76], [bx + 22, by - 78], [bx + 30, by - 66], [bx + 27, by - 50], [bx + 24, by - 28], [bx + 6, by - 12], [bx - 14, by - 15], [bx - 24, by - 30]], WT.bold);
    s += S([[bx + 29, by - 68], [bx + 45, by - 62], [bx + 29, by - 57]], WT.part, H) + C(bx + 19, by - 66, 4.5, WT.small) + k.dot(bx + 20.5, by - 66, 2.6, INK);
    s += P([[bx - 16, by - 36], [bx + 4, by - 46], [bx + 14, by - 34], [bx - 2, by - 24], [bx - 26, by - 24], [bx - 16, by - 36]], WT.part);
    s += fine([[bx - 14, by - 30], [bx + 4, by - 34]], H) + L([[bx + 8, by - 77], [bx + 4, by - 88]], WT.small, H) + L([[bx + 15, by - 78], [bx + 16, by - 90]], WT.small, H);
    return s;
  }
};
