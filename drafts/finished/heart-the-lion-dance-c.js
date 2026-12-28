/* Paint the Lion's Face: a lion-dance head (cloth, fur trim, pompoms), not a real lion.
   The big one is mostly light and dashed lines to paint over; three small finished ones give ideas. */
module.exports = {
  rc: { cat: "K", type: 94, level: 2, title: "Paint the Lion's Face", how: "", inspired: "Felix Gear Wars" },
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
    let s = "";
    const M = p => p.map(([x, y]) => [850 - x, y]);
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

    // ---- the big head: the cloth and fur are drawn, the paint is only suggested ----
    // ears
    for (const f of [p => p, M]) { s += B(f([[272, 372], [210, 372], [146, 334], [118, 268], [140, 248], [204, 266], [262, 308], [300, 344]]), "bold") + faint(f([[260, 352], [208, 346], [164, 314], [146, 276], [190, 288], [240, 322]]), true);
      s += fur(f([[124, 262], [128, 316], [162, 354], [214, 378], [266, 376]]), 8, "part", 15); }
    // pompoms on springs
    s += spring(352, 300, 300, 244) + spring(498, 300, 550, 244) + pom(296, 232, 26) + pom(554, 232, 26);
    // the head
    const half = [[425, 280], [352, 286], [284, 316], [240, 368], [224, 434], [222, 476], [194, 528], [172, 596], [182, 648], [222, 678], [300, 682], [425, 670]];
    s += B(half.concat(M(half.slice(1, -1)).reverse()), "edge");
    // lower jaw
    s += B([[210, 668], [232, 726], [290, 764], [360, 780], [425, 784], [490, 780], [560, 764], [618, 726], [640, 668], [560, 692], [425, 700], [290, 692]], "bold");
    // horn with its ribbon, and the round mirror
    s += B([[390, 298], [393, 262], [412, 232], [407, 214], [416, 200], [434, 200], [443, 214], [438, 232], [457, 262], [460, 298], [425, 288]], "bold") + C([[399, 256], [425, 248], [451, 256]], "small") + C([[410, 232], [425, 228], [440, 232]], "small");
    s += E(425, 344, 38, 38, "bold") + E(425, 344, 28, 28, "small") + C([[407, 336], [415, 324], [429, 321]], "fine");
    // brows: two arches of fur
    for (const f of [p => p, M]) s += fur(f([[250, 444], [262, 400], [300, 376], [350, 378], [390, 408]]), 11, "part", 18);
    // eyes, nose and swirls: light guides only
    for (const [x, m] of [[322, 1], [528, -1]]) s += ring(x, 466, 58, 54) + ring(x + 6 * m, 472, 29) + ring(x - 2 * m, 462, 8);
    s += faint([[425, 500], [462, 508], [484, 534], [480, 566], [454, 586], [425, 590], [396, 586], [370, 566], [366, 534], [388, 508]], true);
    for (const [x, m] of [[340, -1], [510, 1]]) s += faint([[x - 34 * m, 552], [x, 540], [x + 32 * m, 556], [x + 36 * m, 586], [x + 8 * m, 602], [x - 30 * m, 594]], false) + faint(spiralPts(x + 4 * m, 572, 17, m), false);
    // mouth: teeth and tongue, dashed
    for (const x of [262, 316, 370, 425, 480, 534, 588]) s += faint([[x - 22, 696], [x - 14, 722], [x, 730], [x + 14, 722], [x + 22, 696]], false);
    s += faint([[356, 776], [366, 748], [398, 734], [425, 742], [452, 734], [484, 748], [494, 776]], false) + faint([[425, 744], [425, 774]], false);
    // upper lip fur
    s += fur([[186, 650], [232, 682], [318, 690], [425, 668], [532, 690], [618, 682], [664, 650]], 11, "part", 19);
    // short silky beard
    for (let i = 0; i < 11; i++) { const x = 275 + i * 30, d = Math.abs(i - 5), y = 796 - d * d * 1.9, l = 34 - d * 1.5, m = i < 5 ? -1 : 1;
      s += C([[x - 9, y], [x - 9 + m * 4, y + l * 0.55], [x + m * 10, y + l]], "small") + C([[x + 9, y], [x + 6 + m * 3, y + l * 0.55], [x + m * 10, y + l]], "small") + C([[x, y + 4], [x + m * 3, y + l * 0.6]], "fine"); }
    // chin trim
    s += fur([[214, 692], [240, 736], [300, 772], [425, 788], [550, 772], [610, 736], [636, 692]], 8, "part", 17);
    // one side shows a start in soft lines; the other side is dotted to copy it
    const paint = [flamePts(372, 354, 0.6, 204), flamePts(392, 318, 0.48, 214), flamePts(234, 524, 0.5, 120)];
    for (const g of paint) s += B(g, "small", light);
    s += k.line(spiralPts(232, 594, 26, 1), o_("small", light)) + C([[200, 566], [228, 556], [262, 560]], "small", light) + C([[208, 632], [236, 642], [268, 636]], "small", light);
    for (const g of paint) s += faint(M(g), true);
    s += faint(M(spiralPts(232, 594, 26, 1)), false) + faint(M([[200, 566], [228, 556], [262, 560]]), false) + faint(M([[208, 632], [236, 642], [268, 636]]), false);

    // ---- three small finished lion dancers: ideas to borrow ----
    const mini = (cx, cy, kind) => { const T = (x, y) => [cx + x, cy + y], A = p => p.map(([x, y]) => T(x, y)), F = p => p.map(([x, y]) => T(-x, y)); let o = "";
      // the cloth back, scalloped, trailing to a tufted tail
      const back = [[34, -18], [66, -30], [94, -12], [100, 24], [96, 46], [84, 36], [76, 52], [62, 40], [52, 56], [36, 40]];
      o += B(A(back), "part") + C(A([[46, -10], [72, -14], [90, 4]]), "fine") + C(A([[52, 8], [72, 4], [88, 22]]), "fine");
      o += C(A([[92, -10], [108, -28], [104, -44]]), "part") + pom(cx + 103, cy - 50, 9, "small");
      // two dancers' legs: banded trousers and soft shoes
      for (const [x, lean] of [[80, 6], [48, 2], [-30, -6], [6, 0]]) { o += B(A([[x - 14, 36], [x + 14, 36], [x + 12 + lean, 60], [x + 8 + lean, 78], [x - 8 + lean, 78], [x - 12 + lean, 60]]), "part");
        o += L(A([[x - 9 + lean, 66], [x + 9 + lean, 66]]), "fine") + L(A([[x - 8 + lean, 72], [x + 8 + lean, 72]]), "fine");
        o += B(A([[x - 12 + lean, 77], [x + 8 + lean, 76], [x + 16 + lean, 84], [x + 12 + lean, 88], [x - 12 + lean, 88]]), "part"); }
      // ears, pompoms, head, horn
      for (const f of [A, F]) o += B(f([[30, -34], [50, -54], [70, -54], [66, -32], [48, -18]]), "part") + C(f([[42, -32], [54, -45], [63, -46]]), "fine");
      for (const m of [-1, 1]) o += spring(cx + 18 * m, cy - 44, cx + 32 * m, cy - 66, 3.5) + pom(cx + 34 * m, cy - 71, 11, "small");
      const h = [[0, -52], [34, -46], [52, -20], [52, 6], [62, 26], [48, 40], [0, 44]];
      o += B(A(h.concat(h.slice(1, -1).reverse().map(([x, y]) => [-x, y]))), "bold");
      o += B(A([[-7, -50], [-4, -62], [0, -70], [4, -62], [7, -50]]), "part") + E(...T(0, -35), 8, 8, "small");
      for (const [f, m] of [[A, 1], [F, -1]]) {
        o += fur(f([[6, -16], [14, -27], [28, -27], [40, -16]]), 4, "small", 9);
        if (kind === 0 || (kind === 2 && m === -1)) o += C(f([[11, -3], [22, -11], [34, -3]]), "part");                 // happy shut eyes
        else { o += E(...T(22 * m, -6), 11, 11, "part") + dot(...T(21 * m, -5), 5.5) + dot(...T(19 * m, -8), 1.8, "#fff"); }
        if (kind === 0) o += k.line(spiralPts(cx + 37 * m, cy + 13, 9, m), o_("small"));
        if (kind === 1) o += B(flamePts(cx + 34 * m, cy + 20, 0.27, m === 1 ? -20 : 200, m), "small");
        if (kind === 2) for (const [x, y, r] of [[36, 10, 4.5], [44, 20, 3.2]]) o += E(...T(x * m, y), r, r, "small") + dot(...T(x * m, y), 1.3);
        o += kind === 1 ? C(f([[2, -40], [14, -46], [24, -40]]), "small") : C(f([[13, -38], [18, -33], [23, -38]]), "small"); }
      // nose, wide cloth grin, a little tongue, fur lip and beard
      o += B(A([[0, -2], [11, 1], [14, 9], [7, 15], [-7, 15], [-14, 9], [-11, 1]]), "part") + C(A([[-7, 4], [-3, 1], [2, 1]]), "fine");
      o += B(A([[-36, 20], [0, 24], [36, 20], [24, 36], [0, 40], [-24, 36]]), "part") + B(A([[-10, 38], [-8, 30], [0, 28], [8, 30], [10, 38], [0, 40]]), "small");
      o += fur(A([[-44, 16], [-20, 24], [0, 20], [20, 24], [44, 16]]), 4.5, "small", 10);
      for (const x of [-30, -18, -6, 6, 18, 30]) o += C(A([[x, 43], [x + x * 0.08, 52], [x + x * 0.2, 58]]), "small");
      return o; };
    s += mini(125, 925, 0) + mini(385, 925, 1) + mini(655, 925, 2);
    s += C([[52, 1015], [240, 1018], [425, 1014], [620, 1018], [798, 1015]], "fine", light);
    return s;
  }
};
