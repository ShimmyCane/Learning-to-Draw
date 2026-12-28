/* An Ant's-Eye Burrow */
module.exports = {
  rc: { cat: "K", type: 94, level: 2, title: "An Ant's-Eye Burrow", how: "", inspired: "Felix Continents" },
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

    // ---- above ground: grass as tall as trees to an ant ----
    for (const [x, h, l] of [[70, 120, -16], [88, 154, 8], [108, 96, 30], [712, 100, -30], [732, 150, -6], [752, 118, 22], [772, 80, 24], [262, 56, 16], [276, 40, -10]]) s += blade(x, x === 108 || x === 712 || x === 732 ? 371 : 375, h, l);
    { // a daisy gone to seed head
      s += tube([[662, 372], [654, 310], [664, 252]], [3.4, 3, 2.6], "part");
      for (let i = 0; i < 14; i++) { const T = at(664, 250, 1, i * 360 / 14); s += B(T([[9, -4], [26, -7], [38, 0], [26, 7], [9, 4]]), "small"); }
      s += E(664, 250, 13, 13, "bold"); for (const [u, v] of [[-5, -4], [4, -5], [0, 3], [6, 4], [-6, 5]]) s += dot(664 + u, 250 + v, 1.3); }
    // the surface and the crumb mound with its door
    s += C([[52, 374], [140, 368], [250, 378], [352, 368]], "edge") + C([[498, 368], [600, 378], [700, 368], [798, 374]], "edge");
    s += C([[352, 368], [374, 354], [392, 332], [408, 322], [418, 332], [425, 340]], "bold") + C([[425, 340], [434, 330], [446, 322], [460, 332], [478, 354], [498, 368]], "bold");
    for (const [x, y, r] of [[376, 362, 6], [392, 348, 7], [406, 336, 5], [446, 336, 6], [462, 350, 7], [478, 362, 5], [394, 364, 4], [458, 364, 4]]) s += pebble(x, y, r);
    // one big ant bringing a seed home
    s += ant(230, 325, 1.5) + seed(346, 318, 1.6, -18);

    // ---- under ground: galleries with flat floors ----
    const tunnels = [
      [[[425, 354], [416, 394], [434, 432], [426, 478], [404, 530], [420, 590], [440, 640], [424, 694]], [17, 16, 15, 15, 15, 15, 15, 15]],
      [[[424, 440], [374, 458], [322, 452], [284, 474]], [13, 13, 13, 13]],
      [[[428, 500], [478, 528], [522, 522], [560, 548]], [13, 13, 13, 13]],
      [[[414, 570], [356, 594], [326, 640], [284, 660]], [13, 13, 13, 13]],
      [[[438, 636], [500, 660], [520, 706], [574, 724]], [13, 13, 13, 13]]];
    const room = (x, y, w, h) => [[x - w, y + h * 0.35], [x - w * 0.86, y - h * 0.5], [x - w * 0.4, y - h * 0.94], [x + w * 0.2, y - h], [x + w * 0.76, y - h * 0.66], [x + w, y + h * 0.05], [x + w * 0.84, y + h * 0.7], [x + w * 0.4, y + h * 0.82], [x - w * 0.4, y + h * 0.8], [x - w * 0.84, y + h * 0.74]];
    const rooms = [[188, 492, 118, 54], [640, 560, 130, 62], [196, 668, 130, 70], [648, 740, 112, 56]];
    for (const [p, w] of tunnels) s += tube(p, w, "bold");
    for (const r of rooms) s += B(room(...r), "edge");
    for (const [p, w] of tunnels) s += tube(p, w.map(h => h - 1.3), "bold", { w: 0 });
    s += E(425, 347, 14, 6, "part");
    // the seed store
    for (const [x, y, a] of [[118, 508, 6], [150, 512, -8], [184, 510, 12], [216, 514, -4], [134, 492, -30], [168, 494, 26], [202, 496, -16], [152, 476, 4], [186, 478, -24]]) s += seed(x, y, 1.05, a);
    s += ant(254, 500, 0.72, 0, -1);
    // the nursery: eggs, curled grubs, silk cocoons
    for (const [x, y, a] of [[552, 590, 10], [566, 596, -20], [580, 589, 40], [564, 583, 70], [548, 600, -50], [578, 601, 5]]) { const T = at(x, y, 1, a); s += B(T([[-9, 0], [-4, -5], [5, -5], [9, 0], [4, 5], [-5, 5]]), "small"); }
    const grub = (x, y, q, m) => { const T = at(x, y, q, 0, m); let o = B(T([[-18, 6], [-20, -6], [-10, -15], [6, -15], [18, -7], [19, 4], [12, 8], [8, 1], [2, -3], [-6, 0], [-9, 9]]), "part"); for (const [a, b] of [[[-18, -6], [-7, -1]], [[-10, -14], [-4, -2]], [[0, -16], [1, -4]], [[10, -13], [6, -2]]]) o += C(T([a, [(a[0] + b[0]) / 2 - 1, (a[1] + b[1]) / 2], b]), "fine"); return o + dot(...T([[14, 2]])[0], 1.6); };
    s += grub(616, 592, 1.15, 1) + grub(656, 594, 1, -1);
    for (const [x, y, a] of [[700, 590, -8], [736, 588, 14], [718, 570, -2]]) { const T = at(x, y, 1, a); s += B(T([[-19, 0], [-13, -10], [4, -11], [18, -4], [15, 7], [0, 10], [-13, 8]]), "part") + C(T([[9, -8], [12, 0], [9, 8]]), "fine"); }
    s += ant(626, 540, 0.72);
    // the queen: the biggest ant of all, with a worker to feed her
    s += ant(202, 682, 1.22) + ant(292, 700, 0.56, 0, -1);
    // one empty room, begun for you
    s += faint([[590, 766], [712, 766]]) + faint([[616, 764], [622, 738], [646, 730], [668, 740], [672, 764]]);
    // ---- keep digging: tunnels only started ----
    for (const [p, q] of [[[[424, 710], [412, 756], [430, 800], [418, 842]], 15], [[[180, 738], [170, 780], [190, 812]], 12], [[[666, 790], [690, 832], [672, 866]], 12]]) {
      const c = sm(p, false, 14), side = f => c.map((v, i) => { const a = c[Math.max(0, i - 1)], b = c[Math.min(c.length - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [v[0] - (b[1] - a[1]) / l * q * f, v[1] + (b[0] - a[0]) / l * q * f]; });
      for (const f of [-1, 1]) { const e = side(f), h = Math.floor(e.length / 2); s += k.line(e.slice(0, h), o_("bold")) + k.dotted(e.slice(h), 12, 1.8); } }
    s += ant(431, 744, 0.5, 96);
    // a new room, only started
    s += dots([[350, 900], [352, 866], [392, 846], [448, 850], [486, 874], [490, 900]], 14) + faint([[360, 906], [482, 906]]);
    // ---- things in the earth ----
    s += C([[140, 372], [128, 404], [142, 424], [126, 446]], "part") + C([[132, 408], [108, 416], [96, 434]], "fine") + C([[138, 420], [164, 430], [174, 446]], "fine");
    s += C([[690, 376], [710, 412], [700, 436], [724, 470]], "part") + C([[706, 416], [734, 422], [748, 442]], "fine") + C([[702, 434], [676, 448], [670, 470]], "fine");
    // a fossil shell and a worm
    { const sp = []; for (let i = 0; i <= 60; i++) { const a = i / 60 * 13, r = 34 * Math.exp(-i / 34); sp.push([588 + r * Math.cos(a), 434 + r * Math.sin(a)]); } s += E(588, 434, 35, 35, "part") + k.line(sp, o_("small")); for (let i = 0; i < 10; i++) { const T = at(588, 434, 1, i * 36); s += L(T([[24, 0], [34, 4]]), "fine"); } }
    s += tube([[84, 838], [108, 820], [134, 840], [162, 826], [186, 836]], [6, 8.5, 8.5, 8, 4.5], "part"); for (const [x, y] of [[100, 827], [114, 823], [128, 836], [142, 839], [156, 829]]) s += C([[x - 2, y - 8], [x + 2, y], [x - 1, y + 8]], "fine");
    for (const [x, y, r] of [[92, 590, 12], [300, 404, 9], [498, 396, 7], [770, 660, 16], [300, 772, 20], [112, 940, 24], [260, 896, 9], [344, 980, 13], [560, 868, 11], [586, 964, 22], [750, 912, 15], [770, 990, 9], [496, 992, 7], [72, 750, 8], [764, 490, 8]]) s += pebble(x, y, r, r > 15 ? "small" : "fine");
    for (const [x, y] of [[96, 420], [268, 420], [520, 462], [748, 620], [70, 690], [330, 556], [520, 788], [228, 848], [392, 912], [660, 920], [200, 980], [456, 956], [700, 990], [350, 840], [780, 806]]) s += dot(x, y, 1.6) + dot(x + 9, y + 5, 1.2) + dot(x - 3, y + 11, 1);
    return s;
  }
};
