/* India Sets Sail (rough sketch). A whole land sailing north like a ship, with an enormous blank sail. Draw the sail, the crew and who swims below. */
module.exports = {
  rc: { cat: "K", type: 212, level: 2, title: "India Sets Sail", how: "", inspired: "Felix Continents" },
  draw(k) {
    const { line, solid, ribbon, circ, earc, dot, dotted, text, WT, INK, PREV } = k;
    let s = "";
    const panda = (x, y, r) => { let g = "";
      for (const d of [-1, 1]) g += solid(circ(x + d * r * .72, y - r * .72, r * .34), { w: WT.edge });
      g += solid(earc(x, y, r, r * .9, 0, 360, 36), { w: WT.bold });
      for (const d of [-1, 1]) { g += solid(earc(x + d * r * .38, y - r * .05, r * .23, r * .3, 0, 360, 20), { w: WT.edge }); g += dot(x + d * r * .34, y - r * .08, r * .09, INK); }
      g += solid(earc(x, y + r * .34, r * .15, r * .1, 0, 360, 14), { w: WT.edge });
      g += line([[x - r * .22, y + r * .55], [x, y + r * .62], [x + r * .22, y + r * .55]], { w: WT.part });
      return g; };
    const sm = k.smooth;
    s += line([[318, 640], [325, 250]], { w: WT.edge, soft: false }) + line([[338, 640], [342, 250]], { w: WT.edge, soft: false });
    s += solid(sm([[150, 300], [320, 280], [500, 300]]).concat(sm([[500, 300], [580, 420], [500, 560]]), sm([[500, 560], [320, 530], [150, 560]]), sm([[150, 560], [215, 430], [150, 300]])), { w: WT.edge, soft: false });
    s += solid([[325, 250], [410, 232], [385, 252], [412, 272], [325, 278]], { w: WT.part });
    // the land that is the ship
    s += solid(sm([[75, 640], [180, 620], [300, 650], [420, 625], [545, 640]]).concat(sm([[545, 640], [500, 745], [390, 805], [220, 800], [110, 730], [75, 640]])), { w: WT.edge, soft: false });
    s += line([[95, 682], [200, 668], [320, 695], [440, 672], [528, 682]], { w: WT.part }) + line([[132, 738], [240, 728], [350, 752], [490, 730]], { w: WT.part });
    for (const [x, y] of [[110, 605], [490, 598]]) { s += solid(ribbon([[x, y + 30], [x + 4, y - 5], [x, y - 30]], [9, 7, 5]), { w: WT.part }); for (const [dx, dy] of [[-45, -18], [-28, -55], [25, -58], [46, -22]]) s += solid(ribbon([[x, y - 30], [x + dx * .6, y + dy - 14], [x + dx, y + dy + 4]], [4, 12, 2]), { w: WT.part }); }
    // Asia waits, with a panda
    s += solid([[800, 390], [690, 405], [655, 470], [675, 520], [640, 600], [668, 700], [645, 800], [800, 825]], { w: WT.edge });
    s += solid(earc(735, 372, 46, 40, 0, 360, 30), { w: WT.bold }) + solid(ribbon([[705, 355], [665, 320], [650, 278]], [16, 15, 14]), { w: WT.edge }) + panda(735, 300, 52);
    // old-map wind head
    const puff = []; for (let i = 0; i <= 20; i++) { const a = i / 20 * 6.2832, q = i % 2 ? 58 : 47; puff.push([112 + Math.cos(a) * q, 870 + Math.sin(a) * q]); }
    s += solid(puff, { w: WT.part }) + solid(circ(112, 874, 38), { w: WT.bold });
    s += line([[92, 862], [102, 856], [112, 862]], { w: WT.part }) + line([[122, 860], [132, 854], [142, 862]], { w: WT.part }) + solid(circ(132, 890, 9), { w: WT.part });
    for (const d of [0, 22]) s += line([[160, 880 + d], [220, 868 + d], [262, 880 + d], [285, 862 + d]], { w: WT.part });
    // water, and one coil of something started
    for (const [x, y] of [[90, 815], [200, 830], [310, 822], [420, 832], [530, 812], [600, 835]]) s += line([[x - 35, y], [x, y - 16], [x + 35, y]], { w: WT.bold });
    s += solid(ribbon([[420, 960], [455, 900], [500, 892], [540, 920], [552, 960]], [24, 22, 20, 18, 16]), { w: WT.bold });
    s += line([[370, 962], [620, 962]], { w: WT.part });
    return s;
  }
};
