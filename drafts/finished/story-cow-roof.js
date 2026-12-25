// Why Is the Cow on the Roof? Picture 4 is drawn; the cow leads through pictures 1 and 3; the child tells how.
module.exports = {
  rc: { cat: "K", type: 91, level: 2, title: "Why Is the Cow on the Roof?", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const W = k.WT; let s = "";
    const S = (p, w = W.part, o = {}) => k.solid(p, Object.assign({ w }, o));
    const L = (p, w = W.small, o = {}) => k.line(p, Object.assign({ w }, o));
    const H = { soft: false };
    const E = (x, y, rx, ry, w = W.part, o = {}) => S(k.earc(x, y, rx, ry, 0, 360, 30), w, o);
    // a movable pen: the hero is drawn once and used large and small
    const pen = (x, y, z = 1, a = 0) => { const c = Math.cos(k.deg(a)), n = Math.sin(k.deg(a)), T = p => p.map(([u, v]) => [x + (u * c - v * n) * z, y + (u * n + v * c) * z]), at = (u, v) => T([[u, v]])[0];
      return { S: (p, w = W.part, o) => S(T(p), w, o), L: (p, w = W.small, o) => L(T(p), w, o),
        E: (u, v, rx, ry, w = W.part) => S(T(k.earc(0, 0, rx, ry, 0, 360, 30).map(([p, q]) => [p + u, q + v])), w),
        R: (p, wid, w = W.part) => S(T(k.ribbon(p, wid)), w),
        D: (u, v, r) => k.dot(...at(u, v), r * z, k.INK) }; };
    const eye = (x, y, r) => E(x, y, r, r * 1.1, W.small) + k.dot(x - r * 0.15, y + r * 0.2, r * 0.5, k.INK);
    const tuft = (x, y, c) => L([[x, y], [x - 4, y - 11]], W.fine, { c }) + L([[x + 5, y], [x + 6, y - 15]], W.fine, { c }) + L([[x + 10, y], [x + 15, y - 9]], W.fine, { c });
    const leaf = (x, y, a, z = 1) => { const p = pen(x, y, z, a); return p.S([[0, 0], [6, -6], [14, -7], [23, 0], [14, 7], [6, 6]], W.small) + p.L([[0, 0], [16, 0]], W.fine); };
    const panels = () => [50, 305, 560].forEach((x, i) => {
      s += k.rect(x, 195, 240, 250, { w: W.bold, soft: false }) + scene(x);
      s += S(k.circ(x + 30, 224, 19, 36), W.bold) + k.text(x + 30, 233, String(i + 1), { size: 27, anchor: "middle", font: "gear", weight: 700 });
    });
    const frame = () => k.rect(50, 462, 750, 556, { w: W.bold, soft: false });
    const four = () => S(k.circ(84, 496, 23, 40), W.bold) + k.text(84, 508, "4", { size: 33, anchor: "middle", font: "gear", weight: 700 });
    const faint = { c: k.PREV };

    // the cow: (0,0) is the middle of her body
    const cow = (x, y, z, a, mood) => { const p = pen(x, y, z, a); let o = "";
      const leg = (pts) => p.R(pts, [15, 11, 9], W.part) + p.S([[pts[2][0] - 11, pts[2][1] - 4], [pts[2][0] + 10, pts[2][1] - 4], [pts[2][0] + 12, pts[2][1] + 13], [pts[2][0] - 13, pts[2][1] + 13]], W.part, H);
      o += p.R([[78, -20], [108, 0], [104, 46]], [5, 4, 3]) + p.S([[98, 42], [110, 44], [116, 68], [106, 62], [102, 74], [96, 58]], W.small);
      const air = mood === "fly";
      o += leg(air ? [[-40, 20], [-68, 36], [-92, 40]] : [[-44, 20], [-48, 52], [-46, 80]]) + leg(air ? [[50, 20], [78, 36], [100, 38]] : [[52, 20], [56, 52], [54, 80]]);
      o += p.S([[-70, -34], [-20, -46], [40, -44], [80, -30], [88, 6], [72, 38], [20, 46], [-40, 44], [-74, 22]], W.edge);
      o += p.S([[0, -44], [30, -42], [40, -22], [22, -10], [2, -20]], W.small) + p.S([[52, 4], [74, 0], [82, 16], [66, 30], [48, 22]], W.small) + p.S([[-46, 18], [-24, 12], [-18, 30], [-40, 38]], W.small);
      o += p.S([[0, 42], [6, 58], [14, 60], [18, 50], [26, 62], [34, 56], [36, 42]], W.part);
      o += leg(air ? [[-52, 30], [-74, 58], [-98, 70]] : [[-18, 30], [-16, 56], [-20, 80]]) + leg(air ? [[30, 30], [56, 56], [80, 66]] : [[24, 30], [28, 56], [24, 80]]);
      // head
      o += p.S([[-96, -68], [-108, -86], [-104, -96], [-94, -84], [-86, -72]], W.part) + p.S([[-56, -68], [-44, -86], [-48, -96], [-58, -84], [-68, -72]], W.part);
      o += p.S([[-104, -56], [-130, -66], [-124, -48], [-102, -44]], W.part) + p.S([[-48, -56], [-22, -66], [-28, -48], [-50, -44]], W.part);
      o += p.S([[-104, -52], [-96, -72], [-76, -78], [-56, -72], [-48, -52], [-54, -20], [-62, -4], [-90, -4], [-98, -20]], W.edge);
      o += p.E(-76, -10, 27, 18, W.bold) + p.E(-86, -12, 4, 5, W.small) + p.E(-66, -12, 4, 5, W.small);
      o += p.E(-88, -46, 8, 9, W.small) + p.E(-64, -46, 8, 9, W.small) + p.D(-87, -44, 4) + p.D(-65, -44, 4);
      o += air ? p.E(-76, 2, 7, 6, W.small) : p.L([[-86, 0], [-76, 4], [-66, 0]]);
      o += p.L([[-97, -59], [-89, -62]]) + p.L([[-63, -62], [-55, -59]]) + p.L([[-84, -74], [-80, -66], [-74, -74], [-68, -68]]);
      return o; };
    const scene = x => L([[x + 2, 414], [x + 80, 409], [x + 160, 416], [x + 238, 411]], W.part, faint)
      + L([[x + 160, 411], [x + 160, 372], [x + 190, 346], [x + 222, 372], [x + 222, 412]], W.part, Object.assign({ soft: false }, faint)) + L([[x + 153, 377], [x + 190, 346], [x + 229, 377]], W.part, Object.assign({ soft: false }, faint)) + L([[x + 181, 412], [x + 181, 388], [x + 199, 388], [x + 199, 412]], W.part, Object.assign({ soft: false }, faint)) + tuft(x + 30, 412, k.PREV) + tuft(x + 120, 413, k.PREV);
    panels();
    s += cow(116, 364, 0.5, 0) + L([[176, 408], [170, 394], [178, 398], [180, 386], [184, 398]], W.small, H);
    s += cow(652, 318, 0.5, 16, "fly") + L([[612, 402], [604, 384]]) + L([[640, 404], [640, 378]]) + L([[668, 406], [676, 390]]);

    s += frame() + four();
    s += L([[52, 958], [200, 952], [420, 960], [600, 954], [798, 958]], W.bold);
    // the cottage
    s += S([[560, 676], [556, 616], [590, 614], [592, 660]], W.bold, H) + L([[552, 616], [594, 614]], W.bold);
    for (const [x, y, r] of [[576, 592, 9], [590, 570, 12], [578, 544, 15]]) s += S(k.circ(x, y, r, 30), W.small);
    s += S([[288, 790], [640, 790], [640, 957], [288, 956]], W.edge, H);
    s += S([[258, 798], [340, 662], [590, 658], [674, 798]], W.edge, H);
    for (let r = 0; r < 4; r++) { const y = 686 + r * 30, x0 = 326 - r * 17, x1 = 606 + r * 17; const p = []; for (let i = 0; i <= 80; i++) { const x = x0 + (x1 - x0) * i / 80; p.push([x, y + 9 * Math.abs(Math.sin((x - x0) / 30 * Math.PI))]); } s += L(p, W.fine, H); }
    s += S([[420, 956], [420, 866], [446, 846], [478, 866], [478, 956]], W.bold) + k.dot(466, 908, 4, k.INK) + L([[436, 860], [436, 956]], W.fine) + L([[456, 852], [456, 956]], W.fine);
    for (const x of [320, 540]) s += S([[x, 826], [x + 62, 826], [x + 62, 884], [x, 884]], W.bold, H) + L([[x + 31, 826], [x + 31, 884]], W.small) + L([[x, 855], [x + 62, 855]], W.small) + S([[x - 5, 884], [x + 67, 884], [x + 64, 894], [x - 2, 894]], W.part, H);
    s += cow(462, 620, 1.12, -6);
    // a surprised hen at the window
    s += S([[552, 884], [548, 862], [558, 852], [560, 840], [574, 838], [580, 850], [590, 862], [598, 854], [596, 876], [584, 884]], W.part) + k.dot(566, 849, 2.6, k.INK) + S([[558, 850], [548, 854], [558, 858]], W.small, H) + L([[566, 838], [568, 831], [573, 838]], W.small);
    // clue: a seesaw with a great big rock
    s += S([[110, 956], [146, 904], [182, 956]], W.bold, H) + S([[62, 944], [68, 932], [238, 870], [242, 884]], W.bold, H);
    s += S([[186, 884], [182, 854], [198, 832], [228, 828], [250, 844], [248, 870], [220, 878]], W.edge) + L([[200, 842], [216, 838]], W.fine) + L([[226, 862], [240, 856]], W.fine) + S(k.gearPts(146, 934, 13, 8), W.small, H) + k.dot(146, 934, 3, k.INK);
    // clue: balloons tied to a post
    
    [[700, 560, 26], [750, 590, 30], [716, 640, 24]].forEach(([x, y, r]) => { s += L([[x, y + r], [x + (731 - x) * 0.3 - 10, y + 100], [730, 894]], W.fine) + E(x, y, r, r * 1.18, W.bold) + S([[x - 4, y + r * 1.18 - 1], [x + 4, y + r * 1.18 - 1], [x + 6, y + r * 1.18 + 7], [x - 6, y + r * 1.18 + 7]], W.small, H) + L(k.earc(x, y, r * 0.62, r * 0.75, 190, 250), W.fine); });
    // clue: a haystack and a leaning ladder
    s += S([[668, 958], [676, 920], [700, 894], [726, 884], [752, 896], [778, 926], [790, 958]], W.edge);
    for (const [x, y] of [[690, 940], [712, 912], [730, 934], [752, 918], [764, 944], [718, 896]]) s += L([[x, y], [x + 8, y - 14]], W.fine) + L([[x + 6, y + 2], [x + 2, y - 12]], W.fine);
    for (const dx of [0, 36]) s += S(k.ribbon([[232 + dx, 956], [286 + dx, 764]], [4, 4]), W.part);
    for (let t = 0.12; t < 0.95; t += 0.16) s += S(k.ribbon([[232 + 54 * t, 956 - 192 * t], [268 + 54 * t, 956 - 192 * t]], [3.5, 3.5]), W.small);
    for (const [x, y] of [[80, 996], [230, 990], [360, 1000], [520, 992], [650, 998], [760, 1002]]) s += tuft(x, y);
    s += E(300, 988, 10, 6, W.fine) + E(590, 996, 8, 5, W.fine) + leaf(160, 790, 30) + leaf(206, 720, 200);
    return s;
  }
};
