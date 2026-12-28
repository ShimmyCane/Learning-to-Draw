/* Who Is Under the Lion? A lion dance with two pairs of legs and nothing in between: the child draws the two dancers inside. */
module.exports = {
  rc: { cat: "K", type: 94, level: 2, title: "Who Is Under the Lion?", how: "", inspired: "Felix Gear Wars" },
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
    // the body: a great billowing cloth, arched high so there is room underneath
    const top = [[258, 320], [330, 268], [400, 300], [470, 372], [545, 338], [620, 290], [690, 312], [738, 380]];
    const hem = [[764, 500], [700, 468], [640, 448], [560, 478], [490, 490], [420, 462], [350, 446], [285, 478], [240, 505]];
    s += S(sm(top).concat(sm([[738, 380], [766, 440], [764, 500]]), sm(hem), sm([[240, 505], [236, 420], [258, 320]])), "edge", H);
    // fringe along the hem
    const h = sm(hem);
    for (let i = 1; i < h.length - 2; i += 2) { const [x, y] = h[i]; s += S(sm([[x - 8, y - 2], [x - 6, y + 14], [x + 2, y + 27], [x + 6, y + 12], [x + 7, y - 2]]), "small"); }
    s += L(sm(hem.map(([x, y]) => [x, y - 18])), "bold");
    // scales and stripes on the cloth
    for (const [x, y] of [[300, 340], [344, 330], [388, 346], [322, 376], [366, 384], [430, 388], [476, 410], [522, 396], [566, 372], [610, 340], [654, 344], [694, 368], [588, 398], [636, 384], [680, 412], [300, 412], [410, 424], [718, 430]]) s += L(sm([[x - 19, y], [x - 12, y + 15], [x, y + 20], [x + 12, y + 15], [x + 19, y]]), "small");
    s += L(sm(top.map(([x, y]) => [x + (x < 300 ? 16 : 0), y + 20])), "part");
    // the tail, flicking
    s += S(sm([[716, 336], [728, 290], [712, 262], [716, 232], [738, 250], [744, 216], [764, 238], [788, 222], [778, 256], [794, 276], [772, 290], [766, 330], [746, 376], [716, 336]]), "edge") + F(sm([[736, 340], [752, 300], [748, 260]]));
    // the head, held high
    for (const [x, y, m] of [[92, 300, -1], [268, 262, 1]]) s += S(sm([[x, y + 20], [x + m * 8, y - 30], [x + m * 30, y - 52], [x + m * 24, y - 18], [x + m * 36, y + 14], [x + m * 4, y + 40]]), "bold") + F(sm([[x + m * 12, y - 22], [x + m * 16, y], [x + m * 14, y + 20]]));
    s += S(sm([[70, 400], [66, 330], [96, 270], [140, 252], [176, 236], [216, 252], [262, 272], [290, 334], [286, 400], [250, 452], [180, 470], [108, 456], [70, 400]]), "edge");
    s += S(sm([[160, 246], [158, 222], [176, 206], [194, 222], [192, 246]]), "bold") + C(176, 208, 13, "part") + S(k.starPts(177, 285, 17, 8), "small", H) + C(177, 285, 27, "small");
    for (const [x, m] of [[124, 1], [232, -1]]) { s += C(x, 336, 40, "edge") + C(x + 4 * m, 340, 21, "part") + dot(x + 6 * m, 342, 11) + C(x + 2 * m, 336, 4, "small");
      s += S(lobes([[x - 46, 318], [x - 28, 292], [x, 284], [x + 28, 292], [x + 46, 318]], 0.45).concat(sm([[x + 46, 318], [x, 298], [x - 46, 318]])), "bold", H); }
    s += S(sm([[146, 384], [166, 368], [178, 374], [192, 368], [212, 384], [200, 404], [178, 408], [156, 404], [146, 384]]), "bold") + E(164, 387, 6, 5, "small") + E(194, 387, 6, 5, "small");
    s += S(sm([[88, 408], [130, 418], [178, 414], [228, 418], [272, 406], [262, 448], [224, 484], [178, 494], [130, 484], [96, 450], [88, 408]]), "edge");
    s += L(sm([[90, 410], [130, 424], [178, 420], [228, 424], [270, 408]]), "part");
    for (let i = 0; i < 7; i++) s += S([[104 + i * 22, 416 + (i % 6 ? 6 : 2)], [115 + i * 22, 440], [126 + i * 22, 418 + (i % 6 ? 6 : 2)]], "small", H);
    s += S(sm([[140, 484], [152, 462], [178, 454], [204, 462], [216, 484], [178, 494], [140, 484]]), "part") + F(sm([[178, 462], [178, 488]]));
    for (const x of [104, 128, 152, 178, 204, 228, 250]) { const y = x < 140 ? 470 : x > 220 ? 468 : 492; s += F(sm([[x, y], [x - 7, y + 22], [x + 2, y + 42], [x - 3, y + 60]])) + F(sm([[x + 9, y + 2], [x + 4, y + 22], [x + 12, y + 40]])); }
    // two pairs of legs in frilled trousers, and nothing above them
    const leg = (x, y, dx, lift) => { const fy = 912 - lift; let o = S(sm([[x - 24, y], [x - 30 + dx * 0.4, y + 60], [x - 20 + dx, fy - 34], [x - 17 + dx, fy], [x + 17 + dx, fy], [x + 22 + dx, fy - 34], [x + 32 + dx * 0.4, y + 60], [x + 24, y], [x, y - 4], [x - 24, y]]), "edge");
      o += S(lobes([[x - 30, y + 2], [x - 10, y - 2], [x + 10, y - 2], [x + 30, y + 2]], 0.6).concat([[x + 30, y + 2], [x - 30, y + 2]]).reverse(), "part", H);
      for (const v of [40, 66]) o += F(sm([[x - 26 + dx * 0.3, y + v], [x + dx * 0.3, y + v + 9], [x + 28 + dx * 0.3, y + v]]));
      o += S(sm([[x - 22 + dx, fy - 4], [x + 20 + dx, fy - 4], [x + 26 + dx, fy + 10], [x - 28 + dx, fy + 10], [x - 22 + dx, fy - 4]]), "bold");
      o += S(sm([[x - 20 + dx, fy + 8], [x + 18 + dx, fy + 8], [x + 24 + dx, fy + 22], [x + 6 + dx, fy + 32], [x - 34 + dx, fy + 32], [x - 54 + dx, fy + 24], [x - 36 + dx, fy + 14], [x - 20 + dx, fy + 8]]), "edge") + F(sm([[x - 40 + dx, fy + 24], [x - 10 + dx, fy + 22], [x + 14 + dx, fy + 24]]));
      return o; };
    s += leg(294, 738, -18, 0) + leg(362, 738, 8, 26) + leg(590, 738, -10, 22) + leg(664, 738, 18, 0);
    // faint starts for the dancers
    s += DT([[266, 726], [268, 690], [284, 652]], 15, 2) + DT([[392, 726], [392, 690], [380, 652]], 15, 2) + DT([[316, 560], [330, 540], [352, 540], [366, 560]], 13, 2);
    s += DT([[560, 726], [566, 700], [566, 680]], 14, 2) + DT([[692, 726], [690, 700], [688, 680]], 14, 2);
    s += L(sm([[55, 950], [240, 946], [425, 952], [610, 946], [795, 950]]), "bold");
    // a drum, a firecracker string, a lantern and a cat who knows
    s += S(sm([[436, 870], [430, 912], [440, 948], [486, 954], [532, 948], [542, 912], [536, 870], [486, 880], [436, 870]]), "edge") + E(486, 870, 52, 14, "bold"); for (let x = 440; x < 530; x += 22) s += F([[x, 882], [x + 11, 944], [x + 22, 882]]);
    for (const m of [1, -1]) s += L([[486 + m * 8, 866], [486 + m * 46, 826]], "bold") + C(486 + m * 49, 823, 8, "part");
    s += L(sm([[780, 560], [772, 610], [782, 660], [770, 720]]), "small");
    for (let i = 0; i < 6; i++) { const y = 580 + i * 24, m = i % 2 ? 1 : -1; s += S(at(776 + m * 8, y, 1, m * 35)([[-6, -12], [6, -12], [7, 12], [-6, 12]]), "small"); }
    for (const [a, b] of [[750, 730], [764, 748], [788, 742]]) s += F([[770, 724], [a, b]]);
    s += L([[88, 560], [88, 596]], "small") + S(sm([[62, 602], [88, 594], [114, 602], [124, 636], [114, 668], [88, 676], [62, 668], [52, 636], [62, 602]]), "bold"); for (const u of [-16, 0, 16]) s += F(sm([[88 + u * 0.7, 598], [88 + u * 1.3, 636], [88 + u * 0.7, 672]]));
    for (const u of [-8, 0, 8]) s += F(sm([[88 + u, 678], [88 + u * 1.4, 694], [88 + u, 706]]));
    s += S(sm([[92, 948], [86, 908], [100, 878], [96, 846], [112, 862], [128, 858], [146, 840], [146, 874], [158, 900], [160, 948], [92, 948]]), "bold") + eye(112, 884, 7, 0.4, -0.3, "small") + eye(136, 882, 7, 0.4, -0.3, "small") + S([[121, 894], [125, 899], [129, 894]], "small", H) + L(sm([[158, 944], [184, 938], [190, 910], [178, 892]]), "bold");
    for (const m of [1, -1]) s += F([[124 + m * 8, 900], [124 + m * 30, 896]]) + F([[124 + m * 8, 904], [124 + m * 28, 908]]);
    return s;
  }
};
