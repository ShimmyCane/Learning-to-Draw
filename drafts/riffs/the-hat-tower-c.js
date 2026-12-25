module.exports = {
  rc: { cat: "K", type: 92, level: 2, title: "Timber!", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const { WT } = k;
    let s = "";
    const hard = { soft: false };
    const S = (p, w = WT.part, o = {}) => k.solid(p, Object.assign({ w }, o));
    const L = (p, w = WT.part, o = {}) => k.line(p, Object.assign({ w }, o));
    const R = (x, y, X, Y, wt = WT.part) => S([[x, y], [X, y], [X, Y], [x, Y]], wt, hard);
    const C = (x, y, r, wt = WT.part) => S(k.circ(x, y, r), wt);
    const E = (x, y, rx, ry, wt = WT.part) => S(k.earc(x, y, rx, ry, -90, 270), wt);

    s += L([[60, 985], [790, 985]], WT.bold, hard);
    // the soldier, leaning, bottom left
    s += S([[118, 905], [158, 905], [150, 982], [105, 982]], WT.bold, hard) + S([[180, 905], [220, 905], [248, 982], [200, 982]], WT.bold, hard);
    s += S([[125, 775], [225, 775], [245, 910], [95, 910]], WT.edge, hard);
    s += S(k.ribbon([[215, 800], [285, 750], [320, 680]], [20, 17, 15]), WT.part);
    s += S(k.ribbon([[130, 800], [75, 760], [70, 690]], [20, 17, 15]), WT.part);
    s += C(175, 710, 62, WT.edge);
    s += C(160, 708, 11) + k.dot(164, 704, 5, k.INK) + C(205, 712, 11) + k.dot(209, 708, 5, k.INK);
    s += E(182, 748, 12, 15);
    // top hats toppling away in an arc
    const hat = (x, y, deg, z) => { const a = deg * Math.PI / 180, P = (u, v) => [x + z * (u * Math.cos(a) - v * Math.sin(a)), y + z * (u * Math.sin(a) + v * Math.cos(a))];
      return S([P(-48, 0), P(-48, -100), P(48, -100), P(48, 0)], WT.edge, hard) + L([P(-48, -26), P(48, -26)], WT.part, hard) + S(k.earc(0, 0, 90, 17, -90, 270).map(p => P(p[0], p[1])), WT.edge); };
    s += hat(195, 650, 14, 1) + hat(245, 525, 30, 0.95) + hat(345, 395, 52, 0.9) + hat(495, 335, 85, 0.85) + hat(640, 405, 125, 0.8) + hat(695, 560, 165, 0.8);
    // swoosh marks
    s += L([[250, 300], [330, 240], [430, 215]], WT.small) + L([[600, 250], [690, 290], [745, 365]], WT.small);

    return s;
  }
};
