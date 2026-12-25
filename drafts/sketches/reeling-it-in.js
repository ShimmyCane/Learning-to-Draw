/* ROUGH: Reeling It In (LD-K-rough). One big champion leans back on a line over a floating castle. */
module.exports = {
  rc: { cat: "K", type: 90, level: 2, title: "Reeling It In", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    let s = "";
    const { line, solid, smooth, dot, dotted, ribbon, earc, circ, WT } = k;
    // the floating castle, top right: a rock base under a wall with three towers
    s += line([[430, 480], [700, 480]], { w: WT.edge, soft: false });
    s += line([[420, 470], [440, 470], [440, 330], [470, 330], [470, 300], [500, 300], [500, 330], [520, 330], [520, 230], [600, 230], [600, 330], [620, 330], [620, 300], [650, 300], [650, 330], [680, 330], [680, 470], [700, 470], [720, 480], [690, 540], [640, 560], [580, 575], [500, 570], [450, 555], [420, 500]], { w: WT.edge, close: true, fill: "#fff" });
    s += line([[535, 480], [535, 430], [585, 430], [585, 480]], { w: WT.bold, soft: false });
    // the line: from the hands, up over the castle's front edge, down the far side to a big fish
    const LINE = [[190, 600], [280, 500], [380, 400], [448, 352], [520, 395], [590, 470]];
    s += line(smooth(LINE, 6).map(p => p), { w: WT.bold });
    s += line([[590, 470], [600, 540], [598, 600]], { w: WT.bold, soft: false });
    // the fish at the end, a closed shape with a tail
    s += solid(earc(608, 650, 62, 38, 0, 360, 40), { w: WT.edge });
    s += line([[668, 650], [720, 612], [712, 650], [720, 688]], { w: WT.edge, close: true, fill: "#fff", soft: false });
    s += dot(585, 640, 6, k.INK);
    // the champion: leaning back, feet planted, all weight on the line
    const BODY = [[300, 860], [262, 760], [226, 700]];
    s += line(ribbon(BODY, [44, 62, 58]), { w: WT.edge, close: true, fill: "#fff" });
    s += solid(circ(206, 640, 50), { w: WT.edge });
    // arms: thick, straight from the shoulder up to the hands on the line
    s += line(ribbon([[236, 716], [200, 668], [176, 602]], [22, 18, 16]), { w: WT.edge, close: true, fill: "#fff" });
    // legs, braced and leaning back, one near and one far
    s += line(ribbon([[300, 860], [350, 920], [400, 975]], [38, 32, 28]), { w: WT.edge, close: true, fill: "#fff" });
    s += line(ribbon([[300, 860], [260, 920], [236, 975]], [36, 30, 26]), { w: WT.edge, close: true, fill: "#fff" });
    // the ground, and the shadow under the fish
    s += line([[60, 990], [790, 990]], { w: WT.bold, soft: false });
    s += dotted(earc(610, 760, 120, 22, 0, 360, 30), 24);
    return s;
  }
};
