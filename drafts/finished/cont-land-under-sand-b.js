// An Ant's-Eye Burrow. Finished from the picked riff.
module.exports = {
  rc: { cat: "K", type: 94, level: 2, title: "An Ant's-Eye Burrow", how: "", inspired: "Felix Continents" },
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
    const E = (x, y, rx, ry, w = "part", o) => k.solid(k.earc(x, y, rx, ry, 0, 360, 48), o_(w, o));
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
    s += sun(120, 244, 28) + cloud(280, 232, 0.8);
    // surface
    const ground = [[52, 345], [150, 338], [260, 350], [380, 332], [470, 340], [560, 348], [680, 336], [798, 346]];
    // tunnels first, chambers on top
    const tn = [], tun = p => { tn.push(p); return ""; };
    s += tun([[425, 318], [420, 370], [440, 420], [425, 470]]) + tun([[425, 460], [340, 462], [285, 500], [245, 540]]) + tun([[425, 470], [500, 480], [575, 510], [610, 570]]) + tun([[420, 470], [455, 560], [415, 650], [430, 720], [400, 800]]) + tun([[235, 620], [190, 700], [205, 760]]) + tun([[640, 660], [700, 730], [660, 790], [662, 830]]);
    for (const p of tn) s += tube(p, [21, 24, 20, 23, 21], "bold");
    for (const p of tn) s += tube(p, [19.6, 22.6, 18.6, 21.6, 19.6], "bold", { w: 0 });
    const room = p => B(p, "edge");
    s += room([[92, 570], [140, 515], [240, 505], [330, 540], [358, 600], [310, 646], [200, 655], [115, 635]]);
    s += room([[500, 590], [560, 538], [665, 535], [755, 580], [762, 650], [690, 690], [575, 680], [505, 648]]);
    s += room([[280, 850], [330, 785], [440, 770], [535, 815], [555, 905], [490, 962], [370, 968], [292, 930]]);
    s += room([[92, 790], [130, 745], [220, 742], [258, 795], [228, 848], [140, 852], [98, 830]]);
    s += room([[600, 830], [650, 802], [735, 815], [775, 880], [745, 950], [655, 955], [598, 905]]);
    // ground line with the ant hill and grass
    s += C(ground.slice(0, 4).concat([[392, 332]]), "edge") + C([[462, 340], [560, 348], [680, 336], [798, 346]], "edge");
    s += B([[352, 334], [380, 312], [405, 284], [425, 296], [446, 284], [470, 312], [502, 340], [452, 338], [438, 316], [425, 322], [412, 316], [398, 334]], "bold");
    for (const [x, y] of [[70, 344], [200, 344], [300, 347], [540, 346], [640, 340], [770, 344]]) s += tuft(x, y, 1.2);
    // cactus
    s += tube([[690, 322], [688, 280], [690, 228]], [20, 19, 17], "edge") + tube([[680, 300], [652, 292], [648, 254]], [11, 11, 10], "bold") + tube([[700, 285], [730, 276], [733, 240]], [11, 11, 10], "bold") + E(690, 222, 11, 10, "part") + C([[690, 240], [688, 290], [690, 330]], "fine");
    for (const [x, y] of [[668, 250], [712, 262], [670, 318], [711, 320], [635, 270], [748, 256]]) s += L([[x - 5, y - 3], [x + 5, y + 3]], "fine");
    // an ant
    const ant = (x, y, q, fl = 1) => { const T = at(x, y, q, fl); let o = ""; for (const u of [-8, 2, 12]) o += C(T([[u, 0], [u - 9, 10], [u - 14, 19]]), "small") + C(T([[u + 2, 0], [u + 12, 9], [u + 13, 19]]), "small");
      o += E(x - 24 * q * fl, y - 3 * q, 17 * q, 12 * q, "bold") + E(x, y, 11 * q, 9 * q, "bold") + E(x + 21 * q * fl, y - 6 * q, 13 * q, 12 * q, "bold") + eye(x + 24 * q * fl, y - 8 * q, 3.6 * q, 0.3 * fl) + C(T([[24, -17], [30, -32], [40, -34]]), "small") + C(T([[18, -18], [17, -34], [24, -40]]), "small") + C(T([[28, -2], [32, 1], [35, -3]]), "fine"); return o; };
    s += ant(330, 318, 1) + B([[362, 296], [376, 280], [390, 290], [384, 304], [368, 306]], "part") + ant(536, 326, 0.8, -1);
    // bedroom: the fox curled up asleep
    s += B([[150, 640], [160, 588], [215, 562], [285, 578], [315, 620], [285, 645], [210, 650]], "bold") + B([[310, 612], [322, 642], [270, 652], [215, 646], [190, 628], [250, 632]], "part") + foxHead(178, 612, 0.72, true);
    for (const [x, y, q] of [[232, 552, 6], [252, 536, 8]]) s += L([[x - q, y - q], [x + q, y - q], [x - q, y + q], [x + q, y + q]], "small");
    // nursery: eggs tucked in, one hatching
    s += C([[540, 660], [600, 676], [690, 668]], "part");
    for (const [x, y] of [[565, 648], [600, 658], [636, 655], [585, 628], [622, 632]]) s += E(x, y, 16, 22, "part") + C([[x - 7, y - 10], [x - 3, y - 15], [x + 3, y - 16]], "fine");
    s += ant(712, 650, 0.9, -1) + k.line([[662, 652], [668, 640], [676, 650], [684, 638], [692, 650]], { w: WT.small, soft: false }) + B([[660, 655], [665, 674], [684, 676], [694, 652], [678, 662]], "part") + E(676, 636, 9, 8, "part") + dot(673, 635, 2) + dot(680, 635, 2);
    // pantry: seeds on a heap and a jar
    for (const [x, y, a] of [[135, 825, 1], [158, 830, -1], [182, 826, 0], [148, 808, 0], [172, 808, 1], [162, 790, -1]]) s += B([[x - 13, y], [x - 2, y - 9], [x + 13, y - a * 3], [x + 2, y + 9]], "part") + L([[x - 9, y], [x + 9, y - a * 2]], "fine");
    s += B([[204, 790], [214, 784], [232, 784], [240, 792], [238, 832], [222, 838], [206, 832]], "bold") + L([[206, 798], [239, 798]], "small") + B([[216, 812], [224, 806], [230, 814], [222, 822]], "fine");
    // empty rooms, faintly started
    s += faint([[322, 930], [500, 930]]) + faint([[352, 930], [350, 880], [392, 870], [398, 930]]) + faint([[640, 900], [660, 870], [690, 862], [720, 878], [732, 904]]) + faint([[638, 925], [736, 925]]);
    s += ant(455, 912, 1.15) ;
    // things in the earth
    for (const [x, y, r] of [[95, 420, 20], [180, 450, 9], [330, 400, 12], [540, 420, 16], [750, 450, 22], [320, 720, 15], [560, 740, 24], [760, 740, 12], [90, 930, 24], [200, 960, 10], [580, 990, 14], [240, 890, 7], [770, 990, 9]]) s += pebble(x, y, r);
    s += B([[560, 400], [568, 380], [590, 378], [610, 394], [640, 392], [650, 378], [664, 384], [660, 398], [672, 404], [660, 416], [646, 410], [614, 412], [592, 426], [570, 424], [574, 410]], "part");
    s += C([[140, 348], [132, 390], [146, 420], [134, 460]], "small") + C([[134, 396], [112, 418], [110, 440]], "fine") + C([[690, 345], [712, 390], [700, 430], [716, 480]], "small") + C([[706, 405], [736, 424], [740, 446]], "fine");
    return s;
  }
};
