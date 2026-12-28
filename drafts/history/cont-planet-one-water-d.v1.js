// What Lives in the Big Water?. Finished from the picked riff.
module.exports = {
  rc: { cat: "K", type: 94, level: 2, title: "What Lives in the Big Water?", how: "", inspired: "Felix Continents" },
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
    s += sun(718, 238, 24) + cloud(175, 232, 0.8);
    const surf = []; for (let x = 52; x <= 798; x += 30) surf.push([x, 330 + ((x - 52) / 30 % 2 ? -9 : 7)]); surf.push([798, 330]);
    s += C(surf, "edge");
    // a rowing boat with a peering sailor
    s += person(420, 322, 0.62, [[-42, -74], [40, -100]]) + L([[445, 260], [500, 215]], "bold") + B([[336, 292], [372, 304], [470, 304], [516, 286], [490, 338], [420, 348], [360, 340]], "edge") + C([[354, 318], [425, 326], [500, 310]], "small") + L([[500, 215], [532, 420]], "fine") + C([[532, 420], [536, 436], [522, 440]], "part");
    // whale
    s += B([[88, 512], [112, 440], [190, 404], [285, 418], [346, 464], [390, 480], [418, 456], [418, 420], [442, 450], [478, 434], [464, 480], [430, 502], [388, 518], [330, 558], [230, 578], [130, 564]], "edge");
    s += C([[90, 520], [150, 525], [200, 505], [222, 488]], "bold") + eye(172, 478, 12) + C([[152, 458], [172, 450], [192, 458]], "small");
    for (let i = 0; i < 5; i++) s += C([[98 + i * 8, 532 + i * 9], [180 + i * 10, 540 + i * 8], [290 - i * 6, 528 + i * 9]], "fine");
    s += B([[232, 520], [262, 530], [300, 590], [266, 588], [234, 552]], "bold") + C([[205, 408], [196, 375], [168, 362]], "part") + C([[205, 408], [218, 372], [246, 360]], "part") + E(206, 360, 4, 6, "small");
    // octopus
    const arm = (p) => { let o = tube(p, [19, 14, 9, 3], "bold"); const q = sm(p, false, 12); for (let i = 8; i < q.length - 4; i += 6) o += E(q[i][0], q[i][1], 4.5 - i / q.length * 2.5, 4.5 - i / q.length * 2.5, "fine"); return o; };
    s += arm([[640, 650], [590, 690], [540, 672], [534, 634]]) + arm([[660, 665], [625, 730], [640, 778], [604, 802]]) + arm([[690, 670], [692, 735], [732, 778], [704, 812]]) + arm([[710, 650], [755, 690], [782, 738], [764, 766]]) + arm([[718, 620], [770, 618], [778, 570], [750, 556]]) + arm([[630, 625], [580, 610], [566, 562], [592, 544]]);
    s += B([[608, 610], [606, 540], [638, 492], [680, 480], [720, 500], [742, 548], [730, 620], [710, 668], [640, 668]], "edge") + eye(650, 596, 14, 0.2, 0.1) + eye(700, 596, 14, -0.2, 0.1) + C([[662, 636], [676, 646], [692, 636]], "part") + E(640, 530, 8, 6, "fine") + E(664, 514, 5, 4, "fine") + E(706, 528, 9, 7, "fine");
    // small swimmers
    s += fish(600, 400, 0.7) + fish(712, 430, 0.5) + fish(652, 455, 0.42);
    s += fish(120, 690, 0.8, -1);
    // angler with a lantern
    s += B([[86, 850], [92, 800], [128, 776], [168, 780], [192, 812], [222, 796], [214, 838], [226, 866], [190, 856], [164, 884], [116, 886]], "edge") + B([[86, 848], [118, 838], [150, 852], [122, 872], [94, 870]], "bold");
    s += k.line([[92, 850], [100, 860], [108, 844], [117, 856], [126, 843], [134, 856], [144, 850]], { w: WT.small, soft: false }) + eye(130, 810, 11) + C([[136, 778], [118, 736], [88, 732], [72, 754]], "part") + E(72, 766, 11, 12, "bold"); for (const a of [2.2, 3.1, 4.0]) s += L([[72 + 17 * Math.cos(a), 766 + 17 * Math.sin(a)], [72 + 22 * Math.cos(a), 766 + 22 * Math.sin(a)]], "fine");
    // sea floor
    s += C([[52, 978], [150, 950], [290, 985], [430, 968], [560, 990], [690, 955], [798, 975]], "edge");
    for (const [x, y, h] of [[84, 970, 80], [246, 978, 150], [272, 984, 92], [772, 968, 130]]) s += tube([[x, y], [x - 14, y - h * 0.35], [x + 12, y - h * 0.68], [x - 4, y - h]], [9, 8, 6, 1], "part");
    // a crab
    s += E(690, 952, 1, 1, "fine"); for (const f of [-1, 1]) { const T = at(674, 952, 1, f); for (const v of [0, 8, 16]) s += C(T([[24, v - 2], [40, v + 2], [46, v + 16]]), "part"); s += tube(T([[26, -8], [48, -20], [52, -38]]), [7, 6, 5], "part") + B(T([[46, -36], [38, -52], [44, -66], [52, -52], [60, -68], [70, -54], [66, -38], [56, -32]]), "bold") + L(T([[8, -18], [11, -34]]), "part") + eye(674 + 11 * f, 914, 6); }
    s += B([[642, 952], [652, 934], [674, 928], [696, 934], [706, 952], [696, 968], [674, 972], [652, 968]], "edge") + C([[662, 952], [674, 958], [686, 952]], "small");
    s += B(k.starPts(400, 992, 24, 11), "part") + E(160, 975, 17, 11, "part") + curl(160, 975, 12);
    for (const [x, y, r] of [[196, 660, 7], [208, 636, 10], [198, 606, 5], [568, 500, 6], [560, 476, 9]]) s += E(x, y, r, r, "fine");
    // your creature: eyes are open, the rest is up to you
    s += eye(384, 728, 16) + eye(440, 724, 16) + faint([[320, 760], [330, 700], [380, 660], [460, 662], [520, 700], [540, 760]]) + faint([[320, 760], [290, 800], [320, 840]]) + faint([[540, 760], [575, 800], [545, 835]]) + C([[396, 768], [414, 778], [434, 766]], "part");
    s += faint([[380, 662], [370, 628], [350, 620]]) + E(348, 618, 7, 7, "small") + dots([[340, 880], [430, 900], [520, 878]], 24, 2);
    return s;
  }
};
