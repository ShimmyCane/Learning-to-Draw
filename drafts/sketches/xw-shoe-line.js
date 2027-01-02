// Shoes Off at the Hill (rough).
module.exports = {
  rc: { cat: "K", type: 298, level: 1, title: "Shoes Off at the Hill", how: "", inspired: "Expansion Wars" },
  draw(k) {
    const { line, solid, ribbon, smooth, circ, earc, dot, dotted, text, starPts, gearPts, WT, INK } = k;
    let s = "";
    // the foot of the sleeping bison: one huge hoof and its shaggy leg
    s += solid(smooth([[420, 196], [450, 330], [430, 470], [462, 600]]).concat(smooth([[700, 600], [726, 450], [780, 300], [790, 196]]), [[420, 196]]), { w: WT.edge });
    for (const [x, y] of [[450, 300], [520, 380], [470, 470], [600, 300], [660, 420], [720, 280], [580, 490]]) s += line(smooth([[x, y], [x + 12, y + 34], [x + 30, y + 10], [x + 38, y + 44]]), { w: WT.part });
    s += solid(smooth([[454, 600], [438, 680], [424, 742], [580, 756], [736, 742], [722, 680], [708, 600], [580, 584], [454, 600]]), { w: WT.edge });
    s += line(smooth([[580, 750], [570, 690], [584, 640]]), { w: WT.bold });
    s += line([[55, 762], [798, 762]], { w: WT.bold, soft: false });
    // the line of shoes
    const boot = (x, y, q) => solid(smooth([[x - 30 * q, y - 90 * q], [x - 32 * q, y - 20 * q], [x - 36 * q, y], [x + 56 * q, y], [x + 54 * q, y - 30 * q], [x + 20 * q, y - 40 * q], [x + 18 * q, y - 90 * q]]).concat([[x - 30 * q, y - 90 * q]]), { w: WT.edge }) + line([[x - 32 * q, y - 14 * q], [x + 55 * q, y - 14 * q]], { w: WT.part, soft: false });
    s += boot(100, 880, 1) + boot(190, 884, 1);
    s += boot(330, 872, .55) + boot(378, 874, .55);
    s += solid(smooth([[470, 850], [480, 808], [540, 816], [590, 852], [586, 872], [470, 872], [470, 850]]), { w: WT.edge }) + line([[500, 828], [520, 850]], { w: WT.part }) + line([[528, 832], [546, 854]], { w: WT.part });
    // yours: dotted boots to finish
    const ghost = (x, y, q) => dotted(smooth([[x - 30 * q, y - 90 * q], [x - 32 * q, y - 20 * q], [x - 36 * q, y], [x + 56 * q, y], [x + 54 * q, y - 30 * q], [x + 20 * q, y - 40 * q], [x + 18 * q, y - 90 * q]]), 14, 2.2);
    s += ghost(680, 884, 1) + ghost(110, 1004, .8) + ghost(380, 1004, .55);
    return s;
  }
};
