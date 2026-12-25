// Hat Shop: a two-player pencil game. Take turns drawing your kind of hat in the cupboard.
// A hat cannot float: it goes on the bottom shelf or above a hat. When all 20 places are full, most threes in a row wins.
module.exports = {
  rc: { cat: "K", type: 95, level: 2, title: "Hat Shop", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const { WT, INK, PREV } = k;
    let s = "";
    const L = (p, w = WT.part, o = {}) => k.line(p, Object.assign({ w }, o));
    const S = (p, w = WT.part, o = {}) => k.solid(p, Object.assign({ w }, o));
    const H = { soft: false };
    const C = (x, y, r, w = WT.part) => S(k.circ(x, y, r), w);
    const E = (x, y, rx, ry, w = WT.part) => S(k.earc(x, y, rx, ry, 0, 360, 36), w);
    const box = (x, y, w, h, wt = WT.bold) => S([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], wt, H);

    // the two hats: (x, y) is the middle of the brim's underside, z the size
    const topHat = (x, y, z = 1, w = WT.bold) => {
      const p = (a, b) => [x + a * z, y + b * z];
      return E(x, y - 8 * z, 36 * z, 9 * z, w) + S([p(-22, -10), p(-26, -58), p(0, -63), p(26, -58), p(22, -10), p(0, -6)], w) +
        L([p(-26, -58), p(0, -53), p(26, -58)], WT.small) + L([p(-23, -24), p(0, -20), p(23, -24)], WT.part) + L([p(-23, -17), p(0, -13), p(23, -17)], WT.small);
    };
    const cone = (x, y, z = 1, w = WT.bold) => {
      const p = (a, b) => [x + a * z, y + b * z];
      return S([p(-27, -6), p(0, -62), p(27, -6), p(13, -1), p(0, 0), p(-13, -1)], w, H) + L([p(-17, -27), p(0, -21), p(17, -27)], WT.part) +
        L([p(-9, -43), p(0, -40), p(9, -43)], WT.part) + C(x, y - 66 * z, 8 * z, WT.part);
    };

    // ---------- the cupboard ----------
    const X0 = 62, CW = 110, NC = 5, X1 = X0 + CW * NC, Y0 = 290, RH = 102;
    s += S([[52, 290], [70, 262], [150, 250], [240, 214], [337, 200], [434, 214], [524, 250], [604, 262], [622, 290]], WT.edge);
    s += L([[78, 280], [160, 268], [250, 232], [337, 218], [424, 232], [514, 268], [596, 280]], WT.small);
    s += C(337, 251, 27, WT.part) + topHat(337, 268, 0.55, WT.part);
    for (const d of [-1, 1]) s += L(k.smooth([[337 + d * 44, 262], [337 + d * 80, 246], [337 + d * 112, 262], [337 + d * 96, 272], [337 + d * 88, 262]]), WT.part);
    s += box(X0 - 8, Y0, CW * NC + 16, RH * 4 + 36, WT.edge) + box(X0, Y0 + 8, CW * NC, RH * 4, WT.part);
    for (let r = 1; r <= 4; r++) {                       // shelves with a scalloped edge
      const y = Y0 + 8 + r * RH;
      s += box(X0, y - 12, CW * NC, 12, WT.bold);
      for (let x = X0; x < X1; x += 22) s += L(k.earc(x + 11, y, 11, 6, 0, 180, 8), WT.fine);
    }
    for (let c = 1; c < NC; c++) for (let y = Y0 + 16; y < Y0 + RH * 4 - 8; y += 16) s += L([[X0 + c * CW, y], [X0 + c * CW, y + 4]], WT.fine, H);
    const spot = (c, r) => [X0 + c * CW + CW / 2, Y0 + 8 + (4 - r) * RH - 12];   // r 0 = bottom shelf
    for (let c = 0; c < NC; c++) for (let r = 0; r < 4; r++) {   // a little peg waiting for a hat
      const [x, y] = spot(c, r);
      s += S([[x - 12, y], [x - 5, y - 6], [x - 4, y - 17], [x + 4, y - 17], [x + 5, y - 6], [x + 12, y]], WT.small, H) + C(x, y - 22, 7, WT.small);
    }
    s += cone(...spot(1, 0), 1.2) + topHat(...spot(2, 0), 1.2) + cone(...spot(2, 1), 1.2) + topHat(...spot(3, 0), 1.2);
    for (const x of [X0 + 8, X1 - 40]) s += S([[x, Y0 + RH * 4 + 36], [x + 32, Y0 + RH * 4 + 36], [x + 22, Y0 + RH * 4 + 56], [x + 10, Y0 + RH * 4 + 56]], WT.bold, H);

    // ---------- the hatters ----------
    const FL = 1012;
    s += L([[50, FL], [622, FL]], WT.part, H);
    for (let x = 80; x < 620; x += 74) s += L([[x, FL], [x - 8, FL + 7]], WT.fine, H);
    const pencil = (x0, y0, x1, y1) => {
      const l = Math.hypot(x1 - x0, y1 - y0), ux = (x1 - x0) / l, uy = (y1 - y0) / l;
      const q = (a, b) => [x0 + ux * a - uy * b, y0 + uy * a + ux * b];
      return S([q(0, -7), q(l - 18, -7), q(l, 0), q(l - 18, 7), q(0, 7)], WT.bold, H) + L([q(l - 18, -7), q(l - 15, 0), q(l - 18, 7)], WT.small, H) + L([q(8, -7), q(8, 7)], WT.small, H) + k.dot(...q(l - 3, 0), 2.5, INK);
    };
    // duck (party hats)
    const duck = () => {
      let o = "";
      for (const d of [-1, 1]) o += L([[138 + d * 20, 975], [138 + d * 24, 1000]], WT.bold) + S([[138 + d * 24 - 8, 996], [138 + d * 24 + 8, 996], [138 + d * 24 + 24, 1012], [138 + d * 24 + 6, 1007], [138 + d * 24, 1012], [138 + d * 24 - 7, 1007], [138 + d * 24 - 22, 1012]], WT.bold, H);
      o += S([[112, 878], [96, 910], [86, 945], [64, 935], [80, 970], [110, 988], [140, 992], [175, 982], [194, 950], [188, 910], [164, 878]], WT.edge);
      for (const y of [940, 955, 970]) o += L(k.earc(138, y - 12, 22, 14, 40, 140, 8), WT.fine);
      o += S([[138, 800], [167, 807], [182, 830], [180, 860], [165, 882], [138, 890], [111, 882], [96, 860], [94, 830], [109, 807]], WT.edge);
      for (const d of [-1, 1]) o += C(138 + d * 18, 832, 10, WT.part) + k.dot(138 + d * 16, 834, 4.5, INK);
      o += S([[112, 854], [138, 846], [164, 854], [158, 868], [138, 874], [118, 868]], WT.bold) + L([[115, 857], [138, 861], [161, 857]], WT.part) + k.dot(131, 853, 2, INK) + k.dot(145, 853, 2, INK);
      o += cone(138, 807, 0.95);
      o += S([[108, 893], [138, 906], [168, 893], [166, 908], [138, 919], [110, 908]], WT.part);
      o += S([[178, 905], [205, 920], [228, 902], [238, 884], [250, 894], [236, 930], [208, 948], [180, 940]], WT.bold) + pencil(238, 912, 262, 838) + C(240, 896, 10, WT.bold);
      o += S([[98, 910], [76, 920], [68, 900], [80, 906], [78, 890], [90, 902], [106, 895]], WT.bold);
      return o;
    };
    // walrus (top hats)
    const walrus = () => {
      const x = 530; let o = "";
      for (const d of [-1, 1]) o += S([[x + d * 35, 980], [x + d * 66, 988], [x + d * 82, 1012], [x + d * 55, 1008], [x + d * 30, 1012], [x + d * 20, 995]], WT.bold);
      o += S([[x - 44, 860], [x - 62, 915], [x - 66, 965], [x - 40, 996], [x, 1002], [x + 40, 996], [x + 66, 965], [x + 62, 915], [x + 44, 860]], WT.edge);
      o += S([[x - 30, 892], [x - 40, 940], [x - 26, 985], [x, 992], [x + 26, 985], [x + 40, 940], [x + 30, 892]], WT.part);
      for (const y of [915, 945, 972]) o += C(x, y, 5, WT.small) + k.dot(x, y, 1.5, INK);
      o += S([[x, 806], [x + 34, 812], [x + 50, 842], [x + 52, 874], [x + 32, 898], [x, 902], [x - 32, 898], [x - 52, 874], [x - 50, 842], [x - 34, 812]], WT.edge);
      for (const d of [-1, 1]) o += C(x + d * 18, 836, 8, WT.part) + k.dot(x + d * 17, 837, 4, INK) + L(k.earc(x + d * 18, 833, 13, 12, 215, 325, 8), WT.part);
      for (const d of [-1, 1]) o += S([[x + d * 10, 876], [x + d * 24, 880], [x + d * 22, 915], [x + d * 16, 936], [x + d * 12, 912]], WT.part);
      for (const d of [-1, 1]) { o += E(x + d * 20, 870, 24, 18, WT.bold); [[10, -5], [22, -3], [32, -5], [14, 6], [27, 5]].forEach(([a, b]) => o += k.dot(x + d * a, 870 + b, 1.6, INK)); }
      o += E(x, 855, 13, 8, WT.bold);
      o += topHat(x, 816, 0.9);
      o += S([[x - 48, 910], [x - 82, 915], [x - 98, 880], [x - 100, 855], [x - 82, 858], [x - 74, 888], [x - 52, 890]], WT.bold) + pencil(x - 88, 880, x - 112, 808) + C(x - 90, 860, 11, WT.bold);
      o += S([[x + 50, 910], [x + 76, 930], [x + 90, 970], [x + 74, 978], [x + 62, 955], [x + 50, 945]], WT.bold);
      return o;
    };
    s += duck() + walrus();
    // hat boxes between them
    const hbox = (x, y, w, h, stripes) => {
      let o = S([[x, y], [x + w, y], [x + w - 3, y + h], [x + 3, y + h]], WT.bold, H) + box(x - 5, y - 10, w + 10, 14, WT.bold);
      for (let a = x + 14; a < x + w - 6; a += stripes) o += L([[a, y + 7], [a, y + h - 4]], WT.fine, H);
      return o;
    };
    s += hbox(290, 960, 104, 50, 18) + hbox(303, 916, 78, 32, 12) + L(k.smooth([[318, 905], [332, 890], [342, 904], [354, 890], [368, 905]]), WT.part);

    // ---------- picture cards down the side ----------
    const CXL = 640, W = 158;
    const duckI = (x, y) => S(k.earc(x, y, 14, 14, 0, 360, 24), WT.part) + k.dot(x - 5, y - 2, 2, INK) + k.dot(x + 5, y - 2, 2, INK) + S([[x - 9, y + 5], [x, y + 2], [x + 9, y + 5], [x, y + 11]], WT.part) + cone(x, y - 11, 0.34, WT.small);
    const walI = (x, y) => S(k.earc(x, y, 16, 14, 0, 360, 24), WT.part) + k.dot(x - 6, y - 4, 2, INK) + k.dot(x + 6, y - 4, 2, INK) + [-1, 1].map(d => S([[x + d * 4, y + 8], [x + d * 9, y + 8], [x + d * 7, y + 20]], WT.small, H) + E(x + d * 7, y + 6, 9, 6, WT.small)).join("") + topHat(x, y - 9, 0.34, WT.small);
    const shelves = (y) => [70, 118].map(b => box(CXL + 10, y + b, 138, 6, WT.part)).join("");
    const at = (y, c, r) => [CXL + 33 + c * 46, y + 118 - r * 48];
    const mini = (y, list) => list.map(([t, c, r]) => (t ? topHat : cone)(...at(y, c, r), 0.55, WT.part)).join("");
    const hand = (y, c, r) => { const [x, b] = at(y, c, r); return pencil(x + 33, b - 46, x + 14, b - 20); };
    for (let n = 1; n <= 3; n++) {
      const y = 200 + (n - 1) * 152;
      s += box(CXL, y, W, 142) + shelves(y) + k.text(CXL + 15, y + 23, String(n), { size: 20, anchor: "middle", font: "gear", weight: 700 }) + (n === 2 ? walI(CXL + 133, y + 42) : duckI(CXL + 133, y + 42));
      const hats = [[0, 0, 0]];
      if (n > 1) hats.push([1, 1, 0]);
      if (n === 1) s += mini(y, hats) + hand(y, 0, 0);
      else if (n === 2) s += mini(y, hats) + hand(y, 1, 0);
      else s += mini(y, [[0, 0, 0], [0, 1, 0], [0, 2, 0], [1, 0, 1], [1, 1, 1]]) + L([[CXL + 10, y + 103], [CXL + 148, y + 103]], WT.edge, H) + pencil(CXL + 150, y + 70, CXL + 137, y + 101);
    }
    // a hat cannot float
    const cross = (x, y, z) => S([[-20, -12], [-12, -20], [0, -8], [12, -20], [20, -12], [8, 0], [20, 12], [12, 20], [0, 8], [-12, 20], [-20, 12], [-8, 0]].map(([a, b]) => [x + a * z, y + b * z]), WT.bold, H);
    s += box(CXL, 656, W, 142) + shelves(656) + mini(656, [[0, 0, 0], [1, 1, 1]]) + cross(CXL + 118, 690, 1);
    for (const d of [-14, 0, 14]) s += L([[CXL + 79 + d, 745], [CXL + 79 + d, 765]], WT.small, H);
    // all full: most threes in a row wins
    {
      const y = 810;
      s += box(CXL, y, W, 202);
      const trio = (ty, f) => [0, 1, 2].map(i => f(CXL + 68 + i * 30, ty, 0.42, WT.part)).join("") + L([[CXL + 50, ty - 12], [CXL + 150, ty - 12]], WT.part, H);
      s += S([[CXL + 14, y + 40], [CXL + 10, y + 14], [CXL + 22, y + 26], [CXL + 29, y + 8], [CXL + 36, y + 26], [CXL + 48, y + 14], [CXL + 44, y + 40]], WT.bold, H);
      s += duckI(CXL + 29, y + 79) + trio(y + 50, cone) + trio(y + 91, cone);
      s += L([[CXL + 10, y + 112], [CXL + 148, y + 112]], WT.fine, H);
      s += walI(CXL + 29, y + 160) + trio(y + 172, topHat);
    }
    return s;
  }
};
