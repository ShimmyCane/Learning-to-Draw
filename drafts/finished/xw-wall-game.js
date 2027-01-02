// Take Down the Wall (draft).
module.exports = {
  rc: { cat: "K", type: 312, level: 2, title: "Take Down the Wall", how: "", inspired: "Expansion Wars" },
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
    s += k.text(425, 216, "Take turns. Turn one brick into a garden.", { size: 22, anchor: "middle" }) + k.text(425, 244, "When the wall is gone, you both win.", { size: 22, anchor: "middle" });
    s += cloud(120, 300, 48) + cloud(720, 290, 44);
    // two old towers, already turning into homes
    for (const x of [100, 750]) {
      s += S([[x - 40, 930], [x - 36, 400], [x + 36, 400], [x + 40, 930]], WT.edge, H) + S([[x - 44, 400], [x, 316], [x + 44, 400]], WT.edge, H);
      for (let y = 380; y > 340; y -= 13) s += F([[x - (y - 316) * .45, y], [x + (y - 316) * .45, y]], H);
      for (const y of [470, 600]) s += B([[x - 14, y + 30], [x - 14, y], [x, y - 14], [x + 14, y], [x + 14, y + 30]], WT.part) + F([[x, y - 12], [x, y + 28]], H) + S([[x - 20, y + 30], [x + 20, y + 30], [x + 16, y + 42], [x - 16, y + 42]], WT.small, H) + flower(x - 9, y + 25, 5) + flower(x + 9, y + 25, 5);
      s += B([[x - 16, 928], [x - 16, 866], [x, 848], [x + 16, 866], [x + 16, 928]], WT.bold) + E(x + 7, 892, 3);
    }
    // the wall: forty bricks
    let n = 0;
    for (let r = 0; r < 8; r++) { const y = 390 + r * 66, odd = r % 2, w = odd ? 114 : 114; for (let i = 0; i < (odd ? 4 : 5); i++) { const x = 140 + (odd ? 57 : 0) + i * 114, ww = Math.min(w, 710 - x); s += S([[x + 2, y + 2], [x + ww - 2, y + 2], [x + ww - 2, y + 62], [x + 2, y + 62]], WT.bold, H); if (n++ % 3 === 0) s += F([[x + 12, y + 50], [x + 26, y + 50]], H) + F([[x + 18, y + 44], [x + 34, y + 44]], H); } if (odd) s += S([[142, y + 2], [195, y + 2], [195, y + 62], [142, y + 62]], WT.bold, H) + S([[655, y + 2], [708, y + 2], [708, y + 62], [655, y + 62]], WT.bold, H); }
    // one example brick already changed
    s += flower(190, 872, 8) + flower(222, 888, 7) + tuft(166, 912) + tuft(245, 912, 16);
    // ground, a wheelbarrow of bricks, two helpers
    s += L([[55, 930], [795, 930]], WT.edge, H);
    for (let x = 70; x < 790; x += 70) s += tuft(x + 12, 930, 12);
    s += S([[300, 952], [420, 952], [400, 994], [322, 994]], WT.bold, H) + C(322, 1002, 14, WT.bold) + L([[420, 952], [460, 944]], WT.bold, H) + S([[318, 936], [356, 936], [356, 952], [318, 952]], WT.part, H) + S([[360, 930], [398, 934], [396, 952], [358, 950]], WT.part, H);
    s += body(190, 964, 22, 1014) + bear(190, 964, 22) + body(600, 972, 19, 1014) + rabbit(600, 972, 19) + S([[630, 972], [660, 966], [664, 1000], [636, 1002]], WT.bold, H) + F([[660, 970], [682, 952]], H);
    return s;
  }
};
