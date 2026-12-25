// The Champion's Plume (rough sketch, riff).
module.exports = {
  rc: { cat: "K", type: 91, level: 2, title: "The Champion's Plume", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const { WT } = k;
    let s = "";
    const S = (p, w = WT.part, o = {}) => k.solid(p, Object.assign({ w }, o));
    const L = (p, w = WT.part, o = {}) => k.line(p, Object.assign({ w }, o));
    const hard = { soft: false };
    // a great helmet; one plume feather begun, the sky above is for the rest
    // shoulders
    s += S([[110, 1015], [150, 930], [260, 885], [520, 885], [640, 930], [680, 1015]], WT.edge);
    // helmet dome and face guard, facing right
    s += S([[230, 885], [215, 720], [250, 610], [370, 555], [500, 590], [550, 680], [560, 885]], WT.edge);
    s += S([[390, 690], [640, 735], [560, 885], [390, 870]], WT.edge, hard);
    s += L([[420, 725], [570, 750]], WT.edge, hard);
    for (const x of [450, 490, 530]) s += L([[x, 795], [x - 8, 845]], WT.bold, hard);
    s += S(k.circ(385, 745, 24), WT.bold) + k.dot(385, 745, 8, k.INK);
    // plume holder
    s += S([[350, 560], [356, 510], [396, 508], [408, 560]], WT.edge, hard);
    // one huge feather sweeping back, with the splits that make it a feather
    s += S([[375, 500], [412, 440], [405, 405], [375, 418], [397, 368], [360, 292], [325, 270], [318, 305], [295, 250], [220, 210], [120, 228], [135, 262], [180, 275], [160, 298], [215, 345], [255, 362], [262, 335], [285, 400], [330, 460]], WT.edge, { soft: false, close: true });
    s += S(k.ribbon([[375, 505], [350, 380], [260, 280], [125, 232]], [11, 7, 4, 1]), WT.bold);
    for (const [a, b] of [[[355, 405], [388, 370]], [[345, 370], [300, 375]], [[310, 330], [333, 292]], [[285, 305], [240, 318]], [[245, 272], [255, 232]], [[210, 255], [172, 262]]]) s += L([a, b], WT.part, hard);
    // two bare quills waiting
    s += L([[385, 510], [440, 380], [540, 310]], WT.bold);
    s += L([[395, 510], [500, 450], [620, 450]], WT.bold);
    return s;
  }
};
