/* ROUGH: Funny Noses (LD-K-rough). Four big profiles in a 2 x 2 grid; the nose is left out. */
module.exports = {
  rc: { cat: "K", type: 90, level: 2, title: "Funny Noses", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    let s = "";
    const { line, solid, dot, dotted, earc, circ, WT } = k;
    // one profile, facing right, origin at the middle of the face; flip for a face facing left
    const face = (cx, cy, flip) => {
      const P = (x, y) => [cx + flip * x, cy + y];
      const map = pts => pts.map(p => P(p[0], p[1]));
      let o = "";
      // the back of the head and the top of the forehead, down to the brow
      o += line(map([[-30, 210], [-112, 120], [-120, -20], [-86, -150], [-10, -208], [60, -190], [96, -122], [104, -60]]), { w: WT.edge, soft: false });
      // the forehead stops at the brow: a dotted line shows where the nose should go, not drawn
      o += dotted(map([[104, -60], [112, -20], [124, 20]]), 18, 3);
      // from the upper lip, round the lips and the chin, to the neck
      o += line(map([[124, 30], [116, 50], [126, 72], [112, 90], [118, 104], [96, 128], [102, 168], [72, 196], [36, 214]]), { w: WT.edge, soft: false });
      // eye and ear, big and simple
      o += solid(circ(...P(40, -60), 14), { w: WT.bold });
      o += dot(...P(42, -60), 5, k.INK);
      o += line(map([[-22, -10], [-40, 18], [-18, 40], [-6, 26]]), { w: WT.bold, soft: false });
      return o;
    };
    s += face(260, 440, 1) + face(590, 440, -1);
    s += face(260, 790, -1) + face(590, 790, 1);
    return s;
  }
};
