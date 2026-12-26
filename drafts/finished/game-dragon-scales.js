// Dragon Scales: take turns drawing 1, 2 or 3 scales, tail to nose. Whoever must draw the flame by the nose loses.
// 29 places to draw (28 dashed scales and the flame), blank at the start, so the second player has the winning line, not the first.
module.exports = {
  rc: { cat: "K", type: 96, level: 2, title: "Dragon Scales", how: "Take turns: draw 1, 2 or 3 scales, tail first.", inspired: "Felix Gear Wars" },
  draw(k) {
    const { WT, INK, PREV } = k;
    let s = "";
    const H = { soft: false };
    const L = (p, w = WT.part, o = {}) => k.line(p, Object.assign({ w }, o));
    const S = (p, w = WT.part, o = {}) => k.solid(p, Object.assign({ w }, o));
    const C = (x, y, r, w = WT.part, o = {}) => S(k.circ(x, y, r), w, o);
    const E = (x, y, rx, ry, w = WT.part, o = {}) => S(k.earc(x, y, rx, ry, 0, 360, 36), w, o);
    const R = (p, ws, w = WT.bold) => S(k.ribbon(p, ws), w);
    const box = (x, y, w, h, lw = WT.bold) => S([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], lw, H);
    const num = (x, y, n) => k.text(x, y, String(n), { size: 19, anchor: "middle", font: "gear", weight: 700 });
    const star = (x, y, r, w = WT.part) => S(k.starPts(x, y, r, r * 0.46), w, H);
    const heart = (x, y, r, w = WT.part) => S(k.heartPts(x, y, r), w);
    const crown = (x, y, a = 1) => S([[x - 15 * a, y + 8 * a], [x - 17 * a, y - 10 * a], [x - 8 * a, y - 1 * a], [x, y - 13 * a], [x + 8 * a, y - 1 * a], [x + 17 * a, y - 10 * a], [x + 15 * a, y + 8 * a]], WT.bold, H);
    const cross = (x, y, a = 1) => S([[-20, -12], [-12, -20], [0, -8], [12, -20], [20, -12], [8, 0], [20, 12], [12, 20], [0, 8], [-12, 20], [-20, 12], [-8, 0]].map(([u, v]) => [x + u * a, y + v * a]), WT.bold, H);
    const pencil = (x0, y0, x1, y1, h = 6) => {
      const l = Math.hypot(x1 - x0, y1 - y0), ux = (x1 - x0) / l, uy = (y1 - y0) / l;
      const q = (a, b) => [x0 + ux * a - uy * b, y0 + uy * a + ux * b], t = l - h * 2.4;
      return S([q(0, -h), q(t, -h), q(l, 0), q(t, h), q(0, h)], WT.part, H) + L([q(t, -h), q(t + 3, 0), q(t, h)], WT.small, H) + L([q(0, 0), q(t, 0)], WT.fine, H) +
        S([q(l - h, -h * 0.4), q(l, 0), q(l - h, h * 0.4)], WT.small, { soft: false, fill: INK }) + S([q(0, -h), q(-h * 1.4, -h), q(-h * 1.4, h), q(0, h)], WT.part, H);
    };
    // ---------- animal heads, about 100 wide at a = 1 ----------
    const head = (kind, x, y, a = 1) => {
      const big = a > 0.6, m = p => p.map(([u, v]) => [x + u * a, y + v * a]);
      const s2 = (p, w, o) => S(m(p), w || (big ? WT.bold : WT.part), o), l2 = (p, w = WT.part, o) => L(m(p), big ? w : WT.small, o);
      const eye = (u, v, r = 5) => k.dot(x + u * a, y + v * a, Math.max(1.6, r * a), INK) + (big ? k.dot(x + (u + 1.6) * a, y + (v - 1.8) * a, 1.6 * a, "#fff") : "");
      const oval = (u, v, rx, ry, w, o) => s2(k.earc(u, v, rx, ry, 0, 360, 30), w, o);
      let o = "";
      if (kind === "rabbit") {
        for (const g of [-1, 1]) o += s2([[g * 8, -28], [g * 10, -62], [g * 20, -84], [g * 32, -82], [g * 34, -58], [g * 30, -28]]) + (big ? l2([[g * 17, -38], [g * 19, -62], [g * 25, -74], [g * 27, -56], [g * 23, -38]], WT.small) : "");
        o += s2([[0, -38], [28, -30], [40, -8], [50, 12], [36, 30], [0, 40], [-36, 30], [-50, 12], [-40, -8], [-28, -30], [0, -38]]);
        o += eye(-17, -6) + eye(17, -6) + s2([[-6, 7], [6, 7], [0, 14]], WT.part, { fill: INK }) + l2([[0, 14], [0, 21]]) + l2([[-13, 20], [-6, 25], [0, 21], [6, 25], [13, 20]]);
        if (big) o += s2([[-6, 25], [6, 25], [5, 34], [-5, 34]], WT.small, H) + l2([[0, 25], [0, 34]], WT.fine) + [-1, 1].map(g => l2([[g * 18, 14], [g * 52, 8]], WT.fine) + l2([[g * 18, 18], [g * 50, 24]], WT.fine)).join("");
      } else if (kind === "badger") {
        for (const g of [-1, 1]) o += oval(g * 32, -30, 14, 14) + (big ? oval(g * 32, -30, 7, 7, WT.small) : "");
        o += s2([[0, -40], [30, -32], [46, -6], [50, 14], [28, 22], [14, 36], [0, 40], [-14, 36], [-28, 22], [-50, 14], [-46, -6], [-30, -32], [0, -40]]);
        for (const g of [-1, 1]) o += l2([[g * 8, -38], [g * 12, -14], [g * 14, 6], [g * 26, 20]], WT.part) + l2([[g * 27, -33], [g * 33, -12], [g * 40, 2], [g * 49, 12]], WT.part) +
          (big ? [0, 1, 2, 3].map(i => l2([[g * (15 + i * 2), -28 + i * 12], [g * (24 + i * 4), -34 + i * 12]], WT.fine)).join("") : "") + eye(g * 22, -4);
        o += oval(0, 24, 10, 7, WT.part, { fill: "#555" }) + l2([[0, 31], [0, 35]]) + l2([[-10, 33], [0, 37], [10, 33]]);
      } else if (kind === "cat") {
        for (const g of [-1, 1]) o += s2([[g * 14, -30], [g * 44, -54], [g * 44, -8]], null, H) + (big ? l2([[g * 24, -30], [g * 38, -42], [g * 38, -18]], WT.small, H) : "");
        o += s2([[0, -36], [30, -30], [45, -6], [52, 14], [34, 28], [0, 36], [-34, 28], [-52, 14], [-45, -6], [-30, -30], [0, -36]]);
        for (const g of [-1, 1]) o += oval(g * 17, -5, 8, 9, WT.part) + eye(g * 16, -4, 4.5) + l2([[g * 16, 12], [g * 54, 6]], WT.fine) + l2([[g * 16, 16], [g * 52, 22]], WT.fine);
        o += s2([[-6, 8], [6, 8], [0, 15]], WT.part, { fill: INK }) + l2([[-12, 20], [-6, 24], [0, 16], [6, 24], [12, 20]]);
        if (big) o += l2([[-6, -34], [-3, -22]], WT.part) + l2([[0, -36], [0, -20]], WT.part) + l2([[6, -34], [3, -22]], WT.part);
      } else if (kind === "mouse") {
        for (const g of [-1, 1]) o += oval(g * 36, -28, 24, 24) + oval(g * 36, -28, 14, 14, WT.small);
        o += s2([[0, -32], [26, -24], [34, -2], [22, 18], [8, 34], [0, 38], [-8, 34], [-22, 18], [-34, -2], [-26, -24], [0, -32]]);
        o += eye(-13, -6) + eye(13, -6) + oval(0, 29, 7, 6, WT.part, { fill: INK }) + [-1, 1].map(g => l2([[g * 10, 22], [g * 44, 14]], WT.fine) + l2([[g * 10, 27], [g * 42, 32]], WT.fine)).join("");
      } else if (kind === "bear") {
        for (const g of [-1, 1]) o += oval(g * 33, -30, 17, 17) + oval(g * 33, -30, 8, 8, WT.small);
        o += oval(0, 2, 47, 40) + oval(0, 17, 23, 18, WT.part) + eye(-19, -8) + eye(19, -8) + oval(0, 9, 9, 6, WT.part, { fill: INK }) + l2([[0, 15], [0, 23]]) + l2([[-11, 23], [0, 27], [11, 23]]);
      } else if (kind === "robot") {
        o += l2([[0, -34], [0, -54]], WT.bold, H) + oval(0, -58, 7, 7);
        for (const g of [-1, 1]) o += s2([[g * 46, -12], [g * 56, -10], [g * 56, 14], [g * 46, 16]], null, H);
        o += s2([[-46, -34], [46, -34], [46, 36], [-46, 36]], null, H);
        for (const g of [-1, 1]) o += oval(g * 20, -10, 13, 13, WT.part) + oval(g * 20, -10, 5, 5, WT.small, { fill: INK });
        o += s2([[-24, 14], [24, 14], [24, 27], [-24, 27]], WT.part, H) + [-12, 0, 12].map(u => l2([[u, 14], [u, 27]], WT.small, H)).join("");
        if (big) for (const [u, v] of [[-39, -27], [39, -27], [-39, 29], [39, 29]]) o += oval(u, v, 3, 3, WT.small);
      } else if (kind === "squirrel") {
        for (const g of [-1, 1]) o += s2([[g * 18, -28], [g * 28, -52], [g * 34, -66], [g * 40, -50], [g * 38, -20]]) + (big ? l2([[g * 33, -64], [g * 28, -72]], WT.part) + l2([[g * 35, -64], [g * 36, -74]], WT.part) : "");
        o += s2([[0, -36], [28, -28], [40, -6], [44, 14], [26, 30], [0, 36], [-26, 30], [-44, 14], [-40, -6], [-28, -28], [0, -36]]);
        o += eye(-16, -7, 6) + eye(16, -7, 6) + oval(0, 10, 6, 4.5, WT.part, { fill: INK }) + l2([[0, 14], [0, 20]]) + l2([[-14, 19], [0, 24], [14, 19]]) + (big ? s2([[-5, 23], [5, 23], [5, 31], [-5, 31]], WT.small, H) : "");
      } else if (kind === "duck") {
        o += s2([[-8, -36], [-4, -54], [4, -44], [12, -56], [12, -36]], WT.part);
        o += oval(0, -2, 40, 38) + eye(-15, -13, 5.5) + eye(15, -13, 5.5);
        o += s2([[-12, 0], [12, 0], [30, 14], [32, 24], [0, 30], [-32, 24], [-30, 14], [-12, 0]]) + l2([[-28, 18], [0, 16], [28, 18]]) + (big ? k.dot(x - 6 * a, y + 7 * a, 2 * a, INK) + k.dot(x + 6 * a, y + 7 * a, 2 * a, INK) : "");
      }
      return o;
    };
    // ---------- a player standing on the ground at (x, g), holding something up on side d ----------
    const player = (kind, x, g, d, badge, hold, tail) => {
      let o = "";
      o += tail ? tail(x, g) : "";
      for (const e of [-1, 1]) {
        o += R([[x + e * 17, g - 62], [x + e * 20, g - 34], [x + e * 19, g - 12]], [13, 10, 8]);
        o += S([[x + e * 19 - 12, g - 16], [x + e * 19 + 8, g - 17], [x + e * 19 + e * 6 + 17, g - 7], [x + e * 19 + e * 6 + 16, g], [x + e * 19 + e * 6 - 17, g], [x + e * 19 - 14, g - 8]], WT.bold);
      }
      o += S([[x - 22, g - 122], [x, g - 126], [x + 22, g - 122], [x + 32, g - 92], [x + 30, g - 72], [x + 38, g - 46], [x + 18, g - 52], [x, g - 42], [x - 18, g - 52], [x - 38, g - 46], [x - 30, g - 72], [x - 32, g - 92]], WT.bold);
      o += S([[x - 30, g - 76], [x, g - 72], [x + 30, g - 76], [x + 31, g - 66], [x, g - 62], [x - 31, g - 66]], WT.part) + box(x - 6, g - 74, 12, 12, WT.part);
      // the far hand on the hip
      o += R([[x - d * 24, g - 110], [x - d * 45, g - 90], [x - d * 28, g - 76]], [10, 8, 7]) + C(x - d * 28, g - 75, 8, WT.bold);
      o += badge ? badge(x, g - 98) : "";
      // the near arm holding up
      o += R([[x + d * 22, g - 110], [x + d * 48, g - 94], [x + d * 54, g - 122]], [11, 9, 7]);
      o += hold ? hold(x + d * 54, g - 126) : "";
      o += C(x + d * 54, g - 126, 10, WT.bold) + L([[x + d * 46, g - 128], [x + d * 62, g - 128]], WT.small) + L([[x + d * 47, g - 122], [x + d * 61, g - 122]], WT.small);
      o += head(kind, x, g - 156, 0.86);
      return o;
    };
    const A = "mouse", B = "cat";
    s += k.text(60, 192, "Whoever has to draw the flame loses!", { size: 27, font: "gear", weight: 700 });
    const Q = y => 262 + (y - 230) * 0.83;
    const keys = [[758, 700], [725, 748], [640, 752], [520, 718], [400, 735], [270, 752], [160, 722], [105, 640], [140, 550], [230, 515], [350, 535], [470, 548], [590, 515], [690, 480], [745, 405], [710, 318], [610, 290], [500, 315], [390, 328], [300, 300], [215, 280]].map(([x, y]) => [x, Q(y)]);
    const spine = k.smooth(keys);
    const len = [0]; for (let i = 1; i < spine.length; i++) len.push(len[i - 1] + Math.hypot(spine[i][0] - spine[i - 1][0], spine[i][1] - spine[i - 1][1]));
    const T = len[len.length - 1];
    const at = d => { let i = 1; while (i < spine.length - 1 && len[i] < d) i++; const a = spine[i - 1], b = spine[i], t = (d - len[i - 1]) / (len[i] - len[i - 1] || 1), l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return { p: [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t], u: [(b[0] - a[0]) / l, (b[1] - a[1]) / l] }; };
    const half = d => Math.min(44, 7 + d * 0.14);
    const off = (d, v) => { const { p, u } = at(d); return [p[0] - u[1] * v, p[1] + u[0] * v]; };
    // a flame: three licking tongues, (x, y) its middle
    const flame = (x, y, a = 1, w = WT.bold) => {
      const m = p => p.map(([u, v]) => [x + u * a, y + v * a]);
      return S(m([[0, 30], [-17, 24], [-23, 8], [-18, -8], [-20, -20], [-10, -10], [-7, -24], [3, -38], [4, -22], [11, -12], [19, -24], [19, -8], [24, 8], [17, 24], [0, 30]]), w) + L(m([[0, 24], [-10, 14], [-6, 2], [2, -10], [3, 3], [11, 12], [8, 21], [0, 24]]), WT.part);
    };
    // clawed legs, hanging under the body
    const leg = d => { const [x, y] = off(d, at(d).u[0] > 0 ? half(d) - 8 : -(half(d) - 8));
      let o = R([[x, y - 6], [x - 12, y + 18], [x - 4, y + 34]], [19, 13, 9]);
      o += S([[x - 14, y + 30], [x + 6, y + 28], [x + 12, y + 42], [x + 3, y + 39], [x - 1, y + 48], [x - 8, y + 39], [x - 16, y + 48], [x - 18, y + 38], [x - 30, y + 44], [x - 25, y + 33]], WT.bold);
      return o; };
    for (const f of [0.17, 0.3, 0.75, 0.93]) s += leg(T * f);
    // wing: a bat wing with scalloped skin
    s += S([[520, 298], [512, 260], [540, 234], [598, 224], [668, 242], [646, 252], [650, 276], [622, 266], [612, 292], [590, 278], [576, 306]], WT.bold);
    for (const q of [[668, 242], [650, 276], [612, 292]]) s += L([[530, 302], [544, 252], q], WT.part);
    // tail tip, body
    s += S([[752, Q(706)], [738, Q(668)], [764, Q(650)], [772, Q(614)], [788, Q(652)], [794, Q(690)], [770, Q(714)]], WT.bold);
    const side = sg => { const o = []; for (let d = 0; d <= T; d += 12) o.push(off(d, sg * half(d))); o.push(off(T, sg * half(T))); return o; };
    s += S(side(1).concat(side(-1).reverse()), WT.edge);
    for (let d = 60; d < T - 10; d += 17) { const sg = d > T * 0.3 && d < T * 0.66 ? 1 : -1; const h = half(d); s += L([off(d, sg * h * 0.96), off(d + 3, sg * h * 0.66)], WT.fine); }
    for (const sg of [-1, 1]) s += L(side(sg * 0.66).filter((_, i) => i > 4), WT.small);
    // ---------- 28 places for scales, tail to neck, then the flame ----------
    const N = 28, d0 = 120, d1 = T - 140, step = (d1 - d0) / (N - 1);
    const scale = d => L([[-9, -15], [3, -13], [13, 0], [3, 13], [-9, 15]].map(([f, v]) => off(d + f, v)), WT.part, { dash: "3 5", c: PREV });
    for (let i = 0; i < N; i++) s += scale(d0 + i * step);
    s += flame(...off(T - 80, 0), 0.95);
    // ---------- the head ----------
    const hy = Q(280) - 280, sh = p => p.map(([u, v]) => [u, v + hy]);
    for (const [x, y, q, w] of [[196, 248, 232, 222], [172, 244, 190, 204]]) s += S(sh([[x - 12, y + 6], [q - 6, w + 6], [q + 22, w - 8], [x + 16, y - 4], [x + 8, y + 14]]), WT.bold);
    s += S(sh([[240, 250], [202, 238], [168, 236], [145, 250], [112, 258], [84, 254], [66, 268], [62, 290], [78, 300], [118, 300], [140, 306], [96, 314], [72, 318], [86, 336], [130, 342], [180, 336], [216, 326], [240, 322], [228, 288]]), WT.edge);
    for (const x of [88, 100, 112, 124]) s += S(sh([[x - 5, 300], [x, 310], [x + 5, 301]]), WT.small, H);
    for (const x of [96, 112]) s += S(sh([[x - 5, 317], [x, 308], [x + 5, 318]]), WT.small, H);
    s += C(164, 262 + hy, 13, WT.bold) + k.dot(160, 264 + hy, 6, INK) + L(sh([[146, 245], [164, 244], [182, 254]]), WT.bold) + E(80, 270 + hy, 5, 4, WT.part) + L(sh([[190, 290], [206, 296], [214, 312]]), WT.small);
    for (const [x, y] of [[196, 312], [178, 318], [204, 276]]) s += L(k.earc(x, y + hy, 6, 5, 0, 180), WT.fine);
    s += L(sh([[72, 252], [62, 240], [70, 232], [60, 222]]), WT.part) + L(sh([[86, 244], [82, 232], [90, 224], [86, 212]]), WT.part);
    // start here: an arrow along the tail
    { const y = Q(752) + 62; s += L([[730, y], [620, y]], WT.edge, H) + L([[640, y - 12], [620, y], [640, y + 12]], WT.edge, H) + L(k.circ(750, y, 8), WT.bold); }
    // ---------- the two players ----------
    s += head(A, 120, 420, 0.7) + pencil(166, 442, 206, 394, 6);
    s += head(B, 290, 772, 0.6) + pencil(332, 790, 370, 752, 6);
    // ---------- how to play: one small dragon, four turns in order ----------
    // 8 places: 7 scales and the flame. Mouse draws 2, cat 3, mouse 2, and the cat is left with the flame.
    const card = (x, y, n, who, was, now) => {
      let o = box(x, y, 368, 100) + num(x + 14, y + 23, n) + head(who, x + 62, y + 55, 0.55);
      for (let i = 0; i < 7; i++) {
        const cx = x + 122 + i * 31, p = [[cx - 10, y + 49], [cx + 2, y + 51], [cx + 13, y + 64], [cx + 2, y + 77], [cx - 10, y + 79]];
        if (i < was) o += S(p, WT.small);
        else if (i < was + now) o += S(p, WT.edge) + L([[cx - 5, y + 58], [cx + 2, y + 64], [cx - 5, y + 70]], WT.part);
        else o += L(p, WT.small, { dash: "3 4", c: PREV });
      }
      o += flame(x + 344, y + 62, 0.6, WT.part);
      if (now) { const cx = x + 122 + (was + now - 1) * 31; o += pencil(cx + 34, y + 12, cx + 6, y + 46, 5); }
      return o;
    };
    const Y1 = 808, Y2 = 916;
    s += card(52, Y1, 1, A, 0, 2) + card(430, Y1, 2, B, 2, 3) + card(52, Y2, 3, A, 5, 2);
    // 4: only the flame is left: the cat has to draw it and loses, the mouse wins
    s += card(430, Y2, 4, B, 7, 0) + flame(774, Y2 + 62, 0.85) + cross(430 + 104, Y2 + 28, 0.55);
    s += head(A, 430 + 250, Y2 + 30, 0.4) + crown(430 + 205, Y2 + 26, 0.8);

    return s;
  }
};
