// The Wall Becomes a Garden (rough).
module.exports = {
  rc: { cat: "K", type: 293, level: 2, title: "The Wall Becomes a Garden", how: "", inspired: "Expansion Wars" },
  draw(k) {
    const { line, solid, ribbon, smooth, circ, earc, dot, dotted, text, starPts, gearPts, WT, INK } = k;
    let s = "";
    const cx = 425, cy = 610, P = (r, a) => [cx + r * Math.cos(a * Math.PI / 180), cy + r * Math.sin(a * Math.PI / 180)];
    const arc = (r, a, b) => { const o = []; for (let i = 0; i <= 30; i++) o.push(P(r, a + (b - a) * i / 30)); return o; };
    // the old wall all round: finished on the left, dotted where it has been taken down
    s += line(arc(360, 90, 270), { w: WT.edge, soft: false }) + line(arc(322, 90, 270), { w: WT.edge, soft: false });
    for (let a = 100; a <= 260; a += 20) s += line([P(322, a), P(360, a)], { w: WT.part, soft: false });
    for (const a of [90, 180, 270]) { const q = P(341, a); s += solid(circ(q[0], q[1], 30), { w: WT.edge }) + line(circ(q[0], q[1], 17), { w: WT.part }); }
    s += dotted(arc(360, -88, 88), 20, 2.2) + dotted(arc(322, -88, 88), 20, 2.2);
    // one part already a garden
    const tree = (r, a, q) => { const p = P(r, a), pts = []; for (let i = 0; i < 16; i++) { const t = i * Math.PI / 8, rr = q * (i % 2 ? 1.18 : 1); pts.push([p[0] + rr * Math.cos(t), p[1] + rr * Math.sin(t)]); } return solid(pts.concat([pts[0]]), { w: WT.bold }) + dot(p[0], p[1], 3.5, INK); };
    for (const a of [-76, -58, -40]) s += tree(338, a, 24);
    for (const r of [222, 248, 274]) { s += line(arc(r, -80, -36), { w: WT.part }); for (let a = -76; a <= -40; a += 9) { const p = P(r - 10, a); s += line(circ(p[0], p[1], 6), { w: WT.small }); } }
    // the well at the heart, and paths
    s += solid(circ(cx, cy, 58), { w: WT.edge }) + line(circ(cx, cy, 40), { w: WT.part });
    for (const y of [-12, 6, 20]) s += line(smooth([[cx - 24, cy + y], [cx - 8, cy + y - 6], [cx + 8, cy + y], [cx + 24, cy + y - 4]]), { w: WT.small });
    for (const a of [-90, 0, 90, 180]) s += line([P(62, a - 6), P(300, a - 1.4)], { w: WT.part, soft: false }) + line([P(62, a + 6), P(300, a + 1.4)], { w: WT.part, soft: false });
    // one house each side, the rest for you
    const house = (x, y, w, h) => solid([[x - w, y - h], [x + w, y - h], [x + w, y + h], [x - w, y + h]], { w: WT.bold, soft: false }) + line([[x - w, y], [x + w, y]], { w: WT.part, soft: false });
    s += house(270, 500, 44, 28) + house(320, 730, 30, 40) + house(210, 680, 26, 20);
    s += dotted([[500, 670], [590, 670], [590, 730], [500, 730], [500, 670]], 13, 2);
    return s;
  }
};
