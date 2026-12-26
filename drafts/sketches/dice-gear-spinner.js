/* The Gear Spinner (rough sketch). No die needed: a paperclip on a pencil point spins. Draw a thing to do in each of the six wedges. */
module.exports = {
  rc: { cat: "K", type: 278, level: 1, title: "The Gear Spinner", how: "Spin, then draw.", inspired: "Felix Dice Game" },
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

    const cx = 425, cy = 560;
    s += solid(gearPts(cx, cy, 292, 24), { w: WT.edge, soft: false });
    s += solid(circ(cx, cy, 270), { w: WT.bold });
    for (let i = 0; i < 6; i++) { const a = (i * 60 - 90) * Math.PI / 180, m = a + Math.PI / 6;
      s += line([[cx, cy], [cx + 270 * Math.cos(a), cy + 270 * Math.sin(a)]], { w: WT.bold, soft: false });
      s += die(cx + 226 * Math.cos(m), cy + 226 * Math.sin(m), 42, i + 1, i * 60 + 30); }
    // one wedge begun: a piano keyboard
    const px = 495, py = 440;
    s += solid([[px, py - 30], [px + 90, py - 30], [px + 90, py + 25], [px, py + 25]], { w: WT.bold, soft: false });
    for (let x = px + 18; x < px + 90; x += 18) s += line([[x, py - 30], [x, py + 25]], { w: WT.part }) + solid([[x - 5, py - 30], [x + 5, py - 30], [x + 5, py], [x - 5, py]], { w: WT.bold, soft: false });
    // paperclip pointer and pencil
    s += line([[cx + 70, cy + 44], [cx + 8, cy - 8], [cx - 10, cy - 10], [cx - 14, cy + 6], [cx - 2, cy + 18], [cx + 96, cy + 100], [cx + 116, cy + 100], [cx + 120, cy + 82], [cx + 108, cy + 70], [cx + 24, cy]], { w: WT.edge });
    s += solid(circ(cx, cy, 9), { w: WT.edge }) + dot(cx, cy, 4, INK);
    // the clockwork under it, to finish
    s += solid(gearPts(180, 935, 55, 10), { w: WT.bold, soft: false }) + solid(circ(180, 935, 14), { w: WT.bold });
    s += dotted(gearPts(690, 945, 48, 9).concat([gearPts(690, 945, 48, 9)[0]]), 14, 2.6);

    return s;
  }
};
