// Monster Maker: a two-player pencil game. One monster, one menu of parts. On your turn cross one or two boxes
// in ONE row and draw that many of that part on the monster. Whoever crosses the last box wins the crown.
// 20 boxes (4 4 4 4 2 2) and at least one crossed each turn, so it always ends, with a winner. The rows pair up,
// so the second player has the winning line, not the first. The start is blank.
module.exports = {
  rc: { cat: "K", type: 97, level: 2, title: "Monster Maker", how: "Cross 1 or 2 boxes in one row. Draw them. Last box wins!", inspired: "Felix Gear Wars" },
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

    // ---------- the workshop: a lamp, a great cog for a turntable ----------
    const CX = 305, CY = 545;
    s += L([[CX, 192], [CX, 214]], WT.part, H) + S([[CX - 34, 240], [CX - 20, 216], [CX + 20, 216], [CX + 34, 240]], WT.bold) + L([[CX - 34, 240], [CX + 34, 240]], WT.bold, H) + E(CX, 246, 11, 7);
    for (const a of [-2, -1, 1, 2]) s += L([[CX + a * 24, 252 + (3 - Math.abs(a)) * 3], [CX + a * 34, 266 + (3 - Math.abs(a)) * 5]], WT.small, H);
    const teeth = [];
    for (let i = 0; i < 30; i++) [[0, 0], [2, 1], [6, 1], [8, 0]].forEach(([da, up]) => { const t = rad(i * 12 + da); teeth.push([CX + (222 + up * 24) * Math.cos(t), 808 + (34 + up * 10) * Math.sin(t)]); });
    s += S([[CX - 196, 808], [CX + 196, 808], [CX + 186, 862], [CX, 874], [CX - 186, 862]], WT.bold) + S(teeth, WT.edge, H) + L(k.earc(CX, 808, 196, 26, 0, 360, 48), WT.part);
    for (let a = 30; a < 360; a += 60) s += E(CX + 208 * Math.cos(rad(a)), 808 + 30 * Math.sin(rad(a)), 5, 3, WT.small);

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
    // a mouse on a stool holds the spare bolts
    s += box(62, 772, 58, 10) + S([[68, 782], [77, 782], [69, 854], [60, 854]], WT.part, H) + S([[105, 782], [114, 782], [122, 854], [113, 854]], WT.part, H) + box(68, 818, 46, 7, WT.part);
    s += L(k.smooth([[104, 766], [124, 764], [126, 742], [118, 734]]), WT.part) + E(91, 750, 17, 22, WT.bold) + C(76, 708, 11) + C(106, 708, 11) + S([[71, 718], [81, 708], [101, 708], [111, 718], [100, 731], [91, 737], [82, 731]], WT.bold) +
      k.dot(84, 718, 2.6, INK) + k.dot(98, 718, 2.6, INK) + E(91, 733, 4, 3) + L([[80, 750], [68, 742]], WT.bold) + C(64, 738, 7) + k.dot(64, 738, 2, INK) + E(82, 771, 8, 4) + E(101, 771, 8, 4);
    // bolts on the floor
    for (const [x, y] of [[506, 862], [534, 852]]) s += C(x, y, 12, WT.part) + C(x, y, 5, WT.small);

    // ---------- the menu: how many of each there are ----------
    const MX = 562, MW = 236, RH = 111;
    const rows = [[eye, 4, 1.15], [horn, 4, 1.05], [arm, 4, 0.95], [leg, 4, 1], [mouth, 2, 0.95], [tail, 2, 1]];
    rows.forEach(([part, n, z], i) => {
      const y = 196 + i * RH;
      s += box(MX, y, MW, RH - 8);
      s += part(MX + MW / 2, y + 35, z);
      const bw = 34, x0 = MX + MW / 2 - (n * bw + (n - 1) * 9) / 2;
      for (let j = 0; j < n; j++) s += box(x0 + j * (bw + 9), y + 64, bw, 31, WT.part);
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
