// Who Is in the Fog? (draft).
module.exports = {
  rc: { cat: "K", type: 325, level: 1, title: "Who Is in the Fog?", how: "", inspired: "Expansion Wars" },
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
    const puff = (x, y, w, h) => { const n = Math.max(3, Math.round(w / 86)), r = w / n / 2, p = []; for (let i = 0; i < n; i++) { const cx = x - w / 2 + r * (2 * i + 1), up = h * (.55 + .45 * Math.sin(Math.PI * (i + .5) / n)); p.push(...k.earc(cx, y - h * .2, r, up * .8, 180, 360, 10)); } for (let i = n - 1; i >= 0; i--) p.push(...k.earc(x - w / 2 + r * (2 * i + 1), y + h * .35, r, h * .45, 0, 180, 10)); p.push(p[0]); return S(p, WT.edge, H) + [-.28, .24].map(q => F(k.earc(x + q * w, y + 4, 24, 13, 180, 400))).join(""); };
    // a far tree top and moon above it all
    s += C(700, 260, 40, WT.bold) + F(k.earc(690, 250, 20, 18, 120, 250));
    // 1: antlers and eyes
    for (const f of [-1, 1]) s += R([[270 + f * 30, 420], [270 + f * 60, 330], [270 + f * 110, 280], [270 + f * 118, 228]], [13, 10, 8, 3], WT.edge) + R([[270 + f * 58, 336], [270 + f * 42, 290], [270 + f * 48, 250]], [8, 6, 2], WT.bold) + R([[270 + f * 96, 294], [270 + f * 150, 280]], [6, 2], WT.bold);
    s += puff(260, 434, 380, 56) + E(238, 428, 8) + E(292, 428, 8);
    // 2: a curly tail
    s += R([[620, 620], [690, 570], [700, 500], [640, 468], [604, 500], [620, 532], [650, 520]], [34, 28, 22, 17, 12, 8, 3]);
    for (const [x, y] of [[668, 572], [690, 522], [656, 478]]) s += F([[x - 14, y - 10], [x + 12, y + 8]], H);
    s += puff(540, 640, 420, 58);
    // 3: a trunk of a neck, webbed feet under the fog
    for (const x of [250, 340]) s += R([[x, 780], [x - 6, 840], [x - 4, 868]], [12, 11, 10], WT.bold) + S([[x - 4, 858], [x - 44, 896], [x - 20, 890], [x - 4, 906], [x + 12, 890], [x + 36, 896]], WT.edge, H) + F([[x - 4, 868], [x - 22, 888]], H) + F([[x - 4, 868], [x + 16, 888]], H);
    s += puff(296, 790, 400, 58);
    // 4: long ears behind a low bank
    for (const f of [-1, 1]) s += R([[650 + f * 22, 920], [650 + f * 44, 840], [650 + f * 40, 764]], [18, 25, 6]) + F([[650 + f * 30, 896], [650 + f * 42, 840], [650 + f * 40, 796]]);
    s += puff(640, 934, 270, 44) + E(624, 928, 6) + E(664, 928, 6);
    // one begun, to show how
    s += D(k.smooth([[170, 478], [180, 550], [230, 578], [290, 578], [350, 548], [358, 478]]), 14) + D([[205, 578], [196, 660]]) + D([[310, 578], [320, 660]]);
    for (const [x, y] of [[90, 1000], [150, 975], [460, 990], [760, 1000], [90, 620], [760, 760]]) s += tuft(x, y, 20);
    s += D(k.earc(640, 780, 90, 40, 180, 360), 13);
    return s;
  }
};
