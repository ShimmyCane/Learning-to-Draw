/* Monster Mirror. Half a shaggy monster: the child draws the matching half, then rolls for something extra. */
module.exports = {
  rc: { cat: "K", type: 94, level: 2, title: "Monster Mirror", how: "", inspired: "Felix Dice Game" },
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

    s += k.text(425, 214, "Draw my other half. Then roll me a present!", { size: 24, anchor: "middle", font: "gear" });
    s += k.line([[425, 232], [425, 884]], { w: WT.small, c: PREV, dash: "16 8 3 8", soft: false });
    // leg and foot first
    s += S(sm([[318, 760], [308, 806], [300, 838], [270, 848], [254, 868], [268, 880], [284, 868], [292, 884], [310, 884], [318, 870], [332, 884], [352, 880], [358, 862], [356, 830], [366, 780]]), "edge");
    for (const [a, b] of [[260, 876], [296, 884], [336, 884]]) s += S(sm([[a - 6, b - 8], [a - 8, b + 4], [a - 4, b + 8], [a + 4, b - 2], [a + 6, b - 10]]), "part");
    // arm, waving a flower
    s += S(k.ribbon([[280, 590], [205, 610], [150, 575], [128, 520]], [36, 27, 22, 19]), "edge");
    for (const p of [[[180, 600], [196, 586], [192, 570]], [[150, 560], [166, 556], [168, 540]]]) s += F(sm(p));
    s += L(sm([[120, 500], [106, 450], [112, 400]]), "bold") + S(lobes(Array.from({ length: 7 }, (_, i) => [112 + 24 * Math.cos(i), 384 + 24 * Math.sin(i)]).map((p, i) => { const a = i / 6 * 6.283; return [112 + 26 * Math.cos(a), 384 + 26 * Math.sin(a)]; }), 0.7), "part", H) + C(112, 384, 11, "part");
    s += S(sm([[96, 530], [92, 506], [102, 492], [114, 500], [122, 488], [136, 492], [138, 506], [150, 504], [156, 518], [146, 540], [120, 548], [96, 530]]), "bold") + F(sm([[114, 500], [118, 514]])) + F(sm([[137, 506], [132, 518]]));
    // body: shaggy all over, straight down the middle
    const edge = [[425, 318], [366, 322], [316, 344], [284, 384], [266, 434], [262, 486], [268, 540], [254, 596], [246, 656], [258, 714], [286, 762], [330, 792], [380, 806], [425, 810]];
    const fur = lobes(edge.slice().reverse(), -0.3).reverse();
    s += k.line(lobes(edge, 0.34), { w: WT.edge, fill: "#fff", soft: false });
    // horn with rings
    s += S(sm([[322, 344], [284, 322], [254, 286], [252, 244], [272, 250], [280, 278], [304, 300], [344, 320], [356, 332]]), "edge");
    for (const p of [[[322, 340], [332, 326], [346, 322]], [[292, 320], [304, 306], [318, 304]], [[268, 296], [278, 288], [292, 284]], [[254, 270], [264, 268], [276, 264]]]) s += F(sm(p));
    // ear
    s += S(sm([[268, 440], [232, 414], [196, 418], [208, 444], [232, 466], [264, 478]]), "bold") + F(sm([[254, 456], [230, 436], [212, 430]]));
    // eye, brow, nose, grin
    s += C(352, 448, 46, "edge") + C(360, 452, 24, "part") + dot(366, 454, 13) + dot(360, 447, 4).replace(INK, "#fff") + L(sm([[292, 408], [316, 382], [352, 376], [392, 394]]), "edge") + F(sm([[314, 484], [344, 506], [386, 496]]));
    for (const u of [0, 1, 2]) s += F(sm([[312 + u * 4, 430 - u * 14], [298 - u * 2, 424 - u * 18]]));
    s += L(sm([[425, 500], [398, 506], [386, 528], [402, 546], [425, 548]]), "bold") + E(406, 530, 6, 8, "small");
    s += S(sm([[425, 580], [382, 578], [336, 562], [304, 548], [308, 596], [340, 640], [382, 662], [425, 668]]), "bold");
    s += S(sm([[322, 560], [330, 600], [350, 570]]), "part") + S([[360, 574], [372, 596], [386, 577]], "part", H) + S([[394, 579], [408, 598], [425, 580]], "part", H) + S(sm([[350, 646], [356, 622], [368, 652]]), "part") + F(sm([[386, 660], [394, 636], [425, 630]]));
    // tummy, a button, spots and tufts
    s += L(sm([[425, 690], [384, 696], [356, 722], [352, 752], [372, 780], [425, 790]]), "part") + C(408, 738, 9, "part") + dot(405, 736, 2) + dot(411, 740, 2);
    for (const [x, y, r] of [[296, 650, 15], [318, 700, 9], [280, 696, 7], [316, 520, 7]]) s += E(x, y, r, r * 0.85, "small");
    for (const [x, y] of [[284, 560], [290, 750], [390, 340], [338, 366], [300, 610], [400, 710]]) s += F(sm([[x - 8, y], [x - 4, y + 12], [x, y + 2], [x + 5, y + 13], [x + 10, y + 1]]));
    // the other half: only whispers
    s += DT([[502, 327], [548, 318], [575, 290]], 16, 2) + DT([[578, 250], [598, 246]], 9, 2) + dot(498, 448, 6) + DT([[506, 660], [538, 646], [560, 626]], 17, 2) + DT([[585, 440], [604, 424], [646, 420]], 17, 2) + DT([[520, 876], [545, 885], [575, 876]], 14, 2) + DT([[600, 700], [592, 730], [575, 752]], 17, 2);
    // the presents
    s += L(sm([[60, 900], [240, 896], [425, 902], [610, 896], [790, 900]]), "part");
    const X = i => 112 + i * 125;
    for (let i = 0; i < 6; i++) s += die(X(i), 930, i + 1);
    for (let i = 1; i < 6; i++) s += G(sm([[X(i) - 62, 910], [X(i) - 60, 960], [X(i) - 62, 1012]]));
    const y = 990;
    s += E(X(0), y, 24, 18, "part") + dot(X(0) + 2, y, 8);
    s += S(sm([[X(1) - 26, y + 18], [X(1) - 16, y - 8], [X(1) - 22, y - 22], [X(1) - 4, y - 8], [X(1) - 4, y + 16]]), "part") + S(sm([[X(1) + 26, y + 18], [X(1) + 16, y - 8], [X(1) + 22, y - 22], [X(1) + 4, y - 8], [X(1) + 4, y + 16]]), "part");
    s += S(sm([[X(2) - 36, y - 16], [X(2) - 12, y - 4], [X(2), y - 6], [X(2) + 12, y - 4], [X(2) + 36, y - 16], [X(2) + 34, y + 16], [X(2) + 10, y + 6], [X(2), y + 8], [X(2) - 10, y + 6], [X(2) - 34, y + 16], [X(2) - 36, y - 16]]), "part") + C(X(2), y + 1, 7, "small");
    s += S(sm([[X(3) - 30, y + 18], [X(3) - 34, y - 14], [X(3) - 14, y], [X(3), y - 22], [X(3) + 14, y], [X(3) + 34, y - 14], [X(3) + 30, y + 18], [X(3), y + 20], [X(3) - 30, y + 18]]), "part") + dot(X(3), y + 7, 4);
    for (const d of [-1, 1]) s += S(sm([[X(4) + d * 3, y + 4], [X(4) + d * 16, y - 18], [X(4) + d * 42, y - 20], [X(4) + d * 36, y - 4], [X(4) + d * 42, y + 6], [X(4) + d * 26, y + 8], [X(4) + d * 24, y + 20], [X(4) + d * 3, y + 4]]), "part");
    s += L(sm([[X(5) - 36, y + 16], [X(5) - 8, y + 4], [X(5) + 10, y - 18], [X(5) - 4, y - 18], [X(5), y], [X(5) + 18, y + 8], [X(5) + 30, y - 2]]), "bold") + S(sm([[X(5) + 26, y - 4], [X(5) + 40, y - 12], [X(5) + 38, y + 6], [X(5) + 26, y - 4]]), "part");
    return s;
  }
};
