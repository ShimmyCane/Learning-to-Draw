// Flags Become Kites (draft).
module.exports = {
  rc: { cat: "K", type: 316, level: 1, title: "Flags Become Kites", how: "", inspired: "Expansion Wars" },
  draw(k) {
    const { WT, INK, PREV } = k;
    const S = (p, w = WT.part, o = {}) => k.solid(p, Object.assign({ w }, o)), L = (p, w = WT.part, o = {}) => k.line(p, Object.assign({ w }, o));
    const H = { soft: false }, F = (p, o) => L(p, WT.fine, o || {}), C = (x, y, r, w = WT.part) => S(k.circ(x, y, r, 24), w), O = (x, y, rx, ry, w = WT.part) => S(k.earc(x, y, rx, ry, 0, 360, 32), w);
    const D = (p, g = 13) => k.dotted(p, g, 2.1), E = (x, y, r = 6) => k.dot(x, y, r, INK) + k.dot(x + r * .35, y - r * .35, r * .3, "#fff");
    const B = (p, w = WT.edge) => S(k.smooth(p.concat([p[0]])), w);                      // a closed smooth shape
    const R = (keys, hw, w = WT.edge) => S(k.ribbon(keys, hw), w);
    const tuft = (x, y, h = 20) => F([[x - h * .6, y], [x - h * .35, y - h * .8], [x - h * .1, y - 3], [x + h * .1, y - h], [x + h * .3, y - 3], [x + h * .6, y - h * .65], [x + h * .7, y]], H);
    const flower = (x, y, r = 9) => { let g = F([[x, y + r * 3.4], [x - 2, y + r * 1.4], [x, y]]) + F([[x - 1, y + r * 2.4], [x - r * 1.4, y + r * 1.5], [x - r * .2, y + r * 2]]); for (let i = 0; i < 5; i++) { const a = i * 1.2566 - 1.57; g += C(x + r * Math.cos(a), y + r * Math.sin(a), r * .68, WT.small); } return g + C(x, y, r * .5, WT.small); };
    const cloud = (x, y, w) => F([[x - w, y], [x - w * .7, y - 14], [x - w * .35, y - 10], [x - w * .1, y - 28], [x + w * .3, y - 16], [x + w * .6, y - 20], [x + w, y]]) + F([[x - w * 1.1, y], [x + w * 1.1, y]], H);
    const fur = (x, y, n, dx = 12, len = 14, lean = 4) => { let g = ""; for (let i = 0; i < n; i++) g += F([[x + i * dx, y + (i % 2) * 5], [x + i * dx + lean, y + len * .6 + (i % 2) * 5], [x + i * dx + lean * .4, y + len + (i % 3) * 3]]); return g; };
    const paw = (x, y, r) => O(x, y, r, r * .82, WT.bold) + F([[x - r * .45, y - r * .6], [x - r * .4, y - r * .1]]) + F([[x, y - r * .72], [x, y - r * .18]]) + F([[x + r * .45, y - r * .6], [x + r * .4, y - r * .1]]);
    // animal heads, facing us: centre and radius
    const muzzle = (x, y, r) => O(x, y + r * .4, r * .52, r * .4, WT.bold) + B([[x - r * .2, y + r * .2], [x, y + r * .14], [x + r * .2, y + r * .2], [x, y + r * .36]], WT.part) + F([[x, y + r * .36], [x, y + r * .52]]) + F([[x - r * .22, y + r * .6], [x, y + r * .52], [x + r * .22, y + r * .6]]);
    const eyes = (x, y, r) => E(x - r * .36, y - r * .12, Math.max(3, r * .11)) + E(x + r * .36, y - r * .12, Math.max(3, r * .11)) + F([[x - r * .54, y - r * .34], [x - r * .36, y - r * .42], [x - r * .18, y - r * .34]]) + F([[x + r * .18, y - r * .34], [x + r * .36, y - r * .42], [x + r * .54, y - r * .34]]);
    const bear = (x, y, r) => [-1, 1].map(f => C(x + f * r * .74, y - r * .72, r * .32, WT.edge) + C(x + f * r * .74, y - r * .72, r * .17, WT.small)).join("") + C(x, y, r, WT.edge) + eyes(x, y, r) + muzzle(x, y, r);
    const rabbit = (x, y, r) => [-1, 1].map(f => R([[x + f * r * .4, y - r * .6], [x + f * r * .62, y - r * 1.55], [x + f * r * .5, y - r * 2.25]], [r * .22, r * .28, r * .08]) + F([[x + f * r * .46, y - r], [x + f * r * .6, y - r * 1.6], [x + f * r * .53, y - r * 2]])).join("") + C(x, y, r, WT.edge) + eyes(x, y, r) + muzzle(x, y, r * .82) + [-1, 1].map(f => F([[x + f * r * .45, y + r * .35], [x + f * r * 1.15, y + r * .2]], H) + F([[x + f * r * .45, y + r * .48], [x + f * r * 1.15, y + r * .56]], H)).join("");
    const boar = (x, y, r) => [-1, 1].map(f => B([[x + f * r * .45, y - r * .75], [x + f * r * 1.05, y - r * 1.25], [x + f * r * .95, y - r * .45]])).join("") + C(x, y, r, WT.edge) + eyes(x, y, r) + O(x, y + r * .42, r * .46, r * .34, WT.bold) + E(x - r * .16, y + r * .42, r * .08) + E(x + r * .16, y + r * .42, r * .08) + [-1, 1].map(f => B([[x + f * r * .44, y + r * .6], [x + f * r * .72, y + r * .36], [x + f * r * .6, y + r * .7]], WT.part)).join("");
    const duck = (x, y, r, f = 1) => C(x, y, r, WT.edge) + B([[x + f * r * .8, y - r * .15], [x + f * r * 1.75, y + r * .18], [x + f * r * .8, y + r * .45]], WT.bold) + F([[x + f * r * .85, y + r * .17], [x + f * r * 1.55, y + r * .2]], H) + E(x + f * r * .25, y - r * .2, r * .16) + F([[x - f * r * .2, y - r], [x - f * r * .05, y - r * 1.4], [x + f * r * .2, y - r * 1.05]]);
    // a body under a head at (x, y): smock, two arms, two feet
    const body = (x, y, r, foot) => [-1, 1].map(f => O(x + f * r * .55, foot - 5, r * .42, r * .2, WT.bold)).join("") + B([[x - r * .95, foot - 8], [x - r * .7, y + r * .9], [x, y + r * .65], [x + r * .7, y + r * .9], [x + r * .95, foot - 8], [x, foot - 2]]) + [-1, 1].map(f => R([[x + f * r * .55, y + r * 1.1], [x + f * r * 1.15, y + r * 1.55], [x + f * r * .75, y + r * 1.95]], [r * .24, r * .2, r * .17], WT.bold)).join("") + F([[x, y + r * 1.5], [x, foot - 14]], H);
    let s = "";
    s += cloud(150, 235, 55) + cloud(590, 228, 60) + cloud(720, 560, 46) + cloud(105, 640, 38);
    const kite = (x, y, w, h, hx, hy, decor) => {
      const top = [x, y - h], right = [x + w, y], bot = [x, y + h * 1.2], left = [x - w, y];
      let g = F([bot, [(x + hx) / 2 + 20, (y + hy) / 2 + 60], [hx, hy]]);
      g += S([top, right, bot, left], WT.edge, H) + L([top, bot], WT.small, H) + L([left, right], WT.small, H) + F([[x, y - h + 12], [x + w - 10, y], [x, y + h * 1.2 - 14], [x - w + 10, y], [x, y - h + 12]], H);
      const tail = k.smooth([bot, [x + 22, y + h * 1.5], [x - 8, y + h * 1.8], [x + 20, y + h * 2.05]]); g += F(tail);
      for (const t of [.35, .68, .98]) { const p = tail[Math.floor(t * (tail.length - 1))]; g += S([[p[0] - 13, p[1] - 8], [p[0] + 13, p[1] + 8], [p[0] + 13, p[1] - 8], [p[0] - 13, p[1] + 8]], WT.small, H); }
      return g + decor(x, y, w, h);
    };
    // one finished flag-kite to copy: Oakfield's leaf
    s += kite(210, 380, 112, 122, 268, 934, (x, y) => B([[x, y - 58], [x + 24, y - 30], [x + 16, y - 20], [x + 34, y - 6], [x + 14, y + 2], [x, y + 26], [x - 14, y + 2], [x - 34, y - 6], [x - 16, y - 20], [x - 24, y - 30]], WT.bold) + L([[x, y - 46], [x, y + 46]], WT.part) + F([[x, y - 20], [x + 16, y - 32]], H) + F([[x, y - 4], [x - 18, y - 16]], H));
    // half done: a wave
    s += kite(620, 420, 120, 130, 606, 938, (x, y) => L(k.smooth([[x - 66, y - 18], [x - 40, y - 36], [x - 12, y - 18], [x, y - 20]]), WT.bold) + D(k.smooth([[x, y - 20], [x + 20, y - 36], [x + 44, y - 18], [x + 66, y - 32]])) + D(k.smooth([[x - 66, y + 22], [x - 40, y + 4], [x - 12, y + 22], [x + 20, y + 4], [x + 44, y + 22], [x + 66, y + 8]])));
    // blank: yours
    s += kite(410, 260, 66, 66, 446, 934, () => "") + kite(420, 590, 92, 96, 446, 934, () => "") + kite(716, 262, 50, 54, 606, 938, () => "");
    // the meadow and the fliers
    s += L(k.smooth([[55, 955], [200, 900], [400, 925], [600, 905], [795, 945]]), WT.edge);
    for (const [x, y] of [[90, 975], [170, 945], [330, 975], [500, 955], [650, 965], [760, 990], [80, 1012], [690, 1012]]) s += tuft(x, y, 18);
    s += flower(135, 955, 7) + flower(705, 950, 7) + flower(375, 985, 6);
    s += body(250, 870, 32, 1012) + rabbit(250, 870, 30) + body(420, 866, 32, 1012) + duck(420, 866, 32) + body(580, 872, 34, 1012) + bear(580, 872, 32);
    for (const x of [276, 446, 606]) s += C(x, x === 606 ? 938 : 934, 8, WT.bold);
    return s;
  }
};
