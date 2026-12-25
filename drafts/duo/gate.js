/* The Gate Machine (LD-K7, type 7). One big room, no rule written down.
   Room x 75-775, y 385-640. Crank at the left: a handle on the first gear, a person turning it (feet 292, 603).
   Two finished gears meshing at (350, 466) and (433, 514), n 12. Then a wide empty space for the child.
   A plain drum at (696, 466) with a chain hanging from its right side (x 710) down to the gate.
   Gate: arch centre (710, 815), r 66, foot y 960, two eyes behind the bars. Traveller at (590, 960).
   Guards on the wall top at (285, 292) and (505, 292). Drawing box x 50-800, y 190-1020. */
module.exports = {
  rc: { cat: "K", type: 7, level: 2, title: "The Gate Machine", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const { WT, line, solid, dot, circ, earc, INK, PREV } = k;
    const rad = a => a * Math.PI / 180;
    const P = (x, y, r, a) => [x + r * Math.cos(rad(a)), y + r * Math.sin(rad(a))];

    // ---- meshing gears. n teeth, pitch radius 4*n. Touching gears: centre distance = 4*nA + 4*nB ----
    const gear = (x, y, n, ph) => {
      const p = 4 * n, q = 360 / n, o = [];
      for (let i = 0; i < n; i++) [[-0.31, p - 7], [-0.15, p + 6], [0.15, p + 6], [0.31, p - 7]].forEach(([f, r]) => o.push(P(x, y, r, ph + (i + f) * q)));
      return solid(o, { w: WT.part }) + line(circ(x, y, p - 9), { w: WT.fine, close: true }) + solid(circ(x, y, 4), { w: WT.fine });
    };
    // phase of gear B so its teeth sit in the gaps of gear A
    const mesh = (A, B) => {
      const th = Math.atan2(B.y - A.y, B.x - A.x) * 180 / Math.PI;
      const fa = (th - A.ph) / (360 / A.n);
      return th + 180 - (0.5 - (fa - Math.floor(fa))) * (360 / B.n);
    };
    const train = list => { list.forEach((g, i) => { g.ph = i ? mesh(list[i - 1], g) : 0; }); return list; };

    // ---- the room and the wall ----
    const room = (x0, y0, x1, y1) => solid([[x0, y0], [x1, y0], [x1, y1], [x0, y1]], { w: WT.part }) + solid([[x0 - 8, y1], [x1 + 8, y1], [x1 + 8, y1 + 12], [x0 - 8, y1 + 12]], { w: WT.fine });
    let s = "";

    // ---- a little person with a tunic, arms and legs (feet at x, y). helmet: true = guard with a spear ----
    const person = (x, y, helmet, armUp) => {
      let o = solid(k.ribbon([[x - 4, y - 2], [x - 6, y - 16]], [4, 3.5]), { w: WT.small }) + solid(k.ribbon([[x + 4, y - 2], [x + 6, y - 16]], [4, 3.5]), { w: WT.small });
      o += solid([[x - 10, y - 36], [x + 10, y - 36], [x + 16, y - 16], [x + 13, y - 2], [x - 13, y - 2], [x - 16, y - 16]], { w: WT.small });
      o += solid(k.ribbon([[x - 9, y - 32], [x - 17, y - 20], [x - 15, y - 8]], [4, 3.5, 3]), { w: WT.small });
      o += armUp ? solid(k.ribbon([[x + 9, y - 32], [x + 20, y - 44], [x + 26, y - 54]], [4, 3.5, 3]), { w: WT.small })
                 : solid(k.ribbon([[x + 9, y - 32], [x + 17, y - 20], [x + 15, y - 8]], [4, 3.5, 3]), { w: WT.small });
      o += solid(circ(x, y - 48, 11), { w: WT.small }) + dot(x - 4, y - 49, 1.8, INK) + dot(x + 4, y - 49, 1.8, INK) + line(earc(x, y - 46, 5, 4, 30, 150, 6), { w: WT.small });
      if (helmet) o += solid(earc(x, y - 54, 13, 11, 180, 360, 10), { w: WT.small }) + line([[x + 17, y - 8], [x + 17, y - 66]], { w: WT.small }) + solid([[x + 12, y - 66], [x + 17, y - 80], [x + 22, y - 66]], { w: WT.small });
      return o;
    };

    // ---- sky ----
    s += line(circ(740, 236, 20), { w: WT.part, close: true });
    for (let a = 0; a < 360; a += 45) s += line([P(740, 236, 28, a), P(740, 236, 39, a)], { w: WT.small });
    s += line([[326, 247], [332, 241], [338, 244], [341, 250], [344, 244], [350, 241], [356, 247]], { w: WT.small }) + line([[363, 268], [367, 264], [371, 266], [373, 270], [375, 266], [379, 264], [383, 268]], { w: WT.small });

    // ---- one big gatehouse wall ----
    s += solid([[55, 320], [795, 320], [795, 960], [55, 960]], { w: WT.edge });
    for (let x = 55; x < 768; x += 50.7) s += solid([[x, 320], [x + 30, 320], [x + 30, 294], [x, 294]], { w: WT.part });
    for (let y = 346, row = 0; y < 950; y += 26, row++) {
      s += line([[58, y], [792, y]], { w: WT.fine, c: PREV });
      for (let x = 75 + (row % 2) * 20; x < 785; x += 40) s += line([[x, y - 26], [x, y]], { w: WT.fine, c: PREV });
    }
    s += line([[170, 294], [170, 220]], { w: WT.part }) + solid([[170, 220], [210, 233], [170, 246]], { w: WT.part });
    s += line([[630, 294], [630, 220]], { w: WT.part }) + solid([[630, 220], [670, 233], [630, 246]], { w: WT.part });

    // ---- the one big room ----
    s += room(75, 385, 775, 640);

    // ---- the crank and two finished gears ----
    const M = train([{ x: 350, y: 466, n: 12 }, { x: 433.14, y: 514, n: 12 }]);
    s += line([[350, 466], [320, 546]], { w: WT.edge });
    M.forEach(g => { s += gear(g.x, g.y, g.n, g.ph); });
    s += solid(circ(320, 546, 8), { w: WT.part });
    s += person(292, 603, false, true);

    // ---- the drum the chain hangs from, and the chain to the gate ----
    const D = { x: 696, y: 466 };
    s += solid(circ(D.x, D.y, 14), { w: WT.part }) + dot(D.x, D.y, 4, INK);
    const cx = Math.round(D.x + 14);
    for (let y = 474, i = 0; y < 770; y += 14, i++) s += i % 2 ? line([[cx, y - 3], [cx, y + 17]], { w: WT.part }) : solid(earc(cx, y + 7, 6, 10, -90, 270, 24), { w: WT.small });

    // ---- the gate, lifted a little, with a gap below. Two eyes behind the bars ----
    s += solid([[cx - 66, 960], [cx - 66, 815], ...earc(cx, 815, 66, 66, 180, 360, 20), [cx + 66, 960]], { w: WT.bold });
    [-38, -19, 0, 19, 38].forEach(d => { s += line([[cx + d, 772], [cx + d, 905]], { w: WT.part }) + solid([[cx + d - 6, 905], [cx + d, 922], [cx + d + 6, 905]], { w: WT.fine }); });
    [800, 838, 876].forEach(y => { s += line([[cx - 52, y], [cx + 52, y]], { w: WT.part }); });
    s += solid(circ(cx, 772, 8), { w: WT.part });
    s += line(circ(cx - 10, 850, 6), { w: WT.small, close: true, fill: "#fff" }) + dot(cx - 10, 850, 2.5, INK);
    s += line(circ(cx + 10, 850, 6), { w: WT.small, close: true, fill: "#fff" }) + dot(cx + 10, 850, 2.5, INK);

    // ---- the traveller, on the wall walk by the gate ----
    s += person(590, 960, false, false);

    // ---- moat ----
    s += line([[50, 960], [800, 960]], { w: WT.bold });
    for (let x = 80; x < 780; x += 46) s += line(earc(x, 992, 16, 6, 180, 360), { w: WT.fine, c: PREV });
    for (let x = 104; x < 780; x += 46) s += line(earc(x, 1010, 16, 6, 180, 360), { w: WT.fine, c: PREV });

    // guards on top of the wall
    s += person(285, 292, true, false) + person(505, 292, true, false);
    return s;
  }
};
