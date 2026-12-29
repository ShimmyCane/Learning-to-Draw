/* Make a Tile, Then Turn It (50%). Top: an example tile and its quarter turns (clockwise, computed).
   Middle: the child's tile and three turns. Bottom: the quilt. Lines end at the middles of the sides so tiles join. */
module.exports = {
  rc: { cat: "K", type: 94, level: 2, title: "Make a Tile, Then Turn It", how: "", inspired: "Learning to Draw: Quilt square" },
  draw(k) {
    const { WT, PREV, INK } = k;
    const L = (p, w, o) => k.line(p, Object.assign({ w, soft: false }, o || {}));
    const box = (x, y, z, w, o) => L([[x, y], [x + z, y], [x + z, y + z], [x, y + z]], w, Object.assign({ close: true }, o || {}));
    const mids = (x, y, z, r) => [[x + z / 2, y], [x + z, y + z / 2], [x + z / 2, y + z], [x, y + z / 2]].map(p => k.dot(p[0], p[1], r, PREV)).join("");
    // the example motif in a 1 x 1 square
    const arc = k.earc(0, 0, 0.5, 0.5, 0, 90, 30);
    const wave = k.smooth([[0.5, 1], [0.58, 0.78], [0.78, 0.58], [1, 0.5]], 14);
    const ball = k.earc(0.23, 0.77, 0.11, 0.11, 0, 360, 40);
    const turned = (n) => ([u, v]) => { for (let i = 0; i < n; i++) [u, v] = [1 - v, u]; return [u, v]; };
    const motif = (x, y, z, n, w) => [arc, wave, ball].map(p => L(p.map(turned(n)).map(([u, v]) => [x + u * z, y + v * z]), w)).join("");
    const turnArrow = (x, y, r = 22) => {                      // a quarter turn, clockwise
      const p = k.earc(x, y, r, r, 210, 330, 24), [ex, ey] = p[p.length - 1], a = (330 + 90) * Math.PI / 180;
      const barb = d => [ex - 11 * Math.cos(a + d), ey - 11 * Math.sin(a + d)];
      return L(p, WT.part) + L([barb(0.5), [ex, ey], barb(-0.5)], WT.part);
    };
    let s = "";
    const xs = [95, 275, 455, 635];
    xs.forEach((x, i) => {
      s += box(x, 215, 120, WT.part) + motif(x, 215, 120, i, WT.bold);
      if (i < 3) s += turnArrow(x + 150, 280);
    });
    // the child's own tile, then room for its turns
    s += box(95, 370, 175, WT.edge) + mids(95, 370, 175, 3.6);
    [330, 495, 660].forEach(x => {
      s += box(x, 420, 125, WT.part) + mids(x, 420, 125, 2.8);
      s += turnArrow(x - 20, 455, 15);
    });
    // the quilt
    const c = 145, x0 = 425 - 2 * c, y0 = 580;
    for (let i = 0; i <= 4; i++) s += L([[x0 + i * c, y0], [x0 + i * c, y0 + 3 * c]], WT.part);
    for (let j = 0; j <= 3; j++) s += L([[x0, y0 + j * c], [x0 + 4 * c, y0 + j * c]], WT.part);
    for (let j = 0; j < 3; j++) for (let i = 0; i < 4; i++) s += mids(x0 + i * c, y0 + j * c, c, 2.4);
    return s;
  }
};
