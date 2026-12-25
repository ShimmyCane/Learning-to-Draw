/* The Clockwork Elephant (rough sketch). A costumed war elephant tickles its sleeping driver through the open side of the howdah. */
module.exports = {
  rc: { cat: "K", type: 90, level: 2, title: "The Clockwork Elephant", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const { line, solid, ribbon, earc, gearPts, circ, INK, PREV, WT } = k;
    let s = "";

    // ground
    s += line([[60, 962], [760, 962]], { w: WT.bold, soft: false });

    // tail, legs (behind the body)
    s += solid(ribbon([[640, 540], [700, 620], [690, 720]], [8, 6, 4]), { w: WT.part });
    [[230, 690, 920], [320, 690, 930], [500, 690, 930], [580, 690, 920]].forEach(([x, y, e]) => {
      s += solid(ribbon([[x, y], [x + 4, (y + e) / 2], [x, e]], [34, 28, 26]), { w: WT.part });
      s += solid(earc(x + 4, e + 6, 42, 20, 0, 360, 30), { w: WT.small });
    });

    // body
    s += solid(earc(400, 560, 260, 150, 0, 360, 60), { w: WT.edge });

    // the cloth: finished on the left (solid, with a hem), still to do on the right (dashed)
    s += solid([[230, 420], [460, 420], [470, 540], [230, 540]], { w: WT.part, soft: false });
    s += line([[460, 420], [600, 420], [600, 540], [470, 540]], { w: WT.part, c: PREV, dash: "10 9", soft: false });

    // the machine: a clockwork gear on the flank
    s += solid(gearPts(480, 600, 60, 10), { w: WT.bold });
    s += solid(circ(480, 600, 16, 24), { w: WT.small });

    // the howdah on the back: roof and back wall; the front side is open
    s += solid([[330, 330], [570, 330], [570, 350], [330, 350]], { w: WT.part, soft: false });
    s += line([[550, 350], [550, 420]], { w: WT.part, soft: false });
    s += line([[330, 350], [330, 420]], { w: WT.fine, c: PREV, dash: "8 10", soft: false });

    // the sleeping driver: head and closed eyes
    s += solid(circ(450, 384, 34, 40), { w: WT.part });
    s += line(earc(438, 380, 8, 5, 0, 180, 8), { w: WT.small, soft: false });
    s += line(earc(462, 380, 8, 5, 0, 180, 8), { w: WT.small, soft: false });

    // head and ear (in front of the body)
    s += solid(earc(162, 500, 110, 100, 0, 360, 60), { w: WT.edge });
    s += solid(earc(200, 520, 62, 100, 0, 360, 40), { w: WT.part });

    // trunk, raised over the head and curling toward the open side
    s += solid(ribbon([[130, 520], [80, 420], [110, 300], [200, 262], [290, 300], [345, 360]], [24, 19, 16, 13, 10, 6]), { w: WT.part });

    return s;
  }
};
