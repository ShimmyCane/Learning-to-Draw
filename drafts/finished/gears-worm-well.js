/* The Deepest Well: a crank turns a worm, the worm turns a big wheel, the wheel winds the bucket up.
   The child adds the last wheel teeth, the rest of the worm's thread, the dial gear and what lives below. */
module.exports = {
  rc: { cat: "K", type: 99, level: 2, title: "The Deepest Well", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const { WT, INK, PREV } = k;
    let s = "";
    const H = { soft: false };
    const S = (p, w = WT.part, o = {}) => k.solid(p, Object.assign({ w }, o));
    const L = (p, w = WT.small, o = {}) => k.line(p, Object.assign({ w }, o));
    const C = (x, y, r, w = WT.small) => S(k.circ(x, y, r, 36), w);
    const G = (p, w = WT.fine, o = {}) => L(p, w, Object.assign({ c: PREV }, o));
    const R = (x0, y0, x1, y1, w = WT.part) => S([[x0, y0], [x1, y0], [x1, y1], [x0, y1]], w, H);
    const P = (cx, cy, r, a) => [cx + r * Math.cos(a * Math.PI / 180), cy + r * Math.sin(a * Math.PI / 180)];
    const axle = (x, y, r = 9) => C(x, y, r, WT.part) + k.dot(x, y, 3, INK);
    // a true gear: N teeth, module m (meshing gears touch at radius m*N/2), one tooth centred at angle a
    const gearPath = (cx, cy, N, m, a, from = 0, to = N) => {
      const rp = m * N / 2, p = 360 / N, o = [];
      for (let i = from; i < to; i++) for (const [u, r] of [[-0.34, rp - 1.2 * m], [-0.23, rp], [-0.13, rp + m], [0.13, rp + m], [0.23, rp], [0.34, rp - 1.2 * m]]) o.push(P(cx, cy, r, a + (i + u) * p));
      return o;
    };
    // the angle for gear B so that it meshes with gear A (B lies in direction th from A)
    const mesh = (aA, NA, th, NB) => { const f = (((aA - th) / (360 / NA)) % 1 + 1) % 1; return th + 180 - (360 / NB) * (f + 0.5); };
    const gear = (cx, cy, N, m, a, w = WT.bold, spokes = 5) => {
      const rp = m * N / 2; let o = S(gearPath(cx, cy, N, m, a), w, H);
      if (rp >= 55) { o += C(cx, cy, rp - 2.6 * m, WT.small); for (let i = 0; i < spokes; i++) o += C(...P(cx, cy, (rp - 2.6 * m) * 0.57, a + i * 360 / spokes), (rp - 2.6 * m) * 0.2, WT.small); }
      else o += C(cx, cy, rp * 0.55, WT.fine);
      return o + C(cx, cy, Math.min(16, rp * 0.34), WT.part) + axle(cx, cy, 7);
    };
    // where the child's gear goes: dotted tips and a centre cross
    const ghost = (cx, cy, N, m) => k.dotted(k.circ(cx, cy, m * N / 2 + m * 0.5, 60), 13, 2.6) + C(cx, cy, 8, WT.part) + G([[cx - 20, cy], [cx + 20, cy]], WT.small, H) + G([[cx, cy - 20], [cx, cy + 20]], WT.small, H);
    const bricks = (x0, y0, x1, y1, bw = 40, bh = 22) => { let o = R(x0, y0, x1, y1, WT.bold); for (let y = y0, j = 0; y < y1 - 2; y += bh, j++) { if (j) o += L([[x0, y], [x1, y]], WT.fine, H); for (let x = x0 + (j % 2 ? bw / 2 : bw); x < x1 - 4; x += bw) o += L([[x, y], [x, Math.min(y1, y + bh)]], WT.fine, H); } return o; };
    const rope = pts => L(pts, 5.5, H) + L(pts, 2, Object.assign({ c: "#fff" }, H));
    // a mouse gatekeeper; (x, y) = between the feet, g = facing (1 right), hand = where the paw reaches
    const mouse = (x, y, g, hand) => {
      const X = d => x + g * d, Q = a => a.map(([dx, dy]) => [X(dx), y + dy]);
      let o = S(k.ribbon(Q([[-18, -14], [-40, -6], [-48, -24], [-40, -42]]), [5, 4, 3, 1]), WT.part);
      o += S(k.earc(X(-10), y - 6, 13, 6, 0, 360), WT.part) + S(k.earc(X(14), y - 6, 13, 6, 0, 360), WT.part);
      o += S(Q([[-10, -68], [10, -68], [22, -36], [20, -12], [0, -6], [-22, -14], [-22, -40]]), WT.bold) + L(Q([[-20, -34], [20, -34]]), WT.small) + C(X(0), y - 34, 4, WT.fine);
      o += C(X(-16), y - 108, 15, WT.bold) + C(X(-16), y - 108, 8, WT.fine);
      o += S(Q([[-18, -92], [-6, -106], [12, -102], [26, -90], [38, -82], [24, -72], [6, -66], [-12, -72]]), WT.bold);
      o += k.dot(X(12), y - 90, 3.5, INK) + C(X(37), y - 82, 3.5, WT.small) + L(Q([[24, -78], [44, -70]]), WT.fine) + L(Q([[22, -76], [36, -62]]), WT.fine) + L(Q([[20, -72], [30, -72]]), WT.fine);
      o += S(Q([[-10, -108], [-2, -122], [12, -118], [18, -100], [2, -106]]), WT.part) + L(Q([[4, -120], [2, -132], [-12, -134]]), WT.part);
      if (hand) o += S(k.ribbon([[X(6), y - 56], [(X(6) + hand[0]) / 2, (y - 46 + hand[1]) / 2], hand], [9, 7, 6]), WT.part) + C(hand[0], hand[1], 7, WT.part);
      return o;
    };

    const m = 11, N = 22, cx = 300, cy = 440, rp = m * N / 2, pitch = Math.PI * m, GY = 578;
    // ---- sky, sun, a little house ----
    s += C(108, 250, 28, WT.part); for (let a = 0; a < 360; a += 45) s += L([P(108, 250, 36, a), P(108, 250, 50, a)], WT.small, H);
    s += S([[660, 262], [676, 244], [698, 250], [720, 232], [748, 248], [770, 246], [784, 262], [720, 268]], WT.small);
    // ---- the earth, cut open ----
    s += L([[50, GY], [262, GY]], WT.edge, H) + L([[448, GY], [800, GY]], WT.edge, H);
    for (let x = 58; x < 800; x += 27) if (x < 250 || x > 460) s += L([[x, GY], [x + 3, GY - 12]], WT.fine, H) + L([[x + 6, GY], [x + 13, GY - 9]], WT.fine, H);
    for (const y of [700, 850]) for (const [a, b] of [[50, 250], [460, 800]]) s += G([[a, y], [a + 50, y - 10], [a + 100, y + 6], [a + 150, y - 6], ...(b - a > 250 ? [[a + 200, y + 5], [a + 250, y - 7], [a + 300, y + 3]] : []), [b, y]], WT.small);
    // ---- the well shaft, stone lined, with water ----
    s += bricks(262, GY, 288, 1020, 26, 24) + bricks(422, GY, 448, 1020, 26, 24);
    for (const y of [955, 980, 1004]) s += L([[290, y], [312, y - 6], [334, y], [356, y - 6], [378, y], [400, y - 6], [420, y]], WT.small);
    s += S([[382, 946], [392, 932], [408, 932], [418, 946], [408, 954], [390, 954]], WT.part) + C(392, 930, 5) + C(408, 930, 5) + k.dot(392, 930, 2, INK) + k.dot(408, 930, 2, INK) + L([[390, 944], [400, 948], [410, 944]], WT.fine);
    // ---- posts and frame ----
    for (const x of [200, 476]) s += R(x - 11, 290, x + 11, GY, WT.bold) + L([[x - 3, 300], [x - 3, GY - 8]], WT.fine, H);
    s += S([[200, 560], [cx, cy], [414, 560], [396, 570], [cx, cy + 34], [214, 570]], WT.part, H);

    // ---- the big worm wheel (the last quarter is the child's) ----
    const a0 = 270;
    const wp = gearPath(cx, cy, N, m, a0, -10, 7);   // 17 teeth of 22
    const p = 360 / N, start = a0 - 10.34 * p, end = a0 + 6.34 * p;
    s += L(wp, WT.bold, H);
    s += k.dotted(k.earc(cx, cy, rp + m * 0.4, rp + m * 0.4, end + 3, start + 357), 12, 2.6);
    s += G(k.earc(cx, cy, rp - 1.2 * m, rp - 1.2 * m, end, start + 360), WT.small, H);
    s += C(cx, cy, 90, WT.part);
    // the rope drum in front of the wheel
    s += C(cx, cy, 55, WT.bold) + C(cx, cy, 47, WT.fine);
    for (const r of [40, 33, 26]) s += L(k.earc(cx, cy, r, r, 0, 360), WT.small);
    for (let a = 45; a < 360; a += 90) s += C(...P(cx, cy, 72, a), 9, WT.small);
    s += axle(cx, cy, 14);
    // rope and bucket
    s += rope([[cx + 55, cy], [cx + 55, 746]]);
    s += L(k.earc(355, 786, 36, 40, 180, 360), WT.part) + C(355, 747, 6, WT.part);
    s += S([[317, 786], [393, 786], [383, 862], [327, 862]], WT.edge, H) + S(k.earc(355, 786, 38, 9, 0, 360), WT.part);
    for (const y of [806, 842]) s += L([[320 + (y - 786) * 0.13, y], [390 - (y - 786) * 0.13, y]], WT.part, H);
    for (const x of [340, 355, 370]) s += L([[x, 796], [355 + (x - 355) * 0.86, 860]], WT.fine, H);
    for (const [x, y] of [[372, 880], [364, 902], [381, 918]]) s += S([[x, y - 8], [x + 5, y + 3], [x, y + 7], [x - 5, y + 3]], WT.small);

    // ---- the worm: a screw lying on the wheel ----
    const wy = cy - rp - 34, tipR = 34 + m, root = 34 - 1.2 * m;
    s += R(150, wy - 9, 560, wy + 9, WT.part);
    for (const x of [200, 476]) s += R(x - 17, wy - 28, x + 17, wy + 28, WT.bold) + C(x, wy - 18, 3, WT.fine) + C(x, wy + 18, 3, WT.fine);
    const x0 = 222, x1 = 456, split = 372;
    s += R(x0, wy - root, x1, wy + root, WT.part);
    // each turn of the thread is one slanted band; its lower edge is what pushes the wheel
    for (let i = -4; i < 6; i++) {
      const x = cx + pitch / 2 + i * pitch, t = x - pitch / 2, u = 0.17 * pitch, v = 0.09 * pitch;
      const band = [[t - u, wy - root], [t - v, wy - tipR], [t + v, wy - tipR], [t + u, wy - root], [x + u, wy + root], [x + v, wy + tipR], [x - v, wy + tipR], [x - u, wy + root]];
      if (t - u < x0 || x + u > x1) continue;
      s += x < split ? S(band, WT.bold, H) : k.dotted([band[1], band[6]], 10, 2.4);
    }
    // crank
    s += S(k.ribbon([[560, wy], [572, wy + 30], [582, wy + 62]], [9, 8, 8]), WT.bold) + axle(560, wy, 11) + R(580, wy + 54, 622, wy + 70, WT.bold);
    s += G(k.earc(560, wy, 82, 82, -40, 30), WT.small) + G([P(560, wy, 82, 16), P(560, wy, 82, 30), P(560, wy, 94, 24)], WT.small, H);
    // ---- the mouse on a stool ----
    s += R(636, 478, 716, 492, WT.bold) + L([[646, 492], [638, GY]], WT.part, H) + L([[706, 492], [714, GY]], WT.part, H);
    s += mouse(676, 478, -1, [610, wy + 62]);

    // ---- the dial gear: the child's ----
    const th = 180, d = m * (N + 8) / 2, q = P(cx, cy, d, th);
    s += ghost(q[0], q[1], 8, m);
    s += C(96, 340, 38, WT.bold) + C(96, 340, 30, WT.fine); for (let a = 150; a <= 390; a += 30) s += L([P(96, 340, 30, a), P(96, 340, 23, a)], WT.small, H);
    s += C(96, 340, 5, WT.part) + G([[100, 382], [q[0] - 6, q[1] - 14]], WT.small, H);

    // ---- underground finds, with room to add more ----
    // an ammonite
    const sp = []; for (let a = 0; a <= 900; a += 20) sp.push(P(130, 778, 4 + a * 0.05, a)); s += C(130, 778, 49, WT.part) + L(sp, WT.part);
    for (let a = 0; a < 360; a += 30) s += L([P(130, 778, 36, a), P(130, 778, 49, a + 8)], WT.fine);
    // a fish skeleton
    s += L([[90, 930], [190, 930]], WT.part, H); for (let x = 112; x < 175; x += 16) s += L([[x + 6, 910], [x, 930], [x + 6, 950]], WT.small);
    s += S([[90, 930], [72, 914], [62, 930], [72, 946]], WT.part) + k.dot(75, 927, 3, INK) + L([[190, 930], [212, 912], [206, 930], [212, 948], [190, 930]], WT.part);
    // a mole in its burrow, digging with a little gear
    s += L([[800, 640], [700, 646], [640, 668], [566, 660], [510, 690], [496, 740], [520, 778], [600, 788], [690, 770], [800, 766]], WT.bold);
    s += S([[590, 780], [592, 730], [620, 704], [656, 710], [690, 732], [720, 744], [694, 762], [676, 784]], WT.bold) + C(722, 744, 6, WT.small) + k.dot(682, 728, 2.5, INK) + L([[706, 748], [736, 760]], WT.fine) + L([[702, 752], [724, 770]], WT.fine);
    s += S([[650, 764], [682, 758], [692, 768], [680, 770], [690, 778], [672, 778], [650, 780]], WT.part);
    s += gear(540, 748, 8, 8, 10);
    // an empty cave: draw who lives here
    s += S([[486, 900], [520, 852], [596, 838], [690, 846], [762, 876], [782, 940], [748, 994], [650, 1006], [544, 996], [494, 956]], WT.part);
    for (const x of [600, 636]) s += C(x, 926, 13, WT.part) + k.dot(x + 3, 928, 5, INK);
    return s;
  }
};
