// A Ship on a Mountain? 1: an eye in the sea. 3: ropes from above. The child finishes both and draws 2.
module.exports = {
  rc: { cat: "K", type: 91, level: 2, title: "A Ship on a Mountain?", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const W = k.WT; let s = "";
    const S = (p, w = W.part, o = {}) => k.solid(p, Object.assign({ w }, o));
    const L = (p, w = W.small, o = {}) => k.line(p, Object.assign({ w }, o));
    const H = { soft: false };
    const E = (x, y, rx, ry, w = W.part, o = {}) => S(k.earc(x, y, rx, ry, 0, 360, 30), w, o);
    // a movable pen: the hero is drawn once and used large and small
    const pen = (x, y, z = 1, a = 0) => { const c = Math.cos(k.deg(a)), n = Math.sin(k.deg(a)), T = p => p.map(([u, v]) => [x + (u * c - v * n) * z, y + (u * n + v * c) * z]), at = (u, v) => T([[u, v]])[0];
      return { S: (p, w = W.part, o) => S(T(p), w, o), L: (p, w = W.small, o) => L(T(p), w, o),
        E: (u, v, rx, ry, w = W.part) => S(T(k.earc(0, 0, rx, ry, 0, 360, 30).map(([p, q]) => [p + u, q + v])), w),
        R: (p, wid, w = W.part) => S(T(k.ribbon(p, wid)), w),
        D: (u, v, r) => k.dot(...at(u, v), r * z, k.INK) }; };
    const eye = (x, y, r) => E(x, y, r, r * 1.1, W.small) + k.dot(x - r * 0.15, y + r * 0.2, r * 0.5, k.INK);
    const tuft = (x, y, c) => L([[x, y], [x - 4, y - 11]], W.fine, { c }) + L([[x + 5, y], [x + 6, y - 15]], W.fine, { c }) + L([[x + 10, y], [x + 15, y - 9]], W.fine, { c });
    const leaf = (x, y, a, z = 1) => { const p = pen(x, y, z, a); return p.S([[0, 0], [6, -6], [14, -7], [23, 0], [14, 7], [6, 6]], W.small) + p.L([[0, 0], [16, 0]], W.fine); };
    const panels = () => [50, 305, 560].forEach((x, i) => {
      s += k.rect(x, 195, 240, 250, { w: W.bold, soft: false }) + scene(x);
      s += S(k.circ(x + 30, 224, 19, 36), W.bold) + k.text(x + 30, 233, String(i + 1), { size: 27, anchor: "middle", font: "gear", weight: 700 });
    });
    const frame = () => k.rect(50, 462, 750, 556, { w: W.bold, soft: false });
    const four = () => S(k.circ(84, 496, 23, 40), W.bold) + k.text(84, 508, "4", { size: 33, anchor: "middle", font: "gear", weight: 700 });
    const faint = { c: k.PREV };

    // the little ship: (0,0) is the middle of the deck; the captain stands on it
    const ship = (x, y, z, a, mood) => { const p = pen(x, y, z, a); let o = "";
      o += p.R([[0, 0], [0, -168]], [6, 4]) + p.S([[10, -156], [54, -136], [78, -100], [80, -56], [44, -48], [10, -48], [24, -100]], W.bold) + p.L([[18, -124], [66, -118]], W.fine) + p.L([[20, -82], [78, -76]], W.fine);
      o += p.S([[0, -170], [-34, -162], [-26, -152], [-36, -142], [0, -146]], W.part, H) + p.S(k.gearPts(46, -92, 17, 9), W.small, H) + p.D(46, -92, 4);
      // captain
      o += p.R([[-60, -40], [-86, -58], [-94, mood === "calm" ? -34 : -88]], [8, 6, 5]) + p.E(-94, mood === "calm" ? -29 : -94, 7, 7);
      o += p.S([[-66, 4], [-64, -42], [-52, -52], [-38, -42], [-36, 4]], W.bold) + p.R([[-40, -38], [-22, -24], [-10, -34]], [8, 6, 5]) + p.E(-8, -36, 7, 7);
      o += p.E(-51, -68, 18, 18, W.bold) + p.S([[-74, -78], [-66, -94], [-52, -100], [-36, -94], [-28, -78], [-51, -84]], W.bold) + p.D(-57, -68, 2.6) + p.D(-44, -68, 2.6);
      o += mood === "calm" ? p.L([[-58, -59], [-51, -55], [-44, -59]]) : p.E(-50, -58, 4, 4, W.small);
      o += p.S([[-70, -63], [-62, -50], [-51, -46], [-40, -50], [-32, -63], [-42, -56], [-51, -55], [-60, -56]], W.small);
      o += p.S([[-124, -14], [-96, -4], [0, 4], [90, -4], [128, -24], [108, 26], [76, 50], [0, 56], [-78, 48], [-108, 22]], W.edge);
      o += p.L([[-112, 12], [0, 22], [116, 4]]) + p.L([[-94, 34], [0, 40], [98, 28]], W.fine);
      for (const u of [-58, -12, 36]) o += p.E(u, 14, 10, 10) + p.E(u, 14, 5, 5, W.fine);
      return o; };
    const wave = (x, y, n, w, o) => { const p = []; for (let i = 0; i <= n * 12; i++) p.push([x + i * w / 12, y - 7 * Math.abs(Math.sin(i / 12 * Math.PI))]); return L(p, W.part, Object.assign({ soft: false }, o)); };
    const scene = x => wave(x + 4, 404, 8, 29, faint) + wave(x + 16, 428, 7, 29, faint) + L(k.earc(x + 196, 244, 14, 14, 0, 360), W.part, faint) + [0, 45, 90, 135, 180, 225, 270, 315].map(a => L([[x + 196 + 19 * Math.cos(k.deg(a)), 244 + 19 * Math.sin(k.deg(a))], [x + 196 + 27 * Math.cos(k.deg(a)), 244 + 27 * Math.sin(k.deg(a))]], W.part, faint)).join("");
    panels();
    // 1: somebody big is looking out of the sea: the child decides who
    s += ship(115, 374, 0.48, 0, "calm");
    s += S([[176, 444], [184, 402], [202, 364], [232, 344], [268, 342], [289, 350], [289, 444]], W.edge) + E(226, 378, 17, 19, W.bold) + k.dot(218, 381, 8, k.INK) + L([[206, 354], [226, 350], [246, 358]], W.bold) + L([[250, 396], [262, 408], [280, 408]], W.part);
    s += wave(168, 438, 4, 30) + L([[166, 424], [152, 420]], W.part) + L([[174, 406], [162, 398]], W.part);
    // 3: up it goes on two ropes: who is pulling?
    s += L([[612, 196], [608, 356]], W.bold) + L([[776, 196], [744, 340]], W.bold);
    s += ship(674, 362, 0.55, -8);
    s += E(608, 358, 7, 7, W.bold) + E(744, 341, 7, 7, W.bold);
    s += S([[590, 444], [634, 414], [660, 426], [692, 406], [744, 444]], W.bold, H) + L([[618, 425], [636, 432], [650, 422]], W.small) + L([[674, 418], [694, 428], [712, 420]], W.small);
    for (const x of [640, 674, 708]) s += L([[x, 400], [x - 2, 410]], W.small);

    s += frame() + four();
    // the mountain
    s += S([[150, 962], [232, 870], [268, 812], [330, 762], [362, 700], [404, 676], [430, 700], [470, 690], [516, 708], [548, 770], [606, 816], [640, 880], [720, 962]], W.edge);
    s += L([[362, 704], [384, 736], [404, 718], [428, 748], [454, 716], [490, 742], [516, 710]], W.part, H);
    for (const p of [[[330, 768], [340, 820], [316, 866]], [[548, 776], [536, 830], [560, 874], [552, 914]], [[420, 800], [432, 860], [414, 920]], [[258, 838], [274, 884]]]) s += L(p, W.fine);
    for (const [x, y] of [[300, 900], [470, 880], [590, 900], [380, 850]]) s += S([[x - 22, y + 30], [x, y - 12], [x + 8, y], [x + 14, y - 8], [x + 28, y + 30]], W.small, H) + L([[x + 3, y + 30], [x + 3, y + 40]], W.small);
    s += ship(440, 648, 0.9, -8);
    // clue: a winch with gears and a rope that has snapped
    s += S([[660, 962], [690, 830], [716, 830], [750, 962]], W.bold, H) + S(k.gearPts(703, 830, 44, 12), W.bold, H) + E(703, 830, 28, 28, W.small) + S(k.gearPts(752, 876, 24, 8), W.part, H) + k.dot(752, 876, 4, k.INK) + k.dot(703, 830, 6, k.INK);
    s += L([[703, 830], [736, 800], [744, 776]], W.bold) + E(746, 770, 7, 7);
    s += L([[668, 806], [640, 752], [622, 690], [636, 662]], W.part) + L([[636, 662], [628, 650]], W.small) + L([[636, 662], [640, 646]], W.small) + L([[636, 662], [650, 654]], W.small);
    // clue: a whale in the lake, still spouting
    s += S([[58, 962], [66, 918], [96, 890], [140, 886], [176, 910], [188, 940], [212, 926], [204, 900], [224, 914], [244, 898], [236, 932], [206, 956], [180, 968]], W.edge) + eye(100, 924, 9) + L([[66, 946], [94, 956], [128, 950]], W.part);
    s += L([[126, 884], [122, 838], [98, 818], [86, 836]], W.part) + L([[132, 884], [140, 832], [166, 818], [176, 840]], W.part) + E(112, 800, 5, 8, W.small) + E(152, 794, 5, 8, W.small) + E(132, 778, 4, 7, W.small);
    s += wave(52, 968, 24, 31) + wave(70, 992, 12, 30) + wave(480, 996, 10, 30) + L([[720, 966], [798, 966]], W.bold);
    // clue: a great balloon gone flat, caught on the slope
    s += S([[176, 660], [142, 622], [134, 580], [158, 548], [200, 538], [240, 554], [254, 592], [238, 628], [212, 660]], W.bold) + L([[176, 660], [164, 600], [190, 540]], W.fine) + L([[212, 660], [224, 600], [208, 540]], W.fine) + S([[176, 690], [212, 690], [206, 716], [182, 716]], W.bold, H) + L([[176, 660], [180, 690]]) + L([[212, 660], [208, 690]]) + L([[184, 716], [240, 780], [300, 794]], W.fine);
    // a gull who saw it all
    s += S([[672, 566], [696, 552], [714, 556], [722, 544], [736, 548], [736, 558], [750, 562], [734, 566], [722, 580], [696, 580]], W.part) + k.dot(729, 553, 2.4, k.INK) + S([[690, 562], [660, 540], [704, 560]], W.small, H) + L([[702, 580], [700, 594]]) + L([[714, 580], [716, 594]]);
    return s;
  }
};
