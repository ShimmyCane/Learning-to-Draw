// Rough sketch: Next Frame, Please. A foot above a banana, a finger on a button, a mouse beside an enormous cheese. The middle is left for what comes next.
module.exports = {
  rc: { cat: "K", type: 95, level: 2, title: "Next Frame, Please", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const { WT } = k;
    let s = "";
    const S = (p, w = WT.edge, o = {}) => k.solid(p, Object.assign({ w }, o));
    const L = (p, w = WT.part, o = {}) => k.line(p, Object.assign({ w }, o));
    // the floor line
    s += L([[60, 960], [790, 960]], WT.small);
    // the banana, lying on the floor, bottom left, big and curved
    s += S([[90, 940], [150, 890], [250, 880], [330, 910], [300, 935], [220, 920], [150, 940]], WT.edge);
    s += L([[330, 910], [350, 900]], WT.part);
    // the foot, high above the banana, toes down
    s += S([[170, 500], [250, 500], [270, 560], [262, 640], [290, 690], [270, 730], [200, 730], [150, 700], [140, 620], [160, 560]], WT.edge);
    s += L([[220, 690], [226, 720]], WT.small) + L([[196, 700], [200, 728]], WT.small);
    // a finger on a button, top right: a button disc, a long finger coming in from the edge
    s += S(k.circ(640, 250, 58, 40), WT.edge) + S(k.circ(640, 250, 36, 36), WT.part);
    s += S([[790, 196], [700, 212], [680, 220], [700, 240], [790, 230]], WT.edge);
    // the enormous cheese, lower right: a wedge with holes, the mouse beside it
    s += S([[430, 960], [440, 760], [790, 640], [790, 960]], WT.edge);
    s += S(k.circ(540, 790, 26, 30), WT.part) + S(k.circ(680, 840, 19, 30), WT.part) + S(k.circ(720, 760, 12, 24), WT.small);
    // the mouse: a closed body with a big ear, sitting at the cheese's corner
    s += S([[360, 960], [372, 880], [404, 850], [440, 870], [448, 910], [440, 960]], WT.edge);
    s += S(k.circ(410, 834, 34, 36), WT.part) + k.dot(398, 828, 5, k.INK);
    // the empty middle is left blank for the child
    return s;
  }
};
