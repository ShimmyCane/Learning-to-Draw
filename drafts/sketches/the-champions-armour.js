// The Champion's Armour (rough sketch). The left half of a suit, large. The mirror line is dotted; the crest above is yours.
module.exports = {
  rc: { cat: "K", type: 90, level: 2, title: "The Champion's Armour", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const { WT } = k;
    let s = "";
    const S = (p, w = WT.part, o = {}) => k.solid(p, Object.assign({ w }, o));
    const L = (p, w = WT.part, o = {}) => k.line(p, Object.assign({ w }, o));
    const hard = { soft: false };
    // the mirror line down the middle
    s += L([[425, 230], [425, 1000]], WT.small, { dash: "12 12", c: k.GUIDE });
    // the arm: a closed tube hanging from the shoulder, behind the body
    s += S(k.ribbon([[262, 650], [222, 760], [205, 880]], [40, 38, 34]), WT.part);
    // the pauldron (shoulder plate), behind the breastplate
    s += S(k.circ(262, 640, 66), WT.edge);
    s += L(k.earc(262, 640, 44, 30, -160, -20), WT.part);
    // the breastplate, one heavy outline from the neck to the waist
    s += S([[425, 620], [330, 640], [248, 662], [206, 745], [212, 852], [262, 932], [340, 966], [425, 976]], WT.edge, { soft: true });
    // bands across the plate
    s += L([[425, 762], [330, 774], [236, 760]], WT.part);
    s += L([[425, 850], [340, 860], [254, 848]], WT.part);
    // rivets along the bands
    for (const [x, y] of [[300, 790], [262, 790], [330, 884], [288, 884]]) s += k.dot(x, y, 5, k.INK);
    // the gorget (neck guard)
    s += S([[425, 560], [330, 580], [300, 622], [425, 640]], WT.part, hard);
    // the great helm: a tall dome with a visor slit; the crest space above it is left empty
    s += S([[425, 330], [330, 336], [226, 388], [182, 468], [186, 540], [250, 566], [425, 566]], WT.edge, { soft: true });
    s += L([[220, 472], [330, 462], [425, 472]], WT.bold);
    for (const [x, y] of [[246, 520], [306, 528], [366, 530]]) s += k.dot(x, y, 5, k.INK);
    return s;
  }
};
