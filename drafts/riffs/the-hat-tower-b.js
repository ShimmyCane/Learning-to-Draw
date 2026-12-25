module.exports = {
  rc: { cat: "K", type: 91, level: 2, title: "The House in the Hat", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const { WT } = k;
    let s = "";
    const hard = { soft: false };
    const S = (p, w = WT.part, o = {}) => k.solid(p, Object.assign({ w }, o));
    const L = (p, w = WT.part, o = {}) => k.line(p, Object.assign({ w }, o));
    const R = (x, y, X, Y, wt = WT.part) => S([[x, y], [X, y], [X, Y], [x, Y]], wt, hard);
    const C = (x, y, r, wt = WT.part) => S(k.circ(x, y, r), wt);
    const E = (x, y, rx, ry, wt = WT.part) => S(k.earc(x, y, rx, ry, -90, 270), wt);

    // a giant top hat cut open into rooms
    s += E(425, 930, 370, 55, WT.edge);
    s += S([[205, 925], [220, 260], [630, 260], [645, 925]], WT.edge, hard);
    s += E(425, 260, 205, 34, WT.edge);
    for (const y of [480, 700]) s += L([[212, y], [638, y]], WT.edge, hard);
    // chimney and flag
    s += L([[425, 250], [425, 195]], WT.bold, hard);
    s += S([[425, 195], [500, 210], [425, 230]], WT.part, hard);
    // ladders between floors
    const ladder = (x, a, b) => { let o = L([[x, a], [x, b]], WT.part, hard) + L([[x + 40, a], [x + 40, b]], WT.part, hard); for (let y = a + 25; y < b; y += 32) o += L([[x, y], [x + 40, y]], WT.part, hard); return o; };
    s += ladder(560, 480, 700) + ladder(250, 700, 915);
    // one room started: a bed and a sleeping soldier
    s += R(240, 640, 440, 670, WT.bold) + R(240, 600, 255, 700, WT.bold) + R(425, 650, 440, 700, WT.bold);
    s += C(292, 615, 28) + S([[315, 640], [345, 605], [430, 615], [430, 640]], WT.part);
    s += L(k.earc(284, 612, 7, 5, 0, 180), WT.small) + L(k.earc(304, 612, 7, 5, 0, 180), WT.small);
    // the front door at the bottom
    s += S([[395, 920], [395, 830], [425, 800], [455, 830], [455, 920]], WT.bold) + k.dot(442, 868, 5, k.INK);

    return s;
  }
};
