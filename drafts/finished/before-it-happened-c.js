/* What a Day! (rough C). The knight comes home covered in clues and remembers: a huge thought cloud,
   empty, for where he has been. A thought cloud means "earlier" with no numbers or arrows. */
module.exports = {
  rc: { cat: "K", type: 94, level: 2, title: "What a Day!", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const { WT, INK } = k, H = { soft: false };
    let s = "";
    const S = (p, w = WT.edge, o = {}) => k.solid(p, Object.assign({ w }, o));
    const L = (p, w = WT.part, o = {}) => k.line(p, Object.assign({ w }, o));
    const F = (p, o = {}) => L(p, WT.fine, o), PV = { c: k.PREV };
    // home: the doorway behind, and the floorboards
    s += L([[120, 1015], [120, 700], [150, 640], [210, 612]], WT.part, PV) + L([[140, 1015], [140, 710], [165, 660], [215, 634]], WT.fine, PV);
    s += L([[730, 1015], [730, 690], [705, 640], [660, 615]], WT.part, PV) + L([[710, 1015], [710, 700], [690, 662], [650, 637]], WT.fine, PV);
    for (const y of [965, 995]) s += F([[140, y], [710, y]], PV);
    // the cloud: a ring of bumps
    const pts = [], cx = 425, cy = 395, n = 14;
    for (let i = 0; i < n; i++) {
      const a = i / n * Math.PI * 2, b = (i + 1) / n * Math.PI * 2, m = (a + b) / 2;
      pts.push([cx + 325 * Math.cos(a), cy + 165 * Math.sin(a)], [cx + 362 * Math.cos(m), cy + 196 * Math.sin(m)]);
    }
    s += S(pts, WT.edge);
    s += S(k.circ(575, 620, 25), WT.bold) + S(k.circ(535, 668, 15), WT.bold);
    // legs: one foot stuck in a pot
    s += S([[330, 910], [372, 910], [372, 975], [330, 975]], WT.edge, H) + S(k.earc(336, 988, 46, 20, 0, 360));
    s += S([[428, 910], [470, 910], [470, 945], [428, 945]], WT.edge, H);
    s += S([[418, 940], [485, 940], [500, 965], [490, 1005], [415, 1005], [402, 965]]) + S([[405, 935], [498, 935], [498, 950], [405, 950]], WT.bold, H);
    // body and arms
    s += S(k.ribbon([[325, 825], [265, 860], [245, 915]], [24, 21, 18]), WT.bold) + S(k.ribbon([[475, 825], [540, 850], [585, 815]], [24, 21, 18]), WT.bold);
    s += S([[320, 795], [480, 795], [495, 915], [305, 915]], WT.edge, H) + L([[309, 885], [491, 885]], WT.bold, H);
    s += S(k.circ(243, 927, 24), WT.bold) + S(k.circ(592, 806, 24), WT.bold);
    // helmet
    s += S([[322, 800], [322, 715], [350, 672], [400, 655], [450, 672], [478, 715], [478, 800]], WT.edge);
    s += S([[340, 720], [460, 720], [460, 755], [340, 755]], WT.bold, H) + k.dot(372, 737, 7, INK) + k.dot(428, 737, 7, INK);
    s += L([[380, 780], [420, 780]], WT.bold);
    // clue: a fish flapping on his head
    s += S([[350, 645], [385, 618], [440, 622], [478, 645], [515, 615], [512, 685], [478, 658], [440, 678], [385, 678]], WT.edge);
    s += k.dot(382, 642, 6, INK) + L([[405, 628], [412, 648], [405, 670]], WT.bold);
    // clue: a leafy branch stuck in his belt
    s += L([[345, 885], [255, 800], [185, 755]], WT.edge);
    for (const [x, y, a] of [[190, 728, -70], [222, 800, 160], [250, 768, -50], [178, 775, 140]]) {
      const c = Math.cos(a / 57.3), q = Math.sin(a / 57.3);
      s += S([[-30, 0], [0, -17], [30, 0], [0, 17]].map(([u, v]) => [x + u * c - v * q, y + u * q + v * c]), WT.bold);
    }
    // clue: a crab hanging on to his hand
    s += S(k.earc(668, 800, 48, 34, 0, 360));
    for (const x of [650, 686]) s += L([[x, 770], [x, 748]], WT.bold) + S(k.circ(x, 742, 9), WT.bold);
    s += S([[622, 798], [590, 778], [612, 800], [588, 826], [626, 812]], WT.bold, H);
    for (const x of [648, 672, 696]) s += L([[x, 832], [x + 18, 866]], WT.bold);
    // puddle and drips
    s += L(k.earc(360, 1000, 150, 16, 20, 160), WT.part);
    for (const [x, y] of [[520, 905], [290, 700], [545, 960]]) s += S([[x, y - 20], [x + 10, y], [x, y + 10], [x - 10, y]], WT.bold);
    // armour: rivets, plates and patches
    for (const x of [338, 366, 434, 462]) s += S(k.circ(x, 900, 4), WT.small);
    for (const y of [738, 790]) for (const x of [331, 469]) s += S(k.circ(x, y, 3.5), WT.small);
    s += F([[400, 800], [400, 880]]) + F(k.starPts(355, 840, 22, 9), { close: true }) + L([[428, 830], [468, 828], [470, 862], [430, 864]], WT.small, { close: true, soft: false });
    for (const x of [436, 448, 460]) s += F([[x, 825], [x, 836]]);
    for (const x of [371, 385, 399, 413]) s += F([[x, 774], [x, 788]]);
    // fish scales
    for (const [x, y] of [[440, 650], [460, 662], [438, 668]]) s += F(k.earc(x, y, 9, 8, 100, 260));
    // muddy footprints coming in
    for (const [x, y] of [[668, 985], [705, 955], [745, 985]]) { s += S(k.earc(x, y, 16, 10, 0, 360), WT.small); for (const d of [-9, 0, 9]) s += S(k.circ(x + 19, y + d * 0.8, 3), WT.fine); }
    // the cat who wants the fish
    s += S(k.ribbon([[92, 990], [60, 968], [62, 925], [80, 908]], [10, 8, 6, 4]), WT.part);
    s += S([[88, 1005], [92, 940], [120, 912], [158, 915], [176, 945], [178, 1005]], WT.bold) + S([[112, 920], [106, 862], [128, 878], [150, 876], [174, 860], [170, 918], [142, 932]], WT.bold);
    for (const x of [130, 156]) s += S(k.circ(x, 896, 8), WT.small) + k.dot(x + 2, 893, 3.5, INK);
    s += F([[140, 910], [146, 914], [152, 909]]); for (const d of [-1, 1]) for (const j of [0, 7]) s += F([[143 + d * 10, 912 + j], [143 + d * 44, 906 + j * 2]]);
    for (const x of [112, 150]) s += S(k.earc(x, 1004, 15, 9, 0, 360), WT.part);
    return s;
  }
};
