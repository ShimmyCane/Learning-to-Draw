module.exports = {
  rc: { cat: "K", type: 91, level: 2, title: "The Moustache Bridge", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const { WT } = k;
    let s = "";
    const hard = { soft: false };
    const S = (p, w = WT.part, o = {}) => k.solid(p, Object.assign({ w }, o));
    const L = (p, w = WT.part, o = {}) => k.line(p, Object.assign({ w }, o));
    const R = (x, y, X, Y, wt = WT.part) => S([[x, y], [X, y], [X, Y], [x, Y]], wt, hard);
    const C = (x, y, r, wt = WT.part) => S(k.circ(x, y, r), wt);
    const E = (x, y, rx, ry, wt = WT.part) => S(k.earc(x, y, rx, ry, -90, 270), wt);

    // two cliffs and a gap
    s += S([[50, 560], [190, 560], [205, 650], [170, 760], [200, 880], [180, 1020], [50, 1020]], WT.edge, hard);
    s += S([[800, 560], [660, 560], [645, 660], [682, 770], [650, 890], [672, 1020], [800, 1020]], WT.edge, hard);
    // the moustache spans the gap
    const half = d => S(k.ribbon([[425, 560], [425 + d * 90, 610], [425 + d * 200, 615], [425 + d * 280, 560], [425 + d * 340, 470], [425 + d * 300, 420], [425 + d * 262, 455]], [34, 68, 56, 38, 24, 14, 4]), WT.edge);
    s += half(-1) + half(1);
    for (const d of [-1, 1]) s += L([[425 + d * 20, 565], [425 + d * 110, 620], [425 + d * 220, 605]], WT.part) + L([[425 + d * 40, 595], [425 + d * 120, 650], [425 + d * 190, 645]], WT.small);
    // water far below
    for (const y of [925, 975]) { const p = []; for (let x = 215, i = 0; x <= 635; x += 52.5, i++) p.push([x, y + (i % 2 ? -18 : 0)]); s += L(p, WT.part); }

    return s;
  }
};
