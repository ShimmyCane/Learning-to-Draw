/* The Bubble Car Gets Big (fs-car), a grid enlargement developed to 50%.
   One drawing in cell units (u across, v down) is drawn twice: M() puts it on the small grid, B() on the big one,
   so both grids are square-celled and orthogonal and every start stroke and dot matches the model exactly. */
module.exports = {
  rc: { cat: "K", type: 94, level: 2, title: "The Bubble Car Gets Big", how: "", inspired: "Learning to Draw: Car" },
  draw(k) {
    const { WT, INK, PREV } = k;
    const NX = 5, NY = 4;                                   // columns and rows, the same on both grids
    const map = (x, y, c) => ([u, v]) => [x + u * c, y + v * c];  // the one mapping: square cells
    const M = map(50, 195, 52), B = map(50, 415, 150);

    // curves in cell units; a third value of 1 on a point makes a sharp corner there
    const spline = p => {
      const o = [];
      for (let i = 0; i < p.length - 1; i++) for (let j = 0; j < 14; j++) {
        const t = j / 14, a = p[Math.max(0, i - 1)], b = p[i], c = p[i + 1], d = p[Math.min(p.length - 1, i + 2)];
        o.push([0, 1].map(q => 0.5 * (2 * b[q] + (c[q] - a[q]) * t + (2 * a[q] - 5 * b[q] + 4 * c[q] - d[q]) * t * t + (3 * b[q] - a[q] - 3 * c[q] + d[q]) * t * t * t)));
      }
      o.push(p[p.length - 1].slice(0, 2));
      return o;
    };
    const open = p => {                                     // split at the corners, smooth each piece
      let o = [], s = 0;
      for (let i = 1; i < p.length; i++) if (p[i][2] || i === p.length - 1) { o = o.concat(spline(p.slice(s, i + 1))); s = i; }
      return o;
    };
    const loop = p => {                                     // a closed shape
      const c = p.findIndex(q => q[2]);
      if (c >= 0) { const r = p.slice(c).concat(p.slice(0, c)); return open(r.concat([r[0]])); }
      const n = p.length, o = spline([p[n - 1], ...p, p[0], p[1]]);
      return o.slice(14, 14 * (n + 1) + 1);
    };
    const arc = (u, v, r, a0 = 0, a1 = 360, ry = r) => k.earc(u, v, r, ry, a0, a1, 48);
    const ink = (poly, w = WT.bold) => ({ poly, w });
    const eye = (u, v, r) => [ink(arc(u, v, r)), ink(arc(u + r * 0.12, v + r * 0.1, r * 0.4), WT.part), { pupil: [u + r * 0.12, v + r * 0.1], r: r * 0.4 }];
    const draw = (P, c, list) => list.map(s => s.pupil ? k.dot(...P(s.pupil), s.r * c, INK) : k.line(s.poly.map(P), { w: s.w, soft: false })).join("");

    const grid = (P, c) => {
      let s = "";
      for (let i = 1; i < NX; i++) s += k.line([P([i, 0]), P([i, NY])], { w: WT.fine, c: PREV, soft: false });
      for (let j = 1; j < NY; j++) s += k.line([P([0, j]), P([NX, j])], { w: WT.fine, c: PREV, soft: false });
      return s + k.line([P([0, 0]), P([NX, 0]), P([NX, NY]), P([0, NY])], { w: WT.part, c: PREV, close: true, soft: false });
    };

    const crossings = polys => {                            // where an outline crosses a grid line
      const out = [];
      for (const poly of polys) for (let i = 1; i < poly.length; i++) for (const q of [0, 1]) {
        const a = poly[i - 1], b = poly[i], lo = Math.min(a[q], b[q]), hi = Math.max(a[q], b[q]);
        for (let g = Math.ceil(lo); g <= hi; g++) {
          if (g <= 0 || g >= (q ? NY : NX) || hi === lo) continue;
          const t = (g - a[q]) / (b[q] - a[q]), p = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
          if (!out.some(o => Math.hypot(o[0] - p[0], o[1] - p[1]) < 0.2)) out.push(p);
        }
      }
      return out;
    };

    const wl = 1.2, wr = 3.8, wy = 3.1;                       // wheels
    const shell = open([[0.6, 3.0, 1], [0.22, 2.9], [0.2, 2.45], [0.45, 2.1], [1.05, 1.9, 1], [1.3, 1.05], [1.95, 0.5], [2.65, 0.35], [3.4, 0.55], [3.85, 1.1], [4.05, 1.9, 1], [4.55, 2.05], [4.82, 2.4], [4.8, 2.9], [4.4, 3.0, 1]]);
    const arch = u => ink(arc(u, 3.03, 0.6, 183, 357));       // the mudguard over a wheel
    const sill = [ink([[1.8, 3.0], [3.2, 3.0]])];
    const wheel = u => [ink(arc(u, wy, 0.5)), ink(arc(u, wy, 0.22), WT.part), { pupil: [u, wy], r: 0.06 }];
    const winL = loop([[1.35, 1.75, 1], [1.55, 1.1], [2, 0.75], [2.45, 0.65, 1], [2.45, 1.75, 1]]);
    const winR = loop([[2.75, 0.65, 1], [3.25, 0.78], [3.6, 1.15], [3.75, 1.75, 1], [2.75, 1.75, 1]]);
    const model = [ink(shell), arch(wl), arch(wr), ...sill, ...wheel(wl), ...wheel(wr), ink(winL), ink(winR),
      ink([[2.6, 1.9], [2.6, 3.0]], WT.part), ink(arc(2.95, 2.15, 0.17, 0, 360, 0.07), WT.part),
      ink(arc(4.45, 2.45, 0.19)), ink(arc(0.45, 2.45, 0.12, 0, 360, 0.2), WT.part)];
    const start = [...wheel(wl), arch(wl)], dotted = [shell];

    let s = grid(M, 52) + grid(B, 150);
    s += draw(M, 52, model) + draw(B, 150, start);
    for (const p of crossings(dotted)) s += k.dot(...M(p), 2.4, INK) + k.dot(...B(p), 4, INK);
    // the arrow from small to big
    s += k.line(k.smooth([[342, 270], [455, 240], [540, 270], [580, 325], [588, 396]]), { w: WT.bold, soft: false }) + k.line([[570, 376], [588, 402], [602, 372]], { w: WT.bold, soft: false });
    return s;
  }
};
