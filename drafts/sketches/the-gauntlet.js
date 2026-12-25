module.exports = {
  rc: { cat: "K", type: 90, level: 2, title: "The Gauntlet", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    let s = "";
    const W = k.WT, palmTop = 560;
    // four fingers, each a rounded tube with five overlapping plates (smiles, like roof tiles)
    [[290, 300], [392, 250], [494, 262], [596, 320]].forEach(([cx, top]) => {
      const r = 46, cap = top + r;
      s += k.solid([[cx - r, palmTop + 40], [cx - r, cap], ...k.earc(cx, cap, r, r, 180, 360, 12), [cx + r, palmTop + 40]], { w: W.edge });
      for (let i = 1; i <= 5; i++) {
        const y = cap + i * (palmTop + 10 - cap) / 5;
        s += k.line(k.earc(cx, y, r, 18, 0, 180, 12), { w: W.part });
      }
    });
    // thumb, then the palm and the cuff
    s += k.solid(k.ribbon([[262, 740], [180, 668], [140, 566]], [44, 40, 34]), { w: W.edge });
    s += k.line(k.earc(190, 680, 40, 14, -20, 160, 10), { w: W.part });
    s += k.line(k.earc(170, 618, 36, 12, -20, 160, 10), { w: W.part });
    s += k.solid([[236, 560], [236, 790], [290, 856], [600, 856], [656, 790], [656, 560]], { w: W.edge });
    [620, 680, 740].forEach(y => { s += k.line(k.earc(446, y, 190, 20, 0, 180, 16), { w: W.part }); });
    s += k.solid([[262, 856], [262, 940], [630, 940], [630, 856]], { w: W.edge });
    [880, 910].forEach(y => { s += k.line(k.earc(446, y, 184, 12, 0, 180, 14), { w: W.part }); });
    // the child's hand: a dotted outline in the empty right-hand corner
    s += k.dotted(k.earc(732, 968, 52, 40, 0, 360, 30), 22, 3.6);
    return s;
  }
};
