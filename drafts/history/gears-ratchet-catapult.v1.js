/* The Winding Catapult: a crank pinion turns a great wheel, a ratchet and pawl hold the load.
   The child finishes the teeth, adds one gear and a cart wheel, and chooses what to fling. */
module.exports = {
  rc: { cat: "K", type: 93, level: 2, title: "The Winding Catapult", how: "", inspired: "Felix Gear Wars" },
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

    const AX = 590, AY = 770, M = 6.3, N = 40;          // winch axle and its great wheel
    const BX = AX - Math.cos(20 * Math.PI / 180) * 157.5, BY = AY + Math.sin(20 * Math.PI / 180) * 157.5; // crank pinion, meshing
    const PX = 230, PY = 800;                            // the throwing arm's pivot
    const aim = -36, E = P(PX, PY, 420, aim);

    // ---- the far fort, on its hill ----
    s += G([[50, 520], [96, 486], [150, 478], [200, 500], [262, 540], [330, 548]], WT.small);
    const merl = (x, y, w, n) => { const o = [[x, y + 14]]; const d = w / (n * 2 - 1); for (let i = 0; i < n * 2 - 1; i++) { const h = i % 2 ? 14 : 0; o.push([x + i * d, y + h], [x + (i + 1) * d, y + h]); } o.push([x + w, y + 14]); return o; };
    s += S([...merl(70, 370, 66, 3), [132, 484], [74, 486]], WT.part, H) + S([...merl(128, 410, 54, 3), [178, 488], [132, 484]], WT.part, H);
    s += L([[103, 370], [103, 322]], WT.part, H) + S([[103, 322], [140, 330], [126, 338], [142, 348], [103, 346]], WT.small, H);
    s += S([[94, 440], [94, 418], [103, 408], [112, 418], [112, 440]], WT.small) + S([[146, 486], [146, 462], [155, 452], [164, 462], [164, 486]], WT.small);
    for (const [x, y] of [[76, 400], [112, 392], [80, 466], [116, 458], [140, 436], [160, 432]]) s += G([[x, y], [x + 16, y]], WT.fine, H);
    // somebody up there has noticed
    s += C(155, 396, 13, WT.part) + eye(151, 394, 4) + eye(162, 394, 4) + L(k.earc(156, 405, 4, 3, 0, 360), WT.fine) + L([[143, 386], [138, 370], [150, 384]], WT.small) + L([[163, 384], [174, 370], [168, 388]], WT.small);
    // clouds
    for (const [x, y, w] of [[250, 218, 1], [655, 236, 0.85]]) s += G([[x - 50 * w, y + 14], [x - 38 * w, y - 4], [x - 16 * w, y - 2], [x, y - 18], [x + 24 * w, y - 8], [x + 44 * w, y - 6], [x + 56 * w, y + 14], [x, y + 17], [x - 50 * w, y + 14]], WT.small);
    // the flight, waiting for something to fly
    s += k.dotted([[552, 502], [500, 400], [420, 310], [330, 278], [245, 290], [185, 330], [160, 358]], 17, 2.2);
    // things one could fling
    s += S([[640, 340], [704, 318], [704, 352], [640, 372]], WT.part, H) + L([[640, 340], [690, 348], [704, 318]], WT.small, H) + L([[690, 348], [690, 355]], WT.small, H) + C(660, 357, 5) + C(678, 350, 3) + C(668, 338, 3);
    s += S([[716, 424], [730, 410], [756, 408], [776, 424], [794, 410], [790, 428], [796, 444], [776, 434], [756, 448], [730, 446]], WT.part) + eye(731, 424, 5) + L([[718, 432], [728, 434]], WT.fine) + L([[744, 414], [750, 428], [744, 442]], WT.fine);
    s += C(668, 462, 27, WT.part) + L([[668, 489], [660, 468], [664, 446], [678, 438]], WT.small) + L([[660, 468], [646, 456], [644, 448]], WT.fine) + L([[664, 456], [682, 462], [692, 474]], WT.fine);

    // ---- ground ----
    s += L([[50, 992], [800, 992]], WT.part, H);
    for (let x = 60; x < 780; x += 47) s += G([[x, 1006 + (x % 3) * 4], [x + 8, 1000], [x + 11, 1009]], WT.fine);

    // ---- the stop frame behind the arm ----
    s += S(k.ribbon([[92, 892], [222, 560]], [13, 11]), WT.bold, H) + S(k.ribbon([[372, 892], [250, 560]], [13, 11]), WT.bold, H);
    s += G([[106, 862], [200, 620]], WT.fine, H) + G([[360, 858], [270, 614]], WT.fine, H);

    // ---- the winch post, great wheel, drum ----
    s += S([[566, 770], [614, 770], [634, 892], [546, 892]], WT.bold, H);
    const ph = 0;
    s += S(teeth(AX, AY, N, M, ph, [344, 62]), WT.edge, H);
    s += k.dotted(k.earc(AX, AY, 132, 132, -12, 64), 9, 1.7);
    for (let i = 0; i < N; i++) { const a = i * 9; if (a === 351) s += G(tooth(AX, AY, N, M, ph, i), WT.small, H); }
    s += C(AX, AY, 108, WT.small);
    for (let a = 25; a < 360; a += 45) s += rivet(...P(AX, AY, 102, a), 3);
    s += C(AX, AY, 90, WT.bold) + C(AX, AY, 80, WT.fine) + C(AX, AY, 72, WT.fine);
    for (let a = 0; a < 360; a += 12) s += L([P(AX, AY, 89, a), P(AX, AY, 80, a + 7), P(AX, AY, 73, a + 12)], WT.fine);

    // ---- the ratchet: 16 teeth, steep face leading clockwise ----
    const RT = 66, RR = 48, f0 = 258;
    const rat = []; const gapR = a => { const d = ((a % 360) + 360) % 360; return d > 45 && d < 150; };
    for (let i = 0; i < 16; i++) { const a1 = f0 + i * 22.5, a0 = a1 - 22.5; if (gapR(a1 - 11)) rat.push(P(AX, AY, RR, a0), P(AX, AY, RR, a0 + 11), P(AX, AY, RR, a1)); else rat.push(P(AX, AY, RR, a0), P(AX, AY, (RR + RT) / 2 + 2, a0 + 11), P(AX, AY, RT, a1), P(AX, AY, RR, a1)); }
    s += S(rat, WT.edge, H);
    s += k.dotted(k.earc(AX, AY, RT, RT, 52, 146), 8, 1.7);
    s += spokes(AX, AY, 18, 38, 4, 45) + C(AX, AY, 14, WT.bold) + screw(AX, AY, 7);
    // the pawl, its pin on a bracket, and the spring that holds it down
    const tipP = P(AX, AY, RR + 3, f0 + 3), pin = [655, 682];
    s += S([[pin[0] - 2, pin[1] - 14], [724, 694], [728, 714], [pin[0] + 4, pin[1] + 14]], WT.part, H) + rivet(712, 702);
    s += S([tipP, [tipP[0] + 20, tipP[1] - 22], [624, 678], [650, 666], [668, 674], [668, 692], [652, 698], [628, 696], [tipP[0] + 7, tipP[1] + 1]], WT.edge, H);
    s += C(pin[0], pin[1], 8, WT.part) + rivet(pin[0], pin[1], 2.5);
    s += L([[628, 678], [638, 652], [650, 668], [646, 646], [662, 664], [662, 642], [678, 660], [712, 694]], WT.small);
    // the winding arrow (the way it may turn)
    const arrow = (x, y, r, a, b) => { const e = P(x, y, r, b), d = b > a ? 1 : -1; return L(k.earc(x, y, r, r, a, b), WT.part) + L([P(x, y, r - 8, b - d * 7), e, P(x, y, r + 8, b - d * 7)], WT.part, H); };
    s += arrow(AX, AY, 150, 296, 266);

    // ---- the child's gear: an empty axle beside the great wheel ----
    const th = -32, GX = P(AX, AY, 126 + 37.8, th)[0], GY = P(AX, AY, 126 + 37.8, th)[1];
    s += S(k.ribbon([[612, 884], [GX + 8, 850], [GX, GY]], [9, 9, 8]), WT.part) + axle(GX, GY) + ghost(GX, GY, 12, M, 0);
    s += G(tooth(GX, GY, 12, M, mesh(th, ph, N, 12), 0), WT.small, H);

    // ---- crank pinion ----
    const bph = mesh(160, ph, N, 10);
    s += S([[BX - 14, BY], [BX + 14, BY], [BX + 22, 892], [BX - 22, 892]], WT.part, H);
    s += S(teeth(BX, BY, 10, M, bph), WT.bold, H) + C(BX, BY, 18, WT.small);

    // ---- the throwing arm ----
    s += S(k.ribbon([P(PX, PY, 40, aim + 180), [PX, PY], P(PX, PY, 200, aim), P(PX, PY, 392, aim)], [20, 19, 15, 12]), WT.edge);
    s += G([P(PX, PY, 60, aim - 1), P(PX, PY, 180, aim + 1), P(PX, PY, 260, aim)], WT.fine) + G([P(PX, PY, 90, aim + 2), P(PX, PY, 150, aim + 2)], WT.fine);
    // the bucket, empty, at the end
    const U = (u, v) => [E[0] + u * 0.81 - v * 0.59, E[1] - u * 0.59 - v * 0.81];
    s += S([U(-48, 22), U(-44, 2), U(-24, -12), U(4, -14), U(32, -6), U(46, 8), U(48, 24), U(0, 16)], WT.edge);
    s += S([U(-48, 22), U(-22, 14), U(4, 14), U(28, 18), U(48, 24), U(26, 30), U(0, 32), U(-26, 30)], WT.part);
    for (const u of [-28, 0, 28]) s += L([U(u, 10), U(u * 0.85, -9)], WT.small) + rivet(...U(u * 0.9, 1), 2.4);
    // the rope, straight down to the drum
    const Q = P(PX, PY, 336, aim), rx = AX - 90;
    for (const d of [-3.5, 3.5]) s += L([[rx + d, AY], [rx + d, Q[1] + 6]], WT.part, H);
    for (let y = Q[1] + 22; y < AY - 8; y += 14) s += L([[rx - 3.5, y], [rx + 3.5, y - 7]], WT.fine, H);
    for (const d of [-7, 2]) s += S(k.ribbon([P(Q[0] - 11 + d, Q[1] - 15, 2, 0), [Q[0] + d, Q[1]], [Q[0] + 11 + d, Q[1] + 15]], [4, 5, 4]), WT.part);
    // the twisted skein that powers it
    s += C(PX, PY, 46, WT.edge) + C(PX, PY, 36, WT.part);
    for (let a = 0; a < 360; a += 45) s += L([P(PX, PY, 36, a), P(PX, PY, 24, a + 30), P(PX, PY, 9, a + 55)], WT.small);
    s += S([[PX - 8, PY - 30], [PX + 8, PY - 30], [PX + 8, PY + 30], [PX - 8, PY + 30]], WT.part, H) + rivet(PX, PY - 20) + rivet(PX, PY + 20);
    // the padded stop bar
    s += S([[204, 540], [268, 540], [274, 552], [274, 572], [268, 584], [204, 584], [198, 572], [198, 552]], WT.edge);
    for (let x = 212; x < 266; x += 17) s += L([[x, 540], [x + 7, 562], [x, 584]], WT.small) + rivet(x + 6, 562, 2);

    // ---- the chassis ----
    s += S([[62, 884], [784, 884], [784, 922], [62, 922]], WT.edge, H);
    for (const x of [92, 372, 570, 760]) s += screw(x, 903, 8, x * 0.1);
    s += G([[130, 896], [300, 894]]) + G([[420, 912], [540, 910]]) + G([[640, 896], [730, 897]]);
    // one wheel made, one for the child
    s += C(170, 940, 50, WT.edge) + C(170, 940, 40, WT.part);
    for (let a = 10; a < 360; a += 45) s += L([P(170, 940, 12, a), P(170, 940, 40, a)], WT.part, H);
    s += C(170, 940, 13, WT.bold) + rivet(170, 940, 4) + axle(668, 940) + k.dotted(k.circ(668, 940, 50, 40), 11, 1.7);

    // ---- the winder mouse and the crank ----
    const hand = P(BX, BY, 52, 212);
    s += S(k.ribbon([[BX, BY], hand], [8, 7]), WT.bold, H) + C(BX, BY, 10, WT.part) + rivet(BX, BY, 3);
    s += mouse(hand[0] - 56, 884, 1, hand[0], hand[1]) + C(hand[0], hand[1], 5, WT.small);
    return s;
  }
};
