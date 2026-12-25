/* The Tortoise Knight: his shell is the great shield. One plate and three rim tiles are painted,
   one plate is started in dashes; the rest of the shell is the child's. */
module.exports = {
  rc: { cat: "K", type: 91, level: 2, title: "The Tortoise Knight", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const { WT, INK, PREV } = k;
    let s = "";
    const H = { soft: false };
    const S = (p, w = WT.part, o = {}) => k.solid(p, Object.assign({ w }, o));
    const L = (p, w = WT.small, o = {}) => k.line(p, Object.assign({ w }, o));
    const C = (x, y, r, w = WT.small) => S(k.circ(x, y, r, 30), w);
    const G = (p, w = WT.fine, o = {}) => L(p, w, Object.assign({ c: PREV }, o));
    const E = (x, y, rx, ry, w) => S(k.earc(x, y, rx, ry, 0, 360), w);
    const rivet = (x, y, r = 3) => C(x, y, r, WT.fine);

    // ---- sky and far country ----
    const cloud = (x, y, m) => G([].concat(k.earc(x, y, 30 * m, 18 * m, 180, 300), k.earc(x + 36 * m, y - 9 * m, 30 * m, 24 * m, 210, 330), k.earc(x + 70 * m, y, 28 * m, 17 * m, 250, 360), [[x + 98 * m, y]], [[x - 30 * m, y]]), WT.small);
    s += cloud(300, 250, 0.9) + cloud(505, 300, 0.7);
    // sun
    s += C(742, 250, 28, WT.part) + L(k.earc(735, 246, 4, 4, 180, 360), WT.fine) + L(k.earc(750, 246, 4, 4, 180, 360), WT.fine) + L(k.earc(742, 255, 10, 8, 20, 160), WT.fine);
    for (let a = 0; a < 360; a += 45) { const c = Math.cos(a * Math.PI / 180), n = Math.sin(a * Math.PI / 180); s += L([[742 + 36 * c, 250 + 36 * n], [742 + 50 * c, 250 + 50 * n]], WT.small, H); }
    // castle on a hill, far left
    s += G(k.smooth([[50, 468], [95, 430], [160, 424], [215, 458], [270, 520], [330, 540]]), WT.small);
    s += S([[78, 432], [78, 376], [86, 376], [86, 386], [96, 386], [96, 376], [106, 376], [106, 398], [138, 398], [138, 346], [152, 318], [166, 346], [166, 428]], WT.fine, H);
    s += G([[152, 318], [152, 296]]) + G([[152, 297], [172, 303], [152, 309]]) + G([[146, 358], [146, 372]]) + G([[158, 358], [158, 372]]) + G([[92, 398], [92, 410]]) + G(k.earc(122, 430, 9, 16, 180, 360));
    // far hills and round trees behind
    s += G(k.smooth([[50, 850], [200, 830], [360, 860], [540, 838], [640, 790], [700, 776], [800, 800]]), WT.small);
    for (const [x, y, r] of [[668, 760, 16], [770, 772, 19], [792, 800, 8]]) s += G(k.earc(x, y, r * 0.8, r, 0, 360)) + G([[x, y + r], [x, y + r + 16]]);

    // ---- ground ----
    s += L(k.smooth([[50, 926], [180, 916], [320, 922], [480, 914], [640, 924], [800, 916]]), WT.bold);
    for (const [x, y] of [[90, 966], [262, 940], [330, 990], [462, 952], [590, 990], [700, 958], [760, 1002], [180, 1002]]) for (const [a, b, c] of [[-9, -15, -16], [-2, 1, -23], [6, 14, -14]]) s += S([[x + a - 3, y], [x + (a + b) / 2 - 3, y + c * 0.6], [x + b, y + c], [x + (a + b) / 2 + 2, y + c * 0.45], [x + a + 3, y]], WT.small);
    for (const [x, y, rx] of [[140, 948, 20], [396, 962, 28], [424, 972, 14], [652, 992, 22], [240, 978, 11]]) s += E(x, y, rx, rx * 0.45, WT.small) + G(k.earc(x - 3, y - 2, rx * 0.5, rx * 0.2, 190, 300));
    // daisies
    for (const [x, y] of [[96, 1000], [520, 985], [550, 1008]]) { for (let a = 0; a < 360; a += 45) s += E(x + 9 * Math.cos(a * Math.PI / 180), y + 6 * Math.sin(a * Math.PI / 180), 5, 4, WT.fine); s += C(x, y, 4.5, WT.small); }

    // ---- far legs and tail ----
    const leg = (x, y, w, big) => {
      let o = S([[x - w * 0.8, y], [x - w * 0.95, y + 55], [x - w * 0.75, y + 92], [x - w * 0.9, 912], [x - w * 0.4, 922], [x + w * 0.7, 922], [x + w * 1.05, 906], [x + w * 0.8, y + 78], [x + w * 0.9, y + 30], [x + w * 0.7, y]], big ? WT.edge : WT.part);
      for (let i = 0; i < 3; i++) { const cx = x - w * 0.05 + i * w * 0.42; o += S(k.smooth([[cx - 9, 920], [cx - 6, 909], [cx + 2, 904], [cx + 10, 909], [cx + 11, 920], [cx + 1, 923]], 6), WT.part, H); }
      for (let r = 0; r < 4; r++) for (let i = 0; i < 3 - (r % 2); i++) { const cx = x - w * 0.45 + i * w * 0.42 + (r % 2) * w * 0.2, cy = y + 50 + r * 15; if (cy < 896) o += L(k.earc(cx, cy, 8, 7, 0, 180), WT.fine); }
      return o;
    };
    for (const x of [292, 456]) {
      s += S([[x - 24, 782], [x - 29, 840], [x - 22, 874], [x - 28, 892], [x - 12, 900], [x + 22, 900], [x + 32, 889], [x + 24, 862], [x + 27, 812], [x + 21, 782]], WT.part);
      for (let i = 0; i < 3; i++) s += S(k.smooth([[x - 17 + i * 14, 899], [x - 15 + i * 14, 890], [x - 9 + i * 14, 886], [x - 4 + i * 14, 891], [x - 3 + i * 14, 899], [x - 10 + i * 14, 901]], 6), WT.small, H);
      for (const [dx, y] of [[-8, 832], [8, 832], [0, 848]]) s += L(k.earc(x + dx, y, 8, 7, 0, 180), WT.fine);
    }
    s += S([[128, 752], [100, 770], [70, 806], [52, 824], [84, 818], [112, 808], [150, 790]], WT.bold) + L([[104, 780], [114, 790]], WT.fine) + L([[88, 794], [97, 803]], WT.fine);

    // ---- near legs ----
    s += leg(196, 770, 45, true) + leg(552, 764, 47, true);
    // knee guards, strapped on
    for (const [x, y] of [[188, 832], [546, 828]]) s += S([[x - 30, y], [x, y - 14], [x + 30, y], [x + 26, y + 26], [x, y + 40], [x - 26, y + 26]], WT.bold) + L([[x, y - 12], [x, y + 36]], WT.fine) + rivet(x - 17, y + 6) + rivet(x + 17, y + 6) + L([[x - 36, y + 4], [x - 30, y + 3]], WT.part) + L([[x - 36, y + 14], [x - 29, y + 14]], WT.part) + L([[x - 36, y + 4], [x - 36, y + 14]], WT.part) + L([[x + 30, y + 3], [x + 36, y + 4], [x + 36, y + 14], [x + 29, y + 14]], WT.part, H);

    // ---- neck and head ----
    s += S(k.ribbon([[570, 745], [640, 732], [682, 690], [696, 625]], [48, 42, 34, 33]), WT.edge);
    for (const d of [[[640, 690], [662, 712], [672, 740]], [[655, 668], [678, 690], [698, 706]], [[662, 648], [690, 660], [722, 668]]]) s += L(d, WT.fine);
    // collar plates
    for (const [dy, w] of [[20, WT.part], [0, WT.bold]]) s += S([[655, 640 + dy], [690, 658 + dy], [732, 648 + dy], [736, 668 + dy], [694, 684 + dy], [650, 668 + dy], [644, 652 + dy]], w);
    for (const x of [662, 694, 724]) s += rivet(x, x === 694 ? 672 : 660);
    s += S([[660, 570], [700, 540], [744, 550], [770, 574], [782, 596], [778, 612], [756, 628], [732, 645], [694, 648], [666, 628], [654, 600]], WT.edge);
    s += L([[781, 602], [766, 617], [744, 620], [724, 610]], WT.bold) + L([[721, 617], [724, 610], [729, 605]], WT.part) + k.dot(771, 589, 2.2, INK) + L([[730, 632], [748, 626]], WT.fine);
    s += C(728, 584, 14, WT.part) + k.dot(734, 589, 6, INK) + L([[710, 570], [730, 566], [748, 576]], WT.bold);
    for (const [x, y] of [[682, 610], [690, 624], [676, 626]]) s += L(k.earc(x, y, 5, 4, 0, 180), WT.fine);
    // helmet and plume
    s += S([[652, 590], [650, 548], [668, 516], [702, 500], [740, 510], [764, 534], [774, 564], [742, 560], [706, 562], [686, 578], [676, 606], [660, 612]], WT.edge);
    s += L([[660, 548], [696, 532], [736, 534], [766, 550]], WT.part) + L([[702, 501], [704, 532]], WT.part);
    for (const [x, y] of [[668, 556], [690, 548], [714, 546], [738, 548]]) s += rivet(x, y);
    s += C(668, 588, 8, WT.part) + rivet(668, 588, 2.5);
    s += S([[692, 504], [694, 490], [712, 490], [712, 502]], WT.part, H);
    const plume = [[702, 490], [696, 462], [672, 444], [636, 446], [610, 466], [596, 492]];
    s += S(k.ribbon(plume, [6, 17, 22, 18, 11, 1]), WT.bold) + L(k.smooth(plume), WT.fine);
    for (const d of [[[694, 474], [678, 462], [660, 462]], [[674, 450], [656, 438], [640, 440]], [[646, 452], [628, 456], [614, 472]], [[690, 452], [682, 440], [668, 430]]]) s += L(d, WT.fine);

    // ---- the shell: the great shield ----
    const top = [[112, 700], [118, 620], [138, 558], [185, 482], [250, 426], [325, 394], [392, 386], [470, 402], [530, 440], [578, 498], [610, 565], [628, 630], [636, 692]];
    const bot = [[636, 692], [640, 752], [624, 772], [520, 800], [380, 812], [240, 804], [122, 776], [106, 758], [112, 700]];
    s += S(top.concat(bot.slice(1, -1)), WT.edge);
    const rimTop = k.smooth([[112, 700], [200, 724], [290, 740], [380, 745], [470, 738], [560, 722], [636, 692]], 12);
    const lower = k.smooth([[106, 758], [122, 776], [240, 804], [380, 812], [520, 800], [624, 772], [640, 752]], 12);
    s += L(rimTop, WT.bold);
    const yOn = (curve, x) => { for (let i = 1; i < curve.length; i++) if ((curve[i - 1][0] - x) * (curve[i][0] - x) <= 0) { const [a, b] = [curve[i - 1], curve[i]], t = (x - a[0]) / (b[0] - a[0] || 1); return a[1] + (b[1] - a[1]) * t; } return curve[curve.length - 1][1]; };
    // plate seams
    const seam = p => L(p, WT.bold, H);
    s += seam([[132, 576], [202, 544], [268, 574], [372, 594], [470, 570], [540, 545], [614, 576]]);
    s += seam([[268, 574], [258, 500], [250, 426]]) + seam([[470, 570], [486, 488], [470, 402]]);
    s += seam([[202, 544], [208, 640], [222, yOn(rimTop, 222)]]) + seam([[372, 594], [370, yOn(rimTop, 370)]]) + seam([[540, 545], [530, 640], [514, yOn(rimTop, 514)]]);
    // growth lines just inside the big plates
    const inner = pts => L(pts, WT.fine, { close: true, soft: false });
    s += inner([[262, 432], [325, 404], [392, 396], [462, 411], [475, 488], [461, 561], [372, 583], [278, 564], [269, 500]]);
    s += inner([[213, 553], [268, 583], [362, 602], [361, 735], [289, 730], [232, 718], [219, 640]]);
    s += inner([[382, 602], [470, 580], [532, 558], [520, 640], [506, 724], [468, 729], [380, 735]]);

    // the painted plate: a gear sun
    const GX = 370, GY = 490;
    s += S(k.gearPts(GX, GY, 50, 12), WT.bold, H) + C(GX, GY, 38, WT.part);
    for (let a = 0; a < 360; a += 45) { const P = (d, r) => [GX + r * Math.cos((a + d) * Math.PI / 180), GY + r * Math.sin((a + d) * Math.PI / 180)]; s += S([P(-17, 17), P(-9, 29), P(0, 36), P(9, 29), P(17, 17)], WT.small); }
    s += C(GX, GY, 17, WT.bold) + L(k.heartPts(GX, GY, 10), WT.small, { close: true });
    for (const sg of [-1, 1]) {
      const vine = [[GX + sg * 70, GY + 56], [GX + sg * 82, GY + 20], [GX + sg * 78, GY - 24], [GX + sg * 62, GY - 56]];
      s += L(k.smooth(vine), WT.small);
      for (const [dx, dy] of [[76, 38], [83, 6], [78, -26], [66, -50]]) { const x = GX + sg * dx, y = GY + dy; s += S([[x, y], [x + sg * 8, y - 12], [x + sg * 18, y - 14], [x + sg * 17, y - 3], [x + sg * 9, y + 2]], WT.fine) + L([[x, y], [x + sg * 13, y - 9]], WT.fine); }
    }
    for (let x = 310; x <= 430; x += 15) s += C(x, 570 - Math.abs(x - 370) * 0.12, 3, WT.fine);

    // the started plate: waves and a fish, in dashes to trace
    const D = { w: 1.8, soft: true };
    for (let r = 0; r < 3; r++) { const y = 682 + r * 17; s += k.trace(k.smooth([[234, y - 4], [250, y - 10], [266, y], [282, y + 6], [298, y - 3], [314, y - 8], [330, y + 2], [346, y + 7], [356, y]]), D); }
    s += k.trace(k.smooth([[252, 640], [272, 622], [300, 618], [322, 632], [342, 620], [340, 642], [344, 664], [322, 650], [298, 662], [270, 658], [252, 640]]), D);
    s += C(271, 636, 4, WT.small) + k.dot(271, 636, 1.8, INK);

    // the rim: little tiles, three painted
    const edges = [112, 165, 220, 276, 334, 392, 450, 506, 560, 608, 636];
    for (const x of edges.slice(1, -1)) s += L([[x - 2, yOn(rimTop, x - 2)], [x + 2, yOn(lower, x + 2)]], WT.part, H);
    const mid = x => [x, (yOn(rimTop, x) + yOn(lower, x)) / 2];
    { const [x, y] = mid(139); s += L([[x - 17, y - 3], [x, y - 17], [x + 17, y + 8], [x, y + 19]], WT.small, { close: true, soft: false }) + C(x, y + 2, 5); }
    { const [x, y] = mid(193); s += L([[x - 21, y + 10], [x - 11, y - 14], [x - 1, y + 14], [x + 9, y - 10], [x + 20, y + 16]], WT.small, H); for (const [dx, dy] of [[-11, 6], [9, 10], [0, -10], [19, -5]]) s += C(x + dx, y + dy, 3, WT.fine); }
    { const [x, y] = mid(248); s += L(k.starPts(x, y + 2, 21, 9), WT.small, { close: true, soft: false }) + C(x, y + 2, 4); }
    { const [x, y] = mid(305); s += k.trace(k.circ(x, y, 17), { w: 1.6 }) + k.trace(k.circ(x, y, 7), { w: 1.6 }); }

    // ---- a mouse on a tall stool, painting ----
    const mx = 100, my = 716;
    for (const [a, b] of [[-22, -40], [24, 40]]) s += S(k.ribbon([[mx + a, my + 80], [mx + b, 926]], [6, 6]), WT.bold, H);
    s += S([[mx - 32, my + 140], [mx + 34, my + 140], [mx + 35, my + 150], [mx - 33, my + 150]], WT.part, H);
    s += S([[mx - 34, my + 70], [mx + 34, my + 70], [mx + 31, my + 84], [mx - 31, my + 84]], WT.bold, H);
    s += S(k.ribbon([[mx - 14, my + 38], [mx - 30, my + 62], [mx - 27, my + 92], [mx - 43, my + 112]], [4.5, 3.5, 3, 1.5]), WT.part);
    s += S(k.ribbon([[mx - 8, my + 34], [mx - 13, my + 50], [mx - 10, my + 66]], [8, 6, 5]), WT.part) + S(k.ribbon([[mx + 8, my + 34], [mx + 14, my + 50], [mx + 11, my + 66]], [8, 6, 5]), WT.part);
    s += E(mx - 6, my + 67, 10, 4.5, WT.part) + E(mx + 16, my + 67, 10, 4.5, WT.part);
    s += S([[mx - 8, my - 6], [mx + 12, my - 4], [mx + 18, my + 22], [mx + 12, my + 42], [mx - 10, my + 44], [mx - 20, my + 26]], WT.bold);
    s += L([[mx - 16, my + 16], [mx + 14, my + 14]], WT.small) + L([[mx - 14, my + 17], [mx - 12, my + 40], [mx + 9, my + 39], [mx + 11, my + 15]], WT.fine);
    s += C(mx - 17, my - 40, 14, WT.part) + C(mx - 17, my - 40, 8, WT.fine);
    s += S([[mx - 17, my - 20], [mx - 8, my - 34], [mx + 8, my - 34], [mx + 22, my - 24], [mx + 36, my - 14], [mx + 24, my - 4], [mx + 6, my], [mx - 10, my - 6]], WT.bold);
    s += C(mx - 3, my - 41, 13, WT.part) + C(mx - 3, my - 41, 7, WT.fine);
    s += C(mx + 12, my - 21, 4.5, WT.fine) + k.dot(mx + 13.5, my - 21, 2.6, INK) + C(mx + 36, my - 14, 3.5, WT.small);
    for (const d of [[[mx + 28, my - 11], [mx + 42, my - 4]], [[mx + 27, my - 9], [mx + 36, my + 3]]]) s += L(d, WT.fine);
    // painting arm and brush; the other holds on and carries the pot
    s += S(k.ribbon([[mx + 8, my + 6], [mx + 30, my + 18], [mx + 46, my + 10]], [7, 6, 5]), WT.part) + C(mx + 47, my + 10, 5.5, WT.part);
    s += L([[mx + 42, my + 4], [mx + 60, my + 24]], WT.bold) + S([[mx + 57, my + 22], [mx + 66, my + 25], [mx + 72, my + 38], [mx + 59, my + 31]], WT.small);
    s += S(k.ribbon([[mx - 10, my + 6], [mx - 24, my + 14], [mx - 28, my + 24]], [7, 6, 5]), WT.part) + L(k.earc(mx - 30, my + 36, 11, 11, 180, 360), WT.small);
    s += S([[mx - 43, my + 35], [mx - 17, my + 35], [mx - 20, my + 58], [mx - 40, my + 58]], WT.part) + E(mx - 30, my + 35, 13, 4, WT.small) + L([[mx - 36, my + 38], [mx - 36, my + 48], [mx - 32, my + 44], [mx - 27, my + 50]], WT.fine) + C(mx - 28, my + 27, 4, WT.fine);

    // ---- a small bird on top, keeping watch ----
    s += S([[312, 366], [288, 356], [270, 358], [286, 368], [274, 378], [316, 380]], WT.part);
    s += L([[332, 388], [332, 398], [325, 401]], WT.small) + L([[332, 398], [339, 401]], WT.fine) + L([[346, 387], [347, 397], [340, 400]], WT.small) + L([[347, 397], [354, 399]], WT.fine);
    s += S([[308, 364], [322, 350], [340, 346], [346, 332], [360, 326], [372, 336], [372, 350], [364, 372], [346, 388], [324, 386], [310, 376]], WT.bold);
    s += S([[318, 362], [336, 358], [352, 366], [336, 376], [304, 372]], WT.part) + L([[312, 370], [338, 368]], WT.fine);
    s += S([[371, 338], [386, 343], [371, 349]], WT.small, H) + C(361, 338, 4.5, WT.fine) + k.dot(362, 338, 2.4, INK) + L([[354, 327], [352, 316], [358, 320]], WT.small) + L([[359, 326], [364, 316]], WT.small);

    // ---- the snail got to the lettuce first ----
    { const leaf = (cx, cy, rx, ry, a0, a1, w) => { const o = []; for (let i = 0; i <= 56; i++) { const a = (a0 + (a1 - a0) * i / 56) * Math.PI / 180, f = 1 + 0.11 * Math.abs(Math.sin(i * Math.PI / 7)) - 0.05; o.push([cx + rx * f * Math.cos(a), cy + ry * f * Math.sin(a)]); } return S(o, w); };
      s += leaf(764, 890, 30, 36, 150, 390, WT.bold) + leaf(748, 904, 22, 22, 140, 380, WT.part) + leaf(778, 906, 19, 19, 150, 400, WT.part);
      for (const d of [[[764, 918], [761, 888], [766, 864]], [[762, 898], [750, 882], [746, 870]], [[763, 892], [776, 880], [782, 868]], [[748, 920], [744, 906], [738, 896]], [[778, 920], [782, 908], [790, 900]]]) s += L(d, WT.fine);
      s += G([[728, 924], [796, 922]], WT.small); }
    s += S([[642, 922], [660, 912], [684, 910], [692, 894], [700, 882], [712, 886], [714, 900], [706, 918], [690, 926], [660, 927]], WT.bold);
    s += C(662, 890, 26, WT.edge) + L(Array.from({ length: 50 }, (_, i) => { const a = i * 0.24, r = 2 + i * 0.4; return [662 + r * Math.cos(a), 890 + r * Math.sin(a)]; }), WT.part);
    s += L([[696, 884], [694, 862]], WT.part) + L([[706, 884], [716, 864]], WT.part) + C(694, 858, 5.5, WT.small) + C(718, 860, 5.5, WT.small) + k.dot(695, 858, 2.5, INK) + k.dot(719, 860, 2.5, INK) + L([[699, 904], [706, 906], [711, 901]], WT.fine);
    s += G([[612, 920], [632, 920]], WT.small) + G([[604, 913], [630, 912]], WT.small);
    return s;
  }
};
