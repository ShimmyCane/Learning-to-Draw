/* Riff: The Missing Pieces */
module.exports = {
  rc: { cat: "K", type: 93, level: 2, title: "The Missing Pieces", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const { WT, INK, PREV } = k;
    let s = "";
    const S = (p, w = WT.edge, o = {}) => k.solid(p, Object.assign({ w }, o));
    const L = (p, w = WT.part, o = {}) => k.line(p, Object.assign({ w }, o));
    const H = { soft: false };
    const C = (x, y, r) => k.circ(x, y, r, 40);
    // a gear elephant with three holes, and a box of spare parts to choose from
    const hole = p => L(p, WT.part, { close: true, dash: "11 9", soft: false });
    // legs, body, head, trunk, tail
    for (const x of [320, 640]) s += S([[x, 600], [x + 80, 600], [x + 80, 750], [x, 750]], WT.edge, H);
    s += L([[730, 390], [775, 470], [770, 550]], WT.bold) + S([[752, 545], [792, 545], [775, 600]], WT.part, H);
    s += S([[250, 330], [330, 260], [660, 260], [740, 350], [740, 640], [250, 640]], WT.edge);
    s += S([[90, 640], [80, 560], [95, 420], [120, 300], [200, 250], [300, 290], [310, 430], [240, 490], [170, 480], [150, 570], [160, 640]], WT.edge);
    s += S([[240, 290], [330, 300], [370, 390], [310, 470], [240, 420]], WT.edge);
    s += S(C(170, 350, 22), WT.part) + k.dot(166, 352, 10, INK);
    s += S([[180, 470], [200, 540], [225, 475]], WT.part, H);
    // holes
    s += hole(C(495, 420, 95)) + S(C(495, 420, 14), WT.part);
    s += hole([[610, 510], [710, 510], [710, 610], [610, 610]]);
    s += hole([[350, 620], [415, 510], [480, 620]]);
    // parts box
    s += L([[60, 790], [790, 790], [790, 1015], [60, 1015], [60, 790]], WT.bold, H);
    s += S(k.gearPts(165, 902, 70, 12), WT.edge, H) + S(C(165, 902, 20), WT.part);
    s += S([[280, 960], [345, 840], [410, 960]], WT.edge, H) + S(C(345, 920, 15), WT.part);
    s += S([[450, 855], [550, 855], [550, 955], [450, 955]], WT.edge, H) + L([[450, 855], [550, 955]], WT.part, H) + L([[550, 855], [450, 955]], WT.part, H);
    s += S(k.starPts(680, 905, 90, 42), WT.edge, H);
    return s;
  }
};
