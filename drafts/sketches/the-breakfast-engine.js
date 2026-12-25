// Rough sketch: The Breakfast Engine. A heart gear drives a belt that lifts a boot and a bucket; toast waits at the far end.
module.exports = {
  rc: { cat: "K", type: 93, level: 2, title: "The Breakfast Engine", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const { WT } = k;
    let s = "";
    const S = (p, w = WT.edge, o = {}) => k.solid(p, Object.assign({ w }, o));
    const L = (p, w = WT.part, o = {}) => k.line(p, Object.assign({ w }, o));
    const hard = { soft: false };
    // the heart gear, large, on the left
    s += S(k.gearPts(215, 430, 130, 16), WT.edge, hard) + S(k.heartPts(215, 430, 92), WT.part) + k.dot(215, 430, 8, k.INK);
    // the far pulley, on the right
    s += S(k.circ(600, 430, 80, 40), WT.edge) + k.dot(600, 430, 8, k.INK);
    // the belt: two long lines around both wheels
    s += L([[215, 300], [600, 350]], WT.edge, hard) + L([[215, 560], [600, 510]], WT.edge, hard);
    // the boot, hanging from the belt by a rope
    s += L([[400, 325], [400, 470]], WT.part, hard);
    s += S([[360, 470], [440, 470], [440, 540], [500, 585], [500, 630], [360, 630]], WT.edge, hard);
    // the bucket, hanging off the far side
    s += L([[560, 480], [560, 560]], WT.part, hard);
    s += S([[520, 560], [600, 560], [588, 660], [532, 660]], WT.edge, hard) + L([[520, 560], [600, 560]], WT.part, hard);
    // the lever from the bucket to the toast
    s += L([[560, 660], [560, 740], [690, 790]], WT.bold, hard);
    // the toast, far end, bottom right: a big slice, crust as a thick edge
    s += S([[580, 1000], [580, 830], ...k.earc(685, 830, 105, 62, 180, 360), [790, 830], [790, 1000]], WT.edge);
    s += L(k.earc(685, 830, 80, 40, 180, 360), WT.small);
    // a few dotted crumbs marking the path to the toast
    for (const [x, y] of [[480, 860], [520, 900], [470, 940]]) s += k.dot(x, y, 4, k.TRACE);
    return s;
  }
};
