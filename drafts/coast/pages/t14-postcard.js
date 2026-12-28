module.exports = function (c) {
  const { L, num, scallop, mussel, star5, sprig } = c;
  return {
    rc: { level: 3, title: "Our Day by the Sea", how: "Draw your best part", inspired: "the whole day", about: "First, next, last: draw three things, then one big memory to keep." },
    draw() {
    let s = L([[50, 200], [800, 200], [800, 760], [50, 760]], "edge", { close: true, soft: false }) + L([[64, 214], [786, 214], [786, 746], [64, 746]], "fine", { close: true, soft: false });
    s += scallop(100, 735, 30, -20) + star5(752, 250, 28, 14) + sprig([[68, 320], [90, 270], [140, 232], [200, 226]], 22, 5) + mussel(742, 722, 0.55, -20);
    [50, 305, 560].forEach((x, i) => { s += L([[x, 790], [x + 240, 790], [x + 240, 1015], [x, 1015]], "part", { close: true, soft: false }) + num(x + 26, 816, i + 1); });
    return s;
    }
  };
};
