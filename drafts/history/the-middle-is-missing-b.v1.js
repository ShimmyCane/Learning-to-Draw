// Knight In, Goat Up. A knight starts the machine, a goat is flung at a cabbage; the child builds everything between.
module.exports = {
  rc: { cat: "K", type: 96, level: 2, title: "Knight In, Goat Up", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const { WT, PREV } = k;
    let s = "";
    const S = (p, w = WT.part, o = {}) => k.solid(p, Object.assign({ w }, o));
    const L = (p, w = WT.small, o = {}) => k.line(p, Object.assign({ w }, o));
    const F = p => L(p, WT.fine);
    const hard = { soft: false };
    const H = (p, w = WT.part) => S(p, w, hard);
    const C = (x, y, r, w = WT.part, o) => S(k.circ(x, y, r), w, o);
    const E = (x, y, rx, ry, w = WT.part, o) => S(k.earc(x, y, rx, ry, -90, 270), w, o);
    const A = (x, y, rx, ry, a, b, w = WT.small, o) => L(k.earc(x, y, rx, ry, a, b), w, o);
    const dash = { c: PREV, w: WT.part, dash: "9 8" };
    const cog = (x, y, r, n, turn = 0) => {
      const t = k.deg(turn);
      let o = H(k.gearPts(0, 0, r, n).map(q => [x + q[0] * Math.cos(t) - q[1] * Math.sin(t), y + q[0] * Math.sin(t) + q[1] * Math.cos(t)]), WT.edge) + C(x, y, r * 0.72, WT.small);
      for (let i = 0; i < 5; i++) { const a = k.deg(i * 72 + turn); o += C(x + r * 0.45 * Math.cos(a), y + r * 0.45 * Math.sin(a), r * 0.15, WT.small); }
      return o + C(x, y, r * 0.2, WT.part) + k.dot(x, y, r * 0.08, k.INK);
    };

    // ---------- faint clouds, and nail holes waiting for your own cogs and shelves ----------
    const cloud = (x, y, z) => k.line([].concat(k.earc(x, y, 24 * z, 15 * z, 180, 300), k.earc(x + 28 * z, y - 9 * z, 26 * z, 20 * z, 210, 330), k.earc(x + 56 * z, y, 22 * z, 14 * z, 250, 360), [[x - 24 * z, y]]), { w: WT.fine, c: PREV });
    s += cloud(378, 248, 1.1) + cloud(560, 300, 0.7);
    for (const [x, y] of [[110, 590], [240, 660], [130, 750], [370, 590], [500, 640], [330, 740], [440, 780], [260, 530]]) s += k.line(k.circ(x, y, 4), { w: WT.fine, c: PREV });

    // ---------- the knight's ledge ----------
    s += H([[50, 410], [272, 410], [272, 468], [50, 468]], WT.edge);
    s += F([[50, 439], [272, 439]]);
    for (const x of [96, 156, 216]) s += F([[x, 410], [x, 439]]);
    for (const x of [70, 126, 186, 246]) s += F([[x, 439], [x, 468]]);
    s += H([[50, 398], [282, 398], [282, 412], [50, 412]], WT.bold);
    s += H([[78, 468], [150, 468], [78, 534]], WT.bold) + L([[90, 480], [122, 480], [90, 510], [90, 480]], WT.small, hard);
    // the ramp, braced back to the wall
    s += L([[272, 462], [372, 446]], WT.bold) + C(272, 462, 4);
    s += H([[280, 398], [470, 486], [463, 502], [272, 412]], WT.edge);
    s += F([[300, 412], [340, 430], [372, 444]]) + F([[388, 456], [430, 476], [455, 486]]) + A(382, 450, 7, 3, 0, 360, WT.fine);
    [[286, 406], [456, 489]].forEach(p => { s += k.dot(p[0], p[1], 2.5, k.INK); });

    // ---------- the knight, putting his back into it ----------
    // far leg
    s += S(k.ribbon([[140, 348], [112, 362], [96, 390]], [15, 12, 9]), WT.bold);
    s += S([[88, 380], [104, 386], [108, 397], [84, 398], [76, 394], [82, 386]], WT.bold);
    // plume
    s += S([[152, 250], [132, 224], [104, 214], [74, 224], [56, 250], [74, 242], [68, 266], [90, 250], [92, 270], [112, 250], [128, 262], [146, 264]], WT.bold);
    s += F([[146, 252], [120, 232], [88, 230], [68, 244]]) + F([[138, 258], [112, 240], [86, 256]]);
    // near leg: thigh, knee cop, greave, pointed shoe
    s += S(k.ribbon([[154, 346], [186, 350], [194, 362]], [17, 15, 13]), WT.edge);
    s += S(k.ribbon([[194, 362], [184, 380], [182, 392]], [13, 10, 9]), WT.edge);
    s += S([[186, 352], [200, 352], [206, 364], [196, 374], [184, 364]], WT.part);
    s += S([[174, 384], [192, 385], [204, 390], [222, 396], [212, 398], [172, 398], [170, 390]], WT.bold);
    // skirt of plates
    s += S([[128, 326], [176, 320], [188, 348], [172, 356], [160, 346], [148, 360], [134, 352], [122, 354]], WT.edge);
    s += F([[140, 328], [142, 352]]) + F([[162, 324], [170, 350]]);
    // breastplate, leaning in
    s += S([[126, 326], [126, 300], [138, 280], [160, 270], [184, 274], [194, 292], [190, 310], [178, 322], [152, 330]], WT.edge);
    s += L([[127, 316], [152, 320], [180, 312]], WT.part) + S(k.heartPts(166, 297, 10), WT.small);
    [[134, 309], [184, 300], [140, 290]].forEach(p => { s += k.dot(p[0], p[1], 2, k.INK); });
    // helmet: a rounded great helm, visor up, two worried eyes
    s += S([[146, 270], [142, 248], [150, 230], [168, 222], [188, 226], [200, 240], [204, 258], [198, 276], [182, 282], [160, 280]], WT.edge);
    s += S([[164, 240], [186, 240], [202, 248], [202, 262], [184, 266], [166, 264], [161, 252]], WT.part);
    for (const x of [176, 192]) s += C(x, 252, 6, WT.small) + k.dot(x + 2, 253, 3, k.INK);
    s += L([[168, 242], [181, 245]], WT.part) + L([[188, 245], [198, 243]], WT.part);
    s += L([[145, 247], [160, 238], [188, 235], [202, 244]], WT.part) + C(152, 252, 4, WT.small);
    for (const x of [176, 184, 192]) s += F([[x, 270], [x, 278]]);
    // the cog he pushes
    s += cog(292, 368, 30, 11, 12);
    // both arms straight at the cog: he is really pushing
    s += S(k.ribbon([[178, 296], [214, 320], [256, 340]], [9, 8, 7]), WT.part);
    s += S([[252, 332], [264, 336], [268, 348], [256, 350], [248, 342]], WT.part);
    s += S(k.ribbon([[160, 300], [188, 332], [216, 348], [242, 358]], [12, 10, 9, 8]), WT.edge);
    s += S([[182, 322], [196, 322], [200, 336], [188, 344], [180, 334]], WT.part) + k.dot(190, 333, 2, k.INK);
    s += S([[236, 347], [250, 348], [262, 354], [268, 366], [260, 374], [246, 372], [234, 366]], WT.bold) + F([[250, 357], [266, 362]]) + F([[248, 365], [262, 370]]) + L([[240, 346], [234, 368]], WT.part);
    // shoulder plate
    s += S([[144, 302], [146, 286], [158, 278], [174, 282], [180, 296], [170, 294], [158, 296]], WT.edge) + L([[146, 295], [160, 288], [176, 291]], WT.part) + k.dot(154, 284, 2, k.INK) + k.dot(167, 284, 2, k.INK);
    // effort and roll
    s += S([[216, 228], [221, 237], [222, 243], [218, 247], [213, 244], [212, 238]], WT.small) + L([[214, 260], [228, 252]], WT.small);
    s += A(292, 368, 46, 46, 248, 330, WT.part) + A(292, 368, 56, 56, 262, 318, WT.small);

    // ---------- where it might go first: a bucket on a rope, only begun ----------
    s += k.dotted(k.smooth([[478, 494], [494, 502], [503, 522], [504, 548]]), 15, 2);
    s += k.line([[475, 562], [533, 562], [524, 620], [484, 620], [475, 562]], Object.assign({ soft: false }, dash)) + k.line(k.earc(504, 562, 29, 30, 180, 360), dash);

    // ---------- the prize: one cabbage, very high up ----------
    s += H([[662, 340], [798, 340], [798, 354], [662, 354]], WT.bold) + H([[794, 354], [794, 416], [736, 354]], WT.bold) + F([[674, 347], [716, 347]]) + F([[736, 348], [780, 348]]);
    const leaf = d => { const M = p => p.map(q => [734 + d * q[0], q[1]]);
      return S(M([[2, 340], [20, 339], [36, 334], [50, 322], [46, 314], [58, 306], [51, 297], [57, 286], [47, 283], [48, 272], [36, 276], [30, 288], [28, 306], [18, 322]]), WT.bold) + F(M([[8, 338], [28, 324], [42, 304], [46, 290]])) + F(M([[29, 323], [45, 318]])) + F(M([[39, 309], [38, 296]])); };
    s += C(734, 300, 39, WT.edge);
    s += L([[704, 322], [700, 296], [712, 274], [734, 266], [752, 272], [762, 286]], WT.part) + L([[764, 318], [762, 298], [748, 282], [730, 280], [716, 290], [714, 304]], WT.part) + L([[718, 326], [724, 304], [738, 296], [750, 302], [750, 314]], WT.part);
    s += F([[706, 296], [712, 290]]) + F([[738, 268], [736, 279]]) + F([[752, 290], [760, 284]]);
    s += leaf(-1) + leaf(1) + S([[708, 340], [710, 328], [722, 322], [734, 330], [746, 320], [758, 328], [762, 340]], WT.part);
    // shine
    for (const [x, y] of [[688, 248], [782, 252]]) s += H(k.starPts(x, y, 9, 3, 4), WT.small);

    // ---------- ground ----------
    s += L([[50, 985], [800, 985]], WT.bold, hard);
    for (const x of [54, 342, 372, 470, 500, 640, 676, 772]) s += F([[x, 985], [x + 4, 974], [x + 8, 985], [x + 13, 970], [x + 17, 985], [x + 22, 977], [x + 25, 985]]);
    for (const [x, y] of [[330, 1002], [452, 1008], [620, 1000], [746, 1010], [120, 1006]]) s += A(x, y, 13, 5, 180, 360, WT.fine);

    // ---------- the see-saw ----------
    s += S([[534, 985], [544, 966], [546, 938], [556, 928], [576, 928], [586, 938], [588, 966], [600, 985]], WT.edge);
    s += F([[553, 942], [551, 980]]) + F([[570, 946], [574, 981]]) + E(566, 936, 14, 6, WT.small) + E(566, 936, 6, 2.5, WT.fine);
    s += H([[379, 964], [741, 866], [747, 884], [385, 982]], WT.edge);
    s += F([[400, 970], [470, 952], [520, 940]]) + F([[600, 912], [668, 896], [724, 878]]) + A(646, 901, 8, 3, 0, 360, WT.fine);
    s += C(566, 930, 6) + k.dot(566, 930, 2, k.INK) + k.dot(394, 970, 2.5, k.INK) + k.dot(732, 879, 2.5, k.INK);
    // something just landed here. What was it?
    s += k.line(k.circ(421, 923, 36), dash);
    s += k.text(421, 938, "?", { size: 44, anchor: "middle", font: "gear", weight: 700, fill: PREV });
    s += k.dotted([[421, 868], [421, 800]], 17, 2) + L([[382, 872], [374, 850]], WT.small) + L([[460, 862], [468, 842]], WT.small);
    s += L([[376, 958], [352, 950]], WT.part) + L([[378, 978], [356, 978]], WT.part) + L([[372, 940], [356, 924]], WT.small);

    // ---------- the goat, going up ----------
    const gx = 632, gy = 654, t = k.deg(-24), z = 1.12;
    const P = (u, v) => [gx + z * (u * Math.cos(t) - v * Math.sin(t)), gy + z * (u * Math.sin(t) + v * Math.cos(t))];
    const M = p => p.map(q => P(q[0], q[1]));
    const g = (p, w = WT.edge, o) => S(M(p), w, o), gl = (p, w = WT.small) => L(M(p), w);
    const hoof = (u, v, du, dv) => {                  // a little wedge with a split, along (du, dv)
      const l = Math.hypot(du, dv), a = du / l, b = dv / l, q = (x, y) => [u + a * x - b * y, v + b * x + a * y];
      return S(M([q(-3, -7), q(15, -10), q(18, 0), q(15, 10), q(-3, 7)]), WT.bold, hard) + L(M([q(8, 0), q(18, 0)]), WT.part);
    };
    const leg = (p, far) => {
      const a = p[p.length - 2], b = p[p.length - 1];
      const hw = far ? [11, 8, 6, 5] : [16, 10, 7, 6], side = d => p.map((q, i) => {      // straight bones, square joints
        const m = p[Math.max(0, i - 1)], n = p[Math.min(p.length - 1, i + 1)], l = Math.hypot(n[0] - m[0], n[1] - m[1]);
        return [q[0] - d * hw[i] * (n[1] - m[1]) / l, q[1] + d * hw[i] * (n[0] - m[0]) / l];
      });
      return S(M(side(1).concat(side(-1).reverse())), far ? WT.part : WT.edge, hard) + hoof(b[0], b[1], b[0] - a[0], b[1] - a[1]);
    };
    // far legs, then the far horn
    s += leg([[-36, 14], [-70, 22], [-84, 44], [-112, 50]], true) + leg([[46, 10], [78, 22], [94, 40], [80, 58]], true);
    s += g([[82, -66], [78, -96], [60, -118], [32, -124], [52, -110], [66, -92], [68, -66]], WT.part);
    // tail
    s += g([[-60, -10], [-74, -28], [-92, -36], [-84, -44], [-96, -58], [-76, -56], [-72, -66], [-62, -48], [-48, -30]], WT.bold);
    // near legs: hind ones kicked out behind, front ones tucked, like a leap
    s += leg([[-40, 16], [-44, 52], [-72, 68], [-86, 94]], false) + leg([[34, 18], [62, 50], [62, 68], [40, 72]], false);
    // body and neck
    s += g([[-68, -6], [-58, -30], [-32, -36], [0, -30], [30, -34], [48, -52], [62, -70], [90, -56], [78, -30], [70, 0], [56, 24], [26, 32], [-10, 36], [-44, 32], [-64, 18]]);
    s += gl([[-26, 36], [-20, 45], [-12, 37], [-4, 47], [4, 36], [12, 44], [20, 33]], WT.part);
    
    s += gl([[-52, 14], [-40, 4], [-28, 18]], WT.part) + gl([[24, 16], [34, 4], [46, 14]], WT.part);
    [[-20, -16], [2, -8], [-34, 4], [18, 8], [58, -36], [62, -20], [-4, 16]].forEach(([u, v]) => { s += gl([[u - 8, v - 2], [u, v + 3], [u + 8, v - 1]], WT.fine); });
    // beard, head, muzzle
    s += g([[96, -30], [96, -10], [88, 8], [102, -2], [102, 14], [112, -4], [116, -28]], WT.bold);
    s += g([[64, -74], [78, -84], [98, -82], [116, -68], [138, -54], [144, -42], [138, -32], [118, -34], [128, -24], [122, -18], [104, -24], [86, -36], [68, -52]]);
    s += gl([[118, -34], [106, -38]], WT.part) + g([[110, -30], [120, -27], [119, -21], [110, -23]], WT.small);
    s += S(k.circ(...P(134, -46), 2.5), WT.small) + gl([[128, -55], [132, -51]], WT.fine);
    // eye, startled, with a goat's flat pupil
    s += S(k.circ(...P(96, -62), 12), WT.part) + L(M([[93, -62], [101, -62]]), 6) + gl([[84, -78], [96, -82], [108, -76]], WT.part);
    // near horn with its rings, and ear
    s += g([[70, -76], [60, -104], [38, -122], [6, -122], [32, -110], [48, -94], [56, -70]]);
    s += gl([[63, -96], [50, -88]]) + gl([[53, -109], [42, -99]]) + gl([[41, -119], [33, -109]]) + gl([[27, -122], [23, -114]]);
    s += g([[68, -70], [50, -72], [28, -58], [20, -42], [40, -44], [58, -52], [70, -60]], WT.bold) + gl([[62, -66], [46, -62], [32, -50]], WT.fine);
    // whoosh
    s += L([[584, 824], [592, 790]], WT.part) + L([[622, 818], [636, 756]], WT.part) + L([[672, 802], [680, 748]], WT.part) + L([[548, 764], [556, 736]], WT.small) + L([[708, 772], [712, 738]], WT.small);
    for (const [x, y, r] of [[722, 808, 6], [740, 786, 3.5]]) s += C(x, y, r, WT.small);
    // bleat marks
    s += L([[782, 540], [794, 530]], WT.part) + L([[786, 562], [799, 562]], WT.part) + L([[768, 522], [772, 506]], WT.part);

    // ---------- a hen who saw it coming ----------
    const hx = 712, hy = 954;
    for (const d of [-8, 10]) s += L([[hx + d, hy + 14], [hx + d, hy + 30]], WT.bold) + L([[hx + d - 7, hy + 31], [hx + d, hy + 28], [hx + d + 9, hy + 31]], WT.part, hard);
    s += S([[hx - 24, hy - 4], [hx - 16, hy - 24], [hx - 2, hy - 28], [hx + 8, hy - 16], [hx + 24, hy - 14], [hx + 44, hy - 30], [hx + 46, hy - 14], [hx + 56, hy - 16], [hx + 46, hy + 6], [hx + 24, hy + 18], [hx - 4, hy + 20], [hx - 20, hy + 12]], WT.edge);
    s += S([[hx - 2, hy - 2], [hx + 16, hy - 6], [hx + 34, hy - 2], [hx + 24, hy + 4], [hx + 28, hy + 8], [hx + 14, hy + 11], [hx + 2, hy + 8]], WT.part);
    s += S([[hx - 18, hy - 24], [hx - 18, hy - 34], [hx - 10, hy - 30], [hx - 6, hy - 37], [hx - 1, hy - 27]], WT.part);
    s += H([[hx - 22, hy - 16], [hx - 38, hy - 14], [hx - 22, hy - 6]], WT.part) + S([[hx - 21, hy - 6], [hx - 27, hy + 4], [hx - 19, hy + 5]], WT.small);
    s += C(hx - 11, hy - 16, 5.5, WT.small) + k.dot(hx - 10, hy - 18, 3, k.INK);

    // ---------- the parts box: things a machine might be made of ----------
    // poking out, behind the front of the crate
    const coil = []; for (let a = 0; a <= 1800; a += 30) coil.push([96 + 17 * Math.cos(k.deg(a)), 898 - a / 26 + 6 * Math.sin(k.deg(a))]);
    s += L(coil, WT.part);
    s += E(160, 872, 30, 32, WT.bold) + L([[131, 866], [146, 878], [170, 880], [190, 870]], WT.part) + A(150, 860, 14, 14, 180, 270, WT.fine);
    s += H([[194, 838], [224, 844], [210, 914], [180, 908]], WT.bold) + L([[189, 874], [217, 880]], WT.part) + k.dot(205, 855, 3.5, k.INK) + k.dot(214, 863, 3.5, k.INK) + k.dot(196, 891, 3.5, k.INK) + k.dot(208, 898, 3.5, k.INK) + k.dot(202, 895, 3.5, k.INK);
    s += S([[238, 916], [240, 866], [250, 852], [268, 854], [270, 868], [266, 882], [282, 892], [286, 904], [276, 914]], WT.bold) + L([[240, 866], [268, 868]], WT.part) + F([[252, 876], [262, 880]]) + F([[250, 886], [261, 890]]);
    s += cog(302, 902, 17, 8);
    // the crate
    s += H([[62, 908], [318, 908], [310, 985], [70, 985]], WT.edge) + H([[58, 904], [322, 904], [322, 918], [58, 918]], WT.bold);
    s += F([[66, 940], [314, 940]]) + F([[68, 963], [312, 963]]);
    for (const x of [88, 292]) s += H([[x - 8, 918], [x + 8, 918], [x + 7, 985], [x - 7, 985]], WT.part) + k.dot(x, 930, 2.5, k.INK) + k.dot(x, 973, 2.5, k.INK);
    s += S(k.heartPts(190, 951, 15), WT.part);
    // the inventor's mouse, thinking hard
    const mx = 120, my = 804;
    s += L([[mx - 10, my + 30], [mx - 34, my + 38], [mx - 46, my + 22], [mx - 38, my + 8]], WT.part);
    s += S([[mx - 14, my + 2], [mx + 8, my + 2], [mx + 16, my + 26], [mx + 8, my + 40], [mx - 14, my + 40], [mx - 20, my + 24]], WT.bold);
    s += E(mx - 8, my + 41, 9, 4, WT.part) + E(mx + 10, my + 41, 9, 4, WT.part);
    s += C(mx - 17, my - 20, 12, WT.bold) + C(mx - 17, my - 20, 6, WT.fine) + C(mx + 13, my - 22, 12, WT.bold) + C(mx + 13, my - 22, 6, WT.fine);
    s += S([[mx - 17, my - 8], [mx - 4, my - 18], [mx + 12, my - 12], [mx + 30, my + 4], [mx + 14, my + 10], [mx - 6, my + 10], [mx - 16, my + 4]], WT.bold);
    s += k.dot(mx + 3, my - 6, 3.4, k.INK) + k.dot(mx + 30, my + 4, 3.4, k.INK) + F([[mx + 24, my + 5], [mx + 40, my + 12]]) + F([[mx + 24, my + 2], [mx + 44, my]]);
    s += S(k.ribbon([[mx + 4, my + 18], [mx + 22, my + 24], [mx + 24, my + 12]], [5, 4, 3]), WT.part);
    s += H([[mx + 17, my + 17], [mx + 40, my - 14], [mx + 47, my - 9], [mx + 24, my + 22]], WT.part) + H([[mx + 40, my - 14], [mx + 49, my - 20], [mx + 47, my - 9]], WT.small);
    // the idea that has not arrived yet
    for (const [x, y, r] of [[mx + 36, my - 40, 4], [mx + 48, my - 56, 6]]) s += C(x, y, r, WT.small);
    return s;
  }
};
