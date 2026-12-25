/* Star From a Circle (rough sketch). Compass circles are printed very lightly; the child darkens the star's lines. */
module.exports = {
  rc: { cat: "K", type: 90, level: 2, title: "Star From a Circle", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const { line, circ, dot, GUIDE, TRACE, INK, WT } = k;
    let s = "";
    const cx = 425, cy = 605, R = 300;

    // the compass circles, very light: the big one and six small ones around it
    s += line(circ(cx, cy, R, 120), { w: WT.small, c: GUIDE, soft: false });

    // the five points on the big circle
    const p = [];
    for (let i = 0; i < 5; i++) {
      const a = (-90 + i * 72) * Math.PI / 180;
      p.push([cx + R * Math.cos(a), cy + R * Math.sin(a)]);
    }
    p.forEach(([x, y]) => { s += dot(x, y, 7, TRACE); });

    // the star's five lines (point to the point two on): three already chosen to darken, two still light
    const star = [[0, 2], [2, 4], [4, 1], [1, 3], [3, 0]];
    star.forEach(([a, b], i) => {
      const dark = i < 3;
      s += line([p[a], p[b]], dark ? { w: WT.bold, soft: false } : { w: WT.small, c: GUIDE, dash: "8 10", soft: false });
    });

    return s;
  }
};
