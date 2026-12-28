module.exports = {
  rc: { cat: "K", type: 94, level: 2, title: "Catch the Light", how: "", inspired: "Felix Continents" },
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
    // the cave: rock all round, a hole in the roof corner where the sun looks in
    const rock = [[262, 190 + 4], [300, 232], [372, 222], [452, 252], [540, 216], [640, 236], [720, 206], [800, 214], [800, 1018], [620, 1018], [430, 1004], [240, 1018], [50, 1018], [50, 420], [76, 396], [64, 372]];
    s += L([[262, 194], [300, 232], [372, 222], [452, 252], [540, 216], [640, 236], [720, 206], [798, 214]], "edge") + L([[58, 404], [78, 470], [56, 560], [74, 660], [52, 760], [70, 870], [52, 940], [52, 1000]], "edge");
    for (const [x, y, w, h] of [[360, 222, 30, 62], [410, 238, 22, 40], [612, 232, 26, 55], [752, 210, 24, 48]]) s += S([[x - w / 2, y], [x - w * 0.2, y + h * 0.55], [x, y + h], [x + w * 0.25, y + h * 0.5], [x + w / 2, y + 4]], "bold") + L([[x - 3, y + 6], [x - 1, y + h * 0.6]], "fine");
    // the way of the light: sun, mirror, mirror ... and a sleepy lantern flower at the end
    const Sn = [130, 278], M1 = [660, 372], M2 = [220, 545], M3 = [665, 710], M4 = [330, 872];
    const unit = (a, b) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[0] - a[0]) / l, (b[1] - a[1]) / l]; };
    const beam = (a, b, g = 0) => { const u = unit(a, b), n = [-u[1] * 7, u[0] * 7]; let o = ""; for (const d of [-1, 1]) o += L([[a[0] + u[0] * g + n[0] * d, a[1] + u[1] * g + n[1] * d], [b[0] + n[0] * d * 0.4, b[1] + n[1] * d * 0.4]], "part", X); const l = Math.hypot(b[0] - a[0], b[1] - a[1]); for (let t = g + 60; t < l - 50; t += 90) { const x = a[0] + u[0] * t, y = a[1] + u[1] * t; o += S([[x + u[0] * 11, y + u[1] * 11], [x - u[0] * 5 - u[1] * 5, y - u[1] * 5 + u[0] * 5], [x - u[0] * 5 + u[1] * 5, y - u[1] * 5 - u[0] * 5]], "small", X); } return o; };
    s += beam(Sn, M1, 100) + beam(M1, M2);
    s += D([[M2[0] + 18, M2[1] + 7], M3], {});
    s += sunFace(Sn[0], Sn[1], 48, 11);
    // a mirror on a stand: its face turns exactly half way between the two beams
    const mirror = (m, from, to, stand) => { const a = unit(m, from), b = unit(m, to), n = unit([0, 0], [a[0] + b[0], a[1] + b[1]]), t = [-n[1], n[0]]; let o = "";
      const at = (u, v) => [m[0] + t[0] * u - n[0] * v, m[1] + t[1] * u - n[1] * v]; const c = at(0, 9);
      o += limb([c, [c[0] + (stand[0] - c[0]) * 0.5 - n[0] * 8, c[1] + (stand[1] - c[1]) * 0.5], stand], [6, 5, 5], "bold") + S([[stand[0] - 30, stand[1] + 16], [stand[0] - 22, stand[1] - 2], [stand[0] + 22, stand[1] - 2], [stand[0] + 30, stand[1] + 16]], "bold");
      o += S([at(-62, 0), at(-30, -3), at(30, -3), at(62, 0), at(62, 13), at(30, 17), at(-30, 17), at(-62, 13)], "edge");
      for (const u of [-38, -8, 22]) o += L([at(u, 3), at(u + 14, 11)], "fine", X);
      return o + C(...at(0, 22), 7, "part"); };
    s += mirror(M1, Sn, M2, [735, 455]) + mirror(M2, M1, M3, [110, 612]) + mirror(M3, M2, M4, [746, 790]);
    // the shivering penguin in the dark corner, waiting for the light
    s += S([[560, 985], [580, 955], [640, 945], [712, 952], [752, 988], [700, 1000], [610, 1000]], "bold");
    s += penguin(650, 955, 0.95, { wl: [[-38, -60], [-30, -34], [8, -26]], wr: [[38, -60], [30, -38], [-8, -32]] });
    s += S([[616, 888], [630, 884], [650, 894], [670, 884], [684, 890], [680, 904], [650, 910], [620, 902]], "part") + limb([[672, 900], [692, 918], [692, 944]], [9, 8, 7], "part") + L([[688, 944], [685, 956]], "small") + L([[696, 944], [699, 956]], "small");
    for (const [x, y, f] of [[578, 850, 1], [728, 850, -1]]) s += L(P(x, y, 1, f)([[0, 0], [-8, 7], [0, 14], [-8, 21], [0, 28]]), "part", X);
    // two mice who look after the mirrors
    s += mouse(176, 638, 0.85, -1) + mouse(690, 468, 0.8, 1);
    // your mirrors: a stand with nothing on it yet, and loose mirrors to copy
    const stool = (x, y) => S([[x - 30, y + 16], [x - 22, y - 2], [x + 22, y - 2], [x + 30, y + 16]], "bold") + limb([[x, y], [x, y - 24], [x, y - 40]], [5, 5, 5], "bold");
    s += stool(330, 940) + D(k.circ(M4[0], M4[1] + 12, 52));
    // crystals and bats to discover
    const gem = (x, y, q) => { const t = P(x, y, q); return S(t([[-10, 0], [-22, -40], [-12, -56], [0, -40], [6, -70], [18, -60], [14, -36], [28, -44], [34, -30], [18, 0]]), "part", X) + L(t([[0, -40], [2, 0]]), "fine", X) + L(t([[14, -36], [8, 0]]), "fine", X); };
    s += gem(100, 1012, 1.1) + gem(482, 1002, 0.8) + gem(84, 800, 0.6);
    const bat = (x, y, q) => { const t = P(x, y, q); return S(t([[-4, 0], [-26, -18], [-58, -10], [-44, -4], [-40, 8], [-28, 2], [-20, 14], [-10, 6], [0, 18], [10, 6], [20, 14], [28, 2], [40, 8], [44, -4], [58, -10], [26, -18], [4, 0]]), "part") + C(...t([[0, 2]])[0], 12 * q) + S(t([[-10, -5], [-12, -18], [-3, -10]]), "small", X) + S(t([[10, -5], [12, -18], [3, -10]]), "small", X) + shut(x - 4 * q, y + 1, 3) + shut(x + 5 * q, y + 1, 3); };
    s += bat(505, 285, 0.9) + bat(668, 278, 0.6);
    return s;
  }
};
