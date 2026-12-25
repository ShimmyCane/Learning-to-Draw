/* ROUGH: The Story Sword (LD-K-rough). A huge blade, finished with pictures at the top, bare and dotted below. */
module.exports = {
  rc: { cat: "K", type: 90, level: 2, title: "The Story Sword", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    let s = "";
    const { line, solid, dot, dotted, earc, circ, WT } = k;
    // the blade: wide, tip at the top; the smith stopped at the middle line
    const TOP = [[425, 215], [478, 300], [512, 380], [512, 560]];
    const LEFT = [[338, 380], [338, 300], [372, 215]];
    s += line([[425, 215], [478, 300], [512, 380], [512, 880], [338, 880], [338, 380], [372, 300], [425, 215]], { w: WT.edge, close: true, fill: "#fff", soft: false });
    // the finished top half: two framed pictures and a band of waves
    s += line(circ(425, 320, 34), { w: WT.bold });
    s += line([[405, 318], [420, 330], [446, 306]], { w: WT.small, soft: false });
    s += line([[370, 420], [480, 420], [480, 520], [370, 520], [370, 420]], { w: WT.bold, soft: false });
    s += line([[388, 500], [412, 462], [432, 486], [452, 456], [466, 500]], { w: WT.part, soft: false });
    s += dot(455, 440, 7, k.INK);
    // the stop: a ragged line where the smith put the hammer down
    s += line([[338, 560], [362, 548], [384, 566], [408, 550], [430, 568], [458, 552], [484, 566], [512, 556]], { w: WT.bold, soft: false });
    // the bare half: a dotted outline and empty frames to fill
    s += dotted([[338, 580], [338, 880]], 22);
    s += dotted([[512, 580], [512, 880]], 22);
    s += dotted([[372, 620], [480, 620], [480, 720], [372, 720], [372, 620]], 22);
    s += dotted([[372, 760], [480, 760], [480, 860], [372, 860], [372, 760]], 22);
    // the crossguard, grip and pommel
    s += line([[290, 880], [560, 880]], { w: WT.edge, soft: false });
    s += line([[410, 880], [410, 978], [440, 978], [440, 880]], { w: WT.bold, soft: false });
    s += solid(circ(425, 1000, 20), { w: WT.part });
    // the smith, large, kneeling at the left with the hammer put down
    s += solid(circ(148, 800, 46), { w: WT.edge });
    s += line([[118, 848], [100, 930], [84, 1008], [200, 1008], [190, 930], [176, 850]], { w: WT.edge, close: true, fill: "#fff", soft: false });
    s += line([[176, 880], [236, 948], [268, 1000]], { w: WT.bold, soft: false });
    s += line([[252, 1000], [290, 1000], [286, 984], [256, 984]], { w: WT.bold, close: true, fill: "#fff", soft: false });
    return s;
  }
};
