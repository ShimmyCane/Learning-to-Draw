/* Before the Crash (rough A). Read top to bottom, the ordinary way: the same wall twice.
   Top: the wall is whole, the sky is empty: the child draws what is on its way. Bottom: the hole it made. */
module.exports = {
  rc: { cat: "K", type: 90, level: 2, title: "Before the Crash", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const { WT } = k, H = { soft: false };
    let s = "";
    const S = (p, w = WT.bold, o = H) => k.solid(p, Object.assign({ w }, o));
    const L = (p, w = WT.part, o = H) => k.line(p, Object.assign({ w }, o));
    // the same wall and flag, at height y (its top)
    const wall = y => {
      let o = S([[420, y], [420, y - 35], [480, y - 35], [480, y], [540, y], [540, y - 35], [600, y - 35], [600, y], [660, y], [660, y - 35], [720, y - 35], [720, y], [770, y], [770, y + 240], [420, y + 240]], WT.edge);
      for (const dy of [50, 190]) o += L([[420, y + dy], [770, y + dy]]);
      for (const [x, dy] of [[505, 0], [640, 0], [480, 190], [690, 190]]) o += L([[x, y + dy], [x, y + dy + 50]]);
      o += L([[740, y - 35], [740, y - 105]], WT.bold) + S([[740, y - 105], [790, y - 90], [740, y - 72]]);
      return o + L([[55, y + 240], [795, y + 240]], WT.edge);
    };
    s += S([[55, 195], [795, 195], [795, 545], [55, 545]], WT.bold) + S([[55, 625], [795, 625], [795, 1018], [55, 1018]], WT.bold);
    s += wall(295);
    for (const y of [360, 420]) s += L([[440, y], [530, y]]) + L([[660, y], [750, y]]) + L([[560, y - 25], [630, y - 25]]);
    // the big arrow: first this, then that
    s += S([[390, 550], [460, 550], [460, 582], [495, 582], [425, 622], [355, 582], [390, 582]], WT.edge);
    s += wall(750);
    // a hole the shape of a flying knight: helmet and plume, arms and legs flung out
    s += S([[572, 790], [590, 772], [584, 752], [618, 762], [622, 788], [630, 820], [678, 800], [705, 762], [738, 784], [712, 836], [650, 868], [652, 900], [695, 945], [718, 980], [672, 990], [640, 945], [598, 918], [556, 945], [524, 990], [478, 980], [502, 940], [544, 896], [546, 866], [488, 838], [452, 790], [484, 766], [520, 806], [566, 820]], WT.edge);
    // bricks knocked through
    for (const [x, y, a] of [[330, 960, 12], [268, 978, -8], [385, 930, 35], [200, 965, 25], [355, 870, -30]]) {
      const c = Math.cos(a / 57.3), n = Math.sin(a / 57.3);
      s += S([[-28, -16], [28, -16], [28, 16], [-28, 16]].map(([u, v]) => [x + u * c - v * n, y + u * n + v * c]));
    }
    for (const [a, b, c, d] of [[420, 800, 385, 780], [420, 880, 378, 884], [760, 830, 788, 815]]) s += L([[a, b], [c, d]], WT.bold);
    return s;
  }
};
