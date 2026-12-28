// Peel It Like a Banana. Finished from the picked riff.
module.exports = {
  rc: { cat: "K", type: 94, level: 2, title: "Peel It Like a Banana", how: "", inspired: "Felix Continents" },
  draw(k) {
    const { WT, INK, PREV } = k;
    let s = "";
    const sm = (p, closed, n = 10) => { const N = p.length, out = [], g = i => closed ? p[(i + N) % N] : p[Math.max(0, Math.min(N - 1, i))];
      for (let i = 0; i < (closed ? N : N - 1); i++) { const a = g(i - 1), b = g(i), c = g(i + 1), d = g(i + 2);
        for (let j = 0; j < n; j++) { const t = j / n, t2 = t * t, t3 = t2 * t;
          out.push([0, 1].map(q => 0.5 * (2 * b[q] + (c[q] - a[q]) * t + (2 * a[q] - 5 * b[q] + 4 * c[q] - d[q]) * t2 + (3 * b[q] - a[q] - 3 * c[q] + d[q]) * t3))); } }
      if (!closed) out.push(p[N - 1]);
      return out; };
    const o_ = (w, o) => Object.assign({ w: WT[w], soft: false }, o);
    const P = (p, w = "part", o) => k.solid(p, o_(w, o));                       // straight-sided solid
    const B = (p, w = "part", o) => k.solid(sm(p, true), o_(w, o));             // curved solid
    const L = (p, w = "part", o) => k.line(p, o_(w, o));                        // straight line
    const C = (p, w = "part", o) => k.line(sm(p, false), o_(w, o));             // curved line
    const E = (x, y, rx, ry, w = "part", o) => k.solid(k.earc(x, y, rx, ry, 0, 360, rx > 100 ? 160 : 60), o_(w, o));
    const dot = (x, y, r = 3, c = INK) => k.dot(x, y, r, c);
    const faint = (p, closed) => k.line(sm(closed ? p.concat([p[0]]) : p, false), { w: WT.small, c: PREV, dash: "7 9", soft: false });
    const dots = (p, step = 17, r = 2) => k.dotted(sm(p, false), step, r);
    const at = (x, y, sc = 1, fl = 1) => p => p.map(([u, v]) => [x + u * sc * fl, y + v * sc]);
    const tube = (p, ws, w = "part", o) => { const q = sm(p, false, 14), n = q.length, A = [], Z = [];
      for (let i = 0; i < n; i++) { const a = q[Math.max(0, i - 1)], b = q[Math.min(n - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, nx = -(b[1] - a[1]) / l, ny = (b[0] - a[0]) / l;
        const t = i / (n - 1) * (ws.length - 1), j = Math.min(ws.length - 2, Math.floor(t)), h = ws[j] + (ws[j + 1] - ws[j]) * (t - j);
        A.push([q[i][0] + nx * h, q[i][1] + ny * h]); Z.push([q[i][0] - nx * h, q[i][1] - ny * h]); }
      const cap = (c, from, h) => { const out = []; for (let i = 1; i < 10; i++) { const a = from - Math.PI * i / 10; out.push([c[0] + h * Math.cos(a), c[1] + h * Math.sin(a)]); } return out; };
      const h1 = ws[ws.length - 1], h0 = ws[0], a1 = Math.atan2(A[n - 1][1] - q[n - 1][1], A[n - 1][0] - q[n - 1][0]), a0 = Math.atan2(Z[0][1] - q[0][1], Z[0][0] - q[0][0]);
      return k.solid(A.concat(cap(q[n - 1], a1, h1), Z.reverse(), cap(q[0], a0, h0)), o_(w, o)); };
    const eye = (x, y, r, dx = 0.2, dy = 0) => E(x, y, r, r * 1.1, "small") + dot(x + r * dx, y + r * dy, r * 0.55) + dot(x + r * dx + r * 0.2, y + r * dy - r * 0.2, r * 0.17, "#fff");
    const tuft = (x, y, q = 1) => C([[x - 14 * q, y - 10 * q], [x - 6 * q, y - 3 * q], [x, y]], "fine") + C([[x - 2 * q, y - 18 * q], [x, y - 8 * q], [x, y]], "fine") + C([[x + 13 * q, y - 12 * q], [x + 5 * q, y - 4 * q], [x, y]], "fine");
    const pebble = (x, y, r) => B([[x - r, y], [x - r * 0.5, y - r * 0.6], [x + r * 0.4, y - r * 0.7], [x + r, y - r * 0.1], [x + r * 0.5, y + r * 0.5], [x - r * 0.5, y + r * 0.5]], "fine");
    const curl = (x, y, r, a = 0) => { const p = []; for (let i = 0; i <= 10; i++) { const t = a + i / 10 * 4.6, q = r * (1 - i / 16); p.push([x + q * Math.cos(t), y + q * Math.sin(t)]); } return k.line(p, o_("fine")); };
    const sun = (x, y, r) => { let o = E(x, y, r, r, "bold"); for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283, l = i % 2 ? 1.5 : 1.8; o += L([[x + r * 1.22 * Math.cos(a), y + r * 1.22 * Math.sin(a)], [x + r * l * Math.cos(a), y + r * l * Math.sin(a)]], "part"); }
      o += C([[x - r * 0.45, y - r * 0.15], [x - r * 0.3, y - r * 0.3], [x - r * 0.15, y - r * 0.15]], "small") + C([[x + r * 0.15, y - r * 0.15], [x + r * 0.3, y - r * 0.3], [x + r * 0.45, y - r * 0.15]], "small") + C([[x - r * 0.4, y + r * 0.2], [x, y + r * 0.45], [x + r * 0.4, y + r * 0.2]], "small"); return o; };
    const cloud = (x, y, q) => B([[x - 60, y + 14], [x - 52, y - 8], [x - 30, y - 10], [x - 18, y - 30], [x + 12, y - 32], [x + 28, y - 14], [x + 52, y - 12], [x + 62, y + 10], [x + 30, y + 18], [x, y + 14], [x - 30, y + 19]].map(([u, v]) => [x + (u - x) * q, y + (v - y) * q]), "small");
    // a fish facing left (fl = -1 faces right)
    const fish = (x, y, q, fl = 1) => { const T = at(x, y, q, fl); let o = B(T([[30, -4], [58, -26], [55, -6], [52, 2], [60, 24], [32, 6]]), "part");
      o += B(T([[-8, -18], [8, -36], [22, -28], [18, -15]]), "small") + B(T([[-42, 2], [-30, -15], [-5, -22], [22, -15], [38, -2], [38, 5], [22, 16], [-5, 22], [-30, 17]]), "bold");
      o += C(T([[-18, -17], [-11, -3], [-12, 9], [-19, 18]]), "small") + C(T([[-41, 6], [-33, 8], [-27, 6]]), "small");
      for (const [u, v] of [[0, -6], [12, -2], [0, 8], [22, 4], [12, 10]]) o += C(T([[u - 3, v - 6], [u + 4, v], [u - 3, v + 6]]), "fine");
      o += B(T([[-6, 5], [8, 8], [12, 18], [0, 16]]), "fine") + eye(x - 28 * q * fl, y - 4 * q, 6 * q, -0.2 * fl); return o; };
    // a desert fox head with huge ears, centre of the face at x,y
    const foxHead = (x, y, q, shut) => { const T = at(x, y, q); let o = "";
      for (const f of [1, -1]) { const F = at(x, y, q, f); o += B(F([[-14, -22], [-34, -58], [-56, -82], [-62, -66], [-56, -36], [-40, -6], [-24, -12]]), "bold") + B(F([[-26, -24], [-42, -54], [-52, -66], [-51, -44], [-38, -18]]), "fine"); }
      o += B(T([[-34, -12], [-18, -29], [0, -32], [18, -29], [34, -12], [40, 6], [24, 14], [12, 26], [0, 33], [-12, 26], [-24, 14], [-40, 6]]), "edge");
      o += C(T([[-34, 6], [-16, 6], [-6, -6], [0, -14]]), "fine") + C(T([[34, 6], [16, 6], [6, -6], [0, -14]]), "fine");
      if (shut) o += C(T([[-22, -6], [-15, -1], [-8, -5]]), "part") + C(T([[22, -6], [15, -1], [8, -5]]), "part"); else o += eye(x - 15 * q, y - 6 * q, 6.5 * q) + eye(x + 15 * q, y - 6 * q, 6.5 * q);
      o += B(T([[-7, 19], [0, 17], [7, 19], [0, 27]]), "part", { fill: INK });
      o += C(T([[0, 27], [-3, 30], [-9, 29]]), "small") + C(T([[0, 27], [3, 30], [9, 29]]), "small");
      for (const f of [1, -1]) { const F = at(x, y, q, f); o += C(F([[-14, 20], [-32, 20], [-46, 16]]), "fine") + C(F([[-13, 24], [-28, 28], [-42, 29]]), "fine"); }
      return o; };
    // a child explorer standing with feet at x,y ; hands = [left, right] points relative to the feet
    const person = (x, y, q, hands = [[-44, -58], [44, -58]], hat = true) => { const T = at(x, y, q); let o = "";
      for (const f of [-1, 1]) { o += tube(T([[11 * f, -54], [14 * f, -32], [13 * f, -12]]), [9 * q, 7 * q, 6 * q], "part"); o += B(T([[13 * f - 8, -15], [13 * f + 8, -15], [13 * f + 9, -8], [13 * f + 19 * f, -4], [13 * f + 18 * f, 1], [13 * f - 7, 1]]), "bold"); }
      hands.forEach(([hx, hy], i) => { const f = i ? 1 : -1; o += tube(T([[15 * f, -93], [(15 * f + hx) / 2 + 7 * f, (-93 + hy) / 2 + 3], [hx, hy]]), [9 * q, 7 * q, 5.5 * q], "part"); o += E(x + hx * q, y + hy * q, 7.5 * q, 7.5 * q, "part"); });
      o += B(T([[-16, -100], [0, -104], [16, -100], [23, -75], [27, -48], [8, -45], [-8, -45], [-27, -48], [-23, -75]]), "bold");
      o += C(T([[-24, -64], [0, -60], [24, -64]]), "small") + dot(x, y - 82 * q, 2 * q) + dot(x, y - 72 * q, 2 * q) + C(T([[-10, -100], [0, -90], [10, -100]]), "small");
      o += B(T([[-24, -126], [-17, -147], [0, -153], [17, -147], [24, -126], [18, -108], [0, -101], [-18, -108]]), "edge");
      o += eye(x - 9 * q, y - 125 * q, 4.5 * q) + eye(x + 9 * q, y - 125 * q, 4.5 * q) + C(T([[-9, -113], [0, -108], [9, -113]]), "small") + C(T([[-2, -120], [2, -117], [-1, -115]]), "fine");
      if (hat) o += B(T([[-37, -138], [-20, -142], [-18, -160], [0, -167], [18, -160], [20, -142], [37, -138], [20, -133], [0, -136], [-20, -133]]), "bold") + C(T([[-19, -146], [0, -143], [19, -146]]), "small");
      else o += C(T([[-23, -130], [-8, -140], [4, -138], [10, -146], [23, -130]]), "part");
      return o; };
    const penguin = (x, y, q) => { const T = at(x, y, q); let o = "";
      for (const f of [-1, 1]) { const F = at(x, y, q, f); o += B(F([[8, -8], [24, -8], [38, 0], [30, 3], [24, -1], [18, 4], [7, 0]]), "part"); }
      o += B(T([[0, -128], [24, -118], [30, -94], [28, -78], [40, -48], [36, -18], [18, -4], [-18, -4], [-36, -18], [-40, -48], [-28, -78], [-30, -94], [-24, -118]]), "edge");
      o += B(T([[0, -100], [13, -112], [24, -98], [20, -78], [28, -46], [22, -18], [0, -10], [-22, -18], [-28, -46], [-20, -78], [-24, -98], [-13, -112]]), "part");
      o += eye(x - 11 * q, y - 97 * q, 6 * q) + eye(x + 11 * q, y - 97 * q, 6 * q) + B(T([[-10, -85], [0, -90], [10, -85], [0, -71]]), "bold") + L(T([[-8, -83], [8, -83]]), "fine");
      return o; };
    // a woolly or rocky outline: round bumps all along a smooth closed shape
    const bumps = (pts, len = 34, h = 9, w = "edge") => { const q = sm(pts, true, 12), acc = [0]; for (let i = 1; i <= q.length; i++) acc.push(acc[i - 1] + Math.hypot(q[i % q.length][0] - q[i - 1][0], q[i % q.length][1] - q[i - 1][1]));
      const T = acc[q.length], n = Math.round(T / len), at_ = d => { let i = 1; while (acc[i] < d && i < q.length) i++; const t = (d - acc[i - 1]) / (acc[i] - acc[i - 1] || 1), a = q[i - 1], b = q[i % q.length]; return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]; }, out = [];
      for (let j = 0; j < n; j++) { const a = at_(j * T / n), b = at_((j + 1) * T / n), l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, nx = (b[1] - a[1]) / l, ny = -(b[0] - a[0]) / l;
        for (let m = 0; m < 8; m++) { const t = m / 8, z = h * Math.pow(Math.sin(Math.PI * t), 0.7); out.push([a[0] + (b[0] - a[0]) * t + nx * z, a[1] + (b[1] - a[1]) * t + ny * z]); } }
      return k.solid(out, { w: WT[w], soft: false }); };
    const cx = 330, cy = 372, R = 165;
    // the globe with its peel coming off
    s += E(cx, cy, R, R, "edge");
    s += B([[212, 292], [252, 250], [305, 240], [330, 268], [298, 290], [318, 326], [290, 360], [256, 342], [236, 362], [196, 330]], "bold");
    s += B([[372, 262], [420, 270], [462, 316], [440, 334], [404, 322], [390, 350], [412, 388], [388, 430], [366, 396], [352, 352], [368, 320], [350, 292]], "bold");
    s += B([[230, 438], [268, 420], [300, 444], [282, 478], [250, 474]], "bold");
    s += C([[170, 385], [240, 405], [330, 412], [420, 402], [490, 385]], "small", { c: PREV });
    // the long peel: one smooth band snaking down the page
    const path = [[405, 516], [438, 548], [480, 574], [530, 585], [595, 585]];
    const turn = (x, y, a0, a1) => { for (let i = 0; i <= 8; i++) { const a = (a0 + (a1 - a0) * i / 8) * Math.PI / 180; path.push([x + 85 * Math.cos(a), y + 85 * Math.sin(a)]); } };
    turn(660, 670, -90, 90);
    for (let x = 610; x > 200; x -= 47) path.push([x, 755]);
    turn(190, 840, 270, 90);
    for (let x = 240; x <= 710; x += 47) path.push([x, 925]);
    path.push([770, 926]);
    const ws = [20]; for (let i = 0; i < 16; i++) ws.push(50); ws.push(46, 40, 28, 4);
    s += tube(path, ws, "edge");
    s += C(path, "small", { c: PREV, dash: "8 10" });
    // peel curl still attached at the start
    s += B([[380, 530], [392, 500], [428, 505], [448, 530], [420, 540]], "part");
    // on the finished stretch: land, sea, a house and a whale
    s += B([[505, 542], [540, 530], [572, 552], [556, 585], [522, 590], [500, 570]], "bold") + P([[520, 570], [520, 553], [540, 553], [540, 570]], "small") + B([[515, 554], [530, 540], [545, 554], [530, 550]], "small") + tuft(557, 570, 0.8);
    s += fish(630, 610, 0.5) + B([[696, 668], [714, 648], [744, 650], [756, 668], [774, 654], [770, 686], [750, 682], [722, 692]], "part") + eye(714, 665, 4) + C([[722, 646], [718, 632], [708, 630]], "fine") + C([[722, 646], [728, 632], [740, 632]], "fine");
    for (const [x, y] of [[596, 560], [690, 612], [592, 606]]) s += C([[x - 16, y], [x - 8, y - 6], [x, y]], "small") + C([[x, y], [x + 8, y - 6], [x + 16, y]], "small");
    s += faint([[420, 738], [462, 726], [488, 758], [460, 788], [424, 772]], true) + faint([[280, 776], [306, 732], [332, 776]]) + faint([[318, 754], [338, 738], [364, 776]]);
    // a monkey peeling, sitting beside the globe
    const mx = 660, my = 372;
    s += tube([[mx + 40, my + 70], [mx + 100, my + 70], [mx + 116, my + 20], [mx + 90, my - 4]], [10, 9, 8, 6], "bold");
    // one long arm, bent at the elbow, pulling the peel
    s += tube([[mx - 30, my + 20], [mx - 78, my + 62], [mx - 100, my + 106], [mx - 138, my + 128], [mx - 184, my + 158]], [19, 16, 15, 12, 10], "bold");
    s += B([[mx - 30, my - 10], [mx + 30, my - 10], [mx + 52, my + 40], [mx + 46, my + 86], [mx, my + 96], [mx - 46, my + 86], [mx - 48, my + 40]], "edge") + E(mx, my + 50, 25, 30, "part");
    for (const f of [-1, 1]) s += E(mx + 52 * f, my - 58, 20, 22, "bold") + E(mx + 52 * f, my - 58, 11, 13, "fine");
    // folded legs, knees out, and long-toed feet
    for (const f of [-1, 1]) { s += tube([[mx + 20 * f, my + 80], [mx + 62 * f, my + 72], [mx + 76 * f, my + 92], [mx + 52 * f, my + 116]], [20, 19, 15, 10], "bold");
      s += B([[mx + 28 * f, my + 116], [mx + 46 * f, my + 108], [mx + 68 * f, my + 116], [mx + 72 * f, my + 128], [mx + 50 * f, my + 132], [mx + 30 * f, my + 128]], "bold");
      for (const u of [40, 51, 62]) s += C([[mx + u * f, my + 131], [mx + (u + 2) * f, my + 125], [mx + (u + 1) * f, my + 120]], "fine"); }
    // the other hand resting on a knee
    s += tube([[mx + 34, my + 14], [mx + 68, my + 34], [mx + 72, my + 58], [mx + 58, my + 72]], [17, 13, 11, 9], "bold") + B([[mx + 48, my + 66], [mx + 64, my + 68], [mx + 70, my + 80], [mx + 62, my + 90], [mx + 56, my + 82], [mx + 50, my + 90], [mx + 44, my + 80]], "part");
    // fingers wrapped round the end of the peel
    s += E(mx - 188, my + 160, 16, 14, "bold"); for (let i = 0; i < 3; i++) s += E(mx - 200 + i * 9, my + 170 - i * 1, 5, 9, "part");
    s += B([[mx - 48, my - 60], [mx - 30, my - 98], [mx, my - 108], [mx + 30, my - 98], [mx + 48, my - 60], [mx + 40, my - 14], [mx, my], [mx - 40, my - 14]], "edge");
    s += B([[mx - 34, my - 70], [mx - 18, my - 82], [mx, my - 68], [mx + 18, my - 82], [mx + 34, my - 70], [mx + 30, my - 26], [mx, my - 10], [mx - 30, my - 26]], "part") + eye(mx - 15, my - 60, 7) + eye(mx + 15, my - 60, 7) + dot(mx - 5, my - 42, 2) + dot(mx + 5, my - 42, 2) + C([[mx - 18, my - 30], [mx, my - 20], [mx + 18, my - 30]], "part") + C([[mx - 6, my - 106], [mx - 2, my - 124], [mx + 12, my - 122]], "part");
    // a banana to show how it is done
    s += B([[660, 212], [700, 236], [746, 232], [772, 210], [778, 220], [756, 252], [710, 266], [672, 244]], "bold") + C([[676, 232], [710, 250], [755, 238]], "small") + C([[660, 212], [650, 205]], "edge");
    for (const [x, y, r] of [[82, 250, 12], [120, 560, 9], [545, 225, 9], [750, 750, 9], [75, 870, 10], [580, 995, 9]]) s += B(k.starPts(x, y, r, r * 0.45), "small");
    return s;
  }
};
