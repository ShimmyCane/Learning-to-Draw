/* The Belt Bakery: a windmill cut open. The sails turn the top pulley; a straight belt carries the turn down
   (same way round), a crossed belt sends it left to the dough pounder (the other way round), and a crank on
   another wheel shakes the flour sieve. The child adds the last belt, the oven fan's blades and the arrows. */
module.exports = {
  rc: { cat: "K", type: 98, level: 2, title: "The Belt Bakery", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const { WT, INK, PREV } = k;
    let s = "";
    const H = { soft: false };
    const S = (p, w = WT.part, o = {}) => k.solid(p, Object.assign({ w }, o));
    const L = (p, w = WT.small, o = {}) => k.line(p, Object.assign({ w }, o));
    const C = (x, y, r, w = WT.small) => S(k.circ(x, y, r, 40), w);
    const G = (p, w = WT.fine) => L(p, w, { c: PREV, soft: false });
    const rivet = (x, y, r = 3) => C(x, y, r, WT.fine);
    const rad = a => a * Math.PI / 180, pol = (x, y, r, a) => [x + r * Math.cos(rad(a)), y + r * Math.sin(rad(a))];
    const arrow = (cx, cy, r, a0, a1) => { const p = k.earc(cx, cy, r, r, a0, a1), e = p[p.length - 1], t = a1 + (a1 > a0 ? 90 : -90);
      return L(p, WT.bold) + L([pol(e[0], e[1], 12, t + 150), e, pol(e[0], e[1], 12, t - 150)], WT.bold, H); };
    // the two sides of a belt round pulleys a and b, [x, y, r]; crossed swaps sides
    const belt = (a, b, crossed) => [1, -1].map(g => {
      const dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy), th = Math.atan2(dy, dx);
      const al = Math.acos((a[2] - (crossed ? -b[2] : b[2])) / d), na = th + g * al, nb = crossed ? na + Math.PI : na;
      return [[a[0] + a[2] * Math.cos(na), a[1] + a[2] * Math.sin(na)], [b[0] + b[2] * Math.cos(nb), b[1] + b[2] * Math.sin(nb)]];
    });
    // a belt drawn as a flat leather band with stitches
    const band = (a, b, crossed) => belt([a[0], a[1], a[2] + 1], [b[0], b[1], b[2] + 1], crossed).map(([p, q]) => {
      const dx = q[0] - p[0], dy = q[1] - p[1], l = Math.hypot(dx, dy), nx = -dy / l * 5, ny = dx / l * 5;
      let o = S([[p[0] + nx, p[1] + ny], [q[0] + nx, q[1] + ny], [q[0] - nx, q[1] - ny], [p[0] - nx, p[1] - ny]], WT.part, H);
      for (let t = 14; t < l - 8; t += 14) { const x = p[0] + dx * t / l, y = p[1] + dy * t / l; o += L([[x - dx / l * 3, y - dy / l * 3], [x + dx / l * 3, y + dy / l * 3]], WT.fine, H); }
      return o;
    }).join("");
    const pulley = (x, y, r, spokes = 4, a0 = 45) => { let o = C(x, y, r + 5, WT.edge) + C(x, y, r - 3, WT.part) + C(x, y, r - 12, WT.small);
      for (let i = 0; i < spokes; i++) { const a = a0 + i * 360 / spokes; o += S([pol(x, y, 10, a - 30), pol(x, y, r - 12, a - 6), pol(x, y, r - 12, a + 6), pol(x, y, 10, a + 30)], WT.small, H); }
      return o + C(x, y, 13, WT.part) + C(x, y, 5, WT.part); };

    const P0 = [425, 340, 44], P1 = [425, 545, 64], P1b = [425, 545, 34], P2 = [205, 640, 52], P3 = [645, 640, 52], P4 = [580, 850, 50];

    // ---- sky ----
    const cloud = (x, y, z) => S([...k.earc(x - 30 * z, y, 20 * z, 16 * z, 90, 270), ...k.earc(x - 4 * z, y - 14 * z, 24 * z, 20 * z, 190, 340), ...k.earc(x + 30 * z, y - 1, 22 * z, 17 * z, 270, 450)], WT.small, H);
    s += cloud(120, 390, 1) + cloud(720, 350, 0.9);
    s += L([[668, 232], [679, 224], [690, 234], [701, 224], [712, 232]], WT.part);

    // ---- the tower, cut open ----
    s += S([[118, 990], [184, 470], [250, 300], [600, 300], [666, 470], [732, 990]], WT.edge, H);
    s += S([[144, 978], [208, 478], [266, 318], [584, 318], [642, 478], [706, 978]], WT.part, H);
    // bricks in the cut walls
    const wx = (y, sg) => { const a = y < 470 ? [250 - (y - 300) * 66 / 170, 266 - (y - 318) * 58 / 160] : [184 - (y - 470) * 66 / 520, 208 - (y - 478) * 64 / 500]; return sg > 0 ? a : [850 - a[0], 850 - a[1]]; };
    for (let y = 340, i = 0; y < 975; y += 26, i++) for (const sg of [1, -1]) { const [a, b] = wx(y, sg); s += L([[a, y], [b, y]], WT.small, H) + L([[(a + b) / 2, y], [(a + b) / 2, y - (y > 340 ? 26 : 16)]], WT.fine, H); }
    // cap
    s += S([[232, 300], [262, 262], [330, 236], [425, 226], [520, 236], [588, 262], [618, 300]], WT.edge);
    s += L([[262, 280], [425, 262], [588, 280]], WT.small);
    // floor and base
    s += S([[92, 978], [758, 978], [758, 996], [92, 996]], WT.edge, H);
    for (let x = 70; x < 800; x += 44) s += L([[x, 1012], [x + 8, 1000], [x + 12, 1012], [x + 20, 1004]], WT.fine, H);

    // ---- beams carrying the axles ----
    const beam = (x0, x1, y) => { let o = S([[x0, y - 9], [x1, y - 9], [x1, y + 9], [x0, y + 9]], WT.part, H); o += G([[x0 + 20, y - 2], [x0 + 70, y - 3]]) + G([[x1 - 90, y + 3], [x1 - 30, y + 2]]); return o; };
    s += beam(239, 611, P0[1]) + beam(200, 650, P1[1]) + beam(188, 250, P2[1]) + beam(600, 662, P3[1]) + beam(160, 690, P4[1]);

    // ---- the sails, on the same axle as the top pulley ----
    for (const a of [-163, -17]) {
      const at = (d, v) => [P0[0] + d * Math.cos(rad(a)) - v * Math.sin(rad(a)), P0[1] + d * Math.sin(rad(a)) + v * Math.cos(rad(a))];
      const g = a < -90 ? 1 : -1;
      s += S([at(70, -5), at(246, -5), at(246, 5), at(70, 5)], WT.part, H);
      s += S([at(100, g * 5), at(244, g * 5), at(244, g * 52), at(100, g * 40)], WT.bold, H);
      for (let d = 126; d < 244; d += 27) s += L([at(d, g * 5), at(d, g * (40 + (d - 100) * 0.075))], WT.small, H);
      s += L([at(100, g * 23), at(244, g * 29)], WT.small, H);
      s += S([at(0, -7), at(74, -7), at(74, 7), at(0, 7)], WT.part, H);
    }

    // ---- belts and wheels ----
    s += pulley(...P0, 4, 20) + pulley(P1[0], P1[1], P1[2], 6, 0);
    s += pulley(P2[0], P2[1], P2[2], 4, 30) + pulley(P3[0], P3[1], P3[2], 5, 10);
    s += band(P0, P1, false);
    s += C(P0[0], P0[1], 13, WT.part) + C(P0[0], P0[1], 5, WT.part);
    s += C(P1b[0], P1b[1], 37, WT.bold) + C(P1b[0], P1b[1], 27, WT.fine);
    s += band(P1b, P2, true) + band(P1b, P3, false);
    s += C(P1[0], P1[1], 13, WT.bold) + C(P1[0], P1[1], 5, WT.part);
    for (const P of [P2, P3]) s += C(P[0], P[1], 13, WT.part) + C(P[0], P[1], 5, WT.part);

    // ---- the dough pounder: a crank pin on the left wheel drives a stamper in a guide ----
    const A = pol(P2[0], P2[1], 34, 135), PX = 210, PY = 790;
    s += L([A, [PX, PY]], 11, H) + L([A, [PX, PY]], 6.5, { c: "#fff", soft: false });
    s += C(A[0], A[1], 9, WT.bold) + rivet(...A);
    s += S([[PX - 9, PY], [PX + 9, PY], [PX + 9, 880], [PX - 9, 880]], WT.part, H) + C(PX, PY, 8, WT.bold) + rivet(PX, PY);
    s += S([[PX - 26, 810], [PX - 10, 810], [PX - 10, 828], [PX - 26, 828]], WT.part, H) + S([[PX + 10, 810], [PX + 26, 810], [PX + 26, 828], [PX + 10, 828]], WT.part, H);
    s += S([[PX - 24, 878], [PX + 24, 878], [PX + 24, 904], [PX - 24, 904]], WT.bold, H);
    s += S([[160, 930], [176, 908], [200, 900], [214, 910], [236, 900], [258, 916], [262, 932]], WT.part);
    s += S([[150, 926], [272, 926], [258, 978], [164, 978]], WT.edge, H) + L([[154, 942], [268, 942]], WT.small, H) + L([[159, 962], [263, 962]], WT.small, H);

    // ---- the flour sieve, shaken by a crank on the right wheel ----
    const B = pol(P3[0], P3[1], 34, 115), SX = 520, SY = 716;
    s += L([B, [SX + 56, SY]], 11, H) + L([B, [SX + 56, SY]], 6.5, { c: "#fff", soft: false });
    s += C(B[0], B[1], 9, WT.bold) + rivet(...B);
    for (const x of [SX - 42, SX + 42]) s += L([[x, 620], [x, SY - 14]], WT.small, H) + rivet(x, 620);
    for (const x of [SX - 50, SX + 50]) s += S([[x - 3, 554], [x + 3, 554], [x + 3, 612], [x - 3, 612]], WT.part, H) + rivet(x, 547);
    s += beam(SX - 62, SX + 62, 620);
    s += S([[SX - 56, SY - 16], [SX + 56, SY - 16], [SX + 44, SY + 18], [SX - 44, SY + 18]], WT.bold, H) + C(SX + 56, SY, 7, WT.bold);
    for (let x = SX - 38; x <= SX + 38; x += 13) s += L([[x, SY - 14], [x - 8, SY + 16]], WT.fine, H) + L([[x - 8, SY - 14], [x, SY + 16]], WT.fine, H);
    for (const [x, y] of [[-30, 30], [-12, 40], [6, 29], [22, 44], [34, 31], [-22, 54], [0, 56], [18, 62], [-6, 72], [8, 84]]) s += C(SX + x, SY + y, 2, WT.fine);

    // ---- the oven, and the child's fan wheel ----
    s += S([[596, 978], [596, 900], ...k.earc(646, 900, 50, 46, 180, 360), [696, 978]], WT.edge, H);
    s += S([[618, 978], [618, 930], ...k.earc(646, 930, 28, 26, 180, 360), [674, 978]], WT.part, H);
    for (const [x, h] of [[628, 22], [646, 34], [663, 20]]) s += S([[x - 9, 976], [x - 7, 962], [x, 976 - h], [x + 4, 962], [x + 9, 958], [x + 9, 976]], WT.small, H);
    s += k.dotted(k.circ(P4[0], P4[1], P4[2] + 5, 60), 9, 2) + k.dotted(k.circ(P4[0], P4[1], 30, 40), 9, 1.6);
    s += C(P4[0], P4[1], 11, WT.bold) + C(P4[0], P4[1], 4, WT.part);
    s += S([pol(P4[0], P4[1], 11, 190), pol(P4[0], P4[1], 42, 172), pol(P4[0], P4[1], 45, 196), pol(P4[0], P4[1], 38, 216), pol(P4[0], P4[1], 11, 230)], WT.part);

    // ---- arrows: two given, one dashed for each wheel the child works out ----
    s += arrow(P0[0], P0[1], 66, 200, 262) + arrow(P1[0], P1[1], 84, 160, 205);
    for (const [P, a] of [[P2, 205], [P3, 290], [P4, 215]]) s += L(k.earc(P[0], P[1], P[2] + 22, P[2] + 22, a, a + 50), 3, { c: PREV, dash: "4 9" });

    // ---- the baker mouse with her peel and loaves ----
    const MX = 350, MY = 978;
    s += S(k.ribbon([[MX - 30, MY - 16], [MX - 56, MY - 8], [MX - 66, MY - 30], [MX - 54, MY - 46]], [5, 4, 2.5, 1]), WT.part);
    s += S(k.earc(MX - 14, MY - 6, 16, 7, 0, 360), WT.part) + S(k.earc(MX + 20, MY - 6, 16, 7, 0, 360), WT.part);
    s += S([[MX - 16, MY - 86], [MX + 18, MY - 86], [MX + 34, MY - 40], [MX + 30, MY - 12], [MX + 2, MY - 6], [MX - 28, MY - 12], [MX - 32, MY - 42]], WT.bold);
    s += S([[MX - 16, MY - 66], [MX + 18, MY - 66], [MX + 24, MY - 16], [MX - 22, MY - 16]], WT.part, H);
    s += C(MX - 22, MY - 132, 19, WT.bold) + C(MX - 22, MY - 132, 10, WT.fine) + C(MX + 26, MY - 132, 19, WT.bold) + C(MX + 26, MY - 132, 10, WT.fine);
    s += C(MX + 2, MY - 108, 28, WT.bold);
    s += S([[MX - 18, MY - 132], [MX - 26, MY - 154], [MX - 8, MY - 164], [MX + 4, MY - 156], [MX + 18, MY - 166], [MX + 32, MY - 152], [MX + 22, MY - 132]], WT.part);
    for (const g of [-1, 1]) { s += C(MX + 2 + g * 10, MY - 114, 6.5) + k.dot(MX + 4 + g * 10, MY - 113, 3, INK); s += L([[MX + 2 + g * 8, MY - 98], [MX + 2 + g * 40, MY - 104]], WT.fine) + L([[MX + 2 + g * 8, MY - 94], [MX + 2 + g * 39, MY - 90]], WT.fine); }
    s += C(MX + 2, MY - 100, 4.5) + L([[MX - 6, MY - 89], [MX + 2, MY - 85], [MX + 10, MY - 89]], WT.small);
    // the peel, held in both paws, with a loaf on it
    s += S([[MX + 6, MY - 49], [MX + 90, MY - 57], [MX + 91, MY - 49], [MX + 7, MY - 41]], WT.part, H) + S([[MX + 88, MY - 62], [MX + 148, MY - 62], [MX + 150, MY - 48], [MX + 90, MY - 46]], WT.part, H);
    s += S([[MX + 96, MY - 62], [MX + 100, MY - 80], [MX + 118, MY - 88], [MX + 138, MY - 80], [MX + 142, MY - 62]], WT.bold);
    for (const x of [108, 120, 132]) s += L([[MX + x - 4, MY - 80], [MX + x + 2, MY - 70]], WT.small);
    s += S(k.ribbon([[MX - 14, MY - 70], [MX - 4, MY - 46], [MX + 20, MY - 46]], [8, 7, 6]), WT.part) + C(MX + 24, MY - 47, 7.5, WT.part);
    s += S(k.ribbon([[MX + 20, MY - 72], [MX + 40, MY - 54], [MX + 52, MY - 51]], [8, 7, 6]), WT.part) + C(MX + 54, MY - 52, 7.5, WT.part);
    // flour sacks
    for (const [x, y, z] of [[520, 978, 1], [556, 978, 0.7]]) s += S([[x - 28 * z, y], [x - 34 * z, y - 30 * z], [x - 16 * z, y - 56 * z], [x - 20 * z, y - 70 * z], [x, y - 64 * z], [x + 20 * z, y - 70 * z], [x + 16 * z, y - 56 * z], [x + 34 * z, y - 30 * z], [x + 28 * z, y]], WT.bold) + L([[x - 16 * z, y - 56 * z], [x + 16 * z, y - 56 * z]], WT.part, H) + S(k.gearPts(x, y - 28 * z, 9 * z, 8), WT.fine, H);
    return s;
  }
};
