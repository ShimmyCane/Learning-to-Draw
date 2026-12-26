/* Who Rides the Carousel? The bear turns the handle, the little wheel turns the big wheel round the corner, and
   round go the seats. Numbers 1 to 4 follow the turn. The child's job: draw who is riding, paint the roof, and
   fill the queue. */
module.exports = {
  rc: { cat: "K", type: 99, level: 2, title: "Who Rides the Carousel?", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const { WT, INK, PREV } = k;
    let s = "";
    const H = { soft: false };
    const S = (p, w = WT.part, o = {}) => k.solid(p, Object.assign({ w }, o));
    const L = (p, w = WT.small, o = {}) => k.line(p, Object.assign({ w }, o));
    const C = (x, y, r, w = WT.small) => S(k.circ(x, y, r, 30), w);
    const G = (p, w = WT.fine) => L(p, w, { c: PREV, soft: false });
    const rivet = (x, y, r = 3) => C(x, y, r, WT.fine);
    const rad = a => a * Math.PI / 180, pol = (x, y, r, a) => [x + r * Math.cos(rad(a)), y + r * Math.sin(rad(a))];
    const arrow = (cx, cy, rx, ry, a0, a1) => { const p = k.earc(cx, cy, rx, ry, a0, a1), e = p[p.length - 1], q = p[p.length - 3], t = Math.atan2(e[1] - q[1], e[0] - q[0]) * 180 / Math.PI;
      return L(p, WT.bold) + L([pol(e[0], e[1], 13, t + 150), e, pol(e[0], e[1], 13, t - 150)], WT.bold, H); };

    // ---- the two bevel gears, in true perspective: both cones share the apex (OX, OY) ----
    const OX = 340, OY = 870, R1 = 122, R2 = 66, N1 = 24, N2 = 13; // pitch radii; teeth in the same ratio
    const TILT = 0.27, CT = Math.cos(Math.asin(TILT)), IN = 0.66;  // look slightly down; IN = inner end of a tooth
    const proj = ([x, y, z]) => [OX + x, OY - y * CT + z * TILT];
    const depth = ([, y, z]) => y * TILT + z * CT;
    // axis "up": the big gear (below the apex). axis "across": the pinion (right of the apex).
    const big = (a, t, rr) => { const h = R2 * t, r = R1 * t; const n = [R2, R1], l = Math.hypot(...n); // cone normal: out and up
      return [(r + rr * n[0] / l) * Math.sin(a), -h + rr * n[1] / l, (r + rr * n[0] / l) * Math.cos(a)]; };
    const pin = (a, t, rr) => { const d = R1 * t, r = R2 * t, n = [R1, R2], l = Math.hypot(...n);
      return [d - rr * n[1] / l, (r + rr * n[0] / l) * Math.cos(a), (r + rr * n[0] / l) * Math.sin(a)]; };
    const TH = 15;
    // one gear as a list of faces, far ones first
    const bevel = (f, N, a0, skip) => {
      const faces = [], q = 2 * Math.PI / N;
      const add = (pts, w, z) => faces.push({ z: z !== undefined ? z : pts.reduce((t, p) => t + depth(p), 0) / pts.length, svg: S(pts.map(proj), w, H) });
      for (let i = 0; i < N; i++) {
        const a = a0 + i * q;
        for (let j = 0; j < 4; j++) { const b = a + j * q / 4, c = b + q / 4;           // the cone under the teeth
          add([f(b, IN, 0), f(c, IN, 0), f(c, 1, 0), f(b, 1, 0)].map(p => p), WT.fine * 0.01); }
        if (skip(a)) continue;
        const b0 = a - q * 0.29, b1 = a + q * 0.29, t0 = a - q * 0.17, t1 = a + q * 0.17;
        const P = [f(b0, IN, 0), f(t0, IN, TH * IN), f(t1, IN, TH * IN), f(b1, IN, 0)], Q = [f(b0, 1, 0), f(t0, 1, TH), f(t1, 1, TH), f(b1, 1, 0)];
        const z = [...P, ...Q].reduce((t, p) => t + depth(p), 0) / 8 + 8;
        const set = [[P[0], P[1], Q[1], Q[0]], [P[2], P[3], Q[3], Q[2]], P, [P[1], P[2], Q[2], Q[1]], Q].map((pts, n) => ({ pts, d: pts.reduce((t, p) => t + depth(p), 0) / 4, w: n === 4 ? WT.bold : WT.part }));
        set.sort((u, v) => u.d - v.d);
        faces.push({ z, svg: set.map(u => S(u.pts.map(proj), u.w, H)).join("") });
      }
      return faces.sort((u, v) => u.z - v.z).map(u => u.svg).join("");
    };
    const ring = (f, t, r = 0) => { const o = []; for (let i = 0; i <= 72; i++) o.push(proj(f(i / 72 * 2 * Math.PI, t, r))); return o; };
    const visible = (f, t) => { const o = []; for (let i = 0; i <= 36; i++) o.push(proj(f(-Math.PI / 2 + i / 36 * Math.PI, t, 0))); return o; };

    // ---- the carousel ----
    const CX = OX, FY = 732, TY = 292, RR = 272;                                  // floor and canopy rim heights
    const at = (a, r, y) => [CX + r * Math.sin(rad(a)), y + r * 0.17 * Math.cos(rad(a))];
    const pole = (a, r = 186) => { const [x, y] = at(a, r, FY), [, y2] = at(a, r, TY); let o = S([[x - 5, y2], [x + 5, y2], [x + 5, y], [x - 5, y]], WT.part, H);
      for (let t = y2 + 18; t < y - 10; t += 22) o += L([[x - 5, t + 7], [x + 5, t - 3]], WT.fine, H); return o + S(k.earc(x, y, 12, 4, 0, 360), WT.part); };

    // sky: balloons, one still to draw
    const balloon = (x, y, r) => S(k.earc(x, y, r, r * 1.18, 0, 360), WT.part) + S([[x - 5, y + r * 1.18 + 9], [x, y + r * 1.18], [x + 5, y + r * 1.18 + 9]], WT.small, H) + L([[x, y + r * 1.18 + 9], [x - 8, y + r * 2], [x + 4, y + r * 2.7], [x - 4, y + r * 3.4]], WT.fine) + L(k.earc(x - r * 0.35, y - r * 0.4, r * 0.25, r * 0.4, 110, 220), WT.fine);
    s += balloon(690, 270, 32) + balloon(752, 322, 26) + balloon(736, 228, 21);
    const dots = p => k.sample(p, 9).map(q => k.dot(q[0], q[1], 1, PREV)).join("");
    s += dots(k.earc(684, 450, 30, 36, 0, 360, 40)) + dots([[684, 486], [676, 520], [690, 550], [680, 590]]);

    // canopy
    const tip = [CX, 212], rim = []; for (let a = -90; a <= 90; a += 22.5) rim.push(at(a, RR, TY));
    s += S([[CX - RR, TY], tip, [CX + RR, TY], ...rim.slice().reverse()], WT.edge, H);
    for (const p of rim.slice(1, -1)) s += L([tip, [(tip[0] + p[0]) / 2 + (p[0] - CX) * 0.01, (tip[1] + p[1]) / 2 + 7], p], WT.part);
    for (let i = 0; i < rim.length - 1; i++) { const a = rim[i], b = rim[i + 1], m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; s += S([a, [a[0], a[1] + 14], [m[0], m[1] + 30], [b[0], b[1] + 14], b], WT.part) + C(m[0], m[1] + 16, 4, WT.fine); }
    s += L([[CX, 212], [CX, 193]], WT.part, H) + S([[CX, 193], [CX + 36, 200], [CX, 209]], WT.part, H);
    for (const [x, y, r] of [[146, 281, 9], [193, 262, 7.5], [238, 243, 5.5]]) s += L(k.heartPts(x, y, r), WT.small, { close: true });

    // platform
    s += S([...k.earc(CX, FY, RR, 40, 0, 180), [CX - RR, FY + 18], ...k.earc(CX, FY + 18, RR, 40, 180, 0)], WT.edge, H);
    s += S(k.earc(CX, FY, RR, 40, 0, 360), WT.bold);
    for (let a = -75; a <= 75; a += 25) { const [x] = at(a, RR, FY); s += C(x, FY + 40 * Math.cos(rad(a)) + 9, 4.5, WT.small); }

    // three poles, wide apart
    const PL = [CX - 196, CX, CX + 196];
    const post = (x) => { let o = S([[x - 6, TY + 30], [x + 6, TY + 30], [x + 6, FY + 6], [x - 6, FY + 6]], WT.part, H);
      for (let t = TY + 50; t < FY - 6; t += 22) o += L([[x - 6, t + 7], [x + 6, t - 3]], WT.fine, H); return o + S(k.earc(x, FY + 6, 14, 5, 0, 360), WT.part); };
    for (const x of PL) s += post(x);

    // a carousel horse, facing right; (x, y) is the middle of its body
    const horse = (x, y) => { const T = pts => pts.map(([u, v]) => [x + u * 0.9, y + v * 0.9]); let o = "";
      const leg = p => S(T(k.ribbon(p, [12, 8, 6])), WT.part) + S(T([[p[2][0] - 8, p[2][1] - 3], [p[2][0] + 7, p[2][1] - 3], [p[2][0] + 10, p[2][1] + 11], [p[2][0] - 10, p[2][1] + 11]]), WT.part, H);
      o += S(T([[-48, -14], [-70, -24], [-88, -8], [-90, 20], [-82, 44], [-74, 20], [-66, 36], [-62, 8], [-46, 4]]), WT.bold);
      o += leg([[-34, 12], [-62, 30], [-58, 60]]) + leg([[36, 8], [62, 28], [50, 54]]);
      o += S(T(k.earc(-4, 0, 54, 30, 0, 360, 30)), WT.edge);
      o += leg([[-20, 14], [-42, 42], [-32, 68]]) + leg([[42, 6], [76, 16], [70, 46]]);
      o += S(T([[18, -14], [32, -54], [52, -74], [72, -68], [98, -42], [96, -26], [80, -22], [62, -38], [52, 6]]), WT.edge);
      o += S(T([[44, -68], [46, -92], [60, -72]]), WT.part, H) + S(T([[46, -72], [28, -66], [32, -50], [18, -42], [24, -26], [10, -16], [26, -10], [40, -40]]), WT.bold);
      o += C(...T([[66, -52]])[0], 6, WT.small) + k.dot(...T([[68, -51]])[0], 3, INK) + k.dot(...T([[90, -34]])[0], 2.2, INK) + L(T([[80, -28], [88, -28], [94, -31]]), WT.small);
      // saddle cloth
      o += S(T([[-28, -28], [16, -30], [20, 8], [8, 2], [-4, 14], [-16, 2], [-30, 10]]), WT.part) + L(k.starPts(x - 5, y - 9, 8, 3.5), WT.fine, { close: true, soft: false });
      return o; };

    // 1: a finished rider shows how: a mouse holding the pole
    { const x = PL[0], y = 610;
      s += horse(x, y);
      s += L([[x - 34, y - 42], [x - 58, y - 38], [x - 66, y - 60], [x - 54, y - 76]], WT.part);
      s += S([[x - 40, y - 24], [x - 36, y - 62], [x - 22, y - 74], [x - 6, y - 64], [x - 2, y - 24]], WT.bold);
      s += C(x - 36, y - 114, 13, WT.bold) + C(x - 6, y - 119, 13, WT.bold) + C(x - 19, y - 94, 23, WT.bold) + k.dot(x - 15, y - 100, 3, INK) + k.dot(x - 2, y - 99, 3, INK) + C(x + 4, y - 89, 4.5, WT.part) + L([[x - 14, y - 82], [x - 8, y - 79], [x - 2, y - 82]], WT.small);
      s += S(k.ribbon([[x - 18, y - 60], [x - 6, y - 50], [x - 1, y - 54]], [6, 5, 4]), WT.part) + C(x, y - 55, 7, WT.part);
      s += S(k.ribbon([[x - 26, y - 28], [x - 2, y - 24], [x - 4, y + 4]], [8, 7, 6]), WT.part) + S(k.earc(x + 2, y + 8, 10, 6, 0, 360), WT.part); }
    // 2: a horse waiting: draw who rides it
    s += horse(PL[1], 610);
    // 3: only a saddle on the pole: draw the animal, then its rider
    { const x = PL[2], y = 610;
      s += S([[x - 36, y - 30], [x - 24, y - 20], [x, y - 17], [x + 24, y - 20], [x + 36, y - 34], [x + 32, y - 2], [x + 16, y + 8], [x - 18, y + 8], [x - 32, y - 2]], WT.bold) + L([[x - 24, y - 6], [x, y - 2], [x + 24, y - 6]], WT.fine);
      s += dots(k.smooth([[x + 16, y - 20], [x + 26, y - 52], [x + 34, y - 76], [x + 56, y - 82], [x + 68, y - 68], [x + 58, y - 58], [x + 46, y - 62], [x + 42, y - 40], [x + 46, y - 12], [x + 34, y + 16], [x + 6, y + 30], [x - 26, y + 26], [x - 46, y + 6], [x - 58, y - 24], [x - 36, y - 14]], 8));
      s += k.dot(x + 52, y - 71, 2.6, PREV); }
    s += arrow(CX, FY - 2, RR + 22, 62, 152, 112);

    // ---- under the floor: the gears ----
    const GY = OY + R2 * CT;
    s += S([[OX - 14, FY + 58], [OX + 14, FY + 58], [OX + 14, GY], [OX - 14, GY]], WT.bold, H);

    // ---- the big gear: a drum under its teeth ----
    s += S([...k.earc(OX, GY + 22, R1, R1 * TILT, 0, 180), [OX - R1, GY], ...k.earc(OX, GY, R1, R1 * TILT, 180, 0)], WT.edge, H);
    for (let a = 20; a < 180; a += 28) { const x = OX + R1 * Math.cos(rad(a)), y = GY + R1 * TILT * Math.sin(rad(a)); s += rivet(x, y + 12); }

    s += S(ring(big, 1), WT.bold, H);
    s += bevel(big, N1, Math.PI / 2, () => false);
    s += S(ring(big, IN), WT.bold, H);
    const HY = OY + R2 * IN * CT;
    s += S(k.earc(OX, HY, 46, 46 * TILT, 0, 360), WT.part);
    s += S([[OX - 14, FY + 58], [OX + 14, FY + 58], ...k.earc(OX, HY, 14, 4, 0, 180)], WT.bold, H);
    // ---- the flat shaft and the little gear (half a tooth off, so they mesh) ----
    const PX = OX + R1, SX = 604;
    s += S([[PX, OY - 11], [SX, OY - 11], [SX, OY + 11], [PX, OY + 11]], WT.bold, H);
    s += S([[522, OY + 20], [548, OY + 20], [556, 1006], [514, 1006]], WT.bold, H) + S([[520, OY - 24], [550, OY - 24], [550, OY + 24], [520, OY + 24]], WT.bold, H) + rivet(535, OY - 16) + rivet(535, OY + 16);
    s += S(ring(pin, 1), WT.bold, H);
    s += bevel(pin, N2, Math.PI + Math.PI / N2, () => false);
    s += S([...k.earc(PX, OY, 20, R2 * CT, -90, 90), [PX, OY + R2 * CT]], WT.part, H) + S(k.earc(PX, OY, 20, R2 * CT, 0, 360), WT.bold);
    s += S(k.earc(PX + 5, OY, 9, 25, 0, 360), WT.part) + S([[PX + 5, OY - 11], [520, OY - 11], [520, OY + 11], [PX + 5, OY + 11]], WT.part, H);

    // ---- the crank and the bear who turns it ----
    s += C(SX, OY, 56, WT.edge) + C(SX, OY, 45, WT.part);
    for (let a = 15; a < 360; a += 60) s += L([[SX, OY], pol(SX, OY, 45, a)], WT.bold, H);
    s += C(SX, OY, 14, WT.bold) + C(SX, OY, 5, WT.part);
    const hx = SX + 28, hy = OY + 26;
    s += arrow(SX, OY, 72, 72, 228, 300);

    const BX = 718, DOWN = 118;
    s += `<g transform="translate(0 ${DOWN})">`;
    s += S(k.earc(BX - 18, 874, 24, 12, 0, 360), WT.bold) + S(k.earc(BX + 26, 874, 24, 12, 0, 360), WT.bold);
    s += S([[BX - 22, 780], [BX + 16, 770], [BX + 46, 794], [BX + 52, 836], [BX + 40, 868], [BX + 4, 874], [BX - 26, 862], [BX - 34, 824]], WT.edge);
    s += S(k.earc(BX + 2, 832, 22, 30, 0, 360), WT.small);
    s += C(BX - 28, 724, 13, WT.bold) + C(BX + 28, 724, 13, WT.bold) + C(BX - 28, 724, 6, WT.fine) + C(BX + 28, 724, 6, WT.fine);
    s += C(BX, 752, 33, WT.edge) + S(k.earc(BX - 9, 766, 18, 13, 0, 360), WT.part) + S(k.earc(BX - 18, 760, 7, 5, 0, 360), WT.small) + L([[BX - 16, 772], [BX - 8, 775], [BX - 2, 770]], WT.small);
    for (const x of [BX - 15, BX + 7]) s += C(x, 742, 6, WT.small) + k.dot(x - 2, 743, 3, INK);
    s += S(k.ribbon([[BX - 22, 806], [BX - 48, 774], [hx - 4, hy - DOWN + 6]], [12, 10, 8]), WT.bold) + "</g>";
    s += S(k.ribbon([[hx - 10, hy - 7], [hx + 8, hy + 2]], [7, 7]), WT.bold) + C(hx, hy, 11, WT.part) + L([[hx - 6, hy - 7], [hx + 1, hy - 2]], WT.fine) + L([[hx - 9, hy - 2], [hx - 2, hy + 3]], WT.fine);
    s += L([[50, 1008], [800, 1008]], WT.bold);
    for (const x of [62, 100, 176, 640, 780]) s += L([[x - 10, 1008], [x - 7, 998], [x - 3, 1007], [x, 993], [x + 3, 1008]], WT.small, H);
    // 1 the bear turns the handle, 2 the little wheel, 3 the big wheel, and round go the horses
    const num = (x, y, n) => C(x, y, 17, WT.part) + k.text(x, y + 9, n, { size: 26, anchor: "middle", font: "gear", weight: 700 });
    s += num(690, 814, "1") + num(486, 790, "2") + num(160, 874, "3");
    s += arrow(OX, OY + 30, 170, 56, 166, 126);
    return s;
  }
};
