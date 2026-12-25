/* The Tower (rough). A great round tower, begun; its top is dotted for the child to build.
   A crane waits on the left with its hook hanging. A sun sits top right, a dotted disc for the child to pick.
   Layout (page coordinates): tower x 305-545, rim at y 450 and base at y 1000; top dotted y 300-450;
   crane mast x 130, jib y 330; sun (660,270) r 70. */
module.exports = {
  rc: { cat: "K", type: 90, level: 2, title: "The Tower", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const { solid, line, earc, dotted, circ, INK, WT } = k;
    let s = "";
    // the sun: a solid disc and a dotted ring around it (the child picks where it hangs)
    s += line(circ(660, 290, 58), { w: WT.edge, close: true, fill: "#fff" });
    s += dotted(circ(660, 290, 84), 28, 3.2);
    // the crane: mast, jib, and a hook on a rope
    s += solid([[124, 1000], [136, 1000], [136, 330], [124, 330]], { w: WT.bold, soft: false });
    s += line([[130, 330], [300, 330]], { w: WT.bold, soft: false });
    s += line([[250, 330], [250, 410]], { w: WT.part, soft: false });
    s += solid([[236, 410], [264, 410], [264, 430], [236, 430]], { w: WT.part, soft: false });
    // the tower top, not yet built: a dotted rim and dotted walls
    s += dotted(earc(425, 450, 120, 26, 0, 360), 22, 3.4);
    s += dotted([[305, 450], [305, 300], [545, 300], [545, 450]], 26, 3.4);
    // the built part: the rim and the round wall, with two ring bands to show the round form
    s += solid(earc(425, 450, 120, 26, -90, 270), { w: WT.edge });
    s += solid([[305, 450], [305, 1000], [545, 1000], [545, 450]], { w: WT.edge, soft: false });
    s += line(earc(425, 990, 120, 14, 0, 180), { w: WT.edge });
    s += line(earc(425, 560, 120, 24, 0, 180), { w: WT.part });
    s += line(earc(425, 740, 120, 24, 0, 180), { w: WT.part });
    // the ground
    s += line([[60, 1000], [790, 1000]], { w: WT.bold, soft: false });
    return s;
  }
};
