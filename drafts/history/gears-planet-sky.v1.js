/* The Sky Machine: a planetary gear set as an orrery. Sun wheel 18, planets 18, fixed ring 54, on one carrier strap.
   The child cuts the last quarter of the ring, adds the fourth planet wheel and its moon, and the missing phases. */
module.exports = {
  rc: { cat: "K", type: 93, level: 2, title: "The Sky Machine", how: "", inspired: "Felix Gear Wars" },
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

    const CX = 425, CY = 604, M = 9.4, NS = 18, NP = 18, NR = 54, RC = M * (NS + NP) / 2, RR = M * NR / 2;
    // ---- night sky ----
    for (const [x, y, r] of [[80, 330, 13], [140, 262, 8], [210, 214, 10], [662, 214, 7], [778, 322, 11], [72, 620, 7], [784, 640, 8], [96, 800, 9], [760, 800, 12], [604, 270, 6], [250, 300, 6]]) s += star(x, y, r);
    for (const [x, y] of [[104, 232], [180, 320], [66, 480], [786, 520], [634, 320], [290, 212], [540, 196], [66, 720], [790, 900]]) s += k.dot(x, y, 2.2, PREV);
    // a comet
    s += C(712, 262, 15, WT.part) + star(712, 262, 8);
    for (const [a, b] of [[[724, 250], [786, 198]], [[727, 262], [796, 232]], [[715, 247], [748, 196]]]) s += L([a, [(a[0] + b[0]) / 2 + 4, (a[1] + b[1]) / 2 + 2], b], WT.small);

    // ---- the stand ----
    s += S([[380, 880], [470, 880], [462, 920], [478, 956], [458, 980], [392, 980], [372, 956], [388, 920]], WT.edge);
    s += L([[386, 920], [464, 920]], WT.part, H) + L([[378, 956], [472, 956]], WT.part, H);
    for (const g of [-1, 1]) { s += S(k.ribbon([[425 + g * 36, 950], [425 + g * 110, 958], [425 + g * 160, 988], [425 + g * 190, 1002]], [13, 11, 9, 11]), WT.bold);
      for (const d of [-9, 0, 9]) s += L([[425 + g * 190 + d * 0.5, 1010], [425 + g * 190 + d * 1.5, 1019]], WT.part, H); }
    s += S([[400, 980], [450, 980], [456, 1008], [394, 1008]], WT.part, H);

    // ---- the ring: fixed, teeth inward, a quarter left to cut ----
    const sph = 0;
    const planets = [225, 315, 135, 45].map(t => { const ph = mesh(t, sph, NS, NP), p = P(CX, CY, RC, t); return { t, ph, x: p[0], y: p[1] }; });
    const uP = ((((planets[0].t - planets[0].ph) / (360 / NP)) % 1) + 1) % 1, rph = planets[0].t - ((uP - 0.5 + 1) % 1) * (360 / NR);
    s += C(CX, CY, 292, WT.edge) + C(CX, CY, 280, WT.fine);
    const inner = [];
    for (let i = 0; i < NR; i++) { const a = (((rph + i * 360 / NR) % 360) + 360) % 360;
      if (a > 6 && a < 86) inner.push(P(CX, CY, RR + 1.15 * M, a - 2), P(CX, CY, RR + 1.15 * M, a + 2)); else inner.push(...tooth(CX, CY, NR, M, rph, i, true)); }
    inner.sort((p, q) => ((Math.atan2(p[1] - CY, p[0] - CX) + 6.2832) % 6.2832) - ((Math.atan2(q[1] - CY, q[0] - CX) + 6.2832) % 6.2832));
    s += L(inner, WT.bold, { soft: false, close: true });
    s += k.dotted(k.earc(CX, CY, RR - 0.9 * M, RR - 0.9 * M, 8, 86), 9, 1.8);
    { let first = true; for (let i = 0; i < NR; i++) { const a = (((rph + i * 360 / NR) % 360) + 360) % 360; if (first && a > 8 && a < 15) { s += G(tooth(CX, CY, NR, M, rph, i, true), WT.small, H); first = false; } } }
    for (let a = 0; a < 360; a += 30) s += screw(...P(CX, CY, 279, a + 15), 6, a);

    // ---- the carrier: a strap from pin to pin, behind the planets ----
    for (const r of [-11, 11]) s += L(k.circ(CX, CY, RC + r, 80), WT.part);
    for (const a of [0, 90, 180, 270]) s += rivet(...P(CX, CY, RC, a), 6);

    // ---- the sun wheel ----
    s += S(teeth(CX, CY, NS, M, sph), WT.edge, H) + C(CX, CY, 68, WT.part);
    for (let a = 0; a < 360; a += 30) s += S([P(CX, CY, 44, a - 11), P(CX, CY, 56, a - 3), P(CX, CY, 66, a + 6), P(CX, CY, 52, a + 6), P(CX, CY, 44, a + 11)], WT.small);
    s += C(CX, CY, 44, WT.bold);
    for (const g of [-1, 1]) { s += L(k.earc(CX + g * 17, CY - 8, 10, 8, 180, 360), WT.part) + k.dot(CX + g * 17, CY - 9, 4, INK) + L(k.earc(CX + g * 26, CY + 11, 7, 5, 0, 360), WT.fine); }
    s += C(CX, CY + 4, 8, WT.part) + rivet(CX, CY + 4, 3) + L([[CX - 18, CY + 20], [CX, CY + 30], [CX + 18, CY + 20]], WT.part);

    // ---- three planet wheels with their moons, the fourth waiting ----
    planets.forEach((p, i) => {
      const { x, y } = p;
      if (i === 3) { s += ghost(x, y, NP, M) + axle(x, y) + G(tooth(x, y, NP, M, p.ph, Math.round((225 - p.ph) / 20)), WT.small, H) + G(tooth(x, y, NP, M, p.ph, Math.round((225 - p.ph) / 20) + 1), WT.small, H); return; }
      s += S(teeth(x, y, NP, M, p.ph), WT.edge, H) + C(x, y, 66, WT.part);
      for (let a = 45; a < 360; a += 90) s += rivet(...P(x, y, 59, a), 3);
      if (i === 0) {          // a sleepy crescent
        s += S([[x + 8, y - 50], [x - 22, y - 42], [x - 42, y - 18], [x - 46, y + 8], [x - 32, y + 34], [x - 6, y + 50], [x + 26, y + 44], [x + 4, y + 32], [x - 10, y + 14], [x - 12, y - 8], [x - 4, y - 30]], WT.bold);
        s += L([[x - 34, y - 8], [x - 27, y - 3], [x - 19, y - 7]], WT.part) + L([[x - 30, y + 22], [x - 20, y + 24], [x - 14, y + 18]], WT.small) + star(x + 30, y - 22, 11) + star(x + 40, y + 14, 7);
      } else if (i === 1) {   // a full moon with craters
        s += C(x, y, 49, WT.bold);
        for (const [a, b, r] of [[-22, -24, 11], [24, -26, 7], [30, 18, 12], [-28, 20, 7], [2, 33, 5]]) s += C(x + a, y + b, r, WT.small) + G(k.earc(x + a, y + b, r * 0.65, r * 0.65, 40, 200));
        s += eye(x - 12, y - 6, 6) + eye(x + 13, y - 6, 6) + L(k.earc(x, y + 12, 9, 7, 20, 160), WT.part);
      } else {                // a ringed world
        s += C(x, y, 36, WT.bold) + G(k.earc(x, y - 12, 31, 9, 10, 170)) + G(k.earc(x, y + 16, 30, 8, 10, 170));
        const ring = rr => k.earc(x, y, rr, rr * 0.28, -20, 200).map(q => [x + (q[0] - x) * 0.96 - (q[1] - y) * -0.28, y + (q[0] - x) * -0.28 + (q[1] - y) * 0.96]);
        s += L(ring(60), WT.bold) + L(ring(50), WT.part) + star(x + 34, y - 40, 8);
      }
    });

    // ---- moon phases: two drawn, two to do ----
    const moon = (x, y, f) => C(x, y, 19, WT.part) + L(k.earc(x, y, 19 * f, 19, -90, 90), WT.part) + [-12, -6, 0, 6, 12].map(d => G([[x - 16 + Math.abs(d) * 0.4, y + d], [x + (19 * f) * Math.sqrt(1 - d * d / 361) - 3, y + d]], WT.fine, H)).join("");
    s += moon(72, 890, 0.5) + moon(72, 942, 0) + k.dotted(k.circ(72, 994, 19, 24), 8, 1.6);
    s += moon(124, 1000, -0.5).replace(/^$/, "") + k.dotted(k.circ(176, 1000, 19, 24), 8, 1.6);

    // ---- the astronomer mouse with a spyglass ----
    s += S([[640, 990], [770, 990], [778, 1020], [632, 1020]], WT.part, H) + G([[650, 1004], [760, 1004]], WT.fine, H);
    s += mouse(700, 990, -1, 668, 918);
    s += S([[672, 926], [662, 912], [724, 862], [738, 880]], WT.bold, H) + S([[722, 860], [732, 850], [752, 874], [740, 884]], WT.part, H) + L([[680, 912], [692, 926]], WT.small, H) + C(668, 918, 7, WT.part);
    // an owl keeping watch on top
    s += S([[398, 312], [390, 270], [398, 238], [392, 208], [410, 222], [426, 218], [442, 222], [460, 208], [454, 238], [462, 272], [452, 312], [426, 318]], WT.bold);
    s += C(413, 244, 14, WT.part) + C(440, 244, 14, WT.part) + k.dot(415, 245, 6, INK) + k.dot(438, 245, 6, INK) + S([[421, 254], [433, 254], [427, 268]], WT.small, H);
    for (const g of [-1, 1]) s += L([[426 + g * 34, 262], [426 + g * 22, 284], [426 + g * 26, 304]], WT.part);
    for (const [x, y] of [[414, 280], [438, 280], [426, 292], [414, 302], [438, 302]]) s += L([[x - 5, y - 3], [x, y + 2], [x + 5, y - 3]], WT.fine);
    for (const x of [414, 438]) for (const d of [-6, 0, 6]) s += L([[x + d, 312], [x + d, 322]], WT.part, H);
    return s;
  }
};
