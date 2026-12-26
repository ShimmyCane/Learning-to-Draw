// Gear Train: draw gears beside your own (not diagonal). When the board is full, the most gears wins.
// First turn 1 gear, then 2 a turn (that takes away the first player's head start). 41 gears in all, so no ties.
module.exports = {
  rc: { cat: "K", type: 97, level: 2, title: "Gear Train", how: "Draw gears beside your own. Full board? Most gears wins!", inspired: "Felix Gear Wars" },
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
    const A = "bear", B = "robot";
    const X = i => 161 + i * 88, Y = j => 335 + j * 86;
    const gear = (x, y, r, teeth, w = WT.bold, turn = 0) => { const o = [], q = 360 / teeth; for (let i = 0; i < teeth; i++) [[0, r], [q * 0.18, r * 1.22], [q * 0.48, r * 1.22], [q * 0.66, r]].forEach(([da, rr]) => { const a = (turn + i * q + da) * Math.PI / 180; o.push([x + rr * Math.cos(a), y + rr * Math.sin(a)]); }); return S(o, w, H); };
    const markA = (x, y, r) => star(x, y, r, WT.bold);
    const markB = (x, y, r) => box(x - r * 0.75, y - r * 0.75, r * 1.5, r * 1.5, WT.bold) + k.dot(x, y, r * 0.22, INK);
    const mine = (x, y, m, r = 34) => gear(x, y, r, 10) + C(x, y, r * 0.66, WT.part) + m(x, y, r * 0.45);
    // ---------- the pegboard ----------
    s += box(106, 290, 638, 526, WT.edge) + box(115, 299, 620, 508, WT.small);
    for (const [x, y] of [[124, 308], [726, 308], [124, 798], [726, 798]]) s += C(x, y, 6, WT.part) + L([[x - 4, y + 3], [x + 4, y - 3]], WT.small, H);
    for (let i = 0; i < 6; i++) for (let j = 0; j < 5; j++) s += C(X(i) + 44, Y(j) + 43, 3, WT.fine);
    const taken = { "3,0": 1, "0,5": 1, "6,5": 1, "0,4": 1, "6,4": 1 };
    for (let i = 0; i < 7; i++) for (let j = 0; j < 6; j++) if (!taken[i + "," + j]) s += L(k.circ(X(i), Y(j), 34), WT.part, { dash: "2 7", c: PREV }) + C(X(i), Y(j), 7, WT.part) + k.dot(X(i), Y(j), 2.6, INK);
    s += k.text(60, 192, "Bear's first turn: 1 gear. Every turn after that: 2 gears.", { size: 26, font: "gear" });
    // the prize: a crown on top of the board
    {
      const x = X(3), y = 262;
      s += S([[x - 48, y + 28], [x - 56, y - 30], [x - 28, y - 6], [x, y - 42], [x + 28, y - 6], [x + 56, y - 30], [x + 48, y + 28]], WT.edge, H) + box(x - 50, y + 14, 100, 16, WT.bold);
      for (const [u, v] of [[-56, -34], [0, -46], [56, -34]]) s += C(x + u, y + v, 6, WT.part);
      for (const u of [-26, 0, 26]) s += C(x + u, y + 6, 6, WT.small);
      const tw = (u, v, r) => L([[x + u - r, y + v], [x + u + r, y + v]], WT.part, H) + L([[x + u, y + v - r], [x + u, y + v + r]], WT.part, H);
      s += tw(-88, -18, 9) + tw(90, -28, 11) + tw(-112, 8, 6) + tw(108, 6, 7);
    }
    // an owl has the middle square of the top row (nobody can draw there)
    { const x = X(3), y = Y(0) - 4;
      s += S([[x - 26, y + 38], [x - 32, y], [x - 26, y - 30], [x - 12, y - 22], [x, y - 26], [x + 12, y - 22], [x + 26, y - 30], [x + 32, y], [x + 26, y + 38]], WT.bold);
      for (const d of [-1, 1]) s += C(x + d * 12, y - 6, 12, WT.part) + k.dot(x + d * 11, y - 5, 4.5, INK) + L([[x + d * 31, y + 2], [x + d * 22, y + 16], [x + d * 24, y + 30]], WT.part);
      s += S([[x - 5, y + 3], [x + 5, y + 3], [x, y + 13]], WT.part, H);
      for (const [u, v] of [[-8, 20], [8, 20], [0, 29]]) s += L([[x + u - 5, y + v], [x + u, y + v + 4], [x + u + 5, y + v]], WT.fine); }
    s += gear(668, 250, 30, 10) + C(668, 250, 10, WT.part) + gear(722, 226, 15, 7, WT.part) + k.dot(722, 226, 3, INK);
    // ---------- the two starts, and each champion's first gear ----------
    s += mine(X(0), Y(5), markA) + mine(X(0), Y(4), markA) + mine(X(6), Y(5), markB) + mine(X(6), Y(4), markB);
    // cranks from the champions up to their gears
    for (const [gx, d] of [[X(0), -1], [X(6), 1]]) s += L([[gx, Y(5)], [gx + d * 34, 838], [gx + d * 30, 866]], WT.edge, H) + C(gx, Y(5), 7, WT.bold) + C(gx + d * 30, 870, 7, WT.bold);
    // ---------- the champions ----------
    const wrench = d => (x, y) => R([[x, y + 4], [x + d * 4, y - 46]], [6, 6], WT.bold) + S([[x + d * 4 - 6, y - 40], [x + d * 4 - 17, y - 52], [x + d * 4 - 15, y - 68], [x + d * 4 - 6, y - 72], [x + d * 4 - 6, y - 58], [x + d * 4 + 6, y - 58], [x + d * 4 + 6, y - 72], [x + d * 4 + 15, y - 68], [x + d * 4 + 17, y - 52], [x + d * 4 + 6, y - 40]], WT.bold, H);
    s += player(A, 108, 1010, 1, (x, y) => markA(x, y, 12), wrench(1));
    s += player(B, 742, 1010, -1, (x, y) => markB(x, y, 12), wrench(-1));
    s += L([[50, 1018], [800, 1018]], WT.fine, H);
    // ---------- how to play: a small board, four turns in order ----------
    // start: bear bottom left, robot bottom right. A new gear has a thick line.
    const cards = [190, 309, 428, 547], cell = 27;
    const turns = [
      { bear: ["0,2", "0,1"], bot: ["3,2"], now: ["0,1"], who: A },
      { bear: ["0,2", "0,1"], bot: ["3,2", "3,1", "2,2"], now: ["3,1", "2,2"], who: B },
      { bear: ["0,2", "0,1", "1,1", "0,0"], bot: ["3,2", "3,1", "2,2"], now: ["1,1", "0,0"], who: A },
      { bear: ["0,2", "0,1", "1,1", "0,0", "1,0", "2,0", "1,2"], bot: ["3,2", "3,1", "2,2", "2,1", "3,0"], now: [], who: A }
    ];
    cards.forEach((x, i) => {
      const t = turns[i], y = 840;
      s += box(x, y, 113, 168) + num(x + 13, y + 21, i + 1);
      if (i < 3) s += head(t.who, x + 60, y + (t.who === B ? 46 : 42), 0.4);
      else s += crown(x + 45, y + 15, 0.6) + head(A, x + 45, y + 40, 0.32) + k.text(x + 45, y + 75, "7", { size: 20, anchor: "middle", font: "gear", weight: 700 }) + head(B, x + 87, y + 42, 0.32) + k.text(x + 87, y + 75, "5", { size: 20, anchor: "middle", font: "gear" });
      for (let c = 0; c < 4; c++) for (let r = 0; r < 3; r++) {
        const gx = x + 16 + c * cell, gy = y + 93 + r * cell, id = c + "," + r;
        const m = t.bear.includes(id) ? markA : t.bot.includes(id) ? markB : null;
        if (!m) s += L(k.circ(gx, gy, 10), WT.small, { dash: "2 4", c: PREV }) + k.dot(gx, gy, 2, INK);
        else s += gear(gx, gy, 10.5, 8, t.now.includes(id) ? WT.edge : WT.small) + m(gx, gy, 6);
      }
    });

    return s;
  }
};
