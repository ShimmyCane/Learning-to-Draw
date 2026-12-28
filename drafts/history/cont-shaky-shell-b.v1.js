// Stack of Time. Finished from the picked riff.
module.exports = {
  rc: { cat: "K", type: 94, level: 2, title: "Stack of Time", how: "", inspired: "Felix Continents" },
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
    // the cliff, layer on layer, with a ladder shaft down the side
    const layer = (y, a, w = "edge") => C([[52, y], [170, y - a], [300, y + a * 0.6], [430, y - a * 0.4], [560, y + a], [690, y - a * 0.7], [798, y + a * 0.3]], w);
    s += sun(428, 250, 26) + cloud(240, 236, 0.8);
    s += layer(372, 8) + layer(500, 10, "bold") + layer(630, 9, "bold") + layer(765, 11, "bold") + layer(895, 9, "bold");
    // today: a house, a tree and a dog
    s += P([[500, 370], [500, 312], [580, 312], [580, 370]], "bold") + B([[486, 316], [512, 296], [540, 268], [568, 296], [594, 316], [540, 310]], "bold") + B([[528, 370], [530, 340], [540, 332], [550, 340], [552, 370]], "part") + E(564, 332, 8, 8, "small") + E(515, 332, 8, 8, "small");
    s += tube([[660, 372], [662, 330], [658, 300]], [11, 8, 7], "bold") + bumps([[610, 280], [628, 244], [662, 232], [698, 248], [708, 284], [680, 310], [636, 308]], 30, 8, "bold");
    s += foxHead(150, 340, 0.72) + tuft(230, 368) + tuft(300, 376) + tuft(440, 368) + tuft(750, 376);
    s += person(345, 372, 0.7, [[-42, -62], [44, -92]]) + L([[376, 308], [392, 372]], "bold") + B([[386, 366], [402, 364], [404, 384], [392, 390]], "part");
    // knights' time: a buried tower wall, a helmet, a key and a pot
    s += P([[118, 486], [118, 424], [134, 424], [134, 438], [150, 438], [150, 424], [166, 424], [166, 438], [182, 438], [182, 424], [198, 424], [198, 486]], "bold"); for (const [x, y] of [[118, 456], [152, 470]]) s += L([[x, y], [x + 46, y]], "small") + L([[x + 22, y], [x + 22, y + 14]], "small");
    s += B([[300, 472], [304, 438], [330, 418], [358, 436], [364, 472], [332, 466]], "bold") + L([[314, 448], [352, 448]], "edge") + C([[332, 418], [344, 402], [366, 408]], "part");
    s += E(456, 448, 14, 14, "bold") + L([[470, 448], [526, 448]], "edge") + L([[510, 448], [510, 462]], "bold") + L([[524, 448], [524, 464]], "bold");
    s += B([[618, 420], [650, 420], [646, 432], [668, 452], [658, 482], [612, 482], [602, 452], [622, 432]], "bold") + C([[606, 456], [635, 462], [664, 456]], "small") + P(k.starPts(720, 470, 11, 5), "small") + E(752, 448, 9, 9, "part");
    // ice age: a woolly mammoth: domed head, shoulder hump, sloping back, long coat
    const leg = (x, w) => B([[x - w, 566], [x + w, 566], [x + w - 1, 596], [x + w + 2, 618], [x, 623], [x - w - 2, 618], [x - w + 1, 596]], "bold") + [-7, 2, 11].map(u => C([[x + u - 5, 620], [x + u - 1, 613], [x + u + 3, 620]], "fine")).join("");
    s += leg(198, 14) + leg(298, 14);
    s += C([[160, 550], [146, 562], [142, 584]], "bold") + C([[142, 584], [136, 598]], "small") + C([[142, 584], [142, 600]], "small") + C([[142, 584], [149, 596]], "small");
    const hair = [[336, 584], [322, 574], [316, 596], [304, 582], [292, 601], [278, 588], [264, 604], [250, 590], [236, 605], [222, 590], [208, 603], [194, 587], [180, 599], [170, 582], [158, 590]];
    const back = sm([[158, 590], [154, 568], [162, 548], [188, 540], [220, 536], [248, 518], [270, 510], [290, 524], [304, 528], [316, 510], [334, 506], [352, 518], [360, 538], [362, 558], [354, 576], [336, 584]], false);
    s += P(back.concat(sm(hair, false, 6).slice(1)), "edge");
    s += leg(170, 14) + leg(270, 14);
    for (const [x, y] of [[176, 562], [200, 558], [224, 556], [248, 546], [272, 540], [192, 576], [222, 578], [248, 572], [278, 566], [300, 560]]) s += C([[x, y - 9], [x - 4, y + 3], [x - 10, y + 10]], "fine");
    for (const u of [0, 9, 18]) s += C([[320 + u, 508], [326 + u, 496 + u * 0.3], [336 + u, 500 + u * 0.4]], "fine");
    s += tube([[348, 552], [366, 572], [368, 596], [362, 614], [348, 616], [344, 606]], [15, 11, 8, 6, 5, 3], "bold");
    for (const [x, y] of [[357, 576], [360, 590], [358, 603]]) s += C([[x, y], [x + 7, y + 2], [x + 13, y - 1]], "fine");
    s += tube([[334, 566], [348, 602], [376, 616], [406, 604], [420, 578], [414, 562]], [8, 8, 7, 5, 3, 1], "bold");
    s += B([[298, 534], [312, 540], [312, 562], [300, 576], [290, 562], [290, 544]], "part") + eye(336, 536, 5.5) + C([[328, 525], [337, 522], [345, 528]], "part");
    for (const [x, y] of [[520, 580], [690, 562]]) s += tube([[x - 34, y], [x + 34, y + 10]], [7, 7], "bold") + [-1, 1].map(f => E(x + f * 36, y + 5 + f * 5 - 8, 8, 8, "part") + E(x + f * 36, y + 5 + f * 5 + 8, 8, 8, "part")).join("");
    s += B([[570, 600], [590, 572], [620, 578], [640, 602], [604, 610]], "part") + C([[590, 576], [600, 606]], "fine");
    // dinosaur time: skull and backbone
    s += B([[470, 706], [488, 668], [532, 656], [578, 668], [648, 692], [660, 712], [640, 722], [560, 718], [512, 730], [478, 728]], "edge") + E(520, 688, 15, 14, "bold") + dot(523, 690, 6) + E(628, 696, 6, 4, "small");
    s += B([[510, 746], [560, 736], [636, 736], [652, 724], [650, 746], [600, 754], [530, 756]], "bold"); for (let x = 560; x < 645; x += 18) s += B([[x, 717], [x + 10, 718], [x + 5, 733]], "small") + B([[x + 7, 737], [x + 17, 737], [x + 12, 724]], "small");
    const sp = [[482, 718], [440, 706], [390, 698], [340, 700], [290, 712], [240, 728], [190, 734], [140, 722]];
    for (const [x, y, l] of [[430, 705, 42], [396, 700, 48], [362, 699, 50], [328, 702, 46], [296, 710, 36]]) s += tube([[x, y + 6], [x - 10, y + 6 + l * 0.5], [x + 2, y + l]], [5, 4, 1], "part");
    s += tube(sp, [12, 12, 11, 10, 8, 6, 4, 1], "bold");
    const q = sm(sp, false, 12); for (let i = 6; i < q.length - 14; i += 7) { const [x, y] = q[i]; s += C([[x + 2, y - 12], [x - 1, y], [x + 2, y + 11]], "small") + B([[x - 6, y - 8], [x - 8, y - 22], [x + 1, y - 18], [x + 6, y - 9]], "small"); }
    // sea time: ammonite, trilobite, fish bones
    const am = (x, y, r) => { let o = E(x, y, r, r, "edge"); const p = []; for (let a = 0; a <= 15; a += 0.25) { const q = r * Math.exp((a - 15) * 0.16); p.push([x + q * Math.cos(a), y + q * Math.sin(a)]); } o += k.line(p, { w: WT.part, soft: false }); for (let a = 0.2; a < 6.2; a += 0.45) o += C([[x + r * 0.56 * Math.cos(a), y + r * 0.56 * Math.sin(a)], [x + r * 0.8 * Math.cos(a + 0.18), y + r * 0.8 * Math.sin(a + 0.18)], [x + r * Math.cos(a + 0.2), y + r * Math.sin(a + 0.2)]], "small"); return o; };
    s += am(150, 832, 48);
    s += B([[292, 796], [326, 806], [334, 840], [322, 878], [292, 890], [262, 878], [250, 840], [258, 806]], "bold") + C([[254, 820], [292, 832], [330, 820]], "part"); for (let y = 844; y < 884; y += 12) s += C([[258, y - 4], [292, y + 4], [326, y - 4]], "small"); s += L([[280, 832], [282, 884]], "small") + L([[304, 832], [302, 884]], "small") + eye(276, 812, 5) + eye(308, 812, 5);
    s += L([[430, 836], [552, 836]], "bold"); for (let x = 448; x < 540; x += 18) s += C([[x - 6, 808], [x + 4, 836], [x - 6, 864]], "part"); s += B([[552, 836], [574, 814], [598, 836], [574, 858]], "part") + dot(574, 830, 3) + B([[430, 836], [404, 812], [414, 836], [404, 860]], "part");
    s += am(720, 860, 22) + am(650, 815, 14);
    // the deepest layer is yours: what was here first?
    s += faint([[150, 960], [176, 932], [226, 924], [270, 946], [260, 986], [206, 996], [164, 984]], true) + faint([[380, 990], [400, 946], [430, 990]]) + faint([[414, 970], [456, 930], [500, 990]]) + E(620, 956, 9, 9, "part") + E(650, 956, 9, 9, "part") + dot(622, 958, 4) + dot(652, 958, 4) + faint([[590, 958], [600, 928], [640, 918], [680, 934], [700, 958], [740, 940], [736, 990], [700, 974], [650, 994], [606, 982]], true);
    s += dots([[70, 990], [100, 960], [124, 990]], 16, 1.8);
    // ladder down through time, with a digger's lamp
    for (const x of [52 + 10, 52 + 44]) s += C([[x, 392], [x + 3, 600], [x - 2, 800], [x, 1005]], "bold");
    for (let y = 412; y < 1000; y += 34) s += L([[63, y], [96, y + 2]], "part");
    for (const [x, y, r] of [[420, 530, 12], [760, 520, 10], [120, 735, 9], [760, 690, 14], [745, 745, 8], [370, 920, 7], [530, 915, 10], [760, 996, 9], [140, 530, 8]]) s += pebble(x, y, r);
    return s;
  }
};
