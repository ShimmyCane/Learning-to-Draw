module.exports = {
  rc: { cat: "K", type: 93, level: 2, title: "Something Bit the Shield", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const { WT } = k;
    let s = "";
    const hard = { soft: false };
    const S = (p, w = WT.part, o = {}) => k.solid(p, Object.assign({ w }, o));
    const L = (p, w = WT.part, o = {}) => k.line(p, Object.assign({ w }, o));
    const R = (x, y, X, Y, wt = WT.part) => S([[x, y], [X, y], [X, Y], [x, Y]], wt, hard);
    const C = (x, y, r, wt = WT.part) => S(k.circ(x, y, r), wt);
    const E = (x, y, rx, ry, wt = WT.part) => S(k.earc(x, y, rx, ry, -90, 270), wt);

    // a huge shield with one round bite out of its side
    const rim = (i) => {
      const p = [[90 + i, 230 + i], [760 - i, 230 + i], [760 - i, 380 - i * 0.4]];
      const r = 165 + i;
      for (let j = 0; j <= 6; j++) { const a = (-90 - j * 30) * Math.PI / 180; p.push([760 + r * Math.cos(a), 545 + r * Math.sin(a)]);
        if (j < 6) { const b = (-105 - j * 30) * Math.PI / 180; p.push([760 + (r - 40) * Math.cos(b), 545 + (r - 40) * Math.sin(b)]); } }
      p.push([750 - i, 710 + i * 0.4], [660 - i, 870 - i * 0.5], [425, 1015 - i * 1.3], [190 + i, 870 - i * 0.5], [95 + i, 660]);
      return p;
    };
    s += S(rim(0), WT.edge, hard);
    s += L([[726, 345], [726, 264], [124, 264], [129, 655], [216, 857], [425, 969], [634, 857], [721, 700], [736, 682]], WT.part, hard);
    for (const [x, y] of [[107, 247], [425, 247], [743, 247], [108, 450], [112, 650], [250, 910], [600, 910], [425, 995]]) s += k.dot(x, y, 8, k.INK);
    // the tooth it left behind
    s += S([[625, 545], [690, 515], [685, 580]], WT.bold, hard);

    return s;
  }
};
