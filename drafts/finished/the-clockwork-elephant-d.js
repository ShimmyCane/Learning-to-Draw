// The Very Long Trunk (finished from riff): a clockwork elephant on a tower lets its trunk wind all the way down.
module.exports = {
  rc: { cat: "K", type: 93, level: 2, title: "The Very Long Trunk", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const { WT, INK, PREV } = k;
    let s = "";
    const S = (p, w = WT.part, o = {}) => k.solid(p, Object.assign({ w }, o));
    const L = (p, w = WT.part, o = {}) => k.line(p, Object.assign({ w }, o));
    const hard = { soft: false };
    const E = (x, y, rx, ry, w = WT.part) => S(k.earc(x, y, rx, ry, 0, 360), w, { close: true });
    // the lead dots: small and light
    const dots = p => k.sample(p, 6.5).map(q => k.dot(q[0], q[1], 0.85, "#999")).join("");
    const rivet = (x, y, r = 2.6) => L(k.circ(x, y, r, 14), WT.fine, { close: true, fill: "#fff" });
    const gear = (x, y, r, n, w = WT.part) => {
      let o = S(k.gearPts(x, y, r, n), w, hard) + L(k.circ(x, y, r * 0.66, 30), WT.fine, { close: true });
      for (let a = 0; a < 360; a += 90) o += L([[x + r * 0.22 * Math.cos(a / 57.3), y + r * 0.22 * Math.sin(a / 57.3)], [x + r * 0.66 * Math.cos(a / 57.3), y + r * 0.66 * Math.sin(a / 57.3)]], WT.small);
      return o + S(k.circ(x, y, r * 0.22, 20), WT.small) + k.dot(x, y, 2, INK);
    };

    // ---------- sky ----------
    const cloud = (x, y, z) => L([].concat(k.earc(x, y, 24 * z, 14 * z, 180, 300), k.earc(x + 30 * z, y - 8 * z, 26 * z, 19 * z, 210, 330), k.earc(x + 58 * z, y, 24 * z, 14 * z, 250, 360), [[x - 24 * z, y]]), WT.fine, { c: PREV });
    s += cloud(330, 240, 0.9) + cloud(650, 236, 0.85) + cloud(330, 478, 0.8);
    for (const [x, y] of [[640, 268], [605, 292]]) s += L([[x - 12, y - 6], [x - 5, y - 8], [x, y], [x + 5, y - 8], [x + 12, y - 6]], WT.small);

    s += L(k.circ(755, 226, 20), WT.part, { close: true }) + L(k.gearPts(755, 226, 9, 8), WT.fine, { close: true, soft: false });
    for (let a = 0; a < 360; a += 40) s += L([[755 + 27 * Math.cos(a / 57.3), 226 + 27 * Math.sin(a / 57.3)], [755 + 34 * Math.cos(a / 57.3), 226 + 34 * Math.sin(a / 57.3)]], WT.small);

    // ---------- ground ----------
    s += L([[52, 992], [200, 990], [400, 994], [620, 990], [798, 993]], WT.bold);
    for (const x of [300, 342, 470, 560, 778]) s += L([[x - 9, 992], [x - 7, 978], [x - 2, 990], [x + 1, 972], [x + 5, 990], [x + 10, 980], [x + 11, 992]], WT.small, hard);
    for (const [x, y, r] of [[390, 1006, 9], [414, 1009, 5], [650, 1007, 7], [120, 1008, 8], [240, 1010, 5]]) s += L(k.earc(x, y, r, r * 0.55, 0, 360), WT.fine, { close: true });

    // ---------- the tower it stands on ----------
    s += S([[72, 992], [82, 540], [268, 540], [278, 992]], WT.edge, hard);
    for (let y = 572, row = 0; y < 990; y += 32, row++) {
      const t = (y - 540) / 452, x0 = 82 - 10 * t, x1 = 268 + 10 * t;
      s += L([[x0, y], [x1, y]], WT.fine, hard);
      for (let x = x0 + (row % 2 ? 24 : 48); x < x1 - 8; x += 48) s += L([[x, y - 32], [x, y]], WT.fine, hard);
    }
    s += S([[62, 540], [62, 518], [288, 518], [288, 540]], WT.bold, hard);
    for (let x = 78; x < 280; x += 30) s += S([[x, 540], [x + 14, 540], [x + 7, 554]], WT.small, hard);
    // door with the small witness
    s += S([[172, 992]].concat(k.earc(214, 892, 42, 44, 180, 360), [[256, 992]]), WT.bold);
    for (const x of [193, 214, 235]) s += L([[x, 856], [x, 990]], WT.fine, hard);
    s += L([[174, 920], [200, 920]], WT.part, hard) + L([[174, 964], [200, 964]], WT.part, hard) + L(k.circ(244, 940, 4), WT.small, { close: true });

    // ---------- legs ----------
    const leg = (x, top, w) => {
      let o = S([[x - w, top], [x - w + 5, 470], [x - w - 3, 500], [x - w - 6, 518], [x + w + 6, 518], [x + w + 3, 500], [x + w - 5, 470], [x + w, top]], WT.edge);
      for (const dx of [-w * 0.62, 0, w * 0.62]) o += S([[x + dx - 9, 518]].concat(k.earc(x + dx, 512, 9, 11, 180, 360), [[x + dx + 9, 518]]), WT.small);
      o += L([[x - w + 2, 478], [x, 486], [x + w - 2, 478]], WT.part) + L([[x - w + 1, 488], [x, 496], [x + w - 1, 488]], WT.part);
      for (const dx of [-w * 0.55, 0, w * 0.55]) o += rivet(x + dx, 486 - Math.abs(dx) * 0.1);
      return o;
    };
    s += leg(112, 390, 30) + leg(205, 390, 36);
    // tail, a chain with a tassel
    s += L([[98, 410], [68, 424], [54, 448], [60, 478]], WT.bold) + S([[60, 474], [52, 488], [52, 502], [57, 497], [61, 510], [66, 497], [71, 501], [68, 486]], WT.part) + L([[58, 482], [57, 494]], WT.fine) + L([[64, 482], [65, 494]], WT.fine);

    // ---------- head ----------
    s += S([[92, 330], [110, 262], [140, 246], [176, 224], [214, 219], [250, 236], [278, 278], [292, 330], [288, 385], [262, 420], [215, 432], [160, 440], [105, 420]], WT.edge);

    // ---------- the trunk ----------
    const keys = [[240, 355], [345, 352], [455, 368], [580, 362], [682, 400], [718, 475], [668, 552], [545, 585], [405, 572], [265, 588], [162, 630], [128, 700], [172, 765], [290, 792], [420, 778], [525, 798], [585, 845], [610, 905]];
    const wid = [50, 45, 42, 41, 40, 39, 38, 37, 35, 34, 33, 31, 30, 28, 26, 24, 21, 18];
    s += S(k.ribbon(keys, wid), WT.edge);
    s += '<rect x="226" y="301" width="46" height="108" fill="#fff"/>';
    const sp = k.smooth(keys), W = sp.map((_, i) => { const t = i / 8, a = Math.min(wid.length - 1, Math.floor(t)), b = Math.min(wid.length - 1, a + 1); return wid[a] + (wid[b] - wid[a]) * (t - a); });
    const len = [0]; for (let i = 1; i < sp.length; i++) len.push(len[i - 1] + Math.hypot(sp[i][0] - sp[i - 1][0], sp[i][1] - sp[i - 1][1]));
    const total = len[len.length - 1];
    // a place along the trunk: u goes along, v across (-1 .. 1, +1 is one edge)
    const at = (u, v) => {
      let i = 1; while (i < len.length - 1 && len[i] < u) i++;
      const a = sp[i - 1], b = sp[i], d = len[i] - len[i - 1] || 1, t = (u - len[i - 1]) / d;
      const tx = (b[0] - a[0]) / d, ty = (b[1] - a[1]) / d, w = W[i - 1] + (W[i] - W[i - 1]) * t;
      return [a[0] + (b[0] - a[0]) * t - ty * v * w, a[1] + (b[1] - a[1]) * t + tx * v * w];
    };
    const across = (u, bulge) => [-1, -0.7, -0.35, 0, 0.35, 0.7, 1].map(v => at(u + bulge * (1 - v * v), v));
    const bands = []; for (let u = 76; u < total - 40; u += 46) bands.push(u);
    bands.forEach((u, i) => {
      s += L(across(u, 9), WT.part) + L(across(u + 8, 9), WT.fine);
      for (const v of [-0.66, 0, 0.66]) s += rivet(...at(u + 4 + 9 * (1 - v * v), v), 2);
    });
    // three finished plates show how; the rest are the child's
    const u0 = bands[0] + 8, u1 = bands[1] + 8, u2 = bands[2] + 8;
    const zig = []; for (let i = 0; i <= 8; i++) zig.push(at(u0 + (i % 2 ? 27 : 10) + 9 * (1 - (i / 4 - 1) ** 2), i / 4.4 - 0.91));
    s += L(zig, WT.part, hard);
    for (const v of [-0.55, 0.05, 0.6]) { const c = at(u1 + 20 + 9 * (1 - v * v), v); s += L(k.circ(c[0], c[1], 8, 24), WT.small, { close: true }) + L(k.circ(c[0], c[1], 3, 14), WT.small, { close: true }); }
    for (let r = 0; r < 3; r++) for (const v of (r % 2 ? [-0.5, 0, 0.5] : [-0.75, -0.25, 0.25, 0.75])) s += L([at(u2 + 6 + r * 11, v - 0.24), at(u2 + 17 + r * 11, v), at(u2 + 6 + r * 11, v + 0.24)], WT.fine);
    // the tip: a metal cuff and two soft fingers reaching
    s += L(across(total - 24, 5), WT.part) + L(across(total - 16, 5), WT.part);
    s += S([[590, 896], [584, 918], [584, 936], [590, 950], [601, 951], [603, 938], [604, 928], [612, 922], [620, 927], [627, 937], [638, 940], [645, 931], [640, 912], [629, 895]], WT.edge);
    s += L([[596, 916], [610, 910], [626, 912]], WT.small) + L([[589, 938], [600, 940]], WT.small) + L([[628, 927], [640, 924]], WT.small);
    // ---------- collar, face, ear ----------
    s += S([[268, 296], [296, 304], [310, 355], [300, 406], [272, 412], [282, 356]], WT.bold);
    for (const [x, y] of [[286, 312], [296, 354], [287, 397]]) s += rivet(x, y, 3.5);
    // brow, eye, lashes, cheek
    s += E(233, 320, 17, 19, WT.bold) + k.dot(237, 323, 10, INK) + k.dot(234, 319, 3.4, "#fff");
    s += L([[212, 306], [223, 296], [240, 295], [254, 305]], WT.bold) + L([[214, 303], [206, 296]], WT.small) + L([[222, 297], [217, 289]], WT.small);
    s += L([[216, 345], [232, 351], [250, 345]], WT.fine) + L([[221, 357], [234, 361], [246, 357]], WT.fine);
    // mouth, tusk with a gold band
    s += L([[258, 402], [246, 418], [228, 420]], WT.bold);
    s += S([[240, 388], [262, 420], [296, 448], [336, 456], [374, 436], [346, 440], [316, 430], [292, 410], [272, 382]], WT.edge);
    s += L([[254, 407], [277, 391]], WT.part) + L([[267, 424], [291, 409]], WT.part) + L([[297, 440], [320, 447], [345, 446]], WT.fine);
    // headcloth with fringe and a plume
    s += S([[154, 232], [178, 214], [220, 212], [252, 236], [236, 252], [222, 272], [210, 250], [188, 244]], WT.bold);
    s += L([[166, 232], [190, 224], [222, 224], [240, 238]], WT.fine) + L(k.starPts(218, 238, 9, 4), WT.small, Object.assign({ close: true }, hard));
    s += S([[196, 214], [182, 197], [200, 200], [208, 192], [214, 204], [232, 197], [222, 214]], WT.part);
    for (const x of [222]) s += L([[x, 272], [x - 4, 286]], WT.small) + L([[x, 272], [x + 4, 286]], WT.small) + L([[x, 272], [x, 288]], WT.small) + E(x, 272, 4, 4, WT.small);
    // the big ear, soft-edged like a leaf
    s += S([[182, 262], [150, 236], [106, 236], [72, 264], [58, 314], [66, 372], [88, 412], [112, 402], [132, 430], [156, 402], [178, 396], [190, 340]], WT.edge);
    s += L(k.smooth([[170, 274], [140, 254], [108, 255], [86, 278], [76, 318], [82, 366], [97, 392], [115, 383], [132, 405], [148, 383], [165, 375]]), WT.part, hard);
    s += L([[152, 300], [120, 308], [100, 336], [96, 368]], WT.small) + L([[158, 320], [136, 344], [130, 378]], WT.small);
    for (const [x, y] of [[96, 268], [76, 320], [84, 374]]) s += rivet(x, y, 3);
    s += gear(174, 282, 19, 9);

    // ---------- riders ----------
    const saddle = (x, y, h) => {
      let o = S([[x - 34, y - 3], [x, y - 7], [x + 34, y - 3], [x + 40, y + h], [x + 20, y + h - 7], [x, y + h + 3], [x - 20, y + h - 7], [x - 40, y + h]], WT.bold);
      o += L([[x - 33, y + 7], [x, y + 3], [x + 33, y + 7]], WT.fine) + L([[x - 36, y + h - 12], [x - 20, y + h - 17], [x, y + h - 8], [x + 20, y + h - 17], [x + 36, y + h - 12]], WT.fine);
      for (const dx of [-40, -20, 0, 20, 40]) { const yy = y + h + (dx === 0 ? 3 : Math.abs(dx) === 40 ? 0 : -7); o += L([[x + dx, yy], [x + dx, yy + 9]], WT.small) + rivet(x + dx, yy + 11, 2.5); }
      return o + L(k.heartPts(x, y + h * 0.45, 10), WT.small, { close: true });
    };
    // the rider who got there first, facing the elephant
    {
      const x = 522, y = 325;
      s += saddle(x, y, 44);
      s += S([[x + 12, y - 58], [x + 30, y - 40], [x + 48, y - 10], [x + 30, y - 14], [x + 14, y - 8]], WT.part);            // cloak
      s += S([[x - 12, y - 56], [x + 12, y - 58], [x + 20, y - 32], [x + 18, y - 6], [x - 14, y - 6], [x - 16, y - 32]], WT.bold);  // tunic
      s += L([[x - 15, y - 22], [x + 19, y - 22]], WT.part) + L([[x - 15, y - 16], [x + 19, y - 16]], WT.part) + rivet(x - 2, y - 19, 3);
      s += S(k.ribbon([[x + 6, y - 10], [x - 22, y + 2], [x - 18, y + 30]], [11, 9, 6]), WT.bold);                          // leg bent at the knee
      s += S([[x - 25, y + 26], [x - 12, y + 26], [x - 10, y + 40], [x - 16, y + 45], [x - 36, y + 45], [x - 36, y + 38], [x - 24, y + 36]], WT.bold);
      s += E(x, y - 78, 19, 20, WT.bold);
      s += k.dot(x - 11, y - 80, 2.8, INK) + L([[x - 17, y - 87], [x - 6, y - 88]], WT.small) + L([[x - 19, y - 79], [x - 24, y - 73], [x - 18, y - 70]], WT.small) + L([[x - 15, y - 65], [x - 9, y - 62], [x - 3, y - 66]], WT.small) + L(k.earc(x + 6, y - 74, 4, 5, -90, 200), WT.fine);
      s += S([[x - 22, y - 87]].concat(k.earc(x, y - 88, 22, 22, 180, 360), [[x + 24, y - 87], [x + 26, y - 74], [x + 16, y - 80], [x + 12, y - 87]]), WT.bold);
      s += L([[x - 22, y - 92], [x + 22, y - 92]], WT.small);
      s += S([[x, y - 109], [x + 8, y - 124], [x + 24, y - 128], [x + 38, y - 116], [x + 24, y - 118], [x + 30, y - 106], [x + 16, y - 111], [x + 6, y - 107]], WT.part);
      s += S(k.ribbon([[x + 4, y - 50], [x - 14, y - 30], [x - 36, y - 38]], [8, 6.5, 5]), WT.bold);                        // arm
      s += E(x - 39, y - 39, 7, 7, WT.part) + L([[x - 45, y - 40], [x - 38, y - 38]], WT.fine);
      s += L([[x - 40, y - 45], [x - 100, y - 28], [x - 170, y - 24], [x - 236, y - 13]], WT.small);
    }
    // two saddles still waiting
    const waiting = (x, y) => {
      let o = saddle(x, y, 40);
      o += L([[x - 26, y + 2], [x - 30, y + 46]], WT.small) + L([[x - 39, y + 46], [x - 21, y + 46], [x - 24, y + 57], [x - 36, y + 57]], WT.part, Object.assign({ close: true }, hard));
      o += L([[x - 26, y - 6], [x - 30, y - 17], [x - 20, y - 16], [x - 18, y - 6]], WT.part) + L([[x + 20, y - 6], [x + 24, y - 22], [x + 34, y - 20], [x + 30, y - 4]], WT.part);
      // a mouse rider waiting to be drawn: one outline, facing the elephant
      const P = p => p.map(([u, v]) => [x - u * 1.15, y - 4 + v * 1.15]);
      o += dots(k.smooth(P([[-10, -40], [-3, -49], [8, -49], [18, -42], [29, -35], [18, -29], [3, -27], [-7, -31], [-10, -40]]), 8)) + dots(P(k.circ(-10, -53, 9))) + dots(P(k.circ(7, -57, 8)));
      o += dots(k.smooth(P([[-6, -30], [-15, -18], [-12, 0]]), 8)) + dots(k.smooth(P([[6, -29], [13, -16], [12, 0]]), 8)) + dots(k.smooth(P([[6, -21], [17, -15], [29, -23]]), 8));
      o += k.dot(x - 10, y - 51, 2.2, "#aaa");
      return o;
    };
    s += waiting(430, 539) + waiting(352, 759);

    // a bird who has found a good perch
    let perch = 999; for (let u = 0; u < total; u += 3) for (const v of [-1, 1]) { const q = at(u, v); if (Math.abs(q[0] - 705) < 6 && q[1] < perch) perch = q[1]; }
    {
      const x = 705, y = perch - 24;
      s += L([[x - 5, y + 10], [x - 8, y + 24]], WT.part) + L([[x + 7, y + 10], [x + 7, y + 25]], WT.part) + L([[x - 14, y + 24], [x - 3, y + 24]], WT.small) + L([[x + 1, y + 25], [x + 12, y + 25]], WT.small);
      s += S([[x - 14, y - 6], [x, y - 14], [x + 16, y - 6], [x + 36, y - 18], [x + 32, y - 8], [x + 40, y - 6], [x + 20, y + 8], [x + 4, y + 13], [x - 12, y + 8]], WT.bold);
      s += E(x - 14, y - 14, 12, 12, WT.bold) + k.dot(x - 17, y - 17, 2.5, INK) + S([[x - 25, y - 17], [x - 39, y - 11], [x - 24, y - 9]], WT.part, hard);
      s += L([[x - 2, y - 4], [x + 12, y - 2], [x + 24, y - 8]], WT.part) + L([[x + 2, y + 2], [x + 14, y + 3]], WT.fine) + L([[x - 14, y - 26], [x - 10, y - 34], [x - 4, y - 32]], WT.small);
    }

    // ---------- the mouse in the doorway ----------
    {
      const x = 372, y = 956;
      s += '<g transform="translate(372 961) scale(1.25) translate(-372 -956)">';
      s += L(k.smooth([[x + 14, y + 18], [x + 30, y + 23], [x + 40, y + 14], [x + 38, y + 3], [x + 31, y + 2]]), WT.part);
      s += S([[x - 16, y + 24], [x - 18, y + 4], [x - 8, y - 10], [x + 8, y - 10], [x + 18, y + 6], [x + 16, y + 24]], WT.bold);
      s += E(x - 16, y - 34, 11, 11, WT.bold) + E(x + 16, y - 34, 11, 11, WT.bold) + E(x - 16, y - 34, 6, 6, WT.fine) + E(x + 16, y - 34, 6, 6, WT.fine);
      s += E(x, y - 18, 17, 15, WT.bold) + k.dot(x - 6, y - 24, 2.6, INK) + k.dot(x + 6, y - 24, 2.6, INK) + E(x, y - 12, 3.5, 2.6, WT.part);
      s += E(x, y - 5, 3, 4, WT.small);                                                  // mouth open: "oh"
      for (const d of [-1, 1]) s += L([[x + d * 6, y - 12], [x + d * 24, y - 18]], WT.small) + L([[x + d * 6, y - 10], [x + d * 24, y - 9]], WT.small) + S(k.ribbon([[x + d * 11, y + 2], [x + d * 26, y + 8], [x + d * 32, y - 6]], [5, 4.5, 3.5]), WT.part) + E(x + d * 33, y - 9, 5.5, 5.5, WT.part) + L([[x + d * 31, y - 14], [x + d * 31, y - 9]], WT.fine) + L([[x + d * 35, y - 14], [x + d * 35, y - 9]], WT.fine) + E(x + d * 9, y + 24, 8, 4, WT.part);
      s += "</g>";
    }

    // ---------- what is it reaching for? an empty stool ----------
    s += S([[668, 964], [662, 992], [674, 992], [682, 964]], WT.part, hard) + S([[760, 964], [766, 992], [754, 992], [746, 964]], WT.part, hard);
    s += L([[668, 980], [760, 980]], WT.part, hard);
    s += S([[648, 952], [780, 952], [776, 966], [652, 966]], WT.bold, hard);
    for (let x = 660; x < 764; x += 16) s += L([[x, 966], [x + 8, 976], [x + 16, 966]], WT.fine);
    const nut = (x, y) => { const o = []; for (let a = 0; a <= 360; a += 15) { const c = Math.cos(a / 57.3); o.push([x + 30 * c, y + 17 * Math.sin(a / 57.3) * (1 - 0.34 * Math.exp(-c * c / 0.09))]); } return o; };
    s += S(nut(682, 935), WT.bold);
    for (const [a, b] of [[662, 934], [674, 944], [676, 930], [700, 934], [704, 944], [693, 946]]) s += L([[a, b], [a + 5, b - 3]], WT.small);
    s += dots(k.smooth(nut(748, 935))) + dots(k.smooth(nut(715, 900)));
    // ---------- more to find: everyone has moved in ----------
    const mouse = (x, y, q = 1) => {                      // a little mouse's head and shoulders, centre of the head at x,y
      let o = S([[x - 11 * q, y + 24 * q], [x - 9 * q, y + 8 * q], [x, y + 5 * q], [x + 9 * q, y + 8 * q], [x + 11 * q, y + 24 * q]], WT.part);
      o += E(x - 10 * q, y - 10 * q, 7 * q, 7 * q) + E(x + 10 * q, y - 10 * q, 7 * q, 7 * q) + E(x, y, 11 * q, 10 * q);
      return o + k.dot(x - 4 * q, y - 2 * q, 1.8, INK) + k.dot(x + 4 * q, y - 2 * q, 1.8, INK) + E(x, y + 4 * q, 2.4 * q, 1.8 * q, WT.small);
    };
    const under = x => { let best = 0; for (let u = 0; u < total; u += 3) for (const v of [-1, 1]) { const q = at(u, v); if (Math.abs(q[0] - x) < 5 && q[1] < 470) best = Math.max(best, q[1]); } return best; };
    // a swing under the top loop, and a second one still to draw
    s += L([[518, under(518)], [518, 478]], WT.small, hard) + L([[566, under(566)], [566, 478]], WT.small, hard) + mouse(542, 450) + S([[510, 476], [574, 476], [574, 484], [510, 484]], WT.part, hard);
    s += L([[524, 462], [530, 468]], WT.part) + L([[560, 462], [554, 468]], WT.part) + L([[534, 486], [526, 498], [518, 499]], WT.part) + L([[550, 486], [558, 498], [566, 499]], WT.part);
    s += L([[602, under(602)], [602, 466]], WT.small, hard) + dots([[602, 466], [602, 476]]) + dots([[642, under(642)], [642, 476]]) + dots([[594, 476], [650, 476], [650, 484], [594, 484], [594, 476]]);
    // bunting strung under the middle stretch: two flags decorated, the rest plain
    const line0 = k.smooth([[398, 618], [442, 650], [496, 657], [546, 642], [592, 602]], 10);
    s += L(line0, WT.small);
    [6, 14, 22, 30].forEach((i, n) => {
      const [x, y] = line0[i];
      s += S([[x - 15, y], [x + 15, y], [x + 1, y + 38]], WT.part, hard);
      if (n === 0) s += L(k.heartPts(x, y + 14, 7), WT.small, { close: true });
      if (n === 1) s += L(k.starPts(x, y + 14, 8, 3.5), WT.small, { close: true, soft: false });
    });
    // windows in the tower: one neighbour looking out, one window waiting
    const arch = (x, y) => [[x - 24, y + 30]].concat(k.earc(x, y - 6, 24, 26, 180, 360), [[x + 24, y + 30]]);
    s += S(arch(215, 668), WT.bold) + mouse(215, 668) + S([[186, 692], [244, 692], [244, 700], [186, 700]], WT.part, hard);
    s += S(arch(130, 868), WT.bold) + S([[101, 898], [159, 898], [159, 906], [101, 906]], WT.part, hard) + dots(k.circ(130, 874, 12, 24).concat([[142, 874]]));
    // a flag on the tower
    s += L([[276, 518], [276, 448]], WT.part, hard) + S([[276, 450], [296, 456], [310, 452], [306, 464], [312, 478], [296, 473], [276, 478]], WT.part);
    // a balloon come up to look, and another only dotted
    const balloon = (x, y) => [[x - 12, y + 44], [x - 36, y + 20], [x - 44, y - 10], [x - 32, y - 38], [x, y - 50], [x + 32, y - 38], [x + 44, y - 10], [x + 36, y + 20], [x + 12, y + 44]];
    s += S(balloon(718, 672), WT.bold) + L([[708, 716], [696, 670], [714, 622]], WT.small) + L([[728, 716], [740, 670], [722, 622]], WT.small);
    s += L([[708, 716], [704, 742]], WT.small, hard) + L([[728, 716], [732, 742]], WT.small, hard) + mouse(718, 732, 0.8) + S([[698, 746], [738, 746], [733, 772], [703, 772]], WT.bold, hard) + L([[700, 756], [736, 756]], WT.fine, hard);
    s += dots(k.smooth(balloon(650, 830).concat([[638, 874]]))) + L([[642, 878], [645, 892]], WT.small, hard) + L([[658, 878], [655, 892]], WT.small, hard) + S([[636, 892], [664, 892], [660, 906], [640, 906]], WT.part, hard);
    // a kite, and one more to draw
    const kite = (x, y) => [[x, y - 30], [x + 22, y], [x, y + 40], [x - 22, y], [x, y - 30]];
    s += S(kite(322, 232), WT.bold, hard) + L([[322, 202], [322, 272]], WT.small, hard) + L([[300, 232], [344, 232]], WT.small, hard) + L([[322, 272], [334, 290], [326, 304], [344, 316], [368, 316]], WT.small);
    for (const [x, y] of [[334, 290], [327, 304], [345, 316]]) s += S([[x - 7, y - 4], [x, y], [x - 7, y + 5]], WT.small, hard) + S([[x + 7, y - 4], [x, y], [x + 7, y + 5]], WT.small, hard);
    s += dots(kite(402, 246));
    // a gear cart, a snail and flowers along the ground
    s += S([[462, 952], [548, 952], [538, 974], [472, 974]], WT.bold, hard) + L([[548, 954], [568, 938]], WT.part, hard) + gear(481, 981, 11, 8) + gear(529, 981, 11, 8) + gear(490, 940, 10, 8, WT.small) + gear(514, 942, 8, 8, WT.small);
    s += S([[578, 990], [590, 984], [610, 984], [620, 970], [626, 970], [626, 988], [618, 992], [580, 992]], WT.part) + E(598, 975, 13, 13) + L(k.circ(598, 975, 6), WT.fine) + L([[620, 970], [618, 960]], WT.small) + L([[625, 970], [630, 961]], WT.small);
    for (const [x, y] of [[314, 966], [444, 972], [782, 972]]) { s += L([[x, 992], [x + 2, y + 6]], WT.small); for (let a = 0; a < 360; a += 72) s += E(x + 2 + 7 * Math.cos(a / 57.3), y + 7 * Math.sin(a / 57.3), 4.5, 4.5, WT.small); s += E(x + 2, y, 3.5, 3.5, WT.small); }
    // a ladder up to the lowest loop, someone climbing it, and washing hung out from the tower
    s += L([[436, 992], [448, 814]], WT.part, hard) + L([[470, 992], [474, 814]], WT.part, hard);
    for (let y = 836; y < 990; y += 22) { const t = (992 - y) / 178; s += L([[436 + 12 * t, y], [470 + 4 * t, y]], WT.small, hard); }
    s += mouse(458, 872) + E(446, 862, 5, 5) + E(472, 884, 5, 5);
    const wash = k.smooth([[277, 832], [320, 849], [380, 852], [445, 836]], 12);
    s += L(wash, WT.small);
    const peg = (x, y) => S([[x - 2.5, y - 6], [x + 2.5, y - 6], [x + 2.5, y + 5], [x - 2.5, y + 5]], WT.small, hard);
    const yAt = x => wash.reduce((b, p) => Math.abs(p[0] - x) < Math.abs(b[0] - x) ? p : b)[1];
    const sock = x => { const y = yAt(x); return S([[x - 8, y], [x + 8, y], [x + 8, y + 24], [x + 20, y + 30], [x + 18, y + 40], [x + 2, y + 40], [x - 8, y + 30]], WT.part) + L([[x - 8, y + 7], [x + 8, y + 7]], WT.fine) + peg(x, y); };
    s += sock(312);
    { const x = 364, y = yAt(364); s += S([[x - 12, y], [x + 12, y], [x + 26, y + 12], [x + 18, y + 20], [x + 12, y + 14], [x + 12, y + 40], [x - 12, y + 40], [x - 12, y + 14], [x - 18, y + 20], [x - 26, y + 12]], WT.part, hard) + L(k.heartPts(x, y + 22, 6), WT.small, { close: true }) + peg(x - 9, y) + peg(x + 9, y); }
    { const x = 415, y = yAt(415); s += dots([[x - 8, y], [x + 8, y], [x + 8, y + 24], [x + 20, y + 30], [x + 18, y + 40], [x + 2, y + 40], [x - 8, y + 30], [x - 8, y]]) + peg(x, y); }
    // a butterfly, and another to draw
    const fly = (x, y) => [[x, y], [x - 8, y - 16], [x - 22, y - 16], [x - 20, y - 2], [x - 6, y + 2], [x - 16, y + 8], [x - 12, y + 18], [x, y + 6], [x + 12, y + 18], [x + 16, y + 8], [x + 6, y + 2], [x + 20, y - 2], [x + 22, y - 16], [x + 8, y - 16], [x, y]];
    s += S(k.smooth(fly(770, 596), 6), WT.part) + L(k.circ(757, 586, 4), WT.small) + L(k.circ(783, 586, 4), WT.small) + L([[770, 594], [770, 612]], WT.bold) + L([[770, 594], [763, 580]], WT.small) + L([[770, 594], [777, 580]], WT.small);
    s += dots(k.smooth(fly(620, 690), 6));
    return s;
  }
};
