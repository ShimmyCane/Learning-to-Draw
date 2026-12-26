// Tower Vines: take turns joining two neighbour windows (side, up or slant). One vine to a window, no crossing; last vine wins.
module.exports = {
  rc: { cat: "K", type: 98, level: 2, title: "Tower Vines", how: "Take turns joining two next-door windows. Last vine wins!", inspired: "Felix Gear Wars" },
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
    const A = "squirrel", B = "duck";
    const X = i => 281 + i * 96, Y = j => 370 + j * 86;
    const leaf = (x, y, a, q = 1) => { const c = Math.cos(a), n = Math.sin(a), p = (u, v) => [x + (u * c - v * n) * q, y + (u * n + v * c) * q]; return S([p(0, 0), p(6, -6), p(14, -5), p(19, 0), p(14, 5), p(6, 6)], WT.small) + L([p(2, 0), p(14, 0)], WT.fine); };
    const flower = (x, y, r = 8) => { let o = ""; for (let i = 0; i < 5; i++) { const a = i * 1.2566; o += C(x + r * 0.8 * Math.cos(a), y + r * 0.8 * Math.sin(a), r * 0.6, WT.small); } return o + C(x, y, r * 0.45, WT.part); };
    const vine = (p, q, kind) => { const dx = q[0] - p[0], dy = q[1] - p[1], l = Math.hypot(dx, dy), u = [dx / l, dy / l], at = (t, v) => [p[0] + dx * t - u[1] * v, p[1] + dy * t + u[0] * v];
      const pts = k.smooth([p, at(0.25, 7), at(0.5, 0), at(0.75, -7), q]); let o = L(pts, WT.edge);
      for (const [t, v, sg] of [[0.3, 7, 1], [0.7, -7, -1]]) o += kind === A ? leaf(...at(t, v), Math.atan2(u[1], u[0]) + sg * 1.2, 0.9) : flower(...at(t, v + sg * 2), 6.5);
      return o; };
    // sky: moon and clouds
    const cloud = (x, y) => L([[x - 40, y], [x - 32, y - 14], [x - 16, y - 12], [x - 6, y - 26], [x + 14, y - 22], [x + 20, y - 10], [x + 36, y - 12], [x + 42, y]], WT.part) + L([[x - 40, y], [x + 42, y]], WT.part, H);
    s += cloud(110, 270) + cloud(725, 290) + C(720, 225, 24, WT.bold) + L(k.earc(712, 222, 20, 22, -60, 80), WT.part) + star(150, 215, 9) + star(62, 320, 7) + star(640, 215, 7);
    // ---------- the tower ----------
    s += S([[232, 322], [618, 322], [628, 820], [222, 820]], WT.edge, H);
    for (let r = 0; r < 12; r++) { const y = 340 + r * 40; for (const x of r % 2 ? [236, 596] : [250, 578]) s += L([[x, y], [x + 18, y]], WT.fine, H) + L([[x + 18, y], [x + 18, y + 12]], WT.fine, H); }
    s += box(214, 304, 422, 22, WT.edge);
    s += S([[222, 304], [300, 268], [360, 230], [425, 192], [490, 230], [550, 268], [628, 304]], WT.edge);
    for (const [y, w] of [[286, 160], [262, 115], [238, 76]]) for (let x = 425 - w; x < 425 + w - 10; x += 24) s += L(k.earc(x + 12, y, 12, 9, 0, 180), WT.fine);
    s += C(425, 268, 19, WT.bold) + L([[425, 249], [425, 287]], WT.small, H) + L([[406, 268], [444, 268]], WT.small, H);
    // ---------- the windows ----------
    const skip = { "3,0": 1 };
    const win = (x, y) => S([[x - 18, y + 22], [x - 18, y - 6], [x - 13, y - 17], [x, y - 23], [x + 13, y - 17], [x + 18, y - 6], [x + 18, y + 22]], WT.bold) + L([[x, y - 22], [x, y + 22]], WT.fine, H) + L([[x - 18, y - 2], [x + 18, y - 2]], WT.fine, H) + box(x - 22, y + 22, 44, 7, WT.part);
    // two vines already grown, one by each
    s += vine([X(0), Y(5)], [X(1), Y(4)], A);
    s += vine([X(2), Y(2)], [X(2), Y(1)], B);
    for (let i = 0; i < 4; i++) for (let j = 0; j < 6; j++) if (!skip[i + "," + j]) s += win(X(i), Y(j)) + C(X(i), Y(j) + 4, 7, WT.part) + k.dot(X(i), Y(j) + 4, 3, INK);
    // a sleeping cat in the one window that is not part of the game
    { const x = X(3), y = Y(0); s += S([[x - 26, y + 26], [x - 26, y - 6], [x - 16, y - 24], [x, y - 30], [x + 16, y - 24], [x + 26, y - 6], [x + 26, y + 26]], WT.bold) + head("cat", x, y + 3, 0.4) + box(x - 30, y + 26, 60, 7, WT.part) + L([[x + 28, y - 38], [x + 36, y - 38], [x + 28, y - 30], [x + 36, y - 30]], WT.part, H); }
    // the door's bushes at the foot
    for (const [x, y] of [[236, 818], [614, 818]]) s += S([[x - 26, y], [x - 24, y - 18], [x - 10, y - 16], [x - 2, y - 32], [x + 14, y - 22], [x + 26, y - 14], [x + 26, y]], WT.bold) + flower(x - 8, y - 10, 7) + flower(x + 12, y - 8, 6);
    // ---------- how to play ----------
    const w2 = (x, y) => S([[x - 10, y + 12], [x - 10, y - 4], [x, y - 14], [x + 10, y - 4], [x + 10, y + 12]], WT.part) + C(x, y + 1, 4, WT.small) + k.dot(x, y + 1, 1.8, INK);
    const v2 = (p, q, kind) => { let o = L([p, q], WT.bold, H); const m = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]; return o + (kind === A ? leaf(m[0], m[1], -1.1, 0.8) : flower(m[0], m[1], 6)); };
    [[55, 342, 1, A], [55, 500, 2, B]].forEach(([x, y, n, who]) => {
      s += box(x, y, 140, 148) + num(x + 14, y + 22, n) + head(who, x + 72, y + 44, 0.45);
      const a = [x + 36, y + 122], b = [x + 92, y + 122], c = [x + 36, y + 84], d = [x + 92, y + 84];
      // card 2 carries on from card 1: the first vine is still there
      s += v2(a, b, A) + (n === 2 ? v2(c, d, B) : "") + [a, b, c, d].map(q => w2(...q)).join("");
      s += n === 1 ? pencil(x + 123, y + 93, x + 98, y + 115) : pencil(x + 130, y + 56, x + 102, y + 79);
    });
    // never cross
    { const x = 655, y = 342;
      s += box(x, y, 140, 148) + num(x + 14, y + 22, 3);
      const p = [[x + 36, y + 46], [x + 104, y + 46], [x + 36, y + 114], [x + 104, y + 114]];
      s += v2(p[2], p[1], A) + L([p[0], p[3]], WT.bold, H) + p.map(q => w2(...q)).join("") + cross(x + 70, y + 80); }
    // one vine to a window
    { const x = 655, y = 500;
      s += box(x, y, 140, 148) + num(x + 14, y + 22, 4);
      const m = [x + 70, y + 46], a = [x + 32, y + 112], b = [x + 108, y + 112];
      s += v2(m, a, A) + L([m, b], WT.bold, H) + w2(...m) + w2(...a) + w2(...b) + cross(x + 92, y + 80, 0.85); }
    // ---------- the gardeners ----------
    const bush = (x, g) => R([[x - 12, g - 44], [x - 44, g - 46], [x - 56, g - 84], [x - 40, g - 118], [x - 48, g - 140]], [8, 17, 22, 17, 5], WT.bold) + L([[x - 46, g - 62], [x - 54, g - 96], [x - 44, g - 120]], WT.small);
    const can = (x, y) => S([[x - 14, y], [x + 16, y], [x + 18, y + 30], [x - 16, y + 30]], WT.bold, H) + L(k.earc(x + 1, y, 14, 12, 180, 360), WT.bold) + S([[x - 15, y + 8], [x - 34, y - 8], [x - 30, y - 14], [x - 15, y]], WT.part, H) + S([[x - 40, y - 8], [x - 27, y - 20], [x - 24, y - 16], [x - 36, y - 4]], WT.part, H);
    s += player(A, 118, 1010, 1, (x, y) => leaf(x - 10, y, 0, 1.1), (x, y) => L([[x, y], [x, y - 44]], WT.bold, H) + leaf(x, y - 40, -2.4, 1.4) + leaf(x, y - 44, -0.7, 1.4), bush);
    s += player(B, 732, 1010, -1, (x, y) => flower(x, y, 9), can);
    s += L([[50, 1018], [800, 1018]], WT.fine, H);
    // ---------- the last vine wins ----------
    { const x = 215, y = 850;
      s += box(x, y, 420, 158) + num(x + 14, y + 22, 5);
      const g = []; for (let i = 0; i < 4; i++) g.push([x + 48 + i * 46, y + 62], [x + 48 + i * 46, y + 122]);
      s += v2(g[0], g[1], B) + v2(g[2], g[4], A) + v2(g[3], g[5], B) + v2(g[6], g[7], A) + g.map(q => w2(...q)).join("");
      s += pencil(x + 232, y + 66, x + 192, y + 92);
      s += L([[x + 260, y + 14], [x + 260, y + 144]], WT.fine, H);
      s += crown(x + 340, y + 34, 1.3) + head(A, x + 340, y + 104, 0.7) + star(x + 288, y + 74, 12) + star(x + 394, y + 74, 12);
    }

    return s;
  }
};
