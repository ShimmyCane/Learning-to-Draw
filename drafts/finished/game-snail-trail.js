// Snail Trail: a two-player pencil game on a garden bed. Take turns drawing your snail's trail one square
// up, down or sideways. Never into a square with a trail, a snail or anything growing. No way to move: you lose.
// Every move fills a square, so the game always ends.
module.exports = {
  rc: { cat: "K", type: 96, level: 2, title: "Snail Trail", how: "", inspired: "Felix Gear Wars" },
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

    // the snails at home in opposite corners, each with one square already crawled
    const [ax, ay] = mid(0, 0), [bx, by] = mid(5, 5);
    const slime = (x0, y0, x1, y1) => {
      const pts = []; for (let i = 0; i <= 16; i++) { const t = i / 16; pts.push([x0 + (x1 - x0) * t + (y1 !== y0 ? Math.sin(t * Math.PI * 4) * 7 : 0), y0 + (y1 - y0) * t + (x1 !== x0 ? Math.sin(t * Math.PI * 4) * 7 : 0)]); }
      return L(pts, WT.edge);
    };
    s += slime(ax, ay + 24, ax, ay + 118) + snail(ax + 2, ay + 12, 1, false);
    s += k.dotted([[bx - 62, by + 22], [bx - 112, by + 22]], 12, 4.5, INK) + snail(bx - 4, by + 6, -1, true);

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

    // ---------- picture cards: two turns, never touch, trapped loses ----------
    const CY = 872, CH = 144;
    const mini = (x, list) => list.map(([a, b]) => box(x + 17 + a * 34, CY + 40 + b * 34, 34, 34, WT.fine)).join("");
    const all = []; for (let a = 0; a < 3; a++) for (let b = 0; b < 3; b++) all.push([a, b]);
    const m = (x, a, b) => [x + 34 + a * 34, CY + 57 + b * 34];
    const A = (x, a, b) => snail(x, b + 3, a, false, 0.34, WT.small);
    const B = (x, a, b) => snail(x, b + 3, a, true, 0.34, WT.small);
    const arrow = (p, q) => { const a = Math.atan2(q[1] - p[1], q[0] - p[0]), h = d => [q[0] - 10 * Math.cos(a + d), q[1] - 10 * Math.sin(a + d)]; return L([p, q], WT.bold, H) + L([h(0.55), q, h(-0.55)], WT.bold, H); };
    const cross = (x, y, z = 1) => S([[-20, -12], [-12, -20], [0, -8], [12, -20], [20, -12], [8, 0], [20, 12], [12, 20], [0, 8], [-12, 20], [-20, 12], [-8, 0]].map(([a, b]) => [x + a * z, y + b * z]), WT.bold, H);
    let x = 52;
    const card = (w, n) => box(x, CY, w, CH) + (n ? k.text(x + 15, CY + 24, String(n), { size: 20, anchor: "middle", font: "gear", weight: 700 }) : "");
    // 1: the round snail crawls one square
    s += card(136, 1) + mini(x, all) + L([m(x, 0, 0), m(x, 0, 1)], WT.edge, H) + A(m(x, 0, 0)[0], 1, m(x, 0, 0)[1]) + arrow([m(x, 0, 1)[0], m(x, 0, 1)[1] - 12], [m(x, 0, 1)[0], m(x, 0, 1)[1] + 12]) + B(m(x, 2, 2)[0], -1, m(x, 2, 2)[1]);
    x += 148;
    // 2: then the pointed one
    s += card(136, 2) + mini(x, all) + L([m(x, 0, 0), m(x, 0, 1)], WT.edge, H) + A(m(x, 0, 1)[0], 1, m(x, 0, 1)[1]) + B(m(x, 2, 2)[0], -1, m(x, 2, 2)[1]) + k.dotted([m(x, 2, 2), m(x, 1, 2)], 7, 2.6, INK) + arrow([m(x, 1, 2)[0] + 12, m(x, 1, 2)[1]], [m(x, 1, 2)[0] - 12, m(x, 1, 2)[1]]);
    x += 148;
    // never onto a trail or a thing
    s += card(136) + mini(x, all) + L([m(x, 1, 0), m(x, 1, 2)], WT.edge, H) + A(m(x, 0, 1)[0], 1, m(x, 0, 1)[1]) + arrow([m(x, 0, 1)[0] + 17, m(x, 0, 1)[1]], [m(x, 1, 1)[0] + 4, m(x, 1, 1)[1]]) + cross(x + 105, CY + 75, 0.95);
    x += 148;
    // stuck: the other one gets the crown
    s += card(304) + mini(x, all) + L([m(x, 1, 0), m(x, 1, 1), m(x, 0, 1)], WT.edge, H) + A(m(x, 0, 0)[0], 1, m(x, 0, 0)[1]) + cross(x + 24, CY + 34, 0.7);
    s += arrow([x + 128, CY + 90], [x + 160, CY + 90]);
    const fx = x + 232, fy = CY + 108;
    s += snail(fx - 4, fy, 1, true, 0.9) + S([[fx - 34, fy - 56], [fx - 38, fy - 86], [fx - 26, fy - 72], [fx - 16, fy - 90], [fx - 6, fy - 72], [fx + 6, fy - 86], [fx + 2, fy - 56]], WT.bold, H);
    return s;
  }
};
