/* Finished: The House in the Hat. A giant top hat cut open into four rooms; the child furnishes them. */
module.exports = {
  rc: { cat: "K", type: 91, level: 2, title: "The House in the Hat", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const { WT, INK, PREV } = k;
    let s = "";
    const H = { soft: false };
    const S = (p, w = WT.edge, o = {}) => k.solid(p, Object.assign({ w }, o));
    const L = (p, w = WT.part, o = {}) => k.line(p, Object.assign({ w }, o));
    const P = (keys, w = WT.edge) => S(k.smooth(keys), w, H);
    const R = (x, y, X, Y, w = WT.part) => S([[x, y], [X, y], [X, Y], [x, Y]], w, H);
    const C = (x, y, r, w = WT.part) => S(k.circ(x, y, r, 40), w);
    const E = (x, y, rx, ry, w = WT.part) => S(k.earc(x, y, rx, ry, 0, 360, 60), w);
    const fine = (p, o = {}) => L(p, WT.fine, o);
    const far = (p, o = {}) => L(p, WT.fine, Object.assign({ c: PREV }, o));
    const dots = (p, smooth) => k.dotted(smooth ? k.smooth(p) : p, 11, 1.8);

    // half-width of the crown at a height: flared at the top, waisted, a little fuller at the foot
    const HW = [[250, 228], [330, 214], [460, 204], [600, 202], [760, 209], [930, 220]];
    const hw = y => { let i = 0; while (i < HW.length - 2 && y > HW[i + 1][0]) i++; const a = HW[i], b = HW[i + 1]; return a[1] + (b[1] - a[1]) * (y - a[0]) / (b[0] - a[0]); };
    const inX = (y, d, inset = 30) => 425 + d * (hw(y) - inset);

    // ---------- the sky ----------
    const cloud = (x, y, m) => far([...k.earc(x, y, 18 * m, 15 * m, 90, 270), ...k.earc(x + 24 * m, y - 12 * m, 22 * m, 20 * m, 190, 340), ...k.earc(x + 52 * m, y - 2 * m, 20 * m, 17 * m, 250, 450), [x, y + 15 * m]], H);
    s += cloud(80, 262, 1) + cloud(702, 232, 0.8);

    // ---------- the brim: the garden all round the house ----------
    s += P([[52, 884], [70, 938], [165, 984], [300, 1008], [425, 1014], [550, 1008], [685, 984], [780, 938], [798, 884], [762, 880], [660, 866], [540, 858], [425, 856], [310, 858], [190, 866], [88, 880], [52, 884]]);
    s += L(k.smooth([[56, 891], [85, 930], [180, 968], [300, 990], [425, 996], [550, 990], [670, 968], [765, 930], [794, 891]]), WT.part, H);
    s += fine(k.smooth([[95, 946], [180, 980], [300, 1001], [425, 1006], [550, 1001], [670, 980], [755, 946]]), { dash: "7 6", soft: false });

    // ---------- the feather in the band ----------
    const spineK = [[238, 882], [168, 790], [112, 690], [84, 590], [100, 500]];
    s += P([[218, 850], [160, 818], [120, 772], [132, 766], [82, 716], [72, 660], [90, 660], [65, 596], [66, 540], [76, 520], [100, 494], [118, 520], [138, 578], [126, 584], [156, 640], [164, 690], [148, 690], [186, 736], [208, 790], [230, 840], [218, 850]], WT.bold);
    const sp = k.smooth(spineK);
    s += L(sp, WT.part, H);
    for (let i = 4; i < sp.length - 2; i += 3) { const [x, y] = sp[i], w = 8 + 20 * Math.sin(Math.PI * i / sp.length); s += fine([[x - w, y - w * 0.55], [x, y], [x + w * 0.75, y - w * 1.05]]); }

    // ---------- the crown ----------
    const side = d => HW.map(([y, w]) => [425 + d * w, y]);
    const left = k.smooth(side(-1)), right = k.smooth(side(1));
    const foot = k.earc(425, 922, hw(922), 26, 180, 0, 40);       // the front of the hat where it meets the brim
    s += S([...left.filter(p => p[1] < 920), ...foot, ...right.filter(p => p[1] < 920).reverse()], WT.edge, H);
    // hatband, seen on both sides of the cut
    for (const d of [-1, 1]) {
      const a = 852, b = 908;
      s += S([[425 + d * hw(a), a], [inX(a, d, 30), a + 8], [inX(b, d, 30), b + 8], [425 + d * hw(b), b]], WT.bold, H);
      for (let y = a + 10; y < b; y += 9) s += fine([[425 + d * hw(y), y], [inX(y, d, 30), y + 8]], H);
    }
    // the top of the hat: its rolled edge and lid
    s += E(425, 250, 232, 42, WT.edge) + E(425, 246, 208, 31, WT.part);
    s += fine(k.earc(425, 250, 220, 37, 0, 360, 60), { dash: "7 6", close: true, soft: false });

    // chimney
    s += S([[520, 254], [522, 212], [566, 212], [568, 254]], WT.bold, H) + R(515, 201, 573, 213, WT.bold);
    for (const y of [226, 240]) s += fine([[522, y], [567, y]], H);
    for (const [x, y] of [[537, 219], [552, 233], [534, 247]]) s += fine([[x, y - 6], [x, y + 6]], H);
    // flag
    s += L([[330, 258], [330, 196]], WT.bold, H) + C(330, 195, 4);
    s += P([[332, 200], [352, 196], [372, 208], [396, 202], [392, 214], [398, 228], [372, 232], [352, 221], [332, 228], [332, 200]], WT.part);
    s += S(k.gearPts(360, 214, 8, 7), WT.small, H) + C(360, 214, 3, WT.fine);
    // an owl keeping warm by the chimney
    s += P([[478, 254], [468, 236], [470, 212], [468, 198], [480, 205], [490, 202], [500, 205], [512, 198], [510, 212], [513, 236], [502, 254], [490, 257], [478, 254]], WT.bold);
    for (const x of [482, 498]) s += C(x, 217, 8, WT.small) + k.dot(x, 218, 3.6, INK);
    s += S([[486, 226], [494, 226], [490, 234]], WT.small, H);
    s += L(k.smooth([[471, 230], [476, 244], [484, 250]]), WT.part, H) + L(k.smooth([[510, 230], [505, 244], [497, 250]]), WT.part, H);
    for (const [x, y] of [[490, 241], [484, 236], [496, 236]]) s += fine(k.earc(x, y, 3.5, 3, 20, 160), H);
    for (const x of [481, 496]) s += L([[x - 3, 262], [x, 256], [x + 4, 262]], WT.small, H);

    // ---------- the cut: four rooms ----------
    const ys = [312, 460, 608, 756, 904];
    const open = [...[312, 400, 500, 608, 756, 904].map(y => [inX(y, -1), y]), ...[904, 756, 608, 500, 400, 312].map(y => [inX(y, 1), y])];
    s += S(open, WT.edge, H);
    const stitch = d => [298, 400, 500, 608, 756, 838].map(y => [inX(y, d, 16), y]);
    s += fine(stitch(-1), { dash: "8 7", soft: false }) + fine(stitch(1), { dash: "8 7", soft: false }) + fine([stitch(-1)[0], stitch(1)[0]], { dash: "8 7", soft: false });
    // floors are planks
    for (const y of ys.slice(1, 4)) {
      s += R(inX(y, -1), y - 6, inX(y, 1), y + 7, WT.bold);
      for (let x = inX(y, -1) + 62; x < inX(y, 1) - 20; x += 74) s += fine([[x, y - 6], [x, y + 7]], H) + k.dot(x - 6, y + 0.5, 1.4, INK) + k.dot(x + 6, y + 0.5, 1.4, INK);
    }
    const ladder = (x, base, upper, up = 30) => {
      let o = R(x - 8, upper - 6, x + 46, upper + 7, WT.small);                  // the hatch
      for (const dx of [0, 34]) o += R(x + dx, upper - up, x + dx + 5, base, WT.part);
      for (let y = base - 20; y > upper - up + 6; y -= 23) o += R(x + 5, y, x + 34, y + 4, WT.small);
      return o;
    };
    s += ladder(262, 904, 756, 0) + ladder(547, 750, 608) + ladder(264, 602, 460);

    // ----- ground floor: the way in, and a stand for small hats -----
    // door
    s += S([[446, 904], [446, 826], ...k.earc(487, 826, 41, 46, 180, 360), [528, 826], [528, 904]], WT.bold, H);
    s += S([[454, 904], [454, 828], ...k.earc(487, 828, 33, 38, 180, 360), [520, 828], [520, 904]], WT.part, H);
    for (const x of [470, 487, 504]) s += fine([[x, x === 487 ? 791 : 797], [x, 904]], H);
    for (const y of [832, 884]) s += R(454, y - 4, 480, y + 4, WT.small) + k.dot(462, y, 1.6, INK) + k.dot(473, y, 1.6, INK);
    s += C(508, 860, 5, WT.part) + S(k.heartPts(487, 817, 8), WT.small, H);
    // hat stand
    s += L([[370, 900], [370, 792]], WT.bold, H) + L([[352, 904], [370, 890], [388, 904]], WT.bold, H);
    s += L([[370, 822], [346, 812], [344, 804]], WT.part, H) + L([[370, 846], [398, 836], [400, 828]], WT.part, H);
    const tophat = (x, y, m) => E(x, y, 17 * m, 5 * m, WT.small) + S([[x - 10 * m, y - 1], [x - 11 * m, y - 18 * m], [x + 11 * m, y - 18 * m], [x + 10 * m, y - 1]], WT.part, H) + fine([[x - 10 * m, y - 6 * m], [x + 10 * m, y - 6 * m]], H);
    s += tophat(370, 790, 1) + tophat(342, 803, 0.75) + tophat(401, 827, 0.85);
    // doormat
    s += R(449, 905, 525, 913, WT.small);
    for (let x = 455; x < 522; x += 7) s += fine([[x, 906], [x, 912]], H);

    // ----- second floor: the bedroom, all finished -----
    for (let x = 262; x < 520; x += 34) for (let y = 628; y < 700; y += 30) s += far(k.starPts(x + (y % 60 ? 0 : 17), y, 4, 1.8), { close: true, soft: false });
    // bed frame
    s += R(258, 668, 272, 750, WT.bold) + C(265, 662, 8, WT.part) + R(272, 686, 290, 724, WT.part) + fine([[281, 686], [281, 724]], H);
    s += R(272, 724, 462, 740, WT.part) + R(458, 700, 474, 750, WT.bold) + C(466, 696, 6, WT.part);
    // pillow and sleeper
    s += P([[274, 724], [276, 704], [272, 694], [288, 697], [310, 692], [340, 700], [356, 694], [352, 712], [356, 724], [274, 724]], WT.part);
    s += C(322, 696, 22, WT.bold);
    s += P([[299, 692], [303, 674], [318, 666], [336, 670], [344, 685], [324, 680], [299, 692]], WT.bold) + P([[303, 676], [288, 672], [277, 682], [280, 690], [290, 682], [301, 686], [303, 676]], WT.part) + C(280, 693, 6, WT.part);
    s += fine([[301, 686], [322, 675], [342, 682]]);
    for (const x of [314, 332]) s += L(k.earc(x, 696, 5.5, 4, 10, 170), WT.small, H) + fine([[x - 4, 699], [x - 6, 702]], H) + fine([[x + 4, 699], [x + 6, 702]], H);
    s += E(327, 705, 5, 4, WT.small) + L(k.earc(327, 712, 5, 3, 20, 160), WT.small, H);
    // blanket with patches
    s += P([[336, 714], [350, 704], [374, 696], [398, 702], [430, 706], [450, 698], [460, 712], [462, 732], [448, 742], [420, 736], [390, 743], [362, 736], [334, 738], [336, 714]], WT.bold);
    s += L(k.smooth([[336, 718], [352, 713], [374, 708], [400, 714], [430, 716], [460, 712]]), WT.small, H);
    for (const [x, y] of [[352, 718], [396, 720], [432, 724]]) { s += S([[x, y], [x + 17, y + 2], [x + 15, y + 16], [x - 2, y + 14]], WT.small, H); for (const t of [4, 9]) s += fine([[x + t, y + 3], [x + t - 2, y + 13]], H); }
    s += C(343, 718, 7, WT.part) + fine([[339, 715], [347, 716]], H);
    // z z
    s += L([[352, 670], [364, 670], [352, 682], [364, 682]], WT.small, H) + L([[372, 646], [388, 646], [372, 662], [388, 662]], WT.part, H) + L([[399, 621], [419, 621], [399, 640], [419, 640]], WT.part, H);
    // helmet on a peg, candle on a stool, boots under the bed
    s += L([[456, 632], [456, 642]], WT.part, H) + P([[434, 664], [437, 648], [448, 640], [464, 640], [475, 648], [478, 664], [434, 664]], WT.part) + R(430, 662, 482, 668, WT.small) + S([[452, 640], [456, 628], [460, 640]], WT.small, H);
    s += R(484, 718, 524, 724, WT.part) + L([[489, 724], [486, 750]], WT.part, H) + L([[519, 724], [522, 750]], WT.part, H);
    s += R(499, 694, 509, 718, WT.small) + P([[504, 692], [498, 684], [504, 670], [510, 684], [504, 692]], WT.small) + L(k.smooth([[509, 715], [520, 712], [522, 704], [515, 704]]), WT.small, H);
    for (const x of [366, 398]) s += P([[x, 741], [x + 13, 741], [x + 13, 744], [x + 24, 746], [x + 24, 750], [x, 750], [x, 741]], WT.small);

    // ----- third floor: the kitchen, only begun -----
    // stove with its pipe
    s += R(344, 467, 358, 548, WT.part) + R(340, 520, 362, 527, WT.small);
    s += P([[322, 590], [318, 560], [322, 546], [380, 546], [386, 560], [382, 590], [322, 590]], WT.bold) + R(314, 540, 390, 549, WT.bold);
    for (const x of [328, 372]) s += L([[x, 590], [x - (x < 350 ? 5 : -5), 602]], WT.bold, H);
    s += S([[336, 582], [336, 566], ...k.earc(352, 566, 16, 9, 180, 360), [368, 566], [368, 582]], WT.part, H) + L([[343, 582], [343, 560]], WT.fine, H) + L([[352, 582], [352, 557]], WT.fine, H) + L([[361, 582], [361, 560]], WT.fine, H);
    // kettle
    s += P([[368, 540], [364, 524], [372, 514], [388, 514], [396, 524], [392, 540], [368, 540]], WT.part) + L(k.earc(380, 514, 11, 11, 180, 360), WT.part, H) + S([[395, 525], [408, 514], [411, 519], [395, 536]], WT.small, H);
    s += fine(k.smooth([[412, 508], [418, 498], [412, 490], [420, 480]]), H) + fine(k.smooth([[422, 510], [430, 502], [426, 494]]), H);
    // one shelf, one jar; two more to trace
    s += R(410, 530, 532, 536, WT.part) + L([[418, 536], [418, 546], [428, 536]], WT.small, H) + L([[524, 536], [524, 546], [514, 536]], WT.small, H);
    s += P([[422, 530], [420, 508], [425, 501], [441, 501], [446, 508], [444, 530], [422, 530]], WT.part) + R(423, 494, 443, 501, WT.small) + S(k.heartPts(433, 516, 7), WT.small, H);
    for (const x of [466, 502]) s += k.dotted([[x - 11, 528], [x - 13, 507], [x - 8, 501], [x + 8, 501], [x + 13, 507], [x + 11, 528]], 7, 1.4) + k.dotted([[x - 9, 500], [x - 9, 494], [x + 9, 494], [x + 9, 500]], 6, 1.4);
    // a table to trace, its cloth and a cup already half there
    s += dots([[418, 562], [528, 562]]) + dots([[432, 568], [428, 601]]) + dots([[512, 568], [516, 601]]);
    s += S([[446, 556], [444, 540], [464, 540], [462, 556]], WT.part, H) + L(k.earc(464, 547, 6, 5, -90, 90), WT.small, H);

    // ----- top floor: empty, but for a window and a lamp cord -----
    s += C(425, 378, 33, WT.bold) + C(425, 378, 26, WT.small) + L([[425, 352], [425, 404]], WT.small, H) + L([[399, 378], [451, 378]], WT.small, H);
    s += L([[528, 312], [528, 338]], WT.small, H) + S([[516, 350], [521, 338], [535, 338], [540, 350]], WT.part, H) + C(528, 353, 4, WT.small);

    // a hammock only hung at its ends, and a rug only begun: the attic is yours
    for (const d of [-1, 1]) { const x = inX(410, d, 30); s += C(x - d * 6, 410, 5, WT.part) + L([[x - d * 6, 410], [x - d * 30, 426]], WT.part, H); }
    const x0 = inX(410, -1, 30) + 30, x1 = inX(410, 1, 30) - 30;
    s += dots([[x0, 426], [(x0 * 3 + x1) / 4, 440], [(x0 + x1) / 2, 445], [(x0 + x1 * 3) / 4, 440], [x1, 426]], true);

    // ---------- the lift: gear, rope, basket, passenger ----------
    s += S([[636, 316], [742, 316], [742, 330], [636, 330]], WT.bold, H) + L([[640, 372], [712, 330]], WT.bold, H);
    s += S(k.gearPts(736, 326, 24, 10), WT.part, H) + C(736, 326, 15, WT.small) + C(736, 326, 4, WT.small);
    s += L([[751, 326], [751, 648]], WT.part, H);
    s += L([[751, 648], [712, 714]], WT.small, H) + L([[751, 648], [786, 714]], WT.small, H) + C(751, 648, 4, WT.small);
    // cat
    s += P([[722, 714], [716, 690], [722, 668], [720, 650], [734, 661], [750, 659], [764, 649], [764, 670], [770, 690], [764, 714], [722, 714]], WT.bold);
    for (const x of [734, 752]) s += C(x, 680, 5.5, WT.small) + k.dot(x, 681, 2.8, INK);
    s += S([[740, 688], [746, 688], [743, 692]], WT.small, H) + fine([[737, 697], [743, 693], [749, 697]], H);
    for (const d of [-1, 1]) for (const y of [690, 697]) s += fine([[743 + d * 12, y], [743 + d * 33, y - 4 + (y - 690)]], H);
    for (const x of [728, 758]) s += P([[x - 9, 717], [x - 8, 706], [x, 703], [x + 8, 706], [x + 9, 717], [x - 9, 717]], WT.part);
    s += S([[708, 714], [792, 714], [782, 768], [718, 768]], WT.edge, H) + R(704, 710, 796, 720, WT.bold);
    s += S(k.ribbon([[768, 712], [786, 722], [790, 742], [782, 756], [772, 750]], [7, 7, 6, 5, 3]), WT.bold);
    for (const y of [733, 750]) s += fine([[712 + (y - 714) * 0.18, y], [788 - (y - 714) * 0.18, y]], H);
    for (let x = 724; x < 790; x += 13) s += fine([[x, 721], [x - (x - 750) * 0.1, 767]], H);

    // ---------- on the brim ----------
    // mail box
    s += R(96, 920, 104, 962, WT.part) + P([[76, 920], [76, 902], [86, 893], [112, 893], [122, 902], [122, 920], [76, 920]], WT.bold) + L([[98, 920], [98, 902], [86, 893]], WT.small, H);
    s += L([[114, 906], [114, 882]], WT.part, H) + S([[114, 882], [132, 887], [114, 894]], WT.small, H);
    // a snail on its way round
    s += P([[150, 968], [162, 958], [204, 962], [214, 946], [222, 944], [224, 960], [214, 974], [162, 976], [150, 968]], WT.part);
    s += C(185, 948, 21, WT.bold) + L(k.smooth([[185, 948], [190, 943], [195, 950], [186, 960], [173, 952], [174, 936], [190, 930], [204, 942]]), WT.small, H);
    s += L([[217, 946], [216, 930]], WT.small, H) + L([[222, 945], [231, 932]], WT.small, H) + C(216, 928, 3, WT.small) + C(232, 930, 3, WT.small);
    // a mouse bringing a parcel to the door
    s += L(k.smooth([[668, 962], [690, 968], [704, 954], [696, 942]]), WT.part, H);
    s += P([[636, 940], [652, 928], [668, 942], [670, 964], [640, 966], [636, 940]], WT.bold);
    for (const [x, y] of [[628, 906], [662, 906]]) s += C(x, y, 11, WT.part) + C(x, y + 1, 6, WT.fine);
    s += P([[614, 930], [630, 912], [648, 908], [664, 920], [660, 936], [640, 942], [614, 930]], WT.bold) + C(614, 930, 3.5, WT.small) + k.dot(636, 923, 3, INK);
    s += fine([[620, 932], [604, 942]], H) + fine([[621, 930], [602, 932]], H);
    for (const x of [646, 664]) s += P([[x - 10, 970], [x - 7, 963], [x + 5, 963], [x + 8, 971], [x - 10, 970]], WT.small);
    s += R(590, 942, 626, 966, WT.part) + L([[608, 942], [608, 966]], WT.small, H) + L([[590, 953], [626, 953]], WT.small, H) + L([[600, 934], [608, 942], [617, 934]], WT.small, H);
    s += P([[642, 946], [628, 944], [620, 950], [626, 956], [644, 956], [642, 946]], WT.part);
    // grass
    for (const [x, y] of [[84, 962], [140, 942], [262, 970], [300, 985], [372, 972], [440, 986], [512, 974], [562, 987], [704, 932], [738, 942], [772, 908], [244, 944]]) s += fine([[x - 8, y], [x - 4, y - 10], [x, y], [x + 3, y - 13], [x + 7, y]], H);
    return s;
  }
};
