/* Eight Tailors (rough). One plain tunic cut eight ways in a 4 x 2 grid.
   Five are drawn with one cut feature each; the last three (bottom row, right) are only outlines.
   Each tunic: neck top (cx, y0), sleeves out to sleeve end, hem at y0+hem. */
module.exports = {
  rc: { cat: "K", type: 90, level: 2, title: "Eight Tailors", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const { solid, line, earc, smooth, INK, WT } = k;
    let s = "";
    // one tunic outline, cut by the parameters: sleeve length, hem length and flare
    const tunic = (cx, y0, o = {}) => {
      const se = o.sleeve || 120, hem = o.hem || 220, fl = o.flare || 60;
      return [[-28, 0], [28, 0], [70, 14], [90, se], [66, se + 2], [fl, hem], [-fl, hem], [-66, se + 2], [-90, se], [-70, 14]]
        .map(([x, y]) => [cx + x * 0.84, y0 + y]);
    };
    const drawn = (cx, y0, o, deco = "") => solid(tunic(cx, y0, o), { w: WT.edge, soft: false }) + deco;
    const outline = (cx, y0, o) => line(tunic(cx, y0, o), { w: WT.bold, close: true, soft: false });
    const cols = [160, 340, 520, 700], rows = [330, 720];
    // 1 French: a lace collar, a wide scalloped ring at the neck
    s += drawn(cols[0], rows[0], {}, line(earc(cols[0], rows[0] + 10, 46, 16, 0, 180), { w: WT.part }));
    // 2 Spanish: a bold trim band across the hem
    s += drawn(cols[1], rows[0], {}, line([[cols[1] - 60, rows[0] + 176], [cols[1] + 60, rows[0] + 176]], { w: WT.bold, soft: false }));
    // 3 Aztec: a stepped band across the chest
    s += drawn(cols[2], rows[0], {}, line([[cols[2] - 60, rows[0] + 60], [cols[2] - 30, rows[0] + 60], [cols[2] - 30, rows[0] + 76], [cols[2], rows[0] + 76], [cols[2], rows[0] + 60], [cols[2] + 60, rows[0] + 60]], { w: WT.bold, soft: false }));
    // 4 Indian: a long flowing hem, dropped in front
    s += drawn(cols[3], rows[0], { hem: 230, flare: 78 }, line(smooth([[cols[3] - 70, rows[0] + 214], [cols[3], rows[0] + 240], [cols[3] + 70, rows[0] + 214]]), { w: WT.part }));
    // 5 Japanese: wide square sleeves
    s += drawn(cols[0], rows[1], { sleeve: 170, flare: 58 });
    // 6 Chinese: a round collar and a side slit (outline only)
    s += outline(cols[1], rows[1], { hem: 230, flare: 62 });
    // 7 Persian: a long narrow sleeve, short hem (outline only)
    s += outline(cols[2], rows[1], { sleeve: 150, hem: 200, flare: 52 });
    // 8 Egyptian: a short tunic with a wide hem (outline only)
    s += outline(cols[3], rows[1], { sleeve: 110, hem: 190, flare: 84 });
    return s;
  }
};
