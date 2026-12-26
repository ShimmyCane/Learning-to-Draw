module.exports = {
  rc: { cat: "K", type: 90, level: 2, title: "Stairs That Can't Be", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const { line, solid, ribbon, smooth, circ, earc, dot, dotted, text, gearPts, WT, INK, GUIDE, PREV } = k;
    let s = "";
    // Penrose stair: sides of 7, 7, 2, 2 steps rising 5 units in all, so the isometric loop closes on itself
    const n = [7, 7, 2, 2], h = 5 / 18, U = 66, wid = 1, deep = 1, c = Math.cos(Math.PI / 6);
    const raw = (x, y, z) => [(x - y) * c * U, ((x + y) / 2 - z) * U];
    const blocks = []; let x = 0, y = 0, z = 0;
    const dirs = [[1, 0], [0, 1], [-1, 0], [0, -1]];
    dirs.forEach(([dx, dy], side) => { for (let i = 0; i < n[side]; i++) { blocks.push({ x, y, z }); x += dx; y += dy; z += h; } });
    const all = blocks.flatMap(b => [raw(b.x, b.y, b.z), raw(b.x + wid, b.y, b.z - deep), raw(b.x, b.y + wid, b.z - deep), raw(b.x + wid, b.y + wid, b.z - deep)]);
    const mid = i => (Math.min(...all.map(p => p[i])) + Math.max(...all.map(p => p[i]))) / 2;
    const ox = 425 - mid(0), oy = 640 - mid(1);
    const P = (x, y, z) => { const p = raw(x, y, z); return [p[0] + ox, p[1] + oy]; };
    const at = (x, y) => blocks.find(q => q.x === x && q.y === y);
    const edge = { w: WT.part, soft: false };
    const block = (b, i) => {
      const { x, y, z } = b, X = x + wid, Y = y + wid, t = dirs[n.findIndex((_, k) => i < n.slice(0, k + 1).reduce((p, q) => p + q))];
      let o = "";
      // the two faces we can see: a riser where the neighbour is lower, a smooth sloping wall where there is none
      for (const [ex, ey, A, B] of [[1, 0, [X, Y], [X, y]], [0, 1, [x, Y], [X, Y]]]) {
        const q = at(x + ex, y + ey);
        if (q) { if (q.z < z) o += solid([P(...A, z), P(...B, z), P(...B, q.z), P(...A, q.z)], edge); continue; }
        const low = ([u, v]) => z - deep + h * ((u - x - 0.5) * t[0] + (v - y - 0.5) * t[1]);
        o += line([P(...A, z), P(...B, z), P(...B, low(B)), P(...A, low(A))], { w: 0.1, c: "#fff", fill: "#fff", close: true, soft: false });
        o += line([P(...A, low(A)), P(...B, low(B))], edge);
        const next = at(x + ey, y + ex);                       // the next block along this wall
        o += line([P(...B, z), P(...B, ey && next ? next.z : z)], edge);
        const prev = at(x - ey, y - ex);
        if (!next) o += line([P(...(ex ? A : B), z), P(...(ex ? A : B), low(ex ? A : B))], edge);
        if (!prev) o += line([P(...(ex ? B : A), z), P(...(ex ? B : A), low(ex ? B : A))], edge);
        if (ex && next) o += line([P(...A, z), P(...A, next.z)], edge);
        if (prev) o += line([P(...(ex ? B : A), z), P(...(ex ? B : A), prev.z)], edge);
      }
      return o + solid([P(x, y, z), P(X, y, z), P(X, Y, z), P(x, Y, z)], edge);
    };
    const order = blocks.map((b, i) => i).sort((a, b) => (blocks[a].x + blocks[a].y) - (blocks[b].x + blocks[b].y) || a - b);
    for (const i of order) s += block(blocks[i], i);
    const soldier = (i, d) => {
      const b = blocks[i], [px, py] = P(b.x + wid / 2, b.y + wid / 2, b.z);
      let o = "";
      for (const q of [-1, 1]) o += solid(ribbon([[px + q * 12, py - 35], [px + q * 16 + d * 6, py]], [9, 8]), { w: WT.small });
      o += solid(smooth([[px - 24, py - 30], [px - 20, py - 72], [px, py - 82], [px + 20, py - 72], [px + 24, py - 30], [px - 24, py - 30]]), { w: WT.bold });
      o += solid(circ(px + d * 8, py - 92, 17), { w: WT.part }) + solid(earc(px + d * 8, py - 100, 23, 22, 180, 360, 18), { w: WT.bold });
      o += line([[px - d * 22, py - 8], [px - d * 34, py - 125]], { w: WT.part, soft: false });
      return o + dot(px + d * 14, py - 90, 3, INK);
    };
    for (const [i, d] of [[2, 1], [5, 1], [10, -1], [13, -1]].sort((a, b) => (blocks[a[0]].x + blocks[a[0]].y) - (blocks[b[0]].x + blocks[b[0]].y))) s += soldier(i, d);
    return s;
  }
};
