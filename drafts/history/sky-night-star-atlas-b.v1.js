// Map Your Own Sky. An old sky chart with one ram on it and a great deal of unexplored heaven.
module.exports = {
  rc: { cat: "K", type: 94, level: 2, title: "Map Your Own Sky", how: "", inspired: "Generate Clouds" },
  draw(k) {
    const { WT, INK, PREV, GUIDE } = k;
    let s = "";
    const PI = Math.PI, rad = d => d * PI / 180;
    const S = (p, w = "part", o = {}) => k.solid(p, Object.assign({ w: WT[w] }, o));
    const L = (p, w = "part", o = {}) => k.line(p, Object.assign({ w: WT[w] }, o));
    const H = { soft: false };
    const sm = (p, n = 8) => k.smooth(p, n);
    const loop = (p, n = 8) => { const m = p.length, o = []; for (let i = 0; i < m; i++) for (let j = 0; j < n; j++) { const t = j / n, q = [p[(i - 1 + m) % m], p[i], p[(i + 1) % m], p[(i + 2) % m]]; o.push([0, 1].map(c => 0.5 * (2 * q[1][c] + (q[2][c] - q[0][c]) * t + (2 * q[0][c] - 5 * q[1][c] + 4 * q[2][c] - q[3][c]) * t * t + (3 * q[1][c] - q[0][c] - 3 * q[2][c] + q[3][c]) * t * t * t))); } return o; };
    const B = (p, w = "part", o = {}) => S(loop(p), w, o);
    const C = (p, w = "part", o = {}) => L(sm(p), w, o);
    const RB = (p, wd, w = "part", o = {}) => S(k.ribbon(p, wd), w, o);
    const O = (x, y, r, w = "part", o = {}) => S(k.circ(x, y, r), w, o);
    const E = (x, y, rx, ry, w = "part", o = {}) => S(k.earc(x, y, rx, ry, 0, 360, 48), w, o);
    const A = (x, y, rx, ry, a0, a1, w = "part", o = {}) => L(k.earc(x, y, rx, ry, a0, a1), w, o);
    const poly = (p, w = "part", o = {}) => S(p, w, Object.assign({ soft: false }, o));
    const seg = (p, w = "part", o = {}) => L(p, w, Object.assign({ soft: false }, o));
    const dot = (x, y, r = 4) => k.dot(x, y, r, INK);
    const faint = (p, o = {}) => k.line(p, Object.assign({ w: WT.small, c: PREV, dash: "2 8" }, o));
    const star = (x, y, r = 10, w = "small", rot = 0) => { const p = k.starPts(0, 0, r, r * 0.46), c = Math.cos(rad(rot)), n = Math.sin(rad(rot)); return poly(p.map(([u, v]) => [x + u * c - v * n, y + u * n + v * c]), w); };
    const cloudPts = (cx, cy, rx, ry, n = 10, puff = 0.22, ph = 0) => { const o = []; for (let i = 0; i < n; i++) { const a0 = i / n * 2 * PI + ph, a1 = (i + 1) / n * 2 * PI + ph; const p0 = [cx + rx * Math.cos(a0), cy + ry * Math.sin(a0)], p1 = [cx + rx * Math.cos(a1), cy + ry * Math.sin(a1)]; const mx = (p0[0] + p1[0]) / 2, my = (p0[1] + p1[1]) / 2, dx = p1[0] - p0[0], dy = p1[1] - p0[1], l = Math.hypot(dx, dy); const h = l * (puff * 2.2 + 0.05 * Math.sin(i * 2.3)); const nx = dy / l, ny = -dx / l; for (let j = 0; j < 12; j++) { const t = j / 12, b = Math.pow(Math.sin(PI * t), 0.75); const u = t - 0.12 * Math.sin(2 * PI * t); o.push([p0[0] + dx * u + nx * h * b, p0[1] + dy * u + ny * h * b]); } } o.push(o[0]); return o; };
    // frame
    s += poly([[56, 196], [794, 196], [794, 1014], [56, 1014]], "edge") + poly([[68, 208], [782, 208], [782, 1002], [68, 1002]], "part");
    for (let x = 92; x < 770; x += 48) s += seg([[x, 196], [x + 24, 208]], "fine") + seg([[x, 1002], [x + 24, 1014]], "fine");
    for (let y = 232; y < 990; y += 48) s += seg([[56, y], [68, y + 24]], "fine") + seg([[782, y], [794, y + 24]], "fine");
    // the round chart
    const cx = 425, cy = 556, R = 300;
    s += O(cx, cy, R + 14, "edge") + O(cx, cy, R, "bold");
    for (let i = 0; i < 72; i++) { const a = i / 72 * 2 * PI; s += seg([[cx + R * Math.cos(a), cy + R * Math.sin(a)], [cx + (R + (i % 6 ? 7 : 14)) * Math.cos(a), cy + (R + (i % 6 ? 7 : 14)) * Math.sin(a)]], "fine"); }
    for (const r of [100, 200]) s += L(k.circ(cx, cy, r), "fine", { c: PREV });
    for (let i = 0; i < 8; i++) { const a = i / 8 * 2 * PI + PI / 8; s += seg([[cx + 20 * Math.cos(a), cy + 20 * Math.sin(a)], [cx + R * Math.cos(a), cy + R * Math.sin(a)]], "fine", { c: PREV }); }
    s += poly(k.starPts(cx, cy, 20, 7, 8), "part");
    // the ram, drawn about its stars
    const fleece = cloudPts(300, 458, 86, 56, 11, 0.2);
    for (const [a, b] of [[[252, 496], [244, 556]], [[282, 508], [288, 566]], [[334, 508], [328, 562]], [[362, 496], [378, 552]]]) s += RB([a, b], [8, 5], "part") + E(b[0], b[1] + 3, 7, 5, "small");
    s += S(fleece, "bold");
    for (const [x, y] of [[270, 446], [310, 432], [346, 458], [292, 482], [330, 488]]) s += C([[x - 10, y], [x, y - 8], [x + 9, y], [x + 1, y + 6], [x - 3, y]], "fine");
    s += B([[360, 420], [388, 398], [420, 408], [446, 446], [436, 466], [408, 462], [376, 456]], "bold") + dot(408, 424, 4) + C([[428, 456], [438, 452]], "small");
    s += C([[392, 404], [370, 382], [342, 386], [334, 414], [352, 434], [376, 424], [368, 408], [356, 412]], "bold") + C([[386, 410], [368, 396], [350, 398], [346, 414], [356, 424]], "small") + B([[210, 446], [194, 430], [196, 452], [214, 460]], "part");
    const ram = [[438, 456], [372, 420], [330, 440], [262, 440], [214, 448]];
    s += seg(ram, "small"); for (const [x, y] of ram) s += star(x, y, 11, "part");
    // unexplored stars
    for (const [x, y, q] of [[480, 350, 11], [540, 310, 8], [590, 380, 12], [656, 420, 8], [520, 440, 7], [640, 520, 11], [690, 596, 7], [560, 590, 9], [610, 672, 12], [520, 720, 8], [470, 800, 11], [420, 690, 7], [350, 760, 10], [280, 710, 8], [226, 640, 11], [180, 560, 7], [310, 620, 9], [350, 300, 9], [260, 340, 7], [400, 620, 6], [562, 790, 7]]) s += star(x, y, q, "small", x % 30);
    // four winds in the corners: puffing faces
    const wind = (x, y, dx, dy) => { let g = S(cloudPts(x - dx * 8, y - dy * 8, 42, 40, 9, 0.2), "part") + O(x + dx * 4, y + dy * 4, 27, "bold"); const px = x + dx * 4, py = y + dy * 4; g += A(px - 9, py - 6, 5, 4, 180, 360, "small") + A(px + 9, py - 6, 5, 4, 180, 360, "small") + E(px - 14, py + 7, 8, 7, "fine") + E(px + 14, py + 7, 8, 7, "fine") + O(px + dx * 6, py + 12 + dy * 2, 4.5, "part"); for (const d of [-12, 4, 20]) g += C([[px + dx * 34 - dy * d * 0.4, py + dy * 34 + dx * d * 0.4], [px + dx * 46 + d * 0.3, py + dy * 46], [px + dx * 56 + d * 0.5, py + dy * 62 + d * 0.3]], "fine"); return g; };
    s += wind(128, 270, 0.7, 0.7) + wind(722, 270, -0.7, 0.7) + wind(128, 842, 0.7, -0.7) + wind(722, 842, -0.7, -0.7);
    // blank banner for the name of your constellation
    s += B([[186, 912], [130, 910], [152, 934], [130, 962], [200, 962], [214, 940]], "part") + B([[664, 912], [720, 910], [698, 934], [720, 962], [650, 962], [636, 940]], "part");
    s += S(sm([[182, 898], [300, 886], [425, 898], [550, 910], [668, 898]]).concat(sm([[668, 944], [550, 956], [425, 944], [300, 932], [182, 944]])), "bold", H);
    s += faint(sm([[220, 928], [320, 916], [425, 926], [540, 938], [630, 928]]));
    // compass rose and a quill
    s += O(96, 960, 2, "fine") + poly(k.starPts(100, 966, 26, 6, 4), "part");
    s += RB([[712, 992], [748, 940], [772, 908]], [2, 7, 3], "part") + C([[706, 1000], [750, 936], [770, 910]], "fine");
    return s;
  }
};
