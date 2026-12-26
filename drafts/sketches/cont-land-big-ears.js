// The Very Big Ears (rough). Desert fox, snow fox, and one for the child.
module.exports = {
  rc: { cat: "K", type: 232, level: 2, title: "The Very Big Ears", how: "", inspired: "Felix Continents" },
  draw(k) {
    const { line, solid, dot, dotted, circ, earc, ribbon, smooth, text, WT, INK } = k;
    let s = "";
    const face = (x, y) => dot(x - 34, y - 8, 7, INK) + dot(x + 34, y - 8, 7, INK) + solid(earc(x, y + 38, 15, 11, 0, 360, 16), { w: WT.bold }) + line([[x, y + 49], [x, y + 62], [x - 18, y + 70]], { w: WT.part }) + line([[x, y + 62], [x + 18, y + 70]], { w: WT.part });
    const head = (x, y) => solid([[x, y - 72], [x + 58, y - 62], [x + 92, y - 22], [x + 122, y + 30], [x + 84, y + 30], [x + 98, y + 52], [x + 52, y + 54], [x + 18, y + 88], [x, y + 94], [x - 18, y + 88], [x - 52, y + 54], [x - 98, y + 52], [x - 84, y + 30], [x - 122, y + 30], [x - 92, y - 22], [x - 58, y - 62], [x, y - 72]], { w: WT.edge, soft: false });
    // the desert fox: enormous ears
    [-1, 1].forEach(g => {
      s += solid(smooth([[425 + g * 30, 455], [425 + g * 90, 310], [425 + g * 230, 222], [425 + g * 335, 215], [425 + g * 300, 345], [425 + g * 200, 450], [425 + g * 90, 500]]), { w: WT.edge });
      s += line(smooth([[425 + g * 85, 440], [425 + g * 150, 320], [425 + g * 290, 232], [425 + g * 240, 360], [425 + g * 140, 440]]), { w: WT.part });
    });
    s += head(425, 505) + face(425, 500);
    // the snow fox: tiny ears, a great fluffy ruff
    const ruff = []; for (let i = 0; i <= 120; i++) { const a = i * Math.PI / 60, b = 1 + 0.09 * Math.abs(Math.sin(a * 7)); ruff.push([210 + 140 * b * Math.cos(a), 812 + 140 * b * Math.sin(a)]); }
    s += solid(ruff, { w: WT.edge });
    [-1, 1].forEach(g => { s += solid([[210 + g * 34, 735], [210 + g * 72, 697], [210 + g * 90, 762]], { w: WT.edge, soft: false }); });
    s += head(210, 800) + face(210, 795);
    // the third: only a head, waiting
    s += head(620, 800) + dotted(circ(586, 792, 9, 12), 8, 1.8) + dotted(circ(654, 792, 9, 12), 8, 1.8);
    s += dotted(smooth([[560, 740], [530, 690], [550, 660]]), 14, 2.4) + dotted(smooth([[680, 740], [710, 690], [690, 660]]), 14, 2.4);
    return s;
  }
};
