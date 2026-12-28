// Claim a Planet. Roll, colour the moonlets, and be the one who finishes two planets. A die to fold is included.
module.exports = {
  rc: { cat: "K", type: 94, level: 2, title: "Claim a Planet", how: "", inspired: "Generate Clouds" },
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
    const spark = (x, y, r = 8, w = "fine") => C([[x, y - r], [x + r * 0.15, y - r * 0.15], [x + r, y]], w) + C([[x + r, y], [x + r * 0.15, y + r * 0.15], [x, y + r]], w) + C([[x, y + r], [x - r * 0.15, y + r * 0.15], [x - r, y]], w) + C([[x - r, y], [x - r * 0.15, y - r * 0.15], [x, y - r]], w);
    const crater = (x, y, r) => E(x, y, r, r * 0.8, "fine") + A(x, y + r * 0.1, r * 0.7, r * 0.55, 190, 350, "fine");
    const gear = (x, y, r, n, ph = 0, w = "bold", sp = 5) => { const p = [], q = 2 * PI / n, rt = r + 2 * PI * r / n * 0.33, rr = r - 2 * PI * r / n * 0.3; for (let i = 0; i < n; i++) { const a = i * q + ph; for (const [da, rad_] of [[-0.3, rr], [-0.16, rt], [0.16, rt], [0.3, rr], [0.5, rr * 0.99]]) p.push([x + rad_ * Math.cos(a + da * q), y + rad_ * Math.sin(a + da * q)]); } let o = poly(p, w); if (r > 28) { for (let i = 0; i < sp; i++) { const a = i / sp * 2 * PI + ph, d = PI / sp * 0.62; const pt = (rr_, aa) => [x + rr_ * Math.cos(aa), y + rr_ * Math.sin(aa)]; o += B([pt(r * 0.34, a - d * 0.6), pt(r * 0.62, a - d), pt(r * 0.68, a - d * 0.5), pt(r * 0.69, a), pt(r * 0.68, a + d * 0.5), pt(r * 0.62, a + d), pt(r * 0.34, a + d * 0.6), pt(r * 0.3, a)], "small"); } } o += O(x, y, r * 0.2, "part") + O(x, y, r * 0.07 + 2, "small"); return o; };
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
    s += k.text(425, 214, "Roll. Colour that many stars round one planet. Colour its last star: it is yours.", { size: 19, anchor: "middle", font: "gear" });
    s += k.text(425, 240, "Two planets wins.", { size: 19, anchor: "middle", font: "gear" });
    const orbit = (x, y, rx, ry, n, ph) => { let g = faint(k.earc(x, y, rx, ry, 0, 360)); for (let i = 0; i < n; i++) { const a = i / n * 2 * PI + ph; g += star(x + rx * Math.cos(a), y + ry * Math.sin(a), 15, "part"); } return g; };
    // planet 1: ringed, with a face
    const p1 = [222, 392];
    s += orbit(p1[0], p1[1], 148, 120, 12, -PI / 2);
    const ring = (x, y, rx, ry, a0, a1, tilt) => { const t = rad(tilt); return k.earc(0, 0, rx, ry, a0, a1).map(([u, v]) => [x + u * Math.cos(t) - v * Math.sin(t), y + u * Math.sin(t) + v * Math.cos(t)]); };
    s += L(ring(p1[0], p1[1], 100, 28, 180, 360, -14), "part") + L(ring(p1[0], p1[1], 84, 21, 180, 360, -14), "small") + O(p1[0], p1[1], 58, "edge");
    s += S(ring(p1[0], p1[1], 100, 28, 0, 180, -14).concat(ring(p1[0], p1[1], 84, 21, 180, 0, -14)), "part", H);
    s += E(204, 366, 8, 10, "small") + E(240, 366, 8, 10, "small") + dot(206, 368, 5) + dot(242, 368, 5) + C([[208, 388], [222, 396], [238, 386]], "part") + C([[180, 356], [206, 340], [240, 338]], "fine");
    // planet 2: craters and a sleepy look
    const p2 = [630, 476];
    s += orbit(p2[0], p2[1], 140, 140, 12, -PI / 2 + 0.26);
    s += O(630, 476, 72, "edge") + crater(596, 446, 16) + crater(664, 512, 13) + crater(652, 432, 8) + crater(598, 512, 7) + A(612, 476, 12, 8, 0, 180, "part") + A(652, 476, 12, 8, 0, 180, "part") + C([[618, 500], [632, 494], [646, 500]], "small");
    // planet 3: stripes
    const p3 = [260, 662];
    s += orbit(p3[0], p3[1], 176, 118, 12, -PI / 2);
    s += O(260, 662, 68, "edge");
    for (const [dy, a] of [[-42, 6], [-18, 9], [30, 9], [50, 6]]) { const w = Math.sqrt(68 * 68 - dy * dy); s += C([[260 - w, 662 + dy], [260 - w / 2, 662 + dy + a], [260, 662 + dy + a / 3], [260 + w / 2, 662 + dy + a], [260 + w, 662 + dy]], "small"); }
    s += dot(242, 660, 5) + dot(278, 660, 5) + C([[246, 678], [260, 690], [276, 676]], "part") + E(228, 676, 9, 6, "fine") + E(294, 676, 9, 6, "fine");
    // a rocket between them
    s += B([[480, 700], [500, 664], [534, 646], [566, 650], [556, 684], [534, 710], [504, 722]], "bold") + O(532, 678, 12, "part") + B([[492, 684], [468, 692], [468, 718], [486, 708]], "part") + B([[522, 716], [520, 742], [544, 730], [546, 704]], "part") + C([[484, 716], [466, 734], [470, 744], [486, 738], [500, 724]], "part") + C([[478, 728], [456, 752]], "fine");
    // die net: a cross that folds into a cube (opposite faces add to seven)
    const d = 66, X = 452, Y = 868;
    const tab = (a, b, nx, ny) => { const ux = (b[0] - a[0]) / d, uy = (b[1] - a[1]) / d; return seg([a, [a[0] + ux * 12 + nx * 16, a[1] + uy * 12 + ny * 16], [b[0] - ux * 12 + nx * 16, b[1] - uy * 12 + ny * 16], b], "small"); };
    const PIP = [[], [[0, 0]], [[-1, -1], [1, 1]], [[-1, -1], [0, 0], [1, 1]], [[-1, -1], [1, -1], [-1, 1], [1, 1]], [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]], [[-1, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [1, 1]]];
    const face = (x, y, v) => { let g = poly([[x, y], [x + d, y], [x + d, y + d], [x, y + d]], "bold"); for (const [i, j] of PIP[v]) g += O(x + d / 2 + i * d * 0.25, y + d / 2 + j * d * 0.25, 5, "part"); return g; };
    // row A B C D, with E above B and F below B
    s += tab([X, Y], [X, Y + d], -1, 0) + tab([X + d, Y - d], [X + d, Y], -1, 0) + tab([X + 2 * d, Y - d], [X + 2 * d, Y], 1, 0) + tab([X + d, Y - d], [X + 2 * d, Y - d], 0, -1);
    s += tab([X + d, Y + d], [X + d, Y + 2 * d], -1, 0) + tab([X + 2 * d, Y + d], [X + 2 * d, Y + 2 * d], 1, 0) + tab([X + d, Y + 2 * d], [X + 2 * d, Y + 2 * d], 0, 1);
    s += face(X, Y, 1) + face(X + d, Y, 2) + face(X + 2 * d, Y, 6) + face(X + 3 * d, Y, 5) + face(X + d, Y - d, 3) + face(X + d, Y + d, 4);
    // scissors
    s += O(724, 970, 12, "part") + O(760, 970, 12, "part") + RB([[730, 960], [756, 930]], [4, 1], "part") + RB([[754, 960], [728, 930]], [4, 1], "part") + dot(742, 946, 2.5);
    // the two players
    s += kid(120, 1006, 1.0, { ra: [[36, -76], [60, -100]], look: 1, up: 2 }) + fox(330, 1004, 1.05, -1, 3);
    s += C([[50, 1012], [200, 1008], [300, 1014], [400, 1008]], "part");
    for (const [x, y, q] of [[428, 320, 10], [424, 540, 7], [774, 280, 9], [70, 560, 8], [70, 800, 10], [780, 700, 9], [600, 260, 7], [400, 840, 6], [700, 750, 7]]) s += spark(x, y, q, "small");
    return s;
  }
};
