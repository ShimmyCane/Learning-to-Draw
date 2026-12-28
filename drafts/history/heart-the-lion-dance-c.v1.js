/* Paint the Lion's Face. A lion-dance head with one side painted; the other side has the shapes waiting to be decorated, with patterns to borrow. */
module.exports = {
  rc: { cat: "K", type: 94, level: 2, title: "Paint the Lion's Face", how: "", inspired: "Felix Gear Wars" },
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

    const sm = p => k.smooth(p), M = p => p.map(([x, y]) => [850 - x, y]);
    const both = (p, w = "bold") => S(sm(p), w) + S(sm(M(p)), w);
    // ears
    s += both([[190, 420], [118, 390], [86, 320], [98, 288], [150, 300], [212, 340], [230, 390]], "edge");
    s += both([[182, 390], [130, 366], [112, 318], [150, 326], [196, 354]], "part");
    // horn
    s += S(sm([[382, 300], [386, 248], [404, 210], [425, 196], [446, 210], [464, 248], [468, 300], [425, 290], [382, 300]]), "edge") + C(425, 204, 14, "part");
    for (const y of [236, 262]) s += F(sm([[390, y + 4], [425, y - 6], [460, y + 4]]));
    // the head
    const half = [[425, 270], [340, 276], [262, 304], [206, 362], [180, 440], [156, 520], [136, 610], [150, 700], [190, 770], [262, 806], [340, 800], [425, 806]];
    s += S(sm(half).concat(sm(M(half).reverse())), "edge", H);
    // pompoms
    for (const x of [176, 674]) s += S(lobes(Array.from({ length: 11 }, (_, i) => [x + 30 * Math.cos(i / 10 * 6.283), 455 + 30 * Math.sin(i / 10 * 6.283)]), 0.6), "bold", H) + curl(x, 455, 14, 1, "small");
    // forehead mirror
    s += C(425, 358, 46, "edge") + C(425, 358, 31, "part") + F(k.earc(425, 358, 20, 20, 190, 275)) + S(k.starPts(425, 358, 14, 7), "small", H);
    // eyes, with heavy lids and lashes
    for (const [x, m] of [[306, 1], [544, -1]]) { s += C(x, 500, 76, "edge") + C(x + 6 * m, 508, 44, "bold") + dot(x + 9 * m, 512, 24) + C(x + 1 * m, 501, 8, "small");
      s += S(lobes([[x - 90, 462], [x - 66, 424], [x - 24, 402], [x + 24, 402], [x + 66, 424], [x + 90, 462]], 0.45).concat(sm([[x + 90, 462], [x + 46, 432], [x, 422], [x - 46, 432], [x - 90, 462]])), "bold", H);
      for (const a of [30, 55, 80]) { const c = Math.cos(a * Math.PI / 180), q = Math.sin(a * Math.PI / 180); s += L(sm([[x - m * 76 * c, 500 + 76 * q], [x - m * 90 * c, 500 + 90 * q], [x - m * 100 * c, 500 + 92 * q]]), "part"); } }
    // nose
    s += S(sm([[356, 590], [370, 558], [402, 548], [425, 564], [448, 548], [480, 558], [494, 590], [474, 620], [425, 628], [376, 620], [356, 590]]), "edge") + E(392, 592, 15, 12, "part") + E(458, 592, 15, 12, "part") + L(sm([[425, 628], [425, 660]]), "bold");
    // mouth
    s += S(sm([[190, 668], [250, 660], [340, 672], [425, 660], [510, 672], [600, 660], [660, 668], [640, 744], [574, 812], [425, 844], [276, 812], [210, 744], [190, 668]]), "edge");
    s += L(sm([[218, 686], [300, 692], [425, 680], [550, 692], [632, 686]]), "part");
    for (let i = 0; i < 8; i++) { const x = 262 + i * 46; s += S(sm([[x - 17, 689], [x - 6, 712], [x, 722], [x + 6, 712], [x + 17, 689]]), "part"); }
    s += S(sm([[330, 812], [340, 772], [382, 756], [425, 770], [468, 756], [510, 772], [520, 812], [425, 838], [330, 812]]), "bold") + F(sm([[425, 772], [428, 800], [425, 826]]));
    // beard: long wavy locks
    for (let i = 0; i < 15; i++) { const x = 215 + i * 30, d = Math.abs(i - 7), y = 852 - d * d * 1.7, m = i < 7 ? -1 : 1; s += L(sm([[x, y - 8], [x + m * 12, y + 34], [x - m * 6, y + 76], [x + m * 10, y + 112], [x + m * 24, y + 122]]), "part") + F(sm([[x + 12, y], [x + m * 22, y + 34], [x + 6, y + 70], [x + m * 18, y + 96]])); }
    // the left side is painted: copy it, or invent your own
    s += L(sm([[228, 600], [196, 620], [188, 650], [210, 650]]), "part") + curl(230, 612, 30, -1, "part");
    for (const [x, y] of [[258, 618], [296, 636], [334, 632]]) s += S(sm([[x, y - 17], [x + 10, y], [x, y + 17], [x - 10, y], [x, y - 17]]), "small") + dot(x, y, 3);
    s += L(sm([[330, 310], [296, 330], [286, 362], [310, 376], [322, 358], [310, 348]]), "part") + L(sm([[370, 296], [352, 326], [358, 354]]), "part") + L(sm([[282, 306], [250, 330], [236, 366], [250, 388]]), "part");
    for (const [x, y] of [[222, 420], [214, 520], [190, 560], [178, 690], [196, 730], [238, 772], [292, 782]]) s += L(sm([[x - 14, y - 6], [x - 6, y + 8], [x + 8, y + 9], [x + 15, y - 4]]), "small");
    // the right side only has a beginning
    s += curl(620, 612, 14, 1, "part") + DT([[520, 310], [556, 332], [564, 362], [540, 376]], 12, 1.8) + S(sm([[592, 601], [602, 618], [592, 635], [582, 618], [592, 601]]), "small") + DT([[546, 620], [554, 636], [546, 653], [536, 636], [546, 620]], 9, 1.8) + DT([[636, 774], [650, 786], [668, 770]], 9, 1.8);
    // patterns to borrow, in the corners
    s += curl(92, 225, 26, 1, "part") + L(sm([[140, 215], [160, 240], [180, 215], [200, 240], [220, 215]]), "part");
    for (const [x, y] of [[650, 222], [690, 222], [670, 244]]) s += L(k.earc(x, y, 20, 18, 0, 180), "part");
    s += S(k.heartPts(766, 232, 24), "part") + S(k.heartPts(766, 232, 11), "small");
    for (let i = 0; i < 6; i++) s += S(at(88, 850, 1, i * 60)([[6, 0], [20, -10], [34, 0], [20, 10], [6, 0]]), "small"); s += C(88, 850, 7, "part");
    s += L(sm([[60, 920], [90, 940], [70, 966], [100, 992]]), "part") + dot(100, 930, 4) + dot(108, 962, 4) + dot(70, 995, 4);
    s += S(sm([[764, 820], [776, 846], [790, 852], [776, 862], [766, 890], [754, 862], [740, 852], [754, 844], [764, 820]]), "part");
    for (const r of [34, 22, 10]) s += L(k.earc(762, 990, r, r, 180, 360), "part");
    return s;
  }
};
