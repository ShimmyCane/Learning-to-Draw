/* Make Your Own Spinner. A carnival wheel with three pictures done and five waiting, plus the pointer to cut out and pin on. */
module.exports = {
  rc: { cat: "K", type: 94, level: 2, title: "Make Your Own Spinner", how: "", inspired: "Felix Dice Game" },
  draw(k) {
    const { WT, INK, PREV } = k, H = { soft: false };
    const S = (p, w = "edge", o) => k.solid(p, Object.assign({ w: WT[w] }, o)), L = (p, w = "part", o) => k.line(p, Object.assign({ w: WT[w] }, o));
    const F = p => L(p, "fine"), G = (p, w = "small") => L(p, w, { c: PREV }), D = p => k.line(p, { w: WT.small, c: PREV, dash: "8 9" });
    const DT = (p, gap = 16, r = 2) => k.dotted(k.smooth(p), gap, r), dot = (x, y, r = 4) => k.dot(x, y, r, INK);
    const C = (x, y, r, w = "bold") => S(k.circ(x, y, r), w), E = (x, y, rx, ry, w = "bold") => S(k.earc(x, y, rx, ry, 0, 360, 48), w);
    // local coordinates: scale, turn (degrees), mirror
    const at = (x, y, q = 1, a = 0, m = 1) => { const c = Math.cos(a * Math.PI / 180), n = Math.sin(a * Math.PI / 180); return p => p.map(([u, v]) => [x + (u * m * c - v * n) * q, y + (u * m * n + v * c) * q]); };
    const eye = (x, y, r, dx = 0, dy = 0, w = "part") => C(x, y, r, w) + dot(x + dx * r, y + dy * r, r * 0.45);
    // round lobes between successive points (clouds, curls, fur): b is how far each bulges
    const lobes = (pts, b = 0.45) => { const o = []; for (let i = 0; i < pts.length - 1; i++) { const [x0, y0] = pts[i], [x1, y1] = pts[i + 1], dx = x1 - x0, dy = y1 - y0; for (let j = 0; j < 10; j++) { const t = j / 10, h = Math.sin(Math.PI * t) * b; o.push([x0 + dx * t + dy * h, y0 + dy * t - dx * h]); } } o.push(pts[pts.length - 1]); return o; };
    const curl = (x, y, r, m = 1, w = "fine") => L(Array.from({ length: 30 }, (_, i) => { const a = i / 29 * 8, q = r * (1 - i / 36); return [x + m * q * Math.cos(a), y + q * Math.sin(a)]; }), w);
    const cloud = (x, y, q, w = "fine") => G(lobes(at(x, y, q)([[-70, 12], [-52, -14], [-20, -30], [18, -32], [48, -12], [70, 12], [34, 16], [0, 14], [-34, 16], [-70, 12]]), 0.34), w);
    let s = "";

    const sm = p => k.smooth(p), cx = 425, cy = 505, pol = (r, a) => [cx + r * Math.cos(a * Math.PI / 180), cy + r * Math.sin(a * Math.PI / 180)];
    // the wheel: scalloped rim with lamps
    s += S(lobes(Array.from({ length: 25 }, (_, i) => pol(292, i * 15 - 90)), 0.26), "edge", H) + C(cx, cy, 291, "bold") + C(cx, cy, 262, "bold");
    for (let i = 0; i < 24; i++) { const p = pol(277, i * 15 - 82); s += C(p[0], p[1], 8, "part") + F(k.earc(p[0], p[1], 4.5, 4.5, 190, 270)); }
    for (let i = 0; i < 8; i++) { const a = i * 45 - 90; s += L([pol(52, a), pol(262, a)], "bold", H); const p = pol(250, a); s += C(p[0], p[1], 7, "part"); }
    const slot = i => pol(172, i * 45 - 67.5);
    // 1 a cupcake
    { const [x, y] = slot(0), P = at(x, y, 1.05);
      s += S(sm(P([[-34, 6], [-27, 44], [0, 48], [27, 44], [34, 6], [0, 10], [-34, 6]])), "bold"); for (const u of [-20, -7, 7, 20]) s += F(P([[u * 1.2, 11], [u, 45]]));
      s += S(sm(P([[-42, 4], [-44, -10], [-28, -18], [-30, -30], [-10, -34], [0, -48], [12, -34], [30, -30], [28, -18], [44, -10], [42, 4], [24, 12], [8, 6], [-8, 13], [-24, 6], [-42, 4]])), "bold") + C(x + 2, y - 57, 10, "part") + F(sm(P([[2, -64], [8, -76], [20, -78]]))) + F(sm(P([[-28, -16], [0, -12], [28, -18]]))); }
    // 2 a rocket
    { const [x, y] = slot(1), P = at(x, y, 1, 40);
      for (const m of [1, -1]) s += S(sm(P([[m * 18, 6], [m * 38, 22], [m * 40, 46], [m * 34, 44], [m * 18, 34]])), "part");
      s += S(sm(P([[0, -60], [14, -46], [23, -20], [24, 8], [18, 34], [0, 38], [-18, 34], [-24, 8], [-23, -20], [-14, -46], [0, -60]])), "bold") + C(...P([[0, -12]])[0], 12, "part") + F(k.earc(...P([[0, -12]])[0], 7, 7, 190, 280)) + F(sm(P([[-18, -38], [0, -34], [18, -38]])));
      s += S(sm(P([[-13, 38], [-18, 56], [-7, 52], [0, 72], [8, 52], [18, 58], [13, 38]])), "small"); }
    // 3 a frog
    { const [x, y] = slot(2), P = at(x, y, 1, 0);
      for (const m of [1, -1]) s += C(x + m * 21, y - 24, 18, "bold");
      s += S(sm(P([[-42, -12], [-24, -22], [0, -15], [24, -22], [42, -12], [48, 12], [30, 34], [0, 40], [-30, 34], [-48, 12], [-42, -12]])), "bold");
      for (const m of [1, -1]) s += eye(x + m * 21, y - 27, 11, 0, 0.15, "small") + dot(x + m * 7, y - 2, 2);
      s += L(sm(P([[-30, 8], [-14, 20], [0, 22], [14, 20], [30, 8]])), "part") + E(x - 32, y + 8, 6, 4, "small") + E(x + 32, y + 8, 6, 4, "small"); }
    // five starts
    { let [x, y] = slot(3); s += E(x - 4, y - 16, 12, 12, "small") + dot(x - 2, y - 16, 4) + DT([[x - 40, y], [x - 20, y - 38], [x + 16, y - 36], [x + 40, y - 8], [x + 20, y + 30], [x - 22, y + 30], [x - 40, y]], 15, 2);
      [x, y] = slot(4); s += S(sm([[x - 40, y - 6], [x - 20, y - 16], [x - 26, y + 6], [x - 8, y - 2]]), "part") + DT([[x - 30, y + 30], [x - 4, y + 38], [x + 30, y + 24], [x + 36, y - 14], [x + 12, y - 34]], 15, 2);
      [x, y] = slot(5); s += DT([[x - 36, y + 18], [x - 42, y - 22], [x - 18, y - 4], [x, y - 36], [x + 18, y - 4], [x + 42, y - 22], [x + 36, y + 18]], 14, 2);
      [x, y] = slot(6); s += DT([[x, y + 30], [x - 36, y], [x - 34, y - 28], [x - 12, y - 30], [x, y - 14]], 13, 2);
      [x, y] = slot(7); s += E(x, y, 9, 9, "small") + DT([[x - 6, y - 14], [x - 18, y - 38], [x + 2, y - 46], [x + 10, y - 16]], 12, 2) + DT([[x + 14, y - 6], [x + 40, y - 16], [x + 44, y + 6], [x + 16, y + 8]], 12, 2); }
    // the hub
    s += S(k.gearPts(cx, cy, 40, 14), "bold", H) + C(cx, cy, 28, "part") + C(cx, cy, 9, "bold") + D(k.circ(cx, cy, 18));
    // the pointer to cut out: a dragon's tail
    const tail = sm([[232, 912], [220, 880], [262, 888], [330, 906], [420, 896], [510, 914], [548, 906], [546, 874], [610, 902], [660, 928], [608, 950], [548, 986], [550, 952], [510, 944], [420, 930], [330, 944], [262, 942], [218, 950], [232, 912]]);
    s += S(tail, "edge") + D(sm([[214, 868], [262, 872], [330, 890], [420, 880], [520, 892], [534, 854], [620, 888], [682, 928], [610, 966], [532, 1010], [530, 962], [420, 946], [330, 962], [262, 960], [200, 970], [214, 918], [200, 866], [214, 868]]));
    s += C(322, 925, 13, "bold") + dot(322, 925, 3);
    for (const x of [366, 396, 426, 456, 486]) s += F(sm([[x, 908], [x + 10, 920], [x, 932]]));
    s += F(sm([[558, 896], [600, 928], [560, 962]]));
    // scissors, and the split pin
    for (const m of [1, -1]) { const y = 922 + m * 30; s += E(78, y, 24, 20, "bold") + E(78, y, 12, 10, "part") + S(sm([[96, y - m * 13], [120, 918], [160, 922 - m * 16], [192, 922 - m * 21], [172, 922 - m * 4], [126, 928], [100, y]]), "part"); }
    s += C(128, 922, 4, "small");
    s += E(744, 880, 30, 14, "bold") + F(k.earc(744, 877, 20, 7, 190, 300)) + S(sm([[738, 893], [734, 940], [712, 970], [722, 978], [744, 946], [748, 893]]), "part") + S(sm([[750, 893], [754, 940], [780, 966], [770, 976], [744, 946], [742, 910]]), "part");
    s += D(sm([[730, 852], [690, 830], [660, 850], [640, 886]])) + S([[634, 874], [638, 896], [652, 880]], "small", H);
    // confetti
    for (const [x, y, a] of [[90, 230, 20], [140, 205, -40], [760, 240, 60], [710, 205, 10], [72, 800, -30], [772, 790, 35]]) s += F(at(x, y, 1, a)([[-14, 0], [-7, -8], [0, 0], [7, 8], [14, 0]])) + C(x + 14, y + 26, 5, "small");
    return s;
  }
};
