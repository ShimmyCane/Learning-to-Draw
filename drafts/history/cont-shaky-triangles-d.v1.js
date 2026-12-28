module.exports = {
  rc: { cat: "K", type: 94, level: 2, title: "Tile the Floor", how: "", inspired: "Felix Continents" },
  draw(k) {
    const { WT, INK, PREV } = k, X = { soft: false };
    const S = (p, w = "part", o = {}) => k.solid(p, Object.assign({ w: WT[w] }, o));
    const L = (p, w = "part", o = {}) => k.line(p, Object.assign({ w: WT[w] }, o));
    const C = (x, y, r, w = "part", o) => S(k.circ(x, y, r), w, o);
    const E = (x, y, rx, ry, w = "part", a = 0, o) => { const c = Math.cos(a * Math.PI / 180), n = Math.sin(a * Math.PI / 180); return S(k.earc(0, 0, rx, ry, 0, 350, 36).map(([u, v]) => [x + u * c - v * n, y + u * n + v * c]), w, o); };
    const dot = (x, y, r = 3) => k.dot(x, y, r, INK);
    const D = (p, o = {}) => k.line(p, Object.assign({ w: WT.small, c: PREV, dash: "3 8" }, o));
    const P = (x, y, q = 1, flip = 1, a = 0) => { const c = Math.cos(a * Math.PI / 180), n = Math.sin(a * Math.PI / 180); return pts => pts.map(([u, v]) => { u *= q * flip; v *= q; return [x + u * c - v * n, y + u * n + v * c]; }); };
    const limb = (keys, wd, w = "bold") => S(k.ribbon(keys, wd), w);
    const eye = (x, y, r = 7, dx = 1.5, dy = 0) => C(x, y, r, "small") + dot(x + dx, y + dy, r * 0.48);
    const shut = (x, y, r) => L([[x - r, y - 1], [x - r * 0.5, y + r * 0.45], [x, y + r * 0.6], [x + r * 0.5, y + r * 0.45], [x + r, y - 1]], "part");
    const mouth = (x, y, r, w = "part") => L([[x - r, y], [x - r * 0.5, y + r * 0.4], [x, y + r * 0.55], [x + r * 0.5, y + r * 0.4], [x + r, y]], w);
    // a mitten hand with a thumb, pointing along angle a
    const hand = (x, y, a, q = 1, f = 1) => { const t = P(x, y, q, 1, a); return S(t([[-2, -7 * f], [6, -9 * f], [8, -16 * f], [13, -17 * f], [13, -9 * f], [20, -8 * f], [25, -2 * f], [23, 5 * f], [15, 8 * f], [5, 8 * f], [-2, 6 * f]]), "part"); };
    const tuft = (x, y, q = 1) => L([[x - 11 * q, y - 9 * q], [x - 6 * q, y - 4 * q], [x - 3 * q, y]], "small") + L([[x, y - 15 * q], [x + 1, y - 7 * q], [x, y]], "small") + L([[x + 11 * q, y - 10 * q], [x + 6 * q, y - 4 * q], [x + 3 * q, y]], "small");
    const cloudPts = (cx, cy, rx, ry, n = 9) => { const p = []; for (let i = 0; i < n; i++) for (let j = 0; j < 8; j++) { const a = (i + j / 8) / n * 6.2832, b = 0.84 + 0.22 * Math.sin(j / 8 * 3.1416); p.push([cx + rx * b * Math.cos(a), cy + ry * b * Math.sin(a)]); } return p; };
    const cloud = (cx, cy, rx, ry, n = 9, w = "bold") => S(cloudPts(cx, cy, rx, ry, n), w, X);
    const flower = (x, y, r = 7) => { let o = ""; for (let i = 0; i < 5; i++) { const a = i * 1.2566; o += C(x + r * Math.cos(a), y + r * Math.sin(a), r * 0.62, "small"); } return o + C(x, y, r * 0.55, "small"); };
    const leaf = (x, y, q, a) => { const t = P(x, y, q, 1, a); return S(t([[0, 0], [7, -7], [16, -8], [27, 0], [16, 8], [7, 7]]), "small") + L(t([[2, 0], [12, -1], [22, 0]]), "fine"); };
    const pine = (x, y, h, w = "part") => { const t = P(x, y, h / 100); return L(t([[0, 6], [0, -10]]), "bold", X) + S(t([[0, -100], [10, -76], [22, -66], [10, -66], [22, -46], [34, -36], [18, -38], [30, -18], [44, -8], [20, -10], [0, -8], [-20, -10], [-44, -8], [-30, -18], [-18, -38], [-34, -36], [-22, -46], [-10, -66], [-22, -66], [-10, -76]]), w); };
    // a small person: feet at (x,y), about 100*q tall; arms are lists of two points from the shoulder
    const person = (x, y, q, o = {}) => {
      const f = o.f || 1, t = P(x, y, q, f); let s = "";
      const leg = o.legs || [[[-8, -36], [-11, -20], [-12, -4]], [[8, -36], [11, -20], [12, -4]]];
      leg.forEach((l, i) => { s += limb(t(l), [7 * q, 6 * q, 4.5 * q], "part"); const e = l[l.length - 1], m = o.legs ? 1 : (i ? 1 : -1); s += S(t([[e[0] - 6 * m, e[1] - 3], [e[0] + 2 * m, e[1] - 5], [e[0] + 12 * m, e[1] - 1], [e[0] + 13 * m, e[1] + 5], [e[0] + 2 * m, e[1] + 6], [e[0] - 6 * m, e[1] + 4]]), "part"); });
      const arm = o.arms || [[[-12, -62], [-22, -50], [-24, -38]], [[12, -62], [22, -50], [24, -38]]];
      s += S(t([[-11, -68], [0, -70], [11, -68], [16, -52], [19, -34], [8, -31], [0, -32], [-8, -31], [-19, -34], [-16, -52]]), "bold");
      arm.forEach(a => { const n = a.length, e = a[n - 1], p = a[n - 2]; const [E1, E0] = t([e, p]); s += limb(t(a), [6.5 * q, 5 * q, 3.6 * q], "part") + hand(E1[0], E1[1], Math.atan2(E1[1] - E0[1], E1[0] - E0[0]) * 180 / Math.PI, q * 0.55); });
      const [hx, hy] = t([[0, -88]])[0]; s += C(hx, hy, 19 * q, "bold");
      const h = P(hx, hy, q, f);
      if (o.hair !== "none") s += S(h(o.hair === "long" ? [[-19, 6], [-22, -3], [-20, -13], [-13, -21], [-2, -25], [9, -23], [18, -16], [22, -5], [23, 6], [24, 16], [19, 18], [15, 8], [15, -3], [9, -9], [0, -8], [-8, -9], [-14, -4], [-16, 5], [-18, 15], [-23, 17]] : [[-20, -2], [-21, -9], [-17, -17], [-9, -23], [1, -25], [11, -22], [18, -15], [21, -6], [16, -6], [11, -10], [6, -13], [0, -10], [-6, -9], [-12, -10], [-17, -6]]), "part");
      s += eye(hx - 6 * q, hy + 1 * q, 4 * q, 0.8 * f) + eye(hx + 7 * q, hy + 1 * q, 4 * q, 0.8 * f) + (o.sad ? L(h([[-6, 13], [0, 9], [6, 13]]), "small") : o.o ? C(hx, hy + 11 * q, 3.5 * q, "small") : mouth(hx, hy + 8 * q, 7 * q, "small"));
      return s;
    };
    const penguin = (x, y, q, o = {}) => {
      const t = P(x, y, q); let s = "";
      s += S(t([[-18, -6], [-34, -2], [-38, 6], [-14, 6], [-8, -2]]), "part") + S(t([[18, -6], [34, -2], [38, 6], [14, 6], [8, -2]]), "part");
      s += S(t([[0, -140], [24, -132], [36, -110], [36, -88], [48, -60], [50, -32], [36, -8], [0, 0], [-36, -8], [-50, -32], [-48, -60], [-36, -88], [-36, -110], [-24, -132]]), "bold");
      s += L(t([[0, -114], [12, -124], [25, -114], [24, -96], [18, -86], [32, -60], [34, -32], [22, -15], [0, -10], [-22, -15], [-34, -32], [-32, -60], [-18, -86], [-24, -96], [-25, -114], [-12, -124], [0, -114]]), "small");
      const wl = o.wl || [[-38, -78], [-56, -58], [-62, -34]], wr = o.wr || [[38, -78], [56, -58], [62, -34]];
      s += limb(t(wl), [11 * q, 9 * q, 2 * q], "part") + limb(t(wr), [11 * q, 9 * q, 2 * q], "part");
      const e = t([[-12, -108], [12, -108]]); s += eye(e[0][0], e[0][1], 7 * q) + eye(e[1][0], e[1][1], 7 * q);
      s += S(t([[-10, -97], [0, -100], [10, -97], [5, -90], [0, -85], [-5, -90]]), "part");
      return s;
    };
    const mouse = (x, y, q, f = 1) => { const t = P(x, y, q, f); let s = L(t([[-24, -8], [-42, -4], [-52, -16], [-46, -30], [-36, -28]]), "part");
      s += S(t([[-28, -6], [-26, -24], [-8, -34], [10, -30], [20, -14], [14, -2], [-12, 0]]), "bold");
      s += C(...t([[2, -48]])[0], 11 * q) + C(...t([[2, -48]])[0], 6 * q, "fine");
      s += S(t([[-4, -34], [4, -44], [18, -42], [28, -34], [40, -26], [28, -20], [14, -18], [2, -22]]), "bold");
      s += C(...t([[18, -46]])[0], 10 * q) + C(...t([[18, -46]])[0], 5 * q, "fine") + eye(...t([[20, -33]])[0], 4 * q, 0.8 * f) + dot(...t([[40, -26]])[0], 3 * q);
      s += L(t([[32, -23], [44, -18]]), "fine", X) + L(t([[31, -21], [40, -12]]), "fine", X) + E(...t([[-8, 0]])[0], 9 * q, 4 * q, "small") + E(...t([[14, 0]])[0], 9 * q, 4 * q, "small");
      return s; };
    const sunFace = (x, y, r, rays = 12) => { let o = ""; for (let i = 0; i < rays; i++) { const t = P(x, y, 1, 1, i * 360 / rays); o += S(t([[r + 6, -r * 0.14], [r * 1.3, -r * 0.09], [r * 1.62, 3], [r * 1.3, r * 0.09], [r + 6, r * 0.14]]), "part"); } return o + C(x, y, r, "edge") + eye(x - r * 0.3, y - r * 0.12, r * 0.14) + eye(x + r * 0.3, y - r * 0.12, r * 0.14) + mouth(x, y + r * 0.22, r * 0.42) + L(k.earc(x - r * 0.55, y + r * 0.2, r * 0.13, r * 0.08, 0, 360), "fine") + L(k.earc(x + r * 0.55, y + r * 0.2, r * 0.13, r * 0.08, 0, 360), "fine"); };
    // a closed, fully rounded curve through the key points
    const blob = (p, m = 8) => { const n = p.length, o = []; for (let i = 0; i < n; i++) { const a = p[(i - 1 + n) % n], b = p[i], c = p[(i + 1) % n], d = p[(i + 2) % n]; for (let j = 0; j < m; j++) { const t = j / m, t2 = t * t, t3 = t2 * t; o.push([0, 1].map(q => 0.5 * (2 * b[q] + (c[q] - a[q]) * t + (2 * a[q] - 5 * b[q] + 4 * c[q] - d[q]) * t2 + (3 * b[q] - a[q] - 3 * c[q] + d[q]) * t3))); } } return o; };
    const B = (p, w = "part", o) => S(blob(p), w, o);
    let s = "";
    // the wall: skirting, a round window, three patterns to try
    s += S([[50, 372], [800, 372], [800, 388], [50, 388]], "bold", X) + L([[50, 392], [800, 392]], "fine", X);
    const tri = (pts, w = "part") => S(pts, w, X);
    const hexAt = (x, y, r) => [0, 1, 2, 3, 4, 5].map(i => [x + r * Math.cos(i * 1.0472), y + r * Math.sin(i * 1.0472)]);
    const frame = (x, y) => S([[x - 66, y - 62], [x + 66, y - 62], [x + 66, y + 62], [x - 66, y + 62]], "bold", X) + L([[x - 59, y - 55], [x + 59, y - 55], [x + 59, y + 55], [x - 59, y + 55]], "fine", { soft: false, close: true }) + L([[x - 26, y - 62], [x, y - 86], [x + 26, y - 62]], "small", X) + dot(x, y - 86, 3);
    // flower, star, cube
    s += frame(385, 290); { const h = hexAt(385, 290, 48); for (let i = 0; i < 6; i++) { s += tri([[385, 290], h[i], h[(i + 1) % 6]]); const m = [(h[i][0] + h[(i + 1) % 6][0]) / 2, (h[i][1] + h[(i + 1) % 6][1]) / 2]; s += L([[385, 290], [(385 + m[0]) / 2 + (h[i][0] - m[0]) * 0.35, (290 + m[1]) / 2 + (h[i][1] - m[1]) * 0.35], m], "small"); } }
    s += frame(540, 290); s += tri([[540, 240], [583, 315], [497, 315]]) + tri([[540, 340], [497, 265], [583, 265]]) + L(hexAt(540, 290, 25), "part", { soft: false, close: true });
    s += frame(695, 290); { const h = hexAt(695, 290, 48); s += tri(h, "bold") + L([h[0], [695, 290], h[2]], "bold", X) + L([[695, 290], h[4]], "bold", X);
      const lp = (p, q, u) => [p[0] + (q[0] - p[0]) * u, p[1] + (q[1] - p[1]) * u], c = [695, 290];
      for (let u = 0.2; u < 0.9; u += 0.2) s += L([lp(c, h[2], u), lp(h[0], h[1], u)], "fine", X);
      for (let u = 0.14; u < 0.95; u += 0.14) s += L([lp(c, h[4], u), lp(h[2], h[3], u)], "fine", X); }
    // the tiler, half kneeling: one knee down, one foot planted, setting a tile
    // back leg: thigh down to the knee on the floor, shin lying behind
    s += limb([[134, 318], [144, 338], [154, 355]], [15, 13, 11], "bold") + limb([[154, 357], [134, 360], [114, 357]], [10, 8, 6], "bold") + S([[116, 348], [106, 349], [98, 366], [110, 367], [118, 362]], "bold", X);
    s += S(k.smooth([[118, 322], [117, 298], [132, 276], [156, 262], [180, 264], [186, 280], [172, 298], [158, 318], [140, 334], [124, 334], [118, 322]]), "edge") + L(k.smooth([[120, 316], [138, 322], [156, 318]]), "part");
    // front leg
    s += limb([[140, 322], [168, 311], [196, 308]], [15, 13, 11], "bold") + limb([[196, 308], [196, 332], [190, 354]], [11, 9, 7], "bold") + S([[180, 350], [198, 349], [202, 357], [215, 361], [214, 367], [180, 367]], "bold", X);
    s += S([[228, 318], [282, 340], [240, 367]], "bold", X) + L([[236, 327], [271, 342], [243, 360], [236, 327]], "fine", { soft: false });
    s += limb([[166, 279], [180, 297], [204, 302], [228, 316]], [11, 9, 7, 6], "bold") + hand(228, 316, 30, 0.8);
    { const hx = 192, hy = 243; s += S(k.circ(hx, hy, 23), "bold") + S(P(hx, hy)([[-23, -8], [-18, -24], [0, -30], [16, -24], [23, -12], [34, -10], [32, -5], [6, -10], [-12, -8]]), "part") + eye(hx + 2, hy - 1, 5) + eye(hx + 16, hy - 1, 5) + S(P(hx, hy)([[0, 9], [8, 6], [13, 9], [18, 6], [26, 10], [18, 14], [13, 12], [8, 15]]), "small"); }
    for (let i = 0; i < 6; i++) { const y = 366 - i * 9, x = 75 - (i % 2) * 4; s += S([[x - 18, y], [x + 18, y], [x + 18, y - 9], [x - 18, y - 9]], "small", X); }
    // the floor: a lattice of dots for triangles
    const a = 62, hh = a * 0.866, x0 = 76, y0 = 440, at = (i, j) => [x0 + i * a + (j % 2) * a / 2, y0 + j * hh];
    for (let j = 0; j <= 10; j++) for (let i = 0; i <= (j % 2 ? 10 : 11); i++) { const [x, y] = at(i, j); s += dot(x, y, 2.3); }
    // done: a flower hexagon and three cubes
    const hexTiles = (cx, cy, kind) => { const h = [0, 1, 2, 3, 4, 5].map(i => [cx + a * Math.cos(i * 1.0472), cy + a * Math.sin(i * 1.0472)]); let o = "";
      for (let i = 0; i < 6; i++) { const p = h[i], q = h[(i + 1) % 6]; o += tri([[cx, cy], p, q], "bold"); const g = [(cx + p[0] + q[0]) / 3, (cy + p[1] + q[1]) / 3];
        if (kind === 0) o += flower(g[0], g[1], 6);
        if (kind === 1 && i % 2 === 0) for (const f of [0.3, 0.55, 0.8]) o += L([[cx + (p[0] - cx) * f, cy + (p[1] - cy) * f], [cx + (q[0] - cx) * f, cy + (q[1] - cy) * f]], "small", X);
        if (kind === 1 && i % 2 === 1) o += C(g[0], g[1], 9, "small") + dot(g[0], g[1], 2.5); }
      return o; };
    const [c1x, c1y] = at(2, 2); s += hexTiles(c1x, c1y, 0);
    s += hexTiles(c1x + a * 1.5, c1y + hh, 1);
    // one more hexagon started: two tiles down, the rest dotted
    { const [cx, cy] = at(7, 6); const h = [0, 1, 2, 3, 4, 5].map(i => [cx + a * Math.cos(i * 1.0472), cy + a * Math.sin(i * 1.0472)]); s += tri([[cx, cy], h[4], h[5]], "bold") + tri([[cx, cy], h[3], h[4]], "bold") + flower((cx + h[4][0] + h[5][0]) / 3, (cy + h[4][1] + h[5][1]) / 3, 6);
      s += D(h.concat([h[0]]), { soft: false }); for (const i of [0, 1, 2]) s += D([[cx, cy], h[i]], { soft: false }); }
    // a cat strolled in, leaving paw prints
    const paw = (x, y, ang) => { const t = P(x, y, 1, 1, ang); return E(...t([[0, 0]])[0], 7, 6, "small") + [[-8, -8], [-3, -12], [4, -12], [9, -8]].map(p => C(...t([p])[0], 2.6, "small")).join(""); };
    for (const [x, y, g] of [[762, 1000, -40], [720, 992, -70], [694, 958, -40], [652, 950, -75], [624, 916, -40]]) s += paw(x, y, g);
    { const t = P(120, 965, 1);
      s += limb(t([[-26, -10], [-52, -20], [-50, -52], [-32, -62]]), [8, 7, 6, 4], "bold");
      s += S(t([[-34, 4], [-40, -20], [-26, -46], [0, -52], [20, -40], [24, -18], [28, 4], [14, 10], [-10, 10]]), "bold") + L(t([[-12, 8], [-18, -12], [-6, -26]]), "small") + E(...t([[8, 8]])[0], 9, 6, "part") + E(...t([[24, 8]])[0], 9, 6, "part");
      s += S(t([[0, -58], [-4, -92], [16, -76], [30, -79], [48, -94], [46, -60], [44, -46], [30, -36], [12, -38], [2, -46]]), "bold") + eye(...t([[14, -60]])[0], 6) + eye(...t([[34, -60]])[0], 6) + S(t([[21, -52], [27, -52], [24, -48]]), "small") + mouth(...t([[24, -45]])[0], 6, "small");
      for (const d of [-1, 1]) for (const y of [-52, -46]) s += L(t([[24 + d * 14, y], [24 + d * 32, y - 3 + (y + 49)]]), "fine", X); }
    return s;
  }
};
