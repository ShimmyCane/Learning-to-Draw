// The Biggest Forest (rough). Two players grow pines or palms in an island.
module.exports = {
  rc: { cat: "K", type: 235, level: 2, title: "The Biggest Forest", how: "Biggest forest wins", inspired: "Felix Continents" },
  draw(k) {
    const { line, solid, dot, dotted, circ, earc, ribbon, smooth, text, WT, INK } = k;
    let s = "";
    const R = 56, hx = R * Math.sqrt(3), rows = [3, 4, 5, 4, 3], top = 450;
    const hex = (x, y) => { const o = []; for (let i = 0; i <= 6; i++) { const a = (i * 60 - 90) * Math.PI / 180; o.push([x + R * Math.cos(a), y + R * Math.sin(a)]); } return o; };
    // the coast and waves
    s += solid(smooth([[425, 362], [610, 400], [715, 540], [720, 700], [610, 860], [425, 925], [240, 870], [128, 710], [135, 540], [250, 405], [425, 362]], 12), { w: WT.edge });
    [[60, 420], [70, 900], [700, 930], [710, 370], [350, 975]].forEach(p => s += line(smooth([p, [p[0] + 18, p[1] - 12], [p[0] + 38, p[1]], [p[0] + 56, p[1] - 12], [p[0] + 76, p[1]]]), { w: WT.part }));
    rows.forEach((n, r) => { for (let i = 0; i < n; i++) s += line(hex(425 + (i - (n - 1) / 2) * hx, top + r * R * 1.5), { w: WT.part, soft: false }); });
    // who plays what
    const pine = (x, y, h) => solid([[x, y - h], [x + h * 0.34, y - h * 0.42], [x + h * 0.16, y - h * 0.45], [x + h * 0.44, y], [x - h * 0.44, y], [x - h * 0.16, y - h * 0.45], [x - h * 0.34, y - h * 0.42], [x, y - h]], { w: WT.bold, soft: false }) + line([[x, y], [x, y + h * 0.18]], { w: WT.bold });
    const palm = (x, y, h) => { let o = line([[x + 4, y], [x - 4, y - h * 0.35], [x + 2, y - h * 0.68]], { w: WT.edge });
      [[-38, 6], [-26, -22], [4, -32], [30, -18], [38, 10]].forEach(d => o += solid(smooth([[x + 2, y - h * 0.68], [x + d[0] * 0.6, y - h * 0.68 + d[1] - 8], [x + d[0], y - h * 0.68 + d[1]], [x + d[0] * 0.5, y - h * 0.68 + d[1] * 0.3 + 4], [x + 2, y - h * 0.68]]), { w: WT.part })); return o; };
    s += pine(150, 310, 112) + palm(700, 328, 126);
    return s;
  }
};
