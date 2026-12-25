module.exports = {
  rc: { cat: "K", type: 96, level: 2, title: "Long Evening", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const { line, solid, ribbon, earc, circ, smooth, gearPts, heartPts, dot, dotted, INK, PREV, WT } = k;
    let s = "";
    const hard = w => ({ w, soft: false });
    const fine = (p, o = {}) => line(p, Object.assign({ w: WT.fine }, o));
    const far = (p, o = {}) => fine(p, Object.assign({ c: PREV }, o));
    const cos = a => Math.cos(a * Math.PI / 180), sin = a => Math.sin(a * Math.PI / 180);
    // parallel lines clipped to a polygon, on one shared grid so overlapping shapes join up
    const hatch = (poly, ang, gap) => {
      const c = cos(ang), sn = sin(ang), R = poly.map(([x, y]) => [x * c + y * sn, -x * sn + y * c]);
      const ys = R.map(p => p[1]); let out = "";
      for (let v = Math.ceil(Math.min(...ys) / gap) * gap; v < Math.max(...ys); v += gap) {
        const xs = [];
        R.forEach((a, i) => { const b = R[(i + 1) % R.length]; if ((a[1] > v) !== (b[1] > v)) xs.push(a[0] + (b[0] - a[0]) * (v - a[1]) / (b[1] - a[1])); });
        xs.sort((a, b) => a - b);
        for (let i = 0; i + 1 < xs.length; i += 2) if (xs[i + 1] - xs[i] > 1) out += fine([[xs[i], v], [xs[i + 1], v]].map(([u, w]) => [u * c - w * sn, u * sn + w * c]), { soft: false });
      }
      return out;
    };

    // ---- sky: a sleepy sun going down, long thin clouds, birds going home ----
    const HZ = 432;
    s += solid([...earc(160, HZ, 62, 62, 180, 360)], { w: WT.edge });
    for (let a = 210; a <= 330; a += 20) s += line([[160 + 74 * cos(a), HZ + 74 * sin(a)], [160 + (a % 40 === 30 ? 106 : 92) * cos(a), HZ + (a % 40 === 30 ? 106 : 92) * sin(a)]], hard(WT.part));
    s += line(smooth([[130, 402], [140, 408], [150, 402]]), { w: WT.part }) + line(smooth([[170, 402], [180, 408], [190, 402]]), { w: WT.part }) + line(smooth([[144, 416], [160, 422], [176, 416]]), { w: WT.part }) + fine(circ(128, 418, 6), { close: true }) + fine(circ(192, 418, 6), { close: true });
    const cloud = (x, y, w) => { const u = w / 100; return solid([...earc(x + 20 * u, y - 8 * u, 20 * u, 9 * u, 90, 270), ...earc(x + 40 * u, y - 16 * u, 22 * u, 20 * u, 190, 340), ...earc(x + 70 * u, y - 12 * u, 20 * u, 15 * u, 250, 380), ...earc(x + 86 * u, y - 7 * u, 16 * u, 8 * u, 290, 450)], { w: WT.small }); };
    s += cloud(185, 244, 130) + cloud(580, 234, 110) + cloud(640, 326, 120) + cloud(70, 270, 70);
    [[540, 290, 14], [568, 272, 10], [512, 312, 9]].forEach(([x, y, r]) => s += line(smooth([[x - r, y - r * 0.2], [x - r * 0.5, y - r * 0.5], [x, y]]), { w: WT.part }) + line(smooth([[x, y], [x + r * 0.5, y - r * 0.5], [x + r, y - r * 0.2]]), { w: WT.part }));

    // ---- far country: hills and a little windmill ----
    s += far(smooth([[50, HZ], [190, HZ], [270, 410], [330, 424], [400, 446], [520, 420], [610, 398], [700, 422], [800, 408]]), { w: WT.small });
    s += far([[730, 417], [736, 372], [752, 372], [758, 413]], { soft: false }) + far([[734, 372], [744, 360], [754, 372]], { soft: false }) + far(circ(744, 376, 4), { close: true });
    [20, 110, 200, 290].forEach(a => s += far([[744, 376], [744 + 30 * cos(a), 376 + 30 * sin(a)], [744 + 29 * cos(a + 22), 376 + 29 * sin(a + 22)]], { close: true, soft: false }));
    [[262, 418], [286, 416], [548, 418], [570, 414]].forEach(([x, y]) => s += far([[x - 9, y], [x, y - 26], [x + 9, y]], { close: true, soft: false }));

    // every shadow starts at the feet and runs away from the sun: these show the way
    const way = (x, y, n = 70) => line([[x, y], [x + 0.75 * n, y + 0.66 * n]], { w: WT.part, c: PREV, dash: "2 10", soft: false });

    // ---- the knight's shadow, finished: the one to learn from ----
    const BX = 188, BY = 768;
    const K = {
      legL: [[158, 690], [186, 690], [182, 730], [183, 752], [160, 752], [162, 728]],
      legR: [[196, 690], [224, 690], [222, 728], [222, 752], [200, 752], [198, 728]],
      bootL: [[160, 748], [183, 748], [184, 768], [144, 768], [146, 760], [160, 756]],
      bootR: [[200, 748], [222, 748], [226, 757], [242, 761], [242, 768], [200, 768]],
      body: [[164, 612], [218, 612], [230, 636], [222, 668], [236, 706], [216, 712], [192, 704], [168, 712], [146, 706], [160, 668], [152, 636]],
      head: earc(191, 578, 37, 40, 0, 348, 29),
      plume: [[186, 540], [178, 516], [158, 508], [134, 516], [122, 538], [138, 528], [140, 546], [154, 532], [162, 550], [172, 534], [188, 544]],
      arm: [[212, 620], [232, 630], [250, 660], [262, 668], [258, 684], [240, 680], [222, 656], [212, 642]],
      spear: [[251, 520], [258, 520], [258, 768], [251, 768]],
      tip: [[254, 482], [268, 512], [259, 524], [250, 524], [241, 512]],
      shield: [[110, 636], [144, 630], [178, 636], [176, 678], [164, 698], [144, 714], [124, 698], [112, 678]]
    };
    const cast = p => p.map(([x, y]) => { const h = BY - y; return [x + 0.8 * h, BY + 0.6 * h]; });
    // the shield and arm fall inside the body's shadow, so they are left out; the plume is one soft shape
    const soft = { legL: K.legL, legR: K.legR, bootL: K.bootL, bootR: K.bootR, body: K.body, head: K.head, neck: [[174, 600], [208, 600], [212, 622], [170, 622]], plume: [[188, 542], [178, 514], [154, 502], [128, 508], [112, 530], [132, 526], [130, 544], [146, 534], [152, 556], [188, 550]], spear: K.spear, tip: K.tip };
    const shade = Object.values(soft).map(cast);
    shade.forEach(p => s += line(p, { w: 3.2, close: true, soft: false }));
    shade.forEach(p => s += line(p, { w: 0.1, c: "#fff", fill: "#fff", close: true, soft: false }));
    shade.forEach(p => s += hatch(p, -55, 6));

    // ---- the tower, waiting ----
    const TB = 566;
    s += line([[438, 300], [438, 224]], hard(WT.bold)) + solid([[440, 226], [470, 232], [496, 224], [488, 240], [496, 256], [468, 250], [440, 258]], { w: WT.part });
    s += line(heartPts(462, 240, 7), { w: WT.small, close: true });
    s += solid([[392, TB], [400, 356], [476, 356], [486, TB]], { w: WT.edge, soft: false });
    s += solid([[386, 356], [386, 298], [406, 298], [406, 318], [426, 318], [426, 298], [450, 298], [450, 318], [470, 318], [470, 298], [490, 298], [490, 356]], { w: WT.edge, soft: false });
    s += line([[386, 342], [490, 342]], hard(WT.part));
    [[404, 372], [446, 372], [424, 394], [456, 416], [400, 440], [452, 478], [404, 512], [396, 538], [452, 540], [396, 325], [446, 327]].forEach(([x, y]) => s += fine([[x, y], [x + 20, y], [x + 20, y + 11], [x, y + 11]], { close: true, soft: false }));
    s += solid([[428, 448], [428, 424], ...earc(439, 424, 11, 11, 180, 360), [450, 448]], { w: WT.part, soft: false }) + line([[439, 414], [439, 448]], hard(WT.small));
    s += solid([[418, TB], [418, 522], ...earc(439, 522, 21, 22, 180, 360), [460, TB]], { w: WT.bold, soft: false }) + fine([[432, 503], [432, TB]], { soft: false }) + fine([[446, 503], [446, TB]], { soft: false }) + fine(circ(452, 540, 3), { close: true });
    s += solid(gearPts(438, 478, 16, 10), { w: WT.part, soft: false }) + solid(circ(438, 478, 6), { w: WT.small });
    s += line(smooth([[360, 570], [392, TB], [440, TB + 1], [486, TB], [522, 571]]), { w: WT.part });
    s += way(394, TB + 2, 62) + way(484, TB + 2, 62);

    // ---- a round tree with apples ----
    const TX = 622, TY = 534;
    s += solid([[606, TY], [614, 514], [614, 462], [632, 462], [634, 514], [644, TY], [630, 529], [622, TY]], { w: WT.bold });
    const crown = [];
    [[580, 452], [574, 416], [594, 386], [624, 374], [656, 388], [674, 418], [666, 454], [640, 472], [606, 472]].forEach((p, i, a) => {
      const q = a[(i + 1) % a.length], mx = (p[0] + q[0]) / 2, my = (p[1] + q[1]) / 2, dx = mx - 624, dy = my - 425, l = Math.hypot(dx, dy);
      crown.push(p, [p[0] * 0.75 + q[0] * 0.25 + dx / l * 11, p[1] * 0.75 + q[1] * 0.25 + dy / l * 11], [mx + dx / l * 15, my + dy / l * 15], [p[0] * 0.25 + q[0] * 0.75 + dx / l * 11, p[1] * 0.25 + q[1] * 0.75 + dy / l * 11]);
    });
    s += solid(crown, { w: WT.edge });
    [[600, 410], [648, 424], [616, 448], [636, 396]].forEach(([x, y]) => s += solid(circ(x, y, 8), { w: WT.part }) + fine([[x, y - 8], [x + 3, y - 14]]));
    [[592, 438], [628, 420], [658, 450], [600, 460], [662, 405], [618, 392]].forEach(([x, y]) => s += fine(earc(x, y, 7, 6, 200, 340)));
    s += fine(smooth([[620, 520], [619, 498], [622, 474]]));
    s += way(610, TY + 1, 58) + way(640, TY + 1, 58);

    // ---- a sheep, wondering where hers is ----
    const SY = 850;
    [[576, 0], [598, 3], [642, 3], [662, 0]].forEach(([x, d]) => s += solid([[x, 810], [x + 10, 810], [x + 9, SY - 8 + d], [x + 11, SY + d], [x - 1, SY + d], [x + 1, SY - 8 + d]], { w: WT.part, soft: false }) + line([[x, SY - 8 + d], [x + 10, SY - 8 + d]], hard(WT.small)));
    const wool = [];
    for (let i = 0; i < 14; i++) { const a = i * 360 / 14; [[0, 0], [3, 6], [7, 9], [13, 10], [19, 9], [23, 6]].forEach(([da, g]) => wool.push([622 + (58 + g) * cos(a + da), 796 + (30 + g) * sin(a + da)])); }
    s += solid(wool, { w: WT.edge });
    [[596, 786], [622, 806], [646, 784], [610, 772], [654, 806]].forEach(([x, y]) => s += fine(smooth([[x - 7, y], [x, y - 6], [x + 6, y - 1], [x + 2, y + 3]])));
    s += solid(smooth([[678, 790], [692, 782], [690, 794], [678, 790]]), { w: WT.part });
    s += solid(smooth([[562, 764], [578, 778], [578, 802], [566, 822], [548, 826], [536, 814], [540, 794], [548, 772], [562, 764]]), { w: WT.bold });
    s += solid(smooth([[570, 774], [588, 778], [602, 794], [592, 798], [576, 788], [570, 774]]), { w: WT.bold }) + solid(smooth([[544, 774], [528, 778], [516, 794], [528, 798], [542, 786], [544, 774]]), { w: WT.bold });
    s += solid(smooth([[546, 766], [546, 757], [554, 756], [558, 749], [566, 754], [574, 756], [570, 766], [558, 763], [546, 766]]), { w: WT.part });
    [[549, 794], [565, 795]].forEach(([x, y]) => s += solid(circ(x, y, 6), { w: WT.small }) + dot(x - 1, y + 2, 3, INK));
    s += fine([[543, 786], [552, 783]]) + fine([[561, 783], [572, 787]]) + fine([[547, 812], [551, 815], [555, 812]]) + fine(smooth([[543, 820], [551, 817], [559, 820]]));
    s += way(580, SY + 3) + way(668, SY + 2);

    // ---- a dog, sitting very still to be drawn ----
    const DY = 956;
    s += line(smooth([[80, 946], [60, 940], [58, 920], [68, 908]]), { w: WT.bold });
    s += solid(smooth([[108, 894], [92, 908], [78, 930], [76, 948], [90, DY], [114, DY], [128, 940], [130, 906], [108, 894]]), { w: WT.edge });
    s += line(smooth([[86, DY - 2], [88, 936], [104, 928], [114, 940], [108, DY]]), { w: WT.part });
    s += solid([[116, 922], [127, 920], [126, 948], [134, 952], [134, DY], [114, DY], [117, 946]], { w: WT.bold });
    s += solid(smooth([[100, 864], [116, 856], [132, 864], [138, 876], [154, 880], [155, 892], [142, 898], [126, 902], [110, 900], [100, 886], [100, 864]]), { w: WT.edge });
    s += solid(smooth([[106, 862], [96, 868], [90, 888], [96, 902], [106, 894], [112, 872], [106, 862]]), { w: WT.bold });
    s += dot(129, 874, 4, INK) + dot(154, 881, 4.5, INK) + fine([[122, 865], [133, 866]]) + fine(smooth([[140, 892], [146, 894], [152, 891]]));
    s += line([[106, 902], [128, 903]], hard(WT.bold)) + solid(circ(120, 910, 5), { w: WT.small });
    s += way(98, DY + 2, 50) + way(132, DY + 2, 50);

    // ---- ground: tufts, stones, a snail in no hurry ----
    const tuft = (x, y) => fine([[x - 8, y - 9], [x - 3, y]], { soft: false }) + fine([[x, y - 13], [x, y]], { soft: false }) + fine([[x + 8, y - 9], [x + 3, y]], { soft: false });
    [[70, 500], [300, 486], [560, 560], [760, 520], [330, 640], [90, 830], [320, 1000], [780, 800], [430, 990], [460, 660], [760, 1010], [66, 640]].forEach(p => s += tuft(...p));
    s += fine(smooth([[345, 610], [362, 600], [376, 610]])) + fine([[345, 610], [376, 610]], { soft: false }) + fine(smooth([[716, 596], [726, 590], [738, 597]]));
    s += solid([[588, 978], [638, 978], [652, 970], [656, 958], [646, 956], [640, 968], [618, 972]], { w: WT.part });
    s += solid(circ(612, 958, 20), { w: WT.bold }) + line(smooth([[612, 958], [618, 953], [624, 960], [616, 968], [604, 964], [602, 952], [612, 944], [626, 948]]), { w: WT.small });
    s += line([[647, 958], [646, 942]], hard(WT.small)) + line([[654, 958], [660, 944]], hard(WT.small)) + dot(646, 940, 3, INK) + dot(661, 942, 3, INK);
    s += way(596, 980, 30) + way(638, 980, 30);

    // ---- the knight himself, over the start of his shadow ----
    s += solid(K.plume, { w: WT.part }) + fine(smooth([[180, 536], [164, 520], [140, 524]]));
    s += solid(K.legL, { w: WT.bold, soft: false }) + solid(K.legR, { w: WT.bold, soft: false });
    s += solid(circ(172, 724, 9), { w: WT.part }) + solid(circ(210, 724, 9), { w: WT.part });
    s += solid(K.bootL, { w: WT.bold }) + solid(K.bootR, { w: WT.bold });
    s += solid(K.body, { w: WT.edge, soft: false });
    s += line([[159, 668], [223, 668]], hard(WT.part)) + line([[157, 678], [226, 678]], hard(WT.part)) + solid([[184, 665], [199, 665], [199, 681], [184, 681]], { w: WT.small, soft: false });
    [[172, 682, 168, 706], [192, 682, 192, 700], [212, 682, 218, 706]].forEach(([a, b, c, d]) => s += fine([[a, b], [c, d]], { soft: false }));
    s += solid(K.head, { w: WT.edge });
    // open visor and a face
    s += solid(smooth([[166, 570], [191, 564], [218, 572], [214, 598], [192, 610], [170, 600], [166, 570]]), { w: WT.part });
    [[182, 582], [204, 583]].forEach(([x, y]) => s += dot(x, y, 4, INK)); s += fine(smooth([[183, 596], [194, 601], [204, 596]])) + fine([[176, 574], [187, 573]]) + fine([[199, 573], [210, 576]]);
    s += line(smooth([[154, 566], [172, 556], [192, 553], [212, 556], [228, 567]]), { w: WT.bold });
    s += line([[191, 539], [191, 553]], hard(WT.part)) + [[160, 573], [222, 574]].map(([x, y]) => dot(x, y, 2.5, INK)).join("");
    s += solid(K.spear, { w: WT.part, soft: false }) + solid(K.tip, { w: WT.bold, soft: false }) + line([[254, 490], [254, 520]], hard(WT.small));
    s += solid(K.arm, { w: WT.bold });
    s += solid(smooth([[244, 664], [258, 662], [265, 670], [263, 682], [250, 686], [242, 678], [244, 664]]), { w: WT.bold }) + fine([[251, 670], [263, 671]]) + fine([[251, 677], [262, 678]]);
    s += solid(earc(220, 626, 16, 13, 0, 360), { w: WT.part });
    s += solid(K.shield, { w: WT.edge, soft: false });
    s += line([[117, 642], [144, 637], [171, 642], [169, 676], [159, 693], [144, 705], [129, 693], [119, 676]], { w: WT.small, close: true, soft: false });
    s += line(gearPts(144, 666, 16, 10), { w: WT.part, close: true, soft: false }) + line(heartPts(144, 666, 9), { w: WT.part, close: true });
    return s;
  }
};
