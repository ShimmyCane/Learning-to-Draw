// Bridge Builders: a two-player pencil game on the stepping stones of a slanting river (the game of Hex).
// Take turns marking one stone. The beaver wants a path from the top bank to the bottom bank, the duck
// from the left bank to the right. Stones that touch are a step. The board can never end in a draw.
module.exports = {
  rc: { cat: "K", type: 94, level: 2, title: "Bridge Builders", how: "Take turns marking a stone. Join your two banks to win!", inspired: "Felix Gear Wars" },
  draw(k) {
    const { WT, INK } = k;
    let s = "";
    const L = (p, w = WT.part, o = {}) => k.line(p, Object.assign({ w }, o));
    const S = (p, w = WT.part, o = {}) => k.solid(p, Object.assign({ w }, o));
    const H = { soft: false };
    const C = (x, y, r, w = WT.part, o = {}) => S(k.circ(x, y, r), w, o);
    const E = (x, y, rx, ry) => k.earc(x, y, rx, ry, 0, 360, 36);
    const box = (x, y, w, h, wt = WT.bold) => S([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], wt, H);

    // ---------- the river and its four banks ----------
    const N = 7, D = 60, RH = D * 0.866, X0 = 153, Y0 = 380;
    const at = (i, j) => [X0 + j * D + i * D / 2, Y0 + i * RH];       // row i, column j
    const TL = [82, 335], TR = [531, 335], BR = [763, 737], BL = [314, 737];
    const W = [TL, TR, BR, BL];
    s += L([TL, TR], WT.edge, H) + L([BL, BR], WT.edge, H) + L([TL, BL], WT.edge, H) + L([TR, BR], WT.edge, H);
    // beaver banks: logs along the top and bottom
    const log = (x, y, w) => S([[x, y - 11], [x + w, y - 11], [x + w, y + 11], [x, y + 11]], WT.bold, H) + S(E(x + w, y, 6, 11), WT.part) + C(x + w, y, 3, WT.small) + L([[x + 10, y - 3], [x + w * 0.5, y - 3]], WT.fine, H) + L([[x + w * 0.4, y + 4], [x + w - 14, y + 4]], WT.fine, H);
    for (let i = 0; i < 4; i++) s += log(86 + i * 112, 321, 102) + log(318 + i * 112, 751, 102);
    // duck banks: reeds along the slanting sides
    const reed = (x, y) => L([[x, y + 14], [x - 2, y - 16]], WT.part) + S(E(x - 2, y - 22, 4.5, 10), WT.part) + L([[x, y + 14], [x - 11, y - 2], [x - 13, y - 12]], WT.small) + L([[x, y + 14], [x + 9, y - 4], [x + 14, y - 10]], WT.small);
    for (let i = 0; i < 9; i++) {
      const t = (i + 0.5) / 9;
      s += reed(TL[0] + (BL[0] - TL[0]) * t - 17, TL[1] + (BL[1] - TL[1]) * t) + reed(TR[0] + (BR[0] - TR[0]) * t + 20, TR[1] + (BR[1] - TR[1]) * t);
    }

    // ---------- the stones ----------
    const stone = (x, y, r = 25.5) => S([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(i => { const a = i * Math.PI / 6 + 0.2, q = r * (1 + 0.035 * Math.sin(i * 1.9 + x * 0.07 + y * 0.05)); return [x + q * Math.cos(a), y + q * 0.96 * Math.sin(a)]; }), WT.bold) + L(k.earc(x, y, r * 0.8, r * 0.76, 30, 100), WT.fine);
    for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) { const [x, y] = at(i, j); s += stone(x, y); }

    // ---------- the builders' marks: the beaver's plank cross, the duck's spiral ----------
    const bm = (x, y, q = 1) => L([[x - 13 * q, y - 13 * q], [x + 13 * q, y + 13 * q]], WT.edge, H) + L([[x + 13 * q, y - 13 * q], [x - 13 * q, y + 13 * q]], WT.edge, H);
    const dm = (x, y, q = 1) => { const p = []; for (let a = 0; a <= 720; a += 30) { const r = (2 + 14 * a / 720) * q, t = a * Math.PI / 180; p.push([x + r * Math.cos(t), y + r * Math.sin(t)]); } return L(p, WT.bold); };
    // ---------- the builders ----------
    const beaver = (x, y, q = 1) => {
      let o = [-1, 1].map(d => C(x + d * 17 * q, y - 20 * q, 8 * q, WT.part)).join("");
      o += S(E(x, y, 25 * q, 24 * q), WT.bold) + k.dot(x - 9 * q, y - 8 * q, 3 * q, INK) + k.dot(x + 9 * q, y - 8 * q, 3 * q, INK) + S(E(x, y + 2 * q, 7 * q, 5 * q), WT.part, { fill: "#555" });
      o += L([[x - 11 * q, y + 11 * q], [x, y + 8 * q], [x + 11 * q, y + 11 * q]], WT.small) + S([[x - 7 * q, y + 11 * q], [x + 7 * q, y + 11 * q], [x + 7 * q, y + 22 * q], [x - 7 * q, y + 22 * q]], WT.part, H) + L([[x, y + 11 * q], [x, y + 22 * q]], WT.small, H);
      return o;
    };
    const duck = (x, y, q = 1) => S(E(x, y - 6 * q, 21 * q, 21 * q), WT.bold) + k.dot(x - 8 * q, y - 11 * q, 3 * q, INK) + k.dot(x + 8 * q, y - 11 * q, 3 * q, INK) +
      S([[x - 16 * q, y + 3 * q], [x, y - 3 * q], [x + 16 * q, y + 3 * q], [x + 10 * q, y + 12 * q], [x, y + 14 * q], [x - 10 * q, y + 12 * q]], WT.part) + L([[x - 13 * q, y + 5 * q], [x, y + 7 * q], [x + 13 * q, y + 5 * q]], WT.small) + L([[x - 2 * q, y - 27 * q], [x + 1 * q, y - 36 * q], [x + 8 * q, y - 34 * q]], WT.part);
    // whole bodies, standing in the two free corners
    const bigDuck = (x, y) => {
      let o = [-1, 1].map(d => S([[x + d * 8, y + 74], [x + d * 22, y + 76], [x + d * 40, y + 92], [x + d * 27, y + 89], [x + d * 19, y + 96], [x + d * 11, y + 89], [x + d * 1, y + 93]], WT.part)).join("");
      o += S(E(x, y + 48, 36, 33), WT.bold);
      for (const d of [-1, 1]) o += S([[x + d * 26, y + 24], [x + d * 45, y + 38], [x + d * 52, y + 62], [x + d * 50, y + 76], [x + d * 40, y + 68], [x + d * 37, y + 78], [x + d * 28, y + 64], [x + d * 23, y + 44]], WT.bold) + L([[x + d * 31, y + 40], [x + d * 40, y + 52], [x + d * 43, y + 64]], WT.fine);
      for (const [u, v] of [[-10, 50], [10, 50], [0, 62]]) o += L([[x + u - 6, y + v], [x + u, y + v + 4], [x + u + 6, y + v]], WT.fine);
      return o + duck(x, y + 6, 1.35);
    };
    const bigBeaver = (x, y) => {
      // flat scaly tail behind
      let o = S([[x + 20, y + 72], [x + 40, y + 60], [x + 68, y + 58], [x + 84, y + 70], [x + 74, y + 86], [x + 46, y + 88]], WT.bold);
      for (let i = 0; i < 4; i++) o += L([[x + 38 + i * 11, y + 64], [x + 50 + i * 11, y + 83]], WT.fine, H) + L([[x + 50 + i * 11, y + 63], [x + 38 + i * 11, y + 83]], WT.fine, H);
      o += S(E(x, y + 52, 34, 36), WT.bold) + [-1, 1].map(d => S(E(x + d * 20, y + 87, 15, 8), WT.part) + L([[x + d * 18, y + 90], [x + d * 18, y + 95]], WT.small, H) + L([[x + d * 26, y + 89], [x + d * 27, y + 94]], WT.small, H)).join("");
      // two paws gripping a stick for the bridge
      o += S([[x - 48, y + 52], [x + 46, y + 40], [x + 48, y + 52], [x - 46, y + 64]], WT.part, H) + S(E(x + 47, y + 46, 4, 6), WT.small);
      for (const d of [-1, 1]) { const py = y + 52 - d * 3; o += S([[x + d * 30, py - 22], [x + d * 34, py - 2], [x + d * 26, py + 10], [x + d * 14, py + 8], [x + d * 13, py - 4], [x + d * 22, py - 8]], WT.part) + L([[x + d * 18, py - 2], [x + d * 18, py + 7]], WT.small, H) + L([[x + d * 24, py - 3], [x + d * 25, py + 8]], WT.small, H); }
      return o + beaver(x, y, 1.35);
    };
    s += bigDuck(130, 640) + bigBeaver(690, 362);
    s += [-1, 1].map(d => L([[130 + d * 44 - 10, 742], [130 + d * 44, 737], [130 + d * 44 + 10, 742]], WT.small)).join("");
    // whose bank is whose
    s += beaver(560, 260, 0.95) + bm(620, 260) + beaver(190, 815, 0.95) + bm(250, 815);
    s += duck(92, 500, 0.9) + dm(92, 546, 0.9) + duck(758, 540, 0.9) + dm(758, 586, 0.9);

    // ---------- how to play, in pictures ----------
    const Y = 874, h = 144;
    const num = (x, n) => k.text(x + 14, Y + 24, String(n), { size: 20, anchor: "middle", font: "gear", weight: 700 });
    const pencil = (x, y) => S([[x, y], [x + 4, y - 11], [x + 20, y - 27], [x + 27, y - 20], [x + 11, y - 4]], WT.part, H) + L([[x + 4, y - 11], [x + 11, y - 4]], WT.small, H);
    // 1 and 2: one stone each turn
    [[1, 56, beaver, bm], [2, 172, duck, dm]].forEach(([n, x, who, mark]) => {
      s += box(x, Y, 108, h) + num(x, n) + who(x + 62, Y + 42, 0.95) + stone(x + 46, Y + 104) + mark(x + 46, Y + 104) + pencil(x + 66, Y + 98);
    });
    const chain = (x, mark, steps) => steps.map(([u, v]) => stone(x + u, Y + v, 14) + mark(x + u, Y + v, 0.55)).join("");
    // 3 blocking: the beaver's line runs into a wall of duck stones
    s += box(288, Y, 188, h) + num(288, 3);
    s += chain(0, bm, [[352, 26], [367, 50], [382, 74]]) + chain(0, dm, [[354, 100], [382, 102], [410, 100]]);
    s += duck(442, Y + 50, 0.95) + beaver(320, Y + 90, 0.7);
    s += [[-5, 0], [3, -5]].map(([u, v]) => L([[322 + u, Y + 56 + v], [320 + u * 1.6, Y + 66 + v]], WT.part, H)).join("");   // oh dear
    // 4 the goal: a chain of touching stones from bank to bank
    s += box(484, Y, 310, h) + num(484, 4);
    // beaver: top to bottom
    s += beaver(532, Y + 76, 0.9) + L([[572, Y + 12], [634, Y + 12]], WT.edge, H) + L([[572, Y + 132], [634, Y + 132]], WT.edge, H);
    s += chain(0, bm, [[594, 28], [609, 52], [594, 76], [609, 100], [594, 118]]);
    s += L([[644, Y + 18], [644, Y + h - 18]], WT.small, H);
    // duck: side to side
    s += duck(719, Y + 36, 0.85) + L([[658, Y + 66], [658, Y + 128]], WT.edge, H) + L([[780, Y + 66], [780, Y + 128]], WT.edge, H);
    s += chain(0, dm, [[673, 104], [696, 90], [719, 104], [742, 90], [765, 104]]);
    return s;
  }
};
