// Snail Trail: a two-player pencil game on a garden bed. Take turns drawing your snail's trail one square
// up, down or sideways. Never into a square with a trail, a snail or anything growing. No way to move: you lose.
// Every move fills a square, so the game always ends. The bed is the same turned upside down, so the second
// player can always answer a move: no first-player head start.
module.exports = {
  rc: { cat: "K", type: 96, level: 2, title: "Snail Trail", how: "Crawl 1 square, never on a trail. Trapped snail loses!", inspired: "Felix Gear Wars" },
  draw(k) {
    const { WT, INK, PREV } = k;
    let s = "";
    const L = (p, w = WT.part, o = {}) => k.line(p, Object.assign({ w }, o));
    const S = (p, w = WT.part, o = {}) => k.solid(p, Object.assign({ w }, o));
    const H = { soft: false };
    const C = (x, y, r, w = WT.part) => S(k.circ(x, y, r), w);
    const E = (x, y, rx, ry, w = WT.part) => S(k.earc(x, y, rx, ry, 0, 360, 36), w);
    const box = (x, y, w, h, wt = WT.bold) => S([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], wt, H);

    // two snails: (x, y) centre of the foot, d = 1 faces right, -1 faces left
    const snail = (x, y, d, pointed, z = 1, w = WT.bold) => {
      const p = (a, b) => [x + a * z * d, y + b * z];
      const P = a => a.map(q => p(q[0], q[1]));
      let o = "";
      for (const [a, b] of [[24, -46], [40, -42]]) o += L(P([[a - 2, -18], [a, b]]), w) + C(...p(a, b - 5), 6 * z, WT.part) + k.dot(...p(a + 1, b - 5), 2.4 * z, INK);
      o += S(P([[-46, 16], [-30, 4], [-4, 2], [14, -8], [20, -24], [34, -28], [46, -16], [46, 2], [38, 16], [0, 20]]), w);
      o += L(P([[28, -6], [35, -1], [43, -7]]), WT.part) + L(P([[-30, 12], [4, 13], [30, 10]]), WT.fine);
      if (pointed) {
        o += S(P([[-44, -40], [-22, -34], [2, -24], [12, -8], [4, 6], [-20, 8], [-36, -2], [-40, -20]]), w);
        o += L(P([[-38, -30], [-18, -20], [-12, 6]]), WT.part) + L(P([[-26, -34], [-2, -20], [8, -2]]), WT.part) + L(P([[-40, -16], [-30, -6], [-28, 3]]), WT.part);
      } else {
        o += E(...p(-12, -18), 27 * z, 26 * z, w);
        const sp = []; for (let a = 0; a <= 660; a += 30) { const r = 22 - a * 0.029, t = a * Math.PI / 180; sp.push(p(-12 + r * Math.cos(t), -18 + r * Math.sin(t))); }
        o += L(sp, WT.part);
      }
      return o;
    };

    // ---------- the garden bed ----------
    const N = 6, CS = 104, X0 = 113, Y0 = 221, XE = X0 + N * CS, YE = Y0 + N * CS;
    const mid = (c, r) => [X0 + c * CS + CS / 2, Y0 + r * CS + CS / 2];
    s += box(X0 - 17, Y0 - 17, N * CS + 34, N * CS + 34, WT.edge) + box(X0, Y0, N * CS, N * CS, WT.bold);
    for (const x of [X0 - 9, XE + 9]) for (const y of [Y0 - 9, YE + 9]) s += C(x, y, 5, WT.small) + L([[x - 3, y + 2], [x + 3, y - 2]], WT.fine, H);
    for (const y of [Y0 - 9, YE + 9]) for (let x = X0 + 14; x < XE - 40; x += 96) s += L([[x, y - 1], [x + 28, y + 2], [x + 60, y - 1]], WT.fine);
    for (let i = 1; i < N; i++) for (let t = 6; t < N * CS; t += 17.33) {
      s += L([[X0 + i * CS, Y0 + t], [X0 + i * CS, Y0 + t + 5]], WT.small, H) + L([[X0 + t, Y0 + i * CS], [X0 + t + 5, Y0 + i * CS]], WT.small, H);
    }

    // things that are in the way
    const toadstool = (x, y) => S([[x - 12, y + 34], [x - 9, y], [x + 9, y], [x + 13, y + 34], [x, y + 37]], WT.bold) +
      S([[x - 37, y + 4], [x - 30, y - 22], [x, y - 36], [x + 30, y - 22], [x + 37, y + 4], [x, y + 10]], WT.bold) + E(x - 15, y - 14, 8, 6) + E(x + 13, y - 20, 6, 5) + E(x + 18, y - 3, 7, 5) +
      [-30, -22, 24, 32].map(a => L([[x + a, y + 36], [x + a + 3, y + 25]], WT.part, H)).join("");
    const rocks = (x, y) => S([[x - 40, y + 30], [x - 36, y + 2], [x - 14, y - 16], [x + 8, y - 4], [x + 14, y + 30]], WT.bold) + S([[x, y + 34], [x + 6, y + 6], [x + 24, y], [x + 40, y + 16], [x + 40, y + 34]], WT.bold) +
      L([[x - 28, y + 4], [x - 16, y - 4], [x - 8, y - 3]], WT.fine) + L([[x + 16, y + 10], [x + 26, y + 8]], WT.fine) + [[-20, 16], [-4, 22], [22, 22]].map(([a, b]) => k.dot(x + a, y + b, 1.8, INK)).join("");
    const cabbage = (x, y) => { let o = C(x, y, 37, WT.bold); for (const d of [-1, 1]) o += L([[x + d * 6, y + 36], [x + d * 30, y + 8], [x + d * 27, y - 20], [x + d * 8, y - 28]], WT.part) + L([[x + d * 10, y + 22], [x + d * 24, y - 2]], WT.fine); return o + C(x, y - 6, 17, WT.part) + L([[x - 8, y + 8], [x - 5, y - 8], [x + 8, y - 14]], WT.part) + L([[x, y + 36], [x, y + 12]], WT.fine); };
    const pot = (x, y) => {
      let o = S([[x - 23, y - 2], [x + 23, y - 2], [x + 16, y + 37], [x - 16, y + 37]], WT.bold, H) + box(x - 28, y - 12, 56, 12);
      o += L([[x, y - 12], [x + 2, y - 24]], WT.bold);
      for (let a = 0; a < 360; a += 60) o += C(x + 2 + 11 * Math.cos(a * Math.PI / 180), y - 29 + 11 * Math.sin(a * Math.PI / 180), 7, WT.part);
      return o + C(x + 2, y - 29, 6, WT.part) + L([[x - 14, y + 14], [x + 14, y + 14]], WT.fine, H);
    };
    s += toadstool(...mid(2, 1)) + rocks(...mid(4, 2)) + cabbage(...mid(1, 3)) + pot(...mid(3, 4));

    // the snails at home in opposite corners: no trails yet
    const [ax, ay] = mid(0, 0), [bx, by] = mid(5, 5);
    s += snail(ax + 2, ay + 12, 1, false) + snail(bx - 4, by + 6, -1, true);

    // ---------- round the bed: flowers, carrots, a watering can ----------
    const flower = (x, y, h) => {
      let o = L([[x, y], [x + 3, y - h / 2], [x, y - h]], WT.part) + S([[x + 1, y - h * 0.35], [x + 14, y - h * 0.5], [x + 20, y - h * 0.68], [x + 6, y - h * 0.58]], WT.small);
      for (let a = 0; a < 360; a += 60) o += C(x + 9 * Math.cos(a * Math.PI / 180), y - h + 9 * Math.sin(a * Math.PI / 180), 6, WT.small);
      return o + C(x, y - h, 5, WT.part);
    };
    const carrot = (x, y) => S([[x - 10, y], [x, y - 5], [x + 10, y], [x + 4, y + 30], [x, y + 46], [x - 5, y + 30]], WT.part) + L([[x - 7, y + 10], [x, y + 12]], WT.fine) + L([[x + 6, y + 22], [x, y + 23]], WT.fine) +
      [-14, 0, 14].map(d => L([[x, y - 5], [x + d * 0.5, y - 20], [x + d, y - 32]], WT.part)).join("");
    s += flower(70, 372, 80) + flower(80, 520, 55) + carrot(73, 600) + carrot(73, 710) + flower(70, 845, 60);
    s += flower(778, 300, 62) + flower(772, 438, 80) + carrot(777, 492) + flower(778, 840, 70);
    s += L(k.earc(765, 668, 13, 18, 185, 355), WT.bold) + S([[776, 674], [794, 650], [798, 655], [778, 692]], WT.part, H) + S([[791, 646], [797, 640], [799, 662]], WT.part, H) +
      S([[751, 665], [779, 665], [777, 706], [753, 706]], WT.bold, H) + L([[752, 676], [778, 676]], WT.fine, H) + L([[753, 697], [777, 697]], WT.fine, H);

    // ---------- picture cards: one small game, turn by turn, to a trapped snail ----------
    const CY = 872, CH = 144, c3 = 36;
    const arrow = (p, q) => { const a = Math.atan2(q[1] - p[1], q[0] - p[0]), h = d => [q[0] - 11 * Math.cos(a + d), q[1] - 11 * Math.sin(a + d)]; return L([p, q], WT.edge, H) + L([h(0.6), q, h(-0.6)], WT.edge, H); };
    const cross = (x, y, z = 1) => S([[-20, -12], [-12, -20], [0, -8], [12, -20], [20, -12], [8, 0], [20, 12], [12, 20], [0, 8], [-12, 20], [-20, 12], [-8, 0]].map(([a, b]) => [x + a * z, y + b * z]), WT.bold, H);
    const num = (x, n) => k.text(x + 15, CY + 24, String(n), { size: 20, anchor: "middle", font: "gear", weight: 700 });
    // trails as squares visited: the round snail (A) starts top left, the pointed one (B) bottom right
    const card = (x, n, A, B) => {
      const m = ([a, b]) => [x + 36 + a * c3 + c3 / 2, CY + 30 + b * c3 + c3 / 2];
      let o = box(x, CY, 180, CH) + num(x, n);
      for (let a = 0; a < 3; a++) for (let b = 0; b < 3; b++) o += box(x + 36 + a * c3, CY + 30 + b * c3, c3, c3, WT.fine);
      o += S(k.earc(...m([2, 0]), 11, 11, 0, 360, 20), WT.part) + L(k.earc(...m([2, 0]), 5, 9, 90, 270, 10), WT.small);   // a cabbage in the way
      for (const t of [A, B]) if (t.length > 1) o += L(t.map(m), WT.edge, H) + k.dot(...m(t[0]), 4, INK);
      const [p, q] = [m(A[A.length - 1]), m(B[B.length - 1])];
      return o + snail(p[0], p[1] + 4, 1, false, 0.36, WT.small) + snail(q[0], q[1] + 4, -1, true, 0.36, WT.small);
    };
    s += card(52, 1, [[0, 0], [0, 1]], [[2, 2]]) + arrow([69, CY + 56], [69, CY + 90]);
    s += card(241, 2, [[0, 0], [0, 1]], [[2, 2], [2, 1]]) + arrow([241 + 162, CY + 122], [241 + 162, CY + 90]);
    s += card(430, 3, [[0, 0], [0, 1], [1, 1]], [[2, 2], [2, 1]]) + arrow([430 + 52, CY + 133], [430 + 88, CY + 133]);
    // 4: the pointed snail has no way out, so the round snail wins
    s += card(619, 4, [[0, 0], [0, 1], [1, 1]], [[2, 2], [2, 1]]) + cross(619 + 162, CY + 84, 0.7);
    s += S([[619 + 5, CY + 70], [619 + 2, CY + 47], [619 + 12, CY + 58], [619 + 19, CY + 40], [619 + 26, CY + 58], [619 + 36, CY + 47], [619 + 33, CY + 70]], WT.bold, H) + snail(619 + 19, CY + 100, 1, false, 0.36, WT.small);

    return s;
  }
};
