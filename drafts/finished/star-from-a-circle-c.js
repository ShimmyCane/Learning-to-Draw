// Star Castle From Above: half a star fort seen by a bird. The child builds the other half:
// two walls, two towers, the gate, the moat and whatever lives in the lower courtyard.
module.exports = {
  rc: { cat: "K", type: 92, level: 3, title: "Star Castle From Above", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const { WT, INK, PREV, GUIDE } = k;
    let s = "";
    const L = (p, w = WT.part, o = {}) => k.line(p, Object.assign({ w }, o));
    const S = (p, w = WT.part, o = {}) => k.solid(p, Object.assign({ w }, o));
    const H = { soft: false };
    const rad = a => a * Math.PI / 180;
    const P = (x, y, r, a) => [x + r * Math.cos(rad(a)), y + r * Math.sin(rad(a))];
    const C = (x, y, r, w = WT.part, o = {}) => S(k.circ(x, y, r), w, o);
    const E = (x, y, rx, ry, rot = 0) => { const c = Math.cos(rad(rot)), n = Math.sin(rad(rot)); return k.earc(0, 0, rx, ry, 0, 360, 36).map(p => [x + p[0] * c - p[1] * n, y + p[0] * n + p[1] * c]); };
    // a shape drawn in its own frame: turned and moved
    const at = (x, y, rot, sc = 1) => (px, py) => { const c = Math.cos(rad(rot)) * sc, n = Math.sin(rad(rot)) * sc; return [x + px * c - py * n, y + px * n + py * c]; };
    const map = (t, pts) => pts.map(p => t(p[0], p[1]));

    const CX = 425, CY = 590, R = 300, RI = 184;
    const V = [];
    for (let i = 0; i < 10; i++) V.push(P(CX, CY, i % 2 ? RI : R, -90 + i * 36));

    // ---------- the star, pushed out (d > 0) or in (d < 0) ----------
    const offset = d => {
      const out = [];
      for (let i = 0; i < 10; i++) {
        const a = V[(i + 9) % 10], b = V[i], c = V[(i + 1) % 10];
        const nrm = (p, q) => { const l = Math.hypot(q[0] - p[0], q[1] - p[1]); return [(q[1] - p[1]) / l, -(q[0] - p[0]) / l]; };
        const n1 = nrm(a, b), n2 = nrm(b, c);
        if (d > 0 && i % 2 === 0) {                      // round bank around a tower
          let a1 = Math.atan2(n1[1], n1[0]), a2 = Math.atan2(n2[1], n2[0]);
          while (a2 < a1) a2 += 2 * Math.PI;
          for (let j = 0; j <= 16; j++) { const t = a1 + (a2 - a1) * j / 16; out.push([b[0] + d * Math.cos(t), b[1] + d * Math.sin(t)]); }
        } else {
          const m = 1 + n1[0] * n2[0] + n1[1] * n2[1];
          out.push([b[0] + d * (n1[0] + n2[0]) / m, b[1] + d * (n1[1] + n2[1]) / m]);
        }
      }
      const dense = [];
      out.forEach((p, i) => { const q = out[(i + 1) % out.length], n = Math.max(1, Math.ceil(Math.hypot(q[0] - p[0], q[1] - p[1]) / 6)); for (let j = 0; j < n; j++) dense.push([p[0] + (q[0] - p[0]) * j / n, p[1] + (q[1] - p[1]) * j / n]); });
      return dense;
    };
    // the built part only: from the lower left, over the top, to the lower right
    const ang = p => (Math.atan2(p[1] - CY, p[0] - CX) * 180 / Math.PI + 360) % 360;
    const built = (pts, a0, a1) => pts.map(p => [(ang(p) - a0 + 360) % 360, p]).filter(q => q[0] <= (a1 - a0 + 360) % 360).sort((a, b) => a[0] - b[0]).map(q => q[1]);

    // ---------- the moat ----------
    const bankIn = built(offset(52), 134, 46), bankOut = built(offset(86), 134, 46);
    s += L(bankOut, WT.bold, H) + L(bankIn, WT.part, H);
    const water = built(offset(64), 138, 42), water2 = built(offset(75), 138, 42);
    for (let i = 4; i < water.length - 6; i += 11) s += L([water[i], water[i + 2], water[i + 4]], WT.fine);
    for (let i = 10; i < water2.length - 6; i += 13) s += L([water2[i], water2[i + 2], water2[i + 4]], WT.fine);
    // ragged ends where the digging stopped, with heaps of earth
    const endCap = (a, b) => L([a, [(a[0] * 2 + b[0]) / 3 + 5, (a[1] * 2 + b[1]) / 3 + 4], [(a[0] + b[0] * 2) / 3 - 4, (a[1] + b[1] * 2) / 3 - 3], b], WT.part, H);
    s += endCap(bankOut[0], bankIn[0]) + endCap(bankOut[bankOut.length - 1], bankIn[bankIn.length - 1]);
    const heap = (x, y, r) => {
      let o = S([[x - r, y], [x - r * 0.7, y - r * 0.55], [x - r * 0.2, y - r * 0.5], [x + r * 0.2, y - r * 0.8], [x + r * 0.75, y - r * 0.45], [x + r, y + r * 0.1], [x + r * 0.5, y + r * 0.6], [x - r * 0.4, y + r * 0.55]], WT.part);
      for (let i = 0; i < 9; i++) o += k.dot(x + r * 0.6 * Math.cos(i * 2.4), y + r * 0.35 * Math.sin(i * 2.4), 1.2, INK);
      return o;
    };

    // ---------- the walls ----------
    const wo = built(offset(0.01), 130, 50), wi = built(offset(-36), 128, 52);
    const wallPts = [...wo, ...wi.slice().reverse()];
    s += k.line(wallPts, { w: 0.1, c: "#fff", fill: "#fff", close: true, soft: false });
    s += L(wo, WT.edge, H) + L(wi, WT.bold, H);
    // teeth along the outside edge and flagstones on the walk
    const teeth = built(offset(-10), 133, 47);
    for (let i = 1; i < teeth.length - 3; i += 4) {
      const a = teeth[i], b = teeth[i + 2], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, nx = (b[1] - a[1]) / l, ny = -(b[0] - a[0]) / l;
      if (l > 20) continue;
      s += L([[a[0] + nx * 9, a[1] + ny * 9], a, b, [b[0] + nx * 9, b[1] + ny * 9]], WT.small, H);
    }
    const m1 = built(offset(-18), 134, 46), m2 = built(offset(-28), 134, 46);
    for (let i = 5; i < m1.length - 3; i += 9) if (Math.hypot(m1[i][0] - m2[i][0], m1[i][1] - m2[i][1]) < 22) s += L([m1[i], m2[i]], WT.fine, H);
    // broken ends: the builders stopped here
    const stone = (x, y, a, w = 16, h = 11) => { const t = at(x, y, a); return S(map(t, [[-w / 2, -h / 2], [w / 2 - 2, -h / 2 - 1], [w / 2 + 1, h / 2 - 2], [-w / 2 + 2, h / 2]]), WT.part, H); };
    s += endCap(wo[0], wi[0]) + endCap(wo[wo.length - 1], wi[wi.length - 1]);

    // ---------- towers ----------
    const merlons = (x, y, r1, r2, n) => {
      let o = C(x, y, r1, WT.edge) + L(k.circ(x, y, r2), WT.part);
      for (let i = 0; i < n; i++) { const a = i * 360 / n; o += L([P(x, y, r1, a), P(x, y, r2, a)], WT.part, H) + L([P(x, y, r1, a + 180 / n), P(x, y, r2, a + 180 / n)], WT.part, H) + L(k.earc(x, y, r1 - 4, r1 - 4, a + 3, a + 180 / n - 3), WT.small); }
      return o;
    };
    // the top tower wears a tiled cone roof with a flag
    const [tx, ty] = V[0];
    s += C(tx, ty, 48, WT.edge) + C(tx, ty, 42, WT.part);
    [[42, 29, 16, 0], [29, 17, 11, 16], [17, 5, 7, 0]].forEach(([r1, r2, n, off], j) => {
      if (j) s += L(k.circ(tx, ty, r1), WT.small);
      for (let i = 0; i < n; i++) s += L([P(tx, ty, r1, off + i * 360 / n), P(tx, ty, r2, off + i * 360 / n)], WT.small, H);
    });
    s += C(tx, ty, 5, WT.bold) + L([[tx, ty - 4], [tx, ty - 34]], WT.bold, H) + S([[tx, ty - 34], [tx + 14, ty - 38], [tx + 28, ty - 31], [tx + 46, ty - 34], [tx + 37, ty - 25], [tx + 46, ty - 16], [tx + 28, ty - 14], [tx + 14, ty - 20], [tx, ty - 16]], WT.part) + S(k.heartPts(tx + 17, ty - 26, 7), WT.small);

    // ---------- little people, standing up the way old maps draw them (x, y = between the feet) ----------
    const person = (x, y, hat, sc = 1, spear = 0) => {
      const t = at(x, y, 0, sc);
      let o = "";
      if (spear) { const sx = 18 * spear; o += L([t(sx, 2), t(sx, -62)], WT.bold, H) + S(map(t, [[sx, -76], [sx + 6, -66], [sx, -60], [sx - 6, -66]]), WT.part, H); }
      for (const d of [-1, 1]) o += S(k.ribbon(map(t, [[d * 5, -16], [d * 7, -4]]), [5, 4]), WT.part) + S(map(t, [[d * 3, -5], [d * 11, -5], [d * 15, 1], [d * 3, 2]]), WT.part);
      o += S(map(t, [[-9, -37], [9, -37], [13, -26], [14, -13], [0, -10], [-14, -13], [-13, -26]]), WT.bold);
      o += L(map(t, [[-12, -23], [12, -23]]), WT.part, H);
      for (const d of [-1, 1]) {
        const up = spear === d;
        const arm = up ? [[d * 8, -33], [d * 16, -25], [d * 18, -30]] : [[d * 8, -33], [d * 16, -25], [d * 15, -18]];
        o += S(k.ribbon(map(t, arm), [4.5, 4, 3]), WT.part) + C(...t(...arm[2]), 4 * sc, WT.part);
      }
      o += C(...t(0, -47), 11 * sc, WT.bold) + k.dot(...t(-4, -47), 1.6, INK) + k.dot(...t(4, -47), 1.6, INK) + L(map(t, k.earc(0, -44, 4, 3, 30, 150)), WT.small);
      if (hat === "helm") o += S(map(t, [[-12, -51], [-10, -60], [0, -65], [10, -60], [12, -51]]), WT.bold) + L(map(t, [[-16, -51], [16, -51]]), WT.bold, H) + C(...t(0, -67), 2.5 * sc, WT.small);
      else o += S(map(t, E(0, -54, 20, 5)), WT.bold) + S(map(t, [[-10, -55], [-8, -64], [0, -67], [8, -64], [10, -55]]), WT.part) + L(map(t, [[-10, -58], [10, -58]]), WT.small, H);
      return o;
    };

    // left tower: a guard with a spear, looking out
    const [lx, ly] = V[8];
    s += merlons(lx, ly, 46, 32, 10);
    s += person(lx + 2, ly + 24, "helm", 1, -1);
    // right tower: a cannon and its balls
    const [rx, ry] = V[2];
    s += merlons(rx, ry, 46, 32, 10);
    const ct = at(rx - 2, ry - 4, -30);
    for (const sg of [-1, 1]) s += S(map(ct, [[-19, sg * 12], [4, sg * 12], [4, sg * 20], [-19, sg * 20]]), WT.bold, H) + L(map(ct, [[-12, sg * 12], [-12, sg * 20]]), WT.fine, H) + L(map(ct, [[-3, sg * 12], [-3, sg * 20]]), WT.fine, H);
    s += S(map(ct, [[-22, -10], [-12, -12], [42, -7], [42, -9], [50, -9], [50, 9], [42, 9], [42, 7], [-12, 12], [-22, 10], [-25, 0]]), WT.bold);
    s += C(...ct(-28, 0), 4, WT.part) + L(map(ct, [[-6, -11], [-6, 11]]), WT.small, H) + L(map(ct, [[18, -9], [18, 9]]), WT.small, H) + L(map(ct, [[42, -7], [42, 7]]), WT.small, H);
    [[-12, 24], [-2, 24], [-7, 15]].forEach(([a, b]) => { s += C(rx + a, ry + b, 6, WT.part) + L(k.earc(rx + a, ry + b, 3.5, 3.5, 190, 260), WT.fine); });

    // ---------- the courtyard ----------
    // a roof from above: ridge, two tiled slopes, chimney
    const roof = (x, y, w, h, rot) => {
      const t = at(x, y, rot), a = w / 2, b = h / 2;
      let o = S(map(t, [[-a, -b], [a, -b], [a, b], [-a, b]]), WT.bold, H) + L(map(t, [[-a, -b], [-a + b * 0.7, 0], [-a, b]]), WT.part, H) + L(map(t, [[a, -b], [a - b * 0.7, 0], [a, b]]), WT.part, H) + L(map(t, [[-a + b * 0.7, 0], [a - b * 0.7, 0]]), WT.part, H);
      for (const sg of [-1, 1]) for (let j = 1; j < 3; j++) {
        const yy = sg * b * j / 3, lim = a - b * 0.7 * (1 - j / 3) - 1;
        for (let xx = -lim; xx < lim - 6; xx += 9) o += L(map(t, [[xx, yy], [xx + 4.5, yy + sg * 3], [xx + 9, yy]]), WT.fine);
      }
      return o;
    };
    s += roof(CX - 1, 434, 84, 44, 0) + S([[436, 416], [449, 416], [449, 429], [436, 429]], WT.part, H) + L([[439, 419], [446, 419], [446, 426], [439, 426]], WT.fine, H);
    s += L([[446, 415], [452, 405], [445, 397], [453, 388]], WT.fine);
    s += roof(317, 536, 82, 40, 18) + roof(536, 537, 80, 40, -18);
    // a garden of cabbages
    s += S([[294, 578], [346, 588], [337, 628], [288, 617]], WT.part, H);
    [[305, 593], [325, 598], [301, 611], [321, 616]].forEach(([x, y]) => { s += L(k.circ(x, y, 7), WT.small) + L(k.earc(x, y, 3.5, 3.5, 20, 290), WT.fine) + L([[x - 7, y], [x - 3, y - 3]], WT.fine); });
    // the well, with its bucket
    s += C(532, 604, 22, WT.bold) + C(532, 604, 14, WT.part) + L([[506, 596], [558, 612]], WT.part, H) + C(531, 604, 5, WT.small);
    for (let a = 0; a < 360; a += 45) s += L([P(532, 604, 14, a + 14), P(532, 604, 22, a + 14)], WT.fine, H);
    // the heart gear turning two helpers
    s += S(k.gearPts(CX, CY - 12, 54, 16), WT.edge) + C(CX, CY - 12, 42, WT.part) + S(k.heartPts(CX, CY - 12, 27), WT.bold);
    for (let a = 45; a < 360; a += 90) s += C(...P(CX, CY - 12, 35, a), 3.5, WT.small);
    s += S(k.gearPts(CX + 56, CY - 56, 17, 9), WT.bold) + C(CX + 56, CY - 56, 5, WT.small) + S(k.gearPts(CX - 68, CY + 34, 14, 8), WT.bold) + C(CX - 68, CY + 34, 4, WT.small);
    s += C(CX, CY - 8, 6, WT.part) + k.dot(CX, CY - 8, 2.5, INK);
    // footsteps and two people upstairs on the walls
    s += person(349, 418, "helm", 0.85, -1);
    s += person(505, 462, "helm", 0.85, 1);

    // ---------- the unbuilt half ----------
    // the builder's circle, very faint
    for (let a = 40; a < 140; a += 4.4) s += L(k.earc(CX, CY, R, R, a, a + 2.4, 3), WT.fine, { c: PREV });
    // the line to follow from one broken wall to the other, with a ring for each missing tower
    const way = [V[3], V[4], V[5], V[6], V[7]];
    for (let i = 0; i < 4; i++) {
      const a = way[i], b = way[i + 1], l = Math.hypot(b[0] - a[0], b[1] - a[1]);
      const f0 = i === 0 ? 0.57 : (i === 1 || i === 3) ? 50 / l : 0, f1 = i === 3 ? 0.43 : (i === 0 || i === 2) ? 1 - 50 / l : 1;
      const q = t => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
      s += k.dotted([q(f0), q(f1)], 15, 2.3);
    }
    for (const i of [4, 6]) s += k.dotted(k.circ(V[i][0], V[i][1], 46), 14, 2.3) + C(V[i][0], V[i][1], 4, WT.part);
    // ---------- more dots, here and there, to make into anything ----------
    const dots = (pts, gap = 13) => k.dotted(pts, gap, 2.2);
    const loop = pts => dots([...pts, pts[0]]);
    const ghostRoof = (x, y, rot) => {
      const t = at(x, y, rot);
      return loop(map(t, [[-38, -20], [38, -20], [38, 20], [-38, 20]])) + dots(map(t, [[-22, 0], [22, 0]]), 11);
    };
    // the lower courtyard: two houses and a gear
    s += ghostRoof(352, 688, -18) + ghostRoof(498, 688, 18) + loop(k.gearPts(CX, 735, 24, 8));
    // where the rest of the moat could go
    s += dots(built(offset(86), 52, 128), 21);
    // out in the fields: a round tree, a square field, a tent and a pond
    s += loop(k.circ(218, 292, 30)) + dots([[218, 322], [218, 338]], 8);
    s += loop([[62, 392], [152, 380], [162, 448], [72, 462]]) + dots([[92, 388], [102, 458]], 16) + dots([[122, 384], [132, 453]], 16);
    s += loop([[622, 225], [650, 268], [596, 268]]);
    s += loop(k.earc(752, 690 - 270, 30, 17, 0, 345, 24));

    // the builder, scratching the circle with his long stick
    s += person(345, 878, "straw", 1.05) + L([[362, 855], [380, 873], [392, 887]], WT.bold, H);
    // loose stones at the two broken ends
    s += stone(560, 690, 30) + stone(577, 706, -12) + stone(553, 712, 65, 14, 10) + stone(289, 691, -28) + stone(276, 708, 15) + stone(298, 711, -60, 14, 10);

    // ---------- in the moat ----------
    // a crocodile, swimming round the left side
    const crocodile = (x, y, rot, sc) => {
      const t = at(x, y, rot, sc);
      let o = "";
      [[-12, -1, -1], [-12, 1, -1], [22, -1, 1], [22, 1, 1]].forEach(([px, sg, f]) => {
        o += S(map(t, [[px - 7, sg * 9], [px - 4 + f * 4, sg * 22], [px + 4 + f * 9, sg * 26], [px + 6 + f * 6, sg * 22], [px + 9 + f * 8, sg * 23], [px + 6 + f * 3, sg * 18], [px + 8, sg * 9]]), WT.part);
      });
      o += S(map(t, [[-72, 6], [-52, 2], [-28, -11], [0, -14], [24, -12], [38, -9], [48, -11], [58, -7], [78, -6], [86, -4], [87, 3], [79, 6], [58, 7], [48, 11], [38, 9], [24, 12], [0, 14], [-28, 11], [-52, 10]]), WT.bold);
      for (const sg of [-1, 1]) o += C(...t(45, sg * 8), 5.5 * sc, WT.part) + k.dot(...t(46, sg * 8), 2.2, INK) + k.dot(...t(80, sg * 2.5), 1.3, INK);
      for (let i = -52; i <= 30; i += 11) { const h = i < -30 ? 3 : 5; o += L(map(t, [[i - 4, -h], [i + 3, 0], [i - 4, h]]), WT.small, H); }
      for (let i = 54; i < 76; i += 6) o += L(map(t, [[i, -6], [i + 3, -3], [i + 6, -6]]), WT.fine, H) + L(map(t, [[i, 6.5], [i + 3, 3.5], [i + 6, 6.5]]), WT.fine, H);
      return o;
    };
    const duck = (x, y, rot, sc) => {
      const t = at(x, y, rot, sc);
      return L(map(t, [[-12, -16], [-38, -23]]), WT.small) + L(map(t, [[-12, 16], [-38, 23]]), WT.small) +
        S(map(t, [[-29, 0], [-18, -5], [-11, -12], [3, -13], [13, -7], [15, 0], [13, 7], [3, 13], [-11, 12], [-18, 5]]), WT.bold) +
        L(map(t, [[-20, -2], [-10, -9], [2, -7]]), WT.small) + L(map(t, [[-20, 2], [-10, 9], [2, 7]]), WT.small) +
        S(map(t, [[23, -5], [30, -4], [34, 0], [30, 4], [23, 5]]), WT.part) + C(...t(17, 0), 8.5 * sc, WT.part) + k.dot(...t(19, -3.5), 1.6, INK) + k.dot(...t(19, 3.5), 1.6, INK);
    };
    // swimming along the lower left and upper right banks
    const along = (p, q, f) => [p[0] + (q[0] - p[0]) * f, p[1] + (q[1] - p[1]) * f];
    const bank = (i, f, d) => { const a = V[i], b = V[(i + 1) % 10], l = Math.hypot(b[0] - a[0], b[1] - a[1]), m = along(a, b, f); return [m[0] + (b[1] - a[1]) / l * d, m[1] - (b[0] - a[0]) / l * d, Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI]; };
    const cr = bank(7, 0.46, 69);
    s += crocodile(cr[0], cr[1], cr[2], 0.95);
    [[0.26, 0.95], [0.6, 0.62], [0.87, 0.62]].forEach(([f, sc]) => { const d = bank(1, f, 69); s += duck(d[0], d[1], d[2], sc); });

    // ---------- outside the walls ----------
    const tree = (x, y, r, n = 9) => {
      const o = [];
      for (let i = 0; i < n; i++) { const a = i * 360 / n; o.push(P(x, y, r * 0.84, a), P(x, y, r, a + 90 / n), P(x, y, r * 1.02, a + 180 / n), P(x, y, r, a + 270 / n)); }
      let t = S(o, WT.part);
      [[-0.3, -0.3, 0.3], [0.32, -0.05, 0.27], [-0.1, 0.35, 0.27]].forEach(([a, b, c]) => { t += L(k.earc(x + a * r, y + b * r, c * r, c * r, 150, 340), WT.small); });
      for (let i = 0; i < 5; i++) t += L([P(x, y, r * 0.55, 10 + i * 17), P(x, y, r * 0.75, 14 + i * 17)], WT.fine, H);
      return t;
    };
    s += tree(92, 232, 34) + tree(152, 262, 25, 8) + tree(83, 302, 22, 7) + tree(770, 612, 23, 8) + tree(748, 958, 34) + tree(690, 992, 25, 8) + tree(776, 892, 21, 7) + tree(79, 660, 22, 7);
    // a little windmill house among the trees
    s += roof(178, 345, 56, 36, -38);

    // the dragon, flying over to see how the work is going
    const dt = at(700, 282, 205, 1);
    const wing = sg => {
      let o = S(map(dt, [[14, sg * 9], [20, sg * 40], [6, sg * 66], [-30, sg * 82], [-20, sg * 61], [-38, sg * 57], [-20, sg * 42], [-34, sg * 32], [-14, sg * 24], [-18, sg * 10]]), WT.bold);
      o += L(map(dt, [[12, sg * 12], [15, sg * 40], [4, sg * 62], [-28, sg * 80]]), WT.part);
      [[-36, 57], [-32, 33]].forEach(([a, b]) => { o += L(map(dt, [[13, sg * 36], [-8, sg * (b + 8)], [a, sg * b]]), WT.small); });
      return o;
    };
    s += S(k.ribbon(map(dt, [[-10, 0], [-34, 4], [-52, -6], [-68, -2], [-82, 12]]), [11, 8, 6, 4, 1.5]), WT.bold) + S(map(dt, [[-78, 6], [-96, 14], [-84, 24], [-80, 16]]), WT.part, H);
    s += wing(1) + wing(-1);
    s += S(map(dt, E(0, 0, 25, 13)), WT.bold);
    s += S(k.ribbon(map(dt, [[18, 0], [34, -2], [44, 0]]), [9, 6, 7]), WT.bold);
    s += S(map(dt, [[40, -10], [54, -10], [70, -5], [74, 0], [70, 5], [54, 10], [40, 10], [36, 0]]), WT.bold);
    for (const sg of [-1, 1]) s += S(map(dt, [[44, sg * 8], [30, sg * 18], [38, sg * 7]]), WT.part, H) + C(...dt(52, sg * 6), 3.8, WT.small) + k.dot(...dt(53, sg * 6), 1.8, INK) + k.dot(...dt(69, sg * 2.5), 1.2, INK);
    for (let x = -18; x <= 24; x += 10) s += S(map(dt, [[x + 4, -3], [x - 5, 0], [x + 4, 3]]), WT.small, H);

    // sheep in the top left meadow edge and by the right wood
    const sheep = (x, y, rot, sc = 1) => {
      const t = at(x, y, rot, sc), o = [];
      for (let i = 0; i < 10; i++) { const a = i * 36; o.push([19 * Math.cos(rad(a)), 13 * Math.sin(rad(a))], [23 * Math.cos(rad(a + 18)), 16.5 * Math.sin(rad(a + 18))]); }
      let q = S(map(t, o), WT.part);
      q += S(map(t, E(22, -8, 8, 3.5, -35)), WT.small) + S(map(t, E(22, 8, 8, 3.5, 35)), WT.small) + S(map(t, E(25, 0, 10, 7)), WT.part) + k.dot(...t(28, -3), 1.4, INK) + k.dot(...t(28, 3), 1.4, INK);
      return q + L(map(t, k.earc(-3, -2, 6, 5, 140, 320)), WT.fine) + L(map(t, k.earc(6, 5, 5, 4, 120, 300)), WT.fine);
    };
    s += sheep(94, 728, -30) + sheep(82, 782, 15, 0.8) + sheep(741, 738, 200) + sheep(768, 786, 150, 0.75);
    [[112, 690], [62, 748], [120, 760], [772, 704], [716, 785], [216, 222], [262, 252], [60, 350], [590, 215], [780, 410], [150, 222], [755, 660]].forEach(([x, y]) => { s += L([[x - 6, y - 5], [x - 2, y + 3], [x, y - 8], [x + 2, y + 3], [x + 6, y - 5]], WT.fine, H); });

    // a donkey bringing hay for the builders, seen from the side
    s += L([[292, 1016], [545, 1016]], WT.part, H);
    // cart: hay, box, shaft and spoked wheel
    s += S([[308, 966], [303, 950], [316, 948], [315, 932], [332, 937], [340, 919], [352, 933], [367, 922], [369, 938], [388, 934], [383, 949], [396, 954], [390, 966]], WT.bold);
    for (const [a, b, c, d] of [[318, 954, 330, 942], [338, 944, 342, 932], [350, 956, 364, 940], [372, 954, 380, 944], [333, 962, 343, 952]]) s += L([[a, b], [c, d]], WT.fine, H);
    s += S([[305, 962], [395, 962], [388, 990], [312, 990]], WT.bold, H) + L([[309, 975], [392, 975]], WT.small, H);
    s += L([[390, 980], [448, 970]], WT.bold, H);
    s += C(345, 991, 24, WT.edge) + C(345, 991, 19, WT.part);
    for (let a = 0; a < 360; a += 45) s += L([[345, 991], P(345, 991, 19, a)], WT.part, H);
    s += C(345, 991, 5, WT.bold);
    // donkey: far legs, tail, body, near legs, neck and head
    const leg = (pts, w) => { const e = pts[pts.length - 1]; return S(k.ribbon(pts, [w, w * 0.5, w * 0.4]), WT.bold) + S([[e[0] - 4, e[1] - 1], [e[0] + 4, e[1] - 1], [e[0] + 6, 1015], [e[0] - 5, 1015]], WT.part, H); };
    s += leg([[436, 975], [428, 992], [431, 1008]], 7) + leg([[484, 975], [492, 992], [490, 1008]], 7);
    s += L(k.smooth([[424, 962], [413, 972], [414, 990]]), WT.bold) + S([[414, 986], [420, 999], [414, 1004], [408, 998]], WT.part);
    s += S([[422, 964], [436, 952], [462, 956], [486, 950], [500, 964], [494, 981], [468, 988], [438, 986], [424, 978]], WT.edge);
    s += leg([[432, 975], [441, 993], [440, 1008]], 9) + leg([[488, 974], [479, 992], [479, 1008]], 9);
    s += S([[476, 958], [492, 934], [503, 924], [516, 930], [510, 948], [500, 968], [488, 972]], WT.bold);
    for (const [x, y, a] of [[497, 909, -12], [511, 908, 20]]) s += S(E(x, y, 5, 16, a), WT.bold) + L(E(x, y + 2, 1.8, 9, a), WT.fine);
    s += S([[496, 928], [506, 920], [518, 923], [532, 936], [541, 944], [539, 954], [529, 956], [516, 950], [502, 944]], WT.edge);
    s += L([[528, 938], [524, 948], [529, 956]], WT.part) + k.dot(512, 933, 2.6, INK) + k.dot(534, 946, 1.5, INK);
    for (let i = 0; i < 6; i++) s += L([[492 - i * 3.6, 930 + i * 5.6], [485 - i * 3.6, 927 + i * 5.6]], WT.part, H);
    s += S([[476, 956], [483, 951], [496, 970], [489, 975]], WT.part, H);

    // stones waiting on the left, and the digger's heap and shovel
    [[74, 926, 8], [104, 921, -12], [133, 930, 20], [86, 946, -6], [117, 946, 4], [145, 953, -25], [76, 967, 14], [107, 970, -10], [130, 993, 40]].forEach(([x, y, a]) => { s += stone(x, y, a, 27, 18) + L([[x - 4, y - 1], [x + 3, y + 1]], WT.fine, H); });
    s += heap(215, 962, 33) + L([[190, 1000], [245, 962]], WT.bold, H) + S(map(at(249, 959, -35), [[-2, -10], [13, -9], [20, 0], [13, 9], [-2, 10]]), WT.part, H) + L(map(at(188, 1001, -35), [[-3, -8], [-3, 8]]), WT.bold, H);
    s += heap(625, 950, 28) + heap(653, 938, 15);

    return s;
  }
};
