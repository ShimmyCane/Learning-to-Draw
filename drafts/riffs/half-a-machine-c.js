/* Riff: What Carries the Castle? */
module.exports = {
  rc: { cat: "K", type: 92, level: 2, title: "What Carries the Castle?", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const { WT, INK, PREV } = k;
    let s = "";
    const S = (p, w = WT.edge, o = {}) => k.solid(p, Object.assign({ w }, o));
    const L = (p, w = WT.part, o = {}) => k.line(p, Object.assign({ w }, o));
    const H = { soft: false };
    const C = (x, y, r) => k.circ(x, y, r, 40);
    // a castle in the air with two bare axles under it
    const merlons = (x0, x1, y, n) => { const w = (x1 - x0) / (2 * n - 1), p = [];
      for (let i = 0; i < n; i++) { const a = x0 + 2 * i * w; p.push([a, y - 35], [a + w, y - 35]); if (i < n - 1) p.push([a + w, y], [a + 2 * w, y]); } return p; };
    // towers
    for (const x of [130, 560]) {
      s += S([[x, 640], [x, 330], ...merlons(x, x + 160, 330, 3), [x + 160, 330], [x + 160, 640]], WT.edge, H);
      s += S([[x + 60, 450], [x + 60, 400], ...k.earc(x + 80, 400, 20, 20, 180, 360), [x + 100, 400], [x + 100, 450]], WT.part);
    }
    // flag
    s += L([[425, 420], [425, 210]], WT.bold, H) + S([[425, 210], [530, 240], [425, 275]], WT.edge, H);
    // wall and gate
    s += S([[260, 640], [260, 455], ...merlons(260, 590, 455, 5), [590, 455], [590, 640]], WT.edge, H);
    s += S([[370, 640], [370, 560], ...k.earc(425, 560, 55, 55, 180, 360), [480, 560], [480, 640]], WT.edge);
    s += L([[425, 505], [425, 640]], WT.part, H);
    // heavy floor, then the bare axles
    s += S([[90, 640], [760, 640], [760, 700], [90, 700]], WT.edge, H);
    for (let x = 130; x < 760; x += 85) s += S(C(x, 670, 9), WT.small);
    for (const x of [230, 620]) s += S([[x - 30, 700], [x + 30, 700], [x + 16, 790], [x - 16, 790]], WT.edge, H) + S(C(x, 790, 24)) + k.dot(x, 790, 7, INK);
    return s;
  }
};
