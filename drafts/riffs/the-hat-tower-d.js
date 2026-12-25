module.exports = {
  rc: { cat: "K", type: 93, level: 2, title: "Three Heads, No Hats", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const { WT } = k;
    let s = "";
    const hard = { soft: false };
    const S = (p, w = WT.part, o = {}) => k.solid(p, Object.assign({ w }, o));
    const L = (p, w = WT.part, o = {}) => k.line(p, Object.assign({ w }, o));
    const R = (x, y, X, Y, wt = WT.part) => S([[x, y], [X, y], [X, Y], [x, Y]], wt, hard);
    const C = (x, y, r, wt = WT.part) => S(k.circ(x, y, r), wt);
    const E = (x, y, rx, ry, wt = WT.part) => S(k.earc(x, y, rx, ry, -90, 270), wt);

    // a three headed dragon; the sky above each head is free
    const neck = p => S(k.ribbon(p, [55, 40, 32, 30]), WT.edge);
    s += neck([[340, 800], [220, 720], [180, 620], [170, 520]]);
    s += neck([[510, 800], [630, 720], [670, 620], [680, 520]]);
    s += neck([[425, 780], [405, 660], [440, 560], [425, 450]]);
    // tail, body, belly and feet
    s += S(k.ribbon([[540, 900], [660, 940], [740, 890], [755, 810]], [48, 30, 18, 8]), WT.edge);
    s += E(425, 870, 165, 120, WT.edge) + E(425, 900, 85, 82);
    for (const y of [865, 900, 935]) s += L([[355, y], [425, y + 10], [495, y]], WT.part);
    s += E(310, 985, 62, 28, WT.edge) + E(540, 985, 62, 28, WT.edge);
    const head = (x, y) => {
      let o = S([[x - 62, y - 30], [x - 30, y - 58], [x + 30, y - 58], [x + 62, y - 30], [x + 70, y + 40], [x + 35, y + 72], [x - 35, y + 72], [x - 70, y + 40]], WT.edge);
      for (const d of [-1, 1]) o += C(x + d * 28, y - 20, 17) + k.dot(x + d * 26, y - 17, 8, k.INK) + k.dot(x + d * 20, y + 28, 6, k.INK);
      o += L([[x - 40, y + 48], [x, y + 58], [x + 40, y + 48]], WT.part);
      o += S([[x - 20, y + 54], [x - 12, y + 72], [x - 4, y + 57]], WT.small, hard);
      return o;
    };
    s += head(170, 500) + head(680, 500) + head(425, 420);

    return s;
  }
};
