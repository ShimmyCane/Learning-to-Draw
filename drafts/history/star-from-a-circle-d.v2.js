// Gear Duel: a two-player pencil game on a great gear. Take turns joining two bolts (lines never cross);
// whoever closes a triangle draws their sign in it. A fox draws stars, a frog draws rings.
module.exports = {
  rc: { cat: "K", type: 93, level: 2, title: "Gear Duel", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const { WT, INK, PREV } = k;
    let s = "";
    const L = (p, w = WT.part, o = {}) => k.line(p, Object.assign({ w }, o));
    const S = (p, w = WT.part, o = {}) => k.solid(p, Object.assign({ w }, o));
    const H = { soft: false };
    const rad = a => a * Math.PI / 180;
    const P = (x, y, r, a) => [x + r * Math.cos(rad(a)), y + r * Math.sin(rad(a))];
    const C = (x, y, r, w = WT.part, o = {}) => S(k.circ(x, y, r), w, o);
    const E = (x, y, rx, ry, rot = 0) => { const c = Math.cos(rad(rot)), n = Math.sin(rad(rot)); return k.earc(0, 0, rx, ry, 0, 360, 36).map(p => [x + p[0] * c - p[1] * n, y + p[0] * n + p[1] * c]); };
    const R = (pts, w, o) => S(k.ribbon(pts, w), o || WT.bold);

    const gear = (x, y, r, teeth, w, turn = 0) => {
      const o = [], q = 360 / teeth, top = r + Math.min(24, r * 0.3);
      for (let i = 0; i < teeth; i++) [[0, r], [q * 0.17, top], [q * 0.48, top], [q * 0.65, r]].forEach(([da, rr]) => o.push(P(x, y, rr, turn + i * q + da)));
      return S(o, w, H);
    };
    const CX = 425, CY = 472, RT = 232;                  // the board
    // small gears, in pairs that really mesh: same tooth size, a tooth opposite a gap
    const pinion = (x, y, r, n, h, turn) => {
      const o = [], q = 360 / n;
      for (let i = 0; i < n; i++) [[0, r], [q * 0.17, r + h], [q * 0.48, r + h], [q * 0.65, r]].forEach(([da, rr]) => o.push(P(x, y, rr, turn + i * q + da)));
      let g = S(o, WT.bold, H) + C(x, y, r * 0.68, WT.part);
      for (let a = 20; a < 360; a += 72) g += S(k.ribbon([P(x, y, r * 0.22, a), P(x, y, r * 0.62, a)], [r * 0.09, r * 0.07]), WT.small);
      return g + C(x, y, r * 0.24, WT.part) + k.dot(x, y, r * 0.09, INK);
    };
    const pair = (x, y, r, n, h, dir, n2) => {
      const p1 = r + h / 2, p2 = p1 * n2 / n, [x2, y2] = P(x, y, p1 + p2 + 1, dir);
      return pinion(x, y, r, n, h, dir - 0.325 * 360 / n) + pinion(x2, y2, p2 - h / 2, n2, h, dir + 180 - 0.825 * 360 / n2);
    };
    s += pair(114, 258, 46, 12, 13, 84, 8);
    s += pair(752, 614, 30, 10, 10, -90, 7);
    // ---------- the board ----------
    s += gear(CX, CY, 254, 26, WT.edge, 3) + C(CX, CY, RT + 12, WT.bold) + C(CX, CY, RT, WT.part);
    for (let a = 9; a < 360; a += 18) { const [x, y] = P(CX, CY, 244, a); s += C(x, y, 4.5, WT.small) + L([[x - 3, y + 1], [x + 3, y - 1]], WT.fine, H); }

    // the bolts: ten outside, five inside, one in the middle
    const O = [], I = [];
    for (let i = 0; i < 10; i++) O.push(P(CX, CY, 198, -90 + i * 36));
    for (let i = 0; i < 5; i++) I.push(P(CX, CY, 102, -54 + i * 72));
    const M = [CX, CY];
    // an opening already played: one triangle won with a star, one with a ring, one side waiting
    const join = (a, b) => L([a, b], WT.bold, H);
    s += join(O[0], O[1]) + join(O[1], I[0]) + join(I[0], O[0]);
    s += join(O[6], O[7]) + join(O[7], I[3]) + join(I[3], O[6]);
    s += join(M, I[1]) + join(M, I[2]);
    const mid = (a, b, c) => [(a[0] + b[0] + c[0]) / 3, (a[1] + b[1] + c[1]) / 3];
    const m1 = mid(O[0], O[1], I[0]), m2 = mid(O[6], O[7], I[3]);
    s += S(k.starPts(m1[0], m1[1] + 1, 21, 9), WT.bold, H) + C(m2[0], m2[1], 16, WT.bold) + C(m2[0], m2[1], 10, WT.small);
    for (const [x, y] of [...O, ...I, M]) {
      const hex = []; for (let a = 0; a < 360; a += 60) hex.push(P(x, y, 13, a + 12));
      s += C(x, y, 16, WT.small) + S(hex, WT.bold, H) + k.dot(x, y, 5, INK);
    }

    // ---------- a mouse referee on top right, a snail on the gear's left ----------
    const mouse = (x, y) => {
      let o = "";
      o += L(k.smooth([[x + 18, y + 38], [x + 40, y + 40], [x + 40, y + 20], [x + 50, y + 12]]), WT.bold);
      o += S([[x - 20, y + 42], [x - 22, y + 18], [x - 10, y - 2], [x + 10, y - 2], [x + 22, y + 18], [x + 20, y + 42]], WT.bold);
      o += L(k.earc(x, y + 26, 10, 15, 100, 260), WT.fine);
      for (const sg of [-1, 1]) o += C(x + sg * 20, y - 36, 14, WT.bold) + C(x + sg * 20, y - 36, 8, WT.fine);
      o += S([[x - 22, y - 22], [x - 12, y - 38], [x + 12, y - 38], [x + 22, y - 22], [x + 12, y - 8], [x, y + 1], [x - 12, y - 8]], WT.bold);
      o += k.dot(x - 8, y - 23, 3, INK) + k.dot(x + 8, y - 23, 3, INK) + S(E(x, y - 6, 5, 3.5), WT.part);
      for (const sg of [-1, 1]) o += L([[x + sg * 7, y - 8], [x + sg * 30, y - 13]], WT.fine) + L([[x + sg * 7, y - 6], [x + sg * 29, y - 3]], WT.fine) + S(E(x + sg * 12, y + 43, 10, 5), WT.part);
      // the referee's flag
      o += L([[x - 38, y + 36], [x - 38, y - 58]], WT.part, H) + S([[x - 38, y - 58], [x - 22, y - 62], [x - 6, y - 54], [x + 6, y - 60], [x + 4, y - 50], [x - 8, y - 44], [x - 22, y - 50], [x - 38, y - 46]], WT.part);
      o += R([[x - 16, y + 10], [x - 28, y + 22], [x - 36, y + 18]], [5, 4, 3.5], WT.part) + C(x - 38, y + 17, 5, WT.part);
      return o;
    };
    s += S([[706, 308], [796, 308], [796, 320], [706, 320]], WT.bold, H) + L([[794, 320], [794, 361], [748, 320]], WT.part, H) + mouse(744, 260);

    // ---------- the fox (stars) ----------
    // (the fox stands a little to the right of where his points say)
    const fox = (() => {
      const mv = p => p.map(q => [q[0] + 24, q[1]]);
      const L0 = L, S0 = S, C0 = C, R0 = R, gear0 = gear;
      return { L: (p, w, o) => L0(mv(p), w, o), S: (p, w, o) => S0(mv(p), w, o), C: (x, y, r, w, o) => C0(x + 24, y, r, w, o), R: (p, ws, o) => R0(mv(p), ws, o), gear: (x, y, r, n, w) => gear0(x + 24, y, r, n, w), dot: (x, y, r, c) => k.dot(x + 24, y, r, c) };
    })();
    const drawFox = ({ L, S, C, R, gear, dot }) => {
      let o = "";
      // tail
      o += R([[108, 892], [75, 905], [63, 870], [66, 830], [88, 800]], [12, 20, 24, 18, 3]);
      o += L([[52, 842], [62, 836], [65, 846], [74, 838], [78, 848], [86, 832]], WT.part, H) + L([[62, 878], [70, 884]], WT.fine) + L([[58, 862], [68, 866]], WT.fine);
      // legs and boots
      for (const [x, d] of [[112, -1], [160, 1]]) {
        o += R([[x, 900], [x + d * 6, 945], [x + d * 5, 978]], [17, 13, 10]);
        o += S([[x + d * 5 - 14, 968], [x + d * 5 + 12, 968], [x + d * 5 + 14, 988], [x + d * 5 + 32, 995], [x + d * 5 + 33, 1008], [x + d * 5 - 14, 1008]], WT.bold);
        o += L([[x + d * 5 - 14, 977], [x + d * 5 + 13, 977]], WT.part, H) + L([[x + d * 5 - 13, 1002], [x + d * 5 + 32, 1002]], WT.fine, H);
      }
      // tunic, belt, gear buckle
      o += S([[113, 810], [137, 803], [162, 810], [172, 850], [168, 875], [184, 925], [163, 918], [150, 932], [136, 919], [121, 932], [110, 918], [89, 925], [104, 875], [102, 850]], WT.bold);
      o += S([[103, 866], [137, 872], [171, 866], [170, 880], [137, 886], [104, 880]], WT.part) + gear(137, 879, 10, 8, WT.part) + C(137, 879, 4, WT.small);
      o += L([[137, 887], [136, 918]], WT.small) + L([[120, 892], [112, 915]], WT.fine) + L([[154, 892], [163, 915]], WT.fine);
      o += L([[120, 815], [137, 842], [154, 815]], WT.part);
      // head
      for (const sg of [-1, 1]) {
        o += S([[137 + sg * 18, 718], [137 + sg * 52, 668], [137 + sg * 54, 700], [137 + sg * 48, 745]], WT.bold);
        o += L([[137 + sg * 29, 717], [137 + sg * 45, 690], [137 + sg * 44, 728]], WT.small);
      }
      o += S([[137, 712], [164, 716], [182, 734], [186, 758], [204, 778], [183, 782], [178, 795], [164, 796], [152, 812], [137, 818], [122, 812], [110, 796], [96, 795], [91, 782], [70, 778], [88, 758], [92, 734], [110, 716]], WT.bold);
      o += L([[91, 766], [112, 770], [124, 780], [132, 762], [137, 746]], WT.part) + L([[183, 766], [162, 770], [150, 780], [142, 762], [137, 746]], WT.part);
      for (const sg of [-1, 1]) o += S(E(137 + sg * 19, 750, 6, 8), WT.part) + C(137 + sg * 18, 752, 3.5, WT.small, { fill: INK }) + L([[137 + sg * 9, 737], [137 + sg * 29, 734 + 6]], WT.part);
      o += S([[129, 788], [137, 785], [145, 788], [137, 797]], WT.bold, { fill: "#555" }) + L([[137, 797], [137, 803]], WT.small, H) + L([[124, 801], [137, 806], [152, 798]], WT.part);
      return o;
    };
    // the fox's pencil arm, pointing at the board
    const pencil = (x0, y0, x1, y1) => {
      const l = Math.hypot(x1 - x0, y1 - y0), ux = (x1 - x0) / l, uy = (y1 - y0) / l;
      const q = (a, b) => [x0 + ux * a - uy * b, y0 + uy * a + ux * b];
      return S([q(0, -8), q(l - 24, -8), q(l, 0), q(l - 24, 8), q(0, 8)], WT.bold, H) + L([q(0, 0), q(l - 24, 0)], WT.fine, H) + L([q(l - 24, -8), q(l - 21, 0), q(l - 24, 8)], WT.small, H) + S([q(l - 8, -3), q(l, 0), q(l - 8, 3)], WT.small, { soft: false, fill: INK }) + S([q(0, -8), q(-12, -8), q(-12, 8), q(0, 8)], WT.part, H);
    };
    s += drawFox(fox);
    s += R([[141, 828], [104, 846], [78, 830], [72, 794]], [15, 12, 10, 8]) + L([[64, 809], [83, 811]], WT.part);
    s += pencil(69, 812, 69, 668);
    s += S([[58, 794], [59, 778], [70, 772], [82, 778], [84, 792], [76, 801], [64, 801]], WT.bold) + L([[68, 779], [82, 783]], WT.small) + L([[68, 789], [83, 791]], WT.small);

    // ---------- the frog (rings) ----------
    const frog = () => {
      const x = 694;
      let o = "";
      // folded legs and webbed feet
      for (const d of [-1, 1]) {
        o += R([[x + d * 30, 915], [x + d * 60, 930], [x + d * 62, 962], [x + d * 46, 993]], [18, 16, 12, 8]);
        o += S([[x + d * 32, 988], [x + d * 62, 988], [x + d * 82, 996], [x + d * 78, 1005], [x + d * 66, 1000], [x + d * 64, 1012], [x + d * 52, 1005], [x + d * 40, 1014], [x + d * 28, 1002]], WT.bold);
      }
      o += S([[x - 30, 808], [x + 30, 808], [x + 50, 858], [x + 52, 915], [x + 34, 955], [x, 966], [x - 34, 955], [x - 52, 915], [x - 50, 858]], WT.bold);
      o += L([[x - 22, 852], [x - 32, 900], [x - 20, 942], [x, 950], [x + 20, 942], [x + 32, 900], [x + 22, 852]], WT.part);
      [912, 932].forEach(y => { o += L([[x - 22, y - 2], [x, y + 4], [x + 22, y - 2]], WT.fine); });
      // the scarf
      o += S([[x - 40, 822], [x, 835], [x + 40, 822], [x + 44, 843], [x, 857], [x - 44, 843]], WT.bold) + S([[x + 20, 852], [x + 40, 848], [x + 56, 896], [x + 40, 888], [x + 32, 902]], WT.part) + L([[x + 36, 862], [x + 45, 885]], WT.fine);
      // head with eyes on top
      o += S([[x - 66, 786], [x - 58, 757], [x - 45, 740], [x - 38, 714], [x - 19, 710], [x - 9, 732], [x, 736], [x + 9, 732], [x + 19, 710], [x + 38, 714], [x + 45, 740], [x + 58, 757], [x + 66, 786], [x + 48, 815], [x, 828], [x - 48, 815]], WT.bold);
      for (const d of [-1, 1]) o += C(x + d * 27, 731, 14, WT.part) + C(x + d * 25, 734, 6, WT.small, { fill: INK }) + k.dot(x + d * 27, 731, 2, "#fff") + L(k.earc(x + d * 27, 731, 19, 19, 200, 340), WT.small) + L(k.earc(x + d * 45, 781, 9, 7, 0, 360), WT.fine);
      o += L([[x - 48, 777], [x - 26, 796], [x, 802], [x + 26, 796], [x + 48, 777]], WT.bold) + L([[x - 52, 773], [x - 45, 781]], WT.part) + L([[x + 52, 773], [x + 45, 781]], WT.part);
      o += k.dot(x - 6, 762, 2, INK) + k.dot(x + 6, 762, 2, INK);
      [[x - 30, 756], [x + 34, 752], [x + 22, 748]].forEach(([a, b]) => { o += L(k.circ(a, b, 3), WT.fine); });
      return o;
    };
    s += frog();
    // the frog's pencil arm
    const webbed = (x, y, d) => S([[x - 8, y + 10], [x - 15, y - 2], [x - 12, y - 14], [x - 5, y - 6], [x - 1, y - 18], [x + 5, y - 6], [x + 13, y - 14], [x + 13, y - 1], [x + 8, y + 11]], WT.bold);
    s += R([[730, 858], [762, 862], [780, 830], [778, 792]], [15, 12, 10, 8]) + pencil(778, 810, 778, 668) + webbed(777, 786, 1);
    // the other hands rest on their hips
    s += R([[181, 826], [209, 850], [188, 868]], [12, 9, 8]) + C(186, 866, 11, WT.bold) + L([[179, 862], [190, 859]], WT.small) + L([[178, 870], [190, 868]], WT.small);
    s += R([[658, 858], [632, 884], [652, 908]], [14, 11, 8]) + webbed(655, 912, -1);
    // ground under the players
    for (const [a, b] of [[50, 256], [594, 800]]) s += L([[a, 1018], [b, 1018]], WT.part, H);
    

    // ---------- the players wear their signs ----------
    s += S(k.starPts(161, 849, 15, 6.5), WT.bold, H) + C(694, 887, 14, WT.bold) + C(694, 887, 8, WT.part);

    // ---------- how to play, in pictures: take turns, close a triangle, never cross, most signs wins ----------
    const foxIcon = (x, y) => S([[x - 6, y - 7], [x - 17, y - 18], [x - 15, y - 2], [x - 20, y + 5], [x - 8, y + 7], [x, y + 16], [x + 8, y + 7], [x + 20, y + 5], [x + 15, y - 2], [x + 17, y - 18], [x + 6, y - 7]], WT.part, H) +
      k.dot(x - 6, y, 2, INK) + k.dot(x + 6, y, 2, INK) + S([[x - 3.5, y + 9], [x + 3.5, y + 9], [x, y + 14]], WT.small, { soft: false, fill: INK });
    const frogIcon = (x, y) => S(E(x, y + 3, 19, 13), WT.part) + [-1, 1].map(d => C(x + d * 9, y - 9, 6.5, WT.part) + k.dot(x + d * 9, y - 9, 2.2, INK)).join("") + L([[x - 11, y + 5], [x, y + 10], [x + 11, y + 5]], WT.part);
    const star = (x, y, r = 11) => S(k.starPts(x, y, r, r * 0.45), WT.part, H);
    const ring = (x, y, r = 10) => C(x, y, r, WT.part) + C(x, y, r * 0.55, WT.small);
    const box = (x, y, w, h) => S([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], WT.bold, H);
    const bolt = p => C(p[0], p[1], 6, WT.part) + k.dot(p[0], p[1], 2.2, INK);
    // one, two, three: fox draws a side, frog draws a side, fox closes it and gets a star
    for (let n = 1; n <= 3; n++) {
      const x = 248 + (n - 1) * 121, y = 754;
      s += box(x, y, 112, 126) + k.text(x + 14, y + 22, String(n), { size: 20, anchor: "middle", font: "gear", weight: 700 });
      s += n === 2 ? frogIcon(x + 62, y + 27) : foxIcon(x + 62, y + 25);
      const a = [x + 56, y + 57], b = [x + 22, y + 112], c = [x + 90, y + 112];
      s += L([a, b], WT.bold, H) + (n > 1 ? L([a, c], WT.bold, H) : "") + (n > 2 ? L([b, c], WT.bold, H) + star(x + 56, y + 95) : "");
      // the line just drawn has a pencil on it
      const tip = n === 1 ? [x + 39, y + 84.5] : n === 2 ? [x + 73, y + 84.5] : [x + 70, y + 112];
      s += bolt(a) + bolt(b) + bolt(c) + (n < 3 ? pencil(tip[0] + 22, tip[1] - 24, tip[0], tip[1]) : pencil(x + 102, y + 76, tip[0], tip[1]));
    }
    // lines never cross
    {
      const x = 248, y = 892;
      s += box(x, y, 112, 120);
      const p = [[x + 24, y + 38], [x + 88, y + 38], [x + 24, y + 102], [x + 88, y + 102]];
      s += L([p[0], p[3]], WT.bold, H) + L([p[1], p[2]], WT.bold, H) + p.map(bolt).join("");
      const mx = x + 56, my = y + 70;
      // a big cross over the crossing
      const q = [[-20, -12], [-12, -20], [0, -8], [12, -20], [20, -12], [8, 0], [20, 12], [12, 20], [0, 8], [-12, 20], [-20, 12], [-8, 0], [-20, -12]];
      s += S(q.map(([u, v]) => [mx + u, my + v]), WT.edge, H);
    }
    // when the board is full: the most signs wins the crown
    {
      const x = 369, y = 892;
      s += box(x, y, 233, 120);
      s += foxIcon(x + 34, y + 45) + S([[x + 20, y + 26], [x + 18, y + 8], [x + 27, y + 17], [x + 34, y + 6], [x + 41, y + 17], [x + 50, y + 8], [x + 48, y + 26]], WT.bold, H);
      for (let i = 0; i < 4; i++) s += star(x + 82 + i * 38, y + 42, 14);
      s += L([[x + 10, y + 70], [x + 223, y + 70]], WT.fine, H);
      s += frogIcon(x + 34, y + 95);
      for (let i = 0; i < 2; i++) s += ring(x + 82 + i * 38, y + 95, 12);
    }

    return s;
  }
};
