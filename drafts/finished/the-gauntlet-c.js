/* Who Lands on the Glove? A knight on the castle wall holds out an iron gauntlet and waits.
   The child's part is the whole sky above the glove; two dotted feet on the thumb are the start. */
module.exports = {
  rc: { cat: "K", type: 92, level: 2, title: "Who Lands on the Glove?", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const { WT, INK, PREV } = k;
    let s = "";
    const H = { soft: false };
    let F = [1, 0, 0];                                   // scale, shift x, shift y (line weights stay true)
    const T = p => p.map(([x, y]) => [F[1] + F[0] * x, F[2] + F[0] * y]);
    const frame = (m, x0, y0, x1, y1) => { F = [m, x1 - m * x0, y1 - m * y0]; };     // old point (x0,y0) goes to (x1,y1)
    const S = (p, w = WT.part, o = {}) => k.solid(T(p), Object.assign({ w }, o));
    const L = (p, w = WT.small, o = {}) => k.line(T(p), Object.assign({ w }, o));
    const dot = (x, y, r, c) => { const q = T([[x, y]])[0]; return k.dot(q[0], q[1], r * F[0], c); };
    const C = (x, y, r, w = WT.small) => S(k.circ(x, y, r, 24), w);
    const arc = (x, y, rx, ry, a, b) => k.earc(x, y, rx, ry, a, b);
    const G = (p, w = WT.fine) => L(p, w, { c: PREV });
    const rivet = (x, y, r = 3) => C(x, y, r, WT.fine);

    // ---- far country ----
    const cloud = (x, y, m) => G([].concat(arc(x, y, 30 * m, 18 * m, 180, 300), arc(x + 36 * m, y - 9 * m, 30 * m, 24 * m, 210, 330), arc(x + 70 * m, y, 28 * m, 17 * m, 250, 360), [[x + 98 * m, y]], [[x - 30 * m, y]]), WT.small);
    s += cloud(84, 226, 0.6) + cloud(668, 250, 0.75);
    s += G(k.smooth([[50, 735], [96, 716], [150, 730], [214, 772], [300, 790], [390, 760], [480, 752], [580, 782], [700, 766], [800, 776]]), WT.small);
    s += G(k.smooth([[50, 790], [140, 768], [240, 802], [330, 816]]), WT.small);
    s += S([[62, 722], [62, 660], [70, 660], [70, 670], [80, 670], [80, 660], [90, 660], [90, 686], [112, 686], [112, 636], [126, 606], [140, 636], [140, 724]], WT.fine, H);
    s += G([[126, 606], [126, 586]]) + G([[126, 587], [146, 592], [126, 599]]) + G([[120, 648], [120, 664]]) + G([[132, 648], [132, 664]]);
    [[318, 790, 13], [346, 793, 17], [520, 765, 12]].forEach(([x, y, r]) => { s += G(arc(x, y - r, r * 0.75, r, 0, 360)) + G([[x, y], [x, y + 14]]); });

    const feather = (x, y, deg, len) => {
      const a = deg * Math.PI / 180, c = Math.cos(a), n = Math.sin(a), P = (u, v) => [x + u * c - v * n, y + u * n + v * c];
      const q = (u, v) => P(u * len, v * len);
      let o = S([q(0, 0), q(.12, -.1), q(.3, -.17), q(.5, -.18), q(.47, -.11), q(.56, -.17), q(.76, -.14), q(.92, -.07), q(1, .02), q(.9, .09), q(.7, .15), q(.66, .08), q(.6, .16), q(.4, .15), q(.18, .09)], WT.part);
      o += L([q(-.22, .03), q(0, 0), q(.4, -.02), q(.75, -.01), q(.95, .02)], WT.part);
      for (const u of [.14, .26, .38, .6, .72, .83]) o += L([q(u, -.01), q(u + .07, -.07), q(u + .1, -.12)], WT.fine) + L([q(u, -.005), q(u + .07, .05), q(u + .1, .1)], WT.fine);
      return o;
    };
    // the knight stands smaller and lower, so the sky is the bird's
    const M0 = 0.72, TOP = 814;                           // TOP: top of the battlements
    frame(M0, 800, 832, 768, TOP);

    // ---- the knight: far arm, body, head ----
    s += S(k.ribbon([[718, 575], [768, 630], [780, 690]], [32, 25, 20]), WT.bold);
    s += S(k.ribbon([[780, 685], [752, 725], [716, 742]], [21, 19, 14]), WT.bold);
    s += S(arc(780, 690, 16, 17, 0, 360), WT.part) + rivet(780, 690, 4);
    // body (tabard over mail)
    s += S([[618, 548], [660, 530], [710, 535], [748, 565], [742, 640], [730, 715], [735, 765], [756, 880], [596, 880], [606, 790], [620, 720], [606, 640]], WT.edge);
    s += L([[628, 552], [662, 580], [704, 582], [736, 562]], WT.part);
    s += L([[700, 790], [712, 835], [715, 878]]) + L([[646, 792], [634, 840], [634, 878]]) + L([[672, 800], [676, 878]], WT.fine);
    // gear badge
    s += S(k.gearPts(677, 645, 27, 9), WT.part, H) + C(677, 645, 12, WT.part) + rivet(677, 645, 3);
    // belt, buckle, pouch
    s += S([[615, 722], [665, 732], [734, 718], [736, 746], [668, 760], [610, 748]], WT.part);
    s += S([[650, 728], [680, 729], [680, 760], [650, 759]], WT.part, H) + L([[665, 744], [686, 744]], WT.part, H);
    for (const x of [627, 700, 719]) s += rivet(x, x < 650 ? 737 : 741);
    s += S([[692, 758], [728, 752], [732, 790], [712, 802], [694, 792]], WT.part) + L([[692, 772], [712, 780], [730, 768]]) + rivet(712, 783);
    // far hand on the belt
    s += S([[722, 730], [700, 728], [688, 738], [690, 752], [712, 758], [730, 752]], WT.part) + L([[691, 740], [712, 743]], WT.fine) + L([[693, 749], [711, 751]], WT.fine);

    // head, tipped up to watch the sky
    const HX = 668, HY = 468, t = 17 * Math.PI / 180;
    const P = (u, v) => [HX + u * Math.cos(t) - v * Math.sin(t), HY + u * Math.sin(t) + v * Math.cos(t)];
    const M = a => a.map(p => P(p[0], p[1]));
    // mail hood falling on the shoulders
    const hood = [P(-22, 46), P(20, 40), P(48, 20), [722, 528], [752, 568], [712, 585], [668, 590], [628, 572], [612, 550], [638, 520]];
    s += S(hood, WT.bold);
    for (let r = 0; r < 4; r++) for (let x = 638 + (r % 2) * 7; x < 730 - (r < 1 ? 26 : 0); x += 14) {
      const y = 530 + r * 13; if (r === 0 && x < 646) continue; s += L(arc(x, y, 5.5, 5.5, 0, 180), WT.fine);
    }
    // face in profile
    s += S(M([[-30, -46], [-47, -30], [-52, -16], [-50, -8], [-59, -1], [-67, 6], [-70, 12], [-65, 17], [-58, 16], [-52, 18], [-50, 25], [-44, 30], [-49, 37], [-46, 50], [-32, 58], [-10, 58], [14, 46], [30, 20], [34, -30]]), WT.bold);
    s += C(...P(-33, -12), 9, WT.small) + dot(...P(-36, -15), 4, INK);
    s += L(M([[-46, -29], [-35, -35], [-21, -30]]), WT.part);
    s += L(M([[-44, 30], [-37, 28], [-31, 23]]), WT.part) + L(M([[-31, 19], [-29, 27]]), WT.fine);      // a hopeful smile
    s += L(M([[-24, 14], [-16, 18]]), WT.fine) + L(M([[-28, 19], [-19, 23]]), WT.fine) + L(M([[-56, 12], [-52, 10]]), WT.fine);
    s += L(M(k.earc(1, 1, 8, 11, -130, 140)), WT.small) + L(M(k.earc(1, 2, 3.5, 5, -100, 100)), WT.fine);      // ear
    // helmet
    s += S(M([[-49, -30], [-46, -58], [-22, -80], [10, -86], [40, -70], [55, -40], [56, -8], [52, 30], [38, 44], [20, 36], [18, -8], [6, -30], [-20, -36]]), WT.edge);
    s += L(M([[-46, -42], [-14, -48], [14, -40], [28, -14], [30, 36]]), WT.part);
    for (const [u, v] of [[-30, -44], [-6, -45], [17, -34], [27, -12], [30, 12]]) s += rivet(...P(u, v - 0), 2.6);
    // plume streaming back
    const plume = [P(6, -86), P(22, -112), P(52, -118), P(80, -96), P(92, -64), P(102, -44)];
    s += S(k.ribbon(plume, [6, 18, 22, 17, 10, 1]), WT.bold) + L(plume, WT.fine);
    for (const d of [[[18, -100], [40, -102], [54, -92]], [[40, -112], [64, -106], [72, -90]], [[68, -92], [80, -76], [82, -62]]]) s += L(M(d), WT.fine);
    // visor lifted
    s += S(M([[-44, -44], [-66, -62], [-68, -76], [-46, -92], [-16, -92], [8, -70], [10, -40], [-2, -34], [-14, -56], [-30, -58]]), WT.bold);
    for (const d of [[[-54, -70], [-38, -82]], [[-45, -63], [-28, -76]], [[-33, -64], [-18, -76]]]) s += L(M(d), WT.part);
    s += C(...P(2, -42), 7, WT.part) + rivet(...P(2, -42), 2.5);

    // ---- the gauntlet arm ----
    // upper arm and shoulder plates
    s += S(k.ribbon([[630, 585], [592, 660], [548, 722]], [34, 29, 25]), WT.bold);
    s += L([[584, 638], [612, 652], [640, 655]]) + L([[570, 662], [596, 678], [622, 682]]);
    const lame = (d, w) => S([[586 - d, 590 + d * 1.5], [590 - d * .8, 556 + d * 1.6], [612 - d * .5, 534 + d * 1.7], [642 - d * .4, 530 + d * 1.7], [668 - d * .4, 548 + d * 1.6], [680 - d * .6, 582 + d * 1.4], [656 - d * .7, 576 + d * 1.6], [632 - d * .8, 572 + d * 1.6], [608 - d, 578 + d * 1.6]], w);
    s += lame(30, WT.part) + lame(16, WT.part) + lame(0, WT.edge);
    s += rivet(600, 568) + rivet(665, 562) + L([[596, 564], [614, 546], [642, 542], [662, 554]], WT.fine) + rivet(580, 602) + rivet(566, 624);
    // forearm
    s += S(k.ribbon([[552, 730], [505, 712], [455, 685]], [27, 33, 39]), WT.edge);
    s += L([[528, 692], [515, 718], [520, 748]], WT.part) + L([[490, 674], [478, 704], [484, 736]], WT.part);
    s += L([[540, 712], [495, 692], [462, 668]], WT.fine);
    // elbow: a gear that lets it bend
    s += S(k.gearPts(555, 728, 32, 11), WT.bold, H) + C(555, 728, 19, WT.part) + C(555, 728, 6, WT.part);
    for (let a = 45; a < 360; a += 90) s += rivet(555 + 12.5 * Math.cos(a * Math.PI / 180), 728 + 12.5 * Math.sin(a * Math.PI / 180), 2);

    // flared cuff
    s += S([[326, 606], [372, 596], [420, 574], [462, 558], [476, 628], [468, 708], [438, 790], [392, 746], [328, 722], [322, 664]], WT.edge);
    s += L([[446, 568], [458, 636], [450, 706], [424, 774]], WT.part) + L([[366, 598], [376, 662], [366, 732]], WT.part) + L([[350, 603], [358, 662], [349, 728]], WT.part);
    for (const [x, y] of [[452, 582], [464, 632], [461, 682], [449, 724], [433, 764]]) s += rivet(x, y);
    // stamped leaf on the cuff
    s += S([[394, 692], [398, 656], [422, 626], [434, 660], [420, 686]], WT.small) + L([[390, 704], [406, 672], [421, 634]], WT.fine);
    for (const d of [[[403, 678], [405, 658]], [[403, 678], [424, 670]], [[412, 658], [416, 642]], [[412, 658], [429, 652]]]) s += L(d, WT.fine);
    // back of the hand
    s += S([[336, 610], [290, 598], [244, 606], [228, 660], [240, 730], [290, 746], [336, 722], [344, 664]], WT.edge);
    s += L([[306, 604], [292, 664], [300, 740]], WT.part) + rivet(320, 640) + rivet(318, 704);
    // fingers curled into a fist: each a rounded plated tube, tip to the left
    const finger = (x0, x1, y, h) => {
      let o = S(arc(x0 + h, y, h, h, 90, 270).concat([[x1 - 8, y - h], [x1, y - h * 0.5], [x1, y + h * 0.5], [x1 - 8, y + h]]), WT.bold, H);
      for (const x of [x0 + h + 8, x0 + h + 40]) o += L([[x, y - h], [x + 7, y], [x, y + h]], WT.part) + L([[x + 6, y - h + 1], [x + 13, y], [x + 6, y + h - 1]], WT.fine);
      return o + rivet(x0 + h + 27, y, 3) + L(arc(x0 + h, y, h * 0.55, h * 0.55, 150, 230), WT.fine);
    };
    s += finger(196, 286, 724, 15) + finger(178, 292, 693, 17) + finger(166, 294, 658, 18) + finger(172, 296, 622, 18);
    // thumb on top: the perch
    s += S([[348, 646], [356, 604], [336, 578], [300, 566], [250, 564], [200, 565], [168, 568], [150, 578], [150, 592], [164, 603], [200, 605], [250, 605], [292, 606], [314, 628], [326, 654]], WT.edge);
    s += L([[196, 566], [188, 585], [196, 604]], WT.part) + L([[252, 564], [242, 585], [252, 605]], WT.part) + L([[306, 568], [294, 588], [300, 606]], WT.part);
    s += rivet(220, 585) + rivet(276, 584) + rivet(322, 592, 4) + L([[158, 578], [168, 574], [180, 576]], WT.fine);

    // ---- jesses and bell ----
    s += S(k.ribbon([[282, 750], [268, 776], [286, 798], [304, 828], [296, 846]], [6, 5, 5, 4, 3]), WT.part);
    s += S(k.ribbon([[280, 752], [252, 782], [250, 806]], [5, 5, 4]), WT.part);
    s += C(282, 752, 9, WT.bold) + C(282, 752, 4, WT.fine);
    s += C(250, 808, 6, WT.part) + S([[239, 818], [250, 812], [261, 818], [270, 838], [260, 854], [240, 854], [230, 838]], WT.bold) + L([[231, 838], [250, 843], [269, 838]], WT.part) + L([[250, 843], [250, 854]], WT.part) + rivet(250, 844, 3.5);
    s += G([[220, 830], [213, 822]], WT.small) + G([[218, 848], [208, 848]], WT.small) + G([[281, 828], [288, 820]], WT.small);

    // ---- a snail taking the long way to the perch ----
    s += S([[484, 672], [496, 668], [500, 650], [507, 642], [512, 652], [510, 668], [535, 678], [556, 690], [530, 690], [500, 683]], WT.part);
    s += C(526, 661, 19, WT.part) + L([[526, 661], [531, 658], [533, 665], [526, 671], [517, 666], [516, 655], [525, 648], [538, 651], [543, 662]], WT.small);
    s += L([[501, 648], [492, 632]], WT.small) + L([[508, 645], [509, 627]], WT.small) + C(491, 629, 4, WT.fine) + C(510, 624, 4, WT.fine) + dot(490, 629, 1.6, INK) + dot(509, 624, 1.6, INK);

    // ---- the castle wall in front ----
    F = [1, 0, 0];
    const top = TOP + 24, base = 866, merl = [[50, 156], [222, 328], [470, 574], [640, 700], [756, 800]];
    const wall = [[50, base], [50, TOP]];
    merl.forEach(([a, b], i) => { if (i) wall.push([a, top], [a, TOP]); wall.push([b, TOP]); if (b < 800) wall.push([b, top]); });
    wall.push([800, base]);
    s += S(wall, WT.edge, H);
    merl.forEach(([a, b]) => { s += L([[a, TOP + 9], [b, TOP + 9]], WT.small, H); });
    s += L([[50, top + 6], [800, top + 6]], WT.small, H);
    for (let x = 96; x < 790; x += 88) s += L([[x, top + 6], [x, base]], WT.small, H);
    const vine = k.smooth([[790, 818], [772, 834], [778, 848], [756, 860]]);
    s += L(vine, WT.small);
    for (let i = 3; i < vine.length; i += 5) { const [x, y] = vine[i], g = (i % 2) ? 1 : -1; s += S([[x, y], [x + g * 6, y - 8], [x + g * 14, y - 7], [x + g * 15, y], [x + g * 8, y + 5]], WT.fine); }

    // ---- a mouse with home-made wings, sure the glove is for her ----
    frame(M0, 100, 832, 103, TOP);
    const wing = sg => { const X = u => 100 + sg * u; let o = S([[X(14), 792], [X(30), 762], [X(46), 748], [X(46), 764], [X(49), 778], [X(40), 780], [X(44), 794], [X(33), 794], [X(34), 807], [X(14), 808]], WT.part);
      return o + L([[X(14), 797], [X(40), 758]], WT.fine) + L([[X(14), 800], [X(43), 778]], WT.fine) + L([[X(14), 804], [X(36), 793]], WT.fine); };
    s += wing(-1) + wing(1);
    s += L(k.smooth([[112, 822], [138, 830], [146, 815], [140, 805]]), WT.part);
    s += S([[88, 780], [112, 780], [120, 804], [116, 824], [100, 830], [84, 824], [80, 804]], WT.bold);
    s += S(arc(90, 830, 10, 5, 0, 360), WT.part) + S(arc(112, 830, 10, 5, 0, 360), WT.part);
    s += C(80, 747, 13, WT.part) + C(120, 747, 13, WT.part) + C(80, 747, 7, WT.fine) + C(120, 747, 7, WT.fine);
    s += S([[82, 754], [100, 747], [118, 754], [121, 768], [111, 782], [100, 788], [89, 782], [79, 768]], WT.bold);
    s += C(92, 765, 5, WT.fine) + C(108, 765, 5, WT.fine) + dot(93, 764, 2.6, INK) + dot(109, 764, 2.6, INK) + C(100, 776, 3.5, WT.small);
    for (const sg of [-1, 1]) s += L([[100 + sg * 7, 778], [100 + sg * 27, 773]], WT.fine) + L([[100 + sg * 7, 781], [100 + sg * 26, 783]], WT.fine);
    s += L([[88, 790], [112, 808]], WT.small) + L([[112, 790], [88, 808]], WT.small) + C(100, 799, 3, WT.fine);   // the straps
    s += S([[88, 806], [96, 800], [98, 808], [90, 812]], WT.fine) + S([[112, 806], [104, 800], [102, 808], [110, 812]], WT.fine);

    // ---- a cat who also has plans ----
    frame(M0 * 0.88, 365, 838, 522, TOP);
    s += S(k.ribbon([[392, 826], [414, 844], [414, 878], [400, 898], [408, 914], [424, 916]], [9, 9, 9, 8, 8, 6]), WT.bold);
    for (const [a, b] of [[[405, 862], [421, 867]], [[397, 880], [413, 888]], [[395, 902], [410, 896]]]) s += L([a, b], WT.small);
    s += S([[351, 778], [340, 795], [330, 815], [332, 832], [350, 838], [386, 836], [401, 820], [397, 797], [383, 779]], WT.bold);
    s += L([[340, 830], [344, 807], [358, 797]], WT.small) + L([[392, 828], [389, 808], [376, 798]], WT.small);
    for (const x of [357, 376]) s += S(arc(x, 833, 10, 6, 0, 360), WT.part) + L([[x - 3, 834], [x - 3, 839]], WT.fine) + L([[x + 3, 834], [x + 3, 839]], WT.fine);
    s += S([[340, 757], [335, 728], [351, 737], [364, 733], [378, 737], [394, 726], [391, 756], [395, 772], [382, 785], [364, 788], [347, 784], [336, 771]], WT.bold);
    s += L([[341, 748], [340, 736], [348, 742]], WT.fine) + L([[389, 746], [390, 735], [381, 741]], WT.fine);
    for (const x of [354, 376]) s += C(x, 753, 7, WT.small) + dot(x - 2, 750, 3.4, INK);
    s += S([[361, 764], [369, 764], [365, 769]], WT.small, H) + L([[365, 769], [360, 775], [355, 773]], WT.fine) + L([[365, 769], [370, 775], [375, 773]], WT.fine);
    for (const sg of [-1, 1]) s += L([[365 + sg * 14, 768], [365 + sg * 40, 763]], WT.fine) + L([[365 + sg * 14, 772], [365 + sg * 39, 776]], WT.fine);
    for (const d of [[[359, 736], [361, 744]], [[366, 735], [366, 744]], [[373, 736], [371, 744]]]) s += L(d, WT.small);


    // ---- the start of the visitor: two feet gripping the thumb, and a first bit of tummy ----
    F = [1, 0, 0];
    const perch = 768 - M0 * 800 + M0 * 236, ground = TOP - M0 * (832 - 565);     // middle of the thumb
    const foot = x => {
      let o = "";
      for (const t of [[[x, ground - 40], [x, ground - 20]], [[x, ground - 20], [x - 15, ground - 15], [x - 21, ground - 3], [x - 19, ground + 11]], [[x, ground - 20], [x - 1, ground - 4], [x + 1, ground + 11]], [[x, ground - 20], [x + 15, ground - 14], [x + 21, ground - 2], [x + 19, ground + 11]]]) o += k.dotted(k.smooth(t), 7, 2.1);
      return o;
    };
    s += foot(perch - 30) + foot(perch + 30);
    s += k.dotted(k.smooth([[perch - 72, ground - 92], [perch - 52, ground - 56], [perch - 24, ground - 44], [perch, ground - 40], [perch + 24, ground - 44], [perch + 52, ground - 56], [perch + 72, ground - 92]]), 9, 2.1);

    // ---- four idea cards: feathers, claws, eyes, beaks ----
    const card = x => {
      const y = 878, w = 176, h = 140, r = 16;
      return S([].concat(arc(x + r, y + r, r, r, 180, 270), arc(x + w - r, y + r, r, r, 270, 360), arc(x + w - r, y + h - r, r, r, 0, 90), arc(x + r, y + h - r, r, r, 90, 180), [[x, y + r]]), WT.part, H);
    };
    const X = [50, 241, 433, 624];
    X.forEach(x => { s += card(x); });
    // feathers: a quill, a round fluffy one, a long barred tail feather
    s += feather(X[0] + 30, 990, -66, 92);
    {
      const cx = X[0] + 94, cy = 958;
      s += S([[cx, cy + 40], [cx - 18, cy + 26], [cx - 24, cy + 4], [cx - 20, cy - 22], [cx - 4, cy - 46], [cx + 2, cy - 52], [cx + 14, cy - 36], [cx + 24, cy - 14], [cx + 22, cy + 16], [cx + 12, cy + 30]], WT.part);
      s += L([[cx, cy + 52], [cx + 1, cy + 10], [cx + 1, cy - 34]], WT.part);
      for (let i = 0; i < 5; i++) { const v = cy + 24 - i * 14; s += L([[cx + 1, v], [cx - 9, v - 6], [cx - 16, v - 14]], WT.fine) + L([[cx + 1, v], [cx + 10, v - 6], [cx + 17, v - 14]], WT.fine); }
      const spine = [[X[0] + 134, 1004], [X[0] + 140, 960], [X[0] + 150, 922], [X[0] + 162, 892]];
      s += S(k.ribbon(spine, [3, 13, 12, 2]), WT.part) + L(spine, WT.small);
      const q = k.smooth(spine);
      for (let i = 4; i < q.length - 3; i += 4) s += L([[q[i][0] - 11, q[i][1] - 2], [q[i][0], q[i][1] + 5], [q[i][0] + 11, q[i][1] + 1]], WT.small);
    }
    // claws: a hooked talon foot and a webbed paddle
    {
      const x = X[1] + 52, y = 928;
      s += S(k.ribbon([[x, 886], [x + 2, 910], [x, y]], [9, 9, 11]), WT.part);
      for (let v = 892; v < 924; v += 9) s += L([[x - 7, v], [x + 1, v + 4], [x + 9, v]], WT.fine);
      for (const [mx, my, tx, ty] of [[-26, 10, -32, 42], [-2, 30, -4, 60], [26, 14, 30, 46]]) {
        s += S(k.ribbon([[x, y], [x + mx, y + my], [x + tx, y + ty]], [9, 6.5, 5]), WT.part);
        const d = tx < -10 ? -1 : 1, X0 = x + tx, Y0 = y + ty;
        s += L([[x + mx - 5, y + my + 1], [x + mx + 5, y + my + 3]], WT.fine);
        s += S([[X0 - 5, Y0 - 2], [X0 + 2 * d, Y0 - 6], [X0 + 10 * d, Y0 + 2], [X0 + 11 * d, Y0 + 13], [X0 + 5 * d, Y0 + 21], [X0 + 5 * d, Y0 + 10], [X0 - d, Y0 + 5]], WT.part);
      }
      s += C(x, y, 10, WT.part);
      const u = X[1] + 128;
      s += S(k.ribbon([[u, 886], [u, 908], [u, 930]], [7, 6, 7]), WT.part);
      s += S([[u - 7, 928], [u - 22, 950], [u - 36, 996], [u - 18, 987], [u - 2, 1002], [u + 14, 987], [u + 34, 996], [u + 22, 950], [u + 7, 928]], WT.part);
      s += L([[u - 2, 932], [u - 30, 990]], WT.small) + L([[u, 932], [u - 2, 996]], WT.small) + L([[u + 2, 932], [u + 28, 990]], WT.small);
    }
    // eyes: round owl, fierce eagle, sleepy
    {
      const x = X[2];
      s += C(x + 48, 922, 30, WT.part) + C(x + 48, 922, 21, WT.small) + dot(x + 48, 922, 12, INK) + dot(x + 43, 916, 4, "#fff");
      for (let a = 0; a < 360; a += 30) s += L([[x + 48 + 33 * Math.cos(a / 57.3), 922 + 33 * Math.sin(a / 57.3)], [x + 48 + 40 * Math.cos(a / 57.3), 922 + 40 * Math.sin(a / 57.3)]], WT.fine);
      s += S([[x + 96, 918], [x + 114, 904], [x + 140, 906], [x + 160, 920], [x + 142, 938], [x + 116, 940]], WT.part) + C(x + 130, 922, 12, WT.small) + dot(x + 130, 922, 6, INK);
      s += S([[x + 90, 896], [x + 120, 898], [x + 166, 914], [x + 164, 920], [x + 122, 908], [x + 94, 906]], WT.part);
      s += S([[x + 58, 988], [x + 74, 972], [x + 92, 966], [x + 110, 972], [x + 126, 988], [x + 92, 1000]], WT.part) + L([[x + 58, 988], [x + 92, 983], [x + 126, 988]], WT.bold) + dot(x + 92, 990, 6, INK);
      for (const d of [-22, 0, 22]) s += L([[x + 92 + d, 964 + Math.abs(d) / 4], [x + 92 + d * 1.3, 954 + Math.abs(d) / 4]], WT.small);
    }
    // beaks: hooked, long, and enormous
    {
      const x = X[3];
      s += S([[x + 16, 896], [x + 44, 890], [x + 68, 900], [x + 74, 920], [x + 68, 938], [x + 62, 922], [x + 44, 916], [x + 16, 918]], WT.part) + S([[x + 16, 920], [x + 50, 920], [x + 42, 932], [x + 16, 934]], WT.part) + dot(x + 34, 902, 2.5, INK);
      s += S([[x + 88, 900], [x + 100, 892], [x + 164, 934], [x + 160, 937], [x + 96, 916], [x + 88, 918]], WT.part) + L([[x + 90, 908], [x + 130, 920]], WT.small) + dot(x + 100, 901, 2.5, INK);
      s += S([[x + 22, 954], [x + 62, 944], [x + 112, 950], [x + 144, 968], [x + 152, 990], [x + 130, 980], [x + 96, 978], [x + 22, 978]], WT.part) + S([[x + 22, 980], [x + 90, 982], [x + 128, 986], [x + 100, 1000], [x + 60, 1004], [x + 22, 998]], WT.part);
      s += L([[x + 46, 949], [x + 42, 978]], WT.small) + L([[x + 118, 954], [x + 112, 978]], WT.small) + dot(x + 34, 964, 2.5, INK);
    }
    return s;
  }
};
