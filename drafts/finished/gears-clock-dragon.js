/* The Clock Dragon: a falling weight drives a gear train, an anchor escapement and pendulum let it go one tooth at a time.
   The child cuts the last escape teeth, adds one wheel, the other wing and a face for the pendulum. */
module.exports = {
  rc: { cat: "K", type: 93, level: 2, title: "The Clock Dragon", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const { WT, INK, PREV } = k;
    let s = "";
    const H = { soft: false };
    const S = (p, w = WT.part, o = {}) => k.solid(p, Object.assign({ w }, o));
    const L = (p, w = WT.small, o = {}) => k.line(p, Object.assign({ w }, o));
    const C = (x, y, r, w = WT.small) => S(k.circ(x, y, r, 40), w);
    const G = (p, w = WT.fine, o = {}) => L(p, w, Object.assign({ c: PREV }, o));
    const rivet = (x, y, r = 3.5) => C(x, y, r, WT.fine);
    const screw = (x, y, r = 6, a = 0.7) => C(x, y, r, WT.small) + L([[x - Math.cos(a) * r, y - Math.sin(a) * r], [x + Math.cos(a) * r, y + Math.sin(a) * r]], WT.fine, H);
    const P = (x, y, r, a) => [x + r * Math.cos(a * Math.PI / 180), y + r * Math.sin(a * Math.PI / 180)];
    // gear teeth: module m, n teeth, first tooth pointing at angle ph
    const tooth = (x, y, n, m, ph, i, inward) => { const p = 360 / n, a = ph + i * p, rp = m * n / 2, ro = rp + (inward ? -0.9 : 0.9) * m, ri = rp + (inward ? 1.15 : -1.15) * m;
      return [P(x, y, ri, a - p * 0.31), P(x, y, ro, a - p * 0.15), P(x, y, ro, a + p * 0.15), P(x, y, ri, a + p * 0.31)]; };
    // the outline of a gear; teeth whose angle lies in gap = [from, to] are left off (a bare rim there)
    const teeth = (x, y, n, m, ph, gap) => { const o = []; for (let i = 0; i < n; i++) { const a = ((ph + i * 360 / n) % 360 + 360) % 360, out = gap && ((a - gap[0] + 360) % 360) <= ((gap[1] - gap[0] + 360) % 360), t = tooth(x, y, n, m, ph, i);
      if (out) o.push(t[0], P(x, y, m * n / 2 - 1.15 * m, ph + i * 360 / n), t[3]); else o.push(...t); } return o; };
    const ghost = (x, y, n, m, ph) => k.dotted(k.circ(x, y, m * n / 2 + 0.9 * m, 60), 10, 1.7);
    // phase of a gear that meshes with another (direction th from the first centre to the second)
    const mesh = (th, ph1, n1, n2) => { const u = ((((th - ph1) / (360 / n1)) % 1) + 1) % 1; return th + 180 - ((((0.5 - u) % 1) + 1) % 1) * 360 / n2; };
    const axle = (x, y) => C(x, y, 11, WT.part) + C(x, y, 4, WT.small) + L([[x - 19, y], [x - 12, y]], WT.fine) + L([[x + 12, y], [x + 19, y]], WT.fine) + L([[x, y - 19], [x, y - 12]], WT.fine) + L([[x, y + 12], [x, y + 19]], WT.fine);
    const spokes = (x, y, r0, r1, n, a0 = 0) => { let o = ""; for (let i = 0; i < n; i++) { const a = a0 + i * 360 / n, h = 360 / n; const pts = []; for (let j = 0; j <= 8; j++) pts.push(P(x, y, r1, a + h * 0.14 + h * 0.72 * j / 8)); pts.push(P(x, y, r0, a + h * 0.72), P(x, y, r0, a + h * 0.28)); o += S(pts, WT.small, H); } return o; };
    const eye = (x, y, r = 7) => C(x, y, r, WT.small) + k.dot(x + 1.5, y, r * 0.5, INK);
    const star = (x, y, R) => S(k.starPts(x, y, R, R * 0.45), WT.small, H);
    // a small mouse standing at (x, y = feet), facing dir (1 right, -1 left), hand at (hx, hy)
    const mouse = (x, y, dir, hx, hy) => { const X = v => x + dir * v, pt = (u, v) => [X(u), y + v]; let o = "";
      o += S(k.ribbon([pt(-18, -14), pt(-40, -8), pt(-52, -28), pt(-44, -46), pt(-52, -56)], [5, 4, 3, 2, 1]), WT.part);
      o += S(k.earc(X(-10), y - 5, 14, 6, 0, 360), WT.part) + S(k.earc(X(16), y - 5, 14, 6, 0, 360), WT.part);
      o += S([pt(-14, -72), pt(12, -74), pt(24, -44), pt(20, -14), pt(0, -8), pt(-20, -14), pt(-24, -44)], WT.bold);
      o += L([pt(-10, -52), pt(14, -52), pt(16, -14), pt(-12, -14)], WT.small, { close: true }) + L([pt(-10, -52), pt(-12, -70)], WT.fine) + L([pt(14, -52), pt(10, -70)], WT.fine);
      o += C(X(-16), y - 126, 17, WT.bold) + C(X(-16), y - 126, 9, WT.fine);
      o += S([pt(-18, -100), pt(-8, -116), pt(10, -116), pt(24, -102), pt(40, -92), pt(38, -84), pt(20, -78), pt(2, -72), pt(-14, -80)], WT.bold);
      o += C(X(8), y - 124, 15, WT.bold) + C(X(8), y - 124, 8, WT.fine) + eye(X(12), y - 100, 5.5) + k.dot(X(39), y - 89, 4, INK);
      for (const d of [[pt(30, -86), pt(52, -90)], [pt(30, -83), pt(50, -76)]]) o += L(d, WT.fine);
      o += S(k.ribbon([pt(4, -64), [(X(4) + hx) / 2, Math.max(y - 56, hy + 8)], [hx, hy]], [8, 7, 6]), WT.part) + C(hx, hy, 7.5, WT.part);
      return o; };

    const EX = 425, EY = 618, ER = 86, PVY = EY - ER * Math.SQRT2;

    // ---- the tower room ----
    s += L([[50, 990], [800, 990]], WT.part, H);
    for (let x = 60; x < 800; x += 92) s += G([[x, 990], [x - 14, 1020]], WT.fine, H);
    for (const [x, y] of [[52, 610], [70, 652], [52, 694], [728, 250], [748, 292]]) s += G([[x, y], [x + 46, y], [x + 46, y + 30], [x, y + 30], [x, y]], WT.fine, H);

    // ---- the wings: one finished, one begun ----
    const wing = [[240, 430], [190, 350], [130, 268], [54, 222], [70, 300], [52, 330], [96, 352], [66, 418], [120, 424], [104, 500], [160, 488], [172, 562], [230, 530]];
    s += S(wing, WT.edge);
    s += S(k.ribbon([[240, 440], [178, 340], [120, 262], [56, 222]], [13, 9, 6, 2]), WT.bold);
    for (const e of [[[70, 320], [52, 330]], [[120, 380], [66, 418]], [[146, 430], [104, 500]], [[196, 480], [172, 562]]]) s += L([[150, 302], [(150 + e[1][0]) / 2 + 12, (302 + e[1][1]) / 2 - 8], e[1]], WT.small);
    s += S(k.ribbon([[610, 430], [672, 340], [730, 262], [794, 222]], [13, 9, 6, 2]), WT.bold);
    s += k.dotted(k.smooth(wing.slice(3).map(([x, y]) => [850 - x, y])), 11, 1.8);
    s += L([[700, 302], [745, 330], [798, 330]], WT.small) + G([[700, 302], [730, 380], [786, 418]], WT.small);

    // ---- tail ----
    const tail = [[600, 850], [690, 880], [748, 940], [720, 976], [690, 958], [704, 930]];
    s += S(k.ribbon(tail, [46, 34, 22, 13, 8, 4]), WT.edge);
    s += S([[702, 934], [684, 918], [712, 884], [728, 920], [712, 926]], WT.part);
    for (const [x, y, a] of [[668, 842, -1], [722, 876, -0.6], [764, 920, 0]]) s += S([[x - 16, y + 4], [x + 8, y - 22], [x + 14, y + 12]], WT.part);

    // ---- the neck and body: the clock case ----
    const body = [[372, 318], [352, 344], [280, 368], [222, 440], [196, 560], [186, 700], [190, 830], [214, 920], [290, 955], [425, 962], [560, 955], [636, 920], [660, 830], [664, 700], [654, 560], [628, 440], [570, 368], [498, 344], [478, 318]];
    s += S(body, WT.edge);
    const win = [[425, 340], [490, 352], [556, 396], [598, 470], [616, 560], [624, 700], [620, 830], [602, 904], [560, 926], [425, 932], [290, 926], [248, 904], [230, 830], [226, 700], [234, 560], [252, 470], [294, 396], [360, 352]];
    s += S(win, WT.bold);
    // scales on the case
    const scale = (x, y, r = 11) => L([[x - r, y - 3], [x - r * 0.6, y + r * 0.6], [x, y + r * 0.8], [x + r * 0.6, y + r * 0.6], [x + r, y - 3]], WT.fine);
    for (const [x, y] of [[280, 392], [258, 418], [280, 420], [240, 448], [222, 484], [236, 512], [214, 522], [210, 562], [220, 590], [202, 600], [210, 636], [200, 676], [212, 712], [199, 750], [214, 786], [200, 824], [216, 860], [220, 898], [244, 932], [570, 392], [592, 420], [570, 420], [612, 452], [626, 490], [612, 514], [636, 530], [640, 570], [630, 600], [646, 610]]) s += scale(x, y, 10);
    for (const [x, y] of [[212, 480], [204, 540], [192, 640], [194, 720]]) s += S([[x, y - 14], [x - 24, y - 6], [x - 2, y + 14]], WT.part);
    for (let y = 356; y < 366; y += 20) s += rivet(318, y + 8, 3) + rivet(532, y + 8, 3);

    // ---- the clock face ----
    const FY = 420;
    s += C(EX, FY, 56, WT.edge) + C(EX, FY, 46, WT.fine);
    for (let i = 0; i < 12; i++) s += L([P(EX, FY, i % 3 ? 40 : 35, i * 30), P(EX, FY, 46, i * 30)], i % 3 ? WT.fine : WT.part, H);
    s += S([[EX - 4, FY + 4], P(EX, FY, 26, 214), P(EX, FY, 32, 210), [EX + 4, FY - 4]], WT.part, H) + S([[EX - 4, FY - 3], P(EX, FY, 42, -32), [EX + 4, FY + 3]], WT.part, H) + C(EX, FY, 6, WT.part);

    // ---- the going train: weight, great wheel, pinions ----
    const M = 5.6, AX = P(EX, EY, M * 23, 150)[0], AY = P(EX, EY, M * 23, 150)[1];   // great wheel (36) drives the escape pinion (10)
    const aph = mesh(150, 0, 10, 36);
    // the child's idle wheel (16) under the great wheel, and a big wheel (30) after it
    const GX = P(AX, AY, M * 26, 58)[0], GY = P(AX, AY, M * 26, 58)[1];
    const gph = mesh(58, aph, 36, 16);
    const DX = P(GX, GY, M * 23, -10)[0], DY = P(GX, GY, M * 23, -10)[1];
    const dph = mesh(-10, gph, 16, 30);
    s += S(teeth(DX, DY, 30, M, dph), WT.bold, H) + C(DX, DY, 68, WT.small) + spokes(DX, DY, 20, 60, 5, 15) + screw(DX, DY, 9);
    s += S(teeth(AX, AY, 36, M, aph), WT.bold, H) + C(AX, AY, 86, WT.small) + spokes(AX, AY, 38, 78, 6, 0);
    // cord drum and the weight
    s += C(AX, AY, 30, WT.part) + C(AX, AY, 22, WT.fine) + screw(AX, AY, 8, 2);
    s += L([[AX - 30, AY], [AX - 30, 810]], WT.part, H) + C(AX - 30, 814, 5, WT.part);
    s += S([[AX - 52, 822], [AX - 8, 822], [AX - 4, 836], [AX - 4, 896], [AX - 10, 906], [AX - 50, 906], [AX - 56, 896], [AX - 56, 836]], WT.edge);
    s += L([[AX - 56, 842], [AX - 4, 842]], WT.small, H) + L([[AX - 56, 888], [AX - 4, 888]], WT.small, H) + star(AX - 30, 865, 13);
    s += ghost(GX, GY, 16, M) + axle(GX, GY) + G(tooth(GX, GY, 16, M, gph, Math.round((238 - gph) / 22.5)), WT.small, H);

    // ---- the escape wheel: 30 raked teeth, turning clockwise ----
    const esc = [], gapE = a => { const d = ((a % 360) + 360) % 360; return d > 8 && d < 96; };
    for (let i = 0; i < 30; i++) { const a = 225 + i * 12; if (gapE(a)) esc.push(P(EX, EY, 70, a - 6), P(EX, EY, 70, a), P(EX, EY, 70, a + 5)); else esc.push(P(EX, EY, 70, a - 7), P(EX, EY, ER, a + 3), P(EX, EY, 70, a + 1.5)); }
    s += S(esc, WT.bold, H) + k.dotted(k.earc(EX, EY, ER, ER, 10, 96), 8, 1.7) + C(EX, EY, 62, WT.small) + spokes(EX, EY, 34, 56, 4, 45);
    s += S(teeth(EX, EY, 10, M, 0), WT.bold, H) + screw(EX, EY, 9);

    // ---- the pendulum, swung to the right ----
    const bob = P(EX, PVY, 368, 83);
    s += S(k.ribbon([[EX, PVY], bob], [5, 5]), WT.part, H);
    // ---- the anchor: left pallet caught in a tooth, right one just clear ----
    const tilt = -4, R = (x, y) => { const c = Math.cos(tilt * Math.PI / 180), n = Math.sin(tilt * Math.PI / 180); return [EX + x * c - y * n, PVY + x * n + y * c]; };
    const h = PVY;
    const lp = P(EX, EY, ER - 9, 225), rp = P(EX, EY, ER + 5, 315);
    s += S([R(-14, -10), R(14, -10), R(44, 4), R(70, 24), [rp[0] + 12, rp[1] - 4], [rp[0] + 2, rp[1] + 6], [rp[0] - 8, rp[1] - 2], R(48, 28), R(24, 14), R(0, 16), R(-24, 14), R(-48, 28), [lp[0] + 6, lp[1] - 6], [lp[0] + 4, lp[1] + 6], [lp[0] - 10, lp[1] - 2], R(-70, 24), R(-44, 4)], WT.edge, H);
    s += C(EX, PVY, 10, WT.bold) + rivet(EX, PVY, 4);
    // the bob: a plain brass disc for the child to decorate
    s += C(bob[0], bob[1], 42, WT.edge) + C(bob[0], bob[1], 34, WT.fine) + rivet(bob[0], bob[1] - 38, 3);
    for (const g of [-1, 1]) s += G(k.earc(EX, PVY, 368, 368, 90 + g * 10, 90 + g * 13), WT.part);

    // ---- claws holding the case, feet ----
    for (const g of [-1, 1]) {
      const X = v => 425 + g * v;
      s += S(k.ribbon([[X(176), 470], [X(246), 540], [X(232), 604], [X(204), 624]], [27, 22, 16, 14]), WT.edge);
      for (const dy of [-16, 3, 22]) s += S(k.ribbon([[X(212), 622 + dy], [X(188), 620 + dy], [X(176), 630 + dy]], [9, 7, 2]), WT.part);
      s += S([[X(118), 940], [X(178), 932], [X(226), 950], [X(240), 980], [X(218), 990], [X(130), 990], [X(108), 968]], WT.edge);
      for (const d of [150, 180, 210]) s += S([[X(d), 990], [X(d + 6), 972], [X(d + 18), 988], [X(d + 14), 1002]], WT.part);
    }

    // ---- the head, looking left ----
    s += S([[446, 236], [486, 208], [532, 192], [508, 222], [478, 260]], WT.part) + L([[470, 228], [486, 236]], WT.small) + L([[492, 212], [508, 218]], WT.small);
    s += S([[462, 262], [512, 248], [486, 280], [524, 290], [482, 306], [504, 332], [462, 326]], WT.part);
    s += S([[478, 322], [470, 342], [436, 352], [400, 340], [372, 326], [330, 330], [290, 324], [268, 306], [270, 282], [292, 266], [328, 262], [358, 252], [378, 226], [410, 212], [448, 222], [474, 252], [482, 290]], WT.edge);
    s += S([[400, 220], [426, 196], [468, 192], [444, 208], [432, 226]], WT.part) + L([[428, 204], [436, 212]], WT.small);
    s += C(394, 254, 17, WT.bold) + k.dot(389, 256, 8, INK) + L([[370, 236], [392, 230], [418, 240]], WT.bold);
    s += C(290, 284, 6, WT.part) + L([[270, 304], [310, 312], [356, 310], [392, 298], [402, 286]], WT.part);
    for (const x of [292, 316, 340]) s += S([[x, 309], [x + 6, 322], [x + 12, 311]], WT.small, H);
    for (const [x, y] of [[444, 282], [458, 304], [436, 318], [414, 300]]) s += scale(x, y, 9);
    s += L([[300, 328], [288, 346], [296, 356]], WT.small);
    // a puff of smoke
    s += G([[252, 296], [234, 288], [232, 270], [248, 262], [240, 244], [260, 232], [276, 244], [270, 262]], WT.small);

    // ---- the winding mouse ----
    s += mouse(116, 990, 1, 156, 920);
    s += L(k.circ(156, 896, 14), WT.edge) + S([[152, 910], [160, 910], [160, 962], [176, 962], [176, 972], [152, 972]], WT.part, H) + C(156, 922, 7.5, WT.part);
    return s;
  }
};
