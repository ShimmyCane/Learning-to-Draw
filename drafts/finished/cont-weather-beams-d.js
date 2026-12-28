module.exports = {
  rc: { cat: "K", type: 94, level: 2, title: "Who Gets the Most Sun?", how: "", inspired: "Felix Continents" },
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
    const cx = 520, cy = 610, R = 205;
    // the sun at the left edge, and its rays, all the same distance apart
    s += sunFace(137, 610, 52, 12);
    for (let i = -3; i <= 3; i++) { const y = cy + i * 62, end = cx - Math.sqrt(R * R - (i * 62) * (i * 62)) - 6, st = Math.abs(i) < 2 ? 214 : 190;
      for (const d of [-5, 5]) s += L([[st, y + d], [end - 16, y + d]], "part", X);
      s += S([[end - 22, y - 12], [end, y], [end - 22, y + 12]], "part", X); }
    // the earth with curly lands, ice at both ends
    s += C(cx, cy, R, "edge");
    s += B([[438, 500], [462, 470], [500, 466], [528, 486], [560, 480], [566, 506], [540, 522], [548, 548], [520, 560], [500, 540], [476, 548], [470, 524], [446, 522]], "part");
    s += B([[560, 640], [600, 622], [648, 634], [666, 668], [640, 684], [626, 722], [600, 746], [588, 712], [564, 696], [574, 668]], "part");
    s += B([[420, 640], [448, 632], [470, 650], [492, 672], [468, 690], [466, 718], [444, 738], [436, 700], [414, 678]], "part");
    s += L(k.smooth([[434, 434], [456, 448], [484, 436], [510, 456], [538, 438], [566, 452], [606, 434]]), "part") + L(k.smooth([[434, 786], [458, 772], [486, 790], [516, 772], [544, 790], [574, 774], [606, 786]]), "part");
    s += L(k.smooth([[cx - R + 2, cy], [420, 628], [cx, 636], [620, 628], [cx + R - 2, cy]]), "small", { dash: "12 8" });
    for (const [x, y] of [[600, 560], [630, 590], [540, 600], [390, 560]]) s += L([[x, y], [x + 9, y - 6], [x + 18, y], [x + 27, y - 6]], "fine");
    // penguin on the ice at the top, under a little thermometer
    const floe = [[448, 414], [458, 398], [500, 392], [548, 394], [590, 400], [594, 414], [566, 424], [520, 418], [476, 424]];
    s += S(floe, "bold") + penguin(520, 400, 0.68);
    // lion on the equator side, lazing in the hottest place (outside the globe, right)
    s += S([[700, 640], [762, 634], [800, 640], [794, 652], [730, 656], [704, 652]], "bold");
    { const x = 744, y = 590, t = P(x, y);
      s += limb(t([[20, 34], [42, 24], [46, -4], [36, -20]]), [5, 4, 3.5, 3], "part") + S(P(...t([[34, -26]])[0])([[0, -10], [9, -2], [5, 10], [-6, 8], [-8, -2]]), "part");
      s += S(t([[-22, 46], [-26, 14], [-10, -6], [14, -2], [34, 20], [36, 46]]), "bold") + E(x - 20, y + 46, 12, 8) + E(x + 2, y + 46, 12, 8) + L(t([[14, 46], [10, 24], [28, 20]]), "small");
      s += cloud(x - 12, y - 24, 40, 40, 12, "bold") + C(x - 12, y - 22, 27, "bold") + eye(x - 22, y - 28, 6) + eye(x - 2, y - 28, 6) + S([[x - 18, y - 17], [x - 6, y - 17], [x - 12, y - 10]], "small") + mouth(x - 12, y - 8, 10, "small") + S([[x - 14, y - 3], [x - 10, y - 3], [x - 9, y + 5], [x - 13, y + 7]], "small"); }
    // fox below, on the snow at the bottom of the world (upright for him, upside down for us)
    { const t = P(520, 815, 1, 1, 180);
      s += S(t([[-72, 2], [-60, -14], [-10, -18], [44, -14], [70, -2], [52, 12], [0, 8], [-46, 14]]).map(([x, y]) => [x, y]), "bold");
      s += limb(t([[-18, -30], [-48, -26], [-62, -44], [-56, -62]]), [8, 15, 12, 2], "bold");
      s += S(t([[-24, -8], [-30, -30], [-18, -48], [4, -52], [20, -40], [24, -8], [8, -4], [-10, -4]]), "bold") + L(t([[-2, -6], [-6, -22], [6, -34]]), "small") + E(...t([[12, -6]])[0], 8, 5, "small") + E(...t([[28, -6]])[0], 8, 5, "small");
      s += S(t([[6, -52], [4, -84], [18, -70], [30, -70], [42, -86], [46, -54], [52, -44], [36, -38], [24, -28], [12, -40], [0, -46]]), "bold") + eye(...t([[16, -55]])[0], 5, -1.2) + eye(...t([[34, -55]])[0], 5, -1.2) + dot(...t([[24, -31]])[0], 5) + L(t([[16, -40], [24, -35], [32, -40]]), "small"); }
    // little words in pictures: a thermometer beside each, to fill in
    const therm = (x, y) => { let o = S([[x - 9, y], [x - 9, y - 96], [x - 6, y - 106], [x, y - 109], [x + 6, y - 106], [x + 9, y - 96], [x + 9, y], [x + 17, y + 12], [x + 14, y + 27], [x, y + 33], [x - 14, y + 27], [x - 17, y + 12]], "bold"); o += L(k.circ(x, y + 15, 8), "small") + L([[x, y + 7], [x, y - 14]], "bold", X); for (let i = 0; i < 5; i++) o += L([[x + 3, y - 30 - i * 15], [x + 9, y - 30 - i * 15]], "small", X); return o; };
    s += therm(700, 340) + therm(760, 800) + therm(350, 920);
    // things to hand out: draw them on whoever needs them
    const shades = P(150, 300); s += L(shades([[-52, -4], [-36, -8]]), "bold") + S(shades([[-36, -10], [-6, -10], [-10, 10], [-22, 15], [-34, 8]]), "bold") + S(shades([[6, -10], [36, -10], [34, 8], [22, 15], [10, 10]]), "bold") + L(shades([[-6, -6], [0, -10], [6, -6]]), "bold") + L(shades([[36, -8], [52, -4]]), "bold");
    s += S([[196, 898], [250, 886], [262, 906], [206, 920]], "bold") + S([[240, 896], [262, 892], [274, 962], [250, 966]], "bold"); for (let i = 0; i < 4; i++) s += L([[252 + i * 5.5, 965 - i], [254 + i * 6, 978 - i]], "small", X); for (const u of [0, 1, 2]) s += L([[244 + u * 3, 915 + u * 14], [264 + u * 3, 911 + u * 14]], "small", X);
    s += L(k.earc(300, 316, 56, 36, 180, 360), "bold") + L([[244, 316], [262, 308], [281, 317], [300, 308], [319, 317], [338, 308], [356, 316]], "part") + L([[300, 280], [300, 365], [292, 374], [286, 364]], "bold") + dot(300, 278, 3);
    s += D([[70, 970], [80, 940], [110, 930], [140, 940], [150, 970]], {}) + D(k.earc(110, 978, 56, 14, 0, 355), {});
    return s;
  }
};
