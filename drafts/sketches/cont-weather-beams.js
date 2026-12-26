/* Three Sunbeams (rough). Beams of one width land small in the middle and stretched at the sides of a round Earth. */
module.exports = {
  rc: { cat: "K", type: 240, level: 2, title: "Three Sunbeams", how: "", inspired: "Felix Continents" },
  draw(k) {
    const { line, solid, earc, circ, smooth, dot, INK, WT } = k;
    let s = "";
    const CX = 425, CY = 1005, R = 370;
    const gy = x => CY - Math.sqrt(R * R - (x - CX) * (x - CX));
    // Sun, low-lidded, with short rays
    for (let a = 8; a <= 172; a += 20.5) { const c = Math.cos(a * Math.PI / 180), n = Math.sin(a * Math.PI / 180); s += line([[425 + 122 * c, 196 + 122 * n], [425 + 152 * c, 196 + 152 * n]], { w: WT.bold }); }
    s += solid(earc(425, 196, 108, 108, 0, 180, 40), { w: WT.edge });
    [-1, 1].forEach(g => s += line(earc(425 + g * 36, 226, 15, 9, 15, 165, 10), { w: WT.bold }));
    s += line(earc(425, 252, 26, 16, 20, 160, 12), { w: WT.bold });
    // the three beams, all the same width
    [[115, 327], [375, 353], [635, 327]].forEach(([x, y]) => {
      [x - 20, x + 80].forEach(() => {});
    });
    [[[105, 345], [105, gy(105)]], [[205, 345], [205, gy(205)]], [[375, 355], [375, gy(375)]], [[475, 355], [475, gy(475)]], [[645, 345], [645, gy(645)]], [[745, 345], [745, gy(745)]]]
      .forEach(p => s += line(p, { w: WT.small, dash: "14 10", soft: false }));
    // Earth
    s += solid(earc(CX, CY, R, R, 180, 360, 90).concat([[CX + R, 1012], [CX - R, 1012]]), { w: WT.edge, soft: false });
    // the patches the beams make
    [[105, 205], [375, 475], [645, 745]].forEach(([a, b]) => {
      const top = [], low = [];
      for (let i = 0; i <= 12; i++) { const x = a + (b - a) * i / 12, y = gy(x), ux = (CX - x) / R, uy = (CY - y) / R; top.push([x, y]); low.unshift([x + ux * 26, y + uy * 26]); }
      s += solid(top.concat(low), { w: WT.bold, soft: false });
    });
    // lion on top, middle
    const lx = 425, ly = gy(425);
    s += solid(smooth([[lx + 34, ly - 30], [lx + 78, ly - 40], [lx + 82, ly - 78], [lx + 70, ly - 78], [lx + 66, ly - 52], [lx + 34, ly - 46]]), { w: WT.part });
    s += solid(circ(lx + 79, ly - 86, 11, 16), { w: WT.part });
    s += solid(smooth([[lx - 34, ly], [lx - 44, ly - 48], [lx, ly - 70], [lx + 44, ly - 48], [lx + 34, ly], [lx - 34, ly]]), { w: WT.bold });
    [-20, 20].forEach(d => s += solid(earc(lx + d, ly - 6, 15, 9, 0, 360, 18), { w: WT.part }));
    const mane = []; for (let i = 0; i <= 32; i++) { const a = i / 32 * Math.PI * 2, r = i % 2 ? 50 : 62; mane.push([lx + r * Math.cos(a), ly - 92 + r * Math.sin(a)]); }
    s += solid(mane, { w: WT.bold });
    [-1, 1].forEach(g => s += solid(circ(lx + g * 27, ly - 121, 11, 16), { w: WT.part }));
    s += solid(circ(lx, ly - 90, 36, 30), { w: WT.bold });
    s += dot(lx - 13, ly - 99, 4.5, INK) + dot(lx + 13, ly - 99, 4.5, INK);
    s += solid([[lx - 8, ly - 86], [lx + 8, ly - 86], [lx, ly - 77]], { w: WT.part, soft: false }) + line(smooth([[lx - 14, ly - 70], [lx - 4, ly - 68], [lx, ly - 77], [lx + 4, ly - 68], [lx + 14, ly - 70]]), { w: WT.small });
    // turned to stand on the slope
    const on = (x, pts) => { const y = gy(x), a = Math.asin((x - CX) / R), c = Math.cos(a), n = Math.sin(a); return pts.map(([u, v]) => [x + u * c - v * n, y + u * n + v * c]); };
    // penguin
    const p = (pts, w) => solid(on(155, pts), { w: w || WT.bold });
    s += p(smooth([[-34, -8], [-42, -60], [-24, -112], [0, -124], [24, -112], [42, -60], [34, -8], [0, -2], [-34, -8]]));
    s += p(smooth([[-22, -16], [-28, -56], [-14, -92], [0, -84], [14, -92], [28, -56], [22, -16], [0, -10], [-22, -16]]), WT.part);
    s += p(smooth([[-38, -76], [-60, -48], [-58, -36], [-38, -44]]), WT.part) + p(smooth([[38, -76], [60, -48], [58, -36], [38, -44]]), WT.part);
    s += p(earc(-18, -3, 17, 7, 0, 360, 16), WT.part) + p(earc(18, -3, 17, 7, 0, 360, 16), WT.part);
    s += p([[-10, -96], [10, -96], [0, -82]], WT.part);
    on(155, [[-10, -106], [10, -106]]).forEach(q => s += dot(q[0], q[1], 4, INK));
    // fox
    const f = (pts, w) => solid(on(672, pts), { w: w || WT.bold });
    s += f(smooth([[22, -8], [44, -16], [54, -44], [44, -68], [34, -48], [18, -34]]));
    s += f(smooth([[-30, -2], [-34, -44], [0, -62], [32, -40], [30, -2], [-30, -2]]));
    s += f([[-36, -112], [-34, -150], [-8, -122]], WT.part) + f([[36, -112], [34, -150], [8, -122]], WT.part);
    s += f(smooth([[-42, -100], [-24, -124], [0, -128], [24, -124], [42, -100], [14, -68], [0, -62], [-14, -68], [-42, -100]]));
    s += f(earc(0, -67, 8, 6, 0, 360, 14), WT.part);
    on(672, [[-15, -98], [15, -98]]).forEach(q => s += dot(q[0], q[1], 4, INK));
    s += f(earc(-14, -4, 13, 8, 0, 360, 16), WT.part) + f(earc(14, -4, 13, 8, 0, 360, 16), WT.part);
    return s;
  }
};
