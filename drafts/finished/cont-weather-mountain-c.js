module.exports = {
  rc: { cat: "K", type: 94, level: 2, title: "Two Houses, Two Weathers", how: "", inspired: "Felix Continents" },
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
    // the wet side
    const cl = (cx, cy, rx, ry) => B([[cx - rx, cy + 8], [cx - rx * 0.86, cy - ry * 0.45], [cx - rx * 0.55, cy - ry * 0.5], [cx - rx * 0.4, cy - ry], [cx, cy - ry * 1.05], [cx + rx * 0.28, cy - ry * 0.7], [cx + rx * 0.62, cy - ry * 0.8], [cx + rx * 0.8, cy - ry * 0.25], [cx + rx, cy + 4], [cx + rx * 0.8, cy + ry * 0.6], [cx + rx * 0.3, cy + ry * 0.55], [cx, cy + ry * 0.75], [cx - rx * 0.4, cy + ry * 0.55], [cx - rx * 0.8, cy + ry * 0.65]], "bold");
    // the sun over the dry side
    s += sunFace(705, 295, 48, 12);
    // one big mountain with a rounded head
    const M = [[110, 900], [176, 790], [238, 640], [296, 520], [348, 400], [392, 310], [425, 286], [462, 312], [500, 402], [552, 506], [606, 632], [668, 778], [740, 900]];
    s += S(M, "edge");
    s += L(k.smooth([[364, 372], [384, 396], [400, 372], [418, 408], [438, 378], [456, 402], [470, 368], [486, 378]]), "bold");
    s += L(k.smooth([[425, 410], [440, 470], [424, 540], [446, 620], [430, 700], [458, 790], [450, 900]]), "small", { dash: "14 10" });
    // the cloud climbs the left side, huffing, and drops all its rain there
    s += cl(208, 336, 140, 74);
    s += eye(186, 322, 9) + eye(226, 322, 9) + L([[172, 306], [196, 312]], "part") + L([[240, 306], [216, 312]], "part") + C(208, 350, 9, "part");
    for (const [x, y] of [[96, 430], [140, 448], [188, 436], [236, 452], [280, 424], [110, 500], [164, 516], [214, 506], [258, 494], [86, 570], [136, 590], [194, 580], [96, 660], [160, 648]]) s += B([[x, y], [x + 6, y + 14], [x + 2, y + 24], [x - 7, y + 22], [x - 8, y + 12]], "small");
    // wet side: woods, a stream, a house with a frog
    for (const [x, y, h] of [[258, 680, 62], [226, 750, 78], [284, 738, 58], [190, 822, 70], [332, 660, 46]]) s += pine(x, y, h);
    s += L(k.smooth([[336, 500], [316, 580], [350, 640], [318, 720], [350, 800], [300, 880], [330, 940], [300, 1016]]), "bold") + L(k.smooth([[348, 508], [332, 580], [368, 642], [336, 722], [372, 802], [326, 884], [358, 942], [334, 1016]]), "bold");
    const house = (x, y, f) => { const t = P(x, y, 1, f); let o = S(t([[-62, 0], [-62, -82], [62, -82], [62, 0]]), "bold", X) + S(t([[-82, -76], [-44, -122], [0, -148], [44, -122], [82, -76]]), "edge") + S(t([[24, -134], [24, -160], [44, -160], [44, -118]]), "part", X);
      o += S(t([[-14, 0], [-14, -40], [-9, -50], [0, -54], [9, -50], [14, -40], [14, 0]]), "part") + dot(...t([[7, -24]])[0], 3);
      for (const u of [-52, 24]) o += S(t([[u, -62], [u + 28, -62], [u + 28, -36], [u, -36]]), "part", X) + L(t([[u + 14, -62], [u + 14, -36]]), "small", X) + L(t([[u, -49], [u + 28, -49]]), "small", X);
      return o; };
    s += house(132, 935, 1);
    for (const y of [-106, -92]) s += L([[96, 935 + y], [108, 941 + y], [120, 935 + y], [132, 941 + y], [144, 935 + y], [156, 941 + y], [168, 935 + y]], "fine");
    s += L(k.smooth([[52, 940], [130, 936], [240, 956], [292, 946]]), "bold") + L(k.smooth([[364, 946], [480, 936], [600, 942], [800, 932]]), "bold");
    // a frog with an umbrella
    s += B([[226, 970], [236, 952], [262, 952], [274, 970], [268, 988], [232, 988]], "bold") + eye(238, 950, 8) + eye(262, 950, 8) + mouth(250, 968, 13, "small") + L([[232, 986], [218, 996], [236, 998]], "part", X) + L([[268, 986], [282, 996], [264, 998]], "part", X);
    s += L([[272, 972], [284, 920]], "part", X) + B([[246, 924], [258, 896], [286, 884], [314, 898], [324, 928], [304, 916], [284, 924], [266, 914]], "bold");
    // dry side: a house with a hat of sunshine, cactus, lizard, cracked earth
    s += house(668, 935, -1);
    const cactus = (x, y, q) => { const t = P(x, y, q); let o = limb(t([[-4, -50], [-30, -52], [-36, -72], [-36, -92]]), [10, 10, 9, 8], "bold") + limb(t([[4, -70], [28, -72], [34, -90], [34, -112]]), [10, 10, 9, 8], "bold"); o += S(t([[-15, 0], [-17, -60], [-15, -118], [-8, -134], [0, -138], [8, -134], [15, -118], [17, -60], [15, 0]]), "bold"); for (let v = 14; v < 130; v += 22) o += L(t([[-7, -v], [-11, -v - 5]]), "fine", X) + L(t([[7, -v - 9], [11, -v - 14]]), "fine", X); return o; };
    s += cactus(560, 868, 0.82) + cactus(766, 800, 0.62) + flower(774, 710, 8);
    { const t = P(505, 960); s += limb(t([[50, 0], [20, 4], [-6, -2], [-36, 6], [-56, -4]]), [2, 11, 10, 4, 1], "part"); s += B(t([[30, -10], [52, -14], [68, -4], [56, 6], [36, 8]]), "part") + eye(...t([[52, -7]])[0], 4);
      for (const [u, v, d] of [[28, 10, 1], [-10, 8, 1], [26, -10, -1], [-10, -12, -1]]) s += L(t([[u, v - d * 4], [u + 8, v + d * 10], [u + 18, v + d * 10]]), "part"); }
    for (const [x, y] of [[560, 1000], [640, 975], [748, 978], [475, 1005]]) s += L([[x - 22, y], [x - 6, y - 5], [x + 2, y + 8], [x + 20, y + 4]], "fine", X) + L([[x - 6, y - 5], [x - 2, y - 18]], "fine", X);
    // what grows by each house: started, the rest is yours
    for (const [x, y] of [[72, 1006], [116, 1012]]) s += S([[x - 5, y], [x - 4, y - 14], [x + 4, y - 14], [x + 5, y]], "small") + B([[x - 18, y - 13], [x - 10, y - 28], [x, y - 32], [x + 10, y - 28], [x + 18, y - 13], [x, y - 16]], "part");
    s += D([[158, 1012], [154, 992], [168, 980], [184, 992], [180, 1012]]) + D(k.circ(206, 995, 14));
    s += cactus(720, 1012, 0.36) + D([[764, 1012], [760, 970], [772, 956], [784, 970], [780, 1012]]) + D(k.earc(605, 1006, 22, 10, 0, 355));
    // someone at the top can see both
    s += person(425, 288, 0.55, { arms: [[[-12, -62], [-26, -66], [-38, -76]], [[12, -62], [22, -74], [14, -90]]] });
    s += D(k.earc(550, 222, 36, 20, 0, 355));
    return s;
  }
};
