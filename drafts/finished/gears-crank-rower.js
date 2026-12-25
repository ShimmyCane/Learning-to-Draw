/* The Clockwork Rowboat. A drive gear turns two crank gears (both the same way). Each crank pin holds the top of
   an oar; the oar slides through a swivel on the hull, so the blade goes round a rowing loop in the water.
   The child draws the drive gear, the second oar, and whatever rides in the sky. */
module.exports = {
  rc: { cat: "K", type: 97, level: 2, title: "The Clockwork Rowboat", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const { WT, INK, PREV } = k;
    let s = "";
    const H = { soft: false };
    const S = (p, w = WT.part, o = {}) => k.solid(p, Object.assign({ w }, o));
    const L = (p, w = WT.small, o = {}) => k.line(p, Object.assign({ w }, o));
    const C = (x, y, r, w = WT.small) => S(k.circ(x, y, r, 30), w);
    const G = (p, w = WT.fine, o = {}) => L(p, w, Object.assign({ c: PREV }, o));
    const rivet = (x, y, r = 3) => C(x, y, r, WT.fine);
    const rad = a => a * Math.PI / 180, pol = (x, y, r, a) => [x + r * Math.cos(rad(a)), y + r * Math.sin(rad(a))];
    const arrow = (cx, cy, r, a0, a1, w = WT.part) => { const p = k.earc(cx, cy, r, r, a0, a1), e = p[p.length - 1], t = a1 + (a1 > a0 ? 90 : -90);
      return L(p, w) + L([pol(e[0], e[1], 11, t + 150), e, pol(e[0], e[1], 11, t - 150)], w, H); };
    // true involute-like teeth: module m, so gears of one module mesh
    const M = 9;
    const gear = (x, y, n, ph) => { const R = M * n / 2, ro = R + M * 0.85, ri = R - M * 1.05, q = 360 / n, o = [];
      for (let i = 0; i < n; i++) { const a = ph + i * q; for (const [d, r] of [[-0.33, ri], [-0.16, ro], [0.16, ro], [0.33, ri], [0.5, ri - 0.3]]) o.push(pol(x, y, r, a + d * q)); }
      return o; };

    const WY = 545, E = 56, DROP = 150, LEN = 345;       // crank centre, pin radius, swivel depth, oar length
    const XA = 267, XB = 555, N = 20, ND = 12, XD = 411; // two crank gears and the drive gear between them
    const PY = WY + DROP, WATER = PY + 178, PIN = 118;   // PIN: crank angle (screen degrees) of both pins
    const tipAt = (cx, a) => { const A = pol(cx, WY, E, a), dx = cx - A[0], dy = PY - A[1], l = Math.hypot(dx, dy); return [cx + dx / l * (LEN - l), PY + dy / l * (LEN - l)]; };

    // ---- sky ----
    const cloud = (x, y, z) => S([...k.earc(x - 30 * z, y, 20 * z, 16 * z, 90, 270), ...k.earc(x - 4 * z, y - 14 * z, 24 * z, 20 * z, 190, 340), ...k.earc(x + 30 * z, y - 1, 22 * z, 17 * z, 270, 450)], WT.small, H);
    s += cloud(130, 250, 1) + cloud(580, 225, 0.8);
    const gull = (x, y, z) => L([[x - 22 * z, y - 4 * z], [x - 11 * z, y - 10 * z], [x, y], [x + 11 * z, y - 10 * z], [x + 22 * z, y - 4 * z]], WT.part);
    s += gull(230, 300, 1) + gull(275, 270, 0.7) + gull(540, 310, 0.8);
    // lighthouse on its rock, far off
    s += S([[692, 424], [704, 300], [736, 300], [748, 424]], WT.part, H) + S([[699, 344], [741, 344], [744, 372], [696, 372]], WT.small, H) + S([[698, 282], [742, 282], [742, 300], [698, 300]], WT.part, H) + S([[708, 256], [732, 256], [732, 282], [708, 282]], WT.small, H) + L([[720, 256], [720, 282]], WT.fine) + S([[702, 256], [720, 234], [738, 256]], WT.part, H) + S([[712, 424], [712, 402], [720, 394], [728, 402], [728, 424]], WT.small);
    for (const [a, b] of [[[748, 262], [780, 254]], [[746, 274], [776, 282]], [[692, 262], [664, 254]]]) s += L([a, b], WT.fine);
    s += S([[656, 446], [672, 428], [694, 422], [752, 422], [772, 432], [796, 446]], WT.part);
    // horizon
    s += G([[50, 446], [800, 446]], WT.small, H) + G([[60, 468], [130, 468]]) + G([[640, 476], [760, 476]]) + G([[320, 462], [380, 462]]);

    // ---- mast and flag behind the drive ----
    s += S([[406, 250], [416, 250], [417, 650], [405, 650]], WT.part, H) + C(411, 244, 7, WT.part);
    s += S([[416, 256], [452, 262], [486, 254], [520, 266], [498, 280], [522, 298], [486, 294], [452, 306], [416, 300]], WT.bold);
    s += S(k.gearPts(456, 280, 11, 8), WT.small, H) + C(456, 280, 4);
    s += L([[411, 258], [200, 645]], WT.fine, H) + L([[411, 258], [640, 645]], WT.fine, H);

    // ---- the hull ----
    const hull = [[60, 612], [96, 630], [130, 646], [640, 646], [704, 640], [752, 618], [794, 590], [790, 650], [760, 740], [720, 820], [660, 878], [580, 912], [420, 926], [260, 918], [170, 892], [112, 830], [82, 740]];
    s += S(hull, WT.edge);
    s += L([[68, 630], [130, 662], [400, 664], [640, 662], [710, 655], [790, 608]], WT.bold);
    for (const p of [[[84, 700], [200, 716], [420, 720], [640, 716], [772, 690]], [[98, 768], [220, 790], [420, 794], [630, 788], [740, 760]], [[126, 836], [250, 860], [420, 866], [600, 856], [690, 832]]]) s += L(p, WT.part);
    for (const [x, y] of [[180, 718], [330, 792], [480, 720], [620, 790], [240, 862], [540, 862], [700, 716]]) s += L([[x, y - 24], [x + 2, y - 2]], WT.small) + rivet(x - 8, y - 6, 2) + rivet(x + 9, y - 6, 2);
    s += C(150, 690, 20, WT.bold) + C(150, 690, 12, WT.fine);
    // figurehead: a curled prow
    s += S(k.ribbon([[776, 604], [789, 572], [782, 550], [764, 552], [760, 570], [772, 576]], [9, 8, 7, 6, 5, 2]), WT.bold);

    // ---- A-frames that carry the gears ----
    for (const x of [XA, XD, XB]) s += S([[x - 30, 646], [x - 8, WY], [x + 8, WY], [x + 30, 646], [x + 17, 646], [x, WY + 34], [x - 17, 646]], WT.part, H);
    s += S([[150, 634], [672, 634], [672, 650], [150, 650]], WT.part, H); for (let x = 164; x < 670; x += 38) s += rivet(x, 642, 2.5);

    // ---- crank gears (turn anticlockwise) ----
    // contact with the drive gear at 0 deg of gear A and 180 deg of gear B
    const PHA = 0, phD = 180 - (0.5 - 0) * 360 / ND, uB = (((0 - phD) / (360 / ND)) % 1 + 1) % 1, PHB = 180 - (0.5 - uB) * 360 / N;
    const crank = (x, ph) => { let o = S(gear(x, WY, N, ph), WT.edge, H) + C(x, WY, M * N / 2 - 17, WT.part);
      for (let a = 30; a < 360; a += 90) o += S(k.smooth([...k.earc(x, WY, 60, 60, a, a + 60), ...k.earc(x, WY, 30, 30, a + 52, a + 8), pol(x, WY, 60, a)], 2), WT.small, H);
      return o + C(x, WY, 15, WT.part) + C(x, WY, 5, WT.part); };
    s += crank(XA, PHA) + crank(XB, PHB);
    s += arrow(XA, WY, 112, 228, 188) + arrow(XB, WY, 112, 352, 312);

    // ---- the empty drive axle: the child's gear ----
    s += k.dotted(gear(XD, WY, ND, phD).concat([gear(XD, WY, ND, phD)[0]]), 9, 1.9);
    s += C(XD, WY, 13, WT.bold) + C(XD, WY, 5, WT.part);
    for (const [a, b] of [[[XD - 26, WY], [XD - 17, WY]], [[XD + 17, WY], [XD + 26, WY]], [[XD, WY - 26], [XD, WY - 17]], [[XD, WY + 17], [XD, WY + 26]]]) s += L([a, b], WT.part, H);

    // ---- the water (the boat sits in it) ----
    const sea = (y, amp, step, ph) => { const o = []; for (let x = 50; x <= 800; x += step / 4) o.push([x, y + amp * Math.sin((x + ph) / step * 2 * Math.PI)]); return o; };
    s += S(sea(WATER, 7, 92, 0).concat([[800, 1018], [50, 1018]]), WT.bold, { c: "#fff", soft: false });
    s += L(sea(WATER, 7, 92, 0), WT.bold);

    // ---- the rowing loops, to trace ----
    const loop = cx => { const o = []; for (let a = 0; a <= 360; a += 6) o.push(tipAt(cx, a)); return o; };
    s += k.dotted(loop(XA), 11, 1.8) + k.dotted(loop(XB), 11, 2.1);
    // ---- oar A, finished ----
    const oar = cx => { const A = pol(cx, WY, E, PIN), T = tipAt(cx, PIN), l = Math.hypot(T[0] - A[0], T[1] - A[1]), u = [(T[0] - A[0]) / l, (T[1] - A[1]) / l], at = (d, v) => [A[0] + u[0] * d - u[1] * v, A[1] + u[1] * d + u[0] * v];
      let o = S([at(0, -6), at(l - 95, -6), at(l - 95, 6), at(0, 6)], WT.bold, H);
      o += S([at(l - 98, -7), at(l - 70, -17), at(l - 24, -20), at(l - 4, -13), at(l, 0), at(l - 4, 13), at(l - 24, 20), at(l - 70, 17), at(l - 98, 7)], WT.edge) + L([at(l - 96, 0), at(l - 8, 0)], WT.small);
      o += L([at(16, -6), at(16, 6)], WT.small) + L([at(26, -6), at(26, 6)], WT.small);
      return o; };
    const swivel = cx => C(cx, PY, 19, WT.bold) + rivet(cx - 11, PY + 10, 2.5) + rivet(cx + 11, PY + 10, 2.5) + rivet(cx, PY - 13, 2.5);
    const clasp = cx => { const A = pol(cx, WY, E, PIN), l = Math.hypot(cx - A[0], PY - A[1]), u = [(cx - A[0]) / l, (PY - A[1]) / l], p = (d, v) => [cx + u[0] * d - u[1] * v, PY + u[1] * d + u[0] * v];
      return S([p(-11, -10), p(11, -10), p(11, 10), p(-11, 10)], WT.part, H) + rivet(cx, PY, 3); };
    const pin = cx => { const [x, y] = pol(cx, WY, E, PIN); return C(x, y, 11, WT.bold) + C(x, y, 4, WT.part); };
    s += swivel(XA) + oar(XA) + clasp(XA) + pin(XA);
    s += swivel(XB) + pin(XB) + C(XB, PY, 5, WT.part) + k.dot(...tipAt(XB, PIN), 6, INK);

    // ---- the captain at the stern, watching the gears ----
    s += S([[78, 634], [80, 590], [94, 566], [120, 566], [134, 590], [138, 640]], WT.bold);
    s += L([[107, 584], [107, 636]], WT.small) + rivet(116, 596, 2.5) + rivet(116, 614, 2.5);
    s += C(107, 540, 30, WT.bold);
    s += C(99, 533, 7.5, WT.small) + C(121, 533, 7.5, WT.small) + k.dot(102, 534, 3.5, INK) + k.dot(124, 534, 3.5, INK);
    s += S([[104, 545], [128, 544], [147, 552], [128, 560], [106, 558]], WT.part) + L([[108, 551], [144, 552]], WT.fine);
    s += S([[76, 518], [86, 496], [108, 488], [130, 496], [138, 518]], WT.bold) + S([[72, 516], [142, 516], [146, 524], [72, 524]], WT.part, H) + S(k.starPts(108, 504, 9, 4), WT.fine, H);
    s += S(k.ribbon([[122, 586], [144, 600], [164, 584]], [9, 7, 5]), WT.part);
    s += S([[154, 574], [204, 556], [209, 570], [160, 588]], WT.part, H) + L([[182, 564], [187, 578]], WT.small);

    // ---- under the sea ----
    for (const [y, ph] of [[922, 30], [958, 70]]) for (const x0 of [60, 190, 330, 480, 620, 720]) s += L(sea(y, 4, 60, ph).filter(p => p[0] >= x0 + (ph % 40) && p[0] <= x0 + 58 + (ph % 40)), WT.small);
    const fish = (x, y, z, d) => S([[x + 30 * z * d, y], [x + 12 * z * d, y - 14 * z], [x - 14 * z * d, y - 9 * z], [x - 22 * z * d, y - 2 * z], [x - 36 * z * d, y - 13 * z], [x - 32 * z * d, y], [x - 36 * z * d, y + 13 * z], [x - 22 * z * d, y + 2 * z], [x - 14 * z * d, y + 9 * z], [x + 12 * z * d, y + 14 * z]], WT.part) + C(x + 17 * z * d, y - 3 * z, 4 * z) + k.dot(x + 18 * z * d, y - 3 * z, 2 * z, INK) + L([[x + 6 * z * d, y - 10 * z], [x + 2 * z * d, y], [x + 6 * z * d, y + 10 * z]], WT.fine);
    s += fish(92, 990, 1, 1) + fish(420, 985, 0.8, -1) + fish(742, 960, 1.1, -1) + C(128, 972, 5) + C(134, 956, 3.5) + C(704, 942, 4);
    for (const x of [200, 222, 640]) s += S(k.ribbon([[x, 1012], [x - 9, 996], [x + 6, 980], [x - 4, 962]], [6, 5, 3.5, 1]), WT.small);
    return s;
  }
};
