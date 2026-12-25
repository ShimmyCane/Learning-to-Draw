/* The Charge (rough sketch). Horses overlap so closely that they share legs. Three are drawn at the front; the ones behind are only ghosts to add. */
module.exports = {
  rc: { cat: "K", type: 90, level: 2, title: "The Charge", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const { line, solid, ribbon, earc, PREV, WT } = k;
    let s = "";

    // one horse, galloping to the right; x, y is the middle of the body, s the size
    const horse = (x, y, z, o = {}) => {
      const f = o.solid ? solid : (pts, q) => line(pts, Object.assign({ c: PREV, dash: "10 9" }, q));
      const w = o.solid ? { w: WT.part } : { w: WT.fine };
      let g = "";
      // legs first, so the body covers their tops
      g += f(ribbon([[x + 70 * z, y + 30 * z], [x + 100 * z, y + 100 * z], [x + 130 * z, y + 160 * z]], [22 * z, 15 * z, 10 * z]), w);
      g += f(ribbon([[x + 40 * z, y + 30 * z], [x + 50 * z, y + 100 * z], [x + 20 * z, y + 160 * z]], [22 * z, 15 * z, 10 * z]), w);
      g += f(ribbon([[x - 70 * z, y + 30 * z], [x - 110 * z, y + 100 * z], [x - 150 * z, y + 150 * z]], [22 * z, 15 * z, 10 * z]), w);
      g += f(ribbon([[x - 40 * z, y + 30 * z], [x - 70 * z, y + 100 * z], [x - 40 * z, y + 150 * z]], [22 * z, 15 * z, 10 * z]), w);
      // tail
      g += f(ribbon([[x - 110 * z, y - 20 * z], [x - 160 * z, y - 60 * z], [x - 185 * z, y - 20 * z]], [10 * z, 12 * z, 4 * z]), w);
      // neck and head
      g += f(ribbon([[x + 70 * z, y - 20 * z], [x + 120 * z, y - 90 * z], [x + 150 * z, y - 150 * z]], [44 * z, 34 * z, 28 * z]), w);
      g += f(ribbon([[x + 150 * z, y - 170 * z], [x + 205 * z, y - 120 * z]], [40 * z, 32 * z]), w);
      // body
      g += f(earc(x, y, 120 * z, 55 * z, 0, 360, 40), w);
      return g;
    };

    // ghosts behind (to add), drawn first
    s += horse(250, 430, 1.0);
    s += horse(480, 420, 1.0);
    s += horse(575, 400, 0.9);

    // the three at the front, overlapping so their legs meet
    s += horse(330, 640, 1.2, { solid: true });
    s += horse(520, 690, 1.2, { solid: true });
    s += horse(400, 820, 1.2, { solid: true });

    return s;
  }
};
