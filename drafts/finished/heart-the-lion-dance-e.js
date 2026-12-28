/* Trace the lion's jumps along the poles to the lettuce, and draw the lion when it gets there. */
module.exports = {
  rc: { cat: "K", type: 94, level: 2, title: "Jump the Poles", how: "", inspired: "the Chinese lion dance" },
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
    const poles = [[105, 770], [245, 735], [400, 690], [555, 610], [715, 540]];
    s += C([[52, 1004], [240, 1008], [425, 1003], [620, 1008], [798, 1004]], "bold");
    for (const [x, y] of poles) { s += P([[x - 13, y], [x + 13, y], [x + 13, 1002], [x - 13, 1002]], "bold", { soft: false }) + E(x, y, 42, 12, "edge") + E(x, y, 24, 6, "fine");
      s += C([[x - 13, 955], [x - 28, 1002]], "part") + C([[x + 13, 955], [x + 28, 1002]], "part"); }
    // the lion, ready on the first two poles (facing the way it jumps)
    for (const [x, hy, y, d] of [[88, 590, 766, -1], [122, 590, 766, 1], [228, 605, 731, -1], [262, 605, 731, 1]]) s += leg([x, hy], [x + d * 15, (hy + y) / 2 - 6], [x, y - 12], 1, 15);
    s += cloth(215, 565, 80, 578, 30);
    s += head(248, 556, 0.95, 1);
    // jumps to trace
    const hop = (a, b, up) => faint([[a[0] + 30, a[1] - 22], [(a[0] + b[0]) / 2 + 6, Math.min(a[1], b[1]) - up], [b[0] - 4, b[1] - 24]], false);
    s += hop(poles[1], poles[2], 135) + hop(poles[2], poles[3], 140) + hop(poles[3], poles[4], 130);
    for (const [x, y] of poles.slice(2)) s += ring(x - 14, y - 2, 8, 4) + ring(x + 14, y - 2, 8, 4);
    // the lettuce and red envelope, hung up high for the lion to "pluck"
    s += C([[560, 196], [640, 212], [720, 214], [798, 200]], "small") + L([[722, 214], [722, 262]], "small", { soft: false });
    for (const [a, len] of [[200, 54], [-20, 54], [150, 58], [30, 58], [118, 62], [62, 62], [90, 66]]) s += leaf(722, 290, len, a, "part");
    s += P([[704, 254], [740, 254], [742, 306], [702, 306]], "bold", { soft: false }) + L([[704, 256], [722, 272], [740, 256]], "small", { soft: false }) + E(722, 286, 8, 8, "small");
    // a start for the lion at the top: two ears and a chin, the rest is the child's
    { const T = (x, y) => [540 + x * 1.3, 350 + y * 1.3], half = [[0, -52], [34, -46], [52, -20], [52, 6], [62, 26], [48, 40], [0, 44]];
      const outline = half.concat(half.slice(1, -1).reverse().map(([x, y]) => [-x, y])); s += dots(outline.concat([outline[0]]).map(([x, y]) => T(x, y)), 17, 2.2);
      for (const m of [-1, 1]) s += dots([[30, -36], [50, -54], [70, -54], [66, -32], [52, -20]].map(([x, y]) => T(x * m, y)), 15, 2.2); }
    return s;
  }
};
