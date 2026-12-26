/* Where Will the Duck Go? (rough). A great sea loop, as on an old map. The child draws more ducks and who they meet. */
module.exports = {
  rc: { cat: "K", type: 245, level: 1, title: "Where Will the Duck Go?", how: "", inspired: "Felix Continents" },
  draw(k) {
    const { line, solid, ribbon, earc, circ, smooth, dotted, dot, INK, WT } = k;
    let s = "";
    const CX = 425, CY = 630;
    const loop = (rx, ry, a0, a1) => { const p = []; for (let i = 0; i <= 80; i++) { const a = (a0 + (a1 - a0) * i / 80) * Math.PI / 180; p.push([CX + rx * Math.cos(a), CY + ry * Math.sin(a)]); } return p; };
    s += line(loop(340, 378, 0, 360), { w: WT.edge, soft: false }) + line(loop(205, 240, 0, 360), { w: WT.edge, soft: false });
    // flow curls, clockwise
    [15, 60, 105, 150, 195, 330].forEach(a => {
      const t = a * Math.PI / 180, x = CX + 272 * Math.cos(t), y = CY + 315 * Math.sin(t);
      let tx = -272 * Math.sin(t), ty = 315 * Math.cos(t); const d = Math.hypot(tx, ty); tx /= d; ty /= d;
      s += line([[x - tx * 24 - ty * 20, y - ty * 24 + tx * 20], [x + tx * 12, y + ty * 12], [x - tx * 24 + ty * 20, y - ty * 24 - tx * 20]], { w: WT.part, soft: false });
    });
    // duck on the top of the loop
    const x = 420, y = 318;
    s += solid(smooth([[x - 90, y - 40], [x - 112, y - 80], [x - 60, y - 58], [x - 10, y - 62], [x + 40, y - 50], [x + 82, y - 20], [x + 60, y + 24], [x - 20, y + 30], [x - 76, y + 8], [x - 90, y - 40]]), { w: WT.edge });
    s += solid(circ(x + 48, y - 76, 46, 40), { w: WT.edge });
    s += solid(smooth([[x + 86, y - 84], [x + 130, y - 76], [x + 122, y - 56], [x + 86, y - 58], [x + 86, y - 84]]), { w: WT.bold });
    s += dot(x + 62, y - 88, 7, INK);
    s += line(smooth([[x - 55, y - 20], [x - 20, y + 8], [x + 30, y - 8], [x - 5, y - 24], [x - 55, y - 20]]), { w: WT.bold });
    s += line(smooth([[x - 140, y + 28], [x - 95, y + 14], [x - 50, y + 32], [x, y + 18], [x + 50, y + 34], [x + 105, y + 18]]), { w: WT.bold });
    // woodblock wave in the middle
    const wave = (x, y, m) => {
      const P = p => p.map(([u, v]) => [x + u * m, y + v * m]);
      let o = solid(smooth(P([[-110, 60], [-60, 30], [-35, -35], [20, -68], [72, -50], [80, -10], [52, 4], [36, -18], [52, -32], [24, -36], [6, -6], [20, 35], [70, 55], [110, 60], [-110, 60]]), 8), { w: WT.bold });
      [[-70, 52, -20, -30], [-35, 55, 0, -20]].forEach(([a, b, c, d]) => o += line(smooth(P([[a, b], [a + 25, b - 40], [c + 20, d]])), { w: WT.small }));
      [[92, -40], [98, -14], [84, -62]].forEach(([a, b]) => o += solid(circ(x + a * m, y + b * m, 7 * m, 12), { w: WT.part }));
      return o;
    };
    s += wave(385, 545, 1);
    // penguin's island in the middle
    s += solid(smooth([[335, 740], [370, 700], [440, 690], [505, 715], [530, 742], [430, 752], [335, 740]]), { w: WT.bold });
    s += solid(smooth([[420, 705], [410, 660], [428, 624], [450, 622], [470, 660], [460, 705], [420, 705]]), { w: WT.bold });
    s += solid(earc(440, 678, 17, 24, 0, 360, 20), { w: WT.part }) + solid([[434, 645], [448, 645], [441, 655]], { w: WT.small, soft: false });
    s += dot(432, 638, 3.5, INK) + dot(450, 638, 3.5, INK);
    s += line([[360, 710], [360, 650]], { w: WT.part }) + solid([[360, 650], [396, 662], [360, 678]], { w: WT.part, soft: false });
    // whale in a corner of the sea
    const wx = 150, wy = 975;
    s += solid(smooth([[wx - 90, wy], [wx - 60, wy - 48], [wx + 20, wy - 46], [wx + 70, wy - 6], [wx + 100, wy - 40], [wx + 128, wy - 44], [wx + 110, wy - 16], [wx + 122, wy + 6], [wx + 90, wy + 2], [wx + 40, wy + 34], [wx - 50, wy + 34], [wx - 90, wy]]), { w: WT.bold });
    s += dot(wx - 56, wy - 8, 5, INK) + line(smooth([[wx - 90, wy + 6], [wx - 55, wy + 16], [wx - 25, wy + 10]]), { w: WT.part });
    s += line(smooth([[wx - 30, wy - 48], [wx - 36, wy - 80], [wx - 62, wy - 88]]), { w: WT.part }) + line(smooth([[wx - 30, wy - 48], [wx - 20, wy - 80], [wx + 6, wy - 86]]), { w: WT.part });
    // wind head, top left, blowing along the loop
    s += solid(circ(105, 245, 45, 36), { w: WT.bold });
    s += line(earc(90, 235, 9, 6, 195, 345, 8), { w: WT.part }) + line(earc(120, 235, 9, 6, 195, 345, 8), { w: WT.part });
    s += solid(circ(84, 260, 12, 16), { w: WT.small }) + solid(circ(132, 258, 10, 14), { w: WT.small }) + solid(circ(116, 268, 7, 12), { w: WT.part });
    s += line([[160, 255], [215, 232]], { w: WT.part }) + line([[162, 275], [205, 272]], { w: WT.part });
    // one duckling started
    s += dotted(circ(700, 560, 30, 30), 13, 2.2) + dotted(circ(718, 520, 19, 24), 12, 2.2);
    return s;
  }
};
