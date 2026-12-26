/* The Slow Big Bump (rough sketch). A giant hand pushes the land into Asia and it folds, like a rug. A panda rides the first fold: draw the next mountains, taller. */
module.exports = {
  rc: { cat: "K", type: 214, level: 1, title: "The Slow Big Bump", how: "", inspired: "Felix Continents" },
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
    const top = [[190, 720], [300, 718], [370, 712], [425, 660], [480, 710], [530, 700], [610, 520], [690, 700], [800, 705]];
    for (const [d, w] of [[0, WT.edge], [60, WT.bold], [120, WT.bold], [180, WT.bold]]) s += solid(sm(top.map(p => [p[0], p[1] + d])).concat([[800, 945], [190, 945]]), { w, soft: false });
    s += solid(earc(610, 520, 40, 36, 0, 360, 28), { w: WT.bold }) + panda(610, 462, 58);
    // the pushing hand: a flat palm, fingers up, thumb behind
    s += solid([[50, 800], [105, 800], [105, 905], [50, 915]], { w: WT.edge, soft: false });
    s += solid(k.smooth([[90, 905], [85, 780], [95, 640], [112, 625], [128, 640], [130, 700], [135, 620], [152, 605], [168, 622], [168, 700], [175, 635], [192, 622], [207, 640], [202, 730], [215, 690], [232, 685], [240, 705], [215, 850], [180, 915], [90, 905]]), { w: WT.edge });
    s += line([[198, 760], [160, 775], [140, 820], [145, 865]], { w: WT.part });
    // one snow cap, and three empty places in the sky
    s += line([[582, 548], [598, 560], [610, 545], [624, 562], [640, 550]], { w: WT.part });
    s += line([[50, 975], [300, 968], [560, 978], [800, 970]], { w: WT.part });
    return s;
  }
};
