/* Turn the Tiles, Find It (50%). Four small puzzles: turn each tile and draw it in the box beside it.
   Then copy the four answers, bigger, into the numbered squares: together they make a fish that no tile shows alone. */
module.exports = {
  rc: { cat: "K", type: 94, level: 2, title: "Turn the Tiles, Find It", how: "", inspired: "Learning to Draw: Quilt square" },
  draw(k) {
    const { WT, PREV, INK } = k;
    const L = (p, w, o) => k.line(p, Object.assign({ w, soft: false }, o || {}));
    const box = (x, y, z, w) => L([[x, y], [x + z, y], [x + z, y + z], [x, y + z]], w, { close: true });
    // the fish, in a 2 x 2 square
    const oval = (x, y, rx, ry) => k.earc(x, y, rx, ry, 0, 360, 240).concat(k.earc(x, y, rx, ry, 0, 3, 3));
    const fish = [
      oval(1.12, 1, 0.68, 0.56),                                          // body
      [[0.45, 0.84], [0.14, 0.42], [0.14, 1.58], [0.45, 1.16]],           // tail
      k.earc(1.45, 0.74, 0.12, 0.12, 0, 360, 80),                         // eye
      k.smooth([[1.8, 1.04], [1.62, 1.16], [1.42, 1.14]], 16),            // mouth
      k.smooth([[0.85, 0.48], [1.05, 0.16], [1.4, 0.48]], 16),            // top fin
      k.smooth([[0.9, 1.52], [1.0, 1.82], [1.3, 1.54]], 16),              // bottom fin
      k.smooth([[1.02, 0.46], [0.86, 1], [1.02, 1.54]], 30),              // stripe
      k.earc(1.83, 0.3, 0.1, 0.1, 0, 360, 60)                             // bubble
    ];
    const quad = [[0, 0], [1, 0], [0, 1], [1, 1]], inside = v => v >= -1e-6 && v <= 1 + 1e-6;
    // the pieces of the fish in one quarter, in 0..1
    const part = q => { const out = []; for (const line of fish) { let run = [];
      const flush = () => { if (run.length > 1) out.push(run); run = []; };
      for (let i = 1; i < line.length; i++) for (let j = 0; j <= 8; j++) {
        const u = line[i - 1][0] + (line[i][0] - line[i - 1][0]) * j / 8 - quad[q][0], v = line[i - 1][1] + (line[i][1] - line[i - 1][1]) * j / 8 - quad[q][1];
        if (inside(u) && inside(v)) run.push([u, v]); else flush();
      }
      flush(); } return out; };
    const turn = n => ([u, v]) => { for (let i = 0; i < n; i++) [u, v] = [1 - v, u]; return [u, v]; };   // clockwise quarters
    const place = (lines, x, y, z, w) => lines.map(p => L(p.map(([u, v]) => [x + u * z, y + v * z]), w)).join("");
    // dots where lines meet the sides, to start from
    const starts = (lines, x, y, z) => lines.flatMap(p => [p[0], p[p.length - 1]]).filter(([u, v]) => Math.min(u, v, 1 - u, 1 - v) < 0.02)
      .map(([u, v]) => k.dot(x + u * z, y + v * z, 3, PREV)).join("");
    const badge = (x, y, n) => L(k.earc(x, y, 14, 14, 0, 360, 36), WT.part) + k.text(x, y + 6, String(n), { size: 17, anchor: "middle", font: "ui", weight: 600 });
    const curl = (x, y) => { const p = k.earc(x, y, 14, 14, 200, 340, 20), [ex, ey] = p[p.length - 1], a = 70 * Math.PI / 180;
      const barb = d => [ex - 9 * Math.cos(a + d), ey - 9 * Math.sin(a + d)]; return L(p, WT.part) + L([barb(0.5), [ex, ey], barb(-0.5)], WT.part); };
    let s = "";
    const turns = [1, 2, 3, 1], at = [[70, 215], [455, 215], [70, 385], [455, 385]];
    at.forEach(([x, y], q) => {
      const n = turns[q], shown = part(q).map(p => p.map(turn((4 - n) % 4))), answer = part(q);
      s += badge(x, y + 8, q + 1) + box(x + 24, y, 135, WT.part) + place(shown, x + 24, y, 135, WT.bold);
      for (let i = 0; i < n; i++) s += curl(x + 182, y + 68 + (i - (n - 1) / 2) * 30);
      s += box(x + 205, y, 135, WT.part) + starts(answer, x + 205, y, 135);
    });
    // put the four answers together
    const z = 210, x0 = 425 - z, y0 = 570;
    quad.forEach(([i, j], q) => {
      s += box(x0 + i * z, y0 + j * z, z, WT.part) + starts(part(q), x0 + i * z, y0 + j * z, z);
      s += badge(i ? x0 + 2 * z + 24 : x0 - 24, y0 + j * z + 24, q + 1);
    });
    s += box(x0, y0, 2 * z, WT.edge);
    return s;
  }
};
