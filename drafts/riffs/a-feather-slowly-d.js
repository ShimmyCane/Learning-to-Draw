// The Magic Quill (rough sketch, riff).
module.exports = {
  rc: { cat: "K", type: 93, level: 1, title: "The Magic Quill", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const { WT } = k;
    let s = "";
    const S = (p, w = WT.part, o = {}) => k.solid(p, Object.assign({ w }, o));
    const L = (p, w = WT.part, o = {}) => k.line(p, Object.assign({ w }, o));
    const hard = { soft: false };
    // a giant quill pen has begun a line that swells and thins; the child carries it on to the castle
    // the begun ribbon of ink, then its dotted way
    s += S(k.ribbon([[250, 415], [190, 500], [260, 590], [390, 570], [440, 610]], [2, 26, 4, 26, 3]), WT.bold);
    s += k.dotted(k.smooth([[440, 610], [500, 700], [420, 790], [270, 760], [190, 850], [260, 940], [420, 940], [570, 880]]), 18, 3);
    // the quill: a split-edged feather up and right, nib on the line's start
    s += S([[330, 362], [350, 300], [410, 248], [420, 285], [455, 222], [540, 196], [545, 235], [580, 192], [680, 193], [760, 205], [725, 240], [665, 250], [700, 285], [620, 335], [520, 365], [515, 330], [480, 372], [400, 375]], WT.edge, { soft: false, close: true });
    s += S(k.ribbon([[250, 415], [360, 345], [500, 280], [740, 208]], [2, 9, 6, 2]), WT.bold);
    for (const [a, b] of [[[400, 325], [420, 290]], [[440, 310], [480, 260]], [[520, 275], [548, 232]], [[590, 250], [630, 210]], [[430, 318], [470, 355]], [[510, 282], [565, 325]], [[590, 254], [645, 285]]]) s += L([a, b], WT.part, hard);
    // the little castle at the end
    s += S([[580, 1010], [580, 830], [610, 830], [610, 858], [640, 858], [640, 830], [675, 830], [675, 858], [705, 858], [705, 830], [745, 830], [745, 1010]], WT.edge, hard);
    s += S([[635, 1010], [635, 945], [662, 918], [690, 945], [690, 1010]], WT.bold, hard);
    return s;
  }
};
