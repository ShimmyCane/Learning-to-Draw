/* Half a Crab Tank: the left half of a clockwork crab, seen from above on a beach. The child builds the right half. */
module.exports = {
  rc: { cat: "K", type: 91, level: 2, title: "Half a Crab Tank", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const { WT, INK, PREV, TRACE } = k;
    let s = "";
    const S = (p, w = WT.part, o = {}) => k.solid(p, Object.assign({ w }, o));
    const L = (p, w = WT.small, o = {}) => k.line(p, Object.assign({ w }, o));
    const H = { soft: false };
    const C = (x, y, r, w, o) => S(k.circ(x, y, r, 36), w, o);
    const E = (x, y, rx, ry, w, o) => S(k.earc(x, y, rx, ry, 0, 360, 48), w, o);
    const rivet = (x, y, r = 5) => C(x, y, r, WT.small) + L(k.earc(x, y, r * 0.5, r * 0.5, 30, 160), WT.fine);
    const lerp = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
    const M = 425;                                                      // the fold

    // ---------- the beach: a tide line along the top, sand, the trail it left ----------
    for (let y = 198; y <= 212; y += 14) { const w = []; for (let x = 52; x <= 798; x += 9) w.push([x, y + 7 * Math.sin((x + y * 3) / 17)]); s += L(w, WT.fine, y === 198 ? {} : { c: PREV }); }
    for (const [x, y] of [[62, 250], [276, 262], [300, 240], [58, 420], [290, 410], [70, 800], [100, 815], [255, 880], [240, 900], [380, 868], [392, 890], [60, 930], [210, 1008], [370, 1000], [285, 270], [72, 434]]) s += k.dot(x, y, 1.7, PREV);
    // a trail of little dents the small crab has left, in pairs
    for (const [x, y] of [[236, 1006], [252, 986], [262, 1010], [276, 990]]) for (const d of [-5, 5]) s += S(k.ribbon([[x + d - 2, y + 5], [x + d, y], [x + d + 2, y - 5]], [0.6, 2.8, 0.6]), WT.fine);
    s += L([[M, 192], [M, 436]], WT.small, { c: TRACE, dash: "10 9", soft: false }) + L([[M, 835], [M, 1018]], WT.small, { c: TRACE, dash: "10 9", soft: false });
    s += L([[M, 436], [M, 835]], WT.small, { c: TRACE, dash: "10 9", soft: false });

    // ---------- legs: thigh, knee gear, shin, spiked foot ----------
    const leg = (hip, knee, ankle, tip) => {
      let o = S(k.ribbon([hip, lerp(hip, knee, 0.5), knee], [17, 19, 14]), WT.bold);
      for (const t of [0.42, 0.56]) { const p = lerp(hip, knee, t), d = [knee[0] - hip[0], knee[1] - hip[1]], l = Math.hypot(...d), n = [-d[1] / l, d[0] / l]; o += L([[p[0] + n[0] * 17, p[1] + n[1] * 17], [p[0] - n[0] * 17, p[1] - n[1] * 17]], WT.small, H); }
      o += S(k.ribbon([knee, ankle, tip], [13, 12, 0.5]), WT.bold);
      o += L([lerp(knee, ankle, 0.35), ankle, lerp(ankle, tip, 0.55)], WT.fine);
      const d = [tip[0] - ankle[0], tip[1] - ankle[1]], l = Math.hypot(...d), n = [-d[1] / l, d[0] / l];
      for (const t of [0, 0.18]) { const p = lerp(ankle, tip, t), w = 12 - t * 14; o += L([[p[0] + n[0] * w, p[1] + n[1] * w], [p[0] - n[0] * w, p[1] - n[1] * w]], WT.small, H); }
      o += S(k.gearPts(knee[0], knee[1], 15, 9), WT.part, H) + rivet(knee[0], knee[1], 7);
      return o;
    };
    s += leg([250, 605], [138, 558], [88, 590], [62, 652]);
    s += leg([245, 660], [122, 655], [78, 706], [62, 778]);
    s += leg([255, 715], [134, 752], [100, 812], [92, 886]);
    s += leg([290, 760], [196, 832], [166, 890], [164, 962]);

    // ---------- the claw arm and its great pincer ----------
    { const S0 = k.solid, down = p => p.map(([x, y]) => [x, y + 26 * Math.max(0, Math.min(1, (432 - y) / 40))]);
    const S = (p, w = WT.part, o = {}) => S0(down(p), Object.assign({ w }, o)), L = (p, w = WT.small, o = {}) => k.line(down(p), Object.assign({ w }, o));
    const C = (x, y, r, w, o) => S0(k.circ(x, y < 420 ? y + 26 : y, r, 36), Object.assign({ w }, o)), rivet = (x, y, r = 5) => { if (y < 420) y += 26; return S0(k.circ(x, y, r, 30), { w: WT.small }) + k.line(k.earc(x, y, r * 0.5, r * 0.5, 30, 160), { w: WT.fine }); };
    s += S(k.ribbon([[275, 520], [215, 500], [150, 466]], [24, 27, 20]), WT.bold);
    for (const [a, b] of [[[232, 478], [220, 530]], [[213, 471], [200, 524]]]) s += L([a, b], WT.small, H);
    s += S0(k.ribbon([[150, 462], [129, 426], [138, 388]], [20, 23, 17]), { w: WT.bold });
    s += k.line([[111, 418], [152, 411]], { w: WT.small }) + k.line([[113, 431], [152, 425]], { w: WT.small });
    s += S(k.gearPts(147, 463, 24, 11), WT.part, H) + C(147, 463, 13, WT.part) + rivet(147, 463, 5);
    // moving finger (behind), then the big palm with the fixed finger
    s += S([[158, 330], [164, 300], [182, 286], [170, 272], [191, 262], [177, 246], [193, 232], [188, 210], [214, 222], [236, 248], [248, 286], [240, 326], [212, 348], [178, 352]], WT.edge);
    s += S([[118, 372], [82, 352], [64, 312], [64, 266], [82, 226], [112, 202], [146, 194], [132, 216], [128, 232], [144, 244], [126, 254], [146, 272], [128, 282], [148, 302], [162, 322], [182, 340], [172, 368], [146, 380]], WT.edge);
    s += L([[84, 340], [76, 300], [82, 254], [104, 222]], WT.part) + L([[204, 232], [226, 260], [234, 296], [224, 326]], WT.part);
    for (const [x, y] of [[88, 300], [94, 262], [109, 232], [216, 266], [222, 302], [110, 353]]) s += rivet(x, y, 4);
    s += C(158, 346, 18, WT.bold) + rivet(158, 346, 8) + L([[151, 346], [165, 346]], WT.part, H);
    for (let i = 0; i < 4; i++) s += L([[94 + i * 9, 314 + i * 8], [112 + i * 9, 302 + i * 8]], WT.fine, H);
    // wrist collar
    s += S([[118, 372], [164, 366], [168, 388], [122, 394]], WT.part, H) + rivet(132, 383, 3.5) + rivet(154, 380, 3.5);

    }
    // ---------- antenna with a pennant, and the eye on its stalk ----------
    s += L([[398, 462], [392, 390], [398, 320], [386, 262]], WT.bold) + C(386, 258, 5, WT.part);
    s += S([[389, 268], [360, 264], [336, 276], [306, 270], [322, 286], [306, 304], [336, 300], [362, 290], [393, 296]], WT.part) + S(k.heartPts(358, 282, 9), WT.fine);
    const stalk = [[362, 478], [344, 440], [330, 400], [330, 368]];
    s += S(k.ribbon(stalk, [17, 12, 10, 11]), WT.bold);
    for (const [x, y] of [[351, 455], [343, 438], [336, 420], [332, 402], [330, 386]]) s += L([[x - 9, y + 3], [x, y + 6], [x + 9, y - 1]], WT.small);
    s += C(330, 346, 38, WT.edge) + C(333, 350, 24, WT.part) + k.dot(336, 353, 13, INK) + k.dot(331, 347, 4.5, "#fff");
    // a heavy riveted eyelid, frowning
    s += S([[292, 344], [296, 322], [312, 309], [334, 306], [356, 314], [368, 334], [346, 332], [318, 332]], WT.bold);
    for (const [x, y] of [[306, 324], [330, 318], [353, 327]]) s += rivet(x, y, 3.2);

    // ---------- the shell ----------
    // spikes first, so the shell covers their roots
    for (const [a, b, t] of [[[352, 460], [378, 456], [354, 432]], [[302, 476], [330, 466], [296, 444]], [[258, 508], [284, 488], [240, 476]], [[226, 556], [244, 526], [194, 532]], [[222, 640], [218, 604], [186, 628]], [[234, 712], [224, 680], [196, 716]]]) s += S([a, t, b], WT.bold, H);
    const shell = [[M, 452], [380, 452], [330, 463], [284, 488], [245, 524], [222, 572], [215, 630], [224, 690], [248, 740], [288, 784], [340, 812], [385, 823], [M, 826]];
    s += k.solid(shell, { w: WT.edge });
    const inner = shell.map(([x, y]) => [M - (M - x) * 0.86, 640 + (y - 640) * 0.87]);
    s += L(inner, WT.part);
    shell.slice(1, -1).forEach(([x, y]) => { s += rivet(M - (M - x) * 0.93, 640 + (y - 640) * 0.935, 4.5); });
    // armour seams
    s += L([[261, 562], [296, 588], [334, 596], [366, 576]], WT.part) + L([[254, 704], [296, 672], [338, 668], [388, 660]], WT.part) + L([[253, 628], [300, 637], [358, 620]], WT.part) + L([[292, 517], [318, 545], [334, 596]], WT.part) + L([[300, 752], [318, 712], [338, 668]], WT.part);
    for (const [x, y, n] of [[268, 596, 4], [262, 658, 4], [330, 722, 3]]) for (let i = 0; i < n; i++) s += L([[x + i * 9, y + 12], [x + i * 9 + 9, y - 3]], WT.fine, H);
    for (const [x, y, r] of [[330, 540, 8], [356, 522, 5], [279, 690, 6], [360, 764, 7]]) s += C(x, y, r, WT.small) + L(k.earc(x, y, r * 0.55, r * 0.55, 180, 300), WT.fine);
    // half a porthole with half a pilot inside
    const half = (r, y) => k.earc(M, y, r, r, 90, 270, 40);
    const Z = 1.3, P = pts => pts.map(([x, y]) => [M + (x - M) * Z, 598 + (y - 614) * Z]), q = (p, w) => k.solid(P(p), { w }), l = (p, w) => k.line(P(p), { w });
    s += k.solid(half(78, 598), { w: WT.bold }) + k.solid(half(64, 598), { w: WT.part });
    for (const a of [105, 140, 180, 220, 255]) s += rivet(M + 71 * Math.cos(a * Math.PI / 180), 598 + 71 * Math.sin(a * Math.PI / 180), 3.6);
    s += q([[M, 634], [405, 636], [390, 646], [384, 658], [M, 661]], WT.part);                           // shoulders
    s += q([[M, 590], [408, 592], [396, 602], [395, 618], [402, 632], [414, 640], [M, 642]], WT.part);   // face
    s += q([[M, 568], [406, 571], [392, 583], [389, 599], [396, 604], [408, 598], [M, 596]], WT.part);    // helmet
    s += l([[M, 580], [408, 581], [394, 590]], WT.fine);
    s += q(k.circ(411, 610, 8), WT.part) + k.dot(M - 16, 593, 4.4, INK) + l([[402, 599], [412, 596], [419, 601]], WT.part);
    s += l([[M, 606], [417, 618], [M, 621]], WT.part);                                                     // nose
    s += l([[M, 637], [416, 636], [410, 631]], WT.small);
    s += q(k.ribbon([[424, 627], [412, 627], [402, 632], [394, 628], [395, 621]], [4, 5, 3.5, 2.5, 1]), WT.part);   // half a moustache
    // half the heart gear that drives it, and vent slats
    const gp = k.gearPts(M, 732, 39, 13).filter(p => p[0] <= M + 0.1).sort((a, b) => Math.atan2(a[1] - 732, M - a[0]) - Math.atan2(b[1] - 732, M - b[0]));
    s += k.solid([[M, 732 + 42]].concat(gp.slice().reverse(), [[M, 732 - 42]]), { w: WT.part, soft: false });
    s += k.solid(half(27, 732), { w: WT.small }) + k.solid(k.heartPts(M, 734, 16).filter(p => p[0] <= M + 0.1), { w: WT.part });
    for (const y of [787, 798]) s += S([[M, y], [386, y - 2], [381, y + 2], [386, y + 6], [M, y + 6]], WT.small);
    // half the jaws at the front, sticking out
    s += S([[380, 462], [372, 436], [380, 414], [398, 400], [420, 402], [406, 410], [414, 418], [402, 422], [410, 432], [399, 436], [404, 458]], WT.bold) + rivet(390, 446, 5);
    s += S([[M, 436], [408, 440], [404, 458], [M, 462]], WT.part);
    s += L([[M, 500], [396, 504], [372, 522], [366, 548]], WT.part);
    s += L([[M, 452], [M, 826]], WT.bold, H);                                                       // the fold itself

    // ---------- the child's half: the first stitches, and dots where joints could go ----------
    const mir = p => p.map(([x, y]) => [2 * M - x, y]);
    s += k.dotted(k.smooth(mir(shell.slice(0, 4)), 8), 13, 2.6);
    for (const [x, y, r] of [[330, 346, 38], [147, 463, 24], [138, 558, 15], [122, 655, 15], [134, 752, 15], [196, 832, 15]]) s += L(k.circ(2 * M - x, y, r), WT.part, { c: TRACE, close: true, dash: "5 8" }) + k.dot(2 * M - x, y, 3.2, TRACE);
    // one leg of the other side begun in dots: thigh and shin, stopping short of the knee circle
    for (const p of [[[224, 579], [152, 548]], [[219, 610], [147, 576]], [[125, 546], [85, 583], [62, 652]], [[141, 576], [101, 605], [62, 652]]])
      s += k.dotted(k.smooth(mir(p), 8), 12, 2.1);

    // ---------- on the sand ----------
    // a starfish
    const star = k.starPts(100, 992, 25, 11).map(([x, y]) => [x + (y - 992) * 0.15, y]);
    s += S(star, WT.part);
    for (const [x, y] of [[100, 992], [100, 977], [114, 988], [108, 1003], [91, 1003], [86, 988]]) s += k.dot(x, y, 1.8, INK);
    // a scallop shell, fan side up
    const sh = [[128, 958]];
    for (let i = 0; i <= 5; i++) { const a = (200 + i * 28) * Math.PI / 180; sh.push([128 + 38 * Math.cos(a), 955 + 38 * Math.sin(a)]); if (i < 5) { const m = (214 + i * 28) * Math.PI / 180; sh.push([128 + 43 * Math.cos(m), 955 + 43 * Math.sin(m)]); } }
    s += S(sh, WT.part);
    for (let i = 1; i < 5; i++) { const a = (200 + i * 28) * Math.PI / 180; s += L([[128, 954], [128 + 37 * Math.cos(a), 955 + 37 * Math.sin(a)]], WT.fine, H); }
    s += S([[114, 954], [142, 954], [137, 965], [119, 965]], WT.part, H);
    // weed: two wavy stems, each leaf growing straight from its stem
    for (const [p, w] of [[[[180, 1016], [172, 996], [184, 976], [176, 950]], 4], [[[196, 1016], [208, 1000], [202, 984], [214, 966]], 3.5]]) {
      const q = k.smooth(p, 10), n = q.length;
      s += L(p, WT.part);
      [0.36, 0.68, 0.99].forEach((t, i) => {
        const [x, y] = q[Math.floor(t * (n - 1))], d = i % 2 ? -1 : 1;
        s += S([[x, y], [x + 6 * d, y - 9], [x + 17 * d, y - 13], [x + 13 * d, y - 3]], WT.small) + L([[x, y], [x + 12 * d, y - 9]], WT.fine);
      });
    }
    // a real little crab, waving at its enormous cousin
    const cx = 338, cy = 955;
    const limb = (p, w) => S(k.ribbon(p, w), WT.part);
    for (const sx of [-1, 1]) for (const [dx, dy, ex, ey] of [[36, -2, 48, 17], [33, 10, 41, 31], [23, 18, 25, 39]]) s += limb([[cx + sx * 18, cy + 4], [cx + sx * dx, cy + dy], [cx + sx * ex, cy + ey]], [5, 4.5, 0.8]);
    s += limb([[cx + 20, cy - 4], [cx + 41, cy - 16], [cx + 43, cy - 38]], [6, 5, 4]) + limb([[cx - 20, cy - 4], [cx - 40, cy - 3], [cx - 45, cy - 18]], [6, 5, 4]);
    const nip = (x, y, a, r) => { const t = (d, q) => [x + q * r * Math.cos((a + d) * Math.PI / 180), y + q * r * Math.sin((a + d) * Math.PI / 180)]; return S([t(0, 0.15), t(-22, 1.15), t(-70, 1), t(-130, 0.85), t(180, 0.9), t(120, 0.85), t(70, 1), t(24, 1.15)], WT.part); };
    s += nip(cx + 43, cy - 46, -80, 13) + nip(cx - 46, cy - 24, -105, 11);
    for (const sx of [-1, 1]) s += limb([[cx + sx * 9, cy - 12], [cx + sx * 12, cy - 31]], [4, 3.5]) + C(cx + sx * 12, cy - 36, 8, WT.part) + k.dot(cx + sx * 12 - 1, cy - 38, 3.5, INK);
    s += E(cx, cy + 2, 29, 19, WT.bold) + L([[cx - 9, cy + 4], [cx, cy + 10], [cx + 9, cy + 4]], WT.part);
    for (const [dx, dy] of [[-16, -5], [17, -6], [-20, 5], [20, 6]]) s += C(cx + dx, cy + dy, 2.5, WT.fine);
    for (const [dx, dy] of [[58, -58], [60, -42]]) s += L([[cx + dx - 4, cy + dy + 6], [cx + dx + 4, cy + dy - 2]], WT.small, H);
    return s;
  }
};
