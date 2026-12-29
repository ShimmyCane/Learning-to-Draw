/* Grow a Mushroom House (fs-house), a grid enlargement developed to 50%.
   One drawing in cell units (u across, v down) is drawn twice: M() puts it on the small grid, B() on the big one,
   so both grids are square-celled and orthogonal and every start stroke and dot matches the model exactly. */
module.exports = {
  rc: { cat: "K", type: 94, level: 2, title: "Grow a Mushroom House", how: "", inspired: "Learning to Draw: House" },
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

    const cap = loop([[2, 0.12], [2.95, 0.35], [3.6, 1], [3.85, 1.65], [3.55, 1.98, 1], [2.8, 2.08], [2, 2.12], [1.2, 2.08], [0.45, 1.98, 1], [0.15, 1.65], [0.4, 1], [1.05, 0.35]]);
    const stem = open([[1.15, 2.07], [1.05, 2.8], [0.8, 3.5], [0.95, 3.88, 1], [2, 3.92], [3.05, 3.88, 1], [3.2, 3.5], [2.95, 2.8], [2.85, 2.07]]);
    const door = open([[1.55, 3.91], [1.55, 3.3], [1.68, 2.95], [2, 2.8], [2.32, 2.95], [2.45, 3.3], [2.45, 3.91]]);
    const spot = (u, v, r) => ink(arc(u, v, r, 0, 360, r * 0.9));
    const win = [ink(arc(2.5, 2.52, 0.2)), ink([[2.3, 2.52], [2.7, 2.52]], WT.part), ink([[2.5, 2.32], [2.5, 2.72]], WT.part)];
    const model = [ink(cap), ink(stem), ink(door), { pupil: [2.25, 3.42], r: 0.06 }, ...win,
      spot(1, 1.25, 0.32), spot(2.25, 0.7, 0.28), spot(3, 1.45, 0.25), spot(1.85, 1.65, 0.2)];
    const start = [ink(door), { pupil: [2.25, 3.42], r: 0.06 }, spot(1, 1.25, 0.32)], dotted = [cap, stem];

    let s = grid(M, 58) + grid(B, 145);
    s += draw(M, 58, model) + draw(B, 145, start);
    for (const p of crossings(dotted)) s += k.dot(...M(p), 2.4, INK) + k.dot(...B(p), 4, INK);
    // the arrow from small to big
    s += k.line(k.smooth([[398, 262], [480, 252], [548, 292], [578, 348], [584, 418]]), { w: WT.bold, soft: false }) + k.line([[566, 396], [584, 424], [599, 394]], { w: WT.bold, soft: false });
    return s;
  }
};
