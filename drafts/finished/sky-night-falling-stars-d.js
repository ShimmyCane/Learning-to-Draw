// Wish Jar. Catch the falling stars, then draw what each one was wished for.
module.exports = {
  rc: { cat: "K", type: 94, level: 2, title: "Wish Jar", how: "", inspired: "Generate Clouds" },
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
    // the jar: one smooth glass outline
    const jar = sm([[268, 450], [268, 488], [240, 516], [196, 546], [170, 600], [164, 700], [166, 800], [174, 880], [200, 930], [260, 950], [380, 956], [500, 950], [560, 930], [586, 880], [594, 800], [596, 700], [590, 600], [564, 546], [520, 516], [492, 488], [492, 450]]);
    s += S(jar, "edge");
    s += E(380, 450, 130, 22, "bold") + E(380, 447, 112, 15, "part") + C([[266, 468], [320, 486], [380, 490], [440, 486], [494, 468]], "part") + C([[270, 486], [380, 504], [490, 486]], "small");
    s += C([[190, 610], [184, 700], [188, 800], [200, 870]], "part") + C([[202, 590], [206, 578], [220, 562]], "part") + C([[212, 640], [208, 710], [212, 760]], "fine") + C([[566, 640], [574, 760], [564, 870]], "fine") + C([[200, 912], [380, 932], [560, 912]], "small");
    // the string and its blank tag
    s += C([[272, 478], [380, 500], [488, 478]], "fine") + C([[488, 478], [540, 502], [600, 540], [632, 580]], "small") + S(sm([[606, 600], [632, 578], [656, 590]]).concat([[708, 700], [658, 726], [606, 600]]), "bold") + O(632, 600, 6, "small");
    // the cork, waiting on the table
    s += B([[590, 978], [632, 970], [668, 980], [662, 1010], [628, 1018], [596, 1010]], "bold") + E(629, 980, 38, 9, "part") + dot(612, 998, 1.6) + dot(646, 1004, 1.6) + dot(632, 992, 1.6);
    // table
    s += C([[50, 962], [240, 958], [430, 966], [620, 958], [800, 964]], "edge") + C([[70, 992], [200, 984], [360, 996]], "fine") + C([[420, 1004], [560, 990], [760, 1000]], "fine") + E(130, 1000, 20, 5, "fine");
    // a star with a face and a streaming tail
    const face = (x, y, r, rot, look = 1) => { const p = []; for (let i = 0; i < 5; i++) { const a = rad(-90 + i * 72 + rot), b = rad(-54 + i * 72 + rot); p.push([x + r * Math.cos(a), y + r * Math.sin(a)], [x + r * 0.93 * Math.cos(a + 0.09), y + r * 0.93 * Math.sin(a + 0.09)], [x + r * 0.55 * Math.cos(b), y + r * 0.55 * Math.sin(b)], [x + r * 0.93 * Math.cos(a + rad(72) - 0.09), y + r * 0.93 * Math.sin(a + rad(72) - 0.09)]); } let g = S(p, "bold"); if (look) g += dot(x - r * 0.16, y - r * 0.05, r * 0.07) + dot(x + r * 0.16, y - r * 0.05, r * 0.07) + C([[x - r * 0.16, y + r * 0.15], [x, y + r * 0.26], [x + r * 0.16, y + r * 0.15]], "small"); return g; };
    const tail = (p, w = 14) => { const q = sm(p, 12), m = q.length - 1, side = d => q.map((pt, i) => [pt[0] + d * w * (1 - i / m) * 0.9, pt[1]]); return C([[p[0][0] - w, p[0][1]], [p[1][0] - w * 0.5, p[1][1]], p[2]], "part") + C([[p[0][0] + w, p[0][1]], [p[1][0] + w * 0.6, p[1][1]], p[2]], "part") + faint(sm(p)); };
    // three wishes on their way in
    s += tail([[236, 300], [318, 350], [356, 420]]) + face(230, 290, 46, -20);
    s += tail([[430, 244], [412, 320], [386, 410]]) + face(432, 236, 36, 14);
    s += tail([[618, 330], [520, 360], [426, 424]]) + face(628, 326, 52, 24);
    // one already inside, and faint ones to draw
    s += face(248, 872, 50, 8) + face(350, 906, 34, -28, 0) + face(500, 884, 42, 30) + faint(k.starPts(428, 900, 30, 15), H);
    // room for wishes: a few little starts
    s += faint([[250, 700], [268, 664], [292, 700], [250, 700]]) + faint(k.earc(448, 660, 34, 34, 0, 360));
    // stars still far off
    for (const [x, y, r] of [[92, 250, 11], [160, 360, 8], [540, 214, 9], [748, 240, 12], [724, 440, 8], [84, 470, 10], [320, 214, 7]]) s += spark(x, y, r, "small");
    s += moonC(108, 300, 34, "bold", true);
    // a catcher with a net, and the fox
    s += kid(108, 958, 1.1, { ra: [[34, -82], [38, -110]], look: 1, up: 2 });
    s += RB([[140, 868], [150, 780], [138, 660]], [3.5, 3.5, 3.5], "small");
    s += B([[92, 636], [132, 646], [160, 640], [150, 690], [118, 736], [76, 752], [66, 732], [88, 692]], "part") + E(126, 636, 36, 13, "bold") + seg([[96, 648], [120, 712]], "fine") + seg([[116, 648], [142, 684]], "fine") + seg([[146, 648], [90, 724]], "fine") + seg([[154, 668], [112, 738]], "fine") + seg([[92, 696], [128, 718]], "fine");
    s += fox(690, 960, 1.05, -1, 2);
    return s;
  }
};
