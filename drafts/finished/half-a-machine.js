/* Half a Machine: the back half of a gear engine is built and waiting; the child invents the front. */
module.exports = {
  rc: { cat: "K", type: 90, level: 2, title: "Half a Machine", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const { WT, INK, PREV } = k;
    let s = "";
    const S = (p, w = WT.part, o = {}) => k.solid(p, Object.assign({ w }, o));
    const L = (p, w = WT.small, o = {}) => k.line(p, Object.assign({ w }, o));
    const H = { soft: false };
    const R = (x0, y0, x1, y1, w, o) => S([[x0, y0], [x1, y0], [x1, y1], [x0, y1]], w, Object.assign({ soft: false }, o));
    const C = (x, y, r, w, o) => S(k.circ(x, y, r, r > 40 ? 80 : 36), w, o);
    const E = (x, y, rx, ry, w, o) => S(k.earc(x, y, rx, ry, 0, 360, 48), w, o);
    const rivet = (x, y, r = 4) => C(x, y, r, WT.small) + L(k.earc(x, y, r * 0.5, r * 0.5, 30, 160), WT.fine);
    const nut = (x, y, r) => S(k.starPts(x, y, r, r * 0.92, 3), WT.small, H) + C(x, y, r * 0.45, WT.small);
    const GY = 862;                                                      // the ground

    // ---------- far hills behind the engine ----------
    s += L([[50, 800], [90, 772], [135, 762], [185, 784], [250, 798], [330, 782], [400, 800], [430, 812]], WT.fine, { c: PREV });
    // the ground
    s += L([[50, GY], [800, GY]], WT.bold, H);
    for (const x of [62, 244, 392, 470, 724, 776]) s += L([[x - 7, GY], [x - 2, GY - 9], [x + 1, GY - 2], [x + 6, GY - 13], [x + 10, GY]], WT.fine, H);
    for (const [x, y, rx] of [[90, 872, 11], [300, 874, 8], [350, 871, 13]]) s += E(x, y, rx, 4.5, WT.fine);
    // where the other half will stand: its shadow
    s += L(k.earc(612, GY + 9, 176, 14, 0, 360, 60), WT.small, { c: PREV, dash: "9 9", close: true });

    // ---------- smoke ----------
    const puff = (x, y, r, w) => { const o = []; const n = 7; for (let i = 0; i < n; i++) for (let j = 0; j < 8; j++) { const a = (i + j / 8) / n * 2 * Math.PI, q = r * (1 + 0.17 * Math.sin(j / 8 * Math.PI)); o.push([x + q * Math.cos(a), y + q * 0.82 * Math.sin(a)]); } return S(o, w) + L(k.earc(x + r * 0.1, y, r * 0.55, r * 0.45, 190, 310), WT.fine); };
    s += puff(147, 290, 17, WT.small) + puff(116, 259, 24, WT.part) + puff(172, 225, 27, WT.part);

    // ---------- chimney ----------
    s += S([[134, 455], [138, 350], [188, 350], [192, 455]], WT.bold, H);
    s += S([[130, 352], [118, 322], [128, 312], [198, 312], [208, 322], [196, 352]], WT.bold, H) + R(114, 310, 212, 322, WT.part);
    s += R(132, 392, 194, 406, WT.part) + [144, 163, 182].map(x => rivet(x, 399, 3)).join("");
    s += L([[145, 358], [143, 386]], WT.fine, H) + L([[152, 358], [151, 386]], WT.fine, H);

    // ---------- steam dome and whistle ----------
    s += R(252, 390, 262, 416, WT.part) + S([[242, 392], [246, 374], [268, 374], [272, 392]], WT.part, H) + C(257, 369, 6, WT.small);
    s += L([[238, 370], [222, 360]], WT.small, H) + L([[240, 384], [220, 384]], WT.small, H) + L([[244, 358], [234, 342]], WT.small, H);
    s += S([[218, 455], [220, 430], [232, 416], [257, 410], [282, 416], [294, 430], [296, 455]], WT.bold) + L([[224, 436], [257, 428], [290, 436]], WT.small) + L([[232, 430], [240, 421]], WT.fine);

    // ---------- the boiler ----------
    const boiler = [[410, 450], [260, 450], [132, 450], [98, 462], [76, 492], [68, 546], [76, 600], [98, 630], [132, 642], [260, 642], [410, 642]];
    s += S(boiler, WT.edge);
    s += L([[132, 451], [116, 480], [108, 546], [116, 612], [132, 641]], WT.part);
    for (const y of [482, 514, 546, 578, 610]) s += rivet(120 - 8 * Math.cos((y - 546) / 80) + 4, y, 3.2);
    for (const x of [190, 300]) { s += L([[x, 450], [x + 9, 500], [x + 11, 546], [x + 9, 592], [x, 642]], WT.part) + L([[x + 18, 450], [x + 27, 500], [x + 29, 546], [x + 27, 592], [x + 18, 642]], WT.part); for (const [dx, y] of [[13, 470], [19, 505], [20, 546], [19, 587]]) s += rivet(x + dx, y, 3.2); }
    for (const [y, a, b] of [[466, 150, 186], [478, 226, 280], [466, 340, 396], [626, 140, 176]]) s += L([[a, y], [b, y]], WT.fine, H);
    // a porthole and a pressure dial
    s += C(155, 520, 25, WT.bold) + C(155, 520, 17, WT.part) + L([[145, 516], [153, 508]], WT.fine, H) + L([[149, 524], [163, 510]], WT.fine, H) + [0, 90, 180, 270].map(a => k.dot(155 + 21 * Math.cos(a * Math.PI / 180), 520 + 21 * Math.sin(a * Math.PI / 180), 2, INK)).join("");
    const DX = 248, DY = 520;
    s += C(DX, DY, 25, WT.bold) + C(DX, DY, 19, WT.small);
    for (let a = 150; a <= 390; a += 40) s += L([[DX + 13 * Math.cos(a * Math.PI / 180), DY + 13 * Math.sin(a * Math.PI / 180)], [DX + 18 * Math.cos(a * Math.PI / 180), DY + 18 * Math.sin(a * Math.PI / 180)]], WT.fine, H);
    s += L([[DX, DY], [DX + 10, DY - 11]], WT.part, H) + k.dot(DX, DY, 3, INK);

    // the open end: a bolted flange, waiting for the front half
    s += R(404, 434, 430, 658, WT.edge) + L([[417, 436], [417, 656]], WT.fine, H);
    for (let y = 448; y < 650; y += 28) s += R(430, y - 6, 437, y + 6, WT.small) + L([[410, y], [423, y]], WT.small, H);
    // two open pipes
    const pipe = (y, x1, h) => R(437, y - h, x1, y + h, WT.part) + R(x1 - 10, y - h - 5, x1 + 2, y + h + 5, WT.part) + E(x1 + 2, y, 5, h, WT.part) + L([[442, y - h + 5], [x1 - 14, y - h + 5]], WT.fine, H);
    s += pipe(496, 486, 12) + pipe(590, 466, 9);

    // ---------- chassis beam, lamp and hitch ----------
    s += R(70, 642, 430, 678, WT.bold) + L([[70, 650], [430, 650]], WT.fine, H) + L([[70, 670], [430, 670]], WT.fine, H);
    for (let x = 84; x < 430; x += 27) s += rivet(x, 660, 3.5);
    s += L([[86, 678], [86, 692]], WT.part, H) + S([[74, 700], [78, 692], [94, 692], [98, 700]], WT.part, H) + S([[74, 700], [70, 722], [78, 732], [94, 732], [102, 722], [98, 700]], WT.part) + R(72, 730, 100, 737, WT.small) + L([[86, 702], [80, 716], [86, 726], [92, 716], [86, 702]], WT.fine);
    // strut and the small back wheel
    s += S([[118, 678], [150, 678], [128, 800], [102, 800]], WT.part, H);
    s += S(k.gearPts(116, 810, 40, 11), WT.bold, H) + C(116, 810, 26, WT.small) + [0, 72, 144, 216, 288].map(a => C(116 + 17 * Math.cos(a * Math.PI / 180), 810 + 17 * Math.sin(a * Math.PI / 180), 4.5, WT.small)).join("") + nut(116, 810, 9);

    // ---------- the axle running out into nothing ----------
    const WX = 282, WY = 706;
    s += R(WX, WY - 9, 640, WY + 9, WT.bold) + L([[450, WY - 3], [600, WY - 3]], WT.fine, H) + R(468, WY - 14, 482, WY + 14, WT.part);
    for (let x = 606; x <= 634; x += 7) s += L([[x, WY - 9], [x + 5, WY + 9]], WT.small, H);
    s += R(640, WY - 6, 650, WY + 6, WT.part);

    // a faint start for the front half: the hub and first arc of a second wheel, two pipes that want to go on
    s += k.dotted(k.earc(590, WY, 118, 118, 205, 335, 40), 12, 1.9);
    s += k.dotted(k.smooth([[492, 484], [524, 480], [548, 462], [554, 432]], 8), 11, 1.7) + k.dotted(k.smooth([[492, 508], [540, 504], [572, 476], [576, 432]], 8), 11, 1.7);
    s += k.dotted(k.smooth([[474, 581], [510, 576], [536, 586]], 8), 11, 1.7) + k.dotted(k.smooth([[474, 599], [508, 600], [530, 608]], 8), 11, 1.7);

    // ---------- the great wheel ----------
    s += S(k.gearPts(WX, WY, 124, 18), WT.edge, H) + C(WX, WY, 108, WT.part) + C(WX, WY, 92, WT.bold);
    for (let i = 0; i < 12; i++) { const a = (i * 30 + 15) * Math.PI / 180; s += rivet(WX + 116 * Math.cos(a), WY + 116 * Math.sin(a), 4); }
    for (let i = 0; i < 6; i++) {
      const P = (r, a) => [WX + r * Math.cos((i * 60 + a) * Math.PI / 180), WY + r * Math.sin((i * 60 + a) * Math.PI / 180)];
      s += S([P(36, -17), P(66, -5), P(93, -8), P(93, 8), P(66, 5), P(36, 17)], WT.part) + L([P(48, 0), P(82, 0)], WT.fine, H);
    }
    s += L(k.circ(WX, WY, 92, 80), WT.bold, { close: true });
    s += C(WX, WY, 40, WT.bold) + C(WX, WY, 32, WT.small) + S(k.heartPts(WX, WY, 20), WT.part) + L([[WX - 12, WY - 7], [WX - 6, WY - 11]], WT.small);
    // crank pin and rod from the wheel up to a piston
    s += S(k.ribbon([[WX + 34, WY - 46], [250, 640], [200, 604]], [7, 7, 7]), WT.part) + nut(WX + 34, WY - 46, 10);
    s += R(130, 588, 208, 620, WT.bold) + R(122, 584, 134, 624, WT.part) + R(196, 584, 210, 624, WT.part) + nut(200, 604, 9) + L([[142, 596], [188, 596]], WT.fine, H);

    // ---------- the builder, sitting on the boiler, wondering what goes next ----------
    // far arm holding a great spanner
    s += S([[306, 420], [296, 424], [276, 330], [286, 326]], WT.part, H);
    s += S([[283, 332], [264, 320], [260, 300], [269, 290], [273, 307], [284, 309], [288, 292], [300, 302], [298, 322], [288, 330]], WT.part, H);
    s += S(k.ribbon([[332, 396], [304, 400], [291, 374]], [11, 9, 8]), WT.part) + C(290, 370, 10, WT.part) + L([[283, 367], [297, 366]], WT.fine, H) + L([[283, 373], [297, 372]], WT.fine, H);
    // far leg: knee forward, shin hanging
    s += S([[352, 432], [386, 428], [408, 432], [418, 446], [416, 490], [398, 490], [396, 454], [382, 450], [354, 454]], WT.part) + S([[398, 488], [417, 488], [419, 498], [433, 503], [434, 512], [398, 512]], WT.bold) + L([[399, 507], [433, 507]], WT.fine, H);
    // body in overalls
    s += S([[320, 448], [317, 414], [326, 386], [346, 378], [364, 388], [369, 414], [366, 446], [344, 452]], WT.bold);
    s += S([[327, 448], [329, 410], [359, 410], [362, 448]], WT.part, H) + L([[330, 410], [327, 386]], WT.part, H) + L([[358, 410], [360, 388]], WT.part, H) + C(333, 415, 3, WT.small) + C(355, 415, 3, WT.small) + R(336, 424, 352, 437, WT.small);
    // near leg over the side, bent at the knee, with a boot
    s += S([[324, 434], [348, 432], [376, 446], [390, 456], [392, 470], [388, 522], [366, 522], [366, 476], [346, 468], [324, 460]], WT.bold) + L([[376, 450], [368, 462], [368, 476]], WT.fine) + L([[367, 512], [388, 512]], WT.small);
    s += S([[365, 520], [389, 520], [391, 533], [408, 539], [410, 551], [364, 551], [362, 536]], WT.bold) + L([[364, 545], [409, 545]], WT.fine, H) + L([[376, 527], [386, 531]], WT.small, H);
    // head
    s += C(349, 350, 30, WT.bold);
    s += E(322, 354, 6, 9, WT.small);
    s += S([[318, 346], [316, 326], [330, 312], [352, 309], [372, 317], [379, 333], [350, 330]], WT.bold) + S([[350, 330], [379, 333], [396, 340], [372, 342]], WT.part);
    s += L([[320, 334], [378, 334]], WT.small) + C(341, 325, 9, WT.part) + C(363, 326, 9, WT.part) + L([[337, 323], [342, 320]], WT.fine, H) + L([[359, 324], [364, 321]], WT.fine, H);
    for (const x of [356, 372]) s += E(x, 349, 4.5, 5.5, WT.small) + k.dot(x + 1.2, 350, 2.6, INK);
    s += L([[351, 341], [357, 338], [362, 341]], WT.small) + L([[369, 340], [374, 339], [378, 343]], WT.small);
    s += L([[374, 352], [383, 361], [374, 364]], WT.part) + E(365, 371, 5, 4, WT.part) + L([[323, 364], [327, 372], [333, 368], [335, 377]], WT.small);
    for (const [x, y] of [[344, 361], [350, 364], [345, 367]]) s += k.dot(x, y, 1.2, INK);
    // near arm: hand shading the eyes, peering ahead
    s += S(k.ribbon([[352, 394], [386, 404], [398, 382], [382, 340]], [12, 9.5, 8, 6]), WT.part);
    s += S([[378, 342], [372, 334], [382, 328], [398, 332], [408, 338], [396, 340], [388, 346]], WT.part) + L([[383, 334], [398, 337]], WT.fine, H);
    // the thought
    s += C(408, 300, 4, WT.small) + C(420, 282, 6, WT.small);
    s += L(k.earc(445, 240, 13, 13, 165, 405, 24).concat([[447, 257], [445, 266]]), WT.bold) + k.dot(445, 277, 3.5, INK);

    // ---------- a bird on the far end of the axle, holding a bolt ----------
    const bx = 610, by = 674;
    s += L([[bx - 5, by + 14], [bx - 7, by + 23]], WT.part, H) + L([[bx + 7, by + 14], [bx + 8, by + 23]], WT.part, H) + L([[bx - 13, by + 23], [bx - 1, by + 23]], WT.part, H) + L([[bx + 2, by + 23], [bx + 14, by + 23]], WT.part, H);
    s += S([[bx + 14, by + 4], [bx + 34, by - 4], [bx + 30, by + 4], [bx + 36, by + 9], [bx + 12, by + 12]], WT.part, H);
    s += S([[bx - 16, by - 12], [bx - 6, by - 22], [bx + 6, by - 18], [bx + 10, by - 6], [bx + 20, by + 4], [bx + 12, by + 14], [bx - 4, by + 17], [bx - 16, by + 8], [bx - 19, by - 2]], WT.part);
    s += S([[bx - 4, by - 2], [bx + 10, by - 1], [bx + 18, by + 7], [bx + 2, by + 9]], WT.small) + L([[bx + 2, by + 3], [bx + 11, by + 6]], WT.fine, H);
    s += k.dot(bx - 9, by - 12, 2.6, INK) + S([[bx - 17, by - 14], [bx - 31, by - 7], [bx - 17, by - 5]], WT.small, H) + R(bx - 36, by - 9, bx - 31, by - 1, WT.small) + R(bx - 31, by - 7, bx - 22, by - 4, WT.fine);
    s += L([[bx - 5, by - 22], [bx - 2, by - 31], [bx + 1, by - 23], [bx + 7, by - 29], [bx + 5, by - 19]], WT.small, H);

    // ---------- spare parts on the floor, to build with (or not) ----------
    s += L([[50, 892], [800, 892]], WT.fine, { c: PREV, soft: false, dash: "2 8" });
    // tool box
    s += L([[76, 946], [78, 924], [130, 924], [132, 946]], WT.bold) + R(62, 946, 148, 1000, WT.bold) + R(62, 946, 148, 960, WT.part) + R(98, 954, 112, 970, WT.small) + rivet(74, 988) + rivet(136, 988);
    // a mouse with a screwdriver, on the tool box
    s += L([[92, 942], [70, 944], [60, 932], [64, 920]], WT.part);
    s += S([[92, 946], [88, 926], [98, 914], [112, 916], [120, 930], [118, 946]], WT.part) + C(100, 904, 8, WT.small) + S([[100, 918], [102, 906], [114, 901], [126, 908], [138, 916], [122, 922], [108, 924]], WT.part) + C(114, 902, 8, WT.small) + k.dot(117, 910, 2, INK) + C(138, 916, 2.5, WT.small);
    s += L([[118, 934], [148, 918]], WT.bold, H) + S([[146, 920], [158, 911], [162, 916], [151, 924]], WT.small, H) + C(122, 932, 4, WT.small);
    // a spring
    const sp = []; for (let i = 0; i <= 150; i++) { const t = i / 150 * 6 * 2 * Math.PI; sp.push([194 + i * 0.5 - 13 * Math.sin(t) * 0.55, 970 - 22 * Math.cos(t)]); }
    s += L(sp, WT.part);
    // a propeller
    s += S([[338, 958], [318, 932], [322, 918], [336, 920], [346, 952]], WT.part) + S([[350, 966], [376, 978], [384, 992], [370, 998], [346, 972]], WT.part) + S([[336, 966], [314, 986], [300, 982], [304, 968], [334, 956]], WT.part) + C(343, 961, 11, WT.bold) + C(343, 961, 4, WT.small);
    // a horn
    s += S([[428, 976], [432, 962], [458, 956], [484, 944], [500, 926], [508, 962], [502, 998], [484, 980], [458, 970], [440, 972]], WT.part) + E(503, 962, 9, 36, WT.part) + E(503, 962, 4, 24, WT.fine) + C(424, 969, 10, WT.part) + R(456, 955, 463, 971, WT.small);
    // a gear and two nuts
    s += S(k.gearPts(567, 966, 28, 9), WT.part, H) + C(567, 966, 10, WT.small) + nut(618, 990, 13) + nut(636, 950, 9);
    // a little sail-flag
    s += L([[668, 1006], [668, 910]], WT.bold, H) + C(668, 908, 4, WT.small) + S([[670, 916], [692, 912], [712, 922], [736, 916], [726, 934], [738, 952], [712, 956], [692, 946], [670, 950]], WT.part) + S(k.gearPts(697, 932, 9, 8), WT.small, H);
    // a wheel with no tyre yet
    s += C(768, 976, 29, WT.part) + C(768, 976, 22, WT.small) + [0, 45, 90, 135].map(a => { const c = 22 * Math.cos(a * Math.PI / 180), d = 22 * Math.sin(a * Math.PI / 180); return L([[768 - c, 976 - d], [768 + c, 976 + d]], WT.small, H); }).join("") + C(768, 976, 6, WT.small);
    return s;
  }
};
