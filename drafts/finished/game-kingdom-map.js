// Kingdom Map: a two-player pencil game on an island of many lands. Take turns drawing your sign in one
// empty land (cat: flags, rabbit: trees). When every land is taken, the biggest joined kingdom wins.
module.exports = {
  rc: { cat: "K", type: 94, level: 2, title: "Kingdom Map", how: "Claim one land a turn. Biggest joined kingdom wins.", inspired: "Felix Gear Wars" },
  draw(k) {
    const { WT, INK } = k;
    let s = "";
    const L = (p, w = WT.part, o = {}) => k.line(p, Object.assign({ w }, o));
    const S = (p, w = WT.part, o = {}) => k.solid(p, Object.assign({ w }, o));
    const H = { soft: false };
    const C = (x, y, r, w = WT.part, o = {}) => S(k.circ(x, y, r), w, o);
    const E = (x, y, rx, ry) => k.earc(x, y, rx, ry, 0, 360, 36);
    const box = (x, y, w, h, wt = WT.bold) => S([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], wt, H);

    // ---------- the lands: one cell round each seed; sea seeds make the coast ----------
    const land = [
      [285, 285], [385, 270], [492, 292],
      [195, 360], [308, 378], [420, 368], [532, 385], [635, 360],
      [160, 465], [262, 462], [370, 468], [478, 462], [587, 470], [688, 455],
      [208, 562], [320, 560], [428, 558], [538, 565], [645, 560],
      [268, 658], [378, 652], [488, 660], [590, 655]];
    const sea = [
      [185, 260], [285, 180], [390, 165], [498, 185], [590, 275], [672, 270], [725, 370], [788, 455], [745, 560], [690, 655], [600, 755], [488, 765], [378, 755], [268, 760], [180, 665], [110, 565], [62, 465], [95, 355]];
    const seeds = land.concat(sea);
    const cells = land.map((a, i) => {
      let p = [[40, 150], [810, 150], [810, 800], [40, 800]].map(q => ({ q, n: -1 }));
      seeds.forEach((b, j) => {
        if (j === i) return;
        const nx = b[0] - a[0], ny = b[1] - a[1], c = (b[0] * b[0] + b[1] * b[1] - a[0] * a[0] - a[1] * a[1]) / 2;
        const d = q => q[0] * nx + q[1] * ny - c, out = [];
        p.forEach((v, m) => {
          const u = p[(m + 1) % p.length], dv = d(v.q), du = d(u.q);
          const cut = () => { const t = dv / (dv - du); return [v.q[0] + (u.q[0] - v.q[0]) * t, v.q[1] + (u.q[1] - v.q[1]) * t]; };
          if (dv <= 0) { out.push(v); if (du > 0) out.push({ q: cut(), n: j }); }
          else if (du <= 0) out.push({ q: cut(), n: v.n });
        });
        p = out;
      });
      return p;
    });
    // a wiggly border, the same from both sides
    const wig = (a, b, amp) => {
      const flip = a[0] > b[0] || (a[0] === b[0] && a[1] > b[1]);
      const [p, q] = flip ? [b, a] : [a, b];
      const dx = q[0] - p[0], dy = q[1] - p[1], l = Math.hypot(dx, dy), n = Math.max(2, Math.round(l / 14));
      const out = [];
      for (let i = 0; i <= n; i++) { const t = i / n, w = i === 0 || i === n ? 0 : (i % 2 ? amp : -amp) * (0.6 + 0.4 * Math.sin(i * 2.3 + l)); out.push([p[0] + dx * t - dy / l * w, p[1] + dy * t + dx / l * w]); }
      return flip ? out.reverse() : out;
    };
    const coast = [], inner = [];
    cells.forEach((p, i) => p.forEach((v, m) => {
      const u = p[(m + 1) % p.length];
      if (v.n >= land.length) coast.push([v.q, u.q]); else if (v.n > i) inner.push([v.q, u.q]);
    }));
    // chain the coast into one outline
    const chain = [coast.shift()];
    while (coast.length) {
      const end = chain[chain.length - 1][1];
      let bi = 0, bd = 1e9; coast.forEach((e, i) => { const d = Math.hypot(e[0][0] - end[0], e[0][1] - end[1]); if (d < bd) { bd = d; bi = i; } });
      chain.push(coast.splice(bi, 1)[0]);
    }
    const shore = chain.flatMap(([a, b]) => wig(a, b, 4.5).slice(0, -1));

    // the tie rule, a second line under rc.how
    s += k.text(60, 185, "A tie? Compare your next biggest.", { size: 26, font: "gear" });
    // ---------- the sea ----------
    s += box(56, 196, 738, 632, WT.bold) + box(64, 204, 722, 616, WT.small);
    const wave = (x, y) => L([[x - 16, y], [x - 8, y - 6], [x, y], [x + 8, y - 6], [x + 16, y]], WT.small);
    [[96, 232], [595, 232], [88, 660], [118, 690], [700, 640], [746, 665], [340, 800], [420, 790], [490, 804], [748, 520], [88, 528], [640, 792]].forEach(([x, y]) => { s += wave(x, y); });
    // a shallow line round the island
    const mx = 424, my = 466;
    s += L(shore.filter((_, i) => i % 3 === 0).map(([x, y]) => { const d = Math.hypot(x - mx, y - my); return [x + (x - mx) / d * 11, y + (y - my) / d * 11]; }), WT.fine, { close: true });
    s += S(shore, WT.edge, H);
    inner.forEach(([a, b]) => { s += L(wig(a, b, 3.5), WT.bold, H); });

    // ---------- signs ----------
    const flag = (x, y, q = 1) => L([[x - 12 * q, y + 22 * q], [x - 12 * q, y - 22 * q]], WT.bold, H) + S([[x - 12 * q, y - 22 * q], [x + 18 * q, y - 12 * q], [x - 12 * q, y - 2 * q]], WT.bold, H) + L([[x - 19 * q, y + 22 * q], [x - 4 * q, y + 22 * q]], WT.part, H);
    const tree = (x, y, q = 1) => L([[x, y + 22 * q], [x, y + 6 * q]], WT.bold, H) + S([[x, y - 24 * q], [x + 16 * q, y + 8 * q], [x - 16 * q, y + 8 * q]], WT.bold, H) + L([[x - 7 * q, y + 22 * q], [x + 7 * q, y + 22 * q]], WT.part, H);
    s += flag(land[4][0], land[4][1]) + tree(land[11][0], land[11][1]) + flag(land[9][0], land[9][1]) + tree(land[17][0], land[17][1]);
    // tiny sights at the edge of some lands, leaving the middle free
    const hill = (x, y) => L([[x - 12, y], [x - 5, y - 10], [x, y - 3], [x + 6, y - 13], [x + 14, y]], WT.small, H);
    s += hill(258, 270) + hill(668, 432) + hill(180, 448);
    s += L([[466, 262], [478, 262], [478, 254], [483, 254], [483, 262], [492, 262], [492, 254], [497, 254], [497, 262], [508, 262]], WT.small, H);

    // ---------- the sea serpent and the compass ----------
    const serpent = (x, y) => {
      let o = "";
      o += S([[x - 2, y + 10], [x + 6, y - 14], [x + 24, y - 14], [x + 30, y + 10], [x + 20, y + 10], [x + 18, y - 2], [x + 12, y - 2], [x + 10, y + 10]], WT.bold);
      o += S([[x + 40, y + 10], [x + 46, y - 6], [x + 58, y - 6], [x + 70, y + 2], [x + 60, y + 2], [x + 56, y + 10]], WT.bold);
      o += S([[x - 20, y + 10], [x - 18, y - 24], [x - 34, y - 26], [x - 44, y - 18], [x - 42, y - 34], [x - 28, y - 46], [x - 8, y - 42], [x, y - 28], [x - 4, y + 10]], WT.bold);
      o += C(x - 22, y - 35, 4, WT.small) + k.dot(x - 23, y - 35, 2, INK) + L([[x - 42, y - 25], [x - 31, y - 23]], WT.small) + L([[x - 14, y - 45], [x - 8, y - 55], [x - 5, y - 41]], WT.part, H);
      for (const [a, b] of [[x - 30, y + 12], [x + 4, y + 13], [x + 44, y + 13]]) o += L([[a - 6, b + 2], [a + 6, b - 1], [a + 18, b + 2], [a + 28, b]], WT.small);
      return o;
    };
    s += serpent(690, 260);
    s += C(118, 750, 34, WT.part) + C(118, 750, 27, WT.fine) + S(k.starPts(118, 750, 46, 9, 4), WT.part, H) + C(118, 750, 6, WT.small);

    // ---------- the two rulers, each in a boat ----------
    const crown = (x, y) => S([[x - 17, y], [x - 20, y - 20], [x - 9, y - 10], [x, y - 24], [x + 9, y - 10], [x + 20, y - 20], [x + 17, y]], WT.part, H);
    const cat = (x, y) => S([[x - 25, y + 6], [x - 28, y - 32], [x - 10, y - 18], [x + 10, y - 18], [x + 28, y - 32], [x + 25, y + 6], [x + 14, y + 22], [x, y + 25], [x - 14, y + 22]], WT.bold) +
      k.dot(x - 10, y - 2, 3.2, INK) + k.dot(x + 10, y - 2, 3.2, INK) + S([[x - 4, y + 7], [x + 4, y + 7], [x, y + 11]], WT.small, H) + L([[x - 8, y + 16], [x, y + 11], [x + 8, y + 16]], WT.small) +
      [-1, 1].map(d => L([[x + d * 10, y + 9], [x + d * 36, y + 4]], WT.fine, H) + L([[x + d * 10, y + 13], [x + d * 35, y + 15]], WT.fine, H)).join("");
    const rabbit = (x, y) => [-1, 1].map(d => S([[x + d * 4, y - 14], [x + d * 8, y - 48], [x + d * 18, y - 56], [x + d * 23, y - 44], [x + d * 17, y - 12]], WT.bold) + L([[x + d * 11, y - 22], [x + d * 16, y - 46]], WT.small)).join("") +
      S(E(x, y + 3, 24, 22), WT.bold) + k.dot(x - 9, y - 3, 3.2, INK) + k.dot(x + 9, y - 3, 3.2, INK) + S(E(x, y + 7, 4, 3), WT.small) + L([[x - 8, y + 13], [x, y + 16], [x + 8, y + 13]], WT.small) + L([[x, y + 10], [x, y + 16]], WT.small, H) + S([[x - 4, y + 15.5], [x + 4, y + 15.5], [x + 4, y + 22], [x - 4, y + 22]], WT.small, H);
    const boat = (x, y) => S([[x - 62, y], [x + 62, y], [x + 44, y + 30], [x - 44, y + 30]], WT.bold, H) + L([[x - 54, y + 13], [x + 54, y + 13]], WT.small, H) + L([[x - 72, y + 34], [x - 56, y + 28], [x - 40, y + 35], [x - 20, y + 30], [x, y + 36], [x + 20, y + 30], [x + 40, y + 35], [x + 56, y + 28], [x + 72, y + 34]], WT.part);
    // cat at lower right, rabbit at upper left
    const robe = (x, y) => S([[x - 26, y], [x - 16, y - 26], [x + 16, y - 26], [x + 26, y]], WT.bold);
    s += robe(712, 772) + cat(712, 726) + crown(712, 708) + L([[756, 772], [756, 704]], WT.part, H) + flag(768, 726, 1) + boat(712, 772);
    s += robe(152, 382 - 24) + rabbit(152, 310) + crown(152, 290) + L([[108, 358], [108, 300]], WT.part, H) + tree(108, 300, 1.1) + boat(152, 358);

    // ---------- how to play, in pictures ----------
    const hex = (x, y, r = 19) => S([0, 60, 120, 180, 240, 300].map(a => [x + r * Math.cos(a * Math.PI / 180), y + r * Math.sin(a * Math.PI / 180)]), WT.part, H);
    const catIcon = (x, y) => S([[x - 14, y + 4], [x - 16, y - 15], [x - 5, y - 8], [x + 5, y - 8], [x + 16, y - 15], [x + 14, y + 4], [x, y + 13]], WT.part) + k.dot(x - 5, y, 2, INK) + k.dot(x + 5, y, 2, INK) + L([[x - 4, y + 6], [x + 4, y + 6]], WT.small, H);
    const rabIcon = (x, y) => [-1, 1].map(d => S([[x + d * 2, y - 6], [x + d * 6, y - 22], [x + d * 12, y - 20], [x + d * 10, y - 4]], WT.part)).join("") + S(E(x, y + 4, 13, 11), WT.part) + k.dot(x - 5, y + 2, 2, INK) + k.dot(x + 5, y + 2, 2, INK);
    const pencil = (x, y) => S([[x, y], [x + 4, y - 12], [x + 22, y - 30], [x + 30, y - 22], [x + 12, y - 4]], WT.part, H) + L([[x + 4, y - 12], [x + 12, y - 4]], WT.small, H);
    const CY = 840, CH = 176;
    // 1 cat, 2 rabbit: one land a turn
    [[1, 56, catIcon, flag], [2, 186, rabIcon, tree]].forEach(([n, x, icon, sign]) => {
      s += box(x, CY, 120, CH) + k.text(x + 15, CY + 25, String(n), { size: 22, anchor: "middle", font: "gear", weight: 700 }) + icon(x + 66, CY + 36);
      const cx = x + 56, cy = CY + 118;
      s += S([[cx - 42, cy - 20], [cx - 6, cy - 46], [cx + 36, cy - 30], [cx + 44, cy + 22], [cx + 8, cy + 46], [cx - 38, cy + 30]], WT.bold, H) + sign(cx - 2, cy, 0.95) + pencil(cx + 24, cy + 14);
    });
    // lands that touch make one kingdom; count the biggest
    const group = (cx, cy, sign, at, ring) => at.map(([u, v]) => hex(cx + u, cy + v, 21) + sign(cx + u, cy + v, 0.55)).join("");
    const trio = [[0, 0], [31.5, 18.2], [0, 36.4], [31.5, -18.2]];
    s += box(316, CY, 272, CH) + box(600, CY, 194, CH);
    s += k.text(331, CY + 25, "3", { size: 22, anchor: "middle", font: "gear", weight: 700 });
    s += catIcon(362, CY + 52) + group(420, CY + 50, flag, trio);
    s += rabIcon(362, CY + 134) + group(420, CY + 138, tree, [[0, 0], [31.5, 18.2]]) + group(505, CY + 138, tree, [[0, 0]]);
    // counting
    for (let i = 0; i < 4; i++) s += C(496 + i * 22, CY + 52, 7, WT.part, { fill: INK });
    for (let i = 0; i < 2; i++) s += C(548 + i * 22, CY + 140, 7, WT.part);
    s += k.text(615, CY + 25, "4", { size: 22, anchor: "middle", font: "gear", weight: 700 });
    // the winner: a big crown
    s += S([[640, CY + 82], [628, CY + 28], [662, CY + 54], [694, CY + 16], [726, CY + 54], [760, CY + 28], [748, CY + 82]], WT.edge, H) + L([[641, CY + 70], [747, CY + 70]], WT.part, H) + [[628, 28], [694, 16], [760, 28]].map(([x, y]) => C(x, CY + y, 5, WT.part)).join("");
    s += catIcon(694, CY + 128) + [-1, 1].map(d => L([[694 + d * 30, CY + 112], [694 + d * 46, CY + 100]], WT.part, H) + L([[694 + d * 32, CY + 130], [694 + d * 52, CY + 132]], WT.part, H)).join("");
    return s;
  }
};
