/* Twin Giants (rough sketch). Two players. Roll, trace the part with that number; already traced means one more roll. First whole giant wins. */
module.exports = {
  rc: { cat: "K", type: 279, level: 1, title: "Twin Giants", how: "", inspired: "Felix Dice Game" },
  draw(k) {
    const { line, solid, ribbon, smooth, circ, earc, dot, dotted, text, starPts, gearPts, WT, INK, PREV } = k;
    let s = "";
    const PIPS = { 0: [], 1: [[0, 0]], 2: [[-1, -1], [1, 1]], 3: [[-1, -1], [0, 0], [1, 1]], 4: [[-1, -1], [1, -1], [-1, 1], [1, 1]], 5: [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]], 6: [[-1, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [1, 1]] };
    const die = (x, y, s, n, rot = 0, w = k.WT.bold) => {
      const a = rot * Math.PI / 180, T = (px, py) => [x + px * Math.cos(a) - py * Math.sin(a), y + px * Math.sin(a) + py * Math.cos(a)], h = s / 2, r = s * .18, pts = [];
      for (const [cx, cy, a0] of [[h - r, -h + r, -90], [h - r, h - r, 0], [-h + r, h - r, 90], [-h + r, -h + r, 180]])
        for (let i = 0; i <= 6; i++) { const t = (a0 + i * 15) * Math.PI / 180; pts.push(T(cx + r * Math.cos(t), cy + r * Math.sin(t))); }
      let g = k.solid(pts, { w, soft: false });
      for (const [i, j] of PIPS[n]) { const p = T(i * s * .26, j * s * .26); g += k.dot(p[0], p[1], s * .075, k.INK); }
      return g;
    };

    s += text(425, 214, "Take turns. Roll and trace. Got it already? Roll once more.", { size: 22, anchor: "middle" });
    s += text(425, 244, "Same turns each. First whole giant wins; both can.", { size: 22, anchor: "middle" });
    // key: one whole giant in the middle strip, each part tagged with its die face
    const giant = (cx, y, q, ghost) => {
      const P = pts => pts.map(p => [cx + p[0] * q, y + p[1] * q]);
      const box = (x0, y0, x1, y1) => P([[x0, y0], [x1, y0], [x1, y1], [x0, y1], [x0, y0]]);
      const parts = [
        [box(-55, 0, 55, 85)],                                         // 1 head
        [box(-80, 95, 80, 260)],                                       // 2 body
        [P([[-85, 105], [-140, 130], [-160, 250], [-125, 255], [-108, 160], [-85, 150]])], // 3 one arm
        [P([[85, 105], [140, 130], [160, 250], [125, 255], [108, 160], [85, 150]])],       // 4 other arm
        [box(-70, 270, -15, 380), box(15, 270, 70, 380)],              // 5 legs
        [P(gearPts(0, 175, 40, 8).concat([gearPts(0, 175, 40, 8)[0]]))]];            // 6 heart gear
      let g = "";
      parts.forEach(set => set.forEach(p => g += ghost ? dotted(p, 13, 2.4) : solid(p, { w: WT.bold, soft: false })));
      return g; };
    s += giant(220, 450, .98, true) + giant(632, 450, .98, true);
    for (const cx of [220, 632]) s += dot(cx - 20, 484, 6, INK) + dot(cx + 20, 488, 6, INK);
    s += line([[425, 440], [425, 870]], { w: WT.part, soft: false });
    // the part cards
    const icon = (x, y, n) => { const R = (a, b, c, d, on) => solid([[x + a, y + b], [x + c, y + b], [x + c, y + d], [x + a, y + d]], { w: on ? WT.edge : WT.fine, soft: false });
      let g = R(-10, -34, 10, -18) + R(-16, -15, 16, 18) + R(-28, -13, -19, 17) + R(19, -13, 28, 17) + R(-13, 21, -3, 40) + R(3, 21, 13, 40);
      const hatch = (a, b, c, d) => { let h = ""; for (let yy = y + b + 3; yy < y + d; yy += 4) h += line([[x + a, yy], [x + c, yy]], { w: WT.bold }); return h; };
      if (n === 1) g += hatch(-10, -34, 10, -18); if (n === 2) g += hatch(-16, -15, 16, 18); if (n === 3) g += hatch(-28, -13, -19, 17); if (n === 4) g += hatch(19, -13, 28, 17);
      if (n === 5) g += hatch(-13, 21, -3, 40) + hatch(3, 21, 13, 40); if (n === 6) g += solid(gearPts(x, y + 2, 11, 8), { w: WT.edge, soft: false }) + line(circ(x, y + 2, 4), { w: WT.part });
      return g; };
    for (let n = 1; n <= 6; n++) { const x = 100 + (n - 1) * 130; s += die(x, 915, 46, n) + icon(x, 978, n); }
    s += die(425, 350, 70, 6, 12);

    return s;
  }
};
