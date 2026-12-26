// Moat Hunt: a two-player hidden-creature hunt. Cut the page in two. Each player hides a serpent, two
// fish and a frog in their own moat, then they take turns asking for a square: splash, or got you.
module.exports = {
  rc: { cat: "K", type: 94, level: 2, title: "Moat Hunt", how: "Like Battleship! Cut apart. Hide creatures in your moat.", inspired: "Felix Gear Wars" },
  draw(k) {
    const { WT, INK, GUIDE } = k;
    let s = "";
    const L = (p, w = WT.part, o = {}) => k.line(p, Object.assign({ w }, o));
    const S = (p, w = WT.part, o = {}) => k.solid(p, Object.assign({ w }, o));
    const H = { soft: false };
    const C = (x, y, r, w = WT.part, o = {}) => S(k.circ(x, y, r), w, o);
    const E = (x, y, rx, ry) => k.earc(x, y, rx, ry, 0, 360, 36);
    const box = (x, y, w, h, wt = WT.bold) => S([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], wt, H);

    // ---------- creatures, each drawn to fill a run of squares; (x, y) is the left middle ----------
    const serpent = (x, y, c) => {                 // three squares
      const w = c * 3;
      let o = S(k.ribbon([[x + 8, y + 6], [x + w * 0.18, y - 6], [x + w * 0.34, y + 7], [x + w * 0.52, y - 6], [x + w * 0.68, y + 5], [x + w - c * 0.55, y - 2]], [1.5, 6, 8, 9, 10, 10]), WT.part);
      const hx = x + w - c * 0.4;
      o += S(E(hx, y - 2, c * 0.33, c * 0.29), WT.part) + k.dot(hx + 2, y - 7, 2.4, INK) + L([[hx - 2, y + 5], [hx + 8, y + 6], [hx + 13, y + 2]], WT.small) + L([[hx - 8, y - 13], [hx - 12, y - 20], [hx - 1, y - 15]], WT.small, H);
      return o;
    };
    const fish = (x, y, c) => S([[x + 7, y - 11], [x + c * 0.55, y - 2], [x + c * 1.05, y - 14], [x + c * 1.55, y - 9], [x + c * 2 - 5, y], [x + c * 1.55, y + 10], [x + c * 1.05, y + 14], [x + c * 0.55, y + 3], [x + 7, y + 12], [x + 13, y]], WT.part) +
      k.dot(x + c * 1.6, y - 2, 2.4, INK) + L([[x + c * 1.35, y - 9], [x + c * 1.28, y], [x + c * 1.35, y + 9]], WT.small);
    const frog = (x, y, c) => {
      const m = x + c / 2;
      return S(E(m, y + 4, c * 0.36, c * 0.27), WT.part) + [-1, 1].map(d => C(m + d * 8, y - 8, 6, WT.part) + k.dot(m + d * 8, y - 8, 2.2, INK)).join("") + L([[m - 9, y + 6], [m, y + 10], [m + 9, y + 6]], WT.small);
    };

    // ---------- the two players ----------
    const owl = (x, y, q = 1) => S([[x - 20 * q, y + 20 * q], [x - 23 * q, y - 6 * q], [x - 22 * q, y - 25 * q], [x - 9 * q, y - 17 * q], [x + 9 * q, y - 17 * q], [x + 22 * q, y - 25 * q], [x + 23 * q, y - 6 * q], [x + 20 * q, y + 20 * q], [x, y + 26 * q]], WT.part) +
      [-1, 1].map(d => C(x + d * 9 * q, y - 3 * q, 9 * q, WT.small) + k.dot(x + d * 8 * q, y - 3 * q, 3.4 * q, INK)).join("") + S([[x - 4 * q, y + 6 * q], [x + 4 * q, y + 6 * q], [x, y + 14 * q]], WT.small, H);
    const pig = (x, y, q = 1) => [-1, 1].map(d => S([[x + d * 8 * q, y - 18 * q], [x + d * 25 * q, y - 25 * q], [x + d * 21 * q, y - 6 * q]], WT.part, H)).join("") +
      S(E(x, y + 2 * q, 24 * q, 22 * q), WT.part) + k.dot(x - 9 * q, y - 6 * q, 2.8 * q, INK) + k.dot(x + 9 * q, y - 6 * q, 2.8 * q, INK) + S(E(x, y + 7 * q, 11 * q, 8 * q), WT.part) + k.dot(x - 4 * q, y + 7 * q, 2 * q, INK) + k.dot(x + 4 * q, y + 7 * q, 2 * q, INK);

    // column signs, used to name a square
    const signs = [
      (x, y) => S(k.starPts(x, y, 12, 5.5), WT.part, H),
      (x, y) => S(k.heartPts(x, y, 11), WT.part),
      (x, y) => S([[x - 11, y + 7], [x - 13, y - 8], [x - 5, y - 1], [x, y - 11], [x + 5, y - 1], [x + 13, y - 8], [x + 11, y + 7]], WT.part, H),
      (x, y) => S([[x, y - 12], [x + 10, y], [x, y + 12], [x - 10, y]], WT.part, H),
      (x, y) => C(x, y, 10, WT.part) + k.dot(x, y, 3, INK),
      (x, y) => S([[x, y - 11], [x + 12, y + 9], [x - 12, y + 9]], WT.part, H)];

    const die = (x, y, n, z) => {
      const P = { 1: [[0, 0]], 2: [[-1, -1], [1, 1]], 3: [[-1, -1], [0, 0], [1, 1]], 4: [[-1, -1], [1, -1], [-1, 1], [1, 1]], 5: [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]], 6: [[-1, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [1, 1]] };
      return box(x - z / 2, y - z / 2, z, z, WT.small) + P[n].map(([a, b]) => k.dot(x + a * z * 0.25, y + b * z * 0.27, z * 0.09, INK)).join("");
    };

    // ---------- a 6 x 6 moat round a small castle ----------
    const N = 6, c = 43;
    const moat = (x, y, who) => {
      let o = "";
      const w = N * c;
      o += box(x - 6, y - 6, w + 12, w + 12, WT.bold) + box(x, y, w, w, WT.part);
      for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) {
        if (i > 1 && i < 4 && j > 1 && j < 4) continue;
        o += box(x + i * c, y + j * c, c, c, WT.small);
        o += L([[x + i * c + 7, y + j * c + c - 8], [x + i * c + 12, y + j * c + c - 11], [x + i * c + 17, y + j * c + c - 8]], WT.fine);
      }
      // the island and its castle, with the owner looking out
      const x0 = x + 2 * c, y0 = y + 2 * c, t = 2 * c;
      o += S([[x0 + 3, y0 + 14], [x0 + 3, y0 + 3], [x0 + 15, y0 + 3], [x0 + 15, y0 + 11], [x0 + 27, y0 + 11], [x0 + 27, y0 + 3], [x0 + t - 27, y0 + 3], [x0 + t - 27, y0 + 11], [x0 + t - 15, y0 + 11], [x0 + t - 15, y0 + 3], [x0 + t - 3, y0 + 3], [x0 + t - 3, y0 + t - 3], [x0 + 3, y0 + t - 3]], WT.edge, H);
      o += who(x0 + c, y0 + c + 6, 1.05);
      for (let i = 0; i < N; i++) o += signs[i](x + i * c + c / 2, y - 24);
      for (let j = 0; j < N; j++) o += die(x - 20, y + j * c + c / 2, j + 1, 22);
      return o;
    };

    const scissors = (x, y) => [-1, 1].map(d => C(x - 15, y + d * 9, 6.5, WT.part) + L([[x - 10, y + d * 6], [x + 20, y - d * 8]], WT.bold, H)).join("");
    const splash = (x, y) => C(x, y, 13, WT.part) + C(x, y, 6, WT.small);
    const cross = (x, y) => L([[x - 12, y - 12], [x + 12, y + 12]], WT.edge, H) + L([[x + 12, y - 12], [x - 12, y + 12]], WT.edge, H);
    const pencil = (x, y) => S([[x, y], [x + 4, y - 11], [x + 20, y - 27], [x + 27, y - 20], [x + 11, y - 4]], WT.part, H) + L([[x + 4, y - 11], [x + 11, y - 4]], WT.small, H);
    const sq = (x, y) => box(x - 22, y - 22, 44, 44, WT.part);

    // ---------- how to play, in pictures ----------
    const Y = 202, h = 138;
    const num = (x, n) => k.text(x + 14, Y + 24, String(n), { size: 20, anchor: "middle", font: "gear", weight: 700 });
    // the blurb's second line, under rc.how
    s += k.text(60, 190, "Take turns guessing squares. Find them all to win!", { size: 26, font: "gear" });
    // 1 hide, and keep it secret
    s += box(56, Y, 188, h) + num(56, 1);
    for (let i = 0; i < 3; i++) s += box(84 + i * 34, Y + 44, 34, 34, WT.small);
    s += serpent(84, Y + 61, 34) + pencil(188, Y + 50);
    // a finger to the lips: an eye with a bar
    s += L([[120, Y + 112], [135, Y + 101], [150, Y + 98], [165, Y + 101], [180, Y + 112]], WT.part) + L([[120, Y + 112], [135, Y + 122], [150, Y + 125], [165, Y + 122], [180, Y + 112]], WT.part) + C(150, Y + 111, 8, WT.part, { fill: INK }) + L([[124, Y + 130], [178, Y + 92]], WT.edge, H);
    // 2 ask for a square
    s += box(252, Y, 150, h) + num(252, 2) + owl(298, Y + 72);
    s += S([[334, Y + 24], [390, Y + 24], [390, Y + 76], [350, Y + 76], [330, Y + 90], [336, Y + 70]], WT.part, H) + signs[0](352, Y + 50) + die(374, Y + 50, 3, 24);
    // 3 splash or got you
    s += box(410, Y, 188, h) + num(410, 3);
    s += sq(456, Y + 56) + splash(456, Y + 56) + L([[438, Y + 108], [447, Y + 100], [456, Y + 108], [465, Y + 100], [474, Y + 108]], WT.part, H);
    s += L([[503, Y + 20], [503, Y + h - 20]], WT.small, H);
    s += sq(552, Y + 56) + cross(552, Y + 56) + fish(523, Y + 108, 30);
    // 4 find them all to win
    s += box(606, Y, 188, h) + num(606, 4);
    s += serpent(630, Y + 36, 30) + fish(630, Y + 70, 25) + fish(690, Y + 70, 25) + frog(630, Y + 106, 32);
    [[734, 36], [755, 70], [680, 106]].forEach(([a, b]) => { s += L([[a, Y + b], [a + 7, Y + b + 7], [a + 20, Y + b - 9]], WT.bold, H); });
    s += S([[708, Y + 124], [702, Y + 94], [719, Y + 107], [736, Y + 86], [753, Y + 107], [770, Y + 94], [764, Y + 124]], WT.bold, H);

    // ---------- the two halves ----------
    const half = (y, me, them) => {
      let o = "";
      o += moat(92, y + 40, me) + moat(510, y + 40, them);
      // between them: my creatures to hide, and the ones to find
      o += me(424, y + 24, 1);
      o += serpent(368, y + 84, 33) + fish(387, y + 132, 34) + fish(387, y + 176, 34) + frog(405, y + 222, 40);
      o += pencil(424, y + 280);
      return o;
    };
    // cut here
    const cut = y => L([[88, y], [800, y]], WT.part, Object.assign({ dash: "12 9" }, H)) + scissors(73, y);
    s += cut(356) + half(364, owl, pig) + cut(682) + half(696, pig, owl);
    return s;
  }
};
