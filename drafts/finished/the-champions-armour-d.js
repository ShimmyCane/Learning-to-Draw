module.exports = {
  rc: { cat: "K", type: 94, level: 2, title: "Something Bit the Shield", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const { WT, smooth, earc, circ, ribbon } = k;
    let s = "";
    const S = (p, w = WT.part, o = {}) => k.solid(p, Object.assign({ w }, o));
    const L = (p, w = WT.part, o = {}) => k.line(p, Object.assign({ w }, o));
    const P = (p, w = WT.part) => k.solid(p, { w, soft: false });           // already smooth, or straight
    const T = (p, o = {}) => k.line(p, Object.assign({ w: WT.fine }, o));
    const rad = a => a * Math.PI / 180;
    const pol = (cx, cy, r, a) => [cx + r * Math.cos(rad(a)), cy + r * Math.sin(rad(a))];

    // ---- far off: two clouds, a low hill and a castle ----
    const cloud = (x, y, m) => T(smooth([[x - 30 * m, y], [x - 24 * m, y - 14 * m], [x - 6 * m, y - 14 * m], [x + 6 * m, y - 27 * m], [x + 28 * m, y - 20 * m], [x + 34 * m, y - 8 * m], [x + 52 * m, y - 6 * m], [x + 54 * m, y]]), { c: k.PREV, soft: false }) + T([[x - 30 * m, y], [x + 54 * m, y]], { c: k.PREV, soft: false });
    s += cloud(90, 232, 1);
    s += T(smooth([[50, 838], [120, 818], [240, 842], [400, 866], [560, 832], [680, 816], [800, 834]]), { c: k.PREV, soft: false });
    s += T([[676, 817], [676, 778], [686, 778], [686, 788], [696, 788], [696, 778], [706, 778], [706, 794], [728, 794], [728, 764], [740, 742], [752, 764], [752, 817]], { c: k.PREV, soft: false });
    s += T([[740, 742], [740, 726], [756, 731], [740, 737]], { c: k.PREV, soft: false });

    // ---- the ground ----
    s += L([[50, 946], [800, 946]], WT.bold, { soft: false });
    for (const [x, y] of [[62, 972], [118, 1004], [228, 986], [430, 996], [470, 968], [590, 1008]]) s += T([[x, y], [x + 5, y - 11], [x + 9, y - 1], [x + 14, y - 16], [x + 19, y - 1], [x + 25, y - 10], [x + 29, y]], { soft: false });
    for (const [x, y, r] of [[180, 978, 9], [204, 984, 5], [516, 992, 8], [776, 962, 7], [330, 1002, 6]]) s += S(earc(x, y, r * 1.4, r * 0.8, 0, 360), WT.fine);

    // ---- the champion behind the shield: legs and boots first ----
    const boot = (x, d) => {
      let o = S([[x - 22, 835], [x + 22, 835], [x + 17, 915], [x - 17, 915]], WT.bold, { soft: false });
      o += P(smooth([[x - d * 19, 903], [x - d * 22, 930], [x - d * 20, 946]]).concat([[x + d * 46, 946]], smooth([[x + d * 46, 946], [x + d * 44, 928], [x + d * 24, 920], [x + d * 19, 912], [x + d * 19, 903]])), WT.bold);
      o += P([[x - 23, 898], [x + 23, 898], [x + 22, 912], [x - 22, 912]], WT.part);
      o += T([[x - d * 18, 939], [x + d * 44, 939]], { soft: false }) + L(circ(x, 905, 4), WT.fine, { close: true });
      for (let y = 872; y < 896; y += 9) o += T([[x - 18, y], [x + 18, y + 3]]);
      return o;
    };
    s += boot(178, -1) + boot(440, 1);

    // ---- the helmet and face peeping over the top ----
    s += S([[255, 262], [272, 222], [320, 208], [370, 222], [394, 262], [372, 254], [366, 274], [348, 250], [334, 272], [318, 244], [296, 264], [286, 244]], WT.bold);   // plume
    s += T([[272, 244], [304, 222], [348, 224], [380, 250]]) + T([[284, 232], [310, 216], [340, 214]]);
    s += S([[168, 342], [170, 400], [196, 440], [284, 440], [308, 400], [310, 342]], WT.part);                                   // face
    s += S(smooth([[160, 342], [164, 296], [194, 262], [240, 250], [286, 262], [314, 296], [318, 342]]), WT.edge);
    s += P([[154, 336], [240, 326], [324, 336], [322, 356], [240, 348], [156, 356]], WT.bold);
    for (let x = 170; x <= 310; x += 28) s += L(circ(x, 341 - (1 - Math.abs(x - 240) / 85) * 6, 3.2), WT.fine, { close: true });
    s += S([[233, 253], [240, 226], [247, 253]], WT.part, { soft: false });
    s += T([[196, 282], [216, 270], [236, 268]]) + T([[194, 296], [200, 286]]);
    for (const [x, t] of [[206, -1], [274, 1]]) {
      s += S(earc(x, 379, 15, 16, 0, 360), WT.part) + k.dot(x + 5, 381, 6.5, k.INK) + k.dot(x + 7, 378, 2, "#fff");
      s += L([[x - 15, 361 + t * -1], [x, 355], [x + 15, 362]], WT.bold);
    }
    s += L([[240, 370], [236, 392], [244, 397]], WT.small);
    for (const [x, y] of [[336, 322], [144, 312]]) s += P(smooth([[x, y - 17], [x + 3, y - 8], [x + 7, y], [x + 5, y + 6], [x, y + 7], [x - 5, y + 6], [x - 7, y], [x - 3, y - 8], [x, y - 17]], 6), WT.small);

    // ---- the shield, with a bite out of the top corner ----
    const BX = 590, BY = 396;                          // centre of the missing bite
    const bite = (R, deep, n = 6, a0 = 180, a1 = 90) => {
      const out = [];
      for (let i = 0; i < n; i++) {
        const u = a0 + (a1 - a0) * i / n, v = a0 + (a1 - a0) * (i + 1) / n;
        for (let j = 0; j <= 10; j++) { const t = j / 10; out.push(pol(BX, BY, R + deep * Math.sin(Math.PI * t) ** 0.7, u + (v - u) * t)); }
      }
      return out;
    };
    const outer = [[96, 400]].concat(bite(188, 27), smooth([[590, 584], [586, 660], [556, 750], [478, 854], [345, 946]]), smooth([[345, 946], [212, 854], [134, 750], [104, 660], [96, 400]]));
    const inner = [[126, 430]].concat(bite(218, 27, 6, 171), smooth([[590, 614], [557, 655], [531, 735], [458, 832], [345, 908]]), smooth([[345, 908], [232, 832], [159, 735], [133, 655], [126, 430]]));
    s += k.solid(outer, { w: 3.4, soft: false });
    s += L(inner, WT.part, { close: true, soft: false });
    for (const [x, y] of [[111, 415], [191, 414], [279, 414], [360, 413], [111, 500], [112, 585], [118, 665], [147, 742], [197, 823], [272, 882], [345, 927], [418, 882], [493, 823], [543, 742], [572, 665], [575, 600]])
      s += L(circ(x, y, 7), WT.part, { close: true }) + T(earc(x, y, 3.8, 3.8, 190, 270));
    // quarters
    s += L([[335, 430], [335, 901]], WT.part, { soft: false }) + L([[128, 640], [551, 640]], WT.part, { soft: false });

    // quarter one is finished: the heart gear
    const gx = 226, gy = 536;
    s += S(k.gearPts(gx, gy, 54, 11), WT.bold, { soft: false }) + L(circ(gx, gy, 39), WT.small, { close: true });
    s += S(k.heartPts(gx, gy, 24), WT.bold);
    for (let i = 0; i < 6; i++) s += T([[gx - 13 + i * 2, gy + 1 + i * 3], [gx - 4 + i * 2, gy - 7 + i * 3]], { soft: false });
    s += S(k.gearPts(296, 608, 16, 8), WT.part, { soft: false }) + L(circ(296, 608, 5), WT.small, { close: true });
    s += S(k.gearPts(158, 462, 14, 8), WT.part, { soft: false }) + L(circ(158, 462, 4), WT.small, { close: true });
    for (let a = -150; a <= -30; a += 20) s += T([pol(gx, gy, 76, a), pol(gx, gy, 92, a)], { soft: false });
    // its partner is started
    s += k.dotted(k.gearPts(440, 744, 46, 11).concat([k.gearPts(440, 744, 46, 11)[0]]), 9, 1.7);
    s += k.dotted(k.heartPts(440, 744, 21), 9, 1.7);

    // damage: cracks and claw scratches
    s += L([[569, 582], [540, 600], [534, 626]], WT.small, { soft: false }) + T([[540, 600], [520, 598]], { soft: false });
    for (let i = 0; i < 3; i++) s += S(ribbon([[164 + i * 24, 690], [190 + i * 24, 724], [204 + i * 24, 772]], [0.5, 4.5, 0.5]), WT.small);

    // drool from the bite
    const drop = (x, y, r) => P(smooth([[x, y - r * 2.4], [x + r * 0.45, y - r * 1.1], [x + r, y], [x + r * 0.7, y + r * 0.8], [x, y + r], [x - r * 0.7, y + r * 0.8], [x - r, y], [x - r * 0.45, y - r * 1.1], [x, y - r * 2.4]], 6), WT.small) + T(earc(x, y, r * 0.55, r * 0.55, 100, 170));
    s += P(smooth([[438, 532], [447, 540], [445, 560], [453, 578], [446, 587], [439, 578], [442, 558], [438, 532]], 6), WT.small);
    s += drop(449, 616, 7) + drop(386, 466, 5.5);

    // the tooth it left behind: a curved fang, its point sunk in the shield, two roots sticking out
    s += P(smooth([[382, 540], [390, 502], [404, 470], [428, 442], [458, 424], [474, 416]], 8).concat(
      smooth([[474, 416], [478, 396], [489, 386], [498, 392], [498, 410], [508, 418], [524, 412], [536, 418], [534, 430], [520, 438], [504, 452]], 8),
      smooth([[504, 452], [472, 462], [444, 478], [414, 506], [382, 540]], 8)), WT.edge);
    s += L(smooth([[474, 416], [480, 426], [488, 427], [492, 438], [500, 440], [504, 452]], 5), WT.part, { soft: false });
    s += T(smooth([[400, 500], [418, 468], [444, 446], [466, 436]]), { soft: false }) + T([[486, 402], [490, 414]], { soft: false }) + T([[514, 426], [526, 422]], { soft: false });
    for (let i = 0; i < 4; i++) s += T([[438 + i * 10, 473 - i * 6], [432 + i * 10, 465 - i * 6]], { soft: false });
    s += T([[378, 534], [364, 530]], { soft: false }) + T([[386, 544], [382, 560]], { soft: false }) + T([[376, 522], [364, 512]], { soft: false });

    // armoured fingers gripping the top edge: three lames to a finger, under a knuckle plate
    const hand = (x, y) => {
      let o = "";
      for (let i = 0; i < 4; i++) {
        const fx = x + i * 17, len = [21, 28, 28, 22][i];
        o += P(smooth([[fx - 8, y - 4], [fx - 6, y - 13], [fx, y - 16], [fx + 6, y - 13], [fx + 8, y - 4], [fx + 8, y + len - 9], [fx + 5, y + len - 1], [fx, y + len + 1], [fx - 5, y + len - 1], [fx - 8, y + len - 9], [fx - 8, y - 4]], 5), WT.part);
        for (const d of [len * 0.25, len * 0.62]) o += L([[fx - 8, y + d - 2], [fx, y + d + 1], [fx + 8, y + d - 2]], WT.small);
      }
      o += P([[x - 11, y - 19], [x + 25, y - 23], [x + 62, y - 19], [x + 60, y - 7], [x + 25, y - 10], [x - 9, y - 7]], WT.bold);
      for (let i = 0; i < 4; i++) o += L(circ(x + i * 17, y - 14 - (i === 1 || i === 2 ? 2 : 0), 2.4), WT.fine, { close: true });
      return o;
    };
    s += hand(123, 399) + hand(306, 397);

    // ---- the witness: a mouse squire measuring the piece that fell ----
    const chunk = [[628, 942], [634, 902], [652, 912], [662, 884], [680, 906], [700, 888], [704, 922], [736, 912], [722, 944]];
    s += S(chunk, WT.bold, { soft: false }) + T([[642, 936], [646, 920], [662, 924], [668, 904], [682, 922], [696, 912], [698, 932], [716, 927], [712, 938]], { soft: false });
    for (const [x, y] of [[656, 933], [690, 938]]) s += L(circ(x, y, 4.5), WT.small, { close: true });
    // the mouse
    const mx = 562, my = 946;
    s += S(ribbon([[mx - 20, my - 14], [mx - 46, my - 8], [mx - 58, my - 26], [mx - 48, my - 42]], [4, 3, 2, 1]), WT.small);
    s += S(smooth([[mx - 14, my - 66], [mx - 24, my - 40], [mx - 27, my - 16], [mx - 14, my - 6], [mx + 12, my - 8], [mx + 20, my - 30], [mx + 12, my - 62]]), WT.part);
    s += S([[mx - 20, my - 12], [mx - 6, my - 10], [mx + 6, my], [mx - 18, my]], WT.part) + S([[mx + 4, my - 12], [mx + 16, my - 9], [mx + 28, my], [mx + 6, my]], WT.part);
    s += T([[mx - 17, my - 44], [mx, my - 39], [mx + 17, my - 43]]) + T([[mx - 19, my - 37], [mx, my - 32], [mx + 19, my - 36]]);
    s += S(circ(mx - 20, my - 100, 15), WT.part) + L(circ(mx - 20, my - 100, 8), WT.fine, { close: true });
    s += S([[mx - 18, my - 80], [mx - 8, my - 96], [mx + 10, my - 92], [mx + 24, my - 78], [mx + 38, my - 72], [mx + 24, my - 63], [mx + 4, my - 60], [mx - 14, my - 66]], WT.bold);
    s += S(circ(mx + 2, my - 101, 13), WT.part) + L(circ(mx + 2, my - 101, 7), WT.fine, { close: true });
    s += k.dot(mx + 12, my - 78, 3.4, k.INK) + k.dot(mx + 38, my - 72, 3.2, k.INK);
    for (const d of [-7, 0, 7]) s += T([[mx + 31, my - 69], [mx + 46, my - 68 + d]], { soft: false });
    // arm and measuring stick
    s += P([[mx + 45, my - 92], [mx + 54, my - 92], [mx + 54, my], [mx + 45, my]], WT.part);
    for (let y = my - 86; y < my; y += 8) s += T([[mx + 45, y], [mx + 50, y]], { soft: false });
    s += S(ribbon([[mx + 6, my - 52], [mx + 24, my - 42], [mx + 46, my - 50]], [6, 5, 4]), WT.part) + S(circ(mx + 49, my - 51, 5.5), WT.small);

    // ---- whose footprint is that? ----
    const print = (x, y, m, a) => {
      const at = (dx, dy) => [x + (dx * Math.cos(rad(a)) - dy * Math.sin(rad(a))) * m, y + (dx * Math.sin(rad(a)) + dy * Math.cos(rad(a))) * m * 0.6];
      let o = S([at(-26, 4), at(-14, -16), at(8, -18), at(20, -6), at(20, 10), at(4, 20), at(-16, 18)], WT.part);
      for (const [dx, dy] of [[20, -26], [36, -2], [24, 24]]) o += S([at(dx - 9, dy - 6), at(dx + 4, dy - 7), at(dx + 17, dy + (dy < 0 ? -8 : dy > 10 ? 8 : 0)), at(dx + 2, dy + 8), at(dx - 9, dy + 5)], WT.part);
      return o;
    };
    s += print(688, 978, 0.72, 6) + print(752, 1001, 0.55, -8);

    // ---- your turn: the mouth that fits the bite ----
    s += k.dotted(smooth([[398, 376], [402, 322], [436, 276], [494, 246], [560, 240]]), 12, 2.1);
    s += k.dotted(smooth([[610, 582], [654, 580], [694, 562], [724, 534]]), 12, 2.1);
    return s;
  }
};
