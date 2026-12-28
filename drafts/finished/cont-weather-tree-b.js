module.exports = {
  rc: { cat: "K", type: 94, level: 2, title: "A Year on the Wheel", how: "", inspired: "Felix Continents" },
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
    const cx = 425, cy = 605, R = 368;
    s += C(cx, cy, R, "edge") + L(k.circ(cx, cy, R - 10), "fine");
    for (let i = 0; i < 4; i++) { const t = P(cx, cy, 1, 1, i * 90); s += L(t([[0, -52], [0, -(R - 10)]]), "bold", X); }
    // each quarter has its own tree, growing out from the middle: turn the page as you go
    const Q = i => P(cx, cy, 1, 1, i * 90 + 45);
    const tree = i => { const t = Q(i); let o = S(t([[-22, -92], [-13, -130], [-12, -170], [-48, -198], [-82, -218], [-78, -228], [-40, -214], [-12, -198], [-14, -232], [-40, -268], [-32, -274], [-6, -246], [0, -282], [10, -282], [10, -240], [34, -270], [42, -262], [15, -222], [14, -196], [44, -210], [84, -212], [84, -200], [46, -190], [13, -168], [13, -130], [24, -92], [40, -84], [-38, -84]]), "bold");
      o += L(t([[-4, -96], [-2, -130], [-5, -160]]), "fine") + L(t([[7, -104], [5, -140]]), "fine");
      return o + L(t([[-84, -78], [-44, -90], [0, -86], [44, -92], [84, -78]]), "bold"); };
    const at = (i, u, v) => Q(i)([[u, v]])[0];
    for (let i = 0; i < 4; i++) s += tree(i);
    // 1 spring: blossom started, a bird on a nest
    for (const [u, v] of [[-84, -230], [-50, -212], [-42, -282], [4, -296], [-20, -256]]) s += flower(...at(0, u, v), 8);
    for (const [u, v] of [[48, -275], [92, -208], [60, -236]]) s += D(k.circ(...at(0, u, v), 13));
    for (const [u, v] of [[-88, -90], [-58, -96], [66, -100]]) s += L([at(0, u, v + 14), at(0, u, v - 8)], "small") + flower(...at(0, u, v - 14), 6);
    // 2 summer: full leaves and fruit
    { const t = Q(1); s += B(t([[-118, -212], [-108, -258], [-68, -270], [-52, -308], [0, -318], [44, -306], [62, -274], [106, -262], [116, -222], [92, -186], [52, -196], [34, -176], [14, -192], [-14, -180], [-40, -200], [-72, -186], [-104, -190]]), "bold");
      for (const [u, v] of [[-78, -232], [-22, -282], [30, -246], [78, -222], [-30, -224]]) { const [x, y] = at(1, u, v); s += C(x, y, 12, "part") + L([[x, y - 12], [x + 4, y - 21]], "small") + leaf(x + 3, y - 18, 0.55, -20); }
      for (const [u, v] of [[-58, -260], [8, -260], [56, -270], [-92, -205], [20, -216]]) s += leaf(...at(1, u, v), 0.8, 40 * ((u + v) % 7));
      for (const [u, v] of [[-86, -96], [82, -100]]) s += tuft(...at(1, u, v)); }
    // 3 autumn: leaves letting go, a pile, a pumpkin
    for (const [u, v, a] of [[-86, -232, 20], [44, -282, -60], [86, -208, 30], [-80, -176, 80], [64, -160, 130], [-58, -130, 40], [50, -118, -20]]) s += leaf(...at(2, u, v), 1.05, a + 225);
    for (const [u, v, a] of [[-86, -92, 0], [-68, -100, -40], [-52, -90, 20], [-72, -82, 60]]) s += leaf(...at(2, u, v), 1, a + 200);
    { const [x, y] = at(2, 70, -110); s += E(x - 13, y, 15, 21, "part") + E(x + 13, y, 15, 21, "part") + E(x, y, 14, 23, "part") + L([[x, y - 23], [x + 6, y - 34]], "bold"); }
    // 4 winter: snow lying on the branches, snowflakes, the rest is yours
    for (const [u, v] of [[-70, -228], [68, -218], [-30, -276]]) s += B(Q(3)([[u - 18, v + 4], [u - 8, v - 8], [u + 6, v - 9], [u + 18, v + 2], [u + 6, v + 6], [u - 4, v + 3]]), "small");
    for (const [u, v] of [[-100, -180], [100, -170], [60, -300]]) { const [x, y] = at(3, u, v); for (let i = 0; i < 3; i++) s += L(P(x, y, 1, 1, i * 60)([[-10, 0], [10, 0]]), "small", X); }
    s += D(Q(3)([[40, -86], [44, -110], [60, -118], [76, -110], [80, -86]])) + D(k.circ(...at(3, 60, -132), 13));
    // the hub: a gear with a pointer
    s += S(k.gearPts(cx, cy, 68, 16), "bold", X) + C(cx, cy, 46, "part") + sunFace(cx, cy, 17, 8);
    s += S(P(cx, cy, 1, 1, 45)([[-7, -68], [-7, -80], [-16, -80], [0, -104], [16, -80], [7, -80], [7, -68]]), "bold", X);
    for (const [i, n] of [[0, "1"], [1, "2"], [2, "3"], [3, "4"]]) { const [x, y] = at(i, 0, -338); s += C(x, y, 17, "part") + k.text(x, y + 9, n, { size: 26, anchor: "middle", font: "gear" }); }
    // outside the wheel: a little of each season
    s += mouse(100, 1000, 0.8, 1) + leaf(156, 995, 1, -15) + penguin(752, 1010, 0.55);
    // a butterfly and a snowman in the top corners
    for (const f of [-1, 1]) s += B(P(100, 235, 1, f)([[3, -4], [18, -26], [36, -24], [34, -6], [18, 0], [32, 10], [28, 26], [12, 24], [3, 8]]), "part") + C(100 + f * 22, 222, 5, "small") + L([[100, 222], [100 + f * 6, 208], [100 + f * 13, 205]], "small");
    s += E(100, 237, 4, 18);
    s += C(752, 262, 22) + C(752, 228, 15) + dot(747, 225, 2) + dot(758, 225, 2) + S([[752, 230], [770, 234], [752, 236]], "small", X) + S([[736, 215], [768, 215], [762, 212], [762, 196], [742, 196], [742, 212]], "small", X) + dot(752, 256, 2.5) + dot(752, 270, 2.5);
    return s;
  }
};
