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
    let n = 0;                                               // one numbering for the whole page
    const dots = (list, ox = 0, oy = 0) => list.map(([x, y, dx, dy]) => {
      const m = Math.hypot(dx, dy); n++;
      return k.dot(x + ox, y + oy, 3, INK) + k.text(x + ox + dx / m * 15, y + oy + dy / m * 15 + 5, String(n), { size: 14, anchor: "middle", font: "ui", weight: 600 });
    }).join("");
    // the body: from under the shell, round the head, along the ground and out to the tail
    s += dots([[420,722,0,1],[470,728,0,1],[525,716,0,1],[570,692,1,1],[598,650,-1,0],[606,595,-1,0],[622,532,-1,-1],[668,492,0,-1],[718,498,1,-1],[748,538,1,0],[752,600,1,0],[738,662,1,0],[706,715,1,1],[655,755,1,1],[590,778,0,1],[515,787,0,1],[440,785,0,-1],[365,782,0,-1],[290,780,0,-1],[215,772,0,1],[150,762,0,1],[108,806,0,1],[78,868,0,1],[84,802,-1,0],[118,752,-1,-1],[105,718,-1,-1],[165,698,0,-1],[240,668,-1,-1]]);
    // the two boosters, under the body
    for (const x of [275, 455]) s += dots([[-36,826,-1,0],[-56,884,-1,0],[-40,944,-1,0],[-18,908,0,1],[0,990,0,1],[18,908,0,1],[40,944,1,0],[56,884,1,0],[36,826,1,0]], x);
    // eye stalks and eyes
    for (const [bx, by, ex, ey] of [[645, 500, 610, 360], [710, 500, 745, 350]]) {
      s += raw(k.ribbon([[bx, by + 6], [(bx + ex) / 2 + (ex < bx ? 6 : -6), (by + ey) / 2], [ex, ey + 20]], [11, 7, 7]), { w: WT.bold, close: true, fill: "#fff" });
      s += C(ex, ey, 27, WT.bold) + C(ex + 5, ey + 2, 14, WT.small) + k.dot(ex + 8, ey + 4, 8, INK);
    }
    s += L([[655, 605], [685, 628], [720, 606]], WT.bold) + L([[648, 598], [662, 610]], WT.small) + L([[712, 598], [728, 612]], WT.small);
    // the shell, drawn: one spiral
    const cx = 355, cy = 505, pt = t => { const r = 215 * Math.exp(-0.072 * t), a = 75 * Math.PI / 180 - t; return [cx + r * Math.cos(a), cy + r * Math.sin(a)]; };
    const turn = (t0, t1) => Array.from({ length: 241 }, (_, i) => pt(t0 + (t1 - t0) * i / 240));
    s += P(turn(0, 2 * Math.PI), WT.edge) + raw(turn(0, 14.2).concat(turn(14.2, 14.2)), { w: WT.bold });
    // porthole in the middle of the coil
    s += C(cx, cy, 44, WT.bold) + C(cx, cy, 32, WT.part);
    for (let a = 0; a < 8; a++) s += k.dot(cx + 38 * Math.cos(a * Math.PI / 4), cy + 38 * Math.sin(a * Math.PI / 4), 2.4, INK);
    s += L([[cx - 20, cy - 4], [cx - 14, cy - 16], [cx - 2, cy - 21]], WT.small);
    return s;
  }
};
