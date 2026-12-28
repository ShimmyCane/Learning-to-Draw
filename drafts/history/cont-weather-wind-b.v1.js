module.exports = {
  rc: { cat: "K", type: 94, level: 2, title: "Fly the Kite", how: "", inspired: "Felix Continents" },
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
    // the big kite: a wide empty sail for the child
    const T = [520, 200], Rr = [772, 396], Bt = [492, 690], Lf = [278, 370], X0 = [508, 385];
    s += S([T, [650, 290], Rr, [640, 540], Bt, [376, 540], Lf, [394, 276]], "edge");
    s += L([T, [506, 445], Bt], "bold") + L([Lf, [520, 380], Rr], "bold");
    s += L([[520, 222], [748, 396], [492, 664], [302, 372], [520, 222]], "fine", { soft: false, dash: "7 7" });
    for (const [x, y] of [T, Rr, Bt, Lf]) s += C(x, y, 6);
    // started: half a face in one quarter
    s += eye(430, 330, 18, 3, 1) + L([[408, 302], [428, 294], [452, 302]], "bold") + D(k.circ(585, 330, 18)) + D([[420, 450], [465, 490], [520, 500], [575, 490], [610, 450]]);
    // the tail winds down with bows
    const tail = [[492, 690], [530, 760], [610, 772], [660, 730], [712, 752], [706, 830], [640, 868], [600, 922], [640, 970], [730, 966]];
    const tp = k.smooth(tail, 12); s += L(tp, "bold");
    const bow = (i, dashed) => { const a = tp[i], b = tp[i + 1], t = P(a[0], a[1], 1, 1, Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI + 90); const w = f => t([[0, 0], [f * 12, -13], [f * 30, -15], [f * 27, 0], [f * 30, 15], [f * 12, 13], [0, 0]]); return dashed ? D(w(1)) + D(w(-1)) : S(w(1), "part") + S(w(-1), "part") + C(a[0], a[1], 6); };
    s += bow(14) + bow(34) + bow(55, true) + bow(76) + bow(96, true);
    // the string to the flyer on the hill
    s += L(k.smooth([[492, 690], [420, 760], [340, 812], [258, 832]]), "part");
    s += L(k.smooth([[52, 920], [130, 886], [220, 900], [330, 950], [440, 1000], [520, 1018]]), "edge");
    s += person(188, 898, 1.45, { legs: [[[-8, -36], [-20, -22], [-28, -2]], [[8, -36], [20, -20], [18, -2]]], arms: [[[-12, -62], [8, -48], [38, -46]], [[12, -62], [34, -58], [48, -46]]] });
    s += S([[250, 822], [268, 818], [272, 848], [254, 852]], "bold") + L([[252, 830], [270, 826]], "small") + L([[253, 838], [271, 834]], "small");
    // a dog racing after
    { const t = P(350, 935, 1, 1, 14);
      for (const l of [[[-30, -20], [-46, -2], [-60, 4]], [[-18, -18], [-22, 4], [-34, 14]], [[22, -18], [38, -2], [54, 0]], [[32, -22], [54, -14], [66, -20]]]) s += limb(t(l), [7, 5, 4], "part");
      s += B(t([[-40, -28], [-20, -40], [14, -38], [38, -32], [34, -14], [6, -10], [-28, -12]]), "bold") + limb(t([[-36, -30], [-54, -40], [-60, -58]]), [5, 4, 2], "part");
      s += B(t([[28, -40], [34, -60], [52, -66], [68, -56], [82, -50], [78, -38], [62, -34], [42, -30]]), "bold") + B(t([[38, -58], [22, -56], [18, -40], [30, -36], [40, -46]]), "part") + eye(...t([[54, -53]])[0], 5) + dot(...t([[81, -46]])[0], 4) + B(t([[64, -36], [72, -34], [72, -22], [64, -24]]), "small"); }
    // the wind, a cloud with full cheeks
    s += B([[62, 300], [70, 262], [102, 250], [116, 220], [156, 214], [184, 238], [216, 244], [228, 274], [212, 290], [228, 312], [206, 340], [170, 336], [140, 354], [106, 338], [76, 336]], "bold");
    s += shut(122, 272, 11) + shut(166, 270, 11) + L([[108, 256], [126, 252], [138, 260]], "part") + L([[154, 258], [168, 250], [182, 254]], "part") + C(196, 302, 10, "bold") + L(k.earc(102, 304, 17, 12, 0, 355), "fine") + L(k.earc(174, 310, 13, 10, 0, 355), "fine");
    for (const [y, l] of [[300, 0], [322, 14]]) s += L(k.smooth([[218, y], [244, y - 6 + l], [262 - l, y + 6 + l], [252 - l, y + 16 + l], [244 - l, y + 8 + l]]), "part");
    // a second kite to design, and a bird having a closer look
    s += D([[120, 450], [178, 525], [120, 640], [62, 525], [120, 450]], { soft: false }) + L([[120, 450], [120, 640]], "fine", X) + L(k.smooth([[120, 640], [100, 680], [134, 710], [112, 750], [130, 770]]), "small");
    { const x = 700, y = 250; s += B([[x - 26, y + 4], [x - 16, y - 16], [x + 8, y - 18], [x + 24, y - 4], [x + 18, y + 14], [x - 8, y + 18]], "bold") + B([[x - 8, y - 4], [x + 10, y - 30], [x + 34, y - 40], [x + 22, y - 16], [x + 8, y]], "part") + S([[x - 24, y - 6], [x - 40, y - 2], [x - 23, y + 4]], "part", X) + eye(x - 14, y - 4, 5, -1.5) + S([[x + 20, y + 4], [x + 44, y + 8], [x + 36, y + 16], [x + 16, y + 12]], "part") + L([[x - 2, y + 18], [x - 4, y + 28]], "small") + L([[x + 8, y + 16], [x + 9, y + 26]], "small"); }
    for (const [x, y] of [[84, 960], [160, 940], [300, 985], [70, 1005]]) s += tuft(x, y);
    s += flower(122, 975, 7) + flower(232, 990, 7);
    return s;
  }
};
