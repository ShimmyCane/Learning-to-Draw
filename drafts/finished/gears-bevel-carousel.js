/* The Corner Gears Carousel. A crank turns a flat shaft; a small bevel gear on its end meshes a big bevel gear
   on the upright pole, so the turn goes round the corner and the carousel spins. The child cuts the missing
   teeth, and puts riders on the empty poles. */
module.exports = {
  rc: { cat: "K", type: 99, level: 2, title: "The Corner Gears Carousel", how: "", inspired: "Felix Gear Wars" },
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
    const OX = 330, OY = 714, R1 = 150, R2 = 81, N1 = 24, N2 = 13; // pitch radii; teeth in the same ratio
    const TILT = 0.27, CT = Math.cos(Math.asin(TILT)), IN = 0.66;  // look slightly down; IN = inner end of a tooth
    const proj = ([x, y, z]) => [OX + x, OY - y * CT + z * TILT];
    const depth = ([, y, z]) => y * TILT + z * CT;
    // axis "up": the big gear (below the apex). axis "across": the pinion (right of the apex).
    const big = (a, t, rr) => { const h = R2 * t, r = R1 * t; const n = [R2, R1], l = Math.hypot(...n); // cone normal: out and up
      return [(r + rr * n[0] / l) * Math.sin(a), -h + rr * n[1] / l, (r + rr * n[0] / l) * Math.cos(a)]; };
    const pin = (a, t, rr) => { const d = R1 * t, r = R2 * t, n = [R1, R2], l = Math.hypot(...n);
      return [d - rr * n[1] / l, (r + rr * n[0] / l) * Math.cos(a), (r + rr * n[0] / l) * Math.sin(a)]; };
    const TH = 17;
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
    const CX = OX, FY = 578, TY = 320;                                  // floor and canopy rim heights
    const at = (a, r, y) => [CX + r * Math.sin(rad(a)), y + r * 0.17 * Math.cos(rad(a))];
    const pole = (a, r = 186) => { const [x, y] = at(a, r, FY), [, y2] = at(a, r, TY); let o = S([[x - 5, y2], [x + 5, y2], [x + 5, y], [x - 5, y]], WT.part, H);
      for (let t = y2 + 18; t < y - 10; t += 22) o += L([[x - 5, t + 7], [x + 5, t - 3]], WT.fine, H); return o + S(k.earc(x, y, 12, 4, 0, 360), WT.part); };

    // sky
    const balloon = (x, y, r) => S(k.earc(x, y, r, r * 1.18, 0, 360), WT.part) + S([[x - 5, y + r * 1.18 + 9], [x, y + r * 1.18], [x + 5, y + r * 1.18 + 9]], WT.small, H) + L([[x, y + r * 1.18 + 9], [x - 8, y + r * 2], [x + 4, y + r * 2.7], [x - 4, y + r * 3.4]], WT.fine) + L(k.earc(x - r * 0.35, y - r * 0.4, r * 0.25, r * 0.4, 110, 220), WT.fine);
    s += balloon(668, 262, 30) + balloon(724, 306, 24) + balloon(702, 228, 20);
    // bunting
    const bunt = k.smooth([[560, 400], [640, 440], [720, 440], [800, 405]], 6);
    s += L(bunt, WT.small);
    for (let i = 1; i < bunt.length - 1; i += 3) { const [x, y] = bunt[i]; s += S([[x - 9, y], [x + 9, y + 2], [x, y + 24]], WT.small, H); }

    // back poles, centre pole
    s += pole(130) + pole(230);
    s += S([[CX - 20, TY], [CX + 20, TY], [CX + 20, FY + 4], [CX - 20, FY + 4]], WT.bold, H);
    for (let y = 350; y < FY; y += 34) s += L([[CX - 20, y + 16], [CX + 20, y - 4]], WT.small, H);

    // canopy
    const tip = [CX, 214], rim = []; for (let a = -90; a <= 90; a += 22.5) rim.push(at(a, 228, TY));
    s += S([[CX - 228, TY], tip, [CX + 228, TY], ...rim.slice().reverse()], WT.edge, H);
    for (const p of rim.slice(1, -1)) s += L([tip, [(tip[0] + p[0]) / 2 + (p[0] - CX) * 0.01, (tip[1] + p[1]) / 2 + 7], p], WT.part);
    for (let i = 0; i < rim.length - 1; i++) { const a = rim[i], b = rim[i + 1], m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; s += S([a, [a[0], a[1] + 14], [m[0], m[1] + 30], [b[0], b[1] + 14], b], WT.part) + C(m[0], m[1] + 16, 4, WT.fine); }
    s += L([[CX, 214], [CX, 196]], WT.part, H) + S([[CX, 196], [CX + 36, 202], [CX, 212]], WT.part, H);

    // platform
    s += S([...k.earc(CX, FY, 232, 40, 0, 180), [CX - 232, FY + 18], ...k.earc(CX, FY + 18, 232, 40, 180, 0)], WT.edge, H);
    s += S(k.earc(CX, FY, 232, 40, 0, 360), WT.bold);
    s += S(k.earc(CX, FY, 32, 7, 0, 360), WT.part);
    for (let a = -75; a <= 75; a += 25) { const [x, y] = at(a, 232, FY); s += C(x, FY + 40 * Math.cos(rad(a)) + 9, 4.5, WT.small); }

    // front poles and riders
    s += pole(-68) + pole(68) + pole(0);
    // a duck rider, finished
    { const [x] = at(-68, 186, FY), y = 488;
      s += S([[x - 46, y - 6], [x - 62, y - 30], [x - 36, y - 20], [x - 12, y - 22], [x + 10, y - 20], [x + 16, y - 44], [x + 40, y - 46], [x + 44, y - 16], [x + 46, y + 6], [x + 30, y + 26], [x, y + 32], [x - 30, y + 24]], WT.bold);
      s += C(x + 28, y - 52, 22, WT.bold) + C(x + 34, y - 57, 6, WT.small) + k.dot(x + 36, y - 57, 3, INK) + S([[x + 47, y - 54], [x + 68, y - 48], [x + 48, y - 40]], WT.part);
      s += S([[x - 30, y - 2], [x - 6, y - 10], [x + 18, y - 4], [x + 4, y + 14], [x - 16, y + 14]], WT.part) + L([[x - 14, y + 2], [x + 6, y]], WT.fine);
      s += L([[x - 18, y - 20], [x - 10, y - 32], [x + 8, y - 30], [x + 12, y - 20]], WT.part) + rivet(x, y - 8); }
    // a snail rider, finished
    { const [x] = at(68, 186, FY), y = 492;
      s += S([[x - 58, y + 26], [x - 30, y + 14], [x + 20, y + 10], [x + 30, y - 30], [x + 44, y - 40], [x + 58, y - 30], [x + 56, y + 4], [x + 46, y + 26], [x + 10, y + 32], [x - 30, y + 32]], WT.bold);
      for (const [a, b] of [[36, 26], [52, 62]]) s += L([[x + a, y - 34], [x + b, y - 60]], WT.part) + C(x + b, y - 62, 6, WT.part) + k.dot(x + b + 1, y - 62, 2.6, INK);
      s += L([[x + 42, y - 14], [x + 48, y - 10], [x + 55, y - 13]], WT.small);
      s += C(x - 6, y - 14, 36, WT.bold); const sp = []; for (let a = 0; a <= 720; a += 30) sp.push(pol(x - 6, y - 14, 30 - a / 28, a)); s += L(sp, WT.part); }
    // the empty pole: a dotted saddle for the child's rider
    { const [x, yy] = at(0, 186, FY), y = 512; s += k.dotted([[x - 34, y], [x - 26, y + 16], [x, y + 21], [x + 26, y + 16], [x + 34, y - 6], [x + 20, y], [x - 16, y + 2], [x - 34, y]], 8, 1.9); }
    s += arrow(CX, FY - 4, 262, 58, 158, 116);

    // ---- the cut-open box under the floor ----
    s += S([[64, 634], [108, 628], [108, 880], [64, 880]], WT.part, H) + S([[552, 628], [596, 634], [596, 880], [552, 880]], WT.part, H);
    for (let y = 648; y < 872; y += 26) for (const x of [64, 552]) s += L([[x + 4, y + 16], [x + 40, y]], WT.fine, H);
    s += S([[50, 880], [612, 880], [612, 906], [50, 906]], WT.edge, H);
    // upright pole down through the big gear into its bearing
    s += S([[OX - 14, FY + 40], [OX + 14, FY + 40], [OX + 14, OY + R2 * CT], [OX - 14, OY + R2 * CT]], WT.bold, H);
    for (const y of [644, 668]) s += L([[OX - 14, y], [OX + 14, y]], WT.small, H);

    // ---- the big gear: a drum under its teeth ----
    const GY = OY + R2 * CT;
    s += S([...k.earc(OX, GY + 30, R1, R1 * TILT, 0, 180), [OX - R1, GY], ...k.earc(OX, GY, R1, R1 * TILT, 180, 0)], WT.edge, H);
    for (let a = 20; a < 180; a += 28) { const x = OX + R1 * Math.cos(rad(a)), y = GY + R1 * TILT * Math.sin(rad(a)); s += rivet(x, y + 17); }
    s += S([[OX - 22, GY + 40], [OX + 22, GY + 40], [OX + 30, 880], [OX - 30, 880]], WT.part, H) + rivet(OX - 16, 872) + rivet(OX + 16, 872);

    // the gap where the child's teeth go: the front-left of the big gear
    const gone = a => { const d = Math.atan2(Math.sin(a), Math.cos(a)) * 180 / Math.PI; return d > -82 && d < -8; };
    s += S(ring(big, 1), WT.bold, H);
    s += bevel(big, N1, Math.PI / 2, gone);
    s += S(ring(big, IN), WT.bold, H);
    // the hub on top of the big gear
    const HY = OY + R2 * IN * CT;
    s += S(k.earc(OX, HY, 58, 58 * TILT, 0, 360), WT.part);
    s += S([[OX - 14, FY + 40], [OX + 14, FY + 40], ...k.earc(OX, HY, 14, 4, 0, 180)], WT.bold, H);
    for (const y of [644, 668]) s += L([[OX - 14, y], [OX + 14, y]], WT.small, H);
    // dotted guides for the missing teeth
    for (let i = 0; i < N1; i++) { const a = Math.PI / 2 + i * 2 * Math.PI / N1; if (!gone(a)) continue;
      const q = 2 * Math.PI / N1; s += k.dotted([big(a - q * 0.29, 1, 0), big(a - q * 0.17, 1, TH), big(a + q * 0.17, 1, TH), big(a + q * 0.29, 1, 0)].map(proj), 6, 1.7) + k.dotted([big(a, IN, TH * IN), big(a, 1, TH)].map(proj), 8, 1.4); }

    // ---- the flat shaft and the little gear (half a tooth off, so they mesh) ----
    const PX = OX + R1, SX = 676;
    s += S([[PX, OY - 12], [SX, OY - 12], [SX, OY + 12], [PX, OY + 12]], WT.bold, H);
    // bearing post on the box wall
    s += S([[556, OY - 28], [592, OY - 28], [592, OY + 28], [556, OY + 28]], WT.bold, H) + rivet(564, OY - 19) + rivet(584, OY - 19) + rivet(564, OY + 19) + rivet(584, OY + 19);
    // pinion: its teeth sit between those of the big gear where they touch (at the bottom)
    s += S(ring(pin, 1), WT.bold, H);
    s += bevel(pin, N2, Math.PI + Math.PI / N2, () => false);
    s += S([...k.earc(PX, OY, 24, R2 * CT, -90, 90), [PX, OY + R2 * CT]], WT.part, H) + S(k.earc(PX, OY, 24, R2 * CT, 0, 360), WT.bold);
    s += S(k.earc(PX + 6, OY, 10, 30, 0, 360), WT.part) + S([[PX + 6, OY - 12], [556, OY - 12], [556, OY + 12], [PX + 6, OY + 12]], WT.part, H) + L([[PX + 12, OY - 2], [552, OY - 2]], WT.fine, H);

    // ---- the crank and the bear who turns it ----
    s += C(SX, OY, 58, WT.edge) + C(SX, OY, 47, WT.part);
    for (let a = 15; a < 360; a += 60) s += L([[SX, OY], pol(SX, OY, 47, a)], WT.bold, H);
    s += C(SX, OY, 15, WT.bold) + C(SX, OY, 5, WT.part);
    const hx = SX + 24, hy = OY + 34;
    s += arrow(SX, OY, 76, 76, 228, 296);

    const BX = 724, DOWN = 46;                       // he stands a step lower, so he reaches up to the handle
    s += `<g transform="translate(0 ${DOWN})">`;
    s += S(k.earc(BX - 18, 874, 24, 12, 0, 360), WT.bold) + S(k.earc(BX + 26, 874, 24, 12, 0, 360), WT.bold);
    s += S([[BX - 22, 780], [BX + 16, 770], [BX + 46, 794], [BX + 52, 836], [BX + 40, 868], [BX + 4, 874], [BX - 26, 862], [BX - 34, 824]], WT.edge);
    s += S(k.earc(BX + 2, 832, 22, 30, 0, 360), WT.small);
    s += C(BX - 28, 724, 13, WT.bold) + C(BX + 28, 724, 13, WT.bold) + C(BX - 28, 724, 6, WT.fine) + C(BX + 28, 724, 6, WT.fine);
    s += C(BX, 752, 33, WT.edge) + S(k.earc(BX - 9, 766, 18, 13, 0, 360), WT.part) + S(k.earc(BX - 18, 760, 7, 5, 0, 360), WT.small) + L([[BX - 16, 772], [BX - 8, 775], [BX - 2, 770]], WT.small);
    for (const x of [BX - 15, BX + 7]) s += C(x, 742, 6, WT.small) + k.dot(x - 2, 743, 3, INK);
    s += S(k.ribbon([[BX - 22, 806], [BX - 48, 774], [hx - 4, hy - DOWN + 6]], [12, 10, 8]), WT.bold) + "</g>";
    s += S(k.ribbon([[hx - 10, hy - 7], [hx + 8, hy + 2]], [7, 7]), WT.bold) + C(hx, hy, 11, WT.part) + L([[hx - 6, hy - 7], [hx + 1, hy - 2]], WT.fine) + L([[hx - 9, hy - 2], [hx - 2, hy + 3]], WT.fine);
    s += S([[622, 926], [800, 926], [800, 948], [622, 948]], WT.bold, H);

    for (const x of [648, 764]) s += S([[x, 948], [x + 16, 948], [x + 20, 1008], [x - 4, 1008]], WT.bold, H);

    // ---- the ground: grass, and tools for a gear cutter ----
    for (let x = 56; x < 790; x += 48) s += L([[x, 1016], [x + 4, 1006], [x + 8, 1015], [x + 12, 1001], [x + 15, 1016], [x + 22, 1008]], WT.small, H);
    // spare gears lying about
    for (const [x, y, r, n] of [[120, 950, 32, 10], [180, 972, 19, 8], [610, 981, 24, 9]]) s += S(k.gearPts(x, y, r, n), WT.part, H) + C(x, y, r * 0.55, WT.small) + C(x, y, r * 0.2, WT.small);
    // a file and a little hammer
    s += S([[270, 950], [390, 940], [412, 944], [392, 954], [272, 964]], WT.part, H) + S([[226, 951], [270, 948], [272, 967], [228, 968]], WT.bold);
    for (let x = 290; x < 386; x += 12) s += L([[x, 961 - (x - 290) * 0.08], [x + 8, 950 - (x - 290) * 0.08]], WT.fine, H);
    s += S([[462, 964], [556, 944], [558, 954], [464, 974]], WT.part, H) + S([[548, 926], [576, 920], [586, 968], [558, 974]], WT.bold, H);
    return s;
  }
};
