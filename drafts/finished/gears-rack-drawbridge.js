/* Up Goes the Bridge: a gatehouse cut open. A rack pulls the drawbridge chain; a second rack bolts the door.
   The child adds the missing gear upstairs, the bolt's pinion, the last rack teeth and the second chain. */
module.exports = {
  rc: { cat: "K", type: 98, level: 2, title: "Up Goes the Bridge", how: "", inspired: "Felix Gear Wars" },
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
      if (hand) o += S(k.ribbon([[X(12), y - 46], [(X(12) + hand[0]) / 2, (y - 40 + hand[1]) / 2], hand], [8, 7, 6]), WT.part) + C(hand[0], hand[1], 7, WT.part);
      return o;
    };

    // ---- sky ----
    const cloud = (x, y, z) => { const o = []; for (const [cx, cy, r, a0, a1] of [[16, -6, 16, 120, 270], [42, -18, 22, 195, 345], [74, -12, 18, 230, 360], [92, -4, 14, 280, 440]]) for (let i = 0; i <= 6; i++) { const t = (a0 + (a1 - a0) * i / 6) * Math.PI / 180; o.push([x + z * (cx + r * Math.cos(t)), y + z * (cy + r * Math.sin(t))]); } return S(o, WT.small); };
    s += cloud(62, 290, 1.2) + cloud(150, 440, 0.8);
    for (const [x, y] of [[215, 250], [250, 280], [195, 320]]) s += L([[x - 16, y - 6], [x - 7, y - 9], [x, y], [x + 7, y - 9], [x + 16, y - 6]], WT.part);
    // far hills
    s += G([[50, 640], [110, 590], [170, 615], [240, 560], [320, 600]], WT.small);

    // ---- moat, bank and fish ----
    s += bricks(50, 882, 76, 1020, 26, 20);
    for (const y of [915, 955, 995]) for (let x = 92 + (y % 2) * 8; x < 300; x += 76) s += L([[x, y], [x + 12, y - 5], [x + 24, y], [x + 36, y - 5]], WT.small);
    s += L([[76, 902], [110, 896], [145, 903], [180, 896], [215, 903], [250, 896], [285, 903], [320, 898]], WT.part);
    s += S([[150, 972], [172, 956], [204, 958], [224, 972], [242, 958], [240, 988], [224, 976], [202, 988], [172, 986]], WT.part) + k.dot(166, 969, 3, INK) + L([[182, 962], [178, 972], [182, 981]], WT.fine) + C(132, 950, 4) + C(122, 930, 6);

    // ---- the gatehouse, cut open ----
    s += bricks(330, 882, 800, 1020, 58, 28);
    // tower walls (section), battlements, flag
    s += bricks(330, 270, 372, 700, 42, 22) + bricks(752, 270, 794, 882, 42, 22) + bricks(330, 270, 794, 300, 38, 15);
    for (let x = 330; x < 770; x += 88) s += bricks(x, 230, Math.min(x + 52, 794), 270, 26, 20);
    s += L([[574, 230], [574, 194]], WT.part, H) + S([[574, 196], [612, 202], [640, 196], [636, 216], [608, 222], [574, 216]], WT.part) + C(600, 209, 6);
    // the floor between machine room and gate passage
    const floor = (x0, x1) => { let o = R(x0, 660, x1, 682, WT.bold); for (let x = x0 + 40; x < x1; x += 56) o += L([[x, 660], [x, 682]], WT.fine, H); return o; };
    s += floor(372, 752);

    // ---- drawbridge, chain and pulley ----
    const hx = 336, hy = 878, ang = 218, len = 268;
    const B = (u, v) => { const a = ang * Math.PI / 180; return [hx + Math.cos(a) * u - Math.sin(a) * v, hy + Math.sin(a) * u + Math.cos(a) * v]; };
    s += S([B(0, -13), B(len, -13), B(len, 13), B(0, 13)], WT.edge, H) + L([B(8, 0), B(len - 6, 0)], WT.fine, H);
    for (let u = 38; u < len; u += 38) s += L([B(u, -13), B(u, 13)], WT.small, H) + C(...B(u - 19, -7), 2.5, WT.fine) + C(...B(u - 19, 7), 2.5, WT.fine);
    s += G(k.earc(hx, hy, len, len, 183, 212), WT.small) + G(k.earc(hx, hy, len - 40, len - 40, 188, 210), WT.small);
    const tip = B(len - 14, 0), py = 334, pr = 30, px = 375;
    s += rope([tip, [px - 20, py - 22]]) + C(...tip, 8, WT.part);
    s += R(368, 300, 382, py, WT.part) + C(px, py, pr, WT.bold) + C(px, py, pr - 8, WT.fine) + axle(px, py);
    s += rope(k.earc(px, py, pr, pr, 228, 360)) ;
    s += C(hx, hy, 12, WT.bold) + axle(hx, hy, 6);

    // ---- the rack: it slides down and hauls the chain ----
    const m = 11, pitch = Math.PI * m, gx = 424 + m * 9, gy = 420, N = 18;
    const a0 = 180, sOff = (a0 - 180) * Math.PI / 180 * m * N / 2;
    const rx = 424, ty = [];
    for (let i = -4; i < 6; i++) { const y = gy - sOff - pitch / 2 - i * pitch; if (y > 388 && y < 640) ty.push(y); }
    ty.sort((a, b) => a - b);
    const rackR = [[rx - 1.2 * m, 370]];
    ty.forEach((y, i) => { if (i < 3) rackR.push([rx - 1.2 * m, y - 0.34 * pitch], [rx, y - 0.23 * pitch], [rx + m, y - 0.13 * pitch], [rx + m, y + 0.13 * pitch], [rx, y + 0.23 * pitch], [rx - 1.2 * m, y + 0.34 * pitch]); });
    s += rope([[px + pr, py], [px + pr, 372]]);
    s += S([[384, 370], ...rackR, [rx - 1.2 * m, 644], [384, 644]], WT.bold, H) + C(405, 381, 7, WT.part);
    for (const y of ty.slice(3)) s += k.dot(rx + m, y, 3, PREV) + G([[rx - 1.2 * m, y], [rx + 3, y]], WT.small, H);
    for (const y of [420, 610]) s += R(372, y - 9, 398, y + 9, WT.part) + C(378, y, 3, WT.fine);

    // ---- the gears ----
    const th = 20, gx2 = gx + Math.cos(th * Math.PI / 180) * m * (N + 12) / 2, gy2 = gy + Math.sin(th * Math.PI / 180) * m * (N + 12) / 2;
    const a2 = mesh(a0, N, th, 12);
    const th3 = 150, gx3 = gx2 + Math.cos(th3 * Math.PI / 180) * m * 10, gy3 = gy2 + Math.sin(th3 * Math.PI / 180) * m * 10;
    s += gear(gx, gy, N, m, a0, WT.bold, 6);
    s += ghost(gx2, gy2, 12, m);
    s += gear(gx3, gy3, 8, m, mesh(a2, 12, th3, 8));
    // a pawl stops the bridge falling
    const pw = P(gx, gy, m * N / 2 + 5, -40);
    s += S(k.ribbon([[700, 404], [672, 408], pw], [10, 7, 2]), WT.part) + axle(700, 404);
    // the crank and the gatekeeper who turns it
    const kn = P(gx3, gy3, 36, 160);
    s += S(k.ribbon([[gx3, gy3], kn], [7, 6]), WT.part) + axle(gx3, gy3) + C(...kn, 9, WT.bold);
    s += mouse(458, 660, 1, kn);

    // ---- the gate passage: door and the bolt's own rack ----
    s += S([[382, 882], [382, 752], [400, 718], [434, 700], [468, 718], [486, 752], [486, 882]], WT.bold);
    for (const x of [408, 434, 460]) s += L([[x, x === 434 ? 702 : 712], [x, 880]], WT.fine, H);
    for (const y of [756, 848]) { s += R(382, y - 7, 472, y + 7, WT.small); for (let x = 394; x < 470; x += 22) s += C(x, y, 2.5, WT.fine); }
    s += C(462, 778, 9, WT.part) + C(462, 781, 6, WT.fine);
    const by = 820, teeth = [];
    for (let x = 512; x < 690; x += pitch) teeth.push([x, by], [x + 0.11 * pitch, by], [x + 0.21 * pitch, by - 1.2 * m], [x + 0.29 * pitch, by - 2.2 * m], [x + 0.55 * pitch, by - 2.2 * m], [x + 0.63 * pitch, by - 1.2 * m], [x + 0.73 * pitch, by]);
    s += S([[452, by], ...teeth, [716, by], [716, by + 24], [452, by + 24]], WT.bold, H);
    for (const x of [500, 700]) s += R(x - 8, by - 3, x + 8, by + 34, WT.part) + R(x - 14, by + 34, x + 14, by + 62, WT.small);
    s += ghost(600, by - m - m * 5, 10, m);
    s += G([[726, by + 12], [746, by + 12]], WT.small, H) + G([[736, by + 4], [748, by + 12], [736, by + 20]], WT.small, H);

    return s;
  }
};
