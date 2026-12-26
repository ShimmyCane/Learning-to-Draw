/* Race the Lightning (rough). Two players, two storm clouds, two roofs crosswise. Each turn is one zigzag to a free dot; only one bolt can get through. */
module.exports = {
  rc: { cat: "K", type: 253, level: 2, title: 'Race the Lightning', how: "", inspired: "Generate Clouds" },
  draw(k) {
    const { line, solid, ribbon, earc, circ, smooth, gearPts, starPts, heartPts, dotted, dot, text, INK, PREV, WT } = k;
    let s = "";
    // a cloud edge: a bump between each pair of points (go clockwise); b = how round each bump is
    const puff = (p, b = 0.32, flat = []) => { const o = []; p.forEach((a, i) => { const z = p[(i + 1) % p.length], dx = z[0] - a[0], dy = z[1] - a[1], q = flat.includes(i) ? 0 : b;
      const cx = (a[0] + z[0]) / 2 + dy * q * 2, cy = (a[1] + z[1]) / 2 - dx * q * 2;
      for (let j = 0; j < 12; j++) { const t = j / 12, u = 1 - t; o.push([u * u * a[0] + 2 * u * t * cx + t * t * z[0], u * u * a[1] + 2 * u * t * cy + t * t * z[1]]); } }); o.push(o[0]); return o; };
    s += text(425, 214, "Take turns: one zigzag to a free dot.", { size: 27, anchor: "middle" }) + text(425, 248, "First to the roof with your shape wins.", { size: 27, anchor: "middle" });
    const cloud = x => solid(puff([[x - 100, 350], [x - 65, 295], [x, 275], [x + 68, 298], [x + 100, 350], [x + 40, 372], [x - 40, 372]], 0.24, [4, 5, 6]), { w: WT.edge });
    s += cloud(180) + cloud(670);
    const star = (x, y, R) => solid(starPts(x, y, R, R * 0.45), { w: WT.bold, close: true, soft: false });
    const heart = (x, y, R) => solid(heartPts(x, y, R), { w: WT.bold });
    s += star(180, 330, 30) + heart(670, 332, 27);
    for (let r = 0; r < 7; r++) for (let c = 0; c < (r % 2 ? 7 : 8); c++) s += dot(120 + (r % 2 ? 44 : 0) + c * 87, 430 + r * 68, 4.5, INK);
    // each cloud has its first spark
    s += line([[180, 366], [207, 430]], { w: WT.edge, soft: false }) + line([[670, 366], [642, 430]], { w: WT.edge, soft: false });
    // roofs, crosswise
    const house = x => solid([[x - 65, 1018], [x - 65, 935], [x + 65, 935], [x + 65, 1018]], { w: WT.bold, soft: false }) + solid([[x - 85, 938], [x, 868], [x + 85, 938]], { w: WT.bold, close: true, soft: false });
    s += house(180) + house(670) + heart(180, 975, 26) + star(670, 975, 30);
    return s;
  }
};
