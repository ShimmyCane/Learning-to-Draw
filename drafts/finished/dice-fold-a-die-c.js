/* A Four-Sided Die. A pyramid net: one dragon is drawn, three faces are only started. Cut, fold, glue, roll. */
module.exports = {
  rc: { cat: "K", type: 94, level: 2, title: "A Four-Sided Die", how: "", inspired: "Felix Dice Game" },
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

    const A = [425, 290], Bl = [55, 930], Br = [795, 930], Ml = [240, 610], Mr = [610, 610], Mb = [425, 930];
    const tab = (a, b) => { const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy), tx = dx / l, ty = dy / l, nx = ty, ny = -tx, d = 28;
      let o = S([a, [a[0] + tx * 40 + nx * d, a[1] + ty * 40 + ny * d], [b[0] - tx * 40 + nx * d, b[1] - ty * 40 + ny * d], b], "part", H);
      for (let t = 56; t < l - 46; t += 18) o += G([[a[0] + tx * t + nx * 6, a[1] + ty * t + ny * 6], [a[0] + tx * (t + 10) + nx * 21, a[1] + ty * (t + 10) + ny * 21]], "fine"); return o; };
    s += tab(Bl, Ml) + tab(A, Mr) + tab(Br, Mb);
    s += S([A, Br, Bl], "edge", H);
    for (const p of [[Ml, Mr], [Mr, Mb], [Mb, Ml]]) s += k.line(p, { w: WT.part, dash: "13 9", soft: false });
    const pips = (x, y, n) => { let o = S(sm([[x - 17, y - 17], [x, y - 19], [x + 17, y - 17], [x + 19, y], [x + 17, y + 17], [x, y + 19], [x - 17, y + 17], [x - 19, y], [x - 17, y - 17]]), "small"); for (const [a, b] of [[[0, 0]], [[-1, -1], [1, 1]], [[-1, -1], [0, 0], [1, 1]], [[-1, -1], [1, -1], [-1, 1], [1, 1]]][n - 1]) o += dot(x + a * 8, y + b * 8, 3.4); return o; };
    // face 1: a dragon, finished
    s += '<g transform="translate(425 522) scale(.8) translate(-425 -510)">';
    s += S(sm([[380, 462], [366, 430], [342, 414], [372, 420], [398, 446]]), "part") + S(sm([[470, 462], [484, 430], [508, 414], [478, 420], [452, 446]]), "part");
    for (const m of [1, -1]) s += S(sm([[425 + m * 44, 478], [425 + m * 74, 462], [425 + m * 66, 486], [425 + m * 82, 500], [425 + m * 50, 506]]), "part");
    s += S(sm([[382, 456], [404, 442], [425, 448], [446, 442], [468, 456], [478, 490], [466, 514], [474, 540], [458, 566], [425, 574], [392, 566], [376, 540], [384, 514], [372, 490], [382, 456]]), "bold");
    for (const m of [1, -1]) { s += eye(425 + m * 26, 484, 13, -m * 0.2, 0.1, "small") + L(sm([[425 + m * 46, 470], [425 + m * 28, 462], [425 + m * 10, 476]]), "bold") + E(425 + m * 18, 532, 6, 8, "small"); }
    s += L(sm([[384, 548], [404, 556], [425, 558], [446, 556], [466, 548]]), "part") + S([[398, 554], [403, 567], [410, 556]], "small", H) + S([[440, 556], [447, 567], [452, 554]], "small", H);
    for (const v of [462, 500]) s += F(sm([[417, v - 6], [425, v + 1], [433, v - 6]]));
    s += S(sm([[412, 578], [404, 592], [414, 590], [412, 602], [426, 590], [440, 600], [436, 588], [448, 590], [438, 578]]), "small") ; s += '</g>' + pips(425, 375, 1);
    // face 2: an owl begun
    s += C(208, 806, 27, "part") + eye(208, 806, 15, 0.2, 0.1, "small") + DT([[248, 806], [258, 784], [280, 784], [291, 806], [280, 828], [258, 828], [248, 806]], 11, 2) + DT([[196, 760], [182, 744], [214, 760], [242, 756], [268, 762], [302, 744], [296, 772], [312, 820], [300, 866], [272, 893], [240, 900], [208, 893], [180, 866], [170, 824], [184, 780]], 21, 2) + F(sm([[236, 840], [243, 852], [250, 840]])) + pips(128, 896, 2);
    // face 3: a fish begun
    s += S(sm([[548, 830], [558, 806], [584, 790], [604, 786]]).concat(sm([[604, 786], [590, 820], [592, 850], [606, 872]]), sm([[606, 872], [576, 866], [554, 850], [548, 830]])), "part") + eye(568, 818, 8, -0.2, 0, "small") + F(sm([[550, 840], [562, 844], [574, 838]]));
    s += DT([[606, 786], [646, 794], [670, 820], [694, 796], [698, 830], [694, 866], [670, 842], [646, 868], [608, 872]], 17, 2) + C(530, 790, 8, "small") + C(518, 764, 5, "small") + pips(718, 893, 3);
    // face 4 (the middle): just eyes and a mouth line, anybody
    s += eye(403, 678, 10, 0.2, 0.2) + eye(447, 678, 10, -0.2, 0.2) + DT([[390, 722], [408, 734], [425, 737], [442, 734], [460, 722]], 11, 2) + pips(425, 804, 4);
    // what it becomes
    s += S([[150, 222], [228, 350], [142, 388], [62, 340]], "edge", H) + L([[150, 222], [142, 388]], "bold", H) + eye(95, 328, 8, 0.2, 0, "small") + eye(121, 336, 8, 0.2, 0, "small") + L(sm([[92, 353], [106, 363], [122, 360]]), "part") + eye(168, 326, 8, -0.2, 0, "small") + eye(194, 316, 8, -0.2, 0, "small") + L(sm([[170, 350], [185, 352], [198, 340]]), "part");
    for (const [a, b, c] of [[[60, 392], [90, 408], [120, 408]], [[180, 400], [206, 392], [226, 376]]]) s += G(sm([a, b, c]));
    // scissors and glue
    for (const m of [1, -1]) { const y = 250 + m * 30; s += E(766, y, 22, 19, "bold") + E(766, y, 11, 9, "part") + S(sm([[750, y - m * 13], [722, 246], [680, 250 - m * 14], [640, 250 - m * 20], [668, 250 - m * 3], [716, 256], [746, y]]), "part"); }
    s += C(714, 250, 4, "small");
    s += S(sm([[682, 368], [686, 346], [700, 340], [744, 340], [758, 346], [762, 368], [762, 448], [744, 456], [700, 456], [682, 448], [682, 368]]), "bold") + S([[702, 340], [708, 320], [736, 320], [742, 340]], "part", H) + S(sm([[710, 320], [714, 300], [722, 292], [730, 300], [734, 320]]), "part") + L(sm([[682, 376], [722, 384], [762, 376]]), "part") + L(sm([[682, 428], [722, 436], [762, 428]]), "part");
    for (const [x, y] of [[705, 404], [722, 408], [739, 404]]) s += dot(x, y, 3);
    return s;
  }
};
