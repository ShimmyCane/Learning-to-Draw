// Fans of War (finished draft). A little mouse general opens a war fan in four steps, with more trouble each time.
// The fifth fan is enormous and blank, twenty ribs across: the child paints the battle on it.
module.exports = {
  rc: { cat: "K", type: 90, level: 2, title: "Fans of War", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const { WT, INK, PREV, GUIDE } = k;
    let s = "";
    const S = (p, w = WT.part, o = {}) => k.solid(p, Object.assign({ w }, o));
    const L = (p, w = WT.part, o = {}) => k.line(p, Object.assign({ w }, o));
    const F = (p, o = {}) => L(p, WT.fine, o);
    const hard = { soft: false };
    const circle = (x, y, r, w = WT.fine) => S(k.circ(x, y, r, 28), w);
    const pol = (cx, cy, r, a) => [cx + r * Math.cos(k.deg(a)), cy + r * Math.sin(k.deg(a))];
    const num = (x, y, n) => k.text(x, y, String(n), { size: 30, anchor: "middle", font: "gear", weight: 700 });

    // ---------- a small war fan: pivot, radius, opening in degrees, lean ----------
    const fan = (cx, cy, R, spread, lean = 0) => {
      if (!spread) {                                   // shut: tapering sticks, the folded paper showing at the top
        const u = -90 + lean, q = (r, off) => { const p = pol(cx, cy, r, u), n = pol(0, 0, off, u + 90); return [p[0] + n[0], p[1] + n[1]]; };
        let o = S([q(R * 0.55, -9), q(R, -15), q(R + 8, -9), q(R + 2, -4.5), q(R + 9, 0), q(R + 2, 4.5), q(R + 8, 9), q(R, 15), q(R * 0.55, 9)], WT.edge, hard);
        for (const d of [-1, 0, 1]) o += F([q(R * 0.57, d * 3.5), q(R + 3, d * 6.5)], hard);
        o += S([q(-14, -5), q(R * 0.56, -10), q(R * 0.56, 10), q(-14, 5)], WT.bold, hard) + F([q(0, -1.5), q(R * 0.54, -3.5)], hard) + F([q(0, 1.5), q(R * 0.54, 3.5)], hard);
        return o + circle(cx, cy, 5, WT.part);
      }
      const a0 = -90 + lean - spread / 2, a1 = -90 + lean + spread / 2, n = Math.max(4, Math.round(spread / 11));
      const outer = [];
      for (let i = 0; i <= n * 2; i++) outer.push(pol(cx, cy, i % 2 ? R - 5 : R, a0 + (a1 - a0) * i / (n * 2)));
      let o = "";
      for (let i = 0; i <= n; i++) o += S([pol(cx, cy, 6, a0 + (a1 - a0) * i / n - 90), pol(cx, cy, R * 0.48, a0 + (a1 - a0) * i / n - 1.6), pol(cx, cy, R * 0.48, a0 + (a1 - a0) * i / n + 1.6), pol(cx, cy, 6, a0 + (a1 - a0) * i / n + 90)], WT.small, hard);
      o += S([...outer, ...k.earc(cx, cy, R * 0.46, R * 0.46, a1, a0, 20)], WT.edge, hard);
      for (let i = 1; i < n; i++) { const a = a0 + (a1 - a0) * i / n; o += F([pol(cx, cy, R * 0.46, a), pol(cx, cy, R, a)], hard); }
      for (const [a, b] of [[a0, 1], [a1, -1]]) o += S([pol(cx, cy, 8, a + b * 90), pol(cx, cy, R + 3, a), pol(cx, cy, R + 3, a + b * 4), pol(cx, cy, 8, a - b * 90)], WT.part, hard);
      // a painted disc in the middle of each leaf, bigger as the fan opens
      o += circle(...pol(cx, cy, R * 0.73, -90 + lean), Math.min(13, 4 + spread / 14), WT.part);
      return o + circle(cx, cy, 6, WT.part) + k.dot(cx, cy, 2, INK);
    };

    // ---------- the mouse ----------
    const paw = (x, y, a = 0) => {                          // a little fist: round palm, three curled fingers
      let o = circle(x, y, 9, WT.part);
      for (const d of [-5, 0, 5]) o += S(k.earc(x + 6, y + d, 5, 3, 0, 360), WT.small);
      return o;
    };
    const arm = a => S(k.ribbon(a, [9, 6.5, 5]), WT.bold);
    const foot = (x, y, d) => S([[x - 8 * d, y - 8], [x + 4 * d, y - 8], [x + 19 * d, y - 3], [x + 20 * d, y + 2], [x + 6 * d, y + 3], [x - 9 * d, y + 2]], WT.part) + F([[x + 12 * d, y - 2], [x + 14 * d, y + 2]], hard);
    const mouse = o => {
      const [hx, hy] = o.head, hip = o.hip, t = o.tilt || 0;
      const R = (x, y) => { const c = Math.cos(k.deg(t)), q = Math.sin(k.deg(t)); return [hx + x * c - y * q, hy + x * q + y * c]; };
      const P = a => a.map(p => R(p[0], p[1]));
      let m = "";
      // tail, far arm, legs in baggy trousers
      m += S(k.ribbon([[hip[0] - 8, hip[1] - 4], ...o.tail], [6, 4.5, 3, 1.5]), WT.part);
      if (o.far) m += arm(o.far) + circle(o.far[2][0], o.far[2][1], 8, WT.part);
      for (const leg of o.legs) {
        m += foot(leg[2][0], leg[2][1] + 4, leg[3]);
        m += S(k.ribbon(leg.slice(0, 3), [11, 13, 7]), WT.bold);
        m += F([leg[0], [(leg[1][0] + leg[2][0]) / 2, (leg[1][1] + leg[2][1]) / 2]]);
        m += L([[leg[2][0] - 8, leg[2][1] - 3], [leg[2][0] + 8, leg[2][1] - 3]], WT.part, hard);
      }
      // tunic with a skirt of plates and a belt
      const sh = R(-6, 26), wx = hip[0], wy = hip[1] - 10;
      m += S([[sh[0] - 14, sh[1]], [sh[0], sh[1] - 8], [sh[0] + 18, sh[1]], [wx + 16, wy], [wx + 22, hip[1] + 9], [wx, hip[1] + 6], [wx - 22, hip[1] + 9], [wx - 16, wy]], WT.edge);
      for (const d of [-8, 8]) m += F([[wx + d * 0.8, wy + 6], [wx + d * 1.3, hip[1] + 7]], hard);
      m += S([[wx - 18, wy - 4], [wx + 18, wy - 4], [wx + 18, wy + 5], [wx - 18, wy + 5]], WT.part, hard) + circle(wx + 4, wy + 1, 5, WT.small);
      // ears, head, headband
      for (const [x, y, r] of [[2, -29, 14], [-21, -23, 16]]) m += circle(...R(x, y), r, WT.bold) + circle(...R(x + 1, y + 1), r * 0.58, WT.fine);
      m += S(P([[-25, 2], [-22, -15], [-8, -25], [9, -23], [22, -13], [38, -2], [44, 5], [38, 11], [22, 14], [8, 22], [-10, 23], [-21, 15]]), WT.edge);
      m += S(P([[-23, -12], [-8, -18], [10, -18], [21, -13], [19, -7], [6, -11], [-10, -11], [-24, -5]]), WT.part);
      m += S(P([[-23, -11], [-38, -17], [-44, -9], [-32, -8], [-24, -5]]), WT.small) + S(P([[-23, -7], [-36, 1], [-37, 9], [-29, 2], [-22, -2]]), WT.small);
      m += circle(...R(-4, -14), 4, WT.small);
      m += circle(...R(42, 4), 4.5, WT.bold) + k.dot(...R(43, 4), 2, INK);
      for (const [a, b] of [[[28, 7], [50, 14]], [[27, 10], [42, 22]], [[28, 4], [52, 3]]]) m += F(P([a, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 - 1], b]));
      const eye = (x, y) => circle(...R(x, y), 5.5, WT.small) + k.dot(...R(x + 1.5, y), 3, INK);
      if (o.face === "smug") m += L(P([[2, -1], [8, -5], [15, -1]]), WT.bold) + L(P([[18, 11], [26, 13], [32, 9]]), WT.part) + F(P([[1, -8], [15, -9]]));
      if (o.face === "peek") m += eye(9, -1) + L(P([[1, -9], [14, -10]]), WT.part) + L(P([[22, 13], [27, 11], [31, 12]]), WT.part) + L(P([[23, 13], [27, 17], [31, 12]]), WT.part);
      if (o.face === "strain") m += L(P([[1, -4], [12, 0], [2, 4]]), WT.bold, hard) + S(P([[17, 10], [34, 8], [32, 15], [20, 16]]), WT.part, hard) + F(P([[18, 13], [33, 12]]), hard) + F(P([[23, 10], [24, 15]]), hard) + F(P([[29, 9], [29, 15]]), hard) + F(P([[0, 9], [7, 11]]));
      if (o.face === "yell") m += eye(8, -2) + eye(19, -5) + S(P([[16, 10], [31, 9], [29, 18], [22, 22], [17, 18]]), WT.part) + F(P([[20, 18], [25, 17], [28, 19]]));
      // the near arm from the shoulder to the fan, with a round shoulder plate
      m += arm(o.near);
      const [nx, ny] = o.near[0];
      m += S([[nx - 11, ny + 4], [nx - 9, ny - 8], [nx + 3, ny - 11], [nx + 13, ny - 3], [nx + 13, ny + 8], [nx + 1, ny + 6]], WT.part) + F([[nx - 8, ny - 1], [nx + 1, ny - 4], [nx + 11, ny + 1]]);
      return m;
    };

    // the floor the mouse marches along, with four stone numbers
    const FL = 488;
    s += L([[50, FL + 2], [800, FL + 2]], WT.bold, hard) + [60, 140, 196, 310, 344, 476, 524, 580, 680, 750].map((x, i) => F(k.earc(x + 8, FL + 10 + (i % 3) * 3, 7, 3, 0, 360))).join("");
    // far clouds over the battlefield
    const cloud = (x, y, w) => L([...k.earc(x, y, w * 0.2, 10, 180, 290), ...k.earc(x + w * 0.3, y - 8, w * 0.2, 14, 210, 330), ...k.earc(x + w * 0.62, y, w * 0.18, 11, 250, 360)], WT.fine, { c: PREV }) +
      L([[x - w * 0.2, y], [x + w * 0.8, y]], WT.fine, { c: PREV, soft: false }) + L(k.earc(x + w * 0.3, y - 8, 7, 6, 0, 300), WT.fine, { c: PREV });
    s += cloud(88, 232, 100) + cloud(372, 222, 120) + cloud(640, 218, 90);

    // each mouse: head at x, the rest hangs from it
    const HY = 390, G = (x, a) => a.map(p => [x + p[0], HY + p[1]]);
    const runner = (x, o) => mouse({ head: [x, HY], hip: G(x, [o.hip])[0], face: o.face, tilt: o.tilt, tail: G(x, o.tail), far: G(x, o.far), farDir: o.farDir,
      legs: o.legs.map(l => [...G(x, l.slice(0, 3)), l[3]]), near: G(x, o.near) });

    // 1: shut, held up like a sword, the other fist on the hip
    s += fan(166, 388, 112, 0, 12);
    s += L([[166, 390], [156, 410], [160, 424]], WT.small) + S([[154, 424], [166, 424], [170, 446], [160, 440], [150, 446]], WT.part);
    s += runner(96, { hip: [-6, 60], face: "smug", tilt: -8, tail: [[-30, 80], [-41, 86], [-41, 72]], far: [[-4, 30], [-36, 40], [-18, 56]],
      legs: [[[-14, 58], [-22, 72], [-24, 86], -1], [[2, 58], [12, 72], [14, 86], 1]], near: [[-4, 34], [34, 46], [68, -8]] });
    s += paw(166, 388, -20);
    s += F([[196, 280], [208, 272]], hard) + F([[199, 296], [214, 293]], hard) + F([[187, 266], [192, 253]], hard);
    // 2: a little open
    s += fan(328, 388, 128, 46, 8);
    s += runner(258, { hip: [-6, 60], face: "peek", tilt: 4, tail: [[-36, 82], [-54, 70], [-50, 46]], far: [[-4, 30], [-36, 46], [-42, 22]],
      legs: [[[-14, 58], [-22, 72], [-24, 86], -1], [[4, 58], [18, 70], [20, 86], 1]], near: [[-4, 34], [34, 48], [68, -8]] });
    s += paw(328, 388, -30);
    // 3: half open, and heavy: both paws
    s += fan(492, 390, 120, 94, 14);
    s += runner(422, { hip: [-4, 62], face: "strain", tilt: -16, tail: [[-36, 84], [-60, 82], [-60, 56]], far: [[6, 32], [44, 56], [72, 10]],
      legs: [[[-10, 60], [-30, 70], [-38, 86], -1], [[8, 60], [36, 66], [38, 86], 1]], near: [[-4, 34], [28, 52], [68, -2]] });
    s += paw(492, 390, -40);
    for (const [x, y] of [[370, 366], [368, 390], [462, 400]]) s += S([[x, y - 8], [x + 4, y + 1], [x, y + 4], [x - 4, y + 1]], WT.small);
    // 4: wide open, and away he goes
    s += fan(696, 366, 104, 142, 5);
    s += runner(632, { hip: [-22, 52], face: "yell", tilt: -12, tail: [[-48, 36], [-66, 30], [-76, 12]], far: [[-8, 32], [-44, 24], [-54, -2]],
      legs: [[[-28, 54], [-42, 72], [-62, 66], -1], [[-12, 54], [10, 68], [6, 86], 1]], near: [[-6, 34], [34, 44], [64, -30]] });
    s += paw(696, 366, -50);
    for (const [x, y, w] of [[540, 434, 30], [532, 452, 38]]) s += L([[x, y], [x + w * 0.5, y - 3], [x + w, y]], WT.small);
    for (const [x, y, r] of [[556, 478, 8], [538, 481, 5]]) s += L(k.earc(x, y, r, r, 160, 380, 16), WT.small);
    for (const [x, n] of [[96, 1], [256, 2], [430, 3], [628, 4]]) s += circle(x, FL + 26, 18, WT.bold) + num(x, FL + 36, n);

    // ---------- 5: the great fan, blank ----------
    const cx = 425, cy = 948, R = 380, r0 = 178, a0 = 196, a1 = 344, N = 19;
    const ang = i => a0 + (a1 - a0) * i / N;
    // twenty sticks
    for (let i = 0; i <= N; i++) {
      const a = ang(i);
      s += S([pol(cx, cy, 14, a - 70), pol(cx, cy, 70, a - 2.6), pol(cx, cy, r0 + 6, a - 1.3), pol(cx, cy, r0 + 6, a + 1.3), pol(cx, cy, 70, a + 2.6), pol(cx, cy, 14, a + 70)], WT.part, hard);
    }
    // the paper leaf with its pleated edge
    const top = [];
    for (let i = 0; i <= N * 2; i++) top.push(pol(cx, cy, i % 2 ? R - 7 : R, a0 + (a1 - a0) * i / (N * 2)));
    s += S([...top, ...k.earc(cx, cy, r0, r0, a1, a0, 48)], WT.edge, hard);
    for (let i = 1; i < N; i++) s += F([pol(cx, cy, r0 + 12, ang(i)), pol(cx, cy, R - 16, ang(i))], { c: GUIDE, soft: false });
    s += L(k.earc(cx, cy, r0 + 11, r0 + 11, a0 + 1.5, a1 - 1.5, 40), WT.small) + L(k.earc(cx, cy, R - 15, R - 15, a0 + 0.8, a1 - 0.8, 60), WT.small);
    // the two outer guards, carved, with little gears
    for (const [a, d] of [[a0, 1], [a1, -1]]) {
      s += S([pol(cx, cy, 16, a + d * 75), pol(cx, cy, 90, a + d * 4.6), pol(cx, cy, R - 4, a + d * 1.9), pol(cx, cy, R + 8, a + d * 0.6), pol(cx, cy, R + 4, a - d * 0.9), pol(cx, cy, 90, a - d * 3), pol(cx, cy, 16, a - d * 75)], WT.edge, hard);
      for (const r of [130, 250, 340]) { const p = pol(cx, cy, r, a + d * 0.9); s += S(k.gearPts(p[0], p[1], r / 40 + 3, 8), WT.small, hard) + k.dot(p[0], p[1], 1.8, INK); }
      for (let r = 160; r <= 220; r += 12) s += F([pol(cx, cy, r, a - d * 0.8), pol(cx, cy, r + 8, a + d * 2)], hard);
    }
    // a start: half a rising sun with its rays, and one curling wave; dots for the other half and the next wave
    s += L(k.earc(cx, cy - 290, 40, 40, -90, 90, 24), WT.part) + k.dotted(k.earc(cx, cy - 290, 40, 40, 90, 270, 30), 11, 1.8);
    for (const a of [-50, -20, 10, 40]) s += L([pol(cx, cy - 290, 50, a), pol(cx, cy - 290, 68, a)], WT.part, hard);
    // the wave: a tall back, a curling crest with foam claws, a hollow underneath
    const crest = [[182, 800], [206, 776], [220, 748], [246, 728], [276, 724], [298, 736], [306, 756], [300, 770], [294, 757], [281, 748], [265, 750], [256, 762], [258, 778], [272, 790], [296, 796], [326, 794]];
    s += L(crest, WT.bold);
    s += L([[200, 800], [226, 772], [238, 752], [256, 740], [278, 737]], WT.small) + L([[222, 800], [240, 780], [246, 762]], WT.small) + L([[246, 800], [262, 796], [286, 804], [320, 803]], WT.small);
    for (const [x, y, a] of [[238, 733, -125], [261, 724, -95], [286, 728, -58], [303, 745, -15]]) {
      s += L([pol(x, y, 1, a), pol(x, y, 11, a - 6), pol(x, y, 14, a + 24), pol(x, y, 9, a + 36)], WT.part);
      s += circle(...pol(x, y, 22, a + 8), 2.8, WT.small);
    }
    s += k.dotted(k.smooth(crest.slice(0, 13).map(([x, y]) => [x + 362, y - 6]), 8), 10, 1.7);
    // a stand, and the rivet is a gear
    s += S([[388, 990], [462, 990], [478, 1020], [372, 1020]], WT.edge, hard) + F([[384, 1004], [466, 1004]], hard);
    s += S([[399, 960], [412, 955], [416, 990], [392, 990]], WT.part, hard) + S([[438, 955], [451, 960], [458, 990], [434, 990]], WT.part, hard);
    s += S(k.gearPts(cx, cy, 21, 12), WT.bold, hard) + circle(cx, cy, 13, WT.small) + circle(cx, cy, 4, WT.part);
    s += circle(82, 632, 22, WT.bold) + num(82, 643, 5);

    // ---------- the tassel, and someone who likes tassels ----------
    s += L([[440, 965], [468, 996], [510, 1002], [540, 978], [566, 966]], WT.part);
    s += circle(468, 996, 7, WT.part) + F([[463, 992], [473, 1000]], hard);
    s += S([[560, 958], [574, 958], [578, 970], [590, 1000], [578, 994], [574, 1006], [566, 994], [556, 1004], [556, 992], [546, 996], [556, 968]], WT.part);
    for (const x of [558, 566, 574]) s += F([[566, 972], [x, 992]], hard);
    s += L([[556, 970], [578, 970]], WT.part, hard);
    // the cat: crouched, tail up, one paw out
    s += S(k.ribbon([[742, 986], [774, 978], [786, 950], [778, 924], [760, 918]], [11, 10, 9, 6.5, 1]), WT.bold);
    s += S([[640, 966], [668, 946], [710, 938], [746, 952], [762, 982], [756, 1010], [720, 1018], [660, 1018], [638, 1000]], WT.edge);
    s += L([[720, 1016], [712, 990], [722, 968], [744, 966]], WT.part) + S([[712, 1018], [712, 1008], [726, 1004], [744, 1008], [746, 1018]], WT.part);
    s += S([[646, 996], [622, 994], [596, 986], [584, 990], [586, 1002], [600, 1004], [626, 1012], [652, 1012]], WT.bold) + F([[590, 990], [595, 996]], hard) + F([[587, 997], [594, 1001]], hard);
    for (const [x, y] of [[680, 946], [696, 942], [712, 942]]) s += F([[x, y], [x + 4, y + 10], [x + 2, y + 18]]);
    s += S([[610, 946], [612, 916], [630, 932], [648, 929], [668, 912], [668, 944], [672, 962], [664, 978], [642, 986], [618, 980], [606, 964]], WT.edge);
    s += F([[616, 924], [618, 938], [626, 934]]) + F([[662, 920], [660, 938], [650, 933]]);
    for (const x of [624, 650]) s += S([[x - 8, 954], [x, 948], [x + 8, 954], [x, 959]], WT.small) + k.dot(x - 2, 954, 3.6, INK);
    s += S([[633, 965], [641, 965], [637, 969]], WT.small) + F([[637, 969], [633, 974], [628, 972]]) + F([[637, 969], [641, 974], [646, 972]]);
    for (const [a, b] of [[[624, 967], [592, 962]], [[624, 972], [596, 976]], [[650, 967], [684, 960]], [[650, 972], [680, 978]]]) s += F([a, b], hard);
    s += F([[632, 934], [634, 944]]) + F([[639, 932], [639, 944]]) + F([[646, 934], [644, 944]]);

    // ---------- brush, ink and water, ready ----------
    const stick = (x1, y1, x2, y2) => {                     // a brush from handle end to bristle tip
      const d = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / d, uy = (y2 - y1) / d, p = (t, o) => [x1 + ux * t - uy * o, y1 + uy * t + ux * o];
      return S([p(0, -4), p(d - 34, -4), p(d - 34, 4), p(0, 4)], WT.part, hard) + S([p(d - 34, -6), p(d - 24, -6), p(d - 24, 6), p(d - 34, 6)], WT.part, hard) +
        S([p(d - 24, -5), p(d - 14, -8), p(d, 0), p(d - 14, 8), p(d - 24, 5)], WT.part) + F([p(d - 22, 0), p(d - 4, 0)], hard);
    };
    s += S(k.earc(103, 974, 25, 7, 0, 360), WT.part);
    s += stick(70, 918, 100, 984) + stick(134, 912, 110, 984);
    s += S([[78, 974], [86, 979], [103, 981], [120, 979], [128, 974], [136, 1018], [70, 1018]], WT.edge, hard);
    s += F([[75, 996], [131, 996]], hard) + S(k.gearPts(103, 1006, 7, 8), WT.small, hard);
    s += S([[154, 1000], [236, 996], [242, 1018], [150, 1018]], WT.edge, hard) + S(k.earc(188, 1004, 26, 6, 0, 360), WT.part) + F(k.earc(194, 1004, 15, 3.5, 0, 360)) + F([[218, 1000], [234, 1008]], hard);
    return s;
  }
};
