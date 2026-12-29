/* Turn the Curves (50%). The rule: the two framed rows repeat down the page.
   Each square holds two quarter circles from middle of side to middle of side, so every join is exact. */
module.exports = {
  rc: { cat: "K", type: 94, level: 2, title: "Turn the Curves", how: "", inspired: "Learning to Draw: Quilt square" },
  draw(k) {
    const { WT, PREV, GUIDE } = k, c = 136, x0 = 425 - 2 * c, y0 = 198;
    const L = (p, w, o) => k.line(p, Object.assign({ w, soft: false }, o || {}));
    const BLOCK = [[0, 1, 1, 0], [1, 0, 0, 1]];
    const tile = (i, j) => {
      const x = x0 + i * c, y = y0 + j * c, A = (px, py, a) => L(k.earc(px, py, c / 2, c / 2, a, a + 90, 30), WT.edge);
      return BLOCK[j % 2][i] ? A(x + c, y, 90) + A(x, y + c, 270) : A(x, y, 0) + A(x + c, y + c, 180);
    };
    let s = "";
    for (let i = 0; i <= 4; i++) s += L([[x0 + i * c, y0], [x0 + i * c, y0 + 6 * c]], WT.fine, { c: PREV });
    for (let j = 0; j <= 6; j++) s += L([[x0, y0 + j * c], [x0 + 4 * c, y0 + j * c]], WT.fine, { c: PREV });
    // the repeat, framed
    const frame = (j, w, col) => L([[x0, y0 + j * c], [x0 + 4 * c, y0 + j * c], [x0 + 4 * c, y0 + (j + 2) * c], [x0, y0 + (j + 2) * c]], w, { close: true, c: col });
    s += frame(2, WT.bold, PREV) + frame(4, WT.bold, PREV);
    s += frame(0, WT.edge, k.INK);
    for (let j = 0; j < 2; j++) for (let i = 0; i < 4; i++) s += tile(i, j);
    s += tile(0, 2);
    // middles of the sides: where every curve starts and stops
    for (let j = 2; j < 6; j++) for (let i = 0; i < 4; i++) {
      if (j === 2 && i === 0) continue;
      const x = x0 + i * c, y = y0 + j * c;
      [[x + c / 2, y], [x + c / 2, y + c], [x, y + c / 2], [x + c, y + c / 2]].forEach(p => s += k.dot(p[0], p[1], 2.8, PREV));
    }
    return s;
  }
};
