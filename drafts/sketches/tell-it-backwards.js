/* Tell It Backwards (rough). Four frames numbered 4 3 / 2 1 in reading order.
   Frame 4: an egg in a nest. Frame 3: an egg cracking, a chick's head out.
   Frame 2: a small chick. Frame 1: a chicken wearing a crown (the ending).
   Frames: top row y 220-600, bottom row y 640-1000; columns x 60-410 and 440-790. */
module.exports = {
  rc: { cat: "K", type: 90, level: 2, title: "Tell It Backwards", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const { solid, line, rect, earc, circ, text, dot, INK, WT } = k;
    let s = "";
    const frames = [[60, 220, "4"], [440, 220, "3"], [60, 640, "2"], [440, 640, "1"]];
    frames.forEach(([x, y]) => { s += rect(x, y, 350, 380, { w: WT.bold, soft: false }); });
    frames.forEach(([x, y, n]) => { s += text(x + 36, y + 62, n, { size: 46, font: "gear", weight: 700 }); });

    // a chicken: body, head, beak, tail, legs; sc scales it, crown adds the crown
    const chicken = (cx, cy, sc, crown) => {
      let o = "";
      o += solid([[cx - 80 * sc, cy - 10 * sc], [cx - 142 * sc, cy - 80 * sc], [cx - 120 * sc, cy + 14 * sc]], { w: WT.bold, soft: false });
      o += line([[cx - 20 * sc, cy + 56 * sc], [cx - 20 * sc, cy + 104 * sc]], { w: WT.bold, soft: false });
      o += line([[cx + 22 * sc, cy + 56 * sc], [cx + 22 * sc, cy + 104 * sc]], { w: WT.bold, soft: false });
      o += solid(earc(cx, cy, 92 * sc, 62 * sc, -90, 270), { w: WT.edge });
      o += line(earc(cx - 6 * sc, cy + 4 * sc, 48 * sc, 28 * sc, 200, 330), { w: WT.part });
      o += solid(circ(cx + 70 * sc, cy - 60 * sc, 36 * sc), { w: WT.edge });
      o += solid([[cx + 102 * sc, cy - 68 * sc], [cx + 136 * sc, cy - 58 * sc], [cx + 102 * sc, cy - 48 * sc]], { w: WT.bold, soft: false });
      o += dot(cx + 80 * sc, cy - 68 * sc, 5 * sc, INK);
      if (crown) o += solid([[cx + 48 * sc, cy - 92 * sc], [cx + 50 * sc, cy - 122 * sc], [cx + 64 * sc, cy - 104 * sc], [cx + 72 * sc, cy - 126 * sc], [cx + 84 * sc, cy - 104 * sc], [cx + 92 * sc, cy - 120 * sc], [cx + 92 * sc, cy - 92 * sc]], { w: WT.bold, soft: false });
      return o;
    };

    // frame 4: an egg in a nest
    s += solid(earc(235, 400, 104, 40, 0, 180), { w: WT.bold });
    s += solid(earc(235, 380, 60, 78, -90, 270), { w: WT.edge });
    // frame 3: a chick's head poking from a cracked egg (head drawn first, egg over it)
    s += solid(circ(615, 330, 30), { w: WT.bold });
    s += solid(earc(615, 400, 70, 88, -90, 270), { w: WT.edge });
    s += line([[566, 396], [590, 420], [612, 396], [636, 420], [664, 398]], { w: WT.part, soft: false });
    // frame 2: a small chick
    s += chicken(235, 800, 0.62, false);
    // frame 1: the ending, a chicken in a crown
    s += chicken(615, 820, 1.0, true);
    return s;
  }
};
