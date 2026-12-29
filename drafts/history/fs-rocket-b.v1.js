/* Blast Off, Snail!: developed to 50% from riffs/fs-rocket-b. */
module.exports = {
  rc: { cat: "K", type: 94, level: 2, title: "Blast Off, Snail!", how: "", inspired: "Learning to Draw: Dot-to-dot rocket" },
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

    // two stars
    s += P(k.starPts(110, 260, 28, 12), WT.part) + P(k.starPts(720, 235, 20, 9), WT.part);
    // tail fin
    s += S([[215, 735], [150, 770], [95, 850], [78, 905], [140, 850], [215, 815], [262, 770]], WT.bold);
    // flames, then nozzles, behind the foot
    for (const [x, len] of [[275, 185], [455, 200]]) {
      s += S([[x - 40, 815], [x - 56, 870], [x - 34, 915], [x - 40, 945], [x - 14, 925], [x, 815 + len], [x + 14, 932], [x + 40, 950], [x + 34, 910], [x + 56, 868], [x + 40, 815]], WT.bold);
      s += L([[x - 20, 825], [x - 24, 868], [x - 6, 892], [x, 910 + len * 0.1], [x + 8, 890], [x + 24, 866], [x + 20, 825]], WT.small);
      s += P([[x - 32, 755], [x + 32, 755], [x + 50, 822], [x - 50, 822]], WT.bold) + raw([[x - 39, 785], [x + 39, 785]], { w: WT.small });
    }
    // the snail: one long foot and a raised head
    s += S([[105, 728], [160, 705], [235, 672], [320, 668], [385, 712], [440, 722], [530, 712], [590, 670], [605, 590], [625, 520], [675, 490], [730, 505], [752, 565], [742, 650], [700, 725], [620, 772], [480, 785], [300, 780], [180, 765]]);
    // eye stalks and eyes
    for (const [bx, by, ex, ey] of [[645, 500, 610, 360], [710, 500, 745, 350]]) {
      s += raw(k.ribbon([[bx, by + 6], [(bx + ex) / 2 + (ex < bx ? 6 : -6), (by + ey) / 2], [ex, ey + 20]], [11, 7, 7]), { w: WT.bold, close: true, fill: "#fff" });
      s += C(ex, ey, 27, WT.bold) + C(ex + 5, ey + 2, 14, WT.small) + k.dot(ex + 8, ey + 4, 8, INK);
    }
    s += L([[655, 605], [685, 628], [720, 606]], WT.bold) + L([[648, 598], [662, 610]], WT.small) + L([[712, 598], [728, 612]], WT.small);
    s += L([[140, 735], [260, 748], [420, 755], [560, 742], [640, 705], [685, 660]], WT.part);
    // the shell: one spiral. Numbers for the outside, small dots on into the middle
    const cx = 355, cy = 505, pt = t => { const r = 215 * Math.exp(-0.072 * t), a = 75 * Math.PI / 180 - t; return [cx + r * Math.cos(a), cy + r * Math.sin(a)]; };
    const fine = []; for (let t = 0; t <= 14.2; t += 0.01) fine.push(pt(t));
    const len = [0]; for (let i = 1; i < fine.length; i++) len.push(len[i - 1] + Math.hypot(fine[i][0] - fine[i - 1][0], fine[i][1] - fine[i - 1][1]));
    const at = d => fine[Math.max(0, len.findIndex(v => v >= d))];
    const outer = len[560], N = 24;
    for (let i = 0; i < N; i++) {
      const [x, y] = at(outer * i / (N - 1)), m = Math.hypot(x - cx, y - cy);
      s += k.dot(x, y, 2.6, INK) + k.text(x + (x - cx) / m * 15, y + (y - cy) / m * 15 + 5, String(i + 1), { size: 14, anchor: "middle", font: "ui", weight: 600 });
    }
    for (let d = outer + 14; d < len[len.length - 1]; d += 13) { const p = at(d); s += k.dot(p[0], p[1], 2, GUIDE); }
    // porthole in the middle of the coil
    s += C(cx, cy, 44, WT.bold) + C(cx, cy, 32, WT.part);
    for (let a = 0; a < 8; a++) s += k.dot(cx + 38 * Math.cos(a * Math.PI / 4), cy + 38 * Math.sin(a * Math.PI / 4), 2.4, INK);
    s += L([[cx - 20, cy - 4], [cx - 14, cy - 16], [cx - 2, cy - 21]], WT.small);
    return s;
  }
};
