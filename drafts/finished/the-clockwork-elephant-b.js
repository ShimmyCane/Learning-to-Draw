module.exports = {
  rc: { cat: "K", type: 94, level: 2, title: "Inside the Elephant", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const { WT, smooth, earc, circ, ribbon, gearPts, heartPts } = k;
    let s = "";
    const S = (p, w = WT.part, o = {}) => k.solid(p, Object.assign({ w }, o));
    const L = (p, w = WT.part, o = {}) => k.line(p, Object.assign({ w }, o));
    const P = (p, w = WT.part) => k.solid(p, { w, soft: false });
    const C = (p, w = WT.part, n = 8) => P(smooth(p.concat([p[0]]), n), w);
    const T = (p, o = {}) => k.line(p, Object.assign({ w: WT.fine }, o));
    const V = (p, o = {}) => k.line(p, Object.assign({ w: WT.fine, soft: false }, o));
    const Q = (p, w = WT.part) => k.solid(p, { w, soft: false });
    const rivet = (x, y, r = 4) => S(circ(x, y, r), WT.small);
    const gear = (x, y, r, n, w = WT.bold) => Q(gearPts(x, y, r, n), w) + L(circ(x, y, r * 0.68), WT.fine, { close: true }) + L(circ(x, y, r * 0.22), WT.part, { close: true }) + k.dot(x, y, 2.5, k.INK);
    const spokes = (x, y, r, n) => { let o = ""; for (let i = 0; i < n; i++) { const a = i * 2 * Math.PI / n; o += V([[x + r * 0.22 * Math.cos(a), y + r * 0.22 * Math.sin(a)], [x + r * 0.68 * Math.cos(a), y + r * 0.68 * Math.sin(a)]]); } return o; };

    // ---- ground ----
    s += L([[50, 976], [800, 976]], WT.bold, { soft: false });
    for (let x = 54, i = 0; x < 745; x += 52, i++) s += T(smooth([[x, 996 + (i % 2) * 7], [x + 8, 987 + (i % 2) * 7], [x + 30, 987 + (i % 2) * 7], [x + 40, 998 + (i % 2) * 7], [x, 996 + (i % 2) * 7]], 5), { soft: false });

    // ---- tail ----
    s += S(ribbon([[735, 500], [772, 560], [778, 640], [766, 705]], [9, 7, 6, 5]), WT.bold);
    for (const [a, b] of [[775, 590], [778, 625], [775, 660]]) s += V([[a - 7, b], [a + 6, b - 2]]);
    s += C([[762, 698], [776, 700], [788, 734], [780, 760], [774, 744], [766, 772], [760, 748], [748, 762], [750, 730]], WT.part, 5) + T([[765, 712], [762, 742]]) + T([[773, 712], [776, 740]]);

    // ---- legs ----
    const leg = (x, w, top, bottom, near) => {
      const W = near ? WT.edge : WT.part, h = w / 2;
      let o = P(smooth([[x - h - 4, top], [x - h + 3, (top + bottom) / 2 + 20], [x - h - 8, bottom - 6]], 8).concat([[x - h - 8, bottom], [x + h + 8, bottom]], smooth([[x + h + 8, bottom - 6], [x + h - 3, (top + bottom) / 2 + 20], [x + h + 4, top]], 8)), W);
      for (const y of [bottom - 92, bottom - 74]) o += L([[x - h + 2, y], [x, y + 6], [x + h - 2, y]], WT.part);
      for (let i = -1; i <= 1; i++) o += S([[x + i * w * 0.34 - 13, bottom], ...earc(x + i * w * 0.34, bottom - 12, 13, 15, 180, 360), [x + i * w * 0.34 + 13, bottom]], WT.part);
      if (near) for (let i = -1; i <= 1; i++) o += rivet(x + i * w * 0.3, bottom - 82 + 4 - Math.abs(i) * 3, 3);
      else for (let y = bottom - 66; y < bottom - 30; y += 9) o += V([[x + h - 18, y + 6], [x + h - 6, y - 4]]);
      return o;
    };
    s += leg(418, 62, 780, 958, false) + leg(604, 62, 780, 958, false);
    s += leg(318, 84, 740, 976, true) + leg(682, 86, 730, 976, true);

    // ---- body ----
    s += C([[250, 430], [340, 362], [480, 346], [630, 362], [724, 428], [756, 540], [746, 670], [700, 772], [598, 836], [440, 848], [322, 812], [260, 710], [244, 560]], WT.edge);
    s += T(smooth([[292, 405], [390, 372], [500, 368], [620, 386], [698, 444], [734, 544], [724, 660], [682, 750]]), { soft: false });
    for (const [x, y] of [[320, 380], [380, 363], [612, 374], [668, 400], [712, 448], [736, 512], [742, 590], [733, 662], [708, 730], [662, 788], [590, 822], [430, 832], [352, 808], [292, 748]]) s += rivet(x, y, 3.5);
    for (let i = 0; i < 5; i++) s += V([[728 - i * 11, 690 + i * 19], [748 - i * 11, 682 + i * 19]]);

    // winding key
    s += S(ribbon([[690, 404], [722, 372], [744, 352]], [8, 8, 8]), WT.bold);
    s += C([[740, 350], [736, 318], [752, 300], [770, 312], [764, 338]], WT.bold) + C([[748, 354], [776, 344], [794, 358], [786, 376], [760, 374]], WT.bold);
    s += L(circ(752, 321, 7), WT.part, { close: true }) + L(circ(776, 360, 7), WT.part, { close: true }) + rivet(744, 352, 6) + rivet(692, 402, 11);

    // ---- the howdah and its driver ----
    s += V([[398, 326], [398, 250]], { w: WT.bold }) + V([[592, 326], [592, 250]], { w: WT.bold });
    s += C([[364, 260], [392, 228], [440, 204], [495, 196], [550, 204], [598, 228], [626, 260], [495, 250]], WT.bold);
    for (const x of [430, 495, 560]) s += T(smooth([[495, 197], [(x + 495) / 2 + (x - 495) * 0.15, 216], [x, 252]]), { soft: false, w: WT.small });
    for (let i = 0; i < 8; i++) { const x = 364 + i * 32.75, y = 259 - Math.sin(Math.PI * (i + 0.5) / 8) * 9; s += S([[x, y - 2], [x + 4, y + 9], [x + 16, y + 15], [x + 29, y + 9], [x + 33, y - 2]], WT.part); }
    // driver: a child with goggles, holding the reins
    s += C([[432, 330], [436, 302], [455, 292], [484, 292], [500, 304], [506, 330]], WT.part);
    s += C([[444, 278], [448, 260], [468, 252], [488, 262], [490, 282], [480, 296], [456, 297]], WT.part);
    s += L([[444, 272], [470, 268], [491, 274]], WT.small) + S(circ(455, 276, 8), WT.part) + S(circ(477, 277, 8), WT.part) + k.dot(453, 277, 3, k.INK) + k.dot(475, 278, 3, k.INK);
    s += T([[458, 289], [465, 292], [473, 289]]);
    s += S(ribbon([[490, 305], [512, 318], [536, 308]], [7, 6, 5]), WT.part) + C([[532, 300], [544, 298], [550, 306], [546, 315], [534, 314]], WT.part, 5) + T([[537, 305], [548, 306]]) + T([[537, 310], [547, 311]]);
    s += S(ribbon([[446, 306], [424, 318], [412, 304]], [7, 6, 5]), WT.part) + C([[418, 294], [406, 292], [400, 300], [404, 309], [416, 308]], WT.part, 5) + T([[413, 299], [402, 300]]) + T([[413, 304], [403, 305]]);
    s += T([[411, 304], [340, 330], [262, 382]], { w: WT.small }) + T([[539, 310], [470, 344], [300, 372]], { w: WT.fine });
    // the rail in front of the driver
    s += Q([[378, 324], [614, 324], [606, 356], [386, 356]], WT.bold) + V([[382, 333], [612, 333]]);
    for (let x = 404; x < 600; x += 26) s += L(circ(x, 345, 5), WT.fine, { close: true });
    s += V([[606, 324], [644, 236]], { w: WT.part }) + S([[642, 240], [666, 236], [690, 248], [682, 254], [692, 268], [664, 262], [632, 263]], WT.part) + rivet(645, 234, 3);

    // ---- the window into the belly ----
    const win = [[356, 472], [420, 426], [530, 410], [644, 430], [708, 500], [720, 612], [692, 718], [616, 782], [480, 800], [384, 772], [338, 678], [332, 558]];
    s += C(win, WT.edge);
    const inner = win.map(([x, y]) => [526 + (x - 526) * 0.935, 604 + (y - 604) * 0.935]);
    s += L(smooth(inner.concat([inner[0]])), WT.part, { soft: false });
    for (let i = 0; i < win.length; i++) { const a = win[i], b = win[(i + 1) % win.length]; for (const p of [a, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]]) s += k.dot(526 + (p[0] - 526) * 0.968, 604 + (p[1] - 604) * 0.968, 2.4, k.INK); }

    // floor plank
    s += Q([[372, 740], [682, 740], [668, 756], [386, 756]], WT.part);
    for (const x of [430, 505, 585]) s += V([[x, 740], [x - 2, 756]]);
    s += V([[396, 748], [420, 747]]) + V([[520, 749], [560, 748]]) + V([[620, 747], [650, 748]]);

    // ---- the champion on the pedal machine ----
    const limb = (p, w) => S(ribbon(p, w), WT.part);
    const boot = (x, y) => C([[x - 4, y - 10], [x + 9, y - 9], [x + 10, y + 3], [x - 16, y + 4], [x - 16, y - 3], [x - 5, y - 3]], WT.part, 5);
    // far leg and pedal
    s += limb([[636, 632], [598, 636], [622, 668]], [12, 9, 6]) + boot(622, 672);
    // stand and frame
    s += V([[608, 694], [574, 740]], { w: WT.bold }) + V([[608, 694], [650, 740]], { w: WT.bold });
    s += V([[608, 694], [642, 640]], { w: WT.bold }) + V([[608, 694], [558, 644]], { w: WT.bold });
    s += V([[558, 648], [556, 598]], { w: WT.bold }) + L([[574, 594], [558, 592], [546, 600]], WT.edge);
    // chain to the first gear
    s += V([[604, 670], [508, 620]], { w: WT.part }) + V([[598, 718], [500, 707]], { w: WT.part });
    s += gear(504, 663, 44, 12) + spokes(504, 663, 44, 6);
    s += gear(446, 610, 28, 8) + spokes(446, 610, 28, 4);
    s += gear(608, 694, 24, 9, WT.part);
    // saddle
    s += C([[620, 638], [646, 633], [668, 636], [660, 646], [640, 646]], WT.bold, 5);
    // body, leaning into it
    s += C([[602, 562], [630, 566], [650, 596], [660, 632], [634, 642], [618, 612], [594, 590]], WT.bold);
    s += V([[626, 620], [655, 610]], { w: WT.part }) + V([[628, 627], [657, 617]]);
    // near leg down to the low pedal
    s += V([[608, 694], [592, 716]], { w: WT.bold });
    s += limb([[644, 632], [588, 652], [594, 706]], [15, 11, 8]) + boot(592, 712);
    // arm to the handlebar
    s += limb([[612, 578], [596, 612], [566, 596]], [11, 9, 6]) + S(circ(562, 594, 9), WT.part) + T([[558, 590], [566, 596]]) + T([[556, 595], [563, 601]]);
    // head, cap with a plume
    s += S(circ(594, 534, 30), WT.bold);
    s += k.dot(579, 533, 4, k.INK) + T([[572, 523], [586, 522]], { w: WT.small }) + L(smooth([[565, 536], [559, 543], [567, 545]]), WT.part, { soft: false });
    s += L(smooth([[571, 550], [580, 556], [590, 552]]), WT.part, { soft: false }) + L(earc(604, 540, 5, 7, -90, 200), WT.small) + T([[580, 543], [586, 544]]);
    s += C([[562, 524], [566, 504], [592, 492], [620, 504], [628, 530], [612, 520], [590, 518]], WT.bold) + V([[572, 512], [618, 512]]);
    s += S(ribbon([[598, 492], [620, 476], [648, 480], [662, 496]], [4, 8, 7, 1]), WT.part) + T([[612, 484], [634, 478], [652, 489]]);
    for (const [x, y] of [[642, 532], [652, 556]]) s += C([[x, y - 8], [x + 5, y + 1], [x, y + 6], [x - 5, y + 1]], WT.small, 5);

    // ---- your machine: empty pegs, a first faint gear, and where the power must go ----
    const peg = (x, y) => S(circ(x, y, 9), WT.part) + k.dot(x, y, 3.2, k.INK);
    s += peg(406, 566) + peg(466, 492) + peg(556, 462) + peg(652, 512) + peg(394, 652) + peg(424, 710) + peg(520, 556);
    s += k.dotted(gearPts(406, 566, 31, 9).concat([gearPts(406, 566, 31, 9)[0]]), 7, 2.1);

    // ---- the head and trunk, in one piece ----
    s += S(ribbon([[152, 528], [134, 576], [142, 604], [170, 616]], [11, 8, 5, 1]), WT.part);   // far tusk
    const keys = [[168, 470], [120, 548], [94, 650], [92, 750], [112, 822], [156, 850], [200, 836], [210, 798]], wid = [42, 36, 29, 23, 19, 16, 14, 12];
    const trunk = ribbon(keys, wid), half = trunk.length / 2;
    const outer = trunk.slice(0, half).filter(q => q[1] > 492 || q[0] > 150), inside = trunk.slice(half).filter((q, i) => i < half - 9);
    const crown = smooth([[186, 546], [222, 556], [296, 530], [328, 462], [324, 380], [296, 332], [258, 338], [218, 326], [158, 346], [126, 398], [128, 462]]);
    s += P(crown.concat(outer, inside), WT.edge);
    s += T([[164, 374], [190, 352], [224, 344]]) + T([[240, 344], [260, 354], [282, 348]]);
    const sp = smooth(keys);
    for (let i = 11; i < sp.length - 2; i += 4) {
      const a = sp[i - 1], b = sp[i + 1], l = Math.hypot(b[0] - a[0], b[1] - a[1]), nx = -(b[1] - a[1]) / l, ny = (b[0] - a[0]) / l, t = i / 8, j = Math.floor(t), w = (wid[j] + (wid[Math.min(7, j + 1)] - wid[j]) * (t - j)) * 0.97;
      s += T([[sp[i][0] - nx * w, sp[i][1] - ny * w], [sp[i][0] + (b[0] - a[0]) / l * 6, sp[i][1] + (b[1] - a[1]) / l * 6], [sp[i][0] + nx * w, sp[i][1] + ny * w]], { w: i % 8 === 3 ? WT.small : WT.fine });
    }
    for (const [x, y] of [[146, 410], [156, 384], [176, 362], [200, 348]]) s += rivet(x, y, 3);
    // a flower held in the tip
    s += L(smooth([[208, 796], [218, 780], [214, 764]]), WT.part, { soft: false });
    for (let a = 0; a < 360; a += 60) s += S(circ(214 + 11 * Math.cos(a / 57.3), 756 + 11 * Math.sin(a / 57.3), 7.5), WT.small);
    s += S(circ(214, 756, 7), WT.part) + C([[216, 778], [230, 768], [240, 770], [232, 780]], WT.small, 5);
    // tusk, short and curved, at the corner of a smile
    s += S(ribbon([[190, 508], [194, 536], [208, 550], [232, 546]], [10, 8, 5, 1]), WT.bold) + S(ribbon([[182, 508], [200, 505]], [7, 7]), WT.part);
    s += L(smooth([[204, 486], [212, 498], [228, 499]]), WT.part, { soft: false });
    // eye: round, awake and kind
    s += S(earc(180, 434, 22, 24, 0, 360), WT.bold) + k.dot(175, 438, 12, k.INK) + k.dot(171, 433, 4, "#fff");
    s += L(smooth([[154, 424], [164, 406], [184, 400], [204, 410]]), WT.bold, { soft: false }) + L([[158, 414], [149, 408]], WT.small) + L([[166, 406], [160, 396]], WT.small);
    s += T([[160, 466], [182, 470], [204, 462]]);
    // ear
    s += C([[240, 390], [290, 368], [334, 392], [346, 460], [336, 548], [300, 610], [258, 604], [240, 548], [250, 508], [228, 450]], WT.edge);
    s += L(smooth([[258, 408], [298, 392], [322, 418], [328, 478], [316, 546], [290, 584], [268, 578], [260, 548], [272, 500], [252, 452], [258, 408]]), WT.part, { soft: false });
    for (const [x, y] of [[244, 402], [268, 384], [300, 382]]) s += rivet(x, y, 3.5);
    s += T([[270, 444], [292, 478], [294, 530]]) + T([[292, 434], [310, 470], [312, 514]]) + rivet(250, 428, 8) + V([[245, 428], [255, 428]]);

    // ---- a ladder up to the window ----
    for (const x of [466, 516]) s += Q([[x - 3, 764], [x + 4, 764], [x + 11 + (x - 491) * 0.3, 976], [x + 2 + (x - 491) * 0.3, 976]], WT.part);
    for (let y = 790, i = 0; y < 970; y += 34, i++) s += Q([[469 - i * 1.3, y], [516 + i * 2.2, y], [517 + i * 2.2, y + 7], [468 - i * 1.3, y + 7]], WT.part);
    s += L(smooth([[462, 770], [464, 752], [476, 756]]), WT.bold) + L(smooth([[514, 770], [516, 752], [528, 756]]), WT.bold);

    // ---- a mouse who is not sure about all this ----
    const mx = 226, my = 976;
    s += L(smooth([[mx - 14, my - 8], [mx - 38, my - 4], [mx - 52, my - 18], [mx - 44, my - 34], [mx - 36, my - 28]]), WT.part, { soft: false });
    s += C([[mx - 16, my - 38], [mx - 22, my - 16], [mx - 12, my - 3], [mx + 12, my - 4], [mx + 18, my - 20], [mx + 10, my - 44]], WT.bold);
    s += S(circ(mx - 16, my - 76, 15), WT.bold) + L(circ(mx - 16, my - 76, 8), WT.fine, { close: true });
    s += C([[mx - 14, my - 54], [mx - 8, my - 70], [mx + 7, my - 74], [mx + 20, my - 76], [mx + 32, my - 82], [mx + 28, my - 68], [mx + 16, my - 52], [mx, my - 42]], WT.bold);
    s += k.dot(mx + 9, my - 64, 3.4, k.INK) + k.dot(mx + 31, my - 81, 3, k.INK) + T([[mx + 4, my - 73], [mx + 14, my - 72]], { w: WT.small });
    for (const d of [-4, 4]) s += V([[mx + 22, my - 67], [mx + 40, my - 64 + d]]);
    s += S(ribbon([[mx + 2, my - 34], [mx + 16, my - 34], [mx + 24, my - 48]], [5, 4, 3.5]), WT.part) + S(circ(mx + 25, my - 51, 4.5), WT.small);
    s += S(earc(mx - 7, my - 4, 10, 4, 0, 360), WT.part) + S(earc(mx + 13, my - 4, 10, 4, 0, 360), WT.part);

    // ---- spare parts ----
    s += gear(764, 950, 20, 8, WT.part);
    const coil = []; for (let i = 0; i <= 96; i++) { const a = i / 96 * 6 * 2 * Math.PI; coil.push([92 + i * 0.5 + 6 * Math.sin(a), 962 - 11 * Math.cos(a)]); }
    s += L(coil, WT.small);
    return s;
  }
};
