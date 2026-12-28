// Build It Strong. Finished from the picked riff.
module.exports = {
  rc: { cat: "K", type: 94, level: 2, title: "Build It Strong", how: "", inspired: "Felix Continents" },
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
    s += sun(116, 250, 28) + cloud(330, 236, 0.8);
    // the shaking table: deck, rollers, floor and springs
    s += P([[268, 818], [770, 818], [770, 862], [268, 862]], "edge"); for (let x = 290; x < 760; x += 44) s += E(x, 840, 4, 4, "small");
    for (const x of [330, 520, 708]) { s += E(x, 912, 46, 46, "edge") + E(x, 912, 30, 30, "small") + E(x, 912, 9, 9, "bold"); for (let a = 0.3; a < 6.2; a += 1.047) s += L([[x + 9 * Math.cos(a), 912 + 9 * Math.sin(a)], [x + 30 * Math.cos(a), 912 + 30 * Math.sin(a)]], "part"); }
    s += C([[52, 962], [250, 958], [460, 964], [640, 958], [798, 962]], "edge");
    for (let x = 70; x < 790; x += 36) s += L([[x, 968], [x - 16, 988]], "fine");
    // wobble lines
    for (const f of [-1, 1]) for (const i of [0, 1, 2]) { const x = f > 0 ? 766 : 268; s += C([[x + f * (7 + i * 7), 790 + i * 4], [x + f * (13 + i * 7), 814], [x + f * (6 + i * 7), 840], [x + f * (13 + i * 7), 866]], "small"); }
    // the start of a strong tower: wide at the bottom, braced
    const beam = (a, b, w = 8) => tube([a, b], [w, w], "bold"), pin = (x, y) => E(x, y, 6, 6, "part") + dot(x, y, 1.8);
    const xs0 = [330, 450, 570, 690], xs1 = [356, 463, 577, 664];
    for (let i = 0; i < 4; i++) s += beam([xs0[i], 812], [xs1[i], 700]);
    for (let i = 0; i < 3; i++) s += beam([xs0[i], 808], [xs1[i + 1], 706], 5) + beam([xs1[i], 706], [xs0[i + 1], 808], 5);
    s += beam([346, 700], [674, 700], 10) + beam([318, 812], [702, 812], 6);
    for (const x of xs1) s += pin(x, 700); for (const x of xs0) s += pin(x, 812);
    // second floor: half done, the rest dotted
    s += beam([356, 696], [380, 596]) + beam([463, 696], [470, 596]) + beam([370, 596], [476, 596], 9) + beam([359, 692], [468, 602], 5) + beam([460, 692], [383, 602], 5) + pin(380, 596) + pin(470, 596) + pin(356, 700) + pin(463, 700);
    s += faint([[577, 690], [570, 596]]) + faint([[664, 690], [640, 596]]) + faint([[476, 596], [650, 596]]) + faint([[470, 600], [577, 690]]) + faint([[570, 600], [470, 690]]);
    s += dots([[400, 540], [510, 470], [620, 540]], 22, 2) + dots([[510, 470], [510, 300]], 22, 2);
    // the height to reach
    s += L([[752, 790], [752, 300]], "part"); for (let y = 790, i = 0; y >= 300; y -= 35, i++) s += L([[752, y], [752 + (i % 2 ? 12 : 22), y]], "small");
    s += B(k.starPts(752, 268, 30, 14).map(p => p), "bold") + L([[540, 300], [736, 300]], "fine", { dash: "10 10" });
    // the lion engineer turns the crank that shakes the table
    const gx = 228, gy = 852;
    s += tube([[gx + 16, gy - 8], [280, 840]], [9, 9], "bold") + P(k.gearPts(gx, gy, 46, 10), "bold") + E(gx, gy, 13, 13, "part") + E(gx + 16, gy - 8, 7, 7, "bold");
    s += L([[gx, gy], [182, 812]], "edge") + E(182, 812, 9, 9, "bold") + P([[214, 896], [242, 896], [260, 958], [196, 958]], "bold");
    const lx = 128, ly = 706;
    s += tube([[92, 870], [68, 930], [58, 890], [66, 850]], [9, 8, 7, 6], "bold") + B([[68, 850], [56, 830], [70, 812], [82, 832]], "part");
    for (const x of [96, 142]) s += tube([[x, 880], [x - 2, 920], [x, 950]], [15, 12, 12], "bold") + B([[x - 18, 958], [x - 12, 940], [x + 14, 940], [x + 22, 958]], "bold");
    s += B([[88, 780], [120, 766], [152, 780], [166, 840], [158, 892], [122, 904], [86, 892], [78, 840]], "edge") + P([[96, 806], [148, 806], [156, 886], [88, 886]], "part") + L([[106, 806], [100, 778]], "part") + L([[138, 806], [144, 778]], "part") + P([[108, 840], [136, 840], [136, 866], [108, 866]], "small") + L([[124, 832], [118, 856]], "part");
    s += tube([[150, 798], [178, 812], [182, 812]], [13, 9, 9], "bold") + E(182, 812, 11, 10, "bold");
    s += bumps([[lx - 66, ly], [lx - 48, ly - 46], [lx, ly - 66], [lx + 48, ly - 46], [lx + 66, ly], [lx + 48, ly + 48], [lx, ly + 68], [lx - 48, ly + 48]], 28, 9, "edge");
    for (const f of [-1, 1]) s += E(lx + 34 * f, ly - 38, 14, 14, "bold") + E(lx + 34 * f, ly - 38, 7, 7, "fine");
    s += B([[lx - 38, ly - 26], [lx, ly - 42], [lx + 38, ly - 26], [lx + 40, ly + 14], [lx + 20, ly + 42], [lx, ly + 46], [lx - 20, ly + 42], [lx - 40, ly + 14]], "bold") + eye(lx - 15, ly - 10, 7) + eye(lx + 15, ly - 10, 7) + B([[lx - 9, ly + 8], [lx + 9, ly + 8], [lx, ly + 18]], "part", { fill: INK }) + C([[lx, ly + 18], [lx - 5, ly + 28], [lx - 16, ly + 24]], "part") + C([[lx, ly + 18], [lx + 5, ly + 28], [lx + 16, ly + 24]], "part");
    for (const f of [-1, 1]) for (const v of [0, 7]) s += C([[lx + 20 * f, ly + 18 + v], [lx + 38 * f, ly + 15 + v], [lx + 54 * f, ly + 19 + v * 1.6]], "fine");
    s += B([[lx - 44, ly - 52], [lx - 30, ly - 80], [lx, ly - 90], [lx + 30, ly - 80], [lx + 44, ly - 52], [lx, ly - 58]], "bold") + L([[lx - 50, ly - 52], [lx + 50, ly - 52]], "edge");
    // ideas: three strong shapes
    const vig = (x, y) => E(x, y, 66, 58, "small");
    s += vig(160, 420) + beam([124, 448], [160, 388], 4) + beam([160, 388], [196, 448], 4) + beam([124, 448], [196, 448], 4) + pin(124, 448) + pin(196, 448) + pin(160, 388);
    s += vig(310, 370) + C([[270, 400], [276, 352], [310, 334], [344, 352], [350, 400]], "edge") + C([[288, 400], [292, 364], [310, 354], [328, 364], [332, 400]], "bold") + L([[264, 400], [356, 400]], "bold") + L([[310, 334], [310, 354]], "small") + L([[277, 360], [294, 370]], "small") + L([[343, 360], [326, 370]], "small");
    s += vig(250, 535); for (const [x, y, w] of [[206, 552, 30], [236, 552, 30], [266, 552, 30], [221, 532, 30], [251, 532, 30], [236, 512, 30]]) s += P([[x, y], [x + w, y], [x + w, y + 20], [x, y + 20]], "part");
    // a tester mouse on the top floor
    s += E(426, 577, 20, 16, "bold") + E(446, 564, 12, 11, "bold") + E(440, 551, 7, 8, "part") + E(454, 553, 7, 8, "part") + dot(450, 563, 2.4) + C([[406, 582], [390, 578], [394, 560]], "part");
    return s;
  }
};
