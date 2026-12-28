// Spin the Sky Wheel. The whole sky on a gear, with an owl on the crank and three slices still empty.
module.exports = {
  rc: { cat: "K", type: 94, level: 2, title: "Spin the Sky Wheel", how: "", inspired: "Generate Clouds" },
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
    const poly = (p, w = "part", o = {}) => S(p, w, Object.assign({ soft: false }, o));
    const seg = (p, w = "part", o = {}) => L(p, w, Object.assign({ soft: false }, o));
    const dot = (x, y, r = 4) => k.dot(x, y, r, INK);
    const faint = (p, o = {}) => k.line(p, Object.assign({ w: WT.small, c: PREV, dash: "2 8" }, o));
    const star = (x, y, r = 10, w = "small", rot = 0) => { const p = k.starPts(0, 0, r, r * 0.46), c = Math.cos(rad(rot)), n = Math.sin(rad(rot)); return poly(p.map(([u, v]) => [x + u * c - v * n, y + u * n + v * c]), w); };
    const spark = (x, y, r = 8, w = "fine") => C([[x, y - r], [x + r * 0.15, y - r * 0.15], [x + r, y]], w) + C([[x + r, y], [x + r * 0.15, y + r * 0.15], [x, y + r]], w) + C([[x, y + r], [x - r * 0.15, y + r * 0.15], [x - r, y]], w) + C([[x - r, y], [x - r * 0.15, y - r * 0.15], [x, y - r]], w);
    const tuft = (x, y, q = 1) => C([[x - 9 * q, y], [x - 9 * q, y - 8 * q], [x - 13 * q, y - 14 * q]], "fine") + C([[x - 2 * q, y], [x, y - 12 * q], [x + 3 * q, y - 19 * q]], "fine") + C([[x + 6 * q, y], [x + 8 * q, y - 8 * q], [x + 14 * q, y - 13 * q]], "fine");
    const pine = (x, y, h, w = "part") => { const q = h / 100, P = a => a.map(([u, v]) => [x + u * q, y + v * q]); let o = poly(P([[-5, 0], [-4, -16], [4, -16], [5, 0]]), w); for (const [b, t, hw] of [[-14, -52, 32], [-37, -74, 26], [-59, -100, 19]]) { o += S(sm(P([[0, t], [hw * 0.35, (t + b) / 2], [hw, b]]), 8).concat(sm(P([[hw, b], [hw * 0.5, b - 5], [hw * 0.25, b + 3], [0, b - 3], [-hw * 0.3, b + 3], [-hw * 0.55, b - 5], [-hw, b]]), 5), sm(P([[-hw, b], [-hw * 0.35, (t + b) / 2], [0, t]]), 8)), w); o += C(P([[4, t + 14], [9, (t + b) / 2 + 4], [hw * 0.55, b - 8]]), "fine"); } return o; };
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
    const cx = 418, cy = 558, R = 320;
    s += gear(cx, cy, R, 72, 0.02, "edge", 0);
    s += O(cx, cy, R - 24, "bold") + O(cx, cy, R - 40, "fine");
    for (let i = 0; i < 72; i += 3) { const a = i / 72 * 2 * PI; s += seg([[cx + (R - 40) * Math.cos(a), cy + (R - 40) * Math.sin(a)], [cx + (R - (i % 12 ? 32 : 24)) * Math.cos(a), cy + (R - (i % 12 ? 32 : 24)) * Math.sin(a)]], "fine"); }
    for (let i = 0; i < 6; i++) { const a = rad(i * 60 - 90); s += faint([[cx + 44 * Math.cos(a), cy + 44 * Math.sin(a)], [cx + (R - 44) * Math.cos(a), cy + (R - 44) * Math.sin(a)]]); }
    // pole star
    s += O(cx, cy, 36, "part") + poly(k.starPts(cx, cy, 30, 9, 8), "part") + O(cx, cy, 5, "small");
    const con = (pts, joins) => { let g = ""; for (const j of joins) g += seg(j.map(i => pts[i]), "small"); for (const [x, y] of pts) g += star(x, y, 9, "part"); return g; };
    // slice 1 (top right): a swan
    const sx = 530, sy = 396;
    s += B([[sx - 52, sy + 26], [sx - 20, sy + 8], [sx + 18, sy + 14], [sx + 28, sy - 6], [sx + 18, sy - 34], [sx + 34, sy - 52], [sx + 52, sy - 40], [sx + 76, sy - 32], [sx + 52, sy - 26], [sx + 40, sy - 34], [sx + 36, sy - 22], [sx + 50, sy + 8], [sx + 38, sy + 42], [sx, sy + 56], [sx - 36, sy + 46]], "part") + C([[sx - 24, sy + 36], [sx - 2, sy + 16], [sx + 28, sy + 20], [sx + 8, sy + 42], [sx - 24, sy + 36]], "fine") + dot(sx + 40, sy - 42, 2.8);
    s += con([[sx + 40, sy - 42], [sx + 30, sy + 12], [sx - 6, sy + 30], [sx - 50, sy + 26]], [[0, 1, 2, 3]]);
    // slice 2 (right): the plough, a ladle
    const P = [[674, 540], [640, 570], [610, 588], [578, 620], [586, 674], [526, 682], [514, 628]];
    s += con(P, [[0, 1, 2, 3, 4, 5, 6, 3]]);
    // slice 4 (bottom left): a fish
    const fx = 300, fy = 710;
    s += B([[fx - 62, fy], [fx - 34, fy - 30], [fx + 8, fy - 32], [fx + 38, fy - 8], [fx + 66, fy - 30], [fx + 58, fy], [fx + 68, fy + 28], [fx + 38, fy + 8], [fx + 8, fy + 30], [fx - 34, fy + 28]], "part") + E(fx - 36, fy - 6, 7, 7, "small") + dot(fx - 37, fy - 5, 3.4) + C([[fx - 14, fy - 24], [fx - 6, fy], [fx - 16, fy + 22]], "fine");
    s += con([[fx - 60, fy], [fx - 2, fy - 31], [fx + 38, fy - 4], [fx + 62, fy + 26], [fx + 60, fy - 28], [fx - 2, fy + 30]], [[0, 1, 2, 3], [2, 4], [0, 5, 2]]);
    // the three empty slices: stars only
    for (const [x, y, q] of [[180, 540, 9], [226, 504, 7], [150, 610, 8], [252, 594, 10], [204, 456, 6], [236, 374, 10], [300, 330, 8], [340, 400, 7], [270, 444, 9], [372, 300, 6], [460, 800, 9], [520, 768, 7], [420, 744, 6], [490, 840, 8], [396, 832, 7]]) s += star(x, y, q, "small", x % 36);
    // pointer at the top
    s += B([[cx - 16, 196], [cx + 16, 196], [cx + 4, 222], [cx, 234], [cx - 4, 222]], "bold");
    // hills in front of the wheel, like a horizon
    s += S(sm([[50, 872], [130, 840], [240, 864], [340, 902], [470, 900], [560, 878], [620, 892], [720, 908], [800, 896]]).concat([[800, 1018], [50, 1018]]), "edge", H);
    s += C([[50, 966], [180, 940], [330, 980], [520, 960], [700, 990], [800, 970]], "part");
    // pinion meshing at lower right, on a post
    const t = rad(44), px = cx + (R + 46) * Math.cos(t), py = cy + (R + 46) * Math.sin(t);
    s += poly([[px - 16, py], [px + 16, py], [px + 22, 960], [px - 22, 960]], "bold") + gear(px, py, 46, 10, t + PI - PI / 10, "bold") + seg([[px, py], [px + 40, py + 30]], "bold") + O(px + 40, py + 30, 9, "bold") + O(px, py, 8, "part");
    // the owl who turns it
    const ox = 738, oy = 700;
    s += RB([[px + 20, py - 30], [ox, oy + 48]], [3, 3], "small");
    s += B([[ox - 34, oy - 30], [ox - 40, oy - 56], [ox - 16, oy - 44], [ox, oy - 48], [ox + 16, oy - 44], [ox + 40, oy - 56], [ox + 34, oy - 28], [ox + 38, oy + 14], [ox + 22, oy + 44], [ox, oy + 50], [ox - 22, oy + 44], [ox - 38, oy + 12]], "bold");
    s += O(ox - 14, oy - 22, 14, "part") + O(ox + 14, oy - 22, 14, "part") + dot(ox - 13, oy - 21, 6) + dot(ox + 13, oy - 21, 6) + B([[ox - 5, oy - 9], [ox + 5, oy - 9], [ox, oy + 3]], "small") + C([[ox - 36, oy - 6], [ox - 20, oy + 14], [ox - 24, oy + 36]], "part") + C([[ox + 36, oy - 6], [ox + 20, oy + 14], [ox + 24, oy + 36]], "part");
    for (const [x, y] of [[-10, 10], [8, 10], [-1, 24], [-13, 34], [11, 34]]) s += C([[ox + x - 6, oy + y - 3], [ox + x, oy + y + 3], [ox + x + 6, oy + y - 3]], "fine");
    // house, pines, child pointing
    const hx = 120, hy = 922;
    s += poly([[hx - 36, hy], [hx - 36, hy - 48], [hx + 36, hy - 48], [hx + 36, hy]], "bold") + B([[hx - 48, hy - 46], [hx - 24, hy - 68], [hx, hy - 90], [hx + 24, hy - 68], [hx + 48, hy - 46], [hx, hy - 52]], "bold") + S(sm([[hx - 8, hy], [hx - 8, hy - 20], [hx, hy - 28], [hx + 8, hy - 20], [hx + 8, hy]]), "part") + poly([[hx + 15, hy - 36], [hx + 28, hy - 36], [hx + 28, hy - 22], [hx + 15, hy - 22]], "small") + seg([[hx + 21.5, hy - 36], [hx + 21.5, hy - 22]], "fine");
    s += pine(80, 940, 70) + pine(188, 926, 56);
    s += kid(300, 1000, 0.95, { ra: [[34, -96], [46, -132]], look: 1, up: 3 }) + fox(392, 1004, 0.72, -1, 2);
    for (const [x, y, q] of [[78, 240, 12], [130, 300, 7], [760, 250, 10], [720, 320, 6], [70, 790, 8], [780, 540, 7]]) s += spark(x, y, q, "small");
    for (const [x, y] of [[500, 990], [580, 1004], [760, 1000], [210, 1004]]) s += tuft(x, y);
    return s;
  }
};
