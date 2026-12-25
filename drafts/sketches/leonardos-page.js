/* Leonardo's Page (rough). A notebook sheet: a big flying machine fills the top,
   three empty frames wait below for the child's own sketches, a mirrored scribble runs along the foot.
   Layout (page coordinates): machine body y 370-440, wings up to y 230; frames at y 680-880;
   mirrored scribble on the axis x 425, y 930-1000. */
module.exports = {
  rc: { cat: "K", type: 90, level: 2, title: "Leonardo's Page", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const { solid, line, rect, ribbon, circ, gearPts, dotted, dot, INK, WT } = k;
    let s = "";
    // far wing first, so the near parts overlap it
    s += solid(ribbon([[455, 402], [500, 300], [600, 236]], [16, 12, 4]), { w: WT.part, soft: false });
    // the flying machine: a long body, a near wing up and forward, a tail frame
    s += solid(ribbon([[230, 436], [420, 412], [640, 380]], [24, 26, 10]), { w: WT.edge, soft: false });
    s += solid(ribbon([[430, 410], [340, 300], [220, 236]], [18, 14, 5]), { w: WT.edge, soft: false });
    s += line([[300, 430], [300, 352], [360, 340]], { w: WT.bold, soft: false });
    s += line([[600, 380], [640, 318], [690, 300]], { w: WT.bold, soft: false });
    // the pilot's seat and the gear at the tail
    s += solid(circ(410, 412, 22), { w: WT.bold });
    s += solid(gearPts(670, 440, 40, 10), { w: WT.bold });
    s += dot(670, 440, 8, INK);
    // three empty frames for the child
    const fr = [[70, 680], [330, 680], [590, 680]];
    fr.forEach(([x, y]) => { s += rect(x, y, 170, 200, { w: WT.part, soft: false, dash: "12 10" }); });
    // mirrored scribble along the foot, drawn once and reflected on the axis
    const loop = [[400, 960], [360, 930], [330, 958], [360, 990], [400, 968]];
    s += line(loop, { w: WT.part });
    s += line(loop.map(([x, y]) => [850 - x, y]), { w: WT.part });
    s += line([[425, 920], [425, 1000]], { w: WT.fine, dash: "8 8" });
    return s;
  }
};
