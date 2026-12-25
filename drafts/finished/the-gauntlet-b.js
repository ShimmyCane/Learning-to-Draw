// Gloves for an Octopus (finished): an octopus in a tin helmet is being fitted with eight gloves under the sea.
// Two gloves are finished, three are blank to design, three are only dotted to trace.
module.exports = {
  rc: { cat: "K", type: 94, level: 2, title: "Gloves for an Octopus", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const { WT } = k;
    let s = "";
    const S = (p, w = WT.part, o = {}) => k.solid(p, Object.assign({ w }, o));
    const L = (p, w = WT.part, o = {}) => k.line(p, Object.assign({ w }, o));
    const E = (x, y, rx, ry, w = WT.part, o = {}) => S(k.earc(x, y, rx, ry, 0, 360, 36), w, o);
    const D = (x, y, r) => k.dot(x, y, r, k.INK);
    const hard = { soft: false };

    // ---- an arm: a tapering ribbon with suckers down one side ----
    const arm = (keys, widths, side, n = 10, from = 0.12, to = 0.9) => {
      let o = S(k.ribbon(keys, widths), WT.edge);
      const sp = k.smooth(keys, 24);
      const len = [0];
      for (let i = 1; i < sp.length; i++) len.push(len[i - 1] + Math.hypot(sp[i][0] - sp[i - 1][0], sp[i][1] - sp[i - 1][1]));
      const total = len[len.length - 1];
      let d = total * from, j = 1;
      while (d < total * to) {
        while (len[j] < d) j++;
        const t = j / 24, a = Math.min(widths.length - 1, Math.floor(t)), b = Math.min(widths.length - 1, a + 1);
        const hw = widths[a] + (widths[b] - widths[a]) * (t - a);
        const p = sp[j], q = sp[j - 1], l = Math.hypot(p[0] - q[0], p[1] - q[1]) || 1, ux = (p[0] - q[0]) / l, uy = (p[1] - q[1]) / l;
        const nx = -uy * side, ny = ux * side, r = Math.max(2.6, hw * 0.34), off = hw - r * 0.85;
        const c = [p[0] + nx * off, p[1] + ny * off], ring = [], inner = [];
        for (let g = 0; g < 360; g += 24) {
          const cg = Math.cos(g * Math.PI / 180), sg = Math.sin(g * Math.PI / 180);
          ring.push([c[0] + ux * cg * r + nx * sg * r * 0.72, c[1] + uy * cg * r + ny * sg * r * 0.72]);
          inner.push([c[0] + ux * cg * r * 0.45 + nx * sg * r * 0.3, c[1] + uy * cg * r * 0.45 + ny * sg * r * 0.3]);
        }
        o += S(ring, WT.small);
        if (r > 5) o += L(inner, WT.fine, { close: true });
        d += r * 2.35;
      }
      return o;
    };

    // ---- a glove, in its own frame: origin at the cuff mouth, x toward the fingers, thumb on the -y side ----
    const frame = (cx, cy, deg, flip) => {
      const a = deg * Math.PI / 180, c = Math.cos(a), n = Math.sin(a);
      return (x, y) => [cx + c * x * 1.06 - n * y * flip * 1.06, cy + n * x * 1.06 + c * y * flip * 1.06];
    };
    const P = (T, a) => a.map(q => T(q[0], q[1]));
    // eight different shapes; each begins and ends at the cuff
    const thumbPts = [[50, -26], [60, -54], [78, -72], [98, -78], [113, -72], [114, -60], [104, -52], [100, -40], [98, -28]];
    const fingers = [[36, -30], [56, -40], [66, -58], [80, -72], [92, -70], [91, -56], [82, -44], [100, -47], [130, -50], [144, -43], [138, -32], [108, -27], [138, -25], [158, -18], [160, -6], [146, -1], [112, -2], [142, 4], [158, 11], [156, 23], [140, 25], [108, 21], [128, 29], [140, 39], [132, 49], [112, 47], [84, 45], [56, 42], [36, 31]];
    const SHAPES = [
      fingers,                                                                                                                      // knight's gauntlet
      [[36, -31], [56, -42], [80, -49], [108, -51], [134, -42], [149, -23], [152, 2], [142, 27], [120, 44], [92, 49], [66, 43], [48, 35], [36, 31]],   // mitten
      fingers,                                                                                                                      // five fingers
      [[36, -30], [54, -48], [88, -63], [128, -61], [152, -42], [160, -10], [154, 24], [134, 48], [100, 56], [64, 48], [36, 31]],     // boxing glove
      [[36, -30], [60, -50], [100, -64], [138, -54], [160, -28], [163, -12], [146, -20], [120, -18], [90, -4], [118, 6], [142, 18], [158, 20], [142, 40], [112, 52], [70, 46], [36, 31]],   // pincer
      [[36, -30], [62, -42], [96, -56], [128, -63], [154, -62], [132, -44], [106, -24], [132, -17], [163, -1], [132, 12], [106, 17], [128, 34], [146, 56], [118, 54], [92, 48], [62, 44], [36, 31]],   // three claws
      [[36, -28], [66, -36], [94, -44], [114, -58], [126, -72], [142, -71], [147, -57], [135, -47], [116, -32], [106, -17], [134, -13], [149, -18], [163, -7], [163, 8], [149, 16], [134, 9], [106, 12], [116, 27], [133, 40], [145, 52], [140, 67], [124, 68], [114, 56], [94, 41], [64, 39], [36, 31]],   // frog
      [[36, -30], [70, -44], [108, -60], [142, -63], [162, -52], [152, -38], [164, -22], [151, -9], [157, 8], [141, 16], [139, 31], [116, 35], [88, 43], [60, 41], [36, 31]]   // flipper
    ];
    const cuffPts = [[-6, -46], [8, -42], [22, -37], [39, -31], [40, 0], [39, 31], [22, 37], [8, 42], [-6, 46], [-13, 24], [-15, 0], [-13, -24]];
    const bandPts = [[34, -34], [46, -35], [50, 0], [46, 35], [34, 34], [38, 0]];
    const outline = (T, i) => k.smooth(P(T, SHAPES[i]), 8);
    const glove = (T, i) => (i === 1 ? S(P(T, thumbPts), WT.edge) : "") + S(outline(T, i), WT.edge, hard) + S(P(T, cuffPts), WT.edge) + S(P(T, bandPts), WT.part);
    // white inside so the arm vanishes into it; the cuff is already drawn, the child traces the hand
    const dottedGlove = (T, i) => S(outline(T, i), 0.1, { c: "none", soft: false }) + k.dotted(outline(T, i), 11, 2.5) + S(P(T, cuffPts), WT.edge) + S(P(T, bandPts), WT.part);

    // ---- far sea: bubbles and two little fish ----
    const bubble = (x, y, r) => L(k.circ(x, y, r), WT.small, { close: true }) + L(k.earc(x, y, r * 0.62, r * 0.62, 190, 265), WT.fine);
    [[292, 232, 13], [308, 207, 7], [276, 202, 5], [558, 224, 10], [576, 248, 6], [72, 420, 9], [88, 398, 5], [778, 640, 10], [764, 614, 6], [774, 418, 7]].forEach(b => { s += bubble(...b); });
    const fish = (x, y, d, z) => {
      const p = (a, b) => [x + a * d * z, y + b * z];
      return S([p(-20, 0), p(-32, -11), p(-30, 0), p(-32, 11)], WT.small, hard) +
        S([p(24, 0), p(12, -11), p(-4, -12), p(-20, 0), p(-4, 12), p(12, 11)], WT.part, { close: true }) +
        D(...p(14, -3), 2.4) + L([p(6, -9), p(3, 0), p(6, 9)], WT.fine) + L([p(24, 2), p(17, 4)], WT.fine);
    };
    s += fish(618, 212, -1, 0.9) + fish(232, 222, 1, 0.7);

    // ---- the sea floor ----
    const sand = [[50, 958], [110, 948], [180, 966], [250, 980], [340, 986], [430, 976], [520, 988], [610, 978], [680, 958], [740, 950], [800, 962]];
    s += L(sand, WT.bold);
    [[150, 996], [176, 1006], [222, 1002], [396, 1004], [414, 1012], [452, 1000], [604, 1006], [640, 1000], [662, 1012], [126, 1012], [372, 1014], [770, 1008]].forEach(([x, y], i) => {
      s += L(k.earc(x, y, 3 + i % 3, 2, 0, 360, 12), WT.fine, { close: true });
    });
    const weed = (x, y, h, sway, wd) => {
      const keys = [[x, y], [x + sway, y - h * 0.3], [x - sway * 0.6, y - h * 0.62], [x + sway * 0.7, y - h]];
      return S(k.ribbon(keys, [wd, wd * 0.95, wd * 0.7, 1]), WT.part) + L(k.smooth(keys, 8).slice(1, -3), WT.fine);
    };
    s += weed(64, 960, 92, 9, 8) + weed(92, 956, 58, -8, 6) + weed(785, 960, 98, -9, 8) + weed(758, 956, 60, 8, 6);
    // a gear that sank long ago
    s += S(k.gearPts(204, 964, 25, 10), WT.part, hard) + E(204, 964, 17, 17, WT.small) + E(204, 964, 5, 5, WT.small);
    [0, 120, 240].forEach(g => { const c = Math.cos(g * Math.PI / 180), n = Math.sin(g * Math.PI / 180); s += L([[204 + c * 6, 964 + n * 6], [204 + c * 16, 964 + n * 16]], WT.small); });
    s += S([[150, 986], [175, 977], [200, 982], [232, 975], [262, 988]], WT.part, { close: false });

    // ---- the eight arms (far ones first) ----
    const G = [
      [222, 366, -132, -1], [628, 366, -48, 1], [230, 535, 184, -1], [622, 535, -4, 1],
      [222, 704, 154, -1], [628, 704, 26, 1], [342, 832, 108, -1], [508, 832, 72, 1]
    ];
    const back = (i, d) => { const [x, y, g] = G[i], a = g * Math.PI / 180; return [x - Math.cos(a) * d, y - Math.sin(a) * d]; };
    const into = (i, d) => back(i, -d);
    const keysFor = [
      [[372, 456], [316, 458], [272, 434]],
      [[478, 456], [534, 458], [578, 434]],
      [[366, 484], [314, 520]],
      [[484, 484], [536, 520]],
      [[374, 500], [346, 584], [308, 650]],
      [[476, 500], [504, 584], [542, 650]],
      [[402, 500], [376, 605], [384, 708]],
      [[448, 500], [474, 605], [466, 708]]
    ];
    const state = ["gauntlet", "mitten", "blank", "blank", "dots", "dots", "blank", "dots"];   // two finished, three to design, three to trace
    const sucker = [-1, 1, -1, 1, -1, 1, -1, 1];
    [6, 7, 4, 5, 2, 3, 0, 1].forEach(i => {
      {
        const keys = keysFor[i].concat([back(i, 40), into(i, 12)]);
        const w = keys.map((_, j) => 31 - 13 * j / (keys.length - 1));
        s += arm(keys, w, sucker[i], 10, 0.1, 0.86);
      }
    });

    // ---- the gloves ----
    G.forEach((g, i) => {
      const T = frame(...g);
      if (state[i] === "dots") { s += dottedGlove(T, i); return; }
      s += glove(T, i);
      if (state[i] === "gauntlet") {                   // finished: jointed armour on every finger
        const plate = (x, y, w) => L(P(T, [[x - 3, y - w], [x + 3, y], [x - 3, y + w]]), WT.part) + L(P(T, [[x - 8, y - w + 1], [x - 2, y], [x - 8, y + w - 1]]), WT.fine);
        [[114, -38, 10], [130, -39, 9], [120, -13, 11], [140, -11, 8], [120, 10, 9], [140, 14, 8], [114, 33, 9]].forEach(a => { s += plate(...a); });
        s += L(P(T, [[68, -48], [77, -46], [84, -45]]), WT.part) + L(P(T, [[74, -60], [84, -57], [91, -56]]), WT.part);
        s += L(P(T, [[96, -47], [108, -27], [112, -2], [108, 21], [98, 45]]), WT.part);
        [-34, -13, 9, 32].forEach(y => { const c = T(92, y); s += E(c[0], c[1], 8, 8, WT.part) + L(k.earc(c[0], c[1], 4, 4, 170, 280), WT.fine); });
        [-24, -8, 8, 24].forEach(y => { s += L(k.circ(...T(62, y), 2.8), WT.small, { close: true }); });
        const c = T(13, 0);
        s += S(k.gearPts(c[0], c[1], 13, 9), WT.part, hard) + E(c[0], c[1], 5, 5, WT.small);
        [-30, 30].forEach(y => { s += L(k.circ(...T(6, y), 3), WT.small, { close: true }); });
      }
      if (state[i] === "mitten") {                     // finished: knitted, striped, with a pompom
        const stripe = (x, z) => L(P(T, [[x, -z], [x + 3, -z * 0.5], [x + 5, 0], [x + 3, z * 0.5], [x, z]]), WT.part);
        s += stripe(62, 45) + stripe(72, 47) + stripe(122, 43) + stripe(132, 39);
        s += L(P(T, [[82, -46], [96, -34], [86, -23], [100, -12], [88, 0], [101, 12], [86, 23], [97, 35], [83, 46]]), WT.part, hard);
        [[108, -28], [112, -9], [113, 11], [108, 29]].forEach(([x, y]) => { s += S(k.heartPts(...T(x, y), 6), WT.small); });
        [-30, -19, -8, 3, 14, 25].forEach(y => { s += L(P(T, [[-9, y * 1.25], [34, y]]), WT.fine, hard); });
        s += L(P(T, [[76, -58], [90, -58], [96, -71]]), WT.fine) + L(P(T, [[82, -68], [84, -48]]), WT.fine);
        const q = T(4, 50);
        s += L(P(T, [[18, 40], [8, 48]]), WT.small);
        const pom = []; for (let a = 0; a < 9; a++) for (let j = 0; j <= 6; j++) { const g = (a + j / 6) * Math.PI * 2 / 9, r = 12.5 + 4 * Math.sin(Math.PI * j / 6); pom.push([q[0] + r * Math.cos(g), q[1] + r * Math.sin(g)]); }
        s += S(pom, WT.part, hard) + L(k.earc(q[0], q[1], 6, 6, 20, 200), WT.fine);
      }
      if (i === 2) s += k.dotted(k.heartPts(...T(70, 4), 19), 9, 2);
      if (i === 3) {                                   // the boxing glove's thumb and laces; stripes to start
        s += L(P(T, [[50, -24], [76, -34], [112, -32], [130, -16], [124, -2], [108, -2], [96, -14], [62, -16]]), WT.part);
        [-22, -8, 6, 20].forEach(y => { s += L(P(T, [[2, y], [18, y + 10]]), WT.small, hard) + L(P(T, [[18, y], [2, y + 10]]), WT.small, hard); });
        s += k.dotted(k.smooth(P(T, [[100, 8], [130, 4], [155, 10]]), 8), 9, 2) + k.dotted(k.smooth(P(T, [[90, 30], [120, 28], [147, 32]]), 8), 9, 2);
      }
      if (i === 2) [-38, -13, 11, 34].forEach(y => { s += L(P(T, [[108, y - 9], [103, y], [108, y + 9]]), WT.fine); });
      if (i === 6) { const p = k.starPts(...T(74, 2), 25, 11); s += k.dotted(p.concat([p[0]]), 8, 2); [[136, -59], [151, 0], [130, 55]].forEach(([x, y]) => { s += L(k.circ(...T(x, y), 7), WT.small, { close: true }); }); }
    });

    // ---- the head ----
    // a big round mantle, scalloped into a web between the arms
    const dome = k.smooth([[334, 500], [322, 462], [326, 424], [312, 382], [311, 326], [334, 272], [377, 240], [425, 231], [473, 240], [516, 272], [539, 326], [538, 382], [524, 424], [528, 462], [516, 500]], 10);
    const web = [];
    for (let i = 0; i < 4; i++) { const x0 = 516 - i * 45.5, x1 = x0 - 45.5; for (let j = 1; j <= 10; j++) web.push([x0 + (x1 - x0) * j / 10, 500 + 20 * Math.sin(Math.PI * j / 10)]); }
    s += S(dome.concat(web), WT.edge, hard);
    [[350, 320, 7], [362, 303, 4], [339, 344, 3], [498, 317, 7], [510, 340, 3.5], [484, 301, 4]].forEach(([x, y, r]) => { s += E(x, y, r, r * 0.8, WT.fine); });
    s += L([[326, 404], [336, 444], [352, 474]], WT.fine) + L([[524, 404], [514, 444], [498, 474]], WT.fine);
    // eyes
    [-1, 1].forEach(d => {
      const x = 425 + d * 46;
      s += E(x, 376, 34, 38, WT.bold) + E(x - d * 5, 384, 19, 22, WT.part) + D(x - d * 6, 386, 12) + k.dot(x - d * 6 - 4, 380, 4.5, "#fff") + k.dot(x - d * 6 + 4, 392, 2, "#fff");
      s += L([[x - 36, 362], [x - 18, 344], [x + 2, 339], [x + 20, 344], [x + 36, 360]], WT.bold);
      s += L([[x - d * 14, 322], [x + d * 2, 317], [x + d * 20, 323]], WT.bold);
      [0, 1, 2].forEach(j => { s += L([[x + d * (6 + j * 9), 434], [x + d * (2 + j * 9), 446]], WT.fine, hard); });
    });
    s += L([[396, 438], [408, 452], [425, 458], [442, 452], [454, 438]], WT.bold) + L([[391, 441], [399, 434]], WT.part) + L([[459, 441], [451, 434]], WT.part);
    // a tin helmet with a plume
    s += S(k.ribbon([[428, 232], [442, 213], [472, 208], [500, 219], [510, 244]], [4, 10, 12, 9, 1]), WT.part);
    s += L([[432, 229], [448, 215], [473, 212], [495, 222], [507, 241]], WT.fine);
    [[452, 214, 447, 202], [472, 212, 472, 196], [491, 221, 499, 209]].forEach(([a, b, c, d]) => { s += L([[a, b], [c, d + 4]], WT.fine); });
    s += S([[357, 286], [362, 260], [384, 238], [408, 228], [425, 226], [442, 228], [466, 238], [488, 260], [493, 286], [460, 277], [425, 273], [390, 277]], WT.edge);
    s += L([[425, 228], [425, 272]], WT.part) + S([[350, 290], [388, 278], [425, 274], [462, 278], [500, 290], [497, 301], [462, 290], [425, 286], [388, 290], [353, 301]], WT.bold);
    [371, 398, 452, 479].forEach((x, i) => { s += L(k.circ(x, i === 0 || i === 3 ? 289 : 282, 2.8), WT.small, { close: true }); });
    s += S(k.gearPts(398, 255, 10, 8), WT.small, hard) + E(398, 255, 3.5, 3.5, WT.small) + L([[444, 240], [462, 248], [474, 262]], WT.fine);

    // ---- a crab waiting for two very small gloves ----
    const crab = (x, y) => {
      let o = "";
      [-1, 1].forEach(d => {
        [0, 1, 2].forEach(j => { o += L([[x + d * 26, y + 2 + j * 5], [x + d * (44 + j * 3), y - 1 + j * 9], [x + d * (48 + j * 3), y + 12 + j * 9]], WT.part, hard); });
        o += S(k.ribbon([[x + d * 27, y - 6], [x + d * 45, y - 14], [x + d * 46, y - 29]], [7, 6, 5]), WT.part);
        const q = (a, b) => [x + d * (46 + a), y - 36 + b];
        o += S([q(-7, 8), q(-13, -4), q(-9, -17), q(0, -23), q(-1, -10), q(6, -5), q(11, -18), q(15, -4), q(10, 8), q(1, 11)], WT.part);
        o += L([[x + d * 10, y - 16], [x + d * 13, y - 34]], WT.part) + E(x + d * 13, y - 39, 7, 7, WT.part) + D(x + d * 12, y - 38, 3);
      });
      o += S([[x - 32, y], [x - 24, y - 14], [x, y - 20], [x + 24, y - 14], [x + 32, y], [x + 20, y + 14], [x, y + 17], [x - 20, y + 14]], WT.bold);
      o += L([[x - 8, y - 2], [x, y + 4], [x + 8, y - 2]], WT.part) + L(k.earc(x - 18, y - 2, 4, 3, 0, 360, 12), WT.fine, { close: true }) + L(k.earc(x + 18, y - 2, 4, 3, 0, 360, 12), WT.fine, { close: true });
      return o;
    };
    s += crab(704, 958);
    // his two new mittens, laid out to try
    const tiny = (x, y, d) => {
      const q = (a, b) => [x + a * d, y + b];
      return S(k.smooth([q(-9, 14), q(-11, 2), q(-9, -11), q(-1, -17), q(8, -12), q(9, -2), q(11, 1), q(16, -4), q(20, 1), q(16, 9), q(10, 12), q(9, 15)], 6), WT.part) + S([q(-12, 13), q(12, 14), q(11, 22), q(-12, 21)], WT.part, hard) + L([q(-5, -5), q(3, 1), q(-5, 6)], WT.fine);
    };
    s += tiny(622, 994, -1) + tiny(656, 996, 1);

    // ---- a starfish and a shell ----
    const sx = 118, sy = 984, star = [];
    for (let i = 0; i < 5; i++) {
      const a = (-80 + i * 72) * Math.PI / 180, b = a + 36 * Math.PI / 180;
      star.push([sx + 30 * Math.cos(a - 0.09), sy + 26 * Math.sin(a - 0.09)], [sx + 30 * Math.cos(a + 0.09), sy + 26 * Math.sin(a + 0.09)], [sx + 12 * Math.cos(b), sy + 11 * Math.sin(b)]);
    }
    s += S(star, WT.part) + D(sx - 5, sy - 3, 2) + D(sx + 5, sy - 3, 2) + L([[sx - 4, sy + 3], [sx, sy + 6], [sx + 4, sy + 3]], WT.fine);
    const shell = (x, y) => {
      let o = S([[x - 8, y], [x - 28, y - 14], [x - 24, y - 27], [x - 12, y - 35], [x, y - 37], [x + 12, y - 35], [x + 24, y - 27], [x + 28, y - 14], [x + 8, y]], WT.part);
      [[-20, -24], [-10, -32], [0, -35], [10, -32], [20, -24]].forEach(([a, b]) => { o += L([[x, y - 2], [x + a, y + b]], WT.fine); });
      return o + S([[x - 11, y - 2], [x + 11, y - 2], [x + 13, y + 6], [x - 13, y + 6]], WT.small, hard);
    };
    s += shell(425, 964);
    return s;
  }
};
