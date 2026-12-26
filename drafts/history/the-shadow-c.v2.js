// Whose Shadow? The sun is up behind everyone. One juggler is finished; three shadows have lost their owners.
module.exports = {
  rc: { cat: "K", type: 96, level: 2, title: "Whose Shadow?", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const { line, solid, ribbon, earc, circ, smooth, gearPts, heartPts, dot, dotted, INK, PREV, WT } = k;
    let s = "";
    const hard = w => ({ w, soft: false });
    const fine = (p, o = {}) => line(p, Object.assign({ w: WT.fine }, o));
    const cos = a => Math.cos(a * Math.PI / 180), sin = a => Math.sin(a * Math.PI / 180);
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
    const disc = (x, y, r) => earc(x, y, r, r, 0, 345, 24);
    const E = (x, y, rx, ry) => earc(x, y, rx, ry, 0, 345, 24);

    // ---- every owner is a list of shapes, feet at 0,0 ----
    const juggler = {
      wheel: disc(0, -40, 40), post: [[-5, -78], [5, -78], [5, -44], [-5, -44]], seat: [[-20, -86], [20, -86], [14, -76], [-14, -76]],
      legL: ribbon([[-10, -88], [-32, -68], [-16, -43]], [9, 8, 6]), legR: ribbon([[10, -88], [34, -76], [24, -55]], [9, 8, 6]),
      body: [[-18, -142], [18, -142], [24, -90], [8, -82], [-8, -82], [-24, -90]],
      armL: ribbon([[-14, -134], [-46, -122], [-58, -146]], [8, 7, 6]), armR: ribbon([[14, -134], [46, -122], [58, -146]], [8, 7, 6]),
      head: disc(0, -163, 23),
      cap: [[-23, -172], [-47, -158], [-37, -188], [-17, -195], [0, -183], [17, -195], [37, -188], [47, -158], [23, -172], [0, -179]],
      b1: disc(-72, -184, 11), b2: disc(-28, -214, 11), b3: disc(38, -212, 11)
    };
    const cat = {
      body: smooth([[-52, -58], [-46, -100], [-12, -128], [28, -122], [56, -90], [54, -54], [34, -48], [10, -76], [-20, -72], [-30, -50], [-52, -58]]),
      l1: ribbon([[-42, -66], [-54, -32], [-60, -3]], [11, 8, 7]), l2: ribbon([[-26, -66], [-22, -30], [-28, -3]], [10, 7, 7]),
      l3: ribbon([[34, -66], [26, -30], [22, -3]], [11, 8, 7]), l4: ribbon([[48, -68], [60, -34], [56, -3]], [11, 8, 7]),
      tail: ribbon([[48, -96], [76, -118], [80, -152], [62, -172], [46, -164]], [10, 9, 8, 7, 5]),
      head: disc(-56, -82, 31), earL: [[-86, -90], [-88, -132], [-62, -110]], earR: [[-54, -112], [-28, -130], [-28, -92]]
    };
    const dragon = {
      body: E(8, -66, 46, 38), legL: ribbon([[-12, -50], [-26, -26], [-22, -5]], [15, 10, 9]), legR: ribbon([[28, -48], [44, -28], [36, -5]], [15, 10, 9]),
      footL: [[-44, 0], [-32, -13], [-10, -11], [-8, 0]], footR: [[14, 0], [26, -13], [46, -11], [50, 0]],
      neck: ribbon([[-18, -78], [-50, -102], [-40, -140], [-52, -166]], [22, 15, 13, 13]),
      head: [[-32, -182], [-50, -192], [-70, -186], [-112, -184], [-84, -171], [-106, -154], [-62, -154], [-40, -158]],
      horn: [[-50, -186], [-28, -214], [-36, -176]],
      wing: [[6, -92], [2, -150], [22, -200], [44, -172], [72, -180], [70, -148], [96, -140], [74, -120], [82, -98], [46, -96]],
      tail: ribbon([[40, -52], [80, -30], [104, -46], [98, -72]], [17, 10, 7, 3]), tip: [[86, -68], [98, -94], [112, -68]]
    };
    const elephant = {
      ball: disc(6, -36, 36), body: E(20, -106, 52, 36),
      l1: [[-22, -106], [0, -102], [-4, -66], [-24, -66]], l2: [[40, -102], [64, -106], [50, -63], [30, -68]],
      tail: ribbon([[68, -112], [86, -98], [88, -76]], [5, 3, 3]), tuft: [[88, -82], [96, -64], [82, -66]],
      head: disc(-34, -130, 32), ear: smooth([[-22, -154], [4, -162], [16, -132], [-4, -108], [-22, -122], [-22, -154]]),
      trunk: ribbon([[-54, -126], [-82, -116], [-90, -142], [-76, -166]], [14, 10, 8, 7]),
      stick: ribbon([[-77, -164], [-60, -205]], [3, 3]),
      brolly: [[-118, -190], [-106, -214], [-82, -230], [-52, -232], [-26, -218], [-14, -196], [-32, -204], [-48, -192], [-66, -204], [-84, -190], [-100, -200]]
    };

    // ---- the sun at the top, and its light reaching each one ----
    const SX = 425, SY = 262;
    s += solid(circ(SX, SY, 54), { w: WT.edge });
    for (let a = 0; a < 360; a += 30) s += line([[SX + 62 * cos(a), SY + 62 * sin(a)], [SX + (a % 60 ? 70 : 72) * cos(a), SY + (a % 60 ? 70 : 72) * sin(a)]], hard(WT.part));
    s += line(smooth([[398, 250], [408, 258], [418, 250]]), { w: WT.part }) + line(smooth([[432, 250], [442, 258], [452, 250]]), { w: WT.part }) + line(smooth([[402, 274], [425, 288], [448, 274]]), { w: WT.part });

    const spots = [
      { o: juggler, x: 208, y: 458, sh: -0.36 },
      { o: cat, x: 628, y: 496, sh: 0.34 },
      { o: dragon, x: 232, y: 842, sh: -0.3 },
      { o: elephant, x: 624, y: 838, sh: 0.2 }
    ];
    const up = (P, p) => p.map(([u, v]) => [P.x + u, P.y + v]);
    const down = (P, p) => p.map(([u, v]) => [P.x + u - P.sh * v, P.y - v * 0.66]);

    // the ground each one stands on, sweeping down the page
    const ground = (x, y, w) => {
      let o = line(smooth([[x - w, y + 8], [x - w * 0.5, y + 1], [x, y], [x + w * 0.5, y + 1], [x + w, y + 9]]), { w: WT.bold });
      for (const d of [-1, 1]) { const u = x + d * (w - 16); o += fine([[u - 7, y - 6], [u - 2, y + 4]]) + fine([[u + 2, y - 10], [u + 2, y + 4]]) + fine([[u + 11, y - 5], [u + 6, y + 5]]); }
      return o;
    };

    // shadows: one shape each, evenly shaded
    spots.forEach(P => {
      const sh = Object.values(P.o).map(p => down(P, p));
      sh.forEach(p => s += line(p, { w: WT.bold * 2, close: true, soft: false }));
      sh.forEach(p => s += line(p, { w: 0.1, c: "#fff", fill: "#fff", close: true, soft: false }));
      sh.forEach(p => s += hatch(p, -55, 6.5));
    });
    // little holes of light give clues away
    const hole = (P, u, v, r) => solid(down(P, disc(u, v, r)), { w: WT.small });
    s += hole(spots[0], 0, -40, 24) + [0, 60, 120].map(a => line(down(spots[0], [[24 * cos(a), -40 + 24 * sin(a)], [-24 * cos(a), -40 - 24 * sin(a)]]), hard(WT.part))).join("");
    s += hole(spots[1], -68, -86, 6) + hole(spots[1], -46, -86, 6);
    s += hole(spots[2], -62, -174, 6) + hole(spots[3], -46, -136, 6);
    spots.forEach(P => s += ground(P.x, P.y, P.o === juggler ? 100 : 112));

    // ---- the juggler, finished: see how owner and shadow match ----
    const A = spots[0], J = {};
    Object.entries(juggler).forEach(([n, p]) => J[n] = up(A, p));
    const at = (u, v) => [A.x + u, A.y + v];
    s += solid(J.wheel, { w: WT.edge }) + solid(circ(A.x, A.y - 40, 31), { w: WT.small });
    for (let a = 0; a < 180; a += 30) s += fine([at(31 * cos(a), -40 + 31 * sin(a)), at(-31 * cos(a), -40 - 31 * sin(a))], { soft: false });
    s += solid(J.post, { w: WT.part, soft: false }) + solid(gearPts(A.x, A.y - 40, 11, 8), { w: WT.part, soft: false }) + dot(A.x, A.y - 40, 3, INK);
    s += solid(J.legL, { w: WT.bold }) + solid(J.legR, { w: WT.bold }) + solid(J.seat, { w: WT.bold, soft: false });
    s += solid(E(A.x - 16, A.y - 40, 12, 6), { w: WT.part }) + solid(E(A.x + 26, A.y - 53, 12, 6), { w: WT.part });
    s += solid(J.armL, { w: WT.bold }) + solid(J.armR, { w: WT.bold }) + solid(J.body, { w: WT.edge, soft: false });
    s += line([at(0, -138), at(0, -84)], hard(WT.small)) + solid(heartPts(A.x - 10, A.y - 118, 7), { w: WT.small }) + [-104, -94].map(v => solid(circ(A.x + 6, A.y + v, 3), { w: WT.small })).join("");
    [-58, 58].forEach(u => s += solid(circ(A.x + u, A.y - 148, 8), { w: WT.part }));
    s += solid(J.head, { w: WT.edge }) + solid(J.cap, { w: WT.bold, soft: false }) + [[-47, -156], [47, -156]].map(([u, v]) => solid(circ(A.x + u, A.y + v, 6), { w: WT.part })).join("");
    s += dot(A.x - 8, A.y - 164, 3.5, INK) + dot(A.x + 8, A.y - 164, 3.5, INK) + fine(smooth([at(-10, -153), at(0, -148), at(10, -153)])) + solid(circ(A.x, A.y - 158, 3.5), { w: WT.small });
    [[-72, -184], [-28, -214], [38, -212]].forEach(([u, v], i) => {
      s += solid(circ(A.x + u, A.y + v, 11), { w: WT.bold });
      s += i === 0 ? fine([at(u - 9, v), at(u + 9, v)]) : i === 1 ? solid(k.starPts(A.x + u, A.y + v, 7, 3), { w: WT.small, soft: false }) : solid(heartPts(A.x + u, A.y + v, 6), { w: WT.small });
    });
    s += line(smooth([at(-48, -200), at(-44, -212), at(-36, -220)]), { w: WT.small }) + line(smooth([at(56, -204), at(62, -194), at(63, -184)]), { w: WT.small });

    // ---- clues for the three missing owners: less help each time ----
    const [, C, D, F] = spots;
    // 1: back, tail and eyes to trace
    s += dotted(up(C, smooth([[-46, -100], [-12, -128], [28, -122], [56, -90], [54, -54]])), 11, 2);
    s += dotted(up(C, smooth([[52, -108], [72, -128], [76, -152], [64, -166]])), 11, 2);
    s += dotted(up(C, disc(-56, -82, 31)), 11, 1.6);
    [-68, -46].forEach(u => s += solid(circ(C.x + u, C.y - 86, 7), { w: WT.part }) + dot(C.x + u, C.y - 85, 3.5, INK));
    // 2: the head only
    s += dotted(up(D, [...dragon.head, dragon.head[0]]), 11, 1.8);
    s += solid(up(D, dragon.horn), { w: WT.bold, soft: false }) + solid(circ(D.x - 62, D.y - 174, 8), { w: WT.part }) + dot(D.x - 64, D.y - 173, 4, INK);
    // 3: only the ball
    s += dotted(up(F, disc(6, -36, 36)), 11, 2);

    const num = (x, y, n) => solid(circ(x, y, 15), { w: WT.part }) + `<text x="${x}" y="${y + 7}" font-size="21" text-anchor="middle" font-family="Quicksand" font-weight="700" fill="${INK}">${n}</text>`;
    s += num(752, 462, 1) + num(88, 672, 2) + num(772, 800, 3);
    return s;
  }
};
