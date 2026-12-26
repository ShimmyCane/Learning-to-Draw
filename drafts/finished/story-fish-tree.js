// Why Is a Fish in the Tree? 1: a hook from outside the picture. 3: a bird's feet. The child finishes both and draws 2.
module.exports = {
  rc: { cat: "K", type: 91, level: 2, title: "Why Is a Fish in the Tree?", how: "", inspired: "Felix Gear Wars" },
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

    // the fish: (0,0) is its middle, nose to the left
    const fish = (x, y, z, a, mood) => { const p = pen(x, y, z, a); let o = "";
      o += p.S([[68, -6], [122, -52], [112, -4], [126, 46], [68, 14]], W.bold) + p.L([[76, 0], [112, -36]], W.fine) + p.L([[76, 8], [114, 32]], W.fine);
      o += p.S([[-26, -48], [0, -80], [20, -64], [38, -74], [44, -40]], W.bold, H) + p.S([[-6, 42], [14, 70], [34, 46]], W.part, H);
      o += p.S([[-104, 0], [-84, -36], [-40, -54], [20, -48], [72, -10], [76, 12], [30, 46], [-34, 54], [-82, 36]], W.edge);
      o += p.L([[-40, -48], [-28, -18], [-28, 20], [-42, 50]], W.part);
      for (const [u, v] of [[-10, -24], [20, -20], [46, -8], [-4, 4], [26, 8], [-12, 30], [16, 32], [46, 18]]) o += p.L([[u - 8, v - 10], [u + 4, v - 4], [u + 4, v + 6], [u - 8, v + 11]], W.fine);
      o += p.E(-66, -14, 15, 16) + p.D(mood === "fly" ? -66 : -70, -12, 7);
      o += mood === "calm" ? p.L([[-100, 8], [-84, 18], [-70, 14]], W.part) : p.E(-90, 14, 9, 11);
      o += p.S([[-28, 12], [6, 2], [2, 26], [-24, 30]], W.part) + p.L([[-22, 18], [-2, 12]], W.fine);
      return o; };
    const wave = (x, y, n, o) => { const p = []; for (let i = 0; i <= n * 12; i++) p.push([x + i * 2.4, y - 6 * Math.abs(Math.sin(i / 12 * Math.PI))]); return L(p, W.part, Object.assign({ soft: false }, o)); };
    const scene = x => L([[x + 2, 396], [x + 70, 390], [x + 120, 400], [x + 150, 424], [x + 238, 420]], W.part, faint) + wave(x + 152, 434, 2, faint) + L([[x + 26, 394], [x + 28, 362]], W.part, faint) + L(k.smooth([[x + 14, 362], [x + 4, 346], [x + 12, 330], [x + 28, 322], [x + 46, 330], [x + 54, 348], [x + 42, 362], [x + 28, 358], [x + 14, 362]]), W.part, faint);
    panels();
    // 1: a worm on a hook comes down from outside the picture: who is holding the line?
    s += fish(135, 396, 0.55, 14, "fly") + wave(64, 432, 3) + wave(176, 438, 2) + E(70, 366, 5, 5, W.small) + E(80, 345, 3, 3, W.small);
    s += L([[236, 196], [230, 282]], W.part) + L([[230, 282], [230, 346], [220, 358], [208, 354], [204, 340], [211, 346]], W.bold, { soft: false });
    { const worm = [[206, 296], [222, 290], [234, 302], [230, 320], [222, 332], [232, 346], [250, 344]]; s += S(k.ribbon(worm, [10, 9, 8, 8, 8, 7, 4]), W.part); }
    s += L([[228, 312], [240, 316]], W.fine) + L([[216, 328], [228, 336]], W.fine) + L([[226, 344], [228, 356]], W.fine) + eye(207, 290, 4.5) + eye(216, 287, 4.5) + L([[202, 299], [206, 303], [212, 301]], W.small);
    // 3: a great bird has him: only its tummy and feet are in the picture
    s += fish(678, 372, 0.55, 8, "fly");
    for (const x of [650, 712]) {
      s += S([[x - 7, 250], [x + 7, 250], [x + 6, 318], [x - 6, 318]], W.bold, H);
      for (let y = 266; y < 310; y += 13) s += L([[x - 7, y], [x + 7, y + 3]], W.fine);
      for (const e of [-1, 1]) {
        s += S(k.ribbon([[x, 318], [x + e * 15, 322], [x + e * 23, 335], [x + e * 22, 348]], [8, 7, 6, 4]), W.part);
        s += S([[x + e * 18, 346], [x + e * 26, 345], [x + e * 16, 364]], W.small, H) + L([[x + e * 14, 318], [x + e * 19, 328]], W.fine);
      }
      s += S(k.circ(x, 318, 10, 24), W.part);
    }
    { const belly = [[610, 196], [612, 226]]; for (let i = 0; i < 6; i++) belly.push([620 + i * 25, 252 + 16 * Math.sin((i + 0.5) / 6 * Math.PI)], [633 + i * 25, 266 + 14 * Math.sin((i + 0.5) / 6 * Math.PI)]); belly.push([772, 230], [774, 196]); s += S(belly, W.edge); }
    for (const [x, y] of [[640, 222], [676, 232], [712, 228], [744, 216], [660, 250], [698, 254]]) s += L([[x - 12, y - 6], [x, y + 6], [x + 12, y - 6]], W.small);
    s += leaf(590, 312, 60, 1.3) + leaf(756, 318, 120, 1.1) + wave(590, 438, 3, faint) + E(652, 420, 4, 7, W.small) + E(682, 434, 3, 6, W.small);

    s += frame() + four();
    s += L([[52, 950], [220, 944], [420, 954], [540, 950]], W.bold);
    // the tree
    s += S([[300, 950], [336, 920], [344, 850], [338, 780], [300, 724], [232, 696], [246, 680], [318, 696], [360, 734], [380, 700], [370, 620], [392, 620], [406, 700], [420, 736], [470, 688], [556, 672], [562, 692], [492, 712], [434, 776], [428, 856], [442, 920], [480, 950], [420, 942], [390, 954], [356, 940]], W.edge);
    for (const q of [[[372, 760], [378, 830], [370, 900]], [[402, 780], [408, 850], [414, 920]], [[356, 810], [358, 870]]]) s += L(q, W.fine);
    s += E(388, 850, 9, 14, W.fine);
    const clump = (x, y, r) => { const p = []; for (let i = 0; i <= 60; i++) { const a = i / 60 * 2 * Math.PI, q = r * (1 + 0.12 * Math.abs(Math.sin(4.5 * a))); p.push([x + q * Math.cos(a), y + q * 0.7 * Math.sin(a)]); } return S(p, W.bold) + L(k.earc(x - 16, y - 8, 12, 9, 200, 340), W.fine) + L(k.earc(x + 14, y + 4, 12, 9, 200, 340), W.fine) + L(k.earc(x - 4, y + 20, 12, 9, 200, 340), W.fine); };
    s += clump(212, 660, 62) + clump(378, 580, 72) + clump(580, 650, 60);
    s += fish(412, 690, 1.3, -10);
    s += leaf(330, 620, 150, 1.2) + leaf(470, 640, 20, 1.2) + leaf(520, 760, 60) + leaf(270, 790, 200);
    // the pond
    s += S(k.smooth([[522, 958], [548, 932], [600, 920], [690, 916], [756, 926], [794, 952], [784, 984], [740, 1004], [670, 1010], [590, 1004], [540, 986], [522, 958]]), W.edge) + wave(560, 950, 3) + wave(660, 972, 4) + wave(590, 988, 2);
    for (const x of [760, 778]) s += L([[x, 944], [x + 4, 866]], W.part) + E(x + 4, 874, 6, 18, W.small);
    // clue: a fishing rod, its line up in the tree
    s += S(k.ribbon([[80, 950], [106, 840], [170, 766]], [5, 4, 2]), W.part) + E(98, 884, 13, 13) + k.dot(98, 884, 4, k.INK) + L([[170, 766], [222, 800], [262, 772], [300, 790]], W.fine) + L([[300, 790], [304, 806], [294, 812], [290, 802]], W.part);
    // clue: a tipped bucket by the rod
    s += S([[150, 942], [214, 926], [236, 978], [174, 996]], W.bold, H) + S(k.earc(152, 969, 14, 31, 0, 360).map(([x, y]) => [x + (y - 969) * 0.4, y]), W.part) + L([[150, 940], [190, 902], [236, 978]], W.small) + S(k.smooth([[132, 990], [104, 996], [112, 1008], [160, 1006], [156, 994], [132, 990]]), W.small);
    // clue: great feathers drifting down
    for (const [x, y, a, z] of [[660, 590, 35, 1], [720, 720, 120, 1.3], [610, 838, 160, 0.9]]) { const p = pen(x, y, z, a); s += p.S([[-40, 0], [-20, -13], [12, -14], [40, 0], [14, 10], [6, 4], [-2, 12], [-24, 9]], W.part) + p.L([[-52, 2], [30, 0]], W.small) + p.L([[-18, 1], [-8, -9]], W.fine) + p.L([[2, 1], [12, -9]], W.fine); }
    // the cat who would like to know too
    s += S([[462, 1002], [458, 966], [470, 946], [496, 946], [508, 966], [508, 1002]], W.part) + L([[506, 1000], [528, 996], [530, 974]], W.bold) + S([[460, 946], [456, 912], [472, 924], [494, 924], [510, 912], [506, 946], [484, 956]], W.bold) + eye(472, 936, 6) + eye(494, 936, 6) + L([[466, 948], [444, 946]], W.fine) + L([[500, 948], [522, 944]], W.fine);
    for (const [x, y] of [[70, 1000], [290, 990], [370, 1004]]) s += tuft(x, y);
    return s;
  }
};
