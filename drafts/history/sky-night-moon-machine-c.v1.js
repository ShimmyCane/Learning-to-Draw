// Eight Moons to Shade. The sun is overhead on the page: shade each moon as the watcher below would see it.
module.exports = {
  rc: { cat: "K", type: 94, level: 2, title: "Eight Moons to Shade", how: "", inspired: "Generate Clouds" },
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
    const seg = (p, w = "part", o = {}) => L(p, w, Object.assign({ soft: false }, o));
    const dot = (x, y, r = 4) => k.dot(x, y, r, INK);
    const faint = (p, o = {}) => k.line(p, Object.assign({ w: WT.small, c: PREV, dash: "2 8" }, o));
    const spark = (x, y, r = 8, w = "fine") => C([[x, y - r], [x + r * 0.15, y - r * 0.15], [x + r, y]], w) + C([[x + r, y], [x + r * 0.15, y + r * 0.15], [x, y + r]], w) + C([[x, y + r], [x - r * 0.15, y + r * 0.15], [x - r, y]], w) + C([[x - r, y], [x - r * 0.15, y - r * 0.15], [x, y - r]], w);
    const crater = (x, y, r) => E(x, y, r, r * 0.8, "fine") + A(x, y + r * 0.1, r * 0.7, r * 0.55, 190, 350, "fine");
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
    const DIG = { 0: [[[5, 0], [1, 3], [0, 8], [1, 13], [5, 16], [9, 13], [10, 8], [9, 3], [5, 0]]], 1: [[[2, 3], [6, 0]], [[6, 0], [6, 16]]], 2: [[[1, 4], [4, 0], [8, 1], [9, 5], [6, 9], [0, 16]], [[0, 16], [10, 16]]], 3: [[[1, 2], [5, 0], [9, 3], [7, 7], [4, 8]], [[4, 8], [8, 9], [10, 12], [7, 16], [1, 14]]], 4: [[[7, 16], [7, 0]], [[7, 0], [0, 11]], [[0, 11], [10, 11]]], 5: [[[9, 0], [2, 0]], [[2, 0], [1, 7]], [[1, 7], [6, 6], [10, 10], [8, 15], [1, 15]]], 6: [[[8, 0], [3, 4], [0, 10], [2, 15], [7, 16], [10, 12], [7, 8], [1, 10]]], 7: [[[0, 0], [10, 0]], [[10, 0], [3, 16]]], 8: [[[5, 8], [1, 5], [3, 0], [7, 0], [9, 5], [5, 8], [0, 12], [3, 16], [7, 16], [10, 12], [5, 8]]], 9: [[[9, 6], [3, 8], [0, 4], [3, 0], [8, 1], [10, 6], [7, 12], [2, 16]]] };
    const num = (x, y, n, q = 0.8) => { const t = String(n); let g = ""; [...t].forEach((c, i) => { const ox = x + (i - t.length / 2) * 13 * q + 1.5 * q; for (const st of DIG[c]) { const p = st.map(([u, v]) => [ox + u * q, y - 8 * q + v * q]); g += st.length > 2 ? C(p, "small") : seg(p, "small"); } }); return g; };
    const cx = 425, cy = 662, R = 262, r = 56;
    // the sun at the top, rays coming down
    s += S(k.earc(425, 192, 120, 62, 0, 180), "edge", H) + A(425, 192, 104, 50, 10, 170, "fine");
    s += E(392, 214, 7, 8, "small") + dot(392, 216, 4) + E(458, 214, 7, 8, "small") + dot(458, 216, 4) + C([[406, 230], [425, 240], [444, 230]], "part");
    for (const [x, d] of [[250, -40], [300, -20], [550, 20], [600, 40]]) s += C([[x, 214], [x + d * 0.2 + 6, 236], [x + d * 0.4 - 6, 258], [x + d * 0.6, 282]], "part");
    s += C([[140, 200], [120, 220], [96, 236], [70, 250]], "part") + C([[710, 200], [730, 220], [754, 236], [780, 250]], "part");
    s += seg([[425, 268], [425, 290]], "part") + seg([[405, 266], [398, 284]], "small") + seg([[445, 266], [452, 284]], "small");
    // the orbit
    for (let a = 0; a < 360; a += 45) { const m = a + 22.5, t = rad(m - 90); s += faint(k.earc(cx, cy, R, R, -90 + a + 14, -90 + a + 31)); const x = cx + R * Math.cos(t), y = cy + R * Math.sin(t), tx = Math.sin(t), ty = -Math.cos(t); s += seg([[x - tx * 8 + ty * 8, y - ty * 8 - tx * 8], [x + tx * 3, y + ty * 3], [x - tx * 8 - ty * 8, y - ty * 8 + tx * 8]], "part"); }
    // hatch the dark part: lit side 1 = right, -1 = left; t = terminator width (-1..1) of the dark limb
    const half = (x, y, side, t) => { let o = ""; for (let dy = -r + 7; dy < r - 3; dy += 8) { const w = Math.sqrt(r * r - dy * dy), a = -side * w, b = side * t * w; o += seg([[x + Math.min(a, b), y + dy], [x + Math.max(a, b), y + dy]], "fine"); } return o + L(k.earc(x, y, r * Math.abs(t), r, t * side >= 0 ? -90 : 90, t * side >= 0 ? 90 : 270), "small"); };
    // moons, anticlockwise from the sun side
    const at = i => { const t = rad(-90 - i * 45); return [cx + R * Math.cos(t), cy + R * Math.sin(t)]; };
    for (let i = 0; i < 8; i++) { const [x, y] = at(i); s += O(x, y, r, "edge"); }
    { const [x, y] = at(0); for (let dy = -r + 7; dy < r - 3; dy += 8) { const w = Math.sqrt(r * r - dy * dy) - 1; s += seg([[x - w, y + dy], [x + w, y + dy]], "fine"); } }
    { const [x, y] = at(2); s += half(x, y, 1, 0); }
    { const [x, y] = at(1); s += faint(k.earc(x, y, r * 0.55, r, -90, 90)) + seg([[x - 50, y - 10], [x - 34, y - 10]], "fine") + seg([[x - 50, y], [x - 30, y]], "fine") + seg([[x - 50, y + 10], [x - 36, y + 10]], "fine"); }
    { const [x, y] = at(4); s += crater(x - 18, y - 16, 14) + crater(x + 18, y + 6, 10) + crater(x - 6, y + 28, 7) + crater(x + 14, y - 30, 6); }
    // step numbers, outside the ring
    for (let i = 0; i < 8; i++) { const t = rad(-90 - i * 45), d = i === 0 ? 0 : i % 4 === 0 ? 0 : R + r + 20; if (d) s += num(cx + d * Math.cos(t), cy + d * Math.sin(t), i + 1, 0.95); }
    s += num(cx - 76, cy - R, 1, 0.95) + num(cx - 76, cy + R, 5, 0.95);
    // the Earth, with a watcher on top
    s += O(cx, cy + 22, 108, "edge");
    s += B([[344, 650], [368, 624], [396, 634], [404, 660], [384, 672], [392, 700], [372, 724], [352, 702], [340, 678]], "part") + B([[440, 700], [470, 684], [504, 696], [498, 724], [470, 744], [446, 728]], "part") + B([[462, 620], [494, 628], [510, 654], [486, 660], [466, 646]], "part");
    s += C([[330, 708], [380, 750], [440, 768]], "fine") + C([[340, 730], [370, 756]], "fine");
    s += kid(398, 578, 0.62, { ra: [[34, -74], [52, -92]], up: 2, look: 1 }) + B([[424, 522], [468, 488], [478, 500], [434, 532]], "bold") + seg([[446, 520], [434, 576]], "part") + seg([[446, 520], [462, 576]], "part");
    // a fox on the far side, howling at the full one
    s += fox(478, 582, 0.5, 1, 6);
    // stars in the corners
    for (const [x, y, q] of [[82, 320, 12], [140, 380, 7], [760, 330, 10], [712, 388, 6], [84, 920, 9], [160, 980, 12], [754, 950, 11], [690, 994, 7], [64, 660, 6], [786, 640, 6]]) s += spark(x, y, q, "small");
    return s;
  }
};
