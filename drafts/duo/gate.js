/* The Gate Machine (LD-K7, type 7). Rule: two gears that touch turn opposite ways.
   Stage 1 "See it": left room x 75-240, y 385-648. Three gears in a column at x 157, y 437/517/597 (n 10).
                     Arrows: cw, ccw, cw. Badge "1" at (157, 352).
   Stage 2 "Try it": middle room x 265-775, y 385-608. Five gears in a zigzag, x = 350 + i*83.14, y 466/514 (n 12).
                     Gears 1 and 5 show ccw; 2 cw, 3 ccw, 4 cw are dotted blanks. Badge "2" at (520, 352).
                     Gate: the chain leaves the right side of gear 5's drum (x + 14) and runs down to a gate at
                     x = that + 0, top y 749 (spikes raised), with an up arrow beside it.
   Stage 3 "Make your own": bottom room x 75-540, y 708-940. Two cw gears at (140, 824) and (460, 824), one dotted
                     gear at (220, 824) with blank arrows (two more fit at 300 and 380), a pencil, and a bell on the far gear. Badge "3" at (332, 676).
   Ground y 960, moat waves at y 992 and 1010. Drawing box x 50-800, y 190-1020. */
module.exports = {
  rc: { cat: "K", type: 7, level: 2, title: "The Gate Machine", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const { WT, line, solid, dot, text, earc, circ, INK, PREV, GUIDE } = k;
    const rad = a => a * Math.PI / 180;
    const P = (x, y, r, a) => [x + r * Math.cos(rad(a)), y + r * Math.sin(rad(a))];

    // ---- MESHING GEARS. n teeth, pitch radius 4*n. Touching gears: centre distance = 4*nA + 4*nB ----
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

    // ---- ARROWS: two chasing arcs. dir 1 = clockwise, -1 = anticlockwise, 0 = blank (child adds the points) ----
    const turn = (x, y, R, dir) => [200, 20].map(a => {
      const a0 = a, a1 = a + 130;
      if (!dir) return line(earc(x, y, R, R, a0, a1, 14), { w: 3.2, dash: "0.1 9" });
      const end = dir > 0 ? a1 : a0, tip = P(x, y, R, end + dir * (850 / R > 40 ? 40 : 850 / R));
      return line(earc(x, y, R, R, a0, a1, 14), { w: WT.bold }) + solid([P(x, y, R - 8, end), tip, P(x, y, R + 8, end)], { w: WT.part, fill: INK });
    }).join("");

    const room = (x0, y0, x1, y1) => solid([[x0, y0], [x1, y0], [x1, y1], [x0, y1]], { w: WT.part }) + solid([[x0 - 8, y1], [x1 + 8, y1], [x1 + 8, y1 + 12], [x0 - 8, y1 + 12]], { w: WT.fine });
    const badge = (x, y, n) => solid(circ(x, y, 23), { w: WT.part }) + text(x, y + 11, String(n), { size: 32, anchor: "middle", font: "gear", weight: 700 });
    let s = "";

    // ---- little people (feet at x, y). helmet: true = guard with a spear ----
    const person = (x, y, helmet) => {
      let o = line([[x - 7, y], [x - 4, y - 16]], { w: WT.small }) + line([[x + 7, y], [x + 4, y - 16]], { w: WT.small });
      o += solid([[x - 12, y - 14], [x - 7, y - 38], [x + 7, y - 38], [x + 12, y - 14]], { w: WT.small });
      o += solid(circ(x, y - 48, 11), { w: WT.small }) + dot(x - 4, y - 49, 1.8, INK) + dot(x + 4, y - 49, 1.8, INK) + line(earc(x, y - 46, 5, 4, 30, 150, 6), { w: WT.small });
      if (helmet) o += solid(earc(x, y - 54, 13, 11, 180, 360, 10), { w: WT.small }) + line([[x + 17, y], [x + 17, y - 66]], { w: WT.small }) + solid([[x + 12, y - 66], [x + 17, y - 80], [x + 22, y - 66]], { w: WT.small });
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

    // ---- rooms ----
    s += room(75, 385, 240, 648) + room(265, 385, 775, 608) + room(75, 708, 540, 940);

    // ---- 1: see it (cw, ccw, cw) ----
    const L = train([{ x: 157, y: 437, n: 10 }, { x: 157, y: 517, n: 10 }, { x: 157, y: 597, n: 10 }]);
    L.forEach((g, i) => { s += gear(g.x, g.y, g.n, g.ph) + turn(g.x, g.y, 22, i % 2 ? -1 : 1); });

    // ---- 2: try it. zigzag of five: first and last shown anticlockwise, three blank ----
    const M = train([0, 1, 2, 3, 4].map(i => ({ x: 350 + i * 83.14, y: i % 2 ? 514 : 466, n: 12 })));
    const E = M[4];
    // chain: leaves the RIGHT side of the last drum, so turning anticlockwise winds it up
    const cx = Math.round(E.x + 14);
    for (let y = 520, i = 0; y < 770; y += 14, i++) s += i % 2 ? line([[cx, y - 3], [cx, y + 17]], { w: WT.part }) : solid(earc(cx, y + 7, 6, 10, -90, 270, 24), { w: WT.small });
    s += line([[350, 466], [320, 546]], { w: WT.edge });
    M.forEach((g, i) => { s += gear(g.x, g.y, g.n, g.ph) + turn(g.x, g.y, 25, i === 0 || i === 4 ? -1 : 0); });
    s += solid(circ(E.x, E.y, 14), { w: WT.part }) + dot(E.x, E.y, 4, INK);

    s += person(292, 603, false) + line([[299, 571], [320, 547]], { w: WT.part }) + solid(circ(320, 546, 8), { w: WT.part });
    // pencil on the first blank: "draw the points here"
    s += solid([[456, 524], [471, 531], [502, 578], [489, 587], [458, 540]], { w: WT.part, soft: false }) + line([[458, 540], [471, 531]], { w: WT.small }) + solid([[456, 524], [462, 527], [457, 531]], { w: WT.fine, fill: INK });

    // ---- the gate under the chain, lifted a little, with a gap below ----
    s += solid([[cx - 66, 960], [cx - 66, 815], ...earc(cx, 815, 66, 66, 180, 360, 20), [cx + 66, 960]], { w: WT.bold });
    [-38, -19, 0, 19, 38].forEach(d => { s += line([[cx + d, 772], [cx + d, 905]], { w: WT.part }) + solid([[cx + d - 6, 905], [cx + d, 922], [cx + d + 6, 905]], { w: WT.fine }); });
    [800, 838, 876].forEach(y => { s += line([[cx - 52, y], [cx + 52, y]], { w: WT.part }); });
    s += solid(circ(cx, 772, 8), { w: WT.part });
    // "up" arrow beside the chain
    s += line([[cx + 36, 720], [cx + 36, 650]], { w: WT.bold }) + line([[cx + 24, 666], [cx + 36, 648], [cx + 48, 666]], { w: WT.bold });

    // ---- 3: make your own. both ends turn clockwise. Three gears the same size fit exactly (x 220, 300, 380) ----
    const G = train([140, 220, 300, 380, 460].map(x => ({ x, y: 824, n: 10 })));
    [G[0], G[4]].forEach(g => { s += gear(g.x, g.y, g.n, g.ph) + turn(g.x, g.y, 22, 1); });
    // the first of the child's gears, dotted: same shape, teeth already meshing; its arrows are blank
    const ghost = [];
    for (let i = 0; i < 10; i++) [[-0.31, 33], [-0.15, 46], [0.15, 46], [0.31, 33]].forEach(([f, r]) => ghost.push(P(G[1].x, G[1].y, r, G[1].ph + (i + f) * 36)));
    s += line(ghost, { w: WT.part, dash: "6 6", close: true }) + turn(G[1].x, G[1].y, 22, 0) + dot(G[1].x, G[1].y, 4, INK);
    // pencil above the dotted gear
    s += solid([[232, 778], [236, 763], [262, 730], [275, 740], [247, 773]], { w: WT.part, soft: false }) + line([[236, 763], [247, 773]], { w: WT.small });
    // bell hung on the far gear: the prize
    s += line([[460, 870], [460, 886]], { w: WT.part }) + solid([[440, 920], [446, 896], [453, 886], [467, 886], [474, 896], [480, 920]], { w: WT.part }) + dot(460, 925, 5, INK);

    // guards on top of the wall, a traveller and a cat waiting at the gate
    s += person(285, 292, true) + person(505, 292, true);
    s += person(590, 960, false);
    s += solid(earc(770, 946, 14, 13, 0, 360, 14), { w: WT.part }) + solid([[760, 928], [761, 914], [768, 922], [774, 922], [780, 913], [781, 929], [776, 936], [765, 936]], { w: WT.part }) + dot(766, 927, 1.6, INK) + dot(775, 927, 1.6, INK) + line([[783, 952], [794, 946], [793, 932]], { w: WT.part });

    // ---- moat ----
    s += line([[50, 960], [800, 960]], { w: WT.bold });
    for (let x = 80; x < 780; x += 46) s += line(earc(x, 992, 16, 6, 180, 360), { w: WT.fine, c: PREV });
    for (let x = 104; x < 780; x += 46) s += line(earc(x, 1010, 16, 6, 180, 360), { w: WT.fine, c: PREV });

    s += badge(157, 352, 1) + badge(520, 352, 2) + badge(332, 676, 3);
    return s;
  }
};
