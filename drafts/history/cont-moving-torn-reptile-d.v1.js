// Dig Up the Rest. Finished from the picked riff.
module.exports = {
  rc: { cat: "K", type: 94, level: 2, title: "Dig Up the Rest", how: "", inspired: "Felix Continents" },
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
      o += B(T([[-16, -100], [0, -104], [16, -100], [23, -75], [27, -48], [8, -45], [-8, -45], [-27, -48], [-23, -75]]), "bold");
      o += C(T([[-24, -64], [0, -60], [24, -64]]), "small") + dot(x, y - 82 * q, 2 * q) + dot(x, y - 72 * q, 2 * q) + C(T([[-10, -100], [0, -90], [10, -100]]), "small");
      hands.forEach(([hx, hy], i) => { const f = i ? 1 : -1; o += tube(T([[15 * f, -93], [(15 * f + hx) / 2 + 7 * f, (-93 + hy) / 2 + 3], [hx, hy]]), [9 * q, 7 * q, 5.5 * q], "part"); o += E(x + hx * q, y + hy * q, 7.5 * q, 7.5 * q, "part"); });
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
    s += sun(505, 262, 30) + cloud(340, 232, 0.8) + cloud(716, 244, 0.7);
    const ground = [[52, 432], [200, 424], [330, 436], [470, 428], [620, 438], [798, 426]];
    // tent and spoil heap
    s += C([[52, 396], [150, 362], [260, 385], [330, 372], [420, 400]], "small", { c: PREV });
    s += B([[560, 428], [590, 370], [640, 316], [652, 308], [668, 318], [712, 372], [748, 428], [654, 434]], "edge") + B([[624, 430], [642, 372], [652, 344], [664, 374], [682, 430], [654, 434]], "bold") + L([[652, 308], [652, 284]], "part") + B([[652, 284], [676, 280], [696, 292], [672, 298], [652, 300]], "part");
    s += C([[566, 410], [540, 428]], "small") + C([[742, 410], [774, 428]], "small");
    s += B([[262, 430], [290, 402], [325, 388], [356, 400], [388, 430], [330, 436]], "bold"); for (const [x, y, r] of [[295, 418, 8], [325, 404, 10], [352, 420, 7], [372, 426, 5]]) s += pebble(x, y, r);
    s += C(ground, "edge");
    for (const [x, y] of [[68, 430], [230, 426], [500, 428], [780, 428]]) s += tuft(x, y);
    // the digger with shovel and a brush
    s += person(150, 430, 1.05, [[-48, -62], [46, -86]]);
    s += L([[200, 325], [222, 428]], "bold") + L([[188, 328], [212, 320]], "bold") + B([[208, 420], [232, 415], [240, 440], [230, 456], [214, 442]], "bold");
    s += B([[88, 358], [106, 362], [104, 376], [86, 372]], "small") + C([[88, 372], [80, 386]], "fine") + C([[94, 374], [90, 390]], "fine") + C([[101, 375], [101, 389]], "fine");
    // rock layers
    for (const [y, a] of [[500, 8], [842, -10], [925, 9]]) s += C([[52, y], [200, y + a], [330, y - a], [480, y + a], [640, y - a], [798, y + a / 2]], "fine", { c: PREV });
    // trench edge
    s += C([[78, 432], [70, 520], [90, 560], [66, 620]], "part") + C([[520, 432], [540, 480], [590, 505], [640, 520]], "part");
    // bones: a long-jawed reptile, front half uncovered
    const bone = (p, ws) => tube(p, ws, "bold") ;
    // spine
    const spine = [[292, 640], [335, 622], [380, 622], [424, 636], [466, 656], [506, 670]];
    // ribs
    for (const [x, y, len, lean] of [[352, 628, 100, -26], [382, 630, 122, -20], [412, 640, 126, -14], [442, 652, 112, -8], [470, 664, 86, -4]]) s += tube([[x, y], [x + 14, y + len * 0.36], [x + 8 + lean * 0.4, y + len * 0.72], [x + lean, y + len]], [6.5, 6, 4.5, 2], "part");
    const sp = sm(spine, false, 20);
    for (let i = 4; i < sp.length; i += 13) { const [x, y] = sp[i]; s += B([[x - 4, y - 8], [x - 7, y - 26], [x + 4, y - 28], [x + 8, y - 8]], "part") + B([[x - 14, y - 8], [x - 4, y - 13], [x + 10, y - 10], [x + 14, y + 3], [x + 8, y + 13], [x - 8, y + 12], [x - 14, y + 4]], "bold") + E(x, y + 1, 3, 3, "fine"); }
    // neck
    for (const [x, y, r] of [[274, 650, 13], [255, 657, 13]]) s += B([[x - r, y - r * 0.6], [x, y - r], [x + r, y - r * 0.5], [x + r * 0.8, y + r * 0.8], [x - r * 0.8, y + r * 0.8]], "bold") + B([[x - 3, y - r], [x, y - r - 13], [x + 7, y - r - 12], [x + 5, y - r]], "small");
    // front legs: shoulder, two arm bones, a paddle of toes
    s += B([[345, 660], [370, 648], [392, 664], [372, 688], [348, 684]], "part");
    s += bone([[358, 676], [336, 718], [318, 744]], [11, 6, 10]) + bone([[316, 750], [296, 778], [268, 792]], [8, 5, 6]) + bone([[324, 756], [312, 790], [292, 812]], [7, 4, 6]);
    for (const [ex, ey] of [[214, 790], [222, 812], [240, 828], [264, 834], [290, 838]]) { const sx = 274, sy = 800; s += E((sx * 2 + ex) / 3, (sy * 2 + ey) / 3, 6, 6, "small") + bone([[(sx + ex) / 2, (sy + ey) / 2], [ex, ey]], [4.5, 3]); }
    // skull with long jaws full of needle teeth
    s += B([[62, 700], [96, 678], [140, 660], [170, 628], [210, 614], [246, 628], [254, 660], [238, 684], [204, 690], [150, 690], [104, 700], [70, 710]], "edge");
    for (let x = 76; x < 196; x += 13) { const y = x < 104 ? 708 - (x - 70) * 0.28 : x < 150 ? 700 - (x - 104) * 0.2 : 690; s += B([[x, y - 2], [x + 8, y - 3], [x + 4, y + 17]], "small"); }
    s += B([[70, 732], [110, 728], [160, 718], [214, 712], [246, 684], [252, 700], [234, 732], [180, 740], [114, 744], [74, 744]], "edge");
    for (let x = 80; x < 196; x += 13) { const y = x < 160 ? 728 - (x - 80) * 0.13 : 718 - (x - 160) * 0.1; s += B([[x, y + 2], [x + 4, y - 15], [x + 8, y + 1]], "small"); }
    s += E(208, 645, 17, 16, "bold") + E(208, 645, 9, 8, "small") + E(236, 672, 8, 10, "part") + E(92, 692, 5, 3, "small") + C([[150, 672], [172, 668], [180, 678]], "fine") + C([[140, 732], [190, 728], [222, 718]], "fine");
    // still under the rock: hips, legs and a long tail, for you
    s += E(545, 682, 13, 11, "bold") + E(545, 682, 3, 3, "fine");
    for (const [x, y, r] of [[578, 696, 11], [606, 709, 10]]) s += B([[x - r, y - r * 0.7], [x + r * 0.7, y - r], [x + r, y + r * 0.6], [x - r * 0.6, y + r]], "part");
    s += faint([[628, 716], [668, 720], [712, 704], [736, 668], [728, 630], [696, 616], [670, 634], [684, 660]]);
    s += faint([[628, 702], [665, 700], [700, 682], [714, 658], [706, 638], [692, 640]]);
    s += faint([[520, 690], [556, 732], [532, 780], [494, 806]]) + faint([[494, 806], [462, 798]]) + faint([[494, 806], [472, 830]]) + faint([[494, 806], [504, 838]]);
    s += faint([[566, 700], [610, 742], [606, 788], [624, 826]]) + faint([[624, 826], [596, 842]]) + faint([[624, 826], [634, 852]]) + faint([[624, 826], [658, 832]]);
    for (const [x, y] of [[470, 700], [490, 706]]) s += faint([[x, y], [x + 14, y + 40], [x + 4, y + 72]]);
    // the dig grid tools and finds
    s += B([[640, 800], [668, 786], [700, 796], [712, 822], [690, 842], [654, 838]], "part") + curl(676, 815, 20);
    // labels tags on strings, a pick and a sieve
    s += P([[596, 920], [706, 920], [686, 968], [616, 968]], "edge") + E(651, 920, 56, 13, "bold"); for (let x = 612; x < 695; x += 16) s += L([[x, 912], [x, 929]], "fine"); s += pebble(640, 917, 8) + pebble(670, 920, 6);
    s += L([[738, 985], [778, 905]], "edge") + C([[744, 893], [780, 903], [792, 938]], "edge");
    for (const [x, y, r] of [[110, 900, 16], [200, 955, 24], [330, 900, 9], [430, 980, 18], [520, 885, 11], [760, 545, 14], [110, 535, 9], [310, 520, 15], [560, 995, 9]]) s += pebble(x, y, r);
    s += B([[300, 965], [312, 948], [330, 945], [344, 958], [350, 975], [326, 982]], "part") + C([[312, 976], [320, 956], [330, 946]], "fine") + C([[326, 980], [332, 962], [332, 946]], "fine");
    return s;
  }
};
