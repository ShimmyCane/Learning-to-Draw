// Dragon Scales: take turns drawing 1, 2 or 3 scales, tail to nose. Whoever must draw the last one (by the nose) loses.
module.exports = {
  rc: { cat: "K", type: 96, level: 2, title: "Dragon Scales", how: "", inspired: "Felix Gear Wars" },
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
    const keys = [[758, 700], [725, 748], [640, 752], [520, 718], [400, 735], [270, 752], [160, 722], [105, 640], [140, 550], [230, 515], [350, 535], [470, 548], [590, 515], [690, 480], [745, 405], [710, 318], [610, 290], [500, 315], [390, 328], [300, 300], [215, 280]];
    const spine = k.smooth(keys);
    const len = [0]; for (let i = 1; i < spine.length; i++) len.push(len[i - 1] + Math.hypot(spine[i][0] - spine[i - 1][0], spine[i][1] - spine[i - 1][1]));
    const T = len[len.length - 1];
    const at = d => { let i = 1; while (i < spine.length - 1 && len[i] < d) i++; const a = spine[i - 1], b = spine[i], t = (d - len[i - 1]) / (len[i] - len[i - 1] || 1), l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return { p: [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t], u: [(b[0] - a[0]) / l, (b[1] - a[1]) / l] }; };
    const half = d => Math.min(44, 7 + d * 0.14);
    const off = (d, v) => { const { p, u } = at(d); return [p[0] - u[1] * v, p[1] + u[0] * v]; };
    // sky
    const cloud = (x, y) => L([[x - 40, y], [x - 32, y - 14], [x - 16, y - 12], [x - 6, y - 26], [x + 14, y - 22], [x + 20, y - 10], [x + 36, y - 12], [x + 42, y]], WT.part) + L([[x - 40, y], [x + 42, y]], WT.part, H);
    s += cloud(560, 222) + cloud(100, 440) + cloud(300, 640);
    // clawed legs, hanging under the body
    const leg = d => { const [x, y] = off(d, at(d).u[0] > 0 ? half(d) - 8 : -(half(d) - 8));
      let o = R([[x, y - 6], [x - 14, y + 26], [x - 4, y + 48]], [20, 13, 9]);
      o += S([[x - 14, y + 44], [x + 6, y + 42], [x + 12, y + 56], [x + 3, y + 53], [x - 1, y + 62], [x - 8, y + 53], [x - 16, y + 62], [x - 18, y + 52], [x - 30, y + 58], [x - 25, y + 47]], WT.bold);
      return o + L([[x - 16, y + 6], [x - 4, y + 12]], WT.fine) + L([[x - 20, y + 16], [x - 8, y + 22]], WT.fine); };
    for (const f of [0.17, 0.3, 0.75, 0.93]) s += leg(T * f);
    // wing
    s += S([[520, 280], [505, 232], [530, 196], [600, 195], [690, 232], [662, 240], [668, 268], [634, 258], [628, 288], [600, 270], [580, 300]], WT.bold);
    for (const q of [[690, 232], [668, 268], [628, 288]]) s += L([[532, 284], [534, 220], q], WT.part);
    // tail tip, body
    s += S([[752, 706], [735, 672], [762, 652], [770, 618], [790, 660], [794, 690], [770, 712]], WT.bold);
    const side = sg => { const o = []; for (let d = 0; d <= T; d += 12) o.push(off(d, sg * half(d))); o.push(off(T, sg * half(T))); return o; };
    s += S(side(1).concat(side(-1).reverse()), WT.edge);
    // belly bands
    for (let d = 60; d < T - 10; d += 17) { const q = at(d).u[0] > 0 ? 1 : -1, sg = d > T * 0.3 && d < T * 0.66 ? 1 : -1; const h = half(d); s += L([off(d, sg * h * 0.96), off(d + 3, sg * h * 0.66)], WT.fine); }
    for (const sg of [-1, 1]) s += L(side(sg * 0.66).filter((_, i) => i > 4), WT.small);
    // ---------- 31 places for scales, tail to nose ----------
    const N = 31, d0 = 130, d1 = T - 30, step = (d1 - d0) / (N - 1);
    const scale = (d, o) => { const h = 17, pts = [[-9, -h * 0.9], [3, -h * 0.75], [13, 0], [3, h * 0.75], [-9, h * 0.9]].map(([f, v]) => off(d + f, v)); return L(pts, o.w, o); };
    for (let i = 0; i < N - 1; i++) {
      const d = d0 + i * step;
      if (i < 3) s += scale(d, { w: WT.edge }) + (i === 0 ? k.dot(...off(d, 0), 4, INK) : L([off(d - 7, 0), off(d + 3, 0)], WT.bold));
      else s += scale(d, { w: WT.part, dash: "3 5", c: PREV }) + k.dot(...off(d - 4, 0), 2.4, PREV);
    }
    // ---------- the head ----------
    for (const [x, y, q, w] of [[196, 248, 232, 222], [172, 244, 190, 204]]) s += S([[x - 12, y + 6], [q - 6, w + 6], [q + 22, w - 8], [x + 16, y - 4], [x + 8, y + 14]], WT.bold);
    s += S([[240, 250], [202, 238], [168, 236], [145, 250], [112, 258], [84, 254], [66, 268], [62, 290], [78, 300], [118, 300], [140, 306], [96, 314], [72, 318], [86, 336], [130, 342], [180, 336], [216, 326], [240, 322], [228, 288]], WT.edge);
    for (const x of [88, 100, 112, 124]) s += S([[x - 5, 300], [x, 310], [x + 5, 301]], WT.small, H);
    for (const x of [96, 112]) s += S([[x - 5, 317], [x, 308], [x + 5, 318]], WT.small, H);
    s += C(164, 262, 13, WT.bold) + k.dot(160, 264, 6, INK) + L([[146, 245], [164, 244], [182, 254]], WT.bold) + E(80, 270, 5, 4, WT.part) + L([[190, 290], [206, 296], [214, 312]], WT.small);
    for (const [x, y] of [[196, 312], [178, 318], [204, 276]]) s += L(k.earc(x, y, 6, 5, 0, 180), WT.fine);
    s += L([[72, 252], [62, 240], [70, 232], [60, 222]], WT.part) + L([[86, 244], [82, 232], [90, 224], [86, 212]], WT.part);
    // the last scale, by the nose: a flame around it
    const q = [134, 278];
    s += S(k.starPts(q[0], q[1], 27, 17, 10), WT.bold, H) + L([[126, 268], [138, 270], [145, 278], [138, 286], [126, 288]], WT.part, { dash: "3 5" });
    // ---------- the two squires ----------
    const tailA = (x, g) => L(k.smooth([[x + 14, g - 48], [x + 46, g - 36], [x + 42, g - 14], [x + 56, g - 4]]), WT.bold);
    const tailB = (x, g) => R([[x - 14, g - 48], [x - 46, g - 36], [x - 46, g - 8], [x - 54, g - 2]], [8, 8, 6, 3], WT.bold);
    const markA = (x, y) => C(x, y, 8, WT.bold) + k.dot(x, y, 3, INK);
    const markB = (x, y) => L([[x - 10, y], [x + 10, y]], WT.edge, H) + L([[x - 8, y - 7], [x + 8, y - 7]], WT.part, H) + L([[x - 8, y + 7], [x + 8, y + 7]], WT.part, H);
    const pen = d => (x, y) => pencil(x, y + 12, x + d * 4, y - 78, 6);
    s += player(A, 108, 1010, 1, markA, pen(1), tailA);
    s += player(B, 742, 1010, -1, markB, pen(-1), tailB);
    s += L([[50, 1018], [800, 1018]], WT.fine, H);
    // ---------- how to play: one, two or three scales; the last one loses ----------
    const mini = (x, y, mark) => S([[x - 8, y - 16], [x + 4, y - 14], [x + 14, y], [x + 4, y + 14], [x - 8, y + 16]], WT.edge) + (mark === A ? k.dot(x, y, 3.5, INK) : L([[x - 7, y], [x + 4, y]], WT.bold, H));
    const dashed = (x, y) => L([[x - 8, y - 16], [x + 4, y - 14], [x + 14, y], [x + 4, y + 14], [x - 8, y + 16]], WT.part, { dash: "3 5", c: PREV });
    for (let n = 1; n <= 3; n++) {
      const x = 195 + (n - 1) * 156, y = 800, who = n === 2 ? B : A;
      s += box(x, y, 148, 106) + num(x + 14, y + 22, n) + head(who, x + 74, y + 36, 0.4);
      s += R([[x + 12, y + 80], [x + 74, y + 80], [x + 136, y + 80]], [22, 22, 22], WT.part);
      for (let i = 0; i < 3; i++) s += i < n ? mini(x + 44 + i * 32, y + 80, who) : dashed(x + 44 + i * 32, y + 80);
    }
    {
      const x = 195, y = 916;
      s += box(x, y, 460, 96);
      // who must draw by the nose is scorched
      s += head(A, x + 46, y + 56, 0.5) + pencil(x + 108, y + 24, x + 92, y + 56);
      s += S(k.starPts(x + 100, y + 70, 20, 13, 10), WT.part, H) + mini(x + 98, y + 70, A);
      s += S([[x + 186, y + 34], [x + 156, y + 36], [x + 132, y + 46], [x + 130, y + 58], [x + 150, y + 62], [x + 134, y + 68], [x + 138, y + 80], [x + 168, y + 82], [x + 196, y + 74], [x + 198, y + 50]], WT.bold) + k.dot(x + 170, y + 50, 4, INK) + L([[x + 160, y + 40], [x + 180, y + 44]], WT.part) + S([[x + 180, y + 36], [x + 206, y + 18], [x + 196, y + 46]], WT.part);
      s += cross(x + 48, y + 22, 0.7);
      s += L([[x + 250, y + 10], [x + 250, y + 86]], WT.fine, H);
      s += crown(x + 340, y + 24, 1.1) + head(B, x + 340, y + 66, 0.5) + star(x + 290, y + 50, 13) + star(x + 392, y + 50, 13);
    }

    return s;
  }
};
