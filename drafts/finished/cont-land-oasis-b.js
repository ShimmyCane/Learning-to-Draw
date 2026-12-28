/* Build an Oasis */
module.exports = {
  rc: { cat: "K", type: 94, level: 2, title: "Build an Oasis", how: "", inspired: "Felix Continents" },
  draw(k) {
    const { WT, INK, PREV } = k;
    // smooth curve through the points (closed or open)
    const sm = (p, closed, n = 10) => { const N = p.length, out = [], g = i => closed ? p[(i + N) % N] : p[Math.max(0, Math.min(N - 1, i))];
      for (let i = 0; i < (closed ? N : N - 1); i++) { const a = g(i - 1), b = g(i), c = g(i + 1), d = g(i + 2);
        for (let j = 0; j < n; j++) { const t = j / n, t2 = t * t, t3 = t2 * t;
          out.push([0, 1].map(q => 0.5 * (2 * b[q] + (c[q] - a[q]) * t + (2 * a[q] - 5 * b[q] + 4 * c[q] - d[q]) * t2 + (3 * b[q] - a[q] - 3 * c[q] + d[q]) * t3))); } }
      if (!closed) out.push(p[N - 1]);
      return out; };
    const o_ = (w, o) => Object.assign({ w: WT[w], soft: false }, o);
    const P = (p, w = "part", o) => k.solid(p, o_(w, o));
    const B = (p, w = "part", o) => k.solid(sm(p, true), o_(w, o));
    const L = (p, w = "part", o) => k.line(p, o_(w, o));
    const C = (p, w = "part", o) => k.line(sm(p, false), o_(w, o));
    const E = (x, y, rx, ry, w = "part", o) => k.solid(k.earc(x, y, rx, ry, 0, 360, 48), o_(w, o));
    const dot = (x, y, r = 3, c = INK) => k.dot(x, y, r, c);
    const faint = (p, closed) => k.line(sm(closed ? p.concat([p[0]]) : p, false), { w: WT.small, c: PREV, dash: "7 9", soft: false });
    const dots = (p, step = 16, r = 1.8) => k.dotted(sm(p, false), step, r);
    // place local points: scale, turn (degrees), mirror
    const at = (x, y, q = 1, a = 0, m = 1) => { const c = Math.cos(a * Math.PI / 180), n = Math.sin(a * Math.PI / 180); return p => p.map(([u, v]) => [x + (u * m * c - v * n) * q, y + (u * m * n + v * c) * q]); };
    // a tapered round-ended tube along a smooth path
    const tube = (p, ws, w = "part", o) => { const q = sm(p, false, 14), n = q.length, A = [], Z = [];
      for (let i = 0; i < n; i++) { const a = q[Math.max(0, i - 1)], b = q[Math.min(n - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, nx = -(b[1] - a[1]) / l, ny = (b[0] - a[0]) / l;
        const t = i / (n - 1) * (ws.length - 1), j = Math.min(ws.length - 2, Math.floor(t)), h = ws[j] + (ws[j + 1] - ws[j]) * (t - j);
        A.push([q[i][0] + nx * h, q[i][1] + ny * h]); Z.push([q[i][0] - nx * h, q[i][1] - ny * h]); }
      const cap = (c, from, h) => { const out = []; for (let i = 1; i < 10; i++) { const a = from - Math.PI * i / 10; out.push([c[0] + h * Math.cos(a), c[1] + h * Math.sin(a)]); } return out; };
      const a1 = Math.atan2(A[n - 1][1] - q[n - 1][1], A[n - 1][0] - q[n - 1][0]), a0 = Math.atan2(Z[0][1] - q[0][1], Z[0][0] - q[0][0]);
      return k.solid(A.concat(cap(q[n - 1], a1, ws[ws.length - 1]), Z.reverse(), cap(q[0], a0, ws[0])), o_(w, o)); };
    // several tubes joined into one shape, with no lines where they meet
    const union = (list, w = "bold") => list.map(([p, ws]) => tube(p, ws, w)).join("") + list.map(([p, ws]) => tube(p, ws.map(h => Math.max(0.3, h - WT[w] * 0.55)), w, { w: 0 })).join("");
    // a leaf from base (x,y) pointing at angle a (degrees)
    const leaf = (x, y, len, a, w = "small", vein = true) => { const T = at(x, y, len / 30, a); return B(T([[0, 0], [8, -8], [19, -8], [31, 0], [20, 7], [9, 8]]), w) + (vein ? C(T([[1, 0], [12, -1], [24, 0]]), "fine") : ""); };
    let s = "";
    const eye = (x, y, r, dx = 0.25) => E(x, y, r, r * 1.05, "small") + dot(x + r * dx, y, r * 0.6) + dot(x + r * dx + r * 0.2, y - r * 0.22, r * 0.18, "#fff");
    const tuft = (x, y, q = 1) => { let o = ""; for (const [dx, h] of [[-13, 15], [-5, 24], [3, 26], [11, 17]]) o += C([[x + dx * q * 0.25, y], [x + dx * q * 0.7, y - h * q * 0.6], [x + dx * q * 1.3, y - h * q]], "fine"); return o; };
    // a sun and a long line of far dunes with sharp crests
    s += E(428, 252, 30, 30, "part"); for (let i = 0; i < 16; i++) s += L(at(428, 252, 1, i * 22.5)([[38, 0], [i % 2 ? 46 : 54, 0]]), "small");
    s += C([[52, 440], [130, 408], [196, 370], [204, 368]], "small") + C([[204, 368], [224, 392], [286, 420], [360, 436]], "small") + C([[204, 368], [216, 394], [204, 420], [222, 440]], "fine");
    s += C([[330, 434], [430, 418], [520, 380], [566, 358]], "small") + C([[566, 358], [610, 388], [690, 412], [798, 420]], "small") + C([[566, 358], [580, 388], [560, 412], [584, 434]], "fine");
    s += C([[52, 470], [180, 448], [320, 470], [470, 452], [620, 466], [798, 446]], "part");

    // ---- date palms ----
    // one frond: a bending midrib with narrow pointed leaflets down both sides
    const frond = (p, len = 46) => { const q = sm(p, false, 30), n = q.length; let o = "";
      const acc = [0]; for (let i = 1; i < n; i++) acc.push(acc[i - 1] + Math.hypot(q[i][0] - q[i - 1][0], q[i][1] - q[i - 1][1]));
      const total = acc[n - 1], m = Math.floor(total / 13.5);
      for (let j = 1; j <= m; j++) { const d = j / (m + 1) * total; let i = 1; while (acc[i] < d) i++;
        const a = Math.atan2(q[i][1] - q[i - 1][1], q[i][0] - q[i - 1][0]), l = len * (0.45 + 0.55 * Math.sin(Math.PI * (0.12 + 0.8 * j / (m + 1))));
        for (const side of [-1, 1]) { const T = at(q[i][0], q[i][1], 1, (a + side * 0.72) * 180 / Math.PI);
          const droop = (Math.cos(a + side * 0.72) >= 0 ? 1 : -1) * 6;
          o += B(T([[0, -1.5], [l * 0.45, -4 + droop * 0.3], [l, droop], [l * 0.45, 2.5 + droop * 0.3], [0, 1.5]]), "fine", { w: WT.small * 0.9 }); } }
      o += tube(p, [4.5, 3.4, 2.2, 1], "small");
      return o; };
    const trunk = (p, ws) => { let o = tube(p, ws, "edge"); const q = sm(p, false, 40), n = q.length;
      let last = q[0];
      for (let i = 1; i < n - 3; i++) if (Math.hypot(q[i][0] - last[0], q[i][1] - last[1]) > 19) { last = q[i];
        const a = Math.atan2(q[i + 1][1] - q[i][1], q[i + 1][0] - q[i][0]) * 180 / Math.PI + 90, t = i / n * (ws.length - 1), j = Math.min(ws.length - 2, Math.floor(t)), h = ws[j] + (ws[j + 1] - ws[j]) * (t - j);
        const T = at(q[i][0], q[i][1], 1, a);
        o += L(T([[-h + 1, -6], [-h * 0.5, 3], [0, -5], [h * 0.5, 3], [h - 1, -6]]), "small"); }
      return o; };
    const dates = (x, y, q) => { let o = C([[x, y - 22 * q], [x + 4 * q, y - 6 * q], [x + 2 * q, y + 6 * q]], "part");
      for (const [u, v] of [[-10, 2], [4, 0], [16, 6], [-16, 17], [-2, 15], [12, 19], [-10, 31], [5, 30], [18, 32], [-2, 44], [11, 45]]) { o += C([[x + 2 * q, y - 6 * q], [x + u * q * 0.6, y + (v - 8) * q]], "fine") + E(x + u * q, y + v * q, 5.5 * q, 8 * q, "small"); } return o; };
    const crown = (x, y, q) => { const T = at(x, y, q); let o = "";
      o += frond(T([[0, 0], [-46, -58], [-104, -62], [-138, -20]]), 44 * q);
      o += frond(T([[0, 0], [52, -56], [108, -54], [138, -6]]), 44 * q);
      o += frond(T([[0, 0], [4, -78], [-20, -122], [-68, -130]]), 40 * q);
      o += frond(T([[0, 0], [-58, -12], [-102, 24], [-112, 80]]), 38 * q);
      o += frond(T([[0, 0], [60, -8], [98, 34], [100, 88]]), 38 * q);
      o += dates(x - 22 * q, y + 22 * q, q) + dates(x + 20 * q, y + 18 * q, q * 0.85);
      o += E(x, y + 2, 17 * q, 14 * q, "bold") + C(T([[-12, -4], [0, 5], [12, -4]]), "fine");
      return o; };
    s += trunk([[196, 640], [178, 540], [182, 446], [206, 370]], [21, 16, 14, 13]) + crown(206, 368, 0.9);
    s += trunk([[678, 636], [700, 560], [688, 480], [658, 424]], [17, 13, 12, 11]) + crown(664, 420, 0.8);
    // the third palm is waiting for its leaves
    s += trunk([[482, 600], [468, 548], [472, 500]], [12, 10, 9]) + faint([[472, 496], [446, 462], [408, 458], [380, 482]]) + faint([[472, 496], [496, 456], [530, 446], [560, 464]]) + faint([[472, 496], [468, 460], [452, 436]]);

    // ---- the pool ----
    s += B([[176, 626], [270, 590], [372, 602], [486, 572], [610, 596], [716, 638], [742, 690], [690, 748], [566, 766], [470, 748], [356, 778], [236, 760], [150, 716], [138, 664]], "edge");
    s += C([[160, 668], [190, 642], [276, 610], [372, 620], [486, 592], [604, 614], [700, 650], [722, 680]], "small");
    for (const [x, y, w] of [[300, 650, 60], [452, 634, 44], [392, 700, 80], [560, 718, 64], [612, 660, 40], [246, 724, 44], [470, 684, 30]]) s += C([[x - w / 2, y], [x - w / 6, y - 3], [x + w / 6, y], [x + w / 2, y - 2]], "fine");
    // reeds with long blades
    const reeds = (x, y, q) => { let o = ""; for (const [dx, h, b] of [[-22, 66, -16], [-8, 96, -6], [6, 80, 12], [20, 56, 22]]) o += tube([[x + dx * q * 0.4, y], [x + dx * q * 0.8, y - h * q * 0.55], [x + (dx + b) * q, y - h * q]], [3.6, 2.4, 0.6], "small"); return o; };
    s += reeds(166, 706, 1) + reeds(716, 716, 1.1) + reeds(668, 640, 0.7);

    // ---- a dromedary come for a drink: one hump, long curved neck, knobbly knees, broad two-toed feet ----
    { const T = at(198, 968, 0.95);
      const foot = (u, v, w) => B(T([[u - 9, v - 9], [u + 6, v - 10], [u + 15, v - 2], [u + 14, v + 4], [u - 10, v + 4]]), w) + C(T([[u + 5, v + 4], [u + 7, v - 3]]), "fine");
      const leg = (pts, ws, w) => tube(T(pts), ws.map(h => h * 1.06), w);
      // far legs
      s += leg([[52, -100], [70, -58], [70, -30], [68, -8]], [11, 7.5, 4.5, 4.5], "part") + foot(70, -6, "part");
      s += leg([[-66, -104], [-48, -70], [-58, -34], [-52, -8]], [13, 8, 5, 4.5], "part") + foot(-50, -6, "part");
      s += tube(T([[-108, -142], [-124, -122], [-126, -92], [-122, -74]]), [4, 3, 2.4, 2], "part") + B(T([[-122, -80], [-114, -66], [-122, -52], [-129, -66]]), "small");
      // near legs, then the body over their tops
      const near = [leg([[34, -112], [42, -70], [36, -36], [42, -8]], [14, 9.5, 5.5, 5], "bold") + foot(42, -6, "bold"),
        leg([[-88, -124], [-78, -80], [-102, -44], [-92, -8]], [19, 11, 6, 5.2], "bold") + foot(-92, -6, "bold")];
      s += near.join("");
      s += B(T([[-112, -146], [-96, -172], [-66, -186], [-40, -214], [-14, -230], [12, -222], [34, -192], [58, -172], [84, -158], [106, -156], [122, -172], [128, -204], [138, -234], [154, -250], [164, -252], [166, -266], [176, -260], [178, -248], [198, -242], [220, -232], [232, -220], [230, -210], [219, -207], [223, -201], [212, -197], [194, -203], [178, -204], [166, -200], [157, -182], [154, -150], [141, -118], [116, -96], [84, -92], [62, -90], [52, -100], [26, -84], [-10, -80], [-40, -92], [-62, -106], [-74, -100], [-94, -100], [-110, -118]]), "edge");
      // face
      s += eye(...T([[186, -232]])[0], 5.6) + C(T([[176, -240], [187, -243], [196, -236]]), "part") + C(T([[220, -225], [226, -223], [226, -218]]), "small") + C(T([[204, -209], [216, -210], [228, -212]]), "small") + C(T([[166, -258], [171, -254], [172, -248]]), "fine");
      // shaggy hair at the hump, throat and knees
      for (const [u, v] of [[-42, -207], [-28, -218], [-14, -224], [0, -222], [14, -214]]) s += C(T([[u - 4, v + 10], [u, v], [u + 8, v + 4]]), "fine");
      for (const [u, v] of [[146, -150], [140, -136], [132, -124], [120, -112]]) s += C(T([[u - 2, v - 6], [u + 6, v + 2], [u + 1, v + 10]]), "fine");
      s += C(T([[-96, -146], [-70, -130], [-72, -108]]), "small") + C(T([[62, -150], [44, -128], [50, -104]]), "small");
      s += C(T([[36, -66], [46, -62], [48, -72]]), "fine") + C(T([[-84, -84], [-72, -78], [-74, -90]]), "fine"); }

    // ---- a fennec fox: enormous ears, small pointed muzzle, bushy dark-tipped tail ----
    { const T = at(704, 948, 1);
      s += B(T([[16, -6], [48, -28], [74, -20], [84, 4], [70, 26], [36, 34], [-6, 30], [-30, 24], [-4, 18], [30, 18], [48, 6]]), "bold") + C(T([[-12, 19], [-4, 25], [-10, 29]]), "small") + C(T([[-20, 24], [-8, 23]]), "fine") + C(T([[-12, 29], [4, 26]]), "fine") + C(T([[-2, 32], [12, 29]]), "fine") + C(T([[40, -6], [58, -2], [62, 12]]), "fine") + C(T([[20, 24], [44, 24], [58, 16]]), "fine");
      s += B(T([[-26, -44], [0, -54], [26, -44], [36, -14], [34, 18], [16, 28], [-16, 28], [-34, 18], [-36, -14]]), "bold");
      for (const f of [-1, 1]) { s += tube(T([[11 * f, -18], [11 * f, 6], [11 * f, 24]]), [8, 6, 6], "part") + B(T([[11 * f - 8, 22], [11 * f, 18], [11 * f + 8, 22], [11 * f + 7, 31], [11 * f - 7, 31]]), "part") + L(T([[11 * f - 2, 31], [11 * f - 2, 25]]), "fine") + L(T([[11 * f + 3, 31], [11 * f + 3, 25]]), "fine"); }
      for (const f of [-1, 1]) { const F = at(704, 948, 1, 0, f); s += B(F([[8, -86], [22, -112], [46, -140], [58, -146], [60, -132], [54, -104], [38, -76], [22, -68]]), "bold") + B(F([[17, -84], [30, -108], [50, -132], [51, -112], [41, -90], [28, -78]]), "small") + C(F([[22, -84], [34, -96], [38, -108]]), "fine") + C(F([[24, -78], [36, -86]]), "fine"); }
      s += B(T([[-28, -80], [-14, -92], [0, -94], [14, -92], [28, -80], [34, -62], [20, -54], [8, -44], [0, -38], [-8, -44], [-20, -54], [-34, -62]]), "edge");
      s += eye(...T([[-12, -68]])[0], 6, 0.1) + eye(...T([[12, -68]])[0], 6, -0.1) + B(T([[-5, -47], [0, -49], [5, -47], [0, -41]]), "small", { fill: INK }) + C(T([[-30, -62], [-15, -58], [-6, -52]]), "fine") + C(T([[30, -62], [15, -58], [6, -52]]), "fine");
      for (const f of [-1, 1]) { const F = at(704, 948, 1, 0, f); s += C(F([[6, -46], [22, -46], [38, -52]]), "fine") + C(F([[6, -42], [22, -38], [36, -40]]), "fine"); } }

    // ---- your oasis: a tent begun, a frond begun, tracks ----
    s += faint([[452, 946], [500, 862], [526, 836], [552, 862], [604, 946]]) + faint([[526, 836], [526, 812]]) + faint([[502, 946], [526, 880], [550, 946]]);
    s += frond([[412, 950], [404, 910], [382, 890], [354, 890]], 24) + faint([[412, 950], [418, 908], [434, 884]]) + faint([[412, 950], [390, 940], [370, 950]]);
    for (const [x, y, q] of [[84, 836, 1], [420, 954, 0.8], [412, 816, 0.8], [640, 800, 1], [764, 800, 0.8], [330, 992, 0.8], [580, 992, 0.9], [96, 604, 0.8], [760, 596, 0.8]]) s += tuft(x, y, q);
    for (const [x, y, r] of [[72, 1004, 12], [296, 996, 9], [466, 1000, 7], [650, 1004, 8]]) s += B([[x - r, y], [x - r * 0.4, y - r * 0.6], [x + r * 0.6, y - r * 0.5], [x + r, y + 2], [x + r * 0.2, y + r * 0.5], [x - r * 0.7, y + r * 0.4]], "fine");
    return s;
  }
};
