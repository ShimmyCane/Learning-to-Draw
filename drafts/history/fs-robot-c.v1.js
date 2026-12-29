/* The Great Big Robot (fs-robot-c), a grid enlargement developed to 50%.
   One drawing in cell units (u across, v down) is drawn twice: M() puts it on the small grid, B() on the big one,
   so both grids are square-celled and orthogonal and every start stroke and dot matches the model exactly. */
module.exports = {
  rc: { cat: "K", type: 94, level: 2, title: "The Great Big Robot", how: "", inspired: "Learning to Draw: Robot on the grid" },
  draw(k) {
    const { WT, INK, PREV } = k;
    const NX = 4, NY = 4;                                   // columns and rows, the same on both grids
    const map = (x, y, c) => ([u, v]) => [x + u * c, y + v * c];  // the one mapping: square cells
    const M = map(135, 195, 58), B = map(135, 440, 145);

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

    const head = loop([[2, 0.4], [2.7, 0.45], [3, 0.75], [3, 1.3], [2.75, 1.6], [2, 1.65], [1.25, 1.6], [1, 1.3], [1, 0.75], [1.3, 0.45]]);
    const body = loop([[2, 1.82], [2.85, 1.85], [3.05, 2.1], [3.05, 2.9], [2.8, 3.18], [2, 3.2], [1.2, 3.18], [0.95, 2.9], [0.95, 2.1], [1.15, 1.85]]);
    const eyeL = eye(1.5, 1, 0.27), eyeR = eye(2.5, 1, 0.27);
    const claw = (u, v, dir) => [ink(arc(u, v, 0.27, dir + 40, dir + 320)), ink(arc(u, v, 0.11, dir + 50, dir + 310), WT.part)];
    const antenna = [ink([[2, 0.4], [2, 0.24]]), ink(arc(2, 0.14, 0.1))];
    const model = [ink(head), ink(body), ...antenna, ...eyeL, ...eyeR,
      ink(open([[1.6, 1.34], [2, 1.48], [2.4, 1.34]])),
      ink(open([[1, 0.82], [0.78, 0.82, 1], [0.78, 1.22, 1], [1, 1.22]]), WT.part), ink(open([[3, 0.82], [3.22, 0.82, 1], [3.22, 1.22, 1], [3, 1.22]]), WT.part),
      ink([[1.7, 1.64], [1.7, 1.83]]), ink([[2.3, 1.64], [2.3, 1.83]]),
      // one arm up and waving, one arm down
      ink(open([[0.95, 2.15], [0.55, 2], [0.5, 1.55]])), ink(open([[0.95, 2.45], [0.35, 2.3], [0.22, 1.52]])), ...claw(0.36, 1.27, -90),
      ink(open([[3.05, 2.15], [3.6, 2.4], [3.77, 3.02]])), ink(open([[3.05, 2.45], [3.38, 2.65], [3.5, 3.05]])), ...claw(3.63, 3.3, 90),
      ink(arc(2, 2.4, 0.38)), ink([[2, 2.4], [2.22, 2.18]], WT.part), { pupil: [2, 2.4], r: 0.06 },
      ink(arc(1.55, 2.98, 0.09), WT.part), ink(arc(2, 2.98, 0.09), WT.part), ink(arc(2.45, 2.98, 0.09), WT.part),
      // legs and feet
      ink([[1.4, 3.19], [1.4, 3.6]]), ink([[1.75, 3.2], [1.75, 3.6]]), ink([[2.25, 3.2], [2.25, 3.6]]), ink([[2.6, 3.19], [2.6, 3.6]]),
      ink(open([[1.85, 3.9, 1], [1.8, 3.65], [1.45, 3.57], [1.05, 3.68], [0.95, 3.9, 1], [1.85, 3.9]])),
      ink(open([[2.15, 3.9, 1], [2.2, 3.65], [2.55, 3.57], [2.95, 3.68], [3.05, 3.9, 1], [2.15, 3.9]]))];
    const start = [...eyeL, ...antenna], dotted = [head, body];

    let s = grid(M, 58) + grid(B, 145);
    s += draw(M, 58, model) + draw(B, 145, start);
    for (const p of crossings(dotted)) s += k.dot(...M(p), 2.4, INK) + k.dot(...B(p), 4, INK);
    // the arrow from small to big
    s += k.line(k.smooth([[398, 262], [480, 252], [548, 292], [578, 348], [584, 418]]), { w: WT.bold, soft: false }) + k.line([[566, 396], [584, 424], [599, 394]], { w: WT.bold, soft: false });
    return s;
  }
};
