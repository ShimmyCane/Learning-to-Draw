// The Clockwork Egg (rough sketch, riff).
module.exports = {
  rc: { cat: "K", type: 93, level: 2, title: "The Clockwork Egg", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const { WT } = k;
    let s = "";
    const S = (p, w = WT.part, o = {}) => k.solid(p, Object.assign({ w }, o));
    const L = (p, w = WT.part, o = {}) => k.line(p, Object.assign({ w }, o));
    const hard = { soft: false };
    // three-panel comic: wound egg, cracking egg, then the child's hatchling
    const box = (x, y, w, h) => L([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], WT.bold, { soft: false, close: true });
    s += box(60, 200, 355, 340) + box(435, 200, 355, 340) + box(60, 560, 730, 455);
    const egg = (cx, cy) => S([[cx, cy - 120], [cx + 70, cy - 80], [cx + 95, cy + 20], [cx + 60, cy + 90], [cx, cy + 108], [cx - 60, cy + 90], [cx - 95, cy + 20], [cx - 70, cy - 80]], WT.edge, { close: true });
    const key = (x, y) => S([[x, y - 8], [x + 45, y - 8], [x + 45, y + 8], [x, y + 8]], WT.bold, hard) + S(k.circ(x + 68, y - 22, 24), WT.bold) + S(k.circ(x + 68, y + 22, 24), WT.bold);
    s += key(318, 385) + egg(225, 385);
    s += S(k.gearPts(225, 400, 42, 10), WT.part, hard) + S(k.circ(225, 400, 12));
    // cracked: a beak and eyes peeping out
    s += egg(612, 385);
    s += L([[519, 390], [550, 365], [578, 400], [612, 362], [645, 400], [678, 366], [706, 392]], WT.bold, hard);
    s += k.dot(590, 335, 10, k.INK) + k.dot(635, 335, 10, k.INK);
    s += S([[598, 352], [628, 352], [613, 376]], WT.part, hard);
    s += k.text(78, 238, "1", { size: 30, weight: 700 }) + k.text(453, 238, "2", { size: 30, weight: 700 }) + k.text(78, 600, "3", { size: 30, weight: 700 });
    // panel 3: just the broken shell halves at the sides
    s += S([[90, 990], [85, 900], [115, 930], [140, 890], [165, 935], [200, 910], [190, 970], [150, 995]], WT.edge, hard);
    s += S([[650, 995], [640, 930], [675, 950], [700, 915], [725, 955], [765, 925], [755, 980], [710, 1000]], WT.edge, hard);
    s += S(k.gearPts(720, 620, 28, 8), WT.part, hard);
    return s;
  }
};
