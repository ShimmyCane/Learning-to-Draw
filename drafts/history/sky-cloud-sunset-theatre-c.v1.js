// Paint the Stage Flats. Three flats wait on a little stage; the painters have only just started.
module.exports = {
  rc: { cat: "K", type: 94, level: 2, title: "Paint the Stage Flats", how: "", inspired: "Generate Clouds" },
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
    const cloudPts = (cx, cy, rx, ry, n = 10, puff = 0.22, ph = 0) => { const o = []; for (let i = 0; i < n; i++) { const a0 = i / n * 2 * PI + ph, a1 = (i + 1) / n * 2 * PI + ph; const p0 = [cx + rx * Math.cos(a0), cy + ry * Math.sin(a0)], p1 = [cx + rx * Math.cos(a1), cy + ry * Math.sin(a1)]; const mx = (p0[0] + p1[0]) / 2, my = (p0[1] + p1[1]) / 2, dx = p1[0] - p0[0], dy = p1[1] - p0[1], l = Math.hypot(dx, dy); const h = l * (puff * 2.2 + 0.05 * Math.sin(i * 2.3)); const nx = dy / l, ny = -dx / l; for (let j = 0; j < 12; j++) { const t = j / 12, b = Math.pow(Math.sin(PI * t), 0.75); const u = t - 0.12 * Math.sin(2 * PI * t); o.push([p0[0] + dx * u + nx * h * b, p0[1] + dy * u + ny * h * b]); } } o.push(o[0]); return o; };
    const pine = (x, y, h, w = "part") => { const q = h / 100, P = a => a.map(([u, v]) => [x + u * q, y + v * q]); let o = poly(P([[-5, 0], [-4, -16], [4, -16], [5, 0]]), w); for (const [b, t, hw] of [[-14, -52, 32], [-37, -74, 26], [-59, -100, 19]]) { o += S(sm(P([[0, t], [hw * 0.35, (t + b) / 2], [hw, b]]), 8).concat(sm(P([[hw, b], [hw * 0.5, b - 5], [hw * 0.25, b + 3], [0, b - 3], [-hw * 0.3, b + 3], [-hw * 0.55, b - 5], [-hw, b]]), 5), sm(P([[-hw, b], [-hw * 0.35, (t + b) / 2], [0, t]]), 8)), w); o += C(P([[4, t + 14], [9, (t + b) / 2 + 4], [hw * 0.55, b - 8]]), "fine"); } return o; };
    const hand = (x, y, q, a, side = 1) => { const c = Math.cos(rad(a)), n = Math.sin(rad(a)), P = p => p.map(([u, v]) => [x + (u * c - v * side * n) * q, y + (u * n + v * side * c) * q]); return B(P([[-2, -6], [8, -8], [17, -5], [18, 2], [12, 7], [2, 7], [-3, 3]]), "part") + B(P([[3, -6], [8, -13], [12, -12], [11, -7], [9, -4]]), "small") + C(P([[11, 0], [17, 0]]), "fine") + C(P([[10, 4], [15, 4]]), "fine"); };
    const kid = (x, y, q, o = {}) => {
      const P = p => p.map(([u, v]) => [x + u * q, y + v * q]), la = o.la || [[-32, -62], [-36, -40]], ra = o.ra || [[32, -62], [36, -40]], look = o.look || 0, up = o.up || 0;
      let g = "";
      for (const d of [-1, 1]) {
        g += RB(P([[d * 9, -46], [d * 11, -28], [d * 12, -8]]), [9 * q, 7.5 * q, 6.5 * q], "part");
        g += B(P([[d * 5, -10], [d * 17, -10], [d * 19, -5], [d * 27, -3], [d * 27, 2], [d * 12, 3], [d * 4, 1]]), "part") + C(P([[d * 6, -5], [d * 12, -3], [d * 18, -6]]), "fine");
      }
      for (const [d, arm] of [[-1, la], [1, ra]]) {
        const sh = [d * 14, -80], el = arm[0], hd = arm[1];
        g += RB(P([sh, el, hd]), [8 * q, 6.5 * q, 5 * q], "part");
        g += hand(x + hd[0] * q, y + hd[1] * q, q * 0.75, Math.atan2(hd[1] - el[1], hd[0] - el[0]) * 180 / PI, d);
      }
      g += B(P([[-13, -88], [0, -90], [13, -88], [18, -72], [22, -54], [27, -40], [14, -37], [0, -39], [-14, -37], [-27, -40], [-22, -54], [-18, -72]]), "bold");
      g += C(P([[-12, -87], [-7, -80], [0, -78], [7, -80], [12, -87]]), "small") + C(P([[-22, -46], [-8, -44], [0, -45], [10, -43], [22, -46]]), "fine") + C(P([[2, -62], [4, -52], [8, -42]]), "fine");
      const hx = look * 3, hy = -112 - up * 2;
      g += E(x + (hx - 23) * q, y + hy * q + 2 * q, 5 * q, 7 * q, "part") + E(x + (hx + 23) * q, y + hy * q + 2 * q, 5 * q, 7 * q, "part");
      g += B(P([[hx - 22, hy - 6], [hx - 16, hy - 20], [hx, hy - 25], [hx + 16, hy - 20], [hx + 22, hy - 6], [hx + 20, hy + 10], [hx + 10, hy + 21], [hx, hy + 24], [hx - 10, hy + 21], [hx - 20, hy + 10]]), "bold");
      g += B(P(o.hair === 2 ? [[hx - 26, hy + 14], [hx - 25, hy - 12], [hx - 14, hy - 28], [hx + 4, hy - 31], [hx + 20, hy - 23], [hx + 26, hy - 8], [hx + 26, hy + 14], [hx + 20, hy + 6], [hx + 19, hy - 8], [hx + 6, hy - 14], [hx - 4, hy - 9], [hx - 19, hy - 8], [hx - 20, hy + 6]] : [[hx - 23, hy - 3], [hx - 22, hy - 17], [hx - 9, hy - 28], [hx + 4, hy - 26], [hx + 9, hy - 32], [hx + 14, hy - 24], [hx + 23, hy - 13], [hx + 23, hy - 2], [hx + 16, hy - 10], [hx + 6, hy - 15], [hx - 2, hy - 9], [hx - 4, hy - 15], [hx - 12, hy - 10], [hx - 19, hy - 9]]), "part");
      const ex = hx + look * 4, ey = hy + 1 - up * 4;
      g += dot(x + (ex - 8) * q, y + ey * q, 2.7 * q + 0.4) + dot(x + (ex + 8) * q, y + ey * q, 2.7 * q + 0.4);
      g += C(P([[ex - 12, ey - 7], [ex - 8, ey - 9], [ex - 4, ey - 7]]), "fine") + C(P([[ex + 4, ey - 7], [ex + 8, ey - 9], [ex + 12, ey - 7]]), "fine") + C(P([[ex - 1, ey + 3], [ex + 2, ey + 7], [ex - 1, ey + 8]]), "fine") + C(P([[ex - 7, ey + 12], [ex, ey + 16], [ex + 7, ey + 12]]), "small");
      return g;
    };
    const fox = (x, y, q, d = 1, up = 0) => {
      const P = p => p.map(([u, v]) => [x + d * u * q, y + v * q]);
      let g = B(P([[-14, -4], [-40, -2], [-66, -14], [-76, -38], [-68, -54], [-62, -36], [-52, -24], [-30, -22]]), "bold") + C(P([[-75, -37], [-67, -36], [-66, -44], [-60, -39]]), "small") + C(P([[-58, -18], [-44, -12], [-28, -11]]), "fine");
      g += B(P([[14, -66], [26, -44], [24, -20], [22, 0], [0, 0], [-26, -2], [-34, -16], [-28, -34], [-12, -46], [-6, -66]]), "bold") + C(P([[-26, -4], [-24, -24], [-10, -30], [2, -20], [0, -2]]), "part");
      g += C(P([[8, -38], [8, -20], [7, -1]]), "part") + C(P([[18, -40], [20, -20], [20, -1]]), "fine") + E(x + d * 10 * q, y - 2 * q, 9 * q, 4 * q, "small") + E(x + d * 26 * q, y - 2 * q, 8 * q, 4 * q, "small") + C(P([[18, -52], [14, -44], [18, -42], [13, -34]]), "fine");
      const h = a => P(a.map(([u, v]) => [u, v - up * (u - 8) * 0.25]));
      g += B(h([[-14, -84], [-20, -112], [-4, -100], [6, -102], [18, -116], [22, -94], [30, -84], [50, -76], [50, -70], [30, -66], [16, -58], [0, -60], [-14, -70]]), "bold");
      g += C(h([[-12, -92], [-15, -104], [-7, -97]]), "fine") + C(h([[15, -101], [18, -108], [19, -96]]), "fine") + C(h([[49, -72], [32, -74], [18, -68], [4, -70], [-12, -73]]), "small");
      const e = h([[19, -84], [50, -73]]); g += dot(e[0][0], e[0][1], 3.2 * q + 0.3) + dot(e[1][0], e[1][1], 3.6 * q + 0.3) + C(h([[14, -90], [20, -92], [25, -88]]), "fine");
      return g;
    };
    // proscenium floor
    s += seg([[50, 960], [800, 960]], "edge");
    for (let i = 0; i < 12; i++) s += seg([[425 + (i - 5.5) * 56, 960], [425 + (i - 5.5) * 68, 1018]], "fine");
    s += seg([[50, 1018], [800, 1018]], "bold") + C([[90, 990], [130, 986], [180, 991]], "fine") + C([[600, 1000], [660, 996], [700, 1000]], "fine");
    // pulley rail
    s += poly([[60, 214], [790, 214], [790, 228], [60, 228]], "bold");
    for (let x = 80; x < 790; x += 70) s += dot(x, 221, 2);
    // a flat: canvas in a wooden frame hung on two ropes
    const flat = (x, y, w, h) => { let g = ""; for (const px of [x + 40, x + w - 40]) g += O(px, 236, 11, "part") + O(px, 236, 3, "small") + seg([[px - 10, 238], [px - 10, y]], "small") + seg([[px + 10, 238], [px + 10, y]], "small"); g += poly([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], "edge") + poly([[x + 12, y + 12], [x + w - 12, y + 12], [x + w - 12, y + h - 12], [x + 12, y + h - 12]], "part"); for (const [cx, cy] of [[x + 6, y + 6], [x + w - 6, y + 6], [x + 6, y + h - 6], [x + w - 6, y + h - 6]]) g += dot(cx, cy, 2); g += C([[x + 20, y + 5], [x + w * 0.3, y + 7], [x + w * 0.55, y + 5]], "fine"); return g; };
    // flats 2 and 3: hills and sea
    s += flat(116, 520, 304, 300) + flat(438, 540, 294, 290);
    // hills
    s += C([[128, 760], [150, 712], [180, 690], [230, 722], [262, 755]], "part") + faint(sm([[230, 722], [290, 660], [340, 668], [400, 730]])) + C([[128, 790], [180, 772], [250, 790]], "small");
    s += poly([[150, 694], [150, 672], [172, 672], [172, 692]], "small") + poly([[146, 672], [161, 658], [176, 672]], "small") + pine(152, 750, 46, "small");
    // sea
    const wave = (x, y, w = "part") => C([[x, y], [x + 14, y - 12], [x + 30, y - 16], [x + 40, y - 8], [x + 32, y - 4], [x + 27, y - 9]], w) + C([[x + 40, y - 8], [x + 48, y - 2], [x + 60, y]], w);
    for (let i = 0; i < 3; i++) s += wave(452 + i * 60, 762);
    for (let i = 3; i < 5; i++) s += faint(sm([[452 + i * 60, 762], [466 + i * 60, 750], [492 + i * 60, 754], [512 + i * 60, 762]]));
    for (let i = 0; i < 2; i++) s += wave(480 + i * 60, 794, "small");
    // flat 1: sky (top, wide)
    s += flat(150, 268, 550, 210);
    s += C([[162, 440], [250, 434], [340, 444], [425, 440]], "small");
    s += L(k.earc(425, 440, 62, 62, 180, 270), "part") + faint(k.earc(425, 440, 62, 62, 270, 360));
    for (const a of [195, 222, 250]) s += seg([[425 + 74 * Math.cos(rad(a)), 440 + 74 * Math.sin(rad(a))], [425 + 104 * Math.cos(rad(a)), 440 + 104 * Math.sin(rad(a))]], "part");
    for (const a of [290, 318, 345]) s += faint([[425 + 74 * Math.cos(rad(a)), 440 + 74 * Math.sin(rad(a))], [425 + 104 * Math.cos(rad(a)), 440 + 104 * Math.sin(rad(a))]]);
    s += S(cloudPts(240, 340, 44, 18, 8, 0.2), "part") + faint(cloudPts(600, 345, 48, 20, 8, 0.2));
    // curtains
    const curtain = d => { const X = u => 425 + d * (425 - u - 50); let g = S([[X(0), 196]].concat(sm([[X(72), 196], [X(66), 300], [X(48), 420], [X(20), 500]]), sm([[X(20), 500], [X(36), 540], [X(52), 640], [X(62), 800], [X(56), 950]]), sm([[X(56), 950], [X(30), 940], [X(14), 956], [X(1), 950]]), [[X(0), 950]]), "edge");
      for (const [u, v] of [[14, 0], [34, 0], [54, 0]]) g += C([[X(u), 204], [X(u - 3), 300], [X(u * 0.6), 420], [X(u * 0.22), 496]], "small");
      for (const u of [14, 30, 46]) g += C([[X(u * 0.3), 540], [X(u * 0.8), 660], [X(u), 800], [X(u + 2), 930]], "small");
      g += RB([[X(8), 506], [X(14), 522], [X(28), 514]], [7, 7, 7], "part") + B([[X(18), 520], [X(28), 530], [X(32), 556], [X(24), 562], [X(16), 552]], "part") + seg([[X(20), 540], [X(22), 558]], "fine") + seg([[X(27), 540], [X(27), 558]], "fine"); return g; };
    s += curtain(-1) + curtain(1);
    // pelmet swags
    for (let i = 0; i < 5; i++) { const x = 100 + i * 130; s += S(sm([[x, 196], [x + 30, 226], [x + 65, 240], [x + 100, 226], [x + 130, 196]]), "bold") + C([[x + 12, 196], [x + 40, 214], [x + 65, 222], [x + 92, 213], [x + 118, 196]], "small") + C([[x + 32, 196], [x + 65, 207], [x + 100, 196]], "fine") + O(x + 65, 248, 7, "part"); }
    s += seg([[50, 196], [800, 196]], "bold");
    // painters
    s += kid(232, 966, 1.05, { ra: [[40, -84], [52, -116]], look: 1, up: 1 });
    s += RB([[284, 850], [306, 808], [318, 784]], [3, 3, 3], "small") + B([[312, 788], [316, 770], [330, 756], [330, 772], [324, 790]], "part") + C([[318, 782], [326, 764]], "fine");
    // paint pots
    const pot = (x, y, q) => S([[x - 22 * q, y - 34 * q], [x + 22 * q, y - 34 * q], [x + 18 * q, y], [x - 18 * q, y]], "bold", H) + E(x, y - 34 * q, 22 * q, 7 * q, "part") + B([[x - 14 * q, y - 34 * q], [x, y - 39 * q], [x + 14 * q, y - 34 * q], [x + 6 * q, y - 30 * q], [x + 7 * q, y - 18 * q], [x + 2 * q, y - 17 * q], [x, y - 30 * q]], "small") + A(x, y - 36 * q, 24 * q, 22 * q, 190, 350, "small");
    s += pot(330, 1004, 1) + pot(382, 990, 0.85) + pot(150, 1006, 0.8);
    s += RB([[376, 965], [398, 935], [408, 912]], [2.5, 2.5, 2.5], "small") + B([[404, 915], [408, 898], [418, 890], [417, 904], [412, 917]], "small");
    s += fox(640, 962, 1.15, -1, 1);
    // a rope the fox minds, tied off on a cleat
    s += C([[702, 224], [748, 500], [746, 760], [716, 900]], "part") + C([[716, 900], [690, 946], [660, 944], [668, 928], [690, 934], [684, 958], [640, 975], [604, 968]], "part");
    s += E(520, 985, 40, 12, "part") + E(520, 981, 28, 8, "small") + E(520, 979, 15, 4, "small") + C([[555, 990], [580, 1000], [606, 994]], "small");
    return s;
  }
};
