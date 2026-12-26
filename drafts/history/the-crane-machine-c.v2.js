// The Flapping Machine (finished from riff): a bird has been given a wing of levers; the child hangs the feathers.
module.exports = {
  rc: { cat: "K", type: 92, level: 2, title: "The Flapping Machine", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const { WT, INK, PREV } = k;
    let s = "";
    const S = (p, w = WT.part, o = {}) => k.solid(p, Object.assign({ w }, o));
    const L = (p, w = WT.part, o = {}) => k.line(p, Object.assign({ w }, o));
    const hard = { soft: false };
    const E = (x, y, rx, ry, w = WT.part) => S(k.earc(x, y, rx, ry, 0, 360), w, { close: true });
    const rivet = (x, y, r = 2.6) => L(k.circ(x, y, r, 14), WT.fine, { close: true, fill: "#fff" });
    const gear = (x, y, r, n, w = WT.part) => {
      let o = S(k.gearPts(x, y, r, n), w, hard) + L(k.circ(x, y, r * 0.7, 40), WT.small, { close: true });
      for (let a = 20; a < 360; a += 72) o += L([[x, y], [x + r * 0.7 * Math.cos(a / 57.3), y + r * 0.7 * Math.sin(a / 57.3)]], WT.part);
      return o + S(k.circ(x, y, r * 0.22, 24), WT.part) + k.dot(x, y, 2.5, INK);
    };
    // a flight feather hanging from (x,y), swung `ang` degrees outwards from straight down
    const feather = (x, y, len, ang, w, started) => {
      const a = (90 - ang) / 57.3, c = Math.cos(a), n = Math.sin(a);
      const T = (u, v) => { const bend = 10 * Math.sin(u / len * Math.PI); return [x + u * c - (v + bend) * n, y + u * n + (v + bend) * c]; };
      const P = list => list.map(([u, v]) => T(u * len, v * w));
      const left = P([[0.12, -0.15], [0.2, -0.65], [0.34, -0.9], [0.52, -0.95], [0.6, -0.9], [0.55, -0.55], [0.66, -0.82], [0.82, -0.66], [0.94, -0.4], [1, 0]]);
      const right = P([[1, 0], [0.95, 0.5], [0.82, 0.9], [0.64, 1.05], [0.44, 1.05], [0.34, 0.95], [0.38, 0.62], [0.26, 0.82], [0.17, 0.5], [0.12, 0.15]]);
      const quill = []; for (let u = 0; u <= 0.94; u += 0.094) quill.push(T(u * len, 0));
      if (started) {
        const o = { c: "#8a8a8a", dash: "9 8" };
        let out = L(left.concat(right.slice(1)), WT.part, Object.assign({ close: true }, o)) + L(quill, WT.bold);
        for (let u = 0.18; u < 0.4; u += 0.07) out += L(P([[u, -0.05], [u + 0.06, -0.35], [u + 0.13, -0.6]]), WT.small) + L(P([[u, 0.05], [u + 0.06, 0.35], [u + 0.13, 0.65]]), WT.small);
        return out;
      }
      let out = S(left.concat(right.slice(1)), WT.bold);
      out += L(quill, WT.part) + L(P([[0, 0], [0.12, 0]]), WT.edge);
      for (let u = 0.18; u < 0.8; u += 0.075) out += L(P([[u, -0.06], [u + 0.06, -0.38], [u + 0.14, -0.68]]), WT.fine) + L(P([[u, 0.06], [u + 0.06, 0.4], [u + 0.14, 0.75]]), WT.fine);
      return out;
    };
    // a girder "bone": two rails with zigzag bracing
    const bone = (a, b, wa, wb) => {
      const d = Math.hypot(b[0] - a[0], b[1] - a[1]), tx = (b[0] - a[0]) / d, ty = (b[1] - a[1]) / d;
      const at = (u, v) => [a[0] + tx * u - ty * v, a[1] + ty * u + tx * v];
      let o = S([at(0, -wa), at(d, -wb), at(d, wb), at(0, wa)], WT.edge, hard);
      o += L([at(0, -wa + 7), at(d, -wb + 5)], WT.small, hard) + L([at(0, wa - 7), at(d, wb - 5)], WT.small, hard);
      const z = []; for (let i = 0, u = 18; u < d - 12; i++, u += 24) { const w = wa + (wb - wa) * u / d; z.push(at(u, (i % 2 ? 1 : -1) * (w - 7))); }
      return o + L(z, WT.part, hard) + z.map(p => rivet(p[0], p[1], 2.4)).join("");
    };
    const joint = (x, y, r) => E(x, y, r, r, WT.edge) + L(k.circ(x, y, r * 0.66, 30), WT.fine, { close: true }) + S(k.circ(x, y, r * 0.34, 6), WT.part, hard) + k.dot(x, y, 2.5, INK);

    // ---------- sky ----------
    const cloud = (x, y, z) => L([].concat(k.earc(x, y, 24 * z, 14 * z, 180, 300), k.earc(x + 30 * z, y - 8 * z, 26 * z, 19 * z, 210, 330), k.earc(x + 58 * z, y, 24 * z, 14 * z, 250, 360), [[x - 24 * z, y]]), WT.fine, { c: PREV });
    s += cloud(330, 242, 1.1) + cloud(600, 226, 0.8) + cloud(86, 440, 0.7);

    // ---------- the wing: where things hang ----------
    const SH = [276, 562], EL = [430, 366], WR = [606, 398], TIP = [778, 298];

    // ---------- the meadow ----------
    s += L([[52, 992], [220, 988], [420, 994], [620, 989], [798, 993]], WT.bold);
    for (const x of [66, 330, 362, 560, 610]) s += L([[x - 9, 992], [x - 7, 978], [x - 2, 990], [x + 1, 972], [x + 5, 990], [x + 10, 980], [x + 11, 992]], WT.small, hard);
    for (const [x, y, r] of [[120, 1008, 8], [146, 1011, 5], [322, 1006, 9], [540, 1009, 6], [650, 1008, 7]]) s += L(k.earc(x, y, r, r * 0.55, 0, 360), WT.fine, { close: true });

    // ---------- legs ----------
    const leg = (hip, knee, foot) => {
      let o = S(k.ribbon([hip, knee], [17, 9]), WT.bold) + S(k.ribbon([knee, foot], [9, 7.5]), WT.bold);
      for (let t = 0.15; t < 0.9; t += 0.13) { const x = knee[0] + (foot[0] - knee[0]) * t, y = knee[1] + (foot[1] - knee[1]) * t; o += L([[x - 8, y - 2], [x, y + 3], [x + 8, y - 2]], WT.fine); }
      o += E(knee[0], knee[1], 11, 11, WT.bold);
      const [x, y] = foot;
      for (const [dx, dy] of [[-28, 14], [46, 13], [30, 18]]) o += S([[x + dx * 0.93, y + dy - 7], [x + dx * 1.24, y + dy - 1], [x + dx * 0.93, y + dy]], WT.part, hard) + S(k.ribbon([[x, y - 2], [x + dx * 0.5, y + dy * 0.35], [x + dx, y + dy - 3]], [8, 6, 4.5]), WT.part);
      return o + E(x, y - 1, 9, 8, WT.part);
    };
    s += leg([165, 725], [128, 852], [152, 974]) + leg([238, 730], [208, 862], [252, 975]);

    // ---------- tail ----------
    s += feather(122, 650, 92, -46, 18) + feather(134, 678, 108, -30, 20) + feather(154, 700, 104, -13, 18);

    // ---------- neck and head ----------
    const nk = [[210, 580], [170, 500], [140, 430], [146, 350], [182, 298]];
    s += S(k.ribbon(nk, [42, 30, 22, 21, 24]), WT.edge);
    const np = k.smooth(nk);
    for (let i = 8; i < 30; i += 3) for (const off of [-9, 9]) s += L(k.earc(np[i][0] + off, np[i][1] + (off > 0 ? 7 : 0), 9, 8, 15, 165), WT.fine);

    // ---------- body ----------
    s += S([[92, 640], [116, 586], [172, 555], [242, 548], [300, 570], [334, 618], [328, 678], [292, 724], [228, 750], [164, 742], [112, 700]], WT.edge);
    for (let r = 0; r < 4; r++) for (let x = 126 + (r % 2) * 12 + r * 4; x < 300 - r * 14; x += 25) s += L(k.earc(x, 644 + r * 24, 12, 13, 10, 170), WT.small);
    // the folded-over metal half: a riveted shoulder plate
    s += S([[170, 560], [240, 548], [300, 570], [328, 608], [322, 656], [274, 640], [222, 632], [186, 606]], WT.bold);
    s += L([[176, 566], [196, 601], [227, 623], [276, 630], [312, 646]], WT.small, { dash: "6 6" });
    for (const [x, y] of [[196, 578], [236, 560], [288, 576], [308, 606]]) s += rivet(x, y, 3.5);

    // head
    s += S([[214, 280], [262, 294], [300, 314], [262, 316], [216, 310]], WT.edge) + L([[220, 298], [262, 304], [298, 314]], WT.part) + L([[232, 290], [244, 293]], WT.small);
    s += E(188, 288, 42, 39, WT.edge);
    s += E(204, 290, 12, 12, WT.part) + k.dot(208, 289, 6.5, INK) + k.dot(206, 286, 2, "#fff") + L([[190, 276], [204, 272], [220, 279]], WT.bold);
    s += L([[170, 306], [186, 316], [208, 318]], WT.fine);
    // flying goggles pushed up, and a tuft
    s += L([[148, 280], [168, 262], [190, 258], [221, 269]], WT.edge);
    s += E(188, 256, 14, 12, WT.bold) + E(213, 260, 13, 11, WT.bold) + E(188, 256, 8, 7, WT.fine) + E(213, 260, 7, 6, WT.fine);
    s += L([[168, 254], [150, 232], [160, 234]], WT.part) + L([[174, 250], [168, 224], [180, 236]], WT.part);

    // ---------- the feathers: two done, one begun, four hooks waiting ----------
    const hang = [[404, 436], [464, 372], [538, 385], [606, 398], [670, 363], [734, 326]];
    const under = (i) => [hang[i][0], hang[i][1] + 34];
    hang.forEach(([x, y], i) => {
      const [hx, hy] = under(i);
      s += L([[x, y], [hx, hy - 9]], WT.bold, hard) + L(k.earc(hx, hy - 3, 6, 6, -90, 180), WT.bold);
    });
    s += feather(...under(0), 222, 1, 29) + feather(...under(1), 270, 5, 33) + feather(...under(2), 290, 9, 34, true);
    { const [x, y] = under(3); s += k.dotted(k.smooth([[x, y], [x + 4, y + 60], [x + 14, y + 130], [x + 30, y + 196]]), 12, 2.3); }

    // ---------- the bones of levers ----------
    s += bone(SH, EL, 25, 19) + bone(EL, WR, 19, 16) + bone(WR, TIP, 16, 7);
    s += joint(EL[0], EL[1], 27) + joint(WR[0], WR[1], 23) + E(TIP[0], TIP[1], 10, 10, WT.bold) + rivet(TIP[0], TIP[1], 4);
    // shoulder gear, meshing pinion and the long pushrod
    s += gear(276, 562, 40, 14, WT.edge) + '<g transform="rotate(25.4 329.5 603)">' + gear(329.5, 603, 20, 7, WT.bold) + '</g>';
    // the crank that sets it all going
    s += L([[329.5, 603], [362, 616], [362, 634]], WT.edge, hard) + S([[355, 632], [369, 632], [372, 640], [369, 662], [362, 666], [355, 662], [352, 640]], WT.bold) + [644, 651, 658].map(y => L([[355, y], [369, y]], WT.small)).join("") + rivet(329.5, 603, 4) + rivet(362, 617, 4);

    // ---------- a passenger on the elbow ----------
    {
      const x = 440, y = 312;
      s += L([[x - 6, y + 12], [x - 8, y + 25]], WT.part) + L([[x + 6, y + 12], [x + 8, y + 25]], WT.part) + L([[x - 14, y + 26], [x - 3, y + 25]], WT.small) + L([[x + 3, y + 25], [x + 15, y + 26]], WT.small);
      s += S([[x - 16, y - 4], [x, y - 13], [x + 15, y - 4], [x + 33, y - 14], [x + 30, y - 4], [x + 38, y - 1], [x + 19, y + 10], [x + 2, y + 15], [x - 13, y + 8]], WT.bold);
      s += E(x - 14, y - 14, 12, 12, WT.bold) + L([[x - 22, y - 16], [x - 17, y - 19], [x - 13, y - 16]], WT.part) + S([[x - 25, y - 15], [x - 39, y - 14], [x - 24, y - 8]], WT.part, hard) + L([[x - 24, y - 9], [x - 36, y - 4]], WT.part);
      s += L([[x - 3, y - 2], [x + 11, y], [x + 24, y - 6]], WT.part) + L([[x + 1, y + 4], [x + 13, y + 5]], WT.fine);
    }

    // ---------- the helper brings the next feather ----------
    {
      const x = 444, y = 934;
      s += feather(x + 36, y + 14, 150, 146, 24);
      s += L(k.smooth([[x - 12, y + 40], [x - 34, y + 48], [x - 46, y + 36], [x - 40, y + 24]]), WT.part);
      s += S(k.ribbon([[x - 6, y + 34], [x - 12, y + 48], [x - 16, y + 54]], [9, 7, 5]), WT.bold) + S(k.ribbon([[x + 10, y + 34], [x + 16, y + 48], [x + 24, y + 54]], [9, 7, 5]), WT.bold);
      s += S([[x - 18, y + 14], [x - 12, y - 2], [x + 2, y - 6], [x + 16, y], [x + 20, y + 20], [x + 14, y + 38], [x - 4, y + 42], [x - 16, y + 34]], WT.bold);
      s += L([[x - 8, y + 4], [x - 6, y + 20], [x + 10, y + 20], [x + 12, y + 4]], WT.part) + rivet(x - 8, y + 4) + rivet(x + 12, y + 4);
      s += E(x - 18, y - 32, 13, 13, WT.bold) + E(x - 18, y - 32, 7, 7, WT.fine) + E(x + 14, y - 36, 13, 13, WT.bold) + E(x + 14, y - 36, 7, 7, WT.fine);
      s += E(x, y - 18, 20, 18, WT.bold) + k.dot(x - 3, y - 24, 2.8, INK) + k.dot(x + 11, y - 24, 2.8, INK) + E(x + 6, y - 14, 4, 3, WT.part);
      s += L([[x, y - 8], [x + 6, y - 5], [x + 12, y - 8]], WT.small);
      s += L([[x + 10, y - 13], [x + 30, y - 16]], WT.fine) + L([[x - 4, y - 13], [x - 26, y - 14]], WT.fine) + L([[x - 4, y - 10], [x - 25, y - 6]], WT.fine);
      s += S(k.ribbon([[x + 12, y + 8], [x + 26, y + 16], [x + 36, y + 12]], [6, 5, 4]), WT.part) + E(x + 37, y + 12, 6, 6, WT.part) + S(k.ribbon([[x - 10, y + 8], [x + 8, y + 24], [x + 28, y + 20]], [6, 5, 4]), WT.part) + E(x + 29, y + 20, 6, 6, WT.part);
    }

    // ---------- a basket of spares and tools ----------
    s += feather(726, 958, 100, 162, 17) + feather(748, 960, 116, 184, 18) + feather(766, 962, 92, 207, 16);
    s += S([[692, 948], [792, 948], [780, 990], [704, 990]], WT.edge, hard);
    for (let y = 958; y < 990; y += 11) { const t = (y - 948) / 42; s += L([[692 + 12 * t, y], [792 - 12 * t, y]], WT.fine, hard); }
    for (let x = 708; x < 786; x += 14) s += L([[x, 948], [x, 990]], WT.part, hard);
    s += S([[688, 942], [796, 942], [794, 952], [690, 952]], WT.bold, hard);
    // a spanner and two loose cogs
    s += S([[580, 980], [616, 980], [616, 988], [580, 988]], WT.part, hard);
    for (const [x, d] of [[574, -1], [622, 1]]) s += S([[x - d * 8, 978], [x - d * 3, 973], [x + d * 4, 973], [x + d * 10, 977], [x + d * 2, 980], [x + d * 2, 988], [x + d * 10, 991], [x + d * 4, 995], [x - d * 3, 995], [x - d * 8, 990]], WT.part, hard);
    s += gear(652, 978, 11, 8) + gear(322, 980, 9, 8);
    return s;
  }
};
