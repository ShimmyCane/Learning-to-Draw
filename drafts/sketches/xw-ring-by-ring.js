// Stonevale, Ring by Ring (rough). A fortress from above: one slice shows the way, the child builds the rest round.
module.exports = {
  rc: { cat: "K", type: 285, level: 2, title: "Stonevale, Ring by Ring", how: "", inspired: "Expansion Wars" },
  draw(k) {
    const { line, solid, ribbon, smooth, circ, earc, dot, dotted, text, starPts, gearPts, WT, INK } = k;
    let s = "";
    const cx = 425, cy = 607, P = (r, a) => [cx + r * Math.cos(a * Math.PI / 180), cy + r * Math.sin(a * Math.PI / 180)];
    const arc = (r, a, b) => { const o = []; for (let i = 0; i <= 24; i++) o.push(P(r, a + (b - a) * i / 24)); return o; };
    // the whole plan, as dots: three rings and a star
    const star = []; for (let i = 0; i < 8; i++) star.push(P(366, -90 + i * 45 + 22.5), P(296, -90 + i * 45 + 45)); star.unshift(P(296, -90)); star.pop(); star.push(P(296, -90));
    for (const r of [100, 180, 258]) s += dotted(arc(r, 0, 270), 20, 1.9);
    for (let i = 4; i < star.length - 1; i++) s += dotted([star[i], star[i + 1]], 22, 1.9);
    // the finished slice
    s += line(star.slice(0, 5), { w: WT.edge, soft: false });
    s += line([P(282, -90), ...[0, 1].flatMap(i => [P(350, -67.5 + i * 45), P(282, -45 + i * 45)])], { w: WT.part, soft: false });
    s += line([P(52, -90), P(292, -90)], { w: WT.part, soft: false }) + line([P(52, 0), P(338, 0)], { w: WT.part, soft: false });
    for (const r of [100, 180, 258]) s += line(arc(r, -90, 0), { w: WT.bold }) + line(arc(r - 12, -90, 0), { w: WT.part });
    for (const [r, as] of [[258, [-90, -60, -30, 0]], [180, [-90, -45, 0]]]) for (const a of as) { const q = P(r - 6, a); s += solid(circ(q[0], q[1], r > 200 ? 20 : 16), { w: WT.bold }) + line(circ(q[0], q[1], r > 200 ? 11 : 8), { w: WT.part }); }
    // houses from above: a roof and its ridge, facing the heart
    const roof = (r, a, w, h) => { const q = P(r, a), t = a * Math.PI / 180, T = (u, v) => [q[0] + u * Math.cos(t) - v * Math.sin(t), q[1] + u * Math.sin(t) + v * Math.cos(t)]; return solid([T(-h, -w), T(h, -w), T(h, w), T(-h, w)], { w: WT.part, soft: false }) + line([T(0, -w), T(0, w)], { w: WT.small, soft: false }); };
    for (const a of [-76, -56, -34, -14]) s += roof(210, a, 24, 13);
    for (const a of [-70, -45, -20]) s += roof(132, a, 18, 12);
    // the first mushroom, at the heart
    s += solid(circ(cx, cy, 52), { w: WT.edge }) + line(circ(cx, cy, 12), { w: WT.part });
    for (let a = 0; a < 360; a += 30) s += line([P(20, a), P(44, a)], { w: WT.small });
    // one house begun on the far side, one tower alone
    s += roof(210, 130, 24, 13) + roof(132, 200, 18, 12); const q = P(252, 180); s += solid(circ(q[0], q[1], 20), { w: WT.bold });
    return s;
  }
};
