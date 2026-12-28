/* Gear Train Spinner. Three meshing wheels of little pictures under fixed pointers, with empty slots and a fourth wheel begun. The child draws what the machine makes. */
module.exports = {
  rc: { cat: "K", type: 94, level: 2, title: "Gear Train Spinner", how: "", inspired: "Felix Dice Game" },
  draw(k) {
    const { WT, INK, PREV } = k, H = { soft: false };
    const S = (p, w = "edge", o) => k.solid(p, Object.assign({ w: WT[w] }, o)), L = (p, w = "part", o) => k.line(p, Object.assign({ w: WT[w] }, o));
    const F = p => L(p, "fine"), G = (p, w = "small") => L(p, w, { c: PREV }), D = p => k.line(p, { w: WT.small, c: PREV, dash: "8 9" });
    const DT = (p, gap = 16, r = 2) => k.dotted(k.smooth(p), gap, r), dot = (x, y, r = 4) => k.dot(x, y, r, INK);
    const C = (x, y, r, w = "bold") => S(k.circ(x, y, r), w), E = (x, y, rx, ry, w = "bold") => S(k.earc(x, y, rx, ry, 0, 360, 48), w);
    // local coordinates: scale, turn (degrees), mirror
    const at = (x, y, q = 1, a = 0, m = 1) => { const c = Math.cos(a * Math.PI / 180), n = Math.sin(a * Math.PI / 180); return p => p.map(([u, v]) => [x + (u * m * c - v * n) * q, y + (u * m * n + v * c) * q]); };
    const eye = (x, y, r, dx = 0, dy = 0, w = "part") => C(x, y, r, w) + dot(x + dx * r, y + dy * r, r * 0.45);
    // round lobes between successive points (clouds, curls, fur): b is how far each bulges
    const lobes = (pts, b = 0.45) => { const o = []; for (let i = 0; i < pts.length - 1; i++) { const [x0, y0] = pts[i], [x1, y1] = pts[i + 1], dx = x1 - x0, dy = y1 - y0; for (let j = 0; j < 10; j++) { const t = j / 10, h = Math.sin(Math.PI * t) * b; o.push([x0 + dx * t + dy * h, y0 + dy * t - dx * h]); } } o.push(pts[pts.length - 1]); return o; };
    const curl = (x, y, r, m = 1, w = "fine") => L(Array.from({ length: 30 }, (_, i) => { const a = i / 29 * 8, q = r * (1 - i / 36); return [x + m * q * Math.cos(a), y + q * Math.sin(a)]; }), w);
    const cloud = (x, y, q, w = "fine") => G(lobes(at(x, y, q)([[-70, 12], [-52, -14], [-20, -30], [18, -32], [48, -12], [70, 12], [34, 16], [0, 14], [-34, 16], [-70, 12]]), 0.34), w);
    let s = "";
    const sm = p => k.smooth(p);
    const face = {
      lion: (x, y, q) => { const P = at(x, y, q); const ring = Array.from({ length: 14 }, (_, i) => { const a = i / 13 * 6.283; return [64 * Math.cos(a), 62 * Math.sin(a) + 2]; });
        let o = S(lobes(P(ring), 0.55), "bold"); for (const m of [1, -1]) o += S(sm(P([[m * 22, -38], [m * 34, -54], [m * 48, -46], [m * 44, -28]])), "part");
        o += S(sm(P([[-38, -26], [-44, 6], [-30, 32], [0, 46], [30, 32], [44, 6], [38, -26], [0, -40], [-38, -26]])), "bold");
        for (const m of [1, -1]) { const e = P([[m * 17, -12]])[0]; o += eye(e[0], e[1], 8 * q, 0.1, 0.1, "small") + L(sm(P([[m * 8, -24], [m * 18, -28], [m * 28, -22]])), "part") + E(...P([[m * 10, 22]])[0], 11 * q, 9 * q, "small") + F(P([[m * 18, 22], [m * 46, 17]])) + F(P([[m * 18, 26], [m * 46, 30]])); }
        return o + S(sm(P([[-10, 5], [0, 3], [10, 5], [6, 12], [0, 16], [-6, 12], [-10, 5]])), "part") + L(sm(P([[-6, 34], [0, 39], [6, 34]])), "part"); },
      fox: (x, y, q) => { const P = at(x, y, q); let o = S(sm(P([[-58, -12], [-56, -40], [-50, -66], [-32, -52], [-18, -34], [0, -38], [18, -34], [32, -52], [50, -66], [56, -40], [58, -12], [64, 8], [46, 14], [50, 26], [26, 34], [10, 50], [0, 56], [-10, 50], [-26, 34], [-50, 26], [-46, 14], [-64, 8], [-58, -12]])), "bold");
        for (const m of [1, -1]) { o += F(sm(P([[m * 46, -52], [m * 40, -36], [m * 30, -32]]))) + L(sm(P([[m * 56, 6], [m * 30, 6], [m * 12, 20], [m * 6, 38]])), "part"); const e = P([[m * 24, -8]])[0]; o += eye(e[0], e[1], 9 * q, -m * 0.2, 0, "small") + L(sm(P([[m * 36, -20], [m * 24, -24], [m * 12, -16]])), "part") + F(P([[m * 14, 36], [m * 36, 40]])); }
        return o + S(sm(P([[-10, 34], [0, 31], [10, 34], [6, 43], [0, 46], [-6, 43], [-10, 34]])), "part") + L(sm(P([[-9, 52], [-4, 48], [0, 46], [4, 48], [9, 52]])), "small"); },
      owl: (x, y, q) => { const P = at(x, y, q); let o = S(sm(P([[-56, -20], [-54, -48], [-62, -66], [-34, -56], [0, -62], [34, -56], [62, -66], [54, -48], [56, -20], [54, 22], [34, 52], [0, 62], [-34, 52], [-54, 22], [-56, -20]])), "bold");
        for (const m of [1, -1]) { const e = P([[m * 23, -17]])[0]; o += C(e[0], e[1], 23 * q, "part") + eye(e[0], e[1], 13 * q, -m * 0.25, 0.1, "small") + L(sm(P([[m * 50, -2], [m * 42, 22], [m * 44, 40]])), "part"); }
        o += S(sm(P([[-9, -3], [0, -6], [9, -3], [5, 8], [0, 18], [-5, 8], [-9, -3]])), "part");
        for (const [u, v] of [[-16, 28], [0, 26], [16, 28], [-8, 40], [8, 40], [0, 52]]) o += F(sm(P([[u - 7, v], [u, v + 7], [u + 7, v]]))); return o; }
    };

    // a wheel with rounded teeth; teeth of pitch 40 so neighbours mesh
    const gearOut = (x, y, N, a0) => { const r = N * 40 / 6.2832, o = []; for (let i = 0; i < N; i++) for (const [f, d] of [[0, -10], [0.14, -7], [0.24, 9], [0.36, 11], [0.48, 8], [0.6, -8], [0.8, -11]]) { const a = (i + f - 0.3) / N * 6.2832 + a0 * Math.PI / 180; o.push([x + (r + d) * Math.cos(a), y + (r + d) * Math.sin(a)]); } o.push(o[0]); return o; };

    const R = N => N * 40 / 6.2832, pol = (x, y, r, a) => [x + r * Math.cos(a * Math.PI / 180), y + r * Math.sin(a * Math.PI / 180)];
    const g1 = { x: 265, y: 470, N: 30 }, g2 = { N: 20 }, g3 = { N: 16 }, g4 = { N: 16 };
    const next = (a, b, ang) => { [b.x, b.y] = pol(a.x, a.y, R(a.N) + R(b.N), ang); b.from = ang; };
    next(g1, g2, 30); next(g2, g3, 112); next(g3, g4, 180);
    // phase each wheel so a tooth meets a gap
    g1.a = 30; g2.a = 210 + 180 / g2.N; const ph = (p, c) => { const pitch = 360 / p.N, f = (((c.from - p.a) % pitch) + pitch) % pitch / pitch; c.a = c.from + 180 + (f + 0.5) * 360 / c.N; };
    ph(g1, g2); ph(g2, g3); ph(g3, g4);
    // the machine's board
    for (const w of [g1, g2, g3]) s += S(gearOut(w.x, w.y, w.N, w.a), "bold", H);
    s += D(gearOut(g4.x, g4.y, g4.N, g4.a)) + DT([[g4.x, g4.y - 10], [g4.x + 8, g4.y], [g4.x, g4.y + 10], [g4.x - 8, g4.y], [g4.x, g4.y - 10]], 9, 2);
    const dial = (w, n, rim) => { let o = C(w.x, w.y, rim, "bold"); for (let i = 0; i < n; i++) { const a = -90 + (i + 0.5) * 360 / n; o += L([pol(w.x, w.y, 20, a), pol(w.x, w.y, rim, a)], "part", H); } return o + C(w.x, w.y, 20, "bold") + C(w.x, w.y, 7, "part") + L([[w.x - 5, w.y + 3], [w.x + 5, w.y - 3]], "small"); };
    s += dial(g1, 6, 158) + dial(g2, 4, 100) + dial(g3, 3, 76);
    // heads on the big wheel: three drawn, three waiting
    const put = (w, a, r, q, f) => { const p = pol(w.x, w.y, r, a); return f(p[0], p[1], q); };
    s += put(g1, -90, 96, 0.68, face.lion) + put(g1, 30, 96, 0.66, face.fox) + put(g1, 150, 96, 0.66, face.owl);
    for (const a of [-30, 90, 210]) { const [x, y] = pol(g1.x, g1.y, 96, a); s += eye(x - 12, y - 4, 7, 0, 0.2, "small") + DT([[x - 34, y - 20], [x, y - 40], [x + 34, y - 20], [x + 30, y + 24], [x, y + 36], [x - 30, y + 24], [x - 34, y - 20]], 14, 1.8); }
    // hats on the middle wheel
    const hat = [(x, y) => S(sm([[x - 26, y + 14], [x - 28, y - 10], [x - 14, y + 2], [x, y - 24], [x + 14, y + 2], [x + 28, y - 10], [x + 26, y + 14], [x, y + 18], [x - 26, y + 14]]), "part") + dot(x, y + 7, 3),
      (x, y) => S(sm([[x - 17, y + 12], [x - 16, y - 24], [x, y - 28], [x + 16, y - 24], [x + 17, y + 12]]), "part") + S(sm([[x - 32, y + 14], [x, y + 8], [x + 32, y + 14], [x, y + 20], [x - 32, y + 14]]), "part") + F(sm([[x - 17, y + 2], [x, y + 5], [x + 17, y + 2]]))];
    s += hat[0](...pol(g2.x, g2.y, 60, -90)) + hat[1](...pol(g2.x, g2.y, 62, 90));
    for (const a of [0, 180]) { const [x, y] = pol(g2.x, g2.y, 60, a); s += DT([[x - 20, y + 10], [x, y + 16], [x + 20, y + 10]], 8, 1.8); }
    // shoes on the small wheel
    { const [x, y] = pol(g3.x, g3.y, 47, -90); s += S(sm([[x - 24, y - 16], [x - 6, y - 16], [x - 4, y - 2], [x + 14, y + 2], [x + 24, y + 12], [x + 18, y + 18], [x - 4, y + 16], [x - 24, y + 18], [x - 24, y - 16]]), "part") + F(sm([[x - 24, y + 10], [x, y + 8], [x + 22, y + 12]])); }
    for (const a of [30, 150]) { const [x, y] = pol(g3.x, g3.y, 46, a); s += dot(x - 9, y, 2) + dot(x, y + 4, 2) + dot(x + 9, y, 2); }
    // fixed pointers: a little arrow arm over each wheel
    const arrow = (x, y) => S(sm([[x - 22, y - 34], [x, y - 38], [x + 22, y - 34], [x + 12, y - 14], [x, y + 8], [x - 12, y - 14], [x - 22, y - 34]]), "edge") + C(x, y - 27, 5, "small");
    s += arrow(g1.x, g1.y - 158) + arrow(g2.x, g2.y - 100) + arrow(g3.x, g3.y - 76);
    // the picture it makes
    s += S(sm([[560, 205], [670, 198], [786, 205], [792, 320], [786, 440], [670, 446], [558, 440], [552, 320], [560, 205]]), "bold") + G(sm([[570, 216], [672, 211], [776, 216], [780, 320], [776, 429], [670, 434], [569, 429], [564, 320], [570, 216]]), "fine");
    for (const [x, y] of [[563, 208], [782, 208], [563, 436], [782, 436]]) s += C(x, y, 6, "small");
    s += E(672, 352, 40, 42, "small") + eye(657, 342, 6, 0.2, 0.2, "small") + DT([[655, 394], [636, 424]], 9, 2) + DT([[689, 394], [708, 424]], 9, 2);
    // the winder: a mouse turning the last wheel
    const hx = g3.x + 40, hy = g3.y + 20;
    const mx = 690, my = 890;
    s += S(k.ribbon([[mx + 30, my + 96], [mx + 70, my + 106], [mx + 92, my + 82], [mx + 80, my + 58], [mx + 94, my + 36]], [7, 6, 4.5, 3, 1.5]), "part");
    s += S(sm([[mx - 24, my + 18], [mx - 40, my + 60], [mx - 34, my + 102], [mx, my + 110], [mx + 38, my + 104], [mx + 48, my + 64], [mx + 30, my + 20], [mx, my + 8], [mx - 24, my + 18]]), "edge");
    for (const m of [1, -1]) s += E(mx + m * 40 + 2, my - 56, 26, 28, "bold") + E(mx + m * 40 + 2, my - 56, 14, 16, "small");
    s += S(sm([[mx - 70, my + 2], [mx - 50, my - 22], [mx - 24, my - 46], [mx + 14, my - 52], [mx + 44, my - 34], [mx + 50, my - 6], [mx + 34, my + 16], [mx, my + 26], [mx - 40, my + 16], [mx - 70, my + 2]]), "edge");
    s += dot(mx - 70, my + 2, 7) + eye(mx - 26, my - 18, 9, -0.3, 0, "small") + eye(mx + 4, my - 20, 9, -0.3, 0, "small") + L(sm([[mx - 46, my + 8], [mx - 30, my + 16], [mx - 14, my + 10]]), "small");
    for (const v of [-4, 6]) s += F(sm([[mx - 54, my + v], [mx - 82, my + v - 8], [mx - 102, my + v + v]]));
    s += S(k.ribbon([[g3.x, g3.y], [g3.x + 30, g3.y + 42], [g3.x + 72, g3.y + 62]], [9, 7, 7]), "bold") + C(g3.x, g3.y, 11, "part");
    const kx = g3.x + 72, ky = g3.y + 62;
    s += S(k.ribbon([[mx - 14, my + 42], [mx - 70, my + 66], [kx + 8, ky + 2]], [13, 10, 9]), "bold") + C(kx, ky, 15, "bold") + C(kx, ky, 5, "small");
    for (const u of [-18, 18]) s += E(mx + u, my + 114, 20, 9, "bold");
    return s;
  }
};
