/* The Bird That Bobs: an automaton box. One crank, a row of gears, a cam on each axle, a rod riding on each cam.
   The child adds the third cam, the last gear and a puppet for the empty stand. */
module.exports = {
  rc: { cat: "K", type: 100, level: 2, title: "The Bird That Bobs", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const { WT, INK, PREV } = k;
    let s = "";
    const H = { soft: false };
    const S = (p, w = WT.part, o = {}) => k.solid(p, Object.assign({ w }, o));
    const L = (p, w = WT.small, o = {}) => k.line(p, Object.assign({ w }, o));
    const C = (x, y, r, w = WT.small) => S(k.circ(x, y, r, 36), w);
    const G = (p, w = WT.fine, o = {}) => L(p, w, Object.assign({ c: PREV }, o));
    const R = (x0, y0, x1, y1, w = WT.part) => S([[x0, y0], [x1, y0], [x1, y1], [x0, y1]], w, H);
    const P = (cx, cy, r, a) => [cx + r * Math.cos(a * Math.PI / 180), cy + r * Math.sin(a * Math.PI / 180)];
    const axle = (x, y, r = 9) => C(x, y, r, WT.part) + k.dot(x, y, 3, INK);
    // a true gear: N teeth, module m (meshing gears touch at radius m*N/2), one tooth centred at angle a
    const gearPath = (cx, cy, N, m, a, from = 0, to = N) => {
      const rp = m * N / 2, p = 360 / N, o = [];
      for (let i = from; i < to; i++) for (const [u, r] of [[-0.34, rp - 1.2 * m], [-0.23, rp], [-0.13, rp + m], [0.13, rp + m], [0.23, rp], [0.34, rp - 1.2 * m]]) o.push(P(cx, cy, r, a + (i + u) * p));
      return o;
    };
    // the angle for gear B so that it meshes with gear A (B lies in direction th from A)
    const mesh = (aA, NA, th, NB) => { const f = (((aA - th) / (360 / NA)) % 1 + 1) % 1; return th + 180 - (360 / NB) * (f + 0.5); };
    const gear = (cx, cy, N, m, a, w = WT.bold, spokes = 5) => {
      const rp = m * N / 2; let o = S(gearPath(cx, cy, N, m, a), w, H);
      if (rp >= 55) { o += C(cx, cy, rp - 2.6 * m, WT.small); for (let i = 0; i < spokes; i++) o += C(...P(cx, cy, (rp - 2.6 * m) * 0.57, a + i * 360 / spokes), (rp - 2.6 * m) * 0.2, WT.small); }
      else o += C(cx, cy, rp * 0.55, WT.fine);
      return o + C(cx, cy, Math.min(16, rp * 0.34), WT.part) + axle(cx, cy, 7);
    };
    // where the child's gear goes: dotted tips and a centre cross
    const ghost = (cx, cy, N, m) => k.dotted(k.circ(cx, cy, m * N / 2 + m * 0.5, 60), 13, 2.6) + C(cx, cy, 8, WT.part) + G([[cx - 20, cy], [cx + 20, cy]], WT.small, H) + G([[cx, cy - 20], [cx, cy + 20]], WT.small, H);
    const bricks = (x0, y0, x1, y1, bw = 40, bh = 22) => { let o = R(x0, y0, x1, y1, WT.bold); for (let y = y0, j = 0; y < y1 - 2; y += bh, j++) { if (j) o += L([[x0, y], [x1, y]], WT.fine, H); for (let x = x0 + (j % 2 ? bw / 2 : bw); x < x1 - 4; x += bw) o += L([[x, y], [x, Math.min(y1, y + bh)]], WT.fine, H); } return o; };
    const rope = pts => L(pts, 5.5, H) + L(pts, 2, Object.assign({ c: "#fff" }, H));
    // a mouse gatekeeper; (x, y) = between the feet, g = facing (1 right), hand = where the paw reaches
    const mouse = (x, y, g, hand) => {
      const X = d => x + g * d, Q = a => a.map(([dx, dy]) => [X(dx), y + dy]);
      let o = S(k.ribbon(Q([[-18, -14], [-40, -6], [-48, -24], [-40, -42]]), [5, 4, 3, 1]), WT.part);
      o += S(k.earc(X(-10), y - 6, 13, 6, 0, 360), WT.part) + S(k.earc(X(14), y - 6, 13, 6, 0, 360), WT.part);
      o += S(Q([[-10, -68], [10, -68], [22, -36], [20, -12], [0, -6], [-22, -14], [-22, -40]]), WT.bold) + L(Q([[-20, -34], [20, -34]]), WT.small) + C(X(0), y - 34, 4, WT.fine);
      o += C(X(-16), y - 108, 15, WT.bold) + C(X(-16), y - 108, 8, WT.fine);
      o += S(Q([[-18, -92], [-6, -106], [12, -102], [26, -90], [38, -82], [24, -72], [6, -66], [-12, -72]]), WT.bold);
      o += k.dot(X(12), y - 90, 3.5, INK) + C(X(37), y - 82, 3.5, WT.small) + L(Q([[24, -78], [44, -70]]), WT.fine) + L(Q([[22, -76], [36, -62]]), WT.fine) + L(Q([[20, -72], [30, -72]]), WT.fine);
      o += S(Q([[-10, -108], [-2, -122], [12, -118], [18, -100], [2, -106]]), WT.part) + L(Q([[4, -120], [2, -132], [-12, -134]]), WT.part);
      if (hand) o += S(k.ribbon([[X(6), y - 56], [(X(6) + hand[0]) / 2, (y - 46 + hand[1]) / 2], hand], [9, 7, 6]), WT.part) + C(hand[0], hand[1], 7, WT.part);
      return o;
    };

    const m = 10, lid = 600, AY = 808, X = [170, 380, 590], IY = AY + Math.sqrt(130 * 130 - 105 * 105);
    // ---- the box ----
    s += R(60, lid, 700, 960, WT.edge) + R(76, lid + 22, 684, 944, WT.part);
    s += R(50, lid - 4, 712, lid + 22, WT.edge);
    for (const x of [90, 640]) s += S([[x - 16, 960], [x + 36, 960], [x + 28, 1000], [x + 10, 1016], [x - 8, 1000]], WT.bold);
    for (let x = 90; x < 690; x += 66) s += C(x, lid + 9, 3.5, WT.fine);
    s += G([[160, 985], [300, 980], [450, 988], [560, 982]], WT.small);
    // ---- the gear train (same way round: an idler between each pair) ----
    let a = 0; const ang = [], ia = [];
    const thD = Math.atan2(IY - AY, 105) * 180 / Math.PI, thU = -thD;
    for (let i = 0; i < 3; i++) { ang.push(a); if (i < 2) { const b = mesh(a, 14, thD, 12); ia.push(b); a = mesh(b, 12, thU, 14); } }
    s += gear(X[0], AY, 14, m, ang[0], WT.bold, 0) + gear(X[0] + 105, IY, 12, m, ia[0]) + gear(X[1], AY, 14, m, ang[1], WT.bold, 0) + gear(X[2], AY, 14, m, ang[2], WT.bold, 0);
    s += ghost(X[1] + 105, IY, 12, m);
    // the crank wheel outside the box
    const thc = 8, c = P(X[2], AY, m * 11, thc);
    s += R(684, c[1] - 14, c[0], c[1] + 14, WT.small) + gear(c[0], c[1], 8, m, mesh(ang[2], 14, thc, 8));
    s += S(k.ribbon([[c[0], c[1]], [c[0] + 34, c[1] + 40], [c[0] + 40, c[1] + 74]], [8, 7, 6]), WT.bold) + axle(c[0], c[1]) + R(c[0] + 14, c[1] + 70, c[0] + 66, c[1] + 90, WT.bold);
    s += G(k.earc(c[0], c[1], 92, 92, 20, 75), WT.small);

    // ---- cams: round off-centre, egg/snail, and yours ----
    const cam1 = []; for (let t = 0; t < 360; t += 15) cam1.push(P(X[0], AY - 18, 46, t));
    const cam2 = []; for (let t = 0; t < 360; t += 15) { const u = ((t - 270) % 360 + 360) % 360; cam2.push(P(X[1], AY, 36 + 34 * Math.pow((1 + Math.cos(u * Math.PI / 180)) / 2, 2), t)); }
    s += S(cam1, WT.edge) + L(k.earc(X[0], AY - 18, 36, 36, 0, 360), WT.fine) + axle(X[0], AY, 11);
    s += S(cam2, WT.edge) + axle(X[1], AY, 11);
    for (let t = 20; t < 360; t += 40) s += L([P(X[1], AY, 22, t), P(X[1], AY, 30, t + 12)], WT.fine, H);
    s += k.dotted(k.circ(X[2], AY, 50, 40), 12, 2.6) + axle(X[2], AY, 11);

    // ---- rollers, rods and guides ----
    const tops = [AY - 64, AY - 70, AY - 66];
    const follower = (x, top, up) => R(x - 7, up, x + 7, top - 14, WT.part) + C(x, top - 14, 14, WT.bold) + axle(x, top - 14, 4) + R(x - 20, lid - 18, x + 20, lid - 4, WT.part) + R(x - 16, lid + 22, x + 16, lid + 40, WT.part);
    s += follower(X[0], tops[0], 500) + follower(X[1], tops[1], 418) + follower(X[2], tops[2], 488);

    // ---- puppet 1: a fish leaping from tin waves ----
    s += S([[88, 470], [110, 440], [156, 430], [192, 448], [216, 430], [222, 476], [194, 468], [166, 492], [118, 496]], WT.edge);
    s += C(116, 460, 9, WT.part) + k.dot(114, 459, 4, INK) + L([[88, 472], [104, 476], [112, 484]], WT.part) + L([[138, 440], [130, 462], [140, 488]], WT.small);
    for (const [x, y] of [[160, 455], [178, 466], [158, 476], [178, 446]]) s += L(k.earc(x, y, 8, 8, -80, 80), WT.fine);
    s += R(164, 490, 176, 506, WT.small);
    for (const [y, x0] of [[548, 70], [572, 84]]) { const w = [[x0, lid - 4], [x0, y]]; for (let i = 0; i < 4; i++) w.push([x0 + 17 + i * 34, y - 18], [x0 + 34 + i * 34, y]); w.push([x0 + 136, lid - 4]); s += S(w, WT.part, H); }
    for (const [x, y] of [[84, 440], [214, 510], [86, 500]]) s += S([[x, y - 9], [x + 6, y + 3], [x, y + 8], [x - 6, y + 3]], WT.small);

    // ---- puppet 2: the bird, wings hinged to two posts, body pushed by the rod ----
    const bx = 380, by = 366;
    for (const g of [-1, 1]) {
      const X2 = d => bx + g * d * 0.9;
      s += R(X2(156) - 7, by - 34, X2(156) + 7, lid - 4, WT.bold);
      const wing = [[X2(30), by - 18], [X2(72), by - 70], [X2(120), by - 80], [X2(172), by - 46], [X2(148), by - 40], [X2(156), by - 20], [X2(122), by - 30], [X2(118), by - 6], [X2(90), by - 14], [X2(76), by + 14], [X2(34), by + 14]];
      s += S(wing, WT.edge) + L([[X2(40), by - 6], [X2(90), by - 48], [X2(156), by - 46]], WT.small);
      s += C(X2(156), by - 34, 8, WT.part) + k.dot(X2(156), by - 34, 3, INK) + C(X2(34), by - 2, 6, WT.part);
      s += G(k.earc(X2(156), by - 34, 128, 128, g > 0 ? 130 : 20, g > 0 ? 160 : 50), WT.small);
    }
    // tail, body, head
    for (const d of [-26, 0, 26]) s += S(k.ribbon([[bx + d * 0.3, by + 34], [bx + d, by + 66], [bx + d * 1.5, by + 90]], [8, 12, 5]), WT.part);
    s += S([[bx - 36, by - 14], [bx - 20, by - 40], [bx + 20, by - 40], [bx + 36, by - 14], [bx + 34, by + 22], [bx + 16, by + 48], [bx - 16, by + 48], [bx - 34, by + 22]], WT.edge);
    for (const [x, y] of [[-14, 0], [14, 0], [0, 14], [-14, 28], [14, 28]]) s += L(k.earc(bx + x, by + y, 9, 8, 20, 160), WT.small);
    s += C(bx, by - 62, 34, WT.edge);
    for (const [d, h] of [[-12, 118], [2, 130], [16, 116]]) s += S(k.ribbon([[bx + d * 0.3, by - 94], [bx + d, by - h]], [3, 5]), WT.small) + C(bx + d, by - h - 4, 6, WT.small);
    for (const g of [-1, 1]) s += C(bx + g * 13, by - 68, 9, WT.part) + k.dot(bx + g * 12, by - 67, 4.5, INK);
    s += S([[bx - 10, by - 54], [bx + 10, by - 54], [bx, by - 34]], WT.part, H);
    // feet on the rod's plate
    s += R(bx - 26, by + 52, bx + 26, by + 62, WT.part) + L([[bx - 12, by + 46], [bx - 14, by + 52]], WT.part, H) + L([[bx + 12, by + 46], [bx + 14, by + 52]], WT.part, H);

    // ---- puppet 3: yours ----
    s += S(k.earc(590, 484, 56, 10, 0, 360), WT.bold) + G([[590, 474], [590, 440]], WT.small, H) + C(590, 430, 10, WT.fine);
    s += k.dotted([[562, 300], [590, 284], [618, 300]], 14, 2) + k.dotted([[590, 284], [590, 314]], 14, 2);

    // ---- cam ideas and what each does ----
    const idea = (x, y, kind) => { const o = []; for (let t = 0; t < 360; t += 12) { const r = kind === 0 ? 20 + 8 * Math.pow(Math.max(0, Math.cos((t - 270) * Math.PI / 180)), 3) : kind === 1 ? 19 + 8 * Math.abs(Math.cos(t * 1.5 * Math.PI / 180)) : 14 + t / 22; o.push(P(x, y, r, t)); } return S(o, WT.part, kind === 2 ? H : {}) + axle(x, y, 4); };
    s += idea(752, 300, 0) + idea(752, 388, 1) + idea(752, 480, 2);
    return s;
  }
};
