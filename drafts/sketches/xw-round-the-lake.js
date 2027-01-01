// Round the Lake (rough). Two players claim land that touches their own. Both halves of the map are the same.
module.exports = {
  rc: { cat: "K", type: 284, level: 1, title: "Round the Lake", how: "", inspired: "Expansion Wars" },
  draw(k) {
    const { line, solid, ribbon, smooth, circ, earc, dot, dotted, text, starPts, gearPts, WT, INK } = k;
    let s = "";
    s += text(425, 214, "Take turns. Mark one land that touches yours. No boats!", { size: 22, anchor: "middle" });
    s += text(425, 244, "All full? A land is 1, a mushroom land is 2. Most wins.", { size: 22, anchor: "middle" });
    const X0 = 58, X1 = 792, Y0 = 274, Y1 = 1012, cx = 425, cy = 643;
    const half = [[120, 345], [250, 330], [395, 338], [545, 326], [705, 350], [150, 475], [300, 470], [455, 462], [620, 480], [110, 600], [235, 610]];
    const seeds = half.concat(half.map(([x, y]) => [2 * cx - x, 2 * cy - y]), [[cx, cy]]);
    const cell = i => { let p = [[X0, Y0], [X1, Y0], [X1, Y1], [X0, Y1]]; const [ax, ay] = seeds[i];
      seeds.forEach(([bx, by], j) => { if (j === i) return; const f = q => (q[0] - (ax + bx) / 2) * (bx - ax) + (q[1] - (ay + by) / 2) * (by - ay), o = [];
        p.forEach((q, n) => { const r = p[(n + 1) % p.length], a = f(q), b = f(r); if (a <= 0) o.push(q); if (a * b < 0) { const t = a / (a - b); o.push([q[0] + (r[0] - q[0]) * t, q[1] + (r[1] - q[1]) * t]); } }); p = o; }); return p; };
    // the same bend on a shared border, whichever land draws it
    const bend = (a, b) => { const turn = a[0] > b[0] || (a[0] === b[0] && a[1] > b[1]), [p, q] = turn ? [b, a] : [a, b], L = Math.hypot(q[0] - p[0], q[1] - p[1]);
      const edge = [[0, X0], [0, X1], [1, Y0], [1, Y1]].some(([d, v]) => Math.abs(p[d] - v) < .5 && Math.abs(q[d] - v) < .5); if (edge || L < 30) return [a, b];
      const side = (p[0] + q[0]) / 2 + (p[1] + q[1]) / 2 * 0.01 < cx + cy * 0.01 ? 1 : -1, n = [-(q[1] - p[1]) / L, (q[0] - p[0]) / L], out = [];
      for (let i = 0; i <= 10; i++) { const t = i / 10, h = Math.sin(t * Math.PI * 2) * L * 0.07 * (side > 0 ? 1 : 1); out.push([p[0] + (q[0] - p[0]) * t + n[0] * h, p[1] + (q[1] - p[1]) * t + n[1] * h]); }
      return turn ? out.reverse() : out; };
    seeds.forEach((_, i) => { const c = cell(i); let o = []; c.forEach((q, n) => o = o.concat(bend(q, c[(n + 1) % c.length]).slice(0, -1))); s += solid(o, { w: i === seeds.length - 1 ? WT.edge : WT.bold, soft: false }); });
    for (const [x, y] of [[395, 615], [440, 640], [390, 665]]) s += line(smooth([[x - 30, y], [x - 15, y - 9], [x, y], [x + 15, y + 9], [x + 30, y]]), { w: WT.part });
    const shroom = (x, y) => solid(smooth([[x - 10, y + 24], [x - 8, y], [x + 8, y], [x + 10, y + 24]]), { w: WT.part }) + solid(smooth([[x - 30, y + 2], [x - 20, y - 20], [x, y - 28], [x + 20, y - 20], [x + 30, y + 2], [x, y + 7], [x - 30, y + 2]]), { w: WT.bold });
    for (const i of [2, 5, 8, 13, 16, 19]) s += shroom(...seeds[i]);
    const castle = (x, y, flag) => solid([[x - 32, y + 30], [x - 32, y - 14], [x - 18, y - 14], [x - 18, y - 4], [x - 7, y - 4], [x - 7, y - 14], [x + 7, y - 14], [x + 7, y - 4], [x + 18, y - 4], [x + 18, y - 14], [x + 32, y - 14], [x + 32, y + 30]], { w: WT.edge, soft: false }) + line([[x, y - 14], [x, y - 52]], { w: WT.bold }) + solid(flag.map(([a, b]) => [x + a, y - 52 + b]), { w: WT.bold, soft: false });
    s += castle(112, 358, [[0, 0], [34, 11], [0, 22]]) + castle(738, 942, [[0, 0], [34, 0], [24, 11], [34, 22], [0, 22]]);
    return s;
  }
};
