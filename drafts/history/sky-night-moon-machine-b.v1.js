// Crank the Moon. A crank, three gears and one very patient moon. The other arm is waiting for a planet.
module.exports = {
  rc: { cat: "K", type: 94, level: 2, title: "Crank the Moon", how: "", inspired: "Generate Clouds" },
  draw(k) {
    const { WT, INK, PREV, GUIDE } = k;
    let s = "";
    const PI = Math.PI, rad = d => d * PI / 180;
    const S = (p, w = "part", o = {}) => k.solid(p, Object.assign({ w: WT[w] }, o));
    const L = (p, w = "part", o = {}) => k.line(p, Object.assign({ w: WT[w] }, o));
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
    const spark = (x, y, r = 8, w = "fine") => C([[x, y - r], [x + r * 0.15, y - r * 0.15], [x + r, y]], w) + C([[x + r, y], [x + r * 0.15, y + r * 0.15], [x, y + r]], w) + C([[x, y + r], [x - r * 0.15, y + r * 0.15], [x - r, y]], w) + C([[x - r, y], [x - r * 0.15, y - r * 0.15], [x, y - r]], w);
    const cloudPts = (cx, cy, rx, ry, n = 10, puff = 0.22, ph = 0) => { const o = []; for (let i = 0; i < n; i++) { const a0 = i / n * 2 * PI + ph, a1 = (i + 1) / n * 2 * PI + ph; const p0 = [cx + rx * Math.cos(a0), cy + ry * Math.sin(a0)], p1 = [cx + rx * Math.cos(a1), cy + ry * Math.sin(a1)]; const mx = (p0[0] + p1[0]) / 2, my = (p0[1] + p1[1]) / 2, dx = p1[0] - p0[0], dy = p1[1] - p0[1], l = Math.hypot(dx, dy); const h = l * (puff * 2.2 + 0.05 * Math.sin(i * 2.3)); const nx = dy / l, ny = -dx / l; for (let j = 0; j < 12; j++) { const t = j / 12, b = Math.pow(Math.sin(PI * t), 0.75); const u = t - 0.12 * Math.sin(2 * PI * t); o.push([p0[0] + dx * u + nx * h * b, p0[1] + dy * u + ny * h * b]); } } o.push(o[0]); return o; };
    const crater = (x, y, r) => E(x, y, r, r * 0.8, "fine") + A(x, y + r * 0.1, r * 0.7, r * 0.55, 190, 350, "fine");
    const tuft = (x, y, q = 1) => C([[x - 9 * q, y], [x - 9 * q, y - 8 * q], [x - 13 * q, y - 14 * q]], "fine") + C([[x - 2 * q, y], [x, y - 12 * q], [x + 3 * q, y - 19 * q]], "fine") + C([[x + 6 * q, y], [x + 8 * q, y - 8 * q], [x + 14 * q, y - 13 * q]], "fine");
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
    // meshing gear: sits against A in direction th, teeth into gaps
    const mesh = (a, th, r, n) => { const qa = 2 * PI / a.n, qb = 2 * PI / n, f = (((th - a.ph) / qa) % 1 + 1) % 1; return { x: a.x + (a.r + r) * Math.cos(th), y: a.y + (a.r + r) * Math.sin(th), r, n, ph: th + PI - (0.5 - f) * qb }; };
    const big = { x: 468, y: 650, r: 108, n: 30, ph: 0 };
    const mid = mesh(big, rad(42), 54, 15), crank = mesh(mid, rad(125), 36, 10), top = mesh(big, rad(-48), 54, 15);
    // the tower: two braced legs
    for (const [a, b] of [[[432, 660], [330, 946]], [[504, 660], [590, 946]]]) s += RB([a, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], b], [13, 15, 18], "bold") + seg([[a[0], a[1] + 70], [b[0], b[1] - 24]], "fine");
    s += seg([[392, 772], [546, 862]], "part") + seg([[548, 772], [368, 862]], "part");
    for (const [x, y] of [[396, 760], [372, 832], [348, 900], [542, 760], [560, 832], [578, 900]]) s += O(x, y, 3.5, "small");
    // arm to the moon, with its counterweight
    s += RB([[468, 650], [380, 530], [262, 372]], [15, 11, 9], "bold") + RB([[468, 650], [430, 750], [398, 780]], [10, 9, 8], "part");
    for (let i = 1; i < 6; i++) { const t = i / 6; s += O(468 - 206 * t, 650 - 278 * t, 4, "small"); }
    // second arm: an empty ring for a planet of your own
    s += RB([[top.x, top.y], [622, 470], [636, 400]], [10, 8, 7], "bold") + O(644, 328, 76, "part") + O(644, 328, 68, "fine") + faint(k.earc(644, 328, 46, 46, 0, 360)) + B([[626, 398], [644, 392], [660, 402], [644, 414]], "part");
    // the gears
    for (const g of [big, mid, crank, top]) s += gear(g.x, g.y, g.r, g.n, g.ph, "bold", g.r > 80 ? 6 : 5);
    // the moon: one eye drawn, the other yours
    const mx = 226, my = 334;
    s += O(mx, my, 134, "edge");
    s += C([[mx - 84, my - 40], [mx - 56, my - 60], [mx - 28, my - 44]], "part") + E(mx - 54, my - 18, 17, 20, "part") + dot(mx - 50, my - 14, 9) + C([[mx - 8, my - 16], [mx + 4, my + 20], [mx - 18, my + 36], [mx + 2, my + 40]], "part") + C([[mx - 70, my + 66], [mx - 36, my + 90], [mx, my + 94]], "bold");
    s += faint(k.earc(mx + 54, my - 18, 17, 20, 0, 360)) + faint([[mx, my + 94], [mx + 40, my + 88], [mx + 70, my + 64]]);
    for (const [x, y, r] of [[mx + 70, my - 80, 20], [mx - 100, my + 30, 13], [mx + 96, my + 30, 11], [mx - 10, my - 100, 9]]) s += crater(x, y, r);
    s += O(468, 650, 22, "bold") + O(468, 650, 8, "part");
    // crank shaft out to a handwheel, and the person turning it
    const wx = 640, wy = 830;
    s += RB([[crank.x, crank.y], [wx, wy]], [6, 6], "bold") + O(crank.x, crank.y, 9, "part");
    s += O(wx, wy, 46, "bold") + O(wx, wy, 36, "part");
    for (let i = 0; i < 4; i++) { const a = rad(i * 45 + 10); s += seg([[wx - 36 * Math.cos(a), wy - 36 * Math.sin(a)], [wx + 36 * Math.cos(a), wy + 36 * Math.sin(a)]], "part"); }
    s += O(wx, wy, 9, "part") + O(wx + 41, wy - 12, 9, "bold");
    // ground
    s += C([[50, 950], [200, 944], [400, 952], [600, 944], [800, 948]], "edge");
    for (let x = 300; x < 620; x += 44) s += E(x, 970, 20, 7, "fine");
    for (const [x, y] of [[80, 990], [230, 1002], [520, 996], [660, 1004], [760, 988], [300, 948], [620, 946]]) s += tuft(x, y);
    // a box for the child to stand on
    s += poly([[668, 896], [770, 896], [770, 946], [668, 946]], "bold") + seg([[668, 896], [770, 946]], "fine") + seg([[770, 896], [668, 946]], "fine");
    s += kid(726, 896, 0.95, { la: [[-34, -74], [(wx + 46 - 726) / 0.95, (wy - 12 - 896) / 0.95]], ra: [[30, -60], [30, -36]], look: -1 });
    s += fox(150, 948, 1.1, 1, 2);
    // little stars and drifting clouds
    for (const [x, y, r] of [[420, 220, 9], [480, 300, 6], [760, 230, 10], [770, 470, 7], [80, 560, 9], [190, 640, 6], [100, 760, 7], [380, 250, 5]]) s += spark(x, y, r, "small");
    s += S(cloudPts(160, 720, 82, 26, 8, 0.24), "part") + S(cloudPts(704, 590, 72, 22, 8, 0.24, 0.3), "part");
    return s;
  }
};
