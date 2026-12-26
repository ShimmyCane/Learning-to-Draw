// Why Is the King in the Soup? 1: a smell from outside the picture. 3: a goat. The child finishes both and draws 2.
module.exports = {
  rc: { cat: "K", type: 91, level: 2, title: "Why Is the King in the Soup?", how: "", inspired: "Felix Gear Wars" },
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

    // the king: (0,0) is his chest
    const king = (x, y, z, a, mood) => { const p = pen(x, y, z, a); let o = "";
      const calm = mood === "calm";
      o += p.R([[-30, -18], [-62, calm ? 4 : -34], [-70, calm ? 34 : -70]], [13, 10, 8]) + p.E(-70, calm ? 42 : -78, 11, 11);
      if (mood !== "soup") { o += p.R([[-18, 40], [calm ? -22 : -44, 66], [calm ? -26 : -58, 90]], [13, 11, 9]) + p.R([[18, 40], [calm ? 24 : 40, 66], [calm ? 28 : 30, 92]], [13, 11, 9]);
        const b = (u, v) => p.S([[u - 11, v - 8], [u + 10, v - 8], [u + 26, v + 4], [u + 24, v + 11], [u - 12, v + 11]], W.part); o += b(calm ? -26 : -58, 90) + b(calm ? 28 : 30, 92); }
      o += p.S([[-34, -30], [0, -38], [34, -30], [44, 20], [48, 52], [0, 58], [-48, 52], [-44, 20]], W.edge) + p.L([[0, -34], [0, 56]], W.part) + p.L([[-44, 26], [44, 26]], W.part) + p.S(k.heartPts(-19, 0, 11), W.small) + p.S(k.gearPts(20, 0, 12, 8), W.small, H);
      o += p.R([[30, -18], [62, calm ? 4 : -34], [72, calm ? 34 : -68]], [13, 10, 8]) + p.E(72, calm ? 42 : -76, 11, 11);
      o += p.E(0, -66, 34, 34, W.edge) + p.E(-36, -64, 7, 10) + p.E(36, -64, 7, 10);
      o += p.S([[-30, -88], [-36, -128], [-18, -108], [-8, -136], [4, -110], [18, -134], [22, -108], [38, -124], [30, -88]], W.bold, H) + p.L([[-30, -97], [30, -97]], W.small);
      o += p.E(-12, -72, 7, 8, W.small) + p.E(12, -72, 7, 8, W.small) + p.D(-11, -70, 3.5) + p.D(11, -70, 3.5) + p.E(0, -57, 7, 6, W.small);
      o += p.S([[-33, -58], [-30, -30], [-16, -14], [0, -6], [16, -14], [30, -30], [33, -58], [18, -46], [8, -50], [0, -48], [-8, -50], [-18, -46]], W.bold);
      o += calm ? p.L([[-9, -38], [0, -33], [9, -38]], W.part) : p.E(0, -36, 7, 7);
      return o; };
    const scene = x => L([[x + 2, 414], [x + 238, 414]], W.part, faint) + L([[x + 140, 272], [x + 226, 272]], W.part, faint) + L([[x + 156, 270], [x + 156, 248], [x + 178, 248], [x + 178, 270]], W.part, Object.assign({ soft: false }, faint)) + L([[x + 192, 258], [x + 196, 270], [x + 214, 270], [x + 218, 258], [x + 192, 258]], W.part, faint) + L([[x + 174, 372], [x + 224, 372], [x + 224, 380], [x + 174, 380], [x + 174, 372]], W.part, Object.assign({ soft: false }, faint)) + L([[x + 184, 380], [x + 178, 412]], W.part, faint) + L([[x + 214, 380], [x + 220, 412]], W.part, faint);
    panels();
    // 1: the king follows his nose to a smell from outside the picture
    s += king(112, 364, 0.6, -6, "calm");
    // a pie, half out of the picture, and its smell curling to his nose
    s += S([[232, 392], [240, 370], [258, 360], [289, 356], [289, 392]], W.bold) + S([[224, 390], [289, 390], [289, 402], [236, 402]], W.part, H);
    for (const x of [236, 250, 264, 278]) s += S(k.circ(x + 3, 391, 7, 16), W.small);
    s += L([[258, 378], [266, 368]], W.small) + L([[274, 376], [282, 366]], W.small);
    for (const q of [[[260, 350], [240, 332], [252, 312], [220, 300], [186, 318], [152, 330], [150, 318], [160, 316]], [[280, 344], [268, 322], [280, 300], [256, 282], [220, 280], [192, 290], [188, 278], [198, 276]]]) s += L(k.smooth(q), W.part);
    s += L([[58, 410], [72, 410]]) + L([[60, 396], [74, 397]]);
    // 3: a goat has butted him: what is a goat doing in the kitchen?
    s += king(727, 290, 0.55, 32, "fly");
    s += S([[561, 318], [594, 330], [622, 356], [626, 444], [561, 444]], W.edge);
    s += S([[584, 334], [602, 318], [626, 320], [650, 344], [672, 372], [668, 390], [650, 394], [622, 386], [598, 372]], W.edge);
    s += S(k.ribbon([[606, 322], [594, 296], [574, 290], [566, 304], [574, 314]], [9, 8, 6, 4, 1]), W.bold) + S(k.ribbon([[624, 322], [622, 294], [604, 280], [588, 286]], [8, 7, 4, 1]), W.bold);
    s += S([[598, 334], [572, 352], [570, 366], [590, 362], [608, 346]], W.bold);
    s += eye(626, 346, 7) + L([[616, 332], [638, 340]], W.bold) + k.dot(660, 378, 3, k.INK) + L([[646, 386], [666, 384]], W.part) + S([[634, 390], [648, 394], [640, 428], [636, 412], [626, 424]], W.part);
    for (const [a, b] of [[[666, 352], [684, 338]], [[678, 368], [700, 362]], [[678, 388], [696, 394]]]) s += L([a, b], W.part);

    s += frame() + four();
    s += L([[52, 956], [798, 956]], W.bold, H);
    for (let y = 640; y < 800; y += 46) s += L([[60, y], [96, y]], W.fine) + L([[760, y - 40], [792, y - 40]], W.fine);
    // the kitchen beam: a pan, garlic, a ladle
    s += S([[52, 520], [400, 520], [400, 546], [52, 546]], W.bold, H) + L([[130, 533], [210, 531]], W.fine);
    s += L([[126, 546], [126, 578]], W.part) + S(k.ribbon([[126, 578], [126, 630]], [6, 6]), W.part) + S(k.circ(126, 668, 40, 36), W.edge) + S(k.circ(126, 668, 29, 30), W.small);
    s += L([[204, 546], [204, 700]], W.small);
    for (const [y, d] of [[586, -12], [624, 12], [662, -10], [696, 4]]) s += S(k.smooth([[204 + d, y - 24], [220 + d, y - 8], [216 + d, y + 10], [204 + d, y + 15], [192 + d, y + 10], [188 + d, y - 8], [204 + d, y - 24]]), W.part) + L([[204 + d, y - 16], [204 + d, y + 12]], W.fine);
    // the pot on its fire
    for (const [x, h] of [[286, 40], [330, 30], [520, 32], [562, 42]]) s += S(k.smooth([[x, 954], [x - 17, 940], [x - 12, 922], [x + 4, 954 - h - 14], [x + 2, 930], [x + 16, 938], [x + 14, 950], [x, 954]]), W.part);
    for (const x of [372, 420, 468]) s += S(k.smooth([[x, 954], [x - 18, 940], [x, 908], [x + 18, 940], [x, 954]]), W.part);
    s += S([[300, 942], [544, 942], [548, 956], [296, 956]], W.bold, H);
    s += king(424, 708, 1.35, -5, "soup");
    s += S([[266, 736], [262, 806], [284, 872], [330, 920], [420, 934], [512, 920], [562, 872], [582, 806], [578, 736], [422, 764]], W.edge);
    s += S([[252, 736], [268, 718], [330, 708], [352, 724], [380, 712], [420, 726], [462, 710], [492, 724], [540, 712], [592, 736], [572, 754], [422, 766], [272, 754]], W.bold);
    for (const [x, y, r] of [[296, 734, 9], [322, 746, 5], [530, 738, 11], [556, 730, 6], [394, 750, 7]]) s += E(x, y, r, r, W.small);
    s += S(k.earc(470, 744, 20, 8, 0, 360), W.small) + L([[456, 744], [484, 744]], W.fine) + S([[350, 738], [368, 730], [372, 748]], W.small, H);
    s += E(422, 846, 44, 44, W.part) + S(k.gearPts(422, 846, 30, 10), W.small, H) + k.dot(422, 846, 6, k.INK) + L([[280, 800], [296, 850]], W.fine);
    s += E(262, 772, 12, 18, W.bold) + E(582, 772, 12, 18, W.bold);
    // the cook, astonished
    const c = pen(690, 850, 1);
    s += c.R([[-14, 40], [-20, 96]], [13, 11]) + c.R([[18, 40], [26, 96]], [13, 11]) + c.S([[-34, 92], [-10, 92], [-8, 106], [-40, 106]]) + c.S([[14, 92], [38, 92], [46, 106], [12, 106]]);
    s += c.R([[-26, -24], [-62, -40], [-70, -80]], [12, 9, 7]) + c.E(-70, -88, 10, 10) + c.S([[-34, -32], [0, -40], [34, -32], [44, 50], [-44, 50]], W.edge) + c.S([[-24, -8], [24, -8], [30, 48], [-30, 48]]) + c.R([[26, -24], [56, -2], [44, 24]], [12, 9, 7]) + c.E(42, 30, 10, 10);
    s += c.E(0, -68, 30, 30, W.edge) + c.S([[-28, -88], [-40, -108], [-30, -126], [-12, -122], [0, -138], [16, -124], [34, -126], [40, -106], [28, -88]], W.bold) + c.E(-12, -72, 6, 7, W.small) + c.E(10, -72, 6, 7, W.small) + c.D(-13, -71, 3) + c.D(9, -71, 3) + c.E(-2, -52, 8, 9) + c.L([[-20, -86], [-8, -84]]) + c.L([[6, -84], [18, -88]]);
    s += L([[622, 742], [640, 690]], W.bold) + E(644, 678, 12, 17, W.bold);
    // clues: a knocked-over stool, hoof prints, and the cat up on the beam
    s += S([[92, 866], [112, 858], [152, 954], [132, 956]], W.bold, H);
    s += S(k.ribbon([[108, 880], [184, 852]], [6, 6]), W.part) + S(k.ribbon([[130, 932], [210, 926]], [6, 6]), W.part) + L([[160, 862], [172, 928]], W.part);
    for (const [x, y] of [[604, 984], [650, 1000], [700, 980], [748, 996]]) s += S(k.smooth([[x - 3, y - 9], [x - 14, y], [x - 10, y + 8], [x - 2, y + 5], [x - 3, y - 9]]), W.part) + S(k.smooth([[x + 3, y - 9], [x + 14, y], [x + 10, y + 8], [x + 2, y + 5], [x + 3, y - 9]]), W.part);
    s += `<g transform="translate(-108 434)">`;
    s += S([[318, 520], [308, 492], [318, 470], [316, 448], [330, 460], [346, 460], [360, 448], [358, 470], [368, 492], [358, 520]], W.bold) + eye(329, 478, 6) + eye(347, 478, 6) + S([[335, 490], [341, 490], [338, 495]], W.small, H) + L([[322, 492], [298, 488]], W.fine) + L([[354, 492], [378, 488]], W.fine) + L([[360, 514], [384, 512], [392, 534], [384, 556]], W.bold);
    s += "</g>";
    for (const x of [290, 340, 450]) s += L([[x, 984], [x + 36, 984]], W.fine);
    return s;
  }
};
