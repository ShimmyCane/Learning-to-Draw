module.exports = function (c) {
  const { WT, PREV, k, scallop, limpet, star5 } = c;
  return {
    rc: { level: 2, title: "The Other Half", how: "Make it match", inspired: "Anna Atkins", about: "Atkins made a whole book of sea plants and their shapes, way back in 1843." },
    draw() {
    const clip = (id, x, y, w, h, body) => `<clipPath id="${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}"/></clipPath><g clip-path="url(#${id})">${body}</g>`;
    const fold = (x, y0, y1) => k.line([[x, y0], [x, y1]], { w: WT.small, c: PREV, dash: "4 7" });
    let s = clip("h1", 50, 195, 375, 320, scallop(425, 455, 225)) + fold(425, 200, 515);
    const bigLimp = limpet(425, 690, 4.1); s += clip("h2", 50, 540, 375, 240, bigLimp) + fold(425, 545, 780);
    s += clip("h3", 50, 790, 375, 230, star5(425, 915, 115, 0)) + fold(425, 795, 1015);
    return s;
    }
  };
};
