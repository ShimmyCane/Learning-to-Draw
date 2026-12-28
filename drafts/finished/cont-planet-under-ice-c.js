// The Iceberg's Secret. Finished from the picked riff.
module.exports = {
  rc: { cat: "K", type: 94, level: 2, title: "The Iceberg's Secret", how: "", inspired: "Felix Continents" },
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
    s += sun(712, 252, 28) + cloud(130, 250, 0.9) + cloud(585, 232, 0.6);
    const sea = []; for (let x = 52; x <= 798; x += 30) sea.push([x, 404 + ((x - 52) / 30 % 2 ? -8 : 7)]); sea.push([798, 404]);
    s += C(sea, "bold");
    // the tip
    s += B([[268, 408], [290, 356], [330, 344], [352, 292], [386, 256], [412, 300], [432, 328], [468, 316], [492, 280], [516, 318], [540, 372], [586, 408], [430, 416]], "edge");
    s += C([[386, 258], [378, 304], [396, 340], [388, 372]], "part") + C([[492, 282], [486, 322], [502, 356]], "part") + C([[330, 346], [344, 376], [338, 396]], "small");
    s += penguin(296, 357, 0.6) + L([[470, 318], [470, 244]], "bold") + B([[470, 246], [496, 242], [524, 256], [500, 266], [470, 270]], "part");
    // the huge part under water
    s += B([[262, 424], [430, 428], [592, 422], [646, 470], [714, 540], [690, 620], [742, 706], [746, 800], [690, 852], [672, 930], [590, 978], [480, 962], [400, 996], [300, 972], [230, 908], [140, 870], [120, 772], [170, 710], [130, 620], [164, 530], [232, 480]], "edge");
    for (const p of [[[262, 430], [240, 530], [180, 590]], [[592, 428], [610, 520], [680, 570]], [[146, 780], [210, 800], [232, 870]], [[742, 780], [676, 780], [650, 850]], [[404, 990], [420, 930], [390, 900]], [[172, 712], [224, 690], [250, 640]]]) s += C(p, "small");
    // frozen discoveries
    s += fish(245, 560, 0.75, -1) + L([[190, 535], [206, 522]], "fine") + L([[290, 592], [302, 580]], "fine");
    s += B([[560, 500], [590, 498], [592, 540], [630, 552], [632, 576], [558, 576]], "bold") + C([[560, 512], [591, 510]], "small") + L([[558, 566], [632, 566]], "small") + L([[570, 522], [582, 530]], "fine") + L([[570, 534], [582, 542]], "fine");
    s += E(236, 790, 30, 30, "bold") + P(k.starPts(236, 790, 18, 8), "small") + L([[236, 760], [236, 746]], "part") + E(236, 741, 5, 5, "small");
    s += B([[600, 838], [608, 808], [636, 800], [668, 808], [676, 838], [638, 842]], "bold") + P([[602, 838], [674, 838], [672, 884], [604, 884]], "bold") + B([[630, 832], [646, 832], [648, 854], [638, 860], [628, 854]], "part") + L([[602, 862], [674, 862]], "fine");
    for (const [x, y] of [[330, 470], [670, 660], [200, 650], [520, 940], [430, 465]]) s += L([[x - 9, y], [x + 9, y]], "fine") + L([[x, y - 9], [x, y + 9]], "fine");
    // something very big, and asleep: finish it
    // domed head with its topknot, one ear and one foot: the other halves are dotted
    s += C([[342, 716], [344, 650], [366, 604], [398, 576], [432, 568], [466, 576], [498, 604], [520, 650], [522, 716]], "bold");
    s += C([[418, 570], [412, 548], [398, 540]], "part") + C([[430, 568], [432, 540], [444, 528]], "part") + C([[444, 570], [456, 552], [474, 550]], "part") + C([[424, 569], [420, 556], [424, 546]], "small");
    s += B([[344, 668], [318, 654], [290, 668], [278, 706], [284, 748], [304, 776], [326, 772], [342, 746], [336, 710]], "bold") + C([[332, 680], [308, 678], [296, 702], [300, 738], [316, 756]], "small");
    s += faint([[522, 668], [548, 654], [576, 668], [588, 706], [582, 748], [562, 776], [540, 772], [524, 746]]);
    s += C([[342, 716], [350, 770], [344, 828], [326, 868], [318, 910], [322, 938], [350, 946], [388, 944], [394, 918], [388, 884]], "bold") + [334, 356, 378].map(x => C([[x - 9, 944], [x - 6, 932], [x, 928], [x + 6, 932], [x + 9, 944]], "small")).join("");
    s += faint([[522, 716], [514, 770], [520, 828], [538, 868], [546, 910], [542, 938], [514, 946], [478, 944], [472, 918], [478, 884]]);
    for (const [x, y] of [[372, 640], [392, 612], [360, 672], [470, 614], [492, 646]]) s += C([[x, y - 10], [x - 3, y + 2], [x - 10, y + 10]], "fine");
    s += C([[360, 702], [378, 716], [398, 706]], "bold") + C([[470, 700], [488, 715], [508, 702]], "bold");
    s += B([[414, 730], [434, 722], [454, 730], [452, 780], [462, 830], [490, 846], [486, 862], [446, 856], [424, 818], [416, 772]], "bold") + C([[420, 750], [448, 752]], "fine") + C([[424, 776], [450, 778]], "fine") + C([[428, 802], [454, 800]], "fine");
    s += tube([[408, 744], [384, 792], [352, 816], [322, 804], [318, 774]], [13, 12, 9, 6, 1], "bold") + tube([[462, 744], [486, 792], [518, 816], [548, 804], [552, 774]], [13, 12, 9, 6, 1], "bold");
    // sea life round about
    s += fish(102, 500, 0.7, -1) + fish(748, 620, 0.55) + fish(100, 950, 0.6, -1);
    s += B([[666, 978], [688, 930], [730, 918], [760, 936], [770, 962], [790, 942], [796, 974], [778, 982], [796, 1000], [766, 998], [730, 1004], [686, 998]], "edge") + eye(694, 958, 7) + C([[668, 980], [690, 986], [712, 978]], "part") + C([[730, 918], [726, 900], [710, 896]], "part") + C([[730, 918], [740, 900], [756, 902]], "part");
    for (const [x, y, r] of [[78, 560, 6], [92, 538, 9], [766, 700, 7], [756, 678, 5], [640, 955, 6]]) s += E(x, y, r, r, "fine");
    return s;
  }
};
