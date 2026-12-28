/* The festival: copy the drum's pattern, hang the lanterns, add the noise. */
module.exports = {
  rc: { cat: "K", type: 94, level: 2, title: "Drum for the Lion", how: "", inspired: "the Chinese lion dance" },
  draw(k) {
    const { WT, INK, PREV } = k;
    // smooth curve through the points (closed or open)
    const sm = (p, closed, n = 10) => { const N = p.length, out = [], g = i => closed ? p[(i + N) % N] : p[Math.max(0, Math.min(N - 1, i))];
      for (let i = 0; i < (closed ? N : N - 1); i++) { const a = g(i - 1), b = g(i), c = g(i + 1), d = g(i + 2);
        for (let j = 0; j < n; j++) { const t = j / n, t2 = t * t, t3 = t2 * t;
          out.push([0, 1].map(q => 0.5 * (2 * b[q] + (c[q] - a[q]) * t + (2 * a[q] - 5 * b[q] + 4 * c[q] - d[q]) * t2 + (3 * b[q] - a[q] - 3 * c[q] + d[q]) * t3))); } }
      if (!closed) out.push(p[N - 1]);
      return out; };
    const o_ = (w, o) => Object.assign({ w: WT[w], soft: false }, o);
    const P = (p, w = "part", o) => k.solid(p, o_(w, o));
    const B = (p, w = "part", o) => k.solid(sm(p, true), o_(w, o));
    const L = (p, w = "part", o) => k.line(p, o_(w, o));
    const C = (p, w = "part", o) => k.line(sm(p, false), o_(w, o));
    const E = (x, y, rx, ry, w = "part", o) => k.solid(k.earc(x, y, rx, ry, 0, 360, 48), o_(w, o));
    const dot = (x, y, r = 3, c = INK) => k.dot(x, y, r, c);
    const faint = (p, closed) => k.line(sm(closed ? p.concat([p[0]]) : p, false), { w: WT.small, c: PREV, dash: "7 9", soft: false });
    const dots = (p, step = 16, r = 1.8) => k.dotted(sm(p, false), step, r);
    // place local points: scale, turn (degrees), mirror
    const at = (x, y, q = 1, a = 0, m = 1) => { const c = Math.cos(a * Math.PI / 180), n = Math.sin(a * Math.PI / 180); return p => p.map(([u, v]) => [x + (u * m * c - v * n) * q, y + (u * m * n + v * c) * q]); };
    // a tapered round-ended tube along a smooth path
    const tube = (p, ws, w = "part", o) => { const q = sm(p, false, 14), n = q.length, A = [], Z = [];
      for (let i = 0; i < n; i++) { const a = q[Math.max(0, i - 1)], b = q[Math.min(n - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, nx = -(b[1] - a[1]) / l, ny = (b[0] - a[0]) / l;
        const t = i / (n - 1) * (ws.length - 1), j = Math.min(ws.length - 2, Math.floor(t)), h = ws[j] + (ws[j + 1] - ws[j]) * (t - j);
        A.push([q[i][0] + nx * h, q[i][1] + ny * h]); Z.push([q[i][0] - nx * h, q[i][1] - ny * h]); }
      const cap = (c, from, h) => { const out = []; for (let i = 1; i < 10; i++) { const a = from - Math.PI * i / 10; out.push([c[0] + h * Math.cos(a), c[1] + h * Math.sin(a)]); } return out; };
      const a1 = Math.atan2(A[n - 1][1] - q[n - 1][1], A[n - 1][0] - q[n - 1][0]), a0 = Math.atan2(Z[0][1] - q[0][1], Z[0][0] - q[0][0]);
      return k.solid(A.concat(cap(q[n - 1], a1, ws[ws.length - 1]), Z.reverse(), cap(q[0], a0, ws[0])), o_(w, o)); };
    // several tubes joined into one shape, with no lines where they meet
    const union = (list, w = "bold") => list.map(([p, ws]) => tube(p, ws, w)).join("") + list.map(([p, ws]) => tube(p, ws.map(h => Math.max(0.3, h - WT[w] * 0.55)), w, { w: 0 })).join("");
    // a leaf from base (x,y) pointing at angle a (degrees)
    const leaf = (x, y, len, a, w = "small", vein = true) => { const T = at(x, y, len / 30, a); return B(T([[0, 0], [8, -8], [19, -8], [31, 0], [20, 7], [9, 8]]), w) + (vein ? C(T([[1, 0], [12, -1], [24, 0]]), "fine") : ""); };
    // a band of soft white fur along a path: tufted on both edges
    const fur = (p, h, w = "part", step = 17) => { const q = sm(p, false, 30), acc = [0]; for (let i = 1; i < q.length; i++) acc.push(acc[i - 1] + Math.hypot(q[i][0] - q[i - 1][0], q[i][1] - q[i - 1][1]));
      const total = acc[q.length - 1], n = Math.max(3, Math.round(total / step)), at_ = d => { let i = 1; while (acc[i] < d && i < q.length - 1) i++; const a = q[i - 1], b = q[i], l = acc[i] - acc[i - 1] || 1, t = (d - acc[i - 1]) / l, dx = (b[0] - a[0]) / l, dy = (b[1] - a[1]) / l; return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, -dy, dx]; };
      const side = f => { const out = []; for (let j = 0; j < n; j++) for (let m = 0; m < 8; m++) { const t = (j + m / 8) / n, e = Math.min(1, 0.35 + 2.6 * Math.min(t, 1 - t)), [x, y, nx, ny] = at_(t * total), z = f * e * (h * 0.66 + h * 0.6 * Math.pow(Math.sin(Math.PI * m / 8), 0.6)); out.push([x + nx * z, y + ny * z]); } const [x, y] = at_(total); out.push([x, y]); return out; };
      return P(side(1).concat(side(-1).reverse()), w); };
    const pom = (x, y, r, w = "part") => fur(Array.from({ length: 17 }, (_, i) => [x + r * Math.cos(i / 16 * 6.283), y + r * Math.sin(i / 16 * 6.283)]), r * 0.3, w, r * 0.55) + E(x, y, r * 0.66, r * 0.66, w, { w: 0 }) + C([[x - r * 0.4, y - r * 0.08], [x - r * 0.2, y - r * 0.4], [x + r * 0.16, y - r * 0.44]], "fine");
    const spring = (x0, y0, x1, y1, a = 6) => { const p = []; for (let i = 0; i <= 80; i++) { const t = i / 80, b = t * 6.283 * 5; p.push([x0 + (x1 - x0) * t + a * Math.cos(b), y0 + (y1 - y0) * t + a * 0.55 * Math.sin(b)]); } return k.line(p, o_("small")); };
    const spiralPts = (x, y, r, m = 1) => Array.from({ length: 50 }, (_, i) => { const a = i / 49 * 9.4, q = r * (1 - i / 56); return [x + m * q * Math.cos(a), y + q * Math.sin(a)]; });
    const flamePts = (x, y, q, a, m = 1) => at(x, y, q, a, m)([[0, 8], [12, -12], [34, -16], [58, -10], [82, -22], [72, -2], [52, 6], [66, 14], [46, 20], [22, 20]]);
    const light = { c: PREV };
    const ring = (x, y, rx, ry = rx) => k.line(k.earc(x, y, rx, ry, 0, 360, 60), { w: WT.small, c: PREV, dash: "7 8", soft: false });

    // a small finished lion-dance head, front on; q = size, kind 0 happy eyes, 1 round eyes, 2 wink
    const head = (cx, cy, q, kind) => { const T = (x, y) => [cx + x * q, cy + y * q], A = p => p.map(([x, y]) => T(x, y)), F = p => p.map(([x, y]) => T(-x, y)); let o = "";
      for (const f of [A, F]) o += B(f([[30, -34], [50, -54], [70, -54], [66, -32], [48, -18]]), "part") + C(f([[42, -32], [54, -45], [63, -46]]), "fine");
      for (const m of [-1, 1]) o += spring(cx + 18 * m * q, cy - 44 * q, cx + 32 * m * q, cy - 66 * q, 3.5 * q) + pom(cx + 34 * m * q, cy - 71 * q, 11 * q, "small");
      const h = [[0, -52], [34, -46], [52, -20], [52, 6], [62, 26], [48, 40], [0, 44]];
      o += B(A(h.concat(h.slice(1, -1).reverse().map(([x, y]) => [-x, y]))), "bold");
      o += B(A([[-7, -50], [-4, -62], [0, -70], [4, -62], [7, -50]]), "part") + E(...T(0, -35), 8 * q, 8 * q, "small");
      for (const [f, m] of [[A, 1], [F, -1]]) {
        o += fur(f([[6, -16], [14, -27], [28, -27], [40, -16]]), 4 * q, "small", 9 * q);
        if (kind === 0 || (kind === 2 && m === -1)) o += C(f([[11, -3], [22, -11], [34, -3]]), "part");
        else o += E(...T(22 * m, -6), 11 * q, 11 * q, "part") + dot(...T(21 * m, -5), 5.5 * q) + dot(...T(19 * m, -8), 1.8 * q, "#fff");
        if (kind === 0) o += k.line(spiralPts(cx + 37 * m * q, cy + 13 * q, 9 * q, m), o_("small"));
        if (kind === 1) o += B(flamePts(cx + 34 * m * q, cy + 20 * q, 0.27 * q, m === 1 ? -20 : 200, m), "small");
        if (kind === 2) for (const [x, y, r] of [[36, 10, 4.5], [44, 20, 3.2]]) o += E(...T(x * m, y), r * q, r * q, "small") + dot(...T(x * m, y), 1.3 * q); }
      o += B(A([[0, -2], [11, 1], [14, 9], [7, 15], [-7, 15], [-14, 9], [-11, 1]]), "part") + C(A([[-7, 4], [-3, 1], [2, 1]]), "fine");
      o += B(A([[-36, 20], [0, 24], [36, 20], [24, 36], [0, 40], [-24, 36]]), "part") + B(A([[-10, 38], [-8, 30], [0, 28], [8, 30], [10, 38], [0, 40]]), "small");
      o += fur(A([[-44, 16], [-20, 24], [0, 20], [20, 24], [44, 16]]), 4.5 * q, "small", 10 * q);
      for (const x of [-30, -18, -6, 6, 18, 30]) o += C(A([[x, 43], [x + x * 0.08, 52], [x + x * 0.2, 58]]), "small");
      return o; };
    // the cloth back from the neck (x0,y0) to the tail (x1,y1), h = half depth, with a fringe and a tail pompom
    const cloth = (x0, y0, x1, y1, h) => { const at_ = (t, v) => [x0 + (x1 - x0) * t, y0 + (y1 - y0) * t + v * h], s_ = Math.sign(x1 - x0);
      const top = [at_(0, -1), at_(0.28, -1.3), at_(0.55, -0.8), at_(0.82, -1.15), at_(1, -0.5), at_(1.02, 0.5)];
      const hem = []; for (let i = 6; i >= 0; i--) { hem.push(at_(i / 6, 0.85)); if (i) hem.push(at_((i - 0.5) / 6, 1.22)); }
      const e = at_(1, -0.6);
      return C([e, [e[0] + 14 * s_, e[1] - 20], [e[0] + 10 * s_, e[1] - 38]], "part") + pom(e[0] + 9 * s_, e[1] - 48, 12, "small") + k.solid(sm(top, false).concat(sm(hem, false, 6)), o_("bold"));
    };
    // a dancer's leg: hip, knee, ankle, then a soft shoe with its toe toward dir
    const leg = (hip, knee, foot, dir = -1, w = 19) => { const [x, y] = foot, T = p => p.map(([u, v]) => [x + u * dir * w / 14, y + v * w / 14]);
      return tube([hip, knee, foot], [w, w * 0.92, w * 0.7], "part") + L([[x - w * 0.66, y - 14], [x + w * 0.66, y - 14]], "fine") + L([[x - w * 0.62, y - 8], [x + w * 0.62, y - 8]], "fine") + B(T([[-10, -3], [6, -4], [20, 4], [18, 11], [0, 12], [-11, 10]]), "part"); };
    // a leg to trace: dashed outline only
    const guide = (p, w = 19) => { const q = sm(p, false, 14), n = q.length, A = [], Z = [];
      for (let i = 0; i < n; i++) { const a = q[Math.max(0, i - 1)], b = q[Math.min(n - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, h = w * (1 - 0.3 * i / (n - 1)), nx = -(b[1] - a[1]) / l * h, ny = (b[0] - a[0]) / l * h;
        A.push([q[i][0] + nx, q[i][1] + ny]); Z.push([q[i][0] - nx, q[i][1] - ny]); }
      return k.line(A.concat(Z.reverse()), { w: WT.small, c: PREV, dash: "7 9", soft: false }); };

    let s = "";
    // lanterns on a string: one done, one to trace, one in dots, one empty hook
    s += C([[52, 205], [150, 228], [240, 222], [335, 234], [425, 220], [520, 234], [610, 222], [705, 232], [798, 205]], "part");
    const xs = [150, 335, 520, 705], shape = x => [[x - 26, 258], [x, 254], [x + 26, 258], [x + 50, 292], [x + 46, 330], [x + 24, 352], [x, 356], [x - 24, 352], [x - 46, 330], [x - 50, 292]];
    for (const x of xs) s += L([[x, 228], [x, 254]], "small", { soft: false });
    const rib = (x, m) => [[x + m * 10, 260], [x + m * 24, 305], [x + m * 10, 352]];
    s += B(shape(150), "bold") + C(rib(150, -1), "small") + C(rib(150, 1), "small") + L([[150, 260], [150, 352]], "small") + L([[128, 255], [172, 255]], "bold") + L([[130, 358], [170, 358]], "bold");
    for (const u of [-10, 0, 10]) s += C([[150 + u, 360], [150 + u * 1.4, 376], [150 + u, 394]], "small");
    s += faint(shape(335), true) + faint(rib(335, -1), false) + faint(rib(335, 1), false);
    s += dots(shape(520).concat([shape(520)[0]]), 17, 2);
    // the lion dancing to the drum
    for (const [x, y, d] of [[190, 620, -1], [232, 620, 1], [330, 610, -1], [372, 610, 1]]) s += leg([x, 565], [x + d * 16, 604], [x, y + 40], -1, 12);
    s += cloth(220, 538, 385, 522, 40) + head(170, 522, 1.35, 1);
    // a string of firecrackers: some drawn, some to trace, then the child's
    s += L([[610, 420], [610, 640]], "small", { soft: false }) + E(610, 416, 8, 8, "part");
    const cracker = (x, y, m, done) => { const p = [[x, y], [x + m * 36, y + 20], [x + m * 26, y + 38], [x - m * 10, y + 18]];
      return done ? P(p, "part", { soft: false }) + L([[x + m * 31, y + 29], [x + m * 44, y + 36]], "fine") : k.line(p.concat([p[0]]), { w: WT.small, c: PREV, dash: "6 7", soft: false }); };
    for (let i = 0; i < 4; i++) for (const m of [-1, 1]) if (i < 3) s += cracker(610 + m * 6, 436 + i * 48, m, i < 2);
    // the big drum: a barrel with a skin tacked on all round
    const cx = 425, ty = 720, rx = 185;
    s += B([[cx - rx, ty], [cx - rx - 34, 820], [cx - rx - 8, 930], [cx - 110, 966], [cx, 974], [cx + 110, 966], [cx + rx + 8, 930], [cx + rx + 34, 820], [cx + rx, ty], [cx, ty + 30]], "edge");
    s += E(cx, ty, rx, 46, "edge") + E(cx, ty, rx - 20, 34, "small");
    for (let i = 1; i < 14; i++) { const a = Math.PI * i / 14; s += E(cx + rx * Math.cos(a), ty + 17 + 46 * Math.sin(a), 6, 6, "small"); }
    s += C([[cx - rx - 12, 912], [cx - 100, 942], [cx, 948], [cx + 100, 942], [cx + rx + 12, 912]], "part");
    s += L([[cx, 772], [cx, 940]], "fine", light);
    // pattern on the left half; copy it onto the right
    s += C(spiralPts(330, 850, 36, 1), "part") + C([[262, 812], [280, 792], [302, 810], [326, 790], [348, 810], [372, 792], [398, 808]], "part") + B(flamePts(262, 892, 0.7, -12), "part") + E(392, 890, 14, 14, "part");
    s += faint([[588, 812], [570, 792], [548, 810], [524, 790], [502, 810], [478, 792], [452, 808]], false) + dots(spiralPts(520, 850, 36, -1), 15, 2.4);
    for (const m of [-1, 1]) s += tube([[cx + m * 150, 655], [cx + m * 40, 718]], [6, 6], "part") + E(cx + m * 154, 652, 11, 11, "part");
    // cymbals and gong
    for (const [x, y] of [[96, 870], [120, 940]]) s += E(x, y, 42, 24, "bold") + E(x, y - 6, 15, 10, "part") + C([[x, y - 16], [x + 8, y - 30], [x + 20, y - 26]], "part");
    s += L([[668, 1005], [668, 668], [792, 668], [792, 1005]], "bold", { soft: false }) + L([[706, 668], [712, 720]], "small") + L([[754, 668], [748, 720]], "small") + E(730, 762, 48, 48, "bold") + E(730, 762, 34, 34, "small") + E(730, 762, 10, 10, "part");
    s += C([[52, 1007], [240, 1010], [425, 1006], [620, 1010], [798, 1007]], "fine", light);
    return s;
  }
};
