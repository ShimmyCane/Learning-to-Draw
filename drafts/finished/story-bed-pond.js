// Why Is the Bed in the Pond? Picture 4 is drawn; the bear leads through pictures 1 and 3; the child tells how.
module.exports = {
  rc: { cat: "K", type: 91, level: 2, title: "Why Is the Bed in the Pond?", how: "", inspired: "Felix Gear Wars" },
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

    // the bear in his bed: (0,0) is the middle of the mattress
    const bed = (x, y, z, a, mood) => { const p = pen(x, y, z, a); let o = "";
      o += p.S([[96, 40], [96, -110], [112, -126], [128, -110], [128, 40]], W.edge) + p.E(112, -130, 12, 12, W.bold);
      // bear
      o += p.E(36, -84, 17, 17) + p.E(36, -84, 8, 8, W.fine) + p.E(94, -84, 17, 17) + p.E(94, -84, 8, 8, W.fine);
      o += p.S([[10, -10], [22, -34], [106, -34], [118, -10]], W.part) + p.E(65, -52, 40, 36, W.edge) + p.E(65, -38, 19, 15) + p.E(65, -45, 7, 5, W.bold) + p.L([[65, -40], [65, -34]]);
      if (mood === "sleep") o += p.L([[42, -58], [50, -55], [57, -58]], W.part) + p.L([[73, -58], [80, -55], [88, -58]], W.part) + p.L([[57, -30], [65, -27], [73, -30]]);
      else o += p.E(50, -60, 8, 9, W.small) + p.E(80, -60, 8, 9, W.small) + p.D(49, -59, 3.5) + p.D(79, -59, 3.5) + p.E(65, -29, 6, 5, W.small);
      o += p.S([[36, -76], [48, -96], [78, -100], [112, -112], [134, -92], [116, -98], [94, -82], [66, -86]], W.bold) + p.E(137, -88, 9, 9);
      o += p.S([[-112, -18], [-60, -36], [0, -24], [60, -30], [100, -18], [100, 20], [-112, 20]], W.edge) + p.L([[-112, -2], [-40, -10], [30, 0], [100, -4]], W.part);
      for (const [u, v] of [[-84, -14], [-20, -14], [48, -12]]) o += p.S(k.heartPts(u, v, 9), W.small);
      for (const [u, v] of [[-52, 8], [14, 10], [76, 8]]) o += p.S(k.gearPts(u, v, 9, 8), W.fine, H);
      o += p.E(14, -30, 14, 10) + p.E(104, -26, 14, 10);
      o += p.S([[-126, 18], [128, 18], [128, 44], [-126, 44]], W.edge, H) + p.S([[-128, -54], [-112, -54], [-112, 66], [-128, 66]], W.edge, H) + p.E(-120, -58, 11, 11, W.bold) + p.S([[108, 40], [124, 40], [124, 66], [108, 66]], W.bold, H);
      return o; };
    const Hf = Object.assign({ soft: false }, faint);
    const scene = x => L([[x + 2, 416], [x + 80, 412], [x + 160, 418], [x + 238, 414]], W.part, faint) + L([[x + 164, 262], [x + 220, 262], [x + 220, 318], [x + 164, 318], [x + 164, 262]], W.part, Hf) + L([[x + 192, 262], [x + 192, 318]], W.part, Hf) + L([[x + 164, 290], [x + 220, 290]], W.part, Hf);
    panels();
    s += bed(122, 388, 0.46, 0, "sleep") + k.text(112, 318, "z", { size: 22, font: "gear" }) + k.text(130, 298, "z", { size: 28, font: "gear" });
    s += bed(676, 374, 0.46, -16) + L([[590, 376], [574, 374]]) + L([[592, 392], [572, 394]]) + L([[598, 410], [582, 416]]);

    s += frame() + four();
    // the hill, with two wheel tracks coming down it
    s += L([[52, 560], [130, 596], [190, 668], [214, 750], [262, 806]], W.bold);
    for (const d of [0, 30]) s += L([[54, 590 + d], [120, 624 + d], [168, 690 + d], [192, 762 + d], [226, 806 + d]], W.part, { dash: "12 8" });
    s += L([[262, 806], [340, 798], [520, 806], [660, 796], [798, 806]], W.part);
    // trees on the bank
    for (const [x, y, z] of [[610, 798, 1], [700, 800, 1.3]]) s += S([[x - 5 * z, y], [x - 4 * z, y - 40 * z], [x + 4 * z, y - 40 * z], [x + 5 * z, y]], W.part, H) + S([[x - 34 * z, y - 36 * z], [x, y - 120 * z], [x + 34 * z, y - 36 * z]], W.bold, H) + L([[x - 16 * z, y - 62 * z], [x, y - 54 * z], [x + 16 * z, y - 62 * z]], W.fine);
    const wave = (x, y, n) => { const p = []; for (let i = 0; i <= n * 12; i++) p.push([x + i * 2.6, y - 6 * Math.abs(Math.sin(i / 12 * Math.PI))]); return L(p, W.part, H); };
    s += bed(440, 862, 1.5, -4);
    // water over the legs of the bed
    s += S(k.smooth([[232, 924], [258, 915], [290, 912], [330, 924], [370, 930], [420, 918], [468, 916], [520, 928], [570, 928], [620, 912], [660, 908], [700, 920], [726, 928]]).concat([[720, 1000], [232, 1000]]), W.part, H);
    s += L([[232, 922], [180, 946], [176, 982], [232, 1000], [720, 1000], [772, 978], [766, 938], [720, 926]], W.bold);
    s += wave(262, 952, 3) + wave(420, 966, 4) + wave(600, 950, 3) + wave(330, 988, 3) + wave(540, 990, 3) + L(k.earc(250, 926, 30, 8, 0, 180), W.fine) + L(k.earc(640, 918, 34, 9, 0, 180), W.fine);
    // a slipper boat, a duck with a nightcap on
    s += S([[300, 966], [316, 952], [346, 954], [354, 942], [372, 948], [384, 966], [360, 978], [320, 978]], W.part) + L([[324, 964], [340, 968], [356, 962]], W.fine);
    s += S([[662, 962], [668, 938], [690, 944], [698, 930], [694, 912], [712, 902], [726, 914], [724, 926], [740, 930], [724, 936], [720, 962], [694, 974]], W.part) + k.dot(713, 915, 3, k.INK) + L([[674, 950], [692, 958], [710, 950]], W.fine);
    // clue: a cart wheel and gear that have come off
    s += E(116, 880, 42, 42, W.edge) + E(116, 880, 31, 31) ; for (let a = 0; a < 180; a += 45) s += L([[116 - 31 * Math.cos(k.deg(a)), 880 - 31 * Math.sin(k.deg(a))], [116 + 31 * Math.cos(k.deg(a)), 880 + 31 * Math.sin(k.deg(a))]], W.part);
    s += E(116, 880, 9, 9) + S(k.gearPts(170, 920, 20, 8), W.part, H) + k.dot(170, 920, 4, k.INK);
    // clue: balloons still tied to the bedpost
    s += L([[606, 660], [618, 640], [640, 590]], W.fine) + L([[606, 662], [650, 670], [690, 636]], W.fine);
    for (const [x, y] of [[646, 560], [704, 610]]) s += E(x, y, 27, 32, W.bold) + S([[x - 5, y + 31], [x + 5, y + 31], [x + 7, y + 39], [x - 7, y + 39]], W.small, H) + L(k.earc(x, y, 17, 21, 190, 250), W.fine);
    // clue: a frog with a rope in its mouth
    s += S([[90, 990], [86, 966], [100, 956], [108, 944], [122, 952], [134, 944], [142, 958], [154, 968], [150, 990]], W.part) + eye(108, 952, 7) + eye(134, 952, 7) + L([[96, 974], [120, 982], [146, 972]], W.part) + L([[146, 974], [190, 996], [236, 960]], W.part);
    for (const [x, y] of [[60, 1006], [200, 860], [300, 802], [750, 790]]) s += tuft(x, y);
    return s;
  }
};
