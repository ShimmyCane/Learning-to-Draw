/* Build a Twin Castle. Two players, two matching castles: roll, draw that part on your dashed spot, first finished castle wins. 6 is any part. */
module.exports = {
  rc: { cat: "K", type: 94, level: 2, title: "Build a Twin Castle", how: "", inspired: "Felix Dice Game" },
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
    const PIP = [[], [[0, 0]], [[-1, -1], [1, 1]], [[-1, -1], [0, 0], [1, 1]], [[-1, -1], [1, -1], [-1, 1], [1, 1]], [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]], [[-1, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [1, 1]]];
    const die = (x, y, n, q = 1) => { let o = S(sm(at(x, y, q)([[-19, -19], [0, -21], [19, -19], [21, 0], [19, 19], [0, 21], [-19, 19], [-21, 0], [-19, -19]])), "part"); for (const [i, j] of PIP[n]) o += dot(x + i * 10 * q, y + j * 10 * q, 3.6 * q); return o; };

    s += k.text(425, 214, "Roll, draw that part. First whole castle wins!", { size: 24, anchor: "middle", font: "gear" });
    // the parts
    const flag = (x, y, o) => o([[x, y + 30], [x, y - 24]]) + o(sm([[x, y - 24], [x + 14, y - 28], [x + 26, y - 19], [x + 42, y - 22], [x + 38, y - 4], [x + 24, y - 2], [x + 12, y - 10], [x, y - 6]]));
    const sol = p => L(p, "part"), dsh = p => D(p);
    const door = (x, y, o) => o(sm([[x - 24, y], [x - 25, y - 32], [x - 17, y - 52], [x, y - 62], [x + 17, y - 52], [x + 25, y - 32], [x + 24, y]]));
    const win = (x, y, o) => o(sm([[x - 14, y + 20], [x - 15, y - 6], [x - 8, y - 18], [x, y - 22], [x + 8, y - 18], [x + 15, y - 6], [x + 14, y + 20], [x, y + 22], [x - 14, y + 20]])) + o([[x, y - 22], [x, y + 21]]) + o(sm([[x - 15, y], [x, y + 2], [x + 15, y]]));
    const roof = (x, y, o) => o(sm([[x - 46, y], [x - 26, y - 22], [x - 10, y - 56], [x, y - 92], [x + 10, y - 56], [x + 26, y - 22], [x + 46, y], [x + 22, y + 8], [x, y + 10], [x - 22, y + 8], [x - 46, y]]));
    const tower = (x, y, o) => o(sm([[x - 32, y], [x - 35, y - 80], [x - 31, y - 160], [x - 33, y - 232], [x - 42, y - 246], [x, y - 240], [x + 42, y - 246], [x + 33, y - 232], [x + 31, y - 160], [x + 35, y - 80], [x + 32, y]]));
    for (let n = 1; n <= 6; n++) { const x = 115 + (n - 1) * 124; s += die(x, 252, n);
      s += n === 1 ? door(x, 368, sol) + dot(x + 12, 338, 3) : n === 2 ? win(x, 336, sol) : n === 3 ? L(sm([[x - 17, 370], [x - 19, 338], [x - 18, 318], [x - 23, 312], [x, 315], [x + 23, 312], [x + 18, 318], [x + 19, 338], [x + 17, 370]]), "part") + L(sm([[x - 4, 346], [x - 5, 334], [x, 328], [x + 5, 334], [x + 4, 346], [x - 4, 346]]), "small") + F([[x - 14, 358], [x - 2, 358]]) + F([[x + 2, 366], [x + 15, 366]]) : n === 4 ? roof(x, 362, sol) : n === 5 ? flag(x - 16, 340, sol) : L(k.starPts(x, 336, 34, 16), "part", { soft: false }) + k.text(x, 344, "?", { size: 24, anchor: "middle", font: "gear" });
    }
    for (const x of [177, 301, 425, 549, 673]) s += G(sm([[x, 240], [x + 2, 300], [x, 370]]));
    s += L(sm([[60, 392], [240, 388], [425, 394], [610, 388], [790, 392]]), "part");
    // two castles
    for (const [cx, m] of [[235, 1], [615, -1]]) {
      s += S(sm([[cx - 82, 860], [cx - 84, 760], [cx - 80, 665], [cx - 82, 640], [cx - 58, 638], [cx - 56, 664], [cx - 30, 666], [cx - 28, 638], [cx - 2, 636], [cx, 665], [cx + 28, 664], [cx + 30, 638], [cx + 56, 638], [cx + 58, 664], [cx + 82, 642], [cx + 80, 720], [cx + 84, 800], [cx + 82, 860], [cx, 866], [cx - 82, 860]]), "edge");
      for (const [u, v] of [[-60, 700], [-20, 690], [48, 712], [-64, 790], [52, 780], [30, 690], [-48, 838], [56, 838]]) s += F(sm([[cx + u - 14, v], [cx + u, v - 7], [cx + u + 14, v], [cx + u, v + 6], [cx + u - 14, v]]));
      s += door(cx, 862, dsh);
      for (const d of [-1, 1]) { const tx = cx + d * 122; s += tower(tx, 862, dsh) + roof(tx, 608, dsh) + flag(tx, 486, dsh) + win(tx, 690, dsh); }
    }
    s += L(sm([[425, 420], [430, 530], [419, 650], [430, 770], [425, 872]]), "part", { dash: "3 12" });
    // the hill, and the twin giants waiting for somewhere to live
    s += L(sm([[55, 868], [150, 856], [235, 866], [330, 858], [425, 876], [520, 858], [615, 866], [700, 856], [795, 868]]), "bold");
    for (const [x, m] of [[215, 1], [635, -1]]) { const P = at(x, 922, 0.74, 0, m);
      // shoulders, then arms bent at the elbow down to the hands
      s += S(sm([[x - 62, 1000], [x - 64, 974], [x - 50, 958], [x - 22, 950], [x, 954], [x + 22, 950], [x + 50, 958], [x + 64, 974], [x + 62, 1000], [x, 1002], [x - 62, 1000]]), "edge") + F(sm([[x - 24, 953], [x - 12, 966], [x, 970], [x + 12, 966], [x + 24, 953]]));
      for (const d of [-1, 1]) s += S(k.ribbon([[x + d * 46, 972], [x + d * 78, 960], [x + d * 108, 958], [x + d * 126, 970], [x + d * 118, 986], [x + d * 98, 996]], [13, 12, 11, 11, 10, 9]), "bold") + F(sm([[x + d * 58, 958], [x + d * 63, 968], [x + d * 61, 978]]));
      s += S(sm(P([[-62, 8], [-58, -32], [-34, -54], [0, -60], [34, -54], [58, -32], [62, 8], [40, 36], [0, 46], [-40, 36], [-62, 8]])), "edge") + S(lobes(P([[-56, -30], [-48, -58], [-20, -70], [8, -72], [36, -62], [56, -34]]), 0.5).concat(sm(P([[56, -34], [20, -46], [-20, -42], [-56, -30]]))), "bold", H);
      for (const u of [-23, 23]) { const q = P([[u, -18]])[0]; s += eye(q[0], q[1], 8.5, m * 0.35, -0.25, "small") + L(sm(P([[u - 14, -34], [u, -38], [u + 14, -33]])), "part"); }
      s += S(sm(P([[-7, -12], [-11, 4], [0, 9], [11, 4], [7, -12]])), "part") + L(sm(P([[-22, 18], [-8, 28], [10, 28], [26, 16]])), "part") + S(P([[0, 27], [4, 37], [11, 27]]), "small", H);
      for (const u of [-1, 1]) s += S(sm(P([[u * 58, -12], [u * 74, -22], [u * 80, -4], [u * 70, 12], [u * 60, 8]])), "part");
      // the wall in front, fingers hooked over it
      s += S(sm([[x - 134, 994], [x - 60, 990], [x, 994], [x + 60, 990], [x + 134, 994], [x + 136, 1012], [x, 1016], [x - 136, 1012], [x - 134, 994]]), "bold");
      for (const u of [-96, 96]) for (let i = 0; i < 4; i++) { const fx = x + u + (i - 1.5) * 13; s += S(sm([[fx - 6, 994], [fx - 7, 983], [fx, 977], [fx + 7, 983], [fx + 6, 994], [fx + 6, 1003], [fx, 1008], [fx - 6, 1003], [fx - 6, 994]]), "part") + F([[fx - 3, 1000], [fx + 3, 1000]]); }
    }
    s += die(425, 950, 5, 1.5) + F(sm([[378, 940], [366, 930], [362, 916]])) + F(sm([[472, 940], [486, 930], [490, 916]]));
    return s;
  }
};
