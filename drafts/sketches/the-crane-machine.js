// The Crane Machine (rough sketch). A crane standing tall. Left of the split line: feathers. Right: a gear and levers.
module.exports = {
  rc: { cat: "K", type: 90, level: 2, title: "The Crane Machine", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const { WT } = k;
    let s = "";
    const S = (p, w = WT.part, o = {}) => k.solid(p, Object.assign({ w }, o));
    const L = (p, w = WT.part, o = {}) => k.line(p, Object.assign({ w }, o));
    const hard = { soft: false };
    // far leg first
    s += L([[470, 700], [486, 830], [500, 960], [480, 1000]], WT.edge);
    s += L([[460, 1000], [500, 1000]], WT.part);
    // near leg: a jointed rod with a knee
    s += L([[392, 690], [372, 820], [396, 960], [372, 1000]], WT.edge);
    s += L([[346, 1000], [398, 1000]], WT.part);
    // tail: one closed feathered shape
    s += S([[334, 580], [256, 548], [196, 596], [218, 652], [330, 650]], WT.edge);
    // neck and head: a closed tube with a long beak
    s += S(k.ribbon([[452, 540], [478, 440], [500, 330]], [42, 26, 18]), WT.edge);
    s += S([[500, 300], [510, 270], [560, 290], [640, 326], [560, 334], [524, 332]], WT.part, hard);
    s += k.dot(516, 305, 5, k.INK);
    // body: one heavy outline
    s += S([[330, 566], [400, 500], [500, 510], [566, 584], [548, 652], [458, 706], [360, 690], [320, 630]], WT.edge, { soft: true });
    // the split: feathers on the left, machine on the right, the line between them a curve
    s += L([[442, 506], [458, 600], [440, 700]], WT.bold);
    // left: feathers as overlapping scallops along the lower edge
    for (const x of [350, 390, 424]) s += L(k.earc(x, 662, 26, 22, 0, 180), WT.part);
    s += L(k.earc(372, 600, 40, 30, 180, 330), WT.part);
    // right: a gear turned by a crank rod, and a lever running up the neck
    s += S(k.gearPts(506, 606, 52, 12), WT.part, hard);
    s += k.solid(k.circ(506, 606, 16), { w: WT.part });
    s += L([[506, 606], [560, 700], [600, 760]], WT.bold);
    s += L([[490, 530], [480, 430]], WT.part);
    return s;
  }
};
