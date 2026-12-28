// Stars That Make a Ship. Half a ship has come out of the stars; the other half is waiting.
module.exports = {
  rc: { cat: "K", type: 94, level: 2, title: "Stars That Make a Ship", how: "", inspired: "Generate Clouds" },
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
    const cloudPts = (cx, cy, rx, ry, n = 10, puff = 0.22, ph = 0) => { const o = []; for (let i = 0; i < n; i++) { const a0 = i / n * 2 * PI + ph, a1 = (i + 1) / n * 2 * PI + ph; const p0 = [cx + rx * Math.cos(a0), cy + ry * Math.sin(a0)], p1 = [cx + rx * Math.cos(a1), cy + ry * Math.sin(a1)]; const mx = (p0[0] + p1[0]) / 2, my = (p0[1] + p1[1]) / 2, dx = p1[0] - p0[0], dy = p1[1] - p0[1], l = Math.hypot(dx, dy); const h = l * (puff * 2.2 + 0.05 * Math.sin(i * 2.3)); const nx = dy / l, ny = -dx / l; for (let j = 0; j < 12; j++) { const t = j / 12, b = Math.pow(Math.sin(PI * t), 0.75); const u = t - 0.12 * Math.sin(2 * PI * t); o.push([p0[0] + dx * u + nx * h * b, p0[1] + dy * u + ny * h * b]); } } o.push(o[0]); return o; };
    const cloud = (cx, cy, rx, ry, n = 10, w = "bold", puff = 0.22, ph = 0) => S(cloudPts(cx, cy, rx, ry, n, puff, ph), w) + A(cx - rx * 0.45, cy + ry * 0.15, rx * 0.22, ry * 0.3, 40, 170, "fine") + A(cx + rx * 0.3, cy - ry * 0.1, rx * 0.28, ry * 0.38, 200, 320, "fine") + A(cx + rx * 0.2, cy + ry * 0.45, rx * 0.25, ry * 0.25, 30, 150, "fine");
    const moonC = (x, y, r, w = "bold", face = true) => { let o = S(k.earc(x, y, r, r, 55, 305).concat(sm([[x + r * 0.574, y - r * 0.819], [x + r * 0.02, y - r * 0.45], [x - r * 0.12, y + r * 0.1], [x + r * 0.08, y + r * 0.55], [x + r * 0.574, y + r * 0.819]])), w); if (face) o += C([[x - r * 0.62, y - r * 0.2], [x - r * 0.5, y - r * 0.3], [x - r * 0.38, y - r * 0.2]], "small") + C([[x - r * 0.55, y + r * 0.35], [x - r * 0.38, y + r * 0.45], [x - r * 0.2, y + r * 0.38]], "small") + C([[x - r * 0.4, y - r * 0.12], [x - r * 0.3, y + r * 0.08], [x - r * 0.42, y + r * 0.14]], "fine"); return o; };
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
    const mx = 425;
    s += moonC(734, 278, 44, "bold", true);
    // the drawn half (right of the mast): hull, rails, sail, flag
    s += S(sm([[mx, 760], [560, 756], [660, 732], [720, 680], [768, 668]]).concat(sm([[768, 668], [752, 760], [704, 838], [620, 886], [520, 904], [mx, 906]]), [[mx, 760]]), "edge", H);
    for (const p of [[[mx, 800], [560, 798], [660, 774], [746, 724]], [[mx, 838], [550, 838], [650, 816], [726, 778]], [[mx, 874], [530, 874], [620, 856], [690, 830]]]) s += C(p, "small");
    for (const [x, y] of [[480, 800], [560, 838], [520, 874], [620, 798], [600, 874], [680, 780], [470, 838]]) s += seg([[x, y], [x - 3, y + 30]], "fine");
    for (const [x, y] of [[490, 820], [562, 818], [634, 802]]) s += O(x, y, 15, "part") + O(x, y, 9, "small");
    // rail
    for (let x = 448; x < 700; x += 30) s += seg([[x, 760 - (x > 600 ? (x - 600) * 0.2 : 0)], [x, 730 - (x > 600 ? (x - 600) * 0.3 : 0)]], "part");
    s += C([[mx, 730], [560, 728], [650, 712], [714, 670]], "bold") + C([[704, 682], [744, 640], [790, 634]], "bold");
    // mast, yard, the billowing sail
    s += poly([[mx - 8, 250], [mx + 8, 250], [mx + 9, 762], [mx - 9, 762]], "bold");
    s += S(sm([[mx + 8, 318], [540, 340], [650, 320]]).concat(sm([[650, 320], [700, 450], [690, 570], [642, 660]]), sm([[642, 660], [540, 632], [mx + 9, 646]]), [[mx + 8, 318]]), "edge", H);
    for (const p of [[[520, 338], [566, 470], [530, 636]], [[592, 332], [650, 470], [596, 644]]]) s += C(p, "small");
    s += C([[434, 332], [540, 354], [640, 336]], "fine") + C([[436, 632], [540, 618], [632, 646]], "fine");
    for (const x of [460, 490, 520, 550, 580, 610]) s += seg([[x, 394], [x + 4, 412]], "fine");
    s += RB([[mx, 318], [662, 316]], [6, 4], "part") + RB([[mx, 648], [654, 664]], [6, 4], "part");
    s += B([[mx + 6, 214], [470, 202], [510, 222], [556, 212], [544, 238], [500, 246], [470, 232], [mx + 6, 248]], "part") + O(mx, 244, 7, "part");
    s += seg([[mx + 8, 262], [790, 636]], "small");
    // crow's nest and the lookout
    s += O(394, 0 + 262, 0.1, "fine").replace(/.*/, "");
    // the star half (left): the same ship in points
    const P = [[mx, 250], [200, 320], [150, 470], [208, 620], [mx, 648], [70, 668], [130, 794], [230, 882], [mx, 906], [130, 700], [mx, 760]];
    s += seg([P[0], P[1], P[2], P[3], P[4]], "small") + seg([P[10], P[9], P[5], P[6], P[7], P[8]], "small");
    s += faint([P[0], [70, 668]]) + faint(sm([[200, 320], [250, 470], [208, 620]])) + faint(sm([[mx, 806], [300, 800], [130, 744]])) + faint(k.circ(360, 820, 15)) + faint(k.circ(290, 812, 15));
    for (const [x, y] of P.slice(1, 4).concat(P.slice(5, 8), [P[9]])) s += star(x, y, 15, "part", x % 20);
    for (const [x, y] of [[mx, 250], [mx, 648], [mx, 760], [mx, 906]]) s += star(x, y, 13, "part");
    // sea of cloud and waves
    const swell = (y, a, ph, w) => { const p = []; for (let x = 54, i = 0; x <= 796; x += 53, i++) p.push([x, y + ((i + ph) % 2 ? -a : a)]); return C(p, w); };
    s += S(sm([[50, 900], [100, 884], [160, 906], [220, 890], [290, 912], [360, 896], [425, 914], [500, 898], [570, 910], [640, 882], [720, 900], [800, 876]]).concat([[800, 1018], [50, 1018]]), "edge", H);
    s += swell(950, 9, 0, "part") + swell(990, 8, 1, "small");
    for (const [x, y] of [[120, 920], [330, 930], [560, 928], [720, 924]]) s += C([[x - 30, y + 6], [x - 6, y - 10], [x + 18, y - 8], [x + 24, y + 4], [x + 10, y + 8], [x + 6, y]], "small");
    // a serpent looking on, a fox aboard
    s += RB([[76, 1002], [70, 966], [86, 942], [78, 916], [90, 898]], [15, 13, 11, 9, 8], "bold") + B([[76, 900], [78, 870], [100, 858], [128, 866], [150, 882], [138, 898], [96, 908]], "bold") + dot(104, 877, 3.6) + C([[116, 894], [136, 890], [147, 882]], "small") + C([[82, 868], [74, 852], [86, 856], [90, 842], [100, 860]], "part");
    s += C([[50, 1004], [64, 994], [80, 1006], [96, 996], [110, 1004]], "bold");
    s += fox(678, 718, 0.62, -1, 2);
    s += kid(478, 758, 0.66, { ra: [[34, -90], [30, -124]], up: 3, look: 1 });
    for (const [x, y, q] of [[90, 240, 12], [176, 224, 7], [300, 270, 9], [90, 390, 8], [300, 404, 6], [330, 540, 10], [100, 560, 7], [250, 680, 6], [760, 410, 9], [748, 560, 7], [612, 240, 7], [780, 790, 9], [770, 214, 6]]) s += spark(x, y, q, "small");
    return s;
  }
};
