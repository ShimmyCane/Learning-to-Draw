// Build an Oasis. Finished from the picked riff.
module.exports = {
  rc: { cat: "K", type: 94, level: 2, title: "Build an Oasis", how: "", inspired: "Felix Continents" },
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
    s += sun(425, 268, 36) + cloud(285, 215, 0.6) + cloud(575, 228, 0.55);
    // dunes behind
    s += C([[52, 470], [120, 420], [200, 395], [262, 430], [330, 470]], "small") + C([[175, 400], [205, 420], [215, 450], [250, 470]], "fine");
    s += C([[520, 468], [590, 420], [668, 388], [736, 418], [798, 460]], "small") + C([[665, 389], [655, 420], [675, 448], [650, 466]], "fine");
    s += C([[52, 500], [150, 470], [300, 472], [425, 488], [560, 466], [700, 470], [798, 492]], "part");
    // palms
    const palm = (x, y, h, lean, fr) => { const top = [x + lean, y - h]; let o = tube([[x, y], [x + lean * 0.25, y - h * 0.35], [x + lean * 0.65, y - h * 0.7], top], [21, 15, 12, 9], "edge");
      for (let i = 1; i < 11; i++) { const t = i / 11, px = x + lean * (t * t * 0.55 + t * 0.45), py = y - h * t, w = 19 - 10 * t; o += C([[px - w, py - 6], [px, py + 4], [px + w, py - 7]], "small"); }
      const leaf = (dx, dy, lift) => { const mid = [top[0] + dx * 0.5, top[1] + dy * 0.3 - lift], end = [top[0] + dx, top[1] + dy], sp = sm([top, mid, end], false, 16), n = sp.length, A = [], Z = [];
        const nrm = i => { const a = sp[Math.max(0, i - 1)], b = sp[Math.min(n - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [(b[0] - a[0]) / l, (b[1] - a[1]) / l]; };
        const wd = i => 25 * Math.pow(Math.sin(Math.PI * Math.min(1, i / (n - 1) * 0.9 + 0.05)), 0.8);
        for (let i = 0; i < n; i++) { const [tx, ty] = nrm(i); A.push([sp[i][0] - ty * wd(i), sp[i][1] + tx * wd(i)]); Z.push([sp[i][0] + ty * wd(i), sp[i][1] - tx * wd(i)]); }
        let q = k.solid(A.concat([end], Z.reverse()), { w: WT.bold, soft: false }) + k.line(sp, { w: WT.small, soft: false });
        Z.reverse();
        for (let i = 4; i < n - 3; i += 4) { const j = Math.min(n - 1, i + 3); q += C([sp[i], [(sp[i][0] + A[j][0]) / 2 + 2, (sp[i][1] + A[j][1]) / 2], A[j]], "fine") + C([sp[i], [(sp[i][0] + Z[j][0]) / 2 - 2, (sp[i][1] + Z[j][1]) / 2], Z[j]], "fine"); }
        return q; };
      for (const [dx, dy, l] of fr) o += leaf(dx, dy, l);
      for (const [u, v] of [[-13, 14], [6, 22], [17, 10], [-4, 34], [14, 38]]) o += E(top[0] + u, top[1] + v, 9, 12, "part");
      return o + E(top[0], top[1], 12, 10, "bold"); };
    s += palm(128, 650, 290, 30, [[-95, -30, 70], [-90, 62, 70], [105, -52, 60], [128, 40, 80], [10, -100, 20]]);
    s += palm(704, 640, 240, -26, [[-118, 20, 80], [-92, -66, 50], [88, -46, 65], [72, 78, 90], [-6, -96, 16]]);
    // the pool
    const bank = [[200, 610], [268, 560], [360, 548], [430, 566], [528, 546], [620, 575], [668, 640], [640, 712], [540, 742], [440, 725], [340, 750], [230, 722], [180, 668]];
    s += B(bank, "edge") + C([[215, 628], [280, 582], [370, 574], [440, 590], [525, 570], [610, 596], [640, 640]], "small");
    for (const [x, y, w] of [[300, 640, 60], [450, 625, 45], [530, 690, 55], [330, 700, 40], [420, 665, 25]]) s += C([[x - w, y], [x - w * 0.3, y - 7], [x + w * 0.3, y + 3], [x + w, y - 4]], "small");
    // duck
    s += B([[470, 662], [486, 648], [486, 626], [498, 612], [516, 614], [522, 628], [540, 632], [524, 638], [516, 646], [544, 650], [566, 636], [560, 664], [536, 678], [496, 678]], "bold") + dot(507, 624, 3) + C([[506, 656], [526, 666], [546, 656]], "small") + C([[462, 680], [520, 690], [578, 678]], "fine");
    // reeds
    const reed = (x, y, h, l) => C([[x, y], [x + l * 0.3, y - h * 0.6], [x + l, y - h]], "part") + E(x + l * 0.8, y - h * 0.82, 6, 17, "bold") + C([[x + 4, y], [x + 14 - l * 0.4, y - h * 0.45], [x + 30 - l, y - h * 0.62]], "small");
    s += reed(196, 680, 100, -20) + reed(214, 712, 84, 12) + reed(636, 708, 108, 22) + reed(612, 724, 72, -8);
    // fennec fox sitting, tail curled round
    s += B([[668, 900], [700, 882], [762, 902], [776, 950], [748, 984], [690, 990], [662, 978], [716, 968], [738, 945], [706, 928]], "bold") + C([[768, 932], [752, 955], [728, 966]], "small");
    s += B([[652, 868], [684, 848], [720, 868], [736, 920], [726, 975], [696, 984], [636, 984], [618, 950], [634, 896]], "edge") + C([[662, 920], [660, 960], [662, 982]], "part") + C([[690, 920], [694, 960], [690, 982]], "part");
    for (const x of [650, 690]) s += B([[x - 13, 984], [x - 8, 972], [x + 10, 972], [x + 16, 986], [x, 990]], "part");
    s += foxHead(672, 836, 1.15);
    // llama drinking
    s += tube([[138, 850], [136, 890], [140, 935], [138, 975]], [12, 8, 7, 7], "bold") + tube([[210, 856], [214, 900], [208, 940], [212, 975]], [12, 8, 7, 7], "bold");
    s += tube([[200, 852], [244, 820], [262, 778], [262, 746]], [28, 20, 15, 14], "edge");
    s += bumps([[96, 828], [130, 796], [196, 798], [240, 824], [236, 872], [190, 894], [122, 890], [92, 862]], 22, 5, "edge");
    s += tube([[104, 868], [102, 910], [108, 945], [104, 978]], [14, 9, 8, 8], "bold") + tube([[186, 872], [184, 912], [192, 945], [188, 978]], [14, 9, 8, 8], "bold");
    for (const x of [104, 138, 188, 212]) s += B([[x - 9, 972], [x + 8, 970], [x + 16, 984], [x - 9, 985]], "bold");
    s += B([[248, 740], [240, 690], [252, 686], [268, 724]], "bold") + B([[270, 728], [288, 690], [298, 698], [288, 738]], "bold") + B([[244, 732], [266, 720], [290, 732], [314, 752], [318, 770], [300, 780], [276, 772], [252, 768]], "edge") + eye(270, 745, 6) + C([[300, 766], [308, 772], [316, 766]], "small") + dot(310, 756, 2.4);
    s += B([[140, 798], [180, 796], [190, 850], [134, 852]], "bold") + C([[138, 815], [164, 820], [186, 814]], "small") + C([[136, 834], [162, 840], [188, 833]], "small");
    // the empty shore: ghost starts for you
    s += faint([[356, 985], [362, 930], [380, 880], [384, 850]]) + faint([[384, 850], [345, 835], [325, 858]]) + faint([[384, 850], [368, 810], [330, 805]]) + faint([[384, 850], [412, 812], [446, 816]]) + faint([[384, 850], [424, 842], [444, 868]]);
    s += faint([[462, 975], [520, 872], [580, 975]], false) + faint([[505, 975], [520, 920], [535, 975]]) + k.line([[520, 872], [520, 850]], { w: WT.small, soft: false }) + B([[520, 850], [545, 846], [540, 860], [520, 862]], "small");
    for (const [x, y] of [[300, 800], [420, 990], [580, 790], [775, 750], [70, 740], [280, 985], [770, 1010], [480, 780]]) s += tuft(x, y);
    s += pebble(300, 895, 14) + pebble(585, 1005, 12) + pebble(68, 1005, 14);
    
    for (const [x, y] of [[112, 652], [146, 656], [690, 643], [720, 645]]) s += tuft(x, y, 1.4);
    return s;
  }
};
