// Bear Mountain: a sleeping bear is the land. A castle sits on its back; the child grows the forest on its side.
module.exports = {
  rc: { cat: "K", type: 94, level: 2, title: "Bear Mountain", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const { earc, circ, smooth, ribbon, gearPts, dot, INK, PREV, TRACE, WT } = k;
    let s = "";
    const L = (p, w = WT.part, o = {}) => k.line(p, Object.assign({ w }, o));
    const S = (p, w = WT.part, o = {}) => k.solid(p, Object.assign({ w }, o));
    const H = { soft: false };
    // runs of points, each run one flowing curve; runs meet in a point (a lock of fur, a claw)
    const runs = list => [].concat(...list.map(r => smooth(r, 10).slice(0, -1)));
    // a closed outline rounded right through its points
    const round = p => smooth([p[p.length - 1]].concat(p, [p[0], p[1]]), 8).slice(8, -8);
    const far = { c: PREV };
    const box = (x, y, w, h, wt = WT.part) => S([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], wt, H);
    // three short hairs
    const tuft = (x, y, a, n = 13) => {
      let o = "";
      for (let i = -1; i <= 1; i++) {
        const r = (a + i * 9) * Math.PI / 180, px = x - Math.sin(r) * i * 6, py = y + Math.cos(r) * i * 6, l = i ? n * 0.75 : n;
        o += L([[px, py], [px + Math.cos(r) * l * 0.55, py + Math.sin(r) * l * 0.55 + 1], [px + Math.cos(r) * l, py + Math.sin(r) * l + 4]], WT.fine);
      }
      return o;
    };

    // ---------- sky ----------
    const cloud = (x, y, f) => L([].concat(earc(x, y, 24 * f, 15 * f, 170, 290), earc(x + 30 * f, y - 9 * f, 25 * f, 20 * f, 200, 335), earc(x + 58 * f, y, 24 * f, 15 * f, 260, 370), [[x + 40 * f, y + 9 * f], [x - 22 * f, y + 8 * f]]), WT.small, far);
    s += cloud(190, 232, 1.2) + cloud(652, 342, 1);
    s += S([].concat(earc(740, 250, 36, 36, -70, 160), earc(727, 236, 30, 30, 128, -38)), WT.part);
    [[668, 226], [782, 312], [330, 290], [285, 392]].forEach(([x, y]) => { s += L([[x - 7, y], [x + 7, y]], WT.small) + L([[x, y - 7], [x, y + 7]], WT.small); });
    const bird = (x, y, f) => L([[x - 14 * f, y - 4 * f], [x - 7 * f, y - 8 * f], [x, y]], WT.small) + L([[x, y], [x + 7 * f, y - 8 * f], [x + 14 * f, y - 4 * f]], WT.small);
    s += bird(350, 225, 1) + bird(385, 252, 0.7);

    // ---------- far mountains ----------
    s += L(smooth([[50, 700], [85, 652], [106, 636], [128, 646], [154, 608], [176, 592], [200, 614], [250, 676], [275, 654], [300, 644], [326, 664], [380, 730]], 8), WT.small, far);
    s += L([[88, 653], [105, 660], [118, 650], [130, 660]], WT.fine, far) + L([[155, 614], [170, 622], [184, 611], [198, 618]], WT.fine, far);
    s += L(smooth([[620, 560], [660, 502], [690, 466], [714, 482], [744, 456], [772, 490], [800, 540]], 8), WT.small, far);
    s += L([[668, 494], [686, 500], [700, 489], [712, 496]], WT.fine, far);

    // ---------- the bear's back (the mountain) ----------
    const back = [[255, 700], [292, 628], [340, 548], [400, 486], [470, 456], [550, 452], [625, 476], [695, 532], [752, 618], [784, 708], [790, 800], [772, 858], [730, 888], [650, 894], [450, 894], [300, 890]];
    s += S(back, WT.edge);
    // little tail on the rump
    s += S(round([[778, 728], [789, 729], [796, 736], [800, 748], [797, 760], [789, 768], [777, 768], [771, 750]]), WT.bold) + tuft(782, 748, 5, 9);
    // fur along the ridge and down the rump
    [[358, 552, 130], [705, 566, 52], [765, 760, 85]].forEach(([x, y, a]) => { s += tuft(x, y, a, 15); });

    // hind leg: the round thigh and the paw lying forward
    s += L(smooth([[762, 752], [722, 712], [662, 698], [600, 718], [564, 762], [556, 802], [566, 828], [592, 845]], 8), WT.edge) + L([[724, 846], [736, 812], [730, 780]], WT.part);
    [[625, 738, 122]].forEach(([x, y, a]) => { s += tuft(x, y, a, 13); });
    s += S(round([[712, 858], [690, 842], [650, 836], [600, 838], [556, 842], [524, 850], [506, 864], [504, 882], [520, 895], [560, 898], [620, 898], [672, 896], [704, 888], [716, 874]]), WT.edge);
    s += L(smooth([[508, 866], [524, 862], [544, 863]], 8), WT.part) + L(smooth([[506, 882], [524, 880], [544, 882]], 8), WT.part);
    s += L(smooth([[576, 862], [606, 856], [640, 860]], 8), WT.small);

    // ---------- castle on the shoulder ----------
    const merlons = (x, y, w, n) => { const u = w / (2 * n - 1); const p = [[x, y + 14]]; for (let i = 0; i < n; i++) p.push([x + 2 * i * u, y], [x + (2 * i + 1) * u, y], [x + (2 * i + 1) * u, y + 10], [x + Math.min(w, (2 * i + 2) * u), y + 10]); p[p.length - 1] = [x + w, y]; p.pop(); p.push([x + w, y + 14]); return p; };
    const bricks = list => list.map(([x, y]) => L([[x, y], [x + 17, y]], WT.fine, H) + L([[x + 8, y], [x + 8, y + 9]], WT.fine, H)).join("");
    const win = (x, y, w = 14, h = 24) => S([[x - w / 2, y + h], ...earc(x, y + w / 2, w / 2, w / 2, 180, 360), [x + w / 2, y + h]], WT.small) + L([[x, y], [x, y + h]], WT.fine, H);
    const flag = (x, y, h, w) => L([[x, y], [x, y - h]], WT.part, H) + S([[x, y - h], [x + w * 0.5, y - h + 3], [x + w, y - h - 1], [x + w * 0.75, y - h + 9], [x + w, y - h + 19], [x + w * 0.5, y - h + 20], [x, y - h + 17]], WT.small) + dot(x, y - h - 2, 3, INK);
    const roof = (cx, y, hw, h) => S([[cx - hw - 8, y], [cx - hw * 0.45, y - h * 0.42], [cx, y - h], [cx + hw * 0.45, y - h * 0.42], [cx + hw + 8, y], [cx, y + 5]], WT.bold) + L([[cx - hw * 0.6, y - h * 0.25], [cx, y - h * 0.2], [cx + hw * 0.6, y - h * 0.25]], WT.fine) + L([[cx - hw * 0.3, y - h * 0.55], [cx, y - h * 0.5], [cx + hw * 0.3, y - h * 0.55]], WT.fine);
    // keep
    s += box(468, 340, 100, 124, WT.bold);
    s += S(merlons(462, 324, 112, 4), WT.bold, H);
    s += win(496, 356) + win(540, 356);
    s += bricks([[474, 395], [538, 400], [476, 420]]);
    // gate
    s += S([[494, 466], ...earc(518, 424, 24, 24, 180, 360), [542, 466]], WT.part);
    [506, 518, 530].forEach(x => { s += L([[x, 404 + Math.abs(x - 518) / 3], [x, 456]], WT.fine, H); });
    [420, 438].forEach(y => { s += L([[495, y], [541, y]], WT.fine, H); });
    // left tower
    s += S([[420, 484], [424, 320], [472, 320], [476, 466], [450, 470]], WT.bold, H);
    s += roof(448, 320, 26, 66) + flag(448, 254, 34, 36) + win(448, 345) + bricks([[428, 388], [452, 408], [430, 440]]);
    // right tower: flat top with a watchman who has just noticed the snoring
    s += S([[564, 466], [566, 353], [614, 353], [620, 486], [590, 474]], WT.bold, H);
    s += S(circ(590, 326, 13), WT.part) + S([[575, 322], [578, 310], [590, 304], [602, 310], [605, 322]], WT.part) + L([[590, 304], [590, 296]], WT.small, H);
    s += dot(585, 326, 2.2, INK) + dot(595, 326, 2.2, INK) + L(circ(590, 334, 3), WT.fine);
    s += S(merlons(558, 340, 64, 3), WT.bold, H) + win(590, 385) + bricks([[572, 425], [595, 445]]);
    // boulders where the walls meet the fur
    [[420, 484, 20, 11], [452, 474, 17, 10], [482, 468, 13, 8], [558, 468, 14, 9], [590, 478, 20, 11], [619, 488, 14, 9]].forEach(([x, y, a, b]) => { s += S([[x - a, y + 3], [x - a * 0.6, y - b * 0.7], [x + a * 0.2, y - b], [x + a * 0.9, y - b * 0.2], [x + a, y + b * 0.6], [x, y + b]], WT.part); });

    // ---------- rope ladder down the shoulder, with a climber ----------
    const lx = y => 432 - (y - 486) * 0.1 + Math.sin((y - 486) / 70) * 5;
    const rail = d => { const p = []; for (let y = 488; y <= 846; y += 18) p.push([lx(y) + d, y]); return p; };
    s += L(rail(-11), WT.small) + L(rail(11), WT.small);
    for (let y = 504; y < 846; y += 18) s += L([[lx(y) - 11, y], [lx(y) + 11, y]], WT.small, H);
    const cx = lx(622);
    [[-1, 684], [1, 700]].forEach(([d, y]) => { s += S(ribbon([[cx + d * 9, 648], [cx + d * 17, (650 + y) / 2], [lx(y) + d * 11, y - 3]], [8, 7, 6]), WT.part) + S(round([[lx(y) + d * 4, y - 6], [lx(y) + d * 15, y - 6], [lx(y) + d * 20, y], [lx(y) + d * 14, y + 5], [lx(y) + d * 4, y + 4]]), WT.part); });
    [-1, 1].forEach(d => { s += S(ribbon([[cx + d * 11, 614], [cx + d * 24, 592], [lx(562) + d * 17, 566]], [7, 6, 5]), WT.part) + S(circ(lx(560) + d * 14, 560, 7), WT.part); });
    s += S(round([[cx - 13, 606], [cx, 603], [cx + 13, 606], [cx + 16, 632], [cx + 19, 652], [cx, 656], [cx - 19, 652], [cx - 16, 632]]), WT.bold) + L([[cx - 15, 636], [cx, 640], [cx + 15, 636]], WT.part);
    // head from behind, ears, and a soft pointed cap
    s += S(circ(cx - 14, 593, 4), WT.part) + S(circ(cx + 14, 593, 4), WT.part) + S(circ(cx, 591, 14), WT.bold);
    s += S(round([[cx - 15, 589], [cx - 10, 577], [cx + 2, 573], [cx + 16, 567], [cx + 27, 569], [cx + 18, 578], [cx + 15, 589], [cx, 594]]), WT.part) + S(circ(cx + 28, 569, 3.5), WT.part);

    // ---------- forest: three finished trees, the rest only begun ----------
    const pine = (x, y, f, o) => {
      const p = [[x, y - 66 * f], [x + 15 * f, y - 44 * f], [x + 7 * f, y - 45 * f], [x + 22 * f, y - 22 * f], [x + 11 * f, y - 24 * f], [x + 28 * f, y], [x, y - 4 * f], [x - 28 * f, y], [x - 11 * f, y - 24 * f], [x - 22 * f, y - 22 * f], [x - 7 * f, y - 45 * f], [x - 15 * f, y - 44 * f]];
      if (o) return L(p, WT.small, Object.assign({ close: true, soft: false }, o));
      return S([[x - 4 * f, y - 5], [x + 4 * f, y - 5], [x + 5 * f, y + 13 * f], [x - 5 * f, y + 13 * f]], WT.part, H) + S(p, WT.part, H) +
        L([[x + 2, y - 52 * f], [x + 9 * f, y - 45 * f]], WT.fine) + L([[x + 3, y - 32 * f], [x + 14 * f, y - 25 * f]], WT.fine) + L([[x + 4, y - 11 * f], [x + 17 * f, y - 4 * f]], WT.fine);
    };
    const oakPts = (x, y, r) => { const p = []; for (let i = 0; i < 7; i++) { const a = i * 360 / 7 - 90, b = a + 360 / 7, R = Math.PI / 180; const m = (a + b) / 2; p.push([x + r * Math.cos(a * R), y + r * Math.sin(a * R)], [x + r * 1.2 * Math.cos((a + 13) * R), y + r * 1.2 * Math.sin((a + 13) * R)], [x + r * 1.28 * Math.cos(m * R), y + r * 1.28 * Math.sin(m * R)], [x + r * 1.2 * Math.cos((b - 13) * R), y + r * 1.2 * Math.sin((b - 13) * R)]); } return p; };
    const oak = (x, y, r) => S([[x - 4, y + r], [x + 4, y + r], [x + 7, y + r * 2.1], [x - 7, y + r * 2.1]], WT.part, H) + S(oakPts(x, y, r), WT.part) +
      L(earc(x - r * 0.3, y - r * 0.2, r * 0.4, r * 0.35, 200, 330), WT.fine) + L(earc(x + r * 0.25, y + r * 0.35, r * 0.4, r * 0.35, 20, 150), WT.fine) + L([[x, y + r * 2], [x, y + r * 0.9], [x - 8, y + r * 0.55]], WT.fine) + L([[x, y + r * 1.2], [x + 8, y + r * 0.8]], WT.fine);
    s += pine(668, 600, 1) + oak(718, 622, 23) + pine(712, 690, 0.85);
    // one to trace, then only trunks
    s += pine(620, 604, 0.95, { c: TRACE, dash: "7 8" }) + L([[620, 605], [620, 616]], WT.part);
    s += L(oakPts(657, 660, 22), WT.small, { c: TRACE, dash: "7 8", close: true }) + L([[657, 685], [657, 704]], WT.part);
    const trunk = (x, y) => { const P = a => a.map(([u, v]) => [x + u, y + v]);
      return S(runs([P([[-10, 2], [-5, -3], [-3, -10], [-6, -20], [-13, -28]]), P([[-13, -28], [-9, -31]]), P([[-9, -31], [-4, -24], [0, -19], [4, -25], [9, -32]]), P([[9, -32], [13, -29]]), P([[13, -29], [6, -20], [3, -12], [5, -4], [10, 2]]), P([[10, 2], [0, 3], [-10, 2]])]), WT.part) + L(P([[-17, 3], [-5, 5], [8, 2], [18, 4]]), WT.small); };
    [[545, 556], [500, 622], [580, 678], [512, 710], [635, 530]].forEach(([x, y]) => { s += trunk(x, y); });

    // ---------- the near front leg, reaching back to the shoulder ----------
    s += L([[350, 668], [392, 702], [416, 752], [428, 808], [420, 848], [402, 864]], WT.edge);

    // ---------- the head, asleep on its paws ----------
    const ear = (x, y, d) => S(circ(x, y, 46), WT.edge) + L(earc(x + d * 3, y + 4, 27, 27, d < 0 ? 100 : 180, d < 0 ? 360 : 440), WT.part) + tuft(x + d * 6, y + 14, -90 - d * 25, 12);
    s += ear(124, 660, -1) + ear(340, 660, 1);
    const half = [[[232, 624], [272, 627], [308, 640], [338, 664], [356, 694], [366, 732], [370, 766], [378, 792]], [[378, 792], [366, 794], [357, 790]], [[357, 790], [352, 814], [334, 836], [308, 850], [272, 864], [232, 868]]];
    s += S(runs(half.concat(half.slice().reverse().map(r => r.slice().reverse().map(([x, y]) => [464 - x, y])))), WT.edge);
    // fur on brow and cheeks
    s += tuft(232, 648, -90, 16) + tuft(118, 750, 120) + tuft(346, 750, 60);
    // closed eyes with lids, lashes and brows
    [[170, -1], [294, 1]].forEach(([x, d]) => {
      s += L(earc(x, 716, 28, 17, 15, 165), WT.bold);
      [50, 90, 130].forEach(a => { const r = a * Math.PI / 180; s += L([[x + 28 * Math.cos(r), 716 + 17 * Math.sin(r)], [x + 36 * Math.cos(r), 716 + 27 * Math.sin(r)]], WT.small, H); });
      s += L([[x - 24, 686 + (d < 0 ? 3 : -3)], [x, 680], [x + 24, 686 + (d > 0 ? 3 : -3)]], WT.bold);
    });
    // muzzle, nose, mouth
    s += S(round([[232, 738], [254, 739], [276, 748], [294, 762], [307, 780], [314, 800], [312, 818], [303, 834], [288, 845], [262, 854], [232, 857], [202, 854], [176, 845], [161, 834], [152, 818], [150, 800], [157, 780], [170, 762], [188, 748], [210, 739]]), WT.bold);
    s += S(round([[199, 764], [207, 756], [219, 751], [232, 750], [245, 751], [257, 756], [265, 764], [262, 776], [253, 786], [242, 793], [232, 795], [222, 793], [211, 786], [202, 776]]), WT.edge);
    for (let y = 772; y <= 788; y += 5) s += L([[232 - (796 - y) * 1.1, y], [232 + (796 - y) * 1.1, y]], WT.small, H);
    s += L(earc(219, 762, 9, 5, 180, 330), WT.small);
    s += L([[232, 796], [232, 816]], WT.part, H) + L(runs([[[194, 812], [204, 823], [216, 827], [226, 823], [232, 815]], [[232, 815], [238, 823], [248, 827], [260, 823], [270, 812]]]).concat([[270, 812]]), WT.bold);
    [[178, 796], [172, 810], [183, 819]].forEach(([x, y]) => { s += dot(x, y, 1.8, INK); });
    // a small snore bubble from one nostril
    s += S(circ(285, 768, 14), WT.part) + L(earc(285, 768, 9, 9, 185, 265), WT.small) + L([[266, 766], [271, 768]], WT.small);

    // ---------- front paws under the chin ----------
    const paw = (x, y) => {
      let o = S(round([[x - 63, y + 18], [x - 62, y + 2], [x - 53, y - 13], [x - 38, y - 23], [x - 18, y - 29], [x, y - 30], [x + 20, y - 29], [x + 40, y - 22], [x + 54, y - 12], [x + 62, y + 2], [x + 63, y + 18], [x + 54, y + 28], [x + 30, y + 33], [x, y + 34], [x - 30, y + 33], [x - 54, y + 28]]), WT.edge);
      [-31, 0, 31].forEach(d => { o += L([[x + d * 0.9, y + 4], [x + d, y + 18], [x + d, y + 31]], WT.part); });
      [-46, -15, 16, 47].forEach(d => { o += S(runs([[[x + d - 1, y + 40], [x + d - 6, y + 33], [x + d - 6, y + 27], [x + d, y + 24], [x + d + 6, y + 27], [x + d + 5, y + 33], [x + d - 1, y + 40]]]), WT.part); });
      return o;
    };
    s += paw(132, 858) + paw(348, 858);

    // a robin that thinks the head is a good place to sit
    s += S([[207, 601], [193, 590], [188, 597], [201, 612]], WT.small, H);
    s += S([[200, 604], [212, 591], [228, 588], [240, 596], [243, 608], [232, 622], [213, 620]], WT.part) + S(circ(236, 590, 11), WT.part);
    s += S([[246, 586], [258, 590], [246, 596]], WT.small, H) + dot(238, 588, 2.3, INK) + L([[209, 603], [223, 610], [235, 605]], WT.small) + L([[217, 621], [215, 630]], WT.small, H) + L([[229, 621], [230, 630]], WT.small, H);

    // ---------- snores ----------
    const zed = (x, y, a, t) => S([[x, y], [x + a, y - 4], [x + a + 2, y + t], [x + t * 1.6, y + a - t], [x + a + 3, y + a - t - 4], [x + a + 4, y + a - 3], [x + 2, y + a], [x, y + a - t], [x + a - t * 1.6, y + t], [x + 1, y + t + 3]], WT.part, H);
    s += zed(108, 558, 30, 9) + zed(66, 488, 42, 12) + zed(100, 385, 56, 16);

    // ---------- the river, a boat and a water mill ----------
    const bank = [[50, 905], [110, 900], [200, 910], [320, 903], [450, 908], [560, 904], [660, 912], [800, 902]];
    s += L(bank, WT.bold);
    for (let x = 70; x < 640; x += 47) s += L([[x, 903], [x + 3, 893]], WT.small, H) + L([[x + 6, 903], [x + 11, 895]], WT.small, H);
    const wave = (x, y, n) => { const p = []; for (let i = 0; i <= n * 2; i++) p.push([x + i * 13, y + (i % 2 ? -5 : 0)]); return L(p, WT.small); };
    s += wave(70, 938, 3) + wave(190, 1000, 4) + wave(470, 1008, 3) + wave(70, 988, 2) + wave(360, 992, 2);
    // the rower, shushing everybody
    s += S(ribbon([[292, 966], [288, 946], [290, 932]], [13, 14, 11]), WT.part);
    s += S(circ(290, 920, 13), WT.part) + S([[272, 913], [290, 897], [308, 913], [290, 909]], WT.part) + dot(285, 917, 2, INK) + dot(297, 917, 2, INK);
    s += S(ribbon([[299, 948], [313, 958], [297, 946]], [5, 5, 4]), WT.small) + S([[288.5, 939], [289, 923], [292, 921], [295, 923], [295, 938], [300, 941], [299, 949], [291, 951], [286, 946]], WT.small) + L([[279, 928], [286, 928]], WT.small) + L([[297, 928], [304, 928]], WT.small);
    s += S(runs([[[222, 958], [246, 961], [270, 963], [320, 963], [350, 960], [372, 954]], [[372, 954], [364, 972], [348, 986], [312, 993], [270, 992], [240, 983], [230, 972], [222, 958]]]), WT.bold) + L([[232, 970], [295, 977], [362, 968]], WT.small);
    s += L([[268, 952], [226, 998]], WT.part, H) + S(ribbon([[232, 992], [214, 1010]], [3, 8]), WT.small) + L([[200, 1014], [214, 1017]], WT.small) + wave(365, 978, 1);
    // mill house on the water, its gear wheel on a level axle
    s += box(734, 938, 58, 48, WT.bold) + S([[724, 942], [761, 908], [798, 942]], WT.bold, H) + L([[740, 930], [788, 930]], WT.fine, H);
    s += S([[754, 986], ...earc(767, 964, 13, 13, 180, 360), [780, 986]], WT.part);
    s += S(gearPts(690, 964, 40, 12), WT.bold, H) + L(circ(690, 964, 29), WT.part);
    for (let a = 0; a < 360; a += 60) { const r = a * Math.PI / 180; s += L([[690 + 9 * Math.cos(r), 964 + 9 * Math.sin(r)], [690 + 29 * Math.cos(r), 964 + 29 * Math.sin(r)]], WT.part, H); }
    s += S([[692, 960], [734, 960], [734, 968], [692, 968]], WT.part, H) + S(circ(690, 964, 9), WT.part) + dot(690, 964, 3.5, INK);
    s += wave(640, 1010, 5) + wave(728, 992, 2);

    // ---------- more small lives ----------
    // a duck and two ducklings paddling past
    const duck = (x, y, f) => { const P = a => a.map(([u, v]) => [x + u * f, y + v * f]);
      return S(runs([P([[-22, -11], [-13, -6], [-3, -6], [5, -9], [5, -17], [9, -23], [15, -25], [21, -20], [22, -17]]), P([[22, -17], [26, -15], [30, -13]]), P([[30, -13], [24, -11], [19, -11]]), P([[19, -11], [20, -3], [14, 3], [4, 7], [-8, 6], [-17, 1], [-22, -11]])]), WT.part) + dot(x + 14 * f, y - 18 * f, 2.2 * f, INK) + L(P([[-11, -1], [-3, 2], [6, -2]]), WT.small) + L(P([[-24, 9], [18, 9]]), WT.small, H); };
    s += duck(560, 970, 1.1) + duck(507, 976, 0.65) + duck(466, 973, 0.65);
    // campers on the tip of an ear
    s += S([[318, 618], [341, 582], [364, 618], [341, 621]], WT.bold, H) + S([[332, 619], [341, 598], [350, 619]], WT.small, H) + L([[341, 582], [341, 566]], WT.small, H) + S([[341, 566], [356, 571], [341, 577]], WT.small, H);
    // a balloon come to see the snoring
    const bx = 250, by = 310;
    s += S([[bx - 10, by + 40], [bx - 34, by + 16], [bx - 40, by - 12], [bx - 28, by - 38], [bx, by - 48], [bx + 28, by - 38], [bx + 40, by - 12], [bx + 34, by + 16], [bx + 10, by + 40]], WT.bold);
    s += L([[bx - 7, by + 40], [bx - 17, by - 8], [bx - 3, by - 47]], WT.small) + L([[bx + 7, by + 40], [bx + 17, by - 8], [bx + 3, by - 47]], WT.small);
    s += L([[bx - 9, by + 41], [bx - 12, by + 62]], WT.small, H) + L([[bx + 9, by + 41], [bx + 12, by + 62]], WT.small, H);
    s += S(circ(bx, by + 56, 7), WT.part) + dot(bx - 2, by + 56, 1.6, INK) + dot(bx + 3, by + 56, 1.6, INK) + S([[bx - 15, by + 62], [bx + 15, by + 62], [bx + 12, by + 80], [bx - 12, by + 80]], WT.part, H) + L([[bx - 14, by + 69], [bx + 14, by + 69]], WT.fine, H);
    return s;
  }
};
