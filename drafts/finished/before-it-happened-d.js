/* The Big Lunch. A very full snake with three windows into the lumps. The child draws what he swallowed. */
module.exports = {
  rc: { cat: "K", type: 94, level: 2, title: "The Big Lunch", how: "", inspired: "Felix Gear Wars" },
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

    const leaf = (x, y, q, a) => { const P = at(x, y, q, a); let o = G(P([[0, 0], [28, -26], [62, -34], [102, -24], [134, -4], [142, 0], [120, 12], [88, 30], [52, 30], [22, 16], [0, 0]]), "fine") + G(P([[0, 0], [46, -4], [92, -4], [134, -2]]), "fine");
      for (const t of [30, 56, 82]) o += G(P([[t, -3], [t + 14, -12], [t + 22, -24]]), "fine") + G(P([[t, -3], [t + 14, 8], [t + 22, 21]]), "fine"); return o; };
    s += leaf(640, 290, 1, -40) + leaf(655, 285, 0.8, 15) + leaf(198, 470, 1.05, 190) + leaf(195, 490, 0.8, 140) + leaf(652, 690, 1, 25) + leaf(645, 705, 0.75, 75) + leaf(100, 870, 0.6, -110);
    // the body: one S, swelling smoothly round three very large meals
    const spine = k.smooth([[72, 262], [100, 232], [145, 238], [215, 305], [310, 330], [420, 330], [545, 330], [665, 358], [726, 455], [672, 556], [550, 590], [420, 590], [285, 590], [160, 628], [112, 722], [160, 808], [262, 840], [385, 840], [500, 840], [585, 858], [655, 892]], 22);
    const len = [0]; for (let i = 1; i < spine.length; i++) len.push(len[i - 1] + Math.hypot(spine[i][0] - spine[i - 1][0], spine[i][1] - spine[i - 1][1]));
    const near = (x, y) => { let b = 0; spine.forEach((p, i) => { if (Math.hypot(p[0] - x, p[1] - y) < Math.hypot(spine[b][0] - x, spine[b][1] - y)) b = i; }); return b; };
    const lumps = [[410, 330], [420, 590], [375, 840]], at0 = lumps.map(c => len[near(...c)]);
    const wide = s0 => { let w = 4 + 30 * Math.min(1, s0 / 260); for (const c of at0) w += 86 * Math.exp(-Math.pow((s0 - c) / 112, 4)); return w; };
    const nrm = i => { const a = spine[Math.max(0, i - 2)], b = spine[Math.min(spine.length - 1, i + 2)], d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [-(b[1] - a[1]) / d, (b[0] - a[0]) / d]; };
    const off = (i, f) => { const n = nrm(i), w = wide(len[i]) * f; return [spine[i][0] + n[0] * w, spine[i][1] + n[1] * w]; };
    const side = f => spine.map((_, i) => off(i, f)).filter((_, i) => i % 4 === 0);
    s += S(side(1).concat(side(-1).reverse()), "edge", H);
    const inWin = p => lumps.some(([x, y]) => Math.pow((p[0] - x) / 120, 2) + Math.pow((p[1] - y) / 108, 2) < 1);
    // belly plates along one side, scales along the back
    let run = [];
    for (let i = 0; i < spine.length; i += 3) { const p = off(i, 0.66); if (!inWin(p) && len[i] > 90) run.push(p); else { if (run.length > 2) s += L(run, "small", H); run = []; } }
    if (run.length > 2) s += L(run, "small", H);
    for (let d = 110, i = 0; i < spine.length; i++) if (len[i] > d) { d += 19; const a = off(i, 0.66), b = off(i, 0.99); if (!inWin(a) && !inWin(b)) s += F([a, [(a[0] + b[0]) / 2 + nrm(i)[1] * 4, (a[1] + b[1]) / 2 - nrm(i)[0] * 4], b]); }
    for (let d = 140, i = 0, j = 0; i < spine.length; i++) if (len[i] > d) { d += 26; j++; const f = [-0.55, -0.15, -0.4][j % 3], p = off(i, f), n = nrm(i), t = [n[1], -n[0]];
      if (!inWin(p)) s += F([[p[0] + n[0] * 10, p[1] + n[1] * 10], [p[0] + t[0] * 9, p[1] + t[1] * 9], [p[0] - n[0] * 10, p[1] - n[1] * 10]]); }
    // three windows: you can see right in
    for (const [x, y] of lumps) { s += E(x, y, 107, 92, "bold") + L(k.earc(x, y, 115, 100, 195, 285), "small") + L(k.earc(x, y, 115, 100, 15, 75), "small"); }
    // something is just beginning to show in each
    s += DT([[355, 362], [370, 318], [410, 298], [450, 318], [465, 362]], 14, 2);
    s += E(397, 572, 9, 11, "small") + E(443, 572, 9, 11, "small") + dot(399, 574, 4) + dot(445, 574, 4);
    s += DT([[325, 872], [350, 884], [380, 872], [405, 884], [430, 872]], 13, 2);
    // rattle
    for (const [x, y, r] of [[68, 267, 9], [60, 278, 6.5]]) s += C(x, y, r, "part");
    // the head, very pleased with himself
    s += S([[622, 868], [648, 842], [682, 832], [716, 830], [748, 842], [776, 866], [793, 896], [788, 922], [766, 942], [730, 952], [690, 956], [656, 944], [628, 924]], "edge");
    s += L([[638, 866], [628, 892], [636, 920]], "fine");
    for (const x of [682, 728]) s += S([[x - 22, 852], [x - 18, 832], [x - 2, 820], [x + 16, 826], [x + 22, 846], [x, 854]], "bold") + L([[x - 14, 844], [x - 6, 834], [x + 6, 833], [x + 14, 841]], "bold") + F([[x - 14, 844], [x - 19, 850]]) + F([[x + 14, 841], [x + 20, 846]]);
    s += L([[660, 896], [682, 914], [714, 920], [746, 912], [772, 892]], "edge") + L([[655, 902], [660, 896], [668, 892]], "part") + L([[766, 888], [772, 892], [776, 900]], "part");
    s += S([[718, 920], [726, 934], [728, 948], [718, 964], [730, 962], [732, 978], [740, 962], [746, 948], [742, 932], [740, 917]], "part") + F([[730, 922], [736, 938], [734, 956]]);
    dot; s += dot(766, 872, 3) + dot(778, 884, 3) + F(k.earc(652, 898, 8, 6, 0, 360)) ;
    // napkin, a bit crumby
    s += S([[642, 940], [668, 952], [694, 956], [712, 952], [704, 970], [700, 990], [684, 984], [674, 1012], [662, 990], [646, 990], [648, 966]], "bold") + F([[668, 962], [668, 980], [672, 1000]]) + F([[690, 964], [686, 978]]) + C(642, 938, 7, "part");
    for (const [x, y] of [[660, 970], [690, 970], [656, 982]]) s += dot(x, y, 2);
    // a worried bird on top
    s += S([[690, 800], [682, 780], [690, 764], [706, 760], [718, 768], [722, 780], [742, 782], [762, 772], [756, 788], [764, 796], [740, 804], [718, 816], [698, 814]], "bold");
    s += eye(701, 774, 7, -0.2, -0.2, "small") + S([[684, 776], [668, 776], [684, 786]], "part", H) + F([[712, 794], [728, 798], [744, 792]]) + L([[702, 815], [700, 826]], "small") + L([[714, 815], [717, 826]], "small") + F([[692, 762], [696, 766], [710, 765]]);
    for (const [a, b] of [[[668, 756], [658, 744]], [[688, 746], [686, 732]], [[710, 746], [716, 734]]]) s += L([a, b], "small");
    // left behind: a cart wheel, a crown, a boot
    s += C(108, 960, 52, "edge") + C(108, 960, 40, "part");
    for (let a = 10; a < 360; a += 60) { const P = at(108, 960, 1, a); s += S(P([[12, -4], [24, -3], [39, -6], [39, 6], [24, 3], [12, 4]]), "small"); }
    s += C(108, 960, 13, "bold") + C(108, 960, 4, "small");
    s += S([[206, 1008], [198, 972], [190, 946], [210, 962], [222, 972], [232, 950], [242, 932], [252, 952], [262, 972], [276, 962], [296, 946], [288, 974], [280, 1008], [262, 1003], [242, 1002], [222, 1004]], "edge");
    s += L([[202, 990], [222, 985], [242, 984], [264, 986], [284, 990]], "part") + C(242, 968, 6, "small");
    for (const [x, y] of [[190, 944], [242, 930], [296, 944]]) s += C(x, y, 5.5, "small");
    s += S([[544, 944], [564, 940], [586, 942], [584, 964], [590, 980], [610, 986], [630, 992], [638, 1004], [632, 1014], [604, 1014], [574, 1012], [550, 1014], [544, 1000], [548, 972]], "edge");
    s += L([[542, 954], [564, 950], [588, 954]], "bold") + F([[548, 1002], [576, 1000], [606, 1004], [634, 1004]]);
    for (const y of [964, 976]) s += F([[566, y], [576, y + 6], [586, y + 2]]);
    return s;
  }
};
