// A Ship on a Mountain? 1: a huge tail in the sea. 3: a balloon from above. The child finishes both and draws 2.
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
    // 1: a huge tail rises out of the sea: whose is it, and what will it do?
    s += ship(112, 374, 0.48, 0, "calm");
    s += S([[214, 438], [222, 390], [220, 348], [200, 330], [176, 326], [164, 300], [194, 304], [220, 298], [234, 318], [248, 298], [272, 302], [288, 290], [288, 324], [266, 340], [248, 346], [246, 392], [260, 438]], W.edge);
    s += L([[228, 350], [232, 400], [228, 430]], W.fine) + wave(182, 438, 4, 27);
    for (const [x, y] of [[196, 378], [208, 356], [276, 372], [270, 404]]) s += E(x, y, 3.5, 5.5, W.small);
    // 3: up it goes, tied to a balloon: who is in the basket?
    s += S([[618, 195], [628, 224], [652, 246], [672, 254], [706, 254], [726, 246], [750, 224], [760, 195]], W.edge, H) + L([[652, 196], [664, 232], [676, 254]], W.small) + L([[726, 196], [714, 232], [702, 254]], W.small);
    s += L([[672, 254], [676, 274]], W.small) + L([[706, 254], [702, 274]], W.small) + S([[668, 274], [710, 274], [704, 304], [674, 304]], W.bold, H) + L([[670, 284], [708, 284]], W.fine);
    s += L([[674, 304], [618, 368]], W.part) + L([[704, 304], [740, 352]], W.part);
    s += ship(676, 392, 0.46, -8);
    s += S([[596, 444], [640, 424], [664, 434], [694, 418], [744, 444]], W.bold, H) + L([[624, 432], [640, 439], [654, 430]], W.small) + L([[678, 427], [696, 436], [712, 429]], W.small);
    for (const x of [650, 682, 714]) s += L([[x, 424], [x - 2, 416]], W.small);

    s += frame() + four();
    // the mountain
    s += S([[150, 962], [232, 870], [268, 812], [330, 762], [362, 700], [404, 676], [430, 700], [470, 690], [516, 708], [548, 770], [606, 816], [640, 880], [720, 962]], W.edge);
    s += L([[362, 704], [384, 736], [404, 718], [428, 748], [454, 716], [490, 742], [516, 710]], W.part, H);
    for (const p of [[[330, 768], [340, 820], [316, 866]], [[548, 776], [536, 830], [560, 874], [552, 914]], [[420, 800], [432, 860], [414, 920]], [[258, 838], [274, 884]]]) s += L(p, W.fine);
    for (const [x, y] of [[296, 892], [344, 926], [468, 872], [520, 920], [592, 902], [392, 842]]) s += S([[x, y - 34], [x + 13, y - 12], [x + 6, y - 12], [x + 20, y + 8], [x + 9, y + 8], [x + 26, y + 30], [x - 26, y + 30], [x - 9, y + 8], [x - 20, y + 8], [x - 6, y - 12], [x - 13, y - 12]], W.part, H) + S([[x - 4, y + 30], [x + 4, y + 30], [x + 4, y + 41], [x - 4, y + 41]], W.small, H);
    s += ship(440, 648, 0.9, -8);
    // clue: a whale in the lake, still spouting
    s += S([[58, 962], [66, 918], [96, 890], [140, 886], [176, 910], [188, 940], [212, 926], [204, 900], [224, 914], [244, 898], [236, 932], [206, 956], [180, 968]], W.edge) + eye(100, 924, 9) + L([[66, 946], [94, 956], [128, 950]], W.part);
    s += L([[126, 884], [122, 838], [98, 818], [86, 836]], W.part) + L([[132, 884], [140, 832], [166, 818], [176, 840]], W.part) + E(112, 800, 5, 8, W.small) + E(152, 794, 5, 8, W.small) + E(132, 778, 4, 7, W.small);
    s += wave(52, 968, 24, 31) + wave(70, 992, 12, 30) + wave(480, 996, 10, 30) + L([[720, 966], [798, 966]], W.bold);
    // clue: the balloon drifting off, its ropes dangling
    s += S([[176, 668], [142, 632], [130, 592], [146, 556], [190, 538], [234, 556], [250, 592], [238, 632], [210, 668]], W.edge) + L([[176, 668], [158, 610], [168, 556], [190, 538]], W.small) + L([[210, 668], [224, 610], [214, 556], [190, 538]], W.small);
    s += L([[176, 668], [180, 694]]) + L([[210, 668], [206, 694]]) + S([[172, 694], [214, 694], [206, 724], [180, 724]], W.bold, H) + L([[175, 705], [211, 705]], W.fine) + L([[182, 724], [170, 754], [184, 776], [174, 798]], W.part) + L([[204, 724], [222, 748], [214, 770]], W.part);
    // gulls who saw it all
    const gull = (x, y, z) => { const p = pen(x, y, z); return p.S([[-6, -4], [-30, -34], [-62, -30], [-34, -20], [-18, 4]], W.part) + p.S([[-32, 6], [-14, -6], [10, -8], [20, -18], [34, -18], [38, -8], [30, 2], [14, 12], [-8, 14]], W.bold) + p.S([[37, -12], [52, -7], [36, -5]], W.small, H) + p.D(28, -10, 2.4) + p.S([[2, -4], [6, -40], [34, -46], [18, -30], [16, -4]], W.part); };
    s += gull(700, 600, 1.15) + gull(652, 706, 0.7);
    return s;
  }
};
