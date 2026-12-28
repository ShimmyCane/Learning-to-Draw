/* Neighbours in the Sand: a fennec fox den and an ants' nest, side by side and never joined.
   Fennecs share big dens with other fennecs, not with ants (they eat ants and other insects). */
module.exports = {
  rc: { cat: "K", type: 94, level: 2, title: "Neighbours in the Sand", how: "", inspired: "Felix Continents" },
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
    const eye = (x, y, r) => E(x, y, r, r * 1.15, "small") + dot(x + r * 0.2, y, r * 0.62) + dot(x + r * 0.4, y - r * 0.3, r * 0.2, "#fff");
    // a worker ant seen from the side, facing right: head, long thorax, a tiny waist knot, pointed gaster; all six legs on the thorax
    const ant = (x, y, q, ang = 0, m = 1, wt) => { const T = at(x, y, q, ang, m), big = q > 0.9, W = wt || (big ? "bold" : "part");
      const leg = (p, w) => tube(T(p), [2.7 * q, 2 * q, 1.4 * q, 0.9 * q], w);
      let o = "";
      // far side legs
      o += leg([[8, 2], [24, -8], [36, 14], [44, 20]], "fine") + leg([[0, 4], [4, -6], [-2, 18], [6, 24]], "fine") + leg([[-8, 2], [-26, -12], [-40, 14], [-52, 22]], "fine");
      o += B(T([[-24, -2], [-32, -15], [-50, -20], [-68, -13], [-80, 4], [-64, 13], [-46, 14], [-30, 8]]), W);
      for (const u of [-46, -58, -68]) o += C(T([[u, -18 + (u < -60 ? 6 : 0)], [u - 5, -2], [u, 11 - (u < -60 ? 1 : 0)]]), "fine");
      o += B(T([[-26, 1], [-23, -10], [-18, -9], [-15, -1], [-20, 4]]), "part");
      o += B(T([[-16, -1], [-9, -8], [2, -10], [13, -11], [21, -3], [13, 6], [-2, 7], [-13, 4]]), W);
      // near legs
      o += leg([[12, 3], [30, 1], [38, 22], [50, 30]], "small") + leg([[2, 4], [15, 10], [14, 30], [25, 34]], "small") + leg([[-8, 4], [-18, -4], [-31, 25], [-44, 33]], "small");
      // head with jaws and elbowed feelers
      o += tube(T([[27, -20], [34, -38], [52, -40], [64, -30]]), [1.6 * q, 1.5 * q, 1.3 * q, 1.2 * q], "fine");
      o += B(T([[37, 2], [48, 4], [52, 10], [46, 9], [42, 12], [35, 8]]), "small");
      o += B(T([[17, -8], [21, -19], [31, -23], [41, -17], [46, -4], [43, 5], [33, 7], [22, 2]]), W);
      o += eye(...T([[31, -11]])[0], 4.6 * q) + tube(T([[37, -18], [50, -33], [62, -22], [72, -12]]), [2 * q, 1.7 * q, 1.5 * q, 1.4 * q], "small");
      return o; };
    const blade = (x, y, h, lean, w = 8) => P(sm([[x - w, y], [x - w * 0.6 + lean * 0.3, y - h * 0.55], [x + lean, y - h]], false).concat(sm([[x + lean, y - h], [x + w * 0.5 + lean * 0.4, y - h * 0.55], [x + w, y]], false)), "small") + C([[x, y - 4], [x + lean * 0.35, y - h * 0.6], [x + lean * 0.9, y - h * 0.93]], "fine");
    const pebble = (x, y, r, w = "fine") => B([[x - r, y], [x - r * 0.6, y - r * 0.6], [x + r * 0.3, y - r * 0.75], [x + r, y - r * 0.1], [x + r * 0.6, y + r * 0.5], [x - r * 0.4, y + r * 0.55]], w);
    const seed = (x, y, q, a) => { const T = at(x, y, q, a); return B(T([[-16, 0], [-7, -8], [6, -8], [17, 0], [6, 8], [-7, 8]]), "part") + C(T([[-11, 0], [0, -2], [12, 0]]), "fine"); };

    // ---- the fennec fox: ears as long as its face is tall, a small sharp muzzle, big dark eyes, a dark-tipped brush ----
    const foxHead = (x, y, q, shut, tilt = 0) => { const T = at(x, y, q, tilt), W = q > 0.7 ? "bold" : "part"; let o = "";
      for (const m of [1, -1]) { const M = p => T(p.map(([u, v]) => [u * m, v]));
        o += B(M([[-35, -6], [-55, -38], [-72, -76], [-75, -103], [-65, -108], [-44, -92], [-22, -64], [-8, -30], [-20, -18]]), W);
        o += B(M([[-34, -22], [-52, -48], [-65, -80], [-66, -97], [-48, -83], [-30, -59], [-19, -33]]), "small");
        for (const g of [[[-24, -28], [-36, -44], [-44, -62]], [[-22, -34], [-28, -50], [-40, -70]], [[-31, -27], [-45, -42], [-56, -66]]]) o += C(M(g), "fine"); }
      o += B(T([[0, -34], [20, -31], [34, -18], [40, 0], [50, 16], [37, 17], [40, 25], [24, 24], [13, 35], [7, 45], [0, 48], [-7, 45], [-13, 35], [-24, 24], [-40, 25], [-37, 17], [-50, 16], [-40, 0], [-34, -18], [-20, -31]]), W);
      for (const m of [1, -1]) { const M = p => T(p.map(([u, v]) => [u * m, v]));
        if (shut) o += C(M([[-26, -1], [-18, 5], [-9, 3]]), "part") + C(M([[-24, 3], [-28, 7]]), "fine");
        else { const [ex, ey] = T([[-17 * m, 0]])[0]; o += B(M([[-27, -2], [-20, -9], [-11, -6], [-8, 3], [-17, 7], [-25, 4]]), "small") + dot(ex, ey, 6.2 * q) + dot(ex + 2 * q, ey - 2.4 * q, 1.9 * q, "#fff"); }
        o += C(M([[-10, 5], [-10, 18], [-5, 34]]), "fine");                      // the dark tear line beside the muzzle
        o += C(M([[-10, 36], [-28, 36], [-44, 33]]), "fine") + C(M([[-10, 39], [-26, 44], [-40, 46]]), "fine");
        o += C(M([[0, 44], [-4, 46], [-9, 42]]), "fine"); }
      o += B(T([[-6, 37], [0, 35], [6, 37], [2, 43], [-2, 43]]), "small") + dot(...T([[0, 39]])[0], 3.2 * q);
      o += C(T([[-9, -24], [-4, -16], [0, -22], [4, -16], [9, -24]]), "fine");
      return o; };
    const brush = (p, q, w) => { let o = tube(p, [6 * q, 13 * q, 21 * q, 20 * q, 5 * q], w);
      const c = sm(p, false, 30), n = c.length;
      // the dark tip: a ragged edge, then close short hairs
      const at_ = (i, side) => { const a = c[i - 1], d = c[i + 1], l = Math.hypot(d[0] - a[0], d[1] - a[1]) || 1, ux = (d[0] - a[0]) / l, uy = (d[1] - a[1]) / l, h = (side * 17 * q) * Math.min(1, (n - i) / (n * 0.3)); return [c[i][0] - uy * h, c[i][1] + ux * h, ux, uy]; };
      const i0 = Math.floor(n * 0.73);
      o += L([-1, -0.5, 0, 0.5, 1].map((v, j) => { const [x, y, ux, uy] = at_(i0, v); return [x + ux * (j % 2) * 9 * q, y + uy * (j % 2) * 9 * q]; }), "small");
      for (let i = i0 + 3, j = 0; i < n - 4; i += 2, j++) for (const v of j % 2 ? [-0.6, 0, 0.6] : [-0.3, 0.3]) { const [x, y, ux, uy] = at_(i, v); o += L([[x, y], [x + ux * 9 * q, y + uy * 9 * q]], "small"); }
      for (const f of [0.25, 0.4, 0.55]) { const i = Math.floor(n * f); o += C([[c[i][0] - 6 * q, c[i][1] - 7 * q], [c[i][0] + 4 * q, c[i][1] - 2 * q], [c[i][0] + 12 * q, c[i][1] + 3 * q]], "fine"); }
      return o; };
    // sitting up, facing you: (x, y) is the middle of the head, the paws stand at y + 152q
    const sitter = (x, y, q) => { const T = at(x, y, q), W = q > 0.7 ? "bold" : "part"; let o = "";
      o += B(T([[-20, 30], [-30, 55], [-50, 86], [-60, 118], [-56, 142], [-38, 150], [0, 140], [38, 150], [56, 142], [60, 118], [50, 86], [30, 55], [20, 30]]), W);
      for (const m of [1, -1]) { const M = p => T(p.map(([u, v]) => [u * m, v]));
        o += C(M([[-34, 90], [-49, 108], [-46, 132], [-32, 146]]), "part") + B(M([[-52, 143], [-38, 139], [-26, 145], [-28, 152], [-50, 152]]), "part");
        o += B(M([[-22, 62], [-22, 100], [-18, 132], [-21, 146], [-16, 153], [-2, 153], [-1, 145], [-6, 134], [-5, 100], [-3, 70]]), "part") + L(M([[-13, 147], [-13, 153]]), "fine") + L(M([[-7, 147], [-7, 153]]), "fine"); }
      for (const g of [[[-16, 46], [-10, 62], [-7, 48]], [[-4, 56], [1, 72], [5, 56]], [[8, 46], [11, 62], [17, 47]]]) o += C(T(g), "fine");
      o += brush(T([[46, 122], [74, 130], [80, 148], [50, 156], [6, 154]]), q, W);
      return o + foxHead(x, y, q, false); };

    const pipe = (p, w) => ({ p, w });
    const room = (x, y, w, h) => [[x - w, y + h * 0.35], [x - w * 0.86, y - h * 0.5], [x - w * 0.4, y - h * 0.94], [x + w * 0.2, y - h], [x + w * 0.76, y - h * 0.66], [x + w, y + h * 0.05], [x + w * 0.84, y + h * 0.7], [x + w * 0.4, y + h * 0.82], [x - w * 0.4, y + h * 0.8], [x - w * 0.84, y + h * 0.74]];
    const dig = (pipes, rooms) => { let o = ""; for (const t of pipes) o += tube(t.p, t.w, "bold"); for (const r of rooms) o += B(room(...r), "edge"); for (const t of pipes) o += tube(t.p, t.w.map(h => h - 1.3), "bold", { w: 0 }); return o; };

    // ---- the night sky and the dunes ----
    s += B([[716, 196], [740, 204], [752, 228], [744, 254], [722, 266], [700, 262], [722, 250], [732, 230], [728, 210]], "part");
    for (const [x, y, r] of [[330, 215, 7], [446, 250, 5], [556, 205, 8], [648, 278, 5], [70, 236, 6]]) s += k.solid(k.starPts(x, y, r, r * 0.42), o_("fine"));
    for (const d of [[[292, 420], [380, 362], [452, 340], [470, 346], [540, 390], [610, 422]], [[470, 346], [492, 380], [486, 420]], [[540, 390], [640, 332], [708, 318], [796, 364]], [[708, 318], [716, 360], [756, 414]]]) s += C(d, "fine", { c: PREV });
    for (const [x, h, l] of [[58, 66, -6], [72, 94, 6], [88, 56, 20], [760, 74, -18], [776, 98, 2], [782, 56, 10]]) s += blade(x, 430, h, l, 6);

    // ---- the ground, with two separate front doors ----
    s += C([[52, 432], [130, 425], [240, 434], [338, 426]], "edge") + C([[414, 428], [500, 436], [566, 428]], "edge") + C([[714, 428], [756, 434], [798, 428]], "edge");
    s += C([[566, 428], [594, 408], [616, 388], [628, 384], [638, 394]], "bold") + C([[662, 394], [672, 384], [686, 388], [702, 410], [714, 428]], "bold");
    for (const [x, y, r] of [[588, 422, 6], [604, 408, 6], [618, 396, 4], [686, 400, 5], [698, 418, 6], [610, 424, 4], [676, 422, 4]]) s += pebble(x, y, r);
    for (const [x, y] of [[316, 420], [424, 422]]) s += pebble(x, y, 9) + pebble(x + 16, y + 3, 6);

    // ---- the foxes' den: one wide tunnel, one big soft room ----
    s += dig([pipe([[392, 464], [398, 492], [380, 532], [318, 580]], [30, 30, 30, 34])], [[246, 660, 194, 112]]);
    s += k.solid([[341, 420], [411, 420], [433, 480], [360, 480]], { w: 0, fill: "#fff" });
    s += C([[338, 426], [356, 436], [365, 458], [367.5, 478]], "bold") + C([[414, 428], [420, 444], [425, 460], [427, 479]], "bold");
    // ---- the ants' nest: thin tunnels, little rooms, a wall of sand between the neighbours ----
    const A = [pipe([[650, 396], [640, 470], [660, 540], [634, 640], [658, 736], [632, 810], [648, 868]], [12, 11, 11, 11, 11, 11, 11]),
      pipe([[648, 500], [610, 500], [576, 520]], [10, 10, 10]), pipe([[650, 576], [682, 592], [724, 606]], [10, 10, 10]), pipe([[640, 682], [600, 690], [566, 718]], [10, 10, 10]), pipe([[652, 746], [688, 764], [724, 786]], [10, 10, 10])];
    s += dig(A, [[548, 532, 76, 42], [732, 620, 64, 50], [544, 728, 82, 56], [730, 792, 64, 46]]);
    s += E(650, 394, 12, 5, "part");

    // one fox up listening, ears wide
    s += sitter(190, 300, 0.85);
    // one ant bringing a seed home
    s += ant(510, 404, 0.8) + seed(574, 398, 0.95, -16);

    // the mother asleep, chin on her paws and brush wrapped round
    s += B([[180, 726], [172, 686], [198, 644], [250, 620], [308, 626], [348, 654], [366, 698], [354, 732], [300, 736], [220, 736]], "bold");
    s += C([[354, 708], [344, 672], [314, 656], [282, 668], [266, 696], [270, 716]], "part") + C([[270, 716], [286, 722], [312, 722]], "small");
    for (const g of [[[232, 634], [244, 644], [250, 634]], [[268, 630], [280, 642], [290, 632]], [[308, 640], [316, 654], [328, 650]], [[216, 660], [228, 668], [232, 658]]]) s += C(g, "fine");
    s += brush([[356, 706], [344, 732], [296, 738], [240, 736], [200, 722]], 0.95, "bold");
    for (const x of [142, 186]) s += B([[x - 16, 733], [x - 13, 720], [x, 715], [x + 13, 720], [x + 16, 733], [x, 738]], "part") + L([[x - 5, 726], [x - 5, 737]], "fine") + L([[x + 5, 726], [x + 5, 737]], "fine");
    s += foxHead(166, 676, 0.92, true, -4);
    for (const [x, y, z] of [[240, 596, 15], [264, 570, 20]]) s += L([[x, y - z], [x + z * 0.8, y - z], [x, y], [x + z * 0.8, y]], "small");
    // her cub, wide awake
    s += sitter(396, 672, 0.43);

    // ---- in the ants' rooms ----
    for (const [x, y, a] of [[494, 549, 6], [522, 554, -8], [552, 551, 12], [582, 553, -4], [508, 533, -30], [540, 537, 26], [570, 535, -16]]) s += seed(x, y, 0.85, a);
    s += ant(548, 510, 0.52, 0, -1);
    const grub = (x, y, q, m) => { const T = at(x, y, q, 0, m); let o = B(T([[-18, 6], [-20, -6], [-10, -15], [6, -15], [18, -7], [19, 4], [12, 8], [8, 1], [2, -3], [-6, 0], [-9, 9]]), "part"); for (const [a, b] of [[[-18, -6], [-7, -1]], [[-10, -14], [-4, -2]], [[0, -16], [1, -4]], [[10, -13], [6, -2]]]) o += C(T([a, [(a[0] + b[0]) / 2 - 1, (a[1] + b[1]) / 2], b]), "fine"); return o + dot(...T([[14, 2]])[0], 1.6); };
    s += grub(712, 646, 1, 1) + grub(752, 648, 0.9, -1);
    for (const [x, y, a] of [[690, 624, 10], [702, 622, -30], [696, 613, 60]]) { const T = at(x, y, 1, a); s += B(T([[-9, 0], [-4, -5], [5, -5], [9, 0], [4, 5], [-5, 5]]), "small"); }
    s += ant(748, 608, 0.52);
    s += ant(540, 740, 0.9) + ant(602, 756, 0.4, 0, -1);
    // an empty ant room, begun for you
    s += faint([[688, 820], [774, 820]]) + faint([[708, 818], [714, 796], [732, 788], [750, 798], [754, 818]]);
    s += ant(648, 844, 0.34, 96);

    // ---- your part: dig on ----
    // the ants' tunnel carries on in dots to a room of your own
    s += dots(sm([[638, 882], [634, 908], [610, 928]], false), 12, 1.8) + dots(sm([[660, 882], [656, 920], [630, 944]], false), 12, 1.8);
    s += dots(sm([[610, 928], [556, 926], [510, 952], [522, 996], [596, 1008], [650, 984], [630, 944]], false), 14, 2);
    // and the foxes need one more room
    s += C([[140, 758], [126, 790], [128, 814]], "bold") + C([[212, 760], [198, 790], [200, 814]], "bold");
    s += dots(sm([[128, 824], [128, 842], [118, 858]], false), 12, 2) + dots(sm([[200, 824], [202, 842], [222, 856]], false), 12, 2);
    s += dots(sm([[118, 858], [72, 896], [62, 956], [100, 998], [210, 1010], [344, 1000], [412, 958], [398, 896], [322, 860], [222, 856]], false), 16, 2.2);
    s += faint([[104, 978], [372, 978]]);
    // small paw prints leading down
    for (const [x, y] of [[152, 776], [178, 794], [154, 814], [180, 836]]) { s += E(x, y, 5, 4, "fine"); for (const [u, v] of [[-6, -6], [0, -9], [6, -6]]) s += E(x + u, y + v, 2, 2.4, "fine"); }

    // ---- things in the sand ----
    s += tube([[456, 846], [478, 830], [502, 848], [528, 836], [552, 846]], [5, 7, 7, 6.5, 3.5], "part"); for (const [x, y] of [[470, 836], [486, 836], [500, 846], [514, 843]]) s += C([[x - 2, y - 7], [x + 2, y], [x - 1, y + 7]], "fine");
    for (const [x, y, r] of [[466, 470, 12], [770, 496, 9], [462, 620, 8], [462, 800, 14], [756, 900, 17], [440, 992, 9], [722, 990, 8], [70, 516, 14], [296, 494, 8], [770, 718, 7]]) s += pebble(x, y, r, r > 13 ? "small" : "fine");
    for (const [x, y] of [[90, 470], [200, 500], [296, 530], [470, 560], [460, 690], [780, 560], [760, 840], [430, 890], [480, 1000], [770, 962], [290, 800], [380, 810], [78, 830], [502, 450]]) s += dot(x, y, 1.6) + dot(x + 9, y + 5, 1.2) + dot(x - 3, y + 11, 1);
    return s;
  }
};
