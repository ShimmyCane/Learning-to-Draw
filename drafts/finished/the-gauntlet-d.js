/* Inside the Iron Hand: a giant clockwork hand on the workbench, its front plate off.
   One finger is strung, one is dashed to trace, three are the child's; empty axles wait for gears. */
module.exports = {
  rc: { cat: "K", type: 93, level: 2, title: "Inside the Iron Hand", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const { WT, INK, PREV } = k;
    let s = "";
    const H = { soft: false };
    const S = (p, w = WT.part, o = {}) => k.solid(p, Object.assign({ w }, o));
    const L = (p, w = WT.small, o = {}) => k.line(p, Object.assign({ w }, o));
    const C = (x, y, r, w = WT.small) => S(k.circ(x, y, r, 30), w);
    const G = (p, w = WT.fine, o = {}) => L(p, w, Object.assign({ c: PREV }, o));
    const rivet = (x, y, r = 3.5) => C(x, y, r, WT.fine);
    const screw = (x, y, r = 6, a = 0.7) => C(x, y, r, WT.small) + L([[x - Math.cos(a) * r, y - Math.sin(a) * r], [x + Math.cos(a) * r, y + Math.sin(a) * r]], WT.fine, H);

    // ---- the workshop wall: a board of tools ----
    for (const [x0, x1] of [[50, 186], [640, 800]]) for (let y = 215; y < 520; y += 34) for (let x = x0 + 14; x < x1; x += 34) s += k.dot(x, y, 1.6, PREV);
    // spanner
    s += C(82, 232, 5, WT.fine);
    s += S([[72, 250], [66, 268], [72, 288], [82, 296], [82, 388], [72, 396], [66, 414], [74, 432], [82, 434], [80, 416], [89, 408], [98, 416], [96, 434], [106, 430], [112, 412], [106, 396], [96, 388], [96, 296], [106, 288], [112, 268], [106, 250], [96, 248], [98, 268], [89, 276], [80, 268], [82, 248]], WT.part);
    s += L([[89, 310], [89, 374]], WT.fine);
    // coil of spare string on a peg
    for (const [rx, ry, dy] of [[30, 38, 0], [25, 33, 3], [20, 27, 1]]) s += L(k.earc(146, 296 + dy, rx, ry, 0, 360), WT.small);
    s += S([[139, 252], [153, 252], [151, 266], [141, 266]], WT.part) + L([[120, 308], [116, 340], [124, 362], [118, 388]], WT.small);
    // hammer
    s += S([[706, 262], [716, 262], [718, 390], [722, 400], [720, 418], [702, 418], [700, 400], [704, 390]], WT.part);
    s += L([[702, 396], [720, 388]], WT.fine) + L([[701, 406], [721, 398]], WT.fine);
    s += S([[668, 234], [690, 230], [732, 232], [742, 236], [766, 232], [778, 240], [766, 248], [742, 260], [732, 264], [690, 264], [668, 260]], WT.bold, H) + L([[690, 231], [690, 263]], WT.small, H) + rivet(711, 248, 4);
    // a spare gear and a spare fingertip on hooks
    s += S(k.gearPts(762, 340, 22, 10), WT.part, H) + C(762, 340, 8) + L([[762, 318], [762, 332]], WT.fine);
    s += L([[764, 390], [764, 410]], WT.fine) + S([[748, 500], [748, 436], [752, 418], [764, 410], [776, 418], [780, 436], [780, 500]], WT.part) + L([[748, 472], [764, 478], [780, 472]], WT.small) + rivet(764, 488) + rivet(764, 428, 3);

    // ---- the workbench ----
    s += S([[50, 938], [800, 938], [800, 962], [50, 962]], WT.edge, H);
    s += S([[64, 962], [786, 962], [786, 1020], [64, 1020]], WT.bold, H);
    for (const x of [214, 620]) s += L([[x, 962], [x, 1020]], WT.part, H);
    for (const x of [236, 446]) { s += S([[x, 970], [x + 164, 970], [x + 164, 1012], [x, 1012]], WT.part, H) + S(k.earc(x + 82, 988, 18, 7, 0, 360), WT.small) + screw(x + 8, 978, 3) + screw(x + 156, 978, 3); }
    for (const [x, y, n] of [[76, 978, 60], [90, 996, 90], [636, 982, 80], [690, 1002, 60], [110, 950, 70], [560, 951, 90]]) s += G([[x, y], [x + n * 0.4, y - 3], [x + n, y]]);

    // ---- the hand: shell outline, then the opened inside ----
    const F = [ // base, tip centre, half width
      { b: [262, 570], t: [240, 282], w: 43 },   // index
      { b: [360, 550], t: [358, 238], w: 45 },   // middle
      { b: [456, 560], t: [472, 266], w: 43 },   // ring
      { b: [542, 594], t: [582, 368], w: 37 },   // little
      { b: [246, 722], t: [106, 556], w: 41 }    // thumb
    ];
    const at = (f, u, v) => { // u along the finger (0 base, 1 tip centre), v across in units from the axis (+ = right)
      const dx = f.t[0] - f.b[0], dy = f.t[1] - f.b[1], l = Math.hypot(dx, dy);
      return [f.b[0] + dx * u - dy / l * v, f.b[1] + dy * u + dx / l * v];
    };
    const tip = (f, w) => { const o = []; for (let i = 0; i <= 12; i++) { const a = Math.PI * i / 12, l = Math.hypot(f.t[0] - f.b[0], f.t[1] - f.b[1]); o.push(at(f, 1 + Math.sin(a) * w / l, -Math.cos(a) * w)); } return o; };
    const sides = (f, g, l = 0.1, r = 0.1) => { const w = f.w - g; return [...(l === null ? [] : [at(f, l, -w)]), at(f, 0.55, -w), ...tip(f, w), at(f, 0.55, w), ...(r === null ? [] : [at(f, r, w)])]; };
    const [I, M, R, P, T] = F;
    const shell = g => [
      [262 + g, 882], [260 + g, 838], [214 + g, 786 - g * 0.4],
      ...sides(T, g, 0.1, null),
      [214 + g * 0.3, 610 + g * 1.4],
      ...sides(I, g, 0.18, 0.18), [312, 550 + g * 2], ...sides(M, g, 0.18, 0.18), [409, 550 + g * 2], ...sides(R, g, 0.18, 0.18), [503, 580 + g * 2], ...sides(P, g, 0.12),
      [580 - g, 660], [585 - g, 735], [558 - g, 830], [556 - g, 882]
    ];
    s += S(shell(0), WT.edge);
    // the inner wall: the outline moved 11 inwards, with the folds at the finger roots trimmed away
    const dense = [];
    { const o = k.smooth(shell(0).concat([shell(0)[0]]), 16);
      for (let i = 1; i < o.length; i++) { const a = o[i - 1], b = o[i], n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 2)); for (let j = 0; j < n; j++) dense.push([a[0] + (b[0] - a[0]) * j / n, a[1] + (b[1] - a[1]) * j / n]); } }
    let area = 0; dense.forEach((p, i) => { const q = dense[(i + 1) % dense.length]; area += p[0] * q[1] - q[0] * p[1]; });
    const side = area > 0 ? 1 : -1, inner = [];
    dense.forEach((p, i) => {
      const a = dense[(i + dense.length - 2) % dense.length], b = dense[(i + 2) % dense.length], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
      const q = [p[0] - (b[1] - a[1]) / l * 11 * side, p[1] + (b[0] - a[0]) / l * 11 * side];
      if (q[1] < 872 && dense.every(d => (d[0] - q[0]) ** 2 + (d[1] - q[1]) ** 2 > 108)) inner.push(q);
    });
    s += L(inner, WT.part, { soft: false });
    // hinge seams and rivets on the shell
    F.forEach((f, i) => {
      for (const u of i === 4 ? [] : [0.36]) for (const g of [-1, 1]) {
        s += L([at(f, u, g * f.w), at(f, u + 0.035, g * (f.w - 11))], WT.part, H);
        s += C(...at(f, u, g * (f.w - 20)), 6, WT.part) + rivet(...at(f, u, g * (f.w - 20)), 2);
      }
      for (const u of [0.2, 0.52, 0.85]) for (const g of [-1, 1]) if (!(i === 4 && u < 0.5)) s += rivet(...at(f, u, g * (f.w - 5.5)), 2.4);
    });
    for (const [x, y] of [[569, 695], [573, 735], [562, 785], [551, 835], [267, 845], [246, 815], [227, 788]]) s += rivet(x, y, 2.6);

    // ---- pulleys, strings and gears ----
    const rings = F.map((f, i) => (i === 4 ? [0.42, 0.74] : [0.22, 0.52, 0.83]).map(u => at(f, u, 0)));
    const hooks = F.map(f => at(f, 1.04, 0));
    const pul = [[266, 615], [360, 600], [452, 612], [531, 648], [252, 700]];
    const DX = 390, DY = 790;
    const into = [[DX - 50, DY - 30], [DX - 22, DY - 54], [DX + 22, DY - 54], [DX + 46, DY - 35], [DX - 57, DY + 8]];
    const route = i => [hooks[i], ...rings[i].slice().reverse(), [pul[i][0] - (i === 4 ? 4 : 12), pul[i][1] - (i === 4 ? 12 : 0)], into[i]];
    // the strung finger and the dashed one
    s += L(route(0), WT.bold, H);
    s += k.trace(route(1), { w: 2.2, soft: false });
    // gears on the palm axles: about a quarter of all the gears (two of eight) are left for the child, dotted
    pul.forEach(([x, y], i) => { if (i === 3) { s += k.dotted(k.gearPts(x, y, 26, 10).concat([[x + 26, y]]), 9, 1.7) + C(x, y, 7, WT.small) + k.dot(x, y, 2.5, INK); } else { s += S(k.gearPts(x, y, 26, 10), WT.bold, H) + C(x, y, 15, WT.fine) + screw(x, y, 6, 0.6 + i); } });
    // eyelets on their little brackets, tip hooks
    rings.forEach(rr => rr.forEach(([x, y]) => { s += S([[x - 17, y - 4], [x - 7, y - 5], [x - 7, y + 5], [x - 17, y + 4]], WT.fine, H) + rivet(x - 17, y, 2.5) + L(k.circ(x, y, 9, 20), WT.bold) + L(k.circ(x, y, 4.5, 14), WT.fine); }));
    hooks.forEach(([x, y], i) => { s += S(k.circ(x, y, 7, 18), WT.bold) + rivet(x, y, 2.5); });
    s += L([[hooks[0][0] - 6, hooks[0][1] + 6], [hooks[0][0] + 8, hooks[0][1] + 12], [hooks[0][0] + 14, hooks[0][1] + 24]], WT.small);  // the knot's loose end
    // the winding drum and its partner
    s += S(k.gearPts(DX, DY, 58, 16), WT.edge, H) + C(DX, DY, 44, WT.part) + C(DX, DY, 17, WT.part);
    for (let a = 0; a < 360; a += 72) { const c = Math.cos(a * Math.PI / 180), n = Math.sin(a * Math.PI / 180); s += C(DX + 31 * c, DY + 31 * n, 7.5, WT.small); }
    s += screw(DX, DY, 7);
    const GX = 493, GY = 793;
    s += S(k.gearPts(GX, GY, 31, 9), WT.bold, H) + C(GX, GY, 18, WT.small) + C(GX, GY, 8, WT.part);
    // axle out through the side to the crank
    s += S([[GX + 4, GY - 6], [646, GY - 6], [646, GY + 6], [GX + 4, GY + 6]], WT.part, H) + C(GX, GY, 8, WT.part) + rivet(GX, GY, 3);
    s += S([[562, GY - 14], [578, GY - 14], [578, GY + 14], [562, GY + 14]], WT.part, H) + rivet(570, GY - 8, 2.5) + rivet(570, GY + 8, 2.5);

    // ---- empty axles: the child's gears go here ----
    const axle = (x, y) => C(x, y, 11, WT.part) + C(x, y, 4, WT.small) + L([[x - 17, y], [x - 12, y]], WT.fine) + L([[x + 12, y], [x + 17, y]], WT.fine) + L([[x, y - 17], [x, y - 12]], WT.fine) + L([[x, y + 12], [x, y + 17]], WT.fine);
    s += axle(525, 728);
    s += k.dotted(k.gearPts(525, 728, 30, 10).concat([[555, 728]]), 9, 1.7);

    // ---- the wrist: a banded cuff bolted to the bench ----
    s += S([[250, 872], [568, 872], [574, 906], [244, 906]], WT.edge, H);
    s += S([[234, 906], [584, 906], [594, 938], [224, 938]], WT.edge, H);
    for (let x = 272; x <= 548; x += 46) s += screw(x, 889, 7, x * 0.07);
    for (let x = 250; x <= 570; x += 64) s += S([[x - 8, 916], [x + 8, 916], [x + 13, 924], [x + 8, 932], [x - 8, 932], [x - 13, 924]], WT.small, H) + rivet(x, 924, 3);
    s += G([[280, 877], [350, 876]]) + G([[430, 901], [520, 900]]);

    // ---- the crank mouse, on an upturned flowerpot ----
    s += S([[668, 882], [766, 882], [766, 896], [668, 896]], WT.bold, H) + S([[676, 896], [758, 896], [746, 938], [688, 938]], WT.bold, H) + G([[690, 912], [744, 912]]);
    // crank wheel
    const WX = 646, WY = GY;
    s += L(k.circ(WX, WY, 42), WT.edge) + L(k.circ(WX, WY, 34), WT.part);
    for (let a = 20; a < 360; a += 60) s += L([[WX, WY], [WX + 34 * Math.cos(a * Math.PI / 180), WY + 34 * Math.sin(a * Math.PI / 180)]], WT.part, H);
    s += C(WX, WY, 9, WT.part) + rivet(WX, WY, 3);
    // the crank handle: a wooden grip pinned to the rim
    s += S(k.ribbon([[664, 764], [672, 752], [686, 733]], [6, 9, 8]), WT.bold) + screw(665, 762, 6);
    // tail, feet, body, apron, head
    s += S(k.ribbon([[740, 866], [770, 862], [786, 836], [776, 812], [786, 798]], [6, 5, 4, 3, 1]), WT.part);
    s += S([[698, 862], [688, 876], [678, 882], [704, 884], [714, 868]], WT.part) + S([[728, 862], [722, 878], [712, 884], [740, 884], [746, 866]], WT.part);
    s += S([[700, 786], [724, 778], [744, 796], [756, 832], [750, 862], [728, 872], [700, 866], [692, 836], [694, 806]], WT.bold);
    s += S([[699, 812], [722, 814], [730, 862], [700, 866], [694, 840]], WT.part) + L([[699, 812], [706, 786]], WT.small) + L([[722, 814], [730, 788]], WT.small) + L([[704, 836], [722, 836], [720, 850], [706, 850]], WT.fine);
    s += S(k.ribbon([[712, 798], [694, 786], [678, 758]], [10, 7, 6]), WT.part);
    s += C(675, 752, 9, WT.part) + L([[668, 746], [679, 751]], WT.fine) + L([[667, 751], [677, 757]], WT.fine);
    s += C(742, 728, 20, WT.bold) + C(744, 730, 11, WT.fine);
    s += S([[730, 737], [742, 742], [751, 754], [753, 767], [748, 780], [736, 789], [722, 790], [708, 785], [696, 780], [687, 774], [694, 766], [702, 757], [709, 747], [719, 739]], WT.bold);
    s += C(712, 728, 17, WT.bold) + C(712, 730, 9, WT.fine);
    s += C(712, 757, 6, WT.small) + k.dot(710, 756, 3, INK) + C(687, 773, 4, WT.small);
    for (const d of [[[698, 775], [672, 770]], [[698, 779], [672, 784]], [[701, 782], [684, 796]]]) s += L(d, WT.fine);
    s += L([[696, 782], [704, 783], [710, 779]], WT.fine);
    s += G(k.earc(WX, WY, 52, 52, 140, 200), WT.small) + G(k.earc(WX, WY, 60, 60, 150, 190), WT.small);

    // ---- an apprentice with the oil can ----
    s += S(k.ribbon([[134, 908], [160, 920], [182, 910], [180, 892]], [5, 4, 3, 1]), WT.part);
    s += S(k.earc(96, 933, 13, 6, 0, 360), WT.part) + S(k.earc(128, 933, 13, 6, 0, 360), WT.part);
    s += S([[96, 862], [126, 862], [140, 898], [136, 928], [112, 934], [88, 928], [84, 898]], WT.bold);
    s += L([[96, 882], [128, 882], [130, 926], [94, 926]], WT.small) + rivet(100, 888, 2.5) + rivet(123, 888, 2.5);
    s += C(86, 822, 18, WT.bold) + C(86, 822, 10, WT.fine) + C(136, 822, 18, WT.bold) + C(136, 822, 10, WT.fine);
    s += S([[89, 836], [98, 826], [111, 822], [124, 826], [133, 836], [136, 847], [132, 857], [124, 866], [111, 873], [98, 866], [90, 857], [86, 847]], WT.bold);
    s += C(101, 844, 6.5, WT.small) + C(122, 844, 6.5, WT.small) + k.dot(103, 842, 3.2, INK) + k.dot(124, 842, 3.2, INK) + C(112, 861, 4, WT.small);
    for (const g of [-1, 1]) s += L([[111 + g * 8, 862], [111 + g * 34, 856]], WT.fine) + L([[111 + g * 8, 866], [111 + g * 33, 868]], WT.fine);
    s += L([[106, 868], [112, 870], [118, 868]], WT.fine);
    // the can
    s += S([[140, 882], [176, 882], [180, 912], [136, 912]], WT.bold) + S([[148, 870], [168, 870], [170, 882], [146, 882]], WT.part, H);
    s += S([[174, 888], [204, 852], [209, 856], [180, 898]], WT.part, H) + L([[143, 884], [146, 862], [164, 858], [170, 870]], WT.part) + L([[140, 902], [177, 902]], WT.fine);
    s += S([[213, 866], [219, 877], [213, 883], [207, 877]], WT.small);
    s += S(k.ribbon([[122, 882], [134, 898], [150, 897]], [8, 7, 6]), WT.part) + C(152, 897, 7, WT.part);
    s += S(k.ribbon([[94, 882], [92, 906], [134, 908]], [8, 7, 5]), WT.part) + C(138, 908, 6, WT.part);

    // ---- pinned drawings: more ways to make things move ----
    const card = (x0, y0, x1, y1) => S([[x0, y0], [x1, y0], [x1, y1], [x0, y1]], WT.part, H) + screw(x0 + 8, y0 + 8, 3.5) + screw(x1 - 8, y0 + 8, 3.5, 2.2);
    const wheel = (x, y, r, teeth, rot) => { const q = k.gearPts(0, 0, r, teeth), c = Math.cos(rot * Math.PI / 180), n = Math.sin(rot * Math.PI / 180); return S(q.map(([a, b]) => [x + a * c - b * n, y + a * n + b * c]), WT.part, H) + C(x, y, r * 0.35) + k.dot(x, y, 2, INK); };
    const arrow = (x, y, r, a0, a1) => { const p = k.earc(x, y, r, r, a0, a1, 16), e = p[p.length - 1], t = (a1 + (a1 > a0 ? 90 : -90)) * Math.PI / 180, head = d => [e[0] - 7 * Math.cos(t + d), e[1] - 7 * Math.sin(t + d)]; return L(p, WT.small) + L([head(0.6), e, head(-0.6)], WT.small, H); };
    const go = (x0, y0, x1, y1) => { const t = Math.atan2(y1 - y0, x1 - x0), head = d => [x1 - 8 * Math.cos(t + d), y1 - 8 * Math.sin(t + d)]; return L([[x0, y0], [x1, y1]], WT.small, H) + L([head(0.55), [x1, y1], head(-0.55)], WT.small, H); };
    // three gears in a row: each one turns the other way
    s += card(606, 522, 800, 612);
    { const y = 576, a = 645, b = a + (24 + 17) * 1.13, c = b + (17 + 24) * 1.13;
      s += wheel(a, y, 24, 10, -12.6) + wheel(b, y, 17, 7, 180 - 0.85 * 360 / 7) + wheel(c, y, 24, 10, 180 - 0.35 * 36);
      s += arrow(a, y - 4, 34, 235, 305) + arrow(b, y - 4, 26, 310, 230) + arrow(c, y - 4, 34, 235, 305); }
    // rack and pinion: turning makes sliding
    s += card(606, 620, 800, 700);
    { const x = 690, y = 653, teeth = []; for (let i = 0; i < 12; i++) { const u = 624 + i * 13; teeth.push([u, 686], [u + 3, 678], [u + 8, 678], [u + 11, 686]); }
      s += S([[620, 686], ...teeth, [784, 686], [784, 694], [620, 694]], WT.part, H) + wheel(x, y, 22, 10, 90 - 0.35 * 36) + arrow(x, y, 33, 205, 295) + go(728, 664, 782, 664); }
    // a cam: a lopsided wheel bumps the rod up and down
    s += card(50, 690, 164, 800);
    { const x = 96, y = 768; s += S([[x, y - 30], [x + 13, y - 17], [x + 19, y], [x + 13, y + 15], [x, y + 21], [x - 14, y + 15], [x - 19, y], [x - 13, y - 17]], WT.bold) + C(x, y, 6) + k.dot(x, y, 2, INK);
      s += S([[x - 4, 708], [x + 4, 708], [x + 4, 732], [x - 4, 732]], WT.part, H) + S([[x - 15, 732], [x + 15, 732], [x + 15, 738], [x - 15, 738]], WT.part, H) + S([[x - 13, 714], [x - 5, 714], [x - 5, 724], [x - 13, 724]], WT.small, H) + S([[x + 5, 714], [x + 13, 714], [x + 13, 724], [x + 5, 724]], WT.small, H);
      s += arrow(x, y, 27, 325, 400) + go(138, 736, 138, 712) + go(138, 744, 138, 768); }

    // ---- a spider who likes string ----
    s += G([[150, 340], [172, 444]], WT.small, H);
    s += C(172, 454, 11, WT.part) + C(172, 471, 8, WT.part) + k.dot(169, 472, 2, INK) + k.dot(176, 472, 2, INK);
    for (const g of [-1, 1]) for (const [a, b] of [[-14, -16], [-20, -4], [-20, 8], [-14, 18]]) s += L([[172 + g * 9, 455], [172 + g * 17, 455 + b * 0.5 - 6], [172 + g * 22, 455 + b]], WT.small, H);
    return s;
  }
};
