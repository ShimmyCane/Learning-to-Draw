/* The Great Big Cat (fs-cat-b), a grid enlargement developed to 50%.
   One drawing in cell units (u across, v down) is drawn twice: M() puts it on the small grid, B() on the big one,
   so both grids are square-celled and orthogonal and every start stroke and dot matches the model exactly. */
module.exports = {
  rc: { cat: "K", type: 94, level: 2, title: "The Great Big Cat", how: "", inspired: "Learning to Draw: Cat face" },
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

    const head = loop([[0.72, 0.12, 1], [1.3, 0.47], [1.75, 0.4], [2.2, 0.47], [2.78, 0.12, 1], [2.95, 0.75], [3, 1.35], [2.7, 1.85], [1.75, 2.15], [0.8, 1.85], [0.5, 1.35], [0.55, 0.75]]);
    const left = open([[1.12, 2.0], [0.82, 2.6], [0.6, 3.25], [0.68, 3.75], [1.05, 3.92], [1.75, 3.95], [2.45, 3.92], [2.85, 3.72], [2.9, 3.2], [2.68, 2.6], [2.38, 2.0]]);
    const tail = open([[2.87, 3.4], [3.25, 3.45], [3.5, 3.1], [3.35, 2.6], [3.42, 2.2], [3.68, 2.1], [3.85, 2.3], [3.8, 2.6], [3.9, 3.15], [3.75, 3.65], [3.3, 3.88], [2.75, 3.8]]);
    const eyeL = eye(1.25, 1.15, 0.24), eyeR = eye(2.25, 1.15, 0.24);
    const nose = ink(loop([[1.6, 1.5, 1], [1.9, 1.5, 1], [1.75, 1.68, 1]]));
    const mouth = ink(open([[1.4, 1.75], [1.57, 1.87], [1.75, 1.68, 1], [1.93, 1.87], [2.1, 1.75]]), WT.part);
    const whisk = [[[1.15, 1.55], [0.7, 1.45], [0.18, 1.45]], [[1.15, 1.7], [0.7, 1.75], [0.2, 1.9]]].flatMap(p => [ink(open(p), WT.part), ink(open(p.map(([u, v]) => [3.5 - u, v])), WT.part)]);
    const inner = [ink(open([[0.82, 0.62], [0.86, 0.36, 1], [1.12, 0.56]]), WT.part), ink(open([[2.68, 0.62], [2.64, 0.36, 1], [2.38, 0.56]]), WT.part)];
    const legs = [ink(open([[1.45, 2.85], [1.4, 3.4], [1.42, 3.93]])), ink([[1.75, 3.2], [1.75, 3.95]]), ink(open([[2.05, 2.85], [2.1, 3.4], [2.08, 3.93]]))];
    const model = [ink(head), ink(left), ink(tail), ...eyeL, ...eyeR, nose, mouth, ...whisk, ...inner, ...legs];
    const start = [...eyeL, nose], dotted = [head, left];

    let s = grid(M, 58) + grid(B, 145);
    s += draw(M, 58, model) + draw(B, 145, start);
    for (const p of crossings(dotted)) s += k.dot(...M(p), 2.4, INK) + k.dot(...B(p), 4, INK);
    // the arrow from small to big
    s += k.line(k.smooth([[398, 262], [480, 252], [548, 292], [578, 348], [584, 418]]), { w: WT.bold, soft: false }) + k.line([[566, 396], [584, 424], [599, 394]], { w: WT.bold, soft: false });
    return s;
  }
};
