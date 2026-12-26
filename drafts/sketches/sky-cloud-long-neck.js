/* The Very Long Neck (rough). A giraffe so tall that its neck passes every kind of cloud: fog, heaps, little flocks, then feathers of ice. The child fills the other side. */
module.exports = {
  rc: { cat: "K", type: 257, level: 1, title: 'The Very Long Neck', how: "", inspired: "Generate Clouds" },
  draw(k) {
    const { line, solid, ribbon, earc, circ, smooth, gearPts, starPts, heartPts, dotted, dot, text, INK, PREV, WT } = k;
    let s = "";
    // a cloud edge: a bump between each pair of points (go clockwise); b = how round each bump is
    const puff = (p, b = 0.32, flat = []) => { const o = []; p.forEach((a, i) => { const z = p[(i + 1) % p.length], dx = z[0] - a[0], dy = z[1] - a[1], q = flat.includes(i) ? 0 : b;
      const cx = (a[0] + z[0]) / 2 + dy * q * 2, cy = (a[1] + z[1]) / 2 - dx * q * 2;
      for (let j = 0; j < 12; j++) { const t = j / 12, u = 1 - t; o.push([u * u * a[0] + 2 * u * t * cx + t * t * z[0], u * u * a[1] + 2 * u * t * cy + t * t * z[1]]); } }); o.push(o[0]); return o; };
    // feathers of ice, very high (left), and the start of one (right)
    [[70, 262, 0], [110, 318, 1], [180, 245, 2]].forEach(([x, y]) => s += line(smooth([[x, y + 22], [x + 60, y - 2], [x + 125, y - 12], [x + 160, y - 34], [x + 138, y - 44]]), { w: WT.part }));
    s += dotted(smooth([[600, 340], [665, 318], [730, 308], [765, 286], [742, 275]], 10), 14, 2.3);
    // little flock clouds, middle height
    const tuft = (x, y, r) => solid(puff([[x - r, y], [x - r * 0.5, y - r * 0.55], [x + r * 0.3, y - r * 0.6], [x + r, y], [x, y + r * 0.3]], 0.28), { w: WT.part });
    [[90, 440], [170, 425], [250, 445], [125, 495], [210, 505], [290, 495]].forEach(([x, y]) => s += tuft(x, y, 30));
    s += tuft(620, 450, 30);
    // neck
    s += solid([[370, 940], [400, 320], [468, 320], [505, 940]], { w: WT.edge, soft: false });
    [[428, 390, 18], [442, 470, 22], [420, 545, 24], [455, 615, 25], [418, 700, 28], [462, 790, 30], [412, 870, 30]].forEach(([x, y, r]) => s += line(circ(x, y, r, 6), { w: WT.part, close: true, soft: false }));
    // head above it all
    s += line([[415, 262], [405, 215]], { w: WT.edge }) + line([[450, 262], [458, 215]], { w: WT.edge }) + solid(circ(405, 210, 10, 14), { w: WT.part }) + solid(circ(458, 210, 10, 14), { w: WT.part });
    s += solid(smooth([[398, 280], [355, 262], [362, 290], [398, 300]]), { w: WT.bold });
    s += solid(smooth([[398, 320], [395, 270], [425, 250], [465, 265], [530, 300], [545, 330], [515, 350], [470, 335], [440, 335], [398, 320]]), { w: WT.edge });
    s += line(earc(445, 285, 13, 8, 15, 165, 8), { w: WT.bold }) + dot(522, 315, 4, INK) + line(smooth([[495, 335], [518, 338], [535, 328]]), { w: WT.part });
    // one great heap cloud, in front of the neck
    s += solid(puff([[80, 690], [115, 625], [185, 615], [240, 560], [320, 590], [345, 650], [430, 655], [455, 690]], 0.3, [7]), { w: WT.edge });
    s += dotted(smooth([[550, 690], [575, 635], [630, 640], [665, 590], [725, 610], [745, 665], [785, 690]], 10), 15, 2.4) + line([[550, 690], [785, 690]], { w: WT.bold, soft: false });
    // fog round the knees
    [[60, 880, 300], [110, 920, 390], [500, 895, 720], [60, 960, 250], [320, 955, 640], [560, 985, 795], [130, 1000, 430]].forEach(([x, y, e]) => {
      const p = []; for (let t = x; t <= e; t += 8) p.push([t, y + 8 * Math.sin((t - x) / 28)]); s += line(p, { w: WT.part }); });
    return s;
  }
};
