/* Wrong Holiday (rough). Penguin on a hot dune, lion on an ice floe. The child draws what each needs. */
module.exports = {
  rc: { cat: "K", type: 241, level: 1, title: "Wrong Holiday", how: "", inspired: "Felix Continents" },
  draw(k) {
    const { line, solid, earc, circ, smooth, dotted, dot, INK, WT } = k;
    let s = "";
    // hot half, top
    for (let a = 0; a < 360; a += 36) { const c = Math.cos(a * Math.PI / 180), n = Math.sin(a * Math.PI / 180); s += line([[692 + 62 * c, 272 + 62 * n], [692 + 80 * c, 272 + 80 * n]], { w: WT.bold }); }
    s += solid(circ(692, 272, 48, 40), { w: WT.edge });
    s += line(smooth([[55, 540], [180, 500], [300, 520], [450, 575], [620, 540], [795, 560]]), { w: WT.edge });
    s += line(smooth([[330, 538], [420, 515], [520, 505], [620, 540]]), { w: WT.part });
    // penguin, flopped and sweating
    const X = 250, Y = 505;
    s += solid(smooth([[X - 70, Y - 20], [X - 88, Y - 110], [X - 50, Y - 205], [X, Y - 228], [X + 50, Y - 205], [X + 88, Y - 110], [X + 70, Y - 20], [X, Y - 4], [X - 70, Y - 20]]), { w: WT.edge });
    s += solid(smooth([[X - 48, Y - 30], [X - 62, Y - 105], [X - 30, Y - 172], [X, Y - 156], [X + 30, Y - 172], [X + 62, Y - 105], [X + 48, Y - 30], [X, Y - 18], [X - 48, Y - 30]]), { w: WT.part });
    s += solid(smooth([[X - 80, Y - 130], [X - 132, Y - 86], [X - 136, Y - 62], [X - 80, Y - 78]]), { w: WT.bold });
    s += solid(smooth([[X + 80, Y - 130], [X + 132, Y - 86], [X + 136, Y - 62], [X + 80, Y - 78]]), { w: WT.bold });
    [-1, 1].forEach(g => s += solid(earc(X + g * 46, Y - 2, 40, 15, 0, 360, 30), { w: WT.bold }));
    [-1, 1].forEach(g => { s += line(earc(X + g * 24, Y - 188, 13, 8, 195, 345, 8), { w: WT.part }); s += dot(X + g * 24, Y - 184, 5, INK); });
    s += solid(smooth([[X - 20, Y - 166], [X, Y - 172], [X + 20, Y - 166], [X, Y - 150], [X - 20, Y - 166]]), { w: WT.part });
    s += solid(smooth([[X - 8, Y - 154], [X - 10, Y - 134], [X, Y - 126], [X + 10, Y - 134], [X + 8, Y - 154]]), { w: WT.part });
    const drop = (x, y, r) => solid(smooth([[x, y - r * 2], [x + r, y], [x, y + r], [x - r, y], [x, y - r * 2]]), { w: WT.part });
    s += drop(X - 108, Y - 200, 10) + drop(X + 104, Y - 214, 12) + drop(X + 126, Y - 168, 8);
    // a start for shade
    s += dotted([[430, 540], [448, 330]], 18, 2.4);
    // cold half, bottom
    s += line(smooth([[55, 640], [180, 620], [300, 655], [450, 635], [600, 660], [795, 632]]), { w: WT.part });
    const flake = (x, y, r) => [0, 60, 120].map(a => { const c = Math.cos(a * Math.PI / 180) * r, n = Math.sin(a * Math.PI / 180) * r; return line([[x - c, y - n], [x + c, y + n]], { w: WT.part, soft: false }); }).join("");
    s += flake(110, 700, 18) + flake(232, 675, 12) + flake(170, 790, 10) + flake(748, 690, 16) + flake(322, 720, 9);
    // floe and water
    s += solid([[250, 935], [330, 908], [720, 905], [785, 935], [755, 985], [700, 972], [300, 990], [262, 970]], { w: WT.edge, soft: false });
    s += line([[250, 935], [340, 950], [690, 945], [785, 935]], { w: WT.part });
    [[60, 975], [120, 1008], [640, 1012], [380, 1012]].forEach(([x, y]) => s += line(smooth([[x, y], [x + 30, y - 12], [x + 60, y], [x + 90, y - 12], [x + 120, y]]), { w: WT.part }));
    // lion, hunched and shivering
    const x = 545, y = 925;
    s += solid(smooth([[x + 70, y - 25], [x + 150, y - 15], [x + 120, y + 8], [x + 40, y + 2]]), { w: WT.bold }) + solid(circ(x + 156, y - 16, 18, 20), { w: WT.part });
    s += solid(smooth([[x - 75, y], [x - 92, y - 90], [x, y - 135], [x + 92, y - 90], [x + 75, y], [x - 75, y]]), { w: WT.edge });
    [-34, 34].forEach(d => s += solid(earc(x + d, y - 4, 28, 18, 0, 360, 24), { w: WT.bold }));
    const mane = []; for (let i = 0; i <= 36; i++) { const a = i / 36 * Math.PI * 2, r = i % 2 ? 96 : 118; mane.push([x + r * Math.cos(a), y - 160 + r * Math.sin(a)]); }
    s += solid(mane, { w: WT.edge });
    [-1, 1].forEach(g => s += solid(circ(x + g * 50, y - 217, 20, 20), { w: WT.bold }));
    s += solid(circ(x, y - 158, 68, 44), { w: WT.bold });
    [-1, 1].forEach(g => { s += line([[x + g * 38, y - 194], [x + g * 14, y - 186]], { w: WT.part }); s += dot(x + g * 24, y - 172, 6, INK); });
    s += solid([[x - 14, y - 150], [x + 14, y - 150], [x, y - 134]], { w: WT.part, soft: false });
    s += line([[x - 26, y - 112], [x - 13, y - 122], [x, y - 112], [x + 13, y - 122], [x + 26, y - 112]], { w: WT.bold, soft: false });
    [-1, 1].forEach(g => [0, 1].forEach(i => s += line(earc(x + g * (132 + i * 18), y - 150, 10, 34, g > 0 ? -60 : 120, g > 0 ? 60 : 240, 10), { w: WT.part })));
    return s;
  }
};
