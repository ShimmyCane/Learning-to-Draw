/* Finished: Who Works the Armour? A walking suit cut open. One lookout has arrived; the child draws the rest of the crew,
   what is in the empty rooms, and who is coming to visit outside. */
module.exports = {
  rc: { cat: "K", type: 92, level: 2, title: "Who Works the Armour?", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const { WT, INK, PREV } = k;
    let s = "";
    const S = (p, w = WT.part, o = {}) => k.solid(p, Object.assign({ w }, o));
    const L = (p, w = WT.part, o = {}) => k.line(p, Object.assign({ w }, o));
    const H = { soft: false };
    const F = (p, o = {}) => L(p, WT.fine, o);
    const C = (x, y, r, w = WT.part) => S(k.circ(x, y, r), w);
    const R = (x, y, X, Y, w = WT.part) => S([[x, y], [X, y], [X, Y], [x, Y]], w, H);
    // the lead dots: small and light
    const dots = p => k.sample(p, 6.5).map(q => k.dot(q[0], q[1], 1.05, PREV)).join("");
    const rivet = (x, y, r = 3.4) => L(k.circ(x, y, r), WT.small, { close: true, fill: "#fff" });
    const gear = (x, y, r, n, w = WT.part) => S(k.gearPts(x, y, r, n), w, H) + C(x, y, r * 0.62, WT.small) + C(x, y, r * 0.2, WT.small);
    // the cut edge of the metal: diagonal hatching across a shape (the room is then laid on top)
    const hatch = (poly, gap = 11) => {
      let o = ""; const q = poly.map(([x, y]) => [x + y, y]), us = q.map(p => p[0]);
      for (let u = Math.min(...us) + gap; u < Math.max(...us); u += gap) {
        const ys = [];
        for (let i = 0; i < q.length; i++) { const [a, ya] = q[i], [b, yb] = q[(i + 1) % q.length]; if ((a <= u && b > u) || (b <= u && a > u)) ys.push(ya + (yb - ya) * (u - a) / (b - a)); }
        ys.sort((a, b) => a - b);
        for (let i = 0; i + 1 < ys.length; i += 2) o += F([[u - ys[i], ys[i]], [u - ys[i + 1], ys[i + 1]]], H);
      }
      return o;
    };
    const shell = (outer, inner, o = {}) => S(outer, WT.edge, o) + hatch(outer) + L(outer, WT.edge, Object.assign({ close: true }, o)) + S(inner, WT.bold, o);
    const planks = (x, X, y) => { let o = R(x, y, X, y + 10, WT.part); for (let a = x + 30; a < X - 8; a += 34) o += F([[a, y], [a, y + 10]], H) + k.dot(a - 6, y + 5, 1.3, INK); return o; };
    const ladder = (x, y, Y, w = 24) => { let o = L([[x, y], [x, Y]], WT.part, H) + L([[x + w, y], [x + w, Y]], WT.part, H); for (let a = y + 9; a < Y; a += 17) o += L([[x, a], [x + w, a]], WT.small, H); return o; };
    const rope = p => { const q = k.smooth(p, 14); let o = L(q, WT.small); for (let i = 4; i < q.length - 2; i += 4) o += F([[q[i][0] - 3, q[i][1] - 2], [q[i][0] + 3, q[i][1] + 2]]); return o; };

    // ---------- the sky and the small world far below ----------
    const cloud = (x, y, q) => L([].concat(k.earc(x - 24 * q, y, 17 * q, 14 * q, 90, 260), k.earc(x - 4 * q, y - 13 * q, 19 * q, 18 * q, 190, 325), k.earc(x + 23 * q, y - 6 * q, 19 * q, 15 * q, 245, 440), [[x - 24 * q, y + 14 * q]]), WT.fine, { c: PREV });
    s += cloud(250, 340, 0.7);
    for (const [x, y] of [[270, 222], [298, 240], [256, 258]]) s += F([[x - 10, y - 4], [x - 4, y - 8], [x, y], [x + 4, y - 8], [x + 10, y - 4]]);
    s += L([[50, 896], [110, 876], [180, 892], [260, 930]], WT.fine, { c: PREV }) + L([[590, 920], [650, 884], [720, 872], [800, 892]], WT.fine, { c: PREV });
    s += L([[50, 998], [800, 998]], WT.bold, H);
    const house = (x, w, h, door = 1) => R(x, 998 - h, x + w, 998, WT.small) + S([[x - 4, 998 - h], [x + w / 2, 998 - h - w * 0.6], [x + w + 4, 998 - h]], WT.small, H) + (door ? R(x + w * 0.38, 998 - h * 0.55, x + w * 0.64, 998, WT.fine) : "");
    const tree = (x, h) => L([[x, 998], [x, 998 - h]], WT.small, H) + C(x, 998 - h - 9, 11, WT.small) + F(k.earc(x - 3, 998 - h - 9, 5, 5, 150, 270));
    s += house(62, 28, 24) + house(100, 22, 36) + R(134, 944, 154, 998, WT.small) + F([[134, 944], [134, 936], [139, 936], [139, 944], [149, 944], [149, 936], [154, 936], [154, 944]], H) + R(141, 956, 147, 968, WT.fine) + house(164, 26, 20) + tree(207, 14);
    // windmill
    s += S([[736, 998], [744, 930], [766, 930], [774, 998]], WT.small, H) + S([[740, 930], [755, 912], [770, 930]], WT.small, H) + R(749, 974, 761, 998, WT.fine);
    for (let a = 20; a < 360; a += 90) { const c = Math.cos(k.deg(a)), n = Math.sin(k.deg(a)), at = (d, q) => [755 + c * d - n * q, 934 + n * d + c * q]; s += S([at(8, 0), at(44, 0), at(44, 11), at(14, 11)], WT.small, H) + F([at(24, 0), at(24, 11)], H) + F([at(34, 0), at(34, 11)], H); }
    s += C(755, 934, 5, WT.small);

    // ---------- the raised arm, with its flag ----------
    s += L([[718, 340], [718, 204]], WT.bold, H) + C(718, 201, 6);
    s += S([[718, 212], [752, 206], [798, 214], [784, 236], [798, 262], [756, 256], [718, 266]], WT.bold);
    s += L(k.gearPts(748, 237, 15, 10), WT.part, { close: true, soft: false }) + L(k.heartPts(748, 238, 9), WT.small, { close: true });
    // upper arm and forearm
    s += shell([[586, 402], [660, 420], [704, 434], [696, 492], [650, 486], [590, 476]], [[600, 424], [656, 435], [684, 444], [680, 474], [652, 468], [600, 460]]);
    s += shell([[674, 450], [660, 440], [686, 356], [744, 360], [724, 470], [704, 486]], [[688, 440], [678, 432], [697, 372], [728, 374], [712, 460], [700, 468]]);
    s += rope([[598, 440], [660, 450], [696, 452], [702, 420], [712, 378]]);
    // elbow cop
    s += C(694, 470, 27, WT.edge) + gear(694, 470, 15, 9, WT.small);
    // fist round the flagpole
    s += S([[680, 362], [752, 366], [748, 348], [684, 344]], WT.bold);
    s += S([[692, 346], [686, 310], [694, 298], [736, 298], [748, 312], [744, 348]], WT.edge);
    for (let i = 0; i < 4; i++) { const y = 300 + i * 12; s += S([[726, y], [700, y], [694, y + 6], [700, y + 12], [726, y + 12], [732, y + 6]], WT.part) + F([[708, y + 2], [708, y + 10]], H); }
    s += S([[738, 342], [746, 318], [732, 304], [722, 310], [732, 320], [728, 340]], WT.part);

    // ---------- the hanging arm and its glove room ----------
    s += shell([[268, 420], [212, 452], [158, 530], [204, 570], [252, 498], [292, 474]], [[262, 442], [222, 466], [176, 532], [198, 550], [240, 488], [278, 460]]);
    s += shell([[158, 534], [204, 566], [186, 642], [118, 634]], [[167, 552], [190, 568], [174, 624], [136, 620]]);
    s += rope([[268, 444], [228, 470], [186, 540], [160, 606], [148, 656]]);
    s += C(180, 548, 27, WT.edge) + gear(180, 548, 15, 9, WT.small);
    // the hand: palm cut open, fingers on strings
    for (let i = 0; i < 4; i++) {
      const x = 92 + i * 28, y = 716 + (i === 1 || i === 2 ? 8 : 0);
      s += S([[x, y], [x + 26, y], [x + 25, y + 26], [x + 3, y + 26]], WT.bold) + S([[x + 3, y + 26], [x + 25, y + 26], [x + 23, y + 46], [x + 14, y + 56], [x + 5, y + 46]], WT.bold) + rivet(x + 14, y + 26);
    }
    s += S([[198, 660], [222, 678], [230, 704], [222, 724], [208, 716], [210, 698], [194, 688]], WT.bold) + rivet(210, 690);
    s += shell([[112, 632], [194, 640], [206, 668], [200, 722], [92, 718], [90, 668]], [[118, 648], [184, 654], [192, 672], [188, 708], [104, 704], [102, 672]]);
    // the finger levers, nobody at them
    s += L([[108, 697], [184, 701]], WT.small, H);
    for (const [x, t] of [[118, -7], [138, 5], [158, -3], [176, 8]]) s += L([[x, 698], [x + t, 672]], WT.part, H) + C(x + t, 670, 4.5, WT.small) + F([[x, 700], [x, 718]], H);
    s += R(108, 628, 196, 644, WT.bold) + rivet(118, 636) + rivet(186, 636);

    // ---------- legs ----------
    for (const d of [-1, 1]) {
      const X = x => 425 + d * x, P = p => p.map(([x, y]) => [X(x), y]);
      s += shell(P([[16, 726], [132, 726], [138, 824], [126, 850], [140, 946], [30, 946], [38, 850], [24, 824]]), P([[30, 746], [118, 746], [122, 822], [112, 848], [124, 932], [46, 932], [54, 848], [40, 822]]));
    }
    // left leg: a treadwheel, empty
    s += C(342, 884, 43, WT.bold) + C(342, 884, 35, WT.small);
    for (let a = 0; a < 360; a += 20) s += F([[342 + 35 * Math.cos(k.deg(a)), 884 + 35 * Math.sin(k.deg(a))], [342 + 43 * Math.cos(k.deg(a)), 884 + 43 * Math.sin(k.deg(a))]], H);
    s += L([[310, 932], [342, 884], [374, 932]], WT.part, H) + C(342, 884, 6);
    s += L([[303, 776], [318, 802], [342, 812], [366, 802], [382, 776]], WT.bold) + L([[304, 776], [320, 790], [342, 796], [364, 790], [381, 776]], WT.part);
    for (const x of [322, 342, 362]) s += F([[x, 792], [x, 809]], H);
    s += L([[303, 776], [303, 764]], WT.small, H) + L([[382, 776], [382, 764]], WT.small, H);
    // right leg: the way up, and the teapot shelf
    s += ladder(478, 746, 932);
    s += L([[512, 800], [544, 800]], WT.bold, H) + F([[520, 801], [516, 814], [512, 814]], H);
    s += S([[520, 798], [518, 786], [524, 780], [536, 780], [541, 786], [539, 798]], WT.small) + L([[540, 788], [546, 786], [546, 780]], WT.small) + L([[519, 786], [513, 786], [515, 794], [519, 794]], WT.fine) + C(530, 777, 2.5, WT.fine);
    s += F([[528, 770], [524, 764], [530, 758], [527, 752]]);
    s += L([[506, 872], [548, 872]], WT.bold, H) + L([[510, 872], [510, 932]], WT.part, H) + S([[510, 872], [512, 862], [524, 860], [528, 872]], WT.small);
    // knee cops and boots
    for (const d of [-1, 1]) {
      const X = x => 425 + d * x, P = p => p.map(([x, y]) => [X(x), y]);
      s += C(X(136), 836, 21, WT.edge) + gear(X(136), 836, 11, 8, WT.small);
      s += S(P([[26, 936], [142, 936], [148, 958], [188, 968], [202, 984], [202, 998], [26, 998]]), WT.edge);
      s += L(P([[28, 950], [146, 952]]), WT.part, H) + L(P([[148, 960], [150, 997]]), WT.part) + F(P([[172, 966], [176, 997]]));
      for (const x of [42, 70, 98, 126]) s += rivet(X(x), 943);
    }
    s += S([[266, 996], [266, 976], [278, 962], [306, 958], [334, 962], [346, 976], [346, 996]], WT.bold) + L([[268, 988], [344, 988]], WT.small, H);
    // the little door in the boot, a plank up to it, and someone arriving for work
    s += S([[512, 996], [512, 972], [517, 963], [526, 960], [535, 963], [540, 972], [540, 996]], WT.bold) + F([[521, 964], [521, 994]], H) + F([[531, 964], [531, 994]], H) + k.dot(535, 979, 2.2, INK);
    // ---------- the body: two rooms ----------
    s += shell([[318, 392], [532, 392], [592, 424], [600, 480], [568, 560], [574, 640], [590, 700], [260, 700], [276, 640], [282, 560], [250, 480], [258, 424]],
               [[316, 414], [534, 414], [570, 438], [576, 480], [546, 556], [552, 642], [562, 684], [288, 684], [298, 642], [304, 556], [274, 480], [280, 438]]);
    // upper room: the capstan that pulls the arms
    s += planks(304, 546, 550);
    s += rope([[282, 446], [320, 476], [392, 508]]) + rope([[570, 446], [526, 476], [458, 508]]);
    s += R(398, 496, 452, 540, WT.bold) + L([[406, 496], [406, 540]], WT.small, H) + L([[444, 496], [444, 540]], WT.small, H);
    for (let y = 502; y < 540; y += 8) s += F([[398, y + 3], [452, y - 3]], H);
    s += R(390, 484, 460, 496) + R(388, 540, 462, 550);
    for (const x of [-48, -28, 28, 48]) s += L([[425, 490], [425 + x, 490 + (Math.abs(x) > 40 ? -12 : -26)]], WT.bold, H) + C(425 + x, 490 + (Math.abs(x) > 40 ? -12 : -26), 5.5);
    // two stools for the pushers, a lamp
    for (const x of [334, 494]) s += R(x, 522, x + 30, 529) + L([[x + 5, 529], [x + 2, 550]], WT.part, H) + L([[x + 25, 529], [x + 28, 550]], WT.part, H);
    s += F([[502, 414], [502, 434]], H) + S([[492, 434], [512, 434], [518, 448], [486, 448]], WT.small, H) + F([[494, 454], [490, 462]]) + F([[502, 456], [502, 466]]) + F([[510, 454], [514, 462]]);
    // lower room: the heart gear, a chain and the pedals
    s += planks(292, 558, 672);
    s += gear(506, 596, 30, 12, WT.bold) + C(506, 596, 20, WT.part) + S(k.heartPts(506, 598, 13), WT.part) + k.dot(506, 596, 3, INK);
    s += gear(533, 642, 16, 8);
    s += dots(k.gearPts(454, 634, 24, 10).concat([k.gearPts(454, 634, 24, 10)[0]])) + k.dot(454, 634, 2.4, PREV) + dots(k.gearPts(414, 616, 15, 8).concat([k.gearPts(414, 616, 15, 8)[0]])) + k.dot(414, 616, 2.4, PREV);
    s += L([[298, 610], [350, 610]], WT.part, H) + F([[306, 610], [312, 620]], H) + F([[344, 610], [338, 620]], H) + S([[312, 610], [312, 596], [324, 596], [324, 610]], WT.small, H) + L([[324, 599], [329, 601], [324, 606]], WT.small);   // a shelf with one mug
    // belt
    s += S([[258, 700], [592, 700], [584, 730], [266, 730]], WT.edge, H);
    for (const x of [282, 312, 342, 508, 538, 568]) s += rivet(x, 715, 5);
    s += S(k.gearPts(425, 715, 27, 12), WT.bold, H) + S(k.heartPts(425, 716, 16), WT.part);

    // two of the crew begun: one clean mouse outline each, sitting, facing right (seat at x,y)
    const dash = p => dots(k.smooth(p, 6));
    const ghost = (x, y, q, begun) => { const P = p => p.map(([u, v]) => [x + u * q, y + v * q]);
      const body = [[-6, -30], [-15, -18], [-12, 0], [12, 0], [13, -16], [6, -29]];
      const head = [[-10, -40], [-3, -49], [8, -49], [18, -42], [29, -35], [18, -29], [3, -27], [-7, -31], [-10, -40]];
      const line = p => begun ? L(k.smooth(P(p), 8), WT.part) : dash(P(p));
      let o = line(head) + line(k.circ(-10, -53, 9)) + line(k.circ(7, -57, 8));
      o += dash(P(body)) + dash(P([[6, -21], [17, -15], [29, -23]])) + dash(P([[-13, -5], [-27, -2], [-29, -17]]));
      return o + k.dot(x + 9 * q, y - 40 * q, 2.6, begun ? INK : PREV); };
    s += ghost(332, 521, 1, true) + ghost(338, 912, 0.95);

    // ---------- the shoulders, with their pulleys ----------
    for (const x of [270, 580]) {
      s += shell(k.earc(x, 432, 56, 52, -90, 270, 40), k.earc(x, 436, 40, 37, -90, 270, 40));
      s += C(x, 436, 27, WT.part) + C(x, 436, 21, WT.small);
      for (let a = 30; a < 390; a += 60) s += L([[x, 436], [x + 21 * Math.cos(k.deg(a)), 436 + 21 * Math.sin(k.deg(a))]], WT.small, H);
      s += C(x, 436, 5);
      for (let a = 200; a <= 340; a += 35) s += rivet(x + 48 * Math.cos(k.deg(a)), 432 + 44 * Math.sin(k.deg(a)), 3);
    }
    s += rope([[252, 452], [262, 462], [282, 462]]) + rope([[598, 452], [588, 462], [570, 446]]);

    // ---------- the helm: the lookout's room ----------
    // a feather plume sweeping back from the crown
    s += S([[428, 226], [424, 208], [434, 194], [456, 192], [486, 195], [512, 206], [532, 230], [540, 258], [530, 250], [528, 266], [518, 244], [512, 254], [504, 232], [494, 240], [484, 220], [470, 232], [460, 216], [446, 228], [442, 214], [428, 226]], WT.bold);
    s += F([[432, 214], [448, 200], [474, 200], [500, 214], [520, 234], [530, 250]]);
    for (const [x, y] of [[450, 201], [470, 201], [490, 209], [506, 220], [518, 232]]) s += F([[x, y], [x - 6, y + 13]], H) + F([[x, y], [x + 11, y - 6]], H);
    s += shell([[336, 394], [328, 330], [336, 276], [364, 240], [425, 222], [486, 240], [514, 276], [522, 330], [514, 394]],
               [[352, 380], [346, 330], [352, 284], [376, 255], [425, 240], [474, 255], [498, 284], [504, 330], [498, 380]]);
    s += R(326, 386, 524, 402, WT.bold); for (let x = 340; x < 520; x += 24) s += rivet(x, 394, 3);
    s += planks(350, 500, 368);
    // visor slot and the spyglass poking out
    s += R(492, 300, 522, 334, WT.part);
    s += S([[446, 307], [486, 305], [486, 325], [446, 323]], WT.part, H) + S([[486, 302], [528, 300], [528, 330], [486, 328]], WT.part, H) + S([[528, 297], [556, 296], [556, 334], [528, 333]], WT.bold, H) + F([[536, 303], [549, 303]], H);
    // the lookout: a mouse on a box
    s += R(378, 346, 420, 368) + F([[378, 346], [420, 368]], H) + F([[420, 346], [378, 368]], H);
    s += L([[384, 340], [366, 344], [360, 334], [366, 322]], WT.part);
    s += S([[382, 346], [380, 326], [390, 312], [408, 312], [416, 328], [414, 346]], WT.part);
    s += C(390, 279, 11) + C(390, 279, 5.5, WT.fine);
    s += S([[386, 300], [390, 288], [404, 283], [418, 290], [432, 304], [446, 312], [432, 320], [416, 320], [400, 320], [388, 313]], WT.part);
    s += C(408, 276, 10) + C(408, 276, 5, WT.fine);
    s += k.dot(426, 303, 3, INK) + k.dot(446, 312, 3, INK) + F([[436, 315], [444, 330]]) + F([[432, 316], [432, 332]]);
    s += S(k.ribbon([[404, 326], [424, 334], [448, 320]], [6, 5, 4]), WT.small) + C(451, 320, 5, WT.small);
    s += R(380, 346, 398, 351, WT.small) + R(402, 346, 418, 351, WT.small);
    // a chart pinned to the wall
    s += R(360, 292, 376, 318, WT.fine) + F([[363, 312], [367, 304], [372, 308], [373, 298]]) + k.dot(368, 295, 1.5, INK);
    // the new worker outside, with a spanner, a step clear of the boot
    let j = "";
    j += L([[628, 994], [644, 992], [650, 980], [646, 972]], WT.part);
    j += S([[596, 996], [596, 978], [604, 964], [618, 962], [628, 974], [630, 996]], WT.part);
    j += C(618, 938, 9) + C(618, 938, 4, WT.fine) + C(597, 940, 9) + C(597, 940, 4, WT.fine);
    j += S([[622, 946], [612, 940], [600, 946], [590, 956], [576, 964], [590, 969], [606, 970], [620, 964]], WT.part);
    j += k.dot(597, 953, 2.6, INK) + k.dot(577, 964, 2.6, INK) + F([[586, 966], [574, 976]]) + F([[590, 968], [586, 978]]);
    j += L([[612, 978], [592, 986]], WT.part) + L([[592, 986], [572, 976]], WT.bold, H) + L(k.earc(567, 973, 7, 7, 60, 340), WT.part) + C(592, 986, 4.5, WT.small);
    j += S([[600, 996], [598, 990], [610, 990], [612, 996]], WT.small) + S([[616, 996], [616, 990], [628, 991], [629, 996]], WT.small);
    s += '<g transform="translate(186 199) scale(0.8)">' + j + '</g>';
    // ---------- visitors outside, half begun ----------
    // a balloon: one side drawn, the other in dots, nobody in the basket
    s += L([[140, 224], [108, 228], [80, 250], [72, 282], [82, 316], [106, 346], [128, 362]], WT.bold) + L([[140, 224], [118, 254], [112, 292], [120, 332], [134, 362]], WT.small);
    s += dots(k.smooth([[140, 224], [172, 228], [200, 250], [208, 282], [198, 316], [174, 346], [152, 362]], 8)) + L([[128, 362], [152, 362]], WT.part, H);
    s += L([[128, 362], [122, 388]], WT.small, H) + L([[152, 362], [158, 388]], WT.small, H) + S([[116, 388], [164, 388], [158, 416], [122, 416]], WT.bold, H) + F([[119, 398], [161, 398]], H);
    // a painter's plank hung from the elbow, waiting for a painter
    s += rope([[682, 494], [650, 570], [640, 646]]) + rope([[708, 494], [756, 570], [772, 646]]) + S([[622, 646], [790, 646], [790, 657], [622, 657]], WT.bold, H);
    s += S([[748, 646], [746, 624], [772, 624], [770, 646]], WT.part, H) + L(k.earc(759, 624, 13, 11, 180, 360), WT.small);
    s += ghost(680, 645, 1.15);
    // a tool board: two tools hung up, two pegs still empty
    s += R(648, 716, 794, 830, WT.bold) + F([[664, 716], [690, 690]], H) + F([[778, 716], [752, 690]], H);
    for (const [x, y] of [[672, 734], [708, 734], [744, 734], [774, 734]]) s += C(x, y, 3, WT.small);
    s += L(k.earc(672, 746, 8, 9, -50, 230), WT.part) + L([[672, 755], [672, 804]], WT.bold, H) + L(k.earc(672, 811, 7, 7, 130, 410), WT.part);
    s += S([[696, 740], [722, 740], [722, 754], [696, 754]], WT.part, H) + S([[705, 754], [713, 754], [713, 806], [705, 806]], WT.small, H);
    s += dots([[744, 738], [744, 808]]) + dots(k.circ(774, 756, 13, 20).concat([[787, 756]]));
    // a basket let down from the hand
    s += rope([[106, 772], [96, 800], [100, 830]]) + L([[76, 858], [100, 830], [128, 858]], WT.part) + S([[70, 858], [134, 858], [126, 890], [78, 890]], WT.bold, H) + F([[74, 869], [130, 869]], H) + F([[76, 880], [128, 880]], H);
    s += dots(k.smooth([[86, 856], [84, 840], [94, 830]], 6)) + dots(k.smooth([[112, 830], [122, 840], [118, 856]], 6));
    // a kite somebody is flying, and its tail still to tie
    s += '<g transform="translate(0 -108)">';
    s += S([[92, 548], [120, 584], [92, 634], [64, 584]], WT.bold, H) + L([[92, 548], [92, 634]], WT.small, H) + L([[64, 584], [120, 584]], WT.small, H) + L([[92, 634], [88, 666], [102, 690]], WT.small) + S([[81, 660], [89, 665], [82, 673]], WT.small, H) + S([[97, 660], [89, 665], [96, 673]], WT.small, H);
    s += dots(k.smooth([[102, 690], [118, 714], [108, 736]], 8));
    s += '</g>';
    for (const x of [665, 780]) s += F([[x, 1010], [x + 4, 1002], [x + 7, 1009], [x + 12, 1001], [x + 15, 1010]], H);
    return s;
  }
};
