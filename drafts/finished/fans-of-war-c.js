// Only the Eyes Show (finished draft). A seated champion hides behind a great war fan: the child gives him his eyes
// and paints the fan. Two small comrades peek over his shoulder plates and show what eyes can say.
module.exports = {
  rc: { cat: "K", type: 92, level: 2, title: "Only the Eyes Show", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const { WT, INK, PREV, GUIDE } = k;
    let s = "";
    const S = (p, w = WT.part, o = {}) => k.solid(p, Object.assign({ w }, o));
    const L = (p, w = WT.part, o = {}) => k.line(p, Object.assign({ w }, o));
    const F = (p, o = {}) => L(p, WT.fine, o);
    const far = (p, o = {}) => L(p, WT.fine, Object.assign({ c: PREV }, o));
    const hard = { soft: false };
    const circle = (x, y, r, w = WT.fine) => S(k.circ(x, y, r, 28), w);
    const pol = (cx, cy, r, a) => [cx + r * Math.cos(k.deg(a)), cy + r * Math.sin(k.deg(a))];
    const mir = p => p.map(q => [850 - q[0], q[1]]);
    const gear = (x, y, r, n, w = WT.part) => S(k.gearPts(x, y, r, n), w, hard) + circle(x, y, r * 0.64);
    // the lead dots: small and light
    const dots = p => k.sample(p, 7).map(q => k.dot(q[0], q[1], 1.1, PREV)).join("");
    // a cross of lacing
    const lace = (x, y) => F([[x - 4, y - 6], [x + 4, y + 6]], hard) + F([[x + 4, y - 6], [x - 4, y + 6]], hard);

    // ---------- the war curtain behind ----------
    s += far([[50, 742], [200, 752], [425, 744], [650, 752], [800, 742]]) + far([[50, 760], [200, 770], [425, 762], [650, 770], [800, 760]]);
    for (const x of [58, 186, 664, 792]) s += far([[x, 718], [x, 1006]], hard) + L(k.circ(x, 712, 6, 20), WT.fine, { c: PREV });
    for (const x of [96, 150, 700, 754]) s += far([[x, 764], [x - 6, 860], [x + 4, 940], [x - 2, 1008]]);
    for (const x of [122, 728]) { s += L(k.circ(x, 878, 26, 36), WT.fine, { c: PREV }) + L(k.gearPts(x, 878, 13, 8), WT.fine, { c: PREV, soft: false }); }

    // war banners, far off
    for (const [x, d] of [[86, 1], [764, -1]]) {
      s += far([[x, 214], [x, 470]], hard) + L(k.circ(x, 208, 6, 20), WT.fine, { c: PREV }) + far([[x - 6 * d, 224], [x + 80 * d, 224]], hard);
      s += far([[x + 8 * d, 224], [x + 76 * d, 224], [x + 72 * d, 300], [x + 78 * d, 372], [x + 60 * d, 358], [x + 42 * d, 376], [x + 24 * d, 358], [x + 6 * d, 372], [x + 12 * d, 300], [x + 8 * d, 224]]);
      s += L(k.circ(x + 42 * d, 282, 26, 36), WT.fine, { c: PREV }) + (d > 0 ? L(k.gearPts(x + 42 * d, 282, 12, 8), WT.fine, { c: PREV, soft: false }) + L(k.heartPts(x + 42 * d, 282, 6), WT.fine, { close: true }) : k.dot(x + 42 * d, 282, 2, PREV));
    }

    // ---------- two comrades peeking over the shoulder plates ----------
    const hand = (x, y, d) => {                           // a fist round the foot of the little fan
      let o = S([[x - 12 * d, y - 6], [x - 4 * d, y - 12], [x + 10 * d, y - 9], [x + 12 * d, y + 8], [x + 4 * d, y + 15], [x - 10 * d, y + 11]], WT.part);
      for (let i = 0; i < 3; i++) o += S(k.earc(x + 8 * d, y - 4 + i * 7.5, 8, 4.2, 0, 360), WT.small);
      return o + S([[x - 12 * d, y - 2], [x - 8 * d, y - 13], [x - 2 * d, y - 14], [x + 1 * d, y - 8], [x - 4 * d, y + 2]], WT.part);
    };
    const little = (cx, cy, R = 58, plain = false) => {                  // a tiny war fan held over nose and mouth
      let o = "";
      const top = [];
      for (let i = 0; i <= 16; i++) top.push(pol(cx, cy, i % 2 ? R - 4 : R, 205 + 130 * i / 16));
      o += S([...top, ...k.earc(cx, cy, R * 0.45, R * 0.45, 335, 205, 14)], WT.bold, hard);
      for (let i = 1; i < (plain ? 1 : 8); i++) { const a = 205 + 130 * i / 8; o += F([pol(cx, cy, 6, a), pol(cx, cy, R - 3, a)], hard); }
      for (const a of [205, 335]) o += S([pol(cx, cy, 8, a - 80), pol(cx, cy, R + 2, a - 1.6), pol(cx, cy, R + 2, a + 1.6), pol(cx, cy, 8, a + 80)], WT.part, hard);
      return o + circle(cx, cy, 5, WT.part);
    };
    const eye = (x, y, r, px = 0, py = 0, p = 4) => circle(x, y, r, WT.part) + k.dot(x + px, y + py, p, INK) + k.dot(x + px + 1.5, y + py - 1.5, 1.2, "#fff");

    // left: cross. Headband with tails, topknot
    s += S([[90, 660], [96, 590], [120, 562], [162, 562], [190, 590], [200, 660]], WT.edge);
    s += S([[126, 462], [120, 436], [136, 418], [150, 438], [146, 462]], WT.bold) + F([[134, 426], [135, 456]]) + L([[124, 456], [149, 456]], WT.bold, hard);
    s += S([[143, 452], [176, 463], [192, 492], [192, 530], [172, 562], [143, 574], [114, 562], [94, 530], [94, 492], [110, 463]], WT.edge);
    s += S([[94, 488], [118, 476], [143, 473], [170, 476], [192, 488], [190, 473], [170, 461], [143, 457], [116, 461], [96, 473]], WT.part) + circle(143, 466, 6, WT.part);
    s += S([[97, 476], [74, 462], [66, 476], [86, 480], [68, 496], [80, 502], [96, 486]], WT.part);
    s += eye(125, 510, 10, 3, 1) + eye(161, 510, 10, -3, 1);
    s += S([[107, 489], [139, 500], [137, 506], [106, 498]], WT.part) + S([[179, 489], [147, 500], [149, 506], [180, 498]], WT.part);
    s += S(k.ribbon([[104, 640], [96, 606], [134, 592]], [15, 12, 9]), WT.bold) + little(143, 586, 66) + hand(143, 588, 1);

    // right: astonished, under a wide straw hat
    s += S([[650, 660], [660, 590], [686, 562], [730, 562], [754, 590], [760, 660]], WT.edge);
    s += S([[707, 462], [740, 474], [756, 504], [752, 540], [732, 564], [707, 573], [682, 564], [662, 540], [658, 504], [674, 474]], WT.edge);
    s += S([[622, 482], [660, 462], [690, 432], [707, 420], [724, 432], [754, 462], [792, 482], [750, 476], [707, 472], [664, 476]], WT.edge);
    for (const x of [650, 678, 707]) s += F([[707, 424], [x, 474]], hard);
    s += circle(707, 418, 6, WT.part) + F([[668, 462], [707, 456], [746, 462]]);
    s += eye(688, 512, 15, 0, 0, 3.5) + eye(727, 512, 15, 0, 0, 3.5);
    s += L([[674, 492], [686, 484], [700, 489]], WT.bold) + L([[714, 489], [728, 484], [742, 492]], WT.bold);
    s += S(k.ribbon([[746, 640], [754, 606], [716, 592]], [15, 12, 9]), WT.bold) + little(707, 586, 66, true) + hand(707, 588, -1);
    for (const [a, b] of [[[765, 494], [782, 488]], [[767, 512], [787, 512]], [[764, 530], [780, 537]]]) s += F([a, b], hard);

    // ---------- the champion's body ----------
    // breastplate
    s += S([[292, 660], [558, 660], [578, 780], [554, 880], [425, 894], [296, 880], [272, 780]], WT.edge);
    for (const y of [800, 830, 860]) { s += L([[282, y - 4], [425, y + 8], [568, y - 4]], WT.part); for (let x = 306; x <= 546; x += 24) s += lace(x, y + 14 - Math.abs(x - 425) * 0.08); }

    // the two great shoulder plates
    for (const [n, side] of [p => p, mir].entries()) {
      s += S(side([[262, 640], [276, 664], [250, 800], [236, 826], [80, 806], [70, 780], [98, 628], [110, 612], [240, 618]]), WT.edge);
      s += S(side([[96, 610], [258, 622], [262, 646], [92, 634]]), WT.bold, hard);
      for (let i = 0; i < 4; i++) {
        const y = 672 + i * 38;
        s += L(side([[92 - i * 6, y - 6], [172 - i * 6, y + 6], [268 - i * 8, y + 4]]), WT.part);
        for (let j = 0; j < 7; j++) { const p = side([[108 + j * 22 - i * 6, y + 14 + Math.min(j, 3)]])[0]; if (!n || (i === 0) || (i === 1 && j < 2)) s += lace(p[0], p[1]); else if (i === 1 && j < 5) s += k.dot(p[0], p[1], 1.3, PREV); }
      }
      for (const x of [112, 150, 204, 244]) s += circle(...side([[x, x < 170 ? 623 : 630]])[0], 4);
    }

    // the comrades' other hands, hooked over the plate tops to pull themselves up
    for (const x of [192, 658]) {
      s += S([[x - 22, 612], [x - 20, 596], [x, 590], [x + 20, 596], [x + 22, 612]], WT.part);
      for (let i = 0; i < 4; i++) { const u = x - 17 + i * 11.3; s += S([[u - 5.5, 604], [u + 5.5, 604], [u + 5.5, 628], [u, 634], [u - 5.5, 628]], WT.part); s += F([[u - 3, 624], [u + 3, 624]], hard); }
    }

    // ---------- neck guard, helmet, face ----------
    for (let i = 3; i >= 0; i--) {
      const w = 138 + i * 30, y = 408 + i * 42;
      s += S([[425 - w + 34, y], [425, y - 12], [425 + w - 34, y], [425 + w, y + 56], [425 + w - 20, y + 66], [425, y + 44], [425 - w + 20, y + 66], [425 - w, y + 56]], WT.edge);
      s += F([[425 - w + 12, y + 46], [425 - w / 2, y + 34], [425, y + 30], [425 + w / 2, y + 34], [425 + w - 12, y + 46]]);
      for (let x = 425 - w + 30; x <= 425 + w - 26; x += 22) if (x < 321) s += lace(x, y + 45 - Math.abs(x - 425) * 0.02 + Math.pow((x - 425) / w, 4) * 8);
    }
    // the face: left empty for the eyes
    s += S([[320, 420], [425, 408], [530, 420], [536, 500], [522, 600], [328, 600], [314, 500]], WT.bold);
    for (const side of [p => p, mir]) {                   // dotted eyes and brows to follow
      s += dots(k.smooth(side([[340, 492], [358, 476], [378, 473], [396, 481], [408, 494]]), 8));
      s += dots(k.smooth(side([[340, 492], [360, 503], [384, 505], [408, 494]]), 8));
      s += dots(k.smooth(side([[334, 456], [362, 450], [388, 456], [412, 472]]), 8));
    }
    s += L([[419, 512], [414, 532], [425, 538], [436, 532]], WT.part);

    // turned-back flaps
    for (const side of [p => p, mir]) {
      s += S(side([[322, 412], [288, 396], [262, 404], [268, 446], [290, 478], [318, 490], [306, 446]]), WT.edge);
      s += F(side([[312, 420], [288, 408], [272, 412], [278, 444], [296, 470], [310, 478]]));
      const p = side([[290, 440]])[0];
      s += circle(p[0], p[1], 13, WT.part) + gear(p[0], p[1], 7, 8, WT.small);
    }
    // bowl
    s += S([[300, 404], [303, 344], [330, 296], [376, 266], [425, 256], [474, 266], [520, 296], [547, 344], [550, 404]], WT.edge);
    for (const x of [322, 352, 388, 425]) {
      const q = (x - 425) / 125;
      s += L([[425 + q * 16, 258], [425 + q * 92, 300], [x, 396]], WT.small);
    }
    for (const [x, y] of [[318, 368], [342, 322], [376, 292], [338, 378]]) s += circle(x, y, 4);
    s += S([[403, 260], [408, 246], [425, 241], [442, 246], [447, 260], [425, 264]], WT.part);
    // the two horns
    s += dots(k.smooth(mir([[398, 388], [352, 362], [308, 320], [280, 272], [268, 224], [272, 196]]), 8)) + dots(mir([[272, 196], [286, 214], [304, 198]])) + dots(k.smooth(mir([[304, 198], [306, 232], [318, 272], [346, 312], [384, 340], [414, 354]]), 8));
    for (const side of [p => p]) {
      s += S(side([[398, 388], [352, 362], [308, 320], [280, 272], [268, 224], [272, 196], [286, 214], [304, 198], [306, 232], [318, 272], [346, 312], [384, 340], [414, 354]]), WT.edge);
      s += F(side([[402, 372], [356, 346], [316, 308], [294, 262], [286, 228]]));
    }
    // the brim
    s += S([[288, 398], [350, 384], [425, 378], [500, 384], [562, 398], [558, 432], [500, 420], [425, 414], [350, 420], [292, 432]], WT.edge);
    s += F([[294, 418], [350, 406], [425, 400], [500, 406], [556, 418]]);
    for (const x of [312, 346]) s += circle(x, x < 320 || x > 530 ? 411 : 404, 4);
    // the gear crest
    s += gear(425, 366, 34, 14, WT.bold) + S(k.heartPts(425, 366, 14), WT.part);

    // a dragonfly, who is not afraid of anyone
    const dx = 632, dy = 352;
    for (const [a, b, w] of [[-34, -20, 9], [30, -22, 9], [-34, 6, 8], [30, 6, 8]]) s += S(k.ribbon([[dx, dy - 2], [dx + a * 0.55, dy + b * 0.7], [dx + a * 1.25, dy + b]], [2, w, 3]), WT.small) + F([[dx, dy - 2], [dx + a, dy + b * 0.88]]);
    s += S(k.ribbon([[dx + 2, dy + 4], [dx + 10, dy + 22], [dx + 14, dy + 38]], [4.5, 3.5, 2]), WT.part);
    for (const t of [14, 22, 30]) s += F([[dx + t * 0.4 - 2, dy + t + 2], [dx + t * 0.4 + 9, dy + t - 2]], hard);
    s += circle(dx, dy, 7, WT.part) + circle(dx - 6, dy - 7, 5, WT.part) + circle(dx + 4, dy - 9, 5, WT.part) + k.dot(dx - 6, dy - 7, 2, INK) + k.dot(dx + 4, dy - 9, 2, INK);
    s += dots([[662, 372], [676, 392], [678, 414], [668, 434]]);

    // ---------- the moustache that will not hide ----------
    s += dots(k.smooth(mir([[372, 592], [330, 566], [300, 560], [272, 548], [262, 526], [272, 512], [286, 516], [284, 528], [276, 526], [280, 538], [298, 540], [322, 538], [356, 548], [390, 574]]), 8));
    for (const side of [p => p]) {
      s += S(side([[372, 592], [330, 566], [300, 560], [272, 548], [262, 526], [272, 512], [286, 516], [284, 528], [276, 526], [280, 538], [298, 540], [322, 538], [356, 548], [390, 574]]), WT.bold);
      s += F(side([[368, 578], [332, 554], [298, 550], [274, 536]])) + F(side([[360, 562], [330, 546], [306, 546]]));
    }

    // ---------- legs, tassets, and the arm with the sword ----------
    // crossed legs
    s += S([[322, 944], [250, 946], [176, 968], [160, 1000], [190, 1018], [320, 1020], [430, 1004], [400, 964]], WT.edge);
    s += S(mir([[322, 944], [250, 946], [176, 968], [160, 1000], [190, 1018], [320, 1020], [430, 1004], [400, 964]]), WT.edge);
    for (const side of [p => p]) s += F(side([[190, 994], [250, 976], [330, 984]])) + F(side([[216, 1008], [290, 998], [372, 1002]])) + F(side([[206, 968], [262, 958], [316, 962]]));
    // hanging plates round the waist
    for (const x of [300, 388, 476]) {
      const d = (x - 388) * 0.14;
      s += S([[x, 898], [x + 74, 898], [x + 78 + d, 974], [x - 4 + d, 974]], WT.edge, hard);
      for (const y of [923, 949]) { s += L([[x - 2 + d * 0.5, y], [x + 76 + d * 0.5, y]], WT.small, hard); if (x < 320) for (let i = 0; i < 4; i++) s += lace(x + 12 + i * 17 + d * 0.5, y + 10); }
    }
    s += S([[288, 878], [425, 890], [562, 878], [564, 900], [425, 912], [286, 900]], WT.bold);
    for (let x = 300; x < 556; x += 18) s += F([[x, 884 + (1 - Math.pow((x - 425) / 140, 2)) * 10], [x + 8, 896 + (1 - Math.pow((x - 425) / 140, 2)) * 10]], hard);

    // ---------- the great fan ----------
    const cx = 425, cy = 884, R = 336, r0 = 156, a0 = 208, a1 = 332, N = 14;
    const ang = i => a0 + (a1 - a0) * i / N;
    s += S([[cx, cy], ...k.earc(cx, cy, r0 + 4, r0 + 4, a0, a1, 30)], WT.fine, hard);   // the silk under the ribs hides the armour
    for (let i = 0; i <= N; i++) s += S([pol(cx, cy, 12, ang(i) - 70), pol(cx, cy, 66, ang(i) - 3), pol(cx, cy, r0 + 6, ang(i) - 1.5), pol(cx, cy, r0 + 6, ang(i) + 1.5), pol(cx, cy, 66, ang(i) + 3), pol(cx, cy, 12, ang(i) + 70)], WT.part, hard);
    const top = [];
    for (let i = 0; i <= N * 2; i++) top.push(pol(cx, cy, i % 2 ? R - 7 : R, a0 + (a1 - a0) * i / (N * 2)));
    s += S([...top, ...k.earc(cx, cy, r0, r0, a1, a0, 40)], WT.edge, hard);
    for (let i = 1; i < N; i++) s += F([pol(cx, cy, r0 + 12, ang(i)), pol(cx, cy, R - 16, ang(i))], { c: GUIDE, soft: false });
    s += L(k.earc(cx, cy, r0 + 11, r0 + 11, a0 + 1.5, a1 - 1.5, 36), WT.small) + L(k.earc(cx, cy, R - 15, R - 15, a0 + 0.8, a1 - 0.8, 50), WT.small);
    s += L(k.earc(425, 638, 42, 42, 90, 270, 24), WT.part) + dots(k.earc(425, 638, 42, 42, -90, 90, 24));
    for (const a of [135, 170, 205, 240]) s += L([pol(425, 638, 52, a), pol(425, 638, 72, a)], WT.part, hard);
    // waves and a bird on the left
    const curl = (x, y) => k.smooth([[x - 26, y + 10], [x - 12, y - 10], [x + 8, y - 14], [x + 22, y - 2], [x + 16, y + 10], [x + 6, y + 6], [x + 8, y - 1]], 8);
    for (const [x, y] of [[234, 700], [286, 668], [342, 716]]) s += L(curl(x, y), WT.part) + L(k.smooth([[x - 16, y + 14], [x - 4, y], [x + 8, y - 4]], 8), WT.small);
    s += L(k.smooth([[268, 626], [284, 610], [302, 624]], 8), WT.part) + L(k.smooth([[302, 624], [316, 608], [336, 618]], 8), WT.part);
    for (const [x, y] of [[616, 700], [564, 668]]) s += dots(curl(x, y));
    s += dots(k.smooth([[514, 618], [534, 608], [548, 624]], 8)) + k.dot(508, 716, 2, PREV);
    for (const [a, d] of [[a0, 1], [a1, -1]]) {
      s += S([pol(cx, cy, 14, a + d * 75), pol(cx, cy, 80, a + d * 5), pol(cx, cy, R - 4, a + d * 2), pol(cx, cy, R + 8, a + d * 0.6), pol(cx, cy, R + 4, a - d * 1), pol(cx, cy, 80, a - d * 3), pol(cx, cy, 14, a - d * 75)], WT.edge, hard);
      for (const r of [120, 220, 300]) { const p = pol(cx, cy, r, a + d * 1); s += S(k.gearPts(p[0], p[1], r / 50 + 3, 8), WT.small, hard) + k.dot(p[0], p[1], 1.8, INK); }
    }

    // ---------- the arms and hands ----------
    // right arm: sleeve, armoured forearm, fist round the fan
    s += S([[618, 822], [684, 816], [712, 862], [716, 910], [694, 944], [650, 956], [560, 954], [476, 946], [476, 912], [560, 908], [636, 898], [632, 858]], WT.edge);
    s += L([[640, 830], [676, 868], [690, 910], [668, 940]], WT.small) + F([[656, 826], [696, 868], [704, 908]]);
    for (const [x, w] of [[600, 24], [562, 21], [526, 19]]) s += L([[x - 4, 932 - w], [x + 3, 931], [x - 4, 930 + w]], WT.part);
    for (const [x, y] of [[580, 920], [544, 920], [580, 944], [544, 942]]) s += circle(x, y, 4);
    s += S([[492, 904], [508, 906], [510, 954], [494, 956]], WT.part) + F([[501, 910], [502, 950]]);
    // left arm, fist resting on the knee round the sword grip
    s += S([[70, 978], [204, 920], [214, 938], [82, 996], [68, 992]], WT.bold);                      // scabbard
    for (const t of [0.3, 0.62]) s += L([[70 + 134 * t, 978 - 58 * t], [82 + 134 * t, 996 - 58 * t]], WT.part, hard);
    s += S([[218, 912], [340, 858], [349, 877], [228, 932]], WT.bold, hard) + S([[338, 855], [350, 850], [361, 872], [349, 879]], WT.bold);                          // grip, wrapped
    for (let i = 0; i < 8; i++) s += F([[226 + i * 14, 910 - i * 6.2], [243 + i * 14, 920 - i * 6.2]], hard) + F([[238 + i * 14, 905 - i * 6.2], [232 + i * 14, 924 - i * 6.2]], hard);
    s += S([[232, 822], [166, 816], [134, 862], [132, 908], [156, 934], [196, 942], [242, 930], [242, 902], [206, 894], [210, 860]], WT.edge);
    s += L([[208, 830], [176, 866], [160, 908], [180, 936]], WT.small);
    s += F([[194, 826], [156, 866], [146, 908], [158, 926]]);
    for (const [x, y] of [[164, 916], [196, 918], [220, 912]]) s += circle(x, y, 4);
    // a gauntlet fist: cuff, back of the hand, four fingers curled round what it holds, thumb across the top
    const fist = (x, y, d, t = 0) => {
      const c = Math.cos(k.deg(t)), q = Math.sin(k.deg(t));
      const P = a => a.map(([u, v]) => [x + u * d * c - v * q, y + u * d * q + v * c]);
      let o = S(P([[-44, -22], [-28, -25], [-24, 27], [-42, 24]]), WT.edge) + F(P([[-36, -20], [-33, 21]]), hard);
      o += S(P([[-28, -24], [-8, -31], [14, -27], [18, 4], [14, 30], [-6, 33], [-26, 27]]), WT.edge);
      for (let i = 0; i < 4; i++) {
        const v = -22 + i * 14;
        o += S(P([[2, v - 3], [18, v - 6], [31, v - 2], [34, v + 5], [28, v + 9], [14, v + 8], [3, v + 9]]), WT.part) + F(P([[18, v - 4], [21, v + 7]]));
      }
      o += S(P([[-24, -18], [-14, -32], [4, -37], [20, -33], [24, -25], [14, -21], [0, -23], [-8, -12], [-20, -6]]), WT.bold) + F(P([[10, -35], [11, -22]]));
      o += circle(...P([[-12, 8]])[0], 5, WT.small) + F(P([[-22, 20], [-6, 14], [2, 0]]));
      return o;
    };
    s += fist(436, 918, -1) + gear(478, 920, 9, 8, WT.small);
    s += fist(262, 903, 1, -23);
    // the fan's rivet and tassel under the fist
    s += L([[432, 950], [440, 966], [432, 976]], WT.part) + circle(432, 980, 7, WT.part) + S([[425, 985], [439, 985], [450, 1014], [440, 1008], [434, 1018], [428, 1009], [416, 1014]], WT.part) + F([[432, 990], [432, 1008]], hard);
    return s;
  }
};
