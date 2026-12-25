module.exports = {
  rc: { cat: "K", type: 95, level: 2, title: "Who Made the Monster?", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const { line, solid, ribbon, earc, circ, smooth, gearPts, heartPts, dot, dotted, INK, PREV, WT } = k;
    let s = "";
    const hard = w => ({ w, soft: false });
    const fine = (p, o = {}) => line(p, Object.assign({ w: WT.fine }, o));
    const inside = (poly, x, y) => { let c = false; for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) { const [a, b] = poly[i], [d, e] = poly[j]; if ((b > y) !== (e > y) && x < (d - a) * (y - b) / (e - b) + a) c = !c; } return c; };
    // parallel lines clipped to a polygon; "keep" can stop them part way
    const hatch = (poly, ang, gap, keep = () => true) => {
      const c = Math.cos(ang * Math.PI / 180), sn = Math.sin(ang * Math.PI / 180);
      const R = poly.map(([x, y]) => [x * c + y * sn, -x * sn + y * c]);
      const ys = R.map(p => p[1]); let out = "";
      for (let v = Math.min(...ys) + gap / 2; v < Math.max(...ys); v += gap) {
        const xs = [];
        R.forEach((a, i) => { const b = R[(i + 1) % R.length]; if ((a[1] > v) !== (b[1] > v)) xs.push(a[0] + (b[0] - a[0]) * (v - a[1]) / (b[1] - a[1])); });
        xs.sort((a, b) => a - b);
        for (let i = 0; i + 1 < xs.length; i += 2) {
          let run = [];
          const flush = () => { if (run.length > 2) out += fine([run[0], run[run.length - 1]], { soft: false }); run = []; };
          for (let u = xs[i] + 2; u <= xs[i + 1] - 2; u += 3) { const p = [u * c - v * sn, u * sn + v * c]; if (keep(p[0], p[1])) run.push(p); else flush(); }
          flush();
        }
      }
      return out;
    };

    // ---- the wall ----
    const stone = (x, y, w = 58) => fine([[x + 3, y], [x + w - 4, y + 1], [x + w, y + 5], [x + w - 1, y + 22], [x + w - 5, y + 26], [x + 4, y + 25], [x, y + 21], [x + 1, y + 4]], { close: true, c: PREV });
    [[58, 505], [120, 505], [58, 535], [90, 720], [58, 750], [120, 750], [736, 500], [705, 530], [690, 760], [420, 205], [482, 205], [448, 235]].forEach(a => s += stone(...a));
    // a night window
    s += line([[58, 285], [58, 236], ...earc(98, 236, 40, 40, 180, 360), [138, 236], [138, 285]], { w: WT.bold, close: true, soft: false });
    s += line([[50, 285], [146, 285], [146, 295], [50, 295]], { w: WT.bold, close: true, soft: false, fill: "#fff" });
    s += line([[98, 196], [98, 285]], hard(WT.part)) + line([[58, 242], [138, 242]], hard(WT.part));
    s += fine(smooth([[118, 206], [126, 218], [123, 232], [112, 236], [118, 226], [118, 206]])) + [[72, 220], [84, 262], [120, 266]].map(([x, y]) => dot(x, y, 2, INK)).join("");

    // ---- the monster on the wall ----
    const dragon = [
      [72, 408], [78, 388], [96, 378], [112, 382], [130, 368], [160, 350], [186, 326], [190, 290], [180, 252], [206, 272], [228, 306], [246, 316], [268, 290], [300, 268], [292, 300], [290, 332],
      [306, 352], [342, 350], [330, 372], [344, 402], [378, 408], [366, 430], [386, 468], [420, 470],
      // wing
      [446, 428], [470, 370], [512, 300], [556, 252], [566, 214], [582, 244], [640, 236], [716, 222], [794, 200],
      [756, 252], [748, 300], [766, 372], [722, 358], [680, 372], [668, 428], [686, 482], [642, 462], [600, 476], [582, 520],
      // back, rump and tail
      [620, 556], [650, 570], [646, 596], [672, 626], [700, 652], [738, 668], [756, 640], [750, 602], [728, 580], [766, 582], [796, 552], [794, 604], [798, 646], [788, 696], [758, 724], [706, 730], [660, 716],
      // hind leg and belly
      [622, 700], [606, 726], [592, 752], [620, 770], [630, 792], [604, 784], [598, 794], [578, 782], [564, 794], [548, 782], [520, 792], [518, 768], [536, 744], [516, 724], [470, 718],
      // front leg, chest, throat, jaw
      [424, 704], [412, 740], [420, 766], [442, 778], [446, 794], [422, 786], [412, 796], [394, 784], [376, 794], [368, 778], [346, 790], [350, 762], [368, 740], [362, 700], [330, 660],
      [296, 610], [282, 550], [290, 500], [276, 472], [236, 468], [196, 478], [140, 490], [112, 478], [100, 462],
      // open mouth with teeth
      [114, 454], [122, 470], [136, 456], [150, 472], [164, 456], [180, 468], [204, 452], [236, 436], [200, 432], [184, 414], [172, 432], [152, 418], [138, 436], [122, 420], [108, 438], [96, 422], [82, 424]];
    s += solid(dragon, { w: WT.edge });
    // wing bones, belly plates
    [[[566, 232], [640, 262], [700, 312], [748, 362]], [[566, 232], [612, 306], [640, 382], [668, 452]], [[564, 236], [574, 340], [584, 430], [584, 506]], [[558, 250], [508, 340], [476, 420], [450, 488]]].forEach(p => s += line(p, { w: WT.part }));
    [[[288, 520], [318, 516], [334, 500]], [[286, 556], [320, 556], [346, 534]], [[294, 596], [330, 598], [360, 578]], [[308, 632], [344, 642], [378, 622]], [[332, 662], [366, 680], [400, 664]]].forEach(p => s += line(p, { w: WT.part }));
    s += line(smooth([[440, 612], [466, 590], [498, 584], [526, 602], [543, 634], [542, 674], [530, 704], [512, 724]]), { w: WT.bold });
    // rows of scales on the back and tail
    [[592, 604], [614, 620], [594, 634], [618, 650], [640, 668], [618, 674], [648, 694], [672, 694], [698, 700], [724, 692], [712, 714], [738, 708], [752, 688]].forEach(([x, y]) => s += line(earc(x, y, 11, 11, 20, 160), { w: WT.small }));
    s += solid(circ(212, 364, 22), { w: WT.bold }) + solid(earc(208, 366, 6, 15, 0, 360), { w: WT.small }) + line(earc(208, 366, 3.5, 12, 0, 360), { w: WT.small, close: true, fill: INK });
    s += line([[180, 342], [212, 328], [246, 344]], { w: WT.bold }) + line(earc(98, 398, 6, 9, 0, 360), { w: WT.part, close: true });

    // ---- the floor ----
    const FL = 794;
    s += line([[50, FL], [800, FL]], hard(WT.bold)) + fine([[50, FL - 13], [345, FL - 13]], { soft: false }) + fine([[634, FL - 13], [800, FL - 13]], { soft: false });
    [850, 925, 1018].forEach(y => s += fine([[50, y], [800, y]], { c: PREV, soft: false }));
    for (let x = 60; x < 800; x += 148) s += fine([[x + 40, FL], [x + 22, 850]], { c: PREV, soft: false }) + (x > 80 ? fine([[x - 10, 850], [x - 40, 925]], { c: PREV, soft: false }) : "") + (x > 150 ? fine([[x + 30, 925], [x - 4, 1018]], { c: PREV, soft: false }) : "");

    // the wing is already filled; the child carries the dark down
    const wing0 = [[470, 370], [512, 300], [556, 252], [566, 214], [582, 244], [640, 236], [716, 222], [794, 200], [756, 252], [748, 300], [766, 372], [722, 358], [680, 372], [668, 428], [686, 482], [642, 462], [600, 476], [582, 520], [520, 500], [446, 428]];
    const wing = [[454, 430], [478, 376], [518, 310], [561, 258], [570, 224], [586, 250], [642, 244], [716, 230], [776, 212], [750, 250], [739, 300], [743, 335], [752, 362], [722, 350], [678, 366], [662, 428], [672, 466], [642, 455], [598, 470], [578, 515], [520, 500]];
    s += hatch(wing, -45, 8, (x, y) => y < 372 + 26 * Math.sin(x / 21) && inside(dragon, x, y));

    // ---- the shadow runs down to its maker's feet ----
    const trail = [[372, 796], [590, 796], [520, 834], [440, 868], [378, 902], [300, 912], [276, 896], [330, 846]];
    s += line(trail, { w: WT.part, close: true }) + hatch(trail, -45, 9, (x, y) => y < 834 + 8 * Math.sin(x / 13));
    // the empty spot in the light: draw them here
    s += line(earc(292, 932, 122, 50, 0, 360, 60), { w: WT.bold, close: true, fill: "#fff", dash: "3 11" });

    // a faint start: two small feet and the beginning of a tail
    const g = { w: WT.part, c: PREV, dash: "7 7", close: true };
    s += line(earc(268, 966, 16, 8, 0, 360), g) + line(earc(314, 966, 16, 8, 0, 360), g) + line(smooth([[250, 952], [222, 960], [190, 950], [192, 930]]), Object.assign({}, g, { close: false }));

    // tiny footprints leading in
    const print = (x, y, a, k2 = 1) => {
      const P = (u, v) => [x + (u * Math.cos(a) - v * Math.sin(a)) * k2, y + (u * Math.sin(a) + v * Math.cos(a)) * k2];
      return [[13, -8], [16, 0], [13, 8], [-6, 0]].map(([u, v]) => line([P(0, 0), P(u, v)], { w: WT.bold, soft: false })).join("");
    };
    [[602, 1006], [568, 993], [538, 1004], [504, 988], [474, 996], [440, 978]].forEach(([x, y], i) => s += print(x, y, Math.PI + 0.35, 1));
    // clues they dropped: a tiny crown, and a nibbled cheese
    s += solid([[436, 934], [432, 908], [443, 920], [451, 903], [459, 920], [470, 908], [466, 934]], { w: WT.bold, soft: false }) + [[432, 906], [451, 901], [470, 906]].map(([x, y]) => dot(x, y, 2.6, INK)).join("") + line([[436, 928], [466, 928]], hard(WT.small));
    s += solid([[486, 940], [536, 918], [540, 942], [492, 960]], { w: WT.bold, soft: false }) + line([[486, 940], [532, 932], [540, 942]], hard(WT.part)) + line([[532, 932], [536, 918]], hard(WT.part)) + [[500, 946, 4], [516, 941, 3], [526, 926, 3]].map(([x, y, r]) => fine(circ(x, y, r), { close: true })).join("") + [[548, 955], [556, 948], [545, 963]].map(([x, y]) => dot(x, y, 2, INK)).join("");

    // ---- the lantern ----
    s += line(earc(716, 876, 30, 36, 180, 360), { w: WT.bold });
    s += solid([[668, 902], [684, 882], [700, 868], [732, 868], [748, 882], [764, 902]], { w: WT.edge });
    s += solid([[674, 902], [758, 902], [748, 990], [684, 990]], { w: WT.edge, soft: false });
    s += line([[692, 912], [698, 980], [734, 980], [740, 912]], { w: WT.part, close: true, soft: false });
    s += solid(smooth([[716, 920], [728, 946], [724, 965], [716, 970], [707, 964], [705, 946], [716, 920]]), { w: WT.bold }) + solid(smooth([[716, 944], [721, 956], [716, 964], [711, 956], [716, 944]]), { w: WT.small });
    s += solid([[664, 990], [768, 990], [760, 1014], [672, 1014]], { w: WT.edge, soft: false }) + solid([[706, 854], [726, 854], [724, 868], [708, 868]], { w: WT.part });
    [[680, 1002], [752, 1002]].forEach(([x, y]) => s += dot(x, y, 2.6, INK));
    // light, thrown at the spot
    [[[660, 912], [610, 892]], [[588, 884], [560, 874]], [[658, 944], [600, 942]], [[576, 942], [550, 941]], [[660, 970], [628, 978]]].forEach(p => s += line(p, hard(WT.part)));

    // ---- one witness, very brave ----
    // shaking sword
    s += solid([[170, 926], [182, 846], [189, 834], [194, 848], [184, 928]], { w: WT.bold, soft: false }) + line([[162, 922], [194, 930]], hard(WT.edge));
    s += fine([[196, 852], [204, 866], [198, 878]]) + fine([[166, 848], [159, 862], [165, 874]]);
    // helmet with wide eyes, plume standing up
    s += solid([[104, 862], [92, 838], [96, 814], [106, 830], [110, 806], [120, 828], [132, 812], [128, 840], [118, 862]], { w: WT.part });
    s += solid([[70, 938], [70, 900], [80, 874], [108, 860], [136, 872], [148, 900], [148, 938]], { w: WT.edge });
    s += solid([[80, 900], [140, 900], [138, 930], [82, 930]], { w: WT.part });
    [96, 124].forEach(x => s += solid(earc(x, 914, 9, 11, 0, 360), { w: WT.part }) + dot(x + 2, 911, 4, INK));
    s += fine([[86, 899], [96, 892], [106, 896]]) + fine([[114, 896], [124, 892], [134, 899]]);
    s += solid(smooth([[60, 914], [52, 926], [58, 934], [66, 928], [60, 914]]), { w: WT.small });
    // the shield he hides behind, with a heart gear
    s += solid([[62, 936], [112, 928], [164, 938], [158, 978], [138, 1000], [112, 1016], [86, 1000], [68, 976]], { w: WT.edge });
    s += line([[72, 944], [112, 938], [154, 946], [148, 976], [132, 993], [112, 1005], [92, 993], [78, 974]], { w: WT.small, close: true });
    s += line(gearPts(112, 968, 18, 10), { w: WT.part, close: true, soft: false }) + line(heartPts(112, 968, 10), { w: WT.part, close: true });
    // fingers over the top, and his other hand on the sword
    s += solid(smooth([[70, 940], [72, 928], [80, 924], [86, 930], [90, 924], [97, 925], [101, 931], [106, 927], [112, 931], [110, 944], [100, 949], [92, 942], [84, 949], [70, 940]]), { w: WT.bold });
    s += solid(smooth([[166, 926], [178, 920], [188, 926], [188, 940], [176, 946], [166, 940], [166, 926]]), { w: WT.bold }) + fine([[170, 932], [184, 933]]) + fine([[170, 938], [183, 939]]);
    return s;
  }
};
