// Monster Maker: a two-player pencil game. One monster, one menu of parts. On your turn cross one or two boxes
// in ONE row and draw that many of that part on the monster. Whoever crosses the last box wins the crown.
// 20 boxes (4 4 4 4 2 2) and at least one crossed each turn, so it always ends, with a winner. The rows pair up,
// so the second player has the winning line, not the first. The start is blank.
module.exports = {
  rc: { cat: "K", type: 97, level: 2, title: "Monster Maker", how: "Cross 1 or 2 boxes in one row. Draw those parts.", inspired: "Felix Gear Wars" },
  draw(k) {
    const { WT, INK, PREV } = k;
    let s = "";
    const L = (p, w = WT.part, o = {}) => k.line(p, Object.assign({ w }, o));
    const S = (p, w = WT.part, o = {}) => k.solid(p, Object.assign({ w }, o));
    const H = { soft: false };
    const rad = a => a * Math.PI / 180;
    const C = (x, y, r, w = WT.part) => S(k.circ(x, y, r), w);
    const E = (x, y, rx, ry, w = WT.part) => S(k.earc(x, y, rx, ry, 0, 360, 36), w);
    const box = (x, y, w, h, wt = WT.bold) => S([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], wt, H);
    const cross = (x, y, z = 1, w = WT.bold) => S([[-20, -12], [-12, -20], [0, -8], [12, -20], [20, -12], [8, 0], [20, 12], [12, 20], [0, 8], [-12, 20], [-20, 12], [-8, 0]].map(([a, b]) => [x + a * z, y + b * z]), w, H);

    // ---------- the parts: each drawn about (x, y) at size z ----------
    const eye = (x, y, z = 1, w = WT.bold) => C(x, y, 20 * z, w) + C(x + 3 * z, y + 3 * z, 8 * z, WT.part) + k.dot(x + 4 * z, y + 4 * z, 4.5 * z, INK);
    const horn = (x, y, z = 1, w = WT.bold) => {
      const p = (a, b) => [x + a * z, y + b * z];
      return S([p(-15, 22), p(-13, -2), p(-3, -18), p(17, -28), p(9, -12), p(10, 4), p(15, 22), p(0, 25)], w) + L([p(-13, 6), p(0, 10), p(11, 6)], WT.small) + L([p(-8, -8), p(1, -5), p(9, -8)], WT.small);
    };
    const arm = (x, y, z = 1, w = WT.bold) => {
      const p = (a, b) => [x + a * z, y + b * z];
      return S([p(-30, 12), p(-14, -2), p(2, 2), p(6, -12), p(10, -24), p(16, -13), p(24, -23), p(24, -10), p(33, -14), p(27, -1), p(20, 8), p(10, 18), p(-8, 16), p(-22, 24)], w);
    };
    const leg = (x, y, z = 1, w = WT.bold) => {
      const p = (a, b) => [x + a * z, y + b * z];
      return S([p(-11, -24), p(11, -24), p(9, 4), p(12, 13), p(26, 17), p(25, 25), p(-12, 25), p(-13, 12), p(-8, 0)], w) + L([p(12, 25), p(12, 19)], WT.small, H) + L([p(19, 25), p(19, 20)], WT.small, H);
    };
    const mouth = (x, y, z = 1, w = WT.bold) => {
      const p = (a, b) => [x + a * z, y + b * z];
      return S([p(-30, -8), p(-10, -4), p(10, -4), p(30, -8), p(20, 10), p(0, 17), p(-20, 10)], w) +
        S([p(-17, -5), p(-11, 6), p(-5, -4)], WT.small, H) + S([p(5, -4), p(11, 6), p(17, -5)], WT.small, H);
    };
    const tail = (x, y, z = 1, w = WT.bold) => {
      const p = (a, b) => [x + a * z, y + b * z];
      return S(k.ribbon([p(-28, 14), p(-8, 20), p(10, 8), p(8, -10), p(18, -16)], [9, 8, 6, 5, 3].map(v => v * z)), w) + S([p(12, -12), p(26, -30), p(28, -10)], w, H);
    };

    // ---------- the stage: a round stand with rivets ----------
    const CX = 305, CY = 545;
    s += k.text(60, 192, "Whoever crosses the very last box wins!", { size: 27, font: "gear", weight: 700 });
    s += S([[CX - 228, 808], [CX - 224, 840], [CX - 150, 862], [CX, 870], [CX + 150, 862], [CX + 224, 840], [CX + 228, 808]], WT.edge) + E(CX, 808, 228, 34, WT.bold) + L(k.earc(CX, 808, 205, 27, 0, 360, 48), WT.small);
    for (const [u, v] of [[-190, 842], [-110, 854], [0, 857], [110, 854], [190, 842]]) s += C(CX + u, v, 4, WT.small);

    // ---------- the monster, waiting for everything ----------
    const body = [];
    const RX = 158, RY = 212;
    for (let i = 0; i < 44; i++) {
      const t = rad(i * 360 / 44 - 90), c = Math.cos(t), n = Math.sin(t);
      const flat = n > 0.75 ? 0.75 + (n - 0.75) * 0.35 : n;
      const tuft = i % 2 ? 1.045 : 0.985;
      body.push([CX + RX * c * (1 + 0.1 * Math.max(0, n)) * tuft, CY + 40 + RY * flat * tuft]);
    }
    s += S(body, WT.edge, H);
    for (const [x, y, d] of [[190, 470, -1], [420, 470, 1], [174, 590, -1], [436, 590, 1], [205, 705, -1], [405, 705, 1], [275, 380, -1], [335, 380, 1]]) s += L([[x, y], [x + d * 7, y + 12], [x + d * 3, y + 20]], WT.fine) + L([[x + d * 14, y - 2], [x + d * 20, y + 10]], WT.fine);
    // ---------- the two players, waiting at the top corners ----------
    const pencil = (x, y, d) => S([[x, y], [x + d * 6, y - 16], [x + d * 42, y - 52], [x + d * 52, y - 42], [x + d * 16, y - 6]], WT.part, H) + L([[x + d * 6, y - 16], [x + d * 16, y - 6]], WT.small, H);
    // the cat
    s += [-1, 1].map(d => S([[105 + d * 16, 252], [105 + d * 44, 222], [105 + d * 46, 272]], WT.bold, H)).join("") + E(105, 280, 50, 40, WT.bold) + [-1, 1].map(d => k.dot(105 + d * 18, 273, 6, INK) + L([[105 + d * 16, 292], [105 + d * 52, 286]], WT.fine, H) + L([[105 + d * 16, 297], [105 + d * 54, 306]], WT.fine, H)).join("") + S([[99, 286], [111, 286], [105, 293]], WT.part, H) + L([[94, 300], [100, 304], [105, 295], [110, 304], [116, 300]], WT.part) + pencil(150, 340, 1);
    // the owl
    s += S([[455, 240], [480, 250], [505, 244], [530, 250], [555, 240], [552, 285], [534, 315], [505, 324], [476, 315], [458, 285]], WT.bold) + [-1, 1].map(d => C(505 + d * 20, 272, 18, WT.part) + k.dot(505 + d * 18, 273, 7, INK)).join("") + S([[497, 290], [513, 290], [505, 304]], WT.part, H) + pencil(462, 350, -1);

    // ---------- the menu: how many of each there are ----------
    const MX = 562, MW = 236, RH = 107;
    const rows = [[eye, 4, 1.15], [horn, 4, 1.05], [arm, 4, 0.95], [leg, 4, 1], [mouth, 2, 0.95], [tail, 2, 1]];
    rows.forEach(([part, n, z], i) => {
      const y = 220 + i * RH;
      s += box(MX, y, MW, RH - 7);
      s += part(MX + MW / 2, y + 33, z);
      const bw = 34, x0 = MX + MW / 2 - (n * bw + (n - 1) * 9) / 2;
      for (let j = 0; j < n; j++) s += box(x0 + j * (bw + 9), y + 62, bw, 30, WT.part);
    });

    // ---------- picture cards ----------
    const CY0 = 885, CH = 132;
    const cat = (x, y) => S([[x - 17, y - 4], [x - 16, y - 21], [x - 6, y - 13], [x + 6, y - 13], [x + 16, y - 21], [x + 17, y - 4], [x + 13, y + 11], [x, y + 16], [x - 13, y + 11]], WT.part, H) + k.dot(x - 7, y - 2, 2.2, INK) + k.dot(x + 7, y - 2, 2.2, INK) +
      S([[x - 3, y + 4], [x + 3, y + 4], [x, y + 8]], WT.small, H) + [-1, 1].map(d => L([[x + d * 6, y + 7], [x + d * 24, y + 4]], WT.fine, H) + L([[x + d * 6, y + 9], [x + d * 23, y + 12]], WT.fine, H)).join("");
    const owl = (x, y) => S([[x - 17, y - 18], [x - 6, y - 12], [x + 6, y - 12], [x + 17, y - 18], [x + 18, y + 2], [x + 11, y + 14], [x, y + 17], [x - 11, y + 14], [x - 18, y + 2]], WT.part) + [-1, 1].map(d => C(x + d * 8, y - 2, 7.5, WT.part) + k.dot(x + d * 8, y - 2, 3, INK)).join("") + S([[x - 3.5, y + 6], [x + 3.5, y + 6], [x, y + 13]], WT.small, H);
    const tick = (x, y, on) => box(x, y, 22, 22, WT.part) + (on ? L([[x + 4, y + 4], [x + 18, y + 18]], WT.bold, H) + L([[x + 18, y + 4], [x + 4, y + 18]], WT.bold, H) : "");
    const num = (x, n) => k.text(x + 15, CY0 + 24, String(n), { size: 20, anchor: "middle", font: "gear", weight: 700 });
    // one tiny monster through three turns: 2 eye boxes and 2 leg boxes
    const card = (x, n, face, eyes, legs, now) => {
      let o = box(x, CY0, 244, CH) + num(x, n) + face(x + 58, CY0 + 30);
      [[eye, eyes, 66], [leg, legs, 104]].forEach(([part, on, dy], r) => {
        o += part(x + 24, CY0 + dy, 0.6, WT.part);
        for (let j = 0; j < 2; j++) o += tick(x + 48 + j * 29, CY0 + dy - 11, j < on);
        if (now[0] === r) o += box(x + 45 + now[1] * 29, CY0 + dy - 14, 28 + (now[2] - 1) * 29, 28, WT.bold) + tick(x + 48 + now[1] * 29, CY0 + dy - 11, true) + (now[2] > 1 ? tick(x + 77, CY0 + dy - 11, true) : "");
      });
      const mx = x + 180, my = CY0 + 58;
      const b = []; for (let i = 0; i < 24; i++) { const a = rad(i * 15), r = i % 2 ? 44 : 39; b.push([mx + r * Math.cos(a), my + r * Math.sin(a)]); }
      if (legs) for (let j = 0; j < legs; j++) o += leg(mx - 15 + j * 30, my + 47, 0.6, WT.part);
      o += S(b, WT.part, H);
      if (eyes) for (let j = 0; j < eyes; j++) o += eye(mx - 15 + j * 30, my - 6, 0.6, WT.part);
      return o;
    };
    // 1: two eye boxes, two eyes.  2: one leg box, one leg.  3: the very last box: the crown
    s += card(52, 1, cat, 2, 0, [0, 0, 2]) + card(304, 2, owl, 2, 1, [1, 0, 1]) + card(556, 3, cat, 2, 2, [1, 1, 1]);
    const kx = 556 + 106, ky = CY0 + 32;
    s += S([[kx - 18, ky + 9], [kx - 21, ky - 14], [kx - 10, ky - 3], [kx, ky - 18], [kx + 10, ky - 3], [kx + 21, ky - 14], [kx + 18, ky + 9]], WT.bold, H);
    return s;
  }
};
