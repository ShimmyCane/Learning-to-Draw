// Castle Walls: boxes game on a castle wall. Join two bolts with mortar; close a brick, mark it, go again. 25 bricks, most wins.
module.exports = {
  rc: { cat: "K", type: 95, level: 2, title: "Castle Walls", how: "Draw a line. Close a brick, go again. Most bricks wins!", inspired: "Felix Gear Wars" },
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
    const A = "rabbit", B = "badger";
    const CW = 104, CH = 68, X0 = 165, Y0 = 342, N = 5;
    const flag = (x, y, d) => L([[x, y], [x, y - 46]], WT.part, H) + S([[x, y - 46], [x + d * 14, y - 49], [x + d * 30, y - 40], [x + d * 16, y - 34], [x, y - 30]], WT.part);
    // a small cloud and two birds
    const bird = (x, y) => L([[x - 12, y - 4], [x - 6, y - 8], [x, y], [x + 6, y - 8], [x + 12, y - 4]], WT.small);
    s += bird(250, 215) + bird(285, 200) + bird(590, 208);
    // ---------- the wall ----------
    s += box(142, 305, 566, 465, WT.edge);
    for (let i = 0; i < 6; i++) { const x = 142 + i * 105.2; s += box(x, 262, 40, 43, WT.edge) + L([[x + 5, 271], [x + 35, 271]], WT.fine, H); }
    s += box(136, 305, 578, 14, WT.bold);
    s += flag(373, 262, 1) + flag(478, 262, -1);
    // rough stones below the play bricks
    for (let r = 0; r < 2; r++) for (let x = 142 + (r ? 30 : 0); x < 700; x += 66) s += S([[x + 4, 710 + r * 28], [x + 56, 708 + r * 28], [Math.min(x + 62, 706), 720 + r * 28], [x + 56, 733 + r * 28], [x + 6, 734 + r * 28], [x + 2, 721 + r * 28]], WT.small);
    // ---------- two towers ----------
    for (const [x, d] of [[55, 1], [708, -1]]) {
      const c = x + 43;
      s += box(x + 5, 300, 77, 478, WT.edge);
      for (let r = 0; r < 14; r++) { const y = 322 + r * 33, q = x + 14 + (r % 3) * 18; s += L([[q, y], [q + 24, y]], WT.fine, H) + L([[q + 24, y], [q + 24, y + 10]], WT.fine, H); }
      s += box(x, 286, 87, 22, WT.bold);
      s += S([[x, 286], [c, 215], [x + 87, 286]], WT.edge, H) + L([[c, 215], [x + 22, 286]], WT.fine, H) + L([[c, 215], [x + 44, 286]], WT.fine, H) + L([[c, 215], [x + 66, 286]], WT.fine, H);
      s += flag(c, 215 + 22, d).replace(/^/, "");
      for (const y of [390, 540]) s += S([[c - 13, y + 46], [c - 13, y + 10], [c - 8, y + 2], [c, y], [c + 8, y + 2], [c + 13, y + 10], [c + 13, y + 46]], WT.bold) + L([[c, y + 3], [c, y + 46]], WT.small, H) + L([[c - 12, y + 24], [c + 12, y + 24]], WT.small, H) + box(c - 17, y + 46, 34, 7, WT.part);
    }
    // a snail climbing the right tower
    s += R([[718, 700], [722, 676], [718, 656], [724, 640]], [3, 8, 8, 7], WT.part) + C(737, 678, 15, WT.bold) + L(k.smooth([[737, 678], [743, 676], [741, 686], [731, 684], [730, 672], [742, 666]]), WT.small) + L([[720, 638], [714, 624]], WT.part) + L([[727, 638], [732, 623]], WT.part) + k.dot(714, 623, 3, INK) + k.dot(732, 622, 3, INK);
    // ---------- the play bricks: mortar holes ----------
    const P = (i, j) => [X0 + i * CW, Y0 + j * CH];
    const mortar = (a, b) => L([a, b], WT.edge, H);
    const bricks = (x, y) => [[x, y], [x + 1, y], [x, y + 1], [x + 1, y + 1]];
    // an opening already played: one closed brick each, and a few loose lines
    for (const [i, j] of [[0, 4], [4, 0]]) s += mortar(P(i, j), P(i + 1, j)) + mortar(P(i + 1, j), P(i + 1, j + 1)) + mortar(P(i + 1, j + 1), P(i, j + 1)) + mortar(P(i, j + 1), P(i, j));
    s += mortar(P(2, 2), P(3, 2)) + mortar(P(1, 1), P(1, 2)) + mortar(P(3, 4), P(4, 4));
    const markA = (x, y, r) => heart(x, y, r, WT.bold);
    const markB = (x, y, r) => S([[x, y - r], [x + r, y + r * 0.75], [x - r, y + r * 0.75]], WT.bold, H);
    s += markA(X0 + 0.5 * CW, Y0 + 4.5 * CH, 20) + markB(X0 + 4.5 * CW, Y0 + 0.5 * CH, 20);
    for (let i = 0; i <= N; i++) for (let j = 0; j <= N; j++) s += C(...P(i, j), 7.5, WT.part) + k.dot(...P(i, j), 3.6, INK);
    // ---------- the masons ----------
    const trowel = (d) => (x, y) => L([[x, y], [x + d * 2, y - 24]], WT.bold, H) + S([[x + d * 2 - 4, y - 22], [x + d * 2 - 17, y - 34], [x + d * 2, y - 68], [x + d * 2 + 17, y - 34], [x + d * 2 + 4, y - 22]], WT.bold, H) + L([[x + d * 2, y - 26], [x + d * 2, y - 56]], WT.fine, H);
    s += player(A, 112, 1008, 1, (x, y) => markA(x, y, 12), trowel(1));
    s += player(B, 738, 1008, -1, (x, y) => markB(x, y, 12), trowel(-1));
    s += L([[50, 1016], [800, 1016]], WT.fine, H);
    // ---------- how to play ----------
    const mini = (x, y, sides) => {
      const q = [[x, y], [x + 62, y], [x + 62, y + 40], [x, y + 40]];
      let o = "";
      for (let i = 0; i < sides; i++) o += mortar(q[i], q[(i + 1) % 4]);
      return o + q.map(p => C(p[0], p[1], 5, WT.part) + k.dot(p[0], p[1], 2, INK)).join("");
    };
    for (let n = 1; n <= 3; n++) {
      const x = 195 + (n - 1) * 156, y = 786;
      s += box(x, y, 148, 116) + num(x + 14, y + 22, n) + head(n === 2 ? B : A, x + 74, y + (n === 2 ? 30 : 38), 0.4);
      s += mini(x + 36, y + 62, n + (n === 3 ? 1 : 1));
    }
    s += pencil(195 + 118, 826, 195 + 99, 866) + pencil(351 + 130, 856, 351 + 101, 874) + markA(507 + 67, 868, 12);
    // go again: a turning arrow
    s += L(k.earc(628, 828, 15, 15, -60, 230), WT.bold) + S([[636, 807], [640, 822], [625, 821]], WT.part, { soft: false, fill: INK });
    // the most bricks wins
    {
      const x = 195, y = 910;
      s += box(x, y, 460, 100) + num(x + 14, y + 22, 4);
      s += crown(x + 40, y + 22) + head(A, x + 40, y + 70, 0.4);
      for (let i = 0; i < 3; i++) s += box(x + 78 + i * 52, y + 38, 46, 32, WT.bold) + markA(x + 101 + i * 52, y + 54, 11);
      s += L([[x + 254, y + 10], [x + 254, y + 90]], WT.fine, H);
      s += head(B, x + 292, y + 60, 0.4);
      for (let i = 0; i < 2; i++) s += box(x + 330 + i * 52, y + 38, 46, 32, WT.bold) + markB(x + 353 + i * 52, y + 55, 11);
    }

    return s;
  }
};
