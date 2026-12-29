/* The Dragon Kite's Tail: developed to 50% from riffs/fs-kite-b. */
module.exports = {
  rc: { cat: "K", type: 94, level: 2, title: "The Dragon Kite's Tail", how: "", inspired: "Learning to Draw: Kite" },
  draw(k) {
    const { WT, INK, GUIDE, PREV } = k;
    const cr = (p, closed, n = 12) => {                       // smooth curve through the points
      const g = i => closed ? p[(i + p.length) % p.length] : p[Math.max(0, Math.min(p.length - 1, i))], o = [];
      for (let i = 0; i < (closed ? p.length : p.length - 1); i++) for (let j = 0; j < n; j++) {
        const t = j / n, a = g(i - 1), b = g(i), c = g(i + 1), d = g(i + 2);
        o.push([0, 1].map(q => 0.5 * (2 * b[q] + (c[q] - a[q]) * t + (2 * a[q] - 5 * b[q] + 4 * c[q] - d[q]) * t * t + (3 * b[q] - a[q] - 3 * c[q] + d[q]) * t * t * t)));
      }
      o.push(closed ? o[0] : p[p.length - 1]);
      return o;
    };
    const raw = (p, o) => k.line(p, Object.assign({ soft: false }, o));
    const L = (p, w = WT.part, o = {}) => raw(p.length > 2 ? cr(p, false) : p, Object.assign({ w }, o));
    const S = (p, w = WT.edge) => raw(cr(p, true), { w, close: true, fill: "#fff" });
    const P = (p, w = WT.edge) => raw(p, { w, close: true, fill: "#fff" });
    const E = (x, y, rx, ry, w = WT.edge) => P(k.earc(x, y, rx, ry, 0, 360, 64), w);
    const C = (x, y, r, w = WT.edge) => E(x, y, r, r, w);
    let s = "";

    const spine = cr([[260, 390], [420, 440], [560, 505], [665, 625], [672, 765], [580, 855], [450, 862], [330, 832], [220, 860], [140, 930], [70, 985]], false, 60);
    const len = [0]; for (let i = 1; i < spine.length; i++) len.push(len[i - 1] + Math.hypot(spine[i][0] - spine[i - 1][0], spine[i][1] - spine[i - 1][1]));
    const idx = d => { const i = len.findIndex(v => v >= d); return i < 0 ? spine.length - 1 : i; };
    // each disc 0.84 of the one before
    const rs = [88, 74, 62, 52, 44], ds = [200];
    for (let i = 1; i < rs.length; i++) ds.push(ds[i - 1] + rs[i - 1] + rs[i] + 6);
    // the spine carries on, faintly, for the child's discs
    for (let d = ds[4] + rs[4] + 12; d < len[len.length - 1]; d += 14) { const p = spine[idx(d)]; s += k.dot(p[0], p[1], 1.8, GUIDE); }
    const frame = i => { const j = idx(ds[i]), a = spine[Math.max(0, j - 8)], b = spine[Math.min(spine.length - 1, j + 8)], m = Math.hypot(b[0] - a[0], b[1] - a[1]); return { c: spine[j], t: [(b[0] - a[0]) / m, (b[1] - a[1]) / m] }; };
    for (let i = rs.length - 1; i >= 0; i--) {
      const r = rs[i], { c, t } = frame(i), n = [-t[1], t[0]];
      const at = (u, v) => [c[0] + n[0] * u * r + t[0] * v * r, c[1] + n[1] * u * r + t[1] * v * r];
      // string to the disc before
      s += raw([at(0, -1), at(0, -1.2)], { w: WT.part });
      // bamboo bar with a feather at each end
      s += raw([at(-1.38, 0), at(1.38, 0)], { w: WT.bold });
      for (const q of [-1, 1]) {
        s += S([at(q * 1.3, 0), at(q * 1.45, 0.17), at(q * 1.62, 0.34), at(q * 1.66, 0.13), at(q * 1.52, -0.04)], WT.part);
        s += raw([at(q * 1.32, 0.02), at(q * 1.6, 0.28)], { w: WT.fine });
      }
      if (i === 4) { for (let a = 0; a < 30; a++) s += k.dot(c[0] + r * Math.cos(a * Math.PI / 15), c[1] + r * Math.sin(a * Math.PI / 15), 2, GUIDE); continue; }
      s += C(c[0], c[1], r, WT.edge) + C(c[0], c[1], r * 0.74, WT.part);
      // scales along the back half, the same on every disc
      for (const [u, v] of [[-0.36, -0.12], [0, -0.12], [0.36, -0.12], [-0.18, 0.2], [0.18, 0.2]])
        s += L([at(u - 0.18, v - 0.06), at(u - 0.11, v + 0.14), at(u, v + 0.2), at(u + 0.11, v + 0.14), at(u + 0.18, v - 0.06)], WT.small);
    }
    // flying string off to the side
    s += L([[175, 500], [125, 570], [52, 630]], WT.part);
    // the head, the same on both sides of x = 240
    const X = 240, m = p => p.map(q => [2 * X - q[0], q[1]]), both = f => f(p => p) + f(m);
    s += both(f => S(f([[175, 290], [140, 270], [112, 235], [118, 198], [130, 228], [160, 250], [205, 262]]), WT.edge));          // horns
    s += both(f => S(f([[135, 330], [80, 300], [95, 345], [58, 362], [95, 385], [66, 422], [110, 418], [100, 462], [150, 440]]), WT.bold)); // frill
    s += S([[240, 250], [315, 265], [360, 320], [368, 385], [350, 440], [310, 495], [240, 518], [170, 495], [130, 440], [112, 385], [120, 320], [165, 265]]);
    s += both(f => L(f([[142, 312], [168, 288], [200, 292], [222, 318]]), WT.edge));           // brows
    s += both(f => { const [[x, y]] = f([[183, 335]]); return C(x, y, 28, WT.bold) + C(x, y + 3, 16, WT.part) + k.dot(x, y + 4, 9, INK); });
    s += S([[240, 355], [272, 368], [288, 395], [266, 410], [240, 402], [214, 410], [192, 395], [208, 368]], WT.bold);   // snout
    s += both(f => L(f([[218, 390], [212, 380], [222, 376], [228, 386]]), WT.part));           // nostrils
    s += S([[165, 425], [200, 436], [240, 432], [280, 436], [315, 425], [298, 466], [270, 488], [240, 494], [210, 488], [182, 466]], WT.edge);  // mouth
    s += both(f => P(f([[188, 434], [210, 436], [200, 462]]), WT.part));                        // fangs
    s += L([[212, 488], [218, 468], [240, 462], [262, 468], [268, 488]], WT.part) + raw([[240, 464], [240, 482]], { w: WT.small });
    s += both(f => L(f([[195, 400], [140, 405], [100, 385], [62, 300], [75, 262]]), WT.part));  // whiskers
    s += both(f => L(f([[218, 268], [226, 290], [240, 300]]), WT.part));
    return s;
  }
};
