// The Cloud Factory. Gears turn, bellows puff, and somebody decides what shape a cloud should be.
module.exports = {
  rc: { cat: "K", type: 94, level: 2, title: "The Cloud Factory", how: "", inspired: "Generate Clouds" },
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
    const gdot = (p, gap = 14, r = 1.6) => k.dotted(p, gap, r);
    const faint = (p, o = {}) => k.line(p, Object.assign({ w: WT.small, c: PREV, dash: "2 8" }, o));
    const star = (x, y, r = 10, w = "small", rot = 0) => { const p = k.starPts(0, 0, r, r * 0.46), c = Math.cos(rad(rot)), n = Math.sin(rad(rot)); return poly(p.map(([u, v]) => [x + u * c - v * n, y + u * n + v * c]), w); };
    const cloudPts = (cx, cy, rx, ry, n = 10, puff = 0.22, ph = 0) => { const o = []; for (let i = 0; i < n; i++) { const a0 = i / n * 2 * PI + ph, a1 = (i + 1) / n * 2 * PI + ph; const p0 = [cx + rx * Math.cos(a0), cy + ry * Math.sin(a0)], p1 = [cx + rx * Math.cos(a1), cy + ry * Math.sin(a1)]; const mx = (p0[0] + p1[0]) / 2, my = (p0[1] + p1[1]) / 2, dx = p1[0] - p0[0], dy = p1[1] - p0[1], l = Math.hypot(dx, dy); const h = l * (puff * 2.2 + 0.05 * Math.sin(i * 2.3)); const nx = dy / l, ny = -dx / l; for (let j = 0; j < 12; j++) { const t = j / 12, b = Math.pow(Math.sin(PI * t), 0.75); const u = t - 0.12 * Math.sin(2 * PI * t); o.push([p0[0] + dx * u + nx * h * b, p0[1] + dy * u + ny * h * b]); } } o.push(o[0]); return o; };
    const cloud = (cx, cy, rx, ry, n = 10, w = "bold", puff = 0.22, ph = 0) => S(cloudPts(cx, cy, rx, ry, n, puff, ph), w) + A(cx - rx * 0.45, cy + ry * 0.15, rx * 0.22, ry * 0.3, 40, 170, "fine") + A(cx + rx * 0.3, cy - ry * 0.1, rx * 0.28, ry * 0.38, 200, 320, "fine") + A(cx + rx * 0.2, cy + ry * 0.45, rx * 0.25, ry * 0.25, 30, 150, "fine");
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
    // chimneys (curved, banded)
    const chimney = (x, y, w, h) => { let g = S(sm([[x - w * 0.62, y], [x - w * 0.46, y - h * 0.5], [x - w * 0.4, y - h]]).concat(sm([[x + w * 0.4, y - h], [x + w * 0.46, y - h * 0.5], [x + w * 0.62, y]])), "edge", H); g += B([[x - w * 0.56, y - h - 4], [x, y - h - 10], [x + w * 0.56, y - h - 4], [x + w * 0.5, y - h + 10], [x, y - h + 6], [x - w * 0.5, y - h + 10]], "bold"); for (let j = 1; j < 9; j++) { const yy = y - j * h / 9, hw = w * (0.56 - 0.15 * j / 9); g += C([[x - hw, yy - 3], [x, yy + 2], [x + hw, yy - 3]], "fine"); for (let i = 0; i < 3; i++) g += seg([[x - hw * 0.66 + i * hw * 0.66 + (j % 2) * hw * 0.3 - hw * 0.15, yy], [x - hw * 0.66 + i * hw * 0.66 + (j % 2) * hw * 0.3 - hw * 0.15, yy + h / 9]], "fine"); } return g; };
    s += chimney(258, 660, 92, 190) + chimney(548, 660, 70, 150);
    // clouds made: a plain one, a fish one, and the next one still to shape
    s += O(266, 444, 13, "part") + O(284, 420, 20, "part") + cloud(206, 350, 126, 70, 9, "bold") + E(160, 330, 9, 11, "small") + dot(162, 333, 5) + E(214, 330, 9, 11, "small") + dot(216, 333, 5) + C([[170, 358], [188, 370], [208, 358]], "part");
    s += O(552, 484, 10, "part") + O(560, 462, 15, "part") + S(cloudPts(512, 408, 72, 34, 8, 0.22), "bold") + S(cloudPts(598, 410, 26, 34, 5, 0.3, 0.4), "bold") + dot(476, 400, 4) + C([[450, 420], [470, 428], [488, 420]], "small");
    s += faint(cloudPts(650, 300, 118, 58, 9, 0.2), { dash: "3 10" }) + gdot([[600, 296], [626, 284]], 12);
    // the factory: curved roof, brick front, round window on the works
    s += S(sm([[120, 700], [170, 654], [260, 636], [340, 660], [380, 696]]).concat(sm([[380, 696], [430, 650], [520, 636], [610, 656], [668, 702]])), "edge");
    s += C([[150, 694], [200, 664], [260, 652], [320, 668], [356, 694]], "small") + C([[400, 692], [448, 664], [520, 652], [592, 668], [640, 696]], "small");
    s += poly([[132, 696], [656, 696], [656, 966], [132, 966]], "edge");
    for (let j = 0; j < 12; j++) for (let x = 140 + (j % 2) * 20; x < 630; x += 40) if (!(x > 175 && x < 470 && j > 0 && j < 11) && (x * 7 + j * 13) % 3 === 0) s += poly([[x, 706 + j * 21], [x + 26, 706 + j * 21], [x + 26, 716 + j * 21], [x, 716 + j * 21]], "fine");
    // window on the gears
    s += S(sm([[176, 950], [172, 800], [190, 750], [240, 722], [322, 712], [404, 722], [452, 750], [470, 800], [466, 950]]), "bold");
    s += gear(262, 826, 62, 18, 0) + gear(262 + 93.5, 826 + 30, 36, 10, 0.14) + gear(385, 804, 24, 8, 0.45);
    s += seg([[262, 826], [222, 894]], "bold") + O(222, 894, 10, "bold") + seg([[184, 950], [458, 950]], "part");
    // door and a worker's bellows
    s += S(sm([[512, 966], [508, 850], [530, 808], [570, 794], [610, 808], [632, 850], [628, 966]]), "bold") + C([[570, 796], [568, 880], [570, 964]], "part") + dot(556, 888, 3.5) + dot(584, 888, 3.5) + O(540, 844, 14, "part") + O(600, 844, 14, "part");
    // pipe to a funnel
    s += RB([[656, 760], [700, 754], [722, 778], [724, 820]], [13, 13, 13, 13], "bold") + B([[690, 820], [724, 812], [760, 820], [748, 842], [734, 858], [712, 858], [700, 842]], "bold") + O(682, 756, 4, "fine");
    s += gdot([[724, 866], [724, 884]], 8);
    // ground
    s += seg([[50, 966], [800, 966]], "edge") + C([[70, 996], [240, 988], [400, 1000]], "fine") + C([[470, 1002], [640, 990], [780, 998]], "fine");
    // the stoker and the fox foreman
    s += kid(104, 966, 0.95, { ra: [[34, -64], [46, -84]], look: 1 });
    s += RB([[132, 908], [156, 836], [164, 806]], [3.5, 3.5, 3.5], "small") + B([[152, 810], [160, 778], [180, 766], [188, 790], [174, 814]], "part");
    s += fox(728, 966, 0.82, -1, 1);
    // cloud moulds on a shelf rail to choose from
    s += star(690, 990, 17, "part") + B([[334, 994], [346, 978], [360, 988], [374, 978], [386, 994], [360, 1014]], "part") + B([[434, 996], [458, 982], [484, 994], [502, 984], [498, 996], [504, 1010], [484, 1000], [458, 1012]], "part") + dot(444, 993, 2.4);
    return s;
  }
};
