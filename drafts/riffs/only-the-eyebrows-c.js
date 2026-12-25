// The Eyebrow Shop (riff sketch).
module.exports = {
  rc: { cat: "K", type: 92, level: 2, title: "The Eyebrow Shop", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const { WT } = k;
    let s = "";
    const S = (p, w = WT.part, o = {}) => k.solid(p, Object.assign({ w }, o));
    const L = (p, w = WT.part, o = {}) => k.line(p, Object.assign({ w }, o));
    const hard = { soft: false };
    const box = (x, y, w, h) => [[x, y], [x + w, y], [x + w, y + h], [x, y + h], [x, y]];
    // one big customer, and pairs of brows to cut out and try on
    s += S(k.circ(195, 450, 40), WT.edge) + S(k.circ(655, 450, 40), WT.edge);
    s += S(k.earc(425, 450, 220, 245, 0, 360), WT.edge);
    s += S([[215, 340], [260, 230], [350, 200], [425, 250], [500, 195], [600, 240], [638, 345], [520, 290], [425, 310], [320, 290], [215, 340]], WT.edge);
    s += S(k.circ(345, 455, 30), WT.part) + S(k.circ(505, 455, 30), WT.part) + k.dot(345, 458, 12, k.INK) + k.dot(505, 458, 12, k.INK);
    s += S(k.ribbon([[425, 470], [405, 540], [440, 545]], [6, 14, 8]), WT.part);
    s += L([[360, 610], [425, 620], [490, 610]], WT.bold);
    // the cut-out strips
    const cards = [[60, 735], [435, 735], [60, 885], [435, 885]];
    cards.forEach(([x, y]) => s += L(box(x, y, 355, 130), WT.small, { soft: false, dash: "14 10" }));
    const pair = (i, f) => { const [x, y] = cards[i]; return f(x + 100, y + 65, 1) + f(x + 255, y + 65, -1); };
    // thick and cross
    s += pair(0, (x, y, d) => S([[x - 55 * d, y - 30], [x + 55 * d, y + 5], [x + 48 * d, y + 30], [x - 55 * d, y], [x - 55 * d, y - 30]], WT.edge, hard));
    // fluffy
    s += pair(1, (x, y) => S(k.circ(x - 30, y + 5, 24), WT.part) + S(k.circ(x + 30, y + 5, 24), WT.part) + S(k.circ(x, y - 7, 30), WT.part));
    // two empty strips: invent your own
    return s;
  }
};
