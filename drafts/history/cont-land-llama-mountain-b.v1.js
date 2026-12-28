// Climb the Sleeping Llama. Finished from the picked riff.
module.exports = {
  rc: { cat: "K", type: 94, level: 2, title: "Climb the Sleeping Llama", how: "", inspired: "Felix Continents" },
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
    s += sun(132, 268, 34) + cloud(300, 250, 1) + cloud(430, 345, 0.7);
    // far mountains
    s += C([[52, 560], [120, 480], [170, 455], [215, 500], [262, 472], [330, 540], [380, 600]], "small", { c: PREV });
    s += C([[96, 505], [118, 512], [135, 492], [152, 506], [170, 488], [190, 502]], "fine", { c: PREV });
    // ground
    s += C([[52, 955], [200, 945], [420, 965], [620, 950], [798, 962]], "bold");
    // tail
    s += B([[130, 790], [88, 760], [66, 790], [70, 835], [58, 868], [90, 875], [108, 850], [138, 852]], "bold") + curl(92, 800, 13) + curl(84, 845, 11, 2);
    // body and neck in one gentle woolly outline
    const wool = [[108, 930], [100, 860], [118, 780], [160, 712], [226, 668], [300, 655], [372, 670], [430, 690], [492, 678], [528, 626], [540, 540], [545, 448], [560, 380], [610, 372], [668, 400], [676, 470], [662, 560], [668, 650], [704, 730], [730, 830], [718, 912], [640, 945], [420, 955], [220, 950]];
    // ears behind the head
    s += B([[566, 345], [548, 290], [540, 235], [554, 222], [578, 260], [600, 335]], "edge") + C([[576, 320], [562, 280], [556, 245]], "small");
    s += bumps(wool);
    s += B([[636, 335], [640, 275], [660, 228], [678, 232], [678, 285], [668, 345]], "edge") + C([[652, 325], [658, 280], [668, 248]], "small");
    // head
    s += B([[552, 398], [560, 348], [596, 318], [650, 322], [690, 352], [742, 372], [768, 400], [768, 436], [744, 462], [706, 466], [662, 452], [612, 456], [570, 438]], "edge");
    s += B([[704, 380], [748, 388], [766, 412], [760, 446], [732, 458], [704, 446], [694, 412]], "part");
    s += C([[738, 402], [748, 398], [754, 408]], "bold") + C([[746, 406], [744, 424], [732, 434], [716, 432]], "part") + C([[744, 424], [752, 436], [762, 436]], "part");
    s += C([[630, 384], [648, 398], [670, 386]], "edge") + L([[634, 390], [626, 400]], "small") + L([[648, 397], [646, 410]], "small") + L([[664, 392], [670, 402]], "small");
    // forelock
    s += B([[578, 345], [570, 322], [588, 318], [590, 298], [610, 310], [624, 294], [634, 316], [656, 310], [650, 334], [616, 338]], "part");
    // sleep z's
    for (const [x, y, q] of [[730, 320, 12], [752, 282, 16], [770, 236, 20]]) s += L([[x - q, y - q], [x + q * 0.6, y - q], [x - q, y + q * 0.6], [x + q * 0.6, y + q * 0.6]], "bold");
    // folded legs with soft feet
    for (const [x, y] of [[600, 915], [215, 925]]) { s += B([[x - 62, y - 62], [x - 10, y - 58], [x + 38, y - 34], [x + 84, y - 18], [x + 104, y + 6], [x + 84, y + 26], [x + 30, y + 24], [x - 20, y + 4], [x - 58, y - 26]], "edge");
      s += B([[x + 84, y - 18], [x + 116, y - 12], [x + 130, y + 8], [x + 120, y + 26], [x + 98, y + 29], [x + 80, y + 22], [x + 90, y + 4]], "bold") + C([[x + 112, y + 6], [x + 116, y + 17], [x + 112, y + 27]], "small"); }
    s += C([[190, 905], [215, 820], [285, 792], [360, 825], [375, 900]], "part");
    // wool curls
    for (const [x, y] of [[135, 830], [150, 770], [138, 895], [262, 690], [345, 692], [425, 720], [520, 720], [580, 640], [575, 560], [640, 590], [578, 470], [632, 500], [615, 700], [660, 780], [680, 860], [560, 900], [470, 915], [400, 880], [255, 855], [305, 890]]) s += curl(x, y, 10, x % 6);
    // woven saddle blanket: one stripe done, the rest are yours
    s += B([[182, 692], [260, 660], [350, 660], [452, 692], [438, 790], [420, 840], [318, 822], [214, 842], [192, 780]], "bold");
    s += C([[190, 730], [260, 705], [350, 704], [446, 728]], "small") + C([[198, 768], [270, 745], [350, 744], [442, 765]], "small") + C([[205, 806], [280, 784], [350, 784], [432, 802]], "small");
    s += k.line([[205, 722], [222, 705], [240, 712], [256, 695], [274, 704], [292, 690], [310, 701], [328, 689], [346, 701], [364, 690], [382, 704], [400, 697], [416, 714], [434, 711]], { w: WT.small, soft: false });
    for (let x = 222; x <= 420; x += 33) s += C([[x, 834 - 8 * Math.sin((x - 214) / 210 * 3.14)], [x - 3, 850], [x + 1, 864]], "small") + E(x + 1, 868, 5, 6, "small");
    // a little house on the back, and a ghost plot for another
    const house = (x, y, q) => { const T = at(x, y, q); return P(T([[-26, 0], [-26, -36], [26, -36], [26, 0]]), "bold") + B(T([[-38, -32], [-18, -48], [0, -66], [18, -48], [38, -32], [0, -36]]), "bold") + B(T([[-8, 0], [-8, -16], [0, -24], [8, -16], [8, 0]]), "small") + E(x + 16 * q, y - 22 * q, 6 * q, 6 * q, "small"); };
    s += house(262, 662, 1) + faint([[345, 660], [345, 625], [330, 626], [372, 588], [412, 628], [398, 626], [398, 672]]);
    // flag on the head
    s += L([[606, 300], [606, 206]], "bold") + B([[606, 208], [634, 204], [662, 218], [648, 226], [628, 232], [606, 236]], "part");
    // the climb: dotted trail from the hiker up to the flag
    s += dots([[105, 935], [150, 880], [130, 800], [180, 725], [250, 678], [330, 685]], 18, 2.6) + dots([[410, 680], [500, 660], [520, 560], [590, 520], [545, 460], [545, 370], [600, 305]], 18, 2.6);
    // hiker, small on the mountain's foot
    s += person(96, 988, 0.76, [[-38, -48], [40, -86]]) + L([[126, 926], [142, 990]], "bold");
    // a bird friend having a nap on the nose
    s += B([[712, 370], [718, 352], [736, 348], [744, 356], [756, 358], [744, 364], [740, 376], [724, 378]], "part") + C([[724, 352 + 8], [730, 366], [740, 364]], "fine") + dot(737, 355, 2);
    for (const [x, y] of [[190, 985], [300, 992], [455, 996], [545, 985], [785, 940]]) s += tuft(x, y);
    s += pebble(380, 992, 16) + pebble(760, 996, 20) + pebble(505, 1000, 9);
    return s;
  }
};
